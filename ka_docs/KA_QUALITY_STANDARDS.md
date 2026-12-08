# KA quality standards and the Kingdom Quality Index

**Production target:** at least 950/1000, with no category below 90. Scores need evidence: rendered frames, measurements (`measure.py`, flow and cut analysis), or written review notes. Code running is not evidence.

## Checks before any score
1. **Contact sheet** every 0.5 s of the render, plus full-frame-rate strips for key actions.
2. **Measurements:** brightness, contrast, black floor, saturation and shadow share against the KA_LIGHTING_SYSTEM targets; optical-flow motion share; shot length.
3. **Camera collision:** stills at the first, middle and last frame of every shot.
4. **Scripture:** the NKJV check by a separate fact-check agent (BWDTBS rule), and captions match the approved script.
5. **Captions:** inside the safe area (y 8–80%), never over a face, one to two words at a time, timed from the actual voice.

## Score history
| Version | Score | Notes |
|---|---|---|
| v2 SVG (7 Dec) | 602 | Flat parallax world; static poses |
| v3 3D hybrid (7 Dec) | 670 | Real 3D world, 3D toon actors; motion and grade measured against the reference |
| v4 (8 Dec) | 708 | Detailed set, depth of field + bloom, softer faces, real hands, narration-timed edit with captions and sound. Still far from 950 (characters, textures) |


## Measuring a render
`python3 ka_docs/measure_video.py <video.mp4>` measures any render exactly like the reference (10 fps, 288x512, same metrics). Compare with `ka_docs/reference_metrics_10fps.json`.

| v5 episode (8 Dec) | 696 / 656 | Full 60 s Rich Young Ruler; two independent agent reviews (first cut / final cut). Production standard is 950 |

**Rule:** every score comes from a separate reviewer agent that did not make the video. It gets the video, the line timings and the reference measurements, never the author's notes.
