"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkDelimiters = checkDelimiters;
const utils_1 = require("./utils");
function lineCommentTokens(language) {
    if (language === "sql")
        return ["--"];
    if (["python", "ruby", "r", "bash", "powershell"].includes(language)) {
        return ["#"];
    }
    if (language === "php")
        return ["//", "#"];
    if ([
        "javascript",
        "typescript",
        "react",
        "node",
        "java",
        "c",
        "cpp",
        "csharp",
        "go",
        "rust",
        "kotlin",
        "swift",
        "mongodb",
    ].includes(language)) {
        return ["//"];
    }
    return [];
}
function supportsBlockComments(language) {
    return [
        "javascript",
        "typescript",
        "react",
        "node",
        "java",
        "c",
        "cpp",
        "csharp",
        "go",
        "rust",
        "kotlin",
        "swift",
        "php",
        "css",
        "sql",
        "mongodb",
    ].includes(language);
}
function checkDelimiters(language, source) {
    const diagnostics = [];
    const lineComments = lineCommentTokens(language);
    const hasBlockComments = supportsBlockComments(language);
    const escapeCharacter = language === "powershell" ? "`" : "\\";
    const stack = [];
    let quote = null;
    let quoteIndex = -1;
    let escaped = false;
    let inLineComment = false;
    let inBlockComment = false;
    let index = 0;
    while (index < source.length) {
        const character = source[index];
        const next = source[index + 1];
        if (inLineComment) {
            if (character === "\n")
                inLineComment = false;
            index += 1;
            continue;
        }
        if (inBlockComment) {
            if (character === "*" && next === "/") {
                inBlockComment = false;
                index += 2;
            }
            else {
                index += 1;
            }
            continue;
        }
        if (quote) {
            if (escaped) {
                escaped = false;
                index += 1;
                continue;
            }
            if (character === escapeCharacter) {
                escaped = true;
                index += 1;
                continue;
            }
            if (character === quote) {
                quote = null;
                quoteIndex = -1;
                index += 1;
                continue;
            }
            if (character === "\n" && quote !== "`") {
                diagnostics.push((0, utils_1.makeDiagnostic)("error", "Unterminated string literal.", source, quoteIndex, "Add the missing closing quote before the end of the line."));
                quote = null;
                quoteIndex = -1;
            }
            index += 1;
            continue;
        }
        if (language === "python" &&
            (source.startsWith('"""', index) || source.startsWith("'''", index))) {
            const delimiter = source.slice(index, index + 3);
            const end = source.indexOf(delimiter, index + 3);
            if (end === -1) {
                diagnostics.push((0, utils_1.makeDiagnostic)("error", "Unterminated triple-quoted string.", source, index, `Add the closing ${delimiter}.`));
                break;
            }
            index = end + 3;
            continue;
        }
        const commentToken = lineComments.find((token) => source.startsWith(token, index));
        if (commentToken) {
            inLineComment = true;
            index += commentToken.length;
            continue;
        }
        if (hasBlockComments && character === "/" && next === "*") {
            inBlockComment = true;
            index += 2;
            continue;
        }
        if (character === '"' || character === "'" || character === "`") {
            quote = character;
            quoteIndex = index;
            index += 1;
            continue;
        }
        if (character === "(" || character === "{" || character === "[") {
            stack.push({ char: character, index });
            index += 1;
            continue;
        }
        if (character === ")" || character === "}" || character === "]") {
            const expectedOpen = character === ")" ? "(" : character === "}" ? "{" : "[";
            const open = stack.pop();
            if (!open) {
                diagnostics.push((0, utils_1.makeDiagnostic)("error", `Unexpected closing "${character}" without a matching "${expectedOpen}".`, source, index, "Remove the extra closing symbol or add the missing opening symbol."));
            }
            else if (open.char !== expectedOpen) {
                const expectedClose = open.char === "(" ? ")" : open.char === "{" ? "}" : "]";
                diagnostics.push((0, utils_1.makeDiagnostic)("error", `Mismatched bracket: expected "${expectedClose}" to close "${open.char}", but found "${character}".`, source, index, "Check the brackets around this block."));
            }
            index += 1;
            continue;
        }
        index += 1;
    }
    if (quote) {
        diagnostics.push((0, utils_1.makeDiagnostic)("error", "Unterminated string literal.", source, quoteIndex, "Add the missing closing quote."));
    }
    for (const open of stack.slice(-3)) {
        const closing = open.char === "(" ? ")" : open.char === "{" ? "}" : "]";
        diagnostics.push((0, utils_1.makeDiagnostic)("error", `Missing closing "${closing}" for "${open.char}".`, source, open.index, "Close this block before the end of the file."));
    }
    return diagnostics;
}
