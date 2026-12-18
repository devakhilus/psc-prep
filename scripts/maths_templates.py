from common import ni, si, gcd

PCT = [5, 10, 15, 20, 25, 30, 40, 50]


def t01(rng):
    p = rng.choice(PCT)
    cp = rng.randint(2, 60) * 100
    sp = cp * (100 + p) // 100
    profit = sp - cp
    return ni(
        f"ഒരു കടക്കാരൻ ₹{cp} രൂപയ്ക്ക് വാങ്ങിയ ഒരു സാധനം ₹{sp} രൂപയ്ക്ക് വിറ്റു. അദ്ദേഹത്തിന്റെ ലാഭശതമാനം എത്ര?",
        f"A shopkeeper bought an article for ₹{cp} and sold it for ₹{sp}. What is his profit percentage?",
        p, [p + 5, p + 10, p - 5],
        f"ലാഭം = {sp} − {cp} = {profit} രൂപ. ലാഭശതമാനം = ({profit}/{cp}) × 100 = {p}%.",
        f"Profit = {sp} − {cp} = {profit}. Profit percentage = ({profit}/{cp}) × 100 = {p}%.",
        unit="%")


def t02(rng):
    p = rng.choice(PCT)
    mp = rng.randint(5, 60) * 100
    sp = mp * (100 - p) // 100
    return ni(
        f"ഒരു ഷർട്ടിന്റെ അടയാളവില ₹{mp} രൂപയാണ്. കടയിൽ അതിന് {p}% കിഴിവ് നൽകുന്നു. വിൽപ്പനവില എത്ര?",
        f"The marked price of a shirt is ₹{mp}. A shop gives a discount of {p}% on it. What is the selling price?",
        sp, [sp + mp // 10, sp - mp // 10, sp + mp // 20],
        f"കിഴിവ് = {mp} × {p}/100 = {mp * p // 100} രൂപ. വിൽപ്പനവില = {mp} − {mp * p // 100} = {sp} രൂപ.",
        f"Discount = {mp} × {p}/100 = {mp * p // 100}. Selling price = {mp} − {mp * p // 100} = {sp}.")


def t03(rng):
    P = rng.randint(2, 40) * 500
    R = rng.choice([4, 5, 6, 8, 10, 12, 15])
    T = rng.choice([2, 3, 4, 5, 6])
    SI = P * R * T // 100
    return ni(
        f"₹{P} രൂപ {T} വർഷത്തിനുള്ളിൽ ₹{SI} രൂപ പലിശ നൽകുന്നു. പ്രതിവർഷ പലിശനിരക്ക് എത്ര?",
        f"A sum of ₹{P} gives ₹{SI} as simple interest in {T} years. Find the rate of interest per annum.",
        R, [R + 1, R + 2, R + 3],
        f"പലിശ = P × R × T / 100. അതായത് {SI} = {P} × R × {T} / 100. ഇവിടെ നിന്ന് R = {R}%.",
        f"Simple interest = P × R × T / 100. So {SI} = {P} × R × {T} / 100, which gives R = {R}%.",
        unit="%")


def t04(rng):
    P = rng.randint(2, 40) * 1000
    R = rng.choice([5, 6, 8, 10, 12, 15])
    T = rng.choice([2, 3, 4, 5])
    SI = P * R * T // 100
    amt = P + SI
    return ni(
        f"₹{P} രൂപയ്ക്ക് പ്രതിവർഷം {R}% സാധാരണ പലിശയിൽ {T} വർഷം കഴിഞ്ഞാൽ ആകെ എത്ര രൂപയാകും?",
        f"What amount will ₹{P} become in {T} years at {R}% per annum simple interest?",
        amt, [P + 2 * SI, SI, amt + P // 10],
        f"പലിശ = {P} × {R} × {T} / 100 = {SI} രൂപ. ആകെ തുക = {P} + {SI} = {amt} രൂപ.",
        f"Interest = {P} × {R} × {T} / 100 = {SI}. Total amount = {P} + {SI} = {amt}.")


def t05(rng):
    R, T, step = rng.choice([(10, 3, 1000), (20, 3, 1000), (5, 2, 4000),
                             (15, 2, 4000), (10, 4, 10000), (20, 4, 5000)])
    P = step * rng.randint(1, 40)
    den = 100 ** T
    CI = P * ((100 + R) ** T - den) // den
    assert P * ((100 + R) ** T - den) % den == 0
    SI = P * R * T // 100
    return ni(
        f"₹{P} രൂപയ്ക്ക് പ്രതിവർഷം {R}% നിരക്കിൽ {T} വർഷത്തേക്ക് കൂട്ടുപലിശ കണക്കാക്കുമ്പോൾ കിട്ടുന്ന പലിശ എത്ര?",
        f"Find the compound interest on ₹{P} at {R}% per annum for {T} years, compounded annually.",
        CI, [SI, CI + P * R // 100, CI - P // 10],
        f"തുക = {P} × (1 + {R}/100)^{T} = {P + CI} രൂപ. കൂട്ടുപലിശ = {P + CI} − {P} = {CI} രൂപ.",
        f"Amount = {P} × (1 + {R}/100)^{T} = {P + CI}. Compound interest = {P + CI} − {P} = {CI}.")


def t06(rng):
    a, b = rng.sample([10, 20, 25, 50], 2)
    mp = rng.randint(1, 40) * 2000
    sp = mp * (100 - a) * (100 - b) // 10000
    single = mp * (100 - a - b) // 100
    return ni(
        f"₹{mp} രൂപ അടയാളവിലയുള്ള ഒരു വസ്തുവിന് {a}% ഉം {b}% ഉം തുടർച്ചയായി രണ്ട് കിഴിവുകൾ നൽകുന്നു. വിൽപ്പനവില എത്ര?",
        f"Two successive discounts of {a}% and {b}% are given on an article marked at ₹{mp}. Find the selling price.",
        sp, [single, sp + mp // 20, sp - mp // 20],
        f"ആദ്യ കിഴിവിന് ശേഷം = {mp} × {100 - a}/100 = {mp * (100 - a) // 100} രൂപ. രണ്ടാം കിഴിവിന് ശേഷം = {mp * (100 - a) // 100} × {100 - b}/100 = {sp} രൂപ.",
        f"After the first discount: {mp} × {100 - a}/100 = {mp * (100 - a) // 100}. After the second discount: {mp * (100 - a) // 100} × {100 - b}/100 = {sp}.")


def t07(rng):
    s = rng.randint(10, 100) * 2
    t = rng.choice([1.5, 2, 2.5, 3, 4, 5])
    d = s * t
    return ni(
        f"ഒരു ബസ് {d} കിലോമീറ്റർ ദൂരം {t} മണിക്കൂറിൽ സഞ്ചരിക്കുന്നു. ബസിന്റെ വേഗത എത്ര?",
        f"A bus covers {d} km in {t} hours. What is the speed of the bus?",
        s, [s + 5, s - 5, s + 10],
        f"വേഗത = ദൂരം / സമയം = {d} / {t} = {s} കിമീ/മണിക്കൂർ.",
        f"Speed = distance / time = {d} / {t} = {s} km/h.",
        unit=" km/h")


def t08(rng):
    s = rng.choice([5, 10, 15, 20, 25, 30, 35, 40])
    t = rng.randint(5, 99)
    L = s * t
    v = s * 18 // 5
    return ni(
        f"{L} മീറ്റർ നീളമുള്ള ഒരു ട്രെയിൻ ഒരു വൈദ്യുത ഖംഭം {t} സെക്കൻഡിൽ കടന്നുപോകുന്നു. ട്രെയിനിന്റെ വേഗത എത്ര?",
        f"A train {L} m long crosses an electric pole in {t} seconds. What is its speed in km/h?",
        v, [v + 5, v - 5, v + 10],
        f"വേഗത = നീളം / സമയം = {L}/{t} = {s} മീറ്റർ/സെക്കൻഡ് = {s} × 18/5 = {v} കിമീ/മണിക്കൂർ.",
        f"Speed = length / time = {L}/{t} = {s} m/s = {s} × 18/5 = {v} km/h.",
        unit=" km/h")


def t09(rng):
    s = rng.choice([10, 15, 20, 25, 30])
    t = rng.randint(10, 40)
    L = s * rng.randint(2, 8)
    b = s * t - L
    if b < 50:
        return None
    return ni(
        f"{L} മീറ്റർ നീളമുള്ള ഒരു ട്രെയിൻ മണിക്കൂറിൽ {s * 18 // 5} കിലോമീറ്റർ വേഗതയിൽ {b} മീറ്റർ നീളമുള്ള ഒരു പാലം കടക്കാൻ എത്ര സെക്കൻഡ് എടുക്കും?",
        f"A train {L} m long runs at {s * 18 // 5} km/h. How many seconds will it take to cross a bridge {b} m long?",
        t, [t + L // s, t - L // s, t + L // s + 2],
        f"വേഗത = {s} മീറ്റർ/സെക്കൻഡ്. ആകെ സഞ്ചരിക്കേണ്ട ദൂരം = {L} + {b} = {L + b} മീറ്റർ. സമയം = {L + b}/{s} = {t} സെക്കൻഡ്.",
        f"Speed = {s} m/s. Total distance to cover = {L} + {b} = {L + b} m. Time = {L + b}/{s} = {t} seconds.",
        unit=" s")


def t10(rng):
    k = rng.choice([2, 3, 4, 5, 6, 7])
    r = rng.randint(2, 55)
    a = (k + 1) * r
    return ni(
        f"ഒരു ജോലി A-യ്ക്ക് {a} ദിവസത്തിൽ ചെയ്യാം. B, A-യുടെ {k} മടങ്ങ് കാര്യക്ഷമതയുള്ളവനാണ്. ഇരുവരും ചേർന്ന് എത്ര ദിവസത്തിൽ ജോലി പൂർത്തിയാക്കും?",
        f"A can finish a piece of work in {a} days. B is {k} times as efficient as A. In how many days can A and B finish the work together?",
        r, [r + 1, 2 * r, a],
        f"A-യുടെ ഒരു ദിവസത്തെ ജോലി = 1/{a}. B-യുടേത് = {k}/{a}. ഇരുവരും ചേർന്ന് = ({k + 1})/{a} = 1/{r}. അതായത് {r} ദിവസം.",
        f"A's one day work = 1/{a}. B's one day work = {k}/{a}. Together = {k + 1}/{a} = 1/{r}. So they take {r} days.",
        unit=" days")


def t11(rng):
    r = rng.choice([1, 2, 3, 4, 5, 6])
    k = rng.randint(2, 40)
    a = (r + 1) * k
    b = r * (r + 1) * k
    ans = r * k
    return ni(
        f"A എന്ന പൈപ്പിന് ഒരു ടാങ്ക് {a} മണിക്കൂറിൽ നിറയ്ക്കാം. B എന്ന പൈപ്പിന് അതേ ടാങ്ക് {b} മണിക്കൂറിൽ നിറയ്ക്കാം. രണ്ടും ഒരുമിച്ച് തുറന്നാൽ എത്ര മണിക്കൂറിൽ ടാങ്ക് നിറയും?",
        f"Pipe A can fill a tank in {a} hours and pipe B can fill the same tank in {b} hours. If both pipes are opened together, how many hours will it take to fill the tank?",
        ans, [ans + k, ans + 2 * k, ans - k],
        f"ഒരു മണിക്കൂറിൽ നിറയുന്ന ഭാഗം = 1/{a} + 1/{b} = 1/{a} + 1/{r * a} = {r + 1}/{r * a} = 1/{ans}. അതായത് {ans} മണിക്കൂർ.",
        f"Part filled in 1 hour = 1/{a} + 1/{b} = 1/{a} + 1/{r * a} = {r + 1}/{r * a} = 1/{ans}. So {ans} hours.",
        unit=" hours")


def t12(rng):
    t = rng.randint(1, 10)
    m = rng.randint(2, 30)
    a = t * m
    total = t * (m + 1)
    ans = m * total
    return ni(
        f"ഒരു ടാപ്പിന് ഒരു ടാങ്ക് {a} മണിക്കൂറിൽ നിറയ്ക്കാം. ടാങ്കിൽ ഒരു ചോർച്ച ഉള്ളതിനാൽ നിറയ്ക്കാൻ {total} മണിക്കൂർ എടുക്കുന്നു. ചോർച്ചയ്ക്ക് മാത്രം നിറഞ്ഞ ടാങ്ക് കാലിയാക്കാൻ എത്ര മണിക്കൂർ വേണം?",
        f"A tap can fill a tank in {a} hours. Because of a leak, it takes {total} hours to fill the tank. How long will the leak alone take to empty the full tank?",
        ans, [a + total, ans + t, ans - t],
        f"ചോർച്ചയുടെ നിരക്ക് = 1/{a} − 1/{total} = {total - a}/({a} × {total}) = {t}/{a * total}. അതായത് കാലിയാകാൻ {ans} മണിക്കൂർ.",
        f"Leak rate = 1/{a} − 1/{total} = {total - a}/({a} × {total}) = {t}/{a * total}. So the leak empties it in {ans} hours.",
        unit=" hours")


def t13(rng):
    a, b = rng.choice([(1, 1), (1, 2), (2, 1), (1, 3), (3, 1), (2, 3), (3, 2), (1, 4), (4, 1)])
    r1 = rng.randint(10, 80)
    r2 = rng.randint(10, 80)
    if r1 == r2:
        return None
    p, q = (a + b) * r1, (a + b) * r2
    ans = a * r1 + b * r2
    return ni(
        f"ഒരു കച്ചവടക്കാരൻ കിലോയ്ക്ക് ₹{p} വിലയുള്ള {a} കിലോ അരിയും കിലോയ്ക്ക് ₹{q} വിലയുള്ള {b} കിലോ അരിയും കലർത്തുന്നു. മിശ്രിതത്തിന്റെ ഒരു കിലോയുടെ വില എത്ര രൂപ?",
        f"A shopkeeper mixes {a} kg of rice costing ₹{p} per kg with {b} kg of rice costing ₹{q} per kg. What is the cost of the mixture per kg (in ₹)?",
        ans, [ans + 2, ans - 2, ans + 4],
        f"ആകെ വില = {a} × {p} + {b} × {q} = {a * p + b * q} രൂപ. ആകെ അളവ് = {a + b} കിലോ. ഒരു കിലോയ്ക്ക് = {a * p + b * q}/{a + b} = {ans} രൂപ.",
        f"Total cost = {a} × {p} + {b} × {q} = {a * p + b * q}. Total quantity = {a + b} kg. Cost per kg = {a * p + b * q}/{a + b} = {ans}.")


def t14(rng):
    a = rng.randint(2, 39)
    b = rng.randint(a + 2, 41)
    c = rng.randint(a + 1, b - 1)
    p, q, m = a * 10, b * 10, c * 10
    g = gcd(b - c, c - a)
    r1, r2 = (b - c) // g, (c - a) // g
    correct = f"{r1}:{r2}"
    cands = [f"{r2}:{r1}", f"{r1 + 1}:{r2}", f"{r1}:{r2 + 1}", f"{r1 + 2}:{r2}",
             f"{r1}:{r2 + 2}", f"{r2 + 1}:{r1}", f"{r1 + 3}:{r2}"]
    wrongs = []
    for x in cands:
        if x != correct and x not in wrongs:
            wrongs.append(x)
        if len(wrongs) == 3:
            break
    return si(
        f"കിലോയ്ക്ക് ₹{p} വിലയുള്ള അരിയും കിലോയ്ക്ക് ₹{q} വിലയുള്ള അരിയും ഏത് അനുപാതത്തിൽ കലർത്തിയാൽ മിശ്രിതത്തിന്റെ വില കിലോയ്ക്ക് ₹{m} ആകും?",
        f"In what ratio must rice costing ₹{p} per kg be mixed with rice costing ₹{q} per kg so that the mixture costs ₹{m} per kg?",
        correct, wrongs,
        f"അനുപാതം = ({q} − {m}) : ({m} − {p}) = {q - m} : {m - p} = {correct}.",
        f"Ratio = ({q} − {m}) : ({m} − {p}) = {q - m} : {m - p} = {correct}.")


def t15(rng):
    k = rng.randint(1, 40)
    d = 14 * k
    ans = 154 * k * k
    return ni(
        f"ഒരു വൃത്താകൃതിയിലുള്ള കളത്തിന്റെ വ്യാസം {d} സെന്റീമീറ്ററാണ്. അതിന്റെ വിസ്തീർണം എത്ര? (π = 22/7 എടുക്കുക)",
        f"The diameter of a circular field is {d} cm. What is its area? (Use π = 22/7)",
        ans, [308 * k * k, 616 * k * k, 77 * k * k],
        f"ആരം = {d}/2 = {7 * k} സെന്റീമീറ്റർ. വിസ്തീർണം = πr² = 22/7 × {7 * k} × {7 * k} = {ans} സെന്റീമീറ്റർ².",
        f"Radius = {d}/2 = {7 * k} cm. Area = πr² = 22/7 × {7 * k} × {7 * k} = {ans} cm².",
        unit=" cm²")


def t16(rng):
    a = rng.randint(2, 40)
    A = 6 * a * a
    ans = a ** 3
    return ni(
        f"ഒരു സമഘനത്തിന്റെ ആകെ ഉപരിതല വിസ്തീർണം {A} സെന്റീമീറ്റർ² ആണ്. അതിന്റെ ഘനഫലം എത്ര?",
        f"The total surface area of a cube is {A} cm². What is its volume?",
        ans, [2 * ans, ans + a * a, ans - a * a],
        f"ആകെ ഉപരിതല വിസ്തീർണം = 6a² ആയതിനാൽ a² = {A}/6 = {a * a}, അതായത് a = {a} സെന്റീമീറ്റർ. ഘനഫലം = a³ = {ans} സെന്റീമീറ്റർ³.",
        f"Total surface area = 6a², so a² = {A}/6 = {a * a} and a = {a} cm. Volume = a³ = {ans} cm³.",
        unit=" cm³")


def t17(rng):
    k = rng.randint(1, 10)
    r = 7 * k
    h = rng.randint(2, 30)
    ans = 154 * k * k * h
    return ni(
        f"ഒരു വൃത്തസ്തംഭത്തിന്റെ ആരം {r} സെന്റീമീറ്ററും ഉയരം {h} സെന്റീമീറ്ററുമാണ്. അതിന്റെ വ്യാപ്തം എത്ര? (π = 22/7 എടുക്കുക)",
        f"The radius of a cylinder is {r} cm and its height is {h} cm. Find its volume. (Use π = 22/7)",
        ans, [2 * ans, ans // 2, ans + 154],
        f"വ്യാപ്തം = πr²h = 22/7 × {r} × {r} × {h} = {ans} സെന്റീമീറ്റർ³.",
        f"Volume = πr²h = 22/7 × {r} × {r} × {h} = {ans} cm³.",
        unit=" cm³")


def t18(rng):
    b = rng.choice([3, 4, 5, 6, 7, 8, 9])
    a = rng.randint(1, b - 1)
    total = b * rng.randint(3, 40)
    g = a * total // b
    return ni(
        f"ഒരു ക്ലാസിലെ വിദ്യാർഥികളിൽ {a}/{b} ഭാഗം പെൺകുട്ടികളാണ്. ക്ലാസിൽ {g} പെൺകുട്ടികളുണ്ടെങ്കിൽ ആകെ എത്ര വിദ്യാർഥികൾ ഉണ്ട്?",
        f"{a}/{b} of the students in a class are girls. If there are {g} girls in the class, what is the total number of students?",
        total, [total + b, total - b, total + 2 * b],
        f"ആകെ കുട്ടികളുടെ {a}/{b} = {g}. അതായത് ആകെ = {g} × {b}/{a} = {total}.",
        f"{a}/{b} of the total = {g}. So total = {g} × {b}/{a} = {total}.")


def t19(rng):
    b = rng.choice([4, 5, 6, 8, 10])
    a = rng.randint(1, b - 2)
    d = rng.choice([2, 3, 4])
    c = rng.randint(1, d - 1)
    k = rng.randint(1, 15)
    M = b * d * k
    R = k * (b - a) * (d - c)
    return ni(
        f"ഒരാൾ തന്റെ പണത്തിന്റെ {a}/{b} ഭാഗം ഭക്ഷണത്തിന് ചെലവഴിച്ചു. ബാക്കിയുള്ള പണത്തിന്റെ {c}/{d} ഭാഗം വാടകയ്ക്ക് നൽകി. ഇപ്പോൾ ₹{R} രൂപ ബാക്കിയുണ്ടെങ്കിൽ ആദ്യം അദ്ദേഹത്തിന് എത്ര രൂപ ഉണ്ടായിരുന്നു?",
        f"A man spent {a}/{b} of his money on food and {c}/{d} of the remaining money on rent. If he is left with ₹{R}, how much money did he have at first (in ₹)?",
        M, [M + R, M - R, M + 100],
        f"ആദ്യം ചെലവഴിച്ചതിന് ശേഷം {b - a}/{b} ഭാഗം ബാക്കി. അതിൽ {d - c}/{d} ഭാഗം ബാക്കിയായി. അതായത് ആകെയുള്ളതിന്റെ {b - a}/{b} × {d - c}/{d} = {R}/{M} ഭാഗം = ₹{R}. ആകെ = ₹{M}.",
        f"After food, {b - a}/{b} is left. After rent, {d - c}/{d} of that is left. So the fraction left is {b - a}/{b} × {d - c}/{d} = {R}/{M}, which equals ₹{R}. Total = ₹{M}.")


def t20(rng):
    S = rng.randint(1, 60) * 10000
    a = rng.choice([5, 10, 15, 20, 25, 30, 40])
    final = S * (10000 - a * a) // 10000
    return ni(
        f"ഒരാളുടെ മാസശമ്പളം ₹{S} രൂപയാണ്. അത് ആദ്യം {a}% വർധിപ്പിക്കുകയും പിന്നീട് {a}% കുറയ്ക്കുകയും ചെയ്യുന്നു. അദ്ദേഹത്തിന്റെ അന്തിമ ശമ്പളം എത്ര രൂപ?",
        f"The monthly salary of a person is ₹{S}. It is first increased by {a}% and then decreased by {a}%. What is his final salary (in ₹)?",
        final, [S, S * a // 100, final + S * a // 100],
        f"അന്തിമ ശമ്പളം = {S} × (100 + {a})/100 × (100 − {a})/100 = {S} × (10000 − {a * a})/10000 = {final} രൂപ.",
        f"Final salary = {S} × (100 + {a})/100 × (100 − {a})/100 = {S} × (10000 − {a * a})/10000 = {final}.")


def t21(rng):
    r = rng.choice([10, 20, 50])
    k = rng.randint(1, 200)
    X = k * (100 - r) ** 2
    M = k * 10000
    return ni(
        f"ഒരു ഗ്രാമത്തിലെ ജനസംഖ്യ എല്ലാ വർഷവും {r}% കുറയുന്നു. രണ്ട് വർഷം കഴിഞ്ഞപ്പോൾ ജനസംഖ്യ {X} ആയി. രണ്ട് വർഷം മുൻപ് ജനസംഖ്യ എത്രയായിരുന്നു?",
        f"The population of a village decreases by {r}% every year. After 2 years the population is {X}. What was the population 2 years ago?",
        M, [X * 2, X * 100 // (100 - r), X + X * r // 100],
        f"ആദ്യ ജനസംഖ്യ M ആയാൽ M × (100 − {r})/100 × (100 − {r})/100 = {X}. അതായത് M × {(100 - r) ** 2}/10000 = {X}, M = {M}.",
        f"Let the original population be M. Then M × (100 − {r})/100 × (100 − {r})/100 = {X}, so M × {(100 - r) ** 2}/10000 = {X} and M = {M}.")


def t22(rng):
    a, b, c = rng.choice([(1, 2, 3), (2, 3, 4), (1, 3, 5), (2, 3, 5), (3, 4, 5),
                          (1, 2, 5), (2, 4, 5), (1, 4, 5), (3, 5, 7), (2, 5, 7)])
    k = rng.randint(2, 40) * 5
    A = (a + b + c) * k
    ans = c * k
    return ni(
        f"₹{A} രൂപ മൂന്ന് സുഹൃത്തുക്കൾക്കിടയിൽ {a}:{b}:{c} എന്ന അനുപാതത്തിൽ വിഭജിക്കുന്നു. ഏറ്റവും വലിയ ഓഹരി എത്ര രൂപ?",
        f"An amount of ₹{A} is divided among three friends in the ratio {a}:{b}:{c}. What is the largest share (in ₹)?",
        ans, [A, ans + k, ans - k],
        f"ആകെ ഭാഗങ്ങൾ = {a} + {b} + {c} = {a + b + c}. ഒരു ഭാഗം = {A}/{a + b + c} = {k}. വലിയ ഓഹരി = {c} × {k} = {ans} രൂപ.",
        f"Total parts = {a} + {b} + {c} = {a + b + c}. One part = {A}/{a + b + c} = {k}. Largest share = {c} × {k} = {ans}.")


def t23(rng):
    L = rng.randint(15, 300)
    S2 = rng.randint(2, L - 1)
    s, d = L + S2, L - S2
    return ni(
        f"രണ്ട് സംഖ്യകളുടെ തുക {s} ഉം അവയുടെ വ്യത്യാസം {d} ഉം ആണ്. അവയിൽ വലിയ സംഖ്യ ഏത്?",
        f"The sum of two numbers is {s} and their difference is {d}. What is the larger number?",
        L, [S2, s // 2, L + 1],
        f"വലിയ സംഖ്യ = (തുക + വ്യത്യാസം)/2 = ({s} + {d})/2 = {L}.",
        f"Larger number = (sum + difference)/2 = ({s} + {d})/2 = {L}.")


def t24(rng):
    r = rng.randint(10, 400)
    s = 6 * r
    ans = 2 * r + 2
    return ni(
        f"തുടർച്ചയായ മൂന്ന് ഇരട്ട സംഖ്യകളുടെ തുക {s} ആണ്. അവയിൽ ഏറ്റവും വലിയ സംഖ്യ ഏത്?",
        f"The sum of three consecutive even numbers is {s}. What is the largest of these numbers?",
        ans, [2 * r, 2 * r - 2, 2 * r + 4],
        f"സംഖ്യകൾ {2 * r - 2}, {2 * r}, {2 * r + 2} എന്നിവയാണ്. അവയുടെ തുക {s}. ഏറ്റവും വലിയത് {ans}.",
        f"The numbers are {2 * r - 2}, {2 * r} and {2 * r + 2}, whose sum is {s}. The largest is {ans}.")


def t25(rng):
    a = rng.randint(1, 50)
    d = rng.randint(2, 20)
    n = rng.randint(10, 60)
    ans = a + (n - 1) * d
    return ni(
        f"{a}, {a + d}, {a + 2 * d}, ... എന്ന സമാന്തര ശ്രേണിയുടെ {n}-ാമത്തെ പദം ഏത്?",
        f"What is the {n}th term of the arithmetic progression {a}, {a + d}, {a + 2 * d}, ...?",
        ans, [a + n * d, a + (n - 1) * (d + 1), ans - d],
        f"n-ാമത്തെ പദം = a + (n − 1)d = {a} + ({n} − 1) × {d} = {ans}.",
        f"nth term = a + (n − 1)d = {a} + ({n} − 1) × {d} = {ans}.")


def t26(rng):
    a = rng.randint(1, 50)
    d = rng.randint(2, 20)
    n = 2 * rng.randint(3, 25)
    ans = n * (2 * a + (n - 1) * d) // 2
    return ni(
        f"{a}, {a + d}, {a + 2 * d}, ... എന്ന സമാന്തര ശ്രേണിയുടെ ആദ്യ {n} പദങ്ങളുടെ തുക എത്ര?",
        f"Find the sum of the first {n} terms of the arithmetic progression {a}, {a + d}, {a + 2 * d}, ...",
        ans, [n * (a + (n - 1) * d), ans + n * d, ans - n * d],
        f"തുക = n/2 × [2a + (n − 1)d] = {n}/2 × [{2 * a} + {n - 1} × {d}] = {ans}.",
        f"Sum = n/2 × [2a + (n − 1)d] = {n}/2 × [{2 * a} + {n - 1} × {d}] = {ans}.")


def t27(rng):
    n = rng.randint(101, 999)
    d = rng.choice([3, 4, 6, 7, 8, 9, 11])
    if n % d == 0:
        n += rng.randint(1, d - 1)
    ans = d - n % d
    return ni(
        f"{n}-ലേക്ക് ഏത് ഏറ്റവും ചെറിയ സംഖ്യ കൂട്ടിയാൽ തുക {d}-കൊണ്ട് നിശ്ശേഷം ഹരിക്കപ്പെടും?",
        f"What is the least number that must be added to {n} so that the sum is divisible by {d}?",
        ans, [n % d, d - ans, ans + 1],
        f"{n}-നെ {d}-കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം {n % d} ആണ്. അതിനാൽ {d} − {n % d} = {ans} കൂട്ടണം.",
        f"Dividing {n} by {d} leaves remainder {n % d}. So we must add {d} − {n % d} = {ans}.")


def t28(rng):
    x, y = rng.choice([(2, 3), (3, 4), (2, 5), (3, 5), (4, 5), (5, 6),
                       (2, 7), (3, 7), (4, 7), (5, 7), (3, 8), (5, 8)])
    h = rng.randint(2, 40)
    a, b, lcm = h * x, h * y, h * x * y
    return ni(
        f"രണ്ട് സംഖ്യകളുടെ ഉസാഘ {h}-ഉം ലസാഗു {lcm}-ഉം ആണ്. അവയിൽ ഒന്ന് {a} ആണെങ്കിൽ മറ്റേ സംഖ്യ ഏത്?",
        f"The HCF of two numbers is {h} and their LCM is {lcm}. If one number is {a}, what is the other number?",
        b, [lcm // a, a, b + h],
        f"രണ്ട് സംഖ്യകളുടെ ഗുണനഫലം = ഉസാഘ × ലസാഗു = {h} × {lcm} = {h * lcm}. മറ്റേ സംഖ്യ = {h * lcm}/{a} = {b}.",
        f"Product of the numbers = HCF × LCM = {h} × {lcm} = {h * lcm}. The other number = {h * lcm}/{a} = {b}.")


def t29(rng):
    k = rng.randint(1, 30)
    m = rng.randint(1, 999)
    ans = 1000 * k + m
    return ni(
        f"ഒരു ദൂരം {k} കിലോമീറ്ററും {m} മീറ്ററുമാണ്. അത് എത്ര മീറ്റർ?",
        f"A distance is {k} kilometres and {m} metres. How many metres is that?",
        ans, [100 * k + m, ans + 100, ans + 10],
        f"1 കിലോമീറ്റർ = 1000 മീറ്റർ. അതിനാൽ {k} കിലോമീറ്റർ = {1000 * k} മീറ്റർ. ആകെ = {1000 * k} + {m} = {ans} മീറ്റർ.",
        f"1 kilometre = 1000 metres. So {k} kilometres = {1000 * k} metres. Total = {1000 * k} + {m} = {ans} metres.",
        unit=" m")


def t30(rng):
    p = rng.choice([10, 15, 20, 25, 30, 35, 40, 45, 60, 75])
    T = 20 * rng.randint(10, 60)
    marks = p * T // 100
    return ni(
        f"ഒരു വിദ്യാർഥി പരീക്ഷയിൽ {p}% മാർക്ക് നേടി {marks} മാർക്ക് കിട്ടി. പരീക്ഷയുടെ പരമാവധി മാർക്ക് എത്ര?",
        f"A student scored {p}% marks in an exam and got {marks} marks. What were the maximum marks?",
        T, [T + 100, T - 100, marks * 2],
        f"{p}% = {marks}. അതായത് പരമാവധി മാർക്കിന്റെ {p}/100 = {marks}. പരമാവധി മാർക്ക് = {marks} × 100/{p} = {T}.",
        f"{p}% = {marks}. So {p}/100 of the maximum marks = {marks}. Maximum marks = {marks} × 100/{p} = {T}.")


# key -> (function, set cap)
MATHS = {
    "t01": (t01, 30), "t02": (t02, 30), "t03": (t03, 30), "t04": (t04, 30),
    "t05": (t05, 30), "t06": (t06, 30), "t07": (t07, 30), "t08": (t08, 30),
    "t09": (t09, 30), "t10": (t10, 30), "t11": (t11, 30), "t12": (t12, 30),
    "t13": (t13, 30), "t14": (t14, 30), "t15": (t15, 4), "t16": (t16, 4),
    "t17": (t17, 25), "t18": (t18, 30), "t19": (t19, 30), "t20": (t20, 30),
    "t21": (t21, 30), "t22": (t22, 30), "t23": (t23, 30), "t24": (t24, 30),
    "t25": (t25, 30), "t26": (t26, 30), "t27": (t27, 30), "t28": (t28, 30),
    "t29": (t29, 30), "t30": (t30, 30),
}
