# CCNA Exam Simulator

A web app to practice **CCNA networking exam questions by module**. Pick a module, answer a shuffled set of questions, and get instant results — with your progress auto-saved and a history of past attempts.

Built to study for the Cisco CCNA / networking course.

---

## Features

- **Practice by module** — questions grouped by topic
- **Multiple question types** — single choice, multiple choice, and matching
- **Shuffled questions** on every attempt
- **Auto-saved progress** — close the tab and resume an in-progress quiz (stored in `localStorage`)
- **Results & review** — final score, percentage, and a per-question review
- **Attempt history** — every finished quiz is saved with its date, module and score
- **No backend** — everything runs in the browser

---

## Tech stack

- **React 19** + **Vite**
- State with React hooks; persistence via `localStorage`

---

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
npm run preview   # preview the production build
```

---

## Project structure

```
src/
├── data/modules        — question banks, one per module
├── components/
│   ├── ModuleSelector  — choose a module / resume / view history
│   ├── QuizCard        — renders a question and captures the answer
│   ├── Results         — score, percentage and per-question review
│   └── History         — list of past attempts
└── App.jsx             — quiz flow and state
```
