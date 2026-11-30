"""KONSENS.md: ideas by how many of the three simulations rank them in their top 16, 24, 32.

Each idea is placed in the first tier (16, 24, 32) where at least two of three models have it;
"Match" says whether it is 3/3 or 2/3 there. Fixed picks (GESETZT) go first into the pick of 8,
then tiers in order (3/3 before 2/3, then combined score), one idea per duplicate group.
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from combine import combined, SOURCES
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
SIM = json.load(open(os.path.join(HERE, "similarity.json")))
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
GESETZT = ["LH-26", "LH-01", "MG-45", "AR-01"]   # Trocken-Fenster, Leave Now, Alpaka-Treck, Voice Aurora
TIERS = [16, 24, 32]
C = combined()
L = ["# Konsens: Was die Modelle vorne sehen", "",
     "Basis: die drei Simulationen von Claude, ChatGPT und GLM ([`RANKING-KOMBINIERT.md`](RANKING-KOMBINIERT.md)), jeweils nach Siegquote gerankt.", "",
     "- **Stufe**: Eine Idee steht in der ersten Stufe (Top 16, 24, 32), in der sie bei mindestens zwei von drei Modellen so weit vorne liegt.",
     "- **Match**: 3/3 = alle drei Modelle, 2/3 = zwei Modelle. Innerhalb einer Stufe zuerst 3/3, dann 2/3, dann nach kombiniertem Score.",
     "- **📌 Gesetzt**: " + ", ".join(f"{k} {I[k]['name']}" for k in GESETZT) + ". Diese sind fix im Vorschlag.",
     "- **Vorschlag 8**: zuerst die gesetzten, dann die Stufen der Reihe nach; pro Duplikat-Gruppe nur eine Idee; Stopp bei 8.", ""]
for cat, c in C.items():
    def match(k, t): return sum(c["ranks"][s][k] <= t for s in SOURCES)
    placed, tiers = set(), []
    for t in TIERS:
        ids = [k for k in c["order"] if k not in placed and match(k, t) >= 2]
        ids.sort(key=lambda k: (-match(k, t), c["order"].index(k)))
        placed |= set(ids); tiers.append((t, ids))
    pick, groups = [], set()
    def take(k):
        g = I[k]["dup_group"]
        if len(pick) < 8 and k not in pick and not (g and g in groups):
            pick.append(k)
            if g: groups.add(g)
    for k in GESETZT:
        if k in c["order"]: take(k)
    for _, ids in tiers:
        for k in ids: take(k)
    total = sum(len(x[1]) for x in tiers)
    L += [f"## {ICON[cat]} {cat}", "", f"**Vorschlag 8**: " + ", ".join(f"{'📌 ' if k in GESETZT else ''}{I[k]['name']}" for k in pick) + ".", ""]
    for t, ids in tiers:
        n3 = sum(match(k, t) == 3 for k in ids)
        L += [f"### Top {t}: {len(ids)} Ideen ({n3}× 3/3, {len(ids) - n3}× 2/3)", ""]
        if not ids: L += ["–", ""]; continue
        L += ["| Match | ID | App | Ränge Claude / ChatGPT / GLM | Kombiniert | Aufwand | Ähnlichkeit | Duplikat-Gruppe | Vorschlag |", "|---|---|---|---|---:|---|---|---|---|"]
        for k in ids:
            s = SIM.get(k); simtxt = f"{s[0]}% {s[1]}" if s else "–"
            g = I[k]["dup_group"]
            if k in pick: mark = "📌 gesetzt" if k in GESETZT else "✅"
            elif g and any(I[p]["dup_group"] == g for p in pick): mark = "⏭️ Duplikat von " + next(I[p]["name"] for p in pick if I[p]["dup_group"] == g)
            else: mark = "–"
            m = match(k, t)
            L.append(f"| {'🟢 3/3' if m == 3 else '🟡 2/3'} | {k} | **{I[k]['name']}** | {' / '.join(str(c['ranks'][x][k]) for x in SOURCES)} | #{c['order'].index(k)+1} | {I[k]['effort_h']:g}h | {simtxt} | {g or '–'} | {mark} |")
        L.append("")
    print(cat, [I[k]["name"] for k in pick], [len(x[1]) for x in tiers])
L += ["## Reproduzieren", "", "```sh", "python3 sim/konsens.py", "```"]
open(os.path.join(ROOT, "KONSENS.md"), "w").write("\n".join(L) + "\n")
