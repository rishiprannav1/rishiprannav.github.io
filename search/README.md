# Search Lens

[Open the demo](https://rishiprannav1.github.io/rishiprannav.github.io/search/) and try **React health**. A project matching both terms competes with projects matching just one. Adjust length normalization to compare their scores.

[rank.js](rank.js) indexes the titles, descriptions and skills in [projects.js](projects.js) once, then computes a BM25 score for each project. The collection is small enough to scan locally. Searches stay in the browser.

For each distinct matching query word the score increases by

```text
log(1 + (N - df + 0.5) / (df + 0.5)) × tf × (k1 + 1)
----------------------------------------------------
        tf + k1 × (1 - b + b × length / meanLength)
```

Here N is the number of projects, df counts projects containing the word, and tf counts occurrences within one project. The default saturation parameter k1 is 1.2 and b starts at 0.75. Scores are comparable within a single query. The tokenizer applies Unicode NFKC normalization so I²C and I2C match. It standardizes three common variants (sklearn, p5js and healthcare), then splits on punctuation and keeps English letters and digits. Repeating the same term in different forms does not raise its score.

## Search checks

The [regression suite](../tests/relevance.test.js) defines acceptable first results for twelve selected queries. At revision b65ee14, six returned an expected project first. The other six were I2C, computer vision, sklearn, p5js, healthcare and deep learning. All twelve now pass. This checks known examples only. A broader evaluation would require fresh queries and independent relevance judgments.

Run the tests with Node.js 20+ from this directory.

```sh
node --test ../tests/projects.test.js ../tests/relevance.test.js
```
