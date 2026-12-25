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
  {
    "id": "mongodb-replication",
    "title": "MongoDB Replication & Sharding",
    "section": "MongoDB Tutorial",
    "summary": "Understand replica sets for high availability and sharding for horizontal scale in MongoDB.",
    "sections": [
      {
        "heading": "High availability and horizontal scaling",
        "description": [
          "A replica set keeps multiple copies of the same data; one primary accepts writes while secondaries replay its operations log.",
          "If the primary becomes unavailable, the remaining members elect a new primary so the cluster can keep serving requests.",
          "Sharding partitions collections across shards by a shard key, while mongos routers direct client operations to the right shard."
        ],
        "code": "rs.initiate({\n  _id: \"w3school-rs\",\n  members: [\n    { _id: 0, host: \"mongo1:27017\", priority: 2 },\n    { _id: 1, host: \"mongo2:27017\", priority: 1 },\n    { _id: 2, host: \"mongo3:27017\", priority: 1 }\n  ]\n})\n\nsh.enableSharding(\"w3school\")\nsh.shardCollection(\"w3school.lessons\", { language: \"hashed\" })",
        "output": "{ ok: 1 }\n{ ok: 1 }",
        "notes": [
          "Choose a shard key that appears in common queries and spreads writes evenly; a poor key creates hot shards.",
          "Read preferences let applications route reads to secondaries when slightly stale data is acceptable."
        ],
        "exercise": {
          "question": "Which replica set state names the single member that accepts writes?",
          "codeSnippet": "m.stateStr === \"___\"",
          "correctAnswer": "PRIMARY",
          "hint": "Other members are SECONDARY and replay its oplog."
        }
      }
    ]
  },
  {
  "id": "mongodb-security",
  "title": "MongoDB Security & Authentication",
  "section": "MongoDB Tutorial",
  "summary": "Protect MongoDB deployments with authentication, least-privilege roles, and secure network settings.",
  "sections": [
    {
      "heading": "Users, roles, and least privilege",
      "description": [
        "Enable authorization in mongod.conf and create separate database users instead of sharing an administrative account.",
        "Role-based access control grants only the actions each application needs, such as read access to specific collections.",
        "Use passwordPrompt() when creating users interactively so passwords do not remain in shell history."
      ],
      "code": "use admin\n\ndb.createUser({\n  user: \"reporting\",\n  pwd: passwordPrompt(),\n  roles: [\n    { role: \"read\", db: \"school\" },\n    { role: \"read\", db: \"analytics\" }\n  ]\n})\n\nuse school\n\ndb.createRole({\n  role: \"lessonReader\",\n  privileges: [\n    {\n      resource: { db: \"school\", collection: \"lessons\" },\n      actions: [\"find\"]\n    }\n  ],\n  roles: []\n})",
      "output": "Creates a reporting user with read access and a custom least-privilege role limited to find on the lessons collection.",
      "notes": [
        "Combine authentication and authorization with TLS, restricted network bindings, and regular backups.",
        "Audit roles periodically and remove unused users or overly broad wildcard permissions."
      ],
      "exercise": {
        "question": "Which MongoDB command creates a user with roles?",
        "codeSnippet": "db.___({ user: \"reporting\", pwd: passwordPrompt(), roles: [] })",
        "correctAnswer": "createUser",
        "hint": "It is a method on db in the admin database."
      }
    }
  ]
},
  {
    "id": "mongodb-atlas",
    "title": "MongoDB Atlas & Cloud Operations",
    "section": "MongoDB Tutorial",
    "summary": "Run managed MongoDB clusters safely with Atlas networking, backups, monitoring, and scaling.",
    "sections": [
      {
        "heading": "Clusters, connection strings, and network access",
        "description": [
          "Atlas manages replica sets, patching, and backups; choose a cloud region close to your application and a tier sized for your workload.",
          "Store the connection string and database user password in server-side environment variables, never in client bundles or git.",
          "Restrict network access with IP access lists or private endpoints, and follow least privilege by giving each app its own database user."
        ],
        "code": "# .env (never commit this file)\nMONGODB_URI=\"mongodb+srv://w3schools_app:REPLACE_ME@cluster0.example.mongodb.net/lessons?retryWrites=true&w=majority\"\n\n# server.js\nimport { MongoClient } from \"mongodb\";\n\nconst client = new MongoClient(process.env.MONGODB_URI);\n\nexport async function connectDb() {\n  await client.connect();\n  return client.db(\"lessons\");\n}\n\n// DNS seed list from mongodb+srv discovers replica set members",
        "output": "The server connects over TLS to the Atlas replica set using credentials from its environment, while the browser never receives the connection string.",
        "notes": [
          "Enable the database user's minimum required role instead of Atlas Admin; separate read-only analytics users from application writers.",
          "Use a dedicated production cluster or database and never point local tests at production data."
        ],
        "exercise": {
          "question": "Which URI suffix tells the MongoDB driver to discover hosts through a DNS seed list?",
          "codeSnippet": "const uri = \"mongodb___://cluster0.example.mongodb.net/lessons\";",
          "correctAnswer": "+srv",
          "hint": "It adds three characters before the usual :// in mongodb+srv://."
        }
      },
      {
        "heading": "Backups, monitoring, and scaling decisions",
        "description": [
          "Enable cloud backups and test restores before an incident; snapshots are not useful if nobody has verified the restore process.",
          "Monitor slow queries with the database profiler or Performance Advisor, then add indexes based on real workload patterns.",
          "Scale vertically for short spikes or horizontally with sharding for large data and write throughput; revisit capacity with traffic data."
        ],
        "code": "// Find recent slow operations (requires appropriate privileges)\nconst ops = await db.admin().command({\n  currentOp: 1,\n  active: true,\n  secs_running: { $gte: 2 },\n});\n\nconsole.log(ops.inprog.map((op) => ({\n  op: op.op,\n  ns: op.ns,\n  secs: op.secs_running,\n  plan: op.planSummary,\n})));",
        "output": "The command lists operations running for at least two seconds with their namespace and plan summary, making it easier to spot missing indexes or expensive scans.",
        "notes": [
          "Atlas alerts and logs should be integrated with your on-call workflow; a dashboard nobody monitors will not reduce downtime.",
          "Test backup restoration and failover procedures regularly, and document who can perform them during an incident."
        ],
        "exercise": {
          "question": "Which Atlas tool reviews slow queries and recommends index improvements?",
          "codeSnippet": "Review slow query patterns in Atlas Performance ___.",
          "correctAnswer": "Advisor",
          "hint": "It provides recommendations based on workload observations."
        }
      }
    ]
  }
]);
