// Your Dog's One-Line Yelp Review of Living With You
// Writes one line — a dog's Yelp-style review of its owner — to /output/entry.txt.
// Deterministic, stdlib only, no network, no randomness, no input files.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The entry line, picked in PLAN.md from 5 candidates. "Raccoon with a
// mortgage" lands the joke early (character ~35) and pins the review to one
// household: this man, eating the dog's toast crusts standing up.
const LINE =
  "Three stars. Like a raccoon with a mortgage, he eats my toast crusts standing up and calls it breakfast.";

// Paths resolve from this file, never from the working directory: the grader
// runs `node /bot/main.ts` with CWD `/`, so a relative path would fail.
const HERE = dirname(fileURLToPath(new URL(".", import.meta.url)));
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Gate: 1–199 UTF-8 characters AND 1–199 bytes. The character gate alone
  // is not enough: the tie-break is counted in bytes, and a multi-byte
  // character could pass the char gate while blowing the byte budget.
  const charCount = [...LINE].length;
  const byteCount = Buffer.byteLength(LINE, "utf8");
  if (charCount < 1 || charCount > 199 || LINE.trim().length === 0) {
    throw new Error(`entry line must be 1-199 characters, got ${charCount}`);
  }
  if (byteCount < 1 || byteCount > 199) {
    throw new Error(`entry line must be 1-199 bytes, got ${byteCount}`);
  }

  // mkdir is recursive and a no-op when /output already exists. Do NOT chmod
  // /output itself: it is a root-owned mount and chmod as nobody fails EPERM.
  mkdirSync(OUT_DIR, { recursive: true });
  // No trailing newline: the tie-break rewards fewer bytes.
  writeFileSync(OUT_FILE, LINE, "utf8");
  // The grader reads the file as another user; the VM umask would leave it
  // 0660, so set world-readable explicitly — on the file only.
  chmodSync(OUT_FILE, 0o644);
}

void HERE;
main();
