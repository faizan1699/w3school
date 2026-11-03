import { Chapter } from "@/types/tutorial";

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
  }
];
