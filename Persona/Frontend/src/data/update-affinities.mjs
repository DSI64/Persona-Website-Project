#!/usr/bin/env node
/**
 * update-affinities.mjs
 *
 * Pulls Persona affinities from the Megami Tensei Wiki (Fandom) public API
 * and updates the `affinities` field in your personaDB.js.
 *
 * Requires Node 18+ (built-in fetch). Run it on YOUR machine (needs internet).
 *
 *   node update-affinities.mjs --selftest
 *   node update-affinities.mjs --db ./personaDB.js --only "Orpheus,Pixie,Cait Sith" --debug
 *   node update-affinities.mjs --db ./personaDB.js                 (dry run, whole DB)
 *   node update-affinities.mjs --db ./personaDB.js --write         (writes personaDB.updated.js)
 *
 * Options:
 *   --db <file>        path to personaDB.js (default ./personaDB.js)
 *   --write            write personaDB.updated.js (default is a dry run: report only)
 *   --only "A,B"       only process these Persona names (good for testing)
 *   --fill-empty       only touch Personas whose affinities are currently empty
 *   --prefer latest|origin   latest (default): newest game that has data wins.
 *                      origin: keep each Persona on its own game's remake
 *                      (P3 -> P3R, P5 -> P5R, ...), so P3 keeps slash/strike/pierce keys.
 *   --tag-source       also add an `affinitySource: "P5R"` field to updated entries
 *   --debug            print what was found for each Persona (use with --only)
 *   --refresh          ignore the local cache and re-download pages
 *
 * Output: affinity-report.md (every change), unmatched.txt (pages/sections not found).
 * Wikitext is cached in ./.wiki-cache so re-runs are fast and offline-debuggable.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// ----------------------------------------------------------------------------
// CONFIG
// ----------------------------------------------------------------------------
const API = "https://megamitensei.fandom.com/api.php";
const UA = "PersonaDB-affinity-updater/1.0 (personal fan project)";

// Newest first. Q / Q2 are only used as a fallback when nothing else has data.
const PRIORITY = ["P3R", "P5R", "P4", "P2EP", "P2IS", "P1"];
const FALLBACK = ["Q2", "Q"];

// DB originGame -> its "own" modern game (used by --prefer origin)
const ORIGIN_HOME = {
  P1: "P1", P2IS: "P2IS", P2EP: "P2EP", P3: "P3R", P3P: "P3R",
  P4: "P4", P4G: "P4", P5: "P5R", P5R: "P5R",
};

// Section-heading patterns on a Persona's wiki page
const GAME_PATTERNS = {
  P3R: [/persona 3 reload/i, /\bP3R\b/i],
  P5R: [/persona 5 royal/i, /\bP5R\b/i],
  P4: [/^persona 4(?!\s*(arena|dancing|golden))\s*$/i, /persona 4 golden/i],
  P2EP: [/eternal punishment/i],
  P2IS: [/innocent sin/i],
  P1: [/megami ibunroku/i, /^persona(?: 1)?$/i],
  Q2: [/persona q2/i],
  Q: [/persona q(?!2)\b/i],
};

// Table header -> DB key
const HEADER_KEYS = {
  phys: "phys", physical: "phys", gun: "gun",
  slash: "slash", strike: "strike", pierce: "pierce",
  fire: "fire", ice: "ice", elec: "elec", electric: "elec", electricity: "elec",
  wind: "wind", psy: "psy", psychokinesis: "psy",
  nuke: "nuclear", nuclear: "nuclear", bless: "bless", curse: "curse",
  light: "light", dark: "dark", almighty: "almighty",
};

// Order keys are written in (matches how your file reads)
const KEY_ORDER = ["phys", "slash", "strike", "pierce", "gun", "fire", "ice", "elec", "wind",
  "psy", "nuclear", "bless", "curse", "light", "dark", "almighty"];

// ----------------------------------------------------------------------------
// Parsing helpers (exported shape kept simple so --selftest can exercise them)
// ----------------------------------------------------------------------------
export function mapValue(raw) {
  const t = String(raw).trim().toLowerCase();
  if (/^(-|—|–|−|nm|norm|normal|neutral|none|n\/a|)$/.test(t)) return { v: null };
  if (/^(wk|weak)/.test(t)) return { v: "Weak" };
  if (/^(rs|rst|resist|str\b|strong)/.test(t)) return { v: "Resist" };
  if (/^(nu\b|nul|null|block)/.test(t)) return { v: "Null" };
  if (/^(rp|rep|repel|ref|reflect)/.test(t)) return { v: "Repel" };
  if (/^(dr\b|drn|drain|ab\b|abs|absorb)/.test(t)) return { v: "Drain" };
  return { v: undefined, unknown: raw };
}

export function cleanCell(raw) {
  let s = String(raw);
  s = s.replace(/<ref[\s\S]*?<\/ref>/gi, "").replace(/<ref[^>]*\/>/gi, "");
  // attribute prefix like: style="x" | text
  s = s.replace(/^\s*(?:[a-z-]+\s*=\s*(?:"[^"]*"|'[^']*'|\S+)\s*)+\|(?!\|)/i, "");
  // icon files: [[File:Weak.png|...]] -> Weak
  const f = s.match(/\[\[(?:File|Image):([^|\]]+)/i);
  let fileWord = "";
  if (f) {
    fileWord = f[1].replace(/\.[a-z]+$/i, "").replace(/[_-]/g, " ").trim()
      .split(/\s+/).pop();
  }
  s = s.replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, " ");
  s = s.replace(/\{\{([^|}]+)(?:\|[^}]*)?\}\}/g, "$1");
  s = s.replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1");
  s = s.replace(/<[^>]+>/g, "").replace(/'''?/g, "").replace(/&nbsp;/g, " ");
  s = s.trim();
  return s || fileWord;
}

export function extractTables(text) {
  return text.match(/\{\|[\s\S]*?\n\|\}/g) || [];
}

export function parseTable(tableText) {
  const rows = tableText
    .replace(/^\{\|[^\n]*\n/, "").replace(/\n\|\}$/, "")
    .split(/\n\|-+[^\n]*/)
    .map((rowText) => {
      const cells = [];
      for (const line of rowText.split("\n")) {
        const l = line.trim();
        if (!l || (!l.startsWith("!") && !l.startsWith("|"))) continue;
        if (l.startsWith("|+")) continue; // caption
        const body = l.slice(1);
        for (const c of body.split(/!!|\|\|/)) cells.push(c);
      }
      return cells.map(cleanCell);
    })
    .filter((r) => r.length);
  return rows;
}

// Find a header row (>=5 recognisable element names) + its value row
export function findAffinityRow(tableRows) {
  for (let i = 0; i < tableRows.length - 1; i++) {
    const keys = tableRows[i].map((c) => HEADER_KEYS[c.toLowerCase().replace(/[^a-z]/g, "")]);
    if (keys.filter(Boolean).length < 5) continue;
    for (let j = i + 1; j < tableRows.length; j++) {
      if (tableRows[j].length === keys.length) return { keys, values: tableRows[j] };
    }
  }
  return null;
}

export function parseAffinitiesFromText(sectionText) {
  for (const t of extractTables(sectionText)) {
    const hit = findAffinityRow(parseTable(t));
    if (!hit) continue;
    const out = {}, unknown = [];
    hit.keys.forEach((k, idx) => {
      if (!k) return;
      const { v, unknown: u } = mapValue(hit.values[idx] ?? "");
      if (u !== undefined) unknown.push(`${k}=${u}`);
      else if (v) out[k] = v;
    });
    return { affinities: out, unknown };
  }
  return null;
}

export function splitSections(wikitext) {
  const re = /^(={2,4})\s*(.+?)\s*\1\s*$/gm;
  const heads = [];
  let m;
  while ((m = re.exec(wikitext))) heads.push({ level: m[1].length, title: m[2], start: m.index, bodyStart: re.lastIndex });
  return heads.map((h, i) => {
    let end = wikitext.length;
    for (let j = i + 1; j < heads.length; j++) if (heads[j].level <= h.level) { end = heads[j].start; break; }
    return { title: h.title.replace(/\[\[|\]\]/g, ""), text: wikitext.slice(h.bodyStart, end) };
  });
}

export function affinitiesForGame(wikitext, game) {
  const secs = splitSections(wikitext);
  for (const pat of GAME_PATTERNS[game] || []) {
    for (const s of secs) {
      if (!pat.test(s.title)) continue;
      const r = parseAffinitiesFromText(s.text);
      if (r) return { ...r, section: s.title };
    }
  }
  return null;
}

// ----------------------------------------------------------------------------
// Fetching
// ----------------------------------------------------------------------------
const CACHE = path.resolve(".wiki-cache");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cacheFile = (title) => path.join(CACHE, title.replace(/[^\w.-]+/g, "_") + ".txt");

async function fetchBatch(titles) {
  const url = `${API}?action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&formatversion=2&titles=${encodeURIComponent(titles.join("|"))}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for batch starting ${titles[0]}`);
  const json = await res.json();
  const q = json.query || {};
  const alias = {}; // requested title -> final title
  for (const n of q.normalized || []) alias[n.from] = n.to;
  for (const r of q.redirects || []) alias[r.from] = r.to;
  const byTitle = {};
  for (const p of q.pages || []) {
    byTitle[p.title] = p.missing ? null : p.revisions?.[0]?.slots?.main?.content ?? null;
  }
  const out = {};
  for (const t of titles) {
    let f = t; const seen = new Set();
    while (alias[f] && !seen.has(f)) { seen.add(f); f = alias[f]; }
    out[t] = byTitle[f] ?? null;
  }
  return out;
}

async function getWikitext(titles, refresh) {
  const result = {};
  const need = [];
  fs.mkdirSync(CACHE, { recursive: true });
  for (const t of titles) {
    const f = cacheFile(t);
    if (!refresh && fs.existsSync(f)) {
      const c = fs.readFileSync(f, "utf8");
      result[t] = c === "__MISSING__" ? null : c;
    } else need.push(t);
  }
  for (let i = 0; i < need.length; i += 10) {
    const batch = need.slice(i, i + 10);
    process.stderr.write(`\rFetching ${Math.min(i + 10, need.length)}/${need.length} pages...`);
    const got = await fetchBatch(batch);
    for (const t of batch) {
      result[t] = got[t];
      fs.writeFileSync(cacheFile(t), got[t] ?? "__MISSING__");
    }
    await sleep(400);
  }
  if (need.length) process.stderr.write("\n");
  return result;
}

// ----------------------------------------------------------------------------
// Main
// ----------------------------------------------------------------------------
const wikiTitle = (name) =>
  name.replace(/\s*\([^)]*\)\s*$/, "").trim().replace(/\s+/g, "_");

const fmt = (aff) =>
  "{" + KEY_ORDER.filter((k) => aff[k]).map((k) => `"${k}": "${aff[k]}"`).join(", ") + "}";

function parseArgs(argv) {
  const a = { db: "./personaDB.js", prefer: "latest" };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--db") a.db = argv[++i];
    else if (k === "--only") a.only = argv[++i].split(",").map((s) => s.trim().toLowerCase());
    else if (k === "--prefer") a.prefer = argv[++i];
    else if (["--write", "--fill-empty", "--tag-source", "--debug", "--refresh", "--selftest"].includes(k)) a[k.slice(2).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = true;
  }
  return a;
}

function selftest() {
  const sample = `
==Persona 3 Reload==
{| class="wikitable"
! Slash !! Strike !! Pierce !! Fire !! Ice !! Elec !! Wind !! Light !! Dark
|-
| - || - || Wk || Rs || [[File:Null.png|20px]] || style="x" | Rp || {{Drain}} || Nu || -
|}
==Persona 5 Royal==
{| class="wikitable"
! Phys !! Gun !! Fire !! Ice !! Elec !! Wind !! Psy !! Nuke !! Bless !! Curse
|-
| - || - || Wk || - || - || Rs || - || - || Nu || Rp
|}`;
  const a = affinitiesForGame(sample, "P3R");
  const b = affinitiesForGame(sample, "P5R");
  const ok1 = JSON.stringify(a.affinities) === JSON.stringify({ pierce: "Weak", fire: "Resist", ice: "Null", elec: "Repel", wind: "Drain", light: "Null" });
  const ok2 = JSON.stringify(b.affinities) === JSON.stringify({ fire: "Weak", wind: "Resist", bless: "Null", curse: "Repel" });
  console.log("P3R parse:", ok1 ? "OK" : "FAIL " + JSON.stringify(a));
  console.log("P5R parse:", ok2 ? "OK" : "FAIL " + JSON.stringify(b));
  process.exit(ok1 && ok2 ? 0 : 1);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.selftest) return selftest();

  // Import the ESM db even if the folder has no "type":"module"
  const dbPath = path.resolve(args.db);
  const original = fs.readFileSync(dbPath, "utf8");
  const tmp = path.join(path.dirname(dbPath), ".personaDB.tmp.mjs");
  fs.writeFileSync(tmp, original);
  const { personaDB } = await import(pathToFileURL(tmp).href + "?t=" + Date.now());
  fs.unlinkSync(tmp);

  let entries = personaDB;
  if (args.only) entries = entries.filter((p) => args.only.includes(p.name.toLowerCase()));
  if (args.fillEmpty) entries = entries.filter((p) => !Object.keys(p.affinities || {}).length);
  console.log(`Processing ${entries.length} Personas (${args.write ? "WRITE" : "dry run"}, prefer=${args.prefer})`);

  const titles = [...new Set(entries.map((p) => wikiTitle(p.name)))];
  const pages = await getWikitext(titles, args.refresh);

  const changes = [], unchanged = [], unmatched = [];
  let text = original;

  for (const p of entries) {
    const wt = pages[wikiTitle(p.name)];
    if (!wt) { unmatched.push(`${p.name} (${p.originGame}): no wiki page for "${wikiTitle(p.name)}"`); continue; }

    let order = [...PRIORITY];
    if (args.prefer === "origin" && ORIGIN_HOME[p.originGame]) {
      order = [ORIGIN_HOME[p.originGame], ...order.filter((g) => g !== ORIGIN_HOME[p.originGame])];
    }
    order = [...order, ...FALLBACK];

    let hit = null, game = null;
    for (const g of order) { hit = affinitiesForGame(wt, g); if (hit) { game = g; break; } }

    if (args.debug) {
      console.log(`\n=== ${p.name} ===`);
      console.log("sections:", splitSections(wt).map((s) => s.title).join(" | ") || "(none)");
      console.log("chosen:", game ? `${game} (section "${hit.section}")` : "none");
      if (hit) console.log("parsed:", JSON.stringify(hit.affinities), hit.unknown.length ? "UNKNOWN: " + hit.unknown.join(", ") : "");
    }
    if (!hit) { unmatched.push(`${p.name} (${p.originGame}): page found, but no affinity table parsed (sections: ${splitSections(wt).map((s) => s.title).join(" | ")})`); continue; }
    if (hit.unknown.length) { unmatched.push(`${p.name} (${p.originGame}): unrecognised cell values ${hit.unknown.join(", ")} in ${game}; skipped`); continue; }

    const oldAff = p.affinities || {};
    const same = JSON.stringify(Object.fromEntries(Object.entries(oldAff).filter(([, v]) => String(v).trim() !== "None").map(([k, v]) => [k, String(v).trim()]).sort())) ===
      JSON.stringify(Object.entries(hit.affinities).sort().reduce((o, [k, v]) => ({ ...o, [k]: v }), {}));
    if (same) { unchanged.push(p.name); continue; }

    changes.push({ name: p.name, origin: p.originGame, game, before: fmt2(oldAff), after: fmt(hit.affinities) });

    // splice into the file text
    const idAt = text.indexOf(`id: "${p.id}"`);
    const affAt = idAt < 0 ? -1 : text.indexOf("affinities:", idAt);
    const nextId = idAt < 0 ? -1 : text.indexOf('id: "', idAt + 5);
    if (idAt < 0 || affAt < 0 || (nextId > -1 && nextId < affAt)) { unmatched.push(`${p.name}: could not locate entry in file text`); continue; }
    const re = /affinities:\s*\{[^}]*\}/y; re.lastIndex = affAt;
    const m = re.exec(text);
    if (!m) { unmatched.push(`${p.name}: affinities block not in expected format`); continue; }
    let replacement = `affinities: ${fmt(hit.affinities)}`;
    if (args.tagSource) replacement += `,\n    affinitySource: "${game}"`;
    text = text.slice(0, m.index) + replacement + text.slice(m.index + m[0].length);
  }

  // reports
  const md = [`# Affinity changes (${changes.length})\n`, `Unchanged: ${unchanged.length} | Not updated: ${unmatched.length}\n`];
  for (const c of changes) md.push(`- **${c.name}** (${c.origin} -> ${c.game})\n  - before: \`${c.before}\`\n  - after:  \`${c.after}\``);
  fs.writeFileSync("affinity-report.md", md.join("\n"));
  fs.writeFileSync("unmatched.txt", unmatched.join("\n"));
  console.log(`\nChanged: ${changes.length} | Unchanged: ${unchanged.length} | Not updated: ${unmatched.length}`);
  console.log("Wrote affinity-report.md and unmatched.txt");

  if (args.write) {
    const out = path.join(path.dirname(dbPath), "personaDB.updated.js");
    fs.writeFileSync(out, text);
    console.log("Wrote", out);
  } else console.log("Dry run only: add --write to produce personaDB.updated.js");
}

function fmt2(aff) {
  return "{" + Object.entries(aff).map(([k, v]) => `"${k}": "${String(v).trim()}"`).join(", ") + "}";
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
