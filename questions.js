// Locally stored question bank for the Quiz App.
window.QUIZ_QUESTIONS = [
  {
    id: 1,
    topic: "HTML5",
    question: "Which HTML5 element is intended for self-contained content that could be distributed independently, such as a blog post or news story?",
    options: ["<section>", "<article>", "<aside>", "<main>"],
    correctIndex: 1,
    explanation: "<article> represents a self-contained composition intended to be independently distributable or reusable."
  },
  {
    id: 2,
    topic: "CSS3",
    question: "In CSS Grid, which unit represents a fraction of the available space in the grid container?",
    options: ["em", "rem", "fr", "vw"],
    correctIndex: 2,
    explanation: "The fr unit divides remaining free space in a CSS Grid container proportionally across tracks."
  },
  {
    id: 3,
    topic: "JavaScript",
    question: "What does Array.prototype.map() return when called on an array?",
    options: [
      "The original array modified in place",
      "A single accumulated value",
      "A new array of the same length with transformed elements",
      "Undefined"
    ],
    correctIndex: 2,
    explanation: "map() creates and returns a new array populated with the results of calling a function on every element."
  },
  {
    id: 4,
    topic: "Web APIs",
    question: "Which method prevents a form submission from reloading the page inside a submit event listener?",
    options: [
      "event.stopPropagation()",
      "event.preventDefault()",
      "event.cancelBubble()",
      "event.returnValue = true"
    ],
    correctIndex: 1,
    explanation: "preventDefault() cancels the browser's default action for an event, such as submitting and reloading a form."
  },
  {
    id: 5,
    topic: "CSS3",
    question: "Which selector has the highest specificity in CSS?",
    options: [
      "A class selector (.card)",
      "An attribute selector ([type=\"text\"])",
      "An ID selector (#header)",
      "A pseudo-class selector (:hover)"
    ],
    correctIndex: 2,
    explanation: "ID selectors carry (1, 0, 0) specificity, outranking class, attribute, and pseudo-class selectors (0, 1, 0)."
  },
  {
    id: 6,
    topic: "JavaScript",
    question: "Which operator checks both value and type without performing type coercion?",
    options: ["==", "===", "=", "!="],
    correctIndex: 1,
    explanation: "Strict equality (===) compares both value and type directly without converting operands first."
  },
  {
    id: 7,
    topic: "Accessibility",
    question: "Which attribute announces dynamic status updates to screen readers without moving focus?",
    options: ["tabindex", "aria-live", "aria-hidden", "role=\"presentation\""],
    correctIndex: 1,
    explanation: "aria-live marks a region whose dynamic updates screen readers should announce politely or assertively."
  },
  {
    id: 8,
    topic: "Storage",
    question: "How does localStorage differ from sessionStorage in the browser?",
    options: [
      "localStorage persists across browser restarts; sessionStorage clears when the tab closes",
      "localStorage stores JavaScript objects without serialization",
      "sessionStorage is shared across all open browser tabs",
      "localStorage is automatically sent with every HTTP request"
    ],
    correctIndex: 0,
    explanation: "localStorage persists data across browser sessions, whereas sessionStorage is scoped to a single tab session."
  },
  {
    id: 9,
    topic: "JavaScript",
    question: "What is the purpose of JSON.stringify() when working with Web Storage?",
    options: [
      "To validate a JSON schema against types",
      "To parse a JSON string into a JavaScript object",
      "To convert a JavaScript value into a JSON-formatted string",
      "To encrypt sensitive keys before saving"
    ],
    correctIndex: 2,
    explanation: "Web Storage only stores strings, so JSON.stringify() serializes objects or arrays into JSON strings."
  },
  {
    id: 10,
    topic: "HTTP & Web",
    question: "Which HTTP status code indicates that a request succeeded and a new resource was created?",
    options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
    correctIndex: 1,
    explanation: "201 Created confirms the request succeeded and resulted in one or more new resources being created."
  }
];
