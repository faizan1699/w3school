import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const RUBY_CHAPTERS: Chapter[] = [
  {
    id: "ruby-intro",
    slug: "ruby-intro",
    title: "Ruby Introduction",
    section: "Ruby Tutorial",
    summary: "Write your first Ruby program and learn about local variables and dynamic typing.",
    content: [
      {
        heading: "Your first Ruby program",
        description: [
          "Ruby is a dynamic, object-oriented language designed to make code expressive and readable.",
          "The puts method writes a value followed by a newline. A simple Ruby script does not need a main function.",
        ],
        example: {
          title: "Hello, Ruby",
          code: `puts "Hello, Ruby!"`,
          output: "Hello, Ruby!",
        },
        exercise: {
          question: "Which method prints a value followed by a newline in Ruby?",
          codeSnippet: "___ \"Hello\"",
          correctAnswer: "puts",
          hint: "It is a short method name used for output.",
        },
      },
      {
        heading: "Variables and strings",
        description: [
          "A local variable starts with a lowercase letter or underscore. Ruby determines the value's type at runtime.",
          "Use string interpolation inside double-quoted strings to include an expression with the #{...} syntax.",
        ],
        example: {
          title: "Interpolate a variable",
          code: `name = "Mika"\nlessons = 3\nputs "#{name}: #{lessons} lessons"`,
          output: "Mika: 3 lessons",
        },
        exercise: {
          question: "Which characters begin a Ruby string interpolation expression?",
          codeSnippet: "\"Hello, ___name}\"",
          correctAnswer: "#{",
          hint: "A hash symbol followed by an opening brace.",
        },
      },
    ],
  },
  {
    id: "ruby-control-flow",
    slug: "ruby-control-flow",
    title: "Ruby Conditions and Iteration",
    section: "Ruby Tutorial",
    summary: "Use if expressions and each to make decisions and iterate over collections.",
    content: [
      {
        heading: "If and else",
        description: [
          "Ruby uses if and else to choose which block to run. The condition does not need parentheses.",
          "The end keyword closes the conditional block.",
        ],
        example: {
          title: "Check a score",
          code: `score = 82\nif score >= 60\n  puts "Pass"\nelse\n  puts "Try again"\nend`,
          output: "Pass",
        },
        exercise: {
          question: "Which keyword closes a Ruby if block?",
          codeSnippet: "if ready\n  puts \"Go\"\n___",
          correctAnswer: "end",
          hint: "It marks the end of the block.",
        },
      },
      {
        heading: "Iterate with each",
        description: [
          "The each method calls a block once for every item in a collection. Block parameters are placed between vertical bars.",
          "This pattern is commonly used to process arrays without managing an index manually.",
        ],
        example: {
          title: "Print array items",
          code: `languages = ["Ruby", "Go", "Rust"]\nlanguages.each do |language|\n  puts language\nend`,
          output: "Ruby\nGo\nRust",
        },
        exercise: {
          question: "Which method can iterate over each array element in Ruby?",
          codeSnippet: "items.___ do |item|",
          correctAnswer: "each",
          hint: "The method name means every one in turn.",
        },
      },
    ],
  },
  {
    id: "ruby-methods-arrays",
    slug: "ruby-methods-arrays",
    title: "Ruby Methods and Arrays",
    section: "Ruby Tutorial",
    summary: "Define reusable methods and use arrays to keep ordered collections of values.",
    content: [
      {
        heading: "Methods",
        description: [
          "Define a method with def and close it with end. Method parameters are listed in parentheses, though parentheses can often be omitted when calling methods.",
          "Ruby returns the last evaluated expression when no explicit return is used.",
        ],
        example: {
          title: "Return a doubled number",
          code: `def double(number)\n  number * 2\nend\n\nputs double(4)`,
          output: "8",
        },
        exercise: {
          question: "Which keyword starts a Ruby method definition?",
          codeSnippet: "___ greet(name)",
          correctAnswer: "def",
          hint: "It is short for define.",
        },
      },
      {
        heading: "Arrays",
        description: [
          "An Array stores an ordered collection of values and can grow or shrink as needed. Use square brackets to create one.",
          "Array indexes begin at zero, and length returns the number of items.",
        ],
        example: {
          title: "Read an array item",
          code: `languages = ["Ruby", "Go", "Rust"]\nputs languages[1]`,
          output: "Go",
        },
        exercise: {
          question: "What is the index of the first element in a Ruby array?",
          codeSnippet: "first = items[___]",
          correctAnswer: "0",
          hint: "Ruby arrays use zero-based indexing.",
        },
      },
    ],
  },
  createChapter({
    id: "ruby-blocks-modules",
    title: "Ruby Blocks & Modules",
    section: "Ruby Tutorial",
    summary: "Pass behavior into methods with blocks, yield values cleanly, and share reusable behavior with modules.",
    sections: [
      {
        heading: "Blocks, yield, and mixins",
        description: [
          "A block is a chunk of code passed to a method. Methods call it with yield or capture it explicitly with an ampersand parameter.",
          "Modules group methods and constants. Including a module adds its instance methods to a class as a mixin.",
          "Prefer each and other iterators over manual index loops when working with collections."
        ],
        code: `module Greetable
  def greeting
    "Hello, #{name}"
  end
end

class Student
  include Greetable
  attr_reader :name

  def initialize(name)
    @name = name
  end
end

student = Student.new("Ada")
puts student.greeting
[1, 2, 3].each { |number| print number * 2, " " }`,
        output: "Hello, Ada\n2 4 6 ",
        notes: [
          "Use do...end for multi-line blocks and braces for short single-line blocks.",
          "Module methods defined with self can be called directly without including the module."
        ],
        exercise: {
          question: "Which keyword runs the block passed to a Ruby method?",
          codeSnippet: "def twice\n  ___ * 2\nend",
          correctAnswer: "yield",
          hint: "It hands control to the caller's block."
        }
      }
    ]
  })
];
