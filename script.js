// Tempel URL Web app dari Apps Script di sini (lihat README), supaya jawaban masuk ke Google Sheets.
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzY3u1jxy1ZoFj6tqsUldrWMLGVPtXgAG5Y6_ccdW3lCyjQfNAiY0M0piKEpcZ4wy10/exec";

// Semua isi pilihan ada di bagian atas ini, tinggal diubah.

const RIDES = [
  { emoji: "🚌", name: "Transjakarta", note: "Tinggal nunggu, naik, duduk manis. Yang diuji cuma kesabaran nunggu busnya." },
  { emoji: "🚂", name: "Kereta api tut tut", note: "Siap-siap war kursi. Begitu pintu kebuka, semua jadi atlet. Turun di Sudirman, lanjut MRT ke Blok M." },
  { emoji: "🛵", name: "Motor", note: "Bebas nyelip, asal punggungnya kuat. Koyo bawa masing-masing ya :v" },
];

const MEALS = [
  {
    title: "☀️ Makan siang",
    items: [
      { name: "Mie Ayam Baso Dondon", note: "Mie ayam bakso pangsit di basement Blok M Square, ramai lagi gara-gara TikTok.", price: "Rp25–50 rb" },
      { name: "Claypot Popo", note: "Nasi claypot siram telur, anget dan gurih. Di Melawai 9.", price: "Rp22–50 rb" },
      { name: "Kedai Penuh Nikmat", note: "Ayam asam manis dan udang, lauk rumahan di Blok M Square.", price: "Rp25–55 rb" },
      { name: "The Misoa Story", note: "Misoa beef sesame atau mala shiitake, di Pasaraya Blok M.", price: "mulai Rp45 rb" },
      { name: "Ayam Becek Legendaris", note: "Buat yang lagi pengen makan ayam yang legendaris.", price: "harga cek di tempat" },
      { name: "Futago Ya", note: "Ramen dan udon miso creamy ala Jepang. Siap antre.", price: "Rp30–75 rb" },
    ],
  },
  {
    title: "🌤️ Jajan sore",
    items: [
      { name: "Little Salt Bread", tag: "viral 2026", note: "Roti asin di Melawai 3. Salt bread paling laris di daftar tren Grab 2026.", price: "Rp12–52 rb" },
      { name: "OO Donut", note: "Donat adonan labu, coba yang creme brulee atau salted matcha.", price: "Rp12–50 rb" },
      { name: "Cimol Keju Barito", note: "Cimol isi keju lumer. Makan pas masih panas.", price: "mulai Rp20 rb" },
      { name: "Mack's Creamery", note: "Es krim rasa unik, misalnya stroberi kecombrang.", price: "mulai Rp35 rb" },
    ],
  },
  {
    title: "🌙 Makan malam",
    items: [
      { name: "Echigoya Ramen", note: "Ramen tonkotsu atau shoyu di Melawai 8. Ada menu non-halal, cek dulu pas pesan.", price: "Rp50–100 rb" },
      { name: "Gultik Bulungan", note: "Gulai tikungan porsi mini, biasanya nambah. Buka jam 17.00.", price: "Rp10–35 rb" },
      { name: "Sate RSPP H. Romli", note: "Sate ayam atau kambing bumbu kacang di Kyai Maja.", price: "Rp27–75 rb" },
      { name: "Ayam Bulungan", note: "Ayam bakar atau goreng plus sambal lalapan. Tutup jam 21.00.", price: "Rp30–60 rb" },
      { name: "Roti Bakar Eddy", note: "Roti bakar cokelat keju legendaris, enak buat penutup.", price: "Rp20–50 rb" },
    ],
  },
];

const PHOTOS = [
  { emoji: "📸", name: "Boleh, yuk", note: "Gaya bebas, muka konyol diperbolehkan." },
  { emoji: "🙈", name: "Lain kali aja", note: "Nggak apa-apa, foto pakai HP juga cukup." },
];

// Film yang tayang 26 Desember 2026 (jadwal 28 Desember belum keluar)
const FILMS = [
  { name: "Avengers: Doomsday", info: "Action · 165 menit · 13+", shows: ["Blok M Square: 11:45, 12:15, 14:35, 15:05, 17:25, 17:55, 20:15, 20:45", "Blok M Plaza: 11:15, 11:30, 12:00, 14:10, 14:25, 14:55, 17:05, 17:20, 17:50, 20:00, 20:15, 20:45"] },
  { name: "Dune: Part Three", info: "Sci-fi · 140 menit · 13+", shows: ["Blok M Plaza: 12:30, 15:20, 18:10, 21:00"] },
  { name: "5cm: Revolusi Hati", info: "Drama petualangan · 121 menit · 13+", shows: ["Blok M Plaza: 11:40, 14:05, 16:30, 18:55, 21:20"] },
  { name: "Pulang Kampung", info: "Komedi musikal · 114 menit · semua umur", shows: ["Blok M Square: 12:10, 14:25, 16:40, 18:55, 21:10"] },
  { name: "Filosofi Teras", info: "Drama · 90 menit · 13+", shows: ["Blok M Square: 14:40, 18:50, 21:00"] },
  { name: "Desember Jani", info: "Drama keluarga · 101 menit · semua umur", shows: ["Blok M Square: 16:50"] },
  { name: "3726 MDPL", info: "Drama romantis · 94 menit · 13+", shows: ["Blok M Square: 13:15, 15:10, 17:05, 19:00, 20:55"] },
  { name: "Datang Akan Pergi", info: "Horor · 105 menit · 13+", shows: ["Blok M Square: 12:40, 13:05, 15:05, 17:05, 19:05, 21:05", "Blok M Plaza: 12:45, 14:50, 16:55, 19:00, 21:05"] },
];

const $ = (id) => document.getElementById(id);
const STEPS = ["time", "ride", "food", "photo", "film"];

// ---------- Maskot: kucing yang bisa dicolek ----------
function cat(pose) {
  const line = 'stroke="#4a3228" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  const props = {
    hello: "",
    happy: ["#f2a03d 24 40", "#2f9e8f 176 34", "#e8663d 40 14", "#f2c14e 160 12"]
      .map((t) => { const [c, x, y] = t.split(" "); return `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`; }).join(""),
    calendar: `<g ${line} fill="#fff"><rect x="146" y="132" width="46" height="42" rx="6"/><path d="M146 146h46M157 126v12M181 126v12M158 160h4M169 160h4M180 160h4"/></g>`,
    hungry: `<g ${line}><path d="M140 160q10-18 34-6l14-10v30l-14-10q-24 12-34-4z" fill="#8fc7e8"/><circle cx="152" cy="156" r="2" fill="#4a3228"/></g>`,
    camera: `<g ${line}><rect x="140" y="140" width="52" height="36" rx="8" fill="#2f9e8f"/><circle cx="166" cy="158" r="10" fill="#fff"/><path d="M148 140v-8h14v8" fill="none"/></g>`,
  };
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <path class="tail" d="M140 170q46 4 36-42" fill="none" stroke="#f2a03d" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="100" cy="158" rx="50" ry="34" fill="#f2a03d" ${line}/>
    <ellipse cx="100" cy="166" rx="28" ry="23" fill="#fff4e0"/>
    <g fill="#fff4e0" ${line}><ellipse cx="78" cy="188" rx="16" ry="10"/><ellipse cx="122" cy="188" rx="16" ry="10"/></g>
    <g class="ears" ${line}><path d="M46 70L42 18l42 26z" fill="#f2a03d"/><path d="M154 70l4-52-42 26z" fill="#f2a03d"/>
      <path d="M54 52l-2-20 17 11zM146 52l2-20-17 11z" fill="#f6b5a6" stroke="none"/></g>
    <ellipse cx="100" cy="90" rx="66" ry="54" fill="#f2a03d" ${line}/>
    <path d="M88 40l4 18M100 37v20M112 40l-4 18" fill="none" stroke="#d9822b" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="112" rx="36" ry="24" fill="#fff4e0"/>
    <g class="open">
      <g fill="#fff" ${line}><ellipse cx="74" cy="86" rx="14" ry="16"/><ellipse cx="126" cy="86" rx="14" ry="16"/></g>
      <g class="pupils" fill="#4a3228"><circle cx="74" cy="87" r="8"/><circle cx="126" cy="87" r="8"/></g>
    </g>
    <path class="shut" d="M62 88q12-14 24 0M114 88q12-14 24 0" fill="none" ${line}/>
    <path class="sleep" d="M62 86q12 10 24 0M114 86q12 10 24 0" fill="none" ${line}/>
    <path d="M94 101h12l-6 7z" fill="#e8663d" ${line}/>
    <path d="M100 108q-3 12-15 8M100 108q3 12 15 8" fill="none" ${line}/>
    <path d="M58 106l-34-6M58 116l-32 6M142 106l34-6M142 116l32 6" fill="none" stroke="#4a3228" stroke-width="2.5" stroke-linecap="round"/>
    ${props[pose]}
  </svg>`;
}

const MEOWS = ["Meong!", "Purrr...", "Ikut dong!", "Jangan lupa jajan", "Elus lagi", "Aku mau ikan"];
let meows = 0;
document.querySelectorAll(".mascot").forEach((el) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "cat";
  b.setAttribute("aria-label", "Colek kucing");
  b.innerHTML = cat(el.dataset.pose);
  const bubble = document.createElement("span");
  bubble.className = "bubble";
  bubble.setAttribute("aria-live", "polite");
  let timer;
  b.addEventListener("click", () => {
    bubble.textContent = MEOWS[meows++ % MEOWS.length];
    el.classList.add("petted");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("petted"), 1200);
  });
  el.append(bubble, b);
});

// Mata kucing mengikuti kursor atau sentuhan
function look(e) {
  document.querySelectorAll(".screen.active .cat").forEach((c) => {
    const r = c.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height * 0.43);
    const k = 6 / Math.max(60, Math.hypot(dx, dy));
    c.querySelector(".pupils").style.transform = `translate(${dx * k}px, ${dy * k}px)`;
  });
}
["pointermove", "pointerdown"].forEach((type) => document.addEventListener(type, look));

// ---------- Navigasi ----------
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  const step = STEPS.indexOf(id);
  $("progress").textContent = step < 0 ? "" : STEPS.map((_, i) => (i <= step ? "🐾" : "·")).join("");
  $("no").hidden = id !== "ask";
  window.scrollTo(0, 0);
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => show(b.dataset.go)));

function rain(chars, count) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.textContent = chars[i % chars.length];
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = 10 + Math.random() * 16 + "px";
    p.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    p.style.animationDelay = Math.random() * 1.2 + "s";
    p.addEventListener("animationend", () => p.remove());
    $("fx").appendChild(p);
  }
}

// ---------- Tombol "No" yang kabur ----------
const no = $("no");

function dodge(event) {
  event.preventDefault();
  if (!no.classList.contains("running")) {
    const r = no.getBoundingClientRect();
    no.style.left = r.left + "px";
    no.style.top = r.top + "px";
    no.classList.add("running");
    document.body.appendChild(no); // keluar dari layar beranimasi agar posisi fixed akurat
    no.offsetWidth; // paksa reflow supaya gerakannya beranimasi
  }
  const w = no.offsetWidth;
  const h = no.offsetHeight;
  const yes = $("yes").getBoundingClientRect();
  const px = event.clientX ?? 0;
  const py = event.clientY ?? 0;
  let x, y;
  // Cari posisi yang tidak menutupi tombol Yes dan jauh dari kursor
  for (let tries = 0; tries < 50; tries++) {
    x = 12 + Math.random() * Math.max(0, window.innerWidth - w - 24);
    y = 12 + Math.random() * Math.max(0, window.innerHeight - h - 24);
    const overlapsYes = x < yes.right + 12 && x + w > yes.left - 12 && y < yes.bottom + 12 && y + h > yes.top - 12;
    if (!overlapsYes && Math.hypot(x + w / 2 - px, y + h / 2 - py) > 140) break;
  }
  no.style.left = x + "px";
  no.style.top = y + "px";
}
["pointerenter", "pointerdown", "click"].forEach((type) => no.addEventListener(type, dodge));

$("yes").addEventListener("click", () => {
  show("yay");
  rain(["🐾", "🎉", "✨", "🐟"], 50);
});

// ---------- Jam berangkat ----------
function clockText() {
  const m = Number($("slider").value);
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
}
function updateClock() {
  const m = Number($("slider").value);
  $("clock").value = clockText();
  document.querySelector("#time .mascot").classList.toggle("sleepy", m < 600); // ngantuk kalau pagi banget
  $("clock-note").textContent =
    m < 600 ? "Pagi banget. Yakin udah bangun jam segini?" :
    m < 720 ? "Pas. Sampai sana langsung cari makan siang." :
    m < 840 ? "Siang bolong, siapin topi sama minum." :
    "Santai sore. Makan siangnya dirapel ya.";
}
$("slider").addEventListener("input", updateClock);
updateClock();

// ---------- Pilihan ----------
// Membuat satu tombol pilihan. Semua teks masuk lewat textContent.
function option(parent, title, lines, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "option";
  b.setAttribute("aria-pressed", "false");
  const strong = document.createElement("strong");
  strong.textContent = title;
  b.appendChild(strong);
  lines.forEach((text) => {
    const span = document.createElement("span");
    span.textContent = text;
    b.appendChild(span);
  });
  b.addEventListener("click", () => onClick(b));
  parent.appendChild(b);
  return b;
}
const pressed = (b) => b.getAttribute("aria-pressed") === "true";
const press = (b, on) => b.setAttribute("aria-pressed", String(on));
// Pilih satu saja di dalam wadah; klik lagi untuk batal
function pickOne(container, button) {
  const on = !pressed(button);
  container.querySelectorAll(".option").forEach((b) => press(b, false));
  press(button, on);
  return on;
}

let ride = "";
RIDES.forEach((r) => {
  option($("rides"), r.emoji + " " + r.name, [r.note], (b) => {
    ride = pickOne($("rides"), b) ? r.name : "";
    $("ride-next").disabled = !ride;
  });
});

const picked = MEALS.map(() => new Set());
const ownFood = [];
const mealText = (i) => [...picked[i], ownFood[i].value.trim()].filter(Boolean).join(", ");
function checkFood() {
  $("food-next").disabled = MEALS.some((_, i) => !mealText(i));
}
MEALS.forEach((meal, i) => {
  const h = document.createElement("h3");
  h.textContent = meal.title;
  const list = document.createElement("div");
  list.className = "list";
  meal.items.forEach((item) => {
    const b = option(list, item.name, [item.note, item.price], (btn) => {
      press(btn, !pressed(btn));
      picked[i][pressed(btn) ? "add" : "delete"](item.name);
      checkFood();
    });
    if (item.tag) {
      const tag = document.createElement("em");
      tag.textContent = item.tag;
      b.querySelector("strong").appendChild(tag);
    }
  });
  const own = document.createElement("input");
  own.type = "text";
  own.maxLength = 120;
  own.placeholder = "Pengen yang lain? Ketik di sini";
  own.setAttribute("aria-label", meal.title + ", isi sendiri");
  own.addEventListener("input", checkFood);
  ownFood[i] = own;
  $("meals").append(h, list, own);
});

let photo = "";
function checkPhoto() {
  $("photo-next").disabled = !photo && !$("photo-own").value.trim();
}
PHOTOS.forEach((p) => {
  option($("photos"), p.emoji + " " + p.name, [p.note], (b) => {
    photo = pickOne($("photos"), b) ? p.name : "";
    checkPhoto();
  });
});
$("photo-own").addEventListener("input", checkPhoto);

let film = "";
FILMS.forEach((f) => {
  option($("films"), f.name, [f.info, ...f.shows], (b) => {
    film = pickOne($("films"), b) ? f.name : "";
  });
});

// ---------- Kirim jawaban ----------
let answers = null;

async function send() {
  $("retry-box").hidden = true;
  $("status").textContent = "Lagi ngirim jawabanmu…";
  try {
    if (!SHEET_URL) throw new Error("SHEET_URL belum diisi");
    const res = await fetch(SHEET_URL, {
      method: "POST",
      body: new URLSearchParams(answers),
      signal: AbortSignal.timeout(20000),
    });
    if (!(await res.json()).ok) throw new Error("ditolak");
    $("status").textContent = "Jawabanmu udah sampai ke aku ✅";
  } catch (error) {
    console.error(error);
    $("status").textContent = "Yah, jawabanmu belum terkirim. Coba lagi, atau salin lalu kirim lewat chat.";
    $("retry-box").hidden = false;
  }
}

$("finish").addEventListener("click", () => {
  const join = (...parts) => parts.filter(Boolean).join(". ");
  answers = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    berangkat: clockText(),
    naik: ride,
    siang: mealText(0),
    sore: mealText(1),
    malam: mealText(2),
    photobooth: join(photo, $("photo-own").value.trim()),
    nonton: join(film, $("film-own").value.trim()) || "Belum pilih",
  };
  $("copy").textContent = "Salin jawaban, kirim lewat chat";
  show("done");
  rain(["🐾", "🎉", "✨"], 40);
  send();
});
$("retry").addEventListener("click", send);

$("copy").addEventListener("click", async () => {
  const labels = { berangkat: "Berangkat", naik: "Naik", siang: "Makan siang", sore: "Jajan sore", malam: "Makan malam", photobooth: "Photobooth", nonton: "Nonton" };
  const text = "Rencana Blok M, 28 Desember\n" + Object.entries(labels).map(([k, l]) => l + ": " + answers[k]).join("\n");
  try {
    await navigator.clipboard.writeText(text);
    $("copy").textContent = "✅ Tersalin";
  } catch {
    window.prompt("Salin ini lalu kirim ke aku:", text);
  }
});

$("gift").addEventListener("click", () => {
  $("gift").hidden = true;
  $("qr").hidden = false;
  rain(["🐾", "🐟", "🎉"], 40);
  $("qr").scrollIntoView({ behavior: "smooth", block: "center" });
});
