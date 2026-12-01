# Changelog — Animation Engine 2.0

## 2026-12-01 — Phase 1, session 1
- New branch `engine-v2`.
- `remotion/src/v2/Rig.tsx`: skeletal rig (pelvis, torso, neck, head, shoulders, elbows, hands, hips, knees, feet), 2-bone IK, kneel, lean, head tilt/turn, eye direction, lids, blinks, two-part brows, noses, 9 Rhubarb mouth shapes, light-side shading, contact shadows, prop carry slot.
- `remotion/src/v2/Motion.ts`: pose keyframe blending, easing (in-out, back), planted-foot walk generator with settle step, lip-sync cue lookup, deterministic blinks, breathing.
- `remotion/src/v2/Chars.ts`: Jesus and Peter specs; 10 expression presets.
- `remotion/src/v2/RigTest.tsx` + `RigTest` composition in Root.tsx: 10 s technical test (Luke 5:8–10).
- `pipeline/lipsync.py`: Rhubarb wrapper with caching.
- `remotion/public/v2test/`: test line audio (Kokoro am_fenrir) + lip-sync cues.
- Docs in `docs/engine-v2/`.

## 2026-12-01 — session 2
- Rig v2 (`Rig2.tsx`): new proportions, faces with eye whites/irises/lids, ears, noses, jaw beards + moustaches, fingered hands, draping robes, mantle/sash/belt, two-tone shading, front/3-4/profile/rear views, FK legs with automatic ground contact, IK walking, arm targets relative to the chest (`rel`).
- `Poses2.ts`: pose blending + library (stand, kneel one knee, kneel, fallen/bowed kneel, sit, bow, pray, open arms, point, talk gesture, reach, recoil).
- `Chars2.ts`: Jesus and Peter on rig v2 + face presets.
- Lab composition (`Lab.tsx`) with 13 tests.
- Fixed: head nod squared the head radius (eyes drifted off the face); fingers hidden behind palms; beards covering mouths.
- Production: topics 39–59 queued on main (separate commit).

## 2026-12-01 — session 3
- Proportions: heads ≈ 32–35 % of height (Jesus headR 72, Peter 73); lab test `proportions` measures it.
- Light model in Rig2: scene light presets (studio, day, dawn, lamp, night), form shading from shifted shape masks, rim light, ground bounce, ambient palette tint, cylinder shading for limbs and neck, soft ground shadow, facial occlusion (hairline, eye sockets).
- Acting layer `Acting.ts`: phrases/stresses from lip-sync cues, listener nods + blinks, speaker head beats, gaze, idle drift.
- `Luke5.tsx` (composition `Luke5`): 30 s draft of Luke 5:5–10 on the water: 8 shots, DOF, water reflections/ripples, boat heave/roll reacting to the catch, fish net, partners' boat; Kokoro voices + Rhubarb lip sync.
- Fixed: React key collisions (ghost trails), SVG-blur and mask-size frame corruption; `pipeline/v2_render.py` safe renderer + `pipeline/v2_scan.py` defect scanner.
- Lab: `light` (5 presets), `proportions`, `scene` uses dawn light. `remotion/lab_stills.mjs` renders lab stills.
- Docs: RENDERING_OPTIONS.md.
- Production (main): topic accuracy review; CREW.md rule "accuracy over controversy".
