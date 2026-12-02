# BWDTBS character bible (Season 1/2 look, locked)

Built 2 Dec 2026 from the original clips in `remotion/public/lib` that have no `made` date. Reference frames are in `docs/ref/`.
Code: `remotion/src/S1Cast.tsx` (`S1Toon` component + `S1CAST`, the only place a character's design is defined).

## Which originals are "the look"

The originals come in two styles. **Copy only the first one.**

| Use this: 3D-world originals | Don't copy: flat originals |
|---|---|
| jesus_crowd, jesus_sunset, temple_day, temple_night, garden_night, manger, house_child, caravan_star, town_star, tomb_risen, angry_crowd, night_room, meadow, storm_sea | well_noon, world_families, shepherds_night, rome_forum, moriah_walk, tent_stars, noah_ark, sinai_mountain, galilee_boat, prodigal_return |
| Characters stand in lit 3D sets: perspective ground, textures (bricks, grass, sand), real cast shadows, haze, depth | Flat painted backdrops, stubby legs, big eyes, big grins, pink cheeks |

The 26 Nov–2 Dec scenes copied the flat style, which is why they looked childish.

## Body (every adult)

- **Head ≈ 1/3 of total height, and wider than the body** (about 1.25× the tunic's width). Feet → top of head: head 33%, garment 37%, legs 30%.
- **Garment**: rounded shoulders, straight sides, flat hem just above mid-shin. Women wear a long robe to the ground (no legs showing).
- **Diagonal sash** from the left shoulder to the right hip, about 1/6 of the body's width. **Thin gold belt** at two-thirds of the way down.
- **Arms**: thin taupe lines (not black), small dark dot hands. Arms hang close to the body.
- **Legs**: long, thin, taupe-grey with a thin dark edge. **Small flat brown feet**, not big black blobs.
- **Kids**: same parts, shorter legs, slightly bigger head ratio. **Babies**: swaddled oval, small round face, closed eyes.

## Face

- **Eyes**: small dark dots, set close together just above the middle of the face. Blink now and then. Only when surprised: white round eyes with dark pupils (the magi in house_child).
- **Brows**: short, level strokes in the hair colour. Furrowed only when stern. Women: no visible brows (the headcloth band sits on the brow line).
- **Mouth**: SMALL. Calm = short flat line; smile = small soft curve; talking = small dark oval opening and closing; surprised = small "o". **No big open grins, no teeth, no tongue, no blush.**
- **Beards**: a dark bowl over the chin and lower cheeks starting just under the mouth, with **5 thin vertical hatch lines** in a lighter tone, plus a small curved moustache. Grey beards (elders, magi2) use darker hatch lines.

## Head coverings

- **Jesus**: dark-brown hair frames the whole face like a hood (shoulder-length), with a straight fringe low on the forehead, a faint centre parting line and a full hatched beard.
- **Headcloth** (Mary, Joseph, shepherds, elders, townspeople): off-white ring around the face that drapes down to the shoulders, with a **coloured band across the forehead** (blue for Mary, green for Joseph).
- **Magi**: thick wrapped turban (gold, cream or rust) with a coloured trim band; rich robes (purple, red, teal) with gold sashes.

## Line and light

- Outline: dark plum `#2a1a22` (not pure black), medium weight.
- **Soft 3D shading**: every face, garment, hair and headcloth has a gradient, lighter at the upper left and darker at the lower right. No hard cel shadows.
- Characters take the scene's light: warm in lamp light, blue-grey at night (`World` tints them).
- **Cast shadows** come from the 3D light (the invisible body proxy in `Kit3D`), long and soft, falling the same way for every object in the shot.

## Sets (backgrounds)

- Real perspective 3D sets with `Kit3D.World`: textured ground (grass with tiny flowers, sand, brick, cobbles, hay), walls with texture, distant hills in haze, lakes and sky gradients.
- One clear light source per shot: a hazy sun disc, a glowing manger, a star with a halo, a moon beam (garden_night).
- **Camera**: low (about chest height), a slow push or drift. Often a big foreground figure cropped at the frame edge (jesus_crowd, manger) to give depth.
- The vertical frame is narrow: sideways it shows only about ±0.19 × the distance to the subject. Keep the main people inside that.

## The cast (`S1CAST`)

| Name | Design |
|---|---|
| `jesus` | white robe, blue sash, gold belt, dark-brown framing hair, hatched beard |
| `mary` | long blue robe, gold belt, off-white headcloth, blue band |
| `joseph` | brown tunic, olive sash, headcloth with green band, dark beard |
| `baby`, `child_jesus` | cream swaddle / small white tunic with blue sash |
| `shepherd`, `shepherd2`, `shepherd_old` | brown/olive/purple tunics, headcloths, staffs |
| `magi1`, `magi2`, `magi3` | purple + gold turban, red + cream turban (grey beard), teal + rust turban |
| `peter`, `andrew`, `john`, `thomas`, `matthew`, `paul` | the disciples' fixed colours |
| `elder`, `villager`, `villwoman`, `woman2`, `child`, `roman` | crowd people |
| `angel` | white robe, gold sash, wings, light hair (light-filled scenes only) |
| `skeptic`, `friend` | the show's pair, if they ever appear outside the stage |

New recurring people get one new `S1CAST` entry. **Scenes never pass their own colours.**

## Rules for every new scene

1. People come only from `S1CAST`, drawn by `S1Toon` (2D scenes) or `World ... s1` (3D scenes).
2. Default expressions: `calm` / `smile` / `talk`. Use `wow`, `stern`, `sad` and `peace` only when the line calls for it.
3. **Before rendering**, put the still next to the closest original frame from `docs/ref/` and check the head ratio, face, outline and light. If it looks more like the flat set than the 3D-world set, fix it first.
