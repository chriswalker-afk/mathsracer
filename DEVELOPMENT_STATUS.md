# Development status

## PR11 — Visual polish and production release

The cabinet has a framed title panel, matching broadcast headings, wider portrait captions and a taller mobile standings list. See the [PR11 release record](docs/PR11.md) and [production site](https://grandprix.mrwalkermaths.com/).

## PR10 — Sound, animation and comedic timing

The sound preference now enables original arcade music, roster feedback, score breaks and result jingles. New holds give the parking, dinosaur and sauce scenes time to set up their punchlines. See the [PR10 scope and acceptance criteria](docs/PR10.md).

## PR09 — Championship standings and awards

The standings record completed individual endings and show the remaining racers. Collect all 15 to unlock the animated awards ceremony. See the [PR09 scope and acceptance criteria](docs/PR09.md).

## PR08 — Rachel G, John and Rachel N

Rachel G wins before the countdown, John brings on a race suspension, and Rachel N uses the start lights for a lesson. These scenes complete the fifteen planned individual endings. See the [PR08 scenes and acceptance criteria](docs/PR08.md).

## PR07 — Naomi, Paul G and Jances

The flight, sauce spill and classroom lesson play after the shared launch and lead to their own DNS results. See the [PR07 scenes and acceptance criteria](docs/PR07.md).

## PR06 — Ed, Kaifa, and Millie and Syaza

The inflatable costume, garden retreat and coffee stop play after the shared launch and end with their own DNS results. See the [PR06 scenes and acceptance criteria](docs/PR06.md).

## PR05 — Paul A, Rachel B and Chris

The expedition overload, parts delay and passenger-seat scenes follow the shared launch and end with their own results. See the [PR05 scenes and acceptance criteria](docs/PR05.md).

## PR04 — Adey, Asaf and Phil

The first three individual scenes follow the shared launch and end with their own race results. See the [PR04 scenes and acceptance criteria](docs/PR04.md).

## PR03 — Shared race broadcast and results

The confirmed racer takes the grid at Bandar Circuit. The broadcast includes their portrait and car colours, timed commentator captions, start lights, opt-in synthesized audio and a results card. See the [PR03 scope and acceptance criteria](docs/PR03.md).

## PR02 — Racer portraits and animated selection

The selection screen has 16 independent portraits, a responsive 4 × 4 roster, a featured profile with fictional stats, and a Bandar Circuit preview. The portrait motion follows the game's motion preference. See the [PR02 scope](docs/PR02.md) and the [implementation and acceptance record](https://github.com/chriswalker-afk/mathsracer/pull/3).

## PR01 — Retro arcade visual identity, title screen and opening cinematic

[PR #2](https://github.com/chriswalker-afk/mathsracer/pull/2) records the verified commit, CI run and visual acceptance evidence. PR01 introduces original layered pixel art, a custom bitmap logo, an animated title screen and a three-shot opening with synthesized audio and skip and back controls. In compact landscape, the opening sizes its artwork and commentary to keep the cabinet controls visible. See the [PR01 scope](docs/PR01.md) and [acceptance contract](docs/ACCEPTANCE.md).

## PR00 — Accepted foundation

- Repository: chriswalker-afk/mathsracer
- PR00: [PR #1](https://github.com/chriswalker-afk/mathsracer/pull/1), merged.
- Accepted head: `f70667ed5c4ee355b56258b3afc2f7ed282ff808`
- Merged implementation commit: `7bdda2b437340e5b7baf50c5fc2c8f8bb1767d02`
- Accepted and merged tree: `9e2fe1c83765e3c09a41ef8142c3084787343c39` (independently confirmed identical).
- [Final acceptance checkpoint 7369205170](https://github.com/chriswalker-afk/mathsracer/pull/1#issuecomment-7369205170)
- [Exact-head Scaffold CI 47045372771](https://github.com/chriswalker-afk/mathsracer/actions/runs/47045372771) successful.
- The PR00 handover changed documentation only. The application, dependencies, tests, artwork and workflow matched the accepted merged tree.

### PR00 acceptance summary

17/17 unit tests; 20/20 browser journeys; 35/35 original PNGs retrieved, inspected and independently SHA-256/dimension verified (7 per viewport: 1440×900, 1280×720, 1024×768, 844×390, 390×844). Typecheck, Vite build and npm audit (zero vulnerabilities) passed. Artwork at docs/concept-art/racer-select-approved.png is the exact approved original, 2,668,242 bytes, SHA-256 08b92ec9b44c5edfda8a6e877aae0fac68a1e29e42f822583d8e98be0ce97265. Root upload was relocated without re-encoding.

Earlier runner incompatibility, dependency audit advisories, missing PNG and visual caption/letterbox defects were corrected and rerun. Neutral fixtures only; no final portraits, individual comedy scenes or public deployment.
