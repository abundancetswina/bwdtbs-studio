# Animation Engine 2.0 — project status

Branch: `engine-v2`. Production on `main` is untouched (daily videos still use the old system). Last updated: 1 Dec 2026, session 2.

## Overall progress: ~30 %
Weights per phase (from ROADMAP.md): 1 Foundation 20 %, 2 Movement & acting 20 %, 3 Interactions 15 %, 4 Cinematic direction & environments 15 %, 5 Automation 20 %, 6 Pilot 10 %.
| Phase | Done | Criteria still open |
|---|---|---|
| 1 Foundation | 85 % | rear view of faces/hair is basic; no per-character movement style yet |
| 2 Movement & acting | 45 % | done: kneel (one knee, both knees, bowed), sit + stand up, bow, pray, reach, point, recoil, turn, walk with planted feet. Open: true run (flight phase), fall + recover, carry, gesture timing from the script, listening reactions |
| 3 Interactions | 25 % | hand on shoulder (contact follows breathing), basic embrace, net held then dropped (v1). Open: hand attachment points for props, hand-holding, sitting on furniture with contact, exchanges |
| 4 Cinematic direction | 10 % | 3-shot camera in v1 test only. Open: shot library, eyelines, water reflections, cloth wind on mantles, lighting matched per scene |
| 5 Automation | 0 % | scene-direction JSON not started |
| 6 Pilot (Luke 5:1–11) | 0 % | waits until categories reach 8/10 |

## What exists (all tested by rendering)
- Rig v2 `remotion/src/v2/Rig2.tsx`: natural proportions, oval head with jaw/ears/nose, eyes with whites, iris, pupil, highlight and lids, jaw beard + moustache that keep the mouth visible, hands with fingers (relax, open, point, fist, grip, pray), robe skirt that drapes over thighs and pools on the ground when kneeling, mantle/sash/belt, two-tone shading, view angle from front through 3/4 and profile to rear.
- Legs: FK angles with automatic ground contact (knees touch the ground when kneeling) or IK feet for walking.
- Pose library + blending `Poses2.ts`; motion helpers `Motion.ts` (walk, ease, blink, breathe, lip sync).
- Characters `Chars2.ts`: Jesus, Peter; 10 face presets.
- Lab `Lab.tsx` (composition `Lab`, prop `test`): scene, turnaround, poses, faces, mouths, hands, walk, run, kneel, sit, turn, interact, light.
- Lip sync: `pipeline/lipsync.py` (Rhubarb, cached).

## Honest quality scores (rig v2, from lab renders)
| Category | Score | Evidence |
|---|---|---|
| Character design consistency | 6 | Jesus and Peter clearly different and consistent across views; only 2 characters; rear view basic |
| Natural body movement | 6 | kneel now reads (knee contact, robe pools, bowed weight forward); sit/stand has anticipation and settle; walk legs mostly hidden by robes; no run flight phase |
| Lip-sync accuracy | 7 | Rhubarb cues; mouths now readable inside beards; not yet tested on rig v2 with audio |
| Emotional acting | 6 | expressive eyes/brows/lids; faces readable at phone size; no automatic listening/reaction layer yet |
| Character interaction | 5 | shoulder contact works; embrace is cramped |
| Cinematography | 4 | lab uses static cameras; v1 test had 3 shots |
| Lighting integration | 5 | shading + contact shadows; characters still look flatter than the Season 1/2 3D renders |
| Environmental realism | 4 | lake set unchanged from v1 |
| Biblical accuracy | 8 | Luke 5 staging rules in place; no new Scripture content this session |
| Rendering performance | 9 | 150-frame lab test with 2 characters renders in 22 s |
| Code maintainability | 6 | pure frame functions, small modules; no automated tests |
| Reusability | 7 | pose library and lab reused across tests |

## Side-by-side (compare_2026-12-01.jpg)
Improved over v1 and Season 1/2: real joints, kneeling, fingers, eye whites/irises, clothing that drapes, multiple views.
Lost or not yet matched vs Season 1/2: the close, chunky camera framing and big friendly heads, real depth-of-field and 3D shading, rich ground detail (grass, flowers, shadows). The new characters are smaller in frame and flatter.
Known defect in the v1 test video: a dotted-line artefact across faces in the close-up shot (frames ~200–230). v1 is retired; the lab will re-check this on v2.
