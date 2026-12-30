/* WikiAula — testi di gen/mat11u7.js in italiano (3ª superiore, unità 7: Le coniche). Coordinate con il punto e virgola: S.m11.nota
   (it/mat11u1.js); a è sempre il semiasse maggiore dell’ellisse, come nelle lezioni. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const T = {
  // m11.co.circcr
  co_cr_q: e => `Calcola il centro e il raggio della circonferenza <b>${e}</b>.`,
  co_cr_f: ["Centro: x", "Centro: y", "Raggio"],
  co_cr_s: (g, c, red, a, b, r2, r) => `Raggruppiamo: ${g}. Completiamo i quadrati (prendiamo la metà del coefficiente e sottraiamo il suo quadrato): ${c}. Portiamo i numeri al secondo membro: ${red}. Centro <b>(${a}; ${b})</b> e r = √${r2} = <b>${r}</b>.`,
  co_es_q: e => `Che cosa rappresenta l’equazione <b>${e}</b>?`,
  co_es_opts: ["Una circonferenza", "Un solo punto", "Nessun punto"],
  co_es_s: (g, c, red, t, C) => `Raggruppiamo e completiamo i quadrati: ${g} → ${c} → ${red}. ${t === 0 ? "Il secondo membro è positivo: è una <b>circonferenza</b>." : t === 1 ? `Una somma di quadrati vale 0 solo se tutti e due valgono 0: è <b>un solo punto</b>, ${C}.` : "Una somma di quadrati non può essere negativa: <b>nessun punto</b> soddisfa l’equazione."}`,
  // m11.co.circec
  co_ce_q: (C, r) => `Qual è l’equazione in forma generale della circonferenza di centro C${C} e raggio ${r}?`,
  co_ce_s: (red, dev, e) => `Equazione con centro e raggio: ${red}. Sviluppiamo i quadrati: ${dev}. Portiamo tutto al primo membro: <b>${e}</b>.`,
  // m11.co.circpos
  cp_t: {
    q0: (l, C, r) => `Qual è la posizione della retta <b>${l}</b> rispetto alla circonferenza di centro ${C} e raggio ${r}?`,
    opts: ["Secante", "Tangente", "Esterna"],
    s0: (num, d, r, t) => `Confrontiamo la distanza del centro dalla retta con il raggio: d = ${num}. ${t === 0 ? `d = ${d} &lt; r = ${r}: la retta incontra la circonferenza in due punti, è <b>secante</b>.` : t === 1 ? `d = r = ${r}: la retta tocca la circonferenza in un solo punto, è <b>tangente</b>.` : `d = ${d} &gt; r = ${r}: la retta non incontra la circonferenza, è <b>esterna</b>.`}`,
    q1: (C, l) => `Trova il raggio della circonferenza di centro ${C} tangente alla retta <b>${l}</b>.`,
    sep: " e ",
    f1: "Raggio",
    s1: (num, eq, r) => `Se la retta è tangente, il raggio è la distanza del centro dalla retta: r = ${num}. La circonferenza è ${eq}. Raggio: <b>${r}</b>.`,
    q2: (P, r2) => `Quali sono le rette tangenti alla circonferenza <b>x² + y² = ${r2}</b> che passano per il punto esterno P${P}?`,
    s2: (l, eq, quad, m1, m2, ok) => `Le rette per P sono ${l}. Sono tangenti se la loro distanza dal centro (0; 0) è uguale al raggio: ${eq}. Elevando al quadrato e raggruppando: ${quad}, che dà m = ${m1} oppure m = ${m2}. Tangenti: <b>${ok}</b>.`,
  },
  // m11.co.elipse
  co_fo_q: e => `Dove si trovano i fuochi dell’ellisse <b>${e}</b>?`,
  co_fo_s: (a2, v, a, b, c, ok) => `Il denominatore maggiore, ${a2}, sta sotto ${v}: l’asse maggiore è ${v === "y²" ? "verticale (asse y)" : "orizzontale (asse x)"}. a = ${a}, b = ${b} e c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}. Fuochi: <b>${ok}</b>.`,
  co_ee_q: (F, a) => `Qual è l’equazione dell’ellisse con centro nell’origine, fuochi ${F} e semiasse maggiore ${a}?`,
  co_ee_s: (a, c, b2, vert, ok) => `Nell’ellisse b² = a² − c² = ${a * a} − ${c * c} = ${b2}. I fuochi sono sull’asse ${vert ? "y: il denominatore maggiore va sotto y²" : "x: il denominatore maggiore va sotto x²"}: <b>${ok}</b>.`,
  co_el_q: e => `Per l’ellisse <b>${e}</b>, calcola il semiasse maggiore a, il semiasse minore b e la semidistanza focale c.`,
  co_el_f: ["a", "b", "c"],
  co_el_s: (a, b, c) => `a² e b² sono i denominatori (a² è il maggiore): a = ${a}, b = ${b}. Nell’ellisse a² = b² + c², quindi c = √(a² − b²) = <b>${c}</b>.`,
  co_ex_q: e => `Calcola l’eccentricità dell’ellisse <b>${e}</b> (arrotonda ai centesimi).`,
  co_ex_s: (c, a, r, ex) => `e = c/a = ${c}/${a} ${ex ? "=" : "≈"} <b>${r}</b> (nell’ellisse è sempre compresa tra 0 e 1).`,
  // m11.co.hiperbola
  co_he_q: (a, c) => `Qual è l’equazione dell’iperbole con centro nell’origine, vertici (±${a}; 0) e fuochi (±${c}; 0)?`,
  co_he_s: (a, c, b2, ok) => `Nell’iperbole c² = a² + b², quindi b² = c² − a² = ${c * c} − ${a * a} = ${b2}. I vertici e i fuochi sono sull’asse x: il termine positivo è quello in x². <b>${ok}</b>.`,
  co_hi_q: e => `Per l’iperbole <b>${e}</b>, calcola c (la semidistanza focale) e il coefficiente angolare positivo dei suoi asintoti.`,
  co_hi_f: ["c", "Coefficiente angolare dell’asintoto"],
  co_hi_s: (a, b, c, m, vert) => `${vert ? "Il termine positivo è quello in y²: l’asse è verticale (non conta il denominatore maggiore, ma il segno). " : ""}Nell’iperbole c² = a² + b²: c = √(${a * a} + ${b * b}) = <b>${c}</b>. Per gli asintoti uguagliamo a 0 il primo membro e ricaviamo y: y = ±${vert ? "(a/b)" : "(b/a)"}x, con coefficiente angolare positivo <b>${m}</b>.`,
  // m11.co.parabola
  co_pa_q: e => `Calcola le coordinate del fuoco della parabola <b>${e}</b>.`,
  co_pa_f: ["Fuoco: x", "Fuoco: y"],
  co_pa_s: (eq, p, V, v, F, d, open, disp) => `Confrontiamo con ${v === "x" ? "y² = 2px" : "x² = 2py"}: ${eq}, quindi p = ${p}. ${disp ? `Il vertice è traslato in ${V}; ` : "Il vertice è nell’origine; "}il fuoco è a distanza |p|/2 dal vertice, verso ${open}: <b>${F}</b>. La direttrice è ${d}.`,
  co_pa_dir: ["destra", "sinistra", "l’alto", "il basso"],
  // m11.co.tipo
  co_tipo_q: e => `Quale conica rappresenta l’equazione <b>${e}</b>?`,
  co_tipos: ["Circonferenza", "Ellisse", "Iperbole", "Parabola"],
  co_tipo_g: "Per riconoscere la conica basta guardare i termini in x² e y² (gli altri la traslano soltanto). ",
  co_tipo_s: ["x² e y² con lo stesso coefficiente e lo stesso segno: <b>circonferenza</b>.", "x² e y² con coefficienti diversi ma dello stesso segno: <b>ellisse</b>.", "x² e y² con segni opposti: <b>iperbole</b>.", "Solo una delle due variabili è al quadrato: <b>parabola</b>."],
};
IT.wrap(T);
Object.assign(S, T);
})();
