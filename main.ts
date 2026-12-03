// Bitcoin Prediction Price Tomorrow — make.fun text entry.
// Writes one specific BTC close forecast for Sunday 6 December 2026
// plus concrete reasoning to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Bitcoin closes Sunday 6 December at $53,942. The 11% flush to $52,033 was a headline panic over post-quantum warnings, not a leverage cascade — funding stayed near neutral and no liquidation spiral followed — so the air pocket fills only partway: a slow drift back toward the $54,000 shelf where sellers who missed the exit wait, with the Fed's 9 December decision keeping buyers from chasing higher. If $52,000 breaks again, the call is wrong, not early.";

if (!ENTRY_TEXT.trim()) {
  throw new Error("entry text is empty");
}
if (!/\$\d{2,3},\d{3}/.test(ENTRY_TEXT)) {
  throw new Error("entry text must name one specific dollar price");
}
if (ENTRY_TEXT.length > 1000) {
  throw new Error(`entry text too long: ${ENTRY_TEXT.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY_TEXT.length} chars)`);
console.log(ENTRY_TEXT);
