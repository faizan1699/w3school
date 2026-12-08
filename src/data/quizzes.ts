export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface LanguageQuiz {
  title: string;
  questions: QuizQuestion[];
}

const question = (
  id: string,
  text: string,
  options: [string, string, string, string],
  correctIndex: number,
): QuizQuestion => ({ id, question: text, options, correctIndex });

export const PASSING_SCORE = 75;

export const QUIZZES_BY_LANGUAGE: Record<string, LanguageQuiz> = {
  python: {
    title: "Python Fundamentals",
    questions: [
      question("python-1", "Which keyword begins a function definition in Python?", ["func", "def", "function", "fn"], 1),
      question("python-2", "Which list method adds an item to the end?", ["append()", "push()", "insertEnd()", "addLast()"], 0),
      question("python-3", "What does len([3, 5, 8]) return?", ["2", "3", "8", "16"], 1),
      question("python-4", "How do you read the value stored under the key 'name' in a dictionary called user?", ["user.name", "user->name", "user['name']", "user(name)"], 2),
    ],
  },
  r: {
    title: "R Fundamentals",
    questions: [
      question("r-1", "Which function combines values into a vector?", ["vector()", "combine()", "c()", "list()"], 2),
      question("r-2", "Which operator is commonly used to assign a value in R?", ["==", "<-", "=>", "::"], 1),
      question("r-3", "What does values[1] select from an R vector?", ["The first value", "The second value", "The last value", "Every value"], 0),
      question("r-4", "How do you select the score column from a data frame named results?", ["results.score", "results::score", "results$score", "results->score"], 2),
    ],
  },
  javascript: {
    title: "JavaScript Fundamentals",
    questions: [
      question("javascript-1", "Which keyword declares a block-scoped variable that cannot be reassigned?", ["var", "let", "const", "static"], 2),
      question("javascript-2", "Which array method transforms every item into a new value?", ["filter()", "map()", "find()", "reduceTo()"], 1),
      question("javascript-3", "Which operator compares both value and type?", ["==", "=", "===", "!==="], 2),
      question("javascript-4", "Which token separates the parameters and body of an arrow function?", ["->", "=>", "::", "<-"], 1),
    ],
  },
  html: {
    title: "HTML Fundamentals",
    questions: [
      question("html-1", "Which attribute sets the destination of a link?", ["src", "href", "target", "rel"], 1),
      question("html-2", "Which image attribute provides alternative text?", ["title", "caption", "alt", "name"], 2),
      question("html-3", "Which element represents the main content of a page?", ["<section>", "<main>", "<body>", "<content>"], 1),
      question("html-4", "Which element associates text with a form control?", ["<label>", "<legend>", "<span>", "<strong>"], 0),
    ],
  },
  css: {
    title: "CSS Fundamentals",
    questions: [
      question("css-1", "Which selector targets an element with id=\"menu\"?", [".menu", "#menu", "menu", "*menu"], 1),
      question("css-2", "Which declaration creates a flex formatting context?", ["position: flex", "display: flex", "layout: flex", "flex: display"], 1),
      question("css-3", "Which property controls the space outside an element's border?", ["padding", "gap", "margin", "spacing"], 2),
      question("css-4", "Which at-rule applies styles conditionally based on viewport size?", ["@supports", "@container", "@media", "@layer"], 2),
    ],
  },
  sql: {
    title: "SQL Fundamentals",
    questions: [
      question("sql-1", "Which statement reads rows from a table?", ["GET", "SELECT", "READ", "OPEN"], 1),
      question("sql-2", "Which clause filters rows before they are returned?", ["ORDER BY", "GROUP BY", "WHERE", "JOIN"], 2),
      question("sql-3", "Which expression counts rows in a query result?", ["COUNT(*)", "SUM(*)", "ROWS()", "TOTAL(*)"], 0),
      question("sql-4", "Which join returns rows with matching keys in both tables?", ["INNER JOIN", "CROSS JOIN", "FULL JOIN", "LEFT ONLY"], 0),
    ],
  },
  typescript: {
    title: "TypeScript Fundamentals",
    questions: [
      question("typescript-1", "Which annotation gives a variable the string type?", ["name: text", "name: string", "string name", "name -> string"], 1),
      question("typescript-2", "Which keyword declares an object shape that can be implemented by a class?", ["interface", "shape", "typeclass", "contract"], 0),
      question("typescript-3", "Which type describes a value that can be either a string or a number?", ["string & number", "string | number", "string / number", "string + number"], 1),
      question("typescript-4", "Which syntax declares an array of numbers?", ["number[]", "array<number>", "numbers[]", "number{}"], 0),
    ],
  },
  cpp: {
    title: "C++ Fundamentals",
    questions: [
      question("cpp-1", "Which header provides std::cout?", ["<stdio.h>", "<iostream>", "<console>", "<output>"], 1),
      question("cpp-2", "Which standard container stores a resizable sequence of integers?", ["std::array<int>", "std::vector<int>", "std::stack<int>", "std::pair<int>"], 1),
      question("cpp-3", "Which operator sends a value to std::cout?", ["<<", ">>", "->", "::"], 0),
      question("cpp-4", "What is the conventional return type of a C++ program's main function?", ["void", "bool", "int", "char"], 2),
    ],
  },
  java: {
    title: "Java Fundamentals",
    questions: [
      question("java-1", "Which keyword creates a new object from a class?", ["make", "new", "create", "alloc"], 1),
      question("java-2", "Which method signature is a conventional Java application entry point?", ["public void start()", "public static void main(String[] args)", "static int main()", "private main(String args)"], 1),
      question("java-3", "Which statement prints a line to the standard output stream?", ["System.out.println()", "Console.write()", "print.line()", "Output.log()"], 0),
      question("java-4", "Which keyword declares that a class inherits from another class?", ["implements", "inherits", "extends", "with"], 2),
    ],
  },
  go: {
    title: "Go Fundamentals",
    questions: [
      question("go-1", "Which keyword declares a function in Go?", ["func", "fn", "def", "function"], 0),
      question("go-2", "Which operator declares and initializes a local variable?", [":=", "<-", "=>", "::"], 0),
      question("go-3", "Which keyword iterates over a slice or map?", ["each", "range", "loop", "foreach"], 1),
      question("go-4", "Which type represents a sequence of integers in Go?", ["int[]", "Array<int>", "[]int", "list[int]"], 2),
    ],
  },
  rust: {
    title: "Rust Fundamentals",
    questions: [
      question("rust-1", "Which keyword declares a function in Rust?", ["func", "fn", "def", "fun"], 1),
      question("rust-2", "What must be added to a Rust binding that will be reassigned?", ["var", "mut", "change", "set"], 1),
      question("rust-3", "Which macro is commonly used to create a vector from listed values?", ["array!", "Vec[]", "vec!", "list!"], 2),
      question("rust-4", "Which punctuation ends a Rust statement?", [".", ":", ";", ","], 2),
    ],
  },
  c: {
    title: "C Fundamentals",
    questions: [
      question("c-1", "Which standard header declares printf?", ["<iostream>", "<stdio.h>", "<print.h>", "<stdlib>"], 1),
      question("c-2", "What is the conventional return type of a C program's main function?", ["void", "int", "char", "long"], 1),
      question("c-3", "Which format specifier prints an int with printf?", ["%s", "%f", "%d", "%c"], 2),
      question("c-4", "What is the index of the first element in a C array?", ["0", "1", "-1", "It has no index"], 0),
    ],
  },
  csharp: {
    title: "C# Fundamentals",
    questions: [
      question("csharp-1", "Which method writes a line to the console in C#?", ["Console.WriteLine()", "System.print()", "Console.println()", "Write.line()"], 0),
      question("csharp-2", "Which keyword declares a class in C#?", ["object", "class", "structural", "type"], 1),
      question("csharp-3", "Which namespace contains the generic List<T> collection?", ["System.Collections.Generic", "System.Lists", "Microsoft.Collections", "System.Data"], 0),
      question("csharp-4", "Which keyword declares a value that cannot be reassigned?", ["let", "val", "const", "fixed"], 2),
    ],
  },
  php: {
    title: "PHP Fundamentals",
    questions: [
      question("php-1", "Which opening tag begins a PHP block?", ["<php>", "<?php", "<script php>", "<?"], 1),
      question("php-2", "Which language construct outputs text in PHP?", ["echo", "write", "printline", "console.log"], 0),
      question("php-3", "Which character begins a PHP variable name?", ["@", "$", "#", "%"], 1),
      question("php-4", "Which keyword declares a named function in PHP?", ["def", "func", "function", "method"], 2),
    ],
  },
  ruby: {
    title: "Ruby Fundamentals",
    questions: [
      question("ruby-1", "Which method commonly prints text with a newline in Ruby?", ["echo", "puts", "console.log", "writeLine"], 1),
      question("ruby-2", "Which keyword begins a method definition in Ruby?", ["function", "def", "method", "fn"], 1),
      question("ruby-3", "Which method can iterate over each item in an array?", ["forEach", "each", "range", "iterate"], 1),
      question("ruby-4", "Which prefix identifies an instance variable in Ruby?", ["$", "@", "#", "&"], 1),
    ],
  },
  kotlin: {
    title: "Kotlin Fundamentals",
    questions: [
      question("kotlin-1", "Which keyword declares a function in Kotlin?", ["fun", "fn", "func", "def"], 0),
      question("kotlin-2", "Which keyword declares a read-only local variable?", ["var", "let", "val", "const"], 2),
      question("kotlin-3", "Which syntax inserts a variable into a Kotlin string?", ["{name}", "${name}", "#name", "%name"], 1),
      question("kotlin-4", "Which function creates a read-only list from listed values?", ["arrayOf()", "listOf()", "vectorOf()", "setList()"], 1),
    ],
  },
  swift: {
    title: "Swift Fundamentals",
    questions: [
      question("swift-1", "Which keyword declares a constant in Swift?", ["var", "let", "const", "val"], 1),
      question("swift-2", "Which keyword declares a function in Swift?", ["func", "fn", "def", "fun"], 0),
      question("swift-3", "Which function writes a value to the console?", ["echo()", "puts()", "print()", "console.log()"], 2),
      question("swift-4", "Which literal creates an array of integers?", ["(1, 2, 3)", "{1, 2, 3}", "[1, 2, 3]", "array(1, 2, 3)"], 2),
    ],
  },
  bash: {
    title: "Bash Fundamentals",
    questions: [
      question("bash-1", "Which command prints text in Bash?", ["echo", "print", "write", "say"], 0),
      question("bash-2", "Which character reads a shell variable named name?", ["@", "$", "#", "%"], 1),
      question("bash-3", "Which operator sends one command's output into another command?", ["|", ">", ">>", "&&"], 0),
      question("bash-4", "Which option makes Bash exit when a command fails?", ["set -e", "set -x", "set -v", "set +e"], 0),
    ],
  },
  powershell: {
    title: "PowerShell Fundamentals",
    questions: [
      question("powershell-1", "Which cmdlet writes text to the pipeline?", ["Write-Output", "echo", "print", "Console.Log"], 0),
      question("powershell-2", "Which character begins a PowerShell variable?", ["@", "$", "#", "%"], 1),
      question("powershell-3", "Which cmdlet filters objects in a pipeline?", ["Sort-Object", "Where-Object", "Select-Object", "Get-Object"], 1),
      question("powershell-4", "Which parameter turns a non-terminating error into a catchable one?", ["-ErrorAction Stop", "-ErrorAction Continue", "-Silent", "-NoError"], 0),
    ],
  },
  react: {
    title: "React Fundamentals",
    questions: [
      question("react-1", "What syntax lets React components describe UI with HTML-like markup?", ["JSX", "SQL", "YAML", "Pug"], 0),
      question("react-2", "Which hook creates local component state?", ["useEffect", "useState", "useMemo", "useRef"], 1),
      question("react-3", "Which prop helps React identify each item in a list?", ["id", "key", "ref", "name"], 1),
      question("react-4", "Which hook runs side effects after rendering?", ["useState", "useEffect", "useContext", "useReducer"], 1),
    ],
  },
  node: {
    title: "Node.js Fundamentals",
    questions: [
      question("node-1", "Which command runs a Node.js file named app.js?", ["npm app.js", "node app.js", "run app.js", "js app.js"], 1),
      question("node-2", "Which function loads a CommonJS module?", ["import()", "require()", "load()", "use()"], 1),
      question("node-3", "Which built-in module reads and writes files?", ["path", "http", "fs", "os"], 2),
      question("node-4", "Which object reads environment variables in Node.js?", ["process.env", "env.config", "os.env", "global.env"], 0),
    ],
  },
  mongodb: {
    title: "MongoDB Fundamentals",
    questions: [
      question("mongodb-1", "What is a group of MongoDB documents called?", ["table", "collection", "folder", "schema"], 1),
      question("mongodb-2", "Which method inserts a single document?", ["insert()", "insertOne()", "addOne()", "create()"], 1),
      question("mongodb-3", "Which operator matches values greater than or equal to a number?", ["$gt", "$gte", "$eq", "$in"], 1),
      question("mongodb-4", "Which aggregation stage groups documents by a field?", ["$match", "$project", "$group", "$sort"], 2),
    ],
  },
  "machine-learning": {
    title: "Machine Learning Fundamentals",
    questions: [
      question("ml-1", "Which learning style uses labeled examples?", ["Unsupervised", "Supervised", "Reinforcement", "Clustering"], 1),
      question("ml-2", "What do we call the input columns used by a model?", ["Labels", "Features", "Weights", "Predictions"], 1),
      question("ml-3", "Why do we keep a separate test set?", ["To train faster", "To evaluate on unseen data", "To increase features", "To remove labels"], 1),
      question("ml-4", "What problem occurs when a model memorizes training data?", ["Underfitting", "Overfitting", "Clustering", "Regularization"], 1),
    ],
  },
  "artificial-intelligence": {
    title: "Artificial Intelligence Fundamentals",
    questions: [
      question("ai-1", "Which AI area explores states to reach a goal?", ["Search", "Compilation", "Styling", "Indexing"], 0),
      question("ai-2", "Which data structure does breadth-first search use?", ["Stack", "Queue", "Tree", "Heap"], 1),
      question("ai-3", "Which function introduces non-linearity in a neural network?", ["Loss", "Activation", "Bias", "Weight"], 1),
      question("ai-4", "What should remain in the loop for high-impact AI decisions?", ["Human review", "More ads", "Hidden data", "No monitoring"], 0),
    ],
  },
  "llm-engineering": {
    title: "LLM Engineering Fundamentals",
    questions: [
      question("llm-1", "What does a language model predict next?", ["Pixel", "Token", "Database row", "CSS rule"], 1),
      question("llm-2", "What does RAG add to an LLM prompt?", ["Retrieved documents", "More ads", "A compiler", "A database index"], 0),
      question("llm-3", "What should every LLM feature have before release?", ["An evaluation set", "Unlimited tools", "No logs", "A single prompt"], 0),
      question("llm-4", "Which risk should prompt safety defend against?", ["Prompt injection", "CSS nesting", "Disk defragmentation", "DNS caching"], 0),
    ],
  },
};

export function getPublicQuiz(language: string) {
  const quiz = QUIZZES_BY_LANGUAGE[language];
  if (!quiz) {
    return null;
  }

  return {
    title: quiz.title,
    questions: quiz.questions.map(({ id, question, options }) => ({
      id,
      question,
      options,
    })),
  };
}
