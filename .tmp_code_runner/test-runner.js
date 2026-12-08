const { validateCode, runCode } = require("../.tmp_code_runner/out/lib/code-runner.js");

const samples = [
  {
    language: "javascript",
    code: 'console.ddddlog("Hello, World!dddd");d\nconsole.log("Welcome to W3Schools JavaScript Tutorial!");',
    label: "unknown console method + runtime error",
  },
  {
    language: "javascript",
    code: 'console.log("hi"',
    label: "unterminated string",
  },
  {
    language: "python",
    code: 'console.log("hi")',
    label: "JS in Python",
  },
  {
    language: "python",
    code: 'print "hi"',
    label: "Python 2 print",
  },
  {
    language: "html",
    code: "<div><p>Hi</div>",
    label: "mismatched HTML",
  },
  {
    language: "sql",
    code: "SELEC * FROM users",
    label: "bad SQL keyword",
  },
];

(async () => {
  for (const sample of samples) {
    console.log("---", sample.label);
    console.log(JSON.stringify(validateCode(sample.language, sample.code), null, 2));
  }

  const checked = await runCode({
    language: "python",
    code: 'print("hi")',
    execute: true,
  });
  console.log("--- static runCode");
  console.log(JSON.stringify(checked, null, 2));

  const failed = await runCode({
    language: "javascript",
    code: 'console.ddddlog("nope");',
    execute: true,
  });
  console.log("--- JS error runCode");
  console.log(JSON.stringify(failed, null, 2));
})();
