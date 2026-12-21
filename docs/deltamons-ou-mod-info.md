# [Gen 9] Deltamons OU — Complete Mod Reference

> Single-file reference generated from the mod source data, canonical Gen 9 move/ability/item descriptions, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Deltamon OU` (Gen 9 National Dex Singles, **Level 100**).
- **No Terastallization (`Terastal Clause`):** omit `Tera Type:` lines and do not build sets around Tera.
- **Megas & signature Z-Crystals ARE legal:** Mega Stones (`Queenite`, `Spamtonite`, `Gersonite`, `Kaardite`, `Undynite`, `Mettatonite X/Y`, `Floweyite`) and signature Z-Crystals (`Shadow Crystals` + 6 `Omega Petals`) are legal — **EXCEPT `Prismatic Omega Petal`** (banned).
- **Banned abilities & items:** do NOT use `Arena Trap`, `Shadow Tag`, `Moody`, `King's Rock`, `Quick Claw`, `Razor Fang`, or `Prismatic Omega Petal`.
- **Banned Pokémon (`DM Ubers` / `Illegal`):** `Titan`, `Sans`, `Asriel`, `Asriel-Hyperdeath`, `Flowery-Omega`, and `Normal NPC` are NOT legal in Deltamon OU.
- **Signature held items:** `Thorn Ring` (Noelle: `1.5×` SpA, loses 1/8 HP/turn), `Hard Hat` (Charles: `1.1×` Ground/Steel), `Tall Hat` (Charles-Pancake: `1.1×` Ground/Fairy).
- **Modified `Booster Energy`:** also activates `Blossom Boost` (when Grassy Terrain is not active).
- **Exact learnsets only** (prevo moves are already merged into evolved recruits below). Do NOT use moves tagged `[BANNED]`.
- **Output format:** standard Pokémon Showdown import/export format with exact names, max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves.

## 2. Format Rules, Clauses, Bans & Special Mechanics

- **Format:** `[Gen 9] Deltamons OU` (Singles, Level 100)
- **Description:** Deltarune & Undertale National Dex Singles OU metagame featuring custom recruits, Mega Evolutions, signature Z-Crystals (Shadow Crystals & Omega Petals), and custom abilities/moves.
- **Deltamon Spreadsheet:** https://docs.google.com/spreadsheets/d/1BEBnhDP6YXtgm3b-lXv4wIK7_mC847meN7O31AIAqVw/edit?gid=0#gid=0
- **Ruleset:** `Standard NatDex`, `Terastal Clause`, `Data Mod`, `Mega Data Mod`, `Species Clause`, `Sleep Clause Mod`, `Evasion Clause`, `OHKO Clause`
- **Banlist:** `Arena Trap`, `Shadow Tag`, `Moody`, `King's Rock`, `Quick Claw`, `Razor Fang`, `Shed Tail`, `Baton Pass`, `Assist`, `Last Respects`, `Prismatic Omega Petal`
- **Allowed tiers:** `DM OU`, `DM NFE`

`OHKO Clause`, `Evasion Clause`, and the explicit `banlist` ban `Fissure`, `Guillotine`, `Horn Drill`, `Sheer Cold`, `Double Team`, `Minimize`, `Baton Pass`, `Shed Tail`, `Assist`, and `Last Respects` (tagged `[BANNED]` in Section 6). `Sleep Clause Mod` applies (sleep moves are legal, limited to 1 sleeping opponent at a time).

### Special Mechanics & Excluded Entries

- **Banned `DM Ubers` & `Illegal` species (excluded from Sections 4–6):** `Titan` (`DM Ubers`), `Sans` (`DM Ubers`), `Asriel` (`DM Ubers`), `Asriel-Hyperdeath` (`DM Ubers`), `Flowery-Omega` (`DM Ubers`), and `Normal NPC` (`Illegal`).
- **Banned item:** `Prismatic Omega Petal` (Flowery Ultra Burst + `Last Jarona`) and `Soul Collective` (Asriel-exclusive, DM Ubers) are unusable in DM OU.
- **Booster Energy (Modified):** activates `Blossom Boost` when Grassy Terrain is not active, in addition to `Protosynthesis` and `Quark Drive`.

## 3. Custom & Modified Abilities, Moves, and Items

### 3a. Custom & Modified Abilities (42)

| Ability | Description |
| --- | --- |
| Amalgamation | Trace enemy Ability and gain Amalgamation effect: Copy the ability of Pokemon who faint in battle. |
| Antivirus | This Pokemon is immune to Bug-Type moves. Getting hit by a Bug-Type move boosts its Attack by 1 stage. |
| Big Chomp | Biting moves: 1.3x Damage, KO with Bite Move: Heal 25% |
| Blossom Boost | Highest stat multiplied by 1.3x (1.5x if Speed) in Grassy Terrain or using Booster Energy. |
| Cold Gaze | Upon entering the field, this Pokemon lowers the Speed of all opponents by one stage. |
| Constricting Darkness | Pokemon without this ability have 0.75x Sp. Attack. User's Dark-type attacks: 1.3x Power. |
| Darkspawn | Dark Immune: +1 Atk & heal 25%. Bite Moves: 1.5x BP. |
| Demoralize | Upon entering the field, this Pokemon lowers the Special Attack of all opponents by one stage. |
| Dog Marriage (Dogamy) | If this Pokemon's ally is Dogaressa, this Pokemon gains 1.5x Defense and Special Defense. |
| Dog Marriage (Dogaressa) | If this Pokemon's ally is Dogamy, this Pokemon gains 1.5x Attack and Speed. |
| Fast Food | Twice per battle, user + ally heal 15% max HP. Counts as eating a berry. User's Speed +1. |
| Flame Phase | First turn out: contact moves deal 0.25x damage. |
| Floral Ambush | Aerokota: Switch in as Shielded forme. Attack: transform into Aerokota. Grass moves: 1.5x BP. |
| Floral Symbiont | Grass moves: 1.5x Power, ally Grass moves: 1.3x Power. Grassy Terrain healing 2x. |
| Full Belly | 0.7x Attack if no berry eaten, 1.5x Attack if berry has been eaten. |
| Fury | This Pokemon's Attack is raised by 1 stage when it drops to 1/2 HP or less. |
| Ghostly Groove | This Pokemon's sound-based moves become Ghost-Type and have 1.1x Power. |
| Grass Pelt *(Modified vanilla)* | If Grassy Terrain is active, this Pokemon's Defense is multiplied by 1.5. |
| Guard Dog *(Modified vanilla)* | Immune to Intimidate. Intimidated: +1 Attack. Cannot be forced to switch out. |
| Inner Focus *(Modified vanilla)* | This Pokemon cannot be made to flinch. Immune to Intimidate. |
| Loving Dances | Dance moves have a 50% chance to cure this Pokemon and its ally's status conditions. |
| Maketh the Rules | Allst Pokemon Type matchups art Inversed whilst this Pokemon is on the Fielde. |
| Mimicry *(Modified vanilla)* | This Pokemon's types change to match the Terrain. Type reverts when Terrain ends. |
| Normal Ability | A normal ability. Does Normal things. |
| Oblivious *(Modified vanilla)* | This Pokemon cannot be infatuated or taunted. Immune to Intimidate. |
| Own Tempo *(Modified vanilla)* | This Pokemon cannot be confused. Immune to Intimidate. |
| Pyromancy | Enemy Fire moves: 50% dmg. Hit by Fire move: Fire moves get permanent +10 BP (max 2). |
| Rattled *(Modified vanilla)* | Speed is raised 1 stage if hit by a Bug-, Dark-, or Ghost-type attack, or Intimidated. |
| Reverberate | Single target: Sound moves hit twice. The second hit does 50% of its normal damage. |
| Savage Roar | Intimidate effect, user can't be Intimidated. |
| Scrappy *(Modified vanilla)* | Fighting, Normal moves hit Ghost. Immune to Intimidate. |
| Shadowing Bite | Biting moves: 1.5x Damage, +1 Def upon being hit. |
| Sharpshooter | Bullet moves: 1.5x dmg, cannot be redirected. Pollen Puff heals 3/4. |
| Soul Drain | Upon entering the field, this Pokemon drains 2 PP of opponent's last move. |
| Split Personality | Pink: Switch between Corporeal Forme and Ghost Forme each turn. |
| Stellar Guard | This Pokemon takes 0.9x damage from all attacks. |
| Sticky Hold *(Modified vanilla)* | This Pokemon cannot lose its held item due to another Pokemon's Ability or attack. |
| Swordplay | This Pokemon's slicing moves do 1.3x their normal damage and partially bypass Protect. |
| Tactical Dodge | Once per battle, dodge a super-effective attack. |
| Tem Outta Tem | Immunity to stat drops from other Pokemon and all non-volatile status conditions. |
| Undying Spirit | Once per battle, if this Pokemon drops to 1/4 HP or less, restore 1/3 of its HP. |
| YOUR TAKING TOO LONG | After 5 turns, all Pokemon lose 25% of their HP per turn until user switches. |

### 3b. Custom & Modified Moves (57)

| Move | Type | Cat | BP | Acc | PP | Prio | Description |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Battle Act | Fighting | Status | — | — | 10 | +1 | Opponents: -1 SpD & Def, Allies: +1 SpA & Atk. Priority +1. Bypasses Substitute. |
| Bedazzling Blade | Fairy | Physical | 85 | 100% | 10 | 0 | 20% chance to confuse. |
| Bell Chime | Steel | Special | 85 | 100% | 10 | 0 | 10% chance to Confuse. Bypasses Substitute. |
| Bellowing Starburst Slice | Dark | Physical | 180 | — | Z-Move | 0 | [Z-Move] Targets with 45% HP or lower are instantly KOed. |
| BIG SHOT | Electric | Special | 165 | — | 1 | 0 | Partially hits through Protect. |
| Black Knife | Dark | Physical | 100 | — | 5 | 0 | Targets with 1/3 HP or lower are instantly KOed. |
| Blazing Torque *(Modified vanilla)* | Fire | Physical | 80 | 100% | 10 | 0 | 30% chance to burn the target. |
| Blue Attack | Ground | Physical | 70 | 100% | 5 | +1 | Grounds target. Priority +1. Fails if target isn't attacking. |
| Bramble Arrow | Grass | Physical | 70 | 100% | 10 | +3 | First turn only, uses target's Speed in damage calc. |
| Buble | Water | Special | 135 | 95% | 5 | 0 | Buble. |
| Camouflage *(Modified vanilla)* | Normal | Status | — | — | 20 | 0 | Changes user's type by terrain (default Normal). |
| Chaos Bomb | Ghost | Status | — | — | 10 | 0 | Sets a random terrain and weather, user switches. |
| Cleansing Flame | Fire | Special | 70 | 100% | 10 | 0 | Clears target's stat changes before doing damage. |
| Draining Flare | Fire | Special | 70 | 100% | 10 | 0 | User restores 50% of the damage dealt. |
| Duck of Doom | Normal | Physical | 1 | 100% | 1 | 0 | The ULTIMATE ATTACK! Atk/SpA +6, Spe +1 upon enemy KO. |
| Egg | Normal | Status | — | — | 5 | 0 | Not too important, not too unimportant. Cannot be escaped. |
| Expel Spell | Psychic | Special | 70 | 100% | 20 | 0 | 1.5x damage if target holds an item. Removes item. |
| Flaming Trident | Fire | Physical | 90 | 100% | 10 | 0 | 30% chance to Taunt the target for 3 turns. |
| Floral Healing *(Modified vanilla)* | Fairy | Status | — | — | 10 | 0 | Heals the target by 50% of its max HP. |
| Gaster Blaster | Ghost | Special | 95 | 100% | 10 | 0 | Ally fainted last turn: poison the target. |
| Good Morningstar | Steel | Physical | 90 | 100% | 15 | 0 | 2x damage + confusion on sleeping targets. Wakes sleeping targets. |
| Gorgon's Gaze | Rock | Special | 65 | 100% | 10 | 0 | 30% par. chance, 2x power on paralyzed target. |
| Grassy Glide *(Modified vanilla)* | Grass | Physical | 55 | 100% | 20 | 0 | User on Grassy Terrain: +1 priority. |
| Grassy Terrain *(Modified vanilla)* | Grass | Status | — | — | 10 | 0 | 5 turns. Grounded: +Grass power, +1/16 max HP. |
| Hyper Goner | Normal | Special | — | — | Z-Move | 0 | [Z-Move] Sets the target's HP to 1. |
| Jarona | Grass | Physical | 95 | 100% | 10 | 0 | 30% chance to lower Defense by 1. High critical rate. |
| Last Jarona | Grass | Physical | 215 | — | Z-Move | 0 | [Z-Move] Sets the Rose-Gold Garden terrain for 6 turns. |
| Mew Mew Wand | Psychic | Special | 95 | 100% | 10 | 0 | Pink: PSY, 50% -SpA, Corporeal. GHST, 50% -Atk, Ghost. |
| Mic Check | Normal | Special | 20 | 100% | 15 | 0 | Hits 2-5 times. Bypasses Substitute. |
| Nature Power *(Modified vanilla)* | Normal | Status | — | — | 20 | 0 | Attack depends on terrain (default Tri Attack). |
| Neo Chaos | Stellar | Special | 180 | — | Z-Move | 0 | [Z-Move] TOX/PSN/PAR/BRN, rand. weather & terrain. User switches. |
| Omega Bravery | Fighting | Physical | 18 | — | Z-Move | +1 | [Z-Move] Hits 10 times. Priority +1. User can't switch. |
| Omega Integrity | Water | Special | 190 | — | Z-Move | 0 | [Z-Move] Defog effect for both sides. Set a rainbow for 4 turns. |
| Omega Justice | Fighting | Special | 130 | — | Z-Move | 0 | [Z-Move] Always crits, bypasses Substitute, ignores abilities. |
| Omega Kindness | Grass | Status | — | — | Z-Move | 0 | [Z-Move] Full heal + PP, clears negative boosts, cures status + confusion. |
| Omega Patience | Fairy | Physical | 215 | — | Z-Move | 0 | [Z-Move] Hits 4 turns after use. Ignores stats. Fails if Future Move is up. |
| Omega Perseverance | Psychic | Special | 190 | — | Z-Move | 0 | [Z-Move] Clears stats. Disables ability before damage. 50% confuse. |
| Pacify | Fairy | Status | — | 100% | 5 | 0 | Enemies below 100% HP: Drowsy. Can't be used twice. |
| Pollen Puff *(Modified vanilla)* | Bug | Special | 90 | 100% | 15 | 0 | If the target is an ally, heals 50% of its max HP. |
| Rousing Melody | Water | Status | — | 100% | 10 | 0 | Ally Pokemon gets +1 Speed, cures Sleep or Drowsy. Bypasses Substitute |
| Rude Buster | Dragon | Physical | 85 | 100% | 10 | 0 | Hits target's Special Defense rather than Defense. |
| Secret Power *(Modified vanilla)* | Normal | Physical | 70 | 100% | 20 | 0 | Effect varies with terrain. (30% paralysis chance) |
| Shocking Snare | Electric | Physical | 40 | 100% | 20 | 0 | Acts before switching. 2x damage if target is switching. |
| Smart Zephyr | Flying | Special | 60 | 100% | 10 | -6 | Priority -6. Forces the target to switch to a random ally. |
| Snowgrave | Ice | Special | 140 | — | 5 | 0 | 50% of your max HP is used up. 15% freeze. |
| Spade Blast | Dark | Physical | 45 | 100% | 10 | 0 | Hits twice. Attempts to hit each available foe once. |
| Spear Barrage | Water | Physical | 20 | 100% | 10 | 0 | Hits 4-5 times. Targets a random opponent. |
| Spiral Dance | Bug | Physical | 60 | 100% | 20 | 0 | Frees user from hazards/bind/Leech Seed; +1 Spe. |
| Star Blazing | Normal | Special | 130 | 100% | 5 | 0 | Ignores the target's stat changes. |
| Steely Shot | Steel | Special | 70 | — | 15 | 0 | This move does not check accuracy. |
| Sucky Punch | Water | Physical | 75 | 100% | 10 | 0 | User recovers 50% of damage dealt. |
| Tail of Hell | Ghost | Physical | 100 | 100% | 5 | 0 | 1.5x Power & heals 33% of max HP if target has Egg. Removes Egg hazard. |
| Tainted Vines | Grass | Physical | 100 | 100% | 10 | 0 | +20 BP per enemy boost. 140 Power: heal 33% dmg. |
| Terrain Pulse *(Modified vanilla)* | Normal | Special | 50 | 100% | 10 | 0 | User on terrain: power doubles, type varies. |
| TRANSMIT KROMER | Steel | Special | 180 | — | Z-Move | 0 | [Z-Move] User heals 50% of the damage dealt. Speed +1 |
| Umbral Laser | Dark | Special | 140 | 100% | 5 | 0 | Def & SpD -2 before attacking. |
| Wicked Torque *(Modified vanilla)* | Dark | Physical | 80 | 100% | 10 | 0 | 10% chance to cause the target to fall asleep. |

### 3c. Custom & Modified Items (23)

| Item | Effect / Description |
| --- | --- |
| Amber Omega Petal | If held by Orange with Petal Dance, she can use Omega Bravery. (Z-Move: `Omega Bravery`) |
| Azure Omega Petal | If held by Blue with Petal Dance, he can use Omega Integrity. (Z-Move: `Omega Integrity`) |
| Booster Energy *(Modified vanilla)* | Activates Protosynthesis, Quark Drive, or Blossom Boost when their matching weather/terrain is not active. Single use. |
| Cyan Omega Petal | If held by Aqua with Petal Dance, she can use Omega Patience. (Z-Move: `Omega Patience`) |
| Floweyite | If held by Flowey, this item allows him to Mega Evolve in battle. (Mega: `Flowey-Mega`) |
| Gersonite | If held by Gerson, this item allows him to Mega Evolve in battle. (Mega: `Gerson-Mega`) |
| Golden Omega Petal | If held by Yellow with Petal Dance, he can use Omega Justice. (Z-Move: `Omega Justice`) |
| Hard Hat | Must be held by Charles. Ground/Steel Moves gain 1.1x Power. |
| Jester's Shadow Crystal | If held by Jevil with Chaos Bomb, he can use Neo Chaos (Z-Move: `Neo Chaos`) |
| Kaardite | If held by Rouxls Kaard, this item allows him to Mega Evolve in battle. (Mega: `Rouxls Kaard-Mega`) |
| Knight's Shadow Crystal | If held by The Roaring Knight with Black Knife, they can use Bellowing Starburst Slice (Z-Move: `Bellowing Starburst Slice`) |
| Mettatonite X | If held by Mettaton, this item allows him to Mega Evolve into his X form in battle. (Mega: `Mettaton-Mega-X`) |
| Mettatonite Y | If held by Mettaton, this item allows him to Mega Evolve into his Y form in battle. (Mega: `Mettaton-Mega-Y`) |
| Prismatic Omega Petal | If held by Flowery with Jarona, he can Ultra Burst and use Last Jarona (Z-Move: `Last Jarona`) |
| Puppet's Shadow Crystal | If held by Spamton with Make It Rain, he can use TRANSMIT KROMER (Z-Move: `TRANSMIT KROMER`) |
| Queenite | If Held By Queen This Item Allows Her To: Mega Evolve In Battle. (Mega: `Queen-Mega`) |
| Soul Collective | If held by Asriel, this item allows him to Ultra Burst and use the Z-Move Hyper Goner from the move Star Blazing. (Z-Move: `Hyper Goner`) |
| Spamtonite | If held by Spamton, this item allows him to Mega Evolve in battle. (Mega: `Spamton-Mega`) |
| Tall Hat | Must be held by Charles-Pancake. Ground/Fairy Moves gain 1.1x Power. |
| Thorn Ring | Damages the holder for 1/8 of their HP every turn. Noelle: Special Attack 1.5x. |
| Undynite | If held by Undyne, this item allows her to Mega Evolve in battle. (Mega: `Undyne-Mega`) |
| Verdant Omega Petal | If held by Green with Petal Dance, they can use Omega Kindness. (Z-Move: `Omega Kindness`) |
| Violet Omega Petal | If held by Seth with Petal Dance, they can use Omega Perseverance. (Z-Move: `Omega Perseverance`) |

## 4. All Legal Pokémon — Summary Table (173 Entries)

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| DM OU | Aaron | Water / Fighting | Stamina / Swift Swim (H) | 135 | 120 | 80 | 65 | 65 | 65 | 530 | 104.3 | — |
| DM OU | Abberant | Bug / Steel | Dauntless Shield / Stalwart (H) | 115 | 120 | 115 | 80 | 55 | 85 | 570 | 79.6 | — |
| DM OU | Aerokota | Ground / Fighting | Floral Ambush | 70 | 125 | 70 | 100 | 70 | 70 | 505 | 300.2 | Battle-only (Aerokota-Shielded) |
| DM OU | Aerokota-Shielded | Ground / Fighting | Floral Ambush | 70 | 75 | 145 | 50 | 145 | 20 | 505 | 300.2 | — |
| DM OU | Alphys | Electric / Dragon | Analytic | 100 | 70 | 80 | 135 | 100 | 75 | 560 | 71.1 | — |
| DM OU | Ambyu-Lance | Fighting | Antivirus / Regenerator / Immunity (H) | 112 | 105 | 84 | 45 | 79 | 80 | 505 | 40.1 | — |
| DM OU | Aqua | Dark / Fairy | Swordplay | 63 | 107 | 77 | 89 | 73 | 111 | 520 | 34 | — |
| DM OU | Asgore | Fire / Grass | Grassy Surge | 110 | 130 | 80 | 90 | 75 | 85 | 570 | 158.7 | — |
| DM OU | Astigmatism | Normal / Psychic | Defiant / Strong Jaw (H) | 85 | 120 | 60 | 85 | 70 | 100 | 520 | 54 | — |
| DM OU | Balthizard | Fire / Dragon | Flame Body / White Smoke / Neutralizing Gas (H) | 117 | 69 | 107 | 114 | 63 | 50 | 520 | 153.4 | — |
| DM OU | Berdly | Psychic / Flying | Insomnia / Rivalry / Neuroforce (H) | 80 | 95 | 90 | 125 | 80 | 110 | 580 | 43 | — |
| DM OU | Bibliox | Grass / Psychic | Magic Guard / Magician (H) | 50 | 45 | 60 | 130 | 110 | 115 | 510 | 3.1 | — |
| DM OU | Big Mouth | Dragon / Poison | Big Chomp | 115 | 130 | 100 | 43 | 100 | 62 | 550 | 400.6 | — |
| DM OU | Bloxer | Fighting | Iron Fist / Contrary (H) | 85 | 95 | 80 | 60 | 85 | 90 | 495 | 35 | — |
| DM OU | Blue | Water / Fairy | Loving Dances | 70 | 85 | 60 | 100 | 100 | 105 | 520 | 68.1 | — |
| DM OU | Cap'n | Electric | Galvanize / Soundproof / Surge Surfer (H) | 55 | 95 | 85 | 120 | 55 | 85 | 495 | 40 | — |
| DM OU | Carol | Ice / Dark | Cold Gaze | 80 | 92 | 65 | 118 | 110 | 60 | 525 | 68 | — |
| DM OU | Cat Mike | Normal / Fairy | Technician / Tinted Lens (H) | 66 | 100 | 64 | 100 | 72 | 108 | 510 | 38.5 | — |
| DM OU | Chaos King | Dark / Steel | Intimidate / Supreme Overlord (H) | 105 | 140 | 96 | 78 | 96 | 45 | 560 | 266.3 | — |
| DM OU | Charles | Ground / Steel | Competitive | 93 | 52 | 81 | 123 | 81 | 106 | 536 | 15 | Item: Hard Hat |
| DM OU | Charles-Pancake | Ground / Fairy | Sap Sipper | 101 | 110 | 88 | 59 | 78 | 110 | 546 | 85 | Item: Tall Hat |
| DM OU | Chilldrake | Ice / Dragon | Competitive / Moody (H) | 80 | 77 | 63 | 120 | 70 | 90 | 500 | 32 | — |
| DM OU | Clover | Dragon | Intimidate / Cloud Nine / Super Luck (H) | 105 | 122 | 80 | 66 | 80 | 77 | 530 | 140.3 | — |
| DM OU | Cowboy Mike | Normal / Fighting | Technician / Quick Draw (H) | 105 | 110 | 70 | 75 | 85 | 65 | 510 | 95 | — |
| DM OU | Crystal | Ice / Grass | Amalgamation | 130 | 50 | 100 | 95 | 90 | 105 | 570 | 106 | — |
| DM OU | Cuptain | Normal | Water Absorb / Steadfast (H) | 60 | 90 | 65 | 70 | 70 | 140 | 495 | 0.4 | — |
| DM OU | Dogamy | Normal / Fighting | Guard Dog / Dog Marriage (Dogamy) (H) | 110 | 120 | 80 | 60 | 90 | 75 | 535 | 75 | — |
| DM OU | Dogaressa | Normal / Fighting | Guard Dog / Dog Marriage (Dogaressa) (H) | 80 | 105 | 85 | 85 | 70 | 110 | 535 | 75 | — |
| DM OU | Doggo | Normal / Dark | Guard Dog / Stakeout (H) | 65 | 129 | 85 | 85 | 70 | 91 | 525 | 68 | — |
| DM OU | Elnina | Water | Drizzle / Storm Drain (H) | 75 | 75 | 90 | 120 | 80 | 70 | 510 | 63 | — |
| DM OU | Endogeny | Normal / Ghost | Amalgamation | 71 | 83 | 114 | 104 | 115 | 83 | 570 | 332.6 | — |
| DM OU | Final Froggit | Normal / Water | Intimidate / Quick Feet (H) | 93 | 119 | 85 | 54 | 60 | 109 | 520 | 56.3 | — |
| DM OU | Floradinn | Grass / Poison | Flower Veil / Iron Barbs (H) | 90 | 105 | 110 | 60 | 70 | 75 | 510 | 15 | — |
| DM OU | Flowery | Grass / Fighting | Blossom Boost | 110 | 133 | 80 | 88 | 78 | 111 | 600 | 81.6 | — |
| DM OU | Flowey | Grass / Dark | Pressure | 110 | 100 | 85 | 100 | 85 | 90 | 570 | 6.8 | — |
| DM OU | Flowey-Mega | Grass / Dark | Soul Drain | 110 | 139 | 136 | 111 | 108 | 66 | 670 | 999.9 | Item: Floweyite |
| DM OU | Friend | Electric / Psychic | Dark Aura / Hospitality / Shadowing Bite (H) | 132 | 132 | 66 | 77 | 76 | 66 | 549 | 66.6 | — |
| DM OU | Fuku Fire | Fire / Normal | Flame Body / Flame Phase (H) | 89 | 61 | 40 | 117 | 112 | 101 | 520 | 0.1 | — |
| DM OU | Gerson | Ground | Shell Armor / Justified (H) | 80 | 95 | 105 | 60 | 95 | 45 | 480 | 150 | — |
| DM OU | Gerson-Mega | Ground / Steel | Mold Breaker | 80 | 100 | 115 | 60 | 105 | 120 | 580 | 250 | Item: Gersonite |
| DM OU | Glyde | Flying | Aerilate | 85 | 85 | 58 | 68 | 74 | 130 | 500 | 65 | — |
| DM OU | Greater Dog | Normal / Steel | Guard Dog / Guts (H) | 143 | 122 | 110 | 60 | 65 | 40 | 540 | 333.7 | — |
| DM OU | Green | Grass / Steel | Fast Food | 93 | 70 | 106 | 70 | 106 | 75 | 520 | 80 | — |
| DM OU | Grillby | Fire / Water | Flame Body / Symbiosis / Triage (H) | 98 | 68 | 74 | 88 | 101 | 71 | 500 | 0.1 | — |
| DM OU | Guei | Ghost / Fire | Flash Fire / Cursed Body / Wandering Spirit (H) | 75 | 85 | 62 | 132 | 91 | 90 | 535 | 15.3 | — |
| DM OU | Gyftrot | Grass / Ice | Ice Body / Unburden (H) | 75 | 110 | 80 | 80 | 65 | 90 | 500 | 102.1 | — |
| DM OU | Hacker | Dark / Electric | Infiltrator | 70 | 65 | 72 | 100 | 72 | 121 | 500 | 35 | — |
| DM OU | Harpy | Dragon / Flying | Wind Rider / Air Lock (H) | 78 | 53 | 64 | 105 | 120 | 110 | 530 | 40.1 | — |
| DM OU | Head Hathy | Fairy | Healer / Friend Guard / Regenerator (H) | 175 | 45 | 35 | 80 | 115 | 65 | 515 | 50 | — |
| DM OU | Ice Cap | Ice | Ice Body / Refrigerate (H) | 70 | 125 | 65 | 80 | 65 | 95 | 500 | 16 | — |
| DM OU | Ice Wolf | Ice / Fighting | Thick Fat / Sheer Force (H) | 100 | 140 | 75 | 75 | 45 | 65 | 500 | 171.6 | — |
| DM OU | Jackenstein | Grass / Ghost | YOUR TAKING TOO LONG | 125 | 104 | 90 | 81 | 80 | 75 | 555 | 204.1 | — |
| DM OU | Jerry | Normal | Unaware | 115 | 75 | 140 | 62 | 65 | 43 | 500 | 50 | — |
| DM OU | Jevil | Ghost / Fairy | Sniper / Cursed Body / Moody (H) | 85 | 110 | 70 | 135 | 70 | 100 | 570 | 61.2 | — |
| DM OU | Jigsaw Joe | Normal | Quick Feet / Technician / Normalize (H) | 80 | 105 | 70 | 90 | 65 | 100 | 510 | 40 | — |
| DM OU | K_K | Electric | Galvanize / Soundproof / Surge Surfer (H) | 120 | 55 | 85 | 85 | 95 | 55 | 495 | 60.3 | — |
| DM OU | K. Round | Normal / Fighting | Inner Focus / Oblivious / Hustle (H) | 140 | 135 | 80 | 70 | 65 | 50 | 540 | 250.9 | — |
| DM OU | Kawkaw | Ground / Flying | Gooey / Natural Cure / Gale Wings (H) | 91 | 71 | 88 | 118 | 82 | 60 | 510 | 21.5 | — |
| DM OU | King of Diamonds | Rock | Magic Bounce / Sturdy / Supreme Overlord (H) | 105 | 80 | 80 | 129 | 121 | 45 | 560 | 239.1 | — |
| DM OU | Knight Knight | Psychic / Steel | Comatose | 145 | 105 | 85 | 75 | 85 | 45 | 540 | 788.3 | — |
| DM OU | Kris | Dark / Fighting | Sharpness / Soul-Heart (H) | 90 | 115 | 85 | 105 | 80 | 105 | 580 | 80 | — |
| DM OU | Lancer | Dark | Prankster / Adaptability / Limber (H) | 78 | 101 | 68 | 74 | 92 | 112 | 525 | 13.6 | — |
| DM OU | Lanino | Fire | Drought / Flash Fire (H) | 75 | 75 | 80 | 120 | 90 | 70 | 510 | 63 | — |
| DM OU | Leafling | Grass / Flying | Wind Rider / Unburden (H) | 68 | 100 | 60 | 99 | 63 | 135 | 525 | 0.1 | — |
| DM OU | Lemon Bread | Water / Dark | Amalgamation | 60 | 150 | 105 | 115 | 70 | 70 | 570 | 200 | — |
| DM OU | Lesser Dog | Normal / Fairy | Guard Dog / Long Reach (H) | 70 | 120 | 65 | 85 | 65 | 120 | 525 | 56 | — |
| DM OU | Mad Dummy | Ghost / Fighting | Anger Point / Fury (H) | 55 | 120 | 135 | 73 | 60 | 97 | 540 | 15 | — |
| DM OU | Madjick | Psychic / Dark | Magic Bounce | 60 | 76 | 57 | 133 | 105 | 109 | 540 | 45.2 | — |
| DM OU | Mantidance | Bug / Fairy | Floral Symbiont / Dancer / Tinted Lens (H) | 71 | 105 | 65 | 105 | 75 | 104 | 525 | 30 | — |
| DM OU | Mauswheel | Ground / Electric | Speed Boost / Electric Surge / Trace (H) | 70 | 100 | 80 | 65 | 80 | 115 | 510 | 6.6 | — |
| DM OU | Memoryhead | Dark / Poison | Amalgamation | 65 | 90 | 72 | 133 | 112 | 98 | 570 | 66.1 | — |
| DM OU | Mettaton | Electric / Steel | Full Metal Body | 75 | 65 | 110 | 60 | 110 | 70 | 490 | 130 | — |
| DM OU | Mettaton-Mega-X | Electric / Steel | Dancer | 75 | 140 | 90 | 100 | 90 | 95 | 590 | 190 | Item: Mettatonite X |
| DM OU | Mettaton-Mega-Y | Electric / Fire | Aftermath | 75 | 115 | 60 | 140 | 80 | 120 | 590 | 190 | Item: Mettatonite Y |
| DM OU | Migospel | Bug / Fairy | Swarm / Prankster (H) | 90 | 100 | 60 | 85 | 70 | 95 | 500 | 35 | — |
| DM OU | Miss Mizzle | Water / Fairy | Hydration / Liquid Voice / Misty Surge (H) | 90 | 70 | 75 | 130 | 110 | 55 | 530 | 1 | — |
| DM OU | Moldbygg | Water / Grass | Gooey / Sticky Hold (H) | 120 | 55 | 82 | 105 | 85 | 63 | 510 | 105.3 | — |
| DM OU | Moldessa | Water / Grass | Gooey / Sticky Hold (H) | 80 | 85 | 65 | 139 | 70 | 71 | 510 | 72 | — |
| DM OU | Motormouth Mike | Normal / Steel | Technician / Competitive (H) | 55 | 78 | 78 | 118 | 76 | 105 | 510 | 77.7 | — |
| DM OU | Mr. Elegance | Normal / Fighting | Own Tempo / Scrappy (H) | 90 | 120 | 90 | 55 | 60 | 95 | 510 | 65 | — |
| DM OU | Mr. Society | Normal / Psychic | Own Tempo / Analytic (H) | 90 | 55 | 95 | 120 | 90 | 60 | 510 | 55 | — |
| DM OU | Mr. Sunshine | Fire / Psychic | Protosynthesis / Strong Jaw (H) | 96 | 94 | 70 | 129 | 77 | 104 | 570 | 122.7 | — |
| DM OU | Muffet | Bug / Poison | Toxic Chain / Compound Eyes / Arena Trap (H) | 75 | 85 | 62 | 100 | 68 | 110 | 500 | 55 | — |
| DM OU | Napstablook | Ghost | Ghostly Groove | 77 | 94 | 45 | 121 | 108 | 75 | 520 | 0.1 | — |
| DM OU | Netskie | Grass / Fairy | Illusion | 75 | 93 | 63 | 124 | 68 | 107 | 530 | 13.6 | — |
| DM OU | Noelle | Ice / Fairy | Snow Warning / Refrigerate / Rattled (H) | 90 | 85 | 50 | 140 | 130 | 85 | 580 | 50 | — |
| DM OU | Nubert | Ground | Huge Power | 86 | 70 | 75 | 59 | 65 | 50 | 405 | 7 | — |
| DM OU | Onionsan | Water | Water Compaction / Suction Cups / Stench (H) | 170 | 75 | 70 | 90 | 50 | 55 | 510 | 381 | — |
| DM OU | Orange | Normal / Fighting | Full Belly | 75 | 110 | 80 | 60 | 80 | 115 | 520 | 10 | — |
| DM OU | Organikk | Rock / Psychic | Soundproof / Psychic Surge (H) | 73 | 59 | 82 | 122 | 93 | 91 | 520 | 50.3 | — |
| DM OU | Papyrus | Fighting / Ground | Battle Armor / Technician (H) | 105 | 115 | 106 | 80 | 70 | 74 | 550 | 61.6 | — |
| DM OU | Parsnik | Grass / Rock | Chlorophyll / Harvest / Unnerve (H) | 90 | 65 | 73 | 115 | 87 | 80 | 510 | 81.3 | — |
| DM OU | Pink | Psychic / Fairy | Split Personality | 85 | 63 | 120 | 133 | 70 | 104 | 575 | 55.3 | — |
| Forme | Pink-Ghost | Ghost / Fairy | Split Personality | 85 | 63 | 70 | 133 | 120 | 104 | 575 | 0.1 | Battle-only (Pink) |
| DM OU | Pipis | Water | Aftermath / Unaware (H) | 70 | 125 | 120 | 49 | 120 | 1 | 485 | 9.7 | — |
| DM OU | Pippins | Normal / Rock | Serene Grace / Super Luck / Moody (H) | 80 | 108 | 63 | 108 | 71 | 90 | 520 | 77.7 | — |
| DM OU | Poppup | Bug / Water | Emergency Exit / Static / Prankster (H) | 99 | 76 | 75 | 115 | 75 | 65 | 505 | 40.1 | — |
| DM OU | Pyrope | Fire / Ground | Flash Fire / Sand Rush (H) | 102 | 120 | 63 | 82 | 63 | 85 | 515 | 98.3 | — |
| DM OU | Queen-Delta | Electric / Poison | Download / Levitate / Queenly Majesty (H) | 96 | 64 | 96 | 128 | 72 | 104 | 560 | 255 | — |
| DM OU | Queen-Mega | Electric / Fighting | Unseen Fist | 96 | 152 | 120 | 92 | 112 | 88 | 660 | 999.9 | Item: Queenite |
| DM OU | Rabbick | Ground / Poison | Liquid Ooze / Poison Touch / Earth Eater (H) | 95 | 60 | 70 | 95 | 110 | 45 | 475 | 18.7 | — |
| DM OU | Ralsei | Dark / Fairy | Hospitality / Dark Aura (H) | 70 | 92 | 115 | 98 | 130 | 75 | 580 | 65 | — |
| Forme | Ralsei-Hatted | Dark / Fairy | Hospitality / Dark Aura (H) | 70 | 92 | 115 | 98 | 130 | 75 | 580 | 65 | — |
| DM OU | Ramb | Electric / Normal | Lightning Rod / Electromorphosis / Power Spot (H) | 97 | 95 | 94 | 78 | 86 | 75 | 525 | 18.1 | — |
| DM OU | Reaper Bird | Ghost / Flying | Amalgamation | 82 | 134 | 66 | 102 | 83 | 103 | 570 | 131 | — |
| DM OU | Ribbick | Ground / Water | Liquid Ooze / Hydration / Sand Stream (H) | 95 | 95 | 110 | 60 | 70 | 45 | 475 | 18.7 | — |
| DM OU | Roaring Knight | Dark | Savage Roar | 100 | 130 | 90 | 80 | 90 | 110 | 600 | 122.5 | — |
| Forme | Roaring Knight-Advent | Dark | Savage Roar | 100 | 130 | 90 | 80 | 90 | 110 | 600 | 122.5 | — |
| DM OU | Rouxls Kaard | Psychic | Maketh the Rules | 80 | 70 | 85 | 105 | 90 | 80 | 510 | 55 | — |
| DM OU | Rouxls Kaard-Mega | Psychic / Water | Maketh the Rules | 80 | 75 | 105 | 140 | 110 | 100 | 610 | 56 | Item: Kaardite |
| DM OU | Royal Guard 1 | Steel / Ground | Heatproof | 93 | 110 | 72 | 62 | 115 | 68 | 520 | 130 | — |
| DM OU | Royal Guard 2 | Steel / Dragon | Weak Armor | 93 | 110 | 62 | 82 | 95 | 78 | 520 | 130 | — |
| DM OU | Rudinn Ranger | Rock | Sturdy / Long Reach / Magic Bounce (H) | 95 | 110 | 110 | 35 | 85 | 75 | 510 | 79.7 | — |
| DM OU | Seam | Ghost / Dark | Frisk / Fluffy / Shadow Tag (H) | 95 | 88 | 60 | 137 | 95 | 65 | 540 | 32.1 | — |
| DM OU | Seth | Grass / Psychic | Tactical Dodge | 60 | 80 | 60 | 135 | 80 | 105 | 520 | 50.3 | — |
| DM OU | Shadow Mantle | Dark / Fire | Shadow Shield | 80 | 100 | 75 | 135 | 100 | 110 | 600 | 1.4 | — |
| DM OU | Shadowguy | Normal | Punk Rock | 75 | 70 | 55 | 85 | 60 | 70 | 415 | 38.5 | — |
| DM OU | Sheary | Grass | Sharpness / Iron Barbs / Dancer (H) | 98 | 122 | 70 | 50 | 65 | 100 | 505 | 9.5 | — |
| DM OU | Shi | Ground / Fighting | Intimidate / Scrappy (H) | 115 | 143 | 85 | 67 | 70 | 30 | 510 | 25 | — |
| DM OU | Shinobeetle | Bug / Fighting | Skill Link / Infiltrator / Mold Breaker (H) | 78 | 125 | 99 | 66 | 79 | 83 | 530 | 55 | — |
| DM OU | Shuttah | Fairy / Electric | Keen Eye / Pixilate (H) | 64 | 69 | 85 | 110 | 92 | 100 | 520 | 46.2 | — |
| DM OU | Shyren | Water / Ghost | Liquid Voice / Telepathy / Costar (H) | 75 | 74 | 65 | 122 | 99 | 70 | 505 | 11 | — |
| DM OU | Snowdrake | Ice / Dragon | Ice Body / Ice Scales (H) | 80 | 113 | 66 | 100 | 77 | 64 | 500 | 32 | — |
| DM OU | Sound of Justice | Rock / Ghost | Pressure / Demoralize (H) | 95 | 130 | 93 | 73 | 80 | 99 | 570 | 250 | — |
| DM OU | Spamton | Dark / Electric | Opportunist / Stench (H) | 115 | 110 | 58 | 125 | 65 | 97 | 570 | 97 | — |
| DM OU | Spamton-Mega | Dark / Electric | Mega Launcher | 115 | 135 | 125 | 150 | 95 | 50 | 670 | 199.7 | Item: Spamtonite |
| DM OU | Starwalker | Normal | Anger Point / Dazzling (H) | 70 | 95 | 65 | 145 | 65 | 80 | 520 | 40 | — |
| DM OU | Susie | Dark / Dragon | Defiant / Intimidate (H) | 110 | 125 | 90 | 75 | 90 | 90 | 580 | 125 | — |
| DM OU | Swatch | Fairy / Flying | Color Change / Protean / Prism Armor (H) | 96 | 91 | 75 | 118 | 80 | 70 | 530 | 63.5 | — |
| DM OU | Sweet | Electric | Galvanize / Soundproof / Surge Surfer (H) | 85 | 85 | 55 | 95 | 55 | 120 | 495 | 43.1 | — |
| DM OU | Tasque Manager | Fairy / Fighting | Cute Charm / Screen Cleaner / Clear Body (H) | 92 | 118 | 78 | 76 | 71 | 95 | 530 | 52.1 | — |
| DM OU | Temmie | Fairy | Tem Outta Tem | 53 | 117 | 60 | 56 | 140 | 114 | 540 | 33 | — |
| DM OU | Tenna | Electric | Transistor | 90 | 125 | 60 | 125 | 60 | 100 | 560 | 145.3 | — |
| DM OU | Terakota | Ground / Grass | Grass Pelt / Sap Sipper / Water Absorb (H) | 144 | 121 | 100 | 70 | 55 | 50 | 540 | 550.1 | — |
| DM OU | Thrash Machine | Fighting / Steel | Intrepid Sword / Iron Fist (H) | 100 | 120 | 95 | 74 | 66 | 95 | 550 | 850 | — |
| DM OU | Thrash Machine-Duck | Fighting / Water | Torrent / Iron Fist (H) | 100 | 120 | 95 | 74 | 66 | 95 | 550 | 850 | — |
| DM OU | Thrash Machine-Flame | Fighting / Fire | Flame Body / Iron Fist (H) | 100 | 120 | 95 | 74 | 66 | 95 | 550 | 850 | — |
| DM OU | Thrash Machine-Laser | Fighting / Electric | No Guard / Iron Fist (H) | 100 | 120 | 95 | 74 | 66 | 95 | 550 | 850 | — |
| DM OU | Titan Spawn | Dark | Demoralize / Synchronize (H) | 80 | 70 | 55 | 155 | 125 | 45 | 530 | 3.3 | — |
| DM OU | Top Chef | Steel | Clear Body / Gluttony / Tangled Feet (H) | 95 | 95 | 80 | 50 | 75 | 125 | 520 | 60 | — |
| DM OU | Toriel | Fire / Fairy | Pyromancy | 105 | 70 | 75 | 110 | 115 | 85 | 560 | 108.8 | — |
| DM OU | Trashy | Poison / Steel | Stench / Filter (H) | 70 | 85 | 109 | 84 | 99 | 68 | 515 | 19.9 | — |
| DM OU | Tsunderplane | Flying / Normal | Wind Rider / Oblivious / Aftermath (H) | 88 | 107 | 77 | 63 | 75 | 115 | 525 | 122 | — |
| DM OU | Undyne | Water / Steel | Justified / Dry Skin (H) | 110 | 115 | 110 | 75 | 85 | 65 | 560 | 181.4 | — |
| DM OU | Undyne-Mega | Water / Steel | Undying Spirit | 110 | 135 | 140 | 90 | 105 | 80 | 660 | 201.4 | Item: Undynite |
| DM OU | Virovirokun | Bug / Poison | Corrosion / Poison Point / Toxic Debris (H) | 99 | 100 | 75 | 76 | 70 | 85 | 505 | 15 | — |
| DM OU | Vulkin | Fire / Rock | Magma Armor / Solar Power / Solid Rock (H) | 75 | 104 | 64 | 120 | 92 | 55 | 510 | 98 | — |
| DM OU | Watercooler | Water | Water Absorb / Water Bubble (H) | 70 | 40 | 80 | 65 | 55 | 20 | 330 | 15.8 | — |
| DM OU | Werewerewire | Electric / Fighting | Volt Absorb / Battery / Quark Drive (H) | 110 | 125 | 105 | 77 | 75 | 108 | 600 | 73.5 | — |
| DM OU | Whimsalot | Steel / Flying | Battle Armor / Bulletproof (H) | 75 | 76 | 70 | 115 | 84 | 100 | 520 | 95.2 | — |
| DM OU | White Cloak | Ice / Ghost | Ice Body / Snow Cloak / Slush Rush (H) | 80 | 122 | 70 | 125 | 60 | 78 | 535 | 2.2 | — |
| DM OU | Wicabel | Normal / Steel | Reverberate / Levitate (H) | 92 | 83 | 55 | 115 | 90 | 85 | 520 | 37.2 | — |
| DM OU | Winglade | Steel / Flying | Light Metal / Sharpness (H) | 95 | 100 | 120 | 68 | 72 | 65 | 520 | 55 | — |
| DM OU | Woshua | Water | Clear Body / Rain Dish (H) | 84 | 70 | 95 | 101 | 90 | 65 | 505 | 55 | — |
| DM OU | Yellow | Fighting / Steel | Sharpshooter | 80 | 75 | 75 | 125 | 70 | 95 | 520 | 72.5 | — |
| DM OU | Zapper | Electric | Static / Infiltrator (H) | 111 | 132 | 80 | 65 | 72 | 60 | 520 | 95 | — |
| DM NFE | C. Round | Normal | Run Away / Anticipation / Rattled (H) | 40 | 30 | 40 | 20 | 40 | 65 | 235 | 9 | — |
| DM NFE | Froggit | Normal | Anticipation / Quick Feet (H) | 50 | 85 | 40 | 35 | 40 | 70 | 320 | 25 | — |
| DM NFE | Hathy | Fairy | Healer / Friend Guard / Regenerator (H) | 100 | 45 | 25 | 70 | 80 | 50 | 370 | 43 | — |
| DM NFE | Jigsawry | Normal | Quick Feet / Technician / Normalize (H) | 60 | 75 | 60 | 55 | 50 | 70 | 370 | 35 | — |
| DM NFE | Loox | Normal | Defiant / Strong Jaw (H) | 60 | 70 | 40 | 45 | 30 | 75 | 320 | 35 | — |
| DM NFE | Maus-Delta | Ground / Electric | Rattled / Electric Surge / Trace (H) | 65 | 75 | 60 | 50 | 60 | 80 | 390 | 2.2 | — |
| DM NFE | Migosp | Bug | Swarm / Prankster (H) | 50 | 65 | 40 | 50 | 45 | 50 | 300 | 12 | — |
| DM NFE | Mizzle | Water / Fairy | Hydration / Liquid Voice / Misty Surge (H) | 60 | 50 | 65 | 85 | 85 | 50 | 395 | 0.5 | — |
| DM NFE | Moldsmal | Water / Grass | Gooey / Sticky Hold (H) | 65 | 35 | 45 | 75 | 50 | 40 | 310 | 15 | — |
| DM NFE | Plugperson | Electric | Volt Absorb / Battery / Quark Drive (H) | 65 | 50 | 45 | 30 | 45 | 35 | 270 | 18.1 | — |
| DM NFE | Ponman | Normal | Keen Eye / Own Tempo (H) | 80 | 60 | 50 | 60 | 50 | 70 | 370 | 33.5 | — |
| DM NFE | Rudinn | Rock | Sturdy / Truant / Magic Bounce (H) | 60 | 80 | 75 | 25 | 70 | 60 | 370 | 79.7 | — |
| DM NFE | Swatchling | Fairy | Protean / Color Change / Prism Armor (H) | 70 | 55 | 60 | 90 | 65 | 55 | 395 | 63.5 | — |
| DM NFE | Tasque | Fairy | Cute Charm / Insomnia / Clear Body (H) | 70 | 75 | 65 | 50 | 60 | 75 | 395 | 6.8 | — |
| DM NFE | Vegetoid | Grass | Chlorophyll / Harvest / Leaf Guard (H) | 40 | 45 | 50 | 65 | 60 | 50 | 310 | 13.6 | — |
| DM NFE | Werewire | Electric | Volt Absorb / Battery / Quark Drive (H) | 90 | 89 | 70 | 51 | 55 | 75 | 430 | 55 | — |
| DM NFE | Whimsun | Normal / Flying | Wimp Out / Rattled (H) | 35 | 50 | 30 | 80 | 45 | 80 | 320 | 1 | — |

## 5. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 140 | Cuptain | 316 | 379 | 416 | 624 | 832 |
| 135 | Leafling | 306 | 369 | 405 | 607 | 810 |
| 130 | Glyde | 296 | 359 | 394 | 591 | 788 |
| 125 | Top Chef | 286 | 349 | 383 | 574 | 766 |
| 121 | Hacker | 278 | 341 | 375 | 562 | 750 |
| 120 | Gerson-Mega, Lesser Dog, Mettaton-Mega-Y, Sweet | 276 | 339 | 372 | 558 | 744 |
| 115 | Bibliox, Mauswheel, Orange, Tsunderplane | 266 | 329 | 361 | 541 | 722 |
| 114 | Temmie | 264 | 327 | 359 | 538 | 718 |
| 112 | Lancer | 260 | 323 | 355 | 532 | 710 |
| 111 | Aqua, Flowery | 258 | 321 | 353 | 529 | 706 |
| 110 | Berdly, Charles-Pancake, Dogaressa, Harpy, Muffet, Roaring Knight, Roaring Knight-Advent, Shadow Mantle | 256 | 319 | 350 | 525 | 700 |
| 109 | Final Froggit, Madjick | 254 | 317 | 348 | 522 | 696 |
| 108 | Cat Mike, Werewerewire | 252 | 315 | 346 | 519 | 692 |
| 107 | Netskie | 250 | 313 | 344 | 516 | 688 |
| 106 | Charles | 248 | 311 | 342 | 513 | 684 |
| 105 | Blue, Crystal, Kris, Motormouth Mike, Seth | 246 | 309 | 339 | 508 | 678 |
| 104 | Mantidance, Mr. Sunshine, Pink, Pink-Ghost, Queen-Delta | 244 | 307 | 337 | 505 | 674 |
| 103 | Reaper Bird | 242 | 305 | 335 | 502 | 670 |
| 101 | Fuku Fire | 238 | 301 | 331 | 496 | 662 |
| 100 | Astigmatism, Jevil, Jigsaw Joe, Rouxls Kaard-Mega, Sheary, Shuttah, Tenna, Whimsalot | 236 | 299 | 328 | 492 | 656 |
| 99 | Sound of Justice | 234 | 297 | 326 | 489 | 652 |
| 98 | Memoryhead | 232 | 295 | 324 | 486 | 648 |
| 97 | Mad Dummy, Spamton | 230 | 293 | 322 | 483 | 644 |
| 95 | Ice Cap, Mettaton-Mega-X, Migospel, Mr. Elegance, Tasque Manager, Thrash Machine, Thrash Machine-Duck, Thrash Machine-Flame, Thrash Machine-Laser, Yellow | 226 | 289 | 317 | 475 | 634 |
| 91 | Doggo, Organikk | 218 | 281 | 309 | 463 | 618 |
| 90 | Bloxer, Chilldrake, Flowey, Guei, Gyftrot, Pippins, Susie | 216 | 279 | 306 | 459 | 612 |
| 88 | Queen-Mega | 212 | 275 | 302 | 453 | 604 |
| 85 | Abberant, Asgore, Cap'n, Noelle, Pyrope, Toriel, Virovirokun, Wicabel | 206 | 269 | 295 | 442 | 590 |
| 83 | Endogeny, Shinobeetle | 202 | 265 | 291 | 436 | 582 |
| 80 | Ambyu-Lance, Parsnik, Rouxls Kaard, Starwalker, Undyne-Mega, Maus-Delta, Whimsun | 196 | 259 | 284 | 426 | 568 |
| 78 | Royal Guard 2, White Cloak | 192 | 255 | 280 | 420 | 560 |
| 77 | Clover | 190 | 253 | 278 | 417 | 556 |
| 75 | Alphys, Dogamy, Floradinn, Green, Jackenstein, Napstablook, Ralsei, Ralsei-Hatted, Ramb, Rudinn Ranger, Loox, Tasque, Werewire | 186 | 249 | 273 | 409 | 546 |
| 74 | Papyrus | 184 | 247 | 271 | 406 | 542 |
| 71 | Grillby, Moldessa | 178 | 241 | 265 | 397 | 530 |
| 70 | Aerokota, Elnina, Lanino, Lemon Bread, Mettaton, Shadowguy, Shyren, Swatch, Froggit, Jigsawry, Ponman | 176 | 239 | 262 | 393 | 524 |
| 68 | Royal Guard 1, Trashy | 172 | 235 | 258 | 387 | 516 |
| 66 | Flowey-Mega, Friend | 168 | 231 | 254 | 381 | 508 |
| 65 | Aaron, Cowboy Mike, Head Hathy, Ice Wolf, Poppup, Seam, Undyne, Winglade, Woshua, C. Round | 166 | 229 | 251 | 376 | 502 |
| 64 | Snowdrake | 164 | 227 | 249 | 373 | 498 |
| 63 | Moldbygg | 162 | 225 | 247 | 370 | 494 |
| 62 | Big Mouth | 160 | 223 | 245 | 367 | 490 |
| 60 | Carol, Kawkaw, Mr. Society, Zapper, Rudinn | 156 | 219 | 240 | 360 | 480 |
| 55 | K_K, Miss Mizzle, Onionsan, Vulkin, Swatchling | 146 | 209 | 229 | 343 | 458 |
| 50 | Balthizard, K. Round, Nubert, Spamton-Mega, Terakota, Hathy, Migosp, Mizzle, Vegetoid | 136 | 199 | 218 | 327 | 436 |
| 45 | Chaos King, Gerson, King of Diamonds, Knight Knight, Rabbick, Ribbick, Titan Spawn | 126 | 189 | 207 | 310 | 414 |
| 43 | Jerry | 122 | 185 | 203 | 304 | 406 |
| 40 | Greater Dog, Moldsmal | 116 | 179 | 196 | 294 | 392 |
| 35 | Plugperson | 106 | 169 | 185 | 277 | 370 |
| 30 | Shi | 96 | 159 | 174 | 261 | 348 |
| 20 | Aerokota-Shielded, Watercooler | 76 | 139 | 152 | 228 | 304 |
| 1 | Pipis | 38 | 101 | 111 | 166 | 222 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (173 Entries)

### Aaron

- **Tier:** DM OU
- **Types:** Water / Fighting
- **Abilities:** Stamina / Swift Swim (H)
- **Base Stats:** HP 135 / Atk 120 / Def 80 / SpA 65 / SpD 65 / Spe 65 (**BST 530**)
- **Weight:** 104.3 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (27):** Aqua Jet, Brick Break, Close Combat, Dive, Drain Punch, Dynamic Punch, Facade, Fire Punch, Flip Turn, Foul Play, Giga Impact, Headbutt, Ice Punch, Karate Chop, Liquidation, Mach Punch, Reversal, Rock Slide, Rock Smash, Seismic Toss, Sucker Punch, Superpower, Throat Chop, Thunder Punch, Waterfall, Wave Crash, Zen Headbutt
- **Special (7):** Aura Sphere, Focus Blast, Hydro Pump, Ice Beam, Scald, Surf, Whirlpool
- **Status (12):** Attract, Bulk Up, Charm, Coaching, Endure, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Swagger, Work Up

### Abberant

- **Tier:** DM OU
- **Types:** Bug / Steel
- **Abilities:** Dauntless Shield / Stalwart (H)
- **Base Stats:** HP 115 / Atk 120 / Def 115 / SpA 80 / SpD 55 / Spe 85 (**BST 570**)
- **Weight:** 79.6 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (27):** Bite, Brick Break, Bug Bite, Bullet Punch, Ceaseless Edge, Close Combat, Crunch, Facade, First Impression, Fury Cutter, Iron Head, Knock Off, Leaf Blade, Lunge, Night Slash, Play Rough, Poison Jab, Psycho Cut, Psyshield Bash, Revenge, Sacred Sword, Slash, Smart Strike, Spirit Break, Trailblaze, U-turn, X-Scissor
- **Special (4):** Bug Buzz, Flash Cannon, Mirror Coat, Signal Beam
- **Status (14):** Agility, Endure, Focus Energy, Iron Defense, Light Screen, Magic Coat, Protect, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Swords Dance, Taunt

### Aerokota

- **Tier:** DM OU
- **Types:** Ground / Fighting
- **Abilities:** Floral Ambush
- **Base Stats:** HP 70 / Atk 125 / Def 70 / SpA 100 / SpD 70 / Spe 70 (**BST 505**)
- **Weight:** 300.2 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 26
- **Physical (8):** Bramble Arrow, Bulldoze, Bullet Seed, Earthquake, Petal Blizzard, Pin Missile, Thousand Arrows, Triple Arrows
- **Special (5):** Aura Sphere, Earth Power, Energy Ball, Leaf Storm, Vacuum Wave
- **Status (13):** Detect, Endure, Grassy Terrain, Iron Defense, Laser Focus, Life Dew, Lock-On, Protect, Quick Guard, Rest, Sleep Talk, Stealth Rock, Substitute

### Aerokota-Shielded

- **Tier:** DM OU
- **Types:** Ground / Fighting
- **Abilities:** Floral Ambush
- **Base Stats:** HP 70 / Atk 75 / Def 145 / SpA 50 / SpD 145 / Spe 20 (**BST 505**)
- **Weight:** 300.2 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 26
- **Physical (8):** Bramble Arrow, Bulldoze, Bullet Seed, Earthquake, Petal Blizzard, Pin Missile, Thousand Arrows, Triple Arrows
- **Special (5):** Aura Sphere, Earth Power, Energy Ball, Leaf Storm, Vacuum Wave
- **Status (13):** Detect, Endure, Grassy Terrain, Iron Defense, Laser Focus, Life Dew, Lock-On, Protect, Quick Guard, Rest, Sleep Talk, Stealth Rock, Substitute

### Alphys

- **Tier:** DM OU
- **Types:** Electric / Dragon
- **Abilities:** Analytic
- **Base Stats:** HP 100 / Atk 70 / Def 80 / SpA 135 / SpD 100 / Spe 75 (**BST 560**)
- **Weight:** 71.1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (1):** Thunder Punch
- **Special (18):** Charge Beam, Discharge, Draco Meteor, Dragon Pulse, Earth Power, Electro Ball, Electroweb, Flash Cannon, Heat Wave, Hidden Power, Hyper Beam, Mirror Coat, Terrain Pulse, Thunder, Thunder Cage, Thunderbolt, Volt Switch, Zap Cannon
- **Status (17):** Charge, Dragon Cheer, Electric Terrain, Endure, Laser Focus, Light Screen, Magic Room, Protect, Quick Guard, Reflect, Refresh, Rest, Sleep Talk, Substitute, Trick Room, Wide Guard, Wonder Room

### Ambyu-Lance

- **Tier:** DM OU
- **Types:** Fighting
- **Abilities:** Antivirus / Regenerator / Immunity (H)
- **Base Stats:** HP 112 / Atk 105 / Def 84 / SpA 45 / SpD 79 / Spe 80 (**BST 505**)
- **Weight:** 40.1 kg
- **Aliases:** `ambyu`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (27):** Body Press, Close Combat, Counter, Drain Punch, Drill Run, Facade, Fake Out, Hammer Arm, Ice Punch, Knock Off, Leech Life, Mach Punch, Play Rough, Pluck, Poison Jab, Power-Up Punch, Pursuit, Rock Slide, Seismic Toss, Stomping Tantrum, Stone Edge, Storm Throw, Throat Chop, Thunder Punch, U-turn, Upper Hand, Zen Headbutt
- **Special (2):** Giga Drain, Thunderbolt
- **Status (13):** Bulk Up, Endure, Healing Wish, Protect, Recover, Refresh, Rest, Safeguard, Sleep Talk, Substitute, Swagger, Thunder Wave, Trick

### Aqua

- **Tier:** DM OU
- **Types:** Dark / Fairy
- **Abilities:** Swordplay
- **Base Stats:** HP 63 / Atk 107 / Def 77 / SpA 89 / SpD 73 / Spe 111 (**BST 520**)
- **Weight:** 34 kg
- **Gender:** F
- **Aliases:** `alsobestflower`, `knifegremlin`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (16):** Aqua Cutter, Bedazzling Blade, Cross Poison, Duck of Doom, False Swipe, Leaf Blade, Night Slash, Petal Blizzard, Play Rough, Psycho Cut, Quick Attack, Rapid Spin, Sacred Sword, Slash, U-turn, X-Scissor
- **Special (4):** Dark Pulse, Dazzling Gleam, Leaf Storm, Petal Dance
- **Status (15):** Ally Switch, Charm, Copycat, Encore, Endure, Grassy Terrain, Play Nice, Protect, Rest, Scary Face, Sleep Talk, Substitute, Swords Dance, Teeter Dance, Trick

### Asgore

- **Tier:** DM OU
- **Types:** Fire / Grass
- **Abilities:** Grassy Surge
- **Base Stats:** HP 110 / Atk 130 / Def 80 / SpA 90 / SpD 75 / Spe 85 (**BST 570**)
- **Weight:** 158.7 kg
- **Gender:** M
- **Aliases:** `gorey`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 44
- **Physical (18):** Bullet Seed, False Swipe, Fire Punch, Flaming Trident, High Horsepower, Hold Back, Horn Leech, Knock Off, Megahorn, Night Slash, Petal Blizzard, Play Rough, Psycho Cut, Raging Fury, Solar Blade, Superpower, Wicked Torque, Zen Headbutt
- **Special (13):** Dazzling Gleam, Energy Ball, Extrasensory, Fire Blast, Fire Pledge, Flamethrower, Grass Pledge, Heat Wave, Leaf Storm, Mystical Fire, Psychic, Psyshock, Solar Beam
- **Status (13):** Endure, Grassy Terrain, Light Screen, Protect, Reflect, Rest, Rototiller, Safeguard, Sleep Talk, Substitute, Sunny Day, Swords Dance, Teatime

### Astigmatism

- **Tier:** DM OU
- **Types:** Normal / Psychic
- **Abilities:** Defiant / Strong Jaw (H)
- **Base Stats:** HP 85 / Atk 120 / Def 60 / SpA 85 / SpD 70 / Spe 100 (**BST 520**)
- **Weight:** 54 kg
- **Pre-evolution:** Loox (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (25):** Beat Up, Bite, Body Slam, Brick Break, Chip Away, Covet, Crunch, Double-Edge, Drain Punch, Fire Fang, Ice Fang, Knock Off, Megahorn, Play Rough, Psychic Fangs, Psycho Cut, Stomping Tantrum, Superpower, Take Down, Temper Flare, Thief, Thrash, Throat Chop, Thunder Fang, Zen Headbutt
- **Special (2):** Psychic, Psyshock
- **Status (15):** Baby-Doll Eyes, Endure, Hone Claws, Hypnosis, Mean Look, Miracle Eye, Protect, Rest, Sleep Talk, Spite, Substitute, Swords Dance, Taunt, Tearful Look, Torment

### Balthizard

- **Tier:** DM OU
- **Types:** Fire / Dragon
- **Abilities:** Flame Body / White Smoke / Neutralizing Gas (H)
- **Base Stats:** HP 117 / Atk 69 / Def 107 / SpA 114 / SpD 63 / Spe 50 (**BST 520**)
- **Weight:** 153.4 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (8):** Body Press, Dragon Claw, Dragon Tail, Heavy Slam, Iron Head, Outrage, Rollout, Stone Edge
- **Special (18):** Clear Smog, Draco Meteor, Dragon Pulse, Energy Ball, Eruption, Fire Pledge, Fire Spin, Flamethrower, Flash Cannon, Heat Wave, Lava Plume, Misty Explosion, Power Gem, Scald, Scorching Sands, Sludge Bomb, Smog, Strange Steam
- **Status (19):** Aromatherapy, Aromatic Mist, Defog, Endure, Haze, Misty Terrain, Morning Sun, Protect, Rest, Roar, Safeguard, Sleep Talk, Smokescreen, Substitute, Sunny Day, Sweet Scent, Toxic, Will-O-Wisp, Yawn

### Berdly

- **Tier:** DM OU
- **Types:** Psychic / Flying
- **Abilities:** Insomnia / Rivalry / Neuroforce (H)
- **Base Stats:** HP 80 / Atk 95 / Def 90 / SpA 125 / SpD 80 / Spe 110 (**BST 580**)
- **Weight:** 43 kg
- **Gender:** M
- **Aliases:** `burghley`, `nerdly`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 51
- **Physical (14):** Acrobatics, Aerial Ace, Brave Bird, Bullet Punch, Close Combat, Dual Wingbeat, Pluck, Psycho Cut, Return, Smart Strike, Spike Cannon, Steel Wing, Thunder Punch, Wing Attack
- **Special (12):** Air Slash, Aura Sphere, Flash Cannon, Future Sight, Heat Wave, Hurricane, Psychic, Psyshock, Smart Zephyr, Thunder, Thunderbolt, Wildbolt Storm
- **Status (25):** Ally Switch, Attract, Charm, Defog, Encore, Endure, Feather Dance, Flatter, Laser Focus, Light Screen, Lock-On, Nasty Plot, Protect, Psychic Terrain, Reflect, Rest, Roost, Sharpen, Sleep Talk, Substitute, Swagger, Tailwind, Taunt, Thunder Wave, Whirlwind

### Bibliox

- **Tier:** DM OU
- **Types:** Grass / Psychic
- **Abilities:** Magic Guard / Magician (H)
- **Base Stats:** HP 50 / Atk 45 / Def 60 / SpA 130 / SpD 110 / Spe 115 (**BST 510**)
- **Weight:** 3.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 52
- **Physical (3):** Psycho Cut, Snap Trap, Wood Hammer
- **Special (25):** Air Slash, Aura Sphere, Dazzling Gleam, Energy Ball, Expanding Force, Fire Blast, Flamethrower, Future Sight, Grass Pledge, Hex, Hurricane, Leaf Storm, Mirror Coat, Psychic, Psyshock, Psywave, Shadow Ball, Snore, Stored Power, Surf, Thunder, Thunderbolt, Tri Attack, Water Pulse, Weather Ball
- **Status (24):** Ally Switch, Calm Mind, Encore, Endure, Grassy Terrain, Guard Swap, Hypnosis, Imprison, Light Screen, Magic Room, Metronome, Pain Split, Protect, Psychic Terrain, Reflect, Rest, Skill Swap, Sleep Talk, Substitute, Teleport, Trick, Trick Room, Wonder Room, Yawn

### Big Mouth

- **Tier:** DM OU
- **Types:** Dragon / Poison
- **Abilities:** Big Chomp
- **Base Stats:** HP 115 / Atk 130 / Def 100 / SpA 43 / SpD 100 / Spe 62 (**BST 550**)
- **Weight:** 400.6 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 33
- **Physical (18):** Bite, Body Slam, Crunch, Dragon Claw, Earthquake, Fire Fang, Gunk Shot, Ice Fang, Iron Head, Leech Life, Outrage, Poison Fang, Poison Jab, Psychic Fangs, Rock Slide, Rock Tomb, Stone Edge, Thunder Fang
- **Special (5):** Belch, Draco Meteor, Dragon Pulse, Sludge Bomb, Sludge Wave
- **Status (10):** Endure, Poison Gas, Protect, Rest, Roar, Sleep Talk, Stealth Rock, Stuff Cheeks, Substitute, Toxic

### Bloxer

- **Tier:** DM OU
- **Types:** Fighting
- **Abilities:** Iron Fist / Contrary (H)
- **Base Stats:** HP 85 / Atk 95 / Def 80 / SpA 60 / SpD 85 / Spe 90 (**BST 495**)
- **Weight:** 35 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (24):** Brick Break, Bullet Punch, Close Combat, Counter, Drain Punch, Dynamic Punch, Fake Out, Fire Punch, Fling, Ice Punch, Iron Head, Knock Off, Mach Punch, Mega Punch, Payback, Power Trip, Power-Up Punch, Rock Slide, Seismic Toss, Stone Edge, Superpower, Thunder Punch, Trailblaze, Upper Hand
- **Special (1):** Focus Blast
- **Status (15):** Agility, Ally Switch, Block, Bulk Up, Endure, Gravity, Protect, Quash, Quick Guard, Rest, Sleep Talk, Substitute, Swagger, Topsy-Turvy, Wide Guard

### Blue

- **Tier:** DM OU
- **Types:** Water / Fairy
- **Abilities:** Loving Dances
- **Base Stats:** HP 70 / Atk 85 / Def 60 / SpA 100 / SpD 100 / Spe 105 (**BST 520**)
- **Weight:** 68.1 kg
- **Gender:** M
- **Aliases:** `mrbutterfly`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (9):** Aqua Jet, Aqua Step, High Jump Kick, Ice Spinner, Liquidation, Petal Blizzard, Play Rough, Rapid Spin, Triple Axel
- **Special (14):** Bug Buzz, Chilling Water, Dazzling Gleam, Draining Kiss, Earth Power, Energy Ball, Focus Blast, Hurricane, Leaf Storm, Moonblast, Petal Dance, Pollen Puff, Revelation Dance, Signal Beam
- **Status (14):** Charm, Endure, Grassy Terrain, Heal Bell, Life Dew, Misty Terrain, Protect, Quiver Dance, Rain Dance, Rest, Sleep Talk, Substitute, Tailwind, Teeter Dance

### Cap'n

- **Tier:** DM OU
- **Types:** Electric
- **Abilities:** Galvanize / Soundproof / Surge Surfer (H)
- **Base Stats:** HP 55 / Atk 95 / Def 85 / SpA 120 / SpD 55 / Spe 85 (**BST 495**)
- **Weight:** 40 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (8):** Brick Break, Fake Out, Iron Head, Knock Off, Return, Spark, Superpower, Wild Charge
- **Special (11):** Aura Sphere, Echoed Voice, Flamethrower, Flash Cannon, Focus Blast, Hyper Voice, Overdrive, Rising Voltage, Thunderbolt, Uproar, Volt Switch
- **Status (18):** Electric Terrain, Encore, Endure, Iron Defense, Light Screen, Magnet Rise, Milk Drink, Protect, Reflect, Rest, Shift Gear, Sing, Sleep Talk, Stealth Rock, Substitute, Taunt, Teeter Dance, Thunder Wave

### Carol

- **Tier:** DM OU
- **Types:** Ice / Dark
- **Abilities:** Cold Gaze
- **Base Stats:** HP 80 / Atk 92 / Def 65 / SpA 118 / SpD 110 / Spe 60 (**BST 525**)
- **Weight:** 68 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (7):** Horn Leech, Ice Punch, Ice Shard, Megahorn, Night Slash, Trailblaze, Triple Axel
- **Special (13):** Aurora Beam, Blizzard, Burning Jealousy, Chilling Water, Dark Pulse, Focus Blast, Freeze-Dry, Freezing Glare, Frost Breath, Glaciate, Ice Beam, Icy Wind, Mirror Coat
- **Status (19):** Aurora Veil, Calm Mind, Endure, Haze, Light Screen, Mean Look, Mist, Perish Song, Protect, Reflect, Rest, Safeguard, Scary Face, Sleep Talk, Snowscape, Spite, Substitute, Taunt, Torment

### Cat Mike

- **Tier:** DM OU
- **Types:** Normal / Fairy
- **Abilities:** Technician / Tinted Lens (H)
- **Base Stats:** HP 66 / Atk 100 / Def 64 / SpA 100 / SpD 72 / Spe 108 (**BST 510**)
- **Weight:** 38.5 kg
- **Gender:** M
- **Aliases:** `pluey`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 48
- **Physical (19):** Bite, Counter, Double Hit, Drain Punch, Fake Out, Fire Punch, Fling, Fury Swipes, Ice Punch, Knock Off, Night Slash, Play Rough, Poison Jab, Shadow Punch, Slash, Sucker Punch, Thief, Thunder Punch, U-turn
- **Special (9):** Dark Pulse, Dazzling Gleam, Echoed Voice, Hyper Voice, Mic Check, Psychic Noise, Sludge Bomb, Snarl, Thunderbolt
- **Status (20):** Ally Switch, Amnesia, Baby-Doll Eyes, Charm, Encore, Endure, Fake Tears, Follow Me, Haze, Helping Hand, Hone Claws, Perish Song, Protect, Rest, Sleep Talk, Spotlight, Substitute, Switcheroo, Tail Whip, Torment

### Chaos King

- **Tier:** DM OU
- **Types:** Dark / Steel
- **Abilities:** Intimidate / Supreme Overlord (H)
- **Base Stats:** HP 105 / Atk 140 / Def 96 / SpA 78 / SpD 96 / Spe 45 (**BST 560**)
- **Weight:** 266.3 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 49
- **Physical (30):** Anchor Shot, Assurance, Beat Up, Brick Break, Counter, Dragon Claw, Earthquake, Facade, False Surrender, Feint, Fling, Foul Play, Frustration, Iron Head, Knock Off, Lash Out, Outrage, Payback, Phantom Force, Psycho Cut, Pursuit, Raging Fury, Rock Slide, Shadow Claw, Spade Blast, Stomping Tantrum, Sucker Punch, Superpower, Thrash, Zen Headbutt
- **Special (5):** Dark Pulse, Focus Blast, Night Shade, Shadow Ball, Snarl
- **Status (14):** Endure, Mean Look, Memento, Parting Shot, Protect, Quash, Rest, Roar, Scary Face, Sleep Talk, Spikes, Substitute, Taunt, Torment

### Charles

- **Tier:** DM OU
- **Types:** Ground / Steel
- **Abilities:** Competitive
- **Base Stats:** HP 93 / Atk 52 / Def 81 / SpA 123 / SpD 81 / Spe 106 (**BST 536**)
- **Weight:** 15 kg
- **Gender:** M
- **Required Item:** Hard Hat
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (22):** Body Slam, Brick Break, Bulldoze, Dig, Drain Punch, Drill Run, Earthquake, Facade, Fling, Fury Swipes, Giga Impact, High Horsepower, Iron Head, Metal Claw, Play Rough, Rock Slide, Sand Tomb, Smack Down, Smart Strike, Stomping Tantrum, Take Down, U-turn
- **Special (11):** Core Enforcer, Dazzling Gleam, Earth Power, Flash Cannon, Focus Blast, Hyper Beam, Mud Shot, Mud-Slap, Scorching Sands, Steel Beam, Tachyon Cutter
- **Status (11):** Bulk Up, Calm Mind, Endure, Helping Hand, Metal Sound, Protect, Rest, Sandstorm, Sleep Talk, Spikes, Substitute

### Charles-Pancake

- **Tier:** DM OU
- **Types:** Ground / Fairy
- **Abilities:** Sap Sipper
- **Base Stats:** HP 101 / Atk 110 / Def 88 / SpA 59 / SpD 78 / Spe 110 (**BST 546**)
- **Weight:** 85 kg
- **Gender:** M
- **Required Item:** Tall Hat
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (22):** Body Slam, Brick Break, Bulldoze, Dig, Drain Punch, Drill Run, Earthquake, Facade, Fling, Fury Swipes, Giga Impact, High Horsepower, Iron Head, Metal Claw, Play Rough, Rock Slide, Sand Tomb, Smack Down, Smart Strike, Stomping Tantrum, Take Down, U-turn
- **Special (11):** Core Enforcer, Dazzling Gleam, Earth Power, Flash Cannon, Focus Blast, Hyper Beam, Mud Shot, Mud-Slap, Scorching Sands, Steel Beam, Tachyon Cutter
- **Status (11):** Bulk Up, Calm Mind, Endure, Helping Hand, Metal Sound, Protect, Rest, Sandstorm, Sleep Talk, Spikes, Substitute

### Chilldrake

- **Tier:** DM OU
- **Types:** Ice / Dragon
- **Abilities:** Competitive / Moody (H)
- **Base Stats:** HP 80 / Atk 77 / Def 63 / SpA 120 / SpD 70 / Spe 90 (**BST 500**)
- **Weight:** 32 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (8):** Drill Peck, Ice Fang, Ice Shard, Ice Spinner, Icicle Spear, Knock Off, Outrage, Scale Shot
- **Special (13):** Air Cutter, Air Slash, Aurora Beam, Chilling Water, Dark Pulse, Draco Meteor, Dragon Pulse, Freeze-Dry, Frost Breath, Ice Beam, Icy Wind, Surf, Weather Ball
- **Status (13):** Aurora Veil, Dragon Cheer, Endure, Haze, Memento, Nasty Plot, Protect, Rest, Sleep Talk, Snowscape, Spite, Substitute, Taunt

### Clover

- **Tier:** DM OU
- **Types:** Dragon
- **Abilities:** Intimidate / Cloud Nine / Super Luck (H)
- **Base Stats:** HP 105 / Atk 122 / Def 80 / SpA 66 / SpD 80 / Spe 77 (**BST 530**)
- **Weight:** 140.3 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (16):** Crunch, Dragon Claw, Dragon Hammer, Dragon Rush, Dragon Tail, Earthquake, Frustration, Leaf Blade, Outrage, Play Rough, Return, Scale Shot, Shadow Claw, Tail Slap, Thrash, Thunder Fang
- **Special (6):** Draco Meteor, Dragon Pulse, Leaf Storm, Pollen Puff, Tri Attack, Uproar
- **Status (17):** Attract, Charm, Dragon Cheer, Dragon Dance, Endure, Focus Energy, Grassy Terrain, Growth, Helping Hand, Life Dew, Protect, Quash, Refresh, Rest, Sleep Talk, Substitute, Taunt

### Cowboy Mike

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Technician / Quick Draw (H)
- **Base Stats:** HP 105 / Atk 110 / Def 70 / SpA 75 / SpD 85 / Spe 65 (**BST 510**)
- **Weight:** 95 kg
- **Gender:** M
- **Aliases:** `jongler`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 41
- **Physical (21):** Arm Thrust, Beat Up, Bullet Seed, Circle Throw, Close Combat, Dizzy Punch, Double Hit, Double Kick, Double Slap, Drain Punch, Dynamic Punch, Facade, Fire Punch, Ice Punch, Knock Off, Mach Punch, Poison Jab, Return, Shadow Punch, Thunder Punch, U-turn
- **Special (7):** Echoed Voice, Flash Cannon, Hyper Voice, Mic Check, Psychic Noise, Shock Wave, Thunderbolt
- **Status (13):** Amnesia, Bulk Up, Eerie Impulse, Encore, Endure, Helping Hand, Perish Song, Protect, Rest, Sleep Talk, Substitute, Switcheroo, Taunt

### Crystal

- **Tier:** DM OU
- **Types:** Ice / Grass
- **Abilities:** Amalgamation
- **Base Stats:** HP 130 / Atk 50 / Def 100 / SpA 95 / SpD 90 / Spe 105 (**BST 570**)
- **Weight:** 106 kg
- **Gender:** F
- **Aliases:** `snowdrakesmom`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (9):** Avalanche, Bullet Seed, Drill Peck, Ice Shard, Icicle Crash, Leaf Blade, Peck, Pluck, Scale Shot
- **Special (17):** Blizzard, Chilling Water, Draco Meteor, Dragon Pulse, Energy Ball, Freeze-Dry, Frost Breath, Giga Drain, Hurricane, Ice Beam, Icy Wind, Leaf Storm, Moonblast, Shadow Ball, Sludge Bomb, Sludge Wave, Solar Beam
- **Status (16):** Aurora Veil, Endure, Feather Dance, Growth, Haze, Leech Seed, Protect, Rest, Roost, Sleep Talk, Snowscape, Strength Sap, Substitute, Synthesis, Toxic, Wish

### Cuptain

- **Tier:** DM OU
- **Types:** Normal
- **Abilities:** Water Absorb / Steadfast (H)
- **Base Stats:** HP 60 / Atk 90 / Def 65 / SpA 70 / SpD 70 / Spe 140 (**BST 495**)
- **Weight:** 0.4 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 28
- **Physical (14):** Acrobatics, Aerial Ace, Beat Up, Bounce, Covet, Double-Edge, Endeavor, Knock Off, Liquidation, Play Rough, Population Bomb, Return, Triple Axel, U-turn
- **Special (5):** Chilling Water, Hydro Pump, Icy Wind, Surf, Whirlpool
- **Status (9):** Attract, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Swagger, Trick

### Dogamy

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Guard Dog / Dog Marriage (Dogamy) (H)
- **Base Stats:** HP 110 / Atk 120 / Def 80 / SpA 60 / SpD 90 / Spe 75 (**BST 535**)
- **Weight:** 75 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 41
- **Physical (17):** Assurance, Bite, Body Slam, Brick Break, Close Combat, Crunch, Fire Fang, Ice Fang, Ice Spinner, Iron Head, Night Slash, Play Rough, Psychic Fangs, Return, Smart Strike, Thunder Fang, Trailblaze
- **Special (6):** Aura Sphere, Flash Cannon, Focus Blast, Icy Wind, Moonblast, Round
- **Status (18):** Ally Switch, Endure, Growl, Helping Hand, Hone Claws, Howl, Light Screen, Odor Sleuth, Play Nice, Protect, Quick Guard, Reflect, Rest, Roar, Sleep Talk, Substitute, Taunt, Wide Guard

### Dogaressa

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Guard Dog / Dog Marriage (Dogaressa) (H)
- **Base Stats:** HP 80 / Atk 105 / Def 85 / SpA 85 / SpD 70 / Spe 110 (**BST 535**)
- **Weight:** 75 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (18):** Assurance, Bite, Body Slam, Close Combat, Crunch, Double-Edge, Fire Fang, Ice Fang, Ice Spinner, Iron Head, Night Slash, Play Rough, Psychic Fangs, Retaliate, Return, Smart Strike, Thunder Fang, Trailblaze
- **Special (9):** Aura Sphere, Blizzard, Dark Pulse, Echoed Voice, Focus Blast, Hyper Voice, Icy Wind, Moonblast, Round
- **Status (15):** Ally Switch, Charm, Endure, Growl, Helping Hand, Hone Claws, Howl, Odor Sleuth, Protect, Quick Guard, Rest, Roar, Sleep Talk, Substitute, Wide Guard

### Doggo

- **Tier:** DM OU
- **Types:** Normal / Dark
- **Abilities:** Guard Dog / Stakeout (H)
- **Base Stats:** HP 65 / Atk 129 / Def 85 / SpA 85 / SpD 70 / Spe 91 (**BST 525**)
- **Weight:** 68 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (22):** Bite, Crunch, Double-Edge, Fire Fang, Gunk Shot, Ice Fang, Jaw Lock, Knock Off, Lick, Payback, Play Rough, Poison Jab, Psychic Fangs, Return, Reversal, Shadow Claw, Sucker Punch, Super Fang, Superpower, Thunder Fang, Trailblaze, Zen Headbutt
- **Special (4):** Clear Smog, Hyper Voice, Smog, Snarl
- **Status (13):** Endure, Growl, Hone Claws, Howl, Odor Sleuth, Parting Shot, Protect, Rest, Roar, Sleep Talk, Spite, Substitute, Taunt

### Elnina

- **Tier:** DM OU
- **Types:** Water
- **Abilities:** Drizzle / Storm Drain (H)
- **Base Stats:** HP 75 / Atk 75 / Def 90 / SpA 120 / SpD 80 / Spe 70 (**BST 510**)
- **Weight:** 63 kg
- **Gender:** F
- **Aliases:** `honeye2`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (5):** Aqua Jet, Earthquake, Flip Turn, Ice Spinner, Liquidation
- **Special (14):** Air Slash, Earth Power, Hurricane, Hydro Pump, Hydro Steam, Ice Beam, Icy Wind, Scald, Surf, Thunderbolt, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (18):** Aqua Ring, Attract, Charm, Defog, Encore, Endure, Fake Tears, Helping Hand, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Swagger, Tailwind, Taunt, Tearful Look, Whirlwind

### Endogeny

- **Tier:** DM OU
- **Types:** Normal / Ghost
- **Abilities:** Amalgamation
- **Base Stats:** HP 71 / Atk 83 / Def 114 / SpA 104 / SpD 115 / Spe 83 (**BST 570**)
- **Weight:** 332.6 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 33
- **Physical (9):** Body Press, Body Slam, Bulldoze, Endeavor, Gunk Shot, Play Rough, Shadow Claw, Trailblaze, U-turn
- **Special (8):** Clear Smog, Giga Drain, Hex, Hyper Voice, Mud Shot, Shadow Ball, Sludge Bomb, Snarl
- **Status (16):** Agility, Confuse Ray, Endure, Growl, Hone Claws, Howl, Odor Sleuth, Play Nice, Protect, Rest, Roar, Sleep Talk, Substitute, Tickle, Toxic, Will-O-Wisp

### Final Froggit

- **Tier:** DM OU
- **Types:** Normal / Water
- **Abilities:** Intimidate / Quick Feet (H)
- **Base Stats:** HP 93 / Atk 119 / Def 85 / SpA 54 / SpD 60 / Spe 109 (**BST 520**)
- **Weight:** 56.3 kg
- **Pre-evolution:** Froggit (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (19):** Aqua Jet, Body Slam, Bounce, Bulldoze, Dig, Double-Edge, Flip Turn, Ice Spinner, Lick, Liquidation, Lunge, Play Rough, Return, Skitter Smack, Superpower, Tackle, Trailblaze, U-turn, Zen Headbutt
- **Special (7):** Chilling Water, Extrasensory, Hyper Voice, Ice Beam, Icy Wind, Surf, Water Gun
- **Status (10):** Endure, Noble Roar, Perish Song, Protect, Rest, Roar, Sleep Talk, Stealth Rock, Substitute, Work Up

### Floradinn

- **Tier:** DM OU
- **Types:** Grass / Poison
- **Abilities:** Flower Veil / Iron Barbs (H)
- **Base Stats:** HP 90 / Atk 105 / Def 110 / SpA 60 / SpD 70 / Spe 75 (**BST 510**)
- **Weight:** 15 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (14):** Barb Barrage, Bullet Seed, Grassy Glide, Gunk Shot, Leaf Blade, Lick, Poison Jab, Sacred Sword, Seed Bomb, Slash, Solar Blade, Spike Cannon, Stomping Tantrum, Trailblaze
- **Special (10):** Earth Power, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Sludge Bomb, Solar Beam, Venoshock, Weather Ball
- **Status (18):** Aromatherapy, Endure, Grassy Terrain, Growth, Leech Seed, Poison Powder, Protect, Rest, Slack Off, Sleep Talk, Spikes, Spiky Shield, Stun Spore, Substitute, Synthesis, Toxic, Toxic Spikes, Yawn

### Flowery

- **Tier:** DM OU
- **Types:** Grass / Fighting
- **Abilities:** Blossom Boost
- **Base Stats:** HP 110 / Atk 133 / Def 80 / SpA 88 / SpD 78 / Spe 111 (**BST 600**)
- **Weight:** 81.6 kg
- **Gender:** M
- **Aliases:** `allaccordingtoplant`, `flowersbloomsinyourheart`, `glue`, `heyguys`, `heyguysithinkifoundaglue`, `heyraly`, `sanfrandisco`, `sustingus`, `yourdadsbestfriend`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 50
- **Physical (25):** Aerial Ace, Brick Break, Bullet Seed, Close Combat, Double-Edge, Drain Punch, Extreme Speed, Facade, Fly, Focus Punch, Giga Impact, Hammer Arm, High Jump Kick, Iron Head, Jarona, Low Kick, Mach Punch, Petal Blizzard, Seed Bomb, Take Down, Throat Chop, Thunder Punch, Trailblaze, Trop Kick, Zen Headbutt
- **Special (6):** Aura Sphere, Dazzling Gleam, Focus Blast, Hurricane, Petal Dance, Springtide Storm
- **Status (19):** Agility, Attract, Bulk Up, Charm, Endure, Focus Energy, Grassy Terrain, Helping Hand, Leech Seed, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Synthesis, Tailwind, Taunt, Whirlwind, Wide Guard

### Flowey

- **Tier:** DM OU
- **Types:** Grass / Dark
- **Abilities:** Pressure
- **Base Stats:** HP 110 / Atk 100 / Def 85 / SpA 100 / SpD 85 / Spe 90 (**BST 570**)
- **Weight:** 6.8 kg
- **Gender:** M
- **Aliases:** `yourbestfriend`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (20):** Assurance, Bite, Brutal Swing, Bullet Seed, Comeuppance, Crunch, Dig, Earthquake, False Surrender, Foul Play, Grassy Glide, Knock Off, Lash Out, Petal Blizzard, Power Whip, Seed Bomb, Sucker Punch, Superpower, Tainted Vines, Wrap
- **Special (9):** Burning Jealousy, Dark Pulse, Earth Power, Energy Ball, Hyper Beam, Leaf Storm, Shadow Ball, Solar Beam, Weather Ball
- **Status (17):** Destiny Bond, Endure, Grassy Terrain, Growth, Grudge, Ingrain, Leech Seed, Protect, Rest, Sleep Talk, Spite, Stun Spore, Substitute, Sunny Day, Synthesis, Taunt, Torment

### Flowey-Mega

- **Tier:** DM OU
- **Types:** Grass / Dark
- **Abilities:** Soul Drain
- **Base Stats:** HP 110 / Atk 139 / Def 136 / SpA 111 / SpD 108 / Spe 66 (**BST 670**)
- **Weight:** 999.9 kg
- **Gender:** M
- **Required Item:** Floweyite
- **Aliases:** `yourbestnightmare`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (20):** Assurance, Bite, Brutal Swing, Bullet Seed, Comeuppance, Crunch, Dig, Earthquake, False Surrender, Foul Play, Grassy Glide, Knock Off, Lash Out, Petal Blizzard, Power Whip, Seed Bomb, Sucker Punch, Superpower, Tainted Vines, Wrap
- **Special (9):** Burning Jealousy, Dark Pulse, Earth Power, Energy Ball, Hyper Beam, Leaf Storm, Shadow Ball, Solar Beam, Weather Ball
- **Status (17):** Destiny Bond, Endure, Grassy Terrain, Growth, Grudge, Ingrain, Leech Seed, Protect, Rest, Sleep Talk, Spite, Stun Spore, Substitute, Sunny Day, Synthesis, Taunt, Torment

### Friend

- **Tier:** DM OU
- **Types:** Electric / Psychic
- **Abilities:** Dark Aura / Hospitality / Shadowing Bite (H)
- **Base Stats:** HP 132 / Atk 132 / Def 66 / SpA 77 / SpD 76 / Spe 66 (**BST 549**)
- **Weight:** 66.6 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 72
- **Physical (24):** Beat Up, Bite, Body Press, Bulldoze, Crunch, Fire Fang, Foul Play, Giga Impact, Ice Fang, Jaw Lock, Knock Off, Night Slash, Play Rough, Poltergeist, Population Bomb, Psychic Fangs, Pursuit, Scratch, Shadow Sneak, Spark, Tail of Hell, Thunder Fang, Wild Charge, Zen Headbutt
- **Special (12):** Charge Beam, Confusion, Dark Pulse, Electroweb, Freezing Glare, Giga Drain, Hyper Beam, Overheat, Psychic, Round, Shadow Ball, Thunderbolt
- **Status (36):** After You, Agility, Amnesia, Block, Calm Mind, Celebrate, Coaching, Curse, Disable, Egg, Embargo, Encore, Endure, Follow Me, Hone Claws, Hypnosis, Imprison, Life Dew, Light Screen, Nasty Plot, Nightmare, Noble Roar, Protect, Psychic Terrain, Quick Guard, Reflect, Rest, Spikes, Substitute, Swagger, Tail Whip, Taunt, Teleport, Thunder Wave, Trick, Trick Room

### Fuku Fire

- **Tier:** DM OU
- **Types:** Fire / Normal
- **Abilities:** Flame Body / Flame Phase (H)
- **Base Stats:** HP 89 / Atk 61 / Def 40 / SpA 117 / SpD 112 / Spe 101 (**BST 520**)
- **Weight:** 0.1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 27
- **Physical (2):** Fire Punch, Flame Charge
- **Special (13):** Burn Up, Dazzling Gleam, Energy Ball, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Heat Wave, Magma Storm, Mystical Fire, Psychic, Scorching Sands, Tri Attack
- **Status (12):** Encore, Endure, Healing Wish, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Will-O-Wisp

### Gerson

- **Tier:** DM OU
- **Types:** Ground
- **Abilities:** Shell Armor / Justified (H)
- **Base Stats:** HP 80 / Atk 95 / Def 105 / SpA 60 / SpD 95 / Spe 45 (**BST 480**)
- **Weight:** 150 kg
- **Gender:** M
- **Aliases:** `imold`, `oldman`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (15):** Bullet Punch, Close Combat, Counter, Crabhammer, Dragon Hammer, Earthquake, Feint, Fling, Gigaton Hammer, Hammer Arm, Ice Hammer, Knock Off, Razor Shell, Shadow Punch, Wood Hammer
- **Special (4):** Earth Power, Flash Cannon, Snore, Vacuum Wave
- **Status (16):** Block, Coaching, Detect, Double Team [BANNED], Endure, Light Screen, Magic Coat, Mirror Move, Protect, Reflect, Rest, Sleep Talk, Stealth Rock, Substitute, Taunt, Teatime

### Gerson-Mega

- **Tier:** DM OU
- **Types:** Ground / Steel
- **Abilities:** Mold Breaker
- **Base Stats:** HP 80 / Atk 100 / Def 115 / SpA 60 / SpD 105 / Spe 120 (**BST 580**)
- **Weight:** 250 kg
- **Gender:** M
- **Required Item:** Gersonite
- **Aliases:** `hammerofjustice`, `lordofthehammer`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (15):** Bullet Punch, Close Combat, Counter, Crabhammer, Dragon Hammer, Earthquake, Feint, Fling, Gigaton Hammer, Hammer Arm, Ice Hammer, Knock Off, Razor Shell, Shadow Punch, Wood Hammer
- **Special (4):** Earth Power, Flash Cannon, Snore, Vacuum Wave
- **Status (15):** Block, Coaching, Detect, Double Team [BANNED], Endure, Light Screen, Magic Coat, Mirror Move, Protect, Reflect, Rest, Sleep Talk, Substitute, Taunt, Teatime

### Glyde

- **Tier:** DM OU
- **Types:** Flying
- **Abilities:** Aerilate
- **Base Stats:** HP 85 / Atk 85 / Def 58 / SpA 68 / SpD 74 / Spe 130 (**BST 500**)
- **Weight:** 65 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (14):** Avalanche, Body Slam, Brave Bird, Dive, Dual Wingbeat, Endeavor, Extreme Speed, Flip Turn, Fly, Giga Impact, Ice Spinner, Liquidation, Play Rough, Sky Attack
- **Special (5):** Air Cutter, Air Slash, Dazzling Gleam, Hurricane, Surf
- **Status (11):** Encore, Endure, Follow Me, Protect, Quick Guard, Rest, Sleep Talk, Substitute, Swagger, Taunt, Torment

### Greater Dog

- **Tier:** DM OU
- **Types:** Normal / Steel
- **Abilities:** Guard Dog / Guts (H)
- **Base Stats:** HP 143 / Atk 122 / Def 110 / SpA 60 / SpD 65 / Spe 40 (**BST 540**)
- **Weight:** 333.7 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (26):** Aqua Cutter, Avalanche, Body Press, Body Slam, Brick Break, Counter, Double-Edge, Drain Punch, Facade, Fire Punch, Heavy Slam, Ice Punch, Icicle Spear, Leaf Blade, Lick, Night Slash, Play Rough, Pursuit, Retaliate, Return, Rock Slide, Sacred Sword, Smart Strike, Stone Edge, Superpower, Thunder Punch
- **Special (3):** Flash Cannon, Icy Wind, Mirror Coat
- **Status (11):** Endure, Howl, Iron Defense, Magic Coat, Odor Sleuth, Protect, Rest, Sleep Talk, Substitute, Swords Dance, Tail Whip

### Green

- **Tier:** DM OU
- **Types:** Grass / Steel
- **Abilities:** Fast Food
- **Base Stats:** HP 93 / Atk 70 / Def 106 / SpA 70 / SpD 106 / Spe 75 (**BST 520**)
- **Weight:** 80 kg
- **Gender:** N
- **Aliases:** `youowethem2dollars`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (5):** Knock Off, Order Up, Petal Blizzard, Pyro Ball, U-turn
- **Special (8):** Aura Sphere, Earth Power, Energy Ball, Flash Cannon, Focus Blast, Giga Drain, Leaf Storm, Petal Dance
- **Status (27):** After You, Ally Switch, Calm Mind, Charm, Coaching, Encore, Endure, Floral Healing, Grassy Terrain, Grudge, Helping Hand, Leech Seed, Life Dew, Light Screen, Protect, Quash, Quick Guard, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Synthesis, Thunder Wave, Wide Guard

### Grillby

- **Tier:** DM OU
- **Types:** Fire / Water
- **Abilities:** Flame Body / Symbiosis / Triage (H)
- **Base Stats:** HP 98 / Atk 68 / Def 74 / SpA 88 / SpD 101 / Spe 71 (**BST 500**)
- **Weight:** 0.1 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 36
- **Physical (8):** Drain Punch, Facade, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Gunk Shot, Liquidation
- **Special (13):** Draining Flare, Ember, Fire Blast, Fire Pledge, Fire Spin, Flame Burst, Flamethrower, Heat Wave, Hydro Pump, Inferno, Overheat, Scald, Weather Ball
- **Status (15):** Aqua Ring, Bestow, Calm Mind, Endure, Heal Pulse, Helping Hand, Life Dew, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Sunny Day, Teatime, Will-O-Wisp

### Guei

- **Tier:** DM OU
- **Types:** Ghost / Fire
- **Abilities:** Flash Fire / Cursed Body / Wandering Spirit (H)
- **Base Stats:** HP 75 / Atk 85 / Def 62 / SpA 132 / SpD 91 / Spe 90 (**BST 535**)
- **Weight:** 15.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (5):** Night Slash, Poison Jab, Shadow Claw, U-turn, Zen Headbutt
- **Special (17):** Burn Up, Clear Smog, Dark Pulse, Dazzling Gleam, Fire Blast, Fire Pledge, Flamethrower, Hex, Incinerate, Infernal Parade, Inferno, Night Shade, Overheat, Psychic, Shadow Ball, Sludge Bomb, Smog
- **Status (17):** Amnesia, Curse, Endure, Haze, Light Screen, Magic Room, Morning Sun, Perish Song, Protect, Reflect, Rest, Sleep Talk, Substitute, Toxic, Trick Room, Will-O-Wisp, Wonder Room

### Gyftrot

- **Tier:** DM OU
- **Types:** Grass / Ice
- **Abilities:** Ice Body / Unburden (H)
- **Base Stats:** HP 75 / Atk 110 / Def 80 / SpA 80 / SpD 65 / Spe 90 (**BST 500**)
- **Weight:** 102.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (26):** Bite, Body Press, Bullet Seed, Crunch, Double-Edge, Head Smash, High Horsepower, High Jump Kick, Horn Leech, Ice Fang, Ice Spinner, Icicle Crash, Icicle Spear, Jump Kick, Mega Kick, Megahorn, Pin Missile, Play Rough, Power Whip, Present, Psychic Fangs, Seed Bomb, Stomp, Super Fang, Thunder Fang, Trailblaze
- **Special (4):** Giga Drain, Ice Beam, Icy Wind, Solar Beam
- **Status (12):** Endure, Grassy Terrain, Growth, Nature Power, Protect, Rage Powder, Rest, Sleep Talk, Snowscape, Substitute, Swords Dance, Yawn

### Hacker

- **Tier:** DM OU
- **Types:** Dark / Electric
- **Abilities:** Infiltrator
- **Base Stats:** HP 70 / Atk 65 / Def 72 / SpA 100 / SpD 72 / Spe 121 (**BST 500**)
- **Weight:** 35 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 43
- **Physical (16):** Brick Break, Brutal Swing, Comeuppance, Facade, Fake Out, Feint, Fire Punch, Fling, Knock Off, Lash Out, Night Slash, Psycho Cut, Shadow Sneak, Sucker Punch, Thunder Punch, Wild Charge
- **Special (4):** Dark Pulse, Shadow Ball, Thunderbolt, Volt Switch
- **Status (23):** Ally Switch, Electric Terrain, Endure, Follow Me, Light Screen, Magic Room, Nasty Plot, Protect, Quick Guard, Reflect, Rest, Safeguard, Sleep Talk, Spikes, Spite, Substitute, Switcheroo, Taunt, Thunder Wave, Torment, Trick Room, Wide Guard, Wonder Room

### Harpy

- **Tier:** DM OU
- **Types:** Dragon / Flying
- **Abilities:** Wind Rider / Air Lock (H)
- **Base Stats:** HP 78 / Atk 53 / Def 64 / SpA 105 / SpD 120 / Spe 110 (**BST 530**)
- **Weight:** 40.1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (6):** Acrobatics, Dragon Claw, Dual Wingbeat, Fly, Sky Attack, Sky Drop
- **Special (11):** Air Slash, Draco Meteor, Dragon Pulse, Flash Cannon, Heat Wave, Hurricane, Hyper Voice, Surf, Thunder, Thunderbolt, Volt Switch
- **Status (13):** Agility, Defog, Endure, Feather Dance, Haze, Protect, Rest, Roost, Screech, Sleep Talk, Substitute, Tailwind, Whirlwind

### Head Hathy

- **Tier:** DM OU
- **Types:** Fairy
- **Abilities:** Healer / Friend Guard / Regenerator (H)
- **Base Stats:** HP 175 / Atk 45 / Def 35 / SpA 80 / SpD 115 / Spe 65 (**BST 515**)
- **Weight:** 50 kg
- **Gender:** F
- **Pre-evolution:** Hathy (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (3):** Heart Stamp, Play Rough, Zen Headbutt
- **Special (13):** Alluring Voice, Dark Pulse, Dazzling Gleam, Draining Kiss, Giga Drain, Ice Beam, Misty Explosion, Moonblast, Psychic, Psyshock, Psywave, Stored Power, Thunderbolt
- **Status (29):** Ally Switch, Attract, Calm Mind, Charm, Confide, Endure, Heal Bell, Heal Pulse, Helping Hand, Hypnosis, Light Screen, Lovely Kiss, Magic Coat, Magic Room, Misty Terrain, Protect, Quick Guard, Recover, Reflect, Refresh, Rest, Safeguard, Sleep Talk, Substitute, Thunder Wave, Trick Room, Wide Guard, Wish, Wonder Room

### Ice Cap

- **Tier:** DM OU
- **Types:** Ice
- **Abilities:** Ice Body / Refrigerate (H)
- **Base Stats:** HP 70 / Atk 125 / Def 65 / SpA 80 / SpD 65 / Spe 95 (**BST 500**)
- **Weight:** 16 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 28
- **Physical (14):** Aqua Cutter, Avalanche, Double-Edge, Drill Peck, Ice Punch, Ice Spinner, Icicle Crash, Icicle Spear, Liquidation, Night Slash, Play Rough, Poison Jab, Return, Sucker Punch
- **Special (5):** Blizzard, Chilling Water, Hydro Pump, Ice Beam, Icy Wind
- **Status (9):** Aurora Veil, Endure, Follow Me, Protect, Rest, Sleep Talk, Snowscape, Spikes, Substitute

### Ice Wolf

- **Tier:** DM OU
- **Types:** Ice / Fighting
- **Abilities:** Thick Fat / Sheer Force (H)
- **Base Stats:** HP 100 / Atk 140 / Def 75 / SpA 75 / SpD 45 / Spe 65 (**BST 500**)
- **Weight:** 171.6 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 43
- **Physical (28):** Bite, Body Slam, Brick Break, Close Combat, Crunch, Double-Edge, Drain Punch, Dynamic Punch, Earthquake, Focus Punch, Hammer Arm, Head Smash, Headbutt, Headlong Rush, Ice Fang, Ice Punch, Ice Spinner, Icicle Crash, Icicle Spear, Night Slash, Play Rough, Psychic Fangs, Return, Rock Slide, Rock Smash, Seismic Toss, Superpower, Zen Headbutt
- **Special (4):** Aura Sphere, Dark Pulse, Focus Blast, Ice Beam
- **Status (11):** Bulk Up, Endure, Howl, Odor Sleuth, Protect, Rest, Sleep Talk, Stealth Rock, Substitute, Tail Whip, Taunt

### Jackenstein

- **Tier:** DM OU
- **Types:** Grass / Ghost
- **Abilities:** YOUR TAKING TOO LONG
- **Base Stats:** HP 125 / Atk 104 / Def 90 / SpA 81 / SpD 80 / Spe 75 (**BST 555**)
- **Weight:** 204.1 kg
- **Gender:** M
- **Aliases:** `jack`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 50
- **Physical (22):** Astonish, Brick Break, Bullet Seed, Earthquake, Fire Punch, Foul Play, Gunk Shot, Hammer Arm, Knock Off, Phantom Force, Poison Jab, Poltergeist, Power Whip, Pursuit, Rock Climb, Rock Slide, Seed Bomb, Shadow Punch, Shadow Sneak, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (10):** Dark Pulse, Flamethrower, Giga Drain, Grass Knot, Hex, Night Shade, Psychic, Shadow Ball, Sludge Bomb, Snarl
- **Status (18):** Bulk Up, Curse, Destiny Bond, Endure, Glare, Grassy Terrain, Leech Seed, Magic Coat, Moonlight, Nature Power, Perish Song, Protect, Rest, Scary Face, Sleep Talk, Spite, Substitute, Trick-or-Treat

### Jerry

- **Tier:** DM OU
- **Types:** Normal
- **Abilities:** Unaware
- **Base Stats:** HP 115 / Atk 75 / Def 140 / SpA 62 / SpD 65 / Spe 43 (**BST 500**)
- **Weight:** 50 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (10):** Body Slam, Double-Edge, Endeavor, Gunk Shot, Knock Off, Lick, Poison Jab, Seismic Toss, Stomping Tantrum, Thief
- **Special (4):** Belch, Sludge Bomb, Snore, Uproar
- **Status (23):** Confuse Ray, Copycat, Curse, Encore, Endure, Helping Hand, Perish Song, Protect, Quick Guard, Rest, Safeguard, Slack Off, Sleep Talk, Spite, Stealth Rock, Substitute, Swagger, Taunt, Thunder Wave, Tickle, Toxic, Wide Guard, Yawn

### Jevil

- **Tier:** DM OU
- **Types:** Ghost / Fairy
- **Abilities:** Sniper / Cursed Body / Moody (H)
- **Base Stats:** HP 85 / Atk 110 / Def 70 / SpA 135 / SpD 70 / Spe 100 (**BST 570**)
- **Weight:** 61.2 kg
- **Gender:** M
- **Aliases:** `chaoschaos`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 87
- **Physical (26):** Acrobatics, Bitter Blade, Brutal Swing, Diamond Storm, Drain Punch, Fire Punch, Foul Play, Gunk Shot, Heart Stamp, Ice Punch, Knock Off, Leaf Blade, Liquidation, Night Slash, Play Rough, Poison Jab, Psycho Cut, Rapid Spin, Shadow Claw, Smart Strike, Spade Blast, Spirit Break, Stone Edge, Thunder Punch, U-turn, Zen Headbutt
- **Special (24):** Air Slash, Blizzard, Dark Pulse, Dazzling Gleam, Energy Ball, Focus Blast, Future Sight, Hex, Hurricane, Hydro Pump, Ice Beam, Mystical Fire, Night Shade, Power Gem, Psychic, Psyshock, Shadow Ball, Sludge Bomb, Stored Power, Terrain Pulse, Thunderbolt, Tri Attack, Trump Card, Weather Ball
- **Status (37):** Agility, Chaos Bomb, Confuse Ray, Destiny Bond, Disable, Electric Terrain, Encore, Endure, Focus Energy, Follow Me, Grassy Terrain, Gravity, Imprison, Magic Room, Memento, Metronome, Misty Terrain, Nasty Plot, Protect, Psychic Terrain, Rain Dance, Rest, Sandstorm, Sleep Talk, Snowscape, Spikes, Spite, Stealth Rock, Substitute, Sunny Day, Swords Dance, Taunt, Thunder Wave, Torment, Trick Room, Will-O-Wisp, Wonder Room

### Jigsaw Joe

- **Tier:** DM OU
- **Types:** Normal
- **Abilities:** Quick Feet / Technician / Normalize (H)
- **Base Stats:** HP 80 / Atk 105 / Def 70 / SpA 90 / SpD 65 / Spe 100 (**BST 510**)
- **Weight:** 40 kg
- **Gender:** M
- **Pre-evolution:** Jigsawry (moves merged below)
- **Aliases:** `joe`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (19):** Acrobatics, Aerial Ace, Astonish, Body Slam, Covet, Double Hit, Double Kick, Endeavor, Facade, Fake Out, Fling, Giga Impact, Headbutt, Karate Chop, Play Rough, Quick Attack, Sucker Punch, Trailblaze, U-turn
- **Special (4):** Echoed Voice, Hyper Voice, Swift, Vacuum Wave
- **Status (12):** Agility, Ally Switch, Baby-Doll Eyes, Encore, Endure, Fake Tears, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Work Up

### K_K

- **Tier:** DM OU
- **Types:** Electric
- **Abilities:** Galvanize / Soundproof / Surge Surfer (H)
- **Base Stats:** HP 120 / Atk 55 / Def 85 / SpA 85 / SpD 95 / Spe 55 (**BST 495**)
- **Weight:** 60.3 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (8):** Brick Break, Fake Out, Iron Head, Knock Off, Return, Spark, Superpower, Wild Charge
- **Special (11):** Aura Sphere, Echoed Voice, Flamethrower, Flash Cannon, Focus Blast, Hyper Voice, Overdrive, Rising Voltage, Thunderbolt, Uproar, Volt Switch
- **Status (18):** Electric Terrain, Encore, Endure, Iron Defense, Light Screen, Magnet Rise, Milk Drink, Protect, Reflect, Rest, Shift Gear, Sing, Sleep Talk, Stealth Rock, Substitute, Taunt, Teeter Dance, Thunder Wave

### K. Round

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Inner Focus / Oblivious / Hustle (H)
- **Base Stats:** HP 140 / Atk 135 / Def 80 / SpA 70 / SpD 65 / Spe 50 (**BST 540**)
- **Weight:** 250.9 kg
- **Gender:** N
- **Pre-evolution:** C. Round (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (20):** Astonish, Axe Kick, Blaze Kick, Body Press, Body Slam, Bounce, Counter, Double Kick, Earthquake, Endeavor, Flail, Headbutt, High Jump Kick, Mega Kick, Rock Blast, Rollout, Stomp, Stone Edge, Triple Axel, U-turn
- **Special (5):** Aura Sphere, Focus Blast, Mirror Coat, Round, Swift
- **Status (9):** Bulk Up, Charm, Endure, Milk Drink, Minimize [BANNED], Protect, Rest, Sleep Talk, Substitute

### Kawkaw

- **Tier:** DM OU
- **Types:** Ground / Flying
- **Abilities:** Gooey / Natural Cure / Gale Wings (H)
- **Base Stats:** HP 91 / Atk 71 / Def 88 / SpA 118 / SpD 82 / Spe 60 (**BST 510**)
- **Weight:** 21.5 kg
- **Aliases:** `nyon`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 37
- **Physical (10):** Brave Bird, Dig, Earthquake, Lick, Play Rough, Pluck, Rock Slide, Smack Down, Trailblaze, U-turn
- **Special (12):** Air Slash, Dazzling Gleam, Earth Power, Energy Ball, Heat Wave, Hurricane, Hyper Voice, Leaf Storm, Power Gem, Silver Wind, Sludge Bomb, Swift
- **Status (15):** Baby-Doll Eyes, Charm, Defog, Endure, Fake Tears, Feather Dance, Play Nice, Protect, Rest, Roost, Sand Attack, Sleep Talk, Stealth Rock, Substitute, Tearful Look

### King of Diamonds

- **Tier:** DM OU
- **Types:** Rock
- **Abilities:** Magic Bounce / Sturdy / Supreme Overlord (H)
- **Base Stats:** HP 105 / Atk 80 / Def 80 / SpA 129 / SpD 121 / Spe 45 (**BST 560**)
- **Weight:** 239.1 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 57
- **Physical (25):** Bite, Body Press, Body Slam, Brutal Swing, Bulldoze, Crunch, Diamond Storm, Double-Edge, Dragon Tail, Earthquake, Giga Impact, Hard Press, Headbutt, Heavy Slam, Outrage, Rock Throw, Rock Tomb, Seismic Toss, Smack Down, Stomping Tantrum, Stone Edge, Superpower, Tackle, Wrap, Zen Headbutt
- **Special (17):** Dark Pulse, Dazzling Gleam, Extrasensory, Flash Cannon, Grass Knot, Hyper Beam, Incinerate, Meteor Beam, Power Gem, Psychic, Psyshock, Round, Shadow Ball, Sludge Bomb, Sludge Wave, Surf, Thunderbolt
- **Status (15):** Block, Curse, Endure, Fake Tears, Imprison, Metronome, Protect, Rest, Rock Polish, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Sunny Day, Whirlwind

### Knight Knight

- **Tier:** DM OU
- **Types:** Psychic / Steel
- **Abilities:** Comatose
- **Base Stats:** HP 145 / Atk 105 / Def 85 / SpA 75 / SpD 85 / Spe 45 (**BST 540**)
- **Weight:** 788.3 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (13):** Body Press, Body Slam, Earthquake, Good Morningstar, Hammer Arm, Iron Head, Low Kick, Meteor Mash, Night Slash, Psycho Cut, Spirit Break, Superpower, Zen Headbutt
- **Special (11):** Dark Pulse, Dazzling Gleam, Future Sight, Meteor Beam, Mirror Coat, Moonblast, Psychic, Psyshock, Snore, Stored Power, Swift
- **Status (14):** Bulk Up, Endure, Helping Hand, Iron Defense, Light Screen, Moonlight, Protect, Reflect, Rest, Safeguard, Sing, Sleep Talk, Substitute, Wide Guard

### Kris

- **Tier:** DM OU
- **Types:** Dark / Fighting
- **Abilities:** Sharpness / Soul-Heart (H)
- **Base Stats:** HP 90 / Atk 115 / Def 85 / SpA 105 / SpD 80 / Spe 105 (**BST 580**)
- **Weight:** 80 kg
- **Gender:** N
- **Aliases:** `thecage`, `theythem`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 50
- **Physical (21):** Aqua Cutter, Brick Break, Close Combat, Cross Poison, Double-Edge, Fire Punch, Frustration, Ice Punch, Leaf Blade, Night Slash, Psycho Cut, Retaliate, Return, Reversal, Sacred Sword, Shadow Punch, Smart Strike, Spirit Break, Thunder Punch, X-Scissor, Zen Headbutt
- **Special (7):** Aura Sphere, Dark Pulse, Dazzling Gleam, Flash Cannon, Luster Purge, Secret Sword, Shadow Ball
- **Status (22):** Agility, Battle Act, Calm Mind, Charm, Encore, Endure, Flash, Follow Me, Heart Swap, Instruct, King's Shield, Light Screen, Metronome, Protect, Reflect, Rest, Scary Face, Sleep Talk, Substitute, Swords Dance, Taunt, Trick

### Lancer

- **Tier:** DM OU
- **Types:** Dark
- **Abilities:** Prankster / Adaptability / Limber (H)
- **Base Stats:** HP 78 / Atk 101 / Def 68 / SpA 74 / SpD 92 / Spe 112 (**BST 525**)
- **Weight:** 13.6 kg
- **Gender:** M
- **Aliases:** `mrgenerosity`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 43
- **Physical (20):** Assurance, Beat Up, Blazing Torque, Bounce, Dig, Double-Edge, Fake Out, Fire Punch, Flame Charge, Fling, Foul Play, Play Rough, Pursuit, Rapid Spin, Return, Rollout, Shadow Punch, Spade Blast, U-turn, Zen Headbutt
- **Special (3):** Dark Pulse, Night Shade, Shadow Ball
- **Status (20):** Agility, Ally Switch, Baby-Doll Eyes, Charm, Encore, Endure, Fake Tears, Follow Me, Helping Hand, Memento, Power Split, Protect, Quash, Quick Guard, Rest, Sleep Talk, Spikes, Substitute, Taunt, Wide Guard

### Lanino

- **Tier:** DM OU
- **Types:** Fire
- **Abilities:** Drought / Flash Fire (H)
- **Base Stats:** HP 75 / Atk 75 / Def 80 / SpA 120 / SpD 90 / Spe 70 (**BST 510**)
- **Weight:** 63 kg
- **Gender:** M
- **Aliases:** `honeye1`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (5):** Blaze Kick, Earthquake, Flame Charge, Flame Wheel, Flare Blitz
- **Special (13):** Earth Power, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Heat Wave, Incinerate, Inferno, Moonblast, Sandsear Storm, Solar Beam, Thunderbolt, Weather Ball
- **Status (16):** Attract, Charm, Defog, Encore, Endure, Fake Tears, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Tearful Look, Will-O-Wisp

### Leafling

- **Tier:** DM OU
- **Types:** Grass / Flying
- **Abilities:** Wind Rider / Unburden (H)
- **Base Stats:** HP 68 / Atk 100 / Def 60 / SpA 99 / SpD 63 / Spe 135 (**BST 525**)
- **Weight:** 0.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (7):** Acrobatics, Aerial Ace, Bullet Seed, Leaf Blade, Rapid Spin, Trailblaze, U-turn
- **Special (11):** Air Slash, Earth Power, Energy Ball, Grass Knot, Grass Pledge, Heat Wave, Hurricane, Leaf Storm, Petal Dance, Solar Beam, Weather Ball
- **Status (17):** Aromatherapy, Defog, Endure, Growth, Leech Seed, Memento, Protect, Quick Guard, Rest, Sleep Talk, Substitute, Sunny Day, Synthesis, Tailwind, Teeter Dance, Whirlwind, Wide Guard

### Lemon Bread

- **Tier:** DM OU
- **Types:** Water / Dark
- **Abilities:** Amalgamation
- **Base Stats:** HP 60 / Atk 150 / Def 105 / SpA 115 / SpD 70 / Spe 70 (**BST 570**)
- **Weight:** 200 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (13):** Bite, Brick Break, Crunch, Dive, Fire Fang, Gunk Shot, Lash Out, Liquidation, Poison Fang, Psychic Fangs, Superpower, Thunder Fang, Zen Headbutt
- **Special (9):** Chilling Water, Dark Pulse, Echoed Voice, Hydro Pump, Hyper Voice, Psychic Noise, Shadow Ball, Sludge Bomb, Surf
- **Status (12):** Confuse Ray, Endure, Mean Look, Pain Split, Protect, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Substitute

### Lesser Dog

- **Tier:** DM OU
- **Types:** Normal / Fairy
- **Abilities:** Guard Dog / Long Reach (H)
- **Base Stats:** HP 70 / Atk 120 / Def 65 / SpA 85 / SpD 65 / Spe 120 (**BST 525**)
- **Weight:** 56 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (19):** Avalanche, Bite, Body Slam, Counter, Crunch, Endeavor, Fire Fang, Ice Fang, Ice Shard, Ice Spinner, Lick, Play Rough, Return, Stomping Tantrum, Super Fang, Tail Slap, Thunder Fang, Trailblaze, Triple Axel
- **Special (6):** Dazzling Gleam, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Snarl
- **Status (14):** Baby-Doll Eyes, Charm, Endure, Growl, Hone Claws, Howl, Odor Sleuth, Play Nice, Protect, Rest, Roar, Sleep Talk, Substitute, Tail Whip

### Mad Dummy

- **Tier:** DM OU
- **Types:** Ghost / Fighting
- **Abilities:** Anger Point / Fury (H)
- **Base Stats:** HP 55 / Atk 120 / Def 135 / SpA 73 / SpD 60 / Spe 97 (**BST 540**)
- **Weight:** 15 kg
- **Gender:** N
- **Aliases:** `dummy`
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 47
- **Physical (27):** Aqua Cutter, Assurance, Bide, Close Combat, Comeuppance, Counter, Double-Edge, Facade, Fling, Foul Play, Frustration, Night Slash, Outrage, Play Rough, Poltergeist, Rage, Raging Fury, Retaliate, Revenge, Sacred Sword, Shadow Sneak, Smart Strike, Spirit Break, Stomping Tantrum, Temper Flare, Thrash, Wild Charge
- **Special (4):** Final Gambit, Focus Blast, Hex, Shadow Ball
- **Status (16):** Agility, Cotton Guard, Endure, Grudge, Mean Look, Protect, Rage Powder, Rest, Scary Face, Sleep Talk, Spite, Substitute, Swagger, Switcheroo, Swords Dance, Taunt

### Madjick

- **Tier:** DM OU
- **Types:** Psychic / Dark
- **Abilities:** Magic Bounce
- **Base Stats:** HP 60 / Atk 76 / Def 57 / SpA 133 / SpD 105 / Spe 109 (**BST 540**)
- **Weight:** 45.2 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (4):** Knock Off, Poltergeist, Shadow Punch, Zen Headbutt
- **Special (14):** Dark Pulse, Energy Ball, Expanding Force, Expel Spell, Focus Blast, Future Sight, Hex, Mystical Fire, Psychic, Psychic Noise, Psyshock, Shadow Ball, Stored Power, Vacuum Wave
- **Status (23):** Ally Switch, Confuse Ray, Endure, Guard Swap, Light Screen, Magic Room, Metronome, Nasty Plot, Power Split, Power Trick, Protect, Psychic Terrain, Reflect, Rest, Skill Swap, Sleep Talk, Substitute, Taunt, Teleport, Thunder Wave, Trick, Trick Room, Wonder Room

### Mantidance

- **Tier:** DM OU
- **Types:** Bug / Fairy
- **Abilities:** Floral Symbiont / Dancer / Tinted Lens (H)
- **Base Stats:** HP 71 / Atk 105 / Def 65 / SpA 105 / SpD 75 / Spe 104 (**BST 525**)
- **Weight:** 30 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (11):** Aqua Cutter, Leaf Blade, Play Rough, Psycho Cut, Rapid Spin, Sacred Sword, Slash, Spiral Dance, Spirit Break, U-turn, X-Scissor
- **Special (6):** Bug Buzz, Dazzling Gleam, Extrasensory, Leaf Storm, Moonblast, Petal Dance
- **Status (17):** Dragon Dance, Endure, Leech Seed, Light Screen, Protect, Reflect, Rest, Sleep Talk, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Trick, Whirlwind, Wide Guard

### Mauswheel

- **Tier:** DM OU
- **Types:** Ground / Electric
- **Abilities:** Speed Boost / Electric Surge / Trace (H)
- **Base Stats:** HP 70 / Atk 100 / Def 80 / SpA 65 / SpD 80 / Spe 115 (**BST 510**)
- **Weight:** 6.6 kg
- **Pre-evolution:** Maus-Delta (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (18):** Acrobatics, Bite, Bug Bite, Bulldoze, Circle Throw, Crunch, Dig, Earthquake, Ice Spinner, Population Bomb, Rapid Spin, Spark, Spin Out, Steamroller, Steel Roller, U-turn, Wild Charge, Zing Zap
- **Special (9):** Air Slash, Earth Power, Energy Ball, Flash Cannon, Parabolic Charge, Signal Beam, Steel Beam, Thunderbolt, Volt Switch
- **Status (12):** Endure, Flash, Follow Me, Light Screen, Protect, Reflect, Rest, Sleep Talk, Substitute, Tail Whip, Thunder Wave, Work Up

### Memoryhead

- **Tier:** DM OU
- **Types:** Dark / Poison
- **Abilities:** Amalgamation
- **Base Stats:** HP 65 / Atk 90 / Def 72 / SpA 133 / SpD 112 / Spe 98 (**BST 570**)
- **Weight:** 66.1 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (2):** Phantom Force, Sucker Punch
- **Special (16):** Dark Pulse, Dream Eater, Extrasensory, Giga Drain, Hex, Hydro Pump, Psybeam, Rising Voltage, Shadow Ball, Sludge Bomb, Sludge Wave, Surf, Thunder, Thunderbolt, Venoshock, Volt Switch
- **Status (20):** Confuse Ray, Double Team [BANNED], Eerie Impulse, Endure, Haze, Hypnosis, Nasty Plot, Nightmare, Protect, Rest, Safeguard, Scary Face, Screech, Sleep Talk, Substitute, Switcheroo, Taunt, Thunder Wave, Toxic, Trick Room

### Mettaton

- **Tier:** DM OU
- **Types:** Electric / Steel
- **Abilities:** Full Metal Body
- **Base Stats:** HP 75 / Atk 65 / Def 110 / SpA 60 / SpD 110 / Spe 70 (**BST 490**)
- **Weight:** 130 kg
- **Gender:** M
- **Aliases:** `mtt`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (10):** Blaze Kick, Fire Punch, High Jump Kick, Ice Spinner, Iron Head, Jump Kick, Supercell Slam, Thunder Punch, Triple Kick, Zen Headbutt
- **Special (15):** Dark Pulse, Dazzling Gleam, Fiery Dance, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Overheat, Parabolic Charge, Psybeam, Psychic, Shadow Ball, Thunder, Thunderbolt
- **Status (17):** Autotomize, Charm, Confuse Ray, Encore, Endure, Flash, Focus Energy, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Spotlight, Substitute, Thunder Wave, Victory Dance

### Mettaton-Mega-X

- **Tier:** DM OU
- **Types:** Electric / Steel
- **Abilities:** Dancer
- **Base Stats:** HP 75 / Atk 140 / Def 90 / SpA 100 / SpD 90 / Spe 95 (**BST 590**)
- **Weight:** 190 kg
- **Gender:** M
- **Required Item:** Mettatonite X
- **Aliases:** `mettatonex`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (10):** Blaze Kick, Fire Punch, High Jump Kick, Ice Spinner, Iron Head, Jump Kick, Supercell Slam, Thunder Punch, Triple Kick, Zen Headbutt
- **Special (15):** Dark Pulse, Dazzling Gleam, Fiery Dance, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Overheat, Parabolic Charge, Psybeam, Psychic, Shadow Ball, Thunder, Thunderbolt
- **Status (17):** Autotomize, Charm, Confuse Ray, Encore, Endure, Flash, Focus Energy, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Spotlight, Substitute, Thunder Wave, Victory Dance

### Mettaton-Mega-Y

- **Tier:** DM OU
- **Types:** Electric / Fire
- **Abilities:** Aftermath
- **Base Stats:** HP 75 / Atk 115 / Def 60 / SpA 140 / SpD 80 / Spe 120 (**BST 590**)
- **Weight:** 190 kg
- **Gender:** M
- **Required Item:** Mettatonite Y
- **Aliases:** `mettatonneo`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (10):** Blaze Kick, Fire Punch, High Jump Kick, Ice Spinner, Iron Head, Jump Kick, Supercell Slam, Thunder Punch, Triple Kick, Zen Headbutt
- **Special (15):** Dark Pulse, Dazzling Gleam, Fiery Dance, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Overheat, Parabolic Charge, Psybeam, Psychic, Shadow Ball, Thunder, Thunderbolt
- **Status (17):** Autotomize, Charm, Confuse Ray, Encore, Endure, Flash, Focus Energy, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Spotlight, Substitute, Thunder Wave, Victory Dance

### Migospel

- **Tier:** DM OU
- **Types:** Bug / Fairy
- **Abilities:** Swarm / Prankster (H)
- **Base Stats:** HP 90 / Atk 100 / Def 60 / SpA 85 / SpD 70 / Spe 95 (**BST 500**)
- **Weight:** 35 kg
- **Pre-evolution:** Migosp (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (12):** Acrobatics, Attack Order, Bite, Bug Bite, Crunch, Leech Life, Lunge, Play Rough, Skitter Smack, Thunder Fang, U-turn, Zen Headbutt
- **Special (8):** Bug Buzz, Dazzling Gleam, Disarming Voice, Mirror Coat, Moonblast, Psyshock, Signal Beam, Silver Wind
- **Status (18):** Agility, Ally Switch, Baby-Doll Eyes, Crafty Shield, Disable, Encore, Endure, Follow Me, Helping Hand, Protect, Psych Up, Rest, Sleep Talk, Substitute, Swords Dance, Taunt, Tickle, Torment

### Miss Mizzle

- **Tier:** DM OU
- **Types:** Water / Fairy
- **Abilities:** Hydration / Liquid Voice / Misty Surge (H)
- **Base Stats:** HP 90 / Atk 70 / Def 75 / SpA 130 / SpD 110 / Spe 55 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Pre-evolution:** Mizzle (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (3):** Flip Turn, Liquidation, Play Rough
- **Special (18):** Alluring Voice, Disarming Voice, Draining Kiss, Echoed Voice, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Moonblast, Psychic, Psychic Noise, Scald, Sparkling Aria, Surf, Uproar, Water Pledge, Whirlpool
- **Status (25):** Amnesia, Aqua Ring, Attract, Baby-Doll Eyes, Calm Mind, Charm, Confide, Encore, Endure, Flatter, Helping Hand, Life Dew, Light Screen, Miracle Eye, Misty Terrain, Play Nice, Protect, Rain Dance, Reflect, Rest, Safeguard, Sing, Sleep Talk, Substitute, Yawn

### Moldbygg

- **Tier:** DM OU
- **Types:** Water / Grass
- **Abilities:** Gooey / Sticky Hold (H)
- **Base Stats:** HP 120 / Atk 55 / Def 82 / SpA 105 / SpD 85 / Spe 63 (**BST 510**)
- **Weight:** 105.3 kg
- **Pre-evolution:** Moldsmal (moves merged below)
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 38
- **Physical (5):** Body Press, Body Slam, Liquidation, Poison Jab, Power Whip
- **Special (16):** Clear Smog, Earth Power, Energy Ball, Giga Drain, Grass Pledge, Hydro Pump, Muddy Water, Pollen Puff, Scald, Sludge Bomb, Sludge Wave, Solar Beam, Surf, Venoshock, Water Pledge, Weather Ball
- **Status (17):** Endure, Gastro Acid, Grassy Terrain, Growth, Helping Hand, Leech Seed, Life Dew, Nature Power, Protect, Rain Dance, Recover, Rest, Sleep Powder, Sleep Talk, Stun Spore, Substitute, Toxic

### Moldessa

- **Tier:** DM OU
- **Types:** Water / Grass
- **Abilities:** Gooey / Sticky Hold (H)
- **Base Stats:** HP 80 / Atk 85 / Def 65 / SpA 139 / SpD 70 / Spe 71 (**BST 510**)
- **Weight:** 72 kg
- **Pre-evolution:** Moldsmal (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (3):** Liquidation, Poison Jab, Power Whip
- **Special (19):** Clear Smog, Earth Power, Energy Ball, Giga Drain, Grass Pledge, Hydro Pump, Hyper Beam, Leaf Storm, Psychic, Psyshock, Scald, Shadow Ball, Sludge Bomb, Sludge Wave, Solar Beam, Surf, Venoshock, Water Pledge, Weather Ball
- **Status (18):** Confuse Ray, Endure, Gastro Acid, Grassy Terrain, Growth, Helping Hand, Hypnosis, Leech Seed, Life Dew, Nature Power, Protect, Rain Dance, Rest, Sleep Powder, Sleep Talk, Stun Spore, Substitute, Toxic

### Motormouth Mike

- **Tier:** DM OU
- **Types:** Normal / Steel
- **Abilities:** Technician / Competitive (H)
- **Base Stats:** HP 55 / Atk 78 / Def 78 / SpA 118 / SpD 76 / Spe 105 (**BST 510**)
- **Weight:** 77.7 kg
- **Gender:** M
- **Aliases:** `battat`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (10):** Beat Up, Covet, Double Slap, Fling, Iron Head, Magnet Bomb, Metal Burst, Superpower, Thunder Punch, U-turn
- **Special (11):** Alluring Voice, Chatter, Dark Pulse, Echoed Voice, Flash Cannon, Hyper Voice, Mic Check, Psychic Noise, Shock Wave, Steel Beam, Thunderbolt
- **Status (14):** Eerie Impulse, Encore, Endure, Helping Hand, Light Screen, Nasty Plot, Perish Song, Protect, Reflect, Rest, Sleep Talk, Spotlight, Substitute, Taunt

### Mr. Elegance

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Own Tempo / Scrappy (H)
- **Base Stats:** HP 90 / Atk 120 / Def 90 / SpA 55 / SpD 60 / Spe 95 (**BST 510**)
- **Weight:** 65 kg
- **Gender:** M
- **Pre-evolution:** Ponman (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (21):** Bite, Close Combat, Counter, Crunch, Double-Edge, Facade, Frustration, Giga Impact, Headbutt, High Horsepower, Iron Head, Jump Kick, Knock Off, Low Kick, Return, Rock Blast, Stone Edge, Take Down, Thunder Fang, U-turn, Zen Headbutt
- **Special (5):** Aura Sphere, Confusion, Power Gem, Round, Swift
- **Status (13):** Bulk Up, Encore, Endure, Miracle Eye, Odor Sleuth, Power Swap, Power Trick, Protect, Rest, Sleep Talk, Stealth Rock, Substitute, Yawn

### Mr. Society

- **Tier:** DM OU
- **Types:** Normal / Psychic
- **Abilities:** Own Tempo / Analytic (H)
- **Base Stats:** HP 90 / Atk 55 / Def 95 / SpA 120 / SpD 90 / Spe 60 (**BST 510**)
- **Weight:** 55 kg
- **Gender:** M
- **Pre-evolution:** Ponman (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 47
- **Physical (9):** Frustration, Giga Impact, Headbutt, Knock Off, Psycho Cut, Return, Rock Blast, Take Down, Zen Headbutt
- **Special (20):** Aura Sphere, Confusion, Earth Power, Energy Ball, Expanding Force, Focus Blast, Future Sight, Hyper Beam, Hyper Voice, Mirror Coat, Power Gem, Psychic, Psychic Noise, Psyshock, Psywave, Round, Shadow Ball, Stored Power, Swift, Thunderbolt
- **Status (18):** Ally Switch, Calm Mind, Confuse Ray, Endure, Light Screen, Miracle Eye, Power Swap, Power Trick, Protect, Psychic Terrain, Reflect, Rest, Sleep Talk, Substitute, Teleport, Trick Room, Wonder Room, Yawn

### Mr. Sunshine

- **Tier:** DM OU
- **Types:** Fire / Psychic
- **Abilities:** Protosynthesis / Strong Jaw (H)
- **Base Stats:** HP 96 / Atk 94 / Def 70 / SpA 129 / SpD 77 / Spe 104 (**BST 570**)
- **Weight:** 122.7 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 49
- **Physical (17):** Bite, Blaze Kick, Crunch, Fire Fang, Flame Charge, Flare Blitz, Heat Crash, Poison Fang, Poison Tail, Psychic Fangs, Psycho Cut, Raging Fury, Sunsteel Strike, Temper Flare, Thunder Fang, Trailblaze, Zen Headbutt
- **Special (22):** Aura Sphere, Burning Jealousy, Dazzling Gleam, Dragon Pulse, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Heat Wave, Inferno, Lava Plume, Meteor Beam, Mirror Coat, Mystical Fire, Overheat, Photon Geyser, Psychic, Psyshock, Scald, Sludge Bomb, Solar Beam, Weather Ball
- **Status (10):** Dragon Dance, Endure, Morning Sun, Protect, Rest, Roar, Sleep Talk, Substitute, Sunny Day, Will-O-Wisp

### Muffet

- **Tier:** DM OU
- **Types:** Bug / Poison
- **Abilities:** Toxic Chain / Compound Eyes / Arena Trap (H)
- **Base Stats:** HP 75 / Atk 85 / Def 62 / SpA 100 / SpD 68 / Spe 110 (**BST 500**)
- **Weight:** 55 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (12):** Beat Up, Bug Bite, Fell Stinger, Foul Play, Gunk Shot, Knock Off, Leech Life, Lunge, Poison Jab, Skitter Smack, Sucker Punch, U-turn
- **Special (6):** Bug Buzz, Electroweb, Signal Beam, Sludge Bomb, Sludge Wave, Struggle Bug
- **Status (16):** Endure, Poison Gas, Protect, Rest, Scary Face, Silk Trap, Sleep Talk, Spider Web, Sticky Web, String Shot, Substitute, Taunt, Teatime, Toxic, Toxic Spikes, Toxic Thread

### Napstablook

- **Tier:** DM OU
- **Types:** Ghost
- **Abilities:** Ghostly Groove
- **Base Stats:** HP 77 / Atk 94 / Def 45 / SpA 121 / SpD 108 / Spe 75 (**BST 520**)
- **Weight:** 0.1 kg
- **Gender:** N
- **Aliases:** `blook`, `blooky`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 31
- **Physical (4):** Astonish, Phantom Force, Poltergeist, Spirit Break
- **Special (14):** Clear Smog, Dark Pulse, Disarming Voice, Echoed Voice, Energy Ball, Hex, Hyper Voice, Moonblast, Psychic Noise, Round, Shadow Ball, Sludge Bomb, Snore, Water Pulse
- **Status (13):** After You, Cosmic Power, Endure, Fake Tears, Perish Song, Protect, Rest, Slack Off, Sleep Talk, Substitute, Tearful Look, Trick-or-Treat, Will-O-Wisp

### Netskie

- **Tier:** DM OU
- **Types:** Grass / Fairy
- **Abilities:** Illusion
- **Base Stats:** HP 75 / Atk 93 / Def 63 / SpA 124 / SpD 68 / Spe 107 (**BST 530**)
- **Weight:** 13.6 kg
- **Aliases:** `bigfluffytail`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (11):** Bite, Bullet Seed, Crunch, Facade, Fling, Foul Play, Ice Fang, Psychic Fangs, Seed Bomb, Trailblaze, U-turn
- **Special (14):** Dark Pulse, Dazzling Gleam, Energy Ball, Focus Blast, Giga Drain, Grass Knot, Hex, Hyper Voice, Leaf Storm, Moonblast, Psychic, Psyshock, Shadow Ball, Solar Beam
- **Status (20):** Ally Switch, Encore, Endure, Grassy Terrain, Haze, Magic Room, Mist, Nasty Plot, Protect, Rest, Roar, Screech, Sleep Talk, Spite, Substitute, Tail Whip, Taunt, Torment, Trick, Trick Room

### Noelle

- **Tier:** DM OU
- **Types:** Ice / Fairy
- **Abilities:** Snow Warning / Refrigerate / Rattled (H)
- **Base Stats:** HP 90 / Atk 85 / Def 50 / SpA 140 / SpD 130 / Spe 85 (**BST 580**)
- **Weight:** 50 kg
- **Gender:** F
- **Aliases:** `girlnextdoor`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 49
- **Physical (9):** Freeze Shock, Horn Leech, Ice Shard, Icicle Spear, Megahorn, Play Rough, Present, Psycho Cut, Return
- **Special (18):** Blizzard, Chilling Water, Dazzling Gleam, Echoed Voice, Freeze-Dry, Future Sight, Glaciate, Hidden Power, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Moonblast, Psychic, Sheer Cold [BANNED], Snowgrave, Stored Power
- **Status (22):** Aurora Veil, Baby-Doll Eyes, Calm Mind, Confide, Encore, Endure, Haze, Heal Bell, Heal Pulse, Helping Hand, Light Screen, Misty Terrain, Play Nice, Protect, Reflect, Rest, Safeguard, Sleep Talk, Snowscape, Substitute, Trick Room, Wonder Room

### Nubert

- **Tier:** DM OU
- **Types:** Ground
- **Abilities:** Huge Power
- **Base Stats:** HP 86 / Atk 70 / Def 75 / SpA 59 / SpD 65 / Spe 50 (**BST 405**)
- **Weight:** 7 kg
- **Gender:** M
- **Aliases:** `everybodyloveshim`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 26
- **Physical (13):** Body Slam, Bulldoze, Covet, Dig, Double-Edge, Earthquake, Facade, Giga Impact, Iron Head, Play Rough, Return, Supercell Slam, Zen Headbutt
- **Special (6):** Dark Pulse, Disarming Voice, Earth Power, Final Gambit, Thunderbolt, Volt Switch
- **Status (7):** Bulk Up, Charm, Endure, Protect, Rest, Sleep Talk, Substitute

### Onionsan

- **Tier:** DM OU
- **Types:** Water
- **Abilities:** Water Compaction / Suction Cups / Stench (H)
- **Base Stats:** HP 170 / Atk 75 / Def 70 / SpA 90 / SpD 50 / Spe 55 (**BST 510**)
- **Weight:** 381 kg
- **Gender:** N
- **Aliases:** `onion`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (7):** Body Slam, Dive, Flip Turn, Power Whip, Waterfall, Wave Crash, Wrap
- **Special (18):** Alluring Voice, Brine, Dazzling Gleam, Draining Kiss, Giga Drain, Hydro Pump, Ice Beam, Icy Wind, Muddy Water, Octazooka, Scald, Sludge Bomb, Sludge Wave, Snipe Shot, Surf, Water Pledge, Water Spout, Weather Ball
- **Status (17):** Aqua Ring, Baby-Doll Eyes, Charm, Confide, Endure, Fake Tears, Grassy Terrain, Life Dew, Protect, Rain Dance, Recover, Rest, Sleep Talk, Substitute, Tearful Look, Tickle, Wish

### Orange

- **Tier:** DM OU
- **Types:** Normal / Fighting
- **Abilities:** Full Belly
- **Base Stats:** HP 75 / Atk 110 / Def 80 / SpA 60 / SpD 80 / Spe 115 (**BST 520**)
- **Weight:** 10 kg
- **Gender:** F
- **Aliases:** `totallyrealhuman`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (24):** Bite, Bulldoze, Close Combat, Comet Punch, Crunch, Dizzy Punch, Drain Punch, Earthquake, Facade, Fire Punch, Focus Punch, Headbutt, Hyper Fang, Ice Punch, Iron Head, Knock Off, Play Rough, Quick Attack, Seismic Toss, Skitter Smack, Super Fang, Thunder Punch, U-turn, Zen Headbutt
- **Special (4):** Aura Sphere, Focus Blast, Petal Dance, Vacuum Wave
- **Status (8):** Agility, Bulk Up, Endure, Grassy Terrain, Protect, Rest, Sleep Talk, Substitute

### Organikk

- **Tier:** DM OU
- **Types:** Rock / Psychic
- **Abilities:** Soundproof / Psychic Surge (H)
- **Base Stats:** HP 73 / Atk 59 / Def 82 / SpA 122 / SpD 93 / Spe 91 (**BST 520**)
- **Weight:** 50.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (6):** Iron Head, Rock Slide, Rock Tomb, Smack Down, Stone Edge, Zen Headbutt
- **Special (17):** Dream Eater, Echoed Voice, Energy Ball, Flash Cannon, Hidden Power, Hyper Voice, Meteor Beam, Moonblast, Power Gem, Psychic, Psychic Noise, Psyshock, Psywave, Relic Song, Round, Snarl, Thunderbolt
- **Status (21):** Ally Switch, Amnesia, Calm Mind, Endure, Iron Defense, Light Screen, Lucky Chant, Magic Room, Perish Song, Protect, Reflect, Rest, Safeguard, Sleep Talk, Stealth Rock, Substitute, Trick, Trick Room, Whirlwind, Wish, Wonder Room

### Papyrus

- **Tier:** DM OU
- **Types:** Fighting / Ground
- **Abilities:** Battle Armor / Technician (H)
- **Base Stats:** HP 105 / Atk 115 / Def 106 / SpA 80 / SpD 70 / Spe 74 (**BST 550**)
- **Weight:** 61.6 kg
- **Gender:** M
- **Aliases:** `realroaringknight`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 39
- **Physical (23):** Blue Attack, Body Slam, Bone Club, Bone Rush, Bonemerang, Brick Break, Bulldoze, Close Combat, Double Hit, Double-Edge, Drain Punch, Dynamic Punch, Fling, Hold Back, Ice Punch, Iron Head, Rock Slide, Rock Tomb, Shadow Bone, Skull Bash, Stone Edge, Thunder Punch, Zen Headbutt
- **Special (5):** Flash Cannon, Focus Blast, Icy Wind, Mud Bomb, Power Gem
- **Status (11):** Attract, Block, Bulk Up, Charm, Endure, Iron Defense, Protect, Rest, Sleep Talk, Snowscape, Substitute

### Parsnik

- **Tier:** DM OU
- **Types:** Grass / Rock
- **Abilities:** Chlorophyll / Harvest / Unnerve (H)
- **Base Stats:** HP 90 / Atk 65 / Def 73 / SpA 115 / SpD 87 / Spe 80 (**BST 510**)
- **Weight:** 81.3 kg
- **Pre-evolution:** Vegetoid (moves merged below)
- **Aliases:** `medusa`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (11):** Bite, Bullet Seed, Crunch, Dig, Earthquake, Poison Jab, Rock Blast, Rock Slide, Seed Bomb, Stone Edge, Trailblaze
- **Special (15):** Dragon Pulse, Earth Power, Energy Ball, Fickle Beam, Giga Drain, Gorgon's Gaze, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Pollen Puff, Power Gem, Sludge Bomb, Sludge Wave, Weather Ball
- **Status (18):** Cotton Spore, Endure, Glare, Growth, Leech Seed, Mean Look, Protect, Rage Powder, Rest, Scary Face, Sleep Talk, Spite, Stealth Rock, Stun Spore, Substitute, Sunny Day, Synthesis, Toxic

### Pink

- **Tier:** DM OU
- **Types:** Psychic / Fairy
- **Abilities:** Split Personality
- **Base Stats:** HP 85 / Atk 63 / Def 120 / SpA 133 / SpD 70 / Spe 104 (**BST 575**)
- **Weight:** 55.3 kg
- **Gender:** F
- **Aliases:** `hatsunemiku`, `maddie`, `madmewmew`, `marigold`, `marigoldthegiantrat`, `miku`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (9):** Drain Punch, Phantom Force, Play Rough, Poltergeist, Rage, Seed Bomb, Shadow Punch, Shadow Sneak, Zen Headbutt
- **Special (15):** Dazzling Gleam, Draining Kiss, Echoed Voice, Extrasensory, Focus Blast, Hyper Voice, Mew Mew Wand, Mirror Coat, Moonblast, Mystical Fire, Psychic, Psyshock, Shadow Ball, Thunder, Thunderbolt
- **Status (14):** Attract, Calm Mind, Captivate, Charm, Confuse Ray, Endure, Flatter, Protect, Rest, Sleep Talk, Substitute, Swagger, Sweet Kiss, Wish

### Pink-Ghost

- **Tier:** Forme
- **Types:** Ghost / Fairy
- **Abilities:** Split Personality
- **Base Stats:** HP 85 / Atk 63 / Def 70 / SpA 133 / SpD 120 / Spe 104 (**BST 575**)
- **Weight:** 0.1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 38
- **Physical (9):** Drain Punch, Phantom Force, Play Rough, Poltergeist, Rage, Seed Bomb, Shadow Punch, Shadow Sneak, Zen Headbutt
- **Special (15):** Dazzling Gleam, Draining Kiss, Echoed Voice, Extrasensory, Focus Blast, Hyper Voice, Mew Mew Wand, Mirror Coat, Moonblast, Mystical Fire, Psychic, Psyshock, Shadow Ball, Thunder, Thunderbolt
- **Status (14):** Attract, Calm Mind, Captivate, Charm, Confuse Ray, Endure, Flatter, Protect, Rest, Sleep Talk, Substitute, Swagger, Sweet Kiss, Wish

### Pipis

- **Tier:** DM OU
- **Types:** Water
- **Abilities:** Aftermath / Unaware (H)
- **Base Stats:** HP 70 / Atk 125 / Def 120 / SpA 49 / SpD 120 / Spe 1 (**BST 485**)
- **Weight:** 9.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 20
- **Physical (2):** Counter, Explosion
- **Special (1):** Mirror Coat
- **Status (17):** Attract, Block, Endure, Light Screen, Memento, Protect, Rain Dance, Recover, Reflect, Rest, Sleep Talk, Soak, Spite, Substitute, Taunt, Thunder Wave, Toxic

### Pippins

- **Tier:** DM OU
- **Types:** Normal / Rock
- **Abilities:** Serene Grace / Super Luck / Moody (H)
- **Base Stats:** HP 80 / Atk 108 / Def 63 / SpA 108 / SpD 71 / Spe 90 (**BST 520**)
- **Weight:** 77.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (12):** Brick Break, Bulldoze, Headbutt, Iron Head, Psycho Cut, Rapid Spin, Return, Rock Blast, Stone Edge, Thunder Punch, U-turn, Zen Headbutt
- **Special (7):** Ancient Power, Flash Cannon, Power Gem, Psychic, Thunderbolt, Tri Attack, Trump Card
- **Status (20):** Agility, Confuse Ray, Encore, Endure, Focus Energy, Light Screen, Lucky Chant, Metronome, Protect, Reflect, Rest, Safeguard, Sleep Talk, Stealth Rock, Substitute, Taunt, Thunder Wave, Trick, Trick Room, Work Up

### Poppup

- **Tier:** DM OU
- **Types:** Bug / Water
- **Abilities:** Emergency Exit / Static / Prankster (H)
- **Base Stats:** HP 99 / Atk 76 / Def 75 / SpA 115 / SpD 75 / Spe 65 (**BST 505**)
- **Weight:** 40.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (8):** Bounce, Crunch, Flip Turn, Lunge, Play Rough, Population Bomb, U-turn, Wild Charge
- **Special (12):** Bug Buzz, Chilling Water, Dark Pulse, Hydro Pump, Hyper Voice, Psychic, Psyshock, Scald, Signal Beam, Surf, Thunder, Thunderbolt
- **Status (16):** Block, Endure, Fake Tears, Follow Me, Light Screen, Memento, Protect, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Taunt, Thunder Wave, Torment, Toxic

### Pyrope

- **Tier:** DM OU
- **Types:** Fire / Ground
- **Abilities:** Flash Fire / Sand Rush (H)
- **Base Stats:** HP 102 / Atk 120 / Def 63 / SpA 82 / SpD 63 / Spe 85 (**BST 515**)
- **Weight:** 98.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 32
- **Physical (15):** Bounce, Bulldoze, Earthquake, Flame Charge, Flare Blitz, Heat Crash, High Horsepower, Play Rough, Power Whip, Rock Slide, Rock Tomb, Stomping Tantrum, Stone Edge, Temper Flare, Wrap
- **Special (8):** Burning Jealousy, Clear Smog, Earth Power, Fire Blast, Flamethrower, Heat Wave, Lava Plume, Scorching Sands
- **Status (9):** Coil, Endure, Protect, Rest, Sandstorm, Sleep Talk, Smokescreen, Substitute, Sunny Day

### Queen-Delta

- **Tier:** DM OU
- **Types:** Electric / Poison
- **Abilities:** Download / Levitate / Queenly Majesty (H)
- **Base Stats:** HP 96 / Atk 64 / Def 96 / SpA 128 / SpD 72 / Spe 104 (**BST 560**)
- **Weight:** 255 kg
- **Gender:** F
- **Aliases:** `q5u4ex7yy2e9n`
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 54
- **Physical (24):** Brick Break, Bullet Punch, Close Combat, Drain Punch, Dynamic Punch, Fire Punch, Focus Punch, Giga Impact, Gunk Shot, High Jump Kick, Ice Punch, Knock Off, Mach Punch, Poison Jab, Power-Up Punch, Pursuit, Seismic Toss, Self-Destruct, Stomping Tantrum, Supercell Slam, Thunder Punch, Upper Hand, Wild Charge, Zen Headbutt
- **Special (15):** Acid Spray, Dark Pulse, Discharge, Focus Blast, Giga Drain, Hyper Voice, Overheat, Parabolic Charge, Psychic, Sludge Bomb, Sludge Wave, Thunder, Thunderbolt, Venoshock, Volt Switch
- **Status (15):** Acid Armor, Bulk Up, Electric Terrain, Endure, Haze, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Taunt, Thunder Wave, Toxic

### Queen-Mega

- **Tier:** DM OU
- **Types:** Electric / Fighting
- **Abilities:** Unseen Fist
- **Base Stats:** HP 96 / Atk 152 / Def 120 / SpA 92 / SpD 112 / Spe 88 (**BST 660**)
- **Weight:** 999.9 kg
- **Gender:** F
- **Required Item:** Queenite
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (24):** Brick Break, Bullet Punch, Close Combat, Drain Punch, Dynamic Punch, Fire Punch, Focus Punch, Giga Impact, Gunk Shot, High Jump Kick, Ice Punch, Knock Off, Mach Punch, Poison Jab, Power-Up Punch, Pursuit, Seismic Toss, Self-Destruct, Stomping Tantrum, Supercell Slam, Thunder Punch, Upper Hand, Wild Charge, Zen Headbutt
- **Special (15):** Acid Spray, Dark Pulse, Discharge, Focus Blast, Giga Drain, Hyper Voice, Overheat, Parabolic Charge, Psychic, Sludge Bomb, Sludge Wave, Thunder, Thunderbolt, Venoshock, Volt Switch
- **Status (15):** Acid Armor, Bulk Up, Electric Terrain, Endure, Haze, Light Screen, Protect, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Taunt, Thunder Wave, Toxic

### Rabbick

- **Tier:** DM OU
- **Types:** Ground / Poison
- **Abilities:** Liquid Ooze / Poison Touch / Earth Eater (H)
- **Base Stats:** HP 95 / Atk 60 / Def 70 / SpA 95 / SpD 110 / Spe 45 (**BST 475**)
- **Weight:** 18.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 31
- **Physical (4):** Earthquake, Endeavor, Poison Jab, Rock Tomb
- **Special (9):** Acid Spray, Clear Smog, Earth Power, Giga Drain, Mud Bomb, Mud Shot, Muddy Water, Sludge Bomb, Sludge Wave
- **Status (18):** Amnesia, Defog, Endure, Haze, Poison Gas, Protect, Rest, Sand Attack, Sandstorm, Shore Up, Sleep Talk, Stealth Rock, Substitute, Tailwind, Toxic, Toxic Spikes, Whirlwind, Yawn

### Ralsei

- **Tier:** DM OU
- **Types:** Dark / Fairy
- **Abilities:** Hospitality / Dark Aura (H)
- **Base Stats:** HP 70 / Atk 92 / Def 115 / SpA 98 / SpD 130 / Spe 75 (**BST 580**)
- **Weight:** 65 kg
- **Gender:** M
- **Aliases:** `fluffyboy`, `raly`, `theprince`, `toothpasteboy`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (4):** Fire Punch, Night Slash, Power Whip, Shadow Punch
- **Special (17):** Alluring Voice, Aura Sphere, Dark Pulse, Dazzling Gleam, Disarming Voice, Energy Ball, Focus Blast, Hidden Power, Hyper Voice, Ice Beam, Mirror Coat, Moonblast, Mystical Fire, Psychic, Psychic Noise, Psyshock, Shadow Ball
- **Status (27):** Baby-Doll Eyes, Bestow, Calm Mind, Charm, Encore, Endure, Heal Pulse, Healing Wish, Helping Hand, Light Screen, Lucky Chant, Magic Coat, Magic Room, Misty Terrain, Pacify, Play Nice, Protect, Reflect, Rest, Safeguard, Sing, Sleep Talk, Substitute, Teatime, Trick Room, Wish, Wonder Room

### Ralsei-Hatted

- **Tier:** Forme
- **Types:** Dark / Fairy
- **Abilities:** Hospitality / Dark Aura (H)
- **Base Stats:** HP 70 / Atk 92 / Def 115 / SpA 98 / SpD 130 / Spe 75 (**BST 580**)
- **Weight:** 65 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 48
- **Physical (4):** Fire Punch, Night Slash, Power Whip, Shadow Punch
- **Special (17):** Alluring Voice, Aura Sphere, Dark Pulse, Dazzling Gleam, Disarming Voice, Energy Ball, Focus Blast, Hidden Power, Hyper Voice, Ice Beam, Mirror Coat, Moonblast, Mystical Fire, Psychic, Psychic Noise, Psyshock, Shadow Ball
- **Status (27):** Baby-Doll Eyes, Bestow, Calm Mind, Charm, Encore, Endure, Heal Pulse, Healing Wish, Helping Hand, Light Screen, Lucky Chant, Magic Coat, Magic Room, Misty Terrain, Pacify, Play Nice, Protect, Reflect, Rest, Safeguard, Sing, Sleep Talk, Substitute, Teatime, Trick Room, Wish, Wonder Room

### Ramb

- **Tier:** DM OU
- **Types:** Electric / Normal
- **Abilities:** Lightning Rod / Electromorphosis / Power Spot (H)
- **Base Stats:** HP 97 / Atk 95 / Def 94 / SpA 78 / SpD 86 / Spe 75 (**BST 525**)
- **Weight:** 18.1 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 47
- **Physical (13):** Bulldoze, Double-Edge, Fake Out, Feint, Fire Punch, Fling, Ice Punch, Knock Off, Nuzzle, Pursuit, Return, Thunder Punch, Wild Charge
- **Special (8):** Dark Pulse, Discharge, Hyper Voice, Mirror Coat, Rising Voltage, Thunder, Thunderbolt, Volt Switch
- **Status (26):** Ally Switch, Coaching, Encore, Endure, Flatter, Guard Swap, Helping Hand, Light Screen, Magic Coat, Magic Room, Magnetic Flux, Mean Look, Protect, Quash, Quick Guard, Reflect, Rest, Safeguard, Sleep Talk, Spotlight, Substitute, Taunt, Trick Room, Wide Guard, Wonder Room, Work Up

### Reaper Bird

- **Tier:** DM OU
- **Types:** Ghost / Flying
- **Abilities:** Amalgamation
- **Base Stats:** HP 82 / Atk 134 / Def 66 / SpA 102 / SpD 83 / Spe 103 (**BST 570**)
- **Weight:** 131 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (20):** Acrobatics, Aerial Ace, Brave Bird, Double-Edge, Dual Wingbeat, Fly, Gunk Shot, Ice Fang, Leech Life, Peck, Phantom Force, Pluck, Poison Jab, Psychic Fangs, Shadow Claw, Shadow Sneak, Steel Wing, Sucker Punch, Throat Chop, Zen Headbutt
- **Special (4):** Hex, Hurricane, Shadow Ball, Sludge Bomb
- **Status (13):** Confuse Ray, Endure, Haze, Hone Claws, Protect, Psych Up, Rest, Roar, Sleep Talk, Substitute, Swords Dance, Tailwind, Torment

### Ribbick

- **Tier:** DM OU
- **Types:** Ground / Water
- **Abilities:** Liquid Ooze / Hydration / Sand Stream (H)
- **Base Stats:** HP 95 / Atk 95 / Def 110 / SpA 60 / SpD 70 / Spe 45 (**BST 475**)
- **Weight:** 18.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 33
- **Physical (8):** Bulldoze, Earthquake, Endeavor, Gunk Shot, Liquidation, Poison Jab, Rock Slide, Rock Tomb
- **Special (8):** Brine, Earth Power, Hydro Pump, Mud Shot, Muddy Water, Sludge Bomb, Sludge Wave, Surf
- **Status (17):** Aqua Ring, Defog, Endure, Gastro Acid, Poison Gas, Protect, Rest, Sand Attack, Sandstorm, Shore Up, Sleep Talk, Soak, Stealth Rock, Substitute, Tailwind, Toxic, Whirlwind

### Roaring Knight

- **Tier:** DM OU
- **Types:** Dark
- **Abilities:** Savage Roar
- **Base Stats:** HP 100 / Atk 130 / Def 90 / SpA 80 / SpD 90 / Spe 110 (**BST 600**)
- **Weight:** 122.5 kg
- **Gender:** N
- **Aliases:** `dess`, `lostgirl`, `roaringfraud`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 66
- **Physical (31):** Acrobatics, Aerial Ace, Assurance, Black Knife, Brave Bird, Close Combat, Counter, Cross Poison, Dizzy Punch, Feint, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Horn Leech, Ice Punch, Iron Head, Leaf Blade, Megahorn, Night Slash, Payback, Psycho Cut, Pursuit, Quick Attack, Sacred Sword, Shadow Force, Slash, Solar Blade, Throat Chop, U-turn, X-Scissor
- **Special (9):** Air Slash, Bleakwind Storm, Dark Pulse, Icy Wind, Night Daze, Shadow Ball, Spacial Rend, Swift, Tera Starstorm
- **Status (26):** Agility, Destiny Bond, Disable, Endure, Focus Energy, Hone Claws, Howl, Imprison, Laser Focus, Light Screen, Mean Look, Nightmare, Noble Roar, Pain Split, Protect, Reflect, Rest, Roar, Scary Face, Sharpen, Sleep Talk, Substitute, Swagger, Swords Dance, Taunt, Torment

### Roaring Knight-Advent

- **Tier:** Forme
- **Types:** Dark
- **Abilities:** Savage Roar
- **Base Stats:** HP 100 / Atk 130 / Def 90 / SpA 80 / SpD 90 / Spe 110 (**BST 600**)
- **Weight:** 122.5 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 66
- **Physical (31):** Acrobatics, Aerial Ace, Assurance, Black Knife, Brave Bird, Close Combat, Counter, Cross Poison, Dizzy Punch, Feint, Foul Play, Fury Cutter, Giga Impact, Guillotine [BANNED], Horn Leech, Ice Punch, Iron Head, Leaf Blade, Megahorn, Night Slash, Payback, Psycho Cut, Pursuit, Quick Attack, Sacred Sword, Shadow Force, Slash, Solar Blade, Throat Chop, U-turn, X-Scissor
- **Special (9):** Air Slash, Bleakwind Storm, Dark Pulse, Icy Wind, Night Daze, Shadow Ball, Spacial Rend, Swift, Tera Starstorm
- **Status (26):** Agility, Destiny Bond, Disable, Endure, Focus Energy, Hone Claws, Howl, Imprison, Laser Focus, Light Screen, Mean Look, Nightmare, Noble Roar, Pain Split, Protect, Reflect, Rest, Roar, Scary Face, Sharpen, Sleep Talk, Substitute, Swagger, Swords Dance, Taunt, Torment

### Rouxls Kaard

- **Tier:** DM OU
- **Types:** Psychic
- **Abilities:** Maketh the Rules
- **Base Stats:** HP 80 / Atk 70 / Def 85 / SpA 105 / SpD 90 / Spe 80 (**BST 510**)
- **Weight:** 55 kg
- **Gender:** M
- **Aliases:** `lesserdad`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (3):** Counter, Liquidation, Zen Headbutt
- **Special (10):** Dark Pulse, Dazzling Gleam, Hydro Pump, Mirror Coat, Psychic, Psychic Noise, Psyshock, Shadow Ball, Surf, Uproar
- **Status (33):** Ally Switch, Attract, Calm Mind, Coaching, Confuse Ray, Disable, Encore, Endure, Follow Me, Instruct, Laser Focus, Light Screen, Lock-On, Magic Room, Power Swap, Power Trick, Protect, Psychic Terrain, Quash, Rain Dance, Reflect, Reflect Type, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Taunt, Teleport, Trick, Trick Room, Wide Guard, Wonder Room

### Rouxls Kaard-Mega

- **Tier:** DM OU
- **Types:** Psychic / Water
- **Abilities:** Maketh the Rules
- **Base Stats:** HP 80 / Atk 75 / Def 105 / SpA 140 / SpD 110 / Spe 100 (**BST 610**)
- **Weight:** 56 kg
- **Gender:** M
- **Required Item:** Kaardite
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (3):** Counter, Liquidation, Zen Headbutt
- **Special (10):** Dark Pulse, Dazzling Gleam, Hydro Pump, Mirror Coat, Psychic, Psychic Noise, Psyshock, Shadow Ball, Surf, Uproar
- **Status (33):** Ally Switch, Attract, Calm Mind, Coaching, Confuse Ray, Disable, Encore, Endure, Follow Me, Instruct, Laser Focus, Light Screen, Lock-On, Magic Room, Power Swap, Power Trick, Protect, Psychic Terrain, Quash, Rain Dance, Reflect, Reflect Type, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Taunt, Teleport, Trick, Trick Room, Wide Guard, Wonder Room

### Royal Guard 1

- **Tier:** DM OU
- **Types:** Steel / Ground
- **Abilities:** Heatproof
- **Base Stats:** HP 93 / Atk 110 / Def 72 / SpA 62 / SpD 115 / Spe 68 (**BST 520**)
- **Weight:** 130 kg
- **Gender:** M
- **Aliases:** `rg1`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 34
- **Physical (20):** Body Press, Body Slam, Brick Break, Bulldoze, Earthquake, Facade, Fire Punch, Giga Impact, Heat Crash, Iron Head, Knock Off, Rock Slide, Rock Tomb, Sacred Sword, Slash, Stone Edge, Superpower, Thunder Punch, U-turn, Zen Headbutt
- **Special (3):** Earth Power, Flash Cannon, Steel Beam
- **Status (11):** Endure, Iron Defense, Light Screen, Protect, Reflect, Rest, Sleep Talk, Stealth Rock, Substitute, Swords Dance, Wide Guard

### Royal Guard 2

- **Tier:** DM OU
- **Types:** Steel / Dragon
- **Abilities:** Weak Armor
- **Base Stats:** HP 93 / Atk 110 / Def 62 / SpA 82 / SpD 95 / Spe 78 (**BST 520**)
- **Weight:** 130 kg
- **Gender:** M
- **Aliases:** `rg2`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 28
- **Physical (17):** Body Slam, Breaking Swipe, Dragon Claw, Dragon Rush, Earthquake, Fire Punch, Flare Blitz, Giga Impact, Heat Crash, Iron Head, Knock Off, Outrage, Sacred Sword, Slash, Stone Edge, Thunder Punch, Zen Headbutt
- **Special (3):** Dragon Pulse, Flamethrower, Steel Beam
- **Status (8):** Endure, Light Screen, Protect, Reflect, Rest, Sleep Talk, Substitute, Swords Dance

### Rudinn Ranger

- **Tier:** DM OU
- **Types:** Rock
- **Abilities:** Sturdy / Long Reach / Magic Bounce (H)
- **Base Stats:** HP 95 / Atk 110 / Def 110 / SpA 35 / SpD 85 / Spe 75 (**BST 510**)
- **Weight:** 79.7 kg
- **Pre-evolution:** Rudinn (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (16):** Accelerock, Diamond Storm, Earthquake, Endeavor, Fling, Knock Off, Night Slash, Play Rough, Rock Blast, Rock Slide, Rock Tomb, Sacred Sword, Slash, Smack Down, Stone Edge, Zen Headbutt
- **Special (6):** Air Slash, Ancient Power, Dazzling Gleam, Flash Cannon, Mirror Coat, Power Gem
- **Status (14):** Endure, Flash, Light Screen, Magic Coat, Protect, Reflect, Rest, Sandstorm, Sleep Talk, Spikes, Stealth Rock, Substitute, Swords Dance, Taunt

### Seam

- **Tier:** DM OU
- **Types:** Ghost / Dark
- **Abilities:** Frisk / Fluffy / Shadow Tag (H)
- **Base Stats:** HP 95 / Atk 88 / Def 60 / SpA 137 / SpD 95 / Spe 65 (**BST 540**)
- **Weight:** 32.1 kg
- **Gender:** N
- **Aliases:** `patches`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (5):** Foul Play, Night Slash, Phantom Force, Shadow Claw, Slash
- **Special (10):** Dark Pulse, Dazzling Gleam, Future Sight, Hex, Mirror Coat, Night Shade, Ominous Wind, Psychic, Psyshock, Shadow Ball
- **Status (21):** Calm Mind, Confuse Ray, Curse, Destiny Bond, Endure, Haze, Light Screen, Magic Coat, Memento, Protect, Quash, Reflect, Rest, Safeguard, Sleep Talk, Spite, Substitute, Taunt, Torment, Toxic, Trick

### Seth

- **Tier:** DM OU
- **Types:** Grass / Psychic
- **Abilities:** Tactical Dodge
- **Base Stats:** HP 60 / Atk 80 / Def 60 / SpA 135 / SpD 80 / Spe 105 (**BST 520**)
- **Weight:** 50.3 kg
- **Gender:** N
- **Aliases:** `bestflower`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (5):** Bullet Seed, Duck of Doom, Hold Back, Petal Blizzard, Psycho Cut
- **Special (14):** Aura Sphere, Dazzling Gleam, Earth Power, Energy Ball, Expanding Force, Future Sight, Grass Knot, Hidden Power, Leaf Storm, Leaf Tornado, Petal Dance, Psychic, Psyshock, Solar Beam
- **Status (23):** Coaching, Detect, Disable, Endure, Focus Energy, Grassy Terrain, Helping Hand, Instruct, Leech Seed, Light Screen, Magic Room, Miracle Eye, Nasty Plot, Protect, Psychic Terrain, Quick Guard, Reflect, Rest, Sleep Talk, Substitute, Trick Room, Wide Guard, Wonder Room

### Shadow Mantle

- **Tier:** DM OU
- **Types:** Dark / Fire
- **Abilities:** Shadow Shield
- **Base Stats:** HP 80 / Atk 100 / Def 75 / SpA 135 / SpD 100 / Spe 110 (**BST 600**)
- **Weight:** 1.4 kg
- **Gender:** N
- **Aliases:** `eram`, `johnmantle`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (11):** Bite, Crunch, Flame Charge, Flame Wheel, Flare Blitz, Foul Play, Night Slash, Payback, Phantom Force, Poltergeist, Sucker Punch
- **Special (13):** Bitter Malice, Burning Jealousy, Dark Pulse, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hyper Beam, Inferno, Night Shade, Overheat, Psyshock, Shadow Ball
- **Status (16):** Destiny Bond, Disable, Double Team [BANNED], Endure, Nasty Plot, Nightmare, Protect, Rest, Sleep Talk, Spite, Substitute, Taunt, Torment, Toxic, Trick, Will-O-Wisp

### Shadowguy

- **Tier:** DM OU
- **Types:** Normal
- **Abilities:** Punk Rock
- **Base Stats:** HP 75 / Atk 70 / Def 55 / SpA 85 / SpD 60 / Spe 70 (**BST 415**)
- **Weight:** 38.5 kg
- **Gender:** M
- **Aliases:** `epicsaxguy`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 25
- **Physical (8):** Beat Up, Bullet Seed, Counter, Double-Edge, Knock Off, Return, Shadow Punch, Throat Chop
- **Special (8):** Boomburst, Dark Pulse, Echoed Voice, Hyper Voice, Round, Shadow Ball, Terrain Pulse, Volt Switch
- **Status (9):** Endure, Memento, Protect, Rest, Screech, Sleep Talk, Spite, Substitute, Taunt

### Sheary

- **Tier:** DM OU
- **Types:** Grass
- **Abilities:** Sharpness / Iron Barbs / Dancer (H)
- **Base Stats:** HP 98 / Atk 122 / Def 70 / SpA 50 / SpD 65 / Spe 100 (**BST 505**)
- **Weight:** 9.5 kg
- **Gender:** F
- **Aliases:** `scissordancer`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 26
- **Physical (13):** Aerial Ace, Grassy Glide, Leaf Blade, Night Slash, Psycho Cut, Rapid Spin, Sacred Sword, Slash, Smart Strike, Solar Blade, Trailblaze, U-turn, X-Scissor
- **Special (1):** Air Slash
- **Status (12):** Endure, Iron Defense, Leech Seed, Light Screen, Protect, Reflect, Rest, Sharpen, Sleep Talk, Substitute, Swords Dance, Teeter Dance

### Shi

- **Tier:** DM OU
- **Types:** Ground / Fighting
- **Abilities:** Intimidate / Scrappy (H)
- **Base Stats:** HP 115 / Atk 143 / Def 85 / SpA 67 / SpD 70 / Spe 30 (**BST 510**)
- **Weight:** 25 kg
- **Gender:** M
- **Aliases:** `notanenemy`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 32
- **Physical (20):** Arm Thrust, Bide, Brick Break, Bulldoze, Close Combat, Counter, Drain Punch, Dynamic Punch, Earthquake, Facade, Fire Punch, Focus Punch, Headbutt, Ice Punch, Knock Off, Revenge, Spirit Break, Superpower, Thunder Punch, Upper Hand
- **Special (3):** Aura Sphere, Earth Power, Focus Blast
- **Status (9):** Bulk Up, Endure, Iron Defense, Protect, Rest, Scary Face, Sleep Talk, Substitute, Taunt

### Shinobeetle

- **Tier:** DM OU
- **Types:** Bug / Fighting
- **Abilities:** Skill Link / Infiltrator / Mold Breaker (H)
- **Base Stats:** HP 78 / Atk 125 / Def 99 / SpA 66 / SpD 79 / Spe 83 (**BST 530**)
- **Weight:** 55 kg
- **Aliases:** `wontsomebodypleasehelpme`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (29):** Acrobatics, Aerial Ace, Brutal Swing, Bug Bite, Bullet Punch, Close Combat, Drain Punch, Dual Chop, Earthquake, First Impression, Karate Chop, Knock Off, Low Kick, Lunge, Mach Punch, Megahorn, Night Slash, Pin Missile, Poison Jab, Pounce, Retaliate, Reversal, Rock Blast, Skitter Smack, Sucker Punch, Thunder Punch, Trailblaze, U-turn, Upper Hand
- **Special (1):** Bug Buzz
- **Status (9):** Bulk Up, Double Team [BANNED], Endure, Protect, Rest, Sleep Talk, Substitute, Switcheroo, Swords Dance

### Shuttah

- **Tier:** DM OU
- **Types:** Fairy / Electric
- **Abilities:** Keen Eye / Pixilate (H)
- **Base Stats:** HP 64 / Atk 69 / Def 85 / SpA 110 / SpD 92 / Spe 100 (**BST 520**)
- **Weight:** 46.2 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 31
- **Physical (3):** Play Rough, Trailblaze, Wild Charge
- **Special (13):** Aurora Beam, Dazzling Gleam, Discharge, Echoed Voice, Energy Ball, Extrasensory, Flash Cannon, Hyper Beam, Hyper Voice, Thunder, Thunderbolt, Twin Beam, Volt Switch
- **Status (15):** Baby-Doll Eyes, Confuse Ray, Electric Terrain, Encore, Endure, Flash, Glare, Mean Look, Miracle Eye, Protect, Rest, Scary Face, Sleep Talk, Substitute, Thunder Wave

### Shyren

- **Tier:** DM OU
- **Types:** Water / Ghost
- **Abilities:** Liquid Voice / Telepathy / Costar (H)
- **Base Stats:** HP 75 / Atk 74 / Def 65 / SpA 122 / SpD 99 / Spe 70 (**BST 505**)
- **Weight:** 11 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (6):** Astonish, Flip Turn, Liquidation, Phantom Force, Play Rough, Waterfall
- **Special (16):** Alluring Voice, Dazzling Gleam, Disarming Voice, Draining Kiss, Echoed Voice, Expanding Force, Hydro Pump, Hyper Voice, Psychic, Psychic Noise, Round, Scald, Shadow Ball, Uproar, Water Pledge, Weather Ball
- **Status (24):** Ally Switch, Attract, Charm, Confide, Endure, Helping Hand, Life Dew, Light Screen, Magic Room, Perish Song, Protect, Quick Guard, Rain Dance, Reflect, Rest, Rousing Melody, Screech, Sing, Sleep Talk, Substitute, Take Heart, Trick Room, Wide Guard, Wonder Room

### Snowdrake

- **Tier:** DM OU
- **Types:** Ice / Dragon
- **Abilities:** Ice Body / Ice Scales (H)
- **Base Stats:** HP 80 / Atk 113 / Def 66 / SpA 100 / SpD 77 / Spe 64 (**BST 500**)
- **Weight:** 32 kg
- **Gender:** M
- **Aliases:** `snowy`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (16):** Avalanche, Bite, Breaking Swipe, Crunch, Dragon Claw, Drill Peck, Ice Fang, Ice Shard, Ice Spinner, Icicle Crash, Icicle Spear, Liquidation, Outrage, Play Rough, Scale Shot, Slash
- **Special (11):** Air Cutter, Air Slash, Aurora Beam, Chilling Water, Draco Meteor, Dragon Pulse, Freeze-Dry, Frost Breath, Ice Beam, Icy Wind, Weather Ball
- **Status (13):** Aurora Veil, Chilly Reception, Dragon Cheer, Endure, Feather Dance, Haze, Protect, Rest, Roost, Sleep Talk, Snowscape, Substitute, Work Up

### Sound of Justice

- **Tier:** DM OU
- **Types:** Rock / Ghost
- **Abilities:** Pressure / Demoralize (H)
- **Base Stats:** HP 95 / Atk 130 / Def 93 / SpA 73 / SpD 80 / Spe 99 (**BST 570**)
- **Weight:** 250 kg
- **Gender:** N
- **Aliases:** `soj`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 43
- **Physical (22):** Astonish, Breaking Swipe, Brick Break, Earthquake, Fire Punch, Hammer Arm, Ice Hammer, Knock Off, Low Kick, Night Slash, Poison Jab, Poltergeist, Pursuit, Rock Blast, Rock Slide, Rock Tomb, Shadow Sneak, Smack Down, Spirit Break, Stone Edge, Throat Chop, Zen Headbutt
- **Special (5):** Dark Pulse, Earth Power, Hex, Night Shade, Shadow Ball
- **Status (16):** Autotomize, Endure, Light Screen, Nightmare, Pain Split, Protect, Quick Guard, Reflect, Rest, Sleep Talk, Spite, Stealth Rock, Substitute, Swords Dance, Taunt, Torment

### Spamton

- **Tier:** DM OU
- **Types:** Dark / Electric
- **Abilities:** Opportunist / Stench (H)
- **Base Stats:** HP 115 / Atk 110 / Def 58 / SpA 125 / SpD 65 / Spe 97 (**BST 570**)
- **Weight:** 97 kg
- **Gender:** M
- **Aliases:** `1997`, `number1ratedsalesman1997`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 50
- **Physical (14):** Assurance, Covet, Drain Punch, Explosion, Fire Punch, Fling, Foul Play, Knock Off, Pay Day, Power Whip, Shadow Punch, Thief, Thunder Punch, Wild Charge
- **Special (18):** Armor Cannon, Aura Sphere, BIG SHOT, Dark Pulse, Electro Ball, Energy Ball, Focus Blast, Giga Drain, Hyper Beam, Make It Rain, Overheat, Shadow Ball, Terrain Pulse, Thunder, Thunderbolt, Water Pulse, Weather Ball, Zap Cannon
- **Status (18):** Autotomize, Copycat, Destiny Bond, Disable, Endure, Focus Energy, Nasty Plot, Protect, Quash, Rest, Sleep Talk, Spite, Substitute, Taunt, Thunder Wave, Torment, Trick, Whirlwind

### Spamton-Mega

- **Tier:** DM OU
- **Types:** Dark / Electric
- **Abilities:** Mega Launcher
- **Base Stats:** HP 115 / Atk 135 / Def 125 / SpA 150 / SpD 95 / Spe 50 (**BST 670**)
- **Weight:** 199.7 kg
- **Gender:** M
- **Required Item:** Spamtonite
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 50
- **Physical (14):** Assurance, Covet, Drain Punch, Explosion, Fire Punch, Fling, Foul Play, Knock Off, Pay Day, Power Whip, Shadow Punch, Thief, Thunder Punch, Wild Charge
- **Special (18):** Armor Cannon, Aura Sphere, BIG SHOT, Dark Pulse, Electro Ball, Energy Ball, Focus Blast, Giga Drain, Hyper Beam, Make It Rain, Overheat, Shadow Ball, Terrain Pulse, Thunder, Thunderbolt, Water Pulse, Weather Ball, Zap Cannon
- **Status (18):** Autotomize, Copycat, Destiny Bond, Disable, Endure, Focus Energy, Nasty Plot, Protect, Quash, Rest, Sleep Talk, Spite, Substitute, Taunt, Thunder Wave, Torment, Trick, Whirlwind

### Starwalker

- **Tier:** DM OU
- **Types:** Normal
- **Abilities:** Anger Point / Dazzling (H)
- **Base Stats:** HP 70 / Atk 95 / Def 65 / SpA 145 / SpD 65 / Spe 80 (**BST 520**)
- **Weight:** 40 kg
- **Gender:** M
- **Aliases:** `originalstarwalker`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (5):** Astonish, Frustration, Return, Spirit Break, Zen Headbutt
- **Special (8):** Dazzling Gleam, Flash Cannon, Meteor Beam, Psychic, Tera Starstorm, Terrain Pulse, Thunderbolt, Weather Ball
- **Status (17):** Endure, Flash, Follow Me, Glare, Memento, Misty Terrain, Parting Shot, Protect, Rest, Scary Face, Sleep Talk, Substitute, Swagger, Taunt, Trick Room, Wish, Wonder Room

### Susie

- **Tier:** DM OU
- **Types:** Dark / Dragon
- **Abilities:** Defiant / Intimidate (H)
- **Base Stats:** HP 110 / Atk 125 / Def 90 / SpA 75 / SpD 90 / Spe 90 (**BST 580**)
- **Weight:** 125 kg
- **Gender:** F
- **Aliases:** `meangirl`, `thegirl`, `violettormentor`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 61
- **Physical (42):** Assurance, Bite, Body Slam, Breaking Swipe, Brick Break, Brutal Swing, Circle Throw, Close Combat, Crunch, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Drain Punch, Earthquake, Facade, Fire Fang, Fire Punch, Foul Play, Head Smash, Ice Fang, Ice Punch, Iron Head, Iron Tail, Outrage, Play Rough, Poison Jab, Psycho Cut, Revenge, Rude Buster, Shadow Punch, Smack Down, Stomping Tantrum, Stone Axe, Sucker Punch, Temper Flare, Thief, Thrash, Throat Chop, Thunder Fang, Thunder Punch, Zen Headbutt
- **Special (7):** Belch, Dark Pulse, Draco Meteor, Dragon Pulse, Focus Blast, Snarl, Snore
- **Status (12):** Dragon Cheer, Dragon Dance, Endure, Parting Shot, Protect, Rest, Roar, Sleep Talk, Substitute, Swagger, Taunt, Torment

### Swatch

- **Tier:** DM OU
- **Types:** Fairy / Flying
- **Abilities:** Color Change / Protean / Prism Armor (H)
- **Base Stats:** HP 96 / Atk 91 / Def 75 / SpA 118 / SpD 80 / Spe 70 (**BST 530**)
- **Weight:** 63.5 kg
- **Gender:** M
- **Pre-evolution:** Swatchling (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (6):** Flame Charge, Order Up, Play Rough, Pluck, Wing Attack, Zen Headbutt
- **Special (14):** Air Slash, Dazzling Gleam, Energy Ball, Flamethrower, Hidden Power, Hurricane, Ice Beam, Icy Wind, Mirror Coat, Moonblast, Prismatic Laser, Psychic, Psyshock, Thunderbolt
- **Status (24):** Calm Mind, Camouflage, Charm, Conversion, Defog, Electric Terrain, Endure, Flash, Grassy Terrain, Light Screen, Magic Coat, Mirror Move, Misty Terrain, Nature Power, Protect, Psychic Terrain, Recycle, Reflect, Reflect Type, Refresh, Rest, Roost, Sleep Talk, Substitute

### Sweet

- **Tier:** DM OU
- **Types:** Electric
- **Abilities:** Galvanize / Soundproof / Surge Surfer (H)
- **Base Stats:** HP 85 / Atk 85 / Def 55 / SpA 95 / SpD 55 / Spe 120 (**BST 495**)
- **Weight:** 43.1 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (8):** Brick Break, Fake Out, Iron Head, Knock Off, Return, Spark, Superpower, Wild Charge
- **Special (11):** Aura Sphere, Echoed Voice, Flamethrower, Flash Cannon, Focus Blast, Hyper Voice, Overdrive, Rising Voltage, Thunderbolt, Uproar, Volt Switch
- **Status (18):** Electric Terrain, Encore, Endure, Iron Defense, Light Screen, Magnet Rise, Milk Drink, Protect, Reflect, Rest, Shift Gear, Sing, Sleep Talk, Stealth Rock, Substitute, Taunt, Teeter Dance, Thunder Wave

### Tasque Manager

- **Tier:** DM OU
- **Types:** Fairy / Fighting
- **Abilities:** Cute Charm / Screen Cleaner / Clear Body (H)
- **Base Stats:** HP 92 / Atk 118 / Def 78 / SpA 76 / SpD 71 / Spe 95 (**BST 530**)
- **Weight:** 52.1 kg
- **Gender:** F
- **Pre-evolution:** Tasque (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 53
- **Physical (19):** Close Combat, Double-Edge, Drain Punch, Fake Out, Fury Swipes, Ice Punch, Iron Head, Night Slash, Play Rough, Poison Jab, Power Whip, Power-Up Punch, Return, Spark, Spirit Break, Thunder Punch, Wild Charge, X-Scissor, Zen Headbutt
- **Special (7):** Alluring Voice, Dazzling Gleam, Draining Kiss, Echoed Voice, Flash Cannon, Hyper Voice, Moonblast
- **Status (27):** Agility, Ally Switch, Baby-Doll Eyes, Calm Mind, Charge, Copycat, Electric Terrain, Encore, Endure, Follow Me, Helping Hand, Iron Defense, Magic Coat, Misty Terrain, Play Nice, Protect, Rest, Role Play, Safeguard, Sing, Sleep Talk, Spotlight, Substitute, Tidy Up, Trick, Trick Room, Wish

### Temmie

- **Tier:** DM OU
- **Types:** Fairy
- **Abilities:** Tem Outta Tem
- **Base Stats:** HP 53 / Atk 117 / Def 60 / SpA 56 / SpD 140 / Spe 114 (**BST 540**)
- **Weight:** 33 kg
- **Gender:** F
- **Aliases:** `tem`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (10):** Double-Edge, Egg Bomb, Fake Out, Ice Fang, Play Rough, Slash, Stomp, Thunder Fang, U-turn, Wild Charge
- **Special (4):** Dazzling Gleam, Hyper Voice, Mirror Coat, Moonblast
- **Status (22):** Attract, Baby-Doll Eyes, Bestow, Charm, Confuse Ray, Endure, Flatter, Heal Pulse, Helping Hand, Metronome, Misty Terrain, Perish Song, Protect, Quick Guard, Rest, Screech, Sleep Talk, Soft-Boiled, Substitute, Thunder Wave, Tickle, Wide Guard

### Tenna

- **Tier:** DM OU
- **Types:** Electric
- **Abilities:** Transistor
- **Base Stats:** HP 90 / Atk 125 / Def 60 / SpA 125 / SpD 60 / Spe 100 (**BST 560**)
- **Weight:** 145.3 kg
- **Gender:** M
- **Aliases:** `anttenna`, `mranttenna`, `tvtime`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 46
- **Physical (21):** Close Combat, Darkest Lariat, Double-Edge, Earthquake, Fake Out, Fire Punch, Foul Play, Ice Punch, Iron Head, Knock Off, Seismic Toss, Spark, Stomping Tantrum, Stone Edge, Sucker Punch, Supercell Slam, Throat Chop, Thunder Punch, Upper Hand, Wild Charge, Zen Headbutt
- **Special (13):** Dark Pulse, Electro Shot, Flash Cannon, Focus Blast, Hyper Voice, Psychic, Rising Voltage, Signal Beam, Swift, Thunder, Thunderbolt, Thunderclap, Volt Switch
- **Status (12):** Electrify, Encore, Endure, Minimize [BANNED], Pain Split, Protect, Rest, Sleep Talk, Spotlight, Substitute, Taunt, Thunder Wave

### Terakota

- **Tier:** DM OU
- **Types:** Ground / Grass
- **Abilities:** Grass Pelt / Sap Sipper / Water Absorb (H)
- **Base Stats:** HP 144 / Atk 121 / Def 100 / SpA 70 / SpD 55 / Spe 50 (**BST 540**)
- **Weight:** 550.1 kg
- **Gender:** N
- **Aliases:** `kota`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (22):** Body Press, Body Slam, Brick Break, Dizzy Punch, Drain Punch, Dynamic Punch, Earthquake, Head Smash, Headlong Rush, Heavy Slam, Ice Punch, Iron Head, Knock Off, Petal Blizzard, Power Whip, Rock Slide, Rock Tomb, Smack Down, Smart Strike, Stone Edge, Superpower, Thunder Punch
- **Special (3):** Earth Power, Grass Knot, Leaf Storm
- **Status (15):** Aromatherapy, Bulk Up, Endure, Grassy Terrain, Iron Defense, Leech Seed, Light Screen, Protect, Reflect, Rest, Sleep Talk, Stealth Rock, Substitute, Synthesis, Whirlwind

### Thrash Machine

- **Tier:** DM OU
- **Types:** Fighting / Steel
- **Abilities:** Intrepid Sword / Iron Fist (H)
- **Base Stats:** HP 100 / Atk 120 / Def 95 / SpA 74 / SpD 66 / Spe 95 (**BST 550**)
- **Weight:** 850 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (23):** Aerial Ace, Aqua Cutter, Brick Break, Bullet Punch, Close Combat, Counter, Double-Edge, Drain Punch, Dynamic Punch, Fire Punch, Focus Punch, Headbutt, Ice Punch, Iron Head, Leaf Blade, Mach Punch, Poison Jab, Rock Slide, Sacred Sword, Thrash, Thunder Punch, U-turn, X-Scissor
- **Special (4):** Air Slash, Aura Sphere, Final Gambit, Focus Blast
- **Status (7):** Bulk Up, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute

### Thrash Machine-Duck

- **Tier:** DM OU
- **Types:** Fighting / Water
- **Abilities:** Torrent / Iron Fist (H)
- **Base Stats:** HP 100 / Atk 120 / Def 95 / SpA 74 / SpD 66 / Spe 95 (**BST 550**)
- **Weight:** 850 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (22):** Aerial Ace, Brave Bird, Brick Break, Close Combat, Counter, Double-Edge, Drill Peck, Dynamic Punch, Fire Punch, Focus Punch, Headbutt, Ice Punch, Iron Head, Liquidation, Mach Punch, Poison Jab, Rock Slide, Sucky Punch, Thrash, Thunder Punch, U-turn, Wave Crash
- **Special (4):** Aura Sphere, Final Gambit, Focus Blast, Hydro Pump
- **Status (8):** Aqua Ring, Bulk Up, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute

### Thrash Machine-Flame

- **Tier:** DM OU
- **Types:** Fighting / Fire
- **Abilities:** Flame Body / Iron Fist (H)
- **Base Stats:** HP 100 / Atk 120 / Def 95 / SpA 74 / SpD 66 / Spe 95 (**BST 550**)
- **Weight:** 850 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 34
- **Physical (21):** Aerial Ace, Blaze Kick, Brick Break, Close Combat, Counter, Double-Edge, Drain Punch, Dynamic Punch, Fire Punch, Flame Charge, Flare Blitz, Focus Punch, Headbutt, Ice Punch, Iron Head, Mach Punch, Poison Jab, Rock Slide, Thrash, Thunder Punch, U-turn
- **Special (5):** Aura Sphere, Final Gambit, Fire Blast, Flamethrower, Focus Blast
- **Status (8):** Bulk Up, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Will-O-Wisp

### Thrash Machine-Laser

- **Tier:** DM OU
- **Types:** Fighting / Electric
- **Abilities:** No Guard / Iron Fist (H)
- **Base Stats:** HP 100 / Atk 120 / Def 95 / SpA 74 / SpD 66 / Spe 95 (**BST 550**)
- **Weight:** 850 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (22):** Aerial Ace, Brick Break, Close Combat, Counter, Double-Edge, Drain Punch, Dynamic Punch, Extreme Speed, Fire Punch, Focus Punch, Headbutt, Ice Punch, Iron Head, Mach Punch, Poison Jab, Power-Up Punch, Rock Slide, Supercell Slam, Thrash, Thunder Punch, U-turn, Wild Charge
- **Special (5):** Aura Sphere, Final Gambit, Focus Blast, Thunder, Thunderbolt
- **Status (12):** Agility, Bulk Up, Endure, Focus Energy, Helping Hand, Laser Focus, Lock-On, Protect, Rest, Sleep Talk, Substitute, Thunder Wave

### Titan Spawn

- **Tier:** DM OU
- **Types:** Dark
- **Abilities:** Demoralize / Synchronize (H)
- **Base Stats:** HP 80 / Atk 70 / Def 55 / SpA 155 / SpD 125 / Spe 45 (**BST 530**)
- **Weight:** 3.3 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 35
- **Physical (4):** Night Slash, Phantom Force, Psycho Cut, Pursuit
- **Special (15):** Bug Buzz, Burning Jealousy, Clear Smog, Dark Pulse, Dream Eater, Hyper Beam, Night Shade, Psychic, Psychic Noise, Psyshock, Ruination, Shadow Ball, Sludge Bomb, Sludge Wave, Snarl
- **Status (16):** Calm Mind, Destiny Bond, Disable, Endure, Haze, Memento, Minimize [BANNED], Nightmare, Protect, Recover, Rest, Sleep Talk, Substitute, Teleport, Toxic, Trick Room

### Top Chef

- **Tier:** DM OU
- **Types:** Steel
- **Abilities:** Clear Body / Gluttony / Tangled Feet (H)
- **Base Stats:** HP 95 / Atk 95 / Def 80 / SpA 50 / SpD 75 / Spe 125 (**BST 520**)
- **Weight:** 60 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (14):** Counter, Dig, Drill Run, Gyro Ball, Headbutt, Ice Spinner, Iron Head, Rapid Spin, Rollout, Spin Out, Steamroller, Steel Roller, Triple Axel, U-turn
- **Special (4):** Fire Spin, Flash Cannon, Shock Wave, Thunderbolt
- **Status (16):** Agility, Endure, Fake Tears, Hypnosis, Protect, Quick Guard, Refresh, Rest, Sandstorm, Sleep Talk, Spikes, Substitute, Taunt, Teeter Dance, Whirlwind, Work Up

### Toriel

- **Tier:** DM OU
- **Types:** Fire / Fairy
- **Abilities:** Pyromancy
- **Base Stats:** HP 105 / Atk 70 / Def 75 / SpA 110 / SpD 115 / Spe 85 (**BST 560**)
- **Weight:** 108.8 kg
- **Gender:** F
- **Aliases:** `tori`
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (4):** Fire Punch, Horn Leech, Play Rough, Zen Headbutt
- **Special (19):** Cleansing Flame, Dazzling Gleam, Draining Kiss, Earth Power, Ember, Energy Ball, Fire Pledge, Fire Spin, Flamethrower, Heat Wave, Incinerate, Inferno, Mirror Coat, Moonblast, Mystical Fire, Overheat, Psychic, Psywave, Thunderbolt
- **Status (25):** Calm Mind, Disable, Endure, Haze, Heal Bell, Heal Pulse, Helping Hand, Light Screen, Mist, Misty Terrain, Pain Split, Protect, Quick Guard, Reflect, Refresh, Rest, Safeguard, Sleep Talk, Smokescreen, Substitute, Sunny Day, Tickle, Wide Guard, Will-O-Wisp, Wish

### Trashy

- **Tier:** DM OU
- **Types:** Poison / Steel
- **Abilities:** Stench / Filter (H)
- **Base Stats:** HP 70 / Atk 85 / Def 109 / SpA 84 / SpD 99 / Spe 68 (**BST 515**)
- **Weight:** 19.9 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (6):** Earthquake, Fling, Gunk Shot, Head Smash, Iron Head, Poison Jab
- **Special (10):** Belch, Clear Smog, Dark Pulse, Flash Cannon, Giga Drain, Hex, Hyper Beam, Mud Bomb, Mud Shot, Sludge Bomb
- **Status (14):** Curse, Endure, Haze, Pain Split, Poison Gas, Protect, Rest, Sleep Talk, Spikes, Stealth Rock, Stockpile, Substitute, Toxic, Toxic Spikes

### Tsunderplane

- **Tier:** DM OU
- **Types:** Flying / Normal
- **Abilities:** Wind Rider / Oblivious / Aftermath (H)
- **Base Stats:** HP 88 / Atk 107 / Def 77 / SpA 63 / SpD 75 / Spe 115 (**BST 525**)
- **Weight:** 122 kg
- **Gender:** N
- **Aliases:** `plane`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 43
- **Physical (19):** Acrobatics, Aerial Ace, Brave Bird, Double-Edge, Dual Wingbeat, Endeavor, Explosion, Extreme Speed, Facade, Flame Charge, Flare Blitz, Head Smash, Heat Crash, Iron Head, Quick Attack, Self-Destruct, Steel Wing, U-turn, Wild Charge
- **Special (11):** Air Slash, Charge Beam, Final Gambit, Flash Cannon, Heat Wave, Hurricane, Icy Wind, Ominous Wind, Silver Wind, Steel Beam, Thunderbolt
- **Status (13):** Agility, Autotomize, Defog, Endure, Flatter, Minimize [BANNED], Protect, Rest, Sleep Talk, Substitute, Tailwind, Taunt, Whirlwind

### Undyne

- **Tier:** DM OU
- **Types:** Water / Steel
- **Abilities:** Justified / Dry Skin (H)
- **Base Stats:** HP 110 / Atk 115 / Def 110 / SpA 75 / SpD 85 / Spe 65 (**BST 560**)
- **Weight:** 181.4 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (31):** Aqua Cutter, Aqua Jet, Body Press, Body Slam, Brick Break, Close Combat, Counter, Drain Punch, Ice Punch, Iron Head, Liquidation, Night Slash, Outrage, Poison Jab, Psycho Cut, Pursuit, Retaliate, Revenge, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Rock Wrecker, Slash, Spear Barrage, Spirit Break, Stomping Tantrum, Stone Edge, Thousand Arrows, X-Scissor, Zen Headbutt
- **Special (5):** Chilling Water, Flash Cannon, Hydro Pump, Hyper Voice, Mirror Coat
- **Status (13):** Endure, Iron Defense, Light Screen, Protect, Rain Dance, Reflect, Rest, Roar, Sleep Talk, Substitute, Swords Dance, Taunt, Wide Guard

### Undyne-Mega

- **Tier:** DM OU
- **Types:** Water / Steel
- **Abilities:** Undying Spirit
- **Base Stats:** HP 110 / Atk 135 / Def 140 / SpA 90 / SpD 105 / Spe 80 (**BST 660**)
- **Weight:** 201.4 kg
- **Gender:** F
- **Required Item:** Undynite
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 49
- **Physical (31):** Aqua Cutter, Aqua Jet, Body Press, Body Slam, Brick Break, Close Combat, Counter, Drain Punch, Ice Punch, Iron Head, Liquidation, Night Slash, Outrage, Poison Jab, Psycho Cut, Pursuit, Retaliate, Revenge, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Rock Wrecker, Slash, Spear Barrage, Spirit Break, Stomping Tantrum, Stone Edge, Thousand Arrows, X-Scissor, Zen Headbutt
- **Special (5):** Chilling Water, Flash Cannon, Hydro Pump, Hyper Voice, Mirror Coat
- **Status (13):** Endure, Iron Defense, Light Screen, Protect, Rain Dance, Reflect, Rest, Roar, Sleep Talk, Substitute, Swords Dance, Taunt, Wide Guard

### Virovirokun

- **Tier:** DM OU
- **Types:** Bug / Poison
- **Abilities:** Corrosion / Poison Point / Toxic Debris (H)
- **Base Stats:** HP 99 / Atk 100 / Def 75 / SpA 76 / SpD 70 / Spe 85 (**BST 505**)
- **Weight:** 15 kg
- **Aliases:** `viro`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 42
- **Physical (15):** Covet, Feint, Foul Play, Gunk Shot, Iron Head, Knock Off, Leaf Blade, Leech Life, Megahorn, Poison Jab, Thief, Thunder Punch, U-turn, Wild Charge, X-Scissor
- **Special (8):** Acid Spray, Discharge, Giga Drain, Infestation, Signal Beam, Thunder, Thunderbolt, Venoshock
- **Status (19):** Confuse Ray, Endure, Light Screen, Pain Split, Poison Gas, Protect, Recover, Reflect, Rest, Sleep Talk, Spikes, Spite, Substitute, Swords Dance, Taunt, Thunder Wave, Torment, Toxic, Toxic Spikes

### Vulkin

- **Tier:** DM OU
- **Types:** Fire / Rock
- **Abilities:** Magma Armor / Solar Power / Solid Rock (H)
- **Base Stats:** HP 75 / Atk 104 / Def 64 / SpA 120 / SpD 92 / Spe 55 (**BST 510**)
- **Weight:** 98 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 33
- **Physical (6):** Double-Edge, Earthquake, Endeavor, Play Rough, Rock Slide, Stone Edge
- **Special (16):** Ancient Power, Burn Up, Clear Smog, Earth Power, Eruption, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Lava Plume, Overheat, Power Gem, Scorching Sands, Solar Beam, Thunder, Thunderbolt
- **Status (11):** Endure, Helping Hand, Protect, Rest, Sleep Talk, Smokescreen, Stealth Rock, Substitute, Sunny Day, Tearful Look, Will-O-Wisp

### Watercooler

- **Tier:** DM OU
- **Types:** Water
- **Abilities:** Water Absorb / Water Bubble (H)
- **Base Stats:** HP 70 / Atk 40 / Def 80 / SpA 65 / SpD 55 / Spe 20 (**BST 330**)
- **Weight:** 15.8 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 29
- **Physical (3):** Endeavor, Giga Impact, Liquidation
- **Special (12):** Buble, Chilling Water, Flash Cannon, Focus Blast, Giga Drain, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mirror Coat, Surf, Water Pulse
- **Status (14):** Aqua Ring, Attract, Charm, Confide, Destiny Bond, Endure, Life Dew, Magic Coat, Protect, Rest, Sleep Talk, Soak, Substitute, Taunt

### Werewerewire

- **Tier:** DM OU
- **Types:** Electric / Fighting
- **Abilities:** Volt Absorb / Battery / Quark Drive (H)
- **Base Stats:** HP 110 / Atk 125 / Def 105 / SpA 77 / SpD 75 / Spe 108 (**BST 600**)
- **Weight:** 73.5 kg
- **Pre-evolution:** Werewire (moves merged below)
- **Aliases:** `wire`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 54
- **Physical (21):** Body Slam, Close Combat, Crush Claw, Double-Edge, Dragon Claw, Drain Punch, Earthquake, Endeavor, Facade, Fire Punch, Iron Head, Karate Chop, Knock Off, Plasma Fists, Shadow Claw, Shocking Snare, Supercell Slam, Superpower, Thunder Punch, Upper Hand, Wild Charge
- **Special (14):** Aura Sphere, Charge Beam, Discharge, Electro Ball, Flash Cannon, Focus Blast, Giga Drain, Hyper Beam, Parabolic Charge, Rising Voltage, Shock Wave, Thunder, Thunderbolt, Zap Cannon
- **Status (19):** Agility, Charge, Eerie Impulse, Electric Terrain, Endure, Focus Energy, Helping Hand, Hone Claws, Ion Deluge, Iron Defense, Laser Focus, Protect, Quick Guard, Rest, Screech, Sleep Talk, Substitute, Taunt, Thunder Wave

### Whimsalot

- **Tier:** DM OU
- **Types:** Steel / Flying
- **Abilities:** Battle Armor / Bulletproof (H)
- **Base Stats:** HP 75 / Atk 76 / Def 70 / SpA 115 / SpD 84 / Spe 100 (**BST 520**)
- **Weight:** 95.2 kg
- **Pre-evolution:** Whimsun (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (9):** Acrobatics, Attack Order, Close Combat, Iron Head, Lunge, Night Slash, Sacred Sword, U-turn, Zen Headbutt
- **Special (13):** Air Cutter, Air Slash, Bug Buzz, Dark Pulse, Dazzling Gleam, Echoed Voice, Extrasensory, Flash Cannon, Focus Blast, Hurricane, Hyper Voice, Mirror Coat, Struggle Bug
- **Status (17):** Disable, Endure, Follow Me, Light Screen, Play Nice, Protect, Quiver Dance, Reflect, Rest, Roost, Safeguard, Sleep Talk, Substitute, Swords Dance, Tailwind, Tearful Look, Whirlwind

### White Cloak

- **Tier:** DM OU
- **Types:** Ice / Ghost
- **Abilities:** Ice Body / Snow Cloak / Slush Rush (H)
- **Base Stats:** HP 80 / Atk 122 / Def 70 / SpA 125 / SpD 60 / Spe 78 (**BST 535**)
- **Weight:** 2.2 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 29
- **Physical (8):** Icicle Crash, Icicle Spear, Liquidation, Phantom Force, Play Rough, Poltergeist, Secret Power, Zen Headbutt
- **Special (10):** Blizzard, Chilling Water, Dark Pulse, Dazzling Gleam, Hidden Power, Ice Beam, Icy Wind, Night Shade, Psychic, Shadow Ball
- **Status (11):** Calm Mind, Confuse Ray, Curse, Endure, Follow Me, Protect, Rest, Sleep Talk, Snowscape, Substitute, Swords Dance

### Wicabel

- **Tier:** DM OU
- **Types:** Normal / Steel
- **Abilities:** Reverberate / Levitate (H)
- **Base Stats:** HP 92 / Atk 83 / Def 55 / SpA 115 / SpD 90 / Spe 85 (**BST 520**)
- **Weight:** 37.2 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (4):** Iron Head, Play Rough, Shadow Punch, Zen Headbutt
- **Special (13):** Bell Chime, Echoed Voice, Expanding Force, Flash Cannon, Hex, Hyper Voice, Misty Explosion, Moonblast, Psychic, Psychic Noise, Psyshock, Round, Shadow Ball
- **Status (23):** Calm Mind, Charm, Confuse Ray, Disable, Endure, Heal Bell, Healing Wish, Hypnosis, Light Screen, Magic Room, Misty Terrain, Pain Split, Perish Song, Protect, Reflect, Rest, Safeguard, Skill Swap, Sleep Talk, Substitute, Thunder Wave, Trick Room, Wish

### Winglade

- **Tier:** DM OU
- **Types:** Steel / Flying
- **Abilities:** Light Metal / Sharpness (H)
- **Base Stats:** HP 95 / Atk 100 / Def 120 / SpA 68 / SpD 72 / Spe 65 (**BST 520**)
- **Weight:** 55 kg
- **Aliases:** `bettercorv`, `bettercorviknight`, `corviknightbutbetter`
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 37
- **Physical (19):** Aerial Ace, Aqua Cutter, Drill Peck, Dual Wingbeat, Facade, Fly, Ice Spinner, Iron Head, Leaf Blade, Night Slash, Pluck, Psycho Cut, Rapid Spin, Sacred Sword, Slash, Smart Strike, U-turn, Wing Attack, X-Scissor
- **Special (6):** Air Cutter, Air Slash, Dark Pulse, Flash Cannon, Hurricane, Octazooka
- **Status (12):** Autotomize, Defog, Endure, Iron Defense, Metal Sound, Protect, Rest, Roost, Sleep Talk, Substitute, Swords Dance, Tailwind

### Woshua

- **Tier:** DM OU
- **Types:** Water
- **Abilities:** Clear Body / Rain Dish (H)
- **Base Stats:** HP 84 / Atk 70 / Def 95 / SpA 101 / SpD 90 / Spe 65 (**BST 505**)
- **Weight:** 55 kg
- **Gender:** M
- **Aliases:** `wosh`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 37
- **Physical (8):** Aqua Tail, Dive, Endeavor, Flip Turn, Ice Spinner, Liquidation, Play Rough, Waterfall
- **Special (12):** Brine, Clear Smog, Dazzling Gleam, Energy Ball, Hydro Pump, Ice Beam, Icy Wind, Scald, Surf, Water Pulse, Weather Ball, Whirlpool
- **Status (17):** Defog, Endure, Flash, Haze, Light Screen, Magic Coat, Protect, Purify, Rain Dance, Reflect, Rest, Shell Smash, Sleep Talk, Soak, Substitute, Tidy Up, Wish

### Yellow

- **Tier:** DM OU
- **Types:** Fighting / Steel
- **Abilities:** Sharpshooter
- **Base Stats:** HP 80 / Atk 75 / Def 75 / SpA 125 / SpD 70 / Spe 95 (**BST 520**)
- **Weight:** 72.5 kg
- **Gender:** M
- **Aliases:** `friendinsideme`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (6):** Bullet Seed, Dig, Magnet Bomb, Rock Blast, Seed Bomb, Superpower
- **Special (23):** Aura Sphere, Dark Pulse, Dragon Pulse, Electro Ball, Energy Ball, Flash Cannon, Focus Blast, Hyper Beam, Ice Beam, Leaf Storm, Mud Bomb, Petal Dance, Pollen Puff, Power Gem, Shadow Ball, Sludge Bomb, Steel Beam, Steely Shot, Thunderbolt, Vacuum Wave, Volt Switch, Weather Ball, Zap Cannon
- **Status (10):** Endure, Focus Energy, Grassy Terrain, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Wide Guard, Work Up

### Zapper

- **Tier:** DM OU
- **Types:** Electric
- **Abilities:** Static / Infiltrator (H)
- **Base Stats:** HP 111 / Atk 132 / Def 80 / SpA 65 / SpD 72 / Spe 60 (**BST 520**)
- **Weight:** 95 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (21):** Bounce, Bulldoze, Circle Throw, Close Combat, Drain Punch, Earthquake, Fake Out, Force Palm, Ice Punch, Knock Off, Low Kick, Mach Punch, Play Rough, Rock Slide, Seismic Toss, Stomping Tantrum, Stone Edge, Storm Throw, Supercell Slam, Throat Chop, Thunder Punch
- **Special (3):** Focus Blast, Thunderbolt, Volt Switch
- **Status (12):** Belly Drum, Bulk Up, Electric Terrain, Endure, Gravity, Iron Defense, Protect, Rest, Sleep Talk, Substitute, Thunder Wave, Whirlwind

### C. Round

- **Tier:** DM NFE
- **Types:** Normal
- **Abilities:** Run Away / Anticipation / Rattled (H)
- **Base Stats:** HP 40 / Atk 30 / Def 40 / SpA 20 / SpD 40 / Spe 65 (**BST 235**)
- **Weight:** 9 kg
- **Gender:** N
- **Evolves into:** K. Round
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 12
- **Physical (6):** Astonish, Endeavor, Flail, Headbutt, Rollout, U-turn
- **Special (1):** Round
- **Status (5):** Endure, Protect, Rest, Sleep Talk, Substitute

### Froggit

- **Tier:** DM NFE
- **Types:** Normal
- **Abilities:** Anticipation / Quick Feet (H)
- **Base Stats:** HP 50 / Atk 85 / Def 40 / SpA 35 / SpD 40 / Spe 70 (**BST 320**)
- **Weight:** 25 kg
- **Evolves into:** Final Froggit
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 21
- **Physical (10):** Aqua Jet, Bounce, Dig, Double-Edge, Ice Spinner, Lick, Return, Tackle, Trailblaze, U-turn
- **Special (5):** Chilling Water, Hyper Voice, Icy Wind, Surf, Water Gun
- **Status (6):** Endure, Protect, Rest, Sleep Talk, Substitute, Work Up

### Hathy

- **Tier:** DM NFE
- **Types:** Fairy
- **Abilities:** Healer / Friend Guard / Regenerator (H)
- **Base Stats:** HP 100 / Atk 45 / Def 25 / SpA 70 / SpD 80 / Spe 50 (**BST 370**)
- **Weight:** 43 kg
- **Gender:** F
- **Evolves into:** Head Hathy
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (3):** Heart Stamp, Play Rough, Zen Headbutt
- **Special (8):** Alluring Voice, Dazzling Gleam, Draining Kiss, Giga Drain, Moonblast, Psychic, Psyshock, Psywave
- **Status (28):** Ally Switch, Attract, Calm Mind, Charm, Endure, Heal Bell, Heal Pulse, Helping Hand, Hypnosis, Light Screen, Lovely Kiss, Magic Coat, Magic Room, Misty Terrain, Protect, Quick Guard, Recover, Reflect, Refresh, Rest, Safeguard, Sleep Talk, Substitute, Thunder Wave, Trick Room, Wide Guard, Wish, Wonder Room

### Jigsawry

- **Tier:** DM NFE
- **Types:** Normal
- **Abilities:** Quick Feet / Technician / Normalize (H)
- **Base Stats:** HP 60 / Atk 75 / Def 60 / SpA 55 / SpD 50 / Spe 70 (**BST 370**)
- **Weight:** 35 kg
- **Gender:** M
- **Evolves into:** Jigsaw Joe
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 32
- **Physical (17):** Aerial Ace, Astonish, Body Slam, Covet, Double Hit, Double Kick, Endeavor, Facade, Fake Out, Fling, Headbutt, Karate Chop, Play Rough, Quick Attack, Sucker Punch, Trailblaze, U-turn
- **Special (3):** Echoed Voice, Hyper Voice, Swift
- **Status (12):** Agility, Ally Switch, Baby-Doll Eyes, Encore, Endure, Fake Tears, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Work Up

### Loox

- **Tier:** DM NFE
- **Types:** Normal
- **Abilities:** Defiant / Strong Jaw (H)
- **Base Stats:** HP 60 / Atk 70 / Def 40 / SpA 45 / SpD 30 / Spe 75 (**BST 320**)
- **Weight:** 35 kg
- **Evolves into:** Astigmatism
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 31
- **Physical (18):** Bite, Body Slam, Brick Break, Chip Away, Crunch, Double-Edge, Fire Fang, Ice Fang, Knock Off, Megahorn, Play Rough, Superpower, Take Down, Thief, Thrash, Throat Chop, Thunder Fang, Zen Headbutt
- **Special (0):** None
- **Status (13):** Baby-Doll Eyes, Endure, Hypnosis, Mean Look, Miracle Eye, Protect, Rest, Sleep Talk, Spite, Substitute, Taunt, Tearful Look, Torment

### Maus-Delta

- **Tier:** DM NFE
- **Types:** Ground / Electric
- **Abilities:** Rattled / Electric Surge / Trace (H)
- **Base Stats:** HP 65 / Atk 75 / Def 60 / SpA 50 / SpD 60 / Spe 80 (**BST 390**)
- **Weight:** 2.2 kg
- **Evolves into:** Mauswheel
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 21
- **Physical (8):** Bite, Bug Bite, Bulldoze, Crunch, Dig, Spark, U-turn, Wild Charge
- **Special (4):** Earth Power, Signal Beam, Thunderbolt, Volt Switch
- **Status (9):** Endure, Flash, Follow Me, Protect, Rest, Sleep Talk, Substitute, Tail Whip, Thunder Wave

### Migosp

- **Tier:** DM NFE
- **Types:** Bug
- **Abilities:** Swarm / Prankster (H)
- **Base Stats:** HP 50 / Atk 65 / Def 40 / SpA 50 / SpD 45 / Spe 50 (**BST 300**)
- **Weight:** 12 kg
- **Evolves into:** Migospel
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 24
- **Physical (10):** Acrobatics, Attack Order, Bite, Bug Bite, Crunch, Leech Life, Lunge, Play Rough, Skitter Smack, Thunder Fang
- **Special (2):** Bug Buzz, Silver Wind
- **Status (12):** Agility, Disable, Encore, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Swords Dance, Taunt, Torment

### Mizzle

- **Tier:** DM NFE
- **Types:** Water / Fairy
- **Abilities:** Hydration / Liquid Voice / Misty Surge (H)
- **Base Stats:** HP 60 / Atk 50 / Def 65 / SpA 85 / SpD 85 / Spe 50 (**BST 395**)
- **Weight:** 0.5 kg
- **Gender:** F
- **Evolves into:** Miss Mizzle
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 36
- **Physical (2):** Flip Turn, Liquidation
- **Special (16):** Alluring Voice, Disarming Voice, Draining Kiss, Echoed Voice, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Psychic, Psychic Noise, Scald, Surf, Uproar, Water Pledge, Whirlpool
- **Status (18):** Amnesia, Aqua Ring, Baby-Doll Eyes, Calm Mind, Charm, Endure, Flatter, Life Dew, Miracle Eye, Misty Terrain, Play Nice, Protect, Rain Dance, Rest, Sing, Sleep Talk, Substitute, Yawn

### Moldsmal

- **Tier:** DM NFE
- **Types:** Water / Grass
- **Abilities:** Gooey / Sticky Hold (H)
- **Base Stats:** HP 65 / Atk 35 / Def 45 / SpA 75 / SpD 50 / Spe 40 (**BST 310**)
- **Weight:** 15 kg
- **Evolves into:** Moldbygg, Moldessa
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 20
- **Physical (1):** Power Whip
- **Special (11):** Clear Smog, Earth Power, Energy Ball, Giga Drain, Hydro Pump, Scald, Sludge Bomb, Sludge Wave, Solar Beam, Surf, Venoshock
- **Status (8):** Endure, Protect, Rest, Sleep Powder, Sleep Talk, Stun Spore, Substitute, Toxic

### Plugperson

- **Tier:** DM NFE
- **Types:** Electric
- **Abilities:** Volt Absorb / Battery / Quark Drive (H)
- **Base Stats:** HP 65 / Atk 50 / Def 45 / SpA 30 / SpD 45 / Spe 35 (**BST 270**)
- **Weight:** 18.1 kg
- **Evolves into:** Werewire
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 22
- **Physical (6):** Endeavor, Facade, Karate Chop, Knock Off, Thunder Punch, Wild Charge
- **Special (6):** Charge Beam, Electro Ball, Giga Drain, Shock Wave, Thunder, Thunderbolt
- **Status (10):** Charge, Electric Terrain, Endure, Helping Hand, Ion Deluge, Protect, Rest, Sleep Talk, Substitute, Thunder Wave

### Ponman

- **Tier:** DM NFE
- **Types:** Normal
- **Abilities:** Keen Eye / Own Tempo (H)
- **Base Stats:** HP 80 / Atk 60 / Def 50 / SpA 60 / SpD 50 / Spe 70 (**BST 370**)
- **Weight:** 33.5 kg
- **Evolves into:** Mr. Elegance, Mr. Society
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 20
- **Physical (6):** Giga Impact, Headbutt, Knock Off, Rock Blast, Take Down, Zen Headbutt
- **Special (5):** Aura Sphere, Confusion, Power Gem, Round, Swift
- **Status (9):** Endure, Miracle Eye, Power Swap, Power Trick, Protect, Rest, Sleep Talk, Substitute, Yawn

### Rudinn

- **Tier:** DM NFE
- **Types:** Rock
- **Abilities:** Sturdy / Truant / Magic Bounce (H)
- **Base Stats:** HP 60 / Atk 80 / Def 75 / SpA 25 / SpD 70 / Spe 60 (**BST 370**)
- **Weight:** 79.7 kg
- **Evolves into:** Rudinn Ranger
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 26
- **Physical (9):** Endeavor, Knock Off, Rock Blast, Rock Slide, Rock Tomb, Slash, Smack Down, Stone Edge, Zen Headbutt
- **Special (4):** Air Slash, Dazzling Gleam, Flash Cannon, Power Gem
- **Status (13):** Endure, Flash, Light Screen, Magic Coat, Protect, Reflect, Rest, Sandstorm, Sleep Talk, Spikes, Stealth Rock, Substitute, Taunt

### Swatchling

- **Tier:** DM NFE
- **Types:** Fairy
- **Abilities:** Protean / Color Change / Prism Armor (H)
- **Base Stats:** HP 70 / Atk 55 / Def 60 / SpA 90 / SpD 65 / Spe 55 (**BST 395**)
- **Weight:** 63.5 kg
- **Evolves into:** Swatch
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 40
- **Physical (6):** Flame Charge, Order Up, Play Rough, Pluck, Wing Attack, Zen Headbutt
- **Special (11):** Air Slash, Dazzling Gleam, Energy Ball, Flamethrower, Hurricane, Ice Beam, Icy Wind, Mirror Coat, Psychic, Psyshock, Thunderbolt
- **Status (23):** Calm Mind, Camouflage, Charm, Conversion, Defog, Electric Terrain, Endure, Flash, Grassy Terrain, Light Screen, Magic Coat, Mirror Move, Misty Terrain, Protect, Psychic Terrain, Recycle, Reflect, Reflect Type, Refresh, Rest, Roost, Sleep Talk, Substitute

### Tasque

- **Tier:** DM NFE
- **Types:** Fairy
- **Abilities:** Cute Charm / Insomnia / Clear Body (H)
- **Base Stats:** HP 70 / Atk 75 / Def 65 / SpA 50 / SpD 60 / Spe 75 (**BST 395**)
- **Weight:** 6.8 kg
- **Evolves into:** Tasque Manager
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (7):** Fake Out, Fury Swipes, Iron Head, Night Slash, Play Rough, Return, Spark
- **Special (7):** Alluring Voice, Dazzling Gleam, Draining Kiss, Echoed Voice, Flash Cannon, Hyper Voice, Moonblast
- **Status (16):** Agility, Baby-Doll Eyes, Calm Mind, Charge, Copycat, Electric Terrain, Endure, Magic Coat, Misty Terrain, Play Nice, Protect, Rest, Safeguard, Sing, Sleep Talk, Substitute

### Vegetoid

- **Tier:** DM NFE
- **Types:** Grass
- **Abilities:** Chlorophyll / Harvest / Leaf Guard (H)
- **Base Stats:** HP 40 / Atk 45 / Def 50 / SpA 65 / SpD 60 / Spe 50 (**BST 310**)
- **Weight:** 13.6 kg
- **Evolves into:** Parsnik
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 27
- **Physical (7):** Bite, Bullet Seed, Crunch, Dig, Earthquake, Seed Bomb, Trailblaze
- **Special (8):** Earth Power, Energy Ball, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Pollen Puff, Weather Ball
- **Status (12):** Cotton Spore, Endure, Growth, Leech Seed, Protect, Rest, Sleep Talk, Spite, Stun Spore, Substitute, Synthesis, Toxic

### Werewire

- **Tier:** DM NFE
- **Types:** Electric
- **Abilities:** Volt Absorb / Battery / Quark Drive (H)
- **Base Stats:** HP 90 / Atk 89 / Def 70 / SpA 51 / SpD 55 / Spe 75 (**BST 430**)
- **Weight:** 55 kg
- **Pre-evolution:** Plugperson (moves merged below)
- **Evolves into:** Werewerewire
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 39
- **Physical (13):** Body Slam, Close Combat, Double-Edge, Dragon Claw, Drain Punch, Endeavor, Facade, Iron Head, Karate Chop, Knock Off, Superpower, Thunder Punch, Wild Charge
- **Special (10):** Charge Beam, Discharge, Electro Ball, Flash Cannon, Giga Drain, Hyper Beam, Rising Voltage, Shock Wave, Thunder, Thunderbolt
- **Status (16):** Agility, Charge, Eerie Impulse, Electric Terrain, Endure, Helping Hand, Hone Claws, Ion Deluge, Iron Defense, Protect, Rest, Screech, Sleep Talk, Substitute, Taunt, Thunder Wave

### Whimsun

- **Tier:** DM NFE
- **Types:** Normal / Flying
- **Abilities:** Wimp Out / Rattled (H)
- **Base Stats:** HP 35 / Atk 50 / Def 30 / SpA 80 / SpD 45 / Spe 80 (**BST 320**)
- **Weight:** 1 kg
- **Evolves into:** Whimsalot
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 16
- **Physical (2):** Lunge, U-turn
- **Special (7):** Air Cutter, Air Slash, Bug Buzz, Dazzling Gleam, Echoed Voice, Hurricane, Struggle Bug
- **Status (7):** Endure, Play Nice, Protect, Rest, Sleep Talk, Substitute, Tearful Look

## 7. Sample Sets Status (26/173 Entries Covered, 31 Total Sets)

### Legal Non-Mega / Non-Battle-Only Species Currently Missing Sample Sets (146)

- **Aaron** (DM OU, Water/Fighting, Stamina / Swift Swim (H), Spe 65)
- **Abberant** (DM OU, Bug/Steel, Dauntless Shield / Stalwart (H), Spe 85)
- **Aerokota-Shielded** (DM OU, Ground/Fighting, Floral Ambush, Spe 20)
- **Alphys** (DM OU, Electric/Dragon, Analytic, Spe 75)
- **Ambyu-Lance** (DM OU, Fighting, Antivirus / Regenerator / Immunity (H), Spe 80)
- **Aqua** (DM OU, Dark/Fairy, Swordplay, Spe 111)
- **Astigmatism** (DM OU, Normal/Psychic, Defiant / Strong Jaw (H), Spe 100)
- **Balthizard** (DM OU, Fire/Dragon, Flame Body / White Smoke / Neutralizing Gas (H), Spe 50)
- **Berdly** (DM OU, Psychic/Flying, Insomnia / Rivalry / Neuroforce (H), Spe 110)
- **Bibliox** (DM OU, Grass/Psychic, Magic Guard / Magician (H), Spe 115)
- **Big Mouth** (DM OU, Dragon/Poison, Big Chomp, Spe 62)
- **Bloxer** (DM OU, Fighting, Iron Fist / Contrary (H), Spe 90)
- **Blue** (DM OU, Water/Fairy, Loving Dances, Spe 105)
- **Cap'n** (DM OU, Electric, Galvanize / Soundproof / Surge Surfer (H), Spe 85)
- **Carol** (DM OU, Ice/Dark, Cold Gaze, Spe 60)
- **Cat Mike** (DM OU, Normal/Fairy, Technician / Tinted Lens (H), Spe 108)
- **Chaos King** (DM OU, Dark/Steel, Intimidate / Supreme Overlord (H), Spe 45)
- **Charles** (DM OU, Ground/Steel, Competitive, Spe 106)
- **Charles-Pancake** (DM OU, Ground/Fairy, Sap Sipper, Spe 110)
- **Chilldrake** (DM OU, Ice/Dragon, Competitive / Moody (H), Spe 90)
- **Clover** (DM OU, Dragon, Intimidate / Cloud Nine / Super Luck (H), Spe 77)
- **Cowboy Mike** (DM OU, Normal/Fighting, Technician / Quick Draw (H), Spe 65)
- **Crystal** (DM OU, Ice/Grass, Amalgamation, Spe 105)
- **Cuptain** (DM OU, Normal, Water Absorb / Steadfast (H), Spe 140)
- **Dogamy** (DM OU, Normal/Fighting, Guard Dog / Dog Marriage (Dogamy) (H), Spe 75)
- **Dogaressa** (DM OU, Normal/Fighting, Guard Dog / Dog Marriage (Dogaressa) (H), Spe 110)
- **Doggo** (DM OU, Normal/Dark, Guard Dog / Stakeout (H), Spe 91)
- **Elnina** (DM OU, Water, Drizzle / Storm Drain (H), Spe 70)
- **Endogeny** (DM OU, Normal/Ghost, Amalgamation, Spe 83)
- **Final Froggit** (DM OU, Normal/Water, Intimidate / Quick Feet (H), Spe 109)
- **Floradinn** (DM OU, Grass/Poison, Flower Veil / Iron Barbs (H), Spe 75)
- **Flowey** (DM OU, Grass/Dark, Pressure, Spe 90)
- **Flowey-Mega** (DM OU, Grass/Dark, Soul Drain, Spe 66)
- **Fuku Fire** (DM OU, Fire/Normal, Flame Body / Flame Phase (H), Spe 101)
- **Gerson** (DM OU, Ground, Shell Armor / Justified (H), Spe 45)
- **Gerson-Mega** (DM OU, Ground/Steel, Mold Breaker, Spe 120)
- **Glyde** (DM OU, Flying, Aerilate, Spe 130)
- **Greater Dog** (DM OU, Normal/Steel, Guard Dog / Guts (H), Spe 40)
- **Green** (DM OU, Grass/Steel, Fast Food, Spe 75)
- **Guei** (DM OU, Ghost/Fire, Flash Fire / Cursed Body / Wandering Spirit (H), Spe 90)
- **Gyftrot** (DM OU, Grass/Ice, Ice Body / Unburden (H), Spe 90)
- **Hacker** (DM OU, Dark/Electric, Infiltrator, Spe 121)
- **Harpy** (DM OU, Dragon/Flying, Wind Rider / Air Lock (H), Spe 110)
- **Head Hathy** (DM OU, Fairy, Healer / Friend Guard / Regenerator (H), Spe 65)
- **Ice Cap** (DM OU, Ice, Ice Body / Refrigerate (H), Spe 95)
- **Ice Wolf** (DM OU, Ice/Fighting, Thick Fat / Sheer Force (H), Spe 65)
- **Jackenstein** (DM OU, Grass/Ghost, YOUR TAKING TOO LONG, Spe 75)
- **Jerry** (DM OU, Normal, Unaware, Spe 43)
- **Jevil** (DM OU, Ghost/Fairy, Sniper / Cursed Body / Moody (H), Spe 100)
- **Jigsaw Joe** (DM OU, Normal, Quick Feet / Technician / Normalize (H), Spe 100)
- **K_K** (DM OU, Electric, Galvanize / Soundproof / Surge Surfer (H), Spe 55)
- **K. Round** (DM OU, Normal/Fighting, Inner Focus / Oblivious / Hustle (H), Spe 50)
- **King of Diamonds** (DM OU, Rock, Magic Bounce / Sturdy / Supreme Overlord (H), Spe 45)
- **Knight Knight** (DM OU, Psychic/Steel, Comatose, Spe 45)
- **Kris** (DM OU, Dark/Fighting, Sharpness / Soul-Heart (H), Spe 105)
- **Lancer** (DM OU, Dark, Prankster / Adaptability / Limber (H), Spe 112)
- **Lanino** (DM OU, Fire, Drought / Flash Fire (H), Spe 70)
- **Leafling** (DM OU, Grass/Flying, Wind Rider / Unburden (H), Spe 135)
- **Lemon Bread** (DM OU, Water/Dark, Amalgamation, Spe 70)
- **Lesser Dog** (DM OU, Normal/Fairy, Guard Dog / Long Reach (H), Spe 120)
- **Mantidance** (DM OU, Bug/Fairy, Floral Symbiont / Dancer / Tinted Lens (H), Spe 104)
- **Mauswheel** (DM OU, Ground/Electric, Speed Boost / Electric Surge / Trace (H), Spe 115)
- **Memoryhead** (DM OU, Dark/Poison, Amalgamation, Spe 98)
- **Mettaton** (DM OU, Electric/Steel, Full Metal Body, Spe 70)
- **Mettaton-Mega-X** (DM OU, Electric/Steel, Dancer, Spe 95)
- **Mettaton-Mega-Y** (DM OU, Electric/Fire, Aftermath, Spe 120)
- **Migospel** (DM OU, Bug/Fairy, Swarm / Prankster (H), Spe 95)
- **Miss Mizzle** (DM OU, Water/Fairy, Hydration / Liquid Voice / Misty Surge (H), Spe 55)
- **Moldessa** (DM OU, Water/Grass, Gooey / Sticky Hold (H), Spe 71)
- **Motormouth Mike** (DM OU, Normal/Steel, Technician / Competitive (H), Spe 105)
- **Mr. Elegance** (DM OU, Normal/Fighting, Own Tempo / Scrappy (H), Spe 95)
- **Mr. Society** (DM OU, Normal/Psychic, Own Tempo / Analytic (H), Spe 60)
- **Mr. Sunshine** (DM OU, Fire/Psychic, Protosynthesis / Strong Jaw (H), Spe 104)
- **Muffet** (DM OU, Bug/Poison, Toxic Chain / Compound Eyes / Arena Trap (H), Spe 110)
- **Napstablook** (DM OU, Ghost, Ghostly Groove, Spe 75)
- **Netskie** (DM OU, Grass/Fairy, Illusion, Spe 107)
- **Noelle** (DM OU, Ice/Fairy, Snow Warning / Refrigerate / Rattled (H), Spe 85)
- **Nubert** (DM OU, Ground, Huge Power, Spe 50)
- **Onionsan** (DM OU, Water, Water Compaction / Suction Cups / Stench (H), Spe 55)
- **Orange** (DM OU, Normal/Fighting, Full Belly, Spe 115)
- **Organikk** (DM OU, Rock/Psychic, Soundproof / Psychic Surge (H), Spe 91)
- **Parsnik** (DM OU, Grass/Rock, Chlorophyll / Harvest / Unnerve (H), Spe 80)
- **Pink** (DM OU, Psychic/Fairy, Split Personality, Spe 104)
- **Pipis** (DM OU, Water, Aftermath / Unaware (H), Spe 1)
- **Pippins** (DM OU, Normal/Rock, Serene Grace / Super Luck / Moody (H), Spe 90)
- **Poppup** (DM OU, Bug/Water, Emergency Exit / Static / Prankster (H), Spe 65)
- **Pyrope** (DM OU, Fire/Ground, Flash Fire / Sand Rush (H), Spe 85)
- **Rabbick** (DM OU, Ground/Poison, Liquid Ooze / Poison Touch / Earth Eater (H), Spe 45)
- **Ralsei-Hatted** (Forme, Dark/Fairy, Hospitality / Dark Aura (H), Spe 75)
- **Ramb** (DM OU, Electric/Normal, Lightning Rod / Electromorphosis / Power Spot (H), Spe 75)
- **Reaper Bird** (DM OU, Ghost/Flying, Amalgamation, Spe 103)
- **Ribbick** (DM OU, Ground/Water, Liquid Ooze / Hydration / Sand Stream (H), Spe 45)
- **Rouxls Kaard** (DM OU, Psychic, Maketh the Rules, Spe 80)
- **Rouxls Kaard-Mega** (DM OU, Psychic/Water, Maketh the Rules, Spe 100)
- **Royal Guard 2** (DM OU, Steel/Dragon, Weak Armor, Spe 78)
- **Rudinn Ranger** (DM OU, Rock, Sturdy / Long Reach / Magic Bounce (H), Spe 75)
- **Seam** (DM OU, Ghost/Dark, Frisk / Fluffy / Shadow Tag (H), Spe 65)
- **Shadow Mantle** (DM OU, Dark/Fire, Shadow Shield, Spe 110)
- **Shadowguy** (DM OU, Normal, Punk Rock, Spe 70)
- **Sheary** (DM OU, Grass, Sharpness / Iron Barbs / Dancer (H), Spe 100)
- **Shi** (DM OU, Ground/Fighting, Intimidate / Scrappy (H), Spe 30)
- **Shinobeetle** (DM OU, Bug/Fighting, Skill Link / Infiltrator / Mold Breaker (H), Spe 83)
- **Shuttah** (DM OU, Fairy/Electric, Keen Eye / Pixilate (H), Spe 100)
- **Shyren** (DM OU, Water/Ghost, Liquid Voice / Telepathy / Costar (H), Spe 70)
- **Snowdrake** (DM OU, Ice/Dragon, Ice Body / Ice Scales (H), Spe 64)
- **Sound of Justice** (DM OU, Rock/Ghost, Pressure / Demoralize (H), Spe 99)
- **Spamton** (DM OU, Dark/Electric, Opportunist / Stench (H), Spe 97)
- **Spamton-Mega** (DM OU, Dark/Electric, Mega Launcher, Spe 50)
- **Starwalker** (DM OU, Normal, Anger Point / Dazzling (H), Spe 80)
- **Swatch** (DM OU, Fairy/Flying, Color Change / Protean / Prism Armor (H), Spe 70)
- **Sweet** (DM OU, Electric, Galvanize / Soundproof / Surge Surfer (H), Spe 120)
- **Tasque Manager** (DM OU, Fairy/Fighting, Cute Charm / Screen Cleaner / Clear Body (H), Spe 95)
- **Temmie** (DM OU, Fairy, Tem Outta Tem, Spe 114)
- **Tenna** (DM OU, Electric, Transistor, Spe 100)
- **Terakota** (DM OU, Ground/Grass, Grass Pelt / Sap Sipper / Water Absorb (H), Spe 50)
- **Thrash Machine** (DM OU, Fighting/Steel, Intrepid Sword / Iron Fist (H), Spe 95)
- **Thrash Machine-Duck** (DM OU, Fighting/Water, Torrent / Iron Fist (H), Spe 95)
- **Thrash Machine-Laser** (DM OU, Fighting/Electric, No Guard / Iron Fist (H), Spe 95)
- **Top Chef** (DM OU, Steel, Clear Body / Gluttony / Tangled Feet (H), Spe 125)
- **Trashy** (DM OU, Poison/Steel, Stench / Filter (H), Spe 68)
- **Tsunderplane** (DM OU, Flying/Normal, Wind Rider / Oblivious / Aftermath (H), Spe 115)
- **Virovirokun** (DM OU, Bug/Poison, Corrosion / Poison Point / Toxic Debris (H), Spe 85)
- **Vulkin** (DM OU, Fire/Rock, Magma Armor / Solar Power / Solid Rock (H), Spe 55)
- **Werewerewire** (DM OU, Electric/Fighting, Volt Absorb / Battery / Quark Drive (H), Spe 108)
- **Whimsalot** (DM OU, Steel/Flying, Battle Armor / Bulletproof (H), Spe 100)
- **White Cloak** (DM OU, Ice/Ghost, Ice Body / Snow Cloak / Slush Rush (H), Spe 78)
- **Woshua** (DM OU, Water, Clear Body / Rain Dish (H), Spe 65)
- **Yellow** (DM OU, Fighting/Steel, Sharpshooter, Spe 95)
- **Zapper** (DM OU, Electric, Static / Infiltrator (H), Spe 60)
- **C. Round** (DM NFE, Normal, Run Away / Anticipation / Rattled (H), Spe 65)
- **Froggit** (DM NFE, Normal, Anticipation / Quick Feet (H), Spe 70)
- **Hathy** (DM NFE, Fairy, Healer / Friend Guard / Regenerator (H), Spe 50)
- **Jigsawry** (DM NFE, Normal, Quick Feet / Technician / Normalize (H), Spe 70)
- **Loox** (DM NFE, Normal, Defiant / Strong Jaw (H), Spe 75)
- **Maus-Delta** (DM NFE, Ground/Electric, Rattled / Electric Surge / Trace (H), Spe 80)
- **Migosp** (DM NFE, Bug, Swarm / Prankster (H), Spe 50)
- **Mizzle** (DM NFE, Water/Fairy, Hydration / Liquid Voice / Misty Surge (H), Spe 50)
- **Moldsmal** (DM NFE, Water/Grass, Gooey / Sticky Hold (H), Spe 40)
- **Plugperson** (DM NFE, Electric, Volt Absorb / Battery / Quark Drive (H), Spe 35)
- **Ponman** (DM NFE, Normal, Keen Eye / Own Tempo (H), Spe 70)
- **Rudinn** (DM NFE, Rock, Sturdy / Truant / Magic Bounce (H), Spe 60)
- **Swatchling** (DM NFE, Fairy, Protean / Color Change / Prism Armor (H), Spe 55)
- **Tasque** (DM NFE, Fairy, Cute Charm / Insomnia / Clear Body (H), Spe 75)
- **Vegetoid** (DM NFE, Grass, Chlorophyll / Harvest / Leaf Guard (H), Spe 50)
- **Werewire** (DM NFE, Electric, Volt Absorb / Battery / Quark Drive (H), Spe 75)
- **Whimsun** (DM NFE, Normal/Flying, Wimp Out / Rattled (H), Spe 80)

### Existing Sample Sets (31 Sets Across 26 Species)

```text
# Aerokota — Sample #4 @ Leftovers
Aerokota @ Leftovers
Ability: Floral Ambush
EVs: 252 HP / 252 Atk / 4 SpD
Adamant Nature
- Stealth Rock
- Bramble Arrow
- Thousand Arrows
- Triple Arrows

# Asgore — Sample #2 @ Heavy-Duty Boots
Asgore @ Heavy-Duty Boots
Ability: Grassy Surge
EVs: 88 HP / 252 Def / 168 Spe
Adamant Nature
- Flaming Trident
- Horn Leech
- Play Rough
- High Horsepower

# Flowery — Sample #2 @ Choice Band
Flowery @ Choice Band
Ability: Blossom Boost
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Jarona
- Close Combat
- Zen Headbutt
- Extreme Speed

# Friend — Sample #5 @ Life Orb
Friend @ Life Orb
Ability: Shadowing Bite
EVs: 252 HP / 252 Atk / 4 SpD
Brave Nature
IVs: 0 Spe
- Psychic Fangs
- Fire Fang
- Thunder Fang
- Hone Claws

# Grillby — Sample #4 @ Heavy-Duty Boots
Grillby @ Heavy-Duty Boots
Ability: Triage
EVs: 248 HP / 252 Def / 8 SpA
Bold Nature
IVs: 0 Atk
- Calm Mind
- Draining Flare
- Scald
- Will-O-Wisp

# Kawkaw — Sample #1 @ Heavy-Duty Boots
Kawkaw @ Heavy-Duty Boots
Ability: Gale Wings
EVs: 252 HP / 252 Def / 4 SpD
Bold Nature
- Hurricane
- Defog
- Roost
- U-turn

# Mad Dummy — Sample #1 @ Ghostium Z
Mad Dummy @ Ghostium Z
Ability: Fury
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Poltergeist
- Close Combat
- Shadow Sneak
- Swords Dance

# Mad Dummy — Sample #4 @ Ghostium Z
Mad Dummy @ Ghostium Z
Ability: Fury
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Swords Dance
- Poltergeist
- Close Combat
- Shadow Sneak

# Madjick — Sample #5 @ Focus Sash
Madjick @ Focus Sash
Ability: Magic Bounce
EVs: 252 HP / 252 SpA / 4 SpD
Quiet Nature
IVs: 0 Atk / 0 Spe
- Trick Room
- Expel Spell
- Dark Pulse
- Focus Blast

# Moldbygg — Sample #1 @ Heavy-Duty Boots
Moldbygg @ Heavy-Duty Boots
Ability: Sticky Hold
EVs: 252 HP / 216 Def / 40 SpD
Bold Nature
IVs: 0 Atk
- Scald
- Earth Power
- Toxic
- Recover

# Papyrus — Sample #3 @ Earth Plate
Papyrus @ Earth Plate
Ability: Technician
EVs: 188 HP / 252 Atk / 68 Spe
Adamant Nature
- Bulk Up
- Drain Punch
- Bonemerang
- Blue Attack

# Queen-Delta — Sample #1 @ Black Sludge
Queen-Delta @ Black Sludge
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Sludge Bomb
- Overheat
- Psychic
- Volt Switch

# Queen-Delta — Sample #2 @ Assault Vest
Queen-Delta @ Assault Vest
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Thunderbolt
- Sludge Bomb
- Psychic
- Volt Switch

# Queen-Mega — Sample #3 @ Queenite
Queen-Mega @ Queenite
Ability: Levitate
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Bulk Up
- Thunder Punch
- Drain Punch
- Bullet Punch

# Ralsei — Sample #5 @ Mental Herb
Ralsei @ Mental Herb
Ability: Dark Aura
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
IVs: 0 Atk / 0 Spe
- Trick Room
- Healing Wish
- Dark Pulse
- Moonblast

# Roaring Knight — Sample #1 @ Choice Scarf
Roaring Knight @ Choice Scarf
Ability: Savage Roar
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Black Knife
- Close Combat
- Brave Bird
- U-turn

# Roaring Knight-Advent — Sample #4 @ Choice Band
Roaring Knight-Advent @ Choice Band
Ability: Savage Roar
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Black Knife
- Close Combat
- Pursuit
- U-turn

# Royal Guard 1 — Sample #2 @ Leftovers
Royal Guard 1 @ Leftovers
Ability: Heatproof
EVs: 252 HP / 4 Def / 252 SpD
Sassy Nature
IVs: 0 Spe
- Earthquake
- Knock Off
- Stealth Rock
- U-turn

# Seth — Sample #4 @ Life Orb
Seth @ Life Orb
Ability: Tactical Dodge
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Nasty Plot
- Leaf Storm
- Psyshock
- Hidden Power Fire

# Susie — Sample #3 @ Dragonium Z
Susie @ Dragonium Z
Ability: Intimidate
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Dragon Dance
- Crunch
- Rude Buster
- Stone Axe

# Thrash Machine-Flame — Sample #3 @ Choice Scarf
Thrash Machine-Flame @ Choice Scarf
Ability: Flame Body
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Ice Punch
- Close Combat
- U-turn
- Flare Blitz

# Titan Spawn — Sample #3 @ Heavy-Duty Boots
Titan Spawn @ Heavy-Duty Boots
Ability: Demoralize
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
IVs: 0 Atk
- Dark Pulse
- Recover
- Ruination
- Teleport

# Toriel — Sample #1 @ Heavy-Duty Boots
Toriel @ Heavy-Duty Boots
Ability: Pyromancy
EVs: 252 HP / 24 Def / 232 SpD
Calm Nature
IVs: 0 Atk
- Cleansing Flame
- Moonblast
- Wish
- Protect

# Undyne — Sample #5 @ Undynite
Undyne @ Undynite
Ability: Justified
EVs: 252 HP / 252 Atk / 4 SpD
Brave Nature
IVs: 0 Spe
- Swords Dance
- Iron Head
- Spear Barrage
- Thousand Arrows

# Undyne-Mega — Sample #2 @ Undynite
Undyne-Mega @ Undynite
Ability: Dry Skin
EVs: 216 HP / 252 Atk / 40 Spe
Adamant Nature
- Spear Barrage
- Ice Punch
- Aqua Jet
- Swords Dance

# Undyne-Mega — Sample #5 @ Undynite [Mega]
Undyne-Mega @ Undynite
Ability: Undying Spirit
EVs: 252 HP / 252 Atk / 4 SpD
Brave Nature
IVs: 0 Spe
- Swords Dance
- Iron Head
- Spear Barrage
- Thousand Arrows

# Watercooler — Sample #5 @ Rindo Berry
Watercooler @ Rindo Berry
Ability: Water Bubble
EVs: 248 HP / 8 Def / 252 SpA
Quiet Nature
IVs: 0 Atk / 0 Spe
- Buble
- Surf
- Ice Beam
- Destiny Bond

# Wicabel — Sample #5 @ Chople Berry
Wicabel @ Chople Berry
Ability: Levitate
EVs: 252 HP / 4 Def / 252 SpD
Sassy Nature
IVs: 0 Atk
- Trick Room
- Healing Wish
- Psychic Noise
- Bell Chime

# Winglade — Sample #2 @ Rocky Helmet
Winglade @ Rocky Helmet
Ability: Sharpness
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
IVs: 0 Spe
- Sacred Sword
- Roost
- Rapid Spin
- U-turn

# Winglade — Sample #3 @ Rocky Helmet
Winglade @ Rocky Helmet
Ability: Sharpness
EVs: 252 HP / 4 Atk / 252 Def
Impish Nature
- Rapid Spin
- Aerial Ace
- U-turn
- Roost

# Winglade — Sample #4 @ Rocky Helmet
Winglade @ Rocky Helmet
Ability: Sharpness
EVs: 252 HP / 4 Atk / 252 Def
Impish Nature
- Rapid Spin
- Roost
- U-turn
- Aerial Ace
```

## 8. Aliases Reference

| Alias | Pokémon |
| --- | --- |
| `ambyu` | Ambyu-Lance |
| `alsobestflower` | Aqua |
| `knifegremlin` | Aqua |
| `gorey` | Asgore |
| `azzy` | Asriel |
| `togore` | Asriel |
| `angelofdeath` | Asriel-Hyperdeath |
| `burghley` | Berdly |
| `nerdly` | Berdly |
| `mrbutterfly` | Blue |
| `pluey` | Cat Mike |
| `jongler` | Cowboy Mike |
| `snowdrakesmom` | Crystal |
| `honeye2` | Elnina |
| `expelliarmus` | Expel Spell |
| `allaccordingtoplant` | Flowery |
| `flowersbloomsinyourheart` | Flowery |
| `glue` | Flowery |
| `heyguys` | Flowery |
| `heyguysithinkifoundaglue` | Flowery |
| `heyraly` | Flowery |
| `sanfrandisco` | Flowery |
| `sustingus` | Flowery |
| `yourdadsbestfriend` | Flowery |
| `yourbestfriend` | Flowey |
| `yourbestnightmare` | Flowey-Mega |
| `soihavethalaserepointere` | Follow Me |
| `badtime` | Gaster Blaster |
| `imold` | Gerson |
| `oldman` | Gerson |
| `hammerofjustice` | Gerson-Mega |
| `lordofthehammer` | Gerson-Mega |
| `youowethem2dollars` | Green |
| `jack` | Jackenstein |
| `itsmyjarona` | Jarona |
| `chaoschaos` | Jevil |
| `joe` | Jigsaw Joe |
| `nyon` | Kawkaw |
| `thecage` | Kris |
| `theythem` | Kris |
| `mrgenerosity` | Lancer |
| `honeye1` | Lanino |
| `dummy` | Mad Dummy |
| `mtt` | Mettaton |
| `mettatonex` | Mettaton-Mega-X |
| `mettatonneo` | Mettaton-Mega-Y |
| `battat` | Motormouth Mike |
| `blook` | Napstablook |
| `blooky` | Napstablook |
| `bigfluffytail` | Netskie |
| `girlnextdoor` | Noelle |
| `everybodyloveshim` | Nubert |
| `bravery` | Omega Bravery |
| `integrity` | Omega Integrity |
| `justice` | Omega Justice |
| `kindness` | Omega Kindness |
| `patience` | Omega Patience |
| `perseverance` | Omega Perseverance |
| `onion` | Onionsan |
| `totallyrealhuman` | Orange |
| `realroaringknight` | Papyrus |
| `medusa` | Parsnik |
| `hatsunemiku` | Pink |
| `maddie` | Pink |
| `madmewmew` | Pink |
| `marigold` | Pink |
| `marigoldthegiantrat` | Pink |
| `miku` | Pink |
| `q5u4ex7yy2e9n` | Queen-Delta |
| `fluffyboy` | Ralsei |
| `raly` | Ralsei |
| `theprince` | Ralsei |
| `toothpasteboy` | Ralsei |
| `dess` | Roaring Knight |
| `lostgirl` | Roaring Knight |
| `roaringfraud` | Roaring Knight |
| `lesserdad` | Rouxls Kaard |
| `rg1` | Royal Guard 1 |
| `rg2` | Royal Guard 2 |
| `ness` | Sans |
| `patches` | Seam |
| `bestflower` | Seth |
| `eram` | Shadow Mantle |
| `johnmantle` | Shadow Mantle |
| `epicsaxguy` | Shadowguy |
| `scissordancer` | Sheary |
| `notanenemy` | Shi |
| `wontsomebodypleasehelpme` | Shinobeetle |
| `snowy` | Snowdrake |
| `itsalmostlikehesinsomekingof` | Snowgrave |
| `proceed` | Snowgrave |
| `soj` | Sound of Justice |
| `1997` | Spamton |
| `number1ratedsalesman1997` | Spamton |
| `originalstarwalker` | Starwalker |
| `meangirl` | Susie |
| `thegirl` | Susie |
| `violettormentor` | Susie |
| `tem` | Temmie |
| `anttenna` | Tenna |
| `mranttenna` | Tenna |
| `tvtime` | Tenna |
| `kota` | Terakota |
| `tori` | Toriel |
| `plane` | Tsunderplane |
| `viro` | Virovirokun |
| `wire` | Werewerewire |
| `bettercorv` | Winglade |
| `bettercorviknight` | Winglade |
| `corviknightbutbetter` | Winglade |
| `wosh` | Woshua |
| `friendinsideme` | Yellow |
