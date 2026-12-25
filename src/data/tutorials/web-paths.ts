import { createChapters } from "./helpers";

export const REACT_CHAPTERS = createChapters([
  {
    id: "react-intro",
    title: "React Introduction",
    section: "React Tutorial",
    summary: "Build your first component and learn how props and state make interfaces interactive.",
    sections: [
      {
        heading: "Your first component",
        description: [
          "React builds user interfaces from components. A component is a JavaScript function that returns JSX.",
          "JSX looks like HTML, but it lives inside JavaScript. Component names start with a capital letter.",
        ],
        code: `function Welcome() {\n  return <h1>Hello, React!</h1>;\n}\n\nexport default Welcome;`,
        output: "Hello, React!",
        exercise: {
          question: "What must a React component return?",
          codeSnippet: "function Card() { return ___; }",
          correctAnswer: "JSX",
          hint: "It looks like HTML inside JavaScript.",
        },
      },
      {
        heading: "Props and state",
        description: [
          "Props pass data into a component. State stores values that can change over time.",
          "Call the useState hook to create a state value and its setter. Updating state tells React to re-render.",
        ],
        code: `import { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count: {count}\n    </button>\n  );\n}`,
        output: "Count: 0",
        exercise: {
          question: "Which hook creates local component state?",
          codeSnippet: "const [value, setValue] = ___(0);",
          correctAnswer: "useState",
          hint: "It is named after the state it manages.",
        },
      },
    ],
  },
  {
    id: "react-advanced",
    title: "React Advanced Patterns",
    section: "React Advanced Topics",
    summary: "Render lists safely and synchronize components with effects.",
    sections: [
      {
        heading: "Lists and keys",
        description: [
          "Use map to transform data into elements. Every item needs a stable key so React can track it efficiently.",
          "Keys should be unique among siblings. Prefer database ids over array indexes when the list can change.",
        ],
        code: `const lessons = ["JSX", "Props", "State"];\n\nfunction LessonList() {\n  return (\n    <ul>\n      {lessons.map((lesson) => (\n        <li key={lesson}>{lesson}</li>\n      ))}\n    </ul>\n  );\n}`,
        output: "JSX\nProps\nState",
        exercise: {
          question: "Which prop helps React identify each item in a list?",
          codeSnippet: "<li ___={lesson.id}>{lesson.name}</li>",
          correctAnswer: "key",
          hint: "It must be unique among siblings.",
        },
      },
      {
        heading: "Effects and cleanup",
        description: [
          "useEffect runs side effects after rendering, such as timers or subscriptions.",
          "Return a cleanup function from the effect so React can remove the effect when the component unmounts.",
        ],
        code: `import { useEffect, useState } from "react";\n\nfunction Clock() {\n  const [seconds, setSeconds] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setSeconds((s) => s + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n  return <p>Seconds: {seconds}</p>;\n}`,
        output: "Seconds: 0",
        exercise: {
          question: "What should an effect return to clean up a subscription?",
          codeSnippet: "useEffect(() => { return ___; }, []);",
          correctAnswer: "cleanup function",
          hint: "It runs before the effect is removed.",
        },
      },
    ],
  },
  {
    id: "react-custom-hooks",
    title: "React Custom Hooks",
    section: "React Advanced Topics",
    summary: "Extract reusable stateful logic into custom hooks that start with the word use and compose built-in React hooks.",
    sections: [
      {
        heading: "Sharing stateful logic between components",
        description: [
          "A custom hook is a regular JavaScript function whose name starts with use and that calls other hooks.",
          "Custom hooks let components reuse logic without sharing state between them; each component gets its own copy of that state.",
          "Always follow the Rules of Hooks: call hooks at the top level and only from React functions or other hooks."
        ],
        code: `import { useEffect, useState } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return width;
}

function WidthBadge() {
  const width = useWindowWidth();
  return <span>Width: {width}px</span>;
}`,
        output: "Width: 1024px",
        notes: [
          "Return an object when a hook exposes several named values, or an array when order matters.",
          "Extract repeated useEffect logic into a hook before duplicating it across several components."
        ],
        exercise: {
          question: "Which built-in hook stores local state inside a custom hook?",
          codeSnippet: "const [open, setOpen] = ___(false);",
          correctAnswer: "useState",
          hint: "It returns the current value and an updater function."
        }
      },
    ],
  },
  {
  "id": "react-context",
  "title": "React Context & State Sharing",
  "section": "React Tutorial",
  "summary": "Share state across distant components with createContext, Provider, and useContext.",
  "sections": [
    {
      "heading": "Providing and consuming shared state",
      "description": [
        "createContext creates a context object with a default value. Wrap the part of the tree that needs it in Context.Provider.",
        "Components read the nearest provider value with useContext instead of receiving it through every intermediate prop.",
        "Keep state in the provider component and pass update functions through context when children need to change it."
      ],
      "code": "import { createContext, useContext, useState } from \"react\";\n\nconst ThemeContext = createContext(\"light\");\n\nfunction ThemeStatus() {\n  const theme = useContext(ThemeContext);\n  return <p>Current theme: {theme}</p>;\n}\n\nexport default function App() {\n  const [theme, setTheme] = useState(\"dark\");\n\n  return (\n    <ThemeContext.Provider value={theme}>\n      <ThemeStatus />\n      <button\n        onClick={() => setTheme(theme === \"dark\" ? \"light\" : \"dark\")}\n      >\n        Toggle theme\n      </button>\n    </ThemeContext.Provider>\n  );\n}",
      "output": "Current theme: dark",
      "notes": [
        "Avoid putting a new object literal into a provider value on every render unless consumers should all re-render.",
        "Context is best for shared app-wide values; keep component-specific state local when possible."
      ],
      "exercise": {
        "question": "Which React hook reads the value from the nearest context provider?",
        "codeSnippet": "const theme = ___(ThemeContext);",
        "correctAnswer": "useContext",
        "hint": "The hook name combines use with Context."
      }
    }
  ]
},
  {
    "id": "react-forms",
    "title": "React Forms & Controlled Inputs",
    "section": "React Tutorial",
    "summary": "Manage form state in React with controlled inputs, validation, and submit handlers.",
    "sections": [
      {
        "heading": "Keeping form values in state",
        "description": [
          "A controlled input receives its value from React state and updates that state through onChange on every keystroke.",
          "Call event.preventDefault() in the submit handler so the browser does not reload the page during client-side validation.",
          "Show validation messages in an element with role=\"alert\" so assistive technology announces problems promptly."
        ],
        "code": "import { useState, type FormEvent } from \"react\";\n\nexport default function LessonForm() {\n  const [title, setTitle] = useState(\"\");\n  const [error, setError] = useState(\"\");\n\n  function handleSubmit(event: FormEvent<HTMLFormElement>) {\n    event.preventDefault();\n    if (!title.trim()) {\n      setError(\"Enter a lesson title.\");\n      return;\n    }\n    setError(\"\");\n    console.log(\"Saved\", title.trim());\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <label>\n        Lesson title\n        <input\n          value={title}\n          onChange={(event) => setTitle(event.target.value)}\n        />\n      </label>\n      {error && <p role=\"alert\">{error}</p>}\n      <button type=\"submit\">Save lesson</button>\n    </form>\n  );\n}",
        "output": "Typing updates the input; submitting an empty title shows a validation alert, while a valid title logs a saved message.",
        "notes": [
          "Give every input a label or aria-label so the purpose of the field is clear to keyboard and screen-reader users.",
          "For larger forms, store fields in one object state and update them with a computed property name in the change handler."
        ],
        "exercise": {
          "question": "Which input prop connects a controlled field to state updates?",
          "codeSnippet": "<input value={title} ___={(event) => setTitle(event.target.value)} />",
          "correctAnswer": "onChange",
          "hint": "It runs whenever the input value changes."
        }
      }
    ]
  }
]);

export const NODE_CHAPTERS = createChapters([
  {
    id: "node-intro",
    title: "Node.js Introduction",
    section: "Node.js Tutorial",
    summary: "Run JavaScript on the server and work with Node's built-in modules.",
    sections: [
      {
        heading: "Run JavaScript with Node",
        description: [
          "Node.js runs the V8 JavaScript engine outside the browser. It is used for APIs, tools, and automation.",
          "Create a file named app.js and run it with node app.js. console.log writes to the terminal.",
        ],
        code: `console.log("Hello, Node.js!");\nconsole.log("The server is ready.");`,
        output: "Hello, Node.js!\nThe server is ready.",
        exercise: {
          question: "Which command runs a Node.js file named app.js?",
          codeSnippet: "___ app.js",
          correctAnswer: "node",
          hint: "It is the runtime command.",
        },
      },
      {
        heading: "Modules and the file system",
        description: [
          "Use require in CommonJS files to load built-in modules. The fs module reads and writes files.",
          "Always handle file errors in production code so a missing file does not crash the process silently.",
        ],
        code: `const fs = require("fs");\n\nfs.writeFileSync("note.txt", "Hello, Node!");\nconst text = fs.readFileSync("note.txt", "utf8");\nconsole.log(text);`,
        output: "Hello, Node!",
        exercise: {
          question: "Which built-in module reads and writes files in Node.js?",
          codeSnippet: 'const fs = require("___");',
          correctAnswer: "fs",
          hint: "It stands for file system.",
        },
      },
    ],
  },
  {
    id: "node-advanced",
    title: "Node.js APIs and Async I/O",
    section: "Node.js Advanced Topics",
    summary: "Create an HTTP server and use promises plus environment variables for production-ready APIs.",
    sections: [
      {
        heading: "Build an HTTP server",
        description: [
          "The http module creates servers without an extra framework. The callback receives request and response objects.",
          "Set the status code and content type before ending the response.",
        ],
        code: `const http = require("http");\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { "Content-Type": "application/json" });\n  res.end(JSON.stringify({ ok: true }));\n});\n\nserver.listen(3000, () => console.log("Listening on port 3000"));`,
        output: "Listening on port 3000",
        exercise: {
          question: "Which method starts an HTTP server listening on a port?",
          codeSnippet: "server.___(3000);",
          correctAnswer: "listen",
          hint: "It tells the server to wait for requests.",
        },
      },
      {
        heading: "Promises and environment variables",
        description: [
          "The fs/promises API returns promises that work with async and await.",
          "Environment variables configure secrets and deployment settings. Never commit a real API key to source control.",
        ],
        code: `const fs = require("fs/promises");\n\nasync function main() {\n  const port = process.env.PORT || 3000;\n  await fs.writeFile("log.txt", "Server starting");\n  console.log("Starting on port " + port);\n}\n\nmain();`,
        output: "Starting on port 3000",
        exercise: {
          question: "Which object reads environment variables in Node.js?",
          codeSnippet: "const port = ___.PORT || 3000;",
          correctAnswer: "process.env",
          hint: "It is a property of the process object.",
        },
      },
    ],
  },
  {
  "id": "node-fs-streams",
  "title": "Node.js File System & Streams",
  "section": "Node.js Tutorial",
  "summary": "Read and write files with the node:fs module and process large data efficiently with streams.",
  "sections": [
    {
      "heading": "Working with files and streams",
      "description": [
        "The node:fs/promises module provides async helpers such as readFile, writeFile, and mkdir.",
        "Streams process data in chunks, which keeps memory usage low for large files and network responses.",
        "Pipe a readable stream into a writable stream to copy or transform data without loading it all at once."
      ],
      "code": "const fs = require(\"node:fs\");\nconst { pipeline } = require(\"node:stream/promises\");\n\nasync function copy(source, target) {\n  await pipeline(\n    fs.createReadStream(source),\n    fs.createWriteStream(target),\n  );\n}\n\ncopy(\"large.log\", \"backup.log\");",
      "output": "large.log is copied to backup.log in chunks.",
      "notes": [
        "Use path.join to build paths that work across operating systems.",
        "Handle stream errors so failed copies do not leave file handles open."
      ],
      "exercise": {
        "question": "Which built-in Node.js module provides file system functions?",
        "codeSnippet": "const fs = require(\"node:___\");",
        "correctAnswer": "fs",
        "hint": "It is short for file system."
      }
    }
  ]
},
  {
  "id": "node-express-api",
  "title": "Node.js REST APIs with Express",
  "section": "Node.js Tutorial",
  "summary": "Build JSON REST endpoints with Express routes, middleware, request bodies, and status codes.",
  "sections": [
    {
      "heading": "Defining REST routes and middleware",
      "description": [
        "Express maps HTTP methods and URL patterns to handlers with app.get, app.post, app.put, and app.delete.",
        "Register express.json() middleware so JSON request bodies are available on req.body.",
        "Send JSON with res.json and use appropriate status codes such as 201 for a created resource and 404 for a missing one."
      ],
      "code": "const express = require(\"express\");\nconst app = express();\n\napp.use(express.json());\n\nconst lessons = [{ id: 1, title: \"File system\" }];\n\napp.get(\"/api/lessons\", (req, res) => {\n  res.json(lessons);\n});\n\napp.post(\"/api/lessons\", (req, res) => {\n  if (!req.body.title) {\n    return res.status(400).json({ error: \"Title is required\" });\n  }\n  const lesson = { id: lessons.length + 1, title: req.body.title };\n  lessons.push(lesson);\n  res.status(201).json(lesson);\n});\n\napp.listen(3000, () => {\n  console.log(\"API listening on http://localhost:3000\");\n});",
      "output": "API listening on http://localhost:3000",
      "notes": [
        "Validate and sanitize request bodies before saving data; never trust client input.",
        "Keep route handlers small and move database access and business logic into separate modules."
      ],
      "exercise": {
        "question": "Which Express method registers a handler for HTTP GET requests?",
        "codeSnippet": "app.___(\"/api/lessons\", (req, res) => res.json(lessons));",
        "correctAnswer": "get",
        "hint": "It matches the HTTP method name."
      }
    }
  ]
},
  {
    "id": "node-testing",
    "title": "Node.js Testing with node:test",
    "section": "Node.js Tutorial",
    "summary": "Write fast built-in tests in Node.js using node:test and node:assert/strict.",
    "sections": [
      {
        "heading": "Testing behavior without extra dependencies",
        "description": [
          "Node.js ships with the node:test runner, so a project can run unit tests using only the standard library.",
          "Each test registers a name and callback; failing assertions throw and mark that test as failed.",
          "The node:assert/strict module provides clear equality and error checks that work well with async tests."
        ],
        "code": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\n\nfunction normalizeTitle(title) {\n  if (!title.trim()) {\n    throw new Error(\"title is required\");\n  }\n  return title.trim().replace(/\\s+/g, \" \");\n}\n\ntest(\"normalizes extra whitespace in titles\", () => {\n  assert.equal(normalizeTitle(\"  Async   APIs  \"), \"Async APIs\");\n});\n\ntest(\"rejects empty titles\", () => {\n  assert.throws(() => normalizeTitle(\"\"), /title is required/);\n});",
        "output": "Tests pass: 2 passed, 0 failed.",
        "notes": [
          "Run the suite with node --test and point it at a tests directory or use the default test discovery patterns.",
          "Test observable behavior and edge cases such as empty input, invalid types, and rejected promises."
        ],
        "exercise": {
          "question": "Which built-in module specifier imports the Node.js test runner?",
          "codeSnippet": "import test from \"___\";",
          "correctAnswer": "node:test",
          "hint": "It is a built-in module prefixed with node:."
        }
      }
    ]
  },
  {
    "id": "react-testing",
    "title": "React Testing with Testing Library",
    "section": "React Tutorial",
    "summary": "Test React components through the user's perspective with Vitest, React Testing Library, and accessible queries.",
    "sections": [
      {
        "heading": "Querying elements like a user",
        "description": [
          "React Testing Library renders a component into a simulated DOM and encourages queries by role, label, or visible text instead of implementation details.",
          "Use screen.getByRole(\"button\", { name: /save/i }) to find controls as assistive technology would.",
          "The user-event package simulates real browser interactions such as typing and clicking, including focus and event order."
        ],
        "code": "// LessonForm.test.tsx\nimport { render, screen } from \"@testing-library/react\";\nimport userEvent from \"@testing-library/user-event\";\nimport { expect, test, vi } from \"vitest\";\nimport LessonForm from \"./LessonForm\";\n\ntest(\"shows a validation message for an empty title\", async () => {\n  const user = userEvent.setup();\n  render(<LessonForm onSubmit={vi.fn()} />);\n\n  await user.click(screen.getByRole(\"button\", { name: /save/i }));\n\n  expect(screen.getByRole(\"alert\")).toHaveTextContent(\n    \"Enter a lesson title.\",\n  );\n});",
        "output": "Vitest runs the test and confirms an alert appears when the empty form is submitted.",
        "notes": [
          "Prefer accessible queries such as getByRole and getByLabelText; they verify that the UI is usable with assistive technology too.",
          "Use findBy* queries when an element appears asynchronously and getBy* for elements that should already exist."
        ],
        "exercise": {
          "question": "Which Testing Library query waits for an element that appears asynchronously?",
          "codeSnippet": "const message = await screen.___(\"alert\");",
          "correctAnswer": "findByRole",
          "hint": "Its prefix indicates a promise-based query."
        }
      },
      {
        "heading": "Testing async UI and user behavior",
        "description": [
          "Mock network boundaries such as fetch instead of mocking child components, then assert the loading, success, and error states users see.",
          "Use waitFor or findBy queries for asynchronous updates, and verify that disabled or hidden controls behave correctly during pending requests.",
          "Testing Library cleans up rendered components automatically when your test setup registers afterEach(cleanup)."
        ],
        "code": "test(\"shows loaded lessons from the API\", async () => {\n  vi.stubGlobal(\n    \"fetch\",\n    vi.fn().mockResolvedValue({\n      ok: true,\n      json: async () => [{ id: \"react-testing\", title: \"React Testing\" }],\n    }),\n  );\n\n  render(<LessonList />);\n\n  expect(screen.getByText(/loading/i)).toBeInTheDocument();\n  expect(await screen.findByText(\"React Testing\")).toBeInTheDocument();\n  expect(fetch).toHaveBeenCalledWith(\"/api/lessons\");\n});",
        "output": "The test checks the loading state, waits for the mocked response to render, and verifies the request URL.",
        "notes": [
          "Reset mocks between tests with vi.restoreAllMocks or vi.resetAllMocks so call history does not leak.",
          "Test what the user can observe rather than internal state; refactoring component internals should not break good tests."
        ],
        "exercise": {
          "question": "Which Vitest helper replaces a global such as fetch for a test?",
          "codeSnippet": "vi.___(\"fetch\", vi.fn());",
          "correctAnswer": "stubGlobal",
          "hint": "It installs a temporary global value for the test."
        }
      }
    ]
  },
  {
    "id": "node-websockets",
    "title": "Node.js WebSockets & Real-Time Apps",
    "section": "Node.js Tutorial",
    "summary": "Add bidirectional real-time messaging with WebSockets, rooms, heartbeat checks, and authentication.",
    "sections": [
      {
        "heading": "Upgrading HTTP to WebSocket connections",
        "description": [
          "A WebSocket starts with an HTTP upgrade handshake, then keeps one persistent bidirectional connection for low-latency messages.",
          "The ws package lets an HTTP server share a port and emit connection events; each connected client is a WebSocket instance.",
          "Broadcast only to ready clients, handle invalid JSON safely, and close malformed connections instead of crashing the process."
        ],
        "code": "// npm install ws\nimport { WebSocketServer } from \"ws\";\n\nconst port = 8080;\nconst wss = new WebSocketServer({ port });\n\nwss.on(\"connection\", (socket) => {\n  socket.send(JSON.stringify({ type: \"welcome\" }));\n\n  socket.on(\"message\", (raw) => {\n    try {\n      const message = JSON.parse(raw.toString());\n      if (message.type === \"chat\") {\n        for (const client of wss.clients) {\n          if (client.readyState === client.OPEN) {\n            client.send(JSON.stringify({ type: \"chat\", text: message.text }));\n          }\n        }\n      }\n    } catch {\n      socket.close(1003, \"Invalid JSON\");\n    }\n  });\n});\n\nconsole.log(\"WebSocket server listening on ws://localhost:\" + port);",
        "output": "A browser connecting to ws://localhost:8080 receives a welcome message; valid chat messages are rebroadcast to every open client.",
        "notes": [
          "Keep message payloads small; high-frequency updates should be batched or throttled to avoid saturating clients.",
          "Validate message shape and limits on the server because clients can send arbitrary bytes at any time."
        ],
        "exercise": {
          "question": "Which WebSocket instance constant represents an open connection ready to send data?",
          "codeSnippet": "if (socket.readyState === socket.___) { socket.send(payload); }",
          "correctAnswer": "OPEN",
          "hint": "It is the opposite of CLOSED."
        }
      },
      {
        "heading": "Rooms, heartbeat, and authentication",
        "description": [
          "Attach client metadata during the upgrade request, such as a verified session user, before accepting the WebSocket.",
          "Group sockets by room ID and broadcast within the room; remove empty rooms and stale sockets to prevent memory leaks.",
          "Use ping/pong heartbeat checks to detect dead connections, and set limits on message size, rate, and idle lifetime."
        ],
        "code": "import { WebSocketServer } from \"ws\";\n\nconst wss = new WebSocketServer({ noServer: true, maxPayload: 16 * 1024 });\nconst rooms = new Map();\n\nexport function setupRealtime(server, verifyToken) {\n  server.on(\"upgrade\", (request, socket, head) => {\n    const url = new URL(request.url, \"http://localhost\");\n    const user = verifyToken(url.searchParams.get(\"token\"));\n    if (!user) {\n      socket.write(\"HTTP/1.1 401 Unauthorized\\r\\n\\r\\n\");\n      socket.destroy();\n      return;\n    }\n    wss.handleUpgrade(request, socket, head, (client) => {\n      wss.emit(\"connection\", client, request, user);\n    });\n  });\n\n  wss.on(\"connection\", (client, _request, user) => {\n    const room = \"lesson-123\";\n    if (!rooms.has(room)) rooms.set(room, new Set());\n    rooms.get(room).add(client);\n    client.isAlive = true;\n    client.on(\"pong\", () => { client.isAlive = true; });\n    client.on(\"close\", () => rooms.get(room)?.delete(client));\n    client.on(\"message\", () => {\n      for (const peer of rooms.get(room) ?? []) {\n        if (peer.readyState === peer.OPEN) {\n          peer.send(JSON.stringify({ from: user.id }));\n        }\n      }\n    });\n  });\n\n  const heartbeat = setInterval(() => {\n    for (const client of wss.clients) {\n      if (!client.isAlive) {\n        client.terminate();\n        continue;\n      }\n      client.isAlive = false;\n      client.ping();\n    }\n  }, 30000);\n  wss.on(\"close\", () => clearInterval(heartbeat));\n}",
        "output": "Unauthenticated upgrades receive 401 before connecting; authenticated clients join a room, receive peer messages, and dead sockets are terminated by the heartbeat.",
        "notes": [
          "Authenticate and authorize during the handshake or per message; a WebSocket stays open, so do not rely on a one-time page check alone.",
          "In multi-instance deployments, use a shared pub/sub broker such as Redis so messages reach clients connected to other servers."
        ],
        "exercise": {
          "question": "Which HTTP response status rejects an unauthorized WebSocket upgrade?",
          "codeSnippet": "socket.write(\"HTTP/1.1 ___ Unauthorized\\\\r\\\\n\\\\r\\\\n\");",
          "correctAnswer": "401",
          "hint": "It is the standard status code for missing or invalid authentication."
        }
      }
    ]
  }
]);
