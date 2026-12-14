# Threshold Lab

[Open the demo](https://rishiprannav1.github.io/rishiprannav.github.io/threshold/)

At a 50% cutoff, the model flagged 245 of 1,000 claims. Of those, 147 were labeled fraudulent and 98 were valid. It missed 100 fraud cases. Change the cutoff to see how the number of claims sent for review affects precision and recall.

## Review capacity

The [planner](capacity.js) scans all 101 integer cutoffs. Among those that fit the chosen review budget, it maximizes the number of labeled fraud cases found. It breaks ties by minimizing reviews and then taking the lowest equivalent cutoff.

At a limit of 300, the 19% cutoff would require 304 reviews. The 20% cutoff sends 290 claims to review, including 169 labeled fraud cases and 121 false alarms. It leaves 10 unused slots. This comparison uses known labels, so the limit holds only on this sample.

[Capacity tests](../tests/capacity.test.js) check all 1,001 budgets from zero through 1,000, tie handling, and invalid inputs.

## Reproduce the experiment

From this directory, use Python 3.12 and a virtual environment. The input is the [course project dataset](https://github.com/rishiprannav1/insurance_fraud_detection/tree/e24e697414efe455bf5ad1befbd8eca7b1636afe). Keep the CSV outside the published site.

```sh
python -m pip install numpy==2.3.5 pandas==2.2.3 scikit-learn==1.8.0
curl -fL https://raw.githubusercontent.com/rishiprannav1/insurance_fraud_detection/e24e697414efe455bf5ad1befbd8eca7b1636afe/insurance_claims.csv -o /tmp/insurance_claims.csv
python evaluate.py /tmp/insurance_claims.csv
node --test ../tests/projects.test.js ../tests/capacity.test.js
```

The script fits preprocessing and logistic regression separately inside each of five stratified training folds. Every held-out record contributes to the evaluation once. The 12 input features are listed in [evaluate.py](evaluate.py). This is a separate experiment from the original six-model comparison.

The browser reads [counts.js](counts.js). Each row contains true and false positives at one cutoff. No model, raw records or individual predictions are served. Precision is undefined if nothing is flagged.

The dataset may contain sampling bias. Exploring cutoffs on these folds cannot establish how a selected cutoff performs on future claims. This experiment is for teaching and should not guide insurance decisions.
