// Kitchen Perfumery: An Inspired-by Black Opium Recipe — make.fun bounty entry.
// Writes the entry (1000 characters or fewer) to /output/entry.txt.
// Picked from 9 scored candidates; top four duelled pairwise with
// positions swapped. Concrete amounts/times carry the entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const MAX_ENTRY_CHARS = 1000;
const entry = "Black Opium-inspired kitchen perfume (30.0 g, 20% fragrance)\nUse cosmetic-grade pre-diluted fragrance oils only: black coffee, vanilla, jasmine, orange blossom, pear, pink pepper, patchouli, cedar - no other notes.\nWeigh on a 0.1 g scale into clean glass: perfumer's alcohol 24.0 g; vanilla 1.5 g; black coffee 1.2 g; jasmine 0.9 g; orange blossom 0.8 g; pear 0.6 g; patchouli 0.4 g; cedar 0.3 g; pink pepper 0.3 g. Total 30.0 g.\n1. Alcohol first, then vanilla, coffee, patchouli, cedar; swirl 30 seconds. Add jasmine, orange blossom, pear, pink pepper last; cap, shake gently 1 minute. Never heat.\n2. Label with the date. Macerate cool and dark 14 days, shaking gently daily; cure 7 more days undisturbed (21 total).\n3. Patch test: dab inside one elbow, wait 24 hours; skip if itching, redness or burning. Keep from eyes, broken skin, flames and children.\nIt opens pear-bright and peppery, blooms white-floral, then settles like espresso poured over warm vanilla.";
if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS || !entry.trim()) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`);
}
for (const note of ["black coffee","vanilla","jasmine","orange blossom","pear","pink pepper","patchouli","cedar","Total 30.0 g","Patch test"]) { if (!entry.includes(note)) throw new Error(`entry missing: ${note}`); }
const grams=[24.0,1.5,1.2,0.9,0.8,0.6,0.4,0.3,0.3]; if (Math.abs(grams.reduce((a,b)=>a+b,0)-30.0)>1e-9) throw new Error("grams must total 30.0 g");
const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, entry, "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
