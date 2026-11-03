import { Chapter } from "@/types/tutorial";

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
  }
];
