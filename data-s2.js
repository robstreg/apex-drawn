/* ==========================================================
   APEX DRAWN - STAGIONE 2
   Per ora e' solo l'annuncio ("stay tuned"). Quando squadre e piloti sono decisi:
   1. compila "squadre" e "piloti" qui sotto;
   2. in stagioni.js cambia STAGIONE_CORRENTE da 1 a 2 (se vuoi aprire il sito su questa stagione).
   Finche' "piloti" e' vuoto il sito mostra la pagina "stay tuned".
   Dopo ogni GP si aggiorna come nella Stagione 1 (blocco "risultati").
   Foto dei GP, giornale e piloti vanno nelle cartelle s2/foto, s2/giornale, s2/piloti.
   ========================================================== */

window.APEX_S2 = {
  nome: "APEX DRAWN",
  sottotitolo: "Stagione 2",

  /* Pagina di annuncio. "data" e' facoltativa (AAAA-MM-GG): se la scrivi compare il conto alla rovescia. */
  annuncio: {
    titolo: "Il campionato con più concorrenti della storia",
    testo: "Stay tuned",
    data: "",
    posti: 20
  },

  gare: 6,
  giriProve: 3,
  giriGara: 7,
 alias: { "IMMENSO": "Titanos", "FMUR": "Franmura"},
 punti: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
  validi: 6,
   grigliaDaQualifica: true,

  /* Squadre: { id: "sigla-breve", nome: "Nome", sigla: "NN", colore: "#rrggbb", logo: "s2/logos/nome.png" } */
  squadre: [
    { id: "nj",     nome: "NJ Racing",            sigla: "NJ", colore: "#2f7bff", logo: "logos/nj-racing.png" },
    { id: "mdr",    nome: "Moka Drink Racing",    sigla: "MR", colore: "#291b06", logo: "s2/logos/mokadrink-racing.png" },
    { id: "bt",    nome: "Battle Titans",         sigla: "BT", colore: "#ff3d3d", logo: "s2/logos/battle_titans.png" },
    { id: "eagle",  nome: "Italia Eagle",        sigla: "IE", colore: "#25c46a", logo: "logos/italia-eagle.png" },
     { id: "lion",   nome: "Royal Lion",     sigla: "RL", colore: "#ffc61a", logo: "logos/royal-lion.png" },
  ],

  /* Piloti: { nick: "Nickname", squadra: "id-della-squadra" } */
  piloti: [ 
    { nick: "Nihholo",       squadra: "nj" },
    { nick: "Jarjtodt81",    squadra: "nj" },
    { nick: "Risorto",       squadra: "lion" },
    { nick: "Giusmacher22",   squadra: "lion" },
    { nick: "RobstregMN",    squadra: "mdr" },
    { nick: "BatSciscio1",   squadra: "bt" },
    { nick: "SaettaMcFabri", squadra: "eagle" },
    { nick: "Patabomber",    squadra: "eagle" },
     { nick: "Franmura",    squadra: "mdr" },
     { nick: "Titanos",    squadra: "bt" }
          ],

  calendario: [
    { n: 1,  nome: "GP 1",  circuito: "GP rubato", data: "09-12-2026" },
    { n: 2,  nome: "GP 2",  circuito: "", data: "" },
    { n: 3,  nome: "GP 3",  circuito: "", data: "" },
    { n: 4,  nome: "GP 4",  circuito: "", data: "" },
    { n: 5,  nome: "GP 5",  circuito: "", data: "" },
    { n: 6,  nome: "GP 6",  circuito: "", data: "" },
  ],

 /* qualifiche: { circuito: "", data: "", nota: "", risultati: [] }, */
   giornale: [
     { n: 1, data: "2026-12-04", titolo: "La grande rivoluzione" },
      { n: 12, data: "2026-12-23", titolo: "La grande fine?" },
    // { n: 1, data: "2026-11-02", titolo: "Il grande inizio" },
  ],
  commenti: { url: "" },
  musica: { file: "musica/s2song.mp3", titolo: "The Chemical Brothers-Hey Boy Hey Girl" },
  /* QUOTE (gettoni virtuali). storico: usa anche i tempi della stagione 1.      stima: per chi non ha tempi, distacco medio in % dal vincitore (0 = come il vincitore). */   quote: { attiva: true, gp: 0, chiusura: "", tempoVincitore: 0, margine: 30, minLegs: 3, maxLegs: 5, maxGiocate: 1, quotaMax: 25, stakeMax: 10, vincitaMax: 250, stakeDef: 10,     storico: "APEX", storicoGiri: 5, stima: { "Franmura": 6, "Titanos": 6 } },
  risultati: {
         1: {
      griglia: ["Nihholo", "RobstregMN", "Franmura", "Risorto", "Titanos", "BatSciscio1", "Patabomber", "Jarjtodt81", "SaettaMcFabri", "Giusmacher22"],
      giroVeloce: null,
      pole: "Nihholo",
      arrivo: [
        ["Nihholo", "8:45,015"],
        ["RobstregMN", "+18,178"],
        ["Franmura", "+25,702"],
        ["Risorto", "+29,922"],
        ["Patabomber", "+43,262"],
        ["Jarjtodt81", "+48,696"],
        ["Titanos", "+59,863"],
        ["SaettaMcFabri", "+60,737"],
        ["BatSciscio1", "+61,606"],
        ["Giusmacher22", "+83,876"]
      ]
          },
       2: {
      griglia: ["Nihholo", "RobstregMN", "Titanos", "Jarjtodt81", "BatSciscio1", "Risorto", "SaettaMcFabri", "Franmura", "Patabomber", "Giusmacher22"],
      giroVeloce: null,
      pole: "Nihholo",
      arrivo: [
        ["Nihholo", "10:38,034"],
        ["RobstregMN", "+12,606"],
        ["Franmura", "+31,298"],
        ["Risorto", "+33,131"],
        ["BatSciscio1", "+40,179"],
        ["Jarjtodt81", "+50,908"],
        ["Titanos", "+71,615"],
        ["SaettaMcFabri", "", "DNF"],
        ["Giusmacher22", "", "DNF"],
        ["Patabomber", "", "DNF"]
      ]
   
    },
         3: {
      griglia: ["Nihholo", "Jarjtodt81", "Franmura", "Titanos", "Risorto", "BatSciscio1", "RobstregMN", "SaettaMcFabri"],
      giroVeloce: { pilota: "Nihholo", tempo: "" },
      pole: "",
      arrivo: [
        ["Nihholo", "10:19,347"],
        ["Risorto", "+20,613"],
        ["Jarjtodt81", "+32,404"],
        ["SaettaMcFabri", "+35,364"],
        ["RobstregMN", "+37,195"],
        ["Franmura", "+39,729"],
        ["Titanos", "+50,975"],
        ["BatSciscio1", "+58,301"]
      ]
    },
         4: {
      griglia: ["Nihholo", "Risorto", "Jarjtodt81", "RobstregMN", "SaettaMcFabri", "Franmura", "BatSciscio1", "Patabomber"],
      giroVeloce: null,
      pole: "",
      arrivo: [
        ["Nihholo", "11.08,860"],
        ["Risorto", "+10,007"],
        ["RobstregMN", "+43,358"],
        ["BatSciscio1", "+60,405"],
        ["Jarjtodt81", "+61,990"],
        ["Franmura", "+67,209"],
        ["SaettaMcFabri", "+100"],
        ["Patabomber", "+101"]
      ]
    },
         5: {
      griglia: ["Nihholo", "Jarjtodt81", "Risorto", "RobstregMN", "BatSciscio1", "Franmura", "Titanos", "Patabomber"],
      giroVeloce: { pilota: "RobstregMN", tempo: "1:37.974" },
      pole: "Nihholo",
      arrivo: [
        ["Nihholo", "10:09,777"],
        ["Risorto", "+6,429"],
        ["RobstregMN", "+7,223"],
        ["Jarjtodt81", "+37,736"],
        ["BatSciscio1", "+39,214"],
        ["Franmura", "+43,353"],
        ["Titanos", "+60,828"],
        ["Patabomber", "+70,187"]
      ]
    },
         6: {
      griglia: ["Nihholo", "Franmura", "Risorto", "SaettaMcFabri", "RobstregMN", "BatSciscio1", "Titanos", "Jarjtodt81"],
      giroVeloce: { pilota: "Nihholo", tempo: "1:18,879" },
      pole: "Nihholo",
      arrivo: [
        ["Risorto", "10:10,652"],
        ["Nihholo", "+1,992"],
        ["RobstregMN", "+8,330"],
        ["BatSciscio1", "+39,467"],
        ["Titanos", "+45,635"],
        ["SaettaMcFabri", "+51,030"],
        ["Franmura", "+61,534"],
        ["Jarjtodt81", "", "DNF"]
      ]
    },
  },
  penalita: [],

  regolamento: [
    { titolo: "Formato", righe: [
      "Il campionato si corre su 6 Gran Premi.",
          "Ogni GP ha 3 giri di qualifica e 7 giri di gara. DRS attivo dal 1° giro con distacco entro 1,5 s; usura gomme attiva; pit stop non obbligatorio."
    ]},
    { titolo: "Griglia di partenza", righe: [
      "La griglia è decisa dal miglior tempo nei 3 giri di qualifica, disputati subito prima della gara.",
      "Chi non fa segnare un tempo parte in fondo."
    ]},
    { titolo: "Formazione delle squadre", righe: [
      "Le squadre sono nate dal libero mercato.",
    ]},
    { titolo: "Punti", punti: true, righe: [
      "Vanno a punti tutti i primi 10 classificati."
    ]},
    { titolo: "Classifica piloti", righe: [
      "Nel punteggio finale si sommano i risultati di tutti i 6 GP, senza scarti.",
      "A parità di punti vale il maggior numero di vittorie, poi di secondi posti e così via."
    ]},
    { titolo: "Classifica costruttori", righe: [
      "Ogni squadra ha due piloti: il punteggio di squadra di un GP è la somma dei loro punti.",
       "A parità di punti vale il maggior numero di vittorie, poi di secondi posti e così via."
    ]}
  ]
};
