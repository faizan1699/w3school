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
}),
  createChapter(  {
    "id": "go-http-services",
    "title": "Go HTTP Services with net/http",
    "section": "Go Tutorial",
    "summary": "Build JSON HTTP endpoints with routing, handlers, middleware, and graceful shutdown using Go's standard library.",
    "sections": [
      {
        "heading": "Handlers, routes, and JSON",
        "description": [
          "http.HandleFunc registers a handler for a pattern; the Go 1.22 ServeMux supports method and path patterns such as \"GET /api/lessons/{id}\".",
          "Set Content-Type before writing the body, encode responses with json.NewEncoder, and return appropriate status codes.",
          "Read path parameters with r.PathValue and validate user input before using it."
        ],
        "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"log\"\n\t\"net/http\"\n)\n\ntype Lesson struct {\n\tID    string `json:\"id\"`\n\tTitle string `json:\"title\"`\n}\n\nfunc lessonHandler(w http.ResponseWriter, r *http.Request) {\n\tid := r.PathValue(\"id\")\n\tw.Header().Set(\"Content-Type\", \"application/json\")\n\tjson.NewEncoder(w).Encode(Lesson{ID: id, Title: \"Go HTTP Services\"})\n}\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /api/lessons/{id}\", lessonHandler)\n\tif err := http.ListenAndServe(\":8080\", mux); err != nil {\n\t\tlog.Fatal(err)\n\t}\n}",
        "output": "GET /api/lessons/go-http returns {\"id\":\"go-http\",\"title\":\"Go HTTP Services\"}.",
        "notes": [
          "Always set headers before calling WriteHeader or Write; once body bytes are sent, headers cannot change.",
          "Return only fields that clients should see and use response DTOs instead of exposing internal structs."
        ],
        "exercise": {
          "question": "Which method reads a named path parameter from a Go 1.22 request?",
          "codeSnippet": "id := r.___(\"id\")",
          "correctAnswer": "PathValue",
          "hint": "The name combines Path and Value."
        }
      },
      {
        "heading": "Middleware and graceful shutdown",
        "description": [
          "A middleware wraps an http.Handler, runs logic before and after ServeHTTP, and can add headers, logging, or authentication.",
          "Use http.Server fields such as ReadHeaderTimeout and WriteTimeout to protect services from slow clients.",
          "Listen with server.ListenAndServe in a goroutine, wait for SIGINT or SIGTERM, then call server.Shutdown with a timeout context to drain requests."
        ],
        "code": "package main\n\nimport (\n\t\"context\"\n\t\"log\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n)\n\nfunc withRequestLog(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tstart := time.Now()\n\t\tnext.ServeHTTP(w, r)\n\t\tlog.Printf(\"%s %s %s\", r.Method, r.URL.Path, time.Since(start))\n\t})\n}\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /healthz\", func(w http.ResponseWriter, r *http.Request) {\n\t\tw.Write([]byte(\"ok\"))\n\t})\n\tserver := &http.Server{\n\t\tAddr:              \":8080\",\n\t\tHandler:           withRequestLog(mux),\n\t\tReadHeaderTimeout: 5 * time.Second,\n\t}\n\tgo func() {\n\t\tif err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {\n\t\t\tlog.Printf(\"server error: %v\", err)\n\t\t}\n\t}()\n\tstop := make(chan os.Signal, 1)\n\tsignal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)\n\t<-stop\n\tctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\n\tdefer cancel()\n\tif err := server.Shutdown(ctx); err != nil {\n\t\tlog.Fatal(err)\n\t}\n}",
        "output": "Requests log method, path, and duration; on SIGINT the server stops accepting connections and gives active requests up to 10 seconds to finish.",
        "notes": [
          "Middleware should call next.ServeHTTP exactly once unless it intentionally short-circuits the request.",
          "Graceful shutdown matters during deployments so in-flight requests are not abruptly terminated."
        ],
        "exercise": {
          "question": "Which http.Server method drains active requests after shutdown begins?",
          "codeSnippet": "if err := server.___(ctx); err != nil { ... }",
          "correctAnswer": "Shutdown",
          "hint": "It is the opposite of starting the server."
        }
      }
    ]
  }),
  createChapter({
    id: "go-database-sql",
    title: "Go Database Access with database/sql",
    section: "Go Tutorial",
    summary: "Connect Go programs to SQL databases with database/sql, context-aware queries, prepared arguments, and transactions.",
    sections: [
      {
        heading: "Opening a pool and pinging",
        description: [
          "The database/sql package provides a pool of connections and a driver-neutral API.",
          "Import a database driver for its side effects, open a database handle with a driver name and connection string, and configure pool limits."
        ],
        code: `package main

import (
  "context"
  "database/sql"
  "log"
  "time"

  _ "github.com/jackc/pgx/v5/stdlib"
)

func main() {
  db, err := sql.Open("pgx", "postgres://app:secret@localhost:5432/lessons")
  if err != nil {
    log.Fatal(err)
  }
  defer db.Close()

  db.SetMaxOpenConns(10)
  db.SetMaxIdleConns(5)
  db.SetConnMaxLifetime(time.Hour)

  ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
  defer cancel()
  if err := db.PingContext(ctx); err != nil {
    log.Fatal(err)
  }
}`,
        output: "The program opens a PostgreSQL connection pool, verifies connectivity with a short timeout, and closes the pool on exit.",
        notes: [
          "sql.Open does not necessarily connect immediately; PingContext verifies that the database is reachable.",
          "Read connection strings from environment variables or a secret manager instead of committing credentials."
        ],
        exercise: {
          question: "Which method verifies that the database can be reached using a context?",
          codeSnippet: "if err := db.___(ctx); err != nil { log.Fatal(err) }",
          correctAnswer: "PingContext",
          hint: "It sends a lightweight ping and accepts a context."
        }
      },
      {
        heading: "Querying safely with arguments",
        description: [
          "Pass values as query arguments instead of building SQL strings so the driver can protect against injection.",
          "QueryRowContext scans a single row, while QueryContext returns rows that you iterate and close."
        ],
        code: `func findLesson(ctx context.Context, db *sql.DB, id int64) (string, error) {
  var title string
  err := db.QueryRowContext(
    ctx,
    "SELECT title FROM lessons WHERE id = $1",
    id,
  ).Scan(&title)
  if errors.Is(err, sql.ErrNoRows) {
    return "", fmt.Errorf("lesson %d not found", id)
  }
  if err != nil {
    return "", err
  }
  return title, nil
}

func listLessons(ctx context.Context, db *sql.DB) ([]string, error) {
  rows, err := db.QueryContext(ctx, "SELECT title FROM lessons ORDER BY id")
  if err != nil {
    return nil, err
  }
  defer rows.Close()

  var titles []string
  for rows.Next() {
    var title string
    if err := rows.Scan(&title); err != nil {
      return nil, err
    }
    titles = append(titles, title)
  }
  return titles, rows.Err()
}`,
        output: "Missing rows return a clear not-found error, and list queries return titles in database order after checking rows.Err.",
        notes: [
          "The placeholder syntax depends on the driver; PostgreSQL uses $1, MySQL uses ?, and SQLite accepts ? or named parameters.",
          "Always check rows.Err after the loop to catch errors that occur while streaming results."
        ],
        exercise: {
          question: "Which sentinel error indicates that QueryRowContext found no matching row?",
          codeSnippet: "if errors.Is(err, sql.___) { return notFound() }",
          correctAnswer: "ErrNoRows",
          hint: "Its name describes an empty result set."
        }
      },
      {
        heading: "Transactions and context timeouts",
        description: [
          "A transaction groups several statements so they succeed or fail together.",
          "Start a transaction with BeginTx, run statements through the Tx handle, and commit only if every step succeeds."
        ],
        code: `func publishLesson(ctx context.Context, db *sql.DB, id int64) error {
  tx, err := db.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelSerializable})
  if err != nil {
    return err
  }
  defer tx.Rollback()

  result, err := tx.ExecContext(
    ctx,
    "UPDATE lessons SET published = true WHERE id = $1",
    id,
  )
  if err != nil {
    return err
  }
  affected, err := result.RowsAffected()
  if err != nil {
    return err
  }
  if affected == 0 {
    return sql.ErrNoRows
  }

  if _, err := tx.ExecContext(ctx, "INSERT INTO audit_log (lesson_id, action) VALUES ($1, $2)", id, "publish"); err != nil {
    return err
  }
  return tx.Commit()
}`,
        output: "Publishing either updates the lesson and writes an audit entry, or rolls back both operations when any step fails.",
        notes: [
          "A deferred Rollback is safe after Commit; it returns sql.ErrTxDone and does nothing once the transaction is complete.",
          "Respect the context deadline in long transactions so blocked queries do not hold locks indefinitely."
        ],
        exercise: {
          question: "Which method starts a transaction with context and optional isolation settings?",
          codeSnippet: "tx, err := db.___(ctx, &sql.TxOptions{})",
          correctAnswer: "BeginTx",
          hint: "It begins a transaction with a context parameter."
        }
      }
    ]
  }),
  createChapter({
    id: "go-file-io-json",
    title: "Go File I/O & JSON",
    section: "Go Tutorial",
    summary: "Read and write files safely, scan large text files line by line, and encode or decode JSON with struct tags.",
    sections: [
      {
        heading: "Reading and writing whole files",
        description: [
          "os.ReadFile loads a complete file into a byte slice, and os.WriteFile replaces or creates a file with explicit permission bits such as 0o644.",
          "Both helpers return errors, so check them before using the returned bytes and wrap failures with context when the operation is part of a larger task.",
          "Use whole-file helpers for small configuration or note files; switch to streaming APIs for large files or data that arrives incrementally."
        ],
        code: `package main

import (
	"fmt"
	"os"
)

func main() {
	path := "notes.txt"
	if err := os.WriteFile(path, []byte("lesson one\\n"), 0o644); err != nil {
		fmt.Println("write error:", err)
		return
	}

	data, err := os.ReadFile(path)
	if err != nil {
		fmt.Println("read error:", err)
		return
	}
	fmt.Print(string(data))
}`,
        output: "lesson one",
        notes: [
          "Permissions are applied when a file is created; existing files keep their current mode.",
          "os.WriteFile truncates an existing file before writing, so read first when you need to preserve existing content."
        ],
        exercise: {
          question: "Which os function reads an entire file into a byte slice?",
          codeSnippet: "data, err := os.___(path)",
          correctAnswer: "ReadFile",
          hint: "It is the whole-file counterpart to os.WriteFile."
        }
      },
      {
        heading: "Scanning files line by line",
        description: [
          "Open a file with os.Open, immediately schedule file.Close with defer, and wrap the handle with bufio.NewScanner to read bounded chunks such as lines.",
          "Call scanner.Err() after the loop; Scan returns false on both end of file and read errors, so the error check distinguishes them.",
          "The default scanner token limit is 64 KiB; call scanner.Buffer when you expect longer lines or records."
        ],
        code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	file, err := os.Open("notes.txt")
	if err != nil {
		fmt.Println("open error:", err)
		return
	}
	defer file.Close()

	scanner := bufio.NewScanner(file)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line != "" {
			fmt.Println("TODO:", line)
		}
	}
	if err := scanner.Err(); err != nil {
		fmt.Println("scan error:", err)
	}
}`,
        output: "TODO: lesson one",
        notes: [
          "defer runs when the surrounding function returns, so keep file processing inside a function instead of package main's long-lived scope.",
          "Scanner strips the trailing newline from Text, but carriage returns in Windows files may remain unless trimmed."
        ],
        exercise: {
          question: "Which bufio type scans a file token by token such as line by line?",
          codeSnippet: "scanner := bufio.New___(file)",
          correctAnswer: "Scanner",
          hint: "Its name describes the object that scans input."
        }
      },
      {
        heading: "Encoding and decoding JSON",
        description: [
          "json.Marshal converts exported struct fields into JSON bytes, and json.Unmarshal parses JSON back into a pointer to a struct.",
          "Struct tags rename fields, skip empty values with omitempty, and map JSON keys to idiomatic Go field names.",
          "Use json.NewEncoder or json.NewDecoder when working with streams such as HTTP bodies or files, and always check encoding and decoding errors."
        ],
        code: `package main

import (
	"encoding/json"
	"fmt"
)

type Lesson struct {
	ID       string   \`json:"id"\`
	Title    string   \`json:"title"\`
	Topics   []string \`json:"topics,omitempty"\`
	Complete bool     \`json:"complete"\`
}

func main() {
	original := Lesson{
		ID:       "go-json",
		Title:    "Go File I/O & JSON",
		Complete: true,
	}

	payload, err := json.Marshal(original)
	if err != nil {
		fmt.Println("encode error:", err)
		return
	}
	fmt.Println(string(payload))

	var decoded Lesson
	if err := json.Unmarshal(payload, &decoded); err != nil {
		fmt.Println("decode error:", err)
		return
	}
	fmt.Println(decoded.ID, decoded.Complete)
}`,
        output: "{\"id\":\"go-json\",\"title\":\"Go File I/O & JSON\",\"complete\":true}\ngo-json true",
        notes: [
          "Only exported fields with capital letters are serialized by encoding/json.",
          "json.Unmarshal ignores unknown keys by default; use a decoder with DisallowUnknownFields when strict input validation is required."
        ],
        exercise: {
          question: "Which JSON struct tag option omits a field when it has an empty value?",
          codeSnippet: "Topics []string \`json:\"topics,___\"\`",
          correctAnswer: "omitempty",
          hint: "Its name combines omit with empty."
        }
      }
    ]
  }),
  createChapter({
    id: "go-benchmark-fuzz",
    title: "Go Benchmarking, Profiling & Fuzzing",
    section: "Go Tutorial",
    summary: "Measure Go performance with benchmarks, diagnose hot paths with pprof, fuzz edge cases, and track test coverage.",
    sections: [
      {
        heading: "Writing benchmarks with testing.B",
        description: [
          "A benchmark looks like a test but receives *testing.B. The testing package calls it repeatedly with a growing b.N until it can measure a stable per-operation cost.",
          "Place benchmarks in _test.go files. Run them with -bench and add -benchmem to report heap allocations alongside time, which often reveals hidden costs."
        ],
        code: `package lessons

import (
	"strings"
	"testing"
)

func Normalize(value string) string {
	return strings.ToLower(strings.TrimSpace(value))
}

func BenchmarkNormalize(b *testing.B) {
	for index := 0; index < b.N; index++ {
		Normalize("  Go Benchmark  ")
	}
}`,
        output: "BenchmarkNormalize-8    48293176    24.8 ns/op    0 B/op    0 allocs/op",
        notes: [
          "If a benchmark does expensive setup before the loop, call b.ResetTimer so setup time is not included in the result.",
          "Run benchmarks several times with -count=5 and compare numbers from the same machine and Go version."
        ],
        exercise: {
          question: "Which field tells a benchmark how many iterations to run?",
          codeSnippet: "for index := 0; index < b.___; index++ { Normalize(\"  Go  \") }",
          correctAnswer: "N",
          hint: "It is the single capital letter used as the loop limit."
        }
      },
      {
        heading: "Profiling CPU and memory",
        description: [
          "Benchmarks show whether code is fast; profiles show where time is spent. The -cpuprofile and -memprofile flags write pprof-compatible files while tests run.",
          "Inspect a CPU profile with go tool pprof, either in the interactive prompt or through its browser interface. The top command ranks functions by samples."
        ],
        code: `# Run only the benchmark and capture profiles
go test -bench=BenchmarkNormalize -benchtime=2s -cpuprofile=cpu.out -memprofile=mem.out

# Inspect the hottest functions interactively
go tool pprof cpu.out
# (pprof) top`,
        output: "Showing nodes accounting for 1.20s, 92.31% of 1.30s total\n      flat  flat%   sum%        cum   cum%\n     1.20s 92.31% 92.31%      1.20s 92.31%  lessons.Normalize",
        notes: [
          "Profile a representative workload; optimizing a microbenchmark that does not match production can waste effort.",
          "Use go tool pprof -http=:8080 cpu.out to explore call graphs and source lines in a browser."
        ],
        exercise: {
          question: "Which go test flag writes a CPU profile for pprof?",
          codeSnippet: "go test -bench=. ___=cpu.out",
          correctAnswer: "-cpuprofile",
          hint: "The flag combines cpu with profile."
        }
      },
      {
        heading: "Fuzz testing edge cases",
        description: [
          "Fuzz tests generate many inputs to find crashes and invariant violations that hand-written cases miss. Seed the corpus with f.Add so basic cases always run first.",
          "A fuzz target receives generated values and reports failures with t.Fatalf. Run normal tests to replay seeds and saved failures, or add -fuzz and -fuzztime for exploratory fuzzing."
        ],
        code: `package lessons

import (
	"strings"
	"testing"
)

func FuzzNormalize(f *testing.F) {
	f.Add("  Go  ")
	f.Add("")

	f.Fuzz(func(t *testing.T, value string) {
		normalized := Normalize(value)
		if normalized != Normalize(normalized) {
			t.Fatalf("Normalize is not idempotent for %q", value)
		}
		if strings.TrimSpace(normalized) != normalized {
			t.Fatalf("Normalize left surrounding whitespace in %q", normalized)
		}
	})
}`,
        output: "ok lessons 0.012s",
        notes: [
          "Run go test -fuzz=FuzzNormalize -fuzztime=10s for a bounded fuzzing session in CI or during development.",
          "When a fuzz input fails, Go saves a reproducible case under testdata/fuzz so future go test runs replay it."
        ],
        exercise: {
          question: "Which testing parameter type does a Go fuzz target receive?",
          codeSnippet: "func FuzzNormalize(f *testing.___) { f.Fuzz(...) }",
          correctAnswer: "F",
          hint: "It is the single capital letter analogous to T in unit tests."
        }
      },
      {
        heading: "Coverage and continuous checks",
        description: [
          "Coverage profiles show which statements ran during tests. Write a coverage.out file with go test -coverprofile, then inspect it by function or render it as HTML.",
          "Coverage is a map of untested branches, not proof of correctness. Combine unit tests, race detection, fuzz smoke runs, and benchmarks in continuous integration."
        ],
        code: `go test ./... -coverprofile=coverage.out
go tool cover -func=coverage.out
go tool cover -html=coverage.out

# Expected function summary
lessons/normalize.go:6:  Normalize   100.0%
total:                   (statements) 87.5%`,
        output: "The function summary prints Normalize at 100.0% and the module total at 87.5% of statements.",
        notes: [
          "Use go test -race in CI for packages with concurrency so data races fail the build instead of leaking into production.",
          "Keep fuzz runs short on pull requests and schedule longer fuzzing jobs on a nightly branch or dedicated environment."
        ],
        exercise: {
          question: "Which go tool cover flag prints coverage summarized by function?",
          codeSnippet: "go tool cover ___=coverage.out",
          correctAnswer: "-func",
          hint: "The short flag name stands for function."
        }
      }
    ]
  })
];
