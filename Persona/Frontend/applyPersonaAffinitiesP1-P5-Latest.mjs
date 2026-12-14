import fs from "node:fs";
import path from "node:path";

// Run from Persona/Frontend. This script downloads verified resistance data
// from the public Megaten Fusion Tool datasets and applies the newest supported
// mainline P1-P5 profile available for each Persona identity. It changes only
// affinity objects in the P1-P5 database sections; P5X is handled separately.

const TARGET = path.resolve(process.cwd(), "src/data/personaDB.js");
const BACKUP = `${TARGET}.before-p1-p5-latest-affinity-update`;
const SOURCE_ROOT = "https://raw.githubusercontent.com/aqiu384/megaten-fusion-tool/master/src/app/";

const SOURCES = [
  { label: "Persona 1", path: "p1/data/demon-data.json", rank: 1, kind: "p1" },
  { label: "Persona 2: Innocent Sin", path: "p2t/data/demon-data.json", rank: 2, kind: "p2" },
  { label: "Persona 2: Eternal Punishment", path: "p2b/data/demon-data.json", rank: 3, kind: "p2" },
  { label: "Persona 3", path: "p3/data/van-demon-data.json", rank: 4, kind: "p3" },
  { label: "Persona 3 FES", path: "p3/data/fes-demon-data.json", rank: 5, kind: "p3" },
  { label: "Persona 3 Portable", path: "p3/data/p3p-demon-data.json", rank: 6, kind: "p3" },
  { label: "Persona 3 party Personas", path: "p3/data/van-party-data.json", rank: 4, kind: "p3" },
  { label: "Persona 3 FES party Personas", path: "p3/data/fes-party-data.json", rank: 5, kind: "p3" },
  { label: "Persona 3 Portable party Personas", path: "p3/data/p3p-party-data.json", rank: 6, kind: "p3" },
  { label: "Persona 3 Reload", path: "p3r/data/demon-data.json", rank: 12, kind: "p3r" },
  { label: "Persona 3 Reload: Episode Aigis", path: "p3r/data/aeg-demon-data.json", rank: 13, kind: "p3r" },
  { label: "Persona 3 Reload party Personas", path: "p3r/data/party-data.json", rank: 12, kind: "p3r" },
  { label: "Persona 3 Reload: Episode Aigis party Personas", path: "p3r/data/aeg-party-data.json", rank: 13, kind: "p3r" },
  { label: "Persona 4", path: "p4/data/demon-data.json", rank: 7, kind: "p4" },
  { label: "Persona 4 party Personas", path: "p4/data/party-data.json", rank: 7, kind: "p4" },
  { label: "Persona 4 Golden", path: "p4/data/golden-demon-data.json", rank: 8, kind: "p4" },
  { label: "Persona 4 Golden party Personas", path: "p4/data/golden-party-data.json", rank: 8, kind: "p4" },
  { label: "Persona 5", path: "p5/data/demon-data.json", rank: 9, kind: "p5" },
  { label: "Persona 5 Royal", path: "p5/data/roy-demon-data.json", rank: 10, kind: "p5" },
  { label: "Persona 5 Royal party Personas", path: "p5/data/roy-party-data.json", rank: 10, kind: "p5" },
];

const TARGET_GAMES = new Set(["P1", "P2IS", "P2EP", "P3", "P3P", "P4", "P4G", "P5", "P5R"]);

const CODE_MAPS = {
  p1: { X: 6300, x: 6200, W: 6175, w: 6150, V: 6125, "-": 5100, T: 4075, s: 4050, S: 4025, n: 3000, R: 2050, r: 2100, Q: 2200, D: 1050, d: 1100 },
  p2: { x: 6200, w: 6150, "-": 5100, T: 4075, s: 4050, S: 4025, n: 3100, R: 2050, r: 2100, d: 1100 },
  p3: { w: 60125, "-": 50100, S: 50050, T: 50005, s: 40050, N: 30100, n: 30100, r: 20100, d: 10100 },
  p3r: { z: 61275, w: 60125, u: 50250, v: 50200, V: 50200, "-": 50100, _: 50100, s: 40050, S: 40050, t: 40025, T: 40025, n: 30100, r: 20100, d: 10100 },
  p4: { "2": 50200, "3": 50300, "4": 50400, "5": 50500, "9": 51275, Z: 61275, w: 60125, "-": 50100, S: 50050, T: 50005, s: 40050, N: 30100, n: 30100, r: 20100, d: 10100 },
  p5: { w: 60125, W: 60125, x: 60125, z: 60125, "-": 50100, A: 50100, a: 50100, s: 40050, S: 40050, n: 30100, N: 30100, _: 30100, r: 20100, R: 20100, d: 10100, D: 10100 },
};


function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!fs.existsSync(TARGET)) {
  fail(`Could not find ${TARGET}. Run this script from Persona/Frontend.`);
}
if (typeof fetch !== "function") {
  fail("This script needs Node.js 18 or newer because it uses the built-in fetch().");
}

function parsePersonaObjects(source) {
  const declaration = source.indexOf("export const personaDB");
  if (declaration < 0) throw new Error("Could not find export const personaDB in personaDB.js.");
  const arrayStart = source.indexOf("[", declaration);
  if (arrayStart < 0) throw new Error("Could not find the Persona database array.");

  const objects = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  let objectStart = -1;

  for (let i = arrayStart + 1; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];

    if (lineComment) {
      if (char === "\n") lineComment = false;
      continue;
    }
    if (blockComment) {
      if (char === "*" && next === "/") { blockComment = false; i += 1; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (char === "\\") { escaped = true; continue; }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "/" && next === "/") { lineComment = true; i += 1; continue; }
    if (char === "/" && next === "*") { blockComment = true; i += 1; continue; }
    if (char === "'" || char === '"' || char === "`") { quote = char; continue; }

    if (char === "{") {
      if (depth === 0) objectStart = i;
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0 && objectStart >= 0) {
        objects.push({ start: objectStart, end: i + 1, text: source.slice(objectStart, i + 1) });
        objectStart = -1;
      }
    } else if (char === "]" && depth === 0) {
      break;
    }
  }

  return objects.map((entry) => {
    const readString = (key) => {
      const match = entry.text.match(new RegExp(`\\b${key}\\s*:\\s*([\\\"'])(.*?)\\1`));
      return match?.[2] ?? "";
    };
    const affinityProperty = entry.text.match(/\baffinities\s*:\s*/);
    if (!affinityProperty) throw new Error(`Persona object at byte ${entry.start} has no affinities object.`);
    const localStart = affinityProperty.index + affinityProperty[0].length;
    const openBrace = entry.text.indexOf("{", localStart);
    if (openBrace < 0) throw new Error(`Could not locate affinities object for ${readString("name") || readString("id")}.`);
    let braceDepth = 0;
    let stringQuote = null;
    let stringEscape = false;
    let localEnd = -1;
    for (let j = openBrace; j < entry.text.length; j += 1) {
      const character = entry.text[j];
      if (stringQuote) {
        if (stringEscape) { stringEscape = false; continue; }
        if (character === "\\") { stringEscape = true; continue; }
        if (character === stringQuote) stringQuote = null;
        continue;
      }
      if (character === '"' || character === "'") { stringQuote = character; continue; }
      if (character === "{") braceDepth += 1;
      if (character === "}") {
        braceDepth -= 1;
        if (braceDepth === 0) { localEnd = j + 1; break; }
      }
    }
    if (localEnd < 0) throw new Error(`Unterminated affinities object for ${readString("name") || readString("id")}.`);
    const affinityText = entry.text.slice(openBrace, localEnd);
    let affinities;
    try { affinities = JSON.parse(affinityText); }
    catch { throw new Error(`Could not parse affinities for ${readString("name") || readString("id")}.`); }
    return {
      ...entry,
      id: readString("id"),
      name: readString("name"),
      game: readString("originGame"),
      affinities,
      affinityStart: entry.start + openBrace,
      affinityEnd: entry.start + localEnd,
    };
  });
}

function normalizeName(value) {
  let name = String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  name = name.replace(/\s*\((?:P\s*[1-5]|P5X|Persona\s*2)\)\s*$/i, "");
  name = name.replace(/\s+\[(?:P\s*[1-5]|P5X)\]\s*$/i, "");
  name = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const aliases = {
    koropokguru: "koropokkuru",
    koropokkur: "koropokkuru",
    girimehkala: "girimekhala",
    heinir: "hoenir",
    ildana: "ildanach",
    amurtart: "ameretat",
    taotie: "taotie",
    zochoten: "zouchouten",
    kuvanda: "kumbhanda",
  };
  return aliases[name] || name;
}

function statusFromCode(character, codeMap) {
  const value = codeMap[character];
  if (value === undefined) return null;
  const largeScale = value >= 10000;
  const neutral = largeScale ? 50100 : 5100;
  if (value === neutral) return "Neutral";
  if (value > neutral) return "Weak";
  if (value >= (largeScale ? 40000 : 4000)) return "Resist";
  if (value >= (largeScale ? 30000 : 3000)) return "Null";
  if (value >= (largeScale ? 20000 : 2000)) return "Repel";
  return "Drain";
}

function makeProfile(record, kind, allowedKeys) {
  const result = {};
  const add = (key, character, codeMap) => {
    if (!key || !allowedKeys.has(key)) return;
    const status = statusFromCode(character, codeMap);
    if (status && status !== "Neutral") result[key] = status;
  };

  if (kind === "p1") {
    const physical = String(record.presists || "").split("");
    const magic = String(record.mresists || "").split("");
    [["sword", 0], ["strike", 7], ["gun", 8], ["ranged", 11], ["rush", 13]].forEach(([key, index]) => add(key, physical[index], CODE_MAPS.p1));
    [["fire", 0], ["ice", 1], ["wind", 2], ["earth", 3], ["elec", 4], ["nuclear", 5], ["blast", 6], ["gravity", 7], ["expel", 8], ["death", 10], ["curse", 11], ["almighty", 13]].forEach(([key, index]) => add(key, magic[index], CODE_MAPS.p1));
  } else if (kind === "p2") {
    const values = String(record.resists || "").split("");
    [["slash", 0], ["gun", 1], ["strike", 2], ["havoc", 4], ["fire", 5], ["water", 6], ["wind", 7], ["earth", 8], ["ice", 9], ["elec", 10], ["nuclear", 11], ["light", 12], ["dark", 13], ["gravity", 14], ["psy", 16]].forEach(([key, index]) => add(key, values[index], CODE_MAPS.p2));
    const physicalStatuses = [0, 2, 3, 4].map((index) => statusFromCode(values[index], CODE_MAPS.p2) || "Neutral");
    if (physicalStatuses[0] !== "Neutral" && physicalStatuses.every((value) => value === physicalStatuses[0]) && allowedKeys.has("phys")) result.phys = physicalStatuses[0];
  } else {
    const values = String(record.resists || "").split("");
    const layouts = {
      p3: ["slash", "strike", "pierce", "fire", "ice", "elec", "wind", "light", "dark", "almighty"],
      p3r: ["slash", "strike", "pierce", "fire", "ice", "elec", "wind", "light", "dark", "almighty"],
      p4: ["phys", "fire", "ice", "elec", "wind", "light", "dark", "almighty"],
      p5: ["phys", "gun", "fire", "ice", "elec", "wind", "psy", "nuclear", "bless", "curse"],
    };
    layouts[kind].forEach((key, index) => add(key, values[index], CODE_MAPS[kind]));
  }
  return result;
}

async function fetchJson(relativePath) {
  const url = SOURCE_ROOT + relativePath;
  const response = await fetch(url, { headers: { "User-Agent": "PersonaWebsiteAffinityUpdater/1.0" } });
  if (!response.ok) throw new Error(`Source download failed (${response.status}) for ${url}`);
  return response.json();
}

const original = fs.readFileSync(TARGET, "utf8");
const personas = parsePersonaObjects(original);
if (personas.length !== 634) throw new Error(`Expected 634 Persona records; found ${personas.length}. No file was changed.`);

const allowedKeys = new Set(personas.flatMap((persona) => Object.keys(persona.affinities)));
const latestProfiles = new Map();
const loadedSources = [];

for (const source of SOURCES) {
  const data = await fetchJson(source.path);
  let profilesFound = 0;
  for (const [sourceName, record] of Object.entries(data)) {
    const hasResistances = source.kind === "p1"
      ? Boolean(record.presists && record.mresists)
      : Boolean(record.resists);
    if (!hasResistances) continue;
    const profile = makeProfile(record, source.kind, allowedKeys);
    const key = normalizeName(sourceName);
    const previous = latestProfiles.get(key);
    if (!previous || source.rank >= previous.rank) {
      latestProfiles.set(key, { rank: source.rank, source: source.label, profile });
    }
    profilesFound += 1;
  }
  loadedSources.push({ source: source.label, entriesWithResistanceData: profilesFound });
}

const matchedByGame = {};
const sourceCounts = {};
let blankRecordsCovered = 0;
let recordsMatched = 0;
const replacements = [];
const unmatchedBlank = [];

for (const persona of personas) {
  if (!TARGET_GAMES.has(persona.game)) continue;
  const match = latestProfiles.get(normalizeName(persona.name));
  if (!match) {
    if (Object.keys(persona.affinities).length === 0) unmatchedBlank.push(`${persona.name} (${persona.game})`);
    continue;
  }
  recordsMatched += 1;
  if (Object.keys(persona.affinities).length === 0) blankRecordsCovered += 1;
  matchedByGame[persona.game] = (matchedByGame[persona.game] || 0) + 1;
  sourceCounts[match.source] = (sourceCounts[match.source] || 0) + 1;
  for (const [key, value] of Object.entries(match.profile)) {
    if (!allowedKeys.has(key)) throw new Error(`New affinity key would be introduced: ${key}`);
    if (!["Weak", "Resist", "Null", "Repel", "Drain"].includes(value)) throw new Error(`Invalid affinity status ${value} for ${persona.name}.${key}`);
  }
  if (JSON.stringify(persona.affinities) !== JSON.stringify(match.profile)) {
    replacements.push({ start: persona.affinityStart, end: persona.affinityEnd, value: JSON.stringify(match.profile) });
  }
}

if (recordsMatched === 0) throw new Error("No Persona names matched the source datasets. No file was changed.");

// Replace from the end of the file so earlier source offsets remain valid.
let updated = original;
for (const replacement of replacements.sort((a, b) => b.start - a.start)) {
  updated = updated.slice(0, replacement.start) + replacement.value + updated.slice(replacement.end);
}

const verifyPersonas = parsePersonaObjects(updated);
if (verifyPersonas.length !== 634) throw new Error("Persona count changed during the update. No file was written.");
for (const persona of verifyPersonas) {
  for (const [key, value] of Object.entries(persona.affinities)) {
    if (!allowedKeys.has(key)) throw new Error(`Unexpected affinity key ${key} on ${persona.name}.`);
    if (typeof value !== "string") throw new Error(`Invalid affinity value on ${persona.name}.${key}.`);
  }
}

// Check that everything outside affinity objects is byte-for-byte unchanged.
const stripAffinityObjects = (sourceText) => {
  let stripped = sourceText;
  const spans = parsePersonaObjects(sourceText).map(({ affinityStart, affinityEnd }) => ({ affinityStart, affinityEnd })).sort((a, b) => b.affinityStart - a.affinityStart);
  for (const span of spans) stripped = stripped.slice(0, span.affinityStart) + "{}" + stripped.slice(span.affinityEnd);
  return stripped;
};
if (stripAffinityObjects(original) !== stripAffinityObjects(updated)) {
  throw new Error("A non-affinity field changed. No file was written.");
}

if (!fs.existsSync(BACKUP)) fs.copyFileSync(TARGET, BACKUP);
fs.writeFileSync(TARGET, updated, "utf8");

console.log("Latest-game Persona affinity update applied successfully.");
console.log(`Persona records in database: ${verifyPersonas.length}`);
console.log(`Records matched to a supported P1-P5 profile: ${recordsMatched}`);
console.log(`Affinity objects actually changed: ${replacements.length}`);
console.log(`Previously blank records covered in this pass: ${blankRecordsCovered}`);
console.log("Updated records by database section:", JSON.stringify(matchedByGame));
console.log("Latest source selected by record:", JSON.stringify(sourceCounts));
console.log(`Blank P1-P5 records with no matching resistance profile: ${unmatchedBlank.length}`);
console.log("Unmatched blank records:", JSON.stringify(unmatchedBlank));
console.log("Downloaded source files:", JSON.stringify(loadedSources));
console.log("Only existing affinity keys and source-supported profile statuses were written.");
console.log("All non-affinity Persona data was verified unchanged.");
console.log(`Backup: ${BACKUP}`);
console.log(`Updated: ${TARGET}`);
