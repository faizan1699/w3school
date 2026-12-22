import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const GO_CHAPTERS: Chapter[] = [
  {
    id: "go-intro",
    slug: "go-intro",
    title: "Go Introduction",
    section: "Go Tutorial",
    summary: "Learn Go's concise syntax, package structure, and the entry point of a Go program.",
    content: [
      {
        heading: "Your first Go program",
        description: [
          "Go is a compiled, statically typed language designed for clear, efficient software. Go source files declare a package, and an executable program starts in package main.",
          "The fmt package provides formatted input and output. Use go run to compile and run a source file during development.",
        ],
        example: {
          title: "Hello, Go",
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, Go!")\n}`,
          output: "Hello, Go!",
        },
        exercise: {
          question: "Which package name is used for an executable Go program?",
          codeSnippet: "package ___",
          correctAnswer: "main",
          hint: "It is also the package containing the program entry point.",
        },
      },
      {
        heading: "Variables and types",
        description: [
          "Use var when you want to state a variable's type explicitly. Inside a function, := declares a variable and infers its type from the value.",
          "Go does not allow unused local variables or unused imports, helping keep programs tidy.",
        ],
        example: {
          title: "Declare and use values",
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tname := "Asha"\n\tlessons := 3\n\tfmt.Println(name, lessons)\n}`,
          output: "Asha 3",
        },
        exercise: {
          question: "Complete the short declaration operator used inside a Go function.",
          codeSnippet: "count __ 5",
          correctAnswer: ":=",
          hint: "It combines a colon and an equals sign.",
        },
      },
    ],
  },
  {
    id: "go-control-flow",
    slug: "go-control-flow",
    title: "Go Conditions and Loops",
    section: "Go Tutorial",
    summary: "Use if statements and Go's flexible for loop to control program flow.",
    content: [
      {
        heading: "Conditions with if",
        description: [
          "Go uses if and else for conditional execution. Parentheses around the condition are optional, but braces are required.",
          "A short statement may initialize a value for the condition and keep its scope limited to the if statement.",
        ],
        example: {
          title: "Check a score",
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tscore := 82\n\tif score >= 60 {\n\t\tfmt.Println("Pass")\n\t} else {\n\t\tfmt.Println("Try again")\n\t}\n}`,
          output: "Pass",
        },
        exercise: {
          question: "Which keyword introduces the alternative branch of an if statement?",
          codeSnippet: "if ready { ... } ___ { ... }",
          correctAnswer: "else",
          hint: "It means 'otherwise'.",
        },
      },
      {
        heading: "The for loop",
        description: [
          "Go uses for as its only looping keyword. It can be written with initialization, a condition, and an update, or as a simpler condition-controlled loop.",
          "The range form iterates over items in arrays, slices, maps, and other supported values.",
        ],
        example: {
          title: "Count with a for loop",
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfor i := 1; i <= 3; i++ {\n\t\tfmt.Println(i)\n\t}\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword is used to write a loop in Go?",
          codeSnippet: "___ i := 0; i < 3; i++ { }",
          correctAnswer: "for",
          hint: "Go has one looping keyword.",
        },
      },
    ],
  },
  {
    id: "go-functions",
    slug: "go-functions",
    title: "Go Functions and Slices",
    section: "Go Tutorial",
    summary: "Create reusable functions and work with dynamically sized collections using slices.",
    content: [
      {
        heading: "Define and call functions",
        description: [
          "Declare a function with func, followed by its name, parameters, and optional return types. A function can return more than one value.",
          "The caller can assign each returned value to a separate variable.",
        ],
        example: {
          title: "A function that returns a value",
          code: `package main\n\nimport "fmt"\n\nfunc double(n int) int {\n\treturn n * 2\n}\n\nfunc main() {\n\tfmt.Println(double(4))\n}`,
          output: "8",
        },
        exercise: {
          question: "Which keyword begins a function declaration in Go?",
          codeSnippet: "___ greet() { }",
          correctAnswer: "func",
          hint: "It is short for function.",
        },
      },
      {
        heading: "Slices",
        description: [
          "A slice is a flexible view over an underlying array. Use a composite literal to create one and append to add elements.",
          "The built-in len function returns the number of elements currently in a slice.",
        ],
        example: {
          title: "Append to a slice",
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tlanguages := []string{"Go", "Rust"}\n\tlanguages = append(languages, "C")\n\tfmt.Println(len(languages))\n}`,
          output: "3",
        },
        exercise: {
          question: "Which built-in function adds an item to a slice?",
          codeSnippet: "items = ___(items, \"new\")",
          correctAnswer: "append",
          hint: "The function name describes adding to the end.",
        },
      },
    ],
  },
  createChapter({
    id: "go-structs",
    title: "Go Structs, Methods & Interfaces",
    section: "Go Tutorial",
    summary:
      "Group related data with structs, add behavior with methods, and write flexible code with small interfaces.",
    sections: [
      {
        heading: "Structs and Methods",
        description: [
          "A struct groups named fields into one value and is defined with the type and struct keywords.",
          "Methods are functions with a receiver, which connects the behavior to a specific type.",
          "Use a pointer receiver when a method needs to modify the struct or avoid copying a large value."
        ],
        code: `package main\n\nimport "fmt"\n\ntype Course struct {\n\tName     string\n\tLessons  int\n}\n\nfunc (c Course) Summary() string {\n\treturn fmt.Sprintf("%s has %d lessons", c.Name, c.Lessons)\n}\n\nfunc main() {\n\tcourse := Course{Name: "Go", Lessons: 4}\n\tfmt.Println(course.Summary())\n}`,
        output: "Go has 4 lessons",
        notes: [
          "Struct fields are exported when they start with an uppercase letter.",
          "Composite literals such as Course{Name: \"Go\"} make field values explicit and easier to read."
        ],
        exercise: {
          question: "Which keyword defines a struct type?",
          codeSnippet: "type User ___ {\n\tName string\n}",
          correctAnswer: "struct",
          hint: "It describes a structured record."
        }
      },
      {
        heading: "Interfaces and Composition",
        description: [
          "An interface lists method signatures that a type must implement.",
          "Go uses implicit interface satisfaction, so a type does not need to declare which interfaces it implements.",
          "Prefer small interfaces with one or two methods and compose larger behavior from them."
        ],
        code: `package main\n\nimport "fmt"\n\ntype Describer interface {\n\tDescribe() string\n}\n\ntype Lesson struct {\n\tTitle string\n}\n\nfunc (l Lesson) Describe() string {\n\treturn "Lesson: " + l.Title\n}\n\nfunc main() {\n\tvar item Describer = Lesson{Title: "Interfaces"}\n\tfmt.Println(item.Describe())\n}`,
        output: "Lesson: Interfaces",
        notes: [
          "The empty interface, any, accepts every value but gives up compile-time type safety.",
          "Return interfaces from functions when callers need flexibility, and accept concrete types when possible."
        ]
      }
    ]
  }),
  createChapter({
  "id": "go-errors-testing",
  "title": "Go Error Handling & Testing",
  "section": "Go Tutorial",
  "summary": "Return explicit errors, wrap them with context, and write table-driven tests with the testing package.",
  "sections": [
    {
      "heading": "Wrapping errors and writing tests",
      "description": [
        "Go functions return errors as ordinary values, and callers check if err != nil before continuing.",
        "fmt.Errorf with %w wraps an error so callers can inspect it with errors.Is or errors.As.",
        "Tests live in files ending with _test.go and use functions named TestXxx that accept *testing.T."
      ],
      "code": "import (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find(id int) error {\n    if id == 0 {\n        return fmt.Errorf(\"find %d: %w\", id, ErrNotFound)\n    }\n    return nil\n}\n\nfunc main() {\n    err := find(0)\n    fmt.Println(errors.Is(err, ErrNotFound))\n}",
      "output": "true",
      "notes": [
        "Avoid panic for expected failures; reserve it for programmer errors that cannot be recovered.",
        "Use t.Run in table-driven tests to give each case a clear name."
      ],
      "exercise": {
        "question": "Which standard package provides errors.New and errors.Is?",
        "codeSnippet": "import \"___\"\n\nvar ErrMissing = errors.New(\"missing\")",
        "correctAnswer": "errors",
        "hint": "The package name matches the prefix used in the call."
      }
    }
  ]
}),
  createChapter({
  "id": "go-concurrency-patterns",
  "title": "Go Concurrency Patterns",
  "section": "Go Tutorial",
  "summary": "Coordinate goroutines safely with channels, WaitGroups, and context cancellation.",
  "sections": [
    {
      "heading": "Worker pools and channel coordination",
      "description": [
        "The go keyword starts a goroutine, allowing a function to run concurrently with the rest of the program.",
        "Channels pass values between goroutines safely; a send arrows value into a channel and a receive takes it out.",
        "Use sync.WaitGroup to wait for a group of goroutines and close a channel only after every sender has finished."
      ],
      "code": "package main\n\nimport (\n    \"fmt\"\n    \"sync\"\n)\n\nfunc worker(jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    for job := range jobs {\n        results <- job * job\n    }\n}\n\nfunc main() {\n    jobs := make(chan int, 3)\n    results := make(chan int, 3)\n    var wg sync.WaitGroup\n\n    for i := 1; i <= 2; i++ {\n        wg.Add(1)\n        go worker(jobs, results, &wg)\n    }\n\n    for i := 1; i <= 3; i++ {\n        jobs <- i\n    }\n    close(jobs)\n    wg.Wait()\n    close(results)\n\n    for result := range results {\n        fmt.Println(result)\n    }\n}",
      "output": "1\n4\n9 (goroutine completion order may vary)",
      "notes": [
        "Only the sender should close a channel, and never send on a closed channel.",
        "Pass a context.Context through long-running work so callers can cancel requests and goroutines can stop promptly."
      ],
      "exercise": {
        "question": "Which Go keyword starts a new goroutine?",
        "codeSnippet": "___ worker(jobs, results, &wg)",
        "correctAnswer": "go",
        "hint": "It is a short keyword placed before the function call."
      }
    }
  ]
}),
  createChapter({
  "id": "go-generics",
  "title": "Go Generics & Type Parameters",
  "section": "Go Tutorial",
  "summary": "Write reusable Go functions and data structures with type parameters and constraints.",
  "sections": [
    {
      "heading": "Reusable code with constraints",
      "description": [
        "Go declares type parameters in square brackets after a function or type name, such as func Sum[T Number](values []T) T.",
        "A constraint is an interface that describes the operations a type parameter supports, such as addition or comparison.",
        "The tilde operator includes every type whose underlying type matches, so ~int covers custom integer types."
      ],
      "code": "package main\n\nimport \"fmt\"\n\ntype Number interface {\n    ~int | ~float64\n}\n\nfunc Sum[T Number](values []T) T {\n    var total T\n    for _, value := range values {\n        total += value\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}))\n    fmt.Println(Sum([]float64{1.5, 2.5}))\n}",
      "output": "6\n4",
      "notes": [
        "Prefer ordinary interfaces when behavior is enough; generics are most useful when the same algorithm works across many concrete types.",
        "Keep constraints narrow so the compiler can check operations and callers understand the requirement."
      ],
      "exercise": {
        "question": "Which Go constraint operator includes all types with a given underlying type?",
        "codeSnippet": "type Number interface { ___int | ~float64 }",
        "correctAnswer": "~",
        "hint": "It appears before int and float64."
      }
    }
  ]
})
];
