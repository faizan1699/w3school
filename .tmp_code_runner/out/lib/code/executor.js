"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runJavaScriptInWorker = runJavaScriptInWorker;
function runJavaScriptInWorker(code, timeoutMs) {
    return new Promise((resolve) => {
        if (typeof Worker === "undefined") {
            resolve({
                logs: [],
                error: {
                    name: "NotSupportedError",
                    message: "Web Workers are not available in this browser.",
                },
                durationMs: 0,
            });
            return;
        }
        let settled = false;
        const worker = new Worker("/runners/js-runner.js");
        const timer = window.setTimeout(() => {
            if (settled)
                return;
            settled = true;
            worker.terminate();
            resolve({
                logs: [],
                error: {
                    name: "TimeoutError",
                    message: `Execution timed out after ${timeoutMs}ms. Check for infinite loops.`,
                },
                durationMs: timeoutMs,
                timedOut: true,
            });
        }, timeoutMs);
        const finish = (result) => {
            if (settled)
                return;
            settled = true;
            window.clearTimeout(timer);
            worker.terminate();
            resolve(result);
        };
        worker.onmessage = (event) => {
            const data = event.data;
            if (!data || typeof data !== "object")
                return;
            if (data.type === "done") {
                finish({
                    logs: Array.isArray(data.logs) ? data.logs : [],
                    durationMs: Number(data.durationMs) || 0,
                });
            }
            else if (data.type === "error") {
                finish({
                    logs: Array.isArray(data.logs) ? data.logs : [],
                    error: data.error,
                    durationMs: Number(data.durationMs) || 0,
                });
            }
        };
        worker.onerror = (event) => {
            finish({
                logs: [],
                error: {
                    name: "WorkerError",
                    message: event.message || "The code runner failed to start.",
                },
                durationMs: 0,
            });
        };
        worker.postMessage({ code });
    });
}
