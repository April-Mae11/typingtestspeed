const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const resultBtn = document.getElementById("resultBtn");
const leaderboardBtn = document.getElementById("leaderboardBtn");
const backToStartBtn = document.getElementById("backToStartBtn");
const closeLeaderboard = document.getElementById("closeLeaderboard");
const levelSelect = document.getElementById("levelSelect");
const paragraphElement = document.getElementById("paragraph");
const hiddenInput = document.getElementById("hiddenInput");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalTime = document.getElementById("finalTime");
const leaderboardList = document.getElementById("leaderboardList");
const themeToggle = document.getElementById("themeToggle");
const startScreen = document.getElementById("startScreen");
const typingScreen = document.getElementById("typingScreen");
const resultScreen = document.getElementById("resultScreen");
const leaderboardModal = document.getElementById("leaderboardModal");

let timer = 0;
let timerInterval = null;
let started = false;
let currentIndex = 0;
let currentParagraph = "";
let correctChars = 0;
let totalChars = 0;
let level = "easy";
let finished = false;

const paragraphs = {
  easy: [
    "Typing every day helps you become faster and more accurate. Keep your fingers on the home row keys and stay relaxed. Remember, speed will come with time and consistency.",
    "Practice makes progress. Focus on typing each word correctly before moving to the next one. Soon, your hands will know the keys without thinking.",
    "Stay calm and take your time while typing. The goal is to type without looking at the keyboard. Each correct word brings you one step closer to mastery.",
    "Typing is a skill that improves with patience and effort. Make sure your posture is good and your hands are comfortable on the keyboard.",
    "Learning to type well will save you time and help you in your studies or work. Accuracy is more important than rushing to finish quickly.",
    "Each practice session builds your muscle memory. Over time, your fingers will find the right keys automatically. Be consistent, and your speed will naturally improve.",
    "Typing helps improve your focus and attention to detail. Avoid distractions, and type with steady rhythm and confidence.",
    "Good typing habits lead to faster and smoother writing. Keep your wrists straight and use all your fingers evenly while typing.",
    "Every letter you type brings you closer to fluency. Make sure to correct mistakes and learn from them instead of getting frustrated.",
    "Take deep breaths and enjoy the process of learning. Typing is not just about speed but also about staying calm and precise under pressure."
  ],
  medium: [
    "Typing quickly is a skill that blends precision, rhythm, and awareness. When you practice daily, your brain learns to predict patterns and your fingers follow automatically. Each line you type is a chance to reinforce your memory and coordination.",
    "Accuracy before speed—that’s the rule that every good typist follows. It’s easy to rush, but mistakes slow you down more than patience ever will. Over time, your accuracy builds confidence and control.",
    "Typing can be a form of focus training. Each key press reflects a small decision, and the faster you make them correctly, the sharper your attention becomes.",
    "Medium-level practice helps you type naturally without second-guessing your fingers. This is where skill transforms into intuition, and you begin to feel the rhythm of your own pace.",
    "As you type longer paragraphs, you’ll notice patterns in words, letters, and phrases. These patterns are what make your typing flow improve with every session."
  ],
  hard: [
    "Typing at an advanced level requires more than speed; it demands consistency and focus over longer periods of text. You’ll find that your brain, hands, and eyes must work together in perfect synchronization.",
    "Errors become more costly as your paragraphs grow. You must learn to identify mistakes quickly, correct them without panic, and return to your rhythm seamlessly.",
    "Advanced typing is not a race—it’s a test of endurance and precision. The best typists don’t rely on bursts of speed but on sustained accuracy through each section.",
    "Each key you press builds discipline. Typing at this level is less about performance and more about mastering mental calmness in motion.",
    "Your typing journey is like learning a language—each session brings fluency, flow, and confidence that last far beyond the keyboard."
  ],
  super: [
    "In this challenge, every keystroke counts. One mistake ends the test immediately. Type with unwavering precision and focus. This level measures perfection, not just speed. Stay calm, breathe evenly, and let your fingers follow pure accuracy.",
    "Super advanced typing is not about typing quickly—it’s about flawless execution. Each letter you press must be deliberate and exact. One wrong input, and your attempt ends.",
    "This level pushes you beyond reflexes. It tests your patience, timing, and control. To succeed, you must maintain focus from start to finish without a single error.",
    "True mastery lies in consistency. Every perfect keypress brings you closer to excellence. One wrong letter, however, and the test concludes immediately.",
    "Typing without error requires the perfect balance of speed and mindfulness. In this mode, a single mistake is the difference between success and failure."
  ]
};

function loadParagraph() {
  const randomIndex = Math.floor(Math.random() * paragraphs[level].length);
  currentParagraph = paragraphs[level][randomIndex];
  paragraphElement.innerHTML = "";
  currentParagraph.split("").forEach((char) => {
    const span = document.createElement("span");
    span.innerText = char;
    paragraphElement.appendChild(span);
  });
  currentIndex = 0;
  correctChars = 0;
  totalChars = currentParagraph.length;
  finished = false;
  hiddenInput.value = "";
  paragraphElement.querySelector("span").classList.add("active");
}

function startTest() {
  startScreen.classList.remove("active");
  typingScreen.classList.add("active");
  resultScreen.classList.remove("active");
  hiddenInput.focus();
  loadParagraph();
  timer = 0;
  started = true;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = `Time: ${timer}s`;
  }, 1000);
}

function finishTest() {
  clearInterval(timerInterval);
  started = false;
  finished = true;

  const wpm = Math.round((correctChars / 5) / (timer / 60));
  const accuracy = Math.round((correctChars / totalChars) * 100);

  finalWpm.textContent = `WPM: ${wpm}`;
  finalAccuracy.textContent = `Accuracy: ${accuracy}%`;
  finalTime.textContent = `Time: ${timer}s`;

  typingScreen.classList.remove("active");
  resultScreen.classList.add("active");

  saveToLeaderboard(wpm, accuracy);
}

function handleTyping(e) {
  if (!started || finished) return;

  const chars = paragraphElement.querySelectorAll("span");
  const typedText = hiddenInput.value;

  chars.forEach((charSpan, index) => {
    const typedChar = typedText[index];

    if (typedChar == null) {
      charSpan.classList.remove("correct", "incorrect", "active");
    } else if (typedChar === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
    } else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");

      if (level === "super") {
        finishTest();
        alert("❌ One wrong letter — Test Over!");
      }
    }
  });

  chars.forEach((span) => span.classList.remove("active"));
  if (chars[typedText.length]) chars[typedText.length].classList.add("active");

  if (typedText.length === chars.length) {
    correctChars = paragraphElement.querySelectorAll(".correct").length;
    finishTest();
  }

  const correctNow = paragraphElement.querySelectorAll(".correct").length;
  const wpm = Math.round((correctNow / 5) / (timer / 60 || 1));
  const accuracy = Math.round((correctNow / totalChars) * 100);

  wpmDisplay.textContent = `WPM: ${wpm}`;
  accuracyDisplay.textContent = `Accuracy: ${accuracy}%`;
}

function saveToLeaderboard(wpm, accuracy) {
  const scores = JSON.parse(localStorage.getItem("leaderboard")) || [];
  scores.push({ wpm, accuracy, level, date: new Date().toLocaleString() });
  scores.sort((a, b) => b.wpm - a.wpm);
  localStorage.setItem("leaderboard", JSON.stringify(scores.slice(0, 10)));
}

function showLeaderboard() {
  leaderboardList.innerHTML = "";
  const scores = JSON.parse(localStorage.getItem("leaderboard")) || [];
  if (scores.length === 0) {
    leaderboardList.innerHTML = "<li>No scores yet.</li>";
  } else {
    scores.forEach((s, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}. [${s.level.toUpperCase()}] ${s.wpm} WPM – ${s.accuracy}% (${s.date})`;
      leaderboardList.appendChild(li);
    });
  }
  leaderboardModal.style.display = "flex";
}

startBtn.addEventListener("click", () => {
  level = levelSelect.value;
  startTest();
});

restartBtn.addEventListener("click", startTest);
resultBtn.addEventListener("click", () => {
  typingScreen.classList.remove("active");
  resultScreen.classList.add("active");
});
leaderboardBtn.addEventListener("click", showLeaderboard);
closeLeaderboard.addEventListener("click", () => (leaderboardModal.style.display = "none"));
backToStartBtn.addEventListener("click", () => {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});

hiddenInput.addEventListener("input", handleTyping);
paragraphElement.addEventListener("click", () => hiddenInput.focus());

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});
