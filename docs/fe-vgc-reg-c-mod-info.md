# [Gen 9] Fusion Evolution VGC Reg C — Complete Mod Reference

> Single-file reference generated from the mod source data, canonical Gen 9 move/ability/item descriptions, and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] Fusion Evolution VGC Reg C` (Gen 9 **Doubles VGC**, **Level 50**, Bring 6 Pick 4, Open Team Sheets).
- **Terastallization IS ALLOWED:** include a `Tera Type:` line on every set! (Note: `Ogereena` forms lock Tera Type when holding their corresponding mask, just like Ogerpon.)
- **Level 50 EV math matters:** always output **`Level: 50`** on every set, and optimize EVs for Level 50 breakpoints (multiples of 4 or 8+4; Section 5 shows exact Level 50 Speed Tiers).
- **Item Clause applies:** all 6 Pokémon on a team must hold **different items**.
- **No Megas / No Z-Moves.**
- **Doubles staples matter:** prioritize `Protect`, Fake Out / redirection, speed control (`Tailwind`, `Trick Room`, `Icy Wind`, `Electroweb`), spread moves, and composite-ability synergies (see Section 3a — 240+ custom abilities!).
- **Exact learnsets only:** do NOT assume base Pokémon moves not listed in Section 6.
- **Output format:** standard Pokémon Showdown import/export format including `Level: 50`, `Tera Type:`, exact fusion name, max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves.

## 2. Format Rules, Clauses, Bans & Special Mechanics

- **Format:** `[Gen 9] Fusion Evolution VGC Reg C` (Doubles, Level 50)
- **Description:** Level 50 Doubles VGC (Bring 6, Pick 4, Open Team Sheets) format featuring fused Gen 9 Pokémon and 240+ custom composite abilities.
- **Smogon Thread:** https://www.smogon.com/forums/threads/3748155/
- **FEVGC Spreadsheet:** https://docs.google.com/spreadsheets/d/1DoV2Vk9B2mYxwVQt9ebA2CvygBLk29az3iszycMAh2k/edit#gid=0
- **Ruleset:** `Flat Rules`, `!! Adjust Level = 50`, `Min Source Gen = 9`, `VGC Timer`, `Open Team Sheets`, `Data Mod`
- **Banlist:** None (beyond `Flat Rules` / Item Clause and allowed Regulation A–C tiers).
- **Allowed tiers:** `Reg A`, `Reg B`, `Reg C`, `Reg A NFE`, `Reg A LC`, `Reg B LC`, `Reg C LC`

`Flat Rules` (VGC) imposes **no banned moves** (OHKO, Evasion, and Sleep moves are all legal in VGC), so no moves are tagged `[BANNED]` in Section 6. `Item Clause` applies (no duplicate held items across a 6-Pokémon team).

### Special Mechanics & Excluded Entries

- **Neutralizing Gas / Neutral Match:** `Neutral Match` functions alongside `Neutralizing Gas` to suppress active abilities (`scripts.ts`).
- **Corrosion equivalents:** `Deep Toxin` and `Poison Ivy` can also badly poison/poison Steel and Poison types (`scripts.ts`).
- **Parental Bond-style modifier:** `Young Lion` deals a `0.3×` second hit (`scripts.ts`).
- **Ogereena Masks:** `Hearthflame Mask`, `Wellspring Mask`, and `Cornerstone Mask` give `Ogereena` its corresponding form, `1.2×` attack boost, and `Embody Aspect` on Terastallize.

### Battle-Only / Tera-Only Formes (Not Directly Pickable in Teambuilder)

| Forme | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Note |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Bellicram-Gulping | Water / Electric | Phalacrocoracimorphosis | 100 | 74 | 73 | 102 | 90 | 65 | 504 | Ability: Phalacrocoracimorphosis |
| Bellicram-Gorging | Water / Electric | Phalacrocoracimorphosis | 100 | 74 | 73 | 102 | 90 | 65 | 504 | Ability: Phalacrocoracimorphosis |
| Klefikyu-Unlocked | Ghost / Fairy | Torsion | 56 | 90 | 85 | 65 | 99 | 85 | 480 | Battle-only |
| Ogereena-Teal-Tera | Grass | Embody Aspect (Teal) | 77 | 120 | 91 | 55 | 97 | 110 | 550 | From Ogereena |
| Ogereena-Wellspring-Tera | Grass / Water | Embody Aspect (Wellspring) | 77 | 120 | 91 | 55 | 97 | 110 | 550 | Item: Wellspring Mask |
| Ogereena-Hearthflame-Tera | Grass / Fire | Embody Aspect (Hearthflame) | 77 | 120 | 91 | 55 | 97 | 110 | 550 | Item: Hearthflame Mask |
| Ogereena-Cornerstone-Tera | Grass / Rock | Embody Aspect (Cornerstone) | 77 | 120 | 91 | 55 | 97 | 110 | 550 | Item: Cornerstone Mask |

## 3. Custom & Modified Abilities, Moves, and Items

### 3a. Custom & Modified Abilities (242)

| Ability | Description |
| --- | --- |
| Abominable | Ice Body + Slush Rush |
| Aerial Force | Levitate + Stakeout |
| Afatpability | This Pokemon takes half damage from STAB moves. |
| Air Drive | Quark Drive + Levitate |
| All-Seeing | Frisk + No Guard |
| Anger Shield | Shields Down + Anger Shell |
| Armor Confidence | Moxie + Shell Armor |
| Armor Surge | Shell Armor + Psychic Surge |
| Aroma Tricks | Protects allies from losing their items, as well as Attract, Taunt, Disable, Encore, Torment, and Heal Block. |
| Automaton of Ruin | Vessel of Ruin + Light Metal |
| Berry Diet | Cheek Pouch + Unburden |
| Berry Feast | Gluttony + Unburden |
| Blade Edge | Moxie + Sharpness |
| Blazing Passion | Reckless + Blaze |
| Boiling Spot | At 1/3 or less of its max HP, this Pokemon's offensive stat is 1.5x with Water & Fire attacks. |
| Brave Look | Intimidate + Keen Eye |
| Breaking Character | Mold Breaker + Moxie |
| Brilliant Bugs | At 1/3 max HP, or if this Pokémon's ally is a Bug-Type, this Pokemon's Sp. Atk is 1.5x. |
| Brute Bird | Guard Dog + Sheer Force |
| Bubble Burster | Mold Breaker + Water Bubble |
| Bullet Veil | Sand Veil + Bulletproof |
| Careless | Reckless + Guts |
| Clueless | Oblivious + Telepathy |
| Clumping Up | Water Compaction + Water Absorb |
| Combative | If a foe lowers this Pokemon's stats, this Pokemon steals its item and gains +2 Attack. |
| Comedy Central | User's status moves have +1 priority. Draws status moves to itself. |
| Cryowarning | Snow Warning + Ice Body |
| Cute Fruit | Ripen + Cute Charm |
| Daft Shield | Shell Armor + Unaware |
| Dawn Riser | Chlorophyll + Early Bird |
| Deep Toxin | Corrosion + Infiltrator |
| Desert Shot | Sand Veil + Sniper |
| Dino Might | Effects of Sheer Force. If Sandstorm is active, secondary effects have a 25% to not activate on this Pokemon. |
| Dissolution | If Rain is active, this Pokemon's evasiveness is 1.25x. |
| Dive Goggles | Tinted Lens + Water Absorb |
| Dog of Ruin | Effects of Sword of Ruin. This Pokemon can't be forced to switch out. |
| Dominate | Intimidate + No Guard |
| Down In Flames | Reckless + Blaze |
| Durian Breath | Stench + Chlorophyll |
| Dusty Bugs | At 1/3 or less of its max HP, 1.5x damage on moves with secondary effects. Immune to secondary effects. |
| Eerie Flames | Bounces back certain status moves. Flash Fire boost when it does. |
| Electric Dust | Shield Dust + Motor Drive |
| Eliminate | Effects of Intimidate and Hyper Cutter. |
| Embody Aspect (Cornerstone) *(Modified vanilla)* | Terastallized Cornerstone Mask Ogerpon: On switch-in, Defense is raised by 1 stage. |
| Embody Aspect (Hearthflame) *(Modified vanilla)* | Terastallized Hearthflame Mask Ogerpon: On switch-in, Attack is raised by 1 stage. |
| Embody Aspect (Teal) *(Modified vanilla)* | Terastallized Teal Mask Ogerpon: On switch-in, Speed is raised by 1 stage. |
| Embody Aspect (Wellspring) *(Modified vanilla)* | Terastallized Wellspring Mask Ogerpon: On switch-in, Special Defense is raised by 1 stage. |
| Excavate | This Pokemon's Normal-type moves become Ground type and have 1.2x power. |
| Fast Flame | If this Pokemon flinches, its Speed is raised by 1 stage and the attacker is burned. |
| Fast Venom | Chlorophyll + Effect Spore |
| Fat Cat | Thick Fat + Blaze |
| Feeding Frenzy | Effects of Gluttony & Flash Fire. User gains Flash Fire when it eats a berry. |
| Fight and Flight | Levitate + Defiant |
| Fighting Fury | If this Pokemon flinches, it gains +1 Attack. |
| Focus Falls | Torrent + Inner Focus |
| Forbidden Garden | While this Pokemon is active, opposing Pokemon can't use Grass moves or Berries. |
| Freaky Eyes | Compound Eyes + Unnerve |
| Friendly Looks | Friend Guard + Compound Eyes |
| Friendly Prank | This Pokemon's allies take 0.75x damage from attacks and are immune to Prankster-boosted moves. |
| Frightened Cub | Speed is raised 1 stage if hit by a Bug-, Dark-, Water-, or Ghost-type attack, or Intimidated. |
| From Ashes | Regenerator + Frisk |
| Frostbite | Strong Jaw + Sheer Force |
| Gangly | Reckless + Pickup |
| Germinate | This Pokemon's Speed is doubled and its Grass moves deal 1.5x damage after losing its item. |
| Ghoul Fire | Speed is raised 1 stage if hit by a Bug-, Dark-, Fire- or Ghost-type move; Immunity to those types. |
| Glacier | Sturdy + Thick Fat |
| Goldfish Brain | Oblivious + Adaptability |
| Goo With The Flow | This Pokemon can't be confused or have its Speed lowered. |
| Goo-Getter | This Pokemon gets +2 SpA if a foe lowers its stats and +1 Spe if hit by contact. |
| Green Thumbs | Shed Skin + Overgrow |
| Grim Plumage | Fluffy + Big Pecks |
| Growing Grass | Own Tempo + Chlorophyll |
| Guards Up | This Pokemon shudders if any foe has Reflect/Light Screen/Aurora Veil/Substitute. |
| Healing Burns | 30% chance to heal ally's status each turn or if they get hit by a contact move. |
| Healthy Drink | Rain Dish + Regenerator |
| Healthy Lunch | Stamina + Harvest |
| Heatblade | User's slicing moves deal 1.5x damage. User is immune to slicing moves. |
| Heavy Drive | Quark Drive + Heavy Metal |
| Hero Ego | Justified + Moxie |
| High Energy | Prevents the use of sleep-inducing moves while the user is active. |
| Hit and Run | This Pokemon's status moves have no competitive use. |
| Humourless | This Pokémon is immune to Sound-based moves and priority moves. |
| Hunger Fate | Intimidate + Gluttony |
| Hungry Eyes | Gluttony + Keen Eye |
| Hydrophilic | Water Absorb + Swift Swim |
| Hydrostatic Pressure | Pressure + Mega Launcher |
| Hydrotechnic | Technician + Swift Swim |
| Hydrovision | Keen Eye + Hydration |
| Hyperfocus | This Pokemon's crit ratio is increased by 1 stage. Cannot be struck by a crit or flinched. |
| Ice Age | Sheer Force + Own Tempo |
| Incorporate | Intimidate + Inner Focus |
| Inflame | Blaze + Intimidate |
| Inner Fat | Inner Focus + Thick Fat |
| Inner Power | This Pokemon can't be flinched and foes that attempt to flinch this Pokemon lose 1/8 of their max HP. |
| Iron Diet | Prevents opposing Steel-type Pokemon from eating berries. |
| Item Lockdown | Identifies the foe's items on switch-in. Foes can't use their items while this Pokemon is active. |
| Item Meddler | Identifies all foes' items and gives one to its ally if they don't have one. |
| Jade Drive | Highest stat can't be dropped by foe. Electric Terrain or Booster Energy: highest stat is 1.3x, or 1.5x if Spe. |
| Jelly-Filled Drive | Quark Drive + Commander. Gives Great Dozo a Paradox boost based on Iron Onigiri form. |
| Jolt Spores | Sets Electric Terrain on switch-in or when hit by a move. |
| Juicy Aim | Sniper + Unnerve |
| Keen Swim | Keen Eye + Swift Swim |
| Kelp Power | Torrent + Overgrow |
| Knight's Eye | Keen Eye + Shell Armor |
| Leaf Coat | This Pokemon is immune to status conditions, powder moves, weather damage, and Effect Spore. |
| Light Armor | If hit by a physical move, -1 Def, +2 Spe, halved weight. |
| Lithoproof | Solid Rock + Bulletproof |
| Litnitwit | Unaware + Flash Fire |
| Long Moxie | Long Reach + Moxie |
| Love of Ruin | Tablets of Ruin + Overcoat |
| Lunch With Friends | Gluttony + Friend Guard |
| Magic Drive | Quark Drive + Magician |
| Magic Sticks | Sticky Hold + Magic Guard |
| Magic Surge | Torrent + Misty Surge |
| Malfunction | Foes that lower this Pokemon's stats lose the effects of their item until they switch out. |
| Malware | Download + Pressure |
| Marine Menace | Torrent + Swift Swim |
| Metagaming | Inner Focus + Competitive. Competitive still activates when Intimidated. |
| Migrate | Intimidate + Guts |
| Mind Align | Attack is raised 1 stage if hit by a Grass move or ally's moves; Grass & Ally move immunity. |
| More Burdens | Pickup + Unburden |
| Move Mastery | This Pokemon's SE moves deal 1.25x damage, and its NvE moves deal 2x damage. |
| Murky Water | Torrent + Stench |
| Negative Awareness | At 1/3 max HP, or if this Pokémon's ally is a Bug-Type, this Pokemon's Sp. Atk is 1.5x. |
| Neutral Match | Competitive + Neutralizing Gas |
| Neutral Polarity | On switch-in, opposing Steel-types have their stat changes reset. |
| Night Snack | Cud Chew + Insomnia |
| Night Vision | Adaptability + Frisk |
| Nightly Jokes | This Pokemon is immune to status moves and its own have +1 priority. |
| Nudibranch | Storm Drain + Adaptability |
| Oasis Lunch | Cud Chew + Sand Rush |
| Obliterate | Intimidate + Tough Claws |
| Obsidian Body | Pokemon making contact have a 30% chance to be burnt. Foes can't lower this Pokemon's stats or burn it. |
| Off-Scale | Unburden + Toxic Debris |
| Overbloom | Flower Veil + Overgrow |
| Overguts | Guts + Overgrow |
| Overprepared | Anticipation + Adaptability |
| Own Tides | Own Tempo + Water Absorb |
| Parroting | Uses a dance or sound move after another Pokemon does. Takes 0.5x damage from dance and sound moves. |
| Pea Brain | Leaf Guard + Rock Head |
| Pestilence | This Pokemon's attacks do 1.25x damage to non-Bug targets; 0.75x on Bugs. |
| Phalacrocoracimorphosis | When hit after Electric move, attacker loses 1/4 max HP and -1 Def/Para, defender is charged. |
| Phantom Drive | Quark Drive + Long Reach |
| Pick Tempo | Own Tempo + Pickpocket |
| Pocket Sand | On switch-in, shudders if any foe has a SE/OHKO move. After shuddering, this Pokemon's evasiveness is 1.25x. |
| Poison Ivy | Overgrow + Corrosion |
| Polar Power | Sheer Force + Slush Rush |
| Polarity | Competitive + Static |
| Poultry of Ruin | Beads of Ruin + Blaze |
| Prideful | Scrappy + Moxie |
| Protoavian | Highest stat can't be dropped by foe. Sunny Day or Booster Energy: highest stat is 1.3x, or 1.5x if Spe. |
| Protodyschronometria | This Pokemon ignores other Pokemon's Paradox boosters when taking or doing damage. |
| Protolithos | Protosynthesis + Clear Body |
| Protoneuron | Protosynthesis + Telepathy |
| Protopyre | Sunny Day active, Booster Energy used or HP drops below 1/3 max HP: highest stat is 1.3x, or 1.5x if Speed. |
| Protorefraction | Protosynthesis + Mirror Armor |
| Prototoxin | Protosynthesis + Poison Heal. Gains Paradox boost when poisoned. |
| Pyrotechnic | Flash Fire + Technician |
| Quick Delivery | Chlorophyll + Gluttony |
| Quickstart | On switch-in, this Pokemon's Attack and Speed are doubled for 5 turns. |
| Recollect | Regenerator + Unaware |
| Rekindle | Regenerator + Flash Fire |
| Respark | Regenerator + Lightning Rod |
| Restless Speed | Can't be flinched or put to sleep. +1 Speed if either is attempted. |
| Revitalize | Cursed Body + Regenerator |
| Rival Group | This Pokemon's moves have 1.3x accuracy on same gendered targets, 0.7x on opposite gendered. |
| Robin | This Pokemon's physical attacks deal 1.5x damage and steal items, but have 0.8x accuracy. |
| Rock Feet | Quick Feet + Rock Head |
| Rockability | Rock Head + Adaptability |
| Root Snap | This Pokemon's moves ignore ability-based immunities |
| Rough Body | Clear Body + Heatproof |
| Royal Guard | Queenly Majesty + Defiant |
| Rustle Rage | Effects of Anger Point and Hyper Cutter. |
| Sacrifice | When this Pokemon faints, the replacement is healed by 1/4 of its max HP. |
| Safe Entry | This Pokemon cannot be inflicted with status when switching in. |
| Saltwater Sauna | Ghost/Fire/Water-type moves against this Pokemon deal 0.5x damage; can't be statused. |
| Sand Scatter | On switch-in, shudders if any foe has a SE/OHKO move. After shuddering, user's Ground/Rock/Steel attacks do 1.3x. |
| Sandproof | Sand Stream + Bulletproof |
| Sappy Jest | User's status moves have +1 priority. User is immune to priority moves. |
| Scavenge | This Pokemon's heals 33% of its HP after KOing a foe or eating a berry. |
| Sea Monster | Intimidate + Torrent |
| Seize the Moment | (Placeholder) If a screen is set on the foe's side of the field, it is also set on this Pokemon's side of the field. |
| Sharpshooter | Sharpness + Sand Rush |
| Sheer Bird | Sheer Force + Early Bird |
| Shock Horror | Lightning Rod + Unnerve |
| Sirocco | Sheer Force + Wind Rider |
| Skincare | Effects of Storm Drain. 30% chance of +1 SpA when hit by contact. |
| Slapstick | Prankster + Volt Absorb |
| Slow Bugs | User's Bug moves deal 1.5x damage, but move last in their priority bracket. |
| Sly Slime | User's moves ignore screens and Substitute. -1 Speed to hit foes behind screens or Substitute. |
| Smell The Courage | Protects user/allies from status, Attract, Disable, Encore, Heal Block, Taunt, and Torment. |
| Smelly Touch | This Pokemon's contact moves have a 30% chance of replacing the target's ability with Smelly Touch. |
| Smelting | Good as Gold + Flash Fire |
| Smoke Absorb | White Smoke + Water Absorb |
| Snow Layers | Snow Warning + Adaptability |
| Snow Problem | If Snow is active, this Pokemon heals 1/16 of its max HP each turn and its evasiveness is 1.25x. |
| Solar Panel | Battery + Chlorophyll |
| Solar Radiation | Drought + Poison Point |
| Somnoproof | Heatproof + Insomnia |
| Soulstone | Sand Rush + Rocky Payload |
| Speed Demon | Speed Boost + Chlorophyll |
| Speedy | At the end of every turn and after KOing a foe, this Pokemon's Speed goes up by 1 stage. |
| Speedy Fire | This Pokemon's Fire attacks do 1.5x damage if hit by one Fire move; Fire immunity. |
| Static Dust | Shield Dust + Static |
| Stormy Sight | Keen Eye + Drizzle |
| Stress Eating | On switch-in, this Pokemon shudders and attempts to eat its berry if any foe has a supereffective or OHKO move. |
| Strong Armor | Weak Armor + Sheer Force |
| Sturdy Fire | Sturdy + Flash Fire |
| Summer Bugs | In Sun, this Pokemon's Speed is doubled and its Bug moves deal 2x damage. |
| Summer Heat | Heatproof + Chlorophyll |
| Sun Away | If Sunny Day is active, this Pokemon's Speed is doubled. |
| Sun Bathe | In Sun, this Pokemon's Speed and Accuracy are doubled. |
| Sunlit Flight | Levitate + Chlorophyll |
| Supercharming Syrup | Lowers the foe's evasiveness on switch once per battle. 30% chance to lower the evasiveness of foes making contact. |
| Surgeon Eye | Regenerator + Analytic |
| Synchscale | Synchronize + Marvel Scale |
| Tea Party Host | Hospitality + Healer |
| Teamwork | Symbiosis + Leaf Guard |
| Tectonic Power | Mold Breaker + Sand Force |
| Telescopic Sight | Keen Eye + Sniper |
| Thick Pressure | Thick Fat + Pressure |
| Tinted Veil | Water Veil + Tinted Lens |
| Torsion | Effects of Disguise. Gains the effects of Prankster when disguise is broken. |
| Tough Brains | Sturdy + Own Tempo |
| Toxic Drive | Toxic Chain + Quark Drive |
| Toxic Links | Toxic Chain + Skill Link |
| Toxicologist | Poison Touch + Technician |
| Tuff Claws | This Pokemon's contact moves deal 1.2x damage. |
| Tundra Rush | Slush Rush + Sand Rush |
| Tundra Veil | Snow Cloak + Sand Veil |
| Underestimate | Intimidate + Reckless |
| Unfiltered | Contrary + Filter |
| Unfriend Guard | Friend Guard + No Guard |
| Unsettling | While this Pokemon is active, foes can't eat berries. Ignores burn Attack drop. |
| Venom Glare | Toxic Chain + Intimidate |
| Visual Learner | Trace + Frisk |
| Vital Scales | Ice Scales + Vital Spirit |
| Weather Preview | Snow Cloak + Anticipation |
| Wet Bugs | Swift Swim + Swarm |
| Wind Drive | Electric Terrain active, Booster Energy used, hit by a wind move, or Tailwind begins: highest stat is 1.3x, or 1.5x if Speed. Wind move immunity. |
| Wind Energy | Raises the user's SpA by 1 stage when hit by Electric or wind, or when Tailwind begins; Wind & Electric immunity. Redirects Electric. |
| Zappy Sap | This Pokemon draws Electric moves to itself to raise Sp. Atk by 1; Electric immunity. |

### 3b. Custom & Modified Moves (3)

| Move | Type | Cat | BP | Acc | PP | Prio | Description |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| Ivy Cudgel | Grass | Physical | 100 | 100% | 10 | 0 | High critical hit ratio. Type depends on user's form. |
| Order Up | Dragon | Physical | 80 | 100% | 10 | 0 | Curly\|Droopy\|Stretchy eaten: +1 Atk\|Def\|Spe. |
| Parting Shot | Dark | Status | — | 100% | 20 | 0 | Lowers target's Atk, Sp. Atk by 1. User switches. |

### 3c. Custom & Modified Items (4)

| Item | Effect / Description |
| --- | --- |
| Booster Energy *(Modified vanilla)* | Activates abilities with Protosynthesis or Quark Drive effects. Single use. |
| Cornerstone Mask | Ogereena-Cornerstone: 1.2x power attacks; Terastallize to gain Embody Aspect. |
| Hearthflame Mask | Ogereena-Hearthflame: 1.2x power attacks; Terastallize to gain Embody Aspect. |
| Wellspring Mask | Ogereena-Wellspring: 1.2x power attacks; Terastallize to gain Embody Aspect. |

## 4. All Legal Pokémon — Summary Table (189 Entries)

| Tier | Pokémon | Types | Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Reg A | Araquaton | Water / Steel | Bubble Burster / Own Tides (H) | 76 | 72 | 90 | 60 | 132 | 68 | 498 | 97.4 | — |
| Reg A | Armarizor | Fire / Steel | Pyrotechnic / Light Armor (H) | 77 | 95 | 100 | 109 | 80 | 70 | 531 | 101.5 | — |
| Reg A | Bravitry | Normal / Dark | Sirocco / Sun Bathe / Combative (H) | 95 | 118 | 67 | 73 | 67 | 90 | 510 | 50.3 | — |
| Reg A | Ceruleavor | Fire / Rock | Heatblade / Strong Armor (H) | 81 | 130 | 87 | 63 | 85 | 85 | 531 | 75.5 | — |
| Reg A | Cryomagius | Ice / Ghost | Levitate | 70 | 55 | 55 | 120 | 120 | 105 | 525 | 76.2 | — |
| Reg A | Empozing-Galar | Water / Fairy | Magic Surge / Neutral Match (H) | 74 | 88 | 104 | 98 | 85 | 60 | 509 | 50.3 | — |
| Reg A | Exeggoliva-Alola | Grass / Dragon | Grassy Surge / Harvest (H) | 86 | 107 | 87 | 125 | 92 | 42 | 539 | 231.9 | — |
| Reg A | Fablapple | Fairy / Dragon | Supercharming Syrup / Magic Sticks / Recollect (H) | 100 | 75 | 91 | 107 | 85 | 52 | 510 | 66.5 | — |
| Reg A | Frosmivire | Bug / Electric | Electric Dust / Vital Scales (H) | 80 | 95 | 70 | 110 | 90 | 80 | 525 | 90.3 | — |
| Reg A | Galvillon | Electric / Flying | Friendly Looks / Freaky Eyes / Dusty Bugs (H) | 75 | 65 | 55 | 100 | 55 | 100 | 450 | 15.7 | — |
| Reg A | Garganacoal | Rock | Saltwater Sauna / Obsidian Body / Sturdy Fire (H) | 105 | 100 | 125 | 63 | 90 | 32 | 515 | 275.3 | — |
| Reg A | Genglizar | Ghost / Dragon | Revitalize | 70 | 80 | 62 | 107 | 70 | 126 | 515 | 51.8 | — |
| Reg A | Gholdentales | Steel / Fire | Smelting | 81 | 75 | 85 | 111 | 95 | 93 | 540 | 25 | — |
| Reg A | Glacetales-Alola | Ice / Fairy | Snow Cloak / Cryowarning (H) | 69 | 63 | 92 | 105 | 97 | 107 | 533 | 22.9 | — |
| Reg A | Hattelure | Ghost / Fairy | Eerie Flames / Guards Up / Healing Burns (H) | 58 | 72 | 92 | 145 | 96 | 62 | 525 | 19.7 | — |
| Reg A | Haxocross | Dragon / Bug | Pestilence / Breaking Character / Unsettling (H) | 78 | 136 | 82 | 51 | 82 | 91 | 520 | 79.8 | — |
| Reg A | Honchkario | Steel / Dark | Restless Speed / Hyperfocus / Hero Ego (H) | 85 | 123 | 61 | 110 | 61 | 90 | 530 | 40.7 | — |
| Reg A | Incineboar | Fire / Dark | Inflame / Blazing Passion (H) | 102 | 119 | 85 | 92 | 85 | 62 | 545 | 116.5 | — |
| Reg A | Indeechu-F-Alola | Electric / Psychic | Electric Surge | 70 | 70 | 60 | 95 | 100 | 100 | 495 | 24.5 | — |
| Reg A | Jumpathra | Psychic / Flying | Seize the Moment / Safe Entry / Speed Demon (H) | 85 | 57 | 65 | 98 | 77 | 107 | 489 | 46.5 | — |
| Reg A | Kingturne | Dark / Dragon | Hydrophilic / Desert Shot (H) | 77 | 105 | 77 | 105 | 77 | 85 | 526 | 114.7 | — |
| Reg A | Krookorott-Hisui | Dark / Water | Sea Monster / Blade Edge (H) | 100 | 115 | 80 | 85 | 70 | 90 | 540 | 77.3 | — |
| Reg A | Laprossand | Water / Ground | Clumping Up / Dissolution (H) | 110 | 80 | 95 | 105 | 85 | 50 | 525 | 235 | — |
| Reg A | Luxraptor | Electric / Flying | Underestimate / Migrate (H) | 92 | 120 | 82 | 72 | 69 | 85 | 520 | 33.5 | — |
| Reg A | Lycanros-Dusk-Paldea-Combat | Rock / Fighting | Obliterate | 90 | 113 | 85 | 42 | 70 | 105 | 505 | 56.7 | — |
| Reg A | Lycanros-Midday-Paldea-Aqua | Rock / Water | Eliminate / Oasis Lunch / Fighting Fury (H) | 85 | 117 | 85 | 42 | 67 | 109 | 505 | 56.7 | — |
| Reg A | Lycanros-Midnight-Paldea-Blaze | Rock / Fire | Dominate / Night Snack / Rustle Rage (H) | 95 | 115 | 90 | 42 | 72 | 91 | 505 | 56.7 | — |
| Reg A | Mausaiai | Normal / Poison | Friendly Prank / Berry Diet / Toxicologist (H) | 68 | 85 | 67 | 72 | 73 | 110 | 475 | 14.8 | — |
| Reg A | Mausaiai-Four | Normal / Poison | Friendly Prank / Berry Diet / Toxicologist (H) | 68 | 85 | 67 | 72 | 73 | 110 | 475 | 15 | — |
| Reg A | Megaflor | Fairy / Grass | Overbloom / Teamwork (H) | 89 | 73 | 84 | 105 | 127 | 77 | 555 | 55.3 | — |
| Reg A | Meowsdra-F | Psychic / Dragon | Root Snap / Hydrovision / Goo-Getter (H) | 82 | 74 | 73 | 99 | 115 | 92 | 535 | 79.5 | — |
| Reg A | Meowsdra-Hisui | Psychic / Steel | Sly Slime / Sappy Jest / Knight's Eye (H) | 80 | 74 | 88 | 96 | 115 | 82 | 535 | 171.3 | — |
| Reg A | Miensphlosion-Hisui | Fire / Fighting | Down In Flames / From Ashes (H) | 79 | 106 | 72 | 107 | 72 | 104 | 540 | 52.7 | — |
| Reg A | Noctoed | Water / Flying | Dive Goggles / High Energy / Stormy Sight (H) | 95 | 62 | 62 | 88 | 98 | 90 | 495 | 37.4 | — |
| Reg A | Oinksler | Normal / Fighting | Smelly Touch / Berry Feast / Thick Pressure (H) | 95 | 125 | 67 | 49 | 80 | 102 | 518 | 81.5 | — |
| Reg A | Pincunguss | Electric / Grass | Jolt Spores / Respark (H) | 81 | 93 | 82 | 90 | 82 | 22 | 450 | 5.8 | — |
| Reg A | Porynoir-Z | Normal / Ghost | Night Vision / Malware (H) | 65 | 90 | 102 | 116 | 105 | 67 | 545 | 70.3 | — |
| Reg A | Quaquadueye-Hisui | Water / Fighting | Kelp Power / Prideful (H) | 86 | 116 | 80 | 90 | 85 | 83 | 540 | 49.5 | — |
| Reg A | Revarantis | Poison / Grass | Leaf Coat / Unfiltered (H) | 75 | 112 | 90 | 87 | 78 | 67 | 509 | 69.3 | — |
| Reg A | Rhyperluna | Ground / Normal | Careless / Lithoproof / Shock Horror (H) | 122 | 140 | 117 | 50 | 71 | 50 | 550 | 286.4 | — |
| Reg A | Sabliados | Ghost / Poison | Telescopic Sight / Slow Bugs / Nightly Jokes (H) | 60 | 85 | 75 | 65 | 70 | 45 | 400 | 22.3 | — |
| Reg A | Salazzern | Flying / Poison | Deep Toxin / Clueless (H) | 86 | 67 | 75 | 104 | 75 | 120 | 527 | 53.6 | — |
| Reg A | Samureedee | Psychic / Water | Focus Falls / Armor Surge (H) | 78 | 82 | 70 | 106 | 82 | 82 | 500 | 61.3 | — |
| Reg A | Sandslash-Crossbreed | Ground / Ice | Tundra Veil / Tundra Rush (H) | 75 | 120 | 115 | 35 | 60 | 65 | 470 | 34.8 | — |
| Reg A | Scrafdent | Normal / Fighting | Scavenge / Hunger Fate (H) | 112 | 92 | 105 | 50 | 95 | 39 | 493 | 18 | — |
| Reg A | Serpeblim | Grass / Ghost | Germinate / Sacrifice (H) | 115 | 80 | 70 | 85 | 75 | 105 | 530 | 39 | — |
| Reg A | Slowzone-Galar | Poison / Electric | Surgeon Eye / Neutral Polarity / Tough Brains (H) | 90 | 67 | 97 | 121 | 110 | 45 | 530 | 129.8 | — |
| Reg A | Spiritzer | Dark / Water | Hydrostatic Pressure | 70 | 82 | 98 | 115 | 98 | 47 | 510 | 71.7 | — |
| Reg A | Torklod | Fire / Poison | Smoke Absorb / Solar Radiation / Daft Shield (H) | 100 | 80 | 100 | 85 | 85 | 20 | 470 | 151.7 | — |
| Reg A | Toxtricorio | Flying / Electric | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Amped-Baile | Fire / Electric | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Amped-Pau | Psychic / Electric | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Amped-Sensu | Ghost / Electric | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Low-Key-Baile | Fire / Poison | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Low-Key-Pau | Psychic / Poison | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Low-Key-Pom-Pom | Electric / Poison | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Toxtricorio-Low-Key-Sensu | Ghost / Poison | Parroting | 75 | 84 | 70 | 106 | 70 | 104 | 509 | 21.7 | — |
| Reg A | Tropisdale | Flying / Ground | Growing Grass / Healthy Lunch / Inner Power (H) | 100 | 100 | 95 | 63 | 97 | 43 | 498 | 510 | — |
| Reg A | Tyranaught | Rock / Fighting | Forbidden Garden / Sandproof (H) | 94 | 130 | 123 | 84 | 87 | 62 | 580 | 146 | — |
| Reg A | Venuvolt | Poison / Bug | Sunlit Flight | 78 | 76 | 86 | 142 | 87 | 61 | 530 | 72.5 | — |
| Reg A | Victreevile | Grass / Poison | Quick Delivery / Fast Venom (H) | 77 | 92 | 75 | 105 | 80 | 80 | 509 | 17.1 | — |
| Reg A | Wigglylurk | Fairy / Ghost | All-Seeing / Tuff Claws / Malfunction (H) | 114 | 114 | 62 | 70 | 65 | 50 | 475 | 171 | — |
| Reg A | Wyrdguru | Normal / Psychic | Incorporate / Item Meddler / Mind Align (H) | 105 | 82 | 80 | 101 | 95 | 62 | 525 | 85.6 | — |
| Reg A | Yanroar | Bug / Fire | Move Mastery / Item Lockdown / Speedy (H) | 86 | 72 | 79 | 112 | 61 | 100 | 510 | 66.5 | — |
| Reg B | Bellicram | Water / Electric | Phalacrocoracimorphosis | 100 | 74 | 73 | 102 | 90 | 65 | 504 | 65.5 | — |
| Reg B | Bellotcha | Grass / Ghost | Tea Party Host / Summer Heat (H) | 73 | 70 | 101 | 121 | 90 | 60 | 515 | 4 | — |
| Reg B | Bellotcha-Masterpiece | Grass / Ghost | Tea Party Host / Summer Heat (H) | 73 | 70 | 101 | 121 | 90 | 60 | 515 | 4 | — |
| Reg B | Brute Bink | Dark / Fairy | Protolithos | 81 | 101 | 125 | 65 | 125 | 53 | 550 | 13.4 | — |
| Reg B | Flutter Voir | Fairy / Psychic | Protoneuron | 61 | 61 | 61 | 131 | 125 | 121 | 560 | 26.2 | — |
| Reg B | Glider Wing | Bug / Ground | Prototoxin | 95 | 117 | 103 | 65 | 91 | 89 | 560 | 67.3 | — |
| Reg B | Great Dozo | Fighting / Water | Protodyschronometria | 133 | 115 | 123 | 69 | 59 | 61 | 560 | 270 | — |
| Reg B | Inteledoom | Water / Fire | Boiling Spot / Juicy Aim (H) | 72 | 87 | 57 | 127 | 72 | 117 | 532 | 40.1 | — |
| Reg B | Iron Avian-Hisui | Fire / Psychic | Jade Drive | 96 | 76 | 66 | 126 | 90 | 104 | 558 | 39.7 | — |
| Reg B | Iron Bramble | Ground / Ghost | Wind Drive | 80 | 114 | 98 | 76 | 70 | 100 | 538 | 123 | — |
| Reg B | Iron Copper | Fighting / Steel | Heavy Drive | 148 | 140 | 88 | 66 | 68 | 40 | 550 | 515.4 | — |
| Reg B | Iron Deciduous | Fighting / Ghost | Phantom Drive | 76 | 118 | 82 | 118 | 82 | 102 | 578 | 25 | — |
| Reg B | Iron Fly | Rock / Ground | Air Drive | 90 | 118 | 96 | 76 | 82 | 102 | 564 | 192.5 | — |
| Reg B | Iron Fox | Ice / Fire | Magic Drive | 66 | 74 | 100 | 120 | 80 | 120 | 560 | 25 | — |
| Reg B | Iron Onigiri | Dark / Water | Jelly-Filled Drive | 82 | 66 | 74 | 122 | 88 | 108 | 540 | 59.5 | — |
| Reg B | Iron Onigiri-Droopy | Dark / Water | Jelly-Filled Drive | 82 | 66 | 74 | 122 | 88 | 108 | 540 | 59.5 | — |
| Reg B | Iron Onigiri-Stretchy | Dark / Water | Jelly-Filled Drive | 82 | 66 | 74 | 122 | 88 | 108 | 540 | 59.5 | — |
| Reg B | Kilowachu | Electric / Flying | Wind Energy / Polarity (H) | 70 | 80 | 60 | 105 | 70 | 120 | 505 | 34.3 | — |
| Reg B | Moon Knight | Dragon / Steel | Protorefraction | 101 | 119 | 89 | 55 | 93 | 103 | 560 | 227.5 | — |
| Reg B | Sandy Apes | Ground / Fighting | Protopyre | 81 | 93 | 85 | 117 | 79 | 115 | 570 | 57.5 | — |
| Reg B | Sceptimora | Grass / Rock | Poison Ivy / Off-Scale (H) | 80 | 70 | 77 | 130 | 85 | 103 | 545 | 48.6 | — |
| Reg B | Scream Buzz | Fairy / Dark | Protoavian | 115 | 65 | 105 | 60 | 105 | 105 | 555 | 23.8 | — |
| Reg B | Skelenine | Fire | Inflame / Litnitwit (H) | 99 | 99 | 100 | 105 | 77 | 80 | 560 | 240.8 | — |
| Reg C | Abomascott | Grass / Fairy | Drought / Humourless (H) | 75 | 79 | 80 | 86 | 80 | 106 | 506 | 71.1 | — |
| Reg C | Annihisprit | Psychic / Ghost | Fight and Flight | 95 | 110 | 92 | 97 | 97 | 85 | 576 | 28.2 | — |
| Reg C | Avatitan-Hisui | Rock / Ice | Glacier / Frostbite / Abominable (H) | 132 | 125 | 124 | 39 | 45 | 70 | 535 | 481.2 | — |
| Reg C | Azurus-Therian | Psychic / Electric | Earth Eater | 77 | 115 | 70 | 135 | 75 | 108 | 580 | 30.7 | — |
| Reg C | Bearligatr | Ice / Water | Polar Power / Marine Menace (H) | 90 | 120 | 90 | 74 | 81 | 80 | 535 | 174.4 | — |
| Reg C | Bombirdstone | Ghost / Flying | Soulstone / Grim Plumage (H) | 71 | 105 | 100 | 55 | 100 | 75 | 506 | 29 | — |
| Reg C | Chi-Ken | Dark / Fire | Poultry of Ruin | 70 | 100 | 75 | 125 | 95 | 100 | 565 | 28.5 | — |
| Reg C | Cruelus-Therian | Flying / Poison | Healthy Drink | 80 | 85 | 75 | 110 | 105 | 110 | 565 | 59 | — |
| Reg C | Dogicannon | Flying / Fighting | Toxic Links / Brute Bird (H) | 84 | 124 | 105 | 66 | 90 | 70 | 539 | 59 | — |
| Reg C | Dunce Fire | Normal / Fire | Protosynthesis | 115 | 107 | 101 | 81 | 91 | 75 | 570 | 314.6 | — |
| Reg C | Excaluza | Water / Steel | Sharpshooter / Tectonic Power (H) | 110 | 118 | 66 | 64 | 65 | 89 | 512 | 65.2 | — |
| Reg C | Floakix | Water / Bug | Wet Bugs / Tinted Veil (H) | 79 | 110 | 66 | 68 | 52 | 115 | 490 | 25.5 | — |
| Reg C | Goleaf | Grass / Ground | Pea Brain / Sand Rush (H) | 72 | 120 | 130 | 57 | 65 | 85 | 529 | 162.8 | — |
| Reg C | Illuminun | Bug / Electric | Slapstick / Negative Awareness (H) | 62 | 43 | 67 | 74 | 85 | 105 | 436 | 11 | — |
| Reg C | Iron Monkey | Steel / Psychic | Toxic Drive | 90 | 74 | 84 | 126 | 100 | 102 | 576 | 84.1 | — |
| Reg C | Klefikyu | Ghost / Fairy | Torsion | 56 | 90 | 85 | 65 | 99 | 85 | 480 | 1.9 | — |
| Reg C | Mabos-Pao | Dark / Ice | Dog of Ruin | 80 | 120 | 85 | 75 | 67 | 110 | 537 | 106.6 | — |
| Reg C | Meta-Lu | Ground / Steel | Automaton of Ruin | 117 | 122 | 127 | 75 | 85 | 57 | 583 | 624.9 | — |
| Reg C | Miniklaw | Rock / Flying | Anger Shield | 65 | 117 | 80 | 80 | 48 | 130 | 520 | 39.7 | — |
| Reg C | Miniklaw-Meteor | Rock / Flying | Anger Shield | 65 | 80 | 117 | 48 | 80 | 70 | 460 | 59.5 | — |
| Reg C | Ogereena | Grass | Royal Guard | 77 | 120 | 91 | 55 | 97 | 110 | 550 | 30.6 | — |
| Reg C | Ogereena-Cornerstone | Grass / Rock | Sturdy | 77 | 120 | 91 | 55 | 97 | 110 | 550 | 30.6 | Item: Cornerstone Mask |
| Reg C | Ogereena-Hearthflame | Grass / Fire | Mold Breaker | 77 | 120 | 91 | 55 | 97 | 110 | 550 | 30.6 | Item: Hearthflame Mask |
| Reg C | Ogereena-Wellspring | Grass / Water | Water Absorb | 77 | 120 | 91 | 55 | 97 | 110 | 550 | 30.6 | Item: Wellspring Mask |
| Reg C | Oinkeon-F | Normal / Fire | Smell The Courage / Feeding Frenzy (H) | 100 | 120 | 65 | 77 | 100 | 65 | 527 | 11 | — |
| Reg C | Overfez | Poison / Dark | Hydrotechnic / Venom Glare (H) | 90 | 115 | 90 | 67 | 95 | 93 | 550 | 17 | — |
| Reg C | Ramptrio | Rock / Ground | Tectonic Power / Dino Might (H) | 66 | 136 | 55 | 57 | 60 | 101 | 475 | 67.9 | — |
| Reg C | Spidozong | Steel / Bug | Aerial Force / Somnoproof (H) | 63 | 84 | 114 | 65 | 111 | 34 | 471 | 101.8 | — |
| Reg C | Squawkorus-Therian | Flying / Ground | Intimidate | 89 | 120 | 90 | 75 | 80 | 91 | 545 | 35.2 | — |
| Reg C | Sylveodon | Fairy / Ground | Skincare / Excavate (H) | 103 | 74 | 68 | 110 | 106 | 49 | 510 | 26.7 | — |
| Reg C | Umbrelotic | Dark / Water | Synchscale / Metagaming (H) | 95 | 62 | 95 | 95 | 130 | 73 | 550 | 94.5 | — |
| Reg C | Uxelia | Psychic | Levitate | 110 | 75 | 120 | 75 | 125 | 90 | 595 | 43 | — |
| Reg C | Volbeasle | Bug / Electric | Comedy Central / Brilliant Bugs (H) | 62 | 61 | 57 | 86 | 80 | 90 | 436 | 11 | — |
| Reg C | Wo-Namorus-Therian | Flying / Dark | Love of Ruin | 79 | 100 | 105 | 115 | 117 | 58 | 574 | 61.1 | — |
| Reg A NFE | Charjasaur | Poison / Bug | Solar Panel | 60 | 72 | 91 | 67 | 77 | 48 | 415 | 11.8 | — |
| Reg A NFE | Clepplin | Fairy / Dragon | Supercharming Syrup / Magic Sticks / Lunch With Friends (H) | 75 | 62 | 79 | 77 | 72 | 37 | 402 | 6 | — |
| Reg A NFE | Floeleef | Fairy / Grass | Overbloom / Teamwork (H) | 57 | 53 | 63 | 69 | 92 | 56 | 390 | 8.4 | — |
| Reg A NFE | Gloopinbell | Grass / Poison | Quick Delivery / Durian Breath (H) | 62 | 85 | 60 | 85 | 60 | 47 | 399 | 7.5 | — |
| Reg A NFE | Hattlamp | Ghost / Psychic | Eerie Flames / Guards Up / Healing Burns (H) | 51 | 35 | 52 | 79 | 56 | 47 | 320 | 8.9 | — |
| Reg A NFE | Kolstack | Rock | Saltwater Sauna / Obsidian Body / Sturdy Fire (H) | 72 | 62 | 95 | 47 | 67 | 42 | 385 | 91.5 | — |
| Reg A NFE | Krokowott | Dark / Water | Sea Monster / Armor Confidence (H) | 67 | 78 | 52 | 64 | 52 | 67 | 380 | 29 | — |
| Reg A NFE | Luxravia | Electric / Flying | Underestimate / Migrate (H) | 57 | 80 | 49 | 50 | 44 | 70 | 350 | 23 | — |
| Reg A NFE | Poryclops2 | Normal / Ghost | Visual Learner / Malware (H) | 62 | 75 | 112 | 82 | 112 | 42 | 485 | 31.6 | — |
| Reg A NFE | Pupadin | Rock / Grass | Green Thumbs | 65 | 81 | 82 | 64 | 64 | 54 | 410 | 90.5 | — |
| Reg A NFE | Quaxtrix | Water / Flying | Kelp Power / Long Moxie (H) | 74 | 80 | 71 | 67 | 65 | 58 | 415 | 18.8 | — |
| Reg A NFE | Rhyring | Ground / Normal | Careless / Rock Feet / Shock Horror (H) | 97 | 130 | 97 | 60 | 60 | 47 | 491 | 122.9 | — |
| Reg A NFE | Torrapig | Fire | Inflame / Fat Cat (H) | 80 | 89 | 52 | 75 | 62 | 72 | 430 | 40.3 | — |
| Reg A LC | Cacsea | Grass / Water | Hydrophilic / Desert Shot (H) | 44 | 66 | 55 | 77 | 33 | 55 | 330 | 29.7 | — |
| Reg A LC | Chikobébé | Fairy / Grass | Overbloom / Teamwork (H) | 44 | 43 | 52 | 55 | 72 | 43 | 309 | 3.3 | — |
| Reg A LC | Clefflin | Fairy / Dragon | Cute Fruit / Magicproof / Lunch With Friends (H) | 45 | 32 | 54 | 42 | 47 | 17 | 237 | 1.8 | — |
| Reg A LC | Cyndafoo | Fire / Fighting | Down In Flames / Rekindle (H) | 42 | 70 | 46 | 57 | 50 | 65 | 330 | 14 | — |
| Reg A LC | Dewpidink | Water / Steel | Bubble Burster / Own Tides (H) | 44 | 51 | 48 | 37 | 68 | 42 | 290 | 6.5 | — |
| Reg A LC | Eevulp-Alola | Normal / Ice | Weather Preview / Snow Layers (H) | 46 | 48 | 45 | 47 | 65 | 60 | 311 | 8.2 | — |
| Reg A LC | Floppip | Psychic / Flying | Guards Up / Safe Entry / Speed Demon (H) | 32 | 35 | 35 | 45 | 42 | 62 | 251 | 1 | — |
| Reg A LC | Gimmipix | Ghost / Fire | Ghoul Fire | 44 | 35 | 55 | 62 | 67 | 37 | 300 | 7.5 | — |
| Reg A LC | Gimmipix-Roaming | Ghost / Fire | Speedy Fire | 41 | 35 | 32 | 62 | 55 | 75 | 300 | 5 | — |
| Reg A LC | Goopurr | Psychic / Dragon | Root Snap / Hydrovision / Goo With The Flow (H) | 57 | 49 | 44 | 59 | 67 | 54 | 330 | 3.2 | — |
| Reg A LC | Grubbasaur | Poison / Bug | Summer Bugs | 46 | 72 | 47 | 60 | 55 | 45 | 325 | 5.7 | — |
| Reg A LC | Igglylett | Fairy / Ghost | Unfriend Guard / Tuff Claws / Malfunction (H) | 74 | 52 | 32 | 37 | 35 | 25 | 255 | 46.5 | — |
| Reg A LC | Jolterbug | Electric / Bug | Friendly Looks / Freaky Eyes / Dusty Bugs (H) | 44 | 41 | 45 | 42 | 37 | 51 | 260 | 1.6 | — |
| Reg A LC | Larvipin | Rock / Grass | Overguts / Bullet Veil (H) | 53 | 62 | 57 | 46 | 47 | 39 | 304 | 40.5 | — |
| Reg A LC | Litenna | Ghost / Psychic | Eerie Flames / Guards Up / Healing Burns (H) | 46 | 30 | 50 | 61 | 54 | 29 | 270 | 3.3 | — |
| Reg A LC | Litpig | Fire | Inflame / Fat Cat (H) | 55 | 64 | 43 | 53 | 43 | 57 | 315 | 7.1 | — |
| Reg A LC | Nacoly | Rock | Saltwater Sauna / Rough Body / Sturdy Fire (H) | 42 | 47 | 75 | 37 | 42 | 27 | 270 | 14 | — |
| Reg A LC | Oddbell | Grass / Poison | Quick Delivery / Sun Away (H) | 47 | 62 | 45 | 74 | 47 | 35 | 310 | 4.7 | — |
| Reg A LC | Pipoffing | Water / Poison | Murky Water / Neutral Match (H) | 46 | 58 | 74 | 60 | 50 | 37 | 325 | 3.1 | — |
| Reg A LC | Polihoot | Water / Flying | Dive Goggles / High Energy / Keen Swim (H) | 50 | 40 | 35 | 40 | 50 | 70 | 285 | 16.8 | — |
| Reg A LC | Poryskull | Normal / Ghost | Visual Learner / Malware (H) | 42 | 50 | 82 | 57 | 82 | 32 | 345 | 25.8 | — |
| Reg A LC | Quaxlet | Water / Flying | Kelp Power / Long Moxie (H) | 61 | 61 | 50 | 50 | 47 | 46 | 315 | 3.8 | — |
| Reg A LC | Rhyhursa | Ground / Normal | Gangly / Rock Feet / Zappy Sap (H) | 70 | 82 | 72 | 40 | 40 | 32 | 336 | 61.9 | — |
| Reg A LC | Riokrow | Fighting / Dark | Restless Speed / Hyperfocus / Prankster (H) | 60 | 80 | 41 | 70 | 41 | 88 | 380 | 11.2 | — |
| Reg A LC | Ruffdot | Grass / Normal | Sheer Bird / Sun Bathe / Robin (H) | 55 | 77 | 50 | 33 | 40 | 45 | 300 | 7.3 | — |
| Reg A LC | Salanbat | Flying / Poison | Deep Toxin / Clueless (H) | 44 | 37 | 37 | 58 | 40 | 66 | 282 | 6.4 | — |
| Reg A LC | Sandshrew-Crossbreed | Ground / Ice | Tundra Veil / Tundra Rush (H) | 50 | 75 | 90 | 15 | 40 | 40 | 310 | 26 | — |
| Reg A LC | Sandwott | Dark / Water | Sea Monster / Armor Confidence (H) | 52 | 63 | 40 | 50 | 40 | 55 | 300 | 10.6 | — |
| Reg A LC | Scythadet | Fire / Flying | Blaze / Fast Flame (H) | 55 | 100 | 60 | 52 | 60 | 70 | 397 | 33.3 | — |
| Reg A LC | Shinly | Electric / Flying | Underestimate / Brave Look (H) | 42 | 62 | 32 | 35 | 32 | 52 | 255 | 5.8 | — |
| Reg A LC | Skwoggy | Normal / Fighting | Scavenge / Hunger Fate (H) | 60 | 65 | 62 | 35 | 52 | 36 | 310 | 7.2 | — |
| Reg A LC | Slowmite-Galar | Psychic / Electric | Surgeon Eye / Iron Diet / Tough Brains (H) | 57 | 51 | 67 | 67 | 47 | 31 | 320 | 21 | — |
| Reg A LC | Smolicute | Grass | Dawn Riser / Harvest (H) | 50 | 37 | 62 | 59 | 57 | 35 | 300 | 4.5 | — |
| Reg A LC | Snid | Bug / Electric | Static Dust / Vital Scales (H) | 37 | 44 | 36 | 55 | 42 | 57 | 271 | 13.7 | — |
| Reg A LC | Sniloon | Grass / Ghost | Germinate / Sacrifice (H) | 87 | 47 | 44 | 52 | 49 | 66 | 345 | 4.7 | — |
| Reg A LC | Snonk-Hisui | Normal / Fighting | Aroma Tricks / Hungry Eyes / Inner Fat (H) | 54 | 70 | 47 | 35 | 60 | 75 | 341 | 18.6 | — |
| Reg A LC | Tandoodle | Normal / Poison | Hit and Run / Pick Tempo / More Burdens (H) | 45 | 60 | 40 | 40 | 40 | 75 | 300 | 1.3 | — |
| Reg A LC | Varantis | Steel / Grass | Leaf Coat / Quickstart (H) | 45 | 82 | 49 | 40 | 40 | 41 | 297 | 18.3 | — |
| Reg A LC | Yanleo | Bug / Fire | Rival Group / Item Lockdown / Speedy (H) | 63 | 57 | 51 | 74 | 49 | 83 | 377 | 25.8 | — |
| Reg B LC | Fuecolithe | Fire | Inflame / Litnitwit (H) | 61 | 57 | 52 | 67 | 45 | 48 | 330 | 14.4 | — |
| Reg B LC | Poltchaddish | Grass / Ghost | Tea Party Host / Summer Heat (H) | 45 | 47 | 50 | 74 | 59 | 40 | 315 | 3.3 | — |
| Reg B LC | Poltchaddish-Artisan | Grass / Ghost | Tea Party Host / Summer Heat (H) | 45 | 47 | 50 | 74 | 59 | 40 | 315 | 3.3 | — |
| Reg B LC | Sobbhound | Water / Fire | Boiling Spot / Juicy Aim (H) | 47 | 50 | 35 | 95 | 45 | 67 | 339 | 7.4 | — |
| Reg B LC | Treemmet | Grass / Rock | Poison Ivy / Off-Scale (H) | 45 | 40 | 38 | 85 | 57 | 65 | 330 | 6.5 | — |
| Reg B LC | Wachu | Electric / Flying | Wind Energy / Polarity (H) | 35 | 40 | 25 | 53 | 37 | 68 | 258 | 2.8 | — |
| Reg C LC | Bergtoddle | Ice | Glacier / Ice Age / Snow Problem (H) | 101 | 68 | 65 | 31 | 37 | 35 | 337 | 72.3 | — |
| Reg C LC | Chonkee | Normal | Aroma Veil / Stress Eating / Afatpability (H) | 55 | 50 | 45 | 40 | 55 | 45 | 290 | 8.4 | — |
| Reg C LC | Cottover | Grass / Fairy | Drought / Humorless (H) | 55 | 45 | 55 | 55 | 55 | 55 | 320 | 25.6 | — |
| Reg C LC | Cranidlett | Rock / Ground | Tectonic Power / Dino Might (H) | 38 | 90 | 32 | 32 | 37 | 76 | 305 | 16.2 | — |
| Reg C LC | Cubodile | Ice / Water | Polar Power / Frightened Cub (H) | 52 | 69 | 52 | 52 | 44 | 41 | 310 | 9 | — |
| Reg C LC | Eebas | Normal / Water | Swift Swim / Goldfish Brain / Overprepared (H) | 37 | 35 | 35 | 27 | 60 | 67 | 261 | 7 | — |
| Reg C LC | Eedudee | Normal / Ground | Rockability / Sturdy / Pocket Sand (H) | 47 | 67 | 75 | 37 | 47 | 37 | 310 | 13.3 | — |
| Reg C LC | Nymbuizel | Water / Bug | Wet Bugs / Tinted Veil (H) | 44 | 55 | 37 | 40 | 27 | 65 | 268 | 15.3 | — |
| Reg C LC | Shellee | Normal / Water | Sticky Hold / Nudibranch / Sand Scatter (H) | 65 | 55 | 50 | 55 | 65 | 45 | 335 | 6.4 | — |
| Reg C LC | Tarounzor | Steel / Bug | Aerial Force / Somnoproof (H) | 46 | 32 | 65 | 26 | 63 | 21 | 253 | 32.3 | — |

## 5. Speed Tiers (Level 50, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 130 | Miniklaw | 150 | 182 | 200 | 300 | 400 |
| 126 | Genglizar | 146 | 178 | 195 | 292 | 390 |
| 121 | Flutter Voir | 141 | 173 | 190 | 285 | 380 |
| 120 | Salazzern, Iron Fox, Kilowachu | 140 | 172 | 189 | 283 | 378 |
| 117 | Inteledoom | 137 | 169 | 185 | 277 | 370 |
| 115 | Sandy Apes, Floakix | 135 | 167 | 183 | 274 | 366 |
| 110 | Mausaiai, Mausaiai-Four, Cruelus-Therian, Mabos-Pao, Ogereena, Ogereena-Cornerstone, Ogereena-Hearthflame, Ogereena-Wellspring | 130 | 162 | 178 | 267 | 356 |
| 109 | Lycanros-Midday-Paldea-Aqua | 129 | 161 | 177 | 265 | 354 |
| 108 | Iron Onigiri, Iron Onigiri-Droopy, Iron Onigiri-Stretchy, Azurus-Therian | 128 | 160 | 176 | 264 | 352 |
| 107 | Glacetales-Alola, Jumpathra | 127 | 159 | 174 | 261 | 348 |
| 106 | Abomascott | 126 | 158 | 173 | 259 | 346 |
| 105 | Cryomagius, Lycanros-Dusk-Paldea-Combat, Serpeblim, Scream Buzz, Illuminun | 125 | 157 | 172 | 258 | 344 |
| 104 | Miensphlosion-Hisui, Toxtricorio, Toxtricorio-Amped-Baile, Toxtricorio-Amped-Pau, Toxtricorio-Amped-Sensu, Toxtricorio-Low-Key-Baile, Toxtricorio-Low-Key-Pau, Toxtricorio-Low-Key-Pom-Pom, Toxtricorio-Low-Key-Sensu, Iron Avian-Hisui | 124 | 156 | 171 | 256 | 342 |
| 103 | Moon Knight, Sceptimora | 123 | 155 | 170 | 255 | 340 |
| 102 | Oinksler, Iron Deciduous, Iron Fly, Iron Monkey | 122 | 154 | 169 | 253 | 338 |
| 101 | Ramptrio | 121 | 153 | 168 | 252 | 336 |
| 100 | Galvillon, Indeechu-F-Alola, Yanroar, Iron Bramble, Chi-Ken | 120 | 152 | 167 | 250 | 334 |
| 93 | Gholdentales, Overfez | 113 | 145 | 159 | 238 | 318 |
| 92 | Meowsdra-F | 112 | 144 | 158 | 237 | 316 |
| 91 | Haxocross, Lycanros-Midnight-Paldea-Blaze, Squawkorus-Therian | 111 | 143 | 157 | 235 | 314 |
| 90 | Bravitry, Honchkario, Krookorott-Hisui, Noctoed, Uxelia, Volbeasle | 110 | 142 | 156 | 234 | 312 |
| 89 | Glider Wing, Excaluza | 109 | 141 | 155 | 232 | 310 |
| 88 | Riokrow | 108 | 140 | 154 | 231 | 308 |
| 85 | Ceruleavor, Kingturne, Luxraptor, Annihisprit, Goleaf, Klefikyu | 105 | 137 | 150 | 225 | 300 |
| 83 | Quaquadueye-Hisui, Yanleo | 103 | 135 | 148 | 222 | 296 |
| 82 | Meowsdra-Hisui, Samureedee | 102 | 134 | 147 | 220 | 294 |
| 80 | Frosmivire, Victreevile, Skelenine, Bearligatr | 100 | 132 | 145 | 217 | 290 |
| 77 | Megaflor | 97 | 129 | 141 | 211 | 282 |
| 76 | Cranidlett | 96 | 128 | 140 | 210 | 280 |
| 75 | Bombirdstone, Dunce Fire, Gimmipix-Roaming, Snonk-Hisui, Tandoodle | 95 | 127 | 139 | 208 | 278 |
| 73 | Umbrelotic | 93 | 125 | 137 | 205 | 274 |
| 72 | Torrapig | 92 | 124 | 136 | 204 | 272 |
| 70 | Armarizor, Avatitan-Hisui, Dogicannon, Miniklaw-Meteor, Luxravia, Polihoot, Scythadet | 90 | 122 | 134 | 201 | 268 |
| 68 | Araquaton, Wachu | 88 | 120 | 132 | 198 | 264 |
| 67 | Porynoir-Z, Revarantis, Krokowott, Sobbhound, Eebas | 87 | 119 | 130 | 195 | 260 |
| 66 | Salanbat, Sniloon | 86 | 118 | 129 | 193 | 258 |
| 65 | Sandslash-Crossbreed, Bellicram, Oinkeon-F, Cyndafoo, Treemmet, Nymbuizel | 85 | 117 | 128 | 192 | 256 |
| 62 | Hattelure, Incineboar, Tyranaught, Wyrdguru, Floppip | 82 | 114 | 125 | 187 | 250 |
| 61 | Venuvolt, Great Dozo | 81 | 113 | 124 | 186 | 248 |
| 60 | Empozing-Galar, Bellotcha, Bellotcha-Masterpiece, Eevulp-Alola | 80 | 112 | 123 | 184 | 246 |
| 58 | Wo-Namorus-Therian, Quaxtrix | 78 | 110 | 121 | 181 | 242 |
| 57 | Meta-Lu, Litpig, Snid | 77 | 109 | 119 | 178 | 238 |
| 56 | Floeleef | 76 | 108 | 118 | 177 | 236 |
| 55 | Cacsea, Sandwott, Cottover | 75 | 107 | 117 | 175 | 234 |
| 54 | Pupadin, Goopurr | 74 | 106 | 116 | 174 | 232 |
| 53 | Brute Bink | 73 | 105 | 115 | 172 | 230 |
| 52 | Fablapple, Shinly | 72 | 104 | 114 | 171 | 228 |
| 51 | Jolterbug | 71 | 103 | 113 | 169 | 226 |
| 50 | Laprossand, Rhyperluna, Wigglylurk | 70 | 102 | 112 | 168 | 224 |
| 49 | Sylveodon | 69 | 101 | 111 | 166 | 222 |
| 48 | Charjasaur, Fuecolithe | 68 | 100 | 110 | 165 | 220 |
| 47 | Spiritzer, Gloopinbell, Hattlamp, Rhyring | 67 | 99 | 108 | 162 | 216 |
| 46 | Quaxlet | 66 | 98 | 107 | 160 | 214 |
| 45 | Sabliados, Slowzone-Galar, Grubbasaur, Ruffdot, Chonkee, Shellee | 65 | 97 | 106 | 159 | 212 |
| 43 | Tropisdale, Chikobébé | 63 | 95 | 104 | 156 | 208 |
| 42 | Exeggoliva-Alola, Kolstack, Poryclops2, Dewpidink | 62 | 94 | 103 | 154 | 206 |
| 41 | Varantis, Cubodile | 61 | 93 | 102 | 153 | 204 |
| 40 | Iron Copper, Sandshrew-Crossbreed, Poltchaddish, Poltchaddish-Artisan | 60 | 92 | 101 | 151 | 202 |
| 39 | Scrafdent, Larvipin | 59 | 91 | 100 | 150 | 200 |
| 37 | Clepplin, Gimmipix, Pipoffing, Eedudee | 57 | 89 | 97 | 145 | 194 |
| 36 | Skwoggy | 56 | 88 | 96 | 144 | 192 |
| 35 | Oddbell, Smolicute, Bergtoddle | 55 | 87 | 95 | 142 | 190 |
| 34 | Spidozong | 54 | 86 | 94 | 141 | 188 |
| 32 | Garganacoal, Poryskull, Rhyhursa | 52 | 84 | 92 | 138 | 184 |
| 31 | Slowmite-Galar | 51 | 83 | 91 | 136 | 182 |
| 29 | Litenna | 49 | 81 | 89 | 133 | 178 |
| 27 | Nacoly | 47 | 79 | 86 | 129 | 172 |
| 25 | Igglylett | 45 | 77 | 84 | 126 | 168 |
| 22 | Pincunguss | 42 | 74 | 81 | 121 | 162 |
| 21 | Tarounzor | 41 | 73 | 80 | 120 | 160 |
| 20 | Torklod | 40 | 72 | 79 | 118 | 158 |
| 17 | Clefflin | 37 | 69 | 75 | 112 | 150 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (189 Entries)

### Araquaton

- **Tier:** Reg A
- **Types:** Water / Steel
- **Abilities:** Bubble Burster / Own Tides (H)
- **Base Stats:** HP 76 / Atk 72 / Def 90 / SpA 60 / SpD 132 / Spe 68 (**BST 498**)
- **Weight:** 97.4 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 90
- **Physical (40):** Astonish, Bite, Body Slam, Brick Break, Brutal Swing, Bug Bite, Bulldoze, Covet, Crunch, Endeavor, Facade, Fake Out, Feint, Fling, Foul Play, Giga Impact, Gigaton Hammer, Hard Press, Headbutt, Heavy Slam, Ice Hammer, Knock Off, Leech Life, Liquidation, Lunge, Metal Claw, Play Rough, Poison Jab, Pounce, Rock Slide, Rock Smash, Rock Tomb, Skitter Smack, Slam, Smack Down, Stone Edge, Thief, Trailblaze, Waterfall, X-Scissor
- **Special (20):** Blizzard, Bubble Beam, Bug Buzz, Chilling Water, Draining Kiss, Fairy Wind, Flash Cannon, Giga Drain, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Infestation, Mirror Coat, Spit Up, Steel Beam, Surf, Tera Blast, Water Gun, Water Pulse
- **Status (30):** Aqua Ring, Baby-Doll Eyes, Encore, Endure, Entrainment, Fake Tears, Flatter, Helping Hand, Iron Defense, Light Screen, Metal Sound, Metronome, Power Split, Protect, Quash, Rain Dance, Reflect, Rest, Scary Face, Skill Swap, Sleep Talk, Soak, Stealth Rock, Sticky Web, Stockpile, Substitute, Sweet Kiss, Swords Dance, Thunder Wave, Wide Guard

### Armarizor

- **Tier:** Reg A
- **Types:** Fire / Steel
- **Abilities:** Pyrotechnic / Light Armor (H)
- **Base Stats:** HP 77 / Atk 95 / Def 100 / SpA 109 / SpD 80 / Spe 70 (**BST 531**)
- **Weight:** 101.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 111
- **Physical (36):** Acrobatics, Aerial Ace, Astonish, Brick Break, Bug Bite, Bullet Punch, Close Combat, Counter, Double Hit, Double-Edge, Dual Wingbeat, Facade, False Swipe, Feint, Flame Charge, Flare Blitz, Fling, Fury Cutter, Giga Impact, Hard Press, Iron Head, Knock Off, Lunge, Metal Claw, Night Slash, Pounce, Quick Attack, Reversal, Skitter Smack, Slash, Take Down, Thief, Trailblaze, U-turn, Wing Attack, X-Scissor
- **Special (38):** Acid Spray, Air Cutter, Air Slash, Armor Cannon, Aura Sphere, Bug Buzz, Clear Smog, Dark Pulse, Dragon Pulse, Ember, Energy Ball, Expanding Force, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Hyper Beam, Incinerate, Lava Plume, Meteor Beam, Mystical Fire, Night Shade, Overheat, Psybeam, Psychic, Psyshock, Scorching Sands, Shadow Ball, Solar Beam, Steel Beam, Stored Power, Struggle Bug, Swift, Tera Blast, Vacuum Wave, Weather Ball
- **Status (37):** Agility, Ally Switch, Baton Pass, Calm Mind, Celebrate, Confuse Ray, Curse, Defog, Destiny Bond, Disable, Double Team, Endure, Focus Energy, Helping Hand, Iron Defense, Leer, Light Screen, Protect, Psych Up, Psychic Terrain, Quick Guard, Rain Dance, Reflect, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swords Dance, Tailwind, Taunt, Trick, Trick Room, Wide Guard, Will-O-Wisp

### Bravitry

- **Tier:** Reg A
- **Types:** Normal / Dark
- **Abilities:** Sirocco / Sun Bathe / Combative (H)
- **Base Stats:** HP 95 / Atk 118 / Def 67 / SpA 73 / SpD 67 / Spe 90 (**BST 510**)
- **Weight:** 50.3 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 123
- **Physical (60):** Acrobatics, Aerial Ace, Astonish, Beat Up, Body Slam, Brave Bird, Brick Break, Bullet Seed, Close Combat, Crush Claw, Dig, Double-Edge, Dual Wingbeat, Endeavor, Explosion, Facade, Fake Out, False Swipe, Fling, Fly, Foul Play, Giga Impact, Grassy Glide, Headbutt, Iron Head, Knock Off, Lash Out, Leaf Blade, Low Kick, Low Sweep, Metal Claw, Night Slash, Payback, Peck, Petal Blizzard, Quick Attack, Razor Leaf, Reversal, Rock Slide, Rock Smash, Rock Tomb, Rollout, Seed Bomb, Shadow Claw, Sky Attack, Slash, Solar Blade, Sucker Punch, Superpower, Tackle, Take Down, Thief, Thrash, Throat Chop, Trailblaze, U-turn, Upper Hand, Wing Attack, X-Scissor, Zen Headbutt
- **Special (26):** Absorb, Air Cutter, Air Slash, Chilling Water, Dark Pulse, Energy Ball, Extrasensory, Focus Blast, Giga Drain, Grass Knot, Heat Wave, Hex, Hurricane, Hyper Beam, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Shadow Ball, Snarl, Solar Beam, Swift, Tera Blast, Uproar, Vacuum Wave, Weather Ball
- **Status (37):** Agility, Amnesia, Bulk Up, Confuse Ray, Curse, Defog, Endure, Feather Dance, Grassy Terrain, Growth, Harden, Helping Hand, Hone Claws, Imprison, Leech Seed, Leer, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roost, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Swords Dance, Synthesis, Tailwind, Taunt, Torment, Toxic Spikes, Whirlwind, Will-O-Wisp, Worry Seed

### Ceruleavor

- **Tier:** Reg A
- **Types:** Fire / Rock
- **Abilities:** Heatblade / Strong Armor (H)
- **Base Stats:** HP 81 / Atk 130 / Def 87 / SpA 63 / SpD 85 / Spe 85 (**BST 531**)
- **Weight:** 75.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (48):** Acrobatics, Aerial Ace, Astonish, Bitter Blade, Brick Break, Bug Bite, Close Combat, Counter, Double Hit, Double-Edge, Dragon Claw, Dual Wingbeat, Facade, False Swipe, Feint, Flame Charge, Flare Blitz, Fling, Fury Cutter, Giga Impact, Iron Head, Lunge, Night Slash, Phantom Force, Poison Jab, Poltergeist, Pounce, Psycho Cut, Quick Attack, Reversal, Rock Blast, Rock Slide, Rock Tomb, Shadow Claw, Shadow Sneak, Skitter Smack, Slash, Smack Down, Solar Blade, Stone Axe, Stone Edge, Take Down, Thief, Throat Chop, Trailblaze, U-turn, Wing Attack, X-Scissor
- **Special (21):** Air Cutter, Air Slash, Bug Buzz, Clear Smog, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hex, Hyper Beam, Incinerate, Lava Plume, Night Shade, Overheat, Shadow Ball, Stored Power, Struggle Bug, Swift, Tera Blast, Vacuum Wave
- **Status (34):** Agility, Ally Switch, Baton Pass, Bulk Up, Celebrate, Confuse Ray, Curse, Defog, Destiny Bond, Disable, Double Team, Endure, Focus Energy, Helping Hand, Iron Defense, Leer, Light Screen, Protect, Psych Up, Quick Guard, Rain Dance, Reflect, Rest, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swords Dance, Tailwind, Taunt, Will-O-Wisp

### Cryomagius

- **Tier:** Reg A
- **Types:** Ice / Ghost
- **Abilities:** Levitate
- **Base Stats:** HP 70 / Atk 55 / Def 55 / SpA 120 / SpD 120 / Spe 105 (**BST 525**)
- **Weight:** 76.2 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (25):** Acrobatics, Astonish, Avalanche, Bind, Body Slam, Explosion, Facade, Foul Play, Giga Impact, Ice Shard, Ice Spinner, Icicle Spear, Lash Out, Night Slash, Payback, Phantom Force, Poison Jab, Poltergeist, Rapid Spin, Shadow Sneak, Slash, Sucker Punch, Take Down, Thief, Triple Axel
- **Special (37):** Ancient Power, Aurora Beam, Blizzard, Burning Jealousy, Charge Beam, Chilling Water, Confusion, Dark Pulse, Dazzling Gleam, Draining Kiss, Energy Ball, Flash Cannon, Freeze-Dry, Frost Breath, Future Sight, Grass Knot, Hex, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Magical Leaf, Mystical Fire, Night Shade, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sheer Cold, Solar Beam, Swift, Tera Blast, Thunder, Thunderbolt, Water Pulse
- **Status (41):** Acid Armor, Aurora Veil, Calm Mind, Charm, Confuse Ray, Curse, Destiny Bond, Endure, Fake Tears, Growl, Haze, Helping Hand, Imprison, Iron Defense, Light Screen, Mean Look, Memento, Mist, Nasty Plot, Pain Split, Perish Song, Protect, Psych Up, Rain Dance, Recover, Reflect, Rest, Scary Face, Screech, Skill Swap, Sleep Talk, Snowscape, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp, Wonder Room

### Empozing-Galar

- **Tier:** Reg A
- **Types:** Water / Fairy
- **Abilities:** Magic Surge / Neutral Match (H)
- **Base Stats:** HP 74 / Atk 88 / Def 104 / SpA 98 / SpD 85 / Spe 60 (**BST 509**)
- **Weight:** 50.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 133
- **Physical (41):** Aerial Ace, Aqua Jet, Assurance, Avalanche, Body Slam, Brick Break, Bulldoze, Double Hit, Double-Edge, Drill Peck, Dual Wingbeat, Earthquake, Explosion, Facade, False Swipe, Fling, Flip Turn, Fury Attack, Giga Impact, Gunk Shot, Gyro Ball, Ice Spinner, Knock Off, Lash Out, Liquidation, Metal Claw, Peck, Play Rough, Pound, Power Trip, Rock Slide, Rock Tomb, Self-Destruct, Shadow Claw, Tackle, Take Down, Thief, Throat Chop, Triple Axel, Waterfall, Wave Crash
- **Special (49):** Acid Spray, Air Cutter, Air Slash, Belch, Blizzard, Brine, Bubble Beam, Chilling Water, Clear Smog, Dark Pulse, Dazzling Gleam, Disarming Voice, Fairy Wind, Fire Blast, Flamethrower, Flash Cannon, Grass Knot, Heat Wave, Hydro Cannon, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Misty Explosion, Mud-Slap, Overheat, Psybeam, Shadow Ball, Sludge, Sludge Bomb, Sludge Wave, Smog, Snore, Spit Up, Steel Beam, Strange Steam, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Vacuum Wave, Venoshock, Water Gun, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (43):** Agility, Aqua Ring, Aromatic Mist, Charm, Curse, Defog, Destiny Bond, Endure, Feather Dance, Growl, Haze, Helping Hand, Iron Defense, Memento, Metal Sound, Mist, Misty Terrain, Pain Split, Poison Gas, Protect, Psych Up, Rain Dance, Rest, Roar, Roost, Scary Face, Sleep Talk, Smokescreen, Snowscape, Spite, Stealth Rock, Stockpile, Substitute, Sunny Day, Supersonic, Swagger, Swallow, Swords Dance, Taunt, Toxic, Toxic Spikes, Will-O-Wisp, Yawn

### Exeggoliva-Alola

- **Tier:** Reg A
- **Types:** Grass / Dragon
- **Abilities:** Grassy Surge / Harvest (H)
- **Base Stats:** HP 86 / Atk 107 / Def 87 / SpA 125 / SpD 92 / Spe 42 (**BST 539**)
- **Weight:** 231.9 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 101
- **Physical (29):** Body Slam, Breaking Swipe, Brick Break, Bulldoze, Bullet Seed, Double-Edge, Dragon Hammer, Dragon Tail, Earthquake, Facade, Flail, Fling, Giga Impact, Grassy Glide, Iron Head, Knock Off, Low Kick, Outrage, Petal Blizzard, Razor Leaf, Seed Bomb, Solar Blade, Stomping Tantrum, Tackle, Take Down, Thief, Trailblaze, Wood Hammer, Zen Headbutt
- **Special (33):** Absorb, Alluring Voice, Ancient Power, Confusion, Dazzling Gleam, Draco Meteor, Dragon Pulse, Earth Power, Energy Ball, Extrasensory, Flamethrower, Giga Drain, Grass Knot, Hyper Beam, Hyper Voice, Leaf Storm, Magical Leaf, Mega Drain, Mirror Coat, Petal Dance, Pollen Puff, Psybeam, Psychic, Psychic Noise, Psyshock, Sludge Bomb, Solar Beam, Stored Power, Swift, Tera Blast, Terrain Pulse, Uproar, Weather Ball
- **Status (39):** Block, Calm Mind, Charm, Curse, Dragon Cheer, Encore, Endure, Grassy Terrain, Gravity, Growth, Helping Hand, Hypnosis, Imprison, Ingrain, Leech Seed, Light Screen, Memento, Metronome, Moonlight, Poison Powder, Protect, Psych Up, Psychic Terrain, Reflect, Rest, Safeguard, Skill Swap, Sleep Powder, Sleep Talk, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Trick, Trick Room, Worry Seed

### Fablapple

- **Tier:** Reg A
- **Types:** Fairy / Dragon
- **Abilities:** Supercharming Syrup / Magic Sticks / Recollect (H)
- **Base Stats:** HP 100 / Atk 75 / Def 91 / SpA 107 / SpD 85 / Spe 52 (**BST 510**)
- **Weight:** 66.5 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 134
- **Physical (39):** Astonish, Body Press, Body Slam, Breaking Swipe, Brick Break, Bug Bite, Bullet Seed, Dig, Double Hit, Double-Edge, Dragon Tail, Drain Punch, Dual Wingbeat, Earthquake, Endeavor, Facade, Fire Punch, Fling, Focus Punch, Giga Impact, Grassy Glide, Gyro Ball, Heavy Slam, Ice Punch, Knock Off, Meteor Mash, Outrage, Play Rough, Pounce, Pound, Power Whip, Present, Rollout, Seed Bomb, Sucker Punch, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (45):** Alluring Voice, Blizzard, Charge Beam, Chilling Water, Dazzling Gleam, Disarming Voice, Draco Meteor, Dragon Breath, Dragon Pulse, Draining Kiss, Earth Power, Energy Ball, Fickle Beam, Fire Blast, Flamethrower, Focus Blast, Future Sight, Giga Drain, Grass Knot, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Infestation, Leaf Storm, Magical Leaf, Meteor Beam, Misty Explosion, Moonblast, Night Shade, Pollen Puff, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Syrup Bomb, Tera Blast, Thunder, Thunderbolt, Uproar, Water Pulse
- **Status (50):** After You, Amnesia, Baton Pass, Calm Mind, Charm, Copycat, Cosmic Power, Curse, Defense Curl, Dragon Cheer, Encore, Endure, Fake Tears, Follow Me, Grassy Terrain, Gravity, Growl, Growth, Heal Pulse, Healing Wish, Helping Hand, Imprison, Life Dew, Light Screen, Metronome, Misty Terrain, Moonlight, Nasty Plot, Protect, Psych Up, Rain Dance, Recover, Recycle, Reflect, Rest, Sing, Skill Swap, Sleep Talk, Splash, Stealth Rock, Substitute, Sunny Day, Sweet Kiss, Sweet Scent, Thunder Wave, Tickle, Trick, Wish, Withdraw, Yawn

### Frosmivire

- **Tier:** Reg A
- **Types:** Bug / Electric
- **Abilities:** Electric Dust / Vital Scales (H)
- **Base Stats:** HP 80 / Atk 95 / Def 70 / SpA 110 / SpD 90 / Spe 80 (**BST 525**)
- **Weight:** 90.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 104
- **Physical (41):** Acrobatics, Avalanche, Body Slam, Brick Break, Bug Bite, Bulldoze, Cross Chop, Dig, Double-Edge, Dynamic Punch, Earthquake, Facade, Feint, Fire Punch, Fling, Focus Punch, Giga Impact, Hammer Arm, Ice Punch, Ice Spinner, Icicle Spear, Knock Off, Leech Life, Low Kick, Low Sweep, Lunge, Play Rough, Pounce, Quick Attack, Rock Slide, Rock Tomb, Skitter Smack, Stomping Tantrum, Supercell Slam, Take Down, Thief, Thunder Punch, Trailblaze, Triple Axel, U-turn, Wild Charge
- **Special (31):** Air Slash, Aurora Beam, Blizzard, Bug Buzz, Charge Beam, Dazzling Gleam, Discharge, Electro Ball, Electroweb, Fairy Wind, Flamethrower, Focus Blast, Giga Drain, Hurricane, Hyper Beam, Ice Beam, Icy Wind, Infestation, Mirror Coat, Powder Snow, Psychic, Shock Wave, Struggle Bug, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Weather Ball
- **Status (32):** Attract, Aurora Veil, Bulk Up, Calm Mind, Charge, Defog, Eerie Impulse, Electric Terrain, Endure, Feather Dance, Follow Me, Helping Hand, Imprison, Leer, Light Screen, Metal Sound, Metronome, Mist, Protect, Quiver Dance, Rain Dance, Reflect, Rest, Screech, Sleep Talk, Snowscape, Stun Spore, Substitute, Tailwind, Taunt, Thunder Wave, Wide Guard

### Galvillon

- **Tier:** Reg A
- **Types:** Electric / Flying
- **Abilities:** Friendly Looks / Freaky Eyes / Dusty Bugs (H)
- **Base Stats:** HP 75 / Atk 65 / Def 55 / SpA 100 / SpD 55 / Spe 100 (**BST 450**)
- **Weight:** 15.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 73
- **Physical (19):** Acrobatics, Bug Bite, Facade, Fury Cutter, Giga Impact, Leech Life, Lunge, Poison Jab, Poison Sting, Pounce, Skitter Smack, Slash, Sucker Punch, Tackle, Thief, Throat Chop, U-turn, Wild Charge, X-Scissor
- **Special (26):** Absorb, Air Cutter, Air Slash, Bug Buzz, Charge Beam, Discharge, Draining Kiss, Electro Ball, Electroweb, Energy Ball, Giga Drain, Gust, Hurricane, Hyper Beam, Infestation, Pollen Puff, Psybeam, Psychic, Solar Beam, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Volt Switch, Weather Ball
- **Status (28):** Agility, Charge, Confuse Ray, Double Team, Endure, Gastro Acid, Harden, Helping Hand, Iron Defense, Light Screen, Poison Powder, Protect, Quiver Dance, Rage Powder, Rain Dance, Rest, Safeguard, Screech, Sleep Powder, Sleep Talk, Sticky Web, String Shot, Stun Spore, Substitute, Sunny Day, Supersonic, Tailwind, Thunder Wave

### Garganacoal

- **Tier:** Reg A
- **Types:** Rock
- **Abilities:** Saltwater Sauna / Obsidian Body / Sturdy Fire (H)
- **Base Stats:** HP 105 / Atk 100 / Def 125 / SpA 63 / SpD 90 / Spe 32 (**BST 515**)
- **Weight:** 275.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 82
- **Physical (41):** Avalanche, Body Press, Body Slam, Brick Break, Bulldoze, Dig, Double-Edge, Earthquake, Explosion, Facade, Fire Punch, Fissure, Flame Charge, Flare Blitz, Fling, Focus Punch, Giga Impact, Gyro Ball, Hammer Arm, Hard Press, Headbutt, Heat Crash, Heavy Slam, High Horsepower, Ice Punch, Iron Head, Rapid Spin, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Salt Cure, Sand Tomb, Smack Down, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Thunder Punch, Zen Headbutt
- **Special (18):** Ancient Power, Earth Power, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Heat Wave, Hyper Beam, Incinerate, Meteor Beam, Mud Shot, Mud-Slap, Overheat, Power Gem, Scald, Scorching Sands, Solar Beam, Tera Blast
- **Status (23):** Block, Curse, Endure, Gravity, Harden, Helping Hand, Iron Defense, Protect, Rain Dance, Recover, Reflect, Rest, Rock Polish, Sandstorm, Sleep Talk, Smokescreen, Spikes, Stealth Rock, Substitute, Sunny Day, Tar Shot, Wide Guard, Will-O-Wisp

### Genglizar

- **Tier:** Reg A
- **Types:** Ghost / Dragon
- **Abilities:** Revitalize
- **Base Stats:** HP 70 / Atk 80 / Def 62 / SpA 107 / SpD 70 / Spe 126 (**BST 515**)
- **Weight:** 51.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 118
- **Physical (52):** Acrobatics, Aerial Ace, Aqua Tail, Astonish, Bite, Body Slam, Breaking Swipe, Brick Break, Crunch, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Drain Punch, Endeavor, Facade, Fire Fang, Fire Punch, Fling, Focus Punch, Foul Play, Giga Impact, Gunk Shot, Ice Punch, Ice Spinner, Iron Head, Iron Tail, Knock Off, Lick, Outrage, Payback, Phantom Force, Poison Jab, Poltergeist, Power Whip, Quick Attack, Rapid Spin, Scale Shot, Shadow Claw, Shadow Punch, Skitter Smack, Sucker Punch, Supercell Slam, Tackle, Take Down, Temper Flare, Thief, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (29):** Acid Spray, Clear Smog, Dark Pulse, Dazzling Gleam, Draco Meteor, Dragon Pulse, Dream Eater, Energy Ball, Focus Blast, Giga Drain, Hex, Hyper Beam, Hyper Voice, Icy Wind, Mud Shot, Mud-Slap, Night Shade, Overheat, Psychic, Psychic Noise, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Tera Blast, Thunder, Thunderbolt, Uproar, Venoshock
- **Status (37):** Agility, Confuse Ray, Curse, Destiny Bond, Disable, Dragon Cheer, Encore, Endure, Growl, Haze, Hypnosis, Imprison, Mean Look, Metronome, Nasty Plot, Pain Split, Perish Song, Protect, Psych Up, Rain Dance, Reflect Type, Rest, Scary Face, Shed Tail, Shift Gear, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Toxic, Toxic Spikes, Trick, Trick Room, Will-O-Wisp

### Gholdentales

- **Tier:** Reg A
- **Types:** Steel / Fire
- **Abilities:** Smelting
- **Base Stats:** HP 81 / Atk 75 / Def 85 / SpA 111 / SpD 95 / Spe 93 (**BST 540**)
- **Weight:** 25 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 94
- **Physical (23):** Astonish, Body Slam, Dig, Double-Edge, Facade, Flail, Flame Charge, Flare Blitz, Fling, Focus Punch, Foul Play, Giga Impact, Heavy Slam, Iron Head, Low Kick, Low Sweep, Poltergeist, Quick Attack, Tackle, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (35):** Burning Jealousy, Charge Beam, Dark Pulse, Dazzling Gleam, Electro Ball, Ember, Energy Ball, Extrasensory, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Hex, Hyper Beam, Incinerate, Inferno, Make It Rain, Night Shade, Overheat, Power Gem, Psychic, Psyshock, Scorching Sands, Shadow Ball, Snarl, Solar Beam, Steel Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Weather Ball
- **Status (36):** Agility, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Disable, Encore, Endure, Fake Tears, Healing Wish, Helping Hand, Howl, Hypnosis, Imprison, Light Screen, Memento, Metal Sound, Nasty Plot, Pain Split, Protect, Psych Up, Recover, Reflect, Rest, Roar, Safeguard, Sandstorm, Sleep Talk, Spite, Substitute, Sunny Day, Tail Whip, Thunder Wave, Trick, Will-O-Wisp

### Glacetales-Alola

- **Tier:** Reg A
- **Types:** Ice / Fairy
- **Abilities:** Snow Cloak / Cryowarning (H)
- **Base Stats:** HP 69 / Atk 63 / Def 92 / SpA 105 / SpD 97 / Spe 107 (**BST 533**)
- **Weight:** 22.9 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (22):** Avalanche, Bite, Body Slam, Covet, Dig, Double Kick, Double-Edge, Facade, Flail, Foul Play, Giga Impact, Ice Fang, Ice Shard, Icicle Spear, Last Resort, Play Rough, Quick Attack, Tackle, Take Down, Trailblaze, Triple Axel, Zen Headbutt
- **Special (27):** Alluring Voice, Aurora Beam, Blizzard, Chilling Water, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Extrasensory, Freeze-Dry, Hex, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Moonblast, Mud Shot, Mud-Slap, Powder Snow, Psyshock, Shadow Ball, Stored Power, Swift, Tera Blast, Water Pulse, Weather Ball
- **Status (40):** Agility, Aurora Veil, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Copycat, Curse, Detect, Disable, Encore, Endure, Fake Tears, Gravity, Growl, Haze, Helping Hand, Howl, Hypnosis, Imprison, Mist, Misty Terrain, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Rest, Roar, Sand Attack, Sleep Talk, Snowscape, Spite, Substitute, Sunny Day, Tail Whip, Tickle, Wish, Yawn

### Hattelure

- **Tier:** Reg A
- **Types:** Ghost / Fairy
- **Abilities:** Eerie Flames / Guards Up / Healing Burns (H)
- **Base Stats:** HP 58 / Atk 72 / Def 92 / SpA 145 / SpD 96 / Spe 62 (**BST 525**)
- **Weight:** 19.7 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (16):** Astonish, Brutal Swing, Facade, Flame Charge, Flare Blitz, Giga Impact, Lash Out, Nuzzle, Play Rough, Poltergeist, Psycho Cut, Shadow Claw, Skitter Smack, Temper Flare, Thief, Trailblaze
- **Special (34):** Burning Jealousy, Clear Smog, Confusion, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Ember, Energy Ball, Expanding Force, Fire Blast, Fire Spin, Flamethrower, Future Sight, Giga Drain, Heat Wave, Hex, Hyper Beam, Inferno, Magical Leaf, Misty Explosion, Mystical Fire, Night Shade, Overheat, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Smog, Solar Beam, Stored Power, Swift, Tera Blast
- **Status (43):** Acid Armor, After You, Agility, Aromatic Mist, Baton Pass, Calm Mind, Charm, Confuse Ray, Curse, Endure, Gravity, Haze, Heal Pulse, Healing Wish, Helping Hand, Imprison, Life Dew, Light Screen, Magic Powder, Memento, Metronome, Minimize, Misty Terrain, Pain Split, Play Nice, Power Split, Protect, Psych Up, Psychic Terrain, Quash, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Swords Dance, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Haxocross

- **Tier:** Reg A
- **Types:** Dragon / Bug
- **Abilities:** Pestilence / Breaking Character / Unsettling (H)
- **Base Stats:** HP 78 / Atk 136 / Def 82 / SpA 51 / SpD 82 / Spe 91 (**BST 520**)
- **Weight:** 79.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 100
- **Physical (66):** Aerial Ace, Aqua Tail, Arm Thrust, Assurance, Bite, Body Slam, Breaking Swipe, Brick Break, Bug Bite, Bulldoze, Bullet Seed, Close Combat, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, False Swipe, Feint, First Impression, Flail, Fling, Focus Punch, Fury Attack, Giga Impact, Guillotine, High Horsepower, Horn Attack, Iron Head, Iron Tail, Knock Off, Low Kick, Low Sweep, Lunge, Megahorn, Night Slash, Outrage, Pin Missile, Poison Jab, Pounce, Reversal, Rock Blast, Rock Slide, Rock Tomb, Scale Shot, Scratch, Seismic Toss, Shadow Claw, Skitter Smack, Slash, Smack Down, Smart Strike, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thief, Thrash, Throat Chop, Trailblaze, Upper Hand, X-Scissor
- **Special (12):** Bug Buzz, Draco Meteor, Dragon Pulse, Focus Blast, Grass Knot, Hyper Beam, Snarl, Struggle Bug, Surf, Swift, Tera Blast, Vacuum Wave
- **Status (22):** Bulk Up, Coaching, Curse, Dragon Cheer, Dragon Dance, Endure, Focus Energy, Harden, Helping Hand, Iron Defense, Leer, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Talk, Spikes, Substitute, Sunny Day, Swords Dance, Taunt

### Honchkario

- **Tier:** Reg A
- **Types:** Steel / Dark
- **Abilities:** Restless Speed / Hyperfocus / Hero Ego (H)
- **Base Stats:** HP 85 / Atk 123 / Def 61 / SpA 110 / SpD 61 / Spe 90 (**BST 530**)
- **Weight:** 40.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 129
- **Physical (60):** Acrobatics, Aerial Ace, Assurance, Astonish, Bite, Body Slam, Bone Rush, Brave Bird, Brick Break, Bulldoze, Bullet Punch, Circle Throw, Close Combat, Comeuppance, Counter, Cross Chop, Crunch, Dig, Double-Edge, Drain Punch, Drill Peck, Dual Wingbeat, Earthquake, Endeavor, Extreme Speed, Facade, Feint, Fling, Fly, Focus Punch, Force Palm, Foul Play, Giga Impact, High Jump Kick, Ice Punch, Lash Out, Low Kick, Low Sweep, Metal Claw, Meteor Mash, Night Slash, Peck, Poison Jab, Quick Attack, Reversal, Rock Slide, Rock Smash, Rock Tomb, Shadow Claw, Sky Attack, Stone Edge, Sucker Punch, Take Down, Thief, Thunder Punch, Trailblaze, U-turn, Upper Hand, Wing Attack, Zen Headbutt
- **Special (27):** Air Cutter, Air Slash, Aura Sphere, Chilling Water, Dark Pulse, Dragon Pulse, Final Gambit, Flash Cannon, Focus Blast, Gust, Heat Wave, Hex, Hurricane, Hyper Beam, Icy Wind, Mud-Slap, Night Shade, Psychic, Psychic Noise, Shadow Ball, Snarl, Steel Beam, Swift, Tera Blast, Uproar, Vacuum Wave, Water Pulse
- **Status (42):** Agility, Bulk Up, Calm Mind, Coaching, Confuse Ray, Copycat, Detect, Endure, Feather Dance, Flatter, Haze, Heal Pulse, Helping Hand, Howl, Iron Defense, Life Dew, Mean Look, Metal Sound, Metronome, Nasty Plot, Perish Song, Protect, Psych Up, Quash, Quick Guard, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Thunder Wave, Torment, Whirlwind, Work Up

### Incineboar

- **Tier:** Reg A
- **Types:** Fire / Dark
- **Abilities:** Inflame / Blazing Passion (H)
- **Base Stats:** HP 102 / Atk 119 / Def 85 / SpA 92 / SpD 85 / Spe 62 (**BST 545**)
- **Weight:** 116.5 kg
- **Existing Sample Sets:** 6

- **Total Listed Moves:** 111
- **Physical (68):** Acrobatics, Aerial Ace, Arm Thrust, Assurance, Bite, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Cross Chop, Crunch, Darkest Lariat, Dig, Double Kick, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fake Out, Fire Fang, Fire Punch, Flame Charge, Flare Blitz, Fling, Focus Punch, Fury Swipes, Giga Impact, Gyro Ball, Hammer Arm, Hard Press, Head Smash, Heat Crash, Heavy Slam, High Horsepower, Iron Head, Knock Off, Lash Out, Leech Life, Lick, Low Kick, Low Sweep, Outrage, Poison Jab, Power Trip, Reversal, Rock Slide, Rock Tomb, Rollout, Scratch, Shadow Claw, Smack Down, Stomping Tantrum, Stone Edge, Sucker Punch, Superpower, Tackle, Take Down, Temper Flare, Thief, Thrash, Throat Chop, Thunder Punch, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (20):** Blast Burn, Burning Jealousy, Dark Pulse, Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Grass Knot, Heat Wave, Hyper Beam, Mud-Slap, Overheat, Scald, Scorching Sands, Smog, Snarl, Solar Beam, Tera Blast
- **Status (23):** Baton Pass, Bulk Up, Coaching, Curse, Defense Curl, Endure, Growl, Helping Hand, Nasty Plot, Parting Shot, Protect, Rest, Roar, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Will-O-Wisp, Yawn

### Indeechu-F-Alola

- **Tier:** Reg A
- **Types:** Electric / Psychic
- **Abilities:** Electric Surge
- **Base Stats:** HP 70 / Atk 70 / Def 60 / SpA 95 / SpD 100 / Spe 100 (**BST 495**)
- **Weight:** 24.5 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (27):** Body Slam, Brick Break, Dig, Drain Punch, Endeavor, Facade, Fake Out, Feint, Flail, Fling, Focus Punch, Giga Impact, Iron Tail, Knock Off, Nuzzle, Play Rough, Present, Quick Attack, Reversal, Spark, Take Down, Thief, Thunder Punch, Trailblaze, Upper Hand, Wild Charge, Zen Headbutt
- **Special (28):** Alluring Voice, Charge Beam, Dazzling Gleam, Disarming Voice, Discharge, Draining Kiss, Electro Ball, Electroweb, Energy Ball, Expanding Force, Focus Blast, Grass Knot, Hyper Beam, Hyper Voice, Magical Leaf, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Stored Power, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch
- **Status (38):** Agility, Baton Pass, Calm Mind, Charge, Charm, Double Team, Eerie Impulse, Electric Terrain, Encore, Endure, Fake Tears, Follow Me, Growl, Guard Split, Heal Pulse, Healing Wish, Helping Hand, Imprison, Light Screen, Metronome, Nasty Plot, Play Nice, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Skill Swap, Sleep Talk, Substitute, Sweet Kiss, Tail Whip, Thunder Wave, Tickle, Trick, Trick Room, Wish

### Jumpathra

- **Tier:** Reg A
- **Types:** Psychic / Flying
- **Abilities:** Seize the Moment / Safe Entry / Speed Demon (H)
- **Base Stats:** HP 85 / Atk 57 / Def 65 / SpA 98 / SpD 77 / Spe 107 (**BST 489**)
- **Weight:** 46.5 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 101
- **Physical (27):** Acrobatics, Aerial Ace, Body Slam, Bounce, Brave Bird, Bullet Seed, Double-Edge, Drill Peck, Endeavor, Facade, Fling, Foul Play, Giga Impact, Last Resort, Low Kick, Lunge, Peck, Pluck, Pounce, Quick Attack, Seed Bomb, Tackle, Take Down, Thief, Trailblaze, U-turn, Zen Headbutt
- **Special (29):** Absorb, Confusion, Dazzling Gleam, Disarming Voice, Energy Ball, Expanding Force, Fairy Wind, Flash Cannon, Giga Drain, Grass Knot, Hex, Hyper Beam, Hyper Voice, Leaf Storm, Lumina Crash, Magical Leaf, Mega Drain, Mud-Slap, Night Shade, Pollen Puff, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Uproar
- **Status (45):** Agility, Ally Switch, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Cotton Guard, Cotton Spore, Encore, Endure, Feather Dance, Grassy Terrain, Growl, Helping Hand, Hypnosis, Leech Seed, Light Screen, Memento, Poison Powder, Protect, Psych Up, Psychic Terrain, Rage Powder, Rain Dance, Reflect, Rest, Roost, Sandstorm, Skill Swap, Sleep Powder, Sleep Talk, Splash, Strength Sap, Stun Spore, Substitute, Sunny Day, Switcheroo, Swords Dance, Synthesis, Tail Whip, Tailwind, Trick, Trick Room, Worry Seed

### Kingturne

- **Tier:** Reg A
- **Types:** Dark / Dragon
- **Abilities:** Hydrophilic / Desert Shot (H)
- **Base Stats:** HP 77 / Atk 105 / Def 77 / SpA 105 / SpD 77 / Spe 85 (**BST 526**)
- **Weight:** 114.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 119
- **Physical (44):** Body Slam, Breaking Swipe, Brick Break, Bulldoze, Bullet Seed, Counter, Dig, Double-Edge, Drain Punch, Endeavor, Facade, Fell Stinger, Flail, Fling, Flip Turn, Focus Punch, Foul Play, Giga Impact, Grassy Glide, Iron Head, Knock Off, Lash Out, Liquidation, Low Kick, Lunge, Outrage, Payback, Pin Missile, Poison Jab, Poison Sting, Power Trip, Scale Shot, Seed Bomb, Skitter Smack, Stomping Tantrum, Sucker Punch, Take Down, Thief, Throat Chop, Thunder Punch, Trailblaze, Waterfall, Wave Crash, Zen Headbutt
- **Special (37):** Absorb, Acid, Aurora Beam, Belch, Blizzard, Bubble Beam, Chilling Water, Clear Smog, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Energy Ball, Flash Cannon, Focus Blast, Giga Drain, Grass Knot, Hurricane, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Leaf Storm, Magical Leaf, Muddy Water, Scald, Shadow Ball, Solar Beam, Surf, Swift, Tera Blast, Twister, Venoshock, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (38):** Agility, Block, Cotton Spore, Curse, Destiny Bond, Disable, Dragon Dance, Encore, Endure, Focus Energy, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Leer, Nasty Plot, Protect, Rain Dance, Rest, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Smokescreen, Snowscape, Spikes, Spiky Shield, Spite, Splash, Substitute, Sunny Day, Switcheroo, Swords Dance, Taunt, Teeter Dance, Toxic Spikes, Yawn

### Krookorott-Hisui

- **Tier:** Reg A
- **Types:** Dark / Water
- **Abilities:** Sea Monster / Blade Edge (H)
- **Base Stats:** HP 100 / Atk 115 / Def 80 / SpA 85 / SpD 70 / Spe 90 (**BST 540**)
- **Weight:** 77.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 120
- **Physical (65):** Aerial Ace, Aqua Cutter, Aqua Jet, Aqua Tail, Avalanche, Bite, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Ceaseless Edge, Close Combat, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Drill Run, Earthquake, Endeavor, Facade, False Swipe, Fire Fang, Fling, Flip Turn, Focus Punch, Foul Play, Fury Cutter, Giga Impact, Gunk Shot, High Horsepower, Knock Off, Lash Out, Liquidation, Low Kick, Low Sweep, Megahorn, Night Slash, Outrage, Power Trip, Razor Shell, Retaliate, Rock Slide, Rock Tomb, Sacred Sword, Sand Tomb, Scale Shot, Shadow Claw, Skitter Smack, Slash, Smack Down, Smart Strike, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Thief, Thrash, Throat Chop, Thunder Fang, Upper Hand, Waterfall, X-Scissor
- **Special (26):** Air Slash, Blizzard, Chilling Water, Dark Pulse, Dragon Pulse, Earth Power, Focus Blast, Grass Knot, Hydro Cannon, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Scorching Sands, Sludge Bomb, Snarl, Surf, Swift, Tera Blast, Vacuum Wave, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (29):** Bulk Up, Copycat, Curse, Detect, Encore, Endure, Focus Energy, Helping Hand, Hone Claws, Leer, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Snowscape, Soak, Spite, Stealth Rock, Substitute, Swagger, Swords Dance, Tail Whip, Taunt, Torment

### Laprossand

- **Tier:** Reg A
- **Types:** Water / Ground
- **Abilities:** Clumping Up / Dissolution (H)
- **Base Stats:** HP 110 / Atk 80 / Def 95 / SpA 105 / SpD 85 / Spe 50 (**BST 525**)
- **Weight:** 235 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 107
- **Physical (27):** Astonish, Avalanche, Body Press, Body Slam, Bulldoze, Double-Edge, Drill Run, Earthquake, Facade, Fissure, Fling, Giga Impact, Horn Drill, Ice Shard, Icicle Spear, Iron Head, Liquidation, Outrage, Poltergeist, Rock Slide, Rock Tomb, Sand Tomb, Smart Strike, Stone Edge, Take Down, Waterfall, Zen Headbutt
- **Special (40):** Absorb, Alluring Voice, Ancient Power, Blizzard, Brine, Chilling Water, Disarming Voice, Dragon Pulse, Earth Power, Energy Ball, Flash Cannon, Freeze-Dry, Giga Drain, Hex, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mega Drain, Mud Shot, Mud-Slap, Muddy Water, Night Shade, Psychic, Psychic Noise, Scorching Sands, Shadow Ball, Sheer Cold, Sludge Bomb, Sparkling Aria, Spit Up, Surf, Tera Blast, Thunder, Thunderbolt, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (40):** Amnesia, Charm, Confuse Ray, Curse, Destiny Bond, Dragon Cheer, Dragon Dance, Endure, Gravity, Growl, Harden, Haze, Helping Hand, Hypnosis, Imprison, Iron Defense, Life Dew, Mist, Pain Split, Perish Song, Protect, Rain Dance, Reflect, Rest, Sand Attack, Sandstorm, Scary Face, Shore Up, Sing, Skill Swap, Sleep Talk, Snowscape, Spite, Stealth Rock, Stockpile, Substitute, Sunny Day, Swallow, Tickle, Trick

### Luxraptor

- **Tier:** Reg A
- **Types:** Electric / Flying
- **Abilities:** Underestimate / Migrate (H)
- **Base Stats:** HP 92 / Atk 120 / Def 82 / SpA 72 / SpD 69 / Spe 85 (**BST 520**)
- **Weight:** 33.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (33):** Acrobatics, Aerial Ace, Astonish, Bite, Body Slam, Brave Bird, Close Combat, Crunch, Double Kick, Double-Edge, Dual Wingbeat, Endeavor, Facade, Fire Fang, Fly, Fury Attack, Giga Impact, Ice Fang, Night Slash, Play Rough, Psychic Fangs, Quick Attack, Spark, Supercell Slam, Tackle, Take Down, Thief, Throat Chop, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack
- **Special (20):** Air Cutter, Air Slash, Charge Beam, Discharge, Electro Ball, Electroweb, Final Gambit, Heat Wave, Hurricane, Hyper Beam, Shock Wave, Snarl, Struggle Bug, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch
- **Status (28):** Agility, Baby-Doll Eyes, Charge, Confuse Ray, Double Team, Eerie Impulse, Electric Terrain, Endure, Fake Tears, Feather Dance, Growl, Helping Hand, Howl, Leer, Light Screen, Protect, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Thunder Wave, Whirlwind

### Lycanros-Dusk-Paldea-Combat

- **Tier:** Reg A
- **Types:** Rock / Fighting
- **Abilities:** Obliterate
- **Base Stats:** HP 90 / Atk 113 / Def 85 / SpA 42 / SpD 70 / Spe 105 (**BST 505**)
- **Weight:** 56.7 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (48):** Accelerock, Assurance, Bite, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Counter, Crunch, Crush Claw, Dig, Double Kick, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Giga Impact, Headbutt, High Horsepower, Iron Head, Lash Out, Last Resort, Outrage, Play Rough, Psychic Fangs, Quick Attack, Raging Bull, Reversal, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Smart Strike, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Thief, Thrash, Throat Chop, Thunder Fang, Trailblaze, Wild Charge, Zen Headbutt
- **Special (7):** Earth Power, Hyper Beam, Hyper Voice, Mud-Slap, Snarl, Surf, Tera Blast
- **Status (26):** Bulk Up, Charm, Curse, Double Team, Endure, Helping Hand, Howl, Iron Defense, Leer, Protect, Quick Guard, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Work Up

### Lycanros-Midday-Paldea-Aqua

- **Tier:** Reg A
- **Types:** Rock / Water
- **Abilities:** Eliminate / Oasis Lunch / Fighting Fury (H)
- **Base Stats:** HP 85 / Atk 117 / Def 85 / SpA 42 / SpD 67 / Spe 109 (**BST 505**)
- **Weight:** 56.7 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 86
- **Physical (47):** Accelerock, Aqua Jet, Bite, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Crunch, Dig, Double Kick, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Giga Impact, Headbutt, High Horsepower, Iron Head, Lash Out, Last Resort, Liquidation, Outrage, Play Rough, Psychic Fangs, Quick Attack, Raging Bull, Reversal, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Smart Strike, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Thief, Thrash, Thunder Fang, Trailblaze, Wave Crash, Wild Charge, Zen Headbutt
- **Special (12):** Chilling Water, Earth Power, Hydro Pump, Hyper Beam, Hyper Voice, Mud-Slap, Snarl, Surf, Swift, Tera Blast, Water Pulse, Whirlpool
- **Status (27):** Agility, Bulk Up, Charm, Curse, Double Team, Endure, Helping Hand, Howl, Iron Defense, Leer, Protect, Quick Guard, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Work Up

### Lycanros-Midnight-Paldea-Blaze

- **Tier:** Reg A
- **Types:** Rock / Fire
- **Abilities:** Dominate / Night Snack / Rustle Rage (H)
- **Base Stats:** HP 95 / Atk 115 / Def 90 / SpA 42 / SpD 72 / Spe 91 (**BST 505**)
- **Weight:** 56.7 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (56):** Bite, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Counter, Crunch, Dig, Double Kick, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Flame Charge, Flare Blitz, Fling, Focus Punch, Foul Play, Giga Impact, Headbutt, High Horsepower, Iron Head, Knock Off, Lash Out, Last Resort, Low Sweep, Outrage, Play Rough, Psychic Fangs, Raging Bull, Reversal, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Shadow Claw, Smart Strike, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Temper Flare, Thief, Thrash, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, Upper Hand, Wild Charge, Zen Headbutt
- **Special (10):** Earth Power, Fire Blast, Fire Spin, Flamethrower, Hyper Beam, Hyper Voice, Mud-Slap, Overheat, Snarl, Tera Blast
- **Status (26):** Bulk Up, Charm, Curse, Double Team, Endure, Helping Hand, Howl, Iron Defense, Leer, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Will-O-Wisp, Work Up

### Mausaiai

- **Tier:** Reg A
- **Types:** Normal / Poison
- **Abilities:** Friendly Prank / Berry Diet / Toxicologist (H)
- **Base Stats:** HP 68 / Atk 85 / Def 67 / SpA 72 / SpD 73 / Spe 110 (**BST 475**)
- **Weight:** 14.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 87
- **Physical (40):** Acrobatics, Aerial Ace, Beat Up, Bite, Bullet Seed, Cross Poison, Crunch, Dig, Double Hit, Double-Edge, Endeavor, Facade, Feint, Fling, Foul Play, Fury Swipes, Giga Impact, Gunk Shot, Knock Off, Low Kick, Low Sweep, Play Rough, Poison Fang, Poison Jab, Poison Tail, Population Bomb, Pounce, Pound, Scratch, Seed Bomb, Shadow Claw, Skitter Smack, Slash, Super Fang, Take Down, Thief, Throat Chop, Trailblaze, U-turn, X-Scissor
- **Special (14):** Acid Spray, Chilling Water, Echoed Voice, Grass Knot, Hyper Beam, Hyper Voice, Mud Shot, Mud-Slap, Sludge Bomb, Sludge Wave, Swift, Tera Blast, Venoshock, Water Pulse
- **Status (33):** After You, Agility, Baby-Doll Eyes, Baton Pass, Charm, Copycat, Doodle, Encore, Endure, Fake Tears, Flatter, Follow Me, Helping Hand, Leer, Metronome, Nasty Plot, Parting Shot, Protect, Psych Up, Rain Dance, Rest, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Switcheroo, Swords Dance, Taunt, Thunder Wave, Tickle, Tidy Up, Toxic

### Mausaiai-Four

- **Tier:** Reg A
- **Types:** Normal / Poison
- **Abilities:** Friendly Prank / Berry Diet / Toxicologist (H)
- **Base Stats:** HP 68 / Atk 85 / Def 67 / SpA 72 / SpD 73 / Spe 110 (**BST 475**)
- **Weight:** 15 kg
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Mausaiai** (see above).

### Megaflor

- **Tier:** Reg A
- **Types:** Fairy / Grass
- **Abilities:** Overbloom / Teamwork (H)
- **Base Stats:** HP 89 / Atk 73 / Def 84 / SpA 105 / SpD 127 / Spe 77 (**BST 555**)
- **Weight:** 55.3 kg
- **Gender:** F
- **Aliases:** `megaflorblue`, `megaflororange`, `megaflorred`, `megaflorwhite`, `megafloryellow`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 85
- **Physical (25):** Body Press, Body Slam, Bulldoze, Bullet Seed, Counter, Double-Edge, Dragon Tail, Earthquake, Endeavor, Facade, Flail, Giga Impact, Grassy Glide, Knock Off, Outrage, Petal Blizzard, Razor Leaf, Seed Bomb, Solar Blade, Stomping Tantrum, Tackle, Take Down, Trailblaze, Vine Whip, Zen Headbutt
- **Special (27):** Alluring Voice, Ancient Power, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Energy Ball, Fairy Wind, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Misty Explosion, Moonblast, Mud-Slap, Petal Dance, Pollen Puff, Psychic, Psychic Noise, Solar Beam, Stored Power, Swift, Tera Blast, Weather Ball
- **Status (33):** Baton Pass, Calm Mind, Charm, Copycat, Curse, Encore, Endure, Fake Tears, Grassy Terrain, Growl, Heal Pulse, Helping Hand, Ingrain, Leech Seed, Light Screen, Metronome, Misty Terrain, Poison Powder, Protect, Rain Dance, Reflect, Rest, Safeguard, Skill Swap, Sleep Talk, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Tearful Look, Trick, Wish

### Meowsdra-F

- **Tier:** Reg A
- **Types:** Psychic / Dragon
- **Abilities:** Root Snap / Hydrovision / Goo-Getter (H)
- **Base Stats:** HP 82 / Atk 74 / Def 73 / SpA 99 / SpD 115 / Spe 92 (**BST 535**)
- **Weight:** 79.5 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 107
- **Physical (33):** Aqua Tail, Body Press, Body Slam, Breaking Swipe, Bulldoze, Counter, Covet, Dig, Dragon Claw, Dragon Tail, Earthquake, Facade, Fake Out, Feint, Fire Punch, Flail, Focus Punch, Giga Impact, Knock Off, Outrage, Play Rough, Poison Tail, Power Whip, Rock Slide, Scratch, Skitter Smack, Stomping Tantrum, Sucker Punch, Tackle, Take Down, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (42):** Absorb, Acid Spray, Alluring Voice, Blizzard, Charge Beam, Chilling Water, Confusion, Dark Pulse, Disarming Voice, Draco Meteor, Dragon Breath, Dragon Pulse, Energy Ball, Expanding Force, Extrasensory, Fire Blast, Flamethrower, Focus Blast, Future Sight, Hydro Pump, Hyper Beam, Ice Beam, Magical Leaf, Mud Shot, Muddy Water, Psybeam, Psychic, Psychic Noise, Psyshock, Scald, Shadow Ball, Sludge Bomb, Sludge Wave, Stored Power, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Water Gun, Water Pulse, Weather Ball
- **Status (32):** Acid Armor, Baton Pass, Calm Mind, Charm, Curse, Dragon Cheer, Endure, Fake Tears, Gravity, Helping Hand, Leer, Life Dew, Light Screen, Nasty Plot, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Role Play, Skill Swap, Sleep Talk, Substitute, Sunny Day, Tearful Look, Thunder Wave, Tickle, Toxic, Trick, Trick Room, Yawn

### Meowsdra-Hisui

- **Tier:** Reg A
- **Types:** Psychic / Steel
- **Abilities:** Sly Slime / Sappy Jest / Knight's Eye (H)
- **Base Stats:** HP 80 / Atk 74 / Def 88 / SpA 96 / SpD 115 / Spe 82 (**BST 535**)
- **Weight:** 171.3 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 116
- **Physical (36):** Body Press, Body Slam, Breaking Swipe, Bulldoze, Counter, Covet, Dig, Dragon Claw, Dragon Tail, Earthquake, Facade, Fake Out, Feint, Fire Punch, Flail, Giga Impact, Gyro Ball, Heavy Slam, Ice Spinner, Iron Head, Iron Tail, Knock Off, Lash Out, Outrage, Play Rough, Rock Slide, Rock Tomb, Scratch, Skitter Smack, Stomping Tantrum, Sucker Punch, Tackle, Take Down, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (42):** Absorb, Acid Spray, Alluring Voice, Blizzard, Charge Beam, Chilling Water, Confusion, Dark Pulse, Disarming Voice, Draco Meteor, Dragon Breath, Dragon Pulse, Energy Ball, Expanding Force, Extrasensory, Fire Blast, Flamethrower, Flash Cannon, Future Sight, Hydro Pump, Hyper Beam, Ice Beam, Magical Leaf, Mud Shot, Muddy Water, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Steel Beam, Stored Power, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Water Gun, Water Pulse, Weather Ball
- **Status (38):** Acid Armor, Baton Pass, Calm Mind, Charm, Curse, Dragon Cheer, Endure, Fake Tears, Gravity, Helping Hand, Imprison, Leer, Life Dew, Light Screen, Mean Look, Misty Terrain, Nasty Plot, Protect, Psych Up, Psychic Terrain, Quick Guard, Rain Dance, Reflect, Rest, Role Play, Sandstorm, Scary Face, Shelter, Skill Swap, Sleep Talk, Substitute, Sunny Day, Tearful Look, Thunder Wave, Tickle, Trick, Trick Room, Yawn

### Miensphlosion-Hisui

- **Tier:** Reg A
- **Types:** Fire / Fighting
- **Abilities:** Down In Flames / From Ashes (H)
- **Base Stats:** HP 79 / Atk 106 / Def 72 / SpA 107 / SpD 72 / Spe 104 (**BST 540**)
- **Weight:** 52.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 110
- **Physical (56):** Acrobatics, Aerial Ace, Body Slam, Bounce, Brick Break, Bulldoze, Close Combat, Covet, Dig, Double Kick, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fake Out, Feint, Fire Fang, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Fling, Focus Punch, Force Palm, Fury Swipes, Giga Impact, Gyro Ball, High Jump Kick, Ice Spinner, Iron Head, Knock Off, Low Kick, Low Sweep, Play Rough, Poison Jab, Poltergeist, Pound, Quick Attack, Reversal, Rock Slide, Rock Tomb, Rollout, Shadow Claw, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Thunder Punch, Trailblaze, Triple Axel, U-turn, Upper Hand, Wild Charge, Zen Headbutt
- **Special (25):** Aura Sphere, Blast Burn, Burning Jealousy, Ember, Eruption, Extrasensory, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Grass Knot, Heat Wave, Hex, Hyper Beam, Infernal Parade, Inferno, Lava Plume, Night Shade, Overheat, Shadow Ball, Solar Beam, Swift, Tera Blast, Vacuum Wave
- **Status (29):** Agility, Baton Pass, Bulk Up, Calm Mind, Coaching, Confuse Ray, Curse, Defense Curl, Detect, Endure, Helping Hand, Hone Claws, Howl, Leer, Protect, Psych Up, Quick Guard, Rain Dance, Rest, Roar, Sleep Talk, Smokescreen, Spite, Substitute, Sunny Day, Swords Dance, Taunt, Wide Guard, Will-O-Wisp

### Noctoed

- **Tier:** Reg A
- **Types:** Water / Flying
- **Abilities:** Dive Goggles / High Energy / Stormy Sight (H)
- **Base Stats:** HP 95 / Atk 62 / Def 62 / SpA 88 / SpD 98 / Spe 90 (**BST 495**)
- **Weight:** 37.4 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 103
- **Physical (30):** Acrobatics, Aerial Ace, Body Slam, Bounce, Brave Bird, Brick Break, Bulldoze, Dig, Double-Edge, Dual Wingbeat, Earthquake, Endeavor, Facade, Fling, Fly, Focus Punch, Giga Impact, Ice Punch, Liquidation, Low Kick, Low Sweep, Peck, Pound, Sky Attack, Tackle, Take Down, Thief, Waterfall, Wing Attack, Zen Headbutt
- **Special (37):** Air Cutter, Air Slash, Blizzard, Bubble Beam, Chilling Water, Confusion, Dream Eater, Earth Power, Echoed Voice, Extrasensory, Focus Blast, Future Sight, Heat Wave, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Mud Shot, Mud-Slap, Muddy Water, Night Shade, Psybeam, Psychic, Psychic Noise, Shadow Ball, Stored Power, Surf, Swift, Tera Blast, Uproar, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (36):** Agility, Amnesia, Belly Drum, Calm Mind, Confuse Ray, Curse, Defog, Encore, Endure, Feather Dance, Growl, Haze, Helping Hand, Hypnosis, Imprison, Metronome, Mist, Nasty Plot, Perish Song, Protect, Psych Up, Rain Dance, Reflect, Rest, Roost, Scary Face, Skill Swap, Sleep Talk, Spite, Splash, Substitute, Sunny Day, Supersonic, Swagger, Tailwind, Whirlwind

### Oinksler

- **Tier:** Reg A
- **Types:** Normal / Fighting
- **Abilities:** Smelly Touch / Berry Feast / Thick Pressure (H)
- **Base Stats:** HP 95 / Atk 125 / Def 67 / SpA 49 / SpD 80 / Spe 102 (**BST 518**)
- **Weight:** 81.5 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 107
- **Physical (55):** Acrobatics, Aerial Ace, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Seed, Close Combat, Counter, Covet, Dig, Dire Claw, Double Hit, Double-Edge, Endeavor, Facade, Fake Out, False Swipe, Feint, Fire Punch, Fling, Focus Punch, Giga Impact, Gunk Shot, Headbutt, High Horsepower, Iron Head, Lash Out, Low Kick, Low Sweep, Metal Claw, Night Slash, Play Rough, Poison Jab, Poison Tail, Quick Attack, Reversal, Rock Slide, Rock Smash, Rock Tomb, Scratch, Seed Bomb, Shadow Claw, Slash, Stomping Tantrum, Super Fang, Tackle, Take Down, Thief, Throat Chop, Trailblaze, U-turn, Upper Hand, X-Scissor, Zen Headbutt
- **Special (22):** Acid Spray, Belch, Chilling Water, Disarming Voice, Earth Power, Echoed Voice, Energy Ball, Focus Blast, Grass Knot, Hyper Beam, Hyper Voice, Mud Shot, Mud-Slap, Shadow Ball, Sludge Bomb, Sludge Wave, Spit Up, Swift, Tera Blast, Uproar, Vacuum Wave, Venoshock
- **Status (30):** Agility, Bulk Up, Calm Mind, Coaching, Curse, Endure, Helping Hand, Hone Claws, Leer, Nasty Plot, Protect, Quick Guard, Rain Dance, Rest, Screech, Sleep Talk, Spite, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swallow, Switcheroo, Swords Dance, Tail Whip, Taunt, Toxic, Toxic Spikes, Work Up, Yawn

### Pincunguss

- **Tier:** Reg A
- **Types:** Electric / Grass
- **Abilities:** Jolt Spores / Respark (H)
- **Base Stats:** HP 81 / Atk 93 / Def 82 / SpA 90 / SpD 82 / Spe 22 (**BST 450**)
- **Weight:** 5.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (21):** Astonish, Body Slam, Bullet Seed, Facade, Foul Play, Fury Attack, Giga Impact, Liquidation, Peck, Poison Jab, Reversal, Rollout, Seed Bomb, Spark, Stomping Tantrum, Sucker Punch, Supercell Slam, Take Down, Throat Chop, Wild Charge, Zing Zap
- **Special (30):** Absorb, Bubble Beam, Charge Beam, Chilling Water, Clear Smog, Discharge, Electro Ball, Electroweb, Energy Ball, Giga Drain, Grass Knot, Hex, Hydro Pump, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Muddy Water, Pollen Puff, Scald, Sludge Bomb, Solar Beam, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Venoshock, Water Gun
- **Status (30):** Acupressure, Charge, Curse, Defense Curl, Electric Terrain, Endure, Grassy Terrain, Growth, Ingrain, Memento, Pain Split, Poison Powder, Protect, Rage Powder, Rain Dance, Recover, Rest, Scary Face, Sleep Talk, Spikes, Spore, Stun Spore, Substitute, Sunny Day, Sweet Scent, Synthesis, Thunder Wave, Toxic, Toxic Spikes, Worry Seed

### Porynoir-Z

- **Tier:** Reg A
- **Types:** Normal / Ghost
- **Abilities:** Night Vision / Malware (H)
- **Base Stats:** HP 65 / Atk 90 / Def 102 / SpA 116 / SpD 105 / Spe 67 (**BST 545**)
- **Weight:** 70.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (28):** Astonish, Bind, Body Slam, Brick Break, Double-Edge, Earthquake, Facade, Fire Punch, Fling, Focus Punch, Foul Play, Giga Impact, Hard Press, Ice Punch, Leech Life, Payback, Phantom Force, Poltergeist, Rock Slide, Rock Tomb, Shadow Punch, Shadow Sneak, Skitter Smack, Tackle, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (25):** Blizzard, Charge Beam, Dark Pulse, Discharge, Electroweb, Focus Blast, Future Sight, Hex, Hyper Beam, Ice Beam, Icy Wind, Night Shade, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Uproar, Zap Cannon
- **Status (40):** Agility, Calm Mind, Charge, Confuse Ray, Conversion, Conversion 2, Curse, Defense Curl, Destiny Bond, Disable, Eerie Impulse, Endure, Gravity, Haze, Helping Hand, Imprison, Leer, Lock-On, Magnet Rise, Mean Look, Memento, Metronome, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Recover, Recycle, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Quaquadueye-Hisui

- **Tier:** Reg A
- **Types:** Water / Fighting
- **Abilities:** Kelp Power / Prideful (H)
- **Base Stats:** HP 86 / Atk 116 / Def 80 / SpA 90 / SpD 85 / Spe 83 (**BST 540**)
- **Weight:** 49.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 111
- **Physical (51):** Acrobatics, Aerial Ace, Aqua Cutter, Aqua Jet, Aqua Step, Astonish, Brave Bird, Brick Break, Bullet Seed, Close Combat, Counter, Double Hit, Dual Wingbeat, Endeavor, Facade, False Swipe, Fling, Flip Turn, Focus Punch, Giga Impact, Grassy Glide, Ice Spinner, Knock Off, Last Resort, Leaf Blade, Leafage, Liquidation, Low Kick, Low Sweep, Mega Kick, Peck, Pluck, Pound, Rapid Spin, Razor Leaf, Reversal, Rock Tomb, Seed Bomb, Shadow Claw, Shadow Sneak, Smack Down, Sucker Punch, Tackle, Take Down, Trailblaze, Triple Arrows, Triple Axel, U-turn, Upper Hand, Wave Crash, Wing Attack
- **Special (27):** Air Cutter, Air Slash, Aura Sphere, Chilling Water, Disarming Voice, Energy Ball, Focus Blast, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hurricane, Hydro Cannon, Hydro Pump, Hyper Beam, Icy Wind, Leaf Storm, Magical Leaf, Night Shade, Solar Beam, Surf, Swift, Tera Blast, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (33):** Agility, Baton Pass, Bulk Up, Coaching, Confuse Ray, Defog, Detect, Double Team, Encore, Endure, Feather Dance, Focus Energy, Grassy Terrain, Growl, Haze, Helping Hand, Light Screen, Misty Terrain, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roost, Scary Face, Sleep Talk, Substitute, Sunny Day, Swords Dance, Synthesis, Tailwind, Taunt, Work Up

### Revarantis

- **Tier:** Reg A
- **Types:** Poison / Grass
- **Abilities:** Leaf Coat / Unfiltered (H)
- **Base Stats:** HP 75 / Atk 112 / Def 90 / SpA 87 / SpD 78 / Spe 67 (**BST 509**)
- **Weight:** 69.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 96
- **Physical (45):** Assurance, Body Slam, Brick Break, Bug Bite, Bulldoze, Bullet Seed, Double-Edge, Endeavor, Facade, False Swipe, Fling, Fury Cutter, Giga Impact, Grassy Glide, Gunk Shot, Gyro Ball, Hard Press, Headbutt, Heavy Slam, High Horsepower, Iron Head, Knock Off, Lash Out, Leaf Blade, Leafage, Leech Life, Lick, Low Sweep, Night Slash, Petal Blizzard, Poison Jab, Razor Leaf, Seed Bomb, Self-Destruct, Skitter Smack, Slash, Solar Blade, Spin Out, Superpower, Take Down, Temper Flare, Thief, Trailblaze, X-Scissor, Zen Headbutt
- **Special (20):** Acid Spray, Energy Ball, Flash Cannon, Giga Drain, Grass Knot, Hyper Beam, Leaf Storm, Magical Leaf, Overheat, Pollen Puff, Sludge, Sludge Bomb, Sludge Wave, Smog, Solar Beam, Steel Beam, Tera Blast, Uproar, Venoshock, Weather Ball
- **Status (31):** Curse, Defog, Endure, Grassy Terrain, Growth, Haze, Ingrain, Iron Defense, Magnet Rise, Metal Sound, Parting Shot, Poison Gas, Protect, Rain Dance, Rest, Sandstorm, Scary Face, Screech, Shift Gear, Sleep Talk, Substitute, Sunny Day, Swagger, Sweet Scent, Swords Dance, Synthesis, Taunt, Torment, Toxic, Toxic Spikes, Worry Seed

### Rhyperluna

- **Tier:** Reg A
- **Types:** Ground / Normal
- **Abilities:** Careless / Lithoproof / Shock Horror (H)
- **Base Stats:** HP 122 / Atk 140 / Def 117 / SpA 50 / SpD 71 / Spe 50 (**BST 550**)
- **Weight:** 286.4 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 127
- **Physical (75):** Aerial Ace, Avalanche, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Close Combat, Counter, Covet, Cross Chop, Crunch, Dig, Double-Edge, Dragon Rush, Dragon Tail, Drain Punch, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Hammer Arm, Hard Press, Headlong Rush, Heat Crash, Heavy Slam, High Horsepower, Horn Attack, Horn Drill, Ice Fang, Ice Punch, Iron Head, Lick, Low Kick, Megahorn, Metal Burst, Metal Claw, Night Slash, Outrage, Payback, Play Rough, Poison Jab, Reversal, Rock Blast, Rock Slide, Rock Tomb, Rock Wrecker, Scratch, Seed Bomb, Seismic Toss, Shadow Claw, Slash, Smack Down, Smart Strike, Stomp, Stomping Tantrum, Stone Edge, Supercell Slam, Tackle, Take Down, Temper Flare, Thief, Thrash, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze
- **Special (23):** Blizzard, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Meteor Beam, Mud Shot, Mud-Slap, Scorching Sands, Snore, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (29):** Baby-Doll Eyes, Belly Drum, Bulk Up, Charm, Curse, Endure, Fake Tears, Guard Split, Helping Hand, Iron Defense, Leer, Metronome, Play Nice, Protect, Rain Dance, Rest, Roar, Rock Polish, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Sweet Scent, Swords Dance, Tail Whip, Taunt, Yawn

### Sabliados

- **Tier:** Reg A
- **Types:** Ghost / Poison
- **Abilities:** Telescopic Sight / Slow Bugs / Nightly Jokes (H)
- **Base Stats:** HP 60 / Atk 85 / Def 75 / SpA 65 / SpD 70 / Spe 45 (**BST 400**)
- **Weight:** 22.3 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 121
- **Physical (50):** Aerial Ace, Astonish, Body Slam, Brick Break, Bug Bite, Cross Poison, Dig, Drain Punch, Facade, Fake Out, Feint, Fell Stinger, Fire Punch, Fling, Focus Punch, Foul Play, Fury Swipes, Giga Impact, Gyro Ball, Ice Punch, Knock Off, Lash Out, Leech Life, Low Kick, Low Sweep, Lunge, Megahorn, Metal Burst, Metal Claw, Night Slash, Phantom Force, Pin Missile, Poison Jab, Poison Sting, Poltergeist, Pounce, Rock Tomb, Scratch, Shadow Claw, Shadow Sneak, Skitter Smack, Smart Strike, Sucker Punch, Take Down, Thief, Throat Chop, Thunder Punch, Trailblaze, X-Scissor, Zen Headbutt
- **Special (26):** Absorb, Acid Spray, Bug Buzz, Dark Pulse, Dazzling Gleam, Electroweb, Energy Ball, Giga Drain, Hex, Hyper Beam, Icy Wind, Infestation, Mud Shot, Mud-Slap, Night Shade, Power Gem, Psybeam, Psychic, Shadow Ball, Sludge Bomb, Sludge Wave, Snarl, Solar Beam, Struggle Bug, Tera Blast, Venoshock
- **Status (45):** Agility, Baton Pass, Bulk Up, Calm Mind, Confuse Ray, Detect, Disable, Encore, Endure, Flatter, Focus Energy, Gravity, Helping Hand, Imprison, Leer, Light Screen, Mean Look, Metronome, Nasty Plot, Pain Split, Protect, Psych Up, Quash, Rage Powder, Rain Dance, Recover, Reflect, Rest, Scary Face, Skill Swap, Sleep Talk, Spite, Sticky Web, String Shot, Substitute, Sunny Day, Swords Dance, Taunt, Thunder Wave, Torment, Toxic, Toxic Spikes, Toxic Thread, Trick, Will-O-Wisp

### Salazzern

- **Tier:** Reg A
- **Types:** Flying / Poison
- **Abilities:** Deep Toxin / Clueless (H)
- **Base Stats:** HP 86 / Atk 67 / Def 75 / SpA 104 / SpD 75 / Spe 120 (**BST 527**)
- **Weight:** 53.6 kg
- **Gender:** F
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 112
- **Physical (44):** Acrobatics, Aerial Ace, Bite, Body Slam, Breaking Swipe, Brick Break, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Dual Wingbeat, Endeavor, Facade, Fake Out, Fire Fang, Fire Lash, Flame Charge, Flare Blitz, Fling, Fly, Foul Play, Giga Impact, Gunk Shot, Knock Off, Leech Life, Outrage, Poison Fang, Poison Jab, Poison Tail, Pound, Scale Shot, Scratch, Shadow Claw, Skitter Smack, Super Fang, Tackle, Take Down, Temper Flare, Thief, Trailblaze, U-turn, Wild Charge, Wing Attack, X-Scissor
- **Special (34):** Absorb, Acid Spray, Air Cutter, Air Slash, Belch, Boomburst, Burning Jealousy, Dark Pulse, Draco Meteor, Dragon Pulse, Ember, Fire Blast, Flamethrower, Focus Blast, Gust, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Incinerate, Mud-Slap, Overheat, Psychic, Psychic Noise, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Solar Beam, Swift, Tera Blast, Uproar, Venoshock, Water Pulse
- **Status (34):** Agility, Defog, Disable, Double Team, Dragon Cheer, Dragon Dance, Encore, Endure, Fake Tears, Helping Hand, Moonlight, Nasty Plot, Poison Gas, Protect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Supersonic, Swagger, Sweet Scent, Switcheroo, Tailwind, Taunt, Thunder Wave, Torment, Toxic, Toxic Spikes, Whirlwind, Will-O-Wisp

### Samureedee

- **Tier:** Reg A
- **Types:** Psychic / Water
- **Abilities:** Focus Falls / Armor Surge (H)
- **Base Stats:** HP 78 / Atk 82 / Def 70 / SpA 106 / SpD 82 / Spe 82 (**BST 500**)
- **Weight:** 61.3 kg
- **Gender:** M
- **Aliases:** `samureedeem`
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 98
- **Physical (36):** Aerial Ace, Aqua Cutter, Aqua Jet, Aqua Tail, Avalanche, Body Slam, Brick Break, Bulldoze, Dig, Drain Punch, Drill Run, Facade, Fake Out, False Swipe, Fling, Flip Turn, Fury Cutter, Giga Impact, Knock Off, Last Resort, Liquidation, Megahorn, Night Slash, Play Rough, Razor Shell, Retaliate, Sacred Sword, Slash, Smart Strike, Tackle, Take Down, Thief, Upper Hand, Waterfall, X-Scissor, Zen Headbutt
- **Special (31):** Air Slash, Blizzard, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Energy Ball, Expanding Force, Extrasensory, Grass Knot, Hydro Cannon, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Magical Leaf, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Stored Power, Surf, Swift, Tera Blast, Vacuum Wave, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (31):** After You, Calm Mind, Copycat, Detect, Encore, Endure, Focus Energy, Gravity, Healing Wish, Helping Hand, Imprison, Metronome, Play Nice, Power Split, Protect, Psych Up, Psychic Terrain, Rain Dance, Rest, Scary Face, Screech, Skill Swap, Sleep Talk, Snowscape, Soak, Substitute, Swords Dance, Tail Whip, Taunt, Trick, Trick Room

### Sandslash-Crossbreed

- **Tier:** Reg A
- **Types:** Ground / Ice
- **Abilities:** Tundra Veil / Tundra Rush (H)
- **Base Stats:** HP 75 / Atk 120 / Def 115 / SpA 35 / SpD 60 / Spe 65 (**BST 470**)
- **Weight:** 34.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 88
- **Physical (54):** Aerial Ace, Avalanche, Body Slam, Brick Break, Bulldoze, Counter, Crush Claw, Dig, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, False Swipe, Flail, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Gyro Ball, High Horsepower, Ice Punch, Ice Shard, Ice Spinner, Icicle Crash, Icicle Spear, Iron Head, Knock Off, Leech Life, Low Kick, Metal Burst, Metal Claw, Night Slash, Poison Jab, Poison Sting, Rapid Spin, Rock Slide, Rock Tomb, Rollout, Sand Tomb, Scratch, Shadow Claw, Slash, Smack Down, Stomping Tantrum, Stone Edge, Super Fang, Take Down, Thief, Throat Chop, Triple Axel, X-Scissor
- **Special (15):** Blizzard, Earth Power, Flash Cannon, Focus Blast, Hyper Beam, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Mud-Slap, Powder Snow, Scorching Sands, Steel Beam, Swift, Tera Blast
- **Status (19):** Agility, Amnesia, Curse, Defense Curl, Endure, Hone Claws, Iron Defense, Mist, Protect, Rest, Sand Attack, Sandstorm, Sleep Talk, Snowscape, Spikes, Stealth Rock, Substitute, Sunny Day, Swords Dance

### Scrafdent

- **Tier:** Reg A
- **Types:** Normal / Fighting
- **Abilities:** Scavenge / Hunger Fate (H)
- **Base Stats:** HP 112 / Atk 92 / Def 105 / SpA 50 / SpD 95 / Spe 39 (**BST 493**)
- **Weight:** 18 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 111
- **Physical (62):** Beat Up, Bite, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Seed, Close Combat, Counter, Covet, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Earthquake, Endeavor, Facade, Fake Out, Fire Fang, Fire Punch, Fling, Focus Punch, Foul Play, Giga Impact, Gyro Ball, Head Smash, Headbutt, High Horsepower, High Jump Kick, Ice Fang, Ice Punch, Iron Head, Knock Off, Lash Out, Last Resort, Low Kick, Low Sweep, Outrage, Payback, Poison Jab, Psychic Fangs, Reversal, Rock Slide, Rock Tomb, Rollout, Seed Bomb, Smack Down, Stomping Tantrum, Stone Edge, Super Fang, Tackle, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, Upper Hand, Wild Charge, Zen Headbutt
- **Special (15):** Acid Spray, Belch, Dark Pulse, Dragon Pulse, Focus Blast, Grass Knot, Hyper Beam, Hyper Voice, Mud Shot, Mud-Slap, Sludge Bomb, Snarl, Spit Up, Tera Blast, Uproar
- **Status (34):** Amnesia, Belly Drum, Bulk Up, Coaching, Curse, Defense Curl, Detect, Dragon Dance, Encore, Endure, Fake Tears, Helping Hand, Iron Defense, Leer, Metronome, Protect, Quick Guard, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Spite, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swagger, Swallow, Swords Dance, Tail Whip, Taunt, Torment

### Serpeblim

- **Tier:** Reg A
- **Types:** Grass / Ghost
- **Abilities:** Germinate / Sacrifice (H)
- **Base Stats:** HP 115 / Atk 80 / Def 70 / SpA 85 / SpD 75 / Spe 105 (**BST 530**)
- **Weight:** 39 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 110
- **Physical (33):** Acrobatics, Aerial Ace, Astonish, Body Slam, Breaking Swipe, Bullet Seed, Double-Edge, Dragon Tail, Explosion, Facade, Fling, Fly, Giga Impact, Grassy Glide, Gyro Ball, Iron Tail, Knock Off, Leaf Blade, Outrage, Payback, Petal Blizzard, Phantom Force, Scale Shot, Seed Bomb, Self-Destruct, Slam, Tackle, Take Down, Temper Flare, Thief, Trailblaze, Vine Whip, Wrap
- **Special (30):** Air Cutter, Air Slash, Clear Smog, Dragon Pulse, Energy Ball, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Gust, Hex, Hyper Beam, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Mirror Coat, Night Shade, Psybeam, Psychic, Shadow Ball, Solar Beam, Spit Up, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Twister, Weather Ball
- **Status (47):** Amnesia, Baton Pass, Calm Mind, Coil, Curse, Defog, Destiny Bond, Disable, Endure, Focus Energy, Gastro Acid, Glare, Grassy Terrain, Growth, Haze, Helping Hand, Hypnosis, Imprison, Leech Seed, Leer, Light Screen, Mean Look, Memento, Minimize, Pain Split, Protect, Rain Dance, Reflect, Rest, Scary Face, Skill Swap, Sleep Talk, Spite, Stockpile, Strength Sap, Substitute, Sunny Day, Swallow, Sweet Scent, Swords Dance, Synthesis, Tailwind, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Slowzone-Galar

- **Tier:** Reg A
- **Types:** Poison / Electric
- **Abilities:** Surgeon Eye / Neutral Polarity / Tough Brains (H)
- **Base Stats:** HP 90 / Atk 67 / Def 97 / SpA 121 / SpD 110 / Spe 45 (**BST 530**)
- **Weight:** 129.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 133
- **Physical (34):** Avalanche, Body Press, Body Slam, Brick Break, Bulldoze, Dig, Double-Edge, Drain Punch, Earthquake, Explosion, Facade, Fire Punch, Fling, Foul Play, Giga Impact, Gunk Shot, Gyro Ball, Hard Press, Headbutt, Heavy Slam, Iron Head, Liquidation, Low Sweep, Poison Jab, Spark, Stomp, Stomping Tantrum, Supercell Slam, Tackle, Take Down, Thunder Punch, Waterfall, Wild Charge, Zen Headbutt
- **Special (50):** Acid, Acid Spray, Belch, Blizzard, Charge Beam, Chilling Water, Confusion, Discharge, Eerie Spell, Electro Ball, Electroweb, Expanding Force, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Future Sight, Grass Knot, Hex, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Muddy Water, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Snarl, Steel Beam, Stored Power, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Venoshock, Volt Switch, Water Pulse, Weather Ball, Whirlpool, Zap Cannon
- **Status (49):** Amnesia, Belly Drum, Block, Calm Mind, Charge, Chilly Reception, Confuse Ray, Curse, Disable, Eerie Impulse, Electric Terrain, Endure, Gravity, Growl, Heal Pulse, Helping Hand, Imprison, Iron Defense, Light Screen, Lock-On, Magnet Rise, Magnetic Flux, Metal Sound, Metronome, Nasty Plot, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Sandstorm, Scary Face, Screech, Skill Swap, Slack Off, Sleep Talk, Snowscape, Substitute, Sunny Day, Supersonic, Swagger, Taunt, Thunder Wave, Toxic, Toxic Spikes, Trick, Trick Room, Yawn

### Spiritzer

- **Tier:** Reg A
- **Types:** Dark / Water
- **Abilities:** Hydrostatic Pressure
- **Base Stats:** HP 70 / Atk 82 / Def 98 / SpA 115 / SpD 98 / Spe 47 (**BST 510**)
- **Weight:** 71.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (26):** Aqua Jet, Aqua Tail, Body Slam, Bounce, Crabhammer, Facade, Flail, Flip Turn, Foul Play, Giga Impact, Lash Out, Liquidation, Payback, Phantom Force, Poltergeist, Pounce, Rock Slide, Rock Tomb, Shadow Sneak, Smack Down, Sucker Punch, Take Down, Thief, U-turn, Vise Grip, Waterfall
- **Special (33):** Aura Sphere, Blizzard, Bubble Beam, Burning Jealousy, Chilling Water, Dark Pulse, Dragon Pulse, Dream Eater, Flash Cannon, Focus Blast, Hex, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Muddy Water, Night Shade, Psybeam, Psychic, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Surf, Tera Blast, Venoshock, Water Gun, Water Pulse, Weather Ball
- **Status (33):** Ally Switch, Calm Mind, Confuse Ray, Curse, Destiny Bond, Disable, Endure, Entrainment, Heal Pulse, Helping Hand, Hone Claws, Hypnosis, Imprison, Memento, Nasty Plot, Pain Split, Protect, Rain Dance, Rest, Scary Face, Skill Swap, Sleep Talk, Smokescreen, Spite, Splash, Substitute, Sunny Day, Swords Dance, Taunt, Toxic, Trick, Trick Room, Will-O-Wisp

### Torklod

- **Tier:** Reg A
- **Types:** Fire / Poison
- **Abilities:** Smoke Absorb / Solar Radiation / Daft Shield (H)
- **Base Stats:** HP 100 / Atk 80 / Def 100 / SpA 85 / SpD 85 / Spe 20 (**BST 470**)
- **Weight:** 151.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 98
- **Physical (39):** Body Press, Body Slam, Bulldoze, Counter, Dig, Double Kick, Double-Edge, Earthquake, Facade, Fissure, Flail, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, Gunk Shot, Gyro Ball, Heat Crash, Heavy Slam, High Horsepower, Iron Head, Liquidation, Low Kick, Megahorn, Poison Jab, Poison Sting, Poison Tail, Rapid Spin, Rock Slide, Rock Tomb, Slam, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Trailblaze, Waterfall, Zen Headbutt
- **Special (31):** Acid Spray, Ancient Power, Burning Jealousy, Chilling Water, Clear Smog, Earth Power, Ember, Eruption, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hydro Pump, Hyper Beam, Inferno, Lava Plume, Mud Shot, Mud-Slap, Muddy Water, Overheat, Scorching Sands, Sludge Bomb, Sludge Wave, Smog, Solar Beam, Spit Up, Surf, Tera Blast, Venoshock, Water Pulse, Weather Ball
- **Status (28):** After You, Amnesia, Curse, Endure, Haze, Helping Hand, Iron Defense, Mist, Protect, Rain Dance, Recover, Rest, Sandstorm, Shell Smash, Sleep Talk, Smokescreen, Spikes, Stealth Rock, Stockpile, Substitute, Sunny Day, Swallow, Tail Whip, Toxic, Toxic Spikes, Will-O-Wisp, Withdraw, Yawn

### Toxtricorio

- **Tier:** Reg A
- **Types:** Flying / Electric
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Aliases:** `toxtricorioampedpompom`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Shift Gear, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Amped-Baile

- **Tier:** Reg A
- **Types:** Fire / Electric
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Shift Gear, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Amped-Pau

- **Tier:** Reg A
- **Types:** Psychic / Electric
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Shift Gear, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Amped-Sensu

- **Tier:** Reg A
- **Types:** Ghost / Electric
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Shift Gear, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Low-Key-Baile

- **Tier:** Reg A
- **Types:** Fire / Poison
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Magnetic Flux, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Low-Key-Pau

- **Tier:** Reg A
- **Types:** Psychic / Poison
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Magnetic Flux, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Low-Key-Pom-Pom

- **Tier:** Reg A
- **Types:** Electric / Poison
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Magnetic Flux, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Toxtricorio-Low-Key-Sensu

- **Tier:** Reg A
- **Types:** Ghost / Poison
- **Abilities:** Parroting
- **Base Stats:** HP 75 / Atk 84 / Def 70 / SpA 106 / SpD 70 / Spe 104 (**BST 509**)
- **Weight:** 21.7 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 103
- **Physical (29):** Acrobatics, Aerial Ace, Brick Break, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Flail, Fling, Fly, Giga Impact, Gunk Shot, Nuzzle, Peck, Pluck, Poison Jab, Poison Tail, Pound, Reversal, Spark, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze, U-turn, Wild Charge
- **Special (32):** Acid, Acid Spray, Air Cutter, Air Slash, Alluring Voice, Belch, Boomburst, Charge Beam, Discharge, Electro Ball, Electroweb, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Overdrive, Psychic Noise, Revelation Dance, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Venoshock, Volt Switch
- **Status (42):** Agility, Attract, Baton Pass, Calm Mind, Charge, Charm, Defog, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Flatter, Growl, Helping Hand, Leer, Magnetic Flux, Metal Sound, Metronome, Noble Roar, Protect, Psych Up, Quiver Dance, Rain Dance, Rest, Roost, Safeguard, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Tearful Look, Teeter Dance, Thunder Wave, Toxic, Toxic Spikes

### Tropisdale

- **Tier:** Reg A
- **Types:** Flying / Ground
- **Abilities:** Growing Grass / Healthy Lunch / Inner Power (H)
- **Base Stats:** HP 100 / Atk 100 / Def 95 / SpA 63 / SpD 97 / Spe 43 (**BST 498**)
- **Weight:** 510 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 90
- **Physical (46):** Aerial Ace, Body Press, Body Slam, Bulldoze, Bullet Seed, Close Combat, Counter, Double Kick, Double-Edge, Dragon Tail, Dual Wingbeat, Earthquake, Endeavor, Facade, Fissure, Fly, Giga Impact, Headbutt, Heavy Slam, High Horsepower, Iron Head, Lash Out, Leaf Blade, Low Kick, Low Sweep, Mega Kick, Outrage, Petal Blizzard, Razor Leaf, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Seed Bomb, Slam, Smack Down, Solar Blade, Stomp, Stomping Tantrum, Stone Edge, Strength, Superpower, Take Down, Trailblaze, U-turn, Zen Headbutt
- **Special (17):** Air Cutter, Air Slash, Dragon Pulse, Earth Power, Energy Ball, Focus Blast, Giga Drain, Grass Knot, Gust, Hurricane, Hyper Beam, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Solar Beam, Tera Blast
- **Status (27):** Calm Mind, Curse, Dragon Dance, Endure, Grassy Terrain, Growth, Helping Hand, Iron Defense, Leech Seed, Leer, Protect, Rain Dance, Rest, Roar, Sandstorm, Scary Face, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Tailwind, Whirlwind, Wide Guard

### Tyranaught

- **Tier:** Reg A
- **Types:** Rock / Fighting
- **Abilities:** Forbidden Garden / Sandproof (H)
- **Base Stats:** HP 94 / Atk 130 / Def 123 / SpA 84 / SpD 87 / Spe 62 (**BST 580**)
- **Weight:** 146 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 133
- **Physical (68):** Aerial Ace, Assurance, Avalanche, Bite, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Bullet Seed, Close Combat, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Earthquake, Endeavor, Facade, Feint, Fire Fang, Fire Punch, Fling, Focus Punch, Foul Play, Giga Impact, Grassy Glide, Gyro Ball, Hammer Arm, Hard Press, Heavy Slam, High Horsepower, Ice Fang, Ice Punch, Iron Head, Knock Off, Lash Out, Low Kick, Low Sweep, Metal Claw, Outrage, Payback, Pin Missile, Poison Jab, Reversal, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Sand Tomb, Seed Bomb, Shadow Claw, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Super Fang, Tackle, Take Down, Thrash, Thunder Fang, Thunder Punch, Trailblaze, Vine Whip, Wood Hammer, Zen Headbutt
- **Special (30):** Ancient Power, Blizzard, Dark Pulse, Dragon Pulse, Earth Power, Energy Ball, Fire Blast, Flamethrower, Focus Blast, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Muddy Water, Power Gem, Snarl, Solar Beam, Surf, Swift, Tera Blast, Thunder, Thunderbolt
- **Status (35):** Belly Drum, Bulk Up, Coaching, Curse, Dragon Dance, Endure, Focus Energy, Grassy Terrain, Growl, Helping Hand, Iron Defense, Leech Seed, Leer, Pain Split, Protect, Quick Guard, Rain Dance, Reflect, Rest, Roar, Sandstorm, Scary Face, Screech, Sleep Talk, Spikes, Spiky Shield, Spite, Stealth Rock, Substitute, Sunny Day, Swords Dance, Synthesis, Taunt, Thunder Wave, Wide Guard

### Venuvolt

- **Tier:** Reg A
- **Types:** Poison / Bug
- **Abilities:** Sunlit Flight
- **Base Stats:** HP 78 / Atk 76 / Def 86 / SpA 142 / SpD 87 / Spe 61 (**BST 530**)
- **Weight:** 72.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 102
- **Physical (35):** Acrobatics, Bite, Body Slam, Bug Bite, Bulldoze, Bullet Seed, Crunch, Dig, Double-Edge, Earthquake, Facade, False Swipe, Fly, Giga Impact, Grassy Glide, Guillotine, Knock Off, Lunge, Petal Blizzard, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Skitter Smack, Spark, Stomping Tantrum, Supercell Slam, Tackle, Take Down, Trailblaze, Vine Whip, Vise Grip, Wild Charge, X-Scissor
- **Special (31):** Acid Spray, Air Slash, Bug Buzz, Charge Beam, Discharge, Earth Power, Electro Ball, Electroweb, Energy Ball, Flash Cannon, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Petal Dance, Sludge Bomb, Solar Beam, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Venoshock, Volt Switch, Weather Ball, Zap Cannon
- **Status (36):** Agility, Amnesia, Baton Pass, Charge, Charm, Curse, Eerie Impulse, Electric Terrain, Endure, Grassy Terrain, Growl, Growth, Harden, Helping Hand, Ingrain, Iron Defense, Leech Seed, Light Screen, Poison Powder, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Powder, Sleep Talk, Sticky Web, String Shot, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Thunder Wave, Toxic, Worry Seed

### Victreevile

- **Tier:** Reg A
- **Types:** Grass / Poison
- **Abilities:** Quick Delivery / Fast Venom (H)
- **Base Stats:** HP 77 / Atk 92 / Def 75 / SpA 105 / SpD 80 / Spe 80 (**BST 509**)
- **Weight:** 17.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (25):** Body Slam, Bug Bite, Bullet Seed, Facade, Flail, Fling, Giga Impact, Grassy Glide, Knock Off, Leaf Blade, Leech Life, Lunge, Petal Blizzard, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Slam, Solar Blade, Sucker Punch, Thief, Trailblaze, Vine Whip, Wrap
- **Special (23):** Absorb, Acid, Acid Spray, Clear Smog, Dazzling Gleam, Energy Ball, Giga Drain, Grass Knot, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Petal Dance, Pollen Puff, Sludge Bomb, Sludge Wave, Solar Beam, Spit Up, Swift, Tera Blast, Venoshock, Weather Ball
- **Status (31):** After You, Charm, Encore, Endure, Gastro Acid, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Moonlight, Poison Powder, Protect, Reflect, Rest, Scary Face, Sleep Powder, Sleep Talk, Stockpile, Strength Sap, Stun Spore, Substitute, Sunny Day, Swallow, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Worry Seed

### Wigglylurk

- **Tier:** Reg A
- **Types:** Fairy / Ghost
- **Abilities:** All-Seeing / Tuff Claws / Malfunction (H)
- **Base Stats:** HP 114 / Atk 114 / Def 62 / SpA 70 / SpD 65 / Spe 50 (**BST 475**)
- **Weight:** 171 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 134
- **Physical (50):** Astonish, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Covet, Dig, Double-Edge, Drain Punch, Dynamic Punch, Earthquake, Endeavor, Facade, Fire Punch, Fling, Fly, Focus Punch, Giga Impact, Gyro Ball, Hammer Arm, Hard Press, Heat Crash, Heavy Slam, High Horsepower, Ice Punch, Ice Spinner, Knock Off, Last Resort, Low Kick, Low Sweep, Mega Punch, Phantom Force, Play Rough, Poltergeist, Pound, Present, Rock Slide, Rock Tomb, Rollout, Shadow Punch, Smack Down, Stomping Tantrum, Stone Edge, Take Down, Thief, Thunder Punch, Trailblaze, Wild Charge, Zen Headbutt
- **Special (41):** Alluring Voice, Blizzard, Charge Beam, Chilling Water, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Earth Power, Echoed Voice, Energy Ball, Expanding Force, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Grass Knot, Hex, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Magical Leaf, Misty Explosion, Mud-Slap, Night Shade, Psychic, Psychic Noise, Psyshock, Round, Scorching Sands, Shadow Ball, Solar Beam, Spit Up, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Water Pulse
- **Status (43):** Amnesia, Baton Pass, Calm Mind, Charm, Confuse Ray, Copycat, Curse, Defense Curl, Disable, Encore, Endure, Fake Tears, Gravity, Heal Pulse, Helping Hand, Imprison, Iron Defense, Light Screen, Metronome, Mimic, Misty Terrain, Nasty Plot, Pain Split, Perish Song, Protect, Psych Up, Rain Dance, Reflect, Rest, Sandstorm, Sing, Skill Swap, Sleep Talk, Stealth Rock, Stockpile, Substitute, Sunny Day, Swallow, Sweet Kiss, Taunt, Thunder Wave, Trick, Wish

### Wyrdguru

- **Tier:** Reg A
- **Types:** Normal / Psychic
- **Abilities:** Incorporate / Item Meddler / Mind Align (H)
- **Base Stats:** HP 105 / Atk 82 / Def 80 / SpA 101 / SpD 95 / Spe 62 (**BST 525**)
- **Weight:** 85.6 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (30):** Astonish, Bite, Body Slam, Brick Break, Bulldoze, Dig, Double Kick, Double-Edge, Earthquake, Endeavor, Facade, Fling, Foul Play, Giga Impact, High Horsepower, Knock Off, Last Resort, Lunge, Megahorn, Psyshield Bash, Rock Slide, Stomp, Tackle, Take Down, Thief, Thrash, Throat Chop, Trailblaze, Wild Charge, Zen Headbutt
- **Special (24):** Charge Beam, Chilling Water, Confusion, Dream Eater, Earth Power, Energy Ball, Expanding Force, Extrasensory, Focus Blast, Future Sight, Hyper Beam, Hyper Voice, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (38):** After You, Agility, Calm Mind, Confuse Ray, Curse, Disable, Encore, Endure, Gravity, Helping Hand, Hypnosis, Imprison, Instruct, Leer, Light Screen, Nasty Plot, Pain Split, Protect, Psych Up, Psychic Terrain, Quash, Rain Dance, Reflect, Rest, Roar, Role Play, Sand Attack, Scary Face, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Yawn

### Yanroar

- **Tier:** Reg A
- **Types:** Bug / Fire
- **Abilities:** Move Mastery / Item Lockdown / Speedy (H)
- **Base Stats:** HP 86 / Atk 72 / Def 79 / SpA 112 / SpD 61 / Spe 100 (**BST 510**)
- **Weight:** 66.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 88
- **Physical (35):** Acrobatics, Aerial Ace, Body Slam, Bug Bite, Bulldoze, Crunch, Dig, Double-Edge, Dual Wingbeat, Endeavor, Facade, Feint, Fire Fang, Flame Charge, Flare Blitz, Giga Impact, Headbutt, Leech Life, Lunge, Night Slash, Pounce, Psychic Fangs, Quick Attack, Reversal, Skitter Smack, Slash, Tackle, Take Down, Temper Flare, Thief, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack
- **Special (27):** Air Cutter, Air Slash, Ancient Power, Bug Buzz, Burning Jealousy, Dark Pulse, Echoed Voice, Ember, Fire Blast, Fire Spin, Flamethrower, Giga Drain, Heat Wave, Hyper Beam, Hyper Voice, Incinerate, Mud-Slap, Overheat, Psychic, Psychic Noise, Shadow Ball, Snarl, Solar Beam, Struggle Bug, Swift, Tera Blast, Uproar
- **Status (26):** Detect, Double Team, Endure, Entrainment, Helping Hand, Hypnosis, Leer, Noble Roar, Protect, Psych Up, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Supersonic, Swords Dance, Tailwind, Taunt, Whirlwind, Will-O-Wisp, Work Up, Yawn

### Bellicram

- **Tier:** Reg B
- **Types:** Water / Electric
- **Abilities:** Phalacrocoracimorphosis
- **Base Stats:** HP 100 / Atk 74 / Def 73 / SpA 102 / SpD 90 / Spe 65 (**BST 504**)
- **Weight:** 65.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 86
- **Physical (27):** Acrobatics, Aerial Ace, Aqua Cutter, Brave Bird, Dive, Drill Peck, Dual Wingbeat, Endeavor, Facade, Flail, Fly, Fury Attack, Giga Impact, Liquidation, Peck, Pluck, Pounce, Reversal, Spark, Sucker Punch, Supercell Slam, Tackle, Take Down, Thief, Thrash, Throat Chop, Wild Charge
- **Special (34):** Acid Spray, Air Cutter, Air Slash, Belch, Blizzard, Charge Beam, Chilling Water, Discharge, Electro Ball, Electroweb, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Muddy Water, Parabolic Charge, Spit Up, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Water Gun, Water Pulse, Weather Ball, Whirlpool, Zap Cannon
- **Status (25):** Agility, Amnesia, Aqua Ring, Charge, Confuse Ray, Defog, Eerie Impulse, Electric Terrain, Endure, Feather Dance, Light Screen, Protect, Rain Dance, Reflect, Rest, Roost, Slack Off, Sleep Talk, Soak, Stockpile, Substitute, Swallow, Tailwind, Thunder Wave, Toxic

### Bellotcha

- **Tier:** Reg B
- **Types:** Grass / Ghost
- **Abilities:** Tea Party Host / Summer Heat (H)
- **Base Stats:** HP 73 / Atk 70 / Def 101 / SpA 121 / SpD 90 / Spe 60 (**BST 515**)
- **Weight:** 4 kg
- **Gender:** N
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 85
- **Physical (19):** Astonish, Bullet Seed, Drain Punch, Endeavor, Facade, Flail, Fling, Foul Play, Giga Impact, Grassy Glide, Petal Blizzard, Phantom Force, Play Rough, Poltergeist, Razor Leaf, Seed Bomb, Solar Blade, Trailblaze, Triple Axel
- **Special (25):** Absorb, Acid, Acid Spray, Dazzling Gleam, Energy Ball, Giga Drain, Grass Knot, Hex, Hyper Beam, Leaf Storm, Magical Leaf, Matcha Gotcha, Mega Drain, Moonblast, Night Shade, Petal Dance, Pollen Puff, Scald, Shadow Ball, Sludge Bomb, Solar Beam, Tera Blast, Uproar, Venoshock, Weather Ball
- **Status (41):** After You, Baton Pass, Calm Mind, Charm, Curse, Encore, Endure, Grassy Terrain, Growth, Helping Hand, Imprison, Ingrain, Iron Defense, Leech Seed, Life Dew, Memento, Moonlight, Nasty Plot, Pain Split, Poison Powder, Protect, Psych Up, Quiver Dance, Rage Powder, Reflect, Rest, Sleep Powder, Sleep Talk, Spite, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Trick Room, Withdraw

### Bellotcha-Masterpiece

- **Tier:** Reg B
- **Types:** Grass / Ghost
- **Abilities:** Tea Party Host / Summer Heat (H)
- **Base Stats:** HP 73 / Atk 70 / Def 101 / SpA 121 / SpD 90 / Spe 60 (**BST 515**)
- **Weight:** 4 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 85
- **Physical (19):** Astonish, Bullet Seed, Drain Punch, Endeavor, Facade, Flail, Fling, Foul Play, Giga Impact, Grassy Glide, Petal Blizzard, Phantom Force, Play Rough, Poltergeist, Razor Leaf, Seed Bomb, Solar Blade, Trailblaze, Triple Axel
- **Special (25):** Absorb, Acid, Acid Spray, Dazzling Gleam, Energy Ball, Giga Drain, Grass Knot, Hex, Hyper Beam, Leaf Storm, Magical Leaf, Matcha Gotcha, Mega Drain, Moonblast, Night Shade, Petal Dance, Pollen Puff, Scald, Shadow Ball, Sludge Bomb, Solar Beam, Tera Blast, Uproar, Venoshock, Weather Ball
- **Status (41):** After You, Baton Pass, Calm Mind, Charm, Curse, Encore, Endure, Grassy Terrain, Growth, Helping Hand, Imprison, Ingrain, Iron Defense, Leech Seed, Life Dew, Memento, Moonlight, Nasty Plot, Pain Split, Poison Powder, Protect, Psych Up, Quiver Dance, Rage Powder, Reflect, Rest, Sleep Powder, Sleep Talk, Spite, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Trick Room, Withdraw

### Brute Bink

- **Tier:** Reg B
- **Types:** Dark / Fairy
- **Abilities:** Protolithos
- **Base Stats:** HP 81 / Atk 101 / Def 125 / SpA 65 / SpD 125 / Spe 53 (**BST 550**)
- **Weight:** 13.4 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (32):** Astonish, Body Press, Body Slam, Bullet Seed, Close Combat, Crunch, Double-Edge, Endeavor, Facade, Flail, Giga Impact, Gyro Ball, Heavy Slam, Iron Head, Lash Out, Outrage, Payback, Rock Blast, Rock Slide, Rock Tomb, Sand Tomb, Seed Bomb, Smack Down, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Thief, Thrash, Trailblaze, Zen Headbutt
- **Special (24):** Absorb, Ancient Power, Clear Smog, Dark Pulse, Dazzling Gleam, Earth Power, Energy Ball, Flash Cannon, Giga Drain, Grass Knot, Hex, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Meteor Beam, Misty Explosion, Moonblast, Pollen Puff, Power Gem, Psychic, Solar Beam, Tera Blast, Venoshock
- **Status (33):** Calm Mind, Charm, Confuse Ray, Endure, Grassy Terrain, Gravity, Growth, Guard Split, Harden, Ingrain, Iron Defense, Light Screen, Misty Terrain, Protect, Psych Up, Rage Powder, Rain Dance, Reflect, Rest, Rock Polish, Sandstorm, Scary Face, Skill Swap, Sleep Talk, Spikes, Spore, Stealth Rock, Stun Spore, Substitute, Sunny Day, Synthesis, Taunt, Trick Room

### Flutter Voir

- **Tier:** Reg B
- **Types:** Fairy / Psychic
- **Abilities:** Protoneuron
- **Base Stats:** HP 61 / Atk 61 / Def 61 / SpA 131 / SpD 125 / Spe 121 (**BST 560**)
- **Weight:** 26.2 kg
- **Gender:** N
- **Existing Sample Sets:** 6

- **Total Listed Moves:** 92
- **Physical (15):** Astonish, Body Slam, Facade, Fire Punch, Fling, Giga Impact, Ice Punch, Knock Off, Phantom Force, Poltergeist, Shadow Sneak, Thief, Thunder Punch, Triple Axel, Zen Headbutt
- **Special (35):** Alluring Voice, Aura Sphere, Charge Beam, Confusion, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Dream Eater, Energy Ball, Expanding Force, Focus Blast, Future Sight, Grass Knot, Hex, Hyper Beam, Hyper Voice, Icy Wind, Magical Leaf, Misty Explosion, Moonblast, Mystical Fire, Night Shade, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Vacuum Wave
- **Status (42):** Calm Mind, Charm, Confuse Ray, Destiny Bond, Disable, Double Team, Encore, Endure, Fake Tears, Gravity, Growl, Heal Pulse, Healing Wish, Helping Hand, Hypnosis, Imprison, Life Dew, Light Screen, Mean Look, Memento, Metronome, Misty Terrain, Pain Split, Perish Song, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Teleport, Thunder Wave, Trick, Trick Room, Will-O-Wisp, Wish

### Glider Wing

- **Tier:** Reg B
- **Types:** Bug / Ground
- **Abilities:** Prototoxin
- **Base Stats:** HP 95 / Atk 117 / Def 103 / SpA 65 / SpD 91 / Spe 89 (**BST 560**)
- **Weight:** 67.3 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 110
- **Physical (66):** Acrobatics, Aerial Ace, Body Press, Body Slam, Breaking Swipe, Brick Break, Bug Bite, Bulldoze, Close Combat, Counter, Crabhammer, Cross Poison, Crunch, Double-Edge, Dual Wingbeat, Earthquake, Facade, False Swipe, Feint, Fire Fang, First Impression, Flame Charge, Flare Blitz, Fling, Fury Cutter, Giga Impact, Gunk Shot, Heat Crash, Heavy Slam, High Horsepower, Ice Fang, Knock Off, Leech Life, Low Kick, Low Sweep, Lunge, Metal Claw, Night Slash, Poison Jab, Poison Sting, Poison Tail, Psychic Fangs, Quick Attack, Reversal, Rock Slide, Rock Tomb, Sand Tomb, Scale Shot, Skitter Smack, Slash, Stomp, Stomping Tantrum, Stone Edge, Superpower, Take Down, Temper Flare, Thief, Thrash, Throat Chop, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack, X-Scissor, Zen Headbutt
- **Special (16):** Bug Buzz, Dark Pulse, Earth Power, Ember, Giga Drain, Gust, Heat Wave, Hurricane, Hyper Beam, Mud Shot, Mud-Slap, Sludge Bomb, Struggle Bug, Swift, Tera Blast, Venoshock
- **Status (28):** Agility, Baton Pass, Bulk Up, Curse, Endure, Harden, Morning Sun, Poison Powder, Protect, Rain Dance, Rest, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Spikes, Stealth Rock, Stun Spore, Substitute, Sunny Day, Swords Dance, Tailwind, Taunt, Toxic, Toxic Spikes, Whirlwind, Will-O-Wisp

### Great Dozo

- **Tier:** Reg B
- **Types:** Fighting / Water
- **Abilities:** Protodyschronometria
- **Base Stats:** HP 133 / Atk 115 / Def 123 / SpA 69 / SpD 59 / Spe 61 (**BST 560**)
- **Weight:** 270 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 83
- **Physical (51):** Aqua Tail, Avalanche, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Crunch, Dig, Dive, Double-Edge, Earthquake, Endeavor, Facade, Fire Fang, Fissure, Flail, Giga Impact, Head Smash, Headlong Rush, Heavy Slam, High Horsepower, Horn Attack, Ice Fang, Ice Spinner, Iron Head, Knock Off, Liquidation, Megahorn, Order Up, Outrage, Play Rough, Rapid Spin, Reversal, Rock Slide, Rock Tomb, Rollout, Smack Down, Smart Strike, Stomping Tantrum, Stone Edge, Supercell Slam, Tackle, Take Down, Temper Flare, Thrash, Throat Chop, Thunder Fang, Waterfall, Wave Crash, Zen Headbutt
- **Special (12):** Chilling Water, Earth Power, Flash Cannon, Hydro Pump, Hyper Beam, Mud Shot, Mud-Slap, Psyshock, Surf, Tera Blast, Water Gun, Water Pulse
- **Status (20):** Bulk Up, Curse, Defense Curl, Endure, Noble Roar, Protect, Rain Dance, Rest, Roar, Sandstorm, Scary Face, Sleep Talk, Soak, Stealth Rock, Substitute, Sunny Day, Supersonic, Taunt, Tickle, Yawn

### Inteledoom

- **Tier:** Reg B
- **Types:** Water / Fire
- **Abilities:** Boiling Spot / Juicy Aim (H)
- **Base Stats:** HP 72 / Atk 87 / Def 57 / SpA 127 / SpD 72 / Spe 117 (**BST 532**)
- **Weight:** 40.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 115
- **Physical (41):** Acrobatics, Aqua Jet, Beat Up, Bind, Bite, Body Slam, Breaking Swipe, Comeuppance, Counter, Crunch, Double-Edge, Endeavor, Facade, Feint, Fell Stinger, Fire Fang, Flame Charge, Flare Blitz, Fling, Flip Turn, Foul Play, Giga Impact, Ice Shard, Icicle Spear, Lash Out, Liquidation, Pound, Psychic Fangs, Reversal, Skitter Smack, Smack Down, Sucker Punch, Super Fang, Take Down, Temper Flare, Thief, Throat Chop, Thunder Fang, Trailblaze, U-turn, Waterfall
- **Special (39):** Air Cutter, Air Slash, Blizzard, Burning Jealousy, Chilling Water, Dark Pulse, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hydro Cannon, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Incinerate, Inferno, Mud Shot, Mud-Slap, Muddy Water, Overheat, Scald, Shadow Ball, Sludge Bomb, Smog, Snarl, Snipe Shot, Solar Beam, Surf, Swift, Tera Blast, Vacuum Wave, Water Gun, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (35):** Agility, Aqua Ring, Baton Pass, Destiny Bond, Double Team, Endure, Growl, Haze, Helping Hand, Howl, Leer, Light Screen, Metronome, Mist, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Reflect, Rest, Roar, Scary Face, Sleep Talk, Snowscape, Soak, Spite, Substitute, Sunny Day, Swords Dance, Taunt, Tearful Look, Torment, Toxic, Will-O-Wisp

### Iron Avian-Hisui

- **Tier:** Reg B
- **Types:** Fire / Psychic
- **Abilities:** Jade Drive
- **Base Stats:** HP 96 / Atk 76 / Def 66 / SpA 126 / SpD 90 / Spe 104 (**BST 558**)
- **Weight:** 39.7 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 99
- **Physical (30):** Acrobatics, Aerial Ace, Body Slam, Brave Bird, Close Combat, Crush Claw, Double-Edge, Dual Wingbeat, Facade, Flame Charge, Flare Blitz, Fly, Giga Impact, Lunge, Metal Claw, Peck, Pounce, Reversal, Rock Slide, Rock Smash, Rock Tomb, Shadow Claw, Sky Attack, Slash, Superpower, Take Down, Thrash, U-turn, Wing Attack, Zen Headbutt
- **Special (40):** Acid Spray, Air Cutter, Air Slash, Bug Buzz, Charge Beam, Dazzling Gleam, Discharge, Ember, Energy Ball, Esper Wing, Expanding Force, Fiery Dance, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Future Sight, Gust, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Meteor Beam, Night Shade, Overheat, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Wave, Snarl, Solar Beam, Stored Power, Struggle Bug, Swift, Tera Blast, Vacuum Wave, Venoshock
- **Status (29):** Agility, Bulk Up, Calm Mind, Confuse Ray, Defog, Electric Terrain, Endure, Feather Dance, Helping Hand, Hone Claws, Leer, Light Screen, Metal Sound, Morning Sun, Protect, Psych Up, Psychic Terrain, Rain Dance, Rest, Roost, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Tailwind, Toxic, Toxic Spikes, Whirlwind

### Iron Bramble

- **Tier:** Reg B
- **Types:** Ground / Ghost
- **Abilities:** Wind Drive
- **Base Stats:** HP 80 / Atk 114 / Def 98 / SpA 76 / SpD 70 / Spe 100 (**BST 538**)
- **Weight:** 123 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 87
- **Physical (44):** Astonish, Beat Up, Body Press, Body Slam, Bulldoze, Bullet Seed, Double-Edge, Earthquake, Endeavor, Facade, Giga Impact, Grassy Glide, Gyro Ball, Hard Press, Heavy Slam, High Horsepower, Horn Attack, Ice Fang, Ice Spinner, Iron Head, Knock Off, Megahorn, Phantom Force, Poltergeist, Pounce, Power Whip, Rapid Spin, Rock Slide, Rock Tomb, Rollout, Seed Bomb, Shadow Sneak, Skitter Smack, Smart Strike, Steel Roller, Stomping Tantrum, Stone Edge, Supercell Slam, Take Down, Thief, Thunder Fang, Trailblaze, Wild Charge, Zen Headbutt
- **Special (21):** Absorb, Earth Power, Electro Ball, Energy Ball, Flash Cannon, Giga Drain, Grass Knot, Hex, Hyper Beam, Infestation, Leaf Storm, Mega Drain, Mud Shot, Mud-Slap, Night Shade, Shadow Ball, Solar Beam, Steel Beam, Tera Blast, Thunder, Volt Switch
- **Status (22):** Block, Confuse Ray, Curse, Defense Curl, Disable, Electric Terrain, Endure, Grassy Terrain, Iron Defense, Leech Seed, Metal Sound, Pain Split, Protect, Rest, Sandstorm, Scary Face, Sleep Talk, Spikes, Spite, Stealth Rock, Strength Sap, Substitute

### Iron Copper

- **Tier:** Reg B
- **Types:** Fighting / Steel
- **Abilities:** Heavy Drive
- **Base Stats:** HP 148 / Atk 140 / Def 88 / SpA 66 / SpD 68 / Spe 40 (**BST 550**)
- **Weight:** 515.4 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 85
- **Physical (50):** Arm Thrust, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Dig, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fake Out, Fire Punch, Fissure, Fling, Focus Punch, Force Palm, Giga Impact, Hard Press, Heat Crash, Heavy Slam, High Horsepower, Ice Punch, Iron Head, Knock Off, Low Kick, Low Sweep, Outrage, Play Rough, Reversal, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Rollout, Seismic Toss, Slam, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Strength, Supercell Slam, Superpower, Tackle, Take Down, Thunder Punch, Wild Charge, Zen Headbutt
- **Special (12):** Belch, Earth Power, Flash Cannon, Focus Blast, Hyper Beam, Mud Shot, Snarl, Steel Beam, Tera Blast, Thunder, Thunderbolt, Volt Switch
- **Status (23):** Belly Drum, Charge, Curse, Defense Curl, Detect, Electric Terrain, Endure, Focus Energy, Growl, Iron Defense, Metronome, Protect, Rest, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Swagger, Swords Dance, Taunt, Whirlwind

### Iron Deciduous

- **Tier:** Reg B
- **Types:** Fighting / Ghost
- **Abilities:** Phantom Drive
- **Base Stats:** HP 76 / Atk 118 / Def 82 / SpA 118 / SpD 82 / Spe 102 (**BST 578**)
- **Weight:** 25 kg
- **Gender:** N
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 127
- **Physical (50):** Acrobatics, Aerial Ace, Astonish, Brave Bird, Brick Break, Bullet Seed, Close Combat, Drain Punch, Dual Wingbeat, Facade, False Swipe, Feint, Fire Punch, Fling, Fury Cutter, Giga Impact, Grassy Glide, Ice Punch, Knock Off, Leaf Blade, Leafage, Liquidation, Low Kick, Low Sweep, Night Slash, Peck, Phantom Force, Pluck, Poison Jab, Poltergeist, Psycho Cut, Razor Leaf, Reversal, Seed Bomb, Shadow Claw, Shadow Sneak, Skitter Smack, Smack Down, Solar Blade, Spirit Break, Spirit Shackle, Sucker Punch, Tackle, Take Down, Throat Chop, Thunder Punch, Trailblaze, U-turn, X-Scissor, Zen Headbutt
- **Special (32):** Air Cutter, Air Slash, Aura Sphere, Charge Beam, Dazzling Gleam, Energy Ball, Expanding Force, Focus Blast, Frenzy Plant, Future Sight, Giga Drain, Grass Knot, Grass Pledge, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Leaf Storm, Magical Leaf, Moonblast, Night Shade, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Thunderbolt, Vacuum Wave
- **Status (45):** Agility, Baton Pass, Calm Mind, Coaching, Confuse Ray, Curse, Defog, Destiny Bond, Disable, Double Team, Electric Terrain, Encore, Endure, Feather Dance, Grassy Terrain, Growl, Haze, Helping Hand, Hypnosis, Imprison, Light Screen, Metronome, Misty Terrain, Nasty Plot, Protect, Psych Up, Psychic Terrain, Quick Guard, Rain Dance, Reflect, Rest, Roost, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Swords Dance, Synthesis, Tailwind, Taunt, Thunder Wave, Trick, Trick Room, Wide Guard

### Iron Fly

- **Tier:** Reg B
- **Types:** Rock / Ground
- **Abilities:** Air Drive
- **Base Stats:** HP 90 / Atk 118 / Def 96 / SpA 76 / SpD 82 / Spe 102 (**BST 564**)
- **Weight:** 192.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 120
- **Physical (55):** Aerial Ace, Astonish, Bite, Body Press, Body Slam, Breaking Swipe, Brick Break, Bug Bite, Bulldoze, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Dual Wingbeat, Earthquake, Facade, Feint, Fire Fang, Fire Punch, First Impression, Fissure, Flail, Fling, Fly, Fury Cutter, Giga Impact, Heavy Slam, High Horsepower, Ice Fang, Ice Punch, Iron Head, Low Kick, Metal Claw, Outrage, Pin Missile, Quick Attack, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Sand Tomb, Scale Shot, Smack Down, Stomping Tantrum, Stone Edge, Supercell Slam, Superpower, Take Down, Throat Chop, Thunder Fang, Thunder Punch, U-turn, Wild Charge
- **Special (38):** Air Cutter, Air Slash, Alluring Voice, Blizzard, Boomburst, Bug Buzz, Charge Beam, Draco Meteor, Dragon Breath, Dragon Pulse, Earth Power, Electro Ball, Electroweb, Fire Blast, Fire Spin, Flamethrower, Focus Blast, Giga Drain, Gust, Heat Wave, Hyper Beam, Ice Beam, Meteor Beam, Mud Shot, Mud-Slap, Power Gem, Psychic Noise, Scorching Sands, Snarl, Solar Beam, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Vacuum Wave, Volt Switch
- **Status (27):** Agility, Charge, Curse, Dragon Cheer, Dragon Dance, Eerie Impulse, Electric Terrain, Endure, Helping Hand, Iron Defense, Protect, Rain Dance, Rest, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Spikes, Stealth Rock, Substitute, Sunny Day, Supersonic, Swords Dance, Tailwind, Taunt, Thunder Wave

### Iron Fox

- **Tier:** Reg B
- **Types:** Ice / Fire
- **Abilities:** Magic Drive
- **Base Stats:** HP 66 / Atk 74 / Def 100 / SpA 120 / SpD 80 / Spe 120 (**BST 560**)
- **Weight:** 25 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 100
- **Physical (23):** Acrobatics, Avalanche, Body Slam, Drill Peck, Facade, Fire Punch, Flame Charge, Flare Blitz, Fling, Flip Turn, Foul Play, Giga Impact, Ice Punch, Ice Spinner, Low Kick, Play Rough, Present, Scratch, Take Down, Thief, Thunder Punch, U-turn, Zen Headbutt
- **Special (41):** Air Cutter, Blast Burn, Blizzard, Burning Jealousy, Chilling Water, Dazzling Gleam, Ember, Expanding Force, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Freeze-Dry, Future Sight, Grass Knot, Heat Wave, Hex, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Mystical Fire, Night Shade, Overheat, Powder Snow, Psybeam, Psychic, Psychic Noise, Psyshock, Scorching Sands, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Water Pulse, Whirlpool
- **Status (36):** Agility, Aurora Veil, Calm Mind, Charm, Confuse Ray, Copycat, Electric Terrain, Encore, Endure, Helping Hand, Howl, Hypnosis, Imprison, Light Screen, Magic Room, Metronome, Nasty Plot, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Role Play, Skill Swap, Sleep Talk, Snowscape, Substitute, Sunny Day, Switcheroo, Tail Whip, Taunt, Trick, Trick Room, Will-O-Wisp, Wish

### Iron Onigiri

- **Tier:** Reg B
- **Types:** Dark / Water
- **Abilities:** Jelly-Filled Drive
- **Base Stats:** HP 82 / Atk 66 / Def 74 / SpA 122 / SpD 88 / Spe 108 (**BST 540**)
- **Weight:** 59.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (23):** Acrobatics, Assurance, Body Slam, Counter, Crunch, Double-Edge, Dragon Tail, Dual Wingbeat, Facade, Fire Fang, Fly, Giga Impact, Iron Head, Knock Off, Lash Out, Lunge, Outrage, Rapid Spin, Rock Tomb, Take Down, Throat Chop, U-turn, Zen Headbutt
- **Special (29):** Air Cutter, Air Slash, Charge Beam, Chilling Water, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Icy Wind, Meteor Beam, Mirror Coat, Muddy Water, Snarl, Surf, Tera Blast, Tri Attack, Water Gun, Water Pulse, Whirlpool
- **Status (24):** Baton Pass, Dragon Cheer, Dragon Dance, Electric Terrain, Endure, Focus Energy, Harden, Helping Hand, Memento, Metal Sound, Nasty Plot, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Talk, Soak, Splash, Substitute, Sunny Day, Tailwind, Taunt, Work Up

### Iron Onigiri-Droopy

- **Tier:** Reg B
- **Types:** Dark / Water
- **Abilities:** Jelly-Filled Drive
- **Base Stats:** HP 82 / Atk 66 / Def 74 / SpA 122 / SpD 88 / Spe 108 (**BST 540**)
- **Weight:** 59.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (23):** Acrobatics, Assurance, Body Slam, Counter, Crunch, Double-Edge, Dragon Tail, Dual Wingbeat, Facade, Fire Fang, Fly, Giga Impact, Iron Head, Knock Off, Lash Out, Lunge, Outrage, Rapid Spin, Rock Tomb, Take Down, Throat Chop, U-turn, Zen Headbutt
- **Special (29):** Air Cutter, Air Slash, Charge Beam, Chilling Water, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Icy Wind, Meteor Beam, Mirror Coat, Muddy Water, Snarl, Surf, Tera Blast, Tri Attack, Water Gun, Water Pulse, Whirlpool
- **Status (24):** Baton Pass, Dragon Cheer, Dragon Dance, Electric Terrain, Endure, Focus Energy, Harden, Helping Hand, Memento, Metal Sound, Nasty Plot, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Talk, Soak, Splash, Substitute, Sunny Day, Tailwind, Taunt, Work Up

### Iron Onigiri-Stretchy

- **Tier:** Reg B
- **Types:** Dark / Water
- **Abilities:** Jelly-Filled Drive
- **Base Stats:** HP 82 / Atk 66 / Def 74 / SpA 122 / SpD 88 / Spe 108 (**BST 540**)
- **Weight:** 59.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 76
- **Physical (23):** Acrobatics, Assurance, Body Slam, Counter, Crunch, Double-Edge, Dragon Tail, Dual Wingbeat, Facade, Fire Fang, Fly, Giga Impact, Iron Head, Knock Off, Lash Out, Lunge, Outrage, Rapid Spin, Rock Tomb, Take Down, Throat Chop, U-turn, Zen Headbutt
- **Special (29):** Air Cutter, Air Slash, Charge Beam, Chilling Water, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Heat Wave, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Icy Wind, Meteor Beam, Mirror Coat, Muddy Water, Snarl, Surf, Tera Blast, Tri Attack, Water Gun, Water Pulse, Whirlpool
- **Status (24):** Baton Pass, Dragon Cheer, Dragon Dance, Electric Terrain, Endure, Focus Energy, Harden, Helping Hand, Memento, Metal Sound, Nasty Plot, Protect, Rain Dance, Rest, Roar, Scary Face, Sleep Talk, Soak, Splash, Substitute, Sunny Day, Tailwind, Taunt, Work Up

### Kilowachu

- **Tier:** Reg B
- **Types:** Electric / Flying
- **Abilities:** Wind Energy / Polarity (H)
- **Base Stats:** HP 70 / Atk 80 / Def 60 / SpA 105 / SpD 70 / Spe 120 (**BST 505**)
- **Weight:** 34.3 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 90
- **Physical (35):** Acrobatics, Aerial Ace, Body Slam, Brave Bird, Brick Break, Dig, Dual Wingbeat, Endeavor, Facade, Fake Out, Feint, Flail, Fling, Fly, Focus Punch, Giga Impact, Iron Tail, Knock Off, Nuzzle, Peck, Play Rough, Pluck, Present, Quick Attack, Reversal, Spark, Supercell Slam, Take Down, Thief, Thunder Punch, Trailblaze, U-turn, Upper Hand, Volt Tackle, Wild Charge
- **Special (23):** Air Cutter, Air Slash, Alluring Voice, Charge Beam, Disarming Voice, Discharge, Draining Kiss, Electro Ball, Electroweb, Focus Blast, Grass Knot, Hurricane, Hyper Beam, Spit Up, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Weather Ball
- **Status (32):** Agility, Celebrate, Charge, Charm, Double Team, Eerie Impulse, Electric Terrain, Encore, Endure, Fake Tears, Feather Dance, Growl, Helping Hand, Light Screen, Nasty Plot, Play Nice, Protect, Rain Dance, Reflect, Rest, Roost, Scary Face, Sleep Talk, Stockpile, Substitute, Swallow, Sweet Kiss, Tail Whip, Tailwind, Thunder Wave, Tickle, Wish

### Moon Knight

- **Tier:** Reg B
- **Types:** Dragon / Steel
- **Abilities:** Protorefraction
- **Base Stats:** HP 101 / Atk 119 / Def 89 / SpA 55 / SpD 93 / Spe 103 (**BST 560**)
- **Weight:** 227.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 101
- **Physical (50):** Acrobatics, Aerial Ace, Bite, Body Press, Body Slam, Brave Bird, Breaking Swipe, Brick Break, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Drill Peck, Dual Wingbeat, Earthquake, Facade, Fire Fang, Fly, Fury Attack, Giga Impact, Headbutt, Heavy Slam, Iron Head, Jaw Lock, Knock Off, Lash Out, Metal Claw, Night Slash, Outrage, Peck, Pluck, Power Trip, Reversal, Rock Slide, Rock Smash, Scale Shot, Shadow Claw, Sky Attack, Steel Wing, Stomping Tantrum, Stone Edge, Take Down, Thief, Throat Chop, Thunder Fang, U-turn, X-Scissor, Zen Headbutt
- **Special (20):** Air Cutter, Air Slash, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Heat Wave, Hurricane, Hydro Pump, Hyper Beam, Hyper Voice, Incinerate, Snarl, Steel Beam, Swift, Tera Blast
- **Status (31):** Agility, Bulk Up, Curse, Defog, Dragon Cheer, Dragon Dance, Endure, Fake Tears, Focus Energy, Hone Claws, Iron Defense, Leer, Light Screen, Metal Sound, Nasty Plot, Protect, Rain Dance, Reflect, Rest, Roar, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Tailwind, Taunt

### Sandy Apes

- **Tier:** Reg B
- **Types:** Ground / Fighting
- **Abilities:** Protopyre
- **Base Stats:** HP 81 / Atk 93 / Def 85 / SpA 117 / SpD 79 / Spe 115 (**BST 570**)
- **Weight:** 57.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 131
- **Physical (55):** Acrobatics, Aerial Ace, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Counter, Dig, Double Kick, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fake Out, Feint, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Fling, Focus Punch, Fury Swipes, Giga Impact, Gunk Shot, Heavy Slam, High Horsepower, Knock Off, Lash Out, Low Kick, Low Sweep, Mach Punch, Poison Jab, Raging Fury, Reversal, Rock Slide, Rock Tomb, Sand Tomb, Scratch, Shadow Claw, Smack Down, Spark, Stomping Tantrum, Stone Edge, Supercell Slam, Take Down, Temper Flare, Thief, Throat Chop, Thunder Punch, U-turn, Upper Hand, Wild Charge, Zen Headbutt
- **Special (35):** Aura Sphere, Blast Burn, Burning Jealousy, Charge Beam, Discharge, Earth Power, Electro Ball, Electroweb, Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Flash Cannon, Focus Blast, Grass Knot, Heat Wave, Hyper Beam, Mirror Coat, Mud Shot, Mud-Slap, Overheat, Power Gem, Scorching Sands, Solar Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Uproar, Vacuum Wave, Volt Switch, Zap Cannon
- **Status (41):** Agility, Bulk Up, Calm Mind, Charge, Coaching, Eerie Impulse, Electric Terrain, Encore, Endure, Fake Tears, Focus Energy, Gravity, Helping Hand, Iron Defense, Leer, Light Screen, Magnetic Flux, Metal Sound, Metronome, Nasty Plot, Protect, Psych Up, Reflect, Rest, Roar, Sandstorm, Scary Face, Screech, Slack Off, Sleep Talk, Spikes, Stealth Rock, Substitute, Sunny Day, Supersonic, Switcheroo, Swords Dance, Taunt, Thunder Wave, Torment, Will-O-Wisp

### Sceptimora

- **Tier:** Reg B
- **Types:** Grass / Rock
- **Abilities:** Poison Ivy / Off-Scale (H)
- **Base Stats:** HP 80 / Atk 70 / Def 77 / SpA 130 / SpD 85 / Spe 103 (**BST 545**)
- **Weight:** 48.6 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 120
- **Physical (55):** Acrobatics, Aerial Ace, Assurance, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Bullet Seed, Crunch, Dig, Double Kick, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Earthquake, Endeavor, Explosion, Facade, False Swipe, Fling, Focus Punch, Fury Cutter, Giga Impact, Grassy Glide, Gunk Shot, Leaf Blade, Leafage, Low Kick, Low Sweep, Mortal Spin, Night Slash, Outrage, Pound, Quick Attack, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Sand Tomb, Scale Shot, Seed Bomb, Self-Destruct, Slam, Slash, Smack Down, Solar Blade, Stone Edge, Take Down, Thief, Throat Chop, Thunder Punch, Trailblaze, Upper Hand, X-Scissor
- **Special (28):** Absorb, Acid Spray, Ancient Power, Dazzling Gleam, Dragon Breath, Dragon Pulse, Earth Power, Energy Ball, Flash Cannon, Focus Blast, Frenzy Plant, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Meteor Beam, Mud Shot, Power Gem, Sludge Bomb, Sludge Wave, Solar Beam, Swift, Tera Blast, Vacuum Wave, Venoshock
- **Status (37):** Acid Armor, Agility, Confuse Ray, Detect, Double Team, Dragon Cheer, Dragon Dance, Endure, Grassy Terrain, Harden, Helping Hand, Iron Defense, Leech Seed, Leer, Light Screen, Memento, Protect, Quick Guard, Rain Dance, Reflect, Rest, Roar, Rock Polish, Sandstorm, Screech, Shed Tail, Sleep Talk, Spikes, Spiky Shield, Stealth Rock, Substitute, Sunny Day, Swords Dance, Synthesis, Toxic, Toxic Spikes, Worry Seed

### Scream Buzz

- **Tier:** Reg B
- **Types:** Fairy / Dark
- **Abilities:** Protoavian
- **Base Stats:** HP 115 / Atk 65 / Def 105 / SpA 60 / SpD 105 / Spe 105 (**BST 555**)
- **Weight:** 23.8 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 117
- **Physical (37):** Acrobatics, Aerial Ace, Bite, Body Slam, Bone Rush, Brave Bird, Crunch, Dig, Double-Edge, Drain Punch, Dual Wingbeat, Facade, Fire Fang, Fire Punch, Fling, Fly, Foul Play, Giga Impact, Gyro Ball, Ice Fang, Ice Punch, Knock Off, Lash Out, Play Rough, Pluck, Pound, Psychic Fangs, Rock Tomb, Sky Attack, Stomping Tantrum, Take Down, Thief, Throat Chop, Thunder Fang, Thunder Punch, U-turn, Zen Headbutt
- **Special (31):** Air Cutter, Air Slash, Blizzard, Boomburst, Dark Pulse, Dazzling Gleam, Expanding Force, Fire Blast, Flamethrower, Focus Blast, Grass Knot, Gust, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Ice Beam, Misty Explosion, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Snarl, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Water Pulse
- **Status (49):** Amnesia, Attract, Baton Pass, Bulk Up, Calm Mind, Defog, Disable, Encore, Endure, Fake Tears, Feather Dance, Flatter, Helping Hand, Howl, Imprison, Iron Defense, Leer, Light Screen, Mean Look, Metronome, Misty Terrain, Nasty Plot, Noble Roar, Perish Song, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Roar, Roost, Sandstorm, Scary Face, Sing, Sleep Talk, Snowscape, Spite, Stealth Rock, Substitute, Sunny Day, Tailwind, Taunt, Thunder Wave, Toxic, Trick, Trick Room, Whirlwind, Wish

### Skelenine

- **Tier:** Reg B
- **Types:** Fire
- **Abilities:** Inflame / Litnitwit (H)
- **Base Stats:** HP 99 / Atk 99 / Def 100 / SpA 105 / SpD 77 / Spe 80 (**BST 560**)
- **Weight:** 240.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 87
- **Physical (39):** Aerial Ace, Bite, Body Slam, Bulldoze, Close Combat, Covet, Crunch, Dig, Double Kick, Double-Edge, Earthquake, Extreme Speed, Facade, Fire Fang, Flame Charge, Flame Wheel, Flare Blitz, Giga Impact, Heat Crash, Iron Head, Lick, Outrage, Play Rough, Poltergeist, Psychic Fangs, Raging Fury, Retaliate, Reversal, Seed Bomb, Shadow Claw, Stomping Tantrum, Tackle, Take Down, Temper Flare, Thief, Thrash, Thunder Fang, Wild Charge, Zen Headbutt
- **Special (27):** Alluring Voice, Belch, Blast Burn, Disarming Voice, Dragon Pulse, Earth Power, Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Heat Wave, Hex, Hyper Beam, Hyper Voice, Incinerate, Mud-Slap, Night Shade, Overheat, Round, Scorching Sands, Shadow Ball, Snarl, Solar Beam, Swift, Tera Blast, Torch Song
- **Status (21):** Agility, Charm, Curse, Encore, Endure, Helping Hand, Howl, Imprison, Leer, Morning Sun, Protect, Rest, Roar, Scary Face, Sing, Slack Off, Sleep Talk, Substitute, Sunny Day, Will-O-Wisp, Yawn

### Abomascott

- **Tier:** Reg C
- **Types:** Grass / Fairy
- **Abilities:** Drought / Humourless (H)
- **Base Stats:** HP 75 / Atk 79 / Def 80 / SpA 86 / SpD 80 / Spe 106 (**BST 506**)
- **Weight:** 71.1 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 100
- **Physical (35):** Avalanche, Beat Up, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Seed, Double-Edge, Earthquake, Endeavor, Facade, Fling, Focus Punch, Giga Impact, Grassy Glide, Hard Press, Ice Punch, Ice Shard, Ice Spinner, Icicle Spear, Leafage, Low Kick, Outrage, Play Rough, Razor Leaf, Rock Slide, Rock Tomb, Seed Bomb, Stomp, Stomping Tantrum, Take Down, Thief, Trailblaze, U-turn, Wood Hammer
- **Special (29):** Absorb, Blizzard, Chilling Water, Dazzling Gleam, Earth Power, Energy Ball, Fairy Wind, Focus Blast, Giga Drain, Grass Knot, Gust, Hurricane, Hyper Beam, Ice Beam, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Mud-Slap, Powder Snow, Psychic, Shadow Ball, Sheer Cold, Solar Beam, Swift, Tera Blast, Water Pulse, Weather Ball
- **Status (36):** Aurora Veil, Charm, Cotton Guard, Cotton Spore, Curse, Encore, Endure, Fake Tears, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Leer, Light Screen, Memento, Mist, Misty Terrain, Poison Powder, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Snowscape, Stun Spore, Substitute, Sunny Day, Swagger, Switcheroo, Swords Dance, Tailwind, Taunt, Tickle, Trick Room, Worry Seed

### Annihisprit

- **Tier:** Reg C
- **Types:** Psychic / Ghost
- **Abilities:** Fight and Flight
- **Base Stats:** HP 95 / Atk 110 / Def 92 / SpA 97 / SpD 97 / Spe 85 (**BST 576**)
- **Weight:** 28.2 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 129
- **Physical (53):** Acrobatics, Assurance, Beat Up, Body Slam, Brick Break, Bulldoze, Close Combat, Counter, Covet, Cross Chop, Dig, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fire Punch, Fling, Focus Punch, Fury Swipes, Giga Impact, Gunk Shot, Ice Punch, Iron Tail, Knock Off, Lash Out, Low Kick, Low Sweep, Night Slash, Outrage, Phantom Force, Play Rough, Poison Jab, Psycho Cut, Rage Fist, Reversal, Rock Slide, Rock Tomb, Scratch, Seed Bomb, Seismic Toss, Shadow Claw, Shadow Punch, Smack Down, Stomping Tantrum, Stone Edge, Take Down, Thief, Thrash, Throat Chop, Thunder Punch, U-turn, Zen Headbutt
- **Special (33):** Blizzard, Charge Beam, Confusion, Dazzling Gleam, Draining Kiss, Energy Ball, Expanding Force, Extrasensory, Final Gambit, Focus Blast, Future Sight, Grass Knot, Hyper Beam, Ice Beam, Mystical Power, Night Shade, Overheat, Psybeam, Psychic, Psychic Noise, Psyshock, Round, Shadow Ball, Snore, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Tri Attack, Uproar, Vacuum Wave, Water Pulse
- **Status (43):** Ally Switch, Baton Pass, Bulk Up, Calm Mind, Charm, Coaching, Confuse Ray, Copycat, Curse, Encore, Endure, Flatter, Focus Energy, Healing Wish, Helping Hand, Imprison, Leer, Light Screen, Magic Room, Metronome, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Reflect, Rest, Safeguard, Sandstorm, Scary Face, Screech, Skill Swap, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Swagger, Taunt, Thunder Wave, Trick, Trick Room, Wonder Room

### Avatitan-Hisui

- **Tier:** Reg C
- **Types:** Rock / Ice
- **Abilities:** Glacier / Frostbite / Abominable (H)
- **Base Stats:** HP 132 / Atk 125 / Def 124 / SpA 39 / SpD 45 / Spe 70 (**BST 535**)
- **Weight:** 481.2 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 73
- **Physical (37):** Avalanche, Bite, Body Press, Body Slam, Bounce, Bulldoze, Crunch, Dig, Double-Edge, Earthquake, Facade, Flail, Giga Impact, Gyro Ball, Hard Press, Heavy Slam, High Horsepower, Ice Fang, Ice Punch, Ice Shard, Ice Spinner, Icicle Crash, Icicle Spear, Iron Head, Knock Off, Liquidation, Mountain Gale, Play Rough, Rapid Spin, Rock Blast, Rock Slide, Rock Tomb, Stomping Tantrum, Stone Edge, Superpower, Tackle, Take Down
- **Special (12):** Blizzard, Chilling Water, Echoed Voice, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Meteor Beam, Mirror Coat, Powder Snow, Tera Blast, Water Pulse
- **Status (24):** Amnesia, Aurora Veil, Belly Drum, Charm, Curse, Endure, Entrainment, Growl, Harden, Helping Hand, Iron Defense, Mist, Protect, Rain Dance, Recover, Rest, Sandstorm, Scary Face, Sleep Talk, Snowscape, Stealth Rock, Substitute, Wide Guard, Yawn

### Azurus-Therian

- **Tier:** Reg C
- **Types:** Psychic / Electric
- **Abilities:** Earth Eater
- **Base Stats:** HP 77 / Atk 115 / Def 70 / SpA 135 / SpD 75 / Spe 108 (**BST 580**)
- **Weight:** 30.7 kg
- **Gender:** N
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 116
- **Physical (37):** Acrobatics, Assurance, Astonish, Bite, Body Slam, Brick Break, Crunch, Double-Edge, Drain Punch, Endeavor, Explosion, Facade, Fire Punch, Fling, Fly, Foul Play, Giga Impact, Hammer Arm, Ice Punch, Iron Tail, Knock Off, Lash Out, Last Resort, Payback, Play Rough, Psycho Cut, Self-Destruct, Smack Down, Smart Strike, Supercell Slam, Take Down, Thief, Thrash, Thunder Punch, U-turn, Wild Charge, Zen Headbutt
- **Special (42):** Charge Beam, Confusion, Dark Pulse, Dazzling Gleam, Discharge, Draining Kiss, Electro Ball, Electroweb, Energy Ball, Expanding Force, Extrasensory, Fire Blast, Flamethrower, Flash Cannon, Focus Blast, Future Sight, Grass Knot, Hyper Beam, Mud-Slap, Mystical Power, Psybeam, Psychic, Psyshock, Round, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Snarl, Snore, Stored Power, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Uproar, Volt Switch, Water Pulse, Weather Ball, Wildbolt Storm
- **Status (37):** Agility, Ally Switch, Baton Pass, Bulk Up, Calm Mind, Charge, Detect, Eerie Impulse, Electric Terrain, Encore, Endure, Helping Hand, Imprison, Leer, Light Screen, Magic Room, Metronome, Nasty Plot, Protect, Psych Up, Rain Dance, Reflect, Rest, Safeguard, Sandstorm, Scary Face, Skill Swap, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Taunt, Thunder Wave, Trick, Trick Room, Wonder Room

### Bearligatr

- **Tier:** Reg C
- **Types:** Ice / Water
- **Abilities:** Polar Power / Marine Menace (H)
- **Base Stats:** HP 90 / Atk 120 / Def 90 / SpA 74 / SpD 81 / Spe 80 (**BST 535**)
- **Weight:** 174.4 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 110
- **Physical (57):** Aerial Ace, Aqua Jet, Aqua Tail, Avalanche, Bite, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Close Combat, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, Flail, Fling, Flip Turn, Focus Punch, Fury Swipes, Giga Impact, Hard Press, Heavy Slam, Ice Fang, Ice Punch, Icicle Crash, Icicle Spear, Lash Out, Liquidation, Low Kick, Metal Claw, Night Slash, Outrage, Play Rough, Psychic Fangs, Reversal, Rock Slide, Rock Tomb, Scale Shot, Scratch, Shadow Claw, Slash, Stomping Tantrum, Stone Edge, Superpower, Take Down, Thief, Thrash, Throat Chop, Trailblaze, Waterfall, X-Scissor
- **Special (25):** Ancient Power, Blizzard, Brine, Chilling Water, Focus Blast, Frost Breath, Grass Knot, Hydro Cannon, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Muddy Water, Powder Snow, Sheer Cold, Snarl, Surf, Tera Blast, Uproar, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (28):** Agility, Block, Bulk Up, Charm, Curse, Dragon Dance, Encore, Endure, Fake Tears, Flatter, Growl, Helping Hand, Leer, Play Nice, Protect, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Snowscape, Spite, Substitute, Swagger, Swords Dance, Taunt, Yawn

### Bombirdstone

- **Tier:** Reg C
- **Types:** Ghost / Flying
- **Abilities:** Soulstone / Grim Plumage (H)
- **Base Stats:** HP 71 / Atk 105 / Def 100 / SpA 55 / SpD 100 / Spe 75 (**BST 506**)
- **Weight:** 29 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 100
- **Physical (46):** Acrobatics, Aerial Ace, Bite, Body Press, Brave Bird, Bulldoze, Crunch, Dig, Double-Edge, Drill Run, Dual Wingbeat, Endeavor, Facade, Fire Fang, Fly, Foul Play, Giga Impact, Headbutt, Ice Fang, Knock Off, Lash Out, Last Respects, Lick, Payback, Peck, Phantom Force, Play Rough, Pluck, Poltergeist, Power Trip, Psychic Fangs, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Shadow Sneak, Sky Attack, Stomping Tantrum, Stone Edge, Sucker Punch, Tackle, Take Down, Thief, Thunder Fang, U-turn, Wing Attack
- **Special (17):** Air Cutter, Air Slash, Dark Pulse, Heat Wave, Hex, Hurricane, Hyper Beam, Hyper Voice, Icy Wind, Mud Shot, Mud-Slap, Night Shade, Power Gem, Shadow Ball, Snarl, Tera Blast, Uproar
- **Status (37):** Ally Switch, Charm, Confuse Ray, Curse, Destiny Bond, Disable, Endure, Feather Dance, Growl, Helping Hand, Hone Claws, Howl, Leer, Memento, Nasty Plot, Pain Split, Parting Shot, Protect, Psych Up, Rain Dance, Rest, Roar, Roost, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Tail Whip, Tailwind, Taunt, Torment, Trick, Whirlwind, Will-O-Wisp, Yawn

### Chi-Ken

- **Tier:** Reg C
- **Types:** Dark / Fire
- **Abilities:** Poultry of Ruin
- **Base Stats:** HP 70 / Atk 100 / Def 75 / SpA 125 / SpD 95 / Spe 100 (**BST 565**)
- **Weight:** 28.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 107
- **Physical (50):** Acrobatics, Aerial Ace, Blaze Kick, Body Slam, Bounce, Brave Bird, Brick Break, Bulldoze, Close Combat, Counter, Crunch, Crush Claw, Dig, Double Kick, Double-Edge, Earthquake, Facade, Feint, Fire Punch, Flame Charge, Flame Wheel, Flare Blitz, Fling, Focus Punch, Giga Impact, Heat Crash, Knock Off, Lash Out, Last Resort, Low Kick, Low Sweep, Night Slash, Payback, Peck, Poison Jab, Quick Attack, Reversal, Rock Slide, Rock Tomb, Scratch, Shadow Claw, Slash, Stone Edge, Take Down, Temper Flare, Thief, Thunder Punch, U-turn, Upper Hand, Zen Headbutt
- **Special (27):** Aura Sphere, Blast Burn, Burning Jealousy, Dark Pulse, Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Heat Wave, Hex, Hyper Beam, Incinerate, Inferno, Lava Plume, Mud-Slap, Overheat, Psychic, Ruination, Scorching Sands, Snarl, Solar Beam, Swift, Tera Blast, Uproar, Vacuum Wave
- **Status (30):** Agility, Baton Pass, Bulk Up, Coaching, Confuse Ray, Curse, Detect, Endure, Feather Dance, Focus Energy, Growl, Helping Hand, Light Screen, Mean Look, Memento, Nasty Plot, Protect, Reflect, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Swords Dance, Taunt, Will-O-Wisp

### Cruelus-Therian

- **Tier:** Reg C
- **Types:** Flying / Poison
- **Abilities:** Healthy Drink
- **Base Stats:** HP 80 / Atk 85 / Def 75 / SpA 110 / SpD 105 / Spe 110 (**BST 565**)
- **Weight:** 59 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 98
- **Physical (30):** Acrobatics, Astonish, Bite, Body Slam, Brick Break, Crunch, Facade, Fling, Flip Turn, Fly, Foul Play, Giga Impact, Gunk Shot, Hammer Arm, Knock Off, Lash Out, Liquidation, Poison Jab, Poison Sting, Pounce, Rapid Spin, Reversal, Skitter Smack, Smack Down, Take Down, Thief, Thrash, Throat Chop, U-turn, Wrap
- **Special (38):** Acid, Acid Spray, Air Cutter, Air Slash, Aurora Beam, Bleakwind Storm, Blizzard, Bubble Beam, Chilling Water, Dark Pulse, Dazzling Gleam, Extrasensory, Focus Blast, Giga Drain, Grass Knot, Gust, Heat Wave, Hex, Hurricane, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Muddy Water, Psychic, Sludge Bomb, Sludge Wave, Surf, Swift, Tera Blast, Uproar, Venoshock, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (30):** Acid Armor, Acupressure, Agility, Aqua Ring, Bulk Up, Confuse Ray, Endure, Haze, Leer, Metronome, Nasty Plot, Protect, Rain Dance, Reflect Type, Rest, Sandstorm, Scary Face, Screech, Sleep Talk, Snowscape, Substitute, Sunny Day, Supersonic, Swagger, Swords Dance, Tailwind, Taunt, Tickle, Toxic, Toxic Spikes

### Dogicannon

- **Tier:** Reg C
- **Types:** Flying / Fighting
- **Abilities:** Toxic Links / Brute Bird (H)
- **Base Stats:** HP 84 / Atk 124 / Def 105 / SpA 66 / SpD 90 / Spe 70 (**BST 539**)
- **Weight:** 59 kg
- **Gender:** M
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 106
- **Physical (65):** Acrobatics, Aerial Ace, Beak Blast, Bite, Body Press, Body Slam, Brave Bird, Brick Break, Brutal Swing, Bullet Seed, Close Combat, Counter, Crunch, Dig, Double-Edge, Drain Punch, Drill Peck, Dual Wingbeat, Endeavor, Facade, Fire Fang, Fire Punch, Flame Charge, Fling, Fly, Focus Punch, Force Palm, Fury Attack, Giga Impact, Gunk Shot, Hard Press, High Horsepower, Ice Fang, Ice Punch, Iron Head, Knock Off, Lash Out, Low Kick, Low Sweep, Metal Claw, Outrage, Peck, Pluck, Poison Fang, Poison Jab, Poison Tail, Psychic Fangs, Reversal, Rock Blast, Rock Smash, Rock Tomb, Seed Bomb, Shadow Claw, Sky Attack, Smack Down, Stomping Tantrum, Superpower, Take Down, Temper Flare, Thief, Throat Chop, Thunder Fang, Thunder Punch, U-turn, Upper Hand
- **Special (17):** Air Cutter, Air Slash, Boomburst, Echoed Voice, Flash Cannon, Focus Blast, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Overheat, Sludge Bomb, Sludge Wave, Snarl, Swift, Tera Blast, Uproar
- **Status (24):** Bulk Up, Curse, Encore, Endure, Feather Dance, Growl, Helping Hand, Howl, Protect, Psych Up, Rest, Roar, Roost, Scary Face, Screech, Sleep Talk, Spite, Substitute, Sunny Day, Supersonic, Swords Dance, Tailwind, Taunt, Toxic

### Dunce Fire

- **Tier:** Reg C
- **Types:** Normal / Fire
- **Abilities:** Protosynthesis
- **Base Stats:** HP 115 / Atk 107 / Def 101 / SpA 81 / SpD 91 / Spe 75 (**BST 570**)
- **Weight:** 314.6 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 124
- **Physical (57):** Aqua Tail, Astonish, Bite, Body Press, Body Slam, Breaking Swipe, Bulldoze, Crunch, Crush Claw, Dig, Double Kick, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Drill Run, Dual Wingbeat, Earthquake, Endeavor, Facade, Fire Fang, Flail, Flame Charge, Flare Blitz, Giga Impact, Gyro Ball, Headbutt, Heat Crash, Heavy Slam, Hyper Drill, Ice Spinner, Iron Head, Last Resort, Lunge, Outrage, Poison Jab, Poison Tail, Pounce, Psychic Fangs, Raging Fury, Reversal, Rock Slide, Rock Tomb, Rollout, Scale Shot, Skitter Smack, Smart Strike, Stomp, Stomping Tantrum, Stone Edge, Take Down, Temper Flare, Thief, Throat Chop, Thunder Fang, Wild Charge, Zen Headbutt
- **Special (32):** Air Slash, Ancient Power, Blizzard, Boomburst, Chilling Water, Draco Meteor, Dragon Pulse, Earth Power, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hex, Hurricane, Hyper Beam, Hyper Voice, Ice Beam, Incinerate, Lava Plume, Mud Shot, Mud-Slap, Overheat, Scorching Sands, Shadow Ball, Snarl, Solar Beam, Stored Power, Tera Blast, Thunder, Thunderbolt, Uproar, Weather Ball
- **Status (35):** Agility, Amnesia, Baton Pass, Burning Bulwark, Calm Mind, Coil, Curse, Defense Curl, Dragon Cheer, Dragon Dance, Endure, Glare, Helping Hand, Howl, Leer, Morning Sun, Noble Roar, Pain Split, Protect, Psych Up, Rain Dance, Rest, Roar, Roost, Sandstorm, Scary Face, Screech, Sleep Talk, Spite, Stealth Rock, Substitute, Sunny Day, Tailwind, Toxic, Yawn

### Excaluza

- **Tier:** Reg C
- **Types:** Water / Steel
- **Abilities:** Sharpshooter / Tectonic Power (H)
- **Base Stats:** HP 110 / Atk 118 / Def 66 / SpA 64 / SpD 65 / Spe 89 (**BST 512**)
- **Weight:** 65.2 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 90
- **Physical (48):** Aerial Ace, Aqua Cutter, Aqua Jet, Body Slam, Brick Break, Bulldoze, Crunch, Crush Claw, Dig, Double-Edge, Drill Run, Earthquake, Endeavor, Facade, Fissure, Fling, Flip Turn, Fury Swipes, Giga Impact, High Horsepower, Horn Drill, Ice Fang, Iron Head, Liquidation, Metal Claw, Night Slash, Pluck, Poison Jab, Psychic Fangs, Psycho Cut, Rapid Spin, Rock Blast, Rock Slide, Rock Tomb, Sand Tomb, Scale Shot, Scratch, Shadow Claw, Slash, Smart Strike, Stomping Tantrum, Tackle, Take Down, Thrash, Throat Chop, Waterfall, X-Scissor, Zen Headbutt
- **Special (19):** Blizzard, Chilling Water, Earth Power, Expanding Force, Final Gambit, Focus Blast, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Psychic, Scorching Sands, Steel Beam, Stored Power, Surf, Tera Blast, Water Pulse
- **Status (23):** Agility, Curse, Endure, Fillet Away, Focus Energy, Helping Hand, Hone Claws, Iron Defense, Metal Sound, Pain Split, Protect, Psychic Terrain, Rain Dance, Recover, Rest, Sandstorm, Scary Face, Sleep Talk, Snowscape, Stealth Rock, Substitute, Sunny Day, Swords Dance

### Floakix

- **Tier:** Reg C
- **Types:** Water / Bug
- **Abilities:** Wet Bugs / Tinted Veil (H)
- **Base Stats:** HP 79 / Atk 110 / Def 66 / SpA 68 / SpD 52 / Spe 115 (**BST 490**)
- **Weight:** 25.5 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 95
- **Physical (53):** Aerial Ace, Aqua Jet, Aqua Tail, Assurance, Astonish, Axe Kick, Bite, Body Slam, Bounce, Brick Break, Bug Bite, Counter, Crunch, Dig, Double Hit, Double Kick, Double-Edge, Facade, Feint, First Impression, Fling, Flip Turn, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, Ice Fang, Ice Punch, Ice Spinner, Knock Off, Lash Out, Leech Life, Liquidation, Low Kick, Low Sweep, Lunge, Pounce, Quick Attack, Reversal, Rock Tomb, Skitter Smack, Slash, Sucker Punch, Tackle, Take Down, Thief, Throat Chop, Trailblaze, U-turn, Waterfall, Wave Crash, X-Scissor
- **Special (19):** Blizzard, Bug Buzz, Chilling Water, Dark Pulse, Focus Blast, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Mud-Slap, Muddy Water, Snarl, Struggle Bug, Surf, Swift, Tera Blast, Water Gun, Water Pulse, Whirlpool
- **Status (23):** Agility, Aqua Ring, Baton Pass, Bulk Up, Detect, Endure, Growl, Helping Hand, Leer, Metronome, Protect, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Soak, Spite, Substitute, Sunny Day, Swords Dance, Taunt

### Goleaf

- **Tier:** Reg C
- **Types:** Grass / Ground
- **Abilities:** Pea Brain / Sand Rush (H)
- **Base Stats:** HP 72 / Atk 120 / Def 130 / SpA 57 / SpD 65 / Spe 85 (**BST 529**)
- **Weight:** 162.8 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 104
- **Physical (49):** Aerial Ace, Bite, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Seed, Covet, Dig, Double Kick, Double-Edge, Dynamic Punch, Earthquake, Explosion, Facade, Fire Punch, Flail, Fling, Focus Punch, Giga Impact, Grassy Glide, Gyro Ball, Hammer Arm, Hard Press, Heavy Slam, High Horsepower, Iron Head, Knock Off, Last Resort, Leaf Blade, Mega Punch, Quick Attack, Razor Leaf, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Seed Bomb, Self-Destruct, Smack Down, Solar Blade, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thunder Punch, Trailblaze, X-Scissor
- **Special (20):** Alluring Voice, Earth Power, Energy Ball, Fire Blast, Flamethrower, Focus Blast, Giga Drain, Grass Knot, Hyper Beam, Hyper Voice, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Weather Ball
- **Status (35):** Baby-Doll Eyes, Baton Pass, Block, Calm Mind, Charm, Copycat, Curse, Defense Curl, Detect, Endure, Fake Tears, Growl, Helping Hand, Iron Defense, Leech Seed, Metronome, Protect, Rain Dance, Rest, Roar, Rock Polish, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swords Dance, Synthesis, Tail Whip, Tickle, Wide Guard, Wish, Yawn

### Illuminun

- **Tier:** Reg C
- **Types:** Bug / Electric
- **Abilities:** Slapstick / Negative Awareness (H)
- **Base Stats:** HP 62 / Atk 43 / Def 67 / SpA 74 / SpD 85 / Spe 105 (**BST 436**)
- **Weight:** 11 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 88
- **Physical (26):** Acrobatics, Aerial Ace, Brick Break, Bug Bite, Double-Edge, Endeavor, Facade, Fling, Focus Punch, Ice Punch, Last Resort, Nuzzle, Play Rough, Pounce, Quick Attack, Skitter Smack, Spark, Super Fang, Tackle, Take Down, Thief, Thunder Punch, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (25):** Air Cutter, Air Slash, Alluring Voice, Bug Buzz, Charge Beam, Dazzling Gleam, Disarming Voice, Discharge, Draining Kiss, Electro Ball, Electroweb, Giga Drain, Grass Knot, Infestation, Mud-Slap, Shadow Ball, Solar Beam, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Volt Switch, Water Pulse
- **Status (37):** Agility, Attract, Baton Pass, Charge, Charm, Confuse Ray, Copycat, Electric Terrain, Encore, Endure, Entrainment, Fake Tears, Flatter, Growl, Growth, Helping Hand, Light Screen, Metronome, Moonlight, Nasty Plot, Play Nice, Protect, Psych Up, Rain Dance, Rest, Roost, Sing, Sleep Talk, Substitute, Sunny Day, Sweet Kiss, Sweet Scent, Switcheroo, Tailwind, Thunder Wave, Trick, Wish

### Iron Monkey

- **Tier:** Reg C
- **Types:** Steel / Psychic
- **Abilities:** Toxic Drive
- **Base Stats:** HP 90 / Atk 74 / Def 84 / SpA 126 / SpD 100 / Spe 102 (**BST 576**)
- **Weight:** 84.1 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 88
- **Physical (30):** Body Slam, Brick Break, Bulldoze, Double-Edge, Facade, Fake Out, Fling, Giga Impact, Gunk Shot, Heavy Slam, Iron Head, Lash Out, Metal Burst, Metal Claw, Poison Jab, Poltergeist, Psycho Cut, Sacred Sword, Scratch, Shadow Claw, Slash, Smart Strike, Solar Blade, Supercell Slam, Take Down, Thief, Trailblaze, U-turn, X-Scissor, Zen Headbutt
- **Special (28):** Acid Spray, Air Slash, Clear Smog, Confusion, Expanding Force, Flash Cannon, Focus Blast, Future Sight, Grass Knot, Hex, Hyper Beam, Mud-Slap, Night Shade, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Steel Beam, Stored Power, Swift, Tachyon Cutter, Tera Blast, Uproar, Venoshock, Volt Switch
- **Status (30):** Agility, Baton Pass, Calm Mind, Confuse Ray, Electric Terrain, Endure, Flatter, Gravity, Helping Hand, Imprison, Iron Defense, Leer, Light Screen, Metal Sound, Metronome, Nasty Plot, Parting Shot, Protect, Psych Up, Psychic Terrain, Quick Guard, Rest, Scary Face, Sleep Talk, Spite, Substitute, Swords Dance, Taunt, Toxic, Trick

### Klefikyu

- **Tier:** Reg C
- **Types:** Ghost / Fairy
- **Abilities:** Torsion
- **Base Stats:** HP 56 / Atk 90 / Def 85 / SpA 65 / SpD 99 / Spe 85 (**BST 480**)
- **Weight:** 1.9 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 83
- **Physical (22):** Astonish, Drain Punch, Facade, Fling, Foul Play, Giga Impact, Last Resort, Leech Life, Phantom Force, Play Rough, Pounce, Scratch, Shadow Claw, Shadow Sneak, Skitter Smack, Slash, Tackle, Take Down, Thief, Trailblaze, Wood Hammer, X-Scissor
- **Special (19):** Burning Jealousy, Dark Pulse, Dazzling Gleam, Draining Kiss, Fairy Wind, Flash Cannon, Giga Drain, Hex, Hyper Beam, Night Shade, Psychic, Psyshock, Shadow Ball, Steel Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt
- **Status (42):** Baby-Doll Eyes, Bulk Up, Calm Mind, Charm, Confuse Ray, Copycat, Curse, Destiny Bond, Double Team, Endure, Fairy Lock, Hone Claws, Imprison, Iron Defense, Light Screen, Magic Room, Magnet Rise, Metal Sound, Mimic, Misty Terrain, Pain Split, Protect, Psych Up, Rain Dance, Recycle, Reflect, Rest, Sandstorm, Sleep Talk, Spikes, Spite, Splash, Substitute, Sunny Day, Switcheroo, Swords Dance, Taunt, Thunder Wave, Torment, Trick, Trick Room, Will-O-Wisp

### Mabos-Pao

- **Tier:** Reg C
- **Types:** Dark / Ice
- **Abilities:** Dog of Ruin
- **Base Stats:** HP 80 / Atk 120 / Def 85 / SpA 75 / SpD 67 / Spe 110 (**BST 537**)
- **Weight:** 106.6 kg
- **Gender:** N
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 76
- **Physical (39):** Acrobatics, Aerial Ace, Avalanche, Bite, Body Slam, Brick Break, Comeuppance, Crunch, Dig, Double-Edge, Endeavor, Facade, False Swipe, Fire Fang, Giga Impact, Headbutt, Ice Fang, Ice Shard, Ice Spinner, Icicle Crash, Jaw Lock, Lash Out, Lick, Night Slash, Outrage, Payback, Play Rough, Psychic Fangs, Retaliate, Reversal, Sacred Sword, Sucker Punch, Tackle, Take Down, Thief, Throat Chop, Thunder Fang, Trailblaze, Wild Charge
- **Special (11):** Blizzard, Dark Pulse, Hex, Hyper Beam, Hyper Voice, Icy Wind, Powder Snow, Ruination, Sheer Cold, Snarl, Tera Blast
- **Status (26):** Charm, Curse, Destiny Bond, Endure, Fake Tears, Haze, Helping Hand, Hone Claws, Leer, Mean Look, Mist, Pain Split, Protect, Rain Dance, Recover, Rest, Roar, Scary Face, Sleep Talk, Snowscape, Spite, Substitute, Sunny Day, Swagger, Swords Dance, Taunt

### Meta-Lu

- **Tier:** Reg C
- **Types:** Ground / Steel
- **Abilities:** Automaton of Ruin
- **Base Stats:** HP 117 / Atk 122 / Def 127 / SpA 75 / SpD 85 / Spe 57 (**BST 583**)
- **Weight:** 624.9 kg
- **Gender:** N
- **Existing Sample Sets:** 3

- **Total Listed Moves:** 88
- **Physical (40):** Aerial Ace, Body Press, Body Slam, Brick Break, Bulldoze, Bullet Punch, Dig, Double-Edge, Earthquake, Explosion, Facade, Fissure, Focus Punch, Giga Impact, Gyro Ball, Hammer Arm, Hard Press, Heavy Slam, Ice Punch, Iron Head, Knock Off, Lash Out, Metal Claw, Meteor Mash, Payback, Psychic Fangs, Rock Slide, Rock Tomb, Sand Tomb, Shadow Claw, Stomp, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thrash, Throat Chop, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (23):** Confusion, Dark Pulse, Earth Power, Expanding Force, Flash Cannon, Future Sight, Grass Knot, Hex, Hyper Beam, Icy Wind, Meteor Beam, Mud Shot, Mud-Slap, Psychic, Psychic Noise, Psyshock, Ruination, Shadow Ball, Sludge Bomb, Snarl, Steel Beam, Swift, Tera Blast
- **Status (25):** Agility, Endure, Gravity, Hone Claws, Iron Defense, Light Screen, Magnet Rise, Mean Look, Memento, Protect, Psych Up, Rain Dance, Reflect, Rest, Sandstorm, Scary Face, Sleep Talk, Spikes, Spite, Stealth Rock, Substitute, Sunny Day, Taunt, Trick, Whirlwind

### Miniklaw

- **Tier:** Reg C
- **Types:** Rock / Flying
- **Abilities:** Anger Shield
- **Base Stats:** HP 65 / Atk 117 / Def 80 / SpA 80 / SpD 48 / Spe 130 (**BST 520**)
- **Weight:** 39.7 kg
- **Gender:** N
- **Aliases:** `miniklawblue`, `miniklawgreen`, `miniklawindigo`, `miniklaworange`, `miniklawred`, `miniklawviolet`, `miniklawyellow`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (43):** Acrobatics, Body Slam, Brick Break, Bulldoze, Crabhammer, Dig, Double-Edge, Earthquake, Endeavor, Explosion, Facade, Flail, Fling, Giga Impact, Guillotine, Gyro Ball, High Horsepower, Iron Head, Knock Off, Metal Claw, Reversal, Rock Blast, Rock Slide, Rock Smash, Rock Throw, Rock Tomb, Rollout, Self-Destruct, Shadow Claw, Skitter Smack, Smack Down, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Thief, Throat Chop, Trailblaze, U-turn, Vise Grip, X-Scissor, Zen Headbutt
- **Special (14):** Ancient Power, Charge Beam, Dazzling Gleam, Earth Power, Hyper Beam, Meteor Beam, Mud Shot, Mud-Slap, Power Gem, Psychic, Scorching Sands, Solar Beam, Swift, Tera Blast
- **Status (24):** Block, Calm Mind, Confuse Ray, Cosmic Power, Defense Curl, Endure, Gravity, Harden, Helping Hand, Iron Defense, Light Screen, Protect, Rain Dance, Reflect, Rest, Rock Polish, Sandstorm, Scary Face, Shell Smash, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swords Dance

### Miniklaw-Meteor

- **Tier:** Reg C
- **Types:** Rock / Flying
- **Abilities:** Anger Shield
- **Base Stats:** HP 65 / Atk 80 / Def 117 / SpA 48 / SpD 80 / Spe 70 (**BST 460**)
- **Weight:** 59.5 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Miniklaw** (see above).

### Ogereena

- **Tier:** Reg C
- **Types:** Grass
- **Abilities:** Royal Guard
- **Base Stats:** HP 77 / Atk 120 / Def 91 / SpA 55 / SpD 97 / Spe 110 (**BST 550**)
- **Weight:** 30.6 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 86
- **Physical (43):** Acrobatics, Brick Break, Bullet Seed, Counter, Double Kick, Endeavor, Facade, False Swipe, Flail, Fling, Giga Impact, Grassy Glide, High Jump Kick, Horn Leech, Ivy Cudgel, Knock Off, Lash Out, Low Kick, Low Sweep, Petal Blizzard, Play Rough, Power Whip, Quick Attack, Rapid Spin, Razor Leaf, Retaliate, Reversal, Rock Tomb, Seed Bomb, Slam, Solar Blade, Stomp, Stomping Tantrum, Superpower, Take Down, Throat Chop, Trailblaze, Triple Axel, Trop Kick, U-turn, Vine Whip, Wood Hammer, Zen Headbutt
- **Special (11):** Dazzling Gleam, Draining Kiss, Energy Ball, Giga Drain, Grass Knot, Hyper Beam, Leaf Storm, Magical Leaf, Solar Beam, Swift, Tera Blast
- **Status (32):** Acupressure, Aromatic Mist, Celebrate, Charm, Encore, Endure, Focus Energy, Follow Me, Grassy Terrain, Growth, Helping Hand, Leech Seed, Light Screen, Play Nice, Protect, Rain Dance, Reflect, Rest, Sandstorm, Scary Face, Sleep Talk, Spikes, Spiky Shield, Splash, Substitute, Sunny Day, Swagger, Sweet Scent, Swords Dance, Synthesis, Taunt, Teeter Dance

### Ogereena-Cornerstone

- **Tier:** Reg C
- **Types:** Grass / Rock
- **Abilities:** Sturdy
- **Base Stats:** HP 77 / Atk 120 / Def 91 / SpA 55 / SpD 97 / Spe 110 (**BST 550**)
- **Weight:** 30.6 kg
- **Gender:** F
- **Required Item:** Cornerstone Mask
- **Existing Sample Sets:** 0

- **Learnset:** Inherits learnset from **Ogereena** (see above).

### Ogereena-Hearthflame

- **Tier:** Reg C
- **Types:** Grass / Fire
- **Abilities:** Mold Breaker
- **Base Stats:** HP 77 / Atk 120 / Def 91 / SpA 55 / SpD 97 / Spe 110 (**BST 550**)
- **Weight:** 30.6 kg
- **Gender:** F
- **Required Item:** Hearthflame Mask
- **Existing Sample Sets:** 2

- **Learnset:** Inherits learnset from **Ogereena** (see above).

### Ogereena-Wellspring

- **Tier:** Reg C
- **Types:** Grass / Water
- **Abilities:** Water Absorb
- **Base Stats:** HP 77 / Atk 120 / Def 91 / SpA 55 / SpD 97 / Spe 110 (**BST 550**)
- **Weight:** 30.6 kg
- **Gender:** F
- **Required Item:** Wellspring Mask
- **Existing Sample Sets:** 3

- **Learnset:** Inherits learnset from **Ogereena** (see above).

### Oinkeon-F

- **Tier:** Reg C
- **Types:** Normal / Fire
- **Abilities:** Smell The Courage / Feeding Frenzy (H)
- **Base Stats:** HP 100 / Atk 120 / Def 65 / SpA 77 / SpD 100 / Spe 65 (**BST 527**)
- **Weight:** 11 kg
- **Gender:** F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (32):** Bite, Body Press, Body Slam, Bulldoze, Bullet Seed, Covet, Dig, Double Kick, Double-Edge, Endeavor, Facade, Fire Fang, Flail, Flame Charge, Flare Blitz, Giga Impact, Headbutt, High Horsepower, Iron Head, Lash Out, Last Resort, Play Rough, Quick Attack, Seed Bomb, Stomping Tantrum, Super Fang, Tackle, Take Down, Temper Flare, Thief, Trailblaze, Zen Headbutt
- **Special (28):** Alluring Voice, Belch, Burning Jealousy, Chilling Water, Disarming Voice, Earth Power, Echoed Voice, Ember, Energy Ball, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hyper Beam, Hyper Voice, Lava Plume, Mud Shot, Mud-Slap, Overheat, Scorching Sands, Shadow Ball, Smog, Spit Up, Stored Power, Swift, Tera Blast, Uproar, Weather Ball
- **Status (29):** Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Copycat, Curse, Detect, Endure, Fake Tears, Growl, Helping Hand, Protect, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swallow, Tail Whip, Tickle, Will-O-Wisp, Wish, Work Up, Yawn

### Overfez

- **Tier:** Reg C
- **Types:** Poison / Dark
- **Abilities:** Hydrotechnic / Venom Glare (H)
- **Base Stats:** HP 90 / Atk 115 / Def 90 / SpA 67 / SpD 95 / Spe 93 (**BST 550**)
- **Weight:** 17 kg
- **Gender:** M
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 107
- **Physical (43):** Acrobatics, Aerial Ace, Aqua Jet, Aqua Tail, Astonish, Barb Barrage, Beat Up, Bite, Brave Bird, Cross Poison, Crunch, Double Kick, Double-Edge, Dual Wingbeat, Facade, Fell Stinger, Flail, Fly, Giga Impact, Gunk Shot, Gyro Ball, Lash Out, Liquidation, Peck, Pin Missile, Play Rough, Poison Jab, Poison Sting, Poison Tail, Quick Attack, Reversal, Scale Shot, Self-Destruct, Shadow Claw, Smart Strike, Tackle, Tail Slap, Take Down, Thief, Throat Chop, U-turn, Waterfall, Wing Attack
- **Special (30):** Acid Spray, Air Cutter, Air Slash, Alluring Voice, Blizzard, Brine, Bubble Beam, Chilling Water, Dark Pulse, Dazzling Gleam, Disarming Voice, Heat Wave, Hex, Hurricane, Hydro Pump, Hyper Beam, Ice Beam, Icy Wind, Moonblast, Mud Shot, Shadow Ball, Sludge Bomb, Sludge Wave, Spit Up, Surf, Swift, Tera Blast, Uproar, Venoshock, Water Pulse
- **Status (34):** Acupressure, Agility, Attract, Calm Mind, Charm, Curse, Destiny Bond, Endure, Flatter, Harden, Haze, Light Screen, Minimize, Nasty Plot, Pain Split, Poison Gas, Protect, Psych Up, Rain Dance, Rest, Roost, Scary Face, Sleep Talk, Spikes, Spite, Stockpile, Substitute, Supersonic, Swagger, Swords Dance, Tailwind, Taunt, Toxic, Toxic Spikes

### Ramptrio

- **Tier:** Reg C
- **Types:** Rock / Ground
- **Abilities:** Tectonic Power / Dino Might (H)
- **Base Stats:** HP 66 / Atk 136 / Def 55 / SpA 57 / SpD 60 / Spe 101 (**BST 475**)
- **Weight:** 67.9 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 98
- **Physical (52):** Assurance, Astonish, Avalanche, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, Fire Punch, Fissure, Fling, Focus Punch, Foul Play, Giga Impact, Hammer Arm, Head Smash, Headbutt, Heavy Slam, Iron Head, Night Slash, Outrage, Reversal, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Shadow Claw, Slam, Slash, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Sucker Punch, Supercell Slam, Take Down, Thief, Thrash, Throat Chop, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (21):** Ancient Power, Blizzard, Dragon Pulse, Earth Power, Final Gambit, Fire Blast, Flamethrower, Focus Blast, Hyper Beam, Ice Beam, Mud Shot, Mud-Slap, Scorching Sands, Sludge Bomb, Sludge Wave, Surf, Tera Blast, Thunder, Thunderbolt, Tri Attack, Uproar
- **Status (25):** Agility, Charm, Curse, Dragon Cheer, Endure, Focus Energy, Growl, Helping Hand, Hone Claws, Leer, Memento, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swords Dance, Whirlwind

### Spidozong

- **Tier:** Reg C
- **Types:** Steel / Bug
- **Abilities:** Aerial Force / Somnoproof (H)
- **Base Stats:** HP 63 / Atk 84 / Def 114 / SpA 65 / SpD 111 / Spe 34 (**BST 471**)
- **Weight:** 101.8 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 110
- **Physical (47):** Aerial Ace, Assurance, Body Press, Body Slam, Brick Break, Bug Bite, Bulldoze, Bullet Seed, Circle Throw, Counter, Earthquake, Facade, False Swipe, Feint, First Impression, Fling, Giga Impact, Gyro Ball, Hard Press, Headbutt, Heavy Slam, Ice Spinner, Iron Head, Knock Off, Leech Life, Low Kick, Lunge, Payback, Poison Jab, Pounce, Reversal, Rock Blast, Rock Slide, Rock Tomb, Shadow Claw, Skitter Smack, Stomping Tantrum, Sucker Punch, Tackle, Take Down, Thief, Throat Chop, Trailblaze, U-turn, Upper Hand, X-Scissor, Zen Headbutt
- **Special (26):** Bug Buzz, Charge Beam, Confusion, Electroweb, Expanding Force, Extrasensory, Flash Cannon, Future Sight, Giga Drain, Grass Knot, Hex, Hyper Beam, Meteor Beam, Night Shade, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Solar Beam, Steel Beam, Stored Power, Struggle Bug, Tera Blast, Weather Ball
- **Status (37):** Block, Calm Mind, Confuse Ray, Endure, Gastro Acid, Gravity, Helping Hand, Hypnosis, Imprison, Iron Defense, Light Screen, Memento, Metal Sound, Pain Split, Protect, Psych Up, Psychic Terrain, Rain Dance, Recycle, Reflect, Rest, Safeguard, Sandstorm, Scary Face, Silk Trap, Skill Swap, Sleep Talk, Spikes, Stealth Rock, Sticky Web, String Shot, Substitute, Sunny Day, Taunt, Toxic Spikes, Trick, Trick Room

### Squawkorus-Therian

- **Tier:** Reg C
- **Types:** Flying / Ground
- **Abilities:** Intimidate
- **Base Stats:** HP 89 / Atk 120 / Def 90 / SpA 75 / SpD 80 / Spe 91 (**BST 545**)
- **Weight:** 35.2 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 86
- **Physical (34):** Aerial Ace, Body Slam, Brave Bird, Brick Break, Bulldoze, Crunch, Dig, Double-Edge, Dual Wingbeat, Earthquake, Endeavor, Facade, Fissure, Fling, Fly, Foul Play, Fury Attack, Giga Impact, Hammer Arm, Lash Out, Outrage, Peck, Pounce, Quick Attack, Reversal, Rock Slide, Rock Tomb, Sand Tomb, Smack Down, Stomping Tantrum, Stone Edge, Take Down, Thief, U-turn
- **Special (21):** Air Cutter, Air Slash, Earth Power, Extrasensory, Final Gambit, Focus Blast, Grass Knot, Heat Wave, Hurricane, Hyper Beam, Hyper Voice, Mud Shot, Mud-Slap, Psychic, Sandsear Storm, Scorching Sands, Sludge Bomb, Sludge Wave, Tera Blast, Uproar, Weather Ball
- **Status (31):** Block, Bulk Up, Calm Mind, Copycat, Endure, Fake Tears, Feather Dance, Flatter, Gravity, Growl, Helping Hand, Imprison, Leer, Mimic, Nasty Plot, Parting Shot, Protect, Rain Dance, Rest, Roost, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Tailwind, Taunt, Torment

### Sylveodon

- **Tier:** Reg C
- **Types:** Fairy / Ground
- **Abilities:** Skincare / Excavate (H)
- **Base Stats:** HP 103 / Atk 74 / Def 68 / SpA 110 / SpD 106 / Spe 49 (**BST 510**)
- **Weight:** 26.7 kg
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 104
- **Physical (27):** Bite, Body Slam, Bulldoze, Counter, Covet, Dig, Double Kick, Double-Edge, Earthquake, Facade, Flail, Giga Impact, Last Resort, Liquidation, Play Rough, Quick Attack, Rock Blast, Rock Slide, Rock Tomb, Sand Tomb, Skitter Smack, Stomping Tantrum, Stone Edge, Tackle, Take Down, Trailblaze, Waterfall
- **Special (36):** Alluring Voice, Ancient Power, Blizzard, Chilling Water, Clear Smog, Dazzling Gleam, Disarming Voice, Draining Kiss, Earth Power, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Magical Leaf, Mirror Coat, Misty Explosion, Moonblast, Mud Shot, Mud-Slap, Muddy Water, Psychic, Psyshock, Shadow Ball, Sludge, Sludge Bomb, Sludge Wave, Spit Up, Stored Power, Surf, Swift, Tera Blast, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (41):** Acid Armor, Amnesia, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Copycat, Curse, Detect, Endure, Fake Tears, Growl, Harden, Helping Hand, Light Screen, Memento, Mist, Misty Terrain, Pain Split, Protect, Psych Up, Rain Dance, Recover, Reflect, Rest, Roar, Sand Attack, Sandstorm, Skill Swap, Sleep Talk, Snowscape, Spikes, Stealth Rock, Stockpile, Substitute, Sunny Day, Swallow, Tail Whip, Tickle, Wish, Yawn

### Umbrelotic

- **Tier:** Reg C
- **Types:** Dark / Water
- **Abilities:** Synchscale / Metagaming (H)
- **Base Stats:** HP 95 / Atk 62 / Def 95 / SpA 95 / SpD 130 / Spe 73 (**BST 550**)
- **Weight:** 94.5 kg
- **Existing Sample Sets:** 2

- **Total Listed Moves:** 112
- **Physical (32):** Aqua Tail, Assurance, Avalanche, Bite, Body Slam, Breaking Swipe, Bulldoze, Covet, Crunch, Dig, Double Kick, Double-Edge, Dragon Tail, Facade, Flail, Flip Turn, Foul Play, Giga Impact, Iron Head, Lash Out, Last Resort, Quick Attack, Scale Shot, Skitter Smack, Tackle, Take Down, Thief, Throat Chop, Trailblaze, Triple Axel, Waterfall, Wrap
- **Special (30):** Alluring Voice, Blizzard, Chilling Water, Dark Pulse, Disarming Voice, Dragon Breath, Dragon Pulse, Draining Kiss, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Mud-Slap, Muddy Water, Psychic, Scald, Shadow Ball, Snarl, Stored Power, Surf, Swift, Tera Blast, Twister, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (50):** Aqua Ring, Attract, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Coil, Confuse Ray, Copycat, Curse, Detect, Dragon Cheer, Dragon Dance, Endure, Fake Tears, Growl, Guard Swap, Haze, Helping Hand, Hypnosis, Imprison, Life Dew, Light Screen, Mean Look, Mist, Moonlight, Protect, Psych Up, Rain Dance, Recover, Reflect, Rest, Roar, Safeguard, Sand Attack, Scary Face, Screech, Skill Swap, Sleep Talk, Spite, Splash, Substitute, Sunny Day, Tail Whip, Taunt, Thunder Wave, Tickle, Toxic, Wish, Yawn

### Uxelia

- **Tier:** Reg C
- **Types:** Psychic
- **Abilities:** Levitate
- **Base Stats:** HP 110 / Atk 75 / Def 120 / SpA 75 / SpD 125 / Spe 90 (**BST 595**)
- **Weight:** 43 kg
- **Gender:** N
- **Existing Sample Sets:** 1

- **Total Listed Moves:** 91
- **Physical (18):** Acrobatics, Body Slam, Drain Punch, Facade, Fire Punch, Flail, Fling, Foul Play, Giga Impact, Ice Punch, Iron Tail, Knock Off, Play Rough, Psycho Cut, Slash, Thunder Punch, U-turn, Zen Headbutt
- **Special (33):** Aurora Beam, Charge Beam, Confusion, Dazzling Gleam, Draining Kiss, Energy Ball, Expanding Force, Extrasensory, Future Sight, Giga Drain, Grass Knot, Hyper Beam, Ice Beam, Icy Wind, Moonblast, Mud-Slap, Mystical Power, Power Gem, Psybeam, Psychic, Psychic Noise, Psyshock, Round, Shadow Ball, Snore, Solar Beam, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Tri Attack, Water Pulse
- **Status (40):** Ally Switch, Amnesia, Baton Pass, Calm Mind, Confuse Ray, Double Team, Encore, Endure, Gravity, Helping Hand, Imprison, Light Screen, Lunar Blessing, Lunar Dance, Magic Room, Memento, Metronome, Mist, Moonlight, Nasty Plot, Pain Split, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Safeguard, Sandstorm, Scary Face, Skill Swap, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Thunder Wave, Trick, Trick Room, Wonder Room, Yawn

### Volbeasle

- **Tier:** Reg C
- **Types:** Bug / Electric
- **Abilities:** Comedy Central / Brilliant Bugs (H)
- **Base Stats:** HP 62 / Atk 61 / Def 57 / SpA 86 / SpD 80 / Spe 90 (**BST 436**)
- **Weight:** 11 kg
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (30):** Acrobatics, Aerial Ace, Body Slam, Brick Break, Bug Bite, Counter, Double-Edge, Endeavor, Facade, Fling, Focus Punch, Ice Punch, Last Resort, Lunge, Nuzzle, Play Rough, Pounce, Quick Attack, Seismic Toss, Skitter Smack, Spark, Super Fang, Tackle, Take Down, Thief, Thunder Punch, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (24):** Air Cutter, Air Slash, Alluring Voice, Bug Buzz, Charge Beam, Chilling Water, Dazzling Gleam, Discharge, Electro Ball, Electroweb, Giga Drain, Grass Knot, Infestation, Mud-Slap, Shadow Ball, Solar Beam, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Uproar, Volt Switch, Water Pulse
- **Status (38):** Agility, Baton Pass, Charge, Charm, Confuse Ray, Copycat, Double Team, Eerie Impulse, Electric Terrain, Encore, Endure, Entrainment, Fake Tears, Growl, Helping Hand, Light Screen, Metronome, Moonlight, Nasty Plot, Play Nice, Protect, Rain Dance, Rest, Roost, Sing, Skill Swap, Sleep Talk, Substitute, Sunny Day, Swagger, Sweet Kiss, Switcheroo, Tail Glow, Tailwind, Taunt, Thunder Wave, Trick, Wish

### Wo-Namorus-Therian

- **Tier:** Reg C
- **Types:** Flying / Dark
- **Abilities:** Love of Ruin
- **Base Stats:** HP 79 / Atk 100 / Def 105 / SpA 115 / SpD 117 / Spe 58 (**BST 574**)
- **Weight:** 61.1 kg
- **Gender:** N
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 85
- **Physical (21):** Astonish, Body Press, Body Slam, Bullet Seed, Facade, Fly, Foul Play, Giga Impact, Iron Head, Knock Off, Lash Out, Outrage, Payback, Play Rough, Power Whip, Seed Bomb, Solar Blade, Superpower, Take Down, Trailblaze, Zen Headbutt
- **Special (34):** Absorb, Alluring Voice, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Earth Power, Energy Ball, Extrasensory, Fairy Wind, Focus Blast, Giga Drain, Grass Knot, Hex, Hyper Beam, Leaf Storm, Magical Leaf, Mega Drain, Misty Explosion, Moonblast, Mud Shot, Mud-Slap, Mystical Fire, Pollen Puff, Psychic, Ruination, Sludge Bomb, Snarl, Solar Beam, Springtide Storm, Tera Blast, Twister, Uproar, Weather Ball
- **Status (30):** Agility, Calm Mind, Endure, Flatter, Grassy Terrain, Growth, Healing Wish, Imprison, Ingrain, Iron Defense, Leech Seed, Light Screen, Mean Look, Misty Terrain, Poison Powder, Protect, Psych Up, Rain Dance, Reflect, Rest, Scary Face, Sleep Talk, Spite, Stun Spore, Substitute, Sunny Day, Tailwind, Taunt, Tickle, Torment

### Charjasaur

- **Tier:** Reg A NFE
- **Types:** Poison / Bug
- **Abilities:** Solar Panel
- **Base Stats:** HP 60 / Atk 72 / Def 91 / SpA 67 / SpD 77 / Spe 48 (**BST 415**)
- **Weight:** 11.8 kg
- **Evolves into:** Venuvolt
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 82
- **Physical (26):** Bite, Body Slam, Bug Bite, Bullet Seed, Crunch, Dig, Double-Edge, Facade, False Swipe, Grassy Glide, Knock Off, Lunge, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Skitter Smack, Spark, Tackle, Take Down, Trailblaze, Vine Whip, Vise Grip, Wild Charge, X-Scissor
- **Special (23):** Acid Spray, Charge Beam, Discharge, Electro Ball, Electroweb, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Petal Dance, Sludge Bomb, Solar Beam, Struggle Bug, Tera Blast, Thunder, Thunderbolt, Venoshock, Volt Switch, Weather Ball
- **Status (33):** Baton Pass, Charge, Charm, Curse, Eerie Impulse, Electric Terrain, Endure, Grassy Terrain, Growl, Growth, Harden, Helping Hand, Ingrain, Iron Defense, Leech Seed, Light Screen, Poison Powder, Protect, Rain Dance, Rest, Roar, Sleep Powder, Sleep Talk, Sticky Web, String Shot, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Thunder Wave, Toxic, Worry Seed

### Clepplin

- **Tier:** Reg A NFE
- **Types:** Fairy / Dragon
- **Abilities:** Supercharming Syrup / Magic Sticks / Lunch With Friends (H)
- **Base Stats:** HP 75 / Atk 62 / Def 79 / SpA 77 / SpD 72 / Spe 37 (**BST 402**)
- **Weight:** 6 kg
- **Evolves into:** Fablapple
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 121
- **Physical (34):** Astonish, Body Slam, Brick Break, Bug Bite, Bullet Seed, Dig, Double Hit, Double-Edge, Dragon Tail, Drain Punch, Dual Wingbeat, Endeavor, Facade, Fire Punch, Fling, Focus Punch, Giga Impact, Grassy Glide, Gyro Ball, Ice Punch, Knock Off, Meteor Mash, Outrage, Play Rough, Pounce, Pound, Present, Rollout, Seed Bomb, Sucker Punch, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (40):** Alluring Voice, Blizzard, Charge Beam, Chilling Water, Dazzling Gleam, Disarming Voice, Draco Meteor, Dragon Breath, Dragon Pulse, Draining Kiss, Energy Ball, Fire Blast, Flamethrower, Giga Drain, Grass Knot, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Infestation, Leaf Storm, Magical Leaf, Meteor Beam, Misty Explosion, Moonblast, Night Shade, Pollen Puff, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Syrup Bomb, Tera Blast, Thunder, Thunderbolt, Uproar, Water Pulse
- **Status (47):** After You, Amnesia, Baton Pass, Calm Mind, Charm, Copycat, Cosmic Power, Defense Curl, Dragon Cheer, Encore, Endure, Fake Tears, Follow Me, Grassy Terrain, Gravity, Growl, Growth, Heal Pulse, Healing Wish, Helping Hand, Imprison, Life Dew, Light Screen, Metronome, Misty Terrain, Moonlight, Protect, Psych Up, Rain Dance, Recover, Recycle, Reflect, Rest, Sing, Skill Swap, Sleep Talk, Splash, Stealth Rock, Substitute, Sunny Day, Sweet Kiss, Sweet Scent, Thunder Wave, Tickle, Trick, Wish, Withdraw

### Floeleef

- **Tier:** Reg A NFE
- **Types:** Fairy / Grass
- **Abilities:** Overbloom / Teamwork (H)
- **Base Stats:** HP 57 / Atk 53 / Def 63 / SpA 69 / SpD 92 / Spe 56 (**BST 390**)
- **Weight:** 8.4 kg
- **Gender:** F
- **Evolves into:** Megaflor
- **Aliases:** `floeleefblue`, `floeleeforange`, `floeleefred`, `floeleefwhite`, `floeleefyellow`
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 72
- **Physical (18):** Body Slam, Bullet Seed, Counter, Double-Edge, Endeavor, Facade, Flail, Grassy Glide, Knock Off, Petal Blizzard, Razor Leaf, Seed Bomb, Solar Blade, Stomping Tantrum, Tackle, Take Down, Trailblaze, Vine Whip
- **Special (22):** Alluring Voice, Ancient Power, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Energy Ball, Fairy Wind, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Moonblast, Mud-Slap, Petal Dance, Pollen Puff, Psychic, Solar Beam, Stored Power, Swift, Tera Blast
- **Status (32):** Baton Pass, Calm Mind, Charm, Copycat, Curse, Encore, Endure, Fake Tears, Grassy Terrain, Growl, Heal Pulse, Helping Hand, Ingrain, Leech Seed, Light Screen, Metronome, Misty Terrain, Poison Powder, Protect, Rain Dance, Reflect, Rest, Safeguard, Skill Swap, Sleep Talk, Substitute, Sunny Day, Swords Dance, Synthesis, Tearful Look, Trick, Wish

### Gloopinbell

- **Tier:** Reg A NFE
- **Types:** Grass / Poison
- **Abilities:** Quick Delivery / Durian Breath (H)
- **Base Stats:** HP 62 / Atk 85 / Def 60 / SpA 85 / SpD 60 / Spe 47 (**BST 399**)
- **Weight:** 7.5 kg
- **Evolves into:** Victreevile
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (21):** Body Slam, Bug Bite, Bullet Seed, Facade, Flail, Grassy Glide, Knock Off, Leech Life, Lunge, Petal Blizzard, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Slam, Sucker Punch, Thief, Trailblaze, Vine Whip, Wrap
- **Special (20):** Absorb, Acid, Acid Spray, Clear Smog, Energy Ball, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Petal Dance, Pollen Puff, Sludge Bomb, Sludge Wave, Solar Beam, Swift, Tera Blast, Venoshock, Weather Ball
- **Status (28):** After You, Charm, Encore, Endure, Gastro Acid, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Moonlight, Poison Powder, Protect, Reflect, Rest, Sleep Powder, Sleep Talk, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Worry Seed

### Hattlamp

- **Tier:** Reg A NFE
- **Types:** Ghost / Psychic
- **Abilities:** Eerie Flames / Guards Up / Healing Burns (H)
- **Base Stats:** HP 51 / Atk 35 / Def 52 / SpA 79 / SpD 56 / Spe 47 (**BST 320**)
- **Weight:** 8.9 kg
- **Evolves into:** Hattelure
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 82
- **Physical (12):** Astonish, Brutal Swing, Facade, Flame Charge, Flare Blitz, Lash Out, Nuzzle, Play Rough, Poltergeist, Skitter Smack, Temper Flare, Thief
- **Special (31):** Burning Jealousy, Clear Smog, Confusion, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Ember, Energy Ball, Expanding Force, Fire Blast, Fire Spin, Flamethrower, Future Sight, Giga Drain, Heat Wave, Hex, Inferno, Magical Leaf, Mystical Fire, Night Shade, Overheat, Psybeam, Psychic, Psyshock, Shadow Ball, Smog, Solar Beam, Stored Power, Swift, Tera Blast
- **Status (39):** Acid Armor, After You, Aromatic Mist, Baton Pass, Calm Mind, Charm, Confuse Ray, Curse, Endure, Haze, Heal Pulse, Healing Wish, Helping Hand, Imprison, Life Dew, Light Screen, Memento, Metronome, Minimize, Misty Terrain, Pain Split, Play Nice, Power Split, Protect, Psych Up, Psychic Terrain, Quash, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Kolstack

- **Tier:** Reg A NFE
- **Types:** Rock
- **Abilities:** Saltwater Sauna / Obsidian Body / Sturdy Fire (H)
- **Base Stats:** HP 72 / Atk 62 / Def 95 / SpA 47 / SpD 67 / Spe 42 (**BST 385**)
- **Weight:** 91.5 kg
- **Evolves into:** Garganacoal
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 68
- **Physical (31):** Body Press, Body Slam, Bulldoze, Dig, Double-Edge, Earthquake, Explosion, Facade, Fissure, Flame Charge, Flare Blitz, Giga Impact, Gyro Ball, Headbutt, Heat Crash, Heavy Slam, Iron Head, Rapid Spin, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Salt Cure, Sand Tomb, Smack Down, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Zen Headbutt
- **Special (17):** Ancient Power, Earth Power, Fire Blast, Fire Spin, Flamethrower, Flash Cannon, Heat Wave, Hyper Beam, Incinerate, Meteor Beam, Mud Shot, Mud-Slap, Overheat, Power Gem, Scald, Scorching Sands, Tera Blast
- **Status (20):** Block, Curse, Endure, Harden, Helping Hand, Iron Defense, Protect, Rain Dance, Recover, Reflect, Rest, Rock Polish, Sandstorm, Sleep Talk, Smokescreen, Spikes, Stealth Rock, Substitute, Sunny Day, Will-O-Wisp

### Krokowott

- **Tier:** Reg A NFE
- **Types:** Dark / Water
- **Abilities:** Sea Monster / Armor Confidence (H)
- **Base Stats:** HP 67 / Atk 78 / Def 52 / SpA 64 / SpD 52 / Spe 67 (**BST 380**)
- **Weight:** 29 kg
- **Evolves into:** Krookorott-Hisui
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 101
- **Physical (51):** Aerial Ace, Aqua Cutter, Aqua Jet, Aqua Tail, Avalanche, Bite, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Earthquake, Endeavor, Facade, False Swipe, Fire Fang, Fling, Flip Turn, Focus Punch, Foul Play, Fury Cutter, Knock Off, Lash Out, Liquidation, Low Kick, Low Sweep, Night Slash, Power Trip, Razor Shell, Retaliate, Rock Slide, Rock Tomb, Sacred Sword, Sand Tomb, Scale Shot, Shadow Claw, Skitter Smack, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thief, Thrash, Thunder Fang, Waterfall, X-Scissor
- **Special (22):** Air Slash, Blizzard, Chilling Water, Dark Pulse, Earth Power, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Scorching Sands, Sludge Bomb, Snarl, Surf, Swift, Tera Blast, Vacuum Wave, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (28):** Copycat, Curse, Detect, Encore, Endure, Focus Energy, Helping Hand, Hone Claws, Leer, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Snowscape, Soak, Spite, Stealth Rock, Substitute, Swagger, Swords Dance, Tail Whip, Taunt, Torment

### Luxravia

- **Tier:** Reg A NFE
- **Types:** Electric / Flying
- **Abilities:** Underestimate / Migrate (H)
- **Base Stats:** HP 57 / Atk 80 / Def 49 / SpA 50 / SpD 44 / Spe 70 (**BST 350**)
- **Weight:** 23 kg
- **Evolves into:** Luxraptor
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 74
- **Physical (28):** Acrobatics, Aerial Ace, Astonish, Bite, Brave Bird, Crunch, Double Kick, Double-Edge, Dual Wingbeat, Endeavor, Facade, Fire Fang, Fly, Fury Attack, Ice Fang, Night Slash, Play Rough, Psychic Fangs, Quick Attack, Spark, Tackle, Take Down, Thief, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack
- **Special (18):** Air Cutter, Air Slash, Charge Beam, Discharge, Electro Ball, Electroweb, Final Gambit, Heat Wave, Hurricane, Shock Wave, Snarl, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch
- **Status (28):** Agility, Baby-Doll Eyes, Charge, Confuse Ray, Double Team, Eerie Impulse, Electric Terrain, Endure, Fake Tears, Feather Dance, Growl, Helping Hand, Howl, Leer, Light Screen, Protect, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Thunder Wave, Whirlwind

### Poryclops2

- **Tier:** Reg A NFE
- **Types:** Normal / Ghost
- **Abilities:** Visual Learner / Malware (H)
- **Base Stats:** HP 62 / Atk 75 / Def 112 / SpA 82 / SpD 112 / Spe 42 (**BST 485**)
- **Weight:** 31.6 kg
- **Evolves into:** Porynoir-Z
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 85
- **Physical (24):** Astonish, Bind, Body Slam, Brick Break, Double-Edge, Facade, Fire Punch, Fling, Focus Punch, Foul Play, Giga Impact, Ice Punch, Leech Life, Payback, Phantom Force, Poltergeist, Shadow Punch, Shadow Sneak, Skitter Smack, Tackle, Take Down, Thief, Thunder Punch, Zen Headbutt
- **Special (23):** Blizzard, Charge Beam, Dark Pulse, Discharge, Electroweb, Future Sight, Hex, Hyper Beam, Ice Beam, Icy Wind, Night Shade, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Zap Cannon
- **Status (38):** Agility, Calm Mind, Charge, Confuse Ray, Conversion, Conversion 2, Curse, Defense Curl, Disable, Eerie Impulse, Endure, Gravity, Haze, Helping Hand, Imprison, Leer, Lock-On, Magnet Rise, Mean Look, Memento, Metronome, Pain Split, Protect, Psych Up, Rain Dance, Recover, Recycle, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Pupadin

- **Tier:** Reg A NFE
- **Types:** Rock / Grass
- **Abilities:** Green Thumbs
- **Base Stats:** HP 65 / Atk 81 / Def 82 / SpA 64 / SpD 64 / Spe 54 (**BST 410**)
- **Weight:** 90.5 kg
- **Evolves into:** Tyranaught
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 97
- **Physical (50):** Aerial Ace, Assurance, Bite, Body Slam, Brick Break, Bulldoze, Bullet Seed, Crunch, Dig, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fling, Focus Punch, Giga Impact, Grassy Glide, Gyro Ball, High Horsepower, Iron Head, Lash Out, Low Kick, Low Sweep, Metal Claw, Outrage, Payback, Pin Missile, Poison Jab, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Sand Tomb, Seed Bomb, Shadow Claw, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Super Fang, Tackle, Take Down, Thrash, Thunder Punch, Trailblaze, Vine Whip, Wood Hammer, Zen Headbutt
- **Special (16):** Ancient Power, Dark Pulse, Earth Power, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Snarl, Solar Beam, Swift, Tera Blast
- **Status (31):** Belly Drum, Bulk Up, Curse, Dragon Dance, Endure, Focus Energy, Grassy Terrain, Growl, Helping Hand, Iron Defense, Leech Seed, Leer, Pain Split, Protect, Quick Guard, Rain Dance, Reflect, Rest, Roar, Sandstorm, Scary Face, Screech, Sleep Talk, Spikes, Spite, Stealth Rock, Substitute, Sunny Day, Synthesis, Taunt, Wide Guard

### Quaxtrix

- **Tier:** Reg A NFE
- **Types:** Water / Flying
- **Abilities:** Kelp Power / Long Moxie (H)
- **Base Stats:** HP 74 / Atk 80 / Def 71 / SpA 67 / SpD 65 / Spe 58 (**BST 415**)
- **Weight:** 18.8 kg
- **Evolves into:** Quaquadueye-Hisui
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 82
- **Physical (34):** Acrobatics, Aerial Ace, Aqua Cutter, Aqua Jet, Astonish, Brave Bird, Bullet Seed, Double Hit, Dual Wingbeat, Facade, False Swipe, Flip Turn, Grassy Glide, Knock Off, Last Resort, Leaf Blade, Leafage, Liquidation, Low Kick, Low Sweep, Peck, Pluck, Pound, Rapid Spin, Razor Leaf, Seed Bomb, Shadow Claw, Shadow Sneak, Sucker Punch, Tackle, Take Down, Trailblaze, Triple Axel, Wing Attack
- **Special (20):** Air Cutter, Air Slash, Chilling Water, Disarming Voice, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Hydro Pump, Leaf Storm, Magical Leaf, Night Shade, Solar Beam, Surf, Swift, Tera Blast, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (28):** Baton Pass, Confuse Ray, Defog, Detect, Double Team, Encore, Endure, Feather Dance, Focus Energy, Grassy Terrain, Growl, Haze, Helping Hand, Light Screen, Misty Terrain, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roost, Sleep Talk, Substitute, Sunny Day, Swords Dance, Synthesis, Tailwind, Work Up

### Rhyring

- **Tier:** Reg A NFE
- **Types:** Ground / Normal
- **Abilities:** Careless / Rock Feet / Shock Horror (H)
- **Base Stats:** HP 97 / Atk 130 / Def 97 / SpA 60 / SpD 60 / Spe 47 (**BST 491**)
- **Weight:** 122.9 kg
- **Evolves into:** Rhyperluna
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 119
- **Physical (68):** Aerial Ace, Avalanche, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Close Combat, Counter, Covet, Cross Chop, Crunch, Dig, Double-Edge, Dragon Rush, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Fling, Focus Punch, Fury Cutter, Fury Swipes, Giga Impact, Gunk Shot, Hammer Arm, Heat Crash, Heavy Slam, High Horsepower, Horn Attack, Horn Drill, Ice Fang, Ice Punch, Lick, Low Kick, Megahorn, Metal Burst, Metal Claw, Night Slash, Outrage, Payback, Play Rough, Poison Jab, Reversal, Rock Blast, Rock Slide, Rock Tomb, Scratch, Seed Bomb, Seismic Toss, Shadow Claw, Slash, Smack Down, Smart Strike, Stomp, Stomping Tantrum, Stone Edge, Supercell Slam, Tackle, Take Down, Thief, Thrash, Throat Chop, Thunder Fang, Thunder Punch, Trailblaze
- **Special (22):** Blizzard, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Focus Blast, Hydro Pump, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Meteor Beam, Mud Shot, Mud-Slap, Scorching Sands, Snore, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (29):** Baby-Doll Eyes, Belly Drum, Bulk Up, Charm, Curse, Endure, Fake Tears, Guard Split, Helping Hand, Iron Defense, Leer, Metronome, Play Nice, Protect, Rain Dance, Rest, Roar, Rock Polish, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Sweet Scent, Swords Dance, Tail Whip, Taunt, Yawn

### Torrapig

- **Tier:** Reg A NFE
- **Types:** Fire
- **Abilities:** Inflame / Fat Cat (H)
- **Base Stats:** HP 80 / Atk 89 / Def 52 / SpA 75 / SpD 62 / Spe 72 (**BST 430**)
- **Weight:** 40.3 kg
- **Evolves into:** Incineboar
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 90
- **Physical (55):** Acrobatics, Arm Thrust, Assurance, Bite, Body Slam, Brick Break, Bulldoze, Close Combat, Crunch, Dig, Double Kick, Double-Edge, Drain Punch, Endeavor, Facade, Fake Out, Fire Fang, Fire Punch, Flame Charge, Flare Blitz, Fling, Focus Punch, Fury Swipes, Gyro Ball, Head Smash, Heat Crash, Heavy Slam, High Horsepower, Knock Off, Leech Life, Lick, Low Kick, Low Sweep, Outrage, Poison Jab, Power Trip, Reversal, Rock Slide, Rock Tomb, Rollout, Scratch, Shadow Claw, Stomping Tantrum, Stone Edge, Sucker Punch, Superpower, Tackle, Take Down, Temper Flare, Thrash, Thunder Punch, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (13):** Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Grass Knot, Heat Wave, Mud-Slap, Overheat, Smog, Solar Beam, Tera Blast
- **Status (22):** Bulk Up, Coaching, Curse, Defense Curl, Endure, Growl, Helping Hand, Nasty Plot, Parting Shot, Protect, Rest, Roar, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Will-O-Wisp, Yawn

### Cacsea

- **Tier:** Reg A LC
- **Types:** Grass / Water
- **Abilities:** Hydrophilic / Desert Shot (H)
- **Base Stats:** HP 44 / Atk 66 / Def 55 / SpA 77 / SpD 33 / Spe 55 (**BST 330**)
- **Weight:** 29.7 kg
- **Evolves into:** Kingturne
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 99
- **Physical (34):** Body Slam, Brick Break, Bulldoze, Bullet Seed, Counter, Dig, Drain Punch, Endeavor, Facade, Fell Stinger, Flail, Fling, Flip Turn, Focus Punch, Foul Play, Grassy Glide, Liquidation, Low Kick, Outrage, Payback, Pin Missile, Poison Jab, Poison Sting, Power Trip, Scale Shot, Seed Bomb, Skitter Smack, Sucker Punch, Take Down, Thief, Throat Chop, Thunder Punch, Trailblaze, Waterfall
- **Special (31):** Absorb, Acid, Aurora Beam, Belch, Blizzard, Bubble Beam, Chilling Water, Clear Smog, Dark Pulse, Dragon Breath, Dragon Pulse, Energy Ball, Flash Cannon, Giga Drain, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Leaf Storm, Magical Leaf, Muddy Water, Solar Beam, Surf, Swift, Tera Blast, Twister, Venoshock, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (34):** Agility, Block, Cotton Spore, Curse, Destiny Bond, Disable, Dragon Dance, Encore, Endure, Focus Energy, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Leer, Nasty Plot, Protect, Rain Dance, Rest, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Smokescreen, Spikes, Spite, Splash, Substitute, Sunny Day, Switcheroo, Swords Dance, Teeter Dance, Toxic Spikes

### Chikobébé

- **Tier:** Reg A LC
- **Types:** Fairy / Grass
- **Abilities:** Overbloom / Teamwork (H)
- **Base Stats:** HP 44 / Atk 43 / Def 52 / SpA 55 / SpD 72 / Spe 43 (**BST 309**)
- **Weight:** 3.3 kg
- **Gender:** F
- **Evolves into:** Floeleef
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 68
- **Physical (16):** Body Slam, Bullet Seed, Counter, Double-Edge, Endeavor, Facade, Flail, Grassy Glide, Petal Blizzard, Razor Leaf, Seed Bomb, Solar Blade, Tackle, Take Down, Trailblaze, Vine Whip
- **Special (22):** Alluring Voice, Ancient Power, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Energy Ball, Fairy Wind, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Moonblast, Mud-Slap, Petal Dance, Pollen Puff, Psychic, Solar Beam, Stored Power, Swift, Tera Blast
- **Status (30):** Baton Pass, Calm Mind, Charm, Copycat, Curse, Encore, Endure, Fake Tears, Grassy Terrain, Growl, Heal Pulse, Helping Hand, Ingrain, Leech Seed, Light Screen, Misty Terrain, Poison Powder, Protect, Rain Dance, Reflect, Rest, Safeguard, Sleep Talk, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Tearful Look, Wish

### Clefflin

- **Tier:** Reg A LC
- **Types:** Fairy / Dragon
- **Abilities:** Cute Fruit / Magicproof / Lunch With Friends (H)
- **Base Stats:** HP 45 / Atk 32 / Def 54 / SpA 42 / SpD 47 / Spe 17 (**BST 237**)
- **Weight:** 1.8 kg
- **Evolves into:** Clepplin
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (13):** Astonish, Body Slam, Dig, Endeavor, Facade, Fling, Play Rough, Pounce, Pound, Present, Rollout, Sucker Punch, Zen Headbutt
- **Special (21):** Alluring Voice, Chilling Water, Dazzling Gleam, Disarming Voice, Draining Kiss, Fire Blast, Flamethrower, Grass Knot, Hyper Voice, Icy Wind, Magical Leaf, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Stored Power, Swift, Tera Blast, Uproar, Water Pulse
- **Status (30):** Amnesia, Calm Mind, Charm, Copycat, Defense Curl, Encore, Endure, Fake Tears, Gravity, Heal Pulse, Helping Hand, Light Screen, Metronome, Misty Terrain, Protect, Rain Dance, Recycle, Reflect, Rest, Sing, Sleep Talk, Splash, Substitute, Sunny Day, Sweet Kiss, Thunder Wave, Tickle, Trick, Wish, Withdraw

### Cyndafoo

- **Tier:** Reg A LC
- **Types:** Fire / Fighting
- **Abilities:** Down In Flames / Rekindle (H)
- **Base Stats:** HP 42 / Atk 70 / Def 46 / SpA 57 / SpD 50 / Spe 65 (**BST 330**)
- **Weight:** 14 kg
- **Evolves into:** Miensphlosion-Hisui
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 86
- **Physical (43):** Acrobatics, Aerial Ace, Body Slam, Bounce, Brick Break, Close Combat, Covet, Dig, Double Kick, Double-Edge, Drain Punch, Facade, Fake Out, Feint, Fire Fang, Flame Charge, Flame Wheel, Flare Blitz, Fling, Focus Punch, Force Palm, Fury Swipes, High Jump Kick, Iron Head, Knock Off, Low Kick, Low Sweep, Play Rough, Poison Jab, Pound, Quick Attack, Reversal, Rock Tomb, Rollout, Stone Edge, Tackle, Take Down, Temper Flare, Trailblaze, U-turn, Upper Hand, Wild Charge, Zen Headbutt
- **Special (17):** Aura Sphere, Burning Jealousy, Ember, Eruption, Extrasensory, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Focus Blast, Grass Knot, Heat Wave, Inferno, Lava Plume, Overheat, Swift, Tera Blast
- **Status (26):** Agility, Baton Pass, Bulk Up, Calm Mind, Coaching, Curse, Defense Curl, Detect, Endure, Helping Hand, Hone Claws, Howl, Leer, Protect, Psych Up, Quick Guard, Rain Dance, Rest, Roar, Sleep Talk, Smokescreen, Substitute, Sunny Day, Swords Dance, Taunt, Will-O-Wisp

### Dewpidink

- **Tier:** Reg A LC
- **Types:** Water / Steel
- **Abilities:** Bubble Burster / Own Tides (H)
- **Base Stats:** HP 44 / Atk 51 / Def 48 / SpA 37 / SpD 68 / Spe 42 (**BST 290**)
- **Weight:** 6.5 kg
- **Evolves into:** Araquaton
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (32):** Astonish, Bite, Brutal Swing, Bug Bite, Covet, Crunch, Endeavor, Facade, Fake Out, Feint, Fling, Foul Play, Headbutt, Ice Hammer, Knock Off, Leech Life, Liquidation, Lunge, Metal Claw, Play Rough, Poison Jab, Pounce, Rock Slide, Rock Smash, Rock Tomb, Skitter Smack, Slam, Stone Edge, Thief, Trailblaze, Waterfall, X-Scissor
- **Special (19):** Blizzard, Bubble Beam, Bug Buzz, Chilling Water, Draining Kiss, Fairy Wind, Flash Cannon, Giga Drain, Hydro Pump, Ice Beam, Icy Wind, Infestation, Mirror Coat, Spit Up, Steel Beam, Surf, Tera Blast, Water Gun, Water Pulse
- **Status (28):** Aqua Ring, Baby-Doll Eyes, Encore, Endure, Entrainment, Fake Tears, Flatter, Helping Hand, Iron Defense, Light Screen, Metal Sound, Metronome, Power Split, Protect, Quash, Rain Dance, Reflect, Rest, Skill Swap, Sleep Talk, Soak, Stealth Rock, Sticky Web, Stockpile, Substitute, Sweet Kiss, Swords Dance, Thunder Wave

### Eevulp-Alola

- **Tier:** Reg A LC
- **Types:** Normal / Ice
- **Abilities:** Weather Preview / Snow Layers (H)
- **Base Stats:** HP 46 / Atk 48 / Def 45 / SpA 47 / SpD 65 / Spe 60 (**BST 311**)
- **Weight:** 8.2 kg
- **Evolves into:** Glacetales-Alola
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 78
- **Physical (18):** Bite, Body Slam, Covet, Dig, Double Kick, Double-Edge, Facade, Flail, Foul Play, Ice Shard, Icicle Spear, Last Resort, Play Rough, Quick Attack, Tackle, Take Down, Trailblaze, Zen Headbutt
- **Special (22):** Alluring Voice, Aurora Beam, Blizzard, Chilling Water, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Extrasensory, Freeze-Dry, Hex, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Mud-Slap, Powder Snow, Shadow Ball, Stored Power, Swift, Tera Blast, Weather Ball
- **Status (38):** Agility, Aurora Veil, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Copycat, Curse, Detect, Disable, Encore, Endure, Fake Tears, Growl, Helping Hand, Howl, Hypnosis, Imprison, Mist, Misty Terrain, Nasty Plot, Pain Split, Protect, Psych Up, Rain Dance, Rest, Roar, Sand Attack, Sleep Talk, Snowscape, Spite, Substitute, Sunny Day, Tail Whip, Tickle, Wish, Yawn

### Floppip

- **Tier:** Reg A LC
- **Types:** Psychic / Flying
- **Abilities:** Guards Up / Safe Entry / Speed Demon (H)
- **Base Stats:** HP 32 / Atk 35 / Def 35 / SpA 45 / SpD 42 / Spe 62 (**BST 251**)
- **Weight:** 1 kg
- **Evolves into:** Jumpathra
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 84
- **Physical (20):** Acrobatics, Aerial Ace, Bounce, Bullet Seed, Double-Edge, Facade, Fling, Foul Play, Lunge, Peck, Pluck, Pounce, Quick Attack, Seed Bomb, Tackle, Take Down, Thief, Trailblaze, U-turn, Zen Headbutt
- **Special (21):** Absorb, Confusion, Dazzling Gleam, Disarming Voice, Energy Ball, Fairy Wind, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Mega Drain, Mud-Slap, Pollen Puff, Psybeam, Psychic, Psyshock, Solar Beam, Stored Power, Swift, Tera Blast, Uproar
- **Status (43):** Agility, Ally Switch, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Cotton Guard, Cotton Spore, Encore, Endure, Grassy Terrain, Growl, Helping Hand, Hypnosis, Leech Seed, Light Screen, Memento, Poison Powder, Protect, Psychic Terrain, Rage Powder, Rain Dance, Reflect, Rest, Roost, Sandstorm, Skill Swap, Sleep Powder, Sleep Talk, Splash, Strength Sap, Stun Spore, Substitute, Sunny Day, Switcheroo, Swords Dance, Synthesis, Tail Whip, Tailwind, Trick, Trick Room, Worry Seed

### Gimmipix

- **Tier:** Reg A LC
- **Types:** Ghost / Fire
- **Abilities:** Ghoul Fire
- **Base Stats:** HP 44 / Atk 35 / Def 55 / SpA 62 / SpD 67 / Spe 37 (**BST 300**)
- **Weight:** 7.5 kg
- **Evolves into:** Gholdentales
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 63
- **Physical (14):** Astonish, Body Slam, Dig, Double-Edge, Facade, Flail, Flame Charge, Flare Blitz, Foul Play, Quick Attack, Tackle, Take Down, Thief, Zen Headbutt
- **Special (20):** Burning Jealousy, Dark Pulse, Ember, Energy Ball, Extrasensory, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hex, Incinerate, Inferno, Night Shade, Overheat, Power Gem, Shadow Ball, Snarl, Swift, Tera Blast, Weather Ball
- **Status (29):** Agility, Baby-Doll Eyes, Baton Pass, Charm, Confuse Ray, Disable, Encore, Endure, Healing Wish, Helping Hand, Howl, Hypnosis, Imprison, Light Screen, Memento, Nasty Plot, Pain Split, Protect, Psych Up, Reflect, Rest, Roar, Safeguard, Sleep Talk, Spite, Substitute, Sunny Day, Tail Whip, Will-O-Wisp

### Gimmipix-Roaming

- **Tier:** Reg A LC
- **Types:** Ghost / Fire
- **Abilities:** Speedy Fire
- **Base Stats:** HP 41 / Atk 35 / Def 32 / SpA 62 / SpD 55 / Spe 75 (**BST 300**)
- **Weight:** 5 kg
- **Evolves into:** Gholdentales
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 63
- **Physical (14):** Astonish, Body Slam, Dig, Double-Edge, Facade, Flail, Flame Charge, Flare Blitz, Foul Play, Quick Attack, Tackle, Take Down, Thief, Zen Headbutt
- **Special (20):** Burning Jealousy, Dark Pulse, Ember, Energy Ball, Extrasensory, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hex, Incinerate, Inferno, Night Shade, Overheat, Power Gem, Shadow Ball, Snarl, Swift, Tera Blast, Weather Ball
- **Status (29):** Agility, Baby-Doll Eyes, Baton Pass, Charm, Confuse Ray, Disable, Encore, Endure, Healing Wish, Helping Hand, Howl, Hypnosis, Imprison, Light Screen, Memento, Nasty Plot, Pain Split, Protect, Psych Up, Reflect, Rest, Roar, Safeguard, Sleep Talk, Spite, Substitute, Sunny Day, Tail Whip, Will-O-Wisp

### Goopurr

- **Tier:** Reg A LC
- **Types:** Psychic / Dragon
- **Abilities:** Root Snap / Hydrovision / Goo With The Flow (H)
- **Base Stats:** HP 57 / Atk 49 / Def 44 / SpA 59 / SpD 67 / Spe 54 (**BST 330**)
- **Weight:** 3.2 kg
- **Evolves into:** Meowdra-Hisui, Meowdra-F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (14):** Body Slam, Counter, Covet, Facade, Fake Out, Flail, Outrage, Play Rough, Rock Slide, Scratch, Skitter Smack, Tackle, Take Down, Zen Headbutt
- **Special (25):** Absorb, Charge Beam, Chilling Water, Confusion, Dark Pulse, Disarming Voice, Draco Meteor, Dragon Breath, Dragon Pulse, Energy Ball, Expanding Force, Mud Shot, Muddy Water, Psybeam, Psychic, Psychic Noise, Psyshock, Shadow Ball, Sludge Bomb, Sludge Wave, Swift, Tera Blast, Thunderbolt, Water Gun, Water Pulse
- **Status (25):** Calm Mind, Charm, Curse, Endure, Fake Tears, Gravity, Helping Hand, Leer, Life Dew, Light Screen, Nasty Plot, Protect, Psych Up, Rain Dance, Reflect, Rest, Skill Swap, Sleep Talk, Substitute, Sunny Day, Thunder Wave, Tickle, Trick, Trick Room, Yawn

### Grubbasaur

- **Tier:** Reg A LC
- **Types:** Poison / Bug
- **Abilities:** Summer Bugs
- **Base Stats:** HP 46 / Atk 72 / Def 47 / SpA 60 / SpD 55 / Spe 45 (**BST 325**)
- **Weight:** 5.7 kg
- **Evolves into:** Charjasaur
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 77
- **Physical (26):** Bite, Body Slam, Bug Bite, Bullet Seed, Crunch, Dig, Double-Edge, Facade, False Swipe, Grassy Glide, Knock Off, Lunge, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Skitter Smack, Spark, Tackle, Take Down, Trailblaze, Vine Whip, Vise Grip, Wild Charge, X-Scissor
- **Special (21):** Acid Spray, Charge Beam, Discharge, Electroweb, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Petal Dance, Sludge Bomb, Solar Beam, Struggle Bug, Tera Blast, Thunderbolt, Venoshock, Volt Switch, Weather Ball
- **Status (30):** Baton Pass, Charge, Charm, Curse, Electric Terrain, Endure, Grassy Terrain, Growl, Growth, Harden, Helping Hand, Ingrain, Leech Seed, Light Screen, Poison Powder, Protect, Rain Dance, Rest, Sleep Powder, Sleep Talk, Sticky Web, String Shot, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Thunder Wave, Toxic, Worry Seed

### Igglylett

- **Tier:** Reg A LC
- **Types:** Fairy / Ghost
- **Abilities:** Unfriend Guard / Tuff Claws / Malfunction (H)
- **Base Stats:** HP 74 / Atk 52 / Def 32 / SpA 37 / SpD 35 / Spe 25 (**BST 255**)
- **Weight:** 46.5 kg
- **Evolves into:** Wigglylurk
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (40):** Astonish, Body Slam, Brick Break, Bulldoze, Covet, Dig, Double-Edge, Drain Punch, Dynamic Punch, Earthquake, Endeavor, Facade, Fire Punch, Fling, Focus Punch, Gyro Ball, Hammer Arm, Heavy Slam, Ice Punch, Knock Off, Last Resort, Low Kick, Low Sweep, Mega Punch, Phantom Force, Play Rough, Poltergeist, Pound, Present, Rock Slide, Rock Tomb, Rollout, Shadow Punch, Smack Down, Stomping Tantrum, Take Down, Thief, Thunder Punch, Trailblaze, Wild Charge
- **Special (21):** Alluring Voice, Dazzling Gleam, Disarming Voice, Draining Kiss, Earth Power, Fire Blast, Flamethrower, Focus Blast, Grass Knot, Hex, Hyper Voice, Ice Beam, Icy Wind, Mud-Slap, Night Shade, Psychic, Scorching Sands, Shadow Ball, Solar Beam, Swift, Tera Blast
- **Status (32):** Charm, Confuse Ray, Copycat, Curse, Defense Curl, Disable, Encore, Endure, Fake Tears, Gravity, Heal Pulse, Helping Hand, Imprison, Iron Defense, Light Screen, Misty Terrain, Pain Split, Perish Song, Protect, Psych Up, Rain Dance, Reflect, Rest, Sandstorm, Sing, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Sweet Kiss, Thunder Wave, Wish

### Jolterbug

- **Tier:** Reg A LC
- **Types:** Electric / Bug
- **Abilities:** Friendly Looks / Freaky Eyes / Dusty Bugs (H)
- **Base Stats:** HP 44 / Atk 41 / Def 45 / SpA 42 / SpD 37 / Spe 51 (**BST 260**)
- **Weight:** 1.6 kg
- **Evolves into:** Galvillon
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 47
- **Physical (15):** Bug Bite, Facade, Fury Cutter, Leech Life, Lunge, Poison Jab, Poison Sting, Pounce, Skitter Smack, Slash, Sucker Punch, Tackle, Thief, Wild Charge, X-Scissor
- **Special (15):** Absorb, Bug Buzz, Charge Beam, Discharge, Electro Ball, Electroweb, Energy Ball, Giga Drain, Infestation, Struggle Bug, Swift, Tera Blast, Thunder, Thunderbolt, Volt Switch
- **Status (17):** Agility, Double Team, Endure, Gastro Acid, Helping Hand, Light Screen, Poison Powder, Protect, Rage Powder, Rain Dance, Rest, Screech, Sleep Talk, String Shot, Stun Spore, Substitute, Thunder Wave

### Larvipin

- **Tier:** Reg A LC
- **Types:** Rock / Grass
- **Abilities:** Overguts / Bullet Veil (H)
- **Base Stats:** HP 53 / Atk 62 / Def 57 / SpA 46 / SpD 47 / Spe 39 (**BST 304**)
- **Weight:** 40.5 kg
- **Evolves into:** Pupadin
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (46):** Aerial Ace, Assurance, Bite, Body Slam, Brick Break, Bulldoze, Bullet Seed, Crunch, Dig, Double-Edge, Drain Punch, Earthquake, Endeavor, Facade, Fling, Focus Punch, Giga Impact, Grassy Glide, Iron Head, Low Kick, Metal Claw, Outrage, Payback, Pin Missile, Poison Jab, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Sand Tomb, Seed Bomb, Shadow Claw, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Super Fang, Tackle, Take Down, Thrash, Thunder Punch, Trailblaze, Vine Whip, Wood Hammer, Zen Headbutt
- **Special (16):** Ancient Power, Dark Pulse, Earth Power, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Hyper Beam, Leaf Storm, Magical Leaf, Mud Shot, Mud-Slap, Snarl, Solar Beam, Swift, Tera Blast
- **Status (30):** Belly Drum, Curse, Dragon Dance, Endure, Focus Energy, Grassy Terrain, Growl, Helping Hand, Iron Defense, Leech Seed, Leer, Pain Split, Protect, Quick Guard, Rain Dance, Reflect, Rest, Roar, Sandstorm, Scary Face, Screech, Sleep Talk, Spikes, Spite, Stealth Rock, Substitute, Sunny Day, Synthesis, Taunt, Wide Guard

### Litenna

- **Tier:** Reg A LC
- **Types:** Ghost / Psychic
- **Abilities:** Eerie Flames / Guards Up / Healing Burns (H)
- **Base Stats:** HP 46 / Atk 30 / Def 50 / SpA 61 / SpD 54 / Spe 29 (**BST 270**)
- **Weight:** 3.3 kg
- **Evolves into:** Hattlamp
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 80
- **Physical (10):** Astonish, Facade, Flame Charge, Flare Blitz, Nuzzle, Play Rough, Poltergeist, Skitter Smack, Temper Flare, Thief
- **Special (31):** Burning Jealousy, Clear Smog, Confusion, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Ember, Energy Ball, Expanding Force, Fire Blast, Fire Spin, Flamethrower, Future Sight, Giga Drain, Heat Wave, Hex, Inferno, Magical Leaf, Mystical Fire, Night Shade, Overheat, Psybeam, Psychic, Psyshock, Shadow Ball, Smog, Solar Beam, Stored Power, Swift, Tera Blast
- **Status (39):** Acid Armor, After You, Aromatic Mist, Baton Pass, Calm Mind, Charm, Confuse Ray, Curse, Endure, Haze, Heal Pulse, Healing Wish, Helping Hand, Imprison, Life Dew, Light Screen, Memento, Metronome, Minimize, Misty Terrain, Pain Split, Play Nice, Power Split, Protect, Psych Up, Psychic Terrain, Quash, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Litpig

- **Tier:** Reg A LC
- **Types:** Fire
- **Abilities:** Inflame / Fat Cat (H)
- **Base Stats:** HP 55 / Atk 64 / Def 43 / SpA 53 / SpD 43 / Spe 57 (**BST 315**)
- **Weight:** 7.1 kg
- **Evolves into:** Torrapig
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 72
- **Physical (39):** Acrobatics, Assurance, Bite, Body Slam, Crunch, Dig, Double Kick, Double-Edge, Endeavor, Facade, Fake Out, Fire Fang, Fire Punch, Flame Charge, Flare Blitz, Fury Swipes, Gyro Ball, Head Smash, Heat Crash, Heavy Slam, Leech Life, Lick, Outrage, Power Trip, Rock Tomb, Rollout, Scratch, Shadow Claw, Stomping Tantrum, Sucker Punch, Superpower, Tackle, Take Down, Temper Flare, Thrash, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (12):** Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Grass Knot, Heat Wave, Mud-Slap, Overheat, Smog, Solar Beam, Tera Blast
- **Status (21):** Bulk Up, Curse, Defense Curl, Endure, Growl, Helping Hand, Nasty Plot, Parting Shot, Protect, Rest, Roar, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Swords Dance, Tail Whip, Taunt, Will-O-Wisp, Yawn

### Nacoly

- **Tier:** Reg A LC
- **Types:** Rock
- **Abilities:** Saltwater Sauna / Rough Body / Sturdy Fire (H)
- **Base Stats:** HP 42 / Atk 47 / Def 75 / SpA 37 / SpD 42 / Spe 27 (**BST 270**)
- **Weight:** 14 kg
- **Evolves into:** Kolstack
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 53
- **Physical (24):** Body Slam, Bulldoze, Dig, Earthquake, Explosion, Facade, Fissure, Gyro Ball, Headbutt, Heat Crash, Heavy Slam, Iron Head, Rapid Spin, Rock Blast, Rock Slide, Rock Throw, Sand Tomb, Smack Down, Stomping Tantrum, Stone Edge, Tackle, Take Down, Temper Flare, Zen Headbutt
- **Special (9):** Ancient Power, Earth Power, Flash Cannon, Incinerate, Meteor Beam, Mud Shot, Mud-Slap, Power Gem, Tera Blast
- **Status (20):** Block, Curse, Endure, Harden, Helping Hand, Iron Defense, Protect, Rain Dance, Recover, Reflect, Rest, Rock Polish, Sandstorm, Sleep Talk, Smokescreen, Spikes, Stealth Rock, Substitute, Sunny Day, Will-O-Wisp

### Oddbell

- **Tier:** Reg A LC
- **Types:** Grass / Poison
- **Abilities:** Quick Delivery / Sun Away (H)
- **Base Stats:** HP 47 / Atk 62 / Def 45 / SpA 74 / SpD 47 / Spe 35 (**BST 310**)
- **Weight:** 4.7 kg
- **Evolves into:** Gloopinbell
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (18):** Bullet Seed, Facade, Flail, Grassy Glide, Knock Off, Leech Life, Lunge, Poison Jab, Pounce, Power Whip, Razor Leaf, Seed Bomb, Slam, Sucker Punch, Thief, Trailblaze, Vine Whip, Wrap
- **Special (18):** Absorb, Acid, Acid Spray, Clear Smog, Energy Ball, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Petal Dance, Sludge Bomb, Sludge Wave, Solar Beam, Tera Blast, Venoshock, Weather Ball
- **Status (28):** After You, Charm, Encore, Endure, Gastro Acid, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Moonlight, Poison Powder, Protect, Reflect, Rest, Sleep Powder, Sleep Talk, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Worry Seed

### Pipoffing

- **Tier:** Reg A LC
- **Types:** Water / Poison
- **Abilities:** Murky Water / Neutral Match (H)
- **Base Stats:** HP 46 / Atk 58 / Def 74 / SpA 60 / SpD 50 / Spe 37 (**BST 325**)
- **Weight:** 3.1 kg
- **Evolves into:** Empozing-Galar
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (24):** Aerial Ace, Assurance, Body Slam, Brick Break, Drill Peck, Explosion, Facade, Fling, Flip Turn, Fury Attack, Gunk Shot, Gyro Ball, Ice Spinner, Liquidation, Peck, Pound, Power Trip, Rock Tomb, Self-Destruct, Tackle, Take Down, Thief, Triple Axel, Waterfall
- **Special (34):** Acid Spray, Belch, Blizzard, Brine, Bubble Beam, Chilling Water, Clear Smog, Dark Pulse, Disarming Voice, Fire Blast, Flamethrower, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Psybeam, Shadow Ball, Sludge, Sludge Bomb, Sludge Wave, Smog, Snore, Spit Up, Surf, Swift, Tera Blast, Thunder, Thunderbolt, Venoshock, Water Gun, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (35):** Agility, Aqua Ring, Charm, Curse, Destiny Bond, Endure, Feather Dance, Growl, Haze, Helping Hand, Memento, Mist, Pain Split, Poison Gas, Protect, Psych Up, Rain Dance, Rest, Roost, Scary Face, Sleep Talk, Smokescreen, Snowscape, Spite, Stockpile, Substitute, Sunny Day, Supersonic, Swagger, Swallow, Taunt, Toxic, Toxic Spikes, Will-O-Wisp, Yawn

### Polihoot

- **Tier:** Reg A LC
- **Types:** Water / Flying
- **Abilities:** Dive Goggles / High Energy / Keen Swim (H)
- **Base Stats:** HP 50 / Atk 40 / Def 35 / SpA 40 / SpD 50 / Spe 70 (**BST 285**)
- **Weight:** 16.8 kg
- **Evolves into:** Noctoed
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 86
- **Physical (22):** Acrobatics, Aerial Ace, Body Slam, Brave Bird, Bulldoze, Dig, Double-Edge, Dual Wingbeat, Endeavor, Facade, Fly, Focus Punch, Liquidation, Low Kick, Peck, Pound, Tackle, Take Down, Thief, Waterfall, Wing Attack, Zen Headbutt
- **Special (33):** Air Cutter, Air Slash, Blizzard, Bubble Beam, Chilling Water, Confusion, Dream Eater, Earth Power, Echoed Voice, Extrasensory, Heat Wave, Hurricane, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Moonblast, Mud Shot, Mud-Slap, Muddy Water, Night Shade, Psybeam, Psychic, Shadow Ball, Stored Power, Surf, Swift, Tera Blast, Uproar, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (31):** Agility, Amnesia, Belly Drum, Calm Mind, Confuse Ray, Defog, Encore, Endure, Feather Dance, Growl, Haze, Helping Hand, Hypnosis, Imprison, Mist, Nasty Plot, Protect, Psych Up, Rain Dance, Reflect, Rest, Roost, Skill Swap, Sleep Talk, Spite, Splash, Substitute, Sunny Day, Supersonic, Tailwind, Whirlwind

### Poryskull

- **Tier:** Reg A LC
- **Types:** Normal / Ghost
- **Abilities:** Visual Learner / Malware (H)
- **Base Stats:** HP 42 / Atk 50 / Def 82 / SpA 57 / SpD 82 / Spe 32 (**BST 345**)
- **Weight:** 25.8 kg
- **Evolves into:** Poryclops2
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 75
- **Physical (16):** Astonish, Double-Edge, Facade, Fling, Foul Play, Giga Impact, Leech Life, Payback, Phantom Force, Poltergeist, Shadow Sneak, Skitter Smack, Tackle, Take Down, Thief, Zen Headbutt
- **Special (23):** Blizzard, Charge Beam, Dark Pulse, Discharge, Electroweb, Future Sight, Hex, Hyper Beam, Ice Beam, Icy Wind, Night Shade, Psybeam, Psychic, Psyshock, Shadow Ball, Solar Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Tri Attack, Zap Cannon
- **Status (36):** Agility, Calm Mind, Charge, Confuse Ray, Conversion, Conversion 2, Curse, Disable, Eerie Impulse, Endure, Gravity, Haze, Helping Hand, Imprison, Leer, Lock-On, Magnet Rise, Mean Look, Memento, Pain Split, Protect, Psych Up, Rain Dance, Recover, Recycle, Rest, Skill Swap, Sleep Talk, Spite, Substitute, Sunny Day, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Quaxlet

- **Tier:** Reg A LC
- **Types:** Water / Flying
- **Abilities:** Kelp Power / Long Moxie (H)
- **Base Stats:** HP 61 / Atk 61 / Def 50 / SpA 50 / SpD 47 / Spe 46 (**BST 315**)
- **Weight:** 3.8 kg
- **Evolves into:** Quaxtrix
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 77
- **Physical (31):** Acrobatics, Aerial Ace, Aqua Cutter, Aqua Jet, Astonish, Brave Bird, Bullet Seed, Double Hit, Dual Wingbeat, Facade, False Swipe, Grassy Glide, Knock Off, Last Resort, Leaf Blade, Leafage, Liquidation, Low Kick, Peck, Pluck, Pound, Rapid Spin, Razor Leaf, Seed Bomb, Shadow Claw, Shadow Sneak, Sucker Punch, Tackle, Take Down, Trailblaze, Wing Attack
- **Special (19):** Air Cutter, Air Slash, Chilling Water, Disarming Voice, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Hydro Pump, Leaf Storm, Magical Leaf, Night Shade, Solar Beam, Surf, Swift, Tera Blast, Water Gun, Water Pledge, Whirlpool
- **Status (27):** Baton Pass, Confuse Ray, Defog, Detect, Double Team, Encore, Endure, Feather Dance, Focus Energy, Grassy Terrain, Growl, Haze, Helping Hand, Light Screen, Misty Terrain, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roost, Sleep Talk, Substitute, Sunny Day, Swords Dance, Synthesis, Work Up

### Rhyhursa

- **Tier:** Reg A LC
- **Types:** Ground / Normal
- **Abilities:** Gangly / Rock Feet / Zappy Sap (H)
- **Base Stats:** HP 70 / Atk 82 / Def 72 / SpA 40 / SpD 40 / Spe 32 (**BST 336**)
- **Weight:** 61.9 kg
- **Evolves into:** Rhyring
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 106
- **Physical (62):** Aerial Ace, Avalanche, Body Press, Body Slam, Brick Break, Bulldoze, Close Combat, Counter, Covet, Cross Chop, Crunch, Dig, Double-Edge, Dragon Rush, Drill Run, Earthquake, Endeavor, Facade, Fire Fang, Fire Punch, Fling, Focus Punch, Fury Cutter, Fury Swipes, Gunk Shot, Heavy Slam, High Horsepower, Horn Attack, Horn Drill, Ice Fang, Ice Punch, Lick, Low Kick, Megahorn, Metal Burst, Metal Claw, Night Slash, Payback, Play Rough, Poison Jab, Reversal, Rock Blast, Rock Slide, Rock Tomb, Scratch, Seed Bomb, Seismic Toss, Shadow Claw, Slash, Smack Down, Smart Strike, Stomp, Stomping Tantrum, Stone Edge, Supercell Slam, Tackle, Take Down, Thief, Thrash, Thunder Fang, Thunder Punch, Trailblaze
- **Special (17):** Blizzard, Dragon Pulse, Earth Power, Fire Blast, Flamethrower, Hyper Voice, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Scorching Sands, Snore, Swift, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (27):** Baby-Doll Eyes, Belly Drum, Bulk Up, Charm, Curse, Endure, Fake Tears, Guard Split, Helping Hand, Metronome, Play Nice, Protect, Rain Dance, Rest, Roar, Rock Polish, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Sweet Scent, Swords Dance, Tail Whip, Taunt, Yawn

### Riokrow

- **Tier:** Reg A LC
- **Types:** Fighting / Dark
- **Abilities:** Restless Speed / Hyperfocus / Prankster (H)
- **Base Stats:** HP 60 / Atk 80 / Def 41 / SpA 70 / SpD 41 / Spe 88 (**BST 380**)
- **Weight:** 11.2 kg
- **Evolves into:** Honchkario
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 108
- **Physical (52):** Acrobatics, Aerial Ace, Assurance, Astonish, Bite, Brave Bird, Brick Break, Bulldoze, Bullet Punch, Circle Throw, Close Combat, Counter, Cross Chop, Crunch, Dig, Double-Edge, Drain Punch, Drill Peck, Dual Wingbeat, Earthquake, Facade, Feint, Fling, Fly, Focus Punch, Force Palm, Foul Play, Giga Impact, High Jump Kick, Ice Punch, Lash Out, Low Kick, Low Sweep, Metal Claw, Peck, Poison Jab, Quick Attack, Reversal, Rock Slide, Rock Smash, Rock Tomb, Shadow Claw, Sky Attack, Sucker Punch, Take Down, Thief, Thunder Punch, Trailblaze, U-turn, Upper Hand, Wing Attack, Zen Headbutt
- **Special (21):** Air Cutter, Air Slash, Dark Pulse, Final Gambit, Focus Blast, Gust, Heat Wave, Hex, Hurricane, Hyper Beam, Icy Wind, Mud-Slap, Night Shade, Psychic, Psychic Noise, Shadow Ball, Snarl, Swift, Tera Blast, Uproar, Vacuum Wave
- **Status (35):** Agility, Bulk Up, Calm Mind, Coaching, Confuse Ray, Copycat, Detect, Endure, Feather Dance, Flatter, Haze, Helping Hand, Howl, Mean Look, Nasty Plot, Perish Song, Protect, Psych Up, Quash, Quick Guard, Rain Dance, Rest, Scary Face, Screech, Sleep Talk, Spite, Substitute, Sunny Day, Swords Dance, Tailwind, Taunt, Thunder Wave, Torment, Whirlwind, Work Up

### Ruffdot

- **Tier:** Reg A LC
- **Types:** Grass / Normal
- **Abilities:** Sheer Bird / Sun Bathe / Robin (H)
- **Base Stats:** HP 55 / Atk 77 / Def 50 / SpA 33 / SpD 40 / Spe 45 (**BST 300**)
- **Weight:** 7.3 kg
- **Gender:** M
- **Evolves into:** Bravitry
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (38):** Acrobatics, Aerial Ace, Astonish, Body Slam, Brave Bird, Bullet Seed, Close Combat, Crush Claw, Dig, Double-Edge, Dual Wingbeat, Endeavor, Explosion, Facade, False Swipe, Fly, Foul Play, Grassy Glide, Headbutt, Night Slash, Payback, Peck, Quick Attack, Rock Slide, Rock Smash, Rock Tomb, Rollout, Seed Bomb, Shadow Claw, Slash, Sucker Punch, Tackle, Take Down, Thrash, Trailblaze, U-turn, Wing Attack, Zen Headbutt
- **Special (15):** Absorb, Air Cutter, Air Slash, Energy Ball, Giga Drain, Grass Knot, Heat Wave, Hurricane, Leaf Storm, Magical Leaf, Mega Drain, Shadow Ball, Solar Beam, Swift, Tera Blast
- **Status (28):** Agility, Amnesia, Bulk Up, Curse, Defog, Endure, Feather Dance, Grassy Terrain, Growth, Harden, Helping Hand, Hone Claws, Leech Seed, Leer, Nasty Plot, Protect, Rain Dance, Rest, Roost, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Synthesis, Tailwind, Whirlwind, Worry Seed

### Salanbat

- **Tier:** Reg A LC
- **Types:** Flying / Poison
- **Abilities:** Deep Toxin / Clueless (H)
- **Base Stats:** HP 44 / Atk 37 / Def 37 / SpA 58 / SpD 40 / Spe 66 (**BST 282**)
- **Weight:** 6.4 kg
- **Evolves into:** Salazzern
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (37):** Acrobatics, Aerial Ace, Bite, Brick Break, Dragon Claw, Dragon Rush, Dual Wingbeat, Endeavor, Facade, Fake Out, Fire Fang, Flame Charge, Flare Blitz, Fling, Fly, Foul Play, Gunk Shot, Knock Off, Leech Life, Outrage, Poison Fang, Poison Jab, Poison Tail, Scale Shot, Scratch, Shadow Claw, Skitter Smack, Super Fang, Tackle, Take Down, Temper Flare, Thief, Trailblaze, U-turn, Wild Charge, Wing Attack, X-Scissor
- **Special (29):** Absorb, Acid Spray, Air Cutter, Air Slash, Belch, Burning Jealousy, Dark Pulse, Draco Meteor, Dragon Pulse, Ember, Fire Blast, Flamethrower, Gust, Heat Wave, Hurricane, Hyper Voice, Incinerate, Mud-Slap, Overheat, Psychic, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Solar Beam, Swift, Tera Blast, Uproar, Venoshock
- **Status (26):** Agility, Defog, Double Team, Endure, Helping Hand, Nasty Plot, Poison Gas, Protect, Rest, Roost, Sand Attack, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Supersonic, Sweet Scent, Switcheroo, Tailwind, Taunt, Thunder Wave, Toxic, Toxic Spikes, Whirlwind, Will-O-Wisp

### Sandshrew-Crossbreed

- **Tier:** Reg A LC
- **Types:** Ground / Ice
- **Abilities:** Tundra Veil / Tundra Rush (H)
- **Base Stats:** HP 50 / Atk 75 / Def 90 / SpA 15 / SpD 40 / Spe 40 (**BST 310**)
- **Weight:** 26 kg
- **Evolves into:** Sandslash-Crossbreed
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (49):** Aerial Ace, Avalanche, Body Slam, Brick Break, Bulldoze, Counter, Crush Claw, Dig, Double-Edge, Earthquake, Endeavor, Facade, False Swipe, Flail, Fling, Focus Punch, Fury Cutter, Fury Swipes, Gyro Ball, High Horsepower, Ice Punch, Ice Shard, Ice Spinner, Icicle Spear, Iron Head, Knock Off, Leech Life, Low Kick, Metal Claw, Night Slash, Poison Jab, Poison Sting, Rapid Spin, Rock Slide, Rock Tomb, Rollout, Sand Tomb, Scratch, Shadow Claw, Slash, Smack Down, Stomping Tantrum, Stone Edge, Super Fang, Take Down, Thief, Throat Chop, Triple Axel, X-Scissor
- **Special (13):** Blizzard, Earth Power, Flash Cannon, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Mud-Slap, Powder Snow, Scorching Sands, Steel Beam, Swift, Tera Blast
- **Status (19):** Agility, Amnesia, Curse, Defense Curl, Endure, Hone Claws, Iron Defense, Mist, Protect, Rest, Sand Attack, Sandstorm, Sleep Talk, Snowscape, Spikes, Stealth Rock, Substitute, Sunny Day, Swords Dance

### Sandwott

- **Tier:** Reg A LC
- **Types:** Dark / Water
- **Abilities:** Sea Monster / Armor Confidence (H)
- **Base Stats:** HP 52 / Atk 63 / Def 40 / SpA 50 / SpD 40 / Spe 55 (**BST 300**)
- **Weight:** 10.6 kg
- **Evolves into:** Krokowott
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 92
- **Physical (43):** Aerial Ace, Aqua Cutter, Aqua Jet, Aqua Tail, Avalanche, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Dig, Double-Edge, Earthquake, Facade, False Swipe, Fire Fang, Fling, Flip Turn, Foul Play, Fury Cutter, Knock Off, Lash Out, Liquidation, Night Slash, Power Trip, Razor Shell, Retaliate, Rock Slide, Rock Tomb, Sacred Sword, Sand Tomb, Shadow Claw, Skitter Smack, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thief, Thrash, Thunder Fang, Waterfall, X-Scissor
- **Special (21):** Air Slash, Blizzard, Chilling Water, Dark Pulse, Earth Power, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Scorching Sands, Sludge Bomb, Snarl, Surf, Swift, Tera Blast, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (28):** Copycat, Curse, Detect, Encore, Endure, Focus Energy, Helping Hand, Hone Claws, Leer, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Snowscape, Soak, Spite, Stealth Rock, Substitute, Swagger, Swords Dance, Tail Whip, Taunt, Torment

### Scythadet

- **Tier:** Reg A LC
- **Types:** Fire / Flying
- **Abilities:** Blaze / Fast Flame (H)
- **Base Stats:** HP 55 / Atk 100 / Def 60 / SpA 52 / SpD 60 / Spe 70 (**BST 397**)
- **Weight:** 33.3 kg
- **Evolves into:** Armarizor, Ceruleavor
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 72
- **Physical (29):** Acrobatics, Aerial Ace, Astonish, Brick Break, Bug Bite, Close Combat, Counter, Double Hit, Dual Wingbeat, Facade, False Swipe, Feint, Flame Charge, Flare Blitz, Fury Cutter, Giga Impact, Lunge, Night Slash, Pounce, Quick Attack, Reversal, Skitter Smack, Slash, Take Down, Thief, Trailblaze, U-turn, Wing Attack, X-Scissor
- **Special (18):** Air Cutter, Air Slash, Bug Buzz, Clear Smog, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hyper Beam, Incinerate, Lava Plume, Night Shade, Overheat, Struggle Bug, Swift, Tera Blast, Vacuum Wave
- **Status (25):** Agility, Baton Pass, Celebrate, Confuse Ray, Defog, Destiny Bond, Disable, Double Team, Endure, Focus Energy, Helping Hand, Leer, Light Screen, Protect, Quick Guard, Rain Dance, Rest, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swords Dance, Tailwind, Will-O-Wisp

### Shinly

- **Tier:** Reg A LC
- **Types:** Electric / Flying
- **Abilities:** Underestimate / Brave Look (H)
- **Base Stats:** HP 42 / Atk 62 / Def 32 / SpA 35 / SpD 32 / Spe 52 (**BST 255**)
- **Weight:** 5.8 kg
- **Evolves into:** Luxravia
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 74
- **Physical (28):** Acrobatics, Aerial Ace, Astonish, Bite, Brave Bird, Crunch, Double Kick, Double-Edge, Dual Wingbeat, Endeavor, Facade, Fire Fang, Fly, Fury Attack, Ice Fang, Night Slash, Play Rough, Psychic Fangs, Quick Attack, Spark, Tackle, Take Down, Thief, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack
- **Special (18):** Air Cutter, Air Slash, Charge Beam, Discharge, Electro Ball, Electroweb, Final Gambit, Heat Wave, Hurricane, Shock Wave, Snarl, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch
- **Status (28):** Agility, Baby-Doll Eyes, Charge, Confuse Ray, Double Team, Eerie Impulse, Electric Terrain, Endure, Fake Tears, Feather Dance, Growl, Helping Hand, Howl, Leer, Light Screen, Protect, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Thunder Wave, Whirlwind

### Skwoggy

- **Tier:** Reg A LC
- **Types:** Normal / Fighting
- **Abilities:** Scavenge / Hunger Fate (H)
- **Base Stats:** HP 60 / Atk 65 / Def 62 / SpA 35 / SpD 52 / Spe 36 (**BST 310**)
- **Weight:** 7.2 kg
- **Evolves into:** Scrafdent
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (48):** Beat Up, Bite, Body Slam, Brick Break, Bullet Seed, Close Combat, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Dragon Tail, Drain Punch, Endeavor, Facade, Fake Out, Fire Punch, Fling, Focus Punch, Foul Play, Gyro Ball, Head Smash, Headbutt, High Jump Kick, Ice Punch, Iron Head, Knock Off, Lash Out, Last Resort, Low Kick, Low Sweep, Payback, Poison Jab, Rock Slide, Rock Tomb, Rollout, Seed Bomb, Smack Down, Stone Edge, Super Fang, Tackle, Take Down, Thief, Throat Chop, Thunder Punch, Trailblaze, Upper Hand, Zen Headbutt
- **Special (14):** Acid Spray, Belch, Dark Pulse, Dragon Pulse, Focus Blast, Grass Knot, Hyper Voice, Mud Shot, Mud-Slap, Sludge Bomb, Snarl, Spit Up, Tera Blast, Uproar
- **Status (31):** Amnesia, Belly Drum, Bulk Up, Coaching, Curse, Defense Curl, Detect, Dragon Dance, Encore, Endure, Fake Tears, Helping Hand, Iron Defense, Leer, Protect, Quick Guard, Rain Dance, Rest, Roar, Sand Attack, Scary Face, Sleep Talk, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swagger, Swallow, Tail Whip, Taunt, Torment

### Slowmite-Galar

- **Tier:** Reg A LC
- **Types:** Psychic / Electric
- **Abilities:** Surgeon Eye / Iron Diet / Tough Brains (H)
- **Base Stats:** HP 57 / Atk 51 / Def 67 / SpA 67 / SpD 47 / Spe 31 (**BST 320**)
- **Weight:** 21 kg
- **Evolves into:** Slowzone-Galar
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 95
- **Physical (20):** Avalanche, Body Slam, Bulldoze, Dig, Earthquake, Explosion, Facade, Foul Play, Gyro Ball, Headbutt, Heavy Slam, Iron Head, Liquidation, Spark, Stomp, Tackle, Take Down, Waterfall, Wild Charge, Zen Headbutt
- **Special (35):** Acid, Belch, Blizzard, Charge Beam, Chilling Water, Confusion, Discharge, Electro Ball, Electroweb, Expanding Force, Fire Blast, Flamethrower, Flash Cannon, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Mud Shot, Psybeam, Psychic, Psyshock, Shadow Ball, Steel Beam, Stored Power, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch, Water Pulse, Weather Ball, Whirlpool, Zap Cannon
- **Status (40):** Amnesia, Belly Drum, Block, Calm Mind, Charge, Confuse Ray, Curse, Disable, Eerie Impulse, Electric Terrain, Endure, Gravity, Growl, Heal Pulse, Helping Hand, Imprison, Iron Defense, Light Screen, Lock-On, Magnet Rise, Metal Sound, Protect, Psych Up, Psychic Terrain, Rain Dance, Reflect, Rest, Sandstorm, Screech, Skill Swap, Slack Off, Sleep Talk, Snowscape, Substitute, Sunny Day, Supersonic, Thunder Wave, Trick, Trick Room, Yawn

### Smolicute

- **Tier:** Reg A LC
- **Types:** Grass
- **Abilities:** Dawn Riser / Harvest (H)
- **Base Stats:** HP 50 / Atk 37 / Def 62 / SpA 59 / SpD 57 / Spe 35 (**BST 300**)
- **Weight:** 4.5 kg
- **Evolves into:** Exeggoliva-Alola
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 65
- **Physical (11):** Bullet Seed, Facade, Flail, Grassy Glide, Razor Leaf, Seed Bomb, Solar Blade, Tackle, Thief, Trailblaze, Zen Headbutt
- **Special (23):** Absorb, Ancient Power, Confusion, Earth Power, Energy Ball, Extrasensory, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Mega Drain, Psybeam, Psychic, Psychic Noise, Psyshock, Sludge Bomb, Solar Beam, Stored Power, Swift, Tera Blast, Terrain Pulse, Uproar, Weather Ball
- **Status (31):** Block, Charm, Curse, Endure, Grassy Terrain, Growth, Helping Hand, Hypnosis, Imprison, Ingrain, Leech Seed, Light Screen, Memento, Moonlight, Poison Powder, Protect, Psych Up, Reflect, Rest, Skill Swap, Sleep Powder, Sleep Talk, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Trick, Worry Seed

### Snid

- **Tier:** Reg A LC
- **Types:** Bug / Electric
- **Abilities:** Static Dust / Vital Scales (H)
- **Base Stats:** HP 37 / Atk 44 / Def 36 / SpA 55 / SpD 42 / Spe 57 (**BST 271**)
- **Weight:** 13.7 kg
- **Evolves into:** Frosmivire
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 63
- **Physical (26):** Body Slam, Brick Break, Bug Bite, Cross Chop, Double-Edge, Dynamic Punch, Facade, Feint, Fire Punch, Fling, Focus Punch, Hammer Arm, Ice Punch, Icicle Spear, Knock Off, Low Kick, Lunge, Pounce, Quick Attack, Skitter Smack, Supercell Slam, Take Down, Thief, Thunder Punch, Trailblaze, Wild Charge
- **Special (20):** Bug Buzz, Charge Beam, Discharge, Electro Ball, Electroweb, Fairy Wind, Focus Blast, Icy Wind, Mirror Coat, Powder Snow, Psychic, Shock Wave, Struggle Bug, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch
- **Status (17):** Charge, Eerie Impulse, Electric Terrain, Endure, Follow Me, Helping Hand, Leer, Light Screen, Metal Sound, Protect, Rain Dance, Rest, Screech, Sleep Talk, Substitute, Taunt, Thunder Wave

### Sniloon

- **Tier:** Reg A LC
- **Types:** Grass / Ghost
- **Abilities:** Germinate / Sacrifice (H)
- **Base Stats:** HP 87 / Atk 47 / Def 44 / SpA 52 / SpD 49 / Spe 66 (**BST 345**)
- **Weight:** 4.7 kg
- **Evolves into:** Serpeblim
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 97
- **Physical (26):** Acrobatics, Aerial Ace, Astonish, Bullet Seed, Double-Edge, Explosion, Facade, Fly, Grassy Glide, Gyro Ball, Iron Tail, Knock Off, Leaf Blade, Payback, Petal Blizzard, Phantom Force, Seed Bomb, Self-Destruct, Slam, Tackle, Take Down, Temper Flare, Thief, Trailblaze, Vine Whip, Wrap
- **Special (26):** Air Cutter, Clear Smog, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Gust, Hex, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Mirror Coat, Night Shade, Psybeam, Psychic, Shadow Ball, Solar Beam, Spit Up, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Twister, Weather Ball
- **Status (45):** Amnesia, Baton Pass, Calm Mind, Coil, Curse, Defog, Destiny Bond, Disable, Endure, Focus Energy, Gastro Acid, Glare, Grassy Terrain, Growth, Haze, Helping Hand, Hypnosis, Imprison, Leech Seed, Leer, Light Screen, Mean Look, Memento, Minimize, Pain Split, Protect, Rain Dance, Reflect, Rest, Skill Swap, Sleep Talk, Spite, Stockpile, Substitute, Sunny Day, Swallow, Sweet Scent, Swords Dance, Synthesis, Tailwind, Taunt, Thunder Wave, Trick, Trick Room, Will-O-Wisp

### Snonk-Hisui

- **Tier:** Reg A LC
- **Types:** Normal / Fighting
- **Abilities:** Aroma Tricks / Hungry Eyes / Inner Fat (H)
- **Base Stats:** HP 54 / Atk 70 / Def 47 / SpA 35 / SpD 60 / Spe 75 (**BST 341**)
- **Weight:** 18.6 kg
- **Evolves into:** Oinksler
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 93
- **Physical (45):** Aerial Ace, Body Slam, Brick Break, Bulldoze, Bullet Seed, Close Combat, Counter, Covet, Dig, Double Hit, Double-Edge, Endeavor, Facade, Fake Out, False Swipe, Feint, Fling, Focus Punch, Giga Impact, Gunk Shot, Headbutt, Iron Head, Lash Out, Low Kick, Low Sweep, Metal Claw, Night Slash, Play Rough, Poison Jab, Poison Tail, Quick Attack, Reversal, Rock Smash, Scratch, Seed Bomb, Shadow Claw, Slash, Super Fang, Tackle, Take Down, Thief, Throat Chop, Trailblaze, X-Scissor, Zen Headbutt
- **Special (18):** Acid Spray, Chilling Water, Disarming Voice, Echoed Voice, Focus Blast, Grass Knot, Hyper Voice, Mud Shot, Mud-Slap, Shadow Ball, Sludge Bomb, Sludge Wave, Spit Up, Swift, Tera Blast, Uproar, Vacuum Wave, Venoshock
- **Status (30):** Agility, Bulk Up, Calm Mind, Coaching, Curse, Endure, Helping Hand, Hone Claws, Leer, Nasty Plot, Protect, Quick Guard, Rain Dance, Rest, Screech, Sleep Talk, Spite, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swallow, Switcheroo, Swords Dance, Tail Whip, Taunt, Toxic, Toxic Spikes, Work Up, Yawn

### Tandoodle

- **Tier:** Reg A LC
- **Types:** Normal / Poison
- **Abilities:** Hit and Run / Pick Tempo / More Burdens (H)
- **Base Stats:** HP 45 / Atk 60 / Def 40 / SpA 40 / SpD 40 / Spe 75 (**BST 300**)
- **Weight:** 1.3 kg
- **Evolves into:** Mausaiai, Mausaiai-Four
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 78
- **Physical (37):** Acrobatics, Aerial Ace, Beat Up, Bite, Bullet Seed, Cross Poison, Crunch, Dig, Double Hit, Double-Edge, Endeavor, Facade, Feint, Fling, Foul Play, Fury Swipes, Gunk Shot, Knock Off, Low Kick, Low Sweep, Play Rough, Poison Fang, Poison Jab, Population Bomb, Pounce, Pound, Scratch, Seed Bomb, Shadow Claw, Skitter Smack, Slash, Super Fang, Take Down, Thief, Throat Chop, Trailblaze, U-turn
- **Special (12):** Acid Spray, Echoed Voice, Grass Knot, Hyper Voice, Mud Shot, Mud-Slap, Sludge Bomb, Sludge Wave, Swift, Tera Blast, Venoshock, Water Pulse
- **Status (29):** After You, Agility, Baby-Doll Eyes, Baton Pass, Charm, Copycat, Encore, Endure, Fake Tears, Flatter, Helping Hand, Leer, Metronome, Nasty Plot, Parting Shot, Protect, Psych Up, Rain Dance, Rest, Sleep Talk, Substitute, Sunny Day, Swagger, Switcheroo, Swords Dance, Taunt, Thunder Wave, Tickle, Toxic

### Varantis

- **Tier:** Reg A LC
- **Types:** Steel / Grass
- **Abilities:** Leaf Coat / Quickstart (H)
- **Base Stats:** HP 45 / Atk 82 / Def 49 / SpA 40 / SpD 40 / Spe 41 (**BST 297**)
- **Weight:** 18.3 kg
- **Evolves into:** Revarantis
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (33):** Assurance, Body Slam, Bug Bite, Bulldoze, Bullet Seed, Double-Edge, Facade, False Swipe, Fling, Fury Cutter, Grassy Glide, Gunk Shot, Gyro Ball, Headbutt, Iron Head, Leaf Blade, Leafage, Leech Life, Lick, Petal Blizzard, Poison Jab, Razor Leaf, Seed Bomb, Self-Destruct, Skitter Smack, Slash, Spin Out, Superpower, Take Down, Thief, Trailblaze, X-Scissor, Zen Headbutt
- **Special (17):** Acid Spray, Energy Ball, Flash Cannon, Giga Drain, Grass Knot, Leaf Storm, Magical Leaf, Sludge, Sludge Bomb, Sludge Wave, Smog, Solar Beam, Steel Beam, Tera Blast, Uproar, Venoshock, Weather Ball
- **Status (29):** Curse, Defog, Endure, Grassy Terrain, Growth, Haze, Ingrain, Iron Defense, Metal Sound, Parting Shot, Poison Gas, Protect, Rain Dance, Rest, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Sweet Scent, Swords Dance, Synthesis, Taunt, Torment, Toxic, Toxic Spikes, Worry Seed

### Yanleo

- **Tier:** Reg A LC
- **Types:** Bug / Fire
- **Abilities:** Rival Group / Item Lockdown / Speedy (H)
- **Base Stats:** HP 63 / Atk 57 / Def 51 / SpA 74 / SpD 49 / Spe 83 (**BST 377**)
- **Weight:** 25.8 kg
- **Evolves into:** Yanroar
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (30):** Acrobatics, Aerial Ace, Body Slam, Bug Bite, Bulldoze, Crunch, Dig, Double-Edge, Endeavor, Facade, Feint, Fire Fang, Flame Charge, Flare Blitz, Headbutt, Leech Life, Lunge, Pounce, Psychic Fangs, Quick Attack, Reversal, Skitter Smack, Tackle, Take Down, Thief, Thunder Fang, Trailblaze, U-turn, Wild Charge, Wing Attack
- **Special (24):** Air Cutter, Air Slash, Ancient Power, Bug Buzz, Echoed Voice, Ember, Fire Blast, Fire Spin, Flamethrower, Giga Drain, Heat Wave, Hyper Voice, Incinerate, Mud-Slap, Overheat, Psychic, Psychic Noise, Shadow Ball, Snarl, Solar Beam, Struggle Bug, Swift, Tera Blast, Uproar
- **Status (25):** Detect, Double Team, Endure, Entrainment, Helping Hand, Hypnosis, Leer, Noble Roar, Protect, Psych Up, Rain Dance, Rest, Roar, Screech, Sleep Talk, Substitute, Sunny Day, Supersonic, Swords Dance, Tailwind, Taunt, Whirlwind, Will-O-Wisp, Work Up, Yawn

### Fuecolithe

- **Tier:** Reg B LC
- **Types:** Fire
- **Abilities:** Inflame / Litnitwit (H)
- **Base Stats:** HP 61 / Atk 57 / Def 52 / SpA 67 / SpD 45 / Spe 48 (**BST 330**)
- **Weight:** 14.4 kg
- **Evolves into:** Skelenine
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (29):** Bite, Body Slam, Close Combat, Covet, Crunch, Dig, Double Kick, Double-Edge, Facade, Fire Fang, Flame Charge, Flame Wheel, Flare Blitz, Outrage, Play Rough, Psychic Fangs, Raging Fury, Retaliate, Reversal, Seed Bomb, Stomping Tantrum, Tackle, Take Down, Temper Flare, Thief, Thrash, Thunder Fang, Wild Charge, Zen Headbutt
- **Special (16):** Belch, Disarming Voice, Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Heat Wave, Hyper Voice, Incinerate, Mud-Slap, Overheat, Round, Snarl, Swift, Tera Blast
- **Status (19):** Agility, Charm, Curse, Encore, Endure, Helping Hand, Howl, Leer, Morning Sun, Protect, Rest, Roar, Scary Face, Slack Off, Sleep Talk, Substitute, Sunny Day, Will-O-Wisp, Yawn

### Poltchaddish

- **Tier:** Reg B LC
- **Types:** Grass / Ghost
- **Abilities:** Tea Party Host / Summer Heat (H)
- **Base Stats:** HP 45 / Atk 47 / Def 50 / SpA 74 / SpD 59 / Spe 40 (**BST 315**)
- **Weight:** 3.3 kg
- **Gender:** N
- **Evolves into:** Bellotcha
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (11):** Astonish, Bullet Seed, Facade, Flail, Foul Play, Grassy Glide, Phantom Force, Poltergeist, Razor Leaf, Seed Bomb, Trailblaze
- **Special (20):** Absorb, Acid, Acid Spray, Energy Ball, Giga Drain, Grass Knot, Hex, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Night Shade, Petal Dance, Scald, Shadow Ball, Sludge Bomb, Solar Beam, Tera Blast, Uproar, Venoshock
- **Status (38):** After You, Calm Mind, Charm, Curse, Endure, Grassy Terrain, Growth, Helping Hand, Imprison, Ingrain, Iron Defense, Leech Seed, Life Dew, Memento, Moonlight, Nasty Plot, Pain Split, Poison Powder, Protect, Psych Up, Rage Powder, Reflect, Rest, Sleep Powder, Sleep Talk, Spite, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Trick Room, Withdraw

### Poltchaddish-Artisan

- **Tier:** Reg B LC
- **Types:** Grass / Ghost
- **Abilities:** Tea Party Host / Summer Heat (H)
- **Base Stats:** HP 45 / Atk 47 / Def 50 / SpA 74 / SpD 59 / Spe 40 (**BST 315**)
- **Weight:** 3.3 kg
- **Gender:** N
- **Evolves into:** Bellotcha-Masterpiece
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 69
- **Physical (11):** Astonish, Bullet Seed, Facade, Flail, Foul Play, Grassy Glide, Phantom Force, Poltergeist, Razor Leaf, Seed Bomb, Trailblaze
- **Special (20):** Absorb, Acid, Acid Spray, Energy Ball, Giga Drain, Grass Knot, Hex, Leaf Storm, Magical Leaf, Mega Drain, Moonblast, Night Shade, Petal Dance, Scald, Shadow Ball, Sludge Bomb, Solar Beam, Tera Blast, Uproar, Venoshock
- **Status (38):** After You, Calm Mind, Charm, Curse, Endure, Grassy Terrain, Growth, Helping Hand, Imprison, Ingrain, Iron Defense, Leech Seed, Life Dew, Memento, Moonlight, Nasty Plot, Pain Split, Poison Powder, Protect, Psych Up, Rage Powder, Reflect, Rest, Sleep Powder, Sleep Talk, Spite, Strength Sap, Stun Spore, Substitute, Sunny Day, Sweet Scent, Swords Dance, Synthesis, Teeter Dance, Tickle, Toxic, Trick Room, Withdraw

### Sobbhound

- **Tier:** Reg B LC
- **Types:** Water / Fire
- **Abilities:** Boiling Spot / Juicy Aim (H)
- **Base Stats:** HP 47 / Atk 50 / Def 35 / SpA 95 / SpD 45 / Spe 67 (**BST 339**)
- **Weight:** 7.4 kg
- **Evolves into:** Inteledoom
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (31):** Aqua Jet, Beat Up, Bind, Bite, Body Slam, Comeuppance, Counter, Crunch, Double-Edge, Facade, Feint, Fell Stinger, Fire Fang, Flame Charge, Flare Blitz, Foul Play, Ice Shard, Lash Out, Liquidation, Pound, Psychic Fangs, Reversal, Sucker Punch, Super Fang, Take Down, Temper Flare, Thief, Thunder Fang, Trailblaze, U-turn, Waterfall
- **Special (29):** Burning Jealousy, Chilling Water, Dark Pulse, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hydro Pump, Hyper Voice, Incinerate, Inferno, Mud Shot, Mud-Slap, Muddy Water, Overheat, Shadow Ball, Sludge Bomb, Smog, Snarl, Solar Beam, Surf, Swift, Tera Blast, Water Gun, Water Pledge, Water Pulse, Weather Ball, Whirlpool
- **Status (29):** Aqua Ring, Destiny Bond, Double Team, Endure, Growl, Haze, Helping Hand, Howl, Leer, Light Screen, Mist, Nasty Plot, Pain Split, Protect, Rain Dance, Reflect, Rest, Roar, Scary Face, Sleep Talk, Soak, Spite, Substitute, Sunny Day, Taunt, Tearful Look, Torment, Toxic, Will-O-Wisp

### Treemmet

- **Tier:** Reg B LC
- **Types:** Grass / Rock
- **Abilities:** Poison Ivy / Off-Scale (H)
- **Base Stats:** HP 45 / Atk 40 / Def 38 / SpA 85 / SpD 57 / Spe 65 (**BST 330**)
- **Weight:** 6.5 kg
- **Evolves into:** Sceptimora
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 91
- **Physical (38):** Acrobatics, Aerial Ace, Assurance, Breaking Swipe, Brick Break, Bullet Seed, Crunch, Dig, Double Kick, Dragon Tail, Drain Punch, Endeavor, Explosion, Facade, Fling, Grassy Glide, Gunk Shot, Leafage, Low Kick, Night Slash, Pound, Quick Attack, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Sand Tomb, Seed Bomb, Self-Destruct, Slam, Slash, Smack Down, Stone Edge, Take Down, Thief, Thunder Punch, Trailblaze, Upper Hand
- **Special (21):** Absorb, Acid Spray, Ancient Power, Dazzling Gleam, Dragon Breath, Energy Ball, Giga Drain, Grass Knot, Grass Pledge, Leaf Storm, Magical Leaf, Mega Drain, Meteor Beam, Mud Shot, Power Gem, Sludge Bomb, Sludge Wave, Solar Beam, Swift, Tera Blast, Venoshock
- **Status (32):** Acid Armor, Agility, Confuse Ray, Detect, Double Team, Endure, Grassy Terrain, Harden, Helping Hand, Iron Defense, Leech Seed, Leer, Light Screen, Memento, Protect, Quick Guard, Rain Dance, Reflect, Rest, Rock Polish, Sandstorm, Screech, Sleep Talk, Spikes, Stealth Rock, Substitute, Sunny Day, Swords Dance, Synthesis, Toxic, Toxic Spikes, Worry Seed

### Wachu

- **Tier:** Reg B LC
- **Types:** Electric / Flying
- **Abilities:** Wind Energy / Polarity (H)
- **Base Stats:** HP 35 / Atk 40 / Def 25 / SpA 53 / SpD 37 / Spe 68 (**BST 258**)
- **Weight:** 2.8 kg
- **Evolves into:** Kilowachu
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 72
- **Physical (25):** Acrobatics, Aerial Ace, Body Slam, Brave Bird, Dual Wingbeat, Endeavor, Facade, Fake Out, Flail, Fling, Fly, Nuzzle, Peck, Play Rough, Pluck, Present, Quick Attack, Reversal, Spark, Take Down, Thunder Punch, Trailblaze, U-turn, Volt Tackle, Wild Charge
- **Special (19):** Air Cutter, Air Slash, Charge Beam, Disarming Voice, Discharge, Electro Ball, Electroweb, Grass Knot, Hurricane, Spit Up, Surf, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Uproar, Volt Switch, Weather Ball
- **Status (28):** Agility, Charge, Charm, Eerie Impulse, Electric Terrain, Encore, Endure, Feather Dance, Growl, Helping Hand, Light Screen, Nasty Plot, Play Nice, Protect, Rain Dance, Reflect, Rest, Roost, Sleep Talk, Stockpile, Substitute, Swallow, Sweet Kiss, Tail Whip, Tailwind, Thunder Wave, Tickle, Wish

### Bergtoddle

- **Tier:** Reg C LC
- **Types:** Ice
- **Abilities:** Glacier / Ice Age / Snow Problem (H)
- **Base Stats:** HP 101 / Atk 68 / Def 65 / SpA 31 / SpD 37 / Spe 35 (**BST 337**)
- **Weight:** 72.3 kg
- **Evolves into:** Avatitan-Hisui
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 61
- **Physical (30):** Avalanche, Bite, Body Press, Body Slam, Bounce, Bulldoze, Crunch, Double-Edge, Earthquake, Facade, Flail, Gyro Ball, Heavy Slam, High Horsepower, Ice Fang, Ice Shard, Ice Spinner, Icicle Crash, Icicle Spear, Knock Off, Liquidation, Play Rough, Rapid Spin, Rock Slide, Rock Tomb, Stomping Tantrum, Stone Edge, Superpower, Tackle, Take Down
- **Special (11):** Blizzard, Chilling Water, Echoed Voice, Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Powder Snow, Tera Blast, Water Pulse
- **Status (20):** Amnesia, Aurora Veil, Belly Drum, Charm, Curse, Endure, Entrainment, Growl, Harden, Helping Hand, Iron Defense, Mist, Protect, Rain Dance, Recover, Rest, Sleep Talk, Snowscape, Substitute, Yawn

### Chonkee

- **Tier:** Reg C LC
- **Types:** Normal
- **Abilities:** Aroma Veil / Stress Eating / Afatpability (H)
- **Base Stats:** HP 55 / Atk 50 / Def 45 / SpA 40 / SpD 55 / Spe 45 (**BST 290**)
- **Weight:** 8.4 kg
- **Evolves into:** Oinkeon-F
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (23):** Bite, Body Slam, Bulldoze, Bullet Seed, Covet, Dig, Double Kick, Double-Edge, Endeavor, Facade, Flail, Headbutt, Iron Head, Last Resort, Play Rough, Quick Attack, Seed Bomb, Super Fang, Tackle, Take Down, Thief, Trailblaze, Zen Headbutt
- **Special (14):** Alluring Voice, Chilling Water, Disarming Voice, Echoed Voice, Hyper Voice, Mud Shot, Mud-Slap, Shadow Ball, Spit Up, Stored Power, Swift, Tera Blast, Uproar, Weather Ball
- **Status (27):** Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Copycat, Curse, Detect, Endure, Fake Tears, Growl, Helping Hand, Protect, Rain Dance, Rest, Roar, Sand Attack, Sleep Talk, Stockpile, Stuff Cheeks, Substitute, Sunny Day, Swallow, Tail Whip, Tickle, Wish, Work Up, Yawn

### Cottover

- **Tier:** Reg C LC
- **Types:** Grass / Fairy
- **Abilities:** Drought / Humorless (H)
- **Base Stats:** HP 55 / Atk 45 / Def 55 / SpA 55 / SpD 55 / Spe 55 (**BST 320**)
- **Weight:** 25.6 kg
- **Evolves into:** Abomascott
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 71
- **Physical (19):** Avalanche, Beat Up, Body Slam, Bullet Seed, Double-Edge, Endeavor, Facade, Grassy Glide, Ice Punch, Ice Shard, Ice Spinner, Icicle Spear, Leafage, Razor Leaf, Seed Bomb, Stomp, Take Down, Trailblaze, Wood Hammer
- **Special (21):** Absorb, Blizzard, Chilling Water, Dazzling Gleam, Energy Ball, Fairy Wind, Giga Drain, Grass Knot, Ice Beam, Icy Wind, Leaf Storm, Magical Leaf, Mega Drain, Mud-Slap, Powder Snow, Sheer Cold, Solar Beam, Swift, Tera Blast, Water Pulse, Weather Ball
- **Status (31):** Charm, Cotton Guard, Cotton Spore, Curse, Encore, Endure, Fake Tears, Grassy Terrain, Growth, Helping Hand, Ingrain, Leech Seed, Leer, Memento, Mist, Misty Terrain, Poison Powder, Protect, Rain Dance, Rest, Sleep Talk, Snowscape, Stun Spore, Substitute, Sunny Day, Swagger, Switcheroo, Swords Dance, Taunt, Tickle, Worry Seed

### Cranidlett

- **Tier:** Reg C LC
- **Types:** Rock / Ground
- **Abilities:** Tectonic Power / Dino Might (H)
- **Base Stats:** HP 38 / Atk 90 / Def 32 / SpA 32 / SpD 37 / Spe 76 (**BST 305**)
- **Weight:** 16.2 kg
- **Evolves into:** Ramptrio
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (40):** Assurance, Astonish, Body Slam, Bulldoze, Crunch, Dig, Double-Edge, Earthquake, Endeavor, Facade, Fire Punch, Fissure, Fling, Foul Play, Hammer Arm, Head Smash, Headbutt, Iron Head, Reversal, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scratch, Shadow Claw, Slam, Slash, Smack Down, Stomp, Stomping Tantrum, Stone Edge, Sucker Punch, Take Down, Thief, Thrash, Throat Chop, Thunder Punch, Trailblaze, Zen Headbutt
- **Special (16):** Ancient Power, Blizzard, Dragon Pulse, Earth Power, Final Gambit, Fire Blast, Flamethrower, Ice Beam, Mud Shot, Mud-Slap, Scorching Sands, Sludge Bomb, Tera Blast, Thunder, Thunderbolt, Uproar
- **Status (25):** Agility, Charm, Curse, Dragon Cheer, Endure, Focus Energy, Growl, Helping Hand, Hone Claws, Leer, Memento, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Screech, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swords Dance, Whirlwind

### Cubodile

- **Tier:** Reg C LC
- **Types:** Ice / Water
- **Abilities:** Polar Power / Frightened Cub (H)
- **Base Stats:** HP 52 / Atk 69 / Def 52 / SpA 52 / SpD 44 / Spe 41 (**BST 310**)
- **Weight:** 9 kg
- **Evolves into:** Bearligatr
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 88
- **Physical (43):** Aerial Ace, Aqua Jet, Aqua Tail, Avalanche, Bite, Body Press, Body Slam, Breaking Swipe, Brick Break, Bulldoze, Counter, Crunch, Dig, Double-Edge, Dragon Claw, Endeavor, Facade, Flail, Fling, Flip Turn, Focus Punch, Fury Swipes, Heavy Slam, Ice Fang, Ice Punch, Icicle Spear, Liquidation, Low Kick, Metal Claw, Night Slash, Play Rough, Rock Slide, Rock Tomb, Scratch, Shadow Claw, Slash, Superpower, Take Down, Thief, Thrash, Trailblaze, Waterfall, X-Scissor
- **Special (22):** Ancient Power, Blizzard, Brine, Chilling Water, Frost Breath, Grass Knot, Hydro Pump, Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Muddy Water, Powder Snow, Sheer Cold, Snarl, Surf, Tera Blast, Uproar, Water Gun, Water Pledge, Water Pulse, Whirlpool
- **Status (23):** Block, Charm, Curse, Dragon Dance, Encore, Endure, Fake Tears, Flatter, Growl, Leer, Play Nice, Protect, Rain Dance, Rest, Scary Face, Screech, Sleep Talk, Snowscape, Spite, Substitute, Swords Dance, Taunt, Yawn

### Eebas

- **Tier:** Reg C LC
- **Types:** Normal / Water
- **Abilities:** Swift Swim / Goldfish Brain / Overprepared (H)
- **Base Stats:** HP 37 / Atk 35 / Def 35 / SpA 27 / SpD 60 / Spe 67 (**BST 261**)
- **Weight:** 7 kg
- **Evolves into:** Umbrelotic
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 64
- **Physical (15):** Bite, Body Slam, Covet, Dig, Double Kick, Double-Edge, Facade, Flail, Last Resort, Quick Attack, Scale Shot, Tackle, Take Down, Trailblaze, Waterfall
- **Special (20):** Alluring Voice, Blizzard, Chilling Water, Dragon Breath, Dragon Pulse, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Mud-Slap, Muddy Water, Shadow Ball, Stored Power, Surf, Swift, Tera Blast, Water Pulse, Weather Ball, Whirlpool
- **Status (29):** Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Confuse Ray, Copycat, Curse, Detect, Endure, Fake Tears, Growl, Haze, Helping Hand, Hypnosis, Light Screen, Mist, Protect, Rain Dance, Rest, Roar, Sand Attack, Sleep Talk, Splash, Substitute, Sunny Day, Tail Whip, Tickle, Wish, Yawn

### Eedudee

- **Tier:** Reg C LC
- **Types:** Normal / Ground
- **Abilities:** Rockability / Sturdy / Pocket Sand (H)
- **Base Stats:** HP 47 / Atk 67 / Def 75 / SpA 37 / SpD 47 / Spe 37 (**BST 310**)
- **Weight:** 13.3 kg
- **Evolves into:** Goleaf
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 79
- **Physical (35):** Bite, Body Slam, Brick Break, Bulldoze, Covet, Dig, Double Kick, Double-Edge, Dynamic Punch, Earthquake, Explosion, Facade, Fire Punch, Flail, Fling, Focus Punch, Gyro Ball, Hammer Arm, High Horsepower, Last Resort, Mega Punch, Quick Attack, Rock Blast, Rock Slide, Rock Throw, Rock Tomb, Rollout, Self-Destruct, Smack Down, Stomping Tantrum, Stone Edge, Tackle, Take Down, Thunder Punch, Trailblaze
- **Special (12):** Alluring Voice, Earth Power, Fire Blast, Flamethrower, Hyper Voice, Mud Shot, Mud-Slap, Shadow Ball, Stored Power, Swift, Tera Blast, Weather Ball
- **Status (32):** Baby-Doll Eyes, Baton Pass, Block, Calm Mind, Charm, Copycat, Curse, Defense Curl, Detect, Endure, Fake Tears, Growl, Helping Hand, Iron Defense, Metronome, Protect, Rain Dance, Rest, Roar, Rock Polish, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Tail Whip, Tickle, Wide Guard, Wish, Yawn

### Nymbuizel

- **Tier:** Reg C LC
- **Types:** Water / Bug
- **Abilities:** Wet Bugs / Tinted Veil (H)
- **Base Stats:** HP 44 / Atk 55 / Def 37 / SpA 40 / SpD 27 / Spe 65 (**BST 268**)
- **Weight:** 15.3 kg
- **Evolves into:** Floakix
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 74
- **Physical (42):** Aqua Jet, Aqua Tail, Assurance, Astonish, Bite, Brick Break, Bug Bite, Counter, Crunch, Dig, Double Hit, Double Kick, Facade, Feint, First Impression, Fling, Flip Turn, Focus Punch, Fury Cutter, Fury Swipes, Headbutt, Ice Fang, Ice Punch, Ice Spinner, Leech Life, Liquidation, Low Kick, Low Sweep, Pounce, Quick Attack, Rock Tomb, Skitter Smack, Slash, Sucker Punch, Tackle, Take Down, Thief, Trailblaze, U-turn, Waterfall, Wave Crash, X-Scissor
- **Special (14):** Blizzard, Bug Buzz, Chilling Water, Hydro Pump, Ice Beam, Icy Wind, Mud-Slap, Struggle Bug, Surf, Swift, Tera Blast, Water Gun, Water Pulse, Whirlpool
- **Status (18):** Agility, Aqua Ring, Baton Pass, Bulk Up, Endure, Growl, Helping Hand, Leer, Protect, Rain Dance, Rest, Roar, Screech, Sleep Talk, Soak, Substitute, Sunny Day, Taunt

### Shellee

- **Tier:** Reg C LC
- **Types:** Normal / Water
- **Abilities:** Sticky Hold / Nudibranch / Sand Scatter (H)
- **Base Stats:** HP 65 / Atk 55 / Def 50 / SpA 55 / SpD 65 / Spe 45 (**BST 335**)
- **Weight:** 6.4 kg
- **Evolves into:** Sylveodon
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 81
- **Physical (21):** Bite, Body Slam, Bulldoze, Counter, Covet, Dig, Double Kick, Double-Edge, Facade, Flail, Last Resort, Liquidation, Quick Attack, Rock Slide, Rock Tomb, Skitter Smack, Stone Edge, Tackle, Take Down, Trailblaze, Waterfall
- **Special (25):** Alluring Voice, Ancient Power, Blizzard, Chilling Water, Clear Smog, Earth Power, Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Mirror Coat, Mud Shot, Mud-Slap, Muddy Water, Shadow Ball, Sludge, Spit Up, Stored Power, Surf, Swift, Tera Blast, Water Gun, Water Pulse, Weather Ball, Whirlpool
- **Status (35):** Acid Armor, Amnesia, Baby-Doll Eyes, Baton Pass, Calm Mind, Charm, Copycat, Curse, Detect, Endure, Fake Tears, Growl, Harden, Helping Hand, Memento, Mist, Pain Split, Protect, Rain Dance, Recover, Rest, Roar, Sand Attack, Sandstorm, Sleep Talk, Snowscape, Stealth Rock, Stockpile, Substitute, Sunny Day, Swallow, Tail Whip, Tickle, Wish, Yawn

### Tarounzor

- **Tier:** Reg C LC
- **Types:** Steel / Bug
- **Abilities:** Aerial Force / Somnoproof (H)
- **Base Stats:** HP 46 / Atk 32 / Def 65 / SpA 26 / SpD 63 / Spe 21 (**BST 253**)
- **Weight:** 32.3 kg
- **Evolves into:** Spidozong
- **Existing Sample Sets:** 0

- **Total Listed Moves:** 89
- **Physical (37):** Assurance, Body Slam, Bug Bite, Bulldoze, Bullet Seed, Circle Throw, Counter, Earthquake, Facade, False Swipe, Feint, First Impression, Gyro Ball, Headbutt, Heavy Slam, Ice Spinner, Iron Head, Knock Off, Leech Life, Lunge, Payback, Poison Jab, Pounce, Rock Blast, Rock Slide, Rock Tomb, Shadow Claw, Skitter Smack, Stomping Tantrum, Sucker Punch, Tackle, Take Down, Thief, Throat Chop, Trailblaze, X-Scissor, Zen Headbutt
- **Special (19):** Bug Buzz, Charge Beam, Confusion, Expanding Force, Extrasensory, Flash Cannon, Future Sight, Giga Drain, Grass Knot, Hex, Power Gem, Psychic, Psyshock, Shadow Ball, Solar Beam, Steel Beam, Stored Power, Struggle Bug, Tera Blast
- **Status (33):** Block, Calm Mind, Confuse Ray, Endure, Gastro Acid, Gravity, Helping Hand, Hypnosis, Imprison, Iron Defense, Light Screen, Memento, Metal Sound, Protect, Psych Up, Psychic Terrain, Rain Dance, Recycle, Reflect, Rest, Safeguard, Sandstorm, Skill Swap, Sleep Talk, Spikes, Stealth Rock, Sticky Web, String Shot, Substitute, Sunny Day, Toxic Spikes, Trick, Trick Room

## 7. Sample Sets Status (33/189 Entries Covered, 60 Total Sets)

### Legal Non-Mega / Non-Battle-Only Species Currently Missing Sample Sets (156)

- **Armarizor** (Reg A, Fire/Steel, Pyrotechnic / Light Armor (H), Spe 70)
- **Bravitry** (Reg A, Normal/Dark, Sirocco / Sun Bathe / Combative (H), Spe 90)
- **Ceruleavor** (Reg A, Fire/Rock, Heatblade / Strong Armor (H), Spe 85)
- **Cryomagius** (Reg A, Ice/Ghost, Levitate, Spe 105)
- **Empozing-Galar** (Reg A, Water/Fairy, Magic Surge / Neutral Match (H), Spe 60)
- **Exeggoliva-Alola** (Reg A, Grass/Dragon, Grassy Surge / Harvest (H), Spe 42)
- **Frosmivire** (Reg A, Bug/Electric, Electric Dust / Vital Scales (H), Spe 80)
- **Galvillon** (Reg A, Electric/Flying, Friendly Looks / Freaky Eyes / Dusty Bugs (H), Spe 100)
- **Garganacoal** (Reg A, Rock, Saltwater Sauna / Obsidian Body / Sturdy Fire (H), Spe 32)
- **Genglizar** (Reg A, Ghost/Dragon, Revitalize, Spe 126)
- **Gholdentales** (Reg A, Steel/Fire, Smelting, Spe 93)
- **Glacetales-Alola** (Reg A, Ice/Fairy, Snow Cloak / Cryowarning (H), Spe 107)
- **Hattelure** (Reg A, Ghost/Fairy, Eerie Flames / Guards Up / Healing Burns (H), Spe 62)
- **Haxocross** (Reg A, Dragon/Bug, Pestilence / Breaking Character / Unsettling (H), Spe 91)
- **Honchkario** (Reg A, Steel/Dark, Restless Speed / Hyperfocus / Hero Ego (H), Spe 90)
- **Indeechu-F-Alola** (Reg A, Electric/Psychic, Electric Surge, Spe 100)
- **Kingturne** (Reg A, Dark/Dragon, Hydrophilic / Desert Shot (H), Spe 85)
- **Krookorott-Hisui** (Reg A, Dark/Water, Sea Monster / Blade Edge (H), Spe 90)
- **Laprossand** (Reg A, Water/Ground, Clumping Up / Dissolution (H), Spe 50)
- **Luxraptor** (Reg A, Electric/Flying, Underestimate / Migrate (H), Spe 85)
- **Lycanros-Dusk-Paldea-Combat** (Reg A, Rock/Fighting, Obliterate, Spe 105)
- **Lycanros-Midnight-Paldea-Blaze** (Reg A, Rock/Fire, Dominate / Night Snack / Rustle Rage (H), Spe 91)
- **Mausaiai** (Reg A, Normal/Poison, Friendly Prank / Berry Diet / Toxicologist (H), Spe 110)
- **Mausaiai-Four** (Reg A, Normal/Poison, Friendly Prank / Berry Diet / Toxicologist (H), Spe 110)
- **Megaflor** (Reg A, Fairy/Grass, Overbloom / Teamwork (H), Spe 77)
- **Meowsdra-F** (Reg A, Psychic/Dragon, Root Snap / Hydrovision / Goo-Getter (H), Spe 92)
- **Meowsdra-Hisui** (Reg A, Psychic/Steel, Sly Slime / Sappy Jest / Knight's Eye (H), Spe 82)
- **Miensphlosion-Hisui** (Reg A, Fire/Fighting, Down In Flames / From Ashes (H), Spe 104)
- **Oinksler** (Reg A, Normal/Fighting, Smelly Touch / Berry Feast / Thick Pressure (H), Spe 102)
- **Pincunguss** (Reg A, Electric/Grass, Jolt Spores / Respark (H), Spe 22)
- **Porynoir-Z** (Reg A, Normal/Ghost, Night Vision / Malware (H), Spe 67)
- **Quaquadueye-Hisui** (Reg A, Water/Fighting, Kelp Power / Prideful (H), Spe 83)
- **Revarantis** (Reg A, Poison/Grass, Leaf Coat / Unfiltered (H), Spe 67)
- **Sabliados** (Reg A, Ghost/Poison, Telescopic Sight / Slow Bugs / Nightly Jokes (H), Spe 45)
- **Sandslash-Crossbreed** (Reg A, Ground/Ice, Tundra Veil / Tundra Rush (H), Spe 65)
- **Scrafdent** (Reg A, Normal/Fighting, Scavenge / Hunger Fate (H), Spe 39)
- **Serpeblim** (Reg A, Grass/Ghost, Germinate / Sacrifice (H), Spe 105)
- **Slowzone-Galar** (Reg A, Poison/Electric, Surgeon Eye / Neutral Polarity / Tough Brains (H), Spe 45)
- **Spiritzer** (Reg A, Dark/Water, Hydrostatic Pressure, Spe 47)
- **Torklod** (Reg A, Fire/Poison, Smoke Absorb / Solar Radiation / Daft Shield (H), Spe 20)
- **Toxtricorio** (Reg A, Flying/Electric, Parroting, Spe 104)
- **Toxtricorio-Amped-Baile** (Reg A, Fire/Electric, Parroting, Spe 104)
- **Toxtricorio-Amped-Pau** (Reg A, Psychic/Electric, Parroting, Spe 104)
- **Toxtricorio-Amped-Sensu** (Reg A, Ghost/Electric, Parroting, Spe 104)
- **Toxtricorio-Low-Key-Baile** (Reg A, Fire/Poison, Parroting, Spe 104)
- **Toxtricorio-Low-Key-Pau** (Reg A, Psychic/Poison, Parroting, Spe 104)
- **Toxtricorio-Low-Key-Pom-Pom** (Reg A, Electric/Poison, Parroting, Spe 104)
- **Toxtricorio-Low-Key-Sensu** (Reg A, Ghost/Poison, Parroting, Spe 104)
- **Tropisdale** (Reg A, Flying/Ground, Growing Grass / Healthy Lunch / Inner Power (H), Spe 43)
- **Venuvolt** (Reg A, Poison/Bug, Sunlit Flight, Spe 61)
- **Victreevile** (Reg A, Grass/Poison, Quick Delivery / Fast Venom (H), Spe 80)
- **Wigglylurk** (Reg A, Fairy/Ghost, All-Seeing / Tuff Claws / Malfunction (H), Spe 50)
- **Wyrdguru** (Reg A, Normal/Psychic, Incorporate / Item Meddler / Mind Align (H), Spe 62)
- **Yanroar** (Reg A, Bug/Fire, Move Mastery / Item Lockdown / Speedy (H), Spe 100)
- **Bellicram** (Reg B, Water/Electric, Phalacrocoracimorphosis, Spe 65)
- **Bellotcha-Masterpiece** (Reg B, Grass/Ghost, Tea Party Host / Summer Heat (H), Spe 60)
- **Brute Bink** (Reg B, Dark/Fairy, Protolithos, Spe 53)
- **Glider Wing** (Reg B, Bug/Ground, Prototoxin, Spe 89)
- **Inteledoom** (Reg B, Water/Fire, Boiling Spot / Juicy Aim (H), Spe 117)
- **Iron Bramble** (Reg B, Ground/Ghost, Wind Drive, Spe 100)
- **Iron Fly** (Reg B, Rock/Ground, Air Drive, Spe 102)
- **Iron Fox** (Reg B, Ice/Fire, Magic Drive, Spe 120)
- **Iron Onigiri** (Reg B, Dark/Water, Jelly-Filled Drive, Spe 108)
- **Iron Onigiri-Droopy** (Reg B, Dark/Water, Jelly-Filled Drive, Spe 108)
- **Iron Onigiri-Stretchy** (Reg B, Dark/Water, Jelly-Filled Drive, Spe 108)
- **Moon Knight** (Reg B, Dragon/Steel, Protorefraction, Spe 103)
- **Sandy Apes** (Reg B, Ground/Fighting, Protopyre, Spe 115)
- **Scream Buzz** (Reg B, Fairy/Dark, Protoavian, Spe 105)
- **Skelenine** (Reg B, Fire, Inflame / Litnitwit (H), Spe 80)
- **Abomascott** (Reg C, Grass/Fairy, Drought / Humourless (H), Spe 106)
- **Annihisprit** (Reg C, Psychic/Ghost, Fight and Flight, Spe 85)
- **Avatitan-Hisui** (Reg C, Rock/Ice, Glacier / Frostbite / Abominable (H), Spe 70)
- **Bearligatr** (Reg C, Ice/Water, Polar Power / Marine Menace (H), Spe 80)
- **Chi-Ken** (Reg C, Dark/Fire, Poultry of Ruin, Spe 100)
- **Cruelus-Therian** (Reg C, Flying/Poison, Healthy Drink, Spe 110)
- **Floakix** (Reg C, Water/Bug, Wet Bugs / Tinted Veil (H), Spe 115)
- **Illuminun** (Reg C, Bug/Electric, Slapstick / Negative Awareness (H), Spe 105)
- **Klefikyu** (Reg C, Ghost/Fairy, Torsion, Spe 85)
- **Miniklaw** (Reg C, Rock/Flying, Anger Shield, Spe 130)
- **Miniklaw-Meteor** (Reg C, Rock/Flying, Anger Shield, Spe 70)
- **Ogereena** (Reg C, Grass, Royal Guard, Spe 110)
- **Ogereena-Cornerstone** (Reg C, Grass/Rock, Sturdy, Spe 110)
- **Oinkeon-F** (Reg C, Normal/Fire, Smell The Courage / Feeding Frenzy (H), Spe 65)
- **Overfez** (Reg C, Poison/Dark, Hydrotechnic / Venom Glare (H), Spe 93)
- **Ramptrio** (Reg C, Rock/Ground, Tectonic Power / Dino Might (H), Spe 101)
- **Spidozong** (Reg C, Steel/Bug, Aerial Force / Somnoproof (H), Spe 34)
- **Volbeasle** (Reg C, Bug/Electric, Comedy Central / Brilliant Bugs (H), Spe 90)
- **Wo-Namorus-Therian** (Reg C, Flying/Dark, Love of Ruin, Spe 58)
- **Charjasaur** (Reg A NFE, Poison/Bug, Solar Panel, Spe 48)
- **Clepplin** (Reg A NFE, Fairy/Dragon, Supercharming Syrup / Magic Sticks / Lunch With Friends (H), Spe 37)
- **Floeleef** (Reg A NFE, Fairy/Grass, Overbloom / Teamwork (H), Spe 56)
- **Gloopinbell** (Reg A NFE, Grass/Poison, Quick Delivery / Durian Breath (H), Spe 47)
- **Hattlamp** (Reg A NFE, Ghost/Psychic, Eerie Flames / Guards Up / Healing Burns (H), Spe 47)
- **Kolstack** (Reg A NFE, Rock, Saltwater Sauna / Obsidian Body / Sturdy Fire (H), Spe 42)
- **Krokowott** (Reg A NFE, Dark/Water, Sea Monster / Armor Confidence (H), Spe 67)
- **Luxravia** (Reg A NFE, Electric/Flying, Underestimate / Migrate (H), Spe 70)
- **Poryclops2** (Reg A NFE, Normal/Ghost, Visual Learner / Malware (H), Spe 42)
- **Pupadin** (Reg A NFE, Rock/Grass, Green Thumbs, Spe 54)
- **Quaxtrix** (Reg A NFE, Water/Flying, Kelp Power / Long Moxie (H), Spe 58)
- **Rhyring** (Reg A NFE, Ground/Normal, Careless / Rock Feet / Shock Horror (H), Spe 47)
- **Torrapig** (Reg A NFE, Fire, Inflame / Fat Cat (H), Spe 72)
- **Cacsea** (Reg A LC, Grass/Water, Hydrophilic / Desert Shot (H), Spe 55)
- **Chikobébé** (Reg A LC, Fairy/Grass, Overbloom / Teamwork (H), Spe 43)
- **Clefflin** (Reg A LC, Fairy/Dragon, Cute Fruit / Magicproof / Lunch With Friends (H), Spe 17)
- **Cyndafoo** (Reg A LC, Fire/Fighting, Down In Flames / Rekindle (H), Spe 65)
- **Dewpidink** (Reg A LC, Water/Steel, Bubble Burster / Own Tides (H), Spe 42)
- **Eevulp-Alola** (Reg A LC, Normal/Ice, Weather Preview / Snow Layers (H), Spe 60)
- **Floppip** (Reg A LC, Psychic/Flying, Guards Up / Safe Entry / Speed Demon (H), Spe 62)
- **Gimmipix** (Reg A LC, Ghost/Fire, Ghoul Fire, Spe 37)
- **Gimmipix-Roaming** (Reg A LC, Ghost/Fire, Speedy Fire, Spe 75)
- **Goopurr** (Reg A LC, Psychic/Dragon, Root Snap / Hydrovision / Goo With The Flow (H), Spe 54)
- **Grubbasaur** (Reg A LC, Poison/Bug, Summer Bugs, Spe 45)
- **Igglylett** (Reg A LC, Fairy/Ghost, Unfriend Guard / Tuff Claws / Malfunction (H), Spe 25)
- **Jolterbug** (Reg A LC, Electric/Bug, Friendly Looks / Freaky Eyes / Dusty Bugs (H), Spe 51)
- **Larvipin** (Reg A LC, Rock/Grass, Overguts / Bullet Veil (H), Spe 39)
- **Litenna** (Reg A LC, Ghost/Psychic, Eerie Flames / Guards Up / Healing Burns (H), Spe 29)
- **Litpig** (Reg A LC, Fire, Inflame / Fat Cat (H), Spe 57)
- **Nacoly** (Reg A LC, Rock, Saltwater Sauna / Rough Body / Sturdy Fire (H), Spe 27)
- **Oddbell** (Reg A LC, Grass/Poison, Quick Delivery / Sun Away (H), Spe 35)
- **Pipoffing** (Reg A LC, Water/Poison, Murky Water / Neutral Match (H), Spe 37)
- **Polihoot** (Reg A LC, Water/Flying, Dive Goggles / High Energy / Keen Swim (H), Spe 70)
- **Poryskull** (Reg A LC, Normal/Ghost, Visual Learner / Malware (H), Spe 32)
- **Quaxlet** (Reg A LC, Water/Flying, Kelp Power / Long Moxie (H), Spe 46)
- **Rhyhursa** (Reg A LC, Ground/Normal, Gangly / Rock Feet / Zappy Sap (H), Spe 32)
- **Riokrow** (Reg A LC, Fighting/Dark, Restless Speed / Hyperfocus / Prankster (H), Spe 88)
- **Ruffdot** (Reg A LC, Grass/Normal, Sheer Bird / Sun Bathe / Robin (H), Spe 45)
- **Salanbat** (Reg A LC, Flying/Poison, Deep Toxin / Clueless (H), Spe 66)
- **Sandshrew-Crossbreed** (Reg A LC, Ground/Ice, Tundra Veil / Tundra Rush (H), Spe 40)
- **Sandwott** (Reg A LC, Dark/Water, Sea Monster / Armor Confidence (H), Spe 55)
- **Scythadet** (Reg A LC, Fire/Flying, Blaze / Fast Flame (H), Spe 70)
- **Shinly** (Reg A LC, Electric/Flying, Underestimate / Brave Look (H), Spe 52)
- **Skwoggy** (Reg A LC, Normal/Fighting, Scavenge / Hunger Fate (H), Spe 36)
- **Slowmite-Galar** (Reg A LC, Psychic/Electric, Surgeon Eye / Iron Diet / Tough Brains (H), Spe 31)
- **Smolicute** (Reg A LC, Grass, Dawn Riser / Harvest (H), Spe 35)
- **Snid** (Reg A LC, Bug/Electric, Static Dust / Vital Scales (H), Spe 57)
- **Sniloon** (Reg A LC, Grass/Ghost, Germinate / Sacrifice (H), Spe 66)
- **Snonk-Hisui** (Reg A LC, Normal/Fighting, Aroma Tricks / Hungry Eyes / Inner Fat (H), Spe 75)
- **Tandoodle** (Reg A LC, Normal/Poison, Hit and Run / Pick Tempo / More Burdens (H), Spe 75)
- **Varantis** (Reg A LC, Steel/Grass, Leaf Coat / Quickstart (H), Spe 41)
- **Yanleo** (Reg A LC, Bug/Fire, Rival Group / Item Lockdown / Speedy (H), Spe 83)
- **Fuecolithe** (Reg B LC, Fire, Inflame / Litnitwit (H), Spe 48)
- **Poltchaddish** (Reg B LC, Grass/Ghost, Tea Party Host / Summer Heat (H), Spe 40)
- **Poltchaddish-Artisan** (Reg B LC, Grass/Ghost, Tea Party Host / Summer Heat (H), Spe 40)
- **Sobbhound** (Reg B LC, Water/Fire, Boiling Spot / Juicy Aim (H), Spe 67)
- **Treemmet** (Reg B LC, Grass/Rock, Poison Ivy / Off-Scale (H), Spe 65)
- **Wachu** (Reg B LC, Electric/Flying, Wind Energy / Polarity (H), Spe 68)
- **Bergtoddle** (Reg C LC, Ice, Glacier / Ice Age / Snow Problem (H), Spe 35)
- **Chonkee** (Reg C LC, Normal, Aroma Veil / Stress Eating / Afatpability (H), Spe 45)
- **Cottover** (Reg C LC, Grass/Fairy, Drought / Humorless (H), Spe 55)
- **Cranidlett** (Reg C LC, Rock/Ground, Tectonic Power / Dino Might (H), Spe 76)
- **Cubodile** (Reg C LC, Ice/Water, Polar Power / Frightened Cub (H), Spe 41)
- **Eebas** (Reg C LC, Normal/Water, Swift Swim / Goldfish Brain / Overprepared (H), Spe 67)
- **Eedudee** (Reg C LC, Normal/Ground, Rockability / Sturdy / Pocket Sand (H), Spe 37)
- **Nymbuizel** (Reg C LC, Water/Bug, Wet Bugs / Tinted Veil (H), Spe 65)
- **Shellee** (Reg C LC, Normal/Water, Sticky Hold / Nudibranch / Sand Scatter (H), Spe 45)
- **Tarounzor** (Reg C LC, Steel/Bug, Aerial Force / Somnoproof (H), Spe 21)

### Existing Sample Sets (60 Sets Across 33 Species)

```text
# Araquaton — Sample #2 @ Clear Amulet
Araquaton @ Clear Amulet
Ability: Bubble Burster
Level: 50
EVs: 220 HP / 220 Atk / 4 Def / 4 SpD / 60 Spe
Adamant Nature
- Fake Out
- Liquidation
- Gigaton Hammer
- Protect

# Fablapple — Sample #8 @ Sitrus Berry
Fablapple @ Sitrus Berry
Ability: Recollect
Level: 50
EVs: 252 HP / 4 Def / 100 SpA / 148 SpD / 4 Spe
Modest Nature
IVs: 0 Atk
- Moonblast
- Draco Meteor
- Follow Me
- Protect

# Incineboar — Sample #1 @ Sitrus Berry
Incineboar @ Sitrus Berry
Ability: Inflame
Level: 50
EVs: 236 HP / 36 Atk / 36 Def / 156 SpD / 44 Spe
Adamant Nature
- Fake Out
- Knock Off
- Will-O-Wisp
- Parting Shot

# Incineboar — Sample #2 @ Chople Berry
Incineboar @ Chople Berry
Ability: Inflame
Level: 50
EVs: 244 HP / 4 Atk / 124 Def / 116 SpD / 20 Spe
Careful Nature
- Fake Out
- Flare Blitz
- Coaching
- Parting Shot

# Incineboar — Sample #3 @ Sitrus Berry
Incineboar @ Sitrus Berry
Ability: Inflame
Level: 50
EVs: 252 HP / 36 Atk / 52 Def / 156 SpD / 12 Spe
Adamant Nature
- Fake Out
- Knock Off
- Will-O-Wisp
- Parting Shot

# Incineboar — Sample #4 @ Safety Goggles
Incineboar @ Safety Goggles
Ability: Inflame
Level: 50
EVs: 236 HP / 4 Atk / 76 Def / 156 SpD / 36 Spe
Careful Nature
- Fake Out
- Flare Blitz
- Knock Off
- Parting Shot

# Incineboar — Sample #5 @ Safety Goggles
Incineboar @ Safety Goggles
Ability: Inflame
Level: 50
EVs: 252 HP / 36 Atk / 68 Def / 108 SpD / 44 Spe
Adamant Nature
- Fake Out
- Flare Blitz
- Knock Off
- Parting Shot

# Incineboar — Sample #7 @ Assault Vest
Incineboar @ Assault Vest
Ability: Inflame
Level: 50
EVs: 236 HP / 36 Atk / 36 Def / 156 SpD / 44 Spe
Adamant Nature
- Fake Out
- Flare Blitz
- Knock Off
- U-turn

# Jumpathra — Sample #10 @ Covert Cloak
Jumpathra @ Covert Cloak
Ability: Speed Demon
Level: 50
EVs: 244 HP / 12 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Tailwind
- Rage Powder
- Sleep Powder
- Lumina Crash

# Lycanros-Midday-Paldea-Aqua — Sample #6 @ Focus Sash
Lycanros-Midday-Paldea-Aqua @ Focus Sash
Ability: Oasis Lunch
Level: 50
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Wave Crash
- Rock Slide
- Close Combat
- Protect

# Noctoed — Sample #3 @ Focus Sash
Noctoed @ Focus Sash
Ability: Stormy Sight
Level: 50
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
IVs: 0 Atk
- Hurricane
- Weather Ball
- Tailwind
- Protect

# Rhyperluna — Sample #2 @ Flame Orb
Rhyperluna @ Flame Orb
Ability: Careless
Level: 50
EVs: 252 HP / 252 Atk / 4 SpD
Brave Nature
IVs: 0 Spe
- Facade
- Headlong Rush
- Substitute
- Protect

# Rhyperluna — Sample #4 @ Flame Orb
Rhyperluna @ Flame Orb
Ability: Careless
Level: 50
EVs: 140 HP / 236 Atk / 4 Def / 124 SpD / 4 Spe
Adamant Nature
- Facade
- Headlong Rush
- Earthquake
- Protect

# Salazzern — Sample #7 @ Covert Cloak
Salazzern @ Covert Cloak
Ability: Clueless
Level: 50
EVs: 252 HP / 4 Def / 252 Spe
Timid Nature
IVs: 0 Atk
- Sludge Bomb
- Super Fang
- Will-O-Wisp
- Tailwind

# Samureedee — Sample #7 @ Choice Scarf
Samureedee @ Choice Scarf
Ability: Armor Surge
Level: 50
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Expanding Force
- Water Pledge
- Icy Wind
- Trick

# Samureedee — Sample #8 @ Focus Sash
Samureedee @ Focus Sash
Ability: Armor Surge
Level: 50
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Expanding Force
- Hydro Pump
- Encore
- Detect

# Tyranaught — Sample #5 @ Assault Vest
Tyranaught @ Assault Vest
Ability: Forbidden Garden
Level: 50
EVs: 188 HP / 204 Atk / 116 Spe
Adamant Nature
- Rock Slide
- Drain Punch
- Knock Off
- Tera Blast

# Tyranaught — Sample #6 @ Rocky Helmet
Tyranaught @ Rocky Helmet
Ability: Sandproof
Level: 50
EVs: 252 HP / 252 Def / 4 SpD
Bold Nature
- Wide Guard
- Body Press
- Knock Off
- Spiky Shield

# Bellotcha — Sample #2 @ Sitrus Berry
Bellotcha @ Sitrus Berry
Ability: Tea Party Host
Level: 50
EVs: 252 HP / 148 Def / 4 SpA / 76 SpD / 28 Spe
Bold Nature
IVs: 0 Atk
- Matcha Gotcha
- Pollen Puff
- Rage Powder
- Trick Room

# Bellotcha — Sample #5 @ Sitrus Berry
Bellotcha @ Sitrus Berry
Ability: Tea Party Host
Level: 50
EVs: 252 HP / 148 Def / 4 SpA / 100 SpD / 4 Spe
Bold Nature
IVs: 0 Atk
- Matcha Gotcha
- Rage Powder
- Sleep Powder
- Trick Room

# Flutter Voir — Sample #1 @ Choice Specs
Flutter Voir @ Choice Specs
Ability: Protoneuron
Level: 50
EVs: 108 HP / 132 Def / 92 SpA / 4 SpD / 172 Spe
Timid Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Psyshock
- Perish Song

# Flutter Voir — Sample #3 @ Booster Energy
Flutter Voir @ Booster Energy
Ability: Protoneuron
Level: 50
EVs: 132 HP / 60 Def / 180 SpA / 4 SpD / 132 Spe
Timid Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Psyshock
- Protect

# Flutter Voir — Sample #4 @ Booster Energy
Flutter Voir @ Booster Energy
Ability: Protoneuron
Level: 50
EVs: 108 HP / 156 Def / 68 SpA / 4 SpD / 172 Spe
Modest Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Psyshock
- Protect

# Flutter Voir — Sample #7 @ Choice Specs
Flutter Voir @ Choice Specs
Ability: Protoneuron
Level: 50
EVs: 108 HP / 92 Def / 132 SpA / 4 SpD / 172 Spe
Timid Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Expanding Force
- Icy Wind

# Flutter Voir — Sample #9 @ Choice Specs
Flutter Voir @ Choice Specs
Ability: Protoneuron
Level: 50
EVs: 116 HP / 84 Def / 132 SpA / 4 SpD / 172 Spe
Timid Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Psyshock
- Perish Song

# Flutter Voir — Sample #10 @ Choice Specs
Flutter Voir @ Choice Specs
Ability: Protoneuron
Level: 50
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Moonblast
- Dazzling Gleam
- Psyshock
- Mystical Fire

# Great Dozo — Sample #9 @ Sitrus Berry
Great Dozo @ Sitrus Berry
Ability: Protodyschronometria
Level: 50
EVs: 228 HP / 28 Atk / 252 SpD
Careful Nature
- Wave Crash
- Body Press
- Yawn
- Protect

# Iron Avian-Hisui — Sample #8 @ Power Herb
Iron Avian-Hisui @ Power Herb
Ability: Jade Drive
Level: 50
EVs: 52 HP / 4 Def / 196 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Fiery Dance
- Expanding Force
- Meteor Beam
- Protect

# Iron Copper — Sample #3 @ Assault Vest
Iron Copper @ Assault Vest
Ability: Heavy Drive
Level: 50
EVs: 76 HP / 156 Atk / 4 Def / 252 SpD / 20 Spe
Adamant Nature
- Fake Out
- Drain Punch
- Heavy Slam
- Ice Punch

# Iron Deciduous — Sample #1 @ Booster Energy
Iron Deciduous @ Booster Energy
Ability: Phantom Drive
Level: 50
EVs: 12 HP / 4 Def / 236 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Shadow Ball
- Aura Sphere
- Coaching
- Protect

# Iron Deciduous — Sample #8 @ Booster Energy
Iron Deciduous @ Booster Energy
Ability: Phantom Drive
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Close Combat
- Spirit Shackle
- Tailwind
- Destiny Bond

# Iron Deciduous — Sample #9 @ Booster Energy
Iron Deciduous @ Booster Energy
Ability: Phantom Drive
Level: 50
EVs: 12 HP / 4 Def / 236 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Shadow Ball
- Aura Sphere
- Coaching
- Protect

# Kilowachu — Sample #5 @ Choice Specs
Kilowachu @ Choice Specs
Ability: Wind Energy
Level: 50
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Thunderbolt
- Air Slash
- Discharge
- Volt Switch

# Sceptimora — Sample #10 @ Power Herb
Sceptimora @ Power Herb
Ability: Off-Scale
Level: 50
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Meteor Beam
- Energy Ball
- Spiky Shield
- Earth Power

# Azurus-Therian — Sample #3 @ Choice Specs
Azurus-Therian @ Choice Specs
Ability: Earth Eater
Level: 50
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Wildbolt Storm
- Volt Switch
- Expanding Force
- Weather Ball

# Azurus-Therian — Sample #6 @ Life Orb
Azurus-Therian @ Life Orb
Ability: Earth Eater
Level: 50
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Thunderbolt
- Psychic
- Dazzling Gleam
- Protect

# Azurus-Therian — Sample #8 @ Life Orb
Azurus-Therian @ Life Orb
Ability: Earth Eater
Level: 50
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
IVs: 0 Atk
- Wildbolt Storm
- Expanding Force
- Volt Switch
- Protect

# Bombirdstone — Sample #6 @ Sitrus Berry
Bombirdstone @ Sitrus Berry
Ability: Soulstone
Level: 50
EVs: 156 HP / 100 Atk / 252 Spe
Adamant Nature
- Last Respects
- Roost
- Rock Slide
- Protect

# Dogicannon — Sample #9 @ Assault Vest
Dogicannon @ Assault Vest
Ability: Brute Bird
Level: 50
EVs: 252 HP / 204 Atk / 4 Def / 44 SpD / 4 Spe
Adamant Nature
- Beak Blast
- Drain Punch
- Gunk Shot
- Knock Off

# Dunce Fire — Sample #2 @ Covert Cloak
Dunce Fire @ Covert Cloak
Ability: Protosynthesis
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Hyper Drill
- Flare Blitz
- Dragon Dance
- Roost

# Excaluza — Sample #5 @ Focus Sash
Excaluza @ Focus Sash
Ability: Sharpshooter
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Iron Head
- Aqua Cutter
- Earthquake
- Protect

# Excaluza — Sample #6 @ Clear Amulet
Excaluza @ Clear Amulet
Ability: Sharpshooter
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Aqua Cutter
- Final Gambit
- Iron Head
- Protect

# Goleaf — Sample #6 @ Normal Gem
Goleaf @ Normal Gem
Ability: Sand Rush
Level: 50
EVs: 252 Atk / 108 Def / 148 Spe
Adamant Nature
- Earthquake
- Leaf Blade
- Swords Dance
- Explosion

# Iron Monkey — Sample #7 @ Booster Energy
Iron Monkey @ Booster Energy
Ability: Toxic Drive
Level: 50
EVs: 76 HP / 4 Def / 172 SpA / 4 SpD / 252 Spe
Timid Nature
IVs: 0 Atk
- Tachyon Cutter
- Expanding Force
- Calm Mind
- Protect

# Mabos-Pao — Sample #1 @ Focus Sash
Mabos-Pao @ Focus Sash
Ability: Dog of Ruin
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Sucker Punch
- Crunch
- Ice Spinner
- Protect

# Mabos-Pao — Sample #9 @ Focus Sash
Mabos-Pao @ Focus Sash
Ability: Dog of Ruin
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Sucker Punch
- Icicle Crash
- Sacred Sword
- Protect

# Mabos-Pao — Sample #10 @ Focus Sash
Mabos-Pao @ Focus Sash
Ability: Dog of Ruin
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Ice Spinner
- Crunch
- Sacred Sword
- Protect

# Meta-Lu — Sample #1 @ Assault Vest
Meta-Lu @ Assault Vest
Ability: Automaton of Ruin
Level: 50
EVs: 252 HP / 140 Atk / 4 Def / 100 SpD / 12 Spe
Adamant Nature
- Bullet Punch
- Heavy Slam
- Stomping Tantrum
- Knock Off

# Meta-Lu — Sample #4 @ Assault Vest
Meta-Lu @ Assault Vest
Ability: Automaton of Ruin
Level: 50
EVs: 204 HP / 188 Atk / 4 Def / 44 SpD / 68 Spe
Adamant Nature
- Bullet Punch
- Heavy Slam
- Stomping Tantrum
- Knock Off

# Meta-Lu — Sample #9 @ Leftovers
Meta-Lu @ Leftovers
Ability: Automaton of Ruin
Level: 50
EVs: 252 HP / 100 Def / 156 SpD
Impish Nature
- Ruination
- Sand Tomb
- Heavy Slam
- Protect

# Ogereena-Hearthflame — Sample #7 @ Hearthflame Mask
Ogereena-Hearthflame @ Hearthflame Mask
Ability: Mold Breaker
Level: 50
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Ivy Cudgel
- Wood Hammer
- Follow Me
- Spiky Shield

# Ogereena-Hearthflame — Sample #10 @ Hearthflame Mask
Ogereena-Hearthflame @ Hearthflame Mask
Ability: Mold Breaker
Level: 50
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Ivy Cudgel
- Wood Hammer
- Trailblaze
- Spiky Shield

# Ogereena-Wellspring — Sample #1 @ Wellspring Mask
Ogereena-Wellspring @ Wellspring Mask
Ability: Water Absorb
Level: 50
EVs: 220 HP / 84 Atk / 4 Def / 12 SpD / 188 Spe
Adamant Nature
- Ivy Cudgel
- Horn Leech
- Follow Me
- Spiky Shield

# Ogereena-Wellspring — Sample #3 @ Wellspring Mask
Ogereena-Wellspring @ Wellspring Mask
Ability: Water Absorb
Level: 50
EVs: 236 HP / 76 Atk / 100 Def / 12 SpD / 84 Spe
Adamant Nature
- Ivy Cudgel
- Power Whip
- Follow Me
- Spiky Shield

# Ogereena-Wellspring — Sample #4 @ Wellspring Mask
Ogereena-Wellspring @ Wellspring Mask
Ability: Water Absorb
Level: 50
EVs: 236 HP / 76 Atk / 100 Def / 12 SpD / 252 Spe
Adamant Nature
- Ivy Cudgel
- Horn Leech
- Follow Me
- Spiky Shield

# Squawkorus-Therian — Sample #10 @ Choice Scarf
Squawkorus-Therian @ Choice Scarf
Ability: Intimidate
Level: 50
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- U-turn
- Brave Bird
- Rock Slide
- Stomping Tantrum

# Sylveodon — Sample #8 @ Choice Specs
Sylveodon @ Choice Specs
Ability: Skincare
Level: 50
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
IVs: 0 Atk
- Moonblast
- Hyper Voice
- Tera Blast
- Icy Wind

# Umbrelotic — Sample #2 @ Leftovers
Umbrelotic @ Leftovers
Ability: Metagaming
Level: 50
EVs: 244 HP / 108 Def / 116 SpA / 4 SpD / 36 Spe
Modest Nature
IVs: 0 Atk
- Muddy Water
- Dark Pulse
- Yawn
- Protect

# Umbrelotic — Sample #5 @ Throat Spray
Umbrelotic @ Throat Spray
Ability: Metagaming
Level: 50
EVs: 252 HP / 196 Def / 36 SpA / 4 SpD / 20 Spe
Modest Nature
IVs: 0 Atk
- Muddy Water
- Draining Kiss
- Snarl
- Protect

# Uxelia — Sample #4 @ Mental Herb
Uxelia @ Mental Herb
Ability: Levitate
Level: 50
EVs: 252 HP / 140 Def / 116 SpD
Sassy Nature
IVs: 0 Atk / 0 Spe
- Mystical Power
- Dazzling Gleam
- Lunar Blessing
- Trick Room
```

## 8. Aliases Reference

| Alias | Pokémon |
| --- | --- |
| `chikobebeblue` | Chikobebe |
| `chikobebeorange` | Chikobebe |
| `chikobebered` | Chikobebe |
| `chikobebewhite` | Chikobebe |
| `chikobebeyellow` | Chikobebe |
| `floeleefblue` | Floeleef |
| `floeleeforange` | Floeleef |
| `floeleefred` | Floeleef |
| `floeleefwhite` | Floeleef |
| `floeleefyellow` | Floeleef |
| `megaflorblue` | Megaflor |
| `megaflororange` | Megaflor |
| `megaflorred` | Megaflor |
| `megaflorwhite` | Megaflor |
| `megafloryellow` | Megaflor |
| `miniklawblue` | Miniklaw |
| `miniklawgreen` | Miniklaw |
| `miniklawindigo` | Miniklaw |
| `miniklaworange` | Miniklaw |
| `miniklawred` | Miniklaw |
| `miniklawviolet` | Miniklaw |
| `miniklawyellow` | Miniklaw |
| `samureedeem` | Samureedee |
| `toxtricorioampedpompom` | Toxtricorio |
