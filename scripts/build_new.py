import json, os, random, sys, zlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import PATH, build_set
import maths_templates, reasoning_templates
try:
    import factual_new
except ImportError:
    factual_new = None

random.seed(20261218)
BANK = json.load(open(PATH, encoding="utf-8"))
seen_en = {q["question_en"].strip().lower() for q in BANK}
seen_ml = {q["question_ml"].strip() for q in BANK}


def gen_items(fn, rng, count=12, tries=6000):
    items, local = [], set()
    for _ in range(tries):
        if len(items) >= count:
            break
        it = fn(rng)
        if it is None:
            continue
        qe, qm = it["q_en"].strip(), it["q_ml"].strip()
        if not qe or not qm or qe.lower() in seen_en or qe.lower() in local or qm in seen_ml:
            continue
        local.add(qe.lower())
        items.append(it)
    return items if len(items) == count else None


def run_templates(spec, start_id, subject, subject_ml, subject_en, topic,
                  paper_ml, paper_en, source, first_set, label):
    rng = random.Random(zlib.crc32(label.encode()))
    out, set_no, stats = [], first_set, []
    for key, (fn, cap) in spec.items():
        n = 0
        for _ in range(cap):
            items = gen_items(fn, rng)
            if not items:
                break
            recs = build_set(subject, subject_ml, subject_en, topic, paper_ml, paper_en,
                             source, set_no, items, start_id + len(out))
            out.extend(recs)
            set_no += 1
            n += 1
            for it in items:
                seen_en.add(it["q_en"].strip().lower())
                seen_ml.add(it["q_ml"].strip())
        stats.append((key, n))
    print(label, "sets:", set_no - first_set, "questions:", len(out), stats)
    return out, set_no


new = []
next_id = max(q["id"] for q in BANK) + 1

maths, next_m = run_templates(
    maths_templates.MATHS, next_id, "maths", "ഗണിതം", "Maths", "maths",
    "ഗണിതം — സെറ്റ് {n}", "Maths — Set {n}", "Practice set (Maths)", 143, "maths")
new.extend(maths)
next_id += len(maths)

reason, next_r = run_templates(
    reasoning_templates.REASONING, next_id, "reasoning", "യുക്തിചിന്ത", "Reasoning",
    "reasoning", "യുക്തിചിന്ത — സെറ്റ് {n}", "Reasoning — Set {n}",
    "Practice set (Reasoning)", 14, "reasoning")
new.extend(reason)
next_id += len(reason)

if factual_new:
    for spec in factual_new.SPECS:
        recs = spec["build"](next_id, seen_en, seen_ml)
        new.extend(recs)
        next_id += len(recs)

print("TOTAL new questions:", len(new), "ids", new[0]["id"] if new else "-", "to", new[-1]["id"] if new else "-")
if "--write" in sys.argv:
    allq = BANK + new
    with open(PATH, "w", encoding="utf-8") as f:
        json.dump(allq, f, ensure_ascii=False, indent=1)
    print("written", len(allq))
