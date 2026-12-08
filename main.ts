import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;
const OUTPUT_PATH = "/output/entry.txt";

const review =
  "He forgets me for weeks, then drowns me in apology water and turns me to the sun like that fixes us — two stars, would photosynthesize elsewhere.";

if (review.length < 1 || review.length > MAX_CHARS || review.includes("\n")) {
  throw new Error(
    `review must be one line of 1-${MAX_CHARS} characters, got ${review.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, review, "utf8");

const written = readFileSync(OUTPUT_PATH);
if (!written.equals(Buffer.from(review, "utf8"))) {
  throw new Error("entry.txt did not round-trip byte-identically");
}
