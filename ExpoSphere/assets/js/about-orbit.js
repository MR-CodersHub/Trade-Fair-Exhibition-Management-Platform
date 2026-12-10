(() => {
  const canvas = document.getElementById('aboutOrbitCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const nodes = Array.from({ length: 28 }, (_, i) => ({
    angle: (i / 28) * Math.PI * 2,
    speed: 0.0055 + (i % 4) * 0.002,
    rxFactor: 0.34 + (i % 3) * 0.08,
    ryFactor: 0.14 + (i % 3) * 0.045,
    tilt: i % 2 === 0 ? -0.38 : 0.28,
    size: 1.5 + (i % 3) * 0.7,
    coral: i % 3 === 0
  }));

  let time = 0;

  const render = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 640;
    const h = canvas.clientHeight || 560;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.54;
    const cy = h * 0.50;
    const base = Math.min(w, h);

    // Subtle glowing radial aura behind montage
    const aura = ctx.createRadialGradient(cx, cy, base * 0.08, cx, cy, base * 0.54);
    aura.addColorStop(0, 'rgba(37, 99, 235, 0.36)');
    aura.addColorStop(0.55, 'rgba(255, 94, 43, 0.14)');
    aura.addColorStop(1, 'rgba(4, 13, 30, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, base * 0.54, 0, Math.PI * 2);
    ctx.fill();

    // Flowing dashed orbital energy rings behind the neon montage
    const rings = [
      { tilt: -0.38, rx: base * 0.44, ry: base * 0.19, color: 'rgba(125, 211, 252, 0.38)', dash: [8, 8], speed: -24 },
      { tilt: 0.28, rx: base * 0.41, ry: base * 0.16, color: 'rgba(255, 130, 88, 0.34)', dash: [6, 9], speed: 20 },
      { tilt: -0.12, rx: base * 0.48, ry: base * 0.22, color: 'rgba(56, 189, 248, 0.20)', dash: [3, 7], speed: -14 }
    ];

    rings.forEach((r) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(r.tilt);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 1.4;
      ctx.setLineDash(r.dash);
      ctx.lineDashOffset = time * r.speed;
      ctx.beginPath();
      ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Moving signal nodes traveling around the orbits
    nodes.forEach((n) => {
      n.angle += n.speed;
      const rx = base * n.rxFactor;
      const ry = base * n.ryFactor;
      const lx = Math.cos(n.angle) * rx;
      const ly = Math.sin(n.angle) * ry;
      const x = cx + lx * Math.cos(n.tilt) - ly * Math.sin(n.tilt);
      const y = cy + lx * Math.sin(n.tilt) + ly * Math.cos(n.tilt);

      ctx.fillStyle = n.coral ? 'rgba(255, 130, 88, 0.85)' : 'rgba(125, 211, 252, 0.85)';
      ctx.beginPath();
      ctx.arc(x, y, n.size, 0, Math.PI * 2);
      ctx.fill();
    });

    time += 0.016;
    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
})();
