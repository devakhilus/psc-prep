from common import ni, si

DAYS = [("Monday", "തിങ്കളാഴ്ച"), ("Tuesday", "ചൊവ്വാഴ്ച"), ("Wednesday", "ബുധനാഴ്ച"),
        ("Thursday", "വ്യാഴാഴ്ച"), ("Friday", "വെള്ളിയാഴ്ച"), ("Saturday", "ശനിയാഴ്ച"),
        ("Sunday", "ഞായറാഴ്ച")]

NAMES = [("Arun", "അരുൺ"), ("Binu", "ബിനു"), ("Chitra", "ചിത്ര"), ("Deepa", "ദീപ"),
         ("Anil", "അനിൽ"), ("Bindu", "ബിന്ദു"), ("Raju", "രാജു"), ("Sita", "സീത"),
         ("Meena", "മീന"), ("Vinod", "വിനോദ്"), ("Latha", "ലത"), ("Suresh", "സുരേഷ്"),
         ("Ammu", "അമ്മു"), ("Kannan", "കണ്ണൻ"), ("Divya", "ദിവ്യ"), ("Gopi", "ഗോപി"),
         ("Hari", "ഹരി"), ("Indu", "ഇന്ദു"), ("Jayan", "ജയൻ"), ("Kavya", "കാവ്യ"),
         ("Mani", "മണി"), ("Nandu", "നന്ദു"), ("Priya", "പ്രിയ"), ("Ravi", "രവി")]


def r01(rng):
    a = rng.randint(1, 60)
    d = rng.randint(2, 18)
    t = [a + i * d for i in range(5)]
    nxt = t[-1] + d
    seq = ", ".join(map(str, t))
    return ni(
        f"ശ്രേണി പൂർത്തിയാക്കുക: {seq}, ?",
        f"Complete the pattern: {seq}, ?",
        nxt, [nxt + d, nxt - 1, nxt + 2],
        f"ഓരോ പദവും മുൻപത്തേതിൽ {d} കൂട്ടിയാണ് ഉണ്ടാക്കുന്നത്. അതിനാൽ അടുത്തത് {t[-1]} + {d} = {nxt}.",
        f"Each term is {d} more than the one before it. So the next term is {t[-1]} + {d} = {nxt}.")


def r02(rng):
    a = rng.randint(1, 9)
    r = rng.randint(2, 5)
    s = rng.randint(1, 10)
    t = [a]
    for _ in range(4):
        t.append(t[-1] * r + s)
    nxt = t[-1] * r + s
    seq = ", ".join(map(str, t))
    return ni(
        f"ശ്രേണി പൂർത്തിയാക്കുക: {seq}, ?",
        f"Complete the pattern: {seq}, ?",
        nxt, [nxt + r, nxt - s, nxt + s + 1],
        f"ഓരോ പദത്തേയും {r} കൊണ്ട് ഗുണിച്ച് {s} കൂട്ടുന്നു. അതിനാൽ {t[-1]} × {r} + {s} = {nxt}.",
        f"Multiply each term by {r} and then add {s}. So {t[-1]} × {r} + {s} = {nxt}.")


def r03(rng):
    n0 = rng.randint(2, 60)
    c = rng.randint(0, 12)
    t = [(n0 + i) ** 2 + c for i in range(4)]
    nxt = (n0 + 4) ** 2 + c
    seq = ", ".join(map(str, t))
    if c == 0:
        e_ml = f"ഓരോ പദവും തുടർച്ചയായ സംഖ്യകളുടെ വർഗമാണ്: {n0}², {n0 + 1}², {n0 + 2}², {n0 + 3}². അടുത്തത് {n0 + 4}² = {nxt}."
        e_en = f"Each term is the square of consecutive numbers: {n0}², {n0 + 1}², {n0 + 2}², {n0 + 3}². Next is {n0 + 4}² = {nxt}."
    else:
        e_ml = f"ഓരോ പദവും തുടർച്ചയായ സംഖ്യകളുടെ വർഗത്തോട് {c} കൂട്ടിയതാണ്: {n0}² + {c} = {t[0]}, ... അടുത്തത് {n0 + 4}² + {c} = {nxt}."
        e_en = f"Each term is the square of consecutive numbers plus {c}: {n0}² + {c} = {t[0]}, ... Next is {n0 + 4}² + {c} = {nxt}."
    return ni(f"ശ്രേണി പൂർത്തിയാക്കുക: {seq}, ?", f"Complete the pattern: {seq}, ?",
              nxt, [nxt + 1, nxt - 1, nxt + 2], e_ml, e_en)


def r04(rng):
    m = rng.randint(3, 9)
    bases = rng.sample(range(3, 25), 3)
    if rng.random() < 0.5:
        three = [m * b for b in bases]
    else:
        three = [m * b for b in bases]
    out = rng.choice([m * b + 1 for b in bases] + [m * b - 1 for b in bases])
    while out in three or out <= 0:
        out = rng.randint(20, 250)
        if out % m == 0:
            continue
    nums = three + [out]
    rng.shuffle(nums)
    lst = ", ".join(map(str, nums))
    wrongs = [str(x) for x in nums if x != out]
    return si(
        f"താഴെയുള്ള നാല് സംഖ്യകളിൽ മൂന്നെണ്ണത്തിന് പൊതുവായ ഒരു സവിശേഷതയുണ്ട്. ഗ്രൂപ്പിൽ ചേരാത്ത സംഖ്യ ഏത്? {lst}",
        f"Three of the following four numbers share a common property. Which one does NOT belong to the group: {lst}?",
        str(out), wrongs,
        f"ബാക്കിയുള്ള മൂന്ന് സംഖ്യകളും {m}-ന്റെ ഗുണിതങ്ങളാണ്. {out} {m}-ന്റെ ഗുണിതമല്ല.",
        f"The other three numbers are all multiples of {m}. {out} is not a multiple of {m}.")


def _code(word, s):
    return "".join(chr((ord(ch) - 65 + s) % 26 + 65) for ch in word)


def _word(rng):
    cons = "BCDFGHJKLMNPRSTVW"
    vows = "AEIOU"
    w = rng.choice(cons) + rng.choice(vows) + rng.choice(cons)
    if rng.random() < 0.5:
        w += rng.choice(vows)
    return w


def r05(rng):
    w1 = _word(rng)
    w2 = _word(rng)
    if w1 == w2:
        return None
    s = rng.choice([1, 2, 3, 4, -1, -2, -3])
    c1 = _code(w1, s)
    ans = _code(w2, s)
    wrongs = [_code(w2, s + 1), _code(w2, s - 1), _code(w2, -s), _code(w2, s + 2)]
    direction_ml = "പിന്നോട്ട്" if s < 0 else "മുന്നോട്ട്"
    direction_en = "backward" if s < 0 else "forward"
    return si(
        f"ഒരു കോഡിൽ {w1} എന്നത് {c1} എന്ന് എഴുതുന്നു. അതേ കോഡിൽ {w2} എന്നത് എങ്ങനെ എഴുതും?",
        f"In a certain code, {w1} is written as {c1}. How is {w2} written in the same code?",
        ans, wrongs,
        f"ഓരോ അക്ഷരവും അക്ഷരമാലയിൽ {abs(s)} സ്ഥാനം {direction_ml} മാറ്റുന്നു. അതിനാൽ {w2} → {ans}.",
        f"Each letter moves {abs(s)} place(s) {direction_en} in the alphabet. So {w2} → {ans}.")


TRIPLES = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15),
           (7, 24, 25), (12, 16, 20), (20, 21, 29), (9, 40, 41), (12, 35, 37)]


def r06(rng):
    h, v, d = rng.choice(TRIPLES)
    k = rng.choice([1, 1, 2])
    h, v, d = h * k, v * k, d * k
    t = rng.randint(1, 12)
    a, b, c = v + t, h, t
    return ni(
        f"ഒരു ആൺകുട്ടി {a} മീറ്റർ വടക്കോട്ട് നടന്നു. വലത്തോട്ട് തിരിഞ്ഞ് {b} മീറ്റർ നടന്നു. വീണ്ടും വലത്തോട്ട് തിരിഞ്ഞ് {c} മീറ്റർ നടന്നു. അവൻ ആരംഭസ്ഥാനത്തുനിന്ന് എത്ര ദൂരെയാണ്?",
        f"A boy walks {a} m north. He turns right and walks {b} m. He turns right again and walks {c} m. How far is he from the starting point?",
        d, [d + 1, d - 1, d + 2],
        f"വടക്കോട്ട് ആകെ ദൂരം = {a} − {c} = {v} മീറ്റർ. കിഴക്കോട്ട് = {b} മീറ്റർ. ദൂരം = √({b}² + {v}²) = √{b * b + v * v} = {d} മീറ്റർ.",
        f"Net distance north = {a} − {c} = {v} m. Distance east = {b} m. Distance = √({b}² + {v}²) = √{b * b + v * v} = {d} m.",
        unit=" m")


def _rel_item(q_ml, q_en, c_ml, c_en, wrongs, exp_ml, exp_en):
    return si(q_ml, q_en, (c_ml, c_en), wrongs, exp_ml, exp_en)


def r07(rng):
    idx = rng.sample(range(len(NAMES)), 3)
    (A, Am), (B, Bm), (C, Cm) = [NAMES[i] for i in idx]
    kind = rng.randint(1, 6)
    if kind == 1:
        return _rel_item(
            f"{Am}, {Bm}-ന്റെ സഹോദരനാണ്. {Bm}, {Cm}-ന്റെ സഹോദരിയാണ്. {Am}, {Cm}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
            f"{A} is the brother of {B}. {B} is the sister of {C}. How is {A} related to {C}?",
            "സഹോദരൻ", "Brother",
            [("സഹോദരി", "Sister"), ("മകൻ", "Son"), ("അമ്മാവൻ", "Uncle")],
            f"{A} ആണ്കുട്ടിയാണ്, {B}-ന്റെ സഹോദരനാണ്. {B}, {C}-ന്റെ സഹോദരിയാണ്. അതിനാൽ {A}, {C}-ന്റെ സഹോദരനാണ്.",
            f"{A} is male and a sibling of {B}. {B} is a sibling of {C}. So {A} is the brother of {C}.")
    if kind == 2:
        return _rel_item(
            f"{Am}, {Bm}-ന്റെ മകനാണ്. {Cm}, {Bm}-ന്റെ സഹോദരനാണ്. {Cm}, {Am}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
            f"{A} is the son of {B}. {C} is the brother of {B}. How is {C} related to {A}?",
            "മാതുലൻ (അമ്മയുടെ സഹോദരൻ)", "Maternal uncle",
            [("പിതാവ്", "Father"), ("സഹോദരൻ", "Brother"), ("മുത്തച്ഛൻ", "Grandfather")],
            f"{B}, {A}-ന്റെ അമ്മയാണ്. {C}, {B}-ന്റെ സഹോദരനാണ്. അതിനാൽ {C}, {A}-ന്റെ അമ്മയുടെ സഹോദരനാണ്.",
            f"{B} is {A}'s mother. {C} is {B}'s brother. So {C} is the brother of {A}'s mother.")
    if kind == 3:
        return _rel_item(
            f"{Am}, {Bm}-ന്റെ പിതാവാണ്. {Bm}, {Cm}-ന്റെ മാതാവാണ്. {Am}, {Cm}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
            f"{A} is the father of {B}. {B} is the mother of {C}. How is {A} related to {C}?",
            "മുത്തച്ഛൻ", "Grandfather",
            [("അമ്മാവൻ", "Uncle"), ("പിതാവ്", "Father"), ("സഹോദരൻ", "Brother")],
            f"{A}, {B}-ന്റെ പിതാവാണ്; {B}, {C}-ന്റെ അമ്മയാണ്. അതിനാൽ {A}, {C}-ന്റെ മുത്തച്ഛനാണ്.",
            f"{A} is {B}'s father and {B} is {C}'s mother. So {A} is {C}'s grandfather.")
    if kind == 4:
        return _rel_item(
            f"{Am}, {Bm}-ന്റെ ഭാര്യയാണ്. {Bm}, {Cm}-ന്റെ മകനാണ്. {Am}, {Cm}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
            f"{A} is the wife of {B}. {B} is the son of {C}. How is {A} related to {C}?",
            "മരുമകൾ", "Daughter-in-law",
            [("മകൾ", "Daughter"), ("സഹോദരി", "Sister"), ("അമ്മ", "Mother")],
            f"{A}, {C}-ന്റെ മകനായ {B}-യുടെ ഭാര്യയാണ്. അതിനാൽ {A}, {C}-ന്റെ മരുമകളാണ്.",
            f"{A} is the wife of {B}, who is {C}'s son. So {A} is {C}'s daughter-in-law.")
    if kind == 5:
        return _rel_item(
            f"{Am}, {Bm}-ന്റെ മകളാണ്. {Bm}, {Cm}-ന്റെ മകനാണ്. {Am}, {Cm}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
            f"{A} is the daughter of {B}. {B} is the son of {C}. How is {A} related to {C}?",
            "പേരക്കുട്ടി (പെൺകുട്ടി)", "Granddaughter",
            [("മകൾ", "Daughter"), ("സഹോദരി", "Sister"), ("മരുമകൾ", "Daughter-in-law")],
            f"{A}, {C}-ന്റെ മകനായ {B}-യുടെ മകളാണ്. അതിനാൽ {A}, {C}-ന്റെ പേരക്കുട്ടിയാണ്.",
            f"{A} is the daughter of {B}, who is {C}'s son. So {A} is {C}'s granddaughter.")
    return _rel_item(
        f"{Am}, {Bm}-ന്റെ സഹോദരിയാണ്. {Bm}, {Cm}-ന്റെ മകനാണ്. {Am}, {Cm}-മായി എന്ത് ബന്ധമാണുള്ളത്?",
        f"{A} is the sister of {B}. {B} is the son of {C}. How is {A} related to {C}?",
        "മകൾ", "Daughter",
        [("സഹോദരി", "Sister"), ("അമ്മ", "Mother"), ("മരുമകൾ", "Daughter-in-law")],
        f"{A}, {C}-ന്റെ മകനായ {B}-യുടെ സഹോദരിയാണ്. അതിനാൽ {A}, {C}-ന്റെ മകളാണ്.",
        f"{A} is the sister of {B}, who is {C}'s son. So {A} is {C}'s daughter.")


def r08(rng):
    n = rng.randint(20, 80)
    p = rng.randint(1, n - 1)
    q = rng.randint(1, n - 1)
    if p == q:
        return None
    (A, Am), (B, Bm) = rng.sample(NAMES, 2)
    ans = abs(p - q) - 1
    return ni(
        f"{n} വിദ്യാർഥികളുള്ള ഒരു നിരയിൽ {Am} ഇടതുവശത്തുനിന്ന് {p}-ാം സ്ഥാനത്തും {Bm} ഇടതുവശത്തുനിന്ന് {q}-ാം സ്ഥാനത്തുമാണ്. അവർക്കിടയിൽ എത്ര വിദ്യാർഥികളുണ്ട്?",
        f"In a row of {n} students, {A} is {p}th from the left and {B} is {q}th from the left. How many students are between them?",
        ans, [abs(p - q), abs(p - q) + 1, n - abs(p - q)],
        f"ഇരുവരുടെയും സ്ഥാനങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = {abs(p - q)}. അവർക്കിടയിൽ = {abs(p - q)} − 1 = {ans}.",
        f"Difference between their positions = {abs(p - q)}. Students between them = {abs(p - q)} − 1 = {ans}.")


def r09(rng):
    step = rng.choice([2, 3, 4, 5])
    fwd = rng.random() < 0.5
    if fwd:
        s0 = rng.randint(1, 26 - 5 * step)
        idx = [s0 + i * step for i in range(5)]
    else:
        s0 = rng.randint(5 * step + 1, 26)
        idx = [s0 - i * step for i in range(5)]
    shown = idx[:4]
    nxt = idx[4]
    L = lambda i: chr(64 + i)
    seq = ", ".join(L(i) for i in shown)
    cands = [L(((nxt - 1 + d) % 26) + 1) for d in (1, -1, 2, -2)]
    wrongs = []
    for x in cands:
        if x != L(nxt) and x not in wrongs:
            wrongs.append(x)
    dir_ml = "കൂട്ടുന്നു" if fwd else "കുറയ്ക്കുന്നു"
    dir_en = "moves forward" if fwd else "moves backward"
    return si(
        f"അക്ഷരശ്രേണിയിൽ അടുത്തത് ഏത്: {seq}, ?",
        f"What comes next in the letter series: {seq}, ?",
        L(nxt), wrongs,
        f"ഓരോ അക്ഷരവും അക്ഷരമാലയിൽ {step} സ്ഥാനം {dir_ml}. അതിനാൽ അടുത്തത് {L(nxt)}.",
        f"Each letter {dir_en} by {step} places in the alphabet. So the next letter is {L(nxt)}.")


def r10(rng):
    h = rng.randint(1, 12)
    m = rng.randint(0, 59)
    ang = abs(30 * h - 5.5 * m)
    if ang > 180:
        ang = 360 - ang
    t = f"{h}:{m:02d}"
    return ni(
        f"ഒരു ക്ലോക്കിൽ സമയം {t} ആകുമ്പോൾ മണിക്കൂർ സൂചിയും മിനിറ്റ് സൂചിയും തമ്മിലുള്ള കോൺ എത്ര?",
        f"Find the angle between the hour hand and the minute hand of a clock when the time is {t}.",
        ang, [ang + 10, ang - 10, 360 - ang],
        f"കോൺ = |30h − 5.5m| = |30 × {h} − 5.5 × {m}| = {fmt_ang(abs(30 * h - 5.5 * m))}°. 180°-ൽ കൂടുതലാണെങ്കിൽ 360°-ൽ നിന്ന് കുറയ്ക്കണം. അതിനാൽ ഉത്തരം {fmt_ang(ang)}°.",
        f"Angle = |30h − 5.5m| = |30 × {h} − 5.5 × {m}| = {fmt_ang(abs(30 * h - 5.5 * m))}°. If it is more than 180°, subtract it from 360°. So the answer is {fmt_ang(ang)}°.",
        unit="°")


def fmt_ang(x):
    from common import fmt
    return fmt(x)


def r11(rng):
    d0 = rng.randint(0, 6)
    n = rng.randint(10, 300)
    fwd = rng.random() < 0.5
    ans_idx = (d0 + n) % 7 if fwd else (d0 - n) % 7
    day_en, day_ml = DAYS[d0]
    a_en, a_ml = DAYS[ans_idx]
    wrongs = [(ml, en_) for en_, ml in DAYS if en_ != a_en][:3]
    if fwd:
        q_ml = f"ഇന്ന് {day_ml} ആണെങ്കിൽ {n} ദിവസം കഴിഞ്ഞാൽ ഏത് ദിവസമായിരിക്കും?"
        q_en = f"If today is {day_en}, what day of the week will it be {n} days from now?"
        e_ml = f"{n}-നെ 7 കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം {n % 7} ആണ്. അത്ര ദിവസം മുന്നോട്ട് നീങ്ങിയാൽ {a_ml} ആകും."
        e_en = f"{n} divided by 7 leaves remainder {n % 7}. Moving that many days forward from {day_en} gives {a_en}."
    else:
        q_ml = f"ഇന്ന് {day_ml} ആണെങ്കിൽ {n} ദിവസം മുൻപ് ഏത് ദിവസമായിരുന്നു?"
        q_en = f"If today is {day_en}, what day of the week was it {n} days ago?"
        e_ml = f"{n}-നെ 7 കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം {n % 7} ആണ്. അത്ര ദിവസം പിന്നോട്ട് പോയാൽ {a_ml} ആയിരുന്നു."
        e_en = f"{n} divided by 7 leaves remainder {n % 7}. Moving that many days back from {day_en} gives {a_en}."
    return si(q_ml, q_en, (a_ml, a_en), wrongs, e_ml, e_en)


def r12(rng):
    kind = rng.choice(["sq", "mul"])
    a = rng.randint(2, 30)
    b = rng.randint(2, 30)
    if a == b:
        return None
    if kind == "sq":
        c = rng.randint(1, 12)
        fa = a * a + c
        ans = b * b + c
        return ni(
            f"വിട്ടുപോയ സംഖ്യ കണ്ടെത്തുക: {a} : {fa} :: {b} : ?",
            f"Find the missing number: {a} : {fa} :: {b} : ?",
            ans, [b * b + c + b, b * b + c - b, fa + b],
            f"ഇവിടെ {a} → {a}² + {c} = {fa}. അതേ രീതിയിൽ {b} → {b}² + {c} = {ans}.",
            f"Here {a} → {a}² + {c} = {fa}. In the same way, {b} → {b}² + {c} = {ans}.")
    k = rng.choice([2, 3, 4, 5])
    c = rng.randint(1, 9)
    fa = k * a + c
    ans = k * b + c
    return ni(
        f"വിട്ടുപോയ സംഖ്യ കണ്ടെത്തുക: {a} : {fa} :: {b} : ?",
        f"Find the missing number: {a} : {fa} :: {b} : ?",
        ans, [k * b, ans + k, ans - k],
        f"ഇവിടെ {a} → {a} × {k} + {c} = {fa}. അതേ രീതിയിൽ {b} → {b} × {k} + {c} = {ans}.",
        f"Here {a} → {a} × {k} + {c} = {fa}. In the same way, {b} → {b} × {k} + {c} = {ans}.")


REASONING = {
    "r01": (r01, 25), "r02": (r02, 20), "r03": (r03, 20), "r04": (r04, 20),
    "r05": (r05, 25), "r06": (r06, 15), "r07": (r07, 6), "r08": (r08, 20),
    "r09": (r09, 8), "r10": (r10, 20), "r11": (r11, 20), "r12": (r12, 20),
}
