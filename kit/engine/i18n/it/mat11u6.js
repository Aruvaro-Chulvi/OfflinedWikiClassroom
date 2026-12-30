/* WikiAula — testi di gen/mat11u6.js in italiano (3ª superiore, unità 6: Geometria analitica del piano). m11.ga.general e
   m11.ga.posicion sono usati anche dal corso di 2ª superiore (mat10). La retta in forma implicita è Ax + By + C = 0, come nelle
   lezioni di 3ª. Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const T = {
  // m11.ga.general
  ga_hint_frac: "Se non è un numero intero, scrivilo come frazione. Per esempio: −3/4",
  ga_gen_q: e => `Data la retta <b>${e}</b>, calcola il suo coefficiente angolare e la sua ordinata all’origine.`,
  ga_gen_f: ["Coefficiente angolare m", "Ordinata all’origine q"],
  ga_gen_s: (e, m, n) => `Ricaviamo y: ${e}. Coefficiente angolare <b>${m}</b> e ordinata all’origine <b>${n}</b>.`,
  // m11.ga.posicion
  ga_pos_q: (r, s) => `Qual è la posizione reciproca delle rette <b>${r}</b> e <b>${s}</b>?`,
  ga_pos_opts: ["Incidenti", "Parallele", "Coincidenti"],
  ga_pos_s: [
    "I coefficienti di x e y non sono proporzionali: le rette si incontrano in un punto, sono <b>incidenti</b>.",
    "I coefficienti di x e y sono proporzionali, ma i termini noti no: le rette sono <b>parallele</b>.",
    "Tutti i coefficienti sono proporzionali: sono la stessa retta, cioè <b>coincidenti</b>.",
  ],
  // ── Resto del corso di 3ª superiore ──
  ga_hint_eq: "Scrivi l’equazione in forma esplicita. Per esempio: y = 2x − 3 (oppure y = −x/2 + 1)",
  // m11.ga.pendiente, .dospuntos, .puntopendiente
  ga_pend_q: (A, B) => `Calcola il coefficiente angolare della retta che passa per A${A} e B${B}.`,
  ga_pend_s: (e, r) => `m = (y₂ − y₁)/(x₂ − x₁) = ${e} = <b>${r}</b>.`,
  ga_dos_q: (A, B) => `Scrivi in forma esplicita l’equazione della retta che passa per A${A} e B${B}.`,
  ga_dos_s: (e, m, A, pp, r) => `Coefficiente angolare: m = (y₂ − y₁)/(x₂ − x₁) = ${e} = ${m}. Retta per il punto A${A}: ${pp === r ? `<b>${r}</b>` : `${pp}. Ricaviamo y: <b>${r}</b>`}.`,
  ga_pp_q: (P, m) => `Scrivi in forma esplicita l’equazione della retta che passa per P${P} e ha coefficiente angolare ${m}.`,
  ga_pp_s: (e, r) => `Retta per un punto, y − y₀ = m(x − x₀): ${e === r ? `<b>${r}</b>` : `${e}. Ricaviamo y: <b>${r}</b>`}.`,
  // m11.ga.corte
  ga_corte_q: (r, s) => `Calcola il punto di intersezione delle rette <b>${r}</b> e <b>${s}</b>.`,
  ga_corte_mul: (a, b) => `Risolviamo il sistema con il metodo di riduzione. Per eliminare la y, prendiamo ${a} e ${b} e sottraiamo membro a membro`,
  ga_corte_e: (i, k, nk) => k === 1 ? `la ${i}ª così com’è` : `la ${i}ª moltiplicata per ${nk}`,
  ga_corte_s: (st1, st2, x, y) => `${st1}. Sostituiamo nella 1ª: ${st2}. Punto di intersezione: <b>(${x}; ${y})</b>.`,
  // m11.ga.paralelaperp
  ga_par_q: (r, P) => `Scrivi in forma esplicita l’equazione della retta parallela a <b>${r}</b> che passa per P${P}.`,
  ga_perp_q: (r, P) => `Scrivi in forma esplicita l’equazione della retta perpendicolare a <b>${r}</b> che passa per P${P}.`,
  ga_par_s: (m, e, r) => `Le rette parallele hanno lo stesso coefficiente angolare, m = ${m}. ${e === r ? "" : `${e} → `}<b>${r}</b>.`,
  ga_perp_s: (m, mp, e, r) => `Se una retta ha coefficiente angolare ${m}, le sue perpendicolari hanno coefficiente angolare −1/m = ${mp}. ${e === r ? "" : `${e} → `}<b>${r}</b>.`,
  // m11.ga.distpp, .distpr
  ga_dpp_q: (A, B) => `Calcola la distanza tra A${A} e B${B} (arrotonda ai centesimi).`,
  ga_dpp_s: (e, r, ex) => `d = √((x₂ − x₁)² + (y₂ − y₁)²) = ${e} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ga_dpr_q: (P, r) => `Calcola la distanza del punto P${P} dalla retta <b>${r}</b> (arrotonda ai centesimi).`,
  ga_dpr_s: (e, r, ex) => `d = |Ax₀ + By₀ + C| / √(A² + B²) = ${e} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ga_dpar_q: (r, s) => `Calcola la distanza tra le rette parallele <b>${r}</b> e <b>${s}</b> (arrotonda ai centesimi).`,
  ga_dpar_s: (P, sub, r, short, e) => `Prendiamo un punto della prima retta (diamo a x un valore e ricaviamo y, o viceversa): ${P}. La sua distanza dalla seconda: d = ${sub} ${e} <b>${r}</b>. (Scorciatoia, perché A e B sono gli stessi nelle due equazioni: ${short}.)`,
  // m11.ga.angulo
  ga_ang_q: (r, s) => `Calcola l’angolo tra le rette <b>${r}</b> e <b>${s}</b>, in gradi (arrotonda ai centesimi).`,
  ga_ang_m: (m1, m2, e, r, ex) => `Con i coefficienti angolari, m₁ = ${m1} e m₂ = ${m2}: tan α = |(m₂ − m₁)/(1 + m₁ · m₂)| = ${e} → α ${ex ? "=" : "≈"} <b>${r}°</b>.`,
  ga_ang_s: (n, e, r, ex) => `Con i vettori normali (A; B), cioè ${n} (l’angolo è lo stesso che con i vettori direzione): ${e} → α ${ex ? "=" : "≈"} <b>${r}°</b>.`,
  ga_ang_n: (u, v) => `${u} e ${v}`,
  // m11.ga.mediatriz
  ga_med_q: (A, B) => `Scrivi in forma esplicita l’equazione dell’asse del segmento di estremi A${A} e B${B}.`,
  ga_med_s: (eq, gen, r, M, m, mp) => `Un punto P(x; y) dell’asse è equidistante da A e da B: ${eq}. Sviluppando i quadrati, x² e y² si eliminano e resta ${gen}. Ricaviamo y: <b>${r}</b>. Verifica: passa per il punto medio M${M} e il suo coefficiente angolare, ${mp}, è quello delle perpendicolari ad AB (che ha coefficiente angolare ${m}).`,
  // m11.ga.formas
  gf_t: {
    q0: (P, v) => `Qual è l’equazione in forma implicita della retta che passa per P${P} con vettore direzione v = ${v}?`,
    s0c: (cont, cruz) => `Equazione in forma simmetrica: ${cont}. Eliminiamo i denominatori moltiplicando in croce: ${cruz}.`,
    s0v: x => `Il vettore direzione (0; ±1) è verticale: la retta è x = ${x}.`,
    s0e: r => `Portiamo tutto al primo membro (e semplifichiamo, con il coefficiente di x positivo): <b>${r}</b>.`,
    q1: (Q, e) => `Il punto Q${Q} appartiene alla retta <b>${e}</b>?`,
    yn: ["Sì", "No"],
    s1: (ex, t1, ey, t2, yes) => `Cerchiamo un t che vada bene per tutte e due le coordinate. Dalla x: ${ex} → t = ${t1}. Dalla y: ${ey} → t = ${t2}. ${yes ? "Il valore di t è lo stesso: <b>sì</b>, il punto appartiene alla retta." : "I due valori di t sono diversi: <b>no</b>, il punto non appartiene alla retta."}`,
    q2: (A, B) => `Qual è l’equazione della retta che passa per A${A} e B${B}?`,
    nope: "Non ha un’equazione",
    s2: (a, r) => `I due punti hanno la stessa x: la retta è <b>verticale</b> e non ha coefficiente angolare (non si può scrivere come y = mx + q). Tutti i suoi punti hanno x = ${a}: <b>${r}</b>.`,
    q3: (A, B) => `Quali di queste sono equazioni parametriche della retta che passa per A${A} e B${B}?`,
    s3: (v, A, r) => `Un vettore direzione è AB = ${v} e un punto è A${A}: <b>${r}</b>. (Con B o con un altro multiplo di AB otterremmo altre equazioni parametriche della stessa retta.)`,
  },
  // m11.ga.lugar
  gl_t: {
    q0: (r, s) => `Quali sono le bisettrici degli angoli formati dalle rette <b>${r}</b> e <b>${s}</b>?`,
    s0: (eq, e1, e2, r1, r2) => `I punti delle bisettrici sono equidistanti dalle due rette: ${eq}. Due valori assoluti sono uguali se le espressioni al loro interno sono uguali o opposte: ${e1} oppure ${e2}. Semplificando: <b>${r1}</b> e <b>${r2}</b> (perpendicolari tra loro).`,
    q1: e => `Trova il centro (a; b) e il raggio r della circonferenza <b>${e}</b>.`,
    pair: (a, b) => `${a} e ${b}`,
    f: ["a (centro)", "b (centro)", "r (raggio)"],
    s1: (cs, red, C, r) => `Completiamo i quadrati (prendiamo la metà del coefficiente e sottraiamo il suo quadrato): ${cs}. Portiamo i numeri al secondo membro: ${red}. Centro <b>${C}</b> e raggio <b>${r}</b>.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
