(() => {
  const canvas = document.getElementById('heroGlobeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Coarse continent polygon rings [lat, lon] in degrees for authentic rolling Earth landmasses
  const CONTINENTS = [
    // North America
    [[70,-165],[69,-135],[60,-138],[54,-130],[48,-124],[38,-123],[31,-116],[22,-106],[16,-94],[9,-84],[10,-77],[19,-88],[21,-97],[26,-97],[29,-89],[25,-80],[31,-81],[36,-76],[41,-71],[45,-66],[47,-53],[58,-64],[63,-78],[68,-95],[71,-125]],
    // Greenland
    [[82,-35],[77,-18],[69,-24],[60,-44],[68,-53],[76,-68],[81,-52]],
    // South America
    [[11,-74],[10,-62],[4,-51],[-4,-35],[-13,-38],[-23,-42],[-34,-53],[-44,-65],[-55,-68],[-52,-74],[-41,-74],[-27,-71],[-16,-75],[-5,-81],[4,-77]],
    // Africa
    [[36,-6],[37,10],[32,20],[31,32],[21,37],[12,44],[11,51],[2,45],[-10,40],[-25,35],[-34,25],[-34,18],[-22,14],[-12,13],[-4,9],[4,9],[5,-4],[10,-15],[20,-17],[28,-13]],
    // Europe
    [[36,-9],[43,-9],[44,-2],[48,-5],[51,2],[55,8],[58,6],[63,5],[70,22],[69,30],[60,30],[54,20],[50,24],[46,30],[44,28],[41,29],[38,24],[41,16],[44,12],[43,4],[39,0],[36,-5]],
    // Asia
    [[70,32],[73,70],[76,105],[71,140],[66,172],[60,162],[52,141],[43,134],[39,128],[35,129],[38,121],[31,122],[22,114],[20,106],[11,109],[8,105],[13,100],[2,103],[8,98],[16,96],[22,90],[15,80],[8,77],[20,73],[25,67],[25,57],[30,48],[20,40],[13,44],[26,35],[34,36],[39,27],[42,41],[46,48],[55,60],[63,62]],
    // Australia
    [[-12,131],[-12,142],[-20,149],[-28,153],[-37,150],[-39,144],[-35,137],[-32,126],[-34,115],[-22,114],[-15,124]]
  ];

  // Key ExpoSphere international convention hubs [lat, lon, label]
  const HUBS = [
    [1.35, 103.8, 'SG'],
    [25.2, 55.3, 'DXB'],
    [51.5, -0.1, 'LDN'],
    [35.7, 139.7, 'TYO'],
    [50.1, 8.7, 'FRA'],
    [52.4, 4.9, 'AMS'],
    [40.7, -74.0, 'NYC'],
    [31.2, 121.5, 'SHA'],
    [-23.5, -46.6, 'SAO']
  ];

  const ARCS = [
    [0, 1], [1, 2], [0, 3], [2, 6], [1, 4], [4, 5], [3, 7], [0, 7], [2, 8]
  ];

  const LAND_DOTS = [];
  const pointInPoly = (lat, lon, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const yi = poly[i][0], xi = poly[i][1];
      const yj = poly[j][0], xj = poly[j][1];
      const intersect = (yi > lat) !== (yj > lat) &&
        lon < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-6) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  };

  // Pre-sample Fibonacci / grid points falling on landmasses for crisp glowing dot-matrix continents
  const stepLat = 3.2;
  for (let lat = -60; lat <= 80; lat += stepLat) {
    const cosLat = Math.max(0.22, Math.cos((lat * Math.PI) / 180));
    const stepLon = stepLat / cosLat;
    for (let lon = -180; lon < 180; lon += stepLon) {
      for (let p = 0; p < CONTINENTS.length; p++) {
        if (pointInPoly(lat, lon, CONTINENTS[p])) {
          LAND_DOTS.push({ lat: (lat * Math.PI) / 180, lon: (lon * Math.PI) / 180 });
          break;
        }
      }
    }
  }

  // Orbiting cosmic particles
  const ORBIT_STARS = Array.from({ length: 42 }, (_, i) => ({
    angle: (i / 42) * Math.PI * 2,
    speed: 0.002 + (i % 5) * 0.0005,
    radiusMul: 1.08 + (i % 4) * 0.06,
    tilt: (i % 3 === 0 ? 0.36 : i % 3 === 1 ? -0.28 : 0.14),
    size: 1.1 + (i % 3) * 0.65,
    warm: i % 5 === 0
  }));

  let yaw = 0.65;
  let speedBoost = 1;
  const tiltX = 0.24; // Earth axial tilt

  const project = (lat, lon, rotYaw, R, cx, cy) => {
    const lambda = lon + rotYaw;
    const clat = Math.cos(lat);
    const x0 = clat * Math.sin(lambda);
    const y0 = Math.sin(lat);
    const z0 = clat * Math.cos(lambda);

    // Rotate around X by axial tilt
    const ct = Math.cos(tiltX);
    const st = Math.sin(tiltX);
    const y1 = y0 * ct - z0 * st;
    const z1 = y0 * st + z0 * ct;

    return {
      x: cx + x0 * R,
      y: cy - y1 * R,
      z: z1
    };
  };

  canvas.addEventListener('mouseenter', () => { speedBoost = 2.0; });
  canvas.addEventListener('mouseleave', () => { speedBoost = 1.0; });

  let time = 0;

  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth || 560;
    const cssH = canvas.clientHeight || 560;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const cx = cssW * 0.5;
    const cy = cssH * 0.52;
    const R = Math.min(cssW, cssH) * 0.365;

    // 1. Outer atmospheric bloom halo
    const outerGlow = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.38);
    outerGlow.addColorStop(0, 'rgba(37, 99, 235, 0.38)');
    outerGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
    outerGlow.addColorStop(1, 'rgba(6, 19, 38, 0)');
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.38, 0, Math.PI * 2);
    ctx.fill();

    // 2. Sphere base body with 3D spherical lighting gradient
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    const sphereGrad = ctx.createRadialGradient(
      cx - R * 0.28, cy - R * 0.32, R * 0.1,
      cx + R * 0.1, cy + R * 0.1, R * 1.08
    );
    sphereGrad.addColorStop(0, '#38BDF8');
    sphereGrad.addColorStop(0.32, '#1D4ED8');
    sphereGrad.addColorStop(0.72, '#0B2452');
    sphereGrad.addColorStop(1, '#040F24');
    ctx.fillStyle = sphereGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // 3. Rolling Graticule (Meridians & Parallels)
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';

    // Parallels
    for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
      const lat = (latDeg * Math.PI) / 180;
      ctx.beginPath();
      let started = false;
      for (let lonDeg = -180; lonDeg <= 180; lonDeg += 6) {
        const pt = project(lat, (lonDeg * Math.PI) / 180, yaw, R, cx, cy);
        if (pt.z > 0) {
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // Meridians
    for (let lonDeg = 0; lonDeg < 360; lonDeg += 30) {
      const lon = (lonDeg * Math.PI) / 180;
      ctx.beginPath();
      let started = false;
      for (let latDeg = -85; latDeg <= 85; latDeg += 6) {
        const pt = project((latDeg * Math.PI) / 180, lon, yaw, R, cx, cy);
        if (pt.z > 0) {
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // 4. Rolling Continents (Back-side faint hologram + Front-side bright illuminated terrain)
    for (let i = 0; i < LAND_DOTS.length; i++) {
      const d = LAND_DOTS[i];
      const pt = project(d.lat, d.lon, yaw, R, cx, cy);
      if (pt.z > -0.15) {
        const front = pt.z > 0;
        const alpha = front ? Math.min(0.92, 0.25 + pt.z * 0.72) : 0.08;
        const rad = front ? 1.45 + pt.z * 0.9 : 1.0;
        ctx.fillStyle = front
          ? `rgba(147, 215, 255, ${alpha.toFixed(2)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Specular Fresnel Rim inside Sphere
    const rimGrad = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
    rimGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    rimGrad.addColorStop(0.85, 'rgba(96, 165, 250, 0.24)');
    rimGrad.addColorStop(1, 'rgba(186, 230, 253, 0.75)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // 6. Geodesic Trade Network Arcs & Glowing Hub Beacons
    const projHubs = HUBS.map(([la, lo]) => project((la * Math.PI) / 180, (lo * Math.PI) / 180, yaw, R, cx, cy));

    ARCS.forEach(([aIdx, bIdx], idx) => {
      const a = projHubs[aIdx];
      const b = projHubs[bIdx];
      if (a.z < -0.1 && b.z < -0.1) return;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = mx - cx;
      const dy = my - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const lift = R * 0.28;
      const cpx = mx + (dx / dist) * lift;
      const cpy = my + (dy / dist) * lift;

      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(125, 211, 252, 0.42)' : 'rgba(255, 130, 88, 0.38)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
      ctx.stroke();

      // Animated traveling signal packet along arc
      const t = (time * 0.55 + idx * 0.23) % 1;
      const inv = 1 - t;
      const px = inv * inv * a.x + 2 * inv * t * cpx + t * t * b.x;
      const py = inv * inv * a.y + 2 * inv * t * cpy + t * t * b.y;
      ctx.fillStyle = idx % 2 === 0 ? '#BAE6FD' : '#FF8258';
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    projHubs.forEach((h, i) => {
      if (h.z <= 0) return;
      const pulse = 3.5 + Math.sin(time * 3 + i) * 1.4;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 94, 43, 0.30)' : 'rgba(125, 211, 252, 0.32)';
      ctx.beginPath();
      ctx.arc(h.x, h.y, pulse * 1.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = i % 2 === 0 ? '#FF8258' : '#E0F2FE';
      ctx.beginPath();
      ctx.arc(h.x, h.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // 7. Outer Tilted Orbital Satellite Rings
    [
      { tilt: -0.34, rx: R * 1.32, ry: R * 0.34, col: 'rgba(125, 211, 252, 0.34)' },
      { tilt: 0.24, rx: R * 1.24, ry: R * 0.28, col: 'rgba(255, 130, 88, 0.28)' }
    ].forEach((ring) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.tilt);
      ctx.strokeStyle = ring.col;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([5, 6]);
      ctx.lineDashOffset = -time * 18;
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    ORBIT_STARS.forEach((st) => {
      st.angle += st.speed * speedBoost;
      const rx = R * st.radiusMul;
      const ry = rx * 0.35;
      const lx = Math.cos(st.angle) * rx;
      const ly = Math.sin(st.angle) * ry;
      const sx = cx + lx * Math.cos(st.tilt) - ly * Math.sin(st.tilt);
      const sy = cy + lx * Math.sin(st.tilt) + ly * Math.cos(st.tilt);
      ctx.fillStyle = st.warm ? 'rgba(255, 130, 88, 0.78)' : 'rgba(186, 230, 253, 0.72)';
      ctx.beginPath();
      ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
      ctx.fill();
    });

    yaw += 0.0042 * speedBoost;
    time += 0.016;
    requestAnimationFrame(draw);
  };

  requestAnimationFrame(draw);
})();
