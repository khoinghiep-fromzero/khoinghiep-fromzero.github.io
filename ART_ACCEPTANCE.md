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
