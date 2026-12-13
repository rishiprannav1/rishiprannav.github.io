const github = "https://github.com/rishiprannav1/";
const rank = buildIndex([
  {
    name: "Threshold Lab",
    url: "../threshold/",
    skills: "Python, pandas, scikit-learn, JavaScript, ML",
    description:
      "Evaluate fraud detection with precision and recall on 1,000 insurance claims using machine learning.",
  },
  {
    name: "Search Lens",
    url: github + "rishiprannav.github.io/tree/main/search",
    skills: "JavaScript, BM25, information retrieval",
    description: "Explore search ranking by comparing the weights of individual query terms.",
  },
  {
    name: "Insurance Fraud Detection",
    url: github + "insurance_fraud_detection",
    skills: "Python, Flask, pandas, scikit-learn, ML",
    description:
      "Compare six machine learning classifiers for auto insurance fraud using cross-validation.",
  },
  {
    name: "NurtureCare AI",
    url: github + "NurtureCare-AI",
    skills: "Python, pandas, Streamlit, health",
    description:
      "Summarize newborn care logs and set reminders using synthetic data in a hackathon prototype.",
  },
  {
    name: "NICU Hypoxia Dashboard",
    url: github + "NICU_Hypoxia",
    skills: "React, TypeScript, Supabase, Gemini, AI, health",
    description:
      "Visualize simulated neonatal vital signs and inspect risk summaries in a dashboard prototype.",
  },
  {
    name: "Guardian Link",
    url: github + "Guardian-Link",
    skills: "React, TypeScript, Gemini, AI",
    description: "Chart simulated vehicle telemetry and generate a report after a mock impact.",
  },
  {
    name: "Kaleidoscope",
    url: github + "Kaleidoscope",
    skills: "JavaScript, p5.js, HTML, canvas",
    description: "Create symmetrical art with mirrored brushstrokes and export a PNG.",
  },
]);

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
get("query").addEventListener("input", render);
get("length").addEventListener("input", render);
for (const button of document.querySelectorAll("button")) {
  button.addEventListener("click", () => {
    get("query").value = button.hasAttribute("data-all") ? "" : button.textContent;
    render();
  });
}
render();
