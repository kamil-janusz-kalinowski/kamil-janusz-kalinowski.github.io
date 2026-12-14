/* Tło nagłówka: delikatne pierścienie jak w hologramie z linii prostej, czyli kilka cząstek,
   każda z coraz gęstszymi prążkami. Rysowane raz i od nowa tylko po zmianie rozmiaru nagłówka. */
(function () {
  const field = document.querySelector(".hero .fringes");
  if (!field) return;
  const hero = field.parentElement;
  /* [x, y jako część nagłówka, „odległość” (gęstość pierścieni), zasięg w pikselach] */
  const dots = [[0.63, 0.22, 1600, 120], [0.96, 0.78, 1300, 130], [0.57, 0.92, 900, 85], [0.86, 0.04, 800, 75], [1.02, 0.24, 2100, 130]];
  /* siła prążków: jasne i ciemne (0–255) */
  const LIGHT = 34, DARK = 42;

  function draw() {
    const fullW = hero.offsetWidth, fullH = hero.offsetHeight, narrow = fullW <= 860;
    /* na telefonie liczone w połowie rozdzielczości (4 razy mniej pikseli) i rozciągane przez CSS; prążki są tam i tak słabsze */
    const k = narrow ? 2 : 1, W = Math.ceil(fullW / k), H = Math.ceil(fullH / k);
    field.width = W; field.height = H;
    const ctx = field.getContext("2d"), img = ctx.createImageData(W, H);
    const spots = dots.map(([px, py, z, s]) => [(px * fullW) / k, (py * fullH) / k, z / (k * k), s / k]);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let v = 0;
      for (const [cx, cy, z, s] of spots) {
        const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy;
        if (r2 < 9 * s * s) v += Math.cos((Math.PI * r2) / z) * Math.exp(-r2 / (2 * s * s));
      }
      /* po lewej stoi tekst, więc prążki tam gasną; na telefonie są wszędzie słabsze */
      const u = Math.min(1, Math.max(0, (x / W - 0.38) / 0.35)), fade = narrow ? 0.55 : u * u * (3 - 2 * u);
      const i = 4 * (y * W + x), up = v > 0;
      img.data[i] = up ? 130 : 0; img.data[i + 1] = up ? 215 : 0; img.data[i + 2] = up ? 245 : 0;
      img.data[i + 3] = Math.min(1, Math.abs(v)) * fade * (up ? LIGHT : DARK);
    }
    ctx.putImageData(img, 0, 0);
  }

  let drawn = "", waiting = 0, painted = false;
  new ResizeObserver(() => {
    const size = hero.offsetWidth + "x" + hero.offsetHeight;
    if (size === drawn) return;
    drawn = size;
    clearTimeout(waiting);
    /* pierwsze rysowanie w wolnej chwili, żeby nie blokować startu strony */
    const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 300);
    const first = () => (document.readyState === "complete" ? idle(draw) : addEventListener("load", () => idle(draw), { once: true }));
    waiting = setTimeout(() => (painted ? draw() : first()), painted ? 150 : 0);
    painted = true;
  }).observe(hero);
})();
