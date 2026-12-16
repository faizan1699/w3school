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
  })
];
