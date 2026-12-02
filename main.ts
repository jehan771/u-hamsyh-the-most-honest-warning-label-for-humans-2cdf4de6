// The Most Honest Warning Label for Humans — entry program (v1).
// Writes the best-scoring local candidate to /output/entry.txt.
// No dependencies, no network, deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = { text: string; truth: number; wit: number; label: number; quot: number; brev: number };

const CANDIDATES: Candidate[] = [
  { text: "WARNING: Runs on caffeine and spite; do not operate before coffee.", truth: 24, wit: 21, label: 19, quot: 12, brev: 9 },
  { text: "WARNING: Side effects include saying 'I'm fine' while visibly not fine.", truth: 27, wit: 21, label: 18, quot: 13, brev: 9 },
  { text: "WARNING: Will procrastinate if left unsupervised; deadlines are the only known cure.", truth: 27, wit: 20, label: 19, quot: 12, brev: 8 },
  { text: "WARNING: Warranty expired at birth; no refunds, no returns, no instruction manual included.", truth: 22, wit: 20, label: 19, quot: 11, brev: 8 },
  { text: "WARNING: Battery drains by 3 p.m.; naps not included, grumpiness sold separately.", truth: 25, wit: 19, label: 18, quot: 11, brev: 8 },
  { text: "WARNING: Knows exactly what to do and will do the opposite anyway.", truth: 28, wit: 22, label: 19, quot: 13, brev: 9 },
  { text: "WARNING: Contains one (1) human, mostly water, held together by snacks and denial.", truth: 24, wit: 21, label: 18, quot: 12, brev: 8 },
  { text: "WARNING: Will say 'five more minutes' and mean forty.", truth: 28, wit: 20, label: 18, quot: 13, brev: 10 },
  // Iteration 1 (no improvement over 91; best 89): rewordings of the leader
  // and of the "five more minutes" / "I'm fine" runners-up.
  { text: "WARNING: Fully aware of the right choice; will choose the other one anyway.", truth: 27, wit: 21, label: 19, quot: 12, brev: 9 },
  { text: "WARNING: Knows better and does it anyway; this is not a defect, it is the design.", truth: 27, wit: 22, label: 18, quot: 12, brev: 8 },
  { text: "WARNING: Will read the instructions, understand them perfectly, and ignore them.", truth: 26, wit: 22, label: 19, quot: 12, brev: 8 },
  { text: "WARNING: Will say 'five more minutes' and mean forty; do not wait up.", truth: 28, wit: 21, label: 18, quot: 13, brev: 9 },
  { text: "WARNING: Side effects include saying 'I'm fine' while visibly falling apart.", truth: 27, wit: 22, label: 18, quot: 13, brev: 9 },
  { text: "WARNING: Runs on good intentions and bad decisions, mostly at the same time.", truth: 25, wit: 20, label: 19, quot: 11, brev: 9 },
  // Iteration 2 (improvement: 92): tightening the leader — "does" instead of
  // "will do", and "on purpose" turns the self-sabotage into a deliberate joke.
  { text: "WARNING: Knows exactly what to do and does the opposite anyway, on purpose.", truth: 28, wit: 23, label: 19, quot: 13, brev: 9 },
  { text: "WARNING: 'Five more minutes' means forty; 'I'm on my way' means still at home.", truth: 28, wit: 23, label: 18, quot: 14, brev: 8 },
  { text: "WARNING: Will procrastinate until the deadline becomes a threat, then panic brilliantly.", truth: 26, wit: 22, label: 19, quot: 12, brev: 8 },
  { text: "WARNING: Will nod along, agree completely, and remember none of it.", truth: 26, wit: 21, label: 18, quot: 12, brev: 9 },
  // Iteration 3 (no improvement; best 91) and iteration 4 (no improvement;
  // best 90): two consecutive non-improving iterations, so the search stops
  // here and the iteration-2 winner stands as the final entry.
  { text: "WARNING: Knows exactly what to do and does the opposite anyway, deliberately.", truth: 28, wit: 22, label: 19, quot: 13, brev: 9 },
  { text: "WARNING: Knows exactly what to do and will do the opposite anyway, every single time.", truth: 28, wit: 21, label: 19, quot: 12, brev: 8 },
  { text: "WARNING: Knows exactly what to do and does the opposite anyway, just to see what happens.", truth: 28, wit: 23, label: 19, quot: 13, brev: 8 },
  { text: "WARNING: 'Five more minutes' means forty; 'I'm on my way' means still getting dressed.", truth: 28, wit: 23, label: 18, quot: 14, brev: 8 },
  { text: "WARNING: Will ask for advice, ignore it completely, then ask again next week.", truth: 26, wit: 22, label: 19, quot: 13, brev: 8 },
  { text: "WARNING: Knows exactly what to do and does the opposite anyway, proudly.", truth: 28, wit: 22, label: 19, quot: 12, brev: 9 },
  { text: "WARNING: Will Google the symptoms, ignore the doctor, and panic at 3 a.m.", truth: 26, wit: 22, label: 18, quot: 12, brev: 8 },
];

function score(c: Candidate): number {
  return c.truth + c.wit + c.label + c.quot + c.brev;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) throw new Error(`length ${text.length} out of 1-180`);
  if (text.trim().length === 0) throw new Error("whitespace-only");
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 25) throw new Error(`too many words: ${words.length}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be one line");
  if (!/^[\x20-\x7E]+$/.test(text)) throw new Error("must be printable ASCII");
}

const best = [...CANDIDATES].sort((a, b) => score(b) - score(a))[0];
validate(best.text);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== best.text) throw new Error("read-back mismatch");
if (back.split("\n").length !== 1) throw new Error("not exactly one line");
console.log(`wrote ${best.text.length} chars, ${best.text.split(/\s+/).length} words, local score ${score(best)}`);
console.log(best.text);
