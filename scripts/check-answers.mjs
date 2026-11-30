// Checks every question file listed in q/manifest.json.
// Prints the answer-letter spread per file and fails if any question is missing
// required parts: 5 options, a valid answer, 4+ explanation bullets,
// a reason for each wrong option (why[]), a key point, a topic and a ref.
// Usage: node scripts/check-answers.mjs
import fs from "node:fs";
const files = JSON.parse(fs.readFileSync("q/manifest.json", "utf8"));
let bad = 0, total = 0;
const problem = (f, i, msg) => { bad++; console.log(`  ${f} #${i + 1}: ${msg}`); };
for (const f of files) {
  const Q = [];
  const addBatch = (s, list) => list.forEach(q => Q.push({ specialty: s, ...q, answer: q.answer ?? 0 }));
  new Function("QUESTIONS", "addBatch", fs.readFileSync("q/" + f, "utf8"))(Q, addBatch);
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  Q.forEach((q, i) => {
    counts["ABCDE"[q.answer]]++;
    if (q.options?.length !== 5) problem(f, i, `${q.options?.length} options`);
    if (!(q.answer >= 0 && q.answer <= 4)) problem(f, i, `answer index ${q.answer}`);
    if (!q.topic || !q.specialty || !q.ref) problem(f, i, "missing topic, specialty or ref");
    if (!Array.isArray(q.explain) || q.explain.length < 4) problem(f, i, "fewer than 4 explanation bullets");
    if (!Array.isArray(q.why) || q.why.length !== 5) problem(f, i, "why[] must have 5 entries");
    else {
      q.why.forEach((w, k) => { if (k !== q.answer && !w) problem(f, i, `no reason for wrong option ${"ABCDE"[k]}`); });
      if (q.why[q.answer]) problem(f, i, `why[] has text at the correct answer (${"ABCDE"[q.answer]}) - reasons are probably misaligned`);
    }
    if (!q.key) problem(f, i, "missing key point");
    if (q.topic && q.stem.toLowerCase().includes(q.topic.toLowerCase()) && q.lead && /diagnosis/i.test(q.lead))
      problem(f, i, `stem names the diagnosis "${q.topic}"`);
  });
  total += Q.length;
  console.log(`${f}: ${Q.length} questions  key=${Q.map(q => "ABCDE"[q.answer]).join("")}  ${JSON.stringify(counts)}`);
}
console.log(`Total: ${total} questions${bad ? `, ${bad} problem(s)` : ", all OK"}`);
process.exit(bad ? 1 : 0);
