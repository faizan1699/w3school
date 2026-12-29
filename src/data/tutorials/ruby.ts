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
  }),
  createChapter({
  "id": "ruby-testing",
  "title": "Ruby Testing with Minitest",
  "section": "Ruby Tutorial",
  "summary": "Write focused unit tests with Minitest assertions and run them from the command line.",
  "sections": [
    {
      "heading": "Unit tests and assertions",
      "description": [
        "Minitest ships with Ruby. Require minitest/autorun and define test classes that inherit from Minitest::Test.",
        "Each test method starts with test_ and uses assertions such as assert_equal and assert_nil.",
        "Run the file with ruby test_calculator.rb and read the summary to see failures and assertion counts."
      ],
      "code": "require \"minitest/autorun\"\n\nclass Calculator\n  def add(left, right)\n    left + right\n  end\nend\n\nclass TestCalculator < Minitest::Test\n  def setup\n    @calculator = Calculator.new\n  end\n\n  def test_adds_numbers\n    assert_equal 5, @calculator.add(2, 3)\n  end\nend",
      "output": "1 runs, 1 assertions, 0 failures, 0 errors",
      "notes": [
        "Use setup to create shared objects and teardown to release resources after each test.",
        "Test one behavior per method and give the test a name that explains the expected outcome."
      ],
      "exercise": {
        "question": "Which Minitest assertion checks that two values are equal?",
        "codeSnippet": "___ 5, calculator.add(2, 3)",
        "correctAnswer": "assert_equal",
        "hint": "The assertion name includes equal."
      }
    }
  ]
}),
  createChapter({
  "id": "ruby-classes",
  "title": "Ruby Classes, Objects & Attributes",
  "section": "Ruby Tutorial",
  "summary": "Model data with Ruby classes, constructors, attribute readers, and custom methods.",
  "sections": [
    {
      "heading": "Creating objects with classes",
      "description": [
        "A class groups instance variables and methods that describe one concept, while initialize sets up each new object.",
        "attr_reader creates getter methods, attr_writer creates setters, and attr_accessor creates both.",
        "Instance variables start with @ and remain available to every method on the same object."
      ],
      "code": "class Lesson\n  attr_reader :title, :minutes\n\n  def initialize(title, minutes)\n    @title = title\n    @minutes = minutes\n  end\n\n  def summary\n    \"#{title} takes #{minutes} minutes\"\n  end\nend\n\nlesson = Lesson.new(\"Classes\", 12)\nputs lesson.summary\nputs lesson.title",
      "output": "Classes takes 12 minutes\nClasses",
      "notes": [
        "Expose only the attributes callers need; use attr_reader instead of attr_accessor when values should not change.",
        "Keep methods focused on one behavior and let initialize validate or normalize the object's starting state."
      ],
      "exercise": {
        "question": "Which Ruby macro creates read-only getter methods for instance variables?",
        "codeSnippet": "class Lesson\n  ___ :title\nend",
        "correctAnswer": "attr_reader",
        "hint": "It creates readers rather than writers."
      }
    }
  ]
}),
  createChapter({
  "id": "ruby-metaprogramming",
  "title": "Ruby Metaprogramming Basics",
  "section": "Ruby Tutorial",
  "summary": "Define behavior at runtime with Ruby blocks, define_method, and dynamic class APIs.",
  "sections": [
    {
      "heading": "Code that writes code",
      "description": [
        "Ruby classes are open, and metaprogramming lets programs add methods or behavior while the application is running.",
        "define_method creates an instance method from a block, which is useful for repetitive generated APIs.",
        "send invokes a method by name and method_missing can handle unknown calls, but both should be used carefully to keep code discoverable."
      ],
      "code": "class Lesson\n  attr_reader :title\n\n  def initialize(title)\n    @title = title\n  end\n\n  def self.build(*titles)\n    titles.map { |title| new(title) }\n  end\n\n  define_method(:summary) do\n    \"#{title} is ready\"\n  end\nend\n\nlessons = Lesson.build(\"Blocks\", \"Modules\")\nputs lessons.map(&:summary)",
      "output": "Blocks is ready\nModules is ready",
      "notes": [
        "Prefer explicit methods when behavior is fixed; metaprogramming is most valuable for genuinely repetitive definitions.",
        "Document generated methods and keep method_missing implementations narrow and well tested."
      ],
      "exercise": {
        "question": "Which Ruby method defines an instance method from a block at runtime?",
        "codeSnippet": "class Lesson\n  ___(:summary) { title }\nend",
        "correctAnswer": "define_method",
        "hint": "It starts with define_ and takes a method name."
      }
    }
  ]
}),
  createChapter({
    id: "ruby-rails",
    title: "Ruby on Rails Basics",
    section: "Ruby Tutorial",
    summary: "Build a small Ruby on Rails feature with routes, controllers, ActiveRecord models, migrations, and ERB views.",
    sections: [
      {
        heading: "Routes and controllers",
        description: [
          "Rails follows the model-view-controller pattern. Routes map URLs to controller actions, and each action prepares data for a response.",
          "The resources helper generates RESTful routes for a model, while explicit actions such as index and show handle listing and detail pages."
        ],
        code: `# config/routes.rb
Rails.application.routes.draw do
  resources :lessons, only: [:index, :show, :new, :create]
  root "lessons#index"
end

# app/controllers/lessons_controller.rb
class LessonsController < ApplicationController
  def index
    @lessons = Lesson.order(:position)
  end

  def show
    @lesson = Lesson.find(params[:id])
  end
end`,
        output: "GET /lessons maps to LessonsController#index, while GET /lessons/:id maps to the show action with params[:id].",
        notes: [
          "Keep controllers thin by moving reusable business logic into models or service objects.",
          "Use strong parameters in create and update actions before passing input to ActiveRecord."
        ],
        exercise: {
          question: "Which routes helper defines standard index, show, new, and create routes for lessons?",
          codeSnippet: "___ :lessons, only: [:index, :show, :new, :create]",
          correctAnswer: "resources",
          hint: "Plural resources generate RESTful routes for a collection."
        }
      },
      {
        heading: "Models and migrations",
        description: [
          "ActiveRecord models map to database tables and provide validations, associations, and query methods.",
          "Migrations describe schema changes in Ruby so every environment can apply the same database structure."
        ],
        code: `# app/models/lesson.rb
class Lesson < ApplicationRecord
  validates :title, presence: true
  validates :slug, presence: true, uniqueness: true
end

# db/migrate/20260101000000_create_lessons.rb
class CreateLessons < ActiveRecord::Migration[7.1]
  def change
    create_table :lessons do |t|
      t.string :title, null: false
      t.string :slug, null: false
      t.integer :position, default: 0, null: false
      t.timestamps
    end

    add_index :lessons, :slug, unique: true
  end
end`,
        output: "Running bin/rails db:migrate creates the lessons table with a unique slug index and enables model validations.",
        notes: [
          "Add database constraints as well as model validations so invalid rows cannot be written by other processes.",
          "Use reversible migrations or write explicit up and down methods when a change cannot be reversed automatically."
        ],
        exercise: {
          question: "Which model method adds a presence check for the title attribute?",
          codeSnippet: "___ :title, presence: true",
          correctAnswer: "validates",
          hint: "It defines validation rules on a model attribute."
        }
      },
      {
        heading: "Views and forms",
        description: [
          "ERB templates mix HTML with Ruby code to render data prepared by the controller.",
          "The form_with helper builds a form that works with RESTful create and update routes, including CSRF protection."
        ],
        code: `<h1>Lessons</h1>
<ul>
  <% @lessons.each do |lesson| %>
    <li><%= link_to lesson.title, lesson %></li>
  <% end %>
</ul>

<%= form_with model: @lesson do |form| %>
  <div>
    <%= form.label :title %>
    <%= form.text_field :title %>
  </div>
  <%= form.submit "Save lesson" %>
<% end %>`,
        output: "The index page lists each lesson with a link, and the form submits a new lesson to LessonsController#create.",
        notes: [
          "Use <% %> for control flow and <%= %> for values that should appear in the HTML output.",
          "Move repeated markup into partials under app/views so index and edit pages can share the same form."
        ],
        exercise: {
          question: "Which Rails view helper generates a model-backed form with CSRF protection?",
          codeSnippet: "<%= ___(model: @lesson) do |form| %>",
          correctAnswer: "form_with",
          hint: "The helper name ends with _with."
        }
      }
    ]
  }),
  createChapter({
    id: "ruby-file-io-json-csv",
    title: "Ruby File I/O, JSON & CSV",
    section: "Ruby Tutorial",
    summary: "Read and write files safely, parse and generate JSON, and process CSV tables with Ruby's standard library.",
    sections: [
      {
        heading: "Reading and writing files safely",
        description: [
          "File.read loads a whole file into a string, while File.foreach yields lines one at a time for large logs or datasets. Pass an explicit UTF-8 encoding when text may cross platforms.",
          "File.open with a block closes the handle automatically even if an exception is raised. When replacing important configuration or data files, write to a temporary file and rename it into place."
        ],
        code: `path = "progress.txt"

File.open(path, "w") do |file|
  file.puts "Python: 12"
  file.puts "Ruby: 8"
end

File.foreach(path, chomp: true).with_index(1) do |line, number|
  puts "#{number}. #{line}"
end

puts File.read(path, encoding: "UTF-8").lines.count`,
        output: "1. Python: 12\n2. Ruby: 8\n2",
        notes: [
          "The block form of File.open guarantees that the handle is closed even when an exception occurs inside the block.",
          "Check File.exist? before reading optional files, and move a temporary file into place with FileUtils.mv when replacing data."
        ],
        exercise: {
          question: "Which method yields each line of a file without loading the whole file into memory?",
          codeSnippet: "File.___(path, chomp: true) { |line| puts line }",
          correctAnswer: "foreach",
          hint: "It is the line-by-line sibling of File.read."
        }
      },
      {
        heading: "Parsing and generating JSON",
        description: [
          "Require the json standard library, then use JSON.parse to turn a JSON string into Ruby arrays and hashes. Pass symbolize_names: true when you want hash keys as symbols.",
          "JSON.pretty_generate produces readable output for files and logs. Wrap parsing in rescue JSON::ParserError so malformed input produces a clear error instead of crashing."
        ],
        code: `require "json"

payload = '{"lesson":"JSON","completed":true,"scores":[88,92]}'
begin
  data = JSON.parse(payload, symbolize_names: true)
  data[:scores] << 95
  puts "#{data[:lesson]}: #{data[:scores].sum}"

  File.write("progress.json", JSON.pretty_generate(data))
  puts JSON.parse(File.read("progress.json"))["completed"]
rescue JSON::ParserError => error
  warn "Invalid JSON: #{error.message}"
end`,
        output: "JSON: 275\ntrue",
        notes: [
          "JSON.parse accepts only strict JSON: keys and strings need double quotes, and trailing commas are not allowed.",
          "Ruby objects need an explicit to_json implementation or a JSON library integration before they can be serialized directly."
        ],
        exercise: {
          question: "Which JSON method parses a string into Ruby hashes and arrays?",
          codeSnippet: "data = JSON.___(payload, symbolize_names: true)",
          correctAnswer: "parse",
          hint: "It is the opposite of generate."
        }
      },
      {
        heading: "Working with CSV tables",
        description: [
          "The csv standard library reads and writes comma-separated rows. CSV.foreach with headers: true yields CSV::Row objects that you can query by header name.",
          "converters: :numeric converts numeric fields automatically, while CSV.generate builds CSV text from rows. Use col_sep: \";\" when regional spreadsheets expect semicolon-separated files."
        ],
        code: `require "csv"

File.write("lessons.csv", <<~CSV)
  title,seconds,completed
  Python Basics,420,true
  Ruby Blocks,360,false
CSV

total = 0
CSV.foreach("lessons.csv", headers: true, converters: :numeric) do |row|
  total += row["seconds"]
  puts "#{row["title"]}: #{row["completed"]}"
end

puts "Total seconds: #{total}"`,
        output: "Python Basics: true\nRuby Blocks: false\nTotal seconds: 780",
        notes: [
          "Header names are case-sensitive and must match the CSV file exactly; strip whitespace from untrusted headers when needed.",
          "Avoid building CSV by joining with commas manually, since quoting fields that contain commas or newlines is easy to get wrong."
        ],
        exercise: {
          question: "Which option makes CSV.foreach yield rows indexed by the header row?",
          codeSnippet: "CSV.foreach(\"lessons.csv\", ___ : true) do |row|",
          correctAnswer: "headers",
          hint: "It names the first line that labels each column."
        }
      }
    ]
  })
];
