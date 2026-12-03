# Faculty Grand Prix

A deliberately playful retro arcade racing game for a staff audience. The player selects a racer, sees a convincing racing introduction, and discovers a unique animated comedy scene instead of a conventional race.

## Visual direction

The approved direction is chunky 16-bit pixel art, saturated arcade colours, bitmap typography, checkerboard accents, a CRT-inspired frame, tropical race circuit, heroic selection portraits, a large selected-racer profile and fictional racing statistics. Millie and Syaza share a portrait with a coffee each; Syaza's dark blue hijab and teal racing outfit distinguish her from Kaifa's light lavender hijab and pink outfit.

The final 16-entry, 4-by-4 concept is approved, including Stephen Prince (The Rust Rocket). Preserve the visual treatment and keep the selected-racer detail panel on desktop. The final selection screen is an interactive UI assembled from independent assets, not a flattened screenshot.

The exact approved PNG was uploaded to the repository root and has been relocated without alteration to [`docs/concept-art/racer-select-approved.png`](docs/concept-art/racer-select-approved.png) in PR00. The original Git blob and SHA-256 are tracked by the asset manifest and CI. Its [asset manifest](docs/concept-art/README.md) records original dimensions, bytes, provenance and SHA-256. Do not commit original staff photographs or staff records. This is a public repository; review audience and consent before deployment.

## Next step — PR00: Project foundation

- Establish TypeScript/Vite, reproducible npm scripts, GitHub Actions, and responsive pixel-art presentation.
- Create a state machine for title, racer selection, introduction, countdown, animated scene, result and return.
- Support 16 stable selectable entries (17 people, including the two-person entry), independent deterministic animation timelines, layered sprite and prop motion, camera cuts, sound cues, replay and reset.
- Establish asset provenance, keyboard/touch controls, reduced-motion handling, audio mute and browser QA at 1440×900, 1280×720, 1024×768, 844×390 and 390×844.
- Create persistent DEVELOPMENT_STATUS.md and acceptance documentation. Implement foundation and neutral test fixtures only. Plan PR01 (title screen and opening cinematic) after acceptance.

Character jokes are fictional and affectionate, and should not appear in player-facing menus or marketing before the cutscenes.
