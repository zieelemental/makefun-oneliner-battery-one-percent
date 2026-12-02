// Last Words at One Percent — entry program.
// Writes the battery's single dying line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the battery's last words — it survived the tabs, the alarms,
// and the late-night doomscroll, and its final wish is for the charger.
const line =
  "I held on through 47 tabs, 3 alarms, and your 2 a.m. doomscroll. Tell the charger… I loved it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
