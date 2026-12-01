# 24×26 — the vibecoded App Advent Calendar

This is the coordination repo for **24times26**: an advent calendar where **one new, original app opens every day from 1 to 24 December 2026**. Every app is built by prompting an AI and vibecoding, not by writing it by hand.

Each door is one small app that either **helps in everyday life**, is **a game**, or is **just art**.

## The idea

Advent calendars are about a small surprise every day. Here the surprise is software: 24 tiny, finished, usable things, each one built in a single day. The project tests how far a tight prompting budget can go, and it leaves behind a collection of small apps people actually open.

## Rules for every door

| Rule | Limit |
|---|---|
| Build time | One day, from idea to a deployed MVP/PoC |
| Prompting effort | **Max. 2 hours** of active prompting per app |
| Scope | One core interaction that works end to end. No accounts, no admin panels |
| Originality | Not a clone of a well-known app. Must have its own twist |
| Chat test | Not something a single ChatGPT prompt already handles inline. Needs live updates, sensors, state over days, real-time play, or a shareable link |
| Hosting | Runs in the browser from a link (static hosting preferred, mobile-friendly) |
| Backend | Avoided where possible (localStorage, URL state, public APIs) |
| Honesty | Log the real prompting time, model(s) used and what had to be fixed by hand |

## Categories

- 🧭 **Life**: small tools that remove a real annoyance (family, work, household, dev life)
- 🎮 **Play**: games and party toys, solo or same-device multiplayer
- 🎨 **Art**: generative, audio-visual or interactive pieces that are just nice to look at or play with

Target mix: about 8 / 8 / 8, so the calendar never gets boring.

## Process

1. **Brainstorm**: 100 candidates, cut to 63 by the chat test → [`CANDIDATES.md`](CANDIDATES.md)
   - Second track: app ideas from the word list, by Claude ([`WORDLIST-APPS.md`](WORDLIST-APPS.md)) and ChatGPT ([`ADVENT-CALENDAR-APP-IDEAS.md`](ADVENT-CALENDAR-APP-IDEAS.md))
   - **Merged and filtered (2h vibe-code, no single-prompt inline result): [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md)**, the main pool for picking the 24
   - **Ranking**: hot-or-not simulation with 50 synthetic Swiss personas → [`RANKING.md`](RANKING.md) (top 16 per category), personas in [`PERSONAS.md`](PERSONAS.md)
   - **Combined ranking** of three simulations (Claude, ChatGPT, GLM) → [`RANKING-KOMBINIERT.md`](RANKING-KOMBINIERT.md)
   - **Calendar**: 24 doors by date (alternating categories) plus a replacement list of 6 per category → [`KALENDER.md`](KALENDER.md); the website reads [`apps.json`](apps.json)
   - **Consensus**: ideas in all three top 16 / 24 / 32, plus a derived pick of 8 per category → [`KONSENS.md`](KONSENS.md)
   - **Shortlist** (combined): top 16 per category with age-group top 3 and similarity to existing titles → [`SHORTLIST.md`](SHORTLIST.md), Claude-only version in [`SHORTLIST-CLAUDE.md`](SHORTLIST-CLAUDE.md)
   - **Final pools per category** (pick 8 each): [`LIFEHELP.md`](LIFEHELP.md) · [`MINIGAME.md`](MINIGAME.md) · [`ART.md`](ART.md)
2. **Score** each candidate on originality, one-day feasibility, wow factor, usefulness and variety (1–5 each)
3. **Pick 24** and schedule them: riskier builds (camera, ML, physics, multi-device) on weekends (5/6, 12/13, 19/20 Dec), safe builds on weekdays
4. **Daily loop**: morning prompt session → ship before evening → open the door → log in the table below
5. **Retro** after 24 Dec: what worked in prompting, what didn't

## Calendar

| Door | Date | App | Category | Prompt time | Link |
|---:|---|---|---|---|---|
| 1 | Tue 1 Dec | TBD | | | |
| 2 | Wed 2 Dec | TBD | | | |
| 3 | Thu 3 Dec | TBD | | | |
| 4 | Fri 4 Dec | TBD | | | |
| 5 | Sat 5 Dec | TBD | | | |
| 6 | Sun 6 Dec | TBD | | | |
| 7 | Mon 7 Dec | TBD | | | |
| 8 | Tue 8 Dec | TBD | | | |
| 9 | Wed 9 Dec | TBD | | | |
| 10 | Thu 10 Dec | TBD | | | |
| 11 | Fri 11 Dec | TBD | | | |
| 12 | Sat 12 Dec | TBD | | | |
| 13 | Sun 13 Dec | TBD | | | |
| 14 | Mon 14 Dec | TBD | | | |
| 15 | Tue 15 Dec | TBD | | | |
| 16 | Wed 16 Dec | TBD | | | |
| 17 | Thu 17 Dec | TBD | | | |
| 18 | Fri 18 Dec | TBD | | | |
| 19 | Sat 19 Dec | TBD | | | |
| 20 | Sun 20 Dec | TBD | | | |
| 21 | Mon 21 Dec | TBD | | | |
| 22 | Tue 22 Dec | TBD | | | |
| 23 | Wed 23 Dec | TBD | | | |
| 24 | Thu 24 Dec | TBD | | | |

## Reserve prototypes

The 18 replacement apps from the reserve list in [`KALENDER.md`](KALENDER.md) have reachable prototypes (single `index.html`, served via GitHub Pages) under [`reserve/`](reserve/) — overview: <https://24times26.github.io/mng-overview/reserve/>

## Per-app log (copy for each door)

```md
### Door N: <App name>
- Category:
- One-liner:
- Models / tools used:
- Prompting time (active):
- Hand fixes needed:
- Best prompt (the one that unlocked it):
- What I'd do differently:
- Link:
```
