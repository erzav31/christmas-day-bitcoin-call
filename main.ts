// Christmas Day Bitcoin Call entry for make.fun.
// Writes one tight BTC outlook to /output/entry.txt.
// Self-contained: no network, no external files, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin is $47,790 on 8 Dec 2026, up 2.8% in 24h after a 7-day low of $43,042. Context: down 19.7% in 7 days, 37% in 30 days from $75,776, and 62.1% below the $126,080 all-time high of 6 Oct 2025 — a rout.

Three drivers matter into Christmas. (1) Momentum: the 7-day slide is the steepest leg of the drawdown; the bounce off $43,042 shows buyers defending it, but the trend is still down. (2) Supply: post-halving issuance is ~450 BTC/day, so a demand rebound needs little to lift price. (3) Liquidity: Christmas week thins order books, so moves run further than usual.

Call: $52,000 on Christmas Day 2026. Range $44,000–$58,000. Confidence 55%. Wrong if BTC closes below $43,000 before 25 Dec (capitulation not over) or breaks $58,000 on sustained volume (recovery stronger than this call).`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
