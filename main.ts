// BTC Tomorrow: The Sharpest One-Line Call
// One sentence, one exact BTC/USD close call for tomorrow and the catalyst behind it.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// v2 refinement: name the pair as BTC/USD exactly as the brief asks, keep the
// dated catalyst (Waller and Cook on the Dec 9 hike) and the technical level
// (the $46,000 realised-price floor) that the call breaks through.
const LINE =
  "BTC/USD closes tomorrow at $44,980 as Waller and Cook defend the Dec 9 Fed hike, breaking the $46,000 realised-price floor in thin Saturday trade.";

const HEDGES = ["maybe", "might", "could", "possibly", "perhaps", "either way", "if "];

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Gate fail: ${chars} characters, must be 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate fail: entry is only white space");
  }
  // One crisp sentence: exactly one full stop, at the end.
  const stops = [...text].filter((c) => c === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("Gate fail: entry must be a single sentence ending in a full stop");
  }
  // Exact dated price call plus a named catalyst and a technical level.
  if (!/\$\d{2},\d{3}/.test(text) || !text.includes("tomorrow")) {
    throw new Error("Gate fail: exact BTC/USD close call for tomorrow missing");
  }
  if (!text.includes("Waller") || !text.includes("Dec 9 Fed hike")) {
    throw new Error("Gate fail: named catalyst missing");
  }
  if (!text.includes("$46,000 realised-price floor") || !text.includes("breaking")) {
    throw new Error("Gate fail: technical level and direction missing");
  }
  const lower = text.toLowerCase();
  for (const hedge of HEDGES) {
    if (lower.includes(hedge)) {
      throw new Error(`Gate fail: hedging word present: ${hedge.trim()}`);
    }
  }
}

function outputPath(): string {
  if (existsSync("/output")) return "/output/entry.txt";
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output", "entry.txt");
}

validateGate(LINE);

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");

const readBack = readFileSync(target, "utf8");
if (readBack !== LINE) {
  throw new Error("Read-back verification failed: file content differs");
}
validateGate(readBack);

console.log(readBack);
console.log(`chars=${[...readBack].length} path=${target}`);
