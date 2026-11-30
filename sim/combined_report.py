"""Writes RANKING-KOMBINIERT.md and SHORTLIST.md from sim/combine.py."""
import json, os, sys
from collections import defaultdict
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from combine import combined, spearman, SOURCES, SEGS
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
SIM = json.load(open(os.path.join(HERE, "similarity.json")))
PREV = json.load(open(os.path.join(HERE, "summary.json")))   # Claude-only top 16
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
FILE = {"Lifehelp": "LIFEHELP.md", "Minigame": "MINIGAME.md", "Art": "ART.md"}
MED = ["🥇", "🥈", "🥉"]
C = combined()

def specs(fname):
    out = {}
    for l in open(os.path.join(ROOT, fname)):
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) == 9 and c[0][:3] in ("LH-", "MG-", "AR-"): out[c[0]] = c[2]
    return out

def change(cat, k, r):
    prev = PREV[cat]["top"]
    if k not in prev: return "🆕 neu"
    d = prev.index(k) + 1 - r
    return f"▲ {d} (vorher {prev.index(k)+1})" if d > 0 else (f"▼ {-d} (vorher {prev.index(k)+1})" if d < 0 else "= gleich")

# ---------------- RANKING-KOMBINIERT.md
L = ["# Kombiniertes Ranking: Claude + Upload + GLM", "",
     "Drei unabhängige Hot-or-not-Simulationen mit je 50 synthetischen Personas, gleicher Ablauf (1200 Paare pro Persona und Kategorie, 5 Seeds, gleiche Gewichte), aber eigene Personas und eigene Grundwerte:", "",
     "- **Claude**: [`RANKING.md`](RANKING.md), Code in `sim/`",
     "- **Upload**: per Chat geliefertes Ergebnis, [`sim/external/upload-ranking.csv`](sim/external/upload-ranking.csv)",
     "- **GLM**: [`sim/glm/`](sim/glm/)", "",
     "**Kombination**: Pro Quelle und Kategorie wird nach Siegquote sortiert. Der kombinierte Wert ist der Mittelwert der drei Perzentil-Ränge (alle Quellen gleich gewichtet). Ich nehme die Siegquote statt Elo, weil sie bei zufälligen Paaren nicht von der Reihenfolge abhängt; bei GLM ist das wichtig (siehe unten).", "",
     "## Wie einig sind sich die Modelle?", "",
     "Rangkorrelation (Spearman, 1 = gleiche Reihenfolge, 0 = kein Zusammenhang):", "",
     "| Kategorie | Claude–Upload | Claude–GLM | Upload–GLM |", "|---|---:|---:|---:|"]
for cat, c in C.items():
    r = c["ranks"]
    L.append(f"| {ICON[cat]} {cat} | {spearman(r['Claude'], r['Upload']):.2f} | {spearman(r['Claude'], r['GLM']):.2f} | {spearman(r['Upload'], r['GLM']):.2f} |")
L += ["", "**Die Modelle sind sich kaum einig.** Die Ergebnisse hängen fast vollständig an den Grundwerten, die jedes Modell den Ideen gibt, nicht an den Personas oder der Simulation. Der Mittelwert dämpft die Ausreisser einzelner Modelle, ersetzt aber keinen Test mit echten Menschen.", "",
      "## Auffälligkeiten bei GLM", "",
      "- **Alter**: Im Code wird pro Altersgruppe nur einmal gewürfelt (`[rng.randint(9,15)]*7` usw.). Alle 50 Personas sind deshalb 11, 18, 42 oder 51 Jahre alt.",
      "- **Elo**: Jede Persona macht ihre 1200 Vergleiche am Stück. Mit K = 16 bestimmen die zuletzt simulierten Personas das Elo. Elo und Siegquote passen bei Lifehelp kaum zusammen (Rangkorrelation 0.41, bei Claude und Upload 0.99). Darum zählt hier die Siegquote.",
      "- **Dimensionen**: Die Siegquoten pro Dimension sind bei GLM anders definiert (Anteil der Siege, bei denen diese Dimension am meisten beitrug) und deshalb nicht vergleichbar.", ""]
for cat, c in C.items():
    order = c["order"]; top = order[:16]; prev = PREV[cat]["top"]
    allt = [k for k in top if all(c["ranks"][s][k] <= 16 for s in SOURCES)]
    two = [k for k in top if sum(c["ranks"][s][k] <= 16 for s in SOURCES) == 2]
    L += [f"## {ICON[cat]} {cat}: Top 16 kombiniert", "",
          "| Rang | ID | App | Score | Claude | Upload | GLM | Veränderung |", "|---:|---|---|---:|---:|---:|---:|---|"]
    for r, k in enumerate(top, 1):
        L.append(f"| {r} | {k} | **{I[k]['name']}** | {c['score'][k]:.2f} | {c['ranks']['Claude'][k]} | {c['ranks']['Upload'][k]} | {c['ranks']['GLM'][k]} | {change(cat, k, r)} |")
    out = [k for k in prev if k not in top]
    L += ["", f"**Neu in der Top 16**: " + (", ".join(I[k]["name"] for k in top if k not in prev) or "–") + ".",
          f"**Rausgefallen**: " + (", ".join(f"{I[k]['name']} (jetzt #{order.index(k)+1})" for k in out) or "–") + ".",
          f"**In allen drei Top 16**: " + (", ".join(I[k]["name"] for k in allt) or "keine") + ".",
          f"**In zwei von drei Top 16**: " + (", ".join(I[k]["name"] for k in two) or "keine") + ".", ""]
    big = sorted(order, key=lambda k: -(max(c["ranks"][s][k] for s in SOURCES) - min(c["ranks"][s][k] for s in SOURCES)))[:3]
    L += ["Am umstrittensten: " + ", ".join(f"{I[k]['name']} (Ränge {', '.join(str(c['ranks'][s][k]) for s in SOURCES)})" for k in big) + ".", ""]
    L += ["<details><summary>Ganzes kombiniertes Ranking</summary>", "", "| Rang | ID | App | Score | Claude | Upload | GLM |", "|---:|---|---|---:|---:|---:|---:|"]
    for r, k in enumerate(order, 1):
        L.append(f"| {r} | {k} | {I[k]['name']} | {c['score'][k]:.2f} | {c['ranks']['Claude'][k]} | {c['ranks']['Upload'][k]} | {c['ranks']['GLM'][k]} |")
    L += ["", "</details>", ""]
L += ["## Reproduzieren", "", "```sh", "python3 sim/combine.py           # Übersicht in der Konsole", "python3 sim/combined_report.py   # schreibt RANKING-KOMBINIERT.md und SHORTLIST.md", "```"]
open(os.path.join(ROOT, "RANKING-KOMBINIERT.md"), "w").write("\n".join(L) + "\n")

# ---------------- SHORTLIST.md (combined)
S = ["# Shortlist: Top 16 pro Kategorie (kombiniert)", "",
     "Basis ist das kombinierte Ranking aus drei Simulationen (Claude, Upload, GLM), Details in [`RANKING-KOMBINIERT.md`](RANKING-KOMBINIERT.md). Die frühere Shortlist nur aus der Claude-Simulation liegt in [`SHORTLIST-CLAUDE.md`](SHORTLIST-CLAUDE.md). Daraus werden pro Kategorie 8 Türen gewählt.", "",
     "**Legende**",
     "- **Ränge**: Platz in den einzelnen Simulationen (Claude / Upload / GLM).",
     "- **Veränderung**: gegenüber der Claude-only-Shortlist. 🆕 = war vorher nicht in der Top 16.",
     "- **Top 3 Alter**: 🥇🥈🥉 = Platz 1–3 innerhalb einer Altersgruppe, gemittelt über die drei Simulationen (bei GLM hat jede Altersgruppe nur ein Alter).",
     "- **Ähnlichkeit**: geschätzte Überschneidung mit dem ähnlichsten bekannten Titel (Claudes Einschätzung, nicht per Suche geprüft).",
     "- **🔁** = gleiche Duplikat-Gruppe wie eine andere Idee der Liste, nur eine nehmen.", ""]
for cat, c in C.items():
    order = c["order"]; top = order[:16]
    seg_top = {sg: sorted(order, key=lambda k: -c["age"][k][sg])[:3] for sg in SEGS}
    extra = list(dict.fromkeys(k for sg in SEGS for k in seg_top[sg] if k not in top))
    rows = top + extra
    medals = defaultdict(list)
    for sg in SEGS:
        for n, k in enumerate(seg_top[sg]): medals[k].append(f"{MED[n]} {sg.replace('-', '–')}")
    grp = defaultdict(int)
    for k in rows:
        if I[k]["dup_group"]: grp[I[k]["dup_group"]] += 1
    sp = specs(FILE[cat])
    S += [f"## {ICON[cat]} {cat}", "",
          "| Rang | ID | App | Mini-MVP | Aufwand | Ränge C/U/G | Veränderung | Top 3 Alter | Ähnlichkeit | Hinweis |",
          "|---:|---|---|---|---|---|---|---|---|---|"]
    for k in rows:
        r = order.index(k) + 1
        s = SIM.get(k); simtxt = f"{s[0]}% {s[1]}" if s else "–"
        hint = f"🔁 {I[k]['dup_group']}" if I[k]["dup_group"] and grp[I[k]["dup_group"]] > 1 else "–"
        if k in extra: hint = "über Altersgruppe nachgerückt" + ("" if hint == "–" else " · " + hint)
        rk = "/".join(str(c["ranks"][s_][k]) for s_ in SOURCES)
        S.append(f"| {r} | {k} | **{I[k]['name']}** | {sp.get(k, '')} | {I[k]['effort_h']:g}h | {rk} | {change(cat, k, r) if k not in extra else '–'} | {' · '.join(medals[k]) or '–'} | {simtxt} | {hint} |")
    S.append("")
open(os.path.join(ROOT, "SHORTLIST.md"), "w").write("\n".join(S) + "\n")
missing = [k for cat, c in C.items() for k in c["order"][:16] if k not in SIM]
print("missing similarity:", missing)
