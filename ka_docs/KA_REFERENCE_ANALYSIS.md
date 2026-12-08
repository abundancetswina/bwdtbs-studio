# KA reference analysis: Ricks Clips, "spear and shield" short (analysed 7 Dec 2026)

Source: the clip Abundance uploaded (`export_1794481118318.mov`). I used it only to learn production principles. Nothing from it (characters, script, scenes or branding) is to be copied.

## File facts (ffprobe, verified)
- Video: HEVC, 576x1024 (9:16), 30 fps, 1,440 frames.
- Audio: AAC, 44.1 kHz stereo.
- Duration: 48.0 s. About 45 s is story; the last ~3 s is the TikTok end card.
- Overall loudness: -23.5 LUFS integrated, loudness range 6.7 LU (ffmpeg ebur128).

## Method
- **Frames:** extracted at 10 fps (480 frames) and 2 fps (96 frames, as 3 contact sheets). Three 1.6 s passages were also viewed at the full 30 fps: the opening, the camera pan and the forge.
- **Measurements per 10 fps frame:** luminance mean and spread, 5th and 95th percentiles, black share (L<0.08), shadow share (L<0.3), highlight share (L>0.9), HSV saturation, warmth (R−B), and Canny edge density.
- **Motion:** Farneback optical flow. The median flow vector stands in for camera motion; the residual stands in for character and object motion.
- **Cuts:** a jump in colour histogram (Bhattacharyya distance >0.35), merged within 0.6 s.
- **Audio:** voice-band envelope peaks give an estimated syllable rate. I had no speech-to-text model, so these word numbers are estimates.
- Data: `reference_metrics_10fps.json`.

## Measured results (story part, 0–45 s; mean, with 10th–90th percentile range)
| Metric | Reference |
|---|---|
| Brightness (luminance) | 0.47 (0.25–0.64) |
| Contrast (luminance std) | 0.185 (0.14–0.21) |
| 5th percentile luminance (black floor) | 0.21 (0.05–0.36) |
| 95th percentile luminance (highlight ceiling) | 0.80 (0.66–0.95) |
| Saturation | 0.45 (0.35–0.61) |
| Pure blacks (L<0.08) | 3.8% (0–22%) |
| Shadow area (L<0.3) | 27% (1.5–70%) |
| Warmth R−B | +0.07 (−0.12 to +0.28) |
| Edge density | 8.4% |
| Optical flow (px/frame at 288 px wide) | 3.4 (0.4–9.0) |
| Frames with almost no motion | 4% |
| Frames with whole-frame (camera) motion | 44% |
| Shots (hard cuts or dissolves) | 12 in 45 s, about one every 3.75 s |
| Estimated speech rate | about 3.8 syllable peaks/s, roughly 150–170 words/min (estimate) |

Brightness changes from scene to scene. Day exteriors run 0.51–0.64, night and indoor 0.23–0.38. Blacks are almost absent in daylight (0%) but reach 20–25% at night. The grade follows the story's time of day; it is not one fixed setting.

## Timestamped breakdown (from contact sheets and flow; times ±0.5 s)
| Time | What happens | Camera | Notes |
|---|---|---|---|
| 0.0–6.3 | Market stall: blacksmith, red king, teal king. A caption word is on screen from frame 0 | Slow push and pan (camera dx ≈ −1 px/f) | Each key noun gets a gesture: the spear is raised on "spear", the shield comes forward on "shield" |
| 6.3–9.0 | **Same take** pans to a "YEARS AT WAR" board; the counter flips 099 → 100 | Fast pan right (dx +4.3 px/f) | A number made physical |
| 9.0–11.9 | **Same take** cranes up and out over the bridge into a top-down glide along the river between two armies | Crane and overhead (dy −2 px/f) | A ~12 s single take that reveals the whole world |
| 11.9–19.0 | Overhead of the armies, then a symmetrical ground-level road shot of the two kings facing off | Slow push | One-point perspective; red-versus-teal colour coding |
| 19.0–20.1 | Time-lapse: day → purple dusk → night on the same shot ("a whole week went by") | Locked | Light change tells the story; a bird's nest on the crown is the gag |
| 20.1–23.8 | The kings again, now backed by 10,000 soldiers | Push | Scale reveal |
| 23.8–28.0 | Overhead army arrows animate toward each other ("staring at pieces of metal") | Slow push | Diagram-style explanation |
| 28.0–32.6 | Candle-lit tent; the kings whisper; a messenger walks to the blacksmith's at night | Push and track | Warm and cool contrast, practical lights |
| 32.6–37.7 | Night shop counter, then a blueprint close-up: "PIERCES ANYTHING" / "PIERCED BY NOTHING" / red "IMPOSSIBLE" stamp, the paper cracks | Top-down push | The idea is shown, not just said |
| 37.7–40.7 | Forge: hammer anticipation (raise ~6 frames), strike on the word "both", impact flash ring, spark burst, the shield appears | Slow push | Anticipation, impact and follow-through on a spoken beat |
| 40.7–43.4 | Close-ups of the kings sweating; bird's nest | Push-ins | Reaction shots |
| 43.4–45.0 | Board flips to "DAYS OF PEACE 001" | — | Payoff mirrors the setup |
| 45–48 | TikTok end card | — | Not ours |

## Character design (verified from frames)
- **Heads:** large, white or cream, egg-shaped (about a third of body height). Faces are tiny, clustered features: dot eyes, bushy brows, moustache, simple mouth. Outlines are thin and dark.
- **Bodies:** tall and narrow, in robes or capes, with thin dark stick limbs and simple hands holding big readable props (spear, shield, hammer, candle).
- **Emotion:** shown mostly by brows, eyes and mouth, plus graphic symbols (sweat drops, a nest, sparkles), with frequent small head tilts and bobs.
- **Shadows:** characters cast real shadows onto the floor and receive scene light. The forge light is orange on them, the night light blue.
- **Turning:** they turn in 3D; the king rotates with the spear across his body. Profile and back views exist.

**Hypothesis (not verified):** 3D character models with flat or toon materials and 2D drawn face textures, inside a 3D-rendered environment. A real perspective camera moves through it (Blender or a game engine). Evidence: correct perspective on the floor tiles, a continuous crane from street to overhead, real cast shadows, and thousands of instanced soldiers.

## Lighting (verified)
- A strong key light with long, hard cast shadows on the floor (stall scene), with soft ambient fill.
- Separate lighting setups per scene: day, time-lapse dusk, moonlit night, candle and lantern interiors, forge fire.
- Practical lights (candles, lanterns, forge) glow with bloom.
- Atmospheric perspective: distant castles and mountains are desaturated and lightened.
- Vignette, and light depth-of-field blur on far backgrounds.

## Why the reference is stronger than our v2 proof
1. **A real 3D world and camera.** Continuous cranes, overheads and one-point perspective are impossible with flat parallax layers.
2. **Motion density.** Something moves 96% of the time, and the camera moves 44% of the time. Our v2 shots held near-static poses.
3. **Gestures timed to words.** Each key noun gets an action or a prop reveal.
4. **Visual demonstrations.** Counters, stamps, blueprints and arrows turn abstract ideas into objects.
5. **Light that tells the story.** Time-lapse light changes and setup changes between scenes.
6. **Characters that live in the world.** Cast shadows, scene-coloured light and correct scale against the architecture.
7. **Real dark-and-light range.** Night scenes reach 20–25% black, day scenes stay bright with long shadows. Our v2 was uniformly mid-bright.
8. **Simple, readable silhouettes** with big props.
9. **Varied shots.** Overhead, wide, symmetrical, close and insert, cut about every 3–4 s.
10. **Pace.** Narration runs at about 150–170 words a minute with one-word captions changing in rhythm.

## 8 Dec 2026 note
The reference clip was not re-attached in the 8 Dec session (no file in uploads, Drive or the repo), so it could not be re-opened. v4 was compared against the stored 7 Dec measurements above, using `ka_docs/measure_video.py`, which applies the same method (10 fps at 288x512, same metrics, Farneback flow). Attach the clip again if a fresh frame-by-frame pass is wanted (e.g. hands and walk cycles at full frame rate).
