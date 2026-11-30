#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
24times26 – Hot-or-Not Persona-Simulation (GLM-Run, unabhaengiger Vergleich)
50 schweizerische Personas bewerten die App-Kandidaten (LIFEHELP/MINIGAME/ART)
per Elo-Turnier: pro Persona und Kategorie 1200 zufaellige Paare, 5 Seeds.
Voraussetzung: LIFEHELP.md, MINIGAME.md, ART.md im selben Ordner (Repo main).
"""
import csv, random, re, statistics
from collections import defaultdict

SEEDS = [11, 22, 33, 44, 55]
N_PAIRS = 1200
K = 16
START_ELO = 1500
NOISE = 0.6

# ---------------------------------------------------------------- Parsing
def parse_file(path, prefix):
    text = open(path, encoding="utf-8").read()
    groups = {}
    m = re.search(r"## Duplikate\n(.*?)\n##", text, re.S)
    if m:
        for row in m.group(1).splitlines():
            cells = [c.strip() for c in row.strip().strip("|").split("|")]
            if len(cells) >= 2 and cells[0] and not cells[0].startswith("---") and cells[0] != "Gruppe":
                for i in re.findall(r"([A-Z]{2}-\d+)", cells[1]):
                    groups[i] = cells[0]
    ideas = []
    m = re.search(r"## Kandidaten\n(.*?)(\n## |\Z)", text, re.S)
    for row in m.group(1).splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) >= 8 and re.match(rf"{prefix}-\d+", cells[0]):
            iid, app, spec, aufwand, risiko, exists, dup, tech = cells[:8]
            ideas.append(dict(id=iid, cat=prefix, app=app.strip("*"), spec=spec,
                aufwand=aufwand, risiko=risiko, exists=exists,
                dup=dup if dup != "–" else "", tech=tech,
                herkunft=cells[8] if len(cells) > 8 else "", group=groups.get(iid, "")))
    return ideas

# ---------------------------------------------------------------- Grundwerte
# Eigene Schaetzung: Basiswerte 1-5 (Spass, Nutzen, Erster Eindruck, Wiederkommen).
# Heuristik je Kategorie + Korrekturen; manuelle Overrides fuer Ideen mit klaren Priors.
OVERRIDES = {
    "LH-01": (3,5,4,4), "LH-05": (3,3,4,3), "LH-11": (2,5,3,4), "LH-14": (4,4,4,4),
    "LH-15": (3,4,4,3), "LH-36": (2,5,4,4), "LH-38": (2,4,3,4), "LH-45": (2,5,3,4),
    "LH-50": (3,4,3,3), "LH-52": (4,3,4,3), "LH-07": (2,4,4,4), "LH-21": (3,4,4,4),
    "MG-02": (4,2,4,4), "MG-05": (4,2,4,3), "MG-07": (5,3,5,4), "MG-29": (4,3,4,4),
    "MG-27": (5,3,5,4), "MG-38": (4,2,4,4), "MG-10": (4,2,4,4), "MG-31": (4,2,3,3),
    "MG-13": (4,2,4,3), "MG-19": (3,2,3,2), "MG-71": (4,3,4,4), "MG-79": (4,3,4,4),
    "AR-03": (4,3,5,4), "AR-17": (3,3,5,4), "AR-51": (4,2,5,4), "AR-21": (3,2,4,3),
    "AR-34": (4,2,5,3), "AR-42": (4,2,4,4), "AR-01": (4,2,5,3), "AR-24": (3,2,4,4),
    "AR-48": (3,2,4,3), "AR-58": (3,2,4,3), "AR-06": (3,2,4,3), "AR-32": (3,2,4,3),
}

def base_values(idea):
    if idea["id"] in OVERRIDES:
        return OVERRIDES[idea["id"]]
    v = {"LH": [2.5,4.0,3.5,3.5], "MG": [4.0,2.0,4.0,3.5], "AR": [3.5,2.0,4.3,3.0]}[idea["cat"]]
    spec = idea["spec"] + " " + idea["app"]
    if idea["exists"].startswith("Ja"):
        v[2] -= 0.8; v[0] -= 0.3
    if "M" in idea["aufwand"]:
        v[0] += 0.2; v[2] += 0.2
    if re.search(r"Kind|Kinder|Lama|Zahn|Aufräum|Bettzeit|Geschwister|Fair-Teilen|Welpen|Schul", spec):
        v[0] += 0.3
    if re.search(r"Physik|Balancing|Shader|Tuning", idea["risiko"]):
        v[0] += 0.2
    return tuple(max(1, min(5, x)) for x in v)

TAG_RULES = [
    (r"Kind|Kinder|Lama|Bettzeit|Aufräum|Zahn-|Fair-Teilen|Geschwister|Welpen|Schul(e|er)|Baby|Familien|Token|Routine", ["Familie"]),
    (r"Hund|Gassi|Welpen|Katze|Fisch|Angel|Koi|Challwa|Alpaka|Llama|Kuh|Vögel|Fuchs|Tiere", ["Tiere"]),
    (r"Putz|Leftover|Obst|Behälter|Mahlzeit|Timer|Koch|Backen|Znüni|Brot|Tee|Kaffee|Chili", ["Haushalt"]),
    (r"Pflanz|Giess|Garten|Frost|Blume|Wald|Berg|Sonne|Schnee|Regen|Wetter|Natur|Himmel|Stern|Mond|Licht|Brunnen|Wasser", ["Natur"]),
    (r"Simon|Rhythm|Lied|Song|Drone|Musik|Tonfolge|WebAudio|Beat", ["Musik"]),
    (r"Zeichn|Malen|ASCII|Kaleido|Kunst|Tangram|Doodle|Grimasse|Spiegel|Porträt|Auge|Wand|Rubbel", ["Kreativität"]),
    (r"Lauf|Runde|GPS|Kletter|Höhenmeter|Steh auf|Dehn|Sport|Rennen|Fahr", ["Sport"]),
    (r"Duel|Charades|Pass the Bomb|Doodle|Fake Artist|Wichtel|Erzähl|Geschwister|Ayni|Party|Weitergeben|Snowball", ["Spieleabend"]),
    (r"Urlaub|Fahrtenbuch|Reise|Strand|Insel|Tiefsee", ["Reisen"]),
    (r"Lese|Buch|Wort|Sprach|Rimay|Tandem|Vokabel", ["Lesen/Sprachen"]),
    (r"Sorge|Traum|Trauer|Atmen|Energy|Wohlbefinden|Müde|Ninan|Kerze|Glühwürmchen|Mandala", ["Wohlbefinden"]),
    (r"Krank|Wehen|Zahnarzt|Symptom|Medikament|Gesundheit|Habit|Fieber", ["Gesundheit"]),
    (r"Foto|Webcam|EXIF|Kamera|cam", ["Fotografie"]),
    (r"Logik|Gatter|ASCII|Physik|Shader|3d|Glücks-Zellen|Conway|L-System", ["Technik"]),
    (r"Strick|Reihenzähler|Maschen|Stoff", ["Handarbeit"]),
    (r"Canton|Kanton|Schweiz", ["Schweizwissen"]),
    (r"Mikro|Pusten|Sprechen|Diktat|Voice|Yaku|Psst", ["Stimme"]),
]
def idea_tags(idea):
    s = idea["app"] + " " + idea["spec"]
    tags = []
    for pat, ts in TAG_RULES:
        if re.search(pat, s, re.I):
            tags += [t for t in ts if t not in tags]
    return (tags or ["Alltag"])[:4]

# Aehnlichkeitsschaetzung (Prozent + bekanntester Titel); Defaults aus "Gibt es schon"
SIM_OVERRIDES = {
    "MG-07": (90, "Heads Up!"), "MG-03": (85, "Cookie Clicker"), "MG-29": (80, "Sokoban"),
    "MG-10": (75, "Lights Out"), "MG-05": (70, "Odd One Out"), "MG-75": (85, "Kuku Kube"),
    "MG-27": (80, "Gartic Phone"), "MG-20": (80, "Tick Tack Bumm"), "MG-71": (85, "Wichtel-Würfelspiel"),
    "MG-08": (70, "ZType"), "MG-06": (85, "Simon"), "MG-80": (70, "Rory's Story Cubes"),
    "MG-28": (85, "A Fake Artist Goes to New York"), "MG-38": (70, "Thin Ice (Club Penguin)"),
    "MG-47": (85, "Tangram"), "MG-59": (60, "Stadt-Land-Fluss-Apps"), "MG-73": (70, "Laser Maze"),
    "MG-31": (50, "Try-not-to-laugh-Videos"), "MG-19": (80, "Gardner-Minichess"),
    "LH-02": (80, "Giftster"), "LH-03": (85, "Time Timer"), "LH-07": (85, "Apple Atmen"),
    "LH-09": (80, "Bouncy Balls"), "LH-10": (85, "Planta"), "LH-11": (80, "Loop Habit Tracker"),
    "LH-15": (85, "Strava"), "LH-22": (80, "Tody"), "LH-31": (85, "Fahrtenbuch-Apps"),
    "LH-36": (80, "Wehen-Timer-Apps"), "LH-40": (80, "Brush DJ"), "LH-42": (85, "Philips Wake-up Light"),
    "LH-50": (80, "OK-to-wake-Lichter"), "LH-54": (70, "To-do-Apps"), "LH-23": (85, "Apple-Watch-Lärm"),
    "LH-19": (75, "Traumtagebuch-Apps"), "LH-32": (80, "Apple-Steh-Erinnerung"), "LH-34": (75, "Stretching-Apps"),
    "LH-24": (85, "Strick-Zähler-Apps"), "LH-48": (65, "NoWaste"),
    "AR-03": (85, "Chrome Music Lab «Kandinsky»"), "AR-04": (75, "ASCII-Cam-Demos"),
    "AR-05": (80, "Kaleidoskop-Kamera-Apps"), "AR-07": (70, "L-System-Generatoren"),
    "AR-11": (80, "Chladni-Simulatoren"), "AR-12": (85, "Lava-Lamp-Shader"),
    "AR-25": (85, "Noisli"), "AR-34": (90, "The Deep Sea (neal.fun)"),
    "AR-42": (85, "Game-of-Life-Sandkästen"), "AR-47": (70, "Codrops Rain Effect"),
    "AR-51": (80, "Nicky Case «Fireflies»"), "AR-38": (55, "Koi-Teich-Apps"),
    "AR-24": (50, "Kaminfeuer-Apps"), "AR-13": (55, "QlockTwo"), "AR-52": (50, "What colour is it?"),
    "AR-58": (50, "Tag/Nacht-Weltkarten"), "AR-17": (45, "Mandala-Generatoren"),
    "MG-02": (60, "Chrome Dino"), "MG-30": (65, "Doodle Jump"), "MG-09": (50, "Tower Bloxx"),
    "MG-17": (55, "Angry Birds Space"), "MG-11": (40, "Labyrinth-Generatoren"),
    "MG-12": (50, "Ghost-Modus (Rennspiele)"), "MG-26": (45, "Hex"), "MG-82": (50, "Turing Complete"),
    "MG-84": (60, "Memory"), "MG-74": (60, "Memory"), "MG-57": (50, "Phantombild-Spiele"),
    "MG-66": (40, "Physik-Puzzles"), "MG-21": (55, "Seterra"), "MG-23": (55, "Achtung, die Kurve!"),
    "MG-32": (60, "Chicken Scream"), "MG-14": (45, "Farbmisch-Spiele"), "MG-16": (55, "Katamino"),
    "MG-48": (60, "Sokoban"), "MG-25": (45, "Stapel-Physikspiele"), "MG-51": (50, "Balance-Spiele"),
    "MG-72": (35, "Schenk-Rätsel-Apps"), "MG-62": (30, "Wortsalat-Ableger"), "MG-33": (25, "Fensterscheiben-Spiele"),
}
def similarity(idea):
    if idea["id"] in SIM_OVERRIDES:
        return SIM_OVERRIDES[idea["id"]]
    m = re.search(r"Ähnlich:\s*(.+)", idea["exists"])
    if m: return (45, m.group(1).strip())
    if idea["exists"].startswith("Ja"):
        m = re.search(r"Ja:\s*(.+)", idea["exists"])
        return (85, m.group(1).strip() if m else "bekannte App")
    return (15, "kein bekanntes Vorbild")

# ---------------------------------------------------------------- Personas
def build_personas(seed):
    rng = random.Random(seed)
    names = {
        "de": (["Luca","Noah","Liam","Jonas","Finn","Elias","Simon","Fabian","Beat","Martin","Urs","Peter","Andrin","Nino","Silvan","Marco","Thomas","Daniel","Stefan","Roland","Heinrich","Kilian","Levin","Jan"],
               ["Mia","Emma","Lina","Sofia","Elena","Nina","Lea","Alina","Sina","Livia","Aline","Barbara","Ruth","Karin","Monika","Esther","Claudia","Nicole","Priska","Laura","Sarah","Vanessa","Martina","Isabelle"]),
        "fr": (["Léo","Gabriel","Louis","Théo","Hugo","Antoine","Julien","Nicolas","Bastien","Sébastien","Olivier","Yann"],
               ["Chloé","Léa","Manon","Camille","Julie","Sophie","Aurélie","Marion","Fanny","Élodie","Virginie","Nathalie"]),
        "it": (["Luca","Matteo","Andrea","Marco","Davide","Giulio","Alessio"],
               ["Giulia","Sofia","Chiara","Alessia","Martina","Elena","Noemi"]),
    }
    cities = {"ZH":[("Zürich","de"),("Winterthur","de"),("Uster","de")],"BE":[("Bern","de"),("Biel/Bienne","de")],
        "VD":[("Lausanne","fr"),("Yverdon","fr"),("Montreux","fr")],"GE":[("Genf","fr"),("Carouge","fr")],
        "TI":[("Lugano","it"),("Bellinzona","it"),("Locarno","it")],"AG":[("Aarau","de"),("Baden","de")],
        "SG":[("St. Gallen","de"),("Rapperswil","de")],"LU":[("Luzern","de"),("Emmen","de")],
        "VS":[("Sion","fr"),("Brig","de"),("Zermatt","de")],"BL":[("Liestal","de"),("Allschwil","de")],
        "BS":[("Basel","de")],"SO":[("Olten","de"),("Solothurn","de")],"GR":[("Chur","de"),("Davos","de")],
        "NE":[("Neuenburg","fr"),("La Chaux-de-Fonds","fr")],"FR":[("Freiburg","de"),("Bulle","fr")],
        "TG":[("Frauenfeld","de"),("Kreuzlingen","de")],"SH":[("Schaffhausen","de")],
        "SZ":[("Schwyz","de"),("Einsiedeln","de")],"ZG":[("Zug","de")],"JU":[("Delsberg","fr")]}
    weights = {"ZH":6,"BE":5,"VD":5,"GE":3,"TI":4,"AG":3,"SG":2,"LU":2,"VS":3,"BL":2,"BS":2,"SO":2,"GR":2,"NE":1,"FR":1,"TG":1,"SH":1,"SZ":1,"ZG":1,"JU":1}
    canton_list = [c for c, w in weights.items() for _ in range(w)]
    jobs = {(9,15):["Schüler/in","Lehrling BMS","Gymnasiast/in"],
        (16,29):["Lehrling/in","Student/in","Detailhandelsangestellte/r","Mediamatiker/in","Koch/Köchin","Pflegende/r","Lehrperson","Informatiker/in","Mechaniker/in"],
        (30,49):["Projektleiter/in","Informatiker/in","Kaufmann/-frau","Lehrperson","Pflegende/r","Mechatroniker/in","Marketing-Fachperson","Ärztin/Arzt","Landwirt/in","Coiffeur","Polizist/in","Architekt/in"],
        (50,65):["Fachangestellte/r","Teamleiter/in","Lehrperson","Landwirt/in","Buchhalter/in","Hauswart","Logistiker/in","Rentner/in (vorb., ab 63)","Verkäufer/in","Elektriker/in"]}
    interests = ["Sport","Gaming","Musik","Kochen","Backen","Garten","Tiere","Lesen","Reisen","Fotografie","Familie","Spieleabend","Wandern","Schneesport","Angeln","Klettern","Kreativität","Lesen/Sprachen","Wohlbefinden","Gesundheit","Technik","Filme & Serien","Zeichnen","Handarbeit","Natur","Stimme","Schweizwissen","Alltag","Velo","Kaffee"]
    ages = [rng.randint(9,15)]*7 + [rng.randint(16,29)]*9 + [rng.randint(30,49)]*19 + [rng.randint(50,65)]*15
    rng.shuffle(ages)
    personas = []
    for i, age in enumerate(ages):
        canton = rng.choice(canton_list); city, region = rng.choice(cities[canton])
        r = rng.random()
        if region == "de": lang = "de" if r < 0.95 else ("fr" if r < 0.98 else "it")
        elif region == "fr": lang = "fr" if r < 0.9 else ("de" if r < 0.97 else "it")
        else: lang = "it" if r < 0.9 else ("de" if r < 0.97 else "fr")
        female = rng.random() < 0.5
        pool = names[lang]
        name = rng.choice(pool[1] if female else pool[0])
        band = (9,15) if age<=15 else (16,29) if age<=29 else (30,49) if age<=49 else (50,65)
        job = rng.choice(jobs[band])
        children = (age >= 28 and rng.random() < 0.55) or (age >= 22 and rng.random() < 0.15)
        household = f"{rng.randint(1,3)} Kind(er)" if children else "keine Kinder"
        personas.append(dict(nr=i+1, name=name, age=age, gender="w" if female else "m",
            place=f"{city} {canton}", job=job, household=household, children=children,
            device="iPhone" if rng.random() < 0.55 else "Android",
            interests=rng.sample(interests, rng.randint(4,7)),
            gaming=min(3, rng.randint(2,3)) if age <= 18 else rng.randint(0,3),
            tech=rng.randint(0,3) if age < 50 else rng.randint(0,2), lang=lang))
    return personas

def age_group(age):
    return "9–15" if age <= 15 else "16–29" if age <= 29 else "30–49" if age <= 49 else "50–65"

# ---------------------------------------------------------------- Passung & Abzuege
def fit(idea, tags, persona):
    inter = set(persona["interests"])
    fitv = 0.15 + 0.3 * min(sum(1 for t in tags if t in inter), 3)
    if "Familie" in tags and persona["children"]:
        fitv = min(1.0, fitv + 0.35)
    s = idea["spec"] + idea["app"]
    if re.search(r"Gaming|Runner|Jump|Snake|Physik-Stapel|Puzzle|Labyrinth|Maze", s) and persona["gaming"] >= 2:
        fitv = min(1.0, fitv + 0.2)
    if persona["gaming"] == 0 and idea["cat"] == "MG":
        fitv *= 0.75
    if idea["cat"] == "AR" and persona["tech"] == 0:
        fitv *= 0.9
    if "Haushalt" in tags and persona["children"]:
        fitv = min(1.0, fitv + 0.1)
    return max(0.05, min(1.0, fitv))

def dims(idea, base, tags, persona, rng):
    sp, nu, ee, wk = base
    f = fit(idea, tags, persona)
    d = dict(spass=sp*f, nutz=nu*f, first=ee*f, ret=wk*f, use=0.6*nu*f + 0.4*sp*f)
    tech = idea["tech"]
    if persona["device"] == "iPhone" and "motion" in tech:
        d["use"] -= 0.5; d["spass"] -= 0.3
    if persona["device"] == "iPhone" and "Vibration" in (idea["spec"] + idea["risiko"]):
        d["spass"] -= 0.5
    if ("cam" in tech or "mic" in tech) and persona["age"] >= 45:
        d["first"] -= 0.8; d["use"] -= 0.5
    if "Nur Desktop" in idea["risiko"]:
        d["use"] -= 0.8
    if idea["exists"].startswith("Ja"):
        d["first"] -= 0.4
    if "Familie" in tags and 13 <= persona["age"] <= 25 and not persona["children"]:
        d["spass"] -= 0.8; d["use"] -= 0.6
    for k in d: d[k] += rng.gauss(0, NOISE)
    return d

WEIGHTS = {"LH": dict(spass=.15, nutz=.30, ret=.20, use=.25, first=.10),
           "MG": dict(spass=.35, nutz=.05, ret=.25, use=.15, first=.20),
           "AR": dict(spass=.25, nutz=.05, ret=.15, use=.15, first=.40)}
def score(d, w):
    return w["spass"]*d["spass"] + w["nutz"]*d["nutz"] + w["ret"]*d["ret"] + w["use"]*d["use"] + w["first"]*d["first"]

def main():
    ideas = []
    for path, prefix in [("LIFEHELP.md","LH"), ("MINIGAME.md","MG"), ("ART.md","AR")]:
        ideas += parse_file(path, prefix)
    for i in ideas:
        i["base"] = base_values(i); i["tags"] = idea_tags(i)
        i["sim"], i["sim_title"] = similarity(i)
    personas = build_personas(7)
    all_results = []
    for seed in SEEDS:
        rng = random.Random(seed)
        elo = {i["id"]: START_ELO for i in ideas}
        wins = defaultdict(int); matches = defaultdict(int)
        win_dim = defaultdict(lambda: defaultdict(int))
        wins_age = defaultdict(lambda: defaultdict(int)); matches_age = defaultdict(lambda: defaultdict(int))
        by_cat = defaultdict(list)
        for i in ideas: by_cat[i["cat"]].append(i)
        for p in personas:
            ag = age_group(p["age"])
            for cat, cat_ideas in by_cat.items():
                w = WEIGHTS[cat]
                for _ in range(N_PAIRS):
                    a, b = rng.sample(cat_ideas, 2)
                    da, db = dims(a, a["base"], a["tags"], p, rng), dims(b, b["base"], b["tags"], p, rng)
                    sa, sb = score(da, w), score(db, w)
                    winner, loser = (a, b) if sa >= sb else (b, a)
                    ea = 1 / (1 + 10 ** ((elo[b["id"]] - elo[a["id"]]) / 400))
                    sc = 1 if sa >= sb else 0
                    elo[a["id"]] += K * (sc - ea); elo[b["id"]] += K * ((1 - sc) - (1 - ea))
                    wins[winner["id"]] += 1
                    matches[a["id"]] += 1; matches[b["id"]] += 1
                    wins_age[winner["id"]][ag] += 1
                    matches_age[a["id"]][ag] += 1; matches_age[b["id"]][ag] += 1
                    contribs = {k: w[k] * (da[k] if winner is a else db[k]) for k in w}
                    win_dim[winner["id"]][max(contribs, key=contribs.get)] += 1
        seed_rank = {}
        for i in ideas:
            seed_rank[i["id"]] = (
                sorted([x["id"] for x in ideas if x["cat"] == i["cat"]], key=lambda z: -elo[z]).index(i["id"]) + 1,
                elo[i["id"]],
                wins[i["id"]] / matches[i["id"]] if matches[i["id"]] else 0,
                {d: win_dim[i["id"]][d] / max(1, wins[i["id"]]) for d in WEIGHTS[i["cat"]]},
                {g: (wins_age[i["id"]][g] / matches_age[i["id"]][g] if matches_age[i["id"]][g] else 0)
                     for g in ["9–15","16–29","30–49","50–65"]})
        all_results.append(seed_rank)
    final = []
    for i in ideas:
        elos = [r[i["id"]][1] for r in all_results]
        ranks = [r[i["id"]][0] for r in all_results]
        final.append(dict(idea=i, elo=statistics.mean(elos), rank_range=(min(ranks), max(ranks)),
            winq=statistics.mean(r[i["id"]][2] for r in all_results),
            dimq={d: statistics.mean(r[i["id"]][3][d] for r in all_results) for d in WEIGHTS[i["cat"]]},
            ageq={g: statistics.mean(r[i["id"]][4][g] for r in all_results) for g in ["9–15","16–29","30–49","50–65"]}))
    for cat in ["LH","MG","AR"]:
        for n, f in enumerate(sorted([x for x in final if x["idea"]["cat"] == cat], key=lambda x: -x["elo"]), 1):
            f["rank"] = n
    return ideas, personas, final

if __name__ == "__main__":
    ideas, personas, final = main()
    with open("personas.md","w",encoding="utf-8") as f:
        f.write("| Nr | Name | Alter | G | Ort | Tätigkeit | Haushalt | Gerät | Interessen | Gaming | Tech |\n|---|---|---|---|---|---|---|---|---|---|---|\n")
        for p in personas:
            f.write(f"| {p['nr']} | {p['name']} | {p['age']} | {p['gender']} | {p['place']} | {p['job']} | {p['household']} | {p['device']} | {', '.join(p['interests'])} | {p['gaming']} | {p['tech']} |\n")
    with open("grundwerte.csv","w",newline="",encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["ID","Kategorie","App","Spass","Nutzen","Erster_Eindruck","Wiederkommen","Tags","Gibt_es_schon"])
        for i in ideas:
            w.writerow([i["id"], i["cat"], i["app"], *i["base"], ";".join(i["tags"]),
                "Ja" if i["exists"].startswith("Ja") else ("Ähnlich" if i["exists"].startswith("Ähnlich") else "–")])
    with open("ranking.csv","w",newline="",encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Kategorie","Rang","ID","App","Elo","Siegquote","Rang_Spannweite",
            "WQ_Spass","WQ_Nuetzlich","WQ_Wiederkommen","WQ_Wuerde_nutzen","WQ_Erster_Eindruck",
            "WQ_9_15","WQ_16_29","WQ_30_49","WQ_50_65"])
        for cat in ["LH","MG","AR"]:
            for x in sorted([x for x in final if x["idea"]["cat"]==cat], key=lambda x: x["rank"]):
                i = x["idea"]
                w.writerow([cat, x["rank"], i["id"], i["app"], round(x["elo"],1), round(x["winq"],3),
                    f"{x['rank_range'][0]}–{x['rank_range'][1]}",
                    *[round(x["dimq"][d],3) for d in ["spass","nutz","ret","use","first"]],
                    *[round(x["ageq"][g],3) for g in ["9–15","16–29","30–49","50–65"]]])
    for cat, name in [("LH","Lifehelp"),("MG","Minigame"),("AR","Art")]:
        print(f"== {name} ==")
        for x in sorted([x for x in final if x["idea"]["cat"]==cat], key=lambda x: x["rank"])[:16]:
            print(f"{x['rank']:>3} {x['idea']['id']} {x['idea']['app']:<28} Elo {x['elo']:.0f} WQ {x['winq']:.1%} Spanne {x['rank_range'][0]}–{x['rank_range'][1]}")
