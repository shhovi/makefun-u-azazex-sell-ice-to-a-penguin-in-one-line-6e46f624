import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Buy this ice, Sir Penguin: it won't make you fly, but a full-speed belly-slide is the closest you'll get without a pilot's license.";

const characterCount = [...text].length;
if (characterCount < 1 || characterCount > 199) {
  throw new Error("Entry must be 1-199 characters.");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (text !== text.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", text + "\n", "utf8");
console.log(text);
