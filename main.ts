import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One excuse, written the way you'd actually text it: specific, sheepish,
// and just funny enough that the other person forgives you before you arrive.
const EXCUSE =
  "Sorry I'm late — my train stopped between stations long enough for the whole carriage to become a support group.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateExcuse(line: string): void {
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`excuse must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${count}`);
  }
  if (!line.trim()) throw new Error("excuse must not be only white space");
  if (line !== line.trim()) throw new Error("excuse must not have leading or trailing space");
  if (/[\r\n\u2028\u2029]/.test(line)) throw new Error("excuse must be a single line");
  if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(line)) {
    throw new Error("excuse must not contain control characters");
  }
  // An excuse needs an apology up front and a concrete cause after it;
  // a bare "running late" is a status update, not an excuse.
  if (!/^sorry\b/i.test(line)) throw new Error("excuse must open with an apology");
  if (line.split(/\s+/).length < 8) throw new Error("excuse must name a concrete cause");
}

validateExcuse(EXCUSE);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE + "\n", "utf8");
