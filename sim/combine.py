"""Combines three hot-or-not simulations (Claude, upload, GLM) into one ranking.

Each source is ranked by win rate (Siegquote) per category; with uniform random pairs that is
the robust strength measure (GLM's Elo is order-dependent, see COMBINED notes).
Combined score = mean percentile rank over the three sources (Borda), equal weights.
"""
import csv, json, os
from statistics import mean
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CATS = {"LH": "Lifehelp", "MG": "Minigame", "AR": "Art"}
SEGS = ["9-15", "16-29", "30-49", "50-65"]

def load_claude():
    R = json.load(open(os.path.join(HERE, "results.json"))); seeds = list(R); out = {}
    for cat in CATS.values():
        for k in R[seeds[0]][cat]["elo"]:
            g = sum(R[s][cat]["games"][k] for s in seeds)
            age = {}
            for sg in SEGS:
                w = sum(R[s][cat]["seg"][sg].get(k, [0, 0])[0] for s in seeds)
                n = sum(R[s][cat]["seg"][sg].get(k, [0, 0])[1] for s in seeds)
                age[sg] = w / n if n else 0
            out[k] = dict(wq=sum(R[s][cat]["wins"].get(k, 0) for s in seeds) / g, age=age)
    return out

def load_csv(path, pct, cols):
    out = {}
    for r in csv.DictReader(open(path, encoding="utf-8")):
        f = (lambda x: float(x) / 100) if pct else float
        out[r["ID"]] = dict(wq=f(r[cols[0]]), age={sg: f(r[c]) for sg, c in zip(SEGS, cols[1:])})
    return out

SOURCES = {
    "Claude": load_claude(),
    "Upload": load_csv(os.path.join(HERE, "external", "upload-ranking.csv"), True,
                       ["Siegquote", "Siegquote 9–15", "Siegquote 16–29", "Siegquote 30–49", "Siegquote 50–65"]),
    "GLM": load_csv(os.path.join(HERE, "glm", "ranking.csv"), False,
                    ["Siegquote", "WQ_9_15", "WQ_16_29", "WQ_30_49", "WQ_50_65"]),
}

def combined():
    res = {}
    for p, cat in CATS.items():
        ids = sorted(k for k in SOURCES["Claude"] if k.startswith(p))
        ranks = {}
        for s, d in SOURCES.items():
            order = sorted(ids, key=lambda k: -d[k]["wq"])
            ranks[s] = {k: order.index(k) + 1 for k in ids}
        n = len(ids)
        score = {k: mean(1 - (ranks[s][k] - 1) / (n - 1) for s in SOURCES) for k in ids}
        order = sorted(ids, key=lambda k: (-score[k], ranks["Claude"][k]))
        age = {k: {sg: mean(SOURCES[s][k]["age"][sg] for s in SOURCES) for sg in SEGS} for k in ids}
        res[cat] = dict(order=order, score=score, ranks=ranks, age=age, n=n)
    return res

def spearman(r1, r2):
    n = len(r1)
    return 1 - 6 * sum((r1[k] - r2[k]) ** 2 for k in r1) / (n * (n * n - 1))

if __name__ == "__main__":
    C = combined()
    for cat, c in C.items():
        print("==", cat, {f"{a}-{b}": round(spearman(c['ranks'][a], c['ranks'][b]), 2) for a, b in [("Claude", "Upload"), ("Claude", "GLM"), ("Upload", "GLM")]})
        for r, k in enumerate(c["order"][:16], 1):
            print(r, k, round(c["score"][k], 3), {s: c["ranks"][s][k] for s in SOURCES})
