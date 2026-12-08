# KA character animation (v3)

Component: `remotion/src/ka3/Actor3.tsx` (3D). The 2D fallback is `ka/Actor.tsx`.

## Rig
- **Legs:** a hip pivot drives the thigh (forward angle), then a knee pivot drives the shin, then the foot is kept flat. Hip height is solved each frame so the lowest foot or knee touches the ground.
- **Skirt:** hangs from the hips. Its length depends on the pose: hitched up for running, draped for kneeling. It swings with the legs and wind.
- **Torso:** leans from the hips, breathes, and sways slightly.
- **Arms:** shoulder (out and forward), then elbow bend, then hand.
- **Head:** pitch, yaw and roll, plus idle micro-motion. The face is a live canvas texture, and turning the body gives real profile and back views.

## Poses and blends
`stand`, `walk` (cycle 0.2 rad/f), `run` (0.34 rad/f, lean 0.26, bounce 7 cm), `kneel` and `sit`. Any two can be blended with `pose2` and `poseT`; for example, run into kneel over 20 frames with ease-in-out.

**Arm presets:** down, open, pray, reach, bless, heart, gesture (an animated talking hand), and swing (automatic while walking or running).

## Faces
**Emotions** (blendable with `emo`, `emo2` and `mixT`): neutral, compassion, love, joy, sad, surprised, confident, anxious, stern.

**Controls:** gaze [x, y], automatic blinking, lids, lower-lid squint, inner and outer brow, 8 mouth shapes, and talking (amplitude-modulated).

## Principles taken from the reference (apply to every shot)
1. A gesture or expression change lands on each key noun or verb of the narration.
2. Anticipation: wind up 4–8 frames before an action. Impact: a flash, dust or spark on the beat. Follow-through: settle over 6–12 frames.
3. Nothing holds perfectly still for more than about 1.5 s; idle breathing, blinks and head drift run all the time.
4. Reactions: cut to a listener's face for emotional beats.
5. Use props to make words physical (gold chest, coins, scroll, counter).

## Known gaps (next)
- Hands are mittens; there are no fingers.
- No cloth simulation.
- Walk and run have no foot-contact IK on slopes.
- Head turns are not yet driven automatically by gaze targets.

## v4 additions (8 Dec 2026)
- Skin uses a smooth ramp (LinearFilter, 188→255) and does not receive hard cast shadows → no light bands across faces in close-ups.
- Limbs slimmer; sleeves flare at the cuff; hands = palm + finger block + thumb.
- Thighs are robe-coloured (covered by the robe), and the hem widens when kneeling, so legs never poke through.
- Anticipation: a backward lean (`lean`) 10 frames before the kneel, then forward as the knees land; a dust burst on impact.
- Talking: `talk` animates the mouth only while that character's line plays (phrase timings from segs.json).
