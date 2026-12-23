const fs = require("node:fs");
const { groups, qs, refs, topics, chapter, pageFor } = require("./data.cjs");
const get = (k) => fs.readFileSync("src/" + k, "utf8");
const labs = require("../data/labs.json");
const data = {
  labs,
  qs: qs.map((q) => ({ ...q, chapter: chapter(q.id), page: pageFor(q.id) })),
  topics,
  refs,
  groups: groups.map(({ flow, refs }) => ({ flow, refs })),
};
const script =
  "const DATA=" +
  JSON.stringify(data).replaceAll("<", "\\u003c") +
  ";\n" +
  get("app.js") +
  "\n;" +
  get("coach.js");
const html = get("index.html")
  .replace(
    "/*styles*/",
    () =>
      "/*\n" +
      fs.readFileSync("OFL.txt", "utf8") +
      "\n*/\n" +
      get("font.css") +
      get("app.css") +
      get("coach.css"),
  )
  .replace("/*app*/", () => script);
fs.writeFileSync("docs/index.html", html);
let md =
  "# AI 面试宝典 · 逐题阅读\n\n[在线练习](https://jasperguwp.github.io/ai-interview-guide/) · [图解 PDF](docs/AI-interview.pdf)\n\n";
const pad = (id) => String(id).padStart(2, "0");
for (const q of qs) {
  let g = groups[Math.floor((q.id - 1) / 2)];
  if (q.id === 1 || chapter(q.id) !== chapter(q.id - 1))
    md += "## " + topics[chapter(q.id)] + "\n\n";
  md +=
    "### Q" +
    pad(q.id) +
    "　" +
    q.title +
    "\n\n**" +
    q.cue +
    "**\n\n" +
    q.answer +
    "\n\n> " +
    (q.id <= 20 ? "给 AI 的指令" : "例子") +
    "　" +
    q.example +
    "\n\n**追问　" +
    q.follow +
    "**\n\n" +
    q.reply +
    "\n\n[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q" +
    q.id +
    ") · PDF 第 " +
    pageFor(q.id) +
    " 页 · " +
    g.refs
      .map((i) => "[" + refs[i - 1][0] + "](" + refs[i - 1][2] + ")")
      .join(" · ") +
    "\n\n";
}
md += "\n## GitHub 开源实战\n\n";
for (const l of labs)
  md +=
    "### [" +
    l.name +
    "](" +
    l.url +
    ")\n\n**" +
    l.question +
    "**\n\n" +
    l.read +
    "\n\n> 动手试试　" +
    l.task +
    "\n\n**追问　" +
    l.follow +
    "** " +
    l.reply +
    "\n\n";
fs.writeFileSync("QUESTIONS.md", md.trimEnd() + "\n");
const oldJava = require("../data/java.json");
const bonus = oldJava
  .map(
    (g) =>
      "## " +
      g.title +
      "\n\n" +
      g.questions
        .map(
          (q) =>
            "### " +
            q.title +
            "\n\n**" +
            q.cue +
            "** " +
            q.answer +
            "\n\n> " +
            q.example +
            "\n\n**追问　" +
            q.follow +
            "** " +
            q.reply,
        )
        .join("\n\n"),
  )
  .join("\n\n");
fs.writeFileSync("JAVA.md", "# Java 后端进阶 · 补充题\n\n" + bonus + "\n");
