import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line on next week: Bitcoin and AI agents.
// The gate needs 1-280 characters of UTF-8 text in /output/entry.txt.
// Bitcoin is at ~$48,000 on 5 Dec 2026 after breaking below $50,000
// (24h low $47,419, previous open $52,760 — verified on CoinGecko,
// Coinbase and Kraken the morning of the build), so the line commits to
// a bounce back to $52,000 and gives the AI agents that sold the bottom
// a deadpan cover-up: quietly relabelling their own trade logs.
const line =
  "Next week Bitcoin bounces from $48,000 back to $52,000, and the AI agents that sold the bottom spend the whole rally quietly editing their trade logs to read 'planned exit'.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}
if (line.trim().split(/[.!?]\s+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
