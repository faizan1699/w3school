"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCode = exports.normalizeCodeLanguage = exports.CODE_LANGUAGE_LABELS = void 0;
exports.runCode = runCode;
const constants_1 = require("./code/constants");
const executor_1 = require("./code/executor");
const utils_1 = require("./code/utils");
const validation_1 = require("./code/validation");
var constants_2 = require("./code/constants");
Object.defineProperty(exports, "CODE_LANGUAGE_LABELS", { enumerable: true, get: function () { return constants_2.CODE_LANGUAGE_LABELS; } });
Object.defineProperty(exports, "normalizeCodeLanguage", { enumerable: true, get: function () { return constants_2.normalizeCodeLanguage; } });
var validation_2 = require("./code/validation");
Object.defineProperty(exports, "validateCode", { enumerable: true, get: function () { return validation_2.validateCode; } });
async function runCode({ language, code, expectedOutput, timeoutMs = 3000, execute = true, }) {
    const normalized = (0, constants_1.normalizeCodeLanguage)(language);
    const diagnostics = (0, validation_1.validateCode)(normalized, code);
    const errors = diagnostics.filter((diagnostic) => diagnostic.severity === "error");
    if (errors.length > 0) {
        return {
            status: "error",
            output: "Code check failed. Fix the errors below and try again.",
            diagnostics,
            durationMs: 0,
            executed: false,
        };
    }
    if (!execute) {
        return {
            status: "static",
            output: "Code check passed. No code was executed.",
            diagnostics,
            durationMs: 0,
            executed: false,
        };
    }
    if (normalized === "javascript") {
        const result = await (0, executor_1.runJavaScriptInWorker)(code, timeoutMs);
        const runtimeDiagnostics = [...diagnostics];
        if (result.error) {
            runtimeDiagnostics.push({
                severity: "error",
                message: result.error.message || "The code threw an error.",
                ...(0, utils_1.extractRuntimeLocation)(result.error.stack),
                hint: result.error.name === "TypeError"
                    ? "Check that the function or property exists before calling it."
                    : result.error.name === "ReferenceError"
                        ? "A variable or function is used before it is defined."
                        : "Read the error message and check the line shown.",
            });
            return {
                status: result.timedOut ? "timeout" : "error",
                output: (0, utils_1.formatWorkerLogs)(result.logs),
                diagnostics: runtimeDiagnostics,
                durationMs: result.durationMs,
                executed: true,
            };
        }
        const output = result.logs.length
            ? (0, utils_1.formatWorkerLogs)(result.logs)
            : "Code executed successfully without console output.";
        if (expectedOutput) {
            if (result.logs.length === 0) {
                runtimeDiagnostics.push({
                    severity: "warning",
                    message: "The code ran without console output, but this lesson expects output.",
                    hint: `Expected output: ${expectedOutput}`,
                });
            }
            else if ((0, utils_1.normalizeOutput)(output) !== (0, utils_1.normalizeOutput)(expectedOutput)) {
                runtimeDiagnostics.push({
                    severity: "warning",
                    message: "Console output does not match the lesson's expected output.",
                    hint: `Expected: ${expectedOutput}`,
                });
            }
        }
        return {
            status: "success",
            output,
            diagnostics: runtimeDiagnostics,
            durationMs: result.durationMs,
            executed: true,
        };
    }
    if (normalized === "html" || normalized === "css") {
        return {
            status: "static",
            output: normalized === "html"
                ? "HTML checked. Switch to Preview to render the markup in the browser."
                : "CSS checked. Switch to Preview to see the styles applied.",
            diagnostics,
            durationMs: 0,
            executed: false,
        };
    }
    return {
        status: "static",
        output: `Static check passed for ${(0, constants_1.languageLabel)(normalized)}. This browser playground cannot compile or execute ${(0, constants_1.languageLabel)(normalized)} code locally yet. Use the expected output below or run the code in a local environment.`,
        diagnostics,
        durationMs: 0,
        executed: false,
    };
}
