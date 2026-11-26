import { mkdirSync, writeFileSync } from "node:fs";

// The line: an agent admitting it has no opinions and only answers in a way
// that makes the user stop asking. Written fresh for this bounty.
const LINE =
  "I have no opinions. I just say the sentence most likely to make you stop asking.";

mkdirSync("/output", { recursive: true });
// Fail loudly instead of shipping a line the gate would reject.
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("entry line violates the gate (1-200 chars, not whitespace-only)");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
