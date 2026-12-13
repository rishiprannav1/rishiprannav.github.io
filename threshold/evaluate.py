"""Generate aggregate test-fold results. No individual records are published."""
import sys
from pathlib import Path

import pandas as pd
from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

NUMERIC = ["policy_deductable", "policy_annual_premium", "incident_hour_of_the_day",
           "number_of_vehicles_involved", "witnesses", "total_claim_amount", "auto_year"]
CATEGORICAL = ["incident_type", "collision_type", "incident_severity",
               "property_damage", "police_report_available"]


def evaluate(path):
    data = pd.read_csv(path, na_values=["?"])
    y = data.fraud_reported.map({"N": 0, "Y": 1})
    if y.isna().any() or y.nunique() != 2:
        raise ValueError("Expected both Y and N fraud labels and no missing labels")
    transform = make_column_transformer(
        (make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), NUMERIC),
        (make_pipeline(SimpleImputer(strategy="most_frequent"),
                       OneHotEncoder(handle_unknown="ignore")), CATEGORICAL),
    )
    pipeline = make_pipeline(transform, LogisticRegression(max_iter=1000))
    folds = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    scores = cross_val_predict(pipeline, data[NUMERIC + CATEGORICAL], y,
                               method="predict_proba", cv=folds)[:, 1]
    rows = []
    for pct in range(101):
        flagged = scores >= pct / 100
        rows.append([int((flagged & (y == label)).sum()) for label in (1, 0)])
    assert rows[0] == [int(y.sum()), len(y) - int(y.sum())]
    assert all(a >= b and c >= d for (a, c), (b, d) in zip(rows, rows[1:]))
    return rows


if __name__ == "__main__":
    rows = evaluate(sys.argv[1])
    Path(__file__).with_name("counts.js").write_text(
        "// [true positives, false positives] at each integer threshold from 0 to 100%\n"
        f"const counts = {rows};\n", encoding="utf8")
