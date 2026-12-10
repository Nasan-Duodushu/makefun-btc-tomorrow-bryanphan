// BTC Tomorrow: the sharpest one-line call — one exact BTC/USD close for
// Dec 11 plus the single catalyst behind it, in one sentence, <=160 chars.
// Context at writing (Dec 10 ~10:00 CST / 02:00Z): BTC ~$49,600, up ~6% in
// 24h after the Fed's 25bp hike; Dec 9 close $49,342 (Binance), intraday
// high $51,100, then a slide back under $49,000. The spike is already
// fading: the $51,100 rejection is the level that matters, and the
// profit-taking it triggers is the catalyst. Direction: SHORT the spike.
// Call candidates stormed (8): long $52,150 short-squeeze break of $50,680;
// FADE $48,750 on the $51,100 rejection (chosen); long $51,400 momentum;
// fade $47,900 on Fed repricing; long $50,850 grind on 401(k) flows;
// fade $49,100 sell-the-news; long $53,000 squeeze cascade; range $50,050
// chop. The fade wins on specificity: a named level, a named move (6%),
// and a direction the modal bullish continuation entries will not take.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "BTC closes Dec 11 at $48,750 as the $51,100 rejection and profit-taking after the 6% post-Fed-hike spike drag it back under $50,000.";

function validate(call: string): void {
  const chars = Array.from(call).length;
  if (chars < 1 || chars > 160) {
    throw new Error(`call is ${chars} chars, must be 1-160`);
  }
  if (call.includes("\n")) {
    throw new Error("call must be a single line");
  }
  if (call.split(".").length - 1 !== 1) {
    throw new Error("call must be exactly one sentence");
  }
  if (!/\$\d[\d,]*/.test(call) || !/Dec 11/.test(call)) {
    throw new Error("call needs an exact price level and a date");
  }
  if (!/Fed/.test(call)) {
    throw new Error("call needs its named catalyst");
  }
  // The level must be a full five-figure price, not a round-number guess.
  const level = call.match(/\$(\d[\d,]*)/);
  if (!level || level[1].replace(/,/g, "").length !== 5) {
    throw new Error("call needs an exact five-figure BTC price level");
  }
}

validate(CALL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`wrote ${Array.from(CALL).length} chars to /output/entry.txt`);
