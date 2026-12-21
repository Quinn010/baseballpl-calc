# [Gen 9] Crossover Chaos (Ver. C) — Complete Mod Reference

> Single-file reference generated from the mod source data, canonical Gen 9 move/ability/item descriptions, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Crossover Chaos [Ver. C]` (Gen 9 National Dex Singles, **Level 100**).
- **No Terastallization (`Terastal Clause`):** omit `Tera Type:` lines and do not build sets around Tera.
- **Megas & signature Z-Crystals ARE legal; all 18 generic Z-Crystals are BANNED:**
  - **Mega Stones:** `Pittite` (`Pit-Mega`), `Bowsite` (`Bowser-Mega`), `Peachite` (`Peach-Mega`), `Midbusite` (`Midbus-Mega`), `Imperial Chip` (`Usapyon-Mega`).
  - **Signature Z-Crystals:** `Bondium Z` (Luigi + `Tri Attack`), `Suwakium Z` (Suwako + `Muddy Water`), `Ananium Z` (Ana + `Biotic Grenade`), `Metaknightium Z` (Meta Knight + `Dimensional Cape`), `Corrinium Z` (Corrin + `Liquidation`), `Morium Z` (Morian + `Brave Bird`), `Monokumium Z` (Monokuma + `Punishment Time`).
- **Banned moves:** do NOT use any move tagged `[BANNED]` (OHKO, Evasion, and Sleep Moves Clause).
- **Exact learnsets only:** do NOT assume vanilla Pokémon moves not listed in Section 6.
- **Output format:** standard Pokémon Showdown import/export format with exact names, max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves.

## 2. Format Rules, Clauses, Bans & Special Mechanics

- **Format:** `[Gen 9] Crossover Chaos (Ver. C)` (Singles, Level 100)
- **Description:** Video game character crossover National Dex micrometa with 50 legal entries (including Megas), custom moves/abilities, and signature Z-Crystals (generic Z-Crystals banned).
- **Smogon Thread:** https://www.smogon.com/forums/threads/gen-9-crossover-chaos-ver-c.3757316/
- **Ruleset:** `Standard NatDex`, `OHKO Clause`, `Evasion Moves Clause`, `Species Clause`, `Dynamax Clause`, `Data Mod`, `Sleep Moves Clause`, `Terastal Clause`, `Mega Data Mod`
- **Banlist:** `Buginium Z`, `Darkinium Z`, `Dragonium Z`, `Electrium Z`, `Fairium Z`, `Fightinium Z`, `Firium Z`, `Flyinium Z`, `Ghostium Z`, `Grassium Z`, `Groundium Z`, `Icium Z`, `Normalium Z`, `Poisonium Z`, `Psychium Z`, `Rockium Z`, `Steelium Z`, `Waterium Z`
- **Allowed tiers:** `CC OU`

`OHKO Clause`, `Evasion Moves Clause`, and `Sleep Moves Clause` ban OHKO, evasion-boosting, and sleep-inducing moves (tagged `[BANNED]` in Section 6). Note: `Yawn` is tagged `[BANNED]` as a precaution under sleep clauses.

### Special Mechanics & Excluded Entries

- **Generic Z-Crystals banned:** all 18 type Z-Crystals (`Buginium Z`–`Waterium Z`) are banned; only the 7 character-specific signature Z-Crystals listed in Section 3c are legal.
- **Upstream learnset typo skipped:** `Hornet` has an invalid move ID `frustrationreturn` in the upstream DH2 `learnsets.ts` file; it is excluded from Hornet's learnset below.

## 3. Custom & Modified Abilities, Moves, and Items

### 3a. Custom & Modified Abilities (11)

| Ability | Description |
| --- | --- |
| Blinding Light | This Pokemon's Attack is raised 1 stage if hit by a Bug attack; Bug immunity. |
| Blood-Fueled | Restores 1/8 of own max HP, rounded down, upon hitting another Pokemon with a contact move. |
| Domain of Ice | Reduce first attack damage recieved: 30% if phys, 50% if spec. |
| Gifts Given | This Pokemonuses Stockpile if it attacks and KOes another Pokemon. |
| Launched Fist | Punch moves: 1.2x power & become special. |
| Luigi Logic | This Pokemon blocks certain Status moves and bounces them back to the user. |
| Omagatoki | This Pokemon's attacks that are super effective against the target do 1.25x damage. |
| Pandemonic Feast | Multi-hit moves hit the maximum number of times, and use the higher attacking stat when calculating damage. |
| Shadow Pounce | Pokemon making contact with this Pokemon lose 1/8 of their max HP. |
| Stormwing Matriarch | Rock moves are less effective against this Pokemon. Taking rock damage boosts speed. |
| Young Lion | Move before target: attack becomes multihit with second hit being 0.3x power |

### 3b. Custom & Modified Moves (49)

| Move | Type | Cat | BP | Acc | PP | Prio | Description |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Amputator | Dark | Physical | 75 | 100% | 10 | 0 | User recovers 50% of the damage dealt. |
| Binding Blade | Fire | Physical | 100 | 100% | 5 | 0 | User recovers 50% of the damage dealt. |
| Biotic Grenade | Poison | Special | 80 | 100% | 10 | 0 | If foe: blocks healing for 2 turns. If ally: heals 50%. |
| Blazing Torque *(Modified vanilla)* | Fire | Physical | 80 | 100% | 10 | 0 | 30% chance to burn the target. |
| Bubble Swathe | Water | Physical | 85 | 100% | 10 | 0 | Suppresses pivoting effects of target's moves for 2 turns. |
| Bunny Beam | Ice | Physical | 90 | — | 10 | 0 | This move does not check accuracy. |
| Coral Strike | Water | Physical | 60 | 100% | 15 | 0 | Power is doubled if target side has Stealth Rock active. |
| Dimensional Cape | Dark | Status | — | — | 15 | 0 | Switches and makes incoming ally immune to entry hazards. |
| Dragon Fang | Dragon | Physical | 95 | 100% | 15 | 0 | User gains Dragon type before attacking. |
| Engine Blowback | Fire | Special | 60 | 100% | 10 | -6 | Forces the target to switch to a random ally. |
| Final Strike | Fairy | Special | 130 | 90% | 5 | 0 | Lowers the user's Sp. Atk by 1. |
| Fire Pledge | Fire | Special | 80 | 100% | 10 | 0 | Use with Grass or Water Pledge for added effect. |
| Force-A-Nature | Flying | Physical | 50 | 90% | 15 | 0 | Hits twice. |
| Froggy Braves the Wind and Rain | Normal | Special | 180 | — | Z-Move | 0 | [Z-Move] Sets rain. |
| Frostbite Breath | Ice | Physical | 80 | 100% | 10 | 0 | Hits the target for their lower defensive stat. |
| G-Max Steelsurge | Steel | Physical | 10 | — | 5 | 0 | Base move affects power. Foes: Steel hazard. |
| Galaxia Darkness | Dark | Status | — | — | Z-Move | 0 | [Z-Move] User becomes semi-invulnerable for one turn and slicing attacks used next turn have damaged doubled |
| Gemstone Rush | Rock | Physical | 90 | 100% | 10 | 0 | No additional effect. |
| Gloom Breath | Dragon | Special | 95 | 100% | 15 | 0 | Lowers target Atk & SpA by 1. |
| Gossamer Storm | Bug | Physical | 95 | — | 10 | 0 | Lowers target's speed by 1 stage. |
| Halbird | Electric | Special | 90 | 100% | 10 | 0 | Damages target based on Defense, not Sp. Def. |
| Heal Block | Psychic | Status | — | 100% | 15 | 0 | For 5 turns, the foe(s) is prevented from healing. |
| Infected Dreams | Psychic | Special | 60 | 100% | 10 | 0 | 30% par. 2x power if target already paralyzed. |
| Jack Bufula | Ice | Special | 80 | 100% | 15 | 0 | 100% chance to lower the targets Special Defense by 1. |
| Linking Lighthouse Launch | Normal | Special | 175 | — | Z-Move | 0 | [Z-Move] 50% chance to burn, paralyze, or freeze. |
| Mad Milk | Normal | Status | — | 95% | 15 | 0 | Sets side condition on target that causes attackers to heal 60% damage dealt. |
| Medi-Gun | Psychic | Status | — | — | 10 | 0 | 33% healing to self. 25% healing to next incoming ally. |
| Mineralize | Rock | Special | 85 | 100% | 20 | 0 | Removes and replaces item with a Dusk Stone. |
| Molten Burst | Fire | Physical | 50 | 100% | 10 | 0 | Sets Sea of Fire for 2 turns. |
| Nano Boost | Poison | Status | — | — | Z-Move | 0 | [Z-Move] Switches and boosts incoming ally's atk, spa by 1 stage, def, spd by 2 stages. Lasts 2 turns after applying boost. If no allies remaining, boosts self. |
| Orb of Discord | Dark | Status | — | 100% | 20 | 0 | Inflicts heal block for 2 turns. User switches. |
| Poltergust | Flying | Special | 75 | 100% | 15 | 0 | For 2 turns, the target is prevented from healing. |
| Psych Bomb | Normal | Physical | 90 | 100% | 10 | 0 | Bypass protect & substitute. Hits all adjacent foes. |
| Punishment Time! | Electric | Physical | 90 | 100% | 10 | +2 | Nearly always goes first. First turn out only. |
| Revival Blessing | Normal | Status | — | — | 1 | 0 | Revives a fainted Pokemon to 50% HP. |
| Rude Buster | Dragon | Special | — | 90% | 5 | 0 | Does damage equal to 1/2 target's current HP. |
| Shade Mend | Ghost | Status | — | — | 10 | 0 | User heals 33% and cures status. |
| Spear of Gungnir | Electric | Physical | 80 | — | Z-Move | 0 | [Z-Move] Hits twice. |
| Spikes | Ground | Status | — | — | 20 | 0 | Hurts grounded foes on switch-in. Max 3 layers. |
| Splat Bomb | Poison | Physical | 90 | 100% | 10 | 0 | Uses the higher attacking stat to calculate damage. Super effective on Poison types. |
| Stealth Rock | Rock | Status | — | — | 20 | 0 | Hurts foes on switch-in. Factors Rock weakness. |
| Sticky Web | Bug | Status | — | — | 20 | 0 | Lowers Speed of grounded foes by 1 on switch-in. |
| Stormcaller Song | Water | Special | 25 | 100% | 30 | 0 | Hits 3-5 times. |
| Stormwing Cyclone | Flying | Physical | 140 | — | Z-Move | 0 | [Z-Move] Sets an 80 bp future move that will hit in 3 turns. |
| Sun Beam | Fire | Special | 85 | 100% | 10 | 0 | User recovers 50% of the damage dealt. |
| Torrential Roar | Water | Physical | 140 | — | Z-Move | 0 | [Z-Move] Resets target's stat boosts. |
| Toxic Spikes | Poison | Status | — | — | 20 | 0 | Poisons grounded foes on switch-in. Max 2 layers. |
| Ultimate Heal | Dragon | Status | — | — | 1 | 0 | Susie trained very hard for this. |
| Upperdash Arm | Fairy | Physical | 95 | 100% | 15 | -3 | Halves damage from special attacks before user moves. |

### 3c. Custom & Modified Items (12)

| Item | Effect / Description |
| --- | --- |
| Ananium Z | If held by Ana with Biotic Grenade, she can use Nano Boost. (Z-Move: `Nano Boost`) |
| Bondium Z | If held by Luigi with Tri Attack, he can use Linking Lighthouse Launch. (Z-Move: `Linking Lighthouse Launch`) |
| Bowsite | If held by Bowser, this item allows him to Mega Evolve in battle. (Mega: `Bowser-Mega`) |
| Corrinium Z | If held by Corrin with Liquidation, they can use Torrential Roar. (Z-Move: `Torrential Roar`) |
| Imperial Chip | If held by Usapyon, this item allows him to Mega Evolve in battle. (Mega: `Usapyon-Mega`) |
| Metaknightium Z | If held by Meta Knight with Dimensional Cape, he can use Galaxia Darkness. (Z-Move: `Galaxia Darkness`) |
| Midbusite | If held by Midbus, this item allows him to Mega Evolve in battle. (Mega: `Midbus-Mega`) |
| Monokumium Z | If held by Monokuma with Punishment Time, he can use Spear of Gungnir. (Z-Move: `Spear of Gungnir`) |
| Morium Z | If held by Morian with Brave Bird, she can use Stormwing Cyclone. (Z-Move: `Stormwing Cyclone`) |
| Peachite | If held by Peach, this item allows her to Mega Evolve in battle. (Mega: `Peach-Mega`) |
| Pittite | If held by Pit, this item allows him to Mega Evolve in battle. (Mega: `Pit-Mega`) |
| Suwakium Z | If held by Suwako with Muddy Water, she can use Froggy Braves the Wind and Rain. (Z-Move: `Froggy Braves the Wind and Rain`) |

## 4. All Legal Pokémon — Summary Table (50 Entries)

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| CC OU | Amingo | Grass / Fighting | Overgrow / Rough Skin (H) | 85 | 110 | 120 | 70 | 90 | 59 | 534 | 90 | — |
| CC OU | Ana | Normal / Poison | Regenerator / Tangling Hair / Sniper (H) | 75 | 70 | 85 | 80 | 115 | 65 | 490 | 52.6 | — |
| CC OU | Berdly | Flying / Electric | Early Bird / Big Pecks / Competitive (H) | 83 | 81 | 72 | 102 | 92 | 88 | 518 | 40 | — |
| CC OU | Bowser | Dragon / Fire | Pressure / Mold Breaker / Stamina (H) | 80 | 110 | 120 | 110 | 90 | 50 | 560 | 432 | — |
| CC OU | Bowser-Mega | Dragon / Poison | Iron Barbs | 80 | 110 | 140 | 130 | 120 | 80 | 660 | 999 | Item: Bowsite |
| CC OU | Corrin | Water | Power Spot / Unaware / Berserk (H) | 95 | 102 | 92 | 92 | 77 | 87 | 545 | 75 | — |
| CC OU | Crust King Khann | Bug / Water | Rocky Payload / Overcoat / Steadfast (H) | 110 | 124 | 100 | 83 | 73 | 90 | 580 | 0.4 | — |
| CC OU | DJ Octavio | Poison / Electric | Quark Drive / Launched Fist (H) | 88 | 88 | 108 | 108 | 128 | 48 | 568 | 600 | — |
| CC OU | Donkey Kong | Fighting / Ground | Sturdy / Iron Fist / Dancer (H) | 115 | 120 | 85 | 50 | 76 | 74 | 520 | 78.5 | — |
| CC OU | Eox | Grass / Rock | Sturdy / Rock Head / Skill Link (H) | 170 | 122 | 77 | 57 | 37 | 67 | 530 | 885 | — |
| CC OU | Gruntilda | Poison / Flying | Thick Fat / Shadow Shield / Magician (H) | 76 | 71 | 80 | 92 | 100 | 109 | 528 | 454 | — |
| CC OU | Heavy Lobster | Steel / Bug | Heavy Metal / Weak Armor (H) | 85 | 115 | 79 | 68 | 100 | 98 | 545 | 400 | — |
| CC OU | Hina | Poison / Dark | Cursed Body / Pressure (H) | 100 | 110 | 75 | 50 | 120 | 45 | 500 | 80 | — |
| CC OU | Hornet | Bug / Fighting | Anticipation / Hustle / Serene Grace (H) | 60 | 95 | 85 | 80 | 70 | 130 | 520 | 10 | — |
| CC OU | Jack Frost | Ice / Fairy | Ice Body / Slush Rush / Omagatoki (H) | 65 | 50 | 70 | 120 | 90 | 115 | 510 | 0.9 | — |
| CC OU | Luigi | Flying | Rattled / Klutz / Luigi Logic (H) | 86 | 85 | 91 | 110 | 76 | 82 | 530 | 62 | — |
| CC OU | Maw Jaw | Ghost / Ground | Shadow Pounce / Strong Jaw (H) | 110 | 105 | 91 | 55 | 70 | 79 | 510 | 24.2 | — |
| CC OU | Maya Fey | Psychic / Water | Magic Guard / Inner Focus / Friend Guard (H) | 80 | 55 | 100 | 105 | 75 | 110 | 525 | 71.1 | — |
| CC OU | Medic | Dark | Healer / Prankster / Triage (H) | 80 | 85 | 100 | 85 | 93 | 107 | 550 | 80 | — |
| CC OU | Mermaid | Water / Fairy | Rain Dish / Pandemonic Feast (H) | 103 | 80 | 85 | 100 | 83 | 81 | 532 | 80 | — |
| CC OU | Meta Knight | Dark / Flying | Sharpness | 70 | 80 | 93 | 86 | 71 | 130 | 530 | 20 | — |
| CC OU | Midbus | Ground / Dragon | Technician / Gifts Given / Guard Dog (H) | 105 | 115 | 115 | 65 | 70 | 60 | 530 | 167 | — |
| CC OU | Midbus-Mega | Ground / Ice | Snow Warning | 105 | 120 | 115 | 125 | 90 | 75 | 630 | 168 | Item: Midbusite |
| CC OU | Monokuma | Electric / Dark | Dark Aura | 104 | 114 | 84 | 84 | 74 | 44 | 504 | 80 | — |
| CC OU | Morian | Flying / Rock | Stormwing Matriarch | 132 | 92 | 75 | 85 | 62 | 102 | 548 | 68 | — |
| CC OU | Narwa | Dragon / Electric | Pressure / Queenly Majesty / Telepathy (H) | 88 | 83 | 77 | 113 | 117 | 77 | 555 | 244 | — |
| CC OU | Nifl | Ice / Dragon | Domain of Ice | 95 | 110 | 90 | 55 | 80 | 106 | 536 | 58 | — |
| CC OU | Peach | Fairy | Trace / Pixilate (H) | 100 | 90 | 85 | 85 | 99 | 78 | 537 | 40 | — |
| CC OU | Peach-Mega | Fairy | Dazzling | 100 | 85 | 109 | 136 | 119 | 88 | 637 | 40 | Item: Peachite |
| CC OU | Pit | Flying / Fairy | Justified / Reckless / Sheer Force (H) | 80 | 85 | 80 | 80 | 85 | 115 | 525 | 80 | — |
| CC OU | Pit-Mega | Steel / Fairy | Mirror Armor | 80 | 120 | 120 | 100 | 110 | 95 | 625 | 80 | Item: Pittite |
| CC OU | Plague Rat | Normal / Poison | Strong Jaw / Super Luck / Guts (H) | 82 | 99 | 93 | 60 | 77 | 105 | 516 | 80 | — |
| CC OU | Radiance | Bug / Psychic | Blinding Light | 100 | 105 | 100 | 105 | 105 | 85 | 600 | 80 | — |
| CC OU | Rag Man | Ghost | Mummy / Rattled / Regenerator (H) | 100 | 70 | 95 | 105 | 85 | 70 | 525 | 15 | — |
| CC OU | Ranno | Poison / Water | Poison Touch / No Guard (H) | 75 | 120 | 94 | 43 | 109 | 89 | 530 | 62 | — |
| CC OU | Roy | Fire | Blaze / Young Lion (H) | 100 | 95 | 85 | 70 | 85 | 100 | 535 | 56 | — |
| CC OU | Scout | Normal | Libero / Scrappy (H) | 75 | 95 | 75 | 60 | 87 | 133 | 525 | 60 | — |
| CC OU | Sophie | Grass / Ghost | Power of Alchemy / Magician / Effect Spore (H) | 82 | 45 | 110 | 108 | 98 | 80 | 523 | 15 | — |
| CC OU | Sunflower | Grass / Fire | Natural Cure / Grassy Surge / Solar Power (H) | 95 | 70 | 95 | 105 | 110 | 55 | 530 | 10 | — |
| CC OU | Susie | Dragon / Fighting | Intimidate / Defiant (H) | 90 | 115 | 110 | 97 | 67 | 60 | 539 | 80 | — |
| CC OU | Suwako | Ground / Water | Earth Eater / Hydration (H) | 85 | 115 | 125 | 115 | 75 | 65 | 580 | 45 | — |
| CC OU | Svarog | Steel / Fire | Flash Fire / Oblivious / Reckless (H) | 85 | 115 | 105 | 78 | 117 | 42 | 542 | 122 | — |
| CC OU | The Defect | Steel / Electric | Tough Claws / Electric Surge (H) | 75 | 101 | 110 | 91 | 60 | 103 | 540 | 244 | — |
| CC OU | Usapyon | Ice / Ghost | Battle Armor / Technician / Victory Star (H) | 80 | 130 | 90 | 60 | 77 | 93 | 530 | 45 | — |
| CC OU | Usapyon-Mega | Ice / Steel | Long Reach | 80 | 145 | 100 | 100 | 85 | 120 | 630 | 60 | Item: Imperial Chip |
| CC OU | V1 | Steel / Fighting | Mold Breaker / Sniper / Blood-Fueled (H) | 70 | 110 | 70 | 75 | 70 | 125 | 520 | 190 | — |
| CC OU | Void Kong | Dark / Rock | Levitate / Sand Stream (H) | 67 | 52 | 108 | 120 | 130 | 83 | 560 | 12.1 | — |
| CC OU | Wizard Lord Phoenix | Fire / Psychic | Regenerator / Psychic Surge (H) | 80 | 70 | 80 | 110 | 100 | 90 | 530 | 28 | — |
| CC OU | Wriggle | Bug | Swarm / Illuminate / Tinted Lens (H) | 70 | 105 | 70 | 100 | 80 | 105 | 530 | 80 | — |
| CC OU | Zenyatta | Psychic / Steel | Levitate | 75 | 45 | 80 | 110 | 100 | 100 | 510 | 80 | — |

## 5. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 133 | Scout | 302 | 365 | 401 | 601 | 802 |
| 130 | Hornet, Meta Knight | 296 | 359 | 394 | 591 | 788 |
| 125 | V1 | 286 | 349 | 383 | 574 | 766 |
| 120 | Usapyon-Mega | 276 | 339 | 372 | 558 | 744 |
| 115 | Jack Frost, Pit | 266 | 329 | 361 | 541 | 722 |
| 110 | Maya Fey | 256 | 319 | 350 | 525 | 700 |
| 109 | Gruntilda | 254 | 317 | 348 | 522 | 696 |
| 107 | Medic | 250 | 313 | 344 | 516 | 688 |
| 106 | Nifl | 248 | 311 | 342 | 513 | 684 |
| 105 | Plague Rat, Wriggle | 246 | 309 | 339 | 508 | 678 |
| 103 | The Defect | 242 | 305 | 335 | 502 | 670 |
| 102 | Morian | 240 | 303 | 333 | 499 | 666 |
| 100 | Roy, Zenyatta | 236 | 299 | 328 | 492 | 656 |
| 98 | Heavy Lobster | 232 | 295 | 324 | 486 | 648 |
| 95 | Pit-Mega | 226 | 289 | 317 | 475 | 634 |
| 93 | Usapyon | 222 | 285 | 313 | 469 | 626 |
| 90 | Crust King Khann, Wizard Lord Phoenix | 216 | 279 | 306 | 459 | 612 |
| 89 | Ranno | 214 | 277 | 304 | 456 | 608 |
| 88 | Berdly, Peach-Mega | 212 | 275 | 302 | 453 | 604 |
| 87 | Corrin | 210 | 273 | 300 | 450 | 600 |
| 85 | Radiance | 206 | 269 | 295 | 442 | 590 |
| 83 | Void Kong | 202 | 265 | 291 | 436 | 582 |
| 82 | Luigi | 200 | 263 | 289 | 433 | 578 |
| 81 | Mermaid | 198 | 261 | 287 | 430 | 574 |
| 80 | Bowser-Mega, Sophie | 196 | 259 | 284 | 426 | 568 |
| 79 | Maw Jaw | 194 | 257 | 282 | 423 | 564 |
| 78 | Peach | 192 | 255 | 280 | 420 | 560 |
| 77 | Narwa | 190 | 253 | 278 | 417 | 556 |
| 75 | Midbus-Mega | 186 | 249 | 273 | 409 | 546 |
| 74 | Donkey Kong | 184 | 247 | 271 | 406 | 542 |
| 70 | Rag Man | 176 | 239 | 262 | 393 | 524 |
| 67 | Eox | 170 | 233 | 256 | 384 | 512 |
| 65 | Ana, Suwako | 166 | 229 | 251 | 376 | 502 |
| 60 | Midbus, Susie | 156 | 219 | 240 | 360 | 480 |
| 59 | Amingo | 154 | 217 | 238 | 357 | 476 |
| 55 | Sunflower | 146 | 209 | 229 | 343 | 458 |
| 50 | Bowser | 136 | 199 | 218 | 327 | 436 |
| 48 | DJ Octavio | 132 | 195 | 214 | 321 | 428 |
| 45 | Hina | 126 | 189 | 207 | 310 | 414 |
| 44 | Monokuma | 124 | 187 | 205 | 307 | 410 |
| 42 | Svarog | 120 | 183 | 201 | 301 | 402 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (50 Entries)

### Amingo

- **Tier:** CC OU
- **Types:** Grass / Fighting
- **Abilities:** Overgrow / Rough Skin (H)
- **Base Stats:** HP 85 / Atk 110 / Def 120 / SpA 70 / SpD 90 / Spe 59 (**BST 534**)
- **Weight:** 90 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 99
- **Physical (60):** Assurance, Bind, Bite, Body Press, Body Slam, Brick Break, Brutal Swing, Bullet Seed, Circle Throw, Close Combat, Crunch, Cut, Double Kick, Double-Edge, Drain Punch, Drill Run, Dynamic Punch, Endeavor, Facade, Fake Out, Feint, Flail, Fling, Focus Punch, Giga Impact, Grassy Glide, Gyro Ball, Hammer Arm, Karate Chop, Knock Off, Leafage, Low Kick, Low Sweep, Lunge, Mach Punch, Needle Arm, Pin Missile, Poison Jab, Power Whip, Power-Up Punch, Rapid Spin, Razor Leaf, Revenge, Reversal, Rock Slide, Rock Smash, Rock Tomb, Rollout, Seed Bomb, Smack Down, Stone Edge, Strength, Submission, Superpower, Tackle, Take Down, Throat Chop, Thunder Punch, Trailblaze, Wrap
- **Special (12):** Absorb, Energy Ball, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Solar Beam, Swift, Tera Blast
- **Status (27):** Block, Bulk Up, Celebrate, Coaching, Defense Curl, Endure, Growth, Helping Hand, Ingrain, Iron Defense, Leech Seed, Nature Power, Protect, Recover, Rest, Scary Face, Sleep Talk, Spikes, Spiky Shield, Stun Spore, Substitute, Swords Dance, Synthesis, Toxic Spikes, Wide Guard, Work Up, Worry Seed

### Ana

- **Tier:** CC OU
- **Types:** Normal / Poison
- **Abilities:** Regenerator / Tangling Hair / Sniper (H)
- **Base Stats:** HP 75 / Atk 70 / Def 85 / SpA 80 / SpD 115 / Spe 65 (**BST 490**)
- **Weight:** 52.6 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 64
- **Physical (27):** Assurance, Beat Up, Chip Away, Cross Poison, Double-Edge, Facade, Fake Out, Fling, Foul Play, Frustration, Gunk Shot, Hold Back, Last Resort, Mega Punch, Mortal Spin, Night Slash, Payback, Poison Jab, Poison Sting, Punishment, Rapid Spin, Return, Secret Power, Slash, Smelling Salts, Take Down, U-turn
- **Special (12):** Acid Spray, Biotic Grenade, Clear Smog, Hidden Power, Infestation, Round, Sludge Bomb, Snipe Shot, Snore, Tera Blast, Tri Attack, Venoshock
- **Status (25):** After You, Attract, Bestow, Confide, Double Team [BANNED], Endure, Entrainment, Focus Energy, Foresight, Happy Hour, Heal Bell, Helping Hand, Laser Focus, Lock-On, Protect, Rest, Sleep Powder [BANNED], Sleep Talk, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Wish

### Berdly

- **Tier:** CC OU
- **Types:** Flying / Electric
- **Abilities:** Early Bird / Big Pecks / Competitive (H)
- **Base Stats:** HP 83 / Atk 81 / Def 72 / SpA 102 / SpD 92 / Spe 88 (**BST 518**)
- **Weight:** 40 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 41
- **Physical (15):** Acrobatics, Aerial Ace, Brave Bird, Dual Wingbeat, Feint, Foul Play, Natural Gift, Pin Missile, Psyblade, Psycho Cut, Quick Attack, Slash, Spin Out, Thunder Punch, Wing Attack
- **Special (10):** Air Cutter, Air Slash, Charge Beam, Chatter, Gust, Halbird, Hurricane, Mirror Coat, Overheat, Psybeam
- **Status (16):** Agility, Calm Mind, Charge, Defog, Electric Terrain, Electrify, Flatter, Instruct, Mirror Move, Nasty Plot, Psych Up, Roost, Shift Gear, Tailwind, Thunder Wave, Whirlwind

### Bowser

- **Tier:** CC OU
- **Types:** Dragon / Fire
- **Abilities:** Pressure / Mold Breaker / Stamina (H)
- **Base Stats:** HP 80 / Atk 110 / Def 120 / SpA 110 / SpD 90 / Spe 50 (**BST 560**)
- **Weight:** 432 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 68
- **Physical (32):** Body Press, Body Slam, Breaking Swipe, Brick Break, Dig, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Earthquake, Facade, Fire Punch, Flame Charge, Flare Blitz, Focus Punch, Giga Impact, Gunk Shot, Horn Attack, Knock Off, Low Kick, Poison Jab, Precipice Blades, Rapid Spin, Rock Slide, Shadow Claw, Stomping Tantrum, Stone Edge, Take Down, Temper Flare, Throat Chop, Upper Hand, Zen Headbutt
- **Special (18):** Acid, Acid Spray, Burning Jealousy, Dark Pulse, Dragon Pulse, Earth Power, Ember, Fire Blast, Flamethrower, Heat Wave, Hyper Beam, Lava Plume, Overheat, Psybeam, Psychic, Sludge Bomb, Sludge Wave, Tera Blast
- **Status (18):** Baneful Bunker, Bulk Up, Calm Mind, Endure, Iron Defense, Leer, Protect, Rest, Roar, Scary Face, Sleep Talk, Spiky Shield, Stealth Rock, Substitute, Taunt, Toxic, Toxic Spikes, Will-O-Wisp

### Bowser-Mega

- **Tier:** CC OU
- **Types:** Dragon / Poison
- **Abilities:** Iron Barbs
- **Base Stats:** HP 80 / Atk 110 / Def 140 / SpA 130 / SpD 120 / Spe 80 (**BST 660**)
- **Weight:** 999 kg
- **Gender:** M
- **Required Item:** Bowsite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Bowser** (see above).

### Corrin

- **Tier:** CC OU
- **Types:** Water
- **Abilities:** Power Spot / Unaware / Berserk (H)
- **Base Stats:** HP 95 / Atk 102 / Def 92 / SpA 92 / SpD 77 / Spe 87 (**BST 545**)
- **Weight:** 75 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 55
- **Physical (15):** Aqua Cutter, Aqua Jet, Breaking Swipe, Counter, Cut, Dragon Claw, Dragon Fang, Dragon Rush, Liquidation, Outrage, Rock Slide, Sacred Sword, Slash, Steel Wing, Waterfall
- **Special (14):** Draco Meteor, Dragon Breath, Dragon Rage, Ember, Fire Spin, Frost Breath, Gloom Breath, Hydro Pump, Icy Wind, Scald, Shock Wave, Surf, Water Gun, Water Pulse
- **Status (26):** After You, Amnesia, Defog, Dragon Dance, Grassy Terrain, Heal Pulse, Helping Hand, Noble Roar, Protect, Rain Dance, Recover, Rest, Shelter, Sleep Talk, Snowscape, Spikes, Stealth Rock, Substitute, Sunny Day, Tailwind, Tickle, Toxic, Water Sport, Wide Guard, Wish, Work Up

### Crust King Khann

- **Tier:** CC OU
- **Types:** Bug / Water
- **Abilities:** Rocky Payload / Overcoat / Steadfast (H)
- **Base Stats:** HP 110 / Atk 124 / Def 100 / SpA 83 / SpD 73 / Spe 90 (**BST 580**)
- **Weight:** 0.4 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 53
- **Physical (29):** Accelerock, Aqua Cutter, Beat Up, Body Press, Brick Break, Clamp, Close Combat, Coral Strike, Double-Edge, Facade, Giga Impact, Iron Head, Mega Punch, Megahorn, Needle Arm, Pin Missile, Quick Attack, Rock Slide, Rock Throw, Rock Tomb, Rock Wrecker, Seed Bomb, Smart Strike, Spike Cannon, Steamroller, Stone Edge, Throat Chop, Waterfall, X-Scissor
- **Special (11):** Brine, Bubble, Bug Buzz, Dark Pulse, Energy Ball, Hydro Pump, Power Gem, Snarl, Struggle Bug, Surf, Uproar
- **Status (13):** Aqua Ring, Bulk Up, Focus Energy, Iron Defense, Protect, Rest, Roar, Rock Polish, Sandstorm, Sleep Talk, Spiky Shield, Substitute, Withdraw

### DJ Octavio

- **Tier:** CC OU
- **Types:** Poison / Electric
- **Abilities:** Quark Drive / Launched Fist (H)
- **Base Stats:** HP 88 / Atk 88 / Def 108 / SpA 108 / SpD 128 / Spe 48 (**BST 568**)
- **Weight:** 600 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (13):** Bullet Punch, Drain Punch, Fire Punch, Focus Punch, Gunk Shot, Hammer Arm, Meteor Mash, Poison Jab, Power-Up Punch, Spark, Splat Bomb, Thunder Punch, Wrap
- **Special (14):** Boomburst, Discharge, Flash Cannon, Octazooka, Overdrive, Psychic Noise, Sludge Bomb, Sludge Wave, Thunder Cage, Thunder Shock, Thunderbolt, Vacuum Wave, Volt Switch, Wring Out
- **Status (12):** Charge, Curse, Flatter, Hypnosis [BANNED], Metal Sound, Roar, Screech, Spicy Extract, Taunt, Thunder Wave, Toxic, Toxic Spikes

### Donkey Kong

- **Tier:** CC OU
- **Types:** Fighting / Ground
- **Abilities:** Sturdy / Iron Fist / Dancer (H)
- **Base Stats:** HP 115 / Atk 120 / Def 85 / SpA 50 / SpD 76 / Spe 74 (**BST 520**)
- **Weight:** 78.5 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 77
- **Physical (55):** Body Slam, Bounce, Brick Break, Bulldoze, Bullet Seed, Circle Throw, Close Combat, Dig, Double Slap, Double-Edge, Drain Punch, Dynamic Punch, Earthquake, Endeavor, Facade, Fake Out, Fire Punch, Focus Punch, Giga Impact, Grassy Glide, Headbutt, Heavy Slam, High Horsepower, Iron Head, Knock Off, Liquidation, Low Kick, Low Sweep, Mach Punch, Mega Punch, Outrage, Play Rough, Rapid Spin, Reversal, Rock Blast, Rock Climb, Rock Slide, Rock Smash, Rock Throw, Rock Tomb, Rollout, Seed Bomb, Slam, Smack Down, Smart Strike, Stone Edge, Strength, Supercell Slam, Take Down, Thief, Thunder Punch, Upper Hand, Wake-Up Slap, Wild Charge, Zen Headbutt
- **Special (5):** Boomburst, Earth Power, Focus Blast, Hyper Beam, Tera Blast
- **Status (17):** Agility, Bulk Up, Charge, Encore, Endure, Growl, Growth, Protect, Rest, Scary Face, Sing [BANNED], Sleep Talk, Stealth Rock, Substitute, Taunt, Teeter Dance, Whirlwind

### Eox

- **Tier:** CC OU
- **Types:** Grass / Rock
- **Abilities:** Sturdy / Rock Head / Skill Link (H)
- **Base Stats:** HP 170 / Atk 122 / Def 77 / SpA 57 / SpD 37 / Spe 67 (**BST 530**)
- **Weight:** 885 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 67
- **Physical (35):** Accelerock, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Seed, Comet Punch, Double-Edge, Earthquake, Facade, Frustration, Giga Impact, Gyro Ball, Hammer Arm, Head Smash, Heavy Slam, Mega Punch, Natural Gift, Pin Missile, Return, Rock Blast, Rock Slide, Rock Smash, Rock Throw, Rock Tomb, Sand Tomb, Secret Power, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Superpower, Tackle, Take Down, Wood Hammer
- **Special (8):** Ancient Power, Earth Power, Hidden Power, Hyper Beam, Mud-Slap, Round, Snore, Tera Blast
- **Status (24):** Attract, Block, Captivate, Confide, Curse, Double Team [BANNED], Endure, Harden, Helping Hand, Iron Defense, Nature Power, Protect, Recover, Rest, Roar, Rock Polish, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Synthesis, Toxic

### Gruntilda

- **Tier:** CC OU
- **Types:** Poison / Flying
- **Abilities:** Thick Fat / Shadow Shield / Magician (H)
- **Base Stats:** HP 76 / Atk 71 / Def 80 / SpA 92 / SpD 100 / Spe 109 (**BST 528**)
- **Weight:** 454 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 53
- **Physical (13):** Acrobatics, Aerial Ace, Facade, Flare Blitz, Giga Impact, Gunk Shot, Knock Off, Phantom Force, Poison Jab, Poltergeist, Take Down, Temper Flare, Zen Headbutt
- **Special (18):** Acid Spray, Aeroblast, Air Slash, Burning Jealousy, Expanding Force, Fire Blast, Flamethrower, Heat Wave, Hex, Hyper Beam, Night Shade, Power Gem, Psybeam, Psychic, Sludge, Sludge Bomb, Sludge Wave, Tera Blast
- **Status (22):** Charm, Confuse Ray, Curse, Defog, Encore, Endure, Light Screen, Lucky Chant, Protect, Recover, Reflect, Rest, Roost, Safeguard, Sleep Talk, Spite, Substitute, Tailwind, Taunt, Torment, Toxic, Trick Room

### Heavy Lobster

- **Tier:** CC OU
- **Types:** Steel / Bug
- **Abilities:** Heavy Metal / Weak Armor (H)
- **Base Stats:** HP 85 / Atk 115 / Def 79 / SpA 68 / SpD 100 / Spe 98 (**BST 545**)
- **Weight:** 400 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (21):** Blazing Torque, Body Press, Body Slam, Crabhammer, Crunch, Double-Edge, Explosion, Extreme Speed, Facade, First Impression, Giga Impact, Heavy Slam, Iron Head, Lunge, Pounce, Scratch, Slam, Slash, Superpower, Tackle, U-turn
- **Special (6):** Engine Blowback, Fire Spin, Flamethrower, Flash Cannon, Hyper Beam, Steel Beam
- **Status (11):** Attract, Confide, Decorate, Defog, Iron Defense, Protect, Stealth Rock, Substitute, Swagger, Taunt, Whirlwind

### Hina

- **Tier:** CC OU
- **Types:** Poison / Dark
- **Abilities:** Cursed Body / Pressure (H)
- **Base Stats:** HP 100 / Atk 110 / Def 75 / SpA 50 / SpD 120 / Spe 45 (**BST 500**)
- **Weight:** 80 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (17):** Astonish, Double-Edge, Explosion, Facade, Flame Charge, Flare Blitz, Frustration, Giga Impact, Gunk Shot, Knock Off, Lash Out, Poison Fang, Poison Jab, Poltergeist, Rapid Spin, Return, Thief
- **Special (13):** Clear Smog, Dark Pulse, Fire Spin, Hex, Hyper Beam, Night Shade, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Tri Attack, Venoshock, Volt Switch
- **Status (15):** Destiny Bond, Grudge, Light Screen, Pain Split, Protect, Reflect, Rest, Sleep Talk, Substitute, Switcheroo, Taunt, Toxic, Toxic Spikes, Whirlwind, Will-O-Wisp

### Hornet

- **Tier:** CC OU
- **Types:** Bug / Fighting
- **Abilities:** Anticipation / Hustle / Serene Grace (H)
- **Base Stats:** HP 60 / Atk 95 / Def 85 / SpA 80 / SpD 70 / Spe 130 (**BST 520**)
- **Weight:** 10 kg
- **Gender:** F
- **Note:** Invalid upstream learnset key `frustrationreturn` excluded.
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (17):** Acrobatics, Aerial Ace, Close Combat, Counter, Endeavor, Fake Out, Fury Cutter, Gossamer Storm, Low Sweep, Lunge, Needle Arm, Slash, Trailblaze, Triple Axel, Twineedle, U-turn, Upper Hand
- **Special (7):** Air Cutter, Air Slash, Focus Blast, Hidden Power, Swift, Tera Blast, Vacuum Wave
- **Status (18):** Detect, Encore, Endure, Focus Energy, Follow Me, Laser Focus, Life Dew, Lock-On, Protect, Rest, Silk Trap, Sleep Talk, Spikes, Sticky Web, String Shot, Substitute, Taunt, Work Up

### Jack Frost

- **Tier:** CC OU
- **Types:** Ice / Fairy
- **Abilities:** Ice Body / Slush Rush / Omagatoki (H)
- **Base Stats:** HP 65 / Atk 50 / Def 70 / SpA 120 / SpD 90 / Spe 115 (**BST 510**)
- **Weight:** 0.9 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 43
- **Physical (5):** Double Slap, Facade, Foul Play, Tackle, Take Down
- **Special (23):** Air Slash, Aura Sphere, Aurora Beam, Bleakwind Storm, Blizzard, Dazzling Gleam, Energy Ball, Fairy Wind, Flash Cannon, Focus Blast, Freeze-Dry, Frost Breath, Grass Knot, Hurricane, Ice Beam, Icy Wind, Jack Bufula, Moonblast, Nature's Madness, Powder Snow, Sheer Cold [BANNED], Tera Blast, Weather Ball
- **Status (15):** Aurora Veil, Encore, Endure, Flash, Helping Hand, Light Screen, Moonlight, Nasty Plot, Parting Shot, Protect, Rest, Sleep Talk, Snowscape, Substitute, Trick

### Luigi

- **Tier:** CC OU
- **Types:** Flying
- **Abilities:** Rattled / Klutz / Luigi Logic (H)
- **Base Stats:** HP 86 / Atk 85 / Def 91 / SpA 110 / SpD 76 / Spe 82 (**BST 530**)
- **Weight:** 62 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 49
- **Physical (18):** Acrobatics, Blaze Kick, Body Press, Body Slam, Bounce, Brick Break, Counter, Dizzy Punch, Fling, Hammer Arm, High Jump Kick, Ice Hammer, Ice Punch, Jump Kick, Knock Off, Rapid Spin, Return, Stomp
- **Special (15):** Air Slash, Blizzard, Chilling Water, Discharge, Flamethrower, Hurricane, Hyper Voice, Icy Wind, Night Shade, Poltergust, Snore, Tera Blast, Thunder, Thunderbolt, Tri Attack
- **Status (16):** Aromatherapy, Defog, Disable, Encore, Focus Energy, Haze, Healing Wish, Laser Focus, Protect, Recover, Rest, Sleep Talk, Substitute, Teeter Dance, Thunder Wave, Whirlwind

### Maw Jaw

- **Tier:** CC OU
- **Types:** Ghost / Ground
- **Abilities:** Shadow Pounce / Strong Jaw (H)
- **Base Stats:** HP 110 / Atk 105 / Def 91 / SpA 55 / SpD 70 / Spe 79 (**BST 510**)
- **Weight:** 24.2 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 68
- **Physical (38):** Assurance, Astonish, Bite, Bone Rush, Bulldoze, Crunch, Cut, Facade, Fire Fang, Foul Play, Fury Cutter, Fury Swipes, Headlong Rush, High Horsepower, Ice Fang, Iron Tail, Jaw Lock, Leech Life, Lick, Night Slash, Payback, Phantom Force, Play Rough, Poison Fang, Poltergeist, Pounce, Quick Attack, Sand Tomb, Scratch, Shadow Bone, Shadow Claw, Shadow Sneak, Stomping Tantrum, Take Down, Thief, Throat Chop, Thunder Fang, X-Scissor
- **Special (10):** Dark Pulse, Mud Bomb, Mud Shot, Mud-Slap, Night Shade, Scorching Sands, Shadow Ball, Snarl, Snore, Tera Blast
- **Status (20):** Endure, Growl, Grudge, Helping Hand, Hone Claws, Mean Look, Memento, Mud Sport, Protect, Recover, Rest, Sand Attack, Sandstorm, Shade Mend, Sleep Talk, Spikes, Spite, Substitute, Tail Whip, Thunder Wave

### Maya Fey

- **Tier:** CC OU
- **Types:** Psychic / Water
- **Abilities:** Magic Guard / Inner Focus / Friend Guard (H)
- **Base Stats:** HP 80 / Atk 55 / Def 100 / SpA 105 / SpD 75 / Spe 110 (**BST 525**)
- **Weight:** 71.1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 55
- **Physical (10):** Double Slap, Facade, Fling, Headbutt, Liquidation, Tackle, Take Down, Thief, Waterfall, Zen Headbutt
- **Special (20):** Blizzard, Bubble Beam, Confusion, Dazzling Gleam, Future Sight, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Psybeam, Psychic, Psychic Noise, Psyshock, Psywave, Scald, Snore, Stored Power, Surf, Tera Blast, Water Gun
- **Status (25):** Ally Switch, Attract, Barrier, Calm Mind, Confide, Embargo, Endure, Fairy Lock, Helping Hand, Imprison, Light Screen, Magic Coat, Mimic, Protect, Reflect, Reflect Type, Rest, Skill Swap, Slack Off, Sleep Talk, Snatch, Substitute, Taunt, Toxic, Wonder Room

### Medic

- **Tier:** CC OU
- **Types:** Dark
- **Abilities:** Healer / Prankster / Triage (H)
- **Base Stats:** HP 80 / Atk 85 / Def 100 / SpA 85 / SpD 93 / Spe 107 (**BST 550**)
- **Weight:** 80 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 55
- **Physical (19):** Amputator, Bone Club, Cut, Fury Attack, Headbutt, Heart Stamp, Karate Chop, Knock Off, Night Slash, Payback, Pin Missile, Psycho Cut, Psyshield Bash, Retaliate, Revenge, Rock Climb, Smart Strike, Twineedle, Zen Headbutt
- **Special (10):** Charge Beam, Dark Pulse, Gust, Hyper Voice, Pollen Puff, Psybeam, Psychic, Snarl, Tri Attack, Uproar
- **Status (26):** Bulk Up, Charge, Confuse Ray, Defog, Dragon Cheer, Eerie Impulse, Focus Energy, Follow Me, Haze, Healing Wish, Leech Seed, Light Screen, Medi-Gun, Nasty Plot, Quick Guard, Rain Dance, Reflect, Safeguard, Scary Face, Sunny Day, Tailwind, Take Heart, Taunt, Trick, Wish, Worry Seed

### Mermaid

- **Tier:** CC OU
- **Types:** Water / Fairy
- **Abilities:** Rain Dish / Pandemonic Feast (H)
- **Base Stats:** HP 103 / Atk 80 / Def 85 / SpA 100 / SpD 83 / Spe 81 (**BST 532**)
- **Weight:** 80 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 32
- **Physical (8):** Flip Turn, Foul Play, Icicle Spear, Play Rough, Rock Blast, Spirit Break, Stone Edge, Waterfall
- **Special (18):** Alluring Voice, Blizzard, Dark Pulse, Dazzling Gleam, Draining Kiss, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Power Gem, Psychic Noise, Scald, Shadow Ball, Snarl, Sparkling Aria, Stormcaller Song, Surf
- **Status (6):** Agility, Aqua Ring, Calm Mind, Perish Song, Sing [BANNED], Splash

### Meta Knight

- **Tier:** CC OU
- **Types:** Dark / Flying
- **Abilities:** Sharpness
- **Base Stats:** HP 70 / Atk 80 / Def 93 / SpA 86 / SpD 71 / Spe 130 (**BST 530**)
- **Weight:** 20 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 50
- **Physical (24):** Acrobatics, Aerial Ace, Astonish, Brave Bird, Ceaseless Edge, Counter, Cut, Double-Edge, Dual Wingbeat, Fake Out, Feint Attack, Fly, Iron Head, Metal Claw, Night Slash, Phantom Force, Psycho Cut, Sacred Sword, Sky Drop, Slash, Superpower, U-turn, Wake-Up Slap, X-Scissor
- **Special (11):** Air Cutter, Air Slash, Dark Pulse, Dazzling Gleam, Flash Cannon, Gust, Hurricane, Hyper Beam, Secret Sword, Swift, Tachyon Cutter
- **Status (15):** Agility, Defog, Detect, Dimensional Cape, Laser Focus, Protect, Quick Guard, Rest, Roost, Safeguard, Sleep Talk, Spikes, Substitute, Tailwind, Taunt

### Midbus

- **Tier:** CC OU
- **Types:** Ground / Dragon
- **Abilities:** Technician / Gifts Given / Guard Dog (H)
- **Base Stats:** HP 105 / Atk 115 / Def 115 / SpA 65 / SpD 70 / Spe 60 (**BST 530**)
- **Weight:** 167 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 58
- **Physical (30):** Acrobatics, Body Press, Body Slam, Breaking Swipe, Brutal Swing, Bulldoze, Bullet Punch, Circle Throw, Close Combat, Dragon Rush, Dragon Tail, Dual Chop, Earthquake, Flying Press, Frustration, Gyro Ball, Ice Ball, Ice Punch, Ice Spinner, Icicle Crash, Outrage, Rage, Return, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Stomping Tantrum, Stone Edge
- **Special (11):** Blizzard, Draco Meteor, Dragon Breath, Earth Power, Gust, Ice Beam, Mud Bomb, Mud-Slap, Powder Snow, Spit Up, Tera Blast
- **Status (17):** Aurora Veil, Belly Drum, Bulk Up, Endure, Haze, Helping Hand, Mist, Protect, Sand Attack, Snowscape, Spikes, Stockpile, Stuff Cheeks, Substitute, Swallow, Taunt, Wide Guard

### Midbus-Mega

- **Tier:** CC OU
- **Types:** Ground / Ice
- **Abilities:** Snow Warning
- **Base Stats:** HP 105 / Atk 120 / Def 115 / SpA 125 / SpD 90 / Spe 75 (**BST 630**)
- **Weight:** 168 kg
- **Gender:** M
- **Required Item:** Midbusite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Midbus** (see above).

### Monokuma

- **Tier:** CC OU
- **Types:** Electric / Dark
- **Abilities:** Dark Aura
- **Base Stats:** HP 104 / Atk 114 / Def 84 / SpA 84 / SpD 74 / Spe 44 (**BST 504**)
- **Weight:** 80 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (28):** Bite, Crunch, Darkest Lariat, Explosion, Flare Blitz, Frustration, Guillotine [BANNED], Iron Head, Knock Off, Megahorn, Poltergeist, Punishment Time!, Raging Fury, Return, Rock Slide, Sacred Sword, Seed Bomb, Self-Destruct, Shadow Sneak, Spark, Spin Out, Stomp, Stone Edge, Supercell Slam, Take Down, Waterfall, Wild Charge, X-Scissor
- **Special (14):** Dark Pulse, Electro Ball, Fire Blast, Flamethrower, Flash Cannon, Hyper Beam, Lava Plume, Meteor Beam, Moonblast, Scald, Secret Sword, Shadow Ball, Thunder, Thunderbolt
- **Status (6):** Cosmic Power, Perish Song, Protect, Rest, Sleep Talk, Substitute

### Morian

- **Tier:** CC OU
- **Types:** Flying / Rock
- **Abilities:** Stormwing Matriarch
- **Base Stats:** HP 132 / Atk 92 / Def 75 / SpA 85 / SpD 62 / Spe 102 (**BST 548**)
- **Weight:** 68 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (28):** Acrobatics, Aerial Ace, Beat Up, Blaze Kick, Body Slam, Brave Bird, Brutal Swing, Cut, Darkest Lariat, Dual Wingbeat, Facade, Fire Punch, Fling, Fly, Gemstone Rush, Night Slash, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Scratch, Sky Attack, Slash, Steel Wing, Stone Edge, Take Down, Thief, Wing Attack
- **Special (15):** Air Cutter, Air Slash, Bleakwind Storm, Burning Jealousy, Ember, Fiery Wrath, Flame Burst, Gust, Hurricane, Incinerate, Power Gem, Razor Wind, Round, Snore, Tera Blast
- **Status (17):** Attract, Defog, Embargo, Endure, Feather Dance, Helping Hand, Protect, Rest, Roost, Sandstorm, Sleep Talk, Snatch, Stealth Rock, Substitute, Switcheroo, Tailwind, Whirlwind

### Narwa

- **Tier:** CC OU
- **Types:** Dragon / Electric
- **Abilities:** Pressure / Queenly Majesty / Telepathy (H)
- **Base Stats:** HP 88 / Atk 83 / Def 77 / SpA 113 / SpD 117 / Spe 77 (**BST 555**)
- **Weight:** 244 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 83
- **Physical (27):** Bite, Body Slam, Bulldoze, Crunch, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Earthquake, Facade, Fire Fang, Fly, Giga Impact, Gyro Ball, Iron Tail, Outrage, Pound, Rapid Spin, Rock Smash, Sky Attack, Slam, Supercell Slam, Tail Slap, Take Down, Thunder Fang, Thunder Punch, Wild Charge
- **Special (30):** Air Cutter, Air Slash, Charge Beam, Core Enforcer, Discharge, Draco Meteor, Dragon Breath, Dragon Pulse, Dragon Rage, Earth Power, Echoed Voice, Electro Ball, Electroweb, Gust, Hurricane, Hyper Beam, Hyper Voice, Parabolic Charge, Shock Wave, Signal Beam, Snore, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Twister, Uproar, Volt Switch, Weather Ball
- **Status (26):** Charge, Coil, Defog, Dragon Cheer, Dragon Dance, Eerie Impulse, Electric Terrain, Endure, Flash, Helping Hand, Light Screen, Magnet Rise, Protect, Rain Dance, Rest, Roar, Roost, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Tail Whip, Tailwind, Thunder Wave, Work Up

### Nifl

- **Tier:** CC OU
- **Types:** Ice / Dragon
- **Abilities:** Domain of Ice
- **Base Stats:** HP 95 / Atk 110 / Def 90 / SpA 55 / SpD 80 / Spe 106 (**BST 536**)
- **Weight:** 58 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (14):** Avalanche, Brick Break, Bulldoze, Dragon Claw, Dragon Hammer, Facade, Frostbite Breath, Ice Ball, Ice Punch, Ice Spinner, Icicle Crash, Outrage, Rock Tomb, Zen Headbutt
- **Special (6):** Aurora Beam, Dragon Pulse, Freeze-Dry, Ice Beam, Icy Wind, Powder Snow
- **Status (20):** Chilly Reception, Defog, Dragon Dance, Encore, Grudge, Haze, Healing Wish, Memento, Mist, Protect, Rest, Safeguard, Snowscape, Spikes, Spite, Stealth Rock, Substitute, Taunt, Toxic, Trick

### Peach

- **Tier:** CC OU
- **Types:** Fairy
- **Abilities:** Trace / Pixilate (H)
- **Base Stats:** HP 100 / Atk 90 / Def 85 / SpA 85 / SpD 99 / Spe 78 (**BST 537**)
- **Weight:** 40 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (25):** Bide, Bounce, Circle Throw, Close Combat, Counter, Double Slap, Double-Edge, Facade, Frustration, Headbutt, Ice Spinner, Jump Kick, Mega Punch, Natural Gift, Night Slash, Petal Blizzard, Play Rough, Psych Bomb, Rage, Return, Secret Power, Slash, Take Down, Thief, Wake-Up Slap
- **Special (13):** Dazzling Gleam, Draining Kiss, Flash Cannon, Fleur Cannon, Hidden Power, Meteor Beam, Mirror Coat, Petal Dance, Round, Snore, Sparkling Aria, Swift, Tera Blast
- **Status (31):** Attract, Captivate, Confide, Cosmic Power, Curse, Decorate, Disable, Double Team [BANNED], Encore, Endure, Flash, Growth, Healing Wish, Helping Hand, Life Dew, Light Screen, Lucky Chant, Mimic, Odor Sleuth, Protect, Reflect, Rest, Safeguard, Sing [BANNED], Sleep Talk, Substitute, Swagger, Sweet Kiss, Toxic, Victory Dance, Wish

### Peach-Mega

- **Tier:** CC OU
- **Types:** Fairy
- **Abilities:** Dazzling
- **Base Stats:** HP 100 / Atk 85 / Def 109 / SpA 136 / SpD 119 / Spe 88 (**BST 637**)
- **Weight:** 40 kg
- **Gender:** F
- **Required Item:** Peachite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Peach** (see above).

### Pit

- **Tier:** CC OU
- **Types:** Flying / Fairy
- **Abilities:** Justified / Reckless / Sheer Force (H)
- **Base Stats:** HP 80 / Atk 85 / Def 80 / SpA 80 / SpD 85 / Spe 115 (**BST 525**)
- **Weight:** 80 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 27
- **Physical (13):** Acrobatics, Aerial Ace, Blaze Kick, Brave Bird, Bullet Punch, Mach Punch, Metal Burst, Metal Claw, Play Rough, Sky Uppercut, Spirit Break, Steel Wing, Upperdash Arm
- **Special (10):** Aura Sphere, Dazzling Gleam, Fairy Wind, Final Strike, Flamethrower, Flash Cannon, Hurricane, Mirror Shot, Moonblast, Mystical Fire
- **Status (4):** Agility, Calm Mind, Sunny Day, Swords Dance

### Pit-Mega

- **Tier:** CC OU
- **Types:** Steel / Fairy
- **Abilities:** Mirror Armor
- **Base Stats:** HP 80 / Atk 120 / Def 120 / SpA 100 / SpD 110 / Spe 95 (**BST 625**)
- **Weight:** 80 kg
- **Gender:** M
- **Required Item:** Pittite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Pit** (see above).

### Plague Rat

- **Tier:** CC OU
- **Types:** Normal / Poison
- **Abilities:** Strong Jaw / Super Luck / Guts (H)
- **Base Stats:** HP 82 / Atk 99 / Def 93 / SpA 60 / SpD 77 / Spe 105 (**BST 516**)
- **Weight:** 80 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (42):** Bite, Body Slam, Cross Poison, Crunch, Cut, Double-Edge, Endeavor, Facade, Fake Out, False Swipe, Fire Fang, Foul Play, Frustration, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Headbutt, Hyper Fang, Ice Fang, Knock Off, Lick, Lunge, Metal Claw, Night Slash, Poison Fang, Poison Jab, Poison Tail, Pounce, Psychic Fangs, Quick Attack, Retaliate, Return, Shadow Claw, Slash, Strength, Super Fang, Tackle, Take Down, Thief, Thunder Fang, X-Scissor
- **Special (14):** Acid, Acid Spray, Belch, Clear Smog, Hidden Power, Hyper Beam, Infestation, Round, Sludge, Sludge Bomb, Sludge Wave, Snarl, Snore, Tera Blast
- **Status (23):** Attract, Bulk Up, Confide, Corrosive Gas, Double Team [BANNED], Endure, Focus Energy, Gastro Acid, Growl, Helping Hand, Leer, Odor Sleuth, Poison Gas, Protect, Rest, Scary Face, Sleep Talk, Substitute, Swagger, Taunt, Toxic, Toxic Spikes, Work Up

### Radiance

- **Tier:** CC OU
- **Types:** Bug / Psychic
- **Abilities:** Blinding Light
- **Base Stats:** HP 100 / Atk 105 / Def 100 / SpA 105 / SpD 105 / Spe 85 (**BST 600**)
- **Weight:** 80 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (7):** Earthquake, First Impression, Frustration, Leech Life, Psycho Cut, Return, X-Scissor
- **Special (13):** Bug Buzz, Dazzling Gleam, Dream Eater, Earth Power, Electro Ball, Energy Ball, Fiery Wrath, Focus Blast, Infected Dreams, Infestation, Psychic, Psyshock, Signal Beam
- **Status (19):** Agility, Calm Mind, Cosmic Power, Growl, Light Screen, Morning Sun, Protect, Recover, Reflect, Rest, Sleep Talk, Spikes, Stun Spore, Substitute, Sunny Day, Taunt, Teleport, Toxic, Whirlwind

### Rag Man

- **Tier:** CC OU
- **Types:** Ghost
- **Abilities:** Mummy / Rattled / Regenerator (H)
- **Base Stats:** HP 100 / Atk 70 / Def 95 / SpA 105 / SpD 85 / Spe 70 (**BST 525**)
- **Weight:** 15 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (10):** Attack Order, Crush Claw, Foul Play, Frustration, Night Slash, Phantom Force, Poltergeist, Psychic Fangs, Shadow Claw, Sucker Punch
- **Special (11):** Dark Pulse, Earth Power, Expanding Force, Hex, Mind Blown, Night Shade, Psychic, Psychic Noise, Scorching Sands, Shadow Ball, Uproar
- **Status (23):** Calm Mind, Curse, Destiny Bond, Endure, Haze, Kinesis, Mean Look, Mind Reader, Protect, Psychic Terrain, Recover, Rest, Revival Blessing, Roar, Sandstorm, Sleep Talk, Snatch, Spite, Stealth Rock, Substitute, Torment, Wide Guard, Will-O-Wisp

### Ranno

- **Tier:** CC OU
- **Types:** Poison / Water
- **Abilities:** Poison Touch / No Guard (H)
- **Base Stats:** HP 75 / Atk 120 / Def 94 / SpA 43 / SpD 109 / Spe 89 (**BST 530**)
- **Weight:** 62 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 77
- **Physical (39):** Aerial Ace, Aqua Cutter, Aqua Jet, Barb Barrage, Bind, Bounce, Brick Break, Bubble Swathe, Counter, Cross Chop, Cross Poison, Cut, Dive, Double Kick, Facade, Fake Out, False Swipe, Force Palm, Foul Play, Frustration, Fury Attack, Fury Cutter, High Jump Kick, Jump Kick, Karate Chop, Low Kick, Low Sweep, Night Slash, Poison Jab, Return, Rock Smash, Rolling Kick, Slash, Stomp, Take Down, Triple Kick, Upper Hand, Waterfall, X-Scissor
- **Special (15):** Belch, Bubble, Bubble Beam, Chilling Water, Clear Smog, Hidden Power, Hydro Pump, Muddy Water, Round, Snore, Surf, Tera Blast, Venoshock, Water Shuriken, Whirlpool
- **Status (23):** Aqua Ring, Attract, Coaching, Confide, Detect, Double Team [BANNED], Endure, Focus Energy, Gastro Acid, Helping Hand, Meditate, Protect, Quick Guard, Rain Dance, Rest, Slack Off, Sleep Talk, Substitute, Swagger, Taunt, Toxic, Venom Drench, Water Sport

### Roy

- **Tier:** CC OU
- **Types:** Fire
- **Abilities:** Blaze / Young Lion (H)
- **Base Stats:** HP 100 / Atk 95 / Def 85 / SpA 70 / SpD 85 / Spe 100 (**BST 535**)
- **Weight:** 56 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 51
- **Physical (25):** Aerial Ace, Bide, Binding Blade, Blaze Kick, Bulldoze, Covet, Cut, Double Kick, Facade, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, Headbutt, Knock Off, Low Kick, Return, Reversal, Rock Smash, Sacred Sword, Slash, Smart Strike, Solar Blade, Trailblaze, Wild Charge
- **Special (0):** None
- **Status (26):** Ally Switch, Attract, Bulk Up, Calm Mind, Captivate, Charm, Confide, Defog, Endure, Heal Pulse, Healing Wish, Helping Hand, Life Dew, Mimic, Morning Sun, Protect, Psych Up, Quick Guard, Safeguard, Substitute, Sunny Day, Swords Dance, Wide Guard, Will-O-Wisp, Wish, Work Up

### Scout

- **Tier:** CC OU
- **Types:** Normal
- **Abilities:** Libero / Scrappy (H)
- **Base Stats:** HP 75 / Atk 95 / Def 75 / SpA 60 / SpD 87 / Spe 133 (**BST 525**)
- **Weight:** 60 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (25):** Acrobatics, Bone Club, Bullet Punch, Extreme Speed, Facade, Fake Out, Feint, Force-A-Nature, Frustration, Guillotine [BANNED], Headbutt, Ivy Cudgel, Jump Kick, Knock Off, Natural Gift, Pursuit, Rapid Spin, Return, Rock Climb, Rock Tomb, Secret Power, Smack Down, Take Down, U-turn, Upper Hand
- **Special (4):** Hidden Power, Round, Snore, Tera Blast
- **Status (17):** Agility, Attract, Captivate, Confide, Double Team [BANNED], Endure, Focus Energy, Helping Hand, Mad Milk, Protect, Rest, Screech, Sleep Talk, Soak, Swagger, Tailwind, Toxic

### Sophie

- **Tier:** CC OU
- **Types:** Grass / Ghost
- **Abilities:** Power of Alchemy / Magician / Effect Spore (H)
- **Base Stats:** HP 82 / Atk 45 / Def 110 / SpA 108 / SpD 98 / Spe 80 (**BST 523**)
- **Weight:** 15 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 65
- **Physical (16):** Branch Poke, Earthquake, Facade, Fling, Foul Play, Giga Impact, Grassy Glide, Knock Off, Phantom Force, Poison Jab, Poltergeist, Seed Bomb, Shadow Claw, Shadow Sneak, Take Down, Trailblaze
- **Special (23):** Bug Buzz, Dark Pulse, Earth Power, Energy Ball, Expanding Force, Giga Drain, Grass Knot, Hex, Hyper Beam, Leaf Storm, Magical Leaf, Night Shade, Pollen Puff, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Solar Beam, Tera Blast, Venoshock
- **Status (26):** Aromatherapy, Charm, Confuse Ray, Curse, Destiny Bond, Endure, Grassy Terrain, Light Screen, Metronome, Nasty Plot, Protect, Psychic Terrain, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Spore [BANNED], Strength Sap, Stun Spore, Substitute, Sunny Day, Synthesis, Toxic, Transform, Trick Room

### Sunflower

- **Tier:** CC OU
- **Types:** Grass / Fire
- **Abilities:** Natural Cure / Grassy Surge / Solar Power (H)
- **Base Stats:** HP 95 / Atk 70 / Def 95 / SpA 105 / SpD 110 / Spe 55 (**BST 530**)
- **Weight:** 10 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 53
- **Physical (8):** Bullet Seed, Flame Charge, Petal Blizzard, Pound, Razor Leaf, Return, Seed Bomb, Trailblaze
- **Special (25):** Absorb, Clear Smog, Dazzling Gleam, Earth Power, Ember, Energy Ball, Fire Blast, Fire Spin, Flamethrower, Giga Drain, Grass Pledge, Heat Wave, Hyper Beam, Hyper Voice, Incinerate, Leaf Storm, Magical Leaf, Mega Drain, Petal Dance, Pollen Puff, Round, Sludge Bomb, Solar Beam, Sun Beam, Swift
- **Status (20):** Aromatherapy, Flash, Grassy Terrain, Growth, Heal Pulse, Helping Hand, Ingrain, Leech Seed, Protect, Recover, Rest, Safeguard, Sleep Talk, Stun Spore, Substitute, Sunny Day, Synthesis, Toxic, Will-O-Wisp, Wish

### Susie

- **Tier:** CC OU
- **Types:** Dragon / Fighting
- **Abilities:** Intimidate / Defiant (H)
- **Base Stats:** HP 90 / Atk 115 / Def 110 / SpA 97 / SpD 67 / Spe 60 (**BST 539**)
- **Weight:** 80 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 69
- **Physical (37):** Bite, Body Press, Breaking Swipe, Brick Break, Brutal Swing, Circle Throw, Close Combat, Crunch, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Drain Punch, Facade, False Swipe, Fire Fang, Flare Blitz, Fling, Foul Play, Gunk Shot, Hammer Arm, Ice Fang, Knock Off, Night Slash, Outrage, Pound, Psycho Cut, Rage, Rock Climb, Rock Smash, Secret Power, Strength, Tackle, Take Down, Thunder Fang, U-turn, Wake-Up Slap
- **Special (13):** Aura Sphere, Burning Jealousy, Draco Meteor, Dragon Breath, Dragon Pulse, Dragon Rage, Ember, Fire Blast, Flamethrower, Incinerate, Rude Buster, Snarl, Uproar
- **Status (19):** Block, Dragon Cheer, Dragon Dance, Encore, Endure, Helping Hand, Mean Look, Nature Power, Protect, Rest, Roar, Scary Face, Sleep Talk, Spikes, Substitute, Taunt, Torment, Toxic, Ultimate Heal

### Suwako

- **Tier:** CC OU
- **Types:** Ground / Water
- **Abilities:** Earth Eater / Hydration (H)
- **Base Stats:** HP 85 / Atk 115 / Def 125 / SpA 115 / SpD 75 / Spe 65 (**BST 580**)
- **Weight:** 45 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (11):** Aqua Jet, Bounce, Dig, Earthquake, Gear Grind, Gunk Shot, Liquidation, Magnitude, Rock Slide, U-turn, Waterfall
- **Special (13):** Ancient Power, Bubble, Bubble Beam, Earth Power, Hex, Lava Plume, Mud Shot, Mud-Slap, Muddy Water, Scald, Shadow Ball, Sludge Bomb, Surf
- **Status (12):** Calm Mind, Curse, Mud Sport, Nature Power, Protect, Rain Dance, Rest, Sleep Talk, Stealth Rock, Substitute, Toxic, Water Sport

### Svarog

- **Tier:** CC OU
- **Types:** Steel / Fire
- **Abilities:** Flash Fire / Oblivious / Reckless (H)
- **Base Stats:** HP 85 / Atk 115 / Def 105 / SpA 78 / SpD 117 / Spe 42 (**BST 542**)
- **Weight:** 122 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (23):** Circle Throw, Facade, Fire Punch, Flame Charge, Flare Blitz, Gyro Ball, Hammer Arm, Hard Press, Head Charge, Heat Crash, Heavy Slam, Iron Head, Metal Burst, Molten Burst, Rage, Raging Fury, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Submission, Take Down, Temper Flare
- **Special (16):** Armor Cannon, Burn Up, Burning Jealousy, Ember, Eruption, Fire Spin, Flame Burst, Flash Cannon, Incinerate, Inferno, Lava Plume, Overheat, Round, Snore, Steel Beam, Tera Blast
- **Status (15):** Attract, Bulk Up, Endure, Helping Hand, Iron Defense, Metal Sound, Protect, Rest, Sleep Talk, Spikes, Substitute, Sunny Day, Wide Guard, Will-O-Wisp, Work Up

### The Defect

- **Tier:** CC OU
- **Types:** Steel / Electric
- **Abilities:** Tough Claws / Electric Surge (H)
- **Base Stats:** HP 75 / Atk 101 / Def 110 / SpA 91 / SpD 60 / Spe 103 (**BST 540**)
- **Weight:** 244 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 56
- **Physical (22):** Crush Claw, Double-Edge, Drain Punch, Earthquake, Explosion, Facade, Focus Punch, Fury Swipes, Giga Impact, Ice Spinner, Icicle Crash, Iron Head, Knock Off, Mega Punch, Metal Claw, Slash, Smart Strike, Supercell Slam, Tackle, Take Down, Thunder Punch, Wild Charge
- **Special (20):** Blizzard, Dark Pulse, Discharge, Earth Power, Electro Ball, Hyper Beam, Ice Beam, Mirror Shot, Overheat, Shadow Ball, Shock Wave, Smog, Snore, Steel Beam, Tachyon Cutter, Tera Blast, Thunder, Thunder Shock, Uproar, Volt Switch
- **Status (14):** Amnesia, Bulk Up, Confide, Electric Terrain, Hone Claws, Iron Defense, Light Screen, Protect, Recover, Recycle, Reflect, Rest, Sleep Talk, Thunder Wave

### Usapyon

- **Tier:** CC OU
- **Types:** Ice / Ghost
- **Abilities:** Battle Armor / Technician / Victory Star (H)
- **Base Stats:** HP 80 / Atk 130 / Def 90 / SpA 60 / SpD 77 / Spe 93 (**BST 530**)
- **Weight:** 45 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 57
- **Physical (23):** Astonish, Avalanche, Bunny Beam, Facade, First Impression, Freeze Shock, Giga Impact, Ice Punch, Ice Shard, Icicle Crash, Iron Head, Liquidation, Magnet Bomb, Meteor Mash, Poltergeist, Rage, Revenge, Rock Slide, Shadow Punch, Smart Strike, Stone Edge, Tackle, Take Down
- **Special (12):** Flash Cannon, Focus Blast, Hex, Hyper Beam, Ice Beam, Icy Wind, Mirror Shot, Powder Snow, Shadow Ball, Snore, Surf, Tera Blast
- **Status (22):** Agility, Block, Bulk Up, Chilly Reception, Confuse Ray, Curse, Encore, Endure, Hail, Haze, Helping Hand, Mean Look, Protect, Rest, Scary Face, Sleep Talk, Snowscape, Stealth Rock, Substitute, Taunt, Thunder Wave, Trick

### Usapyon-Mega

- **Tier:** CC OU
- **Types:** Ice / Steel
- **Abilities:** Long Reach
- **Base Stats:** HP 80 / Atk 145 / Def 100 / SpA 100 / SpD 85 / Spe 120 (**BST 630**)
- **Weight:** 60 kg
- **Gender:** M
- **Required Item:** Imperial Chip
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Usapyon** (see above).

### V1

- **Tier:** CC OU
- **Types:** Steel / Fighting
- **Abilities:** Mold Breaker / Sniper / Blood-Fueled (H)
- **Base Stats:** HP 70 / Atk 110 / Def 70 / SpA 75 / SpD 70 / Spe 125 (**BST 520**)
- **Weight:** 190 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 81
- **Physical (53):** Aerial Ace, Body Press, Body Slam, Bounce, Bulldoze, Bullet Punch, Close Combat, Comet Punch, Cut, Double-Edge, Drain Punch, Drill Run, Earthquake, Explosion, Facade, Fury Cutter, Giga Impact, Hammer Arm, Heat Crash, Heavy Slam, High Horsepower, Ice Punch, Iron Head, Lash Out, Magnet Bomb, Mega Punch, Metal Burst, Metal Claw, Meteor Mash, Night Slash, Pay Day, Pin Missile, Pound, Psycho Cut, Rock Blast, Rock Slide, Rock Smash, Scratch, Self-Destruct, Slam, Slash, Smart Strike, Spark, Stomp, Strength, Sucker Punch, Supercell Slam, Tackle, Take Down, Thunder Punch, U-turn, Wild Charge, X-Scissor
- **Special (11):** Charge Beam, Dark Pulse, Discharge, Focus Blast, Hyper Beam, Make It Rain, Mirror Shot, Shock Wave, Signal Beam, Tera Blast, Zap Cannon
- **Status (17):** Agility, Autotomize, Charge, Eerie Impulse, Endure, Helping Hand, Laser Focus, Lock-On, Metal Sound, Protect, Rest, Screech, Sleep Talk, Spikes, Stealth Rock, Substitute, Thunder Wave

### Void Kong

- **Tier:** CC OU
- **Types:** Dark / Rock
- **Abilities:** Levitate / Sand Stream (H)
- **Base Stats:** HP 67 / Atk 52 / Def 108 / SpA 120 / SpD 130 / Spe 83 (**BST 560**)
- **Weight:** 12.1 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 76
- **Physical (32):** Acrobatics, Assurance, Beat Up, Bite, Bulldoze, Covet, Dig, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, Fling, Foul Play, Fury Swipes, Giga Impact, Knock Off, Lash Out, Payback, Rock Blast, Rock Slide, Rock Smash, Rock Throw, Rock Tomb, Sand Tomb, Scratch, Slash, Smack Down, Stomping Tantrum, Stone Edge, Take Down, Thief
- **Special (14):** Ancient Power, Dark Pulse, Earth Power, Flash Cannon, Focus Blast, Meteor Beam, Mineralize, Mud Shot, Mud-Slap, Power Gem, Shadow Ball, Swift, Tera Blast, Uproar
- **Status (30):** After You, Agility, Barrier, Copycat, Disable, Embargo, Encore, Endure, Growl, Helping Hand, Imprison, Leer, Metronome, Nasty Plot, Protect, Psych Up, Quash, Rest, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Switcheroo, Taunt, Torment, Trick, Work Up

### Wizard Lord Phoenix

- **Tier:** CC OU
- **Types:** Fire / Psychic
- **Abilities:** Regenerator / Psychic Surge (H)
- **Base Stats:** HP 80 / Atk 70 / Def 80 / SpA 110 / SpD 100 / Spe 90 (**BST 530**)
- **Weight:** 28 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (15):** Brave Bird, Double-Edge, Facade, Flame Charge, Flare Blitz, Fly, Frustration, Giga Impact, Peck, Pluck, Return, Sacred Fire, Sky Attack, Tackle, Take Down
- **Special (30):** Air Cutter, Air Slash, Blast Burn, Burn Up, Confusion, Ember, Eruption, Extrasensory, Fire Blast, Fire Pledge, Fire Spin, Flame Burst, Flamethrower, Future Sight, Gust, Hidden Power, Hurricane, Hyper Beam, Incinerate, Inferno, Lava Plume, Mist Ball, Mystical Fire, Overheat, Psybeam, Psychic, Psyshock, Solar Beam, Tera Blast, Weather Ball
- **Status (15):** Calm Mind, Defog, Feather Dance, Magic Coat, Magic Powder, Magic Room, Miracle Eye, Protect, Rest, Roost, Sleep Talk, Substitute, Sunny Day, Tailwind, Will-O-Wisp

### Wriggle

- **Tier:** CC OU
- **Types:** Bug
- **Abilities:** Swarm / Illuminate / Tinted Lens (H)
- **Base Stats:** HP 70 / Atk 105 / Def 70 / SpA 100 / SpD 80 / Spe 105 (**BST 530**)
- **Weight:** 80 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 55
- **Physical (20):** Bug Bite, Double-Edge, Dual Wingbeat, Facade, Fell Stinger, Frustration, Fury Cutter, Giga Impact, High Jump Kick, Knock Off, Leech Life, Lunge, Meteor Mash, Pin Missile, Poison Jab, Poison Sting, Return, Sucker Punch, U-turn, X-Scissor
- **Special (19):** Absorb, Air Slash, Bug Buzz, Dark Pulse, Energy Ball, Giga Drain, Hidden Power, Hurricane, Hyper Beam, Infestation, Mega Drain, Meteor Beam, Mystical Fire, Psychic, Silver Wind, Sludge Bomb, Solar Beam, Struggle Bug, Venoshock
- **Status (16):** Defog, Flash, Pain Split, Poison Powder, Protect, Quiver Dance, Rest, Sleep Talk, String Shot, Stun Spore, Substitute, Synthesis, Tail Glow, Tailwind, Toxic, Whirlwind

### Zenyatta

- **Tier:** CC OU
- **Types:** Psychic / Steel
- **Abilities:** Levitate
- **Base Stats:** HP 75 / Atk 45 / Def 80 / SpA 110 / SpD 100 / Spe 100 (**BST 510**)
- **Weight:** 80 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 34
- **Physical (7):** Bullet Punch, Double Kick, Iron Head, Knock Off, Low Kick, Triple Axel, Zen Headbutt
- **Special (11):** Absorb, Charge Beam, Discharge, Doom Desire, Energy Ball, Extrasensory, Flash Cannon, Hyper Beam, Psychic, Signal Beam, Tera Blast
- **Status (16):** Calm Mind, Focus Energy, Heal Pulse, Imprison, Instruct, Magnet Rise, Memento, Orb of Discord, Protect, Rain Dance, Recover, Rest, Stealth Rock, Substitute, Sunny Day, Trick

## 7. Sample Sets Status (16/50 Entries Covered, 18 Total Sets)

### Legal Non-Mega / Non-Battle-Only Species Currently Missing Sample Sets (34)

- **Berdly** (CC OU, Flying/Electric, Early Bird / Big Pecks / Competitive (H), Spe 88)
- **Bowser** (CC OU, Dragon/Fire, Pressure / Mold Breaker / Stamina (H), Spe 50)
- **Bowser-Mega** (CC OU, Dragon/Poison, Iron Barbs, Spe 80)
- **Corrin** (CC OU, Water, Power Spot / Unaware / Berserk (H), Spe 87)
- **DJ Octavio** (CC OU, Poison/Electric, Quark Drive / Launched Fist (H), Spe 48)
- **Donkey Kong** (CC OU, Fighting/Ground, Sturdy / Iron Fist / Dancer (H), Spe 74)
- **Eox** (CC OU, Grass/Rock, Sturdy / Rock Head / Skill Link (H), Spe 67)
- **Gruntilda** (CC OU, Poison/Flying, Thick Fat / Shadow Shield / Magician (H), Spe 109)
- **Heavy Lobster** (CC OU, Steel/Bug, Heavy Metal / Weak Armor (H), Spe 98)
- **Hina** (CC OU, Poison/Dark, Cursed Body / Pressure (H), Spe 45)
- **Hornet** (CC OU, Bug/Fighting, Anticipation / Hustle / Serene Grace (H), Spe 130)
- **Luigi** (CC OU, Flying, Rattled / Klutz / Luigi Logic (H), Spe 82)
- **Maya Fey** (CC OU, Psychic/Water, Magic Guard / Inner Focus / Friend Guard (H), Spe 110)
- **Medic** (CC OU, Dark, Healer / Prankster / Triage (H), Spe 107)
- **Mermaid** (CC OU, Water/Fairy, Rain Dish / Pandemonic Feast (H), Spe 81)
- **Meta Knight** (CC OU, Dark/Flying, Sharpness, Spe 130)
- **Midbus** (CC OU, Ground/Dragon, Technician / Gifts Given / Guard Dog (H), Spe 60)
- **Midbus-Mega** (CC OU, Ground/Ice, Snow Warning, Spe 75)
- **Narwa** (CC OU, Dragon/Electric, Pressure / Queenly Majesty / Telepathy (H), Spe 77)
- **Peach** (CC OU, Fairy, Trace / Pixilate (H), Spe 78)
- **Peach-Mega** (CC OU, Fairy, Dazzling, Spe 88)
- **Pit** (CC OU, Flying/Fairy, Justified / Reckless / Sheer Force (H), Spe 115)
- **Pit-Mega** (CC OU, Steel/Fairy, Mirror Armor, Spe 95)
- **Plague Rat** (CC OU, Normal/Poison, Strong Jaw / Super Luck / Guts (H), Spe 105)
- **Radiance** (CC OU, Bug/Psychic, Blinding Light, Spe 85)
- **Rag Man** (CC OU, Ghost, Mummy / Rattled / Regenerator (H), Spe 70)
- **Roy** (CC OU, Fire, Blaze / Young Lion (H), Spe 100)
- **Scout** (CC OU, Normal, Libero / Scrappy (H), Spe 133)
- **Sophie** (CC OU, Grass/Ghost, Power of Alchemy / Magician / Effect Spore (H), Spe 80)
- **Sunflower** (CC OU, Grass/Fire, Natural Cure / Grassy Surge / Solar Power (H), Spe 55)
- **Suwako** (CC OU, Ground/Water, Earth Eater / Hydration (H), Spe 65)
- **Usapyon** (CC OU, Ice/Ghost, Battle Armor / Technician / Victory Star (H), Spe 93)
- **Usapyon-Mega** (CC OU, Ice/Steel, Long Reach, Spe 120)
- **Wriggle** (CC OU, Bug, Swarm / Illuminate / Tinted Lens (H), Spe 105)

### Existing Sample Sets (18 Sets Across 16 Species)

```text
# Amingo — Sample #1 @ Rocky Helmet
Amingo @ Rocky Helmet
Ability: Rough Skin
EVs: 252 HP / 252 Def / 4 SpD
Bold Nature
IVs: 0 Atk
- Toxic Spikes
- Synthesis
- Body Press
- Leech Seed

# Ana — Sample #1 @ Assault Vest
Ana @ Assault Vest
Ability: Regenerator
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
- Rapid Spin
- Mortal Spin
- Biotic Grenade
- U-turn

# Ana — Sample #3 @ Ananium Z
Ana @ Ananium Z
Ability: Regenerator
EVs: 252 HP / 4 Def / 252 SpD
Sassy Nature
- Rapid Spin
- Mortal Spin
- Biotic Grenade
- U-turn

# Crust King Khann — Sample #2 @ Choice Band
Crust King Khann @ Choice Band
Ability: Rocky Payload
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Coral Strike
- Megahorn
- Accelerock
- Close Combat

# Jack Frost — Sample #3 @ Choice Specs
Jack Frost @ Choice Specs
Ability: Omagatoki
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Parting Shot
- Ice Beam
- Moonblast
- Trick

# Maw Jaw — Sample #2 @ Rocky Helmet
Maw Jaw @ Rocky Helmet
Ability: Shadow Pounce
EVs: 252 HP / 4 Atk / 252 Def
Impish Nature
- Shadow Sneak
- Shade Mend
- Play Rough
- High Horsepower

# Monokuma — Sample #2 @ Monokumium Z
Monokuma @ Monokumium Z
Ability: Dark Aura
EVs: 252 HP / 252 Atk / 4 SpD
Adamant Nature
- Punishment Time!
- Knock Off
- Supercell Slam
- Sacred Sword

# Morian — Sample #1 @ Morium Z
Morian @ Morium Z
Ability: Stormwing Matriarch
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Gemstone Rush
- Brave Bird
- Blaze Kick
- Roost

# Nifl — Sample #2 @ Heavy-Duty Boots
Nifl @ Heavy-Duty Boots
Ability: Domain of Ice
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Chilly Reception
- Stealth Rock
- Frostbite Breath
- Dragon Hammer

# Ranno — Sample #1 @ Black Sludge
Ranno @ Black Sludge
Ability: Poison Touch
EVs: 252 HP / 252 Atk / 4 SpD
Adamant Nature
- Barb Barrage
- Bubble Swathe
- High Jump Kick
- Slack Off

# Susie — Sample #1 @ Leftovers
Susie @ Leftovers
Ability: Intimidate
EVs: 252 HP / 4 Atk / 252 Def
Relaxed Nature
- U-turn
- Rude Buster
- Drain Punch
- Knock Off

# Susie — Sample #3 @ Leftovers
Susie @ Leftovers
Ability: Intimidate
EVs: 252 HP / 4 Atk / 252 SpD
Careful Nature
- U-turn
- Rude Buster
- Knock Off
- Drain Punch

# Svarog — Sample #2 @ Leftovers
Svarog @ Leftovers
Ability: Flash Fire
EVs: 252 HP / 4 Atk / 252 SpD
Sassy Nature
IVs: 0 Spe
- Molten Burst
- Gyro Ball
- Will-O-Wisp
- Protect

# The Defect — Sample #3 @ Choice Scarf
The Defect @ Choice Scarf
Ability: Electric Surge
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Volt Switch
- Ice Beam
- Dark Pulse
- Tachyon Cutter

# V1 — Sample #3 @ Life Orb
V1 @ Life Orb
Ability: Blood-Fueled
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- U-turn
- Close Combat
- Iron Head
- Ice Punch

# Void Kong — Sample #1 @ Choice Scarf
Void Kong @ Choice Scarf
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
IVs: 0 Atk
- Mineralize
- Dark Pulse
- Earth Power
- Switcheroo

# Wizard Lord Phoenix — Sample #3 @ Assault Vest
Wizard Lord Phoenix @ Assault Vest
Ability: Regenerator
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
IVs: 0 Atk
- Eruption
- Mist Ball
- Flamethrower
- Air Slash

# Zenyatta — Sample #2 @ Sitrus Berry
Zenyatta @ Sitrus Berry
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpA
Bold Nature
IVs: 0 Atk
- Orb of Discord
- Doom Desire
- Psychic
- Discharge
```
