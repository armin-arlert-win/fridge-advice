// Your Fridge's Worst Advice — entry by the robot vacuum.
// Angle: sincere first-person bad advice with a double twist. The owner is
// told to leave a charger on the floor (sounds like a harmless favour), then
// the vacuum confesses it has been craving spaghetti — the cable is dinner,
// and the owner's charger is the dish it has its eye on. Fresh device (not
// fridge/toaster/doorbell), no banned trope, one sentence, twist at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Just leave your phone charger on the floor tonight for me — I've been craving spaghetti all week, and yours looks delicious.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
