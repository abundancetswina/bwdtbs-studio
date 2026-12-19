# KA production system (engine v5, 8 Dec 2026)

**Goal:** a daily run spends its effort on the Bible story, the shot list and the final render. It never rebuilds characters, sets, lights, cameras or captions. All of those live in the engine.

## What is reusable (build once, use every day)
| Part | File | What it gives you |
|---|---|---|
| Cast rig + characters | `remotion/src/ka5/Actor5.tsx` (`CAST5`) | Jesus, ruler, Peter, John, James, Andrew, servant, villager, village woman, beggar, elder, child. Poses (stand, walk, run, kneel, sit with blending); arms (down, open, pray, reach, bless, heart, gesture, offer, point, clutch, plus blending); emotions (neutral, compassion, love, joy, sad, surprised, confident, anxious, stern, plus blending); props (pouch, bowl, staff); audio-driven talking and nods. Add a character = one line in `CAST5`. |
| Sets | `ka5/Sets.tsx` | `Village5`: painterly houses, olive trees, wall, cypresses, hens, smoke, birds, villagers walking, cloth and plant motion. `Villa`. `Eden` (added 11 Dec 2026 for Genesis: grass, river, fruit trees, flowers, ox and donkey, butterflies; `glow` on a shot brings in soft beams of light for God, never a figure; select with `set: 'eden'`). Painted textures are generated once and cached (`paint()`). |
| Light presets + grade | `ka5/Engine.tsx` (`LIGHT`) | DAY, GOLD, SUNSET (sky, sun, fill, fog, frame grade), tuned against the reference measurements |
| Lens | `ka4/Post.tsx` | Depth of field + bloom, switched on per shot with `focus` |
| Episode engine | `ka5/Engine.tsx` | An episode is data (`Shot[]`). Every value can be keyframed (`[[frame, value], ...]`). One `Episode` composition renders the whole film in one pass. |
| Cast sheet | `ka5/CastSheet.tsx` (`CastSheet` composition) | Turnaround (front, 3/4, side, back) and expression sheets for any character |
| Voices | `ka_docs/v5_voice.py` | One Kokoro take per line with cast voices (narrator am_fenrir, Jesus am_michael at 0.94, ruler am_puck, Peter am_echo). Writes `voice.wav` and exact line timings (`segs.json`). |
| Lip sync | `ka_docs/v5_mouth.py` | Mouth-open track per frame per speaking character, from the real audio |
| Finishing | `ka_docs/v5_finish.py` + `<episode>_finish.json` | Music bed with a chord plan per mood, ambience (day birds, night crickets), footsteps, impacts, coin clinks, whooshes, ducking, -14 LUFS. Captions from the real line timings (quotes in quotation marks, gold key words), scripture badges, hook title, reflective-question card, Follow card. |
| Measurement | `ka_docs/measure_video.py` | Same metrics as the reference analysis |

## Daily episode recipe (what the scheduled run will do once approved)
1. **Script** (Claude): `lines.json`, in which every Scripture line is NKJV, exact, checked on bible.com. The separate fact-checker agent checks it.
2. **Voices** (machine): `python3 ka_docs/v5_voice.py lines.json <dir>` (~1 min).
3. **Shot list** (Claude, the main creative work): `remotion/src/ka5/episodes/<id>.ts`. Each shot sets frames (from `segs.json`), light, set, camera keys, cast keys, focus and dust/burst. Register it in `Root.tsx` (`EPS`).
4. **Lip sync** (machine): `python3 ka_docs/v5_mouth.py <dir> remotion/src/ka5/episodes/<id>_mouth.json <frames>`.
   - V6 mouth shapes (17 Dec 2026, free, Rhubarb Lip Sync): from remotion/ run `node ../ka_docs/v6_shapes.mjs <dir> src/ka5/episodes/<id>_shapes.json <frames>`, import the file in the shot list and add `shapes: shapes as any` to the Episode next to `mouth`. Keep v5_mouth.py too (it gives the loudness). Only shots with `rig: 'v6'` or `rig: 'v7'` use the shapes (v7 is the standard from 20 Dec 2026, see CREW.md).
   - Word timing for voices that give none, e.g. Chatterbox (free, offline, PocketSphinx): `pip install pocketsphinx`, then `python3 ka_docs/v6_words.py <audio> <lines.txt> <out.json>`; its "lines" list goes into el.json. Tested against ElevenLabs timings on q67 + q58: line starts and ends within 0.09 s on average, 0.4 s at worst, so check the cuts.
5. **Bundle once**: `npx remotion bundle src/index.ts --out-dir <bundle>` (~15 s).
   - Avoid `pose: 'stand', pose2: 'kneel'` on camera: mid-way the robe breaks into a black shape (seen 15 Dec 2026, q56). Start the shot already kneeling.
6. **Stills QA** (machine + one look): one still per shot at `--scale=0.35`. Check camera collisions, framing and faces before the long render.
   - Quick way (17 Dec 2026): from remotion/, `node stills.mjs <bundle> <id> <outdir>` renders every still with one browser (about 1 s each); a last argument like `Episode s01,s09` does only those shots.
7. **Render** (machine, no Claude usage while it runs): `npx remotion render <bundle> Episode out.mp4 --props='{"ep":"<id>"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast`.
   - Captions: before finishing, run `python3 ka_docs/v5_capsegs.py <dir>` (16 Dec 2026): it splits narrator lines at the real pauses so captions change with the voice. Copy segs.json to episodes/<id>_segs.json BEFORE this (the shot list uses the whole lines).
8. **Finish** (machine): `python3 ka_docs/v5_finish.py raw.mp4 <dir> <episode.ts> <finish.json> final.mp4`.
9. **QA**: `measure_video.py`, a contact sheet, and an independent QA agent scoring the Kingdom Quality Index from the frames and measurements (not from the author's notes).

## Where the time and usage go (measured 8 Dec 2026; 2-core cloud machine)
| Step | Time | Claude usage |
|---|---|---|
| Writing script + shot list | 10–20 min of Claude work | **Most of the usage.** Keep the engine fixed so this is all the run writes |
| Voices, lip sync, bundle | ~2 min | none |
| Stills QA (20 stills) | ~4 min | one image look |
| Render 60 s (1,730 frames) | see KA_ENGINE.md v5 measurements | none while it runs (machine time) |
| Finishing | ~2–3 min | none |

## Render-speed findings (30-frame benchmark, k4_run, 1080x1920)
| Setting | Time / 30 frames | Note |
|---|---|---|
| Baseline: post on, shadows 2048, `--gl=swangle` | 61 s | |
| `--gl=angle` | 56 s | small win; now the default |
| No post (no depth of field, no bloom) | 40 s | post is about 0.5 s/frame, so it is now used only on shots that need it (`focus: null` turns it off) |
| Shadow map 1024 | 54 s | not worth the softer shadows |
| `--concurrency=2` | 54 s | the machine has 2 cores and the GPU is emulated, so parallel renders don't help (and crash at 3) |
| `--scale=0.75` | 48 s | rejected: visibly softer |
| Fixed cost per render command | ~10 s | render one whole episode in one command, not shot by shot |

**Conclusion.** Rendering costs machine time, not Claude usage. The cost-effective setup is:
- A fixed engine, with Claude writing only data.
- One render pass per episode.
- Post-processing only on close-ups.
- Stills QA before rendering, so there is at most one re-render.

Two videos a day fit if the renders run back to back. Faster rendering would need a machine with a real GPU (not available in this workspace) or a lower frame rate for wide shots. Both are options for Abundance to decide.
