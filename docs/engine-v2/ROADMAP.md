# Animation Engine 2.0 — roadmap

1. **Foundation** (in progress): audit, benchmarks, skeletal rig, lip sync, face controls. Remaining: 3/4 + profile views, hand shapes, more characters.
2. **Movement and acting**: walk/run cycles with anticipation and follow-through, sit, stand up, kneel (true), bow, pray, reach, pick up, carry, recoil, fall, cry, laugh, celebrate, listen, turn around; eye-line targeting ("look at character X").
3. **Character interactions**: attachment points on hands for props (scrolls, nets, sacks), embrace, hand-holding, sitting on furniture, exchanges.
4. **Cinematic direction**: shot library (establishing, wide, medium, close-up, extreme close-up, over-the-shoulder, POV, reaction), screen-direction and eyeline rules, focus pulls, foreground occlusion; living environments (water, fire, wind, cloth, crowds, weather, day/night).
5. **Production automation**: a JSON scene-direction format (shots, positions, dialogue timing, emotions, gestures, camera, lighting, sound) that the engine renders directly; asset/lip-sync caching; QA tools (contact sheets, lip-sync check, framing check).
6. **Pilot**: Luke 5:1–11 short (calling of Peter) made fully with the new engine, side by side with an old-system version.

Rule for every phase: the daily series keeps running on `main`; the new engine is switched on for daily videos only after Abundance approves a pilot.
