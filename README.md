# W3Schools Clone — Interactive Learning Platform 🎓

A modern, responsive learning platform inspired by [W3Schools](https://www.w3schools.com/), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

It includes guided lessons, real JavaScript execution in the browser, exercises, quizzes, learning reports, verifiable certificates, categorized learning paths, a student hub, and AI/ML/LLM study tracks.

> **Author:** **Faizan Rasheed**
> **GitHub:** [@faizan1699](https://github.com/faizan1699)
> **Email:** [faizanrasheed169@gmail.com](mailto:faizanrasheed169@gmail.com)
> **Repository:** [github.com/faizan1699/w3school](https://github.com/faizan1699/w3school)

If you clone or fork this project, please keep the author credit, GitHub link, and email in the source, README, footer, and license. See [NOTICE](NOTICE).

---

## 🚀 Features

- **Iconic W3Schools-inspired design**: Familiar navigation, language switcher, lesson layout, and dark/green branding.
- **Real JavaScript playground**: JavaScript runs in an isolated Web Worker with console capture, runtime error reporting, and a 3-second timeout. Network access is blocked.
- **Honest language checks**: Non-JavaScript languages receive static validation and syntax diagnostics instead of pretending to compile natively in the browser.
- **25 learning paths**: Python, R, JavaScript, HTML, CSS, SQL, TypeScript, C, C++, C#, Java, Go, Rust, PHP, Ruby, Kotlin, Swift, Bash, PowerShell, React, Node.js, MongoDB, Machine Learning, Artificial Intelligence, and LLM Engineering.
- **Advanced topics for every path**: Each language includes an advanced chapter covering production patterns, performance, safety, or real-world workflows.
- **Categorized paths**: Foundations, web development, systems, mobile, data, AI/ML/LLM, and shell automation.
- **Student hub**: Learning methods, study plans, curated free courses, and live community articles.
- **Free API integration**: The student hub loads articles from the free DEV Community API and repository stats from the public GitHub API, with static fallbacks when offline.
- **Quizzes and certificates**: A server-scored assessment for every path, with a 75% passing score and a shareable certificate verification page.
- **Learning reports**: Lesson progress in the current browser and cloud-saved quiz attempts.
- **Offline/PWA support**: Service worker caching, install prompt, offline banner, and cached learning assets.
- **Learner help center**: Search and filter common support articles, expand answers, and contact the maintainer or report an issue.
- **Feature workflow**: Changes are isolated on feature branches, merged into `staging`, then integrated into `main`.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React with a local GitHub icon
- **Database**: MongoDB
- **Execution**: Browser Web Worker for JavaScript
- **Free data APIs**: DEV Community API and GitHub REST API

---

## 💻 Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/faizan1699/w3school.git
   cd w3school
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional for local lessons; required for cloud reports and certificates):
   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

6. **Type-check and build for production**:
   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

If port `3000` is already in use, run `npm run dev -- -p 3001` or `PORT=3001 npm run start`.

---

## ☁️ Cloud Assessments, Reports, and Certificates

The quiz, report, and certificate APIs use MongoDB. Copy `.env.example` to
`.env.local`, then set `MONGODB_URI` to a MongoDB connection string and
optionally set `MONGODB_DATABASE` (defaults to `w3school`). Keep the connection
string server-side; do not prefix it with `NEXT_PUBLIC_` or commit it.

Quiz results are associated with a random ID stored in the learner's browser.
There is no sign-in or cross-device recovery; clearing browser storage loses
access to that learner's cloud reports and certificates. Certificate
verification is public: a certificate page displays the learner-entered name,
course, score, and issue date. The platform verifies assessment completion, not
the learner's real-world identity or accreditation.

### Security and environment safety

- `.env` and `.env.local` are local-only and ignored by Git.
- `.env.example` is the only tracked environment file and contains placeholders.
- The MongoDB URI must stay server-side; never prefix it with `NEXT_PUBLIC_`.
- Rotate a credential immediately if it is exposed, then purge it from history.
- API routes apply best-effort validation and per-instance rate limits. A
  multi-instance deployment should add a shared rate-limit store.
- Report vulnerabilities privately using [SECURITY.md](SECURITY.md), not a public
  issue.

---

## 📚 Student Learning Hub

Open `/courses` for:

- **Learning methods**: active recall, project-based learning, spaced repetition, the Feynman technique, pair programming, and build/break/fix.
- **Advanced paths**: categorized tutorials with advanced topics for every language.
- **Curated courses**: free and paid external courses from freeCodeCamp, Harvard CS50, MDN, React, Node.js, MongoDB University, Kaggle, DeepLearning.AI, fast.ai, Hugging Face, OpenAI Cookbook, MIT, and Microsoft Learn.
- **Community articles**: latest developer posts from the free DEV Community API.
- **Repository stats**: stars, forks, and open issues from the public GitHub API.

The app degrades gracefully if a free API is unavailable: the course list and fallback article links remain usable offline.

---

## 🗂️ Project Structure

```text
src/
  app/                 Next.js App Router pages and API routes, including /help
  components/
    code/              Playground editor, toolbar, and result panels
    home/              Home page sections and categorized paths
    lesson/            Lesson rendering and navigation
    student/           Student hub cards, methods, courses, articles
    HelpArticleSearch.tsx Searchable, topic-filtered help articles
  data/
    help.ts            Common support questions and answers
    tutorials/         Tutorial chapters, advanced topics, and helpers
    author.ts          Author attribution and contact details
    languages.ts       Learning paths and category metadata
    quizzes.ts         Quiz question banks
    student-resources.ts Learning methods and curated course links
  dto/                 Typed data-transfer objects for components and APIs
  lib/
    code-runner.ts     Validation and JavaScript execution orchestrator
    free-apis.ts       DEV Community and GitHub API helpers with fallbacks
public/
  runners/js-runner.js Isolated JavaScript Web Worker
  humans.txt           Human-readable author attribution
```

---

## 🧪 Validation

- Run `npx tsc --noEmit` for TypeScript checks.
- Run `npm run build` for a production build.
- Open `/courses` and a tutorial lesson to verify the student hub and new paths.
- Open a JavaScript lesson and try `console.log("Hello")` plus an invalid call such as `console.ddddlog("Hello")` to see real diagnostics.

Only JavaScript executes natively in the browser. Other languages are validated statically; the UI labels those results honestly.

---

## 📄 License and Attribution

This project is released under the **MIT License**. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

**Copyright © 2026 Faizan Rasheed.**

When you clone, fork, redistribute, or reuse this project, keep the following attribution in the source and documentation:

- **Author:** Faizan Rasheed
- **GitHub:** https://github.com/faizan1699
- **Email:** faizanrasheed169@gmail.com
- **Repository:** https://github.com/faizan1699/w3school

---

## 🤝 Contributing

1. Create a feature branch from `staging`.
2. Keep components small and focused (250 lines or fewer).
3. Add or update DTOs when data crosses component or API boundaries.
4. Run `npx tsc --noEmit` and `npm run build`.
5. Merge the feature branch into `staging`, then merge `staging` into `main`.

Built with care by **Faizan Rasheed** — [GitHub](https://github.com/faizan1699) · [Email](mailto:faizanrasheed169@gmail.com)
