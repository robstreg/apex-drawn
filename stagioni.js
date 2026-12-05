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
window.NICK_NUOVI = { 2: { "BatSciscio1": "ayrtonshish" } };

(function () {
  var s = Number(new URLSearchParams(location.search).get("s")) || window.STAGIONE_CORRENTE;
  var mappa = window.NICK_NUOVI[s];
  if (!mappa || location.pathname.indexOf("aggiungi-gp") >= 0) return;
  function cambia(t) {
    for (var k in mappa) t = t.split(k).join(mappa[k]);
    return t;
  }
  function testo(n) {
    var p = n.parentNode;
    if (p && (p.nodeName === "SCRIPT" || p.nodeName === "TEXTAREA")) return;
    if (p && p.nodeName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent);
    var v = cambia(n.nodeValue);
    if (v === n.nodeValue) return;     
    n.nodeValue = v;    
   if (!p || p.namespaceURI !== "http://www.w3.org/1999/xhtml" || p.nodeName === "OPTION" || p.nodeName === "TITLE") return;    
   for (var k in mappa) {      
      var i = v.indexOf(mappa[k]);      
      if (i < 0) continue;   
      var resto = n.splitText(i + mappa[k].length);    
      var ex = document.createElement("span");    
      ex.textContent = " ex " + k.slice(0, 1) + "\u200B" + k.slice(1);  
      ex.style.cssText = "font-size:max(11px,.55em);color:#8e97aa;font-weight:500;font-style:normal;text-transform:none;white-space:nowrap";     
      p.insertBefore(ex, resto);   
      break;     }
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
