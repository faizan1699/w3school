import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const PHP_CHAPTERS: Chapter[] = [
  {
    id: "php-intro",
    slug: "php-intro",
    title: "PHP Introduction",
    section: "PHP Tutorial",
    summary: "Learn PHP opening tags, output, variables, and basic dynamic typing.",
    content: [
      {
        heading: "Your first PHP script",
        description: [
          "PHP is a server-side scripting language often used to generate dynamic web pages. PHP code is commonly placed between <?php and ?> tags.",
          "Use echo to output text. A semicolon ends each PHP statement.",
        ],
        example: {
          title: "Hello, PHP",
          code: `<?php\necho "Hello, PHP!";`,
          output: "Hello, PHP!",
        },
        exercise: {
          question: "Which PHP keyword can output text?",
          codeSnippet: "___ \"Hello\";",
          correctAnswer: "echo",
          hint: "It sends text to the output.",
        },
      },
      {
        heading: "Variables",
        description: [
          "PHP variable names begin with a dollar sign. PHP determines a variable's type from the value assigned to it.",
          "Use concatenation or interpolation in a string to combine text with variable values.",
        ],
        example: {
          title: "Create and print a variable",
          code: `<?php\n$name = "Ari";\n$lessons = 3;\necho "$name: $lessons lessons";`,
          output: "Ari: 3 lessons",
        },
        exercise: {
          question: "Which character must start a PHP variable name?",
          codeSnippet: "___count = 5;",
          correctAnswer: "$",
          hint: "It is the dollar sign.",
        },
      },
    ],
  },
  {
    id: "php-control-flow",
    slug: "php-control-flow",
    title: "PHP Conditions and Loops",
    section: "PHP Tutorial",
    summary: "Use if statements and foreach loops to make decisions and work through collections.",
    content: [
      {
        heading: "If and else",
        description: [
          "Use if to run code when a condition is true, and else for the alternative case.",
          "Strict comparison with === checks both value and type, avoiding unexpected type conversions.",
        ],
        example: {
          title: "Check a score",
          code: `<?php\n$score = 82;\nif ($score >= 60) {\n    echo "Pass";\n} else {\n    echo "Try again";\n}`,
          output: "Pass",
        },
        exercise: {
          question: "Which keyword introduces the alternative branch of an if statement?",
          codeSnippet: "if ($ready) { } ___ { }",
          correctAnswer: "else",
          hint: "It means 'otherwise'.",
        },
      },
      {
        heading: "Foreach loops",
        description: [
          "foreach iterates over each value in an array without requiring a numeric index.",
          "Use as to introduce the variable that receives each value in turn.",
        ],
        example: {
          title: "Print array items",
          code: `<?php\n$languages = ["PHP", "Go", "Rust"];\nforeach ($languages as $language) {\n    echo $language . "\\n";\n}`,
          output: "PHP\nGo\nRust",
        },
        exercise: {
          question: "Which keyword connects an array to its current value in foreach?",
          codeSnippet: "foreach ($items ___ $item) { }",
          correctAnswer: "as",
          hint: "It introduces the value alias.",
        },
      },
    ],
  },
  {
    id: "php-functions-arrays",
    slug: "php-functions-arrays",
    title: "PHP Functions and Arrays",
    section: "PHP Tutorial",
    summary: "Write reusable PHP functions and store related values in indexed arrays.",
    content: [
      {
        heading: "Functions",
        description: [
          "Declare a function with the function keyword, followed by its name and parameters. Return a result with return.",
          "A return type can be stated after a colon, for example function double(int $n): int.",
        ],
        example: {
          title: "Return a doubled number",
          code: `<?php\nfunction doubleNumber(int $number): int {\n    return $number * 2;\n}\necho doubleNumber(4);`,
          output: "8",
        },
        exercise: {
          question: "Which keyword sends a value back from a PHP function?",
          codeSnippet: "___ $number * 2;",
          correctAnswer: "return",
          hint: "It gives the result back to the caller.",
        },
      },
      {
        heading: "Indexed arrays",
        description: [
          "An indexed array stores ordered values. Array indexes start at zero.",
          "Use count to get the number of items, and square brackets to read an item by index.",
        ],
        example: {
          title: "Read an array item",
          code: `<?php\n$languages = ["PHP", "Go", "Rust"];\necho $languages[1];`,
          output: "Go",
        },
        exercise: {
          question: "What is the index of the first item in a PHP indexed array?",
          codeSnippet: "$first = $items[___];",
          correctAnswer: "0",
          hint: "PHP arrays use zero-based numeric indexes.",
        },
      },
    ],
  },
  createChapter({
    id: "php-sessions-security",
    title: "PHP Sessions & Input Safety",
    section: "PHP Tutorial",
    summary: "Keep users signed in with sessions, hash passwords correctly, and escape output to prevent common web attacks.",
    sections: [
      {
        heading: "Sessions, passwords, and output escaping",
        description: [
          "Call session_start() before any output to store small pieces of user state in the session.",
          "Store password hashes with password_hash() and verify them with password_verify(), never plain text.",
          "Escape untrusted values with htmlspecialchars() before printing them into HTML to prevent cross-site scripting."
        ],
        code: `<?php\nsession_start();\n\n$_SESSION["user"] = "Ada";\n$name = htmlspecialchars($_SESSION["user"], ENT_QUOTES, "UTF-8");\n$hash = password_hash("secret123", PASSWORD_DEFAULT);\n\necho "Welcome, " . $name;\necho password_verify("secret123", $hash) ? " - verified" : " - invalid";\n?>`,
        output: "Welcome, Ada - verified",
        notes: [
          "Regenerate the session ID after login with session_regenerate_id(true) to reduce session fixation risk.",
          "Use prepared statements with bound parameters for database queries that include user input."
        ],
        exercise: {
          question: "Which function starts or resumes a PHP session?",
          codeSnippet: "<?php\n___();\n$_SESSION[\"user\"] = \"Ada\";\n?>",
          correctAnswer: "session_start",
          hint: "The name combines session and start."
        }
      }
    ]
  }),
  createChapter({
  "id": "php-arrays-json",
  "title": "PHP Arrays & JSON APIs",
  "section": "PHP Tutorial",
  "summary": "Transform associative arrays into JSON responses and decode incoming JSON safely.",
  "sections": [
    {
      "heading": "Encoding and decoding JSON",
      "description": [
        "PHP arrays can represent records with string keys and lists with numeric indexes.",
        "json_encode converts arrays and objects into JSON, while json_decode turns JSON text into PHP values.",
        "Pass true as the second argument to json_decode to receive associative arrays instead of objects."
      ],
      "code": "<?php\n$students = [\n    [\"name\" => \"Ada\", \"score\" => 92],\n    [\"name\" => \"Linus\", \"score\" => 78],\n];\n\n$json = json_encode($students, JSON_PRETTY_PRINT);\n$decoded = json_decode($json, true);\n$passed = array_filter($decoded, fn ($student) => $student[\"score\"] >= 80);\n\nheader(\"Content-Type: application/json\");\necho json_encode(array_values($passed));\n?>",
      "output": "[{\"name\":\"Ada\",\"score\":92}]",
      "notes": [
        "Check json_last_error or use JSON_THROW_ON_ERROR when decoding untrusted input.",
        "Never echo decoded values directly into HTML without escaping them."
      ],
      "exercise": {
        "question": "Which PHP function converts a PHP array into JSON text?",
        "codeSnippet": "$json = ___(\\$students);",
        "correctAnswer": "json_encode",
        "hint": "The name pairs json with encode."
      }
    }
  ]
}),
  createChapter({
  "id": "php-composer",
  "title": "PHP Dependencies with Composer",
  "section": "PHP Tutorial",
  "summary": "Manage PHP packages, autoloading, and version constraints with Composer.",
  "sections": [
    {
      "heading": "Installing packages and autoloading",
      "description": [
        "Composer reads composer.json to install libraries into the vendor directory and records exact versions in composer.lock.",
        "Use composer require vendor/package to add a dependency and update both files automatically.",
        "Require vendor/autoload.php once in your entry point so PHP can load installed classes without manual include statements."
      ],
      "code": "<?php\nrequire __DIR__ . \"/vendor/autoload.php\";\n\nuse Monolog\\Logger;\nuse Monolog\\Handler\\StreamHandler;\n\n$logger = new Logger(\"app\");\n$logger->pushHandler(new StreamHandler(__DIR__ . \"/app.log\"));\n$logger->info(\"Lesson completed\");",
      "output": "Writes \"Lesson completed\" to app.log.",
      "notes": [
        "Commit composer.json and composer.lock so every environment installs the same dependency versions.",
        "Use semantic version constraints such as ^3.0 for compatible updates and avoid editing vendor files directly."
      ],
      "exercise": {
        "question": "Which Composer command installs the dependencies listed in composer.json?",
        "codeSnippet": "composer ___",
        "correctAnswer": "install",
        "hint": "It is the standard command for setting up an existing project."
      }
    }
  ]
}),
  createChapter({
  "id": "php-phpunit",
  "title": "PHP Testing with PHPUnit",
  "section": "PHP Tutorial",
  "summary": "Write repeatable PHP tests with PHPUnit assertions, exceptions, and data providers.",
  "sections": [
    {
      "heading": "Tests as executable expectations",
      "description": [
        "A PHPUnit test class extends TestCase and each test method documents one behavior with assertions.",
        "assertSame checks both value and type, while expectException verifies that invalid input fails loudly.",
        "Data providers let one test method run against several input and expected-output pairs."
      ],
      "code": "<?php\n\nuse PHPUnit\\Framework\\TestCase;\n\nfinal class PriceCalculator\n{\n    public function total(int $price, int $quantity): int\n    {\n        if ($quantity < 1) {\n            throw new InvalidArgumentException(\"Quantity must be positive\");\n        }\n        return $price * $quantity;\n    }\n}\n\nfinal class PriceCalculatorTest extends TestCase\n{\n    public function testCalculatesTotal(): void\n    {\n        $calculator = new PriceCalculator();\n        $this->assertSame(1500, $calculator->total(500, 3));\n    }\n}",
      "output": "PHPUnit reports one passing test; invalid quantities throw InvalidArgumentException.",
      "notes": [
        "Run the suite with vendor/bin/phpunit and keep tests fast enough to execute on every change.",
        "Test observable behavior rather than private implementation details so refactoring stays safe."
      ],
      "exercise": {
        "question": "Which method asserts identical value and type in PHPUnit?",
        "codeSnippet": "$this->___ (3, $calculator->total(1, 3));",
        "correctAnswer": "assertSame",
        "hint": "It is stricter than assertEquals."
      }
    }
  ]
})
];
