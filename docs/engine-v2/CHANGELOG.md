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
