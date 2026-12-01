# Rendering technology review (1 Dec 2026)

Question: should Engine V2 stay on SVG in Remotion, or move (partly) to Canvas, WebGL/Three.js or procedural 3D?

## Evidence from this session (SVG in Remotion, 2-vCPU cloud machine, no GPU)
- Speed is good: a 30 s, 900-frame two-character scene (rig v2, light model, water, reflections, depth of field) renders in ~3.5 min plus ~1 min for audio/encode/QA.
- Stability is the weak point. Three real defects were found and fixed:
  1. React key collisions left stale copies of eyes/arms on screen (ghost trails). Fixed in code (unique keys).
  2. An SVG `feGaussianBlur` on a large, camera-zoomed group corrupted ~25 % of frames (tiled garbage). Fixed by blurring a separate layer with CSS `filter: blur()`.
  3. Even after that, Chromium occasionally corrupts a frame (0–7 per 900). Handled by `pipeline/v2_render.py`: renders an image sequence, scans every frame (`v2_scan.py`), re-renders bad frames, then encodes.
- Look: SVG gives crisp, consistent 2D characters and full code control, but "3D-like" form needs layered tricks (shifted-shape shading masks, rim and bounce light); it will never get true soft shadows, occlusion or perspective.

## Options
| Option | Visual quality | Speed (this machine) | Cost | Remotion fit | Automation | Hardware | Maintenance |
|---|---|---|---|---|---|---|---|
| SVG (current) | good stylised 2D; 2.5D via tricks | measured: fast | free | native | excellent (pure functions) | CPU fine | low–medium (needs the defect scanner) |
| Canvas 2D | similar to SVG, cheaper blurs/gradients, no DOM | likely faster for many particles; not measured | free | supported (`<canvas>` in a component) | good | CPU fine | medium (rewrite drawing code) |
| WebGL / Three.js (`@remotion/three` is already installed) | real lighting, soft shadows, depth of field, perspective camera; matches the Season 1/2 3D look best | unknown: CPU-only software WebGL is likely slow; needs a benchmark | free (open source) | official package | good, but scenes and characters must be built as 3D assets | a GPU machine would help a lot | high (3D modelling, rigging, materials) |
| Hybrid: 3D environments (Three.js) + 2D SVG characters | strong depth/lighting in sets, characters stay simple to animate | unknown | free | possible (layered) | good | GPU helps | medium–high |
| Procedural 3D in Blender (headless, free) | highest (true 3D renders, like Season 1/2) | slow on CPU (minutes per frame for nice lighting) | free software; GPU time would cost | outside Remotion (render frames, composite) | scriptable with Python | GPU strongly recommended | high |

## Recommendation (not a migration)
Keep SVG as the production path for now: it is fast, free and fully automatable, and today's fixes made it reliable.
Next research step (small, reversible): a one-day Three.js spike with `@remotion/three` — one lake environment with real lighting and depth of field behind the existing SVG characters — and measure render time on this CPU machine. Only if that is both clearly better-looking and within budget would a hybrid be proposed to Abundance for approval.
