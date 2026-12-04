# Quiz App

An interactive, zero-dependency multiple-choice **Quiz App** built with HTML5, CSS3, and vanilla JavaScript. Answer one question at a time, get instant feedback with explanations, automatically advance through the deck, and review a filterable breakdown of your score at the end.

## Features

- **Single-question focus:** Displays one question at a time with a live progress bar, topic tag, and score counter.
- **Mouse & keyboard selection:** Pick answers by clicking or pressing `A`–`D` / `1`–`4`.
- **Instant feedback:** Highlights the correct answer and your selection immediately, locks choices to prevent duplicate scoring, and shows a brief explanation.
- **Automatic question navigation:** Smoothly advances to the next question after `1.7s` with a visual countdown indicator.
- **Final score & personal best:** Calculates total score, accuracy percentage, and correct/incorrect counts, and persists your personal best in `localStorage`.
- **Filterable answer summary:** Review every question with your selected answer vs. the correct answer, filtered by **All**, **Correct**, or **Incorrect**.
- **Local question bank:** Stores 32 general knowledge questions locally in `questions.js` and picks 10 random questions on every new attempt or retake with no backend or build step required.

## Tech Stack

- **HTML5** — Semantic structure and `aria-live` status updates
- **CSS3** — Custom properties, responsive layout, and `prefers-reduced-motion` support
- **JavaScript (ES6+)** — State management, keyboard navigation, and `localStorage` persistence

## Project Structure

```text
.
├── index.html      # App markup (start, active quiz, and summary views)
├── styles.css      # Design tokens, layout, answer states, and responsive styles
├── questions.js    # Locally stored 32-question bank (window.QUIZ_QUESTIONS)
├── app.js          # Quiz state machine, random 10-question draw, scoring, and summary
└── README.md       # Project documentation
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/georgybenoy/quiz-app.git
   cd quiz-app
   ```
2. Open `index.html` directly in your browser, or serve the folder locally:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Customizing Questions

Edit `questions.js` to add, remove, or modify items in `window.QUIZ_QUESTIONS`. Each question uses this structure:

```js
{
  id: 1,
  topic: "Space",
  question: "Which planet is known as the Red Planet?",
  options: ["Venus", "Mars", "Jupiter", "Saturn"],
  correctIndex: 1, // 0-based index of the correct option
  explanation: "Brief explanation shown immediately after answering."
}
```

To adjust the auto-advance delay or number of questions per round, update `AUTO_ADVANCE_MS` or `QUIZ_SIZE` at the top of `app.js`.
