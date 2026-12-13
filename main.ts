// Bitcoin Next Friday: One Number, One Reason — make.fun entry.
// Deterministic: writes one fixed line to entry.txt. Node stdlib only,
// no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD prints $47,240 on Friday, December 18, after the December 16 FOMC holds rates citing inflation risk, draining the liquidity behind the relief rally.";

// Gate (competition.yaml / RULES.txt): UTF-8 text of 1 to 160 characters,
// not only white space. The judge brief additionally wants one exact
// dollar figure, a named Friday date, and one concrete reason.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: entry is ${chars} characters, outside 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate: entry must be a single line");
  }
  const figures = text.match(/\$\d{1,3}(?:,\d{3})+/g) ?? [];
  if (figures.length !== 1) {
    throw new Error(`gate: entry must carry exactly one dollar figure, found ${figures.length}`);
  }
  for (const required of ["Friday, December 18", "December 16 FOMC"]) {
    if (!text.includes(required)) {
      throw new Error(`gate: entry is missing "${required}"`);
    }
  }
}

checkGate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
