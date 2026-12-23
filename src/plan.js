function resourceLinks(d) {
  return d.links
    .map(
      (l) =>
        '<a href="' +
        l.url +
        '" target="_blank" rel="noopener noreferrer">' +
        l.label +
        " ↗</a>",
    )
    .join(" ");
}
function attribution(d) {
  const courses = [...new Set(d.links.map((l) => l.course).filter(Boolean))];
  if (!courses.length) return "";
  return (
    "<small>" +
    courses
      .map((id) => {
        const c = DATA.courses[id];
        return (
          c.teacher +
          " · " +
          (c.group === "li" ? "发布频道" : "社区字幕") +
          "「" +
          c.up +
          "」"
        );
      })
      .join("　") +
    "</small>"
  );
}
function nextStudy() {
  return DATA.plan.find((d) => !completedDays.has(d.day));
}
function updatePlanButton() {
  const next = nextStudy();
  $("nextStudy").textContent = next
    ? "第 " + next.day + " 天 · " + next.name
    : "全部完成 · 回顾练习";
  $("studyCount").textContent = completedDays.size + " / " + DATA.plan.length;
}
function setStudyHash(hash) {
  try {
    history.replaceState(null, "", hash);
  } catch {}
}
function showPlan(n) {
  const d = DATA.plan[n - 1];
  if (!d) return;
  const study = DATA.study,
    dialog = $("studyPlan");
  if (!dialog.open) $("bili").open = false;
  const wasOpen = dialog.open,
    expanded = wasOpen ? $("materials").open : n === 1;
  if (interval) clearTimer();
  $("days").innerHTML = DATA.plan
    .map((day) => {
      const done = completedDays.has(day.day);
      return (
        '<button data-day="' +
        day.day +
        '" aria-current="' +
        (n === day.day ? "step" : "false") +
        '" aria-label="第 ' +
        day.day +
        " 天，" +
        day.name +
        (done ? "，已完成" : "") +
        '" title="' +
        day.name +
        '">' +
        pad(day.day) +
        (done ? " ✓" : "") +
        "</button>"
      );
    })
    .join("");
  $("lesson").innerHTML = `
 <div class="dayMeta">第 ${n} 天　/　${n <= 7 ? "模型与验证" : "Agent 与交付"}　·　${d.author}</div>
 <h2>${d.name}</h2>
 <details id="materials" ${expanded ? "open" : ""}><summary>售后工单助手 · 共用案例和练习规则</summary>
 <p>${study.intro}</p><p>${study.cases}</p><p>${study.review}</p></details>
 <h3>选读 <small>10 分钟</small></h3>
 <p>${d.read}</p><div class="readLinks">${resourceLinks(d)}</div>
 ${attribution(d)}
 <h3>动手做 <small>20 分钟</small></h3>
 <p>${d.task}</p><div class="pass"><strong>验收</strong>　${d.check}</div>
 <h3>闭卷口述 <small>10 分钟</small></h3>
 <p><strong>Q${d.id}　${qs[d.id - 1].title}</strong></p>
 <div class="studyActions"><button class="primary" data-practice="${d.id}">练这道题</button>
 <button id="practiceInterview" data-practice="${d.id}">AI 模拟面试</button></div>
 <div class="studyActions">关联题选练 ${d.review.map((i) => '<button data-practice="' + i + '" title="' + qs[i - 1].title + '">Q' + pad(i) + "</button>").join("")}</div>
 <div class="studyActions dayFoot"><button id="doneDay"></button>
 <button data-day="${n - 1}" ${n === 1 ? "disabled" : ""}>前一天</button>
 <button data-day="${n + 1}" ${n === DATA.plan.length ? "disabled" : ""}>后一天</button></div>
 <small>${study.notice}</small>`;
  function mark() {
    const done = completedDays.has(n);
    $("doneDay").textContent = done ? "✓ 已完成" : "标记完成";
    $("doneDay").setAttribute("aria-pressed", String(done));
    const current = $("days").children[n - 1];
    current.textContent = pad(n) + (done ? " ✓" : "");
    current.setAttribute(
      "aria-label",
      "第 " + n + " 天，" + d.name + (done ? "，已完成" : ""),
    );
    updatePlanButton();
  }
  mark();
  $("doneDay").onclick = () => {
    if (completedDays.has(n)) completedDays.delete(n);
    else completedDays.add(n);
    save();
    mark();
  };
  if (!wasOpen) dialog.showModal();
  else $("days").children[n - 1].focus({ preventScroll: true });
  dialog.scrollTop = 0;
  setStudyHash("#day" + n);
}
function routePlan(hash) {
  const group = hash === "#bili" ? "all" : /^#bili-([a-z]+)$/.exec(hash)?.[1];
  if (Object.hasOwn(teachers, group)) {
    const start = DATA.plan.find((d) =>
      d.links.some((l) => l.course && DATA.courses[l.course].group === group),
    );
    showPlan(start?.day || 1);
    chooseTeacher(group);
    $("bili").open = true;
    setStudyHash(hash);
    return true;
  }
  if (hash === "#plan") {
    $("bili").open = false;
    showPlan(nextStudy()?.day || 1);
    return true;
  }
  const id = Number(/^#day(\d+)$/.exec(hash)?.[1]);
  if (!DATA.plan[id - 1]) return false;
  $("bili").open = false;
  showPlan(id);
  return true;
}
$("studyPlan").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.day) {
    $("bili").open = false;
    showPlan(+b.dataset.day);
  }
  if (b.dataset.practice) {
    $("studyPlan").close();
    document.body.classList.remove("show-list");
    reset(+b.dataset.practice);
    if (b.id === "practiceInterview") $("interview").click();
  }
});
$("studyPlan").onclose = () => {
  if (
    !$("studyPlan").open &&
    (location.hash.startsWith("#day") || location.hash.startsWith("#bili"))
  )
    setStudyHash("#q" + last);
};
$("closePlan").onclick = () => $("studyPlan").close();
$("openPlan").onclick = () => showPlan(nextStudy()?.day || 1);
const teachers = {
  all: "全部",
  ...Object.fromEntries(
    Object.values(DATA.courses).map((c) => [c.group, c.teacher]),
  ),
};
let selectedTeacher = "all";
function videoHash() {
  return selectedTeacher === "all" ? "#bili" : "#bili-" + selectedTeacher;
}
function chooseTeacher(group) {
  selectedTeacher = group;
  for (const b of $("teachers").children)
    b.setAttribute("aria-pressed", String(b.dataset.group === group));
  for (const sec of $("clips").children)
    sec.hidden = group !== "all" && group !== sec.dataset.group;
  if ($("bili").open) setStudyHash(videoHash());
}
for (const [group, name] of Object.entries(teachers)) {
  const button = document.createElement("button");
  button.textContent = name;
  button.dataset.group = group;
  button.onclick = () => chooseTeacher(group);
  $("teachers").append(button);
}
$("clips").innerHTML = Object.entries(DATA.courses)
  .map(([id, c]) => {
    const rows = DATA.plan
      .map((d) => {
        const links = d.links.filter((l) => l.course === id);
        if (!links.length) return "";
        return (
          "<div><span>" +
          resourceLinks({ links }) +
          '</span><button data-day="' +
          d.day +
          '">练第 ' +
          d.day +
          " 天</button></div>"
        );
      })
      .join("");
    return (
      '<section data-group="' +
      c.group +
      '"><strong>' +
      c.teacher +
      " · " +
      c.title +
      "</strong><br><small>" +
      (c.group === "li" ? "发布频道" : "社区字幕") +
      " · " +
      c.up +
      '</small>　<a href="' +
      c.url +
      '" target="_blank" rel="noopener">原课 ↗</a>' +
      rows +
      "</section>"
    );
  })
  .join("");
chooseTeacher("all");
$("bili").querySelector("summary").onclick = (event) => {
  event.preventDefault();
  $("bili").open = !$("bili").open;
  if ($("bili").open) setStudyHash(videoHash());
  else if (location.hash.startsWith("#bili"))
    setStudyHash(
      "#day" + $("days").querySelector("[aria-current=step]").dataset.day,
    );
};
routePlan(initialHash);
