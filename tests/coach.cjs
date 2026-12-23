const launch = require("../src/browser.cjs"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
(async () => {
  const browser = await launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1330, height: 850 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const shots = !!process.env.SHOTS;
    async function shot(name) {
      if (shots) {
        fs.mkdirSync(".taste-skill", { recursive: true });
        await p.screenshot({
          path: ".taste-skill/" + name + ".png",
          fullPage: true,
        });
      }
    }
    const base =
      process.env.BASE_URL ||
      require("node:url").pathToFileURL("docs/index.html").href;
    await p.goto(base + "#q64");
    p.setDefaultTimeout(4500);
    await shot("newdesk");
    await p.click("#openLabs");
    assert.equal(await p.locator("#projects>details").count(), 8);
    await p.click("#closeLabs");
    await p.click("#interview");
    await p.selectOption("#mode", process.env.GPU ? "llm" : "local");
    await p.click("#begin");
    await p.waitForSelector("#response", {
      timeout: process.env.GPU ? 150000 : 3000,
    });
    async function answer(text) {
      await p.fill("#response", text);
      await p.click("#submit");
      await p.waitForFunction(
        () => !document.getElementById("response").disabled,
        null,
        { timeout: 50000 },
      );
    }
    await answer("我会使用 Redis 加锁，过期时间是十秒，防止重复提交。");
    const next = await p.textContent("#askLive");
    console.log("追问", next);
    assert(next.includes("？"));
    if (process.env.GPU) console.log(await p.textContent("#engine"));
    else assert(next.includes("Redis"));
    await shot("chat");
    await answer(
      "如果超时，先按请求号查订单状态。回执不确定就进入人工对账，避免重试产生第二次写入。",
    );
    console.log("追问", await p.textContent("#askLive"));
    assert.notEqual(await p.textContent("#askLive"), next);
    await answer(
      "我会写一个超时后重试的自动化测试，验证同一个业务请求号只生成一条订单记录。",
    );
    assert(await p.isVisible("#report"));
    console.log("复盘", await p.innerText("#advice"));
    assert((await p.textContent("#advice")).includes("Redis"));
    if (process.env.GPU)
      assert((await p.textContent("#advice")).includes("Qwen3 选出的复习重点"));
    await shot("newscore");
    await p.click("#markWeak");
    await p.click("#exitRoom");
    await p.setViewportSize({ width: 390, height: 830 });
    await shot("newphone");
    await p.click("#interview");
    await p.selectOption("#mode", "local");
    await p.click("#begin");
    await answer("不知道");
    assert(!(await p.textContent("#askLive")).includes("Redis"));
    await shot("chatphone");
    await p.click("#finish");
    assert.equal(await p.textContent("#score"), "0 / 100");
    assert(
      await p.evaluate(
        () =>
          document.querySelector("#room").scrollWidth <=
          document.querySelector("#room").clientWidth,
      ),
    );
    await p.click("#again");
    await p.click("#exitRoom");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
