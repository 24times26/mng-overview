"""KONSENS.md: ideas that all three simulations rank in their top 16, then top 24, then top 32."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from combine import combined, SOURCES
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
SIM = json.load(open(os.path.join(HERE, "similarity.json")))
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
TIERS = [(16, "🟢 Stufe 1: bei allen drei in der Top 16"), (24, "🟡 Stufe 2: bei allen drei in der Top 24"), (32, "🟠 Stufe 3: bei allen drei in der Top 32")]
C = combined()
L = ["# Konsens: Was alle drei Modelle vorne sehen", "",
     "Basis: die drei Simulationen von Claude, ChatGPT und GLM ([`RANKING-KOMBINIERT.md`](RANKING-KOMBINIERT.md)), jeweils nach Siegquote gerankt. Eine Idee kommt in eine Stufe, wenn sie bei **allen drei** Modellen mindestens so weit vorne liegt. Jede Idee steht nur in ihrer besten Stufe. Innerhalb einer Stufe ist nach kombiniertem Score sortiert.", "",
     "**Vorschlag 8** = die Stufen der Reihe nach durchgehen, pro Duplikat-Gruppe nur die erste Idee nehmen, bei 8 aufhören. Das ist eine mechanische Regel, keine Empfehlung jenseits der Simulation.", ""]
summary = {}
for cat, c in C.items():
    seen, tiers = set(), []
    for t, title in TIERS:
        ids = [k for k in c["order"] if k not in seen and all(c["ranks"][s][k] <= t for s in SOURCES)]
        seen |= set(ids); tiers.append((t, title, ids))
    pick, groups = [], set()
    for _, _, ids in tiers:
        for k in ids:
            g = I[k]["dup_group"]
            if len(pick) < 8 and not (g and g in groups):
                pick.append(k)
                if g: groups.add(g)
    total = sum(len(x[2]) for x in tiers)
    L += [f"## {ICON[cat]} {cat} ({total} Ideen im Konsens)", ""]
    for t, title, ids in tiers:
        L += [f"**{title}** ({len(ids)})", ""]
        if not ids:
            L += ["–", ""]; continue
        L += ["| ID | App | Ränge Claude / ChatGPT / GLM | Kombiniert | Aufwand | Ähnlichkeit | Duplikat-Gruppe | Vorschlag 8 |", "|---|---|---|---:|---|---|---|---|"]
        for k in ids:
            s = SIM.get(k); simtxt = f"{s[0]}% {s[1]}" if s else "–"
            g = I[k]["dup_group"] or "–"
            mark = "✅" if k in pick else ("⏭️ Duplikat" if I[k]["dup_group"] in groups and k not in pick and len(pick) == 8 and any(I[p]["dup_group"] == I[k]["dup_group"] for p in pick) else "–")
            L.append(f"| {k} | **{I[k]['name']}** | {' / '.join(str(c['ranks'][x][k]) for x in SOURCES)} | #{c['order'].index(k)+1} | {I[k]['effort_h']:g}h | {simtxt} | {g} | {mark} |")
        L.append("")
    L += [f"**Vorschlag 8 {cat}**: " + ", ".join(f"{k} {I[k]['name']}" for k in pick) + ("." if len(pick) == 8 else f" (nur {len(pick)})."), ""]
    summary[cat] = pick
L += ["## Reproduzieren", "", "```sh", "python3 sim/konsens.py", "```"]
open(os.path.join(ROOT, "KONSENS.md"), "w").write("\n".join(L) + "\n")
print(json.dumps({c: [I[k]["name"] for k in v] for c, v in summary.items()}, ensure_ascii=False))
