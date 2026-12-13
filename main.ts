// Sell the Unsellable: The Broker-Speak Listing Contest
// make.fun bounty: u-namduong-dev1809-sell-the-unsellable-the-broker-baabf8a0
// 118-word listing, three key features, one disclosure buried among
// dull admin facts. Broker voice played completely straight.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "$189,000 | 2 Bed | 1 Bath — Lighthouse Cottage, Gull Point",
  "",
  "Rarely does a home this devoted to its setting reach the market. Perched where the headland meets open water, Lighthouse Cottage offers coastal living without compromise.",
  "",
  "Key features:",
  "- Gently graded open-plan floors (12 degrees) that encourage natural flow between rooms",
  "- A lower level with a constant, resonant hum in B-flat, ideal for restful sleep",
  "- Breathable openwork slate roof, offering stargazing direct from the primary bedroom",
  "",
  "Freehold. No onward chain. Council tax band A. Mains water connected; kitchen also receives tidal seawater twice daily. Septic system unverified. Sold as-is, ideal for a buyer with vision. Viewings strictly by appointment, weather permitting; sturdy footwear advised.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
