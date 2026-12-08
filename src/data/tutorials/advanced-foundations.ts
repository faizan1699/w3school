import { createAdvancedChapter } from "./helpers";

export const PYTHON_ADVANCED = createAdvancedChapter(
  "python",
  "Python",
  "Use decorators, generators, and context managers to write expressive production code.",
  [
    {
      heading: "Decorators and generators",
      description: [
        "A decorator wraps a function to add behavior without changing its body. Generators produce values lazily with yield.",
        "Lazy iteration is useful for large files, streams, and pipelines where loading everything at once would waste memory.",
      ],
      code: `def logged(func):\n    def wrapper(*args):\n        print("calling", func.__name__)\n        return func(*args)\n    return wrapper\n\n@logged\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))`,
      output: "calling add\n5",
      exercise: {
        question: "Which symbol applies a decorator to a function?",
        codeSnippet: "___logged\ndef add(a, b): ...",
        correctAnswer: "@",
        hint: "It sits above the function definition.",
      },
    },
    {
      heading: "Context managers",
      description: [
        "A with block opens a resource and guarantees cleanup even when an error occurs.",
        "Use context managers for files, database connections, locks, and temporary state.",
      ],
      code: `with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Hello, Python!")\n\nwith open("notes.txt", encoding="utf-8") as file:\n    print(file.read())`,
      output: "Hello, Python!",
      exercise: {
        question: "Which keyword opens a managed resource block in Python?",
        codeSnippet: "___ open(\"notes.txt\") as file:",
        correctAnswer: "with",
        hint: "It closes the file automatically.",
      },
    },
  ],
);

export const R_ADVANCED = createAdvancedChapter(
  "r",
  "R",
  "Transform data with dplyr pipelines and explore it with ggplot2.",
  [
    {
      heading: "dplyr pipelines",
      description: [
        "The pipe operator sends the result of one step into the next function, making data workflows readable.",
        "filter, arrange, mutate, and summarise are core dplyr verbs for tabular data.",
      ],
      code: `library(dplyr)\n\nstudents |>\n  filter(score >= 90) |>\n  arrange(desc(score)) |>\n  select(name, score)`,
      output: "  name score\n1  Ada    98\n2  Bo     92",
      exercise: {
        question: "Which dplyr verb keeps rows that match a condition?",
        codeSnippet: "students |> ___(score >= 90)",
        correctAnswer: "filter",
        hint: "It filters rows like a sieve.",
      },
    },
    {
      heading: "ggplot2 visualization",
      description: [
        "ggplot2 builds plots by mapping data columns to visual properties such as x, y, color, and size.",
        "Add geoms to choose the chart type. A histogram summarizes the distribution of a numeric column.",
      ],
      code: `library(ggplot2)\n\nggplot(students, aes(x = score)) +\n  geom_histogram(bins = 8, fill = "#04AA6D")`,
      output: "A histogram of student scores.",
      exercise: {
        question: "Which ggplot2 function creates a histogram?",
        codeSnippet: "ggplot(data, aes(x)) + ___()",
        correctAnswer: "geom_histogram",
        hint: "The name combines geometry and histogram.",
      },
    },
  ],
);

export const JAVASCRIPT_ADVANCED = createAdvancedChapter(
  "javascript",
  "JavaScript",
  "Use closures, modules, and async flows to build maintainable browser and server code.",
  [
    {
      heading: "Closures and modules",
      description: [
        "A closure keeps access to variables from the scope where a function was created.",
        "Closures enable private state, factories, and event handlers without leaking variables globally.",
      ],
      code: `function counter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst next = counter();\nconsole.log(next(), next());`,
      output: "1 2",
      exercise: {
        question: "What does a closure keep access to?",
        codeSnippet: "A closure remembers its ___ scope.",
        correctAnswer: "lexical",
        hint: "It is the scope where the function was defined.",
      },
    },
    {
      heading: "Async and await",
      description: [
        "async functions return promises. await pauses the function until a promise settles.",
        "Wrap awaited calls in try/catch to handle network and API failures.",
      ],
      code: `async function load() {\n  try {\n    const value = await Promise.resolve(42);\n    console.log("Value:", value);\n  } catch (error) {\n    console.error(error);\n  }\n}\n\nload();`,
      output: "Value: 42",
      exercise: {
        question: "What does an async function always return?",
        codeSnippet: "An async function returns a ___.",
        correctAnswer: "promise",
        hint: "It can be awaited.",
      },
    },
  ],
);


