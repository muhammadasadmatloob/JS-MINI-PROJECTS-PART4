const display = document.getElementById("display");
const hoursIn = document.getElementById("hours");
const minutesIn = document.getElementById("minutes");
const secondsIn = document.getElementById("seconds");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let totalSeconds = 0;
let timerId = null;
let running = false;

// Format time (HH:MM:SS)
function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(totalSeconds);
}

function readInputs() {
  const h = parseInt(hoursIn.value) || 0;
  const m = parseInt(minutesIn.value) || 0;
  const s = parseInt(secondsIn.value) || 0;
  return h * 3600 + m * 60 + s;
}

function startTimer() {
  if (running) return;

  if (totalSeconds === 0) totalSeconds = readInputs();
  if (totalSeconds <= 0) return alert("Please enter a time!");

  running = true;

  timerId = setInterval(() => {
    totalSeconds--;
    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(timerId);
      running = false;
      showCelebration();
      playBeep();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  running = false;
}

function resetTimer() {
  pauseTimer();
  totalSeconds = readInputs();
  updateDisplay();
}

function showCelebration() {
  const emojis = ["🎉", "✨", "💖", "🌟", "🥳"];

  for (let i = 0; i < 10; i++) {
    const el = document.createElement("div");
    el.className = "emoji";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = window.innerWidth / 2 + (Math.random() * 100 - 50) + "px";
    el.style.top = window.innerHeight / 2 + "px";
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 2000);
  }
}

function playBeep() {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.frequency.value = 700;
  gain.gain.value = 0.1;

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  setTimeout(() => {
    osc.stop();
    ctx.close();
  }, 300);
}

startBtn.onclick = startTimer;
pauseBtn.onclick = pauseTimer;
resetBtn.onclick = resetTimer;

[hoursIn, minutesIn, secondsIn].forEach(input => {
  input.addEventListener("input", () => {
    if (!running) {
      totalSeconds = readInputs();
      updateDisplay();
    }
  });
});

totalSeconds = readInputs();
updateDisplay();
