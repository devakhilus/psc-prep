import json, os, random
from fractions import Fraction
from math import gcd

BASE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(BASE, "..", "site", "data", "questions.json")
LABELS = ["A", "B", "C", "D"]


def fmt(x):
    if isinstance(x, Fraction):
        x = x.numerator / x.denominator
    if isinstance(x, bool):
        return str(x)
    if isinstance(x, float):
        if abs(x - round(x)) < 1e-9:
            return str(int(round(x)))
        return ("%.2f" % x).rstrip("0").rstrip(".")
    return str(x)


def ni(q_ml, q_en, ans, wrongs, exp_ml, exp_en, unit="", difficulty="medium"):
    """Numeric item: same option text in Malayalam and English."""
    correct = fmt(ans) + unit
    seen = {fmt(ans)}
    out = []
    cands = list(wrongs)
    for d in (1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 250, 500, 1000):
        cands.append(ans + d)
        cands.append(ans - d)
    for w in cands:
        if w is None:
            continue
        if isinstance(w, (int, float, Fraction)):
            try:
                if float(w) <= 0:
                    continue
            except Exception:
                continue
        fw = fmt(w)
        if fw in seen:
            continue
        seen.add(fw)
        out.append(fw + unit)
        if len(out) == 3:
            break
    assert len(out) == 3, (q_en, ans, wrongs)
    return {"q_ml": q_ml, "q_en": q_en, "c_ml": correct, "c_en": correct,
            "wrongs": [(o, o) for o in out], "exp_ml": exp_ml, "exp_en": exp_en,
            "difficulty": difficulty}


def si(q_ml, q_en, correct, wrongs, exp_ml, exp_en, difficulty="medium"):
    """Text item: wrongs is a list of strings or (ml, en) pairs."""
    if isinstance(correct, tuple):
        c_ml, c_en = str(correct[0]), str(correct[1])
    else:
        c_ml = c_en = str(correct)
    seen_en, seen_ml = {c_en}, {c_ml}
    out = []
    for w in wrongs:
        if isinstance(w, tuple):
            ml, en = str(w[0]), str(w[1])
        else:
            ml = en = str(w)
        if en in seen_en or ml in seen_ml:
            continue
        seen_en.add(en)
        seen_ml.add(ml)
        out.append((ml, en))
        if len(out) == 3:
            break
    assert len(out) == 3, (q_en, c_en, wrongs)
    return {"q_ml": q_ml, "q_en": q_en, "c_ml": c_ml, "c_en": c_en,
            "wrongs": out, "exp_ml": exp_ml, "exp_en": exp_en, "difficulty": difficulty}


def build_set(subject, subject_ml, subject_en, topic, paper_ml, paper_en, source,
              set_no, items, start_id):
    recs = []
    for j, it in enumerate(items):
        ci = j % 4
        w = it["wrongs"][:3]
        opts = []
        wi = 0
        for k in range(4):
            if k == ci:
                opts.append((it["c_ml"], it["c_en"]))
            else:
                opts.append(w[wi])
                wi += 1
        assert len({o[0] for o in opts}) == 4, (it["q_en"], opts)
        assert len({o[1] for o in opts}) == 4, (it["q_en"], opts)
        rec = {
            "id": start_id + len(recs), "type": "single_choice", "subject": subject,
            "subject_ml": subject_ml, "subject_en": subject_en, "topic": topic,
            "paper_ml": paper_ml.format(n=set_no), "paper_en": paper_en.format(n=set_no),
            "exam": "ldc", "difficulty": it.get("difficulty", "medium"),
            "question_ml": it["q_ml"], "question_en": it["q_en"],
            "explanation_ml": it["exp_ml"], "explanation_en": it["exp_en"],
            "options": [{"label": lab, "ml": o[0], "en": o[1], "correct": lab == LABELS[ci]}
                        for lab, o in zip(LABELS, opts)],
            "correct": [LABELS[ci]], "numeric_answer": None, "numeric_tolerance": "0",
            "source": source, "source_year": "", "source_question_no": j + 1,
        }
        recs.append(rec)
    return recs
