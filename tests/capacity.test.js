const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { planReviews } = require("../threshold/capacity");
const source = fs.readFileSync(__dirname + "/../threshold/counts.js", "utf8");
const rows = JSON.parse(source.match(/const counts = (.*);/)[1]);

test("A 300-claim limit excludes the 304 reviews at 19%", () => {
  assert.deepEqual(planReviews(rows, 300), {
    cutoff: 20, caught: 169, falseAlarms: 121, reviews: 290,
  });
  assert.equal(planReviews(rows, 304).cutoff, 19);
});

test("Ties prefer fewer reviews, then the lowest equivalent cutoff", () => {
  assert.equal(planReviews([[3, 2], [3, 1], [3, 1], [2, 0]], 5).cutoff, 1);
  assert.equal(planReviews(rows, 0).reviews, 0);
  assert.equal(planReviews(rows, 1000).caught, 247);
});

test("Distinguish an impossible budget from malformed input", () => {
  assert.equal(planReviews([[1, 0]], 0), null);
  for (const limit of [-1, 1.5, NaN, Infinity, "42"]) {
    assert.throws(() => planReviews(rows, limit), RangeError);
  }
});

test("All 1,001 budgets respect capacity and maximize captured fraud on this table", () => {
  for (let limit = 0; limit <= 1000; limit++) {
    const best = planReviews(rows, limit);
    assert.ok(best.reviews <= limit);
    const feasible = rows.filter(([tp, fp]) => tp + fp <= limit);
    const caught = Math.max(...feasible.map(([tp]) => tp));
    const ties = feasible.filter(([tp]) => tp === caught);
    assert.equal(best.caught, caught);
    assert.equal(best.falseAlarms, Math.min(...ties.map(([, fp]) => fp)));
    assert.deepEqual(rows[best.cutoff], [best.caught, best.falseAlarms]);
  }
});
