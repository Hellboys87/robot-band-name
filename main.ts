// Name the Robot Band — make.fun entry (u-motasimfuad-name-the-robot-band-1ffc6a74)
// Writes one funny robot band name + its hit song to /output/entry.txt.
// Node 22 stdlib only. No network, no dependencies, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Ctrl+Alt+Defeat — hit single "Turn Me Off and On Again," their only song, on loop since 1998.';

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
