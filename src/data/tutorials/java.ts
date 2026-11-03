import { Chapter } from "@/types/tutorial";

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
  }
];
