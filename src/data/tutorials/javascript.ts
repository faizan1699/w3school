import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const JAVASCRIPT_CHAPTERS: Chapter[] = [
  {
    id: "js-intro",
    slug: "js-intro",
    title: "JavaScript Introduction",
    section: "JS Tutorial",
    summary: "JavaScript is the world's most popular programming language. It is the programming language of the Web.",
    content: [
      {
        heading: "What is JavaScript?",
        description: [
          "JavaScript is a lightweight, interpreted (or just-in-time compiled) programming language with first-class functions.",
          "While it is most well-known as the scripting language for Web pages, many non-browser environments also use it, such as Node.js and Deno.",
          "JavaScript can change HTML content, change HTML attribute values, change HTML styles (CSS), and hide or show HTML elements."
        ],
        example: {
          title: "First JavaScript Code",
          description: "Display a message in the browser console using console.log():",
          code: `console.log("Hello, World!");\nconsole.log("Welcome to W3Schools JavaScript Tutorial!");`,
          output: "Hello, World!\nWelcome to W3Schools JavaScript Tutorial!"
        },
        exercise: {
          question: "What built-in object and method are used to write output to the web console?",
          codeSnippet: "___.___(\"Hello World\");",
          correctAnswer: "console.log",
          hint: "console dot log"
        }
      }
    ]
  },
  {
    id: "js-variables",
    slug: "js-variables",
    title: "JavaScript Variables (let, const)",
    section: "JS Tutorial",
    summary: "Variables are containers for storing data. Modern JavaScript uses let and const to declare block-scoped variables.",
    content: [
      {
        heading: "let, const, and var",
        description: [
          "Use const for variables whose values will never change.",
          "Use let for variables whose values might change later.",
          "var is older and function-scoped. Avoid using var in modern JavaScript."
        ],
        example: {
          title: "let and const in Action",
          code: `const siteName = "W3Schools";\nlet visitorCount = 100;\n\nvisitorCount += 1;\nconsole.log(siteName + " Visitors: " + visitorCount);`,
          output: "W3Schools Visitors: 101"
        },
        exercise: {
          question: "Declare a constant variable named pi with value 3.14.",
          codeSnippet: "___ pi = 3.14;",
          correctAnswer: "const",
          hint: "Use const for values that shouldn't change."
        }
      }
    ]
  },
  {
    id: "js-functions",
    slug: "js-functions",
    title: "JavaScript Functions & Arrow Functions",
    section: "JS Tutorial",
    summary: "A JavaScript function is a block of code designed to perform a particular task, executed when invoked.",
    content: [
      {
        heading: "Function Declarations & Arrow Functions",
        description: [
          "Functions can be defined using the function keyword or the ES6 arrow syntax (() => {}).",
          "Arrow functions offer concise syntax and lexically bind the this value."
        ],
        example: {
          title: "Arrow Function Example",
          code: `// Traditional function\nfunction add(a, b) {\n  return a + b;\n}\n\n// Arrow function\nconst multiply = (a, b) => a * b;\n\nconsole.log("Sum: " + add(4, 5));\nconsole.log("Product: " + multiply(4, 5));`,
          output: "Sum: 9\nProduct: 20"
        },
        exercise: {
          question: "Convert this to an arrow function syntax: const greet = () ___ 'Hello';",
          codeSnippet: "const greet = () ___ \"Hello\";",
          correctAnswer: "=>",
          hint: "The arrow symbol is formed by equals and greater than."
        }
      }
    ]
  },
  {
    id: "js-arrays",
    slug: "js-arrays",
    title: "JavaScript Arrays & Methods",
    section: "JS Tutorial",
    summary: "JavaScript arrays are used to store multiple values in a single variable, with powerful built-in methods.",
    content: [
      {
        heading: "Array Methods: map, filter, reduce",
        description: [
          "map() creates a new array by transforming every element.",
          "filter() creates a new array containing elements that pass a test.",
          "push() and pop() add or remove items from the end of the array."
        ],
        example: {
          title: "Transforming Arrays with map & filter",
          code: `const numbers = [1, 2, 3, 4, 5, 6];\nconst evens = numbers.filter(n => n % 2 === 0);\nconst doubled = evens.map(n => n * 2);\n\nconsole.log("Even numbers:", evens);\nconsole.log("Doubled evens:", doubled);`,
          output: "Even numbers: [2, 4, 6]\nDoubled evens: [4, 8, 12]"
        },
        exercise: {
          question: "Which array method creates a new array with elements that satisfy a condition?",
          codeSnippet: "const passed = scores.___(s => s >= 50);",
          correctAnswer: "filter",
          hint: "Think about filtering results."
        }
      }
    ]
  },
  {
    id: "js-async",
    slug: "js-async",
    title: "JavaScript Async / Await & Promises",
    section: "JS Tutorial",
    summary: "Asynchronous JavaScript allows you to perform long network requests or operations without freezing the page.",
    content: [
      {
        heading: "Promises and async/await",
        description: [
          "async makes a function return a Promise.",
          "await makes an async function pause until the Promise settles.",
          "Use try...catch blocks to handle asynchronous errors smoothly."
        ],
        example: {
          title: "Async Function Example",
          code: `async function fetchData() {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve("Data loaded from API!"), 100);\n  });\n}\n\nasync function main() {\n  console.log("Fetching...");\n  const result = await fetchData();\n  console.log(result);\n}\n\nmain();`,
          output: "Fetching...\nData loaded from API!"
        },
        exercise: {
          question: "What keyword pauses execution inside an async function until a Promise resolves?",
          codeSnippet: "const data = ___ fetchApi();",
          correctAnswer: "await",
          hint: "The keyword starts with a and pairs with async."
        }
      }
    ]
  },
  createChapter({
    id: "js-modules",
    title: "JavaScript Modules & Reusable Code",
    section: "JS Tutorial",
    summary:
      "Split JavaScript into focused modules, expose only the values other files need, and load code on demand.",
    sections: [
      {
        heading: "Exporting and Importing Values",
        description: [
          "ES modules let you share values between files with export and import statements.",
          "Named exports share several values, while a default export shares one primary value.",
          "Each module has its own scope, so top-level variables do not leak into other files."
        ],
        code: `const mathTools = (() => {\n  const add = (a, b) => a + b;\n  const multiply = (a, b) => a * b;\n  return { add, multiply };\n})();\n\nconsole.log(mathTools.add(4, 5));\nconsole.log(mathTools.multiply(4, 5));`,
        output: "9\n20",
        notes: [
          "In a real module file you would write export const add = ... and import { add } from './math.js'.",
          "Use named exports when a file provides a toolkit, and a default export for one main component or value."
        ],
        exercise: {
          question: "Which keyword exposes a value from an ES module?",
          codeSnippet: "___ const add = (a, b) => a + b;",
          correctAnswer: "export",
          hint: "It is the opposite of import."
        }
      },
      {
        heading: "Module Boundaries and Dynamic Imports",
        description: [
          "Keep modules small and give each one a clear responsibility such as formatting, data access, or UI behavior.",
          "Dynamic import() loads a module only when it is needed, which can keep the initial page bundle smaller.",
          "Avoid circular imports because they make initialization order difficult to reason about."
        ],
        code: `const formatters = {\n  currency: (value) => \`$\${value.toFixed(2)}\`,\n  percent: (value) => \`\${value}%\`\n};\n\nconsole.log(formatters.currency(12.5));\nconsole.log(formatters.percent(80));`,
        output: "$12.50\n80%",
        notes: [
          "Dynamic import returns a Promise: const module = await import('./chart.js').",
          "Prefer explicit imports over a single large utility file so dependencies stay visible."
        ]
      }
    ]
  }),
  createChapter({
    id: "js-dom-events",
    title: "JavaScript DOM Events",
    section: "JavaScript Tutorial",
    summary: "Select page elements, listen for user actions, and update the DOM safely in response.",
    sections: [
      {
        heading: "Selecting elements and handling events",
        description: [
          "document.querySelector returns the first matching element, while querySelectorAll returns every match.",
          "addEventListener attaches a handler for events such as click, input, and submit without overwriting other listeners.",
          "Change content with textContent instead of innerHTML when working with user-provided strings."
        ],
        code: `const button = document.querySelector("#save");\nconst status = document.querySelector("#status");\n\nbutton.addEventListener("click", () => {\n  status.textContent = "Saved!";\n});`,
        output: "Clicking the button changes the status text to Saved!",
        notes: [
          "Call event.preventDefault() inside a submit handler when you want to stop the browser reload.",
          "Use event delegation on a parent element for lists whose items are added dynamically."
        ],
        exercise: {
          question: "Which method attaches an event handler to a DOM element?",
          codeSnippet: 'button.___("click", handleClick);',
          correctAnswer: "addEventListener",
          hint: "The name starts with add and ends with Listener."
        }
      }
    ]
  }),
  createChapter({
  "id": "js-fetch-api",
  "title": "JavaScript Fetch API & HTTP Requests",
  "section": "JavaScript Tutorial",
  "summary": "Request JSON data with fetch, check response status, and handle network errors cleanly.",
  "sections": [
    {
      "heading": "Fetching and handling responses",
      "description": [
        "fetch returns a Promise that resolves to a Response object even for HTTP errors such as 404, so check response.ok manually.",
        "Call response.json() to parse a JSON body. That call also returns a Promise, so await it.",
        "Wrap the request in try/catch to handle network failures and cancelled requests."
      ],
      "code": "async function loadLessons() {\n  try {\n    const response = await fetch(\"https://api.example.com/lessons\");\n    if (!response.ok) {\n      throw new Error(\"Request failed: \" + response.status);\n    }\n    const lessons = await response.json();\n    console.log(lessons.map((lesson) => lesson.title));\n  } catch (error) {\n    console.error(\"Could not load lessons\", error);\n  }\n}\n\nloadLessons();",
      "output": "[\"Arrays & Methods\", \"Async / Await\"]",
      "notes": [
        "Use AbortController to cancel fetch requests when a component unmounts or a newer search starts.",
        "Never put secret API keys in browser JavaScript; proxy authenticated calls through your server."
      ],
      "exercise": {
        "question": "Which Response method parses the body as JSON and returns a Promise?",
        "codeSnippet": "const data = await response.___();",
        "correctAnswer": "json",
        "hint": "The method is named after the JSON format."
      }
    }
  ]
}),
  createChapter({
  "id": "js-classes",
  "title": "JavaScript Classes & Prototypes",
  "section": "JavaScript Tutorial",
  "summary": "Create reusable objects with JavaScript classes, private fields, getters, and prototype methods.",
  "sections": [
    {
      "heading": "Classes are prototype-based objects",
      "description": [
        "A class declares a constructor and methods that live on the prototype, so instances share behavior instead of copying functions.",
        "Private fields start with # and can only be read or changed inside the class body.",
        "Getters expose computed or controlled properties while keeping the underlying state private."
      ],
      "code": "class Lesson {\n  #completed = false;\n\n  constructor(title, minutes) {\n    this.title = title;\n    this.minutes = minutes;\n  }\n\n  get completed() {\n    return this.#completed;\n  }\n\n  markComplete() {\n    this.#completed = true;\n    return this;\n  }\n\n  describe() {\n    return this.title + \" (\" + this.minutes + \" min)\";\n  }\n}\n\nconst lesson = new Lesson(\"Classes\", 10);\nlesson.markComplete();\nconsole.log(lesson.describe());\nconsole.log(lesson.completed);",
      "output": "Classes (10 min)\ntrue",
      "notes": [
        "Methods return this when chaining is useful, but avoid hiding important side effects behind long chains.",
        "Use classes for stateful objects and plain functions for transformations that do not need instance state."
      ],
      "exercise": {
        "question": "Which keyword defines a getter on a JavaScript class?",
        "codeSnippet": "class Lesson {\n  ___ completed() { return this.#completed; }\n}",
        "correctAnswer": "get",
        "hint": "It is paired with the set keyword."
      }
    }
  ]
}),
  createChapter(  {
    "id": "js-error-handling",
    "title": "JavaScript Error Handling",
    "section": "JavaScript Tutorial",
    "summary": "Handle failures predictably with throw, try/catch/finally, custom errors, and async error handling.",
    "sections": [
      {
        "heading": "Catching and throwing errors",
        "description": [
          "Use throw new Error(\"message\") to signal a failure; built-in types include TypeError, RangeError, and SyntaxError.",
          "try/catch/finally lets you recover from errors and run cleanup code. The caught value is unknown, so narrow it before reading properties.",
          "Re-throw unexpected errors instead of hiding them, and avoid empty catch blocks."
        ],
        "code": "function parseLimit(value) {\n  const limit = Number(value);\n  if (!Number.isFinite(limit) || limit < 1) {\n    throw new RangeError(\"limit must be a positive number\");\n  }\n  return limit;\n}\n\ntry {\n  console.log(parseLimit(\"10\"));\n  console.log(parseLimit(\"0\"));\n} catch (error) {\n  if (error instanceof RangeError) {\n    console.log(\"Invalid limit:\", error.message);\n  } else {\n    throw error;\n  }\n} finally {\n  console.log(\"Done checking limits\");\n}",
        "output": "10\nInvalid limit: limit must be a positive number\nDone checking limits",
        "notes": [
          "error instanceof Error is safer than assuming the caught value has a message property.",
          "Do not use exceptions for ordinary control flow; validate expected inputs directly when a simple branch will do."
        ],
        "exercise": {
          "question": "Which operator checks whether a caught value was created by a specific error class?",
          "codeSnippet": "if (error ___ RangeError) { ... }",
          "correctAnswer": "instanceof",
          "hint": "It checks the prototype chain of an object."
        }
      },
      {
        "heading": "Custom errors and async failures",
        "description": [
          "Extend Error to create domain-specific errors such as ValidationError, and set this.name to keep stack traces readable.",
          "Async functions reject their returned promise when they throw, so callers use try/catch around await or a .catch() handler.",
          "Promise.all rejects as soon as one input rejects, while Promise.allSettled waits for every result and reports each status."
        ],
        "code": "class ValidationError extends Error {\n  constructor(field) {\n    super(\"Invalid field: \" + field);\n    this.name = \"ValidationError\";\n    this.field = field;\n  }\n}\n\nasync function save(user) {\n  if (!user.email) {\n    throw new ValidationError(\"email\");\n  }\n  return { saved: true };\n}\n\nconst results = await Promise.allSettled([\n  save({ email: \"ada@example.com\" }),\n  save({ email: \"\" }),\n]);\n\nconsole.log(results.map((item) => item.status));\ntry {\n  await save({ email: \"\" });\n} catch (error) {\n  console.log(error.name + \" -> \" + error.field);\n}",
        "output": "[ 'fulfilled', 'rejected' ]\nValidationError -> email",
        "notes": [
          "Custom error classes make it easier to distinguish expected domain failures from programming bugs in catch blocks.",
          "When running work in parallel, allSettled is useful when one failed request should not discard successful results."
        ],
        "exercise": {
          "question": "Which Promise helper waits for all promises and returns fulfilled or rejected status objects?",
          "codeSnippet": "const results = await Promise.___([first(), second()]);",
          "correctAnswer": "allSettled",
          "hint": "Its name emphasizes that every promise settles."
        }
      }
    ]
  }),
  createChapter(  {
    "id": "js-testing",
    "title": "JavaScript Testing with Vitest",
    "section": "JavaScript Tutorial",
    "summary": "Write fast unit tests with Vitest, assertions, mocks, and module isolation.",
    "sections": [
      {
        "heading": "Writing and running focused tests",
        "description": [
          "Vitest discovers files such as *.test.js or *.spec.js, runs test() blocks, and provides expect assertions with readable diffs.",
          "Group related tests with describe(), and use beforeEach to reset shared state so every test starts from the same setup.",
          "Run vitest in watch mode during development and vitest run in CI to produce one deterministic pass or failure."
        ],
        "code": "// cart.test.js\nimport { beforeEach, describe, expect, test } from \"vitest\";\nimport { addItem, cartTotal } from \"./cart.js\";\n\nlet cart;\n\nbeforeEach(() => {\n  cart = [];\n});\n\ndescribe(\"shopping cart\", () => {\n  test(\"starts empty\", () => {\n    expect(cart).toEqual([]);\n    expect(cartTotal(cart)).toBe(0);\n  });\n\n  test(\"adds an item without mutating the original array\", () => {\n    const next = addItem(cart, { name: \"Lesson\", price: 12.5 });\n    expect(cart).toHaveLength(0);\n    expect(next).toHaveLength(1);\n    expect(cartTotal(next)).toBe(12.5);\n  });\n});",
        "output": "Vitest runs 2 passing tests in the shopping cart suite.",
        "notes": [
          "Use toEqual for deep object or array comparisons and toBe for primitives and exact references.",
          "Each test should state one behavior and fail with a message that makes the broken expectation obvious."
        ],
        "exercise": {
          "question": "Which Vitest function resets shared state before every test in a file?",
          "codeSnippet": "___(() => { cart = []; });",
          "correctAnswer": "beforeEach",
          "hint": "Its name describes when it runs relative to each test."
        }
      },
      {
        "heading": "Mocking modules and async behavior",
        "description": [
          "vi.fn creates a spy function that records calls and can be configured with mockResolvedValue or mockImplementation.",
          "Use vi.mock for module boundaries such as network clients, and vi.restoreAllMocks or vi.clearAllMocks between tests to avoid leaked calls.",
          "For promises, await the call under test and assert resolved values or rejections with await expect(...).rejects.toThrow()."
        ],
        "code": "import { afterEach, expect, test, vi } from \"vitest\";\nimport { fetchLesson } from \"./lessons.js\";\nimport { getJson } from \"./http.js\";\n\nvi.mock(\"./http.js\");\n\nafterEach(() => {\n  vi.resetAllMocks();\n});\n\ntest(\"returns the lesson payload\", async () => {\n  getJson.mockResolvedValue({ id: \"js-testing\" });\n  await expect(fetchLesson(\"js-testing\")).resolves.toEqual({\n    id: \"js-testing\",\n  });\n  expect(getJson).toHaveBeenCalledWith(\"/api/lessons/js-testing\");\n});\n\ntest(\"propagates network failures\", async () => {\n  getJson.mockRejectedValue(new Error(\"offline\"));\n  await expect(fetchLesson(\"js-testing\")).rejects.toThrow(\"offline\");\n});",
        "output": "Both tests pass: the mocked HTTP client resolves a lesson payload and rejects with the expected error.",
        "notes": [
          "Mock at boundaries such as HTTP, filesystem, or time rather than mocking the module you are testing.",
          "Use vi.useFakeTimers when testing timeouts or debounce behavior, then restore real timers after the test."
        ],
        "exercise": {
          "question": "Which vi.fn configuration method makes a mock return a resolved promise?",
          "codeSnippet": "getJson.___({ id: \"js-testing\" });",
          "correctAnswer": "mockResolvedValue",
          "hint": "Its name combines mock and ResolvedValue."
        }
      }
    ]
  }),
  createChapter({
    id: "js-closures-scope",
    title: "JavaScript Closures & Lexical Scope",
    section: "JavaScript Tutorial",
    summary: "Understand lexical scope, private state through closures, and how nested functions keep outer variables alive.",
    sections: [
      {
        heading: "Lexical scope and block scope",
        description: [
          "JavaScript uses lexical scope: a function can access variables declared in its own body and in every enclosing scope where it was defined.",
          "Variables declared with let and const are limited to the nearest block, while var is function-scoped and can leak out of loops and if statements.",
          "Shadowing occurs when an inner declaration reuses an outer name; the inner binding hides the outer one only inside that block."
        ],
        code: `const theme = "light";

function describeTheme() {
  const theme = "dark";
  if (true) {
    let message = "Inside block";
    console.log(message);
  }
  return theme;
}

console.log(describeTheme());
console.log(theme);
console.log(typeof message);`,
        output: "Inside block\ndark\nlight\nundefined",
        notes: [
          "Prefer const by default and use let only when the binding must be reassigned.",
          "Accessing a let or const variable before its declaration throws a ReferenceError because of the temporal dead zone."
        ],
        exercise: {
          question: "Which declaration keyword limits a loop variable to the loop block?",
          codeSnippet: "for (___ i = 0; i < 3; i++) { console.log(i); }",
          correctAnswer: "let",
          hint: "It creates a block-scoped binding that can be reassigned."
        }
      },
      {
        heading: "Returning closures from functions",
        description: [
          "A closure is a function plus the lexical environment it captured; an inner function can still read and update outer variables after the outer function returns.",
          "Factory functions use closures to create independent private state, such as separate counters or id generators, without exposing variables globally.",
          "Use let in loops when callbacks should capture one binding per iteration; var creates a single shared binding for the whole loop."
        ],
        code: `function createCounter(start = 0) {
  let count = start;

  return {
    increment() {
      count += 1;
      return count;
    },
    current() {
      return count;
    }
  };
}

const first = createCounter();
const second = createCounter(10);
console.log(first.increment(), first.increment());
console.log(second.increment());
console.log(first.current());`,
        output: "1 2\n11\n2",
        notes: [
          "Each call to createCounter creates a separate count variable, so returned closures do not share state with each other.",
          "Closures can keep large objects alive in memory as long as the closure itself is reachable."
        ],
        exercise: {
          question: "Which outer variable does the returned increment method update?",
          codeSnippet: "function createCounter() {\n  let count = 0;\n  return () => ++___;\n}",
          correctAnswer: "count",
          hint: "It is the variable declared inside createCounter."
        }
      },
      {
        heading: "Closures for private modules and cleanup",
        description: [
          "A closure can wrap helper state and expose only a small public API, which is the basis of the module pattern and many memoization utilities.",
          "Event handlers capture variables from the scope where they were registered; remove listeners when they are no longer needed so captured data can be garbage collected.",
          "Avoid capturing a mutable variable that changes unexpectedly by copying the value you need into a local const before creating the callback."
        ],
        code: `function createCart(taxRate = 0.1) {
  const items = [];

  return {
    add(name, price) {
      items.push({ name, price });
    },
    total() {
      const subtotal = items.reduce((sum, item) => sum + item.price, 0);
      return subtotal * (1 + taxRate);
    }
  };
}

const cart = createCart();
cart.add("Lesson", 20);
cart.add("Quiz", 10);
console.log(cart.total().toFixed(2));`,
        output: "33.00",
        notes: [
          "The items array is private because the returned object exposes methods but not the array itself.",
          "taxRate and items remain available to add and total for the lifetime of the returned cart object."
        ],
        exercise: {
          question: "Which private array stores the cart entries inside createCart?",
          codeSnippet: "function createCart() {\n  const ___ = [];\n  return { add(name, price) { /* ... */ } };\n}",
          correctAnswer: "items",
          hint: "The total method reduces over this array."
        }
      }
    ]
  }),
  createChapter({
    id: "javascript-iterators-generators",
    title: "JavaScript Iterators & Generators",
    section: "JS Tutorial",
    summary: "Implement the iteration protocol with custom iterables, build lazy generator pipelines, and stream asynchronous data with async generators.",
    sections: [
      {
        heading: "The iterator protocol and custom iterables",
        description: [
          "for...of asks an object for an iterator by calling its Symbol.iterator method. The iterator returns objects with value and done properties each time next is called.",
          "Making an object iterable lets it work with spread syntax, for...of, and Array.from. Return an object whose Symbol.iterator method creates fresh iterator state for each loop."
        ],
        code: `const lessonRange = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      }
    };
  }
};

console.log([...lessonRange]);
for (const number of lessonRange) {
  console.log("Lesson " + number);
}`,
        output: "[ 1, 2, 3 ]\nLesson 1\nLesson 2\nLesson 3",
        notes: [
          "A done value of true ends iteration; the final result does not need a value.",
          "Each call to Symbol.iterator should create a new iterator so repeated loops start from the beginning."
        ],
        exercise: {
          question: "Which well-known symbol method returns an object's iterator?",
          codeSnippet: "const iterable = { [Symbol.___]() { return iterator; } };",
          correctAnswer: "iterator",
          hint: "It is the protocol method called by for...of."
        }
      },
      {
        heading: "Generator functions and lazy sequences",
        description: [
          "A generator function declared with function* pauses at each yield and resumes when the consumer requests the next value, making it easy to model lazy or infinite sequences.",
          "Use yield* to delegate to another iterable. Callers can stop a generator early with break or return, which runs any finally cleanup inside the generator."
        ],
        code: `function* take(iterable, limit) {
  if (limit <= 0) return;
  let count = 0;
  for (const value of iterable) {
    yield value;
    count += 1;
    if (count >= limit) return;
  }
}

function* lessonIds() {
  let id = 1;
  while (true) {
    yield "lesson-" + id++;
  }
}

console.log([...take(lessonIds(), 3)]);`,
        output: "[ 'lesson-1', 'lesson-2', 'lesson-3' ]",
        notes: [
          "Generator functions return a generator object without executing their body until the first next call.",
          "Because lessonIds is infinite, combine it with take or break instead of spreading it directly."
        ],
        exercise: {
          question: "Which keyword pauses a generator and emits a value to the consumer?",
          codeSnippet: "function* ids() { ___ \"lesson-1\"; }",
          correctAnswer: "yield",
          hint: "It hands one value back to the caller while preserving generator state."
        }
      },
      {
        heading: "Async generators and streaming",
        description: [
          "Async generators combine async function* with await and yield, letting you process paginated APIs or streams one item at a time.",
          "for await...of waits for each yielded value. Wrap the loop in try/catch so failures from the producer are handled where the data is consumed."
        ],
        code: `async function fetchPage(page) {
  return {
    items: ["Lesson " + page],
    hasMore: page < 2
  };
}

async function* loadLessons() {
  let page = 1;
  while (true) {
    const result = await fetchPage(page);
    for (const item of result.items) {
      yield item;
    }
    if (!result.hasMore) break;
    page += 1;
  }
}

async function main() {
  for await (const title of loadLessons()) {
    console.log(title);
  }
}

main();`,
        output: "Lesson 1\nLesson 2",
        notes: [
          "Async generators help with backpressure: the next page is requested only after the consumer asks for more values.",
          "Async iteration cannot be spread directly; use for await...of or collect values into an array explicitly."
        ],
        exercise: {
          question: "Which keyword goes between for and the opening parenthesis to consume an async generator?",
          codeSnippet: "for ___ (const item of loadLessons()) { console.log(item); }",
          correctAnswer: "await",
          hint: "It waits for each promised value before continuing."
        }
      }
    ]
  }),
  createChapter({
    id: "javascript-web-workers",
    title: "JavaScript Web Workers & Background Tasks",
    section: "JavaScript Tutorial",
    summary: "Run JavaScript off the main thread with Web Workers, message passing, transferable buffers, and structured task cleanup.",
    sections: [
      {
        heading: "Running code in a Web Worker",
        description: [
          "JavaScript normally runs on a single main thread that also handles rendering and user input. Long calculations there freeze the page, so heavy work can move to a Web Worker.",
          "A worker runs in its own global scope without access to the DOM. The main thread and worker communicate by sending messages with postMessage and listening for message events."
        ],
        code: `// worker.js
self.onmessage = (event) => {
  const { numbers } = event.data;
  const total = numbers.reduce((sum, value) => sum + value, 0);
  self.postMessage({ total });
};

// main.js
const worker = new Worker("worker.js");

worker.onmessage = (event) => {
  console.log("Total:", event.data.total);
};

worker.postMessage({ numbers: [10, 20, 30] });`,
        output: "Total: 60",
        notes: [
          "Messages are copied with the structured clone algorithm, so functions and DOM nodes cannot be posted.",
          "The main thread stays responsive while the worker computes, which keeps animations and button clicks smooth."
        ],
        exercise: {
          question: "Which worker method sends data from the main thread to the worker?",
          codeSnippet: "worker.___({ numbers: [10, 20, 30] });",
          correctAnswer: "postMessage",
          hint: "It sends a message to the other side of the worker channel."
        }
      },
      {
        heading: "Inline workers with Blob URLs",
        description: [
          "A worker script usually lives in its own file, but small workers can be created from an in-memory Blob. URL.createObjectURL turns the Blob into a temporary URL that Worker can load.",
          "Revoke the object URL after creating the worker to release the temporary reference. The worker keeps running until terminated, even though the Blob URL is no longer needed."
        ],
        code: `const workerSource =
  "self.onmessage = (event) => self.postMessage(event.data * 2);";
const blob = new Blob([workerSource], { type: "text/javascript" });
const workerUrl = URL.createObjectURL(blob);
const worker = new Worker(workerUrl);
URL.revokeObjectURL(workerUrl);

worker.onmessage = (event) => {
  console.log("Double:", event.data);
};

worker.postMessage(21);`,
        output: "Double: 42",
        notes: [
          "Use new Worker(url, { type: \"module\" }) when the worker script relies on ES module imports.",
          "Relative imports inside a Blob worker cannot resolve paths the same way as a file-based worker, so keep Blob workers self-contained."
        ],
        exercise: {
          question: "Which URL method creates a temporary URL for a Blob?",
          codeSnippet: "const workerUrl = URL.___(blob);",
          correctAnswer: "createObjectURL",
          hint: "The name starts with create and ends with URL."
        }
      },
      {
        heading: "Transferring buffers without copying",
        description: [
          "Copying a large ArrayBuffer between threads costs memory and time. Add the buffer to the transfer list in postMessage to move ownership to the worker without cloning the bytes.",
          "After a transfer, the sender's ArrayBuffer becomes detached and its byteLength is 0. The worker now owns the data and can read it through a typed array."
        ],
        code: `// sum-worker.js
self.onmessage = (event) => {
  const numbers = new Int32Array(event.data);
  self.postMessage(numbers[0] + numbers[1]);
};

// main.js
const worker = new Worker("sum-worker.js");
const buffer = new ArrayBuffer(8);
const view = new Int32Array(buffer);
view[0] = 15;
view[1] = 27;

worker.onmessage = (event) => console.log("Sum:", event.data);
worker.postMessage(buffer, [buffer]);
console.log("Buffer detached:", buffer.byteLength === 0);`,
        output: "Buffer detached: true\nSum: 42",
        notes: [
          "Transfer only objects that the current thread no longer needs; any access to a detached buffer throws an error.",
          "MessagePort, OffscreenCanvas, and stream objects are also transferable, making them useful for advanced worker pipelines."
        ],
        exercise: {
          question: "Which ArrayBuffer property becomes 0 after its buffer is transferred?",
          codeSnippet: "console.log(buffer.___ === 0);",
          correctAnswer: "byteLength",
          hint: "It reports the size of the buffer in bytes."
        }
      },
      {
        heading: "Coordinating tasks, errors, and cleanup",
        description: [
          "Real worker APIs often run multiple tasks concurrently. Attach an id to each request and keep a pending map so the main thread can resolve the matching promise when a response arrives.",
          "Workers also need error handling and cleanup. Listen for the error event, reject pending work when a worker fails, and call terminate when the worker is no longer needed."
        ],
        code: `// worker.js
self.onmessage = (event) => {
  const { id, value } = event.data;
  self.postMessage({ id, result: value * value });
};

// main.js
const worker = new Worker("worker.js");
const pending = new Map();
let nextId = 0;

function runTask(value) {
  return new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    worker.postMessage({ id, value });
  });
}

worker.onmessage = (event) => {
  const { id, result } = event.data;
  const task = pending.get(id);
  if (!task) return;
  pending.delete(id);
  task.resolve(result);
};

worker.onerror = (event) => {
  console.error("Worker error:", event.message);
  for (const task of pending.values()) {
    task.reject(new Error("Worker failed"));
  }
  pending.clear();
};

runTask(4).then((result) => console.log("Processed:", result));`,
        output: "Processed: 16",
        notes: [
          "Call worker.terminate() when a component unmounts or a job finishes so unused worker threads do not keep consuming resources.",
          "Reject and clear pending promises during cleanup so callers do not wait forever after a worker stops."
        ],
        exercise: {
          question: "Which worker method immediately stops the worker thread?",
          codeSnippet: "worker.___();",
          correctAnswer: "terminate",
          hint: "It ends the worker and releases its resources."
        }
      }
    ]
  })
];
