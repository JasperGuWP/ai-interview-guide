const { execFileSync: run } = require("node:child_process");
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const cases = require("../examples/cases.json");
const out = fs.mkdtempSync(path.join(os.tmpdir(), "ai-interview-"));
try {
  run("javac", ["-d", out, "examples/Latest.java"]);
  for (const [cmd, ...args] of [
    ["java", "-cp", out, "Latest"],
    [
      process.env.PYTHON || (process.platform === "win32" ? "py" : "python3"),
      "examples/latest.py",
    ],
    [process.execPath, "--experimental-strip-types", "examples/latest.mts"],
  ]) {
    for (const [input, expected] of cases) {
      const result = run(cmd, [...args, ...input], { encoding: "utf8" }).trim();
      assert.deepEqual(
        result ? result.split(/\r?\n/) : [],
        expected,
        cmd + " " + input.join(" "),
      );
    }
    console.log(cmd, cases.length, "examples passed");
  }
} finally {
  for (const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out, f));
  fs.rmdirSync(out);
}
