"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCode = validateCode;
const constants_1 = require("./constants");
const delimiters_1 = require("./delimiters");
const html_1 = require("./html");
const language_rules_1 = require("./language-rules");
const utils_1 = require("./utils");
function validateCode(language, code) {
    const normalized = (0, constants_1.normalizeCodeLanguage)(language);
    if (!code.trim()) {
        return [
            {
                severity: "error",
                message: "The editor is empty. Write some code first.",
                line: 1,
                column: 1,
            },
        ];
    }
    const diagnostics = [
        ...(normalized === "html"
            ? (0, html_1.checkHtmlTags)(code)
            : (0, delimiters_1.checkDelimiters)(normalized, code)),
        ...(0, language_rules_1.checkConsoleMethods)(normalized, code),
        ...(0, language_rules_1.checkCommonMistakes)(normalized, code),
    ];
    if (normalized === "javascript") {
        diagnostics.push(...(0, language_rules_1.checkJavaScriptSyntax)(code));
    }
    if (normalized === "python") {
        diagnostics.push(...(0, language_rules_1.checkPython)(code));
    }
    if (normalized === "sql") {
        diagnostics.push(...(0, language_rules_1.checkSql)(code));
    }
    return (0, utils_1.dedupeDiagnostics)(diagnostics);
}
