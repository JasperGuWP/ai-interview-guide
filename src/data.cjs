const assert = require("node:assert/strict");
const groups = [
  "direct",
  "java",
  "coding",
  "agents",
  "production",
  "fde",
].flatMap((key) => require("../data/" + key + ".json"));
const refs = require("../data/sources.json");
const topics = ["指挥 AI", "Java 后端", "AI 编程", "Agent", "AI 落地", "FDE"];
const colors = [
    "#11645e",
    "#3654a0",
    "#a04521",
    "#654081",
    "#3654a0",
    "#11645e",
  ],
  light = ["#e8f4ee", "#edf2ff", "#fcf0e7", "#f5eefb", "#edf2ff", "#e8f4ee"];
const qs = groups.flatMap((g) => g.questions);
assert.equal(groups.length, 56);
groups.forEach((g) => {
  assert.equal(g.questions.length, 2);
  assert.equal(g.flow.length, 4);
  assert(g.refs.every((n) => refs[n - 1]));
});
qs.forEach((q, i) => {
  assert.equal(q.id, i + 1);
  for (let key of ["title", "cue", "answer", "example", "follow", "reply"])
    assert(q[key]?.trim(), key + " missing for " + q.id);
});
assert.equal(new Set(qs.map((q) => q.title)).size, 112);
const core = qs.filter((q) => q.priority).map((q) => q.id);
assert.equal(core.length, 20);
assert(refs.every((r) => new URL(r[2]).protocol === "https:"));
const chapter = (id) =>
  [20, 32, 52, 72, 92, 112].findIndex((last) => id <= last);
const pageFor = (id) =>
  Math.floor((id - 1) / 2) + (id <= 20 ? 4 : id <= 32 ? 5 : 8);
module.exports = {
  chapter,
  pageFor,
  groups,
  refs,
  topics,
  colors,
  light,
  qs,
  core,
};
