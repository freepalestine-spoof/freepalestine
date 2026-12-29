// ===== Anticheat products (Saturn-style status cards) =====
const products = [
  { name: "Vanguard", short: "VGK", games: "Valorant · League of Legends · TFT", uptime: "99.85%", logo: "https://icons.duckduckgo.com/ip3/riotgames.com.ico" },
  { name: "Easy Anti-Cheat", short: "EAC", games: "Apex · Rust · Fortnite · ~20 more", uptime: "99.96%", logo: "https://icons.duckduckgo.com/ip3/epicgames.com.ico" },
  { name: "BattlEye", short: "BE", games: "R6 Siege · PUBG · DayZ · ~15 more", uptime: "99.95%", logo: "https://icons.duckduckgo.com/ip3/battleye.com.ico" },
  { name: "FiveM", short: "FM", games: "FiveM · GTA V · سيرفرات مخصصة", uptime: "99.95%", logo: "https://icons.duckduckgo.com/ip3/fivem.net.ico" },
  { name: "EA Javelin", short: "JV", games: "Battlefield · EA Sports FC · Madden", uptime: "99.95%", logo: "https://icons.duckduckgo.com/ip3/ea.com.ico" },
  { name: "ACE", short: "ACE", games: "Delta Force · Arena Breakout", uptime: "99.95%", logo: "https://www.google.com/s2/favicons?domain=anticheatexpert.com&sz=128" }
];

// ===== Spoofed hardware identifiers =====
const IS_EN_EARLY = document.documentElement.lang === "en";
const spoofed = [
  { title: "CPU · TPM", desc: IS_EN_EARLY ? "Processor + TPM" : "معالج + TPM", tag: "Spoofed", icon: "cpu" },
  { title: "Motherboard", desc: IS_EN_EARLY ? "Board serial" : "لوحة الأم والسيريال", tag: "Spoofed", icon: "circuit-board" },
  { title: "RAM", desc: IS_EN_EARLY ? "Memory serials" : "سيريالات الذاكرة", tag: "Randomized", icon: "memory-stick" },
  { title: "NVMe / Disk", desc: IS_EN_EARLY ? "Disk ID & serial" : "معرّف القرص والسيريال", tag: "Spoofed", icon: "hard-drive" },
  { title: "Network Card", desc: IS_EN_EARLY ? "MAC address" : "عنوان MAC", tag: "Randomized", icon: "wifi" },
  { title: "Monitor", desc: IS_EN_EARLY ? "Screen EDID" : "EDID الشاشة", tag: "Spoofed", icon: "monitor" },
  { title: "GPU", desc: IS_EN_EARLY ? "Graphics card ID" : "معرّف كرت الشاشة", tag: "Spoofed", icon: "component" },
  { title: "USB / Peripherals", desc: IS_EN_EARLY ? "Peripheral IDs" : "معرّفات الأجهزة الطرفية", tag: "Randomized", icon: "usb" }
];

const palette = [
  ["#e50914", "#ff6b6b"], ["#1f2937", "#4b5563"], ["#312e81", "#818cf8"],
  ["#065f46", "#34d399"], ["#7c2d12", "#fb923c"], ["#701a75", "#e879f9"],
  ["#0c4a6e", "#38bdf8"], ["#831843", "#f472b6"], ["#3f3f46", "#a1a1aa"],
  ["#14532d", "#4ade80"], ["#7f1d1d", "#f87171"], ["#1e3a8a", "#60a5fa"]
];

// ===== Navbar =====
const navbar = document.getElementById("navbar");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

burger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== Marquee =====
const track = document.getElementById("marqueeTrack");
const marqueeHTML = products.map(p => `<span>${p.name}</span>`).join("");
track.innerHTML = marqueeHTML + marqueeHTML;

// ===== Spoof grid =====
const spoofGrid = document.getElementById("spoofGrid");
spoofGrid.innerHTML = spoofed.map((s, i) => {
  const [c1, c2] = palette[i % palette.length];
  return `<div class="spoof-item">
    <div class="spoof-icon" style="background:linear-gradient(135deg,${c1},${c2})"><i data-lucide="${s.icon}"></i></div>
    <div class="spoof-info">
      <h4>${s.title}</h4>
      <p>${s.desc}</p>
    </div>
    <span class="spoof-tag">${s.tag}</span>
  </div>`;
}).join("");

// ===== Anticheat status cards =====
const acGrid = document.getElementById("acStatusGrid");
acGrid.innerHTML = products.map((p, i) => {
  const [c1, c2] = palette[i % palette.length];
  return `<article class="card ac-card">
    <div class="ac-head">
      <div class="ac-icon" style="background:linear-gradient(135deg,${c1},${c2})">
        <img src="${p.logo}" alt="${p.name}" loading="lazy" onerror="this.remove()" />
        <span>${p.short}</span>
      </div>
      <div>
        <h3>FreePalestine · ${p.name}</h3>
        <p class="ac-games">${p.games}</p>
      </div>
    </div>
    <div class="ac-status">
      <div><span class="uptime">${p.uptime}</span><span class="uptime-label">uptime</span></div>
      <span class="status-live"><i></i>Operational</span>
    </div>
  </article>`;
}).join("");

// ===== Device fingerprint check =====
const IS_EN = document.documentElement.lang === "en";
const L = IS_EN ? {
  fetching: "Fetching…", unavailable: "Unavailable",
  labels: ["IP Address", "GPU (WebGL)", "Screen", "Timezone", "Language", "Platform", "Browser", "Cookies", "Touch"],
  touchPts: n => n + " points", touchNone: "None"
} : {
  fetching: "جاري الجلب…", unavailable: "غير متاح",
  labels: ["عنوان IP", "كرت الشاشة GPU", "الشاشة", "المنطقة الزمنية", "اللغة", "النظام", "المتصفح", "الكوكيز", "اللمس"],
  touchPts: n => n + " نقطة", touchNone: "لا يوجد"
};

(function fingerprint() {
  const grid = document.getElementById("fpGrid");
  if (!grid) return;

  const items = [];
  const add = (label, value) => items.push({ label, value });

  add(L.labels[0], L.fetching);
  add(L.labels[1], "—");
  add(L.labels[2], `${screen.width} × ${screen.height} @ ${window.devicePixelRatio}x`);
  add(L.labels[3], Intl.DateTimeFormat().resolvedOptions().timeZone);
  add(L.labels[4], navigator.language);
  add(L.labels[5], navigator.platform || "—");
  add(L.labels[6], navigator.userAgent.split(") ").pop()?.split(" ")[0] || navigator.userAgent.slice(0, 40));
  add(L.labels[7], navigator.cookieEnabled ? (IS_EN ? "Enabled" : "مفعّل") : (IS_EN ? "Disabled" : "معطّل"));
  add(L.labels[8], navigator.maxTouchPoints > 0 ? L.touchPts(navigator.maxTouchPoints) : L.touchNone);

  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      items[1].value = gpu;
    }
  } catch (e) {}

  fetch("https://api.ipify.org?format=json")
    .then(r => r.json())
    .then(d => { items[0].value = d.ip; render(); })
    .catch(() => { items[0].value = L.unavailable; render(); });

  function render() {
    grid.innerHTML = items.map(i =>
      `<div class="fp-item"><label>${i.label}</label><code>${i.value}</code></div>`
    ).join("");
  }
  render();
})();

// ===== Pricing toggle =====
document.querySelectorAll(".toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const yearly = btn.dataset.cycle === "yearly";
    document.querySelectorAll(".price .amount").forEach(el => {
      const [m, y] = [el.dataset.m, el.dataset.y];
      el.textContent = "$" + (yearly ? Math.round(y / 12) : m);
    });
    document.querySelectorAll(".price .period").forEach(el => {
      el.textContent = yearly ? (IS_EN ? "/mo — billed yearly" : "/ شهر — فوترة سنوية") : (IS_EN ? "/mo" : "/ شهر");
    });
  });
});

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll(
  ".section-title, .section-sub, .card, .spoof-item, .fp-item, .fingerprint-box, .compare-box, .download-box, .step-card, .ac-card"
);
revealEls.forEach(el => el.classList.add("reveal"));

const io = new IntersectionObserver(entries => {
  entries.forEach((e, idx) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      setTimeout(() => e.target.classList.remove("reveal"), 750);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// ===== Card spotlight follows cursor =====
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});

// ===== Stats count-up + progress animation =====
(function statsAnim() {
  const stats = document.querySelectorAll(".stat strong[data-count]");
  const bar = document.querySelector(".bar i");
  const pct = document.querySelector(".stat-pct");
  if (!stats.length) return;

  const io2 = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io2.unobserve(e.target);

      stats.forEach(el => {
        const target = +el.dataset.count;
        const dur = 1600, start = performance.now();
        (function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target).toLocaleString("en-US");
          if (p < 1) requestAnimationFrame(tick);
        })(start);
      });

      if (bar) {
        const pcts = [12, 45, 68, 87];
        let step = 0;
        const iv = setInterval(() => {
          step++;
          bar.style.width = pcts[Math.min(step, pcts.length - 1)] + "%";
          if (pct) pct.textContent = pcts[Math.min(step, pcts.length - 1)] + "%";
          if (step >= pcts.length) clearInterval(iv);
        }, 400);
      }
    });
  }, { threshold: 0.4 });
  io2.observe(stats[0].closest(".launcher-mock") || stats[0]);
})();

// ===== Lucide icons =====
if (window.lucide) lucide.createIcons();
