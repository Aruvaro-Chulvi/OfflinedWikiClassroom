/* WikiAula — testi di gen/mat11u3.js in italiano (3ª superiore, unità di algebra). m11.al.racional è usato anche dal corso di
   1ª superiore (mat9); m11.al.irracional, .inec1 e .inecracional, dal corso di 2ª superiore (mat10).
   Notazione degli intervalli: S.m11.nota (it/mat11u1.js). Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
// (3ª)
// Il codice scrive le soluzioni come elenco, «−2; 3»: qui «x = −2 oppure x = 3»
const opp = (s, x = "x") => IT.and(String(s).split("; ").map(v => `${x} = ${v}`), "oppure");
const oppFine = s => s.replace(/x = (−?\d+(?:; −?\d+)+)$/, (m, l) => opp(l));   // alla fine di una catena di passaggi
const soluz = s => `${/;/.test(s) ? "Soluzioni" : "Soluzione"}: <b>${opp(s)}</b>.`;
const men = n => n < 0 ? "−" + -n : String(n);
const tratti = s => s.replace(/: ([+−]); /g, ": $1, ");   // schema dei segni: un tratto dopo l’altro
// (/3ª)
const T = {
  // m11.al.racional
  ec_q: e => `Risolvi l’equazione: <b>${e}</b>`,
  rac_s: (steps, x) => `Moltiplichiamo i due membri per il denominatore (che non può essere 0): ${steps} → <b>x = ${x}</b>. Questo valore non annulla il denominatore: va bene.`,
  // m11.al.irracional (il codice scrive «x = 2; 5»: qui «x = 2 oppure x = 5»)
  ec_hint_set: "Scrivi tutte le soluzioni separate dal punto e virgola. Per esempio: −2; 3",
  irr_s: (steps, checks, ok) => `La radice è già isolata: eleviamo al quadrato i due membri: ${steps.replace(/x = (−?\d+); (−?\d+)$/, "x = $1 oppure x = $2")}. Verifichiamo sostituendo nell’equazione di partenza (elevando al quadrato possono comparire soluzioni non accettabili): ${checks}. ${/;/.test(ok) ? "Soluzioni" : "Soluzione"}: ${ok.replace(/x = (−?\d+); (−?\d+)/, "x = $1 oppure x = $2")}.`,
  irr_chk: (x, lhs, rhs, ok) => `x = ${x}: ${lhs === null ? "compare la radice di un numero negativo ✗" : `${lhs} e l’altro membro vale ${rhs} ${ok ? "✓" : "✗"}`}`,
  // m11.al.inec1, m11.al.inecracional
  in_q: e => `Risolvi la disequazione: <b>${e}</b>`,
  in1_s: (steps, r) => `${steps}: <b>${r}</b>.`,
  in1_flip: " (dividendo per un numero negativo, cambia il verso)",
  inr_s: (a, b, r, closedA, lo, hi, pos, rel) => `Il numeratore si annulla per x = ${a} e il denominatore per x = ${b}. Schema dei segni: in ]−∞; ${lo}[ i due fattori sono negativi (quoziente +); tra ${lo} e ${hi} uno è positivo e l’altro negativo (quoziente −); in ]${hi}; +∞[ i due fattori sono positivi (quoziente +). Cerchiamo i valori ${rel} 0: ${pos ? "all’esterno" : "in mezzo"}. ${IT.cap(IT.il(b))} è sempre escluso (annulla il denominatore)${closedA ? `; ${IT.il(a)} invece è compreso, perché lì la frazione vale 0` : ""}. Soluzione: <b>${r}</b>.`,
  // ── Resto del corso di 3ª superiore ──
  // m11.al.bicuadrada
  bic_s: (eq, t1, t2, neg, a, sols) => `Poniamo t = x²: ${eq} → t = ${men(t1)} oppure t = ${t2}. Torniamo all’incognita iniziale, x = ±√t: ${neg < 0 ? `t = ${men(neg)} non dà soluzioni reali (x² non può essere negativo); t = ${a * a} dà x = ±${a}` : `t = ${t2} dà x = ±${Math.sqrt(t2)}; t = ${t1} dà ${t1 ? `x = ±${Math.sqrt(t1)}` : "x = 0"}`}. ${soluz(sols)}`,
  // m11.al.ecfalsa
  ef_t: {
    s0: (den, a, st, xs, bad, good) => `Moltiplichiamo i due membri per ${den} (C.E.: x ≠ ${a}): ${st} → ${opp(xs)}. Ma x = ${bad} annulla il denominatore (comparirebbe una divisione per 0): non è accettabile. Soluzione: <b>x = ${good}</b>.`,
    q1: ". Qual è la sua soluzione?",
    none: "Non ha soluzioni",
    s1: (den, st, a) => `Moltiplichiamo per ${den} (C.E.: x ≠ ${a}): ${st}. Ma x = ${a} annulla il denominatore: non è accettabile. L’equazione <b>non ha soluzioni</b>.`,
    s2: (iso, st, chk, ok) => `Prima isoliamo la radice: ${iso}. Eleviamo al quadrato: ${oppFine(st)}. Verifichiamo sostituendo nell’equazione iniziale: ${chk}. ${soluz(ok)}`,
    s3: (iso, sq1, iso2, sq2, chk, ok) => `Ci sono due radici: ne isoliamo una, ${iso}, ed eleviamo al quadrato (il secondo membro è il quadrato di un binomio): ${sq1}. Isoliamo la radice che resta: ${iso2}. Eleviamo di nuovo: ${oppFine(sq2)}. Verifichiamo sostituendo nell’equazione iniziale: ${chk}. ${soluz(ok)}`,
  },
  // m11.al.exponencial
  exp_s: (k, eq, t1, t2, te, sols) => `Poiché ${k}<sup>2x</sup> = (${k}<sup>x</sup>)², poniamo t = ${k}<sup>x</sup>: ${eq} → t = ${men(t1)} oppure t = ${t2}. Torniamo alla x: ${te.map(([t, e]) => e === null ? `${k}<sup>x</sup> = ${men(t)} non ha soluzioni (una potenza con base positiva non è mai negativa)` : `${k}<sup>x</sup> = ${t} dà x = ${e}`).join("; ")}. ${soluz(sols)}`,
  // m11.al.sistema
  sis_q: e => `Risolvi il sistema. Ha due soluzioni, (x₁; y₁) e (x₂; y₂): scrivi per prima quella con la x minore. ${e}`,
  sis_f: ["x₁", "y₁", "x₂", "y₂"],
  sis_and: " e ",
  sis_s: (y, sub, quad, xs, ys, pairs) => `Dalla prima equazione, y = ${y}. Sostituiamo nella seconda: ${sub} → ${quad} → ${opp(xs)}. A ogni x corrisponde la sua y: ${ys}. Le soluzioni sono <b>${pairs}</b>.`,
  sis_cr: (y, r2, q2, q1, ys, pairs) => `Ricaviamo y dall’equazione della retta: y = ${y}. Sostituiamo in quella della circonferenza: x² + (${y})² = ${r2} → ${q2} → (dividendo per 2) ${q1}. A ogni x corrisponde la sua y: ${ys}. Sono i due punti di intersezione della retta e della circonferenza: <b>${pairs}</b>.`,
  // m11.al.inec2
  in2_t: {
    s: (poly, fac, r1, r2, a, inside, rel, strict, ok) => `Scomponiamo in fattori: ${poly} = ${fac}, con radici ${r1} e ${r2}. Poiché a = ${men(a)} ${a > 0 ? "&gt; 0, la parabola è rivolta verso l’alto: è negativa tra le radici e positiva all’esterno" : "&lt; 0, la parabola è rivolta verso il basso: è positiva tra le radici e negativa all’esterno"}. Cerchiamo i valori ${rel} 0: ${inside ? "tra le radici" : "all’esterno delle radici"}${strict ? "" : ", radici comprese (parentesi verso l’interno)"}. Soluzione: <b>${ok}</b>.`,
    sa: (c, less, ok) => `x² non è mai negativo, quindi x² + ${c} ≥ ${c} &gt; 0 per ogni x (la parabola non incontra l’asse x e sta tutta sopra). ${less ? "La disequazione non è mai verificata" : "La disequazione è sempre verificata"}: <b>${ok}</b>.`,
    sb: (poly, sq, r, rel, ok) => `${poly} = ${sq}, un quadrato: non è mai negativo e vale 0 solo per x = ${r} (radice doppia). Cerchiamo i valori ${rel} 0: <b>${ok}</b>.`,
  },
  // m11.al.inecpol
  ip_t: {
    fz: (e, f1, f2) => `Raccogliamo a fattore comune la x e scomponiamo il trinomio: ${e} = ${f1} = ${f2}. `,
    s0: (how, pts, tram, rel, ok) => `${how}I fattori si annullano per x = ${IT.and(pts.split("; "))}. Schema dei segni (proviamo un numero di ogni tratto): ${tratti(tram)}. Cerchiamo i valori ${rel} 0: <b>${ok}</b>.`,
    s1: (m, den, red, z, b, tram, rel, ok) => `Non si può moltiplicare per ${den}, perché non ne conosciamo il segno. Portiamo ${IT.il(m)} nell’altro membro e riduciamo a una sola frazione: ${red} ${rel} 0. Punti: ${z} (annulla il numeratore) e ${b} (annulla il denominatore, non è mai compreso). Schema dei segni: ${tratti(tram)}. Soluzione: <b>${ok}</b>.`,
    q2: e => `Un’impresa ha un utile di B(x) = ${e} migliaia di euro se fabbrica x migliaia di pezzi. Per quali valori di x è in attivo (B(x) &gt; 0)?`,
    s2: (e, r1, r2, ok, n1, n2) => `Radici di ${e} = 0: x = ${r1} e x = ${r2}. Poiché a = −1 &lt; 0, la parabola è rivolta verso il basso: è positiva <b>tra</b> le radici. L’impresa è in attivo se fabbrica tra ${n1} e ${n2} pezzi: <b>${ok}</b>.`,
    q3: (e1, e2) => `Risolvi il sistema di disequazioni: <b>${e1}</b>; <b>${e2}</b>`,
    s3: (e1, s1, e2, s2, frac, ok) => `Risolviamo ogni disequazione separatamente. ${e1}: la parabola è negativa tra le sue radici, ${s1}. ${e2}: ${frac ? "una frazione con il numeratore positivo è positiva se lo è il suo denominatore, quindi " : ""}${s2}. La soluzione del sistema è l’intersezione (le x che verificano tutte e due): <b>${ok}</b>.`,
  },
  // m11.al.gauss, .gausstipo
  ga_q: e => `Risolvi il sistema con il metodo di Gauss:${e}`,
  ga_f: ["x", "y", "z"],
  ga_s: (ops, tri, back, x, y, z) => `Otteniamo degli zeri sotto la diagonale. ${ops}. Il sistema a scala è:${tri} Lo risolviamo dal basso verso l’alto. Dalla terza equazione: ${back[0]}. Dalla seconda, con quel valore di z: ${back[1]}. Dalla prima: ${back[2]}. Soluzione: <b>x = ${x}, y = ${y}, z = ${z}</b>.`,
  ga_tipo_q2: e => `Riduci a scala il sistema e indica di che tipo è (osserva la terza equazione):${e}`,
  ga_tipo_s2: (last, k) => `Nella terza equazione i coefficienti di x, y e z sono la somma di quelli delle altre due. Con E₃ − E₁ − E₂ otteniamo ${last}${k === 1 ? ", un’equazione che non dice niente: restano due equazioni per tre incognite e il sistema è <b>indeterminato</b> (infinite soluzioni)" : ", che è falso: il sistema è <b>impossibile</b> (nessuna soluzione)"}.`,
  ga_tipo_q: e => `Riducendo a scala un sistema con il metodo di Gauss otteniamo questo. Di che tipo è il sistema?${e}`,
  ga_tipos: ["Determinato (una soluzione)", "Indeterminato (infinite soluzioni)", "Impossibile (nessuna soluzione)"],
  ga_tipo_s: [
    "L’ultima equazione dà un valore preciso di z e dalle altre si ricavano y e x: <b>una sola soluzione</b>, il sistema è determinato.",
    "L’ultima equazione è 0 = 0: un’incognita resta libera e ci sono <b>infinite soluzioni</b>, il sistema è indeterminato.",
    "L’ultima equazione è 0 = b con b ≠ 0, che è falso: il sistema <b>non ha soluzioni</b>, è impossibile.",
  ],
};
IT.wrap(T);
Object.assign(S, T);
})();
