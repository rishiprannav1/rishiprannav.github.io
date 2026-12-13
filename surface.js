// Orthographic projection of a pair of Gaussian peaks, drawn back to front.
const ctx = document.querySelector("canvas").getContext("2d");
ctx.scale(2, 2);
function point(x, y) {
  const g = (u, v, s) => Math.exp(-((x - u) ** 2 + (y - v) ** 2) / s);
  const z = 217 * g(0.12, -0.2, 0.24) + 97 * g(-0.57, 0.45, 0.16) - 49 * g(0.42, 0.46, 0.13);
  return [300 + 144 * (x - y), 272 + 78 * (x + y) - z];
}
const n = 38;
for (let j = 0; j < n; j++) {
  const y = (2 * j) / n - 1;
  for (let i = 0; i < n; i++) {
    const x = (2 * i) / n - 1,
      step = 2 / n;
    ctx.beginPath();
    for (const [a, b] of [
      [x, y],
      [x + step, y],
      [x + step, y + step],
      [x, y + step],
    ]) {
      ctx.lineTo(...point(a, b));
    }
    ctx.closePath();
    ctx.fillStyle = "#f8f9f4";
    ctx.fill();
    ctx.strokeStyle = i % 5 === 0 || j % 5 === 0 ? "#096b5e" : "#489789";
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
}
const [px, py] = point(0.11, -0.24);
ctx.beginPath();
ctx.arc(px, py, 8, 0, Math.PI * 2);
ctx.fillStyle = "#e76220";
ctx.fill();
