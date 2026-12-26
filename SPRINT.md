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
