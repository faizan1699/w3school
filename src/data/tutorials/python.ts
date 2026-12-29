import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const PYTHON_CHAPTERS: Chapter[] = [
  {
    id: "python-intro",
    slug: "python-intro",
    title: "Python Introduction",
    section: "Python Tutorial",
    summary: "Learn what Python is, what it can do, and why it is one of the most popular programming languages in the world.",
    content: [
      {
        heading: "What is Python?",
        description: [
          "Python is a popular, high-level, interpreted programming language created by Guido van Rossum and released in 1991.",
          "It is designed with an emphasis on code readability, and its syntax allows programmers to express concepts in fewer lines of code than languages like C++ or Java.",
          "Python works on different platforms (Windows, Mac, Linux, Raspberry Pi, etc.)."
        ],
        notes: [
          "Python runs on an interpreter system, meaning that code can be executed as soon as it is written.",
          "Python can be treated in a procedural way, an object-oriented way, or a functional way."
        ],
        example: {
          title: "My First Python Program",
          description: "Print a message to the screen using the print() function:",
          code: `# My first Python script\nprint("Hello, World!")\nprint("Welcome to W3Schools Python Tutorial!")`,
          output: "Hello, World!\nWelcome to W3Schools Python Tutorial!"
        },
        exercise: {
          question: "Insert the missing part of the code below to output 'Hello World'.",
          codeSnippet: "___(\"Hello World\")",
          correctAnswer: "print",
          hint: "The built-in function to display text to the console is print."
        }
      },
      {
        heading: "What can Python do?",
        description: [
          "Python can be used on a server to create web applications (e.g. Django, Flask, FastAPI).",
          "Python can be used alongside software to create workflows and automate repetitive computer tasks.",
          "Python can connect to database systems. It can also read and modify files.",
          "Python can be used to handle big data and perform complex mathematical analysis (NumPy, Pandas, SciPy).",
          "Python is the industry-standard language for Artificial Intelligence, Machine Learning, and Data Science."
        ]
      }
    ]
  },
  {
    id: "python-syntax",
    slug: "python-syntax",
    title: "Python Syntax",
    section: "Python Tutorial",
    summary: "Learn about Python indentation rules, variable naming conventions, and basic code structure.",
    content: [
      {
        heading: "Python Indentation",
        description: [
          "Indentation refers to the spaces at the beginning of a code line.",
          "Where in other programming languages the indentation in code is for readability only, the indentation in Python is very important.",
          "Python uses indentation to indicate a block of code (instead of curly brackets {} like in C, Java, or JavaScript)."
        ],
        example: {
          title: "Example: Correct Indentation",
          description: "Python will throw an error if you skip the indentation inside an if statement:",
          code: `if 5 > 2:\n    print("Five is greater than two!")\n    print("Indentation block works!")`,
          output: "Five is greater than two!\nIndentation block works!"
        },
        notes: [
          "The number of spaces is up to you as a programmer (the most common use is four spaces), but it must be at least one space.",
          "You have to use the same number of spaces in the same block of code, otherwise Python will throw an IndentationError."
        ],
        exercise: {
          question: "Fix the syntax so the print statement executes inside the if block:",
          codeSnippet: "if 10 > 5:\n___print(\"Ten is greater\")",
          correctAnswer: "    ",
          hint: "Python requires at least one space of indentation inside an if block (four spaces recommended)."
        }
      }
    ]
  },
  {
    id: "python-comments",
    slug: "python-comments",
    title: "Python Comments",
    section: "Python Tutorial",
    summary: "Comments can be used to explain Python code, make it more readable, and prevent code execution when testing.",
    content: [
      {
        heading: "Creating a Comment",
        description: [
          "Comments start with a hash symbol (#), and Python will ignore them.",
          "Comments can be placed at the end of a line, and Python will ignore the rest of the line.",
          "For multiline comments, you can use consecutive # symbols or multiline string literals (\"\"\" ... \"\"\")."
        ],
        example: {
          title: "Comment Examples",
          code: `# This is a comment\nprint("Comments are ignored!") # Inline comment\n\n"""\nThis is a multiline comment\nwritten in more than one line.\n"""\nprint("W3Schools Python Guide")`,
          output: "Comments are ignored!\nW3Schools Python Guide"
        },
        exercise: {
          question: "Comments in Python are written with a special character, which one?",
          codeSnippet: "___ This is a comment",
          correctAnswer: "#",
          hint: "The hash or pound sign."
        }
      }
    ]
  },
  {
    id: "python-variables",
    slug: "python-variables",
    title: "Python Variables",
    section: "Python Tutorial",
    summary: "Variables are containers for storing data values. In Python, variables are created the moment you first assign a value to them.",
    content: [
      {
        heading: "Creating Variables",
        description: [
          "Python has no command for declaring a variable.",
          "A variable is created the moment you first assign a value to it using the assignment operator (=).",
          "Variables do not need to be declared with any particular type, and can even change type after they have been set."
        ],
        example: {
          title: "Variable Declaration",
          code: `x = 5\ny = "John"\nprice = 19.99\n\nprint(x)\nprint(y)\nprint(price)`,
          output: "5\nJohn\n19.99"
        },
        exercise: {
          question: "Create a variable named carname and assign the value Volvo to it.",
          codeSnippet: "___ = \"Volvo\"",
          correctAnswer: "carname",
          hint: "Variable names are case-sensitive."
        }
      },
      {
        heading: "Variable Names Rules",
        description: [
          "A variable name must start with a letter or the underscore character.",
          "A variable name cannot start with a number.",
          "A variable name can only contain alpha-numeric characters and underscores (A-z, 0-9, and _ ).",
          "Variable names are case-sensitive (age, Age and AGE are three different variables).",
          "A variable name cannot be any of the Python keywords."
        ],
        example: {
          title: "Legal Variable Names",
          code: `myvar = "John"\nmy_var = "John"\n_my_var = "John"\nmyVar = "John"\nMYVAR = "John"\nmyvar2 = "John"\n\nprint("All variable names are legal!")`,
          output: "All variable names are legal!"
        }
      }
    ]
  },
  {
    id: "python-data-types",
    slug: "python-data-types",
    title: "Python Data Types",
    section: "Python Tutorial",
    summary: "Variables can store data of different types, and different types can do different things.",
    content: [
      {
        heading: "Built-in Data Types",
        description: [
          "In programming, data type is an important concept. Python has the following data types built-in by default:",
          "Text Type: str ('Hello World')",
          "Numeric Types: int (20), float (20.5), complex (1j)",
          "Sequence Types: list (['apple', 'banana']), tuple (('apple', 'banana')), range",
          "Mapping Type: dict ({'name': 'John', 'age': 36})",
          "Set Types: set ({'apple', 'banana'}), frozenset",
          "Boolean Type: bool (True or False)",
          "Binary Types: bytes, bytearray, memoryview",
          "None Type: NoneType (None)"
        ],
        example: {
          title: "Getting the Data Type with type()",
          code: `x = 5\ny = "Hello"\nz = [1, 2, 3]\n\nprint(type(x))\nprint(type(y))\nprint(type(z))`,
          output: "<class 'int'>\n<class 'str'>\n<class 'list'>"
        },
        exercise: {
          question: "The following code example would print the data type of x, what function is used?",
          codeSnippet: "x = 5\nprint(___(x))",
          correctAnswer: "type",
          hint: "Use type() to inspect a variable's data type."
        }
      }
    ]
  },
  {
    id: "python-strings",
    slug: "python-strings",
    title: "Python Strings",
    section: "Python Tutorial",
    summary: "Strings in python are surrounded by either single quotation marks, or double quotation marks.",
    content: [
      {
        heading: "String Slicing and Methods",
        description: [
          "You can return a range of characters by using the slice syntax [start:end].",
          "Python has a set of built-in methods that you can use on strings, such as upper(), lower(), replace(), and split()."
        ],
        example: {
          title: "String Operations",
          code: `a = "Hello, World!"\nprint(a.upper())\nprint(a.lower())\nprint(a.replace("H", "J"))\nprint(a.split(","))`,
          output: "HELLO, WORLD!\nhello, world!\nJello, World!\n['Hello', ' World!']"
        },
        exercise: {
          question: "Use the correct method to return the string without any whitespace at the beginning or the end.",
          codeSnippet: "txt = \" Hello World \"\nx = txt.___()",
          correctAnswer: "strip",
          hint: "The strip() method removes any leading and trailing whitespaces."
        }
      }
    ]
  },
  {
    id: "python-lists",
    slug: "python-lists",
    title: "Python Lists",
    section: "Python Tutorial",
    summary: "Lists are used to store multiple items in a single variable. Lists are ordered, changeable, and allow duplicate values.",
    content: [
      {
        heading: "List Operations",
        description: [
          "Lists are created using square brackets [].",
          "List items are indexed: the first item has index [0], the second item has index [1], etc.",
          "Negative indexing means start from the end: [-1] refers to the last item."
        ],
        example: {
          title: "List Manipulation",
          code: `fruits = ["apple", "banana", "cherry"]\nfruits.append("orange")\nfruits.insert(1, "blueberry")\n\nprint("List length:", len(fruits))\nprint("First item:", fruits[0])\nprint("All fruits:", fruits)`,
          output: "List length: 5\nFirst item: apple\nAll fruits: ['apple', 'blueberry', 'banana', 'cherry', 'orange']"
        },
        exercise: {
          question: "Print the second item in the fruits list.",
          codeSnippet: "fruits = [\"apple\", \"banana\", \"cherry\"]\nprint(fruits[___])",
          correctAnswer: "1",
          hint: "Remember list indexing starts from 0."
        }
      }
    ]
  },
  {
    id: "python-dictionaries",
    slug: "python-dictionaries",
    title: "Python Dictionaries",
    section: "Python Tutorial",
    summary: "Dictionaries are used to store data values in key:value pairs. A dictionary is a collection which is ordered, changeable and does not allow duplicates.",
    content: [
      {
        heading: "Dictionary Example",
        description: [
          "Dictionaries are written with curly brackets {}, and have keys and values.",
          "Dictionary items can be referred to by using the key name."
        ],
        example: {
          title: "Dictionary Access & Modification",
          code: `thisdict = {\n    "brand": "Ford",\n    "model": "Mustang",\n    "year": 1964\n}\nprint(thisdict["brand"])\n\n# Adding a new key-value pair\nthisdict["color"] = "red"\nprint(thisdict)`,
          output: "Ford\n{'brand': 'Ford', 'model': 'Mustang', 'year': 1964, 'color': 'red'}"
        },
        exercise: {
          question: "Use the get method to print the value of the 'model' key of the car dictionary.",
          codeSnippet: "car = {\"brand\": \"Ford\", \"model\": \"Mustang\"}\nprint(car.___(\"model\"))",
          correctAnswer: "get",
          hint: "The get() method retrieves the value for a given key."
        }
      }
    ]
  },
  {
    id: "python-ifelse",
    slug: "python-ifelse",
    title: "Python If...Else",
    section: "Python Tutorial",
    summary: "Python supports the usual logical conditions from mathematics. These conditions can be used in several ways, most commonly in 'if statements' and loops.",
    content: [
      {
        heading: "If, Elif, and Else",
        description: [
          "The elif keyword is Python's way of saying 'if the previous conditions were not true, then try this condition'.",
          "The else keyword catches anything which isn't caught by the preceding conditions."
        ],
        example: {
          title: "Grade Evaluator",
          code: `score = 85\n\nif score >= 90:\n    print("Grade: A")\nelif score >= 80:\n    print("Grade: B")\nelif score >= 70:\n    print("Grade: C")\nelse:\n    print("Grade: F")`,
          output: "Grade: B"
        },
        exercise: {
          question: "Print 'Hello World' if a is greater than b.",
          codeSnippet: "a = 50\nb = 10\n___ a > b:\n    print(\"Hello World\")",
          correctAnswer: "if",
          hint: "The fundamental conditional keyword."
        }
      }
    ]
  },
  {
    id: "python-for-loops",
    slug: "python-for-loops",
    title: "Python For Loops",
    section: "Python Tutorial",
    summary: "A for loop is used for iterating over a sequence (that is either a list, a tuple, a dictionary, a set, or a string).",
    content: [
      {
        heading: "Looping through Sequences & range()",
        description: [
          "With the for loop we can execute a set of statements, once for each item in a list, tuple, set etc.",
          "To loop through a set of code a specified number of times, we can use the range() function."
        ],
        example: {
          title: "For Loop with range()",
          code: `for i in range(1, 6):\n    print(f"Step {i}: Progressing through Python!")`,
          output: "Step 1: Progressing through Python!\nStep 2: Progressing through Python!\nStep 3: Progressing through Python!\nStep 4: Progressing through Python!\nStep 5: Progressing through Python!"
        },
        exercise: {
          question: "Loop through the items in the fruits list.",
          codeSnippet: "fruits = [\"apple\", \"banana\", \"cherry\"]\n___ x in fruits:\n    print(x)",
          correctAnswer: "for",
          hint: "The iteration keyword."
        }
      }
    ]
  },
  {
    id: "python-functions",
    slug: "python-functions",
    title: "Python Functions",
    section: "Python Tutorial",
    summary: "A function is a block of code which only runs when it is called. You can pass data, known as parameters, into a function. A function can return data as a result.",
    content: [
      {
        heading: "Creating and Calling a Function",
        description: [
          "In Python a function is defined using the def keyword.",
          "Information can be passed into functions as arguments.",
          "To let a function return a value, use the return statement."
        ],
        example: {
          title: "Custom Function",
          code: `def calculate_area(width, height):\n    \"\"\"Calculates rectangle area\"\"\"\n    return width * height\n\nresult = calculate_area(5, 8)\nprint("Area:", result)`,
          output: "Area: 40"
        },
        exercise: {
          question: "Create a function named my_function in Python.",
          codeSnippet: "___ my_function():\n    print(\"Hello from a function\")",
          correctAnswer: "def",
          hint: "Use def to define a function."
        }
      }
    ]
  },
  {
    id: "python-classes",
    slug: "python-classes",
    title: "Python Classes & Objects",
    section: "Python Tutorial",
    summary: "Python is an object oriented programming language. Almost everything in Python is an object, with its properties and methods.",
    content: [
      {
        heading: "Classes and the __init__() Function",
        description: [
          "A Class is like an object constructor, or a 'blueprint' for creating objects.",
          "All classes have a function called __init__(), which is always executed when the class is being initiated.",
          "The self parameter is a reference to the current instance of the class, and is used to access variables that belong to the class."
        ],
        example: {
          title: "Class Blueprint & Object Instance",
          code: `class Student:\n    def __init__(self, name, major):\n        self.name = name\n        self.major = major\n\n    def introduce(self):\n        return f"Hi, I am {self.name} studying {self.major}!"\n\ns1 = Student("Faizan", "Computer Science")\nprint(s1.introduce())`,
          output: "Hi, I am Faizan studying Computer Science!"
        },
        exercise: {
          question: "Create a class named MyClass.",
          codeSnippet: "___ MyClass:\n    x = 5",
          correctAnswer: "class",
          hint: "The keyword used to define a class."
        }
      }
    ]
  },
  createChapter({
    id: "python-file-io",
    title: "Python File Handling",
    section: "Python Tutorial",
    summary:
      "Read and write files safely with Python's built-in open() function, the with statement, and the pathlib module.",
    sections: [
      {
        heading: "Reading and Writing Files",
        description: [
          "Use open() with a mode such as 'r' for reading, 'w' for overwriting, or 'a' for appending.",
          "The with statement closes the file automatically, even when an error occurs.",
          "Always specify an encoding when working with text files so behavior is consistent across platforms."
        ],
        code: `with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Python file handling works!\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as file:\n    print(file.read().strip())`,
        output: "Python file handling works!",
        notes: [
          "Mode 'w' replaces existing content; use 'a' to keep old content and add new lines.",
          "Wrap file operations in try/except OSError when the file may be missing or inaccessible."
        ],
        exercise: {
          question: "Which keyword opens a file and automatically closes it when the block ends?",
          codeSnippet: "___ open(\"notes.txt\", \"r\") as file:\n    print(file.read())",
          correctAnswer: "with",
          hint: "It is the context manager keyword."
        }
      },
      {
        heading: "Building Portable Paths with pathlib",
        description: [
          "pathlib.Path represents file paths as objects and works across Windows, macOS, and Linux.",
          "The / operator joins path segments without manually inserting separators.",
          "Use read_text() and write_text() for small text files when you do not need line-by-line control."
        ],
        code: `from pathlib import Path\n\npath = Path("data") / "students.txt"\npath.parent.mkdir(parents=True, exist_ok=True)\npath.write_text("Ada\\nGrace\\n", encoding="utf-8")\nprint(path.read_text(encoding="utf-8").splitlines())`,
        output: "['Ada', 'Grace']",
        notes: [
          "Use path.exists() before reading a file that may not have been created yet.",
          "For very large files, iterate over the file object line by line instead of reading everything at once."
        ]
      }
    ]
  }),
  createChapter({
    id: "python-modules",
    title: "Python Modules & Packages",
    section: "Python Tutorial",
    summary: "Organize reusable code into modules and packages, and import only the names you need.",
    sections: [
      {
        heading: "Importing and creating modules",
        description: [
          "A module is a Python file containing functions, classes, and variables. Save one as tools.py and import it from another file.",
          "Use from module import name to bring in specific members, or import module to keep the module namespace.",
          "A package is a folder with an __init__.py file that groups related modules."
        ],
        code: `# tools.py\ndef greet(name):\n    return "Hello, " + name\n\n# main.py\nimport math\nfrom tools import greet\n\nprint(math.sqrt(81))\nprint(greet("Ada"))`,
        output: "9.0\nHello, Ada",
        notes: [
          "Guard script-only code with if __name__ == \"__main__\": so imports do not run it accidentally.",
          "Avoid wildcard imports such as from tools import * because they hide where names come from."
        ],
        exercise: {
          question: "Which keyword loads a Python module or package?",
          codeSnippet: "___ math\nprint(math.sqrt(16))",
          correctAnswer: "import",
          hint: "It appears at the top of the file."
        }
      }
    ]
  }),
  createChapter({
  "id": "python-async",
  "title": "Python Async with asyncio",
  "section": "Python Tutorial",
  "summary": "Write concurrent Python code with async functions, await, and asyncio tasks.",
  "sections": [
    {
      "heading": "Running coroutines concurrently",
      "description": [
        "An async def function returns a coroutine. Calling it does not run the body until you await it or schedule it as a task.",
        "asyncio.gather runs several awaitables concurrently and returns their results in order.",
        "Use asyncio.run for the main entry point and handle exceptions from individual tasks when needed."
      ],
      "code": "import asyncio\n\nasync def fetch(name: str, delay: float) -> str:\n    await asyncio.sleep(delay)\n    return f\"Loaded {name}\"\n\nasync def main() -> None:\n    results = await asyncio.gather(\n        fetch(\"lessons\", 0.2),\n        fetch(\"quizzes\", 0.1),\n    )\n    print(results)\n\nasyncio.run(main())",
      "output": "['Loaded lessons', 'Loaded quizzes']",
      "notes": [
        "Use asyncio.create_task to start background work, and keep a reference to each task until it finishes.",
        "Do not call blocking functions like time.sleep inside async code; use asyncio.sleep or run blocking work in a thread."
      ],
      "exercise": {
        "question": "Which asyncio helper waits for several awaitables and returns all results?",
        "codeSnippet": "results = await asyncio.___(fetch_a(), fetch_b())",
        "correctAnswer": "gather",
        "hint": "Its name suggests collecting values from multiple sources."
      }
    }
  ]
}),
  createChapter({
  "id": "python-decorators",
  "title": "Python Decorators & Context Managers",
  "section": "Python Tutorial",
  "summary": "Reuse function behavior with decorators and manage resources safely with context managers.",
  "sections": [
    {
      "heading": "Wrapping behavior around functions",
      "description": [
        "A decorator is a function that receives another function and returns a replacement, usually a wrapper that adds logging, caching, or validation.",
        "Use functools.wraps on the wrapper so the original function name, docstring, and metadata are preserved.",
        "Context managers define setup and cleanup around a with block, and contextlib.contextmanager can create one from a generator with a single yield."
      ],
      "code": "from functools import wraps\nfrom contextlib import contextmanager\n\ndef log_calls(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        print(\"Calling\", func.__name__)\n        return func(*args, **kwargs)\n    return wrapper\n\n@contextmanager\ndef timer(label):\n    print(\"Start\", label)\n    try:\n        yield\n    finally:\n        print(\"End\", label)\n\n@log_calls\ndef add(a, b):\n    return a + b\n\nwith timer(\"sum\"):\n    print(add(2, 3))",
      "output": "Calling add\nStart sum\n5\nEnd sum",
      "notes": [
        "The with statement guarantees cleanup even when the block raises an exception.",
        "Keep decorators small and composable; stack them from the closest behavior to the outermost behavior."
      ],
      "exercise": {
        "question": "Which contextlib helper turns a generator function into a context manager?",
        "codeSnippet": "from contextlib import ___\n\n@___\ndef timer():\n    yield",
        "correctAnswer": "contextmanager",
        "hint": "It decorates generator-based context managers."
      }
    }
  ]
}),
  createChapter(  {
    "id": "python-generators",
    "title": "Python Generators & Iterators",
    "section": "Python Tutorial",
    "summary": "Stream large data sets lazily with iterators, generators, and generator expressions.",
    "sections": [
      {
        "heading": "Iterators yield values one at a time",
        "description": [
          "An iterable implements __iter__, and an iterator implements __next__, returning one item per call and raising StopIteration when exhausted.",
          "A for loop calls iter() automatically; calling next() manually shows how the iterator's state advances.",
          "Generators are functions containing yield that pause and resume, making them ideal for large or even infinite streams."
        ],
        "code": "class Countdown:\n    def __init__(self, start):\n        self.current = start\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        value = self.current\n        self.current -= 1\n        return value\n\nfor number in Countdown(3):\n    print(number)",
        "output": "3\n2\n1",
        "notes": [
          "Keep iterator state on the iterator object, not in module globals, so multiple iterations do not interfere.",
          "iter(obj) returns the iterator; an object that returns itself from __iter__ is its own iterator."
        ],
        "exercise": {
          "question": "Which exception signals that an iterator has no more values?",
          "codeSnippet": "def __next__(self):\n    if done:\n        raise ___",
          "correctAnswer": "StopIteration",
          "hint": "It is the built-in exception used by for loops to stop iterating."
        }
      },
      {
        "heading": "Building lazy pipelines with generators",
        "description": [
          "A generator function uses yield to produce values lazily; execution pauses at each yield and resumes on the next request.",
          "Generator expressions look like list comprehensions with parentheses and avoid building an intermediate list.",
          "Chain generators to filter, transform, and consume data in one pass."
        ],
        "code": "def read_numbers(values):\n    for value in values:\n        yield int(value)\n\ndef only_even(numbers):\n    for number in numbers:\n        if number % 2 == 0:\n            yield number\n\nraw = [\"1\", \"2\", \"3\", \"4\", \"6\"]\ntotal = sum(only_even(read_numbers(raw)))\nprint(total)\nprint([n * n for n in (x for x in range(4))])",
        "output": "12\n[0, 1, 4, 9]",
        "notes": [
          "Generators are single-use; recreate the generator if you need to iterate again.",
          "Use yield from inside a generator to delegate to another iterable."
        ],
        "exercise": {
          "question": "Which keyword turns a function into a generator?",
          "codeSnippet": "def evens(items):\n    for item in items:\n        if item % 2 == 0:\n            ___ item",
          "correctAnswer": "yield",
          "hint": "It pauses the function and emits a value."
        }
      }
    ]
  }),
  createChapter(  {
    "id": "python-testing",
    "title": "Python Testing with pytest",
    "section": "Python Tutorial",
    "summary": "Write focused unit tests with pytest fixtures, parametrization, and clear failure checks.",
    "sections": [
      {
        "heading": "Test functions, assertions, and exceptions",
        "description": [
          "pytest discovers tests/test_*.py functions named test_*, runs plain assert statements, and reports detailed values when an assertion fails.",
          "Group related checks in one behavior-focused test; use pytest.raises to verify expected errors instead of catching them manually.",
          "Parametrize inputs with pytest.mark.parametrize so one test covers edge cases and reports each case separately."
        ],
        "code": "# test_pricing.py\nimport pytest\n\ndef apply_discount(price: float, percent: float) -> float:\n    if not 0 <= percent <= 100:\n        raise ValueError(\"percent must be between 0 and 100\")\n    return round(price * (1 - percent / 100), 2)\n\ndef test_apply_discount():\n    assert apply_discount(80, 25) == 60.0\n\n@pytest.mark.parametrize(\"price,percent,expected\", [\n    (100, 0, 100.0),\n    (50, 50, 25.0),\n    (19.99, 10, 17.99),\n])\ndef test_discount_cases(price, percent, expected):\n    assert apply_discount(price, percent) == expected\n\ndef test_rejects_invalid_percent():\n    with pytest.raises(ValueError, match=\"between 0 and 100\"):\n        apply_discount(80, 120)",
        "output": "pytest reports 5 passed: one basic check, three parametrized cases, and one exception test.",
        "notes": [
          "Keep each test independent; a passing test should not depend on another test running first.",
          "Test public behavior and edge cases rather than private implementation details so refactors do not break tests unnecessarily."
        ],
        "exercise": {
          "question": "Which pytest marker runs one test function against several input sets?",
          "codeSnippet": "@pytest.mark.___(\"value\", [1, 2, 3])\ndef test_values(value): ...",
          "correctAnswer": "parametrize",
          "hint": "The name means supplying multiple parameter sets."
        }
      },
      {
        "heading": "Fixtures and temporary resources",
        "description": [
          "A pytest fixture is a function decorated with pytest.fixture that prepares data or resources and is requested by name in test arguments.",
          "Use tmp_path for writable temporary files and yield fixtures before cleanup so teardown runs even after a failed test.",
          "Keep fixtures scoped as narrowly as possible; scope=\"module\" or session shares setup but can leak state between tests."
        ],
        "code": "# test_lessons.py\nimport json\nimport pytest\n\n@pytest.fixture\ndef lesson_store(tmp_path):\n    path = tmp_path / \"lessons.json\"\n    path.write_text(json.dumps([{\"title\": \"Python Basics\"}]))\n    yield path\n    path.unlink(missing_ok=True)\n\ndef test_reads_saved_lessons(lesson_store):\n    lessons = json.loads(lesson_store.read_text())\n    assert [lesson[\"title\"] for lesson in lessons] == [\"Python Basics\"]\n\ndef test_titles_are_unique():\n    titles = [\"Python Basics\", \"Functions\"]\n    assert len(titles) == len(set(titles))",
        "output": "Both tests pass, and the fixture creates an isolated temporary JSON file for each test before deleting it.",
        "notes": [
          "Fixtures requested in test parameters are injected automatically; fixtures can also depend on other fixtures.",
          "Prefer tmp_path over writing into the repository so test runs do not leave files behind or collide in CI."
        ],
        "exercise": {
          "question": "Which built-in pytest fixture provides a temporary directory unique to each test?",
          "codeSnippet": "def test_output(___):\n    file = ___ / \"result.txt\"",
          "correctAnswer": "tmp_path",
          "hint": "Its name combines tmp with path."
        }
      }
    ]
  }),
  createChapter({
    id: "python-venv-packaging",
    title: "Python Virtual Environments & Packaging",
    section: "Python Tutorial",
    summary: "Isolate project dependencies with venv, declare them in pyproject.toml, and build installable packages.",
    sections: [
      {
        heading: "Creating and activating a virtual environment",
        description: [
          "A virtual environment is a project-local directory that keeps its own Python interpreter links and installed packages separate from the global environment.",
          "Create one with python -m venv .venv, activate it from your shell, and run python -m pip install so dependencies stay scoped to the project.",
          "Add .venv/ to .gitignore; teammates recreate the environment from declared dependencies instead of committing machine-specific files."
        ],
        code: "python -m venv .venv\n# Windows PowerShell\n.venv\\Scripts\\Activate.ps1\n# macOS or Linux\nsource .venv/bin/activate\n\npython -m pip install --upgrade pip\npython -m pip install requests\npython -c \"import requests; print(requests.__version__)\"",
        output: "The shell prompt shows the active environment and requests reports its installed version.",
        notes: [
          "Use python -m pip instead of a bare pip command to ensure packages are installed into the active interpreter.",
          "Run deactivate to leave the virtual environment at any time."
        ],
        exercise: {
          question: "Which module creates a virtual environment in a project directory?",
          codeSnippet: "python -m ___ .venv",
          correctAnswer: "venv",
          hint: "It is the standard-library module whose name means virtual environment."
        }
      },
      {
        heading: "Declaring dependencies with pyproject.toml",
        description: [
          "pyproject.toml is the standard project metadata file; the [project] table records the package name, version, Python requirement, and runtime dependencies.",
          "Keep development-only tools such as pytest or ruff in an optional dependency group so production installs do not pull in test tooling.",
          "Install the project in editable mode with pip install -e . to test changes to your package while keeping dependencies resolved."
        ],
        code: `[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "lesson-tools"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["requests>=2.31"]

[project.optional-dependencies]
dev = ["pytest>=8", "ruff>=0.5"]`,
        output: "pip install -e . installs the package and requests, and pip install -e .[dev] adds the development tools.",
        notes: [
          "Avoid pinning exact versions in every environment; use compatible release ranges such as requests>=2.31.",
          "Commit pyproject.toml to version control so every environment resolves the same declared dependencies."
        ],
        exercise: {
          question: "Which table in pyproject.toml stores optional tools such as test runners?",
          codeSnippet: "[project.optional-___]\ndev = [\"pytest>=8\"]",
          correctAnswer: "dependencies",
          hint: "It extends the main dependencies table."
        }
      },
      {
        heading: "Building and checking a distributable package",
        description: [
          "Use the build package to create both a source distribution and a wheel; the wheel is the ready-to-install archive pip prefers.",
          "Check the built archives with twine check before uploading them to a package index so metadata or README problems are caught locally.",
          "Install the wheel into a clean environment to verify that the package works without the source checkout on sys.path."
        ],
        code: "python -m pip install --upgrade build twine\npython -m build\npython -m twine check dist/*\n\n# Verify in a fresh environment\npython -m venv .venv-check\n.venv-check\\Scripts\\python -m pip install dist\\lesson_tools-0.1.0-py3-none-any.whl\n.venv-check\\Scripts\\python -c \"import lesson_tools; print(lesson_tools.__version__)\"",
        output: "dist/ contains a source archive and wheel, twine check reports PASSED, and the clean environment imports the installed package.",
        notes: [
          "Increment the version in pyproject.toml before publishing a new release; package indexes reject duplicate version uploads.",
          "Exclude virtual environments, caches, and build output from source distributions with a MANIFEST.in or setuptools configuration."
        ],
        exercise: {
          question: "Which command runs the build frontend to create a wheel and source distribution?",
          codeSnippet: "python -m ___",
          correctAnswer: "build",
          hint: "It is the standard build frontend package."
        }
      }
    ]
  }),
  createChapter({
    id: "python-type-hints-dataclasses",
    title: "Python Type Hints & Dataclasses",
    section: "Python Tutorial",
    summary: "Document function contracts with type hints, model records with dataclasses, and add precise types for dictionaries and literals.",
    sections: [
      {
        heading: "Annotating functions and collections",
        description: [
          "Type hints describe expected argument and return types. Python does not enforce them at runtime, but editors, linters, and tools such as mypy or pyright use them for static checking.",
          "Modern Python uses built-in generic types such as list[str], dict[str, float], and the union operator str | None instead of older typing.List and Optional names."
        ],
        code: `def average_score(scores: list[float]) -> float:
    if not scores:
        return 0.0
    return sum(scores) / len(scores)

def find_lesson(titles: dict[str, int], slug: str) -> int | None:
    return titles.get(slug)

scores = [88.0, 92.5, 79.5]
print(f"Average: {average_score(scores):.1f}")
print(find_lesson({"python-intro": 5}, "python-intro"))
print(find_lesson({}, "missing"))`,
        output: "Average: 86.7\n5\nNone",
        notes: [
          "Return type annotations do not validate input; a caller can still pass the wrong type at runtime.",
          "Prefer an explicit None return with | None over magic sentinel values, and handle missing dictionary keys deliberately."
        ],
        exercise: {
          question: "Which operator joins a type with None in a modern Python union hint?",
          codeSnippet: "def find_lesson(...) -> int ___ None:",
          correctAnswer: "|",
          hint: "It is the vertical bar used for union types."
        }
      },
      {
        heading: "Modeling records with dataclasses",
        description: [
          "@dataclass generates __init__, __repr__, and equality methods from annotated fields, removing boilerplate for data-carrying classes.",
          "Mutable defaults must use field(default_factory=list). Use frozen=True for immutable value objects and slots=True to reduce memory overhead."
        ],
        code: `from dataclasses import dataclass, field

@dataclass
class Lesson:
    slug: str
    title: str
    minutes: int = 10
    tags: list[str] = field(default_factory=list)

lesson = Lesson("python-hints", "Python Type Hints")
lesson.tags.append("typing")
print(lesson)
print(lesson == Lesson("python-hints", "Python Type Hints", tags=["typing"]))`,
        output: "Lesson(slug='python-hints', title='Python Type Hints', minutes=10, tags=['typing'])\nTrue",
        notes: [
          "Use frozen=True when instances should be hashable or shared safely without accidental mutation.",
          "dataclasses.asdict converts nested values for JSON, while replace creates a modified copy without mutating the original."
        ],
        exercise: {
          question: "Which helper creates a fresh list default for each dataclass instance?",
          codeSnippet: "tags: list[str] = field(default_factory=___)",
          correctAnswer: "list",
          hint: "It is the built-in list type constructor."
        }
      },
      {
        heading: "Typed dictionaries, literals, and runtime checking",
        description: [
          "TypedDict describes dictionary keys when data comes from JSON, while Literal restricts a field to specific string or numeric constants.",
          "isinstance and manual validation still matter at trust boundaries such as APIs and files. Use typing.get_type_hints or a validation library when runtime checks are required."
        ],
        code: `from typing import Literal, TypedDict

class LessonRecord(TypedDict):
    slug: str
    level: Literal["beginner", "intermediate", "advanced"]

def describe(record: LessonRecord) -> str:
    return f"{record['slug']} ({record['level']})"

record: LessonRecord = {"slug": "python-hints", "level": "beginner"}
print(describe(record))`,
        output: "python-hints (beginner)",
        notes: [
          "TypedDict checks key names and value types statically, but ordinary dictionary operations still work at runtime.",
          "Validate parsed JSON before storing it in typed objects; hints alone never sanitize untrusted input."
        ],
        exercise: {
          question: "Which typing construct restricts a value to a fixed set of literals?",
          codeSnippet: "level: ___[\"beginner\", \"advanced\"]",
          correctAnswer: "Literal",
          hint: "Its name is the word for a fixed value."
        }
      }
    ]
  })
];
