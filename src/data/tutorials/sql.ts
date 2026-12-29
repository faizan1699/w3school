import { Chapter } from "@/types/tutorial";
import { createChapter } from "./helpers";

export const SQL_CHAPTERS: Chapter[] = [
  {
    id: "sql-intro",
    slug: "sql-intro",
    title: "SQL Introduction",
    section: "SQL Tutorial",
    summary: "SQL is a standard language for storing, manipulating and retrieving data in relational databases.",
    content: [
      {
        heading: "What is SQL?",
        description: [
          "SQL stands for Structured Query Language.",
          "SQL lets you access and manipulate databases (MySQL, PostgreSQL, SQL Server, SQLite, Oracle).",
          "SQL became a standard of the American National Standards Institute (ANSI) in 1986."
        ],
        example: {
          title: "Select All Customers",
          code: `SELECT * FROM Customers;`,
          output: "Returned all rows and columns from the Customers table."
        },
        exercise: {
          question: "Insert the missing statement to get all records from Customers table.",
          codeSnippet: "___ * FROM Customers;",
          correctAnswer: "SELECT",
          hint: "The keyword to query data."
        }
      }
    ]
  },
  {
    id: "sql-where",
    slug: "sql-where",
    title: "SQL WHERE & Filtering",
    section: "SQL Tutorial",
    summary: "The WHERE clause is used to filter records that fulfill a specified condition.",
    content: [
      {
        heading: "Filtering with WHERE, AND, OR",
        description: [
          "The WHERE clause extracts only those records that fulfill a specified criterion.",
          "Text values require single quotes ('Germany'), while numeric values do not.",
          "Operators include =, >, <, >=, <=, <>, BETWEEN, LIKE, and IN."
        ],
        example: {
          title: "Filter by Country and City",
          code: `SELECT CustomerName, City, Country\nFROM Customers\nWHERE Country = 'Germany' AND City = 'Berlin';`,
          output: "Alfreds Futterkiste | Berlin | Germany"
        },
        exercise: {
          question: "Select all records where the City column has the value 'London'.",
          codeSnippet: "SELECT * FROM Customers\n___ City = 'London';",
          correctAnswer: "WHERE",
          hint: "The filtering keyword."
        }
      }
    ]
  },
  {
    id: "sql-joins",
    slug: "sql-joins",
    title: "SQL Joins (INNER, LEFT, RIGHT)",
    section: "SQL Tutorial",
    summary: "A JOIN clause is used to combine rows from two or more tables, based on a related column between them.",
    content: [
      {
        heading: "INNER JOIN Syntax",
        description: [
          "(INNER) JOIN selects records that have matching values in both tables.",
          "LEFT (OUTER) JOIN returns all records from the left table, and matching records from the right table.",
          "RIGHT (OUTER) JOIN returns all records from the right table, and matching records from the left table."
        ],
        example: {
          title: "Orders with Customer Details",
          code: `SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate\nFROM Orders\nINNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;`,
          output: "10248 | Wilman Kala | 1996-07-04\n10249 | Tradição Hipermercados | 1996-07-05"
        },
        exercise: {
          question: "Join Customers and Orders on CustomerID.",
          codeSnippet: "SELECT Orders.OrderID, Customers.CustomerName\nFROM Orders\n___ JOIN Customers\nON Orders.CustomerID = Customers.CustomerID;",
          correctAnswer: "INNER",
          hint: "The standard matching join."
        }
      }
    ]
  },
  createChapter({
    id: "sql-grouping",
    title: "SQL GROUP BY & Aggregate Reports",
    section: "SQL Tutorial",
    summary:
      "Summarize rows with COUNT, SUM, and AVG, filter grouped results with HAVING, and build readable reporting queries with CTEs.",
    sections: [
      {
        heading: "GROUP BY and HAVING",
        description: [
          "GROUP BY combines rows that share the same value so aggregate functions can calculate one result per group.",
          "WHERE filters individual rows before grouping, while HAVING filters the aggregated groups afterward.",
          "Every selected column should either be part of the grouping or wrapped in an aggregate function."
        ],
        code: `SELECT Country, COUNT(*) AS CustomerCount, AVG(CreditLimit) AS AverageLimit\nFROM Customers\nGROUP BY Country\nHAVING COUNT(*) >= 2\nORDER BY CustomerCount DESC;`,
        output: "Germany | 3 | 62000.00\nFrance | 2 | 48000.00",
        notes: [
          "COUNT(*) counts rows, while COUNT(column) ignores NULL values in that column.",
          "Use aliases for aggregate columns to make reports easier to read."
        ],
        exercise: {
          question: "Complete the clause that groups customers by country.",
          codeSnippet: "SELECT Country, COUNT(*)\nFROM Customers\n___ BY Country;",
          correctAnswer: "GROUP",
          hint: "It is followed by BY."
        }
      },
      {
        heading: "Common Table Expressions",
        description: [
          "A common table expression (CTE) names a temporary result set with the WITH clause.",
          "CTEs make multi-step reports easier to read than deeply nested subqueries.",
          "You can reference a CTE later in the same query, including in joins and filters."
        ],
        code: `WITH CountryTotals AS (\n  SELECT Country, COUNT(*) AS Customers\n  FROM Customers\n  GROUP BY Country\n)\nSELECT Country, Customers\nFROM CountryTotals\nWHERE Customers > 1\nORDER BY Customers DESC;`,
        output: "Germany | 3\nFrance | 2",
        notes: [
          "Some databases also support recursive CTEs for hierarchical data such as org charts.",
          "CTEs are usually scoped to a single statement unless your database supports temporary named queries."
        ]
      }
    ]
  }),
  createChapter({
    id: "sql-subqueries",
    title: "SQL Subqueries & Set Operations",
    section: "SQL Tutorial",
    summary: "Nest queries to filter with another result set and combine rows with UNION and INTERSECT.",
    sections: [
      {
        heading: "Nested queries and combining result sets",
        description: [
          "A subquery inside IN, EXISTS, or a comparison lets one query use the result of another query.",
          "UNION combines two compatible SELECT statements and removes duplicates; UNION ALL keeps duplicates.",
          "INTERSECT returns rows that appear in both queries, while EXCEPT returns rows from the first query that are not in the second."
        ],
        code: `SELECT name\nFROM students\nWHERE id IN (\n  SELECT student_id FROM enrollments WHERE course = 'SQL'\n);\n\nSELECT email FROM instructors\nUNION\nSELECT email FROM students;`,
        output: "Students enrolled in SQL plus a de-duplicated list of instructor and student emails.",
        notes: [
          "Each SELECT in a set operation must have the same number of compatible columns.",
          "Prefer EXISTS over IN when the subquery returns many rows and the outer query is large."
        ],
        exercise: {
          question: "Which set operator combines two queries and removes duplicate rows?",
          codeSnippet: "SELECT email FROM teachers\n___\nSELECT email FROM students;",
          correctAnswer: "UNION",
          hint: "Use ALL after it to keep duplicates."
        }
      }
    ]
  }),
  createChapter({
  "id": "sql-window-functions",
  "title": "SQL Window Functions",
  "section": "SQL Tutorial",
  "summary": "Calculate rankings and running totals across rows without collapsing the result set.",
  "sections": [
    {
      "heading": "Ranking rows with OVER",
      "description": [
        "A window function performs a calculation across a set of rows related to the current row while keeping each row in the result.",
        "PARTITION BY splits the window into groups, and ORDER BY controls the order used by ranking or running calculations.",
        "Use ROW_NUMBER for unique sequence numbers, RANK to leave gaps after ties, and DENSE_RANK for consecutive ranks across ties."
      ],
      "code": "SELECT\n  name,\n  department,\n  salary,\n  RANK() OVER (\n    PARTITION BY department\n    ORDER BY salary DESC\n  ) AS department_rank\nFROM employees;",
      "output": "name    department   salary   department_rank\nAda     Engineering  120000   1\nGrace   Engineering  110000   2\nLinus   Support       70000   1",
      "notes": [
        "Use a subquery or CTE when you need to filter on the result of a window function.",
        "SUM(amount) OVER (ORDER BY created_at) calculates a running total without grouping rows together."
      ],
      "exercise": {
        "question": "Which SQL keyword defines the window for a function such as RANK()?",
        "codeSnippet": "RANK() ___ (ORDER BY salary DESC)",
        "correctAnswer": "OVER",
        "hint": "It is a four-letter keyword placed after the function call."
      }
    }
  ]
}),
  createChapter({
  "id": "sql-ctes",
  "title": "SQL Common Table Expressions",
  "section": "SQL Tutorial",
  "summary": "Break complex queries into readable named steps with common table expressions.",
  "sections": [
    {
      "heading": "Naming intermediate result sets",
      "description": [
        "A WITH clause defines one or more temporary named result sets that the main query can reference.",
        "CTEs make long reports easier to read and let later steps reuse calculations without repeating subqueries.",
        "Recursive CTEs reference themselves to walk hierarchies such as categories or org charts."
      ],
      "code": "WITH lesson_totals AS (\n  SELECT language_id, COUNT(*) AS lessons\n  FROM lessons\n  GROUP BY language_id\n),\nranked AS (\n  SELECT\n    language_id,\n    lessons,\n    RANK() OVER (ORDER BY lessons DESC) AS lesson_rank\n  FROM lesson_totals\n)\nSELECT language_id, lessons, lesson_rank\nFROM ranked\nWHERE lesson_rank <= 3\nORDER BY lesson_rank;",
      "output": "language_id | lessons | lesson_rank\n------------+---------+------------\n1           |      15 |          1\n2           |       9 |          2\n3           |       7 |          3",
      "notes": [
        "CTEs are usually scoped to the statement that defines them and can reference earlier CTEs in the same WITH clause.",
        "Check the query plan before assuming a CTE is faster; readability is the main reason to reach for one."
      ],
      "exercise": {
        "question": "Which keyword starts a common table expression in SQL?",
        "codeSnippet": "___ recent AS (SELECT * FROM attempts) SELECT * FROM recent;",
        "correctAnswer": "WITH",
        "hint": "It begins the CTE before the main query."
      }
    }
  ]
}),
  createChapter(  {
    "id": "sql-indexes",
    "title": "SQL Indexes & Query Performance",
    "section": "SQL Tutorial",
    "summary": "Speed up queries with B-tree and composite indexes, then read query plans to verify their use.",
    "sections": [
      {
        "heading": "Creating indexes for lookup patterns",
        "description": [
          "An index stores a sorted structure such as a B-tree that lets the database find rows without scanning the whole table.",
          "Create indexes on columns used by selective WHERE clauses, joins, and ORDER BY; avoid indexing every column because writes must update each index.",
          "Use CREATE INDEX with a descriptive name, and drop redundant indexes that duplicate a leading column of another index."
        ],
        "code": "CREATE TABLE lessons (\n  id INTEGER PRIMARY KEY,\n  language_slug TEXT NOT NULL,\n  title TEXT NOT NULL,\n  difficulty TEXT NOT NULL,\n  published_at TIMESTAMP NOT NULL\n);\n\nCREATE INDEX idx_lessons_language_published\n  ON lessons (language_slug, published_at DESC);\n\nCREATE INDEX idx_lessons_title_lower\n  ON lessons (lower(title));\n\nSELECT title, published_at\nFROM lessons\nWHERE language_slug = 'sql'\nORDER BY published_at DESC\nLIMIT 10;",
        "output": "The composite index can serve both the language_slug equality filter and the published_at ordering without sorting every matching row.",
        "notes": [
          "Column order in a composite index matters: equality columns usually come first, followed by range or sort columns.",
          "Indexes can slow down INSERT, UPDATE, and DELETE, so measure write cost as well as read speed."
        ],
        "exercise": {
          "question": "Which SQL command creates an index on one or more columns?",
          "codeSnippet": "___ idx_lessons_language ON lessons (language_slug);",
          "correctAnswer": "CREATE INDEX",
          "hint": "It combines CREATE with the object type being added."
        }
      },
      {
        "heading": "Reading query plans and avoiding common traps",
        "description": [
          "Use EXPLAIN or EXPLAIN ANALYZE before a query to inspect join order, row estimates, and whether the planner uses an index.",
          "Wrap indexed columns in functions only when a matching expression index exists; otherwise the planner must scan every row.",
          "Avoid SELECT * over wide tables, fix missing indexes on join keys, and keep statistics fresh so estimates stay accurate."
        ],
        "code": "EXPLAIN ANALYZE\nSELECT l.title, q.score\nFROM lessons l\nJOIN quiz_attempts q ON q.language_slug = l.language_slug\nWHERE l.language_slug = 'sql'\n  AND q.passed = true\nORDER BY q.attempted_at DESC\nLIMIT 20;",
        "output": "The plan shows whether the database uses idx_lessons_language_published, the join index on quiz_attempts.language_slug, and how many rows it estimates versus actually reads.",
        "notes": [
          "Compare estimated rows with actual rows; large mismatches often point to stale statistics or predicates the planner cannot estimate well.",
          "Optimize the slowest measured query, then re-run the plan after adding an index to confirm the improvement is real."
        ],
        "exercise": {
          "question": "Which SQL statement shows how the database plans to execute a query without running it?",
          "codeSnippet": "___ SELECT * FROM lessons WHERE language_slug = 'sql';",
          "correctAnswer": "EXPLAIN",
          "hint": "It asks the planner to explain its execution plan."
        }
      }
    ]
  }),
  createChapter({
    id: "sql-transactions",
    title: "SQL Transactions and Isolation",
    section: "SQL Tutorial",
    summary: "Protect multi-step database changes with SQL transactions, rollback handling, savepoints, and isolation controls.",
    sections: [
      {
        heading: "Atomic changes with BEGIN and COMMIT",
        description: [
          "A transaction groups one or more statements into a single unit of work that either commits completely or rolls back.",
          "Start a transaction with BEGIN, perform the related writes, and commit once every statement succeeds."
        ],
        code: `BEGIN;

UPDATE accounts
SET balance = balance - 50
WHERE id = 1;

UPDATE accounts
SET balance = balance + 50
WHERE id = 2;

COMMIT;`,
        output: "Both balances change together as one atomic transfer, or neither change is visible if the transaction is rolled back.",
        notes: [
          "Keep transactions short so locks are held for the least amount of time necessary.",
          "Different databases may accept START TRANSACTION or BEGIN TRANSACTION as aliases for BEGIN."
        ],
        exercise: {
          question: "Which statement begins a transaction in standard SQL?",
          codeSnippet: "___; UPDATE accounts SET balance = balance - 50 WHERE id = 1; COMMIT;",
          correctAnswer: "BEGIN",
          hint: "It is the brief keyword paired with COMMIT and ROLLBACK."
        }
      },
      {
        heading: "Rollback and savepoints",
        description: [
          "ROLLBACK discards uncommitted changes made since the transaction started.",
          "A savepoint creates a named marker inside a transaction so part of the work can be undone without abandoning the entire transaction."
        ],
        code: `BEGIN;

INSERT INTO orders (customer_id, total)
VALUES (7, 120.00);

SAVEPOINT after_order;

UPDATE inventory
SET quantity = quantity - 1
WHERE product_id = 42;

-- Cancel only the inventory update if it affected unexpected rows.
ROLLBACK TO SAVEPOINT after_order;

COMMIT;`,
        output: "The order insert is committed, while the inventory update is discarded because the transaction rolls back to the savepoint.",
        notes: [
          "Checking affected row counts in application code helps decide whether to roll back to a savepoint or abort the transaction.",
          "Release a savepoint with RELEASE SAVEPOINT once its work no longer needs partial rollback."
        ],
        exercise: {
          question: "Which statement discards all uncommitted changes in the current transaction?",
          codeSnippet: "BEGIN; UPDATE inventory SET quantity = 0; ___;",
          correctAnswer: "ROLLBACK",
          hint: "It is the opposite of COMMIT."
        }
      },
      {
        heading: "Isolation levels and row locks",
        description: [
          "Isolation controls how concurrent transactions see each other's uncommitted or newly committed changes.",
          "Lock rows explicitly with FOR UPDATE when a transaction reads a value and then updates it based on that value."
        ],
        code: `BEGIN;

SELECT balance
FROM accounts
WHERE id = 1
FOR UPDATE;

UPDATE accounts
SET balance = balance - 50
WHERE id = 1;

COMMIT;`,
        output: "Another transaction cannot modify the selected account row until this transaction commits or rolls back.",
        notes: [
          "PostgreSQL and MySQL default to READ COMMITTED or REPEATABLE READ; SQL Server defaults to READ COMMITTED, and SQLite serializes writers.",
          "Choose the lowest isolation level that prevents the anomalies your application must avoid, and be prepared to retry deadlocks."
        ],
        exercise: {
          question: "Which clause locks selected rows until the transaction finishes?",
          codeSnippet: "SELECT balance FROM accounts WHERE id = 1 ___;",
          correctAnswer: "FOR UPDATE",
          hint: "It combines a preposition and the word for changing a row."
        }
      }
    ]
  }),
  createChapter({
    id: "sql-views",
    title: "SQL Views & Materialized Views",
    section: "SQL Tutorial",
    summary: "Wrap reusable queries in views, manage dependencies with CREATE OR REPLACE, and use materialized views for expensive read models.",
    sections: [
      {
        heading: "Creating and querying reusable views",
        description: [
          "A view is a named stored SELECT statement. Querying a view works like querying a virtual table and centralizes business rules for many callers.",
          "Views do not store rows: each query runs the underlying SELECT with the caller's filters applied."
        ],
        code: `CREATE VIEW active_learners AS
SELECT
  learner_id,
  full_name,
  language,
  completed_lessons
FROM learners
WHERE completed_lessons >= 5;

SELECT full_name, language
FROM active_learners
WHERE language = 'SQL'
ORDER BY completed_lessons DESC;`,
        output: "full_name       language\nAda Lovelace    SQL",
        notes: [
          "Columns derived from expressions should have explicit aliases so the view keeps a stable shape.",
          "Simple views on a single table can be updatable in some databases, while views with joins, aggregates, or UNION are usually read-only."
        ],
        exercise: {
          question: "Which statement creates a named virtual table from a SELECT query?",
          codeSnippet: "___ active_learners AS SELECT full_name FROM learners WHERE completed_lessons >= 5;",
          correctAnswer: "CREATE VIEW",
          hint: "It combines the keyword for creating a database object with the word for a stored query."
        }
      },
      {
        heading: "Updating and dropping views safely",
        description: [
          "Use CREATE OR REPLACE VIEW in databases that support it to change a view definition without dropping it first. SQL Server uses CREATE OR ALTER VIEW, while some databases require DROP VIEW followed by CREATE VIEW.",
          "Avoid SELECT * inside a view so a change to the base table does not silently change the view's columns."
        ],
        code: `CREATE OR REPLACE VIEW active_learners AS
SELECT
  learner_id,
  full_name,
  language,
  completed_lessons,
  CASE
    WHEN completed_lessons >= 10 THEN 'advanced'
    ELSE 'practicing'
  END AS stage
FROM learners
WHERE completed_lessons >= 5;

SELECT full_name, stage
FROM active_learners
WHERE language = 'SQL';`,
        output: "full_name       stage\nAda Lovelace    advanced",
        notes: [
          "Dropping a view never deletes the base tables, but dependent views may block the drop or become invalid.",
          "Review query plans after updating a view; replacing a view can change performance for every application that reads it."
        ],
        exercise: {
          question: "Which two words allow replacing a view definition in PostgreSQL or MySQL?",
          codeSnippet: "CREATE ___ VIEW active_learners AS SELECT ...;",
          correctAnswer: "OR REPLACE",
          hint: "The phrase sits between CREATE and VIEW."
        }
      },
      {
        heading: "Materialized views for expensive reads",
        description: [
          "A materialized view stores the query result on disk, making reads fast at the cost of showing stale data until the next refresh.",
          "PostgreSQL supports CREATE MATERIALIZED VIEW and REFRESH MATERIALIZED VIEW. SQL Server uses indexed views, while MySQL typically uses a summary table with scheduled updates."
        ],
        code: `CREATE MATERIALIZED VIEW language_progress AS
SELECT
  language,
  COUNT(*) AS learners,
  ROUND(AVG(completed_lessons), 1) AS avg_lessons
FROM learners
GROUP BY language;

CREATE UNIQUE INDEX language_progress_language_idx
  ON language_progress (language);

SELECT language, learners, avg_lessons
FROM language_progress
ORDER BY avg_lessons DESC;

REFRESH MATERIALIZED VIEW CONCURRENTLY language_progress;`,
        output: "language    learners    avg_lessons\nSQL         2           6.5",
        notes: [
          "CONCURRENTLY avoids blocking reads during refresh, but PostgreSQL requires a unique index on the materialized view.",
          "Refresh after bulk data loads or on a schedule that matches how fresh the dashboard must be."
        ],
        exercise: {
          question: "Which PostgreSQL command updates the stored rows of a materialized view?",
          codeSnippet: "___ MATERIALIZED VIEW CONCURRENTLY language_progress;",
          correctAnswer: "REFRESH",
          hint: "It is the verb for loading current data into the stored result."
        }
      }
    ]
  }),
  createChapter({
    id: "sql-stored-procedures-triggers",
    title: "SQL Stored Procedures & Triggers",
    section: "SQL Tutorial",
    summary: "Package write logic in stored procedures, audit row changes with triggers, and use stored functions safely.",
    sections: [
      {
        heading: "Stored procedures with parameters",
        description: [
          "A stored procedure is a named batch of SQL statements saved in the database. It can accept input and output parameters, run multiple statements in one round trip, and centralize write logic.",
          "SQL Server uses CREATE PROCEDURE with EXEC to run it. PostgreSQL uses CREATE PROCEDURE with LANGUAGE plpgsql and CALL, while MySQL uses DELIMITER blocks and CALL, so check dialect differences before porting code."
        ],
        code: `CREATE PROCEDURE dbo.EnrollLearner
  @LearnerId INT,
  @CourseId INT
AS
BEGIN
  SET NOCOUNT ON;

  IF NOT EXISTS (
    SELECT 1 FROM enrollments
    WHERE learner_id = @LearnerId AND course_id = @CourseId
  )
  BEGIN
    INSERT INTO enrollments (learner_id, course_id, enrolled_at)
    VALUES (@LearnerId, @CourseId, SYSUTCDATETIME());
  END
END;
GO

EXEC dbo.EnrollLearner @LearnerId = 1, @CourseId = 42;
SELECT learner_id, course_id, enrolled_at
FROM enrollments
WHERE learner_id = 1 AND course_id = 42;`,
        output: "learner_id  course_id  enrolled_at\n1           42         2026-01-15 09:30:00",
        notes: [
          "The existence check makes the procedure idempotent so retrying the same enrollment does not create duplicates.",
          "Keep transaction boundaries and validation explicit inside procedures so callers can handle failures predictably."
        ],
        exercise: {
          question: "Which SQL Server statement executes a stored procedure with named parameters?",
          codeSnippet: "___ dbo.EnrollLearner @LearnerId = 1, @CourseId = 42;",
          correctAnswer: "EXEC",
          hint: "It is the short form of execute."
        }
      },
      {
        heading: "Triggers for audit trails",
        description: [
          "A trigger runs automatically in response to INSERT, UPDATE, or DELETE on a table. Use triggers for cross-cutting tasks such as auditing or maintaining derived columns, not for hidden business workflows.",
          "SQL Server triggers use inserted and deleted pseudo-tables. PostgreSQL and MySQL triggers call a trigger function or use NEW and OLD, and trigger syntax is not portable across databases."
        ],
        code: `CREATE TABLE enrollment_audit (
  audit_id INT IDENTITY PRIMARY KEY,
  enrollment_id INT NOT NULL,
  learner_id INT NOT NULL,
  action VARCHAR(20) NOT NULL,
  changed_at DATETIME2 NOT NULL
);

CREATE TRIGGER trg_enrollments_audit
ON enrollments
AFTER INSERT
AS
BEGIN
  SET NOCOUNT ON;

  INSERT INTO enrollment_audit
    (enrollment_id, learner_id, action, changed_at)
  SELECT
    enrollment_id,
    learner_id,
    'created',
    SYSUTCDATETIME()
  FROM inserted;
END;`,
        output: "Inserting one enrollment adds one matching audit row with action 'created' and the current UTC timestamp.",
        notes: [
          "Triggers fire once per statement in SQL Server, so write set-based statements over inserted or deleted; never assume a single row.",
          "Heavy logic inside triggers slows writes and can interact with recursive triggers; keep triggers small and test them with multi-row changes."
        ],
        exercise: {
          question: "Which SQL Server pseudo-table holds newly inserted rows inside an AFTER INSERT trigger?",
          codeSnippet: "SELECT enrollment_id FROM ___;",
          correctAnswer: "inserted",
          hint: "It is the past-tense name for rows placed into the table."
        }
      },
      {
        heading: "Stored functions and safe trigger design",
        description: [
          "A scalar function returns a value and can be called inside queries, unlike a procedure. Keep functions deterministic and free of data-modifying side effects so the optimizer can evaluate them safely.",
          "Document triggers and procedure side effects in migrations, wrap related changes in transactions, and test rollback behavior. Avoid using triggers to replace application validation that needs friendly error messages."
        ],
        code: `CREATE FUNCTION dbo.CompletionPercent
  (@Completed INT, @Total INT)
RETURNS DECIMAL(5, 2)
AS
BEGIN
  IF @Total <= 0
    RETURN 0;
  RETURN ROUND(@Completed * 100.0 / @Total, 2);
END;
GO

SELECT
  learner_id,
  dbo.CompletionPercent(completed_lessons, 10) AS percent
FROM learners
WHERE learner_id = 1;`,
        output: "learner_id  percent\n1           60.00",
        notes: [
          "SQL Server scalar functions are invoked with a schema prefix such as dbo.CompletionPercent; PostgreSQL and MySQL call functions directly without EXEC.",
          "Prefer inline table-valued functions over multi-statement scalar functions when returning sets, because they optimize better."
        ],
        exercise: {
          question: "Which SQL Server keyword returns a value from inside a scalar function?",
          codeSnippet: "IF @Total <= 0 ___ 0;",
          correctAnswer: "RETURN",
          hint: "It exits the function with a result."
        }
      }
    ]
  })
];
