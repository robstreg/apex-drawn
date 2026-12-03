/* ==========================================================
   APEX DRAWN - ELENCO DELLE STAGIONI
   Qui dici al sito quali stagioni esistono e quale si apre di default.
   ========================================================== */

/* Le stagioni. "dati" e' il nome del blocco dentro il file dei dati:
   - Stagione 1 -> data.js      (window.APEX)
   - Stagione 2 -> data-s2.js   (window.APEX_S2)
   "cartella" e' dove stanno foto dei GP, giornale e foto dei piloti di quella stagione
   (per la Stagione 1 e' vuota: usa le cartelle foto, giornale, piloti di sempre).
   "tema" e' il file di stile della stagione. */
window.STAGIONI = [
  { id: 1, nome: "Stagione 1", dati: "APEX" },
  { id: 2, nome: "Stagione 2", dati: "APEX_S2", cartella: "s2/", tema: "tema-s2.css", coloreBrowser: "#07050f" }
];

/* La stagione che si apre quando qualcuno entra nel sito (numero).
   Quando parte la Stagione 2, cambia 1 in 2. */
window.STAGIONE_CORRENTE = 2;

/* Nomi personalizzati di menu e titoli. A sinistra il nome originale (tutto minuscolo),
   a destra quello che vuoi tu. Togli le // davanti alle righe che vuoi usare.
   Cosi' non li perdi quando aggiorni app.js. */
window.ETICHETTE = {
   "driver standings": "Classifica piloti",
  "constructor standings": "Classifica costruttori",
  // "teams": "Squadre",
  "race results": "Risultati gare",
  "statistics": "Statistiche",
  "calendar": "Calendario",
};

/* NOMI NUOVI: a sinistra il nick fisso (resta nei dati), a destra quello mostrato. */
window.NICK_NUOVI = { 2: { "BatSciscio1": "ayrtonshish (ex Bat\u200BSciscio1)" } };

(function () {
  var s = Number(new URLSearchParams(location.search).get("s")) || window.STAGIONE_CORRENTE;
  var mappa = window.NICK_NUOVI[s];
  if (!mappa) return;
  function cambia(t) {
    for (var k in mappa) t = t.split(k).join(mappa[k]);
    return t;
  }
  function testo(n) {
    var p = n.parentNode;
    if (p && (p.nodeName === "SCRIPT" || p.nodeName === "TEXTAREA")) return;
    if (p && p.nodeName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent);
    var v = cambia(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
  function scorri(n) {
    if (n.nodeType === 3) return testo(n);
    var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), x, lista = [];
    while ((x = w.nextNode())) lista.push(x);
    lista.forEach(testo);
  }
  new MutationObserver(function (m) {
    m.forEach(function (r) {
      if (r.type === "characterData") testo(r.target);
      else r.addedNodes.forEach(scorri);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  var scrivi = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (t) {
    var a = Array.prototype.slice.call(arguments);
    a[0] = cambia(String(t));
    return scrivi.apply(this, a);
  };
})();
