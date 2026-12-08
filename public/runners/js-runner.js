/* eslint-disable no-new-func */
// This worker is intentionally isolated from the page DOM. It only evaluates
// browser JavaScript and reports console output or a thrown error.
function formatValue(value) {
  if (typeof value === "string") return value;
  if (typeof value === "undefined") return "undefined";
  if (typeof value === "function") return value.toString();
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "symbol") return value.toString();
  try {
    return JSON.stringify(value);
  } catch (error) {
    return String(value);
  }
}

self.onmessage = function (event) {
  const code = event && event.data && event.data.code;
  if (typeof code !== "string") {
    self.postMessage({
      type: "error",
      error: { name: "TypeError", message: "No code was provided to the runner." },
      logs: [],
      durationMs: 0,
    });
    return;
  }

  const logs = [];
  const startedAt = performance.now();
  const countTimers = Object.create(null);
  const timeStarts = Object.create(null);
  const formatArgs = (args) => args.map(formatValue).join(" ");

  const safeConsole = {
    log: (...args) => logs.push({ method: "log", text: formatArgs(args) }),
    warn: (...args) => logs.push({ method: "warn", text: formatArgs(args) }),
    error: (...args) => logs.push({ method: "error", text: formatArgs(args) }),
    info: (...args) => logs.push({ method: "info", text: formatArgs(args) }),
    debug: (...args) => logs.push({ method: "debug", text: formatArgs(args) }),
    table: (...args) => logs.push({ method: "table", text: formatArgs(args) }),
    dir: (...args) => logs.push({ method: "dir", text: formatArgs(args) }),
    dirxml: (...args) => logs.push({ method: "dir", text: formatArgs(args) }),
    trace: (...args) => logs.push({ method: "trace", text: `Trace: ${formatArgs(args)}` }),
    assert: (condition, ...args) => {
      if (!condition) {
        logs.push({
          method: "error",
          text: `Assertion failed: ${formatArgs(args)}`,
        });
      }
    },
    count: (label = "default") => {
      countTimers[label] = (countTimers[label] || 0) + 1;
      logs.push({ method: "log", text: `${label}: ${countTimers[label]}` });
    },
    countReset: (label = "default") => {
      countTimers[label] = 0;
    },
    group: (...args) => logs.push({ method: "group", text: formatArgs(args) }),
    groupCollapsed: (...args) => logs.push({ method: "group", text: formatArgs(args) }),
    groupEnd: () => {},
    time: (label = "default") => {
      timeStarts[label] = performance.now();
    },
    timeLog: (label = "default", ...args) => {
      if (timeStarts[label] === undefined) {
        logs.push({ method: "warn", text: `Timer "${label}" does not exist.` });
        return;
      }
      logs.push({
        method: "log",
        text: `${label}: ${Math.round(performance.now() - timeStarts[label])}ms ${formatArgs(args)}`.trim(),
      });
    },
    timeEnd: (label = "default") => {
      if (timeStarts[label] === undefined) {
        logs.push({ method: "warn", text: `Timer "${label}" does not exist.` });
        return;
      }
      logs.push({
        method: "log",
        text: `${label}: ${Math.round(performance.now() - timeStarts[label])}ms`,
      });
      delete timeStarts[label];
    },
    clear: () => {},
  };

  const blockedNetwork = () => {
    throw new Error("Network access is disabled inside the code playground.");
  };
  const blockedRequire = () => {
    throw new Error(
      "require() is not available in the browser playground. Use browser-compatible JavaScript.",
    );
  };

  try {
    const run = new Function(
      "console",
      "fetch",
      "XMLHttpRequest",
      "WebSocket",
      "importScripts",
      "require",
      code,
    );
    const returnValue = run(
      safeConsole,
      blockedNetwork,
      blockedNetwork,
      blockedNetwork,
      blockedNetwork,
      blockedRequire,
    );

    if (typeof returnValue !== "undefined") {
      logs.push({ method: "return", text: formatValue(returnValue) });
    }

    self.postMessage({
      type: "done",
      logs,
      durationMs: Math.round(performance.now() - startedAt),
    });
  } catch (error) {
    self.postMessage({
      type: "error",
      error: {
        name: error && error.name ? error.name : "Error",
        message:
          error && error.message
            ? error.message
            : "The code threw an unknown error.",
        stack: error && error.stack ? error.stack : "",
      },
      logs,
      durationMs: Math.round(performance.now() - startedAt),
    });
  }
};
