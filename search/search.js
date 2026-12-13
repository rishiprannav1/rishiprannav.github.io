const rank = buildIndex(
  projects.map((project, i) => ({
    ...project,
    url:
      i === 1
        ? github + "rishiprannav.github.io/tree/main/search"
        : i === 0
          ? "../threshold/"
          : project.url,
  })),
);
const get = (id) => document.getElementById(id);
function add(parent, tag, text, css = "") {
  const element = document.createElement(tag);
  element.className = css;
  element.textContent = text;
  parent.append(element);
  return element;
}
function render() {
  const query = get("query").value.trim();
  const b = get("length").valueAsNumber;
  get("factor").value = b.toFixed(2);
  const rows = rank(query, b);
  get("summary").textContent = rows.length
    ? rows.length +
      (rows.length === 1 ? " project" : " projects") +
      (query ? " matched" : " in the index")
    : "No matches. Try Python, React or health.";
  get("results").replaceChildren();
  for (const { project, score, terms } of rows) {
    const article = add(get("results"), "article", "", "result");
    const header = add(article, "div", "", "pair");
    add(add(header, "h3", ""), "a", project.name).href = project.url;
    if (query) add(header, "strong", "Score " + score.toFixed(3));
    add(article, "p", project.description);
    add(article, "small", project.skills);
    if (!query) continue;
    const bar = add(article, "div", "", "bar");
    add(bar, "i", "").style.width = (100 * score) / rows[0].score + "%";
    add(
      article,
      "div",
      terms.map((t) => t.word + " +" + t.weight.toFixed(3)).join("  ·  "),
      "mono",
    );
  }
}
const initialQuery = new URLSearchParams(location.search).get("q");
if (initialQuery !== null) get("query").value = initialQuery.slice(0, 160);
get("query").addEventListener("input", render);
get("length").addEventListener("input", render);
for (const button of document.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    get("query").value = button.hasAttribute("data-all") ? "" : button.textContent;
    render();
  });
}
render();
