"""KALENDER.md + apps.json: 24 doors, categories alternate Lifehelp → Minigame → Art.

Placement: riskier builds (camera/ML, audio latency, 1.5h) on weekends where possible,
seasonal ones near fitting dates. Replacement list = next 6 per category from the
consensus order (same rules as sim/konsens.py), excluding the 24 picks.
"""
import json, os, sys, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from combine import combined, SOURCES
I = {i["id"]: i for i in json.load(open(os.path.join(HERE, "ideas.json")))}
SIM = json.load(open(os.path.join(HERE, "similarity.json")))
FILE = {"Lifehelp": "LIFEHELP.md", "Minigame": "MINIGAME.md", "Art": "ART.md"}
ICON = {"Lifehelp": "🧭", "Minigame": "🎮", "Art": "🎨"}
WD = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]

# door: (id, emoji, short description, why this day)
DOORS = {
 1: ("LH-26", "🌦️", "Zeigt minutengenau, wann es für deinen Weg trocken bleibt.", "Starker Start, im Dezember sofort nützlich"),
 2: ("MG-27", "✏️", "Satz, Zeichnung, Satz: Das Handy wandert im Kreis, am Ende kommt die Kette raus.", "Einziges Minigame, das alle drei Modelle in der Top 16 haben"),
 3: ("AR-01", "🌌", "Deine Stimme malt Nordlichter.", "Gesetzt; schneller Wow-Effekt in Woche 1"),
 4: ("LH-01", "🚋", "Grosser Countdown, wann du los musst, um Tram oder Zug zu erwischen.", "Freitag: Wochenend-Ausflug planen"),
 5: ("MG-31", "😹", "Wer beim Katzen-Chaos zuerst lächelt, verliert (Kamera).", "Samstag: Kamera und Modell brauchen Puffer; Samichlaus-Vorabend"),
 6: ("AR-57", "🧩", "Dein Kamerabild als Schiebepuzzle mit vertauschten Augen und Mund.", "Sonntag: Kamera-Build mit Puffer"),
 7: ("LH-21", "⏲️", "Mehrere Koch-Timer mit eigener Farbe, eigenem Ton und Sprachansage.", "Montag: einfacher Build, Wochenstart"),
 8: ("MG-85", "🍷", "Laufen und trinken auf dem Weihnachtsmarkt: nicht verschütten, nicht verbrennen, nicht frieren.", "Rückt für morgen (Di 8.12.) vor — Glühwein-Challenge; Alpaka-Treck wandert auf Tür 11"),
 9: ("AR-38", "🐟", "Ein Koi-Schwarm folgt deinem Finger, das Licht folgt der Tageszeit.", "Bei allen drei Modellen in der Top 16"),
 10: ("LH-46", "⛲", "Der nächste Trinkbrunnen in deiner Nähe.", "Tausch mit Lama-Bettzeit (Tür 16)"),
 11: ("MG-45", "🦙", "Hüte die Alpaka-Herde über den Bergpass.", "Alpaka-Treck anstelle von Fake Artist"),
 12: ("AR-13", "🕰️", "Ungewöhnliche Uhren, darunter eine Wortuhr auf Schweizerdeutsch.", "Samstag: 1.5h, mehrere Uhren"),
 13: ("LH-22", "🧹", "Schmutz-Pegel pro Raum: zeigt, was als Nächstes geputzt werden muss.", "Sonntag: Weihnachtsputz; 1.5h; Tausch mit Familien-Höhenmeter (Tür 19)"),
 14: ("MG-17", "🛰️", "Schleudere die Sonde an Planeten vorbei ins Ziel.", "Aus der Reserve; ersetzt Sleigh Run im Kalender"),
 15: ("AR-47", "🌧️", "Regen an der Scheibe: Tropfen beobachten, Beschlag wegwischen, Busfahrt und Tropfenrennen.", "Aus der Reserve; ersetzt Frost-Worte"),
 16: ("LH-59", "🍽️", "Automatischer Wochenplan mit 108 Gerichten, Tageszielen und fertiger Einkaufsliste.", "Aus der Reserve; ersetzt Lama-Bettzeit"),
 17: ("MG-53", "⚔️", "Zwei Kinder, ein Handy: sechs schnelle Duelle, wer zuerst drei Punkte hat, gewinnt.", "Tausch: rückt von Tür 14 auf Tür 17"),
 18: ("AR-02", "🎶", "Setz Punkte auf die Walze, die Spieluhr spielt deine Melodie.", "Tausch mit Ninan (Tür 24)"),
 19: ("LH-34", "🤸", "Bewegungs-Pause mit 351 Übungen, Figur mit Zoom auf die Körperregion und Seitenwechsel.", "Aus der Reserve; ersetzt Familien-Höhenmeter"),
 20: ("MG-28", "🎨", "Alle zeichnen dasselbe Wort, einer weiss es nicht. Wer ist der Fake?", "Fake Artist übernimmt den Glühwein-Slot (4. Advent)"),
 21: ("AR-16", "🎆", "Komponiere eine Feuerwerk-Show auf der Zeitleiste und teile sie.", "Wintersonnenwende, Vorfreude auf Silvester; 1.5h"),
 22: ("LH-52", "🎵", "Die Musik läuft, alle räumen auf, bis sie stoppt.", "Schulferien beginnen: Kinderzimmer vor Weihnachten"),
 23: ("MG-09", "🎄", "Staple wackelige Christbaumkugeln so hoch wie möglich.", "Tag vor Heiligabend"),
 24: ("AR-24", "🔥", "Knisterndes Lagerfeuer, das mit dem Einschlaf-Timer erlischt.", "Tausch mit Music Box (Tür 18); Heiligabend: das Lagerfeuer zum Schluss"),
}
CATS = ["Lifehelp", "Minigame", "Art"]

def specs(fname):
    out = {}
    for l in open(os.path.join(ROOT, fname)):
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) == 9 and c[0][:3] in ("LH-", "MG-", "AR-"): out[c[0]] = (c[2], c[4])
    return out
SP = {}
for f in FILE.values(): SP.update(specs(f))

# checks
picks = [v[0] for v in DOORS.values()]
assert len(set(picks)) == 24
for d, (k, *_ ) in DOORS.items():
    assert I[k]["cat"] == CATS[(d - 1) % 3], (d, k)

# replacement list: continue the consensus order
C = combined()
def consensus_order(c):
    def match(k, t): return sum(c["ranks"][s][k] <= t for s in SOURCES)
    placed, out = set(), []
    for t in (16, 24, 32):
        ids = [k for k in c["order"] if k not in placed and match(k, t) >= 2]
        ids.sort(key=lambda k: (-match(k, t), c["order"].index(k)))
        placed |= set(ids); out += [(k, t, match(k, t)) for k in ids]
    out += [(k, None, 0) for k in c["order"] if k not in placed]
    return out

L = ["# Adventskalender 2026: 24 Türen", "",
     "Kategorien im Wechsel 🧭 Lifehelp → 🎮 Minigame → 🎨 Art. Die Apps stammen aus dem Vorschlag in [`KONSENS.md`](KONSENS.md). Aufwändigere oder riskantere Builds (Kamera, Audio-Latenz, 1.5h) liegen möglichst auf Wochenenden. Die Website liest dieselben Daten aus [`apps.json`](apps.json).", "",
     "| Tür | Datum | Kategorie | App | Kurzbeschreibung | Mini-MVP | Aufwand | Risiko | Warum dieser Tag |",
     "|---:|---|---|---|---|---|---|---|---|"]
for d in range(1, 25):
    k, emo, desc, why = DOORS[d]
    dt = datetime.date(2026, 12, d); wd = WD[dt.weekday()]
    wk = "**" if dt.weekday() >= 5 else ""
    spec, risk = SP.get(k, ("", ""))
    L.append(f"| {d} | {wk}{wd} {d}.12.{wk} | {ICON[I[k]['cat']]} {I[k]['cat']} | {emo} **{I[k]['name']}** ({k}) | {desc} | {spec} | {I[k]['effort_h']:g}h | {risk} | {why} |")
L += ["", "Wochenenden sind fett: 5./6., 12./13., 19./20. Dezember. Ausführliche MVP-Specs und Ziel-Funktionen für alle Apps inkl. Ersatz: [`APP-SPECS.md`](APP-SPECS.md).", "", "## Ersatzliste", "",
      "Fällt eine App aus (zu aufwändig, Bug, Idee gefällt nicht mehr), springt die erste passende Ersatz-App derselben Kategorie ein. Reihenfolge wie in [`KONSENS.md`](KONSENS.md): erst die Stufen Top 16, 24, 32 (3/3 vor 2/3), danach das kombinierte Ranking.", "",
      "**Duplikat-Regel**: Gehört ein Ersatz zur selben Duplikat-Gruppe wie eine Kalender-App, darf er nur genau diese App ersetzen (Spalte «Nur als Ersatz für»).", ""]
apps_by_group = {I[k]["dup_group"]: k for k in picks if I[k]["dup_group"]}
for cat in CATS:
    order = consensus_order(C[cat])
    repl = [x for x in order if x[0] not in picks][:6]
    L += [f"### {ICON[cat]} {cat}", "",
          "| # | ID | App | Stufe | Ränge Claude / ChatGPT / GLM | Aufwand | Ähnlichkeit | Nur als Ersatz für |", "|---:|---|---|---|---|---|---|---|"]
    for n, (k, t, m) in enumerate(repl, 1):
        stufe = f"Top {t} · {m}/3" if t else "kombiniertes Ranking"
        s = SIM.get(k); simtxt = f"{s[0]}% {s[1]}" if s else "–"
        g = I[k]["dup_group"]
        only = f"{I[apps_by_group[g]]['name']} ({apps_by_group[g]})" if g in apps_by_group else "beliebige App dieser Kategorie"
        L.append(f"| {n} | {k} | **{I[k]['name']}** | {stufe} | {' / '.join(str(C[cat]['ranks'][x][k]) for x in SOURCES)} | {I[k]['effort_h']:g}h | {simtxt} | {only} |")
    L.append("")
L += ["## Reproduzieren", "", "```sh", "python3 sim/kalender.py   # schreibt KALENDER.md und apps.json", "```"]
open(os.path.join(ROOT, "KALENDER.md"), "w").write("\n".join(L) + "\n")

apps = json.load(open(os.path.join(ROOT, "apps.json")))
old = {a["door"]: a for a in apps}   # keep hand-maintained link and repo per door
new = [dict(door=d, category=I[DOORS[d][0]]["cat"], title=I[DOORS[d][0]]["name"], description=DOORS[d][2],
            logo=DOORS[d][1], link=old.get(d, {}).get("link", f"https://example.com/app{d}"),
            repo=old.get(d, {}).get("repo", "")) for d in range(1, 25)]
json.dump(new, open(os.path.join(ROOT, "apps.json"), "w"), ensure_ascii=False, indent=2)
open(os.path.join(ROOT, "apps.json"), "a").write("\n")
print("ok")

# ---------------- APP-SPECS.md: full list with MVP/PoC and target features
sys.path.insert(0, HERE)
from app_specs import SPECS
def block(k, head, why=None):
    pitch, mvp, done, targets = SPECS[k]
    s = SIM.get(k); simtxt = f"{s[0]}% {s[1]}" if s else "–"
    spec, risk = SP.get(k, ("", ""))
    out = [head, "", f"> {pitch}", "",
           f"**Kategorie** {ICON[I[k]['cat']]} {I[k]['cat']} · **Aufwand** {I[k]['effort_h']:g}h · **Tech** {', '.join(I[k]['tech'])} · **Ähnlich** {simtxt}" + (f" · **Risiko** {risk}" if risk and risk != "–" else ""), ""] + ([f"**Warum dieser Tag** {why}", ""] if why else []) + [
           "**MVP / PoC (muss)**", ""] + [f"- {m}" for m in mvp] + ["", f"**Fertig, wenn** {done}", "", "**Optionale Ziel-Funktionen (nach dem MVP)**", ""] + [f"- {t}" for t in targets] + [""]
    return out
A = ["# App-Specs: 24 Türen + Ersatz", "",
     "Alle Kalender-Apps nach Tag und die Ersatz-Apps, jeweils mit MVP/PoC (was am Bautag laufen muss) und optionalen Ziel-Funktionen für später. Die Übersicht steht in [`KALENDER.md`](KALENDER.md).", "",
     "**Gilt für alle**: eine einzelne HTML-Datei ohne Build-Schritt, läuft im Handy-Browser, Daten nur lokal (localStorage oder URL), kein Login, max. 2h Prompting. Ziel-Funktionen nur, wenn das MVP steht und Zeit übrig ist.", "",
     "## Inhalt", ""]
for d in range(1, 25):
    k, emo = DOORS[d][0], DOORS[d][1]; dt = datetime.date(2026, 12, d)
    A.append(f"- Tür {d}, {WD[dt.weekday()]} {d}.12.: {emo} [{I[k]['name']}](#tür-{d}) ({k})")
A += ["- [Ersatzliste](#ersatzliste)", "", "## Kalender", ""]
for d in range(1, 25):
    k, emo, desc, why = DOORS[d]; dt = datetime.date(2026, 12, d)
    A += [f'<a id="tür-{d}"></a>'] + block(k, f"### Tür {d} · {WD[dt.weekday()]} {d}.12. · {emo} {I[k]['name']} ({k})", why)
A += ['<a id="ersatzliste"></a>', "## Ersatzliste", "", "Reihenfolge und Duplikat-Regel wie in [`KALENDER.md`](KALENDER.md#ersatzliste).", ""]
for cat in CATS:
    order = consensus_order(C[cat])
    repl = [x[0] for x in order if x[0] not in picks][:6]
    A += [f"### {ICON[cat]} {cat}", ""]
    for n, k in enumerate(repl, 1):
        g = I[k]["dup_group"]
        only = f"nur als Ersatz für {I[apps_by_group[g]]['name']}" if g in apps_by_group else "Ersatz für jede App dieser Kategorie"
        A += block(k, f"#### Ersatz {n}: {I[k]['name']} ({k}) · {only}")
missing = [k for k in picks + [x[0] for cat in CATS for x in [y for y in consensus_order(C[cat]) if y[0] not in picks][:6]] if k not in SPECS]
assert not missing, missing
open(os.path.join(ROOT, "APP-SPECS.md"), "w").write("\n".join(A) + "\n")
