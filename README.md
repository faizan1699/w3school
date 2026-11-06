# W3Schools Clone - Interactive Learning Platform 🎓

A modern, responsive clone of [W3Schools](https://www.w3schools.com/) built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

Features guided lessons, interactive exercises, language assessments, learning reports, and cloud-backed, publicly verifiable course certificates.

---

## 🚀 Features

- **Iconic W3Schools Design**: Authentic navigation bar, language switcher, dark/green branding, and lesson structure.
- **Interactive "Try it Yourself »" Sandbox**: In-browser code playground allowing readers to modify and run code snippets with simulated real-time execution.
- **Language paths**: Tutorials and exercises for Python, R, JavaScript, HTML, CSS, SQL, TypeScript, C++, Java, Go, Rust, C, C#, PHP, Ruby, Kotlin, and Swift.
- **Course quizzes**: A server-scored assessment for every language path, with a 75% passing score.
- **Learning reports**: Lesson progress in the current browser and cloud-saved quiz attempts.
- **Course certificates**: Issue a certificate after a passing quiz and share its public verification page.
- **Feature workflow**: Changes are isolated on feature branches, merged into `staging`, then integrated into `main`.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: MongoDB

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

## Cloud assessments, reports, and certificates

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
