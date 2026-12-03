# Asset provenance

- `docs/concept-art/racer-select-approved.png`: approved AI-generated concept art; exact original binary committed; root upload relocated without modification. See its manifest. Never use staff photographs or records in the repository.
- `src/art.ts`: original procedural neutral helmet symbols and pixel-style track/car shapes for PR00 only, created for this project. They are not portraits and are not the final circuit artwork.
- `src/audio.ts`: original synthesized test tones. No external music, recordings or sound samples.
- System monospace and system sans-serif fonts only, no redistributed font files.
- Future production artwork must be independent editable assets; record origin, intended use, attribution or generation details, and asset checksum.

## PR01 original arcade assets

- `src/arcade-art.ts`: original hand-authored logical-pixel SVG asset library (custom 5×7 pixel glyphs, checkered marks, tropical skyline, dome/palm shapes, tiered grandstands, individual crowd pixels, flags, kerbs, track and three generic independently movable sports cars). All original code-based geometry, no borrowed sprites, images, fonts or photographs. Render layers are separate SVG groups, not a flattened mockup.
- `src/attract.ts`: authored deterministic looping parallax, shot staging, sprite movement and camera paint tracks.
- `src/timeline.ts`: original short three-part synthesized opening fanfare, square/triangle wave cues. `src/audio.ts` renders and cancels these cues; no external recordings or music.
- CI asset manifest records SHA-256 and size of these source assets and verifies the approved concept original. The implementation does not load the concept artwork in gameplay.
