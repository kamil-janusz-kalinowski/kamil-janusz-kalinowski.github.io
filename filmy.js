/* Animacje na rycinach z prac i na ilustracjach. Każda to funkcja czasu t ∈ [0, 1) na płótnie 640×360.
   Zasady: obraz wypełnia swoje pole (bez liter paneli i ramek), coś się rusza przez cały czas, a przejścia są
   ruchem (przybliżenie, odsłanianie, przesunięcie). Nigdy nie wygaszamy całej klatki. Koniec pętli płynnie
   wraca do początku. step(t) = klucz podpisu w window.LANG.viz.real */
(function () {
  const V = window.VIZ, { C, TAU, clamp, seg, ease, mix, label, line, cross } = V.kit;
  const OWN = "assets/prace/", ASK = "assets/prace/do-zgody/";
  const FULL = [0, 0, 640, 360];
  const go = (t, a, b) => ease(seg(t, a, b));
  const between = (a, b, k) => a.map((v, n) => mix(v, b[n], k));

  /* wycinek obrazu box = [x, y, w, h] wypełnia pole dest (przycięty do jego proporcji); z przybliża, fx i fy przesuwają */
  function view(ctx, im, box, dest, z = 1, fx = 0.5, fy = 0.5) {
    const [bx, by, bw, bh] = box, [dx, dy, dw, dh] = dest, ratio = dw / dh;
    let w = bw, h = bw / ratio;
    if (h > bh) { h = bh; w = h * ratio; }
    w /= z; h /= z;
    ctx.drawImage(im, bx + (bw - w) * fx, by + (bh - h) * fy, w, h, dx, dy, dw, dh);
  }
  function clipped(ctx, path, draw) { ctx.save(); ctx.beginPath(); path(); ctx.clip(); draw(); ctx.restore(); }
  const box = (ctx, r) => () => ctx.rect(r[0], r[1], r[2], r[3]);
  function frame(ctx, r, color, width = 2) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.strokeRect(r[0], r[1], r[2], r[3]); }
  function ring(ctx, x, y, r, color, width = 2, to = TAU) {
    ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + to); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }

  /* ClearAIM: prawdziwy przebieg oczyszczania (skrawek mózgu 500 µm, 36 klatek z pomiaru z konturem maski) i dwie
     zmierzone krzywe. Oś czasu jest ściśnięta (pierwiastek sześcienny), bo prawie cała zmiana zachodzi w pierwszych godzinach */
  const CLEAR = {"hours":[0.002,0.002,0.014,0.046,0.111,0.211,0.378,0.578,0.861,1.228,1.712,2.248,2.997,3.746,4.602,5.672,6.957,8.241,9.846,11.559,13.485,15.519,17.873,20.442,23.225,26.221,29.753,33.285,37.245,41.205,45.272,50.302,55.333,60.256,66.249,71.815],"tmax":71.81,"area":[38.9,38.9,38.9,38.9,39.9,40.8,41.8,41.8,41.8,41.5,41.3,40,40,40.5,41.6,43.2,43.7,45.4,47,49.4,51.1,53.3,55.7,57,58.8,60.2,61.2,62.6,63.4,64.6,64.9,65.4,65.8,66.1,66.5,66.7,66.8,66.8,67.1,67.1,66.9,66.9,66.8,66.8,66.8,66.8,66.8,66.7,66.7,66.7,66.7,66.7,66.7,66.7,66.8,66.7,66.7,66.8,66.7,66.5,66.8,66.4,66.4,66.5,66.5,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.4,66.3,66.3,66.3,66.2,66.2,66.2,66.2,66,66,66,66,66],"clear":[45.8,45.8,45.8,45.8,46.3,48.1,50.8,50.8,50.8,50.8,50.8,50.8,50.8,51.4,53.2,53.5,55.8,56.7,57.1,57.1,57,57,57.4,57.4,57.1,57.1,57.4,57.9,57.9,58.3,59.1,59.6,60,60.1,60.2,60,60,60.3,60.5,60.8,61,61.2,61.7,61.9,62.3,62.1,62.1,62.2,62.4,62.7,62.8,63,63.1,63.1,63.5,63.4,63.5,64,63.8,63.9,64.4,63.4,63.4,63.3,63.3,63.4,63.4,63.6,63.6,63.6,63.5,63.4,63.4,63.4,63.3,63.3,63.5,63.6,63.7,63.8,63.9,63.9,64,64.1,64.2,64.3,64.3,64.3,64.4,64.4]};
  const hoursText = (h) => (h < 1 ? Math.max(1, Math.round(h * 60)) + " min" : (h < 10 ? (Math.round(h * 10) / 10).toLocaleString(window.LANG_KEY) : Math.round(h)) + " h");
  V.film("clearaim", {
    images: [OWN + "clearaim-przebieg.webp"], seconds: 14, poster: 0.9,
    step: (t) => (t < 0.06 ? "clear0" : t < 0.86 ? "clearRun" : t < 0.94 ? "clear71" : "clearBack"),
    draw(ctx, t, [sheet]) {
      /* u: położenie w przebiegu 0..1; na końcu szybki powrót tymi samymi klatkami */
      const u = t < 0.94 ? seg(t, 0.06, 0.86) : 1 - go(t, 0.94, 0.995), last = CLEAR.hours.length - 1;
      const f = u * last, k = Math.min(last - 1, Math.floor(f)), S = 300;
      /* między klatką 23 a 24 jest przerwa w nagraniu i skrawek leży inaczej: tam cięcie zamiast przenikania */
      const mixing = k === 23 ? Math.round(f - k) : f - k;
      const cell = (n) => [(n % 6) * S, Math.floor(n / 6) * S, S, S];
      ctx.drawImage(sheet, ...cell(k), 0, 0, 360, 360);
      ctx.save(); ctx.globalAlpha = mixing; ctx.drawImage(sheet, ...cell(k + 1), 0, 0, 360, 360); ctx.restore();
      const hours = mix(CLEAR.hours[k], CLEAR.hours[k + 1], mixing);
      if (!V.kit.isQuiet()) { ctx.fillStyle = "rgba(9,13,30,.82)"; ctx.beginPath(); ctx.roundRect(10, 10, 132, 44, 8); ctx.fill(); }
      label(ctx, hoursText(hours), 76, 42, { align: "center", size: 28, weight: 700, color: C.text });
      /* wykresy: x = (czas / czas całkowity)^(1/3), więc x to wprost położenie w przebiegu */
      const X = 384, PW = 240, tick = (h) => X + 8 + (PW - 16) * Math.cbrt(h / CLEAR.tmax);
      const plot = (y, title, color, values, lo, hi) => {
        ctx.fillStyle = C.panel; ctx.beginPath(); ctx.roundRect(X, y, PW, 112, 6); ctx.fill();
        [1 / 12, 1, 10, 70].forEach((h) => line(ctx, [[tick(h), y + 6], [tick(h), y + 106]], C.line, 1));
        const at = (n) => [X + 8 + (PW - 16) * (n / (values.length - 1)), y + 102 - ((values[n] - lo) / (hi - lo)) * 92];
        const end = u * (values.length - 1), whole = Math.floor(end), pts = [];
        for (let n = 0; n <= whole; n++) pts.push(at(n));
        if (whole < values.length - 1) { const p = at(whole), q = at(whole + 1), m = end - whole; pts.push([mix(p[0], q[0], m), mix(p[1], q[1], m)]); }
        if (pts.length > 1) line(ctx, pts, color, 3);
        const tip = pts[pts.length - 1], value = mix(values[whole], values[Math.min(values.length - 1, whole + 1)], end - whole);
        ctx.beginPath(); ctx.arc(tip[0], tip[1], 5, 0, TAU); ctx.fillStyle = color; ctx.fill();
        label(ctx, title, X + 4, y - 8, { color, weight: 600, size: 16 });
        label(ctx, Math.round(value) + " %", X + PW - 4, y - 8, { align: "right", color: C.text, weight: 700, size: 18 });
      };
      plot(34, window.LANG.viz.clearTrans, C.cyan, CLEAR.clear, 42, 68);
      plot(190, window.LANG.viz.clearArea, C.green, CLEAR.area, 34, 72);
      [[1 / 12, "5 min"], [1, "1 h"], [10, "10 h"], [70, "70 h"]].forEach(([h, s]) => label(ctx, s, tick(h), 326, { align: "center", size: 14 }));
      label(ctx, window.LANG.viz.time, X + PW, 350, { align: "right", size: 14 });
    }
  });

  /* Mikroprzesuwy: hologram śledzonej cząstki z pomiaru i dane z ryc. 5 publikacji (Optics Letters 2026), odczytane
     z wykresu z dokładnością ok. 2 px. Stolik piezo wozi próbkę 30 krokami na ok. 180 px. Sam Lucas-Kanade nadąża
     do ok. 50 px od punktu startu, potem gubi cząstkę; hybryda DFT + LK śledzi do końca. Przesunięcie obrazu jest
     odtworzone z pozycji stolika (to jedna klatka, nie film z kamery) */
  const SCAN = {
    real: [59, 50, 48, 38, 36, 25, 23, 13, 11, 2, 2, 10, 12, 22, 24, 34, 36, 46, 48, 58, 60, 70, 72, 82, 84, 95, 97, 107, 109, 120],
    lk: [57, 49, 47, 37, 35, 24, 22, 12, 10, 1, 3, 9, 13, 21, 25, 33, 37, 44, 46, 52, 45, 33, 20, 9, 3, 1, 2, 1, 3, 2],
    hybrid: [59, 49, 47, 39, 35, 26, 22, 12, 10, 2, 3, 11, 13, 21, 25, 33, 37, 45, 49, 57, 61, 71, 71, 83, 85, 94, 98, 107, 113, 119]
  };
  V.film("microshift", {
    images: [OWN + "mikroprzesuwy-hologram.webp"], seconds: 13, poster: 0.8,
    step: (t) => (t < 0.52 ? "microScan" : t < 0.84 ? "microLost" : "microKept"),
    draw(ctx, t, [holo]) {
      const last = SCAN.real.length - 1, f = seg(t, 0.05, 0.84) * last, back = go(t, 0.93, 1);
      /* odległość od środka ze znakiem: cząstka przechodzi przez środek między krokiem 10 a 11 */
      const at = (arr) => { const k = Math.min(last - 1, Math.floor(f)), m = f - k, sign = (n) => (n < 10 ? -1 : 1); return mix(sign(k) * arr[k], sign(k + 1) * arr[k + 1], m); };
      const PX = 0.4, S = 460, shift = (v) => (v + 59) * PX * (1 - back) - 24;
      const real = at(SCAN.real), px = 180 + shift(real), py = 180;
      clipped(ctx, box(ctx, [0, 0, 360, 360]), () => {
        ctx.drawImage(holo, 180 - S * 0.5625 + shift(real), 180 - S * 0.536, S, S);
        /* znaczniki: gdzie cząstkę widzi każdy z algorytmów */
        const lx = 180 + shift(at(SCAN.lk)), hx = 180 + shift(at(SCAN.hybrid));
        ctx.globalAlpha = 1 - back;
        cross(ctx, lx, py, 15, C.amber, 3);
        ring(ctx, hx, py, 26, C.green, 3);
        ctx.globalAlpha = 1;
      });
      /* wykres jak w publikacji: odległość od środka w pikselach w kolejnych krokach */
      const X = 392, Y = 86, PW = 228, PH = 196, x = (n) => X + (n / last) * PW, y = (v) => Y + PH - (v / 125) * PH;
      ctx.fillStyle = C.panel; ctx.beginPath(); ctx.roundRect(X - 8, Y - 10, PW + 16, PH + 20, 6); ctx.fill();
      [0, 50, 100].forEach((v) => { line(ctx, [[X, y(v)], [X + PW, y(v)]], C.line, 1); label(ctx, String(v), X - 12, y(v) + 5, { align: "right", size: 14 }); });
      const trace = (arr, color, width, dash) => {
        const whole = Math.floor(f), pts = [];
        for (let n = 0; n <= whole; n++) pts.push([x(n), y(arr[n])]);
        if (whole < last) pts.push([x(f), y(mix(arr[whole], arr[whole + 1], f - whole))]);
        if (pts.length > 1) line(ctx, pts, color, width, dash);
        return pts[pts.length - 1];
      };
      trace(SCAN.real, C.text, 2, [5, 4]);
      const lkTip = trace(SCAN.lk, C.amber, 3), hyTip = trace(SCAN.hybrid, C.green, 3);
      ctx.beginPath(); ctx.arc(lkTip[0], lkTip[1], 5, 0, TAU); ctx.fillStyle = C.amber; ctx.fill();
      ctx.beginPath(); ctx.arc(hyTip[0], hyTip[1], 5, 0, TAU); ctx.fillStyle = C.green; ctx.fill();
      const num = (v) => v.toLocaleString(window.LANG_KEY);
      label(ctx, "DFT + Lucas-Kanade", 384, 30, { color: C.green, weight: 700, size: 17 });
      label(ctx, "Lucas-Kanade", 384, 56, { color: C.amber, weight: 700, size: 17 });
      if (t > 0.84) {
        const a = go(t, 0.84, 0.88) * (1 - back);
        ctx.globalAlpha = a;
        label(ctx, "RMSE " + num(1.4) + " px", 632, 30, { align: "right", color: C.text, weight: 700, size: 17 });
        label(ctx, "RMSE " + num(47.8) + " px", 632, 56, { align: "right", color: C.text, weight: 700, size: 17 });
        ctx.globalAlpha = 1;
      }
      label(ctx, "px", X - 12, Y - 16, { align: "right", size: 14 });
      label(ctx, "1", x(0), Y + PH + 30, { align: "center", size: 14 });
      label(ctx, "30", x(last), Y + PH + 30, { align: "center", size: 14 });
      label(ctx, window.LANG.viz.microStage, X + PW / 2, Y + PH + 52, { align: "center", size: 14 });
    }
  });

  /* Wiry: po lewej kolejno zapalają się wykryte środki, po prawej wiązka dostaje aberrację i wraca po korekcji */
  const SPOTS = [[502, 384], [559, 384], [612, 384], [470, 428], [527, 426], [584, 425], [637, 426], [438, 473], [494, 473], [552, 472],
    [610, 472], [661, 471], [463, 520], [520, 520], [577, 518], [630, 514], [488, 561], [544, 559], [600, 558]];
  V.film("vortex", {
    images: [OWN + "wiry-plamki.webp", OWN + "wiry-korekcja-1.webp", OWN + "wiry-korekcja-2.webp", OWN + "wiry-korekcja-3.webp"], seconds: 11, poster: 0.84,
    step: (t) => (t < 0.42 ? "vortexDetect" : t < 0.68 ? "vortexBad" : "vortexFixed"),
    draw(ctx, t, [spots, clean, bad, fixed]) {
      const s = 372 / 272;
      ctx.drawImage(spots, 418, 345, 272, 263, 0, 0, 372, 360);
      ctx.fillStyle = "#000"; ctx.fillRect(326, 312, 46, 48); /* znacznik panelu z ryciny */
      SPOTS.forEach(([u, v], n) => {
        const on = go(t, 0.04 + n * 0.018, 0.09 + n * 0.018) * (1 - go(t, 0.88 + n * 0.004, 0.91 + n * 0.004));
        if (on <= 0) return;
        const x = (u - 418) * s, y = (v - 345) * s, r = mix(40, 19, on);
        ring(ctx, x, y, r, "#3ee08f", 2, TAU * on);
        cross(ctx, x, y, 7 * on, "#3ee08f", 2.5);
      });
      const dest = [376, 0, 264, 360], zoom = 1.04 + 0.04 * Math.sin(TAU * t);
      const spot = (im) => view(ctx, im, [38, 0, 214, 292], dest, zoom);
      const iris = (im, k, color) => {
        if (k <= 0) return;
        clipped(ctx, box(ctx, dest), () => {
          clipped(ctx, () => ctx.arc(508, 180, 230 * k, 0, TAU), () => spot(im));
          if (k < 1) ring(ctx, 508, 180, 230 * k, color, 3);
        });
      };
      /* pierwszy i ostatni obraz wyglądają niemal tak samo, więc pętla wraca bez przejścia */
      if (t < 0.52) spot(clean);
      if (t >= 0.52 && t < 0.78) spot(bad); else iris(bad, t < 0.52 ? go(t, 0.42, 0.52) : 0, "#ffb020");
      if (t >= 0.78) spot(fixed); else iris(fixed, go(t, 0.68, 0.78), "#3ee08f");
    }
  });

  /* HoLLoApp: aplikacja, surowy hologram wyrasta z jej okna, potem amplituda i faza */
  V.film("holloapp", {
    images: [OWN + "hollo-2.webp", OWN + "hologram-qci.webp", OWN + "hollo-4.webp"], seconds: 13, poster: 0.86,
    step: (t) => (t < 0.25 || t >= 0.95 ? "holloApp" : t < 0.51 ? "holloRaw" : t < 0.74 ? "holloAmp" : "holloPhase"),
    draw(ctx, t, [app, raw, result]) {
      const whole = [-90.5, 0, 1147, 645], near = [80, 74, 760, 427]; /* cała aplikacja, bez przycinania */
      ctx.fillStyle = "#0b0b0b"; ctx.fillRect(...FULL);
      const amplitude = (r) => view(ctx, result, [40, 80, 332, 187], r, 1 + 0.07 * seg(t, 0.5, 0.82));
      const phase = (r) => view(ctx, result, [40, 321, 332, 187], r, 1.07 - 0.07 * seg(t, 0.72, 0.95));
      if (t >= 0.93) { /* aplikacja wjeżdża z prawej i wypycha obraz fazy */
        const x = 640 * go(t, 0.93, 0.995);
        phase([-x, 0, 640, 360]);
        ctx.drawImage(app, ...whole, 640 - x, 0, 640, 360);
        return;
      }
      if (t < 0.31) {
        const s = between(whole, near, go(t, 0.05, 0.24));
        ctx.drawImage(app, ...s, ...FULL);
        if (t < 0.24) return;
        const k = 640 / s[2];
        const r = between([(145 - s[0]) * k, (71 - s[1]) * k, 630 * k, 431 * k], FULL, go(t, 0.24, 0.31));
        view(ctx, raw, [0, 90, 600, 380], r);
        frame(ctx, r, C.cyan);
        return;
      }
      if (t < 0.58) view(ctx, raw, [0, 90, 600, 380], FULL, 1 + 0.35 * seg(t, 0.31, 0.58), 0.62, 0.3);
      const focus = go(t, 0.5, 0.58);
      if (focus > 0 && t < 0.72) {
        clipped(ctx, () => ctx.arc(320, 180, 372 * focus, 0, TAU), () => amplitude(FULL));
        if (focus < 1) ring(ctx, 320, 180, 372 * focus, C.cyan, 4);
      }
      if (t >= 0.72) {
        const x = 640 * go(t, 0.72, 0.8);
        amplitude(FULL);
        clipped(ctx, box(ctx, [0, 0, x, 360]), () => phase(FULL));
        if (x < 640) line(ctx, [[x, 0], [x, 360]], "#fff", 3);
      }
    }
  });

  /* FPM-Align: przybliżenie czerwonej ramki, powiększenie, a na nie wjeżdża i dopasowuje się fluorescencja */
  V.film("fpm", {
    images: [ASK + "fpm-1.jpg", ASK + "fpm-3.jpg", ASK + "fpm-fluor.png"], seconds: 12, poster: 0.72,
    step: (t) => (t < 0.28 || t >= 0.93 ? "fpmOver" : t < 0.4 ? "fpmPhase" : t < 0.59 ? "fpmAlign" : "fpmBoth"),
    draw(ctx, t, [overview, detail, fluor]) {
      const whole = [0, 52, 638, 359], near = [0, 72, 300, 169];
      const s = between(whole, near, go(t, 0.05, 0.24) * (1 - go(t, 0.9, 0.99))), k = 640 / s[2];
      ctx.drawImage(overview, ...s, ...FULL);
      /* powiększenie wyrasta z czerwonej ramki i na końcu do niej wraca */
      const grow = go(t, 0.24, 0.34) * (1 - go(t, 0.88, 0.96));
      if (grow <= 0) return;
      const r = between([(50 - s[0]) * k, (89 - s[1]) * k, 162 * k, 135 * k], FULL, grow);
      const zoom = 1 + 0.28 * go(t, 0.62, 0.76) * (1 - go(t, 0.8, 0.88));
      view(ctx, detail, [0, 52, 638, 359], r, zoom);
      const slide = go(t, 0.4, 0.58), off = 1 - slide;
      if (t >= 0.4) {
        clipped(ctx, box(ctx, r), () => {
          const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
          ctx.translate(cx + 660 * off, cy - 150 * off); ctx.rotate(0.28 * off); ctx.scale(1 + 0.18 * off, 1 + 0.18 * off); ctx.translate(-cx, -cy);
          view(ctx, fluor, [0, 52, 638, 359], r, zoom);
          if (off > 0.001) frame(ctx, r, "#3ee08f");
        });
      }
      if (grow < 1) frame(ctx, r, "#ff3b3b");
      const snap = seg(t, 0.58, 0.63);
      if (snap > 0 && snap < 1) { const d = 10 * snap; frame(ctx, [d, d, 640 - 2 * d, 360 - 2 * d], `rgba(62,224,143,${1 - snap})`, 6); }
    }
  });

  /* Rogówka: środek oka, rozwinięcie pierścienia, śledzenie prążków i naniesienie ich z powrotem na oko */
  V.film("cornea", {
    images: [OWN + "oko-1.webp", OWN + "oko-3.webp", OWN + "oko-4.webp", OWN + "oko-5.webp"], seconds: 13, poster: 0.87,
    step: (t) => (t < 0.14 ? "cornea2" : t < 0.5 ? "cornea3" : t < 0.72 ? "cornea4" : "cornea5"),
    draw(ctx, t, [eye, unwrapped, tracked, contours]) {
      const src = [0, 5, 1166, 1166], dest = [0, 0, 360, 360], cx = 195, cy = 173;
      const wedge = (a, b) => () => { ctx.moveTo(cx, cy); ctx.arc(cx, cy, 300, TAU * a - Math.PI / 2, TAU * b - Math.PI / 2); ctx.closePath(); };
      ctx.drawImage(eye, ...src, ...dest);
      const back = go(t, 0.72, 0.86), gone = go(t, 0.89, 0.94);
      if (back > gone) clipped(ctx, box(ctx, dest), () => clipped(ctx, wedge(gone, back), () => ctx.drawImage(contours, ...src, ...dest)));
      const found = go(t, 0.02, 0.12) * (1 - go(t, 0.95, 0.99));
      if (found > 0) { ring(ctx, cx, cy, 43, "#3ee08f", 2.5, TAU * found); cross(ctx, cx, cy, 11 * found, "#3ee08f", 2.5); }
      const sweep = go(t, 0.14, 0.48);
      if (sweep > 0 && sweep < 1) {
        const a = TAU * sweep - Math.PI / 2;
        clipped(ctx, box(ctx, dest), () => line(ctx, [[cx + 43 * Math.cos(a), cy + 43 * Math.sin(a)], [cx + 175 * Math.cos(a), cy + 175 * Math.sin(a)]], "#fff", 3));
      }
      /* każdy pas odsłania się od lewej, a znika w swoim momencie */
      const strip = (im, y, a, b) => {
        frame(ctx, [374, y, 264, 96], C.line, 1.5);
        if (a <= b) return;
        ctx.drawImage(im, 1440 * b, 0, 1440 * (a - b), 520, 374 + 264 * b, y, 264 * (a - b), 96);
        if (a < 1 && b === 0) line(ctx, [[374 + 264 * a, y], [374 + 264 * a, y + 96]], "#fff", 2.5);
      };
      strip(unwrapped, 72, sweep, go(t, 0.93, 0.97));
      strip(tracked, 192, go(t, 0.52, 0.7), go(t, 0.91, 0.95));
    }
  });

  /* Naczynia dna oka: kolejne etapy przychodzą z linią skanującą, a lupa po prawej krąży po naczyniach */
  V.film("fundus", {
    images: [1, 2, 3, 4].map((n) => `${OWN}dno-${n}.webp`), seconds: 16, poster: 0.9,
    step: (t) => "dno" + (Math.floor(t * 4) + 1),
    draw(ctx, t, frames) {
      const n = Math.floor(t * 4), u = t * 4 - n, now = frames[n], prev = frames[(n + 3) % 4];
      const a = TAU * t - 2, x = 400 + 160 * Math.cos(a) - 150, y = 450 + 215 * Math.sin(a) - 196;
      const pane = (r, src, delay) => {
        const k = go(u, delay, delay + 0.3), edge = r[1] + r[3] * k;
        ctx.drawImage(prev, ...src, ...r);
        clipped(ctx, box(ctx, [r[0], r[1], r[2], r[3] * k]), () => ctx.drawImage(now, ...src, ...r));
        if (k > 0 && k < 1) line(ctx, [[r[0], edge], [r[0] + r[2], edge]], "#4fd2ee", 3);
      };
      pane([0, 0, 360, 360], [0, 0, 900, 900], 0);
      pane([364, 0, 276, 360], [x, y, 300, 391], 0.1);
      frame(ctx, [x * 0.4, y * 0.4, 120, 156.4], "#fff", 1.5);
    }
  });
})();
