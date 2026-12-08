# KA engine (test branch `robes-look`; production `main` untouched)

## Versions
| Version | What | Status |
|---|---|---|
| v1 | `ToonR` robes look (SVG) | Rejected by Abundance |
| v2 | `ka/` SVG engine: articulated 2D actor, light presets, lit SVG world | Scored 602, rejected |
| v3 | `ka3/` 3D hybrid: Three.js world (Kit3D) + 3D toon actors with drawn faces (`Actor3`) | Scored 670; superseded by v4 |
| v4 | `ka4/` on top of v3: detailed Judean set (`KHouse`, `Olive`, `Cypress`, wall, birds), lens depth of field + bloom (`ka4/Post.tsx`), softer skin shading, real hands, narration-timed edit with captions, badges and mixed sound (`ka_docs/v4/finish.py`) | Current test, awaiting Abundance's review (8 Dec) |

## Architecture recommendation (7 Dec 2026, after the reference analysis)
The reference shows a real perspective camera (continuous crane from street to overhead), real cast shadows and characters turning in 3D. Layered SVG cannot do this. So:
1. **Chosen now:** a 3D world plus 3D toon characters with 2D drawn faces, rendered by Three.js inside Remotion.
   - Real camera moves, shadow maps, fog and profile/back views.
   - Captions, audio and editing stay in the existing Remotion and ffmpeg pipeline.
   - Render cost: about 1 minute per 100 frames at 1080x1920 with software GL (`--gl=swangle`, concurrency 1). No paid APIs.
2. **Next for environment richness** (the biggest remaining gap):
   - Painted or procedural textures on all surfaces.
   - Modelled props (doors, steps, window frames, roof beams).
   - Instanced crowds and vegetation.
   - Blender-made glTF assets would help, but Blender is not available in this workspace, so procedural Three.js geometry and textures are used for now.
3. **Rejected:** SVG-only (flat parallax, no real camera). Canvas 2D (same limits). Fully realistic 3D (against the stylised identity, and too slow on CPU).

## v3 parts
- `remotion/src/ka3/Actor3.tsx`: rigged 3D toon actor.
  - Hips, knees and feet with ground contact; shoulders, elbows and hands.
  - Poses: run, walk, kneel, sit, with blending.
  - Canvas face: gaze, lids, brows, 8 mouths, beard, blendable emotions.
  - Cel ramp plus inverted-hull ink outline.
- `remotion/src/ka3/Proof3.tsx`: village set and the 5 proof shots (p3_open, p3_run, p3_love, p3_fade, p3_away), with DAY and SUNSET presets and a measured grade.
- `remotion/src/Kit3D.tsx`: world, sky, shadows, fog, camera rig, houses and props (from the 29 Nov 3D kit).
- `ka_docs/`: reference analysis and the studio guides.

## Measured: reference vs proofs (10 fps, whole clip)
| Metric | Reference | v2 | v3 |
|---|---|---|---|
| Brightness | 0.471 | 0.564 | 0.449 |
| Contrast | 0.185 | 0.188 | 0.253 |
| Black floor (5th percentile) | 0.208 | 0.166 | 0.073 |
| Saturation | 0.449 | 0.476 | 0.482 |
| Pure black | 3.8% | 2.2% | 7.4% |
| Edge density (detail) | 8.4% | 8.4% | 5.5% |
| Optical flow (px/frame) | 3.40 | 0.67 | 3.30 |
| Near-still frames | 4.0% | 15.8% | 0.6% |
| Frames with camera motion | 44% | 0.7% | 43% |

## Kingdom Quality Index v3 (honest; target 950 with no category below 90)
| Category | Score | Evidence or reason |
|---|---|---|
| Biblical accuracy | 85 | Narration follows the approved script and Mark 10:17–22; the full episode is not reviewed |
| Character design | 62 | Readable but chunky and plastic; mitten hands; less elegant than the reference silhouettes |
| Character animation | 70 | Real run, kneel and walk-away (back view); arms stiff; no fingers |
| Facial expressions | 66 | Joy → sad and neutral → love transitions work; the face shadow split is harsh |
| Environment design | 55 | Blocky boxes; detail (edges) 5.5% vs 8.4%; not painterly |
| Lighting and shadows | 72 | Real shadow maps; day and sunset measured near the reference; black floor still low |
| Colour and contrast | 70 | Brightness and saturation match; contrast high; black floor low |
| Cinematography | 70 | Tracking, two-shot, over-the-shoulder, close-up, crane; no depth of field yet |
| Audio and captions | 58 | Kokoro narration; word captions aligned by silence and syllables (no speech-to-text); procedural sound effects |
| Storytelling and engagement | 62 | Six beats in 15.8 s; no demonstration objects yet (fields, houses, gold) |
| **Total** | **670** | Up from 602 |
