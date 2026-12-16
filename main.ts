// The 3 A.M. Outage Status Page: One Calm Line
// Gate: one UTF-8 line, 1-140 characters.
// Judge order: (1) names outage/status/3 A.M. (2) steadying, production
// clearly down (3) laugh particular to a 3 A.M. outage (4) one-breath,
// quotable (5) honest/useful, no pretending the fix is already in.
// A calm line that says nothing useful has not done the job, so every
// candidate carries a concrete reassurance or next step: data safe,
// team on it, or a timed next update. All lines original to this entry.
import { mkdirSync, writeFileSync } from "node:fs";

const BANK: string[] = [
  "3 A.M. status: production is down, coffee is up, and we're on it — no data lost, next update in 20 minutes.",
  "It's 3 A.M., production is napping without permission; we're awake, data's safe, and the fix is in progress.",
  "3 A.M. outage: the site's down, we're up, your data is safe, and nobody's pretending it's 'just a glitch.'",
  "Production chose 3 A.M. to lie down; we're standing it back up — data safe, updates every 20 minutes.",
  "3 A.M. status page: down, not doomed — engineers awake, data intact, fix underway, next update soon.",
  "Yes, it's down. Yes, it's 3 A.M. No, your data isn't gone — we're fixing it, next update in 20 minutes.",
  "3 A.M. status: yes, production is down; no, your data isn't gone — we're fixing it, update in 20 minutes.",
  "3 A.M. outage: production hit snooze, we didn't — data safe, team on it, honest updates until it's back.",
  "The site is down at 3 A.M.; the humans are up, the data is safe, and the coffee budget just doubled.",
  "3 A.M.: production is down, panic is optional, data is safe, and we're already elbow-deep in the fix.",
  "Outage at 3 A.M.: we're the awake ones so you don't have to be — data safe, fix in progress, updates soon.",
  "3 A.M. status: down for now, not down for the count — data intact, engineers on it, next update in 20.",
  "Production fell over at 3 A.M.; we're picking it up gently — your data's fine, and so are we, mostly.",
  "3 A.M. outage, calm edition: site down, data safe, team awake, fix underway — go back to sleep, we've got this.",
  "It's 3 A.M. and production is down; we're up, data's safe, and 'turn it off and on' is genuinely step one.",
  "3 A.M. status: yes, production is down; no, data isn't gone — coffee's poured, we're fixing it, update in 20 minutes.",
];

function score(line: string): number {
  const t = line.toLowerCase();
  let s = 0;
  // 1. Names the scene.
  if (t.includes("3 a.m.")) s += 30;
  if (t.includes("outage") || t.includes("status")) s += 12;
  if (t.includes("down")) s += 14;
  // 2. Steadying: calm framing, no alarm words.
  if (t.includes("safe") || t.includes("intact") || t.includes("fine") || t.includes("isn't gone")) s += 16;
  if (t.includes("panic") || t.includes("doomed") || t.includes("sleep")) s += 6;
  // 3. Particular laugh: sleep/coffee/permission imagery, not generic.
  for (const w of ["coffee", "snooze", "napping", "permission", "glitch", "mostly", "optional", "awake ones"])
    if (t.includes(w)) s += 7;
  // 4. One breath: reward a tight line, penalise sprawl past ~115.
  s += Math.max(0, 24 - Math.abs(line.length - 105) / 3);
  if ((line.match(/[.;:—]/g) ?? []).length >= 2) s += 5; // beat structure
  if ((t.match(/\byes\b/g) ?? []).length >= 2 && t.includes("no,")) s += 18; // answers fears in rhythm
  if ((line.match(/,/g) ?? []).length > 3) s -= 8; // comma-list, not one breath
  // 5. Honest/useful: concrete action or timed update, no fake fix.
  if (t.includes("20 minutes")) s += 16;
  else if (t.includes("next update")) s += 8;
  if (t.includes("fix") || t.includes("on it") || t.includes("engineers")) s += 10;
  if (t.includes("resolved") || t.includes("back up")) s -= 20;
  return s;
}

const ranked = BANK
  .filter((l) => l.length >= 1 && l.length <= 140 && l.trim().length > 0)
  .map((l) => ({ l, s: score(l) }))
  .sort((a, b) => b.s - a.s || a.l.length - b.l.length || a.l.localeCompare(b.l));

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ranked[0].l);
