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

## 26 Dec — round 3 (after "good base, patch it")
- Walking: the bob was upside down (body dropped at the passing step). Fixed: lowest on contact, highest at passing, ~4% of height;
  weight shift side to side, robe hem trails/sways, the lifted foot rises at passing, slight squash on contact.
- No more walking through fire: `remotion/src/rc/obstacles.ts` + `node tools/check_paths.mjs <episode.ts>` (from remotion/) checks
  every actor and camera against braziers, lamps, tables, columns and walls. Judas s04 path moved round the front brazier.
- Lighting: faces keep only 35% of the scene tint (Ricks rule: clean faces); nearby fires add a warm flicker on the cards; a warm
  (indoor) or moonlit (street) rim on the robe's shadow side.
- Camera: every card shot lands with a fast eased 0.45 s move then drifts; slow ±1° roll; moving dissolves (8 frames) instead of
  hard cuts (`cut: true` keeps one). Timing and voice sync unchanged.
- Talking hands beat with the words. Coin shot reframed tighter (less table), coin glare reduced.
- New roles: `ka_docs/rc/STORY_WRITER.md` (hook-first writer agent) and `ka_docs/rc/EXECUTIVE.md` (independent executive agent,
  APPROVE/REWORK, max 3 rounds) + `ka_docs/rc/qa_motion.py` (motion gate + contact sheet).
- v2 QA: moving 95.8%, local 88.9% (fail), moving area 15% (fail), hard cuts 10 (fail). Target for v3: pass.
- Writer agent drafts: work/rc_scripts/judas_v3.md, prodigal.md (all NKJV quotes verified against Bible Gateway).
- v3 sent to Abundance (work/judas/out/Judas demo RC look v3.mp4). Executive round 1: REWORK 5.3 (8 fixes, all applied);
  round 2 on the finished cut: REWORK 5.9. Open: frame 0 is a title card (must be the scene), the old script (spoken "verse N",
  no joke/twist; judas_v3.md fixes it), s04 ends without the priests, no in-world signs/extras/smoke, Caiaphas turban reads as a
  wrap, upper room moon rim too weak, CTA lands over Jesus' last line. Motion gate passes (moving 98.3, local 92.8, 0 hard cuts).
- lf05 c03 pushed to lfwork; c04 (8000-10499) rendering.

## 26 Dec — v4 (new script, full workflow, first time end to end)
- Script: work/rc_scripts/judas_v3.md. Bible check (script): FIX -> 3 fixes applied (best friend -> Jesus; "tell" labelled; refund -> bringing the money back).
- Voice: free Kokoro cast (narr_rc am_puck, judas bm_lewis, jesus am_michael, priest bm_george), 63.3 s. Abundance: "the free voices actually quite good".
- New in the engine: temple treasury hall (ceiling, columns, gilded capitals, TREASURY chest), potter's field, in-world signs (wood /
  stone / paper; text can animate, e.g. the 1..30 coin counter), a coin spray on the floor, a static coin pile, RCDAY/RCDAWN light,
  potter + James son of Alphaeus cards (full twelve), a "gather" arm pose. Path checker caught one walker crossing a broken jar.
- Round 1: executive REWORK 5.6 (best SFX yet; hook framing, s21 night sky, s04 empty table, s22 stiff priests, Judas' smile, signs
  cropped, question card on the last line). Bible check (cut): FIX: narration captions were wrapped in quote marks (finisher treated
  narr_rc as a character) and straight quotes doubled -> fixed in ka_docs/v5_finish.py for every future video; s21 temple showed a
  night sky -> ceiling and front wall added. All 10 quotes and 7 badges exact.
- Round 2 fixes applied; full-res render running.

## APPROVED by Abundance — 26 Dec 2026 (in chat: "the one tomorrow is going in the animation I've just told you")
LOOK: the RC card style of Judas demo v4 (work/judas4/Judas demo v4.mp4): rig 'card', remotion/src/rc (Card.tsx, World.tsx),
RC light presets (RCIN, RCNIGHT, RCDAY, RCDAWN), moving dissolves, in-world signs, real recorded SFX (ka_docs/rc/sfx_mix.py),
free Kokoro voices (narr_rc, jesus, judas, priest and the rest of ka_docs/v5_voice.py), references on screen only.
DAILY SHORTS RESUME from 27 Dec 2026 at ONE RC Short a day (not two) while the style is new; alternate the Old Testament in order
(next: pipeline/topics.json q111 Genesis 20) and the life of Jesus in order (next: q112 Matthew 5:38-42). Every Short follows
ka_docs/rc/WORKFLOW.md (writer -> Bible check -> voice -> director + check_paths -> preview + qa_motion -> sound -> executive (max 3
rounds) -> Bible check of the cut -> marketer -> post). Post only after both Bible PASSes; if the executive still says REWORK after
round 3, post only if every hard gate passes and the average is at least 6.5, and list the open fixes in the report; otherwise keep
it as a Buffer draft. Render inside the working turn (background renders are stopped when a turn ends); one heavy job at a time.
Reuse sets, cast and props; add a new set only when the story needs one. Ask Abundance before going back to two a day.
