const test = require("node:test");
const assert = require("node:assert/strict");
const { buildIndex } = require("../search/rank");
const rank = buildIndex(require("../search/projects"));

// Each query has a defined set of acceptable first results. This is a regression
// suite for the portfolio, not a sample of real visitors or an accuracy estimate.
const tasks = [
  ["I2C", "ECG Anomaly Detection"],
  ["computer vision", "CogniFace"],
  ["sklearn", "Insurance Fraud Detection", "Threshold Lab"],
  ["p5js", "Kaleidoscope"],
  ["healthcare", "NICU Hypoxia Dashboard", "NurtureCare AI", "ECG Anomaly Detection"],
  ["deep learning", "CogniFace"],
  ["React health", "NICU Hypoxia Dashboard"],
  ["engine load", "Engine Optimization"],
  ["BM25", "Search Lens"],
  ["Raspberry Pi", "ECG Anomaly Detection"],
  ["vehicle telemetry", "Guardian Link"],
  ["newborn care", "NurtureCare AI"],
];

for (const [query, ...expected] of tasks) {
  test("Top project for " + query, () => {
    const first = rank(query)[0]?.project.name;
    assert.ok(expected.includes(first), "Received " + (first ?? "no results"));
  });
}

test("Formatting and aliases do not duplicate term weights", () => {
  for (const [term, variant] of [
    ["I²C", "i2c"],
    ["scikit-learn", "sklearn"],
    ["p5.js", "p5js"],
    ["health", "healthcare"],
  ]) {
    assert.deepEqual(rank(term), rank(variant));
    assert.deepEqual(rank(term), rank(term + " " + variant));
  }
});

test("Aliases match whole terms only", () => {
  for (const query of ["noti2c", "sklearnish", "xp5js", "healthcares"]) {
    assert.deepEqual(rank(query), []);
  }
});
