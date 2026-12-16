#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ts = require(path.join(ROOT, 'calc/node_modules/typescript'));
const calcUtil = require(path.join(ROOT, 'calc/dist/util.js'));
const calcSpecies = require(path.join(ROOT, 'calc/dist/data/species.js'));
const calcMoves = require(path.join(ROOT, 'calc/dist/data/moves.js'));
const calcAbilities = require(path.join(ROOT, 'calc/dist/data/abilities.js'));
const calcItems = require(path.join(ROOT, 'calc/dist/data/items.js'));

const toID = calcUtil.toID;
const SV_SPECIES = calcSpecies.SPECIES[9];
const SV_MOVES = calcMoves.MOVES[9];
const SV_ABILITIES = calcAbilities.ABILITIES[9];
const SV_ITEMS = calcItems.ITEMS[9];
const SV_MEGA_STONES = calcItems.MEGA_STONES;

const SV_SPECIES_BY_ID = new Map(Object.entries(SV_SPECIES).map(([k, v]) => [toID(k), [k, v]]));
const SV_MOVES_BY_ID = new Map(Object.entries(SV_MOVES).map(([k, v]) => [toID(k), [k, v]]));
const SV_ABILITIES_BY_ID = new Map(SV_ABILITIES.map(a => [toID(a), a]));
const SV_ITEMS_BY_ID = new Map(SV_ITEMS.map(i => [toID(i), i]));

function loadTs(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return {};
  const src = fs.readFileSync(full, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const mod = {exports: {}};
  const sandbox = {
    exports: mod.exports,
    module: mod,
    require: () => ({}),
    console,
  };
  vm.runInNewContext(transpiled, sandbox);
  return mod.exports;
}

const VALID_TYPES = new Set([
  'Normal', 'Fighting', 'Flying', 'Poison', 'Ground', 'Rock', 'Bug', 'Ghost', 'Steel',
  'Fire', 'Water', 'Grass', 'Electric', 'Psychic', 'Ice', 'Dragon', 'Dark', 'Fairy',
  'Stellar', '???',
]);

// Load base Showdown TS datasets for NatDex moves/items/abilities/learnsets/pokedex
const PS_POKEDEX = loadTs('.sources/pokemon-showdown/data/pokedex.ts').Pokedex || {};
const PS_MOVES = loadTs('.sources/pokemon-showdown/data/moves.ts').Moves || {};
const PS_ABILITIES = loadTs('.sources/pokemon-showdown/data/abilities.ts').Abilities || {};
const PS_ITEMS = loadTs('.sources/pokemon-showdown/data/items.ts').Items || {};
const PS_LEARNSETS = loadTs('.sources/pokemon-showdown/data/learnsets.ts').Learnsets || {};
const DH2_POKEDEX = loadTs('.sources/DH2/data/pokedex.ts').Pokedex || {};
const DH2_LEARNSETS = loadTs('.sources/DH2/data/learnsets.ts').Learnsets || {};

const PS_MOVES_BY_NAME = new Map(
  Object.entries(PS_MOVES)
    .filter(([, m]) => m && m.name)
    .map(([id, m]) => [id, m])
);

const PASTES = {
  toho: [
    {id: '5a518ec431ca7157', label: '5 Setup Sweepers (awesomesamuel)'},
    {id: 'e0f1f8d26dac50e9', label: 'Tojiko Offense (chrispbacon)'},
    {id: 'c51769eea040582b', label: 'Letty Yuyu Screens (fififlutters)'},
    {id: '8ea6a31cf517e51c', label: 'Special Yuuka BO (alephsubzero)'},
    {id: 'e097343f00dca84a', label: 'Double U-turn Balance (QT)'},
    {id: '7915c280831c93ac', label: 'Utsuho Balance (chrispbacon)'},
    {id: '6330794fb123f787', label: 'Poverty Balance (fififlutters)'},
    {id: 'c093edf714d97936', label: 'Utility Luna Balance (Akira)'},
    {id: '629ffc58e91902d2', label: 'Eika Stall (QT)'},
  ],
  deltamon: [
    {id: 'c9ba4eeaccdf1100', label: 'Sample 1'},
    {id: 'e1c5e776eb0b485c', label: 'Sample 2'},
    {id: '7c3dea2a2dbac3d8', label: 'Sample 3'},
    {id: 'f7bad195b1745ac5', label: 'Sample 4'},
    {id: '4de7f4a9cc038894', label: 'Sample 5'},
  ],
  gen9fevgc: [
    {id: 'd9c97e12d5e57d84', label: 'Sample 1'},
    {id: '0dbbc0401baf7cb3', label: 'Sample 2'},
    {id: '01f001aee1750705', label: 'Sample 3'},
    {id: 'cc5df26c5271e09d', label: 'Sample 4'},
    {id: '1f1c0293b0c6d653', label: 'Sample 5'},
    {id: '7e8873ec11d7e79e', label: 'Sample 6'},
    {id: 'ad0968e247a00057', label: 'Sample 7'},
    {id: '0bf15c480a97e622', label: 'Sample 8'},
    {id: '519e9e2ee8c88ff8', label: 'Sample 9'},
    {id: '13f0c59c7f4f2f57', label: 'Sample 10'},
  ],
  perfectd2: [
    {id: '567b1f0709b039a0', label: 'Sample 1'},
    {id: 'a3facd2197d3d372', label: 'Sample 2'},
    {id: '25c0f74b0fa42afa', label: 'Sample 3'},
    {id: 'fe8dc480d6bccdc1', label: 'Sample 4'},
    {id: 'f51c903bfaeed6a5', label: 'Sample 5'},
    {id: 'c93cde9e2cf1083c', label: 'Sample 6'},
    {id: 'adf46951a1086286', label: 'Sample 7'},
    {id: '670ba96fb5410e89', label: 'Sample 8'},
    {id: 'df387590373ba883', label: 'Sample 9'},
    {id: '373de0fcc9637109', label: 'Sample 10'},
    {id: '716ca2a16aab8dc7', label: 'Sample 11'},
    {id: 'fb82b582063db6d5', label: 'Sample 12'},
    {id: 'b0cbb71609eeaa2a', label: 'Sample 13'},
  ],
  publicdomain: [
    {id: '2bf5b2b0b214b54f', label: 'Screens HO (anaconja)'},
    {id: '32bf686052c4e360', label: 'Statue Balance (anaconja)'},
    {id: '35257c18f0f3cc19', label: 'Rain Balance (Tanny89k)'},
    {id: '9a856e399e3a8b4c', label: 'Meteor Shower Balance (Tanny89k)'},
  ],
  sixbysix: [
    {id: '5a1296cc8df975b3', label: 'Sample 1'},
    {id: 'ab7169554f653acf', label: 'Sample 2'},
    {id: '7b349517dee202a2', label: 'Sample 3'},
    {id: '726242f4d7d6ca65', label: 'Sample 4'},
  ],
  gen9crossoverchaosc: [
    {id: 'a4395bd54a3690c6', label: 'Sample 1'},
    {id: 'ee65e9d1507b898b', label: 'Sample 2'},
    {id: '1d8b8f314cea25bf', label: 'Sample 3'},
  ],
};

const PD_VR = new Map();
for (const [tier, names] of [
  ['High', ['Espinas', 'Hamburger-Mega', 'Melmetal-Chisel', 'Necrozma-Lightning-Beak', 'Niagara Falls', 'Sportapex']],
  ['Mid-High', ['Crow Who Knows', 'Deoxys', 'Espinas-Zenith', 'Fug', 'Fug-Mega', 'Grapplevine', 'Iron Fisher', 'Lickitung-Parched', 'Minior Swarm', 'Prinsutinea', 'Shockhopper', 'Sub-Zero from Mortal Kombat', 'Teto', 'The Familiar Shadow', 'Tynar', 'Tynar-Mega', 'Ursaluna-Crescentmoon', 'Vespiquen']],
  ['Middle', ['Amoonguss-FairyRing', 'Applin-Wormy', 'Bibarel-Purposeless', 'EVIL Registeel', 'Floxicloak', 'Gay Bowser', 'Goodra-Hisui-Real Life', 'Llamanade', 'Mewtwo-Mega-XY', 'Moldengo', 'Questioning Statue', 'Sligma-Mega', 'Stunfisk-Galar', 'The Regent', 'The Ringer', 'Typhlosion-Hisui-Performative', 'War of the Worlds', 'Whatsappdos']],
  ['Low', ['Assist Akyuu', 'Burning Feet', 'Grimace-Alola', 'Hamburger', 'Niagara Falls-Midnight', 'Porygon10', 'Potential Vire', 'Sligma', 'Starwalker', 'Stunfisk-Galar-Mega', 'Wirescruel']],
  ['Funny', ['Big Clefable', 'Pimento', 'Pirasect', 'Rotom-Carbon Monoxide Detector']],
]) {
  for (const n of names) PD_VR.set(toID(n), tier);
}

const SPEED_ABILITIES = new Set([
  'Chlorophyll', 'Swift Swim', 'Sand Rush', 'Slush Rush', 'Surge Surfer',
  'Unburden', 'Speed Boost', 'Quick Feet', 'Rattled', 'Steadfast', 'Weak Armor',
  'Motor Drive', 'Steam Engine', 'Wind Rider', 'Protosynthesis', 'Quark Drive',
  // Mod custom speed abilities:
  'Cactus Drive', 'Sun Bathe', 'Sun Away', 'Germinate', 'Summer Bugs', 'Quickstart',
  'Protopyre', 'Prototoxin', 'Protoavian', 'Jelly-Filled Drive', 'Wind Drive', 'Jade Drive',
  'Speedy', 'Ghoul Fire', 'Frightened Cub', 'Restless Speed', 'Stormwing Matriarch',
  'Slow Bugs', // noted as speed-affecting (moves last in bracket)
]);

const MOD_META = {
  toho: {
    id: 'toho',
    name: 'Touhoumons OU',
    shortName: 'Touhoumons',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: false,
    allowsZ: false,
    hasMeteorShower: false,
    description: 'Touhou Project cast with 138 species and custom abilities/moves.',
  },
  deltamon: {
    id: 'deltamon',
    name: 'Deltamons OU',
    shortName: 'Deltamons',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: true,
    allowsZ: true,
    hasMeteorShower: false,
    description: 'Deltarune & Undertale NatDex-style OU metagame with Megas & signature Z-Moves.',
  },
  gen9fevgc: {
    id: 'gen9fevgc',
    name: 'Fusion Evolution VGC Reg C',
    shortName: 'FE VGC C',
    defaultLevel: 50,
    defaultGameType: 'Doubles',
    allowsTera: true,
    allowsMega: false,
    allowsZ: false,
    hasMeteorShower: false,
    description: 'Level 50 Doubles VGC format featuring fused species and composite abilities.',
  },
  perfectd2: {
    id: 'perfectd2',
    name: 'Perfect Vision D2',
    shortName: 'PV D2',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: false,
    allowsZ: true,
    hasMeteorShower: false,
    description: '35+1-style NatDex micrometa of buffed NFE/low-tier Pokemon (Limit One Restricted).',
  },
  publicdomain: {
    id: 'publicdomain',
    name: 'Public Domain',
    shortName: 'Public Domain',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: true,
    allowsZ: false,
    hasMeteorShower: true,
    description: 'NatDex Fakemon format with Megas and Meteor Shower weather.',
  },
  sixbysix: {
    id: 'sixbysix',
    name: 'Six by Six',
    shortName: '6x6',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: false,
    allowsZ: false,
    hasMeteorShower: false,
    description: 'Gen 9 micrometa with 6 Pokemon, each having 6 chess-themed forms (36 total).',
  },
  gen9crossoverchaosc: {
    id: 'gen9crossoverchaosc',
    name: 'Crossover Chaos (Version C)',
    shortName: 'CC Ver. C',
    defaultLevel: 100,
    defaultGameType: 'Singles',
    allowsTera: false,
    allowsMega: true,
    allowsZ: true,
    hasMeteorShower: false,
    description: 'Video game character crossover NatDex format with Megas & signature Z-Crystals.',
  },
};

function convertShowdownMove(m, baseFallback) {
  const cat = m.category || baseFallback?.category || 'Status';
  const type = VALID_TYPES.has(m.type) ? m.type : (baseFallback?.type || 'Normal');
  const bp = m.basePower !== undefined ? m.basePower : (baseFallback?.bp ?? 0);
  const out = {bp, type, category: cat};
  const priority = m.priority ?? baseFallback?.priority;
  if (priority && priority !== 0) out.priority = priority;
  if (m.multihit) out.multihit = m.multihit;
  else if (baseFallback?.multihit) out.multihit = baseFallback.multihit;
  if (m.recoil) out.recoil = m.recoil;
  else if (baseFallback?.recoil) out.recoil = baseFallback.recoil;
  if (m.hasCrashDamage || baseFallback?.hasCrashDamage) out.hasCrashDamage = true;
  if (m.mindBlownRecoil || baseFallback?.mindBlownRecoil) out.mindBlownRecoil = true;
  if (m.drain) out.drain = m.drain;
  else if (baseFallback?.drain) out.drain = baseFallback.drain;
  if (m.willCrit || baseFallback?.willCrit) out.willCrit = true;
  if (m.ignoreDefensive || baseFallback?.ignoreDefensive) out.ignoreDefensive = true;
  if (m.overrideOffensiveStat) out.overrideOffensiveStat = m.overrideOffensiveStat;
  else if (baseFallback?.overrideOffensiveStat) out.overrideOffensiveStat = baseFallback.overrideOffensiveStat;
  if (m.overrideDefensiveStat) out.overrideDefensiveStat = m.overrideDefensiveStat;
  else if (baseFallback?.overrideDefensiveStat) out.overrideDefensiveStat = baseFallback.overrideDefensiveStat;
  if (m.overrideOffensivePokemon) out.overrideOffensivePokemon = m.overrideOffensivePokemon;
  if (m.overrideDefensivePokemon) out.overrideDefensivePokemon = m.overrideDefensivePokemon;
  if (m.breaksProtect || baseFallback?.breaksProtect) out.breaksProtect = true;
  if (m.isZ || baseFallback?.isZ) out.isZ = true;
  const zp = m.zMove?.basePower || baseFallback?.zp;
  if (zp) out.zp = zp;
  if (m.secondary || m.secondaries || baseFallback?.secondaries) out.secondaries = true;
  const target = m.target || baseFallback?.target;
  if (target) out.target = target;
  if (m.self?.boosts) out.self = {boosts: m.self.boosts};
  else if (baseFallback?.self) out.self = baseFallback.self;

  const flags = m.flags || {};
  if (flags.contact || baseFallback?.makesContact) out.makesContact = true;
  if (flags.punch || baseFallback?.isPunch) out.isPunch = true;
  if (flags.bite || baseFallback?.isBite) out.isBite = true;
  if (flags.bullet || baseFallback?.isBullet) out.isBullet = true;
  if (flags.sound || baseFallback?.isSound) out.isSound = true;
  if (flags.pulse || baseFallback?.isPulse) out.isPulse = true;
  if (flags.slicing || baseFallback?.isSlicing) out.isSlicing = true;
  if (flags.wind || baseFallback?.isWind) out.isWind = true;
  return out;
}

function buildMoveMap(extraModMoves, extraNatDex = false, banMoves = new Set()) {
  const moves = {};
  for (const [name, data] of Object.entries(SV_MOVES)) {
    if (banMoves.has(name)) continue;
    moves[name] = {...data};
  }
  if (extraNatDex) {
    for (const [id, m] of PS_MOVES_BY_NAME.entries()) {
      if (!m || !m.name || m.isMax || m.isNonstandard === 'CAP' || m.isNonstandard === 'Future') continue;
      if (banMoves.has(m.name)) continue;
      if (!moves[m.name]) {
        moves[m.name] = convertShowdownMove(m);
      }
    }
  }
  if (extraModMoves) {
    for (const [id, raw] of Object.entries(extraModMoves)) {
      if (!raw) continue;
      const svPair = SV_MOVES_BY_ID.get(id);
      const psRaw = PS_MOVES[id];
      const baseFallback = svPair?.[1];
      const name = raw.name || svPair?.[0] || psRaw?.name;
      if (!name || banMoves.has(name)) continue;
      if (raw.inherit) {
        const mergedRaw = {...(psRaw || {}), ...raw};
        moves[name] = convertShowdownMove(mergedRaw, baseFallback);
      } else {
        moves[name] = convertShowdownMove(raw, baseFallback);
      }
    }
  }
  return moves;
}

function buildAbilityList(extraModAbilities, banAbilities = new Set(), extraNames = []) {
  const byId = new Map();
  for (const a of SV_ABILITIES) {
    if (!banAbilities.has(a)) byId.set(toID(a), a);
  }
  for (const a of extraNames) {
    if (a && !banAbilities.has(a) && !byId.has(toID(a))) byId.set(toID(a), a);
  }
  if (extraModAbilities) {
    for (const [id, data] of Object.entries(extraModAbilities)) {
      if (!data || data.inherit || !data.name) continue;
      if (!banAbilities.has(data.name)) {
        byId.set(toID(data.name), data.name);
      }
    }
  }
  return Array.from(byId.values()).sort((a, b) => a.localeCompare(b));
}

function buildItemData(extraModItems, {includeNatDexMegas = false, includeNatDexZCrystals = false, banItems = new Set()} = {}) {
  const byId = new Map();
  for (const item of SV_ITEMS) {
    if (!banItems.has(item)) byId.set(toID(item), item);
  }
  if (includeNatDexMegas || includeNatDexZCrystals) {
    for (const [, it] of Object.entries(PS_ITEMS)) {
      if (!it || !it.name || banItems.has(it.name)) continue;
      if (it.isNonstandard === 'CAP' || it.isNonstandard === 'Custom') continue;
      if (includeNatDexMegas && it.megaStone) byId.set(toID(it.name), it.name);
      if (includeNatDexZCrystals && it.zMove) byId.set(toID(it.name), it.name);
    }
  }
  const modMegaStones = {};
  if (extraModItems) {
    for (const [id, data] of Object.entries(extraModItems)) {
      if (!data) continue;
      const psIt = PS_ITEMS[id];
      const name = data.name || psIt?.name;
      if (!name || banItems.has(name)) continue;
      byId.set(toID(name), name);
      if (data.megaStone && typeof data.megaStone === 'string') {
        // Resolve base species when species map is ready later; store raw target mega name
        modMegaStones[name] = {__megaTarget: data.megaStone};
      } else if (data.megaStone && typeof data.megaStone === 'object') {
        modMegaStones[name] = {...data.megaStone};
      }
    }
  }
  return {
    items: Array.from(byId.values()).sort((a, b) => a.localeCompare(b)),
    rawMegaStones: modMegaStones,
  };
}

function finalizeMegaStones(rawMegaStones, speciesMap, includeBaseMegas = false) {
  const out = {};
  if (includeBaseMegas) {
    for (const [item, mapping] of Object.entries(SV_MEGA_STONES)) {
      const relevant = {};
      for (const [base, mega] of Object.entries(mapping)) {
        if (speciesMap[base] && speciesMap[mega]) relevant[base] = mega;
      }
      if (Object.keys(relevant).length) out[item] = relevant;
    }
  }
  const byId = new Map(Object.keys(speciesMap).map(n => [toID(n), n]));
  for (const [item, val] of Object.entries(rawMegaStones)) {
    if (val.__megaTarget) {
      const megaName = byId.get(toID(val.__megaTarget));
      if (!megaName) continue;
      const sp = speciesMap[megaName];
      const base = sp?.baseSpecies;
      if (base && speciesMap[base]) {
        out[item] = {[base]: megaName};
      }
    } else {
      out[item] = val;
    }
  }
  return out;
}

function linkOtherFormes(speciesMap) {
  const formsByBase = new Map();
  for (const [name, sp] of Object.entries(speciesMap)) {
    if (sp.baseSpecies && sp.baseSpecies !== name && speciesMap[sp.baseSpecies]) {
      if (!formsByBase.has(sp.baseSpecies)) formsByBase.set(sp.baseSpecies, []);
      formsByBase.get(sp.baseSpecies).push(name);
    }
  }
  for (const [baseName, formes] of formsByBase.entries()) {
    speciesMap[baseName].otherFormes = formes;
  }
}

function extractDescriptions(modDir, formatsOverride = null) {
  const desc = {abilities: {}, moves: {}, items: {}};
  if (!modDir) return desc;
  for (const [file, key] of [['abilities.ts', 'abilities'], ['moves.ts', 'moves'], ['items.ts', 'items']]) {
    const exp = loadTs(path.join(modDir, file));
    const table = exp[Object.keys(exp)[0]] || {};
    for (const [id, data] of Object.entries(table)) {
      if (!data) continue;
      const text = data.shortDesc || data.desc;
      if (text && data.name) desc[key][data.name] = text;
    }
  }
  return desc;
}

// Extract composite + hybrid ability mappings
function buildAbilityComponents() {
  const comp = {};
  const feAb = loadTs('.sources/DH2/data/mods/gen9fevgc/abilities.ts').Abilities || {};
  const baseNames = new Set(SV_ABILITIES);
  // Add alias normalizations
  const lookupBase = (s) => {
    const t = s.trim();
    if (baseNames.has(t)) return t;
    const hit = SV_ABILITIES_BY_ID.get(toID(t));
    return hit || null;
  };
  for (const [, data] of Object.entries(feAb)) {
    if (!data || data.inherit || !data.name) continue;
    const sd = (data.shortDesc || '').trim();
    let m = sd.match(/^([A-Za-z0-9' -]+?)\s*\+\s*([A-Za-z0-9' -]+?)\.?$/);
    if (!m) m = sd.match(/^(?:This Pokemon has the effects? of|Effects? of)\s+([A-Za-z0-9' -]+?)\s+and\s+([A-Za-z0-9' -]+?)\.?$/i);
    if (m) {
      const a = lookupBase(m[1]);
      const b = lookupBase(m[2]);
      if (a && b) {
        comp[data.name] = [a, b];
      }
    }
  }
  // Explicit hybrid / renamed equivalents checked in source files
  Object.assign(comp, {
    // FE VGC hybrid paradox/ruin/etc. abilities
    'Protopyre': ['Protosynthesis'],
    'Prototoxin': ['Protosynthesis', 'Poison Heal'],
    'Protoavian': ['Protosynthesis'],
    'Jelly-Filled Drive': ['Quark Drive'],
    'Wind Drive': ['Quark Drive', 'Wind Rider'],
    'Jade Drive': ['Quark Drive'],
    'Dino Might': ['Sheer Force'],
    'Dog of Ruin': ['Sword of Ruin'],
    'Skincare': ['Storm Drain'],
    'Feeding Frenzy': ['Flash Fire'],
    'Speedy Fire': ['Flash Fire'],
    'Eerie Flames': ['Flash Fire'],
    'Torsion': ['Disguise'],
    'Metagaming': ['Inner Focus', 'Competitive'],
    'Sly Slime': ['Infiltrator'],
    'Phalacrocoracimorphosis': ['Gulp Missile'],
    'Embody Aspect (Teal)': ['Embody Aspect'],
    'Embody Aspect (Wellspring)': ['Embody Aspect'],
    'Embody Aspect (Hearthflame)': ['Embody Aspect'],
    'Embody Aspect (Cornerstone)': ['Embody Aspect'],
    // Touhoumons
    'Cactus Drive': ['Quark Drive'],
    // Public Domain
    'Good as Mold': ['Good as Gold'],
    // Crossover Chaos C
    'Luigi Logic': ['Magic Bounce'],
  });
  return comp;
}

// Parse perfectd2 from generations-ps/config/formats.ts
function extractPerfectD2() {
  const code = fs.readFileSync(path.join(ROOT, '.sources/generations-ps/config/formats.ts'), 'utf8');
  const start = code.indexOf('name: "[Gen 9] ND Perfect Vision [D2]"');
  const end = code.indexOf('name: "[Gen 7] Perfect Vision [E1]"');
  const block = code.slice(start, end);

  const extractList = (label) => {
    const m = block.match(new RegExp(label + ':\\s*\\[([\\s\\S]*?)\\],'));
    if (!m) return [];
    return [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
  };
  const ruleset = extractList('ruleset');
  const banlist = extractList('banlist');
  const unbanlist = extractList('unbanlist');
  const restricted = extractList('restricted');

  const banSet = new Set(banlist);
  const restrictedSet = new Set();
  const speciesMap = {};
  const speciesFullAbilities = {};
  const extraLearnsets = {}; // id -> Set(moveName)
  const speciesTier = {};

  const normalizeName = (raw) => {
    if (raw.endsWith('-Base')) return raw.slice(0, -5);
    return raw;
  };

  const addD2Species = (rawName, isRest) => {
    const name = normalizeName(rawName);
    const id = toID(name);
    const svEntry = SV_SPECIES_BY_ID.get(id);
    const psEntry = PS_POKEDEX[id];
    if (!svEntry && !psEntry) return false; // skips Booster Energy, Noxious Torque, Mountaineer, Heatproof
    const svData = svEntry?.[1];
    const abs = [];
    if (psEntry?.abilities) {
      for (const slot of ['0', '1', 'H', 'S']) {
        const a = psEntry.abilities[slot];
        if (a && !banSet.has(a) && !abs.includes(a)) abs.push(a);
      }
    } else if (svData?.abilities?.['0'] && !banSet.has(svData.abilities['0'])) {
      abs.push(svData.abilities['0']);
    }
    const baseData = svData ? JSON.parse(JSON.stringify(svData)) : {
      types: psEntry.types,
      bs: {
        hp: psEntry.baseStats.hp,
        at: psEntry.baseStats.atk,
        df: psEntry.baseStats.def,
        sa: psEntry.baseStats.spa,
        sd: psEntry.baseStats.spd,
        sp: psEntry.baseStats.spe,
      },
      weightkg: psEntry.weightkg || 10,
      gender: psEntry.gender,
      nfe: true,
    };
    delete baseData.otherFormes;
    speciesMap[name] = {
      ...baseData,
      abilities: abs.length ? {'0': abs[0]} : {0: ''},
    };
    speciesFullAbilities[name] = abs;
    extraLearnsets[id] = new Set();
    if (isRest) {
      restrictedSet.add(id);
      speciesTier[name] = 'Restricted';
    } else {
      speciesTier[name] = 'Unbanned';
    }
    return true;
  };

  for (const r of restricted) addD2Species(r, true);
  for (const u of unbanlist) addD2Species(u, false);

  const byId = new Map(Object.keys(speciesMap).map(n => [toID(n), n]));
  const moves = buildMoveMap(null, true, new Set());
  const movesById = new Map(Object.keys(moves).map(n => [toID(n), n]));
  const abilities = buildAbilityList(null, banSet, ['Mountaineer', 'Heatproof']);
  const abilitiesById = new Map(abilities.map(a => [toID(a), a]));

  for (const rule of ruleset) {
    if (!rule.startsWith('#')) continue;
    const body = rule.slice(1);
    const monIdMatch = body.match(/^([a-z0-9]+)/);
    if (!monIdMatch) continue;
    const monName = byId.get(monIdMatch[1]);
    if (!monName) {
      console.warn('D2 rule unresolved mon:', rule);
      continue;
    }
    const rest = body.slice(monIdMatch[1].length);
    const ops = [...rest.matchAll(/([+-])([a-z0-9]+)/g)];
    for (const [, op, tok] of ops) {
      if (abilitiesById.has(tok)) {
        const abName = abilitiesById.get(tok);
        const list = speciesFullAbilities[monName];
        if (op === '+') {
          if (!list.includes(abName)) list.push(abName);
        } else {
          const idx = list.indexOf(abName);
          if (idx >= 0) list.splice(idx, 1);
        }
        if (list.length) speciesMap[monName].abilities = {'0': list[0]};
      } else if (movesById.has(tok)) {
        const mvName = movesById.get(tok);
        if (!extraLearnsets[toID(monName)]) extraLearnsets[toID(monName)] = new Set();
        if (op === '+') extraLearnsets[toID(monName)].add(mvName);
        else extraLearnsets[toID(monName)].add('-' + mvName);
      } else {
        console.warn('D2 rule unknown token:', rule, op + tok);
      }
    }
  }

  const {items, rawMegaStones} = buildItemData(null, {
    includeNatDexZCrystals: true,
    banItems: banSet,
  });
  const megaStones = finalizeMegaStones(rawMegaStones, speciesMap, false);

  // Build learnsets merging PS + DH2 + ruleset +/- moves
  const learnsetsBySpecies = {};
  for (const spName of Object.keys(speciesMap)) {
    const id = toID(spName);
    const ls = new Set();
    const srcLs = PS_LEARNSETS[id]?.learnset || DH2_LEARNSETS[id]?.learnset || {};
    for (const mvId of Object.keys(srcLs)) {
      const mvName = PS_MOVES[mvId]?.name || Object.keys(moves).find(n => toID(n) === mvId);
      if (mvName && moves[mvName]) ls.add(mvName);
    }
    for (const tok of extraLearnsets[id] || []) {
      if (tok.startsWith('-')) ls.delete(tok.slice(1));
      else ls.add(tok);
    }
    learnsetsBySpecies[spName] = Array.from(ls);
  }

  return {
    species: speciesMap,
    speciesFullAbilities,
    speciesTier,
    restrictedIds: restrictedSet,
    moves,
    abilities,
    items,
    megaStones,
    descriptions: {abilities: {}, moves: {}, items: {}},
    learnsetsBySpecies,
  };
}

function collectFullLearnset(modLearnsets, id, dexTable, extraBasePokedex, extraBaseLearnsets, visited = new Set()) {
  if (visited.has(id)) return new Set();
  visited.add(id);
  const out = new Set();
  const entry = modLearnsets[id] || extraBaseLearnsets[id];
  if (entry?.learnset) {
    for (const mv of Object.keys(entry.learnset)) out.add(mv);
  }
  const sp = dexTable[id] || extraBasePokedex[id];
  if (sp?.prevo) {
    for (const mv of collectFullLearnset(modLearnsets, toID(sp.prevo), dexTable, extraBasePokedex, extraBaseLearnsets, visited)) out.add(mv);
  }
  if (sp?.baseSpecies && toID(sp.baseSpecies) !== id) {
    for (const mv of collectFullLearnset(modLearnsets, toID(sp.baseSpecies), dexTable, extraBasePokedex, extraBaseLearnsets, visited)) out.add(mv);
  }
  if (sp?.changesFrom) {
    for (const mv of collectFullLearnset(modLearnsets, toID(sp.changesFrom), dexTable, extraBasePokedex, extraBaseLearnsets, visited)) out.add(mv);
  }
  return out;
}

function extractShowdownMod(modId, cfg) {
  const dir = cfg.dir;
  const modDex = loadTs(path.join(dir, 'pokedex.ts')).Pokedex || {};
  const modFmt = loadTs(path.join(dir, 'formats-data.ts')).FormatsData || {};
  const modMoves = loadTs(path.join(dir, 'moves.ts')).Moves || {};
  const modAbilities = loadTs(path.join(dir, 'abilities.ts')).Abilities || {};
  const modItems = loadTs(path.join(dir, 'items.ts')).Items || {};
  const modLearnsets = loadTs(path.join(dir, 'learnsets.ts')).Learnsets || {};

  const speciesMap = {};
  const speciesFullAbilities = {};
  const speciesTier = {};

  // First pass: check which base species are legal if mod filters by formats-data tier
  const isIdLegal = (id, data) => {
    const fmt = modFmt[id];
    if (cfg.skipInherit && data.inherit) return false;
    if (cfg.allowedTiers) {
      if (fmt?.tier && cfg.allowedTiers.has(fmt.tier)) return true;
      if (fmt?.tier && !cfg.allowedTiers.has(fmt.tier)) return false;
      // If missing from formats-data, allow only if baseSpecies is legal and not banned
      if (data.baseSpecies && cfg.allowSubformesOfLegal) {
        const baseId = toID(data.baseSpecies);
        const baseFmt = modFmt[baseId];
        if (baseFmt?.tier && cfg.allowedTiers.has(baseFmt.tier)) return true;
      }
      return false;
    }
    return true;
  };

  for (const [id, raw] of Object.entries(modDex)) {
    if (!raw) continue;
    if (!isIdLegal(id, raw)) continue;
    const baseEntry = raw.inherit ? (DH2_POKEDEX[id] || PS_POKEDEX[id] || {}) : {};
    const merged = {...baseEntry, ...raw};
    if (!merged.name || !merged.types || !merged.baseStats) continue;
    const abs = [];
    if (merged.abilities) {
      for (const slot of ['0', '1', 'H', 'S']) {
        const a = merged.abilities[slot];
        if (a && !cfg.banAbilities?.has(a) && !abs.includes(a)) abs.push(a);
      }
    }
    const fmt = modFmt[id];
    const baseFmt = merged.baseSpecies ? modFmt[toID(merged.baseSpecies)] : null;
    let tierLabel = cfg.tierOverride?.(merged.name, fmt || baseFmt) || fmt?.tier || baseFmt?.tier || cfg.defaultTier || '';
    speciesTier[merged.name] = tierLabel;

    speciesMap[merged.name] = {
      types: [...merged.types],
      bs: {
        hp: merged.baseStats.hp,
        at: merged.baseStats.atk,
        df: merged.baseStats.def,
        sa: merged.baseStats.spa,
        sd: merged.baseStats.spd,
        sp: merged.baseStats.spe,
      },
      weightkg: merged.weightkg || 50,
      ...(merged.gender ? {gender: merged.gender} : {}),
      abilities: {'0': abs[0] || ''},
      ...(merged.baseSpecies && merged.baseSpecies !== merged.name ? {baseSpecies: merged.baseSpecies} : {}),
    };
    speciesFullAbilities[merged.name] = abs;
  }

  linkOtherFormes(speciesMap);

  const moves = buildMoveMap(modMoves, cfg.natDex, cfg.banMoves || new Set());
  const abilities = buildAbilityList(modAbilities, cfg.banAbilities || new Set());
  const {items, rawMegaStones} = buildItemData(modItems, {
    includeNatDexMegas: cfg.natDex && cfg.allowsMega,
    includeNatDexZCrystals: false, // generic Z crystals handled per formats
    banItems: cfg.banItems || new Set(),
  });
  const megaStones = finalizeMegaStones(rawMegaStones, speciesMap, false);
  const descriptions = extractDescriptions(dir);

  const movesById = new Map(Object.keys(moves).map(n => [toID(n), n]));
  const learnsetsBySpecies = {};
  for (const spName of Object.keys(speciesMap)) {
    const id = toID(spName);
    const lsIds = collectFullLearnset(modLearnsets, id, modDex, DH2_POKEDEX, DH2_LEARNSETS);
    const resolved = [];
    for (const mvId of lsIds) {
      const mName = movesById.get(mvId);
      if (mName) resolved.push(mName);
    }
    learnsetsBySpecies[spName] = resolved;
  }

  return {
    species: speciesMap,
    speciesFullAbilities,
    speciesTier,
    restrictedIds: new Set(),
    moves,
    abilities,
    items,
    megaStones,
    descriptions,
    learnsetsBySpecies,
  };
}

// Parse Pokepaste raw text into Showdown sets
const STAT_MAP = {HP: 'hp', Atk: 'at', Def: 'df', SpA: 'sa', SpD: 'sd', Spe: 'sp'};
const INV_STAT_MAP = {hp: 'hp', at: 'atk', df: 'def', sa: 'spa', sd: 'spd', sp: 'spe'};

function parseShowdownPaste(text) {
  const blocks = text.replace(/\r\n/g, '\n').trim().split(/\n{2,}/);
  const sets = [];
  for (const block of blocks) {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    let first = lines[0];
    let item = '';
    const atIdx = first.lastIndexOf(' @ ');
    if (atIdx !== -1) {
      item = first.slice(atIdx + 3).trim();
      first = first.slice(0, atIdx).trim();
    }
    let gender = '';
    if (first.endsWith(' (M)')) {
      gender = 'M';
      first = first.slice(0, -4).trim();
    } else if (first.endsWith(' (F)')) {
      gender = 'F';
      first = first.slice(0, -4).trim();
    }
    let species = first;
    let nickname = '';
    const parenMatch = first.match(/^(.*?)\s*\(([^()]+)\)$/);
    if (parenMatch) {
      nickname = parenMatch[1].trim();
      species = parenMatch[2].trim();
    }

    const setObj = {
      species,
      nickname,
      ...(gender ? {gender} : {}),
      ...(item ? {item} : {}),
      moves: [],
    };

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith('Ability:')) {
        setObj.ability = line.slice(8).trim();
      } else if (line.startsWith('Level:')) {
        const lvl = parseInt(line.slice(6).trim(), 10);
        if (!Number.isNaN(lvl)) setObj.level = lvl;
      } else if (line.startsWith('Tera Type:')) {
        const tt = line.slice(9).trim();
        if (tt && tt !== '???') setObj.teraType = tt;
      } else if (line.startsWith('EVs:')) {
        const evs = {};
        for (const part of line.slice(4).split('/')) {
          const m = part.trim().match(/^(\d+)\s+(HP|Atk|Def|SpA|SpD|Spe)$/i);
          if (m) {
            const k = STAT_MAP[Object.keys(STAT_MAP).find(s => s.toLowerCase() === m[2].toLowerCase())];
            if (k) evs[k] = parseInt(m[1], 10);
          }
        }
        if (Object.keys(evs).length) setObj.evs = evs;
      } else if (line.startsWith('IVs:')) {
        const ivs = {};
        for (const part of line.slice(4).split('/')) {
          const m = part.trim().match(/^(\d+)\s+(HP|Atk|Def|SpA|SpD|Spe)$/i);
          if (m) {
            const k = STAT_MAP[Object.keys(STAT_MAP).find(s => s.toLowerCase() === m[2].toLowerCase())];
            if (k) ivs[k] = parseInt(m[1], 10);
          }
        }
        if (Object.keys(ivs).length) setObj.ivs = ivs;
      } else if (line.endsWith(' Nature')) {
        setObj.nature = line.slice(0, -7).trim();
      } else if (line.startsWith('-')) {
        const mv = line.replace(/^-\s*/, '').replace(/\[(\w+)\]/g, ' $1').trim();
        if (mv) setObj.moves.push(mv);
      }
    }
    sets.push(setObj);
  }
  return sets;
}

async function main() {
  console.log('Building mod datasets...');
  const abilityComponents = buildAbilityComponents();

  const modsData = {
    toho: extractShowdownMod('toho', {
      dir: '.sources/pokemon-showdown/data/mods/gen9touhoumons',
      natDex: false,
      allowsMega: false,
      defaultTier: 'Petmod',
    }),
    deltamon: extractShowdownMod('deltamon', {
      dir: '.sources/DH2/data/mods/deltamon',
      natDex: true,
      allowsMega: true,
      allowedTiers: new Set(['DM OU', 'DM NFE']),
      allowSubformesOfLegal: true,
      banAbilities: new Set(['Arena Trap', 'Shadow Tag', 'Moody']),
      banMoves: new Set(['Shed Tail', 'Baton Pass', 'Assist', 'Last Respects']),
      banItems: new Set(["King's Rock", 'Quick Claw', 'Razor Fang', 'Prismatic Omega Petal', 'Soul Collective']),
    }),
    gen9fevgc: extractShowdownMod('gen9fevgc', {
      dir: '.sources/DH2/data/mods/gen9fevgc',
      natDex: false,
      allowsMega: false,
      skipInherit: true,
      allowedTiers: new Set(['Reg A', 'Reg B', 'Reg C', 'Reg A NFE', 'Reg A LC', 'Reg B LC', 'Reg C LC']),
      allowSubformesOfLegal: true,
    }),
    perfectd2: extractPerfectD2(),
    publicdomain: extractShowdownMod('publicdomain', {
      dir: '.sources/DH2/data/mods/publicdomain',
      natDex: true,
      allowsMega: true,
      allowedTiers: new Set(['PD']),
      banMoves: new Set(['Baton Pass']),
      tierOverride: (name) => PD_VR.get(toID(name)) || 'PD',
    }),
    sixbysix: extractShowdownMod('sixbysix', {
      dir: '.sources/DH2/data/mods/sixbysix',
      natDex: false,
      allowsMega: false,
      skipInherit: true,
      allowedTiers: new Set(['King', 'Queen', 'Bishop', 'Knight', 'Rook', 'Pawn']),
    }),
    gen9crossoverchaosc: extractShowdownMod('gen9crossoverchaosc', {
      dir: '.sources/DH2/data/mods/gen9crossoverchaosc',
      natDex: true,
      allowsMega: true,
      allowedTiers: new Set(['CC OU']),
      banItems: new Set([
        'Buginium Z', 'Darkinium Z', 'Dragonium Z', 'Electrium Z', 'Fairium Z', 'Fightinium Z',
        'Firium Z', 'Flyinium Z', 'Ghostium Z', 'Grassium Z', 'Groundium Z', 'Icium Z',
        'Normalium Z', 'Poisonium Z', 'Psychium Z', 'Rockium Z', 'Steelium Z', 'Waterium Z',
      ]),
    }),
  };

  // Fetch Pokepastes and build SETDEX_MODS & sample spreads
  const SETDEX_MODS = {};
  const sampleSpreadsByMod = {};
  const pokeStatsReport = {};

  for (const [modId, pasteList] of Object.entries(PASTES)) {
    const md = modsData[modId];
    const spById = new Map(Object.keys(md.species).map(n => [toID(n), n]));
    const mvById = new Map(Object.keys(md.moves).map(n => [toID(n), n]));
    const abById = new Map(md.abilities.map(a => [toID(a), a]));
    const itById = new Map(md.items.map(i => [toID(i), i]));
    const megasById = new Map(Object.entries(md.megaStones).map(([k, v]) => [toID(k), v]));

    SETDEX_MODS[modId] = {};
    sampleSpreadsByMod[modId] = new Map();
    let totalParsed = 0;
    let totalMatched = 0;
    const warnings = [];

    for (let idx = 0; idx < pasteList.length; idx++) {
      const p = pasteList[idx];
      const res = await fetch(`https://pokepast.es/${p.id}/raw`);
      if (!res.ok) throw new Error(`Failed pokepaste ${p.id}: ${res.status}`);
      const txt = await res.text();
      const parsed = parseShowdownPaste(txt);
      totalParsed += parsed.length;

      for (const s of parsed) {
        let spKey = spById.get(toID(s.species));
        if (!spKey && s.species.endsWith('-Base')) spKey = spById.get(toID(s.species.slice(0, -5)));
        if (!spKey) {
          warnings.push(`Unresolved species in ${modId} (${p.id}): "${s.species}"`);
          continue;
        }
        totalMatched++;

        const resolvedItem = s.item ? (itById.get(toID(s.item)) || s.item) : undefined;
        const resolvedAb = s.ability ? (abById.get(toID(s.ability)) || s.ability) : undefined;
        const resolvedMoves = [];
        for (const m of s.moves.slice(0, 4)) {
          let mKey = mvById.get(toID(m));
          if (!mKey && m.startsWith('Hidden Power ')) {
            // keep exact Hidden Power <Type> name if SV_MOVES has it
            mKey = Object.keys(md.moves).find(x => toID(x) === toID(m));
          }
          if (!mKey) {
            warnings.push(`Unresolved move in ${modId} (${p.id}) for ${spKey}: "${m}"`);
            resolvedMoves.push(m);
          } else {
            resolvedMoves.push(mKey);
          }
        }

        const cleanSet = {
          ...(s.level ? {level: s.level} : (MOD_META[modId].defaultLevel !== 100 ? {level: MOD_META[modId].defaultLevel} : {})),
          ...(resolvedAb ? {ability: resolvedAb} : {}),
          ...(resolvedItem ? {item: resolvedItem} : {}),
          nature: s.nature || 'Serious',
          ...(s.teraType && VALID_TYPES.has(s.teraType) ? {teraType: s.teraType} : {}),
          ...(s.evs ? {evs: s.evs} : {}),
          ...(s.ivs ? {ivs: s.ivs} : {}),
          moves: resolvedMoves,
        };

        if (!SETDEX_MODS[modId][spKey]) SETDEX_MODS[modId][spKey] = {};
        const itemTag = resolvedItem ? ` @ ${resolvedItem}` : '';
        let setTitle = `Sample #${idx + 1}${itemTag}`;
        let suffix = 2;
        while (SETDEX_MODS[modId][spKey][setTitle]) {
          setTitle = `Sample #${idx + 1}${itemTag} (${suffix++})`;
        }
        SETDEX_MODS[modId][spKey][setTitle] = cleanSet;

        if (!sampleSpreadsByMod[modId].has(spKey)) sampleSpreadsByMod[modId].set(spKey, []);
        sampleSpreadsByMod[modId].get(spKey).push({
          setName: setTitle,
          nature: cleanSet.nature,
          speEV: cleanSet.evs?.sp || 0,
          speIV: cleanSet.ivs?.sp ?? 31,
          item: resolvedItem || '',
          ability: resolvedAb || '',
        });

        // If holding a mod Mega Stone, also synthesize the Mega set directly under Mega species!
        const megaMapping = resolvedItem ? megasById.get(toID(resolvedItem)) : null;
        const megaName = megaMapping?.[spKey];
        if (megaName && md.species[megaName]) {
          const megaAb = md.species[megaName].abilities?.['0'] || resolvedAb;
          const megaSet = {
            ...cleanSet,
            ...(megaAb ? {ability: megaAb} : {}),
          };
          if (!SETDEX_MODS[modId][megaName]) SETDEX_MODS[modId][megaName] = {};
          let mTitle = setTitle + ' [Mega]';
          let ms = 2;
          while (SETDEX_MODS[modId][megaName][mTitle]) {
            mTitle = `${setTitle} [Mega ${ms++}]`;
          }
          SETDEX_MODS[modId][megaName][mTitle] = megaSet;
          if (!sampleSpreadsByMod[modId].has(megaName)) sampleSpreadsByMod[modId].set(megaName, []);
          sampleSpreadsByMod[modId].get(megaName).push({
            setName: mTitle,
            nature: megaSet.nature,
            speEV: megaSet.evs?.sp || 0,
            speIV: megaSet.ivs?.sp ?? 31,
            item: resolvedItem || '',
            ability: megaAb || '',
          });
        }
      }
    }

    // Fallback random sets for Toho species missing sample sets
    if (modId === 'toho') {
      const randPath = path.join(ROOT, '.sources/pokemon-showdown/data/random-battles/gen9touhoumons/random-sets.json');
      if (fs.existsSync(randPath)) {
        const randJson = JSON.parse(fs.readFileSync(randPath, 'utf8'));
        let fbCount = 0;
        for (const spKey of Object.keys(md.species)) {
          if (SETDEX_MODS[modId][spKey]) continue;
          const rEntry = randJson[toID(spKey)];
          if (!rEntry || !rEntry.sets || !rEntry.sets.length) continue;
          const rs = rEntry.sets[0];
          const mvPool = (rs.movepool || []).slice(0, 4).map(m => mvById.get(toID(m)) || m);
          const abPool = (rs.abilities || []).map(a => abById.get(toID(a)) || a);
          const bs = md.species[spKey].bs;
          const isPhys = bs.at >= bs.sa;
          const fallbackSet = {
            ability: abPool[0] || md.species[spKey].abilities?.['0'] || '',
            item: 'Heavy-Duty Boots',
            nature: bs.sp >= 90 ? (isPhys ? 'Jolly' : 'Timid') : (isPhys ? 'Adamant' : 'Modest'),
            evs: isPhys ? {hp: 4, at: 252, sp: 252} : {hp: 4, sa: 252, sp: 252},
            moves: mvPool.length ? mvPool : ['Protect'],
          };
          SETDEX_MODS[modId][spKey] = {'Random Battle Set': fallbackSet};
          fbCount++;
        }
        console.log(`  toho random-sets fallback added for ${fbCount} species`);
      }
    }

    pokeStatsReport[modId] = {totalParsed, totalMatched, speciesWithSets: Object.keys(SETDEX_MODS[modId]).length, warnings};
    console.log(`  ${modId}: species=${Object.keys(md.species).length}, moves=${Object.keys(md.moves).length}, abilities=${md.abilities.length}, items=${md.items.length}, pastes=${totalMatched}/${totalParsed} matched (${Object.keys(SETDEX_MODS[modId]).length} mons with sets)`);
    if (warnings.length) {
      for (const w of warnings.slice(0, 10)) console.warn('   WARN:', w);
      if (warnings.length > 10) console.warn(`   ... and ${warnings.length - 10} more warnings`);
    }
  }

  // Write calc/src/data/mods_data.ts
  const modIdsUnion = Object.keys(MOD_META).map(k => `'${k}'`).join(' | ');
  const modsSpeciesExport = {};
  const modsMovesExport = {};
  const modsAbilitiesExport = {};
  const modsItemsExport = {};
  const modsMegaStonesExport = {};
  const modsDescExport = {};
  const speedTiersData = {};

  for (const modId of Object.keys(MOD_META)) {
    const md = modsData[modId];
    modsSpeciesExport[modId] = md.species;
    modsMovesExport[modId] = md.moves;
    modsAbilitiesExport[modId] = md.abilities;
    modsItemsExport[modId] = md.items;
    modsMegaStonesExport[modId] = md.megaStones;
    modsDescExport[modId] = md.descriptions;

    // Build Speed Tiers entries sorted by Base Spe descending
    const monsList = Object.entries(md.species).map(([name, sp]) => {
      const lsMoves = md.learnsetsBySpecies[name] || [];
      const priorityMoves = [];
      const seenMv = new Set();
      for (const mvName of lsMoves) {
        const mv = md.moves[mvName];
        if (!mv || !mv.priority || mv.priority <= 0 || mv.category === 'Status') continue;
        if (seenMv.has(mvName)) continue;
        seenMv.add(mvName);
        priorityMoves.push({name: mvName, priority: mv.priority, type: mv.type, bp: mv.bp});
      }
      priorityMoves.sort((a, b) => b.priority - a.priority || b.bp - a.bp);

      const fullAbs = md.speciesFullAbilities[name] || [];
      const speedAbilities = fullAbs.filter(a => SPEED_ABILITIES.has(a));
      const samples = sampleSpreadsByMod[modId]?.get(name) || [];

      return {
        name,
        types: sp.types,
        baseStats: {
          hp: sp.bs.hp,
          atk: sp.bs.at,
          def: sp.bs.df,
          spa: sp.bs.sa,
          spd: sp.bs.sd,
          spe: sp.bs.sp,
        },
        abilities: fullAbs,
        tier: md.speciesTier[name] || '',
        isMega: name.includes('-Mega') || name.endsWith('-Zenith') || name.endsWith('-Tanned'),
        isRestricted: md.restrictedIds.has(toID(name)),
        sampleCount: samples.length,
        sampleSets: samples,
        speedAbilities,
        priorityMoves,
      };
    }).sort((a, b) => b.baseStats.spe - a.baseStats.spe || a.name.localeCompare(b.name));

    speedTiersData[modId] = {
      meta: MOD_META[modId],
      species: monsList,
    };
  }

  const tsContent = `/* eslint-disable */
// AUTO-GENERATED BY scripts/extract-mods.mjs. DO NOT EDIT BY HAND.
import type * as I from './interface';
import type {SpeciesData} from './species';
import type {MoveData} from './moves';

export type ModId = ${modIdsUnion};

export const MOD_IDS: ModId[] = ${JSON.stringify(Object.keys(MOD_META))};

export interface ModMeta {
  id: ModId;
  name: string;
  shortName: string;
  defaultLevel: number;
  defaultGameType: I.GameType;
  allowsTera: boolean;
  allowsMega: boolean;
  allowsZ: boolean;
  hasMeteorShower: boolean;
  description: string;
}

export const MOD_META: Record<ModId, ModMeta> = ${JSON.stringify(MOD_META, null, 2)} as Record<ModId, ModMeta>;

export const MOD_ABILITY_COMPONENTS: {[abilityName: string]: string[]} = ${JSON.stringify(abilityComponents, null, 2)};

export const MOD_SPECIES: Record<ModId, {[name: string]: SpeciesData}> = ${JSON.stringify(modsSpeciesExport)};

export const MOD_MOVES: Record<ModId, {[name: string]: MoveData}> = ${JSON.stringify(modsMovesExport)};

export const MOD_ABILITIES: Record<ModId, string[]> = ${JSON.stringify(modsAbilitiesExport)};

export const MOD_ITEMS: Record<ModId, string[]> = ${JSON.stringify(modsItemsExport)};

export const MOD_MEGA_STONES: Record<ModId, {[item: string]: {[baseSpecies: string]: string}}> = ${JSON.stringify(modsMegaStonesExport)};

export const MOD_DESCRIPTIONS: Record<ModId, {
  abilities: {[name: string]: string};
  moves: {[name: string]: string};
  items: {[name: string]: string};
}> = ${JSON.stringify(modsDescExport)};
`;

  fs.writeFileSync(path.join(ROOT, 'calc/src/data/mods_data.ts'), tsContent);

  // CRITICAL: build script parses JSON from first '{' to length - 2!
  const setsContent = `var SETDEX_MODS = ${JSON.stringify(SETDEX_MODS)};\n`;
  fs.writeFileSync(path.join(ROOT, 'src/js/data/sets/mods_sets.js'), setsContent);

  const speedContent = `var SPEEDTIERS_DATA = ${JSON.stringify(speedTiersData)};\n`;
  fs.writeFileSync(path.join(ROOT, 'src/js/data/speedtiers_data.js'), speedContent);

  console.log('Generated:');
  console.log(' - calc/src/data/mods_data.ts:', (tsContent.length / 1024).toFixed(1), 'KB');
  console.log(' - src/js/data/sets/mods_sets.js:', (setsContent.length / 1024).toFixed(1), 'KB');
  console.log(' - src/js/data/speedtiers_data.js:', (speedContent.length / 1024).toFixed(1), 'KB');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
