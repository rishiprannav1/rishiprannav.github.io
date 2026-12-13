// Sample the tube around a trefoil. The two perpendicular unit vectors orient
// each ring along the tangent so dragging rotates the entire surface in 3D.
(() => {
  const canvas = document.querySelector("#knot");
  const ctx = canvas.getContext("2d");
  const { sin, cos, PI, hypot } = Math;
  const points = [];
  const curve = (t) => [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.12 * sin(3 * t)];
  const ringCount = 490,
    samples = 86;
  for (let i = 0; i < ringCount; i++) {
    const t = (2 * PI * i) / ringCount;
    const [x, y, z] = curve(t);
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3.36 * cos(3 * t);
    const h = hypot(dx, dy),
      d = hypot(dx, dy, dz);
    for (let j = 0; j < samples; j++) {
      const a = (j * 2 * PI) / samples;
      const u = cos(a),
        v = sin(a);
      const r = 0.744 + 0.044 * cos(a * 5 + 3 * t);
      const nx = (-dy / h) * u - ((dx * dz) / (h * d)) * v,
        ny = (dx / h) * u - ((dy * dz) / (h * d)) * v,
        nz = (h / d) * v;
      points.push({ x: x + r * nx, y: y + r * ny, z: z + r * nz, nx, ny, nz });
    }
  }
  const ink = Array.from({ length: 256 }, (_, i) => {
    const v = i / 255;
    return (
      "rgb(" +
      [12 + 80 * v * v, 21 + 117 * v, 96 + 159 * Math.sqrt(v)].map(Math.round).join(",") +
      ")"
    );
  });
  let turn = 0.08,
    tilt = -0.28;
  const depthMap = new Float32Array(300 * 275);
  function draw() {
    const A = cos(turn),
      B = sin(turn),
      C = cos(tilt),
      D = sin(tilt);
    const buckets = Array.from({ length: 120 }, () => []);
    depthMap.fill(-10);
    for (const p of points) {
      const w = p.z * A - p.x * B;
      p.u = p.x * A + p.z * B;
      p.v = C * p.y - D * w;
      p.depth = D * p.y + C * w;
      const nz = D * p.ny + C * (p.nz * A - p.nx * B);
      if (nz < -0.08) continue;
      p.light = Math.min(
        255,
        Math.max(
          0,
          Math.round(72 + 82 * nz - 90 * p.ny - 70 * (p.nx * A + p.nz * B) + 12 * p.depth),
        ),
      );
      const s = 136 * (1 + 0.012 * p.depth);
      p.sx = 636 + (p.u * 0.888 - p.v * 0.46) * s;
      p.sy = 548 + (p.u * 0.46 + p.v * 0.888) * s;
      p.index = Math.floor(p.sy / 4) * 300 + Math.floor(p.sx / 4);
      for (let y = -2; y <= 2; y++)
        for (let x = -2; x <= 2; x++) {
          const k = p.index + y * 300 + x;
          if (depthMap[k] < p.depth) depthMap[k] = p.depth;
        }
      buckets[Math.floor((p.depth + 4) * 14)].push(p);
    }
    const scale = canvas.width / 1200;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, 1200, 1100);
    for (const bucket of buckets) {
      for (const p of bucket) {
        if (depthMap[p.index] - p.depth > 0.42) continue;
        const x = p.sx,
          y = p.sy;
        ctx.fillStyle = ink[p.light];
        ctx.beginPath();
        ctx.arc(x, y, 2.95 + 0.15 * p.depth, 0, 2 * PI);
        ctx.fill();
      }
    }
  }
  let last,
    pending = false;
  function rotate(x, y) {
    turn += x;
    tilt = Math.max(-1.45, Math.min(1.45, tilt + y));
    if (!pending)
      requestAnimationFrame(() => {
        draw();
        pending = false;
      });
    pending = true;
  }
  canvas.onpointerdown = (e) => {
    last = e;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!last || last.pointerId !== e.pointerId) return;
    rotate((e.clientX - last.clientX) * 0.009, (last.clientY - e.clientY) * 0.009);
    last = e;
  };
  canvas.onlostpointercapture = () => (last = null);
  canvas.onkeydown = (e) => {
    const direction = {
      ArrowLeft: [-0.18, 0],
      ArrowRight: [0.18, 0],
      ArrowUp: [0, 0.18],
      ArrowDown: [0, -0.18],
    }[e.key];
    if (direction) {
      e.preventDefault();
      rotate(...direction);
    }
  };
  document.querySelector("#rotate")?.addEventListener("click", () => rotate(0.58, 0));
  draw();
})();
