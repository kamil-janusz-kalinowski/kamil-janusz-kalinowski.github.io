/* Wybór języka: ?lang= z adresu, potem zapamiętany wybór, potem język przeglądarki, na końcu angielski.
   Wczytywany jest tylko jeden plik lang/<kod>.js. Nowy język: plik w lang/ i wpis na tej liście. */
(function () {
  const all = window.LANG_LIST = { pl: { code: "pl", native: "Polski" }, en: { code: "en", native: "English" }, de: { code: "de", native: "Deutsch" }, fr: { code: "fr", native: "Français" }, es: { code: "es", native: "Español" }, it: { code: "it", native: "Italiano" }, zh: { code: "zh-CN", native: "中文" }, ja: { code: "ja", native: "日本語" } };
  const known = (code) => {
    const key = String(code || "").toLowerCase().split("-")[0];
    return all[key] ? key : null;
  };
  let saved = null;
  try { saved = localStorage.getItem("jezyk"); } catch (e) { /* bez pamięci też działa */ }
  const asked = new URLSearchParams(location.search).get("lang");
  const browser = (navigator.languages || [navigator.language]).map(known).find(Boolean);
  const key = window.LANG_KEY = known(asked) || known(saved) || browser || "en";
  /* ten sam znacznik wersji co przy tym skrypcie; następne skrypty czekają, aż plik języka się wykona */
  const version = (document.currentScript.src.split("?")[1] || "");
  document.write('<script src="lang/' + key + ".js" + (version ? "?" + version : "") + '"></scr' + 'ipt><script>window.LANG = window.LANGS[window.LANG_KEY];</scr' + "ipt>");
})();
