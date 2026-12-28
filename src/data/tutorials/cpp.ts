import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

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
  },
  createChapter({
    id: "cpp-file-io",
    title: "C++ File I/O & Resource Safety",
    section: "C++ Tutorial",
    summary:
      "Read and write text files with fstream, validate stream state, and use RAII and smart pointers to manage resources safely.",
    sections: [
      {
        heading: "Reading and Writing Text Files",
        description: [
          "Include fstream and use ofstream to write files or ifstream to read them.",
          "Always check whether a file opened successfully before using the stream.",
          "Streams close automatically when they leave scope, but you can call close() when you need to release the file early."
        ],
        code: `#include <fstream>\n#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    ofstream output("notes.txt");\n    output << "Learn C++ file I/O" << endl;\n    output.close();\n\n    ifstream input("notes.txt");\n    string line;\n    while (getline(input, line)) {\n        cout << line << endl;\n    }\n    return 0;\n}`,
        output: "Learn C++ file I/O",
        notes: [
          "Use std::ios::app when opening an output stream to append instead of overwrite.",
          "Check input.fail() or the stream in a boolean condition to detect read errors."
        ],
        exercise: {
          question: "Which class writes text to a file?",
          codeSnippet: "#include <fstream>\n___ file(\"notes.txt\");\nfile << \"Hello\";",
          correctAnswer: "ofstream",
          hint: "The output file stream class."
        }
      },
      {
        heading: "RAII and Smart Pointers",
        description: [
          "RAII ties resource lifetime to object lifetime: acquire in a constructor and release in a destructor.",
          "std::unique_ptr owns a single object and frees it automatically when the pointer goes out of scope.",
          "Prefer smart pointers and standard containers over manual new and delete."
        ],
        code: `#include <iostream>\n#include <memory>\nusing namespace std;\n\nint main() {\n    auto message = make_unique<string>("RAII keeps resources safe");\n    cout << *message << endl;\n    return 0;\n}`,
        output: "RAII keeps resources safe",
        notes: [
          "Move a unique_ptr when transferring ownership; copying it is intentionally disabled.",
          "std::shared_ptr is useful for shared ownership, but avoid it when one clear owner is possible."
        ]
      }
    ]
  }),
  createChapter({
    id: "cpp-stl",
    title: "C++ STL Containers & Algorithms",
    section: "C++ Tutorial",
    summary: "Store and process data with standard containers and algorithms from the C++ standard library.",
    sections: [
      {
        heading: "Working with vectors and algorithms",
        description: [
          "std::vector is a resizable array with fast indexed access and automatic memory management.",
          "The algorithm header provides sort, find, count_if, and transform so you can avoid hand-written loops.",
          "Use range-based for loops and references to avoid unnecessary copies of container elements."
        ],
        code: `#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> scores = {72, 95, 81};\n    std::sort(scores.begin(), scores.end());\n    for (int score : scores) {\n        std::cout << score << " ";\n    }\n    return 0;\n}`,
        output: "72 81 95 ",
        notes: [
          "Use std::map or std::unordered_map when you need key-value lookup.",
          "Prefer std::vector by default; switch containers only when your access pattern needs it."
        ],
        exercise: {
          question: "Which header declares the std::vector container?",
          codeSnippet: "#include <___>\nstd::vector<int> values;",
          correctAnswer: "vector",
          hint: "The header name matches the container name."
        }
      }
    ]
  }),
  createChapter({
  "id": "cpp-smart-pointers",
  "title": "C++ Smart Pointers & Ownership",
  "section": "C++ Tutorial",
  "summary": "Manage heap objects automatically with unique_ptr, shared_ptr, and make_unique.",
  "sections": [
    {
      "heading": "Automatic lifetime management",
      "description": [
        "std::unique_ptr owns one object exclusively and deletes it automatically when the pointer goes out of scope.",
        "std::shared_ptr shares ownership between several pointers and destroys the object when the last owner is released.",
        "Create smart pointers with std::make_unique and std::make_shared so allocation and construction happen safely together."
      ],
      "code": "#include <iostream>\n#include <memory>\n#include <string>\n\nint main() {\n    auto lesson = std::make_unique<std::string>(\"Smart pointers\");\n    std::cout << *lesson << \"\\n\";\n\n    auto shared = std::make_shared<int>(42);\n    auto copy = shared;\n    std::cout << \"owners: \" << shared.use_count() << \"\\n\";\n    return 0;\n}",
      "output": "Smart pointers\nowners: 2",
      "notes": [
        "A unique_ptr can be moved with std::move but cannot be copied, which makes ownership clear.",
        "Use std::weak_ptr for non-owning references that observe a shared_ptr without keeping it alive."
      ],
      "exercise": {
        "question": "Which smart pointer allows multiple owners and tracks a reference count?",
        "codeSnippet": "auto item = std::make___<Lesson>(data);",
        "correctAnswer": "shared",
        "hint": "Its name starts with shared."
      }
    }
  ]
}),
  createChapter({
  "id": "cpp-templates",
  "title": "C++ Templates & Generic Programming",
  "section": "C++ Tutorial",
  "summary": "Write reusable C++ algorithms with function templates, type parameters, and compile-time checks.",
  "sections": [
    {
      "heading": "One algorithm for many types",
      "description": [
        "A function template declares a type parameter such as T and lets the compiler generate a concrete function for each used type.",
        "Templates are checked at compile time, so operations inside the body must be valid for every instantiated type.",
        "C++20 concepts can constrain a template so errors are clearer and unsupported types are rejected earlier."
      ],
      "code": "#include <iostream>\n#include <vector>\n\ntemplate <typename T>\nT largest(const std::vector<T>& values) {\n    T best = values.at(0);\n    for (const T& value : values) {\n        if (value > best) {\n            best = value;\n        }\n    }\n    return best;\n}\n\nint main() {\n    std::vector<int> scores{72, 91, 84};\n    std::vector<double> times{8.5, 7.2, 9.1};\n    std::cout << largest(scores) << \"\\n\";\n    std::cout << largest(times) << \"\\n\";\n    return 0;\n}",
      "output": "91\n9.1",
      "notes": [
        "Keep template definitions in headers when other translation units need to instantiate them.",
        "Prefer standard algorithms and ranges when they express the operation; custom templates are best for reusable primitives."
      ],
      "exercise": {
        "question": "Which keyword introduces a template type parameter in C++?",
        "codeSnippet": "template <___ T>\nT identity(T value) { return value; }",
        "correctAnswer": "typename",
        "hint": "It names a generic type parameter."
      }
    }
  ]
}),
  createChapter(  {
    "id": "cpp-concurrency",
    "title": "C++ Concurrency & Threads",
    "section": "C++ Tutorial",
    "summary": "Run work in parallel with std::thread, protect shared state with mutexes, and coordinate tasks with futures.",
    "sections": [
      {
        "heading": "Starting threads and protecting shared data",
        "description": [
          "std::thread owns an executable thread; call join() to wait for it to finish before its destructor runs, or detach() only when the thread outlives the object safely.",
          "Multiple threads writing the same variable is a data race; guard shared state with std::mutex and std::lock_guard or std::unique_lock.",
          "Pass values by copy into thread lambdas unless the target explicitly manages lifetime, because references can dangle when main exits."
        ],
        "code": "#include <iostream>\n#include <mutex>\n#include <thread>\n#include <vector>\n\nint main() {\n    constexpr int workers = 4;\n    constexpr int jobs = 1000;\n    long long total = 0;\n    std::mutex totalMutex;\n    std::vector<std::thread> threads;\n\n    for (int w = 0; w < workers; ++w) {\n        threads.emplace_back([&, w] {\n            long long local = 0;\n            for (int i = w; i < jobs; i += workers) {\n                local += i;\n            }\n            std::lock_guard<std::mutex> lock(totalMutex);\n            total += local;\n        });\n    }\n\n    for (auto& thread : threads) {\n        thread.join();\n    }\n\n    std::cout << total << '\\n';\n}",
        "output": "499500",
        "notes": [
          "Accumulate into a thread-local variable and lock only for the final merge to reduce contention.",
          "Prefer lock_guard when a scope needs a simple lock; unique_lock is for deferred locking, manual unlock, or condition variables."
        ],
        "exercise": {
          "question": "Which C++ function waits for a std::thread to finish before continuing?",
          "codeSnippet": "worker.___();",
          "correctAnswer": "join",
          "hint": "It is the opposite of detach."
        }
      },
      {
        "heading": "Futures, promises, and async tasks",
        "description": [
          "std::async runs a callable asynchronously and returns a std::future whose get() waits for the result or rethrows its exception.",
          "Use std::promise when a thread must deliver a value later, and std::packaged_task to wrap a callable with an associated future.",
          "Always call get() or wait() on futures before their destructors run; a std::async future blocks in its destructor until the task finishes."
        ],
        "code": "#include <future>\n#include <iostream>\n#include <vector>\n\nint square(int value) {\n    return value * value;\n}\n\nint main() {\n    std::vector<std::future<int>> tasks;\n    for (int value = 1; value <= 4; ++value) {\n        tasks.push_back(std::async(std::launch::async, square, value));\n    }\n\n    int total = 0;\n    for (auto& task : tasks) {\n        total += task.get();\n    }\n    std::cout << total << '\\n';\n}",
        "output": "30",
        "notes": [
          "Specify std::launch::async or std::launch::deferred when you need deterministic behavior; the default policy lets the implementation choose.",
          "Exceptions thrown inside an async task are stored in the future and rethrown by get()."
        ],
        "exercise": {
          "question": "Which future method blocks until the task completes and returns its result or rethrows its exception?",
          "codeSnippet": "int value = task.___();",
          "correctAnswer": "get",
          "hint": "It retrieves the stored result."
        }
      }
    ]
  }),
  createChapter({
    id: "cpp-cmake",
    title: "C++ Builds with CMake",
    section: "C++ Tutorial",
    summary: "Organize C++ projects with modern CMake targets, reusable libraries, and automated tests.",
    sections: [
      {
        heading: "A minimal CMake project",
        description: [
          "CMake describes build targets in a platform-neutral CMakeLists.txt and generates project files for compilers and IDEs.",
          "Start with the minimum CMake version, define a project, and attach source files to an executable target."
        ],
        code: `cmake_minimum_required(VERSION 3.20)
project(greeter VERSION 1.0 LANGUAGES CXX)

add_executable(greeter src/main.cpp)
target_compile_features(greeter PRIVATE cxx_std_20)`,
        output: "Running cmake -S . -B build and cmake --build build creates the greeter executable for the active toolchain.",
        notes: [
          "Use an out-of-source build directory such as build so generated files stay separate from source files.",
          "Requiring a compiler feature with target_compile_features is clearer than adding global compiler flags."
        ],
        exercise: {
          question: "Which CMake command declares an executable target from source files?",
          codeSnippet: "___(greeter src/main.cpp)",
          correctAnswer: "add_executable",
          hint: "The name combines add and executable."
        }
      },
      {
        heading: "Libraries and include directories",
        description: [
          "Put reusable code in a library target and describe its public requirements with target-based commands.",
          "Targets that link the library inherit public include directories and compile features automatically."
        ],
        code: `add_library(greeting_lib STATIC src/greeting.cpp)
target_include_directories(greeting_lib PUBLIC include)
target_compile_features(greeting_lib PUBLIC cxx_std_20)

add_executable(greeter src/main.cpp)
target_link_libraries(greeter PRIVATE greeting_lib)`,
        output: "The greeter executable can include headers from include/ and link against greeting_lib without repeating compiler settings.",
        notes: [
          "Prefer PUBLIC and PRIVATE keywords so dependencies are explicit and do not leak unnecessarily.",
          "Do not hard-code compiler flags such as -I or -l; target_* commands work across generators and platforms."
        ],
        exercise: {
          question: "Which command connects an executable target to a library target?",
          codeSnippet: "___(greeter PRIVATE greeting_lib)",
          correctAnswer: "target_link_libraries",
          hint: "It controls both libraries and link options for a target."
        }
      },
      {
        heading: "Tests and build configurations",
        description: [
          "CMake can register test executables with CTest so the same commands run locally and in continuous integration.",
          "Use CMAKE_BUILD_TYPE for single-config generators such as Makefiles or Ninja, and pass --config for multi-config generators such as Visual Studio."
        ],
        code: `include(CTest)

add_executable(price_tests tests/price_tests.cpp)
target_link_libraries(price_tests PRIVATE greeting_lib)

if(BUILD_TESTING)
  add_test(NAME price_tests COMMAND price_tests)
endif()`,
        output: "Running ctest --test-dir build --output-on-failure executes the registered test target and reports failures clearly.",
        notes: [
          "Build tests as normal targets so compile errors and warnings are caught by the regular build.",
          "Keep test registration close to the test target to make the build file easier to read."
        ],
        exercise: {
          question: "Which CTest command registers a test executable?",
          codeSnippet: "___(NAME price_tests COMMAND price_tests)",
          correctAnswer: "add_test",
          hint: "It is the test counterpart to add_executable."
        }
      }
    ]
  }),
  createChapter({
    id: "cpp-exceptions",
    title: "C++ Exception Handling & RAII",
    section: "C++ Tutorial",
    summary: "Report errors with exceptions, unwind the stack safely through RAII, and write move operations that support exception safety.",
    sections: [
      {
        heading: "Throwing and catching exceptions",
        description: [
          "Use throw with a standard exception type such as std::invalid_argument or std::runtime_error to signal that a function cannot complete normally.",
          "Catch exceptions by const reference, most specific types first, and use catch (...) only as a final boundary that logs or rethrows unknown errors.",
          "std::exception::what() returns a short diagnostic message that callers can display or include in a higher-level error."
        ],
        code: `#include <iostream>
#include <stdexcept>

double divide(double a, double b) {
    if (b == 0) {
        throw std::invalid_argument("division by zero");
    }
    return a / b;
}

int main() {
    try {
        std::cout << divide(10, 0) << '\\n';
    } catch (const std::invalid_argument& error) {
        std::cerr << "Error: " << error.what() << '\\n';
    }
}`,
        output: "Error: division by zero",
        notes: [
          "Throwing by value and catching by const reference avoids slicing derived exception objects.",
          "Exceptions are for exceptional failures; use return values or std::optional for expected outcomes that callers handle locally."
        ],
        exercise: {
          question: "Which standard exception type represents an invalid function argument?",
          codeSnippet: "throw std::___(\"division by zero\");",
          correctAnswer: "invalid_argument",
          hint: "Its name combines invalid with argument."
        }
      },
      {
        heading: "Stack unwinding and RAII",
        description: [
          "When an exception leaves a scope, C++ destroys every fully constructed local object in reverse order before searching for a matching catch block.",
          "RAII ties resource ownership to object lifetime: constructors acquire files, locks, or memory, and destructors release them automatically.",
          "Standard types such as std::ofstream and std::unique_ptr already follow RAII, so prefer them over manual acquire and release calls."
        ],
        code: `#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

void writeReport(const std::string& path) {
    std::ofstream output(path);
    if (!output) {
        throw std::runtime_error("cannot open report");
    }
    output << "Lesson progress\\n";
    // output closes automatically on return or stack unwinding
}

int main() {
    try {
        writeReport("/missing/folder/report.txt");
    } catch (const std::exception& error) {
        std::cerr << "Failed: " << error.what() << '\\n';
    }
}`,
        output: "Failed: cannot open report",
        notes: [
          "A destructor must not throw; a second exception during unwinding terminates the program.",
          "Acquire resources in constructors and release them in destructors so early returns and exceptions follow the same cleanup path."
        ],
        exercise: {
          question: "Which smart pointer owns a single resource and frees it automatically?",
          codeSnippet: "std::___<File> file(new File(path));",
          correctAnswer: "unique_ptr",
          hint: "Its name emphasizes exclusive ownership."
        }
      },
      {
        heading: "Exception safety and noexcept",
        description: [
          "The basic exception safety guarantee leaves objects valid after a failure, while the strong guarantee leaves them unchanged; copy-and-swap is a common way to implement the strong guarantee.",
          "Mark move constructors and move assignment operators noexcept when they cannot throw so containers such as std::vector can move elements during reallocation.",
          "Use std::exchange or carefully ordered assignments in move operations so the source object remains in a valid, destructible state."
        ],
        code: `#include <cstddef>
#include <iostream>
#include <utility>
#include <vector>

class Buffer {
public:
    explicit Buffer(std::size_t size)
        : data_(new int[size]), size_(size) {}

    Buffer(const Buffer&) = delete;
    Buffer& operator=(const Buffer&) = delete;

    Buffer(Buffer&& other) noexcept
        : data_(std::exchange(other.data_, nullptr)),
          size_(std::exchange(other.size_, 0)) {}

    Buffer& operator=(Buffer&& other) noexcept {
        if (this != &other) {
            delete[] data_;
            data_ = std::exchange(other.data_, nullptr);
            size_ = std::exchange(other.size_, 0);
        }
        return *this;
    }

    ~Buffer() { delete[] data_; }

private:
    int* data_;
    std::size_t size_;
};

int main() {
    std::vector<Buffer> buffers;
    buffers.reserve(4);
    buffers.emplace_back(16);
    buffers.emplace_back(32);
    std::cout << "Buffers stored: " << buffers.size() << '\\n';
}`,
        output: "Buffers stored: 2",
        notes: [
          "If a move constructor is not noexcept, a vector may copy instead of move when it grows, which is slower or impossible for move-only types.",
          "Follow the Rule of Five when a class owns a resource: define or delete the destructor, copy operations, and move operations together."
        ],
        exercise: {
          question: "Which specifier promises that a function will not let exceptions escape?",
          codeSnippet: "Buffer(Buffer&& other) ___;",
          correctAnswer: "noexcept",
          hint: "It starts with no and states an exception guarantee."
        }
      }
    ]
  })
];
