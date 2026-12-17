import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const KOTLIN_CHAPTERS: Chapter[] = [
  {
    id: "kotlin-intro",
    slug: "kotlin-intro",
    title: "Kotlin Introduction",
    section: "Kotlin Tutorial",
    summary: "Start with Kotlin's main function, console output, and immutable or mutable variables.",
    content: [
      {
        heading: "Your first Kotlin program",
        description: [
          "Kotlin is a statically typed language that runs on the JVM and is widely used for Android and server-side development.",
          "A Kotlin application can start in a top-level main function. Use println to write a line of output.",
        ],
        example: {
          title: "Hello, Kotlin",
          code: `fun main() {\n    println("Hello, Kotlin!")\n}`,
          output: "Hello, Kotlin!",
        },
        exercise: {
          question: "Which function is the entry point of a basic Kotlin program?",
          codeSnippet: "fun ___() { }",
          correctAnswer: "main",
          hint: "It is declared at the top level in the example.",
        },
      },
      {
        heading: "Val, var, and types",
        description: [
          "Use val for a read-only reference and var when the reference needs to be reassigned. Kotlin infers types from initial values.",
          "Common types include Int, Double, String, and Boolean. Type names start with capital letters.",
        ],
        example: {
          title: "Declare and update values",
          code: `fun main() {\n    val name = "Nia"\n    var lessons = 2\n    lessons += 1\n    println("$name: $lessons lessons")\n}`,
          output: "Nia: 3 lessons",
        },
        exercise: {
          question: "Which keyword declares a read-only local value in Kotlin?",
          codeSnippet: "___ language = \"Kotlin\"",
          correctAnswer: "val",
          hint: "Use it when the reference should not be reassigned.",
        },
      },
    ],
  },
  {
    id: "kotlin-control-flow",
    slug: "kotlin-control-flow",
    title: "Kotlin Conditions and Loops",
    section: "Kotlin Tutorial",
    summary: "Use if expressions and ranges to make decisions and repeat operations.",
    content: [
      {
        heading: "If expressions",
        description: [
          "Kotlin if can be used as an expression that returns a value. Both branches should produce compatible types when the result is assigned.",
          "Conditions must be Boolean expressions, such as a comparison between two numbers.",
        ],
        example: {
          title: "Choose a result",
          code: `fun main() {\n    val score = 82\n    val result = if (score >= 60) "Pass" else "Try again"\n    println(result)\n}`,
          output: "Pass",
        },
        exercise: {
          question: "Which Boolean literal represents a true condition?",
          codeSnippet: "if (___) println(\"Ready\")",
          correctAnswer: "true",
          hint: "It is one of the two Boolean values.",
        },
      },
      {
        heading: "For loops and ranges",
        description: [
          "A for loop iterates over items in a range or collection. The 1..3 range includes both endpoints.",
          "Use downTo for descending ranges and until when the upper bound should be excluded.",
        ],
        example: {
          title: "Count from one to three",
          code: `fun main() {\n    for (number in 1..3) {\n        println(number)\n    }\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword iterates over each value in a Kotlin range?",
          codeSnippet: "___ (number in 1..3) { }",
          correctAnswer: "for",
          hint: "It starts a loop over a range or collection.",
        },
      },
    ],
  },
  {
    id: "kotlin-functions-collections",
    slug: "kotlin-functions-collections",
    title: "Kotlin Functions and Lists",
    section: "Kotlin Tutorial",
    summary: "Write functions with explicit return types and create typed lists of values.",
    content: [
      {
        heading: "Functions",
        description: [
          "Declare a function with fun. Parameter types follow their names, and a return type follows a colon after the parameter list.",
          "A single-expression function can use an equals sign instead of a block body.",
        ],
        example: {
          title: "Return a doubled number",
          code: `fun double(number: Int): Int = number * 2\n\nfun main() {\n    println(double(4))\n}`,
          output: "8",
        },
        exercise: {
          question: "Which keyword begins a Kotlin function declaration?",
          codeSnippet: "___ greet() { }",
          correctAnswer: "fun",
          hint: "It is a short word meaning function.",
        },
      },
      {
        heading: "Lists",
        description: [
          "listOf creates a read-only list, while mutableListOf creates a list that can be changed. Generic type arguments describe the stored values.",
          "Use add to append to a mutable list and size to read its number of elements.",
        ],
        example: {
          title: "Add an item to a mutable list",
          code: `fun main() {\n    val languages = mutableListOf("Kotlin", "Go")\n    languages.add("Rust")\n    println(languages.size)\n}`,
          output: "3",
        },
        exercise: {
          question: "Which method appends an item to a Kotlin MutableList?",
          codeSnippet: "languages.___(\"Rust\")",
          correctAnswer: "add",
          hint: "It describes adding a new item.",
        },
      },
    ],
  },
  createChapter({
    id: "kotlin-coroutines",
    title: "Kotlin Coroutines",
    section: "Kotlin Tutorial",
    summary: "Run non-blocking work with suspend functions, launch coroutines, and structure concurrency safely.",
    sections: [
      {
        heading: "Suspending work without blocking threads",
        description: [
          "Coroutines let you write asynchronous code in a sequential style. A suspend function can call other suspend functions and pause without blocking a thread.",
          "Use launch for fire-and-forget work and async plus await when a coroutine must return a value.",
          "runBlocking is useful for small examples and tests, while production Android code usually uses a lifecycle-aware scope."
        ],
        code: `import kotlinx.coroutines.*

suspend fun fetchUser(): String {
    delay(500)
    return "Ada"
}

fun main() = runBlocking {
    val user = async { fetchUser() }
    println("Loaded: " + user.await())
}`,
        output: "Loaded: Ada",
        notes: [
          "delay() is a suspending alternative to Thread.sleep() that does not block the thread.",
          "Use structured concurrency with coroutineScope so child coroutines are cancelled when their parent fails."
        ],
        exercise: {
          question: "Which keyword marks a function as able to pause without blocking a thread?",
          codeSnippet: "___ fun loadProfile(): Profile { delay(1000); return profile }",
          correctAnswer: "suspend",
          hint: "It appears before the fun keyword."
        }
      }
    ]
  }),
  createChapter({
  "id": "kotlin-collections",
  "title": "Kotlin Collections & Sequences",
  "section": "Kotlin Tutorial",
  "summary": "Transform lists and maps with functional operators and use sequences for lazy pipelines.",
  "sections": [
    {
      "heading": "Functional collection operations",
      "description": [
        "Kotlin collections support operators such as map, filter, sortedBy, groupBy, and sumOf.",
        "Sequences evaluate lazily, which can avoid creating intermediate lists for long pipelines.",
        "Use associateBy to index a list by a key and groupBy when several items share the same key."
      ],
      "code": "data class Student(val name: String, val score: Int)\n\nval students = listOf(\n    Student(\"Ada\", 92),\n    Student(\"Linus\", 78),\n    Student(\"Grace\", 88),\n)\n\nval passed = students\n    .filter { it.score >= 80 }\n    .sortedByDescending { it.score }\n    .map { it.name }\n\nprintln(passed.joinToString(\", \"))\nprintln(students.sumOf { it.score })",
      "output": "Ada, Grace\n258",
      "notes": [
        "Convert a collection to a sequence with asSequence when chaining several transformations.",
        "Use firstOrNull and find instead of first when a matching element may not exist."
      ],
      "exercise": {
        "question": "Which operator transforms every element in a Kotlin collection?",
        "codeSnippet": "val names = students.___ { it.name }",
        "correctAnswer": "map",
        "hint": "It converts each item into a new value."
      }
    }
  ]
})
];
