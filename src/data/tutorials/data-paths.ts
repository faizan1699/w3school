import { createChapters } from "./helpers";

export const MONGODB_CHAPTERS = createChapters([
  {
    id: "mongodb-intro",
    title: "MongoDB Introduction",
    section: "MongoDB Tutorial",
    summary: "Store flexible documents in collections and query them with the MongoDB shell.",
    sections: [
      {
        heading: "Documents and collections",
        description: [
          "MongoDB stores data as BSON documents. A document is a set of field-value pairs, similar to JSON.",
          "Documents live inside collections. A database can contain many collections, such as students and courses.",
        ],
        code: `db.students.insertOne({\n  name: "Ada",\n  score: 92,\n  topics: ["databases", "Node.js"]\n})`,
        output: "Acknowledged: true\nInsertedId: ObjectId(...)",
        exercise: {
          question: "What is a group of MongoDB documents called?",
          codeSnippet: "db.___.insertOne({ name: \"Ada\" })",
          correctAnswer: "collection",
          hint: "It is the MongoDB equivalent of a table.",
        },
      },
      {
        heading: "Insert and query",
        description: [
          "Use insertOne or insertMany to add documents. Use find with a filter to read matching documents.",
          "Query operators such as $gte and $in make filters expressive without loading every document into your app.",
        ],
        code: `db.students.find({ score: { $gte: 90 } })\ndb.students.updateOne(\n  { name: "Ada" },\n  { $set: { score: 95 } }\n)`,
        output: "Documents with score 90 or higher\nMatched: 1, Modified: 1",
        exercise: {
          question: "Which operator matches values greater than or equal to a number?",
          codeSnippet: "db.students.find({ score: { ___ : 90 } })",
          correctAnswer: "$gte",
          hint: "It means greater than or equal.",
        },
      },
    ],
  },
  {
    id: "mongodb-advanced",
    title: "MongoDB Indexes and Aggregation",
    section: "MongoDB Advanced Topics",
    summary: "Speed up queries with indexes and summarize data with aggregation pipelines.",
    sections: [
      {
        heading: "Indexes",
        description: [
          "An index is a data structure that helps MongoDB find documents without scanning an entire collection.",
          "Create indexes on fields used by frequent filters and sorts. Inspect query plans with explain to verify usage.",
        ],
        code: `db.students.createIndex({ score: -1 })\ndb.students.find().sort({ score: -1 }).explain("executionStats")`,
        output: "Index: score_-1\nStage: IXSCAN",
        exercise: {
          question: "Which method creates an index on a collection?",
          codeSnippet: "db.students.___({ score: -1 })",
          correctAnswer: "createIndex",
          hint: "The method name says exactly what it does.",
        },
      },
      {
        heading: "Aggregation pipelines",
        description: [
          "An aggregation pipeline passes documents through stages such as $match, $group, and $sort.",
          "Use $group to compute totals or averages. Each stage transforms the stream before the next stage sees it.",
        ],
        code: `db.students.aggregate([\n  { $match: { score: { $gte: 80 } } },\n  { $group: { _id: "$topic", average: { $avg: "$score" } } },\n  { $sort: { average: -1 } }\n])`,
        output: "{ _id: \"databases\", average: 91 }\n{ _id: \"web\", average: 86 }",
        exercise: {
          question: "Which aggregation stage groups documents by a field?",
          codeSnippet: "{ ___ : { _id: \"$topic\", total: { $sum: 1 } } }",
          correctAnswer: "$group",
          hint: "It groups values together.",
        },
      },
    ],
  },
  {
  "id": "mongodb-schema-transactions",
  "title": "MongoDB Schema Design & Transactions",
  "section": "MongoDB Tutorial",
  "summary": "Model related documents thoughtfully and use sessions and transactions when multiple writes must succeed together.",
  "sections": [
    {
      "heading": "Embedding, referencing, and transactions",
      "description": [
        "Embed small, tightly coupled data in one document for fast reads; reference larger or independently updated data with ObjectId values.",
        "Multi-document transactions require a replica set and a session created with db.getMongo().startSession().",
        "Validate document shapes with JSON Schema validators so malformed records are rejected at write time."
      ],
      "code": "const session = db.getMongo().startSession();\nsession.startTransaction();\ntry {\n  const accounts = session.getDatabase(\"bank\").accounts;\n  accounts.updateOne({ owner: \"Ada\" }, { $inc: { balance: -50 } });\n  accounts.updateOne({ owner: \"Linus\" }, { $inc: { balance: 50 } });\n  session.commitTransaction();\n} catch (error) {\n  session.abortTransaction();\n  throw error;\n} finally {\n  session.endSession();\n}",
      "output": "Both account updates commit together or neither update is applied.",
      "notes": [
        "Keep transactions short and avoid user interaction inside them.",
        "Create compound indexes that match your most common filter and sort patterns."
      ],
      "exercise": {
        "question": "Which session method starts a multi-document transaction?",
        "codeSnippet": "session.___();",
        "correctAnswer": "startTransaction",
        "hint": "It starts with start and ends with Transaction."
      }
    }
  ]
},
]);
