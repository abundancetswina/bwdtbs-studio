# Animation Engine 2.0 — project status

Branch: `engine-v2`. Production on `main` is untouched. Last updated: 1 Dec 2026, session 3.

## Overall progress: ~43 %
Weights: 1 Foundation 20 %, 2 Movement & acting 20 %, 3 Interactions 15 %, 4 Cinematic direction & environments 15 %, 5 Automation 20 %, 6 Pilot 10 %.
| Phase | Done | Still open |
|---|---|---|
| 1 Foundation | 90 % | rear-view faces/hair basic; per-character movement styles |
| 2 Movement & acting | 55 % | done: kneel, fall at someone's knees, sit/stand, bow, pray, reach, recoil, turn, walk, acting layer (listening nods, blinks, brow beats, gaze, idle drift). Open: run with flight phase, fall + get up, uneven ground, carry, hand-holding |
| 3 Interactions | 35 % | done: shoulder touch, hands on a rope, embrace v1. Open: prop attachment points, two-hand carry, hand-holding, sitting on furniture contact |
| 4 Cinema + environments | 35 % | done: shot list with focus/zoom/screen position, close-ups driven by head joints, depth of field, water glitter + reflections + ripples, boat heave/roll that reacts to the catch, fish, splashes, clouds, birds. Open: over-the-shoulder, eyeline/screen-direction checks, fire/smoke, cloth wind on mantles, crowds |
| 5 Automation | 10 % | done: safe renderer with defect scan + automatic re-render. Open: scene-direction JSON, caching |
| 6 Pilot | 15 % | a 30 s Luke 5:5–10 DRAFT exists (integration test, not the final demonstration) |

## Honest scores (from the Luke 5 draft render + lab renders)
| Category | Target | Now | Evidence / gap |
|---|---|---|---|
| Character design | 9 | 7 | head ≈ 32–35 % of height (lab `proportions`), distinct Jesus/Peter; bowed torso reads as a block; only 4 characters |
| Body movement | 8 | 6 | kneel/fall at knees reads; walks mostly hidden by robes; no run/fall/get-up yet |
| Emotional acting | 8 | 6 | listener nods/blinks on phrase ends, eye contact, fear → wonder arc; still stiff between beats |
| Lip sync | 9 | 7 | Rhubarb shapes per frame; no blending between shapes; not yet reviewed with audio by a person |
| Interaction | 8 | 6 | rope grip, hand on back/shoulder follow the bodies; one hand often hidden |
| Lighting | 8 | 6 | form shading, rim, bounce, scene ambient tint (lab `light`); still flatter than Season 1/2 |
| Camera | 9 | 6 | 8 shots with motivated framing and DOF; no over-the-shoulder; close-up framing on Peter is loose |
| Environments | 8 | 6 | living water and boats; no fire/smoke/cloth wind yet |
| Biblical accuracy | 10 | 9 | v8–10 restaged on the water (v1 test wrongly had it on shore); inferred staging labelled in code; needs an independent fact-check before release |
| Rendering | budget | 30 s in 4.3 min incl. QA | a 60 s video would take ~8.5 min: above the ~5 min target |

## Defects found and fixed this session
- "Dotted-line" face glitch (v1 test): React key collisions left stale eyes on screen. Fixed (also in rig v2 ears/eyes/arms/legs).
- Garbled/tiled frames in sequential renders: SVG blur on a zoomed group (fixed with CSS blur), giant shading masks (fixed: masks sized to each shape), remaining rare Chromium glitches caught and re-rendered by `pipeline/v2_render.py`.

## Side-by-side
`compare_v2b_2026-12-01.jpg`: Season 1/2 original · V2 this morning · V2 now (bigger heads, light model, depth of field, living water).
