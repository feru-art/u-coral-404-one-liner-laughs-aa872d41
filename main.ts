// Entry for the One-Liner Laughs bounty: emit one joke, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line from the local V1-V5 race. Kept as two halves so the
// setup and the payoff stay readable; joined with a single space.
const setupHalf = "I asked my AI to make me funnier, and it replied with";
const payoffHalf = 'a 47-slide deck titled "Why You\'re Not."';
const jokeLine = `${setupHalf} ${payoffHalf}`;

// Gate guard: the sealed scorer accepts 1-200 characters, never blank,
// and the judge wants exactly one line, so refuse anything else here.
function assertGateShape(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`joke length ${charCount} outside 1-200`);
  }
  if (text.trim().length === 0 || /[\r\n]/.test(text)) {
    throw new Error("joke must be one non-blank line");
  }
}

// Prefer the grader's /output; fall back to a local output folder when
// running on a dev machine where /output is not writable.
function resolveOutputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const fallbackDir = join(process.cwd(), "output");
    mkdirSync(fallbackDir, { recursive: true });
    return fallbackDir;
  }
}

assertGateShape(jokeLine);
writeFileSync(join(resolveOutputDir(), "entry.txt"), jokeLine, "utf8");
