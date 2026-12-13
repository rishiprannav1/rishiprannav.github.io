// BM25 with positive inverse document frequency and one vote per query term.
function tokens(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g) || [];
}

function buildIndex(projects) {
  const df = new Map();
  const docs = projects.map((project) => {
    const words = tokens([project.name, project.description, project.skills].join(" "));
    const tf = new Map();
    for (const w of words) tf.set(w, (tf.get(w) || 0) + 1);
    for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1);
    return { project, tf, length: words.length };
  });
  const avg = docs.reduce((sum, doc) => sum + doc.length, 0) / docs.length || 1;
  return function rank(query, b = 0.75, k1 = 1.2) {
    const words = new Set(tokens(query));
    return docs
      .map(({ project, tf, length }) => {
        const terms = [];
        const norm = k1 * (1 - b + (b * length) / avg);
        for (const word of words) {
          const freq = tf.get(word);
          if (!freq) continue;
          const n = df.get(word);
          const idf = Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
          terms.push({ word, weight: (idf * (k1 + 1) * freq) / (freq + norm) });
        }
        const score = terms.reduce((sum, term) => sum + term.weight, 0);
        return { project, score, terms };
      })
      .filter((row) => !query.trim() || row.score > 0)
      .sort((a, b) => b.score - a.score);
  };
}

if (typeof module !== "undefined") module.exports = { buildIndex };
