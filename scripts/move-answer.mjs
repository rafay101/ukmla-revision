// Moves the correct option of chosen questions to a new letter, swapping it with
// whatever option is there (options and why[] are swapped together, so reasons stay
// attached to their options). Rewrites the batch file in the standard format.
// Usage: node scripts/move-answer.mjs q/ent-4.js 1:E 10:E 7:A
//   (question numbers are 1-based, as printed by check-answers.mjs)
import fs from "node:fs";
const [file, ...moves] = process.argv.slice(2);
const src = fs.readFileSync(file, "utf8");
const m = src.match(/^addBatch\((".*?"),/);
if (!m) throw new Error("Only addBatch(...) files are supported");
const Q = [];
new Function("addBatch", src)((s, list) => list.forEach(q => Q.push(q)));
for (const mv of moves) {
  const [n, letter] = mv.split(":");
  const q = Q[+n - 1], to = "ABCDE".indexOf(letter.toUpperCase()), from = q.answer;
  if (to < 0) throw new Error(`Bad letter in ${mv}`);
  for (const arr of [q.options, q.why]) [arr[from], arr[to]] = [arr[to], arr[from]];
  q.answer = to;
}
const s = JSON.stringify;
const out = `addBatch(${m[1]}, [\n` + Q.map(q => [
  "{",
  `  topic:${s(q.topic)},`,
  ...(q.specialty ? [`  specialty:${s(q.specialty)},`] : []),
  `  stem:${s(q.stem)},`,
  `  lead:${s(q.lead)},`,
  `  options:[\n${q.options.map(o => "    " + s(o)).join(",\n")}\n  ],`,
  `  answer:${q.answer},`,
  `  explain:[\n${q.explain.map(o => "    " + s(o)).join(",\n")}\n  ],`,
  `  why:[\n${q.why.map(o => "    " + s(o)).join(",\n")}\n  ],`,
  `  key:${s(q.key)},`,
  `  ref:${s(q.ref)}`,
  "}"
].join("\n")).join(",\n") + "\n]);\n";
fs.writeFileSync(file, out);
console.log(`Rewrote ${file}: key=${Q.map(q => "ABCDE"[q.answer]).join("")}`);
