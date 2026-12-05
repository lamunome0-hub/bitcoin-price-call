// Bitcoin Price Call — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: definite number, concrete reasoning that leads to it, and the
// risk stated plainly — the level that kills the call, and what follows.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `BTC $44,850 at 21:00 WIB: the sub-$46,000 flush is overdone, dip buyers defend $44,000 and shorts cover into the evening; if $44,000 breaks cleanly the call is dead and $43,200 is next.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
