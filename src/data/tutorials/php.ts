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
}),
  createChapter({
    id: "php-pdo-mysql",
    title: "PHP MySQL with PDO",
    section: "PHP Tutorial",
    summary: "Connect PHP to MySQL using PDO, run prepared statements safely, and wrap related writes in transactions.",
    sections: [
      {
        heading: "Connecting with PDO",
        description: [
          "PDO provides one consistent API for MySQL and other databases, with exceptions and prepared statements available by default.",
          "Create a PDO instance with a DSN, username, and password, then enable exceptions, associative fetches, and native prepares."
        ],
        code: `<?php
$dsn = 'mysql:host=localhost;dbname=school;charset=utf8mb4';
$password = getenv('DB_PASSWORD') ?: '';

$pdo = new PDO($dsn, 'app', $password, [
  PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  PDO::ATTR_EMULATE_PREPARES => false,
]);

echo $pdo->query('SELECT VERSION()')->fetchColumn();`,
        output: "The script connects to the school database and prints the MySQL server version.",
        notes: [
          "Use utf8mb4 in the DSN so emoji and other four-byte characters are stored correctly.",
          "Load credentials from environment variables or a secrets manager instead of hard-coding them."
        ],
        exercise: {
          question: "Which PDO option makes database errors throw exceptions?",
          codeSnippet: "PDO::ATTR_ERRMODE => PDO::ERRMODE_",
          correctAnswer: "EXCEPTION",
          hint: "The full constant name is ERRMODE_EXCEPTION."
        }
      },
      {
        heading: "Prepared statements and reads",
        description: [
          "Prepared statements separate SQL structure from values, which prevents SQL injection and improves repeated query performance.",
          "Use named placeholders for readable queries or positional question marks for compact ones, then execute with an array of values."
        ],
        code: `$select = $pdo->prepare(
  'SELECT id, title FROM lessons WHERE language = :language ORDER BY id'
);
$select->execute(['language' => 'php']);
$lessons = $select->fetchAll();

$insert = $pdo->prepare(
  'INSERT INTO lessons (title, slug) VALUES (?, ?)'
);
$insert->execute(['PHP PDO', 'php-pdo']);
$newId = $pdo->lastInsertId();`,
        output: "The select returns all PHP lessons as associative arrays, and the insert returns the new row ID.",
        notes: [
          "Never concatenate user input into SQL; bind every value through execute parameters.",
          "Call fetchAll only for small result sets; iterate with fetch in a loop for large tables."
        ],
        exercise: {
          question: "Which PDO method compiles a query before executing it with bound values?",
          codeSnippet: "$stmt = $pdo->___('SELECT * FROM lessons WHERE id = ?');",
          correctAnswer: "prepare",
          hint: "It prepares a statement for later execution."
        }
      },
      {
        heading: "Transactions and error handling",
        description: [
          "A transaction makes several changes atomic, so a failure in one statement rolls back earlier writes.",
          "Start the transaction, perform the writes, commit when finished, and roll back in the catch block before rethrowing the error."
        ],
        code: `try {
  $pdo->beginTransaction();

  $pdo->prepare(
    'UPDATE accounts SET balance = balance - ? WHERE id = ?'
  )->execute([50, 1]);

  $pdo->prepare(
    'UPDATE accounts SET balance = balance + ? WHERE id = ?'
  )->execute([50, 2]);

  $pdo->commit();
} catch (Throwable $error) {
  if ($pdo->inTransaction()) {
    $pdo->rollBack();
  }
  throw $error;
}`,
        output: "Both account updates succeed together, or the first update is rolled back when the second one fails.",
        notes: [
          "Check inTransaction before rolling back in case the database already ended the transaction after an error.",
          "Let the caller or global exception handler log the rethrown error instead of silently swallowing it."
        ],
        exercise: {
          question: "Which PDO method permanently saves the current transaction?",
          codeSnippet: "$pdo->___();",
          correctAnswer: "commit",
          hint: "It is the opposite of rollBack."
        }
      }
    ]
  }),
  createChapter({
    id: "php-oop",
    title: "PHP Object-Oriented Programming",
    section: "PHP Tutorial",
    summary: "Model data with classes, enforce contracts with interfaces, and share behavior with traits and visibility modifiers.",
    sections: [
      {
        heading: "Classes, properties, and methods",
        description: [
          "A class groups related data and behavior. Constructor property promotion declares and assigns properties in one concise signature.",
          "Visibility modifiers control access: public members are available everywhere, protected members are available in the class and subclasses, and private members stay inside the declaring class."
        ],
        code: `<?php

final class Lesson
{
    public function __construct(
        public readonly string $title,
        private int $completedSteps = 0,
        private int $totalSteps = 3,
    ) {}

    public function completeStep(): void
    {
        $this->completedSteps = min(
            $this->totalSteps,
            $this->completedSteps + 1,
        );
    }

    public function progress(): int
    {
        return (int) round(($this->completedSteps / $this->totalSteps) * 100);
    }
}

$lesson = new Lesson("PHP Classes");
$lesson->completeStep();
echo $lesson->title . ": " . $lesson->progress() . PHP_EOL;`,
        output: "PHP Classes: 33%",
        notes: [
          "A readonly property can be initialized once and then cannot be reassigned.",
          "Mark a class final when it is not designed for inheritance so subclasses cannot weaken its invariants."
        ],
        exercise: {
          question: "Which keyword allows a promoted property to be assigned only once?",
          codeSnippet: "public ___ string $title,",
          correctAnswer: "readonly",
          hint: "It describes a value that cannot be changed after construction."
        }
      },
      {
        heading: "Interfaces and polymorphism",
        description: [
          "An interface declares method signatures without implementations. A class uses implements to promise it provides those methods.",
          "Type-hint an interface instead of a concrete class so callers can swap implementations, including lightweight test doubles."
        ],
        code: `<?php

interface CompletionNotifier
{
    public function notify(string $lessonTitle): void;
}

final class EmailNotifier implements CompletionNotifier
{
    public function notify(string $lessonTitle): void
    {
        echo "Email: {$lessonTitle} completed" . PHP_EOL;
    }
}

final class LogNotifier implements CompletionNotifier
{
    public function notify(string $lessonTitle): void
    {
        echo "Log: completed {$lessonTitle}" . PHP_EOL;
    }
}

function finishLesson(CompletionNotifier $notifier, string $title): void
{
    $notifier->notify($title);
}

finishLesson(new EmailNotifier(), "PHP Interfaces");
finishLesson(new LogNotifier(), "PHP Interfaces");`,
        output: "Email: PHP Interfaces completed\nLog: completed PHP Interfaces",
        notes: [
          "Interface methods are always public, and one class can implement multiple interfaces separated by commas.",
          "A class may implement an interface without extending another class, so interfaces are useful for behavior shared across unrelated types."
        ],
        exercise: {
          question: "Which keyword declares a contract that implementing classes must fulfill?",
          codeSnippet: "___ CompletionNotifier { public function notify(string $title): void; }",
          correctAnswer: "interface",
          hint: "It is the OOP term for a shared contract rather than a full implementation."
        }
      },
      {
        heading: "Inheritance, abstract classes, and traits",
        description: [
          "An abstract class can hold shared state and concrete helpers while leaving selected methods for subclasses to implement.",
          "A trait is a reusable group of methods that can be mixed into unrelated classes with use. Prefer composition and traits when inheritance would create an awkward hierarchy."
        ],
        code: `<?php

trait HasLabel
{
    public function label(string $name): string
    {
        return "[" . strtoupper($name) . "]";
    }
}

abstract class Report
{
    use HasLabel;

    abstract protected function rows(): array;

    public function render(): string
    {
        $lines = array_map(
            fn(array $row) => implode(",", $row),
            $this->rows(),
        );

        return $this->label("score report") . PHP_EOL
            . implode(PHP_EOL, $lines);
    }
}

final class ScoreReport extends Report
{
    protected function rows(): array
    {
        return [["learner", "score"], ["Ada", "92"]];
    }
}

echo (new ScoreReport())->render() . PHP_EOL;`,
        output: "[SCORE REPORT]\nlearner,score\nAda,92",
        notes: [
          "Abstract methods must be implemented by concrete subclasses, while protected helpers remain available to them.",
          "Traits do not define an is-a relationship; use an interface when callers need to rely on a shared contract."
        ],
        exercise: {
          question: "Which keyword lets a concrete class inherit from an abstract base class?",
          codeSnippet: "final class ScoreReport ___ Report { }",
          correctAnswer: "extends",
          hint: "PHP uses this keyword for single class inheritance and interface implementation uses a different one."
        }
      }
    ]
  }),
  createChapter({
    id: "php-errors-logging",
    title: "PHP Error Handling, Exceptions & Logging",
    section: "PHP Tutorial",
    summary: "Configure PHP error reporting, catch exceptions safely, chain custom exceptions, and write structured logs.",
    sections: [
      {
        heading: "Configuring error reporting and logging",
        description: [
          "PHP reports warnings, notices, and fatal errors through directives that can differ between development and production. Show errors on screen while developing, but log them instead of displaying them in production.",
          "error_reporting controls which levels are reported, log_errors enables the error log, and error_log selects where messages are written. Keep log files outside the public web root."
        ],
        code: `<?php
error_reporting(E_ALL);
ini_set("display_errors", "1"); // development only
ini_set("log_errors", "1");
ini_set("error_log", __DIR__ . "/php-errors.log");

trigger_error("Example warning", E_USER_WARNING);
echo "Script continues after a warning.";`,
        output: "Script continues after a warning.",
        notes: [
          "Set display_errors to 0 in production so file paths and stack details are never shown to visitors.",
          "Avoid suppressing errors with @ as a shortcut; handle the condition explicitly or convert warnings into exceptions."
        ],
        exercise: {
          question: "Which PHP directive enables writing errors to the configured log?",
          codeSnippet: "ini_set(\"___\", \"1\");",
          correctAnswer: "log_errors",
          hint: "The directive name combines log with errors."
        }
      },
      {
        heading: "Catching exceptions with try, catch, and finally",
        description: [
          "Throw an exception when a function cannot complete its contract. PHP creates an exception object that carries a message, code, file, line, and stack trace.",
          "The try block contains risky code. A matching catch block handles a specific exception type, and finally always runs whether an exception occurred or not."
        ],
        code: `<?php
function divide(int $total, int $parts): float {
    if ($parts === 0) {
        throw new InvalidArgumentException("Parts must be greater than zero.");
    }
    return $total / $parts;
}

try {
    echo divide(10, 0);
} catch (InvalidArgumentException $error) {
    echo "Error: " . $error->getMessage();
} finally {
    echo PHP_EOL . "Calculation finished.";
}`,
        output: "Error: Parts must be greater than zero.\nCalculation finished.",
        notes: [
          "Catch specific exception classes first and reserve Throwable for top-level logging or cleanup.",
          "Use finally for work that must happen on every path, such as closing a file handle or releasing a lock."
        ],
        exercise: {
          question: "Which block always executes whether or not an exception is thrown?",
          codeSnippet: "try { run(); } catch (Exception $error) { handle($error); } ___ { cleanup(); }",
          correctAnswer: "finally",
          hint: "It means the cleanup block runs after try and catch."
        }
      },
      {
        heading: "Custom exceptions and exception chaining",
        description: [
          "Define a custom exception class for a domain failure so callers can catch it separately from unrelated errors. Extend RuntimeException when the failure should remain unchecked.",
          "When you wrap a lower-level error, pass the original as the third argument to the exception constructor. The previous exception is preserved and can be read with getPrevious()."
        ],
        code: `<?php
class PaymentException extends RuntimeException {}

function charge(int $amount): void {
    try {
        if ($amount <= 0) {
            throw new InvalidArgumentException("Amount must be positive.");
        }
    } catch (InvalidArgumentException $error) {
        throw new PaymentException("Payment could not be processed.", 0, $error);
    }
}

try {
    charge(0);
} catch (PaymentException $error) {
    echo $error->getMessage() . PHP_EOL;
    echo "Caused by: " . $error->getPrevious()?->getMessage();
}`,
        output: "Payment could not be processed.\nCaused by: Amount must be positive.",
        notes: [
          "Give custom exceptions a clear class name so catch blocks read like domain events.",
          "Never hide the original exception when wrapping; chaining keeps the debugging trail intact."
        ],
        exercise: {
          question: "Which method returns the wrapped exception passed to an exception constructor?",
          codeSnippet: "$original = $error->___();",
          correctAnswer: "getPrevious",
          hint: "The name starts with get and refers to the earlier exception."
        }
      },
      {
        heading: "Structured logging for production errors",
        description: [
          "Log messages should be easy for both humans and log tools to read. JSON entries with a timestamp, level, message, and context let a log aggregator filter and group failures.",
          "The error_log function accepts a destination type. Passing 3 as the second argument appends the message to the file path supplied as the third argument."
        ],
        code: `<?php
function logEvent(string $level, string $message, array $context = []): void {
    $entry = [
        "time" => date(DATE_ATOM),
        "level" => $level,
        "message" => $message,
        "context" => $context,
    ];
    error_log(json_encode($entry, JSON_UNESCAPED_SLASHES) . PHP_EOL, 3, __DIR__ . "/app.log");
}

try {
    throw new RuntimeException("Database unavailable");
} catch (Throwable $error) {
    logEvent("error", "Request failed", ["exception" => $error->getMessage()]);
    http_response_code(500);
    echo "Something went wrong. Please try again.";
}`,
        output: "Something went wrong. Please try again.",
        notes: [
          "Keep sensitive values such as passwords, tokens, and full personal data out of log context.",
          "A custom error handler registered with set_error_handler can convert warnings and notices into ErrorException objects that flow through the same exception handling."
        ],
        exercise: {
          question: "Which error_log destination type appends a message to a file path?",
          codeSnippet: "error_log($line, ___ , __DIR__ . \"/app.log\");",
          correctAnswer: "3",
          hint: "It is the single digit that means append to a file."
        }
      }
    ]
  })
];
