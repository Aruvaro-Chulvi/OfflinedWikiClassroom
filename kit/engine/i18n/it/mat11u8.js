/* WikiAula — testi di gen/mat11u8.js in italiano (3ª superiore, unità 8: Le funzioni). m11.fu.dominio è usato anche dal corso di
   2ª superiore (mat10). Notazione degli intervalli: S.m11.nota (it/mat11u1.js). Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
// (3ª)
const mn = n => n < 0 ? "−" + -n : String(n);
const oriz = h => `verso ${h > 0 ? "destra" : "sinistra"}`, vert = v => `verso ${v > 0 ? "l’alto" : "il basso"}`;
const DISP = ["È uguale a f(x): la funzione è <b>pari</b>", "È uguale a −f(x): la funzione è <b>dispari</b>", "Non è uguale né a f(x) né a −f(x): la funzione <b>non è né pari né dispari</b>"];
// (/3ª)
const T = {
  // m11.fu.dominio
  fu_dom_q: f => `Qual è il dominio della funzione <b>f(x) = ${f}</b>?`,
  fu_dom_s: (k, a, ok) => {
    const b = (ok.match(/\{−(\d+)/) || [])[1];   // k = 4: ok = «ℝ \ {−3; 3}»
    return [
      `Una frazione non esiste quando il denominatore vale 0: x = ${a} è escluso. Dominio: <b>${ok}</b>.`,
      `Il radicando di una radice quadrata deve essere ≥ 0: x ≥ ${a}. Dominio: <b>${ok}</b>.`,
      `Il radicando di una radice quadrata deve essere ≥ 0: x ≤ ${a}. Dominio: <b>${ok}</b>.`,
      `L’argomento di un logaritmo deve essere positivo: x &gt; ${a}. Dominio: <b>${ok}</b>.`,
      `Il denominatore si annulla quando x² = ${b * b}, cioè per x = ±${b}. Dominio: <b>${ok}</b>.`,
      "Il denominatore, x² più un numero positivo, è sempre positivo e non vale mai 0. Dominio: <b>ℝ</b>.",
      "Un polinomio si può calcolare per qualsiasi numero reale. Dominio: <b>ℝ</b>.",
    ][k];
  },
  // ── Resto del corso di 3ª superiore ──
  fu_hint: "Scrivi l’espressione in x, per esempio 3x^2 − 2x + 1, (x − 4)/2, ln(x + 1) oppure e^(x − 2).",
  // m11.fu.dominio2
  fd_t: {
    s0: (fr, a, b, lo, hi, ok) => `Il radicando deve essere ≥ 0: ${fr} ≥ 0. Punti: ${a} (annulla il numeratore: lì la frazione vale 0, quindi è compreso) e ${b} (annulla il denominatore: è sempre escluso). Schema dei segni: il quoziente è positivo a sinistra di ${lo} e a destra di ${hi}, negativo tra i due punti. Dominio: <b>${ok}</b>.`,
    s1: (b2, b, ok) => `L’argomento del logaritmo deve essere positivo: x² − ${b2} &gt; 0, cioè x² &gt; ${b2}. La parabola x² − ${b2} è positiva all’esterno delle sue radici, −${b} e ${b} (che sono escluse: il logaritmo di 0 non esiste). Dominio: <b>${ok}</b>.`,
    s2: (e, f, lo, hi, ok) => `Il radicando deve essere ≥ 0: ${e} ≥ 0. Scomponiamo in fattori: ${e} = ${f}, con radici ${lo} e ${hi}; la parabola è positiva all’esterno delle radici e vale 0 nelle radici (che quindi sono comprese). Dominio: <b>${ok}</b>.`,
    s3: (a, b, ok) => `Ci sono due condizioni: per il radicando, x ≥ ${a}; per il denominatore, x ≠ ${b}. Il dominio è l’intersezione: <b>${ok}</b>.`,
  },
  // m11.fu.recorrido
  fu_rec_q: f => `Qual è l’insieme immagine della funzione <b>f(x) = ${f}</b>?`,
  fu_rec_d: (eq, s1, s2, s3, a, ok) => `Ricaviamo x: ${eq} → ${s1} → (raggruppando i termini con la x) ${s2} → ${s3}. Questa x esiste per ogni y tranne y = ${a}, che annulla il denominatore. Insieme immagine: <b>${ok}</b>.`,
  fu_rec_s: (k, v, z, s) => [
    `Un quadrato non è mai negativo: ${s}² ≥ 0, quindi f(x) ≥ ${z}, e la funzione assume questo valore nel vertice. Insieme immagine: <b>[${v}; +∞[</b>.`,
    `−(…)² non è mai positivo, quindi f(x) ≤ ${v}: il vertice è un massimo. Insieme immagine: <b>]−∞; ${v}]</b>.`,
    `La radice assume tutti i valori ≥ 0${v === "0" ? "" : `; sommando ${v}, f(x) ≥ ${v}`}. Insieme immagine: <b>[${v}; +∞[</b>.`,
    `e<sup>x</sup> assume tutti i valori positivi, ma non vale mai 0${v === "0" ? "" : `; sommando ${v}, f(x) &gt; ${v}`}. Insieme immagine: <b>]${v}; +∞[</b>.`,
    `1/(…) assume tutti i valori tranne 0 (l’asintoto orizzontale)${v === "0" ? "" : `; sommando ${v}, f(x) non vale mai ${v}`}. Insieme immagine: <b>ℝ \\ {${v}}</b>.`,
  ][k],
  // m11.fu.simetria
  fu_sim_q: f => `Che simmetria ha la funzione <b>f(x) = ${f}</b>?`,
  fu_sim_o: ["È pari (simmetrica rispetto all’asse y)", "È dispari (simmetrica rispetto all’origine)", "Non è né pari né dispari"],
  fu_sim_s: (k, m) => `Calcoliamo f(−x) = ${m}. ${DISP[k]} (${["ha solo potenze pari di x", "ha solo potenze dispari di x", "mescola potenze pari e dispari"][k]}).`,
  fu_sim_s2: (m, k) => `Calcoliamo f(−x) = ${m}. ${DISP[k]}.`,
  // m11.fu.comp
  fc_t: {
    pair: (f, g) => `f(x) = ${f} e g(x) = ${g}`,
    q0: h => `Vogliamo scrivere h(x) = ${h} come g(f(x)). Quali sono f (la funzione interna, che si applica per prima) e g?`,
    s0: (inn, n) => `La prima cosa che si fa con x è calcolare ${inn}: è la funzione interna, <b>f(x) = ${inn}</b>. Poi si eleva ${+n === 2 ? "al quadrato" : +n === 3 ? "al cubo" : `alla ${n}ª`}: <b>g(x) = x<sup>${n}</sup></b>. Verifica: g(f(x)) = (${inn})<sup>${n}</sup> ✓.`,
    q1: f => `Se f(x) = ${f} e g(x) = √x, qual è il dominio di g ∘ f?`,
    s1: (f, a, ok) => `(g ∘ f)(x) = √${f === "x" ? "x" : `(${f})`}. f esiste sempre, ma per applicare g bisogna che f(x) = ${f} sia ≥ 0: x ≥ ${a}. Dominio: <b>${ok}</b>.`,
  },
  fu_cn_q: (op, f, g, t) => `Se f(x) = ${f} e g(x) = ${g}, calcola <b>(${op})(${t})</b>.`,
  fu_cn_s: (p, t, pt, q, r) => `Prima si applica ${p}: ${p}(${t}) = ${pt}. Poi si applica ${q}: ${q}(${pt}) = <b>${r}</b>.`,
  fu_cx_q: (op, f, g) => `Se f(x) = ${f} e g(x) = ${g}, scrivi l’espressione di <b>(${op})(x)</b>.`,
  fu_cx_s: (paso, r) => `${paso} = <b>${r}</b>.`,
  // m11.fu.inversa
  fu_inv_q: f => `Calcola la funzione inversa di <b>f(x) = ${f}</b>.`,
  fu_inv_s: (k, r) => [
    `Scriviamo y = f(x), ricaviamo x e cambiamo i nomi delle variabili: <b>f⁻¹(x) = ${r}</b>.`,
    `Scriviamo y = f(x), ricaviamo x (prima moltiplicando e poi sottraendo) e cambiamo i nomi: <b>f⁻¹(x) = ${r}</b>.`,
    `y = eˣ + c → eˣ = y − c → x = ln(y − c). Cambiamo i nomi: <b>f⁻¹(x) = ${r}</b> (l’esponenziale e il logaritmo sono l’una l’inversa dell’altro).`,
    `y = ln x + c → ln x = y − c → x = e^(y − c). Cambiamo i nomi: <b>f⁻¹(x) = ${r}</b>.`,
    `y = a/(x − b) → x − b = a/y → x = a/y + b. Cambiamo i nomi: <b>f⁻¹(x) = ${r}</b>.`,
  ][k],
  fu_inv_s2: (st, r) => `Scriviamo y = f(x) e ricaviamo x: ${st}. Cambiamo i nomi (per abitudine, la variabile in ingresso si chiama x): <b>f⁻¹(x) = ${r}</b>.`,
  fu_inv_v_q: (f, y) => `Se f(x) = ${f}, calcola <b>f⁻¹(${y})</b>.`,
  fu_inv_v_s: (f, y, t) => `f⁻¹(${y}) è il numero x per cui f(x) = ${y}: ${f} = ${y} → x = <b>${t}</b>.`,
  // m11.fu.transf
  fu_tr_q: (b, g) => `Il grafico di <b>y = ${g}</b> si ottiene traslando quello di y = ${b}. Di quante unità si sposta? (Positivo: verso destra o verso l’alto; negativo: verso sinistra o verso il basso.)`,
  fu_tr_f: ["In orizzontale", "In verticale"],
  fu_tr_s: (h, v) => `y = f(x − h) + v è il grafico di f spostato di h unità in orizzontale e di v in verticale. Attenzione al segno dentro la parentesi: con «x − 3» si sposta verso destra (h = 3) e con «x + 3» verso sinistra (h = −3). In orizzontale: <b>${h}</b>; in verticale: <b>${v}</b>.`,
  fu_tr2_q: (b, g) => `Come si ottiene il grafico di <b>y = ${g}</b> a partire da quello di y = ${b}?`,
  ft_t: {
    d: (c, h, v) => `${c === -1 ? "Simmetria rispetto all’asse x" : c === 1 ? "Nessuna dilatazione" : c < 0 ? `Dilatazione verticale di fattore ${-c} e simmetria rispetto all’asse x` : `Dilatazione verticale di fattore ${c}`}; spostamento di ${Math.abs(h)} ${oriz(h)} e di ${Math.abs(v)} ${vert(v)}`,
    s: (c, h, v) => `In y = c · f(x − h) + v, il numero che moltiplica f, c = ${mn(c)}, ${c === -1 ? "cambia soltanto il segno delle ordinate (simmetria rispetto all’asse x)" : c < 0 ? `dilata il grafico in verticale (fattore ${-c}), e il suo segno lo riflette rispetto all’asse x` : `dilata il grafico in verticale (fattore ${c})`}. Dentro la parentesi (o la radice, o il valore assoluto) compare x ${h > 0 ? "−" : "+"} ${Math.abs(h)}: h = ${mn(h)}, cioè ${IT.qty(Math.abs(h), "unità|f|unità")} ${oriz(h)}. Il ${v > 0 ? "+" : "−"} ${Math.abs(v)} finale lo sposta di ${Math.abs(v)} ${vert(v)}.`,
  },
  fu_tr2_o: c => ["Simmetria rispetto all’asse x", "Simmetria rispetto all’asse y", `Dilatazione verticale di fattore ${c}`, `Contrazione orizzontale di fattore ${c}`],
  fu_tr2_s: [
    "−f(x) cambia il segno di ogni ordinata: <b>simmetria rispetto all’asse x</b>.",
    "f(−x) cambia il segno di ogni ascissa: <b>simmetria rispetto all’asse y</b>.",
    "c · f(x) moltiplica ogni ordinata per c: <b>dilatazione verticale</b> di fattore c.",
    "f(c · x) assume in ogni x il valore che f assumeva in c · x: il grafico si stringe verso l’asse y (<b>contrazione orizzontale</b> di fattore c).",
  ],
  // m11.fu.tipo
  fu_tipo_q: f => `Di che tipo è la funzione <b>f(x) = ${f}</b>?`,
  fu_tipo_o: ["Lineare", "Quadratica", "Esponenziale", "Logaritmica", "Di proporzionalità inversa", "Irrazionale (con una radice)"],
  fu_tipo_s: [
    "L’esponente di x è 1: è una funzione <b>lineare</b>, il suo grafico è una retta.",
    "Il maggiore esponente di x è 2: è una funzione <b>quadratica</b>, il suo grafico è una parabola.",
    "La x è all’esponente: è una funzione <b>esponenziale</b>.",
    "È un logaritmo di x: è una funzione <b>logaritmica</b>.",
    "È del tipo k/x (o una sua traslazione): <b>proporzionalità inversa</b>, il suo grafico è un’iperbole.",
    "La x è sotto il segno di radice: è una funzione <b>irrazionale</b>.",
  ],
};
IT.wrap(T);
Object.assign(S, T);
})();
