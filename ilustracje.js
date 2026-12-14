/* Grafiki do wpisów na osi czasu, które nie mają ryciny z pracy. To obrazy poglądowe, nie dane ani zrzuty.
   Dwie rodziny: karty (sama grafika, tytuł stoi pod nią na stronie) i animacje liczone z prostych modeli optycznych.
   Wyjątek: Stypendium Plus to infografika z nazwą i faktami. Teksty: window.LANG.viz.il i window.LANG.cards */
(function () {
  const V = window.VIZ, { C, TAU, clamp, seg, ease, mix, hash, field, label, line, dot, cross, picture, isQuiet } = V.kit;
  const T = () => window.LANG.viz.il;
  const OWN = "assets/prace/", ASK = "assets/prace/do-zgody/";
  const SERIF = '"Source Serif 4", Georgia, serif', SANS = '"Source Sans 3", "Segoe UI", system-ui, sans-serif';
  const center = (ctx, s, y = 342, o = {}) => label(ctx, s, 320, y, Object.assign({ align: "center", size: 16 }, o));

  /* mapa barw: węzły co równy krok, między nimi liniowo */
  const ramp = (stops) => {
    const rgb = stops.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    const table = Array.from({ length: 256 }, (_, n) => {
      const f = (n / 255) * (rgb.length - 1), a = Math.min(rgb.length - 2, Math.floor(f));
      return [0, 1, 2].map((c) => mix(rgb[a][c], rgb[a + 1][c], f - a));
    });
    return (v) => table[(clamp(v) * 255) | 0];
  };
  const fire = ramp(["#0b0f22", "#2a1260", "#7a1f7e", "#c83c5c", "#f57d27", "#fcc83c", "#fff6c8"]);
  const sea = ramp(["#0b0f22", "#12305e", "#16628a", "#1f9c98", "#6fd5a6", "#e4fbd4"]);
  const violet = ramp(["#0b0f22", "#1d1f63", "#3f37a8", "#6f66e0", "#a9b4ff", "#eef1ff"]);

  function glow(ctx, x, y, r, color, alpha = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  }
  const rect = (ctx, x, y, w, h, fill, stroke, r = 8) => {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  };
  /* zdjęcie wypełnia płótno i bardzo powoli się przybliża */
  function cover(ctx, src, t, x = 0, w = 640, fy = 0.5) {
    const im = picture(src);
    if (!im.naturalWidth) return false;
    const s = Math.max(w / im.naturalWidth, 360 / im.naturalHeight) * (1.03 + 0.03 * Math.sin(TAU * t));
    const iw = im.naturalWidth * s, ih = im.naturalHeight * s;
    ctx.save(); ctx.beginPath(); ctx.rect(x, 0, w, 360); ctx.clip();
    ctx.drawImage(im, x + (w - iw) / 2, (360 - ih) * fy, iw, ih); ctx.restore();
    return true;
  }

  /* przenosi motyw o środku (x, y) na środek płótna i powiększa */
  const centred = (ctx, x, y, k) => { ctx.translate(320, 180); ctx.scale(k, k); ctx.translate(-x, -y); };

  /* ───── grafiki kart ───── */

  /* pierścienie Newtona w świetle białym: dla każdej barwy sin² z inną długością fali */
  function newton(ctx, t, cx = 430, cy = 135) {
    const R = 15 + 1.5 * Math.sin(TAU * t);
    field(ctx, "newton", 0, 0, 640, 360, 0.5, (x, y) => {
      const r2 = (x - cx) ** 2 + (y - cy) ** 2, fall = Math.exp(-r2 / 30000);
      return [630, 532, 465].map((l) => 12 + 235 * fall * Math.sin((Math.PI * r2) / (l * R * 0.2)) ** 2);
    });
  }
  /* sieć heksagonalna: nanoinżynieria */
  function lattice(ctx, t) {
    const a = 34, h = a * Math.sqrt(3);
    for (let col = -1; col < 22; col++) for (let row = -1; row < 8; row++) {
      const x = col * a * 1.5, y = row * h + (col % 2 ? h / 2 : 0);
      const hex = Array.from({ length: 4 }, (_, k) => [x + a * Math.cos((k * Math.PI) / 3), y + a * Math.sin((k * Math.PI) / 3)]);
      const wave = 0.5 + 0.5 * Math.sin(TAU * t * 2 - (x + y * 1.4) / 90);
      ctx.save(); ctx.globalAlpha = 0.6;
      line(ctx, hex, "#2f6f9e", 1.6);
      ctx.restore();
      dot(ctx, x + a, y, 2.5 + 2.5 * wave, "#6fe0d0");
      if (wave > 0.75) glow(ctx, x + a, y, 22, "#2fd6c0", (wave - 0.75) * 3);
    }
  }
  /* przekroje modów światłowodu: J_m zastąpione profilem Laguerre'a, obraz poglądowy */
  function modes(ctx, t) {
    centred(ctx, 455, 157, 1.3);
    [[330, 100, 0, 0], [455, 100, 1, 0], [580, 100, 2, 0], [392, 214, 0, 1], [518, 214, 3, 0]].forEach(([cx, cy, m, p], n) => {
      const turn = m ? (TAU * t) / m : 0;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 55, 0, TAU); ctx.clip();
      field(ctx, "mode" + n, cx - 56, cy - 56, 112, 112, 0.6, (i, j) => {
        const x = i - 56, y = j - 56, s = (x * x + y * y) / 620;
        const radial = s ** (m / 2) * Math.exp(-s / 2) * (p ? 1 - 1.15 * s : 1) * [1, 1.55, 1.2, 0.8][m];
        return fire((radial * Math.cos(m * Math.atan2(y, x) + turn * m)) ** 2);
      });
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, 55, 0, TAU); ctx.strokeStyle = "#47528a"; ctx.lineWidth = 1.5; ctx.stroke();
    });
  }
  /* interferencja dwóch źródeł */
  function waves(ctx, t) {
    field(ctx, "waves", 0, 0, 640, 360, 0.45, (x, y) => {
      const a = Math.hypot(x - 250, y - 105), b = Math.hypot(x - 390, y - 260);
      return violet(((Math.cos(a / 5.5 - TAU * t * 3) + Math.cos(b / 5.5 - TAU * t * 3)) / 2) ** 2 * clamp(1.15 - Math.min(a, b) / 430));
    });
  }
  /* wiązka Gaussa i Laguerre'a-Gaussa w szumie, z wyznaczonym środkiem */
  function beams(ctx, t) {
    const frame = Math.floor(t * 40);
    field(ctx, "beams", 0, 0, 640, 360, 0.4, (x, y) => {
      const a = ((x - 220) ** 2 + (y - 180) ** 2) / 1900, b = ((x - 420) ** 2 + (y - 180) ** 2) / 2300;
      return fire(Math.exp(-a) + 2.5 * b * Math.exp(-b) + 0.2 * (hash(x + frame * 7, y) - 0.45));
    });
    [[220, 180], [420, 180]].forEach(([x, y], n) => cross(ctx, x + 7 * (hash(frame, n) - 0.5), y + 7 * (hash(frame, n + 5) - 0.5), 12, "#fff", 2.5));
  }
  /* siatka wirów optycznych: barwa to faza, ciemne punkty to osobliwości */
  const hue = Array.from({ length: 360 }, (_, h) => [0, 4, 2].map((k) => 150 + 105 * Math.cos(((h + k * 60) * Math.PI) / 180)));
  function vortices(ctx, t) {
    const pts = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) pts.push([70 + i * 115 + (j % 2) * 40, 65 + j * 115, (i + j) % 2 ? 1 : -1]);
    field(ctx, "vort", 0, 0, 640, 360, 0.45, (x, y) => {
      let phase = TAU * t, dark = 1;
      for (const [px, py, q] of pts) { const dx = x - px, dy = y - py; phase += q * Math.atan2(dy, dx); dark = Math.min(dark, (dx * dx + dy * dy) / 520); }
      const c = hue[((((phase * 180) / Math.PI) % 360) + 360) % 360 | 0], k = dark;
      return [mix(11, c[0], k), mix(15, c[1], k), mix(34, c[2], k)];
    });
  }
  /* manuskrypty z uwagami recenzenta */
  function papers(ctx, t) {
    centred(ctx, 459, 160, 1.25);
    [[300, 74, -0.14], [392, 52, -0.02], [486, 66, 0.11]].forEach(([x, y, turn], n) => {
      ctx.save(); ctx.translate(x + 66, y + 96); ctx.rotate(turn); ctx.translate(-66, -96);
      rect(ctx, 0, 0, 132, 188, n === 2 ? "#eef1fb" : n ? "#c9cfe6" : "#a6aecf", "#10162a", 4);
      ctx.fillStyle = "#2b3768"; ctx.fillRect(14, 16, 82, 8);
      for (let k = 0; k < 13; k++) { ctx.fillStyle = "#8d97bd"; ctx.fillRect(14, 38 + k * 11, k % 4 === 3 ? 62 : 104, 4); }
      if (n === 2) [2, 6, 10].forEach((row, m) => { ctx.fillStyle = "rgba(255,176,32,.6)"; ctx.fillRect(14, 35 + row * 11, (60 + 18 * m) * ease(seg(t, 0.1 + m * 0.18, 0.25 + m * 0.18)), 10); });
      ctx.restore();
    });
  }

  /* karta to sama grafika. real: obraz z publikacji, więc bez dopisku „Ilustracja poglądowa” */
  function card(id, draw, o = {}) {
    V.add(id, (ctx, t) => { ctx.save(); draw(ctx, t); ctx.restore(); }, o.seconds || 9, o.images);
    V.list[id].card = !!o.real;
  }
  /* infografika: tło, przyciemniony dół, nazwa i fakty. Rozmiary liter dobrane tak, by na telefonie miały ok. 12 px */
  function infographic(id, background, o = {}) {
    card(id, (ctx, t) => {
      const text = window.LANG.cards[id];
      background(ctx, t);
      if (isQuiet()) return;
      const shade = ctx.createLinearGradient(0, 130, 0, 360);
      shade.addColorStop(0, "rgba(9,13,30,0)"); shade.addColorStop(0.5, "rgba(9,13,30,.82)"); shade.addColorStop(1, "rgba(9,13,30,.97)");
      ctx.fillStyle = shade; ctx.fillRect(0, 130, 640, 230);
      ctx.textBaseline = "alphabetic"; ctx.shadowColor = "rgba(5,8,20,.9)"; ctx.shadowBlur = 12;
      ctx.fillStyle = "#fff"; ctx.font = `600 54px ${SERIF}`; ctx.fillText(text.title, 24, 234, 592);
      ctx.fillStyle = "#c9d2ee"; ctx.font = `500 28px ${SANS}`; ctx.fillText(text.sub, 24, 274, 592);
      ctx.shadowBlur = 0; ctx.font = `600 27px ${SANS}`;
      let x = 24;
      text.chips.forEach((chip, k) => {
        const w = ctx.measureText(chip).width + 28, a = ease(seg(t, 0.06 + k * 0.14, 0.22 + k * 0.14));
        const strong = k === text.chips.length - 1;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 8 * (1 - a));
        rect(ctx, x, 296, w, 46, strong ? "#f2c75c" : "rgba(255,255,255,.14)", strong ? null : "rgba(255,255,255,.45)", 8);
        ctx.fillStyle = strong ? "#1a2030" : "#fff"; ctx.fillText(chip, x + 14, 328);
        ctx.restore();
        x += w + 12;
      });
    }, Object.assign({ real: true }, o));
  }
  const photo = (src, fallback, fy) => (ctx, t) => { if (!cover(ctx, src, t, 0, 640, fy)) fallback(ctx, t); };
  const PW = ASK + "pw-gmach.jpg"; /* zdjęcie od autora, prawa do potwierdzenia przed publikacją */
  infographic("kStypendium", photo(PW, newton, 0.05), { images: [PW] });
  card("kStudia", lattice);
  card("kMagister", modes);
  card("kSpie", (ctx, t) => newton(ctx, t, 320, 180));
  card("kOpto21", waves);
  card("kOpto24", beams);
  card("kSzkola", vortices);
  card("kRecenzje", papers);

  /* ───── animacje ───── */

  /* doktorat: hologram punktowych obiektów, po lewej uśredniony w dużych pikselach, po prawej na drobnej siatce */
  let holoGrid = null;
  function pixels(ctx, t) {
    const w = 320, h = 180;
    if (!holoGrid) {
      const objects = [[96, 70, 1], [214, 112, 0.8], [168, 40, 0.55], [262, 52, 0.45]];
      const fine = new Float32Array(w * h), coarse = new Float32Array(w * h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        let re = 1, im = 0;
        for (const [x, y, a] of objects) {
          const r2 = (i - x) ** 2 + (j - y) ** 2, k = a * 0.75 * Math.exp(-r2 / 9000);
          re += k * Math.cos(r2 * 0.016); im += k * Math.sin(r2 * 0.016);
        }
        fine[j * w + i] = (re * re + im * im) / 4.2;
      }
      for (let y = 0; y < h; y += 10) for (let x = 0; x < w; x += 10) {
        let sum = 0;
        for (let j = y; j < y + 10; j++) for (let i = x; i < x + 10; i++) sum += fine[j * w + i];
        for (let j = y; j < y + 10; j++) for (let i = x; i < x + 10; i++) coarse[j * w + i] = sum / 100;
      }
      holoGrid = { fine, coarse };
    }
    const split = 320 + 250 * Math.sin(TAU * t + 0.4);
    field(ctx, "phd", 0, 0, 640, 360, 0.5, (x, y) => sea(((x < split ? holoGrid.coarse : holoGrid.fine)[(y >> 1) * w + (x >> 1)] - 0.24) * 2.3 + 0.42));
    line(ctx, [[split, 0], [split, 360]], "#fff", 3); dot(ctx, split, 180, 9, "#fff");
    if (isQuiet()) return;
    rect(ctx, 14, 316, 176, 30, "rgba(9,13,30,.8)"); rect(ctx, 430, 316, 196, 30, "rgba(9,13,30,.8)");
    label(ctx, T().pixelsLow, 102, 336, { align: "center", color: C.text, weight: 600 });
    label(ctx, T().pixelsHigh, 528, 336, { align: "center", color: C.text, weight: 600 });
  }

  /* QCI Lab: prawdziwy hologram */
  const HOLO = OWN + "hologram-qci.webp";
  function holo(ctx, t) {
    const im = picture(HOLO);
    if (!im.naturalWidth) return center(ctx, T().holo, 184);
    const s = Math.max(640 / im.naturalWidth, 360 / im.naturalHeight) * (1.18 + 0.07 * Math.sin(TAU * t)); /* zapas na przesuw, żeby brzeg nie wchodził w kadr */
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, 320 - w / 2 + 30 * Math.cos(TAU * t), 180 - h / 2, w, h);
  }

  /* FEYENALLY: tylko to, co publiczne (zdjęcie oka smartfonem). Tęczówka rysowana raz. */
  let iris = null;
  function drawIris() {
    const c = document.createElement("canvas"); c.width = c.height = 400;
    const x = c.getContext("2d"), g = x.createRadialGradient(200, 200, 50, 200, 200, 185);
    g.addColorStop(0, "#c9a24f"); g.addColorStop(0.35, "#5f9c8c"); g.addColorStop(0.75, "#2f6c9c"); g.addColorStop(1, "#0e2238");
    x.beginPath(); x.arc(200, 200, 185, 0, TAU); x.fillStyle = g; x.fill();
    for (let k = 0; k < 900; k++) {
      const a = hash(k, 1) * TAU, r0 = 62 + 40 * hash(k, 2), r1 = r0 + 30 + 80 * hash(k, 3), bend = 0.09 * (hash(k, 4) - 0.5);
      x.beginPath(); x.moveTo(200 + r0 * Math.cos(a), 200 + r0 * Math.sin(a));
      x.quadraticCurveTo(200 + ((r0 + r1) / 2) * Math.cos(a + bend), 200 + ((r0 + r1) / 2) * Math.sin(a + bend), 200 + r1 * Math.cos(a), 200 + r1 * Math.sin(a));
      x.strokeStyle = hash(k, 5) > 0.55 ? "rgba(230,245,230,.28)" : "rgba(6,20,36,.32)"; x.lineWidth = 0.8 + 2 * hash(k, 6); x.stroke();
    }
    return c;
  }
  function phone(ctx, t) {
    iris = iris || drawIris();
    const eye = () => { ctx.beginPath(); ctx.moveTo(92, 178); ctx.bezierCurveTo(190, 42, 450, 42, 548, 178); ctx.bezierCurveTo(450, 300, 190, 300, 92, 178); ctx.closePath(); };
    rect(ctx, 150, 14, 340, 310, "#070b18", null, 34);
    ctx.save(); ctx.translate(320, 172); ctx.scale(0.7, 0.7); ctx.translate(-320, -172);
    ctx.save(); eye();
    const white = ctx.createRadialGradient(320, 170, 80, 320, 170, 240);
    white.addColorStop(0, "#eef0f6"); white.addColorStop(1, "#8b8fb0");
    ctx.fillStyle = white; ctx.fill(); ctx.clip();
    ctx.drawImage(iris, 214, 66, 212, 212);
    const pupil = 34 + 6 * Math.sin(TAU * t * 2);
    dot(ctx, 320, 172, pupil, "#070a14"); dot(ctx, 345, 146, 12, "rgba(255,255,255,.92)"); dot(ctx, 300, 196, 5, "rgba(255,255,255,.6)");
    ctx.restore();
    eye(); ctx.strokeStyle = "#c78f86"; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
    rect(ctx, 150, 14, 340, 310, "rgba(0,0,0,0)", "rgba(232,236,248,.9)", 34);
    rect(ctx, 292, 22, 56, 8, "#e8ecf8", null, 4);
    [[184, 66, 1, 1], [456, 66, -1, 1], [184, 282, 1, -1], [456, 282, -1, -1]].forEach(([x, y, a, b]) => line(ctx, [[x, y + 26 * b], [x, y], [x + 26 * a, y]], C.green, 4));
    const y = 80 + 188 * (0.5 - 0.5 * Math.cos(TAU * t));
    glow(ctx, 320, y, 150, "rgba(62,224,143,.45)", 0.55); line(ctx, [[188, y], [452, y]], C.green, 2.5);
    center(ctx, T().phone, 346);
  }

  /* serwer zgłoszeń: bliskie zgłoszenia łączą się w jedno zdarzenie i trafiają do archiwum */
  /* sterowanie: kamera, stolik z próbką i matryca LED pracują w jednym takcie */
  function control(ctx, t) {
    const step = Math.floor(t * 10), u = (t * 10) % 1, flash = u > 0.4 && u < 0.62;
    rect(ctx, 28, 58, 150, 150, "#0a0f1f", "#47528a", 10);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      const x = 51 + c * 26, y = 81 + r * 26, on = r * 5 + c === (step * 7) % 25;
      if (on) glow(ctx, x, y, 42, "#3ee08f", 0.9);
      dot(ctx, x, y, 7, on ? "#d9ffe9" : "#263055");
    }
    const x = 230 + (step % 5) * 22 + 22 * ease(seg(u, 0, 0.3));
    rect(ctx, 220, 176, 240, 14, "#263055");
    rect(ctx, x, 128, 90, 48, "#4a5792", C.text); rect(ctx, x + 22, 108, 46, 20, "#6f7fc4", null, 4); glow(ctx, x + 45, 106, 28, "#ffb020", 0.9); dot(ctx, x + 45, 106, 6, C.amber);
    rect(ctx, 520, 86, 96, 96, "#3b4672", C.text, 10); rect(ctx, 490, 106, 30, 56, "#263055", C.text, 5); dot(ctx, 593, 108, 6, flash ? C.red : "#263055");
    if (flash) { glow(ctx, 593, 108, 34, "#ff6b7a", 0.9); ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = C.green; ctx.beginPath(); ctx.moveTo(490, 110); ctx.lineTo(x + 45, 96); ctx.lineTo(x + 45, 118); ctx.lineTo(490, 158); ctx.fill(); ctx.restore(); }
    label(ctx, `x = ${(step % 5 * 0.05 + 0.05).toFixed(3)} µm`, 340, 212, { align: "center", color: C.amber, weight: 700, size: 19 });
    [[250, 0.05, 0.3, C.amber], [292, 0.4, 0.62, C.red]].forEach(([y, a, b, color]) => {
      const p = [[40, y]];
      for (let n = 0; n < 10; n++) { const s = 40 + n * 56; p.push([s + 56 * a, y], [s + 56 * a, y - 24], [s + 56 * b, y - 24], [s + 56 * b, y]); }
      p.push([600, y]); line(ctx, p, color, 2.5);
    });
    const now = 40 + 560 * t; line(ctx, [[now, 220], [now, 302]], "#fff", 2); glow(ctx, now, 262, 30, "#8fb4ff", 0.6);
    label(ctx, T().ledMatrix, 103, 42, { align: "center", color: C.text }); label(ctx, T().stage, 340, 82, { align: "center", color: C.text }); label(ctx, T().camera, 568, 68, { align: "center", color: C.text });
    center(ctx, T().control, 342);
  }

  /* przyspieszanie śledzenia: hologramy cząstek w ciemnym polu (pierścienie liczone), ramki i ślady */
  function tracking(ctx, t) {
    const parts = Array.from({ length: 6 }, (_, k) => {
      const at = (u) => [80 + 96 * k + 40 * Math.sin(TAU * u + k * 2.1), 165 + 90 * Math.sin(TAU * u * (1 + (k % 2)) + k * 1.3)];
      return { at, p: at(t), z: 0.55 + 0.25 * Math.sin(TAU * t + k) };
    });
    field(ctx, "dark", 0, 0, 640, 360, 0.4, (x, y) => {
      let v = 0.015;
      for (const { p, z } of parts) {
        const r2 = (x - p[0]) ** 2 + (y - p[1]) ** 2;
        if (r2 < 8100) v += Math.cos(r2 * 0.011 * z) ** 4 * Math.exp(-r2 / 1500) * 0.95;
      }
      return fire(v);
    });
    parts.forEach(({ at, p }) => {
      const trail = Array.from({ length: 22 }, (_, n) => at(t - (21 - n) * 0.007));
      line(ctx, trail, C.cyan, 2.5);
      ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.strokeRect(p[0] - 22, p[1] - 22, 44, 44);
    });
    if (isQuiet()) return;
    rect(ctx, 20, 318, 600, 34, "rgba(9,13,30,.85)");
    center(ctx, T().tracking, 341, { color: C.text });
  }

  /* kropkowanie ważone diagramami Woronoja, liczone naprawdę (relaksacja Lloyda); barwy z cyklicznej mapy */
  let stages = null;
  function lloyd() {
    /* obraz źródłowy: oświetlona kula; jasne kropki, więc gęstość rośnie z jasnością */
    const w = 128, h = 72, n = 620, density = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = (i - 64) / 32, y = (j - 36) / 32, r2 = x * x + y * y;
      const light = r2 < 1 ? clamp(0.12 - 0.5 * x - 0.55 * y + 0.67 * Math.sqrt(1 - r2)) : 0;
      density[j * w + i] = 0.003 + light ** 1.3;
    }
    const uniform = Array.from({ length: n }, (_, k) => [hash(k, 1) * w, hash(k, 2) * h]);
    /* start losowany zgodnie z gęstością, inaczej kropki z tła nigdy nie trafią na kulę */
    let pts = [];
    for (let k = 0; pts.length < n; k++) {
      const x = hash(k, 3) * w, y = hash(k, 4) * h;
      if (hash(k, 5) < density[Math.floor(y) * w + Math.floor(x)]) pts.push([x, y]);
    }
    const out = [uniform, pts];
    for (let it = 0; it < 18; it++) {
      const sx = new Float64Array(n), sy = new Float64Array(n), sw = new Float64Array(n);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        let best = 0, d = 1e9;
        for (let k = 0; k < n; k++) { const dx = pts[k][0] - i, dy = pts[k][1] - j, q = dx * dx + dy * dy; if (q < d) { d = q; best = k; } }
        const m = density[j * w + i]; sx[best] += m * i; sy[best] += m * j; sw[best] += m;
      }
      pts = pts.map((p, k) => (sw[k] ? [sx[k] / sw[k], sy[k] / sw[k]] : p));
      out.push(pts);
    }
    return out;
  }
  function stipple(ctx, t) {
    stages = stages || lloyd();
    /* pierwsza czwarta: z rozkładu równomiernego do losowego wg obrazu, potem kolejne iteracje */
    const f = t < 0.25 ? ease(t / 0.25) : 1 + clamp((t - 0.25) / 0.5) * (stages.length - 2);
    const a = Math.floor(f), b = Math.min(stages.length - 1, a + 1);
    stages[a].forEach((p, k) => {
      const x = 5 * mix(p[0], stages[b][k][0], f - a), y = 5 * mix(p[1], stages[b][k][1], f - a);
      const c = hue[((Math.atan2(y - 150, x - 280) * 180) / Math.PI + 360 * t + 360) % 360 | 0];
      dot(ctx, x, y, 3.1, `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`);
    });
    center(ctx, T().stipple, 346, { color: C.text });
  }

  V.add("pixels", pixels, 10);
  V.add("holo", holo, 14, [HOLO]);
  V.add("phone", phone, 6);
  V.add("control", control, 9);
  V.add("tracking", tracking, 9);
  V.add("stipple", stipple, 8);
})();
