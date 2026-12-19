// Attaches every file in this folder to its shop product. Needs the dev server (npm run dev) and the database.
// Run:  node upload-all.cjs          (site at http://localhost:3000)
//       BASE=http://localhost:3001 node upload-all.cjs   (if the dev server uses another port)
// Safe to run again: products that already have a download are left alone.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const APP = path.join(__dirname, "..", "Hope-Bridge-Digital-", "frontend");
const BASE = process.env.BASE || "http://localhost:3000";
const env = Object.fromEntries(fs.readFileSync(path.join(APP, ".env.local"), "utf8").split("\n").filter((l) => /^\w+=/.test(l)).map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }));
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
let cookie = "";

async function api(url, opts = {}) {
  const r = await fetch(BASE + url, { ...opts, headers: { Origin: BASE, Cookie: cookie, ...opts.headers } });
  if (!r.ok) throw new Error(`${url} -> ${r.status} ${(await r.text()).slice(0, 150)}`);
  return r;
}
const json = (body, method) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

(async () => {
  const { MongoClient } = require(path.join(APP, "node_modules", "mongodb"));
  const client = new MongoClient(env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  try { await client.connect(); await client.close(); }
  catch (e) { console.log("STOPPED: the database is not reachable (" + e.name + "). Nothing was uploaded.\nAllow this computer's IP address in MongoDB Atlas (Network Access), then run this again."); process.exit(1); }

  const login = await api("/api/admin/login", json({ username: env.ADMIN_USERNAME, password: env.ADMIN_PASSWORD }, "POST"));
  cookie = login.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");

  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "manifest.json"), "utf8"));
  const list = async () => { const j = await (await api("/api/admin/products")).json(); return j.products || j; };
  const before = await list();
  const failed = [];
  for (const m of manifest) {
    try {
      const p = before.find((x) => x.id === m.id);
      if (!p) throw new Error("no such product");
      const replace = (process.env.REPLACE || "").split(",").includes(m.id);
      if (process.env.ONLY && !process.env.ONLY.split(",").includes(m.id) && !replace) continue;
      if (!replace && (p.file || p.downloadUrl)) { console.log("skipped (already has a download):", m.id); continue; }
      const data = fs.readFileSync(path.join(__dirname, m.name));
      // Like the admin panel: the server takes a file in 3 MB pieces (hosting limits one request to about 4.5 MB).
      const PIECE = 3 * 1024 * 1024, parts = Math.max(1, Math.ceil(data.length / PIECE)), uploadId = crypto.randomUUID();
      let file;
      for (let part = 0; part < parts; part++) {
        const form = new FormData();
        form.append("file", new Blob([data.subarray(part * PIECE, (part + 1) * PIECE)]), m.name);
        form.append("name", m.name);
        form.append("uploadId", uploadId);
        form.append("part", String(part));
        form.append("parts", String(parts));
        const j = await (await api("/api/admin/upload-file", { method: "POST", body: form })).json();
        if (j.file) file = j.file;
      }
      if (!file) throw new Error("the upload did not finish");
      await api("/api/admin/products", json({ id: m.id, file }, "PATCH"));
      const back = Buffer.from(await (await api("/api/admin/file?id=" + file.id)).arrayBuffer());
      if (sha(back) !== sha(data)) throw new Error("downloaded copy does not match");
      const note = m.pages && file.pages && p.pages !== file.pages + " pages" ? `  (check: file has ${file.pages} pages, product says ${p.pages})` : "";
      console.log("verified:", m.id, note);
    } catch (e) { failed.push(m.id); console.log("FAILED:", m.id, "-", e.message); }
  }
  const after = await list();
  const missing = after.filter((p) => !p.file && !p.downloadUrl).map((p) => p.id);
  console.log(`\n${after.length - missing.length} of ${after.length} products have a download. Failed: ${failed.length}. Without a download: ${missing.join(", ") || "none"}`);
  await api("/api/admin/logout", { method: "POST" });
})().catch((e) => { console.log("STOPPED:", e.message); process.exit(1); });
