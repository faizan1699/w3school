import { createAdvancedChapter } from "./helpers";

export const HTML_ADVANCED = createAdvancedChapter(
  "html",
  "HTML",
  "Write semantic, accessible markup and build forms that guide users.",
  [
    {
      heading: "Semantic accessibility",
      description: [
        "Semantic elements describe the purpose of content. Screen readers and search engines use those roles.",
        "Add landmarks, labels, and alternative text so every user can navigate the page.",
      ],
      code: `<nav aria-label="Main navigation">\n  <a href="/">Home</a>\n  <a href="/courses">Courses</a>\n</nav>\n<main>\n  <h1>Student hub</h1>\n</main>`,
      output: "A labelled navigation landmark and a main region.",
      exercise: {
        question: "Which attribute labels a navigation landmark for assistive technology?",
        codeSnippet: "<nav ___=\"Main navigation\">",
        correctAnswer: "aria-label",
        hint: "It names the landmark.",
      },
    },
    {
      heading: "Forms and validation",
      description: [
        "Every form control should have a label. The for attribute connects a label to an input id.",
        "Native input types and required provide useful validation before JavaScript runs.",
      ],
      code: `<label for="email">Email</label>\n<input id="email" name="email" type="email" required />\n<button type="submit">Join</button>`,
      output: "A required email field with a connected label.",
      exercise: {
        question: "Which input type asks the browser to validate an email address?",
        codeSnippet: "<input type=\"___\" />",
        correctAnswer: "email",
        hint: "It is the name of the value being checked.",
      },
    },
  ],
);

export const CSS_ADVANCED = createAdvancedChapter(
  "css",
  "CSS",
  "Create responsive layouts with Grid, custom properties, and container queries.",
  [
    {
      heading: "Grid and custom properties",
      description: [
        "CSS Grid lays out rows and columns together. repeat and fr units create flexible tracks.",
        "Custom properties store reusable values that can be changed at different scopes.",
      ],
      code: `:root { --gap: 1rem; }\n\n.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: var(--gap);\n}`,
      output: "Two responsive columns with a shared gap.",
      exercise: {
        question: "Which unit shares leftover space in a grid track?",
        codeSnippet: "grid-template-columns: 1fr 2___;",
        correctAnswer: "fr",
        hint: "It stands for fraction.",
      },
    },
    {
      heading: "Container queries",
      description: [
        "Container queries style children based on the size of their container, not the whole viewport.",
        "This makes reusable components respond to the space they actually receive.",
      ],
      code: `.card { container-type: inline-size; }\n\n@container (min-width: 30rem) {\n  .card h2 { font-size: 2rem; }\n}`,
      output: "A card heading that grows inside wide containers.",
      exercise: {
        question: "Which at-rule applies styles based on a container size?",
        codeSnippet: "@___ (min-width: 30rem) { ... }",
        correctAnswer: "container",
        hint: "It is named after the element being measured.",
      },
    },
  ],
);

export const SQL_ADVANCED = createAdvancedChapter(
  "sql",
  "SQL",
  "Use CTEs, window functions, and transactions for analytical and reliable queries.",
  [
    {
      heading: "CTEs and window functions",
      description: [
        "A common table expression names a temporary query with WITH, making complex queries easier to read.",
        "Window functions calculate values across related rows without collapsing the result set.",
      ],
      code: `WITH ranked AS (\n  SELECT name, score,\n         RANK() OVER (ORDER BY score DESC) AS position\n  FROM students\n)\nSELECT name, score\nFROM ranked\nWHERE position <= 3;`,
      output: "The top three students with their rank.",
      exercise: {
        question: "Which clause begins a common table expression?",
        codeSnippet: "___ ranked AS (SELECT ...)",
        correctAnswer: "WITH",
        hint: "It introduces a named temporary query.",
      },
    },
    {
      heading: "Transactions",
      description: [
        "A transaction groups statements so they succeed or fail together.",
        "Use BEGIN and COMMIT around related writes. ROLLBACK cancels changes when something goes wrong.",
      ],
      code: `BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;`,
      output: "Both balance changes are committed atomically.",
      exercise: {
        question: "Which statement cancels an open transaction?",
        codeSnippet: "___;",
        correctAnswer: "ROLLBACK",
        hint: "It undoes uncommitted changes.",
      },
    },
  ],
);

export const TYPESCRIPT_ADVANCED = createAdvancedChapter(
  "typescript",
  "TypeScript",
  "Model reusable APIs with generics, utility types, and discriminated unions.",
  [
    {
      heading: "Generics",
      description: [
        "Generics preserve the relationship between input and output types instead of falling back to any.",
        "Type parameters make functions, classes, and data structures reusable without losing safety.",
      ],
      code: `function identity<T>(value: T): T {\n  return value;\n}\n\nconst message = identity("hello");\nconsole.log(message.toUpperCase());`,
      output: "HELLO",
      exercise: {
        question: "Which syntax declares a generic type parameter?",
        codeSnippet: "function identity<___>(value: T) {}",
        correctAnswer: "T",
        hint: "It is the conventional first type parameter name.",
      },
    },
    {
      heading: "Utility types and unions",
      description: [
        "Utility types derive new types from existing ones. Pick selects fields, Omit removes them, and Partial makes them optional.",
        "Discriminated unions use a shared literal field so TypeScript can narrow the possible variants.",
      ],
      code: `type User = { id: number; name: string; email?: string };\ntype UserPreview = Pick<User, "id" | "name">;\n\nconst preview: UserPreview = { id: 1, name: "Ada" };\nconsole.log(preview.name);`,
      output: "Ada",
      exercise: {
        question: "Which utility type selects only chosen fields?",
        codeSnippet: "type Preview = ___<User, \"id\" | \"name\">;",
        correctAnswer: "Pick",
        hint: "It picks a subset of properties.",
      },
    },
  ],
);
