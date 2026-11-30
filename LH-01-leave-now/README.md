# LH-01 · Leave Now

A countdown to when you must leave the house to catch your tram or train, for people in Swiss cities who are always running late. One screen, one number, a background colour that gets louder as time runs out, and a verdict that ranges from "Plenty of time." to "Pray. It's Switzerland. It won't be late."

**Open:** `index.html` in a browser, or via GitHub Pages. It's a single self-contained file with the fonts embedded.

## What it does

- Pick your stop manually, or use **Nearby** (needs https): it finds the closest stops and estimates the walking time.
- Optional **destination**: only shows connections that actually get you there. That solves stops with many lines and directions. Without a destination, you can filter by line or direction.
- Three speeds decide the state, from leaving now: walk (plus a shoe buffer), run (walk ÷ 1.7), full sprint (walk ÷ 3).

| State | When | Colour |
| --- | --- | --- |
| Plenty of time. | more than 10 min until you must leave | paper |
| You're fine. | 5–10 min | cobalt |
| Shoes. Now. | 2–5 min | brass |
| Leave. Now. | under 2 min ("Still fine." in the last 60 s) | vermilion |
| Run. | only a jog makes it | Swiss red |
| Full sprint. | only an all-out sprint makes it | ink / vermilion |
| Pray. | not even a sprint, but it hasn't left: needs a delay | night / brass |
| Gone. | missed it | ink |

Live data comes from the free [transport.opendata.ch](https://transport.opendata.ch) API (stationboard, connections, locations), refreshed every 45 s and including delays. Settings are saved in the browser.

## Zuricc

The app's own typeface, a Helvetica-style grotesk derived from **Inter Tight** (SIL Open Font License 1.1, see `fonts/OFL.txt`):

- full stops, colons and the dots of ! and ? are **diamonds**; i and j keep **square** dots
- apostrophes and commas are **slanted bars**
- **tabular figures** by default, so the clock never jitters
- **Zuricc Display** adds a **split-flap cut** through the middle of every glyph (used for the clock digits only)

The clock's colon is two CSS squares that rest as diamonds and turn 45° every 10 s (every second when it's urgent).

As an OFL derivative, Zuricc may be shared, bundled and sold *with* software, but not sold on its own, and it must stay under the OFL.

## Files

```
index.html          the built app (open this)
src/app.html        source, with font placeholders
src/build.py        embeds fonts/ into index.html: python3 src/build.py
fonts/              Zuricc (400, 500, 700, 900), Zuricc Display (900), OFL.txt
tools/make_zuricc.py  builds Zuricc from Inter Tight (needs fonttools, brotli, skia-pathops)
```

Rebuild the fonts from `@fontsource/inter-tight` (`npm pack @fontsource/inter-tight`):

```
python3 tools/make_zuricc.py <inter-tight-latin-900-normal.woff2> fonts/Zuricc-Black.woff2 Black
python3 tools/make_zuricc.py <inter-tight-latin-900-normal.woff2> fonts/ZuriccDisplay-Black.woff2 Black display
```

## Log

- Category: 🧭 Life
- One-liner: A split-flap countdown to the moment you must leave, with opinions about your lateness.
- Models / tools used: Claude Opus 5.5 (claude.ai)
- Prompting time (active): _to fill in_
- Hand fixes needed: none so far
- Best prompt (the one that unlocked it): _to fill in_
- What I'd do differently: _to fill in_
- Link: _GitHub Pages link once enabled_

Not affiliated with SBB, VBZ or any transport operator.
