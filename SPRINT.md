# Upgrade sprint (started 26 Dec 2026)

Goal: Abundance must be impressed. Two 20-second test reels of Matthew 5:1-2 ("And seeing the multitudes, He went up on a mountain, and when He was seated His disciples came to Him. Then He opened His mouth and taught them, saying:").
- Reel A: cinematic 3D (current KA v7 cast) — new mountainside/Galilee hill set, a real crowd (20+ people with varied walk and idle motion), crane/dolly/orbit camera moves, golden light, depth of field, foreground layers, smoother body motion.
- Reel B: painted 2D storybook — illustrated scenes per line, parallax depth, light rays, subtle character animation.
Both: Jerry B. narration, music bed, captions, same words.

Status log (newest last):
- 26 Dec: sprint started in the live session with Abundance. Shorts paused until he approves a reel.
- 26 Dec: Reel B (painted storybook) DONE: work/sprint/reelB_storybook.mp4 (19.5 s). 4 painted images (ElevenLabs gpt-image-2.5-sunburst, 9:16, ~95 credits each with the launch discount, 190 full price; 45 discounted images left on 26 Dec), Jerry narration (127 credits), new renderer ka_docs/storybook_reel.py (camera push/pull/drift, cross-dissolves, warm bloom, dust motes, word captions, hook, badge, Resolutions bed). Sent to Abundance.
- 26 Dec: Reel A (cinematic 3D) stills only: new `mount` set (Sets.tsx Mount + mountY) and episodes/sprint_a.ts. Honest verdict: far below Reel B (seated people float with no seat, crowd reads as toys, flat grass). Not rendered; waiting for Abundance's pick.
- Cost note for Reel B as the daily standard: about 10-12 images per 60 s Short. ElevenLabs Starter cannot carry that at full price (about 2,300 credits a Short). Canva generate-image works (tested; full image 1536x2720) but the shell cannot download from Canva; a Canva export or Zapier route still has to be proven.
- 26 Dec (Abundance: "the 3D thing... mouths are not moving... Jesus has to have a specific voice... research Ricks Clips... the whole look of Jerusalem... fire... coins... Judas"): Reel C built = the RC look. Research: the MIT ricksclips-style-kit study (github.com/Xbruza/ricksclips-style-kit; its downloaded setup script was NOT run): 2D drawn cards in an inked, richly lit 3D world, composition change about every 2 s, camera moving on most frames, 1-2 word pop captions, dense SFX, one take per voice.
  - New code (ours): remotion/src/rc/Card.tsx (2D card actors drawn per frame on canvas: bean head, ink outline, eyes with blinks and darts, brows per emotion, Rhubarb mouth shapes A-H/X for real lip sync, walk cycle, sit, arm poses, pouch; always faces the camera; `rig: 'card'` on a shot) and remotion/src/rc/World.tsx (inked boxes, Herodian ashlar / plaster / fresco / mosaic / wood / cobble textures, Fire, Brazier, Lamp, 30 silver Coins counted out, House, Herod's Temple, full moon; sets jstreet, court, upper) + LIGHT.NIGHTCITY.
  - Demo: episodes/judas.ts (Matthew 26:14-16, 21, 25; 37 s): Jerry narrator, Callum (N2lVS1w4EtoT3dr4eOWO) for Judas, Ted (HRZ6pqnQAMQQtVJ5Hm1E) for Jesus, each lip-synced. Output work/judas/out/judas_demo.mp4.
  - Known limits: cards always face the camera (no backs), no hand-object contact, coins are simple.
