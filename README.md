# W3Schools Clone - Interactive Learning Platform 🎓

A modern, responsive clone of [W3Schools](https://www.w3schools.com/) built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

Features an automated pipeline that progressively develops and integrates complete guides for programming languages, running tests, merging feature branches, and syncing to GitHub.

---

## 🚀 Features

- **Iconic W3Schools Design**: Authentic navigation bar, language switcher, dark/green branding, and lesson structure.
- **Interactive "Try it Yourself »" Sandbox**: In-browser code playground allowing readers to modify and run code snippets with simulated real-time execution.
- **"Test Yourself With Exercises"**: In-chapter quizzes and fill-in-the-blank challenges with hints and immediate feedback.
- **Language Progression Engine**:
  - **Day 1**: **Python** (16 complete chapters from Syntax to Object-Oriented Programming).
  - **Day 2**: **JavaScript** (ES6+, DOM, Asynchronous JavaScript).
  - **Day 3**: **HTML5** & Web Standards.
  - **Day 4**: **CSS3** & Responsive Layouts.
  - **Day 5**: **SQL** & Database Management.
- **Automated Git Workflow**: Every language guide is authored on a separate `feature/<language>-tutorial` branch, verified via build checks, merged cleanly into `main`, and pushed to GitHub.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Hosting & CI/CD**: GitHub with automated scheduled background sidecar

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

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📜 Automation Roadmap Status

Tracked in `languages_progress.json`:
- [x] Day 1: Python Complete Guide (`feature/python-tutorial` merged to `main`)
- [ ] Day 2: JavaScript Modern Guide
- [ ] Day 3: HTML5 Foundations
- [ ] Day 4: CSS3 & Responsive Design
- [ ] Day 5: SQL Database Guide
