from common import build_set
from factual_part1 import PART1
from factual_part2 import PART2
from factual_part3 import PART3
from factual_part4 import PART4

TOPICS = {
    "kerala": dict(subject="kerala-gk", subject_ml="കേരള പഠനം", subject_en="Kerala GK",
                   topic="kerala-gk", paper_ml="കേരള പൊതുവിജ്ഞാനം — സെറ്റ് {n}",
                   paper_en="Kerala GK — Set {n}", source="Practice set (Kerala GK)"),
    "polity": dict(subject="indian-polity", subject_ml="ഇന്ത്യൻ ഭരണഘടന", subject_en="Indian Constitution",
                   topic="indian-polity", paper_ml="ഇന്ത്യൻ ഭരണഘടന — സെറ്റ് {n}",
                   paper_en="Indian Constitution — Set {n}", source="Practice set (Indian Constitution)"),
    "geo": dict(subject="indian-geography", subject_ml="ഇന്ത്യൻ ഭൂമിശാസ്ത്രം", subject_en="Indian Geography",
                topic="indian-geography", paper_ml="ഇന്ത്യൻ ഭൂമിശാസ്ത്രം — സെറ്റ് {n}",
                paper_en="Indian Geography — Set {n}", source="Practice set (Indian Geography)"),
    "science": dict(subject="science", subject_ml="ശാസ്ത്രം", subject_en="Science",
                    topic="science", paper_ml="ശാസ്ത്രം — സെറ്റ് {n}",
                    paper_en="Science — Set {n}", source="Practice set (Science)"),
    "indgk": dict(subject="indian-gk", subject_ml="ഇന്ത്യൻ പൊതുവിജ്ഞാനം", subject_en="Indian GK",
                  topic="indian-gk", paper_ml="ഇന്ത്യൻ പൊതുവിജ്ഞാനം — സെറ്റ് {n}",
                  paper_en="Indian GK — Set {n}", source="Practice set (Indian GK)"),
    "computer": dict(subject="computer-awareness", subject_ml="കമ്പ്യൂട്ടർ പരിജ്ഞാനം", subject_en="Computer Awareness",
                     topic="computer-awareness", paper_ml="കമ്പ്യൂട്ടർ പരിജ്ഞാനം — സെറ്റ് {n}",
                     paper_en="Computer Awareness — Set {n}", source="Practice set (Computer Awareness)"),
}


def _make(tkey, first_set, sets):
    cfg = TOPICS[tkey]

    def build(next_id, seen_en, seen_ml):
        out = []
        for i, items in enumerate(sets):
            assert len(items) == 12, (tkey, first_set + i, len(items))
            for it in items:
                qe, qm = it["q_en"].strip().lower(), it["q_ml"].strip()
                assert qe not in seen_en, it["q_en"]
                assert qm not in seen_ml, it["q_ml"]
                seen_en.add(qe)
                seen_ml.add(qm)
            out.extend(build_set(cfg["subject"], cfg["subject_ml"], cfg["subject_en"], cfg["topic"],
                                 cfg["paper_ml"], cfg["paper_en"], cfg["source"],
                                 first_set + i, items, next_id + len(out)))
        return out

    return {"build": build}


SPECS = []
for _part in (PART1, PART2, PART3, PART4):
    for tkey, first_set, sets in _part:
        SPECS.append(_make(tkey, first_set, sets))
