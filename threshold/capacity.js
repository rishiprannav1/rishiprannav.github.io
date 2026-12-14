// Rows are [true positives, false positives] indexed by integer cutoff.
function planReviews(rows, limit) {
  if (!Number.isSafeInteger(limit) || limit < 0) {
    throw new RangeError("Review capacity must be a nonnegative integer");
  }
  let best = null;
  rows.forEach(([caught, falseAlarms], cutoff) => {
    const reviews = caught + falseAlarms;
    if (reviews > limit) return;
    // For identical outcomes, keep the first (lowest) cutoff.
    if (!best || caught > best.caught || (caught === best.caught && reviews < best.reviews)) {
      best = { cutoff, caught, falseAlarms, reviews };
    }
  });
  return best;
}

if (typeof module !== "undefined") module.exports = { planReviews };
