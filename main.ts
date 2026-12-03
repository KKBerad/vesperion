import { mkdirSync, writeFileSync } from "node:fs";

// The boss name: an evening-dark proper name plus a title that turns every
// failed attempt into part of the fight — he has been counting all along.
// Revised: dropped the earlier generic "lord of" phrasing for the counting hook.
const line = "Vesperion, Who Counts Your Deaths Aloud";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
