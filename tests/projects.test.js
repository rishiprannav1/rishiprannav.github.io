const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { buildIndex } = require("../search/rank");
const rank = buildIndex(
  ["one two three four", "one", "two"].map((name) => ({ name, description: "", skills: "" })),
);

test("A rare word contributes more than a common one with the same frequency", () => {
  const [one, three] = rank("one three")[0].terms;
  assert.ok(three.weight > one.weight);
  assert.ok(Math.abs(three.weight - (Math.log(1 + 2.5 / 1.5) * 2.2) / 3.1) < 1e-10);
});
test("Repeated terms, case and punctuation do not inflate scores", () => {
  assert.deepEqual(rank("one"), rank("ONE, one!"));
});
test("Blank and unknown queries are distinct", () => {
  assert.equal(rank("  ").length, 3);
  assert.deepEqual(rank("fourteen"), []);
  assert.deepEqual(rank("constructor"), []);
  assert.deepEqual(buildIndex([])("abc"), []);
});
test("Normalization favors the shorter document when frequencies are equal", () => {
  assert.equal(rank("one", 0)[0].score, rank("one", 0)[1].score);
  assert.equal(rank("one", 1)[0].project.name, "one");
});
test("Increasing the threshold never adds claims to the review queue", () => {
  const data = fs.readFileSync(__dirname + "/../threshold/counts.js", "utf8");
  const rows = JSON.parse(data.match(/const counts = (.*);/)[1]);
  assert.equal(rows.length, 101);
  assert.deepEqual(rows[0], [247, 753]);
  assert.deepEqual(rows[50], [147, 98]);
  assert.deepEqual(rows[100], [0, 0]);
  rows.forEach((pair, i) =>
    pair.forEach((n, k) => {
      assert.ok(Number.isInteger(n) && n >= 0);
      if (i) assert.ok(n <= rows[i - 1][k]);
    }),
  );
});

const portfolio = require("../search/projects");
test("Latest work appears first and each project is searchable by name", () => {
  const search = buildIndex(portfolio);
  const latest = [
    "CogniFace",
    "Engine Optimization",
    "NICU Hypoxia Dashboard",
    "ECG Anomaly Detection",
  ];
  assert.deepEqual(
    search("")
      .slice(0, 4)
      .map((row) => row.project.name),
    latest,
  );
  assert.equal(new Set(portfolio.map((project) => project.name)).size, 10);
  for (const name of latest) assert.equal(search(name)[0].project.name, name);
});
test("Portfolio links resolve to the right section, demonstration or repository", () => {
  const page = fs.readFileSync(__dirname + "/../index.html", "utf8");
  for (const project of portfolio) {
    if (project.id) assert.ok(page.includes('id="' + project.id + '"'));
    if (project.url.startsWith("#")) assert.equal(project.url, "#" + project.id);
    else if (project.url.startsWith("https:"))
      assert.ok(project.url.startsWith("https://github.com/rishiprannav1/"));
    else assert.ok(fs.existsSync(__dirname + "/../" + project.url + "index.html"));
  }
});
