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
    assert.equal(await count(), 112);
    await shot("home");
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
    for (let k = 0; k < 6; k++) {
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
    for (let id = 1; id <= 112; id++) {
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
      "Passed 112 questions: links, layout, progress, filters, timer, simulation",
    );
  } finally {
    await browser.close();
  }
})();
