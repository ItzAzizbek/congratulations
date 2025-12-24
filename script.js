// ===== Translations =====
const translations = {
  EN: {
    greeting: "Happy New Year!",
    wish: "May this year bring you joy, success, and endless happiness!",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    defaultName: "Friend",
  },
  UZ: {
    greeting: "Yangi yil bilan!",
    wish: "Bu yil sizga baxt, omad va muvaffaqiyat olib kelsin!",
    days: "Kun",
    hours: "Soat",
    minutes: "Daqiqa",
    seconds: "Soniya",
    defaultName: "Do'stim",
  },
  RU: {
    greeting: "С Новым Годом!",
    wish: "Пусть этот год принесёт вам радость, успех и счастье!",
    days: "Дней",
    hours: "Часов",
    minutes: "Минут",
    seconds: "Секунд",
    defaultName: "Друг",
  },
  DE: {
    greeting: "Frohes neues Jahr!",
    wish: "Möge dieses Jahr Ihnen Freude, Erfolg und Glück bringen!",
    days: "Tage",
    hours: "Stunden",
    minutes: "Minuten",
    seconds: "Sekunden",
    defaultName: "Freund",
  },
  FR: {
    greeting: "Bonne Année!",
    wish: "Que cette année vous apporte joie, succès et bonheur!",
    days: "Jours",
    hours: "Heures",
    minutes: "Minutes",
    seconds: "Secondes",
    defaultName: "Ami",
  },
  ES: {
    greeting: "¡Feliz Año Nuevo!",
    wish: "¡Que este año te traiga alegría, éxito y felicidad!",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    defaultName: "Amigo",
  },
  TR: {
    greeting: "Mutlu Yıllar!",
    wish: "Bu yıl size neşe, başarı ve mutluluk getirsin!",
    days: "Gün",
    hours: "Saat",
    minutes: "Dakika",
    seconds: "Saniye",
    defaultName: "Dostum",
  },
  KR: {
    greeting: "새해 복 많이 받으세요!",
    wish: "이번 해에 기쁨, 성공, 행복이 가득하길 바랍니다!",
    days: "일",
    hours: "시간",
    minutes: "분",
    seconds: "초",
    defaultName: "친구",
  },
  JP: {
    greeting: "明けましておめでとう!",
    wish: "今年が喜び、成功、幸せで満たされますように!",
    days: "日",
    hours: "時間",
    minutes: "分",
    seconds: "秒",
    defaultName: "友達",
  },
  CN: {
    greeting: "新年快乐!",
    wish: "愿新的一年给你带来欢乐、成功和幸福!",
    days: "天",
    hours: "小时",
    minutes: "分钟",
    seconds: "秒",
    defaultName: "朋友",
  },
};

// ===== Get URL Parameters =====
function getURLParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    user: params.get("user") || params.get("name"),
    lang: (params.get("lang") || "EN").toUpperCase(),
  };
}

// ===== Initialize Page =====
function initPage() {
  const { user, lang } = getURLParams();
  const t = translations[lang] || translations.EN;

  // Set greeting text
  document.getElementById("greeting").textContent = t.greeting;

  // Set user name
  const displayName = user || t.defaultName;
  document.getElementById("userName").textContent = displayName + "!";

  // Set wish text
  document.getElementById("wishText").textContent = t.wish;

  // Set countdown labels
  document.getElementById("daysLabel").textContent = t.days;
  document.getElementById("hoursLabel").textContent = t.hours;
  document.getElementById("minutesLabel").textContent = t.minutes;
  document.getElementById("secondsLabel").textContent = t.seconds;

  // Update page title
  document.title = `🎉 ${t.greeting} ${displayName}!`;
}

// ===== Countdown Timer =====
function updateCountdown() {
    const now = new Date();
    // Target: January 1, 2025, 00:00:00 local time
    const newYear = new Date(2025, 0, 1, 0, 0, 0);
    
    // If it's already 2025, hide countdown and celebrate
    if (now >= newYear) {
        document.getElementById('countdown').style.display = 'none';
        return;
    }
    
    const diff = newYear - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// ===== Create Snow =====
function createSnow() {
  const snowContainer = document.getElementById("snow");
  const snowflakes = ["❄", "❅", "❆", "✧", "✦"];

  setInterval(() => {
    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";
    snowflake.textContent =
      snowflakes[Math.floor(Math.random() * snowflakes.length)];
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 10 + 8 + "px";
    snowflake.style.animationDuration = Math.random() * 5 + 8 + "s";
    snowflake.style.opacity = Math.random() * 0.5 + 0.3;

    snowContainer.appendChild(snowflake);

    // Remove after animation
    setTimeout(() => snowflake.remove(), 13000);
  }, 200);
}

// ===== Create Particles =====
function createParticles() {
  const particleContainer = document.getElementById("particles");
  const colors = [
    "#ffd700",
    "#ff6b6b",
    "#48dbfb",
    "#ff9ff3",
    "#54a0ff",
    "#5f27cd",
  ];

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.width = Math.random() * 8 + 3 + "px";
    particle.style.height = particle.style.width;
    particle.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";
    particle.style.animationDelay = Math.random() * 15 + "s";
    particle.style.animationDuration = Math.random() * 10 + 10 + "s";

    particleContainer.appendChild(particle);
  }
}

// ===== Create Fireworks =====
function createFirework() {
  const container = document.getElementById("fireworks");
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * (window.innerHeight * 0.5);
  const colors = [
    "#ffd700",
    "#ff6b6b",
    "#48dbfb",
    "#ff9ff3",
    "#54a0ff",
    "#00d2d3",
    "#ff9f43",
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "firework-particle";
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.background = color;
    particle.style.boxShadow = `0 0 6px ${color}, 0 0 12px ${color}`;

    const angle = (360 / particleCount) * i;
    const velocity = Math.random() * 80 + 60;
    const tx = Math.cos((angle * Math.PI) / 180) * velocity;
    const ty = Math.sin((angle * Math.PI) / 180) * velocity;

    particle.style.setProperty("--tx", tx + "px");
    particle.style.setProperty("--ty", ty + "px");
    particle.style.animation = `burst 1.5s ease-out forwards`;
    particle.style.transform = `translate(${tx}px, ${ty}px)`;

    container.appendChild(particle);

    // Animate
    setTimeout(() => {
      particle.style.opacity = "0";
    }, 100);

    setTimeout(() => particle.remove(), 1500);
  }
}

// ===== Initialize Everything =====
document.addEventListener("DOMContentLoaded", () => {
  initPage();
  updateCountdown();
  createSnow();
  createParticles();

  // Update countdown every second
  setInterval(updateCountdown, 1000);

  // Create fireworks periodically
  setInterval(createFirework, 2000);

  // Initial fireworks burst
  setTimeout(() => {
    for (let i = 0; i < 3; i++) {
      setTimeout(createFirework, i * 300);
    }
  }, 500);
});
