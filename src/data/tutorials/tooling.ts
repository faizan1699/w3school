import { createChapters } from "./helpers";

export const BASH_CHAPTERS = createChapters([
  {
    id: "bash-intro",
    title: "Bash Introduction",
    section: "Bash Tutorial",
    summary: "Run commands, store values in variables, and build your first shell script.",
    sections: [
      {
        heading: "Run your first command",
        description: [
          "Bash is a command-line shell for Linux, macOS, and Windows development environments. A command is a program name followed by arguments.",
          "Use echo to print text and pwd to show the current directory.",
        ],
        code: `echo "Hello, shell!"\npwd`,
        output: "Hello, shell!\n/home/student",
        exercise: {
          question: "Which command prints text to the terminal?",
          codeSnippet: '___ "Hello"',
          correctAnswer: "echo",
          hint: "It repeats the value back to you.",
        },
      },
      {
        heading: "Variables and arguments",
        description: [
          "Assign a value without spaces around the equals sign. Read it with a dollar sign prefix.",
          "A script can read positional arguments from $1, $2, and so on. Quote variables to preserve spaces.",
        ],
        code: `name="Ada"\necho "Hello, $name"\necho "Script name: $0"`,
        output: "Hello, Ada\nScript name: ./hello.sh",
        exercise: {
          question: "Which character reads the value of a Bash variable named name?",
          codeSnippet: 'echo "Hello, ___name"',
          correctAnswer: "$",
          hint: "It is the sigil used for shell expansion.",
        },
      },
    ],
  },
  {
    id: "bash-advanced",
    title: "Bash Advanced Scripting",
    section: "Bash Advanced Topics",
    summary: "Combine commands with pipes, handle failures, and write reusable functions.",
    sections: [
      {
        heading: "Pipes and redirection",
        description: [
          "The pipe operator sends the output of one command into another. Redirection writes output to a file.",
          "This composition keeps small tools focused while still solving larger tasks.",
        ],
        code: `ls | sort\nwc -l notes.txt > line-count.txt\ncat line-count.txt`,
        output: "3 line-count.txt",
        notes: ["Use >> to append instead of overwrite a file."],
        exercise: {
          question: "Which operator sends one command's output into another command?",
          codeSnippet: "ls ___ sort",
          correctAnswer: "|",
          hint: "It is a vertical bar.",
        },
      },
      {
        heading: "Safe scripts with functions",
        description: [
          "Start scripts with a shebang and use set -euo pipefail so errors do not silently continue.",
          "Functions group reusable steps. local keeps temporary variables inside the function.",
        ],
        code: `#!/usr/bin/env bash\nset -euo pipefail\n\ngreet() {\n  local name="$1"\n  echo "Hello, $name"\n}\n\ngreet "student"`,
        output: "Hello, student",
        notes: ["Exit with a non-zero status when a script cannot continue."],
        exercise: {
          question: "Which option makes Bash stop when a command fails?",
          codeSnippet: "set -___o pipefail",
          correctAnswer: "e",
          hint: "The e stands for errexit.",
        },
      },
    ],
  },
  {
    id: "bash-text-processing",
    title: "Bash Text Processing",
    section: "Bash Advanced Topics",
    summary: "Search, transform, and summarize text files with grep, sed, awk, and Unix pipes.",
    sections: [
      {
        heading: "Searching and reshaping text",
        description: [
          "grep prints lines that match a pattern, sed edits text as it streams, and awk works with columns and fields.",
          "These tools are designed to be combined with pipes so each command performs one small transformation."
        ],
        code: `printf "ada:92\\nlinus:78\\ndennis:85\\n" > scores.txt\\ngrep -v "78" scores.txt | awk -F: '{ print $1 }'\\nsed 's/ada/Ada/' scores.txt | head -n 1`,
        output: "ada\\ndennis\\nAda:92",
        notes: [
          "Use cut -d: -f1 to extract the first colon-separated field without awk.",
          "Add the -i flag to grep only when you want a case-insensitive search."
        ],
        exercise: {
          question: "Which command searches text files for lines matching a pattern?",
          codeSnippet: "___ -n \"error\" app.log",
          correctAnswer: "grep",
          hint: "It is one of the most common Unix text tools."
        }
      },
    ],
  },
  {
  "id": "bash-arrays-loops",
  "title": "Bash Arrays & Loops",
  "section": "Bash Advanced Topics",
  "summary": "Store multiple values in arrays and iterate safely over files, arguments, and command output.",
  "sections": [
    {
      "heading": "Array expansion and safe iteration",
      "description": [
        "Create an indexed array with files=(\"a.txt\" \"b.txt\") and read one item with ${files[0]}.",
        "Quote the expansion \"${files[@]}\" so items containing spaces stay intact.",
        "Use for item in \"${files[@]}\"; do ... done to process every element exactly once."
      ],
      "code": "files=(\"notes.txt\" \"my report.txt\")\n\nfor file in \"${files[@]}\"; do\n  if [[ -f \"$file\" ]]; then\n    echo \"Found: $file\"\n  fi\ndone\n\necho \"Total: ${#files[@]}\"",
      "output": "Found: notes.txt\nFound: my report.txt\nTotal: 2",
      "notes": [
        "Use mapfile -t lines < file.txt to read a file into an array safely.",
        "Avoid parsing ls output; use globs or find -print0 with a while read loop instead."
      ],
      "exercise": {
        "question": "Which expansion returns every element of a Bash array named files?",
        "codeSnippet": "for file in \"___\"; do echo \"$file\"; done",
        "correctAnswer": "${files[@]}",
        "hint": "It uses brackets and an at sign."
      }
    }
  ]
},
  {
    "id": "bash-process-management",
    "title": "Bash Process Management & Signals",
    "section": "Bash Tutorial",
    "summary": "Run background jobs, track process IDs, and handle cleanup signals in shell scripts.",
    "sections": [
      {
        "heading": "Background jobs and cleanup traps",
        "description": [
          "Appending & starts a command in the background, and the special variable $! stores that job's process ID.",
          "Use wait to pause until a background process finishes or kill to send it a signal when work should stop.",
          "A trap on EXIT or INT runs cleanup code reliably so temporary files and child processes are not left behind."
        ],
        "code": "#!/usr/bin/env bash\nset -euo pipefail\n\nsleep 5 &\njob_pid=$!\n\ncleanup() {\n  echo \"Stopping worker $job_pid\"\n  kill \"$job_pid\" 2>/dev/null || true\n}\ntrap cleanup EXIT\n\necho \"Worker started with PID $job_pid\"\nwait \"$job_pid\"",
        "output": "Worker started with PID 12345 (the actual PID varies; cleanup runs when the script exits).",
        "notes": [
          "Always quote process IDs and file paths to avoid word splitting when values contain spaces or special characters.",
          "Prefer trap cleanup EXIT over repeating cleanup commands on every possible exit path."
        ],
        "exercise": {
          "question": "Which special variable stores the process ID of the most recent background command?",
          "codeSnippet": "sleep 5 &\necho ___",
          "correctAnswer": "$!",
          "hint": "The exclamation mark refers to the last background job."
        }
      }
    ]
  }
]);

export const POWERSHELL_CHAPTERS = createChapters([
  {
    id: "powershell-intro",
    title: "PowerShell Introduction",
    section: "PowerShell Tutorial",
    summary: "Use cmdlets, variables, and objects to automate Windows and cloud tasks.",
    sections: [
      {
        heading: "Run a cmdlet",
        description: [
          "PowerShell commands are called cmdlets and use a Verb-Noun naming style, such as Get-Date or Write-Output.",
          "Cmdlet names are easy to discover with Get-Command and Get-Help.",
        ],
        code: `Write-Output "Hello, PowerShell!"\nGet-Date -Format "yyyy-MM-dd"`,
        output: "Hello, PowerShell!\n2026-12-08",
        exercise: {
          question: "Which cmdlet writes text to the pipeline?",
          codeSnippet: '___ "Hello"',
          correctAnswer: "Write-Output",
          hint: "It follows the Verb-Noun pattern.",
        },
      },
      {
        heading: "Variables and objects",
        description: [
          "Variables start with a dollar sign. PowerShell passes objects through its pipeline, not just plain text.",
          "A PSCustomObject gives a small record named fields that are easy to read and filter.",
        ],
        code: `$student = [pscustomobject]@{\n  Name = "Ada"\n  Score = 92\n}\n$student.Name\n$student.Score`,
        output: "Ada\n92",
        exercise: {
          question: "Which character begins a PowerShell variable name?",
          codeSnippet: "___student = \"Ada\"",
          correctAnswer: "$",
          hint: "It is the same sigil used for expansion.",
        },
      },
    ],
  },
  {
    id: "powershell-advanced",
    title: "PowerShell Advanced Automation",
    section: "PowerShell Advanced Topics",
    summary: "Filter objects in pipelines and handle failures with try/catch.",
    sections: [
      {
        heading: "Object pipelines",
        description: [
          "Pipeline stages pass rich objects. Sort-Object, Where-Object, and Select-Object transform those objects without parsing text.",
          "Use Get-Member to inspect the properties available on an object.",
        ],
        code: `Get-Process |\n  Sort-Object CPU -Descending |\n  Select-Object -First 3 Name, CPU`,
        output: "Name       CPU\n----       ---\nBrowser  182.4\nEditor    94.1\nTerminal  31.7",
        exercise: {
          question: "Which cmdlet filters objects in a pipeline by a condition?",
          codeSnippet: "Get-Process | ___ CPU -gt 50",
          correctAnswer: "Where-Object",
          hint: "It answers where the condition is true.",
        },
      },
      {
        heading: "Try/catch and errors",
        description: [
          "Use try/catch to handle failures and -ErrorAction Stop to turn a non-terminating error into a catchable one.",
          "Write a clear message and return a non-zero exit code when automation cannot finish.",
        ],
        code: `try {\n  Get-Item "missing.txt" -ErrorAction Stop\n} catch {\n  Write-Output "Could not open file"\n  Write-Output $_.Exception.Message\n}`,
        output: "Could not open file\nCannot find path 'missing.txt' because it does not exist.",
        exercise: {
          question: "Which parameter turns an error into a terminating error?",
          codeSnippet: "Get-Item missing.txt -ErrorAction ___",
          correctAnswer: "Stop",
          hint: "It is the opposite of Continue.",
        },
      },
    ],
  },
  {
    id: "powershell-functions-modules",
    title: "PowerShell Functions & Modules",
    section: "PowerShell Advanced Topics",
    summary: "Package reusable logic in functions with parameters, then organize and share functions as modules.",
    sections: [
      {
        heading: "Writing reusable functions and modules",
        description: [
          "A function groups commands under a Verb-Noun name. Use param() to declare named, typed parameters with optional defaults.",
          "Save related functions in a .psm1 module file and load them with Import-Module.",
          "Use Export-ModuleMember when a module should expose only its public commands."
        ],
        code: `function Get-Greeting {
  param([string]$Name = "learner")
  return "Hello, $Name"
}

Get-Greeting -Name "Ada"`,
        output: "Hello, Ada",
        notes: [
          "Approved verbs such as Get, Set, New, and Remove make commands easier to discover.",
          "Use [CmdletBinding()] to add common parameters and advanced function behavior."
        ],
        exercise: {
          question: "Which keyword declares a PowerShell function?",
          codeSnippet: '___ Get-Greeting { param([string]$Name); "Hello, $Name" }',
          correctAnswer: "function",
          hint: "It precedes the Verb-Noun name."
        }
      },
    ],
  },
  {
  "id": "powershell-json-rest",
  "title": "PowerShell JSON & REST APIs",
  "section": "PowerShell Advanced Topics",
  "summary": "Call REST APIs with Invoke-RestMethod and convert objects to and from JSON safely.",
  "sections": [
    {
      "heading": "Consuming REST APIs and JSON",
      "description": [
        "Invoke-RestMethod sends an HTTP request and automatically parses JSON or XML responses into PowerShell objects.",
        "ConvertTo-Json serializes objects for requests or storage, and ConvertFrom-Json turns JSON text back into objects.",
        "Set an explicit -Method, request headers, and a timeout when calling external services from a script."
      ],
      "code": "$response = Invoke-RestMethod -Uri \"https://api.example.com/lessons\" -Method Get -TimeoutSec 15\n\n$response.lessons |\n  Where-Object { $_.completed } |\n  Select-Object title, completed |\n  ConvertTo-Json -Depth 3",
      "output": "[\n  {\n    \"title\": \"Arrays and loops\",\n    \"completed\": true\n  }\n]",
      "notes": [
        "Never hard-code API keys in scripts; read them from environment variables or a secret store.",
        "Use -UseBasicParsing only on older Windows PowerShell versions when needed for compatibility."
      ],
      "exercise": {
        "question": "Which cmdlet sends an HTTP request and parses a JSON response into objects?",
        "codeSnippet": "$data = ___ -Uri \"https://api.example.com/lessons\"",
        "correctAnswer": "Invoke-RestMethod",
        "hint": "Its name combines invoking a request with REST and automatically parsing the result."
      }
    }
  ]
},
  {
    "id": "powershell-regex",
    "title": "PowerShell Regular Expressions & Text Parsing",
    "section": "PowerShell Tutorial",
    "summary": "Match, capture, and replace text patterns with PowerShell regex operators and .NET regex.",
    "sections": [
      {
        "heading": "Matching and replacing patterns",
        "description": [
          "The -match operator tests a string against a regular expression and stores capture groups in the automatic $Matches variable.",
          "The -replace operator substitutes every regex match, making it easy to normalize whitespace or reformat identifiers.",
          "Use [regex]::Matches() when you need every match instead of only the first, and [regex]::Escape() for literal text."
        ],
        "code": "$line = \"lesson=react;score=88\"\nif ($line -match 'score=(\\d+)') {\n    \"Score: $($Matches[1])\"\n}\n\n$clean = \"  W3Schools  \" -replace '\\s+', ' '\n$clean.Trim()",
        "output": "Score: 88\nW3Schools",
        "notes": [
          "PowerShell string comparison operators are case-insensitive by default; prefix with c for case-sensitive variants such as -cmatch.",
          "Escape literal periods, brackets, and plus signs when building regex patterns from user-provided text."
        ],
        "exercise": {
          "question": "Which operator tests a string against a regular expression and populates $Matches?",
          "codeSnippet": "if ($line ___ 'score=(\\d+)') { $Matches[1] }",
          "correctAnswer": "-match",
          "hint": "It is the pattern-matching comparison operator."
        }
      }
    ]
  },
  {
  "id": "powershell-pipeline",
  "title": "PowerShell Pipeline & Objects",
  "section": "PowerShell Tutorial",
  "summary": "Compose PowerShell commands by passing structured objects through the pipeline.",
  "sections": [
    {
      "heading": "Pipelines move objects, not text",
      "description": [
        "PowerShell cmdlets emit objects, so later commands can inspect named properties instead of parsing formatted text.",
        "Where-Object filters objects, Sort-Object orders them, Select-Object chooses properties, and ForEach-Object runs code for each item.",
        "The automatic variable $_ refers to the current pipeline object inside script blocks."
      ],
      "code": "Get-ChildItem -Path . -Filter *.md |\n    Where-Object { $_.Length -gt 0 } |\n    Sort-Object Length -Descending |\n    Select-Object -First 5 Name, Length |\n    ForEach-Object {\n        \"{0}: {1} bytes\" -f $_.Name, $_.Length\n    }",
      "output": "Lists the five largest non-empty Markdown files in the current folder, formatted as name and byte count.",
      "notes": [
        "Prefer property-based filtering over string parsing when working with objects.",
        "Write pipeline output as objects so callers can format, export, or filter it without changing your command."
      ],
      "exercise": {
        "question": "Which cmdlet filters pipeline objects by a condition?",
        "codeSnippet": "Get-ChildItem | ___ { $_.Length -gt 0 }",
        "correctAnswer": "Where-Object",
        "hint": "Its alias is where."
      }
    }
  ]
},
  {
    "id": "powershell-errors-testing",
    "title": "PowerShell Error Handling & Testing",
    "section": "PowerShell Tutorial",
    "summary": "Build reliable PowerShell scripts with try/catch/finally, strict settings, and Pester tests.",
    "sections": [
      {
        "heading": "Terminating errors and try/catch/finally",
        "description": [
          "PowerShell distinguishes non-terminating errors, which write an error and continue, from terminating exceptions that stop the current pipeline.",
          "Set $ErrorActionPreference = 'Stop' or use -ErrorAction Stop to convert cmdlet errors into catchable terminating errors.",
          "Use try/catch/finally to handle failures and clean up resources; inspect $_.Exception.Message and rethrow unexpected errors."
        ],
        "code": "Set-StrictMode -Version Latest\n$ErrorActionPreference = 'Stop'\n\nfunction Read-JsonFile {\n    param(\n        [Parameter(Mandatory)]\n        [string]$Path\n    )\n\n    try {\n        if (-not (Test-Path -LiteralPath $Path)) {\n            throw \"File not found: $Path\"\n        }\n        return Get-Content -LiteralPath $Path -Raw | ConvertFrom-Json\n    } catch {\n        Write-Warning \"Could not read JSON: $($_.Exception.Message)\"\n        throw\n    } finally {\n        Write-Verbose \"Finished reading $Path\"\n    }\n}\n\ntry {\n    $data = Read-JsonFile -Path './missing.json'\n} catch {\n    Write-Host \"Handled failure: $($_.Exception.Message)\"\n}",
        "output": "WARNING: Could not read JSON: File not found: ./missing.json\nHandled failure: File not found: ./missing.json",
        "notes": [
          "Use throw with a clear message for invalid input; catch only errors you can handle and let unexpected ones propagate.",
          "finally runs whether or not an error occurred, making it a good place to release locks, files, or temporary resources."
        ],
        "exercise": {
          "question": "Which block always runs after try and catch, even when an error occurs?",
          "codeSnippet": "try { ... } catch { ... } ___ { ... }",
          "correctAnswer": "finally",
          "hint": "It runs regardless of success or failure."
        }
      },
      {
        "heading": "Writing Pester tests for scripts",
        "description": [
          "Pester is PowerShell's testing framework; describe blocks group tests, it blocks define expectations, and Should assertions check behavior.",
          "Dot-source or import script functions so tests can call them, and use TestDrive for isolated temporary files instead of writing into the repo.",
          "Run Invoke-Pester in CI and fail the build when tests fail; test observable outputs and error paths, not private implementation details."
        ],
        "code": "# Inventory.Tests.ps1\nBeforeAll {\n    . \"$PSScriptRoot/Inventory.ps1\"\n}\n\nDescribe 'Get-InventorySummary' {\n    It 'counts in-stock and out-of-stock items' {\n        $items = @(\n            [pscustomobject]@{ Name = 'A'; Quantity = 4 }\n            [pscustomobject]@{ Name = 'B'; Quantity = 0 }\n            [pscustomobject]@{ Name = 'C'; Quantity = 2 }\n        )\n\n        $result = Get-InventorySummary -Items $items\n\n        $result.InStock | Should -Be 2\n        $result.OutOfStock | Should -Be 1\n    }\n\n    It 'throws for an empty item list' {\n        { Get-InventorySummary -Items @() } | Should -Throw\n    }\n}",
        "output": "Invoke-Pester runs two passing tests and reports the script path when an assertion fails.",
        "notes": [
          "Use BeforeEach to reset test state and avoid order-dependent tests; each It block should be understandable on its own.",
          "Pair Pester with PSScriptAnalyzer so style, security, and common bug checks run in the same pipeline."
        ],
        "exercise": {
          "question": "Which Pester assertion checks that a script block throws an error?",
          "codeSnippet": "{ Get-InventorySummary -Items @() } | Should -___",
          "correctAnswer": "Throw",
          "hint": "It is the verb used when code raises an error."
        }
      }
    ]
  }
]);
