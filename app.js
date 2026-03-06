// =====================================================
//  STAR WARS HARDCORE TRIVIA — GAME ENGINE
// =====================================================

const QUIZ_LENGTH = 10;
const TIME_LIMITS = { padawan: 30, jedi: 22, master: 15 };
const POINTS = {
  padawan: { base: 100, time_bonus: 5 },
  jedi:    { base: 150, time_bonus: 8 },
  master:  { base: 250, time_bonus: 12 }
};

// ─── STATE ──────────────────────────────────────────
const state = {
  difficulty: "padawan",
  categories: new Set(["canon", "legends", "lore", "behind"]),
  questions: [],
  currentIdx: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  missed: [],      // { question, correctAnswer, lore }
  timer: null,
  timeLeft: 30,
  answered: false,
};

// ─── DOM REFS ────────────────────────────────────────
const $ = id => document.getElementById(id);

const screens = {
  title:   $("screen-title"),
  quiz:    $("screen-quiz"),
  results: $("screen-results"),
};

// ─── SCREEN MANAGEMENT ───────────────────────────────
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

// ─── TITLE SCREEN SETUP ──────────────────────────────
function initTitleScreen() {
  // Difficulty buttons
  document.querySelectorAll(".diff-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.difficulty = btn.dataset.diff;
    });
  });

  // Category buttons (toggle)
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      if (state.categories.has(cat)) {
        // Don't allow deselecting all
        if (state.categories.size > 1) {
          state.categories.delete(cat);
          btn.classList.remove("active");
        }
      } else {
        state.categories.add(cat);
        btn.classList.add("active");
      }
    });
  });

  $("btn-start").addEventListener("click", startGame);
  $("btn-retry").addEventListener("click", () => startGame());
  $("btn-home").addEventListener("click", () => showScreen("title"));
  $("btn-next").addEventListener("click", advanceQuestion);
}

// ─── GAME INIT ────────────────────────────────────────
function startGame() {
  // Filter questions by selected categories and difficulty
  const pool = QUESTIONS.filter(q => {
    const catOk = state.categories.has(q.category);
    const diffOk = difficultyLevel(q.difficulty) <= difficultyLevel(state.difficulty);
    return catOk && diffOk;
  });

  if (pool.length < QUIZ_LENGTH) {
    // If not enough questions, use all available
    state.questions = shuffle(pool).slice(0, pool.length);
  } else {
    state.questions = shuffle(pool).slice(0, QUIZ_LENGTH);
  }

  state.currentIdx = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctCount = 0;
  state.missed = [];

  $("score-display").textContent = "0";
  showScreen("quiz");
  renderQuestion();
}

function difficultyLevel(d) {
  return { padawan: 1, jedi: 2, master: 3 }[d] || 1;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── RENDER QUESTION ─────────────────────────────────
function renderQuestion() {
  const q = state.questions[state.currentIdx];
  const total = state.questions.length;

  state.answered = false;

  // HUD
  $("q-counter").textContent = `${state.currentIdx + 1} / ${total}`;
  $("feedback-panel").classList.add("hidden");
  $("streak-display").classList.add("hidden");

  // Badges
  $("q-category-badge").textContent = categoryLabel(q.category);
  $("q-difficulty-badge").textContent = q.difficulty.toUpperCase();

  // Question text
  $("q-text").textContent = q.question;

  // Shuffle answer options (track correct answer by index)
  const answerOrder = shuffle(q.answers.map((text, i) => ({ text, originalIdx: i })));
  const correctShuffledIdx = answerOrder.findIndex(a => a.originalIdx === q.correct);

  // Build answer buttons
  const grid = $("answers-grid");
  grid.innerHTML = "";
  const keys = ["A", "B", "C", "D"];

  answerOrder.forEach((ans, idx) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.dataset.idx = idx;
    btn.dataset.correct = idx === correctShuffledIdx ? "1" : "0";
    btn.innerHTML = `<span class="answer-key">${keys[idx]}</span>${escapeHtml(ans.text)}`;
    btn.addEventListener("click", () => handleAnswer(btn, correctShuffledIdx, q));
    grid.appendChild(btn);
  });

  // Store for keyboard nav
  state._correctShuffledIdx = correctShuffledIdx;
  state._currentQ = q;

  // Start timer
  startTimer(q);
}

function categoryLabel(cat) {
  return { canon: "CANON", legends: "LEGENDS / EU", lore: "LORE & TECH", behind: "BEHIND THE SCENES" }[cat] || cat.toUpperCase();
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ─── TIMER ────────────────────────────────────────────
function startTimer(q) {
  clearInterval(state.timer);
  const limit = TIME_LIMITS[state.difficulty];
  state.timeLeft = limit;

  updateTimerUI(limit, limit);

  state.timer = setInterval(() => {
    state.timeLeft -= 0.2;
    updateTimerUI(state.timeLeft, limit);

    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) {
        timeOut(q);
      }
    }
  }, 200);
}

function updateTimerUI(left, total) {
  const pct = Math.max(0, (left / total)) * 100;
  const bar = $("timer-bar");
  bar.style.width = `${pct}%`;
  $("timer-label").textContent = Math.ceil(Math.max(0, left));

  bar.classList.remove("warning", "danger");
  if (pct < 30) bar.classList.add("danger");
  else if (pct < 55) bar.classList.add("warning");
}

function timeOut(q) {
  state.answered = true;
  state.streak = 0;

  // Reveal correct answer
  const btns = document.querySelectorAll(".answer-btn");
  btns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "1") btn.classList.add("correct");
  });

  state.missed.push({ question: q.question, answer: q.answers[q.correct], lore: q.lore });

  showFeedback(false, "⏱️ TIME'S UP", "The galaxy waits for no one.", q.lore, true);
}

// ─── HANDLE ANSWER ────────────────────────────────────
function handleAnswer(clickedBtn, correctIdx, q) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const correct = clickedBtn.dataset.correct === "1";
  const btns = document.querySelectorAll(".answer-btn");
  btns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "1") btn.classList.add("correct");
  });

  if (!correct) {
    clickedBtn.classList.add("wrong");
    state.streak = 0;
    state.missed.push({ question: q.question, answer: q.answers[q.correct], lore: q.lore });
  } else {
    state.correctCount++;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    // Score calculation
    const pts = POINTS[state.difficulty];
    const timeBonus = Math.floor(state.timeLeft * pts.time_bonus);
    const streakBonus = state.streak > 2 ? Math.floor(pts.base * 0.15 * (state.streak - 1)) : 0;
    const earned = pts.base + timeBonus + streakBonus;
    state.score += earned;
    $("score-display").textContent = state.score;

    // Streak display
    if (state.streak >= 2) {
      const streakEl = $("streak-display");
      const msg = streakMessages(state.streak);
      $("streak-text").textContent = msg;
      streakEl.classList.remove("hidden");
      streakEl.classList.remove("pulse");
      void streakEl.offsetWidth; // reflow
      streakEl.classList.add("pulse");
    }
  }

  showFeedback(correct, correct ? correctMessage() : wrongMessage(), "", q.lore, false);
}

function streakMessages(streak) {
  const msgs = [
    "", "",
    `x${streak} STREAK — The Force is with you!`,
    `x${streak} STREAK — Impressive, most impressive.`,
    `x${streak} STREAK — Your powers have doubled since last we met.`,
    `x${streak} STREAK — I sense a great disturbance... in your opponents.`,
    `x${streak} STREAK — At last we will reveal ourselves.`,
    `x${streak} STREAK — There is no emotion, there is only knowledge.`,
  ];
  return msgs[Math.min(streak, msgs.length - 1)];
}

function correctMessage() {
  const msgs = [
    "CORRECT — The Force is strong with this one.",
    "CORRECT — As Yoda would say: 'Know things, you do.'",
    "CORRECT — Chancellor Palpatine would find your knowledge... useful.",
    "CORRECT — The Jedi Council approves.",
    "CORRECT — Your name shall be entered in the Jedi Archives.",
  ];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function wrongMessage() {
  const msgs = [
    "WRONG — Perhaps you should spend more time in the Archives.",
    "WRONG — This is not the answer you were looking for.",
    "WRONG — The dark side clouds your memory.",
    "WRONG — Wookieepedia exists for a reason.",
    "WRONG — Even Jar Jar knew that one.",
  ];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

// ─── FEEDBACK PANEL ──────────────────────────────────
function showFeedback(correct, headline, sub, lore, timeout) {
  const panel = $("feedback-panel");
  panel.classList.remove("hidden");

  $("feedback-icon").textContent = timeout ? "⏱️" : (correct ? "✅" : "❌");
  $("feedback-text").textContent = headline;
  $("feedback-text").style.color = timeout ? "#ff8c00" : (correct ? "var(--correct)" : "var(--wrong)");
  $("feedback-lore").textContent = lore || "";
}

// ─── ADVANCE QUESTION ────────────────────────────────
function advanceQuestion() {
  state.currentIdx++;
  if (state.currentIdx >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ─── RESULTS ─────────────────────────────────────────
function showResults() {
  showScreen("results");

  const total = state.questions.length;
  const pct = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;

  $("res-correct").textContent = state.correctCount;
  $("res-total").textContent = total;
  $("res-score").textContent = state.score;
  $("res-streak").textContent = state.bestStreak;

  // Rank
  const rank = RANKS.find(r => pct >= r.min && pct <= r.max) || RANKS[RANKS.length - 1];
  $("results-rank-icon").textContent = rank.icon;
  $("results-rank-title").textContent = rank.title;
  $("results-rank-desc").textContent = rank.desc;

  // Missed questions
  const missedSection = $("results-missed");
  const missedList = $("missed-list");
  missedList.innerHTML = "";

  if (state.missed.length > 0) {
    missedSection.classList.remove("hidden");
    state.missed.forEach(m => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${escapeHtml(m.question)}</strong><em>Correct: ${escapeHtml(m.answer)}</em><br><span style="font-size:0.75rem;opacity:.7">${escapeHtml(m.lore || "")}</span>`;
      missedList.appendChild(li);
    });
  } else {
    missedSection.classList.add("hidden");
  }
}

// ─── KEYBOARD SHORTCUTS ──────────────────────────────
document.addEventListener("keydown", e => {
  if (screens.quiz.classList.contains("active") && !state.answered) {
    const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    const key = e.key.toLowerCase();
    if (key in map) {
      const idx = map[key];
      const btns = document.querySelectorAll(".answer-btn");
      if (btns[idx]) btns[idx].click();
    }
  }
  if (screens.quiz.classList.contains("active") && state.answered) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advanceQuestion();
    }
  }
});

// ─── INIT ─────────────────────────────────────────────
initTitleScreen();
showScreen("title");
