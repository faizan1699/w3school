import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const R_CHAPTERS: Chapter[] = [
  {
    id: "r-intro",
    slug: "r-intro",
    title: "R Introduction",
    section: "R Tutorial",
    summary: "Write your first R commands and work with values, names, and comments.",
    content: [
      {
        heading: "Your first R command",
        description: [
          "R is a language for statistical computing, data analysis, and visualization. You can run commands in the R console or save them in an R script.",
          "Use print() to display a value. Text is written between matching quotation marks.",
        ],
        example: {
          title: "Print a greeting",
          code: `print("Hello, R!")`,
          output: "[1] \"Hello, R!\"",
        },
        exercise: {
          question: "Which function prints a value in R?",
          codeSnippet: "___(\"Hello\")",
          correctAnswer: "print",
          hint: "It is the same word used to describe sending something to the console.",
        },
      },
      {
        heading: "Comments and expressions",
        description: [
          "A hash symbol (#) starts a comment. R ignores the rest of that line, so comments can explain what a script is doing.",
          "R evaluates arithmetic expressions using the usual operators, including +, -, *, and /.",
        ],
        example: {
          title: "Calculate a total",
          code: `# Add two values\nitems <- 4 + 3\nprint(items)`,
          output: "[1] 7",
        },
        exercise: {
          question: "Which symbol starts a single-line comment in R?",
          codeSnippet: "___ This is a comment",
          correctAnswer: "#",
          hint: "It is also called a hash or number sign.",
        },
      },
    ],
  },
  {
    id: "r-variables",
    slug: "r-variables",
    title: "R Variables and Data Types",
    section: "R Tutorial",
    summary: "Assign values to names and inspect common R data types.",
    content: [
      {
        heading: "Assigning values",
        description: [
          "The assignment operator <- binds a value to a name. The equals sign can also assign values, but <- is common in R scripts.",
          "Variable names should describe the value they hold. R is case-sensitive, so total and Total are different names.",
        ],
        example: {
          title: "Create a variable",
          code: `course_name <- "R basics"\nlesson_count <- 4\nprint(course_name)`,
          output: "[1] \"R basics\"",
        },
        exercise: {
          question: "Which operator is commonly used to assign a value in R?",
          codeSnippet: "score ___ 100",
          correctAnswer: "<-",
          hint: "It is an arrow pointing from the value toward the name.",
        },
      },
      {
        heading: "Inspecting values",
        description: [
          "R has logical, numeric, character, and other vector types. Use class() to check an object's class and typeof() to inspect its underlying type.",
          "Use is.character() or is.numeric() when a script needs to test the kind of value it received.",
        ],
        example: {
          title: "Check a value's class",
          code: `temperature <- 21.5\nclass(temperature)`,
          output: "[1] \"numeric\"",
        },
        exercise: {
          question: "Which function reports the class of an R object?",
          codeSnippet: "___(temperature)",
          correctAnswer: "class",
          hint: "It is also the everyday word for a category of things.",
        },
      },
    ],
  },
  {
    id: "r-vectors",
    slug: "r-vectors",
    title: "R Vectors and Functions",
    section: "R Tutorial",
    summary: "Create vectors, select their elements, and write reusable functions.",
    content: [
      {
        heading: "Create and select vector values",
        description: [
          "A vector stores an ordered sequence of values. Use c() to combine values into a vector.",
          "R uses one-based indexing: the first item is at position 1. Square brackets select elements by position.",
        ],
        example: {
          title: "Select a vector element",
          code: `scores <- c(72, 85, 91)\nscores[2]`,
          output: "[1] 85",
        },
        exercise: {
          question: "Which function combines values into a vector?",
          codeSnippet: "numbers <- ___(2, 4, 6)",
          correctAnswer: "c",
          hint: "The function name is a single letter meaning combine.",
        },
      },
      {
        heading: "Write a function",
        description: [
          "Use function() to define a function and give its parameters names. The final evaluated expression is returned automatically.",
          "Call the function by writing its name followed by parentheses and the argument values.",
        ],
        example: {
          title: "Double a number",
          code: `double <- function(value) {\n  value * 2\n}\ndouble(6)`,
          output: "[1] 12",
        },
        exercise: {
          question: "Which keyword creates an R function?",
          codeSnippet: "double <- ___(value) { value * 2 }",
          correctAnswer: "function",
          hint: "It names the reusable block of code.",
        },
      },
    ],
  },
  {
    id: "r-data-frames",
    slug: "r-data-frames",
    title: "R Data Frames",
    section: "R Tutorial",
    summary: "Organize related values in columns and select data from a data frame.",
    content: [
      {
        heading: "Build a data frame",
        description: [
          "A data frame stores tabular data in named columns. Each column has the same number of rows.",
          "Use data.frame() to combine vectors into a table, then inspect it by evaluating its name or calling head().",
        ],
        example: {
          title: "Create a small table",
          code: `students <- data.frame(\n  name = c("Ari", "Bo"),\n  score = c(88, 94)\n)\nhead(students)`,
          output: "  name score\n1  Ari    88\n2   Bo    94",
        },
        exercise: {
          question: "Which function creates a basic tabular data frame?",
          codeSnippet: "students <- ___(name = c(\"Ari\"))",
          correctAnswer: "data.frame",
          hint: "The function name describes a frame of data.",
        },
      },
      {
        heading: "Select columns and rows",
        description: [
          "Use the dollar sign followed by a column name to select a column, such as students$score.",
          "Square brackets can select rows and columns together. A comma separates the row selection from the column selection.",
        ],
        example: {
          title: "Read a column",
          code: `students <- data.frame(name = c("Ari", "Bo"), score = c(88, 94))\nstudents$score`,
          output: "[1] 88 94",
        },
        exercise: {
          question: "Which operator selects a named column from a data frame?",
          codeSnippet: "students___score",
          correctAnswer: "$",
          hint: "It is the symbol used to refer to a column by name.",
        },
      },
    ],
  },
  createChapter({
    id: "r-data-wrangling",
    title: "R Data Wrangling with dplyr",
    section: "R Tutorial",
    summary: "Filter, sort, group, and summarize data frames with the dplyr verbs from the tidyverse.",
    sections: [
      {
        heading: "Filtering and summarizing data",
        description: [
          "The dplyr package provides readable verbs such as filter(), arrange(), mutate(), group_by(), and summarise().",
          "The pipe operator passes the result of one step into the next, so a data pipeline reads from top to bottom.",
          "Set na.rm = TRUE in summary functions when missing values should be ignored."
        ],
        code: `library(dplyr)\n\nsales <- data.frame(region = c("North", "South", "North"), amount = c(120, 80, 150))\n\nsummary <- sales %>%\n  filter(amount >= 100) %>%\n  group_by(region) %>%\n  summarise(total = sum(amount), orders = n())\n\nprint(summary)`,
        output: "region total orders\nNorth  270   2",
        notes: [
          "Use select() to keep only the columns needed for a report.",
          "mutate() adds or replaces a column without changing the original data frame unless you assign it."
        ],
        exercise: {
          question: "Which dplyr verb keeps only rows that meet a condition?",
          codeSnippet: "sales %>%\n  ___ (amount >= 100)",
          correctAnswer: "filter",
          hint: "It works like a row-level WHERE clause."
        }
      }
    ]
  }),
  createChapter({
  "id": "r-visualization",
  "title": "R Data Visualization with ggplot2",
  "section": "R Tutorial",
  "summary": "Build clear charts in R with ggplot2 aesthetics, geoms, facets, and labels.",
  "sections": [
    {
      "heading": "Building layered charts with ggplot2",
      "description": [
        "ggplot2 charts start with a data frame and an aes() mapping that connects columns to visual properties such as x, y, and fill.",
        "Add geoms like geom_col() or geom_point() with the + operator to draw marks from the mapped data.",
        "Use labs() to label the chart clearly and theme_minimal() to remove distracting background elements."
      ],
      "code": "library(ggplot2)\n\nscores <- data.frame(\n  language = c(\"R\", \"Python\", \"JavaScript\"),\n  score = c(88, 94, 81)\n)\n\nggplot(scores, aes(x = language, y = score, fill = language)) +\n  geom_col(show.legend = FALSE) +\n  labs(\n    title = \"Quiz scores by language\",\n    x = \"Language\",\n    y = \"Score\"\n  ) +\n  theme_minimal()",
      "output": "A bar chart with one column per language and scores scaled on the y-axis.",
      "notes": [
        "Every layer inherits the data and aesthetics from ggplot() unless it defines its own.",
        "Use facet_wrap() to split one chart into small multiples, and ggsave() to export the final plot."
      ],
      "exercise": {
        "question": "Which ggplot2 function maps data columns to visual properties such as x and fill?",
        "codeSnippet": "ggplot(scores, ___(x = language, y = score)) + geom_col()",
        "correctAnswer": "aes",
        "hint": "It is short for aesthetics."
      }
    }
  ]
}),
  createChapter({
  "id": "r-shiny",
  "title": "R Interactive Dashboards with Shiny",
  "section": "R Tutorial",
  "summary": "Build reactive R dashboards with Shiny inputs, outputs, and server-side calculations.",
  "sections": [
    {
      "heading": "Reactive inputs and outputs",
      "description": [
        "A Shiny app has a ui object that describes the page and a server function that reacts to input changes.",
        "Inputs have IDs, and outputs read those IDs through the input object to produce updated HTML, text, tables, or plots.",
        "Reactive expressions cache shared calculations so multiple outputs can reuse the same result without recomputing it unnecessarily."
      ],
      "code": "library(shiny)\n\nui <- fluidPage(\n  titlePanel(\"Lesson progress\"),\n  sidebarLayout(\n    sidebarPanel(\n      sliderInput(\"completed\", \"Lessons completed\", 0, 20, 8)\n    ),\n    mainPanel(\n      textOutput(\"summary\")\n    )\n  )\n)\n\nserver <- function(input, output) {\n  output$summary <- renderText({\n    paste(\"You completed\", input$completed, \"of 20 lessons.\")\n  })\n}\n\nshinyApp(ui, server)",
      "output": "A dashboard with a slider; moving it updates the summary text without reloading the page.",
      "notes": [
        "Keep the ui declarative and move data preparation into reactive expressions or the server function.",
        "Shiny apps can be deployed to shinyapps.io, Posit Connect, or a Shiny Server installation."
      ],
      "exercise": {
        "question": "Which Shiny function renders dynamic text output?",
        "codeSnippet": "output$summary <- ___ ({ paste(\"Ready\") })",
        "correctAnswer": "renderText",
        "hint": "It pairs with textOutput."
      }
    }
  ]
}),
  createChapter(  {
    "id": "r-statistics",
    "title": "R Statistical Inference & Hypothesis Testing",
    "section": "R Tutorial",
    "summary": "Summarize samples, run common hypothesis tests in R, and interpret p-values and confidence intervals responsibly.",
    "sections": [
      {
        "heading": "Descriptive statistics and sampling uncertainty",
        "description": [
          "Inference uses a sample to estimate a population parameter, and standard errors quantify how much an estimate would vary across repeated samples.",
          "Use mean(), sd(), quantile(), and table() to summarize numeric and categorical variables before running any test.",
          "A confidence interval gives a plausible range for the population parameter; narrower intervals usually require larger samples or less variability."
        ],
        "code": "scores <- c(72, 68, 81, 75, 89, 77, 74, 84, 70, 79)\nn <- length(scores)\nestimate <- mean(scores)\nstandard_error <- sd(scores) / sqrt(n)\nmargin <- qt(0.975, df = n - 1) * standard_error\ninterval <- c(estimate - margin, estimate + margin)\n\ncat(\"Mean:\", round(estimate, 2), \"\\n\")\ncat(\"95% CI:\", round(interval, 2), \"\\n\")",
        "output": "Mean: 76.9 \n95% CI: 72.25 81.55",
        "notes": [
          "Check distributions and outliers before choosing summary statistics; the mean alone can hide skewed or multimodal data.",
          "Report sample size and variability alongside estimates so readers can judge uncertainty."
        ],
        "exercise": {
          "question": "Which R function multiplies a standard error by a critical t value to form a margin of error?",
          "codeSnippet": "margin <- ___(0.975, df = n - 1) * standard_error",
          "correctAnswer": "qt",
          "hint": "It returns quantiles of the t distribution."
        }
      },
      {
        "heading": "Running and interpreting hypothesis tests",
        "description": [
          "Formulate null and alternative hypotheses before looking at data; the null usually states no difference or no relationship.",
          "Use t.test for comparing means, prop.test for proportions, and cor.test for correlation; each returns a test statistic, p-value, and interval or estimate.",
          "A small p-value is evidence against the null under the model's assumptions, not the probability that the null is true or the size of the effect."
        ],
        "code": "control <- c(70, 72, 74, 71, 73, 75, 69, 72)\ntreatment <- c(81, 84, 79, 83, 85, 82, 80, 82)\n\nresult <- t.test(treatment, control, var.equal = FALSE)\neffect <- mean(treatment) - mean(control)\ncat(\"Observed difference:\", round(effect, 2), \"\\n\")\nif (result$p.value < 0.05) {\n  cat(\"Reject the null hypothesis at alpha = 0.05\\n\")\n} else {\n  cat(\"Fail to reject the null hypothesis at alpha = 0.05\\n\")\n}",
        "output": "Observed difference: 10 \nReject the null hypothesis at alpha = 0.05",
        "notes": [
          "Statistical significance does not imply practical importance; report effect size and confidence interval with the p-value.",
          "Check test assumptions such as independence, approximate normality for small samples, and appropriate sampling design."
        ],
        "exercise": {
          "question": "Which R function compares the means of two numeric samples?",
          "codeSnippet": "result <- ___(treatment, control, var.equal = FALSE)",
          "correctAnswer": "t.test",
          "hint": "Its name combines the t statistic with test."
        }
      }
    ]
  }),
  createChapter({
    id: "r-dates-times",
    title: "R Dates, Times & Time Zones",
    section: "R Tutorial",
    summary: "Parse dates, perform calendar arithmetic, format timestamps, and handle time zones safely in R.",
    sections: [
      {
        heading: "Parsing and formatting dates",
        description: [
          "Use as.Date to convert ISO date text such as 2026-01-15 into a Date object, or pass a format string with %Y, %m, and %d for other layouts.",
          "format turns a Date back into display text; use %Y-%m for monthly groups, %A for weekday names, and %B for full month names.",
          "Date columns in data frames behave like vectors, so transformations can be applied to the entire column at once."
        ],
        code: `orders <- data.frame(
  id = c(1, 2),
  ordered_at = c("2026-01-15", "2026-02-03")
)

orders$ordered_at <- as.Date(orders$ordered_at)
orders$month <- format(orders$ordered_at, "%Y-%m")
print(orders)
print(format(as.Date("2026-07-04"), "%A, %B %d, %Y"))`,
        output: `  id ordered_at   month
1  1 2026-01-15 2026-01
2  2 2026-02-03 2026-02
[1] "Saturday, July 04, 2026"`,
        notes: [
          "Use uppercase %Y for a four-digit year and lowercase %y for a two-digit year.",
          "Inspect str() after parsing to confirm the column is a Date rather than a character vector."
        ],
        exercise: {
          question: "Which function converts text into a Date object?",
          codeSnippet: "joined <- ___(joined, \"%Y-%m-%d\")",
          correctAnswer: "as.Date",
          hint: "Its name pairs as with the Date class."
        }
      },
      {
        heading: "Calendar arithmetic and sequences",
        description: [
          "Subtracting two Date objects returns a difftime interval; pass units or wrap it with as.numeric to work with a plain number of days.",
          "seq generates regular date sequences by day, week, month, or year, which is useful for calendars, reminders, and reporting periods.",
          "Arithmetic respects calendar rules, including leap years and differing month lengths, instead of assuming every month has 30 days."
        ],
        code: `start <- as.Date("2026-01-01")
end <- as.Date("2026-03-01")

print(as.numeric(end - start))
deadlines <- seq(start, by = "month", length.out = 3)
print(deadlines)
print(weekdays(end))`,
        output: `[1] 59
[1] "2026-01-01" "2026-02-01" "2026-03-01"
[1] "Sunday"`,
        notes: [
          "2026 is not a leap year, so January plus February spans 31 + 28 = 59 days.",
          "Use by = \"month\" rather than adding 30 days when you need calendar-aligned dates."
        ],
        exercise: {
          question: "Which base R function creates a regular sequence of dates?",
          codeSnippet: "reminders <- ___(start, by = \"week\", length.out = 4)",
          correctAnswer: "seq",
          hint: "It is the same generic function used for numeric sequences."
        }
      },
      {
        heading: "Timestamps and time zones",
        description: [
          "POSIXct stores an instant as seconds since the Unix epoch; as.POSIXct parses date-time text and accepts tz to state which zone the input represents.",
          "Formatting a timestamp with a different tz displays the same instant as local wall-clock time, which helps avoid scheduling mistakes.",
          "difftime and subtraction compare instants directly, so convert both values to POSIXct with explicit zones before calculating a duration."
        ],
        code: `created_at <- as.POSIXct("2026-06-15 09:30:00", tz = "UTC")
local_time <- format(created_at, "%Y-%m-%d %H:%M %Z", tz = "America/New_York")
cat(local_time, "\n")

release <- as.POSIXct("2026-06-15 14:00:00", tz = "UTC")
cat("Hours until release:", as.numeric(difftime(release, created_at, units = "hours")), "\n")`,
        output: "2026-06-15 05:30 EDT \nHours until release: 4.5",
        notes: [
          "Store timestamps in UTC and convert to a local zone only when displaying or scheduling with users.",
          "Daylight saving time changes offsets during the year; relying on named zones such as America/New_York handles those transitions."
        ],
        exercise: {
          question: "Which as.POSIXct argument declares the input time zone?",
          codeSnippet: "meeting <- as.POSIXct(\"2026-06-15 14:00\", ___ = \"UTC\")",
          correctAnswer: "tz",
          hint: "It is a two-letter abbreviation for time zone."
        }
      }
    ]
  }),
  createChapter({
    id: "r-purrr-functional",
    title: "R Functional Iteration with purrr",
    section: "R Tutorial",
    summary: "Replace repetitive loops with purrr's map functions, predicate helpers, and safe error-handling wrappers.",
    sections: [
      {
        heading: "Mapping over lists and vectors",
        description: [
          "purrr::map applies a function to every element of a vector or list and always returns a list, guaranteeing a consistent output shape.",
          "Typed variants such as map_dbl, map_chr, and map_int return atomic vectors and fail early if any result has the wrong type. map_dfr row-binds resulting data frames."
        ],
        code: `library(purrr)
library(dplyr)

lessons <- list(
  list(title = "Intro", minutes = 8, level = "beginner"),
  list(title = "Loops", minutes = 12, level = "beginner"),
  list(title = "Lists", minutes = 15, level = "intermediate")
)

titles <- map_chr(lessons, "title")
minutes <- map_dbl(lessons, "minutes")

writeLines(paste0("Lessons: ", paste(titles, collapse = ", ")))
writeLines(paste0("Total minutes: ", sum(minutes)))

summary_df <- map_dfr(lessons, as.data.frame)
print(summary_df$title)`,
        output: "Lessons: Intro, Loops, Lists\nTotal minutes: 35\n[1] \"Intro\" \"Loops\" \"Lists\"",
        notes: [
          "map with a string such as \"title\" extracts that named element from each list, a concise alternative to writing function(x) x$title.",
          "Use map_* variants when downstream code needs a specific type; the typed variants catch accidental NULL results immediately."
        ],
        exercise: {
          question: "Which purrr function always returns a list of results?",
          codeSnippet: "results <- ___(lessons, \"title\")",
          correctAnswer: "map",
          hint: "It is the base function with no type suffix."
        }
      },
      {
        heading: "Predicates and list filtering",
        description: [
          "keep and discard filter elements by a predicate; some, every, and none test whether any, all, or no elements match.",
          "detect returns the first matching element or a default, detect_index returns its position, and reduce repeatedly combines values into one result."
        ],
        code: `library(purrr)

lessons <- list(
  list(title = "Intro", minutes = 8),
  list(title = "Loops", minutes = 12),
  list(title = "Lists", minutes = 15)
)

long <- keep(lessons, function(lesson) lesson$minutes >= 12)
writeLines(paste0("Long lessons: ", length(long)))
writeLines(paste0(
  "Any over 20 minutes: ",
  some(lessons, function(lesson) lesson$minutes > 20)
))

total <- reduce(
  lessons,
  function(acc, lesson) acc + lesson$minutes,
  .init = 0
)
writeLines(paste0("Total minutes: ", total))`,
        output: "Long lessons: 2\nAny over 20 minutes: FALSE\nTotal minutes: 35",
        notes: [
          "map_lgl is the type-safe way to return logical results from each element when you need a logical vector rather than some.",
          "Use walk instead of map when a function is called only for side effects such as printing or saving files."
        ],
        exercise: {
          question: "Which purrr function returns the first list element that satisfies a predicate?",
          codeSnippet: "first_long <- ___(lessons, function(x) x$minutes >= 12)",
          correctAnswer: "detect",
          hint: "It means to find or discover the first match."
        }
      },
      {
        heading: "Safe iteration with possibly and safely",
        description: [
          "Real functions fail: files may be missing, URLs may time out, and parsing may fail. possibly wraps a function with a fallback value, while safely returns a list containing result and error.",
          "map combined with possibly keeps a batch job moving while you inspect fallbacks. transpose and compact help separate successful results from failures."
        ],
        code: `library(purrr)

parse_score <- function(text) {
  value <- as.numeric(text)
  if (is.na(value)) stop("not a number")
  value
}

optional_score <- possibly(parse_score, otherwise = NA_real_)
inputs <- c("10", "20", "N/A", "30")
scores <- map_dbl(inputs, optional_score)

writeLines(paste0("Parsed scores: ", paste(scores, collapse = ", ")))
writeLines(paste0("Failures: ", sum(is.na(scores))))

safe_parse <- safely(parse_score)
first_try <- safe_parse("15")
writeLines(paste0("Parsed OK: ", is.null(first_try$error)))`,
        output: "Parsed scores: 10, 20, NA, 30\nFailures: 1\nParsed OK: TRUE",
        notes: [
          "possibly is best when you only need a default value; safely is better when you want to log or inspect the original error message.",
          "Avoid silently hiding failures in production: track fallback counts or write failures to a report so bad input stays visible."
        ],
        exercise: {
          question: "Which purrr wrapper returns a list with result and error fields instead of throwing?",
          codeSnippet: "safe_parse <- ___(parse_score)",
          correctAnswer: "safely",
          hint: "It is the adverb form of safe with an ly ending."
        }
      }
    ]
  })
];
