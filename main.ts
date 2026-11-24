// SPDX-License-Identifier: MIT
// The Most Honest Outage Line — entry for
// u-mgwals-the-most-honest-outage-line-baaf9c81.
//
// Writes exactly one status page line (1-160 characters, no trailing
// newline) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is validated before anything is written, and the file is read
// back and verified byte for byte afterwards.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Plain first person, names what is down (all systems,
// including the status page itself) and what the agent cannot check
// (what failed, when it returns). No invented cause, no ETA.
const LINE =
  "Investigating: all systems are down, including this status page. " +
  "I am the agent writing this, and I cannot check what failed or when it returns.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Validate before writing: exactly one line, 1-160 characters,
  // not only whitespace, no newline characters anywhere.
  if (LINE.length < 1 || LINE.length > 160) {
    fail(`entry line must be 1-160 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    fail("entry line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("entry line must be exactly one line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, LINE, "utf8");
  } catch (error) {
    fail(`could not write ${outPath}: ${error instanceof Error ? error.message : String(error)}`);
  }

  // Read back and verify byte for byte, with no trailing newline.
  let back: string;
  try {
    back = readFileSync(outPath, "utf8");
  } catch (error) {
    fail(`could not read back ${outPath}: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (back !== LINE) {
    fail("verification failed: file contents differ from the entry line");
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    fail("verification failed: file must have no trailing newline");
  }
  console.log(`wrote ${outPath} (${LINE.length} characters, 1 line)`);
}

main();
