/* ==========================================================================
   A Letter from 2026 — For Suniti (Studio Edition v2)
   Audio-Clock Locked Sync Engine, Exact Spring Day LRC Timestamps & Canvas
   ========================================================================== */

const CONFIG = {
  // Exact playback window from your LRC:
  // [00:53.56] 허공을 떠도는 작은 먼지처럼  ->  [01:28.60] 얼마나 기다려야
  AUDIO_START_SEC: 53.56,
  ARRIVAL_SEC: 88.60, // 01:28.60 — Billota arrives & sits right as the chorus blooms

  // Full song timestamped lyrics (all synced directly to audio.currentTime)
  LYRICS: [
    { at: 17.10, main: "보고 싶다", sub: "I miss you", highlight: true },
    { at: 19.94, main: "이렇게 말하니까 더", sub: "Saying it like this makes me miss you even more" },
    { at: 21.68, main: "보고 싶다", sub: "I miss you", highlight: true },
    { at: 24.10, main: "너희 사진을 보고 있어도", sub: "Even while looking at your photo" },
    { at: 26.12, main: "보고 싶다", sub: "I miss you", highlight: true },
    { at: 27.78, main: "너무 야속한 시간", sub: "Time is so cruel" },
    { at: 29.98, main: "나는 우리가 밉다", sub: "I hate us" },
    { at: 31.74, main: "이젠 얼굴 한 번 보는 것조차", sub: "Now even seeing each other's face once" },
    { at: 33.36, main: "힘들어진 우리가", sub: "Has become hard for us" },

    { at: 35.08, main: "여긴 온통 겨울 뿐이야", sub: "It's all just winter here" },
    { at: 37.24, main: "8월에도 겨울이 와", sub: "Winter comes even in August" },
    { at: 39.52, main: "마음은 시간을 달려가네", sub: "My heart runs across time" },
    { at: 41.76, main: "홀로 남은 설국열차", sub: "Alone on the Snowpiercer" },
    { at: 44.02, main: "네 손 잡고 지구 반대편까지 가", sub: "Holding your hand to the other side of the Earth" },
    { at: 46.82, main: "겨울을 끝내고파", sub: "I want to end this winter" },
    { at: 48.50, main: "그리움들이 얼마나 눈처럼 내려야", sub: "How much longing must fall like snow" },
    { at: 51.30, main: "그 봄날이 올까", sub: "Before that spring day comes?" },
    { at: 53.28, main: "Friend", sub: "Friend" },

    { at: 53.56, main: "허공을 떠도는 작은 먼지처럼", sub: "Like a tiny speck of dust floating in the air" },
    { at: 58.80, main: "작은 먼지처럼", sub: "Like a tiny speck of dust" },
    { at: 62.48, main: "날리는 눈이 나라면", sub: "If I were the fluttering snow" },
    { at: 65.88, main: "조금 더 빨리", sub: "A little bit faster" },
    { at: 67.82, main: "네게 닿을 수 있을 텐데", sub: "I could reach you" },

    { at: 70.62, main: "눈꽃이 떨어져요", sub: "Snowflakes are falling down" },
    { at: 74.88, main: "또 조금씩 멀어져요", sub: "Getting farther away, bit by bit" },
    { at: 79.34, main: "보고 싶다", sub: "I miss you", highlight: true },
    { at: 83.86, main: "보고 싶다", sub: "I miss you", highlight: true },
    { at: 88.60, main: "얼마나 기다려야", sub: "How much longer do I have to wait?" },
    { at: 92.80, main: "또 몇 밤을 더 새워야", sub: "How many more sleepless nights?" },
    { at: 97.26, main: "널 보게 될까", sub: "Until I get to see you?" },
    { at: 101.75, main: "만나게 될까", sub: "Until I get to meet you?" },

    { at: 108.24, main: "추운 겨울 끝을 지나", sub: "Past the end of this cold winter" },
    { at: 112.72, main: "다시 봄날이 올 때까지", sub: "Until the spring day comes again" },
    { at: 116.02, main: "꽃 피울 때까지", sub: "Until the flowers bloom" },
    { at: 119.66, main: "그곳에 좀 더 머물러 줘", sub: "Please stay there a little longer" },
    { at: 123.92, main: "머물러 줘", sub: "Please stay" }
  ]
};

// DOM References
const canvas = document.getElementById("sky-canvas");
const ctx = canvas.getContext("2d");
const stageIntro = document.getElementById("stage-intro");
const stageDelivery = document.getElementById("stage-delivery");
const stageLetter = document.getElementById("stage-letter");
const startBtn = document.getElementById("start-btn");
const skipBtn = document.getElementById("skip-btn");
const replayBtn = document.getElementById("replay-btn");
const audioHud = document.getElementById("audio-hud");
const trackLabel = document.getElementById("track-label");
const muteBtn = document.getElementById("mute-btn");
const iconSoundOn = document.getElementById("icon-sound-on");
const iconSoundOff = document.getElementById("icon-sound-off");

const billotaCarrier = document.getElementById("billota-carrier");
const billotaSvg = document.getElementById("billota-svg");
const arrivalHeart = document.getElementById("arrival-heart");
const deliveredEnvelopeBtn = document.getElementById("delivered-envelope-btn");
const lyricMain = document.getElementById("lyric-main");
const lyricSub = document.getElementById("lyric-sub");
const lyricProgressFill = document.getElementById("lyric-progress-fill");

const audioSpringDay = document.getElementById("audio-spring-day");
const audioLifeGoesOn = document.getElementById("audio-life-goes-on");

let isMuted = false;
let arrived = false;
let rafId = null;
let lastLyricIdx = -1;
let particles = [];
let stars = [];

/* ==========================================================================
   Atmospheric Winter Night Sky Canvas
   ========================================================================== */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initSky();
}

function initSky() {
  stars = Array.from({ length: 115 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.78,
    r: Math.random() * 1.6 + 0.4,
    alpha: Math.random() * 0.7 + 0.2,
    speed: Math.random() * 0.015 + 0.005
  }));

  particles = Array.from({ length: 44 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3.2 + 1.4,
    vx: Math.random() * 0.55 - 0.15,
    vy: Math.random() * 0.8 + 0.45,
    isPetal: Math.random() < 0.35,
    rot: Math.random() * Math.PI * 2
  }));
}

function renderSky() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of stars) {
    s.alpha += Math.sin(Date.now() * s.speed) * 0.004;
    const a = Math.max(0.15, Math.min(0.95, s.alpha));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 240, ${a})`;
    ctx.fill();
  }

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += 0.012;
    if (p.y > canvas.height + 10) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
    if (p.x > canvas.width + 10) p.x = -10;
    if (p.x < -10) p.x = canvas.width + 10;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.isPetal) {
      ctx.fillStyle = "rgba(246, 182, 194, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(renderSky);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
renderSky();

/* ==========================================================================
   Audio Helpers
   ========================================================================== */
function fadeVolume(audioEl, target, durationMs, onDone) {
  const steps = 20;
  const stepMs = durationMs / steps;
  const start = audioEl.volume;
  const delta = (target - start) / steps;
  let i = 0;

  const timer = setInterval(() => {
    i++;
    audioEl.volume = Math.max(0, Math.min(1, start + delta * i));
    if (i >= steps) {
      clearInterval(timer);
      if (onDone) onDone();
    }
  }, stepMs);
}

function toggleMute() {
  isMuted = !isMuted;
  audioSpringDay.muted = isMuted;
  audioLifeGoesOn.muted = isMuted;
  audioHud.classList.toggle("muted", isMuted);
  iconSoundOn.classList.toggle("hidden", isMuted);
  iconSoundOff.classList.toggle("hidden", !isMuted);
}

muteBtn.addEventListener("click", toggleMute);

/* ==========================================================================
   Stage Transitions & Audio-Locked Billota Delivery
   ========================================================================== */
function switchStage(fromEl, toEl) {
  fromEl.classList.remove("active");
  setTimeout(() => {
    fromEl.classList.add("hidden");
    toEl.classList.remove("hidden");
    requestAnimationFrame(() => toEl.classList.add("active"));
  }, 420);
}

function updateLyric(line) {
  lyricMain.style.opacity = "0";
  lyricSub.style.opacity = "0";
  setTimeout(() => {
    lyricMain.textContent = line.main;
    lyricSub.textContent = line.sub;
    lyricMain.classList.toggle("highlight", Boolean(line.highlight));
    lyricMain.style.opacity = "1";
    lyricSub.style.opacity = "1";
  }, 180);
}

function triggerArrival() {
  if (arrived) return;
  arrived = true;
  billotaCarrier.style.transform = "translateX(0px)";
  billotaSvg.classList.remove("walking");
  billotaSvg.classList.add("arrived");
  arrivalHeart.classList.add("show");
  deliveredEnvelopeBtn.classList.remove("hidden");
  skipBtn.classList.add("hidden");
  lyricProgressFill.style.width = "100%";
}

function syncLoop() {
  const currentSec = audioSpringDay.currentTime;

  // Keep lyrics strictly synced to the real MP3 clock even after arrival
  for (let i = CONFIG.LYRICS.length - 1; i >= 0; i--) {
    if (currentSec >= CONFIG.LYRICS[i].at) {
      if (i !== lastLyricIdx) {
        lastLyricIdx = i;
        updateLyric(CONFIG.LYRICS[i]);
      }
      break;
    }
  }

  // Move Billota smoothly across the screen between AUDIO_START_SEC and ARRIVAL_SEC
  if (!arrived) {
    const span = Math.max(1, CONFIG.ARRIVAL_SEC - CONFIG.AUDIO_START_SEC);
    const progress = Math.max(0, Math.min(1, (currentSec - CONFIG.AUDIO_START_SEC) / span));
    const eased = 1 - Math.pow(1 - progress, 1.4);
    const offsetVw = -58 * (1 - eased);
    billotaCarrier.style.transform = `translateX(${offsetVw}vw)`;
    lyricProgressFill.style.width = `${(progress * 100).toFixed(1)}%`;

    if (currentSec >= CONFIG.ARRIVAL_SEC) {
      triggerArrival();
    }
  }

  if (!stageDelivery.classList.contains("hidden")) {
    rafId = requestAnimationFrame(syncLoop);
  }
}

function startDelivery() {
  arrived = false;
  lastLyricIdx = -1;
  if (rafId) cancelAnimationFrame(rafId);

  deliveredEnvelopeBtn.classList.add("hidden");
  deliveredEnvelopeBtn.classList.remove("opening");
  arrivalHeart.classList.remove("show");
  billotaSvg.classList.add("walking");
  billotaSvg.classList.remove("arrived");
  billotaCarrier.style.transform = "translateX(-58vw)";
  lyricProgressFill.style.width = "0%";
  skipBtn.classList.remove("hidden");
  audioHud.classList.remove("hidden");
  trackLabel.textContent = "Spring Day";

  audioLifeGoesOn.pause();
  audioLifeGoesOn.currentTime = 0;

  try {
    audioSpringDay.currentTime = CONFIG.AUDIO_START_SEC;
    audioSpringDay.volume = 0.85;
    audioSpringDay.play().catch(() => {});
  } catch (e) {}

  switchStage(stageIntro, stageDelivery);
  rafId = requestAnimationFrame(syncLoop);
}

function openLetter() {
  if (rafId) cancelAnimationFrame(rafId);
  deliveredEnvelopeBtn.classList.add("opening");

  trackLabel.textContent = "Life Goes On (Inst.)";
  fadeVolume(audioSpringDay, 0, 1200, () => {
    audioSpringDay.pause();
  });

  try {
    audioLifeGoesOn.volume = 0;
    audioLifeGoesOn.play().catch(() => {});
    fadeVolume(audioLifeGoesOn, 0.72, 1600);
  } catch (e) {}

  setTimeout(() => {
    switchStage(stageDelivery, stageLetter);
  }, 550);
}

startBtn.addEventListener("click", startDelivery);
skipBtn.addEventListener("click", triggerArrival);
deliveredEnvelopeBtn.addEventListener("click", openLetter);
replayBtn.addEventListener("click", () => {
  stageLetter.classList.remove("active");
  setTimeout(() => {
    stageLetter.classList.add("hidden");
    stageDelivery.classList.remove("hidden");
    requestAnimationFrame(() => stageDelivery.classList.add("active"));
    startDelivery();
  }, 380);
});
