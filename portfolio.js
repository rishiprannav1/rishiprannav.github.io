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

function addLink(parent, project) {
  const a = add(parent, "a", project.action || "View source on GitHub", "jump");
  a.href = project.url;
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.innerHTML = '<use href="#up"/>';
  a.append(icon);
}
const featured = projects.filter((project) => project.id);
const archive = projects.filter((project) => !project.id);
function openProject() {
  const chosen = featured.find(
    (project) => project.url === location.hash || "#" + project.id === location.hash,
  );
  if (chosen) {
    const el = byId(chosen.id).querySelector("details");
    el.open = true;
    el.closest("article").scrollIntoView({ block: "nearest" });
  }
}
window.addEventListener("hashchange", openProject);
openProject();
archive.forEach((project, index) => {
  const item = add(byId("list"), "details", "");
  item.dataset.categories = project.categories;
  const head = add(item, "summary", "");
  add(head, "span", String(index + featured.length + 1).padStart(2, "0"), "num");
  add(head, "strong", project.name);
  const tags = add(head, "span", "", "tags");
  for (const label of project.skills.split(", ").slice(0, 3)) add(tags, "span", label);
  const detail = add(item, "div", "", "detail");
  add(detail, "p", project.description);
  add(detail, "p", project.details);
  addLink(detail, project);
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
