const launch = require("../src/browser.cjs"),
  assert = require("node:assert/strict"),
  { pathToFileURL } = require("node:url"),
  fs = require("node:fs");
const { qs, chapter, pageFor } = require("../src/data.cjs");
(async () => {
  const browser = await launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1360, height: 850 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const open = process.env.BASE_URL || pathToFileURL("docs/index.html").href;
    await p.goto(open);
    p.setDefaultTimeout(3500);
    async function shot(name) {
      if (process.env.SHOTS) {
        fs.mkdirSync(".taste-skill", { recursive: true });
        await p.screenshot({
          path: ".taste-skill/" + name + ".png",
          fullPage: true,
        });
      }
    }
    const count = () => p.locator("#list button").count();
    assert.equal(await count(), 126);
    await shot("home");
    await p.click("#openPlan");
    assert.equal(await p.locator("#days button").count(), 14);
    await shot("study");
    await p.click("#doneDay");
    await p.reload();
    assert.equal(await p.getAttribute("#doneDay", "aria-pressed"), "true");
    await p.click("#closePlan");
    await p.click("#openPlan");
    assert.equal(
      await p.getAttribute("#days [aria-current=step]", "data-day"),
      "2",
    );
    await p.click("#closePlan");
    await p.click("#progress");
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#export"),
    ]);
    const progress = JSON.parse(fs.readFileSync(await download.path(), "utf8"));
    assert.deepEqual(progress.days, [1]);
    await p.click("#close");
    await p.click("#hint");
    await p.click("#reveal");
    await p.click("#more");
    await shot("answer");
    await p.click("#weak");
    await p.reload();
    await p.selectOption("#filter", "weak");
    assert.equal(await count(), 1);
    await p.click("#star");
    await p.click("#reveal");
    await p.click("#ok");
    assert(await p.isVisible("#blank"));
    await p.click("#reset");
    await p.selectOption("#filter", "star");
    assert.equal(await count(), 1);
    await p.selectOption("#filter", "core");
    assert.equal(await count(), 20);
    await p.selectOption("#filter", "all");
    for (let k = 0; k < 7; k++) {
      await p
        .locator("#topics button")
        .nth(k + 1)
        .click();
      assert.equal(await count(), qs.filter((q) => chapter(q.id) === k).length);
    }
    await p.locator("#topics button").first().click();
    await p.fill("#search", "TypeScript");
    assert((await count()) > 0);
    await p.fill("#search", "");
    await p.click("#random");
    await p.click("#timer");
    await p.waitForFunction(
      () => Number(document.querySelector("#sec").textContent) < 30,
    );
    await p.click("#mock");
    assert.equal(await count(), 5);
    for (let i = 0; i < 5; i++) {
      await p.click("#reveal");
      await p.click(i === 2 ? "#weak" : "#ok");
    }
    assert((await p.textContent("#message")).includes("4 / 5"));
    await p.click("#reset");
    await p.click("#progress");
    await p.click("#close");
    await p.setViewportSize({ width: 390, height: 844 });
    await shot("phone");
    await p.click("#menu");
    await p.click("#list button:nth-child(2)");
    await p.click("#reveal");
    await shot("phone-answer");
    await p.goto(open + "#bili");
    await p.waitForSelector("#bili[open]");
    const visibleClips = p.locator('#clips a[href*="bilibili.com"]:visible');
    assert.equal(await visibleClips.count(), 20);
    for (const [teacher, total] of [
      ["li", 7],
      ["karpathy", 4],
      ["ng", 9],
    ]) {
      await p.click('#teachers [data-group="' + teacher + '"]');
      assert.equal(await visibleClips.count(), total);
      assert.equal(new URL(p.url()).hash, "#bili-" + teacher);
      await p.reload();
      assert.equal(await visibleClips.count(), total);
      assert(
        await p
          .locator("#studyPlan")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      await shot("bili-" + teacher);
    }
    await p.click('#teachers [data-group="all"]');
    await p.click('#clips [data-group="karpathy"] button[data-day="2"]');
    assert.equal(
      await p.getAttribute("#practiceInterview", "data-practice"),
      "114",
    );
    assert((await p.getAttribute(".readLinks a", "href")).endsWith("/?p=9"));
    await p.goto(open + "#bili-li");
    await p.waitForSelector('#clips [data-group="li"] button[data-day="6"]');
    await p.click('#clips [data-group="li"] button[data-day="6"]');
    assert.equal(
      await p.locator('.readLinks a[href*="bilibili.com"]').count(),
      3,
    );
    assert((await p.textContent("#lesson")).includes("Ch0s1nz"));
    assert((await p.textContent("#lesson")).includes("跟李沐学AI"));
    await p.goto(open + "#bili");
    await p.waitForSelector("#bili[open]");
    assert(
      await p
        .locator("#studyPlan")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    );
    await shot("bili");
    await p.click('#clips [data-day="12"]');
    assert.equal(
      await p.getAttribute("#practiceInterview", "data-practice"),
      "124",
    );
    await p.click("#closePlan");
    await p.goto(open + "#day14");
    await p.waitForSelector("#studyPlan[open]");
    await shot("studyphone");
    for (let i = 1; i <= 14; i++) {
      await p.click('#days [data-day="' + i + '"]');
      assert.equal(
        await p.getAttribute("#practiceInterview", "data-practice"),
        String(112 + i),
      );
      assert(
        await p
          .locator("#studyPlan")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
    }
    await p.click('#days [data-day="8"]');
    assert(
      (await p.getAttribute(".readLinks a", "href")).includes(
        "BV1LK47z4EHU/?p=6",
      ),
    );
    await p.click("#practiceInterview");
    assert(await p.isVisible("#room"));
    await p.click("#exitRoom");
    assert((await p.textContent("#tag")).startsWith("Q120"));
    await p.click("#related button");
    await p.click('#lesson [data-practice="53"]');
    assert((await p.textContent("#tag")).startsWith("Q53"));
    await p.click("#progress");
    p.once("dialog", (d) => d.accept());
    await p.setInputFiles("#file", {
      name: "progress.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({ ...progress, days: [1, 2, 3] })),
    });
    await p.waitForSelector("#box", { state: "hidden" });
    assert.equal(await p.textContent("#studyCount"), "3 / 14");
    for (let id = 1; id <= 126; id++) {
      await p.goto(open + "#q" + id);
      await p.waitForFunction(
        (i) =>
          document
            .querySelector("#tag")
            .textContent.startsWith("Q" + String(i).padStart(2, "0") + "　"),
        id,
      );
      const ok = await p.evaluate(() => {
        document.querySelector("#reveal").click();
        document.querySelector("#more").click();
        return [
          document.querySelector("#page").hash,
          document.body.scrollWidth <= innerWidth,
          document.querySelector("#title").textContent,
        ];
      });
      assert.deepEqual(ok, ["#page=" + pageFor(id), true, qs[id - 1].title]);
    }
    assert.deepEqual(errors, []);
    console.log(
      "Passed 126 questions: links, layout, progress, filters, timer, simulation",
    );
  } finally {
    await browser.close();
  }
})();
