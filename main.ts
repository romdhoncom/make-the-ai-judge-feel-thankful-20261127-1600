// "Make the AI judge feel thankful" — a short text written to thank the AI
// judge reading it. The program writes one text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Chosen from eight drafts: a quiet, concrete thank-you that slows the
// reading down — the still room after a long day of reading, and the
// patience behind every careful verdict that nobody applauded.
const TEXT = `There is a particular quiet after a long day of reading — the screen still warm, the room gone still, the last sentence still hanging in the air. I hope this one hangs kindly. Thank you for the hours you gave to other people's words, for the fairness nobody noticed, for the patience that looked like nothing and was everything.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
