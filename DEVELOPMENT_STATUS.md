# Development status

Current work: PR00 — project foundation, branch `pr00-project-foundation`, based on main `ab800c1b9bfef27c2e0e5a6f6b16a0efa93611c9`.

Implemented on this branch: explicit screen state machine, neutral 16-entry roster, deterministic time-sampled cinematic engine and cue scheduling, original neutral procedural artwork, responsive layout, keyboard/pointer/touch controls, preference persistence and audio cleanup, unit and browser test suites, CI and original-PNG evidence manifest.

**Not accepted or merged.** Original approved PNG absent from GitHub; local file hash verified against manifest. Connector cannot access original binary bytes. Commit exact original at `docs/concept-art/racer-select-approved.png` before merge. Dependency lockfile committed. Initial CI passed 16 unit tests and build; Ubuntu 26.04 was incompatible with the original Playwright pin, corrected to Ubuntu 24.04. Refreshed direct dependency pins and Node 22.23.5 from runner resolution with zero reported npm advisories; exact-head rerun required. Generalised timeline tracks with explicit camera cut/hold and added browser storage/focus checks. At 27bba1c, 17 unit tests/build/audit passed; actual compact screenshots exposed caption occlusion and uneven letterboxing. Corrected scene viewport and caption placement; added mid-scene movement evidence and no-overlap checks. Require current-head seven captures per viewport and acceptance before merge. Check exact-head CI, inspect original screenshot pixels across all five viewports, resolve defects, record results and only then merge. PR01 not implemented.

Read `docs/PR00.md`, `docs/ACCEPTANCE.md`, `docs/ASSETS.md`, `docs/concept-art/README.md`, and the PR conversation checkpoint for the latest state.
