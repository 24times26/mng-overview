"""Generates apps/NN-slug/ scaffolds (README, PROMPT, index.html) for the 24 doors.

Run: python3 scripts/make_app_scaffolds.py
Then create the repos with scripts/create-repos.sh (needs gh with org rights).
"""
import os, sys, json, re, datetime, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "sim"))
import kalender as K            # re-generates KALENDER.md / APP-SPECS.md / apps.json (idempotent)
from app_specs import SPECS
ORG = "24times26"
WD = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"]

def slug(name):
    s = name.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss"), ("é", "e"), ("'", "")):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def tech_hint(tech):
    h = []
    if "api" in tech: h.append("Öffentliche APIs direkt per `fetch` aus dem Browser (kein eigener Server).")
    if "gps" in tech: h.append("Standort mit `navigator.geolocation`; sauber reagieren, wenn die Freigabe fehlt.")
    if "cam" in tech: h.append("Kamera mit `getUserMedia`; nichts hochladen, alles bleibt auf dem Gerät.")
    if "ml" in tech: h.append("MediaPipe Tasks Vision per CDN; Ladezustand anzeigen, solange das Modell lädt.")
    if "mic" in tech: h.append("Mikrofon mit `getUserMedia` + Web Audio `AnalyserNode`; Start erst nach Tippen (Autoplay-Regeln).")
    if "motion" in tech: h.append("Bewegungssensoren: auf iOS vorher `DeviceMotionEvent.requestPermission()` per Tippen.")
    if "phys" in tech: h.append("Physik mit matter.js per CDN.")
    return h

base_index = []
apps_dir = os.path.join(ROOT, "apps"); os.makedirs(apps_dir, exist_ok=True)
for d in range(1, 25):
    k, emo, desc, why = K.DOORS[d]
    i = K.I[k]; name = i["name"]
    pitch, mvp, done, targets = SPECS[k]
    repo = f"{d:02d}-{slug(name)}"
    dt = datetime.date(2026, 12, d)
    date_de = f"{WD[dt.weekday()]}, {d}. Dezember 2026"
    s = K.SIM.get(k); sim = f"{s[0]}% {s[1]}" if s else "–"
    spec, risk = K.SP.get(k, ("", ""))
    path = os.path.join(apps_dir, repo); os.makedirs(path, exist_ok=True)
    pages = f"https://{ORG}.github.io/{repo}/"
    # README
    R = [f"# {emo} {name}", "",
         f"**Tür {d}** im App-Adventskalender [24times26](https://github.com/{ORG}/mng-overview) · {date_de} · {i['cat']}", "",
         f"> {pitch}", "",
         "## MVP / PoC", ""] + [f"- [ ] {m}" for m in mvp] + ["", f"**Fertig, wenn** {done}", "",
         "## Optionale Ziel-Funktionen", ""] + [f"- [ ] {t}" for t in targets] + ["",
         "## Rahmen", "",
         "- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser",
         "- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server",
         f"- Max. 2h aktives Prompting · geschätzt {i['effort_h']:g}h",
         f"- Technik: {', '.join(i['tech'])}" + (f" · Risiko: {risk}" if risk and risk != '–' else ""),
         f"- Ähnlichster bekannter Titel: {sim}", "",
         "## Bauen", "",
         "Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.", "",
         "## Log", "",
         "- Modell(e):", "- Aktive Prompting-Zeit:", "- Von Hand korrigiert:", "- Bester Prompt:", f"- Link: {pages}", ""]
    open(os.path.join(path, "README.md"), "w").write("\n".join(R))
    # PROMPT
    th = tech_hint(i["tech"])
    P = [f"Baue die Web-App «{name}» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).", "",
         f"Idee: {pitch}", "",
         "Muss (MVP):"] + [f"- {m}" for m in mvp] + ["",
         f"Fertig ist die App, wenn: {done}", "",
         "Rahmen:",
         "- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen",
         "- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)",
         "- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig",
         "- Daten nur lokal (localStorage oder URL-Parameter)",
         "- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt"] + [f"- {h}" for h in th] + ["",
         "Nicht bauen (kommt später): " + "; ".join(targets) + ".", "",
         "Gib nur den kompletten Inhalt der `index.html` aus."]
    open(os.path.join(path, "PROMPT.md"), "w").write("\n".join(P) + "\n")
    # placeholder index.html
    H = f"""<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(name)} · Tür {d}</title>
<style>
  body {{ margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; color: #e2e8f0;
         font-family: system-ui, -apple-system, sans-serif; text-align: center; padding: 24px; box-sizing: border-box; }}
  .logo {{ font-size: 72px; }}
  h1 {{ margin: 8px 0; }}
  p {{ max-width: 32rem; line-height: 1.5; color: #94a3b8; }}
  a {{ color: #fbbf24; }}
</style>
</head>
<body>
<main>
  <div class="logo">{emo}</div>
  <h1>{html.escape(name)}</h1>
  <p>{html.escape(pitch)}</p>
  <p>Tür {d} öffnet am {d}. Dezember. · <a href="https://github.com/{ORG}/mng-overview">24times26</a></p>
</main>
</body>
</html>
"""
    ip = os.path.join(path, "index.html")
    if not os.path.exists(ip) or "öffnet am" in open(ip).read():   # keep an already built app
        open(ip, "w").write(H)
    open(os.path.join(path, ".repo-description"), "w").write(f"Tür {d} · {i['cat']} · {pitch}\n")
    base_index.append((d, repo, name, emo, i["cat"], pages))
L = ["# App-Repos", "", "Vorlagen für die 24 App-Repositories. `scripts/create-repos.sh` legt daraus im GitHub-Org «24times26» je ein Repo an.", "",
     "| Tür | Repo | App | Kategorie | Pages-URL (nach Aktivierung) |", "|---:|---|---|---|---|"]
for d, repo, name, emo, cat, pages in base_index:
    L.append(f"| {d} | [`{repo}`]({repo}/) | {emo} {name} | {cat} | {pages} |")
open(os.path.join(apps_dir, "README.md"), "w").write("\n".join(L) + "\n")
print("\n".join(r for _, r, *_ in base_index))
