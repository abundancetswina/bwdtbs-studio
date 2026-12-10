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

## v4 (8 Dec 2026)
Note: the reference footage was not attached in the 8 Dec session, so v4 is compared against the stored 7 Dec reference measurements (`ka_docs/reference_metrics_10fps.json`), measured the same way with `ka_docs/measure_video.py`. No reference numbers were re-measured or invented.

### What changed
- **Set:** `KHouse` (door frames, lintels, protruding roof beams, parapets, outside stairs, cloth over parapets, window grilles, potted plants, dirt splash band), olive trees, cypresses, a distant town wall and gate tower, grass tufts, birds.
- **Lens:** `ka4/Post.tsx` adds real depth of field (BokehPass, focus = distance to the subject) and soft bloom, with the sky drawn into the scene so post-processing keeps it.
- **Characters (`Actor3`):** smooth skin ramp (no hard light bands across faces), skin no longer receives hard cast shadows, slimmer limbs, flared sleeves, hands with palm, fingers and thumb, robe-covered thighs (kneeling no longer shows legs through the hem).
- **Edit:** six shots timed to the narration phrases (`ka_docs/v4/segs.json`): crane-down opening → run with anticipation lean and kneel (dust burst on impact) → over-the-shoulder question (ruler talks) → low close-up of Jesus' love (Mark 10:21) → reaction (smile drains) → sunset walk-away with crane-up.
- **Sound:** Kokoro narrator (am_fenrir) and the ruler's own voice (am_puck) for his NKJV question; synthesized pad music, breeze, birds, crowd murmur, running and walking footsteps, a knee thump, transition whooshes; ducking; loudness normalised to -14 LUFS.
- **Captions:** 1–3 words per cue, timed from the real phrase timings (words within a phrase by syllables), key words in gold, the ruler's question in quotation marks, a scripture badge (MARK 10:17 / 10:21 / 10:22) above the caption.

### Measured (10 fps, `measure_video.py`)
| Metric | Reference | v3 | v4 |
|---|---|---|---|
| Brightness | 0.471 | 0.449 | 0.411 |
| Contrast | 0.185 | 0.253 | 0.210 |
| Black floor (5th pct) | 0.208 | 0.073 | 0.109 |
| Saturation | 0.449 | 0.482 | 0.508 |
| Pure black | 3.8% | 7.4% | 4.9% |
| Edge density | 8.4% | 5.5% | 5.2% |
| Optical flow px/frame | 3.40 | 3.30 | 3.31 |
| Near-still frames | 4.0% | 0.6% | 0.0% |
| Camera-motion frames | 44% | 43% | 37% |
| Shot length | 3.75 s | — | 2.5 s (6 beats in 15 s, as briefed) |

### Kingdom Quality Index v4 (honest; target 950, no category below 90)
| Category | v3 | v4 | Evidence / what holds it back |
|---|---|---|---|
| Biblical accuracy | 85 | 88 | Quotes checked word for word on bible.com NKJV (Mark 10:17, 10:21, 10:22), references on screen. "Young ruler" combines Mark with Luke 18:18 / Matthew 19:20 (traditional title) |
| Character design | 62 | 64 | Softer faces, real hands, robes cover the thighs. Still chunky and plastic; Jesus' hair reads like a helmet; heads too round and uniform |
| Character animation | 70 | 70 | Anticipation lean before the kneel, talking, smile-to-sad. Arms still stiff, hands don't articulate, no secondary cloth motion |
| Facial expressions | 66 | 70 | No harsh face split; the reaction shot reads clearly. Mouth shapes are generic, not lip-synced |
| Environment design | 55 | 62 | Doors, beams, stairs, cloth, plants, olive trees, wall, birds. Edge density still 5.2% vs 8.4%: surfaces too clean, not painterly |
| Lighting and shadows | 72 | 74 | Depth of field, bloom, warm rim on the love shot. Black floor 0.109 vs 0.208 |
| Colour and contrast | 70 | 70 | Contrast and pure black now near the reference; brightness low (0.41) and saturation high (0.51) |
| Cinematography | 70 | 76 | Crane-down opening, tracking run, over-the-shoulder, low close-up with real focus fall-off, crane-up ending |
| Audio and captions | 58 | 66 | Two voices, timed captions, sound effects, music, -14 LUFS. Kokoro voices sound synthetic; word timing within phrases is estimated |
| Storytelling and engagement | 62 | 68 | All six briefed beats in 15 s, scripture badges. No hook text in frame 0, no demonstration object |
| **Total** | **670** | **708** | |

### Remaining defects (honest)
1. Characters still look like rounded plastic toys; the biggest gap to the reference and to 950.
2. Environment lacks painted texture and clutter (edges 5.2% vs 8.4%).
3. Brightness low and saturation high in the sunset half; black floor too low.
4. Hands are blocks, arms swing from the shoulder only.
5. No real lip-sync, voices are synthetic.
6. Render cost: ~1.5 s per frame on CPU (450 frames ≈ 11 min); a 60 s episode ≈ 45–50 min per render.

### Next highest-value steps
1. A character redesign pass (taller bodies, more elegant heads with individual shapes, hair modelled as layered locks, cloth folds) — needs Abundance's approval of a new cast sheet first.
2. Painted textures (hand-painted plaster/stone/wood canvases with grime and edge wear) and set clutter.
3. Grade: lift the black floor (fill light + LUT) and pull saturation to ~0.45.
4. A hook frame: big hook words on frame 0, and one demonstration object per idea.

## v5 (8 Dec 2026): production engine + full 60 s episode
- **Engine:** `remotion/src/ka5/`. Redesigned cast rig `Actor5`, painterly sets `Sets.tsx`, data-driven episodes `Engine.tsx` + `episodes/<id>.ts`, cast sheet `CastSheet.tsx`. Tools: `ka_docs/v5_voice.py`, `v5_mouth.py`, `v5_finish.py`, `measure_video.py`. Workflow: `ka_docs/KA_PRODUCTION_SYSTEM.md`.
- **Episode:** The Rich Young Ruler, 57.7 s, 19 shots, four cast voices, NKJV Mark 10:17, 21, 22, 23, 26, 27. Render 2,537 s (42 min) for 1,730 frames on the 2-core machine, plus ~80 s finishing.

### Measured (10 fps, same method as the reference)
| Metric | Reference | v4 (15 s) | v5 final (60 s) |
|---|---|---|---|
| Brightness | 0.471 | 0.411 | 0.465 |
| Contrast | 0.185 | 0.210 | 0.218 |
| Black floor | 0.208 | 0.109 | 0.117 |
| Saturation | 0.449 | 0.508 | 0.470 |
| Edge density | 8.4% | 5.2% | 5.8% |
| Optical flow | 3.40 | 3.31 | 2.10 |
| Camera-motion frames | 44% | 37% | 29.5% |
| Loudness | — | -14 | -14.5 LUFS |

### Kingdom Quality Index: two independent reviews (separate agents that did not make the video)
| Category | Review 1 (first cut) | Review 2 (final cut, stricter reviewer) |
|---|---|---|
| Biblical accuracy | 84 | 80 |
| Character design | 66 | 64 |
| Character animation | 58 | 50 |
| Facial expressions | 64 | 60 |
| Environment design | 70 | 66 |
| Lighting and shadows | 70 | 70 |
| Colour and contrast | 72 | 72 |
| Cinematography | 60 | 55 |
| Audio and captions | 80 | 74 |
| Storytelling and engagement | 72 | 65 |
| **Total** | **696** | **656** |
Honest reading: the full 60 s episode sits around 650–700. It is not yet the 950 production standard.

### Remaining defects (review 2), to fix next
1. **Continuity:** a gold ring/pouch reads as passing between the ruler and Jesus around 12 s; the ruler's circlet reads as a halo → replace it with a jewelled turban.
2. **Expression timing:** the ruler grins with eyes closed around 25 s, right before "he was sad"; Jesus' eyes are closed at 6.2 s; "loved him" needs a stronger warm look.
3. **Mark 10:26** is said by the disciples as a group → show 3–4 distinct disciples together; stop Peter looking like the market vendors.
4. **Framing:** 20–21 s centres on the beggar's pots without the speaker; 31–34 s cuts Jesus off and centres a fruit seller; 6.2 s clips Jesus.
5. **Animation:** held poses and T-pose-like straight arms (15–21, 44–47, 51–56 s). Gestures need to land on key words.
6. **Camera motion:** 29.5% of frames vs 44% in the reference; add an establishing crane or reveal.
7. **Safe zones:** the hook title sits on the ruler's head (1–4 s); the FOLLOW banner covers Jesus' head (54–56 s).
8. Hands are still mittens; the ruler's ear is a flat disc.
