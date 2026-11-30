# App-Repos

Vorlagen für die 24 App-Repositories: pro App ein Ordner mit `README.md` (Spec + Checkliste), `PROMPT.md` (fertiger Build-Prompt) und einer Platzhalter-`index.html`.

## Repos anlegen

Braucht [GitHub CLI](https://cli.github.com) mit Rechten, im Org «24times26» Repos anzulegen:

```sh
gh auth login
DRY_RUN=1 ./scripts/create-repos.sh   # Testlauf, ändert nichts
PAGES=1 ./scripts/create-repos.sh     # alle 24 anlegen und GitHub Pages einschalten
```

Bestehende Repos werden übersprungen, das Skript kann also gefahrlos mehrmals laufen. Einzelne Repos: `./scripts/create-repos.sh 01-trocken-fenster`. Die Vorlagen neu erzeugen: `python3 scripts/make_app_scaffolds.py`.

| Tür | Repo | App | Kategorie | Pages-URL (nach Aktivierung) |
|---:|---|---|---|---|
| 1 | [`01-trocken-fenster`](01-trocken-fenster/) | 🌦️ Trocken-Fenster | Lifehelp | https://24times26.github.io/01-trocken-fenster/ |
| 2 | [`02-doodle-relay`](02-doodle-relay/) | ✏️ Doodle Relay | Minigame | https://24times26.github.io/02-doodle-relay/ |
| 3 | [`03-voice-aurora`](03-voice-aurora/) | 🌌 Voice Aurora | Art | https://24times26.github.io/03-voice-aurora/ |
| 4 | [`04-leave-now`](04-leave-now/) | 🚋 Leave Now | Lifehelp | https://24times26.github.io/04-leave-now/ |
| 5 | [`05-lach-nicht`](05-lach-nicht/) | 😹 Lach nicht! | Minigame | https://24times26.github.io/05-lach-nicht/ |
| 6 | [`06-verwechsel-portraet`](06-verwechsel-portraet/) | 🧩 Verwechsel-Porträt | Art | https://24times26.github.io/06-verwechsel-portraet/ |
| 7 | [`07-muede-koch`](07-muede-koch/) | ⏲️ Müde-Koch | Lifehelp | https://24times26.github.io/07-muede-koch/ |
| 8 | [`08-alpaka-treck`](08-alpaka-treck/) | 🦙 Alpaka-Treck | Minigame | https://24times26.github.io/08-alpaka-treck/ |
| 9 | [`09-challwa`](09-challwa/) | 🐟 Challwa | Art | https://24times26.github.io/09-challwa/ |
| 10 | [`10-lama-bettzeit`](10-lama-bettzeit/) | 🛏️ Lama-Bettzeit | Lifehelp | https://24times26.github.io/10-lama-bettzeit/ |
| 11 | [`11-fake-artist`](11-fake-artist/) | 🎨 Fake Artist | Minigame | https://24times26.github.io/11-fake-artist/ |
| 12 | [`12-odd-clocks`](12-odd-clocks/) | 🕰️ Odd Clocks | Art | https://24times26.github.io/12-odd-clocks/ |
| 13 | [`13-familien-hoehenmeter`](13-familien-hoehenmeter/) | 🏔️ Familien-Höhenmeter | Lifehelp | https://24times26.github.io/13-familien-hoehenmeter/ |
| 14 | [`14-geschwister-duell`](14-geschwister-duell/) | ⚔️ Geschwister-Duell | Minigame | https://24times26.github.io/14-geschwister-duell/ |
| 15 | [`15-frost-worte`](15-frost-worte/) | ❄️ Frost-Worte | Art | https://24times26.github.io/15-frost-worte/ |
| 16 | [`16-brunnen-finder`](16-brunnen-finder/) | ⛲ Brunnen-Finder | Lifehelp | https://24times26.github.io/16-brunnen-finder/ |
| 17 | [`17-sleigh-run`](17-sleigh-run/) | 🛷 Sleigh Run | Minigame | https://24times26.github.io/17-sleigh-run/ |
| 18 | [`18-ninan`](18-ninan/) | 🔥 Ninan | Art | https://24times26.github.io/18-ninan/ |
| 19 | [`19-putz-pegel`](19-putz-pegel/) | 🧹 Putz-Pegel | Lifehelp | https://24times26.github.io/19-putz-pegel/ |
| 20 | [`20-rhythm-tap`](20-rhythm-tap/) | 🥁 Rhythm Tap | Minigame | https://24times26.github.io/20-rhythm-tap/ |
| 21 | [`21-fireworks-composer`](21-fireworks-composer/) | 🎆 Fireworks Composer | Art | https://24times26.github.io/21-fireworks-composer/ |
| 22 | [`22-aufraeum-song`](22-aufraeum-song/) | 🎵 Aufräum-Song | Lifehelp | https://24times26.github.io/22-aufraeum-song/ |
| 23 | [`23-stack-the-tree`](23-stack-the-tree/) | 🎄 Stack the Tree | Minigame | https://24times26.github.io/23-stack-the-tree/ |
| 24 | [`24-music-box`](24-music-box/) | 🎶 Music Box | Art | https://24times26.github.io/24-music-box/ |
