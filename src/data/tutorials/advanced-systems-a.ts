import { createAdvancedChapter } from "./helpers";

export const C_ADVANCED = createAdvancedChapter(
  "c",
  "C",
  "Work with pointers, structs, and manually managed memory safely.",
  [
    {
      heading: "Pointers and structs",
      description: [
        "A pointer stores the address of another value. The * operator reads through a pointer and & takes an address.",
        "Structs group related fields. Use the arrow operator to access fields through a pointer.",
      ],
      code: `#include <stdio.h>\n\nstruct Student {\n  char name[32];\n  int score;\n};\n\nint main(void) {\n  struct Student ada = {"Ada", 95};\n  struct Student *ptr = &ada;\n  printf("%s: %d\\n", ptr->name, ptr->score);\n  return 0;\n}`,
      output: "Ada: 95",
      exercise: {
        question: "Which operator accesses a struct field through a pointer?",
        codeSnippet: "student___score",
        correctAnswer: "->",
        hint: "It is an arrow made of a dash and a greater-than sign.",
      },
    },
    {
      heading: "Dynamic memory",
      description: [
        "malloc reserves memory on the heap and free releases it. Every successful allocation needs a matching free.",
        "Check for NULL before using allocated memory and avoid using a pointer after it has been freed.",
      ],
      code: `#include <stdlib.h>\n\nint *scores = malloc(3 * sizeof(int));\nif (scores != NULL) {\n  scores[0] = 90;\n  scores[1] = 85;\n  scores[2] = 98;\n  free(scores);\n}`,
      output: "Memory allocated, used, and released.",
      exercise: {
        question: "Which function releases heap memory allocated by malloc?",
        codeSnippet: "___ (scores);",
        correctAnswer: "free",
        hint: "It returns memory to the system.",
      },
    },
  ],
);

export const CPP_ADVANCED = createAdvancedChapter(
  "cpp",
  "C++",
  "Use RAII, smart pointers, and templates to write safe modern C++.",
  [
    {
      heading: "Smart pointers",
      description: [
        "Smart pointers manage heap memory automatically. unique_ptr owns one object and releases it when it goes out of scope.",
        "Prefer make_unique over raw new. Shared ownership should be rare and explicit.",
      ],
      code: `#include <iostream>\n#include <memory>\n\nint main() {\n  auto score = std::make_unique<int>(95);\n  std::cout << *score << std::endl;\n  return 0;\n}`,
      output: "95",
      exercise: {
        question: "Which smart pointer has exclusive ownership?",
        codeSnippet: "std::___<int> score = std::make_unique<int>(95);",
        correctAnswer: "unique_ptr",
        hint: "Only one owner is allowed.",
      },
    },
    {
      heading: "Templates",
      description: [
        "Templates let one function or class work with many types while keeping compile-time type safety.",
        "The compiler generates a specialization for each type used with the template.",
      ],
      code: `#include <iostream>\n\ntemplate <typename T>\nT larger(T a, T b) {\n  return a > b ? a : b;\n}\n\nint main() {\n  std::cout << larger(4, 9) << std::endl;\n  return 0;\n}`,
      output: "9",
      exercise: {
        question: "Which keyword introduces a template type parameter?",
        codeSnippet: "template <___ T>",
        correctAnswer: "typename",
        hint: "class can also be used here.",
      },
    },
  ],
);

export const CSHARP_ADVANCED = createAdvancedChapter(
  "csharp",
  "C#",
  "Query collections with LINQ and model async workflows with records.",
  [
    {
      heading: "LINQ",
      description: [
        "LINQ provides readable query operators over collections. Where filters, Select projects, and OrderBy sorts.",
        "Queries are lazy until enumerated, so compose the pipeline before calling ToList or iterating.",
      ],
      code: `var names = students\n  .Where(student => student.Score >= 90)\n  .OrderByDescending(student => student.Score)\n  .Select(student => student.Name)\n  .ToList();\n\nConsole.WriteLine(string.Join(", ", names));`,
      output: "Ada, Bo",
      exercise: {
        question: "Which LINQ method keeps only matching items?",
        codeSnippet: "students.___(student => student.Score >= 90)",
        correctAnswer: "Where",
        hint: "It filters by a predicate.",
      },
    },
    {
      heading: "Async and records",
      description: [
        "Async methods free the thread while waiting for I/O. Await the task before using its result.",
        "Records provide concise immutable data types with value equality.",
      ],
      code: `public record Student(string Name, int Score);\n\nasync Task<int> LoadScoreAsync() {\n  await Task.Delay(100);\n  return 95;\n}\n\nvar student = new Student("Ada", await LoadScoreAsync());\nConsole.WriteLine(student);`,
      output: "Student { Name = Ada, Score = 95 }",
      exercise: {
        question: "Which keyword waits for an asynchronous operation?",
        codeSnippet: "var score = ___ LoadScoreAsync();",
        correctAnswer: "await",
        hint: "It is used inside an async method.",
      },
    },
  ],
);

export const JAVA_ADVANCED = createAdvancedChapter(
  "java",
  "Java",
  "Process collections with streams and model data with generics and records.",
  [
    {
      heading: "Streams and lambdas",
      description: [
        "The Stream API processes collections with declarative pipelines. filter, map, and sorted transform the data.",
        "Collect the result with toList or Collectors when the pipeline is complete.",
      ],
      code: `import java.util.List;\n\nrecord Student(String name, int score) {}\n\nList<String> names = students.stream()\n  .filter(student -> student.score() >= 90)\n  .map(Student::name)\n  .toList();\n\nSystem.out.println(names);`,
      output: "[Ada, Bo]",
      exercise: {
        question: "Which stream operation transforms each element?",
        codeSnippet: ".___ (student -> student.name())",
        correctAnswer: "map",
        hint: "It maps one value to another.",
      },
    },
    {
      heading: "Generics and records",
      description: [
        "Generics let classes and methods work with a type chosen by the caller while preserving compile-time checks.",
        "Records are compact data carriers with generated accessors, equals, hashCode, and toString.",
      ],
      code: `record Student(String name, int score) {}\n\n<T> T first(List<T> items) {\n  return items.get(0);\n}\n\nSystem.out.println(first(List.of("Ada", "Bo")));`,
      output: "Ada",
      exercise: {
        question: "Which keyword declares a compact immutable data class in Java?",
        codeSnippet: "public ___ Student(String name, int score) {}",
        correctAnswer: "record",
        hint: "It records data with generated methods.",
      },
    },
  ],
);

export const GO_ADVANCED = createAdvancedChapter(
  "go",
  "Go",
  "Coordinate concurrent work with goroutines, channels, and context.",
  [
    {
      heading: "Goroutines and channels",
      description: [
        "The go keyword runs a function concurrently. Channels safely pass values between goroutines.",
        "Unbuffered channels synchronize sender and receiver. Close a channel when no more values will be sent.",
      ],
      code: `package main\n\nimport "fmt"\n\nfunc main() {\n  ch := make(chan int)\n  go func() { ch <- 42 }()\n  fmt.Println(<-ch)\n}`,
      output: "42",
      exercise: {
        question: "Which keyword starts a concurrent function in Go?",
        codeSnippet: "___ worker()",
        correctAnswer: "go",
        hint: "It is a short keyword before the call.",
      },
    },
    {
      heading: "Context and errors",
      description: [
        "context.Context carries cancellation and deadlines across API boundaries.",
        "Return errors instead of panicking. Wrap errors with context so callers understand what failed.",
      ],
      code: `ctx, cancel := context.WithTimeout(context.Background(), time.Second)\ndefer cancel()\n\nselect {\ncase <-ctx.Done():\n  fmt.Println("timed out:", ctx.Err())\ncase result := <-work:\n  fmt.Println(result)\n}`,
      output: "timed out: context deadline exceeded",
      exercise: {
        question: "Which function creates a context with a deadline?",
        codeSnippet: "context.___(context.Background(), time.Second)",
        correctAnswer: "WithTimeout",
        hint: "The name includes the word timeout.",
      },
    },
  ],
);
