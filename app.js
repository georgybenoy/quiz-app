(() => {
  const AUTO_ADVANCE_MS = 1700;
  const QUIZ_SIZE = 10;
  const BEST_SCORE_KEY = "quiz_app_best_score";
  const OPTION_LETTERS = ["A", "B", "C", "D"];

  const allQuestions = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  const state = {
    activeQuestions: [],
    currentIndex: 0,
    score: 0,
    locked: false,
    answers: [],
    advanceTimer: null,
    activeFilter: "all"
  };

  // DOM references
  const startView = document.getElementById("startView");
  const quizView = document.getElementById("quizView");
  const summaryView = document.getElementById("summaryView");

  const topMeta = document.getElementById("topMeta");
  const liveScore = document.getElementById("liveScore");
  const questionCountBadge = document.getElementById("questionCountBadge");
  const bestScoreFact = document.getElementById("bestScoreFact");
  const bestScoreValue = document.getElementById("bestScoreValue");
  const startBtn = document.getElementById("startBtn");

  const questionCounter = document.getElementById("questionCounter");
  const topicTag = document.getElementById("topicTag");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const questionText = document.getElementById("questionText");
  const optionsList = document.getElementById("optionsList");

  const feedbackBanner = document.getElementById("feedbackBanner");
  const feedbackIcon = document.getElementById("feedbackIcon");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackExplanation = document.getElementById("feedbackExplanation");
  const autoAdvanceBar = document.getElementById("autoAdvanceBar");

  const finalScore = document.getElementById("finalScore");
  const finalTotal = document.getElementById("finalTotal");
  const summarySubtitle = document.getElementById("summarySubtitle");
  const correctCountChip = document.getElementById("correctCountChip");
  const incorrectCountChip = document.getElementById("incorrectCountChip");
  const accuracyChip = document.getElementById("accuracyChip");
  const reviewList = document.getElementById("reviewList");
  const reviewEmpty = document.getElementById("reviewEmpty");
  const restartBtn = document.getElementById("restartBtn");
  const filterTabs = document.querySelectorAll(".filter-tab");

  function loadBestScore() {
    try {
      const raw = localStorage.getItem(BEST_SCORE_KEY);
      if (raw === null) return null;
      const parsed = Number(raw);
      return Number.isFinite(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveBestScore(score) {
    try {
      const currentBest = loadBestScore();
      if (currentBest === null || score > currentBest) {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      }
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }

  function pickRandomQuestions(pool, count) {
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  function renderStartScreen() {
    const roundSize = Math.min(QUIZ_SIZE, allQuestions.length);
    questionCountBadge.textContent = `${roundSize} random questions (${allQuestions.length} in bank)`;
    const best = loadBestScore();
    if (best !== null) {
      bestScoreFact.hidden = false;
      bestScoreValue.textContent = `${best} / ${roundSize}`;
    } else {
      bestScoreFact.hidden = true;
    }

    startView.hidden = false;
    quizView.hidden = true;
    summaryView.hidden = true;
    topMeta.hidden = true;
  }

  function startQuiz() {
    clearTimeout(state.advanceTimer);
    state.activeQuestions = pickRandomQuestions(allQuestions, QUIZ_SIZE);
    state.currentIndex = 0;
    state.score = 0;
    state.locked = false;
    state.answers = [];
    state.activeFilter = "all";

    startView.hidden = true;
    summaryView.hidden = true;
    quizView.hidden = false;
    topMeta.hidden = false;

    updateScoreDisplay();
    renderQuestion();
  }

  function updateScoreDisplay() {
    liveScore.textContent = `Score: ${state.score}`;
  }

  function renderQuestion() {
    const total = state.activeQuestions.length;
    const item = state.activeQuestions[state.currentIndex];
    if (!item) {
      showSummary();
      return;
    }

    state.locked = false;
    feedbackBanner.hidden = true;
    feedbackBanner.classList.remove("is-correct", "is-incorrect");
    autoAdvanceBar.style.animation = "none";

    const questionNumber = state.currentIndex + 1;
    const progressPercent = Math.round((questionNumber / total) * 100);

    questionCounter.textContent = `Question ${questionNumber} of ${total}`;
    topicTag.textContent = item.topic;
    progressBar.setAttribute("aria-valuenow", String(progressPercent));
    progressFill.style.width = `${progressPercent}%`;
    questionText.textContent = item.question;

    optionsList.innerHTML = "";
    item.options.forEach((optionText, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.dataset.index = String(index);

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = OPTION_LETTERS[index] || String(index + 1);

      const label = document.createElement("span");
      label.className = "option-label";
      label.textContent = optionText;

      const status = document.createElement("span");
      status.className = "option-status";
      status.setAttribute("aria-hidden", "true");

      button.append(keyBadge, label, status);
      button.addEventListener("click", () => handleAnswerSelection(index));
      optionsList.appendChild(button);
    });
  }

  function handleAnswerSelection(selectedIndex) {
    if (state.locked) return;
    const item = state.activeQuestions[state.currentIndex];
    if (!item || selectedIndex < 0 || selectedIndex >= item.options.length) return;

    state.locked = true;
    const isCorrect = selectedIndex === item.correctIndex;
    if (isCorrect) {
      state.score += 1;
      updateScoreDisplay();
    }

    state.answers.push({
      questionNumber: state.currentIndex + 1,
      question: item.question,
      topic: item.topic,
      selectedText: item.options[selectedIndex],
      correctText: item.options[item.correctIndex],
      isCorrect,
      explanation: item.explanation
    });

    const optionButtons = optionsList.querySelectorAll(".option-btn");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      const statusEl = btn.querySelector(".option-status");

      if (idx === item.correctIndex) {
        btn.classList.add("is-correct");
        statusEl.textContent = "Correct";
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("is-incorrect");
        statusEl.textContent = "Your pick";
      } else {
        btn.classList.add("is-muted");
      }
    });

    feedbackBanner.hidden = false;
    feedbackBanner.classList.remove("is-correct", "is-incorrect");
    feedbackBanner.classList.add(isCorrect ? "is-correct" : "is-incorrect");

    feedbackIcon.textContent = isCorrect ? "✓" : "✕";
    feedbackTitle.textContent = isCorrect
      ? "Correct!"
      : `Incorrect — the answer is ${OPTION_LETTERS[item.correctIndex]}.`;
    feedbackExplanation.textContent = item.explanation;

    // Trigger CSS countdown bar animation
    void autoAdvanceBar.offsetWidth;
    autoAdvanceBar.style.animation = `shrinkBar ${AUTO_ADVANCE_MS}ms linear forwards`;

    clearTimeout(state.advanceTimer);
    state.advanceTimer = setTimeout(() => {
      state.currentIndex += 1;
      if (state.currentIndex < state.activeQuestions.length) {
        renderQuestion();
      } else {
        showSummary();
      }
    }, AUTO_ADVANCE_MS);
  }

  function getPerformanceMessage(score, total) {
    const ratio = total > 0 ? score / total : 0;
    if (ratio === 1) return "Perfect score — every answer nailed.";
    if (ratio >= 0.8) return "Strong showing across the board.";
    if (ratio >= 0.5) return "Solid foundation, with a few spots to revisit.";
    return "Good warm-up — review the missed answers below and try again.";
  }

  function showSummary() {
    clearTimeout(state.advanceTimer);
    quizView.hidden = true;
    topMeta.hidden = true;
    summaryView.hidden = false;

    const total = state.activeQuestions.length;
    const correctCount = state.score;
    const incorrectCount = total - correctCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    saveBestScore(correctCount);

    finalScore.textContent = String(correctCount);
    finalTotal.textContent = `/ ${total}`;
    summarySubtitle.textContent = getPerformanceMessage(correctCount, total);

    correctCountChip.textContent = `${correctCount} correct`;
    incorrectCountChip.textContent = `${incorrectCount} incorrect`;
    accuracyChip.textContent = `${accuracy}% accuracy`;

    setFilter("all");
  }

  function setFilter(filter) {
    state.activeFilter = filter;
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderReviewList();
  }

  function renderReviewList() {
    const filtered = state.answers.filter((entry) => {
      if (state.activeFilter === "correct") return entry.isCorrect;
      if (state.activeFilter === "incorrect") return !entry.isCorrect;
      return true;
    });

    reviewList.innerHTML = "";
    reviewEmpty.hidden = filtered.length > 0;

    filtered.forEach((entry) => {
      const li = document.createElement("li");
      li.className = `review-item ${entry.isCorrect ? "is-correct" : "is-incorrect"}`;

      const head = document.createElement("div");
      head.className = "review-item-head";

      const num = document.createElement("span");
      num.className = "review-number";
      num.textContent = `Question ${entry.questionNumber} (${entry.topic})`;

      const badge = document.createElement("span");
      badge.className = "review-badge";
      badge.textContent = entry.isCorrect ? "Correct" : "Incorrect";

      head.append(num, badge);

      const qText = document.createElement("p");
      qText.className = "review-question";
      qText.textContent = entry.question;

      const answers = document.createElement("div");
      answers.className = "review-answers";

      const userPick = document.createElement("div");
      userPick.innerHTML = `Your answer: <strong></strong>`;
      userPick.querySelector("strong").textContent = entry.selectedText;
      answers.appendChild(userPick);

      if (!entry.isCorrect) {
        const rightAnswer = document.createElement("div");
        rightAnswer.innerHTML = `Correct answer: <strong></strong>`;
        rightAnswer.querySelector("strong").textContent = entry.correctText;
        answers.appendChild(rightAnswer);
      }

      li.append(head, qText, answers);
      reviewList.appendChild(li);
    });
  }

  // Event bindings
  startBtn.addEventListener("click", startQuiz);
  restartBtn.addEventListener("click", startQuiz);

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setFilter(tab.dataset.filter || "all");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (quizView.hidden || state.locked) return;
    const key = event.key.toUpperCase();
    const letterIndex = OPTION_LETTERS.indexOf(key);
    if (letterIndex !== -1) {
      handleAnswerSelection(letterIndex);
      return;
    }

    const num = Number(event.key);
    if (num >= 1 && num <= 4) {
      handleAnswerSelection(num - 1);
    }
  });

  renderStartScreen();
})();
