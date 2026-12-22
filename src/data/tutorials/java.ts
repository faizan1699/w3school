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
})
];
