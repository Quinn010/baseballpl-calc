# [Gen 9] Six by Six — Complete Mod Reference

> Single-file reference generated from the Dragon Heaven `sixbysix` mod data, canonical Gen 9 move names/categories, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Six by Six` (Gen 9 Singles, Level 100). There are **6 base species × 6 forms = 36 total legal Pokémon**.
- **Species Clause applies across forms:** every 6-Pokémon team may include **at most 1 form of each base species** (1 Kingdra, 1 Nidoqueen, 1 Bisharp, 1 Corviknight, 1 Krookodile, 1 Ogerpon).
- **Exact learnsets only:** forms do **NOT** inherit base-game learnsets. Only assign moves explicitly listed under that exact form in Section 5, and **never** use any move tagged `[BANNED]`.
- **No Terastallization (`Terastal Clause`):** omit `Tera Type:` lines and do not build sets around Tera. (`Tera Blast` is simply an 80 BP Normal-type move.)
- **Items:** standard Gen 9 items are legal **except** `King's Rock` and `Razor Fang`. `Cornerstone Mask`, `Hearthflame Mask`, and `Wellspring Mask` are modified to have **no competitive use** (Ogerpon forms may hold any legal item). **Eviolite does NOT work on Bisharp** (all Bisharp forms have `evos: null`).
- **Moves & abilities:** there are **no custom moves or custom abilities** — all moves and abilities behave identically to standard Gen 9.
- **Output format:** use standard Pokémon Showdown import/export format with **exact form names** (e.g., `Kingdra-Classic`, `Krookodile-Cave Dweller`), max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves per set.
- **Tip for sample set generation:** Section 6 lists the **14 forms currently missing sample sets** and all **24 existing sample sets** across the other 22 forms so you can match team roles and fill gaps cleanly.

## 2. Format Rules, Clauses & Bans

- **Format name:** `[Gen 9] Six by Six`
- **Description:** A Gen 9 micrometa featuring only 6 Pokémon, each with 6 forms.
- **Smogon thread:** https://www.smogon.com/forums/threads/six-by-six-slate-0-winners.3769141/
- **Ruleset:** `Standard`, `Sleep Moves Clause`, `!Sleep Clause Mod`, `Terastal Clause`, `Data Mod`
- **Banlist:** `King's Rock`, `Razor Fang`, `Baton Pass`, `Last Respects`, `Shed Tail`
- **Allowed tiers:** `King`, `Queen`, `Bishop`, `Knight`, `Rook`, `Pawn` (Ogerpon-Teal-Tera is `Illegal`).

### Modified Items

All three Ogerpon masks are nerfed to do nothing:

- **Cornerstone Mask:** No competitive use.
- **Hearthflame Mask:** No competitive use.
- **Wellspring Mask:** No competitive use.

*(Note: `Sleep Moves Clause` and standard Evasion/OHKO clauses ban sleep-inducing, OHKO, and evasion-boosting moves; these are tagged `[BANNED]` inline in Section 5 alongside `Baton Pass`, `Last Respects`, and `Shed Tail`. Note also that `Yawn` is tagged `[BANNED]` in Section 5 as a precaution under sleep clauses — check the live server validator if you specifically want to verify `Yawn` or `Smokescreen`/`Sand Attack`/`Swagger`.)*

## 3. All 36 Pokémon — Summary Table

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| King | Kingdra-Classic | Water / Dragon | Berserk / Heatproof / Dry Skin (H) | 90 | 70 | 80 | 130 | 90 | 90 | 550 | 152 |
| King | Kingdra-Brinepool | Water / Poison | Storm Drain / Purifying Salt / Dry Skin (H) | 130 | 35 | 105 | 130 | 85 | 65 | 550 | 152 |
| King | Kingdra-Druid | Steel / Dragon | Berserk / Heatproof / Water Absorb (H) | 105 | 65 | 90 | 120 | 120 | 50 | 550 | 152 |
| King | Kingdra-Bard | Water / Fairy | Punk Rock / Cute Charm / Dancer (H) | 90 | 70 | 80 | 130 | 100 | 80 | 550 | 152 |
| King | Kingdra-Gourmet | Normal / Dragon | Emergency Exit / Thick Fat / Poison Heal (H) | 110 | 110 | 80 | 90 | 100 | 60 | 550 | 152 |
| King | Kingdra-Ancient | Fire / Grass | Competitive / Heatproof / Protosynthesis (H) | 89 | 89 | 91 | 111 | 91 | 79 | 550 | 152 |
| Queen | Nidoqueen-Classic | Poison / Ground | Poison Point / Cheek Pouch / Serene Grace (H) | 135 | 115 | 60 | 90 | 85 | 55 | 540 | 60 |
| Queen | Nidoqueen-Erudite | Psychic / Ground | Cute Charm / Regenerator / Serene Grace (H) | 95 | 100 | 80 | 115 | 110 | 40 | 540 | 60 |
| Queen | Nidoqueen-Volcanic | Fire / Ground | Flame Body / Cheek Pouch / Sheer Force (H) | 125 | 75 | 100 | 110 | 75 | 55 | 540 | 60 |
| Queen | Nidoqueen-Rosegold | Poison / Grass | Rough Skin / Cheek Pouch / Shield Dust (H) | 125 | 70 | 100 | 100 | 85 | 60 | 540 | 60 |
| Queen | Nidoqueen-Shaman | Poison / Ghost | Toxic Chain / Regenerator / Sheer Force (H) | 95 | 120 | 60 | 90 | 80 | 95 | 540 | 60 |
| Queen | Nidoqueen-Jasper | Poison / Rock | Clear Body / Earth Eater / Sand Stream (H) | 135 | 125 | 70 | 80 | 85 | 45 | 540 | 60 |
| Bishop | Bisharp-Centurion | Fighting / Steel | Overcoat / Technician / Solar Power (H) | 70 | 140 | 115 | 55 | 70 | 70 | 520 | 70 |
| Bishop | Bisharp-Savage | Grass / Steel | Bulletproof / Technician / Leaf Guard (H) | 90 | 110 | 135 | 40 | 80 | 65 | 520 | 70 |
| Bishop | Bisharp-Ronin | Fighting / Poison | Overcoat / Technician / Dry Skin (H) | 70 | 115 | 110 | 45 | 70 | 110 | 520 | 70 |
| Bishop | Bisharp-Mantis | Dark / Bug | Overcoat / Sharpness / Orichalcum Pulse (H) | 80 | 120 | 105 | 45 | 85 | 85 | 520 | 70 |
| Bishop | Bisharp-Revenant | Ghost / Steel | Magic Bounce / Mirror Armor / Justified (H) | 80 | 135 | 120 | 45 | 70 | 70 | 520 | 70 |
| Bishop | Bisharp-Assassin | Fighting / Ice | Dazzling / No Guard / Slush Rush (H) | 80 | 130 | 110 | 55 | 70 | 75 | 520 | 70 |
| Knight | Corviknight-Thunderbird | Flying / Electric | Pickpocket / Quick Feet / Drizzle (H) | 85 | 55 | 105 | 115 | 85 | 85 | 530 | 75 |
| Knight | Corviknight-Genie | Flying / Ground | Intimidate / Sand Force / Prankster (H) | 89 | 45 | 95 | 120 | 90 | 91 | 530 | 75 |
| Knight | Corviknight-Yeti | Flying / Ice | Mummy / Quick Feet / Snow Warning (H) | 85 | 55 | 80 | 96 | 110 | 104 | 530 | 75 |
| Knight | Corviknight-Analytical | Psychic / Electric | Pickpocket / Flare Boost / Psychic Surge (H) | 85 | 55 | 80 | 110 | 85 | 115 | 530 | 75 |
| Knight | Corviknight-Martian | Psychic / Steel | Iron Barbs / Quick Feet / Hadron Engine (H) | 95 | 45 | 120 | 100 | 105 | 65 | 530 | 75 |
| Knight | Corviknight-Falcon | Flying / Fighting | Pickpocket / Guts / Delta Stream (H) | 86 | 95 | 75 | 75 | 85 | 114 | 530 | 75 |
| Rook | Krookodile-Infernal | Fire / Dark | Magic Guard / Wonder Skin / Sturdy (H) | 90 | 80 | 85 | 105 | 90 | 100 | 550 | 96.3 |
| Rook | Krookodile-Abyssal | Ground / Dark | Rock Head / Wonder Skin / Multiscale (H) | 90 | 120 | 85 | 75 | 90 | 90 | 550 | 96.3 |
| Rook | Krookodile-Wetlander | Grass / Water | Rock Head / Wonder Skin / Wind Rider (H) | 100 | 100 | 75 | 85 | 110 | 80 | 550 | 96.3 |
| Rook | Krookodile-Cave Dweller | Fire / Rock | Magic Guard / Wonder Skin / Sturdy (H) | 80 | 110 | 75 | 85 | 80 | 120 | 550 | 96.3 |
| Rook | Krookodile-Cliffside | Dragon / Dark | Intimidate / Merciless / Mold Breaker (H) | 90 | 70 | 85 | 115 | 80 | 110 | 550 | 96.3 |
| Rook | Krookodile-Quantum | Electric / Rock | Rock Head / Prankster / Sturdy (H) | 95 | 100 | 85 | 85 | 85 | 100 | 550 | 96.3 |
| Pawn | Ogerpon-Muerta | Fairy / Ghost | Wandering Spirit | 90 | 120 | 70 | 100 | 90 | 130 | 600 | 39.8 |
| Pawn | Ogerpon-Easter | Fairy / Normal | Pickpocket | 105 | 95 | 95 | 110 | 80 | 115 | 600 | 39.8 |
| Pawn | Ogerpon-Ankh | Ghost | Mummy / Good as Gold (H) | 85 | 130 | 70 | 130 | 90 | 95 | 600 | 39.8 |
| Pawn | Ogerpon-Eid | Water / Ghost | Tangling Hair | 95 | 98 | 100 | 105 | 110 | 92 | 600 | 39.8 |
| Pawn | Ogerpon-Vessel | Bug / Fighting | Trace | 95 | 115 | 80 | 80 | 80 | 150 | 600 | 39.8 |
| Pawn | Ogerpon-Kitsune | Fairy | Protean | 100 | 100 | 100 | 100 | 100 | 100 | 600 | 39.8 |

## 4. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 150 | Ogerpon-Vessel | 336 | 399 | 438 | 657 | 876 |
| 130 | Ogerpon-Muerta | 296 | 359 | 394 | 591 | 788 |
| 120 | Krookodile-Cave Dweller | 276 | 339 | 372 | 558 | 744 |
| 115 | Corviknight-Analytical, Ogerpon-Easter | 266 | 329 | 361 | 541 | 722 |
| 114 | Corviknight-Falcon | 264 | 327 | 359 | 538 | 718 |
| 110 | Bisharp-Ronin, Krookodile-Cliffside | 256 | 319 | 350 | 525 | 700 |
| 104 | Corviknight-Yeti | 244 | 307 | 337 | 505 | 674 |
| 100 | Krookodile-Infernal, Krookodile-Quantum, Ogerpon-Kitsune | 236 | 299 | 328 | 492 | 656 |
| 95 | Nidoqueen-Shaman, Ogerpon-Ankh | 226 | 289 | 317 | 475 | 634 |
| 92 | Ogerpon-Eid | 220 | 283 | 311 | 466 | 622 |
| 91 | Corviknight-Genie | 218 | 281 | 309 | 463 | 618 |
| 90 | Kingdra-Classic, Krookodile-Abyssal | 216 | 279 | 306 | 459 | 612 |
| 85 | Bisharp-Mantis, Corviknight-Thunderbird | 206 | 269 | 295 | 442 | 590 |
| 80 | Kingdra-Bard, Krookodile-Wetlander | 196 | 259 | 284 | 426 | 568 |
| 79 | Kingdra-Ancient | 194 | 257 | 282 | 423 | 564 |
| 75 | Bisharp-Assassin | 186 | 249 | 273 | 409 | 546 |
| 70 | Bisharp-Centurion, Bisharp-Revenant | 176 | 239 | 262 | 393 | 524 |
| 65 | Kingdra-Brinepool, Bisharp-Savage, Corviknight-Martian | 166 | 229 | 251 | 376 | 502 |
| 60 | Kingdra-Gourmet, Nidoqueen-Rosegold | 156 | 219 | 240 | 360 | 480 |
| 55 | Nidoqueen-Classic, Nidoqueen-Volcanic | 146 | 209 | 229 | 343 | 458 |
| 50 | Kingdra-Druid | 136 | 199 | 218 | 327 | 436 |
| 45 | Nidoqueen-Jasper | 126 | 189 | 207 | 310 | 414 |
| 40 | Nidoqueen-Erudite | 116 | 179 | 196 | 294 | 392 |

## 5. Complete Per-Pokémon Profiles & Legal Learnsets (All 36 Forms)

### King — Kingdra

#### Kingdra-Classic

- **Tier:** King
- **Types:** Water / Dragon
- **Abilities:** Berserk / Heatproof / Dry Skin (H)
- **Base Stats:** HP 90 / Atk 70 / Def 80 / SpA 130 / SpD 90 / Spe 90 (**BST 550**)
- **Weight:** 152 kg
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 57

- **Physical (18):** Aqua Jet, Body Slam, Breaking Swipe, Double-Edge, Dragon Hammer, Dragon Rush, Dragon Tail, Facade, Flail, Flip Turn, Giga Impact, Knock Off, Liquidation, Outrage, Scale Shot, Take Down, Waterfall, Wave Crash
- **Special (22):** Aurora Beam, Blizzard, Bubble Beam, Chilling Water, Clear Smog, Draco Meteor, Dragon Breath, Dragon Pulse, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Muddy Water, Scald, Surf, Swift, Tera Blast, Twister, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (17):** Agility, Disable, Dragon Cheer, Dragon Dance, Endure, Focus Energy, Leer, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Yawn [BANNED]

#### Kingdra-Brinepool

- **Tier:** King
- **Types:** Water / Poison
- **Abilities:** Storm Drain / Purifying Salt / Dry Skin (H)
- **Base Stats:** HP 130 / Atk 35 / Def 105 / SpA 130 / SpD 85 / Spe 65 (**BST 550**)
- **Weight:** 152 kg
- **Aliases:** `brinepool`, `pool`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 54

- **Physical (15):** Aqua Jet, Body Slam, Double-Edge, Dragon Tail, Facade, Flail, Flip Turn, Giga Impact, Gunk Shot, Knock Off, Liquidation, Mortal Spin, Take Down, Waterfall, Wave Crash
- **Special (22):** Acid, Acid Spray, Bubble Beam, Chilling Water, Clear Smog, Hydro Pump, Hyper Beam, Icy Wind, Muddy Water, Scald, Sludge, Sludge Bomb, Sludge Wave, Surf, Swift, Tera Blast, Venoshock, Water Gun, Water Pulse, Water Shuriken, Weather Ball, Whirlpool
- **Status (17):** Agility, Aqua Ring, Disable, Endure, Focus Energy, Leer, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Toxic, Yawn [BANNED]

#### Kingdra-Druid

- **Tier:** King
- **Types:** Steel / Dragon
- **Abilities:** Berserk / Heatproof / Water Absorb (H)
- **Base Stats:** HP 105 / Atk 65 / Def 90 / SpA 120 / SpD 120 / Spe 50 (**BST 550**)
- **Weight:** 152 kg
- **Aliases:** `druid`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 56

- **Physical (16):** Body Slam, Breaking Swipe, Double-Edge, Dragon Rush, Dragon Tail, Facade, Flail, Giga Impact, Hard Press, Iron Head, Metal Burst, Outrage, Scale Shot, Smart Strike, Steel Wing, Take Down
- **Special (22):** Aurora Beam, Bubble Beam, Chilling Water, Doom Desire, Draco Meteor, Dragon Breath, Dragon Pulse, Flamethrower, Flash Cannon, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Steel Beam, Swift, Tachyon Cutter, Tera Blast, Twister, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (18):** Calm Mind, Disable, Dragon Cheer, Endure, Focus Energy, Leer, Metal Sound, Parting Shot, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Yawn [BANNED]

#### Kingdra-Bard

- **Tier:** King
- **Types:** Water / Fairy
- **Abilities:** Punk Rock / Cute Charm / Dancer (H)
- **Base Stats:** HP 90 / Atk 70 / Def 80 / SpA 130 / SpD 100 / Spe 80 (**BST 550**)
- **Weight:** 152 kg
- **Aliases:** `bard`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 53

- **Physical (13):** Aqua Jet, Body Slam, Breaking Swipe, Double-Edge, Facade, Flail, Flip Turn, Giga Impact, Knock Off, Liquidation, Spirit Break, Take Down, Waterfall
- **Special (23):** Alluring Voice, Aurora Beam, Blizzard, Bubble Beam, Chilling Water, Clear Smog, Dragon Breath, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Moonblast, Muddy Water, Psychic Noise, Scald, Surf, Swift, Tera Blast, Twister, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (17):** Agility, Disable, Dragon Cheer, Endure, Focus Energy, Leer, Moonlight, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Yawn [BANNED]

#### Kingdra-Gourmet

- **Tier:** King
- **Types:** Normal / Dragon
- **Abilities:** Emergency Exit / Thick Fat / Poison Heal (H)
- **Base Stats:** HP 110 / Atk 110 / Def 80 / SpA 90 / SpD 100 / Spe 60 (**BST 550**)
- **Weight:** 152 kg
- **Aliases:** `gourmet`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 48

- **Physical (16):** Body Slam, Breaking Swipe, Double-Edge, Dragon Rush, Dragon Tail, Facade, Fake Out, Flail, Flip Turn, Giga Impact, Knock Off, Order Up, Outrage, Rapid Spin, Scale Shot, Take Down
- **Special (10):** Chilling Water, Clear Smog, Draco Meteor, Dragon Breath, Hyper Beam, Icy Wind, Swift, Tera Blast, Twister, Whirlpool
- **Status (22):** Baneful Bunker, Defog, Disable, Dragon Cheer, Endure, Focus Energy, Glare, Heal Bell, Leer, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Toxic, Whirlwind, Wish, Yawn [BANNED]

#### Kingdra-Ancient

- **Tier:** King
- **Types:** Fire / Grass
- **Abilities:** Competitive / Heatproof / Protosynthesis (H)
- **Base Stats:** HP 89 / Atk 89 / Def 91 / SpA 111 / SpD 91 / Spe 79 (**BST 550**)
- **Weight:** 152 kg
- **Aliases:** `ancient`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 56

- **Physical (15):** Body Slam, Breaking Swipe, Double-Edge, Dragon Rush, Facade, Flail, Flare Blitz, Flip Turn, Giga Impact, Knock Off, Liquidation, Outrage, Scale Shot, Seed Bomb, Take Down
- **Special (23):** Aurora Beam, Bubble Beam, Chilling Water, Clear Smog, Dragon Breath, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Hydro Pump, Hyper Beam, Icy Wind, Leaf Storm, Muddy Water, Overheat, Scald, Swift, Tera Blast, Twister, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (18):** Agility, Disable, Dragon Cheer, Endure, Focus Energy, Leech Seed, Leer, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Splash, Substitute, Synthesis, Yawn [BANNED]

### Queen — Nidoqueen

#### Nidoqueen-Classic

- **Tier:** Queen
- **Types:** Poison / Ground
- **Abilities:** Poison Point / Cheek Pouch / Serene Grace (H)
- **Base Stats:** HP 135 / Atk 115 / Def 60 / SpA 90 / SpD 85 / Spe 55 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 122

- **Physical (57):** Aerial Ace, Aqua Tail, Barb Barrage, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Cut, Dig, Double Kick, Dragon Tail, Drill Run, Dynamic Punch, Earthquake, Facade, Fire Punch, Fissure [BANNED], Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, High Horsepower, Horn Drill [BANNED], Ice Punch, Iron Tail, Mega Kick, Outrage, Pay Day, Poison Fang, Poison Jab, Poison Sting, Poison Tail, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Seismic Toss, Shadow Claw, Smack Down, Stomping Tantrum, Stone Edge, Strength, Sucker Punch, Super Fang, Superpower, Tackle, Take Down, Thief, Throat Chop, Thunder Punch
- **Special (30):** Blizzard, Bubble Beam, Dragon Pulse, Earth Power, Echoed Voice, Fire Blast, Flamethrower, Focus Blast, Hex, Hyper Beam, Ice Beam, Icy Wind, Incinerate, Mud Shot, Mud-Slap, Round, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Surf, Tera Blast, Thunder, Thunderbolt, Uproar, Venoshock, Water Gun, Water Pulse, Whirlpool
- **Status (35):** Attract, Charm, Confide, Curse, Defense Curl, Detect, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Growl, Helping Hand, Hone Claws, Mimic, Protect, Quash, Rain Dance, Reflect, Rest, Roar, Sandstorm, Slack Off, Sleep Talk, Spikes, Substitute, Sunny Day, Supersonic, Swagger, Tail Whip, Taunt, Torment, Toxic, Toxic Spikes, Wish

#### Nidoqueen-Erudite

- **Tier:** Queen
- **Types:** Psychic / Ground
- **Abilities:** Cute Charm / Regenerator / Serene Grace (H)
- **Base Stats:** HP 95 / Atk 100 / Def 80 / SpA 115 / SpD 110 / Spe 40 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Aliases:** `erudite`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 118

- **Physical (47):** Aerial Ace, Aqua Tail, Beat Up, Bite, Body Slam, Bulldoze, Counter, Crunch, Cut, Dig, Double Kick, Dragon Tail, Drill Run, Earthquake, Facade, Fire Punch, Fissure [BANNED], Fling, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, High Horsepower, Horn Drill [BANNED], Ice Punch, Iron Tail, Mega Kick, Pay Day, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Seismic Toss, Shadow Claw, Smack Down, Stomping Tantrum, Stone Edge, Strength, Super Fang, Tackle, Take Down, Thief, Throat Chop, Thunder Punch, Zen Headbutt
- **Special (33):** Blizzard, Bubble Beam, Confusion, Dragon Pulse, Earth Power, Echoed Voice, Expanding Force, Fire Blast, Flamethrower, Focus Blast, Future Sight, Hyper Beam, Ice Beam, Icy Wind, Incinerate, Mud Shot, Mud-Slap, Psybeam, Psychic, Psychic Noise, Psyshock, Round, Shadow Ball, Shock Wave, Snore, Surf, Tera Blast, Thunder, Thunderbolt, Uproar, Water Gun, Water Pulse, Whirlpool
- **Status (38):** Amnesia, Attract, Calm Mind, Charm, Chilly Reception, Confide, Curse, Defense Curl, Detect, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Growl, Heal Pulse, Helping Hand, Hone Claws, Imprison, Magic Room, Mimic, Protect, Psychic Terrain, Rain Dance, Reflect, Rest, Roar, Sandstorm, Skill Swap, Sleep Talk, Substitute, Sunny Day, Supersonic, Tail Whip, Taunt, Trick Room, Wish, Wonder Room

#### Nidoqueen-Volcanic

- **Tier:** Queen
- **Types:** Fire / Ground
- **Abilities:** Flame Body / Cheek Pouch / Sheer Force (H)
- **Base Stats:** HP 125 / Atk 75 / Def 100 / SpA 110 / SpD 75 / Spe 55 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Aliases:** `volcanic`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 110

- **Physical (51):** Aerial Ace, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Dig, Double Kick, Dragon Tail, Drill Run, Dynamic Punch, Earthquake, Facade, Fire Punch, Fissure [BANNED], Flare Blitz, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, Heat Crash, High Horsepower, Horn Drill [BANNED], Iron Tail, Mega Kick, Outrage, Pay Day, Poison Tail, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Seismic Toss, Stomping Tantrum, Stone Edge, Strength, Sucker Punch, Super Fang, Superpower, Tackle, Take Down, Temper Flare, Thief, Throat Chop, Thunder Punch
- **Special (25):** Dragon Pulse, Earth Power, Echoed Voice, Ember, Fire Blast, Fire Spin, Flamethrower, Focus Blast, Hyper Beam, Ice Beam, Incinerate, Lava Plume, Meteor Beam, Mud Shot, Mud-Slap, Overheat, Power Gem, Round, Shadow Ball, Shock Wave, Snore, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (34):** Attract, Charm, Confide, Curse, Defense Curl, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Follow Me, Growl, Helping Hand, Hone Claws, Mimic, Protect, Quash, Rain Dance, Reflect, Rest, Roar, Sandstorm, Sleep Talk, Spikes, Stealth Rock, Substitute, Sunny Day, Supersonic, Swagger, Tail Whip, Taunt, Torment, Will-O-Wisp, Wish

#### Nidoqueen-Rosegold

- **Tier:** Queen
- **Types:** Poison / Grass
- **Abilities:** Rough Skin / Cheek Pouch / Shield Dust (H)
- **Base Stats:** HP 125 / Atk 70 / Def 100 / SpA 100 / SpD 85 / Spe 60 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Aliases:** `rosegold`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 116

- **Physical (49):** Aerial Ace, Aqua Tail, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Dig, Double Kick, Dragon Tail, Drill Run, Dynamic Punch, Facade, Fire Punch, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, Horn Drill [BANNED], Ice Punch, Iron Tail, Mega Kick, Pay Day, Poison Fang, Poison Jab, Poison Sting, Poison Tail, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Seismic Toss, Shadow Claw, Stomping Tantrum, Stone Edge, Strength, Sucker Punch, Super Fang, Superpower, Tackle, Take Down, Thief, Throat Chop
- **Special (30):** Absorb, Blizzard, Bubble Beam, Dragon Pulse, Earth Power, Echoed Voice, Energy Ball, Flamethrower, Focus Blast, Giga Drain, Hex, Hyper Beam, Icy Wind, Incinerate, Leaf Storm, Mud-Slap, Round, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Surf, Tera Blast, Thunder, Uproar, Venoshock, Water Gun, Water Pulse, Whirlpool
- **Status (37):** Attract, Charm, Confide, Curse, Defense Curl, Detect, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Growl, Helping Hand, Hone Claws, Leech Seed, Mimic, Protect, Quash, Rain Dance, Reflect, Rest, Roar, Sandstorm, Slack Off, Sleep Talk, Spikes, Spiky Shield, Substitute, Sunny Day, Supersonic, Swagger, Tail Whip, Taunt, Torment, Toxic, Toxic Spikes, Wish

#### Nidoqueen-Shaman

- **Tier:** Queen
- **Types:** Poison / Ghost
- **Abilities:** Toxic Chain / Regenerator / Sheer Force (H)
- **Base Stats:** HP 95 / Atk 120 / Def 60 / SpA 90 / SpD 80 / Spe 95 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Aliases:** `shaman`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 109

- **Physical (45):** Aerial Ace, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Dig, Double Kick, Drill Run, Dynamic Punch, Earthquake, Facade, Fissure [BANNED], Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, Horn Drill [BANNED], Iron Tail, Lick, Mega Kick, Pay Day, Poison Fang, Poison Jab, Poison Sting, Poison Tail, Poltergeist, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Seismic Toss, Shadow Claw, Shadow Sneak, Stomping Tantrum, Strength, Super Fang, Superpower, Tackle, Take Down, Thief
- **Special (28):** Bubble Beam, Earth Power, Echoed Voice, Fire Blast, Flamethrower, Focus Blast, Hex, Hyper Beam, Ice Beam, Icy Wind, Incinerate, Mud Shot, Mud-Slap, Round, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Surf, Tera Blast, Thunder, Thunderbolt, Uproar, Venoshock, Water Gun, Water Pulse, Whirlpool
- **Status (36):** Attract, Charm, Confide, Curse, Defense Curl, Detect, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Growl, Helping Hand, Hone Claws, Mimic, Protect, Quash, Rain Dance, Reflect, Rest, Roar, Sandstorm, Slack Off, Sleep Talk, Spikes, Substitute, Sunny Day, Supersonic, Swagger, Tail Whip, Taunt, Torment, Toxic, Toxic Spikes, Will-O-Wisp, Wish

#### Nidoqueen-Jasper

- **Tier:** Queen
- **Types:** Poison / Rock
- **Abilities:** Clear Body / Earth Eater / Sand Stream (H)
- **Base Stats:** HP 135 / Atk 125 / Def 70 / SpA 80 / SpD 85 / Spe 45 (**BST 540**)
- **Weight:** 60 kg
- **Gender:** F
- **Aliases:** `jas`, `jasper`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 115

- **Physical (56):** Accelerock, Aerial Ace, Aqua Tail, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Dig, Double Kick, Dragon Tail, Drill Run, Dynamic Punch, Earthquake, Facade, Fire Punch, Fissure [BANNED], Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Headbutt, High Horsepower, Horn Drill [BANNED], Ice Punch, Iron Tail, Mega Kick, Outrage, Pay Day, Poison Fang, Poison Jab, Poison Sting, Poison Tail, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Salt Cure, Sand Tomb, Scratch, Seismic Toss, Shadow Claw, Stomping Tantrum, Stone Edge, Strength, Super Fang, Superpower, Tackle, Take Down, Thief, Throat Chop, Thunder Punch
- **Special (27):** Blizzard, Bubble Beam, Dragon Pulse, Earth Power, Echoed Voice, Fire Blast, Flamethrower, Focus Blast, Hyper Beam, Ice Beam, Icy Wind, Incinerate, Mud Shot, Mud-Slap, Round, Shadow Ball, Shock Wave, Sludge Bomb, Snore, Tera Blast, Thunder, Thunderbolt, Uproar, Venoshock, Water Gun, Water Pulse, Whirlpool
- **Status (32):** Attract, Charm, Confide, Curse, Defense Curl, Disable, Double Team [BANNED], Endure, Flatter, Focus Energy, Glare, Growl, Helping Hand, Hone Claws, Mimic, Protect, Quash, Rain Dance, Reflect, Rest, Roar, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Supersonic, Swagger, Tail Whip, Taunt, Torment, Toxic

### Bishop — Bisharp

#### Bisharp-Centurion

- **Tier:** Bishop
- **Types:** Fighting / Steel
- **Abilities:** Overcoat / Technician / Solar Power (H)
- **Base Stats:** HP 70 / Atk 140 / Def 115 / SpA 55 / SpD 70 / Spe 70 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `centurion`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 67

- **Physical (35):** Body Press, Brick Break, Bulldoze, Bullet Punch, Dig, Drain Punch, Dynamic Punch, Facade, False Swipe, Feint, Fling, Focus Punch, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Hammer Arm, Headbutt, Iron Head, Low Kick, Low Sweep, Metal Burst, Metal Claw, Night Slash, Poison Jab, Retaliate, Reversal, Scratch, Shadow Claw, Slash, Superpower, Take Down, Thief, Upper Hand, X-Scissor
- **Special (8):** Air Slash, Flash Cannon, Focus Blast, Grass Knot, Hyper Beam, Steel Beam, Tera Blast, Weather Ball
- **Status (24):** Bulk Up, Coaching, Curse, Detect, Endure, Iron Defense, Leer, Mean Look, Metal Sound, Protect, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Switcheroo, Swords Dance, Taunt, Thunder Wave, Torment, Wide Guard

#### Bisharp-Savage

- **Tier:** Bishop
- **Types:** Grass / Steel
- **Abilities:** Bulletproof / Technician / Leaf Guard (H)
- **Base Stats:** HP 90 / Atk 110 / Def 135 / SpA 40 / SpD 80 / Spe 65 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `savage`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 70

- **Physical (40):** Body Press, Branch Poke, Brick Break, Bulldoze, Bullet Punch, Bullet Seed, Dig, Dynamic Punch, Facade, False Swipe, Feint, Fling, Focus Punch, Foul Play, Fury Cutter, Giga Impact, Grassy Glide, Guillotine [BANNED], Headbutt, Iron Head, Knock Off, Leaf Blade, Leafage, Low Sweep, Metal Burst, Metal Claw, Night Slash, Poison Jab, Power Whip, Razor Leaf, Retaliate, Reversal, Scratch, Seed Bomb, Slash, Superpower, Take Down, Thief, Vine Whip, X-Scissor
- **Special (8):** Absorb, Flash Cannon, Grass Knot, Hyper Beam, Mega Drain, Steel Beam, Tera Blast, Weather Ball
- **Status (22):** Bulk Up, Coaching, Curse, Endure, Grassy Terrain, Iron Defense, Leech Seed, Leer, Mean Look, Metal Sound, Protect, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Thunder Wave, Torment, Wide Guard

#### Bisharp-Ronin

- **Tier:** Bishop
- **Types:** Fighting / Poison
- **Abilities:** Overcoat / Technician / Dry Skin (H)
- **Base Stats:** HP 70 / Atk 115 / Def 110 / SpA 45 / SpD 70 / Spe 110 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `ronin`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 65

- **Physical (35):** Barb Barrage, Body Press, Brick Break, Bulldoze, Cross Poison, Dig, Drain Punch, Dynamic Punch, Facade, False Swipe, Feint, Fling, Focus Punch, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Headbutt, Low Kick, Low Sweep, Mortal Spin, Night Slash, Poison Jab, Poison Sting, Retaliate, Reversal, Sacred Sword, Scratch, Shadow Claw, Slash, Take Down, Thief, U-turn, Upper Hand, X-Scissor
- **Special (9):** Acid, Acid Spray, Air Slash, Focus Blast, Hyper Beam, Sludge Bomb, Tera Blast, Venoshock, Weather Ball
- **Status (21):** Coaching, Detect, Encore, Endure, Leer, Mean Look, Poison Gas, Protect, Rest, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Switcheroo, Taunt, Torment, Toxic, Toxic Spikes, Wide Guard

#### Bisharp-Mantis

- **Tier:** Bishop
- **Types:** Dark / Bug
- **Abilities:** Overcoat / Sharpness / Orichalcum Pulse (H)
- **Base Stats:** HP 80 / Atk 120 / Def 105 / SpA 45 / SpD 85 / Spe 85 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `mantis`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 54

- **Physical (28):** Bitter Blade, Bulldoze, Ceaseless Edge, Dig, Facade, False Swipe, Feint, First Impression, Fling, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Knock Off, Leech Life, Low Kick, Night Slash, Poison Jab, Retaliate, Reversal, Scratch, Shadow Claw, Slash, Solar Blade, Sucker Punch, Take Down, Thief, X-Scissor
- **Special (6):** Bug Buzz, Dark Pulse, Hyper Beam, Snarl, Tera Blast, Weather Ball
- **Status (20):** Agility, Curse, Detect, Endure, Leer, Mean Look, Protect, Rest, Scary Face, Sleep Talk, Spite, String Shot, Substitute, Sunny Day, Switcheroo, Swords Dance, Taunt, Torment, Toxic, Wide Guard

#### Bisharp-Revenant

- **Tier:** Bishop
- **Types:** Ghost / Steel
- **Abilities:** Magic Bounce / Mirror Armor / Justified (H)
- **Base Stats:** HP 80 / Atk 135 / Def 120 / SpA 45 / SpD 70 / Spe 70 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `revenant`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 65

- **Physical (34):** Behemoth Blade, Brick Break, Bulldoze, Dig, Drain Punch, Facade, False Swipe, Feint, Fling, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Headbutt, Iron Head, Low Sweep, Metal Burst, Metal Claw, Night Slash, Phantom Force, Poison Jab, Poltergeist, Retaliate, Reversal, Sacred Sword, Scratch, Shadow Claw, Shadow Sneak, Slash, Superpower, Take Down, Thief, Upper Hand, X-Scissor
- **Special (9):** Flash Cannon, Focus Blast, Hex, Hyper Beam, Night Shade, Shadow Ball, Steel Beam, Tera Blast, Weather Ball
- **Status (22):** Coaching, Curse, Detect, Endure, Iron Defense, Leer, Mean Look, Metal Sound, Protect, Recover, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swords Dance, Thunder Wave, Torment, Wide Guard

#### Bisharp-Assassin

- **Tier:** Bishop
- **Types:** Fighting / Ice
- **Abilities:** Dazzling / No Guard / Slush Rush (H)
- **Base Stats:** HP 80 / Atk 130 / Def 110 / SpA 55 / SpD 70 / Spe 75 (**BST 520**)
- **Weight:** 70 kg
- **Evolution:** Standalone (`evos: null`, `prevo: null` — Eviolite does NOT work)
- **Aliases:** `ass`, `assassin`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 63

- **Physical (36):** Body Press, Brick Break, Bulldoze, Dig, Drain Punch, Dynamic Punch, Facade, False Swipe, Feint, Fling, Focus Punch, Foul Play, Fury Cutter, Giga Impact, Hammer Arm, Headbutt, Ice Shard, Ice Spinner, Low Kick, Low Sweep, Mach Punch, Metal Burst, Metal Claw, Night Slash, Poison Jab, Retaliate, Reversal, Sacred Sword, Scratch, Shadow Claw, Slash, Take Down, Thief, Triple Axel, Upper Hand, X-Scissor
- **Special (6):** Blizzard, Focus Blast, Grass Knot, Hyper Beam, Tera Blast, Weather Ball
- **Status (21):** Aurora Veil, Coaching, Curse, Detect, Endure, Leer, Mean Look, Metal Sound, Parting Shot, Protect, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Taunt, Torment, Wide Guard

### Knight — Corviknight

#### Corviknight-Thunderbird

- **Tier:** Knight
- **Types:** Flying / Electric
- **Abilities:** Pickpocket / Quick Feet / Drizzle (H)
- **Base Stats:** HP 85 / Atk 55 / Def 105 / SpA 115 / SpD 85 / Spe 85 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `thunderbird`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 60

- **Physical (22):** Acrobatics, Aerial Ace, Body Press, Body Slam, Brave Bird, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Fly, Fury Attack, Giga Impact, Peck, Pluck, Power Trip, Sky Attack, Spark, Supercell Slam, Take Down, Thief, U-turn, Wild Charge
- **Special (15):** Air Cutter, Air Slash, Charge Beam, Discharge, Electro Ball, Heat Wave, Hurricane, Hyper Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch, Zap Cannon
- **Status (23):** Agility, Curse, Defog, Electric Terrain, Endure, Fake Tears, Hone Claws, Iron Defense, Leer, Light Screen, Protect, Rain Dance, Reflect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Spite, Substitute, Swagger, Tailwind

#### Corviknight-Genie

- **Tier:** Knight
- **Types:** Flying / Ground
- **Abilities:** Intimidate / Sand Force / Prankster (H)
- **Base Stats:** HP 89 / Atk 45 / Def 95 / SpA 120 / SpD 90 / Spe 91 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `genie`
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 59

- **Physical (19):** Acrobatics, Aerial Ace, Body Slam, Dig, Double-Edge, Dual Wingbeat, Earthquake, Facade, Fly, Fury Attack, Giga Impact, Peck, Pluck, Power Trip, Sky Attack, Spark, Take Down, Thief, U-turn
- **Special (15):** Air Cutter, Charge Beam, Earth Power, Electro Ball, Heat Wave, Hyper Beam, Power Gem, Sandsear Storm, Scorching Sands, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch
- **Status (25):** Agility, Calm Mind, Curse, Defog, Electric Terrain, Endure, Fake Tears, Hone Claws, Iron Defense, Leer, Light Screen, Protect, Rain Dance, Reflect, Rest, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Spite, Stealth Rock, Substitute, Swagger, Tailwind

#### Corviknight-Yeti

- **Tier:** Knight
- **Types:** Flying / Ice
- **Abilities:** Mummy / Quick Feet / Snow Warning (H)
- **Base Stats:** HP 85 / Atk 55 / Def 80 / SpA 96 / SpD 110 / Spe 104 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `yeti`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 55

- **Physical (18):** Acrobatics, Aerial Ace, Brave Bird, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Fly, Fury Attack, Giga Impact, Ice Shard, Ice Spinner, Icicle Spear, Peck, Pluck, Sky Attack, Take Down, Thief
- **Special (15):** Air Cutter, Air Slash, Bleakwind Storm, Blizzard, Chilling Water, Hurricane, Hyper Beam, Ice Beam, Icy Wind, Powder Snow, Swift, Tera Blast, Volt Switch, Water Pulse, Weather Ball
- **Status (22):** Curse, Defog, Encore, Endure, Fake Tears, Haze, Leer, Light Screen, Mist, Protect, Reflect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Snowscape, Spite, Substitute, Swagger, Tailwind

#### Corviknight-Analytical

- **Tier:** Knight
- **Types:** Psychic / Electric
- **Abilities:** Pickpocket / Flare Boost / Psychic Surge (H)
- **Base Stats:** HP 85 / Atk 55 / Def 80 / SpA 110 / SpD 85 / Spe 115 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `anal`, `analytical`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 56

- **Physical (20):** Acrobatics, Aerial Ace, Body Press, Body Slam, Double-Edge, Dual Wingbeat, Facade, Fly, Fury Attack, Giga Impact, Peck, Pluck, Sky Attack, Spark, Supercell Slam, Take Down, Thief, U-turn, Wild Charge, Zen Headbutt
- **Special (15):** Charge Beam, Discharge, Electro Ball, Heat Wave, Hyper Beam, Psybeam, Psychic, Psyshock, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch, Zap Cannon
- **Status (21):** Agility, Calm Mind, Curse, Electric Terrain, Endure, Fake Tears, Leer, Light Screen, Protect, Psychic Terrain, Rain Dance, Reflect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Spite, Substitute, Swagger

#### Corviknight-Martian

- **Tier:** Knight
- **Types:** Psychic / Steel
- **Abilities:** Iron Barbs / Quick Feet / Hadron Engine (H)
- **Base Stats:** HP 95 / Atk 45 / Def 120 / SpA 100 / SpD 105 / Spe 65 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `martian`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 46

- **Physical (12):** Aerial Ace, Body Press, Body Slam, Dual Wingbeat, Fly, Giga Impact, Gyro Ball, Hard Press, Iron Head, Psycho Cut, Take Down, Zen Headbutt
- **Special (11):** Charge Beam, Doom Desire, Flash Cannon, Hyper Beam, Psybeam, Psychic, Psychic Noise, Steel Beam, Stored Power, Swift, Thunderbolt
- **Status (23):** Calm Mind, Defog, Electric Terrain, Endure, Gravity, Iron Defense, Leer, Light Screen, Protect, Psychic Terrain, Rain Dance, Reflect, Rest, Scary Face, Screech, Skill Swap, Sleep Talk, Spite, Substitute, Swagger, Taunt, Teleport, Trick Room

#### Corviknight-Falcon

- **Tier:** Knight
- **Types:** Flying / Fighting
- **Abilities:** Pickpocket / Guts / Delta Stream (H)
- **Base Stats:** HP 86 / Atk 95 / Def 75 / SpA 75 / SpD 85 / Spe 114 (**BST 530**)
- **Weight:** 75 kg
- **Aliases:** `falcon`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 54

- **Physical (25):** Acrobatics, Aerial Ace, Body Press, Body Slam, Brave Bird, Close Combat, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Fly, Flying Press, Fury Attack, Giga Impact, High Jump Kick, Knock Off, Low Kick, Peck, Pluck, Power Trip, Sky Attack, Take Down, Thief, U-turn, Wild Charge
- **Special (8):** Air Cutter, Air Slash, Focus Blast, Heat Wave, Hurricane, Hyper Beam, Swift, Tera Blast
- **Status (21):** Agility, Curse, Defog, Endure, Fake Tears, Leer, Light Screen, Protect, Rain Dance, Reflect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Spite, Substitute, Swagger, Tailwind, Taunt

### Rook — Krookodile

#### Krookodile-Infernal

- **Tier:** Rook
- **Types:** Fire / Dark
- **Abilities:** Magic Guard / Wonder Skin / Sturdy (H)
- **Base Stats:** HP 90 / Atk 80 / Def 85 / SpA 105 / SpD 90 / Spe 100 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `infernal`
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 69

- **Physical (31):** Aerial Ace, Bite, Body Slam, Breaking Swipe, Brick Break, Counter, Crunch, Double-Edge, Dragon Claw, Dragon Tail, Endeavor, Facade, Fire Fang, Fire Lash, Flame Charge, Flare Blitz, Fling, Focus Punch, Foul Play, Giga Impact, Gunk Shot, Knock Off, Lash Out, Outrage, Power Trip, Scale Shot, Shadow Claw, Take Down, Thief, Thrash, Throat Chop
- **Special (19):** Burning Jealousy, Dark Pulse, Dragon Pulse, Ember, Eruption, Fiery Wrath, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hyper Beam, Incinerate, Inferno, Magma Storm, Overheat, Sludge Bomb, Snarl, Tera Blast, Weather Ball
- **Status (19):** Curse, Encore, Endure, Helping Hand, Leer, Memento, Parting Shot, Protect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Switcheroo, Taunt, Torment, Will-O-Wisp

#### Krookodile-Abyssal

- **Tier:** Rook
- **Types:** Ground / Dark
- **Abilities:** Rock Head / Wonder Skin / Multiscale (H)
- **Base Stats:** HP 90 / Atk 120 / Def 85 / SpA 75 / SpD 90 / Spe 90 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `abyss`, `abyssal`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 64

- **Physical (32):** Aerial Ace, Bite, Body Slam, Breaking Swipe, Brick Break, Counter, Crunch, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, Flame Charge, Flare Blitz, Fling, Focus Punch, Foul Play, Giga Impact, Gunk Shot, Knock Off, Lash Out, Liquidation, Outrage, Power Trip, Scale Shot, Shadow Claw, Stone Edge, Take Down, Thief, Thrash, Throat Chop
- **Special (12):** Burning Jealousy, Dragon Pulse, Ember, Fire Spin, Hydro Pump, Hyper Beam, Incinerate, Inferno, Sludge Bomb, Snarl, Tera Blast, Weather Ball
- **Status (20):** Curse, Dragon Dance, Encore, Endure, Helping Hand, Leer, Memento, Parting Shot, Protect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Switcheroo, Taunt, Torment, Will-O-Wisp

#### Krookodile-Wetlander

- **Tier:** Rook
- **Types:** Grass / Water
- **Abilities:** Rock Head / Wonder Skin / Wind Rider (H)
- **Base Stats:** HP 100 / Atk 100 / Def 75 / SpA 85 / SpD 110 / Spe 80 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `wetlander`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 59

- **Physical (31):** Aerial Ace, Aqua Jet, Bite, Body Slam, Breaking Swipe, Brick Break, Bullet Seed, Counter, Crunch, Double-Edge, Dragon Claw, Dragon Tail, Endeavor, Facade, Fling, Focus Punch, Foul Play, Giga Impact, Gunk Shot, Knock Off, Lash Out, Leaf Blade, Liquidation, Rapid Spin, Scale Shot, Take Down, Thief, Thrash, Waterfall, Wave Crash, Wood Hammer
- **Special (10):** Dragon Pulse, Giga Drain, Hyper Beam, Inferno, Mega Drain, Sludge Bomb, Snarl, Tera Blast, Weather Ball, Whirlpool
- **Status (18):** Curse, Encore, Endure, Helping Hand, Leech Seed, Leer, Protect, Rest, Scary Face, Sleep Talk, Spite, Strength Sap, Substitute, Swagger, Switcheroo, Synthesis, Taunt, Torment

#### Krookodile-Cave Dweller

- **Tier:** Rook
- **Types:** Fire / Rock
- **Abilities:** Magic Guard / Wonder Skin / Sturdy (H)
- **Base Stats:** HP 80 / Atk 110 / Def 75 / SpA 85 / SpD 80 / Spe 120 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `cave`, `cavedweller`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 59

- **Physical (23):** Aerial Ace, Body Slam, Breaking Swipe, Double-Edge, Dragon Claw, Earthquake, Endeavor, Explosion, Facade, Fire Fang, Fire Lash, Flame Charge, Flare Blitz, Giga Impact, Knock Off, Rapid Spin, Rock Blast, Rock Slide, Scale Shot, Stone Edge, Take Down, Thief, Thrash
- **Special (13):** Burning Jealousy, Dragon Pulse, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hyper Beam, Incinerate, Inferno, Overheat, Tera Blast, Weather Ball
- **Status (23):** Curse, Encore, Endure, Helping Hand, Leer, Light Screen, Memento, Parting Shot, Protect, Reflect, Rest, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swagger, Switcheroo, Tar Shot, Taunt, Torment, Will-O-Wisp

#### Krookodile-Cliffside

- **Tier:** Rook
- **Types:** Dragon / Dark
- **Abilities:** Intimidate / Merciless / Mold Breaker (H)
- **Base Stats:** HP 90 / Atk 70 / Def 85 / SpA 115 / SpD 80 / Spe 110 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `cliff`, `cliffside`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 61

- **Physical (24):** Aerial Ace, Bite, Body Slam, Breaking Swipe, Counter, Crunch, Double-Edge, Dragon Claw, Dragon Tail, Endeavor, Facade, Fire Fang, Fling, Focus Punch, Foul Play, Giga Impact, Gunk Shot, Knock Off, Power Trip, Scale Shot, Take Down, Thief, Thrash, Throat Chop
- **Special (15):** Burning Jealousy, Dark Pulse, Draco Meteor, Dragon Pulse, Ember, Fire Spin, Flamethrower, Flash Cannon, Focus Blast, Hyper Beam, Incinerate, Inferno, Snarl, Tera Blast, Weather Ball
- **Status (22):** Curse, Defog, Encore, Endure, Helping Hand, Leer, Memento, Parting Shot, Protect, Rest, Roost, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swagger, Switcheroo, Taunt, Torment, Toxic

#### Krookodile-Quantum

- **Tier:** Rook
- **Types:** Electric / Rock
- **Abilities:** Rock Head / Prankster / Sturdy (H)
- **Base Stats:** HP 95 / Atk 100 / Def 85 / SpA 85 / SpD 85 / Spe 100 (**BST 550**)
- **Weight:** 96.3 kg
- **Aliases:** `quantum`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 71

- **Physical (26):** Aerial Ace, Bite, Body Slam, Breaking Swipe, Brick Break, Counter, Double Shock, Double-Edge, Dragon Tail, Earthquake, Endeavor, Facade, Flame Charge, Fling, Focus Punch, Giga Impact, Head Smash, Knock Off, Power Trip, Rock Blast, Scale Shot, Stone Edge, Take Down, Thief, Thrash, Volt Tackle
- **Special (19):** Burning Jealousy, Discharge, Dragon Pulse, Electro Ball, Electro Shot, Ember, Fire Spin, Flamethrower, Hyper Beam, Incinerate, Inferno, Meteor Beam, Power Gem, Sludge Bomb, Snarl, Tera Blast, Thunderbolt, Volt Switch, Weather Ball
- **Status (26):** Charge, Conversion, Conversion 2, Curse, Eerie Impulse, Electric Terrain, Encore, Endure, Helping Hand, Leer, Memento, Parting Shot, Protect, Recover, Rest, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swagger, Switcheroo, Taunt, Thunder Wave, Torment

### Pawn — Ogerpon

#### Ogerpon-Muerta

- **Tier:** Pawn
- **Types:** Fairy / Ghost
- **Abilities:** Wandering Spirit
- **Base Stats:** HP 90 / Atk 120 / Def 70 / SpA 100 / SpD 90 / Spe 130 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `muerta`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 59

- **Physical (18):** Astonish, Facade, False Swipe, Fling, Giga Impact, Knock Off, Lash Out, Phantom Force, Poltergeist, Quick Attack, Retaliate, Rock Tomb, Shadow Claw, Shadow Sneak, Slam, Take Down, Throat Chop, U-turn
- **Special (11):** Dazzling Gleam, Disarming Voice, Draining Kiss, Fleur Cannon, Hex, Hyper Beam, Icy Wind, Night Shade, Shadow Ball, Tera Blast, Weather Ball
- **Status (30):** Baby-Doll Eyes, Baton Pass [BANNED], Charm, Confuse Ray, Curse, Destiny Bond, Disable, Endure, Focus Energy, Follow Me, Gravity, Growth, Helping Hand, Imprison, Magic Room, Metronome, Misty Terrain, Perish Song, Protect, Reflect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

#### Ogerpon-Easter

- **Tier:** Pawn
- **Types:** Fairy / Normal
- **Abilities:** Pickpocket
- **Base Stats:** HP 105 / Atk 95 / Def 95 / SpA 110 / SpD 80 / Spe 115 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `easter`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 63

- **Physical (17):** Body Slam, Covet, Facade, False Swipe, Feint, Fling, Giga Impact, Knock Off, Phantom Force, Play Rough, Quick Attack, Retaliate, Rock Tomb, Slam, Take Down, Throat Chop, U-turn
- **Special (13):** Dazzling Gleam, Disarming Voice, Draining Kiss, Hyper Beam, Hyper Voice, Icy Wind, Moonblast, Mystical Fire, Snore, Springtide Storm, Tera Blast, Uproar, Weather Ball
- **Status (33):** Aromatic Mist, Baby-Doll Eyes, Calm Mind, Celebrate, Charm, Confide, Confuse Ray, Decorate, Endure, Focus Energy, Follow Me, Gravity, Growth, Helping Hand, Imprison, Metronome, Misty Terrain, Play Nice, Protect, Reflect, Rest, Safeguard, Scary Face, Sleep Talk, Soft-Boiled, Spite, Stealth Rock, Stuff Cheeks, Substitute, Sweet Kiss, Taunt, Thunder Wave, Trick

#### Ogerpon-Ankh

- **Tier:** Pawn
- **Types:** Ghost
- **Abilities:** Mummy / Good as Gold (H)
- **Base Stats:** HP 85 / Atk 130 / Def 70 / SpA 130 / SpD 90 / Spe 95 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `ankh`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 53

- **Physical (17):** Astonish, Earthquake, Facade, False Swipe, Fling, Giga Impact, Knock Off, Phantom Force, Poltergeist, Retaliate, Rock Tomb, Shadow Claw, Slam, Stone Edge, Take Down, Throat Chop, U-turn
- **Special (10):** Dark Pulse, Dazzling Gleam, Disarming Voice, Earth Power, Hex, Hyper Beam, Icy Wind, Power Gem, Shadow Ball, Tera Blast
- **Status (26):** Baby-Doll Eyes, Baton Pass [BANNED], Charm, Confuse Ray, Destiny Bond, Endure, Focus Energy, Follow Me, Gravity, Growth, Helping Hand, Imprison, Magic Room, Metronome, Misty Terrain, Perish Song, Protect, Reflect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Swords Dance, Taunt, Trick

#### Ogerpon-Eid

- **Tier:** Pawn
- **Types:** Water / Ghost
- **Abilities:** Tangling Hair
- **Base Stats:** HP 95 / Atk 98 / Def 100 / SpA 105 / SpD 110 / Spe 92 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `eid`
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 56

- **Physical (13):** Astonish, False Swipe, Fling, Giga Impact, Knock Off, Lick, Liquidation, Rapid Spin, Retaliate, Shadow Claw, Slam, Take Down, Wave Crash
- **Special (10):** Chilling Water, Hex, Hyper Beam, Icy Wind, Moonblast, Shadow Ball, Surf, Water Gun, Water Pledge, Water Pulse
- **Status (33):** Aqua Ring, Baby-Doll Eyes, Baton Pass [BANNED], Celebrate, Confuse Ray, Cosmic Power, Decorate, Endure, Focus Energy, Follow Me, Gravity, Growth, Heal Bell, Helping Hand, Imprison, Instruct, Life Dew, Lunar Blessing, Lunar Dance, Magic Room, Metronome, Misty Terrain, Protect, Rain Dance, Recover, Rest, Sleep Talk, Spikes, Stealth Rock, Stuff Cheeks, Substitute, Thunder Wave, Toxic

#### Ogerpon-Vessel

- **Tier:** Pawn
- **Types:** Bug / Fighting
- **Abilities:** Trace
- **Base Stats:** HP 95 / Atk 115 / Def 80 / SpA 80 / SpD 80 / Spe 150 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `vessel`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 42

- **Physical (15):** Axe Kick, Explosion, Giga Impact, High Jump Kick, Knock Off, Leech Life, Lunge, Retaliate, Rock Tomb, Sacred Sword, Skitter Smack, Slam, Take Down, Thunderous Kick, U-turn
- **Special (3):** Hyper Beam, Icy Wind, Tera Blast
- **Status (24):** Defog, Destiny Bond, Disable, Encore, Endure, Gravity, Growth, Helping Hand, Imprison, Light Screen, Metronome, Perish Song, Protect, Reflect, Rest, Scary Face, Sleep Talk, Spikes, Spite, Substitute, Taunt, Topsy-Turvy, Toxic, Trick

#### Ogerpon-Kitsune

- **Tier:** Pawn
- **Types:** Fairy
- **Abilities:** Protean
- **Base Stats:** HP 100 / Atk 100 / Def 100 / SpA 100 / SpD 100 / Spe 100 (**BST 600**)
- **Weight:** 39.8 kg
- **Gender:** F
- **Aliases:** `kitsune`
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 49

- **Physical (17):** Aqua Step, Astonish, Blaze Kick, Facade, False Swipe, Fling, Giga Impact, Knock Off, Phantom Force, Power Whip, Retaliate, Rock Tomb, Shadow Sneak, Slam, Take Down, U-turn, Zing Zap
- **Special (11):** Aura Sphere, Dazzling Gleam, Disarming Voice, Earth Power, Flash Cannon, Hyper Beam, Icy Wind, Power Gem, Shadow Ball, Tera Blast, Weather Ball
- **Status (21):** Baby-Doll Eyes, Charm, Confuse Ray, Endure, Focus Energy, Follow Me, Gravity, Growth, Helping Hand, Imprison, Magic Room, Metronome, Misty Terrain, Protect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Transform, Trick Room

## 6. Sample Sets Status (22/36 Forms Covered, 24 Total Sets)

### Forms Currently Missing Sample Sets (14 Forms)

- **Kingdra-Classic** (King, Water/Dragon, Berserk / Heatproof / Dry Skin (H), Spe 90)
- **Kingdra-Druid** (King, Steel/Dragon, Berserk / Heatproof / Water Absorb (H), Spe 50)
- **Nidoqueen-Classic** (Queen, Poison/Ground, Poison Point / Cheek Pouch / Serene Grace (H), Spe 55)
- **Nidoqueen-Jasper** (Queen, Poison/Rock, Clear Body / Earth Eater / Sand Stream (H), Spe 45)
- **Bisharp-Centurion** (Bishop, Fighting/Steel, Overcoat / Technician / Solar Power (H), Spe 70)
- **Bisharp-Revenant** (Bishop, Ghost/Steel, Magic Bounce / Mirror Armor / Justified (H), Spe 70)
- **Corviknight-Thunderbird** (Knight, Flying/Electric, Pickpocket / Quick Feet / Drizzle (H), Spe 85)
- **Corviknight-Martian** (Knight, Psychic/Steel, Iron Barbs / Quick Feet / Hadron Engine (H), Spe 65)
- **Corviknight-Falcon** (Knight, Flying/Fighting, Pickpocket / Guts / Delta Stream (H), Spe 114)
- **Krookodile-Abyssal** (Rook, Ground/Dark, Rock Head / Wonder Skin / Multiscale (H), Spe 90)
- **Krookodile-Wetlander** (Rook, Grass/Water, Rock Head / Wonder Skin / Wind Rider (H), Spe 80)
- **Krookodile-Quantum** (Rook, Electric/Rock, Rock Head / Prankster / Sturdy (H), Spe 100)
- **Ogerpon-Muerta** (Pawn, Fairy/Ghost, Wandering Spirit, Spe 130)
- **Ogerpon-Eid** (Pawn, Water/Ghost, Tangling Hair, Spe 92)

### Existing Sample Sets (24 Sets Across 22 Forms)

```text
# Kingdra-Brinepool — Sample #3 @ Assault Vest
Kingdra-Brinepool @ Assault Vest
Ability: Purifying Salt
EVs: 248 HP / 252 SpA / 8 SpD
Quiet Nature
- Sludge Bomb
- Mortal Spin
- Flip Turn
- Hydro Pump

# Kingdra-Bard — Sample #2 @ Throat Spray
Kingdra-Bard @ Throat Spray
Ability: Punk Rock
EVs: 244 HP / 252 SpA / 4 SpD / 8 Spe
Modest Nature
IVs: 0 Atk
- Alluring Voice
- Psychic Noise
- Hydro Pump
- Agility

# Kingdra-Gourmet — Sample #4 @ Toxic Orb
Kingdra-Gourmet @ Toxic Orb
Ability: Poison Heal
EVs: 248 HP / 8 Atk / 252 SpD
Careful Nature
- Facade
- Knock Off
- Flip Turn
- Wish

# Kingdra-Ancient — Sample #1 @ Heavy-Duty Boots
Kingdra-Ancient @ Heavy-Duty Boots
Ability: Protosynthesis
EVs: 248 HP / 248 SpA / 12 Spe
Modest Nature
IVs: 0 Atk
- Fire Blast
- Giga Drain
- Aurora Beam
- Synthesis

# Nidoqueen-Erudite — Sample #3 @ Leftovers
Nidoqueen-Erudite @ Leftovers
Ability: Regenerator
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
IVs: 0 Atk
- Future Sight
- Chilly Reception
- Psyshock
- Earth Power

# Nidoqueen-Volcanic — Sample #1 @ Life Orb
Nidoqueen-Volcanic @ Life Orb
Ability: Sheer Force
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
IVs: 0 Atk
- Fire Blast
- Earth Power
- Ice Beam
- Thunderbolt

# Nidoqueen-Rosegold — Sample #2 @ Rocky Helmet
Nidoqueen-Rosegold @ Rocky Helmet
Ability: Rough Skin
EVs: 252 HP / 252 Def / 4 SpA
Bold Nature
IVs: 0 Atk
- Giga Drain
- Slack Off
- Spiky Shield
- Sludge Bomb

# Nidoqueen-Shaman — Sample #4 @ Black Sludge
Nidoqueen-Shaman @ Black Sludge
Ability: Regenerator
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
IVs: 0 Atk
- Wish
- Toxic
- Shadow Ball
- Spikes

# Bisharp-Savage — Sample #4 @ Rocky Helmet
Bisharp-Savage @ Rocky Helmet
Ability: Bulletproof
EVs: 248 HP / 8 Atk / 252 SpD
Careful Nature
- Leech Seed
- Bulk Up
- Body Press
- Iron Head

# Bisharp-Ronin — Sample #3 @ Focus Sash
Bisharp-Ronin @ Focus Sash
Ability: Technician
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Barb Barrage
- Sacred Sword
- Stealth Rock
- U-turn

# Bisharp-Mantis — Sample #1 @ Heavy-Duty Boots
Bisharp-Mantis @ Heavy-Duty Boots
Ability: Orichalcum Pulse
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Ceaseless Edge
- First Impression
- Bitter Blade
- Poison Jab

# Bisharp-Assassin — Sample #2 @ Choice Scarf
Bisharp-Assassin @ Choice Scarf
Ability: No Guard
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Dynamic Punch
- Triple Axel
- Parting Shot
- Ice Shard

# Corviknight-Genie — Sample #2 @ Light Clay
Corviknight-Genie @ Light Clay
Ability: Prankster
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Reflect
- Light Screen
- Earth Power
- Thunderbolt

# Corviknight-Genie — Sample #4 @ Heavy-Duty Boots
Corviknight-Genie @ Heavy-Duty Boots
Ability: Intimidate
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Stealth Rock
- Earth Power
- Heat Wave
- U-turn

# Corviknight-Yeti — Sample #3 @ Heavy-Duty Boots
Corviknight-Yeti @ Heavy-Duty Boots
Ability: Snow Warning
EVs: 248 HP / 252 SpA / 8 SpD
Modest Nature
IVs: 0 Atk
- Blizzard
- Bleakwind Storm
- Roost
- Volt Switch

# Corviknight-Analytical — Sample #1 @ Choice Specs
Corviknight-Analytical @ Choice Specs
Ability: Psychic Surge
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Psychic
- Thunderbolt
- Heat Wave
- U-turn

# Krookodile-Infernal — Sample #2 @ Leftovers
Krookodile-Infernal @ Leftovers
Ability: Magic Guard
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
IVs: 0 Atk
- Magma Storm
- Parting Shot
- Fiery Wrath
- Flamethrower

# Krookodile-Infernal — Sample #4 @ Leftovers
Krookodile-Infernal @ Leftovers
Ability: Magic Guard
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
IVs: 0 Atk
- Magma Storm
- Fiery Wrath
- Protect
- Parting Shot

# Krookodile-Cave Dweller — Sample #1 @ Life Orb
Krookodile-Cave Dweller @ Life Orb
Ability: Magic Guard
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Flare Blitz
- Stone Edge
- Knock Off
- Rapid Spin

# Krookodile-Cliffside — Sample #3 @ Life Orb
Krookodile-Cliffside @ Life Orb
Ability: Merciless
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Draco Meteor
- Dark Pulse
- Parting Shot
- Flash Cannon

# Ogerpon-Easter — Sample #4 @ Sitrus Berry
Ogerpon-Easter @ Sitrus Berry
Ability: Pickpocket
EVs: 252 HP / 4 Atk / 252 Spe
Naive Nature
- Knock Off
- Soft-Boiled
- Moonblast
- Taunt

# Ogerpon-Ankh — Sample #2 @ Life Orb
Ogerpon-Ankh @ Life Orb
Ability: Good as Gold
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Shadow Ball
- Earth Power
- Taunt
- Dazzling Gleam

# Ogerpon-Vessel — Sample #3 @ Focus Sash
Ogerpon-Vessel @ Focus Sash
Ability: Trace
EVs: 240 HP / 252 Atk / 16 Spe
Impish Nature
- Thunderous Kick
- Leech Life
- Encore
- Destiny Bond

# Ogerpon-Kitsune — Sample #1 @ Choice Scarf
Ogerpon-Kitsune @ Choice Scarf
Ability: Protean
EVs: 252 Atk / 4 SpA / 252 Spe
Naive Nature
- Blaze Kick
- Power Whip
- Earth Power
- U-turn

```

## 7. Aliases Reference

| Alias | Pokémon |
| --- | --- |
| `ass` | Bisharp-Assassin |
| `assassin` | Bisharp-Assassin |
| `centurion` | Bisharp-Centurion |
| `mantis` | Bisharp-Mantis |
| `revenant` | Bisharp-Revenant |
| `ronin` | Bisharp-Ronin |
| `savage` | Bisharp-Savage |
| `anal` | Corviknight-Analytical |
| `analytical` | Corviknight-Analytical |
| `falcon` | Corviknight-Falcon |
| `genie` | Corviknight-Genie |
| `martian` | Corviknight-Martian |
| `thunderbird` | Corviknight-Thunderbird |
| `yeti` | Corviknight-Yeti |
| `ancient` | Kingdra-Ancient |
| `bard` | Kingdra-Bard |
| `brinepool` | Kingdra-Brinepool |
| `pool` | Kingdra-Brinepool |
| `druid` | Kingdra-Druid |
| `gourmet` | Kingdra-Gourmet |
| `abyss` | Krookodile-Abyssal |
| `abyssal` | Krookodile-Abyssal |
| `cave` | Krookodile-Cave Dweller |
| `cavedweller` | Krookodile-Cave Dweller |
| `cliff` | Krookodile-Cliffside |
| `cliffside` | Krookodile-Cliffside |
| `infernal` | Krookodile-Infernal |
| `quantum` | Krookodile-Quantum |
| `wetlander` | Krookodile-Wetlander |
| `erudite` | Nidoqueen-Erudite |
| `jas` | Nidoqueen-Jasper |
| `jasper` | Nidoqueen-Jasper |
| `rosegold` | Nidoqueen-Rosegold |
| `shaman` | Nidoqueen-Shaman |
| `volcanic` | Nidoqueen-Volcanic |
| `ankh` | Ogerpon-Ankh |
| `easter` | Ogerpon-Easter |
| `eid` | Ogerpon-Eid |
| `kitsune` | Ogerpon-Kitsune |
| `muerta` | Ogerpon-Muerta |
| `vessel` | Ogerpon-Vessel |
