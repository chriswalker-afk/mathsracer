# Asset provenance

- `docs/concept-art/racer-select-approved.png`: approved AI-generated concept art; exact original binary committed; root upload relocated without modification. See its manifest. Never use staff photographs or records in the repository.
- `src/audio.ts` synthesizes the game's sound using Web Audio.
- System monospace and system sans-serif fonts only, no redistributed font files.
- Future production artwork must be independent editable assets; record origin, intended use, attribution or generation details, and asset checksum.

## PR01 original arcade assets

- `src/arcade-art.ts`: original hand-authored logical-pixel SVG asset library (custom 5×7 pixel glyphs, checkered marks, tropical skyline, dome/palm shapes, tiered grandstands, individual crowd pixels, flags, kerbs, track and three generic independently movable sports cars). All original code-based geometry, no borrowed sprites, images, fonts or photographs. Render layers are separate SVG groups, not a flattened mockup.
- `src/attract.ts`: authored deterministic looping parallax, shot staging, sprite movement and camera paint tracks.
- `src/timeline.ts`: original short three-part synthesized opening fanfare, square/triangle wave cues. `src/audio.ts` renders and cancels these cues; no external recordings or music.
- CI asset manifest records SHA-256 and size of these source assets and verifies the approved concept original. The implementation does not load the concept artwork in gameplay.

## PR02 racer portraits

- PR02 added 16 separate transparent sprites to `src/portraits`, named by their stable roster IDs. The portraits were generated with OpenAI ImageGen using the approved racer selection concept as the visual reference. The generated atlas was split into individual crops and prepared with hard alpha edges and nearest-neighbor scaling for the game.
- `millie-syaza.png` is the shared portrait. Millie and Syaza each hold a coffee. Syaza wears a navy hijab and teal outfit, and Kaifa wears a light lavender hijab and pink outfit.
- The card and the profile reuse the same sprite. The circuit preview reuses the original Bandar Circuit layers. `scripts/assets.mjs` records the byte size and SHA-256 of every portrait alongside the inherited asset manifest.

## PR03 race broadcast

- The race feed reuses the original circuit layers and racer sprites. The featured car uses the selected racer's roster colour, and CSS and HTML render the countdown lights and result card.
- `src/race.ts` stages the race camera and moving cars. `src/timeline.ts` supplies the caption timing, pitch sweeps, filtered crowd noise and arcade cues.

## PR04 individual scenes

- The original parking lot, vehicles, scooter, aquamarine coupe, wave, geckos, clock, caretaker and track props are hand-authored logical-pixel SVG layers under `src/scenes`. The two grid scenes reuse the original circuit artwork, and driver sprites reuse the accepted Asaf and Phil portraits.
- Each scene's source contains its motion, reduced-motion poses and original Web Audio cues. The CI asset manifest records these sources alongside the inherited artwork and portraits.

## PR05 individual scenes

- Paul A's wagon, roof cargo and suspension, Rachel B's service bay and parts desk, and Chris's cockpit, spectacles, map and passenger view are hand-authored logical-pixel SVG layers. The scenes reuse the original circuit, car geometry and accepted portraits where applicable.
- The scene sources under `src/scenes` provide the timing, poses and synthesized cues. Chris's cockpit applies an SVG filter to the circuit view.

## PR06 individual scenes

- Ed's inflatable costume and door, Kaifa's garden and reading nook, and the pit camera and café for Millie and Syaza use original hand-authored logical-pixel SVG. Kaifa's reader uses her accepted portrait. Separate masks isolate each racer from the accepted shared portrait for the security footage and café.
- The scene sources define the camera movement, held poses and original synthesized sounds, including the costume squeak, phone alerts and birdsong.

## PR07 individual scenes

- Naomi's flight map and postcard, Paul G's condiments and pit crew, and Jances's classroom and chalk diagrams use original hand-authored logical-pixel SVG. The scenes reuse the accepted racer portraits, existing car geometry and Bandar Circuit backdrop.
- The three scene sources define the flight and return route, the spread of the sauce, the staged chalk work, and the associated reduced-motion poses and synthesized cues.

## PR08 individual scenes

- Rachel G's timing board and trophy, John's exposure meter and orbital view, and Rachel N's students, classroom and learning lights are original hand-authored logical-pixel SVG. The scenes reuse the Bandar Circuit backdrop, the existing car geometry and the approved racer portraits.
- The scene sources define the animated camera and prop layers, reduced-motion poses and original synthesized cues, including the distant boom, exposure ticks and classroom chimes.

## PR09 original awards assets

- `src/scenes/ceremony.ts` contains the hand-authored pixel-art awards stage, flags, spotlight, confetti and synthesized fanfare cues. It reuses Rachel G's existing podium pose, trophy and portrait from `src/scenes/rachel-g.ts` and `src/portraits/rachel-g.png`.

## PR10 original music and effects

- `src/music.ts` contains the original title and race arrangements, selection cues, record scratch and outcome phrases. The game synthesizes the bass, power chords, melody, percussion and pitch sweeps in Web Audio. The asset manifest records the score source checksum along with the scene and portrait sources.
- Adey's brake lamps and scooter stop, Ed's trapped pose and staged deflation, and the sauce crew's reaction use original SVG layers and timed sound effects.

## PR11 browser icon

- `public/favicon.png` is an original 32 × 32 pixel rendering of the cabinet's checkerboard motif. The CI asset manifest records its SHA-256 and size.

## Scene character sprites

- `src/scenes/sprites/` contains original 24 × 24 transparent PNGs drawn at the circuit artwork's pixel scale. Hair, glasses, headscarves and suit colours follow the approved portraits. Side views face the direction of travel for the footrace, exit from the car and pit-lane walk.
- The cutscenes attach sprite heads to pose-specific limbs, clothes and props. The cockpit and café layers place drivers behind their windows and cups. The podium shares its winner pose with the awards scene. The CI asset manifest records the sprite files alongside the existing selection portraits.

## Jabrane

- `src/portraits/jabrane.png` is an OpenAI ImageGen pixel-art portrait based on the supplied photo. Its matte skin shading follows the other racer portraits. It appears on the card, profile, commentary and results. The repository contains the generated artwork only.
- `src/scenes/sprites/jabrane.png` is a hand-drawn side view for the starting grid. The scene uses independently posed limbs, an original animated impact and synthesized sound cues.
