export interface HelpArticle {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: "save-lessons",
    category: "Lessons",
    question: "How do I save a lesson for later?",
    answer:
      "Open a tutorial and choose Save lesson. Your saved lessons are available from the Saved lessons page in this browser.",
  },
  {
    id: "progress-storage",
    category: "Progress",
    question: "Does my learning progress sync between devices?",
    answer:
      "Lesson progress and notes are stored in this browser and do not sync automatically. Open Learning progress to export a backup and import it on another device.",
  },
  {
    id: "offline-lessons",
    category: "Offline",
    question: "Can I study without an internet connection?",
    answer:
      "Lessons you have already opened may be available offline. Saved lessons, notes, and progress stored in this browser remain available on this device.",
  },
  {
    id: "code-execution",
    category: "Code playground",
    question: "Which languages can I run in the code playground?",
    answer:
      "JavaScript runs in an isolated browser worker. Other languages receive static checks and diagnostics; they are not compiled or executed by this site.",
  },
  {
    id: "quiz-results",
    category: "Quizzes",
    question: "Where can I find my quiz results?",
    answer:
      "Open Reports to review saved quiz attempts. Cloud reports require the site to be configured with its database service; your anonymous learner ID is stored in this browser.",
  },
  {
    id: "certificates",
    category: "Certificates",
    question: "How do I earn a course certificate?",
    answer:
      "Complete the course quiz and score at least 75%. You can then issue a shareable certificate with a public verification page.",
  },
  {
    id: "browser-data",
    category: "Progress",
    question: "What happens if I clear browser data?",
    answer:
      "Saved lessons, notes, and local progress can be removed when browser storage is cleared. Export a backup from Learning progress before clearing data.",
  },
];
