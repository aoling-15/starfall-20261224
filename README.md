[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/aoling-15/starfall-20261224/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/aoling-15/starfall-20261224/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

# STARFALL HUNTER 星骸猎场 — purify a beast and its land flips gold: terrain, weather and monsters change on the spot | 12 beasts, 36 upgrades, 5 biomes, 20 species, 60 landmarks, 48 quests, 32 achievements, endless mode

Bounty: https://make.fun/c/best-open-world-game-20261224-0000

A fallen star has stained a ring continent violet. You hunt the starfall beasts
with a starblade — **every beast you purify flips the ground under it from
violet corruption to gold, on the spot**: the terrain blooms, the weather
clears, and the monsters devolve. The map is won back one sword-stroke at a
time. Follow the roar ripples: the denser the rings, the closer the beast.

## The hook, in one frame

Violet corruption vs gold purified land in the same shot, a giant beast with
its boss bar in the middle, roar ripples pointing the way, your hunt route
drawn across the ring continent. Purify all 5 regions to wake the final beast
at the centre; death costs half your star cores, never your save.

## True counts (computed from the data tables at runtime, self-checked)

- **12 starfall beasts** — 5 region wardens + 6 wanderers + 1 final, each with
  a named mechanic, a weak point and 3 phases
- **36 star-core upgrades** — 9 stats × 4 rarities, drafted pick-1-of-3 after
  every purification
- **5 biomes** — ash wastes, frost tundra, violet mire, stardust dunes,
  sunken-star reef, each with corrupted/clear weather
- **20 monster species** — 5 biomes × 4 corruption tiers
- **60 landmarks** — 5 biomes × 12 kinds, on a walkable ring continent
- **48 quests** — 12 hunts + 20 culls + 16 pilgrimages
- **32 achievements**, **73 codex entries**, **endless mode** waves

## How to play

- Move: WASD / joystick / click-to-walk — fighting within 10 seconds of spawn
- Attack: mouse click / J — 3-hit starblade combo
- Roll: Space / K — i-frames through rings and charges
- Ultimate: Q — starfall strike when charged
- Map: M (gold vs violet regions, hunt route, landmarks) · Codex: C · Mute: N
- Touch: virtual joystick + four buttons. Progress auto-saves locally.

## Screenshots

![Beast fight: violet vs gold](screenshots/1-beast-fight-violet-vs-gold.jpg)
![Ring continent map](screenshots/2-ring-continent-map.jpg)
![Hunter codex](screenshots/3-hunter-codex-73-entries.jpg)
![Star-core upgrade draft](screenshots/4-star-core-upgrade-draft.jpg)

Static files under `game/`, no build step, no network requests. `main.ts`
copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
