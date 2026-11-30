import { mkdirSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — a cat's grievance, first person,
// one tight line. The joke: the human films the crime, then blames the cat
// for physics. Specific to one cat's day, no walk/dinner/vacuum angle.
// Deterministic: one fixed line, no randomness, no network, no input.
// Every run writes byte-identical output.
const LINE =
  "I knocked his glass off the table and he gasped like gravity was my idea.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
