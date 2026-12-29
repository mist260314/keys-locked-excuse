// Your Keys Locked Themselves Inside — one-sentence excuse
// for make.fun.
//
// Written after the competition opened (2026-12-29 16:05
// Taipei). The joke turns a lockout into a relationship
// negotiation, in three beats:
//   1. the keys have agency — they locked *themselves* inside,
//      so the owner is the one shut out of the decision;
//   2. the note under the door — "they needed space" is breakup
//      language, delivered at floor level like a ransom demand;
//   3. the condition for coming out — an apology to the spare
//      key, the neglected understudy who has waited in a drawer
//      for exactly this moment of vindication.
// The last beat is the punchline: the spare key was never the
// backup plan, it was the grievance all along.
//
// The program validates the brief before writing entry.txt, so
// no later edit can quietly break the one-sentence rule, the
// length cap, or any beat the joke stands on.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — my keys locked themselves inside, slid a " +
  "note under the door saying they needed space, and won't " +
  "come out until I apologise to the spare key.";

const LIMIT = 160;

interface Rule {
  test: (text: string) => boolean;
  complaint: string;
}

const RULES: Rule[] = [
  { test: (t) => t.length > 0, complaint: "empty excuse" },
  { test: (t) => t.length <= LIMIT, complaint: `over ${LIMIT} characters` },
  { test: (t) => !/[\r\n]/.test(t), complaint: "must stay on one line" },
  { test: (t) => t === t.trim(), complaint: "surrounding whitespace" },
  {
    test: (t) => t.split(/[.!?]+/).filter((p) => p.trim()).length === 1,
    complaint: "exactly one sentence",
  },
  {
    test: (t) => t.startsWith("Sorry I'm late"),
    complaint: "open by owning the lateness",
  },
  {
    test: (t) => t.includes("keys locked themselves inside"),
    complaint: "beat one missing: the keys did it themselves",
  },
  {
    test: (t) => t.includes("note under the door"),
    complaint: "beat two missing: the note under the door",
  },
  {
    test: (t) => t.includes("they needed space"),
    complaint: "beat two missing: breakup language",
  },
  {
    test: (t) => t.endsWith("apologise to the spare key."),
    complaint: "punchline missing: apologise to the spare key",
  },
];

function enforceBrief(text: string): void {
  const broken = RULES.filter((r) => !r.test(text)).map((r) => r.complaint);
  if (broken.length > 0) {
    throw new Error(`keys-locked-excuse rejected: ${broken.join("; ")}`);
  }
}

enforceBrief(EXCUSE);

// Fixed literal plus one trailing newline: every run writes
// byte-identical entry.txt, with no timestamps or randomness,
// so grading sees exactly the same entry on every run — the
// keys may be negotiating, but the output never does.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
console.log(`keys-locked-excuse: wrote entry.txt (${EXCUSE.length} chars)`);
console.log(EXCUSE);
