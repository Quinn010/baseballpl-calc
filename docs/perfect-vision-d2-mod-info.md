# [Gen 9] ND Perfect Vision [D2] — Complete Mod Reference

> Single-file reference generated from the Generations PS `formats.ts` ruleset (`#mon` overrides), canonical Gen 9 National Dex pokedex/learnsets (including pre-evolution moves), and currently bundled BaseballPL sample sets. Upload this file to Gemini or another AI assistant to build legal sets and teams.

## 1. Instructions for Gemini (AI Teambuilder / Set Maker)

- **Format:** `[Gen 9] ND Perfect Vision [D2]` (Gen 9 National Dex Singles, **Level 100**), **38 legal Pokémon** (5 `Restricted` + 33 `Unbanned`).
- **`Limit One Restricted`:** every team may include **at most 1** of the 5 Restricted Pokémon (`Delcatty`, `Delibird`, `Luvdisc`, `Medicham`, `Parasect`).
- **CRITICAL ITEM BANS:** **`Eviolite` is BANNED** (do NOT put Eviolite on any NFE/LC Pokémon!), **`Light Clay` is BANNED**, **NO Mega Stones** (`35 Pokes Mega Clause`), and **NO Z-Crystals** (`35 Pokes Z-Move Clause` — all Z-Crystals are banned in D2). `King's Rock`, `Quick Claw`, `Razor Fang`, and `Berserk Gene` are also banned.
- **No Terastallization (`Terastal Clause`):** omit `Tera Type:` lines and do not build around Tera.
- **Critical move & ability rules:**
  - **`Hidden Power` is BANNED** (`35 Pokes Hidden Power Clause` — only Unown may use it, and Unown is not in D2).
  - **Sleep moves are banned EXCEPT `Yawn` IS LEGAL** (explicitly unbanned in `Standard 35 Pokes`).
  - **`Baton Pass` is `[DryPass only]`** (`DryPass Clause` — cannot be paired with any stat-boosting move, `Substitute`, trapping moves, `Ingrain`, `Aqua Ring`, or `Power Trick`).
  - **Banned abilities:** `Analytic`, `Huge Power`, `Hustle`, `Pure Power` (explicitly removed from Medicham), `Sand Veil`, `Snow Cloak`, `Tangled Feet`, `Battle Bond`, `Moody`, `Power Construct`, and `Shadow Tag`.
- **Use ONLY legal abilities and moves listed in Section 6** (already adjusted for all D2 buffs/nerfs and NatDex pre-evolution moves). Never use any move tagged `[BANNED]`.
- **Output format:** standard Pokémon Showdown import/export format, Level 100, exact species names (no `-Base` suffix), max 252 EVs per stat, total EVs ≤ 508, and 4 legal moves per set.
- **Tip for sample set generation:** Section 7 lists the **14 legal species currently missing sample sets** and all **72 existing sample sets** across the other 24 species.

## 2. Format Rules, Clauses & Bans

- **Format:** `[Gen 9] ND Perfect Vision [D2]` (National Dex Singles, Level 100)
- **Concept:** 35 Pokes-style National Dex micrometa of buffed NFE and low-tier Pokémon with `Limit One Restricted`.
- **Top-level ruleset:** `Standard 35 Pokes`, `Limit One Restricted`, plus 38 per-Pokémon `#mon` buff/nerf overrides (summarized in Section 3b).
- **`Standard 35 Pokes` expanded ruleset:** `Standard NatDex`, `!Evasion Abilities Clause`, `Evasion Abilities Extended Clause`, `!Species Clause`, `Forme Clause`, `Sleep Moves Clause`, `Terastal Clause`, `DryPass Clause`, `35 Pokes Mega Clause`, `35 Pokes Z-Move Clause`, `35 Pokes Hidden Power Clause`.
- **D2 explicit banlist:** `Analytic`, `Huge Power`, `Hustle`, `Ultranecrozium Z`, `Solganium Z`, `Lunalium Z`, `Mewnium Z`, `Marshadium Z`, `Eviolite`, `Light Clay`
- **`Standard 35 Pokes` additional bans (relevant items/abilities/moves):** `Battle Bond`, `Moody`, `Power Construct`, `Shadow Tag`, `Berserk Gene`, `Booster Energy` *(unbanned in D2)*, `King's Rock`, `Quick Claw`, `Razor Fang`, `Last Respects`, `Shed Tail`, plus all standard `ND Uber`/`OU`/`UU`/`RU`/`NFE`/`LC` Pokémon outside the D2 unbanlist.
- **`Standard 35 Pokes` unbans:** `Yawn` (legal despite `Sleep Moves Clause`); note the 5 Z-Crystals listed in `Standard 35 Pokes` unbanlist (`Ultranecrozium Z`, `Solganium Z`, `Lunalium Z`, `Mewnium Z`, `Marshadium Z`) are **re-banned** by D2's explicit banlist.
- **D2 non-species unbanlist tokens:** `Booster Energy` (re-unbanned over `Standard 35 Pokes`), `Noxious Torque`, `Mountaineer`, `Heatproof`.
- **Restricted Pokémon (max 1 per team):** `Delcatty`, `Luvdisc`, `Parasect`, `Delibird`, `Medicham`

### Key Clause Definitions

- **`DryPass Clause`:** forbids `Baton Pass` with any stat-boosting source (`Limit Stat Pass = Sources 0`), `Substitute`, `Ingrain`, `Aqua Ring`, `Block`, `Mean Look`, `Spider Web`, `Octolock`, or `Power Trick`.
- **`Evasion Abilities Extended Clause`:** bans `Sand Veil`, `Snow Cloak`, and `Tangled Feet`.
- **`35 Pokes Mega Clause`:** bans all Mega Stones unless explicitly unbanned (none are unbanned in D2).
- **`35 Pokes Z-Move Clause`:** bans all Z-Crystals unless explicitly unbanned (none are unbanned in D2).
- **`35 Pokes Hidden Power Clause`:** bans `Hidden Power` on every Pokémon except `Unown`.
- **`Forme Clause`:** replaces `Species Clause` in `Standard 35 Pokes`.
- **`Yawn` Exception:** `Yawn` is explicitly unbanned under `Standard 35 Pokes`, so it is legal even with `Sleep Moves Clause` active.

## 3. Perfect Vision D2 Buffs, Nerfs & Notable Non-Standard Additions

### 3a. Notable Non-Standard Ability & Moves Added in D2

| Entry | Type / Category | Stats | Effect | Recipient |
| --- | --- | --- | --- | --- |
| **Mountaineer** *(CAP ability)* | Ability | — | On switch-in, this Pokemon avoids all Rock-type attacks and Stealth Rock. | Delibird |
| **Noxious Torque** *(unobtainable move)* | Poison / Physical | 100 BP, 100% Acc, 10 PP | 30% chance to poison the target. | Varoom |
| **Bouncy Bubble** *(LGPE move)* | Water / Special | 60 BP, 100% Acc, 20 PP | User recovers 50% of the damage dealt. | Finneon |

### 3b. All Per-Pokémon Buffs & Nerfs (38 Pokémon)

*(Includes both explicit `#mon` D2 overrides and vanilla abilities disabled by format-wide bans.)*

| Tier | Pokémon | Added Abilities | Removed / Banned Abilities | Added Moves | Removed Moves |
| --- | --- | --- | --- | --- | --- |
| Restricted | Delcatty | — | — | — | — |
| Restricted | Delibird | Mountaineer | Hustle (D2 -) | — | — |
| Restricted | Luvdisc | Regenerator | — | Healing Wish, Knock Off, Defog | — |
| Restricted | Medicham | — | Pure Power (D2 -) | — | — |
| Restricted | Parasect | Thick Fat | — | — | — |
| Unbanned | Corvisquire | Wind Rider | — | — | — |
| Unbanned | Croagunk | — | — | Thunderous Kick | — |
| Unbanned | Cubchoo | Swift Swim | Snow Cloak (banned) | Jet Punch, Glacial Lance | — |
| Unbanned | Deino | Fur Coat | Hustle (banned) | Roost, Defog, Knock Off | — |
| Unbanned | Dolliv | — | — | Hyper Voice | — |
| Unbanned | Dreepy | Dazzling | — | Astral Barrage, Flip Turn | — |
| Unbanned | Finneon | Stakeout | — | Bouncy Bubble | — |
| Unbanned | Geodude-Alola | Levitate | — | Accelerock | — |
| Unbanned | Gible | Earth Eater | Sand Veil (banned) | Spikes | — |
| Unbanned | Gimmighoul | Good as Gold | — | Will-O-Wisp, Recover | — |
| Unbanned | Golett | Sturdy | — | Zap Cannon, Cross Chop | Dynamic Punch |
| Unbanned | Goomy | Neutralizing Gas | — | Recover | — |
| Unbanned | Jigglypuff | Regenerator | — | Fleur Cannon | — |
| Unbanned | Larvesta | Poison Heal | — | Defog | — |
| Unbanned | Litleo | — | — | Scorching Sands, Encore | — |
| Unbanned | Litten | — | — | Morning Sun, Knock Off, Spikes | — |
| Unbanned | Magnemite | Trace | Analytic (D2 -) | — | Volt Switch |
| Unbanned | Marill | Lightning Rod | Huge Power (D2 -) | Strength Sap, Roar | — |
| Unbanned | Mime Jr. | Prankster | — | Moonblast | — |
| Unbanned | Munna | Regenerator | — | Chilly Reception, Recover | — |
| Unbanned | Natu | — | — | Oblivion Wing | — |
| Unbanned | Pancham | — | — | Mach Punch, Seed Bomb | Swords Dance |
| Unbanned | Phanpy | Vessel of Ruin | Sand Veil (banned) | Rapid Spin | — |
| Unbanned | Pineco | Thick Fat, Scrappy | — | Heal Order, Seismic Toss | — |
| Unbanned | Sandile | — | — | — | — |
| Unbanned | Sandygast | Storm Drain | Sand Veil (banned) | — | — |
| Unbanned | Shieldon | Heatproof | — | Rapid Spin | — |
| Unbanned | Skiploom | Natural Cure | — | Defog, Beak Blast, Healing Wish | — |
| Unbanned | Skrelp | — | — | Mortal Spin | — |
| Unbanned | Stunky | Unaware | — | Wish | — |
| Unbanned | Tentacool | Frisk, Fluffy | — | Pain Split | — |
| Unbanned | Togepi | Tinted Lens | Hustle (banned) | Shell Smash | — |
| Unbanned | Varoom | Motor Drive | — | Noxious Torque, High Horsepower | — |

## 4. All 38 Legal Pokémon — Summary Table

| Tier | Pokémon | Types | Legal Abilities | HP | Atk | Def | SpA | SpD | Spe | BST | Wt (kg) |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Restricted | Delcatty | Normal | Cute Charm / Normalize / Wonder Skin (H) | 70 | 65 | 65 | 55 | 55 | 90 | 400 | 32.6 |
| Restricted | Delibird | Ice / Flying | Vital Spirit / Insomnia (H) / Mountaineer (D2 +) | 45 | 55 | 45 | 65 | 45 | 75 | 330 | 16 |
| Restricted | Luvdisc | Water | Swift Swim / Hydration (H) / Regenerator (D2 +) | 43 | 30 | 55 | 40 | 65 | 97 | 330 | 8.7 |
| Restricted | Medicham | Fighting / Psychic | Telepathy (H) | 60 | 60 | 75 | 60 | 75 | 80 | 410 | 31.5 |
| Restricted | Parasect | Bug / Grass | Effect Spore / Dry Skin / Damp (H) / Thick Fat (D2 +) | 60 | 95 | 80 | 60 | 80 | 30 | 405 | 29.5 |
| Unbanned | Corvisquire | Flying | Keen Eye / Unnerve / Big Pecks (H) / Wind Rider (D2 +) | 68 | 67 | 55 | 43 | 55 | 77 | 365 | 16 |
| Unbanned | Croagunk | Poison / Fighting | Anticipation / Dry Skin / Poison Touch (H) | 48 | 61 | 40 | 61 | 40 | 50 | 300 | 23 |
| Unbanned | Cubchoo | Ice | Slush Rush / Rattled (H) / Swift Swim (D2 +) | 55 | 70 | 40 | 60 | 40 | 40 | 305 | 8.5 |
| Unbanned | Deino | Dark / Dragon | Fur Coat (D2 +) | 52 | 65 | 50 | 45 | 50 | 38 | 300 | 17.3 |
| Unbanned | Dolliv | Grass / Normal | Early Bird / Harvest (H) | 52 | 53 | 60 | 78 | 78 | 33 | 354 | 11.9 |
| Unbanned | Dreepy | Dragon / Ghost | Clear Body / Infiltrator / Cursed Body (H) / Dazzling (D2 +) | 28 | 60 | 30 | 40 | 30 | 82 | 270 | 2 |
| Unbanned | Finneon | Water | Swift Swim / Storm Drain / Water Veil (H) / Stakeout (D2 +) | 49 | 49 | 56 | 49 | 61 | 66 | 330 | 7 |
| Unbanned | Geodude-Alola | Rock / Electric | Magnet Pull / Sturdy / Galvanize (H) / Levitate (D2 +) | 40 | 80 | 100 | 30 | 30 | 20 | 300 | 20.3 |
| Unbanned | Gible | Dragon / Ground | Rough Skin (H) / Earth Eater (D2 +) | 58 | 70 | 45 | 40 | 45 | 42 | 300 | 20.5 |
| Unbanned | Gimmighoul | Ghost | Rattled / Good as Gold (D2 +) | 45 | 30 | 70 | 75 | 70 | 10 | 300 | 5 |
| Unbanned | Golett | Ground / Ghost | Iron Fist / Klutz / No Guard (H) / Sturdy (D2 +) | 59 | 74 | 50 | 35 | 50 | 35 | 303 | 92 |
| Unbanned | Goomy | Dragon | Sap Sipper / Hydration / Gooey (H) / Neutralizing Gas (D2 +) | 45 | 50 | 35 | 55 | 75 | 40 | 300 | 2.8 |
| Unbanned | Jigglypuff | Normal / Fairy | Cute Charm / Competitive / Friend Guard (H) / Regenerator (D2 +) | 115 | 45 | 20 | 45 | 25 | 20 | 270 | 5.5 |
| Unbanned | Larvesta | Bug / Fire | Flame Body / Swarm (H) / Poison Heal (D2 +) | 55 | 85 | 55 | 50 | 55 | 60 | 360 | 28.8 |
| Unbanned | Litleo | Fire / Normal | Rivalry / Unnerve / Moxie (H) | 62 | 50 | 58 | 73 | 54 | 72 | 369 | 13.5 |
| Unbanned | Litten | Fire | Blaze / Intimidate (H) | 45 | 65 | 40 | 60 | 40 | 70 | 320 | 4.3 |
| Unbanned | Magnemite | Electric / Steel | Magnet Pull / Sturdy / Trace (D2 +) | 25 | 35 | 70 | 95 | 55 | 45 | 325 | 6 |
| Unbanned | Marill | Water / Fairy | Thick Fat / Sap Sipper (H) / Lightning Rod (D2 +) | 70 | 20 | 50 | 20 | 50 | 40 | 250 | 8.5 |
| Unbanned | Mime Jr. | Psychic / Fairy | Soundproof / Filter / Technician (H) / Prankster (D2 +) | 20 | 25 | 45 | 70 | 90 | 60 | 310 | 13 |
| Unbanned | Munna | Psychic | Forewarn / Synchronize / Telepathy (H) / Regenerator (D2 +) | 76 | 25 | 45 | 67 | 55 | 24 | 292 | 23.3 |
| Unbanned | Natu | Psychic / Flying | Synchronize / Early Bird / Magic Bounce (H) | 40 | 50 | 45 | 70 | 45 | 70 | 320 | 2 |
| Unbanned | Pancham | Fighting | Iron Fist / Mold Breaker / Scrappy (H) | 67 | 82 | 62 | 46 | 48 | 43 | 348 | 8 |
| Unbanned | Phanpy | Ground | Pickup / Vessel of Ruin (D2 +) | 90 | 60 | 60 | 40 | 40 | 40 | 330 | 33.5 |
| Unbanned | Pineco | Bug | Sturdy / Overcoat (H) / Thick Fat (D2 +) / Scrappy (D2 +) | 50 | 65 | 90 | 35 | 35 | 15 | 290 | 7.2 |
| Unbanned | Sandile | Ground / Dark | Intimidate / Moxie / Anger Point (H) | 50 | 72 | 35 | 35 | 35 | 65 | 292 | 15.2 |
| Unbanned | Sandygast | Ghost / Ground | Water Compaction / Storm Drain (D2 +) | 55 | 55 | 80 | 70 | 45 | 15 | 320 | 70 |
| Unbanned | Shieldon | Rock / Steel | Sturdy / Soundproof (H) / Heatproof (D2 +) | 30 | 42 | 118 | 42 | 88 | 30 | 350 | 57 |
| Unbanned | Skiploom | Grass / Flying | Chlorophyll / Leaf Guard / Infiltrator (H) / Natural Cure (D2 +) | 55 | 45 | 50 | 45 | 65 | 80 | 340 | 1 |
| Unbanned | Skrelp | Poison / Water | Poison Point / Poison Touch / Adaptability (H) | 50 | 60 | 60 | 60 | 60 | 30 | 320 | 7.3 |
| Unbanned | Stunky | Poison / Dark | Stench / Aftermath / Keen Eye (H) / Unaware (D2 +) | 63 | 63 | 47 | 41 | 41 | 74 | 329 | 19.2 |
| Unbanned | Tentacool | Water / Poison | Clear Body / Liquid Ooze / Rain Dish (H) / Frisk (D2 +) / Fluffy (D2 +) | 40 | 40 | 35 | 50 | 100 | 70 | 335 | 45.5 |
| Unbanned | Togepi | Fairy | Serene Grace / Super Luck (H) / Tinted Lens (D2 +) | 35 | 20 | 65 | 40 | 65 | 20 | 245 | 1.5 |
| Unbanned | Varoom | Steel / Poison | Overcoat / Slow Start (H) / Motor Drive (D2 +) | 45 | 70 | 63 | 30 | 45 | 47 | 300 | 35 |

## 5. Speed Tiers (Level 100, 31 IV)

| Base Spe | Pokémon | 0 EV | 252 EV | 252+ EV | +1 / Scarf (252+) | +2 (252+) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 97 | Luvdisc | 230 | 293 | 322 | 483 | 644 |
| 90 | Delcatty | 216 | 279 | 306 | 459 | 612 |
| 82 | Dreepy | 200 | 263 | 289 | 433 | 578 |
| 80 | Medicham, Skiploom | 196 | 259 | 284 | 426 | 568 |
| 77 | Corvisquire | 190 | 253 | 278 | 417 | 556 |
| 75 | Delibird | 186 | 249 | 273 | 409 | 546 |
| 74 | Stunky | 184 | 247 | 271 | 406 | 542 |
| 72 | Litleo | 180 | 243 | 267 | 400 | 534 |
| 70 | Litten, Natu, Tentacool | 176 | 239 | 262 | 393 | 524 |
| 66 | Finneon | 168 | 231 | 254 | 381 | 508 |
| 65 | Sandile | 166 | 229 | 251 | 376 | 502 |
| 60 | Larvesta, Mime Jr. | 156 | 219 | 240 | 360 | 480 |
| 50 | Croagunk | 136 | 199 | 218 | 327 | 436 |
| 47 | Varoom | 130 | 193 | 212 | 318 | 424 |
| 45 | Magnemite | 126 | 189 | 207 | 310 | 414 |
| 43 | Pancham | 122 | 185 | 203 | 304 | 406 |
| 42 | Gible | 120 | 183 | 201 | 301 | 402 |
| 40 | Cubchoo, Goomy, Marill, Phanpy | 116 | 179 | 196 | 294 | 392 |
| 38 | Deino | 112 | 175 | 192 | 288 | 384 |
| 35 | Golett | 106 | 169 | 185 | 277 | 370 |
| 33 | Dolliv | 102 | 165 | 181 | 271 | 362 |
| 30 | Parasect, Shieldon, Skrelp | 96 | 159 | 174 | 261 | 348 |
| 24 | Munna | 84 | 147 | 161 | 241 | 322 |
| 20 | Geodude-Alola, Jigglypuff, Togepi | 76 | 139 | 152 | 228 | 304 |
| 15 | Pineco, Sandygast | 66 | 129 | 141 | 211 | 282 |
| 10 | Gimmighoul | 56 | 119 | 130 | 195 | 260 |

## 6. Complete Per-Pokémon Profiles & Legal Learnsets (All 38 Species)

### Delcatty

- **Tier:** Restricted (Limit One Restricted per team)
- **Types:** Normal
- **Legal Abilities:** Cute Charm / Normalize / Wonder Skin (H)
- **Base Stats:** HP 70 / Atk 65 / Def 65 / SpA 55 / SpD 55 / Spe 90 (**BST 400**)
- **Weight:** 32.6 kg
- **Pre-evolution:** Skitty (prevo moves merged below)
- **Existing Sample Sets:** 5
- **Total Listed Moves:** 90

- **Physical (29):** Body Slam, Covet, Dig, Double Slap, Double-Edge, Facade, Fake Out, Feint Attack, Frustration, Giga Impact, Headbutt, Iron Tail, Last Resort, Natural Gift, Pay Day, Payback, Play Rough, Retaliate, Return, Rock Smash, Rollout, Secret Power, Stomping Tantrum, Strength, Sucker Punch, Tackle, Wake-Up Slap, Wild Charge, Zen Headbutt
- **Special (23):** Blizzard, Charge Beam, Disarming Voice, Dream Eater, Echoed Voice, Grass Knot, Hidden Power [BANNED], Hyper Beam, Hyper Voice, Ice Beam, Icy Wind, Mud Bomb, Mud-Slap, Round, Shadow Ball, Shock Wave, Snore, Solar Beam, Swift, Thunder, Thunderbolt, Uproar, Water Pulse
- **Status (38):** Assist, Attract, Baton Pass [DryPass only], Calm Mind, Captivate, Charm, Confide, Copycat, Cosmic Power, Defense Curl, Double Team [BANNED], Endure, Fake Tears, Flash, Foresight, Growl, Heal Bell, Helping Hand, Laser Focus, Mimic, Protect, Psych Up, Rain Dance, Rest, Safeguard, Simple Beam, Sing [BANNED], Sleep Talk, Substitute, Sunny Day, Swagger, Sweet Kiss, Tail Whip, Thunder Wave, Tickle, Toxic, Wish, Work Up

### Delibird

- **Tier:** Restricted (Limit One Restricted per team)
- **Types:** Ice / Flying
- **Legal Abilities:** Vital Spirit / Insomnia (H) / Mountaineer (D2 +)
- **D2 / Format Changes:** +Mountaineer; -Hustle (D2 -)
- **Base Stats:** HP 45 / Atk 55 / Def 45 / SpA 65 / SpD 45 / Spe 75 (**BST 330**)
- **Weight:** 16 kg
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 102

- **Physical (50):** Acrobatics, Aerial Ace, Assurance, Avalanche, Body Slam, Bounce, Brave Bird, Brick Break, Brutal Swing, Counter, Double-Edge, Drill Peck, Drill Run, Dual Wingbeat, Endeavor, Facade, Fake Out, Fling, Fly, Focus Punch, Foul Play, Frustration, Giga Impact, Gunk Shot, Headbutt, Ice Ball, Ice Punch, Ice Shard, Ice Spinner, Icicle Spear, Mega Kick, Mega Punch, Natural Gift, Pluck, Power-Up Punch, Present, Quick Attack, Rapid Spin, Return, Reversal, Rollout, Secret Power, Seed Bomb, Seismic Toss, Sky Attack, Steel Wing, Take Down, Thief, Trailblaze, Triple Axel
- **Special (20):** Air Cutter, Air Slash, Aurora Beam, Blizzard, Chilling Water, Freeze-Dry, Frost Breath, Future Sight, Hidden Power [BANNED], Hyper Beam, Ice Beam, Icy Wind, Mud-Slap, Round, Signal Beam, Snore, Swift, Tera Blast, Water Pulse, Weather Ball
- **Status (32):** Agility, Attract, Aurora Veil, Baton Pass [DryPass only], Bestow, Captivate, Confide, Curse, Defog, Destiny Bond, Detect, Double Team [BANNED], Endure, Feather Dance, Hail, Happy Hour, Haze, Helping Hand, Memento, Mimic, Protect, Rain Dance, Recycle, Rest, Sleep Talk, Snowscape, Spikes, Splash, Substitute, Swagger, Tailwind, Toxic

### Luvdisc

- **Tier:** Restricted (Limit One Restricted per team)
- **Types:** Water
- **Legal Abilities:** Swift Swim / Hydration (H) / Regenerator (D2 +)
- **D2 / Format Changes:** +Regenerator; +Healing Wish, +Knock Off, +Defog
- **Base Stats:** HP 43 / Atk 30 / Def 55 / SpA 40 / SpD 65 / Spe 97 (**BST 330**)
- **Weight:** 8.7 kg
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 68

- **Physical (19):** Aqua Jet, Bounce, Dive, Double-Edge, Endeavor, Facade, Flail, Flip Turn, Frustration, Heart Stamp, Knock Off [D2 +], Liquidation, Natural Gift, Return, Scale Shot, Secret Power, Tackle, Take Down, Waterfall
- **Special (16):** Blizzard, Brine, Draining Kiss, Hidden Power [BANNED], Hydro Pump, Ice Beam, Icy Wind, Round, Scald, Snore, Surf, Swift, Tera Blast, Water Gun, Water Pulse, Whirlpool
- **Status (33):** Agility, Aqua Ring, Attract, Baby-Doll Eyes, Captivate, Charm, Confide, Defog [D2 +], Double Team [BANNED], Endure, Entrainment, Hail, Heal Pulse, Healing Wish [D2 +], Lucky Chant, Mimic, Mud Sport, Protect, Psych Up, Rain Dance, Rest, Safeguard, Sleep Talk, Snowscape, Soak, Splash, Substitute, Supersonic, Swagger, Sweet Kiss, Toxic, Water Sport, Wish

### Medicham

- **Tier:** Restricted (Limit One Restricted per team)
- **Types:** Fighting / Psychic
- **Legal Abilities:** Telepathy (H)
- **D2 / Format Changes:** -Pure Power (D2 -)
- **Base Stats:** HP 60 / Atk 60 / Def 75 / SpA 60 / SpD 75 / Spe 80 (**BST 410**)
- **Weight:** 31.5 kg
- **Pre-evolution:** Meditite (prevo moves merged below)
- **Existing Sample Sets:** 4
- **Total Listed Moves:** 115

- **Physical (46):** Aerial Ace, Axe Kick, Bide, Body Slam, Brick Break, Bullet Punch, Close Combat, Counter, Double-Edge, Drain Punch, Dynamic Punch, Facade, Fake Out, Feint, Fire Punch, Fling, Focus Punch, Force Palm, Frustration, Giga Impact, Headbutt, High Jump Kick, Ice Punch, Low Kick, Low Sweep, Mega Kick, Mega Punch, Natural Gift, Poison Jab, Power-Up Punch, Psycho Cut, Retaliate, Return, Reversal, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Seismic Toss, Strength, Take Down, Thief, Thunder Punch, Trailblaze, Upper Hand, Zen Headbutt
- **Special (22):** Aura Sphere, Confusion, Dream Eater, Energy Ball, Expanding Force, Focus Blast, Grass Knot, Hidden Power [BANNED], Hyper Beam, Mud-Slap, Night Shade, Psybeam, Psychic, Psyshock, Round, Shadow Ball, Signal Beam, Snore, Stored Power, Swift, Tera Blast, Vacuum Wave
- **Status (47):** Acupressure, Attract, Baton Pass [DryPass only], Bulk Up, Calm Mind, Captivate, Confide, Detect, Double Team [BANNED], Endure, Flash, Foresight, Gravity, Guard Swap, Helping Hand, Imprison, Laser Focus, Light Screen, Magic Coat, Meditate, Metronome, Mimic, Mind Reader, Pain Split, Power Swap, Power Trick, Protect, Psych Up, Psychic Terrain, Quick Guard, Rain Dance, Recover, Recycle, Reflect, Rest, Role Play, Skill Swap, Sleep Talk, Substitute, Sunny Day, Swagger, Taunt, Telekinesis, Toxic, Trick, Trick Room, Work Up

### Parasect

- **Tier:** Restricted (Limit One Restricted per team)
- **Types:** Bug / Grass
- **Legal Abilities:** Effect Spore / Dry Skin / Damp (H) / Thick Fat (D2 +)
- **D2 / Format Changes:** +Thick Fat
- **Base Stats:** HP 60 / Atk 95 / Def 80 / SpA 60 / SpD 80 / Spe 30 (**BST 405**)
- **Weight:** 29.5 kg
- **Pre-evolution:** Paras (prevo moves merged below)
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 90

- **Physical (37):** Aerial Ace, Bide, Body Slam, Brick Break, Bug Bite, Bullet Seed, Counter, Cross Poison, Cut, Dig, Double-Edge, Facade, False Swipe, Fell Stinger, Flail, Frustration, Fury Cutter, Fury Swipes, Giga Impact, Headbutt, Knock Off, Leech Life, Metal Claw, Natural Gift, Pursuit, Rage, Return, Rock Smash, Scratch, Secret Power, Seed Bomb, Skull Bash, Slash, Take Down, Thief, Throat Chop, X-Scissor
- **Special (14):** Absorb, Energy Ball, Giga Drain, Grass Knot, Hidden Power [BANNED], Hyper Beam, Mega Drain, Psybeam, Round, Sludge Bomb, Snore, Solar Beam, Struggle Bug, Venoshock
- **Status (39):** After You, Agility, Aromatherapy, Attract, Captivate, Confide, Curse, Double Team [BANNED], Endure, Flash, Grassy Terrain, Growth, Hone Claws, Leech Seed, Light Screen, Mimic, Nature Power, Poison Powder, Protect, Rage Powder, Reflect, Refresh, Rest, Rototiller, Screech, Sleep Powder [BANNED], Sleep Talk, Spore [BANNED], String Shot, Stun Spore, Substitute, Sunny Day, Swagger, Sweet Scent, Swords Dance, Synthesis, Toxic, Wide Guard, Worry Seed

### Corvisquire

- **Tier:** Unbanned
- **Types:** Flying
- **Legal Abilities:** Keen Eye / Unnerve / Big Pecks (H) / Wind Rider (D2 +)
- **D2 / Format Changes:** +Wind Rider
- **Base Stats:** HP 68 / Atk 67 / Def 55 / SpA 43 / SpD 55 / Spe 77 (**BST 365**)
- **Weight:** 16 kg
- **Pre-evolution:** Rookidee (prevo moves merged below)
- **Canonical Evolutions:** Corviknight *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 7
- **Total Listed Moves:** 49

- **Physical (20):** Aerial Ace, Assurance, Brave Bird, Drill Peck, Dual Wingbeat, Facade, Fly, Fury Attack, Payback, Peck, Pluck, Power Trip, Retaliate, Revenge, Reversal, Rock Smash, Sky Attack, Take Down, Thief, U-turn
- **Special (7):** Air Cutter, Air Slash, Hurricane, Round, Snore, Swift, Tera Blast
- **Status (22):** Agility, Attract, Defog, Endure, Fake Tears, Focus Energy, Hone Claws, Leer, Nasty Plot, Protect, Rest, Roost, Sand Attack, Scary Face, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Tailwind, Taunt, Work Up

### Croagunk

- **Tier:** Unbanned
- **Types:** Poison / Fighting
- **Legal Abilities:** Anticipation / Dry Skin / Poison Touch (H)
- **D2 / Format Changes:** +Thunderous Kick
- **Base Stats:** HP 48 / Atk 61 / Def 40 / SpA 61 / SpD 40 / Spe 50 (**BST 300**)
- **Weight:** 23 kg
- **Canonical Evolutions:** Toxicroak *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 111

- **Physical (59):** Aerial Ace, Assurance, Astonish, Bounce, Brick Break, Bulldoze, Bullet Punch, Counter, Cross Chop, Dig, Drain Punch, Dual Chop, Dynamic Punch, Earthquake, Facade, Fake Out, Feint, Feint Attack, Fling, Focus Punch, Foul Play, Frustration, Fury Cutter, Gunk Shot, Headbutt, Ice Punch, Knock Off, Lash Out, Low Kick, Low Sweep, Mega Kick, Mega Punch, Natural Gift, Payback, Poison Jab, Poison Sting, Power-Up Punch, Pursuit, Retaliate, Return, Revenge, Reversal, Rock Climb, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Shadow Claw, Smelling Salts, Strength, Sucker Punch, Super Fang, Take Down, Thief, Thunder Punch, Thunderous Kick [D2 +], Upper Hand, Wake-Up Slap, X-Scissor
- **Special (18):** Acid Spray, Belch, Chilling Water, Dark Pulse, Focus Blast, Hidden Power [BANNED], Icy Wind, Mud Bomb, Mud Shot, Mud-Slap, Round, Shadow Ball, Sludge Bomb, Sludge Wave, Snore, Tera Blast, Vacuum Wave, Venoshock
- **Status (34):** Acupressure, Attract, Baton Pass [DryPass only], Bulk Up, Captivate, Coaching, Confide, Double Team [BANNED], Embargo, Encore, Endure, Flatter, Helping Hand, Me First, Meditate, Nasty Plot, Protect, Quick Guard, Rain Dance, Rest, Role Play, Scary Face, Screech, Sleep Talk, Snatch, Spite, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Venom Drench, Work Up

### Cubchoo

- **Tier:** Unbanned
- **Types:** Ice
- **Legal Abilities:** Slush Rush / Rattled (H) / Swift Swim (D2 +)
- **D2 / Format Changes:** +Swift Swim; -Snow Cloak (banned); +Jet Punch, +Glacial Lance
- **Base Stats:** HP 55 / Atk 70 / Def 40 / SpA 60 / SpD 40 / Spe 40 (**BST 305**)
- **Weight:** 8.5 kg
- **Canonical Evolutions:** Beartic *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 85

- **Physical (46):** Aerial Ace, Assurance, Avalanche, Bide, Body Press, Body Slam, Bulldoze, Covet, Crunch, Cut, Dig, Endeavor, Facade, Flail, Fling, Focus Punch, Frustration, Fury Swipes, Glacial Lance [D2 +], Heavy Slam, Ice Fang, Ice Punch, Icicle Spear, Jet Punch [D2 +], Liquidation, Low Kick, Mega Kick, Mega Punch, Metal Claw, Night Slash, Play Rough, Power-Up Punch, Return, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Shadow Claw, Slash, Strength, Superpower, Take Down, Thief, Thrash, Trailblaze, X-Scissor
- **Special (19):** Blizzard, Brine, Chilling Water, Echoed Voice, Frost Breath, Grass Knot, Hidden Power [BANNED], Ice Beam, Icy Wind, Mud Shot, Mud-Slap, Powder Snow, Round, Sheer Cold [BANNED], Snarl, Snore, Surf, Tera Blast, Water Pulse
- **Status (20):** Attract, Charm, Confide, Double Team [BANNED], Encore, Endure, Growl, Hail, Hone Claws, Play Nice, Protect, Rain Dance, Rest, Sleep Talk, Snowscape, Substitute, Swagger, Taunt, Toxic, Yawn

### Deino

- **Tier:** Unbanned
- **Types:** Dark / Dragon
- **Legal Abilities:** Fur Coat (D2 +)
- **D2 / Format Changes:** +Fur Coat; -Hustle (banned); +Roost, +Defog, +Knock Off
- **Base Stats:** HP 52 / Atk 65 / Def 50 / SpA 45 / SpD 50 / Spe 38 (**BST 300**)
- **Weight:** 17.3 kg
- **Canonical Evolutions:** Zweilous *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 70

- **Physical (28):** Aqua Tail, Assurance, Astonish, Bite, Body Slam, Crunch, Double Hit, Dragon Rush, Dragon Tail, Facade, Fire Fang, Frustration, Head Smash, Headbutt, Ice Fang, Knock Off [D2 +], Outrage, Return, Rock Smash, Secret Power, Slam, Strength, Superpower, Tackle, Take Down, Thief, Thunder Fang, Zen Headbutt
- **Special (16):** Belch, Dark Pulse, Draco Meteor, Dragon Breath, Dragon Pulse, Dragon Rage, Earth Power, Hidden Power [BANNED], Hyper Voice, Incinerate, Round, Shock Wave, Snarl, Snore, Tera Blast, Uproar
- **Status (26):** Attract, Confide, Defog [D2 +], Double Team [BANNED], Dragon Cheer, Endure, Focus Energy, Nasty Plot, Protect, Psych Up, Rain Dance, Rest, Roar, Roost [D2 +], Scary Face, Screech, Sleep Talk, Spite, Substitute, Sunny Day, Swagger, Taunt, Thunder Wave, Torment, Toxic, Work Up

### Dolliv

- **Tier:** Unbanned
- **Types:** Grass / Normal
- **Legal Abilities:** Early Bird / Harvest (H)
- **D2 / Format Changes:** +Hyper Voice
- **Base Stats:** HP 52 / Atk 53 / Def 60 / SpA 78 / SpD 78 / Spe 33 (**BST 354**)
- **Weight:** 11.9 kg
- **Pre-evolution:** Smoliv (prevo moves merged below)
- **Canonical Evolutions:** Arboliva *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 3
- **Total Listed Moves:** 37

- **Physical (8):** Bullet Seed, Facade, Flail, Razor Leaf, Seed Bomb, Solar Blade, Tackle, Trailblaze
- **Special (14):** Absorb, Earth Power, Energy Ball, Giga Drain, Grass Knot, Hyper Voice [D2 +], Leaf Storm, Magical Leaf, Mega Drain, Solar Beam, Swift, Tera Blast, Terrain Pulse, Weather Ball
- **Status (15):** Charm, Endure, Grassy Terrain, Growth, Helping Hand, Leech Seed, Memento, Protect, Rest, Sleep Talk, Strength Sap, Substitute, Sunny Day, Sweet Scent, Synthesis

### Dreepy

- **Tier:** Unbanned
- **Types:** Dragon / Ghost
- **Legal Abilities:** Clear Body / Infiltrator / Cursed Body (H) / Dazzling (D2 +)
- **D2 / Format Changes:** +Dazzling; +Astral Barrage, +Flip Turn
- **Base Stats:** HP 28 / Atk 60 / Def 30 / SpA 40 / SpD 30 / Spe 82 (**BST 270**)
- **Weight:** 2 kg
- **Canonical Evolutions:** Drakloak *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 28

- **Physical (7):** Astonish, Bite, Dragon Tail, Facade, Flip Turn [D2 +], Quick Attack, Sucker Punch
- **Special (7):** Astral Barrage [D2 +], Draco Meteor, Infestation, Round, Snore, Swift, Tera Blast
- **Status (14):** Attract, Baton Pass [DryPass only], Confuse Ray, Curse, Disable, Double Team [BANNED], Endure, Grudge, Helping Hand, Protect, Rest, Sleep Talk, Substitute, Thunder Wave

### Finneon

- **Tier:** Unbanned
- **Types:** Water
- **Legal Abilities:** Swift Swim / Storm Drain / Water Veil (H) / Stakeout (D2 +)
- **D2 / Format Changes:** +Stakeout; +Bouncy Bubble
- **Base Stats:** HP 49 / Atk 49 / Def 56 / SpA 49 / SpD 61 / Spe 66 (**BST 330**)
- **Weight:** 7 kg
- **Canonical Evolutions:** Lumineon *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 4
- **Total Listed Moves:** 72

- **Physical (17):** Acrobatics, Aqua Tail, Bounce, Dive, Facade, Flail, Flip Turn, Frustration, Natural Gift, Payback, Pound, Return, Secret Power, Take Down, Thief, U-turn, Waterfall
- **Special (27):** Air Cutter, Alluring Voice, Aurora Beam, Blizzard, Bouncy Bubble [D2 +], Brine, Chilling Water, Dazzling Gleam, Gust, Hidden Power [BANNED], Hydro Pump, Ice Beam, Icy Wind, Ominous Wind, Psybeam, Round, Scald, Signal Beam, Silver Wind, Snore, Surf, Swift, Tera Blast, Twister, Water Gun, Water Pulse, Whirlpool
- **Status (28):** Agility, Aqua Ring, Attract, Captivate, Charm, Confide, Confuse Ray, Defog, Double Team [BANNED], Endure, Flash, Hail, Helping Hand, Nature Power, Protect, Psych Up, Rain Dance, Rest, Safeguard, Sleep Talk, Soak, Splash, Substitute, Swagger, Sweet Kiss, Tailwind, Tickle, Toxic

### Geodude-Alola

- **Tier:** Unbanned
- **Types:** Rock / Electric
- **Legal Abilities:** Magnet Pull / Sturdy / Galvanize (H) / Levitate (D2 +)
- **D2 / Format Changes:** +Levitate; +Accelerock
- **Base Stats:** HP 40 / Atk 80 / Def 100 / SpA 30 / SpD 30 / Spe 20 (**BST 300**)
- **Weight:** 20.3 kg
- **Canonical Evolutions:** Graveler-Alola *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 10
- **Total Listed Moves:** 80

- **Physical (38):** Accelerock [D2 +], Bide, Body Slam, Brick Break, Brutal Swing, Bulldoze, Counter, Dig, Double-Edge, Earthquake, Explosion, Facade, Fire Punch, Flail, Fling, Focus Punch, Frustration, Gyro Ball, Headbutt, High Horsepower, Return, Rock Blast, Rock Climb, Rock Slide, Rock Throw, Rock Tomb, Rollout, Seismic Toss, Self-Destruct, Smack Down, Spark, Stone Edge, Supercell Slam, Superpower, Tackle, Take Down, Thunder Punch, Wild Charge
- **Special (17):** Charge Beam, Discharge, Earth Power, Electroweb, Fire Blast, Flamethrower, Hidden Power [BANNED], Mud Shot, Mud-Slap, Round, Snore, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Volt Switch, Zap Cannon
- **Status (25):** Attract, Autotomize, Block, Charge, Confide, Curse, Defense Curl, Double Team [BANNED], Endure, Iron Defense, Magnet Rise, Nature Power, Protect, Rest, Rock Polish, Sandstorm, Screech, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Thunder Wave, Toxic, Wide Guard

### Gible

- **Tier:** Unbanned
- **Types:** Dragon / Ground
- **Legal Abilities:** Rough Skin (H) / Earth Eater (D2 +)
- **D2 / Format Changes:** +Earth Eater; -Sand Veil (banned); +Spikes
- **Base Stats:** HP 58 / Atk 70 / Def 45 / SpA 40 / SpD 45 / Spe 42 (**BST 300**)
- **Weight:** 20.5 kg
- **Canonical Evolutions:** Gabite *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 78

- **Physical (38):** Aerial Ace, Bite, Body Slam, Bulldoze, Cut, Dig, Double-Edge, Dragon Claw, Dragon Rush, Dragon Tail, Earthquake, Facade, False Swipe, Fire Fang, Frustration, Fury Cutter, Headbutt, Iron Head, Iron Tail, Metal Claw, Natural Gift, Outrage, Return, Rock Climb, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Scale Shot, Secret Power, Shadow Claw, Slash, Stone Edge, Strength, Tackle, Take Down, Thrash, Thunder Fang
- **Special (17):** Draco Meteor, Dragon Breath, Dragon Pulse, Dragon Rage, Earth Power, Fire Blast, Flamethrower, Hidden Power [BANNED], Incinerate, Mud Shot, Mud-Slap, Round, Scorching Sands, Snore, Swift, Tera Blast, Twister
- **Status (23):** Attract, Captivate, Confide, Double Team [BANNED], Dragon Cheer, Endure, Helping Hand, Hone Claws, Protect, Rain Dance, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Spikes [D2 +], Stealth Rock, Substitute, Sunny Day, Swagger, Swords Dance, Toxic

### Gimmighoul

- **Tier:** Unbanned
- **Types:** Ghost
- **Legal Abilities:** Rattled / Good as Gold (D2 +)
- **D2 / Format Changes:** +Good as Gold; +Will-O-Wisp, +Recover
- **Base Stats:** HP 45 / Atk 30 / Def 70 / SpA 75 / SpD 70 / Spe 10 (**BST 300**)
- **Weight:** 5 kg
- **Gender:** N
- **Canonical Evolutions:** Gholdengo *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 20

- **Physical (4):** Astonish, Tackle, Take Down, Thief
- **Special (5):** Hex, Night Shade, Power Gem, Shadow Ball, Tera Blast
- **Status (11):** Confuse Ray, Endure, Light Screen, Nasty Plot, Protect, Recover [D2 +], Reflect, Rest, Sleep Talk, Substitute, Will-O-Wisp [D2 +]

### Golett

- **Tier:** Unbanned
- **Types:** Ground / Ghost
- **Legal Abilities:** Iron Fist / Klutz / No Guard (H) / Sturdy (D2 +)
- **D2 / Format Changes:** +Sturdy; +Zap Cannon, +Cross Chop; -Dynamic Punch
- **Base Stats:** HP 59 / Atk 74 / Def 50 / SpA 35 / SpD 50 / Spe 35 (**BST 303**)
- **Weight:** 92 kg
- **Gender:** N
- **Canonical Evolutions:** Golurk *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 90

- **Physical (43):** Astonish, Body Slam, Brick Break, Bulldoze, Cross Chop [D2 +], Dig, Double-Edge, Drain Punch, Earthquake, Facade, Fire Punch, Fling, Focus Punch, Frustration, Gyro Ball, Hammer Arm, Heavy Slam, Ice Punch, Knock Off, Low Kick, Low Sweep, Magnitude, Mega Kick, Mega Punch, Phantom Force, Poltergeist, Pound, Power-Up Punch, Return, Rock Slide, Rock Smash, Rock Tomb, Rollout, Secret Power, Self-Destruct, Shadow Punch, Smack Down, Stomping Tantrum, Strength, Superpower, Take Down, Thief, Thunder Punch
- **Special (18):** Earth Power, Focus Blast, Grass Knot, Hex, Hidden Power [BANNED], Ice Beam, Icy Wind, Mud-Slap, Night Shade, Psychic, Round, Scorching Sands, Shadow Ball, Shock Wave, Signal Beam, Snore, Tera Blast, Zap Cannon [D2 +]
- **Status (29):** Ally Switch, Block, Confide, Confuse Ray, Curse, Defense Curl, Double Team [BANNED], Endure, Flash, Gravity, Helping Hand, Imprison, Iron Defense, Magic Coat, Protect, Psych Up, Rain Dance, Reflect, Rest, Rock Polish, Safeguard, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Telekinesis, Toxic

### Goomy

- **Tier:** Unbanned
- **Types:** Dragon
- **Legal Abilities:** Sap Sipper / Hydration / Gooey (H) / Neutralizing Gas (D2 +)
- **D2 / Format Changes:** +Neutralizing Gas; +Recover
- **Base Stats:** HP 45 / Atk 50 / Def 35 / SpA 55 / SpD 75 / Spe 40 (**BST 300**)
- **Weight:** 2.8 kg
- **Canonical Evolutions:** Sliggoo, Sliggoo-Hisui *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 3
- **Total Listed Moves:** 51

- **Physical (15):** Bide, Body Slam, Counter, Facade, Flail, Frustration, Iron Tail, Outrage, Poison Tail, Return, Rock Slide, Secret Power, Skitter Smack, Tackle, Take Down
- **Special (19):** Absorb, Bubble, Chilling Water, Draco Meteor, Dragon Breath, Dragon Pulse, Hidden Power [BANNED], Infestation, Mud Shot, Muddy Water, Round, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Tera Blast, Thunderbolt, Water Gun, Water Pulse
- **Status (17):** Acid Armor, Attract, Charm, Confide, Curse, Double Team [BANNED], Endure, Life Dew, Protect, Rain Dance, Recover [D2 +], Rest, Sleep Talk, Substitute, Sunny Day, Swagger, Toxic

### Jigglypuff

- **Tier:** Unbanned
- **Types:** Normal / Fairy
- **Legal Abilities:** Cute Charm / Competitive / Friend Guard (H) / Regenerator (D2 +)
- **D2 / Format Changes:** +Regenerator; +Fleur Cannon
- **Base Stats:** HP 115 / Atk 45 / Def 20 / SpA 45 / SpD 25 / Spe 20 (**BST 270**)
- **Weight:** 5.5 kg
- **Pre-evolution:** Igglybuff (prevo moves merged below)
- **Canonical Evolutions:** Wigglytuff *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 156

- **Physical (51):** Bide, Body Press, Body Slam, Bounce, Brick Break, Counter, Covet, Dig, Double Slap, Double-Edge, Drain Punch, Dynamic Punch, Endeavor, Facade, Feint Attack, Fire Punch, Fling, Focus Punch, Frustration, Gyro Ball, Headbutt, Ice Punch, Ice Spinner, Knock Off, Last Resort, Mega Kick, Mega Punch, Natural Gift, Play Rough, Pound, Power-Up Punch, Present, Punishment, Rage, Retaliate, Return, Rollout, Secret Power, Seismic Toss, Self-Destruct, Skull Bash, Steel Roller, Strength, Submission, Take Down, Thief, Thunder Punch, Trailblaze, Wake-Up Slap, Wild Charge, Zen Headbutt
- **Special (44):** Alluring Voice, Blizzard, Bubble Beam, Charge Beam, Chilling Water, Dark Pulse, Dazzling Gleam, Disarming Voice, Draining Kiss, Dream Eater, Echoed Voice, Energy Ball, Fire Blast, Flamethrower, Fleur Cannon [D2 +], Grass Knot, Hidden Power [BANNED], Hyper Voice, Ice Beam, Icy Wind, Incinerate, Magical Leaf, Misty Explosion, Mud-Slap, Psychic, Psychic Noise, Psyshock, Psywave, Round, Shadow Ball, Shock Wave, Snore, Solar Beam, Spit Up, Stored Power, Swift, Tera Blast, Thunder, Thunderbolt, Tri Attack, Uproar, Water Gun, Water Pulse, Zap Cannon
- **Status (61):** Ally Switch, Amnesia, Attract, Baton Pass [DryPass only], Calm Mind, Captivate, Charm, Confide, Copycat, Curse, Defense Curl, Detect, Disable, Double Team [BANNED], Encore, Endure, Fake Tears, Flash, Gravity, Heal Bell, Heal Pulse, Helping Hand, Light Screen, Magic Coat, Metronome, Mimic, Misty Terrain, Nasty Plot, Nightmare, Pain Split, Perish Song, Play Nice, Protect, Psych Up, Rain Dance, Recycle, Reflect, Rest, Role Play, Safeguard, Sandstorm, Screech, Sing [BANNED], Skill Swap, Sleep Talk, Snatch, Stealth Rock, Stockpile, Substitute, Sunny Day, Swagger, Swallow, Sweet Kiss, Taunt, Telekinesis, Teleport, Thunder Wave, Tickle, Toxic, Wish, Work Up

### Larvesta

- **Tier:** Unbanned
- **Types:** Bug / Fire
- **Legal Abilities:** Flame Body / Swarm (H) / Poison Heal (D2 +)
- **D2 / Format Changes:** +Poison Heal; +Defog
- **Base Stats:** HP 55 / Atk 85 / Def 55 / SpA 50 / SpD 55 / Spe 60 (**BST 360**)
- **Weight:** 28.8 kg
- **Canonical Evolutions:** Volcarona *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 62

- **Physical (21):** Acrobatics, Body Slam, Bug Bite, Double-Edge, Facade, Flame Charge, Flame Wheel, Flare Blitz, Frustration, Leech Life, Lunge, Pounce, Return, Secret Power, Skitter Smack, Take Down, Thrash, Trailblaze, U-turn, Wild Charge, Zen Headbutt
- **Special (18):** Absorb, Bug Buzz, Ember, Fire Blast, Fire Spin, Flamethrower, Giga Drain, Heat Wave, Hidden Power [BANNED], Incinerate, Overheat, Psychic, Round, Signal Beam, Snore, Solar Beam, Struggle Bug, Tera Blast
- **Status (23):** Amnesia, Attract, Calm Mind, Confide, Defog [D2 +], Double Team [BANNED], Endure, Foresight, Harden, Light Screen, Magnet Rise, Morning Sun, Protect, Rest, Safeguard, Screech, Sleep Talk, String Shot, Substitute, Sunny Day, Swagger, Toxic, Will-O-Wisp

### Litleo

- **Tier:** Unbanned
- **Types:** Fire / Normal
- **Legal Abilities:** Rivalry / Unnerve / Moxie (H)
- **D2 / Format Changes:** +Scorching Sands, +Encore
- **Base Stats:** HP 62 / Atk 50 / Def 58 / SpA 73 / SpD 54 / Spe 72 (**BST 369**)
- **Weight:** 13.5 kg
- **Canonical Evolutions:** Pyroar *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 69

- **Physical (27):** Acrobatics, Body Slam, Bulldoze, Crunch, Dig, Double-Edge, Endeavor, Facade, Fire Fang, Flame Charge, Flare Blitz, Frustration, Headbutt, Iron Tail, Payback, Psychic Fangs, Retaliate, Return, Rock Smash, Secret Power, Strength, Tackle, Take Down, Thief, Thunder Fang, Trailblaze, Wild Charge
- **Special (19):** Dark Pulse, Echoed Voice, Ember, Fire Blast, Fire Spin, Flamethrower, Heat Wave, Hidden Power [BANNED], Hyper Voice, Incinerate, Mud-Slap, Overheat, Round, Scorching Sands [D2 +], Snarl, Snore, Solar Beam, Swift, Tera Blast
- **Status (23):** Attract, Confide, Double Team [BANNED], Encore [D2 +], Endure, Entrainment, Helping Hand, Leer, Noble Roar, Protect, Rain Dance, Rest, Roar, Sleep Talk, Snatch, Substitute, Sunny Day, Swagger, Taunt, Toxic, Will-O-Wisp, Work Up, Yawn

### Litten

- **Tier:** Unbanned
- **Types:** Fire
- **Legal Abilities:** Blaze / Intimidate (H)
- **D2 / Format Changes:** +Morning Sun, +Knock Off, +Spikes
- **Base Stats:** HP 45 / Atk 65 / Def 40 / SpA 60 / SpD 40 / Spe 70 (**BST 320**)
- **Weight:** 4.3 kg
- **Canonical Evolutions:** Torracat *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 67

- **Physical (30):** Acrobatics, Bite, Body Slam, Covet, Crunch, Double Kick, Double-Edge, Endeavor, Facade, Fake Out, Fire Fang, Flame Charge, Flare Blitz, Frustration, Fury Swipes, Knock Off [D2 +], Leech Life, Lick, Outrage, Pay Day, Power Trip, Return, Revenge, Scratch, Shadow Claw, Take Down, Temper Flare, Thrash, Trailblaze, U-turn
- **Special (11):** Ember, Fire Blast, Fire Pledge, Fire Spin, Flamethrower, Heat Wave, Hidden Power [BANNED], Overheat, Round, Snore, Tera Blast
- **Status (26):** Attract, Bulk Up, Confide, Double Team [BANNED], Endure, Growl, Helping Hand, Leer, Morning Sun [D2 +], Nasty Plot, Parting Shot, Protect, Rest, Roar, Scary Face, Sleep Talk, Spikes [D2 +], Substitute, Sunny Day, Swagger, Swords Dance, Taunt, Torment, Toxic, Will-O-Wisp, Work Up

### Magnemite

- **Tier:** Unbanned
- **Types:** Electric / Steel
- **Legal Abilities:** Magnet Pull / Sturdy / Trace (D2 +)
- **D2 / Format Changes:** +Trace; -Analytic (D2 -); -Volt Switch
- **Base Stats:** HP 25 / Atk 35 / Def 70 / SpA 95 / SpD 55 / Spe 45 (**BST 325**)
- **Weight:** 6 kg
- **Gender:** N
- **Canonical Evolutions:** Magneton *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 73

- **Physical (19):** Bide, Double-Edge, Explosion, Facade, Frustration, Gyro Ball, Headbutt, Heavy Slam, Iron Head, Magnet Bomb, Natural Gift, Rage, Return, Rollout, Secret Power, Spark, Tackle, Take Down, Wild Charge
- **Special (20):** Charge Beam, Discharge, Electro Ball, Electroweb, Flash Cannon, Hidden Power [BANNED], Mirror Shot, Rising Voltage, Round, Shock Wave, Signal Beam, Snore, Sonic Boom, Steel Beam, Swift, Tera Blast, Thunder, Thunder Shock, Thunderbolt, Zap Cannon
- **Status (34):** Charge, Confide, Confuse Ray, Curse, Double Team [BANNED], Eerie Impulse, Electric Terrain, Endure, Flash, Gravity, Helping Hand, Iron Defense, Light Screen, Lock-On, Magic Coat, Magnet Rise, Metal Sound, Mimic, Protect, Psych Up, Rain Dance, Recycle, Reflect, Rest, Sandstorm, Screech, Sleep Talk, Substitute, Sunny Day, Supersonic, Swagger, Teleport, Thunder Wave, Toxic

### Marill

- **Tier:** Unbanned
- **Types:** Water / Fairy
- **Legal Abilities:** Thick Fat / Sap Sipper (H) / Lightning Rod (D2 +)
- **D2 / Format Changes:** +Lightning Rod; -Huge Power (D2 -); +Strength Sap, +Roar
- **Base Stats:** HP 70 / Atk 20 / Def 50 / SpA 20 / SpD 50 / Spe 40 (**BST 250**)
- **Weight:** 8.5 kg
- **Pre-evolution:** Azurill (prevo moves merged below)
- **Canonical Evolutions:** Azumarill *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 111

- **Physical (41):** Aqua Jet, Aqua Tail, Body Slam, Bounce, Brick Break, Brutal Swing, Bulldoze, Covet, Dig, Dive, Double-Edge, Dynamic Punch, Facade, Fling, Focus Punch, Frustration, Headbutt, Ice Punch, Ice Spinner, Iron Tail, Knock Off, Liquidation, Mega Kick, Mega Punch, Natural Gift, Play Rough, Power-Up Punch, Present, Return, Rock Smash, Rollout, Secret Power, Seismic Toss, Slam, Steel Roller, Strength, Superpower, Tackle, Take Down, Trailblaze, Waterfall
- **Special (28):** Alluring Voice, Blizzard, Bubble, Bubble Beam, Chilling Water, Disarming Voice, Draining Kiss, Future Sight, Grass Knot, Hidden Power [BANNED], Hydro Pump, Hyper Voice, Ice Beam, Icy Wind, Misty Explosion, Mud Shot, Mud-Slap, Muddy Water, Round, Scald, Snore, Surf, Swift, Tera Blast, Uproar, Water Gun, Water Pulse, Whirlpool
- **Status (42):** Amnesia, Aqua Ring, Attract, Belly Drum, Camouflage, Captivate, Charm, Confide, Copycat, Curse, Defense Curl, Double Team [BANNED], Encore, Endure, Fake Tears, Foresight, Hail, Helping Hand, Light Screen, Metronome, Mimic, Misty Terrain, Perish Song, Protect, Rain Dance, Refresh, Rest, Roar [D2 +], Sing [BANNED], Sleep Talk, Snowscape, Soak, Splash, Strength Sap [D2 +], Substitute, Supersonic, Swagger, Tail Whip, Tickle, Toxic, Water Sport, Work Up

### Mime Jr.

- **Tier:** Unbanned
- **Types:** Psychic / Fairy
- **Legal Abilities:** Soundproof / Filter / Technician (H) / Prankster (D2 +)
- **D2 / Format Changes:** +Prankster; +Moonblast
- **Base Stats:** HP 20 / Atk 25 / Def 45 / SpA 70 / SpD 90 / Spe 60 (**BST 310**)
- **Weight:** 13 kg
- **Canonical Evolutions:** Mr. Mime, Mr. Mime-Galar *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 91

- **Physical (17):** Brick Break, Covet, Double Slap, Drain Punch, Facade, Fake Out, Fling, Focus Punch, Frustration, Headbutt, Natural Gift, Pound, Return, Secret Power, Sucker Punch, Thief, Wake-Up Slap
- **Special (24):** Charge Beam, Confusion, Dazzling Gleam, Dream Eater, Future Sight, Grass Knot, Hidden Power [BANNED], Icy Wind, Infestation, Moonblast [D2 +], Mud-Slap, Psybeam, Psychic, Psyshock, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Stored Power, Thunder, Thunderbolt, Uproar
- **Status (50):** Ally Switch, Attract, Barrier, Baton Pass [DryPass only], Calm Mind, Captivate, Charm, Confide, Confuse Ray, Copycat, Double Team [BANNED], Encore, Endure, Flash, Healing Wish, Helping Hand, Hypnosis [BANNED], Light Screen, Magic Coat, Magic Room, Meditate, Mimic, Misty Terrain, Nasty Plot, Power Split, Protect, Psych Up, Psychic Terrain, Rain Dance, Recycle, Reflect, Rest, Role Play, Safeguard, Skill Swap, Sleep Talk, Snatch, Substitute, Sunny Day, Swagger, Taunt, Teeter Dance, Telekinesis, Thunder Wave, Tickle, Torment, Toxic, Trick, Trick Room, Wonder Room

### Munna

- **Tier:** Unbanned
- **Types:** Psychic
- **Legal Abilities:** Forewarn / Synchronize / Telepathy (H) / Regenerator (D2 +)
- **D2 / Format Changes:** +Regenerator; +Chilly Reception, +Recover
- **Base Stats:** HP 76 / Atk 25 / Def 45 / SpA 67 / SpD 55 / Spe 24 (**BST 292**)
- **Weight:** 23.3 kg
- **Canonical Evolutions:** Musharna *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 77

- **Physical (8):** Facade, Frustration, Gyro Ball, Return, Rock Slide, Rock Tomb, Secret Power, Zen Headbutt
- **Special (21):** Charge Beam, Dazzling Gleam, Dream Eater, Energy Ball, Expanding Force, Future Sight, Hidden Power [BANNED], Moonblast, Psybeam, Psychic, Psyshock, Psywave, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Sonic Boom, Stored Power, Swift, Synchronoise
- **Status (48):** After You, Ally Switch, Amnesia, Attract, Barrier, Baton Pass [DryPass only], Calm Mind, Chilly Reception [D2 +], Confide, Curse, Defense Curl, Double Team [BANNED], Endure, Flash, Gravity, Guard Swap, Heal Bell, Healing Wish, Helping Hand, Hypnosis [BANNED], Imprison, Light Screen, Lucky Chant, Magic Coat, Moonlight, Nightmare, Pain Split, Power Swap, Protect, Psych Up, Rain Dance, Recover [D2 +], Reflect, Rest, Safeguard, Skill Swap, Sleep Talk, Substitute, Swagger, Telekinesis, Thunder Wave, Torment, Toxic, Trick, Trick Room, Wonder Room, Worry Seed, Yawn

### Natu

- **Tier:** Unbanned
- **Types:** Psychic / Flying
- **Legal Abilities:** Synchronize / Early Bird / Magic Bounce (H)
- **D2 / Format Changes:** +Oblivion Wing
- **Base Stats:** HP 40 / Atk 50 / Def 45 / SpA 70 / SpD 45 / Spe 70 (**BST 320**)
- **Weight:** 2 kg
- **Canonical Evolutions:** Xatu *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 1
- **Total Listed Moves:** 94

- **Physical (19):** Aerial Ace, Double-Edge, Drill Peck, Dual Wingbeat, Facade, Feint Attack, Frustration, Natural Gift, Peck, Pluck, Quick Attack, Return, Secret Power, Sky Attack, Steel Wing, Sucker Punch, Thief, U-turn, Zen Headbutt
- **Special (25):** Air Cutter, Air Slash, Dazzling Gleam, Dream Eater, Expanding Force, Future Sight, Giga Drain, Grass Knot, Heat Wave, Hidden Power [BANNED], Night Shade, Oblivion Wing [D2 +], Ominous Wind, Psychic, Psyshock, Round, Shadow Ball, Signal Beam, Silver Wind, Snore, Solar Beam, Stored Power, Swift, Synchronoise, Twister
- **Status (50):** Ally Switch, Attract, Baton Pass [DryPass only], Calm Mind, Captivate, Confide, Confuse Ray, Cosmic Power, Curse, Detect, Double Team [BANNED], Endure, Feather Dance, Flash, Guard Swap, Haze, Imprison, Leer, Light Screen, Lucky Chant, Magic Coat, Magic Room, Me First, Mimic, Miracle Eye, Nightmare, Pain Split, Power Swap, Protect, Psych Up, Psycho Shift, Rain Dance, Reflect, Refresh, Rest, Roost, Simple Beam, Skill Swap, Sleep Talk, Substitute, Sunny Day, Swagger, Tailwind, Telekinesis, Teleport, Thunder Wave, Toxic, Trick, Trick Room, Wish

### Pancham

- **Tier:** Unbanned
- **Types:** Fighting
- **Legal Abilities:** Iron Fist / Mold Breaker / Scrappy (H)
- **D2 / Format Changes:** +Mach Punch, +Seed Bomb; -Swords Dance
- **Base Stats:** HP 67 / Atk 82 / Def 62 / SpA 46 / SpD 48 / Spe 43 (**BST 348**)
- **Weight:** 8 kg
- **Canonical Evolutions:** Pangoro *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 92

- **Physical (54):** Aerial Ace, Arm Thrust, Body Slam, Brick Break, Bulldoze, Circle Throw, Comet Punch, Covet, Crunch, Cut, Dig, Drain Punch, Dual Chop, Endeavor, Facade, False Swipe, Fire Punch, Fling, Focus Punch, Foul Play, Frustration, Gunk Shot, Ice Punch, Iron Head, Karate Chop, Knock Off, Lash Out, Low Kick, Low Sweep, Mach Punch [D2 +], Mega Kick, Mega Punch, Payback, Power Trip, Power-Up Punch, Retaliate, Return, Rock Slide, Rock Smash, Rock Tomb, Secret Power, Seed Bomb [D2 +], Seismic Toss, Shadow Claw, Sky Uppercut, Slash, Stone Edge, Storm Throw, Strength, Superpower, Tackle, Thunder Punch, Vital Throw, Zen Headbutt
- **Special (10):** Dark Pulse, Echoed Voice, Grass Knot, Hidden Power [BANNED], Hyper Voice, Round, Sludge Bomb, Snore, Surf, Uproar
- **Status (28):** Attract, Block, Bulk Up, Coaching, Confide, Double Team [BANNED], Endure, Entrainment, Helping Hand, Leer, Me First, Parting Shot, Protect, Quash, Quick Guard, Rain Dance, Rest, Roar, Sleep Talk, Snatch, Spite, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Work Up

### Phanpy

- **Tier:** Unbanned
- **Types:** Ground
- **Legal Abilities:** Pickup / Vessel of Ruin (D2 +)
- **D2 / Format Changes:** +Vessel of Ruin; -Sand Veil (banned); +Rapid Spin
- **Base Stats:** HP 90 / Atk 60 / Def 60 / SpA 40 / SpD 40 / Spe 40 (**BST 330**)
- **Weight:** 33.5 kg
- **Canonical Evolutions:** Donphan *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 78

- **Physical (42):** Body Slam, Bulldoze, Counter, Dig, Double-Edge, Earthquake, Endeavor, Facade, Fissure [BANNED], Flail, Frustration, Gunk Shot, Head Smash, Headbutt, Heavy Slam, High Horsepower, Ice Shard, Iron Head, Iron Tail, Knock Off, Last Resort, Natural Gift, Play Rough, Rapid Spin [D2 +], Return, Rock Slide, Rock Smash, Rock Tomb, Rollout, Sand Tomb, Secret Power, Seed Bomb, Slam, Smack Down, Stomping Tantrum, Stone Edge, Strength, Superpower, Tackle, Take Down, Thief, Trailblaze
- **Special (11):** Ancient Power, Earth Power, Echoed Voice, Hidden Power [BANNED], Hyper Voice, Mud Shot, Mud-Slap, Round, Snore, Tera Blast, Water Gun
- **Status (25):** Attract, Captivate, Charm, Confide, Curse, Defense Curl, Double Team [BANNED], Encore, Endure, Focus Energy, Growl, Helping Hand, Mimic, Odor Sleuth, Protect, Rain Dance, Rest, Roar, Sandstorm, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Toxic

### Pineco

- **Tier:** Unbanned
- **Types:** Bug
- **Legal Abilities:** Sturdy / Overcoat (H) / Thick Fat (D2 +) / Scrappy (D2 +)
- **D2 / Format Changes:** +Thick Fat, +Scrappy; +Heal Order, +Seismic Toss
- **Base Stats:** HP 50 / Atk 65 / Def 90 / SpA 35 / SpD 35 / Spe 15 (**BST 290**)
- **Weight:** 7.2 kg
- **Canonical Evolutions:** Forretress *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 80

- **Physical (39):** Bide, Body Slam, Bug Bite, Bulldoze, Counter, Dig, Double-Edge, Drill Run, Earthquake, Explosion, Facade, Flail, Frustration, Gyro Ball, Headbutt, Ice Spinner, Lunge, Natural Gift, Payback, Pin Missile, Poison Jab, Pounce, Rapid Spin, Return, Revenge, Reversal, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Rollout, Sand Tomb, Secret Power, Seed Bomb, Seismic Toss [D2 +], Self-Destruct, Strength, Tackle, Take Down
- **Special (10):** Bug Buzz, Giga Drain, Hidden Power [BANNED], Round, Snore, Solar Beam, Struggle Bug, Swift, Tera Blast, Venoshock
- **Status (31):** Attract, Captivate, Confide, Curse, Defense Curl, Double Team [BANNED], Endure, Gravity, Heal Order [D2 +], Helping Hand, Iron Defense, Light Screen, Mimic, Pain Split, Power Trick, Protect, Rain Dance, Reflect, Refresh, Rest, Sandstorm, Sleep Talk, Spikes, Stealth Rock, String Shot, Substitute, Sunny Day, Swagger, Sweet Scent, Toxic, Toxic Spikes

### Sandile

- **Tier:** Unbanned
- **Types:** Ground / Dark
- **Legal Abilities:** Intimidate / Moxie / Anger Point (H)
- **Base Stats:** HP 50 / Atk 72 / Def 35 / SpA 35 / SpD 35 / Spe 65 (**BST 292**)
- **Weight:** 15.2 kg
- **Canonical Evolutions:** Krokorok *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 80

- **Physical (39):** Aqua Tail, Assurance, Beat Up, Bite, Body Slam, Brick Break, Bulldoze, Counter, Crunch, Cut, Dig, Double-Edge, Earthquake, Facade, Fire Fang, Fling, Foul Play, Frustration, Iron Tail, Lash Out, Payback, Power Trip, Pursuit, Rage, Retaliate, Return, Rock Climb, Rock Slide, Rock Tomb, Sand Tomb, Secret Power, Shadow Claw, Skitter Smack, Stomping Tantrum, Stone Edge, Take Down, Thief, Thrash, Thunder Fang
- **Special (14):** Dark Pulse, Earth Power, Grass Knot, Hidden Power [BANNED], Incinerate, Mud Shot, Mud-Slap, Round, Scorching Sands, Sludge Bomb, Snarl, Snore, Tera Blast, Uproar
- **Status (27):** Attract, Confide, Curse, Double Team [BANNED], Embargo, Endure, Focus Energy, Helping Hand, Hone Claws, Leer, Me First, Mean Look, Protect, Rest, Roar, Sand Attack, Sandstorm, Scary Face, Sleep Talk, Snatch, Spite, Stealth Rock, Substitute, Swagger, Taunt, Torment, Toxic

### Sandygast

- **Tier:** Unbanned
- **Types:** Ghost / Ground
- **Legal Abilities:** Water Compaction / Storm Drain (D2 +)
- **D2 / Format Changes:** +Storm Drain; -Sand Veil (banned)
- **Base Stats:** HP 55 / Atk 55 / Def 80 / SpA 70 / SpD 45 / Spe 15 (**BST 320**)
- **Weight:** 70 kg
- **Canonical Evolutions:** Palossand *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 3
- **Total Listed Moves:** 72

- **Physical (12):** Astonish, Bulldoze, Earthquake, Facade, Fling, Frustration, Poltergeist, Return, Rock Slide, Rock Tomb, Sand Tomb, Stone Edge
- **Special (23):** Absorb, Ancient Power, Brine, Chilling Water, Earth Power, Energy Ball, Flash Cannon, Giga Drain, Hex, Hidden Power [BANNED], Infestation, Mega Drain, Mud Shot, Mud-Slap, Night Shade, Psychic, Round, Scorching Sands, Shadow Ball, Sludge Bomb, Snore, Spit Up, Tera Blast
- **Status (37):** After You, Amnesia, Attract, Block, Confide, Confuse Ray, Curse, Destiny Bond, Double Team [BANNED], Endure, Gravity, Harden, Hypnosis [BANNED], Imprison, Iron Defense, Pain Split, Protect, Rain Dance, Recycle, Rest, Rock Polish, Role Play, Sand Attack, Sandstorm, Scary Face, Shore Up, Skill Swap, Sleep Talk, Spite, Stealth Rock, Stockpile, Substitute, Sunny Day, Swagger, Swallow, Toxic, Trick

### Shieldon

- **Tier:** Unbanned
- **Types:** Rock / Steel
- **Legal Abilities:** Sturdy / Soundproof (H) / Heatproof (D2 +)
- **D2 / Format Changes:** +Heatproof; +Rapid Spin
- **Base Stats:** HP 30 / Atk 42 / Def 118 / SpA 42 / SpD 88 / Spe 30 (**BST 350**)
- **Weight:** 57 kg
- **Canonical Evolutions:** Bastiodon *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 78

- **Physical (31):** Body Slam, Bulldoze, Counter, Dig, Double-Edge, Earthquake, Facade, Fissure [BANNED], Frustration, Hard Press, Headbutt, Heavy Slam, Iron Head, Iron Tail, Metal Burst, Natural Gift, Rapid Spin [D2 +], Return, Rock Blast, Rock Slide, Rock Smash, Rock Tomb, Sand Tomb, Secret Power, Smack Down, Stomping Tantrum, Stone Edge, Strength, Tackle, Take Down, Trailblaze
- **Special (19):** Ancient Power, Blizzard, Earth Power, Fire Blast, Flamethrower, Flash Cannon, Hidden Power [BANNED], Ice Beam, Incinerate, Mud-Slap, Power Gem, Round, Scorching Sands, Shock Wave, Snore, Steel Beam, Tera Blast, Thunder, Thunderbolt
- **Status (28):** Attract, Captivate, Confide, Curse, Double Team [BANNED], Endure, Focus Energy, Guard Split, Iron Defense, Magnet Rise, Metal Sound, Protect, Rain Dance, Rest, Roar, Rock Polish, Sandstorm, Scary Face, Screech, Sleep Talk, Stealth Rock, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Wide Guard

### Skiploom

- **Tier:** Unbanned
- **Types:** Grass / Flying
- **Legal Abilities:** Chlorophyll / Leaf Guard / Infiltrator (H) / Natural Cure (D2 +)
- **D2 / Format Changes:** +Natural Cure; +Defog, +Beak Blast, +Healing Wish
- **Base Stats:** HP 55 / Atk 45 / Def 50 / SpA 45 / SpD 65 / Spe 80 (**BST 340**)
- **Weight:** 1 kg
- **Pre-evolution:** Hoppip (prevo moves merged below)
- **Canonical Evolutions:** Jumpluff *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 87

- **Physical (22):** Acrobatics, Aerial Ace, Beak Blast [D2 +], Bounce, Bullet Seed, Double-Edge, Endeavor, Facade, Fling, Frustration, Headbutt, Lunge, Natural Gift, Pay Day, Return, Secret Power, Seed Bomb, Tackle, Take Down, Thief, Trailblaze, U-turn
- **Special (18):** Absorb, Confusion, Dazzling Gleam, Energy Ball, Fairy Wind, Giga Drain, Grass Knot, Hidden Power [BANNED], Infestation, Leaf Storm, Magical Leaf, Mega Drain, Pollen Puff, Round, Silver Wind, Snore, Solar Beam, Tera Blast
- **Status (47):** Amnesia, Aromatherapy, Attract, Baton Pass [DryPass only], Captivate, Charm, Confide, Cotton Guard, Cotton Spore, Curse, Defense Curl, Defog [D2 +], Double Team [BANNED], Encore, Endure, Flash, Grassy Terrain, Growl, Healing Wish [D2 +], Helping Hand, Leech Seed, Light Screen, Memento, Mimic, Poison Powder, Protect, Psych Up, Rage Powder, Rain Dance, Reflect, Rest, Sleep Powder [BANNED], Sleep Talk, Splash, Strength Sap, Stun Spore, Substitute, Sunny Day, Swagger, Sweet Scent, Switcheroo, Swords Dance, Synthesis, Tail Whip, Tailwind, Toxic, Worry Seed

### Skrelp

- **Tier:** Unbanned
- **Types:** Poison / Water
- **Legal Abilities:** Poison Point / Poison Touch / Adaptability (H)
- **D2 / Format Changes:** +Mortal Spin
- **Base Stats:** HP 50 / Atk 60 / Def 60 / SpA 60 / SpD 60 / Spe 30 (**BST 320**)
- **Weight:** 7.3 kg
- **Canonical Evolutions:** Dragalge *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 5
- **Total Listed Moves:** 70

- **Physical (22):** Aqua Tail, Bounce, Dive, Dragon Tail, Facade, Feint Attack, Flip Turn, Frustration, Gunk Shot, Iron Tail, Liquidation, Mortal Spin [D2 +], Outrage, Play Rough, Poison Tail, Return, Scale Shot, Secret Power, Tackle, Take Down, Thief, Waterfall
- **Special (26):** Acid, Acid Spray, Bubble, Chilling Water, Dragon Pulse, Hidden Power [BANNED], Hydro Pump, Icy Wind, Mud Shot, Mud-Slap, Muddy Water, Round, Scald, Shadow Ball, Shock Wave, Sludge Bomb, Sludge Wave, Snore, Surf, Tera Blast, Thunderbolt, Twister, Venoshock, Water Gun, Water Pulse, Whirlpool
- **Status (22):** Acid Armor, Attract, Camouflage, Confide, Double Team [BANNED], Endure, Hail, Haze, Protect, Rain Dance, Rest, Scary Face, Sleep Talk, Smokescreen, Snowscape, Spite, Substitute, Swagger, Tail Whip, Toxic, Toxic Spikes, Venom Drench

### Stunky

- **Tier:** Unbanned
- **Types:** Poison / Dark
- **Legal Abilities:** Stench / Aftermath / Keen Eye (H) / Unaware (D2 +)
- **D2 / Format Changes:** +Unaware; +Wish
- **Base Stats:** HP 63 / Atk 63 / Def 47 / SpA 41 / SpD 41 / Spe 74 (**BST 329**)
- **Weight:** 19.2 kg
- **Canonical Evolutions:** Skuntank *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 8
- **Total Listed Moves:** 94

- **Physical (41):** Assurance, Astonish, Bite, Body Slam, Crunch, Cut, Dig, Double-Edge, Explosion, Facade, Feint, Foul Play, Frustration, Fury Cutter, Fury Swipes, Gunk Shot, Headbutt, Iron Tail, Knock Off, Lash Out, Natural Gift, Night Slash, Payback, Play Rough, Poison Jab, Poison Tail, Punishment, Pursuit, Return, Rock Smash, Scratch, Secret Power, Shadow Claw, Slash, Sucker Punch, Tail Slap, Take Down, Temper Flare, Thief, Throat Chop, Trailblaze
- **Special (20):** Acid Spray, Belch, Dark Pulse, Fire Blast, Flame Burst, Flamethrower, Hex, Hidden Power [BANNED], Incinerate, Mud-Slap, Round, Shadow Ball, Sludge Bomb, Sludge Wave, Smog, Snarl, Snore, Swift, Tera Blast, Venoshock
- **Status (33):** Attract, Captivate, Confide, Corrosive Gas, Defog, Double Team [BANNED], Endure, Focus Energy, Haze, Helping Hand, Hone Claws, Leer, Memento, Nasty Plot, Poison Gas, Protect, Rain Dance, Rest, Roar, Scary Face, Screech, Sleep Talk, Smokescreen, Snatch, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Toxic Spikes, Venom Drench, Wish [D2 +]

### Tentacool

- **Tier:** Unbanned
- **Types:** Water / Poison
- **Legal Abilities:** Clear Body / Liquid Ooze / Rain Dish (H) / Frisk (D2 +) / Fluffy (D2 +)
- **D2 / Format Changes:** +Frisk, +Fluffy; +Pain Split
- **Base Stats:** HP 40 / Atk 40 / Def 35 / SpA 50 / SpD 100 / Spe 70 (**BST 335**)
- **Weight:** 45.5 kg
- **Canonical Evolutions:** Tentacruel *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 93

- **Physical (30):** Bide, Bind, Brutal Swing, Constrict, Cross Poison, Cut, Dive, Double-Edge, Facade, Flip Turn, Frustration, Gunk Shot, Headbutt, Knock Off, Liquidation, Natural Gift, Payback, Poison Jab, Poison Sting, Pounce, Rage, Rapid Spin, Return, Secret Power, Skull Bash, Take Down, Thief, Throat Chop, Waterfall, Wrap
- **Special (33):** Acid, Acid Spray, Aurora Beam, Blizzard, Brine, Bubble, Bubble Beam, Chilling Water, Dazzling Gleam, Giga Drain, Hex, Hidden Power [BANNED], Hydro Pump, Ice Beam, Icy Wind, Infestation, Mega Drain, Mirror Coat, Mud Shot, Muddy Water, Round, Scald, Sludge Bomb, Sludge Wave, Snore, Surf, Swift, Tera Blast, Venoshock, Water Gun, Water Pulse, Whirlpool, Wring Out
- **Status (30):** Acid Armor, Acupressure, Aqua Ring, Attract, Barrier, Captivate, Confide, Confuse Ray, Curse, Double Team [BANNED], Endure, Hail, Haze, Magic Coat, Mimic, Pain Split [D2 +], Protect, Rain Dance, Reflect, Rest, Safeguard, Screech, Sleep Talk, Substitute, Supersonic, Swagger, Swords Dance, Tickle, Toxic, Toxic Spikes

### Togepi

- **Tier:** Unbanned
- **Types:** Fairy
- **Legal Abilities:** Serene Grace / Super Luck (H) / Tinted Lens (D2 +)
- **D2 / Format Changes:** +Tinted Lens; -Hustle (banned); +Shell Smash
- **Base Stats:** HP 35 / Atk 20 / Def 65 / SpA 40 / SpD 65 / Spe 20 (**BST 245**)
- **Weight:** 1.5 kg
- **Canonical Evolutions:** Togetic *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 0
- **Total Listed Moves:** 102

- **Physical (24):** Aerial Ace, Body Slam, Counter, Covet, Double-Edge, Endeavor, Facade, Fling, Frustration, Headbutt, Last Resort, Mega Kick, Mega Punch, Natural Gift, Peck, Play Rough, Pound, Present, Return, Rock Smash, Rollout, Secret Power, Seismic Toss, Zen Headbutt
- **Special (29):** Ancient Power, Dazzling Gleam, Draining Kiss, Dream Eater, Echoed Voice, Extrasensory, Fire Blast, Flamethrower, Future Sight, Grass Knot, Hidden Power [BANNED], Hyper Voice, Incinerate, Mud-Slap, Mystical Fire, Psychic, Psyshock, Round, Shadow Ball, Shock Wave, Signal Beam, Snore, Solar Beam, Stored Power, Swift, Tri Attack, Uproar, Water Pulse, Zap Cannon
- **Status (49):** After You, Attract, Baton Pass [DryPass only], Bestow, Captivate, Charm, Confide, Curse, Defense Curl, Detect, Double Team [BANNED], Encore, Endure, Flash, Follow Me, Foresight, Growl, Heal Bell, Helping Hand, Life Dew, Light Screen, Lucky Chant, Magic Coat, Metronome, Mimic, Mirror Move, Morning Sun, Nasty Plot, Protect, Psych Up, Psycho Shift, Rain Dance, Reflect, Rest, Safeguard, Shell Smash [D2 +], Sleep Talk, Soft-Boiled, Substitute, Sunny Day, Swagger, Sweet Kiss, Telekinesis, Thunder Wave, Toxic, Trick, Wish, Work Up, Yawn

### Varoom

- **Tier:** Unbanned
- **Types:** Steel / Poison
- **Legal Abilities:** Overcoat / Slow Start (H) / Motor Drive (D2 +)
- **D2 / Format Changes:** +Motor Drive; +Noxious Torque, +High Horsepower
- **Base Stats:** HP 45 / Atk 70 / Def 63 / SpA 30 / SpD 45 / Spe 47 (**BST 300**)
- **Weight:** 35 kg
- **Canonical Evolutions:** Revavroom *(NFE/LC — remember `Eviolite` is BANNED in D2!)*
- **Existing Sample Sets:** 2
- **Total Listed Moves:** 49

- **Physical (18):** Assurance, Body Slam, Bulldoze, Double-Edge, Facade, Gunk Shot, Gyro Ball, Headbutt, High Horsepower [D2 +], Iron Head, Lick, Noxious Torque [D2 +], Poison Jab, Self-Destruct, Spin Out, Take Down, Thief, Zen Headbutt
- **Special (10):** Acid Spray, Flash Cannon, Sludge, Sludge Bomb, Sludge Wave, Smog, Steel Beam, Tera Blast, Uproar, Venoshock
- **Status (21):** Curse, Endure, Haze, Iron Defense, Metal Sound, Parting Shot, Poison Gas, Protect, Rain Dance, Rest, Sandstorm, Scary Face, Screech, Sleep Talk, Substitute, Sunny Day, Swagger, Taunt, Torment, Toxic, Toxic Spikes

## 7. Sample Sets Status (24/38 Species Covered, 72 Total Sets)

### Legal Species Currently Missing Sample Sets (14 Species)

- **Delibird** (Restricted, Ice/Flying, Vital Spirit / Insomnia (H) / Mountaineer (D2 +), Spe 75)
- **Luvdisc** (Restricted, Water, Swift Swim / Hydration (H) / Regenerator (D2 +), Spe 97)
- **Parasect** (Restricted, Bug/Grass, Effect Spore / Dry Skin / Damp (H) / Thick Fat (D2 +), Spe 30)
- **Croagunk** (Unbanned, Poison/Fighting, Anticipation / Dry Skin / Poison Touch (H), Spe 50)
- **Cubchoo** (Unbanned, Ice, Slush Rush / Rattled (H) / Swift Swim (D2 +), Spe 40)
- **Dreepy** (Unbanned, Dragon/Ghost, Clear Body / Infiltrator / Cursed Body (H) / Dazzling (D2 +), Spe 82)
- **Gimmighoul** (Unbanned, Ghost, Rattled / Good as Gold (D2 +), Spe 10)
- **Litten** (Unbanned, Fire, Blaze / Intimidate (H), Spe 70)
- **Marill** (Unbanned, Water/Fairy, Thick Fat / Sap Sipper (H) / Lightning Rod (D2 +), Spe 40)
- **Munna** (Unbanned, Psychic, Forewarn / Synchronize / Telepathy (H) / Regenerator (D2 +), Spe 24)
- **Pineco** (Unbanned, Bug, Sturdy / Overcoat (H) / Thick Fat (D2 +) / Scrappy (D2 +), Spe 15)
- **Shieldon** (Unbanned, Rock/Steel, Sturdy / Soundproof (H) / Heatproof (D2 +), Spe 30)
- **Skiploom** (Unbanned, Grass/Flying, Chlorophyll / Leaf Guard / Infiltrator (H) / Natural Cure (D2 +), Spe 80)
- **Togepi** (Unbanned, Fairy, Serene Grace / Super Luck (H) / Tinted Lens (D2 +), Spe 20)

### Existing Sample Sets (72 Sets Across 24 Species)

```text
# Delcatty — Sample #2 @ Silk Scarf
Delcatty @ Silk Scarf
Ability: Normalize
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Fake Out
- Double-Edge
- Sucker Punch
- Baton Pass

# Delcatty — Sample #3 @ Mirror Herb
Delcatty @ Mirror Herb
Ability: Normalize
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Swagger
- Sucker Punch
- Return
- Foresight

# Delcatty — Sample #5 @ Leftovers
Delcatty @ Leftovers
Ability: Wonder Skin
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Calm Mind
- Shadow Ball
- Hyper Voice
- Substitute

# Delcatty — Sample #7 @ Silk Scarf
Delcatty @ Silk Scarf
Ability: Normalize
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Fake Out
- Double-Edge
- Sucker Punch
- Baton Pass

# Delcatty — Sample #8 @ Silk Scarf
Delcatty @ Silk Scarf
Ability: Normalize
EVs: 80 HP / 252 Atk / 176 Spe
Jolly Nature
- Fake Out
- Double-Edge
- Sucker Punch
- Baton Pass

# Medicham — Sample #9 @ Choice Scarf
Medicham @ Choice Scarf
Ability: Telepathy
EVs: 16 HP / 252 Atk / 240 Spe
Adamant Nature
- Close Combat
- Baton Pass
- Zen Headbutt
- Ice Punch

# Medicham — Sample #10 @ Life Orb
Medicham @ Life Orb
Ability: Telepathy
EVs: 252 SpA / 4 SpD / 252 Spe
Modest Nature
- Calm Mind
- Vacuum Wave
- Psychic
- Aura Sphere

# Medicham — Sample #11 @ Leftovers
Medicham @ Leftovers
Ability: Telepathy
EVs: 252 HP / 40 Atk / 216 Spe
Jolly Nature
- Bulk Up
- Close Combat
- Ice Punch
- Recover

# Medicham — Sample #12 @ Choice Scarf
Medicham @ Choice Scarf
Ability: Telepathy
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Psycho Cut
- Close Combat
- Ice Punch
- Trick

# Corvisquire — Sample #3 @ Sharp Beak
Corvisquire @ Sharp Beak
Ability: Wind Rider
EVs: 24 HP / 252 Atk / 232 Spe
Jolly Nature
- Brave Bird
- U-turn
- Roost
- Tailwind

# Corvisquire — Sample #4 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Unnerve
EVs: 248 HP / 252 Def / 8 Spe
Impish Nature
- Roost
- Defog
- Brave Bird
- U-turn

# Corvisquire — Sample #5 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Unnerve
EVs: 248 HP / 252 Def / 8 Spe
Impish Nature
- Roost
- Defog
- Brave Bird
- U-turn

# Corvisquire — Sample #9 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Wind Rider
EVs: 252 HP / 196 Def / 60 Spe
Impish Nature
- Brave Bird
- U-turn
- Defog
- Roost

# Corvisquire — Sample #10 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Unnerve
EVs: 252 HP / 252 Def / 4 Spe
Impish Nature
- Brave Bird
- Roost
- U-turn
- Taunt

# Corvisquire — Sample #11 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Wind Rider
EVs: 252 HP / 196 Def / 60 Spe
Impish Nature
- Brave Bird
- U-turn
- Defog
- Roost

# Corvisquire — Sample #12 @ Heavy-Duty Boots
Corvisquire @ Heavy-Duty Boots
Ability: Wind Rider
EVs: 252 HP / 196 Atk / 60 Spe
Jolly Nature
- Roost
- Brave Bird
- Tailwind
- U-turn

# Deino — Sample #12 @ Leftovers
Deino @ Leftovers
Ability: Fur Coat
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Roost
- Defog
- Knock Off
- Dragon Tail

# Dolliv — Sample #1 @ Life Orb
Dolliv @ Life Orb
Ability: Early Bird
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
- Earth Power
- Energy Ball
- Hyper Voice
- Strength Sap

# Dolliv — Sample #2 @ Life Orb
Dolliv @ Life Orb
Ability: Early Bird
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
- Earth Power
- Energy Ball
- Hyper Voice
- Strength Sap

# Dolliv — Sample #11 @ Sitrus Berry
Dolliv @ Sitrus Berry
Ability: Harvest
EVs: 64 HP / 252 SpA / 192 Spe
Modest Nature
- Hyper Voice
- Leaf Storm
- Earth Power
- Strength Sap

# Finneon — Sample #4 @ Choice Scarf
Finneon @ Choice Scarf
Ability: Stakeout
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Bouncy Bubble
- Scald
- Ice Beam
- U-turn

# Finneon — Sample #6 @ Choice Scarf
Finneon @ Choice Scarf
Ability: Stakeout
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Bouncy Bubble
- Surf
- Ice Beam
- U-turn

# Finneon — Sample #7 @ Choice Scarf
Finneon @ Choice Scarf
Ability: Stakeout
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Alluring Voice
- Surf
- Ice Beam
- U-turn

# Finneon — Sample #11 @ Choice Scarf
Finneon @ Choice Scarf
Ability: Stakeout
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- U-turn
- Hydro Pump
- Ice Beam
- Psybeam

# Geodude-Alola — Sample #1 @ Life Orb
Geodude-Alola @ Life Orb
Ability: Levitate
EVs: 252 Atk / 4 SpD / 252 Spe
Adamant Nature
- Rock Polish
- Stone Edge
- Earthquake
- Stealth Rock

# Geodude-Alola — Sample #4 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Stealth Rock
- Earthquake
- Accelerock
- Stone Edge

# Geodude-Alola — Sample #5 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Magnet Pull
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Stealth Rock
- Earthquake
- Accelerock
- Stone Edge

# Geodude-Alola — Sample #6 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Stealth Rock
- Earthquake
- Accelerock
- Stone Edge

# Geodude-Alola — Sample #7 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Stealth Rock
- Earthquake
- Accelerock
- Stone Edge

# Geodude-Alola — Sample #8 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 4 Atk / 252 Def
Impish Nature
- Earthquake
- Volt Switch
- Toxic
- Protect

# Geodude-Alola — Sample #9 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Earthquake
- Stealth Rock
- Accelerock
- Protect

# Geodude-Alola — Sample #10 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Magnet Pull
EVs: 252 HP / 252 Def / 4 Spe
Impish Nature
- Stealth Rock
- Accelerock
- Superpower
- Protect

# Geodude-Alola — Sample #11 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 252 Def / 4 SpD
Impish Nature
- Earthquake
- Stealth Rock
- Accelerock
- Protect

# Geodude-Alola — Sample #12 @ Leftovers
Geodude-Alola @ Leftovers
Ability: Levitate
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Stealth Rock
- Earthquake
- Accelerock
- Protect

# Gible — Sample #1 @ Loaded Dice
Gible @ Loaded Dice
Ability: Earth Eater
EVs: 36 HP / 252 Atk / 4 SpD / 216 Spe
Jolly Nature
- Scale Shot
- Swords Dance
- Earthquake
- Stone Edge

# Gible — Sample #3 @ Loaded Dice
Gible @ Loaded Dice
Ability: Earth Eater
EVs: 28 HP / 252 Atk / 228 Spe
Jolly Nature
- Swords Dance
- Scale Shot
- Earthquake
- Fire Fang

# Golett — Sample #2 @ Custap Berry
Golett @ Custap Berry
Ability: Sturdy
EVs: 252 Atk / 4 Def / 252 Spe
Adamant Nature
- Earthquake
- Poltergeist
- Stealth Rock
- Ice Punch

# Goomy — Sample #8 @ Heavy-Duty Boots
Goomy @ Heavy-Duty Boots
Ability: Neutralizing Gas
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
- Recover
- Draco Meteor
- Muddy Water
- Toxic

# Goomy — Sample #9 @ Leftovers
Goomy @ Leftovers
Ability: Neutralizing Gas
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
- Toxic
- Draco Meteor
- Muddy Water
- Recover

# Goomy — Sample #12 @ Leftovers
Goomy @ Leftovers
Ability: Neutralizing Gas
EVs: 252 HP / 4 SpA / 252 SpD
Calm Nature
- Recover
- Toxic
- Draco Meteor
- Mud Shot

# Jigglypuff — Sample #10 @ Air Balloon
Jigglypuff @ Air Balloon
Ability: Regenerator
EVs: 252 HP / 4 Def / 252 SpD
Sassy Nature
IVs: 0 Spe
- Fleur Cannon
- Protect
- Wish
- Teleport

# Larvesta — Sample #7 @ Heavy-Duty Boots
Larvesta @ Heavy-Duty Boots
Ability: Flame Body
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Flare Blitz
- U-turn
- Morning Sun
- Will-O-Wisp

# Litleo — Sample #1 @ Heavy-Duty Boots
Litleo @ Heavy-Duty Boots
Ability: Unnerve
EVs: 252 SpA / 4 SpD / 252 Spe
Timid Nature
- Work Up
- Fire Blast
- Hyper Voice
- Dark Pulse

# Magnemite — Sample #5 @ Leftovers
Magnemite @ Leftovers
Ability: Trace
EVs: 252 HP / 252 SpA
Modest Nature
- Protect
- Flash Cannon
- Thunderbolt
- Toxic

# Mime Jr. — Sample #3 @ Focus Sash
Mime Jr. @ Focus Sash
Ability: Prankster
EVs: 4 HP / 252 SpA / 252 Spe
Timid Nature
- Reflect
- Light Screen
- Healing Wish
- Moonblast

# Natu — Sample #1 @ Focus Sash
Natu @ Focus Sash
Ability: Magic Bounce
EVs: 248 HP / 8 SpA / 252 Spe
Timid Nature
- Light Screen
- Reflect
- Baton Pass
- Oblivion Wing

# Pancham — Sample #1 @ Life Orb
Pancham @ Life Orb
Ability: Scrappy
EVs: 44 HP / 252 Atk / 212 Spe
Jolly Nature
- Bulk Up
- Ice Punch
- Drain Punch
- Mach Punch

# Pancham — Sample #6 @ Leftovers
Pancham @ Leftovers
Ability: Scrappy
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Bulk Up
- Drain Punch
- Mach Punch
- Stone Edge

# Phanpy — Sample #8 @ Passho Berry
Phanpy @ Passho Berry
Ability: Vessel of Ruin
EVs: 252 HP / 156 Atk / 100 SpD
Adamant Nature
- Superpower
- Earthquake
- Stealth Rock
- Knock Off

# Phanpy — Sample #9 @ Assault Vest
Phanpy @ Assault Vest
Ability: Vessel of Ruin
EVs: 4 HP / 252 Atk / 252 Spe
Adamant Nature
- Earthquake
- Rapid Spin
- Play Rough
- Ice Shard

# Sandile — Sample #2 @ Focus Sash
Sandile @ Focus Sash
Ability: Intimidate
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Stealth Rock
- Taunt
- Earthquake
- Crunch

# Sandile — Sample #7 @ Choice Band
Sandile @ Choice Band
Ability: Intimidate
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Crunch
- Earthquake
- Stone Edge
- Pursuit

# Sandygast — Sample #4 @ Leftovers
Sandygast @ Leftovers
Ability: Storm Drain
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Shore Up
- Stealth Rock
- Earth Power
- Shadow Ball

# Sandygast — Sample #5 @ Leftovers
Sandygast @ Leftovers
Ability: Storm Drain
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Shore Up
- Stealth Rock
- Earth Power
- Shadow Ball

# Sandygast — Sample #6 @ Colbur Berry
Sandygast @ Colbur Berry
Ability: Water Compaction
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Stealth Rock
- Shore Up
- Earth Power
- Shadow Ball

# Skrelp — Sample #3 @ Assault Vest
Skrelp @ Assault Vest
Ability: Adaptability
EVs: 248 HP / 8 Atk / 252 SpA
Quiet Nature
- Mortal Spin
- Flip Turn
- Surf
- Shadow Ball

# Skrelp — Sample #6 @ Assault Vest
Skrelp @ Assault Vest
Ability: Adaptability
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
- Surf
- Mortal Spin
- Sludge Wave
- Flip Turn

# Skrelp — Sample #7 @ Assault Vest
Skrelp @ Assault Vest
Ability: Adaptability
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
- Surf
- Mortal Spin
- Sludge Wave
- Flip Turn

# Skrelp — Sample #8 @ Assault Vest
Skrelp @ Assault Vest
Ability: Adaptability
EVs: 252 HP / 252 SpA / 4 SpD
Modest Nature
- Surf
- Mortal Spin
- Sludge Wave
- Flip Turn

# Skrelp — Sample #10 @ Assault Vest
Skrelp @ Assault Vest
Ability: Adaptability
EVs: 252 HP / 252 SpA / 4 Spe
Modest Nature
- Scald
- Shadow Ball
- Mortal Spin
- Flip Turn

# Stunky — Sample #2 @ Black Glasses
Stunky @ Black Glasses
Ability: Aftermath
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Hone Claws
- Knock Off
- Play Rough
- Gunk Shot

# Stunky — Sample #3 @ Black Glasses
Stunky @ Black Glasses
Ability: Unaware
EVs: 252 Atk / 252 Spe
Jolly Nature
- Hone Claws
- Sucker Punch
- Knock Off
- Play Rough

# Stunky — Sample #4 @ Assault Vest
Stunky @ Assault Vest
Ability: Unaware
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Knock Off
- Pursuit
- Gunk Shot
- Sucker Punch

# Stunky — Sample #5 @ Assault Vest
Stunky @ Assault Vest
Ability: Unaware
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Knock Off
- Pursuit
- Gunk Shot
- Sucker Punch

# Stunky — Sample #6 @ Assault Vest
Stunky @ Assault Vest
Ability: Unaware
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Knock Off
- Pursuit
- Gunk Shot
- Sucker Punch

# Stunky — Sample #8 @ Lum Berry
Stunky @ Lum Berry
Ability: Unaware
EVs: 72 HP / 252 Atk / 184 Spe
Jolly Nature
- Pursuit
- Knock Off
- Gunk Shot
- Play Rough

# Stunky — Sample #9 @ Choice Band
Stunky @ Choice Band
Ability: Unaware
EVs: 4 HP / 252 Atk / 252 Spe
Jolly Nature
- Play Rough
- Knock Off
- Gunk Shot
- Sucker Punch

# Stunky — Sample #10 @ Choice Band
Stunky @ Choice Band
Ability: Unaware
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Knock Off
- Gunk Shot
- Pursuit
- Play Rough

# Tentacool — Sample #2 @ Shuca Berry
Tentacool @ Shuca Berry
Ability: Fluffy
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Swords Dance
- Knock Off
- Liquidation
- Gunk Shot

# Tentacool — Sample #11 @ Black Sludge
Tentacool @ Black Sludge
Ability: Fluffy
EVs: 252 HP / 4 Atk / 252 Def
Impish Nature
- Rapid Spin
- Knock Off
- Flip Turn
- Toxic Spikes

# Varoom — Sample #4 @ Leftovers
Varoom @ Leftovers
Ability: Motor Drive
EVs: 252 HP / 252 SpD
Careful Nature
- Parting Shot
- High Horsepower
- Noxious Torque
- Toxic Spikes

# Varoom — Sample #12 @ Black Sludge
Varoom @ Black Sludge
Ability: Motor Drive
EVs: 252 HP / 4 Def / 252 SpD
Calm Nature
- Toxic Spikes
- Noxious Torque
- High Horsepower
- Parting Shot
```
