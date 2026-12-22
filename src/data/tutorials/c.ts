import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const C_CHAPTERS: Chapter[] = [
  {
    id: "c-intro",
    slug: "c-intro",
    title: "C Introduction",
    section: "C Tutorial",
    summary: "Write your first C program and learn how to declare variables with explicit types.",
    content: [
      {
        heading: "Your first C program",
        description: [
          "C is a compiled, general-purpose language widely used in operating systems, embedded software, and performance-sensitive applications.",
          "The stdio.h header provides standard input and output functions such as printf. Execution begins in main.",
        ],
        example: {
          title: "Hello, C",
          code: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, C!\\n");\n    return 0;\n}`,
          output: "Hello, C!",
        },
        exercise: {
          question: "Which function is the entry point of a C program?",
          codeSnippet: "int ___(void) { return 0; }",
          correctAnswer: "main",
          hint: "It is declared in the sample program.",
        },
      },
      {
        heading: "Variables and types",
        description: [
          "C variables must be declared with a type. Common types include int for whole numbers, double for decimal values, and char for a character.",
          "Use a format specifier that matches the value when printing with printf; %d prints an int and %f prints a floating-point value.",
        ],
        example: {
          title: "Print an integer",
          code: `#include <stdio.h>\n\nint main(void) {\n    int lessons = 3;\n    printf("%d\\n", lessons);\n    return 0;\n}`,
          output: "3",
        },
        exercise: {
          question: "Which C type is commonly used to store a whole number?",
          codeSnippet: "___ count = 5;",
          correctAnswer: "int",
          hint: "It is short for integer.",
        },
      },
    ],
  },
  {
    id: "c-control-flow",
    slug: "c-control-flow",
    title: "C Conditions and Loops",
    section: "C Tutorial",
    summary: "Use if statements and for loops to make decisions and repeat operations in C.",
    content: [
      {
        heading: "If and else",
        description: [
          "An if statement runs a block when its expression is nonzero. Use else to specify what should happen when the condition is false.",
          "Braces group statements into a block and are recommended even when a branch contains only one statement.",
        ],
        example: {
          title: "Check a score",
          code: `#include <stdio.h>\n\nint main(void) {\n    int score = 82;\n    if (score >= 60) {\n        printf("Pass\\n");\n    } else {\n        printf("Try again\\n");\n    }\n    return 0;\n}`,
          output: "Pass",
        },
        exercise: {
          question: "Which keyword introduces the alternative branch of an if statement?",
          codeSnippet: "if (ready) { } ___ { }",
          correctAnswer: "else",
          hint: "It means 'otherwise'.",
        },
      },
      {
        heading: "For loops",
        description: [
          "A for loop has an initialization, a condition, and an update expression. The loop continues while its condition is true.",
          "Use ++ to increase an integer by one on each iteration.",
        ],
        example: {
          title: "Count from one to three",
          code: `#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 3; i++) {\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword begins a C loop with initialization, condition, and update?",
          codeSnippet: "___ (int i = 0; i < 3; i++) { }",
          correctAnswer: "for",
          hint: "It introduces a counted loop.",
        },
      },
    ],
  },
  {
    id: "c-functions-arrays",
    slug: "c-functions-arrays",
    title: "C Functions and Arrays",
    section: "C Tutorial",
    summary: "Break C programs into reusable functions and store related values in arrays.",
    content: [
      {
        heading: "Functions",
        description: [
          "A function groups reusable work. Its declaration specifies a return type, name, and any typed parameters.",
          "Return a value with return when the function's return type is not void.",
        ],
        example: {
          title: "A function that doubles a number",
          code: `#include <stdio.h>\n\nint double_number(int value) {\n    return value * 2;\n}\n\nint main(void) {\n    printf("%d\\n", double_number(4));\n    return 0;\n}`,
          output: "8",
        },
        exercise: {
          question: "Which keyword sends a value back from a C function?",
          codeSnippet: "___ value * 2;",
          correctAnswer: "return",
          hint: "It also ends the function call.",
        },
      },
      {
        heading: "Arrays",
        description: [
          "An array stores a fixed number of elements of the same type. Its first element has index 0.",
          "Keep track of an array's length separately; accessing an index outside its bounds causes undefined behavior.",
        ],
        example: {
          title: "Read an array item",
          code: `#include <stdio.h>\n\nint main(void) {\n    int scores[] = {7, 9, 5};\n    printf("%d\\n", scores[1]);\n    return 0;\n}`,
          output: "9",
        },
        exercise: {
          question: "What is the index of the first element in a C array?",
          codeSnippet: "int first = values[___];",
          correctAnswer: "0",
          hint: "C arrays use zero-based indexing.",
        },
      },
    ],
  },
  createChapter({
    id: "c-memory-management",
    title: "C Dynamic Memory Management",
    section: "C Tutorial",
    summary: "Allocate heap memory with malloc and calloc, check allocation results, and release memory with free to avoid leaks.",
    sections: [
      {
        heading: "Allocating and freeing heap memory",
        description: [
          "The standard library functions malloc and calloc reserve memory at runtime from the heap.",
          "Always check whether the returned pointer is NULL before using the memory.",
          "Every successful allocation must have a matching free call to avoid memory leaks."
        ],
        code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *scores = malloc(3 * sizeof(int));\n    if (scores == NULL) {\n        return 1;\n    }\n    scores[0] = 90;\n    scores[1] = 85;\n    scores[2] = 92;\n    printf("%d\\n", scores[1]);\n    free(scores);\n    scores = NULL;\n    return 0;\n}`,
        output: "85",
        notes: [
          "calloc initializes allocated bytes to zero, while malloc leaves them uninitialized.",
          "Setting a pointer to NULL after free helps prevent accidental use-after-free bugs."
        ],
        exercise: {
          question: "Which function releases memory allocated with malloc?",
          codeSnippet: "int *values = malloc(10 * sizeof(int));\n___ (values);",
          correctAnswer: "free",
          hint: "It returns the memory to the heap."
        }
      }
    ]
  }),
  createChapter({
  "id": "c-file-io",
  "title": "C File I/O & Error Handling",
  "section": "C Tutorial",
  "summary": "Open, read, write, and close files safely while checking return values for errors.",
  "sections": [
    {
      "heading": "Reading and writing text files",
      "description": [
        "fopen opens a file in a mode such as \"r\" for reading, \"w\" for writing, or \"a\" for appending.",
        "Check whether fopen returns NULL before calling fprintf, fgets, or fclose.",
        "Always close every opened stream with fclose so buffered data is flushed and resources are released."
      ],
      "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (file == NULL) {\n        perror(\"fopen\");\n        return 1;\n    }\n    fprintf(file, \"Hello, C!\\n\");\n    fclose(file);\n\n    char buffer[64];\n    file = fopen(\"notes.txt\", \"r\");\n    if (file != NULL && fgets(buffer, sizeof buffer, file) != NULL) {\n        printf(\"%s\", buffer);\n    }\n    if (file != NULL) fclose(file);\n    return 0;\n}",
      "output": "Hello, C!",
      "notes": [
        "Use \"rb\" and \"wb\" for binary files and check fread or fwrite return counts.",
        "Remove sensitive temporary files and validate user-supplied paths before opening them."
      ],
      "exercise": {
        "question": "Which standard C function opens a file and returns a FILE pointer?",
        "codeSnippet": "FILE *file = ___(\\\"notes.txt\\\", \\\"r\\\");",
        "correctAnswer": "fopen",
        "hint": "The name combines f for file with open."
      }
    }
  ]
}),
  createChapter({
  "id": "c-preprocessor",
  "title": "C Preprocessor & Header Files",
  "section": "C Tutorial",
  "summary": "Organize C programs with macros, include guards, and shared header declarations.",
  "sections": [
    {
      "heading": "Sharing declarations across source files",
      "description": [
        "Header files declare functions, types, and constants that several .c files can include without duplicating code.",
        "Include guards such as #ifndef, #define, and #endif stop the same header from being expanded twice in one translation unit.",
        "Use #include with angle brackets for system headers and quotes for headers that live in your project."
      ],
      "code": "// math_utils.h\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\n\nint square(int value);\n\n#endif\n\n// main.c\n#include <stdio.h>\n#include \"math_utils.h\"\n\nint main(void) {\n    printf(\"%d\\n\", square(6));\n    return 0;\n}",
      "output": "36",
      "notes": [
        "Declarations go in headers and definitions go in .c files; compile every implementation file together.",
        "Prefer inline functions or constants to complex function-like macros so the compiler can type-check arguments."
      ],
      "exercise": {
        "question": "Which preprocessor directive expands another file into the current source file?",
        "codeSnippet": "#___ \"math_utils.h\"",
        "correctAnswer": "#include",
        "hint": "It starts with a hash and brings in a header."
      }
    }
  ]
}),
  createChapter({
  "id": "c-bit-manipulation",
  "title": "C Bit Manipulation & Flags",
  "section": "C Tutorial",
  "summary": "Pack permissions and feature switches into integer bit masks with C bitwise operators.",
  "sections": [
    {
      "heading": "Setting, clearing, and testing bits",
      "description": [
        "A bit mask gives each flag one bit, usually created by shifting 1 left by the flag index.",
        "Bitwise OR sets flags, AND with a complement clears a flag, and XOR toggles one without disturbing the others.",
        "Use unsigned integer types for masks so shifts and complements have predictable behavior."
      ],
      "code": "#include <stdio.h>\n\nenum Permission {\n    READ = 1 << 0,\n    WRITE = 1 << 1,\n    EXECUTE = 1 << 2\n};\n\nint main(void) {\n    unsigned int permissions = READ | WRITE;\n    permissions |= EXECUTE;\n    permissions &= ~WRITE;\n\n    printf(\"Read: %d\\n\", (permissions & READ) != 0);\n    printf(\"Write: %d\\n\", (permissions & WRITE) != 0);\n    printf(\"Execute: %d\\n\", (permissions & EXECUTE) != 0);\n    return 0;\n}",
      "output": "Read: 1\nWrite: 0\nExecute: 1",
      "notes": [
        "Store masks in unsigned types and document the meaning of every bit.",
        "Prefer named enum constants or macros over raw hexadecimal values so call sites stay readable."
      ],
      "exercise": {
        "question": "Which bitwise operator sets bits from two masks?",
        "codeSnippet": "unsigned int mask = READ ___ WRITE;",
        "correctAnswer": "|",
        "hint": "It is bitwise OR."
      }
    }
  ]
})
];
