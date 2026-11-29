# 100 candidates

Every candidate is scoped so a **day-1 MVP/PoC fits into ≤2h of prompting**: one screen, one core loop, and no backend unless a free public API covers it.

**Tech tags**: `web` plain browser · `api` public API · `cam` camera · `mic` microphone · `motion` device sensors · `ml` in-browser model (MediaPipe/Tesseract) · `phys` physics engine · `3d` three.js · `print` printable/plottable output · `llm` optional LLM call (an MVP must work without one, or the key handling has to stay trivial)

**Risk**: candidates tagged `cam`, `ml`, `3d`, `phys` or multi-device are best kept for weekends.

---

## 🧭 Life (34)

| # | Name | Pitch | Day-1 MVP | Tech |
|---|---|---|---|---|
| L01 | **Leave Now** | Countdown to when you must leave the house to catch your tram/train | Pick a stop, set walking minutes; uses Swiss transport.opendata.ch stationboard | api |
| L02 | **Fridge Roulette** | Type what's in the fridge, get the recipes that need the fewest extra ingredients | ~50 recipes as local JSON plus a match score | web, llm |
| L03 | **Gift Ledger** | Christmas gifts per person: ideas, budget, bought/wrapped status | Per-person cards, budget bar, localStorage | web |
| L04 | **Fair Chores** | Chore wheel that rotates weekly and balances by effort points | Members + chores, deterministic fair rotation, printable week | web, print |
| L05 | **Kid Clock** | "Five more minutes" made visible: shrinking pie timer with a friendly end sound | Fullscreen canvas timer, presets | web |
| L06 | **Token Bank** | Kids earn and spend screen-time tokens, with a parent PIN | Balance, earn/spend buttons, history | web |
| L07 | **Receipt Split** | Tap each receipt item to whoever had it; handles tip and rounding | Item list, people chips, totals, shareable summary | web |
| L08 | **Meeting Meter** | A live ticker of what this meeting costs | Attendees × hourly rate, big ticking number | web |
| L09 | **Standup Writer** | Paste git log or ticket list → clean yesterday/today/blockers text | Regex grouping, copy button | web, llm |
| L10 | **Log Lens** | Paste a log, get lines clustered by template with error bursts highlighted | Simple Drain-style templating, timeline sparkline | web |
| L11 | **Cron Whisperer** | Cron/Quartz expression ↔ plain language, next 20 runs per time zone | Parser + humanizer + run list | web |
| L12 | **Leftover Countdown** | Log containers going into the fridge; they turn red before they spoil | Add item + date, colour-coded list | web |
| L13 | **Subscription Radar** | All subscriptions with monthly/yearly totals and a renewal calendar | List, totals, .ics export | web |
| L14 | **Packing Oracle** | Trip length + weather + activities → packing checklist | Rule-based list, reusable templates, Open-Meteo forecast | api |
| L15 | **Meal Week** | Drag meals onto the week, get one merged shopping list | Drag & drop grid, ingredient merge | web |
| L16 | **Finish Line** | Pages left × your reading speed → finish date and a daily target | Book cards, progress bar | web |
| L17 | **Wake Window** | "Going to bed now": the best wake-up times by sleep cycles | One button, times list | web |
| L18 | **Box Breath** | Breathing pacer with an animated shape and vibration | Box/4-7-8 patterns, haptics | web, motion |
| L19 | **Posture Ping** | Webcam notices you slouching and nudges you | MediaPipe Pose, calibrate, threshold alert | cam, ml |
| L20 | **Noise Light** | Traffic light that reacts to room volume (classroom, dinner table) | Mic level → green/yellow/red, sensitivity slider | mic |
| L21 | **QR Return** | Lost-and-found stickers: contact info lives in a QR/URL, no server | Form → printable sticker sheet | web, print |
| L22 | **ICE Wallpaper** | Generates a lock-screen wallpaper with emergency contacts | Form → PNG at phone resolution | web |
| L23 | **Birthday Radar** | Paste names + dates, see what's coming up, export to calendar | Parser, upcoming list, .ics | web |
| L24 | **Overlap** | Find meeting slots across time zones, with working hours shaded | Zone list, 24h bands, click to copy slot | web |
| L25 | **Decide** | Decision helper that asks pairwise questions and names a winner | Options + criteria, AHP-lite, result chart | web |
| L26 | **Kindness Advent** | One small good deed per day; tick it off and grow a streak | 24 cards, streak, share | web |
| L27 | **Recipe Scaler** | Paste a recipe, scale servings, convert cups ↔ grams | Ingredient parser, unit table | web |
| L28 | **Plant Pal** | Per-plant watering rhythm, "needs water today" list | Plant cards, intervals, notifications | web |
| L29 | **Habit Chain** | One-tap habits with a visible chain and a year heatmap | Habit list, heatmap | web |
| L30 | **Walk Dice** | Random walking instructions for a mini adventure ("2nd left, follow something red") | Dice roll → instruction deck | web |
| L31 | **Name Hat** | Fair random picker that remembers who already had a turn | Class/team lists, weighted draw | web |
| L32 | **Energy Curve** | Hourly energy check-in that finds your best focus hours | 1–5 taps, daily/weekly curve | web |
| L33 | **Doc Snap** | Photo of paper/whiteboard → cleaned scan + OCR text | Contrast filter + Tesseract.js, copy text | cam, ml |
| L34 | **Pantry Scan** | Scan barcodes into a pantry list with best-before dates | Camera barcode → Open Food Facts lookup | cam, api |

## 🎮 Play (33)

| # | Name | Pitch | Day-1 MVP | Tech |
|---|---|---|---|---|
| P01 | **Make 24** | Daily puzzle: combine four numbers to reach 24 (fits the theme) | Seeded daily set, solver for hints, share result | web |
| P02 | **Gift Drop** | Physics puzzle: get presents down the chimney | matter.js, 10 hand-made levels | phys |
| P03 | **Sleigh Run** | One-button endless runner with a seeded daily course | Canvas runner, local highscore | web |
| P04 | **Elf Factory** | Idle/incremental toy factory | Click → upgrades → automation, save state | web |
| P05 | **Snowball Duel** | Two players, one device: throw when the signal appears, not before | Split screen, false-start detection | web |
| P06 | **Odd Emoji** | Spot the one different emoji in a growing grid | Timer, levels, streak | web |
| P07 | **Carol Simon** | Memory sequence game using public-domain carol notes | 4 pads, WebAudio tones | web |
| P08 | **Tilt Charades** | Phone on forehead, tilt to score or skip | DeviceOrientation, word packs, round timer | motion |
| P09 | **Typing Blizzard** | Type words to melt falling snowflakes | Word list, speed ramp, WPM | web |
| P10 | **Stack the Tree** | Stack wobbly ornaments as high as you can | Physics stacking, height marker | phys |
| P11 | **Lights Out Tree** | Lights Out puzzle on a tree-shaped graph | Graph levels, move counter | web |
| P12 | **Name Maze** | A maze generated from your name; share it and race friends | Seeded generator, timer, share link | web |
| P13 | **Ghost Lap** | Top-down racer where you race your own previous lap | Recorded input replay | web |
| P14 | **Echo Dark** | Audio-only game: find the bell by stereo sound (headphones) | Panner nodes, black screen, timer | web |
| P15 | **Mix Match** | Mix paint blobs to hit a target colour | Subtractive mixing model, score by ΔE | web |
| P16 | **Life War** | Two players place cells; Conway's Game of Life decides the territory | Hot-seat placement, 100 generations, count | web |
| P17 | **Wrap It** | Pack polyominoes onto a gift-box net | Drag/rotate pieces, 10 levels | web |
| P18 | **Slingshot Orbit** | Launch a probe through gravity wells to the target | Simple n-body, aim & power | web |
| P19 | **Lockpick** | Pick a tumbler lock by sound and vibration | Hidden sweet spots, haptic feedback | motion |
| P20 | **Tiny Chess** | 5×5 minichess against a small minimax AI | Rules, AI depth 3 | web |
| P21 | **Pass the Bomb** | Party word game with a hidden timer; pass the phone | Category prompts, random fuse, boom | web |
| P22 | **Scavenger Builder** | Make QR clue cards for a treasure hunt at home | Clue editor → printable cards, scan to reveal next | print |
| P23 | **Canton Shapes** | Guess the Swiss canton from its outline | 26 GeoJSON shapes, rounds, score | web |
| P24 | **Shadow Guess** | Guess the object from its rotating shadow | three.js silhouettes, multiple choice | 3d |
| P25 | **Couch Snake** | Up to four snakes on one keyboard or gamepads | Gamepad API, shared arena | web |
| P26 | **Rhythm Tap** | Tap along to a generated beat, scored on timing | WebAudio scheduler, accuracy meter | web |
| P27 | **Word Ladder** | COLD → WARM, one letter at a time, daily ladder | Dictionary, seeded pairs, BFS hint | web |
| P28 | **60-Second Dungeon** | Dice-based roguelite: one room, one minute | Rooms deck, dice, permadeath | web |
| P29 | **Snowman Balance** | Build a snowman that has to stand for five seconds | Physics balls, wind gusts | phys |
| P30 | **Hex Claim** | Go-like territory capture on a small hex board, hot-seat | Hex grid, capture rules, scoring | web |
| P31 | **Doodle Relay** | Telephone game on one phone: draw, describe, draw... | Turn flow, canvas, reveal chain | web |
| P32 | **Fake Artist** | Social deduction drawing game on one device | Secret word, one-stroke turns, vote | web |
| P33 | **Sokoban Advent** | 24 tiny Sokoban levels, one unlocks per day | Grid engine, undo, date lock | web |

## 🎨 Art (33)

| # | Name | Pitch | Day-1 MVP | Tech |
|---|---|---|---|---|
| A01 | **Name Flake** | A unique snowflake grown from your name | Seeded hexagonal growth, SVG export for plotter/laser | web, print |
| A02 | **Voice Aurora** | Your voice paints northern lights | Mic FFT → shader curtains | mic |
| A03 | **Ugly Sweater** | Generative knit sweater with a downloadable pattern grid | Motif library, seeded layout, PNG + grid | web, print |
| A04 | **Commit Constellation** | Paste `git log` → star map; authors become constellations | Parse log, place stars by time/size, PNG | web |
| A05 | **Weather Canvas** | Today's weather painted as an abstract piece | Open-Meteo → palette, strokes, motion | api |
| A06 | **Music Box** | Draw dots on a rotating cylinder and hear it play | Canvas cylinder, WebAudio | web |
| A07 | **Line Score** | Lines you draw become a melody sequencer | Y = pitch, X = time, loop | web |
| A08 | **Stained Glass** | Photo → Voronoi stained-glass window with lead lines | Sample points, Voronoi, colour average | web |
| A09 | **Flow Paint** | Photo repainted with flow-field brush strokes | Perlin field + image colours | web |
| A10 | **ASCII Mirror** | Webcam as live ASCII/emoji art | Brightness → glyph map | cam |
| A11 | **Kaleido Cam** | Webcam kaleidoscope with snapshots | Shader mirror segments | cam |
| A12 | **Window City** | Skyline whose windows light up with your local time and season | Procedural skyline, clock-driven | web |
| A13 | **L-Forest** | Grow a forest from L-systems; share it by seed | Rules presets, sliders, share URL | web |
| A14 | **Pixel Sort** | Glitch art via pixel sorting with threshold masks | Upload, sort by hue/brightness, export | web |
| A15 | **Physics Type** | Type words; the letters fall and you knock them around | Text → bodies in matter.js | phys |
| A16 | **Paper Layers** | Layered paper-cut parallax landscapes | Noise ridges, tilt parallax, SVG layers for cutting | web, print |
| A17 | **Ink Drop** | Drop ink into water and watch it bloom | WebGL fluid sim | web |
| A18 | **Cymatics** | Chladni plate patterns driven by frequency or your mic | Mode formula, particle settle | mic |
| A19 | **Metaball Lamp** | A calm lava lamp with palette picker | Metaball shader | web |
| A20 | **Word Palette** | Mood words → colour palette with poetic names | Hash + colour rules, copy hex | web, llm |
| A21 | **Odd Clocks** | A gallery of five unusual clocks, including a Swiss-German word clock | Five canvas clocks, fullscreen | web |
| A22 | **Synced Lights** | Every phone in the room shows the same colour wave, no server | Clock-based sync, QR to join | web |
| A23 | **Shadow Puppets** | Your hands become animated creatures | MediaPipe Hands → character rig | cam, ml |
| A24 | **Emoji Mosaic** | Any photo rebuilt from emoji | Tile average colour → closest emoji | web |
| A25 | **Fireworks Composer** | Place fireworks on a timeline, play the show (NYE teaser) | Timeline editor, particle bursts, share URL | web |
| A26 | **Breathing Mandala** | A slowly breathing generative mandala | Symmetric shapes, slow easing | web |
| A27 | **Infinite Zoom** | A procedural zoom that never ends | Nested scenes, seamless scale loop | web |
| A28 | **Turtle Name** | Your name as a turtle-graphics journey | Letters → path, animated draw, SVG | web, print |
| A29 | **Cookie Cutter** | Draw a shape, get a 3D-printable cookie cutter | Outline → offset → STL export | 3d, print |
| A30 | **Plotter Card** | Generative Christmas card in single-stroke SVG | Seeded scene, pen-plotter-ready paths | print |
| A31 | **Particle Greeting** | A text greeting that dissolves into particles; send it as a link | Text sampling, particles, URL state | web |
| A32 | **Snow Globe** | Shake your phone to swirl snow over your own photo | DeviceMotion, particles, photo upload | motion |
| A33 | **Winter Drone** | An endless generative winter soundscape, no samples | WebAudio synthesis, slow evolution | web |

---

## Scoring sheet (to cut 100 → 24)

Score each 1–5 and sum (max 25). Keep about 8 per category and at most 6 weekend-only (risky) builds.

| # | Originality | Feasibility (1 day / 2h) | Wow | Usefulness / Replay | Variety fit | Total |
|---|---|---|---|---|---|---|
| | | | | | | |
