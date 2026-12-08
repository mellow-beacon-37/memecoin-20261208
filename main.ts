// One-Line Memecoin Pitch — entry generator.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints the same text to stdout. Deterministic: no randomness,
// no timestamps, no network — two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "ChairCoin (CHAIR)";
const PITCH =
  "ChairCoin is backed 1:1 by the chair in every home that holds clean clothes nobody has folded — the only reserve in crypto that has never once been depleted.";

// The brief demands exactly one sentence: one terminal period, no other
// sentence-ending punctuation inside the pitch.
function validate(name: string, pitch: string): void {
  if (!name.trim()) throw new Error("coin name must not be empty");
  const terminators = pitch.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !pitch.endsWith(".")) {
    throw new Error("pitch must be exactly one sentence");
  }
  if (pitch.split(/\s+/).length > 60) {
    throw new Error("pitch must stay short enough to quote");
  }
}

validate(NAME, PITCH);

const entry = `${NAME}\n${PITCH}\n`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
