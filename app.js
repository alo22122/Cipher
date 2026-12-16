// ============================================================
// SUPABASE KONFIGURATION
// ============================================================
const SUPABASE_URL = "https://uuktraymqcdqzxsnczsn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_DlEv3hqZ2HsgGrFJq2kk7A_ynp3Ah8m";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================
// EXAKTER STUNDENPLAN & PAUSENZEITEN (KLASSE 09B, MO-FR)
// ============================================================
const TIMETABLE_09B = {
  1: {
    dayName: "Montag",
    blocks: [
      { start: "08:00", end: "09:35", subject: "D", teacher: "Fuß", room: "N 002", type: "lesson" },
      { start: "09:35", end: "09:55", subject: "1. Pause", type: "break" },
      { start: "09:55", end: "11:30", subject: "L7 / F7", teacher: "Bate/Ditz/Rits/Loib", room: "H2/N0/H116", type: "lesson" },
      { start: "11:30", end: "11:50", subject: "2. Pause", type: "break" },
      { start: "11:50", end: "12:35", subject: "E5", teacher: "Nieh", room: "N 002", type: "lesson" },
      { start: "12:35", end: "13:40", subject: "Mittagspause", type: "break" },
      { start: "13:40", end: "15:15", subject: "PK", teacher: "Fuß", room: "N 002", type: "lesson" },
    ],
  },
  2: {
    dayName: "Dienstag",
    blocks: [
      { start: "08:00", end: "09:35", subject: "EK", teacher: "Ditz", room: "N 002", type: "lesson" },
      { start: "09:35", end: "09:55", subject: "1. Pause", type: "break" },
      { start: "09:55", end: "11:30", subject: "E5", teacher: "Nieh", room: "N 002", type: "lesson" },
      { start: "11:30", end: "11:50", subject: "2. Pause", type: "break" },
      { start: "11:50", end: "13:20", subject: "PP / KR / ER", teacher: "Cris/Petr/Bred", room: "N 002/003", type: "lesson" },
    ],
  },
  3: {
    dayName: "Mittwoch",
    blocks: [
      { start: "08:00", end: "09:35", subject: "GE", teacher: "Houb", room: "N 002", type: "lesson" },
      { start: "09:35", end: "09:55", subject: "1. Pause", type: "break" },
      { start: "09:55", end: "11:30", subject: "CH", teacher: "Kuen", room: "H 033", type: "lesson" },
      { start: "11:30", end: "11:50", subject: "2. Pause", type: "break" },
      { start: "11:50", end: "12:35", subject: "SoMeK", teacher: "Ditz", room: "N 002", type: "lesson" },
      { start: "12:35", end: "13:40", subject: "Mittagspause", type: "break" },
      { start: "13:40", end: "15:15", subject: "D", teacher: "Fuß", room: "N 002", type: "lesson" },
      { start: "15:15", end: "16:00", subject: "S9", teacher: "Siva", room: "N 001", type: "lesson" },
    ],
  },
  4: {
    dayName: "Donnerstag",
    blocks: [
      { start: "08:00", end: "09:35", subject: "PH", teacher: "Koch", room: "H 037", type: "lesson" },
      { start: "09:35", end: "09:55", subject: "1. Pause", type: "break" },
      { start: "09:55", end: "11:30", subject: "F7 / L7", teacher: "Ditz/Rits/Bate/Loib", room: "N0/H116", type: "lesson" },
      { start: "11:30", end: "11:50", subject: "2. Pause", type: "break" },
      { start: "11:50", end: "12:35", subject: "E5", teacher: "Nieh", room: "N 002", type: "lesson" },
      { start: "12:35", end: "13:40", subject: "Mittagspause", type: "break" },
      { start: "13:40", end: "15:15", subject: "KU", teacher: "Siva", room: "H 028", type: "lesson" },
    ],
  },
  5: {
    dayName: "Freitag",
    blocks: [
      { start: "08:00", end: "09:35", subject: "M", teacher: "Ritt", room: "N 002", type: "lesson" },
      { start: "09:35", end: "09:55", subject: "1. Pause", type: "break" },
      { start: "09:55", end: "11:30", subject: "PK / BE / If/M / S9", teacher: "Daen/Bred/Wald/Siva", room: "H2/N0/H1", type: "lesson" },
      { start: "11:30", end: "11:50", subject: "2. Pause", type: "break" },
      { start: "11:50", end: "13:20", subject: "SP", teacher: "Wink", room: "NTH2", type: "lesson" },
    ],
  },
};

const CHAT_EMOJIS = ["😂", "💀", "❤️", "🔥", "👍"];
const CONFESSION_EMOJIS = ["❤️", "😢", "😂", "🤯", "🫂"];
const POST_EMOJIS = ["❤️", "🔥", "😂", "💀", "👍"];
const AVATAR_COLORS = [
  "#6366f1", "#ec4899", "#10b981", "#f59e0b", "#ef4444", "#06b6d4",
  "#8b5cf6", "#f97316", "#14b8a6", "#e11d48", "#3b82f6", "#84cc16",
];

const RANDOM_ADJECTIVES = [
  "Schlafender", "Fliegender", "Verwirrter", "Turbo", "Heimlicher",
  "Tanzender", "Epischer", "Knuspriger", "Müder", "Wilder",
  "Legendärer", "Unsichtbarer", "Lachender", "Cyber", "Hyper",
  "Geheimer", "Neon", "Chaos", "Chilliger", "Mysteriöser",
];

const RANDOM_NOUNS = [
  "Döner", "Kaktus", "Toaster", "Pinguin", "Kartoffel-King",
  "Lama", "Biber", "Brokkoli", "Ninja", "Keks",
  "Waschbär", "Phantom", "Geist", "Panda", "Krake",
  "Fuchs", "Drache", "Komet", "Wolf", "Roboter",
];

// ============================================================
// GLOBALER ZUSTAND (EGRESS-SPAREND MIT LAZY LOADING)
// ============================================================
let currentUser = null;
let currentProfile = null;
let authMode = "login";
let soundEnabled = localStorage.getItem("chat_sound") !== "off";
let panicActive = false;
let initializedUserId = null;

let messages = [];
let reactions = [];
let stickers = [];
let icebreakers = [];
let classMembers = [];
let rankings = [];
let rankingVotes = [];
let polls = [];
let pollVotes = [];
let confessions = [];
let confessionReactions = [];

let activeDmPartnerId = null;
const dmMessagesByPartner = {};
let pendingDmPhoto = null;

let posts = [];
let postComments = [];
let postReactions = [];
let pendingPostPhoto = null;

let quotes = [];
let quoteVotes = [];

const loadedTabs = {
  stickers: false,
  icebreakers: false,
  rankings: false,
  polls: false,
  confessions: false,
  posts: false,
  quotes: false,
};

let settings = {
  homework_ticker: "",
  chat_frozen: false,
  slow_mode_seconds: 0,
  giphy_api_key: "OEMdU5zMygxWHgJIRpOmxxJmT5Z85VJA",
  photos_disabled: false,
  gifs_disabled: false,
  banned_users: [],
};

// Automatischer NSFW- & Jugendschutz-Filter (DE + EN)
const NSFW_PATTERNS = [
  /\b(porn|porno|xvideos|xnxx|pornhub|onlyfans|hentai|nsfw|nude|nudes|naked|nackt|nacktfoto|sex|sexy|sext|sexting|fick|ficken|gefickt|bumsen|vögeln|blasen|blowjob|handjob|cum|sperma|wichsen|masturb|penis|schwanz|pimmel|vagina|muschi|fotze|titten|brüste|boobs|tits|pussy|dick|cock|dildo|anal|milf|bdsm|orgasm|horny|geilheit|strip|striptease|erotik|erotic|escort|prostit|nutte|hure|schlampe|bitch|slut|whore|rape|vergewaltig)\w*/i,
];

function containsNsfw(text) {
  if (!text) return false;
  const cleaned = String(text)
    .toLowerCase()
    .replace(/[0@]/g, "o")
    .replace(/[1!|]/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/[\._\-\*]+/g, "");
  return NSFW_PATTERNS.some((rx) => rx.test(text) || rx.test(cleaned));
}

function isCurrentUserBanned() {
  if (!currentProfile || currentProfile.is_admin) return false;
  const name = (currentProfile.real_name || "").toLowerCase();
  return Array.isArray(settings.banned_users) && settings.banned_users.includes(name);
}

let activeGifCategory = "trending";
let gifSearchQuery = "";
let liveGiphyResults = [];
let gifSearchDebounce = null;
const giphyCategoryCache = {};

// Live Giphy-Abfragen für alle Kategorien (immer aktuell, 0 Bytes Supabase-Egress!)
const GIPHY_CATEGORY_QUERIES = {
  trending: null, // nutzt direkt Giphy Trending Endpoint
  meta: "ishowspeed OR absolute cinema OR matpat OR let him cook",
  laugh: "ishowspeed trying not to laugh OR crying laughing meme",
  school: "cooked meme OR exhausted meme OR exam fail",
  shock: "thousand yard stare OR bombastic side eye OR bro what",
  aura: "absolute cinema OR let him cook OR sigma edit",
};

let replyTarget = null;
let pendingPhotoDataUrl = null;
let lastSentAt = 0;
let presenceChannel = null;
let dbChannel = null;
let typingTimeout = null;
let isCurrentlyTyping = false;

// ============================================================
// HILFSFUNKTIONEN
// ============================================================
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
}

function getInitials(name) {
  return (name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function generateRandomName() {
  const adj = RANDOM_ADJECTIVES[Math.floor(Math.random() * RANDOM_ADJECTIVES.length)];
  const noun = RANDOM_NOUNS[Math.floor(Math.random() * RANDOM_NOUNS.length)];
  const num = Math.floor(Math.random() * 90 + 10);
  return `${adj} ${noun} ${num}`;
}

function usernameToInternalEmail(username) {
  const normalized = username
    .trim()
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "")
    .replace(/\.{2,}/g, ".");
  const safe = normalized || "user";
  return `${safe}@cipherchat.app`;
}

// Wandelt normale Giphy-Links (z.B. https://giphy.com/gifs/alarm-alerta-romuloroyo-5yP9nav89beODJHSS9) automatisch in echte GIF-URLs um
function normalizeMediaUrl(rawUrl) {
  const url = (rawUrl || "").trim();
  if (!url) return "";

  // Giphy Seiten-Links: giphy.com/gifs/...-<ID>, giphy.com/stickers/...-<ID>, giphy.com/embed/<ID>
  const giphyEmbed = url.match(/giphy\.com\/embed\/([a-zA-Z0-9]+)/i);
  if (giphyEmbed) return `https://media.giphy.com/media/${giphyEmbed[1]}/giphy.gif`;

  const giphyPage = url.match(/giphy\.com\/(?:gifs|stickers)\/(?:[^/?#]*-)?([a-zA-Z0-9]+)(?:[/?#]|$)/i);
  if (giphyPage) return `https://media.giphy.com/media/${giphyPage[1]}/giphy.gif`;

  const iGiphy = url.match(/i\.giphy\.com\/(?:media\/)?([a-zA-Z0-9]+)/i);
  if (iGiphy) return `https://media.giphy.com/media/${iGiphy[1]}/giphy.gif`;

  return url;
}

// Extrem Egress-sparende Foto-Komprimierung (4 MB iPad-Foto -> ~25-55 KB!)
function compressPhotoForChat(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Foto konnte nicht gelesen werden."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Ungültiges Bildformat."));
      img.onload = () => {
        const MAX_DIM = 640;
        let { width, height } = img;
        if (width > height && width > MAX_DIM) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else if (height >= width && height > MAX_DIM) {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // WebP bevorzugen (kleiner), sonst JPEG (iOS-kompatibel)
        let mime = "image/webp";
        let dataUrl = canvas.toDataURL(mime, 0.56);
        if (!dataUrl.startsWith("data:image/webp")) {
          mime = "image/jpeg";
          dataUrl = canvas.toDataURL(mime, 0.58);
        }

        // Falls immer noch > 65 KB, Qualität weiter senken für minimalen Egress
        let q = 0.45;
        while (dataUrl.length > 88000 && q >= 0.25) {
          dataUrl = canvas.toDataURL(mime, q);
          q -= 0.1;
        }

        const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
        resolve({ dataUrl, kb });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function pickRandomColor(excludeColor = "") {
  const pool = AVATAR_COLORS.filter((c) => c.toLowerCase() !== (excludeColor || "").toLowerCase());
  return pool[Math.floor(Math.random() * pool.length)] || "#6366f1";
}

function renderAvatarHtml(name, color, avatarUrl, sizeClass = "w-7 h-7 text-[11px]") {
  if (avatarUrl) {
    return `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" class="${sizeClass} rounded-full object-cover shrink-0 border-2" style="border-color:${escapeHtml(color || "#6366f1")}" loading="lazy" />`;
  }
  return `<span class="${sizeClass} rounded-full flex items-center justify-center font-bold text-white shrink-0" style="background:${escapeHtml(color || "#6366f1")}">${escapeHtml(getInitials(name))}</span>`;
}

// Winziges Profilfoto (128x128px Quadrat, ~4-10 KB für minimalen Egress!)
function compressAvatarForProfile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Profilfoto konnte nicht gelesen werden."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Ungültiges Bildformat."));
      img.onload = () => {
        const SIZE = 128;
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;

        const canvas = document.createElement("canvas");
        canvas.width = SIZE;
        canvas.height = SIZE;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE);

        let mime = "image/webp";
        let dataUrl = canvas.toDataURL(mime, 0.65);
        if (!dataUrl.startsWith("data:image/webp")) {
          mime = "image/jpeg";
          dataUrl = canvas.toDataURL(mime, 0.65);
        }
        const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
        resolve({ dataUrl, kb });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function playNotificationSound() {
  if (!soundEnabled || panicActive) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch (_) {}
}

// ============================================================
// MEME-SOUNDBOARD (#7 — 0 KB EGRESS VIA WEB AUDIO API)
// ============================================================
const SOUNDBOARD_SOUNDS = {
  vine_boom: { label: "💥 Vine Boom" },
  bruh: { label: "🗿 Bruh" },
  airhorn: { label: "📯 Airhorn" },
  rizz: { label: "😏 Rizz" },
  sad_trombone: { label: "🎺 Sad Trombone" },
  oof: { label: "💀 Oof" },
  applause: { label: "👏 Fanfare" },
  suspense: { label: "😱 Dun-Dun-Dun" },
};

window.playMemeSound = function (soundId, forcePlay = false) {
  if (panicActive || (!forcePlay && !soundEnabled)) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const tone = (type, freqStart, freqEnd, start, dur, vol = 0.2) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now + start);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + start + dur);
      }
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.linearRampToValueAtTime(vol, now + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (soundId === "vine_boom") {
      tone("sine", 140, 32, 0, 0.75, 0.45);
      tone("triangle", 85, 28, 0, 0.55, 0.3);
    } else if (soundId === "bruh") {
      tone("sawtooth", 145, 92, 0, 0.42, 0.16);
      tone("triangle", 110, 74, 0.02, 0.4, 0.18);
    } else if (soundId === "airhorn") {
      [0, 0.14, 0.28].forEach((t, i) => {
        const d = i === 2 ? 0.45 : 0.11;
        tone("sawtooth", 440, 445, t, d, 0.14);
        tone("sawtooth", 554, 560, t, d, 0.12);
        tone("sawtooth", 659, 665, t, d, 0.1);
      });
    } else if (soundId === "rizz") {
      [261.6, 329.6, 392, 493.9, 587.3].forEach((f, idx) => {
        tone("sine", f, f * 1.01, idx * 0.06, 0.55, 0.13);
      });
    } else if (soundId === "sad_trombone") {
      tone("sawtooth", 311.1, 305, 0, 0.26, 0.13);
      tone("sawtooth", 293.7, 288, 0.28, 0.26, 0.13);
      tone("sawtooth", 277.2, 272, 0.56, 0.26, 0.13);
      tone("sawtooth", 261.6, 238, 0.84, 0.58, 0.14);
    } else if (soundId === "oof") {
      tone("square", 290, 120, 0, 0.18, 0.15);
      tone("triangle", 180, 75, 0.04, 0.22, 0.2);
    } else if (soundId === "applause") {
      [523.3, 659.3, 784, 1046.5].forEach((f, idx) => {
        tone("triangle", f, f, idx * 0.09, idx === 3 ? 0.45 : 0.12, 0.16);
      });
    } else if (soundId === "suspense") {
      tone("sawtooth", 196, 196, 0, 0.22, 0.18);
      tone("sawtooth", 185, 185, 0.26, 0.22, 0.18);
      tone("sawtooth", 155.6, 146, 0.52, 0.65, 0.22);
    }
  } catch (_) {}
};

// ============================================================
// THEME, SOUND & PANIK-MODUS
// ============================================================
function applyTheme(theme) {
  document.documentElement.classList.remove("theme-dark", "theme-matrix", "theme-neon");
  document.documentElement.classList.add(theme);
  localStorage.setItem("chat_theme", theme);
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.classList.toggle("active-theme", btn.dataset.theme === theme);
  });
}

function togglePanicMode(forceState = null) {
  panicActive = forceState !== null ? forceState : !panicActive;
  const overlay = document.getElementById("panic-overlay");
  overlay.classList.toggle("hidden", !panicActive);
  document.title = panicActive ? "Quadratische Gleichung – Wikipedia" : "Cipher – Klassen-Chat";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") togglePanicMode();
});

// ============================================================
// PAUSEN-COUNTDOWN & 09B STUNDENPLAN
// ============================================================
function parseTimeToday(now, hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(now);
  d.setHours(h, m, 0, 0);
  return d;
}

function formatDiff(diffMs) {
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return hrs > 0
    ? `${hrs}h ${String(mins).padStart(2, "0")}m`
    : `${mins}m ${String(secs).padStart(2, "0")}s`;
}

let liveUntisTimetable = null;
let liveUntisSyncedAt = null;

function getActiveTimetable() {
  return liveUntisTimetable || TIMETABLE_09B;
}

function updateBreakCountdown() {
  const el = document.getElementById("break-countdown");
  const curEl = document.getElementById("current-lesson-label");
  if (!el) return;

  const now = new Date();
  const day = now.getDay();
  const todayPlan = getActiveTimetable()[day];

  if (!todayPlan || !todayPlan.blocks || todayPlan.blocks.length === 0) {
    if (curEl) curEl.textContent = "Kein Unterricht heute";
    el.textContent = "🎉 Wochenende!";
    return;
  }

  const blocks = todayPlan.blocks;
  const firstStart = parseTimeToday(now, blocks[0].start);
  const lastEnd = parseTimeToday(now, blocks[blocks.length - 1].end);

  if (now < firstStart) {
    if (curEl) curEl.textContent = `Gleich: ${blocks[0].subject} (${blocks[0].room || ""})`;
    el.textContent = `⏱️ Start in ${formatDiff(firstStart - now)}`;
    return;
  }

  if (now >= lastEnd) {
    if (curEl) curEl.textContent = `${todayPlan.dayName} geschafft!`;
    el.textContent = "🏠 Schulschluss!";
    return;
  }

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const start = parseTimeToday(now, b.start);
    const end = parseTimeToday(now, b.end);
    if (now >= start && now < end) {
      const next = blocks[i + 1];
      if (b.type === "break") {
        if (curEl) curEl.textContent = `☕ Jetzt: ${b.subject}`;
        el.textContent = next
          ? `⏱️ ${next.subject} in ${formatDiff(end - now)}`
          : `⏱️ Ende in ${formatDiff(end - now)}`;
      } else {
        const tag = b.code === "cancelled" ? "❌ ENTFALL: " : b.code === "irregular" ? "⚠️ " : "📖 ";
        if (curEl) curEl.textContent = `${tag}${b.subject} (${b.room || b.teacher || ""})`;
        const nextLabel = next ? next.subject : "Schulschluss 🎉";
        el.textContent = `⏱️ ${nextLabel} in ${formatDiff(end - now)}`;
      }
      return;
    }
  }
}

function renderTimetableModal() {
  const grid = document.getElementById("timetable-grid");
  const statusEl = document.getElementById("untis-sync-status");
  if (!grid) return;

  if (statusEl) {
    statusEl.textContent = liveUntisSyncedAt
      ? `🟢 Live von WebUntis synchronisiert: ${new Date(liveUntisSyncedAt).toLocaleString("de-DE")}`
      : "Pausen: 09:35–09:55 • 11:30–11:50 • Mittag (Mo/Mi/Do): 12:35–13:40";
  }

  const plan = getActiveTimetable();
  const today = new Date().getDay();

  grid.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-5 gap-3">
      ${[1, 2, 3, 4, 5]
        .map((dayNum) => {
          const d = plan[dayNum] || { dayName: "", blocks: [] };
          const isToday = dayNum === today;
          const endTime = d.blocks.length ? d.blocks[d.blocks.length - 1].end : "--:--";
          return `
            <div class="surface-elevated rounded-2xl p-3 border ${isToday ? "border-indigo-400 ring-1 ring-indigo-400/40" : "border-theme"} space-y-2">
              <div class="flex items-center justify-between pb-1.5 border-b border-theme">
                <span class="font-extrabold text-sm ${isToday ? "text-accent" : ""}">${d.dayName}${isToday ? " (Heute)" : ""}</span>
                <span class="text-[10px] text-muted font-mono">bis ${endTime}</span>
              </div>
              <div class="space-y-1.5">
                ${d.blocks
                  .map((b) => {
                    if (b.type === "break") {
                      return `<div class="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-400 font-semibold flex justify-between">
                        <span>☕ ${escapeHtml(b.subject)}</span>
                        <span class="font-mono">${b.start}–${b.end}</span>
                      </div>`;
                    }
                    const isCancelled = b.code === "cancelled";
                    const isIrregular = b.code === "irregular";
                    const extraCls = isCancelled
                      ? "border-red-500/50 bg-red-500/15 opacity-75"
                      : isIrregular
                      ? "border-amber-500/60 bg-amber-500/15"
                      : "surface-card border-theme";
                    return `<div class="border rounded-xl px-2.5 py-2 text-xs ${extraCls}">
                      <div class="flex justify-between items-center gap-1">
                        <span class="font-extrabold truncate ${isCancelled ? "line-through text-red-300" : isIrregular ? "text-amber-300" : ""}">${escapeHtml(b.subject)}</span>
                        <span class="text-[10px] font-mono text-muted shrink-0">${b.start}–${b.end}</span>
                      </div>
                      <div class="text-[11px] text-muted truncate mt-0.5">${escapeHtml(b.teacher || "")}${b.room ? ` • ${escapeHtml(b.room)}` : ""}</div>
                      ${isCancelled ? `<div class="text-[10px] text-red-400 font-bold mt-0.5">❌ Entfall</div>` : ""}
                      ${b.info ? `<div class="text-[10px] text-amber-300 mt-0.5">${escapeHtml(b.info)}</div>` : ""}
                    </div>`;
                  })
                  .join("")}
              </div>
            </div>`;
        })
        .join("")}
    </div>`;
}

// ============================================================
// AUTHENTIFIZIERUNG (NUR BENUTZERNAME, KEINE E-MAIL)
// ============================================================
function showAuthError(msg) {
  const errBox = document.getElementById("auth-error");
  errBox.textContent = msg;
  errBox.classList.remove("hidden");
}

function setupAuthUI() {
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const regFields = document.getElementById("register-fields");
  const submitBtn = document.getElementById("auth-submit");
  const errBox = document.getElementById("auth-error");
  const okBox = document.getElementById("auth-success");
  const usernameInput = document.getElementById("auth-username");

  document.getElementById("btn-auth-random-name").addEventListener("click", () => {
    usernameInput.value = generateRandomName();
    usernameInput.focus();
  });

  function switchMode(mode) {
    authMode = mode;
    errBox.classList.add("hidden");
    okBox.classList.add("hidden");
    if (mode === "login") {
      tabLogin.classList.add("btn-accent");
      tabLogin.classList.remove("text-muted");
      tabRegister.classList.remove("btn-accent");
      tabRegister.classList.add("text-muted");
      regFields.classList.add("hidden");
      submitBtn.textContent = "Einloggen";
    } else {
      tabRegister.classList.add("btn-accent");
      tabRegister.classList.remove("text-muted");
      tabLogin.classList.remove("btn-accent");
      tabLogin.classList.add("text-muted");
      regFields.classList.remove("hidden");
      submitBtn.textContent = "Account erstellen";
    }
  }

  tabLogin.addEventListener("click", () => switchMode("login"));
  tabRegister.addEventListener("click", () => switchMode("register"));

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    errBox.classList.add("hidden");
    okBox.classList.add("hidden");

    const username = usernameInput.value.trim();
    const password = document.getElementById("auth-password").value;

    if (username.length < 2) {
      showAuthError("Bitte gib einen Benutzernamen mit mindestens 2 Zeichen ein.");
      return;
    }

    const internalEmail = usernameToInternalEmail(username);
    const prevBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Bitte warten...";

    try {
      if (authMode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email: internalEmail, password });
        if (error) {
          if (error.message?.toLowerCase().includes("email not confirmed")) {
            throw new Error("In Supabase ist noch 'Confirm email' aktiv. Bitte unter Authentication → Providers → Email ausschalten!");
          }
          throw new Error("Benutzername oder Passwort falsch.");
        }
      } else {
        const classPw = document.getElementById("auth-class-pw").value.trim();
        if (!classPw) throw new Error("Bitte gib das geheime Klassen-Passwort ein (Standard: KLASSE2026).");

        const { data: pwOk, error: pwErr } = await sb.rpc("check_class_password", {
          input_pw: classPw,
        });
        if (pwErr) {
          if (pwErr.code === "PGRST202" || pwErr.message?.includes("check_class_password")) {
            throw new Error("Das SQL-Script (supabase_setup.sql) wurde in deinem Supabase SQL-Editor noch nicht ausgeführt!");
          }
          throw pwErr;
        }
        if (!pwOk) throw new Error("Falsches Klassen-Passwort! Standard-Passwort ist KLASSE2026.");

        const { data, error } = await sb.auth.signUp({
          email: internalEmail,
          password,
          options: { data: { real_name: username } },
        });
        if (error) {
          if (error.message?.toLowerCase().includes("already registered")) {
            throw new Error("Dieser Benutzername ist schon vergeben. Wähle einen anderen oder logge dich ein.");
          }
          throw error;
        }
        if (!data.session) {
          throw new Error("Account angelegt, aber in Supabase ist 'Confirm email' noch AN! Schalte in Supabase unter Authentication → Providers → Email 'Confirm email' AUS und versuche es erneut.");
        }
      }
    } catch (err) {
      showAuthError(err.message || "Fehler bei der Anmeldung.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = prevBtnText;
    }
  });
}

// ============================================================
// DATEN LADEN (SCHLANKE SPALTEN + LAZY LOADING FÜR MINIMALEN EGRESS)
// ============================================================
async function loadProfile() {
  let { data, error } = await sb
    .from("profiles")
    .select("id,real_name,anon_name,avatar_color,avatar_url,is_anonymous,is_admin,timeout_until,is_banned")
    .eq("id", currentUser.id)
    .single();
  if (error && (error.message?.includes("avatar_url") || error.message?.includes("timeout_until") || error.message?.includes("is_banned"))) {
    const fallback = await sb
      .from("profiles")
      .select("id,real_name,anon_name,avatar_color,is_anonymous,is_admin")
      .eq("id", currentUser.id)
      .single();
    data = fallback.data;
    error = fallback.error;
  }
  if (error) throw error;
  currentProfile = data;
  renderIdentityButton();
  document.getElementById("tab-btn-admin").classList.toggle("hidden", !currentProfile.is_admin);
}

function getTimeoutRemainingMin() {
  if (!currentProfile?.timeout_until) return 0;
  const diff = new Date(currentProfile.timeout_until).getTime() - Date.now();
  return diff > 0 ? Math.ceil(diff / 60000) : 0;
}

function isCurrentUserMuted() {
  if (!currentProfile || currentProfile.is_admin) return false;
  return Boolean(currentProfile.is_banned) || getTimeoutRemainingMin() > 0;
}

function getCurrentDisplayName() {
  if (!currentProfile) return "Anonym";
  return currentProfile.is_anonymous ? currentProfile.anon_name : currentProfile.real_name;
}

function renderIdentityButton() {
  if (!currentProfile) return;
  const dot = document.getElementById("anon-status-dot");
  const label = document.getElementById("current-identity-label");
  const sub = document.getElementById("identity-mode-sub");
  const colorInput = document.getElementById("profile-color-input");
  const displayName = getCurrentDisplayName();

  dot.style.backgroundColor = currentProfile.avatar_color;
  if (currentProfile.avatar_url) {
    dot.innerHTML = `<img src="${escapeHtml(currentProfile.avatar_url)}" alt="" class="w-full h-full object-cover" />`;
    dot.style.border = `2px solid ${currentProfile.avatar_color}`;
  } else {
    dot.textContent = getInitials(displayName);
    dot.style.border = "none";
  }

  label.textContent = displayName;
  if (sub) {
    sub.textContent = currentProfile.is_anonymous ? "🎭 Anonym-Modus (tippen)" : "👤 Account-Name (tippen)";
  }
  if (colorInput && /^#[0-9a-f]{6}$/i.test(currentProfile.avatar_color || "")) {
    colorInput.value = currentProfile.avatar_color;
  }
}

async function loadSettings() {
  const { data } = await sb.from("app_settings").select("key,value");
  if (!data) return;
  for (const row of data) {
    applySettingRow(row);
  }
  renderSettingsUI();
}

function applySettingRow(row) {
  if (!row) return;
  if (row.key === "homework_ticker") settings.homework_ticker = row.value;
  if (row.key === "chat_frozen") settings.chat_frozen = row.value === "true";
  if (row.key === "slow_mode_seconds") settings.slow_mode_seconds = parseInt(row.value, 10) || 0;
  if (row.key === "giphy_api_key") settings.giphy_api_key = row.value || "";
  if (row.key === "admin_announcement") settings.admin_announcement = row.value || "";
  if (row.key === "photos_disabled") settings.photos_disabled = row.value === "true";
  if (row.key === "gifs_disabled") settings.gifs_disabled = row.value === "true";
  if (row.key === "pinned_message") {
    try {
      settings.pinned_message = row.value ? JSON.parse(row.value) : null;
    } catch (_) {
      settings.pinned_message = null;
    }
  }
  if (row.key === "untis_timetable_cache") {
    try {
      const parsed = JSON.parse(row.value);
      if (parsed && parsed.timetable) {
        liveUntisTimetable = parsed.timetable;
        liveUntisSyncedAt = parsed.syncedAt || null;
        updateBreakCountdown();
        renderTimetableModal();
      }
    } catch (_) {}
  }
}

function renderSettingsUI() {
  document.getElementById("homework-text").textContent = settings.homework_ticker || "Keine Hausaufgaben eingetragen.";

  // Angepinnte Nachricht (#8)
  const pinBar = document.getElementById("pinned-message-bar");
  const pinJump = document.getElementById("btn-jump-pinned");
  const pinUnpin = document.getElementById("btn-unpin-message");
  if (pinBar && pinJump) {
    if (settings.pinned_message && settings.pinned_message.text) {
      pinJump.textContent = `${settings.pinned_message.sender || ""}: ${settings.pinned_message.text}`;
      pinBar.classList.remove("hidden");
      if (pinUnpin) pinUnpin.classList.toggle("hidden", !currentProfile?.is_admin);
    } else {
      pinBar.classList.add("hidden");
    }
  }

  // Globale Admin-Durchsage
  const annBanner = document.getElementById("admin-announcement-banner");
  if (annBanner) {
    if (settings.admin_announcement) {
      annBanner.textContent = `📢 ${settings.admin_announcement}`;
      annBanner.classList.remove("hidden");
    } else {
      annBanner.classList.add("hidden");
    }
  }
  const annInput = document.getElementById("admin-announcement-input");
  if (annInput && document.activeElement !== annInput) {
    annInput.value = settings.admin_announcement || "";
  }

  // Freeze / Fotos / GIFs Admin-Buttons dynamisch aktualisieren
  const freezeBtn = document.getElementById("admin-toggle-freeze");
  if (freezeBtn) {
    freezeBtn.textContent = settings.chat_frozen ? "🔓 Chat entsperren (GESPERRT)" : "🔒 Ganzen Chat sperren";
    freezeBtn.classList.toggle("bg-emerald-600", settings.chat_frozen);
    freezeBtn.classList.toggle("bg-amber-600", !settings.chat_frozen);
  }

  const photosBtn = document.getElementById("admin-toggle-photos");
  if (photosBtn) {
    photosBtn.textContent = settings.photos_disabled ? "📷 Fotos: AUS (gesperrt)" : "📷 Fotos: AN";
    photosBtn.classList.toggle("bg-red-600", settings.photos_disabled);
    photosBtn.classList.toggle("bg-purple-600", !settings.photos_disabled);
  }

  const gifsBtn = document.getElementById("admin-toggle-gifs");
  if (gifsBtn) {
    gifsBtn.textContent = settings.gifs_disabled ? "🎞️ GIFs: AUS (gesperrt)" : "🎞️ GIFs: AN";
    gifsBtn.classList.toggle("bg-red-600", settings.gifs_disabled);
    gifsBtn.classList.toggle("bg-indigo-600", !settings.gifs_disabled);
  }

  // Fotos/GIFs für Nicht-Admins sperren wenn deaktiviert
  const isAdmin = Boolean(currentProfile?.is_admin);
  const blockPhotos = settings.photos_disabled && !isAdmin;
  const blockGifs = settings.gifs_disabled && !isAdmin;

  ["btn-upload-photo", "btn-dm-photo", "btn-post-photo", "btn-upload-avatar"].forEach((id) => {
    const b = document.getElementById(id);
    if (b) {
      b.disabled = blockPhotos;
      b.classList.toggle("opacity-40", blockPhotos);
    }
  });
  const openGifBtn = document.getElementById("btn-open-stickers");
  if (openGifBtn) {
    openGifBtn.disabled = blockGifs;
    openGifBtn.classList.toggle("opacity-40", blockGifs);
  }
  if (blockGifs) document.getElementById("sticker-picker")?.classList.add("hidden");

  const banner = document.getElementById("chat-status-banner");
  const parts = [];
  const timeoutMin = getTimeoutRemainingMin();
  if (currentProfile?.is_banned) parts.push("🚫 Dein Account wurde vom Admin gesperrt.");
  else if (timeoutMin > 0) parts.push(`⏳ Du bist noch ${timeoutMin} Min. im Timeout und kannst aktuell nichts schreiben.`);
  if (settings.chat_frozen) parts.push("🔒 Der Chat ist aktuell vom Admin gesperrt.");
  if (settings.photos_disabled) parts.push("📷 Fotos sind aktuell deaktiviert.");
  if (settings.gifs_disabled) parts.push("🎞️ GIFs sind aktuell deaktiviert.");
  if (settings.slow_mode_seconds > 0) parts.push(`🐢 Slow-Mode aktiv: 1 Nachricht alle ${settings.slow_mode_seconds} Sekunden.`);

  if (parts.length > 0) {
    banner.textContent = parts.join(" | ");
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }

  const input = document.getElementById("chat-input");
  const sendBtn = document.getElementById("btn-send");
  const blocked = (settings.chat_frozen && !currentProfile?.is_admin) || isCurrentUserMuted();
  input.disabled = blocked;
  sendBtn.disabled = blocked;
  if (currentProfile?.is_banned) input.placeholder = "Account gesperrt...";
  else if (timeoutMin > 0) input.placeholder = `Im Timeout (noch ${timeoutMin} Min.)...`;
  else input.placeholder = blocked ? "Chat ist aktuell gesperrt..." : "Nachricht schreiben...";

  const slowSelect = document.getElementById("admin-slowmode-select");
  if (slowSelect) slowSelect.value = String(settings.slow_mode_seconds);

  const giphyInput = document.getElementById("admin-giphy-key");
  if (giphyInput && document.activeElement !== giphyInput) {
    giphyInput.value = settings.giphy_api_key || "";
  }
}

async function loadClassMembers() {
  const { data } = await sb.rpc("get_class_members");
  classMembers = data || [];
  const select = document.getElementById("whisper-select");
  const currentVal = select.value;
  select.innerHTML = `<option value="">An alle</option>`;
  classMembers
    .filter((m) => m.id !== currentUser.id)
    .forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.visible_name;
      select.appendChild(opt);
    });
  select.value = currentVal;
  renderDmMembers();
}

async function loadMessages() {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  let { data: msgData, error } = await sb
    .from("messages")
    .select("id,user_id,sender_name,sender_color,sender_avatar_url,content,media_url,is_icebreaker,reply_preview_name,reply_preview_text,whisper_to_id,whisper_to_name,created_at")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error && error.message?.includes("sender_avatar_url")) {
    const fb = await sb
      .from("messages")
      .select("id,user_id,sender_name,sender_color,content,media_url,is_icebreaker,reply_preview_name,reply_preview_text,whisper_to_id,whisper_to_name,created_at")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(50);
    msgData = fb.data;
  }

  messages = (msgData || []).reverse();

  if (messages.length > 0) {
    const ids = messages.map((m) => m.id);
    const { data: reactData } = await sb
      .from("message_reactions")
      .select("id,message_id,user_id,emoji")
      .in("message_id", ids);
    reactions = reactData || [];
  } else {
    reactions = [];
  }
  renderMessages(true);
}

async function ensureStickersLoaded() {
  if (loadedTabs.stickers) return;
  const { data } = await sb.from("stickers").select("id,title,url,category").order("created_at", { ascending: false });
  stickers = data || [];
  loadedTabs.stickers = true;
  renderStickers();
}

async function ensureIcebreakersLoaded() {
  if (loadedTabs.icebreakers) return;
  const { data } = await sb.from("icebreakers").select("id,question");
  icebreakers = data || [];
  loadedTabs.icebreakers = true;
}

async function ensureRankingsLoaded() {
  if (loadedTabs.rankings) return;
  const [rRes, vRes] = await Promise.all([
    sb.from("rankings").select("id,title,description,is_active,created_by").order("created_at", { ascending: false }),
    sb.from("ranking_votes").select("id,ranking_id,user_id,nominee_name"),
  ]);
  rankings = rRes.data || [];
  rankingVotes = vRes.data || [];
  loadedTabs.rankings = true;
  renderRankings();
  renderAdminRankings();
}

async function ensureQuotesLoaded() {
  if (loadedTabs.quotes) return;
  const { data: qData } = await sb
    .from("quotes")
    .select("id,user_id,submitted_by_name,quote_text,said_by,context,created_at")
    .order("created_at", { ascending: false })
    .limit(60);
  quotes = qData || [];

  if (quotes.length > 0) {
    const { data: vData } = await sb
      .from("quote_votes")
      .select("id,quote_id,user_id")
      .in("quote_id", quotes.map((q) => q.id));
    quoteVotes = vData || [];
  } else {
    quoteVotes = [];
  }
  loadedTabs.quotes = true;
  renderQuotes();
}

async function ensurePollsLoaded() {
  if (loadedTabs.polls) return;
  const [pRes, vRes] = await Promise.all([
    sb.from("polls").select("id,question,options,creator_display_name,created_at").order("created_at", { ascending: false }).limit(30),
    sb.from("poll_votes").select("id,poll_id,user_id,option_index"),
  ]);
  polls = pRes.data || [];
  pollVotes = vRes.data || [];
  loadedTabs.polls = true;
  renderPolls();
}

async function ensureConfessionsLoaded() {
  if (loadedTabs.confessions) return;
  const { data: cData } = await sb
    .from("confessions")
    .select("id,content,created_at")
    .order("created_at", { ascending: false })
    .limit(40);
  confessions = cData || [];

  if (confessions.length > 0) {
    const { data: rData } = await sb
      .from("confession_reactions")
      .select("id,confession_id,user_id,emoji")
      .in("confession_id", confessions.map((c) => c.id));
    confessionReactions = rData || [];
  } else {
    confessionReactions = [];
  }
  loadedTabs.confessions = true;
  renderConfessions();
}

// ============================================================
// RENDERING: CHAT
// ============================================================
function buildReactionsHtml(msgId) {
  const msgReactions = reactions.filter((r) => r.message_id === msgId);
  return CHAT_EMOJIS.map((emoji) => {
    const list = msgReactions.filter((r) => r.emoji === emoji);
    const mine = list.some((r) => r.user_id === currentUser.id);
    return `<button onclick="toggleMessageReaction('${msgId}', '${emoji}')" class="reaction-pill ${
      mine ? "reacted" : ""
    } text-xs px-2 py-1 rounded-full">
      ${emoji}${list.length > 0 ? ` <span class="font-bold">${list.length}</span>` : ""}
    </button>`;
  }).join("");
}

function scrollChatToBottom() {
  const container = document.getElementById("messages-container");
  if (!container) return;
  window.scrollTo(0, 0);
  container.scrollTop = container.scrollHeight;
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

function playMentionSound() {
  if (!soundEnabled || panicActive) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1175].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    });
  } catch (_) {}
}

function isMentioningMe(text) {
  if (!text || !currentProfile) return false;
  const lower = text.toLowerCase();
  const candidates = [
    getCurrentDisplayName(),
    currentProfile.real_name,
    currentProfile.anon_name,
    "alle",
  ]
    .filter(Boolean)
    .map((n) => `@${n.toLowerCase()}`);
  return candidates.some((tag) => lower.includes(tag));
}

function formatMessageWithMentions(text) {
  const escaped = escapeHtml(text);
  return escaped.replace(/(^|\s)(@[^\s.,!?;:]{2,28})/g, '$1<span class="px-1 py-0.5 rounded bg-indigo-500/30 text-indigo-200 font-bold">$2</span>');
}

window.mentionUser = function (name) {
  const input = document.getElementById("chat-input");
  if (!input) return;
  const prefix = input.value && !input.value.endsWith(" ") ? " " : "";
  input.value = `${input.value}${prefix}@${name} `;
  input.focus();
};

window.adminPinMessage = async function (msgId) {
  if (!currentProfile?.is_admin) return;
  const msg = messages.find((m) => m.id === msgId);
  if (!msg) return;
  const text = (msg.content || (msg.media_url ? "📷 Foto/GIF" : "")).slice(0, 180);
  const payload = { id: msg.id, sender: msg.sender_name || "Anonym", text };
  const { error } = await sb.from("app_settings").upsert({
    key: "pinned_message",
    value: JSON.stringify(payload),
    updated_at: new Date().toISOString(),
  });
  if (error) return alert("Fehler beim Anpinnen: " + error.message);
  settings.pinned_message = payload;
  renderSettingsUI();
};

window.adminUnpinMessage = async function () {
  if (!currentProfile?.is_admin) return;
  const { error } = await sb.from("app_settings").upsert({
    key: "pinned_message",
    value: "",
    updated_at: new Date().toISOString(),
  });
  if (error) return alert("Fehler: " + error.message);
  settings.pinned_message = null;
  renderSettingsUI();
};

function buildMessageNode(m) {
  const isOwn = m.user_id === currentUser.id;
  const isWhisper = Boolean(m.whisper_to_id);
  const mentionsMe = !isOwn && isMentioningMe(m.content);
  const soundMatch = typeof m.content === "string" ? m.content.match(/^\[SOUND:([a-z_]+)\]$/) : null;
  const soundEntry = soundMatch ? SOUNDBOARD_SOUNDS[soundMatch[1]] : null;

  const el = document.createElement("div");
  el.id = `msg-${m.id}`;
  el.dataset.created = m.created_at;
  el.dataset.search = `${m.sender_name || ""} ${soundEntry ? soundEntry.label : m.content || ""}`.toLowerCase();
  el.className = [
    "msg-card p-3.5 max-w-[85%] sm:max-w-xl",
    isOwn ? "ml-auto msg-own" : "mr-auto",
    isWhisper ? "msg-whisper" : "",
    m.is_icebreaker ? "msg-icebreaker" : "",
    mentionsMe ? "ring-1 ring-amber-400/75" : "",
  ].join(" ");

  const replyHtml = m.reply_preview_text
    ? `<div class="text-xs text-muted surface-elevated rounded-lg px-2.5 py-1.5 mb-2 border-l-2 border-indigo-400 truncate">
         ↩️ <strong>${escapeHtml(m.reply_preview_name || "")}:</strong> ${escapeHtml(m.reply_preview_text)}
       </div>`
    : "";

  const whisperBadge = isWhisper
    ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/30 text-purple-200 font-bold">🤫 Flüstern ${
        isOwn ? `an ${escapeHtml(m.whisper_to_name || "")}` : "an dich"
      }</span>`
    : "";

  const mentionBadge = mentionsMe
    ? `<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/25 text-amber-300 font-bold">🔔 @du</span>`
    : "";

  const mediaHtml = m.media_url
    ? `<img src="${escapeHtml(m.media_url)}" alt="Foto/Sticker" onclick="openPhotoLightbox(this.src)" class="mt-2 max-h-60 rounded-xl object-contain bg-black/20 cursor-pointer" loading="lazy" />`
    : "";

  const pinBtn = currentProfile?.is_admin && !isWhisper
    ? `<button onclick="adminPinMessage('${m.id}')" class="text-xs text-muted hover:text-amber-400 p-1" title="Oben anpinnen">📌</button>`
    : "";

  const deleteBtn = currentProfile?.is_admin || isOwn
    ? `<button onclick="deleteMessage('${m.id}')" class="text-xs text-muted hover:text-red-400 p-1" title="Löschen">🗑️</button>`
    : "";

  const contentHtml = soundEntry
    ? `<button type="button" onclick="playMemeSound('${soundMatch[1]}', true)" class="mt-1 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl surface-elevated border border-theme hover:border-indigo-400 text-xs font-extrabold active:scale-95 transition">
         <span>🔊 ${escapeHtml(soundEntry.label)}</span>
         <span class="px-1.5 py-0.5 rounded-md btn-accent text-[10px]">▶ Play</span>
       </button>`
    : m.content
      ? `<div class="text-[15px] leading-snug whitespace-pre-wrap break-words">${formatMessageWithMentions(m.content)}</div>`
      : "";

  el.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <div class="flex items-center gap-2 min-w-0">
        ${renderAvatarHtml(m.sender_name, m.sender_color, m.sender_avatar_url, "w-7 h-7 text-[11px]")}
        <button type="button" onclick="mentionUser('${escapeHtml(m.sender_name)}')" class="font-bold text-sm truncate hover:underline text-left" style="color:${escapeHtml(m.sender_color || "inherit")}" title="Tippen für @Mention">${escapeHtml(m.sender_name)}</button>
        ${whisperBadge}
        ${mentionBadge}
        <span class="text-[11px] text-muted shrink-0">${formatTime(m.created_at)}</span>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button onclick="startReply('${m.id}')" class="text-xs text-muted hover:text-white p-1" title="Antworten">↩️</button>
        ${pinBtn}
        ${deleteBtn}
      </div>
    </div>
    ${replyHtml}
    ${contentHtml}
    ${mediaHtml}
    <div id="reactions-${m.id}" class="flex items-center flex-wrap gap-1.5 mt-2.5">${buildReactionsHtml(m.id)}</div>
  `;
  return el;
}

function renderMessages(scrollToBottom = true) {
  const container = document.getElementById("messages-container");
  if (!container) return;
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const visibleMsgs = messages.filter((m) => new Date(m.created_at).getTime() >= cutoff);

  const frag = document.createDocumentFragment();
  const notice = document.createElement("div");
  notice.className = "text-center text-xs text-muted py-2";
  notice.textContent = "⏳ Selbstzerstörender Chat: Nachrichten verschwinden nach 24 Stunden.";
  frag.appendChild(notice);

  for (const m of visibleMsgs) {
    frag.appendChild(buildMessageNode(m));
  }

  container.replaceChildren(frag);
  if (scrollToBottom) scrollChatToBottom();
}

function appendMessageDom(m, forceScroll = false) {
  const container = document.getElementById("messages-container");
  if (!container || document.getElementById(`msg-${m.id}`)) return;

  const wasNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 220;
  const node = buildMessageNode(m);
  container.appendChild(node);

  // Älteste DOM-Knoten begrenzen für flüssige 60 FPS auf dem iPad
  const cards = container.querySelectorAll(".msg-card");
  if (cards.length > 100) cards[0].remove();

  if (forceScroll || wasNearBottom) {
    scrollChatToBottom();
    const img = node.querySelector("img[onclick]");
    if (img) img.addEventListener("load", () => scrollChatToBottom(), { once: true });
  }
}

function updateMessageReactionsDom(msgId) {
  const box = document.getElementById(`reactions-${msgId}`);
  if (box) box.innerHTML = buildReactionsHtml(msgId);
}

function removeMessageDom(msgId) {
  document.getElementById(`msg-${msgId}`)?.remove();
}

function pruneExpiredMessagesDom() {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  messages = messages.filter((m) => new Date(m.created_at).getTime() >= cutoff);
  document.querySelectorAll("#messages-container .msg-card").forEach((el) => {
    const ts = new Date(el.dataset.created || 0).getTime();
    if (ts && ts < cutoff) el.remove();
  });
}

window.openPhotoLightbox = function (src) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("photo-lightbox").classList.remove("hidden");
};

function mapGiphyItems(list) {
  return (list || [])
    .map((g) => ({
      title: (g.title || "GIF").replace(/\s+GIF.*$/i, "").trim() || "GIF",
      preview: g.images?.fixed_width_small?.url || g.images?.fixed_width?.url,
      sendUrl: g.images?.downsized_medium?.url || g.images?.original?.url,
    }))
    .filter((x) => x.preview && x.sendUrl && !containsNsfw(x.title));
}

async function loadGiphyCategory(cat) {
  if (cat === "class" || !settings.giphy_api_key) return;
  if (giphyCategoryCache[cat]) {
    renderStickers();
    return;
  }
  const statusEl = document.getElementById("gif-search-status");
  if (statusEl) {
    statusEl.textContent = "⏳ Lade frische GIFs von Giphy...";
    statusEl.classList.remove("hidden");
  }
  try {
    const q = GIPHY_CATEGORY_QUERIES[cat];
    const endpoint = q
      ? `https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(settings.giphy_api_key)}&q=${encodeURIComponent(q)}&limit=24&rating=g`
      : `https://api.giphy.com/v1/gifs/trending?api_key=${encodeURIComponent(settings.giphy_api_key)}&limit=24&rating=g`;
    const res = await fetch(endpoint);
    const json = await res.json();
    giphyCategoryCache[cat] = mapGiphyItems(json.data);
  } catch (_) {
    giphyCategoryCache[cat] = [];
  }
  if (statusEl) statusEl.classList.add("hidden");
  renderStickers();
}

function renderStickers() {
  const grid = document.getElementById("sticker-grid");
  const adminList = document.getElementById("admin-sticker-list");
  const statusEl = document.getElementById("gif-search-status");

  let items = [];
  const q = gifSearchQuery.trim().toLowerCase();

  if (q && containsNsfw(q)) {
    if (statusEl) {
      statusEl.textContent = "🛡️ NSFW-Filter: Dieser Suchbegriff ist in Cipher blockiert.";
      statusEl.classList.remove("hidden");
    }
    grid.innerHTML = `<div class="col-span-full text-center text-xs text-red-400 font-bold py-6">🛡️ Jugendschutz-Filter: NSFW-GIFs sind nicht erlaubt.</div>`;
    return;
  }

  if (q) {
    const classMatches = stickers
      .filter((s) => (s.title || "").toLowerCase().includes(q) && !containsNsfw(s.title))
      .map((s) => ({ title: s.title, preview: s.url, sendUrl: s.url }));

    items = [...classMatches, ...liveGiphyResults];
    if (statusEl && liveGiphyResults.length > 0) {
      statusEl.textContent = `🔍 Live-Ergebnisse für „${gifSearchQuery}“ (${items.length} SFW-GIFs)`;
      statusEl.classList.remove("hidden");
    }
  } else {
    if (statusEl && giphyCategoryCache[activeGifCategory]) statusEl.classList.add("hidden");
    if (activeGifCategory === "class") {
      items = stickers
        .filter((s) => !containsNsfw(s.title) && !containsNsfw(s.url))
        .map((s) => ({ title: s.title, preview: s.url, sendUrl: s.url }));
    } else {
      items = giphyCategoryCache[activeGifCategory] || [];
    }
  }

  if (items.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center text-xs text-muted py-6">${
      q ? "⏳ Suche GIFs..." : "Lädt GIFs..."
    }</div>`;
  } else {
    grid.innerHTML = items
      .map(
        (item) => `
        <button type="button" onclick="sendSticker('${escapeHtml(item.sendUrl)}')" class="group relative overflow-hidden rounded-xl surface-elevated border border-theme h-24 active:scale-95 transition">
          <img src="${escapeHtml(item.preview)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-150" loading="lazy" />
          <span class="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[10px] font-bold px-1.5 py-0.5 truncate">${escapeHtml(item.title)}</span>
        </button>`
      )
      .join("");
  }

  if (adminList) {
    adminList.innerHTML = stickers
      .map(
        (s) => `
        <div class="surface-elevated border border-theme rounded-xl p-2 flex flex-col items-center gap-1">
          <img src="${escapeHtml(s.url)}" class="h-14 w-full object-contain rounded" loading="lazy" />
          <span class="text-[10px] truncate w-full text-center">${escapeHtml(s.title)}</span>
          <button onclick="adminDeleteSticker('${s.id}')" class="text-[10px] text-red-400 hover:underline">Löschen</button>
        </div>`
      )
      .join("");
  }
}

async function searchLiveGiphy(query) {
  if (!settings.giphy_api_key || !query.trim()) {
    liveGiphyResults = [];
    renderStickers();
    return;
  }
  if (containsNsfw(query)) {
    liveGiphyResults = [];
    renderStickers();
    return;
  }
  const statusEl = document.getElementById("gif-search-status");
  if (statusEl) {
    statusEl.textContent = `⏳ Suche „${query.trim()}“ live auf Giphy...`;
    statusEl.classList.remove("hidden");
  }
  try {
    const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(settings.giphy_api_key)}&q=${encodeURIComponent(query.trim())}&limit=24&rating=g`;
    const res = await fetch(endpoint);
    const json = await res.json();
    liveGiphyResults = mapGiphyItems(json.data);
  } catch (_) {
    liveGiphyResults = [];
  }
  renderStickers();
}

// ============================================================
// CHAT AKTIONEN
// ============================================================
window.startReply = function (msgId) {
  const m = messages.find((x) => x.id === msgId);
  if (!m) return;
  replyTarget = {
    id: m.id,
    sender_name: m.sender_name,
    text: m.content || "[GIF / Sticker]",
  };
  document.getElementById("compose-meta").classList.remove("hidden");
  document.getElementById("compose-meta-text").textContent = `↩️ Antwort an ${m.sender_name}: "${replyTarget.text.slice(0, 60)}"`;
  document.getElementById("chat-input").focus();
};

function clearReply() {
  replyTarget = null;
  pendingPhotoDataUrl = null;
  const photoInput = document.getElementById("photo-input");
  if (photoInput) photoInput.value = "";
  document.getElementById("compose-meta").classList.add("hidden");
}

async function sendChatMessage({ content = "", mediaUrl = null, isIcebreaker = false }) {
  if (isCurrentUserMuted()) {
    alert("Du bist aktuell im Timeout oder gesperrt.");
    return;
  }
  if (settings.chat_frozen && !currentProfile.is_admin) {
    alert("Der Chat ist aktuell gesperrt.");
    return;
  }
  if (mediaUrl && !mediaUrl.startsWith("data:") && containsNsfw(mediaUrl)) {
    alert("🛡️ Jugendschutz-Filter: NSFW-GIFs/-Sticker sind in Cipher blockiert.");
    return;
  }
  if (mediaUrl && mediaUrl.startsWith("data:") && settings.photos_disabled && !currentProfile.is_admin) {
    alert("📷 Foto-Uploads sind aktuell vom Admin deaktiviert.");
    return;
  }
  if (mediaUrl && !mediaUrl.startsWith("data:") && settings.gifs_disabled && !currentProfile.is_admin) {
    alert("🎞️ GIFs & Sticker sind aktuell vom Admin deaktiviert.");
    return;
  }

  if (settings.slow_mode_seconds > 0 && !currentProfile.is_admin) {
    const waitMs = settings.slow_mode_seconds * 1000 - (Date.now() - lastSentAt);
    if (waitMs > 0) {
      alert(`Slow-Mode aktiv! Bitte warte noch ${Math.ceil(waitMs / 1000)} Sekunden.`);
      return;
    }
  }

  const whisperSel = document.getElementById("whisper-select");
  const whisperToId = whisperSel.value || null;
  const whisperToName = whisperToId ? whisperSel.options[whisperSel.selectedIndex].textContent : null;

  const payload = {
    user_id: currentUser.id,
    sender_name: getCurrentDisplayName(),
    sender_color: currentProfile.avatar_color,
    sender_avatar_url: currentProfile.avatar_url || null,
    is_anonymous: currentProfile.is_anonymous,
    content,
    media_url: mediaUrl,
    is_icebreaker: isIcebreaker,
    reply_to_id: replyTarget ? replyTarget.id : null,
    reply_preview_name: replyTarget ? replyTarget.sender_name : null,
    reply_preview_text: replyTarget ? replyTarget.text.slice(0, 120) : null,
    whisper_to_id: whisperToId,
    whisper_to_name: whisperToName,
  };

  let { error } = await sb.from("messages").insert(payload);
  if (error && error.message?.includes("sender_avatar_url")) {
    delete payload.sender_avatar_url;
    const retry = await sb.from("messages").insert(payload);
    error = retry.error;
  }
  if (error) {
    alert("Nachricht konnte nicht gesendet werden: " + error.message);
    return;
  }

  lastSentAt = Date.now();
  clearReply();
  updateTypingPresence(false);
}

window.sendSticker = async function (url) {
  document.getElementById("sticker-picker").classList.add("hidden");
  await sendChatMessage({ content: "", mediaUrl: url });
};

window.toggleMessageReaction = async function (messageId, emoji) {
  const existing = reactions.find(
    (r) => r.message_id === messageId && r.user_id === currentUser.id && r.emoji === emoji
  );
  if (existing) {
    await sb.from("message_reactions").delete().eq("id", existing.id);
  } else {
    await sb.from("message_reactions").insert({ message_id: messageId, user_id: currentUser.id, emoji });
  }
};

window.deleteMessage = async function (messageId) {
  if (!confirm("Nachricht wirklich löschen?")) return;
  const { error } = await sb.from("messages").delete().eq("id", messageId);
  if (error) return alert("Fehler beim Löschen: " + error.message);
  messages = messages.filter((m) => m.id !== messageId);
  removeMessageDom(messageId);
};

// ============================================================
// DIRECT MESSAGES (DMs) - PRIVATER 1-ZU-1 CHAT
// ============================================================
function renderDmMembers() {
  const list = document.getElementById("dm-members-list");
  if (!list || !currentUser) return;
  const others = classMembers.filter((m) => m.id !== currentUser.id);
  if (others.length === 0) {
    list.innerHTML = `<div class="text-xs text-muted p-2">Noch keine anderen Mitglieder gefunden.</div>`;
    return;
  }

  list.innerHTML = others
    .map((m) => {
      const isActive = activeDmPartnerId === m.id;
      return `
        <button type="button" onclick="openDmConversation('${m.id}')" class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-left shrink-0 sm:w-full transition ${
          isActive ? "btn-accent shadow" : "surface-card border border-theme hover:opacity-90"
        }">
          ${renderAvatarHtml(m.visible_name, m.avatar_color, m.avatar_url, "w-7 h-7 text-[11px]")}
          <span class="text-xs font-bold truncate">${escapeHtml(m.visible_name)}</span>
        </button>`;
    })
    .join("");
}

window.openDmConversation = async function (partnerId) {
  activeDmPartnerId = partnerId;
  document.getElementById("dm-unread-badge")?.classList.add("hidden");
  renderDmMembers();

  const partner = classMembers.find((m) => m.id === partnerId);
  const header = document.getElementById("dm-chat-header");
  if (partner) {
    header.innerHTML = `
      ${renderAvatarHtml(partner.visible_name, partner.avatar_color, partner.avatar_url, "w-8 h-8 text-xs")}
      <div class="min-w-0">
        <div class="font-bold text-sm truncate">${escapeHtml(partner.visible_name)}</div>
        <div class="text-[11px] text-muted">💌 Privater DM-Chat</div>
      </div>`;
  }
  document.getElementById("dm-form").classList.remove("hidden");

  // Lazy-load pro Chat-Partner (minimaler Egress!)
  if (!dmMessagesByPartner[partnerId]) {
    const { data, error } = await sb
      .from("direct_messages")
      .select("id,sender_id,recipient_id,sender_name,sender_color,sender_avatar_url,content,media_url,created_at")
      .or(`and(sender_id.eq.${currentUser.id},recipient_id.eq.${partnerId}),and(sender_id.eq.${partnerId},recipient_id.eq.${currentUser.id})`)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      document.getElementById("dm-messages-container").innerHTML =
        `<div class="text-center text-xs text-red-400 py-8">Tabelle direct_messages fehlt noch – führe das kurze SQL-Update in Supabase aus!</div>`;
      return;
    }
    dmMessagesByPartner[partnerId] = (data || []).reverse();
  }
  renderDmMessages(true);
};

function renderDmMessages(scrollToBottom = false) {
  const container = document.getElementById("dm-messages-container");
  if (!activeDmPartnerId) return;
  const list = dmMessagesByPartner[activeDmPartnerId] || [];

  if (list.length === 0) {
    container.innerHTML = `<div class="text-center text-xs text-muted py-12">Noch keine Nachrichten. Schreib die erste DM! 👋</div>`;
    return;
  }

  container.innerHTML = list
    .map((m) => {
      const isOwn = m.sender_id === currentUser.id;
      const mediaHtml = m.media_url
        ? `<img src="${escapeHtml(m.media_url)}" alt="Foto" onclick="openPhotoLightbox(this.src)" class="mt-2 max-h-60 rounded-xl object-contain bg-black/20 cursor-pointer" loading="lazy" />`
        : "";
      const delBtn = isOwn || currentProfile?.is_admin
        ? `<button onclick="deleteDmMessage('${m.id}')" class="text-[11px] text-muted hover:text-red-400">🗑️</button>`
        : "";

      return `
        <div class="msg-card p-3 max-w-[85%] sm:max-w-lg ${isOwn ? "ml-auto msg-own" : "mr-auto"}">
          <div class="flex items-center justify-between gap-2 mb-1">
            <div class="flex items-center gap-2 min-w-0">
              ${renderAvatarHtml(m.sender_name, m.sender_color, m.sender_avatar_url, "w-6 h-6 text-[10px]")}
              <span class="font-bold text-xs truncate" style="color:${escapeHtml(m.sender_color || "inherit")}">${escapeHtml(m.sender_name)}</span>
              <span class="text-[10px] text-muted shrink-0">${formatTime(m.created_at)}</span>
            </div>
            ${delBtn}
          </div>
          ${m.content ? `<div class="text-[15px] leading-snug whitespace-pre-wrap break-words">${escapeHtml(m.content)}</div>` : ""}
          ${mediaHtml}
        </div>`;
    })
    .join("");

  if (scrollToBottom) container.scrollTop = container.scrollHeight;
}

window.deleteDmMessage = async function (dmId) {
  if (!confirm("DM wirklich löschen?")) return;
  await sb.from("direct_messages").delete().eq("id", dmId);
};

// ============================================================
// POSTS / BLOG TAB (FOTOS, KOMMENTARE & REAKTIONEN)
// ============================================================
async function ensurePostsLoaded() {
  if (loadedTabs.posts) return;
  const { data: postData, error } = await sb
    .from("posts")
    .select("id,user_id,author_name,author_color,author_avatar_url,title,content,image_url,created_at")
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    document.getElementById("posts-list").innerHTML =
      `<div class="text-xs text-red-400 p-4 surface-card rounded-2xl border border-theme">Tabelle posts fehlt noch – führe das kurze SQL-Update in Supabase aus!</div>`;
    return;
  }

  posts = postData || [];
  if (posts.length > 0) {
    const ids = posts.map((p) => p.id);
    const [cRes, rRes] = await Promise.all([
      sb.from("post_comments").select("id,post_id,user_id,author_name,author_color,author_avatar_url,content,created_at").in("post_id", ids).order("created_at", { ascending: true }),
      sb.from("post_reactions").select("id,post_id,user_id,emoji").in("post_id", ids),
    ]);
    postComments = cRes.data || [];
    postReactions = rRes.data || [];
  } else {
    postComments = [];
    postReactions = [];
  }
  loadedTabs.posts = true;
  renderPosts();
}

function renderPosts() {
  const list = document.getElementById("posts-list");
  if (!list) return;
  if (posts.length === 0) {
    list.innerHTML = `<div class="text-sm text-muted text-center py-8">Noch keine Blog-Posts vorhanden. Schreib den ersten Post! ✍️</div>`;
    return;
  }

  list.innerHTML = posts
    .map((p) => {
      const pReacts = postReactions.filter((r) => r.post_id === p.id);
      const pComments = postComments.filter((c) => c.post_id === p.id);
      const canDel = currentProfile?.is_admin || p.user_id === currentUser.id;

      const reactHtml = POST_EMOJIS.map((emoji) => {
        const subset = pReacts.filter((r) => r.emoji === emoji);
        const mine = subset.some((r) => r.user_id === currentUser.id);
        return `<button onclick="togglePostReaction('${p.id}', '${emoji}')" class="reaction-pill ${
          mine ? "reacted" : ""
        } text-xs px-2.5 py-1 rounded-full">
          ${emoji}${subset.length ? ` <span class="font-bold">${subset.length}</span>` : ""}
        </button>`;
      }).join("");

      const imgHtml = p.image_url
        ? `<img src="${escapeHtml(p.image_url)}" alt="Post Foto" onclick="openPhotoLightbox(this.src)" class="w-full max-h-96 object-contain rounded-xl bg-black/20 cursor-pointer" loading="lazy" />`
        : "";

      const commentsHtml = pComments
        .map((c) => {
          const cDel = currentProfile?.is_admin || c.user_id === currentUser.id
            ? `<button onclick="deletePostComment('${c.id}')" class="text-[10px] text-muted hover:text-red-400">🗑️</button>`
            : "";
          return `
            <div class="surface-elevated rounded-xl px-3 py-2 flex items-start gap-2 text-xs">
              ${renderAvatarHtml(c.author_name, c.author_color, c.author_avatar_url, "w-6 h-6 text-[10px]")}
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold truncate" style="color:${escapeHtml(c.author_color || "inherit")}">${escapeHtml(c.author_name)}</span>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="text-[10px] text-muted">${formatTime(c.created_at)}</span>
                    ${cDel}
                  </div>
                </div>
                <p class="mt-0.5 whitespace-pre-wrap break-words text-[13px]">${escapeHtml(c.content)}</p>
              </div>
            </div>`;
        })
        .join("");

      return `
        <article class="surface-card border border-theme rounded-2xl p-5 space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              ${renderAvatarHtml(p.author_name, p.author_color, p.author_avatar_url, "w-9 h-9 text-xs")}
              <div class="min-w-0">
                <div class="font-bold text-sm truncate" style="color:${escapeHtml(p.author_color || "inherit")}">${escapeHtml(p.author_name)}</div>
                <div class="text-[11px] text-muted">${new Date(p.created_at).toLocaleString("de-DE")}</div>
              </div>
            </div>
            ${canDel ? `<button onclick="deletePost('${p.id}')" class="text-xs text-red-400 hover:underline shrink-0">🗑️ Löschen</button>` : ""}
          </div>

          <div class="space-y-2">
            <h3 class="text-lg font-extrabold leading-snug">${escapeHtml(p.title)}</h3>
            ${p.content ? `<p class="text-[15px] leading-relaxed whitespace-pre-wrap break-words">${escapeHtml(p.content)}</p>` : ""}
            ${imgHtml}
          </div>

          <div class="flex items-center flex-wrap gap-1.5 pt-1">${reactHtml}</div>

          <!-- Kommentare -->
          <div class="border-t border-theme pt-3 space-y-2">
            <div class="text-xs font-bold text-muted">💬 Kommentare (${pComments.length})</div>
            <div class="space-y-1.5">${commentsHtml}</div>
            <div class="flex gap-2 pt-1">
              <input id="comment-input-${p.id}" type="text" maxlength="500" placeholder="Kommentar schreiben..." class="input-field flex-1 rounded-xl px-3.5 py-2 text-xs" />
              <button onclick="submitPostComment('${p.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold btn-accent shrink-0">Senden</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

window.togglePostReaction = async function (postId, emoji) {
  const existing = postReactions.find(
    (r) => r.post_id === postId && r.user_id === currentUser.id && r.emoji === emoji
  );
  if (existing) {
    await sb.from("post_reactions").delete().eq("id", existing.id);
  } else {
    await sb.from("post_reactions").insert({ post_id: postId, user_id: currentUser.id, emoji });
  }
};

window.submitPostComment = async function (postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  const content = input?.value.trim();
  if (!content) return;
  input.value = "";
  const { error } = await sb.from("post_comments").insert({
    post_id: postId,
    user_id: currentUser.id,
    author_name: getCurrentDisplayName(),
    author_color: currentProfile.avatar_color,
    author_avatar_url: currentProfile.avatar_url || null,
    content,
  });
  if (error) alert("Kommentar konnte nicht gesendet werden: " + error.message);
};

window.deletePost = async function (postId) {
  if (!confirm("Diesen Post wirklich löschen?")) return;
  await sb.from("posts").delete().eq("id", postId);
};

window.deletePostComment = async function (commentId) {
  await sb.from("post_comments").delete().eq("id", commentId);
};

// ============================================================
// ZITATE-WALL ("OUT OF CONTEXT 09B")
// ============================================================
function renderQuotes() {
  const list = document.getElementById("quotes-list");
  if (!list) return;
  if (quotes.length === 0) {
    list.innerHTML = `<div class="text-sm text-muted text-center py-8">Noch keine Zitate. Poste den ersten legendären Spruch aus der 09B! 🗣️</div>`;
    return;
  }

  const enriched = quotes
    .map((q) => {
      const votes = quoteVotes.filter((v) => v.quote_id === q.id);
      return {
        ...q,
        voteCount: votes.length,
        myVoted: votes.some((v) => v.user_id === currentUser.id),
      };
    })
    .sort((a, b) => b.voteCount - a.voteCount || new Date(b.created_at) - new Date(a.created_at));

  list.innerHTML = enriched
    .map((q, idx) => {
      const isTop = idx === 0 && q.voteCount > 0;
      const canDelete = currentProfile?.is_admin || q.user_id === currentUser.id;
      return `
        <div class="surface-card border ${isTop ? "border-amber-400/60 ring-1 ring-amber-400/30" : "border-theme"} rounded-2xl p-4 flex items-start gap-3.5">
          <button onclick="toggleQuoteVote('${q.id}')" class="shrink-0 flex flex-col items-center justify-center w-12 py-2 rounded-xl border transition active:scale-95 ${
            q.myVoted ? "btn-accent border-transparent" : "surface-elevated border-theme hover:border-indigo-400"
          }" title="Upvote">
            <span class="text-sm leading-none">▲</span>
            <span class="text-xs font-extrabold mt-0.5">${q.voteCount}</span>
          </button>
          <div class="flex-1 min-w-0 space-y-1.5">
            ${isTop ? `<span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">🏆 Zitat der Woche</span>` : ""}
            <p class="text-[15px] font-semibold leading-snug break-words">„${escapeHtml(q.quote_text)}“</p>
            <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted">
              <span class="font-bold text-indigo-300">— ${escapeHtml(q.said_by)}</span>
              ${q.context ? `<span class="px-2 py-0.5 rounded-md surface-elevated border border-theme text-[11px]">${escapeHtml(q.context)}</span>` : ""}
              <span class="text-[11px]">• von ${escapeHtml(q.submitted_by_name || "Anonym")} • ${formatTime(q.created_at)}</span>
            </div>
          </div>
          ${canDelete ? `<button onclick="deleteQuote('${q.id}')" class="text-xs px-2 py-1 rounded-lg surface-elevated border border-theme text-red-400 shrink-0" title="Löschen">🗑️</button>` : ""}
        </div>`;
    })
    .join("");
}

window.toggleQuoteVote = async function (quoteId) {
  const existing = quoteVotes.find((v) => v.quote_id === quoteId && v.user_id === currentUser.id);
  if (existing) {
    const { error } = await sb.from("quote_votes").delete().eq("id", existing.id);
    if (!error) {
      quoteVotes = quoteVotes.filter((v) => v.id !== existing.id);
      renderQuotes();
    }
  } else {
    const { data, error } = await sb
      .from("quote_votes")
      .insert({ quote_id: quoteId, user_id: currentUser.id })
      .select("id,quote_id,user_id")
      .single();
    if (!error && data && !quoteVotes.some((v) => v.id === data.id)) {
      quoteVotes.push(data);
      renderQuotes();
    }
  }
};

window.deleteQuote = async function (quoteId) {
  if (!confirm("Dieses Zitat wirklich löschen?")) return;
  const { error } = await sb.from("quotes").delete().eq("id", quoteId);
  if (error) return alert("Fehler beim Löschen: " + error.message);
  quotes = quotes.filter((q) => q.id !== quoteId);
  quoteVotes = quoteVotes.filter((v) => v.quote_id !== quoteId);
  renderQuotes();
};

// ============================================================
// ZEICHENBRETT / DOODLE CANVAS (IPAD FINGER & APPLE PENCIL)
// ============================================================
let doodleInitialized = false;
function initDoodleCanvas() {
  if (doodleInitialized) return;
  const modal = document.getElementById("doodle-modal");
  const canvas = document.getElementById("doodle-canvas");
  if (!modal || !canvas) return;
  doodleInitialized = true;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let hasDrawn = false;
  let strokeColor = "#ffffff";
  let darkBg = true;
  let lastX = 0;
  let lastY = 0;

  function fillCanvasBg() {
    ctx.save();
    ctx.fillStyle = darkBg ? "#111827" : "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    hasDrawn = false;
  }

  fillCanvasBg();

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    hasDrawn = true;
    const pt = getPoint(e);
    lastX = pt.x;
    lastY = pt.y;
    const baseSize = parseInt(document.getElementById("doodle-size")?.value || "5", 10);
    ctx.fillStyle = strokeColor;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, baseSize / 2, 0, Math.PI * 2);
    ctx.fill();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = getPoint(e);
    const baseSize = parseInt(document.getElementById("doodle-size")?.value || "5", 10);
    const pressure = e.pointerType === "pen" && e.pressure > 0 ? Math.max(0.4, e.pressure * 1.6) : 1;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = Math.max(1.5, baseSize * pressure);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastX = pt.x;
    lastY = pt.y;
  });

  const endDraw = () => {
    drawing = false;
  };
  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);

  document.querySelectorAll(".doodle-color").forEach((btn) => {
    btn.addEventListener("click", () => {
      strokeColor = btn.dataset.color || "#ffffff";
      document.querySelectorAll(".doodle-color").forEach((b) => b.classList.remove("ring-2", "ring-indigo-400", "scale-110"));
      btn.classList.add("ring-2", "ring-indigo-400", "scale-110");
    });
  });

  document.getElementById("btn-doodle-bg")?.addEventListener("click", () => {
    darkBg = !darkBg;
    if (!darkBg && strokeColor === "#ffffff") strokeColor = "#111827";
    if (darkBg && strokeColor === "#111827") strokeColor = "#ffffff";
    fillCanvasBg();
  });

  document.getElementById("btn-doodle-clear")?.addEventListener("click", fillCanvasBg);

  document.getElementById("btn-open-doodle")?.addEventListener("click", () => {
    if (isCurrentUserMuted()) return alert("Du bist aktuell im Timeout oder gesperrt.");
    if (settings.chat_frozen && !currentProfile.is_admin) return alert("Der Chat ist aktuell gesperrt.");
    if (settings.photos_disabled && !currentProfile.is_admin) return alert("📷 Bilder/Zeichnungen sind aktuell vom Admin deaktiviert.");
    modal.classList.remove("hidden");
  });

  document.getElementById("btn-close-doodle")?.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.getElementById("btn-send-doodle")?.addEventListener("click", async () => {
    if (!hasDrawn) return alert("Mal erst etwas aufs Zeichenbrett! ✏️");
    const btn = document.getElementById("btn-send-doodle");
    btn.disabled = true;
    btn.textContent = "⏳ Sende...";
    try {
      // Ultra-kompaktes WebP/JPEG (~10–25 KB) für minimalen Supabase Egress
      let dataUrl = canvas.toDataURL("image/webp", 0.55);
      if (!dataUrl.startsWith("data:image/webp") || dataUrl.length > 48000) {
        dataUrl = canvas.toDataURL("image/jpeg", 0.55);
      }
      await sendChatMessage({ content: "", mediaUrl: dataUrl });
      fillCanvasBg();
      modal.classList.add("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "🚀 In Chat senden";
    }
  });
}

// ============================================================
// MEME-GENERATOR & FOTO-FILTER (#4 — ULTRA-WENIG EGRESS)
// ============================================================
let memeInitialized = false;
function initMemeGenerator() {
  if (memeInitialized) return;
  const modal = document.getElementById("meme-modal");
  const canvas = document.getElementById("meme-canvas");
  const fileInput = document.getElementById("meme-file-input");
  const topInput = document.getElementById("meme-top-text");
  const bottomInput = document.getElementById("meme-bottom-text");
  const filterSelect = document.getElementById("meme-filter");
  if (!modal || !canvas || !fileInput) return;
  memeInitialized = true;

  const ctx = canvas.getContext("2d");
  let loadedImg = null;

  function drawPlaceholder() {
    canvas.width = 600;
    canvas.height = 360;
    ctx.fillStyle = "#18181b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#a1a1aa";
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("📷 Wähle oben ein Foto aus", canvas.width / 2, canvas.height / 2);
  }

  function wrapLines(text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawMemeText(text, isTop) {
    const clean = text.trim().toUpperCase();
    if (!clean) return;
    const fontSize = Math.max(24, Math.round(canvas.width / 12));
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = Math.max(4, Math.round(fontSize / 7));
    ctx.lineJoin = "round";

    const lines = wrapLines(clean, canvas.width - 36);
    const lineHeight = fontSize * 1.12;
    if (isTop) {
      ctx.textBaseline = "top";
      lines.forEach((line, i) => {
        const y = 14 + i * lineHeight;
        ctx.strokeText(line, canvas.width / 2, y);
        ctx.fillText(line, canvas.width / 2, y);
      });
    } else {
      ctx.textBaseline = "bottom";
      lines.reverse().forEach((line, i) => {
        const y = canvas.height - 14 - i * lineHeight;
        ctx.strokeText(line, canvas.width / 2, y);
        ctx.fillText(line, canvas.width / 2, y);
      });
    }
  }

  function renderMemePreview() {
    if (!loadedImg) return drawPlaceholder();
    const maxW = 600;
    const maxH = 520;
    let w = loadedImg.naturalWidth || loadedImg.width;
    let h = loadedImg.naturalHeight || loadedImg.height;
    const ratio = Math.min(maxW / w, maxH / h, 1);
    w = Math.round(w * ratio);
    h = Math.round(h * ratio);
    canvas.width = w;
    canvas.height = h;

    const filterMap = {
      none: "none",
      bw: "grayscale(100%) contrast(120%)",
      deepfry: "saturate(320%) contrast(210%) brightness(115%)",
      vintage: "sepia(75%) contrast(110%) brightness(95%)",
      invert: "invert(100%)",
    };
    ctx.save();
    ctx.filter = filterMap[filterSelect?.value || "none"] || "none";
    ctx.drawImage(loadedImg, 0, 0, w, h);
    ctx.restore();

    drawMemeText(topInput?.value || "", true);
    drawMemeText(bottomInput?.value || "", false);
  }

  drawPlaceholder();

  document.getElementById("btn-open-meme")?.addEventListener("click", () => {
    if (isCurrentUserMuted()) return alert("Du bist aktuell im Timeout oder gesperrt.");
    if (settings.chat_frozen && !currentProfile.is_admin) return alert("Der Chat ist aktuell gesperrt.");
    if (settings.photos_disabled && !currentProfile.is_admin) return alert("📷 Foto-/Meme-Uploads sind aktuell vom Admin deaktiviert.");
    modal.classList.remove("hidden");
  });

  document.getElementById("btn-close-meme")?.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.getElementById("btn-pick-meme-photo")?.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        loadedImg = img;
        renderMemePreview();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  topInput?.addEventListener("input", renderMemePreview);
  bottomInput?.addEventListener("input", renderMemePreview);
  filterSelect?.addEventListener("change", renderMemePreview);

  document.getElementById("btn-send-meme")?.addEventListener("click", async () => {
    if (!loadedImg) return alert("Bitte wähle zuerst ein Foto aus! 📷");
    const btn = document.getElementById("btn-send-meme");
    btn.disabled = true;
    btn.textContent = "⏳ Sende...";
    try {
      let dataUrl = canvas.toDataURL("image/webp", 0.65);
      if (!dataUrl.startsWith("data:image/webp") || dataUrl.length > 78000) {
        dataUrl = canvas.toDataURL("image/jpeg", 0.62);
      }
      await sendChatMessage({ content: "", mediaUrl: dataUrl });
      loadedImg = null;
      fileInput.value = "";
      if (topInput) topInput.value = "";
      if (bottomInput) bottomInput.value = "";
      if (filterSelect) filterSelect.value = "none";
      drawPlaceholder();
      modal.classList.add("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "🚀 Meme in Chat senden";
    }
  });
}

// ============================================================
// RANKINGS (MIT AUTOMATISCHER ÄHNLICHKEITS-ZUSAMMENFASSUNG), UMFRAGEN & BEICHTSTUHL
// ============================================================
function normalizeNomineeKey(raw) {
  return String(raw || "")
    .toLowerCase()
    .trim()
    .replace(/\bhr\.?\s+/g, "herr ")
    .replace(/\bfr\.?\s+/g, "frau ")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTeacherTitle(key) {
  return key.replace(/^(herr|frau)\s+/, "").trim();
}

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function areNomineesSimilar(keyA, keyB) {
  if (!keyA || !keyB) return false;
  if (keyA === keyB) return true;

  // "Herr Fuß" & "Fuß" zusammenfassen (wenn einer einen Titel hat und der andere nicht)
  const hasTitleA = /^(herr|frau)\s+/.test(keyA);
  const hasTitleB = /^(herr|frau)\s+/.test(keyB);
  const coreA = stripTeacherTitle(keyA);
  const coreB = stripTeacherTitle(keyB);

  // Unterschiedliche Titel ("Herr X" vs "Frau X") nicht vermischen
  if (hasTitleA && hasTitleB && keyA.split(" ")[0] !== keyB.split(" ")[0]) return false;

  const cmpA = hasTitleA !== hasTitleB ? coreA : keyA;
  const cmpB = hasTitleA !== hasTitleB ? coreB : keyB;
  if (!cmpA || !cmpB) return false;
  if (cmpA === cmpB && cmpA.length >= 3) return true;

  const checkFuzzy = (a, b) => {
    const maxLen = Math.max(a.length, b.length);
    const dist = levenshteinDistance(a, b);
    return (maxLen >= 4 && dist <= 1) || (maxLen >= 7 && dist <= 2);
  };

  return checkFuzzy(cmpA, cmpB) || checkFuzzy(keyA, keyB);
}

function groupRankingVotes(votes) {
  const clusters = [];
  votes.forEach((v) => {
    const raw = (v.nominee_name || "").trim();
    if (!raw) return;
    const key = normalizeNomineeKey(raw);
    let cluster = clusters.find((c) => areNomineesSimilar(c.key, key));
    if (!cluster) {
      cluster = { key, count: 0, variants: {} };
      clusters.push(cluster);
    }
    cluster.count += 1;
    cluster.variants[raw] = (cluster.variants[raw] || 0) + 1;
    // Bevorzuge den ausführlicheren Key (z. B. mit "herr ...") als Cluster-Referenz
    if (key.length > cluster.key.length) cluster.key = key;
  });

  return clusters
    .map((c) => {
      const bestLabel = Object.entries(c.variants).sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        const aHasUpper = /[A-ZÄÖÜ]/.test(a[0]) ? 1 : 0;
        const bHasUpper = /[A-ZÄÖÜ]/.test(b[0]) ? 1 : 0;
        if (bHasUpper !== aHasUpper) return bHasUpper - aHasUpper;
        return b[0].length - a[0].length;
      })[0][0];
      return {
        displayName: bestLabel,
        key: c.key,
        count: c.count,
        variantCount: Object.keys(c.variants).length,
      };
    })
    .sort((a, b) => b.count - a.count);
}

function renderRankings() {
  const list = document.getElementById("rankings-list");
  const activeRankings = rankings.filter((r) => r.is_active);
  if (activeRankings.length === 0) {
    list.innerHTML = `<div class="text-sm text-muted">Aktuell laufen keine Klassen-Rankings. Starte oben das erste! 🏆</div>`;
    return;
  }

  list.innerHTML = activeRankings
    .map((r) => {
      const votes = rankingVotes.filter((v) => v.ranking_id === r.id);
      const myVote = votes.find((v) => v.user_id === currentUser.id);
      const grouped = groupRankingVotes(votes);
      const total = votes.length;

      const barsHtml = grouped.length
        ? grouped
            .map((g, idx) => {
              const pct = Math.round((g.count / total) * 100);
              const medal = idx === 0 ? "🥇 " : idx === 1 ? "🥈 " : idx === 2 ? "🥉 " : "";
              const quickVoteBtn = !myVote
                ? `<button onclick="voteRanking('${r.id}', ${JSON.stringify(g.displayName).replace(/"/g, "&quot;")})" class="ml-1.5 px-2 py-0.5 rounded-md surface-elevated border border-theme hover:border-indigo-400 text-[11px] font-bold active:scale-95 transition" title="Direkt für ${escapeHtml(g.displayName)} stimmen">+1</button>`
                : "";
              return `
              <div class="space-y-1">
                <div class="flex justify-between items-center text-xs gap-2">
                  <span class="font-semibold truncate">${medal}${escapeHtml(g.displayName)}</span>
                  <div class="flex items-center shrink-0">
                    <span class="text-muted">${g.count} (${pct}%)</span>
                    ${quickVoteBtn}
                  </div>
                </div>
                <div class="w-full h-2.5 rounded-full surface-elevated overflow-hidden">
                  <div class="h-full btn-accent rounded-full" style="width:${pct}%"></div>
                </div>
              </div>`;
            })
            .join("")
        : `<p class="text-xs text-muted">Noch keine Stimmen abgegeben.</p>`;

      const voteForm = myVote
        ? `<div class="text-xs text-emerald-400 font-semibold pt-2">✅ Du hast abgestimmt für: ${escapeHtml(myVote.nominee_name)}</div>`
        : `<div class="flex gap-2 pt-2">
             <input id="rank-input-${r.id}" type="text" placeholder="Name (z. B. Lehrer oder Mitschüler) eingeben..." class="input-field flex-1 rounded-xl px-3.5 py-2 text-xs" />
             <button onclick="voteRanking('${r.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold btn-accent">Abstimmen</button>
           </div>`;

      const canDelete = currentProfile?.is_admin || r.created_by === currentUser.id;
      const controlsHtml = canDelete
        ? `<div class="flex items-center gap-1.5 shrink-0">
             ${currentProfile?.is_admin ? `<button onclick="adminEditRanking('${r.id}')" class="text-xs px-2 py-1 rounded-lg surface-elevated border border-theme" title="Bearbeiten">✏️</button>` : ""}
             <button onclick="adminDeleteRanking('${r.id}')" class="text-xs px-2 py-1 rounded-lg surface-elevated border border-theme text-red-400" title="Löschen">🗑️</button>
           </div>`
        : "";

      return `
        <div class="surface-card border border-theme rounded-2xl p-4 space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="font-bold text-base">${escapeHtml(r.title)}</h3>
              ${r.description ? `<p class="text-xs text-muted">${escapeHtml(r.description)}</p>` : ""}
            </div>
            ${controlsHtml}
          </div>
          <div class="space-y-2">${barsHtml}</div>
          ${voteForm}
        </div>`;
    })
    .join("");
}

window.voteRanking = async function (rankingId, presetName = null) {
  let nominee = presetName ? String(presetName).trim() : "";
  if (!nominee) {
    const input = document.getElementById(`rank-input-${rankingId}`);
    nominee = input ? input.value.trim() : "";
  }
  if (!nominee) return alert("Bitte gib einen Namen ein.");

  // Wenn ein ähnlicher Eintrag schon existiert (z. B. "herr fuss" vs "Herr Fuß"), automatisch den gleichen Namen verwenden!
  const existingVotes = rankingVotes.filter((v) => v.ranking_id === rankingId);
  const grouped = groupRankingVotes(existingVotes);
  const typedKey = normalizeNomineeKey(nominee);
  const match = grouped.find((g) => areNomineesSimilar(g.key, typedKey));
  const finalNominee = match ? match.displayName : nominee;

  const { error } = await sb.from("ranking_votes").insert({
    ranking_id: rankingId,
    user_id: currentUser.id,
    nominee_name: finalNominee,
  });
  if (error) alert("Du hast hier schon abgestimmt oder es gab einen Fehler.");
};

function renderPolls() {
  const list = document.getElementById("polls-list");
  if (polls.length === 0) {
    list.innerHTML = `<div class="text-sm text-muted">Noch keine Umfragen vorhanden. Starte die erste!</div>`;
    return;
  }

  list.innerHTML = polls
    .map((p) => {
      const votes = pollVotes.filter((v) => v.poll_id === p.id);
      const myVote = votes.find((v) => v.user_id === currentUser.id);
      const total = votes.length;

      const optionsHtml = (p.options || [])
        .map((opt, idx) => {
          const count = votes.filter((v) => v.option_index === idx).length;
          const pct = total ? Math.round((count / total) * 100) : 0;
          const isMine = myVote && myVote.option_index === idx;

          return `
            <button ${myVote ? "disabled" : ""} onclick="votePoll('${p.id}', ${idx})" class="w-full text-left p-2.5 rounded-lg surface-elevated border ${
              isMine ? "border-indigo-400" : "border-theme"
            } hover:opacity-90 transition">
              <div class="flex justify-between text-xs font-semibold mb-1">
                <span>${isMine ? "✅ " : ""}${escapeHtml(opt)}</span>
                <span class="text-muted">${count} (${pct}%)</span>
              </div>
              <div class="w-full h-2 rounded-full bg-black/25 overflow-hidden">
                <div class="h-full btn-accent" style="width:${pct}%"></div>
              </div>
            </button>`;
        })
        .join("");

      return `
        <div class="surface-card border border-theme rounded-xl p-4 space-y-3">
          <div>
            <h3 class="font-bold text-base">${escapeHtml(p.question)}</h3>
            <p class="text-[11px] text-muted">von ${escapeHtml(p.creator_display_name)} • ${total} Stimme(n)</p>
          </div>
          <div class="space-y-2">${optionsHtml}</div>
        </div>`;
    })
    .join("");
}

window.votePoll = async function (pollId, optionIndex) {
  const { error } = await sb.from("poll_votes").insert({
    poll_id: pollId,
    user_id: currentUser.id,
    option_index: optionIndex,
  });
  if (error) alert("Fehler beim Abstimmen.");
};

function renderConfessions() {
  const list = document.getElementById("confessions-list");
  if (confessions.length === 0) {
    list.innerHTML = `<div class="text-sm text-muted">Der Beichtstuhl ist noch leer.</div>`;
    return;
  }

  list.innerHTML = confessions
    .map((c) => {
      const cReacts = confessionReactions.filter((r) => r.confession_id === c.id);
      const reactHtml = CONFESSION_EMOJIS.map((emoji) => {
        const subset = cReacts.filter((r) => r.emoji === emoji);
        const mine = subset.some((r) => r.user_id === currentUser.id);
        return `<button onclick="toggleConfessionReaction('${c.id}', '${emoji}')" class="reaction-pill ${
          mine ? "reacted" : ""
        } text-xs px-2 py-0.5 rounded-full">
          ${emoji}${subset.length ? ` <span>${subset.length}</span>` : ""}
        </button>`;
      }).join("");

      const delBtn = currentProfile?.is_admin
        ? `<button onclick="adminDeleteConfession('${c.id}')" class="text-xs text-red-400">🗑️ Löschen</button>`
        : "";

      return `
        <div class="surface-card border border-theme rounded-xl p-4 space-y-2.5">
          <div class="flex justify-between items-center text-xs text-muted">
            <span>🎭 Anonyme Beichte • ${new Date(c.created_at).toLocaleString("de-DE")}</span>
            ${delBtn}
          </div>
          <p class="text-sm whitespace-pre-wrap break-words leading-relaxed">${escapeHtml(c.content)}</p>
          <div class="flex flex-wrap gap-1.5 pt-1">${reactHtml}</div>
        </div>`;
    })
    .join("");
}

window.toggleConfessionReaction = async function (confessionId, emoji) {
  const existing = confessionReactions.find(
    (r) => r.confession_id === confessionId && r.user_id === currentUser.id && r.emoji === emoji
  );
  if (existing) {
    await sb.from("confession_reactions").delete().eq("id", existing.id);
  } else {
    await sb.from("confession_reactions").insert({ confession_id: confessionId, user_id: currentUser.id, emoji });
  }
};

window.adminDeleteConfession = async function (id) {
  if (!confirm("Beichte wirklich löschen?")) return;
  await sb.from("confessions").delete().eq("id", id);
};

// ============================================================
// ADMIN-PANEL FUNKTIONEN
// ============================================================
let adminAuditMode = "chat";
let adminUsers = [];

async function loadAdminAudit() {
  if (!currentProfile?.is_admin) return;
  const tbody = document.getElementById("admin-audit-body");
  if (!tbody) return;

  if (adminAuditMode === "confessions") {
    const { data, error } = await sb.rpc("admin_get_confession_audit");
    if (error) {
      tbody.innerHTML = `<tr><td colspan="5" class="py-3 text-red-400">${escapeHtml(error.message)}</td></tr>`;
      return;
    }
    tbody.innerHTML = (data || [])
      .map(
        (row) => `
        <tr>
          <td class="py-2 pr-3 whitespace-nowrap text-muted">${new Date(row.created_at).toLocaleString("de-DE")}</td>
          <td class="py-2 pr-3">🤫 Beichtstuhl 🎭</td>
          <td class="py-2 pr-3 font-semibold text-amber-300">${escapeHtml(row.real_name)}</td>
          <td class="py-2 pr-3 max-w-xs truncate">${escapeHtml(row.content)}</td>
          <td class="py-2"><button onclick="adminDeleteConfession('${row.confession_id}')" class="text-red-400 hover:underline">Löschen</button></td>
        </tr>`
      )
      .join("");
    return;
  }

  const { data, error } = await sb.rpc("admin_get_message_audit");
  if (error) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-3 text-red-400">${escapeHtml(error.message)}</td></tr>`;
    return;
  }

  tbody.innerHTML = (data || [])
    .map(
      (row) => `
      <tr>
        <td class="py-2 pr-3 whitespace-nowrap text-muted">${new Date(row.created_at).toLocaleString("de-DE")}</td>
        <td class="py-2 pr-3">${escapeHtml(row.sender_name)} ${row.is_anonymous ? "🎭" : ""}</td>
        <td class="py-2 pr-3 font-semibold text-amber-300">${escapeHtml(row.real_name)}</td>
        <td class="py-2 pr-3 max-w-xs truncate">${escapeHtml(row.content || "[GIF/Sticker]")}${row.whisper_to_name ? ` (🤫 an ${escapeHtml(row.whisper_to_name)})` : ""}</td>
        <td class="py-2"><button onclick="deleteMessage('${row.message_id}')" class="text-red-400 hover:underline">Löschen</button></td>
      </tr>`
    )
    .join("");
}

async function loadAdminUsers() {
  if (!currentProfile?.is_admin) return;
  const listEl = document.getElementById("admin-users-list");
  const { data, error } = await sb.rpc("admin_list_users");
  if (error) {
    if (listEl) listEl.innerHTML = `<div class="text-xs text-red-400">SQL-Update für User-Verwaltung fehlt noch – führe das kurze SQL-Snippet in Supabase aus.</div>`;
    return;
  }
  adminUsers = data || [];
  renderAdminUsers();
}

function renderAdminUsers() {
  const listEl = document.getElementById("admin-users-list");
  const bannedBox = document.getElementById("admin-banned-list");
  if (!listEl) return;

  if (bannedBox) {
    const bannedUsers = adminUsers.filter((u) => u.is_banned);
    bannedBox.innerHTML = bannedUsers.length
      ? bannedUsers
          .map(
            (u) => `<button onclick="adminBanUser('${u.id}', false)" class="px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 hover:bg-red-500/30">🚫 ${escapeHtml(u.real_name)} (Entbannen ✕)</button>`
          )
          .join("")
      : `<span class="text-muted">Keine gesperrten Accounts</span>`;
  }

  if (adminUsers.length === 0) {
    listEl.innerHTML = `<div class="text-xs text-muted">Keine User gefunden.</div>`;
    return;
  }

  listEl.innerHTML = adminUsers
    .map((u) => {
      const isSelf = u.id === currentUser.id;
      const timeoutMs = u.timeout_until ? new Date(u.timeout_until).getTime() - Date.now() : 0;
      const inTimeout = timeoutMs > 0;
      const timeoutMins = inTimeout ? Math.ceil(timeoutMs / 60000) : 0;

      const badges = [
        u.is_admin ? `<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">🛡️ Admin</span>` : "",
        u.is_banned ? `<span class="px-1.5 py-0.5 rounded bg-red-500/25 text-red-300 text-[10px] font-bold">🚫 Gebannt</span>` : "",
        inTimeout ? `<span class="px-1.5 py-0.5 rounded bg-orange-500/25 text-orange-300 text-[10px] font-bold">⏳ Timeout (${timeoutMins}m)</span>` : "",
      ].join(" ");

      const actions = isSelf
        ? `<span class="text-[11px] text-muted italic">Das bist du</span>`
        : `<div class="flex flex-wrap items-center gap-1">
             <button onclick="adminTimeoutUser('${u.id}', 5)" class="px-2 py-1 rounded-lg surface-card border border-theme text-[11px] font-bold hover:border-orange-400">⏳ 5m</button>
             <button onclick="adminTimeoutUser('${u.id}', 15)" class="px-2 py-1 rounded-lg surface-card border border-theme text-[11px] font-bold hover:border-orange-400">15m</button>
             <button onclick="adminTimeoutUser('${u.id}', 60)" class="px-2 py-1 rounded-lg surface-card border border-theme text-[11px] font-bold hover:border-orange-400">1h</button>
             <button onclick="adminTimeoutUser('${u.id}', 1440)" class="px-2 py-1 rounded-lg surface-card border border-theme text-[11px] font-bold hover:border-orange-400">24h</button>
             ${inTimeout ? `<button onclick="adminTimeoutUser('${u.id}', 0)" class="px-2 py-1 rounded-lg bg-emerald-600/80 text-white text-[11px] font-bold">✅ Frei</button>` : ""}
             <button onclick="adminBanUser('${u.id}', ${!u.is_banned})" class="px-2 py-1 rounded-lg text-[11px] font-bold ${
               u.is_banned ? "bg-emerald-600 text-white" : "bg-red-600/80 hover:bg-red-700 text-white"
             }">${u.is_banned ? "Entbannen" : "🚫 Ban"}</button>
           </div>`;

      return `
        <div class="surface-elevated border border-theme rounded-xl p-3 flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderAvatarHtml(u.real_name, u.avatar_color, u.avatar_url, "w-8 h-8 text-xs")}
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold text-xs">${escapeHtml(u.real_name)}</span>
                ${badges}
              </div>
              <div class="text-[11px] text-muted truncate">🎭 ${escapeHtml(u.anon_name)}</div>
            </div>
          </div>
          ${actions}
        </div>`;
    })
    .join("");
}

window.adminTimeoutUser = async function (userId, minutes) {
  const { error } = await sb.rpc("admin_set_timeout", { target_user_id: userId, minutes });
  if (error) return alert("Timeout-Fehler: " + error.message);
  await loadAdminUsers();
};

window.adminBanUser = async function (userId, banned) {
  if (banned && !confirm("Diesen Account wirklich sperren/bannen?")) return;
  const { error } = await sb.rpc("admin_set_ban", { target_user_id: userId, banned });
  if (error) return alert("Ban-Fehler: " + error.message);
  await loadAdminUsers();
};

let stickerRequests = [];

window.adminDeleteSticker = async function (id) {
  await sb.from("stickers").delete().eq("id", id);
};

async function loadAdminStickerRequests() {
  if (!currentProfile?.is_admin) return;
  const { data, error } = await sb
    .from("sticker_requests")
    .select("id,title,url,category,requester_name,created_at")
    .order("created_at", { ascending: false });
  if (error) {
    const box = document.getElementById("admin-sticker-requests");
    if (box) box.innerHTML = `<div class="text-xs text-red-400 col-span-full">Tabelle sticker_requests fehlt noch – führe das kurze SQL-Update aus.</div>`;
    return;
  }
  stickerRequests = data || [];
  renderAdminStickerRequests();
}

function renderAdminStickerRequests() {
  const box = document.getElementById("admin-sticker-requests");
  if (!box) return;
  if (stickerRequests.length === 0) {
    box.innerHTML = `<div class="text-xs text-muted col-span-full">Keine offenen GIF- oder Sticker-Vorschläge.</div>`;
    return;
  }

  box.innerHTML = stickerRequests
    .map(
      (req) => `
      <div class="surface-elevated border border-theme rounded-xl p-3 flex flex-col gap-2">
        <img src="${escapeHtml(req.url)}" alt="${escapeHtml(req.title)}" class="h-24 w-full object-contain rounded-lg bg-black/20" loading="lazy" />
        <div class="text-xs">
          <div class="font-bold truncate">${escapeHtml(req.title)} <span class="text-muted">(${escapeHtml(req.category)})</span></div>
          <div class="text-[11px] text-muted">von ${escapeHtml(req.requester_name)}</div>
        </div>
        <div class="grid grid-cols-2 gap-1.5 mt-auto">
          <button onclick="adminApproveStickerRequest('${req.id}')" class="py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white">✅ Freigeben</button>
          <button onclick="adminRejectStickerRequest('${req.id}')" class="py-1.5 rounded-lg text-xs font-bold bg-red-600/80 hover:bg-red-700 text-white">❌ Ablehnen</button>
        </div>
      </div>`
    )
    .join("");
}

window.adminApproveStickerRequest = async function (reqId) {
  const req = stickerRequests.find((r) => r.id === reqId);
  if (!req) return;
  const { error } = await sb.from("stickers").insert({
    title: req.title,
    url: req.url,
    category: req.category,
    created_by: currentUser.id,
  });
  if (error) return alert("Fehler beim Freigeben: " + error.message);
  await sb.from("sticker_requests").delete().eq("id", reqId);
  stickerRequests = stickerRequests.filter((r) => r.id !== reqId);
  renderAdminStickerRequests();
};

window.adminRejectStickerRequest = async function (reqId) {
  await sb.from("sticker_requests").delete().eq("id", reqId);
  stickerRequests = stickerRequests.filter((r) => r.id !== reqId);
  renderAdminStickerRequests();
};

function renderAdminRankings() {
  const list = document.getElementById("admin-rankings-list");
  if (!list || !currentProfile?.is_admin) return;
  if (rankings.length === 0) {
    list.innerHTML = `<div class="text-xs text-muted">Noch keine Wochen-Rankings vorhanden.</div>`;
    return;
  }

  list.innerHTML = rankings
    .map(
      (r) => `
      <div class="surface-elevated border border-theme rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs">
        <div class="min-w-0 flex-1">
          <div class="font-bold truncate">${r.is_active ? "🟢" : "⏸️"} ${escapeHtml(r.title)}</div>
          ${r.description ? `<div class="text-[11px] text-muted truncate">${escapeHtml(r.description)}</div>` : ""}
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button onclick="adminEditRanking('${r.id}')" class="px-2 py-1 rounded-lg surface-card border border-theme" title="Bearbeiten">✏️</button>
          <button onclick="adminToggleRanking('${r.id}', ${!r.is_active})" class="px-2 py-1 rounded-lg surface-card border border-theme" title="${r.is_active ? "Pausieren" : "Aktivieren"}">${r.is_active ? "⏸️" : "▶️"}</button>
          <button onclick="adminDeleteRanking('${r.id}')" class="px-2 py-1 rounded-lg surface-card border border-theme text-red-400" title="Löschen">🗑️</button>
        </div>
      </div>`
    )
    .join("");
}

window.adminEditRanking = async function (id) {
  const r = rankings.find((x) => x.id === id);
  if (!r) return;
  const newTitle = prompt("Neuer Titel für das Wochen-Ranking:", r.title);
  if (newTitle === null || !newTitle.trim()) return;
  const newDesc = prompt("Neue Beschreibung (optional):", r.description || "");
  if (newDesc === null) return;
  const { error } = await sb
    .from("rankings")
    .update({ title: newTitle.trim(), description: newDesc.trim() })
    .eq("id", id);
  if (error) return alert("Fehler beim Bearbeiten: " + error.message);
  r.title = newTitle.trim();
  r.description = newDesc.trim();
  renderRankings();
  renderAdminRankings();
};

window.adminToggleRanking = async function (id, nextActive) {
  const { error } = await sb.from("rankings").update({ is_active: nextActive }).eq("id", id);
  if (error) return alert(error.message);
  const r = rankings.find((x) => x.id === id);
  if (r) r.is_active = nextActive;
  renderRankings();
  renderAdminRankings();
};

window.adminDeleteRanking = async function (id) {
  if (!confirm("Dieses Wochen-Ranking inklusive aller Stimmen wirklich löschen?")) return;
  const { error } = await sb.from("rankings").delete().eq("id", id);
  if (error) return alert("Fehler beim Löschen: " + error.message);
  rankings = rankings.filter((r) => r.id !== id);
  renderRankings();
  renderAdminRankings();
};

// ============================================================
// SUPABASE REALTIME & PRESENCE (IN-MEMORY UPDATES = MINIMALER EGRESS)
// ============================================================
function updateTypingPresence(typing) {
  if (!presenceChannel || isCurrentlyTyping === typing) return;
  isCurrentlyTyping = typing;
  presenceChannel.track({
    user_id: currentUser.id,
    name: getCurrentDisplayName(),
    is_typing: typing,
  });
}

function setupRealtime() {
  if (presenceChannel) sb.removeChannel(presenceChannel);
  if (dbChannel) sb.removeChannel(dbChannel);

  presenceChannel = sb.channel("class-presence", {
    config: { presence: { key: currentUser.id } },
  });

  presenceChannel
    .on("presence", { event: "sync" }, () => {
      const state = presenceChannel.presenceState();
      const users = Object.values(state).flat();
      document.getElementById("online-badge").textContent = `● ${users.length} online`;

      const typers = users
        .filter((u) => u.is_typing && u.user_id !== currentUser.id)
        .map((u) => u.name);

      const typingEl = document.getElementById("typing-indicator");
      if (typers.length === 1) {
        typingEl.textContent = `${typers[0]} schreibt gerade...`;
      } else if (typers.length > 1) {
        typingEl.textContent = `${typers.slice(0, 2).join(", ")} schreiben gerade...`;
      } else {
        typingEl.textContent = "";
      }
    })
    .subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await presenceChannel.track({
          user_id: currentUser.id,
          name: getCurrentDisplayName(),
          is_typing: false,
        });
      }
    });

  // Alle Änderungen direkt im Arbeitsspeicher übernehmen (kein unnötiges SELECT!)
  dbChannel = sb
    .channel("class-db-changes")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (p) => {
      const msg = p.new;
      if (msg.whisper_to_id && msg.whisper_to_id !== currentUser.id && msg.user_id !== currentUser.id && !currentProfile.is_admin) {
        return;
      }
      if (!messages.some((m) => m.id === msg.id)) {
        messages.push(msg);
        if (messages.length > 100) messages.shift();
        appendMessageDom(msg, msg.user_id === currentUser.id);
        if (msg.user_id !== currentUser.id) {
          const snd = typeof msg.content === "string" ? msg.content.match(/^\[SOUND:([a-z_]+)\]$/) : null;
          if (snd && SOUNDBOARD_SOUNDS[snd[1]]) playMemeSound(snd[1]);
          else if (isMentioningMe(msg.content)) playMentionSound();
          else playNotificationSound();
        }
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "messages" }, (p) => {
      messages = messages.filter((m) => m.id !== p.old.id);
      removeMessageDom(p.old.id);
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "message_reactions" }, (p) => {
      if (!reactions.some((r) => r.id === p.new.id)) {
        reactions.push(p.new);
        updateMessageReactionsDom(p.new.message_id);
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "message_reactions" }, (p) => {
      const removed = reactions.find((r) => r.id === p.old.id);
      reactions = reactions.filter((r) => r.id !== p.old.id);
      if (removed) updateMessageReactionsDom(removed.message_id);
    })
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "app_settings" }, (p) => {
      applySettingRow(p.new);
      renderSettingsUI();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "stickers" }, (p) => {
      if (!loadedTabs.stickers) return;
      if (!stickers.some((s) => s.id === p.new.id)) {
        stickers.unshift(p.new);
        renderStickers();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "stickers" }, (p) => {
      if (!loadedTabs.stickers) return;
      stickers = stickers.filter((s) => s.id !== p.old.id);
      renderStickers();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "sticker_requests" }, (p) => {
      if (!currentProfile?.is_admin) return;
      if (!stickerRequests.some((r) => r.id === p.new.id)) {
        stickerRequests.unshift(p.new);
        renderAdminStickerRequests();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "sticker_requests" }, (p) => {
      stickerRequests = stickerRequests.filter((r) => r.id !== p.old.id);
      renderAdminStickerRequests();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "icebreakers" }, (p) => {
      if (loadedTabs.icebreakers) icebreakers.push(p.new);
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "rankings" }, (p) => {
      if (!loadedTabs.rankings) return;
      if (!rankings.some((r) => r.id === p.new.id)) {
        rankings.unshift(p.new);
        renderRankings();
        renderAdminRankings();
      }
    })
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "rankings" }, (p) => {
      if (!loadedTabs.rankings) return;
      const idx = rankings.findIndex((r) => r.id === p.new.id);
      if (idx !== -1) rankings[idx] = p.new;
      renderRankings();
      renderAdminRankings();
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "rankings" }, (p) => {
      if (!loadedTabs.rankings) return;
      rankings = rankings.filter((r) => r.id !== p.old.id);
      renderRankings();
      renderAdminRankings();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "ranking_votes" }, (p) => {
      if (!loadedTabs.rankings) return;
      rankingVotes.push(p.new);
      renderRankings();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "polls" }, (p) => {
      if (!loadedTabs.polls) return;
      polls.unshift(p.new);
      renderPolls();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "poll_votes" }, (p) => {
      if (!loadedTabs.polls) return;
      pollVotes.push(p.new);
      renderPolls();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "confessions" }, (p) => {
      if (!loadedTabs.confessions) return;
      confessions.unshift(p.new);
      renderConfessions();
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "confessions" }, (p) => {
      if (!loadedTabs.confessions) return;
      confessions = confessions.filter((c) => c.id !== p.old.id);
      renderConfessions();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "confession_reactions" }, (p) => {
      if (!loadedTabs.confessions) return;
      confessionReactions.push(p.new);
      renderConfessions();
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "confession_reactions" }, (p) => {
      if (!loadedTabs.confessions) return;
      confessionReactions = confessionReactions.filter((r) => r.id !== p.old.id);
      renderConfessions();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "direct_messages" }, (p) => {
      const dm = p.new;
      if (dm.sender_id !== currentUser.id && dm.recipient_id !== currentUser.id) return;
      const partnerId = dm.sender_id === currentUser.id ? dm.recipient_id : dm.sender_id;
      if (dmMessagesByPartner[partnerId] && !dmMessagesByPartner[partnerId].some((x) => x.id === dm.id)) {
        dmMessagesByPartner[partnerId].push(dm);
        if (activeDmPartnerId === partnerId) renderDmMessages(true);
      }
      if (dm.sender_id !== currentUser.id) {
        playNotificationSound();
        const dmViewHidden = document.getElementById("view-dms")?.classList.contains("hidden");
        if (dmViewHidden || activeDmPartnerId !== partnerId) {
          document.getElementById("dm-unread-badge")?.classList.remove("hidden");
        }
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "direct_messages" }, (p) => {
      Object.keys(dmMessagesByPartner).forEach((pid) => {
        dmMessagesByPartner[pid] = dmMessagesByPartner[pid].filter((x) => x.id !== p.old.id);
      });
      if (activeDmPartnerId) renderDmMessages(false);
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "posts" }, (p) => {
      if (!loadedTabs.posts) return;
      if (!posts.some((x) => x.id === p.new.id)) {
        posts.unshift(p.new);
        renderPosts();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "posts" }, (p) => {
      if (!loadedTabs.posts) return;
      posts = posts.filter((x) => x.id !== p.old.id);
      renderPosts();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "post_comments" }, (p) => {
      if (!loadedTabs.posts) return;
      if (!postComments.some((x) => x.id === p.new.id)) {
        postComments.push(p.new);
        renderPosts();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "post_comments" }, (p) => {
      if (!loadedTabs.posts) return;
      postComments = postComments.filter((x) => x.id !== p.old.id);
      renderPosts();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "post_reactions" }, (p) => {
      if (!loadedTabs.posts) return;
      if (!postReactions.some((x) => x.id === p.new.id)) {
        postReactions.push(p.new);
        renderPosts();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "post_reactions" }, (p) => {
      if (!loadedTabs.posts) return;
      postReactions = postReactions.filter((x) => x.id !== p.old.id);
      renderPosts();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "quotes" }, (p) => {
      if (!loadedTabs.quotes) return;
      if (!quotes.some((q) => q.id === p.new.id)) {
        quotes.unshift(p.new);
        renderQuotes();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "quotes" }, (p) => {
      if (!loadedTabs.quotes) return;
      quotes = quotes.filter((q) => q.id !== p.old.id);
      quoteVotes = quoteVotes.filter((v) => v.quote_id !== p.old.id);
      renderQuotes();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "quote_votes" }, (p) => {
      if (!loadedTabs.quotes) return;
      if (!quoteVotes.some((v) => v.id === p.new.id)) {
        quoteVotes.push(p.new);
        renderQuotes();
      }
    })
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "quote_votes" }, (p) => {
      if (!loadedTabs.quotes) return;
      quoteVotes = quoteVotes.filter((v) => v.id !== p.old.id);
      renderQuotes();
    })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "app_settings" }, (p) => {
      applySettingRow(p.new);
      renderSettingsUI();
    })
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "profiles", filter: `id=eq.${currentUser.id}` }, (p) => {
      if (currentProfile) {
        currentProfile.timeout_until = p.new.timeout_until;
        currentProfile.is_banned = p.new.is_banned;
        currentProfile.is_admin = p.new.is_admin;
        renderSettingsUI();
      }
    })
    .subscribe();
}

// ============================================================
// EVENT-LISTENER
// ============================================================
let appListenersBound = false;
function bindAppListeners() {
  if (appListenersBound) return;
  appListenersBound = true;

  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  function setSidebarOpen(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle("-translate-x-full", !open);
    backdrop.classList.toggle("hidden", !open);
  }
  document.getElementById("btn-open-sidebar")?.addEventListener("click", () => setSidebarOpen(true));
  document.getElementById("btn-close-sidebar")?.addEventListener("click", () => setSidebarOpen(false));
  backdrop?.addEventListener("click", () => setSidebarOpen(false));

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", async () => {
      document.querySelectorAll(".nav-tab").forEach((b) => {
        b.classList.remove("active");
        b.classList.add("text-muted");
      });
      btn.classList.add("active");
      btn.classList.remove("text-muted");

      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-view").forEach((v) => v.classList.add("hidden"));
      document.getElementById(`view-${target}`).classList.remove("hidden");
      setSidebarOpen(false);

      if (target === "dms") {
        document.getElementById("dm-unread-badge")?.classList.add("hidden");
        await loadClassMembers();
      }
      if (target === "posts") await ensurePostsLoaded();
      if (target === "quotes") await ensureQuotesLoaded();
      if (target === "rankings") await ensureRankingsLoaded();
      if (target === "polls") await ensurePollsLoaded();
      if (target === "confessions") await ensureConfessionsLoaded();
      if (target === "admin") {
        await Promise.all([
          ensureStickersLoaded(),
          ensureRankingsLoaded(),
          loadAdminStickerRequests(),
          loadAdminUsers(),
          loadAdminAudit(),
        ]);
        renderAdminRankings();
      }
    });
  });

  document.getElementById("btn-toggle-anon").addEventListener("click", async () => {
    const nextAnon = !currentProfile.is_anonymous;
    const { error } = await sb.from("profiles").update({ is_anonymous: nextAnon }).eq("id", currentUser.id);
    if (!error) {
      currentProfile.is_anonymous = nextAnon;
      renderIdentityButton();
      if (presenceChannel) {
        presenceChannel.track({ user_id: currentUser.id, name: getCurrentDisplayName(), is_typing: false });
      }
    }
  });

  // Bei Namensänderung automatisch auch die Farbe wechseln!
  async function applyNewDisplayName(newName) {
    const cleaned = newName.trim().slice(0, 28);
    if (cleaned.length < 2) return alert("Der Name muss mindestens 2 Zeichen lang sein.");
    const nextColor = pickRandomColor(currentProfile.avatar_color);
    const { error } = await sb
      .from("profiles")
      .update({ anon_name: cleaned, avatar_color: nextColor, is_anonymous: true })
      .eq("id", currentUser.id);
    if (error) return alert("Name konnte nicht geändert werden: " + error.message);
    currentProfile.anon_name = cleaned;
    currentProfile.avatar_color = nextColor;
    currentProfile.is_anonymous = true;
    renderIdentityButton();
    if (presenceChannel) {
      presenceChannel.track({ user_id: currentUser.id, name: getCurrentDisplayName(), is_typing: false });
    }
  }

  document.getElementById("btn-rename-user").addEventListener("click", async () => {
    const next = prompt("Neuen Benutzernamen eingeben:", getCurrentDisplayName());
    if (next === null) return;
    await applyNewDisplayName(next);
  });

  document.getElementById("btn-random-name").addEventListener("click", async () => {
    await applyNewDisplayName(generateRandomName());
  });

  // Eigene Wunschfarbe frei wählen
  document.getElementById("profile-color-input")?.addEventListener("change", async (e) => {
    const chosenColor = e.target.value;
    const { error } = await sb.from("profiles").update({ avatar_color: chosenColor }).eq("id", currentUser.id);
    if (error) return alert("Farbe konnte nicht gespeichert werden: " + error.message);
    currentProfile.avatar_color = chosenColor;
    renderIdentityButton();
  });

  // Profilfoto hochladen / aufnehmen (128x128px, ~5-10 KB!)
  const avatarInput = document.getElementById("avatar-input");
  document.getElementById("btn-upload-avatar")?.addEventListener("click", () => avatarInput.click());
  avatarInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, kb } = await compressAvatarForProfile(file);
      const { error } = await sb.from("profiles").update({ avatar_url: dataUrl }).eq("id", currentUser.id);
      if (error) {
        if (error.message?.includes("avatar_url")) {
          throw new Error("Bitte führe zuerst das kurze SQL-Update in Supabase aus (Spalte avatar_url fehlt noch).");
        }
        throw error;
      }
      currentProfile.avatar_url = dataUrl;
      renderIdentityButton();
      alert(`✅ Profilbild gespeichert (nur ${kb} KB ⚡)!`);
    } catch (err) {
      alert(err.message || "Profilbild konnte nicht gespeichert werden.");
    } finally {
      avatarInput.value = "";
    }
  });

  // Profilbild auf Standard (farbige Initialen) zurücksetzen
  document.getElementById("btn-reset-avatar")?.addEventListener("click", async () => {
    if (!currentProfile?.avatar_url) return alert("Du nutzt bereits das Standard-Profilbild.");
    const { error } = await sb.from("profiles").update({ avatar_url: null }).eq("id", currentUser.id);
    if (error) return alert("Fehler beim Zurücksetzen: " + error.message);
    currentProfile.avatar_url = null;
    renderIdentityButton();
  });

  // DM Controls
  document.getElementById("btn-refresh-dm-members")?.addEventListener("click", loadClassMembers);

  const dmPhotoInput = document.getElementById("dm-photo-input");
  document.getElementById("btn-dm-photo")?.addEventListener("click", () => dmPhotoInput.click());
  dmPhotoInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const meta = document.getElementById("dm-photo-meta");
    const metaText = document.getElementById("dm-photo-meta-text");
    meta.classList.remove("hidden");
    metaText.textContent = "⏳ Foto wird komprimiert...";
    try {
      const { dataUrl, kb } = await compressPhotoForChat(file);
      pendingDmPhoto = dataUrl;
      metaText.textContent = `📷 DM-Foto bereit (${kb} KB ⚡)`;
    } catch (err) {
      pendingDmPhoto = null;
      meta.classList.add("hidden");
      alert(err.message);
    }
  });
  document.getElementById("btn-clear-dm-photo")?.addEventListener("click", () => {
    pendingDmPhoto = null;
    if (dmPhotoInput) dmPhotoInput.value = "";
    document.getElementById("dm-photo-meta")?.classList.add("hidden");
  });

  document.getElementById("dm-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!activeDmPartnerId) return;
    const dmInput = document.getElementById("dm-input");
    const content = dmInput.value.trim();
    if (!content && !pendingDmPhoto) return;
    const photoToSend = pendingDmPhoto;
    dmInput.value = "";
    pendingDmPhoto = null;
    if (dmPhotoInput) dmPhotoInput.value = "";
    document.getElementById("dm-photo-meta")?.classList.add("hidden");

    const { error } = await sb.from("direct_messages").insert({
      sender_id: currentUser.id,
      recipient_id: activeDmPartnerId,
      sender_name: getCurrentDisplayName(),
      sender_color: currentProfile.avatar_color,
      sender_avatar_url: currentProfile.avatar_url || null,
      content,
      media_url: photoToSend,
    });
    if (error) alert("DM konnte nicht gesendet werden: " + error.message);
  });

  // Blog-Post Controls
  const postPhotoInput = document.getElementById("post-photo-input");
  document.getElementById("btn-post-photo")?.addEventListener("click", () => postPhotoInput.click());
  postPhotoInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const meta = document.getElementById("post-photo-meta");
    const metaText = document.getElementById("post-photo-meta-text");
    meta.classList.remove("hidden");
    metaText.textContent = "⏳ Post-Foto wird für minimalen Egress komprimiert...";
    try {
      const { dataUrl, kb } = await compressPhotoForChat(file);
      pendingPostPhoto = dataUrl;
      metaText.textContent = `📷 Foto bereit (${kb} KB ⚡)`;
    } catch (err) {
      pendingPostPhoto = null;
      meta.classList.add("hidden");
      alert(err.message);
    }
  });
  document.getElementById("btn-clear-post-photo")?.addEventListener("click", () => {
    pendingPostPhoto = null;
    if (postPhotoInput) postPhotoInput.value = "";
    document.getElementById("post-photo-meta")?.classList.add("hidden");
  });

  document.getElementById("btn-publish-post")?.addEventListener("click", async () => {
    const titleEl = document.getElementById("post-title-input");
    const contentEl = document.getElementById("post-content-input");
    const title = titleEl.value.trim();
    const content = contentEl.value.trim();
    if (!title) return alert("Bitte gib eine Überschrift für deinen Post ein.");

    const { error } = await sb.from("posts").insert({
      user_id: currentUser.id,
      author_name: getCurrentDisplayName(),
      author_color: currentProfile.avatar_color,
      author_avatar_url: currentProfile.avatar_url || null,
      title,
      content,
      image_url: pendingPostPhoto,
    });
    if (error) return alert("Post konnte nicht veröffentlicht werden: " + error.message);

    titleEl.value = "";
    contentEl.value = "";
    pendingPostPhoto = null;
    if (postPhotoInput) postPhotoInput.value = "";
    document.getElementById("post-photo-meta")?.classList.add("hidden");
  });

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
  });

  const soundBtn = document.getElementById("btn-toggle-sound");
  soundBtn.textContent = soundEnabled ? "🔊 Ton an" : "🔇 Stumm";
  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("chat_sound", soundEnabled ? "on" : "off");
    soundBtn.textContent = soundEnabled ? "🔊 Ton an" : "🔇 Stumm";
  });

  document.getElementById("btn-panic").addEventListener("click", () => togglePanicMode(true));
  document.getElementById("panic-exit-logo").addEventListener("click", () => togglePanicMode(false));
  document.getElementById("btn-logout").addEventListener("click", () => sb.auth.signOut());

  document.getElementById("btn-edit-homework").addEventListener("click", async () => {
    const next = prompt("Hausaufgaben-Ticker aktualisieren:", settings.homework_ticker);
    if (next === null) return;
    await sb.from("app_settings").update({ value: next.trim(), updated_at: new Date().toISOString() }).eq("key", "homework_ticker");
  });

  // Foto-Upload (extrem Egress-sparend per Client-Komprimierung)
  const photoInput = document.getElementById("photo-input");
  document.getElementById("btn-upload-photo").addEventListener("click", () => photoInput.click());
  photoInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const origKb = Math.round(file.size / 1024);
    const metaBox = document.getElementById("compose-meta");
    const metaText = document.getElementById("compose-meta-text");
    metaBox.classList.remove("hidden");
    metaText.textContent = "⏳ Foto wird für minimalen Egress komprimiert...";

    try {
      const { dataUrl, kb } = await compressPhotoForChat(file);
      pendingPhotoDataUrl = dataUrl;
      metaText.textContent = `📷 Foto bereit (${origKb > 1024 ? (origKb / 1024).toFixed(1) + " MB" : origKb + " KB"} → ${kb} KB ⚡) – tippe auf Senden`;
      document.getElementById("chat-input").focus();
    } catch (err) {
      pendingPhotoDataUrl = null;
      metaBox.classList.add("hidden");
      alert(err.message || "Foto konnte nicht verarbeitet werden.");
    }
  });

  const chatInput = document.getElementById("chat-input");
  const slashBar = document.getElementById("slash-cmd-bar");

  function parseSlashCommand(raw) {
    if (!raw.startsWith("/")) return null;
    const parts = raw.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rest = raw.trim().slice(parts[0].length).trim();

    if (cmd === "/würfel" || cmd === "/wuerfel" || cmd === "/roll") {
      const max = Math.min(1000, Math.max(2, parseInt(rest, 10) || 6));
      const roll = Math.floor(Math.random() * max) + 1;
      return { content: `🎲 Würfel (1–${max}): **${roll}**!`, isIcebreaker: true };
    }
    if (cmd === "/münze" || cmd === "/muenze" || cmd === "/coin") {
      const res = Math.random() < 0.5 ? "🪙 Kopf!" : "🪙 Zahl!";
      return { content: `Münzwurf: ${res}`, isIcebreaker: true };
    }
    if (cmd === "/8ball") {
      const answers = [
        "Ja, 100%! 🔥",
        "Auf jeden Fall! ✅",
        "Sieht gut aus 😎",
        "Frag später nochmal 🤔",
        "Eher nicht... 😬",
        "Niemals 💀",
        "Besser nicht drauf wetten 📉",
        "Absolut legendäre Idee 🚀",
      ];
      const pick = answers[Math.floor(Math.random() * answers.length)];
      const q = rest ? `„${rest}“ → ` : "";
      return { content: `🎱 Magische 8-Ball: ${q}${pick}`, isIcebreaker: true };
    }
    if (cmd === "/ship") {
      const names = rest.split(/\s+/).filter(Boolean);
      if (names.length < 2) {
        alert("Benutzung: /ship Name1 Name2");
        return { cancel: true };
      }
      const n1 = names[0];
      const n2 = names.slice(1).join(" ");
      // Deterministischer Hash pro Paar, damit dasselbe Paar immer denselben Score bekommt!
      const pairKey = [n1.toLowerCase(), n2.toLowerCase()].sort().join("+");
      let hash = 0;
      for (let i = 0; i < pairKey.length; i++) hash = (hash * 31 + pairKey.charCodeAt(i)) % 101;
      const bar = "❤️".repeat(Math.max(1, Math.round(hash / 20))) + "🖤".repeat(5 - Math.max(1, Math.round(hash / 20)));
      return { content: `💘 Ship-Meter: ${n1} + ${n2} = ${hash}% ${bar}`, isIcebreaker: true };
    }
    if (cmd === "/shrug") {
      return { content: rest ? `${rest} ¯\\_(ツ)_/¯` : "¯\\_(ツ)_/¯", isIcebreaker: false };
    }
    if (cmd === "/help" || cmd === "/befehle") {
      alert("🤖 Slash-Commands:\n• /würfel (oder /würfel 20)\n• /münze\n• /8ball <Frage>\n• /ship <Name1> <Name2>\n• /shrug");
      return { cancel: true };
    }
    return null;
  }

  chatInput.addEventListener("input", () => {
    updateTypingPresence(true);
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => updateTypingPresence(false), 2000);
    if (slashBar) {
      slashBar.classList.toggle("hidden", !chatInput.value.startsWith("/"));
    }
  });

  document.querySelectorAll(".slash-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.dataset.cmd || "";
      chatInput.value = cmd;
      chatInput.focus();
      if (!cmd.endsWith(" ")) {
        slashBar?.classList.add("hidden");
        document.getElementById("chat-form").requestSubmit();
      }
    });
  });

  document.getElementById("chat-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text && !pendingPhotoDataUrl) return;
    slashBar?.classList.add("hidden");

    const slash = parseSlashCommand(text);
    if (slash?.cancel) return;

    const photoToSend = pendingPhotoDataUrl;
    chatInput.value = "";
    window.scrollTo(0, 0);
    if (slash) {
      await sendChatMessage({ content: slash.content, isIcebreaker: slash.isIcebreaker });
    } else {
      await sendChatMessage({ content: text, mediaUrl: photoToSend });
    }
    scrollChatToBottom();
  });

  document.getElementById("btn-clear-meta").addEventListener("click", clearReply);

  const picker = document.getElementById("sticker-picker");
  function closeStickerPicker() {
    picker.classList.add("hidden");
    const grid = document.getElementById("sticker-grid");
    if (grid) grid.innerHTML = "";
  }
  document.getElementById("btn-open-stickers").addEventListener("click", async () => {
    if (picker.classList.contains("hidden")) {
      picker.classList.remove("hidden");
      renderStickers();
      await Promise.all([ensureStickersLoaded(), loadGiphyCategory(activeGifCategory)]);
    } else {
      closeStickerPicker();
    }
  });
  document.getElementById("btn-close-stickers").addEventListener("click", closeStickerPicker);

  document.querySelectorAll(".gif-cat-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      activeGifCategory = btn.dataset.gifCat;
      gifSearchQuery = "";
      liveGiphyResults = [];
      const searchBox = document.getElementById("gif-search-input");
      if (searchBox) searchBox.value = "";
      document.querySelectorAll(".gif-cat-btn").forEach((b) => b.classList.remove("active-gif-cat"));
      btn.classList.add("active-gif-cat");
      if (activeGifCategory === "class") {
        await ensureStickersLoaded();
        renderStickers();
      } else {
        renderStickers();
        await loadGiphyCategory(activeGifCategory);
      }
    });
  });

  document.querySelectorAll(".gif-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.dataset.chip;
      const searchBox = document.getElementById("gif-search-input");
      if (searchBox) searchBox.value = q;
      gifSearchQuery = q;
      liveGiphyResults = [];
      renderStickers();
      searchLiveGiphy(q);
    });
  });

  document.getElementById("gif-search-input")?.addEventListener("input", (e) => {
    gifSearchQuery = e.target.value;
    liveGiphyResults = [];
    renderStickers();
    clearTimeout(gifSearchDebounce);
    if (settings.giphy_api_key && gifSearchQuery.trim().length >= 2) {
      gifSearchDebounce = setTimeout(() => searchLiveGiphy(gifSearchQuery), 320);
    }
  });

  const gifReqForm = document.getElementById("gif-request-form");
  document.getElementById("btn-toggle-request-gif").addEventListener("click", () => {
    gifReqForm.classList.toggle("hidden");
  });

  document.getElementById("btn-submit-gif-request").addEventListener("click", async () => {
    const title = document.getElementById("req-gif-title").value.trim();
    const rawUrl = document.getElementById("req-gif-url").value.trim();
    const category = document.getElementById("req-gif-cat").value;
    const url = normalizeMediaUrl(rawUrl);
    if (!title || !url) return alert("Bitte Name und Giphy-Link / Bild-URL eingeben.");
    if (containsNsfw(title) || containsNsfw(rawUrl) || containsNsfw(url)) {
      return alert("🛡️ Jugendschutz-Filter: NSFW-Sticker oder -GIFs können nicht vorgeschlagen werden.");
    }

    const { error } = await sb.from("sticker_requests").insert({
      title,
      url,
      category,
      requested_by: currentUser.id,
      requester_name: getCurrentDisplayName(),
    });
    if (error) {
      alert("Vorschlag konnte nicht gesendet werden: " + error.message);
      return;
    }
    document.getElementById("req-gif-title").value = "";
    document.getElementById("req-gif-url").value = "";
    gifReqForm.classList.add("hidden");
    alert("✅ Dein GIF-Vorschlag wurde an den Admin gesendet!");
  });

  document.getElementById("btn-icebreaker").addEventListener("click", async () => {
    await ensureIcebreakersLoaded();
    if (icebreakers.length === 0) return alert("Noch keine Zufallsfragen in der Datenbank.");
    const q = icebreakers[Math.floor(Math.random() * icebreakers.length)];
    await sendChatMessage({ content: `🎲 Zufallsfrage: ${q.question}`, isIcebreaker: true });
  });

  document.getElementById("btn-add-icebreaker").addEventListener("click", async () => {
    const q = prompt("Gib eine neue Zufallsfrage für die Klasse ein:");
    if (!q || !q.trim()) return;
    const { error } = await sb.from("icebreakers").insert({ question: q.trim(), created_by: currentUser.id });
    if (error) alert(error.message);
    else alert("Frage wurde zur Datenbank hinzugefügt!");
  });

  document.getElementById("btn-create-poll").addEventListener("click", async () => {
    const q = document.getElementById("poll-question").value.trim();
    const rawOpts = document.getElementById("poll-options").value.split(",").map((s) => s.trim()).filter(Boolean);
    if (!q || rawOpts.length < 2) return alert("Bitte gib eine Frage und mindestens 2 Optionen (mit Komma getrennt) ein.");

    const { error } = await sb.from("polls").insert({
      question: q,
      options: rawOpts,
      created_by: currentUser.id,
      creator_display_name: getCurrentDisplayName(),
    });
    if (error) alert(error.message);
    else {
      document.getElementById("poll-question").value = "";
      document.getElementById("poll-options").value = "";
    }
  });

  document.getElementById("btn-post-confession").addEventListener("click", async () => {
    const box = document.getElementById("confession-input");
    const content = box.value.trim();
    if (!content) return;
    const { error } = await sb.from("confessions").insert({ user_id: currentUser.id, content });
    if (error) alert(error.message);
    else box.value = "";
  });

  document.getElementById("admin-toggle-freeze").addEventListener("click", async () => {
    const next = (!settings.chat_frozen).toString();
    const { error } = await sb.from("app_settings").upsert({ key: "chat_frozen", value: next, updated_at: new Date().toISOString() });
    if (error) return alert("Fehler: " + error.message);
    settings.chat_frozen = next === "true";
    renderSettingsUI();
  });

  document.getElementById("admin-toggle-photos")?.addEventListener("click", async () => {
    const next = (!settings.photos_disabled).toString();
    const { error } = await sb.from("app_settings").upsert({ key: "photos_disabled", value: next, updated_at: new Date().toISOString() });
    if (error) return alert("Fehler: " + error.message);
    settings.photos_disabled = next === "true";
    renderSettingsUI();
  });

  document.getElementById("admin-toggle-gifs")?.addEventListener("click", async () => {
    const next = (!settings.gifs_disabled).toString();
    const { error } = await sb.from("app_settings").upsert({ key: "gifs_disabled", value: next, updated_at: new Date().toISOString() });
    if (error) return alert("Fehler: " + error.message);
    settings.gifs_disabled = next === "true";
    renderSettingsUI();
  });

  document.getElementById("admin-slowmode-select").addEventListener("change", async (e) => {
    const { error } = await sb.from("app_settings").upsert({ key: "slow_mode_seconds", value: e.target.value, updated_at: new Date().toISOString() });
    if (error) return alert("Fehler: " + error.message);
    settings.slow_mode_seconds = parseInt(e.target.value, 10) || 0;
    renderSettingsUI();
  });

  document.getElementById("admin-clear-chat").addEventListener("click", async () => {
    if (!confirm("Wirklich ALLE Nachrichten im Chat unwiderruflich löschen?")) return;
    const { error } = await sb.rpc("admin_clear_chat");
    if (error) alert(error.message);
    else {
      messages = [];
      reactions = [];
      renderMessages(true);
    }
  });

  document.getElementById("admin-add-sticker").addEventListener("click", async () => {
    const title = document.getElementById("admin-sticker-title").value.trim();
    const rawUrl = document.getElementById("admin-sticker-url").value.trim();
    const url = normalizeMediaUrl(rawUrl);
    const category = document.getElementById("admin-sticker-cat").value;
    if (!title || !url) return alert("Bitte Name und Giphy-Link / URL angeben.");
    const { error } = await sb.from("stickers").insert({ title, url, category, created_by: currentUser.id });
    if (error) alert(error.message);
    else {
      document.getElementById("admin-sticker-title").value = "";
      document.getElementById("admin-sticker-url").value = "";
    }
  });

  document.getElementById("admin-refresh-requests")?.addEventListener("click", loadAdminStickerRequests);

  document.getElementById("admin-save-giphy-key")?.addEventListener("click", async () => {
    const key = document.getElementById("admin-giphy-key").value.trim();
    const { error } = await sb
      .from("app_settings")
      .upsert({ key: "giphy_api_key", value: key, updated_at: new Date().toISOString() });
    if (error) return alert("Fehler beim Speichern: " + error.message);
    settings.giphy_api_key = key;
    alert(key ? "✅ Giphy Live-Suche aktiviert! Alle können jetzt wie in Discord suchen." : "Giphy API Key entfernt.");
  });

  document.getElementById("admin-create-ranking").addEventListener("click", async () => {
    const title = document.getElementById("admin-ranking-title").value.trim();
    const description = document.getElementById("admin-ranking-desc").value.trim();
    if (!title) return alert("Bitte einen Titel eingeben.");
    const { error } = await sb.from("rankings").insert({ title, description, is_active: true, created_by: currentUser.id });
    if (error) alert(error.message);
    else {
      document.getElementById("admin-ranking-title").value = "";
      document.getElementById("admin-ranking-desc").value = "";
      alert("Neues Ranking veröffentlicht!");
    }
  });

  document.getElementById("admin-refresh-audit").addEventListener("click", loadAdminAudit);
  document.getElementById("admin-refresh-users")?.addEventListener("click", loadAdminUsers);

  document.getElementById("btn-audit-chat")?.addEventListener("click", () => {
    adminAuditMode = "chat";
    document.getElementById("btn-audit-chat").className = "text-xs px-3 py-1.5 rounded-xl btn-accent font-bold";
    document.getElementById("btn-audit-confessions").className = "text-xs px-3 py-1.5 rounded-xl surface-elevated border border-theme font-semibold";
    loadAdminAudit();
  });

  document.getElementById("btn-audit-confessions")?.addEventListener("click", () => {
    adminAuditMode = "confessions";
    document.getElementById("btn-audit-confessions").className = "text-xs px-3 py-1.5 rounded-xl btn-accent font-bold";
    document.getElementById("btn-audit-chat").className = "text-xs px-3 py-1.5 rounded-xl surface-elevated border border-theme font-semibold";
    loadAdminAudit();
  });

  document.getElementById("admin-save-class-pw")?.addEventListener("click", async () => {
    const input = document.getElementById("admin-class-pw-input");
    const newPw = input.value.trim();
    if (newPw.length < 3) return alert("Das neue Klassen-Passwort muss mindestens 3 Zeichen lang sein.");
    const { error } = await sb.rpc("admin_set_class_password", { new_pw: newPw });
    if (error) return alert("Fehler: " + error.message);
    input.value = "";
    alert(`✅ Neues Klassen-Passwort gesetzt: ${newPw}`);
  });

  document.getElementById("admin-save-announcement")?.addEventListener("click", async () => {
    const msg = document.getElementById("admin-announcement-input").value.trim();
    const { error } = await sb.from("app_settings").upsert({
      key: "admin_announcement",
      value: msg,
      updated_at: new Date().toISOString(),
    });
    if (error) return alert("Fehler: " + error.message);
    settings.admin_announcement = msg;
    renderSettingsUI();
  });

  document.getElementById("admin-clear-announcement")?.addEventListener("click", async () => {
    await sb.from("app_settings").upsert({
      key: "admin_announcement",
      value: "",
      updated_at: new Date().toISOString(),
    });
    settings.admin_announcement = "";
    renderSettingsUI();
  });

  document.getElementById("admin-broadcast-chat")?.addEventListener("click", async () => {
    const msg = document.getElementById("admin-announcement-input").value.trim();
    if (!msg) return alert("Bitte gib erst eine Durchsage ein.");
    await sendChatMessage({ content: `📢 ADMIN-DURCHSAGE: ${msg}`, isIcebreaker: true });
    alert("✅ Durchsage in den Chat gepostet!");
  });

  const ttModal = document.getElementById("timetable-modal");
  document.getElementById("btn-open-timetable")?.addEventListener("click", () => {
    renderTimetableModal();
    ttModal?.classList.remove("hidden");
  });
  document.getElementById("btn-close-timetable")?.addEventListener("click", () => {
    ttModal?.classList.add("hidden");
  });
  ttModal?.addEventListener("click", (e) => {
    if (e.target === ttModal) ttModal.classList.add("hidden");
  });

  document.getElementById("btn-sync-untis")?.addEventListener("click", async () => {
    const btn = document.getElementById("btn-sync-untis");
    const prev = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Synct...";
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/untis-sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({}),
      });
      const text = await res.text();
      let data = null;
      try { data = JSON.parse(text); } catch (_) {}
      if (!res.ok) {
        throw new Error(data?.error || data?.message || `HTTP ${res.status}: ${text.slice(0, 150)}`);
      }
      if (data && data.ok === false) throw new Error(data.error || "Untis-Fehler");
      await loadSettings();
      renderTimetableModal();
      alert("✅ Live-Stundenplan von WebUntis aktualisiert!");
    } catch (err) {
      alert("Untis-Sync fehlgeschlagen: " + (err.message || err));
    } finally {
      btn.disabled = false;
      btn.textContent = prev;
    }
  });

  // Zitate-Wall: Neues Zitat posten
  document.getElementById("btn-post-quote")?.addEventListener("click", async () => {
    if (isCurrentUserMuted()) return alert("Du bist aktuell im Timeout oder gesperrt.");
    const textEl = document.getElementById("quote-text-input");
    const byEl = document.getElementById("quote-said-by");
    const ctxEl = document.getElementById("quote-context");
    const quote_text = textEl.value.trim();
    const said_by = byEl.value.trim();
    const context = ctxEl.value.trim();
    if (!quote_text || !said_by) return alert("Bitte gib das Zitat und wer es gesagt hat ein!");

    const { data, error } = await sb
      .from("quotes")
      .insert({
        user_id: currentUser.id,
        submitted_by_name: getCurrentDisplayName(),
        quote_text,
        said_by,
        context: context || "",
      })
      .select("id,user_id,submitted_by_name,quote_text,said_by,context,created_at")
      .single();

    if (error) return alert("Zitat konnte nicht gespeichert werden: " + error.message);
    textEl.value = "";
    byEl.value = "";
    ctxEl.value = "";
    if (data && !quotes.some((q) => q.id === data.id)) {
      quotes.unshift(data);
      renderQuotes();
    }
  });

  // Offenes Ranking-System: Jeder kann ein eigenes Ranking starten
  document.getElementById("btn-user-create-ranking")?.addEventListener("click", async () => {
    if (isCurrentUserMuted()) return alert("Du bist aktuell im Timeout oder gesperrt.");
    const titleEl = document.getElementById("user-ranking-title");
    const descEl = document.getElementById("user-ranking-desc");
    const title = titleEl.value.trim();
    const description = descEl.value.trim();
    if (title.length < 3) return alert("Bitte gib eine Ranking-Frage ein (mind. 3 Zeichen).");

    const { data, error } = await sb
      .from("rankings")
      .insert({
        title,
        description,
        is_active: true,
        created_by: currentUser.id,
      })
      .select("id,title,description,is_active,created_by")
      .single();

    if (error) return alert("Ranking konnte nicht erstellt werden: " + error.message);
    titleEl.value = "";
    descEl.value = "";
    if (data && !rankings.some((r) => r.id === data.id)) {
      rankings.unshift(data);
      renderRankings();
      renderAdminRankings();
    }
  });

  // Soundboard Drawer (#7)
  const soundPanel = document.getElementById("soundboard-panel");
  document.getElementById("btn-open-soundboard")?.addEventListener("click", () => {
    soundPanel?.classList.toggle("hidden");
  });
  document.getElementById("btn-close-soundboard")?.addEventListener("click", () => {
    soundPanel?.classList.add("hidden");
  });
  document.querySelectorAll(".sound-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const soundId = btn.dataset.sound;
      if (!soundId || !SOUNDBOARD_SOUNDS[soundId]) return;
      playMemeSound(soundId, true);
      soundPanel?.classList.add("hidden");
      await sendChatMessage({ content: `[SOUND:${soundId}]` });
      scrollChatToBottom();
    });
  });

  // Chat-Suche (#8 — 0 Egress, rein lokal im DOM)
  const searchBar = document.getElementById("chat-search-bar");
  const searchInput = document.getElementById("chat-search-input");
  const searchCount = document.getElementById("chat-search-count");

  function applyChatSearchFilter() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const cards = document.querySelectorAll("#messages-container .msg-card");
    let matches = 0;
    cards.forEach((card) => {
      const hay = card.dataset.search || card.textContent.toLowerCase();
      const show = !q || hay.includes(q);
      card.classList.toggle("hidden", !show);
      if (show) matches++;
    });
    if (searchCount) {
      searchCount.textContent = q ? `${matches} Treffer` : "";
    }
  }

  document.getElementById("btn-open-chat-search")?.addEventListener("click", () => {
    if (!searchBar) return;
    const willOpen = searchBar.classList.contains("hidden");
    searchBar.classList.toggle("hidden", !willOpen);
    if (willOpen) {
      searchInput?.focus();
    } else {
      if (searchInput) searchInput.value = "";
      applyChatSearchFilter();
    }
  });
  document.getElementById("btn-close-chat-search")?.addEventListener("click", () => {
    searchBar?.classList.add("hidden");
    if (searchInput) searchInput.value = "";
    applyChatSearchFilter();
  });
  searchInput?.addEventListener("input", applyChatSearchFilter);

  // Angepinnte Nachricht (#8)
  document.getElementById("btn-jump-pinned")?.addEventListener("click", () => {
    const pinId = settings.pinned_message?.id;
    if (!pinId) return;
    const el = document.getElementById(`msg-${pinId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("ring-2", "ring-amber-400");
      setTimeout(() => el.classList.remove("ring-2", "ring-amber-400"), 1800);
    } else {
      alert(`📌 Angepinnte Nachricht von ${settings.pinned_message.sender}:\n\n${settings.pinned_message.text}`);
    }
  });
  document.getElementById("btn-unpin-message")?.addEventListener("click", adminUnpinMessage);

  // Zeichenbrett / Doodle Canvas & Meme-Generator initialisieren
  initDoodleCanvas();
  initMemeGenerator();
}

// ============================================================
// INITIALISIERUNG
// ============================================================
async function initAuthenticatedApp(session) {
  if (initializedUserId === session.user.id) return;
  initializedUserId = session.user.id;
  currentUser = session.user;

  try {
    await loadProfile();
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");

    bindAppListeners();
    // Nur das Nötigste beim Start laden (minimaler Egress!)
    await Promise.all([loadSettings(), loadClassMembers(), loadMessages()]);
    setupRealtime();
  } catch (err) {
    initializedUserId = null;
    await sb.auth.signOut();
    showAuthError("Profil konnte nicht geladen werden: " + (err.message || err));
  }
}

applyTheme(localStorage.getItem("chat_theme") || "theme-dark");
setupAuthUI();
updateBreakCountdown();
setInterval(updateBreakCountdown, 1000);
setInterval(() => {
  if (currentUser) pruneExpiredMessagesDom();
}, 60000);

sb.auth.onAuthStateChange((_event, session) => {
  if (session) {
    initAuthenticatedApp(session);
  } else {
    initializedUserId = null;
    currentUser = null;
    currentProfile = null;
    if (presenceChannel) sb.removeChannel(presenceChannel);
    if (dbChannel) sb.removeChannel(dbChannel);
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("auth-screen").classList.remove("hidden");
  }
});
