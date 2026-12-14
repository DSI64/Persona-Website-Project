#!/usr/bin/env node
/**
 * Apply a small, source-checked affinity continuation to personaDB.js.
 * Run from the repository root:
 *   node applyPersonaAffinityContinuation.mjs
 *
 * A timestamped backup is created beside personaDB.js before writing.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const CANDIDATES = [
  path.join('Persona', 'Frontend', 'src', 'data', 'personaDB.js'),
  path.join('src', 'data', 'personaDB.js'),
];

const VERIFIED_PATCHES = {
  // Persona 1: Aonbharr's game-specific affinity labels.
  aonbarr: { tech: 'Null', rush: 'Null', whip: 'Weak', gun: 'Weak' },
  // Persona 2: Eternal Punishment: PH is weak; magic is strong/resisted.
  yebisu: { magic: 'Resist', ph: 'Weak' },
  // Persona 3 Reload: latest documented Moros profile (Jin's Persona).
  moros: { fire: 'Repel', dark: 'Repel' },
  // Persona 3 Reload: latest documented Hypnos profile.
  hypnos: { light: 'Repel', dark: 'Drain' },
  // Persona 5 Royal DLC profile is later than its Persona 3 Portable debut.
  'orpheus-female': { elec: 'Weak', bless: 'Resist', curse: 'Weak' },
  // P5X Phoenix is the same Chinese mythological bird as Persona 4's Feng Huang.
  'feng-huang': { ice: 'Resist', elec: 'Weak', wind: 'Resist' },
};

// These are navigator/support-only Personas. Their affinities must remain blank.
const NAVIGATION_IDS = ['lucia', 'juno', 'himiko', 'kanzeon', 'necronomicon'];

// Cerberus debuted in Persona 3, but its newest available Persona profile is P5X.
const CERBERUS_LATEST_PROFILE = { ice: 'Weak', fire: 'Resist', nuclear: 'Resist' };

async function locateDatabase() {
  const explicit = process.env.PERSONA_DB_PATH;
  if (explicit) {
    const resolved = path.resolve(explicit);
    await fs.access(resolved);
    return resolved;
  }
  for (const candidate of CANDIDATES) {
    const resolved = path.resolve(candidate);
    try {
      await fs.access(resolved);
      return resolved;
    } catch {
      // Try the next supported working directory.
    }
  }
  throw new Error(
    'Could not find Persona/Frontend/src/data/personaDB.js. Run this script from the repository root or set PERSONA_DB_PATH.'
  );
}

function extractTopLevelObjects(source) {
  const arrayStart = source.indexOf('[', source.indexOf('export const personaDB'));
  if (arrayStart < 0) throw new Error('Could not find the personaDB array.');

  const objects = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  let start = -1;

  for (let i = arrayStart + 1; i < source.length; i += 1) {
    const c = source[i];
    const next = source[i + 1];

    if (lineComment) {
      if (c === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (c === '*' && next === '/') {
        blockComment = false;
        i += 1;
      }
      continue;
    }
    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (c === '\\') {
        escaped = true;
        continue;
      }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '/' && next === '/') {
      lineComment = true;
      i += 1;
      continue;
    }
    if (c === '/' && next === '*') {
      blockComment = true;
      i += 1;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      quote = c;
      continue;
    }
    if (c === '{') {
      if (depth === 0) start = i;
      depth += 1;
      continue;
    }
    if (c === '}') {
      depth -= 1;
      if (depth < 0) throw new Error('Unbalanced braces in personaDB.js.');
      if (depth === 0 && start >= 0) {
        objects.push({ start, end: i + 1, text: source.slice(start, i + 1) });
        start = -1;
      }
      continue;
    }
    if (c === ']' && depth === 0) break;
  }
  if (depth !== 0) throw new Error('Unclosed object in personaDB.js.');
  return objects;
}

function readStringField(objectText, key) {
  const match = new RegExp(`\\b${key}\\s*:\\s*(["'])(.*?)\\1`).exec(objectText);
  return match?.[2] ?? null;
}

function findStringFieldRange(objectText, key) {
  const match = new RegExp(`\\b${key}\\s*:\\s*(["'])(.*?)\\1`).exec(objectText);
  if (!match) return null;
  const valueStart = match.index + match[0].indexOf(match[1]);
  return { start: valueStart, end: valueStart + match[2].length + 2, value: match[2] };
}

function findObjectFieldRange(objectText, key) {
  const match = new RegExp(`\\b${key}\\s*:\\s*`).exec(objectText);
  if (!match) return null;
  const start = objectText.indexOf('{', match.index + match[0].length);
  if (start < 0) return null;

  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = start; i < objectText.length; i += 1) {
    const c = objectText[i];
    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (c === '\\') {
        escaped = true;
        continue;
      }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      continue;
    }
    if (c === '{') depth += 1;
    if (c === '}') {
      depth -= 1;
      if (depth === 0) return { start, end: i + 1 };
    }
  }
  throw new Error(`Could not parse the ${key} object.`);
}

function readAffinities(objectText, id) {
  const range = findObjectFieldRange(objectText, 'affinities');
  if (!range) throw new Error(`Record ${id} has no affinities property.`);
  try {
    return JSON.parse(objectText.slice(range.start, range.end));
  } catch {
    throw new Error(`Record ${id} has an affinities object that is not valid JSON-style data.`);
  }
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

const filePath = await locateDatabase();
const original = await fs.readFile(filePath, 'utf8');
const objects = extractTopLevelObjects(original);
if (objects.length !== 634) {
  throw new Error(`Expected the 634-record compendium, but found ${objects.length}. No files were changed.`);
}

const byId = new Map();
for (const object of objects) {
  const id = readStringField(object.text, 'id');
  if (!id) throw new Error('Found a Persona without an id.');
  if (byId.has(id)) throw new Error(`Duplicate Persona id: ${id}`);
  byId.set(id, object);
}

const edits = [];
const changed = [];
function scheduleObject(id, target, policy = 'blank-only') {
  const record = byId.get(id);
  if (!record) throw new Error(`Could not find Persona id: ${id}`);
  const range = findObjectFieldRange(record.text, 'affinities');
  if (!range) throw new Error(`Persona ${id} has no affinities property.`);
  const current = JSON.parse(record.text.slice(range.start, range.end));
  if (canonical(current) === canonical(target)) return;

  if (policy === 'blank-only' && Object.keys(current).length > 0) {
    throw new Error(`Refusing to overwrite existing affinities for ${id}: ${JSON.stringify(current)}`);
  }
  if (policy === 'cerberus' && Object.keys(current).length > 0) {
    const priorKnown = { fire: 'Null', light: 'Weak', dark: 'Null' };
    if (canonical(current) !== canonical(priorKnown)) {
      throw new Error(`Cerberus has an unexpected current profile: ${JSON.stringify(current)}`);
    }
  }

  edits.push({
    start: record.start + range.start,
    end: record.start + range.end,
    replacement: JSON.stringify(target),
  });
  changed.push(id);
}

for (const [id, profile] of Object.entries(VERIFIED_PATCHES)) {
  scheduleObject(id, profile, 'blank-only');
}

// Keep the five known navigator Personas blank, even if an earlier local edit filled them.
for (const id of NAVIGATION_IDS) scheduleObject(id, {}, 'navigation-blank');

const cerberus = byId.get('cerberus');
if (!cerberus) throw new Error('Could not find Cerberus.');
const origin = findStringFieldRange(cerberus.text, 'originGame');
if (!origin) throw new Error('Cerberus is missing originGame.');
if (origin.value === 'P1') {
  edits.push({
    start: cerberus.start + origin.start,
    end: cerberus.start + origin.end,
    replacement: '"P3"',
  });
  changed.push('cerberus.originGame');
} else if (origin.value !== 'P3') {
  throw new Error(`Cerberus has unexpected originGame ${origin.value}.`);
}
scheduleObject('cerberus', CERBERUS_LATEST_PROFILE, 'cerberus');

// Apply in reverse order so offsets from the original file remain valid.
edits.sort((a, b) => b.start - a.start);
let updated = original;
for (const edit of edits) {
  updated = updated.slice(0, edit.start) + edit.replacement + updated.slice(edit.end);
}

// Parse and verify the exact output before creating a backup or writing it.
const verifiedObjects = extractTopLevelObjects(updated);
if (verifiedObjects.length !== 634) throw new Error('Record count changed during patching.');
const verifiedById = new Map(verifiedObjects.map((o) => [readStringField(o.text, 'id'), o]));
for (const [id, profile] of Object.entries(VERIFIED_PATCHES)) {
  const actual = readAffinities(verifiedById.get(id).text, id);
  if (canonical(actual) !== canonical(profile)) throw new Error(`Post-patch verification failed for ${id}.`);
}
for (const id of NAVIGATION_IDS) {
  if (canonical(readAffinities(verifiedById.get(id).text, id)) !== '{}') {
    throw new Error(`Navigation Persona ${id} is not blank after patching.`);
  }
}
if (readStringField(verifiedById.get('cerberus').text, 'originGame') !== 'P3') {
  throw new Error('Cerberus originGame verification failed.');
}
if (canonical(readAffinities(verifiedById.get('cerberus').text, 'cerberus')) !== canonical(CERBERUS_LATEST_PROFILE)) {
  throw new Error('Cerberus latest-affinity verification failed.');
}

if (updated === original) {
  console.log('No changes needed: the database already matches this continuation patch.');
} else {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = `${filePath}.backup-${stamp}`;
  const tempPath = `${filePath}.tmp-${stamp}`;
  await fs.copyFile(filePath, backupPath);
  await fs.writeFile(tempPath, updated, 'utf8');
  await fs.rename(tempPath, filePath);
  console.log(`Backup created: ${backupPath}`);
  console.log(`Updated: ${filePath}`);
}

console.log(`Persona records verified: ${verifiedObjects.length}`);
console.log(`New blank profiles filled: ${Object.keys(VERIFIED_PATCHES).length}`);
console.log('Cerberus originGame: P1 → P3');
console.log('Cerberus affinities updated to latest P5X profile.');
console.log(`Navigation Personas kept blank: ${NAVIGATION_IDS.join(', ')}`);
console.log(`Changed entries: ${[...new Set(changed)].join(', ') || 'none'}`);
