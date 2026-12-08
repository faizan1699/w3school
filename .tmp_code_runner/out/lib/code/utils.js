"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.positionAt = positionAt;
exports.makeDiagnostic = makeDiagnostic;
exports.dedupeDiagnostics = dedupeDiagnostics;
exports.extractRuntimeLocation = extractRuntimeLocation;
exports.formatWorkerLogs = formatWorkerLogs;
exports.normalizeOutput = normalizeOutput;
function positionAt(source, index) {
    const clamped = Math.max(0, Math.min(index, source.length));
    const before = source.slice(0, clamped);
    const lastBreak = before.lastIndexOf("\n");
    return {
        line: before.split("\n").length,
        column: clamped - lastBreak,
    };
}
function makeDiagnostic(severity, message, source, index, hint) {
    return {
        severity,
        message,
        ...positionAt(source, index),
        hint,
    };
}
function dedupeDiagnostics(diagnostics) {
    const seen = new Set();
    return diagnostics.filter((diagnostic) => {
        const key = `${diagnostic.severity}|${diagnostic.message}|${diagnostic.line ?? ""}|${diagnostic.column ?? ""}`;
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
}
function extractRuntimeLocation(stack) {
    if (!stack)
        return {};
    const anonymous = stack.match(/<anonymous>:(\d+):(\d+)/);
    if (anonymous) {
        return { line: Number(anonymous[1]), column: Number(anonymous[2]) };
    }
    const virtualMachine = stack.match(/VM\d+:(\d+):(\d+)/);
    if (virtualMachine) {
        return { line: Number(virtualMachine[1]), column: Number(virtualMachine[2]) };
    }
    return {};
}
function formatWorkerLogs(logs) {
    return logs
        .map((log) => {
        if (log.method === "return")
            return `=> ${log.text}`;
        if (log.method === "warn")
            return `[warn] ${log.text}`;
        if (log.method === "error")
            return `[error] ${log.text}`;
        if (log.method === "info")
            return `[info] ${log.text}`;
        if (log.method === "debug")
            return `[debug] ${log.text}`;
        if (log.method === "group")
            return `▸ ${log.text}`;
        return log.text;
    })
        .join("\n");
}
function normalizeOutput(value) {
    return value.replace(/\r\n/g, "\n").trim();
}
