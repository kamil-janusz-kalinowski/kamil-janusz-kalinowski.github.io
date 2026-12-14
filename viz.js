/* Nieinteraktywne animacje projektów. Każda to funkcja czasu t ∈ [0, 1) na płótnie 640×360.
   Animacje na rycinach z prac są w filmy.js; tutejsze to schematy, nie dane pomiarowe (zastępują też brakujące pliki). Teksty: window.LANG.viz. Użycie: VIZ.mount(canvas, id). */
window.VIZ = (function () {
  const W = 640, H = 360, TAU = Math.PI * 2;
  const C = { bg: "#10162a", panel: "#18213d", text: "#e8ecf8", muted: "#93a0c4", line: "#34406a",
    green: "#3ee08f", amber: "#ffb020", cyan: "#4fd2ee", red: "#ff6b7a" };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ease = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, k) => a + (b - a) * k;
  const hash = (i, j = 0) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const T = () => window.LANG.viz;

  const buffers = new Map();
  function buffer(key, w, h) {
    let b = buffers.get(key);
    if (!b) {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d");
      b = { c, x, img: x.createImageData(w, h) };
      buffers.set(key, b);
    }
    return b;
  }
  /* obraz liczony piksel po pikselu: fn(i, j) zwraca [r, g, b] albo [r, g, b, a] */
  function field(ctx, key, x, y, w, h, res, fn) {
    const rw = Math.round(w * res), rh = Math.round(h * res), b = buffer(key, rw, rh), d = b.img.data;
    for (let j = 0, p = 0; j < rh; j++) for (let i = 0; i < rw; i++, p += 4) {
      const v = fn(i / res, j / res);
      d[p] = v[0]; d[p + 1] = v[1]; d[p + 2] = v[2]; d[p + 3] = v.length > 3 ? v[3] : 255;
    }
    b.x.putImageData(b.img, 0, 0);
    ctx.drawImage(b.c, x, y, w, h);
  }
  let quiet = false; /* kafelki: bez napisów na płótnie */
  function label(ctx, s, x, y, o = {}) {
    if (quiet) return;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = o.color || C.muted;
    ctx.font = `${o.weight || 500} ${o.size || 15}px "Source Sans 3", system-ui, sans-serif`;
    ctx.textAlign = o.align || "left";
    /* dłuższe tłumaczenie dostaje mniejsze pismo, zamiast wychodzić poza płótno albo na sąsiedni napis */
    const room = o.align === "center" ? Math.min(2 * Math.min(x, W - x) - 8, x === W / 2 ? W - 20 : 296)
      : o.align === "right" ? x - 8 : W - x - 8;
    const wide = ctx.measureText(s).width;
    if (room > 0 && wide > room) ctx.font = `${o.weight || 500} ${((o.size || 15) * room) / wide}px "Source Sans 3", system-ui, sans-serif`;
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function line(ctx, pts, color, width = 2, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, color) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = color; ctx.fill(); }
  function cross(ctx, x, y, r, color, w = 2) { line(ctx, [[x - r, y], [x + r, y]], color, w); line(ctx, [[x, y - r], [x, y + r]], color, w); }
  const gray = (v, tint = [214, 224, 255]) => [mix(14, tint[0], v), mix(18, tint[1], v), mix(36, tint[2], v)];

  /* filmy.js: animacje na prawdziwych obrazach. Gdy brakuje pliku, rysowany jest schemat z tego pliku.
     Folder do-zgody/ jest poza repozytorium, dopóki nie ma potwierdzonego prawa do publikacji. */
  const films = {};
  const HOLO = "assets/prace/hologram-qci.webp";
  const EXTRA = { microshift: [HOLO] };         /* prawdziwe obrazy używane wewnątrz schematu */
  const images = new Map();
  function picture(src) {
    let im = images.get(src);
    if (!im) { im = new Image(); im.src = window.VIZ.base + src; images.set(src, im); }
    return im;
  }
  const loaded = (im) => im.complete && im.naturalWidth > 0;
  const ready = (id) => !!films[id] && films[id].images.map(picture).every(loaded);
  function film(id, f) { films[id] = f; }

  /* 1. Mikroprzesuwy: zgrubnie do piksela, potem poniżej piksela */
  function microshift(ctx, t) {
    const half = t < 0.5, u = (t * 2) % 1;
    const A = [1.15, 3.2], B = [3.35, 1.7], from = half ? A : B, to = half ? B : A;
    const m = ease(seg(u, 0.05, 0.3));
    const pos = [mix(from[0], to[0], m), mix(from[1], to[1], m)];
    const dx = (pos[0] - 2.25) * 14, dy = (pos[1] - 2.45) * 14;
    const holo = picture(HOLO);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 360, 360); ctx.clip();
    if (loaded(holo)) {
      ctx.drawImage(holo, -22 + dx, -22 + dy, 404, 404);
      if (!quiet) { ctx.fillStyle = "rgba(9,13,30,.78)"; ctx.fillRect(0, 328, 360, 32); }
      label(ctx, T().microHoloReal, 180, 349, { align: "center", size: 15, color: C.text });
    } else {
      field(ctx, "ms", 0, 0, 360, 360, 0.7, (i, j) => {
        const r2 = (i - 180 - dx) ** 2 + (j - 180 - dy) ** 2;
        return gray(0.5 + 0.5 * Math.exp(-r2 / 22000) * Math.sin(r2 * 0.011));
      });
      label(ctx, T().microHolo, 180, 349, { align: "center" });
    }
    ctx.restore();
    const g = 48, ox = 380, oy = 36, px = (p) => [ox + p[0] * g, oy + p[1] * g];
    for (let k = 0; k <= 5; k++) { line(ctx, [[ox + k * g, oy], [ox + k * g, oy + 240]], C.line, 1); line(ctx, [[ox, oy + k * g], [ox + 240, oy + k * g]], C.line, 1); }
    const c = ease(seg(u, 0.38, 0.46)), f = ease(seg(u, 0.58, 0.82));
    const coarse = [Math.floor(to[0]) + 0.5, Math.floor(to[1]) + 0.5];
    if (c > 0) {
      const q = px([Math.floor(to[0]), Math.floor(to[1])]);
      ctx.save(); ctx.globalAlpha = 0.28 * c; ctx.fillStyle = C.amber; ctx.fillRect(q[0], q[1], g, g); ctx.restore();
    }
    const tp = px(pos);
    ctx.beginPath(); ctx.arc(tp[0], tp[1], 10, 0, TAU); ctx.strokeStyle = C.text; ctx.lineWidth = 2; ctx.stroke();
    /* krzyżyk nie znika: zostaje na starym miejscu, doskakuje do piksela i dosuwa się do cząstki */
    const at = c > 0 ? [mix(mix(from[0], coarse[0], c), to[0], f), mix(mix(from[1], coarse[1], c), to[1], f)] : from;
    const e = px(at);
    if (f > 0) line(ctx, [px(coarse), e], C.green, 2, [3, 3]);
    cross(ctx, e[0], e[1], 9, c > 0 && f === 0 ? C.amber : C.green, 3);
    const msg = u < 0.38 ? [T().microMove, C.text] : u < 0.58 ? [T().microCoarse, C.amber] : [T().microFine, C.green];
    label(ctx, msg[0], 500, 316, { align: "center", color: msg[1], weight: 600, size: 17 });
    label(ctx, T().microGrid, 500, 345, { align: "center" });
  }

  /* 2. ClearAIM: tkanka się oczyszcza, segmentacja śledzi kontur, rosną krzywe */
  function clearaim(ctx, t) {
    const k = ease(seg(t, 0.06, 0.86));
    const cx = 190, cy = 178;
    ctx.save(); ctx.beginPath(); ctx.rect(20, 20, 340, 320); ctx.clip();
    ctx.fillStyle = "#cfd6e6"; ctx.fillRect(20, 20, 340, 320);
    for (let x = 20; x < 360; x += 22) line(ctx, [[x, 20], [x, 340]], "#8d98b5", 2);
    for (let y = 20; y < 340; y += 22) line(ctx, [[20, y], [360, y]], "#8d98b5", 2);
    const R = (a, s) => s * 112 * (1 + 0.13 * Math.sin(3 * a + 1) + 0.06 * Math.sin(5 * a) + 0.03 * Math.sin(9 * a + 2));
    const s = 1 + 0.17 * k, pts = [];
    for (let n = 0; n <= 120; n++) { const a = (n / 120) * TAU; pts.push([cx + R(a, s) * Math.cos(a), cy + R(a, s) * 0.86 * Math.sin(a)]); }
    ctx.beginPath(); pts.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    ctx.fillStyle = `rgba(176,122,98,${mix(0.97, 0.2, k)})`; ctx.fill(); ctx.clip();
    for (let n = 0; n < 260; n++) {
      const a = hash(n) * TAU, r = Math.sqrt(hash(n, 2)) * R(a, s);
      dot(ctx, cx + r * Math.cos(a), cy + r * 0.86 * Math.sin(a), 2 + 4 * hash(n, 3), `rgba(96,52,48,${mix(0.65, 0.07, k)})`);
    }
    ctx.restore();
    const drawn = Math.max(2, Math.round(121 * ease(seg(t, 0, 0.14))));
    line(ctx, pts.slice(0, drawn), "#00a35c", 4);
    label(ctx, T().clearSeg, 32, 44, { color: "#06693d", weight: 700 });
    const plot = (y, title, color, fn) => {
      label(ctx, title, 390, y - 10, { color, weight: 600 });
      ctx.fillStyle = C.panel; ctx.fillRect(390, y, 230, 110);
      const q = [];
      for (let n = 0; n <= 60; n++) { const v = (n / 60) * k; q.push([396 + v * 218, y + 100 - fn(v) * 88]); }
      line(ctx, q, color, 3); const e = q[q.length - 1]; dot(ctx, e[0], e[1], 5, color);
    };
    plot(52, T().clearTrans, C.cyan, (v) => 0.05 + 0.9 * (1 - Math.exp(-3.2 * v)) / (1 - Math.exp(-3.2)));
    plot(206, T().clearArea, C.green, (v) => 0.2 + 0.65 * v * v * (3 - 2 * v));
    label(ctx, T().time, 620, 345, { align: "right" });
  }

  /* 3. Czujnik z wirami: przesunięcia środków wirów odtwarzają czoło fali */
  function vortex(ctx, t) {
    const a = Math.sin(TAU * t), b = Math.sin(TAU * t + 2.1), c = Math.sin(TAU * 2 * t + 0.6);
    const wave = (x, y) => 0.5 * a * (x * x + y * y) + 0.45 * b * (x * x - y * y) + 0.18 * c * x;
    const grad = (x, y) => [a * x + 0.9 * b * x + 0.18 * c, a * y - 0.9 * b * y];
    const cells = [];
    for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) {
      const g = grad(q - 1, r - 1);
      cells.push({ ref: [50 + q * 100, 50 + r * 100], at: [50 + q * 100 + g[0] * 15, 50 + r * 100 + g[1] * 15] });
    }
    const frame = Math.floor(t * 60);
    field(ctx, "vx", 20, 20, 300, 300, 0.6, (i, j) => {
      const cell = cells[Math.min(2, Math.floor(j / 100)) * 3 + Math.min(2, Math.floor(i / 100))];
      const r2 = (i - cell.at[0]) ** 2 + (j - cell.at[1]) ** 2, s = r2 / 330;
      return gray(clamp(2.6 * s * Math.exp(-s) + 0.2 * (hash(i + frame, j) - 0.3)), [226, 190, 255]);
    });
    for (let k = 1; k < 3; k++) { line(ctx, [[20 + k * 100, 20], [20 + k * 100, 320]], C.line, 1); line(ctx, [[20, 20 + k * 100], [320, 20 + k * 100]], C.line, 1); }
    cells.forEach((p) => {
      dot(ctx, 20 + p.ref[0], 20 + p.ref[1], 2.5, C.muted);
      line(ctx, [[20 + p.ref[0], 20 + p.ref[1]], [20 + p.at[0], 20 + p.at[1]]], C.amber, 2.5);
      cross(ctx, 20 + p.at[0], 20 + p.at[1], 7, C.green, 2);
    });
    label(ctx, T().vortexSpots, 170, 345, { align: "center" });
    field(ctx, "vw", 380, 50, 240, 240, 0.4, (i, j) => {
      const x = (i - 120) / 80, y = (j - 120) / 80;
      if (x * x + y * y > 2.25) return [0, 0, 0, 0];
      const w = clamp(wave(x, y) / 1.5, -1, 1), band = Math.abs(((wave(x, y) * 5) % 1 + 1) % 1 - 0.5) < 0.07 ? 0.7 : 1;
      const col = w > 0 ? [mix(228, 235, w), mix(232, 90, w), mix(244, 100, w)] : [mix(228, 50, -w), mix(232, 130, -w), mix(244, 235, -w)];
      return col.map((v) => v * band);
    });
    label(ctx, T().vortexWave, 500, 345, { align: "center" });
    label(ctx, "→", 350, 177, { align: "center", size: 26, color: C.text });
  }

  /* 4. Preformy: wiązka przechodzi przez obracaną preformę z dwoma płaszczami; narasta kształt warstw i profil n(r) */
  function preforms(ctx, t) {
    const th = t * Math.PI, ox = 200, oy = 150, R = 80;
    const radius = (a, p, q) => 1 / Math.sqrt(Math.cos(a) ** 2 / (p * p) + Math.sin(a) ** 2 / (q * q));
    const core = (a) => radius(a, 32, 17), clad = (a) => radius(a, 58, 44);
    const k = core(th) / 23;
    ctx.fillStyle = "#1b3358"; ctx.fillRect(100, 36, 200, 228);
    label(ctx, T().preLiquid, 200, 288, { align: "center" });
    ctx.fillStyle = "#3a4570"; ctx.fillRect(12, 102, 40, 96);
    label(ctx, T().preLaser, 32, 222, { align: "center" });
    dot(ctx, ox, oy, R, "rgba(190,225,255,.18)");
    [[58, 44, "rgba(120,200,255,.25)", C.cyan], [32, 17, "rgba(255,210,120,.5)", C.amber]].forEach(([p, q, fill, edge]) => {
      ctx.beginPath(); ctx.ellipse(ox, oy, p, q, th, 0, TAU); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.stroke();
    });
    const out = (dy) => dy * (1 - 0.62 * k * Math.exp(-(dy * dy) / 1500));
    for (let n = -4; n <= 4; n++) {
      const dy = n * 11, half = Math.sqrt(R * R - dy * dy), y2 = oy + dy + (out(dy) - dy) * 0.45;
      line(ctx, [[52, oy + dy], [ox - half, oy + dy], [ox + half, y2], [350, oy + out(dy) * 1.12]], "rgba(255,95,95,.85)", 1.6);
    }
    field(ctx, "pr", 350, 60, 32, 180, 0.5, (i, j) => {
      let v = 0.04;
      for (let n = -14; n <= 14; n++) { const y = 90 + out(n * 4) * 1.12; v += 0.34 * Math.exp(-((j - y) ** 2) / 5); }
      return [mix(16, 255, clamp(v)), mix(12, 80, clamp(v)), mix(28, 80, clamp(v))];
    });
    label(ctx, T().preCamera, 366, 262, { align: "center" });
    /* kształt warstw: promień w każdym zmierzonym kierunku */
    const px = 520, py = 90;
    [24, 46, 68].forEach((r) => { ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); });
    [[clad, 1.15, C.cyan], [core, 1.3, C.amber]].forEach(([f, s, color]) => {
      [1, -1].forEach((side) => {
        const pts = [];
        for (let n = 0; n <= 90; n++) { const a = (n / 90) * th, r = f(a) * s * side; pts.push([px + r * Math.cos(a), py + r * Math.sin(a)]); }
        line(ctx, pts, color, 3);
      });
      const r = f(th) * s; dot(ctx, px + r * Math.cos(th), py + r * Math.sin(th), 4, color);
    });
    label(ctx, T().preShape, px, 178, { align: "center", color: C.text, weight: 600 });
    /* schodkowy profil współczynnika załamania w aktualnym kierunku */
    const levels = [[92, 258], [clad(th) * 1.25, 236], [core(th) * 1.5, 208]];
    const left = [[420, 274]];
    let y = 274;
    levels.forEach(([w, top]) => { left.push([px - w, y], [px - w, top]); y = top; });
    const right = left.slice().reverse().map(([x, v]) => [2 * px - x, v]);
    line(ctx, [[420, 286], [620, 286]], C.line, 1);
    line(ctx, left.concat(right), C.green, 2.5);
    label(ctx, "n", 424, 214, { size: 15, color: C.green, weight: 700 });
    label(ctx, T().preIndex, px, 314, { align: "center", color: C.green, weight: 600 });
    label(ctx, T().preCaption, 320, 346, { align: "center", color: C.text });
  }

  /* 5. FPM-Align: punkty charakterystyczne i nałożenie dwóch obrazów */
  const CELLS = [[62, 58], [150, 42], [222, 82], [96, 118], [178, 132], [48, 176], [130, 196], [226, 168], [78, 238], [176, 228], [232, 232], [200, 30]];
  let fpmCache = null;
  function fpmImages() {
    if (fpmCache) return fpmCache;
    const make = (fluor) => {
      const c = document.createElement("canvas"); c.width = c.height = 280;
      const x = c.getContext("2d");
      field(x, fluor ? "fl" : "ph", 0, 0, 280, 280, 1, (i, j) => {
        let v = 0;
        CELLS.forEach((p, n) => {
          const r = 17 + 9 * hash(n), dx = i - p[0], dy = j - p[1], d = Math.hypot(dx, dy);
          if (fluor) v += Math.exp(-(d * d) / (r * r * 0.35));
          else if (d < r * 1.5) v += 0.3 * Math.exp(-((d - r) ** 2) / 14) * (dx + dy < 0 ? 1.5 : -0.9) + (d < r ? 0.12 : 0) + (d < r * 0.4 ? 0.2 : 0);
        });
        const noise = hash(i, j) - 0.5;
        if (fluor) { const q = clamp(v + 0.06 * noise); return [q * 40, q * 255, q * 150]; }
        const q = clamp(0.45 + v + 0.1 * noise) * 220; return [q, q, q + 8];
      });
      return c;
    };
    fpmCache = [make(false), make(true)];
    return fpmCache;
  }
  function fpm(ctx, t) {
    const [phase, fluor] = fpmImages();
    const m = ease(seg(t, 0.48, 0.7)) * (1 - ease(seg(t, 0.93, 1)));
    const left = [mix(30, 180, m), 36], right = { x: mix(470, 320, m), y: 176, a: mix(0.32, 0, m), s: mix(0.9, 1, m) };
    ctx.drawImage(phase, left[0], left[1]);
    ctx.save(); ctx.translate(right.x, right.y); ctx.rotate(right.a); ctx.scale(right.s, right.s);
    ctx.globalCompositeOperation = m > 0.5 ? "screen" : "source-over"; ctx.drawImage(fluor, -140, -140); ctx.restore();
    const fade = 1 - seg(t, 0.46, 0.56);
    [0, 2, 4, 5, 9, 7].forEach((n, k) => {
      const p = clamp((t - 0.12 - k * 0.045) / 0.07);
      if (p <= 0 || fade <= 0) return;
      const a = [left[0] + CELLS[n][0], left[1] + CELLS[n][1]];
      const dx = (CELLS[n][0] - 140) * right.s, dy = (CELLS[n][1] - 140) * right.s;
      const b = [right.x + dx * Math.cos(right.a) - dy * Math.sin(right.a), right.y + dx * Math.sin(right.a) + dy * Math.cos(right.a)];
      ctx.save(); ctx.globalAlpha = fade;
      line(ctx, [a, [mix(a[0], b[0], p), mix(a[1], b[1], p)]], C.amber, 1.6); dot(ctx, a[0], a[1], 4, C.amber); if (p >= 1) dot(ctx, b[0], b[1], 4, C.amber);
      ctx.restore();
    });
    label(ctx, T().fpmPhase, 170, 342, { align: "center", alpha: 1 - seg(m, 0, 0.25) });
    label(ctx, T().fpmFluor, 470, 342, { align: "center", alpha: 1 - seg(m, 0, 0.25) });
    label(ctx, T().fpmBoth, 320, 342, { align: "center", color: C.green, weight: 600, alpha: seg(m, 0.75, 1) });
  }

  /* 6. HoLLoApp: z hologramu bez soczewek do ostrego obrazu */
  function holloapp(ctx, t) {
    const d = 1 - ease(seg(t, 0.12, 0.6)) + ease(seg(t, 0.86, 1));
    const obj = [[84, 92, 17], [196, 70, 11], [228, 190, 21], [112, 212, 13], [160, 148, 8]];
    field(ctx, "ho", 20, 20, 300, 300, 0.7, (i, j) => {
      let v = 0.66;
      for (const [x, y, r] of obj) {
        const dist = Math.hypot(i - x, j - y), r2 = dist * dist;
        v += d * 0.3 * Math.exp(-r2 / (900 + 5200 * d)) * Math.cos(r2 * 0.03 / (d + 0.35));
        v -= (1 - d) * (0.5 * clamp((r - dist) / 2.5 + 0.5) - 0.2 * Math.exp(-((dist - r * 0.35) ** 2) / 6));
      }
      return gray(clamp(v + 0.03 * (hash(i, j) - 0.5)));
    });
    const x0 = 380, x1 = 600, zx = mix(x1 - 20, x0 + 24, 1 - d);
    line(ctx, [[x1, 90], [x1, 250]], C.cyan, 5); label(ctx, T().holloSensor, x1, 275, { align: "center", color: C.cyan });
    [[0, 0], [1, 1]].forEach(([n]) => line(ctx, [[x0, 125 + n * 90], [x1, 100 + n * 140]], C.line, 1));
    [125, 170, 215].forEach((y, n) => dot(ctx, x0 + 24, y, 7 - n, C.muted));
    label(ctx, T().holloSample, x0 + 24, 275, { align: "center" });
    line(ctx, [[zx, 70], [zx, 260]], C.amber, 3, [6, 5]);
    label(ctx, T().holloPlane, zx, 55, { align: "center", color: C.amber, weight: 600 });
    label(ctx, d > 0.5 ? T().holloRaw : T().holloDone, 170, 345, { align: "center", color: d > 0.5 ? C.muted : C.green, weight: 600 });
  }

  /* 7. Rogówka: środek oka, rozwinięcie do prostokąta, śledzenie prążka */
  function irisColor(r, a) {
    if (r < 38) return [6, 6, 10];
    const phase = (r + 13 * Math.cos(4 * a)) * 0.17, cross = 0.28 + 0.72 * Math.min(1, Math.abs(Math.sin(2 * a)) * 1.8);
    const fib = 0.82 + 0.18 * Math.sin(a * 47 + Math.sin(r * 0.2) * 2);
    return [0, 2.09, 4.19].map((o) => (60 + 150 * (0.5 + 0.5 * Math.cos(phase + o))) * cross * fib);
  }
  function cornea(ctx, t) {
    const cx = 165, cy = 170, R = 130;
    field(ctx, "ir", cx - R, cy - R, 2 * R, 2 * R, 0.8, (i, j) => {
      const x = i - R, y = j - R, r = Math.hypot(x, y);
      if (r > R) return [0, 0, 0, 0];
      return irisColor(r, Math.atan2(y, x));
    });
    const c = seg(t, 0.04, 0.14), sweep = ease(seg(t, 0.2, 0.6)), track = ease(seg(t, 0.66, 0.9));
    if (c > 0) { ctx.save(); ctx.globalAlpha = c; cross(ctx, cx, cy, 14, "#fff", 2); ctx.restore(); }
    if (sweep > 0 && sweep < 1) { const a = sweep * TAU; line(ctx, [[cx, cy], [cx + R * Math.cos(a), cy + R * Math.sin(a)]], "#fff", 3); }
    const X = 340, Y = 80, w = 280, h = 180;
    ctx.fillStyle = C.panel; ctx.fillRect(X, Y, w, h);
    if (sweep > 0) {
      field(ctx, "un", X, Y, w, h, 0.6, (i, j) => irisColor(R - (j / h) * (R - 40), (i / w) * TAU));
      ctx.fillStyle = C.panel; ctx.fillRect(X + w * sweep, Y, w * (1 - sweep), h);
    }
    if (track > 0) {
      const pts = [];
      for (let n = 0; n <= 100 * track; n++) { const a = (n / 100) * TAU, r = 88 - 13 * Math.cos(4 * a); pts.push([X + (n / 100) * w, Y + ((R - r) / (R - 40)) * h]); }
      line(ctx, pts, "#000", 6); line(ctx, pts, "#fff", 2.5);
      const e = pts[pts.length - 1]; dot(ctx, e[0], e[1], 5, "#fff");
    }
    const step = t < 0.2 ? T().corneaCenter : t < 0.66 ? T().corneaUnwrap : T().corneaTrack;
    label(ctx, step, 480, 295, { align: "center", color: C.text, weight: 600, size: 17 });
    label(ctx, T().corneaEye, 165, 342, { align: "center" });
  }

  /* 8. USG aorty: śledzenie ścian naczynia w czasie */
  function aorta(ctx, t) {
    const beat = (u) => { const p = ((u % 1) + 1) % 1; return Math.exp(-((p - 0.22) ** 2) / 0.012) + 0.35 * Math.exp(-((p - 0.55) ** 2) / 0.02); };
    const half = (u) => 46 + 17 * beat(u * 3);
    const top = (x, u) => 108 + 9 * Math.sin(x * 0.011) - half(u - x * 0.00012);
    const bottom = (x, u) => 108 + 9 * Math.sin(x * 0.011 + 0.4) + half(u - x * 0.00012);
    const frame = Math.floor(t * 45);
    field(ctx, "us", 20, 16, 600, 200, 0.5, (i, j) => {
      const a = top(i, t), b = bottom(i, t);
      const wall = Math.exp(-((j - a) ** 2) / 22) + Math.exp(-((j - b) ** 2) / 22);
      const inside = j > a && j < b, speckle = hash(i * 3 + (frame % 5), j * 2);
      const v = clamp((inside ? 0.05 : 0.22) + speckle * speckle * (inside ? 0.12 : 0.42) + 0.65 * wall);
      return [v * 225, v * 232, v * 245];
    });
    const A = [], B = [];
    for (let x = 0; x <= 600; x += 12) { A.push([20 + x, 16 + top(x, t)]); B.push([20 + x, 16 + bottom(x, t)]); }
    line(ctx, A, C.green, 2.5); line(ctx, B, C.amber, 2.5);
    [130, 300, 470].forEach((x) => {
      const X = 20 + x, y1 = 16 + top(x, t) + 3, y2 = 16 + bottom(x, t) - 3;
      line(ctx, [[X, y1], [X, y2]], "#fff", 1.5);
      line(ctx, [[X - 5, y1 + 7], [X, y1], [X + 5, y1 + 7]], "#fff", 1.5);
      line(ctx, [[X - 5, y2 - 7], [X, y2], [X + 5, y2 - 7]], "#fff", 1.5);
    });
    label(ctx, T().aortaThickness, 332, 16 + (top(300, t) + bottom(300, t)) / 2 + 5, { color: "#fff", weight: 600 });
    ctx.fillStyle = C.panel; ctx.fillRect(20, 246, 600, 78);
    const q = [];
    for (let n = 0; n <= 150; n++) { const u = (n / 150) * t; q.push([26 + u * 588, 318 - (half(u - 0.036) - 46) * 2.2]); }
    line(ctx, q, C.cyan, 2.5); const e = q[q.length - 1]; dot(ctx, e[0], e[1], 4, C.cyan);
    label(ctx, T().aortaWidth, 28, 264, { color: C.cyan, weight: 600 });
    label(ctx, T().aortaWalls, 320, 348, { align: "center" });
  }

  const list = {
    microshift: { draw: microshift, seconds: 9 },
    clearaim: { draw: clearaim, seconds: 8 },
    vortex: { draw: vortex, seconds: 9 },
    preforms: { draw: preforms, seconds: 9 },
    fpm: { draw: fpm, seconds: 8 },
    holloapp: { draw: holloapp, seconds: 7 },
    cornea: { draw: cornea, seconds: 8 },
    fundus: { draw: (ctx) => label(ctx, T().real.dno1, 320, 184, { align: "center" }), seconds: 11 },
    aorta: { draw: aorta, seconds: 7 }
  };
  function render(ctx, id, t, silent) {
    ctx.save(); quiet = !!silent; ctx.imageSmoothingQuality = "high"; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    if (ready(id)) films[id].draw(ctx, t, films[id].images.map(picture)); else list[id].draw(ctx, t);
    quiet = false; ctx.restore();
  }
  /* co strona ma podpisać pod płótnem: krok ryciny i klucz źródła (albo null) */
  function info(id, t) {
    if (ready(id)) return { step: T().real[films[id].step(t)], source: id };
    const used = !!EXTRA[id] && picture(EXTRA[id][0]).naturalWidth > 0;
    return { step: "", source: used ? id : null };
  }
  function add(id, draw, seconds, images) { list[id] = { draw, seconds }; if (images) EXTRA[id] = images; }
  const sources = (id) => (films[id] ? films[id].images : EXTRA[id] || []);
  /* płótno ma tyle pikseli, ile zajmuje na ekranie (najwyżej 2 na piksel CSS): kafelek na telefonie
     to ok. 340 px szerokości zamiast stałych 1280 */
  function prepare(canvas, width) {
    const k = Math.min(2, window.devicePixelRatio || 1) * (Math.min(W, Math.max(120, width)) / W);
    canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
    const ctx = canvas.getContext("2d"); ctx.scale(canvas.width / W, canvas.height / H);
    return ctx;
  }
  /* animuje tylko widoczne płótna. Ruch gra domyślnie, także gdy system zgłasza „ogranicz ruch” (w Windows
     wystarczą wyłączone efekty animacji); zatrzymuje go przycisk na stronie i wtedy widać klatkę poster.
     o.onInfo: podpisy trafiają do HTML; o.quiet: bez napisów (kafelki przeglądu);
     o.phase: przesunięcie w pętli, żeby sąsiednie płótna nie zmieniały się w tej samej chwili */
  let playing = true;
  const play = (on) => { playing = on; };
  function mount(canvas, id, o = {}) {
    let ctx = null, size = 0, shown = "";
    /* dopasowanie do szerokości na ekranie; drobne zmiany (pasek przewijania) nie przebudowują płótna */
    function fit() {
      const width = canvas.clientWidth || W;
      if (ctx && Math.abs(width - size) < 16) return false;
      size = width; ctx = prepare(canvas, width);
      return true;
    }
    const frame = (t) => {
      if (!ctx) return;
      render(ctx, id, t, o.quiet);
      if (!o.onInfo) return;
      const i = info(id, t), key = i.step + "|" + i.source;
      if (key !== shown) { shown = key; o.onInfo(i); }
    };
    const seconds = (films[id] || list[id]).seconds, poster = films[id] ? films[id].poster : 0.8;
    let visible = false, running = false, held = false, last = 0, start = null, t = o.phase || 0, near = false;
    const paint = () => { if (near) { fit(); frame(playing ? t : poster); } };
    function tick(now) {
      if (!visible || !canvas.isConnected) { running = false; return; }
      if (!playing) {
        if (!held) { held = true; start = null; frame(poster); }
      } else {
        held = false;
        if (start === null) start = now;
        if (now - last > 32) { last = now; t = ((now - start) / 1000 / seconds + (o.phase || 0)) % 1; frame(t); }
      }
      requestAnimationFrame(tick);
    }
    /* obrazy pobierają się i pierwsza klatka rysuje dopiero wtedy, gdy płótno jest blisko ekranu */
    const nearby = new IntersectionObserver((e) => {
      if (!e[e.length - 1].isIntersecting) return;
      nearby.disconnect(); near = true; paint();
      sources(id).forEach((src) => {
        const im = picture(src), missing = () => { if (o.onMissing) o.onMissing(); };
        if (!im.complete) { im.addEventListener("load", paint, { once: true }); im.addEventListener("error", missing, { once: true }); }
        else if (!im.naturalWidth) missing();
      });
    }, { rootMargin: "100% 0px" });
    nearby.observe(canvas);
    new IntersectionObserver((e) => {
      visible = e[e.length - 1].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }).observe(canvas);
    new ResizeObserver(() => { if (near && fit()) frame(playing ? t : poster); }).observe(canvas);
  }
  return { list, render, mount, play, add, film, films, W, H, base: "",
    kit: { C, TAU, clamp, seg, ease, mix, hash, field, label, line, dot, cross, gray, picture, isQuiet: () => quiet } };
})();
