// Prints the answer-letter spread for every batch and checks each question has 5 options.
// Usage: node scripts/check-answers.mjs
import fs from "node:fs";
const files = JSON.parse(fs.readFileSync("q/manifest.json", "utf8"));
let bad = 0;
for (const f of files) {
  const Q = [];
  const addBatch = (s, list) => list.forEach(q => Q.push({ ...q, answer: q.answer ?? 0 }));
  new Function("QUESTIONS", "addBatch", fs.readFileSync("q/" + f, "utf8"))(Q, addBatch);
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  Q.forEach((q, i) => {
    counts["ABCDE"[q.answer]]++;
    if (q.options.length !== 5) { bad++; console.log(`  ${f} #${i + 1}: ${q.options.length} options`); }
  });
  console.log(`${f}: ${Q.length} questions  key=${Q.map(q => "ABCDE"[q.answer]).join("")}  ${JSON.stringify(counts)}`);
}
process.exit(bad ? 1 : 0);
