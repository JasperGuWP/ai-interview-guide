const $ = (id) => document.getElementById(id),
  key = "ai-interview-v1",
  pad = (i) => String(i).padStart(2, "0");
const { qs, topics, refs, groups } = DATA;
const initialHash = location.hash;
let completedDays = new Set();
let pool = [],
  q,
  topic = -1,
  mock = null,
  marks = {},
  interval,
  stars = new Set(),
  last = 1;
const valid = (id) => Number.isInteger(id) && id > 0 && id <= qs.length;
function restore(d) {
  if (
    ![1, 2].includes(d.version) ||
    !valid(d.last) ||
    (d.days !== undefined &&
      (!Array.isArray(d.days) ||
        !d.days.every(
          (n) => Number.isInteger(n) && n >= 1 && n <= DATA.plan.length,
        ))) ||
    !Array.isArray(d.stars) ||
    !d.stars.every(valid) ||
    !d.marks ||
    !Object.entries(d.marks).every(
      ([id, v]) => valid(+id) && ["weak", "ok"].includes(v),
    )
  )
    throw Error();
  if (d.version === 1) {
    const same = (id) => id < 21 || id > 32;
    d.stars = d.stars.filter(same);
    d.marks = Object.fromEntries(
      Object.entries(d.marks).filter(([id]) => same(+id)),
    );
    if (!same(d.last)) d.last = 21;
  }
  completedDays = new Set(d.days || []);
  last = d.last;
  marks = d.marks;
  stars = new Set(d.stars);
}
function dump() {
  return JSON.stringify({
    version: 2,
    days: [...completedDays],
    last,
    marks,
    stars: [...stars],
  });
}
const warn = () =>
  ($("warn").textContent =
    "浏览器限制了本地存储。关闭页面前请先导出学习进度。");
try {
  let data = localStorage.getItem(key);
  if (data) restore(JSON.parse(data));
} catch {
  warn();
}
function save() {
  try {
    localStorage.setItem(key, dump());
  } catch {
    warn();
  }
}
const fileMode = location.protocol === "file:";
const pdf = fileMode
  ? "https://jasperguwp.github.io/ai-interview-guide/AI-interview.pdf"
  : "AI-interview.pdf";
$("pdf").href = pdf;
function summary() {
  updatePlanButton();
  let count = (v) => qs.filter((x) => marks[x.id] === v).length;
  $("stats").textContent =
    "掌握 " +
    count("ok") +
    " / " +
    qs.length +
    "　再练 " +
    count("weak") +
    "　收藏 " +
    stars.size;
  $("count").textContent = pool.length + " 题";
  $("fill").style.width =
    (pool.filter((x) => marks[x.id] === "ok").length /
      Math.max(1, pool.length)) *
      100 +
    "%";
}
function list() {
  summary();
  $("list").replaceChildren(
    ...pool.map((x) => {
      const b = document.createElement("button");
      b.className = q === x ? "active" : "";
      b.setAttribute("aria-current", String(x === q));
      const num = document.createElement("span"),
        text = document.createElement("div");
      num.textContent = pad(x.id);
      text.textContent = x.title;
      if (stars.has(x.id) || marks[x.id]) {
        const label = document.createElement("small");
        label.textContent =
          (stars.has(x.id) ? " ★" : "") +
          ({ ok: " 已掌握", weak: " 再练" }[marks[x.id]] || "");
        text.append(label);
      }
      b.append(num, text);
      b.onclick = () => {
        document.body.classList.remove("show-list");
        openQuestion(x);
        $("title").focus({ preventScroll: true });
      };
      return b;
    }),
  );
  let b = $("list").querySelector(".active");
  if (b) {
    let box = $("list"),
      offset = b.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (offset < 0 || offset + b.offsetHeight > box.clientHeight)
      box.scrollTop += offset - 40;
  }
}
function stop() {
  clearInterval(interval);
  interval = null;
  $("timer").textContent = "开始计时";
}
function clearTimer() {
  stop();
  $("sec").textContent = 30;
  $("ring").style.strokeDashoffset = 0;
}
function openQuestion(x, scroll = true) {
  clearTimer();
  q = x;
  list();
  const i = pool.indexOf(x);
  $("prev").disabled = i < 1;
  $("next").disabled = i < 0 || i === pool.length - 1;
  $("random").disabled = pool.length < 2 || !!mock;
  $("mock").disabled = !mock && !pool.length;
  $("mock").textContent = mock
    ? "退出自测"
    : "自测 " + Math.min(5, pool.length) + " 题";
  $("interview").disabled = !q;
  $("card").hidden = !q;
  $("related").replaceChildren();
  for (const d of DATA.plan.filter(
    (day) => day.id === x?.id || day.review.includes(x?.id),
  )) {
    const b = document.createElement("button");
    b.textContent = "第 " + d.day + " 天 · " + d.name + " ↗";
    b.onclick = () => showPlan(d.day);
    $("related").append(b);
  }
  for (const lab of DATA.labs.filter((l) => l.ids.includes(q?.id))) {
    const b = document.createElement("button");
    b.textContent = "开源实战 · " + lab.name + " ↗";
    b.onclick = () => showLabs(lab);
    $("related").append(b);
  }
  $("blank").hidden = !!q;
  $("pos").textContent =
    (mock ? "五题自测　" : "") + (i + 1) + " / " + pool.length;
  if (!x) {
    $("message").textContent = "没有符合条件的题目";
    return;
  }
  if (scroll) window.scrollTo(0, 0);
  last = x.id;
  save();
  try {
    history.replaceState(null, "", "#q" + last);
  } catch {}
  $("tag").textContent =
    "Q" +
    pad(last) +
    "　 /　 " +
    topics[x.chapter] +
    (x.priority ? "　·　优先练习" : "");
  $("title").textContent = x.title;
  $("star").textContent = stars.has(last) ? "★ 已收藏" : "☆ 收藏";
  $("star").setAttribute("aria-pressed", stars.has(last));
  for (const f of ["answer", "steps", "follow", "reply"]) $(f).hidden = true;
  for (const f of ["prompt", "reveal", "hint", "more"]) $(f).hidden = false;
  $("cue").textContent = x.cue;
  $("detail").textContent = x.answer;
  $("example").textContent = x.example;
  $("sample").textContent = x.chapter === 0 ? "发给 AI 的指令" : "举个例子";
  $("copy").hidden = x.chapter !== 0;
  $("copy").textContent = "复制指令";
  $("ask").textContent = "追问　" + x.follow;
  $("reply").textContent = x.reply;
  $("page").href = pdf + "#page=" + x.page;
  $("page").textContent = "图解 PDF · 第 " + x.page + " 页 ↗";
  const daily = DATA.plan.find((d) => d.id === last);
  const group = daily
    ? { flow: daily.steps }
    : groups[Math.floor((last - 1) / 2)];
  $("steps").innerHTML = group.flow
    .map((t, i) => "<span>" + (i + 1) + " · " + t + "</span>")
    .join("");
  $("refs").innerHTML = daily
    ? resourceLinks(daily)
    : "资料 " +
      group.refs
        .map(
          (id) =>
            '<a target="_blank" rel="noopener" title="' +
            refs[id - 1][0] +
            '" href="' +
            refs[id - 1][2] +
            '">[' +
            pad(id) +
            "]</a>",
        )
        .join("");
}
function filter(id = last, scroll = false) {
  let s = $("search").value.trim().toLowerCase(),
    f = $("filter").value;
  pool = qs.filter(
    (x) =>
      (topic === -1 || x.chapter === topic) &&
      {
        all: true,
        star: stars.has(x.id),
        new: !marks[x.id],
        core: x.priority,
        ok: marks[x.id] === "ok",
        weak: marks[x.id] === "weak",
      }[f] &&
      ("q" + pad(x.id) + " " + Object.values(x).join(" "))
        .toLowerCase()
        .includes(s),
  );
  openQuestion(pool.find((x) => x.id === id) || pool[0], scroll);
}
function tabs() {
  $("topics").replaceChildren(
    ...["全部", ...topics].map((name, i) => {
      let b = document.createElement("button");
      b.textContent = name;
      b.className = i - 1 === topic ? "active" : "";
      b.setAttribute("aria-pressed", i - 1 === topic);
      b.disabled = !!mock;
      b.onclick = () => {
        topic = i - 1;
        tabs();
        $("topics").children[i].scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
        filter(-1, true);
      };
      return b;
    }),
  );
  $("filter").disabled = $("search").disabled = !!mock;
}
function reset(id = 1) {
  mock = null;
  topic = -1;
  $("search").value = "";
  $("filter").value = "all";
  tabs();
  filter(id, true);
}
$("reset").onclick = () => reset();
$("filter").onchange = () => filter();
$("search").oninput = () => filter();
$("next").onclick = () => openQuestion(pool[pool.indexOf(q) + 1]);
$("prev").onclick = () => openQuestion(pool[pool.indexOf(q) - 1]);
$("random").onclick = () => {
  let rest = pool.filter((x) => x !== q);
  openQuestion(rest[Math.floor(Math.random() * rest.length)]);
};
$("menu").onclick = () => {
  document.body.classList.add("show-list");
  list();
  $("list").querySelector(".active")?.focus();
};
$("back").onclick = () => {
  document.body.classList.remove("show-list");
  $("menu").focus();
};
$("hint").onclick = () => {
  $("steps").hidden = false;
  $("hint").hidden = true;
};
$("reveal").onclick = () => {
  stop();
  $("prompt").hidden = $("reveal").hidden = true;
  $("answer").hidden = $("steps").hidden = $("follow").hidden = false;
};
$("more").onclick = () => {
  $("more").hidden = true;
  $("reply").hidden = false;
};
$("timer").onclick = () => {
  if (interval) {
    clearTimer();
    return;
  }
  clearTimer();
  let end = Date.now() + 30000;
  $("timer").textContent = "重置计时";
  interval = setInterval(() => {
    let t = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    $("sec").textContent = t;
    $("ring").style.strokeDashoffset = 30 - t;
    if (!t) {
      stop();
      $("timer").textContent = "再来一次";
    }
  }, 200);
};
$("star").onclick = () => {
  if (stars.has(last)) stars.delete(last);
  else stars.add(last);
  save();
  if (!mock && $("filter").value === "star") filter();
  else {
    list();
    $("star").textContent = stars.has(last) ? "★ 已收藏" : "☆ 收藏";
    $("star").setAttribute("aria-pressed", stars.has(last));
  }
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(q.example);
    $("copy").textContent = "已复制";
  } catch {
    let r = document.createRange();
    r.selectNodeContents($("example"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $("copy").textContent = "已选中，请复制";
  }
};
$("mock").onclick = () => {
  if (mock) {
    mock = null;
    tabs();
    filter(last, true);
    return;
  }
  mock = new Map();
  const options = pool.slice();
  pool = [];
  while (options.length && pool.length < 5)
    pool.push(...options.splice(Math.floor(Math.random() * options.length), 1));
  tabs();
  document.body.classList.remove("show-list");
  openQuestion(pool[0]);
};
for (let v of ["weak", "ok"])
  $(v).onclick = () => {
    marks[last] = v;
    save();
    let i = pool.indexOf(q);
    if (mock) {
      mock.set(last, v);
      if (mock.size === pool.length) {
        let weak = pool.filter((x) => mock.get(x.id) === "weak");
        $("card").hidden = true;
        $("blank").hidden = false;
        $("message").textContent =
          "模拟完成 · 掌握 " +
          (pool.length - weak.length) +
          " / " +
          pool.length +
          (weak.length
            ? "，建议再练 " + weak.map((x) => "Q" + pad(x.id)).join("、")
            : "");
        $("next").disabled = $("prev").disabled = true;
        list();
        window.scrollTo(0, 0);
        return;
      }
      openQuestion(
        pool.slice(i + 1).find((x) => !mock.has(x.id)) ||
          pool.find((x) => !mock.has(x.id)),
      );
    } else filter(pool[(i + 1) % pool.length]?.id, true);
  };
$("progress").onclick = () => {
  $("feedback").textContent = "";
  $("breakdown").innerHTML = topics
    .map((t, k) => {
      let items = qs.filter((x) => x.chapter === k);
      return (
        '<div class="line"><strong>' +
        t +
        "</strong><span>掌握 " +
        items.filter((x) => marks[x.id] === "ok").length +
        " / " +
        items.length +
        "　再练 " +
        items.filter((x) => marks[x.id] === "weak").length +
        "</span></div>"
      );
    })
    .join("");
  $("box").showModal();
};
$("close").onclick = () => $("box").close();
$("export").onclick = () => {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([dump()], { type: "application/json" }),
  );
  a.download = "ai-interview-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
$("import").onclick = () => $("file").click();
$("file").onchange = async () => {
  const f = $("file").files[0];
  if (!f) return;
  try {
    if (f.size > 50000) throw Error();
    const d = JSON.parse(await f.text());
    if (confirm("将用导入的记录替换本机学习进度，继续吗？")) {
      restore(d);
      save();
      $("box").close();
      reset(last);
    }
  } catch {
    $("feedback").textContent = "进度文件无效，原记录已保留。";
  } finally {
    $("file").value = "";
  }
};
document.onkeydown = (e) => {
  if (
    document.querySelector("dialog[open]") ||
    !q ||
    $("card").hidden ||
    document.body.classList.contains("show-list") ||
    ["INPUT", "SELECT"].includes(e.target.tagName)
  )
    return;
  if (e.key === "ArrowRight") $("next").click();
  if (e.key === "ArrowLeft") $("prev").click();
  if (e.code === "Space" && !["BUTTON", "A"].includes(e.target.tagName)) {
    e.preventDefault();
    if ($("answer").hidden) $("reveal").click();
    else if ($("reply").hidden) $("more").click();
    else $("next").click();
  }
};
const fromHash = () => Number(location.hash.slice(2));
window.onhashchange = () => {
  if (routePlan(location.hash)) return;
  if (valid(fromHash())) {
    $("studyPlan").close();
    reset(fromHash());
  }
};
reset(valid(fromHash()) ? fromHash() : last);
