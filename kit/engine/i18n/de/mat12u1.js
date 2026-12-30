/* WikiAula — Texte von gen/mat12u1.js (Mathematik, Klasse 12, Kapitel 1–3: Matrizen, Determinanten,
   Gleichungssysteme), auf Deutsch. Fragen mit „du“ (Imperativ), Lösungen mit „wir“.
   Zeilen Z₁, Z₂ mit Z₂ → Z₂ − 2Z₁ bei Matrizen und Determinanten; I, II, III mit II − 2·I beim Gauß-Verfahren für
   Gleichungssysteme (nota.row_rom). Einheitsmatrix E: Der Code schreibt I (EE). Transponierte Aᵀ, Kofaktormatrix Kof A.
   Lösbarkeit: eindeutig lösbar / unendlich viele Lösungen / unlösbar.
   S.m12.nota (für alle drei Dateien mat12): was der Code der Generatoren selbst schreibt. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m12 = G.m12 || {};
const DE = window.WA.I18N.de.gram;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const p = n => n < 0 ? `(−${-n})` : String(n);
const EE = s => String(s).replace(/(?<![A-Za-z\\])I(?![A-Za-z])/g, "E");
// Sarrus aus dem Code: «a·b·c + … = P; … = M»
const SAR = s => { const [a, b] = s.split("; "); return `Addiert wird ${a}; subtrahiert wird ${b}`; };
// «−7z = −21 → z = 3» → «−7z = −21, also z = 3»; ohne «1·» und ohne «z = 3 → z = 3»
const ALSO = s => { const [a, b] = s.replace(/(?<![\d,])1·/g, "").split(" → "); return a === b ? a : `${a}, also ${b}`; };
const ROM = ["\\mathrm{I}", "\\mathrm{II}", "\\mathrm{III}", "\\mathrm{IV}"];
const kr = k => k === 1 ? "" : `${k}\\cdot `;
const T = {
  row_l: "Z",
  tr_l: "T",
  nota: {
    // gen/mat12u1.js, nur m12.si.*: II − 2·I und I ↔ II statt Z₂ → Z₂ − 2Z₁
    row_rom: {
      op: (i, al, j, be) => `${kr(al)}${ROM[i]}${be < 0 ? "+" : "-"}${kr(Math.abs(be))}${ROM[j]}`,
      sw: (i, j) => `${ROM[i]}\\leftrightarrow ${ROM[j]}`,
    },
    sol3: (x, y) => `(x \\mid y \\mid z) = (${x} \\mid ${y} \\mid t)`,
    pt: xs => `(${xs.join("; ")})`,             // gen/mat12u4.js: Vektoren (x; y; z); Punkte macht der Text daraus
    sin_deg: true,                               // gen/mat12u4.js: ohne Nullvektoren, gleiche Punkte und doppelt richtige Antworten
    ivo: (a, b) => `]${a}; ${b}[`,              // gen/mat12u7.js: offene Intervalle
  },
  ma_tipo_q: A => `Welche Bezeichnung passt am genauesten zur Matrix ${A}?`,
  ma_tipo_o: ["Zeilenmatrix", "Spaltenmatrix", "Nullmatrix", "Einheitsmatrix", "Diagonalmatrix", "Obere Dreiecksmatrix", "Symmetrische Matrix", "Quadratische Matrix (ohne besondere Form)", "Skalarmatrix", "Schiefsymmetrische Matrix", "Untere Dreiecksmatrix"],
  ma_tipo_s: [
    "Sie hat nur eine Zeile: Es ist eine <b>Zeilenmatrix</b>.", "Sie hat nur eine Spalte: Es ist eine <b>Spaltenmatrix</b>.", "Alle Einträge sind 0: Es ist eine <b>Nullmatrix</b>.",
    "Sie ist eine Diagonalmatrix mit lauter Einsen auf der Diagonale: Es ist die <b>Einheitsmatrix</b>.", "Außerhalb der Hauptdiagonale stehen nur Nullen: Es ist eine <b>Diagonalmatrix</b>.",
    "Unter der Hauptdiagonale stehen nur Nullen: Es ist eine <b>obere Dreiecksmatrix</b>.", "Sie stimmt mit ihrer Transponierten überein (a<sub>ij</sub> = a<sub>ji</sub>): Es ist eine <b>symmetrische Matrix</b>.",
    "Sie hat so viele Zeilen wie Spalten, aber keine besondere Form: Es ist einfach eine <b>quadratische Matrix</b>.",
    "Sie ist eine Diagonalmatrix, und auf der Diagonale steht überall dieselbe Zahl: Es ist eine <b>Skalarmatrix</b>. („Diagonalmatrix“ stimmt auch, aber „Skalarmatrix“ ist genauer.)",
    "Beim Transponieren wechseln alle Einträge das Vorzeichen (a<sub>ji</sub> = −a<sub>ij</sub>), und auf der Diagonale stehen Nullen: Es ist eine <b>schiefsymmetrische Matrix</b>.",
    "Über der Hauptdiagonale stehen nur Nullen: Es ist eine <b>untere Dreiecksmatrix</b>."],
  ma_dim_q: A => `Von welchem Typ ist die Matrix ${A}? Gib die Anzahl der Zeilen und der Spalten an.`,
  ma_dim_f: ["Zeilen", "Spalten"],
  ma_dim_s: (m, n) => `Sie hat ${m} Zeilen und ${n} Spalten: Sie ist vom Typ <b>${m} × ${n}</b>.`,
  ma_el_q: (A, e) => `Welchen Wert hat der Eintrag ${e} der Matrix ${A}?`,
  ma_el_s: (i, j, v) => `a<sub>${i}${j}</sub> steht in Zeile ${i} und Spalte ${j}: <b>${neg(v)}</b>.`,
  ma_op_q: (data, op, one) => `Gegeben ${one ? "ist" : "sind"} ${data}. Berechne ${op}. (Gib die Einträge an: x₁₂ ist der Eintrag in Zeile 1 und Spalte 2.)`,
  ma_suma_s: r => `Wir multiplizieren jede Matrix mit ihrer Zahl und addieren Eintrag für Eintrag: ${r}.`,
  ma_dimp_q: (a, b) => `A ist eine ${a.replace("×", " × ")}-Matrix und B eine ${b.replace("×", " × ")}-Matrix. Von welchem Typ ist A · B?`,
  ma_dimp_o: (m, q) => `${m} × ${q}`,
  ma_dimp_no: "Man kann sie nicht multiplizieren",
  ma_dimp_s: (n, k, ok, m, q) => ok ? `Die Anzahl der Spalten von A (${n}) stimmt mit der Anzahl der Zeilen von B (${k}) überein: Man kann die Matrizen multiplizieren, und das Ergebnis ist vom Typ <b>${m} × ${q}</b>.` : `Die Anzahl der Spalten von A (${n}) stimmt nicht mit der Anzahl der Zeilen von B (${k}) überein: <b>Man kann sie nicht multiplizieren</b>.`,
  ma_prod_s: (r, ej) => `Jeder Eintrag c<sub>ij</sub> ist Zeile i von A mal Spalte j von B. Zum Beispiel ist c<sub>11</sub> = ${ej}. Ergebnis: ${r}.`,
  ma_tr_s: r => `Beim Transponieren vertauschen wir Zeilen und Spalten: ${r}.`,
  ma_inv_s: (start, steps, r) => steps
    ? `Mit dem Gauß-Jordan-Verfahren: Wir beginnen mit (A | E) = ${start}. Zuerst erzeugen wir Nullen unter der Diagonale, danach darüber und zum Schluss Einsen auf der Diagonale. ${steps}. Links steht jetzt E, also steht rechts ${r}. Probe: A · A<sup>−1</sup> = E.`
    : `A ist schon die Einheitsmatrix E. Wegen E · E = E ist sie zu sich selbst invers: ${r}.`,
  ma_rg_q: A => `Welchen Rang hat die Matrix ${A}?`,
  ma_rg_s: (r, steps) => `${steps ? `Wir bringen die Matrix mit dem Gauß-Verfahren auf Stufenform. ${steps}. ` : "Die Matrix ist schon in Stufenform. "}${r === 1 ? "Es bleibt <b>1</b> Zeile, die keine Nullzeile ist" : `Es bleiben <b>${r}</b> Zeilen, die keine Nullzeilen sind`}: Der Rang ist ${r}.`,
  ma_ec_q: (e, data) => `Löse die Matrixgleichung ${e} mit ${data}.`,
  ma_ec_fc: (fc, m) => `Zuerst klammern wir X auf der Seite aus, auf der es steht (${/A - /.test(fc) ? "X = XE" : "X = EX"}): ${EE(fc)} mit ${EE(m)}. `,
  ma_ec_resta: r => `Zuerst subtrahieren wir B auf beiden Seiten: ${r}. `,
  ma_ec_s: (prep, name, start, steps, inv, chk1, left, f, r, chk) => `${prep}Die Inverse von ${EE(name)} mit dem Gauß-Jordan-Verfahren: ${start}. ${steps ? `${steps}. Links steht jetzt E` : "Links steht schon E"}, also ist ${EE(inv)} (Probe: ${EE(chk1)}). Weil die Matrix <b>${left ? "links" : "rechts"}</b> von X steht, multiplizieren wir von ${left ? "links" : "rechts"} mit ihrer Inversen: ${EE(f)}. Ergebnis: <b>${r}</b>. Probe: ${EE(chk)}, das ist die rechte Seite.`,
  ma_cm_q: (A, X) => `Für welche Werte von z und t ist ${X} mit ${A} vertauschbar (das heißt AX = XA)?`,
  ma_cm_s: (ax, xa, e1, z, e2, t, X) => { const o = s => s.replace(/(?<![\d,.])1(?=[zt])/g, ""); return `Wir berechnen beide Produkte (die erste Zeile genügt): ${o(ax)} und ${o(xa)}. Wir setzen die Einträge in Zeile 1 und Spalte 1 gleich: ${e1}, also <b>z = ${z}</b>. In Zeile 1 und Spalte 2: ${e2}, also <b>t = ${t}</b>. Mit ${X} stimmen auch die zweiten Zeilen von AX und XA überein (prüfe es nach).`; },
  ma_pot_q: (A, i, j, An) => `Gegeben ist ${A}. Welchen Wert hat der Eintrag in Zeile ${i} und Spalte ${j} von ${An}?`,
  ma_pot_s: (pw, pat, An, i, j, v) => `Wir berechnen die ersten Potenzen: ${pw}. ${pat} Also ist ${An}, und der Eintrag in Zeile ${i} und Spalte ${j} ist <b>${v}</b>.`,
  ma_pot_lin: (k, An) => { const kk = k[0] === "−" ? `(${k})` : k; return `Bei jeder weiteren Potenz wird noch einmal ${kk} addiert (in A² steht 2 · ${kk}, in A³ steht 3 · ${kk}): Das Muster ist $A^{n} = ${An}$ (und beim Multiplizieren mit A überträgt es sich von n auf n + 1).`; },
  ma_pot_dos: n => `Es ist A² = 2A, also A³ = 2A · A = 2A² = 4A, und jede Potenz ist das Doppelte der vorigen: Aⁿ = 2ⁿ⁻¹ · A. Für n = ${n} sind alle Einträge gleich 2<sup>${n - 1}</sup> = ${2 ** (n - 1)}.`,
  ma_pot_inv: (n, odd) => `Weil A² = E ist, wiederholen sich die Potenzen nach je 2 Schritten: Bei geradem Exponenten ergibt sich E, bei ungeradem A. ${n} ist ${odd ? `ungerade: A<sup>${n}</sup> = (A²)<sup>${(n - 1) / 2}</sup> · A = E · A = A` : `gerade: A<sup>${n}</sup> = (A²)<sup>${n / 2}</sup> = E`}.`,
  ma_pot_giro: (n, q, r) => `Weil A⁴ = E ist, wiederholen sich die Potenzen nach je 4 Schritten. Es ist ${n} = 4 · ${q}${r ? ` + ${r}` : ""}, also A<sup>${n}</sup> = (A⁴)<sup>${q}</sup>${r ? (r === 1 ? " · A = E · A = A" : ` · A<sup>${r}</sup> = E · A<sup>${r}</sup> = A<sup>${r}</sup>`) : " = E"}.`,
  ma_pot_diag: (a, b, n) => { const h = s => s.replace("−", "-"); return `Bei einer Diagonalmatrix potenziert man einfach die Einträge der Diagonale: $A^{n} = \\begin{pmatrix} ${h(a)}^{n} & 0 \\\\ 0 & ${h(b)}^{n} \\end{pmatrix}$. Wir müssen also nur jede Zahl hoch ${n} nehmen.`; },
  ma_rp_q: A => `Für welchen Wert von a hat die Matrix ${A} den Rang 2? (Für alle anderen Werte hat sie den Rang 3.)`,
  ma_rp2_q: (A, v) => `Welchen Rang hat die Matrix ${A} für a = ${v}?`,
  ma_rp_s: (st1, op2, st2, last, a0) => `Wir bringen die Matrix mit dem Gauß-Verfahren auf Stufenform und lassen den Parameter bis zum Schluss stehen. ${st1}${op2}: ${st2}. In den ersten beiden Zeilen gibt es ein Pivotelement; in der dritten steht außer Nullen nur noch ${last}. Für a = ${a0} ist die dritte Zeile eine Nullzeile: Rang 2. Für a ≠ ${a0} gibt es drei Pivotelemente: Rang 3.`,
  ma_rp_end: a0 => ` Der Rang ist also 2 für <b>a = ${a0}</b>.`,
  ma_rp2_end: (v, rk) => ` Für a = ${v} ist es also <b>Rang ${rk}</b>.`,
  de_q: M => `Berechne die Determinante ${M}.`,
  de2_s: (a, d, b, c, r) => `|A| = a<sub>11</sub>a<sub>22</sub> − a<sub>12</sub>a<sub>21</sub> = ${p(a)} · ${p(d)} − ${p(b)} · ${p(c)} = <b>${neg(r)}</b>.`,
  de3_s: (tp, tm, pp, m, r) => `Regel von Sarrus. Addiert werden die Produkte der Hauptdiagonale und ihrer beiden „Dreiecke“: ${tp}. Subtrahiert werden die Produkte der Nebendiagonale und ihrer beiden Dreiecke: ${tm}. |A| = ${neg(pp)} − ${p(m)} = <b>${neg(r)}</b>.`,
  de4_tri: (low, dg, r) => `Es ist eine ${low ? "untere Dreiecksmatrix (Nullen über der Diagonale)" : "obere Dreiecksmatrix (Nullen unter der Diagonale)"}: Die Determinante ist das Produkt der Diagonale, ${dg} = <b>${r}</b>.`,
  de_fila: i => `${i}. Zeile`,
  de_col: j => `${j}. Spalte`,
  de4_s: (line, i, j, v, sg, ij, Mn, tp, tm, mm, prod, r) => `Wir entwickeln nach der ${line}, denn dort ist nur a<sub>${i}${j}</sub> = ${v} nicht null. Das Vorzeichen ist (−1)<sup>${i} + ${j}</sup> = ${sg === "+" ? "1" : "−1"} (${ij} ist ${sg === "+" ? "gerade" : "ungerade"}). Wir streichen Zeile ${i} und Spalte ${j} und erhalten den Minor ${Mn}. Nach Sarrus wird ${tp} addiert und ${tm} subtrahiert; der Minor ist ${mm}. |A| = ${prod} = <b>${r}</b>.`,
  de_pr_swap: "die Determinante, die man erhält, wenn man in A zwei Zeilen vertauscht",
  de_pr_row: c => `die Determinante, die man erhält, wenn man eine Zeile von A mit ${c} multipliziert`,
  de_pr_q: (k, what) => `A ist eine quadratische Matrix der Ordnung 3 mit |A| = ${neg(k)}. Berechne ${what}.`,
  de_pr_s: [
    k => `Eine Matrix und ihre Transponierte haben dieselbe Determinante: <b>${neg(k)}</b>.`,
    (k, c, r) => `In ${c}A ist jede der 3 Zeilen mit ${c} multipliziert: |${c}A| = ${c}³ · |A| = ${c ** 3} · ${p(k)} = <b>${neg(r)}</b>.`,
    k => `Es ist |A · A<sup>−1</sup>| = |E| = 1, also |A<sup>−1</sup>| = 1/|A| = ${Math.abs(k) === 1 ? `1/${p(k)} = <b>${neg(k)}</b>` : k < 0 ? `1/${p(k)} = <b>−1/${-k}</b>` : `<b>1/${k}</b>`}.`,
    (k, c, r) => `|A²| = |A| · |A| = ${p(k)} · ${p(k)} = <b>${neg(r)}</b>.`,
    (k, c, r) => `Vertauscht man zwei Zeilen, dann wechselt die Determinante das Vorzeichen: <b>${neg(r)}</b>.`,
    (k, c, r) => `Multipliziert man eine Zeile mit ${c}, dann wird die Determinante mit ${c} multipliziert: ${c} · ${p(k)} = <b>${neg(r)}</b>.`],
  de_inv_q: (A, e) => `Gegeben ist ${A}. Berechne den Eintrag ${e} der Inversen.`,
  de_inv_s: (d, j, i, sar, dd, Mn, mm, sg, ij, adj, frac, r, all) => `Es ist A<sup>−1</sup> = (1/|A|) · (Kof A)<sup>T</sup>. In Zeile ${i} und Spalte ${j} der Inversen steht also der Kofaktor A<sub>${j}${i}</sub>, dividiert durch |A|${i === j ? "" : " (Achtung: Durch das Transponieren sind Zeile und Spalte vertauscht!)"}. |A| nach Sarrus: ${SAR(sar)}; |A| = ${dd} = ${d}. Für A<sub>${j}${i}</sub> streichen wir Zeile ${j} und Spalte ${i}: Der Minor ist ${Mn} = ${mm}, und das Vorzeichen ist (−1)<sup>${j} + ${i}</sup> = ${sg === "+" ? "1" : "−1"}, also A<sub>${j}${i}</sub> = ${adj}. Der gesuchte Eintrag ist ${frac} = <b>${r}</b>. (Die ganze Inverse ist ${all}.)`,
  de_pl_q: (base, what, noLet) => `Es ist ${base}. Berechne ${noLet ? `${what}; dabei ist A die Matrix zu dieser Determinante` : what}.`,
  de_pl_s: [
    (k, c, r) => `Die zweite und die dritte Zeile sind vertauscht: Die Determinante wechselt das Vorzeichen, <b>${neg(r)}</b>.`,
    (k, c, r, m) => `${m === "1" ? "Zur zweiten Zeile wurde die erste addiert" : m === "−1" ? "Von der zweiten Zeile wurde die erste subtrahiert" : m[0] === "−" ? `Von der zweiten Zeile wurde das ${m.slice(1)}-Fache der ersten subtrahiert` : `Zur zweiten Zeile wurde das ${m}-Fache der ersten addiert`} (Eigenschaft 6): Die Determinante ändert sich nicht, <b>${neg(r)}</b>. (Nach Eigenschaft 5 zerfällt sie in die ursprüngliche und eine mit zwei gleichen oder proportionalen Zeilen, und die ist 0.)`,
    (k, c, r) => `Wir klammern den Faktor ${c} aus der ersten Zeile und den Faktor −1 aus der dritten aus (Eigenschaft 4): ${c} · (−1) · ${p(k)} = <b>${neg(r)}</b>.`,
    (k, c, r) => `Das ist die Determinante der transponierten Matrix (aus den Zeilen werden Spalten): Sie hat denselben Wert, <b>${neg(r)}</b>.`,
    (k, c, r) => `In −${c}A ist jede der 3 Zeilen mit −${c} multipliziert: |−${c}A| = (−${c})³ · |A| = −${c ** 3} · ${p(k)} = <b>${neg(r)}</b>.`],
  de_rp_s: (minor, orl, a0) => `Wir suchen einen Minor der Ordnung 2, der nicht null ist: ${minor} ≠ 0 (Zeilen 1 und 2, Spalten 1 und 2). Der Rang ist also mindestens 2. Wir rändern ihn mit Zeile 3. ${orl} Für a = ${a0} sind alle geränderten Minoren 0: Rang 2. Für a ≠ ${a0} gibt es einen Minor der Ordnung 3, der nicht null ist: Rang 3.`,
  de_rp3: (comb, am, c) => `Der einzige geränderte Minor ist |A|. Wir subtrahieren von der dritten Zeile ${comb} (die Determinante ändert sich dabei nicht); es bleibt (0 0 ${am}). Wir entwickeln nach dieser Zeile: |A| = ${KL(c, am)}.`,
  de_rp4: (m3, comb, am, c) => `Mit Spalte 3 gerändert: ${m3}, und das ist für jedes a gleich 0 (in diesen Spalten ist die dritte Zeile ${comb}). Mit Spalte 4 gerändert: Wir subtrahieren von der dritten Zeile dieselbe Linearkombination, es bleibt (0 0 ${am}), und der Minor ist ${KL(c, am)}.`,
  si_amp_q: s => `Wie lautet die erweiterte Koeffizientenmatrix des Gleichungssystems ${s}?`,
  si_amp_s: n => `Jede Zeile ist eine Gleichung: Zuerst kommen die Koeffizienten der Unbekannten in der Reihenfolge ${n === 2 ? "x, y" : "x, y, z"} (fehlt eine, dann steht dort 0), hinter dem Strich steht die rechte Seite.`,
  si_rf_q: s => `Untersuche die Lösbarkeit des Gleichungssystems ${s} (Unbekannte: x, y, z). Was gilt?`,
  si_rf_o: ["Es ist eindeutig lösbar", "Es hat unendlich viele Lösungen", "Es ist unlösbar"],
  si_rf_s: (ra, rb, n, k) => `Es ist rg A = ${ra} und rg A* = ${rb}, und es gibt ${n} Unbekannte. ` + [
    "Rangkriterium: Die Ränge stimmen überein und sind gleich der Anzahl der Unbekannten. Das System ist <b>eindeutig lösbar</b>.",
    "Rangkriterium: Die Ränge stimmen überein, sind aber kleiner als die Anzahl der Unbekannten. Das System hat <b>unendlich viele Lösungen</b>.",
    "Rangkriterium: Die Ränge sind verschieden. Das System ist <b>unlösbar</b>."][k],
  si_cr_q: s => `Löse das Gleichungssystem ${s} mit der cramerschen Regel.`,
  si_cr_s: (d, dets, r) => `Es ist ${d} ≠ 0, also dürfen wir die cramersche Regel anwenden. Für jedes Δ ersetzen wir die Spalte der zugehörigen Unbekannten durch die rechte Seite: ${dets}. Damit ist ${r}.`,
  si_rf_d: (sar, r) => `|A| nach Sarrus: ${SAR(sar)}; |A| = ${r} ≠ 0. `,
  si_rf_0: (mn, c, orl, r, v1, v2) => `|A| = 0, denn die dritte Zeile von A ist eine Linearkombination der beiden anderen. Der Minor ${mn} = ${c} ist nicht 0 (Zeilen 1 und 2, Spalten von ${v1} und ${v2}), also ist rg A = 2. Wir rändern ihn mit der dritten Zeile und der Spalte B: ${orl}. Sarrus: ${r}. `,
  si_dis_q: s => `Untersuche die Lösbarkeit des Gleichungssystems ${s} in Abhängigkeit von a. Für welche Werte von a ist es <b>nicht</b> eindeutig lösbar? (Schreibe sie mit einem Semikolon dazwischen.)`,
  si_dis_det: (r, r2, K, a1, a2) => `|A| nach Sarrus: Addiert wird 1·a·a + 1·${r}·1 + 1·1·${r}; subtrahiert wird 1·a·1 + 1·1·a + 1·${r}·${r}. |A| = a²${r2 ? ` + 2·${r} − 2a − ${r2}` : " + 0 − 2a − 0"} = a² − 2a${K ? ` ${K < 0 ? "−" : "+"} ${Math.abs(K)}` : ""}. Das ist null für <b>a = ${a1}</b> und <b>a = ${a2}</b> (quadratische Gleichung).`,
  si_dis_ca: (r, sci, b2, b3) => `Für a = ${r}: In A sind die Zeilen 2 und 3 gleich, (1 ${r} ${r}), und sie sind nicht proportional zur ersten: rg A = 2. In A* enden diese Zeilen mit ${neg(b2)} und ${neg(b3)}. ${sci ? "Sie sind also gleich, und es ist rg A* = 2 &lt; 3 (Anzahl der Unbekannten): <b>unendlich viele Lösungen</b>." : "Sie sind also verschieden, und es ist rg A* = 3 ≠ rg A: <b>unlösbar</b>."}`,
  si_dis_cb: (r2, sci, b1, b2, b3) => `Für a = ${r2}: In A ist Z₂ + Z₃ = (2 2 2) = 2Z₁, also rg A = 2. Auf der rechten Seite ist die Summe zu Z₂ und Z₃ ${neg(b2)} + ${p(b3)} = ${neg(b2 + b3)}, und das Doppelte zu Z₁ ist ${neg(2 * b1)}. ${sci ? "Beides stimmt überein, also ist rg A* = 2 &lt; 3: <b>unendlich viele Lösungen</b>." : "Das stimmt nicht überein, also ist rg A* = 3 ≠ rg A: <b>unlösbar</b>."}`,
  si_dis_other: (a1, a2) => `Für a ≠ ${a1} und a ≠ ${a2} ist |A| ≠ 0 und rg A = rg A* = 3: eindeutig lösbar.`,
  si_dis_v: v => `Für a = ${v} ist |A| ≠ 0, also rg A = rg A* = 3, so groß wie die Anzahl der Unbekannten: <b>eindeutig lösbar</b>.`,
  si_dis_sq: (s, a) => `Das Gleichungssystem ${s} hat für a = ${a} unendlich viele Lösungen. Löse es mit z = t als Parameter: Schreibe x und y in Abhängigkeit von t (zum Beispiel 3 − 2t).`,
  si_dis_ss: (a, eq, e2, b1, dif, cy, red, y, x, fin) => `Für a = ${a} ist die dritte Gleichung ${eq ? "gleich der zweiten" : "das Doppelte der ersten minus die zweite"}: Sie ist überflüssig. Es bleiben x + y + z = ${b1} und ${e2}. Wir subtrahieren die erste von der zweiten: ${dif}${cy === "1" ? "" : cy === "−1" ? `; mit −1 multipliziert: ${red}` : `; durch ${cy[0] === "−" ? `(${cy})` : cy} dividiert: ${red}`}. Mit z = t ist <b>y = ${y}</b>, und aus der ersten Gleichung folgt x = ${b1} − y − z, also <b>x = ${x}</b>. Lösungen: ${fin}, also eine ganze Gerade.`,
  si_gs_q: s => `Löse das Gleichungssystem ${s} mit dem Gauß-Verfahren (mit der erweiterten Koeffizientenmatrix).`,
  si_gs_s: (start, steps, z, y, x) => `Erweiterte Koeffizientenmatrix: ${start}. Wir bringen sie auf Stufenform. ${steps}. Wir lösen von unten nach oben: ${ALSO(z)}; ${ALSO(y)}; ${ALSO(x)}. Lösung: <b>(${[x, y, z].map(s => s.split("= ").pop()).join(" | ")})</b>.`,
  si_gs_cq: s => `Bringe die erweiterte Koeffizientenmatrix des Gleichungssystems ${s} auf Stufenform (Unbekannte: x, y, z). Was gilt für das System?`,
  si_gs_cs: (start, steps, last, k) => `Erweiterte Koeffizientenmatrix: ${start}. Wir bringen sie auf Stufenform. ${steps}. Die letzte Zeile ist (0 0 0 | ${last}). ` + (k === 2 ? `Das ist die Gleichung 0 = ${last}, und sie ist nie erfüllt: Das System ist <b>unlösbar</b>.` : `Das ist 0 = 0, also ist sie überflüssig. Es bleiben zwei Gleichungen mit Pivotelement für drei Unbekannte: Das System hat <b>unendlich viele Lösungen</b>.`),
  si_par_q: s => `Das Gleichungssystem ${s} ist für fast alle Werte von a eindeutig lösbar. Für welchen Wert von a ist es das nicht?`,
  si_par_s: (comb, am, d, a0) => `Wir subtrahieren von der dritten Zeile von A die Linearkombination ${comb} (die Determinante ändert sich dabei nicht); es bleibt (0 0 ${am}), also ist |A| = ${d}. Für a ≠ ${a0} ist |A| ≠ 0 und rg A = rg A* = 3, so groß wie die Anzahl der Unbekannten: eindeutig lösbar. Nur für <b>a = ${a0}</b> ist es das nicht.`,
  si_par2_q: (s, a) => `Was gilt für das Gleichungssystem ${s} (Unbekannte: x, y, z), wenn a = ${a} ist?`,
  si_par2_s: (comb, am, d, a0, minor, c, cd, delta) => `Wir subtrahieren von der dritten Zeile von A die Linearkombination ${comb} (die Determinante ändert sich dabei nicht); es bleibt (0 0 ${am}), also ist |A| = ${d}, und das ist 0 für a = ${a0}. Dann ist rg A &lt; 3, und wegen des Minors ${minor} = ${c} ≠ 0 ist rg A = 2. Wir rändern diesen Minor mit der dritten Zeile und der Spalte B (mit der Spalte von z gerändert ergibt sich |A|, und das ist schon 0): Nach derselben Subtraktion ist seine dritte Zeile (0 0 ${neg(delta)}), und der geränderte Minor ist ${c} · ${p(delta)} = ${cd}. ` + (delta ? `Das ist nicht 0, also ist rg A* = 3 ≠ rg A = 2: <b>unlösbar</b>.` : `Das ist 0, also ist rg A* = 2 = rg A &lt; 3 (Anzahl der Unbekannten): <b>unendlich viele Lösungen</b>.`),
  si_par3_s: (comb, am, d, a0, v, k, ck) => `Wir subtrahieren von der dritten Zeile von A die Linearkombination ${comb} (die Determinante ändert sich dabei nicht); es bleibt (0 0 ${am}), also ist |A| = ${d}, und das ist nur für a = ${a0} gleich 0. Für a = ${v} ist |A| = ${ck} ≠ 0 und damit rg A = rg A* = 3, so groß wie die Anzahl der Unbekannten: <b>eindeutig lösbar</b>.`,
};
// c · (a − 2) ohne «1 · (…)»: c als Text, am als $…$ (gen: aTex)
function KL(c, am) {
  const one = am.replace(/\$/g, "").trim() === "a", k = c === "1" ? "" : c === "−1" ? "−" : `${c} · `;
  return one || c === "1" ? `${k}${am}` : `${k}(${am})`;
}
DE.wrap(T);
Object.assign(S, T);
})();
