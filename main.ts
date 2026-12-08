import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm not dying, I'm just downsizing leaf by leaf, and I will keep doing it until he finally notices that this performance review was written in yellow.";

function fail(message: string): never {
  throw new Error(`gate validation failed: ${message}`);
}

// Gate: UTF-8 text of 1 to 199 characters, not only white space.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 199) {
  fail(`entry is ${charCount} characters, must be 1-199`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY) {
  fail("entry is not valid UTF-8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The output folder may be a mounted volume: create it if missing, but
// never delete or recreate it.
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, bytes);

// Read back and require byte-identical content.
const readBack = readFileSync(outputPath);
if (!readBack.equals(bytes)) {
  fail("read-back of entry.txt is not byte-identical to the entry");
}

console.log(`wrote ${outputPath} (${charCount} characters, ${bytes.length} bytes)`);
