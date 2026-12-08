import { createAdvancedChapter } from "./helpers";

export const RUST_ADVANCED = createAdvancedChapter(
  "rust",
  "Rust",
  "Use ownership, traits, and Result to write safe systems code.",
  [
    {
      heading: "Ownership and borrowing",
      description: [
        "Each Rust value has one owner. Ownership moves when a value is assigned or passed by value.",
        "Borrowing lets functions read or mutate a value without taking ownership. References must obey lifetime and aliasing rules.",
      ],
      code: `fn main() {\n    let name = String::from("Ada");\n    let greeting = format!("Hello, {name}");\n    println!("{greeting}");\n}`,
      output: "Hello, Ada",
      exercise: {
        question: "Which symbol creates a borrowed reference in Rust?",
        codeSnippet: "fn greet(name: ___String)",
        correctAnswer: "&",
        hint: "It is the ampersand.",
      },
    },
    {
      heading: "Traits and error handling",
      description: [
        "Traits define shared behavior. Implementations provide methods for a type.",
        "Result<T, E> represents success or failure. Use match, ?, or combinators instead of ignoring errors.",
      ],
      code: `fn parse_score(text: &str) -> Result<i32, std::num::ParseIntError> {\n    text.parse()\n}\n\nfn main() {\n    match parse_score("95") {\n        Ok(score) => println!("Score: {score}"),\n        Err(error) => println!("Invalid: {error}"),\n    }\n}`,
      output: "Score: 95",
      exercise: {
        question: "Which enum represents a recoverable error in Rust?",
        codeSnippet: "fn parse() -> ___<i32, Error>",
        correctAnswer: "Result",
        hint: "It has Ok and Err variants.",
      },
    },
  ],
);

export const PHP_ADVANCED = createAdvancedChapter(
  "php",
  "PHP",
  "Organize modern PHP with namespaces, Composer, and prepared database queries.",
  [
    {
      heading: "Namespaces and Composer",
      description: [
        "Namespaces prevent class name collisions in larger applications. Composer loads dependencies and your own classes with PSR-4 autoloading.",
        "Keep classes in files that match their namespace and class name.",
      ],
      code: `<?php\nnamespace App\\Services;\n\nclass Greeter {\n    public function greet(string $name): string {\n        return "Hello, $name";\n    }\n}\n\n$greeter = new Greeter();\necho $greeter->greet("Ada");`,
      output: "Hello, Ada",
      exercise: {
        question: "Which tool installs PHP dependencies and generates an autoloader?",
        codeSnippet: "___ require vendor/autoload.php;",
        correctAnswer: "composer",
        hint: "It is the standard PHP package manager.",
      },
    },
    {
      heading: "PDO and prepared statements",
      description: [
        "PDO provides a consistent database API. Prepared statements send SQL and values separately to prevent injection.",
        "Bind or pass values to execute instead of concatenating user input into SQL.",
      ],
      code: `<?php\n$stmt = $pdo->prepare(\n    "SELECT name, score FROM students WHERE score >= ?"\n);\n$stmt->execute([90]);\n\nforeach ($stmt as $row) {\n    echo $row["name"] . ": " . $row["score"];\n}`,
      output: "Ada: 95",
      exercise: {
        question: "Which PDO method prepares a statement for safe execution?",
        codeSnippet: "$pdo->___(\"SELECT * FROM students\")",
        correctAnswer: "prepare",
        hint: "It prepares the query before execution.",
      },
    },
  ],
);

export const RUBY_ADVANCED = createAdvancedChapter(
  "ruby",
  "Ruby",
  "Use blocks, modules, and expressive error handling to write idiomatic Ruby.",
  [
    {
      heading: "Blocks and modules",
      description: [
        "Blocks are reusable chunks of code passed to methods. each, map, and select are common collection methods.",
        "Modules group behavior and can be mixed into classes with include or extend.",
      ],
      code: `module Greeting\n  def greet(name)\n    "Hello, #{name}"\n  end\nend\n\nclass Student\n  include Greeting\nend\n\nputs Student.new.greet("Ada")`,
      output: "Hello, Ada",
      exercise: {
        question: "Which keyword mixes a module into a class?",
        codeSnippet: "class Student\n  ___ Greeting\nend",
        correctAnswer: "include",
        hint: "It includes the module's methods.",
      },
    },
    {
      heading: "Metaprogramming and errors",
      description: [
        "Ruby can define methods and behavior dynamically. Use metaprogramming sparingly and keep it readable.",
        "Rescue specific errors instead of every exception. Raise a meaningful error when a contract is broken.",
      ],
      code: `class Student\n  attr_accessor :name\nend\n\nbegin\n  raise ArgumentError, "Name is required"\nrescue ArgumentError => error\n  puts error.message\nend`,
      output: "Name is required",
      exercise: {
        question: "Which keyword handles an exception in Ruby?",
        codeSnippet: "begin\n  risky_call\n___ StandardError => error\nend",
        correctAnswer: "rescue",
        hint: "It rescues the program from the error.",
      },
    },
  ],
);

export const KOTLIN_ADVANCED = createAdvancedChapter(
  "kotlin",
  "Kotlin",
  "Model data with null safety and run asynchronous work with coroutines.",
  [
    {
      heading: "Null safety and data classes",
      description: [
        "Kotlin distinguishes nullable and non-nullable types. Use ?. for safe calls and ?: for a fallback value.",
        "Data classes generate equals, hashCode, toString, and copy for value-like records.",
      ],
      code: `data class Student(val name: String, val score: Int)\n\nfun main() {\n    val nickname: String? = null\n    println(nickname?.length ?: 0)\n    println(Student("Ada", 95))\n}`,
      output: "0\nStudent(name=Ada, score=95)",
      exercise: {
        question: "Which operator provides a fallback for a nullable value?",
        codeSnippet: "val name = nickname ___ \"Student\"",
        correctAnswer: "?:",
        hint: "It is the Elvis operator.",
      },
    },
    {
      heading: "Coroutines",
      description: [
        "Coroutines suspend instead of blocking a thread. launch starts a background job and async returns a result.",
        "Structured concurrency keeps child jobs tied to their parent scope.",
      ],
      code: `import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    launch {\n        delay(100)\n        println("Loaded")\n    }\n    println("Loading")\n}`,
      output: "Loading\nLoaded",
      exercise: {
        question: "Which builder starts a coroutine without returning a result?",
        codeSnippet: "___{ println(\"Working\") }",
        correctAnswer: "launch",
        hint: "It launches a job.",
      },
    },
  ],
);

export const SWIFT_ADVANCED = createAdvancedChapter(
  "swift",
  "Swift",
  "Use optionals, protocols, and async/await to write safe Apple-platform code.",
  [
    {
      heading: "Optionals and protocols",
      description: [
        "An optional may contain a value or nil. Use if let, guard let, or the nil-coalescing operator to unwrap safely.",
        "Protocols describe requirements that structs and classes can adopt.",
      ],
      code: `protocol Greeter {\n    func greet(name: String) -> String\n}\n\nstruct Friendly: Greeter {\n    func greet(name: String) -> String {\n        "Hello, \\(name)"\n    }\n}\n\nlet nickname: String? = nil\nprint(nickname ?? "Student")\nprint(Friendly().greet(name: "Ada"))`,
      output: "Student\nHello, Ada",
      exercise: {
        question: "Which operator supplies a default when an optional is nil?",
        codeSnippet: "let name = nickname ___ \"Student\"",
        correctAnswer: "??",
        hint: "It is the nil-coalescing operator.",
      },
    },
    {
      heading: "Async and await",
      description: [
        "Async functions can suspend while waiting for I/O. Await marks the point where the caller waits for the result.",
        "Use Task to start asynchronous work from synchronous code.",
      ],
      code: `func loadScore() async -> Int {\n    try? await Task.sleep(nanoseconds: 100_000_000)\n    return 95\n}\n\nTask {\n    let score = await loadScore()\n    print("Score: \\(score)")\n}`,
      output: "Score: 95",
      exercise: {
        question: "Which keyword marks an asynchronous function declaration?",
        codeSnippet: "func loadScore() ___ -> Int",
        correctAnswer: "async",
        hint: "It is the opposite of synchronous.",
      },
    },
  ],
);
