# Development status — PR00 accepted

## Last accepted implementation

- Repository: chriswalker-afk/mathsracer
- PR00: [PR #1](https://github.com/chriswalker-afk/mathsracer/pull/1), merged.
- Accepted head: `f70667ed5c4ee355b56258b3afc2f7ed282ff808`
- Merged implementation commit: `7bdda2b437340e5b7baf50c5fc2c8f8bb1767d02`
- Accepted and merged tree: `9e2fe1c83765e3c09a41ef8142c3084787343c39` (independently confirmed identical).
- [Final acceptance checkpoint 7369205170](https://github.com/chriswalker-afk/mathsracer/pull/1#issuecomment-7369205170)
- [Exact-head Scaffold CI 47045372771](https://github.com/chriswalker-afk/mathsracer/actions/runs/47045372771) successful.
- This handover commit changes documentation only; application, dependencies, tests, artwork and workflow are byte-identical to the accepted merged tree.

## Acceptance summary

17/17 unit tests; 20/20 browser journeys; 35/35 original PNGs retrieved, inspected and independently SHA-256/dimension verified (7 per viewport: 1440×900, 1280×720, 1024×768, 844×390, 390×844). Typecheck, Vite build and npm audit (zero vulnerabilities) passed. Artwork at docs/concept-art/racer-select-approved.png is the exact approved original, 2,668,242 bytes, SHA-256 08b92ec9b44c5edfda8a6e877aae0fac68a1e29e42f822583d8e98be0ce97265. Root upload was relocated without re-encoding.

Earlier runner incompatibility, dependency audit advisories, missing PNG and visual caption/letterbox defects were corrected and rerun. Neutral fixtures only; no final portraits, individual comedy scenes or public deployment.

## Next work

PR01 — Retro arcade visual identity, title screen and opening cinematic. **Planned, not implemented.** Read docs/PR01.md, docs/PR00.md, docs/ACCEPTANCE.md, docs/ASSETS.md, docs/concept-art/README.md and the final PR00 checkpoint. Start from current verified main. Preserve all inherited gates, and inspect actual original-resolution new visual evidence before merging. Plan PR02 only after PR01 passes.

## PR01 work in progress
Branch `pr01-arcade-identity`, based on verified main `e1b52181f4ebdc7633f66116233073f869425cc0`; main CI 47045842404 successful. Implemented original layered logical-pixel SVG assets, custom bitmap logo, animated title and rotating highlights, three-shot opening with skip/back and deterministic audio cues. Inherited neutral rehearsal and stable roster retained; inherited unit setup adapted to new opening transition. Added seven unit tests and three browser journeys per viewport plus four additional screenshot beats per viewport. Require 24 unit tests, 35 browser journeys, 55 original PNGs, asset manifest and exact-head visual acceptance before merge. No PR02 implementation or deployment.
