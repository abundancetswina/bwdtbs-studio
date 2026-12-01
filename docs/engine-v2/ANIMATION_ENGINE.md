# Animation Engine 2.0 — how it works

## Audit of the existing system (1 Dec 2026)
- **Stack**: Remotion 4 (React → video), SVG drawing, Python pipeline (`pipeline/make_quick.py`) for voice timing, music, captions, assembly; Kokoro/ElevenLabs voices.
- **Characters** (`remotion/src/Toon.tsx`): one template for everyone; 7 fixed arm poses, 6 faces; random mouth flapping; idle bob/sway/blink; no legs movement (characters slide); arms are angle pairs with no elbow logic.
- **Scenes** (`Scenes*.tsx`, `Kit.tsx`): 8-second clips (240 frames) with parallax depth layers, camera push/pan, gradients for light, haze, beams, dust. 100+ clips in `public/lib`. The final video cuts between clips; the camera is baked into each clip.
- **Strongest assets**: the parallax/lighting kit (Kit.tsx: depth layers, Look3D grade, fog, beams), the scroll/caption/hook graphics in Quick.tsx, the voice + timing pipeline, the fact-check workflow.
- **Main limits**: no skeleton, no lip sync, no acting or interaction, fixed 8 s scene units, camera not driven by the story.

## New engine (src/v2)
- `Rig.tsx` — `solve()` turns a Pose + position into joint positions (also used by other characters/props for contact); `<Rig>` draws them. Legs always IK to foot targets; arms FK by angle or IK to a hand target.
- `Motion.ts` — `poseAt(frame, keys)` blends partial poses; `walk()` gives planted feet (stride = speed × cycle / 2) and a settling step; `mouthAt()` maps Rhubarb cues to mouth shapes; `blinkAt()`, `breath()`.
- `Chars.ts` — character specs + expression presets.
- Lip sync: `python3 pipeline/lipsync.py <audio> "<exact text>"` → `<audio>.lipsync.json` (cached by hash).
- Everything is a pure function of the frame number (deterministic, renders any frame alone, parallel-safe).

## Conventions
- Frame 1080×1920 at 30 fps; ground line and faces kept between y 650–1450 for captions/scrolls.
- Angles in degrees; arm angle 0 = straight down, + = raised outward; elbow + = folds inward.
- Mark any staging not stated in Scripture as "inferred staging" in the scene code/comments.
