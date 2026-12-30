import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const JAVA_CHAPTERS: Chapter[] = [
  {
    id: "java-intro",
    slug: "java-intro",
    title: "Java Introduction & Syntax",
    section: "Java Tutorial",
    summary: "Java is an object-oriented, write-once-run-anywhere language used in over 3 billion devices.",
    content: [
      {
        heading: "What is Java?",
        description: [
          "Java was developed by Sun Microsystems in 1995 and is now owned by Oracle.",
          "Java programs run on the Java Virtual Machine (JVM), making it portable across Windows, Mac, Linux, and Android.",
          "Every Java program must have a class definition and a main() method."
        ],
        example: {
          title: "My First Java Program",
          code: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, World from Java!");\n  }\n}`,
          output: "Hello, World from Java!"
        },
        exercise: {
          question: "Which method is the mandatory entry point of every Java application?",
          codeSnippet: "public static void ___(String[] args) { }",
          correctAnswer: "main",
          hint: "The main method."
        }
      }
    ]
  },
  {
    id: "java-oop",
    slug: "java-oop",
    title: "Java OOP & Classes",
    section: "Java Tutorial",
    summary: "OOP stands for Object-Oriented Programming. Java organizes software design around data, or objects, rather than functions and logic.",
    content: [
      {
        heading: "Classes and Objects",
        description: [
          "A Class is like an object constructor, or a blueprint for creating objects.",
          "When the individual objects are created, they inherit all the variables and methods from the class.",
          "Encapsulation ensures sensitive data is hidden from users through private variables and public getter/setter methods."
        ],
        example: {
          title: "Person Class with Getters and Setters",
          code: `public class Person {\n  private String name;\n\n  public String getName() {\n    return name;\n  }\n\n  public void setName(String newName) {\n    this.name = newName;\n  }\n\n  public static void main(String[] args) {\n    Person myObj = new Person();\n    myObj.setName("Faizan");\n    System.out.println(myObj.getName());\n  }\n}`,
          output: "Faizan"
        },
        exercise: {
          question: "Which keyword creates an instance of a class in Java?",
          codeSnippet: "Person person = ___ Person();",
          correctAnswer: "new",
          hint: "The instantiation keyword."
        }
      }
    ]
  },
  {
    id: "java-collections",
    slug: "java-collections",
    title: "Java ArrayList & Collections",
    section: "Java Tutorial",
    summary: "The ArrayList class is a resizable array, which can be found in the java.util package.",
    content: [
      {
        heading: "Using ArrayList",
        description: [
          "The difference between a built-in array and an ArrayList in Java is that the size of an array cannot be modified, whereas elements can be added and removed from an ArrayList at any time.",
          "ArrayList uses generics to enforce element types, such as ArrayList<String>."
        ],
        example: {
          title: "ArrayList Manipulation",
          code: `import java.util.ArrayList;\n\npublic class Main {\n  public static void main(String[] args) {\n    ArrayList<String> cars = new ArrayList<String>();\n    cars.add("Volvo");\n    cars.add("BMW");\n    cars.add("Ford");\n\n    for (String car : cars) {\n      System.out.println(car);\n    }\n  }\n}`,
          output: "Volvo\nBMW\nFord"
        },
        exercise: {
          question: "Which method adds an element to an ArrayList in Java?",
          codeSnippet: "cars.__(\"Tesla\");",
          correctAnswer: "add",
          hint: "add element"
        }
      }
    ]
  },
  createChapter({
    id: "java-exceptions",
    title: "Java Exceptions & Resource Safety",
    section: "Java Tutorial",
    summary:
      "Handle failures with try, catch, and finally, create meaningful custom exceptions, and close resources automatically with try-with-resources.",
    sections: [
      {
        heading: "Catching and Recovering from Errors",
        description: [
          "A try block contains code that may throw an exception, and catch handles a specific exception type.",
          "The finally block always runs, which makes it useful for cleanup when try-with-resources is not available.",
          "Catch the most specific exception first and avoid empty catch blocks that hide failures."
        ],
        code: `public class Main {\n  public static void main(String[] args) {\n    try {\n      int result = 10 / 0;\n      System.out.println(result);\n    } catch (ArithmeticException error) {\n      System.out.println("Cannot divide by zero: " + error.getMessage());\n    } finally {\n      System.out.println("Calculation finished.");\n    }\n  }\n}`,
        output: "Cannot divide by zero: / by zero\nCalculation finished.",
        notes: [
          "Checked exceptions must be caught or declared with throws.",
          "Do not use exceptions for ordinary control flow when a simple condition check is clearer."
        ],
        exercise: {
          question: "Which block handles an exception thrown inside a try block?",
          codeSnippet: "try {\n  riskyOperation();\n} ___ (Exception error) {\n  System.out.println(error.getMessage());\n}",
          correctAnswer: "catch",
          hint: "It pairs with try."
        }
      },
      {
        heading: "Custom Exceptions and Try-with-Resources",
        description: [
          "Create a custom exception by extending Exception or RuntimeException and add context to the message.",
          "Try-with-resources automatically closes objects that implement AutoCloseable.",
          "Throw exceptions early when an argument cannot be used safely, and document the expected behavior."
        ],
        code: `class InvalidScoreException extends Exception {\n  InvalidScoreException(String message) {\n    super(message);\n  }\n}\n\npublic class Main {\n  static void validate(int score) throws InvalidScoreException {\n    if (score < 0 || score > 100) {\n      throw new InvalidScoreException("Score must be between 0 and 100.");\n    }\n  }\n\n  public static void main(String[] args) {\n    try {\n      validate(120);\n    } catch (InvalidScoreException error) {\n      System.out.println(error.getMessage());\n    }\n  }\n}`,
        output: "Score must be between 0 and 100.",
        notes: [
          "Prefer standard exceptions such as IllegalArgumentException when a custom type adds no value.",
          "Try-with-resources works with files, streams, and other resources that implement AutoCloseable."
        ]
      }
    ]
  }),
  createChapter({
    id: "java-file-io",
    title: "Java File I/O & NIO",
    section: "Java Tutorial",
    summary: "Read and write text files safely with the java.nio.file API and manage resources with try-with-resources.",
    sections: [
      {
        heading: "Reading and writing files with NIO",
        description: [
          "The Files utility class offers readString, writeString, exists, and createDirectories for common file tasks.",
          "Paths.get builds a platform-independent path to a file or folder.",
          "Wrap streams and readers in try-with-resources so they close automatically when an exception occurs."
        ],
        code: `import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Notes {\n    public static void main(String[] args) throws IOException {\n        Path file = Path.of("notes.txt");\n        Files.writeString(file, "Hello, Java!");\n        String content = Files.readString(file);\n        System.out.println(content);\n    }\n}`,
        output: "Hello, Java!",
        notes: [
          "Use Files.readAllLines when you want the file split into a list of lines.",
          "Catch IOException or declare it with throws so callers know the operation can fail."
        ],
        exercise: {
          question: "Which class provides static helpers such as readString and writeString?",
          codeSnippet: "String text = ___.readString(Path.of(\"notes.txt\"));",
          correctAnswer: "Files",
          hint: "It is in the java.nio.file package."
        }
      }
    ]
  }),
  createChapter({
  "id": "java-streams",
  "title": "Java Streams & Lambdas",
  "section": "Java Tutorial",
  "summary": "Process collections declaratively with lambdas, streams, map, filter, and collectors.",
  "sections": [
    {
      "heading": "Filtering and transforming collections",
      "description": [
        "A lambda expression such as score -> score >= 80 provides a short implementation of a functional interface.",
        "Calling stream() creates a pipeline that transforms data through intermediate operations without changing the original collection.",
        "Intermediate operations like filter and map are lazy; a terminal operation such as collect, forEach, or count runs the pipeline."
      ],
      "code": "import java.util.List;\nimport java.util.stream.Collectors;\n\nrecord Student(String name, int score) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Student> students = List.of(\n            new Student(\"Ada\", 92),\n            new Student(\"Linus\", 78),\n            new Student(\"Grace\", 88)\n        );\n\n        List<String> passed = students.stream()\n            .filter(s -> s.score() >= 80)\n            .map(Student::name)\n            .collect(Collectors.toList());\n\n        System.out.println(passed);\n    }\n}",
      "output": "[Ada, Grace]",
      "notes": [
        "Use method references like Student::name when a lambda simply calls one existing method.",
        "A stream can be consumed only once; create a fresh stream if you need another terminal operation."
      ],
      "exercise": {
        "question": "Which stream operation keeps only elements that match a predicate?",
        "codeSnippet": "names.stream().___(name -> name.startsWith(\"A\"))",
        "correctAnswer": "filter",
        "hint": "Its name describes removing non-matching items."
      }
    }
  ]
}),
  createChapter({
  "id": "java-generics",
  "title": "Java Generics & Type Safety",
  "section": "Java Tutorial",
  "summary": "Use Java generics to write reusable collections and classes with compile-time type checks.",
  "sections": [
    {
      "heading": "Type parameters without casting",
      "description": [
        "A generic class or method declares a type parameter such as T and uses it in fields, parameters, and return types.",
        "The compiler checks every generic use, so a List<String> cannot accidentally receive an Integer.",
        "Java implements generics with type erasure, which means generic type information is mostly unavailable at runtime."
      ],
      "code": "import java.util.ArrayList;\nimport java.util.List;\n\nclass Box<T> {\n    private final T value;\n\n    Box(T value) {\n        this.value = value;\n    }\n\n    T get() {\n        return value;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box<String> title = new Box<>(\"Generics\");\n        List<Box<Integer>> scores = new ArrayList<>();\n        scores.add(new Box<>(95));\n        System.out.println(title.get());\n        System.out.println(scores.get(0).get());\n    }\n}",
      "output": "Generics\n95",
      "notes": [
        "Use wildcards such as ? extends Number when a method only needs to read from a generic collection.",
        "Avoid raw types because they disable the compiler checks that make generics useful."
      ],
      "exercise": {
        "question": "Which token declares a type parameter on a Java class named Box?",
        "codeSnippet": "class Box___ { private T value; }",
        "correctAnswer": "<T>",
        "hint": "Angle brackets hold the type variable."
      }
    }
  ]
}),
  createChapter({
    id: "java-junit",
    title: "Java Testing with JUnit 5",
    section: "Java Tutorial",
    summary: "Write fast, repeatable Java unit tests with JUnit 5 annotations, assertions, exceptions, and parameterized cases.",
    sections: [
      {
        heading: "Writing your first JUnit test",
        description: [
          "JUnit 5 discovers test methods in test classes and reports each pass or failure independently.",
          "Keep each test focused on one behavior and use a descriptive method name that explains the expected result."
        ],
        code: `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PriceCalculatorTest {
  @Test
  void appliesDiscountToSubtotal() {
    PriceCalculator calculator = new PriceCalculator();
    double total = calculator.applyDiscount(100.0, 0.2);
    assertEquals(80.0, total, 0.001);
  }
}`,
        output: "The test passes when applyDiscount returns 80.0 within the allowed tolerance; otherwise JUnit reports the expected and actual values.",
        notes: [
          "Place test classes under src/test/java and keep them in the same package as the class under test.",
          "Use a small tolerance for floating-point assertions because decimal values cannot always be represented exactly."
        ],
        exercise: {
          question: "Which JUnit annotation marks a method as a test case?",
          codeSnippet: "@___\nvoid appliesDiscountToSubtotal() { ... }",
          correctAnswer: "Test",
          hint: "The annotation is @Test."
        }
      },
      {
        heading: "Assertions and exceptions",
        description: [
          "Assertions compare actual values with expected values and fail the test with a readable message when they differ.",
          "Use assertThrows to verify that invalid input produces the expected exception, and assertAll to report several related checks together."
        ],
        code: `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ShoppingCartTest {
  @Test
  void rejectsNegativeQuantity() {
    ShoppingCart cart = new ShoppingCart();
    IllegalArgumentException error = assertThrows(
      IllegalArgumentException.class,
      () -> cart.addItem("book", -1)
    );
    assertEquals("Quantity must be positive", error.getMessage());
  }

  @Test
  void groupsRelatedAssertions() {
    ShoppingCart cart = new ShoppingCart();
    cart.addItem("book", 2);
    assertAll(
      () -> assertEquals(1, cart.lineCount()),
      () -> assertEquals(2, cart.totalItems())
    );
  }
}`,
        output: "Both exception details and grouped cart properties are verified in one test run.",
        notes: [
          "Pass the exception class and a lambda that invokes the code under test to assertThrows.",
          "Keep lambdas in assertAll short so a failure points clearly to the broken behavior."
        ],
        exercise: {
          question: "Which assertion verifies that a block of code throws a specific exception?",
          codeSnippet: "IllegalArgumentException error = ___(IllegalArgumentException.class, () -> cart.addItem('book', -1));",
          correctAnswer: "assertThrows",
          hint: "It captures the thrown exception so you can inspect it."
        }
      },
      {
        heading: "Parameterized tests and lifecycle",
        description: [
          "Parameterized tests run the same test method with multiple inputs, which keeps edge cases concise.",
          "Lifecycle methods such as @BeforeEach run before every test so each case starts with fresh state."
        ],
        code: `import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import static org.junit.jupiter.api.Assertions.assertTrue;

class QuantityValidationTest {
  private ShoppingCart cart;

  @BeforeEach
  void setUp() {
    cart = new ShoppingCart();
  }

  @ParameterizedTest
  @ValueSource(ints = {1, 2, 5, 10})
  void acceptsPositiveQuantities(int quantity) {
    assertTrue(cart.isValidQuantity(quantity));
  }
}`,
        output: "The same rule is checked against four positive quantities, with a fresh ShoppingCart created for each run.",
        notes: [
          "Use @ParameterizedTest with a source such as @ValueSource, @CsvSource, or @MethodSource.",
          "Do not share mutable test state through static fields; lifecycle setup keeps tests isolated and order-independent."
        ],
        exercise: {
          question: "Which annotation runs a setup method before each test?",
          codeSnippet: "@___\nvoid setUp() { cart = new ShoppingCart(); }",
          correctAnswer: "BeforeEach",
          hint: "The annotation is @BeforeEach."
        }
      }
    ]
  }),
  createChapter({
    id: "java-concurrency",
    title: "Java Concurrency & Thread Safety",
    section: "Java Tutorial",
    summary: "Run tasks with executors, protect shared state with synchronization and atomics, and compose async results with CompletableFuture.",
    sections: [
      {
        heading: "Creating tasks with executors",
        description: [
          "An ExecutorService manages worker threads so application code submits tasks instead of creating raw threads for every unit of work.",
          "submit accepts a Runnable or Callable and returns a Future; calling get waits for completion and rethrows failures wrapped in ExecutionException.",
          "Always shut down an executor in a finally block or try-with-resources so worker threads do not keep the JVM alive."
        ],
        code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class LessonTasks {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Future<Integer> result = pool.submit(() -> 6 * 7);
            System.out.println("Result: " + result.get());
        } finally {
            pool.shutdown();
        }
    }
}`,
        output: "Result: 42",
        notes: [
          "Use a bounded pool for CPU-bound work and avoid unbounded queues that can hide overload.",
          "Prefer Executors.newVirtualThreadPerTaskExecutor for many blocking I/O tasks on Java 21 and later."
        ],
        exercise: {
          question: "Which ExecutorService method submits a task and returns a Future?",
          codeSnippet: "Future<Integer> result = pool.___(() -> 6 * 7);",
          correctAnswer: "submit",
          hint: "It is the method for handing a task to the executor."
        }
      },
      {
        heading: "Shared state and synchronization",
        description: [
          "A race condition occurs when multiple threads read and update shared mutable state without coordination, such as count++ split into read, add, and write steps.",
          "The synchronized keyword provides mutual exclusion on an object's monitor, while AtomicInteger and other java.util.concurrent.atomic classes use compare-and-set for lock-free counters.",
          "The volatile keyword guarantees visibility of writes across threads but does not make compound operations atomic."
        ],
        code: `import java.util.concurrent.atomic.AtomicInteger;

public class CounterDemo {
    private final AtomicInteger count = new AtomicInteger();

    public void increment() {
        count.incrementAndGet();
    }

    public int value() {
        return count.get();
    }

    public static void main(String[] args) throws InterruptedException {
        CounterDemo counter = new CounterDemo();
        Runnable task = () -> {
            for (int i = 0; i < 1000; i++) {
                counter.increment();
            }
        };
        Thread first = new Thread(task);
        Thread second = new Thread(task);
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println("Count: " + counter.value());
    }
}`,
        output: "Count: 2000",
        notes: [
          "Keep synchronized blocks small and never hold a lock while calling external or blocking code.",
          "Immutable objects are inherently thread-safe and often simpler than sharing mutable state."
        ],
        exercise: {
          question: "Which class provides lock-free atomic updates to an integer counter?",
          codeSnippet: "private final ___ count = new AtomicInteger();",
          correctAnswer: "AtomicInteger",
          hint: "Its name combines Atomic with Integer."
        }
      },
      {
        heading: "Composing async results with CompletableFuture",
        description: [
          "CompletableFuture.supplyAsync starts an asynchronous computation, and methods such as thenApply and thenCombine attach continuations without blocking the calling thread.",
          "thenCombine receives the results of two independent stages when both finish; exceptionally provides a fallback result when an upstream stage fails.",
          "join waits for the final value and throws an unchecked CompletionException if the pipeline failed and was not recovered."
        ],
        code: `import java.util.concurrent.CompletableFuture;

public class AsyncLesson {
    public static void main(String[] args) {
        CompletableFuture<Integer> lessonCount =
            CompletableFuture.supplyAsync(() -> 4);
        CompletableFuture<Integer> quizCount =
            CompletableFuture.supplyAsync(() -> 3);

        CompletableFuture<String> summary = lessonCount
            .thenCombine(quizCount, (lessons, quizzes) -> lessons + quizzes)
            .thenApply(total -> "Completed items: " + total)
            .exceptionally(error -> "Could not load summary");

        System.out.println(summary.join());
    }
}`,
        output: "Completed items: 7",
        notes: [
          "Keep continuations short and non-blocking; use thenCompose when the next step returns another CompletableFuture.",
          "Pass an explicit executor when tasks perform blocking I/O so they do not exhaust the common ForkJoinPool."
        ],
        exercise: {
          question: "Which method combines two futures once both complete?",
          codeSnippet: "lessonCount.___(quizCount, (lessons, quizzes) -> lessons + quizzes)",
          correctAnswer: "thenCombine",
          hint: "Its name starts with then and ends with Combine."
        }
      }
    ]
  }),
  createChapter({
    id: "java-jdbc-database",
    title: "Java JDBC & Database Access",
    section: "Java Tutorial",
    summary: "Connect Java applications to relational databases with JDBC, prepared statements, result sets, and transactions.",
    sections: [
      {
        heading: "Connecting with DriverManager",
        description: [
          "JDBC is the standard Java API for relational databases. A JDBC driver translates Java calls into the protocol of a specific database, such as PostgreSQL, MySQL, or SQLite.",
          "DriverManager.getConnection opens a Connection using a JDBC URL. Modern drivers register themselves automatically, so the URL usually identifies the database and credentials."
        ],
        code: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class JdbcConnection {
    public static void main(String[] args) throws SQLException {
        String url = "jdbc:sqlite:lessons.db";

        try (Connection connection = DriverManager.getConnection(url)) {
            System.out.println("Connected: " + !connection.isClosed());
        }
    }
}`,
        output: "Connected: true",
        notes: [
          "Use try-with-resources so the connection closes even when a query throws an exception.",
          "Production applications usually configure a pooled DataSource instead of opening a connection for every request."
        ],
        exercise: {
          question: "Which JDBC class opens a connection from a database URL?",
          codeSnippet: "Connection connection = ___.getConnection(url);",
          correctAnswer: "DriverManager",
          hint: "It manages registered JDBC drivers and opens connections."
        }
      },
      {
        heading: "Parameterized queries with PreparedStatement",
        description: [
          "A PreparedStatement sends SQL with placeholders and binds values separately. This prevents SQL injection because user input is never treated as SQL syntax.",
          "Use setString, setInt, and other typed setters with indexes starting at 1. executeUpdate returns the number of rows changed by an INSERT, UPDATE, or DELETE statement."
        ],
        code: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class InsertLesson {
    public static void main(String[] args) throws SQLException {
        String sql = "INSERT INTO lessons (title, minutes) VALUES (?, ?)";

        try (Connection connection = DriverManager.getConnection("jdbc:sqlite:lessons.db");
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, "JDBC Basics");
            statement.setInt(2, 25);
            System.out.println("Inserted rows: " + statement.executeUpdate());
        }
    }
}`,
        output: "Inserted rows: 1",
        notes: [
          "PreparedStatement parameter indexes are one-based, so the first placeholder is index 1.",
          "Never build SQL by joining user input into the query string, even when the value looks harmless."
        ],
        exercise: {
          question: "Which placeholder marks a bound parameter in a PreparedStatement?",
          codeSnippet: "INSERT INTO lessons (title) VALUES (___)",
          correctAnswer: "?",
          hint: "It is a single question mark."
        }
      },
      {
        heading: "Reading rows with ResultSet",
        description: [
          "executeQuery returns a ResultSet positioned before the first row. Calling next advances to the next row and returns false when no rows remain.",
          "Read columns by label or by one-based index. Labels are easier to read and continue working when the selected columns change order."
        ],
        code: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class ReadLessons {
    public static void main(String[] args) throws SQLException {
        String sql = "SELECT id, title FROM lessons ORDER BY id";

        try (Connection connection = DriverManager.getConnection("jdbc:sqlite:lessons.db");
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet rows = statement.executeQuery()) {
            while (rows.next()) {
                System.out.println(rows.getLong("id") + ": " + rows.getString("title"));
            }
        }
    }
}`,
        output: "1: JDBC Basics\n2: ResultSet Rows",
        notes: [
          "Close the ResultSet through try-with-resources; putting it last closes it before the statement and connection.",
          "Read values inside the while loop because the current row becomes invalid after the next call advances."
        ],
        exercise: {
          question: "Which ResultSet method advances to the next row?",
          codeSnippet: "while (rows.___()) { System.out.println(rows.getString(\"title\")); }",
          correctAnswer: "next",
          hint: "It matches the word for moving to the following item."
        }
      },
      {
        heading: "Transactions and batch updates",
        description: [
          "By default every statement commits immediately. Calling setAutoCommit(false) starts a transaction so several statements either all succeed or all roll back.",
          "addBatch queues parameter sets and executeBatch sends them together, reducing network round trips. Wrap the batch in a try/catch that rolls back on failure."
        ],
        code: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class BatchEnrollment {
    public static void main(String[] args) throws SQLException {
        try (Connection connection = DriverManager.getConnection("jdbc:sqlite:lessons.db")) {
            connection.setAutoCommit(false);
            String sql = "INSERT INTO enrollments (learner, course) VALUES (?, ?)";

            try (PreparedStatement statement = connection.prepareStatement(sql)) {
                statement.setString(1, "Ada");
                statement.setString(2, "Java");
                statement.addBatch();

                statement.setString(1, "Lin");
                statement.setString(2, "SQL");
                statement.addBatch();

                int[] updated = statement.executeBatch();
                connection.commit();
                System.out.println("Rows inserted: " + updated.length);
            } catch (SQLException error) {
                connection.rollback();
                throw error;
            }
        }
    }
}`,
        output: "Rows inserted: 2",
        notes: [
          "Always roll back in the catch block and rethrow so the caller knows the transaction did not complete.",
          "Keep transactions short and avoid calling remote services while a transaction is open."
        ],
        exercise: {
          question: "Which Connection method makes all pending changes permanent?",
          codeSnippet: "connection.___();",
          correctAnswer: "commit",
          hint: "It is the opposite of rollback."
        }
      }
    ]
  })
];
