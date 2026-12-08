import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "He forgets me for weeks, then drowns me in apology water and turns me to the sun like that fixes us — two stars, would photosynthesize elsewhere.";

if (review.length < 1 || review.length > 199 || review.includes("\n")) {
  throw new Error(`review must be one line of 1-199 characters, got ${review.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
