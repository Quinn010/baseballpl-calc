# BaseballPL Pokémon Damage Calculator & Speed Tiers

Custom [Pokémon Showdown Damage Calculator](https://calc.pokemonshowdown.com/) fork and dedicated **Speed Tiers** tool supporting all 7 **Baseball Premier League (BaseballPL)** Pet Mods.

## Supported Mods
- **Touhoumons OU** (`toho`) — 138 species, Touhou custom abilities/moves/items, `Summer Backdoor` forme support
- **Deltamons OU** (`deltamon`) — 173 species, custom Megas & signature Z-Moves
- **Fusion Evolution VGC Reg C** (`gen9fevgc`) — 189 species, auto Doubles & Level 50, Tera, composite abilities (`abilityComponents`)
- **Perfect Vision D2** (`perfectd2`) — 38 species, Restricted/Unbanned micrometa & Z-Moves
- **Public Domain** (`publicdomain`) — 57 species, Megas, `Meteor Shower` weather (`Starfall`, `Mac Tonight`, `Shining Moon`), `Wonder Guard` 1 HP, triple-type `Goodra-Hisui-Real Life`
- **Six by Six** (`sixbysix`) — 36 chess-tiered forms (`King` through `Pawn`)
- **Crossover Chaos (Version C)** (`gen9crossoverchaosc`) — 50 species, Megas & signature Z-Crystals

## Features
- **One vs One (`index.html`)**: Standard Showdown calculator layout with mod switcher, Light & Dark themes, Export/Import custom sets (saved per mod in `localStorage`), and `?mod=` / `?p1=` / `?set1=` deep linking.
- **Mass Calc (`honkalculate.html`)**: One vs All & All vs One calculations across Sample Sets, Custom Sets, or All Dex (Blank).
- **Speed Tiers (`speedtiers.html`)**: Level 100/50 toggle (auto Lv. 50 for FE VGC Reg C), Speed Ladder & sortable Dex Table views, interactive **Compare My Speed** calculator, Type/VR/Priority/Ability/Mega filters, and Click-to-Calc links.

## Deploy to Netlify
The built `dist/` folder is 100% static and ready to host on Netlify with zero backend needed:

1. In Netlify, choose **Add new site → Import an existing project → GitHub** and select **`Quinn010/baseballpl-calc`**.
2. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `22`
3. Click **Deploy site** — your live HTTPS URL updates automatically whenever you push to this repository.

*(Alternatively, run `npm run build` locally and drag-and-drop the `dist/` folder to Netlify Drop.)*

## Local Build & Test
```bash
npm install
npm test        # runs @smogon/calc Jest tests, build, and ESLint
npm run build   # outputs static site to dist/
PORT=8080 node server.js
```

## Dragon Heaven Showdex Extension
For an in-battle Showdex browser extension configured for Dragon Heaven (`*.psim.us`) with all 7 BaseballPL mods, see the companion repository: **[Quinn010/baseballpl-showdex](https://github.com/Quinn010/baseballpl-showdex)**.
