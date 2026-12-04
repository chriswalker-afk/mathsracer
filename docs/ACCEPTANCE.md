# Acceptance contract

Do not merge unless every applicable gate is verified at the exact PR head.

1. Approved original concept PNG present and SHA-256 matches the manifest; original staff photos and records excluded.
2. Pinned Node and committed npm lockfile; clean npm ci, no high or critical npm audit advisories, unit tests, typecheck and production build.
3. 17 stable roster entries, 18 individuals, fictional stats and a spoiler-free selection screen.
4. Explicit screen transitions, invalid-event protection, stale callback protection, deterministic timeline, cancellation, replay, independent preferences, sound cleanup.
5. Keyboard navigation and focus, pointer and touch selection, reduced motion, mute, storage recovery. No console errors, unintentional viewport overflow, caption/car overlap, or clipped camera art.
6. Run all browser tests at 1440×900, 1280×720, 1024×768, 844×390 and 390×844. Retain every capture required by `scripts/evidence.mjs` at each viewport. Verify dimensions and checksums and inspect the original images, with particular attention to compact landscape and portrait. Log refinements and repeat the affected checks on the updated head.
7. Record workflow run and per-viewport results, visual acceptance and persistent handover. Never mark a gate as passed using only a plan, screenshot filename, or an earlier head.
8. No public deployment or character cutscene implementation in PR00. Plan PR01 after acceptance.

## PR01 additional gates
- Preserve all 17 inherited unit assertions and 20 browser journeys; start now transitions via the opening. Validate explicit opening skip/back/replay, stale callbacks, automatic focus restoration, reduced-motion static shots, and sound opt-in/mute/cleanup.
- Original asset provenance and exact-head SHA-256 manifest. Verify actual animation via distinct sampled transforms and mid-scene captures; no text covering cars, no unwanted clipping or scroll, no character spoilers. Inspect all 55 actual original PNGs at exact head. No production deployment or PR02 implementation.

## PR02 additional gates

- Retain all 24 inherited unit tests and 35 inherited browser journeys. Run the added motion journey at every viewport. Verify all 16 portrait files load, each entry has a distinct asset, and the selected card and profile show the same portrait. Check that names wrap at word boundaries.
- Check the selection motion at distinct frames and confirm that reduced motion disables it for both portraits. Retain native keyboard focus and pointer and touch activation.
- Keep the original roster capture with Stephen selected. Add captures with Kaifa and with Millie and Syaza selected. Review all 65 originals and verify the portrait manifest at the exact PR head.

## PR03 additional gates

- Run 28 unit tests and 50 browser journeys. Confirm the chosen portrait, name and car palette carry through the race, and the same racer is available on replay and return.
- Verify the 3–2–1–GO sequence, commentated shots, readable start lights, camera and car movement, and static reduced-motion shots. Check that the selected car fits the camera and that the lights stay clear of the cars.
- Check race audio opt-in, mute and cancellation for both the crowd and engine sources. Verify the results card and its replay, roster and title controls.
- Review all 85 originals at the exact PR head. Add the second grid shot, the remaining two countdown numbers and the finish shot across all sizes.

## PR04 additional gates

- Run 33 unit tests and 70 browser journeys. Verify that the selection and launch stay spoiler-free, and that Adey, Asaf and Phil play after the launch with their own results and matching portraits.
- Check the closing gap and scooter, the splash and gecko horn, and the clock, time lapse and lights-off cue. Verify moving layers in full motion, a held frame for each reduced-motion beat, and cancellation and replay through the shared clock.
- Review all 130 original captures at the exact PR head. Include the action, punchline and result for each of the three racers at each supported size.

## PR05 additional gates

- Run 36 unit tests and 90 browser journeys. Verify the progressive suspension and final load, the falling part and delayed order, and the blurred cockpit and passenger reveal. Confirm that each result carries the matching portrait and outcome.
- Check that the blur stays in the circuit feed, the reduced-motion scenes show readable held poses, and the audio and timeline still stop when play is cancelled.
- Review all 175 original captures at the exact PR head, including each new action, punchline and result at every supported size.

## PR06 additional gates

- Run 39 unit tests and 110 browser journeys. Verify Ed's three attempts, the trapped tail and deflation, Kaifa's garden pan and switch from notifications to birdsong, and the duo's escape and second coffee order.
- Check that the three scenes keep their DNS results and matching portraits, with Millie and Syaza as one roster entry. Confirm the camera and prop motion stay inside the feed and that reduced motion holds each story beat.
- Review all 220 originals at the exact PR head. Include the action, punchline and result for each scene at every supported size.

## PR07 additional gates

- Run 42 unit tests and 130 browser journeys. Verify Naomi's flight, postcard and failed return route, Paul G's cleanup, spill and barrier, and Jances's interrupted lesson and completed derivation.
- Confirm that each result shows the matching portrait and DNS outcome. Check that the flight and spills stay within the circuit feed, the call and equations remain readable with reduced motion, and cancelling a scene cannot show a stale result.
- Review all 265 originals at the exact PR head, including each action, punchline and result across all five sizes.

## PR08 additional gates

- Run 46 unit tests and 155 browser journeys. Verify the empty grid slot, lap record and podium for Rachel G, the exposure changes and satellite shot for John, and the queue, classroom and learning lights for Rachel N.
- Verify Rachel G is the only authored first-place winner and reaches the podium before any start signal. Check her replay and cancellation, John's suspension and feed-only orange wash, and Rachel N's DNS and labeled learning signals.
- Review all 310 original captures at the exact PR head. Include the action, punchline and result of each new scene at every supported size.

## PR09 additional gates

- Run 51 unit tests and 175 browser journeys. Discover every authored ending through the normal result flow. Verify unique records across replay and reload, safe cancellation, storage fallback, and the eligibility of 15 authored scenes in the 16-entry roster.
- Verify the empty, partial and complete standings, matching results, the recorded lap time, scroll and keyboard navigation, and focus returning to the control that opened the standings. Keep the title and racer selection free of ending details.
- Verify the awards control appears at 15 of 15. Play the solo podium reveal and final announcement, hold the closing caption, replay and cancel, and check the reduced-motion poses and sound preference.
- Review all 335 original captures at the exact PR head, including the three standings states, podium reveal and award announcement at every supported size.

## PR10 additional gates

- Run 55 unit tests and 185 browser journeys. Verify score looping, the sound preference, roster feedback, muted or hidden audio cleanup, and cue timing during skipped frames. Verify the scratch at a problem reveal and the distinct failure and victory phrases.
- Check that all 15 authored scenes have a score break, with the garden transition and early winner keeping their own sound. Verify the held parking gap, trapped costume and settled spill before their respective punchlines, and retain the reduced-motion poses, results and collection progress.
- Review all 350 original captures at the exact PR head, including each of the three pauses at all five supported sizes.

## PR11 additional gates

- Run 57 unit tests and 195 browser journeys. Review the 370 original captures at the exact PR head, from the title and opening through all racer scenes, results, standings and awards.
- Verify that the portrait captions have their own full-width rows and the completed standings show at least six results at 390×844. Verify that the 14-ending standings fit with both panels visible. Check the compact landscape feed, commentary and controls together at 844×390.
- Release the verified merged build at the [production URL](https://grandprix.mrwalkermaths.com/). Verify the title, browser icon, script, styles and game entry point in a signed-out session.

## Scene character sprites

- Verify the 24 × 24 scene sprites load for each character and the commentary and results reuse their selection portraits. Inspect the runners, cockpit seats, gardener, classroom, café, postcard and both podium shots for scale and layering at all five sizes.
- Review 375 original captures at the exact PR head, including Naomi's postcard. Check the moving and held reduced-motion poses of the updated scenes.

## Asaf's phone cutscene

- Check the close-up of the phone and the moving thumb and screen. Verify that Asaf raises the phone during the splash and keeps scrolling through the horn. Check the recap and DNF, and verify that reduced motion holds the phone pose at each beat.
- Review 380 original captures at the exact PR head, including Asaf's phone close-up at each supported size.

## Jabrane's karate kick

- Verify Jabrane's portrait in selection, commentary and results. Check pointer, touch and keyboard selection, including wrap around the last row.
- Check the kick, the empty car crossing the line, the bow, the reduced-motion poses and the bonus DNS result. Verify the 15-ending awards unlock with existing records.
- Review 400 original captures at the exact PR head, including Jabrane's selection, kick, bow and result at all five sizes.
