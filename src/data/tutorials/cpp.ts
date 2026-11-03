import { Chapter } from "@/types/tutorial";

export const CPP_CHAPTERS: Chapter[] = [
  {
    id: "cpp-intro",
    slug: "cpp-intro",
    title: "C++ Introduction & Syntax",
    section: "C++ Tutorial",
    summary: "C++ is a high-performance, cross-platform language created by Bjarne Stroustrup as an extension to C.",
    content: [
      {
        heading: "What is C++?",
        description: [
          "C++ is one of the world's most widely used programming languages, dominating game engines, operating systems, and high-frequency trading.",
          "C++ gives programmers a high level of control over system resources and memory."
        ],
        example: {
          title: "First C++ Program",
          code: `#include <iostream>\n\nint main() {\n    std::cout << "Hello World from C++!" << std::endl;\n    return 0;\n}`,
          output: "Hello World from C++!"
        },
        exercise: {
          question: "Which stream object is used along with the insertion operator (<<) to output text in C++?",
          codeSnippet: "#include <iostream>\nusing namespace std;\n\nint main() {\n    ___ << \"Hello World\";\n    return 0;\n}",
          correctAnswer: "cout",
          hint: "Console output"
        }
      }
    ]
  },
  {
    id: "cpp-pointers",
    slug: "cpp-pointers",
    title: "C++ Pointers & Memory",
    section: "C++ Tutorial",
    summary: "A pointer is a variable that stores the memory address of another variable as its value.",
    content: [
      {
        heading: "Creating and Dereferencing Pointers",
        description: [
          "A pointer variable points to a data type (like int or string) of the same type, and is created with the * operator.",
          "The address of the variable you're working with is assigned to the pointer using the & operator."
        ],
        example: {
          title: "Pointer and Address Operator",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string food = "Pizza";\n    string* ptr = &food;\n\n    cout << "Value: " << food << endl;\n    cout << "Address: " << ptr << endl;\n    cout << "Dereferenced: " << *ptr << endl;\n    return 0;\n}`,
          output: "Value: Pizza\nAddress: 0x7ffeefbff5c8\nDereferenced: Pizza"
        },
        exercise: {
          question: "Which operator is used to get the memory address of a variable?",
          codeSnippet: "int myNum = 15;\nint* ptr = ___myNum;",
          correctAnswer: "&",
          hint: "The ampersand symbol."
        }
      }
    ]
  },
  {
    id: "cpp-classes",
    slug: "cpp-classes",
    title: "C++ Classes and OOP",
    section: "C++ Tutorial",
    summary: "C++ is an object-oriented programming language. Everything in C++ is associated with classes and objects, along with its attributes and methods.",
    content: [
      {
        heading: "Creating a Class & Access Specifiers",
        description: [
          "To create a class, use the class keyword.",
          "Use public, private, or protected access specifiers to control attribute and method visibility.",
          "A constructor in C++ is a special method that is automatically called when an object of a class is created."
        ],
        example: {
          title: "Car Class with Constructor",
          code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Car {\n  public:\n    string brand;\n    int year;\n    Car(string b, int y) {\n        brand = b;\n        year = y;\n    }\n};\n\nint main() {\n    Car carObj("BMW", 2024);\n    cout << carObj.brand << " " << carObj.year << endl;\n    return 0;\n}`,
          output: "BMW 2024"
        },
        exercise: {
          question: "Create an object of Car named myCar.",
          codeSnippet: "Car ___(\"Toyota\", 2020);",
          correctAnswer: "myCar",
          hint: "Name the object variable."
        }
      }
    ]
  }
];
