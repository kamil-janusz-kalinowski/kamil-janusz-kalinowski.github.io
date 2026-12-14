/* Wybór języka, po wczytaniu wszystkich plików lang/<kod>.js: ?lang= z adresu, potem zapamiętany
   wybór, potem język przeglądarki, na końcu angielski. */
(function () {
  const all = window.LANGS;
  const known = (code) => {
    const key = String(code || "").toLowerCase().split("-")[0];
    return all[key] ? key : null;
  };
  let saved = null;
  try { saved = localStorage.getItem("jezyk"); } catch (e) { /* bez pamięci też działa */ }
  const asked = new URLSearchParams(location.search).get("lang");
  const browser = (navigator.languages || [navigator.language]).map(known).find(Boolean);
  window.LANG_KEY = known(asked) || known(saved) || browser || "en";
  window.LANG = all[window.LANG_KEY];
})();
