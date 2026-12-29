import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const RUST_CHAPTERS: Chapter[] = [
  {
    id: "rust-intro",
    slug: "rust-intro",
    title: "Rust Introduction",
    section: "Rust Tutorial",
    summary: "Start writing Rust programs and learn about variables, types, and immutable-by-default values.",
    content: [
      {
        heading: "Your first Rust program",
        description: [
          "Rust is a compiled systems language focused on performance and memory safety. An executable starts in the main function.",
          "The println! macro writes formatted text followed by a newline. The exclamation mark identifies it as a macro.",
        ],
        example: {
          title: "Hello, Rust",
          code: `fn main() {\n    println!("Hello, Rust!");\n}`,
          output: "Hello, Rust!",
        },
        exercise: {
          question: "Which function is the entry point of a Rust executable?",
          codeSnippet: "fn ___() { }",
          correctAnswer: "main",
          hint: "It has the same name as the entry point in many languages.",
        },
      },
      {
        heading: "Variables and mutability",
        description: [
          "Use let to bind a name to a value. Bindings are immutable by default; add mut when a value needs to change.",
          "Rust often infers types, but you can provide an annotation such as let count: i32 = 3.",
        ],
        example: {
          title: "Update a mutable binding",
          code: `fn main() {\n    let mut score = 10;\n    score += 5;\n    println!("{score}");\n}`,
          output: "15",
        },
        exercise: {
          question: "Which keyword allows a let binding to be changed?",
          codeSnippet: "let ___ count = 0;",
          correctAnswer: "mut",
          hint: "It is short for mutable.",
        },
      },
    ],
  },
  {
    id: "rust-control-flow",
    slug: "rust-control-flow",
    title: "Rust Conditions and Loops",
    section: "Rust Tutorial",
    summary: "Use if expressions, for loops, and ranges to control a Rust program.",
    content: [
      {
        heading: "If expressions",
        description: [
          "Rust if is an expression: each branch can produce a value. The value-producing branches must have compatible types.",
          "Unlike some languages, Rust requires the condition to be a boolean rather than implicitly converting numbers.",
        ],
        example: {
          title: "Choose a message",
          code: `fn main() {\n    let score = 82;\n    let result = if score >= 60 { "Pass" } else { "Try again" };\n    println!("{result}");\n}`,
          output: "Pass",
        },
        exercise: {
          question: "What type must a Rust if condition evaluate to?",
          codeSnippet: "if ___ { println!(\"ready\"); }",
          correctAnswer: "bool",
          hint: "It represents true or false.",
        },
      },
      {
        heading: "For loops and ranges",
        description: [
          "Use for to iterate over items. A range such as 1..=3 includes both its starting and ending values.",
          "The range form is useful for repeating an operation a known number of times.",
        ],
        example: {
          title: "Count with an inclusive range",
          code: `fn main() {\n    for number in 1..=3 {\n        println!("{number}");\n    }\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword begins a Rust loop that iterates over a range?",
          codeSnippet: "___ number in 1..=3 { }",
          correctAnswer: "for",
          hint: "It introduces iteration over each item.",
        },
      },
    ],
  },
  {
    id: "rust-functions-collections",
    slug: "rust-functions-collections",
    title: "Rust Functions and Vectors",
    section: "Rust Tutorial",
    summary: "Define typed functions and store a growable list of values in a vector.",
    content: [
      {
        heading: "Functions and return values",
        description: [
          "Declare a function with fn. Parameters need type annotations, and the return type follows an arrow.",
          "A final expression without a semicolon is returned from a function or block.",
        ],
        example: {
          title: "Return a doubled number",
          code: `fn double(number: i32) -> i32 {\n    number * 2\n}\n\nfn main() {\n    println!("{}", double(4));\n}`,
          output: "8",
        },
        exercise: {
          question: "Which keyword declares a function in Rust?",
          codeSnippet: "___ greet() { }",
          correctAnswer: "fn",
          hint: "It is a two-letter abbreviation.",
        },
      },
      {
        heading: "Vectors",
        description: [
          "A Vec<T> stores a growable sequence of values of type T. The vec! macro creates a vector from listed values.",
          "Use push to append an item and len to read the number of items.",
        ],
        example: {
          title: "Add an item to a vector",
          code: `fn main() {\n    let mut languages = vec!["Rust", "Go"];\n    languages.push("C");\n    println!("{}", languages.len());\n}`,
          output: "3",
        },
        exercise: {
          question: "Which method appends an item to a Rust vector?",
          codeSnippet: "languages.___(\"C\");",
          correctAnswer: "push",
          hint: "It means to add an item at the end.",
        },
      },
    ],
  },
  createChapter({
    id: "rust-error-handling",
    title: "Rust Error Handling",
    section: "Rust Tutorial",
    summary:
      "Represent missing values with Option, recoverable failures with Result, and propagate errors clearly using the question mark operator.",
    sections: [
      {
        heading: "Option and Result",
        description: [
          "Option<T> represents a value that may be absent: Some(value) or None.",
          "Result<T, E> represents success with Ok(value) or failure with Err(error).",
          "Use match, if let, or combinator methods such as map and unwrap_or to handle each case explicitly."
        ],
        code: `fn main() {\n    let parsed: Result<i32, _> = "42".parse::<i32>();\n    match parsed {\n        Ok(value) => println!("Parsed: {}", value),\n        Err(error) => println!("Invalid number: {}", error),\n    }\n\n    let items: Vec<&str> = vec![];\n    let first = items.first();\n    if let Some(item) = first {\n        println!("First: {}", item);\n    } else {\n        println!("No items yet");\n    }\n}`,
        output: "Parsed: 42\nNo items yet",
        notes: [
          "Avoid unwrap in production code unless a panic is truly the correct behavior.",
          "Use expect with a clear message when a missing value means the program cannot continue."
        ],
        exercise: {
          question: "Which type represents either a successful value or an error?",
          codeSnippet: "let parsed: ___<i32, _> = \"42\".parse();",
          correctAnswer: "Result",
          hint: "It has Ok and Err variants."
        }
      },
      {
        heading: "Propagating Errors with ?",
        description: [
          "The ? operator returns early when a Result is Err, passing the error to the caller.",
          "When the value is Ok, ? extracts the inner value and execution continues.",
          "Functions using ? must return a compatible Result or Option type."
        ],
        code: `fn parse_score(input: &str) -> Result<u32, std::num::ParseIntError> {\n    let score = input.trim().parse::<u32>()?;\n    Ok(score)\n}\n\nfn main() {\n    match parse_score("100") {\n        Ok(score) => println!("Score: {}", score),\n        Err(error) => println!("Could not parse score: {}", error),\n    }\n}`,
        output: "Score: 100",
        notes: [
          "Define a custom error enum when a function can fail in several different ways.",
          "The ? operator also works with Option, returning None early when the value is missing."
        ]
      }
    ]
  }),
  createChapter({
  "id": "rust-modules-cargo",
  "title": "Rust Modules, Crates & Cargo",
  "section": "Rust Tutorial",
  "summary": "Split Rust programs into modules and manage dependencies, builds, and tests with Cargo.",
  "sections": [
    {
      "heading": "Organizing code with modules and Cargo",
      "description": [
        "A crate is a compilation unit. The crate root declares modules with mod, and each module can live inline or in its own file.",
        "Making an item public with pub exposes it to parent modules and external users.",
        "Cargo reads Cargo.toml to track the package name, edition, dependencies, and build profiles."
      ],
      "code": "mod math {\n    pub fn double(value: i32) -> i32 {\n        value * 2\n    }\n}\n\nfn main() {\n    let result = math::double(21);\n    println!(\"{}\", result);\n}",
      "output": "42",
      "notes": [
        "Run cargo test to execute unit tests and integration tests in the tests directory.",
        "Use cargo add to add dependencies from crates.io and update Cargo.toml automatically."
      ],
      "exercise": {
        "question": "Which Cargo file records package metadata and dependencies?",
        "codeSnippet": "[package]\nname = \"demo\"\nversion = \"0.1.0\"\n\n# saved as ___",
        "correctAnswer": "Cargo.toml",
        "hint": "The file name combines Cargo with a TOML extension."
      }
    }
  ]
}),
  createChapter({
  "id": "rust-traits-generics",
  "title": "Rust Traits & Generics",
  "section": "Rust Tutorial",
  "summary": "Write reusable Rust code with generic types, trait bounds, and trait implementations.",
  "sections": [
    {
      "heading": "Shared behavior with traits",
      "description": [
        "A trait defines a set of method signatures that types can implement to share behavior.",
        "Generic functions accept many concrete types, and trait bounds such as T: Summary restrict them to types with the required behavior.",
        "Implement a trait for your own type with an impl block that provides each required method."
      ],
      "code": "trait Summary {\n    fn summarize(&self) -> String;\n}\n\nstruct Lesson {\n    title: String,\n    minutes: u32,\n}\n\nimpl Summary for Lesson {\n    fn summarize(&self) -> String {\n        format!(\"{} ({} min)\", self.title, self.minutes)\n    }\n}\n\nfn print_summary<T: Summary>(item: &T) {\n    println!(\"{}\", item.summarize());\n}\n\nfn main() {\n    let lesson = Lesson {\n        title: String::from(\"Ownership\"),\n        minutes: 8,\n    };\n    print_summary(&lesson);\n}",
      "output": "Ownership (8 min)",
      "notes": [
        "A function can take impl Summary instead of a named generic parameter when it only needs the trait methods.",
        "Use where clauses when multiple generic parameters and trait bounds make the function signature hard to read."
      ],
      "exercise": {
        "question": "Which keyword defines shared behavior that types can implement in Rust?",
        "codeSnippet": "___ Summary { fn summarize(&self) -> String; }",
        "correctAnswer": "trait",
        "hint": "It is the Rust term for an interface-like contract."
      }
    }
  ]
}),
  createChapter({
  "id": "rust-async",
  "title": "Rust Async & Tokio",
  "section": "Rust Tutorial",
  "summary": "Run concurrent Rust tasks with async functions, futures, and the Tokio runtime.",
  "sections": [
    {
      "heading": "Futures, await, and concurrent tasks",
      "description": [
        "An async function returns a future, which represents work that has not finished yet.",
        "Calling .await suspends the current task until the future is ready, allowing the runtime to run other tasks in the meantime.",
        "The #[tokio::main] attribute starts a Tokio runtime, and macros such as tokio::join! wait for several futures concurrently."
      ],
      "code": "use tokio::time::{sleep, Duration};\n\nasync fn fetch_lesson(name: &str) -> String {\n    sleep(Duration::from_millis(10)).await;\n    format!(\"Loaded {}\", name)\n}\n\n#[tokio::main]\nasync fn main() {\n    let first = fetch_lesson(\"Async\");\n    let second = fetch_lesson(\"Tokio\");\n    let (a, b) = tokio::join!(first, second);\n    println!(\"{}\", a);\n    println!(\"{}\", b);\n}",
      "output": "Loaded Async\nLoaded Tokio",
      "notes": [
        "Never call a blocking sleep or long CPU loop inside an async task without moving it to a blocking thread.",
        "Use tokio::spawn when tasks should run independently and you need their JoinHandle."
      ],
      "exercise": {
        "question": "Which keyword suspends a Rust async function until a future completes?",
        "codeSnippet": "let data = fetch_lesson().___;",
        "correctAnswer": "await",
        "hint": "It follows a dot."
      }
    }
  ]
}),
  createChapter(  {
    "id": "rust-cli",
    "title": "Rust Command-Line Apps with Clap",
    "section": "Rust Tutorial",
    "summary": "Build ergonomic CLI tools with clap argument parsing, subcommands, and reliable error handling.",
    "sections": [
      {
        "heading": "Defining arguments with derive macros",
        "description": [
          "clap parses command-line arguments, generates help and version output, and validates required or typed options.",
          "Derive(Parser) turns a struct into an argument definition; field names become long flags unless annotated with #[arg(short, long)].",
          "Use PathBuf for file arguments, typed values such as usize for options, and Result from main to print errors cleanly."
        ],
        "code": "// Cargo.toml: clap = { version = \"4\", features = [\"derive\"] }\nuse clap::{Parser, Subcommand};\nuse std::path::PathBuf;\n\n#[derive(Parser)]\n#[command(name = \"lessonctl\", version, about = \"Manage local lessons\")]\nstruct Cli {\n    #[arg(short, long, default_value_t = 10)]\n    limit: usize,\n    #[command(subcommand)]\n    command: Commands,\n}\n\n#[derive(Subcommand)]\nenum Commands {\n    List {\n        #[arg(long)]\n        language: Option<String>,\n    },\n    Export {\n        input: PathBuf,\n        #[arg(short, long)]\n        output: PathBuf,\n    },\n}\n\nfn main() {\n    let cli = Cli::parse();\n    match cli.command {\n        Commands::List { language } => {\n            println!(\"List up to {} lessons for {:?}\", cli.limit, language);\n        }\n        Commands::Export { input, output } => {\n            println!(\"Export {} to {}\", input.display(), output.display());\n        }\n    }\n}",
        "output": "Running lessonctl --limit 5 list --language rust prints: List up to 5 lessons for Some(\"rust\")",
        "notes": [
          "Clap automatically handles --help, --version, unknown flags, and parse errors before main logic runs.",
          "Use Subcommand for distinct operations such as list or export instead of overloading one command with many flags."
        ],
        "exercise": {
          "question": "Which clap derive macro parses argv into a struct?",
          "codeSnippet": "#[derive(___, Debug)]\nstruct Cli { ... }",
          "correctAnswer": "Parser",
          "hint": "The trait name describes reading command-line arguments."
        }
      },
      {
        "heading": "Validating input and reporting errors",
        "description": [
          "Keep parsing separate from business logic; test functions that take typed values instead of invoking the binary for every check.",
          "Return Result<(), Box<dyn std::error::Error>> from main for concise errors, or use anyhow for application context and thiserror for library errors.",
          "Validate semantic rules after parsing, such as checking output directories exist and preventing overwrites unless --force is set."
        ],
        "code": "use std::fs;\nuse std::io;\nuse std::path::Path;\n\nfn write_report(path: &Path, body: &str, force: bool) -> io::Result<()> {\n    if path.exists() && !force {\n        return Err(io::Error::new(\n            io::ErrorKind::AlreadyExists,\n            format!(\"{} already exists; pass --force to overwrite\", path.display()),\n        ));\n    }\n    fs::write(path, body)\n}\n\nfn main() {\n    let result = write_report(Path::new(\"report.md\"), \"# Report\\n\", false);\n    if let Err(error) = result {\n        eprintln!(\"error: {error}\");\n        std::process::exit(1);\n    }\n    println!(\"Report written\");\n}",
        "output": "If report.md already exists, stderr shows error: report.md already exists; pass --force to overwrite and the process exits with status 1; otherwise it prints Report written.",
        "notes": [
          "Use main returning Result for small tools and explicit exit codes when scripts need to distinguish failure categories.",
          "Write error messages to stderr and human-readable output to stdout so pipelines and scripts behave predictably."
        ],
        "exercise": {
          "question": "Which operator after a Result returns early with the error when the operation fails?",
          "codeSnippet": "let file = fs::read_to_string(path)___;",
          "correctAnswer": "?",
          "hint": "It is a single punctuation mark."
        }
      }
    ]
  }),
  createChapter({
    id: "rust-axum-web",
    title: "Rust Web Services with Axum",
    section: "Rust Tutorial",
    summary: "Build asynchronous Rust HTTP services with Axum, routing, extractors, shared state, and JSON responses.",
    sections: [
      {
        heading: "A minimal Axum server",
        description: [
          "Axum is a web framework built on Tokio and Tower that composes routes from small async handler functions.",
          "Create a Router, register routes with method routers such as get and post, bind a TCP listener, and serve the application."
        ],
        code: `use axum::{routing::get, Router};

async fn health() -> &'static str {
  "ok"
}

#[tokio::main]
async fn main() {
  let app = Router::new().route("/health", get(health));
  let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
    .await
    .unwrap();

  axum::serve(listener, app).await.unwrap();
}`,
        output: "The server listens on port 3000 and returns ok for GET /health.",
        notes: [
          "Add axum, tokio with the full feature, and serde dependencies to Cargo.toml.",
          "Handlers are async functions that implement IntoResponse through their return type."
        ],
        exercise: {
          question: "Which Axum routing helper registers a GET handler for a path?",
          codeSnippet: "let app = Router::new().route(\"/health\", ___(health));",
          correctAnswer: "get",
          hint: "It is the lowercase HTTP method name."
        }
      },
      {
        heading: "Extractors for paths and payloads",
        description: [
          "Extractors pull typed data from the request and run before a handler executes.",
          "Path reads URL parameters, Query reads the query string, and Json deserializes a request body when the Content-Type is application/json."
        ],
        code: `use axum::{extract::{Path, Query}, routing::get, Router};
use serde::Deserialize;

#[derive(Deserialize)]
struct LessonQuery {
  published: Option<bool>,
}

async fn lesson(Path(id): Path<u32>) -> String {
  format!("Lesson {}", id)
}

async fn lessons(Query(query): Query<LessonQuery>) -> String {
  format!("published={:?}", query.published)
}

let app = Router::new()
  .route("/lessons/{id}", get(lesson))
  .route("/lessons", get(lessons));`,
        output: "GET /lessons/42 returns Lesson 42, and GET /lessons?published=true reads the optional boolean filter.",
        notes: [
          "Axum 0.8 uses brace syntax such as /lessons/{id} for path parameters instead of a colon prefix.",
          "Option fields in a query struct are useful for optional filters; fields of the same name map automatically."
        ],
        exercise: {
          question: "Which Axum extractor reads a dynamic segment from the request path?",
          codeSnippet: "async fn lesson(___(id): Path<u32>) -> String { format!(\"Lesson {}\", id) }",
          correctAnswer: "Path",
          hint: "It is named after the URL path."
        }
      },
      {
        heading: "Shared state and JSON responses",
        description: [
          "Use with_state to attach shared application state such as a connection pool or configuration to a Router.",
          "The State extractor retrieves that value, and Json wraps any Serialize value to send an application/json response."
        ],
        code: `use axum::{extract::State, routing::get, Json, Router};
use serde::Serialize;
use std::sync::Arc;

#[derive(Clone)]
struct AppState {
  lessons: Arc<Vec<String>>,
}

#[derive(Serialize)]
struct Lesson {
  id: usize,
  title: String,
}

async fn list_lessons(State(state): State<AppState>) -> Json<Vec<Lesson>> {
  let lessons = state
    .lessons
    .iter()
    .enumerate()
    .map(|(index, title)| Lesson {
      id: index + 1,
      title: title.clone(),
    })
    .collect();

  Json(lessons)
}

let state = AppState { lessons: Arc::new(vec![\"Axum\".to_string()]) };
let app = Router::new()
  .route(\"/lessons\", get(list_lessons))
  .with_state(state);`,
        output: "GET /lessons returns a JSON array containing one lesson object with an id and title.",
        notes: [
          "State types must implement Clone because Axum clones them for each request.",
          "Use Arc only for data that should be shared cheaply; clone the outer state handle rather than deep-copying large values."
        ],
        exercise: {
          question: "Which Axum wrapper converts a serializable value into a JSON HTTP response?",
          codeSnippet: "async fn list_lessons() -> ___(Vec<Lesson>) { }",
          correctAnswer: "Json",
          hint: "The wrapper is named after the JSON response format."
        }
      }
    ]
  }),
  createChapter({
    id: "rust-lifetimes",
    title: "Rust Lifetimes & Borrowing",
    section: "Rust Tutorial",
    summary: "Annotate how long references stay valid, connect input and output lifetimes, and design structs that borrow safely.",
    sections: [
      {
        heading: "Why lifetimes exist",
        description: [
          "Every reference in Rust has a lifetime: the span during which the borrowed value is guaranteed to remain valid.",
          "Lifetime annotations such as 'a do not change how long data lives. They describe relationships between references so the borrow checker can reject dangling references at compile time."
        ],
        code: `fn longest<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() {
        left
    } else {
        right
    }
}

fn main() {
    let first = String::from("ownership");
    let second = String::from("borrows");
    let answer = longest(&first, &second);
    println!("Longer: {answer}");
}`,
        output: "Longer: ownership",
        notes: [
          "The annotation on longest says the returned reference lives no longer than the shorter of the two input references.",
          "Most lifetimes are elided: a single input reference produces that lifetime on the output automatically."
        ],
        exercise: {
          question: "Which lifetime parameter connects the two input references and the returned reference?",
          codeSnippet: "fn longest<'a>(left: &'a str, right: &'___ str) -> &'a str { }",
          correctAnswer: "a",
          hint: "It is the same named lifetime used on the left input and the return type."
        }
      },
      {
        heading: "Lifetimes in structs and methods",
        description: [
          "A struct can store references, but every borrowed field needs a lifetime annotation and the borrowed data must outlive the struct.",
          "Methods on the struct repeat the lifetime in the impl header. Elision ties returned references to self when self is borrowed."
        ],
        code: `#[derive(Debug)]
struct Excerpt<'a> {
    part: &'a str,
}

impl<'a> Excerpt<'a> {
    fn announce(&self, announcement: &str) -> &str {
        println!("Attention: {announcement}");
        self.part
    }
}

fn main() {
    let novel = String::from("Call me Ishmael. Some years ago...");
    let first_sentence = novel
        .split('.')
        .next()
        .expect("could not find a period");
    let excerpt = Excerpt {
        part: first_sentence,
    };

    println!("{:?}", excerpt.announce("Rust lifetimes"));
}`,
        output: "Attention: Rust lifetimes\nExcerpt { part: \"Call me Ishmael\" }",
        notes: [
          "The returned &str from announce borrows from self, so it remains valid while the excerpt is alive.",
          "If a struct needs to keep data after the original owner is dropped, store an owned String instead of a reference."
        ],
        exercise: {
          question: "Which lifetime parameter belongs in the angle brackets of a struct that borrows a string slice?",
          codeSnippet: "struct Excerpt<___> { part: &'a str }",
          correctAnswer: "'a",
          hint: "Include the apostrophe before the lifetime name."
        }
      },
      {
        heading: "Static lifetimes and owning alternatives",
        description: [
          "The special lifetime 'static means a reference can live for the entire program. String literals such as \"Rust\" have type &'static str.",
          "Do not force 'static on borrowed input just to silence the compiler. Types like Cow<'a, str> can borrow when possible and allocate only when a transformation is required."
        ],
        code: `use std::borrow::Cow;

fn normalize(input: &str) -> Cow<'_, str> {
    if input.contains(' ') {
        Cow::Owned(input.replace(' ', "-"))
    } else {
        Cow::Borrowed(input)
    }
}

fn main() {
    let unchanged = normalize("rust");
    let changed = normalize("rust lifetimes");
    println!("{unchanged} / {changed}");

    let banner: &'static str = "Rust Tutorial";
    println!("{banner}");
}`,
        output: "rust / rust-lifetimes\nRust Tutorial",
        notes: [
          "The anonymous lifetime '_ asks the compiler to infer the connection instead of naming a parameter.",
          "Cow avoids unnecessary allocation when returning an existing borrowed value is enough."
        ],
        exercise: {
          question: "Which lifetime is reserved for references that live for the entire program?",
          codeSnippet: "let banner: &'___ str = \"Rust Tutorial\";",
          correctAnswer: "static",
          hint: "It describes something that is not tied to a shorter local scope."
        }
      }
    ]
  }),
  createChapter({
    id: "rust-smart-pointers-interior-mutability",
    title: "Rust Smart Pointers & Interior Mutability",
    section: "Rust Tutorial",
    summary: "Use Box, Rc, RefCell, Arc, and Mutex to model recursive data, shared ownership, and safe mutation in single-threaded and multithreaded programs.",
    sections: [
      {
        heading: "Box for heap allocation and recursive types",
        description: [
          "Box<T> stores a value on the heap while keeping a fixed-size pointer on the stack. Use it for recursive types, large values moved out of stack frames, and trait objects such as Box<dyn Trait>.",
          "A recursive enum without indirection has infinite size. Boxing the recursive child breaks the cycle and gives the compiler a known size for every variant."
        ],
        code: `#[derive(Debug)]
enum LessonPath {
    End,
    Step(String, Box<LessonPath>),
}

fn main() {
    let path = LessonPath::Step(
        "Rust".to_string(),
        Box::new(LessonPath::Step(
            "Smart pointers".to_string(),
            Box::new(LessonPath::End),
        )),
    );

    println!("{path:?}");
}`,
        output: "Step(\"Rust\", Step(\"Smart pointers\", End))",
        notes: [
          "Box owns its value uniquely and frees it when dropped; it adds indirection but does not enable sharing.",
          "Use Box<dyn Error> for concise error returns in applications or small libraries when a custom error enum is unnecessary."
        ],
        exercise: {
          question: "Which smart pointer provides heap allocation and fixed-size indirection for recursive types?",
          codeSnippet: "enum List { Cons(i32, __<List>), Nil }",
          correctAnswer: "Box",
          hint: "It is the simplest owning smart pointer."
        }
      },
      {
        heading: "Shared ownership with Rc and RefCell",
        description: [
          "Rc<T> keeps a reference count and allows multiple owners in a single thread. Cloning an Rc increments the count, and the value is dropped when the last clone goes away.",
          "Rc only allows shared immutable access. Combine it with RefCell<T> to borrow mutably at runtime; borrow and borrow_mut enforce the same borrowing rules dynamically and panic if misused."
        ],
        code: `use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
struct Lesson {
    title: String,
    completed: bool,
}

fn main() {
    let lesson = Rc::new(RefCell::new(Lesson {
        title: "Smart pointers".to_string(),
        completed: false,
    }));
    let shared = Rc::clone(&lesson);

    shared.borrow_mut().completed = true;
    println!(
        "{} ({} owners, completed: {})",
        lesson.borrow().title,
        Rc::strong_count(&lesson),
        lesson.borrow().completed
    );
}`,
        output: "Smart pointers (2 owners, completed: true)",
        notes: [
          "RefCell moves borrow checking to runtime; avoid holding a borrow across code that might borrow again or panic can occur.",
          "Rc and RefCell are not thread-safe. For multiple threads, use Arc and Mutex or RwLock instead."
        ],
        exercise: {
          question: "Which type allows runtime-checked mutable borrowing through a shared Rc?",
          codeSnippet: "let lesson = Rc::new(__::new(Lesson { ... }));",
          correctAnswer: "RefCell",
          hint: "It is the interior-mutability cell in std::cell."
        }
      },
      {
        heading: "Thread-safe shared state with Arc and Mutex",
        description: [
          "Arc<T> is an atomically reference-counted pointer that can be cloned across threads. Wrap mutable shared data in Mutex<T> so only one thread can access it at a time.",
          "Locking returns a guard. Keep the guard scoped to the smallest unit of work and handle poisoning explicitly or with unwrap in examples. Prefer channels when threads only need to send messages."
        ],
        code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let completed = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let counter = Arc::clone(&completed);
        handles.push(thread::spawn(move || {
            let mut guard = counter.lock().expect("counter lock poisoned");
            *guard += 1;
        }));
    }

    for handle in handles {
        handle.join().expect("worker thread panicked");
    }

    println!("completed lessons: {}", *completed.lock().unwrap());
}`,
        output: "completed lessons: 4",
        notes: [
          "Mutex poisoning occurs when a thread panics while holding the lock; choose a strategy for recovering from or propagating that failure.",
          "Arc provides shared ownership only; combine it with Mutex, RwLock, or atomics when the shared value also needs mutation."
        ],
        exercise: {
          question: "Which atomic reference-counted pointer can be shared safely across threads?",
          codeSnippet: "let completed = __::new(Mutex::new(0));",
          correctAnswer: "Arc",
          hint: "It is the thread-safe sibling of Rc."
        }
      }
    ]
  })
];
