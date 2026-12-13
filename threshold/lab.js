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
