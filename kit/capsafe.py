"""Pies de figura en MAYÚSCULAS sin estropear los símbolos.

El pie de arriba de cada figura se escribe en mayúsculas (CSS text-transform), pero hay símbolos
que cambian de significado si cambian de caja: variables (x, n, f′ ≠ F′), unidades (cm, kg, mL),
fórmulas químicas (NaCl, pH, Kw), funciones (log, sen)… `caps_safe()` los envuelve en
<span class="nc"> para que conserven su forma (minúsculas de verdad con Patrick Hand normal)."""
import re

# unidades (del SI y de uso escolar)
UNITS = set("""km/h m/s² m/s mol/L g/mol g/L g/mL g/cm³ kg/m³ kg/L N/m J/s m³/s L/min L/h km/L
kWh kJ kcal cal hPa kPa Pa atm mmHg mol mmol mL ml cL cl dL dl L l km² km hm² hm dam dm³ dm² dm
cm³ cm² cm mm² mm mm³ nm μm µm m² m³ m kg mg g t h min ms s °C ºC °F K J W kW MW N kN V mV mA A Ω Hz kHz
MHz eV keV MeV GeV ha € ct cts ppm""".split())
# …las que también son palabras solo cuentan como unidad detrás de un número
UNIT_WORDS = {"ha", "cal", "min", "ct", "Pa", "t", "h", "s", "m", "g", "l", "L", "N", "K", "J", "W", "V", "A"}
# palabras de una letra del castellano (las demás letras sueltas son variables o puntos)
WORD1 = set("aeouyAEOUY")
# …y del francés que nunca son un símbolo, ni junto a un signo («à −3»): sin esto, «LE PULL à 40 €» (2026-11-20)
WORD1_SIEMPRE = {"à", "À"}
# francés (caps_safe(…, "fr")): palabras que aquí serían símbolos y solo lo son junto a un signo: «du» (no la
# diferencial du), «Ce», «Ne», «Au», «Ta» (al empezar la frase; no el cerio, el neón, el oro ni el tántalo)
PALABRAS_FR = {"du", "Du", "Ce", "Ne", "Au", "Ta"}
# alemán (caps_safe(…, "de"), 2026-12-23): lo mismo con «du», «ab» y, al empezar la frase, «In», «Am», «Er», «Es», «Na»,
# «Du», «Ab»; y las funciones y abreviaturas con minúsculas que importan en alemán
PALABRAS_DE = {"du", "Du", "ab", "Ab", "In", "Am", "Er", "Es", "Na"}
NAMES_DE = {"sin", "cot", "lg", "arcsin", "arccos", "arctan", "ggT", "kgV", "max", "min"}
# italiano (caps_safe(…, "it"), 2026-12-29): palabras de una letra («a», «e», «o», «i» y «è», que nunca es un símbolo: «È»),
# palabras que al empezar la frase no son un elemento («In», «Ne», «Li», «Ti», «Ho») y funciones con minúsculas que importan
WORD1_IT = set("aeioAEIO")
PALABRAS_IT = {"In", "Ne", "Li", "Ti", "Ho"}
# «ha» detrás de una cifra es casi siempre el verbo («42 ha 4 decine»); es hectárea al final de la frase o del inciso, junto a un signo
# («3 ha = 30 000 m²») o delante de una de estas palabras («3 ha di bosco»)
HA_IT = {"di", "del", "dello", "della", "dei", "degli", "delle", "e", "ed", "o", "per", "in", "con", "sono", "è", "ogni", "circa"}
NAMES_IT = {"sin", "cot", "arcsin", "arccos", "arctan", "mcm", "MCD", "max", "min"}
# elisión: «l’area», «dell’H₂O», «c’è», «mezz’ora»: el símbolo solo puede ser lo que va detrás del apóstrofo
_ELISION_IT = re.compile(r"^(?:[cdlmnstvCDLMNSTV]|(?:[Dd]e|[Aa]|[Dd]a|[Nn]e|[Ss]u|[Qq]ue|[Bb]e)ll|(?:[Nn]ess|[Qq]ualc|[Cc]iasc)?[Uu]n|[Qq]uest|[Cc]om|[Dd]ov|[Mm]ezz|[Aa]nch|[Tt]utt|[Cc]os|[Qq]uant|[Gg]l|[Ss]ant)[’'](?=\S)")
# elisión francesa delante de mayúscula: «d’Ilona», «l’Europe», «qu’Anna» (sin esto, «d’Ilona» se tomaba por NaCl)
_ELISION = re.compile(r"^(?:[cdjlmnstCDJLMNST]|[Qq]u|[Jj]usqu|[Ll]orsqu|[Pp]uisqu)[’']")
# ruso (caps_safe(…, "ru"), 2026-12-11): unidades con letras cirílicas (ENCARGO_RU §2), que en mayúsculas
# cambiarían («КМ», «ДЖ»). Las de RU_UNITS_SIEMPRE no son palabras: se protegen siempre; las demás («м», «с»,
# «г», «т», «ч», «л», «В», «А», «К», «Н», «мин», «сут», «моль»…) solo detrás de un número, como UNIT_WORDS
RU_UNITS_SIEMPRE = set("""мм см дм км мг кг мл кДж Дж кВт МВт Вт кПа гПа Па Гц кГц МГц Ом кОм мА мВ кВ кВт·ч
мм² см² дм² км² мм³ см³ дм³ м² м³ км/ч м/с м/с² г/см³ кг/м³ г/моль моль/л г/л г/мл кг/л Н/кг Н/м Дж/кг
Дж/(кг·°C) Вт·ч""".split())
RU_UNITS_NUM = set("м г т с ч л В А К Н мин сут моль ц га руб коп".split())
RU_NAMES = {"ctg", "arcctg", "arctg", "arcsin", "arccos", "sin"}
# nombres de funciones y símbolos con minúsculas que importan
NAMES = {"log", "ln", "sen", "cos", "tan", "tg", "lim", "pH", "pOH", "pKa", "Kw", "Ka", "Kb", "Kc", "Kp", "Ks",
         "Kps", "Ksp", "máx", "mín", "dx", "dt", "dy", "dv", "du", "ab", "bd", "mx", "sp", "udd", "uud", "fem"}
# símbolos químicos de dos letras (sin los que también son palabras al empezar una frase)
ELEMENTS = set("""He Li Be Ne Na Mg Cl Ar Ca Sc Ti Cr Mn Fe Co Cu Zn Ga Ge Br Kr Rb Sr Zr Nb Mo Tc Ru Rh Pd
Ag Cd In Sn Sb Xe Cs Ba Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta Pt Au Hg Tl Pb Bi Po At Rn Fr Ra
Ac Th Pu Am Cm Bk Cf Fm Md""".split())
OPS = set("=+−-·×/<>≤≥±→⇌≈≠∶:")
SPECIAL = re.compile(r"[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿⁱ⁻⁺₀₁₂₃₄₅₆₇₈₉₊₋ₐ-ₜʰ-˿ᴬ-ᵪ′″√∫∑∞∆Ͱ-Ͽ]")
EDGE = "¿?¡!«»\"“”'‘’.,;:()[]…"
_SPLIT = re.compile(r"(\x01M\d+\x01|<[^>]+>|\[\[.*?\]\]|&#?\w+;)")
_PROB = re.compile(r"^([A-Za-z])\(([a-záéíóúñ]{3,})\)$")     # P(azul): solo la P
EDGE_DE = EDGE + "„‚"
# alemán: «2er-», «10er-Tüten», «50-Cent-Münze», «5-mal» son palabras con cifras, no símbolos
_CIFRA_DE = re.compile(r"^\d+(?:er)?(?:-(?:€|[A-Za-zÄÖÜäöüß]{3,}))*-?$")
# …y en un compuesto con guion que acaba en palabra («100-g-Gewicht», «x-Achse», «pH-Wert») solo se protege el símbolo
_COMP_DE = re.compile(r"^[^\s-]+(?:-[^\s-]+)*-[A-ZÄÖÜ][a-zäöüß]{2,}$")
_PROB_DE = re.compile(r"^([A-Za-z])\(([a-zäöüß]{3,})\)$")     # P(grün)

# …y (2026-12-30) en italiano solo es etiqueta lo que lo parece: en «(y < 0) … (y > 0)» no hay ninguna
_SPLIT_IT = re.compile(r"(\x01M\d+\x01|</?[A-Za-z][^<>]*>|\[\[.*?\]\]|&#?\w+;)")
# «(−)» o «(+)» entre paréntesis es el signo de un electrodo o de una carga, no una operación: la «e» de «all’anodo (−) e» es la conjunción
_SIGNO_IT = re.compile(r"^\([−+±]\)[.,;:]?$")
# detrás de una «i», una «a» o una «e» sueltas, estas palabras dicen que es una letra: «i è», «a e b» (ni el artículo ni la preposición van delante)
TRAS_LETRA_IT = {"è", "e", "ed", "vale", "misura"}
_PROB_IT = re.compile(r"^([A-Za-z])\(([a-zàèéìòù]{3,})\)$")     # P(più)


def _op(w: str, end: bool) -> bool:
    """¿Hay un operador junto a la palabra? («y = 2x», «a + b»; el guion de «cis-» no cuenta)"""
    if not w:
        return False
    if w in OPS:
        return True
    c = w[-1] if end else w[0]
    return c in OPS - {"-"}


def _protect(core: str, prev: str, nxt: str, lang: str = "", ini: bool = False, fin: bool = False,
             solo: bool = False) -> bool:
    if lang == "ru" and core:
        if core in RU_UNITS_SIEMPRE or core in RU_NAMES:
            return True
        if core in RU_UNITS_NUM and (re.search(r"\d[.,]?$", prev) or prev in ("½", "¼", "¾")):
            return True                                                 # 5 м, 3 с, 20 мин
        if "/" in core and re.search(r"[а-яё]", core) and all(p in RU_UNITS_SIEMPRE or p in RU_UNITS_NUM
                                                               for p in core.split("/") if p):
            return True                                                 # м/мин, руб/кг
    if lang == "it" and re.search(r"[ıȷ]", core):
        return True                                                     # los versores ı, ȷ (i y j sin punto)
    if not core or not re.search(r"[A-Za-zÀ-ÿͰ-Ͽ]", core) or core in WORD1_SIEMPRE:
        return False
    if lang == "fr":
        m = _ELISION.match(core)
        if m and core[m.end():][:1].isalpha():
            return _protect(core[m.end():], "", nxt, lang)
        if core in PALABRAS_FR:
            return _op(prev, True) or _op(nxt, False)
    if lang == "de":
        if len(core) == 1:
            return True                                                 # en alemán no hay palabras de una letra: «die Seite a», «u und v»
        if core == "Ar" and (prev in ("ein", "Ein", "das", "Das", "dem", "einem", "pro") or re.search(r"\d$", prev)):
            return False                                                # el área (100 m²), no el argón
        if core in PALABRAS_DE:
            return _op(prev, True) or _op(nxt, False)
        if core.split("(")[0] in NAMES_DE and (core != "min" or re.search(r"\d$", prev)):
            return True
    if lang == "it":
        if core in ("è", "È"):
            return False
        if len(core) == 1:
            if core not in WORD1_IT:
                return True                                             # x, n, P, u, y… (en italiano no son palabras)
            if re.match(r"^[−+]\d", nxt) and not _op(prev, True):
                return False                                            # «da 5 a −3»
            if core in ("i", "a") and (fin or nxt in TRAS_LETRA_IT):
                return True                                             # «l’unità immaginaria i.», «i lati a, b e c»
            if core == "e" and solo:
                return True                                             # «il numero e.»
            return _op(prev, True) or _op(nxt, False)
        if core in PALABRAS_IT and ini:
            return _op(nxt, False)
        if core == "Po" and re.search(r"^(?:[Ii]l|(?:de|ne|da|su|a)l)$", prev):
            return False                                                # el río Po, no el polonio
        if core in ("aq", "iz", "Pa", "uk", "dak", "hk", "cis-", "trans-") or core.endswith("(aq)"):
            return True                                                 # (aq), i · z, pascal, órdenes (uk, dak, hk): no son palabras
        if core in ("bar", "pm") and re.search(r"\d$", prev):
            return True                                                 # 1 bar, 99 pm
        if re.match(r"^rad(?:/(?:s²?|min))?$", core):
            return True                                                 # rad, rad/s, rad/s²
        if core not in ("e/o", "E/O") and re.match(r"^[A-Za-z]/[A-Za-z](?:\)[a-z]?)?$", core):
            return core != core.upper()                                 # r/h, (r/h)x
        if core in UNIT_WORDS and re.search(r"[⁰¹²³⁴-⁹]$", prev):
            return True                                                 # 10⁸ Pa, 10³ t
        if core.split("(")[0] in NAMES_IT and (core != "min" or re.search(r"\d$", prev)):
            return True
        if re.match(r"^[A-Za-z](?:-[A-Za-z])+$", core):
            return True                                                 # il grafico x-t
        if re.match(r"^[a-zàèéìòù]{4,}-\d+$", core):
            return False                                                # «carbonio-14», «uranio-235»: palabra y cifra, no un símbolo (2026-12-30)
        if core == "ha" and not (fin or _op(nxt, False) or nxt in HA_IT or re.match(r"^d(?:ell)?[’']", nxt)):
            return False                                                # «42 ha 4 decine»: el verbo
    if core in NAMES or core.split("(")[0] in NAMES or core in ELEMENTS:
        return True
    if SPECIAL.search(core):
        return True
    if re.search(r"\d", core) and re.search(r"[A-Za-z]", core):        # 2x, H2, but-2-eno, x1
        return True
    if re.search(r"[A-Za-z]\(", core):                                 # f(x), P(A)
        return True
    if any(re.search(r".[A-Z]", p) and re.search(r"[a-z]", p) for p in core.split("-")):
        return True                                                     # NaCl, HCl (no «Born-Haber»)
    if re.search(r"[A-Za-z][–·_][A-Za-z]", core):                      # v–t, F·v, v_p
        return True
    if re.match(r"^[−+][A-Za-z]{1,3}$", core):                         # −x, −bd, +x
        return True
    if core in UNITS and (core not in UNIT_WORDS or re.search(r"\d[.,]?$", prev) or prev in ("½", "¼", "¾")):
        return True
    if "/" in core and all(p in UNITS or p.rstrip("²³") in UNITS for p in core.split("/") if p):
        return True                                                     # m/s, km/h
    if len(core) == 1:
        if core not in WORD1:
            return True                                                 # x, n, f, P, b…
        return _op(prev, True) or _op(nxt, False)
    return False


def _compuesto_de(core: str) -> str:
    ps = core.split("-")
    out = []
    for i, p in enumerate(ps):
        simbolo = i < len(ps) - 1 and (_protect(p, ps[i - 1] if i else "", "", "de") or (len(p) == 1 and p.isalpha()))
        out.append(f'<span class="nc">{p}</span>' if simbolo and not _CIFRA_DE.match(p) else p)
    return "-".join(out)


def _text(seg: str, lang: str = "", resto: str = "") -> str:
    toks = re.split(r"(\s+)", seg)
    words = [i for i, t in enumerate(toks) if t and not t.isspace()]
    out = list(toks)
    EDGE = EDGE_DE if lang == "de" else globals()["EDGE"]
    for k, i in enumerate(words):
        t = toks[i]
        lead = len(t) - len(t.lstrip(EDGE))
        trail = len(t) - len(t.rstrip(EDGE))
        core = t[lead:len(t) - trail] if trail else t[lead:]
        # «f(x)» o «P(A)»: el paréntesis final es parte del símbolo
        if trail and core and re.search(r"[A-Za-z]\([^()]*$", core) and t[len(t) - trail] == ")":
            core += ")"
            trail -= 1
        if lang == "it" and (e := _ELISION_IT.match(core)):
            lead += e.end()
            core = core[e.end():]
        ini = k == 0 or toks[words[k - 1]].rstrip("»”’)")[-1:] in (".", ":", "!", "?")
        prev = toks[words[k - 1]].rstrip(EDGE) if k else ""
        nxt = toks[words[k + 1]].lstrip(EDGE) if k + 1 < len(words) else ""
        solo = False
        if lang == "it":
            if k and _SIGNO_IT.match(toks[words[k - 1]]):
                prev = ""
            if k + 1 < len(words) and _SIGNO_IT.match(toks[words[k + 1]]):
                nxt = ""
            if nxt == "e" and k + 2 < len(words) and _op(toks[words[k + 2]].lstrip(EDGE), False):
                nxt = ""                                                # «si avvicinano a e ≈ 2,718»: la «e» es el número
            solo = t[0] != "«" and (t[-1] in ".:!?" or t[-1] == ")" and t[0] != "(" or k + 1 == len(words) and not resto and t[-1] not in ",;")
        m = (_PROB_DE if lang == "de" else _PROB_IT if lang == "it" else _PROB).match(core)
        if m:      # en P(azul) la palabra va en mayúsculas como el resto: solo se protege la P
            out[i] = t[:lead] + f'<span class="nc">{m.group(1)}</span>' + t[lead + 1:]
        elif lang == "de" and _CIFRA_DE.match(core):
            pass
        elif lang == "de" and _COMP_DE.match(core):
            out[i] = t[:lead] + _compuesto_de(core) + t[lead + len(core):]
        elif _protect(core, prev, nxt, lang, ini, t[-1] in ".,;:)!?»" or (k + 1 == len(words) and (not resto or resto[0] in ".,;:)!?»" or resto.split()[0] in HA_IT)), solo):
            out[i] = t[:lead] + f'<span class="nc">{core}</span>' + t[lead + len(core):]
    return "".join(out)


def caps_safe(html: str, lang: str = "") -> str:
    """lang: el idioma del pie («fr», «ru», «de» e «it» añaden sus reglas; es y en, las de siempre). «hi»: el devanagari no
    tiene mayúsculas y wikiaula.css no pone los pies en mayúsculas: no hay nada que proteger."""
    if lang == "hi":
        return html
    parts = (_SPLIT_IT if lang == "it" else _SPLIT).split(html)
    # resto (it): lo que sigue al trozo, sin etiquetas, para saber si «ha» cierra la frase
    resto = lambda i: re.sub(r"</?[A-Za-z][^<>]*>|\[\[|\]\]", "", "".join(parts[i + 1:])).strip() if lang == "it" else ""
    return "".join(p if i % 2 else _text(p, lang, resto(i)) for i, p in enumerate(parts))


if __name__ == "__main__":
    for s in ["Triángulo de Pascal: la fila n contiene los números combinatorios de n sobre 0 a n sobre n.",
              "Ejemplo 2 a escala: objeto de 4 cm a 30 cm de una lente convergente de f′ = 10 cm.",
              "La gráfica de y = x⁴ − 5x² + 4 tiene forma de W y corta al eje.",
              "Escala de pH con valores típicos. H₂ + I₂ ⇌ 2 HI a 448 °C, 1 mol/L.",
              "El gato está encima de la mesa y la pelota, debajo.",
              "La recta que pasa por P con dirección d: λ = 0 da P, λ = 1 da P + d.",
              "cis- y trans-but-2-eno. y = 2ˣ e y = log₂ x; f(x) crece; 1 m y 30 cm.",
              "Ciclo de Born-Haber del NaCl; de km a hm; la gráfica v–t; P(azul) = 3/8; −x y vₒ; Na y Ar.",
              "Si no hay sal, la cal ha subido 3 ha. La ley de Gay-Lussac."]:
        print(caps_safe(s))
