const get = (id) => document.getElementById(id);
const pct = (n, d) => (d ? ((100 * n) / d).toFixed(1) + "%" : "N/A");
const [fraud, valid] = counts[0];
const slider = get("threshold");

const initial = new URLSearchParams(location.search).get("cutoff");
if (initial !== null && /^([0-9]{1,2}|100)$/.test(initial)) slider.value = initial;
function update() {
  const [tp, fp] = counts[slider.valueAsNumber];
  get("cutoff").value = slider.value + "%";
  get("work").textContent = tp + fp;
  get("precision").textContent = pct(tp, tp + fp);
  get("recall").textContent = pct(tp, fraud);
  get("caught").textContent = tp + " / " + fraud;
  get("false").textContent = fp + " / " + valid;
  get("hits").style.width = pct(tp, fraud);
  get("misses").style.width = pct(fp, valid);
  get("summary").textContent =
    (tp + fp ? "" : "Precision is undefined because no claims were flagged. ") +
    "Of the " +
    (fraud + valid - tp - fp) +
    " unflagged claims, " +
    (fraud - tp) +
    " were fraudulent and " +
    (valid - fp) +
    " were valid.";
}

slider.addEventListener("input", update);
for (const button of document.querySelectorAll("button[data-value]")) {
  button.addEventListener("click", () => {
    slider.value = button.dataset.value;
    update();
  });
}
update();

const limit = get("limit");
function showPlan() {
  const capacity = limit.valueAsNumber;
  const plan = planReviews(counts, capacity);
  // The published table includes a zero-review row, so every limit is feasible.
  get("budget").value = capacity;
  get("best").textContent = plan.cutoff + "%";
  get("reviews").textContent = plan.reviews;
  get("found").textContent = plan.caught;
  get("outcome").textContent =
    plan.falseAlarms + " false alarms · " + (fraud - plan.caught) + " fraud cases missed · " +
    (capacity - plan.reviews) + " unused review slots";
  get("apply").textContent = "Inspect " + plan.cutoff + "% cutoff";
}
limit.addEventListener("input", showPlan);
get("apply").addEventListener("click", () => {
  slider.value = planReviews(counts, limit.valueAsNumber).cutoff;
  update();
  slider.focus({ preventScroll: true });
  slider.closest("section").scrollIntoView({ block: "start" });
});
showPlan();
