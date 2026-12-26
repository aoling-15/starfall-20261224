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

Violet corruption vs gold purified land in the same shot, split by a glowing
seam: golden grass and flowers on one side, violet thorns and cracks on the
other. A giant beast with head, horns, claws and tail looms over its boss bar,
its belly star-core pulsing as the weak point; the gold-armoured hunter's
starblade arc cuts across the boundary. Roar ripples point the way with a
bright arc and arrowheads on your side. Purify all 5 regions to wake the
final beast at the centre; death costs half your star cores, never your save.

## True counts (computed from the data tables at runtime, self-checked)

- **12 starfall beasts** — 5 region wardens + 6 wanderers + 1 final, each with
  its own real mechanic (charge, ice ring, summon, burrow, breath, dive,
  crystal armour, twin ambush, triple slam, slow field, vine walls, and the
  final beast rotating five moves), red telegraphs, a weak point worth ×1.7
  damage and 3 phases
- **36 star-core upgrades** — 9 stats × 4 rarities, drafted pick-1-of-3 after
  every purification, all three picks the same rarity each round
- **5 biomes** — ash wastes, frost tundra, violet mire, stardust dunes,
  sunken-star reef, each with corrupted/clear weather
- **20 monster species** — 5 biomes × 4 corruption tiers
- **60 landmarks** — 5 biomes × 12 kinds, on a walkable ring continent, each
  interactable for cores, healing or ultimate charge plus a line of lore
- **48 quests** — 12 hunts + 20 culls + 16 pilgrimages, chained end to end:
  finishing one link auto-accepts the next and points the way
- **32 achievements**, **73 codex entries**, **endless mode** waves

## How to play

- Move: WASD / joystick / click-to-walk — fighting within 10 seconds of spawn
- Attack: mouse click / J — 3-hit starblade combo
- Roll: Space / K — i-frames through rings and charges
- Ultimate: Q — starfall strike when charged
- Interact: E at landmarks · Map: M (gold vs violet, full ring continent) ·
  Codex: C · Mute: N
- Step-by-step guide: move → roll through the red ring → follow the ripples
- Touch: virtual joystick + four buttons. Progress auto-saves locally.

## Screenshots

![Beast fight: violet vs gold](screenshots/1-beast-fight-violet-vs-gold.jpg)
![Ring continent map](screenshots/2-ring-continent-map.jpg)
![Hunter codex](screenshots/3-hunter-codex-73-entries.jpg)
![Star-core upgrade draft](screenshots/4-star-core-upgrade-draft.jpg)

Static files under `game/`, no build step, no network requests. `main.ts`
copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
