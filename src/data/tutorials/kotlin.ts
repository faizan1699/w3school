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
}),
  createChapter({
  "id": "kotlin-null-safety",
  "title": "Kotlin Null Safety & Sealed Classes",
  "section": "Kotlin Tutorial",
  "summary": "Handle nullable values safely with safe calls, Elvis expressions, and sealed results.",
  "sections": [
    {
      "heading": "Making null states explicit",
      "description": [
        "A type ending in ? can hold null, so the compiler requires a safe call, Elvis default, or explicit check before use.",
        "The Elvis operator ?: returns the right-hand value when the left side is null, which keeps defaults concise.",
        "Sealed classes restrict the possible subclasses, letting a when expression cover every valid state exhaustively."
      ],
      "code": "sealed class LoadState {\n    data class Ready(val lessons: List<String>) : LoadState()\n    data class Failed(val message: String) : LoadState()\n    data object Loading : LoadState()\n}\n\nfun describe(state: LoadState): String = when (state) {\n    is LoadState.Ready -> \"Loaded \" + state.lessons.size + \" lessons\"\n    is LoadState.Failed -> \"Error: \" + state.message\n    LoadState.Loading -> \"Loading...\"\n}\n\nfun main() {\n    val cached: String? = null\n    val label = cached ?: \"No cache\"\n    println(label)\n    println(describe(LoadState.Ready(listOf(\"Null safety\", \"Sealed classes\"))))\n}",
      "output": "No cache\nLoaded 2 lessons",
      "notes": [
        "Avoid the !! operator in production code because it throws when a nullable value is actually null.",
        "Use safe calls such as user?.profile?.name to chain through several nullable properties without nested checks."
      ],
      "exercise": {
        "question": "Which Kotlin operator returns the right-hand value when the left side is null?",
        "codeSnippet": "val label = cached ___ \"No cache\"",
        "correctAnswer": "?:",
        "hint": "It is nicknamed the Elvis operator."
      }
    }
  ]
}),
  createChapter({
  "id": "kotlin-testing",
  "title": "Kotlin Testing with JUnit 5",
  "section": "Kotlin Tutorial",
  "summary": "Write Kotlin unit tests with kotlin.test, JUnit annotations, and readable assertions.",
  "sections": [
    {
      "heading": "Testing behavior with Kotlin assertions",
      "description": [
        "Kotlin test classes contain functions annotated with @Test, and each test should verify one behavior.",
        "The kotlin.test package provides assertions such as assertEquals and assertFailsWith that work across supported test frameworks.",
        "The require function throws IllegalArgumentException for invalid arguments, making those cases easy to test explicitly."
      ],
      "code": "import kotlin.test.Test\nimport kotlin.test.assertEquals\nimport kotlin.test.assertFailsWith\n\nclass PriceCalculator {\n    fun total(price: Int, quantity: Int): Int {\n        require(quantity > 0) { \"Quantity must be positive\" }\n        return price * quantity\n    }\n}\n\nclass PriceCalculatorTest {\n    private val calculator = PriceCalculator()\n\n    @Test\n    fun calculatesTotal() {\n        assertEquals(1500, calculator.total(500, 3))\n    }\n\n    @Test\n    fun rejectsZeroQuantity() {\n        assertFailsWith<IllegalArgumentException> {\n            calculator.total(500, 0)\n        }\n    }\n}",
      "output": "Both tests pass: totals are calculated and invalid quantities throw IllegalArgumentException.",
      "notes": [
        "Keep tests deterministic by avoiding network calls and shared mutable state between test functions.",
        "Test the public contract of a class so refactoring internals does not break unrelated tests."
      ],
      "exercise": {
        "question": "Which annotation marks a Kotlin test function?",
        "codeSnippet": "class PriceCalculatorTest {\n  ___\n  fun calculatesTotal() { }\n}",
        "correctAnswer": "@Test",
        "hint": "It comes from kotlin.test and JUnit."
      }
    }
  ]
}),
  createChapter({
    id: "kotlin-ktor",
    title: "Kotlin Web Services with Ktor",
    section: "Kotlin Tutorial",
    summary: "Create lightweight HTTP services in Kotlin with Ktor, routing, request parameters, JSON responses, and testing.",
    sections: [
      {
        heading: "Starting a Ktor server",
        description: [
          "Ktor is a Kotlin-native framework for building asynchronous servers and clients with coroutines.",
          "An embedded server starts Netty and installs application modules where you configure plugins and routes."
        ],
        code: `import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun main() {
  embeddedServer(Netty, port = 8080) {
    routing {
      get("/health") {
        call.respondText("ok")
      }
    }
  }.start(wait = true)
}`,
        output: "GET /health returns 200 OK with the body ok while the server keeps running until stopped.",
        notes: [
          "Use Gradle's application plugin and the Ktor Gradle plugin to package and run the server consistently.",
          "Read the port and environment settings from configuration instead of hard-coding them for production."
        ],
        exercise: {
          question: "Which Ktor function creates an embedded server with Netty?",
          codeSnippet: "val server = ___(Netty, port = 8080) { module() }",
          correctAnswer: "embeddedServer",
          hint: "The function name says that it starts an embedded server."
        }
      },
      {
        heading: "Routes and request parameters",
        description: [
          "Ktor routes match HTTP methods and URL patterns, and path parameters are declared with braces.",
          "Inside a route handler, call provides access to the request and response, including typed parameters and response helpers."
        ],
        code: `import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Route.lessonRoutes() {
  get("/lessons/{id}") {
    val id = call.parameters["id"]
    if (id == null) {
      call.respondText("Missing id", status = HttpStatusCode.BadRequest)
      return@get
    }
    call.respondText("Lesson " + id)
  }

  post("/lessons") {
    call.respondText("Created", status = HttpStatusCode.Created)
  }
}`,
        output: "GET /lessons/42 returns Lesson 42, and POST /lessons responds with 201 Created.",
        notes: [
          "Use return@get to exit a route handler early without returning from the surrounding function.",
          "Organize related routes in extension functions on Route and register them inside routing."
        ],
        exercise: {
          question: "Which request property returns the path parameters as a map?",
          codeSnippet: "get(\"/lessons/{id}\") { val id = call.___[\"id\"] }",
          correctAnswer: "parameters",
          hint: "It contains named values captured from the URL pattern."
        }
      },
      {
        heading: "JSON responses and content negotiation",
        description: [
          "ContentNegotiation converts Kotlin objects to JSON when a route calls respond with a data class.",
          "Install the plugin with the kotlinx.serialization converter and mark response types with @Serializable."
        ],
        code: `import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.application.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import kotlinx.serialization.Serializable

@Serializable
data class Lesson(val id: Int, val title: String)

fun Application.configureRoutes() {
  install(ContentNegotiation) {
    json()
  }

  routing {
    get("/lessons") {
      call.respond(listOf(Lesson(1, "Ktor"), Lesson(2, "Routing")))
    }
  }
}`,
        output: "GET /lessons returns application/json containing an array of lesson objects.",
        notes: [
          "Add ktor-server-content-negotiation and ktor-serialization-kotlinx-json dependencies to your project.",
          "In Ktor 3, test routes with testApplication and inspect response status, headers, and body."
        ],
        exercise: {
          question: "Which plugin converts Kotlin objects into JSON and other negotiated formats?",
          codeSnippet: "install(___) { json() }",
          correctAnswer: "ContentNegotiation",
          hint: "The plugin name starts with Content."
        }
      }
    ]
  }),
  createChapter({
    id: "kotlin-flow",
    title: "Kotlin Flow & Reactive Streams",
    section: "Kotlin Tutorial",
    summary: "Emit asynchronous streams with Flow, transform values with operators, and share state safely with StateFlow and SharedFlow.",
    sections: [
      {
        heading: "Cold flows and operators",
        description: [
          "Flow is Kotlin's coroutine-based stream API. The flow builder emits values sequentially, and nothing runs until a collector starts collecting.",
          "Cold flows execute their block separately for each collector. Intermediate operators such as map, filter, and take return new flows without starting collection."
        ],
        code: `import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.take
import kotlinx.coroutines.runBlocking

fun lessonTitles(): Flow<String> = flow {
    emit("Kotlin Basics")
    delay(100)
    emit("Coroutines")
    delay(100)
    emit("Flow")
}

fun main() = runBlocking {
    lessonTitles()
        .take(2)
        .map { it.uppercase() }
        .collect { println(it) }
}`,
        output: "KOTLIN BASICS\nCOROUTINES",
        notes: [
          "A flow builder cannot emit from a different coroutine context; use channelFlow when emissions must come from multiple coroutines.",
          "Because flows are cold, adding a second collect call runs the builder again and produces a fresh sequence of values."
        ],
        exercise: {
          question: "Which builder creates a cold flow that emits values inside a suspendable block?",
          codeSnippet: "fun lessonTitles(): Flow<String> = ___ { emit(\"Kotlin Basics\") }",
          correctAnswer: "flow",
          hint: "It is the lowercase builder used to create a Flow."
        }
      },
      {
        heading: "Cancellation and flow context",
        description: [
          "Collecting a flow is cancellable: when the collector coroutine is cancelled, upstream emission stops cooperatively.",
          "Use flowOn to move upstream producers onto another dispatcher such as Dispatchers.IO. Use catch to handle upstream exceptions and onCompletion for cleanup or logging."
        ],
        code: `import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.flow.onCompletion
import kotlinx.coroutines.runBlocking

fun riskyNumbers(): Flow<Int> = flow {
    emit(1)
    emit(2)
    throw IllegalStateException("source failed")
}

fun main() = runBlocking {
    riskyNumbers()
        .flowOn(Dispatchers.IO)
        .catch { error -> emit(-1) }
        .onCompletion { println("Stream finished") }
        .collect { println("Value: " + it) }
}`,
        output: "Value: 1\nValue: 2\nValue: -1\nStream finished",
        notes: [
          "flowOn changes the context of upstream emission only; downstream operators and the collector keep the caller's context.",
          "The catch operator handles crashes upstream of itself. Never swallow CancellationException because it must propagate to stop the coroutine."
        ],
        exercise: {
          question: "Which operator moves upstream emissions onto Dispatchers.IO?",
          codeSnippet: "riskyNumbers().___(Dispatchers.IO)",
          correctAnswer: "flowOn",
          hint: "The operator name ends with the preposition for running on a context."
        }
      },
      {
        heading: "StateFlow and SharedFlow",
        description: [
          "StateFlow is a hot state holder with a current value. It conflates rapid updates and only emits when the new value differs from the old one by equality.",
          "Use MutableStateFlow privately and expose it as read-only StateFlow. Use update for atomic changes based on the previous value, and stateIn to turn a cold flow into shared state."
        ],
        code: `import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.update

fun main() {
    val progress = MutableStateFlow(0)

    progress.update { 25 }
    progress.update { it + 25 }
    progress.value = 25

    println("Progress: " + progress.value)
}`,
        output: "Progress: 50",
        notes: [
          "StateFlow always has an initial value, so collectors immediately receive the current state.",
          "SharedFlow is appropriate for one-off events and can replay recent values, while StateFlow is designed for observable UI state."
        ],
        exercise: {
          question: "Which class is a hot state holder that always exposes a current value?",
          codeSnippet: "val progress = ___(0)",
          correctAnswer: "MutableStateFlow",
          hint: "The mutable version of the class has State and Flow in its name."
        }
      }
    ]
  }),
  createChapter({
    id: "kotlin-jetpack-compose",
    title: "Kotlin Jetpack Compose Basics",
    section: "Kotlin Tutorial",
    summary: "Build Android user interfaces declaratively with composable functions, state, lists, and ViewModels in Jetpack Compose.",
    sections: [
      {
        heading: "Composable functions and previews",
        description: [
          "Jetpack Compose describes UI as Kotlin functions. A function annotated with @Composable emits UI elements and can call other composable functions.",
          "The @Preview annotation lets Android Studio render a composable in the design view without launching an emulator or the full application."
        ],
        code: `import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview

@Composable
fun Greeting(name: String) {
    Text("Hello, " + name + "!")
}

@Preview(showBackground = true)
@Composable
fun GreetingPreview() {
    Greeting("Compose")
}`,
        output: "The preview renders Hello, Compose! in Android Studio.",
        notes: [
          "Composables should be small and receive data through parameters so previews and tests can supply different inputs.",
          "A composable can be called only from another composable, not from ordinary Kotlin functions."
        ],
        exercise: {
          question: "Which annotation marks a Kotlin function as a Compose UI component?",
          codeSnippet: "@___\nfun Greeting(name: String) { Text(\"Hello, \" + name) }",
          correctAnswer: "Composable",
          hint: "The annotation shares its name with the word composable."
        }
      },
      {
        heading: "State with remember and mutableStateOf",
        description: [
          "Compose redraws only the parts of the UI that read changed state. remember keeps a value across recompositions, and mutableStateOf creates an observable value.",
          "When the state changes, any composable that reads it is scheduled to recompose. Using the by delegate keeps the syntax similar to a regular variable."
        ],
        code: `import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue

@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }

    Button(onClick = { count += 1 }) {
        Text("Clicks: " + count)
    }
}`,
        output: "Each tap recomposes the Button: Clicks: 1, then Clicks: 2, and so on.",
        notes: [
          "remember survives recomposition but not activity recreation. Use rememberSaveable when the value must survive configuration changes.",
          "Never mutate state directly during composition; update it from event callbacks or side effects."
        ],
        exercise: {
          question: "Which function creates an observable state holder inside a composable?",
          codeSnippet: "var count by remember { ___(0) }",
          correctAnswer: "mutableStateOf",
          hint: "The name starts with mutable and ends with Of."
        }
      },
      {
        heading: "Building lists with LazyColumn",
        description: [
          "A Column composes every child at once, which becomes expensive for long lists. LazyColumn composes only the items currently visible on screen.",
          "Stable keys help Compose match items after insertions, removals, or reordering. Put keys on the item call so the list can preserve scroll position and state."
        ],
        code: `import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.ListItem
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

data class Lesson(val id: Int, val title: String)

@Composable
fun LessonList(lessons: List<Lesson>) {
    LazyColumn {
        items(lessons, key = { lesson -> lesson.id }) { lesson ->
            ListItem(headlineContent = { Text(lesson.title) })
        }
    }
}`,
        output: "The list composes visible rows as the user scrolls and reuses stable keys.",
        notes: [
          "Provide stable keys whenever the list changes order or content; avoid index keys when items can be inserted or removed.",
          "Keep item content lightweight because scrolling composes and disposes rows continuously."
        ],
        exercise: {
          question: "Which composable only composes the list items that are visible?",
          codeSnippet: "___ { items(lessons, key = { it.id }) { lesson -> Text(lesson.title) } }",
          correctAnswer: "LazyColumn",
          hint: "Its name starts with Lazy and represents a vertical list."
        }
      },
      {
        heading: "Holding UI state in a ViewModel",
        description: [
          "A ViewModel holds UI state and business logic outside the composable tree. It survives recomposition and configuration changes more reliably than local remember state.",
          "Expose read-only state from the ViewModel and update it through methods. The screen collects or reads that state and renders the current values."
        ],
        code: `import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewmodel.compose.viewModel

class CounterViewModel : ViewModel() {
    var count by mutableStateOf(0)
        private set

    fun increment() {
        count += 1
    }
}

@Composable
fun CounterScreen(viewModel: CounterViewModel = viewModel()) {
    Button(onClick = viewModel::increment) {
        Text("Count: " + viewModel.count)
    }
}`,
        output: "The screen displays Count: 0 and increments it on every tap.",
        notes: [
          "Keep ViewModels free of Activity or View references and expose immutable state to the UI.",
          "For long-running data streams, collect Flows with collectAsStateWithLifecycle so collection stops when the screen is not visible."
        ],
        exercise: {
          question: "Which Compose function obtains a ViewModel scoped to the current screen?",
          codeSnippet: "fun CounterScreen(viewModel: CounterViewModel = ___) { }",
          correctAnswer: "viewModel",
          hint: "The function name matches the type it provides."
        }
      }
    ]
  })
];
