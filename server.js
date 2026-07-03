const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname);
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";
const dataDir = process.env.DATA_DIR || path.join(root, "data");
const emcDataPath = path.join(dataDir, "emc-data.json");
const rackDbPath = path.join(dataDir, "racktrack-db.json");
const online = {};

const PASSWORD = process.env.EMC_PASSWORD || "EMC2016";
const ROWS = ["A", "B", "C", "D", "E"];
const FLOORS = ["G", "1", "2", "3", "4"];
const POSITIONS = Array.from({ length: 30 }, (_, index) => String(index + 1).padStart(2, "0"));
const PRODUCTS = [
  ["AURABRIDGE XC", "ABG XC"],
  ["AURABRIDGE C", "ABG C"],
  ["BOREMAT C", "BMT C"],
  ["FEBRIBRIDGE", "FBG"],
  ["AURACOAT XC 8", "ACXC 8"],
  ["AURACOAT XC 10", "ACXC 10"],
  ["AURACOAT XC 14", "ACXC 14"],
  ["AURACOAT C", "ACC"],
  ["AURACOAT MC", "ACMC"],
  ["AURACOAT M", "ACM"],
  ["AURACOAT F", "ACF"],
  ["AURACOAT UF", "ACUF"],
  ["AURAFIX UF", "AFUF"]
].map(([name, shortName]) => ({ name, shortName }));

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".ico": "image/x-icon"
};

fs.mkdirSync(dataDir, { recursive: true });
ensureEmcData();
ensureRackDb();

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(body);
}

function sendJson(res, status, value) {
  send(res, status, JSON.stringify(value), types[".json"]);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 25_000_000) {
        req.destroy();
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function pruneOnline() {
  const now = Date.now();
  for (const [key, entry] of Object.entries(online)) {
    if (now - Number(entry.at || 0) > 90000) delete online[key];
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (req.method === "OPTIONS") {
      send(res, 204, "");
      return;
    }

    if (url.pathname === "/api/online") {
      if (req.method === "GET") {
        pruneOnline();
        sendJson(res, 200, { online });
        return;
      }
      if (req.method === "POST") {
        const data = await readBody(req);
        if (data.id && data.name) online[data.id] = { name: String(data.name).slice(0, 80), at: Date.now() };
        pruneOnline();
        sendJson(res, 200, { online });
        return;
      }
    }

    if (url.pathname === "/api/formulations") {
      if (req.method === "GET") {
        const data = readEmcData();
        const productId = url.searchParams.get("productId");
        const history = productId ? data.formulationHistory.filter(item => item.productId === productId) : data.formulationHistory;
        sendJson(res, 200, { history });
        return;
      }
      if (req.method === "POST") {
        const body = await readBody(req);
        const data = readEmcData();
        const record = {
          id: crypto.randomUUID(),
          savedAt: new Date().toISOString(),
          by: String(body.by || "Unknown").slice(0, 100),
          productId: String(body.productId || ""),
          productName: String(body.productName || ""),
          productShort: String(body.productShort || ""),
          containerNo: String(body.containerNo || ""),
          formulation: body.formulation || {}
        };
        data.formulationHistory.unshift(record);
        writeJson(emcDataPath, data);
        sendJson(res, 200, { record, history: data.formulationHistory });
        return;
      }
    }

    if (url.pathname === "/api/audit") {
      if (req.method === "GET") {
        const data = readEmcData();
        sendJson(res, 200, { audit: data.auditTrail || [] });
        return;
      }
      if (req.method === "POST") {
        const body = await readBody(req);
        const data = readEmcData();
        const entry = {
          id: body.id || crypto.randomUUID(),
          at: body.at || new Date().toISOString(),
          by: String(body.by || "Unknown").slice(0, 100),
          action: String(body.action || "").slice(0, 80),
          target: String(body.target || "").slice(0, 120),
          detail: String(body.detail || "").slice(0, 500)
        };
        data.auditTrail.unshift(entry);
        data.auditTrail = data.auditTrail.slice(0, 1000);
        writeJson(emcDataPath, data);
        sendJson(res, 200, { entry, audit: data.auditTrail });
        return;
      }
    }

    if (url.pathname === "/api/app-state") {
      if (req.method === "GET") {
        const data = readEmcData();
        sendJson(res, 200, { version: data.appStateVersion || 0, state: data.appState || null, updatedAt: data.appStateUpdatedAt || "" });
        return;
      }
      if (req.method === "POST") {
        const body = await readBody(req);
        const data = readEmcData();
        data.appState = body.state || {};
        data.appStateVersion = Number(data.appStateVersion || 0) + 1;
        data.appStateUpdatedAt = new Date().toISOString();
        data.appStateBy = String(body.by || "Unknown").slice(0, 100);
        writeJson(emcDataPath, data);
        sendJson(res, 200, { version: data.appStateVersion, updatedAt: data.appStateUpdatedAt, by: data.appStateBy });
        return;
      }
    }

    if (url.pathname === "/api/live") {
      if (req.method === "GET") {
        const data = readEmcData();
        const since = Number(url.searchParams.get("since") || 0);
        sendJson(res, 200, { seq: data.liveSeq || 0, events: (data.liveEvents || []).filter(event => Number(event.seq || 0) > since) });
        return;
      }
      if (req.method === "POST") {
        const body = await readBody(req);
        const data = readEmcData();
        data.liveSeq = Number(data.liveSeq || 0) + 1;
        const event = {
          seq: data.liveSeq,
          id: crypto.randomUUID(),
          at: new Date().toISOString(),
          userId: String(body.userId || ""),
          by: String(body.by || "Unknown").slice(0, 100),
          page: String(body.page || "").slice(0, 80),
          area: String(body.area || "").slice(0, 120),
          field: String(body.field || "").slice(0, 120),
          value: String(body.value || "").slice(0, 300)
        };
        data.liveEvents ||= [];
        data.liveEvents.push(event);
        data.liveEvents = data.liveEvents.slice(-250);
        writeJson(emcDataPath, data);
        sendJson(res, 200, { seq: data.liveSeq, event });
        return;
      }
    }

    if (url.pathname === "/api/state" && req.method === "GET") {
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/pallets" && req.method === "POST") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const db = readRackDb();
      const pallet = makePallet(body.pallet || {});
      if (!pallet.locationId) return sendJson(res, 400, { error: "Location is required." });
      const duplicate = db.pallets.find(entry => entry.locationId === pallet.locationId && entry.id !== pallet.id);
      if (duplicate) return sendJson(res, 409, { error: `${pallet.locationId} already has a pallet.` });
      const existing = db.pallets.findIndex(entry => entry.id === pallet.id);
      if (existing >= 0) db.pallets[existing] = pallet;
      else db.pallets.push(pallet);
      db.activity.unshift(activity(`${pallet.shortName} ${displayBatch(pallet)} saved at ${pallet.locationId}.`));
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname.startsWith("/api/pallets/") && req.method === "DELETE") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const palletId = decodeURIComponent(url.pathname.split("/").pop());
      const db = readRackDb();
      const pallet = db.pallets.find(entry => entry.id === palletId);
      if (!pallet) return sendJson(res, 404, { error: "Pallet not found." });
      db.pallets = db.pallets.filter(entry => entry.id !== palletId);
      db.activity.unshift(activity(`${pallet.shortName} ${displayBatch(pallet)} deleted from ${pallet.locationId}.`));
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/sample" && req.method === "POST") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const db = readRackDb();
      db.locations = generateLocations();
      db.pallets = samplePallets();
      db.activity.unshift(activity("Sample EMC stock loaded."));
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/reset-layout" && req.method === "POST") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const db = readRackDb();
      db.locations = generateLocations();
      db.activity.unshift(activity("EMC rack locations refreshed from guide."));
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/clear-activity" && req.method === "POST") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const db = readRackDb();
      db.activity = [];
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/import" && req.method === "POST") {
      const body = await readBody(req);
      if (!checkRackPassword(body.password)) return sendJson(res, 403, { error: "Edit password is required." });
      const imported = body.state || {};
      const db = {
        locations: Array.isArray(imported.locations) && imported.locations.length ? imported.locations : generateLocations(),
        pallets: Array.isArray(imported.pallets) ? imported.pallets.map(makePallet) : [],
        activity: Array.isArray(imported.activity) ? imported.activity : []
      };
      db.activity.unshift(activity("RackTrack data imported."));
      saveRackDb(db);
      sendJson(res, 200, publicRackState());
      return;
    }

    if (url.pathname === "/api/recover" && req.method === "POST") {
      sendJson(res, 200, { ok: true, message: "RackTrack uses the EMC app password." });
      return;
    }

    serveStatic(url, res);
  } catch (error) {
    sendJson(res, 500, { error: "Server error", detail: error.message });
  }
});

function serveStatic(url, res) {
  let urlPath;
  try {
    urlPath = decodeURIComponent(url.pathname);
  } catch (_) {
    urlPath = url.pathname;
  }

  // Normalise trailing-slash root and SPA routes that have no file extension
  if (urlPath === "/" || urlPath === "") {
    urlPath = "/index.html";
  } else if (urlPath === "/racktrack" || urlPath === "/racktrack/") {
    // /racktrack is a client-side route — serve the main SPA shell
    urlPath = "/index.html";
  }

  // Strip any path-traversal sequences and resolve against the project root
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(root, safePath);

  // Ensure the resolved path stays inside the project root
  const rootWithSep = root.endsWith(path.sep) ? root : root + path.sep;
  if (filePath !== root && !filePath.startsWith(rootWithSep)) {
    console.warn(`[static] Forbidden path attempt: ${filePath}`);
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // For missing assets that look like real files (have an extension), return 404
      // For extensionless paths (SPA client-side routes), fall back to index.html
      const ext = path.extname(filePath);
      if (ext && ext !== ".html") {
        console.warn(`[static] 404 asset not found: ${filePath} (${err.code})`);
        send(res, 404, "Not found");
        return;
      }
      // SPA fallback — serve index.html for client-side routing
      const indexPath = path.join(root, "index.html");
      fs.readFile(indexPath, (fallbackErr, fallback) => {
        if (fallbackErr) {
          console.error(`[static] CRITICAL — index.html not found at ${indexPath}: ${fallbackErr.message}`);
          send(res, 404, "Not found");
        } else {
          console.log(`[static] SPA fallback → index.html for ${urlPath}`);
          send(res, 200, fallback, types[".html"]);
        }
      });
      return;
    }
    const mime = types[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    console.log(`[static] ${filePath} → ${mime}`);
    send(res, 200, data, mime);
  });
}

function ensureEmcData() {
  if (!fs.existsSync(emcDataPath)) writeJson(emcDataPath, { formulationHistory: [], auditTrail: [], appState: null, appStateVersion: 0, liveSeq: 0, liveEvents: [] });
}

function readEmcData() {
  const data = JSON.parse(fs.readFileSync(emcDataPath, "utf8"));
  data.formulationHistory ||= [];
  data.auditTrail ||= [];
  data.appStateVersion ||= 0;
  data.liveSeq ||= 0;
  data.liveEvents ||= [];
  return data;
}

function ensureRackDb() {
  if (!fs.existsSync(rackDbPath)) {
    writeJson(rackDbPath, {
      locations: generateLocations(),
      pallets: [],
      activity: [activity("EMC online RackTrack database created.")]
    });
  }
}

function readRackDb() {
  return JSON.parse(fs.readFileSync(rackDbPath, "utf8"));
}

function saveRackDb(db) {
  db.locations ||= generateLocations();
  db.pallets ||= [];
  db.activity = (db.activity || []).slice(0, 200);
  writeJson(rackDbPath, db);
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2));
}

function publicRackState() {
  const db = readRackDb();
  db.pallets = (db.pallets || []).map(makePallet);
  return { ...db, products: PRODUCTS };
}

function checkRackPassword(password) {
  return String(password || "") === PASSWORD;
}

function generateLocations() {
  return ROWS.flatMap(row => FLOORS.flatMap(floor => POSITIONS.map(position => ({
    id: `${row}-${floor}-${position}`,
    row,
    floor,
    position,
    code: `${row}-${floor}-${position}`
  }))));
}

function samplePallets() {
  return [
    makePallet({ productName: "AURACOAT C", batch: "B250601", locationId: "A-G-01", packaging: "Paper sacks", bagWeight: 13, bagCount: 42, fifoDate: "2026-06-01", notes: "Guide sample." }),
    makePallet({ productName: "AURACOAT M", batch: "B250602", locationId: "C-2-15", packaging: "Jumbo bag", weightClass: 650, fifoDate: "2026-06-02", notes: "Guide sample." }),
    makePallet({ productName: "AURABRIDGE XC", batch: "B250610", locationId: "B-1-08", packaging: "Paper sacks", bagWeight: 15.5, bagCount: 42, fifoDate: "2026-06-10", notes: "" }),
    makePallet({ productName: "AURAFIX UF", batch: "B250611", locationId: "D-G-22", packaging: "Jumbo bag", weightClass: 550, fifoDate: "2026-06-11", notes: "" })
  ];
}

function normalizePackaging(packaging) {
  return packaging === "Paper sack pallet" ? "Paper sacks" : (packaging || "Paper sacks");
}

function packagingRule(packaging, weightClass, bagWeight, bagCount) {
  if (packaging === "Jumbo bag") return { bagWeight: Number(weightClass || 550), bagCount: 1, netKg: Number(weightClass || 550) };
  const sackWeight = Number(bagWeight || (Number(weightClass) === 650 ? 15.5 : 13));
  const sackCount = Number(bagCount || 42);
  return { bagWeight: sackWeight, bagCount: sackCount, netKg: Number((sackWeight * sackCount).toFixed(1)) };
}

function makePallet(input) {
  const product = PRODUCTS.find(entry => entry.name === input.productName) || PRODUCTS[0];
  const weightClass = Number(input.weightClass || 550);
  const packaging = normalizePackaging(input.packaging);
  const rule = packagingRule(packaging, weightClass, input.bagWeight, input.bagCount);
  return {
    id: input.id || crypto.randomUUID(),
    productName: product.name,
    shortName: product.shortName,
    batch: String(input.batch || "").trim(),
    locationId: String(input.locationId || "").trim(),
    packaging,
    weightClass,
    bagWeight: rule.bagWeight,
    bagCount: rule.bagCount,
    netKg: rule.netKg,
    fifoDate: input.fifoDate || new Date().toISOString().slice(0, 10),
    notes: String(input.notes || "").trim()
  };
}

function activity(message) {
  return { id: crypto.randomUUID(), at: new Date().toISOString(), message };
}

function displayBatch(pallet) {
  return pallet.batch ? `batch ${pallet.batch}` : "without batch no.";
}

server.listen(port, host, () => {
  console.log(`EMC Production Management running on ${host}:${port}`);
  console.log(`[boot] Project root : ${root}`);
  console.log(`[boot] Data dir     : ${dataDir}`);
  // Confirm critical static files are readable at startup
  for (const asset of ["index.html", "styles.css", "app.js"]) {
    const assetPath = path.join(root, asset);
    fs.access(assetPath, fs.constants.R_OK, err => {
      if (err) console.error(`[boot] MISSING static asset: ${assetPath}`);
      else console.log(`[boot] OK ${assetPath}`);
    });
  }
});
