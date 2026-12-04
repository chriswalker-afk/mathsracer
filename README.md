# Faculty Grand Prix

A deliberately playful retro arcade racing game. The player selects a racer, sees a convincing racing introduction, and discovers a unique animated comedy scene. [Play Faculty Grand Prix](https://grandprix.mrwalkermaths.com/).

## Visual direction

The approved direction is chunky 16-bit pixel art, saturated arcade colours, bitmap typography, checkerboard accents, a CRT-inspired frame, tropical race circuit, heroic selection portraits, a large selected-racer profile and fictional racing statistics. Millie and Syaza share a portrait with a coffee each; Syaza's dark blue hijab and teal racing outfit distinguish her from Kaifa's light lavender hijab and pink outfit.

The original approved concept includes 16 entries, including Stephen Prince (The Rust Rocket). Preserve the visual treatment and keep the selected-racer detail panel on desktop. The interactive selection screen is assembled from independent assets.

The exact approved PNG was uploaded to the repository root and has been relocated without alteration to [`docs/concept-art/racer-select-approved.png`](docs/concept-art/racer-select-approved.png) in PR00. The original Git blob and SHA-256 are tracked by the asset manifest and CI. Its [asset manifest](docs/concept-art/README.md) records original dimensions, bytes, provenance and SHA-256. Do not commit original staff photographs or staff records. This is a public repository; review audience and consent before deployment.

## PR00 — Project foundation (accepted and merged)

[PR #1](https://github.com/chriswalker-afk/mathsracer/pull/1) merged at `7bdda2b437340e5b7baf50c5fc2c8f8bb1767d02`. Independent merged-tree verification confirmed exact equality with accepted head `f70667ed5c4ee355b56258b3afc2f7ed282ff808`. [Acceptance checkpoint](https://github.com/chriswalker-afk/mathsracer/pull/1#issuecomment-7369205170) records 17 unit tests, 20 browser journeys, 35 individually inspected and checksum-verified original screenshots, successful production build, original artwork checksum and zero reported npm vulnerabilities.

PR00 introduced a rehearsal with original neutral track and vehicle art.

## PR01 — Retro arcade visual identity, title screen and opening cinematic

An animated title screen and three-shot opening at Bandar Circuit lead into racer selection. See the [PR01 scope and acceptance criteria](docs/PR01.md) and the [implementation and verification record](https://github.com/chriswalker-afk/mathsracer/pull/2).

## PR02 — Racer portraits and animated selection

PR02 introduced 16 individual, transparent portraits in a 4 × 4 roster. Selecting a racer animates their card and updates the larger profile beside the roster on desktop. See the [PR02 scope and acceptance criteria](docs/PR02.md).

## PR03 — Shared race broadcast and results

Confirming a racer starts a grid introduction at Bandar Circuit, a 3–2–1 countdown and an animated race sequence with timed commentator captions. The result card shows the chosen racer and provides replay and return controls. See the [PR03 scope and acceptance criteria](docs/PR03.md).

## PR04 — Adey, Asaf and Phil

The first three racers with individual stories each get an animated cutscene and a matching result after the shared launch. See the [PR04 scenes and acceptance criteria](docs/PR04.md).

## PR05 — Paul A, Rachel B and Chris

Three more individual scenes follow the shared launch, with an overloaded expedition wagon, a delayed parts order and a passenger-seat reveal. See the [PR05 scenes and acceptance criteria](docs/PR05.md).

## PR06 — Ed, Kaifa, and Millie and Syaza

The next set adds an inflatable T. rex, a quiet garden, and an extended coffee stop. See the [PR06 scenes and acceptance criteria](docs/PR06.md).

## PR07 — Naomi, Paul G and Jances

The next set adds an international flight, a sauce spill, and a classroom derivation. See the [PR07 scenes and acceptance criteria](docs/PR07.md).

## PR08 — Rachel G, John and Rachel N

The final three planned endings add a pre-countdown podium, a car that glows from orbit, and a classroom on the grid. See the [PR08 scenes and acceptance criteria](docs/PR08.md).

## PR09 — Championship standings and awards

The title and results screens open the championship standings. Each completed individual ending adds a result to the browser's collection. Discover all 15 to unlock the awards ceremony. See the [PR09 scope and acceptance criteria](docs/PR09.md).

## PR10 — Sound, animation and comedic timing

Turn on Sound for the original arcade music, racer selection cues and result jingles. Each authored scene times its music break to the story, and the parking, dinosaur and sauce scenes hold the reaction before the punchline. See the [PR10 scope and acceptance criteria](docs/PR10.md).

## PR11 — Visual polish and production release

The title, broadcasts and results use a consistent cabinet frame. Portrait race captions have a full-width panel, more championship rows fit on phones, and compact landscape keeps the feed and controls in view. See the [PR11 scope and release verification](docs/PR11.md).

## Jabrane

Jabrane joins as the 17th selectable racer with an arcade portrait and a starting-grid karate kick. His car rolls across the line empty, and his bonus result is DNS (Did Not Start). The original 15 endings still unlock the awards.

## Local development

Use Node 22.23.5 (see .nvmrc), then:

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

See [acceptance contract](docs/ACCEPTANCE.md), [asset provenance](docs/ASSETS.md), and [development status](DEVELOPMENT_STATUS.md).
