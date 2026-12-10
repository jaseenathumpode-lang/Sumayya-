// ==========================================
// 1. WEDDING CONFIGURATION (10 JANUARY 2027)
// ==========================================
const WEDDING_DATE = "2027-01-10T11:30:00";
const EVENT_TITLE = "Dr. Sumayya Salim & Muhsin S. R Wedding";
const EVENT_LOCATION = "Gago Convention Centre, Kadakkal, Kerala";

// ==========================================
// 2. LANGUAGE SWITCHER (ENGLISH <-> MALAYALAM)
// ==========================================
const langToggleBtn = document.getElementById("lang-toggle");
let currentLang = "en";

langToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentLang = currentLang === "en" ? "ml" : "en";
  
  // Update button text
  langToggleBtn.textContent = currentLang === "en" ? "മലയാളം" : "English";
  
  // Update body class for Malayalam fonts
  document.body.className = currentLang === "en" ? "lang-en" : "lang-ml";
  
  // Translate all elements with data-en and data-ml attributes
  const translatableElements = document.querySelectorAll("[data-en]");
  translatableElements.forEach((el) => {
    el.innerHTML = el.getAttribute(`data-${currentLang}`);
  });
});

// ==========================================
// 3. CURTAIN / ENVELOPE OPEN & MUSIC AUTOPLAY
// ==========================================
const envelopeOverlay = document.getElementById("envelope-overlay");
const openCardBtn = document.getElementById("open-card-btn");
const mainContent = document.getElementById("main-content");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");

let isPlaying = false;

openCardBtn.addEventListener("click", () => {
  envelopeOverlay.classList.add("opened");
  mainContent.classList.remove("hidden-content");
  revealCards();

  bgMusic.play().then(() => {
    isPlaying = true;
    musicToggle.classList.add("playing");
    musicIcon.textContent = "🎶";
  }).catch(() => {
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
// 4. COUNTDOWN TIMER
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
// 5. GOOGLE CALENDAR & WHATSAPP SHARE
// ==========================================
const calBtn = document.getElementById("calendar-btn");
const startDateStr = WEDDING_DATE.replace(/[-:]/g, "");
const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(EVENT_TITLE)}&dates=${startDateStr}/${startDateStr}&location=${encodeURIComponent(EVENT_LOCATION)}&details=${encodeURIComponent("Nikah: 11:30 AM - 12:00 Noon at Gago Convention Centre, Kadakkal")}`;
calBtn.href = googleCalUrl;

document.getElementById("share-btn").addEventListener("click", () => {
  const shareText = currentLang === "en"
    ? `You are cordially invited to the wedding of Dr. Sumayya Salim & Muhsin S. R on Sunday, 10th January 2027 at Gago Convention Centre, Kadakkal! 💐✨\nView Invitation: ${window.location.href}`
    : `ഡോ. സുമയ്യ സലീമും മുഹ്‌സിൻ. എസ്. ആറും തമ്മിലുള്ള വിവാഹത്തിലേക്ക് (2027 ജനുവരി 10, ഞായറാഴ്ച - ഗാഗോ കൺവെൻഷൻ സെന്റർ, കടയ്ക്കൽ) സാദരം ക്ഷണിച്ചുകൊള്ളുന്നു! 💐✨\nക്ഷണക്കത്ത് കാണാൻ: ${window.location.href}`;
  window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
});

// ==========================================
// 6. SCROLL REVEAL ANIMATION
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
// 7. FALLING ROSE PETALS & GOLD SPARKLES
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
    isGold: Math.random() > 0.65
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);

    if (p.isGold) {
      ctx.fillStyle = "rgba(212, 175, 55, 0.75)";
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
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
