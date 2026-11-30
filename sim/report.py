"""Builds RANKING.md and PERSONAS.md from sim/results.json."""
import json, os, sys
from collections import defaultdict
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from personas import P
from simulate import DIMS, DIM_DE, WEIGHTS, RUNS
R = json.load(open(os.path.join(HERE, "results.json")))
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
seeds = list(R)
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
FILE = {"Lifehelp": "LIFEHELP.md", "Minigame": "MINIGAME.md", "Art": "ART.md"}

def agg(cat):
    ids = [k for k in R[seeds[0]][cat]["elo"]]
    elo = {k: sum(R[s][cat]["elo"][k] for s in seeds) / len(seeds) for k in ids}
    ranks = defaultdict(list)
    for s in seeds:
        e = R[s][cat]["elo"]
        for r, k in enumerate(sorted(e, key=lambda x: -e[x]), 1): ranks[k].append(r)
    games = {k: sum(R[s][cat]["games"][k] for s in seeds) for k in ids}
    win = {k: sum(R[s][cat]["wins"].get(k, 0) for s in seeds) / games[k] for k in ids}
    dim = {k: {d: sum(R[s][cat]["dwins"][d].get(k, 0) for s in seeds) / games[k] for d in DIMS} for k in ids}
    seg = defaultdict(dict)
    for sg in R[seeds[0]][cat]["seg"]:
        for k in ids:
            w = sum(R[s][cat]["seg"][sg].get(k, [0, 0])[0] for s in seeds)
            g = sum(R[s][cat]["seg"][sg].get(k, [0, 0])[1] for s in seeds)
            seg[sg][k] = w / g if g else 0
    order = sorted(ids, key=lambda k: -elo[k])
    return order, elo, ranks, win, dim, seg, games

pct = lambda x: f"{round(100 * x)}%"
n_p = len(P)
L = ["# Ranking: Hot-or-not mit 50 Personas", "",
     "**Achtung: Das ist eine Simulation, keine Nutzerbefragung.** Die 50 Personas und die Grundwerte jeder Idee sind Annahmen von Claude. Das Ranking zeigt, was aus diesen Annahmen folgt, und hilft beim Sortieren. Bevor ihr euch festlegt, lohnt sich ein kurzer Test mit echten Leuten (Familie, Team).", "",
     "## Methode", "",
     f"- **Personas**: {n_p} synthetische Personen aus der Schweiz, 9 bis 65 Jahre, aus 21 Kantonen, 27 mit iPhone und 23 mit Android. Details in [`PERSONAS.md`](PERSONAS.md).",
     f"- **Vergleiche**: Pro Persona und Kategorie {RUNS} zufällige Paare («Welche ist hotter?»), also {n_p * RUNS:,} Vergleiche pro Kategorie und Durchlauf. Das Ganze lief {len(seeds)}× mit verschiedenen Zufalls-Seeds, insgesamt {len(seeds) * 3 * n_p * RUNS:,} Vergleiche.".replace(",", "'"),
     "- **Bewertung pro Vergleich**: Jede Persona bewertet beide Ideen in fünf Dimensionen: Spass, Nützlich, Kommt wieder, Würde nutzen und Erster Eindruck. Grundlage sind die Grundwerte der Idee (1–5), wie gut die Idee zu den Interessen und zur Lebenssituation passt, Hürden (iPhone-Sensorfreigabe, keine Vibration, Kamera/Mikro bei Älteren, Desktop-only), ein Abzug beim ersten Eindruck, wenn es die App schon gibt, und Zufallsrauschen.",
     "- **Hotter-Entscheid**: gewichtete Summe der fünf Dimensionen, je nach Kategorie anders gewichtet (siehe unten). Der Gewinner bekommt Elo-Punkte (Start 1500, K = 16).",
     f"- **Rang** = mittleres Elo über {len(seeds)} Durchläufe. «Spannweite» zeigt den besten und schlechtesten Rang über die Durchläufe: je enger, desto stabiler. Die Dimensions-Spalten zeigen, wie oft die Idee in dieser Dimension gewonnen hat.", "",
     "| Gewichtung | " + " | ".join(DIM_DE[d] for d in DIMS) + " |", "|---|" + "---|" * len(DIMS)]
for cat, w in WEIGHTS.items():
    L.append(f"| {ICON[cat]} {cat} | " + " | ".join(pct(w[d]) for d in DIMS) + " |")
L += ["", "Markierungen: **🔁** Duplikat-Gruppe kommt mehrfach in der Top 16 vor (nur eine nehmen) · **©** es gibt praktisch dieselbe App schon.", ""]
summary = {}
for cat in WEIGHTS:
    order, elo, ranks, win, dim, seg, games = agg(cat)
    top = order[:16]
    cnt = defaultdict(int)
    for k in top:
        if I[k]["dup_group"]: cnt[I[k]["dup_group"]] += 1
    L += [f"## {ICON[cat]} {cat}: Top 16", "",
          "| Rang | ID | App | Elo | Siegquote | Spannweite | " + " | ".join(DIM_DE[d] for d in DIMS) + " | Aufwand | Hinweis |",
          "|---:|---|---|---:|---:|---|" + "---:|" * len(DIMS) + "---|---|"]
    for r, k in enumerate(top, 1):
        i = I[k]; flags = []
        if i["dup_group"] and cnt[i["dup_group"]] > 1: flags.append(f"🔁 {i['dup_group']}")
        if i["exists"]: flags.append("©")
        L.append(f"| {r} | {k} | **{i['name']}** | {elo[k]:.0f} | {pct(win[k])} | {min(ranks[k])}–{max(ranks[k])} | "
                 + " | ".join(pct(dim[k][d]) for d in DIMS) + f" | {i['effort_h']:g}h | {' · '.join(flags) or '–'} |")
    # dedup: walk the full order, keep first per dup group and skip existing apps
    seen, dedup = set(), []
    for k in order:
        g = I[k]["dup_group"]
        if g and g in seen: continue
        if g: seen.add(g)
        dedup.append(k)
        if len(dedup) == 16: break
    clean = [k for k in dedup if not I[k]["exists"]][:8]
    L += ["", f"**Ohne Duplikate** (pro Gruppe nur die beste): " + ", ".join(f"{k} {I[k]['name']}" for k in dedup) + ".", "",
          f"**Erste 8 ohne Duplikate und ohne ©**: " + ", ".join(f"{k} {I[k]['name']}" for k in clean) + ".", ""]
    L += ["**Top 3 nach Altersgruppe** (Siegquote innerhalb der Gruppe):", ""]
    for sg in ["9-15", "16-29", "30-49", "50-65"]:
        best = sorted(seg[sg], key=lambda k: -seg[sg][k])[:3]
        L.append(f"- {sg} Jahre: " + ", ".join(f"{I[k]['name']} ({pct(seg[sg][k])})" for k in best))
    L += ["", "<details><summary>Ganzes Ranking</summary>", "", "| Rang | ID | App | Elo | Siegquote | Spannweite |", "|---:|---|---|---:|---:|---|"]
    for r, k in enumerate(order, 1):
        L.append(f"| {r} | {k} | {I[k]['name']} | {elo[k]:.0f} | {pct(win[k])} | {min(ranks[k])}–{max(ranks[k])} |")
    L += ["", "</details>", ""]
    summary[cat] = dict(top=top, dedup=dedup, clean=clean)
L += ["## Reproduzieren", "", "```sh", "python3 sim/simulate.py 2412 1 2 3 4   # 5 Durchläufe", "python3 sim/report.py                  # schreibt RANKING.md und PERSONAS.md", "```", "",
      "Grundwerte und Tags der Ideen stehen in [`sim/ideas.json`](sim/ideas.json), das Bewertungsmodell in [`sim/simulate.py`](sim/simulate.py)."]
open(os.path.join(ROOT, "RANKING.md"), "w").write("\n".join(L) + "\n")

PL = ["# 50 Personas (synthetisch)", "",
      "Erfundene, möglichst durchschnittliche Personen aus der Schweiz, 9 bis 65 Jahre, für die Hot-or-not-Simulation in [`RANKING.md`](RANKING.md). Die Interessen sind dieselben Tags wie bei den Ideen. Gaming und Technik: 0 = gar nicht, 3 = sehr.", "",
      "| # | Name | Alter | Ort | Tätigkeit | Haushalt | Gerät | Interessen | Gaming | Technik |", "|---:|---|---:|---|---|---|---|---|---:|---:|"]
for n, p in enumerate(P, 1):
    name, age, sex, place, job, house, dev, inter, g, t = p
    PL.append(f"| {n} | {name} ({sex}) | {age} | {place} | {job} | {house} | {dev} | {inter.replace(',', ', ')} | {g} | {t} |")
open(os.path.join(ROOT, "PERSONAS.md"), "w").write("\n".join(PL) + "\n")
json.dump(summary, open(os.path.join(HERE, "summary.json"), "w"), indent=1)
print(json.dumps({c: [I[k]["name"] for k in v["top"]] for c, v in summary.items()}, ensure_ascii=False, indent=0))
