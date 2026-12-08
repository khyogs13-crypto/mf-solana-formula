// The Daily Solana Research Formula — writes the formula to /output/entry.txt.
// Deterministic: same output on every run. Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "DAILY SOLANA RESEARCH LOOP — 06:00 UTC, hourly recheck.",
  "1) INGEST: CoinGecko + Birdeye price/volume; Helius RPC on-chain (new mints, whale wallets >$50k, DEX volume); LunarCrush + X sentiment; Glassnode active addresses.",
  "2) SCORE: 24h change, volume >2x 7d median, whale inflow, sentiment z-score.",
  "3) FILTER: act only if >=3 of 4 signals agree AND on-chain confirms; else log as noise.",
  "4) ALERT: Telegram tiers info/watch/act; dedupe token+signal 6h; quiet 02:00-05:00 UTC unless -10% crash.",
  "5) OPS: JSONL log, weekly backtest, cost cap, 3 retries with backoff, PagerDuty on any missing feed.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${Buffer.byteLength(FORMULA + "\n", "utf8")} bytes)`);
