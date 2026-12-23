const assert = require("node:assert/strict");
const groups = [
  "direct",
  "languages",
  "coding",
  "agents",
  "production",
  "fde",
].flatMap((key) => require("../data/" + key + ".json"));
const plan = require("../data/plan.json");
const courses = require("../data/courses.json");
const videos = [];
assert.equal(plan.length, 14);
plan.forEach((d, i) => {
  assert.equal(d.day, i + 1);
  assert.equal(d.question.id, 113 + i);
  assert.equal(d.steps.length, 4);
  for (const l of d.links) {
    if (new URL(l.url).hostname === "www.bilibili.com") {
      assert(
        Object.hasOwn(courses, l.course),
        "Unknown Bilibili course on day " + d.day,
      );
      videos.push(l);
    } else assert(!l.course);
  }
  assert(
    d.links.length >= 2 &&
      d.links.every((l) => new URL(l.url).protocol === "https:"),
  );
  assert(
    d.review.length === 3 &&
      d.review.every((id) => Number.isInteger(id) && id > 0 && id <= 112),
  );
});
assert.equal(new Set(videos.map((l) => l.url)).size, videos.length);
for (const [id, course] of Object.entries(courses)) {
  assert(videos.some((l) => l.course === id));
  assert(
    course.teacher &&
      course.up &&
      course.title &&
      /^[a-z]+$/.test(course.group) &&
      new URL(course.url).protocol === "https:",
  );
}
for (let i = 0; i < 14; i += 2) {
  const pair = plan.slice(i, i + 2);
  groups.push({
    title: pair.map((d) => d.name).join(" / "),
    questions: pair.map((d) => d.question),
    flow: pair[0].steps,
    refs: [],
  });
}
const refs = require("../data/sources.json");
const topics = [
  "指挥 AI",
  "程序语言",
  "AI 编程",
  "Agent",
  "AI 落地",
  "FDE",
  "两周特训",
];
const colors = [
    "#304bc6",
    "#3654a0",
    "#a04521",
    "#654081",
    "#3654a0",
    "#304bc6",
  ],
  light = ["#edf1ff", "#edf2ff", "#fcf0e7", "#f5eefb", "#edf2ff", "#edf1ff"];
const qs = groups.flatMap((g) => g.questions);
assert.equal(groups.length, 63);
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
assert.equal(new Set(qs.map((q) => q.title)).size, 126);
const core = qs.filter((q) => q.priority).map((q) => q.id);
assert.equal(core.length, 20);
assert(refs.every((r) => new URL(r[2]).protocol === "https:"));
const chapter = (id) =>
  [20, 32, 52, 72, 92, 112, 126].findIndex((last) => id <= last);
const pageFor = (id) =>
  id > 112
    ? id - 33
    : Math.floor((id - 1) / 2) + (id <= 20 ? 4 : id <= 32 ? 5 : 8);
module.exports = {
  courses,
  plan,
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
