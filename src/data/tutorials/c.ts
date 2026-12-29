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
}),
  createChapter({
    id: "c-data-structures",
    title: "C Dynamic Data Structures",
    section: "C Tutorial",
    summary: "Implement growable arrays, linked lists, and queues in C while managing allocation and cleanup safely.",
    sections: [
      {
        heading: "Dynamic arrays with realloc",
        description: [
          "A fixed-size array cannot grow at runtime, so many C programs wrap a pointer, a length, and a capacity in a struct.",
          "When the array is full, allocate a larger block with realloc and update the capacity only after the allocation succeeds."
        ],
        code: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
  int *items;
  size_t length;
  size_t capacity;
} IntArray;

int push_back(IntArray *array, int value) {
  if (array->length == array->capacity) {
    size_t next_capacity = array->capacity == 0 ? 4 : array->capacity * 2;
    int *next = realloc(array->items, next_capacity * sizeof(int));
    if (next == NULL) {
      return 0;
    }
    array->items = next;
    array->capacity = next_capacity;
  }
  array->items[array->length++] = value;
  return 1;
}

int main(void) {
  IntArray numbers = {0};
  for (int value = 1; value <= 3; value++) {
    if (!push_back(&numbers, value)) {
      free(numbers.items);
      return 1;
    }
  }
  printf("length=%zu capacity=%zu\\n", numbers.length, numbers.capacity);
  free(numbers.items);
  return 0;
}`,
        output: "length=3 capacity=4",
        notes: [
          "Never assign realloc directly back to the original pointer; if it fails, the old block would be leaked.",
          "Use sizeof(*ptr) with the destination pointer type so the allocation stays correct if the type changes."
        ],
        exercise: {
          question: "Which standard function resizes an existing heap allocation?",
          codeSnippet: "int *next = ___(array->items, next_capacity * sizeof(int));",
          correctAnswer: "realloc",
          hint: "It reallocates a block while preserving its existing contents."
        }
      },
      {
        heading: "Singly linked lists",
        description: [
          "A linked list stores each value in a separately allocated node that points to the next node.",
          "Inserting at the head is O(1), while traversal follows the next pointer until it reaches NULL."
        ],
        code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
  int value;
  struct Node *next;
} Node;

Node *push_front(Node *head, int value) {
  Node *node = malloc(sizeof(Node));
  if (node == NULL) {
    return head;
  }
  node->value = value;
  node->next = head;
  return node;
}

void print_list(const Node *head) {
  for (const Node *current = head; current != NULL; current = current->next) {
    printf("%d ", current->value);
  }
  printf("\\n");
}

int main(void) {
  Node *head = NULL;
  head = push_front(head, 10);
  head = push_front(head, 20);
  head = push_front(head, 30);
  print_list(head);
  while (head != NULL) {
    Node *next = head->next;
    free(head);
    head = next;
  }
  return 0;
}`,
        output: "30 20 10 ",
        notes: [
          "Always save the next pointer before freeing a node; dereferencing a freed node is undefined behavior.",
          "Return the new head from insertion functions so callers can update their pointer when the list was empty."
        ],
        exercise: {
          question: "Which value marks the end of a singly linked list?",
          codeSnippet: "for (Node *current = head; current != ___; current = current->next)",
          correctAnswer: "NULL",
          hint: "It is the null pointer constant in C."
        }
      },
      {
        heading: "Linked queues and cleanup",
        description: [
          "A queue adds items at the back and removes them from the front. Keeping both head and tail pointers makes both operations O(1).",
          "When the last node is removed, reset the tail pointer to NULL so the queue does not reference freed memory."
        ],
        code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
  int value;
  struct Node *next;
} Node;

typedef struct {
  Node *head;
  Node *tail;
} Queue;

int enqueue(Queue *queue, int value) {
  Node *node = malloc(sizeof(Node));
  if (node == NULL) {
    return 0;
  }
  node->value = value;
  node->next = NULL;
  if (queue->tail == NULL) {
    queue->head = node;
  } else {
    queue->tail->next = node;
  }
  queue->tail = node;
  return 1;
}

int dequeue(Queue *queue, int *out) {
  if (queue->head == NULL) {
    return 0;
  }
  Node *node = queue->head;
  *out = node->value;
  queue->head = node->next;
  if (queue->head == NULL) {
    queue->tail = NULL;
  }
  free(node);
  return 1;
}

void free_queue(Queue *queue) {
  while (queue->head != NULL) {
    Node *next = queue->head->next;
    free(queue->head);
    queue->head = next;
  }
  queue->tail = NULL;
}`,
        output: "The queue removes items in first-in, first-out order and releases every node when freed.",
        notes: [
          "Check the return value of malloc and every enqueue or dequeue operation in production code.",
          "A cleanup function should leave the structure in a safe empty state so it can be reused or destroyed twice without crashing."
        ],
        exercise: {
          question: "Which queue pointer must be reset when the final node is removed?",
          codeSnippet: "if (queue->head == NULL) { queue->___ = NULL; }",
          correctAnswer: "tail",
          hint: "This pointer normally points to the last node."
        }
      }
    ]
  }),
  createChapter({
    id: "c-strings",
    title: "C Strings & String Functions",
    section: "C Tutorial",
    summary: "Work safely with null-terminated character arrays, bounded formatting, and standard string search and comparison functions.",
    sections: [
      {
        heading: "Null-terminated character arrays",
        description: [
          "C has no built-in string type; a string is a char array ending with the null character '\\0' so functions know where the text stops.",
          "A string literal initializes a readable array including the terminator, so strlen returns the visible character count while sizeof includes the extra byte.",
          "Never modify a string literal through a char pointer, and reserve space for the terminator whenever you build text into a buffer."
        ],
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[] = "Hello";

    printf("Value: %s\\n", greeting);
    printf("Length: %zu\\n", strlen(greeting));
    printf("Array size: %zu\\n", sizeof greeting);
    return 0;
}`,
        output: "Value: Hello\nLength: 5\nArray size: 6",
        notes: [
          "strlen scans until it finds '\\0', so an unterminated array causes undefined behavior.",
          "Declare read-only text parameters as const char * so callers know the function will not modify the characters."
        ],
        exercise: {
          question: "Which function returns the number of characters before the null terminator?",
          codeSnippet: "size_t length = ___(greeting);",
          correctAnswer: "strlen",
          hint: "Its name combines str with len."
        }
      },
      {
        heading: "Copying and concatenating safely",
        description: [
          "Unbounded strcpy and strcat can write past the end of a destination buffer; prefer snprintf when combining or formatting text.",
          "snprintf writes at most the buffer size minus one visible character, always adds a terminator on success, and returns the length that would have been needed.",
          "Check the return value against the buffer size to detect truncation, and use separate buffers when source and destination may overlap."
        ],
        code: `#include <stdio.h>

int main(void) {
    char name[32];
    char path[64];

    snprintf(name, sizeof name, "%s %s", "Ada", "Lovelace");
    int written = snprintf(path, sizeof path, "/users/%s/profile", name);

    if (written < 0 || (size_t)written >= sizeof path) {
        puts("Path was truncated");
        return 1;
    }

    puts(path);
    return 0;
}`,
        output: "/users/Ada Lovelace/profile",
        notes: [
          "The cast to size_t avoids signed/unsigned comparison warnings when checking truncation.",
          "Do not use strncpy as a drop-in replacement without manually adding a terminator when the source is too long."
        ],
        exercise: {
          question: "Which function formats text into a size-limited buffer?",
          codeSnippet: "___ (buffer, sizeof buffer, \"%s\", text);",
          correctAnswer: "snprintf",
          hint: "The n version of printf writes to a string with a bound."
        }
      },
      {
        heading: "Searching and comparing strings",
        description: [
          "strcmp compares two strings lexicographically and returns 0 when they are equal; check equality with == 0 rather than testing the result as a boolean.",
          "strstr finds the first occurrence of a substring and returns a pointer into the original string or NULL when no match exists.",
          "Pointer subtraction gives the matching offset, while strrchr finds the last occurrence of a character and is handy for extracting a filename from a path."
        ],
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    const char *title = "Learn C Strings";
    const char *found = strstr(title, "C ");

    if (found != NULL) {
        printf("Match at index %td\\n", found - title);
    }

    if (strcmp(title, "Learn C Strings") == 0) {
        puts("Titles match");
    }

    const char *slash = strrchr("/tutorials/c/strings", '/');
    if (slash != NULL) {
        puts(slash + 1);
    }
    return 0;
}`,
        output: "Match at index 6\nTitles match\nstrings",
        notes: [
          "strncmp limits comparison to a fixed number of characters, which is useful for prefixes.",
          "Functions such as strtok modify their input buffer; never pass a string literal to them."
        ],
        exercise: {
          question: "Which function returns a pointer to the first occurrence of a substring?",
          codeSnippet: "const char *found = ___ (title, \"C \");",
          correctAnswer: "strstr",
          hint: "Its name combines str with str."
        }
      }
    ]
  }),
  createChapter({
    id: "c-posix-threads",
    title: "C POSIX Threads & Concurrency",
    section: "C Tutorial",
    summary: "Create and join POSIX threads, protect shared state with mutexes, and coordinate workers with condition variables.",
    sections: [
      {
        heading: "Creating and joining POSIX threads",
        description: [
          "POSIX threads, or pthreads, let one process run multiple flows of execution that share memory. Declare a pthread_t, start it with pthread_create, and wait for it with pthread_join.",
          "Compile with -pthread on GCC or Clang so headers, linking, and thread-safe macros are configured correctly. The start routine receives a void pointer argument and returns a void pointer result."
        ],
        code: `#include <pthread.h>
#include <stdio.h>

void *print_lesson(void *arg) {
    const char *title = (const char *)arg;
    puts(title);
    return NULL;
}

int main(void) {
    pthread_t worker;

    if (pthread_create(&worker, NULL, print_lesson, "POSIX threads") != 0) {
        fputs("Could not create worker thread", stderr);
        fputc('\\n', stderr);
        return 1;
    }

    pthread_join(worker, NULL);
    puts("Main thread joined worker");
    return 0;
}`,
        output: "POSIX threads\nMain thread joined worker",
        notes: [
          "Always check pthread function return codes; they report errors directly instead of setting errno.",
          "The void pointer argument must stay valid until the thread reads it. For local variables, join the thread before the variable leaves scope."
        ],
        exercise: {
          question: "Which function waits for a thread to finish before continuing?",
          codeSnippet: "___(worker, NULL);",
          correctAnswer: "pthread_join",
          hint: "It is the function that joins a thread back to its caller."
        }
      },
      {
        heading: "Protecting shared data with mutexes",
        description: [
          "Threads share the process address space, so updates such as counter++ can race and lose increments. A pthread_mutex_t serializes access: lock before reading or writing shared state and unlock on every exit path.",
          "Prefer PTHREAD_MUTEX_INITIALIZER for statically allocated mutexes, or pthread_mutex_init and pthread_mutex_destroy when a mutex is created dynamically."
        ],
        code: `#include <pthread.h>
#include <stdio.h>

#define THREADS 4
#define ITERATIONS 10000

static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static long counter = 0;

void *increment(void *arg) {
    (void)arg;
    for (int i = 0; i < ITERATIONS; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t workers[THREADS];

    for (int i = 0; i < THREADS; i++) {
        pthread_create(&workers[i], NULL, increment, NULL);
    }
    for (int i = 0; i < THREADS; i++) {
        pthread_join(workers[i], NULL);
    }

    printf("counter = %ld", counter);
    putchar('\\n');
    pthread_mutex_destroy(&lock);
    return 0;
}`,
        output: "counter = 40000",
        notes: [
          "Locking every tiny increment is correct but can be slow; lock around a small batch when exact intermediate visibility is not required.",
          "Avoid holding a mutex while calling blocking I/O or acquiring another lock, which reduces parallelism and can risk deadlocks."
        ],
        exercise: {
          question: "Which mutex call releases the lock after updating shared state?",
          codeSnippet: "pthread_mutex___( &lock );",
          correctAnswer: "unlock",
          hint: "It is the opposite of lock."
        }
      },
      {
        heading: "Condition variables and waiting",
        description: [
          "A condition variable lets a thread wait until another thread changes shared state. Always pair pthread_cond_wait with a mutex and re-check the condition in a while loop to handle spurious wakeups.",
          "The signaling thread updates the shared data while holding the mutex, calls pthread_cond_signal or pthread_cond_broadcast, and then unlocks. pthread_cond_wait atomically releases the mutex while waiting and reacquires it before returning."
        ],
        code: `#include <pthread.h>
#include <stdio.h>

static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t ready = PTHREAD_COND_INITIALIZER;
static int payload = 0;
static int has_payload = 0;

void *worker(void *arg) {
    (void)arg;
    pthread_mutex_lock(&lock);
    while (!has_payload) {
        pthread_cond_wait(&ready, &lock);
    }
    int value = payload;
    pthread_mutex_unlock(&lock);
    printf("worker received: %d", value);
    putchar('\\n');
    return NULL;
}

int main(void) {
    pthread_t thread;
    if (pthread_create(&thread, NULL, worker, NULL) != 0) {
        fputs("Could not create worker thread", stderr);
        fputc('\\n', stderr);
        return 1;
    }

    pthread_mutex_lock(&lock);
    payload = 42;
    has_payload = 1;
    pthread_cond_signal(&ready);
    pthread_mutex_unlock(&lock);

    pthread_join(thread, NULL);
    pthread_mutex_destroy(&lock);
    pthread_cond_destroy(&ready);
    return 0;
}`,
        output: "worker received: 42",
        notes: [
          "Use pthread_cond_broadcast instead of pthread_cond_signal when multiple waiters should wake, such as when a shared queue closes.",
          "Initialize condition variables with PTHREAD_COND_INITIALIZER or pthread_cond_init, and destroy them only after all waiting threads have finished."
        ],
        exercise: {
          question: "Which pthread function atomically releases a mutex while waiting on a condition variable?",
          codeSnippet: "pthread_cond___( &ready, &lock );",
          correctAnswer: "wait",
          hint: "The thread pauses until it is signaled."
        }
      }
    ]
  })
];
