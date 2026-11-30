"""Hot-or-not simulation: 50 synthetic personas compare random pairs of app ideas.

For each persona and category: 1200 random pairwise comparisons. Each comparison scores
both ideas on five dimensions (fun, useful, will return, will use, first impression) from
the idea's base values, the persona's interests, device and situation, plus noise.
The overall pick ("which one is hotter?") is a weighted sum per category and feeds an Elo rating.

This is a synthetic model of the authors' assumptions, not user research.
Usage: python3 sim/simulate.py [seed ...]
"""
import json, random, sys, os, math
from collections import defaultdict
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from personas import P

DIMS = ["fun", "useful", "return", "use", "first"]
DIM_DE = {"fun": "Spass", "useful": "Nützlich", "return": "Kommt wieder", "use": "Würde nutzen", "first": "Erster Eindruck"}
WEIGHTS = {  # how much each dimension counts for the overall "hotter" pick
    "Lifehelp": {"fun": .15, "useful": .30, "return": .20, "use": .25, "first": .10},
    "Minigame": {"fun": .35, "useful": .05, "return": .25, "use": .15, "first": .20},
    "Art":      {"fun": .25, "useful": .05, "return": .15, "use": .15, "first": .40},
}
RUNS, K, NOISE = 1200, 16, 0.6

def persona_profile(p):
    name, age, sex, place, job, house, device, interests, gaming, tech = p
    w = defaultdict(float)
    for k, t in enumerate(interests.split(",")):
        w[t] = max(w[t], 1.0 if k < 3 else 0.7)
    w["xmas"] = max(w["xmas"], 0.3)          # it's an advent calendar
    w["ch"] = max(w["ch"], 0.2)
    if age <= 12: w["kid"] = 1.0
    elif age <= 15: w["kid"] = max(w["kid"], 0.4)
    if "kidparent" in w or "Kind" in house or "Kinder" in house or "Enkel" in house:
        w["fam"] = max(w["fam"], 0.8)
    if gaming >= 2:
        for t in ("casual", "gamer", "puzzle"): w[t] = max(w[t], 0.4 + 0.2 * gaming)
    if age >= 45: w["puzzle"] = max(w["puzzle"], 0.5)
    if age <= 30: w["party"] = max(w["party"], 0.5)
    return dict(name=name, age=age, w=w, ios="iP" in device, gaming=gaming, tech=tech,
                desktop=tech >= 2 or any(s in job for s in ("KV", "Entwickler", "Projektleiter", "Analyst", "Jurist", "Bank", "Buchhalt", "Gemeinde", "Grafik", "Designer")),
                privacy=0.6 if age >= 45 else (0.2 if age < 25 else 0.35))

def relevance(pr, idea):
    ws = [pr["w"].get(t, 0.0) for t in idea["tags"]]
    return min(1.0, 0.7 * max(ws) + 0.3 * sum(ws) / len(ws))

def base_scores(pr, idea):
    """Expected score per dimension (before noise)."""
    rel = relevance(pr, idea)
    F, U, W, R = idea["F"], idea["U"], idea["W"], idea["R"]
    tech = idea["tech"]
    game_adj = (pr["gaming"] - 1.5) * 0.3 if idea["cat"] == "Minigame" else 0.0
    friction = 0.0
    if "motion" in tech and pr["ios"]: friction += 0.4             # iOS motion permission
    if idea["id"] == "MG-77" and pr["ios"]: friction += 1.5          # no vibration on iPhone
    if idea["id"] == "MG-23" and not pr["desktop"]: friction += 1.2  # keyboard/gamepad only
    if "gps" in tech: friction += 0.2
    priv = pr["privacy"] if ("cam" in tech or "mic" in tech) else 0.0
    childish = 0.3 if ("kid" in idea["tags"] and 13 <= pr["age"] <= 25 and pr["w"].get("kidparent", 0) == 0) else 0.0
    novelty = (0.3 + 0.2 * pr["tech"]) if idea["exists"] else 0.0
    return {
        "fun":    F * (0.55 + 0.45 * rel) + game_adj - childish,
        "useful": U * (0.35 + 0.65 * rel),
        "return": R * (0.45 + 0.55 * rel) + 0.7 * game_adj - friction - childish,
        "use":    (0.5 * U + 0.5 * F) * (0.3 + 0.7 * rel) - friction - 0.8 * priv - childish,
        "first":  W * (0.7 + 0.3 * rel) - novelty - 0.3 * priv,
    }

def run(seed, ideas, personas):
    rng = random.Random(seed)
    res = {}
    for cat in WEIGHTS:
        pool = [i for i in ideas if i["cat"] == cat]
        exp = {(pi, i["id"]): base_scores(pr, i) for pi, pr in enumerate(personas) for i in pool}
        elo = {i["id"]: 1500.0 for i in pool}
        games = defaultdict(int); wins = defaultdict(int)
        dwins = defaultdict(lambda: defaultdict(int))
        seg = defaultdict(lambda: defaultdict(lambda: [0, 0]))  # segment -> id -> [wins, games]
        for _ in range(RUNS):
            for pi, pr in enumerate(personas):
                a, b = rng.sample(pool, 2)
                sa = {d: v + rng.gauss(0, NOISE) for d, v in exp[(pi, a["id"])].items()}
                sb = {d: v + rng.gauss(0, NOISE) for d, v in exp[(pi, b["id"])].items()}
                for d in DIMS:
                    dwins[d][a["id"] if sa[d] >= sb[d] else b["id"]] += 1
                oa = sum(WEIGHTS[cat][d] * sa[d] for d in DIMS)
                ob = sum(WEIGHTS[cat][d] * sb[d] for d in DIMS)
                win, lose = (a["id"], b["id"]) if oa >= ob else (b["id"], a["id"])
                ea = 1 / (1 + 10 ** ((elo[lose] - elo[win]) / 400))
                elo[win] += K * (1 - ea); elo[lose] -= K * (1 - ea)
                games[a["id"]] += 1; games[b["id"]] += 1; wins[win] += 1
                s = segment(pr["age"])
                for x in (a["id"], b["id"]):
                    seg[s][x][1] += 1
                seg[s][win][0] += 1
        res[cat] = dict(elo=elo, games=dict(games), wins=dict(wins), dwins={d: dict(v) for d, v in dwins.items()},
                        seg={s: {i: v for i, v in d.items()} for s, d in seg.items()})
    return res

def segment(age):
    return "9-15" if age <= 15 else "16-29" if age <= 29 else "30-49" if age <= 49 else "50-65"

if __name__ == "__main__":
    seeds = [int(s) for s in sys.argv[1:]] or [2412]
    ideas = json.load(open(os.path.join(HERE, "ideas.json")))
    personas = [persona_profile(p) for p in P]
    out = {str(s): run(s, ideas, personas) for s in seeds}
    json.dump(out, open(os.path.join(HERE, "results.json"), "w"))
    print("done", seeds)
