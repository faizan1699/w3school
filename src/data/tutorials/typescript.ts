import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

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
  },
  createChapter({
    id: "ts-discriminated-unions",
    title: "TypeScript Discriminated Unions",
    section: "TS Tutorial",
    summary:
      "Model success, loading, and error states with discriminated unions and narrow them safely using type guards.",
    sections: [
      {
        heading: "Modelling States with a Shared Tag",
        description: [
          "A discriminated union combines object types that share a literal property such as status or kind.",
          "TypeScript narrows the union when you check the shared property, so only valid fields are available.",
          "This pattern prevents impossible combinations such as a loading state that also has an error message."
        ],
        code: `type LoadState =\n  | { status: "loading" }\n  | { status: "success"; data: string }\n  | { status: "error"; message: string };\n\nfunction render(state: LoadState) {\n  if (state.status === "success") {\n    return state.data;\n  }\n  if (state.status === "error") {\n    return state.message;\n  }\n  return "Loading...";\n}\n\nconsole.log(render({ status: "success", data: "Lesson ready" }));`,
        output: "Lesson ready",
        notes: [
          "Use a switch statement with an exhaustive default check to catch missing states during development.",
          "Keep the discriminant property literal, for example status: \"success\", not status: string."
        ],
        exercise: {
          question: "Which keyword creates a type alias for a union?",
          codeSnippet: "___ Result = { ok: true } | { ok: false };",
          correctAnswer: "type",
          hint: "It is the type alias keyword."
        }
      },
      {
        heading: "Type Guards and Exhaustiveness",
        description: [
          "The typeof operator narrows primitive values, while the in operator narrows object shapes.",
          "Custom type predicates return a boolean and tell TypeScript exactly which type passed the check.",
          "A never assignment in the default branch helps confirm every union member was handled."
        ],
        code: `function describe(value: string | number | string[]) {\n  if (Array.isArray(value)) {\n    return \`List with \${value.length} items\`;\n  }\n  if (typeof value === "number") {\n    return \`Number: \${value}\`;\n  }\n  return \`Text: \${value}\`;\n}\n\nconsole.log(describe(["html", "css"]));\nconsole.log(describe(42));\nconsole.log(describe("TypeScript"));`,
        output: "List with 2 items\nNumber: 42\nText: TypeScript",
        notes: [
          "Avoid type assertions when a real runtime check can narrow the value safely.",
          "Type guards are especially useful when validating API responses before using them."
        ]
      }
    ]
  }),
  createChapter({
    id: "ts-modules-tooling",
    title: "TypeScript Modules & Build Setup",
    section: "TypeScript Tutorial",
    summary: "Split TypeScript code across modules and configure the compiler for a reliable build.",
    sections: [
      {
        heading: "Sharing code with modules and tsconfig",
        description: [
          "Use export to expose functions, types, and constants from a file. Import them with import { name } from \"./module\".",
          "A tsconfig.json controls strictness, module resolution, and the output directory used by tsc.",
          "Enable strict mode early so null checks and implicit any errors are caught during development."
        ],
        code: `// math.ts\nexport function double(value: number): number {\n  return value * 2;\n}\n\n// main.ts\nimport { double } from "./math";\n\nconst total: number = double(21);\nconsole.log(total);`,
        output: "42",
        notes: [
          "Use type-only imports when a symbol exists only at compile time.",
          "Run tsc --noEmit in continuous integration to type-check without producing files."
        ],
        exercise: {
          question: "Which keyword makes a function available to other TypeScript files?",
          codeSnippet: "___ function double(value: number) { return value * 2; }",
          correctAnswer: "export",
          hint: "It is the opposite of import."
        }
      }
    ]
  }),
  createChapter({
  "id": "ts-utility-types",
  "title": "TypeScript Utility Types",
  "section": "TypeScript Tutorial",
  "summary": "Derive safe types with Partial, Pick, Omit, Record, and ReturnType.",
  "sections": [
    {
      "heading": "Deriving types instead of duplicating them",
      "description": [
        "Utility types transform existing types so forms, patches, and lookup maps stay in sync with the original model.",
        "Omit removes fields such as server-generated IDs, while Partial and Pick model update payloads that include only some editable fields.",
        "Record builds a dictionary keyed by a specific string or union type, keeping lookups type-safe."
      ],
      "code": "interface Lesson {\n  id: string;\n  title: string;\n  minutes: number;\n  completed: boolean;\n}\n\ntype LessonDraft = Omit<Lesson, \"id\" | \"completed\">;\ntype LessonPatch = Partial<Pick<Lesson, \"title\" | \"minutes\">>;\ntype LessonMap = Record<string, Lesson>;\n\nconst draft: LessonDraft = { title: \"Utility types\", minutes: 8 };\nconst patch: LessonPatch = { minutes: 10 };\nconst lessons: LessonMap = {};",
      "output": "Compiles cleanly: draft has title and minutes, while patch may include either field.",
      "notes": [
        "Use Required when every optional field must be present and Readonly when callers should not mutate the object.",
        "ReturnType and Parameters extract function signatures so wrappers stay aligned with the functions they call."
      ],
      "exercise": {
        "question": "Which utility type makes every property optional?",
        "codeSnippet": "type LessonUpdate = ___<Lesson>;",
        "correctAnswer": "Partial",
        "hint": "It means not all fields are required."
      }
    }
  ]
}),
  createChapter({
  "id": "ts-mapped-conditional",
  "title": "TypeScript Mapped & Conditional Types",
  "section": "TypeScript Tutorial",
  "summary": "Transform object types with mapped keys, key remapping, and conditional type logic.",
  "sections": [
    {
      "heading": "Building types from other types",
      "description": [
        "A mapped type iterates over the keys of an existing type and produces a new property type for each key.",
        "Conditional types use extends to choose between two result types based on whether a type matches a pattern.",
        "Key remapping with as can rename properties or remove them entirely when a condition resolves to never."
      ],
      "code": "type Lesson = {\n  title: string;\n  minutes: number;\n  completed: boolean;\n};\n\ntype Flags<T> = {\n  [Key in keyof T]: boolean;\n};\n\ntype Editable<T> = {\n  [Key in keyof T as T[Key] extends boolean ? never : Key]: T[Key];\n};\n\nconst flags: Flags<Lesson> = {\n  title: true,\n  minutes: false,\n  completed: true,\n};\n\nconst editable: Editable<Lesson> = {\n  title: \"Mapped types\",\n  minutes: 12,\n};",
      "output": "Compiles cleanly: flags requires a boolean for every field, and editable removes the boolean completed field.",
      "notes": [
        "Mapped types are the foundation of utilities such as Partial, Readonly, and Record.",
        "Keep conditional types readable by naming intermediate types instead of nesting every condition inline."
      ],
      "exercise": {
        "question": "Which keyword remaps keys inside a TypeScript mapped type?",
        "codeSnippet": "[Key in keyof T ___ Key]: T[Key]",
        "correctAnswer": "as",
        "hint": "It filters or renames each key."
      }
    }
  ]
}),
  createChapter({
    id: "ts-declaration-files",
    title: "TypeScript Declaration Files & Ambient Types",
    section: "TypeScript Tutorial",
    summary: "Describe untyped JavaScript APIs with .d.ts files, extend global types safely, and publish declarations for libraries.",
    sections: [
      {
        heading: "Writing a .d.ts file for untyped JavaScript",
        description: [
          "A declaration file ends in .d.ts and contains only type information; TypeScript uses it to type-check calls without emitting any runtime code.",
          "Use declare function, declare const, and interface to describe the shape of a JavaScript module that ships without its own types.",
          "Place declarations next to the module or in a types folder included by tsconfig so the compiler can resolve them before checking imports."
        ],
        code: `// math-utils.d.ts
declare function slugify(input: string): string;
declare const VERSION: string;
declare function createId(prefix: string, random: () => number): string;

// app.ts
const slug = slugify("TypeScript Basics");
const id = createId("lesson", Math.random);
console.log(slug, id, VERSION);`,
        output: "The editor provides signatures and return types for slugify, createId, and VERSION while the generated JavaScript contains only the calls.",
        notes: [
          "Declaration files describe existing runtime behavior; they cannot implement a missing function.",
          "Avoid using any in public declarations because it removes type safety for every consumer of the module."
        ],
        exercise: {
          question: "Which keyword introduces a runtime declaration inside a .d.ts file?",
          codeSnippet: "// math-utils.d.ts\n___ function slugify(input: string): string;",
          correctAnswer: "declare",
          hint: "It tells TypeScript that the implementation exists elsewhere."
        }
      },
      {
        heading: "Module augmentation and global declarations",
        description: [
          "Module augmentation uses declare module with the exact module name to add or refine exported types without editing the original library.",
          "Inside a module, wrap extensions to built-in globals such as Window in declare global; keep export {} at the top so the file remains a module.",
          "Prefer a custom interface and explicit imports over global declarations when possible, because globals are visible across the entire project."
        ],
        code: `// src/types/analytics.d.ts
export {};

declare global {
  interface Window {
    analytics?: {
      track(event: string, payload?: Record<string, unknown>): void;
    };
  }
}

// src/app.ts
window.analytics?.track("lesson_opened", { language: "typescript" });`,
        output: "TypeScript accepts window.analytics and checks the event name and payload shape, while optional chaining keeps the call safe at runtime.",
        notes: [
          "Omitting export {} turns the file into a script, which changes how declare global and module augmentation behave.",
          "Keep augmentation files inside the include paths of tsconfig so every build and editor session sees them."
        ],
        exercise: {
          question: "Which block extends existing global interfaces from inside a module?",
          codeSnippet: "export {};\n___ {\n  interface Window { analytics?: Analytics; }\n}",
          correctAnswer: "declare global",
          hint: "It has two words and starts with the declare keyword."
        }
      },
      {
        heading: "Generating and publishing declarations",
        description: [
          "Enable declaration in tsconfig so tsc emits a matching .d.ts file next to each compiled module; declarationMap adds source maps that jump back to the original TypeScript.",
          "For a library that only distributes types alongside a bundled JavaScript file, use emitDeclarationOnly with outDir set to a types folder.",
          "Point package.json at the generated entry with the types field, then run tsc --noEmit in a consumer project to verify the published types resolve correctly."
        ],
        code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "declaration": true,
    "declarationMap": true,
    "emitDeclarationOnly": true,
    "outDir": "dist/types",
    "strict": true
  },
  "include": ["src"]
}

// package.json excerpt
{
  "name": "lesson-kit",
  "types": "dist/types/index.d.ts",
  "files": ["dist"]
}`,
        output: "tsc writes declaration files and declaration maps into dist/types, and consumers receive full IntelliSense from the package's types entry.",
        notes: [
          "Export only supported public APIs from src/index.ts so internal modules do not become part of your type surface.",
          "Run declaration generation in CI to catch exported types that accidentally reference private or missing modules."
        ],
        exercise: {
          question: "Which compiler option makes tsc emit matching .d.ts files?",
          codeSnippet: "{\n  \"compilerOptions\": { \"___\": true }\n}",
          correctAnswer: "declaration",
          hint: "It controls whether declaration files are generated."
        }
      }
    ]
  }),
  createChapter({
    id: "ts-zod-validation",
    title: "TypeScript Runtime Validation with Zod",
    section: "TypeScript Tutorial",
    summary: "Validate untrusted input at runtime with Zod schemas and infer TypeScript types from them.",
    sections: [
      {
        heading: "Defining your first schema",
        description: [
          "TypeScript types disappear at runtime, so data from requests, forms, and local storage still needs runtime checks. Zod describes both a validator and a static type in one declaration.",
          "z.object builds a schema from field validators, while z.infer extracts the TypeScript type from that schema so the validator and the compiler stay aligned."
        ],
        code: `import { z } from "zod";

const LearnerSchema = z.object({
  name: z.string().min(1),
  age: z.number().int().positive(),
});

type Learner = z.infer<typeof LearnerSchema>;

const result = LearnerSchema.safeParse({ name: "Ada", age: 31 });

if (result.success) {
  const learner: Learner = result.data;
  console.log("Valid learner: " + learner.name);
} else {
  console.log(result.error.issues);
}`,
        output: "Valid learner: Ada",
        notes: [
          "safeParse returns a discriminated union with success, data, and error, so TypeScript narrows the result without a try/catch block.",
          "Keep schemas close to the API or form boundary and reuse exported schemas instead of repeating validation rules."
        ],
        exercise: {
          question: "Which schema method validates input and returns a success flag instead of throwing?",
          codeSnippet: "const result = LearnerSchema.___({ name: \"Ada\", age: 31 });",
          correctAnswer: "safeParse",
          hint: "The safe version returns a result object rather than throwing an exception."
        }
      },
      {
        heading: "Optional fields, defaults, and coercion",
        description: [
          "Optional fields accept undefined and stay optional in the inferred type. Defaults fill in a value when a field is missing, which is useful for checkboxes and flags.",
          "Form data and query strings arrive as text, so z.coerce converts values such as age or page numbers before the normal validators run."
        ],
        code: `import { z } from "zod";

const SignupSchema = z.object({
  email: z.string().email(),
  newsletter: z.boolean().default(false),
  website: z.string().url().optional(),
});

const signup = SignupSchema.parse({ email: "ada@example.com" });

console.log(signup.newsletter);
console.log(signup.website ?? "No website");`,
        output: "false\nNo website",
        notes: [
          "A default applies when the input is undefined, while an optional field may be omitted without adding a value.",
          "Use z.coerce.number() for URL or form values, and still combine it with checks such as .int() and .positive()."
        ],
        exercise: {
          question: "Which schema method supplies a fallback value when a field is missing?",
          codeSnippet: "newsletter: z.boolean().___(false),",
          correctAnswer: "default",
          hint: "It matches the word for a value that applies when nothing is provided."
        }
      },
      {
        heading: "Formatting validation errors",
        description: [
          "When a schema fails, error.flatten() groups issues into fieldErrors by field name and formErrors for object-level problems. That shape maps cleanly to form validation messages.",
          "Pass custom messages to individual validators so learners see actionable guidance such as what to fix instead of a low-level schema description."
        ],
        code: `import { z } from "zod";

const SignupSchema = z.object({
  email: z.string().email("Enter a valid email"),
  username: z.string().min(3, "Username needs at least 3 characters"),
});

const result = SignupSchema.safeParse({
  email: "learner@",
  username: "al",
});

if (!result.success) {
  const { fieldErrors } = result.error.flatten();
  console.log(JSON.stringify(fieldErrors));
}`,
        output: "{\"email\":[\"Enter a valid email\"],\"username\":[\"Username needs at least 3 characters\"]}",
        notes: [
          "Check result.success before reading result.data and result.error so TypeScript can narrow the union.",
          "For nested objects, inspect the tree of issues or mirror the schema structure when mapping errors into a form."
        ],
        exercise: {
          question: "Which property from error.flatten() groups messages by field name?",
          codeSnippet: "const { ___ } = result.error.flatten();",
          correctAnswer: "fieldErrors",
          hint: "The name combines field with Errors."
        }
      },
      {
        heading: "Transforming and validating API payloads",
        description: [
          "A schema can clean up data with transform after validation succeeds. This is ideal at API boundaries where the wire format differs from the shape the UI wants to use.",
          "Transforms run after all field validators pass, so the callback can safely trim strings, convert identifiers, and add defaults without defensive checks."
        ],
        code: `import { z } from "zod";

const ApiLessonSchema = z.object({
  id: z.number(),
  title: z.string().min(1),
  published: z.boolean().default(true),
}).transform((row) => ({
  id: String(row.id),
  title: row.title.trim(),
  published: row.published,
}));

const lesson = ApiLessonSchema.parse({
  id: 42,
  title: "  Zod validation  ",
});

console.log(JSON.stringify(lesson));`,
        output: "{\"id\":\"42\",\"title\":\"Zod validation\",\"published\":true}",
        notes: [
          "z.input describes the value accepted by the schema, while z.output describes the transformed value returned by parse.",
          "Parse once at the boundary and pass the typed result through the rest of the application instead of validating the same object repeatedly."
        ],
        exercise: {
          question: "Which helper infers a TypeScript type from a Zod schema?",
          codeSnippet: "type Lesson = ___<typeof LessonSchema>;",
          correctAnswer: "z.infer",
          hint: "It starts with z. and means to infer a type."
        }
      }
    ]
  })
];
