const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const GRID = 20;
const TILE = canvas.width / GRID;

const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const overlayEmoji = document.getElementById("overlayEmoji");
const overlayTitle = document.getElementById("overlayTitle");
const overlayText = document.getElementById("overlayText");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

let snake, dir, queue, food, score, timer, running, paused, delay;
let best = 0;

try { best = Number(localStorage.getItem("snakeBest")) || 0; } catch (e) { }
bestEl.textContent = best;

function init() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  dir = DIRS.right;
  queue = [];
  score = 0;
  delay = 220;
  paused = false;
  scoreEl.textContent = 0;
  pauseBtn.textContent = "❚❚";
  placeFood();
  draw();
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
  } while (snake.some(s => s.x === food.x && s.y === food.y));
}

function start() {
  init();
  running = true;
  overlay.classList.add("hidden");
  restartTimer();
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(step, delay);
}

function step() {
  if (paused) return;

  if (queue.length) dir = queue.shift();

  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
  const hitSelf = snake.some(s => s.x === head.x && s.y === head.y);
  if (hitWall || hitSelf) return gameOver();

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    if (score % 5 === 0 && delay > 120) {
      delay -= 5;
      restartTimer();
    }
    placeFood();
  } else {
    snake.pop();
  }
  draw();
}

function gameOver() {
  running = false;
  clearInterval(timer);
  const newBest = score > best;
  if (newBest) {
    best = score;
    bestEl.textContent = best;
    try { localStorage.setItem("snakeBest", best); } catch (e) { }
  }
  overlayEmoji.textContent = newBest ? "🎉" : "😵";
  overlayTitle.textContent = newBest ? "Rekor baru!" : "Yah, nabrak~";
  overlayText.textContent = "Skor kamu: " + score;
  startBtn.textContent = "Main lagi";
  overlay.classList.remove("hidden");
}

function togglePause() {
  if (!running) return;
  paused = !paused;
  pauseBtn.textContent = paused ? "▶" : "❚❚";
  if (paused) {
    overlayEmoji.textContent = "😴";
    overlayTitle.textContent = "Dijeda";
    overlayText.textContent = "Tekan spasi untuk lanjut";
    startBtn.textContent = "Lanjut";
    overlay.classList.remove("hidden");
  } else {
    overlay.classList.add("hidden");
  }
}

function changeDir(name) {
  if (!running || paused) return;
  const next = DIRS[name];
  const last = queue.length ? queue[queue.length - 1] : dir;
  // tidak boleh berbalik arah 180 derajat
  if (next.x === -last.x && next.y === -last.y) return;
  if (next === last) return;
  if (queue.length < 3) queue.push(next);
}

/* ---------- menggambar ---------- */
function draw() {
  // papan kotak-kotak pastel
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#e9fbf2" : "#d6f5e6";
      ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
    }
  }

  // stroberi
  ctx.font = TILE * 0.85 + "px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🍓", food.x * TILE + TILE / 2, food.y * TILE + TILE / 2 + 1);

  // badan ular (gradasi pink)
  for (let i = snake.length - 1; i >= 0; i--) {
    const s = snake[i];
    const t = i / Math.max(snake.length - 1, 1);
    ctx.fillStyle = i === 0 ? "#ff7aab" : mix("#ff9cc2", "#ffd1e3", t);
    roundRect(s.x * TILE + 1.5, s.y * TILE + 1.5, TILE - 3, TILE - 3, 8);
    ctx.fill();
  }

  drawHead(snake[0]);
}

function drawHead(h) {
  const cx = h.x * TILE + TILE / 2;
  const cy = h.y * TILE + TILE / 2;
  // mata di sisi tegak lurus arah gerak
  const px = -dir.y, py = dir.x;
  const fx = dir.x * 3, fy = dir.y * 3;
  [-1, 1].forEach(side => {
    const ex = cx + px * 4.5 * side + fx;
    const ey = cy + py * 4.5 * side + fy;
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(ex, ey, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5a3d57";
    ctx.beginPath(); ctx.arc(ex + dir.x, ey + dir.y, 1.7, 0, Math.PI * 2); ctx.fill();
  });
  // pipi
  ctx.fillStyle = "rgba(255, 90, 140, 0.45)";
  [-1, 1].forEach(side => {
    ctx.beginPath();
    ctx.arc(cx + px * 7 * side - dir.x * 1, cy + py * 7 * side - dir.y * 1, 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function mix(c1, c2, t) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const ch = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}

/* ---------- kontrol ---------- */
document.addEventListener("keydown", (e) => {
  const map = {
    ArrowUp: "up", w: "up", W: "up",
    ArrowDown: "down", s: "down", S: "down",
    ArrowLeft: "left", a: "left", A: "left",
    ArrowRight: "right", d: "right", D: "right",
  };
  if (map[e.key]) {
    e.preventDefault();
    changeDir(map[e.key]);
  } else if (e.key === " ") {
    e.preventDefault();
    if (!running) start(); else togglePause();
  }
});

startBtn.addEventListener("click", () => {
  if (paused) togglePause(); else start();
});
pauseBtn.addEventListener("click", togglePause);
document.querySelectorAll("[data-dir]").forEach(btn =>
  btn.addEventListener("click", () => changeDir(btn.dataset.dir))
);

// swipe di HP
let touchX, touchY;
canvas.addEventListener("touchstart", (e) => {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
canvas.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  if (Math.abs(dx) > Math.abs(dy)) changeDir(dx > 0 ? "right" : "left");
  else changeDir(dy > 0 ? "down" : "up");
});

init();