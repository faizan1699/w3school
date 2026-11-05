import { Chapter } from "@/types/tutorial";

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
];
