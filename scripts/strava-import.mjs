#!/usr/bin/env node
// Summarize a Strava bulk export (activities.csv) into src/data/running-stats.json.
//
//   npm run strava -- ~/Downloads/export_12345/activities.csv
//
// Only aggregates are written (monthly distance, yearly totals). The raw CSV
// (heart rate, start times, notes, media paths) never enters the repo.
// Races are curated by hand in src/data/races.ts; this script lists likely
// race activities so you can add new ones there.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const csvPath = process.argv[2];
if (!csvPath) {
  console.error('Usage: npm run strava -- <path/to/activities.csv>');
  process.exit(1);
}

/** Minimal RFC 4180 parser (quoted fields, escaped quotes, newlines in quotes). */
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length > 1);
}

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const JST_OFFSET_MS = 9 * 3600 * 1000;

/** "Dec 15, 2026, 7:33:21 AM" (UTC, as Strava exports it) -> epoch ms. */
function parseStravaDate(s) {
  const m = s.match(/^(\w{3}) (\d{1,2}), (\d{4}), (\d{1,2}):(\d{2}):(\d{2}) (AM|PM)$/);
  if (!m) throw new Error(`Unrecognized date: ${s}`);
  let h = Number(m[4]) % 12;
  if (m[7] === 'PM') h += 12;
  return Date.UTC(Number(m[3]), MONTHS[m[1]], Number(m[2]), h, Number(m[5]), Number(m[6]));
}
const jst = (ms) => new Date(ms + JST_OFFSET_MS); // read with getUTC*()
const monthKey = (ms) => { const d = jst(ms); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`; };
const dayKey = (ms) => jst(ms).toISOString().slice(0, 10);

const [header, ...data] = parseCsv(readFileSync(csvPath, 'utf8'));
const col = (name, which = 'first') => {
  const idx = header.reduce((acc, h, i) => (h === name ? [...acc, i] : acc), []);
  if (!idx.length) throw new Error(`Column not found: ${name}`);
  return which === 'last' ? idx[idx.length - 1] : idx[0];
};
const C = {
  id: col('Activity ID'),
  date: col('Activity Date'),
  name: col('Activity Name'),
  type: col('Activity Type'),
  elapsed: col('Elapsed Time', 'last'),
  moving: col('Moving Time'),
  meters: col('Distance', 'last'), // the second "Distance" column is in metres
  tag: header.length - 1,
};

let runs = data
  .filter((r) => r[C.type] === 'Run')
  .map((r) => ({
    id: r[C.id],
    start: parseStravaDate(r[C.date]),
    name: r[C.name],
    km: Number(r[C.meters]) / 1000 || 0,
    elapsed: Number(r[C.elapsed]) || 0,
    moving: Number(r[C.moving]) || 0,
    tags: (r[C.tag] || '').split('|'),
  }))
  .filter((r) => r.km > 0)
  .sort((a, b) => a.start - b.start);

// Drop duplicate recordings: a run that starts before the previous kept run ends
// (e.g. the same run uploaded from two devices). Keep the longer one.
const kept = [];
const dropped = [];
for (const run of runs) {
  const prev = kept[kept.length - 1];
  if (prev && run.start < prev.start + prev.elapsed * 1000) {
    const [keep, drop] = run.km > prev.km ? [run, prev] : [prev, run];
    kept[kept.length - 1] = keep;
    dropped.push(drop);
  } else kept.push(run);
}
runs = kept;

// Monthly totals, with empty months filled in so gaps show as gaps.
const byMonth = new Map();
for (const r of runs) {
  const k = monthKey(r.start);
  const m = byMonth.get(k) ?? { km: 0, runs: 0 };
  m.km += r.km; m.runs += 1;
  byMonth.set(k, m);
}
const first = runs[0].start, last = runs[runs.length - 1].start;
const monthly = [];
const lastMonth = monthKey(last);
for (let d = jst(first); ; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) {
  const k = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  const m = byMonth.get(k) ?? { km: 0, runs: 0 };
  monthly.push({ month: k, km: Math.round(m.km * 10) / 10, runs: m.runs });
  if (k === lastMonth) break;
}

const years = [...new Set(runs.map((r) => jst(r.start).getUTCFullYear()))].map((year) => {
  const rs = runs.filter((r) => jst(r.start).getUTCFullYear() === year);
  return { year, runs: rs.length, km: Math.round(rs.reduce((s, r) => s + r.km, 0)) };
});

const stats = {
  generatedFrom: 'Strava export',
  firstRun: dayKey(first),
  lastRun: dayKey(last),
  totals: {
    runs: runs.length,
    km: Math.round(runs.reduce((s, r) => s + r.km, 0)),
    hours: Math.round(runs.reduce((s, r) => s + r.moving, 0) / 3600),
  },
  years,
  monthly,
};

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/running-stats.json');
writeFileSync(out, JSON.stringify(stats, null, 2) + '\n');

const fmt = (s) => { s = Math.round(s); return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
console.log(`Wrote ${out}`);
console.log(`${stats.totals.runs} runs · ${stats.totals.km} km · ${stats.totals.hours} h · ${stats.firstRun} → ${stats.lastRun}`);
if (dropped.length) {
  console.log('\nSkipped overlapping duplicate recordings:');
  for (const d of dropped) console.log(`  ${dayKey(d.start)}  ${d.km.toFixed(2)} km  ${d.name}`);
}
const raceLike = runs.filter((r) => r.tags.includes('race') || /race|marathon|ekiden|駅伝|30km/i.test(r.name));
console.log('\nLikely races (curate in src/data/races.ts):');
for (const r of raceLike) console.log(`  ${dayKey(r.start)}  ${r.km.toFixed(2)} km  ${fmt(r.elapsed)}  ${r.name}`);
