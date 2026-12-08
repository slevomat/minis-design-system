# Approved choreographies (state 2026-11-27)

These are the animations the illustration designer approved — **a measure of style, tempo and size
of motion, and inspiration to offer the user. Never a recipe for a new piece**: what a new animation
does is always the user's call.

Times are measured from the tracks in Figma ("no background" frames). Notation: `part: field range @
from–to`. TY/TX = translation px, ROT = degrees, S = scale, OP = opacity. Every frame has a 1.8 s
timeline; the cog has no tracks. Each piece also lists what the designer **rejected — never repeat it**.

All of these live in **MiniS DS** (`mfiAVMWkxiBRGnegjqLMNW`, page `↳ Illustrations` `6486:3063`,
moved there 2026-12-07/08), in sections `<Name> – animace` (Czech names: Žárovka, Mapa, Kompas…):
the documentation frame with the main component first, then two animation frames, `bez pozadi` and
`kolo nahore`. Only the illustration designer (Jiří Klíma) changes them. Read them, export them to
video, never edit them. The older copies in the designer's WIP file (`9xKbc2sMwDZS1Tq9Thg5zu`, page
`794:1253`) still carry the dropped `kolo stred` frames; ignore those.

| Piece | Section | no bg / cog on top | Cog |
|---|---|---|---|
| Lightbulb | 6667:110227 | 6667:110303 / 6667:110394 | `#FFF3E0` |
| Map | 6667:110441 | 6667:110531 / 6667:110664 | `#E9FCE9` |
| Compass | 6667:110732 | 6667:110804 / 6667:110865 | `#FFF3E0` |
| Heart | 6667:110897 | 6667:110957 / 6667:110990 | `#FFEFEC` |
| Heart blue | 6667:111008 | 6667:111068 / 6667:111101 | `#E6F7FC` |
| Coins | 6667:111119 | 6667:111207 / 6667:111300 | `#FFF3E0` |
| Suitcase | 6667:111348 | 6667:111416 / 6667:111477 | `#E6F7FC` |
| Bell | 6667:111509 | 6667:111585 / 6667:111660 | `#FFF3E0` |
| Calendar | 6667:111699 | 6667:111795 / 6667:112102 | `#E6F7FC` |
| Gift | 6667:112257 | 6667:112328 / 6667:112431 | `#FFEFEC` |
| Lock | 6667:112484 | 6667:112556 / 6667:112621 | `#FFF3E0` |
| No internet | 6667:112654 | 6667:112736 / 6667:112823 | `#E6F7FC` |
| Feedback | 6667:112867 | 6667:112937 / 6667:113006 | `#E6F7FC` |
| Rate app | 6667:113273 | 6667:113340 / 6667:113437 | `#E6F7FC` |
| Cart | 6667:113041 | 6667:113121 / 6667:113222 — **no animation** | `#E6F7FC` |
| Email | — | no animation yet (component only in the WIP file, `3129:3056`) | — |
| Sushi set (new piece) | WIP file, Section 11 `3310:5198` | 3332:4838 (no background only) | — |

IDs drift; if one fails, find the section by name.

## The approved pieces at a glance

| Piece | What it does | Why it works |
|---|---|---|
| **Lightbulb** (the STYLE reference) | crouches, jumps, lands and lights up; rays shoot out, then it sways | anticipation → jump → landing → reward (light) |
| **Map** | the pin lifts and lands with a "boing", the paper bends under it, a dashed route to the goal lights up | the landing is an event, the paper reacts, the route arrives step by step |
| **Compass** | the case jolts, the needle spins 360° and settles like a damped spring | one clear action with a physical after-swing |
| **Heart** (both) | two "like pops": squeeze 0.94 → pop 1.14 with a hop and a tilt, springy settle | a strong, readable pop, not a heartbeat |
| **Coins** | the others fall onto the bottom coin with gravity, the stack sways and hops, two glints flash on the coins | gravity, landings in a row, the glint belongs to the coins |
| **Suitcase** | rolls in from the left leaning back, brakes, tips forward and settles springily; three wind streaks behind it | wind-up and braking, the wind is pulled into the suitcase |
| **Bell** | swings around the loop, the clapper lags behind, when the bell stops the "1" badge pops | secondary part with delay, the end filled with another beat |
| **Calendar** | turns a sheet over the rings twice like paper, the body only springs a little | paper bend with drawn poses, the body stays rigid |
| **Gift** | the lid crouches, jumps high, the bow swings, glow and confetti from the box, the lid lands | one big pose (lid 49 px up), confetti = reward |
| **Lock** | the shackle jumps and tilts (unlocked), gold "click" ticks, the arrows turn, then a sharp snap shut | metal click with ticks, a there-and-back story |
| **No internet** | bars fade and light up bottom to top, the red slash wipes through with a mask, the bars pull towards the dot | reveal with a mask, the surroundings react to the pass |
| **Feedback** | the blue bubble pops, dots pop and hop in a wave, the gold bubble pops and nudges the blue one, a gentle star, three glints | a row of parts with spacing, a gentle star (not a violent pop) |
| **Rate app** | the phone breathes in, the panel pops from the screen, stars drop one by one, a gold wave with a sheen, a ring of dots and glints | a wave across a row of parts, the sheen rides with the wave |
| **Sushi set** | chopsticks, maki and nigiri crouch, jump off the board one after another, the chopsticks click in the air, they land with a squash, the board bends, a small bounce | big parabolic jumps, staggered start, landing as an event, no effects |

## Per piece

### Lightbulb — crouch, jump, light up (the STYLE reference)
- `body`: anticipation from 0.20 (TY +3 at 0.36) → jump −16 at 0.54 → landing 0.70 with a small settle +1.5 → rest 0.84 · S 0.97–1.02 · ROT −5…+4 until 1.30 (sway).
- Light-up 0.69–0.73: overlay `glow-flash` OP 0 → 1, back to 0 by the end; glass floor OP 0.12 → 0.4. Plus stroke-colour tracks (glass outline and filament glow) — the only ones in the file.
- Rays `ray-1…5`: OP + `PATH_TRIM` 0.70–1.00, 0.02 s apart.
- The drawing is ×1.02 in the animation and the rays are shortened so the top one isn't clipped.
- **Rejected:** a bounce after landing, jelly (uneven squash).

### Map — the pin lands, the route lights up
- `pin`: first motion 0.15, lift from 0.30 → TY −38 → 0 @ 0.50–0.90, non-uniform scale 0.94–1.06 ("boing" on landing), ROT −2…+5 dying out until 1.42.
- `pin-shadow` OP 0 → 0.3; `ping` (circle) OP 0.8 → 0, S 0.3 → 1.5 @ 0.94–1.40.
- `map`: S 0.88–1.03 @ 0.55–1.14; folds OP 0 → 0.7 @ 0.55–0.92.
- Route `dash-1…9`: OP 0 → 0.8 → 0 one by one from 0.94, 0.03 s apart, fading in the same direction until 1.72.
- **Rejected:** the route running back. Careful: the map has the pin's silhouette cut out under it, so the pin must never rest moved or scaled — it lifts only briefly and lands exactly back.

### Compass — the needle spins and settles
- `illu-compass`: ROT −5…+3 @ 0.38–0.80 (case jolt).
- `needle`: one continuous damped spring (ζ 0.5, ω 6.8), −360° in total, settled at 1.78.
- **Rejected:** a "playful" version looking around with rays ("a disaster").

### Heart (both) — two "like pops"
- `illu-heart`: squeeze S 0.94 → pop 1.14 (second 1.11), TY −8 (−6), ROT −5 / +4, elastic settle. Beats 0.30–0.86 and 0.98–1.78.
- **Rejected:** a fast heartbeat, floating, a gentle double beat ("awful"). The heart wants a strong, readable pop.

### Coins — falling onto the bottom coin
- At the start only the bottom coin. `coin-4…1` fall from above with gravity: TY −349 / −316 / −283 / −249 → 0, starts 0.44 / 0.56 / 0.70 / 0.84, landings 0.72–1.08.
- After landing (+4 px at 1.28) the stack hops one by one: bottom −4, then −11, −20, −30, top −40 px @ 1.42–1.48, with TX 2–8 and ROT ±1–5°, settled by 1.68.
- Two cream four-point glints **right on the coins**: OP 0 → 1 → 0, S 0.2 → 1 → 0.2, ROT 0 → 45° @ 1.38–1.78.
- **Rejected:** flips and spins with a pulse, coins flying out of the frame, sparkles around the coins.

### Suitcase — rolls in and brakes (variant A)
- `move`: TX −330 → 0 @ 0.44–1.30 ease-out, leaning back +5°, at the stop −8° and an elastic settle until 1.8.
- Wind `streak-1…3`: three tapering light-blue streaks OP 0 → 0.85 → 0 @ 0.76–1.26, pulled into the suitcase as it brakes.
- **Rejected:** thin equal lines, wind flying forwards, dust and puffs at the wheels, anything leaving the frame.

### Bell — swings, then the badge pops
- `bell-swing`: anticipation −3°, damped swing around the loop −7.7…+12.4° @ 0.30–1.28 (period 0.28, damping 3.4).
- `clapper-swing`: 0.06 s behind, TX −29…+18, ROT −14…+9.
- `badge-pop`: only once the bell stands still, @ 1.40: OP 0 → 1 in 0.06 s, S 0.3 → 1.18 → 1, ROT −14 → 0; shadow under the badge OP 0 → 0.34.
- **Rejected:** motion ending before 1.8, a slow dying swing, the bell jolting when the "1" appears.

### Calendar — turns a sheet twice (variant A)
- Two flips (≈ 0.48 and 1.08): front sheet `flip-N-front` S_Y 1 → 0.01 towards the hinge, the back = drawn poses `flap-65…149` switched every 1/30 s (`HOLD`), behind the rings.
- Shade `shade` OP 0 → 0.22. The body springs at most 2 %: S_X 0.99–1.02, S_Y 0.98–1.01, TY −2…+2.6.
- **Rejected:** a rigid board or box, a bulging shape, bending at the top, holes for the rings, the sheet continuing through the rings, 5 % springing.

### Gift — the lid jumps, confetti
- `lid-pop`: slow anticipation down +7 until 0.90 → jump −49 at 1.00–1.12 → landing until 1.8, ROT −9…+6 · `bow-left/right`: ROT ±9–11° · `box-squash` width 0.98–1.03, height 0.955–1.025.
- `gift-glow` OP 0 → 0.9 → 0 @ 0.94–1.30 · 14 confetti OP 0 → 1 → 0 @ 0.96–1.70 (spread up to 163 px, rotation up to 495°).
- The whole drawing sways a little (TX ±2, ROT ±0.9°).

### Lock — the shackle springs, the arrows turn, it snaps shut
- `lock-move` (body + shackle + keyhole + ticks, without the badge): TY −19…+2, tilt +6° on the left corner @ 0.46–1.28; S_Y 0.99 (1.5 % settle).
- `Shackle`: 2 px anticipation down, then TY −33, ROT 22° around the left leg @ 0.50–1.26.
- `click-ticks` (gold "click" ticks) OP 0 → 1 → 0 · badge S 1 → 1.06 · arrows ROT −360° @ 0.58–1.24 · snap at 1.36.
- **Rejected:** a plain lift (poor), wobbling or springing body (jelly), turning the shackle in depth, appearing from nothing, jumping with the badge, tilting around the centre.

### No internet — signal fades, lights up, the slash wipes through
- `wifi-dot` S 0.92–1.10 from 0.30 · overlays `dim top/mid/bottom` OP 0 → 0.78 from 0.42 (whitening, not transparency — the cog would show through).
- Light-up bottom to top at 0.62 / 0.72 / 0.82.
- `slash-wipe` (mask): TX, TY −287 → 0 @ 1.04–1.34; `red-slash` S 1.02 · slash shadow OP 0 → 1.
- The bars pull 5 % towards the dot as it passes (S 0.95, TY up to 9 px) at 1.12 / 1.18 / 1.24, back by 1.78.
- **Rejected:** Wi-Fi shaking on impact, broadcasting ticks with a scale-up, the slash dropping from above.

### Feedback — bubbles pop (an approved exception: from empty)
- `bubble-blue` pop @ 0.12: S 0.3 → 1.08 → 1, ROT −8 → 0 · dots `dot-1…3` S 0 → 1.23 → 1 @ 0.32 / 0.40 / 0.48, then a −10 px hop in a wave.
- `bubble-gold` pop @ 0.88 (ROT +8 → 0), nudges the blue one · `star` gently @ 0.94: S 0.55 → 1.06 → 1, ROT −30 → 0.
- Three glints outside the gold bubble @ 1.02 / 1.12 / 1.20.
- **Rejected:** a version without the appearance (boring), ≈ 1.3× pop overshoot, a violent star pop with a spin ("it would make me jump"), tiny cross-shaped glints.

### Rate app — the panel pops, the stars turn gold (v5, awaiting approval)
- Phone: anticipation and hop TY −10…+2 @ 0.30–1.60.
- `rating` (panel): pop @ 0.44, S 0.3 → 1.08 → 1, ROT −5 → 0.
- Stars 1–5: drop from above @ 0.64 + 0.07·i (TY −28 → 0, ROT −70 → 0, S 0.3 → 1).
- Gold wave: overlays `Rating / flash i` OP 0 → 1 → 0 (the stars end white as in the static drawing) and a pulse S 1.28 @ 1.00 + 0.05·i; the sheen (a white band in a mask) runs **with the wave** 0.94–1.30.
- Ring of 14 dots `rate-burst` @ 1.16–1.58, three glints @ 1.30 / 1.36 / 1.40.
- **Rejected:** the first version ("boring"), emphasis on the fifth star only (all five need it), a sheen out of rhythm with the colour change.

### Sushi set — everything jumps off the board (APPROVED 2026-11-27) — frame `3332:4838`
- 0.30–0.44: crouch — maki and nigiri S_Y 0.92, chopsticks drop 4 px and turn −3°, the board bends 3 px.
- Take-off staggered: maki 0.44, chopsticks 0.47, nigiri 0.50 (S_Y 0.92 → 1.05 in 0.08 s).
- Parabolic flight 0.44 s: maki 58 px, chopsticks 50 px, nigiri 46 px; tilt maki −9°, nigiri +8°, chopsticks +8°; shadows fade. In the air the chopsticks click twice (0.66 and 0.82, ±2.2°).
- Landing 0.88–0.94: S_Y 0.90 and springing back, the board bends 5 px (maki) and 3 px (nigiri).
- A second small bounce 0.22 s (≈ 22 % of the height), elastic settle by ≈ 1.3 s.
- No glints, ticks or somersaults.
- **Rejected on the way:** (1) small hops and a chopstick click — "really bad" (small, no story); (2) the maki chopsticks slowly lift, hold, return — "crazy, no dynamics, amateur"; (3) maki chopsticks thrown into a somersault, a glint on the fish, ticks after landing — "I can't imagine sushi doing a somersault"; (4) maki chopsticks lift briskly, sway and drop — "close", the designer wanted both chopsticks and food to jump.

### Cart
The animation was dropped ("throw out the cart animation, it's bad"). A tip-over and spill was
tried; the rims didn't move with the basket, the shake wasn't visible, and the shapes at the handles
fell apart. The cart stays static until the designer says otherwise.

## General lessons
- The action should run until 1.8 s. Fill the end with another beat (badge, snap), not with slowing down.
- Solve "boring" with another beat or accent, not with more time or a bigger amplitude.
- When the designer says "every illustration", do every one — not a pilot on three.
- Figma Motion can't bend paper and other flexible things; use drawn poses switched frame by frame.
