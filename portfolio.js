const byId = (id) => document.getElementById(id);
const cut = byId("cut"),
  terms = byId("terms");
const cells = Array.from({ length: 1000 }, () => document.createElement("i"));
document.querySelector(".matrix").append(...cells);

function showCutoff() {
  const [tp, fp] = counts[cut.valueAsNumber];
  byId("percent").value = cut.value + "%";
  cells.forEach((cell, i) => {
    cell.className = i < tp ? "yes" : i < tp + fp ? "no" : "";
  });
  byId("caught").textContent = tp + " fraud caught";
  byId("errors").textContent = fp + " false alarms";
  byId("others").textContent = 1000 - tp - fp + " unflagged";
  document.querySelector(".sky + .copy .jump").href = "threshold/?cutoff=" + cut.value;
}
cut.addEventListener("input", showCutoff);
showCutoff();

const rank = buildIndex(projects);
function add(parent, tag, text, cls = "") {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  parent.append(el);
  return el;
}
function search() {
  const query = terms.value.trim();
  const rows = rank(query).slice(0, 3);
  const results = document.querySelector(".ranking");
  results.replaceChildren();
  byId("inspect").href = "search/?q=" + encodeURIComponent(query);
  if (!rows.length) {
    add(results, "p", "No matches. Try Python, health or React.");
    return;
  }
  for (const { project, score } of rows) {
    const row = add(results, "div", "", "between");
    add(row, "a", project.name).href = project.url;
    if (query) {
      add(row, "span", score.toFixed(3), "score");
      add(results, "i", "").style.width = (100 * score) / rows[0].score + "%";
    }
  }
}
terms.addEventListener("input", search);
search();

const notes = [
  [
    "ml web",
    "At a 50% cutoff, the model flagged 245 claims. Of those, 147 were labeled fraudulent. Each claim was scored by a model trained on the other four folds to keep evaluation data separate from preprocessing and training.",
  ],
  [
    "web",
    "The browser builds an index over project names, descriptions and skills. The demo lets you adjust the weight of document length and inspect how rare terms affect the score.",
  ],
  [
    "ml",
    "The training script compares logistic regression, random forest, decision tree, KNN, Naive Bayes and SVM. Threshold Lab builds on the same dataset with a separate evaluation pipeline focused on precision and recall.",
  ],
  [
    "ml health",
    "A six-event synthetic log becomes a summary of two feeds, 2.5 hours of sleep and two diaper changes. Three tests cover summaries, reminders and the review flag. This hackathon demo uses rules and has no clinical validation.",
  ],
  [
    "health web ml",
    "The React interface updates simulated vitals every five seconds. It separates charting, Gemini summaries and Supabase storage to explore how a monitoring interface might work. For demonstration only.",
  ],
  [
    "web ml",
    "The simulation keeps a rolling history of 30 readings. Triggering a mock collision pauses the stream so the app can use the impact reading to generate a Gemini incident summary.",
  ],
  [
    "web",
    "The canvas rotates and mirrors each stroke around a center point. Number keys change the symmetry, C clears the drawing and S exports a PNG.",
  ],
];
projects.forEach((project, index) => {
  const item = add(byId("list"), "details", "");
  item.dataset.categories = notes[index][0];
  const head = add(item, "summary", "");
  add(head, "span", String(index + 1).padStart(2, "0"), "num");
  add(head, "strong", project.name);
  const tags = add(head, "span", "", "tags");
  for (const label of project.skills.split(", ").slice(0, 3)) add(tags, "span", label);
  const detail = add(item, "div", "", "detail");
  add(detail, "p", project.description);
  add(detail, "p", notes[index][1]);
  const a = add(detail, "a", index < 2 ? "Open live demo" : "View source on GitHub", "jump");
  a.href = project.url;
  a.append(document.querySelector(".heading svg").cloneNode(true));
  a.lastChild.querySelector("use").setAttribute("href", "#up");
});
for (const button of document.querySelectorAll("[data-filter]")) {
  button.addEventListener("click", () => {
    document.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const key = button.dataset.filter;
    for (const item of byId("list").children) {
      item.hidden = key !== "all" && !item.dataset.categories.split(" ").includes(key);
    }
  });
}
byId("share").addEventListener("click", async () => {
  const link = document.querySelector('link[rel="canonical"]').href;
  try {
    await navigator.clipboard.writeText(link);
    byId("feedback").textContent = "Portfolio link copied.";
  } catch {
    byId("feedback").textContent = link;
  }
});
