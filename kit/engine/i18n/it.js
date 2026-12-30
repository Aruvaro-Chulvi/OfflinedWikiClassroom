/* WikiAula — testi dell’interfaccia in italiano (it-IT).
   Stessa struttura di es.js (l’originale):
   ui: interfaccia · ach: traguardi · gen: testi dei generatori di esercizi (ogni corso aggiunge la
   sua sezione da i18n/it/<file>.js) · words: numero in lettere · num: separatori · sym: segni delle
   operazioni · ordAbbr: 3º, 3ª · gram: grammatica per i generatori (articoli, preposizioni articolate,
   plurali, accordo, nomi di persona, ore).
   Tipografia: virgola decimale; punto delle migliaia da 5 cifre (12.500); U+00A0 fra numero e unità;
   virgolette «…» senza spazi; apostrofo ’ senza spazio dopo.
   Vedi auditoria/wikiaula/traduccion/MOTOR.md, traduccion/it/ENCARGO_IT.md e it/motor_it.md. */
"use strict";
(function () {
const WA = window.WA = window.WA || {};
WA.I18N = WA.I18N || {};

// ══ SCELTE CHE DIPENDONO DAL GLOSSARIO ═════════════════════════════════════
// Tutto quello che il glossario può ancora cambiare sta qui e solo qui (it/coordinacion_glosarios.md, «Motor»).
const PCT = "";                                  // fra il numero e %: "" → 25% · "\u00a0" → 25 %
const SYM = { mul: "·", times: "×", div: ":", sci: "·", sciSpace: true };   // × alla primaria, · dalla 1ª media; 6,02 · 10²³
// Come si scrivono le funzioni che il codice dei generatori scrive alla spagnola. Per tornare a sen/tg basta { }
const FN = { sen: "sin", tg: "tan", arcsen: "arcsin", arctg: "arctan", arccotg: "arccot", cotg: "cot" };
// Colonne della tabella delle unità, dal basso: PLACE_ABBR[3] = «uk»
const PLACE_ABBR = ["u", "da", "h", "uk", "dak", "hk", "uM", "daM", "hM", "uG"];
const PLACE = ["unità", "decine", "centinaia", "migliaia", "decine di migliaia", "centinaia di migliaia", "milioni", "decine di milioni", "centinaia di milioni", "miliardi"];
// ═══════════════════════════════════════════════════════════════════════════

const NB = "\u00a0", AP = "’";

// ── Numeri in lettere (fino a 999 999 999 999) ────────────────────────────
// Sotto il milione tutto unito: duecentocinque, milletrecento, venticinquemila; «tre» finale con l’accento (ventitré).
// Milione e miliardo sono sostantivi: «un milione», «due milioni trecentomila».
const U = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci",
  "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const T = ["", "", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
function below100(n) {
  if (n < 20) return U[n];
  const t = T[Math.floor(n / 10)], u = n % 10;
  return !u ? t : (u === 1 || u === 8 ? t.slice(0, -1) : t) + U[u];   // ventuno, ventotto
}
// senza l’accento del «tre» finale; 0 → ""
function below1000(n) {
  const c = Math.floor(n / 100), r = n % 100;
  const h = c ? (c === 1 ? "" : U[c]) + "cento" : "", s = r ? below100(r) : "";
  return h && (r === 8 || (r >= 80 && r < 90)) ? h.slice(0, -1) + s : h + s;   // centotto, centottanta; centouno, centoundici
}
function words(n) {
  if (n < 0) return "meno " + words(-n);
  if (n === 0) return U[0];
  const out = [];
  [[1e9, "miliardo", "miliardi"], [1e6, "milione", "milioni"]].forEach(([v, sg, pl]) => {
    const k = Math.floor(n / v) % 1000;
    if (k) out.push(k === 1 ? `un ${sg}` : `${accent(below1000(k))} ${pl}`);
  });
  const th = Math.floor(n / 1000) % 1000, r = n % 1000;
  if (th || r) out.push(accent((th === 1 ? "mille" : th ? below1000(th) + "mila" : "") + below1000(r)));
  return out.join(" ");
}
function accent(s) { return s !== "tre" && /tre$/.test(s) ? s.slice(0, -1) + "é" : s; }

// ── Singolare o plurale ───────────────────────────────────────────────────
// Singolare solo con 1 esatto o con una frazione di numeratore 1 («1/4»): 0 mele, 0,5 litri, 1,5 ore, 1 1/2 ore.
// n: numero o testo («1», «12.500», «3/4»); senza n → singolare; "pl" → plurale
const plain = x => String(x).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
const FRAZ = /^(\d+)\s*\/\s*(\d+)$/;
function isOne(n) {
  if (n == null || n === true) return true;
  if (n === "pl") return false;
  if (typeof n === "number") return n === 1;
  const f = FRAZ.exec(plain(n));
  return f ? +f[1] === 1 : plain(n) === "1";
}
const plural = (n, one, many) => isOne(n) ? one : many;
// Verbo dopo il numero: v(1, "resta", "restano") · v(n, "è", "sono")
const v = plural;

// ── Suono iniziale: decide fra il/lo/l’, i/gli, un/uno, un’ ───────────────
// "v" vocale (l’, gli, un’) · "z" s impura, z, gn, ps, pn, x, y, i + vocale (lo, gli, uno) · "c" le altre (il, i, un).
// Legge anche le cifre: 8 (otto), 11, 80%, 1 → "v"; 0 (zero) → "z"; 3, 100, −8 (meno otto) → "c"; e i secoli (XI, VIII).
// Una lettera sola è femminile e non si elide: la x, la a.
const ROMAN = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const roman = s => [...s].reduce((a, c, i) => a + (ROMAN[c] < (ROMAN[s[i + 1]] || 0) ? -ROMAN[c] : ROMAN[c]), 0);
function sound(text) {
  const s = plain(text).replace(/^[\s«“"(\[$]+/, "");
  const d = /^(\d+(?:[.\u202f\u00a0 ]\d{3}(?!\d))*)\s*([ºª°])?/.exec(s);
  if (d) {
    const n = +d[1].replace(/\D/g, "");
    return n === 1 && d[2] && d[2] !== "°" ? "c" : n < 1e12 ? sound(words(n)) : "c";   // 1º = primo
  }
  const r = /^([IVXLCDM]+)(?=\s+(?:secolo|sec\.))/.exec(s) || /^([IVX]{2,}|[VX][IVX]*)(?![\p{L}\d])/u.exec(s);
  if (r) return r[1] === "I" ? "c" : sound(words(roman(r[1])));
  const w = s.toLowerCase();
  if (/^\p{L}[₀-₉\d]*(?![\p{L}₀-₉\d’'])/u.test(w)) return "c";
  if (/^i[aeiouàèéòóù]/.test(w)) return "z";                       // lo iodio, gli ioni, la iena
  if (/^[aeiouàèéìíòóùúh]/.test(w)) return "v";                    // l’uovo, l’hotel
  return /^(?:s[bcdfghjklmnpqrtvwxz]|z|gn|ps|pn|pt|ct|x|y)/.test(w) ? "z" : "c";
}

// ── Sostantivi: genere e plurale ──────────────────────────────────────────
// «parola genere plurale», separati da «;»; «_» = spazio dentro un nome composto. Genere m, f; mp, fp (solo plurale: gli occhiali);
// plurale «-»: non numerabile; «:f» = il plurale cambia genere (l’uovo, le uova). Se manca una parola → errore: si aggiunge qui
// oppure si dà la voce per intero: "kiwi|m|kiwi" (o "paio|m|paia:f"). Con un complemento basta la prima parola: "scatola di matite".
const NOUNS = `
  bambino m bambini; bambina f bambine; ragazzo m ragazzi; ragazza f ragazze; amico m amici; amica f amiche; fratello m fratelli; sorella f sorelle; madre f madri; padre m padri; mamma f mamme; papà m papà;
  nonno m nonni; nonna f nonne; zio m zii; zia f zie; cugino m cugini; cugina f cugine; figlio m figli; figlia f figlie; genitore m genitori; uomo m uomini; donna f donne; persona f persone; gente f -;
  alunno m alunni; alunna f alunne; studente m studenti; studentessa f studentesse; compagno m compagni; compagna f compagne; maestro m maestri; maestra f maestre; insegnante m insegnanti; professore m professori; professoressa f professoresse; adulto m adulti;
  ospite m ospiti; invitato m invitati; membro m membri; socio m soci; giocatore m giocatori; giocatrice f giocatrici; operaio m operai; operaia f operaie; abitante m abitanti; spettatore m spettatori; passeggero m passeggeri; cliente m clienti; vicino m vicini; atleta m atleti; ciclista m ciclisti; turista m turisti;
  classe f classi; gruppo m gruppi; squadra f squadre; famiglia f famiglie; scuola f scuole; voto m voti; animale m animali; voce f voci; coppia f coppie;
  mela f mele; pera f pere; arancia f arance; banana f banane; fragola f fragole; ciliegia f ciliegie; pomodoro m pomodori; patata f patate; carota f carote; limone m limoni; prugna f prugne; pesca f pesche; melone m meloni; anguria f angurie; uva f -; noce f noci; nocciola f nocciole; mandorla f mandorle; cece m ceci; pisello m piselli; fagiolo m fagioli; frutto m frutti; frutta f -; fico m fichi; ananas m ananas; kiwi m kiwi; fungo m funghi;
  uovo m uova:f; pane m pani; panino m panini; biscotto m biscotti; caramella f caramelle; torta f torte; muffin m muffin; pizza f pizze; gomma f gomme; cioccolato m -; cioccolatino m cioccolatini; gelato m gelati; pallina f palline; yogurt m yogurt; succo m succhi; latte m -; acqua f acque; farina f farine; zucchero m zuccheri; sale m sali; riso m -; olio m oli; formaggio m formaggi; bevanda f bevande; bibita f bibite; merenda f merende; ingrediente m ingredienti; tavoletta f tavolette; dolce m dolci; spaghetto m spaghetti; pasta f paste; burro m -; miele m -; caffè m caffè; tè m tè;
  biglia f biglie; figurina f figurine; adesivo m adesivi; carta f carte; palla f palle; pallone m palloni; bambola f bambole; macchinina f macchinine; palloncino m palloncini; gioco m giochi; giocattolo m giocattoli; dado m dadi; mattoncino m mattoncini; perlina f perline; moneta f monete; banconota f banconote; francobollo m francobolli; regalo m regali; trottola f trottole; aquilone m aquiloni; puzzle m puzzle; pezzo m pezzi; tessera f tessere; gettone m gettoni; premio m premi;
  matita f matite; pastello m pastelli; pennarello m pennarelli; penna f penne; righello m righelli; colla f colle; quaderno m quaderni; libro m libri; blocco m blocchi; foglio m fogli; pagina f pagine; rivista f riviste; racconto m racconti; storia f storie; astuccio m astucci; zaino m zaini; foto f foto; immagine f immagini; disegno m disegni; cartellone m cartelloni; lettera f lettere; busta f buste; raccoglitore m raccoglitori; stampante f stampanti; computer m computer; cellulare m cellulari; telefono m telefoni; radio f radio; forbici fp; parola f parole; frase f frasi; riga f righe;
  scatola f scatole; cassa f casse; cassetta f cassette; pacco m pacchi; pacchetto m pacchetti; sacchetto m sacchetti; sacco m sacchi; borsa f borse; cesto m cesti; cestino m cestini; barattolo m barattoli; lattina f lattine; bicchiere m bicchieri; bottiglia f bottiglie; brocca f brocche; vassoio m vassoi; piatto m piatti; tazza f tazze; cucchiaio m cucchiai; cucchiaino m cucchiaini; secchio m secchi; pentola f pentole; botte f botti; contenitore m contenitori; recipiente m recipienti; serbatoio m serbatoi; vasca f vasche; annaffiatoio m annaffiatoi; ciotola f ciotole; vaso m vasi; tubo m tubi; confezione f confezioni; mazzo m mazzi; mazzetto m mazzetti;
  fila f file; pila f pile; mucchio m mucchi; metà f metà; fetta f fette; porzione f porzioni; paio m paia:f; dozzina f dozzine; decina f decine; centinaio m centinaia:f; migliaio m migliaia:f; milione m milioni; miliardo m miliardi;
  fiore m fiori; rosa f rose; tulipano m tulipani; albero m alberi; pianta f piante; seme m semi; giardino m giardini; foglia f foglie; ramo m rami; orto m orti; campo m campi; bosco m boschi;
  cane m cani; gatto m gatti; coniglio m conigli; cavallo m cavalli; mucca f mucche; pecora f pecore; capra f capre; maiale m maiali; gallina f galline; anatra f anatre; uccello m uccelli; pesce m pesci; farfalla f farfalle; ape f api; formica f formiche; ragno m ragni; polpo m polpi; lumaca f lumache; rana f rane; topo m topi; orso m orsi; leone m leoni; elefante m elefanti; scimmia f scimmie; zebra f zebre; pulcino m pulcini; asino m asini; oca f oche;
  zampa f zampe; gamba f gambe; piede m piedi; mano f mani; dito m dita:f; braccio m braccia:f; occhio m occhi; testa f teste; dente m denti; ginocchio m ginocchia:f; passo m passi; spanna f spanne;
  auto f auto; automobile f automobili; macchina f macchine; autobus m autobus; bicicletta f biciclette; bici f bici; triciclo m tricicli; moto f moto; treno m treni; vagone m vagoni; ruota f ruote; nave f navi; barca f barche; aereo m aerei; veicolo m veicoli; camion m camion; taxi m taxi; monopattino m monopattini; metropolitana f metropolitane; razzo m razzi;
  casa f case; stanza f stanze; camera f camere; porta f porte; finestra f finestre; scala f scale; gradino m gradini; piano m piani; tavolo m tavoli; sedia f sedie; sgabello m sgabelli; letto m letti; scaffale m scaffali; mensola f mensole; armadio m armadi; lampada f lampade; lampadina f lampadine; posto m posti; cucina f cucine; corridoio m corridoi; aula f aule; banco m banchi; muro m muri; parete f pareti; pavimento m pavimenti; piastrella f piastrelle; mattonella f mattonelle;
  albergo m alberghi; hotel m hotel; negozio m negozi; mercato m mercati; strada f strade; via f vie; città f città; paese m paesi; comune m comuni; regione f regioni; luogo m luoghi; percorso m percorsi; ponte m ponti; parco m parchi; piscina f piscine; torre f torri; rubinetto m rubinetti; pompa f pompe; cartello m cartelli; palazzo m palazzi; edificio m edifici; montagna f montagne; fiume m fiumi; lago m laghi; mare m mari; isola f isole; spiaggia f spiagge;
  maglietta f magliette; pantaloni mp; occhiali mp; cappello m cappelli; sciarpa f sciarpe; giacca f giacche; maglione m maglioni; scarpa f scarpe; calza f calze; calzino m calzini; vestito m vestiti; gonna f gonne; camicia f camicie; bottone m bottoni; nastro m nastri; corda f corde; filo m fili; spago m spaghi; stoffa f stoffe; molletta f mollette; cannuccia f cannucce; stecchino m stecchini;
  biglietto m biglietti; cartolina f cartoline; gita f gite; visita f visite; festa f feste; gol m gol; punto m punti; partita f partite; giro m giri; salto m salti; tentativo m tentativi; tiro m tiri; lancio m lanci; estrazione f estrazioni; prova f prove; gara f gare; turno m turni; viaggio m viaggi; lezione f lezioni; esame m esami; verifica f verifiche; compito m compiti;
  numero m numeri; cifra f cifre; posizione f posizioni; unità f unità; decimo m decimi; centesimo m centesimi; millesimo m millesimi; quantità f quantità; somma f somme; addizione f addizioni; addendo m addendi; sottrazione f sottrazioni; differenza f differenze; minuendo m minuendi; sottraendo m sottraendi; moltiplicazione f moltiplicazioni; prodotto m prodotti; fattore m fattori; divisione f divisioni; quoziente m quozienti; quoto m quoti; divisore m divisori; dividendo m dividendi; resto m resti; multiplo m multipli; frazione f frazioni; numeratore m numeratori; denominatore m denominatori; quadrato m quadrati; potenza f potenze; base f basi; esponente m esponenti; radice f radici; numero_primo m numeri_primi; numero_pari m numeri_pari; numero_dispari m numeri_dispari; numero_decimale m numeri_decimali; doppio m doppi; triplo m tripli; mezzo m mezzi; terzo m terzi; quarto m quarti;
  termine m termini; monomio m monomi; polinomio m polinomi; equazione f equazioni; disequazione f disequazioni; sistema m sistemi; incognita f incognite; variabile f variabili; coefficiente m coefficienti; soluzione f soluzioni; risultato m risultati; esercizio m esercizi; problema m problemi; calcolo m calcoli; operazione f operazioni; domanda f domande; risposta f risposte; esempio m esempi; regola f regole; errore m errori; insieme m insiemi; elemento m elementi;
  funzione f funzioni; grafico m grafici; derivata f derivate; integrale m integrali; limite m limiti; successione f successioni; vettore m vettori; matrice f matrici; colonna f colonne; tabella f tabelle; valore m valori; media f medie; mediana f mediane; moda f mode; dato m dati; frequenza f frequenze; probabilità f probabilità; evento m eventi; caso m casi; asintoto m asintoti; zero m zeri; intervallo m intervalli;
  linea f linee; segmento m segmenti; retta f rette; semiretta f semirette; angolo m angoli; vertice m vertici; spigolo m spigoli; faccia f facce; lato m lati; asse m assi; asse_di_simmetria m assi_di_simmetria; diagonale f diagonali; altezza f altezze; larghezza f larghezze; lunghezza f lunghezze; raggio m raggi; diametro m diametri; perimetro m perimetri; area f aree; superficie f superfici; volume m volumi; apotema m apotemi;
  triangolo m triangoli; quadrilatero m quadrilateri; rettangolo m rettangoli; pentagono m pentagoni; esagono m esagoni; ettagono m ettagoni; ottagono m ottagoni; ennagono m ennagoni; decagono m decagoni; dodecagono m dodecagoni; poligono m poligoni; cerchio m cerchi; circonferenza f circonferenze; arco m archi; rombo m rombi; parallelogramma m parallelogrammi; trapezio m trapezi; deltoide m deltoidi; stella f stelle; figura f figure; solido m solidi; cuore m cuori;
  cubo m cubi; cubetto m cubetti; parallelepipedo m parallelepipedi; cilindro m cilindri; cono m coni; piramide f piramidi; prisma m prismi; sfera f sfere; quadretto m quadretti; quadratino m quadratini; casella f caselle; croce f croci; freccia f frecce; tacca f tacche; barra f barre; barretta f barrette; asta f aste; striscia f strisce; pallino m pallini;
  ipotenusa f ipotenuse; cateto m cateti; forza f forze; massa f masse; peso m pesi; velocità f velocità; accelerazione f accelerazioni; tempo m tempi; energia f energie; lavoro m lavori; pressione f pressioni; densità f densità; temperatura f temperature; carica f cariche; corrente f correnti; tensione f tensioni; resistenza f resistenze; resistore m resistori; onda f onde; lunghezza_d’onda f lunghezze_d’onda; lente f lenti; specchio m specchi; molla f molle; pianeta m pianeti; satellite m satelliti; luna f lune; circuito m circuiti; corpo m corpi; oggetto m oggetti; proiettile m proiettili; spira f spire;
  atomo m atomi; molecola f molecole; ione m ioni; elettrone m elettroni; protone m protoni; neutrone m neutroni; nucleo m nuclei; composto m composti; miscuglio m miscugli; soluto m soluti; solvente m solventi; acido m acidi; gas m gas; liquido m liquidi; sostanza f sostanze; reazione f reazioni; reagente m reagenti; legame m legami; livello m livelli; orbitale m orbitali; isotopo m isotopi; metallo m metalli; ossido m ossidi; idrossido m idrossidi; mole f moli; particella f particelle; provetta f provette;
  re m re; fante m fanti; stagione f stagioni; fuoco m fuochi; pietra f pietre; sasso m sassi; robot m robot; sveglia f sveglie; orologio m orologi; lancetta f lancette; calendario m calendari; punteggio m punteggi; importo m importi; prezzo m prezzi; sconto m sconti; aumento m aumenti; spesa f spese; conto m conti; risparmio m risparmi; interesse m interessi; soldi mp; stipendio m stipendi; salvadanaio m salvadanai; percentuale f percentuali;
  volta f volte; parte f parti; tipo m tipi; modo m modi; colore m colori; nome m nomi; codice m codici; targa f targhe; copia f copie; strato m strati; zona f zone;
  cartone m cartoni; bustina f bustine; trifoglio m trifogli; poltrona f poltrone; stanghetta f stanghette; decennio m decenni; maccherone m maccheroni; manciata f manciate; frappè m frappè; piastra f piastre;
  settore m settori; diagramma m diagrammi; reticolo m reticoli; goniometro m goniometri; grandezza f grandezze; mappa f mappe; modellino m modellini; prato m prati; recinzione f recinzioni; canestro m canestri; guinzaglio m guinzagli; paletto m paletti; bisogno m bisogni; desiderio m desideri;
  lunedì m lunedì; martedì m martedì; mercoledì m mercoledì; giovedì m giovedì; venerdì m venerdì; sabato m sabati; domenica f domeniche;
  giorno m giorni; settimana f settimane; mese m mesi; anno m anni; secolo m secoli; ora f ore; mezz’ora f mezz’ore; quarto_d’ora m quarti_d’ora; mattina f mattine; pomeriggio m pomeriggi; sera f sere; notte f notti`;
// Unità di misura: dopo una cifra, spazio unificatore (5 metri). Quelle straniere sono invariabili (5 newton, 5 euro).
const UNITS = `metro metri; chilometro chilometri; ettometro ettometri; decametro decametri; decimetro decimetri; centimetro centimetri; millimetro millimetri; micrometro micrometri; nanometro nanometri;
  metro_quadrato metri_quadrati; chilometro_quadrato chilometri_quadrati; decimetro_quadrato decimetri_quadrati; centimetro_quadrato centimetri_quadrati; millimetro_quadrato millimetri_quadrati;
  metro_cubo metri_cubi; decimetro_cubo decimetri_cubi; centimetro_cubo centimetri_cubi; millimetro_cubo millimetri_cubi; litro litri; millilitro millilitri; centilitro centilitri; decilitro decilitri; ettolitro ettolitri;
  grammo grammi; chilogrammo chilogrammi; milligrammo milligrammi; ettogrammo ettogrammi; etto etti; chilo chili; quintale quintali; ettaro ettari; secondo secondi; minuto minuti; grado gradi;
  euro euro; cent cent; newton newton; joule joule; kilojoule kilojoule; watt watt; kilowatt kilowatt; volt volt; ampere ampere; ohm ohm; pascal pascal; ettopascal ettopascal; hertz hertz; kelvin kelvin; coulomb coulomb; bar bar; radiante radianti`;
const LEX = {};
const under = s => s.replace(/_/g, " ");
function put(w, g, pl, unit) {
  if (LEX[w]) throw new Error(`it.js: «${w}» ripetuto in NOUNS`);
  LEX[w] = makeEntry(w, g, pl, unit);
}
function makeEntry(w, g, pl, unit) {
  if (g === "mp" || g === "fp") return { sg: null, pl: w, g: g[0], gp: g[0] };
  const [p, gp] = pl && pl !== "-" ? pl.split(":") : [null];
  return { sg: w, pl: p, g, gp: gp || g, unit };
}
NOUNS.split(";").forEach(s => { const [w, g, pl] = s.trim().split(/\s+/).map(under); put(w, g, pl); });
UNITS.split(";").forEach(s => { const [w, pl] = s.trim().split(/\s+/).map(under); put(w, w === "tonnellata" ? "f" : "m", pl, true); });
put("tonnellata", "f", "tonnellate", true); put("caloria", "f", "calorie", true);

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function entry(w) {
  const s = String(w).trim();
  if (has(LEX, s)) return LEX[s];
  const m = /^([^|]+)\|(mp|fp|m|f)(?:\|([^|]+))?$/.exec(s);       // "kiwi|m|kiwi" · "paio|m|paia:f"
  if (m) return makeEntry(m[1], m[2], m[3]);
  const k = s.indexOf(" ");                                         // "scatola di matite" → scatole di matite
  if (k > 0 && has(LEX, s.slice(0, k)) && /^(?:d’|dell’|(?:di|da|a|in|per|con|del|dello|della|dei|degli|delle)(?!\p{L}))/u.test(s.slice(k + 1))) {
    const e = LEX[s.slice(0, k)], t = s.slice(k);
    return { sg: e.sg && e.sg + t, pl: e.pl && e.pl + t, g: e.g, gp: e.gp };
  }
  throw new Error(`it.gram: sostantivo «${s}» sconosciuto (aggiungilo a NOUNS in i18n/it.js o scrivi "${s}|genere|plurale")`);
}
// noun("mela") → «mela»; noun("mela", 3) → «mele»; noun("uovo", 2) → «uova»
function noun(w, n) {
  const e = entry(w), one = isOne(n);
  const r = one ? e.sg : e.pl;
  if (!r) throw new Error(`it.gram: «${w}» non ha il ${one ? "singolare" : "plurale"} (o manca: "parola|genere|plurale")`);
  return r;
}

// ── Nomi di persona ───────────────────────────────────────────────────────
// NAMES: da traduccion/it/nombres.json (la tabella fra i segni la scrive herramientas/nombres_it.py --escribir).
// <nombres_it.json> (generato: non si cambia a mano)
const NAMES = {
  "Adrian": "m",
  "Agnese": "f",
  "Aisha": "f",
  "Alba": "f",
  "Alessandro": "m",
  "Amira": "f",
  "Anna": "f",
  "Antonio": "m",
  "Aurora": "f",
  "Bea": "f",
  "Bruno": "m",
  "Camilla": "f",
  "Carlo": "m",
  "Cecilia": "f",
  "Chiara": "f",
  "Daniele": "m",
  "Davide": "m",
  "Diego": "m",
  "Elena": "f",
  "Elsa": "f",
  "Enea": "m",
  "Ettore": "m",
  "Eva": "f",
  "Filippo": "m",
  "Francesco": "m",
  "Gabriele": "m",
  "Giacomo": "m",
  "Ginevra": "f",
  "Giorgio": "m",
  "Giovanni": "m",
  "Giulia": "f",
  "Greta": "f",
  "Ilaria": "f",
  "Irene": "f",
  "Iris": "f",
  "Ivan": "m",
  "Laura": "f",
  "Leo": "m",
  "Lia": "f",
  "Luca": "m",
  "Lucia": "f",
  "Marco": "m",
  "Maria": "f",
  "Marta": "f",
  "Martina": "f",
  "Matteo": "m",
  "Mei": "f",
  "Mia": "f",
  "Michele": "m",
  "Nico": "m",
  "Nora": "f",
  "Omar": "m",
  "Oscar": "m",
  "Paola": "f",
  "Pietro": "m",
  "Ruben": "m",
  "Samuele": "m",
  "Sara": "f",
  "Simone": "m",
  "Sofia": "f",
  "Teo": "m",
  "Teresa": "f",
  "Tommaso": "m",
  "Vera": "f",
  "Viola": "f",
  "Zoe": "f",
};
// </nombres_it.json>

// Genere e numero di x: "m"/"f"/"mp"/"fp" · true = femminile, false = maschile («fem» dei generatori) · nome (NAMES) · sostantivo.
// Con il plurale conta il genere del plurale: gender("uovo") → "m", gender("uovo", 2) → "f"
function gender(x, n) {
  if (x === true) return "f";
  if (x === false) return "m";
  if (/^[mf]p?$/.test(x)) return x[0];
  const s = String(x).trim();
  if (has(NAMES, s)) return NAMES[s];
  const e = entry(s);
  return isOne(n) && e.sg ? e.g : e.gp;
}
const many = (x, n) => /^[mf]p$/.test(x) || !isOne(n) || (typeof x === "string" && !/^[mf]$/.test(x) && !has(NAMES, x.trim()) && !entry(x).sg);

// ── Aggettivi e participi ─────────────────────────────────────────────────
// -o/-a/-i/-e, -e/-i, -ista; -co: sdrucciole in -ci (simpatico → simpatici), le altre in -chi (bianco → bianchi)
const INV_ADJ = new Set(["blu", "rosa", "viola", "beige", "pari", "dispari", "lilla", "bordeaux", "turchese"]);
const CI = new Set(["amico", "greco"]);
const CHI = new Set(["carico", "scarico"]);
function agree(a, g, pl) {
  const s = String(a);
  if (INV_ADJ.has(s)) return s;
  if (/ista$/.test(s)) return pl ? s.slice(0, -1) + (g === "f" ? "e" : "i") : s;
  if (/[cg]o$/.test(s)) {
    const st = s.slice(0, -1), soft = CI.has(s) || (/ico$/.test(s) && !/^(?:antico|ricco)$/.test(s) && !CHI.has(s));
    return !pl ? st + (g === "f" ? "a" : "o") : g === "f" ? st + "he" : st + (soft ? "i" : "hi");
  }
  if (pl && g === "f" && /[^aeiou][cg]io$/.test(s)) return s.slice(0, -2) + "e";                       // liscio → lisce
  if (/io$/.test(s)) return !pl ? (g === "f" ? s.slice(0, -1) + "a" : s) : g === "f" ? s.slice(0, -1) + "e" : s.slice(0, -1);   // doppio, doppia, doppi, doppie
  if (/o$/.test(s)) return s.slice(0, -1) + (g === "f" ? (pl ? "e" : "a") : pl ? "i" : "o");
  if (/e$/.test(s)) return pl ? s.slice(0, -1) + "i" : s;
  throw new Error(`it.gram: aggettivo «${s}»: scrivilo al maschile singolare`);
}
// adj("rosso", "mela", 3) → «rosse»; adj("verde", "uovo", 2) → «verdi»; adj("stanco", "Anna") → «stanca»; adj("rosso", true) → «rossa»
const adj = (a, x, n) => String(a).split(" ").map((w, i, l) => i && !/^(?:e|ed)$/.test(l[i - 1]) || /^(?:e|ed)$/.test(w) ? w : agree(w, gender(x, n), many(x, n))).join(" ");
// Participio con essere (o con ne/lo/la/li/le): pp("andato", "Anna") → «andata»; pp("rimasto", "mela", 3) → «rimaste»
const pp = adj;

// ── Articoli e preposizioni articolate ────────────────────────────────────
const IL = { m: { c: "il", z: "lo", v: "l" + AP }, f: { c: "la", z: "la", v: "l" + AP }, mp: { c: "i", z: "gli", v: "gli" }, fp: { c: "le", z: "le", v: "le" } };
const UN = { m: { c: "un", z: "uno", v: "un" }, f: { c: "una", z: "una", v: "un" + AP } };
const STEM = { di: "de", a: "a", da: "da", in: "ne", su: "su" };     // con, per, tra, fra: staccate (con il, per l’8)
const glue = (a, s) => a.endsWith(AP) ? a + s : a ? a + " " + s : s;
function articulate(p, art) {
  if (!p) return art;
  if (!STEM[p]) return `${p} ${art}`;
  const st = STEM[p];
  return art === "il" ? st + "l" : /^(?:i|gli)$/.test(art) ? st + art : st + "l" + art;   // del, dei, degli; dello, della, dell’, delle
}
// Articolo determinativo davanti a qualsiasi testo, anche a una cifra letta: il("8") → «l’8»; il("80%", { p: "di" }) → «dell’80%»;
// il("8 giocatori", { pl: true }) → «gli 8 giocatori»; il("3", { p: "a" }) → «al 3»; il("area", { g: "f", p: "in" }) → «nell’area»
function il(text, o) {
  const { g = "m", pl, p } = o || {};
  return glue(articulate(p, IL[g + (pl ? "p" : "")][sound(text)]), String(text));
}
// Articolo indeterminativo: un("zaino") → «uno zaino»; un("ora", "f") → «un’ora»
const un = (text, g = "m") => glue(UN[g][sound(text)], String(text));

// Determinante da solo, secondo la parola che segue (next: il testo che viene dopo, se non è il nome):
// det("questo", "uovo", 2) → «queste»; det("quello", "zaino") → «quello»; det("quanto", "uovo", 2) → «quante»; det("quale", "angolo") → «quale»
const DET_O = new Set(["questo", "quanto", "tanto", "molto", "poco", "altro", "suo", "mio", "tuo", "nostro", "vostro", "tutto", "stesso", "certo", "primo", "ultimo"]);
const POSS_MP = { suo: "suoi", mio: "miei", tuo: "tuoi" };
function det(d, w, n, next) {
  const pl = many(w, n), g = gender(w, n), k = sound(next != null ? next : /^[mf]p?$/.test(w) || typeof w === "boolean" ? "m" : noun(w, n));
  if (d === "il") return IL[g + (pl ? "p" : "")][k];
  if (d === "un" || d === "nessuno" || d === "ogni" || d === "ciascuno") {
    if (pl) throw new Error(`it.gram: «${d}» non ha plurale («${w}»)`);
    return d === "ogni" ? d : d === "un" ? UN[g][k] : d.slice(0, -3) + UN[g][k];                       // nessun, nessuno, nessuna, nessun’
  }
  if (d === "alcuno") return agree(d, g, true);
  if (d === "quello" || d === "bello") {                                                             // quel, quello, quell’, quei, quegli
    const st = d.slice(0, -3), a = IL[g + (pl ? "p" : "")][k];
    return a === "il" ? st + "l" : /^(?:i|gli)$/.test(a) ? st + a : st + "l" + a;
  }
  if (d === "quale") return pl ? "quali" : "quale";
  if (d === "loro") return d;
  if (g === "m" && pl && has(POSS_MP, d)) return POSS_MP[d];
  if (DET_O.has(d)) return agree(d, g, pl);
  throw new Error(`it.gram: determinante «${d}» sconosciuto`);
}

const numText = n => { const H = WA.H; return typeof n === "number" && H ? (Number.isInteger(n) ? H.n(n) : H.dec(n)) : String(n); };
// Numero in lettere davanti al nome, con «1» accordato: count(1, "mela") → «una»; count(3, "mela") → «tre»; oltre dodici, cifre
const count = (n, w) => n === 1 ? det("un", w) : Number.isInteger(n) && n >= 2 && n <= 12 ? U[n] : numText(n);
// «di» davanti a ora si elide (tre quarti d’ora); gli altri nomi restano interi (di acqua)
const DI = w => /^ora(?![\p{L}])/u.test(w) ? "d" + AP + w : "di " + w;
// Gruppo intero. o: { det, poss, pre, adj, n, word, pl, p }
//   det: "il", "un", "quello", "questo", "tutto" (+ articolo), "nessuno"…; poss: "suo", "mio", "loro"…; pre/adj: aggettivi prima/dopo il nome
//   n: numero (cifre; word: true → in lettere); pl: true → plurale senza numero; p: preposizione (si unisce all’articolo)
// np("uovo", { det: "il", n: 3 }) → «le 3 uova»; np("zaino", { det: "il", adj: "rosso", p: "in" }) → «nello zaino rosso»;
// np("gatto", { n: 1, word: true, adj: "nero" }) → «un gatto nero»; np("lato", { det: "tutto", n: 4 }) → «tutti i 4 lati»
function np(w, o) {
  const { det: d, poss, n, word, pl, p } = o || {}, list = x => [].concat(x || []);
  const one = n != null && isOne(n), m = n != null ? n : pl || !entry(w).sg ? "pl" : 1, f = n != null && FRAZ.exec(plain(n));
  if (f && plain(n) !== "1/2") {                                                                       // 3/4 di litro, 1/4 d’ora
    const s = `${n} ${DI(noun(w, 1))}`;
    return d === "il" ? il(s, { pl: +f[1] !== 1, p }) : p ? `${p} ${s}` : s;
  }
  const g = gender(w, m), P = many(w, m), e = entry(w);
  let s = noun(w, m);
  list((o || {}).adj).forEach(a => { s += " " + adj(a, w, m); });
  list((o || {}).pre).slice().reverse().forEach(a => { s = glue(a === "bello" ? det("bello", w, m, s) : a === "buono" && !P ? "buon" + UN[g][sound(s)].slice(2) : adj(a, w, m), s); });
  if (poss) s = glue(det(poss, w, m), s);
  if (n != null && !(d && one)) {
    if (word && n === 1 && !d) s = glue(UN[g][sound(s)], s);
    else s = (word ? count(n, w) : numText(n)) + (/(?:milion[ei]|miliard[oi]|migliaia|migliaio|centinaia|centinaio|decina|decine|dozzina|dozzine)$/.test(plain(n)) ? " di " : e.unit && !word && !list((o || {}).pre).length ? NB : " ") + s;
  }
  if (d === "il") return il(s, { g, pl: P, p });
  if (d === "tutto") return `${p ? p + " " : ""}${agree("tutto", g, P)} ${il(s, { g, pl: P })}`;
  if (d) s = glue(det(d, w, m, s), s);
  return p ? `${p} ${s}` : s;
}
// Cifre + nome: qty(3, "mela") → «3 mele»; qty(1, "mela") → «1 mela»; unità con U+00A0: qty(5, "metro") → «5 metri»;
// qty("3/4", "litro") → «3/4 di litro»; qty("2 milioni", "abitante") → «2 milioni di abitanti»
const qty = (n, w, o) => np(w, Object.assign({}, o, { n }));
// In lettere, con «1» accordato: some(1, "ora") → «un’ora»; some(3, "mela") → «tre mele»; some(25, "mela") → «25 mele»
const some = (n, w, o) => np(w, Object.assign({}, o, { n, word: true }));
// Scorciatoie: the("angolo") → «l’angolo»; the("uovo", 3) → «le uova»; a("zaino") → «uno zaino»; no("mela") → «nessuna mela»
const the = (w, n) => np(w, { det: "il", pl: n != null && !isOne(n) });
const a = w => np(w, { det: "un" });
const no = w => np(w, { det: "nessuno" });
// Preposizione articolata + nome: prep("in", "zaino") → «nello zaino»; prep("di", "uovo", 2) → «delle uova»; prep("con", "amico", 2) → «con gli amici»
const prep = (p, w, n) => np(w, { det: "il", p, pl: n != null && !isOne(n) });
// Possessivo: poss("suo", "quaderno") → «il suo quaderno»; poss("suo", "quaderno", 2, "in") → «nei suoi quaderni»;
// senza articolo con un parente al singolare (sua madre), ma: i suoi fratelli, il loro padre, la sua mamma
const KIN = new Set(["fratello", "sorella", "madre", "padre", "nonno", "nonna", "zio", "zia", "cugino", "cugina", "figlio", "figlia"]);
const poss = (ps, w, n, p) => np(w, { det: KIN.has(w) && isOne(n) && ps !== "loro" ? undefined : "il", poss: ps, pl: n != null && !isOne(n), p });

// Pronomi: pron("Anna") → «lei»; pron("Anna", "o") → «la» (lo, la, li, le); pron("Anna", "d") → «le» (gli, le; plurale: loro → «gli»)
const PRON = { m: { s: "lui", o: "lo", d: "gli" }, f: { s: "lei", o: "la", d: "le" }, mp: { s: "loro", o: "li", d: "gli" }, fp: { s: "loro", o: "le", d: "gli" } };
function pron(x, c = "s", n) {
  const r = PRON[/^[mf]p$/.test(x) ? x : gender(x, n) + (many(x, n) ? "p" : "")][c];
  if (!r) throw new Error(`it.gram.pron: «${c}» (s, o, d)`);
  return r;
}
// a + nome senza articolo, con la d eufonica solo davanti ad a: to("Anna") → «ad Anna», to("Luca") → «a Luca», to("aprile") → «ad aprile»
const to = x => (/^a(?=\p{L})/iu.test(plain(x)) ? "ad " : "a ") + x;
const of = x => `di ${x}`;

// ── Ordinali, frazioni, volte, elenchi ────────────────────────────────────
const ORD = ["", "primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo"];
function ordStem(n) {
  if (!Number.isInteger(n) || n < 1) throw new Error(`it.gram.ord: ${n}`);
  if (n <= 10) return ORD[n];
  if (n === 1e4) return "decimillesimo";
  if (n === 1e6 || n === 1e9) return n === 1e6 ? "milionesimo" : "miliardesimo";
  const w = words(n).replace(/ /g, "").replace(/é$/, "e");
  if (/mila$/.test(w)) return w.replace(/mila$/, "millesimo");
  return (/(?:tre|sei)$/.test(w) ? w : w.slice(0, -1)) + "esimo";                                     // ventitreesimo, ventiseiesimo, undicesimo
}
// ord(3, "riga") → «terza»; ord(8) → «ottavo»; ord(2, "posto", 2) → «secondi». In cifre: ordNum(3) → «3º», ordNum(3, true) → «3ª»
const ord = (n, x, m) => x == null ? ordStem(n) : adj(ordStem(n), x, m);
const ordNum = (n, fem) => `${n}${fem ? "ª" : "º"}`;
// Denominatore: part(4) → «quarto», part(4, 3) → «quarti», part(2) → «mezzo»; frac(3, 4) → «tre quarti», frac(1, 8) → «un ottavo»
const part = (d, n) => agree(d === 2 ? "mezzo" : ordStem(d), "m", !isOne(n));
const frac = (n, d) => `${n === 1 ? "un" : words(n)} ${part(d, n)}`;
// una volta, due volte, 15 volte · mult(2) → «il doppio», mult(3) → «il triplo», mult(5) → «5 volte»
const times = n => some(n, "volta");
const mult = n => ({ 2: "il doppio", 3: "il triplo", 4: "il quadruplo" })[n] || qty(n, "volta");
// «e» o «ed» (solo davanti a e-: ed Elena; una lettera da sola no): et("Elena") → «ed Elena»
const et = x => (/^[eèé](?=\p{L})/iu.test(plain(x)) ? "ed " : "e ") + x;
// Elenco: and(["2", "3", "5"]) → «2, 3 e 5»; and(lista, "o"); un solo elemento → senza congiunzione
const and = (xs, w) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " " + (w && w !== "e" ? `${w} ${xs[xs.length - 1]}` : et(xs[xs.length - 1]));

// ── Ore e date ────────────────────────────────────────────────────────────
// p: preposizione ("a", "da", "di"…), oppure "è" → «è l’una» / «sono le due». Senza p → «le due».
const saying = (text, one, p) => p === "è" ? (one ? "è " : "sono ") + il(text, { g: "f", pl: !one }) : il(text, { g: "f", pl: !one, p });
// In cifre: time(8, 0) → «le 8:00»; time(1, 15, "a") → «all’1:15»; time(1, 0, "è") → «è l’1:00»; time(19, 5, "da") → «dalle 19:05»
const time = (h, m, p) => saying((WA.H ? WA.H.time(h, m) : clockTime(h, m)), h === 1, p);
// In lettere: clock(7, 0) → «le sette»; clock(1, 30, "è") → «è l’una e mezza»; clock(7, 45) → «le otto meno un quarto»;
// clock(2, 40, "a") → «alle tre meno venti»; 12:00 e 0:00 → mezzogiorno, mezzanotte («a mezzogiorno», «è mezzanotte»)
function clock(h, m, p) {
  h = ((h % 24) + 24) % 24;
  if (!m && h % 12 === 0) { const w = h ? "mezzogiorno" : "mezzanotte"; return p ? `${p} ${w}` : w; }
  const back = m >= 40, hh = (back ? h + 1 : h) % 12 || 12, k = back ? 60 - m : m;
  const min = k === 15 ? "un quarto" : k === 30 ? "mezza" : k === 1 ? "un minuto" : words(k);
  return saying((hh === 1 ? "una" : U[hh]) + (m ? `${back ? " meno" : " e"} ${min}` : ""), hh === 1, p);
}
// Parte del giorno: 0–4 di notte, 5–11 di mattina, 12–17 del pomeriggio, 18–23 di sera
const daytime = h => { h = ((h % 24) + 24) % 24; return h < 5 ? "di notte" : h < 12 ? "di mattina" : h < 18 ? "del pomeriggio" : "di sera"; };
// Giorno del mese: day(8, "marzo") → «l’8 marzo»; day(1, "marzo") → «il 1º marzo»; day(11, "aprile", "da") → «dall’11 aprile»
const day = (d, month, p) => il(`${d === 1 ? "1º" : d}${month ? " " + month : ""}`, { p });

const cap = s => String(s).replace(/^((?:<[^>]*>|[«“(])*)(\p{Ll})/u, (m, t, x) => t + x.toUpperCase());

// ── Pulizia dei testi dei generatori: in fondo a ogni i18n/it/<file>.js  IT.wrap(S) ──
// tidy(s), fuori da etichette, <svg> e $…$: 1) numeri di 5 o più cifre che arrivano dal codice → 12.500 (group: false → no: codici, CAP);
// 2) U+00A0 fra numero e unità o €; 3) lo spazio davanti a % secondo PCT; 4) apostrofo dritto fra lettere → ’.
// Le cifre che non sono un numero (il periodo 285714): la funzione si segna con digits(f). Applicato due volte non cambia nulla.
// wrap(o, { group, skip: ["chiave"] }): tutti i testi e le funzioni di un oggetto, anche annidati.
const UNIT_RE = "(?:(?:da|[kcmdhμn])?m[²³]?|(?:[kmμ])?g|t|ha|(?:[mcdh])?[Ll]|m?s|min|h|°C|k?N|[kM]?J|[kM]?Wh?|k?V|m?A|k?Ω|[kh]?Pa|bar|k?Hz|m?mol|K|€|euro|centesim[oi]|cent|grad[oi]|(?:chilo|kilo|centi|milli|deci|etto|deca)?(?:metr[oi]|gramm[oi]|litr[oi]))";
const TIDY_UNIT = new RegExp(`(\\d(?:</b>)?) (?=${UNIT_RE}(?![\\p{L}\\d²³’]))`, "gu");
const TIDY_SKIP = /(<svg[\s\S]*?<\/svg>|\$[^$]*\$)/;
const outside = (x, f) => x.split(/(<[^>]*>)/).map((y, j) => j % 2 ? y : f(y)).join("");
const tidy = (s, group) => String(s).split(TIDY_SKIP).map((x, i) => i % 2 ? x
  : outside((group === false ? x : outside(x, y => y.replace(/(?<![\p{L}\d.,_-])\d{5,}(?![\p{L}\d_]|[.,]\d)/gu, m => m[0] === "0" ? m : m.replace(/\d(?=(?:\d{3})+$)/g, "$&."))))
    .replace(TIDY_UNIT, "$1" + NB).replace(/(\d<\/b>)[ \u00a0\u202f]?(?=[%‰])/g, "$1" + PCT),
    y => y.replace(/(\d)[ \u00a0\u202f]?(?=[%‰])/g, "$1" + PCT).replace(/(\p{L})'(?=[\p{L}\d])/gu, "$1" + AP))).join("");
const digits = f => Object.assign(f, { digits: true });
function wrap(o, opt) {
  const { group, skip = [] } = opt || {};
  const fix = (x, g = group) => typeof x === "string" ? tidy(x, g) : Array.isArray(x) ? x.map(y => fix(y, g)) : x;
  for (const k of Object.keys(o)) {
    const x = o[k];
    if (skip.includes(k)) continue;
    if (typeof x === "function") o[k] = x.digits ? digits((...args) => fix(x(...args), false)) : (...args) => fix(x(...args));
    else if (typeof x === "string") o[k] = tidy(x, group);
    else if (x && typeof x === "object") wrap(x, { group });
  }
  return o;
}

const FN_NAMES = Object.keys(FN).sort((x, y) => y.length - x.length).join("|");
// Un «×» che resta tale, con ciò che ha intorno: 30 × 20 cm (se non è un passaggio di un calcolo), 3×2 attaccato, 3 m × 4 m
const LUNG = "(?:mm|cm|dm|m|dam|hm|km|quadrett[oi])(?![\\p{L}²³^])";
const PER = new RegExp(`((?<![=:+−(]\\s*|\\d[\\s×.,]*)\\d[\\d.,]*(?:\\s*×\\s*\\d[\\d.,]*)+\\s*${LUNG}(?!(?:</b>)?\\s*[=:+−])|\\d×(?=\\d)|\\d\\s*${LUNG}(?:</b>)?\\s*×)|×`, "gu");
const FN_TEX = FN_NAMES && new RegExp(`\\\\operatorname\\{(${FN_NAMES})\\}`, "g");
const FN_TXT = FN_NAMES && new RegExp(`(^|[^\\\\A-Za-zÀ-ÿ])(${FN_NAMES})(?![A-Za-zÀ-ÿ])`, "g");
const clockTime = (h, m) => `${h}:${String(m || 0).padStart(2, "0")}`;

WA.I18N.it = {
  words,
  // Centinaia seguite da altre cifre: 200 + 5 → «duecento» (duecentocinque)
  wordsBefore: n => words(n),
  // Ordinale in cifre: 3º, 3ª
  ordAbbr: ordNum,
  // Separatori: 12.500,75; da 5 cifre (2500 senza punto). Elenchi con il punto e virgola.
  // group "." e dotGroup: leggendo una risposta «12.500» = 12 500 (gruppi di tre ben formati); «2.5» resta 2,5
  num: { group: ".", decimal: ",", groupMin: 5, list: "; ", dotGroup: true, and: "e", or: "o|oppure" },
  // Risposta con più caselle: «x: 3; y: 6»
  fields: { colon: ": ", sep: "; " },
  sym: SYM,
  // Unità scritte con il loro nome nelle risposte (wikiaula.js, unitKey): radici senza la vocale finale, così valgono singolare e
  // plurale (non «volt», «bar», «grad», «giorn», «sec»: prenderebbero volte, barre, gradini, giornali, secoli). «al», «all’» e «per» → «/» (metri al secondo, chilometri all’ora, mol per litro); «newton per metro» è N·m
  units: {
    // mq, cmq, kmq… = m², cm², km²; mc, dmc, cmc… = m³, dm³, cm³ (non mC, millicoulomb, né mc²)
    re: [[/(?<!\p{L})(k|h|da|d|c|m)?mq(?![\p{L}\d^²³])/gu, "$1m^2"], [/(?<!\p{L})(k|h|da|d|c|m)?mc(?![\p{L}\d^²³])/gu, "$1m^3"],
      [/['’ʼ´`]/g, "’"], [/^-?volte\b/i, "volte"], [/ ?\bper ?cento\b/gi, "%"], [/ ?\bgrad[oi] (?:celsius|centigrad[oi])\b/gi, "°C"],
      [/\b(?:chilometr|kilometr)[oi] orari[oa]?\b/gi, "km/h"], [/\bkm orari[oa]?\b/gi, "km/h"],
      [/ (?:(?:elevat[oaie] )?(?:al quadrato|alla seconda)|quadrat[oaie]|quadr[oi])(?!\p{L})/giu, "^2"], [/ (?:(?:elevat[oaie] )?(?:al cubo|alla terza)|cub[oi]|cubic[oaih]+e?)(?!\p{L})/giu, "^3"],
      [/\bnewton[ -]?(?:per )?metr[oi](?![\p{L}^])/giu, "N·m"], [/\bgradi\b/gi, "grado"], [/\bvolt\b/gi, "V"], [/\bcent\b/gi, "ct"], [/\bsec\b/gi, "s"],
      [/ alla meno (?:un[oa]?|prima|1)(?![\p{L}\d])/giu, "^-1"], [/ alla meno (?:due|seconda|2)(?![\p{L}\d])/giu, "^-2"],
      [/ (?:all’|(?:al|allo|alla|per|su) )(?=\p{L})/giu, "/"]],
    words: { m: "metr", cm: "centimetr", mm: "millimetr", km: "chilometr kilometr", dm: "decimetr", dam: "decametr", hm: "ettometr", nm: "nanometr", "μm": "micrometr",
      g: "gramm", kg: "chilogramm kilogramm chil kil", mg: "milligramm", hg: "ettogramm etto etti", t: "tonnellat", ha: "ettar", L: "litr l", mL: "millilitr ml", cL: "centilitr cl", dL: "decilitr dl", hL: "ettolitr hl",
      s: "second", min: "minut", h: "ora ore", d: "giorno giorni", N: "newton", kN: "kilonewton chilonewton", J: "joule", kJ: "kilojoule chilojoule", MJ: "megajoule", W: "watt", kW: "kilowatt chilowatt", MW: "megawatt", Wh: "wattora wattore", kWh: "kilowattora kilowattore chilowattora chilowattore",
      kV: "kilovolt chilovolt", A: "ampere", mA: "milliampere", C: "coulomb", Pa: "pascal", hPa: "ettopascal", kPa: "kilopascal chilopascal", Hz: "hertz", kHz: "kilohertz chilohertz", MHz: "megahertz", K: "kelvin",
      mol: "mole moli", M: "molar", atm: "atmosfer", rad: "radiant", D: "diottri", T: "tesla", eV: "elettronvolt", GB: "gigabyte", MB: "megabyte", "Ω": "ohm", "kΩ": "kiloohm kilohm", "°": "grado", "€": "euro EUR", ct: "centesim c" }
  },
  // Denaro (H.money, H.cents, SVG.money; vedi MOTOR.md): 2,50 € · 46 centesimi · 1 centesimo; sulle monete disegnate, «50c».
  // «centesimi» non sta in typed ma in units: altrimenti «50 centesimi» varrebbe come risposta a 50 €.
  money: { code: "EUR", sym: "€", before: false, space: NB, cent: NB + "centesimi", cent1: NB + "centesimo", coin: "c", coins: [1, 2, 5, 10, 20, 50, 100, 200], bills: [500, 1000, 2000, 5000, 10000, 20000, 50000], typed: /€|\beuro\b|\bEUR\b/gi },
  // Ora (H.time): 8:00, 19:05. Con l’articolo: gram.time(8, 0, "a") → «alle 8:00»
  time: clockTime,
  // Parole scritte dall’alunno: l’apostrofo al posto dell’accento o del troncamento (perche', e', po') non conta, né lo spazio
  // dopo l’apostrofo (l' area); valgono le due grafie dei numeri: centouno = centuno, centotto = centootto, ventunomila = ventunmila
  fold: s => s.replace(/([aeiouàèéìòù])'(?=$|[\s.,;:!?)])/g, "$1").replace(/' +/g, "'").replace(/centoo(?=tt)/g, "cento").replace(/centu(?=no|nd)/g, "centou").replace(/unmila/g, "unomila"),
  // I generatori scrivono sen, tg… (vedi FN, in alto)
  // Il prodotto: «×» alla primaria e «·» dalla 1ª media (curso = quello della lezione), anche negli esercizi m1–m5 che la
  // 1ª media riusa; «×» resta nelle misure (3 m × 4 m, 30 × 20 cm) e in 3×2
  genText: (s, curso, gen) => !FN_NAMES ? s : (curso >= 6 && /^m[1-6]\./.test(gen) ? s.replace(PER, (m, tieni) => tieni ? m : "·") : s)
    .replace(FN_TEX, (m, f) => f === "arccotg" ? "\\operatorname{arccot}" : "\\" + FN[f] + " ")
    .replace(FN_TXT, (m, x, f) => x + FN[f]),
  stage: g => g <= 5 ? `${g}ª primaria` : g <= 8 ? `${g - 5}ª media` : `${g - 8}ª superiore`,
  gram: { isOne, plural, v, sound, gender, noun, qty, some, count, np, il, un, the, a, no, det, adj, pp, prep, poss, pron, to, of, ord, ordNum, ordStem, part, frac, times, mult, et, and, time, clock, daytime, day, PLACE, PLACE_ABBR, PCT, NAMES, NOUNS: LEX, cap, tidy, wrap, digits },
  ui: {
    site: "Offlined WikiAula",
    tagline: "L’aula libera",
    grade: "Anno {g}",
    mastery: ["Da iniziare", "Provato", "Familiare", "Sicuro", "Padroneggiato"],
    masteryHelp: `Esercitati per salire di livello: Familiare (50${PCT}%), Sicuro (80${PCT}%) e Padroneggiato (80${PCT}% in un altro giorno, nel ripasso o nella verifica dell’unità).`,
    level: "Livello {n}",
    xp: "{n} XP",
    streak: "{n} giorni di fila",
    streak1: "1 giorno di fila",
    goal: "Obiettivo di oggi: {a}/{b} XP",
    goalDone: "Obiettivo di oggi raggiunto!",
    practice: "Esercizi",
    practiceStart: "Inizia gli esercizi",
    practiceNoLoad: "Non è stato possibile caricare gli esercizi. Ricarica la pagina; se non cambia nulla, forse il file del corso è incompleto e bisogna scaricarlo di nuovo.",
    reload: "Ricarica la pagina",
    practiceAgain: "Esercitati ancora",
    practiceIntro: "{n} esercizi, ogni volta diversi. Quelli che sbagli tornano più avanti nel ripasso.",
    check: "Controlla",
    next: "Continua",
    finish: "Vedi il risultato",
    correct: "Giusto!",
    wrong: "Non è corretto.",
    rightAnswer: "Risposta corretta: {a}",
    yourAnswer: "La tua risposta: {a}",
    showSolution: "Mostra la soluzione",
    solution: "Soluzione",
    empty: "Scrivi una risposta",
    combo: "{n} risposte giuste di fila",
    questionOf: "Esercizio {a} di {b}",
    result: "Risultato",
    score: "Risposte giuste: {a} su {b}",
    xpEarned: "+{n} XP",
    masteryUp: "Nuovo livello: {m}!",
    masteryKeep: "Livello: {m}",
    perfect: "Tutto giusto!",
    nextLesson: "Lezione successiva",
    backPortal: "Torna al corso",
    askTutor: "Chiedi a Michael Knowledge",
    askTutorLesson: "Fattelo spiegare da Michael Knowledge",
    aiName: "Michael Knowledge",
    aiChecking: "Controllo la tua risposta",
    aiThinking: "Sto pensando",
    aiWaking: "Mi preparo",
    aiQueued: "Finisco un’altra risposta",
    aiSecs: "{n} s",
    aiSkip: "Salta",
    aiContinue: "Continua a parlare con Michael Knowledge",
    aiFailed: "Michael Knowledge non è riuscito a controllare la tua risposta.",
    aiFailedExplain: "Michael Knowledge non è riuscito a rispondere in questo momento.",
    yes: "Sì", no: "No",
    close: "Chiudi",
    hintList: "Separa i numeri con il punto e virgola. Esempio: 1; 2; 4",
    hintListSemi: "Separa i numeri con il punto e virgola. Esempio: 0,5; 2; −3",
    hintNum: "Usa la virgola per i decimali. Esempio: 2,5",
    hintFrac: "Scrivi la frazione con una barra. Esempio: 3/4",
    hintExpr: "Esempio: 3x^2 − 2x + 1 (^ per le potenze)",
    hintFactors: "Scrivi i fattori primi con le potenze, separati da uno spazio. Esempio: 2^3 5",
    hintMulti: "Segna tutte le risposte corrette",
    unitTest: "Verifica dell’unità",
    unitTestIntro: `{n} esercizi su tutte le lezioni dell’unità. Con il 75${PCT}% di risposte giuste vinci la medaglia.`,
    unitTestStart: "Inizia la verifica",
    unitPassed: "Verifica superata! Hai vinto la medaglia dell’unità.",
    unitFailed: `Per superare la verifica serve il 75${PCT}%. Ripassa e riprova!`,
    unitMedal: "Medaglia vinta",
    lessons: "Lezioni",
    lessonN: "Lezione {a} di {b}",
    unitN: "Unità {n}",
    continueHere: "Continua da qui",
    soon: "In preparazione",
    mastered: "Padroneggiate: {a} su {b}",
    cardLesson: "Lezione {n}",
    cardMin: "{n} min",
    cardExt: "Approfondimento",
    cardBest: `Risultato migliore: {n}${PCT}%`,
    cardSessions: "{n} sessioni di esercizi",
    cardSessions1: "1 sessione di esercizi",
    cardReview: "Da ripassare",
    cardUnitTodo: "Completa le lezioni e vinci la medaglia",
    scNone: "Da iniziare",
    scMastered: "Padroneggiate: {a} su {b}",
    review: "Ripasso",
    reviewDue: "Oggi hai {n} lezioni da ripassare.",
    reviewDue1: "Oggi hai 1 lezione da ripassare.",
    reviewNone: "Per ora non hai niente da ripassare. Torna domani!",
    reviewStart: "Inizia il ripasso",
    reviewFree: "Ripasso libero",
    reviewFreeIntro: "Esercizi misti sulle lezioni che hai già provato.",
    reviewEmpty: "Quando ti eserciterai su una lezione, qui compariranno i suoi ripassi.",
    reviewDone: "Ripasso completato!",
    toastAch: "Traguardo sbloccato!",
    toastXp: "+{n} XP",
    myProgress: "I miei progressi",
    totalXp: "Esperienza",
    answers: "Risposte",
    accuracy: "Risposte giuste",
    bestStreak: "Serie più lunga",
    days: "{n} giorni",
    days1: "1 giorno",
    achievements: "Traguardi",
    courses: "Corsi",
    activity: "Attività delle ultime settimane",
    dailyGoal: "Obiettivo giornaliero",
    goalOpts: { 20: "Tranquillo · 20 XP", 50: "Normale · 50 XP", 100: "Intenso · 100 XP" },
    exportBtn: "Salva una copia dei progressi",
    importBtn: "Carica una copia dei progressi",
    importOk: "Progressi caricati.",
    importBad: "Questo file non è una copia dei progressi di Offlined WikiAula.",
    resetBtn: "Cancella tutti i miei progressi",
    resetAsk: "Vuoi davvero cancellare tutti i tuoi progressi in Offlined WikiAula? Non si può annullare.",
    savedLocal: "I tuoi progressi sono salvati in questo browser. Ogni tanto salvane una copia per non perderli.",
    savedOfflined: "I tuoi progressi sono salvati nel tuo profilo di Offlined.",
    continueLast: "Continua: {t}",
    startCourse: "Inizia il corso",
    seenOk: "Lezione letta",
    noJs: "Attiva JavaScript per esercitarti con esercizi sempre nuovi.",
  },
  ach: {
    first: ["Primo passo", "Completa la tua prima sessione di esercizi"],
    perfect: ["Impeccabile", "Completa una sessione senza errori"],
    combo10: ["Inarrestabile", "Dai 10 risposte giuste di fila"],
    streak3: ["Costanza", "Esercitati per 3 giorni di fila"],
    streak7: ["Una settimana", "Esercitati per 7 giorni di fila"],
    streak30: ["Un mese", "Esercitati per 30 giorni di fila"],
    master1: ["Padronanza", "Padroneggia la tua prima lezione"],
    master10: ["Grande talento", "Padroneggia 10 lezioni"],
    unit1: ["Medaglia", "Supera per la prima volta la verifica di un’unità"],
    answers100: ["Cento", "Rispondi a 100 esercizi"],
    answers1000: ["Mille", "Rispondi a 1000 esercizi"],
    review1: ["Buona memoria", "Completa un ripasso"],
    reader10: ["Topo di biblioteca", "Leggi 10 lezioni"],
    goal7: ["Obiettivo raggiunto", "Raggiungi il tuo obiettivo giornaliero per 7 giorni"],
    course: ["Corso completo", "Padroneggia tutte le lezioni di un corso"],
  },

  // ── Generatori di esercizi ──────────────────────────────────────────────
  gen: {
    yesno: ["Sì", "No"],
  },
};
})();
