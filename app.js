(function () {
  const D = window.DATA, L = window.LANG, ui = L.ui, V = window.VIZ;
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(D.items.map((i) => [i.id, i]));
  const pubById = Object.fromEntries(D.pubs.map((p) => [p.id, p]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 860px)");
  const state = { selected: null };

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "onclick" || k === "onerror") node.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) node.setAttribute(k, v);
    }
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  }
  const out = (url, text, attrs) => el("a", Object.assign({ href: url, target: "_blank", rel: "noopener" }, attrs), text);
  const pubUrl = (p) => p.url || "https://doi.org/" + p.doi;
  /* języki o innym zapisie dat i list podają w ui własne date, yearOnly, join, listSep i meta */
  const nice = (s) => { const [y, m] = s.split("-").map(Number); return ui.date ? ui.date(y, m) : `${ui.months[m - 1]} ${y}`; };
  function period(item) {
    if (item.yearOnly) return ui.yearOnly ? ui.yearOnly(item.from.slice(0, 4)) : item.from.slice(0, 4);
    if (item.from === item.to) return nice(item.from);
    return `${nice(item.from)} – ${item.to ? nice(item.to) : ui.today}`;
  }
  const mark = (lane) => el("span", { class: "mark lane-" + lane, "aria-hidden": "true" });
  /* miesiące liczone jedną liczbą; wpis bez końca trwa do dziś */
  const month = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + m - 1; };
  const now = new Date(), thisMonth = now.getFullYear() * 12 + now.getMonth();
  const end = (item) => (item.to ? month(item.to) : thisMonth);
  const length = (item) => end(item) - month(item.from) + 1;
  /* „2 lata 2 mies.”, przy datach przybliżonych z „ok.”; pojedynczy miesiąc nie ma czasu trwania */
  function duration(item) {
    const n = length(item);
    if (n < 2) return "";
    const y = Math.floor(n / 12), m = n % 12;
    return [item.approx ? ui.about : "", y ? ui.nYears(y) : "", m ? ui.nMonths(m) : ""].filter(Boolean).join(ui.join ?? " ");
  }

  /* teksty stałe */
  document.documentElement.lang = L.code;
  document.title = ui.docTitle;
  document.querySelectorAll("[data-t]").forEach((n) => (n.textContent = ui[n.dataset.t]));
  document.querySelectorAll("[data-alt]").forEach((n) => (n.alt = ui[n.dataset.alt]));
  document.querySelectorAll("[data-label]").forEach((n) => n.setAttribute("aria-label", ui[n.dataset.label]));
  document.querySelectorAll(".contact-list").forEach((list) =>
    list.append(...D.contact.map(([label, url]) => el("li", null, out(url, label)))));

  /* przycisk zatrzymujący animacje; wybór zostaje w przeglądarce */
  let moving = true;
  try { moving = localStorage.getItem("animacje") !== "stop"; } catch (e) { /* bez pamięci też działa */ }
  function setMotion(on) {
    moving = on;
    V.play(on);
    $("motion").textContent = on ? ui.motionStop : ui.motionStart;
    try { localStorage.setItem("animacje", on ? "gra" : "stop"); } catch (e) { /* jw. */ }
  }
  setMotion(moving);
  $("motion").addEventListener("click", () => setMotion(!moving));

  /* wybór języka: zapamiętany i widoczny w adresie, więc link w danym języku można komuś wysłać */
  /* flagi rysowane w SVG, bo Windows nie ma flag w emoji; angielski = flaga brytyjska */
  const star = (x, y, r) => { const p = []; for (let n = 0; n < 10; n++) { const a = -Math.PI / 2 + n * Math.PI / 5, q = n % 2 ? r * 0.4 : r; p.push((x + q * Math.cos(a)).toFixed(2) + "," + (y + q * Math.sin(a)).toFixed(2)); } return `<polygon points="${p.join(" ")}" fill="#ffde00"/>`; };
  const bands = (colors, across) => colors.map((c, n) => across
    ? `<rect y="${(n * 20) / colors.length}" width="30" height="${20 / colors.length}" fill="${c}"/>`
    : `<rect x="${(n * 30) / colors.length}" width="${30 / colors.length}" height="20" fill="${c}"/>`).join("");
  const FLAGS = {
    pl: ["0 0 30 20", bands(["#fff", "#dc143c"], true)],
    en: ["0 0 60 30", '<clipPath id="uj"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#uj)" stroke="#c8102e" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/>'],
    de: ["0 0 30 20", bands(["#000", "#dd0000", "#ffce00"], true)],
    fr: ["0 0 30 20", bands(["#0055a4", "#fff", "#ef4135"])],
    es: ["0 0 30 20", '<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>'],
    it: ["0 0 30 20", bands(["#009246", "#fff", "#ce2b37"])],
    zh: ["0 0 30 20", '<rect width="30" height="20" fill="#de2910"/>' + star(5, 5, 3) + star(10, 2, 1) + star(12, 4, 1) + star(12, 7, 1) + star(10, 9, 1)],
    ja: ["0 0 30 20", '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>']
  };
  function flag(key) {
    const box = el("span", { class: "flag", "aria-hidden": "true" });
    box.innerHTML = `<svg viewBox="${FLAGS[key][0]}" preserveAspectRatio="xMidYMid slice">${FLAGS[key][1]}</svg>`;
    return box;
  }
  const address = (key) => { const url = new URL(location.href); url.searchParams.set("lang", key); return url.href; };
  $("lang").append(
    el("summary", { "aria-label": ui.langLabel }, flag(window.LANG_KEY), window.LANG_LIST[window.LANG_KEY].native),
    el("ul", null, Object.entries(window.LANG_LIST).map(([key, l]) => el("li", null,
      el("a", { href: address(key), lang: l.code, hreflang: l.code, "aria-current": key === window.LANG_KEY ? "true" : null,
        onclick: () => { try { localStorage.setItem("jezyk", key); } catch (err) { /* jw. */ } } }, flag(key), l.native)))));
  document.addEventListener("click", (e) => { if (!$("lang").contains(e.target)) $("lang").open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("lang").open = false; });
  document.querySelector('meta[name="description"]').content = ui.metaDesc;

  /* nagłówek w stylu CV */
  $("skills").append(...D.skills.map((key) => {
    const [name, words] = L.skills[key];
    return el("div", null, el("dt", null, name), el("dd", null, words));
  }));
  /* kolejność w plikach językowych: polski, angielski */
  $("languages").append(...L.languages.map(([name, level], n) => el("div", null, el("dt", null, flag(["pl", "en"][n]), name), el("dd", null, level))));
  /* doświadczenie i wykształcenie mają ten sam wiersz: okres z czasem trwania, a obok nazwa, miejsce i jedno zdanie.
     Nazwa prowadzi do karty tego wpisu na osi czasu */
  const row = (e) => el("li", null, el("span", { class: "when" }, e.when, el("small", null, duration(byId[e.item]))),
    el("div", null, el("button", { type: "button", class: "to-card", title: ui.timelineTitle, onclick: () => showOnTimeline(e.item) }, e.title), el("span", null, e.field), el("span", { class: "detail" }, e.detail)));
  $("experience").append(...L.experience.map(row));
  $("education").append(...L.education.map(row));
  $("courses").append(...L.courses.map((c) => el("li", null, c)));

  /* źródło grafiki z linkami */
  function credit(key) {
    const source = D.sources[key];
    const parts = [L.viz.credit[key] + " (", out(source.url, ui.source)];
    if (source.license) parts.push(", ", out(source.license[1], ui.license));
    return parts.concat(")");
  }

  /* publikacje: liczby, obrazy prac z przypiętymi artykułami, pod spodem konferencyjne */
  const paper = (p, topic) => el("li", null, out(pubUrl(p),
    [`${p.short} ${p.year}`, topic ? el("span", null, topic) : null, p.first ? el("b", null, ui.firstAuthor) : null],
    { class: "paper", title: p.title + (p.first ? ` (${ui.pubsLegend})` : "") }));
  const conference = D.pubs.filter((p) => p.conf);
  $("pubs-journals").textContent = D.pubs.length - conference.length;
  $("pubs-conf").textContent = "+" + conference.length;
  $("conf-list").append(...conference.map((p) => paper(p, L.pubTopics[p.id])));

  D.overview.forEach((o, n) => {
    const [name, line, note] = L.tiles[o.viz];
    const canvas = el("canvas", { "aria-hidden": "true" });
    $("tiles").append(el("div", { class: "work" },
      el("button", { type: "button", class: "tile", onclick: () => showOnTimeline(o.item) },
        canvas, el("strong", null, name), el("span", null, line), note ? el("small", null, note) : null),
      el("ul", { class: "papers" }, o.pubs.map((id) => paper(pubById[id])))));
    const li = D.sources[o.viz] ? el("li", null, el("strong", null, name + ": "), credit(o.viz)) : null;
    if (li) $("credits").append(li);
    /* ryciny spoza repozytorium: bez pliku nie ma czego podpisywać (wiadomo dopiero, gdy kafelek zbliży się do ekranu) */
    V.mount(canvas, o.viz, { quiet: true, phase: (n * 0.37) % 1, onMissing: () => { if (li && V.films[o.viz]) li.remove(); } });
  });

  /* oś czasu: pozioma, w stałej skali i przewijana w bok. Kolejne lata ją wydłużają, niczego nie ściskają,
     a równoległe wpisy widać obok siebie. W każdej grupie wpisy układają się w tory tak, by na siebie
     nie nachodziły. Panel ze szczegółami leży pod osią */
  const MONTH = 12; /* piksele na miesiąc */
  const panel = $("panel"), scroller = $("tl-scroll"), axis = $("timeline");
  const chrono = D.items.slice().sort((a, b) => b.from.localeCompare(a.from)).reverse();
  const buttons = new Map();
  const firstYear = Math.floor(Math.min(...D.items.map((i) => month(i.from))) / 12);
  const lastYear = Math.floor(Math.max(thisMonth, ...D.items.map(end)) / 12);
  const x = (m) => (m - firstYear * 12) * MONTH;

  function entry(item) {
    const title = L.items[item.id].title, time = duration(item), point = length(item) < 2;
    const b = el("button", {
      type: "button", class: "entry", "data-id": item.id, onclick: () => select(item.id),
      title: `${title}, ${period(item)}`, "aria-label": [title, period(item), time].filter(Boolean).join(", ")
    },
      el("span", { class: "label" }, el("span", { class: "name" }, L.axis[item.id]), time ? el("small", null, time) : null),
      el("span", { class: point ? "bar point" : item.to ? "bar" : "bar ongoing", style: !point && `width: ${length(item) * MONTH}px` }));
    buttons.set(item.id, b);
    return el("li", { style: `left: ${x(month(item.from))}px` }, b);
  }
  function renderTimeline() {
    axis.append(
      el("div", { class: "axis", "aria-hidden": "true" },
        Array.from({ length: lastYear - firstYear + 1 }, (_, k) =>
          el("span", { style: `left: ${k * 12 * MONTH}px; width: ${12 * MONTH}px` }, String(firstYear + k))),
        el("span", { class: "now", style: `left: ${x(thisMonth + 0.5)}px` })),
      ...D.lanes.map((lane) => el("div", { class: "group" },
        el("h3", null, mark(lane), el("span", null, L.lanes[lane])),
        el("ol", { class: "lanes" }, chrono.filter((i) => i.lane === lane).map(entry),
          el("li", { class: "now", "aria-hidden": "true", style: `left: ${x(thisMonth + 0.5)}px` })))));
    renderPanel();
  }
  /* tory: wpis trafia do pierwszego, w którym poprzedni już się skończył (liczy się też długość napisu) */
  let labels = [];
  function arrange() {
    const row = narrow.matches ? 44 : 30;
    let width = x((lastYear + 1) * 12);
    labels = [];
    /* najpierw wszystkie pomiary, potem wszystkie zmiany stylu: przeglądarka przelicza układ raz, a nie przy każdym wpisie */
    const lists = [...axis.querySelectorAll(".lanes")].map((list) => ({
      list, items: [...list.querySelectorAll("li:not(.now)")].map((li) => {
        const label = li.querySelector(".label"), bar = li.querySelector(".bar");
        return { li, label, left: li.offsetLeft, size: li.offsetWidth, text: label.offsetWidth, bar: bar.offsetWidth };
      })
    }));
    lists.forEach(({ list, items }) => {
      const taken = [], last = [];
      items.forEach((m) => {
        const left = m.left, right = left + m.size;
        let n = taken.findIndex((r) => r + 14 <= left);
        if (n < 0) n = taken.length;
        taken[n] = right;
        m.li.style.top = `${n * row + 3}px`;
        width = Math.max(width, right + 16);
        /* miejsce na napis: do następnego wpisu w tym samym torze */
        const info = { label: m.label, left, slack: m.size - m.text, bar: m.bar, room: Infinity };
        if (last[n]) last[n].room = left - last[n].right - 14;
        info.right = right;
        last[n] = info;
        labels.push(info);
      });
      list.style.height = `${taken.length * row + 4}px`;
    });
    axis.style.setProperty("--span", `${width}px`);
    slide();
  }
  /* napis jedzie za widocznym fragmentem paska, więc długi wpis nie traci nazwy po przewinięciu. Gdy z paska
     zostaje końcówka, napis wychodzi za jego koniec, o ile w torze jest wolne miejsce; nie odjeżdża dalej
     niż ostatnie 24 px paska */
  function slide() {
    const edge = scroller.scrollLeft + 6;
    for (const l of labels) {
      const by = Math.max(0, Math.min(edge - l.left, l.bar - 24, l.slack + l.room));
      l.label.style.transform = by ? `translateX(${Math.round(by)}px)` : "";
    }
  }

  /* przewija oś w bok tak, żeby wpis był widoczny (nazwy grup po lewej go nie zasłaniają) */
  function reveal(id, smooth) {
    const r = buttons.get(id).getBoundingClientRect(), box = scroller.getBoundingClientRect();
    const names = narrow.matches ? 0 : axis.querySelector(".group h3").offsetWidth;
    const toStart = r.left - box.left - names - 24;
    /* wpis szerszy niż okno osi zostaje pokazany od początku */
    const by = r.left < box.left + names + 8 ? toStart : r.right > box.right - 8 ? Math.min(toStart, r.right - box.right + 24) : 0;
    if (by) scroller.scrollBy({ left: by, behavior: smooth && !calm.matches ? "smooth" : "auto" });
  }
  function edges() {
    $("tl-prev").disabled = scroller.scrollLeft < 2;
    $("tl-next").disabled = scroller.scrollLeft > scroller.scrollWidth - scroller.clientWidth - 2;
  }
  [["tl-prev", -1], ["tl-next", 1]].forEach(([id, way]) => $(id).addEventListener("click", () =>
    scroller.scrollBy({ left: way * scroller.clientWidth * 0.6, behavior: calm.matches ? "auto" : "smooth" })));
  scroller.addEventListener("scroll", () => { edges(); slide(); }, { passive: true });
  /* przeciąganie myszą; na ekranie dotykowym przewijanie działa samo */
  let drag = null, dragged = false;
  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: scroller.scrollLeft };
    dragged = false;
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 5) dragged = true;
    if (dragged) { scroller.classList.add("dragging"); scroller.scrollLeft = drag.left - (e.clientX - drag.x); }
  });
  addEventListener("pointerup", () => { drag = null; scroller.classList.remove("dragging"); });
  /* puszczenie przycisku po przeciągnięciu nie jest kliknięciem we wpis */
  scroller.addEventListener("click", (e) => { if (dragged && e.detail) { e.stopPropagation(); dragged = false; } }, true);

  /* wizualizacja w panelu: animacja z podpisem albo zdjęcie; przy dwóch animacjach przełącznik */
  function figure(id, label) {
    const canvas = el("canvas", { role: "img", "aria-label": label });
    const step = el("p", { class: "step" }), source = el("p", { class: "credit" });
    V.mount(canvas, id, {
      onInfo: (info) => {
        step.textContent = info.step;
        step.hidden = !info.step;
        const parts = info.step || (V.list[id] && V.list[id].card) ? [] : [ui.illustration + " "];
        if (info.source && D.sources[info.source]) parts.push(...credit(info.source));
        source.replaceChildren(...parts);
      }
    });
    return el("figure", null, canvas, el("figcaption", null, step, source));
  }
  function visual(item) {
    const title = L.items[item.id].title;
    if (item.photo) return el("figure", null, el("img", { class: "photo-vis", loading: "lazy", decoding: "async", src: item.photo, alt: item.photoAlt ? ui[item.photoAlt] : title }));
    const box = el("div", { class: "visual" }, figure(item.vis[0], title));
    if (item.vis.length > 1) {
      const tabs = el("div", { class: "tabs", role: "group" }, item.vis.map((id, n) =>
        el("button", {
          type: "button", "aria-pressed": String(n === 0),
          onclick: (e) => {
            tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
            box.replaceChild(figure(id, title), box.firstChild);
          }
        }, L.tiles[id][0])));
      box.append(tabs);
    }
    return box;
  }

  /* Karta wpisu. Górny blok jest wspólny (rodzaj, tytuł, miejsce i czas, jedno zdanie, najwyżej 3 liczby),
     niżej pola zależne od rodzaju wpisu, opisane w lang/pl.js przy items. Metody i technologie pokazują się
     tylko przy projektach i pracy. Nagłówki pól: card w pliku języka, a gdy go brak, angielskie.
     Język bez rozbudowanych pól (lead) pokazuje dawny krótki opis (text). */
  const C = L.card;
  const quote = (s) => (C.quote ? C.quote(s) : `“${s}”`);
  function related(item) {
    return (D.related[item.id] || []).filter((id) => byId[id]).map((id) =>
      el("li", null, el("button", { type: "button", class: "jump", onclick: () => select(id) }, mark(byId[id].lane), L.axis[id])));
  }
  function renderPanel() {
    const item = byId[state.selected], t = L.items[item.id], lane = item.lane;
    const linked = new Set(D.related[item.id] || []);
    buttons.forEach((b, id) => {
      b.setAttribute("aria-current", String(id === state.selected));
      b.classList.toggle("related", linked.has(id));
    });
    const links = [
      ...(item.pubs || []).map((id) => { const p = pubById[id]; return el("li", null, out(pubUrl(p), `${p.short} ${p.year}`, { title: p.title })); }),
      ...(item.links || []).map(([label, url]) => el("li", null, out(url, label)))
    ];
    const h4 = (text) => el("h4", null, text);
    const list = (rows, cls) => el("ul", { class: cls }, rows.map((r) => el("li", null, r)));
    const e = t.event || {};
    const body = [
      el("p", { class: "kind" }, mark(lane), e.type || L.lanes[lane]),
      el("h3", null, t.title),
      el("p", { class: "meta" }, ui.meta ? ui.meta(t.place, period(item), duration(item)) : `${t.place}, ${period(item)}${duration(item) ? ` (${duration(item)})` : ""}`),
      el("p", { class: t.lead ? "lead" : null }, t.lead || t.text),
      t.facts ? el("dl", { class: "facts" }, t.facts.map(([value, label]) => el("div", null, el("dt", null, value), el("dd", null, label)))) : null,
      e.name ? el("p", { class: "event" }, e.name, e.date ? el("small", null, e.date) : null) : null,
      e.title ? [h4(C.title), el("p", { class: "cite" }, quote(e.title))] : null,
      t.thesis ? [h4(C.thesis), el("p", { class: "cite" }, t.thesis.title ? quote(t.thesis.title) : null,
        t.thesis.about ? el("span", null, t.thesis.about) : null,
        el("small", null, `${C.supervisor}: ${t.thesis.supervisor}`))] : null,
      t.problem ? [h4(C.problem), el("p", null, t.problem)] : null,
      t.role ? [h4(C.role[lane] || C.role.project), list(t.role, "did")] : null,
      t.learned ? [h4(C.learned), list(t.learned, "did")] : null,
      links.length ? [h4(ui.links), el("ul", { class: "chips links" }, links)] : null
    ];
    const jumps = related(item);
    if (jumps.length) body.push(h4(C.related[lane]), el("ul", { class: "chips related-list" }, jumps));
    const tags = t.tags || t.skills;
    if ((lane === "project" || lane === "work") && tags && tags.length)
      body.push(el("p", { class: "tags" }, el("strong", null, C.tags[lane]), " ", tags.join(" · ")));
    /* „Jak to działa” leży pod animacją, bo opisuje to, co na niej widać; program studiów też po lewej,
       żeby obie kolumny miały podobną wysokość */
    panel.replaceChildren(
      el("div", { class: "left" }, visual(item),
        t.how ? el("details", { class: "how" }, el("summary", null, C.how), el("ol", null, t.how.map((r) => el("li", null, r)))) : null,
        t.program ? el("details", { class: "program", open: "" },
        el("summary", null, t.program.title),
        el("dl", null, t.program.groups.map(([name, courses]) => el("div", null, el("dt", null, name), el("dd", null, courses)))),
        t.program.note ? el("p", { class: "note" }, t.program.note) : null) : null),
      el("div", { class: "body" }, ...body));
  }

  function select(id) {
    if (id === state.selected) return;
    state.selected = id;
    renderPanel();
    reveal(id, true);
    /* na telefonie panel pod osią może być poza ekranem */
    if (narrow.matches) panel.scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  }

  function showOnTimeline(id) {
    state.selected = id;
    renderPanel();
    reveal(id, false);
    buttons.get(id).focus({ preventScroll: true });
    $("timeline-section").scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
  }

  /* strzałki w lewo i w prawo: poprzedni i następny wpis w kolejności rozpoczęcia */
  axis.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const current = e.target.closest("button[data-id]");
    if (!step || !current) return;
    const next = chrono[chrono.findIndex((i) => i.id === current.dataset.id) + step];
    e.preventDefault();
    if (!next) return;
    select(next.id);
    buttons.get(next.id).focus({ preventScroll: true });
    buttons.get(next.id).scrollIntoView({ block: "nearest", inline: "nearest" });
    reveal(next.id, false);
  });

  /* na start: ostatnio rozpoczęta praca w QCI i prawy koniec osi, czyli teraz */
  state.selected = D.items.filter((i) => i.lane === D.lanes[0]).sort((a, b) => end(b) - end(a) || month(b.from) - month(a.from))[0].id;
  renderTimeline();
  const fit = () => { arrange(); scroller.scrollLeft = scroller.scrollWidth; edges(); };
  fit();
  document.fonts.ready.then(fit);
  narrow.addEventListener("change", fit);
  addEventListener("resize", edges);
})();
