# KA engine v2 (test branch `robes-look`, 7 Dec 2026)

Status: **test only, not approved.** Production (`main`) and Version 1 (`ToonR` robes test, commit 5406bcc) are untouched.

## What exists
- `remotion/src/ka/Actor.tsx`: character engine.
  - Arms and legs move by forward kinematics (shoulder/elbow/hand, hip/knee/foot), with automatic ground contact.
  - Poses: stand, walk, run, kneel and sit, with blending between two poses (for example run into kneel).
  - The upper body leans while the feet stay planted. The robe hem follows the knees and sways in the wind.
  - Bodies vary: belly, flare, stoop, sleeves, head shape and jaw.
  - Eyes have gaze control plus upper and lower lids. Emotions are blendable: neutral, compassion, love, joy, sad, surprised, confident, anxious and stern. There are 7 mouth shapes plus talk.
  - Lighting on characters: key, shadow-side and rim light, plus contact and cast shadows.
- `remotion/src/ka/Light.tsx`: presets for day, sunset, night, indoor, fire and storm. Each preset sets the sky, the light direction, the key/ambient/rim colours, shadow colour, length and opacity, the atmospheric colour and the grade.
- `remotion/src/ka/World.tsx`: environment pieces, all lit by the preset.
  - Sky with drifting clouds, mountains with atmospheric perspective, ground with stones and a road.
  - Houses: plaster texture and cracks, stone base, parapet, beams with shadows, roof clutter (jars, baskets, laundry), stairs, striped awnings, doors and lattice windows. Shadows fall according to the light.
  - Olive tree with lit and shaded leaf clusters, palm, well, market stall, pecking chickens.
  - Frame grade: contrast, saturation, exposure, tint and vignette.
- `remotion/src/Kit.tsx` camera: added `keys` (tracking camera keyframes) and `y0` (vertical framing). Both are optional, so old scenes are unchanged.
- Lab scenes (`remotion/src/ka/Lab.tsx`): ka_lineup, ka_jesus_faces, ka_day_street, ka_sunset_street, ka_run_kneel and ka_love_close.

## Measured (540x960 frames, luminance 0-1)
| frame | bright | contrast (std) | saturation | shadow <0.3 | black <0.08 | edge density |
|---|---|---|---|---|---|---|
| old series (martha_jesus) | 0.598 | 0.185 | 0.280 | 6.1% | 1.4% | 2.2% |
| robes v1 (rejected) | 0.590 | 0.191 | 0.366 | 8.5% | 1.2% | 5.4% |
| KA v2 daylight | 0.625 | 0.186 | 0.436 | 8.8% | 1.5% | 7.1% |
| KA v2 close two-shot | 0.592 | 0.209 | 0.459 | 12.5% | 3.5% | 6.6% |
| KA v2 sunset | 0.473 | 0.177 | 0.534 | 10.9% | 2.4% | 6.6% |

Compared with the old series look, saturation is up by about 55% and detail (edge density) is about 3x. Contrast has barely moved, and deep blacks are still only 1.5–3.5% of the frame. That is the next lighting fix.

## Known defects (next loop)
1. The kneeling robe reads as a mound, and the hands-together pose is unclear.
2. There is no back or profile view, so "walked away" shows his face instead of his back.
3. Hands are mittens.
4. Daylight contrast is flat because of the large bright sky, and blacks are too few.
5. The camera has no depth of field on the subject, and there are no over-the-shoulder or low-angle presets yet.
6. There is no voice-over, so caption timing is hand-placed.
7. The sound is procedural placeholder.
8. Ricks Clips reference frames have not been analysed, because the workspace cannot reach YouTube.
