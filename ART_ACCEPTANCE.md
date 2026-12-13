# Art-only improvement and acceptance protocol

Scope: art-refresh-preview. Do not merge or publish to main until runtime acceptance passes. Each cycle: reference analysis → compare against last accepted build → isolated paint changes → review exact diff → test new behavior and regressions → fix/retest → record acceptance evidence. If any gate fails or is not tested, do not claim release readiness.

## Protection
- Keep gameplay, save schema, storage keys, routes (including return flight), control handlers, animation timing, asset paths, object IDs and geometry unchanged for paint-only rounds.
- Prefer local material color changes and scoped CSS; no new network requests, dependencies, meshes, render loops, or asset copies. No layout, visibility, hit targets or state-style changes without separate acceptance.
- Record starting commit and blob SHA; compare main before and after. Reversible diff must reconstruct the original source exactly. Inspect actual screenshots, not just source.
- For each runtime test use a separate test profile, never real player saves. Check start/continue, save/reload/export/import, movement/camera, travel in both directions, business, inventory, UI states and animations. Compare FPS/frame time and memory on the same device and scene. Require no reproducible regression, no new errors, no degraded accessibility or visual state distinction. Test desktop Chromium, Firefox, WebKit and real iPhone Safari before release.

## Art Refresh 10 — 2026-12-13
- Commit: 223695a9bca52a1a8ed28aad5c0661d924c3e850
- Source blob before: b81e74eafbf62e42f3f8ff176815cc35e06dcf39; after: f0a06bc65ca1f32e4601eef5b0ae2eaf76c78052.
- Two local material colors (trail water and salt), six scoped CSS rules for travel/business/life-choice UI. Added 506 source characters. No new external resources.
- PASS: exact reversal, allowed CSS property check, unique source targets, persisted blob readback, main unchanged at 04038f61bee80b0d94bb8ac93970ba7653985e28.
- NOT TESTED: browser rendering, actual visual improvement, full gameplay/save regression, frame time and memory, real-device Safari, comparison to external visual references in this round.
- Acceptance: source-scope only. Release blocked pending runtime evidence. Do not merge or publish.

## Art Refresh 11 — 2026-12-13
- Commit: e0e5f7f8c23138b02648c7b5357556d95189c41c; blob before f0a06bc65ca1f32e4601eef5b0ae2eaf76c78052; after c34a86f1ecea751deb71d9823ccbefc78c9ac706.
- Reference: Nintendo's official island gardening guide (https://animalcrossing.nintendo.com/new-horizons/explore/). Adapt the landscaping/color variety principle only; no copied assets. No direct gameplay or visual screenshot comparison performed.
- 31 color slots across eight isolated code regions: flower field ground/path, decorative lights, two butterfly palettes, deer, florist interior, flower beds, picnic blankets. No geometry or animation change. Source length remains 3,102,717 characters.
- PASS: unique targets, color-only normalization across full source, exact reversal, persisted SHA readback, unchanged main commit. No added asset files or external requests.
- NOT TESTED: rendered art quality, gameplay/save behavior, FPS/RAM/GPU, browser and real iPhone Safari. Material cache effects are unmeasured.
- ACCEPTANCE: source-scope pass only, release remains blocked pending runtime tests.

## Interior palette pass — 2026-12-13
- Commit: 8024a79a9c05ede375448cf241b0fef9ded6f611; source blob before 96fb431320d5491affadc658c129d6235c67aa4c; after b143b2b75741ca09eabff2f6b387350499e5f846.
- Reference: Nintendo official Animal Crossing interior customization overview (https://www.nintendo.com/us/store/products/animal-crossing-new-horizons-switch/); apply differentiated floor/wall/furnishing palettes without copying assets. No direct gameplay or rendered visual comparison.
- 31 existing color slots across six unique regions: bakery, pottery, office, shop shell, bakery decor, shop shell decor. No changes to geometry, state, user-owned item layouts, timing, asset files or external requests in this pass.
- PASS: source length unchanged (3,103,021 characters); full-source equality after normalizing quoted hex color literals; unique region checks; persisted blob readback; main remains 04038f61bee80b0d94bb8ac93970ba7653985e28.
- NOT TESTED: browser screenshots, final visual quality, actual gameplay/save/travel/animation regression, material cache and FPS/RAM/GPU, real iPhone Safari. Release blocked; do not merge/publish.

## Terminal and market palette pass — 2026-12-13
- Art commit: 7c71de769234ecde90da1fbdb725a0e9cd313508; source blob before b143b2b75741ca09eabff2f6b387350499e5f846; after 5e6ef55d39c032744f643d2d63090e5ca40cb92b.
- Reference: Paradox Interactive Cities: Skylines Airports (https://www.paradoxinteractive.com/games/cities-skylines/add-ons/cities-skylines-airports); apply coherent transit-hub design principles, not copied assets. No direct gameplay or screenshot comparison.
- Changed 34 existing quoted hex color slots in four isolated regions: airport terminal (21), bus shelter (6), rural market stall (3), overseas market stall (4). No plane colors, runway markings, transport route/state, animation timing, geometry, asset paths or save code modified.
- PASS: full-source equality after normalizing quoted hex literals, exact reversal, 34 changed slots, source length unchanged (3,103,021 characters), persisted blob readback, unchanged main commit 04038f61bee80b0d94bb8ac93970ba7653985e28.
- NOT TESTED: rendered quality, browser startup/playthrough, both flight directions, save/load, animations, material cache effects, FPS/RAM/GPU, real iPhone Safari. Release blocked pending runtime evidence; do not merge or publish.

## Playground and outdoor fitness palette pass — 2026-12-13
- Art commit: 011c2780554db587e58848773ddc62164b06de0c; source blob before 5e6ef55d39c032744f643d2d63090e5ca40cb92b; after 0fb2578d37c2e046c668ac60581d92fe2ab88b55.
- Reference: Xbox Wire Planet Coaster 2 customization overview (https://news.xbox.com/en-us/2024/09/13/planet-coaster-2-the-diary-of-a-park-management-intern/). Apply coordinated color themes only; no copied assets or direct playthrough.
- 25 quoted color slots in three scoped regions: park28 playground/garden/plaza (16), gym30 equipment/sign and floor (4), gym30 fountain basin/water (5). Existing geometry, animation timing, interaction handlers and save code unchanged by this pass. No new external requests or assets.
- PASS: unique target regions, full-source equality after normalizing quoted six-digit hex literals, exact reversal, length unchanged (3,103,021 characters), persisted blob readback, main unchanged at 04038f61bee80b0d94bb8ac93970ba7653985e28.
- NOT TESTED: actual rendered quality, browser gameplay/save/travel/animation regression, material-cache/classification effects, FPS/RAM/GPU, real iPhone Safari. Release remains blocked; do not merge or publish.

## Night market and residential palette pass — 2026-12-13
- Art commit: a6599cc1f6faeb1a397b429883719294d6784353; source blob before 0fb2578d37c2e046c668ac60581d92fe2ab88b55; after f1d6998038a0360d024db87c6a66f783e20b7325.
- Reference: Nintendo official Happy Home Paradise overview (https://animalcrossing.nintendo.com/new-horizons/happy-home-paradise/); adapt the principle of differentiated exterior/interior themes; no copied assets or direct playthrough.
- 31 existing quoted color slots: night market lanterns, food-cart bodies/canopies, stage signage and entrance arch (11); finished garden house, townhouse, villa and headquarters facade materials (20). No construction-stage colors, geometry, animation timers, interaction handlers, routes, save code, asset paths or network requests modified.
- PASS: unique scoped regions, exact reversal of both regions, full-source equality after normalizing quoted six-digit hex literals, unchanged source length (3,103,021 characters), exact persisted readback, main unchanged at 04038f61bee80b0d94bb8ac93970ba7653985e28.
- NOT TESTED: rendered visuals/contrast, browser startup and playthrough, save/travel/construction/animation regression, FPS/RAM/GPU, material-cache effects, real iPhone Safari. Release blocked pending runtime evidence; do not merge/publish.
