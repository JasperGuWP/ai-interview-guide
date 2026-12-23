const fs = require("node:fs");
const study = require("./study.cjs");
const {
  plan,
  courses,
  groups,
  qs,
  refs,
  topics,
  chapter,
  pageFor,
} = require("./data.cjs");
const get = (k) => fs.readFileSync("src/" + k, "utf8");
const labs = require("../data/labs.json");
const data = {
  labs,
  study,
  courses,
  plan: plan.map(({ question, ...d }) => ({ ...d, id: question.id })),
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
  get("coach.js") +
  "\n;" +
  get("plan.js");
const html = get("index.html")
  .replace(
    "/*styles*/",
    () =>
      "/*\n" +
      fs.readFileSync("OFL.txt", "utf8") +
      "\n*/\n" +
      get("font.css") +
      get("app.css") +
      get("coach.css") +
      get("plan.css"),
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
    (q.id > 112
      ? "[学习计划](STUDY.md) · " + resources(plan[q.id - 113])
      : g.refs
          .map((i) => "[" + refs[i - 1][0] + "](" + refs[i - 1][2] + ")")
          .join(" · ")) +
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
function resources(d) {
  return d.links.map((l) => "[" + l.label + "](" + l.url + ")").join(" · ");
}
const site = "https://jasperguwp.github.io/ai-interview-guide/";
const shortcut = (id) => "[Q" + pad(id) + "](" + site + "#q" + id + ")";
let guide =
  "# 14 天，从指挥 AI 到交付售后助手\n\n[开始学习，记录进度](" +
  site +
  "#plan) · [图解 PDF 第 79 页](" +
  site +
  "AI-interview.pdf#page=79) · [全部题解](QUESTIONS.md)\n\n" +
  study.intro +
  "\n\n> " +
  study.cases +
  "\n\n" +
  study.review +
  "\n\n## B 站课程选集\n\n" +
  study.notice +
  "\n\n**按讲师打开**　" +
  Object.entries(
    Object.fromEntries(Object.values(courses).map((c) => [c.group, c.teacher])),
  )
    .map(([id, teacher]) => "[" + teacher + "](" + site + "#bili-" + id + ")")
    .join(" · ") +
  "\n\n| 课程 | B 站上传者 | 选集 | 练习 |\n|---|---|---|---|\n";
for (const [key, c] of Object.entries(courses)) {
  for (const d of plan) {
    const clips = d.links.filter((l) => l.course === key);
    if (!clips.length) continue;
    guide +=
      "| " +
      c.teacher +
      " · [" +
      c.title +
      "](" +
      c.url +
      ") | " +
      c.up +
      " | " +
      resources({ links: clips }) +
      " | [第 " +
      d.day +
      " 天](" +
      site +
      "#day" +
      d.day +
      ") |\n";
  }
}
for (const d of plan) {
  if (d.day === 1 || d.day === 8)
    guide +=
      "\n## " +
      (d.day === 1 ? "第一周 · 模型与验证" : "第二周 · Agent 与交付") +
      "\n";
  guide +=
    "\n### [第 " +
    d.day +
    " 天　" +
    d.name +
    "](" +
    site +
    "#day" +
    d.day +
    ")\n\n" +
    d.steps.join(" → ") +
    "\n\n**选读 10 分钟**　" +
    d.author +
    "　" +
    d.read +
    "\n\n" +
    resources(d) +
    "\n\n**动手 20 分钟**　" +
    d.task +
    "\n\n> 验收　" +
    d.check +
    "\n\n**口述 10 分钟**　" +
    shortcut(d.question.id) +
    " " +
    d.question.title +
    "　关联题 " +
    d.review.map(shortcut).join(" · ") +
    "\n\n<details><summary>答完再看速记和追问</summary>\n\n" +
    d.question.cue +
    "\n\n追问　" +
    d.question.follow +
    "\n\n</details>\n";
}
guide += `
## 每日实验记录模板

复制下面的表格，每试一版就加一行。动手前写好预期，没运行过的项目填“未实测”。

| 日期 / 版本 | 输入与证据 | 预期 | 实际输出 | 首个错误 | 只改一处 | 复测结果 |
| --- | --- | --- | --- | --- | --- | --- |
| 第 1 天 / A | A17 普通品，超时 25 小时，无回执 | 可申请核查，不承诺补发 | 未实测 | 待填 | 待填 | 待填 |
| 第 1 天 / A | B09 定制品，超时 25 小时，无回执 | 转人工，不承诺补发 | 未实测 | 待填 | 待填 | 待填 |

**可直接发给 AI 的练习指令**

> 你是我的编程搭档。先阅读我贴的模拟制度和两条订单，列出缺失信息，写出两条验收测试，等我确认后再实现。只写草稿，禁止发消息或创建补发单。把证据和推测分开。让我自己选实现语言。最后列出实际运行的命令、结果和未验证项。

**90 秒答辩提纲**　用 15 秒讲谁遇到了什么问题，30 秒复现一条错例，30 秒解释改动和复测结果，最后 15 秒交代权限边界、未验证项和谁来接手。
`;
fs.writeFileSync("STUDY.md", guide);
