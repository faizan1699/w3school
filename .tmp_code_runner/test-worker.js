const fs = require("fs");
const vm = require("vm");

const workerSource = fs.readFileSync("public/runners/js-runner.js", "utf8");

function runInWorker(userCode) {
  const messages = [];
  const context = {
    self: {
      postMessage(message) {
        messages.push(message);
      },
    },
    performance: { now: () => 0 },
  };

  vm.createContext(context);
  vm.runInContext(workerSource, context);
  context.self.onmessage({ data: { code: userCode } });
  return messages;
}

const cases = [
  { name: "console output", code: 'console.log("Hello", 42);' },
  { name: "unknown method", code: 'console.ddddlog("nope");' },
  {
    name: "runtime error after logs",
    code: 'console.log("before");\nthrow new Error("boom");',
  },
  { name: "blocked network", code: 'fetch("https://example.com");' },
];

for (const testCase of cases) {
  console.log("---", testCase.name);
  const messages = runInWorker(testCase.code);
  console.log(JSON.stringify(messages, null, 2));
}
