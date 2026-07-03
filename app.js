const PASSWORD = "EMC2016";
const STORAGE_KEY = "emcCommandCenter.v1";
const DATE_MIN = "2026-07-01";
const DATE_MAX = "2036-07-01";
const RECOVERY_EMAIL = "subratadutta66666@gmail.com";

const pages = [
  ["dashboard", "Dashboard"],
  ["notification", "General Notification"],
  ["production", "Machinery Library"],
  ["stock", "Raw Material Stock"],
  ["formulation", "Formulation"],
  ["racktrack", "Rack Tracking"],
  ["activity", "Activity Log"],
  ["tomorrow", "Tomorrow's Plan"],
  ["ideas", "Suggestions"],
  ["grn", "Incoming / Outgoing GRN"],
  ["mesh", "Mesh Conversion"],
  ["audit", "Audit Log"]
];

const machineCategories = ["Sieving machine", "Grinding machine", "Blending machine", "Material handling equipments"];

const productSeeds = [
  ["FEBRIBRIDGE", "FBG"], ["AURABRIDGE XC", "ABG XC"], ["AURABRIDGE C", "ABG C"],
  ["BOREMAT C", "BMT C"], ["BOREMAT M", "BMT M"], ["AURACOAT XC 8", "ACXC 8"],
  ["AURACOAT XC 10", "ACXC 10"], ["AURACOAT XC 14", "ACXC 14"], ["AURACOAT C", "ACC"],
  ["AURACOAT MC", "ACMC"], ["AURACOAT M", "ACM"], ["AURACOAT F", "ACF"],
  ["AURACOAT UF", "ACUF"], ["AURAFIX UF", "AFUF"]
];

const meshSeed = [
  [3, 6730, 0.2650, 6.730], [4, 4760, 0.1870, 4.760], [5, 4000, 0.1570, 4.000],
  [6, 3360, 0.1320, 3.360], [7, 2830, 0.1110, 2.830], [8, 2380, 0.0937, 2.380],
  [10, 2000, 0.0787, 2.000], [12, 1680, 0.0661, 1.680], [14, 1410, 0.0555, 1.410],
  [16, 1190, 0.0469, 1.190], [18, 1000, 0.0394, 1.000], [20, 841, 0.0331, 0.841],
  [25, 707, 0.0280, 0.707], [30, 595, 0.0232, 0.595], [35, 500, 0.0197, 0.500],
  [40, 400, 0.0165, 0.400], [45, 354, 0.0138, 0.354], [50, 297, 0.0117, 0.297],
  [60, 250, 0.0098, 0.250], [70, 210, 0.0083, 0.210], [80, 177, 0.0070, 0.177],
  [100, 149, 0.0059, 0.149], [120, 125, 0.0049, 0.125], [140, 105, 0.0041, 0.105],
  [170, 88, 0.0035, 0.088], [200, 74, 0.0029, 0.074], [230, 63, 0.0024, 0.063],
  [270, 53, 0.0021, 0.053], [325, 44, 0.0017, 0.044], [400, 37, 0.0015, 0.037]
];

const stockSeeds = [
  ["UNP materials", "TNC raw grit", 50000], ["UNP materials", "MLP raw grit", 10000],
  ["UNP materials", "Fibre cnt TNC", 5000], ["UNP materials", "UNP ECR", 4000],
  ["UNP materials", "TNC 100#", 20000], ["LCM raw", "TNC 8/10#", 0],
  ["LCM raw", "TNC 10/14#", 0], ["LCM raw", "TNC 16/18#", 1200],
  ["LCM raw", "TNC 16/20", 400], ["LCM raw", "TNC 18/25#", 2000],
  ["LCM raw", "TNC 14/16#", 800], ["LCM raw", "TNC 20/25#", 1500],
  ["LCM raw", "TNC 25/30", 300], ["LCM raw", "TNC 30/40#", 3500],
  ["NIF raw", "RLP 40/200#", 4695], ["NIF raw", "UFDP", 12000]
];

const psdMeshDefault = ["8#", "10#", "14#", "18#", "30#", "40#", "60#", "Pan"];
const formulationReference = {
  title: "ACMC Formulation calculation and Stock Calculation",
  targetTotal: 26000,
  targetBatch: 1800,
  components: [
    { name: "Delta", stock: 15000, percent: 20, psd: { 50: 0.29, 60: 19.45, 70: 43.1, 80: 34.38, 100: 2.11, 120: 0.64, 200: 0, Pan: 0 } },
    { name: "CNC 60/120", stock: 3500, percent: 5, psd: { 50: 0, 60: 62, 70: 33, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "EMC 60/100", stock: 4500, percent: 15, psd: { 50: 0, 60: 8, 70: 58, 80: 34, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Imported Component", stock: 11000, percent: 6, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Delta 60/100#", stock: 0, percent: 0, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "CNC 60/120", stock: 0, percent: 0, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Walnut 60/80", stock: 2000, percent: 5, psd: { 50: 0, 60: 62, 70: 33, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "EMC Factory100-200", stock: 7000, percent: 15, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } },
    { name: "Poplar", stock: 5000, percent: 5, psd: { 50: 0, 60: 0, 70: 0, 80: 0, 100: 0, 120: 0, 200: 0, Pan: 0 } }
  ],
  meshes: [
    { mesh: 50, ideal: "<1.5" },
    { mesh: 60, ideal: "13-15" },
    { mesh: 70, ideal: "18-20" },
    { mesh: 80, ideal: "18-20" },
    { mesh: 100, ideal: "15-17" },
    { mesh: 120, ideal: "10-12" },
    { mesh: 200, ideal: "10-12" },
    { mesh: "Pan", ideal: "3-5" }
  ]
};

let state = migrateState(loadState());
let user = JSON.parse(sessionStorage.getItem("emcUser") || "null");
let activePage = "dashboard";
let sharedOnlineAvailable = true;
let rackState = { locations: [], pallets: [], activity: [], products: [] };
let rackView = "dashboard";
let sharedStateVersion = 0;
let liveSeq = 0;
let stateSyncTimer = null;
let liveInputTimer = null;
let applyingRemoteState = false;

function freshState() {
  const products = productSeeds.map(([name, short], idx) => ({
    id: id(), name, short, meshProduct: "", d90: "", d50: "", d10: "", targetKg: 2000,
    specs: psdMeshDefault.map((mesh, i) => ({ mesh, min: i < 2 ? 0 : "", max: i < 2 ? 10 : "", ideal: [2, 8, 24, 30, 10, 10, 8, 8][i] || 0 })),
    blend: defaultBlend(short),
    formulation: defaultFormulation(short)
  }));
  return {
    products,
    stockVariants: stockSeeds.map(([category, name, opening]) => ({ id: id(), category, name, rawOf: "", psd: {}, opening })),
    stockDays: {},
    machines: [
      { id: id(), name: "CFS 1", screens: 2 },
      { id: id(), name: "MTR 2", screens: 3 },
      { id: id(), name: "MTR 1", screens: 3 }
    ],
    machineDays: {},
    breakdowns: {},
    activity: {},
    ideas: [],
    grn: [],
    mesh: meshSeed.map(([mesh, microns, inches, millimeters]) => ({ id: id(), mesh, microns, inches, millimeters })),
    skm: { text: "General notice: Add staff leave, visitor, safety, dispatch, or urgent plant information here.", receipts: [] },
    formulationHistory: [],
    format: { size: "14", color: "#12211a", style: "normal" },
    audit: [],
    online: {}
  };
}

function defaultFormulation(short) {
  const clone = JSON.parse(JSON.stringify(formulationReference));
  clone.title = `${short} Formulation calculation and Stock Calculation`;
  clone.components = clone.components.map(c => ({ id: id(), ...c }));
  return clone;
}

function migrateState(existing) {
  const s = existing || freshState();
  s.products ||= [];
  s.stockVariants ||= [];
  s.stockDays ||= {};
  s.machines ||= [];
  s.machines = s.machines.map(m => ({ ...m, category: normalizeMachineCategory(m.category || "Sieving machine") }));
  s.machineDays ||= {};
  s.breakdowns ||= {};
  s.activity ||= {};
  s.ideas ||= [];
  s.ideas = s.ideas.map(i => ({ details: "", attachmentName: "", attachmentData: "", ...i }));
  s.grn ||= [];
  s.mesh ||= meshSeed.map(([mesh, microns, inches, millimeters]) => ({ id: id(), mesh, microns, inches, millimeters }));
  s.skm ||= { text: "SKM instruction: Keep PSD updated for every produced batch and verify closing stock before shift handover.", receipts: [] };
  if (String(s.skm.text || "").startsWith("SKM instruction:")) {
    s.skm.text = "General notice: Add staff leave, visitor, safety, dispatch, or urgent plant information here.";
    s.skm.receipts = [];
  }
  s.audit ||= [];
  s.formulationHistory ||= [];
  s.format ||= { size: "14", color: "#12211a", style: "normal" };
  s.online ||= {};
  s.products.forEach(p => {
    p.formulation ||= defaultFormulation(p.short || p.name || "Product");
    p.formulation.components ||= defaultFormulation(p.short || p.name).components;
    p.formulation.meshes ||= defaultFormulation(p.short || p.name).meshes;
  });
  stockSeeds.forEach(([category, name, opening], i) => {
    const existing = s.stockVariants.find(v => v.category === category && v.name === name) || s.stockVariants[i];
    if (existing && !existing.name) {
      existing.category = category;
      existing.name = name;
      existing.opening = existing.opening || opening;
    }
    if (!s.stockVariants.some(v => v.category === category && v.name === name)) {
      s.stockVariants.push({ id: id(), category, name, rawOf: "", psd: {}, opening });
    }
  });
  s.machines.forEach(m => {
    m.outputs ||= "";
    m.outputNames ||= Array.from({ length: Number(m.screens || 1) + 1 }, (_, i) => `Output ${i + 1}`);
    m.photo ||= "";
    m.currentSetup ||= Array(m.screens || 1).fill("").join(", ");
    m.spares ||= [
      { id: id(), part: "Screen clamp", specification: "", stock: 0, reorder: 2 },
      { id: id(), part: "Bearing", specification: "", stock: 0, reorder: 1 }
    ];
    m.spares.forEach(s => s.specification ||= "");
  });
  return s;
}

function defaultBlend(productShort) {
  const materials = ["TNC 10/14#", "TNC 16/20", "TNC 20/25#", "TNC 30/40#", "RLP 40/200#"];
  return materials.map((name, i) => ({
    id: id(), name, stock: stockSeeds.find(s => s[1] === name)?.[2] || 1000,
    percent: [25, 25, 20, 15, 15][i],
    psd: psdMeshDefault.reduce((acc, mesh, j) => {
      acc[mesh] = Math.max(0, Math.min(100, ([0, 5, 20, 30, 20, 15, 8, 2][j] || 0) + i * (j % 3)));
      return acc;
    }, {})
  }));
}

function id() { return Math.random().toString(36).slice(2, 10); }
function today() { return new Date().toISOString().slice(0, 10); }
function clampDate(value) { return value < DATE_MIN ? DATE_MIN : value > DATE_MAX ? DATE_MAX : value; }
function money(n) { return `${Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 1 })} kg`; }
function saveState(options = {}) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!options.localOnly && !applyingRemoteState) scheduleSharedStateSync();
}
function loadState() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || freshState(); }
function q(sel) { return document.querySelector(sel); }
function qa(sel) { return [...document.querySelectorAll(sel)]; }
function apiPath(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (location.protocol === "file:") return `http://127.0.0.1:8891${normalized}`;
  return normalized;
}

function isEditableElement(element = document.activeElement) {
  return !!element && ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName);
}

function scheduleSharedStateSync() {
  if (!user) return;
  clearTimeout(stateSyncTimer);
  stateSyncTimer = setTimeout(syncSharedState, 900);
}

async function syncSharedState() {
  if (!user) return;
  try {
    const response = await fetch(apiPath("/api/app-state"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ by: user.name, state })
    });
    if (!response.ok) throw new Error("state sync failed");
    const data = await response.json();
    sharedStateVersion = Math.max(sharedStateVersion, Number(data.version || 0));
  } catch (error) {
    // Local saving still works if shared sync is temporarily unavailable.
  }
}

async function loadSharedStateOnce() {
  try {
    const response = await fetch(apiPath("/api/app-state"), { cache: "no-store" });
    if (!response.ok) throw new Error("shared state unavailable");
    const data = await response.json();
    sharedStateVersion = Number(data.version || 0);
    if (data.state && Object.keys(data.state).length) {
      applyingRemoteState = true;
      state = migrateState(data.state);
      saveState({ localOnly: true });
      applyingRemoteState = false;
      render();
    } else {
      syncSharedState();
    }
  } catch (error) {
    // Continue with local state.
  }
}

async function pollSharedState() {
  if (!user) return;
  try {
    const response = await fetch(apiPath("/api/app-state"), { cache: "no-store" });
    if (!response.ok) throw new Error("shared state unavailable");
    const data = await response.json();
    const version = Number(data.version || 0);
    if (data.state && version > sharedStateVersion) {
      sharedStateVersion = version;
      if (!isEditableElement()) {
        applyingRemoteState = true;
        state = migrateState(data.state);
        saveState({ localOnly: true });
        applyingRemoteState = false;
        render();
      } else {
        showLiveActivity([{ by: "System", area: "Shared update", field: "Saved changes", value: "New saved data is available. It will refresh after you finish typing." }]);
      }
    }
  } catch (error) {
    // Shared state polling is best-effort.
  } finally {
    setTimeout(pollSharedState, 2500);
  }
}

async function broadcastLiveEdit(event) {
  if (!user || !event) return;
  try {
    const response = await fetch(apiPath("/api/live"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, by: user.name, ...event })
    });
    if (response.ok) {
      const data = await response.json();
      liveSeq = Math.max(liveSeq, Number(data.seq || 0));
    }
  } catch (error) {
    // Live typing is best-effort.
  }
}

async function pollLiveEvents() {
  if (!user) return;
  try {
    const response = await fetch(apiPath(`/api/live?since=${liveSeq}`), { cache: "no-store" });
    if (!response.ok) throw new Error("live unavailable");
    const data = await response.json();
    liveSeq = Math.max(liveSeq, Number(data.seq || 0));
    const events = (data.events || []).filter(event => event.userId !== user.id);
    if (events.length) showLiveActivity(events.slice(-4));
  } catch (error) {
    // Continue silently.
  } finally {
    setTimeout(pollLiveEvents, 1000);
  }
}

function startCollaboration() {
  loadSharedStateOnce();
  pollSharedState();
  pollLiveEvents();
}

function showLiveActivity(events) {
  const bar = q("#liveActivityBar");
  if (!bar || !events.length) return;
  bar.classList.remove("hidden");
  bar.innerHTML = events.map(event => `<div><strong>${escapeHtml(event.by || "Someone")}</strong> is editing <b>${escapeHtml(event.area || event.page || "the app")}</b>${event.field ? `: ${escapeHtml(event.field)}` : ""}${event.value ? ` = <span>${escapeHtml(event.value)}</span>` : ""}</div>`).join("");
  clearTimeout(showLiveActivity.timer);
  showLiveActivity.timer = setTimeout(() => bar.classList.add("hidden"), 7000);
}

function audit(action, target, detail) {
  const entry = { id: id(), at: new Date().toISOString(), by: user?.name || "Unknown", action, target, detail };
  state.audit.unshift(entry);
  state.audit = state.audit.slice(0, 500);
  saveState();
  postSharedAudit(entry);
}

async function postSharedAudit(entry) {
  try {
    const response = await fetch(apiPath("/api/audit"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
    if (!response.ok) throw new Error("audit API unavailable");
    const data = await response.json();
    mergeAudit(data.audit || (data.entry ? [data.entry] : []));
  } catch (error) {
    // Local audit remains available when the shared server is offline.
  }
}

async function refreshSharedAudit(renderAfter = false) {
  try {
    const response = await fetch(apiPath("/api/audit"), { cache: "no-store" });
    if (!response.ok) throw new Error("audit API unavailable");
    const data = await response.json();
    mergeAudit(data.audit || []);
    saveState();
    if (activePage === "audit") paintAuditRows();
    if (activePage === "dashboard" && q("#recentAudit")) paintRecentAudit();
    if (renderAfter) render();
  } catch (error) {
    // Keep local audit visible if server audit cannot be reached.
  }
}

function mergeAudit(records) {
  const byId = new Map(state.audit.map(item => [item.id, item]));
  records.forEach(item => {
    if (item?.id) byId.set(item.id, item);
  });
  state.audit = [...byId.values()].sort((a, b) => String(b.at || "").localeCompare(String(a.at || ""))).slice(0, 1000);
}

function requireUser() {
  if (!user) return false;
  q("#loginView").classList.add("hidden");
  q("#appView").classList.remove("hidden");
  q("#userBadge").textContent = `${user.name} signed in`;
  refreshSharedAudit(false);
  heartbeat();
  startCollaboration();
  return true;
}

function init() {
  setDateLimits();
  q("#loginBtn").onclick = login;
  q("#logoutBtn").onclick = logout;
  q("#exportBtn").onclick = exportData;
  q("#printPageBtn").onclick = printCurrentPage;
  q("#masterSearch").oninput = render;
  bindFormatControls();
  q("#clearSearchBtn").onclick = () => { q("#masterSearch").value = ""; q("#auditFilter").value = ""; render(); };
  buildNav();
  bindActions();
  if (requireUser()) render();
}

function setDateLimits() {
  qa('input[type="date"]').forEach(input => {
    input.min = DATE_MIN;
    input.max = DATE_MAX;
    input.value = clampDate(today());
  });
}

function login() {
  const name = q("#loginName").value.trim();
  const pass = q("#loginPassword").value;
  if (!name || pass !== PASSWORD) {
    q("#loginError").textContent = `Enter your name and the correct password. Recovery email: ${RECOVERY_EMAIL}`;
    return;
  }
  user = { id: id(), name, loginAt: new Date().toISOString() };
  sessionStorage.setItem("emcUser", JSON.stringify(user));
  audit("login", "access", "Secure link opened");
  requireUser();
  render();
}

function logout() {
  if (user) delete state.online[user.id];
  saveState();
  sessionStorage.removeItem("emcUser");
  location.reload();
}

async function heartbeat() {
  if (!user) return;
  try {
    const res = await fetch(apiPath("/api/online"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, name: user.name })
    });
    if (!res.ok) throw new Error("online API unavailable");
    const data = await res.json();
    state.online = data.online || {};
    sharedOnlineAvailable = true;
    refreshSharedAudit(false);
  } catch (err) {
    sharedOnlineAvailable = false;
    state.online[user.id] = { name: user.name, at: Date.now() };
    for (const [key, entry] of Object.entries(state.online)) {
      if (Date.now() - entry.at > 90000) delete state.online[key];
    }
    saveState();
  }
  renderOnline();
  setTimeout(heartbeat, 20000);
}

function buildNav() {
  q("#nav").innerHTML = pages.map(([key, label]) => `<button data-page="${key}">${label}</button>`).join("");
  q("#nav").onclick = e => {
    const btn = e.target.closest("button[data-page]");
    if (!btn) return;
    activePage = btn.dataset.page;
    render();
  };
}

function bindActions() {
  q("#machineSelect").onchange = renderProduction;
  q("#addMachineBtn").onclick = addMachine;
  q("#saveMachineBtn").onclick = saveMachineLibrary;
  q("#addSpareBtn").onclick = addSpare;
  q("#addBreakdownBtn").onclick = addBreakdown;
  q("#stockDate").onchange = renderStock;
  q("#stockCategory").onchange = renderStock;
  q("#addVariantBtn").onclick = addVariant;
  q("#saveStockBtn").onclick = saveStockDay;
  q("#refreshRackBtn").onclick = () => loadRackTrack(true);
  q("#addRackPalletBtn").onclick = () => openRackPalletForm();
  q("#cancelRackPalletBtn").onclick = closeRackPalletForm;
  q("#rackPalletForm").onsubmit = saveRackPalletFromForm;
  q("#rackPalletPackaging").onchange = updateRackPackagingFields;
  q("#rackPalletWeight").onchange = updateRackPackagingFields;
  q("#rackPalletSackWeight").oninput = updateRackPackagingFields;
  q("#rackPalletSackCount").oninput = updateRackPackagingFields;
  qa("[data-rack-view]").forEach(btn => btn.onclick = () => {
    rackView = btn.dataset.rackView;
    renderRackTrackPanels();
  });
  q("#rackSearch").oninput = renderRackTrackPanels;
  q("#rackProductFilter").onchange = renderRackTrackPanels;
  q("#rackStatusFilter").onchange = renderRackTrackPanels;
  q("#productSelect").onchange = handleProductFormulationChoice;
  q("#addProductBtn").onclick = addProduct;
  q("#addBlendMaterialBtn").onclick = addBlendMaterial;
  q("#addMeshTopBtn").onclick = addMeshRow;
  q("#autoBlendBtn").onclick = autoBlend;
  q("#newFormulationBtn").onclick = makeNewFormulation;
  q("#saveFormulationBtn").onclick = saveProduct;
  q("#exportFormulationBtn").onclick = exportCurrentFormulation;
  q("#activityDate").onchange = renderActivity;
  q("#addActivityRowBtn").onclick = addActivityRow;
  q("#saveActivityBtn").onclick = saveActivity;
  q("#planDate").onchange = renderTomorrow;
  q("#addPlanRowBtn").onclick = addPlanRow;
  q("#savePlanBtn").onclick = saveTomorrow;
  q("#addIdeaBtn").onclick = addIdea;
  q("#saveIdeasBtn").onclick = saveIdeas;
  q("#saveSkmBtn").onclick = saveSkm;
  q("#addGrnBtn").onclick = addGrn;
  q("#saveGrnBtn").onclick = saveGrn;
  const saveMeshBtn = q("#saveMeshBtn");
  if (saveMeshBtn) saveMeshBtn.onclick = saveMesh;
  q("#auditFilter").onchange = renderAudit;
  q("#dashDate").onchange = renderDashboard;
}

function bindFormatControls() {
  applyFormatControls();
  q("#fontSizeControl").value = state.format.size || "14";
  q("#fontColorControl").value = state.format.color || "#12211a";
  q("#fontStyleControl").value = state.format.style || "normal";
  ["#fontSizeControl", "#fontColorControl", "#fontStyleControl"].forEach(selector => {
    q(selector).onchange = () => {
      state.format = {
        size: q("#fontSizeControl").value,
        color: q("#fontColorControl").value,
        style: q("#fontStyleControl").value
      };
      applyFormatControls();
      saveState();
    };
  });
}

function applyFormatControls() {
  const fmt = state.format || {};
  document.documentElement.style.setProperty("--edit-font-size", `${fmt.size || 14}px`);
  document.documentElement.style.setProperty("--edit-color", fmt.color || "#12211a");
  document.documentElement.style.setProperty("--edit-font-style", String(fmt.style || "").includes("italic") ? "italic" : "normal");
  document.documentElement.style.setProperty("--edit-font-weight", String(fmt.style || "").includes("bold") ? "800" : "400");
}

function render() {
  qa(".page").forEach(p => p.classList.toggle("active", p.id === activePage));
  qa("#nav button").forEach(b => b.classList.toggle("active", b.dataset.page === activePage));
  q("#pageTitle").textContent = pages.find(p => p[0] === activePage)?.[1] || "Dashboard";
  renderOnline();
  renderDashboard();
  if (activePage === "production") renderProduction();
  if (activePage === "stock") renderStock();
  if (activePage === "formulation") renderFormulation();
  if (activePage === "racktrack") renderRackTrack();
  if (activePage === "activity") renderActivity();
  if (activePage === "tomorrow") renderTomorrow();
  if (activePage === "notification") renderNotification();
  if (activePage === "ideas") renderIdeas();
  if (activePage === "grn") renderGrn();
  if (activePage === "mesh") renderMesh();
  if (activePage === "audit") renderAudit();
  renderMasterSearch();
}

function renderOnline() {
  const online = Object.values(state.online).filter(x => Date.now() - x.at < 90000);
  q("#onlineUsers").textContent = `${online.length} online`;
  q("#onlineList").innerHTML = online.map(x => `<span class="chip">${escapeHtml(x.name)}</span>`).join("") || "<p>No active users.</p>";
  if (!sharedOnlineAvailable) q("#onlineList").innerHTML += `<p class="muted-note">Shared online list works after Railway deployment.</p>`;
}

function renderDashboard() {
  const date = q("#dashDate").value || clampDate(today());
  const allRows = state.stockVariants.map(v => stockRowFor(v, date));
  const total = allRows.reduce((sum, row) => sum + row.closing, 0);
  const low = allRows.filter(row => row.closing < 1000).length;
  const machineAttention = state.machines.filter(m => machineRisk(m).level !== "Stable").length;
  q("#metricStock").textContent = money(total);
  q("#metricLow").textContent = low;
  q("#metricMachines").textContent = machineAttention;
  q("#metricIdeas").textContent = state.ideas.filter(i => i.status !== "Approved").length;
  const receipt = state.skm.receipts.find(r => r.userId === user?.id);
  q("#skmNotice").innerHTML = `${escapeHtml(state.skm.text)}<small>${receipt ? `Read by you on ${new Date(receipt.at).toLocaleString()}` : '<button id="markReadBtn" class="ghost">Mark as read</button>'}</small>`;
  const mark = q("#markReadBtn");
  if (mark) mark.onclick = markSkmRead;
  const machines = state.machines.map(m => `${m.name}: ${cleanSetup(m.currentSetup) || "No current setup"} (${machineRisk(m).level})`);
  q("#dashSummary").innerHTML = [
    `<div class="summary-item"><strong>${date}</strong><br>Total variants: ${state.stockVariants.length}; low stock: ${low}</div>`,
    `<div class="summary-item"><strong>Machinery library</strong><br>${machines.join("<br>") || "No machinery saved."}</div>`
  ].join("");
  const currentDay = today();
  q("#dashTodayActivity").innerHTML = dashboardActivityHtml(currentDay, "work", "No activity log saved for today.");
  q("#dashTomorrowPlan").innerHTML = dashboardActivityHtml(dateOffset(currentDay, 1), "plan", "No tomorrow plan saved.");
  paintRecentAudit();
}

function paintRecentAudit() {
  q("#recentAudit").innerHTML = state.audit.slice(0, 5).map(a => `<div class="summary-item"><strong>${escapeHtml(a.action)}</strong> ${escapeHtml(a.target)}<br>${escapeHtml(a.by)} - ${new Date(a.at).toLocaleString()}</div>`).join("") || "<p>No audit yet.</p>";
}

function dashboardActivityHtml(date, type, emptyText) {
  const rows = (state.activity[`${date}|All`]?.[type] || []).filter(r => String(r.text || "").trim());
  return rows.slice(0, 6).map(r => `<div class="summary-item"><strong>${escapeHtml(r.shift || "")} - ${escapeHtml(r.person || "")}</strong><br>${escapeHtml(r.text || "")}</div>`).join("") || `<p>${emptyText}</p>`;
}

function dateOffset(date, days) {
  const d = new Date(`${date}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function renderProduction() {
  const selected = q("#machineSelect").value;
  q("#machineSelect").innerHTML = state.machines.map(m => `<option value="${m.id}">${escapeHtml(m.name)}</option>`).join("");
  if (selected && state.machines.some(m => m.id === selected)) q("#machineSelect").value = selected;
  const machine = state.machines.find(m => m.id === q("#machineSelect").value) || state.machines[0];
  if (!machine) return;
  q("#machineSelect").value = machine.id;
  const risk = machineRisk(machine);
  const category = machine.category || "Sieving machine";
  const isSieving = category === "Sieving machine";
  q("#machineLibrary").innerHTML = `
    <div class="inline-grid">
      <label>Machine name<input id="machineName" value="${escapeAttr(machine.name)}"></label>
      <label>Machine category<select id="machineCategory">${machineCategories.map(c => `<option ${category === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
      <label>Machine photograph link<input id="machinePhoto" value="${escapeAttr(machine.photo || "")}" placeholder="Photo file name or link"></label>
      <label>Upload machine photo<input id="machinePhotoUpload" type="file" accept="image/*"></label>
    </div>
    <div class="machine-profile">${machine.photo ? `<img class="machine-photo" src="${escapeAttr(machine.photo)}" alt="${escapeAttr(machine.name)} photograph">` : `<div class="photo-placeholder">Add machine picture</div>`}<strong>${escapeHtml(machine.name)}</strong></div>
    ${isSieving ? `<div id="screenSetupBox" class="output-box">
      <div class="inline-grid">
        <label>Number of screens<input id="machineScreens" type="number" min="0" value="${machine.screens ?? ""}" placeholder="Example: 2"></label>
        <label>Current screen setup<input id="machineCurrentSetup" value="${escapeAttr(machine.currentSetup || "")}" placeholder="Example: 10/14#, 16/20#"></label>
      </div>
      <strong>${Number(machine.screens || 0)} screens installed = ${Number(machine.screens || 0) + 1} outputs</strong>
      <div id="machineOutputs">${outputInputs(machine).join("")}</div>
    </div>` : `<div id="screenSetupBox" class="output-box muted-box"><strong>No screen setup required for ${escapeHtml(category)}.</strong></div>`}
    <div class="machine-health ${risk.level.toLowerCase()}"><strong>${risk.level}</strong><span>${escapeHtml(risk.reason)}</span></div>
    <label>Machine notes<textarea id="machineNotes" rows="5" placeholder="Capacity, operating limits, preventive maintenance notes">${escapeHtml(machine.notes || "")}</textarea></label>`;
  q("#machineCategory").onchange = () => saveMachineLibrary(false);
  q("#spareParts").innerHTML = `<thead><tr><th>Order</th><th>Spare part name</th><th>Spare specification</th><th>Qty available</th><th>Minimum stock</th><th>Delete</th></tr></thead><tbody>${(machine.spares || []).map(spare => `<tr data-spare="${spare.id}">
    <td><input data-spare-field="order" type="number" value="${spare.order || ""}" placeholder="Order"></td>
    <td><input data-spare-field="part" value="${escapeAttr(spare.part || "")}" placeholder="Enter spare part name"></td>
    <td><input data-spare-field="specification" value="${escapeAttr(spare.specification || "")}" placeholder="Size, type, rating, make, drawing no."></td>
    <td><input data-spare-field="stock" type="number" value="${spare.stock || 0}" placeholder="Qty available"></td>
    <td><input data-spare-field="reorder" type="number" value="${spare.reorder || 0}" placeholder="Minimum stock"></td>
    <td><button data-delete-spare="${spare.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
  q("#breakdownHistory").innerHTML = (state.breakdowns[machine.id] || []).map(b => `<div class="breakdown-card" data-breakdown="${b.id}">
    <div class="inline-grid">
      <label>Date<input data-break-field="date" type="date" value="${b.date || today()}"></label>
      <label>Hours lost<input data-break-field="hours" type="number" step="0.1" value="${b.hours || ""}"></label>
      <label>Photograph / file note<input data-break-field="photo" value="${escapeAttr(b.photo || "")}" placeholder="Photo filename or link"></label>
      <label>Status<select data-break-field="status"><option ${b.status === "Open" ? "selected" : ""}>Open</option><option ${b.status === "Closed" ? "selected" : ""}>Closed</option></select></label>
    </div>
    <label>Breakdown details report<textarea data-break-field="details" rows="4" placeholder="Cause, repair work, parts used, prevention">${escapeHtml(b.details || "")}</textarea></label>
    <button data-delete-breakdown="${b.id}" class="ghost">Delete breakdown</button>
  </div>`).join("") || "<p>No breakdown history recorded for this machine.</p>";
}

function outputInputs(machine) {
  if ((machine.category || "Sieving machine") !== "Sieving machine") return [];
  const count = Number(machine.screens || 0) + 1;
  const names = Array.isArray(machine.outputNames) ? machine.outputNames : String(machine.outputs || "").split(",").map(s => s.trim());
  return Array.from({ length: count }, (_, i) => `<label>Output ${i + 1}<input data-output-index="${i}" value="${escapeAttr(names[i] || "")}" placeholder="Output ${i + 1} name"></label>`);
}

function normalizeMachineCategory(value) {
  const text = String(value || "").trim();
  const numberMap = { "1": "Sieving machine", "2": "Grinding machine", "3": "Blending machine", "4": "Material handling equipments" };
  if (numberMap[text]) return numberMap[text];
  return machineCategories.find(c => c.toLowerCase() === text.toLowerCase()) || "Sieving machine";
}

function addMachine() {
  const name = prompt("Machinery name");
  if (!name) return;
  const categoryInput = prompt("Machine category: 1 Sieving machine / 2 Grinding machine / 3 Blending machine / 4 Material handling equipments", "Sieving machine") || "Sieving machine";
  const category = normalizeMachineCategory(categoryInput);
  const screens = category === "Sieving machine" ? Number(prompt("How many screens can be installed? Keep blank if not decided.", "") || 0) : 0;
  state.machines.push({ id: id(), name, category, screens, currentSetup: "", outputs: "", outputNames: category === "Sieving machine" ? Array.from({ length: screens + 1 }, (_, i) => `Output ${i + 1}`) : [], photo: "", spares: [], notes: "" });
  audit("add", "machinery", name);
  saveState();
  renderProduction();
}

function saveMachineLibrary(doAudit = true) {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  if (!machine) return;
  machine.name = q("#machineName").value.trim();
  machine.category = q("#machineCategory").value;
  if (machine.category === "Sieving machine") {
    machine.screens = Number(q("#machineScreens")?.value || 0);
    machine.currentSetup = q("#machineCurrentSetup")?.value.trim() || "";
    machine.outputNames = qa("[data-output-index]").map(i => i.value.trim());
    machine.outputs = machine.outputNames.filter(Boolean).join(", ");
  } else {
    machine.screens = 0;
    machine.currentSetup = "";
    machine.outputNames = [];
    machine.outputs = "";
  }
  machine.photo = q("#machinePhoto").value.trim();
  machine.notes = q("#machineNotes").value.trim();
  machine.spares = qa("[data-spare]").map(row => ({ id: row.dataset.spare, ...readSmallRow(row, "spareField") })).sort((a, b) => Number(a.order || 999) - Number(b.order || 999));
  state.breakdowns[machine.id] = qa("[data-breakdown]").map(row => ({ id: row.dataset.breakdown, ...readSmallRow(row, "breakField") }));
  if (doAudit) audit("save", "machinery library", machine.name);
  saveState();
  render();
}

function addSpare() {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  machine.spares ||= [];
  machine.spares.push({ id: id(), order: (machine.spares.length || 0) + 1, part: "", specification: "", stock: 0, reorder: 0 });
  saveState();
  renderProduction();
}

function addBreakdown() {
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  state.breakdowns[machine.id] ||= [];
  state.breakdowns[machine.id].unshift({ id: id(), date: today(), hours: "", photo: "", status: "Open", details: "" });
  audit("add", "breakdown", machine.name);
  saveState();
  renderProduction();
}

function machineRisk(machine) {
  const breakdowns = state.breakdowns[machine.id] || [];
  const recent = breakdowns.filter(b => b.date && daysBetween(b.date, today()) <= 90).length;
  const lowSpares = (machine.spares || []).filter(s => Number(s.stock || 0) <= Number(s.reorder || 0)).length;
  if (recent >= 3) return { level: "Fragile", reason: `${recent} breakdowns in last 90 days. Review preventive maintenance urgently.` };
  if (lowSpares) return { level: "Attention", reason: `${lowSpares} spare part(s) at or below minimum stock.` };
  return { level: "Stable", reason: "Breakdown history and spare stock look acceptable." };
}

function daysBetween(a, b) {
  return Math.abs((new Date(b) - new Date(a)) / 86400000);
}

function cleanSetup(value) {
  const cleaned = String(value || "").split(",").map(v => v.trim()).filter(Boolean).join(", ");
  return cleaned;
}

function renderStock() {
  const categories = [...new Set(state.stockVariants.map(v => v.category))];
  const selected = q("#stockCategory").value;
  q("#stockCategory").innerHTML = categories.map(c => `<option>${escapeHtml(c)}</option>`).join("");
  const category = categories.includes(selected) ? selected : categories[0];
  q("#stockCategory").value = category;
  const date = q("#stockDate").value;
  const rows = state.stockVariants.filter(v => v.category === category).map(v => stockRowFor(v, date));
  q("#stockTable").innerHTML = `<thead><tr>${["Product name","Raw material of","Opening","Day production","Night production","Cumulative","Conspt D/S","Conspt N/S","Closing","D90","D50","D10","Remarks","QR code","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(stockRowHtml).join("")}</tbody>`;
}

function stockRowFor(variant, date) {
  const day = state.stockDays[date]?.[variant.id] || {};
  const opening = day.opening !== undefined ? Number(day.opening) : previousClosing(variant, date);
  const dayProd = Number(day.dayProd || 0);
  const nightProd = Number(day.nightProd || 0);
  const consDay = Number(day.consDay || 0);
  const consNight = Number(day.consNight || 0);
  const cumulative = opening + dayProd + nightProd;
  const closing = cumulative - consDay - consNight;
  return { ...variant, ...day, name: day.name || variant.name, rawOf: day.rawOf || variant.rawOf, opening, dayProd, nightProd, consDay, consNight, cumulative, closing };
}

function previousClosing(variant, date) {
  const dates = Object.keys(state.stockDays).filter(d => d < date).sort();
  const prev = dates.reverse().find(d => state.stockDays[d]?.[variant.id]);
  if (prev) return stockRowFor(variant, prev).closing;
  return Number(variant.opening || 0);
}

function stockRowHtml(r) {
  const cls = r.closing < 1000 ? "low" : "ok";
  return `<tr data-variant="${r.id}">
    <td><input data-field="name" value="${escapeAttr(r.name)}"></td>
    <td><input data-field="rawOf" value="${escapeAttr(r.rawOf || "")}"></td>
    <td><input data-field="opening" type="number" value="${r.opening}"></td>
    <td><input data-field="dayProd" type="number" value="${r.dayProd}"></td>
    <td><input data-field="nightProd" type="number" value="${r.nightProd}"></td>
    <td data-calc="cumulative">${r.cumulative.toFixed(1)}</td>
    <td><input data-field="consDay" type="number" value="${r.consDay}"></td>
    <td><input data-field="consNight" type="number" value="${r.consNight}"></td>
    <td data-calc="closing" class="${cls}">${r.closing.toFixed(1)}</td>
    <td><input data-field="d90" type="number" value="${r.d90 || ""}"></td>
    <td><input data-field="d50" type="number" value="${r.d50 || ""}"></td>
    <td><input data-field="d10" type="number" value="${r.d10 || ""}"></td>
    <td><input data-field="remarks" value="${escapeAttr(r.remarks || "")}"></td>
    <td><div class="qr-cell"><button data-see-qr="${r.id}" class="ghost qr-btn" type="button">See QR code</button><button data-download-qr="${r.id}" class="ghost qr-btn" type="button">Download</button></div></td>
    <td><button data-delete-variant="${r.id}" class="ghost">Delete</button></td>
  </tr>`;
}

function addVariant() {
  const category = q("#stockCategory").value || "LCM raw";
  state.stockVariants.push({ id: id(), category, name: "New material", rawOf: "", psd: {}, opening: 0 });
  audit("add", "stock variant", category);
  saveState();
  renderStock();
}

function saveStockDay(doAudit = true) {
  const date = q("#stockDate").value;
  state.stockDays[date] ||= {};
  qa("#stockTable tbody tr").forEach(tr => {
    const variant = state.stockVariants.find(v => v.id === tr.dataset.variant);
    const record = {};
    tr.querySelectorAll("[data-field]").forEach(input => record[input.dataset.field] = input.value);
    if (record.name) variant.name = record.name;
    variant.rawOf = record.rawOf;
    state.stockDays[date][variant.id] = record;
  });
  q("#stockTable").onclick = e => deleteVariant(e);
  if (doAudit) audit("save", "stock", date);
  saveState();
  if (doAudit) render();
}

function deleteVariant(e) {
  const btn = e.target.closest("[data-delete-variant]");
  if (!btn) return;
  if (!confirm("Delete this material variant?")) return;
  state.stockVariants = state.stockVariants.filter(v => v.id !== btn.dataset.deleteVariant);
  audit("delete", "stock variant", btn.dataset.deleteVariant);
  saveState();
  renderStock();
}

function recalcStockRow(row) {
  const value = field => Number(row.querySelector(`[data-field="${field}"]`)?.value || 0);
  const opening = value("opening");
  const dayProd = value("dayProd");
  const nightProd = value("nightProd");
  const consDay = value("consDay");
  const consNight = value("consNight");
  const cumulative = opening + dayProd + nightProd;
  const closing = cumulative - consDay - consNight;
  const cumulativeCell = row.querySelector('[data-calc="cumulative"]');
  const closingCell = row.querySelector('[data-calc="closing"]');
  if (cumulativeCell) cumulativeCell.textContent = cumulative.toFixed(1);
  if (closingCell) {
    closingCell.textContent = closing.toFixed(1);
    closingCell.classList.toggle("low", closing < 1000);
    closingCell.classList.toggle("ok", closing >= 1000);
  }
}

async function renderRackTrack() {
  if (!rackState.locations.length) await loadRackTrack(false);
  else renderRackTrackPanels();
}

async function loadRackTrack(showStatus = false) {
  try {
    if (showStatus) q("#rackStatus").textContent = "Syncing rack data...";
    const response = await fetch(apiPath("/api/state"), { cache: "no-store" });
    if (!response.ok) throw new Error("Rack data unavailable");
    rackState = await response.json();
    q("#rackStatus").textContent = "Rack data online";
    renderRackProductOptions();
    renderRackTrackPanels();
  } catch (error) {
    q("#rackStatus").textContent = "Rack data offline";
    q("#rackLocations").innerHTML = `<div class="empty-state">Rack tracking could not load. ${escapeHtml(error.message)}</div>`;
  }
}

function renderRackProductOptions() {
  const current = q("#rackProductFilter").value || "all";
  q("#rackProductFilter").innerHTML = `<option value="all">All products</option>${(rackState.products || []).map(p => `<option value="${escapeAttr(p.name)}">${escapeHtml(p.shortName)} - ${escapeHtml(p.name)}</option>`).join("")}`;
  q("#rackProductFilter").value = (rackState.products || []).some(p => p.name === current) ? current : "all";
  q("#rackPalletProduct").innerHTML = (rackState.products || []).map(p => `<option value="${escapeAttr(p.name)}">${escapeHtml(p.shortName)} - ${escapeHtml(p.name)}</option>`).join("");
  const occupied = new Set((rackState.pallets || []).map(p => p.locationId));
  const currentLocation = q("#rackPalletLocation").value;
  q("#rackPalletLocation").innerHTML = (rackState.locations || []).map(location => `<option value="${escapeAttr(location.id)}" ${occupied.has(location.id) ? "data-occupied='1'" : ""}>${escapeHtml(location.code)}${occupied.has(location.id) ? " - occupied" : ""}</option>`).join("");
  if (currentLocation && (rackState.locations || []).some(location => location.id === currentLocation)) q("#rackPalletLocation").value = currentLocation;
}

function renderRackTrackPanels() {
  if (!q("#rackMetrics")) return;
  qa("[data-rack-view]").forEach(btn => btn.classList.toggle("active", btn.dataset.rackView === rackView));
  qa(".rack-view").forEach(panel => panel.classList.toggle("active", panel.id === `rackView${rackView[0].toUpperCase()}${rackView.slice(1)}`));
  const used = new Set((rackState.pallets || []).map(p => p.locationId));
  const netKg = (rackState.pallets || []).reduce((sumValue, pallet) => sumValue + Number(pallet.netKg || 0), 0);
  q("#rackMetrics").innerHTML = [
    ["Total locations", rackState.locations.length],
    ["Stored pallets", rackState.pallets.length],
    ["Net stock kg", netKg.toLocaleString("en-IN")],
    ["Free locations", Math.max(0, rackState.locations.length - used.size)]
  ].map(([label, value]) => `<article><span>${label}</span><strong>${value}</strong></article>`).join("");

  const floors = ["G", "1", "2", "3", "4"];
  q("#rackOccupancy").innerHTML = floors.map(floor => {
    const locations = rackState.locations.filter(location => location.floor === floor);
    if (!locations.length) return "";
    const occupied = locations.filter(location => used.has(location.id)).length;
    const pct = locations.length ? Math.round(occupied / locations.length * 100) : 0;
    return `<div class="rack-tile"><strong>${floor === "G" ? "Ground" : `Floor ${floor}`}</strong><span>${occupied}/${locations.length} occupied</span><div class="occupancy"><span style="width:${pct}%"></span></div><small>${pct}%</small></div>`;
  }).join("");

  const fifo = [...(rackState.pallets || [])].sort((a, b) => String(a.fifoDate || "").localeCompare(String(b.fifoDate || ""))).slice(0, 6);
  q("#rackFifo").innerHTML = fifo.map(p => `<div class="summary-item"><strong>${escapeHtml(p.locationId)} - ${escapeHtml(p.shortName)}</strong><br>${escapeHtml(p.productName)} ${escapeHtml(displayRackBatch(p))}, ${p.netKg} kg, FIFO ${escapeHtml(p.fifoDate || "")}</div>`).join("") || "<p>No pallets stored yet.</p>";

  renderRackLocations();
  renderRackStockTable();
  renderRackCatalog();
  renderRackActivity();
}

function rackFilteredPallets() {
  const search = q("#rackSearch").value.trim().toLowerCase();
  const product = q("#rackProductFilter").value;
  return (rackState.pallets || []).filter(p => {
    const text = [p.locationId, p.productName, p.shortName, p.batch, p.packaging, p.netKg, p.notes].join(" ").toLowerCase();
    return (!search || text.includes(search)) && (product === "all" || p.productName === product);
  });
}

function renderRackLocations() {
  const search = q("#rackSearch").value.trim().toLowerCase();
  const status = q("#rackStatusFilter").value;
  const used = new Map((rackState.pallets || []).map(p => [p.locationId, p]));
  const locations = (rackState.locations || []).filter(location => {
    const pallet = used.get(location.id);
    const text = [location.code, location.row, location.floor, location.position, pallet?.productName, pallet?.shortName, pallet?.batch].join(" ").toLowerCase();
    const statusMatch = status === "all" || (status === "occupied" ? !!pallet : !pallet);
    return statusMatch && (!search || text.includes(search));
  }).slice(0, 160);
  q("#rackLocations").innerHTML = locations.map(location => {
    const pallet = used.get(location.id);
    return `<article class="rack-location-card ${pallet ? "occupied" : ""}">
      <strong>${escapeHtml(location.code)}</strong>
      <span>Row ${escapeHtml(location.row)} / ${location.floor === "G" ? "Ground" : `Floor ${escapeHtml(location.floor)}`} / Position ${escapeHtml(location.position)}</span>
        ${pallet ? `<p>${escapeHtml(pallet.shortName)} - ${escapeHtml(displayRackBatch(pallet))} - ${pallet.netKg} kg</p><div class="row-actions"><button class="ghost" data-edit-rack-pallet="${pallet.id}">Edit</button><button class="ghost" data-delete-rack-pallet="${pallet.id}">Delete</button></div>` : `<p>Available</p><button class="ghost" data-rack-add-location="${location.id}">Add here</button>`}
    </article>`;
  }).join("") || `<div class="empty-state">No rack locations match this filter.</div>`;
}

function renderRackStockTable() {
  const pallets = rackFilteredPallets().sort((a, b) => String(a.fifoDate || "").localeCompare(String(b.fifoDate || "")));
  q("#rackStockTable").innerHTML = `<thead><tr>${["Location","Product","Short","Batch","Packaging","Net kg","FIFO date","Notes","Action"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${pallets.map(p => `<tr>
    <td>${escapeHtml(p.locationId)}</td>
    <td>${escapeHtml(p.productName)}</td>
    <td>${escapeHtml(p.shortName)}</td>
    <td>${escapeHtml(displayRackBatch(p))}</td>
    <td>${escapeHtml(p.packaging)}<br><small>${p.bagCount} x ${p.bagWeight} kg</small></td>
    <td>${Number(p.netKg || 0).toLocaleString("en-IN")}</td>
    <td>${escapeHtml(p.fifoDate || "")}</td>
    <td>${escapeHtml(p.notes || "")}</td>
    <td><div class="row-actions"><button class="ghost" data-edit-rack-pallet="${p.id}">Edit</button><button class="ghost" data-delete-rack-pallet="${p.id}">Delete</button></div></td>
  </tr>`).join("") || `<tr><td colspan="9">No rack stock matches this search.</td></tr>`}</tbody>`;
}

function renderRackCatalog() {
  q("#rackCatalog").innerHTML = (rackState.products || []).map(product => `<article class="catalog-card"><strong>${escapeHtml(product.shortName)}</strong><span>${escapeHtml(product.name)}</span></article>`).join("") || "<p>No product catalog loaded.</p>";
}

function renderRackActivity() {
  q("#rackActivity").innerHTML = (rackState.activity || []).slice(0, 100).map(entry => `<li><strong>${formatDateTime(entry.at)}</strong><br>${escapeHtml(entry.message || "")}</li>`).join("") || "<li>No rack activity recorded yet.</li>";
}

async function openRackPalletForm(locationId = "", palletId = "") {
  if (!rackState.products.length) await loadRackTrack(false);
  renderRackProductOptions();
  const pallet = palletId ? rackState.pallets.find(p => p.id === palletId) : null;
  q("#rackFormTitle").textContent = pallet ? "Edit pallet" : "Add pallet";
  q("#rackPalletId").value = pallet?.id || "";
  q("#rackPalletProduct").value = pallet?.productName || rackState.products[0]?.name || "";
  q("#rackPalletLocation").value = pallet?.locationId || locationId || rackState.locations[0]?.id || "";
  q("#rackPalletBatch").value = pallet?.batch || "";
  q("#rackPalletDate").value = pallet?.fifoDate || today();
  q("#rackPalletPackaging").value = normalizeRackPackaging(pallet?.packaging || "Paper sacks");
  q("#rackPalletWeight").value = String(pallet?.weightClass || 550);
  q("#rackPalletSackWeight").value = String(pallet?.bagWeight || (Number(pallet?.weightClass) === 650 ? 15.5 : 13));
  q("#rackPalletSackCount").value = String(pallet?.bagCount || 42);
  q("#rackPalletNotes").value = pallet?.notes || "";
  q("#rackPalletPassword").value = "";
  updateRackPackagingFields();
  q("#rackPalletPanel").classList.remove("hidden");
  q("#rackPalletPanel").scrollIntoView({ block: "start", behavior: "smooth" });
}

function closeRackPalletForm() {
  q("#rackPalletPanel").classList.add("hidden");
}

async function saveRackPalletFromForm(event) {
  event.preventDefault();
  const productName = q("#rackPalletProduct").value;
  const location = q("#rackPalletLocation").value;
  const password = q("#rackPalletPassword").value;
  if (!productName || !location || !password) {
    alert("Product, location, and password are required.");
    return;
  }
  const pallet = {
    id: q("#rackPalletId").value || undefined,
    productName,
    locationId: location,
    batch: q("#rackPalletBatch").value.trim(),
    packaging: q("#rackPalletPackaging").value,
    weightClass: Number(q("#rackPalletWeight").value || 550),
    bagWeight: Number(q("#rackPalletSackWeight").value || 0),
    bagCount: Number(q("#rackPalletSackCount").value || 0),
    fifoDate: q("#rackPalletDate").value || today(),
    notes: q("#rackPalletNotes").value.trim()
  };
  try {
    const response = await fetch(apiPath("/api/pallets"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, pallet })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Rack pallet save failed");
    rackState = data;
    audit("save", "rack pallet", `${productName} at ${location}`);
    closeRackPalletForm();
    renderRackProductOptions();
    renderRackTrackPanels();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteRackPallet(palletId) {
  const pallet = rackState.pallets.find(p => p.id === palletId);
  if (!pallet || !confirm(`Delete pallet from ${pallet.locationId}?`)) return;
  const password = prompt("Enter EMC password to delete rack data");
  if (!password) return;
  try {
    const response = await fetch(apiPath(`/api/pallets/${encodeURIComponent(palletId)}`), {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Rack pallet delete failed");
    rackState = data;
    audit("delete", "rack pallet", `${pallet.shortName} at ${pallet.locationId}`);
    renderRackTrackPanels();
  } catch (error) {
    alert(error.message);
  }
}

function displayRackBatch(pallet) {
  return pallet.batch ? `batch ${pallet.batch}` : "without batch no.";
}

function normalizeRackPackaging(packaging) {
  return packaging === "Paper sack pallet" ? "Paper sacks" : (packaging || "Paper sacks");
}

function updateRackPackagingFields() {
  const packaging = q("#rackPalletPackaging")?.value || "Paper sacks";
  const isJumbo = packaging === "Jumbo bag";
  q("#rackWeightClassBox").classList.toggle("hidden", !isJumbo);
  q("#rackSackWeightBox").classList.toggle("hidden", isJumbo);
  q("#rackSackCountBox").classList.toggle("hidden", isJumbo);
  const net = isJumbo
    ? Number(q("#rackPalletWeight").value || 0)
    : Number(q("#rackPalletSackWeight").value || 0) * Number(q("#rackPalletSackCount").value || 0);
  q("#rackPalletNetKg").value = Number(net || 0).toFixed(1);
}

function liveEditInfo(target) {
  if (!target || !target.closest("#appView")) return null;
  if (target.closest(".top-actions") || target.id === "masterSearch" || target.type === "password") return null;
  const pageLabel = pages.find(([key]) => key === activePage)?.[1] || "App";
  let field = target.dataset.field || target.dataset.compField || target.dataset.meshField || target.id || target.name || "Field";
  const stockNames = {
    name: "Product name",
    rawOf: "Raw material of",
    opening: "Opening stock",
    dayProd: "Day production",
    nightProd: "Night production",
    consDay: "Day shift consumption",
    consNight: "Night shift consumption",
    d90: "D90",
    d50: "D50",
    d10: "D10",
    remarks: "Remarks"
  };
  if (activePage === "stock" && target.dataset.field) field = stockNames[target.dataset.field] || target.dataset.field;
  if (target.dataset.compField === "percent") field = "Formulation percentage";
  if (target.dataset.compField === "stock") field = "Component stock";
  const row = target.closest("tr");
  let area = pageLabel;
  if (activePage === "stock" && row?.dataset.variant) {
    const variant = state.stockVariants.find(v => v.id === row.dataset.variant);
    area = `Raw Material Stock${variant?.name ? ` / ${variant.name}` : ""}`;
  }
  if (activePage === "racktrack") area = "Rack Tracking";
  if (activePage === "activity") area = "Activity Log";
  if (activePage === "tomorrow") area = "Tomorrow's Plan";
  const value = target.type === "date" ? target.value : String(target.value || "").slice(0, 80);
  return { page: activePage, area, field, value };
}

function printCurrentPage() {
  const title = pages.find(p => p[0] === activePage)?.[1] || "EMC page";
  document.body.dataset.printTitle = title;
  window.print();
}

async function downloadRawMaterialQr(variantId) {
  if (activePage === "stock") saveStockDay(false);
  const date = q("#stockDate")?.value || today();
  const variant = state.stockVariants.find(v => v.id === variantId);
  if (!variant) return;
  const row = stockRowFor(variant, date);
  const qrUrl = rawMaterialQrUrl(row, 620);
  const filename = `${safeFilename(row.name || "raw-material")}-QR.png`;
  try {
    const response = await fetch(qrUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("QR download failed");
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (error) {
    const link = document.createElement("a");
    link.href = qrUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.click();
  }
  audit("save", "raw material QR", row.name || variant.id);
}

function rawMaterialQrPayload(row) {
  return String(row.name || "Unnamed raw material").trim();
}

function rawMaterialQrUrl(row, size = 132) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=10&format=png&data=${encodeURIComponent(rawMaterialQrPayload(row))}`;
}

function showRawMaterialQr(variantId) {
  if (activePage === "stock") saveStockDay(false);
  const date = q("#stockDate")?.value || today();
  const variant = state.stockVariants.find(v => v.id === variantId);
  if (!variant) return;
  const row = stockRowFor(variant, date);
  const tr = qa("#stockTable tbody tr").find(item => item.dataset.variant === variantId);
  const holder = tr?.querySelector(".qr-cell");
  if (!holder) return;
  holder.querySelector(".qr-preview")?.remove();
  const preview = document.createElement("div");
  preview.className = "qr-preview";
  preview.innerHTML = `<img src="${escapeAttr(rawMaterialQrUrl(row, 180))}" alt="QR for ${escapeAttr(row.name)}"><strong>${escapeHtml(row.name || "Unnamed raw material")}</strong><small>Scanner result: ${escapeHtml(rawMaterialQrPayload(row))}</small>`;
  holder.appendChild(preview);
}

function safeFilename(value) {
  return String(value || "download").replace(/[^a-z0-9._-]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "download";
}

function renderFormulation() {
  const selected = q("#productSelect").value;
  q("#productSelect").innerHTML = state.products.map(p => `<option value="${p.id}">${escapeHtml(p.short)} - ${escapeHtml(p.name)}</option>`).join("");
  if (selected && state.products.some(p => p.id === selected)) q("#productSelect").value = selected;
  const product = state.products.find(p => p.id === q("#productSelect").value) || state.products[0];
  if (!product) return;
  q("#productSelect").value = product.id;
  product.formulation ||= defaultFormulation(product.short || product.name);
  q("#formulationTitle").textContent = product.formulation.title || `${product.short} Formulation calculation and Stock Calculation`;
  q("#formulationMeta").innerHTML = `
    <label>Product name<input id="prodName" value="${escapeAttr(product.name)}"></label>
    <label>Short name<input id="prodShort" value="${escapeAttr(product.short)}"></label>
    <label>Mesh product<input id="prodMesh" value="${escapeAttr(product.meshProduct || "")}"></label>
    <label>Container number<input id="containerNo" value="${escapeAttr(product.formulation.containerNo || "")}" placeholder="Container / batch reference"></label>
    <label>Total target production kg<input id="targetTotal" type="number" value="${product.formulation.targetTotal || 0}"></label>
    <label>Target / batch kg<input id="targetBatch" type="number" value="${product.formulation.targetBatch || 0}"></label>`;
  renderFormulationRecords(product);
  renderFormulationTable(product);
}

function renderFormulationRecords(product) {
  const localHistory = state.formulationHistory.filter(item => item.productId === product.id).slice(0, 6);
  q("#formulationRecords").innerHTML = `
    <div>
      <strong>Saved formulations</strong>
      <span>${localHistory.length ? `${localHistory.length} cached record(s) for this product` : "No saved records loaded yet"}</span>
    </div>
    <select id="oldFormulationSelect">
      <option value="">Select old formulation</option>
      ${localHistory.map(item => `<option value="${item.id}">${formatDateTime(item.savedAt)}${item.containerNo ? ` - ${escapeHtml(item.containerNo)}` : ""}</option>`).join("")}
    </select>
    <button id="loadOldFormulationBtn" class="ghost" type="button">Load old formulation</button>`;
  const loadBtn = q("#loadOldFormulationBtn");
  if (loadBtn) loadBtn.onclick = loadSelectedOldFormulation;
  refreshFormulationHistory(product.id, false).then(() => {
    if (activePage === "formulation" && q("#productSelect")?.value === product.id) {
      const latest = state.formulationHistory.filter(item => item.productId === product.id).slice(0, 6);
      const select = q("#oldFormulationSelect");
      if (select && latest.length !== localHistory.length) {
        select.innerHTML = `<option value="">Select old formulation</option>${latest.map(item => `<option value="${item.id}">${formatDateTime(item.savedAt)}${item.containerNo ? ` - ${escapeHtml(item.containerNo)}` : ""}</option>`).join("")}`;
      }
    }
  });
}

function renderFormulationTable(product) {
  const f = product.formulation;
  const comps = f.components || [];
  const meshes = f.meshes || [];
  const totalPercent = sum(comps.map(c => c.percent));
  q("#formulationTable").innerHTML = `
    <thead>
      <tr><th colspan="${comps.length + 4}">${escapeHtml(f.title || "Formulation calculation and Stock Calculation")}</th></tr>
      <tr><th>Mesh/Micron</th>${comps.map((c, i) => `<th><div class="component-head"><input data-comp-index="${i}" data-comp-name value="${escapeAttr(c.name)}"><button data-delete-component="${i}" class="ghost tiny-btn" title="Delete component">Delete</button></div></th>`).join("")}<th>Total Stock</th><th>Target / Spec</th><th>Mesh action</th></tr>
    </thead>
    <tbody>
      <tr class="calc-row"><td>Total Amount Raw Material Available</td>${comps.map((c, i) => `<td><input data-comp="${i}" data-comp-field="stock" type="number" value="${c.stock || 0}"></td>`).join("")}<td>${money(sum(comps.map(c => c.stock)))}</td><td></td><td></td></tr>
      <tr class="calc-row"><td>Calculated Amount Needed as per Formulation for Total Production</td>${comps.map(c => `<td>${((Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100).toFixed(1)}</td>`).join("")}<td>${money(sum(comps.map(c => (Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100)))}</td><td><input id="tableTargetTotal" type="number" value="${f.targetTotal || 0}"><small>Target production kg</small></td><td></td></tr>
      <tr class="calc-row"><td>Calculated Amount Needed as per Formulation for per Batch Manufacturing</td>${comps.map(c => `<td>${((Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100).toFixed(1)}</td>`).join("")}<td>${money(sum(comps.map(c => (Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100)))}</td><td><input id="tableTargetBatch" type="number" value="${f.targetBatch || 0}"><small>Target / batch kg</small></td><td></td></tr>
      <tr class="section-row"><td>Mesh/Micron</td>${comps.map(() => `<td>Formulation (%)</td>`).join("")}<td>${escapeHtml(product.short)} (%)</td><td>${escapeHtml(product.short)} Ideal PSD (%)</td><td>Delete</td></tr>
      <tr><td></td>${comps.map((c, i) => `<td><input data-comp="${i}" data-comp-field="percent" type="number" step="0.01" value="${c.percent ?? ""}"></td>`).join("")}<td>${totalPercent.toFixed(2)}</td><td></td><td></td></tr>
      ${meshes.map((m, meshIndex) => `<tr data-mesh-row="${meshIndex}">
        <td><input data-mesh-field="mesh" value="${escapeAttr(m.mesh)}"></td>
        ${comps.map((c, i) => `<td><input data-comp="${i}" data-psd-mesh="${escapeAttr(m.mesh)}" type="number" step="0.01" value="${c.psd?.[m.mesh] ?? ""}"></td>`).join("")}
        <td class="final-psd">${formulationPsd(comps, m.mesh).toFixed(2)}</td>
        <td><input data-mesh-field="ideal" value="${escapeAttr(m.ideal || "")}"></td>
        <td><button data-delete-mesh="${meshIndex}" class="ghost tiny-btn">Delete</button></td>
      </tr>`).join("")}
    </tbody>
    <tfoot><tr><th>Actions</th>${comps.map(() => `<th></th>`).join("")}<th></th><th><button id="addMeshRowBtn" class="ghost">Add mesh row</button></th><th></th></tr></tfoot>`;
  q("#blendScore").textContent = `Formulation total: ${totalPercent.toFixed(2)}%`;
  const addMesh = q("#addMeshRowBtn");
  if (addMesh) addMesh.onclick = addMeshRow;
}

function formulationPsd(comps, mesh) {
  const total = sum(comps.map(c => c.percent));
  if (!total) return 0;
  return sum(comps.map(c => Number(c.percent || 0) * Number(c.psd?.[mesh] || 0))) / total;
}

function hasUsablePsd(component, meshes) {
  return meshes.some(m => {
    const value = component.psd?.[m.mesh];
    return value !== undefined && value !== null && String(value).trim() !== "";
  });
}

function autoBlend() {
  const product = readProductForm();
  const candidates = product.formulation.components;
  if (!candidates.length) return;
  const meshes = product.formulation.meshes.filter(m => String(m.ideal || "").trim());
  const active = candidates.map((component, index) => ({ component, index })).filter(item => String(item.component.name || "").trim() && hasUsablePsd(item.component, meshes));
  candidates.forEach(component => component.percent = "");
  if (!active.length) {
    audit("save", "auto blend", `${product.short}: no usable PSD columns`);
    saveState();
    renderFormulation();
    return;
  }
  const activeComponents = active.map(item => item.component);
  const anyStock = activeComponents.some(c => Number(c.stock || 0) > 0);
  const targetTotal = Number(product.formulation.targetTotal || 0);
  let caps = activeComponents.map(c => {
    if (!anyStock) return 100;
    const stock = Number(c.stock || 0);
    if (stock <= 0) return 0;
    return targetTotal > 0 ? Math.min(100, stock / targetTotal * 100) : 100;
  });
  if (sum(caps) < 100) caps = activeComponents.map(c => Number(c.stock || 0) > 0 || !anyStock ? 100 : 0);

  const score = weights => {
    if (!meshes.length) return 0;
    const weighted = activeComponents.map((c, i) => ({ ...c, percent: weights[i] }));
    return sum(meshes.map(m => {
      const diff = formulationPsd(weighted, m.mesh) - specMidpoint(m.ideal);
      return diff * diff;
    }));
  };

  const project = weights => {
    let result = weights.map((w, i) => Math.min(Math.max(Number(w || 0), 0), caps[i]));
    let total = sum(result);
    if (!total) result = caps.map(c => c > 0 ? 1 : 0);
    for (let guard = 0; guard < 20; guard++) {
      total = sum(result) || 1;
      result = result.map(w => w / total * 100);
      let overflow = 0;
      result = result.map((w, i) => {
        if (w > caps[i]) {
          overflow += w - caps[i];
          return caps[i];
        }
        return w;
      });
      if (overflow < 0.0001) break;
      const room = result.map((w, i) => Math.max(0, caps[i] - w));
      const roomTotal = sum(room);
      if (!roomTotal) break;
      result = result.map((w, i) => w + overflow * room[i] / roomTotal);
    }
    const totalFinal = sum(result) || 1;
    return result.map(w => w / totalFinal * 100);
  };

  let best = project(activeComponents.map((c, i) => Number(c.percent || 0) || (caps[i] > 0 ? 100 / activeComponents.length : 0)));
  let bestScore = score(best);
  for (let trial = 0; trial < 1500; trial++) {
    const guess = project(caps.map(c => c * Math.random()));
    const guessScore = score(guess);
    if (guessScore < bestScore) {
      best = guess;
      bestScore = guessScore;
    }
  }
  for (let step of [5, 2, 1, 0.25, 0.05]) {
    let improved = true;
    while (improved) {
      improved = false;
      for (let i = 0; i < best.length; i++) {
        for (let j = 0; j < best.length; j++) {
          if (i === j || best[i] < step || best[j] + step > caps[j]) continue;
          const next = [...best];
          next[i] -= step;
          next[j] += step;
          const nextScore = score(next);
          if (nextScore + 0.000001 < bestScore) {
            best = next;
            bestScore = nextScore;
            improved = true;
          }
        }
      }
    }
  }
  const rounded = normalizePercentagesTo100(best, caps);
  active.forEach((item, i) => item.component.percent = rounded[i]);
  audit("save", "auto blend", product.short);
  saveState();
  renderFormulation();
}

function normalizePercentagesTo100(values, caps = []) {
  let rounded = values.map((w, i) => {
    const cap = caps[i] === undefined ? 100 : Number(caps[i] || 0);
    return Number(Math.min(Math.max(Number(w || 0), 0), cap).toFixed(2));
  });
  let diff = Number((100 - sum(rounded)).toFixed(2));
  for (let guard = 0; guard < 100 && Math.abs(diff) >= 0.01; guard++) {
    const index = diff > 0
      ? rounded.findIndex((w, i) => w < (caps[i] === undefined ? 100 : Number(caps[i] || 0)))
      : rounded.findIndex(w => w > 0);
    if (index < 0) break;
    const cap = caps[index] === undefined ? 100 : Number(caps[index] || 0);
    const step = diff > 0 ? Math.min(diff, cap - rounded[index]) : Math.max(diff, -rounded[index]);
    rounded[index] = Number((rounded[index] + step).toFixed(2));
    diff = Number((100 - sum(rounded)).toFixed(2));
  }
  if (Math.abs(sum(rounded) - 100) >= 0.01 && rounded.length) {
    const maxIndex = rounded.reduce((best, value, i) => value > rounded[best] ? i : best, 0);
    rounded[maxIndex] = Number((rounded[maxIndex] + 100 - sum(rounded)).toFixed(2));
  }
  return rounded;
}

function readProductForm() {
  const product = state.products.find(p => p.id === q("#productSelect").value);
  if (!product) return null;
  product.name = q("#prodName").value.trim();
  product.short = q("#prodShort").value.trim();
  product.meshProduct = q("#prodMesh").value.trim();
  product.formulation ||= defaultFormulation(product.short || product.name);
  product.formulation.title = `${product.short || product.name} Formulation calculation and Stock Calculation`;
  product.formulation.targetTotal = Number((q("#tableTargetTotal") || q("#targetTotal")).value || 0);
  product.formulation.targetBatch = Number((q("#tableTargetBatch") || q("#targetBatch")).value || 0);
  product.formulation.containerNo = q("#containerNo")?.value.trim() || "";
  const oldComponents = product.formulation.components || [];
  product.formulation.components = oldComponents.map((old, i) => {
    const comp = { ...old, psd: { ...(old.psd || {}) } };
    const nameInput = q(`[data-comp-index="${i}"][data-comp-name]`);
    if (nameInput) comp.name = nameInput.value.trim();
    qa(`[data-comp="${i}"][data-comp-field]`).forEach(input => comp[input.dataset.compField] = input.value);
    qa(`[data-comp="${i}"][data-psd-mesh]`).forEach(input => comp.psd[input.dataset.psdMesh] = input.value);
    return comp;
  });
  product.formulation.meshes = qa("[data-mesh-row]").map(row => {
    const obj = {};
    row.querySelectorAll("[data-mesh-field]").forEach(input => obj[input.dataset.meshField] = input.value);
    return obj;
  });
  return product;
}

async function saveProduct(doAudit = true) {
  const product = readProductForm();
  if (doAudit) audit("save", "formulation", product.short);
  await saveFormulationSnapshot(product);
  saveState();
  renderFormulation();
}

async function saveFormulationSnapshot(product) {
  const record = {
    productId: product.id,
    productName: product.name,
    productShort: product.short,
    containerNo: product.formulation.containerNo || "",
    formulation: JSON.parse(JSON.stringify(product.formulation)),
    by: user?.name || "Unknown"
  };
  try {
    const response = await fetch(apiPath("/api/formulations"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record)
    });
    if (!response.ok) throw new Error("server formulation save failed");
    const data = await response.json();
    mergeFormulationHistory(data.record ? [data.record] : data.history || []);
  } catch (error) {
    const localRecord = { ...record, id: id(), savedAt: new Date().toISOString(), localOnly: true };
    state.formulationHistory.unshift(localRecord);
  }
}

async function refreshFormulationHistory(productId = "", force = false) {
  try {
    const url = productId ? `/api/formulations?productId=${encodeURIComponent(productId)}` : "/api/formulations";
    const response = await fetch(apiPath(url), { cache: "no-store" });
    if (!response.ok) throw new Error("history unavailable");
    const data = await response.json();
    mergeFormulationHistory(data.history || []);
  } catch (error) {
    if (force) alert("Could not load formulation history from server. Local cached records are still shown.");
  }
  saveState();
  return state.formulationHistory.filter(item => !productId || item.productId === productId);
}

function mergeFormulationHistory(records) {
  const byId = new Map(state.formulationHistory.map(item => [item.id, item]));
  records.forEach(item => {
    if (item?.id) byId.set(item.id, item);
  });
  state.formulationHistory = [...byId.values()].sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
}

async function handleProductFormulationChoice() {
  const product = state.products.find(p => p.id === q("#productSelect").value);
  if (!product) return renderFormulation();
  const history = await refreshFormulationHistory(product.id, false);
  if (history.length && confirm("Old formulation found for this product. Press OK for old formulation, or Cancel for new blank formulation.")) {
    renderFormulation();
    q("#oldFormulationSelect").value = history[0].id;
    loadSelectedOldFormulation();
    return;
  }
  makeNewFormulation(false);
}

function makeNewFormulation(doAudit = true) {
  const product = state.products.find(p => p.id === q("#productSelect").value);
  if (!product) return;
  const previous = product.formulation || defaultFormulation(product.short || product.name);
  product.formulation = {
    title: `${product.short || product.name} Formulation calculation and Stock Calculation`,
    targetTotal: previous.targetTotal || 0,
    targetBatch: previous.targetBatch || 0,
    containerNo: "",
    components: (previous.components?.length ? previous.components : defaultFormulation(product.short || product.name).components)
      .map(() => ({ id: id(), name: "", stock: "", percent: "", psd: {} })),
    meshes: (previous.meshes?.length ? previous.meshes : defaultFormulation(product.short || product.name).meshes)
      .map(() => ({ mesh: "", ideal: "" }))
  };
  if (doAudit) audit("add", "new formulation", product.short);
  saveState();
  renderFormulation();
}

function loadSelectedOldFormulation() {
  const selectedId = q("#oldFormulationSelect")?.value;
  if (!selectedId) return;
  loadFormulationRecord(selectedId);
}

function loadFormulationRecord(recordId) {
  const record = state.formulationHistory.find(item => item.id === recordId);
  if (!record) return;
  const product = state.products.find(p => p.id === record.productId) || state.products.find(p => p.short === record.productShort);
  if (!product) return;
  product.formulation = JSON.parse(JSON.stringify(record.formulation || defaultFormulation(product.short || product.name)));
  activePage = "formulation";
  saveState();
  render();
  q("#productSelect").value = product.id;
  renderFormulation();
}

function addProduct() {
  state.products.push({ id: id(), name: "New Product", short: "NEW", meshProduct: "", d90: "", d50: "", d10: "", targetKg: 2000, specs: psdMeshDefault.map(mesh => ({ mesh, ideal: 0 })), blend: [], formulation: defaultFormulation("NEW") });
  audit("add", "product", "New Product");
  saveState();
  renderFormulation();
}

function addBlendMaterial() {
  const product = readProductForm();
  product.formulation.components.push({ id: id(), name: "", stock: "", percent: "", psd: {} });
  audit("add", "formulation component", product.short);
  saveState();
  renderFormulation();
}

function addMeshRow() {
  const product = readProductForm();
  product.formulation.meshes.push({ mesh: "New", ideal: "" });
  audit("add", "formulation mesh", product.short);
  saveState();
  renderFormulation();
}

function specMidpoint(spec) {
  const text = String(spec || "").replace(/\s/g, "");
  if (text.startsWith("<")) return Number(text.slice(1)) || 0;
  const parts = text.split("-").map(Number).filter(n => !Number.isNaN(n));
  if (parts.length === 2) return (parts[0] + parts[1]) / 2;
  return Number(text) || 0;
}

function exportCurrentFormulation() {
  const product = readProductForm();
  saveState();
  const f = product.formulation;
  const componentRows = [["Raw material","Available kg","Formulation %","Total target kg","Per batch kg"], ...f.components.map(c => [c.name, c.stock, c.percent, (Number(f.targetTotal || 0) * Number(c.percent || 0)) / 100, (Number(f.targetBatch || 0) * Number(c.percent || 0)) / 100])];
  const psdRows = [["Mesh/Micron", "Final PSD %", "Ideal PSD %", ...f.components.map(c => c.name)], ...f.meshes.map(m => [m.mesh, formulationPsd(f.components, m.mesh).toFixed(2), m.ideal, ...f.components.map(c => c.psd?.[m.mesh] || 0)])];
  downloadXls(`${product.short || product.name}-formulation.xls`, spreadsheetXml([
    { name: "Formulation", rows: [["Product", product.name], ["Short name", product.short], ["Total target kg", f.targetTotal], ["Target batch kg", f.targetBatch], [], ...componentRows] },
    { name: "PSD Matrix", rows: psdRows }
  ]));
  audit("save", "formulation excel export", product.short);
}

function renderActivity() {
  const date = q("#activityDate").value;
  const rec = activityRecord(date);
  q("#activitySlots").innerHTML = activityTable("work", rec.work, ["Date", "Shift", "Person name", "Activity"]);
}

function renderTomorrow() {
  const date = q("#planDate").value;
  const rec = activityRecord(date);
  q("#planSlots").innerHTML = activityTable("plan", rec.plan, ["Date", "Shift", "Person name", "Planned works"]);
}

function activityRecord(date) {
  const key = `${date}|All`;
  if (!state.activity[key]) {
    state.activity[key] = {
      work: [
        { date, shift: "Day shift", person: "KP", text: "" },
        { date, shift: "Day shift", person: "PP", text: "" },
        { date, shift: "Day shift", person: "SD", text: "" },
        { date, shift: "Night shift", person: "SM", text: "" },
        { date, shift: "Night shift", person: "SD", text: "" }
      ],
      plan: [
        { date, shift: "Day shift", person: "KP", text: "" },
        { date, shift: "Day shift", person: "PP", text: "" },
        { date, shift: "Day shift", person: "SD", text: "" },
        { date, shift: "Night shift", person: "SM", text: "" },
        { date, shift: "Night shift", person: "SD", text: "" }
      ]
    };
  }
  return state.activity[key];
}

function activityTable(type, rows, headers) {
  const selectedDate = type === "plan" ? q("#planDate").value : q("#activityDate").value;
  return `<div class="table-wrap compact-wrap"><table class="activity-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}<th>Delete</th></tr></thead><tbody>${rows.map((r, i) => `<tr data-${type}="${i}">
    <td><input data-afield="date" type="date" value="${escapeAttr((r.date || selectedDate || today()).slice(0, 10))}"></td>
    <td><select data-afield="shift"><option ${r.shift === "Day shift" ? "selected" : ""}>Day shift</option><option ${r.shift === "Night shift" ? "selected" : ""}>Night shift</option></select></td>
    <td><input data-afield="person" value="${escapeAttr(r.person || r.employee || "")}" placeholder="Person name"></td>
    <td><textarea data-afield="text" rows="2">${escapeHtml(r.text || "")}</textarea></td>
    <td><button data-delete-activity="${type}:${i}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody></table></div>`;
}

function addActivityRow() {
  const rec = activityRecord(q("#activityDate").value);
  rec.work.push({ date: q("#activityDate").value, shift: "Day shift", person: "", text: "" });
  saveState();
  renderActivity();
}

function addPlanRow() {
  const rec = activityRecord(q("#planDate").value);
  rec.plan.push({ date: q("#planDate").value, shift: "Day shift", person: "", text: "" });
  saveState();
  renderTomorrow();
}

function saveActivity() {
  const key = `${q("#activityDate").value}|All`;
  const rec = activityRecord(q("#activityDate").value);
  state.activity[key] = {
    work: qa("[data-work]").map(row => readSmallRow(row, "afield")),
    plan: rec.plan || []
  };
  audit("save", "activity", key);
  saveState();
  renderActivity();
}

function saveTomorrow() {
  const key = `${q("#planDate").value}|All`;
  const rec = activityRecord(q("#planDate").value);
  state.activity[key] = {
    work: rec.work || [],
    plan: qa("[data-plan]").map(row => readSmallRow(row, "afield"))
  };
  audit("save", "tomorrow plan", key);
  saveState();
  renderTomorrow();
}

function renderIdeas() {
  q("#ideasTable").innerHTML = `<thead><tr>${["By whom","Date","Regarding what","Details","Approval status","Approved by","Photo / file","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${state.ideas.map(i => `<tr data-idea="${i.id}">
    <td><input data-ifield="by" value="${escapeAttr(i.by || "")}"></td><td><input data-ifield="date" type="date" value="${i.date || today()}"></td>
    <td><input data-ifield="regarding" value="${escapeAttr(i.regarding || "")}"></td>
    <td><textarea data-ifield="details" rows="4" placeholder="Write full suggestion / issue / approval details">${escapeHtml(i.details || "")}</textarea></td>
    <td><select data-ifield="status">${["Pending","Under review","Approved","Rejected"].map(s => `<option ${i.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td>
    <td><input data-ifield="approvedBy" value="${escapeAttr(i.approvedBy || "")}"></td>
    <td><input data-idea-upload="${i.id}" type="file"><small>${i.attachmentName ? `Attached: ${escapeHtml(i.attachmentName)}` : "Choose photo or file"}</small>${i.attachmentData ? `<a class="file-link" href="${escapeAttr(i.attachmentData)}" download="${escapeAttr(i.attachmentName || "suggestion-file")}">Download</a>` : ""}</td>
    <td><button data-delete-idea="${i.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
}

function renderNotification() {
  q("#skmText").value = state.skm.text;
  q("#readReceipts").innerHTML = state.skm.receipts.map(r => `<div class="summary-item">${escapeHtml(r.name)} read on ${new Date(r.at).toLocaleString()}</div>`).join("") || "<p>No read receipts yet.</p>";
}

function addIdea() {
  state.ideas.unshift({ id: id(), by: user?.name || "", date: today(), regarding: "", details: "", status: "Pending", approvedBy: "", attachmentName: "", attachmentData: "" });
  audit("add", "suggestion", "Approval item");
  saveState();
  renderIdeas();
}

function saveIdeas(doAudit = true, doRender = true) {
  state.ideas = qa("#ideasTable tbody tr").map(row => {
    const existing = state.ideas.find(i => i.id === row.dataset.idea) || {};
    return { id: row.dataset.idea, attachmentName: existing.attachmentName || "", attachmentData: existing.attachmentData || "", ...readSmallRow(row, "ifield") };
  });
  if (doAudit) audit("save", "suggestions", `${state.ideas.length} items`);
  saveState();
  if (doRender) renderIdeas();
}

function saveSkm() {
  state.skm = { text: q("#skmText").value.trim(), receipts: [] };
  audit("save", "SKM notification", "Published");
  saveState();
  render();
}

function markSkmRead() {
  state.skm.receipts = state.skm.receipts.filter(r => r.userId !== user.id);
  state.skm.receipts.push({ userId: user.id, name: user.name, at: new Date().toISOString() });
  audit("save", "SKM read receipt", user.name);
  saveState();
  renderDashboard();
}

function renderGrn() {
  q("#grnTable").innerHTML = `<thead><tr>${["Type","Date","Supplier / Receiver","Invoice no","Material","Qty kg","PSD update","Remarks","Delete"].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${state.grn.map(g => `<tr data-grn="${g.id}">
    <td><select data-gfield="type"><option ${g.type === "Incoming" ? "selected" : ""}>Incoming</option><option ${g.type === "Outgoing" ? "selected" : ""}>Outgoing</option></select></td>
    <td><input data-gfield="date" type="date" value="${g.date || today()}"></td><td><input data-gfield="party" value="${escapeAttr(g.party || "")}"></td>
    <td><input data-gfield="invoice" value="${escapeAttr(g.invoice || "")}"></td><td><input data-gfield="material" value="${escapeAttr(g.material || "")}"></td>
    <td><input data-gfield="qty" type="number" value="${g.qty || ""}"></td><td><input data-gfield="psd" value="${escapeAttr(g.psd || "")}" placeholder="Mesh PSD / lab update"></td>
    <td><input data-gfield="remarks" value="${escapeAttr(g.remarks || "")}"></td><td><button data-delete-grn="${g.id}" class="ghost">Delete</button></td>
  </tr>`).join("")}</tbody>`;
}

function addGrn() {
  state.grn.unshift({ id: id(), type: "Incoming", date: today(), party: "", invoice: "", material: "", qty: "", psd: "", remarks: "" });
  audit("add", "GRN", "New row");
  saveState();
  renderGrn();
}

function saveGrn() {
  state.grn = qa("#grnTable tbody tr").map(row => ({ id: row.dataset.grn, ...readSmallRow(row, "gfield") }));
  audit("save", "GRN", `${state.grn.length} rows`);
  saveState();
  renderGrn();
}

function renderMesh() {
  q("#meshTable").innerHTML = `<thead><tr><th>U.S. Mesh</th><th>Microns</th><th>Inches</th><th>Millimeters</th></tr></thead><tbody>${state.mesh.map(m => `<tr data-mesh="${m.id}">
    <td>${escapeHtml(m.mesh)}</td><td>${escapeHtml(m.microns)}</td>
    <td>${escapeHtml(m.inches)}</td><td>${escapeHtml(m.millimeters)}</td>
  </tr>`).join("")}</tbody>`;
}

function saveMesh() {
  state.mesh = qa("#meshTable tbody tr").map(row => ({ id: row.dataset.mesh, ...readSmallRow(row, "mfield") }));
  audit("save", "mesh conversion", `${state.mesh.length} rows`);
  saveState();
  renderMesh();
}

function renderAudit() {
  refreshSharedAudit(false);
  paintAuditRows();
}

function paintAuditRows() {
  const term = q("#masterSearch").value.toLowerCase();
  const filter = q("#auditFilter").value;
  let rows = state.audit;
  if (filter) rows = rows.filter(a => a.action === filter);
  if (term) rows = rows.filter(a => JSON.stringify(a).toLowerCase().includes(term));
  q("#auditLog").innerHTML = rows.map(a => `<div class="audit-item"><strong>${escapeHtml(a.action.toUpperCase())}</strong> ${escapeHtml(a.target)}<br>${escapeHtml(a.detail || "")}<br><small>${escapeHtml(a.by)} - ${new Date(a.at).toLocaleString()}</small></div>`).join("") || "<p>No matching audit records.</p>";
}

function renderMasterSearch() {
  const term = q("#masterSearch").value.trim().toLowerCase();
  const box = q("#masterSearchResults");
  if (!term) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  const results = collectSearchResults(term).slice(0, 40);
  box.classList.remove("hidden");
  box.innerHTML = `
    <div class="panel-head"><h3>Master Search Results</h3><button id="closeSearchBtn" class="ghost">Close</button></div>
    <div class="search-list">${results.map(r => `<button class="search-hit" data-search-page="${r.page}" data-search-id="${escapeAttr(r.id || "")}">
      <strong>${escapeHtml(r.title)}</strong>
      <span>${escapeHtml(r.category)}</span>
      <small>${escapeHtml(r.detail)}</small>
    </button>`).join("") || `<p>No matching data found for "${escapeHtml(term)}".</p>`}</div>`;
  const firstStock = results.find(r => r.page === "stock" && r.id);
  if (firstStock && term.length >= 2) focusStockVariant(firstStock.id, term);
}

function collectSearchResults(term) {
  const results = [];
  const add = (page, category, title, detail, data, idValue = "") => {
    const haystack = JSON.stringify({ category, title, detail, data }).toLowerCase();
    if (haystack.includes(term)) results.push({ page, category, title, detail, id: idValue || data?.id || "" });
  };
  state.products.forEach(p => {
    add("formulation", "Product", `${p.short || ""} ${p.name || ""}`, `Mesh product ${p.meshProduct || ""}`, { name: p.name, short: p.short, meshProduct: p.meshProduct, d90: p.d90, d50: p.d50, d10: p.d10 });
    (p.formulation?.components || []).forEach(c => add("formulation", "Formulation component", c.name || "Component", `${p.short || p.name} stock ${c.stock || 0}, formulation ${c.percent || 0}%`, c));
    (p.formulation?.meshes || []).forEach(m => add("formulation", "Formulation mesh", `Mesh ${m.mesh}`, `${p.short || p.name} target/spec ${m.ideal || ""}`, m));
  });
  state.stockVariants.forEach(v => add("stock", "Raw material stock", v.name, `${v.category || ""} opening ${v.opening || 0}`, v, v.id));
  Object.entries(state.stockDays || {}).forEach(([date, rows]) => Object.entries(rows || {}).forEach(([variantId, row]) => {
    const variant = state.stockVariants.find(v => v.id === variantId);
    add("stock", "Daily stock", `${variant?.name || variantId} on ${date}`, `Closing ${stockRowFor(variant || { id: variantId, opening: 0 }, date).closing}`, row, variantId);
  }));
  state.machines.forEach(m => {
    add("production", "Machine", m.name, `Screens ${m.screens || 0}, setup ${m.currentSetup || ""}`, m);
    (m.spares || []).forEach(s => add("production", "Machine spare", s.part || "Spare part", `${m.name}: ${s.specification || ""}, stock ${s.stock || 0}`, s));
    (state.breakdowns[m.id] || []).forEach(b => add("production", "Breakdown history", `${m.name} breakdown ${b.date || ""}`, `${b.status || ""} ${b.details || ""}`, b));
  });
  Object.entries(state.activity || {}).forEach(([key, rec]) => {
    (rec.work || []).forEach(r => add("activity", "Activity log", `${r.date || key} ${r.person || ""}`, `${r.shift || ""}: ${r.text || ""}`, r));
    (rec.plan || []).forEach(r => add("tomorrow", "Tomorrow's plan", `${r.date || key} ${r.person || ""}`, `${r.shift || ""}: ${r.text || ""}`, r));
  });
  state.ideas.forEach(i => add("ideas", "Suggestion / approval", i.regarding || "Suggestion", `${i.by || ""} ${i.status || ""} ${i.approvedBy || ""} ${i.details || ""} ${i.attachmentName || ""}`, i));
  state.grn.forEach(g => add("grn", "GRN", g.material || "GRN row", `${g.type || ""} ${g.supplier || ""} invoice ${g.invoice || ""}`, g));
  state.mesh.forEach(m => add("mesh", "Mesh conversion", `Mesh ${m.mesh}`, `${m.microns} microns, ${m.millimeters} mm`, m));
  state.audit.forEach(a => add("audit", "Audit log", `${a.action} ${a.target}`, `${a.detail || ""} by ${a.by || ""}`, a));
  if (state.skm?.text) add("notification", "Notification", "General notification", state.skm.text, state.skm);
  return results;
}

function exportData() {
  const date = q("#dashDate").value || today();
  const stockRows = state.stockVariants.map(v => stockRowFor(v, date));
  const sheets = [
    { name: "Summary", rows: summaryReportRows(stockRows) },
    { name: "Raw Stock", rows: [["Category","Material","Opening","Day production","Night production","Consumption day","Consumption night","Closing","Remarks"], ...stockRows.map(r => [r.category, r.name, r.opening, r.dayProd, r.nightProd, r.consDay, r.consNight, r.closing, r.remarks || ""])] },
    { name: "Machines", rows: [["Machine","Category","Photo","Screens","Current screen setup","Outputs","Health","Health reason","Spares"], ...state.machines.map(m => [m.name, m.category || "", m.photo || "", m.screens || "", m.currentSetup || "", (m.outputNames || []).join(", "), machineRisk(m).level, machineRisk(m).reason, (m.spares || []).map(s => `${s.order || ""}. ${s.part} (${s.specification || ""}): ${s.stock}`).join("; ")])] },
    { name: "Breakdowns", rows: [["Machine","Date","Hours lost","Status","Photo/file","Details"], ...state.machines.flatMap(m => (state.breakdowns[m.id] || []).map(b => [m.name, b.date || "", b.hours || "", b.status || "", b.photo || "", b.details || ""]))] },
    { name: "Activity Log", rows: [["Date","Shift","Name / In charge","Activity"], ...activityExportRows("work")] },
    { name: "Tomorrow Plan", rows: [["Date","Shift","Name / In charge","Plan"], ...activityExportRows("plan")] },
    { name: "Suggestions", rows: [["By whom","Date","Regarding what","Details","Approval status","Approved by","Attachment"], ...state.ideas.map(i => [i.by || "", i.date || "", i.regarding || "", i.details || "", i.status || "", i.approvedBy || "", i.attachmentName || ""])] },
    { name: "GRN", rows: [["Type","Date","Supplier / Receiver","Invoice","Material","Qty kg","PSD update","Remarks"], ...state.grn.map(g => [g.type, g.date, g.party, g.invoice, g.material, g.qty, g.psd, g.remarks])] },
    { name: "Audit", rows: [["At","By","Action","Target","Detail"], ...state.audit.map(a => [a.at, a.by, a.action, a.target, a.detail])] }
  ];
  downloadXls(`emc-management-report-${today()}.xls`, spreadsheetXml(sheets));
  audit("save", "excel report export", "Management report downloaded");
}

function readSmallRow(row, attr) {
  const obj = {};
  const kebab = attr.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
  row.querySelectorAll(`[data-${kebab}]`).forEach(i => obj[i.dataset[attr]] = i.value);
  return obj;
}

function summaryReportRows(stockRows) {
  const totalStock = sum(stockRows.map(r => r.closing));
  const lowStock = stockRows.filter(r => r.closing < 1000).length;
  const fragile = state.machines.filter(m => machineRisk(m).level === "Fragile").length;
  return [
    ["EMC Management Summary", ""],
    ["Metric", "Value"],
    ["Total closing stock of raw material", money(totalStock)],
    ["Low stock materials", lowStock],
    ["Fragile machines", fragile],
    ["Open suggestions / approvals", state.ideas.filter(i => i.status !== "Approved").length],
    ["GRN rows", state.grn.length],
    [],
    ["Stock by Category", "Closing stock kg"],
    ...Object.entries(stockRows.reduce((acc, r) => { acc[r.category] = (acc[r.category] || 0) + r.closing; return acc; }, {})).map(([k, v]) => [k, v.toFixed(1)]),
    [],
    ["Machine Health", "Status", "Reason"],
    ...state.machines.map(m => [m.name, machineRisk(m).level, machineRisk(m).reason])
  ];
}

function activityExportRows(kind) {
  return Object.entries(state.activity).flatMap(([key, rec]) => {
    const [date, shift] = key.split("|");
    return (rec[kind] || []).filter(r => r.person || r.employee || r.text).map(r => [r.date || date, r.shift || shift, r.person || r.employee || "", r.text]);
  });
}

function spreadsheetXml(sheets) {
  const columnXml = rows => {
    const maxCols = Math.max(...rows.map(r => r.length || 1), 1);
    return Array.from({ length: maxCols }, (_, i) => {
      const width = Math.min(240, Math.max(80, ...rows.map(r => String(r[i] ?? "").length * 7 + 24)));
      return `<Column ss:AutoFitWidth="0" ss:Width="${width}"/>`;
    }).join("");
  };
  const styleFor = (cell, rIdx) => {
    if (rIdx === 0) return ' ss:StyleID="header"';
    if (cell === "" || cell === null || cell === undefined) return ' ss:StyleID="blank"';
    return ' ss:StyleID="cell"';
  };
  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="header"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#2D7A55" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/></Borders></Style>
  <Style ss:ID="cell"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D4E4DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D4E4DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D4E4DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D4E4DA"/></Borders></Style>
  <Style ss:ID="blank"><Interior ss:Color="#EFF8F1" ss:Pattern="Solid"/></Style>
 </Styles>
 ${sheets.map(sheet => `<Worksheet ss:Name="${xmlEsc(sheet.name.slice(0, 31))}"><Table>${columnXml(sheet.rows)}${sheet.rows.map((row, rIdx) => `<Row ss:AutoFitHeight="1">${(row.length ? row : [""]).map(cell => `<Cell${styleFor(cell, rIdx)}><Data ss:Type="${typeof cell === "number" ? "Number" : "String"}">${xmlEsc(cell ?? "")}</Data></Cell>`).join("")}</Row>`).join("")}</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>1</SplitHorizontal><TopRowBottomPane>1</TopRowBottomPane><ActivePane>2</ActivePane></WorksheetOptions></Worksheet>`).join("")}
</Workbook>`;
}

function downloadXls(filename, html) {
  const blob = new Blob([html], { type: "application/vnd.ms-excel" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function xmlEsc(v) { return String(v ?? "").replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c])); }

function sum(arr) { return arr.reduce((a, b) => a + Number(b || 0), 0); }
function formatDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString("en-IN");
}
function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function escapeAttr(v) { return escapeHtml(v); }

document.addEventListener("click", e => {
  if (e.target.closest("[data-dashboard-jump]")) {
    dashboardJump(e.target.closest("[data-dashboard-jump]").dataset.dashboardJump);
  }
  if (e.target.closest("[data-search-page]")) {
    const hit = e.target.closest("[data-search-page]");
    goToSearchHit(hit.dataset.searchPage, hit.dataset.searchId);
    q("#masterSearch").value = "";
    renderMasterSearch();
  }
  if (e.target.matches("#closeSearchBtn")) {
    q("#masterSearch").value = "";
    renderMasterSearch();
  }
  if (e.target.matches("[data-delete-activity]")) {
    const [type, idx] = e.target.dataset.deleteActivity.split(":");
    const date = type === "work" ? q("#activityDate").value : q("#planDate").value;
    const rec = activityRecord(date);
    rec[type].splice(Number(idx), 1);
    audit("delete", type === "work" ? "activity row" : "tomorrow plan row", date);
    saveState();
    if (type === "work") renderActivity();
    else renderTomorrow();
  }
  if (e.target.matches("[data-delete-component]")) {
    const product = readProductForm();
    product.formulation.components.splice(Number(e.target.dataset.deleteComponent), 1);
    audit("delete", "formulation component", product.short);
    saveState();
    renderFormulation();
  }
  if (e.target.matches("[data-delete-mesh]")) {
    const product = readProductForm();
    product.formulation.meshes.splice(Number(e.target.dataset.deleteMesh), 1);
    audit("delete", "formulation mesh", product.short);
    saveState();
    renderFormulation();
  }
  if (e.target.matches("[data-delete-spare]")) {
    const machine = state.machines.find(m => m.id === q("#machineSelect").value);
    machine.spares = (machine.spares || []).filter(s => s.id !== e.target.dataset.deleteSpare);
    audit("delete", "spare part", machine.name);
    saveState();
    renderProduction();
  }
  if (e.target.matches("[data-delete-breakdown]")) {
    const machine = state.machines.find(m => m.id === q("#machineSelect").value);
    state.breakdowns[machine.id] = (state.breakdowns[machine.id] || []).filter(b => b.id !== e.target.closest("[data-breakdown]").dataset.breakdown);
    audit("delete", "breakdown", machine.name);
    saveState();
    renderProduction();
  }
  if (e.target.matches("[data-delete-idea]")) {
    state.ideas = state.ideas.filter(i => i.id !== e.target.dataset.deleteIdea);
    audit("delete", "idea", e.target.dataset.deleteIdea);
    saveState();
    renderIdeas();
  }
  if (e.target.matches("[data-delete-grn]")) {
    state.grn = state.grn.filter(g => g.id !== e.target.dataset.deleteGrn);
    audit("delete", "GRN", e.target.dataset.deleteGrn);
    saveState();
    renderGrn();
  }
  if (e.target.matches("[data-delete-variant]")) deleteVariant(e);
  if (e.target.matches("[data-load-history]")) loadFormulationRecord(e.target.dataset.loadHistory);
  if (e.target.matches("[data-see-qr]")) showRawMaterialQr(e.target.dataset.seeQr);
  if (e.target.matches("[data-download-qr]")) downloadRawMaterialQr(e.target.dataset.downloadQr);
  if (e.target.matches("[data-rack-add-location]")) openRackPalletForm(e.target.dataset.rackAddLocation);
  if (e.target.matches("[data-edit-rack-pallet]")) openRackPalletForm("", e.target.dataset.editRackPallet);
  if (e.target.matches("[data-delete-rack-pallet]")) deleteRackPallet(e.target.dataset.deleteRackPallet);
});

function dashboardJump(target) {
  const date = q("#dashDate").value || today();
  if (target === "low-stock") {
    const low = state.stockVariants.map(v => stockRowFor(v, date)).filter(r => r.closing < 1000);
    activePage = "stock";
    render();
    if (low[0]) {
      q("#stockCategory").value = low[0].category;
      renderStock();
      qa("#stockTable tbody tr").forEach(row => {
        const variant = state.stockVariants.find(v => v.id === row.dataset.variant);
        row.classList.toggle("row-focus", !!variant && low.some(item => item.id === variant.id));
      });
    }
    return;
  }
  activePage = target;
  render();
}

function goToSearchHit(page, idValue = "") {
  activePage = page;
  render();
  if (page === "stock" && idValue) focusStockVariant(idValue);
}

function focusStockVariant(variantId, term = "") {
  const variant = state.stockVariants.find(v => v.id === variantId);
  if (!variant) return;
  if (activePage !== "stock") {
    activePage = "stock";
    qa(".page").forEach(p => p.classList.toggle("active", p.id === activePage));
    qa("#nav button").forEach(b => b.classList.toggle("active", b.dataset.page === activePage));
    q("#pageTitle").textContent = "Raw Material Stock";
  }
  if (q("#stockCategory") && q("#stockCategory").value !== variant.category) {
    q("#stockCategory").value = variant.category;
  }
  renderStock();
  qa("#stockTable tbody tr").forEach(row => row.classList.toggle("row-focus", row.dataset.variant === variantId));
  const row = qa("#stockTable tbody tr").find(item => item.dataset.variant === variantId);
  if (row) {
    row.scrollIntoView({ block: "start", behavior: "smooth" });
    const nameInput = row.querySelector('[data-field="name"]');
    if (nameInput && term) nameInput.classList.add("search-field-focus");
  }
}

document.addEventListener("input", e => {
  if (e.target.closest("#stockTable") && e.target.matches("[data-field]")) {
    const row = e.target.closest("tr");
    recalcStockRow(row);
  }
  if (e.target.closest("#formulationMeta")) readProductForm();
  const info = liveEditInfo(e.target);
  if (info) {
    clearTimeout(liveInputTimer);
    liveInputTimer = setTimeout(() => broadcastLiveEdit(info), 250);
  }
});

document.addEventListener("change", e => {
  if (e.target.closest("#formulationTable") || e.target.closest("#formulationMeta")) {
    readProductForm();
    saveState();
    renderFormulation();
  }
  const info = liveEditInfo(e.target);
  if (info) broadcastLiveEdit(info);
});

document.addEventListener("change", e => {
  if (!e.target.matches("#machinePhotoUpload")) return;
  const file = e.target.files?.[0];
  const machine = state.machines.find(m => m.id === q("#machineSelect").value);
  if (!file || !machine) return;
  const reader = new FileReader();
  reader.onload = () => {
    machine.photo = reader.result;
    const photoInput = q("#machinePhoto");
    if (photoInput) photoInput.value = reader.result;
    audit("save", "machine photo", machine.name);
    saveState();
    renderProduction();
  };
  reader.readAsDataURL(file);
});

document.addEventListener("change", e => {
  if (!e.target.matches("[data-idea-upload]")) return;
  const file = e.target.files?.[0];
  const idea = state.ideas.find(i => i.id === e.target.dataset.ideaUpload);
  if (!file || !idea) return;
  saveIdeas(false, false);
  const current = state.ideas.find(i => i.id === e.target.dataset.ideaUpload);
  const reader = new FileReader();
  reader.onload = () => {
    current.attachmentName = file.name;
    current.attachmentData = reader.result;
    audit("save", "suggestion file", file.name);
    saveState();
    renderIdeas();
  };
  reader.readAsDataURL(file);
});

init();
