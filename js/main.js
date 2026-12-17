// Elena Voss — fictional photographer demo
// Gallery data: every "photo" is an inline SVG scene (no external images).
const scenes = {
  vows: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#f6dcc0"/><circle cx="200" cy="120" r="58" fill="#fff0d2"/><path d="M0 230 L110 150 L200 220 L290 140 L400 230 L400 300 L0 300Z" fill="#8a5560"/><path d="M0 262 L140 200 L260 255 L400 205 L400 300 L0 300Z" fill="#4a3042"/><circle cx="182" cy="238" r="9" fill="#fff6e8"/><circle cx="218" cy="238" r="9" fill="#fff6e8"/><path d="M182 247 v28 M218 247 v28" stroke="#fff6e8" stroke-width="7" stroke-linecap="round"/></svg>`,
  rings: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#3e2a3a"/><circle cx="168" cy="155" r="62" fill="none" stroke="#e8c07a" stroke-width="10"/><circle cx="238" cy="155" r="62" fill="none" stroke="#f3d79b" stroke-width="10"/><path d="M168 72 l16-24 16 24-16 18z" fill="#cfe8ef"/><g fill="#ffe9c4"><circle cx="70" cy="60" r="3"/><circle cx="330" cy="50" r="3"/><circle cx="350" cy="240" r="3"/><circle cx="55" cy="245" r="3"/></g></svg>`,
  portrait1: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#d9b48f"/><circle cx="200" cy="118" r="56" fill="#8a5a44"/><path d="M144 118 a56 56 0 0 1 112 0 l0-28 a56 44 0 0 0-112 0z" fill="#2e1f2c"/><path d="M95 300 C115 215 160 190 200 190 C240 190 285 215 305 300Z" fill="#b65c4a"/><circle cx="200" cy="118" r="86" fill="none" stroke="#fff3d6" stroke-width="2" stroke-dasharray="4 8" opacity=".7"/></svg>`,
  portrait2: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#9db4a0"/><circle cx="200" cy="112" r="52" fill="#e8b48f"/><path d="M148 104 a52 52 0 0 1 104 0 l4-34 a56 40 0 0 0-112 0z" fill="#5b3a2a"/><path d="M100 300 C120 220 160 196 200 196 C240 196 280 220 300 300Z" fill="#33473a"/><rect x="0" y="262" width="400" height="38" fill="#7d9682"/></svg>`,
  coast: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#bcd9e2"/><circle cx="320" cy="62" r="34" fill="#fff3d6"/><path d="M0 170 L120 90 L230 160 L400 80 L400 300 L0 300Z" fill="#5f7d7a"/><rect y="205" width="400" height="95" fill="#3f6b7a"/><g stroke="#eaf6f8" stroke-width="4" stroke-linecap="round"><path d="M40 235 h80"/><path d="M170 258 h100"/><path d="M70 278 h60"/></g></svg>`,
  desert: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#f2c894"/><circle cx="95" cy="70" r="38" fill="#fff0d2"/><path d="M0 210 Q130 140 260 205 T400 190 L400 300 L0 300Z" fill="#d98e5f"/><path d="M0 255 Q160 195 400 250 L400 300 L0 300Z" fill="#b65c4a"/><path d="M300 205 v-52 M300 178 q-22-4-20-28 M300 168 q22-4 20-28" stroke="#4a6b4f" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`
};

const works = [
  { title: "Golden Hour Vows", cat: "weddings", label: "Weddings · Tuscany", scene: "vows" },
  { title: "Two Rings, One Promise", cat: "weddings", label: "Weddings · Detail", scene: "rings" },
  { title: "Amara in Warm Light", cat: "portraits", label: "Portraits · Studio", scene: "portrait1" },
  { title: "Quiet Confidence", cat: "portraits", label: "Portraits · Outdoor", scene: "portrait2" },
  { title: "Where the Land Ends", cat: "travel", label: "Travel · Coastline", scene: "coast" },
  { title: "Desert Silence", cat: "travel", label: "Travel · Dunes", scene: "desert" }
];

const gallery = document.getElementById("gallery");
gallery.innerHTML = works.map((w, i) => `
  <button class="work" data-cat="${w.cat}" data-index="${i}" aria-label="View ${w.title}">
    ${scenes[w.scene]}
    <span class="work-meta" style="display:block"><p>${w.label}</p><h3>${w.title}</h3></span>
  </button>`).join("");

// --- Filtering ---
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".work").forEach(card => {
      card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f);
    });
  });
});

// --- Lightbox ---
const lightbox = document.getElementById("lightbox");
const lbArt = document.getElementById("lbArt");
const lbCaption = document.getElementById("lbCaption");
let current = 0;

function visibleWorks() {
  return [...document.querySelectorAll(".work:not(.is-hidden)")].map(c => +c.dataset.index);
}
function show(i) {
  current = i;
  lbArt.innerHTML = scenes[works[i].scene];
  lbCaption.textContent = `${works[i].title} — ${works[i].label}`;
}
function step(dir) {
  const list = visibleWorks();
  const pos = list.indexOf(current);
  show(list[(pos + dir + list.length) % list.length]);
}
gallery.addEventListener("click", e => {
  const card = e.target.closest(".work");
  if (!card) return;
  show(+card.dataset.index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
});
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ""; }
document.querySelector(".lb-close").addEventListener("click", closeLightbox);
document.querySelector(".lb-prev").addEventListener("click", () => step(-1));
document.querySelector(".lb-next").addEventListener("click", () => step(1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// --- Mobile nav ---
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", () => nav.classList.remove("is-open"));

// --- Contact form (demo only) ---
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById("formNote");
  if (!form.checkValidity()) { note.textContent = "Please fill in your name, a valid email, and a short message."; return; }
  note.textContent = `Thank you, ${form.name.value.trim()}! This is a demo form, so nothing was sent — but in a live site your enquiry would be on its way.`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
