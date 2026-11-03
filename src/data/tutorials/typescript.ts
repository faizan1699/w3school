import { Chapter } from "@/types/tutorial";

export const TYPESCRIPT_CHAPTERS: Chapter[] = [
  {
    id: "ts-intro",
    slug: "ts-intro",
    title: "TypeScript Introduction",
    section: "TS Tutorial",
    summary: "TypeScript is JavaScript with syntax for types. It adds static typing to prevent runtime errors.",
    content: [
      {
        heading: "What is TypeScript?",
        description: [
          "TypeScript is a syntactic superset of JavaScript which adds static typing.",
          "TypeScript code transforms (transpiles) into pure JavaScript via the TypeScript compiler (tsc).",
          "It catches errors early at development/compile-time rather than during production execution."
        ],
        example: {
          title: "Type Annotations in TypeScript",
          code: `let firstName: string = "Dylan";\nlet age: number = 30;\nlet isStudent: boolean = false;\n\nconsole.log(\`User \${firstName} is \${age} years old.\`);`,
          output: "User Dylan is 30 years old."
        },
        exercise: {
          question: "Annotate the variable message as a string.",
          codeSnippet: "let message: ___ = \"Hello TypeScript\";",
          correctAnswer: "string",
          hint: "The primitive type for text in TS."
        }
      }
    ]
  },
  {
    id: "ts-interfaces",
    slug: "ts-interfaces",
    title: "TypeScript Interfaces & Types",
    section: "TS Tutorial",
    summary: "Interfaces are used to define the shape and structure of objects in TypeScript.",
    content: [
      {
        heading: "Defining and Extending Interfaces",
        description: [
          "Interfaces define contracts that objects must satisfy.",
          "Use the ? modifier to designate optional fields.",
          "Interfaces can be extended using the extends keyword."
        ],
        example: {
          title: "User Interface Example",
          code: `interface User {\n  id: number;\n  name: string;\n  email?: string; // optional\n}\n\nconst user: User = {\n  id: 101,\n  name: "Faizan"\n};\n\nconsole.log("Registered:", user.name);`,
          output: "Registered: Faizan"
        },
        exercise: {
          question: "Declare an interface named Person.",
          codeSnippet: "___ Person {\n  name: string;\n  age: number;\n}",
          correctAnswer: "interface",
          hint: "The interface keyword."
        }
      }
    ]
  },
  {
    id: "ts-generics",
    slug: "ts-generics",
    title: "TypeScript Generics",
    section: "TS Tutorial",
    summary: "Generics allow creating reusable components and functions that can work over a variety of types rather than a single one.",
    content: [
      {
        heading: "Creating Generic Functions",
        description: [
          "Generics use type variables (typically <T>) to capture the type argument.",
          "This preserves exact type safety when values pass in and return out of functions."
        ],
        example: {
          title: "Identity Generic Function",
          code: `function getFirstElement<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\nconst num = getFirstElement([10, 20, 30]);\nconst str = getFirstElement(["apple", "banana"]);\n\nconsole.log("First number:", num);\nconsole.log("First string:", str);`,
          output: "First number: 10\nFirst string: apple"
        },
        exercise: {
          question: "Specify the type placeholder for generic type T inside angle brackets.",
          codeSnippet: "function identity<___>(arg: T): T { return arg; }",
          correctAnswer: "T",
          hint: "Standard generic parameter letter."
        }
      }
    ]
  }
];
