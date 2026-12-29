import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const SWIFT_CHAPTERS: Chapter[] = [
  {
    id: "swift-intro",
    slug: "swift-intro",
    title: "Swift Introduction",
    section: "Swift Tutorial",
    summary: "Write a Swift program and learn how let, var, and type inference work.",
    content: [
      {
        heading: "Your first Swift program",
        description: [
          "Swift is a compiled language developed by Apple for apps across its platforms and for general-purpose development.",
          "A Swift source file can run top-level statements. The print function writes text followed by a newline.",
        ],
        example: {
          title: "Hello, Swift",
          code: `print("Hello, Swift!")`,
          output: "Hello, Swift!",
        },
        exercise: {
          question: "Which function writes a line of output in Swift?",
          codeSnippet: "___(\"Hello\")",
          correctAnswer: "print",
          hint: "It is a familiar function name for displaying text.",
        },
      },
      {
        heading: "Constants and variables",
        description: [
          "Use let to create a constant and var to create a variable that can be changed. Swift infers a value's type when possible.",
          "Swift is strongly typed: a value's type must be compatible with the variable that stores it.",
        ],
        example: {
          title: "Interpolate values in a string",
          code: `let name = "Kai"\nvar lessons = 2\nlessons += 1\nprint("\\(name): \\(lessons) lessons")`,
          output: "Kai: 3 lessons",
        },
        exercise: {
          question: "Which keyword declares a value that cannot be reassigned?",
          codeSnippet: "___ language = \"Swift\"",
          correctAnswer: "let",
          hint: "Use it for a constant.",
        },
      },
    ],
  },
  {
    id: "swift-control-flow",
    slug: "swift-control-flow",
    title: "Swift Conditions and Loops",
    section: "Swift Tutorial",
    summary: "Use if statements and for-in loops to make decisions and repeat operations.",
    content: [
      {
        heading: "If and else",
        description: [
          "Use if and else to choose which block to run. The condition must be a Boolean expression.",
          "Braces enclose the statements for each branch.",
        ],
        example: {
          title: "Check a score",
          code: `let score = 82\nif score >= 60 {\n    print("Pass")\n} else {\n    print("Try again")\n}`,
          output: "Pass",
        },
        exercise: {
          question: "Which keyword introduces the alternative branch of an if statement?",
          codeSnippet: "if ready { } ___ { }",
          correctAnswer: "else",
          hint: "It means 'otherwise'.",
        },
      },
      {
        heading: "For-in loops",
        description: [
          "A for-in loop iterates over each item in a sequence such as an array or range.",
          "The range 1...3 includes the upper bound. Use 1..<3 when the upper bound should be excluded.",
        ],
        example: {
          title: "Count from one to three",
          code: `for number in 1...3 {\n    print(number)\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword begins a Swift loop that visits each item in a sequence?",
          codeSnippet: "___ number in 1...3 { }",
          correctAnswer: "for",
          hint: "It introduces iteration over a range or collection.",
        },
      },
    ],
  },
  {
    id: "swift-functions-arrays",
    slug: "swift-functions-arrays",
    title: "Swift Functions and Arrays",
    section: "Swift Tutorial",
    summary: "Write typed functions and store ordered values in Swift arrays.",
    content: [
      {
        heading: "Functions",
        description: [
          "Declare a function with func. Add parameter types after colons and place a return type after the arrow.",
          "Use return to provide a result to the caller.",
        ],
        example: {
          title: "Return a doubled number",
          code: `func double(_ number: Int) -> Int {\n    return number * 2\n}\n\nprint(double(4))`,
          output: "8",
        },
        exercise: {
          question: "Which keyword declares a function in Swift?",
          codeSnippet: "___ greet() { }",
          correctAnswer: "func",
          hint: "It is a short form of function.",
        },
      },
      {
        heading: "Arrays",
        description: [
          "An Array stores an ordered collection of values of the same type. Use square brackets to create an array literal.",
          "Use append to add an item and count to get the number of items.",
        ],
        example: {
          title: "Append to an array",
          code: `var languages = ["Swift", "Go"]\nlanguages.append("Rust")\nprint(languages.count)`,
          output: "3",
        },
        exercise: {
          question: "Which method appends an item to a Swift array?",
          codeSnippet: "languages.___(\"Rust\")",
          correctAnswer: "append",
          hint: "The method name means to add at the end.",
        },
      },
    ],
  },
  createChapter({
    id: "swift-protocols-optionals",
    title: "Swift Protocols & Optionals",
    section: "Swift Tutorial",
    summary: "Model shared behavior with protocols and handle missing values safely using optional binding.",
    sections: [
      {
        heading: "Protocol conformance and optional binding",
        description: [
          "A protocol declares the properties and methods a type must provide. Structs, classes, and enums can adopt multiple protocols.",
          "An optional may contain a value or nil. Use if let or guard let to unwrap it safely before accessing the value.",
          "Avoid force unwrapping with ! unless you are certain the value cannot be nil."
        ],
        code: `protocol Describable {
    var label: String { get }
    func describe() -> String
}

struct Student: Describable {
    let label: String
    let nickname: String?

    func describe() -> String {
        if let nickname = nickname {
            return label + " (" + nickname + ")"
        }
        return label
    }
}

let learner = Student(label: "Ada", nickname: nil)
print(learner.describe())`,
        output: "Ada",
        notes: [
          "guard let exits the current scope early when a value is missing, which keeps the success path unindented.",
          "The nil-coalescing operator ?? supplies a default value for an optional."
        ],
        exercise: {
          question: "Which keyword introduces a safe optional binding in Swift?",
          codeSnippet: "___ let name = profile.nickname {\n    print(name)\n}",
          correctAnswer: "if",
          hint: "It starts a conditional statement."
        }
      }
    ]
  }),
  createChapter({
  "id": "swift-error-handling",
  "title": "Swift Error Handling",
  "section": "Swift Tutorial",
  "summary": "Model recoverable failures with Error types and propagate them with throws, do, try, and catch.",
  "sections": [
    {
      "heading": "Throwing and catching errors",
      "description": [
        "Define an enum that conforms to Error to represent the failure cases your code can produce.",
        "A function that can fail is marked with throws. Callers use try inside a do-catch block.",
        "Use defer to run cleanup code when the current scope exits, whether or not an error was thrown."
      ],
      "code": "enum LoginError: Error {\n    case emptyName\n    case wrongPassword\n}\n\nfunc login(name: String, password: String) throws -> String {\n    if name.isEmpty { throw LoginError.emptyName }\n    if password != \"secret\" { throw LoginError.wrongPassword }\n    return \"Welcome, \" + name\n}\n\ndo {\n    let message = try login(name: \"Ada\", password: \"secret\")\n    print(message)\n} catch {\n    print(\"Login failed: \" + String(describing: error))\n}",
      "output": "Welcome, Ada",
      "notes": [
        "Use try? to convert a thrown error into an optional value when you only care about success.",
        "Reserve fatalError for unrecoverable programmer mistakes, not expected user input errors."
      ],
      "exercise": {
        "question": "Which keyword marks a Swift function as able to throw an error?",
        "codeSnippet": "func loadProfile() ___ -> Profile { }",
        "correctAnswer": "throws",
        "hint": "The keyword ends with s and appears before the return arrow."
      }
    }
  ]
}),
  createChapter({
  "id": "swiftui-basics",
  "title": "SwiftUI Basics & Declarative Layout",
  "section": "Swift Tutorial",
  "summary": "Build declarative SwiftUI views with state, stacks, lists, and reusable components.",
  "sections": [
    {
      "heading": "Describing interfaces as view state",
      "description": [
        "A SwiftUI view is a struct conforming to View whose body property describes the interface for the current state.",
        "Stacks arrange views along an axis, while List and ForEach build scrolling collections from identified data.",
        "Property wrappers such as @State store local mutable state and trigger a fresh body when values change."
      ],
      "code": "import SwiftUI\n\nstruct Lesson: Identifiable {\n    let id = UUID()\n    let title: String\n}\n\nstruct LessonListView: View {\n    let lessons = [\n        Lesson(title: \"Views and modifiers\"),\n        Lesson(title: \"State and binding\")\n    ]\n\n    var body: some View {\n        NavigationStack {\n            List(lessons) { lesson in\n                Text(lesson.title)\n            }\n            .navigationTitle(\"Lessons\")\n        }\n    }\n}",
      "output": "A navigation screen titled Lessons shows a scrollable list with two lesson rows.",
      "notes": [
        "Use @Binding when a child view edits state owned by a parent, and @StateObject or @ObservedObject for reference-type models.",
        "Extract repeated view code into small subviews to keep body expressions readable and previewable."
      ],
      "exercise": {
        "question": "Which SwiftUI property wrapper stores mutable state owned by a view?",
        "codeSnippet": "___ var isExpanded = false",
        "correctAnswer": "@State",
        "hint": "It starts with @ and is local to the view."
      }
    }
  ]
}),
  createChapter({
  "id": "swift-concurrency",
  "title": "Swift Concurrency with async/await",
  "section": "Swift Tutorial",
  "summary": "Run asynchronous Swift work with async functions, tasks, and structured concurrency.",
  "sections": [
    {
      "heading": "Suspending work without blocking threads",
      "description": [
        "An async function can pause at an await expression while the system runs other work, then resume when the result is ready.",
        "A Task starts asynchronous work from synchronous code, while async let creates child tasks that run concurrently.",
        "Use the MainActor when updating user interface state from asynchronous code so updates happen on the main thread."
      ],
      "code": "import Foundation\n\nfunc loadLesson(name: String) async -> String {\n    try? await Task.sleep(nanoseconds: 10_000_000)\n    return \"Loaded \\(name)\"\n}\n\nTask {\n    async let first = loadLesson(name: \"Async\")\n    async let second = loadLesson(name: \"Await\")\n    let results = await [first, second]\n    print(results)\n}",
      "output": "[\"Loaded Async\", \"Loaded Await\"]",
      "notes": [
        "Structured concurrency keeps child tasks tied to their parent scope so cancellation propagates predictably.",
        "Avoid blocking primitives such as semaphores inside async functions; use await and task groups instead."
      ],
      "exercise": {
        "question": "Which keyword marks a function as asynchronous in Swift?",
        "codeSnippet": "func loadLesson() ___ -> String { ... }",
        "correctAnswer": "async",
        "hint": "It appears before the return arrow."
      }
    }
  ]
}),
  createChapter({
    id: "swift-testing",
    title: "Swift Testing",
    section: "Swift Tutorial",
    summary: "Write modern Swift tests with the Swift Testing framework using @Test, #expect, parameterized cases, and suites.",
    sections: [
      {
        heading: "Writing tests with #expect",
        description: [
          "Swift Testing replaces XCTest assertions with the @Test macro and the #expect macro.",
          "Test functions are plain Swift functions, and the framework records each expectation in the test report."
        ],
        code: `import Testing
@testable import Lessons

struct LessonTests {
  @Test func normalizesTitle() {
    let lesson = Lesson(title: "  Swift Basics  ")
    #expect(lesson.normalizedTitle == "Swift Basics")
  }
}`,
        output: "The test passes when normalizedTitle trims surrounding whitespace and fails with the expected and actual values otherwise.",
        notes: [
          "Add Swift Testing with the swift-testing package or use the version included in recent Swift toolchains.",
          "Use @testable import to access internal types from the module you are testing."
        ],
        exercise: {
          question: "Which macro records an expectation in a Swift Testing test?",
          codeSnippet: "___ (lesson.normalizedTitle == \"Swift Basics\")",
          correctAnswer: "#expect",
          hint: "The macro name starts with a number sign."
        }
      },
      {
        heading: "Parameterized and throwing tests",
        description: [
          "Pass a collection of arguments to @Test when the same behavior should be checked for multiple inputs.",
          "For throwing code, use #expect(throws:) with a closure so the expected error type is explicit."
        ],
        code: `import Testing
@testable import Lessons

struct LessonValidationTests {
  @Test(arguments: ["  Intro  ", "Intro", " Intro "])
  func trimsWhitespace(input: String) {
    #expect(input.trimmingCharacters(in: .whitespaces) == "Intro")
  }

  @Test func rejectsEmptyTitle() {
    let lesson = Lesson(title: " ")
    #expect(throws: ValidationError.self) {
      try lesson.validate()
    }
  }
}`,
        output: "The parameterized test runs once per input, and the validation test confirms the expected error type is thrown.",
        notes: [
          "Use a custom argument struct when a test needs several related values such as input and expected output.",
          "Mark a helper method @Test only when it should appear as its own test in reports."
        ],
        exercise: {
          question: "Which @Test argument supplies multiple inputs to one test function?",
          codeSnippet: "@Test(___: [1, 2, 3]) func handlesPositiveNumbers(value: Int) { ... }",
          correctAnswer: "arguments",
          hint: "It is the plural of argument."
        }
      },
      {
        heading: "Suites and test organization",
        description: [
          "Group related tests in a struct or class annotated with @Suite to share a display name and setup logic.",
          "Testing marks failures with precise source locations, making it easy to jump directly to the expectation that failed."
        ],
        code: `import Testing
@testable import Lessons

@Suite("Lesson validation")
struct LessonValidationSuite {
  @Test func acceptsValidTitle() {
    let lesson = Lesson(title: "Swift Testing")
    #expect(lesson.isValid)
  }

  @Test func rejectsBlankTitle() {
    let lesson = Lesson(title: "   ")
    #expect(!lesson.isValid)
  }
}`,
        output: "The suite groups two validation tests under the display name Lesson validation in test output.",
        notes: [
          "Prefer small, focused tests that each describe one behavior instead of long tests with many unrelated expectations.",
          "Run tests in Xcode or with swift test; Swift Testing integrates with both command-line and IDE test runners."
        ],
        exercise: {
          question: "Which macro gives a group of tests a custom display name?",
          codeSnippet: "@___(\"Lesson validation\") struct LessonValidationSuite { }",
          correctAnswer: "Suite",
          hint: "The macro matches the word for a group of tests."
        }
      }
    ]
  }),
  createChapter({
    id: "swift-codable-json",
    title: "Swift Codable & JSON",
    section: "Swift Tutorial",
    summary: "Convert Swift values to and from JSON with Codable, customize coding keys and dates, and surface decoding errors clearly.",
    sections: [
      {
        heading: "Encoding and decoding Codable values",
        description: [
          "Codable is a type alias for Encodable and Decodable. Conforming types can be converted to and from external representations such as JSON with JSONEncoder and JSONDecoder.",
          "Use Data as the intermediate buffer and catch encoding or decoding errors. JSONEncoder outputFormatting can make stored or displayed JSON easier to read."
        ],
        code: `import Foundation

struct Lesson: Codable {
    let id: Int
    let title: String
    let completed: Bool
}

let lesson = Lesson(id: 7, title: "Codable & JSON", completed: true)

do {
    let data = try JSONEncoder().encode(lesson)
    let decoded = try JSONDecoder().decode(Lesson.self, from: data)
    print(decoded.id, decoded.title, decoded.completed)
} catch {
    print("JSON error: \\(error)")
}`,
        output: "7 Codable & JSON true",
        notes: [
          "JSONEncoder and JSONDecoder work with Data; convert to or from a string only at system boundaries.",
          "Set encoder.outputFormatting to [.prettyPrinted, .sortedKeys] when people or tests read the JSON; sortedKeys makes output deterministic."
        ],
        exercise: {
          question: "Which protocol combines Encodable and Decodable?",
          codeSnippet: "struct Lesson: ___ { let title: String }",
          correctAnswer: "Codable",
          hint: "Its name combines coding and able."
        }
      },
      {
        heading: "Custom coding keys and date strategies",
        description: [
          "Use CodingKeys when API field names differ from Swift property names, or set keyDecodingStrategy to convertFromSnakeCase on the decoder for a consistent snake_case API.",
          "Dates need an explicit strategy. dateDecodingStrategy set to iso8601 matches standard ISO-8601 strings, while secondsSince1970 handles numeric timestamps."
        ],
        code: `import Foundation

struct LessonDTO: Codable {
    let lessonId: Int
    let title: String
    let publishedAt: Date

    enum CodingKeys: String, CodingKey {
        case lessonId = "lesson_id"
        case title
        case publishedAt = "published_at"
    }
}

let json = Data("""
{"lesson_id": 12, "title": "Dates", "published_at": "2026-03-01T09:30:00Z"}
""".utf8)

let decoder = JSONDecoder()
decoder.dateDecodingStrategy = .iso8601

do {
    let lesson = try decoder.decode(LessonDTO.self, from: json)
    print(lesson.lessonId, lesson.title)
} catch {
    print("Decode failed: \\(error)")
}`,
        output: "12 Dates",
        notes: [
          "CodingKeys also let you omit computed properties or provide different keys for encoding and decoding.",
          "Decoder key strategies apply recursively to nested containers; be consistent and test with a fixture from the real API."
        ],
        exercise: {
          question: "Which nested enum maps Swift property names to JSON keys?",
          codeSnippet: "enum ___ : String, CodingKey { case lessonId = \"lesson_id\" }",
          correctAnswer: "CodingKeys",
          hint: "It is the standard Codable enum name for key mappings."
        }
      },
      {
        heading: "Nested data and decoding errors",
        description: [
          "Nested structs conform to Codable automatically when all stored properties conform. Optional properties decode to nil when keys are missing, while non-optional properties throw if missing.",
          "Catch DecodingError cases such as keyNotFound, typeMismatch, and valueNotFound to report which field failed instead of showing a generic failure."
        ],
        code: `import Foundation

struct Author: Codable {
    let name: String
}

struct Article: Codable {
    let title: String
    let author: Author
    let summary: String?
}

let payload = Data("""
{"title": "Errors", "author": {"name": "Ada"}}
""".utf8)

do {
    let article = try JSONDecoder().decode(Article.self, from: payload)
    print(article.title, "by", article.author.name)
    print(article.summary ?? "No summary")
} catch let error as DecodingError {
    print("Invalid payload: \\(error)")
} catch {
    print("Unexpected error: \\(error)")
}`,
        output: "Errors by Ada\nNo summary",
        notes: [
          "Optional does not protect against a present key with the wrong type; use decodeIfPresent or a custom init(from:) for advanced transformations.",
          "Validate decoded domain values separately, since Codable checks shape and types but not business rules."
        ],
        exercise: {
          question: "Which DecodingError case reports a required key that is absent from the JSON?",
          codeSnippet: "catch DecodingError.___ { print(\"Missing field\") }",
          correctAnswer: "keyNotFound",
          hint: "It describes a missing dictionary key."
        }
      }
    ]
  })
];
