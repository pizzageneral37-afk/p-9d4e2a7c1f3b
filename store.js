/* Cordless Show v13 Shared Reactive Store
   Powers cross-portal logic between Reseller Portal, Client Portal, and Auth/Onboarding. */

const STORAGE_KEY = "cordless_v13_state_v1";

const DEFAULT_STATE = {
  reseller: {
    name: "Northstar Stream",
    ownerName: "David Chen",
    email: "david@northstarstream.tv",
    billingEmail: "billing@northstarstream.tv",
    telegram: "@northstar_tv",
    code: "NORTH-4821",
    daysBank: 4280,
  },
  activeClientId: "c1",
  clientPreviewOverride: null, // null | "active" | "expiring" | "expired"
  clients: [
    {
      id: "c1",
      username: "marcus_tv",
      firstName: "Marcus",
      lastName: "Vega",
      email: "marcus.vega@gmail.com",
      phone: "+1 415-890-2314",
      registered: "2026-09-12",
      daysLeft: 28,
      autoFill: { active: true, threshold: 5, addDays: 30 },
    },
    {
      id: "c2",
      username: "elena_stream",
      firstName: "Elena",
      lastName: "Rostova",
      email: "elena.rostova@outlook.com",
      phone: "+1 312-409-8821",
      registered: "2026-10-04",
      daysLeft: 4,
      autoFill: { active: false, threshold: 5, addDays: 30 },
    },
    {
      id: "c3",
      username: "sofia_living",
      firstName: "Sofia",
      lastName: "Lind",
      email: "sofia.lind@icloud.com",
      phone: "+46 70-442-1190",
      registered: "2026-07-02",
      daysLeft: 0,
      autoFill: { active: false, threshold: 3, addDays: 30 },
    },
    {
      id: "c4",
      username: "tariq_sports",
      firstName: "Tariq",
      lastName: "Mansour",
      email: "tariq.m@proton.me",
      phone: "+44 7700-900412",
      registered: "2026-11-15",
      daysLeft: 42,
      autoFill: { active: true, threshold: 7, addDays: 60 },
    },
    {
      id: "c5",
      username: "hannah_home",
      firstName: "Hannah",
      lastName: "Park",
      email: "hannah.park@gmail.com",
      phone: "+1 646-712-9034",
      registered: "2026-12-18",
      daysLeft: 14,
      autoFill: { active: false, threshold: 5, addDays: 30 },
    },
    {
      id: "c6",
      username: "devon_4k",
      firstName: "Devon",
      lastName: "Brooks",
      email: "devon.brooks@yahoo.com",
      phone: "+1 214-550-7741",
      registered: "2026-08-19",
      daysLeft: 118,
      autoFill: { active: true, threshold: 10, addDays: 90 },
    },
    {
      id: "c7",
      username: "carlos_family",
      firstName: "Carlos",
      lastName: "Mendez",
      email: "carlos.mendez@gmail.com",
      phone: "+1 305-881-6420",
      registered: "2026-12-26",
      daysLeft: 0,
      initial: true,
      autoFill: { active: false, threshold: 5, addDays: 30 },
    },
    {
      id: "c8",
      username: "nina_cinema",
      firstName: "Nina",
      lastName: "Kowalski",
      email: "nina.k@fastmail.com",
      phone: "+1 206-319-5502",
      registered: "2026-11-29",
      daysLeft: 6,
      autoFill: { active: true, threshold: 3, addDays: 30 },
    },
  ],
  ledger: [
    { id: "l1", date: "2026-12-27 14:18", client: "marcus_tv", action: "Add days", delta: -30, clientDelta: "+30d", balanceAfter: 4280, note: "Monthly renewal" },
    { id: "l2", date: "2026-12-26 21:05", client: "tariq_sports", action: "Auto-refill", delta: -60, clientDelta: "+60d", balanceAfter: 4310, note: "Triggered at 7d threshold" },
    { id: "l3", date: "2026-12-25 16:40", client: "hannah_home", action: "Deduct days", delta: 15, clientDelta: "-15d", balanceAfter: 4370, note: "Plan adjustment returned to bank" },
    { id: "l4", date: "2026-12-24 11:12", client: "Reseller Bank", action: "Crypto Top-Up", delta: 3000, clientDelta: "+3,000d", balanceAfter: 4355, note: "Order ORD-9402 (USDT TRC-20)" },
    { id: "l5", date: "2026-12-22 09:30", client: "devon_4k", action: "Add days", delta: -90, clientDelta: "+90d", balanceAfter: 1355, note: "Quarterly top-up" },
  ],
  purchases: [
    { id: "ORD-9402", date: "2026-12-24 11:12", days: 3000, rate: "$0.32/d", usd: "$960.00", network: "USDT (TRC-20)", status: "Confirmed" },
    { id: "ORD-9388", date: "2026-12-19 19:44", days: 1500, rate: "$0.38/d", usd: "$570.00", network: "BTC", status: "Confirming" },
    { id: "ORD-9341", date: "2026-12-12 08:20", days: 500, rate: "$0.45/d", usd: "$225.00", network: "USDT (ERC-20)", status: "Pending" },
    { id: "ORD-9290", date: "2026-12-06 15:02", days: 1500, rate: "$0.38/d", usd: "$570.00", network: "LTC", status: "Expired" },
    { id: "ORD-9214", date: "2026-11-29 22:11", days: 500, rate: "$0.45/d", usd: "$225.00", network: "USDT (TRC-20)", status: "Failed" },
  ],
  radar: [
    { id: "r1", title: "Dune: Prophecy (4K)", category: "Series", status: "Added", poster: "assets/t2.jpg" },
    { id: "r2", title: "Premier Sports UHD 2", category: "Live Channel", status: "In Review", poster: "assets/t6.jpg" },
    { id: "r3", title: "The Brutalist (2025)", category: "Movie", status: "Queued", poster: "assets/t9.jpg" },
  ],
  clientDevices: [
    { id: "d1", name: "Living Room FireStick 4K Max", app: "TIVImate 5.1", lastSeen: "Active now" },
    { id: "d2", name: "iPhone 16 Pro", app: "Startup Show", lastSeen: "2 hours ago" },
    { id: "d3", name: "Bedroom Android TV", app: "Flex IPTV", lastSeen: "Yesterday" },
  ],
  deviceRemovalsUsed: 0,
  clientSubHistory: [
    { date: "2026-12-27", action: "Added by Northstar Stream", days: "+30 days", status: "Completed" },
    { date: "2026-11-27", action: "Auto-refill by Northstar Stream", days: "+30 days", status: "Completed" },
    { date: "2026-10-28", action: "Added by Northstar Stream", days: "+30 days", status: "Completed" },
    { date: "2026-09-12", action: "Initial activation", days: "+45 days", status: "Completed" },
  ],
};

const WHOLESALE_TIERS = [
  { id: "t500", minDays: 500, days: 500, rate: 0.45, label: "Starter Pack", savings: "Base rate" },
  { id: "t1500", minDays: 1500, days: 1500, rate: 0.38, label: "Growth Pack", savings: "Save 16%" },
  { id: "t3000", minDays: 3000, days: 3000, rate: 0.32, label: "Pro Partner", savings: "Save 29%" },
  { id: "t5000", minDays: 5000, days: 5000, rate: 0.27, label: "Volume Desk", savings: "Save 40%" },
  { id: "t10000", minDays: 10000, days: 10000, rate: 0.22, label: "Enterprise", savings: "Save 51%" },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function resetState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveState(fresh);
  return fresh;
}

function getClientStatus(c) {
  if (c.initial && c.daysLeft === 0) return "Initial";
  if (c.daysLeft <= 0) return "Expired";
  if (c.daysLeft <= 7) return "Expiring";
  return "Active";
}

function getExpiryDate(daysLeft) {
  if (daysLeft <= 0) return "Expired";
  const base = new Date("2026-12-27T12:00:00Z");
  base.setUTCDate(base.getUTCDate() + Number(daysLeft));
  return base.toISOString().slice(0, 10);
}

function getTierForDays(days) {
  let matched = WHOLESALE_TIERS[0];
  for (const t of WHOLESALE_TIERS) {
    if (days >= t.minDays) matched = t;
  }
  return matched;
}

function nowStamp() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return "2026-12-27 " + hh + ":" + mm;
}

function showToast(msg) {
  let el = document.getElementById("cordless-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "cordless-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  showToast((label || "Copied") + " copied to clipboard");
}

function mountViewSwitcher(currentPage) {
  const wrap = document.createElement("div");
  wrap.className = "view-switcher";
  wrap.innerHTML = `
    <div class="view-switcher-menu" role="menu">
      <a href="index.html" class="${currentPage === 'home' ? 'current' : ''}"><span>Public Homepage</span><span>1</span></a>
      <a href="auth.html#login" class="${currentPage === 'login' ? 'current' : ''}"><span>Client Sign In</span><span>2</span></a>
      <a href="auth.html#register?ref=NORTH-4821" class="${currentPage === 'register' ? 'current' : ''}"><span>Invite Register</span><span>3</span></a>
      <a href="auth.html#apply" class="${currentPage === 'apply' ? 'current' : ''}"><span>Reseller Application</span><span>4</span></a>
      <a href="reseller.html" class="${currentPage === 'reseller' ? 'current' : ''}"><span>Reseller Portal</span><span>5</span></a>
      <a href="client.html" class="${currentPage === 'client' ? 'current' : ''}"><span>Client Portal</span><span>6</span></a>
      <button type="button" id="vs-reset-btn" style="border-top:1px solid rgba(255,255,255,0.08);margin-top:4px;padding-top:10px;color:#FFC462;">Reset Demo Data</button>
    </div>
    <button type="button" class="view-switcher-toggle" id="vs-toggle-btn">
      <span class="dot dot-mint"></span>
      <span>Switch View</span>
    </button>
  `;
  document.body.appendChild(wrap);
  const toggle = wrap.querySelector("#vs-toggle-btn");
  toggle.addEventListener("click", () => wrap.classList.toggle("open"));
  wrap.querySelector("#vs-reset-btn").addEventListener("click", () => {
    resetState();
    showToast("Demo data reset");
    setTimeout(() => window.location.reload(), 450);
  });
}

window.CordlessStore = {
  WHOLESALE_TIERS,
  loadState,
  saveState,
  resetState,
  getClientStatus,
  getExpiryDate,
  getTierForDays,
  nowStamp,
  showToast,
  copyText,
  mountViewSwitcher,
};
