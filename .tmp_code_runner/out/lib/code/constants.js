"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONSOLE_HINTS = exports.CODE_LANGUAGE_LABELS = exports.JS_BASED_LANGUAGES = exports.JS_CONSOLE_METHODS = void 0;
exports.normalizeCodeLanguage = normalizeCodeLanguage;
exports.languageLabel = languageLabel;
exports.JS_CONSOLE_METHODS = [
    "assert",
    "clear",
    "count",
    "countReset",
    "debug",
    "dir",
    "dirxml",
    "error",
    "group",
    "groupCollapsed",
    "groupEnd",
    "info",
    "log",
    "table",
    "time",
    "timeEnd",
    "timeLog",
    "trace",
    "warn",
];
exports.JS_BASED_LANGUAGES = new Set([
    "javascript",
    "typescript",
    "react",
    "node",
]);
const LANGUAGE_ALIASES = {
    js: "javascript",
    ts: "typescript",
    py: "python",
    rb: "ruby",
    sh: "bash",
    shell: "bash",
    ps1: "powershell",
    pwsh: "powershell",
    "c++": "cpp",
    "c#": "csharp",
    nodejs: "node",
    reactjs: "react",
    mongodb: "mongodb",
    mongo: "mongodb",
    ml: "machine-learning",
    ai: "artificial-intelligence",
    llm: "llm-engineering",
};
exports.CODE_LANGUAGE_LABELS = {
    javascript: "JavaScript",
    typescript: "TypeScript",
    python: "Python",
    html: "HTML",
    css: "CSS",
    sql: "SQL",
    cpp: "C++",
    java: "Java",
    c: "C",
    csharp: "C#",
    go: "Go",
    rust: "Rust",
    php: "PHP",
    ruby: "Ruby",
    kotlin: "Kotlin",
    swift: "Swift",
    r: "R",
    bash: "Bash",
    powershell: "PowerShell",
    react: "React",
    node: "Node.js",
    mongodb: "MongoDB",
    "machine-learning": "Machine Learning",
    "artificial-intelligence": "Artificial Intelligence",
    "llm-engineering": "LLM Engineering",
};
exports.CONSOLE_HINTS = {
    python: "Python uses print(...) instead of console.log(...).",
    java: "Java uses System.out.println(...) instead of console.log(...).",
    cpp: "C++ uses std::cout << ... << std::endl; instead of console.log(...).",
    c: "C uses printf(...) instead of console.log(...).",
    csharp: "C# uses Console.WriteLine(...) instead of console.log(...).",
    go: "Go uses fmt.Println(...) instead of console.log(...).",
    rust: "Rust uses println!(...) instead of console.log(...).",
    php: "PHP uses echo ...; instead of console.log(...).",
    ruby: "Ruby uses puts ... instead of console.log(...).",
    kotlin: "Kotlin uses println(...) instead of console.log(...).",
    swift: "Swift uses print(...) instead of console.log(...).",
    r: "R uses print(...) instead of console.log(...).",
    sql: "SQL does not have console.log(). Start with a SQL statement such as SELECT.",
    css: "CSS uses declarations such as color: red; instead of console.log(...).",
    bash: "Bash uses echo ... instead of console.log(...).",
    powershell: "PowerShell uses Write-Output ... instead of console.log(...).",
    mongodb: "MongoDB shell uses db.collection.find(...) instead of console.log(...).",
};
function normalizeCodeLanguage(language) {
    const normalized = language.trim().toLowerCase();
    return LANGUAGE_ALIASES[normalized] ?? normalized;
}
function languageLabel(language) {
    return exports.CODE_LANGUAGE_LABELS[language] ?? language;
}
