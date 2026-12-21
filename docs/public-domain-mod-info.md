# [Gen 9] Public Domain — Complete Mod Reference

> Single-file reference generated from the mod source data, canonical Gen 9 move/ability/item descriptions, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Public Domain` (Gen 9 National Dex Singles, **Level 100**).
- **No Terastallization / No Z-Moves:** `Terastal Clause` and `Z-Move Clause` are active; omit `Tera Type:` lines and do not assign Z-Crystals.
- **Megas ARE legal:** custom Mega Stones are `Sligma Ball` (`Sligma-Mega`), `Stunfiskite` (`Stunfisk-Galar-Mega`), `Jokerite` (`Hamburger-Mega`), `Tynarite` (`Tynar-Mega`), and `Espinasite` (`Espinas-Zenith`).
- **Custom Weather — `Meteor Shower`:** lasts 5 turns (`8 turns` with **`Star Sweet`**). Prevents negative stat drops on affected Pokémon (check exact ability/move interactions in Section 3).
- **`Assist Akyuu` / `Wonder Guard` rule:** `onModifySpecies` forces **max HP = 1** on any Pokémon running `Wonder Guard` (i.e., `Assist Akyuu` with `Wonder Guard`).
- **Exact learnsets only:** forms do NOT inherit base-game learnsets beyond what is listed in Section 6.
- **Output format:** standard Pokémon Showdown import/export format with exact names, max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves.

## 2. Format Rules, Clauses, Bans & Special Mechanics

- **Format:** `[Gen 9] Public Domain` (Singles, Level 100)
- **Description:** National Dex Fakemon Singles format featuring 57 legal entries (including Megas & reworked vanilla mons), custom moves/abilities, and Meteor Shower weather.
- **Smogon Thread:** https://www.smogon.com/forums/threads/public-domain-slate-4-title-screen.3768377/
- **Ruleset:** `Standard NatDex`, `OHKO Clause`, `Evasion Moves Clause`, `Species Clause`, `Dynamax Clause`, `Data Mod`, `Sleep Clause Mod`, `Terastal Clause`, `Mega Data Mod`, `Z-Move Clause`
- **Banlist:** `Baton Pass`
- **Allowed tiers:** `PD`

`OHKO Clause`, `Evasion Moves Clause`, and the explicit `banlist` ban `Fissure`, `Guillotine`, `Horn Drill`, `Sheer Cold`, `Double Team`, `Minimize`, and `Baton Pass` (tagged `[BANNED]` in Section 6). `Sleep Clause Mod` applies (sleep moves are legal, limited to 1 sleeping opponent at a time).

### Special Mechanics & Excluded Entries

- **`Meteor Shower` Weather (`conditions.ts`):** 5 turns by default, **8 turns** if the setter holds **`Star Sweet`**. Negates negative stat drops (see `conditions.ts` `onAnyModifyBoost`).
- **`hazardshield` condition (`conditions.ts`):** grants Heavy-Duty Boots effect (ignores entry hazards) while active.
- **`Wonder Guard` HP cap (`formats.ts`):** any Pokémon with the `Wonder Guard` ability has its max HP forced to `1` (`Assist Akyuu`).
- **Source learnset note:** `inherit: true` appears inside `deoxys` and `stunfiskgalar` learnset objects in the upstream DH2 file; it is ignored here as a non-move key (both already list full explicit learnsets).

## 3. Custom & Modified Abilities, Moves, and Items

### 3a. Custom & Modified Abilities (31)

| Ability | Description |
| --- | --- |
| Cooling System | Sets Rain; When hit a by damaging move in Rain, recovers 1/16 of max Health. |
| Crazy Smoke | Reduces damage taken by 20% from moves that do not match their user's type. Belch can be used without eating a berry. |
| Deja Vu | Shell Armor + Delta Stream + Battery. |
| Delayed Punchline | When this pokémon is about to use Chilly Reception, it first uses Future Sight. |
| Divine Right | On switchin, this Pokemon's first 1 (2 if Starfall) attacks have 100% secondary chance. |
| Energize | When this Pokemon paralyzes a target, it recovers 12.5% max HP. |
| Frost Bell | Ice resist + When hit, attacker's next attack has its corresponding Attack stat -2. |
| Good as Mold | Immunity to Status moves; changes to Mycellium Might after activating. |
| Human Sacrifice | If this Pokemon attacks & KO’s a target, it restores 1/3 max HP. |
| ice cube's my dad?? | This Pokemon takes 0.75x damage from contact attacks. |
| Intoxicate | Normal type moves become Poison type and receive a 20% power boost. |
| Ligma | This Pokemon's bullet moves use its highest stat as its offensive stat. |
| Ligma Aura | While this Pokemon is active, a Fire move used by any Pokemon has 1.33x power. |
| Mac Tonight | This Pokemon gains 1/8th of its max HP every turn during Meteor Shower. |
| Magic Worms | This Pokemon's physical Bug-Type moves use its SpA as its offensive stat. |
| Man | This Pokemon gains the Normal type on switchin. |
| Mimicry | This Pokemon gains the resistances of the type associated with the current terrain. |
| Plunder | This Pokemon's first attack steals the target's last used move, if any, from their moveset and adds it to its own. Once per battle. |
| Protosandthesis | Sand or Booster Energy: highest stat is 1.3x, 1.5x if Speed. Sand Immunity. |
| Punch Drunk | When this Pokemon is damaged by a Punching move, it gains +1 Attack and Torment. |
| Punishing Pierce | When the opponent fails a move against this Pokemon, it uses Horn Attack against them. |
| Retain Spice | This Pokemon gains its previous boosts to its Atk on switchin. |
| Ruler's Coronation | On switch out, incoming ally gets protected from hazards. |
| Shining Moon | User ignores its acc drops and target's eva boosts; heals 1/16 in Meteor Shower. |
| Snail Fever | This Pokemon inflicts Leech Seed on attackers who make contact with it. |
| Star Guard | If Meteor Shower is active, this Pokemon is immune to indirect damage. |
| Starfall | On switchin, this Pokemon summons Meteor Shower. |
| Starwalker | If Meteor Shower is active, this Pokemon's Speed is doubled. |
| The Original | This Pokemon's moves deal 1.3x damage to targets that share a type with it. |
| Utau | Physical Normal moves have 1.5x power and become Sound. |
| Wonder Guard *(Modified vanilla)* | Wonder Guard + This Pokemon has 1 max HP. |

### 3b. Custom & Modified Moves (52)

| Move | Type | Cat | BP | Acc | PP | Prio | Description |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 24 Karat Labubu | Ghost | Special | 65 | 100% | 10 | 0 | Sets Ghost-type Stealth Rock on the target's side. |
| amazon delivery drone | Flying | Special | 75 | 100% | 5 | 0 | Restores user's previously consumed or otherwise removed item. |
| Attack Order | Bug | Physical | 120 | 100% | 15 | 0 | Has 33% recoil. |
| Bad Apple!! | Grass | Special | 80 | 100% | 15 | 0 | Supereffective against Fairy. 20% chance to poison. |
| Bait And Tackle | Electric | Physical | 100 | 100% | 15 | -3 | Heal 25% after getting attacked while charging up. |
| Beef Up | Ground | Status | — | — | 15 | 0 | Cures user's status, raises Atk by 1. |
| Belch | Poison | Special | 120 | 90% | 10 | 0 | Cannot be selected until the user eats a Berry. |
| Beyond Beef Kick | Ground | Physical | 60 | 100% | 10 | -6 | Forces the target to switch to a random ally. |
| Blunderblast | Bug | Physical | 100 | 100% | 10 | 0 | Deals Bug or Drive-type damage, whichever is more effective. |
| Corrosive Gas *(Modified vanilla)* | Poison | Status | — | 100% | 40 | 0 | Removes adjacent Pokemon's held items. |
| Crescent Shine | Fairy | Special | 80 | 100% | 10 | 0 | 50% (100 in Meteor Shower) chance to raise the user's Sp. Atk by 1. |
| Dark, fucked up version of Bullet Punch | Steel | Physical | 60 | 100% | 15 | +1 | Usually goes first. |
| Defend Order | Bug | Status | — | — | 10 | 0 | Protects user from attacks. On contact: inflict infestation. |
| Dragon Ascent | Flying | Physical | 80 | 100% | 10 | 0 | Uses user's Def stat as Atk in damage calculation. |
| Falling Star | Fairy | Special | 80 | 100% | 10 | 0 | Atk > SpA: Phys. 0%: SpA/Atk -1, SpD/Def -2. |
| Forge | Steel | Status | — | — | 5 | 0 | User gains Sovereign Blade as an additional move. |
| G-Max Steelsurge | Steel | Physical | 10 | — | 5 | 0 | Base move affects power. Foes: Steel hazard. |
| Headlock | Fighting | Physical | 80 | 100% | 20 | 0 | Prevents the target from switching out. |
| Hyperrealistic Quack | Flying | Special | 95 | 100% | 10 | 0 | No additional effect. Hits adjacent foes. |
| Instruct | Psychic | Status | — | — | 15 | 0 | The target immediately uses its last used move. |
| Knock Off *(Modified vanilla)* | Dark | Physical | 65 | 100% | 20 | 0 | 1.5× damage if foe holds an item. Removes item. |
| Livewire | Electric | Status | — | — | 5 | +4 | Protects from damaging attacks. Contact: para. |
| Matcharuption | Grass | Special | 140 | 100% | 5 | 0 | Less power as user's HP decreases. Hits foe(s). |
| Meteor Beam *(Modified vanilla)* | Rock | Special | 120 | 90% | 10 | 0 | SpA +1 (2 in Meteor Shower) turn 1. Hits turn 2. |
| Meteor Mash *(Modified vanilla)* | Steel | Physical | 90 | 90% | 10 | 0 | 20% (100% in Meteor Shower) chance for Atk +1. |
| Motor Charge | Electric | Status | — | — | 5 | 0 | Heals 1/3 of HP ; if user took damage before using the move, +1 Speed. |
| Nerve Gas | Poison | Special | 80 | 100% | 10 | 0 | 30% chance to paralyze the target. |
| Over Ray | Fairy | Physical | 60 | 100% | 30 | +1 | 1.5x power in Meteor Shower or Sun. |
| Pixie Dust | Grass | Status | — | 100% | 10 | 0 | -1 Spe; clears user's hazards. |
| Potential Punch | Electric | Physical | 90 | 100% | 10 | 0 | User recovers 50% of the damage dealt. |
| Power Sap | Electric | Status | — | 100% | 10 | 0 | User heals HP=target's SpA stat. Lowers Atk by 1. Cures target's paralysis. |
| Psystrike | Psychic | Physical | 120 | 100% | 10 | 0 | Lowers the user's Atk & Sp. Def by 1. |
| Raging Stream | Water | Special | 80 | 100% | 15 | 0 | 30% chance to lower the target's Speed by 1. |
| Single Water Bash | Water | Physical | 55 | 100% | 20 | 0 | No additional effect. |
| Snap Trap *(Modified vanilla)* | Steel | Physical | 90 | 100% | 10 | 0 | Activates terrain seed effects for user. |
| Sour Snatch | Grass | Physical | 65 | 100% | 20 | 0 | Hits a foe before it switches out. |
| Sovereign Blade | Psychic | Special | 20 | 100% | 5 | 0 | +40 BP for each time Forge was used by this Pokemon. |
| Spikes | Ground | Status | — | — | 20 | 0 | Hurts grounded foes on switch-in. Max 3 layers. |
| St. Elmo's Fire | Psychic | Physical | 65 | 100% | 10 | 0 | 1.5x damage if foe holds an item. Removes item. |
| Star Kick | Fairy | Physical | 80 | 100% | 15 | 0 | 1.3x power in Meteor Shower. |
| Starfall | Dragon | Status | — | — | 5 | 0 | For 5 turns, a Meteor Shower occurs. |
| Stealth Rock | Rock | Status | — | — | 20 | 0 | Hurts foes on switch-in. Factors Rock weakness. |
| Sticky Web | Bug | Status | — | — | 20 | 0 | Lowers Speed of grounded foes by 1 on switch-in. |
| Swift *(Modified vanilla)* | Normal | Special | 60 | — | 20 | 0 | Never misses. Hits foes. 2x power in Meteor Shower. |
| Teto Territory | Ice | Special | 60 | 90% | 10 | 0 | Always lands a Critical Hit. |
| Toxic Smoke | Poison | Special | 85 | 100% | 10 | 0 | 20% chance to Toxic, 20% chance to confuse. |
| Toxic Spikes | Poison | Status | — | — | 20 | 0 | Poisons grounded foes on switch-in. Max 2 layers. |
| Verglas Avarice | Ice | Special | 90 | 100% | 10 | 0 | Lowers speed of target that had a stat rise this turn. |
| Voice Mail | Flying | Special | 100 | 100% | 10 | 0 | Hits two turns after being used. |
| Weather Ball *(Modified vanilla)* | Normal | Special | 50 | 100% | 10 | 0 | Power doubles and type varies in each weather. |
| Wise Bird | Psychic | Physical | 120 | 100% | 15 | 0 | Deals 1/3 recoil to user. |
| Wish *(Modified vanilla)* | Normal | Status | — | — | 10 | 0 | Next turn, heals 50% (66% in Meteor Shower). |

### 3c. Custom & Modified Items (7)

| Item | Effect / Description |
| --- | --- |
| Booster Energy | Activates Paradox Abilities. Single Use. |
| Espinasite | If held by Espinas, this item allows it to Mega Evolve in battle. (Mega: `Espinas-Zenith`) |
| Jokerite | If held by Hamburger, this item allows it to Mega Evolve in battle. (Mega: `Hamburger-Mega`) |
| Sligma Ball | If held by Sligma, this item allows it to Mega Evolve in battle. (Mega: `Sligma-Mega`) |
| Star Sweet *(Modified vanilla)* | Holder's use of Meteor Shower lasts 8 turns instead of 5. |
| Stunfiskite | If held by Stunfisk-Galar, this item allows it to Mega Evolve in battle. (Mega: `Stunfisk-Galar-Mega`) |
| Tynarite | If held by Tynar, this item allows it to Mega Evolve in battle. (Mega: `Tynar-Mega`) |

## 4. All Legal Pokémon — Summary Table (57 Entries)

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| PD | Amoonguss-FairyRing | Grass / Fairy | Rough Skin / Effect Spore (H) | 124 | 95 | 70 | 105 | 80 | 30 | 504 | 30 | — |
| PD | Applin-Wormy | Bug / Grass | Bulletproof / Prism Armor / Magic Worms (H) | 91 | 64 | 86 | 125 | 154 | 79 | 599 | 14.3 | — |
| PD | Assist Akyuu | Grass / Fairy | Wonder Guard / Magic Bounce (H) | 1 | 90 | 45 | 90 | 45 | 40 | 311 | 20 | — |
| PD | Bibarel-Purposeless | Poison / Water | Technician / Thick Fat / Intoxicate (H) | 105 | 100 | 100 | 40 | 55 | 20 | 420 | 94.5 | — |
| PD | Big Clefable | Fairy | Star Guard / Steadfast / Unaware (H) | 125 | 110 | 83 | 65 | 70 | 60 | 513 | 320 | — |
| PD | Burning Feet | Normal / Fire | Protosandthesis | 69 | 65 | 93 | 111 | 115 | 117 | 570 | 29 | — |
| PD | Crow Who Knows | Psychic / Flying | Forewarn / Refrigerate / Delayed Punchline (H) | 62 | 111 | 62 | 79 | 111 | 100 | 525 | 2 | — |
| PD | Deoxys | Psychic | Protean | 79 | 89 | 101 | 97 | 127 | 107 | 600 | 60.8 | — |
| PD | Espinas | Grass / Poison | Rough Skin / Toxic Debris / Comatose (H) | 85 | 105 | 101 | 111 | 80 | 68 | 550 | 130.4 | — |
| PD | Espinas-Zenith | Grass / Poison | Punishing Pierce | 85 | 145 | 101 | 131 | 80 | 108 | 650 | 260.8 | Item: Espinasite |
| PD | EVIL Registeel | Steel / Dark | Pickpocket / Heavy Metal / Bulletproof (H) | 80 | 150 | 75 | 150 | 75 | 50 | 580 | 66.6 | — |
| PD | Floxicloak | Dark / Flying | Justified / Mountaineer / Dry Skin (H) | 83 | 70 | 86 | 116 | 75 | 100 | 530 | 44.4 | — |
| PD | Fug | Dragon / Flying | Air Lock | 95 | 90 | 110 | 90 | 90 | 75 | 550 | 206.5 | — |
| PD | Fug-Mega | Dragon / Flying | Intimidate | 95 | 140 | 90 | 100 | 90 | 135 | 650 | 392 | — |
| PD | Gay Bowser | Dragon | Shell Armor / Rough Skin / Tough Claws (H) | 80 | 127 | 85 | 83 | 70 | 90 | 535 | 100 | — |
| PD | Goodra-Hisui-Real Life | Dragon / Steel / Bug | Shell Armor / Gooey / Snail Fever (H) | 90 | 105 | 110 | 105 | 70 | 5 | 485 | 0.1 | — |
| PD | Grapplevine | Grass / Fighting | Poison Point / Lingering Aroma / Punch Drunk (H) | 77 | 116 | 117 | 48 | 105 | 68 | 531 | 50.2 | — |
| PD | Grimace-Alola | Poison / Fire | Stench / Volt Absorb / Mac Tonight (H) | 90 | 75 | 75 | 110 | 115 | 50 | 515 | 52 | — |
| PD | Hamburger | Ground | Thick Fat / Aftermath / Earth Eater (H) | 115 | 105 | 95 | 75 | 80 | 85 | 555 | 1 | — |
| PD | Hamburger-Mega | Ground / Poison | Crazy Smoke | 115 | 105 | 115 | 135 | 100 | 85 | 655 | 1 | Item: Jokerite |
| PD | Iron Fisher | Water / Electric | Quark Drive | 76 | 130 | 88 | 96 | 136 | 44 | 570 | 193.8 | — |
| PD | Lickitung-Parched | Rock | Purifying Salt / Dry Skin / Technician (H) | 110 | 95 | 85 | 75 | 85 | 45 | 495 | 65.6 | — |
| PD | Llamonade | Water / Grass | Cud Chew / Harvest / Sap Sipper (H) | 95 | 100 | 105 | 80 | 90 | 55 | 525 | 250 | — |
| PD | Melmetal-Chisel | Steel / Ice | Cooling System | 135 | 143 | 143 | 80 | 65 | 34 | 600 | 800 | — |
| PD | Mewtwo-Mega-XY | Psychic / Fighting | Neuroforce / Man (H) | 96 | 110 | 75 | 104 | 80 | 105 | 570 | 50.2 | — |
| PD | Minior Swarm | Rock / Dragon | Starfall / Levitate (H) | 90 | 100 | 60 | 100 | 60 | 120 | 530 | 2.1 | — |
| PD | Moldengo | Ghost / Grass | Good as Mold | 87 | 60 | 95 | 133 | 91 | 84 | 550 | 19 | — |
| PD | Necrozma-Lightning Beak | Psychic / Electric | Prism Armor | 89 | 83 | 103 | 131 | 107 | 67 | 580 | 282 | — |
| PD | Niagara Falls | Water / Fairy | Serene Grace / Misty Surge / Water Veil (H) | 55 | 82 | 64 | 100 | 100 | 128 | 529 | 888.4 | — |
| PD | Niagara Falls-Midnight | Poison / Ghost | Shield Dust / Dazzling / Human Sacrifice (H) | 75 | 110 | 99 | 82 | 115 | 48 | 529 | 888.4 | — |
| PD | Pimento | Fire / Fighting | Sharpness / Retain Spice (H) | 85 | 100 | 80 | 60 | 80 | 100 | 505 | 120 | — |
| PD | Pirasect | Bug / Water | Swift Swim / Plunder (H) | 95 | 105 | 95 | 71 | 105 | 99 | 570 | 82.5 | — |
| PD | Porygon-10 | Normal / Flying | Trace / Clear Body / Analytic (H) | 95 | 50 | 105 | 105 | 115 | 50 | 520 | 1.5 | — |
| PD | Potential Vire | Electric / Fighting | Protosandthesis | 95 | 113 | 107 | 87 | 69 | 99 | 570 | 138.6 | — |
| PD | Prinsutinea | Bug / Ice | Shield Dust / Ice Body / Ruler's Coronation (H) | 79 | 117 | 85 | 119 | 85 | 95 | 580 | 135.6 | — |
| PD | Questioning Statue | Flying | Serene Grace | 95 | 95 | 95 | 95 | 95 | 50 | 525 | 520 | — |
| PD | Rotom-Carbon Monoxide Detector | Electric / Poison | Levitate | 50 | 65 | 107 | 105 | 107 | 86 | 520 | 0.3 | — |
| PD | Shockhopper | Ice / Electric | Ice Body / Static / Energize (H) | 80 | 35 | 80 | 100 | 80 | 125 | 500 | 16 | — |
| PD | Sligma | Fire / Dragon | Ligma | 74 | 77 | 86 | 76 | 126 | 50 | 489 | 17.5 | — |
| PD | Sligma-Mega | Fire / Dragon | Ligma Aura | 74 | 147 | 96 | 76 | 126 | 70 | 589 | 150.5 | Item: Sligma Ball |
| PD | Sportapex | Water / Fighting | Justified / Limber / Regenerator (H) | 93 | 113 | 117 | 70 | 72 | 75 | 540 | 80.8 | — |
| PD | Starwalker | Fairy / Dark | The Original / Starwalker (H) | 95 | 115 | 85 | 78 | 73 | 74 | 520 | 42 | — |
| PD | Stunfisk-Galar | Steel / Ground | Filter / Mimicry (H) | 109 | 81 | 99 | 66 | 84 | 32 | 471 | 20.5 | — |
| PD | Stunfisk-Galar-Mega | Steel / Ground | Mimicry | 109 | 131 | 119 | 46 | 104 | 62 | 571 | 60 | Item: Stunfiskite |
| PD | Subzero from Mortal Kombat | Normal / Ice | Infiltrator / Technician / Refrigerate (H) | 80 | 115 | 75 | 110 | 70 | 100 | 550 | 95 | — |
| PD | Teto | Electric | Well-Baked Body / Unburden / Utau (H) | 93 | 119 | 93 | 99 | 62 | 99 | 565 | 62 | — |
| PD | The Familiar Shadow | Ghost / Dragon | Weak Armor / Cloud Nine / Deja Vu (H) | 105 | 102 | 74 | 90 | 61 | 138 | 570 | 40.5 | — |
| PD | The Regent | Fairy / Psychic | Divine Right | 75 | 97 | 95 | 112 | 103 | 53 | 535 | 100 | — |
| PD | The Ringer | Dark | Frost Bell | 90 | 80 | 105 | 105 | 85 | 65 | 530 | 241 | — |
| PD | Tynar | Rock / Dark | Sand Stream / Shed Skin / Solid Rock (H) | 100 | 134 | 110 | 86 | 90 | 60 | 580 | 13 | — |
| PD | Tynar-Mega | Rock / Dark | Mac Tonight | 100 | 164 | 150 | 86 | 110 | 70 | 680 | 17 | Item: Tynarite |
| PD | Typhlosion-Hisui-Performative | Normal / Ghost | Soundproof / Punk Rock / Grassy Surge (H) | 73 | 84 | 78 | 119 | 85 | 95 | 534 | 70.1 | — |
| PD | Ursaluna-Crescentmoon | Ground / Normal | Shining Moon | 109 | 83 | 82 | 111 | 117 | 53 | 555 | 275 | — |
| PD | Vespiquen | Bug / Flying | Queenly Majesty / Magic Guard / Supreme Overlord (H) | 71 | 110 | 102 | 60 | 102 | 85 | 530 | 38.5 | — |
| PD | War of the Worlds | Ground / Ice | ice cube's my dad?? / Long Reach (H) | 100 | 75 | 70 | 120 | 75 | 80 | 520 | 62.5 | — |
| PD | Whatsappdos | Electric / Flying | Wind Power / Static (H) | 91 | 91 | 86 | 121 | 91 | 101 | 581 | 52.6 | — |
| PD | Wirescruel | Electric / Steel | Heatproof / Transistor (H) | 80 | 70 | 65 | 80 | 120 | 100 | 515 | 55 | — |

## 5. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 138 | The Familiar Shadow | 312 | 375 | 412 | 618 | 824 |
| 135 | Fug-Mega | 306 | 369 | 405 | 607 | 810 |
| 128 | Niagara Falls | 292 | 355 | 390 | 585 | 780 |
| 125 | Shockhopper | 286 | 349 | 383 | 574 | 766 |
| 120 | Minior Swarm | 276 | 339 | 372 | 558 | 744 |
| 117 | Burning Feet | 270 | 333 | 366 | 549 | 732 |
| 108 | Espinas-Zenith | 252 | 315 | 346 | 519 | 692 |
| 107 | Deoxys | 250 | 313 | 344 | 516 | 688 |
| 105 | Mewtwo-Mega-XY | 246 | 309 | 339 | 508 | 678 |
| 101 | Whatsappdos | 238 | 301 | 331 | 496 | 662 |
| 100 | Crow Who Knows, Floxicloak, Pimento, Subzero from Mortal Kombat, Wirescruel | 236 | 299 | 328 | 492 | 656 |
| 99 | Pirasect, Potential Vire, Teto | 234 | 297 | 326 | 489 | 652 |
| 95 | Prinsutinea, Typhlosion-Hisui-Performative | 226 | 289 | 317 | 475 | 634 |
| 90 | Gay Bowser | 216 | 279 | 306 | 459 | 612 |
| 86 | Rotom-Carbon Monoxide Detector | 208 | 271 | 298 | 447 | 596 |
| 85 | Hamburger, Hamburger-Mega, Vespiquen | 206 | 269 | 295 | 442 | 590 |
| 84 | Moldengo | 204 | 267 | 293 | 439 | 586 |
| 80 | War of the Worlds | 196 | 259 | 284 | 426 | 568 |
| 79 | Applin-Wormy | 194 | 257 | 282 | 423 | 564 |
| 75 | Fug, Sportapex | 186 | 249 | 273 | 409 | 546 |
| 74 | Starwalker | 184 | 247 | 271 | 406 | 542 |
| 70 | Sligma-Mega, Tynar-Mega | 176 | 239 | 262 | 393 | 524 |
| 68 | Espinas, Grapplevine | 172 | 235 | 258 | 387 | 516 |
| 67 | Necrozma-Lightning Beak | 170 | 233 | 256 | 384 | 512 |
| 65 | The Ringer | 166 | 229 | 251 | 376 | 502 |
| 62 | Stunfisk-Galar-Mega | 160 | 223 | 245 | 367 | 490 |
| 60 | Big Clefable, Tynar | 156 | 219 | 240 | 360 | 480 |
| 55 | Llamonade | 146 | 209 | 229 | 343 | 458 |
| 53 | The Regent, Ursaluna-Crescentmoon | 142 | 205 | 225 | 337 | 450 |
| 50 | EVIL Registeel, Grimace-Alola, Porygon-10, Questioning Statue, Sligma | 136 | 199 | 218 | 327 | 436 |
| 48 | Niagara Falls-Midnight | 132 | 195 | 214 | 321 | 428 |
| 45 | Lickitung-Parched | 126 | 189 | 207 | 310 | 414 |
| 44 | Iron Fisher | 124 | 187 | 205 | 307 | 410 |
| 40 | Assist Akyuu | 116 | 179 | 196 | 294 | 392 |
| 34 | Melmetal-Chisel | 104 | 167 | 183 | 274 | 366 |
| 32 | Stunfisk-Galar | 100 | 163 | 179 | 268 | 358 |
| 30 | Amoonguss-FairyRing | 96 | 159 | 174 | 261 | 348 |
| 20 | Bibarel-Purposeless | 76 | 139 | 152 | 228 | 304 |
| 5 | Goodra-Hisui-Real Life | 46 | 109 | 119 | 178 | 238 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (57 Entries)

### Amoonguss-FairyRing

- **Tier:** PD
- **Types:** Grass / Fairy
- **Abilities:** Rough Skin / Effect Spore (H)
- **Base Stats:** HP 124 / Atk 95 / Def 70 / SpA 105 / SpD 80 / Spe 30 (**BST 504**)
- **Weight:** 30 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 67
- **Physical (15):** Astonish, Bide, Body Slam, Bullet Seed, Facade, Feint Attack, Foul Play, Frustration, Giga Impact, Payback, Play Rough, Return, Rollout, Secret Power, Stomping Tantrum
- **Special (20):** Absorb, Acid, Clear Smog, Dazzling Gleam, Energy Ball, Giga Drain, Hex, Hidden Power, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Pollen Puff, Round, Sludge Bomb, Snore, Solar Beam, Tera Blast, Venoshock
- **Status (32):** After You, Attract, Confide, Defense Curl, Double Team [BANNED], Endure, Fairy Lock, Flash, Gastro Acid, Grassy Terrain, Growth, Ingrain, Moonlight, Nature Power, Pixie Dust, Poison Powder, Protect, Rage Powder, Rain Dance, Recover, Rest, Scary Face, Sleep Talk, Spore, Stun Spore, Substitute, Sunny Day, Swagger, Sweet Scent, Synthesis, Toxic, Worry Seed

### Applin-Wormy

- **Tier:** PD
- **Types:** Bug / Grass
- **Abilities:** Bulletproof / Prism Armor / Magic Worms (H)
- **Base Stats:** HP 91 / Atk 64 / Def 86 / SpA 125 / SpD 154 / Spe 79 (**BST 599**)
- **Weight:** 14.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 61
- **Physical (23):** Attack Order, Bind, Body Slam, Bug Bite, Bullet Seed, Constrict, Double-Edge, Giga Impact, Grassy Glide, Leafage, Leech Life, Petal Blizzard, Pin Missile, Pound, Razor Leaf, Rock Tomb, Skitter Smack, Slam, Sucker Punch, Take Down, U-turn, Wrap, X-Scissor
- **Special (22):** Absorb, Aeroblast, Ancient Power, Bad Apple!!, Bug Buzz, Dark Pulse, Echoed Voice, Frenzy Plant, Giga Drain, Hyper Beam, Mega Drain, Petal Dance, Power Gem, Psychic, Psychic Noise, Psyshock, Signal Beam, Silver Wind, Sludge Bomb, Snarl, Syrup Bomb, Weather Ball
- **Status (16):** Grassy Terrain, Heal Order, Laser Focus, Leech Seed, Poison Powder, Powder, Protect, Rest, Roar, Screech, Sleep Talk, Snatch, Stealth Rock, Stun Spore, Substitute, Taunt

### Assist Akyuu

- **Tier:** PD
- **Types:** Grass / Fairy
- **Abilities:** Wonder Guard / Magic Bounce (H)
- **Base Stats:** HP 1 / Atk 90 / Def 45 / SpA 90 / SpD 45 / Spe 40 (**BST 311**)
- **Weight:** 20 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 60
- **Physical (17):** Double-Edge, Dragon Tail, Foul Play, Low Kick, Mega Punch, Over Ray, Petal Blizzard, Pursuit, Rapid Spin, Return, St. Elmo's Fire, Steel Roller, Sucker Punch, Tackle, Thief, U-turn, Zen Headbutt
- **Special (17):** Air Cutter, Dazzling Gleam, Draining Kiss, Energy Ball, Extrasensory, Grass Knot, Hidden Power, Hyper Voice, Moonblast, Mud Bomb, Round, Scald, Solar Beam, Terrain Pulse, Tri Attack, Weather Ball, Whirlpool
- **Status (26):** Aqua Ring, Baton Pass [BANNED], Confuse Ray, Disable, Electrify, Foresight, Harden, Heal Block, Ingrain, Leech Seed, Light Screen, Mean Look, Perish Song, Protect, Reflect, Rest, Safeguard, Sandstorm, Sleep Talk, Spiky Shield, Stun Spore, Substitute, Switcheroo, Taunt, Toxic, Whirlwind

### Bibarel-Purposeless

- **Tier:** PD
- **Types:** Poison / Water
- **Abilities:** Technician / Thick Fat / Intoxicate (H)
- **Base Stats:** HP 105 / Atk 100 / Def 100 / SpA 40 / SpD 55 / Spe 20 (**BST 420**)
- **Weight:** 94.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (32):** Aqua Jet, Aqua Tail, Body Slam, Bulldoze, Covet, Crunch, Cut, Dig, Double-Edge, Facade, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Headbutt, Iron Tail, Last Resort, Liquidation, Pluck, Poison Jab, Quick Attack, Retaliate, Rollout, Skull Bash, Stomping Tantrum, Super Fang, Superpower, Tackle, Take Down, Thief
- **Special (21):** Belch, Blizzard, Charge Beam, Echoed Voice, Grass Knot, Hyper Beam, Ice Beam, Icy Wind, Mud-Slap, Round, Scald, Shadow Ball, Shock Wave, Sludge Bomb, Snore, Swift, Thunder, Thunderbolt, Water Gun, Water Pulse, Whirlpool
- **Status (23):** Amnesia, Attract, Confide, Curse, Defense Curl, Double Team [BANNED], Endure, Growl, Protect, Rain Dance, Rest, Slack Off, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Taunt, Thunder Wave, Toxic, Work Up, Yawn

### Big Clefable

- **Tier:** PD
- **Types:** Fairy
- **Abilities:** Star Guard / Steadfast / Unaware (H)
- **Base Stats:** HP 125 / Atk 110 / Def 83 / SpA 65 / SpD 70 / Spe 60 (**BST 513**)
- **Weight:** 320 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 157
- **Physical (47):** Bide, Body Slam, Bounce, Brick Break, Counter, Covet, Dig, Double Slap, Double-Edge, Drain Punch, Dual Wingbeat, Dynamic Punch, Endeavor, Facade, Fire Punch, Fling, Focus Punch, Frustration, Giga Impact, Headbutt, Heat Crash, Ice Punch, Iron Tail, Knock Off, Last Resort, Magnitude, Mega Kick, Mega Punch, Meteor Mash, Natural Gift, Play Rough, Pound, Power-Up Punch, Rage, Retaliate, Return, Rock Smash, Rollout, Secret Power, Seismic Toss, Skull Bash, Strength, Submission, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (48):** Alluring Voice, Blizzard, Bubble Beam, Charge Beam, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Dream Eater, Echoed Voice, Fire Blast, Flamethrower, Focus Blast, Future Sight, Grass Knot, Hidden Power, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Incinerate, Magical Leaf, Meteor Beam, Misty Explosion, Moonblast, Mud-Slap, Mystical Fire, Night Shade, Psybeam, Psychic, Psyshock, Psywave, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Tri Attack, Uproar, Water Gun, Water Pulse, Zap Cannon
- **Status (62):** After You, Ally Switch, Amnesia, Attract, Baton Pass [BANNED], Captivate, Charm, Confide, Copycat, Cosmic Power, Curse, Defense Curl, Detect, Double Team [BANNED], Encore, Endure, Fake Tears, Flash, Follow Me, Gravity, Growl, Heal Bell, Healing Wish, Helping Hand, Imprison, Laser Focus, Life Dew, Light Screen, Magic Coat, Metronome, Mimic, Minimize [BANNED], Misty Terrain, Moonlight, Nightmare, Protect, Psych Up, Rain Dance, Recycle, Reflect, Rest, Role Play, Safeguard, Sing, Skill Swap, Sleep Talk, Snatch, Soft-Boiled, Splash, Spotlight, Stealth Rock, Substitute, Sunny Day, Swagger, Sweet Kiss, Telekinesis, Teleport, Thunder Wave, Toxic, Trick, Wonder Room, Work Up

### Burning Feet

- **Tier:** PD
- **Types:** Normal / Fire
- **Abilities:** Protosandthesis
- **Base Stats:** HP 69 / Atk 65 / Def 93 / SpA 111 / SpD 115 / Spe 117 (**BST 570**)
- **Weight:** 29 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 77
- **Physical (30):** Blaze Kick, Breaking Swipe, Brutal Swing, Bulldoze, Cut, Dig, Dragon Rush, Dragon Tail, Facade, Fire Lash, Fire Punch, Flame Wheel, Flare Blitz, Frustration, Giga Impact, Iron Tail, Low Kick, Low Sweep, Mega Kick, Mega Punch, Pound, Quick Attack, Raging Fury, Return, Rock Slide, Rock Tomb, Scale Shot, Secret Power, Temper Flare, U-turn
- **Special (25):** Burn Up, Dark Pulse, Dragon Pulse, Ember, Fire Blast, Fire Spin, Flame Burst, Flamethrower, Focus Blast, Grass Knot, Heat Wave, Hidden Power, Hyper Beam, Hyper Voice, Incinerate, Mud-Slap, Razor Wind, Round, Scorching Sands, Signal Beam, Snore, Solar Beam, Swift, Tera Blast, Weather Ball
- **Status (22):** Agility, Ally Switch, Attract, Camouflage, Confide, Double Team [BANNED], Endure, Flash, Glare, Light Screen, Protect, Psych Up, Rest, Sandstorm, Sleep Talk, Spikes, Substitute, Sunny Day, Swagger, Tail Whip, Taunt, Toxic

### Crow Who Knows

- **Tier:** PD
- **Types:** Psychic / Flying
- **Abilities:** Forewarn / Refrigerate / Delayed Punchline (H)
- **Base Stats:** HP 62 / Atk 111 / Def 62 / SpA 79 / SpD 111 / Spe 100 (**BST 525**)
- **Weight:** 2 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 67
- **Physical (24):** Brave Bird, Covet, Crush Claw, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Feint, Feint Attack, Fly, Giga Impact, Icicle Crash, Icicle Spear, Natural Gift, Pluck, Psycho Cut, Quick Attack, Retaliate, Slash, Steel Wing, Temper Flare, Triple Axel, Wise Bird, Zen Headbutt
- **Special (20):** Air Slash, Blizzard, Confusion, Dark Pulse, Dazzling Gleam, Disarming Voice, Expanding Force, Future Sight, Gust, Hidden Power, Hurricane, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Psychic, Psychic Noise, Psywave, Round, Sonic Boom
- **Status (23):** Agility, Calm Mind, Chilly Reception, Confide, Defog, Detect, Leer, Light Screen, Miracle Eye, Protect, Reflect, Rest, Roost, Screech, Skill Swap, Sleep Talk, Snowscape, Speed Swap, Substitute, Swords Dance, Tailwind, Taunt, Trick

### Deoxys

- **Tier:** PD
- **Types:** Psychic
- **Abilities:** Protean
- **Base Stats:** HP 79 / Atk 89 / Def 101 / SpA 97 / SpD 127 / Spe 107 (**BST 600**)
- **Weight:** 60.8 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 128
- **Physical (44):** Aerial Ace, Avalanche, Bind, Body Slam, Brick Break, Brutal Swing, Counter, Cut, Double-Edge, Drain Punch, Dynamic Punch, Extreme Speed, Facade, Fire Punch, Fling, Focus Punch, Frustration, Giga Impact, Headbutt, Ice Punch, Knock Off, Low Kick, Low Sweep, Mega Kick, Mega Punch, Meteor Mash, Natural Gift, Poison Jab, Power-Up Punch, Pursuit, Return, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Seismic Toss, Stomping Tantrum, Strength, Superpower, Take Down, Throat Chop, Thunder Punch, Wrap, Zen Headbutt
- **Special (35):** Charge Beam, Dark Pulse, Dream Eater, Energy Ball, Expanding Force, Flash Cannon, Focus Blast, Future Sight, Grass Knot, Hidden Power, Hyper Beam, Ice Beam, Icy Wind, Meteor Beam, Mirror Coat, Mud-Slap, Night Shade, Psybeam, Psychic, Psychic Noise, Psycho Boost, Psyshock, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Water Pulse, Zap Cannon
- **Status (49):** Agility, Ally Switch, Amnesia, Calm Mind, Confide, Cosmic Power, Detect, Double Team [BANNED], Endure, Flash, Gravity, Imprison, Iron Defense, Laser Focus, Leer, Light Screen, Magic Coat, Mimic, Nasty Plot, Nightmare, Pain Split, Protect, Psych Up, Psychic Terrain, Psycho Shift, Rain Dance, Recover, Recycle, Reflect, Rest, Role Play, Safeguard, Scary Face, Skill Swap, Sleep Talk, Snatch, Spikes, Substitute, Sunny Day, Swagger, Taunt, Telekinesis, Teleport, Thunder Wave, Torment, Toxic, Trick, Trick Room, Wonder Room

### Espinas

- **Tier:** PD
- **Types:** Grass / Poison
- **Abilities:** Rough Skin / Toxic Debris / Comatose (H)
- **Base Stats:** HP 85 / Atk 105 / Def 101 / SpA 111 / SpD 80 / Spe 68 (**BST 550**)
- **Weight:** 130.4 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 62
- **Physical (20):** Barb Barrage, Body Slam, Bulldoze, Bullet Seed, Covet, Cut, Facade, Fury Cutter, Giga Impact, Gunk Shot, Horn Attack, Horn Leech, Megahorn, Petal Blizzard, Pin Missile, Poison Jab, Poison Sting, Poison Tail, Power Whip, Twineedle
- **Special (19):** Absorb, Fire Spin, Flame Burst, Frenzy Plant, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Mega Drain, Mud-Slap, Round, Sludge Bomb, Snore, Solar Beam, Swift, Tera Blast, Uproar, Venoshock, Weather Ball
- **Status (23):** Attract, Bulk Up, Calm Mind, Confide, Curse, Endure, Grassy Terrain, Growth, Ingrain, Protect, Psych Up, Rest, Spiky Shield, Stun Spore, Substitute, Sunny Day, Swagger, Sweet Scent, Thunder Wave, Toxic, Toxic Spikes, Work Up, Worry Seed

### Espinas-Zenith

- **Tier:** PD
- **Types:** Grass / Poison
- **Abilities:** Punishing Pierce
- **Base Stats:** HP 85 / Atk 145 / Def 101 / SpA 131 / SpD 80 / Spe 108 (**BST 650**)
- **Weight:** 260.8 kg
- **Required Item:** Espinasite
- **Existing Sample Sets:** 1

- **Learnset:** Inherits learnset from **Espinas** (see above).

### EVIL Registeel

- **Tier:** PD
- **Types:** Steel / Dark
- **Abilities:** Pickpocket / Heavy Metal / Bulletproof (H)
- **Base Stats:** HP 80 / Atk 150 / Def 75 / SpA 150 / SpD 75 / Spe 50 (**BST 580**)
- **Weight:** 66.6 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 60
- **Physical (28):** Beat Up, Body Slam, Bulldoze, Bullet Punch, Comet Punch, Covet, Dark, fucked up version of Bullet Punch, Double-Edge, Earthquake, Explosion, Facade, False Surrender, Fire Punch, Flame Wheel, Hard Press, Heavy Slam, Iron Head, Metal Claw, Night Slash, Payback, Power Trip, Rock Tomb, Self-Destruct, Spark, Stomping Tantrum, Thief, Throat Chop, Thunder Punch
- **Special (14):** Dark Pulse, Fiery Wrath, Fire Pledge, Flash Cannon, Mirror Shot, Psychic, Psywave, Shadow Ball, Shock Wave, Snarl, Steel Beam, Thunder, Thunderbolt, Zap Cannon
- **Status (18):** Block, Confide, Curse, Iron Defense, Lock-On, Metal Sound, Nasty Plot, Obstruct, Protect, Rest, Sleep Talk, Stealth Rock, Substitute, Swagger, Taunt, Thunder Wave, Torment, Trick Room

### Floxicloak

- **Tier:** PD
- **Types:** Dark / Flying
- **Abilities:** Justified / Mountaineer / Dry Skin (H)
- **Base Stats:** HP 83 / Atk 70 / Def 86 / SpA 116 / SpD 75 / Spe 100 (**BST 530**)
- **Weight:** 44.4 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 78
- **Physical (28):** Acrobatics, Aerial Ace, Assurance, Cut, Double-Edge, Dual Wingbeat, Facade, Feint Attack, Fly, Foul Play, Frustration, Fury Attack, Giga Impact, Knock Off, Lash Out, Payback, Pluck, Punishment, Retaliate, Return, Rock Smash, Rock Tomb, Secret Power, Sky Attack, Steel Wing, Take Down, Thief, Throat Chop
- **Special (17):** Air Cutter, Air Slash, Dark Pulse, Focus Blast, Gust, Heat Wave, Hidden Power, Hurricane, Hyper Beam, Round, Shadow Ball, Snarl, Snore, Surf, Swift, Tera Blast, Uproar
- **Status (33):** Attract, Block, Confide, Defog, Double Team [BANNED], Embargo, Endure, Fake Tears, Feather Dance, Flatter, Iron Defense, Leer, Mean Look, Mirror Move, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roost, Sandstorm, Scary Face, Sleep Talk, Snatch, Spite, Substitute, Sunny Day, Swagger, Tailwind, Taunt, Torment, Toxic, Whirlwind

### Fug

- **Tier:** PD
- **Types:** Dragon / Flying
- **Abilities:** Air Lock
- **Base Stats:** HP 95 / Atk 90 / Def 110 / SpA 90 / SpD 90 / Spe 75 (**BST 550**)
- **Weight:** 206.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 60
- **Physical (24):** Aerial Ace, Avalanche, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Crunch, Double-Edge, Dragon Ascent, Dragon Claw, Dragon Tail, Extreme Speed, Facade, Fling, Fly, Giga Impact, Gyro Ball, Outrage, Rock Tomb, Shadow Claw, Take Down, U-turn, Waterfall, Wild Charge
- **Special (19):** Air Slash, Ancient Power, Draco Meteor, Dragon Pulse, Earth Power, Energy Ball, Flamethrower, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Meteor Beam, Solar Beam, Surf, Swift, Tera Blast, Thunderbolt, Twister, Whirlpool
- **Status (17):** Bulk Up, Dragon Cheer, Endure, Helping Hand, Protect, Rain Dance, Rest, Roar, Roost, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Tailwind, Thunder Wave

### Fug-Mega

- **Tier:** PD
- **Types:** Dragon / Flying
- **Abilities:** Intimidate
- **Base Stats:** HP 95 / Atk 140 / Def 90 / SpA 100 / SpD 90 / Spe 135 (**BST 650**)
- **Weight:** 392 kg
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Fug** (see above).

### Gay Bowser

- **Tier:** PD
- **Types:** Dragon
- **Abilities:** Shell Armor / Rough Skin / Tough Claws (H)
- **Base Stats:** HP 80 / Atk 127 / Def 85 / SpA 83 / SpD 70 / Spe 90 (**BST 535**)
- **Weight:** 100 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 72
- **Physical (46):** Aqua Tail, Assurance, Bite, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, False Swipe, Fire Fang, Fire Punch, Fling, Giga Impact, Guillotine [BANNED], Ice Fang, Ice Punch, Iron Head, Iron Tail, Low Sweep, Meteor Mash, Night Slash, Outrage, Poison Jab, Rapid Spin, Reversal, Rock Slide, Rock Tomb, Rollout, Scale Shot, Scratch, Shadow Claw, Slash, Spike Cannon, Stomping Tantrum, Take Down, Thunder Fang, Thunder Punch, Trailblaze
- **Special (9):** Draco Meteor, Dragon Pulse, Fire Blast, Flamethrower, Hyper Beam, Snarl, Surf, Swift, Tera Blast
- **Status (17):** Charm, Dragon Cheer, Dragon Dance, Endure, Focus Energy, Leer, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Talk, Spiky Shield, Substitute, Sunny Day, Taunt, Withdraw

### Goodra-Hisui-Real Life

- **Tier:** PD
- **Types:** Dragon / Steel / Bug
- **Abilities:** Shell Armor / Gooey / Snail Fever (H)
- **Base Stats:** HP 90 / Atk 105 / Def 110 / SpA 105 / SpD 70 / Spe 5 (**BST 485**)
- **Weight:** 0.1 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 87
- **Physical (33):** Bide, Body Press, Body Slam, Breaking Swipe, Bulldoze, Counter, Dragon Claw, Dragon Tail, Earthquake, Facade, Feint, Fire Punch, Flail, Frustration, Giga Impact, Gyro Ball, Heavy Slam, Ice Spinner, Iron Head, Iron Tail, Knock Off, Lash Out, Outrage, Poison Tail, Return, Rock Slide, Rock Tomb, Secret Power, Skitter Smack, Stomping Tantrum, Tackle, Take Down, Thunder Punch
- **Special (32):** Absorb, Acid Spray, Blizzard, Bubble, Bug Buzz, Chilling Water, Draco Meteor, Dragon Breath, Dragon Pulse, Fire Blast, Flamethrower, Flash Cannon, Hidden Power, Hydro Pump, Hyper Beam, Ice Beam, Infestation, Mud Shot, Muddy Water, Round, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Steel Beam, Surf, Tera Blast, Thunder, Thunderbolt, Water Gun, Water Pulse, Weather Ball
- **Status (22):** Acid Armor, Attract, Charm, Confide, Curse, Double Team [BANNED], Dragon Cheer, Endure, Life Dew, Protect, Rain Dance, Rest, Sandstorm, Scary Face, Shelter, Sleep Talk, String Shot, Substitute, Sunny Day, Swagger, Tearful Look, Toxic

### Grapplevine

- **Tier:** PD
- **Types:** Grass / Fighting
- **Abilities:** Poison Point / Lingering Aroma / Punch Drunk (H)
- **Base Stats:** HP 77 / Atk 116 / Def 117 / SpA 48 / SpD 105 / Spe 68 (**BST 531**)
- **Weight:** 50.2 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (38):** Body Slam, Brick Break, Bullet Punch, Close Combat, Comet Punch, Counter, Darkest Lariat, Dizzy Punch, Double-Edge, Drain Punch, Dynamic Punch, Facade, Fire Punch, Focus Punch, Frustration, Giga Impact, Headlock, High Jump Kick, Ice Punch, Low Kick, Low Sweep, Mach Punch, Mega Punch, Natural Gift, Poison Jab, Power Whip, Power-Up Punch, Return, Revenge, Reversal, Rock Smash, Seed Bomb, Seismic Toss, Sky Uppercut, Submission, Take Down, Thunder Punch, Upper Hand
- **Special (20):** Acid, Acid Spray, Aura Sphere, Belch, Clear Smog, Energy Ball, Focus Blast, Giga Drain, Grass Knot, Hidden Power, Hyper Beam, Mud-Slap, Round, Sludge Bomb, Sludge Wave, Snore, Solar Beam, Tera Blast, Vacuum Wave, Venoshock
- **Status (23):** Attract, Bulk Up, Coaching, Confide, Curse, Detect, Double Team [BANNED], Endure, Gastro Acid, Helping Hand, Ingrain, Leech Seed, Poison Powder, Protect, Quick Guard, Rain Dance, Recycle, Rest, Sleep Talk, Substitute, Swagger, Toxic, Worry Seed

### Grimace-Alola

- **Tier:** PD
- **Types:** Poison / Fire
- **Abilities:** Stench / Volt Absorb / Mac Tonight (H)
- **Base Stats:** HP 90 / Atk 75 / Def 75 / SpA 110 / SpD 115 / Spe 50 (**BST 515**)
- **Weight:** 52 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 57
- **Physical (18):** Bite, Crunch, Dragon Rush, Earthquake, Facade, Fire Punch, Flame Charge, Fling, Foul Play, Giga Impact, Gunk Shot, Heat Crash, Jaw Lock, Knock Off, Play Rough, Poison Jab, Tackle, Take Down
- **Special (29):** Acid, Acid Spray, Ancient Power, Dark Pulse, Dazzling Gleam, Draco Meteor, Dragon Breath, Dragon Pulse, Draining Kiss, Earth Power, Ember, Energy Ball, Fairy Wind, Fire Blast, Fire Spin, Flamethrower, Giga Drain, Hyper Beam, Inferno, Lava Plume, Mud Shot, Overheat, Power Gem, Sludge Bomb, Sludge Wave, Snarl, Tera Blast, Venoshock, Weather Ball
- **Status (10):** Charm, Endure, Fake Tears, Poison Gas, Protect, Rest, Sleep Talk, Substitute, Toxic, Work Up

### Hamburger

- **Tier:** PD
- **Types:** Ground
- **Abilities:** Thick Fat / Aftermath / Earth Eater (H)
- **Base Stats:** HP 115 / Atk 105 / Def 95 / SpA 75 / SpD 80 / Spe 85 (**BST 555**)
- **Weight:** 1 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (26):** Beyond Beef Kick, Body Press, Body Slam, Bulldoze, Bullet Seed, Earthquake, Facade, Flame Wheel, Flare Blitz, Giga Impact, Grassy Glide, Gunk Shot, Headlong Rush, Heat Crash, High Horsepower, Leaf Blade, Leafage, Magnitude, Order Up, Poison Jab, Razor Leaf, Seed Bomb, Slam, Stomping Tantrum, Take Down, Wood Hammer
- **Special (16):** Acid Spray, Belch, Earth Power, Ember, Freeze-Dry, Heat Wave, Hyper Beam, Incinerate, Leaf Storm, Leaf Tornado, Magical Leaf, Overheat, Sludge, Sludge Bomb, Spit Up, Tera Blast
- **Status (18):** Amnesia, Aromatherapy, Beef Up, Bestow, Corrosive Gas, Endure, Follow Me, Gastro Acid, Leech Seed, Protect, Rest, Sleep Talk, Stockpile, Substitute, Swallow, Synthesis, Tearful Look, Will-O-Wisp

### Hamburger-Mega

- **Tier:** PD
- **Types:** Ground / Poison
- **Abilities:** Crazy Smoke
- **Base Stats:** HP 115 / Atk 105 / Def 115 / SpA 135 / SpD 100 / Spe 85 (**BST 655**)
- **Weight:** 1 kg
- **Required Item:** Jokerite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Hamburger** (see above).

### Iron Fisher

- **Tier:** PD
- **Types:** Water / Electric
- **Abilities:** Quark Drive
- **Base Stats:** HP 76 / Atk 130 / Def 88 / SpA 96 / SpD 136 / Spe 44 (**BST 570**)
- **Weight:** 193.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 91
- **Physical (29):** Aqua Tail, Bait And Tackle, Body Slam, Cut, Dig, Dive, Double-Edge, Explosion, Facade, Fling, Frustration, Giga Impact, Gunk Shot, Headbutt, Iron Head, Knock Off, Liquidation, Natural Gift, Poison Jab, Poison Sting, Return, Secret Power, Spike Cannon, Strength, Supercell Slam, Surging Strikes, Tackle, Take Down, Zing Zap
- **Special (34):** Acid, Acid Spray, Blizzard, Brine, Bubble Beam, Dark Pulse, Discharge, Electro Ball, Electroweb, Flash Cannon, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Infestation, Mud Shot, Mud-Slap, Muddy Water, Rising Voltage, Round, Scald, Shock Wave, Sludge Bomb, Snore, Surf, Swift, Thunder, Thunderbolt, Venoshock, Water Gun, Water Pulse, Weather Ball, Whirlpool, Zap Cannon
- **Status (28):** Attract, Captivate, Chilly Reception, Confide, Curse, Double Team [BANNED], Electric Terrain, Endure, Flash, Iron Defense, Mimic, Nature Power, Protect, Rain Dance, Rest, Safeguard, Sleep Talk, Spikes, Spiky Shield, Substitute, Sunny Day, Swagger, Sweet Scent, Thunder Wave, Toxic, Toxic Spikes, Trick Room, Withdraw

### Lickitung-Parched

- **Tier:** PD
- **Types:** Rock
- **Abilities:** Purifying Salt / Dry Skin / Technician (H)
- **Base Stats:** HP 110 / Atk 95 / Def 85 / SpA 75 / SpD 85 / Spe 45 (**BST 495**)
- **Weight:** 65.6 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (36):** Accelerock, Body Slam, Brick Break, Bulldoze, Cut, Dig, Double-Edge, Earthquake, Explosion, Facade, Fling, Focus Punch, Giga Impact, Hammer Arm, Iron Tail, Lick, Outrage, Power Whip, Rock Blast, Rock Slide, Rock Tomb, Rollout, Salt Cure, Sand Tomb, Slam, Solar Blade, Stomp, Stone Edge, Strength, Tail Slap, Take Down, Thief, Thrash, Wild Charge, Wrap, Zen Headbutt
- **Special (15):** Belch, Dream Eater, Fire Blast, Flamethrower, Grass Knot, Hyper Beam, Meteor Beam, Power Gem, Psychic, Psyshock, Shadow Ball, Snore, Solar Beam, Thunder, Thunderbolt
- **Status (25):** Agility, Amnesia, Confuse Ray, Curse, Defense Curl, Disable, Double Team [BANNED], Endure, Helping Hand, Protect, Psych Up, Rest, Sandstorm, Screech, Slack Off, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Supersonic, Swagger, Swords Dance, Toxic, Wish, Work Up

### Llamonade

- **Tier:** PD
- **Types:** Water / Grass
- **Abilities:** Cud Chew / Harvest / Sap Sipper (H)
- **Base Stats:** HP 95 / Atk 100 / Def 105 / SpA 80 / SpD 90 / Spe 55 (**BST 525**)
- **Weight:** 250 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (25):** Aqua Jet, Aqua Step, Body Slam, Bullet Seed, Dive, Facade, Frustration, Giga Impact, Grassy Glide, Gunk Shot, Ice Ball, Ice Spinner, Leafage, Liquidation, Natural Gift, Razor Leaf, Return, Seed Bomb, Sour Snatch, Stomp, Stomping Tantrum, Take Down, Trailblaze, Triple Dive, Waterfall
- **Special (29):** Absorb, Acid, Acid Spray, Apple Acid, Belch, Chilling Water, Earth Power, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Hidden Power, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Leaf Storm, Mega Drain, Mud Shot, Muddy Water, Sludge, Solar Beam, Surf, Syrup Bomb, Tera Blast, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (22):** Aqua Ring, Aromatherapy, Cotton Spore, Endure, Grassy Terrain, Helping Hand, Ingrain, Leech Seed, Life Dew, Protect, Rain Dance, Recycle, Rest, Role Play, Sleep Talk, Soak, Stun Spore, Substitute, Synthesis, Toxic, Water Sport, Worry Seed

### Melmetal-Chisel

- **Tier:** PD
- **Types:** Steel / Ice
- **Abilities:** Cooling System
- **Base Stats:** HP 135 / Atk 143 / Def 143 / SpA 80 / SpD 65 / Spe 34 (**BST 600**)
- **Weight:** 800 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 59
- **Physical (27):** Body Press, Body Slam, Brick Break, Brutal Swing, Darkest Lariat, Dive, Double Iron Bash, Dynamic Punch, Earthquake, Facade, Giga Impact, Gyro Ball, Headbutt, Heavy Slam, High Horsepower, Ice Hammer, Ice Punch, Iron Head, Mega Kick, Mega Punch, Rock Slide, Rock Tomb, Self-Destruct, Single Water Bash, Steel Roller, Superpower, Thunder Punch
- **Special (18):** Blizzard, Discharge, Flash Cannon, Frost Breath, Glaciate, Hyper Beam, Ice Beam, Powder Snow, Round, Snore, Solar Beam, Steel Beam, Thunder, Thunder Shock, Thunderbolt, Water Gun, Water Pledge, Water Pulse
- **Status (14):** Acid Armor, Electric Terrain, Endure, Harden, Iron Defense, Protect, Rain Dance, Rest, Sleep Talk, Snowscape, Substitute, Tail Whip, Thunder Wave, Toxic

### Mewtwo-Mega-XY

- **Tier:** PD
- **Types:** Psychic / Fighting
- **Abilities:** Neuroforce / Man (H)
- **Base Stats:** HP 96 / Atk 110 / Def 75 / SpA 104 / SpD 80 / Spe 105 (**BST 570**)
- **Weight:** 50.2 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 141
- **Physical (43):** Aerial Ace, Avalanche, Bide, Body Slam, Brick Break, Bulldoze, Counter, Dive, Double-Edge, Drain Punch, Dynamic Punch, Facade, Fling, Focus Punch, Foul Play, Frustration, Giga Impact, Headbutt, Low Kick, Low Sweep, Mega Kick, Mega Punch, Natural Gift, Pay Day, Power-Up Punch, Psycho Cut, Psystrike, Rage, Return, Reversal, Rock Climb, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Seismic Toss, Self-Destruct, Skull Bash, Stone Edge, Strength, Submission, Take Down, Zen Headbutt
- **Special (35):** Ancient Power, Bubble Beam, Charge Beam, Chilling Water, Confusion, Dark Pulse, Dream Eater, Earth Power, Electro Ball, Energy Ball, Flamethrower, Future Sight, Hex, Hidden Power, Hyper Beam, Ice Beam, Icy Wind, Incinerate, Mud-Slap, Night Shade, Power Gem, Psywave, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Swift, Tera Blast, Thunderbolt, Tri Attack, Water Gun, Water Pulse, Weather Ball
- **Status (63):** Agility, Ally Switch, Amnesia, Barrier, Bulk Up, Calm Mind, Confide, Confuse Ray, Curse, Detect, Disable, Double Team [BANNED], Embargo, Endure, Flash, Gravity, Guard Swap, Hail, Heal Pulse, Helping Hand, Imprison, Laser Focus, Life Dew, Light Screen, Magic Coat, Magic Room, Me First, Metronome, Mimic, Miracle Eye, Mist, Nightmare, Power Swap, Protect, Psych Up, Psychic Terrain, Rain Dance, Recover, Recycle, Reflect, Rest, Role Play, Safeguard, Sandstorm, Scary Face, Skill Swap, Sleep Talk, Snatch, Speed Swap, Spite, Substitute, Sunny Day, Swagger, Taunt, Telekinesis, Teleport, Thunder Wave, Torment, Toxic, Trick, Trick Room, Will-O-Wisp, Wonder Room

### Minior Swarm

- **Tier:** PD
- **Types:** Rock / Dragon
- **Abilities:** Starfall / Levitate (H)
- **Base Stats:** HP 90 / Atk 100 / Def 60 / SpA 100 / SpD 60 / Spe 120 (**BST 530**)
- **Weight:** 2.1 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 66
- **Physical (23):** Acrobatics, Bulldoze, Double-Edge, Earthquake, Endeavor, Explosion, Facade, Frustration, Giga Impact, Gyro Ball, Iron Head, Last Resort, Return, Rock Blast, Rock Slide, Rock Tomb, Rollout, Self-Destruct, Stone Edge, Tackle, Take Down, U-turn, Zen Headbutt
- **Special (17):** Ancient Power, Charge Beam, Dazzling Gleam, Draco Meteor, Earth Power, Hidden Power, Hyper Beam, Meteor Beam, Power Gem, Psychic, Round, Scorching Sands, Snore, Solar Beam, Swift, Tera Blast, Weather Ball
- **Status (26):** Attract, Autotomize, Calm Mind, Confide, Confuse Ray, Cosmic Power, Defense Curl, Double Team [BANNED], Endure, Gravity, Light Screen, Magnet Rise, Protect, Psych Up, Reflect, Rest, Rock Polish, Safeguard, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Swagger, Telekinesis, Toxic, Wish

### Moldengo

- **Tier:** PD
- **Types:** Ghost / Grass
- **Abilities:** Good as Mold
- **Base Stats:** HP 87 / Atk 60 / Def 95 / SpA 133 / SpD 91 / Spe 84 (**BST 550**)
- **Weight:** 19 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 34
- **Physical (4):** Astonish, Fling, Focus Punch, Poltergeist
- **Special (12):** Dazzling Gleam, Energy Ball, Focus Blast, Hex, Leaf Storm, Night Shade, Power Gem, Psychic, Psyshock, Shadow Ball, Sludge Bomb, Tera Blast
- **Status (18):** Confuse Ray, Copycat, Endure, Grassy Terrain, Leech Seed, Light Screen, Memento, Metronome, Nasty Plot, Protect, Reflect, Rest, Sleep Talk, Stun Spore, Substitute, Synthesis, Toxic, Trick

### Necrozma-Lightning Beak

- **Tier:** PD
- **Types:** Psychic / Electric
- **Abilities:** Prism Armor
- **Base Stats:** HP 89 / Atk 83 / Def 103 / SpA 131 / SpD 107 / Spe 67 (**BST 580**)
- **Weight:** 282 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (25):** Aerial Ace, Body Slam, Brick Break, Bulldoze, Earthquake, Facade, Fling, Giga Impact, Gyro Ball, Iron Head, Knock Off, Metal Claw, Night Slash, Outrage, Psychic Fangs, Psycho Cut, Rock Blast, Rock Slide, Rock Tomb, Shadow Claw, Slash, Smart Strike, Stone Edge, Thief, X-Scissor
- **Special (23):** Charge Beam, Confusion, Dark Pulse, Discharge, Dragon Pulse, Earth Power, Expanding Force, Flash Cannon, Future Sight, Heat Wave, Hyper Beam, Hyper Voice, Meteor Beam, Photon Geyser, Power Gem, Prismatic Laser, Psychic, Psyshock, Solar Beam, Stored Power, Swift, Tera Blast, Thunderbolt
- **Status (21):** Calm Mind, Dragon Dance, Endure, Gravity, Imprison, Iron Defense, Light Screen, Moonlight, Morning Sun, Protect, Reflect, Rest, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swords Dance, Thunder Wave, Trick Room

### Niagara Falls

- **Tier:** PD
- **Types:** Water / Fairy
- **Abilities:** Serene Grace / Misty Surge / Water Veil (H)
- **Base Stats:** HP 55 / Atk 82 / Def 64 / SpA 100 / SpD 100 / Spe 128 (**BST 529**)
- **Weight:** 888.4 kg
- **Gender:** N
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 56
- **Physical (13):** Aqua Jet, Body Slam, Dive, Facade, Flip Turn, Giga Impact, Ice Spinner, Knock Off, Liquidation, Play Rough, Take Down, Waterfall, Wave Crash
- **Special (20):** Aura Sphere, Chilling Water, Dazzling Gleam, Fairy Wind, Focus Blast, Hydro Pump, Hyper Beam, Icy Wind, Misty Explosion, Muddy Water, Raging Stream, Shadow Ball, Signal Beam, Strange Steam, Surf, Tera Blast, Vacuum Wave, Water Gun, Water Pulse, Whirlpool
- **Status (23):** Agility, Amnesia, Aqua Ring, Calm Mind, Charm, Defog, Endure, Flatter, Haze, Healing Wish, Life Dew, Light Screen, Magic Coat, Misty Terrain, Protect, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Swords Dance, Topsy-Turvy

### Niagara Falls-Midnight

- **Tier:** PD
- **Types:** Poison / Ghost
- **Abilities:** Shield Dust / Dazzling / Human Sacrifice (H)
- **Base Stats:** HP 75 / Atk 110 / Def 99 / SpA 82 / SpD 115 / Spe 48 (**BST 529**)
- **Weight:** 888.4 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 59
- **Physical (14):** Body Slam, Dive, Facade, Giga Impact, Gunk Shot, Ice Spinner, Knock Off, Phantom Force, Poison Jab, Poltergeist, Shadow Sneak, Stone Edge, Take Down, Waterfall
- **Special (20):** Acid, Acid Spray, Aura Sphere, Bitter Malice, Chilling Water, Clear Smog, Dazzling Gleam, Focus Blast, Hex, Hyper Beam, Icy Wind, Muddy Water, Night Shade, Ominous Wind, Shadow Ball, Signal Beam, Sludge Wave, Smog, Tera Blast, Vacuum Wave
- **Status (25):** Acid Armor, Amnesia, Charm, Confuse Ray, Corrosive Gas, Curse, Defog, Destiny Bond, Endure, Flatter, Haze, Light Screen, Magic Coat, Poison Gas, Protect, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Stealth Rock, Substitute, Swords Dance, Topsy-Turvy, Toxic

### Pimento

- **Tier:** PD
- **Types:** Fire / Fighting
- **Abilities:** Sharpness / Retain Spice (H)
- **Base Stats:** HP 85 / Atk 100 / Def 80 / SpA 60 / SpD 80 / Spe 100 (**BST 505**)
- **Weight:** 120 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 65
- **Physical (34):** Bitter Blade, Body Slam, Brutal Swing, Cut, Drain Punch, Facade, Feint Attack, Fire Punch, Flare Blitz, Fling, Focus Punch, Frustration, Giga Impact, Knock Off, Lick, Low Kick, Night Slash, Power-Up Punch, Psycho Cut, Pursuit, Return, Rock Smash, Rock Tomb, Sacred Sword, Secret Power, Slash, Stomping Tantrum, Sucker Punch, Superpower, Tackle, Thief, Throat Chop, Thunder Punch, Wrap
- **Special (12):** Burning Jealousy, Fire Blast, Fire Spin, Flame Burst, Flamethrower, Heat Wave, Hidden Power, Incinerate, Inferno, Overheat, Round, Snore
- **Status (19):** Amnesia, Attract, Bulk Up, Confide, Curse, Double Team [BANNED], Endure, Protect, Recycle, Rest, Sleep Talk, Snatch, Substitute, Sunny Day, Swagger, Taunt, Tickle, Toxic, Will-O-Wisp

### Pirasect

- **Tier:** PD
- **Types:** Bug / Water
- **Abilities:** Swift Swim / Plunder (H)
- **Base Stats:** HP 95 / Atk 105 / Def 95 / SpA 71 / SpD 105 / Spe 99 (**BST 570**)
- **Weight:** 82.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (31):** Aerial Ace, Aqua Jet, Assurance, Blunderblast, Bug Bite, Crabhammer, Explosion, Extreme Speed, Facade, Fell Stinger, Fly, Frustration, Fury Cutter, Giga Impact, Gunk Shot, Last Resort, Leech Life, Liquidation, Pursuit, Quick Attack, Razor Shell, Return, Secret Power, Self-Destruct, Shadow Claw, Slash, Thief, U-turn, Waterfall, X-Scissor, Zen Headbutt
- **Special (31):** Blizzard, Bubble Beam, Bug Buzz, Charge Beam, Chilling Water, Dark Pulse, Electroweb, Energy Ball, Giga Drain, Hidden Power, Hydro Pump, Hyper Beam, Ice Beam, Infestation, Muddy Water, Psychic, Round, Shock Wave, Signal Beam, Snore, Solar Beam, Struggle Bug, Surf, Swift, Thunder, Thunderbolt, Tri Attack, Water Gun, Water Pulse, Whirlpool, Zap Cannon
- **Status (27):** Ally Switch, Confide, Double Team [BANNED], Endure, Flash, Gravity, Hone Claws, Iron Defense, Light Screen, Lock-On, Magic Coat, Magnet Rise, Protect, Rain Dance, Recycle, Reflect, Rest, Rock Polish, Screech, Simple Beam, Sleep Talk, Substitute, Swagger, Telekinesis, Thunder Wave, Toxic, Trick

### Porygon-10

- **Tier:** PD
- **Types:** Normal / Flying
- **Abilities:** Trace / Clear Body / Analytic (H)
- **Base Stats:** HP 95 / Atk 50 / Def 105 / SpA 105 / SpD 115 / Spe 50 (**BST 520**)
- **Weight:** 1.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 99
- **Physical (23):** Aerial Ace, Bide, Brave Bird, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Foul Play, Frustration, Giga Impact, Headbutt, Iron Tail, Last Resort, Natural Gift, Rage, Return, Secret Power, Skull Bash, Tackle, Take Down, Thief, Wing Attack, Zen Headbutt
- **Special (31):** Air Cutter, Air Slash, Blizzard, Charge Beam, Chatter, Discharge, Dream Eater, Electroweb, Hidden Power, Hurricane, Hyper Beam, Hyperrealistic Quack, Ice Beam, Icy Wind, Psybeam, Psychic, Psyshock, Psywave, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Zap Cannon
- **Status (45):** Agility, Ally Switch, Barrier, Charge, Confide, Conversion, Conversion 2, Curse, Defense Curl, Defog, Double Team [BANNED], Eerie Impulse, Endure, Flash, Gravity, Guard Swap, Lock-On, Magic Coat, Magnet Rise, Mimic, Mirror Move, Nightmare, Pain Split, Power Swap, Protect, Psych Up, Rain Dance, Recover, Recycle, Reflect, Rest, Roost, Sharpen, Sleep Talk, Speed Swap, Substitute, Sunny Day, Swagger, Tailwind, Telekinesis, Thunder Wave, Toxic, Trick, Trick Room, Wonder Room

### Potential Vire

- **Tier:** PD
- **Types:** Electric / Fighting
- **Abilities:** Protosandthesis
- **Base Stats:** HP 95 / Atk 113 / Def 107 / SpA 87 / SpD 69 / Spe 99 (**BST 570**)
- **Weight:** 138.6 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (15):** Drain Punch, Fling, Giga Impact, Hammer Arm, Knock Off, Low Kick, Potential Punch, Rapid Spin, Rock Tomb, Spark, Supercell Slam, Superpower, Thief, Thunder Punch, Wild Charge
- **Special (14):** Ancient Power, Aura Sphere, Discharge, Electro Ball, Electroweb, Focus Blast, Hyper Beam, Shock Wave, Swift, Thunder, Thunderbolt, Uproar, Vacuum Wave, Weather Ball
- **Status (18):** Bulk Up, Charge, Electric Terrain, Follow Me, Helping Hand, Leer, Light Screen, Motor Charge, Protect, Reflect, Rest, Sand Attack, Sandstorm, Sleep Talk, Spikes, Substitute, Taunt, Thunder Wave

### Prinsutinea

- **Tier:** PD
- **Types:** Bug / Ice
- **Abilities:** Shield Dust / Ice Body / Ruler's Coronation (H)
- **Base Stats:** HP 79 / Atk 117 / Def 85 / SpA 119 / SpD 85 / Spe 95 (**BST 580**)
- **Weight:** 135.6 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 75
- **Physical (27):** Acrobatics, Aerial Ace, Attack Order, Avalanche, Body Slam, Bug Bite, Counter, Facade, First Impression, Fury Cutter, Giga Impact, Ice Fang, Ice Punch, Ice Shard, Ice Spinner, Icicle Crash, Icicle Spear, Leech Life, Pin Missile, Play Rough, Pounce, Quick Attack, Skitter Smack, Stomping Tantrum, Take Down, Triple Axel, U-turn
- **Special (25):** Air Cutter, Air Slash, Aurora Beam, Blizzard, Bug Buzz, Chilling Water, Dark Pulse, Dazzling Gleam, Extrasensory, Freeze-Dry, Frost Breath, Hurricane, Hyper Beam, Ice Beam, Infestation, Powder Snow, Psychic, Shadow Ball, Signal Beam, Silver Wind, Tera Blast, Tri Attack, Verglas Avarice, Water Pulse, Weather Ball
- **Status (23):** After You, Aurora Veil, Calm Mind, Chilly Reception, Endure, Hail, Helping Hand, Magic Coat, Mist, Powder, Protect, Quash, Rage Powder, Reflect, Refresh, Rest, Sleep Talk, Snowscape, Substitute, Tailwind, Taunt, Toxic, Whirlwind

### Questioning Statue

- **Tier:** PD
- **Types:** Flying
- **Abilities:** Serene Grace
- **Base Stats:** HP 95 / Atk 95 / Def 95 / SpA 95 / SpD 95 / Spe 50 (**BST 525**)
- **Weight:** 520 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 98
- **Physical (39):** Accelerock, Anchor Shot, Attack Order, Aura Wheel, Behemoth Blade, Bolt Strike, Bonemerang, Crush Grip, Diamond Storm, Dragon Ascent, Dragon Darts, Drum Beating, False Surrender, Flying Press, Freeze Shock, Fusion Bolt, Gear Grind, Glacial Lance, Grav Apple, Head Charge, Jaw Lock, Land's Wrath, Meteor Assault, Plasma Fists, Precipice Blades, Present, Psystrike, Shadow Bone, Shadow Force, Spirit Break, Spirit Shackle, Sunsteel Strike, Surging Strikes, Thousand Arrows, Thousand Waves, Thunderous Kick, Trop Kick, Volt Tackle, Wicked Blow
- **Special (40):** Aeroblast, Apple Acid, Astral Barrage, Blue Flare, Clanging Scales, Core Enforcer, Doom Desire, Dragon Energy, Dynamax Cannon, Eerie Spell, Eternabeam, Fiery Dance, Fiery Wrath, Fleur Cannon, Freezing Glare, Fusion Flare, Glaciate, Ice Burn, Luster Purge, Mind Blown, Mist Ball, Moongeist Beam, Nature's Madness, Oblivion Wing, Origin Pulse, Overdrive, Photon Geyser, Prismatic Laser, Roar of Time, Searing Shot, Secret Sword, Shell Side Arm, Shell Trap, Snipe Shot, Spacial Rend, Sparkling Aria, Steam Eruption, Strange Steam, Techno Blast, Water Shuriken
- **Status (19):** Baneful Bunker, Conversion, Conversion 2, Decorate, Defend Order, Floral Healing, Forest's Curse, Instruct, Jungle Healing, Kinesis, King's Shield, Lunar Dance, Magic Powder, Obstruct, Purify, Stuff Cheeks, Tar Shot, Teatime, Trick-or-Treat

### Rotom-Carbon Monoxide Detector

- **Tier:** PD
- **Types:** Electric / Poison
- **Abilities:** Levitate
- **Base Stats:** HP 50 / Atk 65 / Def 107 / SpA 105 / SpD 107 / Spe 86 (**BST 520**)
- **Weight:** 0.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 68
- **Physical (10):** Astonish, Facade, Foul Play, Frustration, Natural Gift, Poltergeist, Return, Secret Power, Sucker Punch, Thief
- **Special (28):** Charge Beam, Dark Pulse, Disarming Voice, Discharge, Dream Eater, Electro Ball, Electroweb, Hex, Hidden Power, Hyper Voice, Mud-Slap, Night Shade, Ominous Wind, Rising Voltage, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Toxic Smoke, Uproar, Volt Switch
- **Status (30):** Ally Switch, Charge, Confide, Confuse Ray, Defog, Double Team [BANNED], Eerie Impulse, Electric Terrain, Endure, Flash, Helping Hand, Light Screen, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Reflect, Rest, Sleep Talk, Snatch, Spite, Substitute, Sunny Day, Swagger, Telekinesis, Thunder Wave, Toxic, Trick, Will-O-Wisp

### Shockhopper

- **Tier:** PD
- **Types:** Ice / Electric
- **Abilities:** Ice Body / Static / Energize (H)
- **Base Stats:** HP 80 / Atk 35 / Def 80 / SpA 100 / SpD 80 / Spe 125 (**BST 500**)
- **Weight:** 16 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (24):** Acrobatics, Aerial Ace, Avalanche, Body Slam, Brave Bird, Drill Peck, Dual Wingbeat, Facade, Fly, Giga Impact, Ice Ball, Ice Punch, Ice Shard, Ice Spinner, Icicle Spear, Peck, Pluck, Poison Jab, Sky Attack, Sky Drop, Supercell Slam, Take Down, Triple Axel, Wild Charge
- **Special (26):** Air Cutter, Aurora Beam, Blizzard, Boomburst, Charge Beam, Discharge, Echoed Voice, Electro Ball, Freeze-Dry, Frost Breath, Hurricane, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Rising Voltage, Round, Shock Wave, Sludge Bomb, Snore, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Zap Cannon
- **Status (19):** Attract, Aurora Veil, Charge, Defog, Eerie Impulse, Electric Terrain, Endure, Hail, Haze, Magnetic Flux, Protect, Rest, Roost, Sleep Talk, Snowscape, Substitute, Tailwind, Thunder Wave, Toxic

### Sligma

- **Tier:** PD
- **Types:** Fire / Dragon
- **Abilities:** Ligma
- **Base Stats:** HP 74 / Atk 77 / Def 86 / SpA 76 / SpD 126 / Spe 50 (**BST 489**)
- **Weight:** 17.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 141
- **Physical (54):** Aqua Tail, Assurance, Bide, Body Press, Body Slam, Breaking Swipe, Brutal Swing, Bulldoze, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Explosion, Facade, Feint, Fire Punch, Flail, Flame Charge, Flare Blitz, Focus Punch, Frustration, Giga Impact, Gyro Ball, Heat Crash, Ice Ball, Iron Tail, Knock Off, Mega Kick, Mega Punch, Natural Gift, Outrage, Poison Tail, Power Whip, Pyro Ball, Return, Rock Blast, Rock Slide, Rock Smash, Rock Throw, Rock Tomb, Rollout, Sand Tomb, Secret Power, Self-Destruct, Skitter Smack, Smack Down, Stomping Tantrum, Stone Edge, Strength, Superpower, Tackle, Take Down, Temper Flare, Thunder Punch
- **Special (51):** Absorb, Acid Spray, Ancient Power, Blizzard, Bubble, Burning Jealousy, Chilling Water, Clear Smog, Draco Meteor, Dragon Breath, Dragon Pulse, Earth Power, Electro Ball, Ember, Energy Ball, Fire Blast, Fire Spin, Flame Burst, Flamethrower, Focus Blast, Heat Wave, Hidden Power, Hydro Pump, Hyper Beam, Ice Beam, Incinerate, Infestation, Lava Plume, Mist Ball, Mud Shot, Mud-Slap, Muddy Water, Overheat, Power Gem, Round, Scald, Scorching Sands, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Smog, Snore, Solar Beam, Surf, Tera Blast, Thunder, Thunderbolt, Water Gun, Water Pulse, Weather Ball
- **Status (36):** After You, Amnesia, Attract, Captivate, Charm, Confide, Curse, Defense Curl, Double Team [BANNED], Dragon Cheer, Endure, Hail, Harden, Iron Defense, Laser Focus, Light Screen, Mimic, Nature Power, Pain Split, Protect, Rain Dance, Recover, Reflect, Refresh, Rest, Rock Polish, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Tearful Look, Toxic, Will-O-Wisp, Yawn

### Sligma-Mega

- **Tier:** PD
- **Types:** Fire / Dragon
- **Abilities:** Ligma Aura
- **Base Stats:** HP 74 / Atk 147 / Def 96 / SpA 76 / SpD 126 / Spe 70 (**BST 589**)
- **Weight:** 150.5 kg
- **Required Item:** Sligma Ball
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Sligma** (see above).

### Sportapex

- **Tier:** PD
- **Types:** Water / Fighting
- **Abilities:** Justified / Limber / Regenerator (H)
- **Base Stats:** HP 93 / Atk 113 / Def 117 / SpA 70 / SpD 72 / Spe 75 (**BST 540**)
- **Weight:** 80.8 kg
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 59
- **Physical (24):** Acrobatics, Astonish, Body Press, Body Slam, Bounce, Counter, Cross Chop, Dive, Double Hit, Drain Punch, Facade, Fling, Flip Turn, High Jump Kick, Ice Spinner, Low Sweep, Mach Punch, Rapid Spin, Spirit Break, Storm Throw, Superpower, Take Down, Trailblaze, Wave Crash
- **Special (13):** Aura Sphere, Blizzard, Chilling Water, Disarming Voice, Draining Kiss, Hydro Pump, Ice Beam, Icy Wind, Surf, Swift, Tera Blast, Water Gun, Water Pulse
- **Status (22):** Agility, Bulk Up, Charm, Detect, Encore, Endure, Focus Energy, Haze, Heal Pulse, Helping Hand, Mist, Protect, Psych Up, Rain Dance, Recycle, Refresh, Rest, Sleep Talk, Substitute, Supersonic, Taunt, Tickle

### Starwalker

- **Tier:** PD
- **Types:** Fairy / Dark
- **Abilities:** The Original / Starwalker (H)
- **Base Stats:** HP 95 / Atk 115 / Def 85 / SpA 78 / SpD 73 / Spe 74 (**BST 520**)
- **Weight:** 42 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (33):** Assurance, Axe Kick, Beat Up, Body Slam, Brutal Swing, Comet Punch, Darkest Lariat, Double Kick, Double-Edge, Facade, Feint Attack, Foul Play, Giga Impact, High Jump Kick, Jump Kick, Knock Off, Lash Out, Last Resort, Low Kick, Mega Kick, Natural Gift, Night Slash, Pay Day, Payback, Power Trip, Rage, Return, Smack Down, Spirit Break, Star Kick, Strength, Sucker Punch, Take Down
- **Special (12):** Alluring Voice, Dark Pulse, Dazzling Gleam, Disarming Voice, Fairy Wind, Fiery Wrath, Hyper Beam, Meteor Beam, Misty Explosion, Moonblast, Power Gem, Tera Blast
- **Status (34):** After You, Attract, Bestow, Captivate, Celebrate, Charm, Confide, Copycat, Disable, Embargo, Endure, Flatter, Harden, Healing Wish, Helping Hand, Mean Look, Memento, Misty Terrain, Moonlight, Nasty Plot, Play Nice, Protect, Rest, Sleep Talk, Starfall, Stealth Rock, Substitute, Swords Dance, Taunt, Teleport, Torment, Wide Guard, Wish, Work Up

### Stunfisk-Galar

- **Tier:** PD
- **Types:** Steel / Ground
- **Abilities:** Filter / Mimicry (H)
- **Base Stats:** HP 109 / Atk 81 / Def 99 / SpA 66 / SpD 84 / Spe 32 (**BST 471**)
- **Weight:** 20.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (26):** Astonish, Bind, Bounce, Bulldoze, Counter, Crunch, Dig, Earthquake, Facade, Fissure [BANNED], Flail, Foul Play, Grassy Glide, Ice Fang, Lash Out, Metal Claw, Payback, Revenge, Rock Slide, Rock Tomb, Snap Trap, Steel Roller, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle
- **Special (18):** Earth Power, Expanding Force, Flash Cannon, Misty Explosion, Mud Shot, Mud-Slap, Muddy Water, Rising Voltage, Round, Scald, Sludge Bomb, Sludge Wave, Snore, Steel Beam, Surf, Terrain Pulse, Uproar, Water Gun
- **Status (20):** Attract, Curse, Endure, Iron Defense, Metal Sound, Pain Split, Protect, Rain Dance, Reflect Type, Rest, Sandstorm, Screech, Slack Off, Sleep Talk, Spite, Stealth Rock, Substitute, Swords Dance, Thunder Wave, Yawn

### Stunfisk-Galar-Mega

- **Tier:** PD
- **Types:** Steel / Ground
- **Abilities:** Mimicry
- **Base Stats:** HP 109 / Atk 131 / Def 119 / SpA 46 / SpD 104 / Spe 62 (**BST 571**)
- **Weight:** 60 kg
- **Required Item:** Stunfiskite
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Stunfisk-Galar** (see above).

### Subzero from Mortal Kombat

- **Tier:** PD
- **Types:** Normal / Ice
- **Abilities:** Infiltrator / Technician / Refrigerate (H)
- **Base Stats:** HP 80 / Atk 115 / Def 75 / SpA 110 / SpD 70 / Spe 100 (**BST 550**)
- **Weight:** 95 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 45
- **Physical (25):** Close Combat, Comet Punch, Cut, Double Kick, Facade, Fake Out, False Swipe, Feint, Frustration, Fury Attack, Giga Impact, Ice Ball, Ice Punch, Ice Shard, Icicle Spear, Low Kick, Low Sweep, Natural Gift, Pound, Quick Attack, Scratch, Spike Cannon, Take Down, Triple Axel, U-turn
- **Special (12):** Blizzard, Freeze-Dry, Frost Breath, Glaciate, Hidden Power, Hyper Beam, Ice Beam, Icy Wind, Powder Snow, Sheer Cold [BANNED], Swift, Tera Blast
- **Status (8):** Detect, Endure, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Toxic

### Teto

- **Tier:** PD
- **Types:** Electric
- **Abilities:** Well-Baked Body / Unburden / Utau (H)
- **Base Stats:** HP 93 / Atk 119 / Def 93 / SpA 99 / SpD 62 / Spe 99 (**BST 565**)
- **Weight:** 62 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (18):** Drill Run, Dual Wingbeat, Facade, Fire Punch, First Impression, Fly, Fury Attack, Giga Impact, Hyper Drill, Leech Life, Quick Attack, Rapid Spin, Spark, Steel Wing, Supercell Slam, Thunder Punch, U-turn, Wild Charge
- **Special (15):** Alluring Voice, Echoed Voice, Electroweb, Flash Cannon, Hyper Voice, Overdrive, Round, Shadow Ball, Shock Wave, Teto Territory, Thunder, Thunderbolt, Uproar, Volt Switch, Zap Cannon
- **Status (13):** Agility, Confide, Electric Terrain, Magnet Rise, Metal Sound, Nasty Plot, Protect, Rest, Sleep Talk, Substitute, Taunt, Thunder Wave, Work Up

### The Familiar Shadow

- **Tier:** PD
- **Types:** Ghost / Dragon
- **Abilities:** Weak Armor / Cloud Nine / Deja Vu (H)
- **Base Stats:** HP 105 / Atk 102 / Def 74 / SpA 90 / SpD 61 / Spe 138 (**BST 570**)
- **Weight:** 40.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (25):** Beat Up, Dragon Claw, Fly, Grav Apple, Heavy Slam, Ice Shard, Icicle Spear, Iron Head, Iron Tail, Lunge, Plasma Fists, Psychic Fangs, Rapid Spin, Shadow Claw, Shadow Punch, Shadow Sneak, Spark, Spirit Shackle, Submission, Sunsteel Strike, Superpower, Thousand Waves, Vital Throw, Volt Tackle, Zen Headbutt
- **Special (12):** Aurora Beam, Blast Burn, Blue Flare, Confusion, Dragon Pulse, Flash Cannon, Ice Beam, Mega Drain, Night Daze, Shadow Ball, Snarl, Water Pulse
- **Status (7):** Dark Void, Feather Dance, Howl, Mimic, Poison Powder, Switcheroo, Toxic Spikes

### The Regent

- **Tier:** PD
- **Types:** Fairy / Psychic
- **Abilities:** Divine Right
- **Base Stats:** HP 75 / Atk 97 / Def 95 / SpA 112 / SpD 103 / Spe 53 (**BST 535**)
- **Weight:** 100 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 56
- **Physical (16):** Attack Order, Axe Kick, Barrage, Body Slam, Drill Run, Facade, Fell Stinger, Gunk Shot, Hammer Arm, Heat Crash, Heavy Slam, Hyper Drill, Meteor Mash, Psycho Cut, Spirit Break, Take Down
- **Special (13):** Dazzling Gleam, Eerie Spell, Energy Ball, Falling Star, Meteor Beam, Moonblast, Psyshock, Scorching Sands, Sludge Bomb, Snore, Sovereign Blade, Tera Blast, Trump Card
- **Status (27):** Ally Switch, Barrier, Charm, Cosmic Power, Crafty Shield, Defend Order, Endure, Forge, Gravity, Heal Block, Helping Hand, Light Screen, Lunar Dance, Magic Room, Mean Look, Metronome, Miracle Eye, Moonlight, Protect, Reflect, Rest, Rototiller, Sleep Talk, Substitute, Taunt, Torment, Trick Room

### The Ringer

- **Tier:** PD
- **Types:** Dark
- **Abilities:** Frost Bell
- **Base Stats:** HP 90 / Atk 80 / Def 105 / SpA 105 / SpD 85 / Spe 65 (**BST 530**)
- **Weight:** 241 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 63
- **Physical (19):** Astonish, Beat Up, Body Slam, Brutal Swing, Facade, Feint, Feint Attack, Fling, Foul Play, Heavy Slam, Icicle Crash, Icicle Spear, Knock Off, Payback, Punishment, Stone Edge, Sucker Punch, Take Down, Thief
- **Special (19):** Alluring Voice, Aura Sphere, Bitter Malice, Blizzard, Dark Pulse, Echoed Voice, Freeze-Dry, Frost Breath, Hyper Voice, Ice Beam, Icy Wind, Night Shade, Power Gem, Psychic Noise, Shadow Ball, Snarl, Snore, Tera Blast, Uproar
- **Status (25):** Confuse Ray, Curse, Endure, Grudge, Harden, Haze, Heal Bell, Helping Hand, Memento, Metal Sound, Metronome, Moonlight, Perish Song, Protect, Recover, Rest, Screech, Sleep Talk, Snowscape, Spite, Stealth Rock, Substitute, Sunny Day, Torment, Trick

### Tynar

- **Tier:** PD
- **Types:** Rock / Dark
- **Abilities:** Sand Stream / Shed Skin / Solid Rock (H)
- **Base Stats:** HP 100 / Atk 134 / Def 110 / SpA 86 / SpD 90 / Spe 60 (**BST 580**)
- **Weight:** 13 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 119
- **Physical (63):** Acrobatics, Aerial Ace, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Cut, Dig, Double-Edge, Dragon Claw, Dragon Tail, Dynamic Punch, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Fling, Focus Punch, Foul Play, Frustration, Giga Impact, Hammer Arm, Iron Head, Iron Tail, Jaw Lock, Knock Off, Lash Out, Lunge, Mega Punch, Meteor Mash, Night Slash, Outrage, Power-Up Punch, Pursuit, Retaliate, Return, Rock Blast, Rock Climb, Rock Slide, Rock Tomb, Rock Wrecker, Sand Tomb, Secret Power, Seismic Toss, Shadow Claw, Slash, Smack Down, Stomping Tantrum, Stone Edge, Strength, Sucker Punch, Super Fang, Superpower, Take Down, Thief, Thrash, Throat Chop, Thunder Fang, Thunder Punch
- **Special (21):** Burning Jealousy, Dark Pulse, Draco Meteor, Dragon Breath, Earth Power, Flamethrower, Focus Blast, Hidden Power, Hyper Beam, Hyper Voice, Ice Beam, Night Shade, Power Gem, Shadow Ball, Shock Wave, Sludge Bomb, Swift, Tera Blast, Thunderbolt, Water Pulse, Weather Ball
- **Status (35):** Block, Bulk Up, Curse, Double Team [BANNED], Dragon Dance, Endure, Helping Hand, Hone Claws, Leer, Light Screen, Metronome, Nasty Plot, Pain Split, Protect, Recycle, Reflect, Rest, Roar, Rock Polish, Safeguard, Sandstorm, Screech, Skill Swap, Sleep Talk, Snatch, Spikes, Stealth Rock, Substitute, Swagger, Taunt, Thunder Wave, Torment, Toxic, Trick, Work Up

### Tynar-Mega

- **Tier:** PD
- **Types:** Rock / Dark
- **Abilities:** Mac Tonight
- **Base Stats:** HP 100 / Atk 164 / Def 150 / SpA 86 / SpD 110 / Spe 70 (**BST 680**)
- **Weight:** 17 kg
- **Required Item:** Tynarite
- **Existing Sample Sets:** 1

- **Learnset:** Inherits learnset from **Tynar** (see above).

### Typhlosion-Hisui-Performative

- **Tier:** PD
- **Types:** Normal / Ghost
- **Abilities:** Soundproof / Punk Rock / Grassy Surge (H)
- **Base Stats:** HP 73 / Atk 84 / Def 78 / SpA 119 / SpD 85 / Spe 95 (**BST 534**)
- **Weight:** 70.1 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 107
- **Physical (49):** Aerial Ace, Body Slam, Brick Break, Bulldoze, Covet, Crush Claw, Cut, Dig, Double Kick, Double-Edge, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Focus Punch, Frustration, Fury Cutter, Fury Swipes, Giga Impact, Gyro Ball, Headbutt, Iron Head, Iron Tail, Low Kick, Natural Gift, Play Rough, Poltergeist, Quick Attack, Return, Reversal, Rock Slide, Rock Smash, Rollout, Secret Power, Shadow Claw, Stomping Tantrum, Strength, Submission, Tackle, Take Down, Temper Flare, Thrash, Thunder Punch, Wild Charge, Zen Headbutt
- **Special (31):** 24 Karat Labubu, Blast Burn, Burn Up, Burning Jealousy, Ember, Extrasensory, Fire Pledge, Fire Spin, Flame Burst, Focus Blast, Hex, Hidden Power, Hyper Beam, Hyper Voice, Incinerate, Infernal Parade, Inferno, Lava Plume, Matcha Gotcha, Matcharuption, Mud-Slap, Night Shade, Psychic, Psychic Noise, Psyshock, Round, Shadow Ball, Snore, Solar Beam, Swift, Tera Blast
- **Status (27):** Attract, Calm Mind, Captivate, Confide, Confuse Ray, Curse, Defense Curl, Detect, Double Team [BANNED], Endure, Foresight, Howl, Leer, Mimic, Nature Power, Protect, Rest, Roar, Sleep Talk, Smokescreen, Spite, Substitute, Sunny Day, Swagger, Toxic, Will-O-Wisp, Work Up

### Ursaluna-Crescentmoon

- **Tier:** PD
- **Types:** Ground / Normal
- **Abilities:** Shining Moon
- **Base Stats:** HP 109 / Atk 83 / Def 82 / SpA 111 / SpD 117 / Spe 53 (**BST 555**)
- **Weight:** 275 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 119
- **Physical (62):** Aerial Ace, Avalanche, Body Press, Body Slam, Brick Break, Bulldoze, Chip Away, Counter, Covet, Cross Chop, Crunch, Dig, Double-Edge, Drain Punch, Earthquake, Facade, Feint Attack, Fire Punch, Fling, Frustration, Fury Swipes, Giga Impact, Gunk Shot, Hammer Arm, Headbutt, Heavy Slam, High Horsepower, Ice Punch, Last Resort, Lick, Low Kick, Mega Kick, Mega Punch, Metal Claw, Meteor Mash, Natural Gift, Night Slash, Payback, Play Rough, Power-Up Punch, Retaliate, Return, Rock Slide, Rock Tomb, Rollout, Scratch, Secret Power, Seed Bomb, Seismic Toss, Shadow Claw, Slash, Smack Down, Stomping Tantrum, Stone Edge, Strength, Superpower, Take Down, Thief, Thrash, Throat Chop, Thunder Punch, Trailblaze
- **Special (19):** Aura Sphere, Crescent Shine, Earth Power, Focus Blast, Hidden Power, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Meteor Beam, Mirror Coat, Mud-Slap, Power Gem, Round, Snarl, Snore, Swift, Tera Blast, Uproar
- **Status (38):** Attract, Baby-Doll Eyes, Belly Drum, Bulk Up, Captivate, Charm, Confide, Curse, Defense Curl, Double Team [BANNED], Endure, Fake Tears, Helping Hand, Hone Claws, Laser Focus, Leer, Metronome, Mimic, Play Nice, Protect, Rain Dance, Refresh, Rest, Roar, Scary Face, Sleep Talk, Spikes, Starfall, Substitute, Sunny Day, Swagger, Sweet Scent, Swords Dance, Taunt, Torment, Wish, Work Up, Yawn

### Vespiquen

- **Tier:** PD
- **Types:** Bug / Flying
- **Abilities:** Queenly Majesty / Magic Guard / Supreme Overlord (H)
- **Base Stats:** HP 71 / Atk 110 / Def 102 / SpA 60 / SpD 102 / Spe 85 (**BST 530**)
- **Weight:** 38.5 kg
- **Gender:** F
- **Pre-evolution:** Combee (moves merged below)
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 95
- **Physical (35):** Acrobatics, Aerial Ace, Assurance, Attack Order, Beat Up, Brave Bird, Bug Bite, Cross Poison, Cut, Dual Wingbeat, Endeavor, Facade, Fell Stinger, First Impression, Fling, Frustration, Fury Cutter, Fury Swipes, Giga Impact, Lunge, Natural Gift, Pin Missile, Poison Sting, Pounce, Pursuit, Return, Revenge, Reversal, Secret Power, Skitter Smack, Slash, Take Down, Thief, U-turn, X-Scissor
- **Special (24):** Air Cutter, Air Slash, Bug Buzz, Gust, Hex, Hidden Power, Hurricane, Hyper Beam, Infestation, Mud-Slap, Ominous Wind, Pollen Puff, Power Gem, Psychic Noise, Round, Signal Beam, Silver Wind, Sludge Bomb, Snore, Struggle Bug, Swift, Tera Blast, Uproar, Venoshock
- **Status (36):** Agility, Aromatherapy, Aromatic Mist, Attract, Captivate, Confide, Confuse Ray, Defend Order, Defog, Destiny Bond, Double Team [BANNED], Endure, Flash, Heal Order, Helping Hand, Hone Claws, Laser Focus, Protect, Quash, Rain Dance, Rest, Roost, Scary Face, Screech, Sleep Talk, Spikes, Spite, String Shot, Substitute, Sunny Day, Swagger, Sweet Scent, Tailwind, Taunt, Toxic, Toxic Spikes

### War of the Worlds

- **Tier:** PD
- **Types:** Ground / Ice
- **Abilities:** ice cube's my dad?? / Long Reach (H)
- **Base Stats:** HP 100 / Atk 75 / Def 70 / SpA 120 / SpD 75 / Spe 80 (**BST 520**)
- **Weight:** 62.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 30
- **Physical (11):** Earthquake, Facade, Fissure [BANNED], Ice Ball, Ice Fang, Ice Hammer, Ice Shard, Ice Spinner, Land's Wrath, Stomping Tantrum, Take Down
- **Special (10):** Aeroblast, Air Cutter, Air Slash, amazon delivery drone, Earth Power, Gust, Ice Beam, Icy Wind, Snore, Tera Blast
- **Status (9):** Defog, Endure, Helping Hand, Protect, Rest, Sleep Talk, Spikes, Substitute, Tailwind

### Whatsappdos

- **Tier:** PD
- **Types:** Electric / Flying
- **Abilities:** Wind Power / Static (H)
- **Base Stats:** HP 91 / Atk 91 / Def 86 / SpA 121 / SpD 91 / Spe 101 (**BST 581**)
- **Weight:** 52.6 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 88
- **Physical (25):** Acrobatics, Aerial Ace, Bide, Brave Bird, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Fly, Frustration, Giga Impact, Headbutt, Natural Gift, Peck, Pluck, Rage, Return, Rock Smash, Secret Power, Sky Attack, Sky Drop, Steel Wing, Supercell Slam, Take Down, Wild Charge
- **Special (28):** Air Cutter, Ancient Power, Charge Beam, Discharge, Electro Ball, Extrasensory, Heat Wave, Hidden Power, Hurricane, Hyper Beam, Mud-Slap, Ominous Wind, Razor Wind, Rising Voltage, Round, Shock Wave, Signal Beam, Snore, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Twister, Voice Mail, Volt Switch, Weather Ball, Zap Cannon
- **Status (35):** Agility, Baton Pass [BANNED], Charge, Confide, Curse, Defog, Detect, Double Team [BANNED], Eerie Impulse, Electric Terrain, Endure, Flash, Hail, Helping Hand, Laser Focus, Leer, Light Screen, Magnetic Flux, Metal Sound, Mimic, Protect, Rain Dance, Reflect, Rest, Roar, Roost, Sandstorm, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Thunder Wave, Toxic, Whirlwind

### Wirescruel

- **Tier:** PD
- **Types:** Electric / Steel
- **Abilities:** Heatproof / Transistor (H)
- **Base Stats:** HP 80 / Atk 70 / Def 65 / SpA 80 / SpD 120 / Spe 100 (**BST 515**)
- **Weight:** 55 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 44
- **Physical (14):** Bind, Body Press, Constrict, Facade, Giga Impact, Iron Head, Knock Off, Magnet Bomb, Power Whip, Rapid Spin, Spark, Supercell Slam, Wrap, Zing Zap
- **Special (16):** Discharge, Flash Cannon, Giga Drain, Hydro Steam, Hyper Beam, Mega Drain, Mirror Shot, Parabolic Charge, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Volt Switch, Weather Ball, Whirlpool, Zap Cannon
- **Status (14):** Aqua Ring, Charge, Corrosive Gas, Electric Terrain, Iron Defense, Livewire, Metal Sound, Power Sap, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Thunder Wave

## 7. Sample Sets Status (20/57 Entries Covered, 25 Total Sets)

### Legal Non-Mega / Non-Battle-Only Species Currently Missing Sample Sets (34)

- **Amoonguss-FairyRing** (PD, Grass/Fairy, Rough Skin / Effect Spore (H), Spe 30)
- **Applin-Wormy** (PD, Bug/Grass, Bulletproof / Prism Armor / Magic Worms (H), Spe 79)
- **Assist Akyuu** (PD, Grass/Fairy, Wonder Guard / Magic Bounce (H), Spe 40)
- **Bibarel-Purposeless** (PD, Poison/Water, Technician / Thick Fat / Intoxicate (H), Spe 20)
- **Big Clefable** (PD, Fairy, Star Guard / Steadfast / Unaware (H), Spe 60)
- **Burning Feet** (PD, Normal/Fire, Protosandthesis, Spe 117)
- **Crow Who Knows** (PD, Psychic/Flying, Forewarn / Refrigerate / Delayed Punchline (H), Spe 100)
- **EVIL Registeel** (PD, Steel/Dark, Pickpocket / Heavy Metal / Bulletproof (H), Spe 50)
- **Fug** (PD, Dragon/Flying, Air Lock, Spe 75)
- **Fug-Mega** (PD, Dragon/Flying, Intimidate, Spe 135)
- **Grapplevine** (PD, Grass/Fighting, Poison Point / Lingering Aroma / Punch Drunk (H), Spe 68)
- **Grimace-Alola** (PD, Poison/Fire, Stench / Volt Absorb / Mac Tonight (H), Spe 50)
- **Iron Fisher** (PD, Water/Electric, Quark Drive, Spe 44)
- **Lickitung-Parched** (PD, Rock, Purifying Salt / Dry Skin / Technician (H), Spe 45)
- **Llamonade** (PD, Water/Grass, Cud Chew / Harvest / Sap Sipper (H), Spe 55)
- **Moldengo** (PD, Ghost/Grass, Good as Mold, Spe 84)
- **Necrozma-Lightning Beak** (PD, Psychic/Electric, Prism Armor, Spe 67)
- **Niagara Falls-Midnight** (PD, Poison/Ghost, Shield Dust / Dazzling / Human Sacrifice (H), Spe 48)
- **Pimento** (PD, Fire/Fighting, Sharpness / Retain Spice (H), Spe 100)
- **Pirasect** (PD, Bug/Water, Swift Swim / Plunder (H), Spe 99)
- **Porygon-10** (PD, Normal/Flying, Trace / Clear Body / Analytic (H), Spe 50)
- **Prinsutinea** (PD, Bug/Ice, Shield Dust / Ice Body / Ruler's Coronation (H), Spe 95)
- **Rotom-Carbon Monoxide Detector** (PD, Electric/Poison, Levitate, Spe 86)
- **Shockhopper** (PD, Ice/Electric, Ice Body / Static / Energize (H), Spe 125)
- **Sligma** (PD, Fire/Dragon, Ligma, Spe 50)
- **Starwalker** (PD, Fairy/Dark, The Original / Starwalker (H), Spe 74)
- **Stunfisk-Galar** (PD, Steel/Ground, Filter / Mimicry (H), Spe 32)
- **Subzero from Mortal Kombat** (PD, Normal/Ice, Infiltrator / Technician / Refrigerate (H), Spe 100)
- **The Familiar Shadow** (PD, Ghost/Dragon, Weak Armor / Cloud Nine / Deja Vu (H), Spe 138)
- **The Regent** (PD, Fairy/Psychic, Divine Right, Spe 53)
- **Vespiquen** (PD, Bug/Flying, Queenly Majesty / Magic Guard / Supreme Overlord (H), Spe 85)
- **War of the Worlds** (PD, Ground/Ice, ice cube's my dad?? / Long Reach (H), Spe 80)
- **Whatsappdos** (PD, Electric/Flying, Wind Power / Static (H), Spe 101)
- **Wirescruel** (PD, Electric/Steel, Heatproof / Transistor (H), Spe 100)

### Existing Sample Sets (25 Sets Across 20 Species)

```text
# Deoxys — Sample #1 @ Weakness Policy
Deoxys @ Weakness Policy
Ability: Protean
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Calm Mind
- Psychic
- Focus Blast
- Shadow Ball

# Espinas — Sample #4 @ Black Sludge
Espinas @ Black Sludge
Ability: Toxic Debris
EVs: 192 HP / 252 SpA / 4 SpD / 60 Spe
Modest Nature
IVs: 0 Atk
- Giga Drain
- Sludge Bomb
- Thunder Wave
- Spiky Shield

# Espinas-Zenith — Sample #2 @ Espinasite
Espinas-Zenith @ Espinasite
Ability: Toxic Debris
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Giga Drain
- Sludge Bomb
- Flame Burst
- Calm Mind

# Floxicloak — Sample #3 @ Heavy-Duty Boots
Floxicloak @ Heavy-Duty Boots
Ability: Dry Skin
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Nasty Plot
- Dark Pulse
- Hurricane
- Focus Blast

# Gay Bowser — Sample #1 @ Life Orb
Gay Bowser @ Life Orb
Ability: Tough Claws
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Dragon Claw
- Meteor Mash
- Brick Break
- Dragon Dance

# Goodra-Hisui-Real Life — Sample #2 @ Assault Vest
Goodra-Hisui-Real Life @ Assault Vest
Ability: Snail Fever
EVs: 248 HP / 8 Def / 252 SpD
Sassy Nature
- Dragon Tail
- Flash Cannon
- Flamethrower
- Knock Off

# Goodra-Hisui-Real Life — Sample #4 @ Heavy-Duty Boots
Goodra-Hisui-Real Life @ Heavy-Duty Boots
Ability: Snail Fever
EVs: 248 HP / 8 Atk / 252 Def
Impish Nature
- Acid Armor
- Body Press
- Knock Off
- Toxic

# Hamburger — Sample #2 @ Leftovers
Hamburger @ Leftovers
Ability: Thick Fat
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
- Beyond Beef Kick
- Will-O-Wisp
- Freeze-Dry
- Synthesis

# Melmetal-Chisel — Sample #3 @ Leftovers
Melmetal-Chisel @ Leftovers
Ability: Cooling System
EVs: 252 Atk / 4 Def / 252 SpD
Careful Nature
- Double Iron Bash
- Superpower
- Toxic
- Protect

# Mewtwo-Mega-XY — Sample #4 @ Leftovers
Mewtwo-Mega-XY @ Leftovers
Ability: Neuroforce
EVs: 248 HP / 8 SpD / 252 Spe
Jolly Nature
- Psystrike
- Drain Punch
- Will-O-Wisp
- Taunt

# Minior Swarm — Sample #4 @ Star Sweet
Minior Swarm @ Star Sweet
Ability: Starfall
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Stealth Rock
- Draco Meteor
- Earth Power
- U-turn

# Niagara Falls — Sample #1 @ Light Clay
Niagara Falls @ Light Clay
Ability: Misty Surge
EVs: 252 HP / 4 SpD / 252 Spe
Jolly Nature
- Reflect
- Light Screen
- Flip Turn
- Healing Wish

# Niagara Falls — Sample #3 @ Choice Specs
Niagara Falls @ Choice Specs
Ability: Misty Surge
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Healing Wish
- Surf
- Strange Steam
- Flip Turn

# Potential Vire — Sample #1 @ Booster Energy
Potential Vire @ Booster Energy
Ability: Protosandthesis
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Potential Punch
- Drain Punch
- Knock Off
- Bulk Up

# Questioning Statue — Sample #2 @ Heavy-Duty Boots
Questioning Statue @ Heavy-Duty Boots
Ability: Serene Grace
EVs: 248 HP / 252 SpA / 8 Spe
Modest Nature
IVs: 0 Atk
- Oblivion Wing
- Fiery Dance
- Secret Sword
- Obstruct

# Sportapex — Sample #2 @ Heavy-Duty Boots
Sportapex @ Heavy-Duty Boots
Ability: Regenerator
EVs: 252 HP / 252 Atk / 4 SpD
Adamant Nature
- Drain Punch
- Ice Spinner
- Rapid Spin
- Bulk Up

# Sportapex — Sample #3 @ Heavy-Duty Boots
Sportapex @ Heavy-Duty Boots
Ability: Regenerator
EVs: 248 HP / 252 Def / 8 SpD
Impish Nature
- Wave Crash
- Body Press
- Rapid Spin
- Flip Turn

# Sportapex — Sample #4 @ Assault Vest
Sportapex @ Assault Vest
Ability: Regenerator
EVs: 252 HP / 4 Def / 252 SpD
Careful Nature
- Wave Crash
- Storm Throw
- Rapid Spin
- Flip Turn

# Teto — Sample #1 @ Throat Spray
Teto @ Throat Spray
Ability: Unburden
EVs: 4 Def / 252 SpA / 252 Spe
Modest Nature
IVs: 0 Atk
- Overdrive
- Teto Territory
- Flash Cannon
- Nasty Plot

# The Ringer — Sample #2 @ Heavy-Duty Boots
The Ringer @ Heavy-Duty Boots
Ability: Frost Bell
EVs: 248 HP / 252 Def / 8 SpA
Bold Nature
IVs: 0 Atk
- Dark Pulse
- Haze
- Recover
- Stealth Rock

# Tynar — Sample #1 @ Weakness Policy
Tynar @ Weakness Policy
Ability: Solid Rock
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Knock Off
- Brick Break
- Acrobatics
- Dragon Dance

# Tynar — Sample #4 @ Tynarite
Tynar @ Tynarite
Ability: Solid Rock
EVs: 112 HP / 252 Atk / 20 SpD / 124 Spe
Adamant Nature
- Stone Edge
- Knock Off
- Superpower
- Pursuit

# Tynar-Mega — Sample #4 @ Tynarite [Mega]
Tynar-Mega @ Tynarite
Ability: Mac Tonight
EVs: 112 HP / 252 Atk / 20 SpD / 124 Spe
Adamant Nature
- Stone Edge
- Knock Off
- Superpower
- Pursuit

# Typhlosion-Hisui-Performative — Sample #3 @ Heavy-Duty Boots
Typhlosion-Hisui-Performative @ Heavy-Duty Boots
Ability: Grassy Surge
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Infernal Parade
- Matcha Gotcha
- 24 Karat Labubu
- Will-O-Wisp

# Ursaluna-Crescentmoon — Sample #3 @ Leftovers
Ursaluna-Crescentmoon @ Leftovers
Ability: Shining Moon
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
IVs: 0 Atk
- Spikes
- Earth Power
- Wish
- Protect
```

## 8. Aliases Reference

| Alias | Pokémon |
| --- | --- |
| `miniorblue` | — |
| `miniorgreen` | — |
| `miniorindigo` | — |
| `miniororange` | — |
| `miniorred` | — |
| `miniorviolet` | — |
| `minioryellow` | — |
