import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const CSHARP_CHAPTERS: Chapter[] = [
  {
    id: "csharp-intro",
    slug: "csharp-intro",
    title: "C# Introduction",
    section: "C# Tutorial",
    summary: "Learn the basic structure of a C# program, console output, and strongly typed variables.",
    content: [
      {
        heading: "Your first C# program",
        description: [
          "C# is a modern, statically typed language in the .NET ecosystem. It is used for web services, desktop apps, games, and many other applications.",
          "A console application can write text with Console.WriteLine. The using directive makes the System namespace available by its short name.",
        ],
        example: {
          title: "Hello, C#",
          code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        Console.WriteLine("Hello, C#!");\n    }\n}`,
          output: "Hello, C#!",
        },
        exercise: {
          question: "Which method writes a line of text to the C# console?",
          codeSnippet: "Console.___(\"Hello\");",
          correctAnswer: "WriteLine",
          hint: "It writes text and then moves to a new line.",
        },
      },
      {
        heading: "Variables and types",
        description: [
          "C# variables have a type such as int, double, string, or bool. Use var when the compiler can infer the type from the assigned value.",
          "A variable declared with var is still statically typed; its type is determined at compile time.",
        ],
        example: {
          title: "Declare and print values",
          code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        string name = "Mina";\n        int lessons = 3;\n        Console.WriteLine($"{name}: {lessons} lessons");\n    }\n}`,
          output: "Mina: 3 lessons",
        },
        exercise: {
          question: "Which C# type is commonly used to store a whole number?",
          codeSnippet: "___ count = 5;",
          correctAnswer: "int",
          hint: "It is short for integer.",
        },
      },
    ],
  },
  {
    id: "csharp-control-flow",
    slug: "csharp-control-flow",
    title: "C# Conditions and Loops",
    section: "C# Tutorial",
    summary: "Use if statements and for loops to make decisions and repeat work in C#.",
    content: [
      {
        heading: "If and else",
        description: [
          "Use if to run a block when a boolean expression is true, and else for the alternative case.",
          "Comparison operators such as >= and == produce boolean values that can be used as conditions.",
        ],
        example: {
          title: "Check a score",
          code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        int score = 82;\n        if (score >= 60)\n            Console.WriteLine("Pass");\n        else\n            Console.WriteLine("Try again");\n    }\n}`,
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
          "A for loop repeats while its condition is true. Its header can initialize a counter, test a condition, and update the counter.",
          "Use Console.WriteLine inside a loop to print each value on its own line.",
        ],
        example: {
          title: "Count from one to three",
          code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        for (int i = 1; i <= 3; i++)\n            Console.WriteLine(i);\n    }\n}`,
          output: "1\n2\n3",
        },
        exercise: {
          question: "Which keyword begins a counted loop in C#?",
          codeSnippet: "___ (int i = 0; i < 3; i++) { }",
          correctAnswer: "for",
          hint: "It introduces a loop with initialization, condition, and update.",
        },
      },
    ],
  },
  {
    id: "csharp-methods-collections",
    slug: "csharp-methods-collections",
    title: "C# Methods and Lists",
    section: "C# Tutorial",
    summary: "Create reusable methods and use List<T> when a collection needs to grow.",
    content: [
      {
        heading: "Methods and return values",
        description: [
          "A method groups reusable logic. Its signature includes a return type, name, and any typed parameters.",
          "Use return to send a result to the caller. A void method performs work without returning a value.",
        ],
        example: {
          title: "A method that doubles a number",
          code: `using System;\n\nclass Program\n{\n    static int Double(int value)\n    {\n        return value * 2;\n    }\n\n    static void Main()\n    {\n        Console.WriteLine(Double(4));\n    }\n}`,
          output: "8",
        },
        exercise: {
          question: "Which keyword declares a method that does not return a value?",
          codeSnippet: "___ PrintMessage() { }",
          correctAnswer: "void",
          hint: "The keyword means the method returns no value.",
        },
      },
      {
        heading: "Lists",
        description: [
          "List<T> is a resizable collection in the System.Collections.Generic namespace. The type argument specifies which kind of values it stores.",
          "Use Add to append an item and Count to get the number of items.",
        ],
        example: {
          title: "Add items to a list",
          code: `using System;\nusing System.Collections.Generic;\n\nclass Program\n{\n    static void Main()\n    {\n        var languages = new List<string> { "C#", "Go" };\n        languages.Add("Rust");\n        Console.WriteLine(languages.Count);\n    }\n}`,
          output: "3",
        },
        exercise: {
          question: "Which method adds an item to a C# List<T>?",
          codeSnippet: "languages.___(\"Rust\");",
          correctAnswer: "Add",
          hint: "The method name describes adding an item.",
        },
      },
    ],
  },
  createChapter({
    id: "csharp-linq",
    title: "C# LINQ Queries",
    section: "C# Tutorial",
    summary: "Query arrays, lists, and other collections with LINQ operators such as Where, Select, OrderBy, and Any.",
    sections: [
      {
        heading: "Filtering and projecting collections",
        description: [
          "LINQ is available through the System.Linq namespace and works with any IEnumerable<T>.",
          "Where filters a sequence, while Select transforms each item into a new shape.",
          "LINQ queries are lazy: they run when you iterate the result or call ToList()."
        ],
        code: `using System;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        int[] scores = { 42, 78, 91, 65 };\n        var passed = scores\n            .Where(score => score >= 75)\n            .OrderByDescending(score => score)\n            .ToList();\n        Console.WriteLine(string.Join(", ", passed));\n    }\n}`,
        output: "91, 78",
        notes: [
          "Use Any() to check whether at least one item matches and All() to check every item.",
          "Call ToList() when you need to evaluate the query once and reuse the materialized results."
        ],
        exercise: {
          question: "Which LINQ operator keeps only items that match a condition?",
          codeSnippet: "var high = scores.___(score => score > 80);",
          correctAnswer: "Where",
          hint: "It filters a sequence."
        }
      }
    ]
  }),
  createChapter({
  "id": "csharp-async",
  "title": "C# Async / Await",
  "section": "C# Tutorial",
  "summary": "Write non-blocking C# code with Task, async methods, and await without freezing the calling thread.",
  "sections": [
    {
      "heading": "Awaiting asynchronous work",
      "description": [
        "Mark a method async when it uses await. The method returns a Task or Task<T> so callers can wait for completion.",
        "await pauses the current method without blocking the thread, allowing other work to continue.",
        "Use Task.WhenAll when several independent operations can run at the same time."
      ],
      "code": "using System;\nusing System.Threading.Tasks;\n\nclass Program\n{\n    static async Task<string> LoadUserAsync()\n    {\n        await Task.Delay(500);\n        return \"Ada\";\n    }\n\n    static async Task Main()\n    {\n        string user = await LoadUserAsync();\n        Console.WriteLine(\"Loaded: \" + user);\n    }\n}",
      "output": "Loaded: Ada",
      "notes": [
        "Avoid async void except for event handlers because callers cannot await or catch its errors.",
        "Pass CancellationToken to long-running operations so users can cancel them."
      ],
      "exercise": {
        "question": "Which keyword waits for an asynchronous Task to finish?",
        "codeSnippet": "string user = ___ LoadUserAsync();",
        "correctAnswer": "await",
        "hint": "It appears before the asynchronous call."
      }
    }
  ]
}),
  createChapter({
  "id": "csharp-testing-xunit",
  "title": "C# Unit Testing with xUnit",
  "section": "C# Tutorial",
  "summary": "Write repeatable C# unit tests with xUnit facts, theories, and assertions.",
  "sections": [
    {
      "heading": "Facts, theories, and assertions",
      "description": [
        "xUnit discovers public test classes and methods marked with attributes such as [Fact] and [Theory].",
        "A fact runs once, while a theory runs once for each row of [InlineData] values supplied to the method.",
        "Assert methods compare actual results with expected values; a failing assertion marks the test as failed."
      ],
      "code": "using Xunit;\n\npublic class Calculator\n{\n    public int Add(int left, int right) => left + right;\n}\n\npublic class CalculatorTests\n{\n    [Fact]\n    public void Add_ReturnsSum()\n    {\n        var calculator = new Calculator();\n        Assert.Equal(5, calculator.Add(2, 3));\n    }\n\n    [Theory]\n    [InlineData(1, 2, 3)]\n    [InlineData(-1, 1, 0)]\n    public void Add_WorksForSeveralInputs(int a, int b, int expected)\n    {\n        Assert.Equal(expected, new Calculator().Add(a, b));\n    }\n}",
      "output": "Passed! - Failed: 0, Passed: 3, Skipped: 0",
      "notes": [
        "Test observable behavior through public methods instead of reaching into private implementation details.",
        "Run dotnet test locally and in CI so regressions are caught before merging a change."
      ],
      "exercise": {
        "question": "Which xUnit attribute marks a parameterized test that receives InlineData?",
        "codeSnippet": "[___]\n[InlineData(1, 2, 3)]\npublic void Add_Works(int a, int b, int expected) { }",
        "correctAnswer": "Theory",
        "hint": "It describes a test that runs for multiple data cases."
      }
    }
  ]
}),
  createChapter({
  "id": "csharp-minimal-api",
  "title": "C# ASP.NET Core Minimal APIs",
  "section": "C# Tutorial",
  "summary": "Build a small HTTP API with ASP.NET Core minimal endpoints and typed results.",
  "sections": [
    {
      "heading": "Map routes directly to handlers",
      "description": [
        "Minimal APIs map HTTP methods and route patterns directly to delegates, which keeps small services compact.",
        "MapGet handles reads, MapPost handles creates, and Results helpers return status codes with consistent response bodies.",
        "Services, validation, and logging can be registered in the builder and injected into endpoint handlers."
      ],
      "code": "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\nvar lessons = new List<string> { \"C#\", \"ASP.NET Core\" };\n\napp.MapGet(\"/lessons\", () => lessons);\napp.MapPost(\"/lessons\", (string title) =>\n{\n    lessons.Add(title);\n    return Results.Created($\"/lessons/{lessons.Count}\", title);\n});\n\napp.Run();",
      "output": "GET /lessons returns the list; POST /lessons adds a title and returns 201 Created.",
      "notes": [
        "Use route groups and endpoint filters as the API grows instead of putting every handler in one file.",
        "Return typed results and validate request bodies before changing persistent state."
      ],
      "exercise": {
        "question": "Which method maps an HTTP GET endpoint in an ASP.NET Core minimal API?",
        "codeSnippet": "app.___(\"/lessons\", () => lessons);",
        "correctAnswer": "MapGet",
        "hint": "It combines Map with the HTTP method name."
      }
    }
  ]
}),
  createChapter({
    id: "csharp-ef-core",
    title: "C# Data Access with EF Core",
    section: "C# Tutorial",
    summary: "Model entities and query relational data in C# with Entity Framework Core, DbContext, LINQ, and migrations.",
    sections: [
      {
        heading: "Model and DbContext",
        description: [
          "Entity Framework Core maps C# classes to database tables and tracks changes to objects loaded through a DbContext.",
          "Define entity properties as normal C# properties and expose each table through a DbSet on your context class."
        ],
        code: `using Microsoft.EntityFrameworkCore;

public class Lesson
{
  public int Id { get; set; }
  public string Title { get; set; } = string.Empty;
  public string Slug { get; set; } = string.Empty;
  public int Order { get; set; }
}

public class AppDbContext : DbContext
{
  public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

  public DbSet<Lesson> Lessons => Set<Lesson>();
}`,
        output: "EF Core can create a Lessons table from the Lesson entity and open a session through AppDbContext.",
        notes: [
          "Keep DbContext registrations in dependency injection with AddDbContext and a scoped lifetime.",
          "DbContext is not thread-safe, so do not share one instance across parallel requests."
        ],
        exercise: {
          question: "Which EF Core type represents a queryable table on a DbContext?",
          codeSnippet: "public ___<Lesson> Lessons => Set<Lesson>();",
          correctAnswer: "DbSet",
          hint: "Its name combines Db and Set."
        }
      },
      {
        heading: "Querying and saving data",
        description: [
          "LINQ queries against a DbSet are translated into SQL and executed when you enumerate or await the query.",
          "Add new entities to a DbSet, update tracked properties, and call SaveChangesAsync to persist all pending changes in one transaction."
        ],
        code: `await using var db = new AppDbContext(options);

var lessons = await db.Lessons
  .Where(lesson => lesson.Order >= 2)
  .OrderBy(lesson => lesson.Order)
  .ToListAsync();

db.Lessons.Add(new Lesson
{
  Title = "EF Core",
  Slug = "ef-core",
  Order = 3
});

await db.SaveChangesAsync();`,
        output: "The query loads matching lessons in order, and SaveChangesAsync inserts the new lesson row into the database.",
        notes: [
          "Use AsNoTracking for read-only queries that do not need change tracking.",
          "Call ToListAsync only when you need the full list; keep filtering and paging in the database query."
        ],
        exercise: {
          question: "Which method persists pending inserts and updates in EF Core?",
          codeSnippet: "await db.___Async();",
          correctAnswer: "SaveChanges",
          hint: "It saves all changes tracked by the context."
        }
      },
      {
        heading: "Migrations and relationships",
        description: [
          "Migrations record model changes as code so you can review and apply schema updates consistently.",
          "Configure relationships in OnModelCreating or with conventions, then generate a migration and update the database from the command line."
        ],
        code: `public class Course
{
  public int Id { get; set; }
  public string Title { get; set; } = string.Empty;
  public ICollection<Lesson> Lessons { get; set; } = new List<Lesson>();
}

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
  modelBuilder.Entity<Course>()
    .HasMany(course => course.Lessons)
    .WithOne(lesson => lesson.Course)
    .HasForeignKey(lesson => lesson.CourseId);
}

// dotnet ef migrations add AddCourses
// dotnet ef database update`,
        output: "A migration adds the Courses table and CourseId foreign key, then the update command applies the schema change.",
        notes: [
          "Review generated migrations before applying them, especially when renaming or dropping columns.",
          "Use Include when loading a relationship you plan to read, and enable lazy loading only when it fits your design."
        ],
        exercise: {
          question: "Which fluent API method configures the one-to-many side of a relationship?",
          codeSnippet: "modelBuilder.Entity<Course>().___(course => course.Lessons)",
          correctAnswer: "HasMany",
          hint: "It is the opposite of HasOne."
        }
      }
    ]
  }),
  createChapter({
    id: "csharp-dependency-injection",
    title: "C# Dependency Injection with .NET",
    section: "C# Tutorial",
    summary: "Register services in the built-in container, choose lifetimes deliberately, and inject dependencies through constructors.",
    sections: [
      {
        heading: "Registering and resolving services",
        description: [
          "ASP.NET Core includes a built-in dependency injection container. Register interfaces and implementations on builder.Services before calling builder.Build().",
          "Minimal API handlers and controller constructors receive dependencies automatically. Prefer constructor or parameter injection over manually creating services with new."
        ],
        code: `using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IClock, SystemClock>();

var app = builder.Build();

app.MapGet("/health", (IClock clock) => new
{
    status = "ok",
    checkedAt = clock.UtcNow
});

app.Run();

public interface IClock
{
    DateTime UtcNow { get; }
}

public sealed class SystemClock : IClock
{
    public DateTime UtcNow => DateTime.UtcNow;
}`,
        output: "GET /health returns JSON with status ok and an ISO timestamp supplied by the injected IClock implementation.",
        notes: [
          "Resolving an unregistered service throws at runtime, so keep registrations close to the startup code that owns them.",
          "Injecting IClock makes handlers easier to test because tests can register a fixed clock instead of depending on the system time."
        ],
        exercise: {
          question: "Which method registers one shared implementation for the entire application lifetime?",
          codeSnippet: "builder.Services.___<IClock, SystemClock>();",
          correctAnswer: "AddSingleton",
          hint: "The lifetime name means a single instance is created."
        }
      },
      {
        heading: "Choosing service lifetimes",
        description: [
          "Singleton creates one instance for the application, Scoped creates one per request or explicit scope, and Transient creates a new instance every time it is resolved.",
          "Entity Framework DbContext is scoped. Never inject a scoped service into a singleton because the singleton would capture a dependency that is disposed after the first request."
        ],
        code: `using Microsoft.Extensions.DependencyInjection;

var services = new ServiceCollection();
services.AddSingleton<AppInfo>();
services.AddScoped<RequestContext>();
services.AddTransient<IFormatter, CsvFormatter>();

using var provider = services.BuildServiceProvider();
using var scope = provider.CreateScope();

var first = scope.ServiceProvider.GetRequiredService<RequestContext>();
var second = scope.ServiceProvider.GetRequiredService<RequestContext>();
var formatter1 = scope.ServiceProvider.GetRequiredService<IFormatter>();
var formatter2 = scope.ServiceProvider.GetRequiredService<IFormatter>();

Console.WriteLine(ReferenceEquals(first, second));
Console.WriteLine(ReferenceEquals(formatter1, formatter2));

public sealed class AppInfo { }
public sealed class RequestContext { }
public interface IFormatter { }
public sealed class CsvFormatter : IFormatter { }`,
        output: "True\nFalse",
        notes: [
          "Resolve scoped services from the current request or from an explicit IServiceScope; never store them in a singleton field.",
          "Transient services can be created many times, so they are best for lightweight stateless helpers."
        ],
        exercise: {
          question: "Which lifetime creates one instance per request or scope?",
          codeSnippet: "services.Add___<RequestContext>();",
          correctAnswer: "Scoped",
          hint: "It matches the lifetime of an HTTP request."
        }
      },
      {
        heading: "Factory registrations and testable dependencies",
        description: [
          "Factory overloads let you build a service from other resolved services or runtime configuration when simple type mapping is not enough.",
          "Injecting abstractions such as TimeProvider keeps time-dependent code deterministic in tests. Register the real implementation in production and a fake in tests."
        ],
        code: `using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddScoped<IReportService>(sp =>
{
    var time = sp.GetRequiredService<TimeProvider>();
    return new ReportService(time);
});

var app = builder.Build();
app.MapGet("/report", (IReportService reports) => reports.Build());

app.Run();

public interface IReportService
{
    string Build();
}

public sealed class ReportService(TimeProvider time) : IReportService
{
    public string Build() => $"Report generated at {time.GetUtcNow():O}";
}`,
        output: "GET /report returns text containing the report generated timestamp from the injected TimeProvider.",
        notes: [
          "Prefer constructor injection when possible; factory registrations are most useful when a constructor needs runtime values or manual composition.",
          "Register TimeProvider.System in production and replace it with a fake TimeProvider in tests to control the current time."
        ],
        exercise: {
          question: "Which built-in .NET abstraction should be registered for testable access to the current time?",
          codeSnippet: "builder.Services.AddSingleton(___.System);",
          correctAnswer: "TimeProvider",
          hint: "It is the .NET 8 abstraction with a System property for production time."
        }
      }
    ]
  })
];
