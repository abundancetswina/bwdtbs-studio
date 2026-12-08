# KA lighting system (v3)

## Engine
Three.js inside Remotion (`@remotion/three`). The scene components are `World` in `Kit3D.tsx`, with sky presets passed as a `Sky` object:
- A directional sun with a PCF soft shadow map (2048²).
- A hemisphere ambient light (sky to ground colour).
- Distance fog for atmospheric perspective.
- ACES filmic tone mapping.
- A frame grade on top: CSS contrast 1.12 and saturation 1.10–1.15, plus a vignette.

## Presets
| Preset | Sun position | Sun colour / intensity | Ambient | Fog | Use |
|---|---|---|---|---|---|
| DAY (ka3/Proof3) | high, upper left [-9,15,9] | #fff0d0 / 3.0 | 0.85 | 26–95 m | Village daylight; long but not extreme shadows |
| SUNSET | low left [-16,3.6,7] | #ffa860 / 3.2 | 0.78 | 16–70 m | Endings and sadness; very long shadows toward camera |
| night / interior / dusk / dawn | `SKIES` in Kit3D | | | | Night with practical lamps (`Lamp`), interiors |

The 2D (SVG) presets in `ka/Light.tsx` (day, sunset, night, indoor, fire, storm) define the same colours for flat scenes.

## Targets (from the reference)
Measured with `ka_docs/measure.py`.

| | Brightness | Black floor (5th pct) | Pure black | Shadow area |
|---|---|---|---|---|
| Day | 0.50–0.64 | 0.2–0.36 | about 0% | 5–20% |
| Night / interior | 0.23–0.38 | — | 10–25% | 40–70% |

Saturation should be 0.35–0.60, and warmer for sunset or fire scenes (R−B +0.1 to +0.3).

## Rules
- Every shot names its light preset.
- Shadows must agree with the sun direction for every object, characters included.
- Night scenes need a practical light (candle, lamp, fire, moon) on each face.
- Change the light preset when the story's time or mood changes (a time-lapse is allowed).

## v4 additions (8 Dec 2026)
- `ka4/Post.tsx`: lens depth of field (BokehPass; focus = camera-to-subject distance; aperture 0.0025 wide shots, 0.006–0.009 close-ups; maxblur 0.012–0.016) and bloom (0.12–0.45; low on white robes, which blow out above ~0.2). With Post the sky gradient must be passed in (`sky=[top, mid, horizon]`), because the composer cannot see the CSS sky.
- Presets in `ka4/Proof4.tsx`: DAY (amb 1.55), GOLD (morning/love shot, amb 1.45), SUNSET (amb 1.2). Frame grade: day `brightness(1.1) contrast(0.88) saturate(0.9)`, sunset `brightness(1.32) contrast(0.9) saturate(0.86)`.
- Measured v4: contrast 0.210 and pure black 4.9% (near the reference); black floor 0.109 and brightness 0.411 still low → next step is more fill/sky light, not more contrast.

## v5 presets (`ka5/Engine.tsx` LIGHT)
| Preset | Use | Fill (hemisphere) | Frame grade |
|---|---|---|---|
| DAY | encounter, action | 1.95 | brightness 1.17, contrast 0.84, saturate 0.84 |
| GOLD | love, teaching, warm close-ups | 1.85 | same as DAY |
| SUNSET | application, ending, sorrow | 1.6 | brightness 1.45, contrast 0.84, saturate 0.8 |
The v5 first cut measured a black floor of 0.105 vs 0.21 in the reference, so v5 final lifts the fill and brightness. Post (depth of field + bloom) only runs on shots with `focus` set.
