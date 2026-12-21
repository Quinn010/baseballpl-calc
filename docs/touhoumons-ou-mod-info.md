# [Gen 9] Touhoumons OU — Complete Mod Reference

> Single-file reference generated from the mod source data, canonical Gen 9 move/ability/item descriptions, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Touhoumons` (Gen 9 National Dex Singles, **Level 100**).
- **No Terastallization / No Z-Moves / No Megas:** `Terastal Clause` and `Z-Move Clause` are active; omit `Tera Type:` lines and do not assign Z-Crystals or Mega Stones.
- **Species Clause applies** (and do not use OHKO/Evasion moves tagged `[BANNED]`).
- **Special Touhoumons mechanics & items:**
  - **`Summer Backdoor`:** if held by `Cirno`, transforms her into `Cirno-Tanned` at battle start.
  - **`Jeweled Pagoda`:** `Nazrin` and `Shou Toramaru` get `1.5×` power on Fairy moves.
  - **`Mask of Hope`:** holder cannot use the same move twice in a row; allows `Libero` to activate repeatedly.
  - **`Booster Energy`:** modified to also activate `Cactus Drive` (in addition to `Protosynthesis` and `Quark Drive`).
  - **`Plates`:** all 17 elemental Plates cannot be taken/Knocked Off from **`Eiki Shiki`** (dex num `-38`).
  - **`Hakkero` in Rain:** Fire-type moves from a Pokémon with `Hakkero` ignore Rain's `0.5×` Fire damage suppression.
- **Exact learnsets only:** forms do NOT inherit vanilla Pokémon learnsets. Only assign moves listed under each form in Section 6.
- **Output format:** standard Pokémon Showdown import/export format with exact names, max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves.

## 2. Format Rules, Clauses, Bans & Special Mechanics

- **Format:** `[Gen 9] Touhoumons OU` (Singles, Level 100)
- **Description:** Touhou Project cast featuring 138 custom Pokémon (including alternate forms) with custom abilities, moves, and signature items.
- **Smogon Thread:** https://www.smogon.com/forums/threads/3773598/
- **Info Sheet:** https://docs.google.com/spreadsheets/d/1l_eJmI78eV4bcssn1LN7uRG4ADLTla1swtPgXfxBMpM/
- **Ruleset:** `Standard NatDex`, `Terastal Clause`, `!Evasion Clause`, `Evasion Moves Clause`, `Data Preview`, `Z-Move Clause`
- **Banlist:** All Pokémon except the `Petmod` tier.
- **Unbanlist:** `Petmod`
- **Allowed tiers:** `Petmod`

`OHKO Clause` and `Evasion Moves Clause` ban OHKO and evasion-boosting moves (tagged `[BANNED]` in Section 6). `Sleep Clause Mod` applies via `Standard NatDex` (sleep moves are legal, limited to 1 sleeping opponent at a time).

### Special Mechanics & Excluded Entries

- **Rain Dance (Modified):** Fire-type moves used by a Pokémon with `Hakkero` are NOT weakened by Rain (`conditions.ts`).
- **Cirno-Tanned Battle Start Transform:** if `Cirno` holds `Summer Backdoor`, she transforms into `Cirno-Tanned` at battle start and sets her ability to `Cirno-Tanned`'s primary ability (`conditions.ts`).
- **Eiki Shiki Plates:** all 17 Type Plates cannot be removed from `Eiki Shiki` (internal num `-38`).
- **Booster Energy (Modified):** activates `Cactus Drive` when Grassy Terrain is not active, in addition to `Protosynthesis` / `Quark Drive`.

## 3. Custom & Modified Abilities, Moves, and Items

### 3a. Custom & Modified Abilities (47)

| Ability | Description |
| --- | --- |
| 100 Medicines | Heals status conditions at the end of the turn while in grassy terrain. |
| Anemic | Special moves have 1.2x power, cost 2 PP. |
| Black and White | Super effective moves deal 1.5x damage, not very effective deals half. |
| Black Smoke | Other Pokémon on the field cannot have their stats increased unless immune to Powder. |
| Brain of the Moon | Dark and Psychic damage taken is halved. |
| Cactus Drive | Grassy Terrain active or Booster Energy used: highest stat is 1.3x, or 1.5x if Speed. |
| Corrupt Data | When an attacker makes contact with this Pokemon, the attacker becomes typeless. |
| Curse Gathering | Redirects status moves targeting an ally to the user instead. |
| Cut Deep | Slicing moves lower the target's Def. by one stage. |
| Dango Influence | Consuming a berry increases Atk. by one stage. |
| Dark Border | Fairy and Fire damage taken is halved. |
| Delusion | Heal 12.5% at the end of each turn while confused or in psychic terrain. |
| Demon Parade | Speed is doubled if an opponent is burned. |
| Devil's Recitation | Dark-Type moves have 1.5x power in Psychic Terrain. |
| Dexterity | Immunity to entry hazards. |
| Dragon Eater | Attacks deal 1.5x damage against Dragon-Types. |
| Echo | Sound immunity, repeats sound moves used. |
| Fool's Gold | Immunity to Status moves, changes to Defeatist after activating. |
| Four Seasons | Okina Matara's forme changes to match the weather. |
| Grow Bigger | Once per battle the pokémon can Dynamax for one turn. |
| Hakkero | Fire moves not weakened by Rain. |
| Heal by Desire | Ghost immunity, heals 25% when hit by Ghost. |
| Heavy Stone | On switch-in, sets Gravity for 5 turns. |
| Illusory Backing | Allies' Sound moves have 1.3x power. |
| Immovable | This Pokemon cannot be forced out. |
| Jealous | Gain 10% extra damage per increased stat stage on the opponent, max 100%. |
| Libero *(Modified vanilla)* | This Pokemon's type changes to the type of the move it is using. Once per switch-in. |
| Lunatic Torch | Gain the effects of Sun while in Psychic Terrain. |
| Maid's Trick | Slicing moves have priority at full HP. |
| Marching Orders | The Pokémon takes its turn immediately after an ally attacks, excludes priority moves. |
| Misty Step | Speed is doubled in Misty Terrain. |
| Netherworld's Spring | Clears Snow at the end of each turn to heal by 33%. |
| Night Song | Sound moves become Dark-Type. |
| Pristine Beat | Moves used multiple times in a row get 20% stronger up to a 100% boost. |
| Property | Prevents the Pokémon's item from being removed. |
| Recollection | On switch-in, learn the opponent's moves in addition to your own. |
| Summon Nyuudou | Transforms Ichirin Kumoi into Ichirin and Unzan when switching out. |
| Surprise | On switch-in, lower opponent's Sp. Atk. by 1 stage, Psychic-Types are immune. |
| Sword of Hisou | Activate Sword of Ruin while a weather effect is active. |
| Truth Overload | An attacker making contact has a 30% chance to become confused. |
| Undefined Defense | Halves damage taken from moves of the Pokémon's Tera type. |
| Vampirism | Biting moves drain 25% of damage dealt. |
| Void | On switch-in, opponent's abilities are suppressed. |
| Watery Grave | Summons Rain for 5 turns after KO-ing an opponent. |
| Were-Hakutaku | Transforms Keine into Keine-Hakutaku after KO-ing an opponent. |
| Wicked Power | When this Pokémon is hit, its next Dark-Type move has 2x power. |
| Winter Hearth | Fire moves are twice as powerful during Snow. |

### 3b. Custom & Modified Moves (26)

| Move | Type | Cat | BP | Acc | PP | Prio | Description |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Body Swap | Normal | Status | — | — | 10 | 0 | Heals 50% and changes Hecatia's forme (Otherworld->Earth->Moon) |
| Cloud Fist | Flying | Physical | 100 | 90% | 10 | 0 | Lowers the user's Speed by one stage. |
| Dancing Blow | Fighting | Physical | 80 | 95% | 10 | 0 | 20% chance to lower target Sp.Atk by one stage. |
| Dream Seal | Flying | Special | 70 | — | 10 | 0 | Inflicts partial trapping. |
| Drink Up | Fighting | Status | — | — | 20 | 0 | Boosts Atk and SpD by +1 (Fighting-type Status). |
| Dust Upheaval | Ground | Physical | 70 | 100% | 10 | 0 | Summons Sandstorm before attacking. 20% Chance to flinch |
| Excavate | Ground | Physical | 65 | 90% | 15 | 0 | Removes hazards from the user's side, double power when removing hazards. |
| Forbidden Barrage | Dark | Special | 110 | 80% | 5 | 0 | 10% chance to flinch. |
| Hyperspace Fury *(Modified vanilla)* | Dark | Physical | 100 | — | 5 | 0 | Hoopa-U: Lowers user's Def by 1; breaks protect. |
| Invoke Amaterasu | Fire | Status | — | 100% | 10 | 0 | User gains +1 attack, becomes Fire-type, slicing moves become Fire-type |
| Invoke Honoikazuchi | Electric | Status | — | 100% | 10 | 0 | User gains +1 speed, becomes Electric-type, slicing moves become Electric-type |
| Invoke Ishikori-Dome | Ice | Status | — | 100% | 10 | 0 | User's ability becomes Magic Bounce, becomes Ice-type, slicing moves become Ice-type |
| Iron Chomp | Steel | Physical | 80 | 100% | 5 | 0 | Traps the target. |
| Light of Ruin *(Modified vanilla)* | Fairy | Special | 140 | 90% | 5 | 0 | Has 1/2 recoil. |
| Lunatic Bullet | Psychic | Special | 40 | 100% | 20 | +0.1 | Moves first in its priority bracket. |
| Missile | Steel | Physical | 90 | — | 10 | 0 | 20% chance to inflict burn. |
| Nerve Poison | Poison | Special | 80 | 100% | 15 | 0 | 30% chance to inflict paralysis. |
| Sculpted Armor | Ground | Status | — | — | 20 | 0 | Raises Def. and Sp.Def by one stage, adds Ground, can target an ally. |
| Shikigami Rush | Psychic | Special | 70 | 100% | 5 | 0 | Gains priority if Ran Yakumo is the user's ally. |
| Silver Dagger | Steel | Physical | 75 | 100% | 15 | 0 | 1.5x damage when moving before the target. |
| Sticky Web *(Modified vanilla)* | Bug | Status | — | — | 20 | 0 | Lowers Speed of grounded foes by 1 on switch-in. |
| Stone Stacking | Ghost | Special | 140 | 100% | 5 | 0 | Sets stealth rock on the user's side of the field. |
| Super Scope 3d | Water | Physical | 20 | 90% | 10 | 0 | Hits 3 times, stronger each hit, each hit checks accuracy. |
| Toxic Spikes *(Modified vanilla)* | Poison | Status | — | — | 20 | 0 | Poisons grounded foes on switch-in. Max 2 layers. |
| Water Plates | Water | Physical | 50 | 90% | 15 | 0 | Hits twice, high critical hit rate. |
| Wicked Energy | Dark | Status | — | — | 20 | 0 | Boosts SpD by +1; doubles the power of the user's next Dark-type move (Dark-type Charge clone). |

### 3c. Custom & Modified Items (7)

| Item | Effect / Description |
| --- | --- |
| Booster Energy *(Modified vanilla)* | Activates Protosynthesis, Quark Drive, or Cactus Drive when their matching weather/terrain is not active. Single use. |
| Jeweled Pagoda | Nazrin, Shou Toramaru: Fairy moves have 1.5x power. |
| Mask of Hope | Holder can't use the same move twice in a row, allows Libero to activate repeatedly. |
| Moon Stone *(Modified vanilla)* | Evolves certain species of Pokemon when used. |
| Summer Backdoor | If held by a Cirno, this item changes its forme to Tanned. |
| Type Plates (all 17) *(Modified vanilla)* | Same as vanilla (1.2× power to matching type), plus cannot be taken or Knocked Off from `Eiki Shiki`. |
| Water Stone *(Modified vanilla)* | Evolves certain species of Pokemon when used. |

## 4. All Legal Pokémon — Summary Table (138 Entries)

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Petmod | Alice Margatroid | Steel / Psychic | Analytic / Ice Body / Competitive (H) | 70 | 92 | 80 | 118 | 130 | 70 | 560 | 1 | — |
| Petmod | Ariya Iwanaga | Rock | Immovable / Wonder Skin / Sturdy (H) | 130 | 117 | 86 | 130 | 86 | 46 | 595 | 1 | — |
| Petmod | Aunn Komano | Rock / Fairy | Rock Head / Solid Rock / Guard Dog (H) | 80 | 115 | 72 | 60 | 110 | 65 | 502 | 1 | — |
| Petmod | Aya Shameimaru | Flying | Infiltrator / Early Bird / Forewarn (H) | 66 | 100 | 72 | 100 | 72 | 170 | 580 | 1 | — |
| Petmod | Benben Tsukumo | Normal / Electric | Vital Spirit / Volt Absorb / Minus (H) | 75 | 62 | 99 | 105 | 70 | 99 | 510 | 1 | — |
| Petmod | Byakuren Hijiri | Fighting / Psychic | Inner Focus / Devil's Recitation (H) | 83 | 110 | 50 | 105 | 80 | 117 | 545 | 1 | — |
| Petmod | Chen | Normal | Quick Feet / Technician / Sheer Force (H) | 70 | 100 | 62 | 88 | 70 | 120 | 510 | 1 | — |
| Petmod | Chimata Tenkyuu | Steel / Flying | Property | 95 | 70 | 90 | 110 | 110 | 85 | 560 | 1 | — |
| Petmod | Chimi Houjuu | Grass / Dark | Magic Guard | 68 | 92 | 64 | 100 | 100 | 120 | 544 | 1 | — |
| Petmod | Chiyari Tenkajin | Fire / Ghost | Flame Body / Cursed Body / Toxic Boost (H) | 81 | 112 | 83 | 70 | 70 | 84 | 500 | 1 | — |
| Petmod | Cirno | Ice / Fairy | Hustle / Ice Body / Slush Rush (H) | 60 | 99 | 59 | 119 | 64 | 109 | 510 | 1 | — |
| Petmod | Cirno-Tanned | Ice / Grass | Drought | 60 | 139 | 59 | 139 | 64 | 109 | 570 | 1 | Item: Summer Backdoor |
| Petmod | Clownpiece | Fairy / Fire | Flame Body / Lunatic Torch (H) | 150 | 40 | 55 | 85 | 50 | 110 | 490 | 1 | — |
| Petmod | Daiyousei | Fairy | Misty Step | 95 | 57 | 45 | 120 | 78 | 100 | 495 | 1 | — |
| Petmod | Doremy Sweet | Psychic | Psychic Surge / Bad Dreams (H) | 81 | 75 | 122 | 94 | 73 | 40 | 485 | 1 | — |
| Petmod | Eika Ebisu | Ghost / Rock | Water Absorb / Friend Guard (H) | 55 | 80 | 140 | 95 | 100 | 50 | 520 | 1 | — |
| Petmod | Eiki Shiki | Normal | Black and White / No Guard (H) | 75 | 100 | 77 | 118 | 140 | 90 | 600 | 1 | — |
| Petmod | Eirin Yagokoro | Poison / Psychic | Natural Cure / Brain of the Moon / Curious Medicine (H) | 85 | 90 | 65 | 95 | 200 | 55 | 590 | 1 | — |
| Petmod | Enoko Mitsugashira | Steel / Dark | Iron Barbs / Scrappy / Strong Jaw (H) | 75 | 127 | 102 | 73 | 60 | 58 | 495 | 1 | — |
| Petmod | Eternity Larva | Bug / Flying | Flash Fire / Regenerator / Chlorophyll (H) | 60 | 56 | 66 | 138 | 37 | 103 | 460 | 1 | — |
| Petmod | Flandre Scarlet | Dark / Fire | Mold Breaker / Pressure / Moxie (H) | 50 | 130 | 83 | 135 | 98 | 99 | 595 | 1 | — |
| Petmod | Fujiwara no Mokou | Fire / Fighting | Regenerator | 100 | 112 | 55 | 91 | 63 | 94 | 515 | 1 | — |
| Petmod | Hata no Kokoro | Psychic / Ghost | Libero | 80 | 112 | 80 | 112 | 80 | 90 | 554 | 1 | — |
| Petmod | Hatate Himekaidou | Psychic / Flying | Trace / Anticipation / Technician (H) | 70 | 82 | 60 | 108 | 78 | 140 | 538 | 1 | — |
| Petmod | Hecatia-Otherworld | Dark / Ghost | Pressure | 80 | 60 | 120 | 90 | 120 | 100 | 570 | 1 | — |
| Forme | Hecatia-Earth | Water / Grass | Natural Cure | 80 | 60 | 105 | 110 | 105 | 110 | 570 | 1 | — |
| Forme | Hecatia-Moon | Fairy / Dragon | Dazzling | 80 | 60 | 90 | 130 | 90 | 120 | 570 | 1 | — |
| Petmod | Hina Kagiyama | Poison / Dark | Curse Gathering / Flare Boost (H) | 90 | 65 | 80 | 95 | 110 | 75 | 515 | 1 | — |
| Petmod | Hisami Yomotsu | Grass / Ghost | Sticky Hold / Poison Point / Oblivious (H) | 85 | 60 | 110 | 98 | 71 | 76 | 500 | 1 | — |
| Petmod | Hong Meiling | Fighting / Dragon | Steadfast / Sand Rush / Comatose (H) | 80 | 125 | 100 | 84 | 60 | 100 | 549 | 1 | — |
| Petmod | Ichirin Kumoi | Fighting | Summon Nyuudou | 75 | 80 | 55 | 45 | 65 | 85 | 405 | 1 | — |
| Forme | Ichirin and Unzan | Fighting / Flying | Iron Fist | 75 | 140 | 105 | 105 | 85 | 55 | 565 | 1 | — |
| Petmod | Iku Nagae | Dragon / Electric | Swift Swim / Levitate / Multiscale (H) | 75 | 100 | 70 | 110 | 90 | 95 | 540 | 1 | — |
| Petmod | Joon Yorigami | Steel / Poison | Fool's Gold | 100 | 70 | 88 | 118 | 62 | 92 | 530 | 1 | — |
| Petmod | Junko | Normal | Mold Breaker | 100 | 100 | 100 | 100 | 100 | 100 | 600 | 1 | — |
| Petmod | Kagerou Imaizumi | Dark / Normal | Fluffy / Strong Jaw (H) | 78 | 112 | 95 | 62 | 86 | 100 | 533 | 1 | — |
| Petmod | Kaguya Houraisan | Fairy | Magic Guard | 120 | 60 | 79 | 102 | 60 | 94 | 515 | 1 | — |
| Petmod | Kanako Yasaka | Ground / Flying | Storm Drain / Mirror Armor (H) | 100 | 115 | 120 | 88 | 77 | 70 | 570 | 1 | — |
| Petmod | Kasen Ibaraki | Grass / Fighting | Steadfast / 100 Medicines / Wicked Power (H) | 70 | 130 | 50 | 95 | 120 | 95 | 560 | 1 | — |
| Petmod | Keiki Haniyasushin | Ground / Electric | Analytic / Sand Force / Electric Surge (H) | 80 | 105 | 80 | 115 | 92 | 100 | 572 | 1 | — |
| Petmod | Keine | Steel / Normal | Were-Hakutaku / Stalwart (H) | 80 | 110 | 92 | 100 | 88 | 80 | 550 | 1 | — |
| Forme | Keine-Hakutaku | Steel / Dragon | Were-Hakutaku | 80 | 135 | 92 | 155 | 108 | 110 | 680 | 1 | — |
| Petmod | Kisume | Rock / Dark | Sturdy / Guts / Flash Fire (H) | 45 | 85 | 130 | 80 | 125 | 45 | 510 | 1 | — |
| Petmod | Koakuma | Dark | Prankster / Quick Feet (H) | 75 | 67 | 71 | 102 | 80 | 95 | 490 | 1 | — |
| Petmod | Kogasa Tatara | Water / Fairy | Surprise / Bulletproof / Steelworker (H) | 70 | 100 | 81 | 83 | 73 | 113 | 520 | 1 | — |
| Petmod | Koishi Komeiji | Psychic / Normal | Unaware / Synchronize / Delusion (H) | 49 | 42 | 118 | 96 | 157 | 108 | 570 | 1 | — |
| Petmod | Komachi Onozuka | Water / Ghost | Sharpness / Truant / Unaware (H) | 97 | 118 | 100 | 88 | 77 | 30 | 510 | 1 | — |
| Petmod | Kutaka Niwatari | Water / Flying | Natural Cure / Simple / Steadfast (H) | 75 | 97 | 70 | 114 | 80 | 95 | 531 | 1 | — |
| Petmod | Kyouko Kasodani | Normal | Echo | 74 | 76 | 87 | 93 | 69 | 106 | 505 | 1 | — |
| Petmod | Letty Whiterock | Ice | Snow Warning / Heatproof (H) | 132 | 70 | 104 | 95 | 64 | 54 | 519 | 1 | — |
| Petmod | Lily White | Fairy / Grass | Regenerator / Chlorophyll / Grassy Surge (H) | 94 | 30 | 82 | 92 | 82 | 105 | 485 | 1 | — |
| Petmod | Luna Child | Dark / Fairy | Soundproof / Insomnia (H) | 65 | 45 | 50 | 100 | 130 | 110 | 500 | 1 | — |
| Petmod | Lunasa Prismriver | Ghost | Soundproof / Shadow Shield (H) | 80 | 65 | 75 | 90 | 120 | 100 | 530 | 1 | — |
| Petmod | Lyrica Prismriver | Ghost | Soundproof / Illusory Backing (H) | 80 | 65 | 65 | 110 | 110 | 100 | 530 | 1 | — |
| Petmod | Mai Teireida | Fighting | Dancer / Vital Spirit (H) | 70 | 100 | 65 | 95 | 65 | 120 | 515 | 1 | — |
| Petmod | Mamizou Futatsuiwa | Grass / Normal | Infiltrator / Solid Rock (H) | 105 | 121 | 80 | 83 | 61 | 50 | 500 | 1 | — |
| Petmod | Marisa Kirisame | Fire / Normal | Magician / Hakkero / Reckless (H) | 61 | 112 | 45 | 120 | 87 | 125 | 550 | 1 | — |
| Petmod | Mayumi Joutouguu | Ground / Steel | Stalwart / Marching Orders / Defiant (H) | 100 | 115 | 65 | 75 | 65 | 70 | 490 | 1 | — |
| Petmod | Medicine Melancholy | Poison | Liquid Ooze / Poison Point / Soul-Heart (H) | 74 | 75 | 135 | 100 | 83 | 58 | 525 | 1 | — |
| Petmod | Megumu Iizunamaru | Flying / Psychic | Air Lock / Pressure (H) | 110 | 90 | 55 | 100 | 85 | 110 | 550 | 1 | — |
| Petmod | Merlin Prismriver | Ghost | Soundproof / Berserk (H) | 80 | 75 | 65 | 120 | 90 | 100 | 530 | 1 | — |
| Petmod | Mike Gotoukuji | Steel | Super Luck / Competitive (H) | 55 | 93 | 72 | 109 | 70 | 115 | 514 | 1 | — |
| Petmod | Minamitsu Murasa | Water / Ghost | Steelworker / Aftermath / Watery Grave (H) | 104 | 118 | 50 | 82 | 43 | 108 | 505 | 1 | — |
| Petmod | Minoriko Aki | Grass / Ground | Harvest / Sap Sipper (H) | 110 | 55 | 110 | 90 | 85 | 44 | 494 | 1 | — |
| Petmod | Misumaru Tamatsukuri | Rock | Beads of Ruin | 60 | 75 | 65 | 120 | 102 | 102 | 524 | 1 | — |
| Petmod | Momiji Inubashiri | Steel / Fighting | Keen Eye / Guard Dog / Strong Jaw (H) | 70 | 115 | 135 | 55 | 50 | 100 | 525 | 1 | — |
| Petmod | Momoyo Himemushi | Bug / Rock | Swarm / Dragon Eater / Speed Boost (H) | 90 | 134 | 84 | 90 | 72 | 65 | 535 | 1 | — |
| Petmod | Mononobe no Futo | Water / Fire | Natural Cure / Super Luck / Power Spot (H) | 90 | 105 | 70 | 110 | 100 | 70 | 545 | 1 | — |
| Petmod | Mystia Lorelei | Dark / Flying | Night Song / Tough Claws / Punk Rock (H) | 85 | 79 | 70 | 110 | 98 | 108 | 550 | 1 | — |
| Petmod | Nareko Michigami | Ground / Psychic | Sand Force / Synchronize / Filter (H) | 86 | 68 | 83 | 105 | 130 | 73 | 545 | 1 | — |
| Petmod | Narumi Yatadera | Ice / Rock | Sturdy / Winter Hearth (H) | 70 | 65 | 70 | 120 | 70 | 100 | 495 | 1 | — |
| Petmod | Nazrin | Ground / Steel | Lightning Rod / Pickup (H) | 81 | 89 | 80 | 95 | 80 | 130 | 555 | 1 | — |
| Petmod | Nemuno Sakata | Grass / Rock | Cut Deep / Intimidate (H) | 71 | 110 | 105 | 64 | 70 | 75 | 495 | 1 | — |
| Petmod | Nina Watari | Water / Electric | Trace / Surge Surfer / Truth Overload (H) | 75 | 64 | 150 | 99 | 70 | 82 | 540 | 1 | — |
| Petmod | Nitori Kawashiro | Water / Steel | Swift Swim / Rain Dish / Transistor (H) | 81 | 96 | 92 | 110 | 61 | 70 | 510 | 1 | — |
| Petmod | Nue Houjuu | Dark / Ghost | Shed Skin / Undefined Defense (H) | 105 | 90 | 60 | 120 | 80 | 70 | 525 | 1 | — |
| Petmod | Okina Matara | Normal / Dark | Four Seasons | 85 | 120 | 80 | 130 | 80 | 85 | 580 | 1 | — |
| Forme | Okina Matara-Autumn | Rock / Dark | Four Seasons | 85 | 120 | 80 | 130 | 80 | 85 | 580 | 1 | Ability: Four Seasons |
| Forme | Okina Matara-Spring | Water / Dark | Four Seasons | 85 | 120 | 80 | 130 | 80 | 85 | 580 | 1 | Ability: Four Seasons |
| Forme | Okina Matara-Summer | Fire / Dark | Four Seasons | 85 | 120 | 80 | 130 | 80 | 85 | 580 | 1 | Ability: Four Seasons |
| Forme | Okina Matara-Winter | Ice / Dark | Four Seasons | 85 | 120 | 80 | 130 | 80 | 85 | 580 | 1 | Ability: Four Seasons |
| Petmod | Parsee Mizuhashi | Dark | Jealous / Aftermath (H) | 93 | 100 | 75 | 92 | 120 | 56 | 536 | 1 | — |
| Petmod | Patchouli Knowledge | Psychic | Neuroforce / Anemic (H) | 73 | 33 | 38 | 140 | 101 | 95 | 480 | 1 | — |
| Petmod | Raiko Horikawa | Electric | Lightning Rod / Inner Focus / Pristine Beat (H) | 105 | 130 | 75 | 130 | 68 | 40 | 548 | 1 | — |
| Petmod | Ran Yakumo | Psychic | Download / Fluffy (H) | 70 | 115 | 75 | 115 | 75 | 115 | 565 | 1 | — |
| Petmod | Reimu Hakurei | Flying / Fighting | Cloud Nine / Justified / Purifying Salt (H) | 90 | 100 | 70 | 115 | 125 | 60 | 560 | 1 | — |
| Petmod | Reisen Inaba | Psychic / Electric | Unnerve / Psychic Surge (H) | 76 | 94 | 70 | 100 | 80 | 120 | 540 | 1 | — |
| Petmod | Remilia Scarlet | Dark / Flying | Vampirism | 50 | 125 | 98 | 111 | 98 | 113 | 595 | 1 | — |
| Petmod | Rin Kaenbyou | Fire / Ghost | Infiltrator / Unburden (H) | 61 | 72 | 55 | 114 | 65 | 128 | 495 | 1 | — |
| Petmod | Ringo | Grass | Cheek Pouch / Dango Influence (H) | 87 | 120 | 72 | 66 | 93 | 77 | 515 | 1 | — |
| Petmod | Rumia | Dark | Levitate / Dark Aura / Dark Border (H) | 75 | 108 | 116 | 60 | 95 | 78 | 532 | 1 | — |
| Petmod | Sagume Kishin | Poison / Flying | Contrary / Inner Focus / Mind's Eye (H) | 90 | 90 | 69 | 90 | 125 | 81 | 545 | 1 | — |
| Petmod | Saki Kurokuma | Fighting / Flying | Limber / No Guard / Beast Boost (H) | 70 | 140 | 87 | 85 | 49 | 97 | 528 | 1 | — |
| Petmod | Sakuya Izayoi | Steel | Own Tempo / Insomnia / Maid's Trick (H) | 100 | 95 | 110 | 85 | 95 | 80 | 565 | 1 | — |
| Petmod | Sanae Kochiya | Flying / Water | Drizzle / Serene Grace (H) | 80 | 70 | 80 | 95 | 90 | 75 | 490 | 1 | — |
| Petmod | Sannyo Komakusa | Fire / Dragon | White Smoke / Black Smoke (H) | 84 | 60 | 70 | 105 | 122 | 75 | 516 | 1 | — |
| Petmod | Satono Nishida | Fighting | Dancer / Wandering Spirit (H) | 70 | 110 | 65 | 95 | 65 | 110 | 515 | 1 | — |
| Petmod | Satori Komeiji | Psychic | Trace / Insomnia / Recollection (H) | 60 | 100 | 100 | 100 | 100 | 100 | 560 | 1 | — |
| Petmod | Seiga Kaku | Dark | Infiltrator / Limber (H) | 66 | 74 | 70 | 130 | 80 | 120 | 540 | 1 | — |
| Petmod | Seija Kijin | Dark | Contrary | 75 | 110 | 60 | 75 | 95 | 110 | 525 | 1 | — |
| Petmod | Seiran | Steel / Psychic | Guts / Synchronize / Sniper (H) | 70 | 100 | 45 | 110 | 55 | 120 | 500 | 1 | — |
| Petmod | Sekibanki | Ghost | Intimidate / Unnerve (H) | 70 | 57 | 87 | 133 | 50 | 88 | 485 | 1 | — |
| Petmod | Shinmyoumaru Sukuna | Steel / Fairy | Grow Bigger | 20 | 105 | 130 | 35 | 170 | 90 | 550 | 1 | — |
| Petmod | Shion Yorigami | Poison / Ghost | Cursed Body / Poison Touch (H) | 100 | 60 | 77 | 130 | 88 | 75 | 530 | 1 | — |
| Petmod | Shizuha Aki | Grass | Wind Rider / Leaf Guard (H) | 63 | 125 | 50 | 135 | 40 | 117 | 530 | 1 | — |
| Petmod | Shou Toramaru | Fairy / Electric | Pressure / Illuminate (H) | 100 | 110 | 61 | 110 | 79 | 95 | 555 | 1 | — |
| Petmod | Soga no Tojiko | Electric / Ghost | Static / Levitate (H) | 81 | 70 | 73 | 116 | 50 | 125 | 515 | 1 | — |
| Petmod | Son Biten | Fighting | Inner Focus / Magic Guard (H) | 83 | 85 | 60 | 127 | 60 | 105 | 520 | 1 | — |
| Petmod | Star Sapphire | Psychic / Fairy | Telepathy / Pixilate (H) | 65 | 55 | 120 | 95 | 90 | 75 | 500 | 1 | — |
| Petmod | Suika Ibuki | Ground / Fighting | Misty Surge / Demon Parade (H) | 67 | 136 | 117 | 117 | 85 | 78 | 600 | 1 | — |
| Petmod | Sumireko Usami | Psychic | Levitate / Comatose (H) | 65 | 62 | 76 | 130 | 69 | 110 | 512 | 1 | — |
| Petmod | Sunny Milk | Fire / Fairy | Solar Power / Dazzling (H) | 65 | 125 | 80 | 85 | 40 | 105 | 500 | 1 | — |
| Petmod | Suwako Moriya | Water / Ground | Earth Eater / Hydration (H) | 85 | 115 | 70 | 115 | 120 | 65 | 570 | 1 | — |
| Petmod | Takane Yamashiro | Grass / Water | Pickpocket / Overcoat / Grass Pelt (H) | 90 | 58 | 102 | 100 | 90 | 70 | 510 | 1 | — |
| Petmod | Tenshi Hinanawi | Ground / Rock | Sword of Hisou | 105 | 115 | 140 | 67 | 60 | 65 | 552 | 1 | — |
| Petmod | Tewi Inaba | Normal / Fairy | Huge Power / Super Luck / Prankster (H) | 70 | 40 | 60 | 80 | 95 | 105 | 450 | 1 | — |
| Petmod | Toyosatomimi no Miko | Fighting / Fairy | Telepathy / Soundproof (H) | 80 | 110 | 55 | 126 | 112 | 102 | 585 | 1 | — |
| Petmod | Tsukasa Kudamaki | Ghost / Normal | Technician / Infiltrator / Prankster (H) | 81 | 75 | 42 | 104 | 70 | 118 | 490 | 1 | — |
| Petmod | Ubame Chirizuka | Ground | Sand Force / Mold Breaker (H) | 72 | 110 | 103 | 95 | 70 | 110 | 560 | 1 | — |
| Petmod | Urumi Ushizaki | Water / Rock | Torrent / Pressure / Heavy Stone (H) | 98 | 104 | 82 | 71 | 60 | 60 | 475 | 1 | — |
| Petmod | Utsuho Reiuji | Fire / Flying | Klutz | 100 | 140 | 90 | 155 | 95 | 100 | 680 | 1 | — |
| Petmod | VIVIT | Steel / Electric | Cactus Drive | 60 | 110 | 90 | 110 | 90 | 120 | 580 | 1 | — |
| Petmod | Wakasagihime | Water | Swift Swim / Hydration / Marvel Scale (H) | 85 | 105 | 75 | 95 | 80 | 55 | 495 | 1 | — |
| Petmod | Watatsuki no Toyohime | Water | Water Veil | 100 | 100 | 100 | 100 | 100 | 100 | 600 | 1 | — |
| Petmod | Watatsuki no Yorihime | Fighting | Inner Focus | 100 | 130 | 89 | 96 | 79 | 106 | 600 | 1 | — |
| Petmod | Wriggle Nightbug | Bug | Illuminate / Swarm / Opportunist (H) | 70 | 115 | 70 | 107 | 70 | 105 | 537 | 1 | — |
| Petmod | Yachie Kicchou | Dragon / Dark | Shell Armor / Pressure / Beast Boost (H) | 95 | 90 | 133 | 85 | 65 | 40 | 508 | 1 | — |
| Petmod | Yamame Kurodani | Poison / Bug | Stakeout / Poison Touch / Dexterity (H) | 91 | 130 | 70 | 74 | 60 | 96 | 521 | 1 | — |
| Petmod | Yatsuhashi Tsukumo | Normal / Electric | Vital Spirit / Motor Drive / Plus (H) | 65 | 62 | 99 | 115 | 70 | 99 | 510 | 1 | — |
| Petmod | Yoshika Miyako | Poison / Ghost | Heal by Desire / Gluttony / Steadfast (H) | 140 | 100 | 80 | 60 | 45 | 75 | 500 | 1 | — |
| Petmod | Youmu Konpaku | Fighting / Ghost | Bulletproof / Hyper Cutter / Rattled (H) | 59 | 110 | 84 | 90 | 62 | 130 | 535 | 1 | — |
| Petmod | Yuiman Asama | Ghost | Sniper / Delusion / Corrupt Data (H) | 85 | 130 | 100 | 65 | 65 | 100 | 545 | 1 | — |
| Petmod | Yukari Yakumo | Psychic / Dark | Frisk / Pressure / Intimidate (H) | 100 | 80 | 100 | 140 | 100 | 80 | 600 | 1 | — |
| Petmod | Yuugi Hoshiguma | Fighting / Rock | Sand Stream / Mold Breaker / Sheer Force (H) | 90 | 132 | 81 | 93 | 70 | 74 | 540 | 1 | — |
| Petmod | Yuuka Kazami | Grass | Overgrow / Solar Power / Flower Veil (H) | 105 | 145 | 115 | 120 | 95 | 20 | 600 | 1 | — |
| Petmod | Yuuma Toutetsu | Water / Dark | Gluttony / Stamina / Beast Boost (H) | 130 | 100 | 80 | 96 | 58 | 64 | 528 | 1 | — |
| Petmod | Yuyuko Saigyouji | Ghost / Fairy | Gluttony / Netherworld's Spring / Flower Veil (H) | 115 | 91 | 73 | 96 | 95 | 60 | 530 | 1 | — |
| Petmod | Zanmu Nippaku | Dark | Void | 90 | 120 | 80 | 120 | 90 | 100 | 600 | 1 | — |

## 5. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 170 | Aya Shameimaru | 376 | 439 | 482 | 723 | 964 |
| 140 | Hatate Himekaidou | 316 | 379 | 416 | 624 | 832 |
| 130 | Nazrin, Youmu Konpaku | 296 | 359 | 394 | 591 | 788 |
| 128 | Rin Kaenbyou | 292 | 355 | 390 | 585 | 780 |
| 125 | Marisa Kirisame, Soga no Tojiko | 286 | 349 | 383 | 574 | 766 |
| 120 | Chen, Chimi Houjuu, Hecatia-Moon, Mai Teireida, Reisen Inaba, Seiga Kaku, Seiran, VIVIT | 276 | 339 | 372 | 558 | 744 |
| 118 | Tsukasa Kudamaki | 272 | 335 | 368 | 552 | 736 |
| 117 | Byakuren Hijiri, Shizuha Aki | 270 | 333 | 366 | 549 | 732 |
| 115 | Mike Gotoukuji, Ran Yakumo | 266 | 329 | 361 | 541 | 722 |
| 113 | Kogasa Tatara, Remilia Scarlet | 262 | 325 | 357 | 535 | 714 |
| 110 | Clownpiece, Hecatia-Earth, Keine-Hakutaku, Luna Child, Megumu Iizunamaru, Satono Nishida, Seija Kijin, Sumireko Usami, Ubame Chirizuka | 256 | 319 | 350 | 525 | 700 |
| 109 | Cirno, Cirno-Tanned | 254 | 317 | 348 | 522 | 696 |
| 108 | Koishi Komeiji, Minamitsu Murasa, Mystia Lorelei | 252 | 315 | 346 | 519 | 692 |
| 106 | Kyouko Kasodani, Watatsuki no Yorihime | 248 | 311 | 342 | 513 | 684 |
| 105 | Lily White, Son Biten, Sunny Milk, Tewi Inaba, Wriggle Nightbug | 246 | 309 | 339 | 508 | 678 |
| 103 | Eternity Larva | 242 | 305 | 335 | 502 | 670 |
| 102 | Misumaru Tamatsukuri, Toyosatomimi no Miko | 240 | 303 | 333 | 499 | 666 |
| 100 | Daiyousei, Hecatia-Otherworld, Hong Meiling, Junko, Kagerou Imaizumi, Keiki Haniyasushin, Lunasa Prismriver, Lyrica Prismriver, Merlin Prismriver, Momiji Inubashiri, Narumi Yatadera, Satori Komeiji, Utsuho Reiuji, Watatsuki no Toyohime, Yuiman Asama, Zanmu Nippaku | 236 | 299 | 328 | 492 | 656 |
| 99 | Benben Tsukumo, Flandre Scarlet, Yatsuhashi Tsukumo | 234 | 297 | 326 | 489 | 652 |
| 97 | Saki Kurokuma | 230 | 293 | 322 | 483 | 644 |
| 96 | Yamame Kurodani | 228 | 291 | 320 | 480 | 640 |
| 95 | Iku Nagae, Kasen Ibaraki, Koakuma, Kutaka Niwatari, Patchouli Knowledge, Shou Toramaru | 226 | 289 | 317 | 475 | 634 |
| 94 | Fujiwara no Mokou, Kaguya Houraisan | 224 | 287 | 315 | 472 | 630 |
| 92 | Joon Yorigami | 220 | 283 | 311 | 466 | 622 |
| 90 | Eiki Shiki, Hata no Kokoro, Shinmyoumaru Sukuna | 216 | 279 | 306 | 459 | 612 |
| 88 | Sekibanki | 212 | 275 | 302 | 453 | 604 |
| 85 | Chimata Tenkyuu, Ichirin Kumoi, Okina Matara, Okina Matara-Autumn, Okina Matara-Spring, Okina Matara-Summer, Okina Matara-Winter | 206 | 269 | 295 | 442 | 590 |
| 84 | Chiyari Tenkajin | 204 | 267 | 293 | 439 | 586 |
| 82 | Nina Watari | 200 | 263 | 289 | 433 | 578 |
| 81 | Sagume Kishin | 198 | 261 | 287 | 430 | 574 |
| 80 | Keine, Sakuya Izayoi, Yukari Yakumo | 196 | 259 | 284 | 426 | 568 |
| 78 | Rumia, Suika Ibuki | 192 | 255 | 280 | 420 | 560 |
| 77 | Ringo | 190 | 253 | 278 | 417 | 556 |
| 76 | Hisami Yomotsu | 188 | 251 | 276 | 414 | 552 |
| 75 | Hina Kagiyama, Nemuno Sakata, Sanae Kochiya, Sannyo Komakusa, Shion Yorigami, Star Sapphire, Yoshika Miyako | 186 | 249 | 273 | 409 | 546 |
| 74 | Yuugi Hoshiguma | 184 | 247 | 271 | 406 | 542 |
| 73 | Nareko Michigami | 182 | 245 | 269 | 403 | 538 |
| 70 | Alice Margatroid, Kanako Yasaka, Mayumi Joutouguu, Mononobe no Futo, Nitori Kawashiro, Nue Houjuu, Takane Yamashiro | 176 | 239 | 262 | 393 | 524 |
| 65 | Aunn Komano, Momoyo Himemushi, Suwako Moriya, Tenshi Hinanawi | 166 | 229 | 251 | 376 | 502 |
| 64 | Yuuma Toutetsu | 164 | 227 | 249 | 373 | 498 |
| 60 | Reimu Hakurei, Urumi Ushizaki, Yuyuko Saigyouji | 156 | 219 | 240 | 360 | 480 |
| 58 | Enoko Mitsugashira, Medicine Melancholy | 152 | 215 | 236 | 354 | 472 |
| 56 | Parsee Mizuhashi | 148 | 211 | 232 | 348 | 464 |
| 55 | Eirin Yagokoro, Ichirin and Unzan, Wakasagihime | 146 | 209 | 229 | 343 | 458 |
| 54 | Letty Whiterock | 144 | 207 | 227 | 340 | 454 |
| 50 | Eika Ebisu, Mamizou Futatsuiwa | 136 | 199 | 218 | 327 | 436 |
| 46 | Ariya Iwanaga | 128 | 191 | 210 | 315 | 420 |
| 45 | Kisume | 126 | 189 | 207 | 310 | 414 |
| 44 | Minoriko Aki | 124 | 187 | 205 | 307 | 410 |
| 40 | Doremy Sweet, Raiko Horikawa, Yachie Kicchou | 116 | 179 | 196 | 294 | 392 |
| 30 | Komachi Onozuka | 96 | 159 | 174 | 261 | 348 |
| 20 | Yuuka Kazami | 76 | 139 | 152 | 228 | 304 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (138 Entries)

### Alice Margatroid

- **Tier:** Petmod
- **Types:** Steel / Psychic
- **Abilities:** Analytic / Ice Body / Competitive (H)
- **Base Stats:** HP 70 / Atk 92 / Def 80 / SpA 118 / SpD 130 / Spe 70 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 53
- **Physical (13):** Barrage, Brick Break, Facade, Fire Punch, Heart Stamp, Ice Punch, Ice Shard, Magnet Bomb, Metal Claw, Psycho Cut, Retaliate, Self-Destruct, Smart Strike
- **Special (23):** Aura Sphere, Aurora Beam, Blizzard, Confusion, Dazzling Gleam, Energy Ball, Expanding Force, Flash Cannon, Future Sight, Hyper Beam, Ice Beam, Incinerate, Mirror Shot, Misty Explosion, Prismatic Laser, Psybeam, Psychic, Psychic Noise, Psyshock, Solar Beam, Steel Beam, Swift, Terrain Pulse
- **Status (17):** Aurora Veil, Calm Mind, Confide, Crafty Shield, Helping Hand, Light Screen, Protect, Psych Up, Recover, Reflect, Rest, Sleep Talk, Snowscape, Spikes, Substitute, Trick Room, Wide Guard

### Ariya Iwanaga

- **Tier:** Petmod
- **Types:** Rock
- **Abilities:** Immovable / Wonder Skin / Sturdy (H)
- **Base Stats:** HP 130 / Atk 117 / Def 86 / SpA 130 / SpD 86 / Spe 46 (**BST 595**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (16):** Acrobatics, Body Slam, Bone Rush, Double-Edge, Dual Wingbeat, Facade, Giga Impact, Icicle Spear, Rock Blast, Rock Slide, Rock Tomb, Rock Wrecker, Shadow Bone, Shadow Claw, Steel Wing, Stone Edge
- **Special (12):** Air Cutter, Ancient Power, Aurora Beam, Blizzard, Dazzling Gleam, Freeze-Dry, Heat Wave, Hyper Beam, Ice Beam, Moonblast, Power Gem, Tri Attack
- **Status (17):** Aurora Veil, Confide, Iron Defense, Power Trick, Protect, Recover, Rest, Rock Polish, Sandstorm, Sleep Talk, Snowscape, Stealth Rock, Substitute, Trick Room, Wide Guard, Will-O-Wisp, Work Up

### Aunn Komano

- **Tier:** Petmod
- **Types:** Rock / Fairy
- **Abilities:** Rock Head / Solid Rock / Guard Dog (H)
- **Base Stats:** HP 80 / Atk 115 / Def 72 / SpA 60 / SpD 110 / Spe 65 (**BST 502**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (23):** Bite, Counter, Covet, Crunch, Double-Edge, Facade, Fury Swipes, Head Smash, Horn Leech, Megahorn, Play Rough, Pounce, Psychic Fangs, Return, Rock Slide, Rock Tomb, Spirit Break, Stomping Tantrum, Stone Edge, Submission, Take Down, Thunder Fang, Wild Charge
- **Special (10):** Dazzling Gleam, Discharge, Fairy Wind, Giga Drain, Meteor Beam, Petal Dance, Power Gem, Solar Beam, Springtide Storm, Swift
- **Status (15):** Charm, Helping Hand, Misty Terrain, Protect, Recover, Rest, Rock Polish, Safeguard, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Tearful Look, Thunder Wave, Tidy Up

### Aya Shameimaru

- **Tier:** Petmod
- **Types:** Flying
- **Abilities:** Infiltrator / Early Bird / Forewarn (H)
- **Base Stats:** HP 66 / Atk 100 / Def 72 / SpA 100 / SpD 72 / Spe 170 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (25):** Acrobatics, Aerial Ace, Brave Bird, Brick Break, Double-Edge, Dual Wingbeat, Extreme Speed, Feint, Feint Attack, Fly, Focus Punch, Foul Play, Giga Impact, Hold Back, Knock Off, Peck, Quick Attack, Razor Leaf, Sky Attack, Sky Uppercut, Slash, Steel Wing, U-turn, Wing Attack, X-Scissor
- **Special (16):** Air Cutter, Air Slash, Bleakwind Storm, Chilling Water, Focus Blast, Gust, Hurricane, Hyper Beam, Hyper Voice, Leaf Storm, Leaf Tornado, Magical Leaf, Thunder, Uproar, Vacuum Wave, Water Pulse
- **Status (19):** Agility, Confide, Defog, Encore, Entrainment, Helping Hand, Mimic, Protect, Quick Guard, Rain Dance, Rest, Roost, Sleep Talk, Substitute, Supersonic, Switcheroo, Tailwind, Taunt, Work Up

### Benben Tsukumo

- **Tier:** Petmod
- **Types:** Normal / Electric
- **Abilities:** Vital Spirit / Volt Absorb / Minus (H)
- **Base Stats:** HP 75 / Atk 62 / Def 99 / SpA 105 / SpD 70 / Spe 99 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 43
- **Physical (10):** Facade, Frustration, Giga Impact, Ice Punch, Petal Blizzard, Quick Attack, Retaliate, Return, Spark, Wild Charge
- **Special (19):** Dazzling Gleam, Discharge, Echoed Voice, Electroweb, Energy Ball, Giga Drain, Hidden Power, Hyper Beam, Hyper Voice, Icy Wind, Psychic Noise, Round, Shock Wave, Swift, Thunder, Thunder Cage, Thunder Shock, Thunderbolt, Volt Switch
- **Status (14):** Calm Mind, Charge, Helping Hand, Magnetic Flux, Protect, Rain Dance, Rest, Screech, Sleep Talk, Snowscape, Substitute, Thunder Wave, Whirlwind, Wish

### Byakuren Hijiri

- **Tier:** Petmod
- **Types:** Fighting / Psychic
- **Abilities:** Inner Focus / Devil's Recitation (H)
- **Base Stats:** HP 83 / Atk 110 / Def 50 / SpA 105 / SpD 80 / Spe 117 (**BST 545**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 59
- **Physical (26):** Acrobatics, Brick Break, Close Combat, Cross Chop, Double-Edge, Drain Punch, Facade, Fly, Focus Punch, Giga Impact, High Jump Kick, Jump Kick, Karate Chop, Mach Punch, Mega Kick, Meteor Assault, Night Slash, Psycho Cut, Quick Attack, Return, Rolling Kick, Submission, Superpower, Thunder Punch, Upper Hand, Zen Headbutt
- **Special (17):** Aeroblast, Air Slash, Aura Sphere, Dark Pulse, Expanding Force, Focus Blast, Forbidden Barrage, Future Sight, Hyper Beam, Hyper Voice, Psybeam, Psychic, Psycho Boost, Psyshock, Shadow Ball, Shock Wave, Swift
- **Status (16):** Agility, Bulk Up, Calm Mind, Confide, Defog, Magnet Rise, Meditate, Protect, Psychic Terrain, Quick Guard, Rest, Sleep Talk, Substitute, Teleport, Thunder Wave, Victory Dance

### Chen

- **Tier:** Petmod
- **Types:** Normal
- **Abilities:** Quick Feet / Technician / Sheer Force (H)
- **Base Stats:** HP 70 / Atk 100 / Def 62 / SpA 88 / SpD 70 / Spe 120 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 66
- **Physical (28):** Acrobatics, Aerial Ace, Barrage, Bite, Covet, Double Hit, Double Kick, Double-Edge, Egg Bomb, Facade, Fake Out, Flame Charge, Fury Swipes, Metal Claw, Nuzzle, Play Rough, Power-Up Punch, Rapid Spin, Return, Rock Blast, Rock Climb, Rock Tomb, Rolling Kick, Secret Power, Sucker Punch, Tail Slap, Throat Chop, U-turn
- **Special (14):** Confusion, Extrasensory, Fire Blast, Flamethrower, Incinerate, Psychic, Round, Shadow Ball, Shock Wave, Swift, Thunder, Thunderbolt, Tri Attack, Twin Beam
- **Status (24):** Acupressure, Agility, Baby-Doll Eyes, Charge, Charm, Copycat, Encore, Endure, Helping Hand, Me First, Protect, Quash, Quick Guard, Rest, Sleep Talk, Snatch, Stealth Rock, Substitute, Switcheroo, Tail Whip, Taunt, Thunder Wave, Torment, Whirlwind

### Chimata Tenkyuu

- **Tier:** Petmod
- **Types:** Steel / Flying
- **Abilities:** Property
- **Base Stats:** HP 95 / Atk 70 / Def 90 / SpA 110 / SpD 110 / Spe 85 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 45
- **Physical (12):** Double-Edge, Facade, Feint, Fly, Iron Head, Magnet Bomb, Pay Day, Quick Attack, Sky Attack, Spark, Supercell Slam, Zen Headbutt
- **Special (16):** Air Cutter, Dazzling Gleam, Fairy Wind, Flash Cannon, Gust, Hyper Voice, Make It Rain, Mirror Coat, Mirror Shot, Moonblast, Prismatic Laser, Shock Wave, Thunderbolt, Trump Card, Volt Switch, Weather Ball
- **Status (17):** Crafty Shield, Defog, Guard Swap, Helping Hand, Life Dew, Metal Sound, Moonlight, Protect, Rest, Skill Swap, Sleep Talk, Substitute, Sunny Day, Tailwind, Thunder Wave, Trick, Whirlwind

### Chimi Houjuu

- **Tier:** Petmod
- **Types:** Grass / Dark
- **Abilities:** Magic Guard
- **Base Stats:** HP 68 / Atk 92 / Def 64 / SpA 100 / SpD 100 / Spe 120 (**BST 544**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (19):** Acrobatics, Bite, Bulldoze, Double-Edge, Facade, Fake Out, Fly, Fury Swipes, Grassy Glide, Leaf Blade, Liquidation, Night Slash, Payback, Rapid Spin, Razor Leaf, Rock Blast, Shadow Claw, Stone Edge, Wood Hammer
- **Special (21):** Chilling Water, Dark Pulse, Earth Power, Echoed Voice, Energy Ball, Fire Spin, Frenzy Plant, Giga Drain, Heat Wave, Hex, Hyper Beam, Leaf Storm, Leaf Tornado, Magical Leaf, Muddy Water, Sludge Bomb, Sludge Wave, Snarl, Terrain Pulse, Thunder, Uproar
- **Status (14):** Agility, Aqua Ring, Cotton Spore, Forest's Curse, Grassy Terrain, Protect, Rain Dance, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Switcheroo, Worry Seed

### Chiyari Tenkajin

- **Tier:** Petmod
- **Types:** Fire / Ghost
- **Abilities:** Flame Body / Cursed Body / Toxic Boost (H)
- **Base Stats:** HP 81 / Atk 112 / Def 83 / SpA 70 / SpD 70 / Spe 84 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 52
- **Physical (23):** Acrobatics, Bite, Cross Poison, Crunch, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Fire Fang, Fire Punch, Flame Charge, Flare Blitz, Gunk Shot, Horn Attack, Leech Life, Lick, Megahorn, Phantom Force, Poltergeist, Quick Attack, Shadow Claw, Shadow Sneak, Take Down
- **Special (16):** Acid Spray, Burn Up, Dark Pulse, Draining Kiss, Ember, Fire Blast, Flame Burst, Flamethrower, Hex, Incinerate, Muddy Water, Night Shade, Shadow Ball, Sludge Bomb, Sludge Wave, Swift
- **Status (13):** Confide, Confuse Ray, Destiny Bond, Dragon Dance, Focus Energy, Hone Claws, Protect, Rest, Sandstorm, Sleep Talk, Substitute, Toxic, Will-O-Wisp

### Cirno

- **Tier:** Petmod
- **Types:** Ice / Fairy
- **Abilities:** Hustle / Ice Body / Slush Rush (H)
- **Base Stats:** HP 60 / Atk 99 / Def 59 / SpA 119 / SpD 64 / Spe 109 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 51
- **Physical (20):** Aerial Ace, Double-Edge, Facade, Ice Ball, Ice Hammer, Ice Punch, Ice Shard, Icicle Crash, Jump Kick, Liquidation, Mega Punch, Play Rough, Power-Up Punch, Quick Attack, Seed Bomb, Solar Blade, Trailblaze, Triple Axel, Upper Hand, Wing Attack
- **Special (15):** Aurora Beam, Blizzard, Bubble Beam, Chilling Water, Dazzling Gleam, Fairy Wind, Freeze-Dry, Grass Pledge, Ice Beam, Icy Wind, Moonblast, Powder Snow, Solar Beam, Surf, Weather Ball
- **Status (16):** Aurora Veil, Defog, Endure, Focus Energy, Follow Me, Growth, Haze, Helping Hand, Mist, Protect, Rest, Sleep Talk, Snowscape, Substitute, Sunny Day, Swagger

### Cirno-Tanned

- **Tier:** Petmod
- **Types:** Ice / Grass
- **Abilities:** Drought
- **Base Stats:** HP 60 / Atk 139 / Def 59 / SpA 139 / SpD 64 / Spe 109 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Required Item:** Summer Backdoor
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 51
- **Physical (20):** Aerial Ace, Double-Edge, Facade, Ice Ball, Ice Hammer, Ice Punch, Ice Shard, Icicle Crash, Jump Kick, Liquidation, Mega Punch, Play Rough, Power-Up Punch, Quick Attack, Seed Bomb, Solar Blade, Trailblaze, Triple Axel, Upper Hand, Wing Attack
- **Special (15):** Aurora Beam, Blizzard, Bubble Beam, Chilling Water, Dazzling Gleam, Fairy Wind, Freeze-Dry, Grass Pledge, Ice Beam, Icy Wind, Moonblast, Powder Snow, Solar Beam, Surf, Weather Ball
- **Status (16):** Aurora Veil, Defog, Endure, Focus Energy, Follow Me, Growth, Haze, Helping Hand, Mist, Protect, Rest, Sleep Talk, Snowscape, Substitute, Sunny Day, Swagger

### Clownpiece

- **Tier:** Petmod
- **Types:** Fairy / Fire
- **Abilities:** Flame Body / Lunatic Torch (H)
- **Base Stats:** HP 150 / Atk 40 / Def 55 / SpA 85 / SpD 50 / Spe 110 (**BST 490**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 43
- **Physical (12):** Bullet Punch, Covet, Double-Edge, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, Heart Stamp, Play Rough, Quick Attack, Spirit Break
- **Special (18):** Dazzling Gleam, Ember, Expanding Force, Fairy Wind, Fire Blast, Fire Spin, Flame Burst, Flamethrower, Hyper Beam, Incinerate, Inferno, Moonblast, Mystical Fire, Overheat, Shadow Ball, Swift, Torch Song, Uproar
- **Status (13):** Baby-Doll Eyes, Confuse Ray, Encore, Flash, Misty Terrain, Moonlight, Protect, Quick Guard, Rest, Sleep Talk, Substitute, Sunny Day, Torment

### Daiyousei

- **Tier:** Petmod
- **Types:** Fairy
- **Abilities:** Misty Step
- **Base Stats:** HP 95 / Atk 57 / Def 45 / SpA 120 / SpD 78 / Spe 100 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (10):** Covet, Facade, Ice Shard, Icicle Crash, Last Resort, Petal Blizzard, Play Rough, Quick Attack, Return, Waterfall
- **Special (15):** Chilling Water, Dazzling Gleam, Draining Kiss, Echoed Voice, Energy Ball, Fairy Wind, Frost Breath, Giga Drain, Ice Beam, Icy Wind, Moonblast, Stored Power, Surf, Swift, Tri Attack
- **Status (22):** Calm Mind, Charm, Confuse Ray, Fairy Lock, Haze, Helping Hand, Light Screen, Mist, Misty Terrain, Nasty Plot, Nature Power, Protect, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Snowscape, Substitute, Tearful Look, Teleport, Water Sport

### Doremy Sweet

- **Tier:** Petmod
- **Types:** Psychic
- **Abilities:** Psychic Surge / Bad Dreams (H)
- **Base Stats:** HP 81 / Atk 75 / Def 122 / SpA 94 / SpD 73 / Spe 40 (**BST 485**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 38
- **Physical (7):** Body Press, Body Slam, Double-Edge, Facade, Heart Stamp, Ice Spinner, Zen Headbutt
- **Special (14):** Bubble Beam, Chilling Water, Confusion, Dark Pulse, Dream Eater, Future Sight, Hydro Pump, Hyper Beam, Psybeam, Psychic, Psyshock, Snarl, Snore, Tri Attack
- **Status (17):** Amnesia, Barrier, Calm Mind, Confide, Magic Coat, Mean Look, Miracle Eye, Protect, Psychic Terrain, Recover, Rest, Skill Swap, Sleep Talk, Substitute, Teleport, Trick Room, Yawn

### Eika Ebisu

- **Tier:** Petmod
- **Types:** Ghost / Rock
- **Abilities:** Water Absorb / Friend Guard (H)
- **Base Stats:** HP 55 / Atk 80 / Def 140 / SpA 95 / SpD 100 / Spe 50 (**BST 520**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 44
- **Physical (11):** Aqua Cutter, Bind, Covet, Facade, Ice Spinner, Poltergeist, Return, Rock Slide, Rock Tomb, Shadow Punch, Stone Edge
- **Special (15):** Ancient Power, Bubble, Bubble Beam, Chilling Water, Echoed Voice, Hydro Pump, Icy Wind, Night Shade, Power Gem, Scorching Sands, Shadow Ball, Stone Stacking, Surf, Swift, Venoshock
- **Status (18):** Acid Armor, Aqua Ring, Curse, Destiny Bond, Helping Hand, Life Dew, Protect, Rain Dance, Recover, Rest, Sandstorm, Sleep Talk, Soak, Spikes, Stealth Rock, Substitute, Tearful Look, Toxic

### Eiki Shiki

- **Tier:** Petmod
- **Types:** Normal
- **Abilities:** Black and White / No Guard (H)
- **Base Stats:** HP 75 / Atk 100 / Def 77 / SpA 118 / SpD 140 / Spe 90 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (13):** Aerial Ace, Aqua Cutter, Cut, Double-Edge, Giga Impact, Leaf Blade, Return, Sacred Sword, Shadow Punch, Slash, Submission, Thunder Punch, Wood Hammer
- **Special (14):** Dazzling Gleam, Fire Blast, Focus Blast, Hyper Voice, Incinerate, Judgment, Mirror Coat, Psychic, Shadow Ball, Stored Power, Swift, Terrain Pulse, Tri Attack, Water Pulse
- **Status (13):** Calm Mind, Confide, Curse, Disable, Iron Defense, Life Dew, Misty Terrain, Perish Song, Protect, Rest, Sleep Talk, Substitute, Swords Dance

### Eirin Yagokoro

- **Tier:** Petmod
- **Types:** Poison / Psychic
- **Abilities:** Natural Cure / Brain of the Moon / Curious Medicine (H)
- **Base Stats:** HP 85 / Atk 90 / Def 65 / SpA 95 / SpD 200 / Spe 55 (**BST 590**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 57
- **Physical (9):** Cross Poison, Heart Stamp, Knock Off, Magnitude, Night Slash, Poison Jab, Psycho Cut, Smart Strike, Thousand Arrows
- **Special (18):** Bubble Beam, Chilling Water, Clear Smog, Confusion, Dazzling Gleam, Extrasensory, Hyper Beam, Moonblast, Nerve Poison, Psychic, Psychic Noise, Psyshock, Shadow Ball, Silver Wind, Surf, Swift, Terrain Pulse, Venoshock
- **Status (30):** Acid Armor, Acupressure, Barrier, Corrosive Gas, Cosmic Power, Crafty Shield, Disable, Heal Bell, Heal Pulse, Helping Hand, Lunar Blessing, Metronome, Miracle Eye, Poison Gas, Power Split, Protect, Psych Up, Psychic Terrain, Purify, Rain Dance, Recover, Rest, Safeguard, Sleep Talk, Snowscape, Substitute, Sunny Day, Swords Dance, Toxic, Trick Room

### Enoko Mitsugashira

- **Tier:** Petmod
- **Types:** Steel / Dark
- **Abilities:** Iron Barbs / Scrappy / Strong Jaw (H)
- **Base Stats:** HP 75 / Atk 127 / Def 102 / SpA 73 / SpD 60 / Spe 58 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (23):** Bite, Brick Break, Crunch, Double-Edge, Facade, Giga Impact, Hyper Fang, Ice Fang, Iron Chomp, Metal Burst, Metal Claw, Payback, Poison Fang, Pursuit, Quick Attack, Seed Bomb, Snap Trap, Steel Roller, Stone Edge, Submission, Sucker Punch, Super Fang, Superpower
- **Special (8):** Dark Pulse, Energy Ball, Giga Drain, Mirror Shot, Razor Wind, Snarl, Steel Beam, Swift
- **Status (15):** Curse, Detect, Hone Claws, Iron Defense, Protect, Rest, Sandstorm, Sleep Talk, Snatch, Spikes, Stealth Rock, Substitute, Sunny Day, Swords Dance, Taunt

### Eternity Larva

- **Tier:** Petmod
- **Types:** Bug / Flying
- **Abilities:** Flash Fire / Regenerator / Chlorophyll (H)
- **Base Stats:** HP 60 / Atk 56 / Def 66 / SpA 138 / SpD 37 / Spe 103 (**BST 460**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (13):** Acrobatics, Aerial Ace, Dual Wingbeat, Facade, Flame Charge, Fly, Petal Blizzard, Quick Attack, Return, Scale Shot, Trailblaze, U-turn, X-Scissor
- **Special (17):** Air Cutter, Air Slash, Bug Buzz, Clanging Scales, Energy Ball, Eternabeam, Gust, Heat Wave, Hurricane, Incinerate, Pollen Puff, Shadow Ball, Silver Wind, Solar Beam, Struggle Bug, Swift, Weather Ball
- **Status (17):** Agility, Camouflage, Flash, Morning Sun, Poison Powder, Powder, Protect, Quiver Dance, Rage Powder, Rest, Simple Beam, Sleep Talk, String Shot, Stun Spore, Substitute, Sunny Day, Tailwind

### Flandre Scarlet

- **Tier:** Petmod
- **Types:** Dark / Fire
- **Abilities:** Mold Breaker / Pressure / Moxie (H)
- **Base Stats:** HP 50 / Atk 130 / Def 83 / SpA 135 / SpD 98 / Spe 99 (**BST 595**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 63
- **Physical (27):** Bite, Circle Throw, Crunch, Crush Grip, Double-Edge, Explosion, Facade, Fire Fang, Fire Lash, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, Leech Life, Mega Punch, Night Slash, Payback, Play Rough, Quick Attack, Raging Fury, Revenge, Rock Slide, Rock Tomb, Slash, Temper Flare, Throat Chop
- **Special (25):** Ancient Power, Burning Jealousy, Dark Pulse, Ember, Fire Blast, Fire Spin, Flame Burst, Flamethrower, Forbidden Barrage, Hex, Hyper Beam, Hyper Voice, Inferno, Lava Plume, Mega Drain, Misty Explosion, Overheat, Power Gem, Scorching Sands, Searing Shot, Shadow Ball, Signal Beam, Snarl, Stored Power, Swift
- **Status (11):** Barrier, Imprison, Misty Terrain, Protect, Rest, Sleep Talk, Snatch, Substitute, Torment, Trick, Will-O-Wisp

### Fujiwara no Mokou

- **Tier:** Petmod
- **Types:** Fire / Fighting
- **Abilities:** Regenerator
- **Base Stats:** HP 100 / Atk 112 / Def 55 / SpA 91 / SpD 63 / Spe 94 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 50
- **Physical (22):** Acrobatics, Aerial Ace, Blaze Kick, Brave Bird, Brick Break, Double-Edge, Explosion, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, High Jump Kick, Mach Punch, Mega Kick, Meteor Assault, Power-Up Punch, Quick Attack, Shadow Claw, Sky Uppercut, Storm Throw, Wild Charge
- **Special (16):** Ancient Power, Aura Sphere, Blast Burn, Burn Up, Echoed Voice, Ember, Fire Blast, Flame Burst, Flamethrower, Focus Blast, Hex, Hyper Beam, Inferno, Lava Plume, Overheat, Shadow Ball
- **Status (12):** Agility, Bulk Up, Defog, Pain Split, Protect, Recover, Rest, Sleep Talk, Smokescreen, Substitute, Sunny Day, Taunt

### Hata no Kokoro

- **Tier:** Petmod
- **Types:** Psychic / Ghost
- **Abilities:** Libero
- **Base Stats:** HP 80 / Atk 112 / Def 80 / SpA 112 / SpD 80 / Spe 90 (**BST 554**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 86
- **Physical (30):** Acrobatics, Aerial Ace, Aqua Step, Brick Break, Close Combat, Comet Punch, Facade, Giga Impact, Heart Stamp, Lash Out, Mega Punch, Outrage, Petal Blizzard, Phantom Force, Poltergeist, Psycho Cut, Quick Attack, Retaliate, Return, Rock Tomb, Shadow Sneak, Slash, Spirit Break, Stone Edge, Sucker Punch, Temper Flare, Trailblaze, Triple Axel, Upper Hand, Zen Headbutt
- **Special (30):** Aura Sphere, Burning Jealousy, Chilling Water, Confusion, Dark Pulse, Dazzling Gleam, Dragon Pulse, Energy Ball, Fiery Dance, Giga Drain, Heat Wave, Hurricane, Icy Wind, Mystical Power, Night Shade, Origin Pulse, Petal Dance, Psychic, Psychic Noise, Psyshock, Revelation Dance, Shadow Ball, Shock Wave, Signal Beam, Solar Beam, Synchronoise, Terrain Pulse, Vacuum Wave, Weather Ball, Wildbolt Storm
- **Status (26):** Agility, Calm Mind, Charm, Crafty Shield, Destiny Bond, Detect, Dragon Dance, Eerie Impulse, Entrainment, Fake Tears, Heart Swap, Magic Coat, Metronome, Nasty Plot, Protect, Psychic Terrain, Rain Dance, Refresh, Rest, Role Play, Sandstorm, Sleep Talk, Snowscape, Substitute, Sunny Day, Swords Dance

### Hatate Himekaidou

- **Tier:** Petmod
- **Types:** Psychic / Flying
- **Abilities:** Trace / Anticipation / Technician (H)
- **Base Stats:** HP 70 / Atk 82 / Def 60 / SpA 108 / SpD 78 / Spe 140 (**BST 538**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 53
- **Physical (16):** Acrobatics, Aerial Ace, Brave Bird, Extreme Speed, Facade, Fake Out, Fly, Force Palm, Heart Stamp, Peck, Pounce, Psycho Cut, Quick Attack, Thunder Punch, U-turn, Vine Whip
- **Special (19):** Air Cutter, Air Slash, Chilling Water, Confusion, Dazzling Gleam, Echoed Voice, Expanding Force, Flash Cannon, Future Sight, Gust, Hurricane, Ominous Wind, Psychic, Psychic Noise, Shadow Ball, Shock Wave, Stored Power, Swift, Uproar
- **Status (18):** Agility, Barrier, Calm Mind, Confide, Confuse Ray, Defog, Detect, Encore, Haze, Protect, Rest, Roost, Screech, Skill Swap, Sleep Talk, Substitute, Tailwind, Taunt

### Hecatia-Otherworld

- **Tier:** Petmod
- **Types:** Dark / Ghost
- **Abilities:** Pressure
- **Base Stats:** HP 80 / Atk 60 / Def 120 / SpA 90 / SpD 120 / Spe 100 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 35
- **Physical (12):** Double-Edge, Dual Chop, Earthquake, Facade, Petal Blizzard, Razor Leaf, Shadow Force, Shadow Sneak, Spirit Break, Sucker Punch, Throat Chop, Waterfall
- **Special (17):** Brine, Core Enforcer, Dark Pulse, Draco Meteor, Dragon Rage, Draining Kiss, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Hydro Pump, Magical Leaf, Moonblast, Muddy Water, Night Shade, Shadow Ball, Tri Attack
- **Status (6):** Agility, Body Swap, Protect, Sleep Talk, Substitute, Toxic

### Hecatia-Earth

- **Tier:** Forme
- **Types:** Water / Grass
- **Abilities:** Natural Cure
- **Base Stats:** HP 80 / Atk 60 / Def 105 / SpA 110 / SpD 105 / Spe 110 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (12):** Double-Edge, Dual Chop, Earthquake, Facade, Petal Blizzard, Razor Leaf, Shadow Force, Shadow Sneak, Spirit Break, Sucker Punch, Throat Chop, Waterfall
- **Special (17):** Brine, Core Enforcer, Dark Pulse, Draco Meteor, Dragon Rage, Draining Kiss, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Hydro Pump, Magical Leaf, Moonblast, Muddy Water, Night Shade, Shadow Ball, Tri Attack
- **Status (6):** Agility, Body Swap, Protect, Sleep Talk, Substitute, Toxic

### Hecatia-Moon

- **Tier:** Forme
- **Types:** Fairy / Dragon
- **Abilities:** Dazzling
- **Base Stats:** HP 80 / Atk 60 / Def 90 / SpA 130 / SpD 90 / Spe 120 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 35
- **Physical (12):** Double-Edge, Dual Chop, Earthquake, Facade, Petal Blizzard, Razor Leaf, Shadow Force, Shadow Sneak, Spirit Break, Sucker Punch, Throat Chop, Waterfall
- **Special (17):** Brine, Core Enforcer, Dark Pulse, Draco Meteor, Dragon Rage, Draining Kiss, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Hydro Pump, Magical Leaf, Moonblast, Muddy Water, Night Shade, Shadow Ball, Tri Attack
- **Status (6):** Agility, Body Swap, Protect, Sleep Talk, Substitute, Toxic

### Hina Kagiyama

- **Tier:** Petmod
- **Types:** Poison / Dark
- **Abilities:** Curse Gathering / Flare Boost (H)
- **Base Stats:** HP 90 / Atk 65 / Def 80 / SpA 95 / SpD 110 / Spe 75 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (14):** Body Slam, Cross Poison, Flame Wheel, Fling, Frustration, Gunk Shot, Lash Out, Mortal Spin, Noxious Torque, Payback, Poison Jab, Quick Attack, Slash, U-turn
- **Special (13):** Acid Spray, Dark Pulse, Fire Blast, Fire Spin, Flamethrower, Hex, Round, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Tri Attack, Venoshock
- **Status (15):** Curse, Pain Split, Power Split, Power Swap, Protect, Quick Guard, Rest, Safeguard, Sleep Talk, Snowscape, Substitute, Toxic, Trick Room, Venom Drench, Will-O-Wisp

### Hisami Yomotsu

- **Tier:** Petmod
- **Types:** Grass / Ghost
- **Abilities:** Sticky Hold / Poison Point / Oblivious (H)
- **Base Stats:** HP 85 / Atk 60 / Def 110 / SpA 98 / SpD 71 / Spe 76 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (14):** Astonish, Bind, Cross Poison, Cut, Facade, Feint Attack, Grassy Glide, Power Whip, Pursuit, Seed Bomb, Shadow Claw, Shadow Punch, Vine Whip, Wrap
- **Special (14):** Absorb, Dark Pulse, Echoed Voice, Extrasensory, Giga Drain, Icy Wind, Mega Drain, Night Shade, Ominous Wind, Petal Dance, Psychic Noise, Shadow Ball, Sludge Bomb, Venoshock
- **Status (19):** Calm Mind, Charm, Confide, Cotton Spore, Curse, Destiny Bond, Flatter, Grassy Terrain, Helping Hand, Pain Split, Poison Powder, Protect, Rest, Sleep Talk, Strength Sap, Substitute, Toxic, Venom Drench, Worry Seed

### Hong Meiling

- **Tier:** Petmod
- **Types:** Fighting / Dragon
- **Abilities:** Steadfast / Sand Rush / Comatose (H)
- **Base Stats:** HP 80 / Atk 125 / Def 100 / SpA 84 / SpD 60 / Spe 100 (**BST 549**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 59
- **Physical (31):** Breaking Swipe, Brick Break, Bulldoze, Circle Throw, Close Combat, Comet Punch, Cross Chop, Dragon Claw, Dragon Rush, Drain Punch, Earthquake, Facade, Focus Punch, Hammer Arm, Knock Off, Low Sweep, Mach Punch, Mega Kick, Mega Punch, Metal Claw, Meteor Mash, Outrage, Petal Blizzard, Razor Leaf, Rock Slide, Rock Throw, Rock Tomb, Stone Edge, Throat Chop, U-turn, Upper Hand
- **Special (11):** Aura Sphere, Dazzling Gleam, Dragon Breath, Dragon Pulse, Flash Cannon, Focus Blast, Mirror Shot, Snore, Tri Attack, Twister, Vacuum Wave
- **Status (17):** Block, Calm Mind, Dragon Dance, Focus Energy, Helping Hand, Light Screen, Lucky Chant, Meditate, Protect, Quash, Reflect, Rest, Sandstorm, Stealth Rock, Substitute, Taunt, Yawn

### Ichirin Kumoi

- **Tier:** Petmod
- **Types:** Fighting
- **Abilities:** Summon Nyuudou
- **Base Stats:** HP 75 / Atk 80 / Def 55 / SpA 45 / SpD 65 / Spe 85 (**BST 405**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 50
- **Physical (21):** Acrobatics, Brick Break, Bullet Punch, Circle Throw, Close Combat, Cloud Fist, Counter, Cross Chop, Cut, Drain Punch, Facade, Fire Punch, Fly, Focus Punch, Force Palm, Giga Impact, Hammer Arm, Karate Chop, Mega Punch, Seismic Toss, Thunder Punch
- **Special (12):** Aeroblast, Air Slash, Aura Sphere, Chilling Water, Focus Blast, Gust, Hurricane, Hyper Beam, Hyper Voice, Thunderbolt, Weather Ball, Wring Out
- **Status (17):** Agility, Barrier, Bulk Up, Charge, Defog, Focus Energy, Helping Hand, Leer, Protect, Quick Guard, Rest, Sleep Talk, Substitute, Tailwind, Taunt, Trick Room, Whirlwind

### Ichirin and Unzan

- **Tier:** Forme
- **Types:** Fighting / Flying
- **Abilities:** Iron Fist
- **Base Stats:** HP 75 / Atk 140 / Def 105 / SpA 105 / SpD 85 / Spe 55 (**BST 565**)
- **Weight:** 1 kg
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Ichirin Kumoi** (see above).

### Iku Nagae

- **Tier:** Petmod
- **Types:** Dragon / Electric
- **Abilities:** Swift Swim / Levitate / Multiscale (H)
- **Base Stats:** HP 75 / Atk 100 / Def 70 / SpA 110 / SpD 90 / Spe 95 (**BST 540**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 43
- **Physical (13):** Aqua Jet, Dragon Ascent, Dragon Claw, Dragon Rush, Dual Chop, Flip Turn, Giga Impact, Mega Punch, Rapid Spin, Spark, Supercell Slam, Thunder Punch, Waterfall
- **Special (13):** Discharge, Draco Meteor, Dragon Pulse, Fiery Dance, Revelation Dance, Surf, Swift, Thunder, Thunder Shock, Thunderbolt, Twister, Weather Ball, Wildbolt Storm
- **Status (17):** Agility, Aqua Ring, Charge, Defog, Dragon Cheer, Dragon Dance, Electric Terrain, Laser Focus, Protect, Rain Dance, Recover, Rest, Sleep Talk, Substitute, Tailwind, Thunder Wave, Water Sport

### Joon Yorigami

- **Tier:** Petmod
- **Types:** Steel / Poison
- **Abilities:** Fool's Gold
- **Base Stats:** HP 100 / Atk 70 / Def 88 / SpA 118 / SpD 62 / Spe 92 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (11):** Blaze Kick, Facade, Fire Punch, Frustration, Gunk Shot, Pay Day, Payback, Poison Jab, Shadow Claw, Smart Strike, Thief
- **Special (20):** Acid Spray, Clear Smog, Dark Pulse, Fire Blast, Flamethrower, Flash Cannon, Hex, Hyper Beam, Incinerate, Make It Rain, Muddy Water, Overheat, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Snarl, Swift, Venoshock, Wring Out
- **Status (15):** Confide, Corrosive Gas, Entrainment, Nasty Plot, Protect, Quash, Recover, Rest, Sleep Talk, Snatch, Spotlight, Substitute, Tar Shot, Toxic, Will-O-Wisp

### Junko

- **Tier:** Petmod
- **Types:** Normal
- **Abilities:** Mold Breaker
- **Base Stats:** HP 100 / Atk 100 / Def 100 / SpA 100 / SpD 100 / Spe 100 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 26
- **Physical (6):** Close Combat, Earthquake, Frustration, Hyperspace Fury, Meteor Mash, Self-Destruct
- **Special (5):** Earth Power, Ice Beam, Moongeist Beam, Thunderbolt, Tri Attack
- **Status (15):** Agility, Amnesia, Barrier, Bulk Up, Calm Mind, Laser Focus, Nasty Plot, Protect, Purify, Recover, Refresh, Rest, Sleep Talk, Substitute, Swords Dance

### Kagerou Imaizumi

- **Tier:** Petmod
- **Types:** Dark / Normal
- **Abilities:** Fluffy / Strong Jaw (H)
- **Base Stats:** HP 78 / Atk 112 / Def 95 / SpA 62 / SpD 86 / Spe 100 (**BST 533**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (20):** Bite, Brutal Swing, Crunch, Double-Edge, Facade, Feint Attack, Fire Fang, Giga Impact, Hyper Fang, Ice Fang, Knock Off, Leaf Blade, Lunge, Pounce, Quick Attack, Shadow Claw, Sucker Punch, Super Fang, Tackle, Take Down
- **Special (12):** Dark Pulse, Energy Ball, Fire Blast, Flamethrower, Hyper Beam, Hyper Voice, Mystical Fire, Night Shade, Round, Shadow Ball, Snarl, Swift
- **Status (13):** Agility, Helping Hand, Hone Claws, Howl, Misty Terrain, Moonlight, Protect, Rest, Roar, Screech, Sleep Talk, Substitute, Taunt

### Kaguya Houraisan

- **Tier:** Petmod
- **Types:** Fairy
- **Abilities:** Magic Guard
- **Base Stats:** HP 120 / Atk 60 / Def 79 / SpA 102 / SpD 60 / Spe 94 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 37
- **Physical (6):** Mega Punch, Psycho Cut, Retaliate, Rock Tomb, Smack Down, Spirit Break
- **Special (15):** Ancient Power, Confusion, Dazzling Gleam, Disarming Voice, Expanding Force, Hyper Beam, Luster Purge, Moonblast, Mystical Fire, Power Gem, Psychic, Swift, Water Pledge, Water Pulse, Weather Ball
- **Status (16):** Aurora Veil, Burning Bulwark, Confide, Cosmic Power, Healing Wish, Lunar Blessing, Magic Coat, Misty Terrain, Protect, Recover, Rest, Safeguard, Sleep Talk, Stealth Rock, Substitute, Sunny Day

### Kanako Yasaka

- **Tier:** Petmod
- **Types:** Ground / Flying
- **Abilities:** Storm Drain / Mirror Armor (H)
- **Base Stats:** HP 100 / Atk 115 / Def 120 / SpA 88 / SpD 77 / Spe 70 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 41
- **Physical (17):** Bulldoze, Earthquake, Facade, Fly, Frustration, Giga Impact, Grassy Glide, Magnitude, Rock Slide, Sky Attack, Smart Strike, Steamroller, Steel Roller, Stomping Tantrum, Stone Edge, Thunder Punch, Wood Hammer
- **Special (9):** Air Cutter, Earth Power, Flash Cannon, Hurricane, Mirror Shot, Mud Bomb, Shadow Ball, Tri Attack, Water Pulse
- **Status (15):** Confide, Glare, Life Dew, Nature Power, Protect, Rain Dance, Rest, Sandstorm, Sleep Talk, Spikes, Stealth Rock, Substitute, Taunt, Whirlwind, Wide Guard

### Kasen Ibaraki

- **Tier:** Petmod
- **Types:** Grass / Fighting
- **Abilities:** Steadfast / 100 Medicines / Wicked Power (H)
- **Base Stats:** HP 70 / Atk 130 / Def 50 / SpA 95 / SpD 120 / Spe 95 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (29):** Arm Thrust, Brick Break, Bulldoze, Chip Away, Circle Throw, Comet Punch, Cross Chop, Double-Edge, Drain Punch, Earthquake, Facade, Fly, Focus Punch, Giga Impact, Grassy Glide, High Jump Kick, Horn Leech, Mach Punch, Mega Punch, Megahorn, Payback, Petal Blizzard, Strength, Submission, Throat Chop, Upper Hand, Vital Throw, Wicked Blow, Zen Headbutt
- **Special (15):** Absorb, Air Slash, Aura Sphere, Dark Pulse, Energy Ball, Extrasensory, Focus Blast, Giga Drain, Hurricane, Mega Drain, Petal Dance, Psychic, Psychic Noise, Snarl, Tri Attack
- **Status (16):** Aromatherapy, Bulk Up, Coaching, Cotton Spore, Grassy Terrain, Heal Pulse, Magic Coat, Meditate, Nature Power, Protect, Psychic Terrain, Refresh, Rest, Safeguard, Sleep Talk, Substitute

### Keiki Haniyasushin

- **Tier:** Petmod
- **Types:** Ground / Electric
- **Abilities:** Analytic / Sand Force / Electric Surge (H)
- **Base Stats:** HP 80 / Atk 105 / Def 80 / SpA 115 / SpD 92 / Spe 100 (**BST 572**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (11):** Bulldoze, Comet Punch, Earthquake, Facade, Magnitude, Meteor Mash, Rock Slide, Rock Tomb, Spark, Thunder Punch, V-create
- **Special (13):** Discharge, Draco Meteor, Earth Power, Flash Cannon, Hidden Power, Hyper Beam, Mud Bomb, Mud Shot, Power Gem, Swift, Tera Starstorm, Thunder Shock, Thunderbolt
- **Status (18):** Acupressure, Agility, Charge, Cosmic Power, Electric Terrain, Guard Swap, Iron Defense, Protect, Rest, Rototiller, Sculpted Armor, Shore Up, Sleep Talk, Stealth Rock, Substitute, Thunder Wave, Wish, Work Up

### Keine

- **Tier:** Petmod
- **Types:** Steel / Normal
- **Abilities:** Were-Hakutaku / Stalwart (H)
- **Base Stats:** HP 80 / Atk 110 / Def 92 / SpA 100 / SpD 88 / Spe 80 (**BST 550**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 66
- **Physical (23):** Breaking Swipe, Brick Break, Brutal Swing, Bulldoze, Double-Edge, Dragon Claw, Dragon Rush, Earthquake, Facade, Feint, Giga Impact, Hammer Arm, Headbutt, Iron Head, Last Resort, Metal Burst, Metal Claw, Night Slash, Outrage, Sacred Sword, Steel Roller, Thunder Punch, Zen Headbutt
- **Special (24):** Ancient Power, Dark Pulse, Draco Meteor, Dragon Pulse, Earth Power, Flash Cannon, Hyper Beam, Hyper Voice, Mirror Coat, Mirror Shot, Psychic, Psychic Noise, Rising Voltage, Roar of Time, Shadow Ball, Steel Beam, Swift, Tachyon Cutter, Terrain Pulse, Thunder, Thunderbolt, Tri Attack, Twister, Volt Switch
- **Status (19):** Agility, Amnesia, Heal Bell, Instruct, Iron Defense, Light Screen, Mean Look, Meditate, Metal Sound, Moonlight, Noble Roar, Protect, Rain Dance, Reflect, Rest, Roar, Sleep Talk, Substitute, Wide Guard

### Keine-Hakutaku

- **Tier:** Forme
- **Types:** Steel / Dragon
- **Abilities:** Were-Hakutaku
- **Base Stats:** HP 80 / Atk 135 / Def 92 / SpA 155 / SpD 108 / Spe 110 (**BST 680**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (23):** Breaking Swipe, Brick Break, Brutal Swing, Bulldoze, Double-Edge, Dragon Claw, Dragon Rush, Earthquake, Facade, Feint, Giga Impact, Hammer Arm, Headbutt, Iron Head, Last Resort, Metal Burst, Metal Claw, Night Slash, Outrage, Sacred Sword, Steel Roller, Thunder Punch, Zen Headbutt
- **Special (24):** Ancient Power, Dark Pulse, Draco Meteor, Dragon Pulse, Earth Power, Flash Cannon, Hyper Beam, Hyper Voice, Mirror Coat, Mirror Shot, Psychic, Psychic Noise, Rising Voltage, Roar of Time, Shadow Ball, Steel Beam, Swift, Tachyon Cutter, Terrain Pulse, Thunder, Thunderbolt, Tri Attack, Twister, Volt Switch
- **Status (17):** Agility, Amnesia, Heal Bell, Instruct, Iron Defense, Light Screen, Mean Look, Meditate, Metal Sound, Moonlight, Noble Roar, Protect, Rain Dance, Reflect, Rest, Sleep Talk, Substitute

### Kisume

- **Tier:** Petmod
- **Types:** Rock / Dark
- **Abilities:** Sturdy / Guts / Flash Fire (H)
- **Base Stats:** HP 45 / Atk 85 / Def 130 / SpA 80 / SpD 125 / Spe 45 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 58
- **Physical (27):** Body Press, Bone Rush, Crunch, Facade, Fake Out, Feint Attack, Fire Punch, First Impression, Flame Charge, Flare Blitz, Foul Play, Giga Impact, Iron Head, Jaw Lock, Knock Off, Lunge, Night Slash, Payback, Play Rough, Pounce, Rock Blast, Rock Slide, Rock Tomb, Smack Down, Stone Edge, Sucker Punch, Waterfall
- **Special (12):** Ancient Power, Dark Pulse, Ember, Fire Blast, Fire Pledge, Fire Spin, Hex, Incinerate, Power Gem, Razor Wind, Shadow Ball, Uproar
- **Status (19):** Amnesia, Curse, Focus Energy, Helping Hand, Iron Defense, Mud Sport, Pain Split, Protect, Rest, Rock Polish, Sandstorm, Shell Smash, Sleep Talk, Snatch, Spikes, Substitute, Taunt, Torment, Will-O-Wisp

### Koakuma

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Prankster / Quick Feet (H)
- **Base Stats:** HP 75 / Atk 67 / Def 71 / SpA 102 / SpD 80 / Spe 95 (**BST 490**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 44
- **Physical (13):** Acrobatics, Brutal Swing, Dual Wingbeat, Facade, Feint, Feint Attack, Fly, Knock Off, Leech Life, Quick Attack, Shadow Sneak, Sucker Punch, Thunder Fang
- **Special (12):** Air Cutter, Air Slash, Dark Pulse, Fire Blast, Hurricane, Ice Beam, Icy Wind, Mystical Fire, Shadow Ball, Snarl, Swift, Tri Attack
- **Status (19):** Calm Mind, Confide, Confuse Ray, Defog, Destiny Bond, Entrainment, Fake Tears, Haze, Memento, Protect, Rest, Sleep Talk, Substitute, Sweet Kiss, Switcheroo, Tailwind, Taunt, Whirlwind, Will-O-Wisp

### Kogasa Tatara

- **Tier:** Petmod
- **Types:** Water / Fairy
- **Abilities:** Surprise / Bulletproof / Steelworker (H)
- **Base Stats:** HP 70 / Atk 100 / Def 81 / SpA 83 / SpD 73 / Spe 113 (**BST 520**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (20):** Acrobatics, Aqua Cutter, Aqua Jet, Astonish, Feint, First Impression, Giga Impact, Iron Head, Lick, Liquidation, Metal Claw, Play Rough, Quick Attack, Return, Shadow Sneak, Slash, Steel Roller, U-turn, Waterfall, Wave Crash
- **Special (19):** Air Slash, Bubble Beam, Chilling Water, Dazzling Gleam, Disarming Voice, Flash Cannon, Hurricane, Hydro Pump, Ice Beam, Icy Wind, Muddy Water, Night Shade, Shadow Ball, Steel Beam, Surf, Swift, Uproar, Water Gun, Water Pulse
- **Status (21):** Agility, Charm, Confide, Confuse Ray, Crafty Shield, Defog, Detect, Haze, Helping Hand, Light Screen, Metal Sound, Misty Terrain, Protect, Rain Dance, Reflect, Rest, Sleep Talk, Soak, Substitute, Swords Dance, Tailwind

### Koishi Komeiji

- **Tier:** Petmod
- **Types:** Psychic / Normal
- **Abilities:** Unaware / Synchronize / Delusion (H)
- **Base Stats:** HP 49 / Atk 42 / Def 118 / SpA 96 / SpD 157 / Spe 108 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (11):** Covet, Facade, Heart Stamp, Play Rough, Power Whip, Quick Attack, Return, Shadow Sneak, Thrash, U-turn, Vine Whip
- **Special (16):** Clear Smog, Confusion, Draining Kiss, Energy Ball, Expanding Force, Giga Drain, Hyper Beam, Mirror Coat, Petal Dance, Psychic, Psychic Noise, Shadow Ball, Signal Beam, Stored Power, Swift, Tri Attack
- **Status (19):** Amnesia, Calm Mind, Confuse Ray, Encore, Entrainment, Heart Swap, Light Screen, Magic Coat, Protect, Psychic Terrain, Recover, Reflect, Rest, Simple Beam, Skill Swap, Sleep Talk, Substitute, Thunder Wave, Trick Room

### Komachi Onozuka

- **Tier:** Petmod
- **Types:** Water / Ghost
- **Abilities:** Sharpness / Truant / Unaware (H)
- **Base Stats:** HP 97 / Atk 118 / Def 100 / SpA 88 / SpD 77 / Spe 30 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (16):** Aerial Ace, Aqua Cutter, Astonish, Cut, Double-Edge, Fury Cutter, Ice Punch, Ice Spinner, Liquidation, Mega Punch, Night Slash, Payback, Shadow Punch, Slash, Spirit Shackle, Throat Chop
- **Special (12):** Brine, Chilling Water, Ice Beam, Make It Rain, Mirror Coat, Mirror Shot, Muddy Water, Night Shade, Round, Shadow Ball, Surf, Water Pulse
- **Status (19):** Aqua Ring, Court Change, Curse, Destiny Bond, Detect, Helping Hand, Metal Sound, Protect, Rain Dance, Rest, Skill Swap, Slack Off, Sleep Talk, Snowscape, Substitute, Swords Dance, Trick Room, Wide Guard, Yawn

### Kutaka Niwatari

- **Tier:** Petmod
- **Types:** Water / Flying
- **Abilities:** Natural Cure / Simple / Steadfast (H)
- **Base Stats:** HP 75 / Atk 97 / Def 70 / SpA 114 / SpD 80 / Spe 95 (**BST 531**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (14):** Aerial Ace, Aqua Jet, Astonish, Brave Bird, Facade, Fake Out, Fly, Foul Play, Liquidation, Quick Attack, Sky Attack, Steel Wing, Throat Chop, U-turn
- **Special (14):** Air Slash, Dazzling Gleam, Disarming Voice, Flash Cannon, Gust, Hex, Hydro Pump, Hyper Beam, Hyper Voice, Psychic Noise, Round, Scald, Sparkling Aria, Stored Power
- **Status (18):** Agility, Block, Confide, Defog, Feather Dance, Heal Bell, Heal Pulse, Helping Hand, Perish Song, Protect, Rain Dance, Rest, Sleep Talk, Soak, Substitute, Tailwind, Toxic, Whirlwind

### Kyouko Kasodani

- **Tier:** Petmod
- **Types:** Normal
- **Abilities:** Echo
- **Base Stats:** HP 74 / Atk 76 / Def 87 / SpA 93 / SpD 69 / Spe 106 (**BST 505**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (14):** Bite, Crunch, Double-Edge, Facade, Fake Out, Fire Fang, Headlong Rush, Last Resort, Magnitude, Quick Attack, Return, Rock Climb, Rock Slide, Shadow Claw
- **Special (13):** Boomburst, Dark Pulse, Echoed Voice, Focus Blast, Grass Pledge, Hyper Beam, Hyper Voice, Round, Shadow Ball, Snarl, Sonic Boom, Sparkling Aria, Uproar
- **Status (20):** Agility, Confide, Eerie Impulse, Light Screen, Parting Shot, Perish Song, Protect, Reflect, Rest, Roar, Safeguard, Screech, Sleep Talk, Stealth Rock, Substitute, Supersonic, Switcheroo, Taunt, Thunder Wave, Work Up

### Letty Whiterock

- **Tier:** Petmod
- **Types:** Ice
- **Abilities:** Snow Warning / Heatproof (H)
- **Base Stats:** HP 132 / Atk 70 / Def 104 / SpA 95 / SpD 64 / Spe 54 (**BST 519**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (9):** Body Press, Body Slam, Chip Away, Ice Punch, Ice Shard, Ice Spinner, Icicle Crash, Iron Head, Payback
- **Special (20):** Air Cutter, Aurora Beam, Bleakwind Storm, Blizzard, Chilling Water, Freeze-Dry, Frost Breath, Giga Drain, Ice Beam, Icy Wind, Mirror Coat, Powder Snow, Power Gem, Psybeam, Psychic, Psyshock, Shadow Ball, Swift, Water Pulse, Weather Ball
- **Status (11):** Aurora Veil, Confide, Iron Defense, Life Dew, Protect, Rest, Sleep Talk, Snowscape, Substitute, Toxic, Yawn

### Lily White

- **Tier:** Petmod
- **Types:** Fairy / Grass
- **Abilities:** Regenerator / Chlorophyll / Grassy Surge (H)
- **Base Stats:** HP 94 / Atk 30 / Def 82 / SpA 92 / SpD 82 / Spe 105 (**BST 485**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 58
- **Physical (12):** Acrobatics, Facade, Fake Out, Flail, Grassy Glide, Leafage, Petal Blizzard, Play Rough, Quick Attack, Razor Leaf, Return, U-turn
- **Special (18):** Absorb, Air Cutter, Air Slash, Dazzling Gleam, Disarming Voice, Energy Ball, Fairy Wind, Giga Drain, Hidden Power, Leaf Storm, Magical Leaf, Mega Drain, Nature's Madness, Petal Dance, Solar Beam, Springtide Storm, Uproar, Weather Ball
- **Status (28):** Agility, Aromatherapy, Charm, Defog, Flower Shield, Grassy Terrain, Growth, Helping Hand, Leech Seed, Light Screen, Lucky Chant, Magic Coat, Misty Terrain, Morning Sun, Nature Power, Power Split, Protect, Rage Powder, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Tailwind, Tearful Look, Teleport, Wish

### Luna Child

- **Tier:** Petmod
- **Types:** Dark / Fairy
- **Abilities:** Soundproof / Insomnia (H)
- **Base Stats:** HP 65 / Atk 45 / Def 50 / SpA 100 / SpD 130 / Spe 110 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (12):** Acrobatics, Double-Edge, Facade, Foul Play, Knock Off, Payback, Play Rough, Quick Attack, Return, Shadow Punch, Shadow Sneak, U-turn
- **Special (15):** Air Slash, Dark Pulse, Echoed Voice, Fairy Wind, Hurricane, Icy Wind, Moonblast, Night Daze, Night Shade, Psychic, Shadow Ball, Stored Power, Swift, Thunderbolt, Tri Attack
- **Status (22):** Ally Switch, Calm Mind, Charm, Defog, Haze, Helping Hand, Lunar Dance, Misty Terrain, Moonlight, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Switcheroo, Tailwind, Teleport, Thunder Wave, Torment, Whirlwind, Work Up, Yawn

### Lunasa Prismriver

- **Tier:** Petmod
- **Types:** Ghost
- **Abilities:** Soundproof / Shadow Shield (H)
- **Base Stats:** HP 80 / Atk 65 / Def 75 / SpA 90 / SpD 120 / Spe 100 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (9):** Astonish, Covet, Double-Edge, Facade, Ice Punch, Poltergeist, Shadow Punch, Shadow Sneak, Spirit Break
- **Special (15):** Alluring Voice, Clear Smog, Disarming Voice, Echoed Voice, Hex, Hyper Voice, Icy Wind, Moonblast, Night Shade, Round, Shadow Ball, Smog, Sparkling Aria, Swift, Water Pulse
- **Status (16):** Calm Mind, Cosmic Power, Destiny Bond, Memento, Moonlight, Pain Split, Parting Shot, Perish Song, Protect, Rain Dance, Refresh, Rest, Sleep Talk, Substitute, Telekinesis, Toxic

### Lyrica Prismriver

- **Tier:** Petmod
- **Types:** Ghost
- **Abilities:** Soundproof / Illusory Backing (H)
- **Base Stats:** HP 80 / Atk 65 / Def 65 / SpA 110 / SpD 110 / Spe 100 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (10):** Astonish, Covet, Double-Edge, Facade, Feint Attack, Fire Punch, Poltergeist, Shadow Punch, Shadow Sneak, Sucker Punch
- **Special (13):** Air Slash, Alluring Voice, Dark Pulse, Disarming Voice, Echoed Voice, Hex, Hyper Voice, Incinerate, Night Shade, Round, Shadow Ball, Swift, Torch Song
- **Status (17):** Barrier, Confide, Destiny Bond, Embargo, Heal Pulse, Helping Hand, Pain Split, Protect, Psychic Terrain, Rest, Skill Swap, Sleep Talk, Snatch, Spotlight, Substitute, Telekinesis, Will-O-Wisp

### Mai Teireida

- **Tier:** Petmod
- **Types:** Fighting
- **Abilities:** Dancer / Vital Spirit (H)
- **Base Stats:** HP 70 / Atk 100 / Def 65 / SpA 95 / SpD 65 / Spe 120 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 39
- **Physical (19):** Acrobatics, Brick Break, Dancing Blow, Drain Punch, Facade, Feint, Feint Attack, First Impression, Focus Punch, Giga Impact, High Jump Kick, Mach Punch, Retaliate, Return, Reversal, Shadow Punch, Shadow Sneak, Throat Chop, U-turn
- **Special (9):** Aura Sphere, Extrasensory, Fiery Dance, Focus Blast, Hyper Beam, Petal Dance, Psychic, Shadow Ball, Uproar
- **Status (11):** Confuse Ray, Encore, Helping Hand, Pain Split, Protect, Rest, Sleep Talk, Substitute, Teeter Dance, Wide Guard, Work Up

### Mamizou Futatsuiwa

- **Tier:** Petmod
- **Types:** Grass / Normal
- **Abilities:** Infiltrator / Solid Rock (H)
- **Base Stats:** HP 105 / Atk 121 / Def 80 / SpA 83 / SpD 61 / Spe 50 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 52
- **Physical (27):** Bite, Body Slam, Bounce, Bulldoze, Bullet Seed, Covet, Crunch, Double-Edge, Drum Beating, Facade, Feint Attack, Fury Swipes, Giga Impact, Grassy Glide, Leaf Blade, Leafage, Mega Punch, Pounce, Razor Leaf, Retaliate, Rock Slide, Rock Tomb, Shadow Claw, Stomping Tantrum, Stone Edge, Strength, Wood Hammer
- **Special (10):** Ancient Power, Energy Ball, Hyper Beam, Leaf Storm, Leaf Tornado, Magical Leaf, Power Gem, Shadow Ball, Tri Attack, Wring Out
- **Status (15):** Belly Drum, Bulk Up, Confide, Grassy Terrain, Protect, Recycle, Rest, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Switcheroo, Taunt, Torment, Transform

### Marisa Kirisame

- **Tier:** Petmod
- **Types:** Fire / Normal
- **Abilities:** Magician / Hakkero / Reckless (H)
- **Base Stats:** HP 61 / Atk 112 / Def 45 / SpA 120 / SpD 87 / Spe 125 (**BST 550**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (19):** Comet Punch, Covet, Double-Edge, Facade, Feint, Feint Attack, Fire Punch, Flame Charge, Flare Blitz, Foul Play, Headbutt, Knock Off, Quick Attack, Retaliate, Sucker Punch, Thief, Trailblaze, U-turn, Wild Charge
- **Special (24):** Acid, Aurora Beam, Blast Burn, Clear Smog, Dark Pulse, Dazzling Gleam, Draco Meteor, Ember, Fire Blast, Fire Pledge, Fire Spin, Flame Burst, Flamethrower, Hyper Beam, Ice Beam, Light of Ruin, Overheat, Signal Beam, Swift, Terrain Pulse, Thunder, Tri Attack, Venoshock, Weather Ball
- **Status (17):** Agility, Baton Pass, Confide, Crafty Shield, Focus Energy, Laser Focus, Mimic, Protect, Rain Dance, Rest, Sleep Talk, Stealth Rock, Substitute, Switcheroo, Taunt, Toxic, Work Up

### Mayumi Joutouguu

- **Tier:** Petmod
- **Types:** Ground / Steel
- **Abilities:** Stalwart / Marching Orders / Defiant (H)
- **Base Stats:** HP 100 / Atk 115 / Def 65 / SpA 75 / SpD 65 / Spe 70 (**BST 490**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (17):** Bulldoze, Cut, Double-Edge, Earthquake, Facade, Giga Impact, High Horsepower, Iron Head, Magnet Bomb, Mega Punch, Return, Rock Tomb, Sacred Sword, Smack Down, Smart Strike, Thunder Punch, Wild Charge
- **Special (10):** Ancient Power, Discharge, Earth Power, Flash Cannon, Hyper Beam, Mud Shot, Shock Wave, Steel Beam, Swift, Uproar
- **Status (14):** Healing Wish, Helping Hand, Iron Defense, Metal Sound, Protect, Rest, Rock Polish, Sandstorm, Sleep Talk, Spikes, Stealth Rock, Substitute, Swords Dance, Wide Guard

### Medicine Melancholy

- **Tier:** Petmod
- **Types:** Poison
- **Abilities:** Liquid Ooze / Poison Point / Soul-Heart (H)
- **Base Stats:** HP 74 / Atk 75 / Def 135 / SpA 100 / SpD 83 / Spe 58 (**BST 525**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (12):** Body Press, Chip Away, Covet, Cross Poison, Frustration, Giga Impact, Lash Out, Payback, Poison Jab, Razor Leaf, Shadow Punch, Shadow Sneak
- **Special (20):** Acid Spray, Clear Smog, Dark Pulse, Draining Kiss, Giga Drain, Grass Pledge, Hex, Icy Wind, Mega Drain, Nerve Poison, Petal Dance, Pollen Puff, Round, Sludge, Sludge Bomb, Sludge Wave, Smog, Strange Steam, Struggle Bug, Venoshock
- **Status (15):** Acid Armor, Corrosive Gas, Destiny Bond, Haze, Protect, Rage Powder, Rest, Sleep Talk, Spite, Strength Sap, Stun Spore, Substitute, Toxic, Toxic Spikes, Venom Drench

### Megumu Iizunamaru

- **Tier:** Petmod
- **Types:** Flying / Psychic
- **Abilities:** Air Lock / Pressure (H)
- **Base Stats:** HP 110 / Atk 90 / Def 55 / SpA 100 / SpD 85 / Spe 110 (**BST 550**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 50
- **Physical (15):** Aerial Ace, Body Slam, Brave Bird, Brick Break, Comet Punch, Double-Edge, Dual Wingbeat, Facade, Fly, Meteor Mash, Psycho Cut, Return, Sky Attack, Steel Wing, Wing Attack
- **Special (16):** Air Slash, Aura Sphere, Bleakwind Storm, Confusion, Expanding Force, Future Sight, Gust, Hurricane, Hyper Beam, Power Gem, Psybeam, Psychic, Psyshock, Stored Power, Swift, Vacuum Wave
- **Status (19):** Agility, Calm Mind, Confide, Confuse Ray, Cosmic Power, Defog, Light Screen, Protect, Rain Dance, Rest, Sleep Talk, Snowscape, Speed Swap, Substitute, Tailwind, Teleport, Trick Room, Wish, Wonder Room

### Merlin Prismriver

- **Tier:** Petmod
- **Types:** Ghost
- **Abilities:** Soundproof / Berserk (H)
- **Base Stats:** HP 80 / Atk 75 / Def 65 / SpA 120 / SpD 90 / Spe 100 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 39
- **Physical (11):** Astonish, Covet, Double-Edge, Facade, Poltergeist, Psycho Cut, Shadow Claw, Shadow Punch, Shadow Sneak, Thunder Punch, Zen Headbutt
- **Special (13):** Boomburst, Confusion, Hex, Hyper Voice, Night Shade, Psybeam, Psychic Noise, Psywave, Round, Shadow Ball, Shock Wave, Swift, Uproar
- **Status (15):** Agility, Destiny Bond, Encore, Magic Coat, Metal Sound, Pain Split, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Taunt, Telekinesis, Thunder Wave, Torment

### Mike Gotoukuji

- **Tier:** Petmod
- **Types:** Steel
- **Abilities:** Super Luck / Competitive (H)
- **Base Stats:** HP 55 / Atk 93 / Def 72 / SpA 109 / SpD 70 / Spe 115 (**BST 514**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (16):** Brick Break, Bullet Punch, Double-Edge, Fire Punch, Ice Punch, Iron Head, Metal Burst, Pay Day, Psycho Cut, Return, Scratch, Slash, Steel Roller, Superpower, Thunder Punch, U-turn
- **Special (11):** Dazzling Gleam, Expanding Force, Flash Cannon, Focus Blast, Make It Rain, Mirror Shot, Psychic, Steel Beam, Swift, Tri Attack, Vacuum Wave
- **Status (18):** After You, Agility, Assist, Charm, Confide, Copycat, Focus Energy, Follow Me, Helping Hand, Metal Sound, Protect, Rest, Sleep Talk, Substitute, Taunt, Thunder Wave, Torment, Trick

### Minamitsu Murasa

- **Tier:** Petmod
- **Types:** Water / Ghost
- **Abilities:** Steelworker / Aftermath / Watery Grave (H)
- **Base Stats:** HP 104 / Atk 118 / Def 50 / SpA 82 / SpD 43 / Spe 108 (**BST 505**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (19):** Anchor Shot, Aqua Cutter, Astonish, Bone Rush, Cut, Dive, Facade, Fake Out, Giga Impact, Ice Punch, Ice Spinner, Liquidation, Mega Kick, Payback, Poltergeist, Shadow Claw, Slash, Throat Chop, Wave Crash
- **Special (14):** Brine, Chilling Water, Dark Pulse, Hex, Hydro Cannon, Hydro Pump, Ice Beam, Icy Wind, Night Shade, Round, Shadow Ball, Surf, Water Pulse, Whirlpool
- **Status (12):** Curse, Destiny Bond, Embargo, Grudge, Memento, Protect, Rain Dance, Rest, Sleep Talk, Soak, Substitute, Torment

### Minoriko Aki

- **Tier:** Petmod
- **Types:** Grass / Ground
- **Abilities:** Harvest / Sap Sipper (H)
- **Base Stats:** HP 110 / Atk 55 / Def 110 / SpA 90 / SpD 85 / Spe 44 (**BST 494**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (12):** Bulldoze, Double-Edge, Earthquake, Facade, Flail, Grassy Glide, Leafage, Rock Throw, Rock Tomb, Seed Bomb, Seismic Toss, Take Down
- **Special (12):** Ancient Power, Apple Acid, Dazzling Gleam, Earth Power, Energy Ball, Hidden Power, Magical Leaf, Mud Shot, Round, Solar Beam, Terrain Pulse, Weather Ball
- **Status (17):** Cotton Spore, Grassy Terrain, Growth, Leech Seed, Protect, Rain Dance, Recycle, Rest, Rototiller, Sleep Talk, Stealth Rock, Stockpile, Stun Spore, Substitute, Sunny Day, Synthesis, Wide Guard

### Misumaru Tamatsukuri

- **Tier:** Petmod
- **Types:** Rock
- **Abilities:** Beads of Ruin
- **Base Stats:** HP 60 / Atk 75 / Def 65 / SpA 120 / SpD 102 / Spe 102 (**BST 524**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 38
- **Physical (12):** Bulldoze, Facade, Focus Punch, Psycho Cut, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Smack Down, Spirit Break, Stone Edge, Zen Headbutt
- **Special (13):** Ancient Power, Expanding Force, Future Sight, Meteor Beam, Night Shade, Power Gem, Psybeam, Psychic, Psychic Noise, Psywave, Signal Beam, Terrain Pulse, Tri Attack
- **Status (13):** Calm Mind, Helping Hand, Light Screen, Protect, Rain Dance, Reflect, Rest, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Wide Guard

### Momiji Inubashiri

- **Tier:** Petmod
- **Types:** Steel / Fighting
- **Abilities:** Keen Eye / Guard Dog / Strong Jaw (H)
- **Base Stats:** HP 70 / Atk 115 / Def 135 / SpA 55 / SpD 50 / Spe 100 (**BST 525**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (30):** Acrobatics, Aerial Ace, Behemoth Blade, Bite, Body Press, Brick Break, Bug Bite, Circle Throw, Close Combat, Counter, Extreme Speed, Facade, Feint, Feint Attack, Giga Impact, Iron Head, Metal Claw, Meteor Assault, Payback, Poison Fang, Quick Attack, Retaliate, Return, Reversal, Sacred Sword, Smart Strike, Submission, Thunder Fang, Vital Throw, Waterfall
- **Special (14):** Air Cutter, Air Slash, Aura Sphere, Flash Cannon, Focus Blast, Hurricane, Hyper Beam, Hyper Voice, Magical Leaf, Mirror Coat, Mirror Shot, Petal Dance, Round, Steel Beam
- **Status (16):** Bulk Up, Detect, Embargo, Helping Hand, Iron Defense, Leer, Protect, Quash, Quick Guard, Rest, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Swords Dance, Taunt

### Momoyo Himemushi

- **Tier:** Petmod
- **Types:** Bug / Rock
- **Abilities:** Swarm / Dragon Eater / Speed Boost (H)
- **Base Stats:** HP 90 / Atk 134 / Def 84 / SpA 90 / SpD 72 / Spe 65 (**BST 535**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (23):** Bite, Bug Bite, Bulldoze, Crunch, Drill Run, Excavate, Fell Stinger, Fire Fang, Fling, Leech Life, Lunge, Pin Missile, Rock Blast, Rock Slide, Rock Tomb, Rock Wrecker, Seismic Toss, Skitter Smack, Smack Down, Stone Edge, Submission, Superpower, X-Scissor
- **Special (10):** Acid Spray, Ancient Power, Bug Buzz, Dazzling Gleam, Earth Power, Scorching Sands, Silver Wind, Struggle Bug, Uproar, Venoshock
- **Status (15):** Acid Armor, Focus Energy, Helping Hand, Hone Claws, Laser Focus, Poison Powder, Protect, Rage Powder, Rest, Rock Polish, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Taunt

### Mononobe no Futo

- **Tier:** Petmod
- **Types:** Water / Fire
- **Abilities:** Natural Cure / Super Luck / Power Spot (H)
- **Base Stats:** HP 90 / Atk 105 / Def 70 / SpA 110 / SpD 100 / Spe 70 (**BST 545**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (15):** Acrobatics, Aqua Jet, Blaze Kick, Double-Edge, Facade, Fake Out, Fire Punch, Liquidation, Mega Kick, Mega Punch, Psycho Cut, Rock Slide, Rock Tomb, Water Plates, Zen Headbutt
- **Special (15):** Air Cutter, Ancient Power, Brine, Ember, Extrasensory, Fire Blast, Fire Pledge, Hurricane, Muddy Water, Psychic, Surf, Tri Attack, Water Gun, Water Pledge, Water Pulse
- **Status (24):** Acupressure, Agility, Aqua Ring, Aromatherapy, Defog, Haze, Helping Hand, Light Screen, Nature Power, Protect, Psych Up, Rain Dance, Reflect, Rest, Sandstorm, Skill Swap, Sleep Talk, Soak, Stealth Rock, Substitute, Sunny Day, Tailwind, Whirlwind, Will-O-Wisp

### Mystia Lorelei

- **Tier:** Petmod
- **Types:** Dark / Flying
- **Abilities:** Night Song / Tough Claws / Punk Rock (H)
- **Base Stats:** HP 85 / Atk 79 / Def 70 / SpA 110 / SpD 98 / Spe 108 (**BST 550**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 59
- **Physical (28):** Aerial Ace, Brave Bird, Cross Poison, Double-Edge, Drill Peck, Drill Run, Dual Wingbeat, Fake Out, Feint Attack, First Impression, Fly, Foul Play, Gunk Shot, Knock Off, Last Resort, Order Up, Payback, Peck, Poison Jab, Quick Attack, Scale Shot, Slash, Steel Wing, Sucker Punch, Throat Chop, U-turn, Wing Attack, X-Scissor
- **Special (19):** Air Cutter, Air Slash, Alluring Voice, Bug Buzz, Dark Pulse, Disarming Voice, Focus Blast, Gust, Hurricane, Hyper Voice, Incinerate, Psychic Noise, Round, Silver Wind, Sludge Bomb, Smog, Snarl, Uproar, Venoshock
- **Status (12):** Defog, Endure, Follow Me, Haze, Protect, Rest, Roost, Sleep Talk, Substitute, Tailwind, Taunt, Toxic

### Nareko Michigami

- **Tier:** Petmod
- **Types:** Ground / Psychic
- **Abilities:** Sand Force / Synchronize / Filter (H)
- **Base Stats:** HP 86 / Atk 68 / Def 83 / SpA 105 / SpD 130 / Spe 73 (**BST 545**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 53
- **Physical (13):** Bulldoze, Comet Punch, Double-Edge, Earthquake, Facade, Giga Impact, Psyshield Bash, Return, Rock Blast, Rock Slide, Rock Tomb, Shadow Claw, Zen Headbutt
- **Special (22):** Ancient Power, Charge Beam, Confusion, Dazzling Gleam, Earth Power, Extrasensory, Flash Cannon, Future Sight, Hex, Hyper Beam, Mirror Coat, Mud Shot, Mud-Slap, Mystical Power, Power Gem, Psybeam, Psychic, Psyshock, Rising Voltage, Scorching Sands, Stored Power, Swift
- **Status (18):** Amnesia, Barrier, Confide, Detect, Encore, Focus Energy, Guard Swap, Imprison, Protect, Rest, Sandstorm, Shore Up, Sleep Talk, Stealth Rock, Substitute, Trick Room, Wide Guard, Wonder Room

### Narumi Yatadera

- **Tier:** Petmod
- **Types:** Ice / Rock
- **Abilities:** Sturdy / Winter Hearth (H)
- **Base Stats:** HP 70 / Atk 65 / Def 70 / SpA 120 / SpD 70 / Spe 100 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 44
- **Physical (12):** Facade, Fire Punch, Flame Charge, Ice Punch, Ice Spinner, Mega Kick, Mega Punch, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Zen Headbutt
- **Special (19):** Ancient Power, Aurora Beam, Blizzard, Ember, Extrasensory, Fire Blast, Fire Pledge, Flamethrower, Ice Beam, Icy Wind, Magma Storm, Mirror Coat, Powder Snow, Power Gem, Round, Shadow Ball, Stored Power, Tri Attack, Weather Ball
- **Status (13):** Aurora Veil, Calm Mind, Haze, Heal Pulse, Helping Hand, Protect, Psych Up, Rest, Rock Polish, Sleep Talk, Snowscape, Stealth Rock, Substitute

### Nazrin

- **Tier:** Petmod
- **Types:** Ground / Steel
- **Abilities:** Lightning Rod / Pickup (H)
- **Base Stats:** HP 81 / Atk 89 / Def 80 / SpA 95 / SpD 80 / Spe 130 (**BST 555**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 55
- **Physical (20):** Bite, Bulldoze, Crunch, Cut, Drill Run, Facade, Iron Head, Magnet Bomb, Play Rough, Population Bomb, Psycho Cut, Quick Attack, Return, Slash, Smart Strike, Spark, Thief, Thousand Waves, Thunder Punch, Trailblaze
- **Special (18):** Confusion, Dazzling Gleam, Discharge, Earth Power, Echoed Voice, Flash Cannon, Make It Rain, Mirror Shot, Mud Shot, Power Gem, Psychic Noise, Rising Voltage, Round, Scorching Sands, Shock Wave, Signal Beam, Thunder, Volt Switch
- **Status (17):** Charge, Confuse Ray, Electric Terrain, Helping Hand, Leer, Metal Sound, Parting Shot, Protect, Quick Guard, Rest, Screech, Sleep Talk, Spikes, Stealth Rock, Substitute, Thunder Wave, Torment

### Nemuno Sakata

- **Tier:** Petmod
- **Types:** Grass / Rock
- **Abilities:** Cut Deep / Intimidate (H)
- **Base Stats:** HP 71 / Atk 110 / Def 105 / SpA 64 / SpD 70 / Spe 75 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (22):** Aerial Ace, Cut, Double-Edge, Earthquake, Grassy Glide, Iron Head, Knock Off, Leaf Blade, Metal Claw, Mighty Cleave, Night Slash, Razor Leaf, Rock Slide, Rock Wrecker, Slash, Smack Down, Smart Strike, Stomping Tantrum, Stone Edge, Take Down, Vine Whip, Wood Hammer
- **Special (9):** Ancient Power, Dark Pulse, Earth Power, Echoed Voice, Flash Cannon, Grass Pledge, Leaf Storm, Magical Leaf, Uproar
- **Status (18):** Entrainment, Focus Energy, Grassy Terrain, Heal Pulse, Hone Claws, Laser Focus, Leech Seed, Life Dew, Protect, Rain Dance, Rest, Safeguard, Sleep Talk, Stealth Rock, Substitute, Swords Dance, Taunt, Wide Guard

### Nina Watari

- **Tier:** Petmod
- **Types:** Water / Electric
- **Abilities:** Trace / Surge Surfer / Truth Overload (H)
- **Base Stats:** HP 75 / Atk 64 / Def 150 / SpA 99 / SpD 70 / Spe 82 (**BST 540**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 55
- **Physical (13):** Bind, Body Press, Clamp, Double-Edge, Facade, Ice Punch, Rapid Spin, Rock Slide, Skull Bash, Spark, Supercell Slam, Thunder Punch, Waterfall
- **Special (24):** Brine, Bubble, Bug Buzz, Discharge, Echoed Voice, Electro Drift, Electroweb, Hydro Cannon, Hydro Pump, Hyper Beam, Hyper Voice, Icy Wind, Meteor Beam, Power Gem, Psywave, Shadow Ball, Shock Wave, Surf, Thunder, Thunderbolt, Volt Switch, Water Pledge, Whirlpool, Zap Cannon
- **Status (18):** Amnesia, Aqua Ring, Charge, Confide, Confuse Ray, Disable, Heart Swap, Life Dew, Mist, Pain Split, Protect, Rest, Shelter, Sleep Talk, Substitute, Thunder Wave, Toxic, Withdraw

### Nitori Kawashiro

- **Tier:** Petmod
- **Types:** Water / Steel
- **Abilities:** Swift Swim / Rain Dish / Transistor (H)
- **Base Stats:** HP 81 / Atk 96 / Def 92 / SpA 110 / SpD 61 / Spe 70 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 53
- **Physical (19):** Aqua Jet, Bulldoze, Bullet Punch, Covet, Dive, Facade, Flip Turn, Giga Impact, Hammer Arm, Iron Head, Last Resort, Magnet Bomb, Mega Punch, Missile, Quick Attack, Spark, Super Scope 3d, Supercell Slam, Waterfall
- **Special (18):** Ancient Power, Bubble, Bubble Beam, Chilling Water, Discharge, Electroweb, Flash Cannon, Hydro Cannon, Hydro Pump, Hyper Beam, Ice Beam, Rising Voltage, Snipe Shot, Steel Beam, Surf, Volt Switch, Water Pulse, Whirlpool
- **Status (16):** Aqua Ring, Charge, Eerie Impulse, Iron Defense, Lock-On, Protect, Rain Dance, Recycle, Rest, Shift Gear, Sleep Talk, Soak, Spikes, Substitute, Water Sport, Work Up

### Nue Houjuu

- **Tier:** Petmod
- **Types:** Dark / Ghost
- **Abilities:** Shed Skin / Undefined Defense (H)
- **Base Stats:** HP 105 / Atk 90 / Def 60 / SpA 120 / SpD 80 / Spe 70 (**BST 525**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (11):** Covet, Crunch, Foul Play, Giga Impact, Mega Punch, Night Slash, Poltergeist, Shadow Sneak, Spirit Shackle, Sucker Punch, Wild Charge
- **Special (18):** Chilling Water, Dark Pulse, Discharge, Echoed Voice, Flash Cannon, Hex, Hidden Power, Hyper Beam, Hyper Voice, Night Shade, Psychic Noise, Psyshock, Shadow Ball, Signal Beam, Silver Wind, Snarl, Swift, Zap Cannon
- **Status (20):** Agility, Charge, Confide, Glare, Grudge, Guard Swap, Iron Defense, Metal Sound, Protect, Rest, Skill Swap, Sleep Talk, Snatch, Spite, Substitute, Swords Dance, Taunt, Thunder Wave, Torment, Trick Room

### Okina Matara

- **Tier:** Petmod
- **Types:** Normal / Dark
- **Abilities:** Four Seasons
- **Base Stats:** HP 85 / Atk 120 / Def 80 / SpA 130 / SpD 80 / Spe 85 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (14):** Comeuppance, Double Hit, Double-Edge, Earthquake, Facade, False Surrender, Feint Attack, Flare Blitz, Ice Spinner, Icicle Crash, Knock Off, Liquidation, Payback, Rock Slide
- **Special (18):** Bleakwind Storm, Blizzard, Dark Pulse, Echoed Voice, Fire Blast, Flash Cannon, Hex, Hidden Power, Hydro Pump, Hyper Beam, Power Gem, Sandsear Storm, Shadow Ball, Springtide Storm, Terrain Pulse, Tri Attack, Weather Ball, Wildbolt Storm
- **Status (13):** Confide, Gravity, Protect, Rain Dance, Rest, Sandstorm, Sleep Talk, Snowscape, Substitute, Sunny Day, Teleport, Torment, Work Up

### Okina Matara-Autumn

- **Tier:** Forme
- **Types:** Rock / Dark
- **Abilities:** Four Seasons
- **Base Stats:** HP 85 / Atk 120 / Def 80 / SpA 130 / SpD 80 / Spe 85 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Required Ability:** Four Seasons
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Okina Matara** (see above).

### Okina Matara-Spring

- **Tier:** Forme
- **Types:** Water / Dark
- **Abilities:** Four Seasons
- **Base Stats:** HP 85 / Atk 120 / Def 80 / SpA 130 / SpD 80 / Spe 85 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Required Ability:** Four Seasons
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Okina Matara** (see above).

### Okina Matara-Summer

- **Tier:** Forme
- **Types:** Fire / Dark
- **Abilities:** Four Seasons
- **Base Stats:** HP 85 / Atk 120 / Def 80 / SpA 130 / SpD 80 / Spe 85 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Required Ability:** Four Seasons
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Okina Matara** (see above).

### Okina Matara-Winter

- **Tier:** Forme
- **Types:** Ice / Dark
- **Abilities:** Four Seasons
- **Base Stats:** HP 85 / Atk 120 / Def 80 / SpA 130 / SpD 80 / Spe 85 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Required Ability:** Four Seasons
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Okina Matara** (see above).

### Parsee Mizuhashi

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Jealous / Aftermath (H)
- **Base Stats:** HP 93 / Atk 100 / Def 75 / SpA 92 / SpD 120 / Spe 56 (**BST 536**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 50
- **Physical (16):** Cut, Facade, Fire Punch, Foul Play, Frustration, Night Slash, Payback, Petal Blizzard, Punishment, Razor Leaf, Shadow Punch, Shadow Sneak, Slash, Spectral Thief, Sucker Punch, Waterfall
- **Special (14):** Bitter Malice, Burning Jealousy, Chilling Water, Dark Pulse, Hex, Hidden Power, Hyper Beam, Icy Wind, Magical Leaf, Petal Dance, Shadow Ball, Snarl, Venoshock, Water Pledge
- **Status (20):** Aqua Ring, Curse, Destiny Bond, Haze, Imprison, Mean Look, Memento, Metal Sound, Mist, Parting Shot, Protect, Quash, Recover, Rest, Sleep Talk, Snatch, Spite, Substitute, Topsy-Turvy, Toxic

### Patchouli Knowledge

- **Tier:** Petmod
- **Types:** Psychic
- **Abilities:** Neuroforce / Anemic (H)
- **Base Stats:** HP 73 / Atk 33 / Def 38 / SpA 140 / SpD 101 / Spe 95 (**BST 480**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 33
- **Physical (5):** Body Slam, Flail, Psycho Cut, Tackle, Zen Headbutt
- **Special (17):** Blue Flare, Confusion, Earth Power, Energy Ball, Extrasensory, Fire Pledge, Flash Cannon, Hidden Power, Hyper Beam, Mist Ball, Moongeist Beam, Psybeam, Psychic Noise, Surf, Swift, Terrain Pulse, Tri Attack
- **Status (11):** Ally Switch, Calm Mind, Confide, Haze, Imprison, Protect, Recover, Rest, Sleep Talk, Substitute, Trick Room

### Raiko Horikawa

- **Tier:** Petmod
- **Types:** Electric
- **Abilities:** Lightning Rod / Inner Focus / Pristine Beat (H)
- **Base Stats:** HP 105 / Atk 130 / Def 75 / SpA 130 / SpD 68 / Spe 40 (**BST 548**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (14):** Cross Chop, Dragon Rush, Drum Beating, Facade, Focus Punch, Mega Kick, Return, Rock Slide, Rock Tomb, Spark, Submission, Supercell Slam, Thunder Punch, Volt Tackle
- **Special (13):** Air Cutter, Boomburst, Discharge, Echoed Voice, Hurricane, Shock Wave, Sonic Boom, Thunder, Thunder Shock, Thunderbolt, Thunderclap, Uproar, Zap Cannon
- **Status (13):** Charge, Confide, Defog, Electric Terrain, Iron Defense, Perish Song, Protect, Rain Dance, Rest, Sleep Talk, Substitute, Thunder Wave, Work Up

### Ran Yakumo

- **Tier:** Petmod
- **Types:** Psychic
- **Abilities:** Download / Fluffy (H)
- **Base Stats:** HP 70 / Atk 115 / Def 75 / SpA 115 / SpD 75 / Spe 115 (**BST 565**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 63
- **Physical (19):** Beat Up, Bite, Brick Break, Crunch, Double-Edge, Extreme Speed, Facade, Focus Punch, Foul Play, Fury Swipes, Iron Tail, Psychic Fangs, Psycho Cut, Rapid Spin, Seismic Toss, Smart Strike, Spin Out, Tail Slap, U-turn
- **Special (21):** Aurora Beam, Blizzard, Dark Pulse, Final Gambit, Fire Blast, Flamethrower, Future Sight, Hyper Beam, Ice Beam, Incinerate, Psybeam, Psychic, Psyshock, Shadow Ball, Shock Wave, Snarl, Stored Power, Swift, Thunder, Thunderbolt, Tri Attack
- **Status (23):** Calm Mind, Disable, Endure, Healing Wish, Helping Hand, Light Screen, Lock-On, Magic Coat, Meditate, Power Swap, Protect, Rain Dance, Reflect, Rest, Safeguard, Skill Swap, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Taunt, Teleport, Wide Guard

### Reimu Hakurei

- **Tier:** Petmod
- **Types:** Flying / Fighting
- **Abilities:** Cloud Nine / Justified / Purifying Salt (H)
- **Base Stats:** HP 90 / Atk 100 / Def 70 / SpA 115 / SpD 125 / Spe 60 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (19):** Acrobatics, Aerial Ace, Bind, Brick Break, Close Combat, Cross Chop, Double-Edge, Facade, Fly, Focus Punch, Force Palm, Petal Blizzard, Quick Attack, Shadow Punch, Spirit Break, Spirit Shackle, Submission, Thunderous Kick, Zen Headbutt
- **Special (12):** Air Slash, Aura Sphere, Dazzling Gleam, Dream Seal, Focus Blast, Grass Pledge, Gust, Magical Leaf, Petal Dance, Springtide Storm, Stored Power, Tri Attack
- **Status (18):** Agility, Barrier, Calm Mind, Defog, Grassy Terrain, Light Screen, Meditate, Protect, Recover, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Thunder Wave, Whirlwind, Wide Guard

### Reisen Inaba

- **Tier:** Petmod
- **Types:** Psychic / Electric
- **Abilities:** Unnerve / Psychic Surge (H)
- **Base Stats:** HP 76 / Atk 94 / Def 70 / SpA 100 / SpD 80 / Spe 120 (**BST 540**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (12):** Brick Break, Double-Edge, Facade, Feint, Jump Kick, Last Resort, Mega Kick, Quick Attack, Spark, Supercell Slam, Thunder Punch, Wild Charge
- **Special (16):** Confusion, Freezing Glare, Future Sight, Heat Wave, Hyper Beam, Hyper Voice, Lunatic Bullet, Overdrive, Psybeam, Psychic Noise, Shock Wave, Signal Beam, Swift, Thunder Shock, Vacuum Wave, Volt Switch
- **Status (20):** Acupressure, Agility, Charge, Confide, Confuse Ray, Disable, Eerie Impulse, Electric Terrain, Encore, Endure, Glare, Mean Look, Protect, Psychic Terrain, Rest, Sleep Talk, Substitute, Thunder Wave, Trick, Yawn

### Remilia Scarlet

- **Tier:** Petmod
- **Types:** Dark / Flying
- **Abilities:** Vampirism
- **Base Stats:** HP 50 / Atk 125 / Def 98 / SpA 111 / SpD 98 / Spe 113 (**BST 595**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 57
- **Physical (17):** Acrobatics, Aerial Ace, Bite, Brave Bird, Brutal Swing, Crunch, Dual Wingbeat, Facade, Fire Fang, Fly, Ice Fang, Icicle Spear, Leech Life, Psychic Fangs, Quick Attack, Sucker Punch, Throat Chop
- **Special (20):** Air Cutter, Air Slash, Blood Moon, Dark Pulse, Draining Kiss, Extrasensory, Fire Blast, Giga Drain, Gust, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Mega Drain, Mystical Fire, Night Daze, Psychic, Shadow Ball, Snarl, Wring Out
- **Status (20):** Agility, Defog, Destiny Bond, Focus Energy, Hone Claws, Moonlight, Nasty Plot, Protect, Quick Guard, Rest, Screech, Sleep Talk, Snowscape, Strength Sap, Substitute, Swagger, Tailwind, Taunt, Toxic, Whirlwind

### Rin Kaenbyou

- **Tier:** Petmod
- **Types:** Fire / Ghost
- **Abilities:** Infiltrator / Unburden (H)
- **Base Stats:** HP 61 / Atk 72 / Def 55 / SpA 114 / SpD 65 / Spe 128 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 52
- **Physical (17):** Astonish, Bite, Crunch, Facade, Fake Out, Feint, Fire Punch, Flame Wheel, Flare Blitz, Play Rough, Pounce, Pursuit, Rapid Spin, Shadow Claw, Slash, Thunder Fang, Zen Headbutt
- **Special (16):** Dark Pulse, Ember, Fire Blast, Fire Pledge, Fire Spin, Flame Burst, Flamethrower, Hex, Hyper Beam, Ominous Wind, Overheat, Psybeam, Psychic, Round, Shadow Ball, Tri Attack
- **Status (19):** Agility, Baton Pass, Copycat, Curse, Fake Tears, Grudge, Perish Song, Protect, Rest, Screech, Skill Swap, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Taunt, Will-O-Wisp, Yawn

### Ringo

- **Tier:** Petmod
- **Types:** Grass
- **Abilities:** Cheek Pouch / Dango Influence (H)
- **Base Stats:** HP 87 / Atk 120 / Def 72 / SpA 66 / SpD 93 / Spe 77 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (17):** Acrobatics, Bounce, Brick Break, Double-Edge, Facade, Giga Impact, Knock Off, Leaf Blade, Natural Gift, Power Trip, Rapid Spin, Razor Leaf, Supercell Slam, Superpower, Thunder Punch, Trailblaze, Wood Hammer
- **Special (10):** Absorb, Chilling Water, Dark Pulse, Energy Ball, Giga Drain, Icy Wind, Mega Drain, Moonblast, Round, Terrain Pulse
- **Status (18):** Amnesia, Bulk Up, Confide, Grassy Terrain, Haze, Helping Hand, Leech Seed, Light Screen, Moonlight, Protect, Recycle, Rest, Skill Swap, Sleep Talk, Stuff Cheeks, Substitute, Worry Seed, Yawn

### Rumia

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Levitate / Dark Aura / Dark Border (H)
- **Base Stats:** HP 75 / Atk 108 / Def 116 / SpA 60 / SpD 95 / Spe 78 (**BST 532**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 42
- **Physical (19):** Acrobatics, Bind, Bite, Crunch, Double-Edge, Fly, Focus Punch, Force Palm, Hyper Fang, Ice Fang, Iron Head, Jaw Lock, Knock Off, Payback, Phantom Force, Play Rough, Pursuit, Shadow Claw, Superpower
- **Special (11):** Air Slash, Dark Pulse, Hex, Hidden Power, Hyper Beam, Icy Wind, Moonblast, Moongeist Beam, Night Daze, Ominous Wind, Shadow Ball
- **Status (12):** Bulk Up, Helping Hand, Mean Look, Mist, Moonlight, Protect, Rain Dance, Reflect, Rest, Sleep Talk, Substitute, Whirlwind

### Sagume Kishin

- **Tier:** Petmod
- **Types:** Poison / Flying
- **Abilities:** Contrary / Inner Focus / Mind's Eye (H)
- **Base Stats:** HP 90 / Atk 90 / Def 69 / SpA 90 / SpD 125 / Spe 81 (**BST 545**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (18):** Acrobatics, Comet Punch, Comeuppance, Cross Poison, Double-Edge, Dual Wingbeat, Facade, Fake Out, Fly, Last Resort, Poison Jab, Quick Attack, Return, Shadow Claw, Spirit Break, Steel Wing, U-turn, Wing Attack
- **Special (19):** Acid Spray, Air Cutter, Air Slash, Aura Sphere, Boomburst, Echoed Voice, Flash Cannon, Future Sight, Hurricane, Hyper Beam, Hyper Voice, Night Shade, Oblivion Wing, Round, Sludge, Sludge Wave, Swift, Vacuum Wave, Venoshock
- **Status (23):** Agility, Confide, Corrosive Gas, Curse, Defog, Disable, Focus Energy, Moonlight, Parting Shot, Perish Song, Poison Gas, Protect, Rest, Roost, Skill Swap, Sleep Talk, Stealth Rock, Substitute, Tailwind, Topsy-Turvy, Toxic, Trick, Trick Room

### Saki Kurokuma

- **Tier:** Petmod
- **Types:** Fighting / Flying
- **Abilities:** Limber / No Guard / Beast Boost (H)
- **Base Stats:** HP 70 / Atk 140 / Def 87 / SpA 85 / SpD 49 / Spe 97 (**BST 528**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (20):** Aerial Ace, Blaze Kick, Brick Break, Facade, Giga Impact, High Horsepower, High Jump Kick, Jump Kick, Low Sweep, Mega Kick, Meteor Assault, Night Slash, Revenge, Rock Wrecker, Rolling Kick, Sky Uppercut, Submission, Sucker Punch, Superpower, Thunderous Kick
- **Special (8):** Air Cutter, Air Slash, Dark Pulse, Focus Blast, Gust, Hurricane, Snarl, Swift
- **Status (13):** Agility, Bulk Up, Coaching, Feather Dance, Focus Energy, Protect, Quick Guard, Rest, Roost, Sleep Talk, Substitute, Sunny Day, Tailwind

### Sakuya Izayoi

- **Tier:** Petmod
- **Types:** Steel
- **Abilities:** Own Tempo / Insomnia / Maid's Trick (H)
- **Base Stats:** HP 100 / Atk 95 / Def 110 / SpA 85 / SpD 95 / Spe 80 (**BST 565**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (20):** Bitter Blade, Breaking Swipe, Brick Break, Bullet Punch, Extreme Speed, Facade, Fake Out, Feint, Feint Attack, Iron Head, Knock Off, Kowtow Cleave, Metal Claw, Night Slash, Psycho Cut, Quick Attack, Self-Destruct, Shadow Claw, Silver Dagger, Smart Strike
- **Special (10):** Dark Pulse, Extrasensory, Flash Cannon, Mirror Shot, Mystical Fire, Psybeam, Psychic, Psyshock, Shock Wave, Thunderbolt
- **Status (18):** After You, Agility, Detect, Laser Focus, Life Dew, Protect, Quick Guard, Rest, Safeguard, Sandstorm, Sleep Talk, Spikes, Substitute, Swords Dance, Teleport, Thunder Wave, Tidy Up, Trick Room

### Sanae Kochiya

- **Tier:** Petmod
- **Types:** Flying / Water
- **Abilities:** Drizzle / Serene Grace (H)
- **Base Stats:** HP 80 / Atk 70 / Def 80 / SpA 95 / SpD 90 / Spe 75 (**BST 490**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 51
- **Physical (10):** Acrobatics, Facade, Flail, Fly, Liquidation, Psycho Cut, Return, Spirit Break, Trailblaze, Waterfall
- **Special (22):** Air Cutter, Air Slash, Bubble Beam, Chilling Water, Dazzling Gleam, Energy Ball, Future Sight, Gust, Hurricane, Psybeam, Psychic, Shock Wave, Surf, Swift, Thunder, Thunderbolt, Tri Attack, Water Gun, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (19):** Acupressure, Agility, Aqua Ring, Calm Mind, Heal Bell, Healing Wish, Helping Hand, Light Screen, Nature Power, Protect, Psych Up, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Wide Guard, Wish

### Sannyo Komakusa

- **Tier:** Petmod
- **Types:** Fire / Dragon
- **Abilities:** White Smoke / Black Smoke (H)
- **Base Stats:** HP 84 / Atk 60 / Def 70 / SpA 105 / SpD 122 / Spe 75 (**BST 516**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 48
- **Physical (9):** Breaking Swipe, Dragon Claw, Facade, Feint Attack, Fire Punch, Flame Charge, Flare Blitz, Mega Punch, Poison Jab
- **Special (20):** Clear Smog, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Incinerate, Inferno, Misty Explosion, Nerve Poison, Overheat, Scorching Sands, Smog, Snarl, Swift, Twister
- **Status (19):** Aromatic Mist, Corrosive Gas, Dragon Cheer, Haze, Helping Hand, Light Screen, Mist, Misty Terrain, Poison Gas, Protect, Recover, Rest, Sleep Talk, Smokescreen, Snatch, Substitute, Sunny Day, Trick, Will-O-Wisp

### Satono Nishida

- **Tier:** Petmod
- **Types:** Fighting
- **Abilities:** Dancer / Wandering Spirit (H)
- **Base Stats:** HP 70 / Atk 110 / Def 65 / SpA 95 / SpD 65 / Spe 110 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 39
- **Physical (20):** Acrobatics, Brick Break, Dancing Blow, Drain Punch, Facade, Feint, Feint Attack, First Impression, Focus Punch, Giga Impact, High Jump Kick, Mach Punch, Retaliate, Return, Reversal, Shadow Punch, Shadow Sneak, Spirit Break, Throat Chop, U-turn
- **Special (8):** Extrasensory, Fiery Dance, Focus Blast, Hyper Beam, Petal Dance, Psychic, Shadow Ball, Uproar
- **Status (11):** Confuse Ray, Destiny Bond, Encore, Helping Hand, Protect, Quick Guard, Rest, Sleep Talk, Substitute, Teeter Dance, Work Up

### Satori Komeiji

- **Tier:** Petmod
- **Types:** Psychic
- **Abilities:** Trace / Insomnia / Recollection (H)
- **Base Stats:** HP 60 / Atk 100 / Def 100 / SpA 100 / SpD 100 / Spe 100 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 39
- **Physical (8):** Brick Break, Cut, Facade, Heart Stamp, Psycho Cut, Quick Attack, Return, Shadow Claw
- **Special (13):** Chilling Water, Confusion, Dream Eater, Extrasensory, Future Sight, Night Shade, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Signal Beam, Swift
- **Status (18):** Amnesia, Barrier, Confide, Mimic, Mind Reader, Nightmare, Pain Split, Play Nice, Protect, Psych Up, Psychic Terrain, Psycho Shift, Rest, Safeguard, Sleep Talk, Substitute, Trick, Work Up

### Seiga Kaku

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Infiltrator / Limber (H)
- **Base Stats:** HP 66 / Atk 74 / Def 70 / SpA 130 / SpD 80 / Spe 120 (**BST 540**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (11):** Feint Attack, Foul Play, Frustration, Knock Off, Night Slash, Psycho Cut, Secret Power, Shadow Punch, Shadow Sneak, Sucker Punch, U-turn
- **Special (14):** Blizzard, Dark Pulse, Fire Blast, Flamethrower, Hyper Beam, Hyperspace Hole, Ice Beam, Psybeam, Shadow Ball, Snarl, Swift, Thunder, Thunderbolt, Tri Attack
- **Status (15):** Agility, Confuse Ray, Encore, Healing Wish, Mean Look, Nasty Plot, Protect, Rest, Revival Blessing, Sleep Talk, Substitute, Taunt, Torment, Trick, Trick Room

### Seija Kijin

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Contrary
- **Base Stats:** HP 75 / Atk 110 / Def 60 / SpA 75 / SpD 95 / Spe 110 (**BST 525**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (20):** Beat Up, Close Combat, Counter, False Surrender, Feint Attack, Fire Punch, Hammer Arm, Horn Attack, Iron Head, Knock Off, Mega Kick, Megahorn, Payback, Smart Strike, Sucker Punch, Thief, Throat Chop, Thunder Punch, Triple Arrows, U-turn
- **Special (8):** Dark Pulse, Dazzling Gleam, Expanding Force, Fire Blast, Hyper Beam, Overheat, Psychic, Swift
- **Status (18):** Agility, Ally Switch, Confide, Follow Me, Heart Swap, Perish Song, Protect, Rest, Skill Swap, Sleep Talk, Snatch, Substitute, Swords Dance, Taunt, Teleport, Topsy-Turvy, Torment, Wish

### Seiran

- **Tier:** Petmod
- **Types:** Steel / Psychic
- **Abilities:** Guts / Synchronize / Sniper (H)
- **Base Stats:** HP 70 / Atk 100 / Def 45 / SpA 110 / SpD 55 / Spe 120 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (14):** Bounce, Bullet Punch, Bullet Seed, Covet, Facade, Hammer Arm, Metal Claw, Meteor Mash, Psycho Cut, Quick Attack, Return, Steel Roller, Steel Wing, Wood Hammer
- **Special (17):** Air Slash, Echoed Voice, Electroweb, Esper Wing, Expanding Force, Flash Cannon, Hyper Voice, Lunatic Bullet, Mirror Shot, Psybeam, Psychic, Psychic Noise, Shock Wave, Steel Beam, Synchronoise, Thunderbolt, Uproar
- **Status (18):** Confide, Cosmic Power, Focus Energy, Helping Hand, Imprison, Metal Sound, Protect, Psychic Terrain, Rain Dance, Rest, Skill Swap, Sleep Talk, Speed Swap, Substitute, Sunny Day, Tailwind, Teleport, Trick Room

### Sekibanki

- **Tier:** Petmod
- **Types:** Ghost
- **Abilities:** Intimidate / Unnerve (H)
- **Base Stats:** HP 70 / Atk 57 / Def 87 / SpA 133 / SpD 50 / Spe 88 (**BST 485**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (14):** Beat Up, Double-Edge, Facade, Fake Out, Feint, Fury Attack, Mega Punch, Night Slash, Phantom Force, Shadow Claw, Shadow Sneak, Sucker Punch, Temper Flare, Thief
- **Special (12):** Clear Smog, Dark Pulse, Fire Blast, Hex, Hyper Beam, Mind Blown, Mystical Fire, Night Shade, Psybeam, Shadow Ball, Swift, Twin Beam
- **Status (16):** Agility, Confuse Ray, Curse, Destiny Bond, Helping Hand, Pain Split, Parting Shot, Protect, Rest, Sleep Talk, Smokescreen, Snatch, Spite, Substitute, Taunt, Will-O-Wisp

### Shinmyoumaru Sukuna

- **Tier:** Petmod
- **Types:** Steel / Fairy
- **Abilities:** Grow Bigger
- **Base Stats:** HP 20 / Atk 105 / Def 130 / SpA 35 / SpD 170 / Spe 90 (**BST 550**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 42
- **Physical (23):** Behemoth Blade, Comet Punch, Double-Edge, Force Palm, Gigaton Hammer, Hammer Arm, Ice Hammer, Ice Spinner, Iron Head, Metal Claw, Meteor Mash, Play Rough, Psycho Cut, Quick Attack, Retaliate, Return, Sacred Sword, Spirit Break, Steel Roller, Superpower, Upper Hand, Waterfall, Zen Headbutt
- **Special (10):** Dazzling Gleam, Draining Kiss, Energy Ball, Fairy Wind, Flash Cannon, Focus Blast, Mirror Shot, Psychic, Steel Beam, Swift
- **Status (9):** Confide, Disable, Meditate, Protect, Rest, Sleep Talk, Spikes, Substitute, Wish

### Shion Yorigami

- **Tier:** Petmod
- **Types:** Poison / Ghost
- **Abilities:** Cursed Body / Poison Touch (H)
- **Base Stats:** HP 100 / Atk 60 / Def 77 / SpA 130 / SpD 88 / Spe 75 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (13):** Covet, Cross Poison, Facade, Frustration, Knock Off, Phantom Force, Poison Jab, Poltergeist, Shadow Punch, Shadow Sneak, Sucker Punch, Thief, U-turn
- **Special (19):** Acid Spray, Clear Smog, Dark Pulse, Draining Kiss, Fire Blast, Flash Cannon, Hex, Incinerate, Malignant Chain, Night Shade, Psychic Noise, Ruination, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Swift, Terrain Pulse, Venoshock
- **Status (15):** Calm Mind, Confide, Corrosive Gas, Guard Swap, Protect, Recover, Rest, Skill Swap, Sleep Talk, Snatch, Substitute, Taunt, Toxic, Toxic Spikes, Venom Drench

### Shizuha Aki

- **Tier:** Petmod
- **Types:** Grass
- **Abilities:** Wind Rider / Leaf Guard (H)
- **Base Stats:** HP 63 / Atk 125 / Def 50 / SpA 135 / SpD 40 / Spe 117 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (16):** Frustration, Grassy Glide, Grav Apple, High Jump Kick, Ice Punch, Jump Kick, Knock Off, Leafage, Mega Kick, Petal Blizzard, Poison Jab, Razor Leaf, Shadow Claw, Sucker Punch, Thunder Punch, U-turn
- **Special (19):** Absorb, Air Cutter, Bleakwind Storm, Clear Smog, Energy Ball, Extrasensory, Giga Drain, Grass Pledge, Heat Wave, Hurricane, Hyper Beam, Icy Wind, Incinerate, Leaf Storm, Leaf Tornado, Magical Leaf, Razor Wind, Swift, Venoshock
- **Status (14):** After You, Agility, Corrosive Gas, Leech Seed, Poison Powder, Protect, Recycle, Rest, Sleep Talk, Stun Spore, Substitute, Synthesis, Tailwind, Toxic

### Shou Toramaru

- **Tier:** Petmod
- **Types:** Fairy / Electric
- **Abilities:** Pressure / Illuminate (H)
- **Base Stats:** HP 100 / Atk 110 / Def 61 / SpA 110 / SpD 79 / Spe 95 (**BST 555**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (14):** Brick Break, Facade, Ice Fang, Psychic Fangs, Quick Attack, Return, Slash, Spirit Break, Super Fang, Thunder Fang, Thunder Punch, Wild Charge, Zen Headbutt, Zing Zap
- **Special (13):** Aura Sphere, Aurora Beam, Charge Beam, Dazzling Gleam, Discharge, Fairy Wind, Swift, Thunder, Thunderbolt, Tri Attack, Vacuum Wave, Volt Switch, Zap Cannon
- **Status (15):** Agility, Charge, Confide, Electric Terrain, Growl, Leer, Misty Terrain, Protect, Psychic Terrain, Purify, Rest, Sleep Talk, Substitute, Swords Dance, Thunder Wave

### Soga no Tojiko

- **Tier:** Petmod
- **Types:** Electric / Ghost
- **Abilities:** Static / Levitate (H)
- **Base Stats:** HP 81 / Atk 70 / Def 73 / SpA 116 / SpD 50 / Spe 125 (**BST 515**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 48
- **Physical (14):** Astonish, Double-Edge, Facade, Feint Attack, Last Resort, Poltergeist, Quick Attack, Retaliate, Spark, Spirit Shackle, Take Down, Wild Charge, Zen Headbutt, Zing Zap
- **Special (17):** Dark Pulse, Disarming Voice, Discharge, Echoed Voice, Hex, Hyper Voice, Night Shade, Psychic Noise, Shadow Ball, Shock Wave, Snarl, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Zap Cannon
- **Status (17):** Agility, Calm Mind, Charge, Confuse Ray, Destiny Bond, Detect, Electric Terrain, Memento, Pain Split, Protect, Rest, Screech, Sleep Talk, Spite, Substitute, Taunt, Thunder Wave

### Son Biten

- **Tier:** Petmod
- **Types:** Fighting
- **Abilities:** Inner Focus / Magic Guard (H)
- **Base Stats:** HP 83 / Atk 85 / Def 60 / SpA 127 / SpD 60 / Spe 105 (**BST 520**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (17):** Acrobatics, Blaze Kick, Bounce, Brick Break, Circle Throw, Close Combat, Fire Punch, Focus Punch, Force Palm, High Jump Kick, Jump Kick, Low Sweep, Mach Punch, Metal Claw, Submission, Thunder Punch, Upper Hand
- **Special (11):** Air Cutter, Aura Sphere, Bleakwind Storm, Extrasensory, Flash Cannon, Focus Blast, Gust, Psychic Noise, Tri Attack, Vacuum Wave, Weather Ball
- **Status (17):** Acupressure, Agility, Calm Mind, Coaching, Confide, Detect, Focus Energy, Magic Coat, Protect, Quash, Quick Guard, Reflect, Rest, Sleep Talk, Snatch, Substitute, Yawn

### Star Sapphire

- **Tier:** Petmod
- **Types:** Psychic / Fairy
- **Abilities:** Telepathy / Pixilate (H)
- **Base Stats:** HP 65 / Atk 55 / Def 120 / SpA 95 / SpD 90 / Spe 75 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (8):** Comet Punch, Double-Edge, Facade, Fake Out, Play Rough, Psycho Cut, Return, U-turn
- **Special (15):** Air Slash, Alluring Voice, Aura Sphere, Echoed Voice, Expanding Force, Hyper Voice, Misty Explosion, Psybeam, Psychic, Psychic Noise, Psyshock, Stored Power, Swift, Tera Starstorm, Water Pulse
- **Status (18):** Charm, Cosmic Power, Detect, Helping Hand, Misty Terrain, Nature Power, Protect, Psychic Terrain, Rest, Skill Swap, Sleep Talk, Speed Swap, Substitute, Teleport, Trick, Wide Guard, Wish, Work Up

### Suika Ibuki

- **Tier:** Petmod
- **Types:** Ground / Fighting
- **Abilities:** Misty Surge / Demon Parade (H)
- **Base Stats:** HP 67 / Atk 136 / Def 117 / SpA 117 / SpD 85 / Spe 78 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 63
- **Physical (31):** Brick Break, Bulldoze, Circle Throw, Close Combat, Counter, Cross Chop, Double Hit, Drain Punch, Earthquake, Facade, Fire Punch, Flare Blitz, Focus Punch, Giga Impact, Horn Attack, Magnitude, Megahorn, Play Rough, Return, Revenge, Reversal, Rock Slide, Rock Throw, Rock Tomb, Seismic Toss, Smack Down, Stomping Tantrum, Stone Edge, Strength, Upper Hand, Vise Grip
- **Special (17):** Ancient Power, Aura Sphere, Earth Power, Fairy Wind, Fire Spin, Flamethrower, Focus Blast, Hidden Power, Hyper Beam, Hyper Voice, Infernal Parade, Lava Plume, Misty Explosion, Mud Bomb, Scorching Sands, Terrain Pulse, Wring Out
- **Status (15):** Bulk Up, Calm Mind, Curse, Drink Up, Endure, Focus Energy, Gravity, Misty Terrain, Protect, Rest, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Will-O-Wisp

### Sumireko Usami

- **Tier:** Petmod
- **Types:** Psychic
- **Abilities:** Levitate / Comatose (H)
- **Base Stats:** HP 65 / Atk 62 / Def 76 / SpA 130 / SpD 69 / Spe 110 (**BST 512**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 44
- **Physical (9):** Acrobatics, Covet, Facade, Fly, Heart Stamp, Psycho Cut, Quick Attack, Return, U-turn
- **Special (20):** Blizzard, Confusion, Dream Eater, Expanding Force, Extrasensory, Focus Blast, Future Sight, Ice Beam, Icy Wind, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Psystrike, Shadow Ball, Signal Beam, Snore, Stored Power, Tri Attack
- **Status (15):** Agility, Barrier, Calm Mind, Confide, Light Screen, Miracle Eye, Protect, Psychic Terrain, Reflect, Rest, Role Play, Sleep Talk, Substitute, Taunt, Teleport

### Sunny Milk

- **Tier:** Petmod
- **Types:** Fire / Fairy
- **Abilities:** Solar Power / Dazzling (H)
- **Base Stats:** HP 65 / Atk 125 / Def 80 / SpA 85 / SpD 40 / Spe 105 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 49
- **Physical (12):** Acrobatics, Double-Edge, Facade, Fire Punch, Flame Charge, Flare Blitz, Play Rough, Quick Attack, Return, Solar Blade, Sucker Punch, U-turn
- **Special (20):** Air Slash, Dazzling Gleam, Disarming Voice, Ember, Energy Ball, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Hyper Voice, Incinerate, Inferno, Mirror Coat, Mirror Shot, Overheat, Photon Geyser, Solar Beam, Stored Power, Uproar, Weather Ball
- **Status (17):** Agility, Charm, Defog, Encore, Helping Hand, Light Screen, Misty Terrain, Morning Sun, Protect, Reflect, Rest, Sleep Talk, Substitute, Sunny Day, Teleport, Will-O-Wisp, Work Up

### Suwako Moriya

- **Tier:** Petmod
- **Types:** Water / Ground
- **Abilities:** Earth Eater / Hydration (H)
- **Base Stats:** HP 85 / Atk 115 / Def 70 / SpA 115 / SpD 120 / Spe 65 (**BST 570**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 40
- **Physical (12):** Aqua Jet, Bounce, Dig, Earthquake, Gear Grind, Gunk Shot, Land's Wrath, Liquidation, Rock Slide, Rock Tomb, U-turn, Waterfall
- **Special (15):** Ancient Power, Brine, Bubble, Bubble Beam, Earth Power, Hex, Hydro Pump, Lava Plume, Mud Shot, Mud-Slap, Muddy Water, Scald, Shadow Ball, Sludge Bomb, Surf
- **Status (13):** Calm Mind, Curse, Mud Sport, Nature Power, Protect, Rain Dance, Rest, Sleep Talk, Stealth Rock, Substitute, Toxic, Water Sport, Yawn

### Takane Yamashiro

- **Tier:** Petmod
- **Types:** Grass / Water
- **Abilities:** Pickpocket / Overcoat / Grass Pelt (H)
- **Base Stats:** HP 90 / Atk 58 / Def 102 / SpA 100 / SpD 90 / Spe 70 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (15):** Covet, Cut, Double-Edge, Facade, Knock Off, Leafage, Pounce, Razor Leaf, Seed Bomb, Shadow Punch, Sucker Punch, Thief, U-turn, Waterfall, Wood Hammer
- **Special (13):** Absorb, Chilling Water, Echoed Voice, Energy Ball, Frenzy Plant, Giga Drain, Leaf Storm, Magical Leaf, Mega Drain, Muddy Water, Shadow Ball, Surf, Terrain Pulse
- **Status (17):** Camouflage, Embargo, Flatter, Grassy Terrain, Helping Hand, Leech Seed, Protect, Rain Dance, Refresh, Rest, Sleep Talk, Substitute, Sunny Day, Supersonic, Switcheroo, Synthesis, Taunt

### Tenshi Hinanawi

- **Tier:** Petmod
- **Types:** Ground / Rock
- **Abilities:** Sword of Hisou
- **Base Stats:** HP 105 / Atk 115 / Def 140 / SpA 67 / SpD 60 / Spe 65 (**BST 552**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 51
- **Physical (20):** Aerial Ace, Bulldoze, Drain Punch, Drill Run, Earthquake, Magnitude, Mighty Cleave, Power-Up Punch, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rock Wrecker, Sacred Sword, Sky Attack, Slash, Smack Down, Stone Edge, Temper Flare, Wild Charge
- **Special (11):** Air Cutter, Air Slash, Ancient Power, Earth Power, Extrasensory, Hurricane, Hyper Beam, Luster Purge, Meteor Beam, Power Gem, Scorching Sands
- **Status (20):** Acupressure, Defog, Focus Energy, Haze, Lucky Chant, Misty Terrain, Morning Sun, Protect, Rain Dance, Rest, Rock Polish, Sandstorm, Sleep Talk, Snowscape, Stealth Rock, Substitute, Sunny Day, Swords Dance, Taunt, Whirlwind

### Tewi Inaba

- **Tier:** Petmod
- **Types:** Normal / Fairy
- **Abilities:** Huge Power / Super Luck / Prankster (H)
- **Base Stats:** HP 70 / Atk 40 / Def 60 / SpA 80 / SpD 95 / Spe 105 (**BST 450**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (20):** Bounce, Covet, Double-Edge, Facade, Fake Out, Feint, Feint Attack, Focus Punch, Grassy Glide, Hammer Arm, Last Resort, Mega Punch, Play Rough, Pounce, Quick Attack, Retaliate, Return, Sucker Punch, Thief, Wood Hammer
- **Special (11):** Dazzling Gleam, Disarming Voice, Draining Kiss, Grass Pledge, Hex, Magical Leaf, Moonblast, Round, Swift, Trump Card, Wring Out
- **Status (23):** Agility, Baby-Doll Eyes, Charm, Crafty Shield, Embargo, Encore, Fake Tears, Lucky Chant, Me First, Moonlight, Nasty Plot, Protect, Quick Guard, Rest, Role Play, Sleep Talk, Snatch, Spikes, Substitute, Taunt, Tearful Look, Thunder Wave, Torment

### Toyosatomimi no Miko

- **Tier:** Petmod
- **Types:** Fighting / Fairy
- **Abilities:** Telepathy / Soundproof (H)
- **Base Stats:** HP 80 / Atk 110 / Def 55 / SpA 126 / SpD 112 / Spe 102 (**BST 585**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 51
- **Physical (22):** Brick Break, Circle Throw, Close Combat, Counter, Double-Edge, Dynamic Punch, Focus Punch, Force Palm, Giga Impact, Iron Head, Mach Punch, Psycho Cut, Quick Attack, Rapid Spin, Sacred Sword, Shadow Claw, Slash, Smart Strike, Spirit Break, Thunder Punch, Upper Hand, Wild Charge
- **Special (16):** Alluring Voice, Aura Sphere, Dazzling Gleam, Disarming Voice, Discharge, Echoed Voice, Focus Blast, Hyper Beam, Hyper Voice, Psychic Noise, Shadow Ball, Shock Wave, Swift, Thunder, Thunderbolt, Trump Card
- **Status (13):** Agility, Bulk Up, Confide, Detect, Morning Sun, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Swords Dance, Thunder Wave, Trick

### Tsukasa Kudamaki

- **Tier:** Petmod
- **Types:** Ghost / Normal
- **Abilities:** Technician / Infiltrator / Prankster (H)
- **Base Stats:** HP 81 / Atk 75 / Def 42 / SpA 104 / SpD 70 / Spe 118 (**BST 490**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 52
- **Physical (15):** Comet Punch, Double Hit, Double-Edge, Facade, Fake Out, Feint Attack, Flame Charge, Frustration, Heart Stamp, Ice Punch, Knock Off, Phantom Force, Poltergeist, Psycho Cut, Shadow Sneak
- **Special (15):** Blizzard, Dark Pulse, Flamethrower, Hex, Icy Wind, Incinerate, Night Daze, Night Shade, Ominous Wind, Psychic, Rising Voltage, Shadow Ball, Swift, Terrain Pulse, Tri Attack
- **Status (22):** Aurora Veil, Baton Pass, Confide, Confuse Ray, Curse, Fake Tears, Haze, Helping Hand, Magic Room, Pain Split, Protect, Quash, Rest, Sleep Talk, Snowscape, Spite, Substitute, Switcheroo, Taunt, Tearful Look, Torment, Will-O-Wisp

### Ubame Chirizuka

- **Tier:** Petmod
- **Types:** Ground
- **Abilities:** Sand Force / Mold Breaker (H)
- **Base Stats:** HP 72 / Atk 110 / Def 103 / SpA 95 / SpD 70 / Spe 110 (**BST 560**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (25):** Brick Break, Bulldoze, Close Combat, Comet Punch, Cross Chop, Double-Edge, Dust Upheaval, Earthquake, Facade, Giga Impact, Headlong Rush, Land's Wrath, Magnitude, Mega Punch, Night Slash, Rock Blast, Rock Slide, Rock Wrecker, Smack Down, Stone Edge, Submission, Throat Chop, U-turn, Waterfall, Zen Headbutt
- **Special (12):** Ancient Power, Dazzling Gleam, Earth Power, Extrasensory, Hyper Beam, Meteor Beam, Mud Shot, Power Gem, Shadow Ball, Swift, Uproar, Wring Out
- **Status (9):** Bulk Up, Confide, Protect, Quick Guard, Rest, Sandstorm, Sleep Talk, Stealth Rock, Substitute

### Urumi Ushizaki

- **Tier:** Petmod
- **Types:** Water / Rock
- **Abilities:** Torrent / Pressure / Heavy Stone (H)
- **Base Stats:** HP 98 / Atk 104 / Def 82 / SpA 71 / SpD 60 / Spe 60 (**BST 475**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (16):** Body Press, Dive, Double-Edge, Earthquake, Facade, Flip Turn, Horn Attack, Liquidation, Megahorn, Night Slash, Payback, Return, Rock Tomb, Smack Down, Stomping Tantrum, Stone Edge
- **Special (11):** Ancient Power, Chilling Water, Dark Pulse, Hydro Cannon, Hydro Pump, Hyper Beam, Mud Shot, Surf, Water Pulse, Weather Ball, Whirlpool
- **Status (14):** Curse, Gravity, Milk Drink, Protect, Psychic Terrain, Rain Dance, Reflect, Rest, Roar, Sleep Talk, Soak, Stealth Rock, Substitute, Trick Room

### Utsuho Reiuji

- **Tier:** Petmod
- **Types:** Fire / Flying
- **Abilities:** Klutz
- **Base Stats:** HP 100 / Atk 140 / Def 90 / SpA 155 / SpD 95 / Spe 100 (**BST 680**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 54
- **Physical (21):** Aerial Ace, Blaze Kick, Brave Bird, Brick Break, Dual Wingbeat, Explosion, Facade, Fire Punch, Flame Charge, Flare Blitz, Fling, Fly, Fusion Bolt, Giga Impact, Jump Kick, Quick Attack, Spark, Steel Wing, Sunsteel Strike, Supercell Slam, Thunder Punch
- **Special (22):** Air Cutter, Air Slash, Blast Burn, Clear Smog, Dazzling Gleam, Discharge, Ember, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Fusion Flare, Heat Wave, Hyper Beam, Incinerate, Lava Plume, Mirror Shot, Overheat, Shock Wave, Solar Beam, Steel Beam, Vacuum Wave
- **Status (11):** Agility, Charge, Protect, Rest, Roost, Sleep Talk, Substitute, Sunny Day, Tailwind, Taunt, Thunder Wave

### VIVIT

- **Tier:** Petmod
- **Types:** Steel / Electric
- **Abilities:** Cactus Drive
- **Base Stats:** HP 60 / Atk 110 / Def 90 / SpA 110 / SpD 90 / Spe 120 (**BST 580**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 60
- **Physical (22):** Bullet Punch, Bullet Seed, Comet Punch, Cut, Double Shock, Double-Edge, Facade, Fire Punch, Fly, Missile, Needle Arm, Pin Missile, Power Whip, Return, Self-Destruct, Sky Attack, Smart Strike, Steel Roller, Thunder Punch, U-turn, Wild Charge, Wing Attack
- **Special (20):** Dazzling Gleam, Discharge, Electroweb, Energy Ball, Flash Cannon, Hyper Beam, Mirror Shot, Overheat, Razor Wind, Shock Wave, Solar Beam, Steel Beam, Swift, Terrain Pulse, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Volt Switch, Zap Cannon
- **Status (18):** Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Grassy Terrain, Growth, Helping Hand, Metal Sound, Protect, Rest, Sandstorm, Sleep Talk, Spiky Shield, Substitute, Tearful Look, Thunder Wave, Work Up

### Wakasagihime

- **Tier:** Petmod
- **Types:** Water
- **Abilities:** Swift Swim / Hydration / Marvel Scale (H)
- **Base Stats:** HP 85 / Atk 105 / Def 75 / SpA 95 / SpD 80 / Spe 55 (**BST 495**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 42
- **Physical (11):** Aqua Jet, Aqua Tail, Body Slam, Breaking Swipe, Double-Edge, Dragon Tail, Facade, Flip Turn, Headlong Rush, Waterfall, Wave Crash
- **Special (16):** Alluring Voice, Aurora Beam, Chilling Water, Echoed Voice, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Muddy Water, Psychic, Psychic Noise, Surf, Uproar, Water Pulse, Water Spout, Whirlpool
- **Status (15):** Aqua Ring, Aurora Veil, Calm Mind, Confide, Helping Hand, Perish Song, Protect, Rain Dance, Rest, Sleep Talk, Snowscape, Splash, Substitute, Water Sport, Work Up

### Watatsuki no Toyohime

- **Tier:** Petmod
- **Types:** Water
- **Abilities:** Water Veil
- **Base Stats:** HP 100 / Atk 100 / Def 100 / SpA 100 / SpD 100 / Spe 100 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (13):** Aqua Jet, Double-Edge, Earthquake, Facade, Giga Impact, Liquidation, Magnitude, Quick Attack, Rock Slide, Rock Tomb, Sky Attack, Spirit Break, Stone Edge
- **Special (19):** Aeroblast, Air Slash, Ancient Power, Brine, Bubble, Dazzling Gleam, Draco Meteor, Earth Power, Gust, Hurricane, Hydro Cannon, Hydro Pump, Hyper Beam, Meteor Beam, Moonblast, Mud Shot, Muddy Water, Surf, Tri Attack
- **Status (15):** Aqua Ring, Aromatherapy, Confide, Cotton Spore, Defog, Endure, Lunar Blessing, Mud Sport, Protect, Rain Dance, Rest, Sleep Talk, Speed Swap, Substitute, Teleport

### Watatsuki no Yorihime

- **Tier:** Petmod
- **Types:** Fighting
- **Abilities:** Inner Focus
- **Base Stats:** HP 100 / Atk 130 / Def 89 / SpA 96 / SpD 79 / Spe 106 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 46
- **Physical (19):** Acrobatics, Aerial Ace, Bullet Punch, Cross Chop, Cut, Double-Edge, Dragon Rush, Drain Punch, Facade, Fire Punch, Giga Impact, Jump Kick, Leaf Blade, Power-Up Punch, Sacred Sword, Slash, Smart Strike, Storm Throw, Thunder Punch
- **Special (14):** Aura Sphere, Dazzling Gleam, Fire Blast, Focus Blast, Hyper Beam, Mirror Shot, Moonblast, Photon Geyser, Psychic, Secret Sword, Solar Beam, Thunder, Tri Attack, Vacuum Wave
- **Status (13):** Agility, Detect, Imprison, Invoke Amaterasu, Invoke Honoikazuchi, Invoke Ishikori-Dome, Lunar Blessing, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Thunder Wave

### Wriggle Nightbug

- **Tier:** Petmod
- **Types:** Bug
- **Abilities:** Illuminate / Swarm / Opportunist (H)
- **Base Stats:** HP 70 / Atk 115 / Def 70 / SpA 107 / SpD 70 / Spe 105 (**BST 537**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 62
- **Physical (27):** Acrobatics, Aerial Ace, Attack Order, Blaze Kick, Chip Away, Cross Poison, Double-Edge, Drain Punch, Dual Wingbeat, Fell Stinger, Fire Punch, First Impression, Flame Charge, Fly, High Jump Kick, Jump Kick, Knock Off, Lunge, Mega Punch, Night Slash, Poison Jab, Poison Sting, Quick Attack, Retaliate, Skitter Smack, Trailblaze, U-turn
- **Special (21):** Blast Burn, Bug Buzz, Dark Pulse, Dazzling Gleam, Draining Kiss, Fire Blast, Fire Spin, Giga Drain, Hidden Power, Hyper Beam, Inferno, Mega Drain, Meteor Beam, Mystical Fire, Silver Wind, Sludge Wave, Solar Beam, Stored Power, Struggle Bug, Swift, Venoshock
- **Status (14):** Confide, Protect, Quiver Dance, Rest, Sandstorm, Sleep Talk, Snatch, Substitute, Swagger, Tail Glow, Taunt, Toxic, Toxic Spikes, Will-O-Wisp

### Yachie Kicchou

- **Tier:** Petmod
- **Types:** Dragon / Dark
- **Abilities:** Shell Armor / Pressure / Beast Boost (H)
- **Base Stats:** HP 95 / Atk 90 / Def 133 / SpA 85 / SpD 65 / Spe 40 (**BST 508**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 47
- **Physical (16):** Aqua Tail, Body Press, Dragon Claw, Dragon Rush, Dragon Tail, Facade, False Surrender, Feint Attack, Foul Play, Ice Spinner, Iron Tail, Knock Off, Megahorn, Payback, Rapid Spin, Scale Shot
- **Special (13):** Chilling Water, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Fire Pledge, Fire Spin, Flame Burst, Flash Cannon, Heat Wave, Hyper Beam, Snarl, Twister
- **Status (18):** Aqua Ring, Charm, Confide, Dragon Cheer, Eerie Impulse, Iron Defense, Protect, Rain Dance, Rest, Shell Smash, Sleep Talk, Snatch, Spiky Shield, Substitute, Sunny Day, Taunt, Torment, Whirlwind

### Yamame Kurodani

- **Tier:** Petmod
- **Types:** Poison / Bug
- **Abilities:** Stakeout / Poison Touch / Dexterity (H)
- **Base Stats:** HP 91 / Atk 130 / Def 70 / SpA 74 / SpD 60 / Spe 96 (**BST 521**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 82
- **Physical (38):** Body Slam, Brutal Swing, Bug Bite, Bulldoze, Cross Chop, Cross Poison, Cut, Dig, Double-Edge, Drain Punch, Facade, Fake Out, Feint, First Impression, Foul Play, Giga Impact, Gunk Shot, Knock Off, Leech Life, Liquidation, Lunge, Night Slash, Poison Fang, Poison Jab, Poison Sting, Quick Attack, Rock Slide, Rock Wrecker, Seed Bomb, Shadow Claw, Skitter Smack, Smack Down, Stomping Tantrum, Stone Edge, Sucker Punch, Take Down, Twineedle, U-turn
- **Special (16):** Acid Spray, Bubble Beam, Bug Buzz, Dark Pulse, Giga Drain, Mega Drain, Petal Dance, Shadow Ball, Sludge, Sludge Bomb, Sludge Wave, Smog, Snarl, Struggle Bug, Venoshock, Wring Out
- **Status (28):** Acid Armor, Acupressure, Corrosive Gas, Encore, Gastro Acid, Helping Hand, Laser Focus, Leer, Poison Gas, Protect, Rage Powder, Rain Dance, Rest, Sandstorm, Screech, Silk Trap, Sleep Talk, Spider Web, Stealth Rock, Sticky Web, String Shot, Substitute, Taunt, Toxic, Toxic Spikes, Toxic Thread, Venom Drench, Whirlwind

### Yatsuhashi Tsukumo

- **Tier:** Petmod
- **Types:** Normal / Electric
- **Abilities:** Vital Spirit / Motor Drive / Plus (H)
- **Base Stats:** HP 65 / Atk 62 / Def 99 / SpA 115 / SpD 70 / Spe 99 (**BST 510**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 43
- **Physical (10):** Facade, Frustration, Giga Impact, Quick Attack, Retaliate, Return, Shadow Claw, Spark, Temper Flare, Wild Charge
- **Special (19):** Air Slash, Discharge, Echoed Voice, Electroweb, Fire Blast, Hidden Power, Hurricane, Hyper Beam, Hyper Voice, Psychic Noise, Round, Shadow Ball, Shock Wave, Swift, Thunder, Thunder Cage, Thunder Shock, Thunderbolt, Volt Switch
- **Status (14):** Calm Mind, Charge, Helping Hand, Magnetic Flux, Protect, Rain Dance, Rest, Roar, Screech, Sleep Talk, Substitute, Sunny Day, Thunder Wave, Wish

### Yoshika Miyako

- **Tier:** Petmod
- **Types:** Poison / Ghost
- **Abilities:** Heal by Desire / Gluttony / Steadfast (H)
- **Base Stats:** HP 140 / Atk 100 / Def 80 / SpA 60 / SpD 45 / Spe 75 (**BST 500**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (13):** Crunch, Crush Claw, Giga Impact, Gunk Shot, Ice Fang, Knock Off, Leech Life, Poison Fang, Poison Jab, Retaliate, Shadow Claw, Shadow Sneak, Superpower
- **Special (14):** Acid Spray, Chilling Water, Clear Smog, Dark Pulse, Draining Kiss, Echoed Voice, Icy Wind, Infestation, Night Shade, Ominous Wind, Shadow Ball, Sludge, Sludge Bomb, Sludge Wave
- **Status (13):** Bulk Up, Curse, Destiny Bond, Gastro Acid, Helping Hand, Protect, Recover, Rest, Sleep Talk, Substitute, Toxic, Toxic Spikes, Venom Drench

### Youmu Konpaku

- **Tier:** Petmod
- **Types:** Fighting / Ghost
- **Abilities:** Bulletproof / Hyper Cutter / Rattled (H)
- **Base Stats:** HP 59 / Atk 110 / Def 84 / SpA 90 / SpD 62 / Spe 130 (**BST 535**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 60
- **Physical (26):** Acrobatics, Aerial Ace, Astonish, Brick Break, Bulldoze, Drain Punch, False Swipe, Force Palm, Ice Punch, Ice Spinner, Knock Off, Leaf Blade, Mega Kick, Night Slash, Phantom Force, Quick Attack, Razor Leaf, Retaliate, Sacred Sword, Shadow Claw, Shadow Punch, Shadow Sneak, Smart Strike, Submission, U-turn, Wake-Up Slap
- **Special (14):** Aura Sphere, Aurora Beam, Echoed Voice, Flash Cannon, Focus Blast, Magical Leaf, Ominous Wind, Petal Dance, Secret Sword, Shadow Ball, Swift, Terrain Pulse, Tri Attack, Vacuum Wave
- **Status (20):** Agility, Calm Mind, Chilly Reception, Confuse Ray, Curse, Detect, Disable, Gravity, Helping Hand, Leer, Meditate, Protect, Quick Guard, Rest, Skill Swap, Sleep Talk, Snowscape, Substitute, Swords Dance, Whirlwind

### Yuiman Asama

- **Tier:** Petmod
- **Types:** Ghost
- **Abilities:** Sniper / Delusion / Corrupt Data (H)
- **Base Stats:** HP 85 / Atk 130 / Def 100 / SpA 65 / SpD 65 / Spe 100 (**BST 545**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 50
- **Physical (18):** Astonish, Bite, Bone Rush, Crunch, Double-Edge, Facade, Giga Impact, Leech Life, Pounce, Psychic Fangs, Quick Attack, Retaliate, Scratch, Shadow Claw, Spirit Shackle, Thunder Fang, U-turn, Wild Charge
- **Special (12):** Ancient Power, Dark Pulse, Dazzling Gleam, Discharge, Hyper Beam, Ominous Wind, Psychic, Psyshock, Psywave, Shadow Ball, Swift, Uproar
- **Status (20):** Confuse Ray, Focus Energy, Glare, Heal Block, Healing Wish, Leer, Light Screen, Meditate, Pain Split, Protect, Recycle, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Thunder Wave, Torment, Toxic

### Yukari Yakumo

- **Tier:** Petmod
- **Types:** Psychic / Dark
- **Abilities:** Frisk / Pressure / Intimidate (H)
- **Base Stats:** HP 100 / Atk 80 / Def 100 / SpA 140 / SpD 100 / Spe 80 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 62
- **Physical (18):** Acrobatics, Behemoth Bash, Bulldoze, Covet, Earthquake, Feint, Feint Attack, Focus Punch, Heart Stamp, Knock Off, Magnitude, Mega Punch, Night Slash, Payback, Psycho Cut, Rock Tomb, Shadow Sneak, Steel Roller
- **Special (25):** Ancient Power, Bubble Beam, Bug Buzz, Chilling Water, Confusion, Dark Pulse, Earth Power, Extrasensory, Flash Cannon, Future Sight, Hyperspace Hole, Infestation, Night Shade, Psybeam, Psychic Noise, Psywave, Shadow Ball, Shikigami Rush, Signal Beam, Spacial Rend, Steel Beam, Stored Power, Swift, Tri Attack, Water Pledge
- **Status (19):** Eerie Impulse, Fairy Lock, Glare, Heart Swap, Magic Room, Mean Look, Protect, Psychic Terrain, Rain Dance, Rest, Sleep Talk, Snatch, Spider Web, Substitute, Switcheroo, Taunt, Teleport, Trick Room, Wonder Room

### Yuugi Hoshiguma

- **Tier:** Petmod
- **Types:** Fighting / Rock
- **Abilities:** Sand Stream / Mold Breaker / Sheer Force (H)
- **Base Stats:** HP 90 / Atk 132 / Def 81 / SpA 93 / SpD 70 / Spe 74 (**BST 540**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 62
- **Physical (34):** Arm Thrust, Breaking Swipe, Brick Break, Circle Throw, Close Combat, Counter, Cross Chop, Dig, Double-Edge, Earthquake, Focus Punch, Force Palm, Giga Impact, Glaive Rush, Hammer Arm, Horn Attack, Iron Head, Karate Chop, Mach Punch, Megahorn, Meteor Assault, Quick Attack, Retaliate, Rock Blast, Rock Slide, Rock Tomb, Seismic Toss, Shadow Claw, Smart Strike, Stone Edge, Submission, Surging Strikes, Take Down, X-Scissor
- **Special (15):** Ancient Power, Aura Sphere, Bubble Beam, Earth Power, Focus Blast, Hyper Voice, Mud Shot, Power Gem, Scald, Shadow Ball, Signal Beam, Steam Eruption, Strange Steam, Swift, Tri Attack
- **Status (13):** Bulk Up, Drink Up, Leer, Protect, Quick Guard, Rain Dance, Rest, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Swagger, Water Sport

### Yuuka Kazami

- **Tier:** Petmod
- **Types:** Grass
- **Abilities:** Overgrow / Solar Power / Flower Veil (H)
- **Base Stats:** HP 105 / Atk 145 / Def 115 / SpA 120 / SpD 95 / Spe 20 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 45
- **Physical (18):** Breaking Swipe, Brutal Swing, Dynamic Punch, Earthquake, Facade, False Swipe, Frustration, Giga Impact, Headlong Rush, Magnitude, Petal Blizzard, Power Whip, Razor Leaf, Revenge, Solar Blade, Superpower, Temper Flare, Vine Whip
- **Special (17):** Absorb, Dazzling Gleam, Energy Ball, Fleur Cannon, Focus Blast, Frenzy Plant, Giga Drain, Grass Pledge, Hyper Beam, Magical Leaf, Petal Dance, Seed Flare, Solar Beam, Swift, Twister, Weather Ball, Zap Cannon
- **Status (10):** Bulk Up, Grassy Terrain, Growth, Mean Look, Protect, Rest, Sleep Talk, Substitute, Sunny Day, Worry Seed

### Yuuma Toutetsu

- **Tier:** Petmod
- **Types:** Water / Dark
- **Abilities:** Gluttony / Stamina / Beast Boost (H)
- **Base Stats:** HP 130 / Atk 100 / Def 80 / SpA 96 / SpD 58 / Spe 64 (**BST 528**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 40
- **Physical (13):** Aqua Cutter, Bite, Crunch, Dive, Earthquake, Fire Fang, Liquidation, Payback, Poison Fang, Poison Jab, Power Trip, Stomping Tantrum, Temper Flare
- **Special (14):** Dark Pulse, Flame Burst, Hydro Pump, Hyper Beam, Mud Shot, Muddy Water, Scald, Sludge, Sludge Bomb, Sludge Wave, Spit Up, Uproar, Water Pulse, Whirlpool
- **Status (13):** Protect, Rain Dance, Rest, Sleep Talk, Snatch, Soak, Stockpile, Substitute, Swagger, Swallow, Tar Shot, Taunt, Toxic

### Yuyuko Saigyouji

- **Tier:** Petmod
- **Types:** Ghost / Fairy
- **Abilities:** Gluttony / Netherworld's Spring / Flower Veil (H)
- **Base Stats:** HP 115 / Atk 91 / Def 73 / SpA 96 / SpD 95 / Spe 60 (**BST 530**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 55
- **Physical (14):** Body Slam, Double-Edge, Facade, False Swipe, Lick, Mega Punch, Petal Blizzard, Phantom Force, Razor Leaf, Shadow Claw, Shadow Force, Shadow Punch, Shadow Sneak, Spirit Break
- **Special (24):** Astral Barrage, Bug Buzz, Chilling Water, Dark Pulse, Dazzling Gleam, Draining Kiss, Fairy Wind, Giga Drain, Hex, Hyper Beam, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Misty Explosion, Moonblast, Night Shade, Petal Dance, Psychic Noise, Round, Shadow Ball, Shock Wave, Springtide Storm, Weather Ball
- **Status (17):** Aromatic Mist, Curse, Disable, Grassy Terrain, Haze, Helping Hand, Leech Seed, Mist, Misty Terrain, Perish Song, Protect, Rest, Safeguard, Sleep Talk, Stun Spore, Substitute, Trick Room

### Zanmu Nippaku

- **Tier:** Petmod
- **Types:** Dark
- **Abilities:** Void
- **Base Stats:** HP 90 / Atk 120 / Def 80 / SpA 120 / SpD 90 / Spe 100 (**BST 600**)
- **Weight:** 1 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 41
- **Physical (16):** Bone Club, Bone Rush, Bulldoze, Earthquake, Flame Charge, Fling, Night Slash, Payback, Phantom Force, Rock Tomb, Seismic Toss, Shadow Claw, Shadow Force, Superpower, Throat Chop, Wicked Blow
- **Special (8):** Dark Pulse, Earth Power, Focus Blast, Forbidden Barrage, Hex, Hidden Power, Shadow Ball, Tri Attack
- **Status (17):** Agility, Charm, Confide, Curse, Eerie Impulse, Gravity, Magic Room, Memento, Nasty Plot, Pain Split, Protect, Purify, Rest, Sleep Talk, Substitute, Swords Dance, Torment

## 7. Sample Sets Status (130/138 Entries Covered, 150 Total Sets)

### Legal Non-Mega / Non-Battle-Only Species Currently Missing Sample Sets (4)

- **Hecatia-Earth** (Forme, Water/Grass, Natural Cure, Spe 110)
- **Hecatia-Moon** (Forme, Fairy/Dragon, Dazzling, Spe 120)
- **Ichirin and Unzan** (Forme, Fighting/Flying, Iron Fist, Spe 55)
- **Keine-Hakutaku** (Forme, Steel/Dragon, Were-Hakutaku, Spe 110)

### Existing OU Sample Sets (54 Sets)

```text
# Chimata Tenkyuu — Sample #6 @ Toxic Orb
Chimata Tenkyuu @ Toxic Orb
Ability: Property
EVs: 252 HP / 252 Def / 4 SpD
Bold Nature
IVs: 0 Atk
- Flash Cannon
- Defog
- Moonlight
- Trick

# Chimata Tenkyuu — Sample #8 @ Rocky Helmet
Chimata Tenkyuu @ Rocky Helmet
Ability: Property
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
IVs: 0 Atk
- Make It Rain
- Volt Switch
- Defog
- Moonlight

# Chimata Tenkyuu — Sample #9 @ Leftovers
Chimata Tenkyuu @ Leftovers
Ability: Property
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
IVs: 0 Atk
- Volt Switch
- Whirlwind
- Moonlight
- Flash Cannon

# Chimi Houjuu — Sample #3 @ Life Orb
Chimi Houjuu @ Life Orb
Ability: Magic Guard
EVs: 252 Atk / 4 SpA / 252 Spe
Hasty Nature
- Wood Hammer
- Night Slash
- Earth Power
- Rapid Spin

# Clownpiece — Sample #7 @ Heavy-Duty Boots
Clownpiece @ Heavy-Duty Boots
Ability: Flame Body
EVs: 4 HP / 252 Def / 252 Spe
Timid Nature
IVs: 0 Atk
- Torch Song
- Moonblast
- Encore
- Moonlight

# Clownpiece — Sample #9 @ Heavy-Duty Boots
Clownpiece @ Heavy-Duty Boots
Ability: Flame Body
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Torch Song
- Moonblast
- Moonlight
- Encore

# Eika Ebisu — Sample #9 @ Heavy-Duty Boots
Eika Ebisu @ Heavy-Duty Boots
Ability: Water Absorb
EVs: 252 HP / 252 Def / 4 SpA
Bold Nature
IVs: 0 Atk
- Recover
- Scorching Sands
- Night Shade
- Spikes

# Eirin Yagokoro — Sample #5 @ Leftovers
Eirin Yagokoro @ Leftovers
Ability: Brain of the Moon
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Cosmic Power
- Swords Dance
- Knock Off
- Recover

# Eirin Yagokoro — Sample #6 @ Black Sludge
Eirin Yagokoro @ Black Sludge
Ability: Brain of the Moon
EVs: 252 HP / 240 Def / 16 SpD
Careful Nature
- Swords Dance
- Thousand Arrows
- Toxic
- Recover

# Eirin Yagokoro — Sample #9 @ Heavy-Duty Boots
Eirin Yagokoro @ Heavy-Duty Boots
Ability: Brain of the Moon
EVs: 252 HP / 4 Atk / 252 SpD
Careful Nature
- Recover
- Toxic
- Knock Off
- Poison Jab

# Enoko Mitsugashira — Sample #4 @ Black Glasses
Enoko Mitsugashira @ Black Glasses
Ability: Strong Jaw
EVs: 112 HP / 252 Atk / 144 Spe
Adamant Nature
- Swords Dance
- Crunch
- Iron Chomp
- Sucker Punch

# Fujiwara no Mokou — Sample #2 @ Choice Scarf
Fujiwara no Mokou @ Choice Scarf
Ability: Regenerator
EVs: 124 Atk / 224 Def / 160 Spe
Adamant Nature
- Flare Blitz
- High Jump Kick
- Explosion
- Wild Charge

# Fujiwara no Mokou — Sample #4 @ Choice Scarf
Fujiwara no Mokou @ Choice Scarf
Ability: Regenerator
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Flare Blitz
- High Jump Kick
- Wild Charge
- Defog

# Fujiwara no Mokou — Sample #8 @ Choice Scarf
Fujiwara no Mokou @ Choice Scarf
Ability: Regenerator
EVs: 124 Atk / 224 Def / 160 Spe
Adamant Nature
- Flare Blitz
- High Jump Kick
- Wild Charge
- Blaze Kick

# Hong Meiling — Sample #5 @ Choice Scarf
Hong Meiling @ Choice Scarf
Ability: Comatose
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Close Combat
- Dragon Claw
- U-turn
- Knock Off

# Iku Nagae — Sample #3 @ Life Orb
Iku Nagae @ Life Orb
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Draco Meteor
- Thunderbolt
- Fiery Dance
- Recover

# Iku Nagae — Sample #5 @ Leftovers
Iku Nagae @ Leftovers
Ability: Levitate
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Rapid Spin
- Recover
- Fiery Dance
- Discharge

# Iku Nagae — Sample #9 @ Leftovers
Iku Nagae @ Leftovers
Ability: Levitate
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Rapid Spin
- Recover
- Fiery Dance
- Discharge

# Kaguya Houraisan — Sample #4 @ Leftovers
Kaguya Houraisan @ Leftovers
Ability: Magic Guard
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
IVs: 0 Atk
- Stealth Rock
- Moonblast
- Healing Wish
- Recover

# Kaguya Houraisan — Sample #7 @ Life Orb
Kaguya Houraisan @ Life Orb
Ability: Magic Guard
EVs: 48 HP / 252 SpA / 196 SpD / 12 Spe
Modest Nature
IVs: 0 Atk
- Moonblast
- Mystical Fire
- Stealth Rock
- Recover

# Kanako Yasaka — Sample #5 @ Leftovers
Kanako Yasaka @ Leftovers
Ability: Storm Drain
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
- Stealth Rock
- Earthquake
- Hurricane
- Glare

# Kanako Yasaka — Sample #7 @ Leftovers
Kanako Yasaka @ Leftovers
Ability: Storm Drain
EVs: 252 HP / 4 Def / 252 SpD
Sassy Nature
- Earthquake
- Hurricane
- Spikes
- Glare

# Kanako Yasaka — Sample #8 @ Leftovers
Kanako Yasaka @ Leftovers
Ability: Storm Drain
EVs: 252 HP / 4 Atk / 252 SpD
Careful Nature
- Earthquake
- Stone Edge
- Glare
- Life Dew

# Kogasa Tatara — Sample #3 @ Mystic Water
Kogasa Tatara @ Mystic Water
Ability: Surprise
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Wave Crash
- Play Rough
- Aqua Jet
- Swords Dance

# Letty Whiterock — Sample #3 @ Heavy-Duty Boots
Letty Whiterock @ Heavy-Duty Boots
Ability: Snow Warning
EVs: 248 HP / 252 Def / 8 SpA
Bold Nature
IVs: 0 Atk
- Blizzard
- Body Press
- Toxic
- Aurora Veil

# Lily White — Sample #6 @ Rocky Helmet
Lily White @ Rocky Helmet
Ability: Regenerator
EVs: 248 HP / 196 Def / 64 Spe
Timid Nature
- Defog
- Leaf Storm
- U-turn
- Nature's Madness

# Lily White — Sample #9 @ Heavy-Duty Boots
Lily White @ Heavy-Duty Boots
Ability: Regenerator
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
IVs: 0 Atk
- Wish
- Leech Seed
- Leaf Storm
- Springtide Storm

# Luna Child — Sample #8 @ Heavy-Duty Boots
Luna Child @ Heavy-Duty Boots
Ability: Soundproof
EVs: 252 HP / 4 SpD / 252 Spe
Jolly Nature
- Thunder Wave
- U-turn
- Foul Play
- Moonlight

# Medicine Melancholy — Sample #8 @ Black Sludge
Medicine Melancholy @ Black Sludge
Ability: Poison Point
EVs: 248 HP / 236 Def / 24 SpD
Relaxed Nature
IVs: 0 Atk
- Body Press
- Acid Armor
- Nerve Poison
- Strength Sap

# Momiji Inubashiri — Sample #1 @ Life Orb
Momiji Inubashiri @ Life Orb
Ability: Guard Dog
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Swords Dance
- Behemoth Blade
- Extreme Speed
- Close Combat

# Momoyo Himemushi — Sample #1 @ Sitrus Berry
Momoyo Himemushi @ Sitrus Berry
Ability: Speed Boost
EVs: 16 HP / 236 Atk / 4 SpD / 252 Spe
Adamant Nature
- Hone Claws
- Stone Edge
- Leech Life
- Drill Run

# Nazrin — Sample #3 @ Rocky Helmet
Nazrin @ Rocky Helmet
Ability: Lightning Rod
EVs: 252 HP / 4 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Make It Rain
- Earth Power
- Spikes
- Parting Shot

# Nina Watari — Sample #2 @ Leftovers
Nina Watari @ Leftovers
Ability: Trace
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
- Hydro Pump
- Volt Switch
- Icy Wind
- Rapid Spin

# Nina Watari — Sample #4 @ Heavy-Duty Boots
Nina Watari @ Heavy-Duty Boots
Ability: Trace
EVs: 252 HP / 252 Def / 4 SpD
Bold Nature
- Rapid Spin
- Volt Switch
- Body Press
- Toxic

# Reimu Hakurei — Sample #7 @ Leftovers
Reimu Hakurei @ Leftovers
Ability: Purifying Salt
EVs: 252 HP / 252 Def / 4 SpD
Relaxed Nature
- Thunderous Kick
- Dream Seal
- Thunder Wave
- Recover

# Rin Kaenbyou — Sample #1 @ Focus Sash
Rin Kaenbyou @ Focus Sash
Ability: Unburden
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Stealth Rock
- Taunt
- Overheat
- Shadow Ball

# Rumia — Sample #2 @ Choice Band
Rumia @ Choice Band
Ability: Dark Aura
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Knock Off
- Pursuit
- Superpower
- Iron Head

# Rumia — Sample #6 @ Choice Scarf
Rumia @ Choice Scarf
Ability: Dark Aura
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Knock Off
- Pursuit
- Iron Head
- Superpower

# Shinmyoumaru Sukuna — Sample #2 @ Leftovers
Shinmyoumaru Sukuna @ Leftovers
Ability: Grow Bigger
EVs: 188 HP / 216 Atk / 104 Spe
Adamant Nature
- Meditate
- Ice Spinner
- Gigaton Hammer
- Play Rough

# Shinmyoumaru Sukuna — Sample #5 @ Leftovers
Shinmyoumaru Sukuna @ Leftovers
Ability: Grow Bigger
EVs: 248 HP / 216 Atk / 44 Spe
Adamant Nature
- Gigaton Hammer
- Spirit Break
- Hammer Arm
- Spikes

# Shinmyoumaru Sukuna — Sample #8 @ Leftovers
Shinmyoumaru Sukuna @ Leftovers
Ability: Grow Bigger
EVs: 240 HP / 216 Atk / 52 Spe
Adamant Nature
- Gigaton Hammer
- Play Rough
- Ice Hammer
- Spikes

# Shion Yorigami — Sample #7 @ Black Sludge
Shion Yorigami @ Black Sludge
Ability: Cursed Body
EVs: 252 HP / 16 SpA / 240 SpD
Modest Nature
IVs: 0 Atk
- Malignant Chain
- Shadow Ball
- Ruination
- Recover

# Shizuha Aki — Sample #1 @ Life Orb
Shizuha Aki @ Life Orb
Ability: Wind Rider
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Tailwind
- High Jump Kick
- Petal Blizzard
- Knock Off

# Soga no Tojiko — Sample #1 @ Focus Sash
Soga no Tojiko @ Focus Sash
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
IVs: 0 Atk
- Calm Mind
- Shadow Ball
- Thunderbolt
- Agility

# Soga no Tojiko — Sample #2 @ Choice Specs
Soga no Tojiko @ Choice Specs
Ability: Levitate
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Thunderbolt
- Shadow Ball
- Volt Switch
- Psychic Noise

# Suwako Moriya — Sample #2 @ Leftovers
Suwako Moriya @ Leftovers
Ability: Earth Eater
EVs: 252 HP / 240 Def / 16 SpD
Sassy Nature
IVs: 7 Spe
- Stealth Rock
- U-turn
- Scald
- Yawn

# Suwako Moriya — Sample #6 @ Leftovers
Suwako Moriya @ Leftovers
Ability: Earth Eater
EVs: 252 HP / 40 Def / 216 SpD
Sassy Nature
IVs: 0 Spe
- Stealth Rock
- Scald
- Toxic
- U-turn

# Utsuho Reiuji — Sample #6
Utsuho Reiuji
Ability: Klutz
EVs: 252 Atk / 4 SpA / 252 Spe
Naive Nature
- Fusion Flare
- Brave Bird
- Jump Kick
- Roost

# VIVIT — Sample #5 @ Choice Band
VIVIT @ Choice Band
Ability: Cactus Drive
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Missile
- Double Shock
- Power Whip
- U-turn

# VIVIT — Sample #7 @ Booster Energy
VIVIT @ Booster Energy
Ability: Cactus Drive
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Double Shock
- Missile
- U-turn
- Defog

# Youmu Konpaku — Sample #1 @ Focus Sash
Youmu Konpaku @ Focus Sash
Ability: Hyper Cutter
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Swords Dance
- Sacred Sword
- Phantom Force
- Ice Spinner

# Yukari Yakumo — Sample #4 @ Leftovers
Yukari Yakumo @ Leftovers
Ability: Intimidate
EVs: 252 HP / 252 SpA / 4 SpD
Quiet Nature
IVs: 0 Atk
- Future Sight
- Dark Pulse
- Glare
- Trick Room

# Yuuka Kazami — Sample #4 @ Assault Vest
Yuuka Kazami @ Assault Vest
Ability: Flower Veil
EVs: 252 HP / 252 SpA / 4 SpD
Quiet Nature
IVs: 0 Spe
- Seed Flare
- Fleur Cannon
- Giga Drain
- Earthquake

# Yuyuko Saigyouji — Sample #3 @ Choice Specs
Yuyuko Saigyouji @ Choice Specs
Ability: Netherworld's Spring
EVs: 172 HP / 252 SpA / 84 Spe
Modest Nature
IVs: 0 Atk
- Astral Barrage
- Moonblast
- Psychic Noise
- Giga Drain
```

### Random Battles Reference Sets (96 Sets)

```text
# Alice Margatroid — Random Battle Set
Alice Margatroid @ Heavy-Duty Boots
Ability: Analytic
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Psychic Noise
- Flash Cannon
- Recover
- Spikes

# Ariya Iwanaga — Random Battle Set
Ariya Iwanaga @ Heavy-Duty Boots
Ability: Wonder Skin
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Rock Blast
- Bone Rush
- Freeze-Dry
- Recover

# Aunn Komano — Random Battle Set
Aunn Komano @ Heavy-Duty Boots
Ability: Rock Head
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Tidy Up
- Head Smash
- Play Rough
- Horn Leech

# Aya Shameimaru — Random Battle Set
Aya Shameimaru @ Heavy-Duty Boots
Ability: Infiltrator
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Taunt
- Brave Bird
- Leaf Storm
- Bleakwind Storm

# Benben Tsukumo — Random Battle Set
Benben Tsukumo @ Heavy-Duty Boots
Ability: Volt Absorb
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Thunder Cage
- Hyper Voice
- Wish
- Protect

# Byakuren Hijiri — Random Battle Set
Byakuren Hijiri @ Heavy-Duty Boots
Ability: Devil's Recitation
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Close Combat
- Psycho Boost
- Night Slash
- Forbidden Barrage

# Chen — Random Battle Set
Chen @ Heavy-Duty Boots
Ability: Technician
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Fake Out
- Rapid Spin
- Tail Slap
- Bite

# Chiyari Tenkajin — Random Battle Set
Chiyari Tenkajin @ Heavy-Duty Boots
Ability: Flame Body
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Flare Blitz
- Poltergeist
- Leech Life
- Dragon Dance

# Cirno — Random Battle Set
Cirno @ Heavy-Duty Boots
Ability: Slush Rush
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Blizzard
- Freeze-Dry
- Moonblast
- Surf

# Cirno-Tanned — Random Battle Set
Cirno-Tanned @ Heavy-Duty Boots
Ability: Drought
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Ice Beam
- Triple Axel
- Solar Beam
- Solar Blade

# Daiyousei — Random Battle Set
Daiyousei @ Heavy-Duty Boots
Ability: Misty Step
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Moonblast
- Surf
- Giga Drain
- Ice Beam

# Doremy Sweet — Random Battle Set
Doremy Sweet @ Heavy-Duty Boots
Ability: Psychic Surge
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Yawn
- Psyshock
- Future Sight
- Recover

# Eiki Shiki — Random Battle Set
Eiki Shiki @ Heavy-Duty Boots
Ability: Black and White
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Judgment
- Wood Hammer
- Fire Blast
- Shadow Ball

# Eternity Larva — Random Battle Set
Eternity Larva @ Heavy-Duty Boots
Ability: Flash Fire
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Bug Buzz
- Hurricane
- Heat Wave
- Clanging Scales

# Flandre Scarlet — Random Battle Set
Flandre Scarlet @ Heavy-Duty Boots
Ability: Mold Breaker
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Forbidden Barrage
- Searing Shot
- Scorching Sands
- Flame Charge

# Hata no Kokoro — Random Battle Set
Hata no Kokoro @ Heavy-Duty Boots
Ability: Libero
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Origin Pulse
- Triple Axel
- Heat Wave
- Poltergeist

# Hatate Himekaidou — Random Battle Set
Hatate Himekaidou @ Heavy-Duty Boots
Ability: Trace
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Future Sight
- Hurricane
- Roost
- Taunt

# Hecatia-Otherworld — Random Battle Set
Hecatia-Otherworld @ Heavy-Duty Boots
Ability: Pressure
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Night Shade
- Toxic
- Flamethrower
- Protect

# Hina Kagiyama — Random Battle Set
Hina Kagiyama @ Heavy-Duty Boots
Ability: Flare Boost
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Pain Split
- Mortal Spin
- U-turn
- Dark Pulse

# Hisami Yomotsu — Random Battle Set
Hisami Yomotsu @ Heavy-Duty Boots
Ability: Sticky Hold
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Strength Sap
- Calm Mind
- Shadow Ball
- Giga Drain

# Ichirin Kumoi — Random Battle Set
Ichirin Kumoi @ Heavy-Duty Boots
Ability: Summon Nyuudou
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Bulk Up
- Cloud Fist
- Hammer Arm
- Bullet Punch

# Joon Yorigami — Random Battle Set
Joon Yorigami @ Heavy-Duty Boots
Ability: Fool's Gold
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Nasty Plot
- Fire Blast
- Make It Rain
- Sludge Bomb

# Junko — Random Battle Set
Junko @ Heavy-Duty Boots
Ability: Mold Breaker
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Calm Mind
- Ice Beam
- Thunderbolt
- Recover

# Kagerou Imaizumi — Random Battle Set
Kagerou Imaizumi @ Heavy-Duty Boots
Ability: Strong Jaw
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Crunch
- Hyper Fang
- Fire Fang
- Sucker Punch

# Kasen Ibaraki — Random Battle Set
Kasen Ibaraki @ Heavy-Duty Boots
Ability: Wicked Power
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Wicked Blow
- High Jump Kick
- Horn Leech
- Zen Headbutt

# Keiki Haniyasushin — Random Battle Set
Keiki Haniyasushin @ Heavy-Duty Boots
Ability: Analytic
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Earth Power
- V-create
- Thunderbolt
- Thunder Punch

# Keine — Random Battle Set
Keine @ Heavy-Duty Boots
Ability: Were-Hakutaku
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Tachyon Cutter
- Draco Meteor
- Earth Power
- Volt Switch

# Kisume — Random Battle Set
Kisume @ Heavy-Duty Boots
Ability: Guts
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Shell Smash
- Stone Edge
- Sucker Punch
- Flare Blitz

# Koakuma — Random Battle Set
Koakuma @ Heavy-Duty Boots
Ability: Prankster
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Tailwind
- Destiny Bond
- Dark Pulse
- Ice Beam

# Koishi Komeiji — Random Battle Set
Koishi Komeiji @ Heavy-Duty Boots
Ability: Unaware
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Psychic Noise
- Stored Power
- Calm Mind
- Encore

# Komachi Onozuka — Random Battle Set
Komachi Onozuka @ Heavy-Duty Boots
Ability: Unaware
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Spirit Shackle
- Liquidation
- Slack Off
- Yawn

# Kutaka Niwatari — Random Battle Set
Kutaka Niwatari @ Heavy-Duty Boots
Ability: Natural Cure
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Agility
- Sparkling Aria
- Air Slash
- Stored Power

# Kyouko Kasodani — Random Battle Set
Kyouko Kasodani @ Heavy-Duty Boots
Ability: Echo
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Boomburst
- Focus Blast
- Shadow Ball
- Fake Out

# Lunasa Prismriver — Random Battle Set
Lunasa Prismriver @ Heavy-Duty Boots
Ability: Shadow Shield
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Hex
- Moonblast
- Parting Shot
- Memento

# Lyrica Prismriver — Random Battle Set
Lyrica Prismriver @ Heavy-Duty Boots
Ability: Soundproof
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Torch Song
- Hex
- Will-O-Wisp
- Pain Split

# Mai Teireida — Random Battle Set
Mai Teireida @ Heavy-Duty Boots
Ability: Dancer
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- High Jump Kick
- Throat Chop
- Encore
- U-turn

# Mamizou Futatsuiwa — Random Battle Set
Mamizou Futatsuiwa @ Heavy-Duty Boots
Ability: Solid Rock
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Transform
- Stealth Rock
- Drum Beating
- Rest

# Marisa Kirisame — Random Battle Set
Marisa Kirisame @ Heavy-Duty Boots
Ability: Reckless
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Double-Edge
- Flare Blitz
- Overheat
- Light of Ruin

# Mayumi Joutouguu — Random Battle Set
Mayumi Joutouguu @ Heavy-Duty Boots
Ability: Defiant
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Thunder Punch
- Rock Polish

# Megumu Iizunamaru — Random Battle Set
Megumu Iizunamaru @ Heavy-Duty Boots
Ability: Pressure
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Hurricane
- Wish
- Protect
- Teleport

# Merlin Prismriver — Random Battle Set
Merlin Prismriver @ Heavy-Duty Boots
Ability: Berserk
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Shadow Ball
- Thunder Wave
- Substitute
- Boomburst

# Mike Gotoukuji — Random Battle Set
Mike Gotoukuji @ Heavy-Duty Boots
Ability: Super Luck
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Make It Rain
- Focus Blast
- Dazzling Gleam
- Focus Energy

# Minamitsu Murasa — Random Battle Set
Minamitsu Murasa @ Heavy-Duty Boots
Ability: Steelworker
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Wave Crash
- Poltergeist
- Ice Spinner
- Anchor Shot

# Minoriko Aki — Random Battle Set
Minoriko Aki @ Heavy-Duty Boots
Ability: Sap Sipper
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Apple Acid
- Earth Power
- Stealth Rock
- Synthesis

# Misumaru Tamatsukuri — Random Battle Set
Misumaru Tamatsukuri @ Heavy-Duty Boots
Ability: Beads of Ruin
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Meteor Beam
- Psychic Noise
- Power Gem
- Signal Beam

# Mononobe no Futo — Random Battle Set
Mononobe no Futo @ Heavy-Duty Boots
Ability: Natural Cure
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Stealth Rock
- Defog
- Will-O-Wisp
- Rest

# Mystia Lorelei — Random Battle Set
Mystia Lorelei @ Heavy-Duty Boots
Ability: Night Song
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Psychic Noise
- Toxic
- Roost
- U-turn

# Nareko Michigami — Random Battle Set
Nareko Michigami @ Heavy-Duty Boots
Ability: Filter
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Mystical Power
- Earth Power
- Power Gem
- Shore Up

# Narumi Yatadera — Random Battle Set
Narumi Yatadera @ Heavy-Duty Boots
Ability: Sturdy
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Ice Beam
- Magma Storm
- Power Gem
- Mirror Coat

# Nemuno Sakata — Random Battle Set
Nemuno Sakata @ Heavy-Duty Boots
Ability: Cut Deep
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Knock Off
- Leaf Blade
- Earthquake
- Mighty Cleave

# Nitori Kawashiro — Random Battle Set
Nitori Kawashiro @ Heavy-Duty Boots
Ability: Swift Swim
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Hydro Pump
- Ice Beam
- Flash Cannon
- Rain Dance

# Nue Houjuu — Random Battle Set
Nue Houjuu @ Heavy-Duty Boots
Ability: Undefined Defense
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Spirit Shackle
- Glare
- Hex
- Foul Play

# Okina Matara — Random Battle Set
Okina Matara @ Heavy-Duty Boots
Ability: Four Seasons
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Weather Ball
- Dark Pulse
- Double-Edge
- Earthquake

# Parsee Mizuhashi — Random Battle Set
Parsee Mizuhashi @ Heavy-Duty Boots
Ability: Jealous
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Spectral Thief
- Foul Play
- Recover
- Parting Shot

# Patchouli Knowledge — Random Battle Set
Patchouli Knowledge @ Heavy-Duty Boots
Ability: Anemic
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Mist Ball
- Moongeist Beam
- Blue Flare
- Energy Ball

# Raiko Horikawa — Random Battle Set
Raiko Horikawa @ Heavy-Duty Boots
Ability: Lightning Rod
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Thunderclap
- Boomburst
- Drum Beating
- Defog

# Ran Yakumo — Random Battle Set
Ran Yakumo @ Heavy-Duty Boots
Ability: Download
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Psychic
- Psychic Fangs
- Fire Blast
- Ice Beam

# Reisen Inaba — Random Battle Set
Reisen Inaba @ Heavy-Duty Boots
Ability: Psychic Surge
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Lunatic Bullet
- Freezing Glare
- Overdrive
- Volt Switch

# Remilia Scarlet — Random Battle Set
Remilia Scarlet @ Heavy-Duty Boots
Ability: Vampirism
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Brave Bird
- Sucker Punch
- Fire Blast
- Strength Sap

# Ringo — Random Battle Set
Ringo @ Heavy-Duty Boots
Ability: Cheek Pouch
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Stuff Cheeks
- Rapid Spin
- Knock Off
- Wood Hammer

# Sagume Kishin — Random Battle Set
Sagume Kishin @ Heavy-Duty Boots
Ability: Contrary
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Oblivion Wing
- Toxic
- Stealth Rock
- Topsy-Turvy

# Saki Kurokuma — Random Battle Set
Saki Kurokuma @ Heavy-Duty Boots
Ability: No Guard
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- High Jump Kick
- Hurricane
- High Horsepower
- Sucker Punch

# Sakuya Izayoi — Random Battle Set
Sakuya Izayoi @ Heavy-Duty Boots
Ability: Maid's Trick
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Silver Dagger
- Bitter Blade
- Tidy Up
- Knock Off

# Sanae Kochiya — Random Battle Set
Sanae Kochiya @ Heavy-Duty Boots
Ability: Drizzle
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Wish
- Hurricane
- Weather Ball
- Protect

# Sannyo Komakusa — Random Battle Set
Sannyo Komakusa @ Heavy-Duty Boots
Ability: Black Smoke
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Draco Meteor
- Flamethrower
- Will-O-Wisp
- Recover

# Satono Nishida — Random Battle Set
Satono Nishida @ Heavy-Duty Boots
Ability: Wandering Spirit
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- High Jump Kick
- Spirit Break
- Fiery Dance
- First Impression

# Satori Komeiji — Random Battle Set
Satori Komeiji @ Heavy-Duty Boots
Ability: Recollection
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Substitute
- Psychic Noise
- Amnesia
- Barrier

# Seiga Kaku — Random Battle Set
Seiga Kaku @ Heavy-Duty Boots
Ability: Infiltrator
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Revival Blessing
- Nasty Plot
- Dark Pulse
- Flamethrower

# Seija Kijin — Random Battle Set
Seija Kijin @ Heavy-Duty Boots
Ability: Contrary
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Overheat
- Close Combat
- Knock Off
- Dark Pulse

# Seiran — Random Battle Set
Seiran @ Heavy-Duty Boots
Ability: Guts
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Meteor Mash
- Hammer Arm
- Wood Hammer
- Psycho Cut

# Sekibanki — Random Battle Set
Sekibanki @ Heavy-Duty Boots
Ability: Intimidate
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Night Slash
- Shadow Ball
- Fire Blast
- Mind Blown

# Shou Toramaru — Random Battle Set
Shou Toramaru @ Heavy-Duty Boots
Ability: Pressure
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Dazzling Gleam
- Thunderbolt
- Ice Fang
- Super Fang

# Son Biten — Random Battle Set
Son Biten @ Heavy-Duty Boots
Ability: Magic Guard
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Focus Blast
- Bleakwind Storm
- Psychic Noise
- Aura Sphere

# Star Sapphire — Random Battle Set
Star Sapphire @ Heavy-Duty Boots
Ability: Pixilate
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Tera Starstorm
- U-turn
- Psychic Noise
- Fake Out

# Suika Ibuki — Random Battle Set
Suika Ibuki @ Heavy-Duty Boots
Ability: Demon Parade
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Circle Throw
- Earthquake
- Flare Blitz
- Megahorn

# Sumireko Usami — Random Battle Set
Sumireko Usami @ Heavy-Duty Boots
Ability: Levitate
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Psystrike
- Focus Blast
- Ice Beam
- Shadow Ball

# Sunny Milk — Random Battle Set
Sunny Milk @ Heavy-Duty Boots
Ability: Dazzling
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Flare Blitz
- Play Rough
- Photon Geyser
- Flame Charge

# Takane Yamashiro — Random Battle Set
Takane Yamashiro @ Heavy-Duty Boots
Ability: Pickpocket
EVs: 4 HP / 252 SpA / 252 Spe
Modest Nature
- Leech Seed
- Knock Off
- Leaf Storm
- Surf

# Tenshi Hinanawi — Random Battle Set
Tenshi Hinanawi @ Heavy-Duty Boots
Ability: Sword of Hisou
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Morning Sun
- Mighty Cleave
- Earthquake
- Stealth Rock

# Tewi Inaba — Random Battle Set
Tewi Inaba @ Heavy-Duty Boots
Ability: Huge Power
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Play Rough
- Double-Edge
- Hammer Arm
- Spikes

# Toyosatomimi no Miko — Random Battle Set
Toyosatomimi no Miko @ Heavy-Duty Boots
Ability: Soundproof
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Close Combat
- Spirit Break
- Discharge
- Rapid Spin

# Tsukasa Kudamaki — Random Battle Set
Tsukasa Kudamaki @ Heavy-Duty Boots
Ability: Technician
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Swift
- Ominous Wind
- Baton Pass
- Icy Wind

# Ubame Chirizuka — Random Battle Set
Ubame Chirizuka @ Heavy-Duty Boots
Ability: Sand Force
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Dust Upheaval
- Headlong Rush
- Stone Edge
- U-turn

# Urumi Ushizaki — Random Battle Set
Urumi Ushizaki @ Heavy-Duty Boots
Ability: Heavy Stone
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Stealth Rock
- Stone Edge
- Earthquake
- Flip Turn

# Wakasagihime — Random Battle Set
Wakasagihime @ Heavy-Duty Boots
Ability: Swift Swim
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Water Spout
- Ice Beam
- Headlong Rush
- Rain Dance

# Watatsuki no Toyohime — Random Battle Set
Watatsuki no Toyohime @ Heavy-Duty Boots
Ability: Water Veil
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Hydro Pump
- Lunar Blessing
- Meteor Beam
- Teleport

# Watatsuki no Yorihime — Random Battle Set
Watatsuki no Yorihime @ Heavy-Duty Boots
Ability: Inner Focus
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Drain Punch
- Leaf Blade
- Invoke Amaterasu
- Invoke Ishikori-Dome

# Wriggle Nightbug — Random Battle Set
Wriggle Nightbug @ Heavy-Duty Boots
Ability: Opportunist
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Bug Buzz
- Fire Blast
- Meteor Beam
- Quiver Dance

# Yachie Kicchou — Random Battle Set
Yachie Kicchou @ Heavy-Duty Boots
Ability: Beast Boost
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Knock Off
- Dragon Tail
- Body Press
- Rapid Spin

# Yamame Kurodani — Random Battle Set
Yamame Kurodani @ Heavy-Duty Boots
Ability: Dexterity
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Sticky Web
- Stealth Rock
- Toxic Spikes
- Taunt

# Yatsuhashi Tsukumo — Random Battle Set
Yatsuhashi Tsukumo @ Heavy-Duty Boots
Ability: Motor Drive
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Calm Mind
- Thunder Cage
- Hyper Voice
- Hidden Power Grass

# Yoshika Miyako — Random Battle Set
Yoshika Miyako @ Heavy-Duty Boots
Ability: Heal by Desire
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Bulk Up
- Poison Jab
- Shadow Claw
- Recover

# Yuiman Asama — Random Battle Set
Yuiman Asama @ Heavy-Duty Boots
Ability: Corrupt Data
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Spirit Shackle
- Toxic
- U-turn
- Glare

# Yuugi Hoshiguma — Random Battle Set
Yuugi Hoshiguma @ Heavy-Duty Boots
Ability: Sand Stream
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Mach Punch
- Close Combat
- Earthquake
- Stone Edge

# Yuuma Toutetsu — Random Battle Set
Yuuma Toutetsu @ Heavy-Duty Boots
Ability: Stamina
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Power Trip
- Scald
- Stockpile
- Sludge Bomb

# Zanmu Nippaku — Random Battle Set
Zanmu Nippaku @ Heavy-Duty Boots
Ability: Void
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Nasty Plot
- Forbidden Barrage
- Earth Power
- Hidden Power Poison
```
