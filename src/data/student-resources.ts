import type { LearningCategory } from "@/types/tutorial";

export interface LearningMethod {
  title: string;
  description: string;
  steps: string[];
}

export interface StudentCourse {
  title: string;
  provider: string;
  description: string;
  url: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  free: boolean;
  category: LearningCategory;
}

export const LEARNING_METHODS: LearningMethod[] = [
  {
    title: "Active recall",
    description:
      "Close the lesson and explain the idea from memory before checking the answer.",
    steps: [
      "Read one short lesson.",
      "Hide the notes and write the key idea.",
      "Compare, correct, and repeat tomorrow.",
    ],
  },
  {
    title: "Project-based learning",
    description:
      "Build a small useful project so every concept has a real job to do.",
    steps: [
      "Pick one tiny outcome, such as a calculator or API.",
      "Build the smallest working version.",
      "Add one feature and one test at a time.",
    ],
  },
  {
    title: "Spaced repetition",
    description:
      "Review at increasing intervals instead of cramming everything once.",
    steps: [
      "Review after one day.",
      "Review again after three days.",
      "Review after one week and teach it to someone.",
    ],
  },
  {
    title: "Feynman technique",
    description:
      "Explain the topic in simple language to expose the gaps in your understanding.",
    steps: [
      "Write the concept as if teaching a beginner.",
      "Circle every vague sentence.",
      "Return to the lesson and rewrite the explanation.",
    ],
  },
  {
    title: "Pair programming",
    description:
      "One person writes code while the other reviews, asks questions, and suggests tests.",
    steps: [
      "Agree on one small task.",
      "Swap driver and reviewer every 15 minutes.",
      "Finish with a short retrospective.",
    ],
  },
  {
    title: "Build, break, fix",
    description:
      "Learn by intentionally breaking working code, reading the error, and repairing it.",
    steps: [
      "Start from a working example.",
      "Change one thing and predict the failure.",
      "Read the real diagnostic and explain the fix.",
    ],
  },
];

export const COURSE_LINKS: StudentCourse[] = [
  {
    title: "JavaScript Algorithms and Data Structures",
    provider: "freeCodeCamp",
    description:
      "A free, project-based path covering JavaScript fundamentals, algorithms, and data structures.",
    url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
    level: "Beginner",
    free: true,
    category: "web",
  },
  {
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard University",
    description:
      "A rigorous introduction to computational thinking, C, Python, SQL, and web development.",
    url: "https://cs50.harvard.edu/x/",
    level: "Beginner",
    free: true,
    category: "foundations",
  },
  {
    title: "MDN Web Docs Learning Area",
    provider: "MDN",
    description:
      "Structured HTML, CSS, and JavaScript lessons with accessible examples and references.",
    url: "https://developer.mozilla.org/en-US/docs/Learn",
    level: "Beginner",
    free: true,
    category: "web",
  },
  {
    title: "React Learn",
    provider: "React Team",
    description:
      "The official React tutorial for components, state, effects, and modern application structure.",
    url: "https://react.dev/learn",
    level: "Intermediate",
    free: true,
    category: "web",
  },
  {
    title: "Node.js Learn",
    provider: "Node.js",
    description:
      "Official guides for the Node.js runtime, modules, asynchronous JavaScript, and HTTP servers.",
    url: "https://nodejs.org/en/learn",
    level: "Intermediate",
    free: true,
    category: "web",
  },
  {
    title: "MongoDB University",
    provider: "MongoDB",
    description:
      "Free courses on document modeling, CRUD operations, indexing, and aggregation.",
    url: "https://learn.mongodb.com/",
    level: "Intermediate",
    free: true,
    category: "data",
  },
  {
    title: "SQLBolt",
    provider: "SQLBolt",
    description:
      "Interactive SQL lessons that teach queries, joins, aggregation, and database thinking.",
    url: "https://sqlbolt.com/",
    level: "Beginner",
    free: true,
    category: "data",
  },
  {
    title: "Kaggle Learn",
    provider: "Kaggle",
    description:
      "Short practical courses on Python, pandas, data visualization, machine learning, and AI.",
    url: "https://www.kaggle.com/learn",
    level: "Beginner",
    free: true,
    category: "ai",
  },
  {
    title: "Machine Learning Specialization",
    provider: "DeepLearning.AI",
    description:
      "A foundational machine learning course covering supervised learning and practical model evaluation.",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
    level: "Intermediate",
    free: false,
    category: "ai",
  },
  {
    title: "Practical Deep Learning for Coders",
    provider: "fast.ai",
    description:
      "A hands-on deep learning course that starts with working models and builds up the theory.",
    url: "https://course.fast.ai/",
    level: "Intermediate",
    free: true,
    category: "ai",
  },
  {
    title: "Hugging Face LLM Course",
    provider: "Hugging Face",
    description:
      "Learn transformers, fine-tuning, datasets, and deployment for modern language models.",
    url: "https://huggingface.co/learn/llm-course",
    level: "Intermediate",
    free: true,
    category: "ai",
  },
  {
    title: "OpenAI Cookbook",
    provider: "OpenAI",
    description:
      "Practical examples for prompting, retrieval, evaluation, embeddings, and production LLM apps.",
    url: "https://cookbook.openai.com/",
    level: "Advanced",
    free: true,
    category: "ai",
  },
  {
    title: "The Missing Semester",
    provider: "MIT",
    description:
      "Essential shell, scripting, Git, debugging, and tooling skills for working developers.",
    url: "https://missing.csail.mit.edu/",
    level: "Beginner",
    free: true,
    category: "tooling",
  },
  {
    title: "PowerShell Documentation",
    provider: "Microsoft Learn",
    description:
      "Official PowerShell learning paths for automation, objects, modules, and Windows administration.",
    url: "https://learn.microsoft.com/en-us/powershell/",
    level: "Beginner",
    free: true,
    category: "tooling",
  },
];

export const LEARNING_CATEGORY_LABELS: Record<LearningCategory, string> = {
  foundations: "Programming foundations",
  web: "Web development",
  systems: "Systems and compiled languages",
  mobile: "Mobile development",
  data: "Data and databases",
  ai: "AI, ML, and LLMs",
  tooling: "Shell and automation",
};
