"""Builds SHORTLIST.md: top 16 per category with age-group medals and similarity to existing titles."""
import json, os, sys, importlib
from collections import defaultdict
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
R = json.load(open(os.path.join(HERE, "results.json")))
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
SIM = json.load(open(os.path.join(HERE, "similarity.json")))
seeds = list(R)
SEGS = ["9-15", "16-29", "30-49", "50-65"]
MED = ["🥇", "🥈", "🥉"]
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
FILE = {"Lifehelp": "LIFEHELP.md", "Minigame": "MINIGAME.md", "Art": "ART.md"}

def specs(fname):
    out = {}
    for l in open(os.path.join(ROOT, fname)):
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) == 9 and c[0][:3] in ("LH-", "MG-", "AR-"):
            out[c[0]] = c[2]
    return out

L = ["# Shortlist: Top 16 pro Kategorie", "",
     "Aus der Hot-or-not-Simulation mit 50 synthetischen Personas ([`RANKING.md`](RANKING.md), Methode und Vorbehalte dort). Daraus werden pro Kategorie 8 Türen gewählt.", "",
     "**Legende**",
     "- **Top 3 Alter**: 🥇🥈🥉 = Platz 1–3 innerhalb einer Altersgruppe (9–15, 16–29, 30–49, 50–65 Jahre).",
     "- **Ähnlichkeit**: geschätzte Überschneidung von Kernidee und Mechanik mit dem ähnlichsten bekannten Titel. 90% heisst praktisch dasselbe, 20% heisst nur ein entferntes Vorbild. Die Werte sind Claudes Einschätzung, nicht per Suche geprüft.",
     "- **🔁** = in derselben Duplikat-Gruppe wie eine andere Idee der Liste, nur eine nehmen.", ""]
for cat in ["Lifehelp", "Minigame", "Art"]:
    ids = list(R[seeds[0]][cat]["elo"])
    elo = {k: sum(R[s][cat]["elo"][k] for s in seeds) / len(seeds) for k in ids}
    games = {k: sum(R[s][cat]["games"][k] for s in seeds) for k in ids}
    win = {k: sum(R[s][cat]["wins"].get(k, 0) for s in seeds) / games[k] for k in ids}
    segwin = {}
    for sg in SEGS:
        w = {k: sum(R[s][cat]["seg"][sg].get(k, [0, 0])[0] for s in seeds) / max(1, sum(R[s][cat]["seg"][sg].get(k, [0, 0])[1] for s in seeds)) for k in ids}
        segwin[sg] = sorted(ids, key=lambda k: -w[k])[:3]
    order = sorted(ids, key=lambda k: -elo[k])
    top = order[:16]
    extra = [k for sg in SEGS for k in segwin[sg] if k not in top]
    rows = top + [k for k in dict.fromkeys(extra)]
    medals = defaultdict(list)
    for sg in SEGS:
        for n, k in enumerate(segwin[sg]): medals[k].append(f"{MED[n]} {sg.replace('-', '–')}")
    grp = defaultdict(int)
    for k in rows:
        if I[k]["dup_group"]: grp[I[k]["dup_group"]] += 1
    sp = specs(FILE[cat])
    L += [f"## {ICON[cat]} {cat}", "",
          "| Rang | ID | App | Mini-MVP | Aufwand | Siegquote | Top 3 Alter | Ähnlichkeit | Hinweis |",
          "|---:|---|---|---|---|---:|---|---|---|"]
    for k in rows:
        r = order.index(k) + 1
        s, name = SIM.get(k, [None, None])
        simtxt = f"{s}% {name}" if s is not None else "–"
        hint = f"🔁 {I[k]['dup_group']}" if I[k]["dup_group"] and grp[I[k]["dup_group"]] > 1 else "–"
        if k in extra: hint = ("über Altersgruppe nachgerückt · " + hint) if hint != "–" else "über Altersgruppe nachgerückt"
        L.append(f"| {r} | {k} | **{I[k]['name']}** | {sp.get(k, '')} | {I[k]['effort_h']:g}h | {round(100 * win[k])}% | {' · '.join(medals[k]) or '–'} | {simtxt} | {hint} |")
    low = [k for k in top if SIM.get(k, [100])[0] <= 40]
    L += ["", f"**Eigenständigste** (≤ 40% Ähnlichkeit): " + ", ".join(f"{I[k]['name']} ({SIM[k][0]}%)" for k in low) + ".", ""]
open(os.path.join(ROOT, "SHORTLIST.md"), "w").write("\n".join(L) + "\n")
missing = [k for cat in ["Lifehelp", "Minigame", "Art"] for k in sorted(R[seeds[0]][cat]["elo"], key=lambda x: -R[seeds[0]][cat]["elo"][x])[:16] if k not in SIM]
print("ok; similarity missing for:", missing)
