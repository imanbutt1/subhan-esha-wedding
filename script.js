
// ==========================================
// WEDDING INVITATION - ESHA & SUBHAN
// ==========================================

// All 10 invitation slides
const pages = [
  "opening",
  "familyInvitation",
  "countdown",
  "mehndi",
  "nikkah",
  "awaiting",
  "rsvp",
  "lookingForward",
  "presenceReply",
  "finalPage"
];

let currentPage = 0;


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(index) {
  if (index < 0 || index >= pages.length) return;

  const selectedPage = document.getElementById(pages[index]);

  if (!selectedPage) {
    console.error("Slide not found:", pages[index]);
    return;
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  currentPage = index;
  selectedPage.classList.add("active");

  const pageNumber = document.getElementById("pageNumber");

  if (pageNumber) {
    pageNumber.textContent =
      `${currentPage + 1} / ${pages.length}`;
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    showPage(currentPage + 1);
  }
}

function previousPage() {
  if (currentPage > 0) {
    showPage(currentPage - 1);
  }
}


// ==========================================
// OPEN INVITATION
// ==========================================

function openInvitation() {
  showPage(1);

  launchFireworks();

  const music = document.getElementById("weddingMusic");
  const button = document.getElementById("musicButton");

  if (music) {
    music.play()
      .then(() => {
        if (button) {
          button.textContent = "♫ Music ON";
        }
      })
      .catch(() => {
        if (button) {
          button.textContent = "♫ Music";
        }

        console.log("Use the music button to start playback.");
      });
  }
}


// ==========================================
// MUSIC CONTROL
// ==========================================

function toggleMusic() {
  const music = document.getElementById("weddingMusic");
  const button = document.getElementById("musicButton");

  if (!music || !button) return;

  if (music.paused) {
    music.play()
      .then(() => {
        button.textContent = "♫ Music ON";
      })
      .catch(() => {
        button.textContent = "♫ Music";
      });
  } else {
    music.pause();
    button.textContent = "♫ Music OFF";
  }
}


// ==========================================
// COUNTDOWN
// 25 DECEMBER 2026 - 6 PM PAKISTAN TIME
// ==========================================

function updateCountdown() {
  const weddingDate = new Date(
    "2026-12-25T18:00:00+05:00"
  ).getTime();

  const now = Date.now();
  const difference = weddingDate - now;

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (difference <= 0) {
    if (daysElement) daysElement.textContent = "00";
    if (hoursElement) hoursElement.textContent = "00";
    if (minutesElement) minutesElement.textContent = "00";
    if (secondsElement) secondsElement.textContent = "00";

    const countdownTimer = document.getElementById("countdownTimer");

    if (countdownTimer) {
      countdownTimer.innerHTML =
        "<p>THE CELEBRATION HAS BEGUN</p>";
    }

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  if (daysElement) {
    daysElement.textContent = String(days).padStart(2, "0");
  }

  if (hoursElement) {
    hoursElement.textContent = String(hours).padStart(2, "0");
  }

  if (minutesElement) {
    minutesElement.textContent = String(minutes).padStart(2, "0");
  }

  if (secondsElement) {
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==========================================
// FIREWORKS ANIMATION
// ==========================================

const canvas = document.getElementById("fireworks");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
let fireworksRunning = false;
let animationFrame = null;


// Resize fireworks canvas
function resizeCanvas() {
  if (!canvas || !ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Create fireworks particles
function createFirework(x, y) {
  if (!ctx) return;

  const colors = [
    "#e8c878",
    "#fff0c2",
    "#b99a60",
    "#ffffff",
    "#172b49"
  ];

  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[
        Math.floor(Math.random() * colors.length)
      ],
      size: Math.random() * 3 + 1
    });
  }
}


// Animate fireworks
function animateFireworks() {
  if (!canvas || !ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter(particle => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vy += 0.035;
    particle.alpha -= 0.012;

    if (particle.alpha <= 0) {
      return false;
    }

    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = particle.color;

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fill();

    return true;
  });

  ctx.globalAlpha = 1;

  if (fireworksRunning || particles.length > 0) {
    animationFrame = requestAnimationFrame(animateFireworks);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animationFrame = null;
  }
}


// Launch fireworks when invitation opens
function launchFireworks() {
  if (!canvas || !ctx || fireworksRunning) return;

  fireworksRunning = true;

  for (let i = 0; i < 7; i++) {
    setTimeout(() => {
      createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.6
      );
    }, i * 450);
  }

  if (!animationFrame) {
    animateFireworks();
  }

  setTimeout(() => {
    fireworksRunning = false;
  }, 3500);
}


// ==========================================
// INITIAL PAGE SETUP
// ==========================================

showPage(0);
