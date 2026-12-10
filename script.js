// ==========================================
// 1. WEDDING CONFIGURATION (EDIT DETAILS HERE)
// ==========================================
const WEDDING_DATE = "2027-01-24T11:30:00"; // YYYY-MM-DDTHH:MM:SS
const EVENT_TITLE = "Sumayya & Muhammed Wedding";
const EVENT_LOCATION = "Royal Palace Convention Centre, Kallara, Kerala";

// ==========================================
// 2. CURTAIN / ENVELOPE OPEN & MUSIC AUTOPLAY
// ==========================================
const envelopeOverlay = document.getElementById("envelope-overlay");
const openCardBtn = document.getElementById("open-card-btn");
const mainContent = document.getElementById("main-content");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");

let isPlaying = false;

openCardBtn.addEventListener("click", () => {
  // Open Curtains
  envelopeOverlay.classList.add("opened");
  mainContent.classList.remove("hidden-content");

  // Trigger scroll animations immediately for visible cards
  revealCards();

  // Play Background Music
  bgMusic.play().then(() => {
    isPlaying = true;
    musicToggle.classList.add("playing");
    musicIcon.textContent = "🎶";
  }).catch(() => {
    // Autoplay blocked fallback
    isPlaying = false;
  });
});

musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicToggle.classList.remove("playing");
    musicIcon.textContent = "🔇";
  } else {
    bgMusic.play();
    isPlaying = true;
    musicToggle.classList.add("playing");
    musicIcon.textContent = "🎶";
  }
});

// ==========================================
// 3. COUNTDOWN TIMER
// ==========================================
const targetTime = new Date(WEDDING_DATE).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetTime - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = 
      "<p style='grid-column: span 4; font-family: Cormorant Garamond, serif; font-size: 22px; color: #9e5a68;'>Today is the Big Day! ✨</p>";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================
// 4. GOOGLE CALENDAR & WHATSAPP SHARE
// ==========================================
const calBtn = document.getElementById("calendar-btn");
const startDateStr = WEDDING_DATE.replace(/[-:]/g, "");
const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(EVENT_TITLE)}&dates=${startDateStr}/${startDateStr}&location=${encodeURIComponent(EVENT_LOCATION)}&details=${encodeURIComponent("We cordially invite you to celebrate our special day!")}`;
calBtn.href = googleCalUrl;

document.getElementById("share-btn").addEventListener("click", () => {
  const shareText = `You are cordially invited to the wedding of ${EVENT_TITLE}! 💐✨\nView Invitation: ${window.location.href}`;
  window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
});

// ==========================================
// 5. SCROLL REVEAL ANIMATION
// ==========================================
function revealCards() {
  const cards = document.querySelectorAll(".fade-in");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, index * 200);
  });
}

// ==========================================
// 6. FALLING ROSE PETALS & GOLD SPARKLES
// ==========================================
const canvas = document.getElementById("petals-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const particles = [];
const particleCount = 35;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 6 + 3,
    speedY: Math.random() * 1.2 + 0.5,
    speedX: Math.random() * 0.8 - 0.4,
    angle: Math.random() * 360,
    spin: Math.random() * 2 - 1,
    isGold: Math.random() > 0.65 // 35% gold sparkles, 65% pastel rose petals
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);

    if (p.isGold) {
      // Gold Sparkle
      ctx.fillStyle = "rgba(212, 175, 55, 0.75)";
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Pastel Rose Petal
      ctx.fillStyle = "rgba(232, 165, 178, 0.65)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.y * 0.01) * 0.4;
    p.angle += p.spin;

    if (p.y > height) {
      p.y = -10;
      p.x = Math.random() * width;
    }
  });

  requestAnimationFrame(drawParticles);
}

drawParticles();
