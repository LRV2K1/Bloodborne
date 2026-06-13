import MapLocationControlIcon from "./canvas/map-location-control-icon.mjs";
import { ConsumptionTargetData } from "./data/activity/fields/consumption-targets-field.mjs";
import TransformationSetting from "./data/settings/transformation-setting.mjs";
import * as activities from "./documents/activity/_module.mjs";
import Actor5e from "./documents/actor/actor.mjs";
import * as advancement from "./documents/advancement/_module.mjs";
import { preLocalize } from "./utils.mjs";
import MappingField from "./data/fields/mapping-field.mjs";

/**
 * @import { TravelPace5e } from "./data/shared/movement-field.mjs";
 */

// Namespace Configuration Values
const BB1E = {};

// ASCII Artwork
BB1E.ASCII = `_______________________________
______      ______ _____ _____
|  _  \\___  |  _  \\  ___|  ___|
| | | ( _ ) | | | |___ \\| |__
| | | / _ \\/\\ | | |   \\ \\  __|
| |/ / (_>  < |/ //\\__/ / |___
|___/ \\___/\\/___/ \\____/\\____/
_______________________________`;

/**
 * Configuration data for abilities.
 *
 * @typedef {object} AbilityConfiguration
 * @property {string} label                               Localized label.
 * @property {string} abbreviation                        Localized abbreviation.
 * @property {string} fullKey                             Fully written key used as alternate for enrichers.
 * @property {string} [reference]                         Reference to a rule page describing this ability.
 * @property {string} [type]                              Whether this is a "physical" or "mental" ability.
 * @property {Object<string, number|string>}  [defaults]  Default values for this ability based on actor type.
 *                                                        If a string is used, the system will attempt to fetch.
 *                                                        the value of the specified ability.
 * @property {string} [icon]                              An SVG icon that represents the ability.
 */

/**
 * The set of Ability Scores used within the system.
 * @enum {AbilityConfiguration}
 */
BB1E.abilities = {
  str: {
    label: "BB1E.AbilityStr",
    abbreviation: "BB1E.AbilityStrAbbr",
    type: "physical",
    fullKey: "strength",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.nUPv6C66Ur64BIUH",
    icon: "systems/bb1e/icons/svg/abilities/strength.svg"
  },
  dex: {
    label: "BB1E.AbilityDex",
    abbreviation: "BB1E.AbilityDexAbbr",
    type: "physical",
    fullKey: "dexterity",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ER8CKDUWLsFXuARJ",
    icon: "systems/bb1e/icons/svg/abilities/dexterity.svg"
  },
  con: {
    label: "BB1E.AbilityCon",
    abbreviation: "BB1E.AbilityConAbbr",
    type: "physical",
    fullKey: "constitution",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.MpA4jnwD17Q0RPg7",
    icon: "systems/bb1e/icons/svg/abilities/constitution.svg"
  },
  int: {
    label: "BB1E.AbilityInt",
    abbreviation: "BB1E.AbilityIntAbbr",
    type: "mental",
    fullKey: "intelligence",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.WzWWcTIppki35YvF",
    icon: "systems/bb1e/icons/svg/abilities/intelligence.svg",
    defaults: { vehicle: 0 }
  },
  wis: {
    label: "BB1E.AbilityWis",
    abbreviation: "BB1E.AbilityWisAbbr",
    type: "mental",
    fullKey: "wisdom",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.v3IPyTtqvXqN934s",
    icon: "systems/bb1e/icons/svg/abilities/wisdom.svg",
    defaults: { vehicle: 0 }
  },
  cha: {
    label: "BB1E.AbilityCha",
    abbreviation: "BB1E.AbilityChaAbbr",
    type: "mental",
    fullKey: "charisma",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.9FyghudYFV5QJOuG",
    icon: "systems/bb1e/icons/svg/abilities/charisma.svg",
    defaults: { vehicle: 0 }
  },
  hon: {
    label: "BB1E.AbilityHon",
    abbreviation: "BB1E.AbilityHonAbbr",
    type: "mental",
    fullKey: "honor",
    defaults: { npc: "cha", vehicle: 0 },
    improvement: false
  },
  san: {
    label: "BB1E.AbilitySan",
    abbreviation: "BB1E.AbilitySanAbbr",
    type: "mental",
    fullKey: "sanity",
    defaults: { npc: "wis", vehicle: 0 },
    improvement: false
  }
};
preLocalize("abilities", { keys: ["label", "abbreviation"] });

/**
 * Configure which ability score is used as the default modifier for initiative rolls,
 * when calculating hit points per level and hit dice, and as the default modifier for
 * saving throws to maintain concentration.
 * @enum {string}
 */
BB1E.defaultAbilities = {
  meleeAttack: "str",
  rangedAttack: "dex",
  initiative: "dex",
  hitPoints: "con",
  concentration: "con"
};

/* -------------------------------------------- */

/**
 * Configuration data for skills.
 *
 * @typedef {object} SkillConfiguration
 * @property {string} label        Localized label.
 * @property {string} ability      Key for the default ability used by this skill.
 * @property {string} fullKey      Fully written key used as alternate for enrichers.
 * @property {string} [reference]  Reference to a rule page describing this skill.
 * @property {object} [pace]       Configuration for skills affected by travel pace.
 * @property {Set<TravelPace5e>} [pace.advantage]     Grant advantage on this skill when traveling at the given paces.
 * @property {Set<TravelPace5e>} [pace.disadvantage]  Grant disadvantage on this skill when traveling at the given
 *                                                    paces.
 */

/**
 * The set of skill which can be trained with their default ability scores.
 * @enum {SkillConfiguration}
 */
BB1E.skills = {
  acr: {
    label: "BB1E.SkillAcr",
    ability: "dex",
    fullKey: "acrobatics",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.AvvBLEHNl7kuwPkN",
    icon: "icons/equipment/feet/shoes-simple-leaf-green.webp"
  },
  ani: {
    label: "BB1E.SkillAni",
    ability: "wis",
    fullKey: "animalHandling",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.xb3MCjUvopOU4viE",
    icon: "icons/environment/creatures/horse-brown.webp"
  },
  arc: {
    label: "BB1E.SkillArc",
    ability: "int",
    fullKey: "arcana",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.h3bYSPge8IOqne1N",
    icon: "icons/sundries/books/book-embossed-jewel-silver-green.webp"
  },
  ath: {
    label: "BB1E.SkillAth",
    ability: "str",
    fullKey: "athletics",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.rIR7ttYDUpH3tMzv",
    icon: "icons/magic/control/buff-strength-muscle-damage-orange.webp"
  },
  dec: {
    label: "BB1E.SkillDec",
    ability: "cha",
    fullKey: "deception",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.mqVZ2fz0L7a9VeKJ",
    icon: "icons/magic/control/mouth-smile-deception-purple.webp"
  },
  his: {
    label: "BB1E.SkillHis",
    ability: "int",
    fullKey: "history",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kRBZbdWMGW9K3wdY",
    icon: "icons/sundries/books/book-embossed-bound-brown.webp"
  },
  ins: {
    label: "BB1E.SkillIns",
    ability: "wis",
    fullKey: "insight",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.8R5SMbAGbECNgO8z",
    icon: "icons/magic/perception/orb-crystal-ball-scrying-blue.webp"
  },
  itm: {
    label: "BB1E.SkillItm",
    ability: "cha",
    fullKey: "intimidation",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4VHHI2gJ1jEsppfg",
    icon: "icons/skills/social/intimidation-impressing.webp"
  },
  inv: {
    label: "BB1E.SkillInv",
    ability: "int",
    fullKey: "investigation",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Y7nmbQAruWOs7WRM",
    icon: "icons/tools/scribal/magnifying-glass.webp"
  },
  med: {
    label: "BB1E.SkillMed",
    ability: "wis",
    fullKey: "medicine",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.GeYmM7BVfSCAga4o",
    icon: "icons/tools/cooking/mortar-herbs-yellow.webp"
  },
  nat: {
    label: "BB1E.SkillNat",
    ability: "int",
    fullKey: "nature",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ueMx3uF2PQlcye31",
    icon: "icons/magic/nature/plant-sprout-snow-green.webp"
  },
  prc: {
    label: "BB1E.SkillPrc",
    ability: "wis",
    fullKey: "perception",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.zjEeHCUqfuprfzhY",
    icon: "icons/magic/perception/eye-ringed-green.webp",
    pace: {
      advantage: new Set(["slow"]),
      disadvantage: new Set(["fast"])
    }
  },
  prf: {
    label: "BB1E.SkillPrf",
    ability: "cha",
    fullKey: "performance",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hYT7Z06yDNBcMtGe",
    icon: "icons/tools/instruments/lute-gold-brown.webp"
  },
  per: {
    label: "BB1E.SkillPer",
    ability: "cha",
    fullKey: "persuasion",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4R5H8iIsdFQTsj3X",
    icon: "icons/skills/social/diplomacy-handshake.webp"
  },
  rel: {
    label: "BB1E.SkillRel",
    ability: "int",
    fullKey: "religion",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.CXVzERHdP4qLhJXM",
    icon: "icons/magic/holy/saint-glass-portrait-halo.webp"
  },
  slt: {
    label: "BB1E.SkillSlt",
    ability: "dex",
    fullKey: "sleightOfHand",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.yg6SRpGNVz9nDW0A",
    icon: "icons/sundries/gaming/playing-cards.webp"
  },
  ste: {
    label: "BB1E.SkillSte",
    ability: "dex",
    fullKey: "stealth",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4MfrpERNiQXmvgCI",
    icon: "icons/magic/perception/shadow-stealth-eyes-purple.webp",
    pace: {
      disadvantage: new Set(["normal", "fast"])
    }
  },
  sur: {
    label: "BB1E.SkillSur",
    ability: "wis",
    fullKey: "survival",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.t3EzDU5b9BVAIEVi",
    icon: "icons/magic/fire/flame-burning-campfire-yellow-blue.webp",
    pace: {
      advantage: new Set(["slow"]),
      disadvantage: new Set(["fast"])
    }
  }
};
preLocalize("skills", { key: "label", sort: true });

/* -------------------------------------------- */

/**
 * Base passive score and the amount by which the passive skill scores are modified when that skill has
 * advantage or disadvantage.
 * @type {{ base: number, modifier: number }}
 */
BB1E.skillPassive = {
  base: 10,
  modifier: 5
};

/* -------------------------------------------- */

/**
 * Character alignment options.
 * @enum {string}
 */
BB1E.alignments = {
  lg: "BB1E.AlignmentLG",
  ng: "BB1E.AlignmentNG",
  cg: "BB1E.AlignmentCG",
  ln: "BB1E.AlignmentLN",
  tn: "BB1E.AlignmentTN",
  cn: "BB1E.AlignmentCN",
  le: "BB1E.AlignmentLE",
  ne: "BB1E.AlignmentNE",
  ce: "BB1E.AlignmentCE"
};
preLocalize("alignments");

/* -------------------------------------------- */

/**
 * An enumeration of item attunement types.
 * @enum {string}
 */
BB1E.attunementTypes = {
  required: "BB1E.AttunementRequired",
  optional: "BB1E.AttunementOptional"
};
preLocalize("attunementTypes");

/**
 * An enumeration of item attunement states.
 * @type {{"0": string, "1": string, "2": string}}
 * @deprecated since 3.2, available until 3.4
 */
BB1E.attunements = {
  0: "BB1E.AttunementNone",
  1: "BB1E.AttunementRequired",
  2: "BB1E.AttunementAttuned"
};
preLocalize("attunements");

/* -------------------------------------------- */
/*  Weapon Details                              */
/* -------------------------------------------- */

/**
 * The set of types which a weapon item can take.
 * @enum {string}
 */
BB1E.weaponTypes = {
  simpleM: "BB1E.WeaponSimpleM",
  simpleR: "BB1E.WeaponSimpleR",
  martialM: "BB1E.WeaponMartialM",
  martialR: "BB1E.WeaponMartialR",
  natural: "BB1E.WeaponNatural",
  improv: "BB1E.WeaponImprov",
  siege: "BB1E.WeaponSiege"
};
preLocalize("weaponTypes");

/* -------------------------------------------- */

/**
 * General weapon categories.
 * @enum {string}
 */
BB1E.weaponProficiencies = {
  sim: "BB1E.WeaponSimpleProficiency",
  mar: "BB1E.WeaponMartialProficiency"
};
preLocalize("weaponProficiencies");

/* -------------------------------------------- */

/**
 * @typedef {object} WeaponMasterConfiguration
 * @property {string} label        Localized label for the mastery
 * @property {string} [reference]  Reference to a rule page describing this mastery.
 */

/**
 * Weapon masteries.
 * @enum {WeaponMasterConfiguration}
 */
BB1E.weaponMasteries = {
  cleave: {
    label: "BB1E.WEAPON.Mastery.Cleave",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ULDpodOdTxTTiNEx"
  },
  graze: {
    label: "BB1E.WEAPON.Mastery.Graze",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.PPnaXKPsQvAZp0J4"
  },
  nick: {
    label: "BB1E.WEAPON.Mastery.Nick",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.l0uao3UVco5ptQso"
  },
  push: {
    label: "BB1E.WEAPON.Mastery.Push",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.BPD7ScnLyuPwl145"
  },
  sap: {
    label: "BB1E.WEAPON.Mastery.Sap",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.fPkZQ7TkKCCA3nTc"
  },
  slow: {
    label: "BB1E.WEAPON.Mastery.Slow",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.OQQ7hAp6OAxX1rXY"
  },
  topple: {
    label: "BB1E.WEAPON.Mastery.Topple",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.IMnpuysdrSalmZJg"
  },
  vex: {
    label: "BB1E.WEAPON.Mastery.Vex",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hg3adn9O1O5Z2QxL"
  }
};
preLocalize("weaponMasteries", { key: "label", sort: true });

/* -------------------------------------------- */

/**
 * A mapping between `BB1E.weaponTypes` and `BB1E.weaponProficiencies` that
 * is used to determine if character has proficiency when adding an item.
 * @enum {(boolean|string)}
 */
BB1E.weaponProficienciesMap = {
  simpleM: "sim",
  simpleR: "sim",
  martialM: "mar",
  martialR: "mar"
};

/* -------------------------------------------- */

/**
 * A mapping between `BB1E.weaponTypes` and `BB1E.attackClassifications`. Unlisted types are assumed to be
 * of the "weapon" classification.
 * @enum {string}
 */
BB1E.weaponClassificationMap = {};

/* -------------------------------------------- */

/**
 * A mapping between `BB1E.weaponTypes` and `BB1E.attackTypes`.
 * @enum {string}
 */
BB1E.weaponTypeMap = {
  simpleM: "melee",
  simpleR: "ranged",
  martialM: "melee",
  martialR: "ranged",
  siege: "ranged"
};

/* -------------------------------------------- */

/**
 * The basic weapon types in 5e. This enables specific weapon proficiencies or
 * starting equipment provided by classes and backgrounds.
 * @enum {string}
 */
BB1E.weaponIds = {
  battleaxe: "Compendium.bb1e.equipment24.Item.phbwepBattleaxe0",
  blowgun: "Compendium.bb1e.equipment24.Item.phbwepBlowgun000",
  club: "Compendium.bb1e.equipment24.Item.phbwepClub000000",
  dagger: "Compendium.bb1e.equipment24.Item.phbwepDagger0000",
  dart: "Compendium.bb1e.equipment24.Item.phbwepDart000000",
  flail: "Compendium.bb1e.equipment24.Item.phbwepFlail00000",
  glaive: "Compendium.bb1e.equipment24.Item.phbwepGlaive0000",
  greataxe: "Compendium.bb1e.equipment24.Item.phbwepGreataxe00",
  greatclub: "Compendium.bb1e.equipment24.Item.phbwepGreatclub0",
  greatsword: "Compendium.bb1e.equipment24.Item.phbwepGreatsword",
  halberd: "Compendium.bb1e.equipment24.Item.phbwepHalberd000",
  handaxe: "Compendium.bb1e.equipment24.Item.phbwepHandaxe000",
  handcrossbow: "Compendium.bb1e.equipment24.Item.phbwepHandCrossb",
  heavycrossbow: "Compendium.bb1e.equipment24.Item.phbwepHeavyCross",
  javelin: "Compendium.bb1e.equipment24.Item.phbwepJavelin000",
  lance: "Compendium.bb1e.equipment24.Item.phbwepLance00000",
  lightcrossbow: "Compendium.bb1e.equipment24.Item.phbwepLightCross",
  lighthammer: "Compendium.bb1e.equipment24.Item.phbwepLightHamme",
  longbow: "Compendium.bb1e.equipment24.Item.phbwepLongbow000",
  longsword: "Compendium.bb1e.equipment24.Item.phbwepLongsword0",
  mace: "Compendium.bb1e.equipment24.Item.phbwepMace000000",
  maul: "Compendium.bb1e.equipment24.Item.phbwepMaul000000",
  morningstar: "Compendium.bb1e.equipment24.Item.phbwepMorningsta",
  musket: "Compendium.bb1e.equipment24.Item.phbwepMusket0000",
  pike: "Compendium.bb1e.equipment24.Item.phbwepPike000000",
  pistol: "Compendium.bb1e.equipment24.Item.phbwepPistol0000",
  quarterstaff: "Compendium.bb1e.equipment24.Item.phbwepQuartersta",
  rapier: "Compendium.bb1e.equipment24.Item.phbwepRapier0000",
  scimitar: "Compendium.bb1e.equipment24.Item.phbwepScimitar00",
  shortsword: "Compendium.bb1e.equipment24.Item.phbwepShortsword",
  sickle: "Compendium.bb1e.equipment24.Item.phbwepSickle0000",
  spear: "Compendium.bb1e.equipment24.Item.phbwepSpear00000",
  shortbow: "Compendium.bb1e.equipment24.Item.phbwepShortbow00",
  sling: "Compendium.bb1e.equipment24.Item.phbwepSling00000",
  trident: "Compendium.bb1e.equipment24.Item.phbwepTrident000",
  warpick: "Compendium.bb1e.equipment24.Item.phbwepWarPick000",
  warhammer: "Compendium.bb1e.equipment24.Item.phbwepWarhammer0",
  whip: "Compendium.bb1e.equipment24.Item.phbwepWhip000000"
};

/* -------------------------------------------- */

/**
 * The basic ammunition types.
 * @enum {string}
 */
BB1E.ammoIds = {
  arrow: "Compendium.bb1e.equipment24.Item.phbamoArrows0000",
  blowgunNeedle: "Compendium.bb1e.equipment24.Item.phbamoNeedles000",
  crossbowBolt: "Compendium.bb1e.equipment24.Item.phbamoBolts00000",
  firearmBullet: "Compendium.bb1e.equipment24.Item.phbamoBulletsFir",
  slingBullet: "Compendium.bb1e.equipment24.Item.phbamoBulletsSli"
};

/* -------------------------------------------- */
/*  Bastion Facilities                          */
/* -------------------------------------------- */

/**
 * @typedef FacilityConfiguration
 * @property {Record<string, Record<number, number>>} advancement  The number of free facilities of a given type awarded
 *                                                                 at certain character levels.
 * @property {Record<string, FacilityOrder>} orders                Orders that can be issued to a facility.
 * @property {Record<string, FacilitySize>} sizes                  Facility size categories.
 * @property {Record<string, SubtypeTypeConfiguration>} types      Facility types and subtypes.
 */

/**
 * @typedef FacilityOrder
 * @property {string} label       The human-readable name of the order.
 * @property {string} icon        The SVG icon for this order.
 * @property {boolean} [basic]    Whether this order can be issued to basic facilities.
 * @property {number} [duration]  The amount of time taken to complete the order if different to a normal bastion turn.
 * @property {boolean} [hidden]   This order is not normally available for execution.
 */

/**
 * @typedef FacilitySize
 * @property {string} label    The human-readable name of the size category.
 * @property {number} days     The number of days to build the facility.
 * @property {number} squares  The maximum area the facility may occupy in the bastion plan.
 * @property {number} value    The cost in gold pieces to build the facility.
 */

/**
 * Configuration data for bastion facilities.
 * @type {FacilityConfiguration}
 */
BB1E.facilities = {
  advancement: {
    basic: { 5: 2 },
    special: { 5: 2, 9: 4, 13: 5, 17: 6 }
  },
  orders: {
    build: {
      label: "BB1E.FACILITY.Orders.build.inf",
      icon: "systems/bb1e/icons/svg/facilities/build.svg"
    },
    change: {
      label: "BB1E.FACILITY.Orders.change.inf",
      icon: "systems/bb1e/icons/svg/facilities/change.svg",
      duration: 21
    },
    craft: {
      label: "BB1E.FACILITY.Orders.craft.inf",
      icon: "systems/bb1e/icons/svg/facilities/craft.svg"
    },
    empower: {
      label: "BB1E.FACILITY.Orders.empower.inf",
      icon: "systems/bb1e/icons/svg/facilities/empower.svg"
    },
    enlarge: {
      label: "BB1E.FACILITY.Orders.enlarge.inf",
      icon: "systems/bb1e/icons/svg/facilities/enlarge.svg",
      basic: true
    },
    harvest: {
      label: "BB1E.FACILITY.Orders.harvest.inf",
      icon: "systems/bb1e/icons/svg/facilities/harvest.svg"
    },
    maintain: {
      label: "BB1E.FACILITY.Orders.maintain.inf",
      icon: "systems/bb1e/icons/svg/facilities/maintain.svg"
    },
    recruit: {
      label: "BB1E.FACILITY.Orders.recruit.inf",
      icon: "systems/bb1e/icons/svg/facilities/recruit.svg"
    },
    repair: {
      label: "BB1E.FACILITY.Orders.repair.inf",
      icon: "systems/bb1e/icons/svg/facilities/repair.svg",
      hidden: true
    },
    research: {
      label: "BB1E.FACILITY.Orders.research.inf",
      icon: "systems/bb1e/icons/svg/facilities/research.svg"
    },
    trade: {
      label: "BB1E.FACILITY.Orders.trade.inf",
      icon: "systems/bb1e/icons/svg/facilities/trade.svg"
    }
  },
  sizes: {
    cramped: {
      label: "BB1E.FACILITY.Sizes.cramped",
      days: 20,
      squares: 4,
      value: 500
    },
    roomy: {
      label: "BB1E.FACILITY.Sizes.roomy",
      days: 45,
      squares: 16,
      value: 1_000
    },
    vast: {
      label: "BB1E.FACILITY.Sizes.vast",
      days: 125,
      squares: 36,
      value: 3_000
    }
  },
  types: {
    basic: {
      label: "BB1E.FACILITY.Types.Basic.Label.one",
      subtypes: {
        bedroom: "BB1E.FACILITY.Types.Basic.Bedroom",
        diningRoom: "BB1E.FACILITY.Types.Basic.DiningRoom",
        parlor: "BB1E.FACILITY.Types.Basic.Parlor",
        courtyard: "BB1E.FACILITY.Types.Basic.Courtyard",
        kitchen: "BB1E.FACILITY.Types.Basic.Kitchen",
        storage: "BB1E.FACILITY.Types.Basic.Storage"
      }
    },
    special: {
      label: "BB1E.FACILITY.Types.Special.Label.one",
      subtypes: {
        arcaneStudy: "BB1E.FACILITY.Types.Special.ArcaneStudy",
        armory: "BB1E.FACILITY.Types.Special.Armory",
        barrack: "BB1E.FACILITY.Types.Special.Barrack",
        garden: "BB1E.FACILITY.Types.Special.Garden",
        library: "BB1E.FACILITY.Types.Special.Library",
        sanctuary: "BB1E.FACILITY.Types.Special.Sanctuary",
        smithy: "BB1E.FACILITY.Types.Special.Smithy",
        storehouse: "BB1E.FACILITY.Types.Special.Storehouse",
        workshop: "BB1E.FACILITY.Types.Special.Workshop",
        gamingHall: "BB1E.FACILITY.Types.Special.GamingHall",
        greenhouse: "BB1E.FACILITY.Types.Special.Greenhouse",
        laboratory: "BB1E.FACILITY.Types.Special.Laboratory",
        sacristy: "BB1E.FACILITY.Types.Special.Sacristy",
        scriptorium: "BB1E.FACILITY.Types.Special.Scriptorium",
        stable: "BB1E.FACILITY.Types.Special.Stable",
        teleportationCircle: "BB1E.FACILITY.Types.Special.TeleportationCircle",
        theater: "BB1E.FACILITY.Types.Special.Theater",
        trainingArea: "BB1E.FACILITY.Types.Special.TrainingArea",
        trophyRoom: "BB1E.FACILITY.Types.Special.TrophyRoom",
        archive: "BB1E.FACILITY.Types.Special.Archive",
        meditationChamber: "BB1E.FACILITY.Types.Special.MeditationChamber",
        menagerie: "BB1E.FACILITY.Types.Special.Menagerie",
        observatory: "BB1E.FACILITY.Types.Special.Observatory",
        pub: "BB1E.FACILITY.Types.Special.Pub",
        reliquary: "BB1E.FACILITY.Types.Special.Reliquary",
        demiplane: "BB1E.FACILITY.Types.Special.Demiplane",
        guildhall: "BB1E.FACILITY.Types.Special.Guildhall",
        sanctum: "BB1E.FACILITY.Types.Special.Sanctum",
        warRoom: "BB1E.FACILITY.Types.Special.WarRoom"
      }
    }
  }
};
preLocalize("facilities.orders", { key: "label", sort: true });
preLocalize("facilities.sizes", { key: "label", sort: true });
preLocalize("facilities.types", { key: "label", sort: true });
preLocalize("facilities.types.basic.subtypes", { sort: true });
preLocalize("facilities.types.special.subtypes", { sort: true });

/* -------------------------------------------- */
/*  Tool Details                                */
/* -------------------------------------------- */

/**
 * The categories into which Tool items can be grouped.
 *
 * @enum {string}
 */
BB1E.toolTypes = {
  art: "BB1E.ToolArtisans",
  game: "BB1E.ToolGamingSet",
  music: "BB1E.ToolMusicalInstrument"
};
preLocalize("toolTypes", { sort: true });

/**
 * The categories of tool proficiencies that a character can gain.
 *
 * @enum {string}
 */
BB1E.toolProficiencies = {
  ...BB1E.toolTypes,
  vehicle: "BB1E.ToolVehicle"
};
preLocalize("toolProficiencies", { sort: true });

/**
 * @typedef ToolConfiguration
 * @property {string} ability  Default ability used for the tool.
 * @property {string} id       UUID of reference tool or ID within pack defined by `BB1E.sourcePacks.ITEMS`.
 */

/**
 * Configuration data for tools.
 * @enum {ToolConfiguration}
 */
BB1E.tools = {
  alchemist: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulAlchemists"
  },
  bagpipes: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusBagpipes00"
  },
  brewer: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulBrewersSup"
  },
  calligrapher: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulCalligraph"
  },
  card: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbgstPlayingcar"
  },
  carpenter: {
    ability: "str",
    id: "Compendium.bb1e.equipment24.Item.phbtulCarpenters"
  },
  cartographer: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbtulCartograph"
  },
  chess: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbgstDragonches"
  },
  cobbler: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulCobblersTo"
  },
  cook: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbtulCooksUtens"
  },
  dice: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbgstDice000000"
  },
  disg: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbtulDisguiseKi"
  },
  drum: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusDrum000000"
  },
  dulcimer: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusDulcimer00"
  },
  flute: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusFlute00000"
  },
  forg: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulForgeryKit"
  },
  glassblower: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulGlassblowe"
  },
  herb: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulHerbalismK"
  },
  horn: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusHorn000000"
  },
  jeweler: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulJewelersTo"
  },
  leatherworker: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulLeatherwor"
  },
  lute: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusLute000000"
  },
  lyre: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusLyre000000"
  },
  mason: {
    ability: "str",
    id: "Compendium.bb1e.equipment24.Item.phbtulMasonsTool"
  },
  navg: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbtulNavigators"
  },
  painter: {
    ability: "wis",
    id: "Compendium.bb1e.equipment24.Item.phbtulPaintersSu"
  },
  panflute: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusPanflute00"
  },
  pois: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulPoisonersK"
  },
  potter: {
    ability: "int",
    id: "Compendium.bb1e.equipment24.Item.phbtulPottersToo"
  },
  shawm: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusShawm00000"
  },
  smith: {
    ability: "str",
    id: "Compendium.bb1e.equipment24.Item.phbtulSmithsTool"
  },
  thief: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulThievesToo"
  },
  tinker: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulTinkersToo"
  },
  viol: {
    ability: "cha",
    id: "Compendium.bb1e.equipment24.Item.phbmusViol000000"
  },
  weaver: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulWeaversToo"
  },
  woodcarver: {
    ability: "dex",
    id: "Compendium.bb1e.equipment24.Item.phbtulWoodcarver"
  }
};

/**
 * The basic tool types in 5e. This enables specific tool proficiencies or
 * starting equipment provided by classes and backgrounds.
 * @enum {string}
 */
BB1E.toolIds = new Proxy(BB1E.tools, {
  get(target, prop) {
    return target[prop]?.id ?? target[prop];
  }
});

/* -------------------------------------------- */
/*  Time                                        */
/* -------------------------------------------- */

/**
 * @typedef {object} TimeUnitConfiguration
 * @property {string} label            Localized label for this unit.
 * @property {string} [counted]        Localization path for counted plural forms. Only necessary if non-supported unit
 *                                     or using non-standard name for a supported unit. List of supported units can be
 *                                     found here: https://tc39.es/ecma402/#table-sanctioned-single-unit-identifiers
 * @property {number} conversion       Conversion multiplier used to converting between units.
 * @property {boolean} [combat=false]  Is this a combat-specific time unit?
 * @property {boolean} [option=true]   Should this be available when users can select from a list of units?
 */

/**
 * Configuration for time units available to the system.
 * @enum {TimeUnitConfiguration}
 */
BB1E.timeUnits = {
  turn: {
    label: "BB1E.UNITS.TIME.Turn.Label",
    counted: "BB1E.UNITS.TIME.Turn.Counted",
    conversion: .1,
    combat: true
  },
  round: {
    label: "BB1E.UNITS.TIME.Round.Label",
    counted: "BB1E.UNITS.TIME.Round.Counted",
    conversion: .1,
    combat: true
  },
  second: {
    label: "BB1E.UNITS.TIME.Second.Label",
    conversion: 1 / 60,
    option: false
  },
  minute: {
    label: "BB1E.UNITS.TIME.Minute.Label",
    conversion: 1
  },
  hour: {
    label: "BB1E.UNITS.TIME.Hour.Label",
    conversion: 60
  },
  day: {
    label: "BB1E.UNITS.TIME.Day.Label",
    conversion: 1_440
  },
  week: {
    label: "BB1E.UNITS.TIME.Week.Label",
    conversion: 10_080,
    option: false
  },
  month: {
    label: "BB1E.UNITS.TIME.Month.Label",
    conversion: 43_200
  },
  year: {
    label: "BB1E.UNITS.TIME.Year.Label",
    conversion: 525_600
  }
};
preLocalize("timeUnits", { key: "label" });

/* -------------------------------------------- */

/**
 * Time periods that accept a numeric value.
 * @enum {string}
 */
BB1E.scalarTimePeriods = new Proxy(BB1E.timeUnits, {
  get(target, prop) {
    return target[prop]?.label;
  },
  has(target, key) {
    return target[key] && target[key].option !== false;
  },
  ownKeys(target) {
    return Object.keys(target).filter(k => target[k]?.option !== false);
  }
});

/* -------------------------------------------- */

/**
 * Time periods for spells that don't have a defined ending.
 * @enum {string}
 */
BB1E.permanentTimePeriods = {
  disp: "BB1E.TimeDisp",
  dstr: "BB1E.TimeDispTrig",
  perm: "BB1E.TimePerm"
};
preLocalize("permanentTimePeriods");

/* -------------------------------------------- */

/**
 * Time periods that don't accept a numeric value.
 * @enum {string}
 */
BB1E.specialTimePeriods = {
  inst: "BB1E.TimeInst",
  spec: "BB1E.Special"
};
preLocalize("specialTimePeriods");

/* -------------------------------------------- */

/**
 * The various lengths of time over which effects can occur.
 * @enum {string}
 */
BB1E.timePeriods = {
  ...BB1E.specialTimePeriods,
  ...BB1E.permanentTimePeriods,
  ...BB1E.scalarTimePeriods
};
preLocalize("timePeriods");

/* -------------------------------------------- */

/**
 * Ways in which to activate an item that cannot be labeled with a cost.
 * @enum {string}
 */
BB1E.staticAbilityActivationTypes = {
  none: "BB1E.NoneActionLabel",
  special: BB1E.timePeriods.spec
};

/**
 * Various ways in which an item or ability can be activated.
 * @enum {string}
 */
BB1E.abilityActivationTypes = {
  ...BB1E.staticAbilityActivationTypes,
  action: "BB1E.Action",
  bonus: "BB1E.BonusAction",
  reaction: "BB1E.Reaction",
  minute: BB1E.timePeriods.minute,
  hour: BB1E.timePeriods.hour,
  day: BB1E.timePeriods.day,
  legendary: "BB1E.LegendaryAction.Label",
  mythic: "BB1E.MythicActionLabel",
  lair: "BB1E.LAIR.Action.Label",
  crew: "BB1E.VehicleCrewAction"
};
preLocalize("abilityActivationTypes");

/* -------------------------------------------- */

/**
 * @typedef ActivityActivationTypeConfig
 * @property {string} label             Localized label for the activation type.
 * @property {string} [header]          Localized label for the activation type header.
 * @property {string} [group]           Localized label for the presentational group.
 * @property {boolean} [passive=false]  Classify this item as a passive feature on NPC sheets.
 * @property {boolean} [scalar=false]   Does this activation type have a numeric value attached?
 */

/**
 * Configuration data for activation types on activities.
 * @enum {ActivityActivationTypeConfig}
 */
BB1E.activityActivationTypes = {
  action: {
    label: "BB1E.ACTIVATION.Type.Action.Label",
    header: "BB1E.ACTIVATION.Type.Action.Header",
    group: "BB1E.ACTIVATION.Category.Standard"
  },
  bonus: {
    label: "BB1E.ACTIVATION.Type.BonusAction.Label",
    header: "BB1E.ACTIVATION.Type.BonusAction.Header",
    group: "BB1E.ACTIVATION.Category.Standard"
  },
  reaction: {
    label: "BB1E.ACTIVATION.Type.Reaction.Label",
    header: "BB1E.ACTIVATION.Type.Reaction.Header",
    group: "BB1E.ACTIVATION.Category.Standard"
  },
  minute: {
    label: "BB1E.ACTIVATION.Type.Minute.Label",
    header: "BB1E.ACTIVATION.Type.Minute.Header",
    group: "BB1E.ACTIVATION.Category.Time",
    scalar: true
  },
  hour: {
    label: "BB1E.ACTIVATION.Type.Hour.Label",
    header: "BB1E.ACTIVATION.Type.Hour.Header",
    group: "BB1E.ACTIVATION.Category.Time",
    scalar: true
  },
  day: {
    label: "BB1E.ACTIVATION.Type.Day.Label",
    header: "BB1E.ACTIVATION.Type.Day.Header",
    group: "BB1E.ACTIVATION.Category.Time",
    scalar: true
  },
  longRest: {
    label: "BB1E.ACTIVATION.Type.LongRest.Label",
    group: "BB1E.ACTIVATION.Category.Rest",
    passive: true
  },
  shortRest: {
    label: "BB1E.ACTIVATION.Type.ShortRest.Label",
    group: "BB1E.ACTIVATION.Category.Rest",
    passive: true
  },
  encounter: {
    label: "BB1E.ACTIVATION.Type.Encounter.Label",
    group: "BB1E.ACTIVATION.Category.Combat",
    passive: true
  },
  turnStart: {
    label: "BB1E.ACTIVATION.Type.TurnStart.Label",
    group: "BB1E.ACTIVATION.Category.Combat",
    passive: true
  },
  turnEnd: {
    label: "BB1E.ACTIVATION.Type.TurnEnd.Label",
    group: "BB1E.ACTIVATION.Category.Combat",
    passive: true
  },
  legendary: {
    label: "BB1E.ACTIVATION.Type.Legendary.Label",
    header: "BB1E.ACTIVATION.Type.Legendary.Header",
    group: "BB1E.ACTIVATION.Category.Monster",
    scalar: true
  },
  mythic: {
    label: "BB1E.ACTIVATION.Type.Mythic.Label",
    header: "BB1E.ACTIVATION.Type.Mythic.Header",
    group: "BB1E.ACTIVATION.Category.Monster",
    scalar: true
  },
  lair: {
    label: "BB1E.ACTIVATION.Type.Lair.Label",
    header: "BB1E.ACTIVATION.Type.Lair.Header",
    group: "BB1E.ACTIVATION.Category.Monster"
  },
  crew: {
    label: "BB1E.ACTIVATION.Type.Crew.Label",
    header: "BB1E.ACTIVATION.Type.Crew.Header",
    group: "BB1E.ACTIVATION.Category.Vehicle",
    scalar: true
  },
  special: {
    label: "BB1E.Special"
  }
};
preLocalize("activityActivationTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * Different things that an ability can consume upon use.
 * @enum {string}
 */
BB1E.abilityConsumptionTypes = {
  ammo: "BB1E.ConsumeAmmunition",
  attribute: "BB1E.ConsumeAttribute",
  hitDice: "BB1E.ConsumeHitDice",
  material: "BB1E.ConsumeMaterial",
  charges: "BB1E.ConsumeCharges"
};
preLocalize("abilityConsumptionTypes", { sort: true });

/* -------------------------------------------- */

/**
 * @typedef {object} ActivityConsumptionTargetConfig
 * @property {string} label                                     Localized label for the target type.
 * @property {ConsumptionConsumeFunction} consume               Function used to consume according to this type.
 * @property {ConsumptionLabelsFunction} consumptionLabels      Function used to generate a hint of consumption amount.
 * @property {{value: string, label: string}[]} [scalingModes]  Additional scaling modes for this consumption type in
 *                                                              addition to the default "amount" scaling.
 * @property {boolean} [targetRequiresEmbedded]                 Use text input rather than select when not embedded.
 * @property {ConsumptionValidTargetsFunction} [validTargets]   Function for creating an array of consumption targets.
 */

/**
 * @callback ConsumptionConsumeFunction
 * @this {ConsumptionTargetData}
 * @param {ActivityUseConfiguration} config  Configuration data for the activity usage.
 * @param {ActivityUsageUpdates} updates     Updates to be performed.
 * @throws ConsumptionError
 */

/**
 * @callback ConsumptionLabelsFunction
 * @this {ConsumptionTargetData}
 * @param {ActivityUseConfiguration} config  Configuration data for the activity usage.
 * @param {object} [options={}]
 * @param {boolean} [options.consumed]       Is this consumption currently set to be consumed?
 * @returns {ConsumptionLabels}
 */

/**
 * @typedef ConsumptionLabels
 * @property {string} label      Label displayed for the consumption checkbox.
 * @property {string} hint       Hint text describing what should be consumed.
 * @property {{ type: string, message: string }} [notes]  Additional notes relating to the consumption to be performed.
 * @property {boolean} [warn]    Display a warning icon indicating consumption will fail.
 */

/**
 * @callback ConsumptionValidTargetsFunction
 * @this {ConsumptionTargetData}
 * @returns {FormSelectOption[]}
 */

/**
 * Configuration information for different consumption targets.
 * @enum {ActivityConsumptionTargetConfig}
 */
BB1E.activityConsumptionTypes = {
  activityUses: {
    label: "BB1E.CONSUMPTION.Type.ActivityUses.Label",
    consume: ConsumptionTargetData.consumeActivityUses,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsActivityUses
  },
  itemUses: {
    label: "BB1E.CONSUMPTION.Type.ItemUses.Label",
    consume: ConsumptionTargetData.consumeItemUses,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsItemUses,
    targetRequiresEmbedded: true,
    validTargets: ConsumptionTargetData.validItemUsesTargets
  },
  material: {
    label: "BB1E.CONSUMPTION.Type.Material.Label",
    consume: ConsumptionTargetData.consumeMaterial,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsMaterial,
    targetRequiresEmbedded: true,
    validTargets: ConsumptionTargetData.validMaterialTargets
  },
  hitDice: {
    label: "BB1E.CONSUMPTION.Type.HitDice.Label",
    consume: ConsumptionTargetData.consumeHitDice,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsHitDice,
    validTargets: ConsumptionTargetData.validHitDiceTargets
  },
  spellSlots: {
    label: "BB1E.CONSUMPTION.Type.SpellSlots.Label",
    consume: ConsumptionTargetData.consumeSpellSlots,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsSpellSlots,
    scalingModes: [{ value: "level", label: "BB1E.CONSUMPTION.Scaling.SlotLevel" }],
    validTargets: ConsumptionTargetData.validSpellSlotsTargets
  },
  attribute: {
    label: "BB1E.CONSUMPTION.Type.Attribute.Label",
    consume: ConsumptionTargetData.consumeAttribute,
    consumptionLabels: ConsumptionTargetData.consumptionLabelsAttribute,
    targetRequiresEmbedded: true,
    validTargets: ConsumptionTargetData.validAttributeTargets
  }
};
preLocalize("activityConsumptionTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * Configuration data for actor sizes.
 *
 * @typedef {object} ActorSizeConfiguration
 * @property {string} label                   Localized label.
 * @property {string} abbreviation            Localized abbreviation.
 * @property {number} hitDie                  Default hit die denomination for NPCs of this size.
 * @property {number} [token=1]               Default token size.
 * @property {number} [capacityMultiplier=1]  Multiplier used to calculate carrying capacities.
 * @property {number} numerical               Numerical representation of size.
 */

/**
 * Creature sizes ordered from smallest to largest.
 * @enum {ActorSizeConfiguration}
 */
BB1E.actorSizes = {
  tiny: {
    label: "BB1E.SizeTiny",
    abbreviation: "BB1E.SizeTinyAbbr",
    hitDie: 4,
    token: 0.5,
    capacityMultiplier: 0.5,
    numerical: 0
  },
  sm: {
    label: "BB1E.SizeSmall",
    abbreviation: "BB1E.SizeSmallAbbr",
    hitDie: 6,
    dynamicTokenScale: 0.8,
    numerical: 1
  },
  med: {
    label: "BB1E.SizeMedium",
    abbreviation: "BB1E.SizeMediumAbbr",
    hitDie: 8,
    numerical: 2
  },
  lg: {
    label: "BB1E.SizeLarge",
    abbreviation: "BB1E.SizeLargeAbbr",
    hitDie: 10,
    token: 2,
    capacityMultiplier: 2,
    numerical: 3
  },
  huge: {
    label: "BB1E.SizeHuge",
    abbreviation: "BB1E.SizeHugeAbbr",
    hitDie: 12,
    token: 3,
    capacityMultiplier: 4,
    numerical: 4
  },
  grg: {
    label: "BB1E.SizeGargantuan",
    abbreviation: "BB1E.SizeGargantuanAbbr",
    hitDie: 20,
    token: 4,
    capacityMultiplier: 8,
    numerical: 5
  }
};
preLocalize("actorSizes", { keys: ["label", "abbreviation"] });

/* -------------------------------------------- */
/*  Canvas                                      */
/* -------------------------------------------- */

/**
 * Colors used to visualize temporary and temporary maximum HP in token health bars.
 * @enum {number}
 */
BB1E.tokenHPColors = {
  damage: 0xFF0000,
  healing: 0x00FF00,
  temp: 0x66CCFF,
  tempmax: 0x440066,
  negmax: 0x550000
};

/* -------------------------------------------- */

/**
 * Colors used when a dynamic token ring effects.
 * @enum {number}
 */
BB1E.tokenRingColors = {
  damage: 0xFF0000,
  defeated: 0x000000,
  healing: 0x00FF00,
  temp: 0x33AAFF
};

/* -------------------------------------------- */

/**
 * Colors used to denote movement speed on ruler segments & grid highlighting
 * @enum {number}
 */
BB1E.tokenRulerColors = {
  normal: 0x33BC4E,
  double: 0xF1D836,
  triple: 0xE72124
};

/* -------------------------------------------- */

/**
 * Configuration data for a map marker style. Options not included will fall back to the value set in `default` style.
 * Any additional styling options added will be passed into the custom marker class and be available for rendering.
 *
 * @typedef {object} MapLocationMarkerStyle
 * @property {typeof PIXI.Container} [icon]  Map marker class used to render the icon.
 * @property {number} [backgroundColor]      Color of the background inside the circle.
 * @property {number} [borderColor]          Color of the border in normal state.
 * @property {number} [borderHoverColor]     Color of the border when hovering over the marker.
 * @property {string} [fontFamily]           Font used for rendering the code on the marker.
 * @property {number} [shadowColor]          Color of the shadow under the marker.
 * @property {number} [textColor]            Color of the text on the marker.
 */

/**
 * Settings used to render map location markers on the canvas.
 * @enum {MapLocationMarkerStyle}
 */
BB1E.mapLocationMarker = {
  default: {
    icon: MapLocationControlIcon,
    backgroundColor: 0xFBF8F5,
    borderColor: 0x000000,
    borderHoverColor: 0xFF5500,
    fontFamily: "Roboto Slab",
    shadowColor: 0x000000,
    textColor: 0x000000
  }
};

/* -------------------------------------------- */

/**
 * Configuration data for creature types.
 *
 * @typedef {object} CreatureTypeConfiguration
 * @property {string} label               Localized label.
 * @property {string} plural              Localized plural form used in swarm name.
 * @property {string} [reference]         Reference to a rule page describing this type.
 * @property {boolean} [detectAlignment]  Is this type detectable by spells such as "Detect Evil and Good"?
 */

/**
 * Default types of creatures.
 * @enum {CreatureTypeConfiguration}
 */
BB1E.creatureTypes = {
  aberration: {
    label: "BB1E.CreatureAberration",
    plural: "BB1E.CreatureAberrationPl",
    icon: "icons/creatures/tentacles/tentacle-eyes-yellow-pink.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.yy50qVC1JhPHt4LC",
    detectAlignment: true
  },
  beast: {
    label: "BB1E.CreatureBeast",
    plural: "BB1E.CreatureBeastPl",
    icon: "icons/creatures/claws/claw-bear-paw-swipe-red.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.6bTHn7pZek9YX2tv"
  },
  celestial: {
    label: "BB1E.CreatureCelestial",
    plural: "BB1E.CreatureCelestialPl",
    icon: "icons/creatures/abilities/wings-birdlike-blue.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.T5CJwxjhBbi6oqaM",
    detectAlignment: true
  },
  construct: {
    label: "BB1E.CreatureConstruct",
    plural: "BB1E.CreatureConstructPl",
    icon: "icons/creatures/magical/construct-stone-earth-gray.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.jQGAJZBZTqDFod8d"
  },
  dragon: {
    label: "BB1E.CreatureDragon",
    plural: "BB1E.CreatureDragonPl",
    icon: "icons/creatures/abilities/dragon-fire-breath-orange.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.k2IRXZwGk9W0PM2S"
  },
  elemental: {
    label: "BB1E.CreatureElemental",
    plural: "BB1E.CreatureElementalPl",
    icon: "icons/creatures/magical/spirit-fire-orange.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.7z1LXGGkXpHuzkFh",
    detectAlignment: true
  },
  fey: {
    label: "BB1E.CreatureFey",
    plural: "BB1E.CreatureFeyPl",
    icon: "icons/creatures/magical/fae-fairy-winged-glowing-green.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.OFsRUt3pWljgm8VC",
    detectAlignment: true
  },
  fiend: {
    label: "BB1E.CreatureFiend",
    plural: "BB1E.CreatureFiendPl",
    icon: "icons/magic/death/skull-horned-goat-pentagram-red.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.ElHKBJeiJPC7gj6k",
    detectAlignment: true
  },
  giant: {
    label: "BB1E.CreatureGiant",
    plural: "BB1E.CreatureGiantPl",
    icon: "icons/creatures/magical/humanoid-giant-forest-blue.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.AOXn3Mv5vPZwo0Uf"
  },
  humanoid: {
    label: "BB1E.CreatureHumanoid",
    plural: "BB1E.CreatureHumanoidPl",
    icon: "icons/environment/people/group.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.iFzQs4AenN8ALRvw"
  },
  monstrosity: {
    label: "BB1E.CreatureMonstrosity",
    plural: "BB1E.CreatureMonstrosityPl",
    icon: "icons/creatures/abilities/mouth-teeth-rows-red.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.TX0yPEFTn79AMZ8P"
  },
  ooze: {
    label: "BB1E.CreatureOoze",
    plural: "BB1E.CreatureOozePl",
    icon: "icons/creatures/slimes/slime-movement-pseudopods-green.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.cgzIC1ecG03D97Fg"
  },
  plant: {
    label: "BB1E.CreaturePlant",
    plural: "BB1E.CreaturePlantPl",
    icon: "icons/magic/nature/tree-animated-strike.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.1oT7t6tHE4kZuSN1"
  },
  undead: {
    label: "BB1E.CreatureUndead",
    plural: "BB1E.CreatureUndeadPl",
    icon: "icons/magic/death/skull-horned-worn-fire-blue.webp",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.D2BdqS1GeD5rcZ6q",
    detectAlignment: true
  }
};
preLocalize("creatureTypes", { keys: ["label", "plural"], sort: true });

/* -------------------------------------------- */

/**
 * Classification types for item action types.
 * @enum {string}
 */
BB1E.itemActionTypes = {
  mwak: "BB1E.ActionMWAK",
  rwak: "BB1E.ActionRWAK",
  msak: "BB1E.ActionMSAK",
  rsak: "BB1E.ActionRSAK",
  abil: "BB1E.ActionAbil",
  save: "BB1E.ActionSave",
  ench: "BB1E.ActionEnch",
  summ: "BB1E.ActionSumm",
  heal: "BB1E.ActionHeal",
  util: "BB1E.ActionUtil",
  other: "BB1E.ActionOther"
};
preLocalize("itemActionTypes");

/* -------------------------------------------- */

/**
 * Different ways in which item capacity can be limited.
 * @enum {string}
 */
BB1E.itemCapacityTypes = {
  items: "BB1E.ItemContainerCapacityItems",
  weight: "BB1E.ItemContainerCapacityWeight"
};
preLocalize("itemCapacityTypes", { sort: true });

/* -------------------------------------------- */

/**
 * List of various item rarities.
 * @enum {string}
 */
BB1E.itemRarity = {
  common: "BB1E.ItemRarityCommon",
  uncommon: "BB1E.ItemRarityUncommon",
  rare: "BB1E.ItemRarityRare",
  veryRare: "BB1E.ItemRarityVeryRare",
  legendary: "BB1E.ItemRarityLegendary",
  artifact: "BB1E.ItemRarityArtifact"
};
preLocalize("itemRarity");

/* -------------------------------------------- */

/**
 * Configuration data for limited use periods.
 *
 * @typedef {object} LimitedUsePeriodConfiguration
 * @property {string} label                Localized label.
 * @property {string}  abbreviation        Shorthand form of the label.
 * @property {"combat"|"special"} [group]  Grouping if outside the normal "time" group.
 * @property {boolean} [formula]           Whether this limited use period restores charges via formula.
 */

/**
 * Enumerate the lengths of time over which an item can have limited use ability.
 * @enum {LimitedUsePeriodConfiguration}
 */
BB1E.limitedUsePeriods = {
  lr: {
    label: "BB1E.USES.Recovery.Period.LongRest.Label",
    abbreviation: "BB1E.USES.Recovery.Period.LongRest.Abbreviation"
  },
  sr: {
    label: "BB1E.USES.Recovery.Period.ShortRest.Label",
    abbreviation: "BB1E.USES.Recovery.Period.ShortRest.Abbreviation"
  },
  day: {
    label: "BB1E.USES.Recovery.Period.Day.Label",
    abbreviation: "BB1E.USES.Recovery.Period.Day.Label"
  },
  dawn: {
    label: "BB1E.USES.Recovery.Period.Dawn.Label",
    abbreviation: "BB1E.USES.Recovery.Period.Dawn.Label",
    formula: true
  },
  dusk: {
    label: "BB1E.USES.Recovery.Period.Dusk.Label",
    abbreviation: "BB1E.USES.Recovery.Period.Dusk.Label",
    formula: true
  },
  initiative: {
    label: "BB1E.USES.Recovery.Period.Initiative.Label",
    abbreviation: "BB1E.USES.Recovery.Period.Initiative.Label",
    type: "special"
  },
  turnStart: {
    label: "BB1E.USES.Recovery.Period.TurnStart.Label",
    abbreviation: "BB1E.USES.Recovery.Period.TurnStart.Abbreviation",
    type: "combat"
  },
  turnEnd: {
    label: "BB1E.USES.Recovery.Period.TurnEnd.Label",
    abbreviation: "BB1E.USES.Recovery.Period.TurnEnd.Abbreviation",
    type: "combat"
  },
  turn: {
    label: "BB1E.USES.Recovery.Period.Turn.Label",
    abbreviation: "BB1E.USES.Recovery.Period.Turn.Label",
    type: "combat"
  }
};
preLocalize("limitedUsePeriods", { keys: ["label", "abbreviation"] });

Object.defineProperty(BB1E.limitedUsePeriods, "recoveryOptions", {
  get() {
    return [
      ...Object.entries(CONFIG.BB1E.limitedUsePeriods)
        .filter(([, config]) => !config.deprecated)
        .map(([value, { label, type }]) => ({
          value, label, group: game.i18n.localize(`BB1E.USES.Recovery.${type?.capitalize() ?? "Time"}`)
        })),
      { value: "recharge", label: game.i18n.localize("BB1E.USES.Recovery.Recharge.Label") }
    ];
  }
});

/* -------------------------------------------- */

/**
 * Periods at which enchantments can be re-bound to new items.
 * @enum {{ label: string }}
 */
BB1E.enchantmentPeriods = {
  sr: {
    label: "BB1E.ENCHANTMENT.Period.ShortRest"
  },
  lr: {
    label: "BB1E.ENCHANTMENT.Period.LongRest"
  },
  atwill: {
    label: "BB1E.ENCHANTMENT.Period.AtWill"
  }
};
preLocalize("enchantmentPeriods", { key: "label" });

/* -------------------------------------------- */

/**
 * Specific equipment types that modify base AC.
 * @enum {string}
 */
BB1E.armorTypes = {
  light: "BB1E.EquipmentLight",
  medium: "BB1E.EquipmentMedium",
  heavy: "BB1E.EquipmentHeavy",
  natural: "BB1E.EquipmentNatural",
  shield: "BB1E.EquipmentShield"
};
preLocalize("armorTypes");

/* -------------------------------------------- */

/**
 * Equipment types that aren't armor.
 * @enum {string}
 */
BB1E.miscEquipmentTypes = {
  clothing: "BB1E.EQUIPMENT.Type.Clothing.Label",
  ring: "BB1E.EQUIPMENT.Type.Ring.Label",
  rod: "BB1E.EQUIPMENT.Type.Rod.Label",
  trinket: "BB1E.EQUIPMENT.Type.Trinket.Label",
  vehicle: "BB1E.EQUIPMENT.Type.Vehicle.Label",
  wand: "BB1E.EQUIPMENT.Type.Wand.Label",
  wondrous: "BB1E.EQUIPMENT.Type.Wondrous.Label"
};
preLocalize("miscEquipmentTypes", { sort: true });

/* -------------------------------------------- */

/**
 * The set of equipment types for armor, clothing, and other objects which can be worn by the character.
 * @enum {string}
 */
BB1E.equipmentTypes = {
  ...BB1E.miscEquipmentTypes,
  ...BB1E.armorTypes
};
preLocalize("equipmentTypes", { sort: true });

/* -------------------------------------------- */

/**
 * The various types of vehicles in which characters can be proficient.
 * @enum {string}
 */
BB1E.vehicleTypes = {
  air: "BB1E.VehicleTypeAir",
  land: "BB1E.VehicleTypeLand",
  space: "BB1E.VehicleTypeSpace",
  water: "BB1E.VehicleTypeWater"
};
preLocalize("vehicleTypes", { sort: true });

/* -------------------------------------------- */

/**
 * The set of Armor Proficiencies which a character may have.
 * @type {object}
 */
BB1E.armorProficiencies = {
  lgt: "BB1E.ArmorLightProficiency",
  med: "BB1E.ArmorMediumProficiency",
  hvy: "BB1E.ArmorHeavyProficiency",
  shl: "BB1E.EquipmentShieldProficiency"
};
preLocalize("armorProficiencies");

/**
 * A mapping between `BB1E.equipmentTypes` and `BB1E.armorProficiencies` that
 * is used to determine if character has proficiency when adding an item.
 * @enum {(boolean|string)}
 */
BB1E.armorProficienciesMap = {
  natural: true,
  clothing: true,
  light: "lgt",
  medium: "med",
  heavy: "hvy",
  shield: "shl"
};

/**
 * The basic armor types in 5e. This enables specific armor proficiencies,
 * automated AC calculation in NPCs, and starting equipment.
 * @enum {string}
 */
BB1E.armorIds = {
  breastplate: "Compendium.bb1e.equipment24.Item.phbarmBreastplat",
  chainmail: "Compendium.bb1e.equipment24.Item.phbarmChainMail0",
  chainshirt: "Compendium.bb1e.equipment24.Item.phbarmChainShirt",
  halfplate: "Compendium.bb1e.equipment24.Item.phbarmHalfPlateA",
  hide: "Compendium.bb1e.equipment24.Item.phbarmHideArmor0",
  leather: "Compendium.bb1e.equipment24.Item.phbarmLeatherArm",
  padded: "Compendium.bb1e.equipment24.Item.phbarmPaddedArmo",
  plate: "Compendium.bb1e.equipment24.Item.phbarmPlateArmor",
  ringmail: "Compendium.bb1e.equipment24.Item.phbarmRingMail00",
  scalemail: "Compendium.bb1e.equipment24.Item.phbarmScaleMail0",
  splint: "Compendium.bb1e.equipment24.Item.phbarmSplintArmo",
  studded: "Compendium.bb1e.equipment24.Item.phbarmStuddedLea"
};

/**
 * The basic shield in 5e.
 * @enum {string}
 */
BB1E.shieldIds = {
  shield: "Compendium.bb1e.equipment24.Item.phbarmShield0000"
};

/**
 * Common armor class calculations.
 * @enum {{ label: string, [formula]: string }}
 */
BB1E.armorClasses = {
  flat: {
    label: "BB1E.ArmorClassFlat",
    formula: "@attributes.ac.flat"
  },
  natural: {
    label: "BB1E.ArmorClassNatural",
    formula: "@attributes.ac.flat"
  },
  default: {
    label: "BB1E.ArmorClassEquipment",
    formula: "@attributes.ac.armor + @attributes.ac.dex"
  },
  mage: {
    label: "BB1E.ArmorClassMage",
    formula: "13 + @abilities.dex.mod"
  },
  draconic: {
    label: "BB1E.ArmorClassDraconic",
    formula: "13 + @abilities.dex.mod"
  },
  unarmoredMonk: {
    label: "BB1E.ArmorClassUnarmoredMonk",
    formula: "10 + @abilities.dex.mod + @abilities.wis.mod"
  },
  unarmoredBarb: {
    label: "BB1E.ArmorClassUnarmoredBarbarian",
    formula: "10 + @abilities.dex.mod + @abilities.con.mod"
  },
  unarmoredBard: {
    label: "BB1E.ArmorClassUnarmoredBard",
    formula: "10 + @abilities.dex.mod + @abilities.cha.mod"
  },
  custom: {
    label: "BB1E.ArmorClassCustom"
  }
};
preLocalize("armorClasses", { key: "label" });

/* -------------------------------------------- */

/**
 * Configuration data for an items that have sub-types.
 *
 * @typedef {object} SubtypeTypeConfiguration
 * @property {string} label                       Localized label for this type.
 * @property {Record<string, string>} [subtypes]  Enum containing localized labels for subtypes.
 */

/**
 * Enumerate the valid consumable types which are recognized by the system.
 * @enum {SubtypeTypeConfiguration}
 */
BB1E.consumableTypes = {
  ammo: {
    label: "BB1E.CONSUMABLE.Type.Ammunition.Label",
    subtypes: {
      arrow: "BB1E.CONSUMABLE.Type.Ammunition.Arrow",
      crossbowBolt: "BB1E.CONSUMABLE.Type.Ammunition.Bolt",
      energyCell: "BB1E.CONSUMABLE.Type.Ammunition.EnergyCell",
      firearmBullet: "BB1E.CONSUMABLE.Type.Ammunition.BulletFirearm",
      slingBullet: "BB1E.CONSUMABLE.Type.Ammunition.BulletSling",
      blowgunNeedle: "BB1E.CONSUMABLE.Type.Ammunition.Needle"
    }
  },
  potion: {
    label: "BB1E.CONSUMABLE.Type.Potion.Label"
  },
  poison: {
    label: "BB1E.CONSUMABLE.Type.Poison.Label",
    subtypes: {
      contact: "BB1E.CONSUMABLE.Type.Poison.Contact",
      ingested: "BB1E.CONSUMABLE.Type.Poison.Ingested",
      inhaled: "BB1E.CONSUMABLE.Type.Poison.Inhaled",
      injury: "BB1E.CONSUMABLE.Type.Poison.Injury"
    }
  },
  food: {
    label: "BB1E.CONSUMABLE.Type.Food.Label"
  },
  scroll: {
    label: "BB1E.CONSUMABLE.Type.Scroll.Label"
  },
  wand: {
    label: "BB1E.CONSUMABLE.Type.Wand.Label"
  },
  rod: {
    label: "BB1E.CONSUMABLE.Type.Rod.Label"
  },
  trinket: {
    label: "BB1E.CONSUMABLE.Type.Trinket.Label"
  }
};
preLocalize("consumableTypes", { key: "label", sort: true });
preLocalize("consumableTypes.ammo.subtypes", { sort: true });
preLocalize("consumableTypes.poison.subtypes", { sort: true });

/* -------------------------------------------- */

/**
 * Types of containers.
 * @enum {string}
 */
BB1E.containerTypes = {
  backpack: "H8YCd689ezlD26aT",
  barrel: "7Yqbqg5EtVW16wfT",
  basket: "Wv7HzD6dv1P0q78N",
  boltcase: "eJtPBiZtr2pp6ynt",
  bottle: "HZp69hhyNZUUCipF",
  bucket: "mQVYcHmMSoCUnBnM",
  case: "5mIeX824uMklU3xq",
  chest: "2YbuclKfhDL0bU4u",
  flask: "lHS63sC6bypENNlR",
  jug: "0ZBWwjFz3nIAXMLW",
  pot: "M8xM8BLK4tpUayEE",
  pitcher: "nXWdGtzi8DXDLLsL",
  pouch: "9bWTRRDym06PzSAf",
  quiver: "4MtQKPn9qMWCFjDA",
  sack: "CNdDj8dsXVpRVpXt",
  saddlebags: "TmfaFUSZJAotndn9",
  tankard: "uw6fINSmZ2j2o57A",
  vial: "meJEfX3gZgtMX4x2"
};

/* -------------------------------------------- */

/**
 * Configuration data for spellcasting foci.
 *
 * @typedef {object} SpellcastingFocusConfiguration
 * @property {string} label                    Localized label for this category.
 * @property {Object<string, string>} itemIds  Item IDs or UUIDs.
 */

/**
 * Type of spellcasting foci.
 * @enum {SpellcastingFocusConfiguration}
 */
BB1E.focusTypes = {
  arcane: {
    label: "BB1E.Focus.Arcane",
    itemIds: {
      crystal: "Compendium.bb1e.equipment24.Item.phbafcCrystal000",
      orb: "Compendium.bb1e.equipment24.Item.phbafcOrb0000000",
      rod: "Compendium.bb1e.equipment24.Item.phbafcRod0000000",
      staff: "Compendium.bb1e.equipment24.Item.phbafcStaffalsoa",
      wand: "Compendium.bb1e.equipment24.Item.phbafcWand000000"
    }
  },
  druidic: {
    label: "BB1E.Focus.Druidic",
    itemIds: {
      mistletoe: "Compendium.bb1e.equipment24.Item.phbdfcSprigofmis",
      woodenstaff: "Compendium.bb1e.equipment24.Item.phbdfcWoodenstaf",
      yewwand: "Compendium.bb1e.equipment24.Item.phbdfcYewwand000"
    }
  },
  holy: {
    label: "BB1E.Focus.Holy",
    itemIds: {
      amulet: "Compendium.bb1e.equipment24.Item.phbhsyAmuletworn",
      emblem: "Compendium.bb1e.equipment24.Item.phbhsyEmblemborn",
      reliquary: "Compendium.bb1e.equipment24.Item.phbhsyReliquaryh"
    }
  }
};
preLocalize("focusTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * Types of "features" items.
 * @enum {SubtypeTypeConfiguration}
 */
BB1E.featureTypes = {
  background: {
    label: "BB1E.Feature.Background"
  },
  class: {
    label: "BB1E.Feature.Class.Label",
    subtypes: {
      arcaneShot: "BB1E.Feature.Class.ArcaneShot",
      artificerInfusion: "BB1E.Feature.Class.ArtificerInfusion",
      channelDivinity: "BB1E.Feature.Class.ChannelDivinity",
      defensiveTactic: "BB1E.Feature.Class.DefensiveTactic",
      eldritchInvocation: "BB1E.Feature.Class.EldritchInvocation",
      elementalDiscipline: "BB1E.Feature.Class.ElementalDiscipline",
      fightingStyle: "BB1E.Feature.Class.FightingStyle",
      huntersPrey: "BB1E.Feature.Class.HuntersPrey",
      ki: "BB1E.Feature.Class.Ki",
      maneuver: "BB1E.Feature.Class.Maneuver",
      metamagic: "BB1E.Feature.Class.Metamagic",
      multiattack: "BB1E.Feature.Class.Multiattack",
      pact: "BB1E.Feature.Class.PactBoon",
      psionicPower: "BB1E.Feature.Class.PsionicPower",
      rune: "BB1E.Feature.Class.Rune",
      superiorHuntersDefense: "BB1E.Feature.Class.SuperiorHuntersDefense"
    }
  },
  monster: {
    label: "BB1E.Feature.Monster"
  },
  race: {
    label: "BB1E.Feature.Species"
  },
  enchantment: {
    label: "BB1E.ENCHANTMENT.Label",
    subtypes: {
      artificerInfusion: "BB1E.Feature.Class.ArtificerInfusion",
      rune: "BB1E.Feature.Class.Rune"
    }
  },
  feat: {
    label: "BB1E.Feature.Feat.Label",
    subtypes: {
      general: "BB1E.Feature.Feat.General",
      origin: "BB1E.Feature.Feat.Origin",
      fightingStyle: "BB1E.Feature.Feat.FightingStyle",
      epicBoon: "BB1E.Feature.Feat.EpicBoon"
    }
  },
  supernaturalGift: {
    label: "BB1E.Feature.SupernaturalGift.Label",
    subtypes: {
      blessing: "BB1E.Feature.SupernaturalGift.Blessing",
      charm: "BB1E.Feature.SupernaturalGift.Charm",
      epicBoon: "BB1E.Feature.SupernaturalGift.EpicBoon"
    }
  },
  vehicle: {
    label: "BB1E.Feature.Vehicle.Label"
  }
};
preLocalize("featureTypes", { key: "label" });
preLocalize("featureTypes.class.subtypes", { sort: true });
preLocalize("featureTypes.enchantment.subtypes", { sort: true });
preLocalize("featureTypes.feat.subtypes", { sort: true });
preLocalize("featureTypes.supernaturalGift.subtypes", { sort: true });

/* -------------------------------------------- */

/**
 * Configuration data for item properties.
 *
 * @typedef {object} ItemPropertyConfiguration
 * @property {string} label           Localized label.
 * @property {string} [abbreviation]  Localized abbreviation.
 * @property {string} [icon]          Icon that can be used in certain places to represent this property.
 * @property {string} [reference]     Reference to a rule page describing this property.
 * @property {boolean} [isPhysical]   Is this property one that can cause damage resistance bypasses?
 * @property {boolean} [isTag]        Is this spell property a tag, rather than a component?
 */

/**
 * The various properties of all item types.
 * @enum {ItemPropertyConfiguration}
 */
BB1E.itemProperties = {
  ada: {
    label: "BB1E.ITEM.Property.Adamantine",
    isPhysical: true
  },
  amm: {
    label: "BB1E.ITEM.Property.Ammunition"
  },
  concentration: {
    label: "BB1E.ITEM.Property.Concentration",
    abbreviation: "BB1E.ConcentrationAbbr",
    icon: "systems/bb1e/icons/svg/statuses/concentrating.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.ow58p27ctAnr4VPH",
    isTag: true
  },
  fin: {
    label: "BB1E.ITEM.Property.Finesse"
  },
  fir: {
    label: "BB1E.ITEM.Property.Firearm"
  },
  foc: {
    label: "BB1E.ITEM.Property.Focus"
  },
  hvy: {
    label: "BB1E.ITEM.Property.Heavy"
  },
  lgt: {
    label: "BB1E.ITEM.Property.Light"
  },
  lod: {
    label: "BB1E.ITEM.Property.Loading"
  },
  material: {
    label: "BB1E.ITEM.Property.Material",
    abbreviation: "BB1E.ComponentMaterialAbbr",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.AeH5eDS4YeM9RETC"
  },
  mgc: {
    label: "BB1E.ITEM.Property.Magical",
    icon: "systems/bb1e/icons/svg/properties/magical.svg",
    isPhysical: true
  },
  rch: {
    label: "BB1E.ITEM.Property.Reach"
  },
  rel: {
    label: "BB1E.ITEM.Property.Reload"
  },
  ret: {
    label: "BB1E.ITEM.Property.Returning"
  },
  ritual: {
    label: "BB1E.ITEM.Property.Ritual",
    abbreviation: "BB1E.RitualAbbr",
    icon: "systems/bb1e/icons/svg/items/spell.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.FjWqT5iyJ89kohdA",
    isTag: true
  },
  sidekick: {
    label: "BB1E.ITEM.Property.Sidekick"
  },
  sil: {
    label: "BB1E.ITEM.Property.Silvered",
    isPhysical: true
  },
  somatic: {
    label: "BB1E.ITEM.Property.Somatic",
    abbreviation: "BB1E.ComponentSomaticAbbr",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.qwUNgUNilEmZkSC9"
  },
  spc: {
    label: "BB1E.ITEM.Property.Special"
  },
  stealthDisadvantage: {
    label: "BB1E.ITEM.Property.StealthDisadvantage"
  },
  thr: {
    label: "BB1E.ITEM.Property.Thrown"
  },
  trait: {
    label: "BB1E.ITEM.Property.Trait"
  },
  two: {
    label: "BB1E.ITEM.Property.TwoHanded"
  },
  ver: {
    label: "BB1E.ITEM.Property.Versatile"
  },
  vocal: {
    label: "BB1E.ITEM.Property.Verbal",
    abbreviation: "BB1E.ComponentVerbalAbbr",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.6UXTNWMCQ0nSlwwx"
  },
  weightlessContents: {
    label: "BB1E.ITEM.Property.WeightlessContents"
  }
};
preLocalize("itemProperties", { keys: ["label", "abbreviation"], sort: true });

/* -------------------------------------------- */

/**
 * The various properties of an item per item type.
 * @enum {object}
 */
BB1E.validProperties = {
  class: new Set([
    "sidekick"
  ]),
  consumable: new Set([
    "mgc"
  ]),
  container: new Set([
    "mgc",
    "weightlessContents"
  ]),
  equipment: new Set([
    "ada",
    "foc",
    "mgc",
    "stealthDisadvantage"
  ]),
  feat: new Set([
    "mgc",
    "trait"
  ]),
  loot: new Set([
    "mgc"
  ]),
  weapon: new Set([
    "ada",
    "amm",
    "fin",
    "fir",
    "foc",
    "hvy",
    "lgt",
    "lod",
    "mgc",
    "rch",
    "rel",
    "ret",
    "sil",
    "spc",
    "thr",
    "two",
    "ver"
  ]),
  spell: new Set([
    "vocal",
    "somatic",
    "material",
    "concentration",
    "ritual"
  ]),
  tool: new Set([
    "mgc"
  ])
};

/* -------------------------------------------- */

/**
 * Configuration data for an item with the "loot" type.
 *
 * @typedef {object} LootTypeConfiguration
 * @property {string} label                       Localized label for this type.
 */

/**
 * Types of "loot" items.
 * @enum {LootTypeConfiguration}
 */
BB1E.lootTypes = {
  art: {
    label: "BB1E.Loot.Art"
  },
  gear: {
    label: "BB1E.Loot.Gear"
  },
  gem: {
    label: "BB1E.Loot.Gem"
  },
  junk: {
    label: "BB1E.Loot.Junk"
  },
  material: {
    label: "BB1E.Loot.Material"
  },
  resource: {
    label: "BB1E.Loot.Resource"
  },
  treasure: {
    label: "BB1E.Loot.Treasure"
  }
};
preLocalize("lootTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * @typedef {object} CurrencyConfiguration
 * @property {string} label         Localized label for the currency.
 * @property {string} abbreviation  Localized abbreviation for the currency.
 * @property {number} conversion    Number by which this currency should be multiplied to arrive at a standard value.
 * @property {string} icon          Icon representing the currency in the interface.
 */

/**
 * The valid currency denominations with localized labels, abbreviations, and conversions.
 * The conversion number defines how many of that currency are equal to one GP.
 * @enum {CurrencyConfiguration}
 */
BB1E.currencies = {
  pp: {
    label: "BB1E.CurrencyPP",
    abbreviation: "BB1E.CurrencyAbbrPP",
    conversion: 0.1,
    icon: "systems/bb1e/icons/currency/platinum.webp"
  },
  gp: {
    label: "BB1E.CurrencyGP",
    abbreviation: "BB1E.CurrencyAbbrGP",
    conversion: 1,
    icon: "systems/bb1e/icons/currency/gold.webp"
  },
  ep: {
    label: "BB1E.CurrencyEP",
    abbreviation: "BB1E.CurrencyAbbrEP",
    conversion: 2,
    icon: "systems/bb1e/icons/currency/electrum.webp"
  },
  sp: {
    label: "BB1E.CurrencySP",
    abbreviation: "BB1E.CurrencyAbbrSP",
    conversion: 10,
    icon: "systems/bb1e/icons/currency/silver.webp"
  },
  cp: {
    label: "BB1E.CurrencyCP",
    abbreviation: "BB1E.CurrencyAbbrCP",
    conversion: 100,
    icon: "systems/bb1e/icons/currency/copper.webp"
  }
};
preLocalize("currencies", { keys: ["label", "abbreviation"] });

/* -------------------------------------------- */

/**
 * @typedef CraftingConfiguration
 * @property {CraftingCostsMultiplier} consumable        Discounts for crafting a magical consumable.
 * @property {Record<string, CraftingCosts>} exceptions  Crafting costs for items that are exception to the general
 *                                                       crafting rules, by identifier.
 * @property {Record<string, CraftingCosts>} magic       Magic item crafting costs by rarity.
 * @property {CraftingCostsMultiplier} mundane           Multipliers for crafting mundane items.
 * @property {Record<number, CraftingCosts>} scrolls     Crafting costs for spell scrolls by level.
 */

/**
 * @typedef CraftingCostsMultiplier
 * @property {number} days  The days multiplier.
 * @property {number} gold  The gold multiplier.
 */

/**
 * @typedef CraftingCosts
 * @property {number} days  The number of days required to craft the item, not including its base item.
 * @property {number} gold  The amount of gold required for the raw materials, not including the base item.
 */

/**
 * Configuration data for crafting costs.
 * @type {CraftingConfiguration}
 */
BB1E.crafting = {
  consumable: {
    days: .5,
    gold: .5
  },
  exceptions: {
    "potion-of-healing": {
      days: 1,
      gold: 25
    }
  },
  magic: {
    common: {
      days: 5,
      gold: 50
    },
    uncommon: {
      days: 10,
      gold: 200
    },
    rare: {
      days: 50,
      gold: 2_000
    },
    veryRare: {
      days: 125,
      gold: 20_000
    },
    legendary: {
      days: 250,
      gold: 100_000
    }
  },
  mundane: {
    days: .1,
    gold: .5
  },
  scrolls: {
    0: {
      days: 1,
      gold: 15
    },
    1: {
      days: 1,
      gold: 25
    },
    2: {
      days: 3,
      gold: 100
    },
    3: {
      days: 5,
      gold: 150
    },
    4: {
      days: 10,
      gold: 1_000
    },
    5: {
      days: 25,
      gold: 1_500
    },
    6: {
      days: 40,
      gold: 10_000
    },
    7: {
      days: 50,
      gold: 12_500
    },
    8: {
      days: 60,
      gold: 15_000
    },
    9: {
      days: 120,
      gold: 50_000
    }
  }
};

/* -------------------------------------------- */
/*  Damage                                      */
/* -------------------------------------------- */

/**
 * Standard dice spread available for things like damage.
 * @type {number[]}
 */
BB1E.dieSteps = [4, 6, 8, 10, 12, 20, 100];

/* -------------------------------------------- */

/**
 * Methods by which damage scales relative to the overall scaling increase.
 * @enum {{ label: string, labelCantrip: string }}
 */
BB1E.damageScalingModes = {
  whole: {
    label: "BB1E.DAMAGE.Scaling.Whole",
    labelCantrip: "BB1E.DAMAGE.Scaling.WholeCantrip"
  },
  half: {
    label: "BB1E.DAMAGE.Scaling.Half",
    labelCantrip: "BB1E.DAMAGE.Scaling.HalfCantrip"
  }
};
preLocalize("damageScalingModes", { keys: ["label", "labelCantrip"] });

/* -------------------------------------------- */

/**
 * Configuration data for damage types.
 *
 * @typedef {object} DamageTypeConfiguration
 * @property {string} label          Localized label.
 * @property {string} icon           Icon representing this type.
 * @property {boolean} [isPhysical]  Is this a type that can be bypassed by magical or silvered weapons?
 * @property {string} [reference]    Reference to a rule page describing this damage type.
 * @property {Color} [color]         Visual color of the damage type.
 */

/**
 * Types of damage the can be caused by abilities.
 * @enum {DamageTypeConfiguration}
 */
BB1E.damageTypes = {
  acid: {
    label: "BB1E.DamageAcid",
    icon: "systems/bb1e/icons/svg/damage/acid.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.IQhbKRPe1vCPdh8v",
    color: new Color(0x839D50)
  },
  bludgeoning: {
    label: "BB1E.DamageBludgeoning",
    icon: "systems/bb1e/icons/svg/damage/bludgeoning.svg",
    isPhysical: true,
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.39LFrlef94JIYO8m",
    color: new Color(0x0000A0)
  },
  cold: {
    label: "BB1E.DamageCold",
    icon: "systems/bb1e/icons/svg/damage/cold.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.4xsFUooHDEdfhw6g",
    color: new Color(0xADD8E6)
  },
  fire: {
    label: "BB1E.DamageFire",
    icon: "systems/bb1e/icons/svg/damage/fire.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.f1S66aQJi4PmOng6",
    color: new Color(0xFF4500)
  },
  force: {
    label: "BB1E.DamageForce",
    icon: "systems/bb1e/icons/svg/damage/force.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.eFTWzngD8dKWQuUR",
    color: new Color(0x800080)
  },
  lightning: {
    label: "BB1E.DamageLightning",
    icon: "systems/bb1e/icons/svg/damage/lightning.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.9SaxFJ9bM3SutaMC",
    color: new Color(0x1E90FF)
  },
  necrotic: {
    label: "BB1E.DamageNecrotic",
    icon: "systems/bb1e/icons/svg/damage/necrotic.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.klOVUV5G1U7iaKoG",
    color: new Color(0x006400)
  },
  piercing: {
    label: "BB1E.DamagePiercing",
    icon: "systems/bb1e/icons/svg/damage/piercing.svg",
    isPhysical: true,
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.95agSnEGTdAmKhyC",
    color: new Color(0xC0C0C0)
  },
  poison: {
    label: "BB1E.DamagePoison",
    icon: "systems/bb1e/icons/svg/damage/poison.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.k5wOYXdWPzcWwds1",
    color: new Color(0x8A2BE2)
  },
  psychic: {
    label: "BB1E.DamagePsychic",
    icon: "systems/bb1e/icons/svg/damage/psychic.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.YIKbDv4zYqbE5teJ",
    color: new Color(0xFF1493)
  },
  radiant: {
    label: "BB1E.DamageRadiant",
    icon: "systems/bb1e/icons/svg/damage/radiant.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.5tcK9buXWDOw8yHH",
    color: new Color(0xFFD700)
  },
  slashing: {
    label: "BB1E.DamageSlashing",
    icon: "systems/bb1e/icons/svg/damage/slashing.svg",
    isPhysical: true,
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.sz2XKQ5lgsdPEJOa",
    color: new Color(0x8B0000)
  },
  thunder: {
    label: "BB1E.DamageThunder",
    icon: "systems/bb1e/icons/svg/damage/thunder.svg",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.iqsmMHk7FSpiNkQy",
    color: new Color(0x708090)
  }
};
preLocalize("damageTypes", { keys: ["label"], sort: true });

/* -------------------------------------------- */

/**
 * Display aggregated damage in chat cards.
 * @type {boolean}
 */
BB1E.aggregateDamageDisplay = true;
/* -------------------------------------------- */

/**
 * Different types of healing that can be applied using abilities.
 * @enum {string}
 */
BB1E.healingTypes = {
  healing: {
    label: "BB1E.Healing",
    icon: "systems/bb1e/icons/svg/damage/healing.svg",
    color: new Color(0x46C252)
  },
  temphp: {
    label: "BB1E.HealingTemp",
    icon: "systems/bb1e/icons/svg/damage/temphp.svg",
    color: new Color(0x4B66DE)
  }
};
preLocalize("healingTypes", { keys: ["label"] });

/* -------------------------------------------- */
/*  Movement                                    */
/* -------------------------------------------- */

/**
 * Types of terrain that can cause difficult terrain.
 * @enum {{ label: string }}
 */
BB1E.difficultTerrainTypes = {
  ice: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Ice"
  },
  liquid: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Liquid"
  },
  plants: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Plants"
  },
  rocks: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Rocks"
  },
  slope: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Slope"
  },
  snow: {
    label: "BB1E.REGIONBEHAVIORS.DIFFICULTTERRAIN.Type.Snow"
  }
};
preLocalize("difficultTerrainTypes", { key: "label", sort: true });

/* -------------------------------------------- */

/**
 * @typedef MovementTypeConfig
 * @property {string} label            Localized label for the movement type.
 * @property {boolean} [walkFallback]  When this special movement type runs out, can the actor fall back to using their
 *                                     walk speed at 2x cost?
 */

/**
 * Types of movement supported by creature actors in the system.
 * @enum {MovementTypeConfig}
 */
BB1E.movementTypes = {
  burrow: {
    label: "BB1E.MovementBurrow"
  },
  climb: {
    label: "BB1E.MovementClimb",
    walkFallback: true
  },
  fly: {
    label: "BB1E.MovementFly"
  },
  swim: {
    label: "BB1E.MovementSwim",
    walkFallback: true
  },
  walk: {
    label: "BB1E.MovementWalk"
  }
};
preLocalize("movementTypes", { key: "label", sort: true });
patchConfig("movementTypes", "label", { since: "BB1e 5.1", until: "BB1e 5.3" });

/* -------------------------------------------- */

/**
 * @typedef TravelPaceConfig
 * @property {string} label       The human-readable label.
 * @property {number} standard    The standard pace value in miles per day.
 * @property {number} multiplier  The speed up or slow down factor for this travel pace.
 */

/**
 * Available travel paces.
 * @type {Readonly<Record<string, TravelPaceConfig>>}
 */
BB1E.travelPace = Object.freeze({
  slow: {
    label: "BB1E.Travel.Pace.Slow",
    standard: 18,
    multiplier: 2 / 3
  },
  normal: {
    label: "BB1E.Travel.Pace.Normal",
    standard: 24,
    multiplier: 1
  },
  fast: {
    label: "BB1E.Travel.Pace.Fast",
    standard: 30,
    multiplier: 4 / 3
  }
});
preLocalize("travelPace", { key: "label" });

/* -------------------------------------------- */
/*  Measurement                                 */
/* -------------------------------------------- */

/**
 * Default units used for imperial & metric settings.
 * @enum {{ imperial: string, metric: string }}
 */
BB1E.defaultUnits = {
  length: {
    imperial: "ft",
    metric: "m"
  },
  travel: {
    imperial: "mi",
    metric: "km"
  },
  volume: {
    imperial: "cubicFoot",
    metric: "liter"
  },
  weight: {
    imperial: "lb",
    metric: "kg"
  }
};

/* -------------------------------------------- */

/**
 * @typedef {object} UnitConfiguration
 * @property {string} label              Localized label for the unit.
 * @property {string} abbreviation       Localized abbreviation for the unit.
 * @property {number} conversion         Multiplier used to convert between various units.
 * @property {string} [counted]          Localization path for counted plural forms in various unit display modes.
 *                                       Only necessary if non-supported unit or using a non-standard name for a
 *                                       supported unit.
 * @property {string} [formattingUnit]   Unit formatting value as supported by javascript's internationalization system:
 *                                       https://tc39.es/ecma402/#table-sanctioned-single-unit-identifiers. Only
 *                                       required if the formatting name doesn't match the unit key.
 * @property {"imperial"|"metric"} type  Whether this is an "imperial" or "metric" unit.
 * @property {"day"|"round"} [travelResolution]  Whether the distance is per-round or per-day when used in the context
 *                                               of overland travel.
 */

/**
 * The valid units of measure for movement distances in the game system.
 * @enum {UnitConfiguration}
 */
BB1E.movementUnits = {
  ft: {
    label: "BB1E.UNITS.DISTANCE.Foot.Label",
    abbreviation: "BB1E.UNITS.DISTANCE.Foot.Abbreviation",
    conversion: 1,
    formattingUnit: "foot",
    type: "imperial",
    travelResolution: "round"
  },
  mi: {
    label: "BB1E.UNITS.DISTANCE.Mile.Label",
    abbreviation: "BB1E.UNITS.DISTANCE.Mile.Abbreviation",
    conversion: 5_280,
    formattingUnit: "mile",
    type: "imperial",
    travelResolution: "day"
  },
  m: {
    label: "BB1E.UNITS.DISTANCE.Meter.Label",
    abbreviation: "BB1E.UNITS.DISTANCE.Meter.Abbreviation",
    conversion: 10 / 3, // D&D uses a simplified 5ft -> 1.5m conversion.
    formattingUnit: "meter",
    type: "metric",
    travelResolution: "round"
  },
  km: {
    label: "BB1E.UNITS.DISTANCE.Kilometer.Label",
    abbreviation: "BB1E.UNITS.DISTANCE.Kilometer.Abbreviation",
    conversion: 10_000 / 3, // Matching simplified conversion
    formattingUnit: "kilometer",
    type: "metric",
    travelResolution: "day"
  }
};
preLocalize("movementUnits", { keys: ["label", "abbreviation"] });

/* -------------------------------------------- */

/**
 * The types of range that are used for measuring actions and effects.
 * @enum {string}
 */
BB1E.rangeTypes = {
  self: "BB1E.DistSelf",
  touch: "BB1E.DistTouch",
  spec: "BB1E.Special",
  any: "BB1E.DistAny"
};
preLocalize("rangeTypes");

/* -------------------------------------------- */

/**
 * The valid units of measure for the range of an action or effect. A combination of `BB1E.movementUnits` and
 * `BB1E.rangeUnits`.
 * @enum {string}
 */
BB1E.distanceUnits = {
  ...Object.fromEntries(Object.entries(BB1E.movementUnits).map(([k, { label }]) => [k, label])),
  ...BB1E.rangeTypes
};
preLocalize("distanceUnits");

/* -------------------------------------------- */

/**
 * The valid units for measurement of volume.
 * @enum {UnitConfiguration}
 */
BB1E.volumeUnits = {
  cubicFoot: {
    label: "BB1E.UNITS.VOLUME.CubicFoot.Label",
    abbreviation: "BB1E.UNITS.Volume.CubicFoot.Abbreviation",
    counted: "BB1E.UNITS.Volume.CubicFoot.Counted",
    conversion: 1,
    type: "imperial"
  },
  liter: {
    label: "BB1E.UNITS.VOLUME.Liter.Label",
    abbreviation: "BB1E.UNITS.Volume.Liter.Abbreviation",
    conversion: 1 / 28.317,
    type: "metric"
  }
};
preLocalize("volumeUnits", { keys: ["label", "abbreviation"] });

/* -------------------------------------------- */

/**
 * The valid units for measurement of weight.
 * @enum {UnitConfiguration}
 */
BB1E.weightUnits = {
  lb: {
    label: "BB1E.UNITS.WEIGHT.Pound.Label",
    abbreviation: "BB1E.UNITS.WEIGHT.Pound.Abbreviation",
    conversion: 1,
    formattingUnit: "pound",
    type: "imperial"
  },
  tn: {
    label: "BB1E.UNITS.WEIGHT.Ton.Label",
    abbreviation: "BB1E.UNITS.WEIGHT.Ton.Abbreviation",
    counted: "BB1E.UNITS.WEIGHT.Ton.Counted",
    conversion: 2000,
    type: "imperial"
  },
  kg: {
    label: "BB1E.UNITS.WEIGHT.Kilogram.Label",
    abbreviation: "BB1E.UNITS.WEIGHT.Kilogram.Abbreviation",
    conversion: 2.5,
    formattingUnit: "kilogram",
    type: "metric"
  },
  Mg: {
    label: "BB1E.UNITS.WEIGHT.Megagram.Label",
    abbreviation: "BB1E.UNITS.WEIGHT.Megagram.Abbreviation",
    counted: "BB1E.UNITS.WEIGHT.Megagram.Counted",
    conversion: 2500,
    type: "metric"
  }
};
preLocalize("weightUnits", { keys: ["label", "abbreviation"] });

/* -------------------------------------------- */

/**
 * Encumbrance configuration data.
 *
 * @typedef {object} EncumbranceConfiguration
 * @property {Record<string, number>} currencyPerWeight  Pieces of currency that equal a base weight (lbs or kgs).
 * @property {Record<string, object>} effects            Data used to create encumbrance-related Active Effects.
 * @property {object} threshold                          Amount to multiply strength to get given capacity threshold.
 * @property {Record<string, number>} threshold.encumbered
 * @property {Record<string, number>} threshold.heavilyEncumbered
 * @property {Record<string, number>} threshold.maximum
 * @property {Record<string, {ft: number, m: number}>} speedReduction  Speed reduction caused by encumbered status.
 * @property {Record<string, number>} vehicleWeightMultiplier  Multiplier used to determine vehicle carrying capacity.
 * @property {Record<string, Record<string, string>>} baseUnits  Base units used to calculate carrying weight.
 */

/**
 * Configure aspects of encumbrance calculation so that it could be configured by modules.
 * @type {EncumbranceConfiguration}
 */
BB1E.encumbrance = {
  currencyPerWeight: {
    imperial: 50,
    metric: 110
  },
  effects: {
    encumbered: {
      name: "EFFECT.BB1E.StatusEncumbered",
      img: "systems/bb1e/icons/svg/statuses/encumbered.svg"
    },
    heavilyEncumbered: {
      name: "EFFECT.BB1E.StatusHeavilyEncumbered",
      img: "systems/bb1e/icons/svg/statuses/heavily-encumbered.svg"
    },
    exceedingCarryingCapacity: {
      name: "EFFECT.BB1E.StatusExceedingCarryingCapacity",
      img: "systems/bb1e/icons/svg/statuses/exceeding-carrying-capacity.svg"
    }
  },
  threshold: {
    encumbered: {
      imperial: 5,
      metric: 2.5
    },
    heavilyEncumbered: {
      imperial: 10,
      metric: 5
    },
    maximum: {
      imperial: 15,
      metric: 7.5
    }
  },
  speedReduction: {
    encumbered: {
      ft: 10,
      m: 3
    },
    heavilyEncumbered: {
      ft: 20,
      m: 6
    },
    exceedingCarryingCapacity: {
      ft: 5,
      m: 1.5
    }
  },
  baseUnits: {
    default: {
      imperial: "lb",
      metric: "kg"
    },
    vehicle: {
      imperial: "tn",
      metric: "Mg"
    }
  }
};
preLocalize("encumbrance.effects", { key: "name" });

/* -------------------------------------------- */
/*  Targeting                                   */
/* -------------------------------------------- */

/**
 * @typedef {object} IndividualTargetDefinition
 * @property {string} label           Localized label for this type.
 * @property {string} [counted]       Localization path for counted plural forms. Only necessary for scalar types.
 * @property {boolean} [scalar=true]  Can this target take an associated numeric value?
 */

/**
 * Targeting types that apply to one or more distinct targets.
 * @enum {IndividualTargetDefinition}
 */
BB1E.individualTargetTypes = {
  self: {
    label: "BB1E.TARGET.Type.Self.Label",
    scalar: false
  },
  ally: {
    label: "BB1E.TARGET.Type.Ally.Label",
    counted: "BB1E.TARGET.Type.Ally.Counted"
  },
  enemy: {
    label: "BB1E.TARGET.Type.Enemy.Label",
    counted: "BB1E.TARGET.Type.Enemy.Counted"
  },
  creature: {
    label: "BB1E.TARGET.Type.Creature.Label",
    counted: "BB1E.TARGET.Type.Creature.Counted"
  },
  object: {
    label: "BB1E.TARGET.Type.Object.Label",
    counted: "BB1E.TARGET.Type.Object.Counted"
  },
  space: {
    label: "BB1E.TARGET.Type.Space.Label",
    counted: "BB1E.TARGET.Type.Space.Counted"
  },
  creatureOrObject: {
    label: "BB1E.TARGET.Type.CreatureOrObject.Label",
    counted: "BB1E.TARGET.Type.CreatureOrObject.Counted"
  },
  any: {
    label: "BB1E.TARGET.Type.Any.Label",
    counted: "BB1E.TARGET.Type.Target.Counted"
  },
  willing: {
    label: "BB1E.TARGET.Type.WillingCreature.Label",
    counted: "BB1E.TARGET.Type.WillingCreature.Counted"
  }
};
preLocalize("individualTargetTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * Information needed to represent different area of effect target types.
 *
 * @typedef {object} AreaTargetDefinition
 * @property {string} label        Localized label for this type.
 * @property {string} counted      Localization path for counted plural forms.
 * @property {string} template     Type of `MeasuredTemplate` create for this target type.
 * @property {string} [reference]  Reference to a rule page describing this area of effect.
 * @property {string[]} [sizes]    List of available sizes for this template. Options are chosen from the list:
 *                                 "radius", "width", "height", "length", "thickness". No more than 3 dimensions
 *                                 may be specified.
 * @property {boolean} [standard]  Is this a standard area of effect as defined explicitly by the rules?
 */

/**
 * Targeting types that cover an area.
 * @enum {AreaTargetDefinition}
 */
BB1E.areaTargetTypes = {
  circle: {
    label: "BB1E.TARGET.Type.Circle.Label",
    counted: "BB1E.TARGET.Type.Circle.Counted",
    template: "circle",
    sizes: ["radius"]
  },
  cone: {
    label: "BB1E.TARGET.Type.Cone.Label",
    counted: "BB1E.TARGET.Type.Cone.Counted",
    template: "cone",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.DqqAOr5JnX71OCOw",
    sizes: ["length"],
    standard: true
  },
  cube: {
    label: "BB1E.TARGET.Type.Cube.Label",
    counted: "BB1E.TARGET.Type.Cube.Counted",
    template: "rect",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.dRfDIwuaHmUQ06uA",
    sizes: ["width"],
    standard: true
  },
  cylinder: {
    label: "BB1E.TARGET.Type.Cylinder.Label",
    counted: "BB1E.TARGET.Type.Cylinder.Counted",
    template: "circle",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.jZFp4R7tXsIqkiG3",
    sizes: ["radius", "height"],
    standard: true
  },
  line: {
    label: "BB1E.TARGET.Type.Line.Label",
    counted: "BB1E.TARGET.Type.Line.Counted",
    template: "ray",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.6DOoBgg7okm9gBc6",
    sizes: ["length", "width"],
    standard: true
  },
  radius: {
    label: "BB1E.TARGET.Type.Emanation.Label",
    counted: "BB1E.TARGET.Type.Emanation.Counted",
    template: "circle",
    standard: true
  },
  sphere: {
    label: "BB1E.TARGET.Type.Sphere.Label",
    counted: "BB1E.TARGET.Type.Sphere.Counted",
    template: "circle",
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.npdEWb2egUPnB5Fa",
    sizes: ["radius"],
    standard: true
  },
  square: {
    label: "BB1E.TARGET.Type.Square.Label",
    counted: "BB1E.TARGET.Type.Square.Counted",
    template: "rect",
    sizes: ["width"]
  },
  wall: {
    label: "BB1E.TARGET.Type.Wall.Label",
    counted: "BB1E.TARGET.Type.Wall.Counted",
    template: "ray",
    sizes: ["length", "thickness", "height"]
  }
};
preLocalize("areaTargetTypes", { key: "label", sort: true });

Object.defineProperty(BB1E, "areaTargetOptions", {
  get() {
    const { primary, secondary } = Object.entries(this.areaTargetTypes).reduce((obj, [value, data]) => {
      const entry = { value, label: data.label };
      if ( data.standard ) obj.primary.push(entry);
      else obj.secondary.push(entry);
      return obj;
    }, { primary: [], secondary: [] });
    return [{ value: "", label: "" }, ...primary, { rule: true }, ...secondary];
  }
});

/* -------------------------------------------- */

/**
 * The types of single or area targets which can be applied to abilities.
 * @enum {string}
 */
BB1E.targetTypes = {
  ...Object.fromEntries(Object.entries(BB1E.individualTargetTypes).map(([k, v]) => [k, v.label])),
  ...Object.fromEntries(Object.entries(BB1E.areaTargetTypes).map(([k, v]) => [k, v.label]))
};
preLocalize("targetTypes", { sort: true });

/* -------------------------------------------- */

/**
 * Denominations of hit dice which can apply to classes.
 * @type {string[]}
 */
BB1E.hitDieTypes = ["d4", "d6", "d8", "d10", "d12"];

/* -------------------------------------------- */

/**
 * Configuration data for rest types.
 *
 * @typedef {object} RestConfiguration
 * @property {Record<string, number>} duration      Duration of different rest variants in minutes.
 * @property {string} label                         Localized label for the rest type.
 * @property {string} icon                          Icon representing this rest type. Can be either a set of FontAwesome
 *                                                  classes or an image path.
 * @property {string[]} [activationPeriods]         Activation types that should be displayed in the chat card.
 * @property {number} [exhaustionDelta]             Delta exhaustion to apply to creatures undergoing the rest.
 * @property {boolean} [recoverHitDice]             Should hit dice be recovered during this rest?
 * @property {boolean} [recoverHitPoints]           Should hit points be recovered during this rest?
 * @property {string[]} [recoverPeriods]            What recovery periods should be applied when this rest is taken. The
 *                                                  ordering of the periods determines which is applied if more than one
 *                                                  recovery profile is found.
 * @property {Set<string>} [recoverSpellSlotTypes]  Types of spellcasting slots to recover during this rest.
 */

/**
 * Types of rests.
 * @enum {RestConfiguration}
 */
BB1E.restTypes = {
  short: {
    duration: {
      normal: 60,
      gritty: 480,
      epic: 1
    },
    label: "BB1E.REST.Short.Label",
    icon: "fa-solid fa-utensils",
    activationPeriods: ["shortRest"],
    recoverPeriods: ["sr"],
    recoverSpellSlotTypes: new Set(["pact"])
  },
  long: {
    duration: {
      normal: 480,
      gritty: 10_080,
      epic: 60
    },
    exhaustionDelta: -1,
    label: "BB1E.REST.Long.Label",
    icon: "fa-solid fa-campground",
    activationPeriods: ["longRest"],
    recoverHitDice: true,
    recoverHitPoints: true,
    recoverPeriods: ["lr", "sr"],
    recoverSpellSlotTypes: new Set(["spell", "pact"]),
    recoverTemp: true,
    recoverTempMax: true
  }
};
preLocalize("restTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * The set of possible sensory perception types which an Actor may have.
 * @enum {string}
 */
BB1E.senses = {
  blindsight: "BB1E.SenseBlindsight",
  darkvision: "BB1E.SenseDarkvision",
  tremorsense: "BB1E.SenseTremorsense",
  truesight: "BB1E.SenseTruesight"
};
preLocalize("senses", { sort: true });

/* -------------------------------------------- */
/*  Attacks                                     */
/* -------------------------------------------- */

/**
 * Classifications of attacks based on what is performing them.
 * @enum {{ label: string }}
 */
BB1E.attackClassifications = {
  weapon: {
    label: "BB1E.ATTACK.Classification.Weapon"
  },
  spell: {
    label: "BB1E.ATTACK.Classification.Spell"
  },
  unarmed: {
    label: "BB1E.ATTACK.Classification.Unarmed"
  }
};
preLocalize("attackClassifications", { key: "label" });

/* -------------------------------------------- */

/**
 * Attack modes available for weapons.
 * @enum {string}
 */
BB1E.attackModes = Object.seal({
  oneHanded: {
    label: "BB1E.ATTACK.Mode.OneHanded"
  },
  twoHanded: {
    label: "BB1E.ATTACK.Mode.TwoHanded"
  },
  offhand: {
    label: "BB1E.ATTACK.Mode.Offhand"
  },
  ranged: {
    label: "BB1E.ATTACK.Mode.Ranged"
  },
  thrown: {
    label: "BB1E.ATTACK.Mode.Thrown"
  },
  "thrown-offhand": {
    label: "BB1E.ATTACK.Mode.ThrownOffhand"
  }
});
preLocalize("attackModes", { key: "label" });

/* -------------------------------------------- */

/**
 * Types of attacks based on range.
 * @enum {{ label: string }}
 */
BB1E.attackTypes = Object.seal({
  melee: {
    label: "BB1E.ATTACK.Type.Melee"
  },
  ranged: {
    label: "BB1E.ATTACK.Type.Ranged"
  }
});
preLocalize("attackTypes", { key: "label" });

/* -------------------------------------------- */
/*  Spellcasting                                */
/* -------------------------------------------- */

/**
 * Define the standard slot progression by character level.
 * The entries of this array represent the spell slot progression for a full spell-caster.
 * @type {SpellcastingTable5e}
 */
const SPELL_SLOT_TABLE = BB1E.SPELL_SLOT_TABLE = [
  [2],
  [3],
  [4, 2],
  [4, 3],
  [4, 3, 2],
  [4, 3, 3],
  [4, 3, 3, 1],
  [4, 3, 3, 2],
  [4, 3, 3, 3, 1],
  [4, 3, 3, 3, 2],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 2, 1, 1]
];

/* -------------------------------------------- */

/**
 * Define the pact slot & level progression by pact caster level.
 * @type {SpellcastingTableSingle5e}
 */
const pactCastingProgression = BB1E.pactCastingProgression = {
  1: { slots: 1, level: 1 },
  2: { slots: 2, level: 1 },
  3: { slots: 2, level: 2 },
  5: { slots: 2, level: 3 },
  7: { slots: 2, level: 4 },
  9: { slots: 2, level: 5 },
  11: { slots: 3, level: 5 },
  17: { slots: 4, level: 5 }
};

/* -------------------------------------------- */

/**
 * @typedef SpellcastingMethod5e
 * @property {string} label                                              The human-readable label.
 * @property {"none"|"single"|"multi"} [type="none"]                     "none" - No spell slots.
 *                                                                       "single" - Spell slots of a single level only.
 *                                                                       "multi" - Spell slots of multiple levels.
 * @property {SpellcastingTable5e|SpellcastingTableSingle5e} [table]     The spell slot progression table.
 * @property {string} [img]                                              The icon to use if this spellcasting method is
 *                                                                       favorited.
 * @property {number} order                                              The ordering of this spellcasting method on an
 *                                                                       actor sheet's spells tab, ascending.
 * @property {boolean} [cantrips]                                        Whether this spellcasting method includes
 *                                                                       cantrips.
 * @property {object} [exclusive]                                        Exclusivity options.
 * @property {boolean} [exclusive.slots]                                 Whether the slots provided by this spellcasting
 *                                                                       method may only be used to cast spells that use
 *                                                                       this spellcasting method.
 * @property {boolean} [exclusive.spells]                                Whether spells that use this spellcasting
 *                                                                       method may only be cast with slots provided by
 *                                                                       this spellcasting method.
 * @property {boolean} [prepares]                                        Whether spells using this method are variably
 *                                                                       available for casting. In 2024 this term was
 *                                                                       unified to 'prepares', but 2014 uses different
 *                                                                       nomenclature for different classes.
 * @property {Record<string, SpellcastingProgression5e>} [progression]   Spell slot progressions available for this
 *                                                                       method.
 */

/**
 * @typedef {number[][]} SpellcastingTable5e
 */

/**
 * @typedef {Record<number, SpellcastingTableEntry5e>} SpellcastingTableSingle5e
 */

/**
 * @typedef SpellcastingTableEntry5e
 * @property {number} slots  The number of slots available.
 * @property {number} level  The level of the slots.
 */

/**
 * @typedef SpellcastingProgression5e
 * @property {string} label       The human-readable label.
 * @property {number} divisor     How much this progression mode contributes to the base progression of the spellcasting
 *                                method.
 * @property {boolean} [roundUp]  Whether to round up or down when determining contribution.
 */

/**
 * Available spellcasting methods.
 * @type {Record<string, SpellcastingMethod5e>}
 */
BB1E.spellcasting = {
  atwill: {
    label: "BB1E.SPELLCASTING.METHODS.AtWill.label",
    order: -30
  },
  innate: {
    label: "BB1E.SPELLCASTING.METHODS.Innate.label",
    order: -20
  },
  ritual: {
    label: "BB1E.SPELLCASTING.METHODS.Ritual.label",
    order: -10
  },
  pact: {
    label: "BB1E.SPELLCASTING.METHODS.Pact.label",
    type: "single",
    cantrips: true,
    prepares: true,
    order: 10,
    img: "icons/magic/unholy/silhouette-robe-evil-power.webp",
    table: pactCastingProgression,
    progression: {
      pact: {
        label: "BB1E.SPELLCASTING.METHODS.Pact.Full.label",
        divisor: 1
      }
    }
  },
  spell: {
    label: "BB1E.SPELLCASTING.METHODS.Spell.label",
    type: "multi",
    cantrips: true,
    prepares: true,
    order: 20,
    img: "systems/bb1e/icons/spell-tiers/{id}.webp",
    table: SPELL_SLOT_TABLE,
    progression: {
      full: {
        label: "BB1E.SPELLCASTING.METHODS.Spell.Full.label",
        divisor: 1
      },
      half: {
        label: "BB1E.SPELLCASTING.METHODS.Spell.Half.label",
        divisor: 2,
        roundUp: true
      },
      third: {
        label: "BB1E.SPELLCASTING.METHODS.Spell.Third.label",
        divisor: 3
      },
      artificer: {
        label: "BB1E.SPELLCASTING.METHODS.Spell.Artificer.label",
        divisor: 2,
        roundUp: true
      }
    }
  }
};
preLocalize("spellcasting", { key: "label" });
preLocalize("spellcasting.spell.progression", { key: "label" });
preLocalize("spellcasting.pact.progression", { key: "label" });

/* -------------------------------------------- */

/**
 * @typedef SpellcastingPreparationState5e
 * @property {string} label  The human-readable label.
 * @property {number} value  A unique number representing this state.
 */

/**
 * Spell preparation states.
 * @type {Record<string, SpellcastingPreparationState5e>}
 */
BB1E.spellPreparationStates = {
  unprepared: {
    label: "BB1E.SPELLCASTING.STATES.Unprepared",
    value: 0
  },
  prepared: {
    label: "BB1E.SPELLCASTING.STATES.Prepared",
    value: 1
  },
  always: {
    label: "BB1E.SPELLCASTING.STATES.AlwaysPrepared",
    value: 2
  }
};
preLocalize("spellPreparationStates", { key: "label" });

/* -------------------------------------------- */

/**
 * Spell lists that will be registered by the system during init.
 * @type {string[]}
 */
BB1E.SPELL_LISTS = Object.freeze([
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.wwia6Wwo4BgE9GSI",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.SkHptN2PTzFGDaEj",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.LhvuDQEyrCdg5EfU",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.8yD9Jgp404hfZ9ie",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.5HnIk6HsrSxkvkz5",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.VfZ5mH2ZuyFq82Ga",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.sSzagq8GvYXpfmfs",
  "Compendium.bb1e.content24.JournalEntry.phbSpells0000000.JournalEntryPage.6AnqLUowgdsqMFvz",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsLife000000",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsLandArid00",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsLandPolar0",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsLandTemper",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsLandTropic",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsDevotion00",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsDraconic00",
  "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.spellsFiend00000"
]);

/* -------------------------------------------- */

/**
 * @deprecated since 5.1
 * @ignore
 */
BB1E.spellPreparationModes = new Proxy(BB1E.spellcasting, {
  get(target, prop, receiver) {
    foundry.utils.logCompatibilityWarning("CONFIG.BB1E.spellPreparationModes is deprecated, use CONFIG.BB1E.spellcasting"
      + " instead.", { since: "BB1e 5.1", until: "BB1e 5.4" });
    if ( (prop === "prepared") || (prop === "always") ) prop = "spell";
    return Reflect.get(target, prop, receiver);
  },

  set(target, prop, value, receiver) {
    foundry.utils.logCompatibilityWarning("CONFIG.BB1E.spellPreparationModes is deprecated, use CONFIG.BB1E.spellcasting"
      + " instead.", { since: "BB1e 5.1", until: "BB1e 5.4" });
    if ( (prop === "prepared") || (prop === "always") ) prop = "spell";
    return Reflect.set(target, prop, value, receiver);
  }
});

/* -------------------------------------------- */

/**
 * @deprecated since 5.1
 * @ignore
 */
BB1E.spellcastingTypes = new Proxy(BB1E.spellcasting, {
  get(target, prop, receiver) {
    foundry.utils.logCompatibilityWarning("CONFIG.BB1E.spellcastingTypes is deprecated, use CONFIG.BB1E.spellcasting"
      + " instead.", { since: "BB1e 5.1", until: "BB1e 5.4" });
    if ( prop === "leveled" ) prop = "spell";
    return Reflect.get(target, prop, receiver);
  },

  set(target, prop, value, receiver) {
    foundry.utils.logCompatibilityWarning("CONFIG.BB1E.spellcastingTypes is deprecated, use CONFIG.BB1E.spellcasting"
      + " instead.", { since: "BB1e 5.1", until: "BB1e 5.4" });
    if ( prop === "leveled" ) prop = "spell";
    if ( !("type" in value) ) value.type = "single";
    if ( !("table" in value) ) value.table = BB1E.pactCastingProgression;
    if ( !("progression" in value) ) value.progression = { [prop]: { label: value.label } };
    return Reflect.set(target, prop, value, receiver);
  }
});

/* -------------------------------------------- */

/**
 * @ignore
 */
BB1E.spellProgression = new Proxy({}, {
  set() {
    foundry.utils.logCompatibilityWarning("CONFIG.BB1E.spellProgression is read-only. Spell progressions must be set "
      + "on CONFIG.BB1E.spellcasting instead.", { since: "BB1e 5.1", until: "BB1e 5.4" });
    return true;
  }
});


/* -------------------------------------------- */

/**
 * Valid spell levels.
 * @enum {string}
 */
BB1E.spellLevels = {
  0: "BB1E.SpellLevel0",
  1: "BB1E.SpellLevel1",
  2: "BB1E.SpellLevel2",
  3: "BB1E.SpellLevel3",
  4: "BB1E.SpellLevel4",
  5: "BB1E.SpellLevel5",
  6: "BB1E.SpellLevel6",
  7: "BB1E.SpellLevel7",
  8: "BB1E.SpellLevel8",
  9: "BB1E.SpellLevel9"
};
preLocalize("spellLevels");

/* -------------------------------------------- */

/**
 * The available choices for how spell damage scaling may be computed.
 * @enum {string}
 */
BB1E.spellScalingModes = {
  none: "BB1E.SpellNone",
  cantrip: "BB1E.SpellCantrip",
  level: "BB1E.SpellLevel"
};
preLocalize("spellScalingModes", { sort: true });

/* -------------------------------------------- */

/**
 * Configuration data for spell schools.
 *
 * @typedef {object} SpellSchoolConfiguration
 * @property {string} label        Localized label.
 * @property {string} icon         Spell school icon.
 * @property {string} fullKey      Fully written key used as alternate for enrichers.
 * @property {string} [reference]  Reference to a rule page describing this school.
 */

/**
 * Schools to which a spell can belong.
 * @enum {SpellSchoolConfiguration}
 */
BB1E.spellSchools = {
  abj: {
    label: "BB1E.SchoolAbj",
    icon: "systems/bb1e/icons/svg/schools/abjuration.svg",
    fullKey: "abjuration",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.849AYEWw9FHD6JNz"
  },
  con: {
    label: "BB1E.SchoolCon",
    icon: "systems/bb1e/icons/svg/schools/conjuration.svg",
    fullKey: "conjuration",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.TWyKMhZJZGqQ6uls"
  },
  div: {
    label: "BB1E.SchoolDiv",
    icon: "systems/bb1e/icons/svg/schools/divination.svg",
    fullKey: "divination",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.HoD2MwzmVbMqj9se"
  },
  enc: {
    label: "BB1E.SchoolEnc",
    icon: "systems/bb1e/icons/svg/schools/enchantment.svg",
    fullKey: "enchantment",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.SehPXk24ySBVOwCZ"
  },
  evo: {
    label: "BB1E.SchoolEvo",
    icon: "systems/bb1e/icons/svg/schools/evocation.svg",
    fullKey: "evocation",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kGp1RNuxL2SELLRC"
  },
  ill: {
    label: "BB1E.SchoolIll",
    icon: "systems/bb1e/icons/svg/schools/illusion.svg",
    fullKey: "illusion",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.smEk7kvVyslFozrB"
  },
  nec: {
    label: "BB1E.SchoolNec",
    icon: "systems/bb1e/icons/svg/schools/necromancy.svg",
    fullKey: "necromancy",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.W0eyiV1FBmngb6Qh"
  },
  trs: {
    label: "BB1E.SchoolTrs",
    icon: "systems/bb1e/icons/svg/schools/transmutation.svg",
    fullKey: "transmutation",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.IYWewSailtmv6qEb"
  }
};
preLocalize("spellSchools", { key: "label", sort: true });

/* -------------------------------------------- */

/**
 * Types of spell lists.
 * @enum {string}
 */
BB1E.spellListTypes = {
  class: "TYPES.Item.class",
  subclass: "TYPES.Item.subclass",
  background: "TYPES.Item.background",
  race: "TYPES.Item.race",
  other: "JOURNALENTRYPAGE.BB1E.SpellList.Type.Other"
};
preLocalize("spellListTypes");

/* -------------------------------------------- */

/**
 * Spell scroll item ID within the `BB1E.sourcePacks` compendium or a full UUID for each spell level.
 * @enum {string}
 */
BB1E.spellScrollIds = {
  0: "rQ6sO7HDWzqMhSI3",
  1: "9GSfMg0VOA2b4uFN",
  2: "XdDp6CKh9qEvPTuS",
  3: "hqVKZie7x9w3Kqds",
  4: "DM7hzgL836ZyUFB1",
  5: "wa1VF8TXHmkrrR35",
  6: "tI3rWx4bxefNCexS",
  7: "mtyw4NS1s7j2EJaD",
  8: "aOrinPg7yuDZEuWr",
  9: "O4YbkJkLlnsgUszZ"
};

/* -------------------------------------------- */

/**
 * @typedef {object} SpellScrollValues
 * @property {number} bonus  Attack to hit bonus.
 * @property {number} dc     Saving throw DC.
 */

/**
 * Spell scroll save DCs and attack bonus values based on spell level. If matching level isn't found,
 * then the nearest level lower than it will be selected.
 * @enum {SpellScrollValues}
 */
BB1E.spellScrollValues = {
  0: { dc: 13, bonus: 5 },
  3: { dc: 15, bonus: 7 },
  5: { dc: 17, bonus: 9 },
  7: { dc: 18, bonus: 10 },
  9: { dc: 19, bonus: 11 }
};

/* -------------------------------------------- */

/**
 * Compendium packs used for localized items.
 * @enum {string}
 */
BB1E.sourcePacks = {
  BACKGROUNDS: "bb1e.backgrounds",
  CLASSES: "bb1e.classes",
  ITEMS: "bb1e.items",
  RACES: "bb1e.races"
};

/* -------------------------------------------- */

/**
 * @import { TransformationSettingData } from "./data/settings/transformation-setting.mjs";
 */

/**
 * @typedef TransformationConfiguration
 * @property {Record<string, TransformationFlagConfiguration>} effects
 * @property {Record<string, TransformationFlagConfiguration>} keep
 * @property {Record<string, TransformationFlagConfiguration>} merge
 * @property {Record<string, TransformationFlagConfiguration>} others
 * @property {Record<string, TransformationPresetConfiguration} presets
 */

/**
 * @typedef TransformationFlagConfiguration
 * @property {string} label         Localized label for the flag.
 * @property {string} [hint]        Localized hint for the flag.
 * @property {boolean} [default]    This should be part of the default transformation settings.
 * @property {string[]} [disables]  Names of specific settings to disable, or whole categories if an `*` is used.
 */

/**
 * @typedef TransformationPresetConfiguration
 * @property {string} icon                         Icon representing this preset on the button.
 * @property {string} label                        Localized label for the preset.
 * @property {TransformationSettingData} settings  Options that will be set for the preset.
 */

/**
 * Settings that configuration how actors are changed when transformation is applied.
 * @typedef {TransformationConfiguration}
 */
BB1E.transformation = {
  effects: {
    all: {
      label: "BB1E.TRANSFORM.Setting.Effects.All.Label",
      hint: "BB1E.TRANSFORM.Setting.Effects.All.Hint",
      disables: ["effects.*"]
    },
    origin: {
      label: "BB1E.TRANSFORM.Setting.Effects.Origin.Label",
      hint: "BB1E.TRANSFORM.Setting.Effects.Origin.Hint",
      default: true
    },
    otherOrigin: {
      label: "BB1E.TRANSFORM.Setting.Effects.OtherOrigin.Label",
      hint: "BB1E.TRANSFORM.Setting.Effects.OtherOrigin.Hint",
      default: true
    },
    background: {
      label: "BB1E.TRANSFORM.Setting.Effects.Background.Label",
      default: true
    },
    class: {
      label: "BB1E.TRANSFORM.Setting.Effects.Class.Label",
      default: true
    },
    feat: {
      label: "BB1E.TRANSFORM.Setting.Effects.Feature.Label",
      default: true
    },
    equipment: {
      label: "BB1E.TRANSFORM.Setting.Effects.Equipment.Label",
      default: true
    },
    spell: {
      label: "BB1E.TRANSFORM.Setting.Effects.Spell.Label",
      default: true
    }
  },
  keep: {
    physical: {
      label: "BB1E.TRANSFORM.Setting.Keep.Physical.Label",
      hint: "BB1E.TRANSFORM.Setting.Keep.Physical.Hint"
    },
    mental: {
      label: "BB1E.TRANSFORM.Setting.Keep.Mental.Label",
      hint: "BB1E.TRANSFORM.Setting.Keep.Mental.Hint"
    },
    saves: {
      label: "BB1E.TRANSFORM.Setting.Keep.Saves.Label",
      disables: ["merge.saves"]
    },
    skills: {
      label: "BB1E.TRANSFORM.Setting.Keep.Skills.Label",
      disables: ["merge.skills"]
    },
    gearProf: {
      label: "BB1E.TRANSFORM.Setting.Keep.GearProficiency.Label"
    },
    languages: {
      label: "BB1E.TRANSFORM.Setting.Keep.Languages.Label"
    },
    class: {
      label: "BB1E.TRANSFORM.Setting.Keep.Proficiency.Label"
    },
    feats: {
      label: "BB1E.TRANSFORM.Setting.Keep.Features.Label"
    },
    items: {
      label: "BB1E.TRANSFORM.Setting.Keep.Equipment.Label"
    },
    spells: {
      label: "BB1E.TRANSFORM.Setting.Keep.Spells.Label"
    },
    bio: {
      label: "BB1E.TRANSFORM.Setting.Keep.Biography.Label"
    },
    type: {
      label: "BB1E.TRANSFORM.Setting.Keep.CreatureType.Label"
    },
    hp: {
      label: "BB1E.TRANSFORM.Setting.Keep.Health.Label"
    },
    resistances: {
      label: "BB1E.TRANSFORM.Setting.Keep.Resistances.Label"
    },
    vision: {
      label: "BB1E.TRANSFORM.Setting.Keep.Vision.Label",
      default: true
    },
    self: {
      label: "BB1E.TRANSFORM.Setting.Keep.Self.Label",
      hint: "BB1E.TRANSFORM.Setting.Keep.Self.Hint",
      disables: ["keep.*", "merge.*", "minimumAC", "tempFormula"]
    }
  },
  merge: {
    saves: {
      label: "BB1E.TRANSFORM.Setting.Merge.Saves.Label",
      disables: ["keep.saves"]
    },
    skills: {
      label: "BB1E.TRANSFORM.Setting.Merge.Skills.Label",
      disables: ["keep.skills"]
    }
  },
  other: {},
  presets: {
    wildshape: {
      icon: '<i class="fas fa-paw" inert></i>',
      label: "BB1E.TRANSFORM.Preset.WildShape.Label",
      settings: {
        effects: new Set(["otherOrigin", "origin", "feat", "spell", "class", "background"]),
        keep: new Set(["bio", "class", "feats", "hp", "languages", "mental", "type"]),
        merge: new Set(["saves", "skills"]),
        minimumAC: "(13 + @abilities.wis.mod) * sign(@subclasses.moon.levels)",
        spellLists: new Set(["subclass:moon"]),
        tempFormula: "max(@classes.druid.levels, @subclasses.moon.levels * 3)"
      }
    },
    polymorph: {
      icon: '<i class="fas fa-pastafarianism" inert></i>',
      label: "BB1E.TRANSFORM.Preset.Polymorph.Label",
      settings: {
        effects: new Set(["otherOrigin", "origin", "spell"]),
        keep: new Set(["hp", "type"]),
        tempFormula: "@source.attributes.hp.max"
      }
    },
    polymorphSelf: {
      icon: '<i class="fas fa-eye" inert></i>',
      label: "BB1E.TRANSFORM.Preset.Appearance.Label",
      settings: {
        effects: new Set(["all"]),
        keep: new Set(["self"])
      }
    }
  }
};
preLocalize("transformation.effects", { keys: ["label", "hint"] });
preLocalize("transformation.keep", { keys: ["label", "hint"] });
preLocalize("transformation.merge", { keys: ["label", "hint"] });
preLocalize("transformation.other", { keys: ["label", "hint"], sort: true });
preLocalize("transformation.presets", { key: "label", sort: true });

/**
 * Settings to configure how actors are merged when polymorphing is applied.
 * @enum {string}
 * @deprecated since BB1e 4.4, available until BB1e 5.0
 */
BB1E.polymorphSettings = new Proxy(BB1E.transformation, {
  get(target, prop) {
    if ( typeof prop !== "string" ) return target[prop];
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.polymorphSettings` is deprecated, use `CONFIG.BB1E.transformation` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    const [category, key] = TransformationSetting._splitDeprecatedKey(prop);
    return target[category]?.[key]?.label;
  },
  set(target, prop, value) {
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.polymorphSettings` is deprecated, use `CONFIG.BB1E.transformation` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    const [category, key] = TransformationSetting._splitDeprecatedKey(prop);
    if ( !category ) return false;
    target[category][key] = { label: value };
    return true;
  }
});

/**
 * Settings to configure how actors are effects are merged when polymorphing is applied.
 * @enum {string}
 * @deprecated since BB1e 4.4, available until BB1e 5.0
 */
BB1E.polymorphEffectSettings = new Proxy(BB1E.transformation, {
  get(target, prop) {
    if ( typeof prop !== "string" ) return target[prop];
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.polymorphEffectSettings` is deprecated, use `CONFIG.BB1E.transformation` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    if ( prop === "keepAE" ) return target.effects.all?.label;
    const [category, key] = TransformationSetting._splitDeprecatedKey(prop);
    return target[category]?.[key]?.label;
  },
  set(target, prop, value) {
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.polymorphEffectSettings` is deprecated, use `CONFIG.BB1E.transformation` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    if ( prop === "keepAE" ) {
      target.effects.all = { label: value };
      return true;
    }
    const [category, key] = TransformationSetting._splitDeprecatedKey(prop);
    if ( !category ) return false;
    target[category][key] = { label: value };
    return true;
  }
});

/**
 * Settings to configure how actors are merged when preset polymorphing is applied.
 * @enum {object}
 */
BB1E.transformationPresets = new Proxy(BB1E.transformation, {
  get(target, prop) {
    if ( typeof prop !== "string" ) return target[prop];
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.transformationPresets` is deprecated, use `CONFIG.BB1E.transformation.presets` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    const preset = target.presets[prop];
    if ( !preset ) return;
    const setting = new TransformationSetting(preset.settings);
    return {
      icon: preset.icon,
      label: preset.label,
      options: {
        ...setting._toDeprecatedConfig(),
        preset: prop
      }
    };
  },
  set(target, prop, value) {
    foundry.utils.logCompatibilityWarning(
      "`CONFIG.BB1E.transformationPresets` is deprecated, use `CONFIG.BB1E.transformation.presets` instead.",
      { since: "BB1e 4.4", until: "BB1e 5.2", once: true }
    );
    const preset = {
      label: value.label,
      icon: value.icon,
      settings: TransformationSetting._fromDeprecatedConfig(value.options ?? {})
    };
    target.presets[prop] = preset.toObject();
    return true;
  }
});

/* -------------------------------------------- */

/**
 * Skill, ability, and tool proficiency levels.
 * The key for each level represents its proficiency multiplier.
 * @enum {string}
 */
BB1E.proficiencyLevels = {
  0: "BB1E.NotProficient",
  1: "BB1E.Proficient",
  0.5: "BB1E.HalfProficient",
  2: "BB1E.Expertise"
};
preLocalize("proficiencyLevels");

/* -------------------------------------------- */

/**
 * Weapon and armor item proficiency levels.
 * @enum {string}
 */
BB1E.weaponAndArmorProficiencyLevels = {
  0: "BB1E.NotProficient",
  1: "BB1E.Proficient"
};
preLocalize("weaponAndArmorProficiencyLevels");

/* -------------------------------------------- */

/**
 * The amount of cover provided by an object. In cases where multiple pieces
 * of cover are in play, we take the highest value.
 * @enum {string}
 */
BB1E.cover = {
  0: "BB1E.None",
  .5: "BB1E.CoverHalf",
  .75: "BB1E.CoverThreeQuarters",
  1: "BB1E.CoverTotal"
};
preLocalize("cover");

/* -------------------------------------------- */

/**
 * A selection of actor attributes that can be tracked on token resource bars.
 * @type {string[]}
 * @deprecated since v10
 */
BB1E.trackableAttributes = [
  "attributes.ac.value", "attributes.init.bonus", "attributes.movement", "attributes.senses",
  "attributes.spell.attack", "attributes.spell.dc", "attributes.spell.level", "details.cr",
  "details.xp.value", "skills.*.passive", "abilities.*.value"
];

/* -------------------------------------------- */

/**
 * A selection of actor and item attributes that are valid targets for item resource consumption.
 * @type {string[]}
 */
BB1E.consumableResources = [
  // Configured during init.
];

/* -------------------------------------------- */

/**
 * @typedef {object} _StatusEffectConfig5e
 * @property {string} img                    Image used to represent the condition on the token.
 * @property {number} [order]                Order status to the start of the token HUD, rather than alphabetically.
 * @property {string} [reference]            UUID of a journal entry with details on this condition.
 * @property {string} [special]              Set this condition as a special status effect under this name.
 * @property {string[]} [riders]             Additional conditions, by id, to apply as part of this condition.
 * @property {string} [exclusiveGroup]       Any status effects with the same group will not be able to be applied at
 *                                           the same time through the token HUD (multiple statuses applied through
 *                                           other effects can still coexist).
 * @property {number} [coverBonus]           A bonus this condition provides to AC and dexterity saving throws.
 * @property {boolean} [neverBlockMovement]  If true, a token with this status will not block movement for other tokens.
 */

/**
 * Configuration data for system status effects.
 * @typedef {Omit<StatusEffectConfig, "img"> & _StatusEffectConfig5e} StatusEffectConfig5e
 */

/**
 * @typedef {object} _ConditionConfiguration
 * @property {string} name         Localized name for the condition.
 * @property {boolean} [pseudo]    Is this a pseudo-condition, i.e. one that does not appear in the conditions appendix
 *                                 but acts as a status effect?
 * @property {number} [levels]     The number of levels of exhaustion an actor can obtain.
 * @property {{ rolls: number, speed: number }} [reduction]  Amount D20 Tests & Speed are reduced per exhaustion level
 *                                                           when using the modern rules. Speed reduction is measured
 *                                                           in the default imperial units and converted to metric
 *                                                           if necessary.
 */

/**
 * Configuration data for system conditions.
 * @typedef {Omit<StatusEffectConfig5e, "name"> & _ConditionConfiguration} ConditionConfiguration
 */

/**
 * Conditions that can affect an actor.
 * @enum {ConditionConfiguration}
 */
BB1E.conditionTypes = {
  bleeding: {
    name: "EFFECT.BB1E.StatusBleeding",
    img: "systems/bb1e/icons/svg/statuses/bleeding.svg",
    pseudo: true
  },
  blinded: {
    name: "BB1E.ConBlinded",
    img: "systems/bb1e/icons/svg/statuses/blinded.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.uDogReMO6QtH6NDw",
    special: "BLIND"
  },
  burning: {
    name: "EFFECT.BB1E.StatusBurning",
    img: "systems/bb1e/icons/svg/statuses/burning.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.mPBGM1vguT5IPzxT",
    pseudo: true
  },
  charmed: {
    name: "BB1E.ConCharmed",
    img: "systems/bb1e/icons/svg/statuses/charmed.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.vLAsIUa0FhZNsyLk"
  },
  cursed: {
    name: "EFFECT.BB1E.StatusCursed",
    img: "systems/bb1e/icons/svg/statuses/cursed.svg",
    pseudo: true
  },
  dehydration: {
    name: "EFFECT.BB1E.StatusDehydration",
    img: "systems/bb1e/icons/svg/statuses/dehydration.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.FZFvLNOX0lHaHZ1k",
    pseudo: true
  },
  deafened: {
    name: "BB1E.ConDeafened",
    img: "systems/bb1e/icons/svg/statuses/deafened.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.qlRw66tJhk0zLnwq"
  },
  diseased: {
    name: "BB1E.ConDiseased",
    img: "systems/bb1e/icons/svg/statuses/diseased.svg",
    pseudo: true,
    reference: "Compendium.bb1e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.oNQWvyRZkTOJ8PBq"
  },
  exhaustion: {
    name: "BB1E.ConExhaustion",
    img: "systems/bb1e/icons/svg/statuses/exhaustion.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.jSQtPgNm0i4f3Qi3",
    levels: 6,
    reduction: { rolls: 2, speed: 5 }
  },
  falling: {
    name: "EFFECT.BB1E.StatusFalling",
    img: "systems/bb1e/icons/svg/statuses/falling.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kREHL5pgNUOhay9f",
    pseudo: true
  },
  frightened: {
    name: "BB1E.ConFrightened",
    img: "systems/bb1e/icons/svg/statuses/frightened.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.93uaingTESo8N1qL"
  },
  grappled: {
    name: "BB1E.ConGrappled",
    img: "systems/bb1e/icons/svg/statuses/grappled.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.KbQ1k0OIowtZeQgp"
  },
  incapacitated: {
    name: "BB1E.ConIncapacitated",
    img: "systems/bb1e/icons/svg/statuses/incapacitated.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.4i3G895hy99piand",
    neverBlockMovement: true
  },
  invisible: {
    name: "BB1E.ConInvisible",
    img: "systems/bb1e/icons/svg/statuses/invisible.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.MQIZ1zRLWRcNOtPN"
  },
  malnutrition: {
    name: "EFFECT.BB1E.StatusMalnutrition",
    img: "systems/bb1e/icons/svg/statuses/malnutrition.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.earBo4vQPC1ti4g7",
    pseudo: true
  },
  paralyzed: {
    name: "BB1E.ConParalyzed",
    img: "systems/bb1e/icons/svg/statuses/paralyzed.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.RnxZoTglPnLc6UPb",
    statuses: ["incapacitated"]
  },
  petrified: {
    name: "BB1E.ConPetrified",
    img: "systems/bb1e/icons/svg/statuses/petrified.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.6vtLuQT9lwZ9N299",
    statuses: ["incapacitated"]
  },
  poisoned: {
    name: "BB1E.ConPoisoned",
    img: "systems/bb1e/icons/svg/statuses/poisoned.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.HWs8kEojffqwTSJz"
  },
  prone: {
    name: "BB1E.ConProne",
    img: "systems/bb1e/icons/svg/statuses/prone.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.QxCrRcgMdUd3gfzz"
  },
  restrained: {
    name: "BB1E.ConRestrained",
    img: "systems/bb1e/icons/svg/statuses/restrained.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.dqLeGdpHtb8FfcxX"
  },
  silenced: {
    name: "EFFECT.BB1E.StatusSilenced",
    img: "systems/bb1e/icons/svg/statuses/silenced.svg",
    pseudo: true
  },
  stunned: {
    name: "BB1E.ConStunned",
    img: "systems/bb1e/icons/svg/statuses/stunned.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.EjbXjvyQAMlDyANI",
    statuses: ["incapacitated"]
  },
  suffocation: {
    name: "EFFECT.BB1E.StatusSuffocation",
    img: "systems/bb1e/icons/svg/statuses/suffocation.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.gAvV8TLyS8UGq00x",
    pseudo: true
  },
  surprised: {
    name: "EFFECT.BB1E.StatusSurprised",
    img: "systems/bb1e/icons/svg/statuses/surprised.svg",
    pseudo: true
  },
  transformed: {
    name: "EFFECT.BB1E.StatusTransformed",
    img: "systems/bb1e/icons/svg/statuses/transformed.svg",
    pseudo: true
  },
  unconscious: {
    name: "BB1E.ConUnconscious",
    img: "systems/bb1e/icons/svg/statuses/unconscious.svg",
    reference: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.fZCRaKEJd4KoQCqH",
    statuses: ["incapacitated"],
    riders: ["prone"]
  }
};
preLocalize("conditionTypes", { keys: ["name", "label"], sort: true }); // TODO: Remove 'label' in 5.2.

/* -------------------------------------------- */

/**
 * Various effects of conditions and which conditions apply it. Either keys for the conditions,
 * and with a number appended for a level of exhaustion.
 * @enum {object}
 */
BB1E.conditionEffects = {
  noMovement: new Set(["exhaustion-5", "grappled", "paralyzed", "petrified", "restrained", "unconscious"]),
  halfMovement: new Set(["exhaustion-2"]),
  crawl: new Set(["prone", "exceedingCarryingCapacity"]),
  petrification: new Set(["petrified"]),
  halfHealth: new Set(["exhaustion-4"]),
  dehydrated: new Set(["dehydration"]),
  malnourished: new Set(["malnutrition"]),
  abilityCheckDisadvantage: new Set(["poisoned", "exhaustion-1"]),
  abilitySaveDisadvantage: new Set(["exhaustion-3"]),
  attackDisadvantage: new Set(["poisoned", "exhaustion-3"]),
  dexteritySaveDisadvantage: new Set(["restrained"]),
  initiativeAdvantage: new Set(["invisible"]),
  initiativeDisadvantage: new Set(["incapacitated", "surprised"])
};

/* -------------------------------------------- */

/**
 * Extra status effects not specified in `conditionTypes`. If the ID matches a core-provided effect, then this
 * data will be merged into the core data.
 * @enum {Omit<StatusEffectConfig5e, "img"> & { icon: string }}
 */
BB1E.statusEffects = {
  burrowing: {
    name: "EFFECT.BB1E.StatusBurrowing",
    img: "systems/bb1e/icons/svg/statuses/burrowing.svg",
    special: "BURROW"
  },
  concentrating: {
    name: "EFFECT.BB1E.StatusConcentrating",
    img: "systems/bb1e/icons/svg/statuses/concentrating.svg",
    special: "CONCENTRATING"
  },
  coverHalf: {
    name: "EFFECT.BB1E.StatusHalfCover",
    img: "systems/bb1e/icons/svg/statuses/cover-half.svg",
    order: 2,
    exclusiveGroup: "cover",
    coverBonus: 2
  },
  coverThreeQuarters: {
    name: "EFFECT.BB1E.StatusThreeQuartersCover",
    img: "systems/bb1e/icons/svg/statuses/cover-three-quarters.svg",
    order: 3,
    exclusiveGroup: "cover",
    coverBonus: 5
  },
  coverTotal: {
    name: "EFFECT.BB1E.StatusTotalCover",
    img: "systems/bb1e/icons/svg/statuses/cover-total.svg",
    order: 4,
    exclusiveGroup: "cover"
  },
  dead: {
    name: "EFFECT.BB1E.StatusDead",
    img: "systems/bb1e/icons/svg/statuses/dead.svg",
    special: "DEFEATED",
    order: 1,
    neverBlockMovement: true
  },
  dodging: {
    name: "EFFECT.BB1E.StatusDodging",
    img: "systems/bb1e/icons/svg/statuses/dodging.svg"
  },
  ethereal: {
    name: "EFFECT.BB1E.StatusEthereal",
    img: "systems/bb1e/icons/svg/statuses/ethereal.svg",
    neverBlockMovement: true
  },
  flying: {
    name: "EFFECT.BB1E.StatusFlying",
    img: "systems/bb1e/icons/svg/statuses/flying.svg",
    special: "FLY"
  },
  hiding: {
    name: "EFFECT.BB1E.StatusHiding",
    img: "systems/bb1e/icons/svg/statuses/hiding.svg"
  },
  hovering: {
    name: "EFFECT.BB1E.StatusHovering",
    img: "systems/bb1e/icons/svg/statuses/hovering.svg",
    special: "HOVER"
  },
  marked: {
    name: "EFFECT.BB1E.StatusMarked",
    img: "systems/bb1e/icons/svg/statuses/marked.svg"
  },
  sleeping: {
    name: "EFFECT.BB1E.StatusSleeping",
    img: "systems/bb1e/icons/svg/statuses/sleeping.svg",
    statuses: ["incapacitated", "unconscious"]
  },
  stable: {
    name: "EFFECT.BB1E.StatusStable",
    img: "systems/bb1e/icons/svg/statuses/stable.svg"
  }
};

/* -------------------------------------------- */

/**
 * Configuration for the special bloodied status effect.
 * @type {{ name: string, icon: string, threshold: number }}
 */
BB1E.bloodied = {
  name: "EFFECT.BB1E.StatusBloodied",
  img: "systems/bb1e/icons/svg/statuses/bloodied.svg",
  threshold: .5
};

/* -------------------------------------------- */
/*  Languages                                   */
/* -------------------------------------------- */

/**
 * Languages a character can learn.
 * @enum {object}
 */
BB1E.languages = {
  standard: {
    label: "BB1E.Language.Category.Standard",
    selectable: false,
    children: {
      common: "BB1E.Language.Language.Common",
      draconic: "BB1E.Language.Language.Draconic",
      dwarvish: "BB1E.Language.Language.Dwarvish",
      elvish: "BB1E.Language.Language.Elvish",
      giant: "BB1E.Language.Language.Giant",
      gnomish: "BB1E.Language.Language.Gnomish",
      goblin: "BB1E.Language.Language.Goblin",
      halfling: "BB1E.Language.Language.Halfling",
      orc: "BB1E.Language.Language.Orc",
      sign: "BB1E.Language.Language.CommonSign"
    }
  },
  exotic: {
    label: "BB1E.Language.Category.Rare",
    selectable: false,
    children: {
      aarakocra: "BB1E.Language.Language.Aarakocra",
      abyssal: "BB1E.Language.Language.Abyssal",
      cant: "BB1E.Language.Language.ThievesCant",
      celestial: "BB1E.Language.Language.Celestial",
      deep: "BB1E.Language.Language.DeepSpeech",
      druidic: "BB1E.Language.Language.Druidic",
      gith: "BB1E.Language.Language.Gith",
      gnoll: "BB1E.Language.Language.Gnoll",
      infernal: "BB1E.Language.Language.Infernal",
      primordial: {
        label: "BB1E.Language.Language.Primordial",
        children: {
          aquan: "BB1E.Language.Language.Aquan",
          auran: "BB1E.Language.Language.Auran",
          ignan: "BB1E.Language.Language.Ignan",
          terran: "BB1E.Language.Language.Terran"
        }
      },
      sylvan: "BB1E.Language.Language.Sylvan",
      undercommon: "BB1E.Language.Language.Undercommon"
    }
  }
};
preLocalize("languages", { key: "label" });
preLocalize("languages.standard.children", { key: "label", sort: true });
preLocalize("languages.exotic.children", { key: "label", sort: true });
preLocalize("languages.exotic.children.primordial.children", { sort: true });

/* -------------------------------------------- */

/**
 * Communication types that take ranges such as telepathy.
 * @enum {{ label: string }}
 */
BB1E.communicationTypes = {
  telepathy: {
    label: "BB1E.Language.Communication.Telepathy"
  }
};
preLocalize("communicationTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * @typedef HabitatConfiguration5e
 * @property {string} label        The human-readable habitat name.
 * @property {boolean} [subtypes]  Whether this habitat is divided into sub-types.
 */

/**
 * NPC habitats.
 * @type {Record<string, HabitatConfiguration5e>}
 */
BB1E.habitats = {
  any: {
    label: "BB1E.Habitat.Categories.Any"
  },
  arctic: {
    label: "BB1E.Habitat.Categories.Arctic"
  },
  coastal: {
    label: "BB1E.Habitat.Categories.Coastal"
  },
  desert: {
    label: "BB1E.Habitat.Categories.Desert"
  },
  forest: {
    label: "BB1E.Habitat.Categories.Forest"
  },
  grassland: {
    label: "BB1E.Habitat.Categories.Grassland"
  },
  hill: {
    label: "BB1E.Habitat.Categories.Hill"
  },
  mountain: {
    label: "BB1E.Habitat.Categories.Mountain"
  },
  planar: {
    label: "BB1E.Habitat.Categories.Planar",
    subtypes: true
  },
  swamp: {
    label: "BB1E.Habitat.Categories.Swamp"
  },
  underdark: {
    label: "BB1E.Habitat.Categories.Underdark"
  },
  underwater: {
    label: "BB1E.Habitat.Categories.Underwater"
  },
  urban: {
    label: "BB1E.Habitat.Categories.Urban"
  }
};
preLocalize("habitats", { key: "label" });

/* -------------------------------------------- */

/**
 * @typedef TreasureConfiguration5e
 * @property {string} label  The human-readable treasure category name.
 */

/**
 * NPC Treasure
 * @type {Record<string, TreasureConfiguration5e>}
 */
BB1E.treasure = {
  any: {
    label: "BB1E.Treasure.Categories.Any"
  },
  arcana: {
    label: "BB1E.Treasure.Categories.Arcana"
  },
  armaments: {
    label: "BB1E.Treasure.Categories.Armaments"
  },
  implements: {
    label: "BB1E.Treasure.Categories.Implements"
  },
  individual: {
    label: "BB1E.Treasure.Categories.Individual"
  },
  relics: {
    label: "BB1E.Treasure.Categories.Relics"
  }
};
preLocalize("treasure", { key: "label" });

/* -------------------------------------------- */

/**
 * Maximum allowed character level.
 * @type {number}
 */
BB1E.maxLevel = 20;

/**
 * Maximum ability score value allowed by default.
 * @type {number}
 */
BB1E.maxAbilityScore = 20;

/**
 * XP required to achieve each character level.
 * @type {number[]}
 */
BB1E.CHARACTER_EXP_LEVELS = [
  0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000,
  120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
];

/**
 * XP granted for each challenge rating.
 * @type {number[]}
 */
BB1E.CR_EXP_LEVELS = [
  10, 200, 450, 700, 1100, 1800, 2300, 2900, 3900, 5000, 5900, 7200, 8400, 10000, 11500, 13000, 15000, 18000,
  20000, 22000, 25000, 33000, 41000, 50000, 62000, 75000, 90000, 105000, 120000, 135000, 155000
];

/**
 * XP thresholds for encounter difficulty.
 * @type {number[][]}
 */
BB1E.ENCOUNTER_DIFFICULTY = [
  [0, 0, 0],
  [50, 75, 100],
  [100, 150, 200],
  [150, 225, 400],
  [250, 375, 500],
  [500, 750, 1100],
  [600, 1000, 1400],
  [750, 1300, 1700],
  [1000, 1700, 2100],
  [1300, 2000, 2600],
  [1600, 2300, 3100],
  [1900, 2900, 4100],
  [2200, 3700, 4700],
  [2600, 4200, 5400],
  [2900, 4900, 6200],
  [3300, 5400, 7800],
  [3800, 6100, 9800],
  [4500, 7200, 11700],
  [5000, 8700, 14200],
  [5500, 10700, 17200],
  [6400, 13200, 22000]
];

/**
 * Intervals above the maximum XP that result in an epic boon.
 * @type {number}
 */
BB1E.epicBoonInterval = 30000;

/* -------------------------------------------- */

/**
 * Trait configuration information.
 *
 * @typedef {object} TraitConfiguration
 * @property {object} labels
 * @property {string} labels.title         Localization key for the trait name.
 * @property {string} labels.localization  Prefix for a localization key that can be used to generate various
 *                                         plural variants of the trait type.
 * @property {string} [labels.all]         Localization to use for the "all" option for this trait. If not provided,
 *                                         then no all option will be available.
 * @property {string} icon                 Path to the icon used to represent this trait.
 * @property {string} [actorKeyPath]       If the trait doesn't directly map to an entry as `traits.[key]`, where is
 *                                         this trait's data stored on the actor?
 * @property {string} [configKey]          If the list of trait options doesn't match the name of the trait, where can
 *                                         the options be found within `CONFIG.BB1E`?
 * @property {boolean|number} [dataType]   Type of data represented.
 * @property {string} [labelKeyPath]       If config is an enum of objects, where can the label be found?
 * @property {object} [subtypes]           Configuration for traits that take some sort of base item.
 * @property {string} [subtypes.keyPath]   Path to subtype value on base items, should match a category key.
 *                                         Deprecated in favor of the standardized `system.type.value`.
 * @property {string[]} [subtypes.ids]     Key for base item ID objects within `CONFIG.BB1E`.
 * @property {object} [children]           Mapping of category key to an object defining its children.
 * @property {boolean} [sortCategories]    Whether top-level categories should be sorted.
 * @property {boolean} [expertise]         Can an actor receive expertise in this trait?
 * @property {boolean} [mastery]           Can an actor receive mastery in this trait?
 */

/**
 * Configurable traits on actors.
 * @enum {TraitConfiguration}
 */
BB1E.traits = {
  saves: {
    labels: {
      title: "BB1E.ClassSaves",
      localization: "BB1E.TraitSavesPlural"
    },
    icon: "icons/magic/life/ankh-gold-blue.webp",
    actorKeyPath: "system.abilities",
    configKey: "abilities",
    labelKeyPath: "label"
  },
  skills: {
    labels: {
      title: "BB1E.Skills",
      localization: "BB1E.TraitSkillsPlural"
    },
    icon: "icons/tools/instruments/harp-yellow-teal.webp",
    actorKeyPath: "system.skills",
    labelKeyPath: "label",
    expertise: true,
    dataType: MappingField
  },
  languages: {
    labels: {
      title: "BB1E.Languages",
      localization: "BB1E.TraitLanguagesPlural",
      all: "BB1E.Language.All"
    },
    icon: "icons/skills/social/diplomacy-peace-alliance.webp"
  },
  armor: {
    labels: {
      title: "BB1E.TraitArmorProf",
      localization: "BB1E.TraitArmorPlural"
    },
    icon: "icons/equipment/chest/breastplate-helmet-metal.webp",
    actorKeyPath: "system.traits.armorProf",
    configKey: "armorProficiencies",
    subtypes: { keyPath: "armor.type", ids: ["armorIds", "shieldIds"] }
  },
  weapon: {
    labels: {
      title: "BB1E.TraitWeaponProf",
      localization: "BB1E.TraitWeaponPlural"
    },
    icon: "icons/skills/melee/weapons-crossed-swords-purple.webp",
    actorKeyPath: "system.traits.weaponProf",
    configKey: "weaponProficiencies",
    subtypes: { keyPath: "weaponType", ids: ["weaponIds"] },
    mastery: true
  },
  tool: {
    labels: {
      title: "BB1E.TraitToolProf",
      localization: "BB1E.TraitToolPlural"
    },
    icon: "icons/skills/trades/smithing-anvil-silver-red.webp",
    actorKeyPath: "system.tools",
    configKey: "toolProficiencies",
    subtypes: { keyPath: "toolType", ids: ["tools"] },
    children: { vehicle: "vehicleTypes" },
    sortCategories: true,
    expertise: true,
    dataType: MappingField
  },
  di: {
    labels: {
      title: "BB1E.DamImm",
      localization: "BB1E.TraitDIPlural"
    },
    icon: "systems/bb1e/icons/svg/trait-damage-immunities.svg",
    configKey: "damageTypes"
  },
  dr: {
    labels: {
      title: "BB1E.DamRes",
      localization: "BB1E.TraitDRPlural"
    },
    icon: "systems/bb1e/icons/svg/trait-damage-resistances.svg",
    configKey: "damageTypes"
  },
  dv: {
    labels: {
      title: "BB1E.DamVuln",
      localization: "BB1E.TraitDVPlural"
    },
    icon: "systems/bb1e/icons/svg/trait-damage-vulnerabilities.svg",
    configKey: "damageTypes"
  },
  dm: {
    labels: {
      title: "BB1E.DamMod",
      localization: "BB1E.TraitDMPlural"
    },
    configKey: "damageTypes",
    dataType: Number
  },
  ci: {
    labels: {
      title: "BB1E.ConImm",
      localization: "BB1E.TraitCIPlural"
    },
    icon: "systems/bb1e/icons/svg/trait-condition-immunities.svg",
    configKey: "conditionTypes",
    labelKeyPath: "name"
  }
};
preLocalize("traits", { keys: ["labels.title", "labels.all"] });

/* -------------------------------------------- */

/**
 * Modes used within a trait advancement.
 * @enum {object}
 */
BB1E.traitModes = {
  default: {
    label: "BB1E.ADVANCEMENT.Trait.Mode.Default.Label",
    hint: "BB1E.ADVANCEMENT.Trait.Mode.Default.Hint"
  },
  expertise: {
    label: "BB1E.ADVANCEMENT.Trait.Mode.Expertise.Label",
    hint: "BB1E.ADVANCEMENT.Trait.Mode.Expertise.Hint"
  },
  forcedExpertise: {
    label: "BB1E.ADVANCEMENT.Trait.Mode.Force.Label",
    hint: "BB1E.ADVANCEMENT.Trait.Mode.Force.Hint"
  },
  upgrade: {
    label: "BB1E.ADVANCEMENT.Trait.Mode.Upgrade.Label",
    hint: "BB1E.ADVANCEMENT.Trait.Mode.Upgrade.Hint"
  },
  mastery: {
    label: "BB1E.ADVANCEMENT.Trait.Mode.Mastery.Label",
    hint: "BB1E.ADVANCEMENT.Trait.Mode.Mastery.Hint"
  }
};
preLocalize("traitModes", { keys: ["label", "hint"] });

/* -------------------------------------------- */

/**
 * @typedef {object} CharacterFlagConfig
 * @property {string} name
 * @property {string} hint
 * @property {string} section
 * @property {typeof boolean|string|number} type
 * @property {string} placeholder
 * @property {string[]} [abilities]
 * @property {Object<string, string>} [choices]
 * @property {boolean} [deprecated]               Hide the flag unless it already has a value.
 * @property {string[]} [skills]
 */

/**
 * Special character flags.
 * @enum {CharacterFlagConfig}
 */
BB1E.characterFlags = {
  diamondSoul: {
    name: "BB1E.FlagsDiamondSoul",
    hint: "BB1E.FlagsDiamondSoulHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  enhancedDualWielding: {
    name: "BB1E.FLAGS.EnhancedDualWielding.Name",
    hint: "BB1E.FLAGS.EnhancedDualWielding.Hint",
    section: "BB1E.Feats",
    type: Boolean
  },
  elvenAccuracy: {
    name: "BB1E.FlagsElvenAccuracy",
    hint: "BB1E.FlagsElvenAccuracyHint",
    section: "BB1E.RacialTraits",
    abilities: ["dex", "int", "wis", "cha"],
    type: Boolean
  },
  halflingLucky: {
    name: "BB1E.FlagsHalflingLucky",
    hint: "BB1E.FlagsHalflingLuckyHint",
    section: "BB1E.RacialTraits",
    type: Boolean
  },
  halflingNimbleness: {
    name: "BB1E.FlagsHalflingNimbleness",
    hint: "BB1E.FlagsHalflingNimblenessHint",
    section: "BB1E.RacialTraits",
    type: Boolean
  },
  initiativeAlert: {
    name: "BB1E.FlagsAlert",
    hint: "BB1E.FlagsAlertHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  jackOfAllTrades: {
    name: "BB1E.FlagsJOAT",
    hint: "BB1E.FlagsJOATHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  observantFeat: {
    name: "BB1E.FlagsObservant",
    hint: "BB1E.FlagsObservantHint",
    skills: ["prc", "inv"],
    section: "BB1E.Feats",
    type: Boolean
  },
  tavernBrawlerFeat: {
    name: "BB1E.FlagsTavernBrawler",
    hint: "BB1E.FlagsTavernBrawlerHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  powerfulBuild: {
    name: "BB1E.FlagsPowerfulBuild",
    hint: "BB1E.FlagsPowerfulBuildHint",
    section: "BB1E.RacialTraits",
    type: Boolean
  },
  reliableTalent: {
    name: "BB1E.FlagsReliableTalent",
    hint: "BB1E.FlagsReliableTalentHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  remarkableAthlete: {
    name: "BB1E.FlagsRemarkableAthlete",
    hint: "BB1E.FlagsRemarkableAthleteHint",
    abilities: ["str", "dex", "con"],
    section: "BB1E.Feats",
    type: Boolean
  },
  toolExpertise: {
    name: "BB1E.FlagsToolExpertise",
    hint: "BB1E.FlagsToolExpertiseHint",
    section: "BB1E.Feats",
    type: Boolean
  },
  weaponCriticalThreshold: {
    name: "BB1E.FlagsWeaponCritThreshold",
    hint: "BB1E.FlagsWeaponCritThresholdHint",
    section: "BB1E.Feats",
    type: Number,
    placeholder: 20
  },
  spellCriticalThreshold: {
    name: "BB1E.FlagsSpellCritThreshold",
    hint: "BB1E.FlagsSpellCritThresholdHint",
    section: "BB1E.Feats",
    type: Number,
    placeholder: 20
  },
  meleeCriticalDamageDice: {
    name: "BB1E.FlagsMeleeCriticalDice",
    hint: "BB1E.FlagsMeleeCriticalDiceHint",
    section: "BB1E.Feats",
    type: Number,
    placeholder: 0
  }
};
preLocalize("characterFlags", { keys: ["name", "hint", "section"] });

/**
 * Flags allowed on actors. Any flags not in the list may be deleted during a migration.
 * @type {string[]}
 */
BB1E.allowedActorFlags = ["isPolymorphed", "originalActor"].concat(Object.keys(BB1E.characterFlags));

/* -------------------------------------------- */

/**
 * Different types of actor structures that groups can represent.
 * @enum {object}
 */
BB1E.groupTypes = {
  party: "BB1E.Group.TypeParty",
  encounter: "BB1E.Group.TypeEncounter"
};
preLocalize("groupTypes");

/* -------------------------------------------- */

/**
 * Configuration information for activity types.
 *
 * @typedef {object} ActivityTypeConfiguration
 * @property {typeof Activity} documentClass  The activity's document class.
 * @property {boolean} [configurable=true]    Whether the activity is editable via the UI.
 * @property {boolean} [hidden]               Should this activity type be hidden in the selection dialog?
 */
BB1E.activityTypes = {
  attack: {
    documentClass: activities.AttackActivity
  },
  cast: {
    documentClass: activities.CastActivity
  },
  check: {
    documentClass: activities.CheckActivity
  },
  damage: {
    documentClass: activities.DamageActivity
  },
  enchant: {
    documentClass: activities.EnchantActivity
  },
  forward: {
    documentClass: activities.ForwardActivity
  },
  heal: {
    documentClass: activities.HealActivity
  },
  order: {
    documentClass: activities.OrderActivity,
    configurable: false
  },
  save: {
    documentClass: activities.SaveActivity
  },
  summon: {
    documentClass: activities.SummonActivity
  },
  transform: {
    documentClass: activities.TransformActivity
  },
  utility: {
    documentClass: activities.UtilityActivity
  }
};

/* -------------------------------------------- */

/**
 * Configuration information for advancement types.
 *
 * @typedef {object} AdvancementTypeConfiguration
 * @property {typeof Advancement} documentClass  The advancement's document class.
 * @property {Set<string>} validItemTypes        What item types this advancement can be used with.
 * @property {boolean} [hidden]                  Should this advancement type be hidden in the selection dialog?
 */

const _ALL_ITEM_TYPES = ["background", "class", "feat", "race", "subclass"];

/**
 * Advancement types that can be added to items.
 * @enum {AdvancementTypeConfiguration}
 */
BB1E.advancementTypes = {
  AbilityScoreImprovement: {
    documentClass: advancement.AbilityScoreImprovementAdvancement,
    validItemTypes: new Set(["background", "class", "race", "feat"])
  },
  HitPoints: {
    documentClass: advancement.HitPointsAdvancement,
    validItemTypes: new Set(["class"])
  },
  ItemChoice: {
    documentClass: advancement.ItemChoiceAdvancement,
    validItemTypes: new Set(_ALL_ITEM_TYPES)
  },
  ItemGrant: {
    documentClass: advancement.ItemGrantAdvancement,
    validItemTypes: new Set(_ALL_ITEM_TYPES)
  },
  ScaleValue: {
    documentClass: advancement.ScaleValueAdvancement,
    validItemTypes: new Set(_ALL_ITEM_TYPES)
  },
  Size: {
    documentClass: advancement.SizeAdvancement,
    validItemTypes: new Set(["race"])
  },
  Subclass: {
    documentClass: advancement.SubclassAdvancement,
    validItemTypes: new Set(["class"])
  },
  Trait: {
    documentClass: advancement.TraitAdvancement,
    validItemTypes: new Set(_ALL_ITEM_TYPES)
  }
};

/* -------------------------------------------- */

/**
 * Default artwork configuration for each Document type and sub-type.
 * @type {Record<string, Record<string, string>>}
 */
BB1E.defaultArtwork = {
  Item: {
    background: "systems/bb1e/icons/svg/items/background.svg",
    class: "systems/bb1e/icons/svg/items/class.svg",
    consumable: "systems/bb1e/icons/svg/items/consumable.svg",
    container: "systems/bb1e/icons/svg/items/container.svg",
    equipment: "systems/bb1e/icons/svg/items/equipment.svg",
    facility: "systems/bb1e/icons/svg/items/facility.svg",
    feat: "systems/bb1e/icons/svg/items/feature.svg",
    loot: "systems/bb1e/icons/svg/items/loot.svg",
    race: "systems/bb1e/icons/svg/items/race.svg",
    spell: "systems/bb1e/icons/svg/items/spell.svg",
    subclass: "systems/bb1e/icons/svg/items/subclass.svg",
    tool: "systems/bb1e/icons/svg/items/tool.svg",
    weapon: "systems/bb1e/icons/svg/items/weapon.svg"
  }
};

/* -------------------------------------------- */
/*  Requests                                    */
/* -------------------------------------------- */

/**
 * @callback RequestCallback5e
 * @param {Actor5e} actor               The actor fulfilling the request.
 * @param {ChatMessage5e} request       The request message.
 * @param {object} config               Additional request configuration.
 * @param {RequestOptions5e} [options]  Additional options provided at fulfillment time.
 * @returns {Promise<ChatMessage5e>}    Result chat message that will be associated with request.
 */

/**
 * @typedef RequestOptions5e
 * @property {Event} [event]  The event forwarded from the user clicking the request button.
 */

/**
 * Handler functions for named request/response operations
 * @type {Record<string, RequestCallback5e>}
 */
BB1E.requests = {
  rest: Actor5e.handleRestRequest,
  skill: Actor5e.handleSkillCheckRequest
};

/* -------------------------------------------- */
/*  Rules                                       */
/* -------------------------------------------- */

/**
 * Configuration information for rule types.
 *
 * @typedef {object} RuleTypeConfiguration
 * @property {string} label         Localized label for the rule type.
 * @property {string} [references]  Key path for a configuration object that contains reference data.
 */

/**
 * Types of rules that can be used in rule pages and the &Reference enricher.
 * @enum {RuleTypeConfiguration}
 */
BB1E.ruleTypes = {
  rule: {
    label: "BB1E.Rule.Type.Rule",
    references: "rules"
  },
  ability: {
    label: "BB1E.Ability",
    references: "enrichmentLookup.abilities"
  },
  areaOfEffect: {
    label: "BB1E.AreaOfEffect.Label",
    references: "areaTargetTypes"
  },
  condition: {
    label: "BB1E.Rule.Type.Condition",
    references: "conditionTypes"
  },
  creatureType: {
    label: "BB1E.CreatureType",
    references: "creatureTypes"
  },
  damage: {
    label: "BB1E.DamageType",
    references: "damageTypes"
  },
  skill: {
    label: "BB1E.Skill",
    references: "enrichmentLookup.skills"
  },
  spellComponent: {
    label: "BB1E.SpellComponent",
    references: "itemProperties"
  },
  spellSchool: {
    label: "BB1E.SpellSchool",
    references: "enrichmentLookup.spellSchools"
  },
  spellTag: {
    label: "BB1E.SpellTag",
    references: "itemProperties"
  },
  weaponMastery: {
    label: "BB1E.WEAPON.Mastery.Label",
    references: "weaponMasteries"
  }
};
preLocalize("ruleTypes", { key: "label" });

/* -------------------------------------------- */

/**
 * List of rules that can be referenced from enrichers.
 * @enum {string}
 */
BB1E.rules = {
  inspiration: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.nkEPI89CiQnOaLYh",
  carryingcapacity: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.1PnjDBKbQJIVyc2t",
  push: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Hni8DjqLzoqsVjb6",
  lift: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Hni8DjqLzoqsVjb6",
  drag: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Hni8DjqLzoqsVjb6",
  encumbrance: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.JwqYf9qb6gJAWZKs",
  hiding: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.plHuoNdS0j3umPNS",
  passiveperception: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.988C2hQNyvqkdbND",
  time: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.eihqNjwpZ3HM4IqY",
  speed: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.HhqeIiSj8sE1v1qZ",
  travelpace: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.eFAISahBloR2X8MX",
  forcedmarch: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.uQWQpRKQ1kWhuvjZ",
  difficultterrainpace: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hFW5BR2yHHwwgurD",
  climbing: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.KxUXbMrUCIAhv4AF",
  swimming: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.KxUXbMrUCIAhv4AF",
  longjump: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.1U0myNrOvIVBUdJV",
  highjump: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.raPwIkqKSv60ELmy",
  falling: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kREHL5pgNUOhay9f",
  suffocating: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.BIlnr0xYhqt4TGsi",
  vision: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.O6hamUbI9kVASN8b",
  light: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.O6hamUbI9kVASN8b",
  lightlyobscured: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.MAxtfJyvJV7EpzWN",
  heavilyobscured: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.wPFjfRruboxhtL4b",
  brightlight: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.RnMokVPyKGbbL8vi",
  dimlight: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.n1Ocpbyhr6HhgbCG",
  darkness: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4dfREIDjG5N4fvxd",
  blindsight: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.sacjsfm9ZXnw4Tqc",
  darkvision: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ldmA1PbnEGVkmE11",
  tremorsense: "Compendium.bb1e.rules.JournalEntry.eVtpEGXjA2tamEIJ.JournalEntryPage.8AIlZ95v54mL531X",
  truesight: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kNa8rJFbtaTM3Rmk",
  food: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.jayo7XVgGnRCpTW0",
  water: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.iIEI87J7lr2sqtb5",
  resting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.dpHJXYLigIdEseIb",
  shortrest: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.1s2swI3UsjUUgbt2",
  longrest: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.6cLtjbHn4KV2R7G9",
  surprise: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.YmOt8HderKveA19K",
  initiative: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.RcwElV4GAcVXKWxo",
  bonusaction: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.2fu2CXsDg8gQmGGw",
  reaction: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.2VqLyxMyMxgXe2wC",
  difficultterrain: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.6tqz947qO8vPyxvD",
  beingprone: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.bV8akkBdVUUG21CO",
  droppingprone: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hwTLpAtSS5OqQsI1",
  standingup: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hwTLpAtSS5OqQsI1",
  crawling: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.VWG9qe8PUNtS28Pw",
  movingaroundothercreatures: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.9ZWCknaXCOdhyOrX",
  flying: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.0B1fxfmw0a48tPsc",
  size: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.HWHRQVBVG7K0RVVW",
  space: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.WIA5bs3P45PmO3OS",
  squeezing: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.wKtOwagDAiNfVoPS",
  attack: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.f4fZHwBvpbpzRyn4",
  castaspell: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.GLwN36E4WXn3Cp4Z",
  dash: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.6l6nBKip4LqB1sCU",
  disengage: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.w1AGsemFERfjqWNx",
  dodge: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.3YJIuyCMmuUrfmuX",
  help: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.5S8i59qskkd9GGcJ",
  hide: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.rqhOsUY4wWa1oHTy",
  ready: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.nI9tN6Oq7fCV7hcA",
  search: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.ySj4gYZ4ADZoia7R",
  useanobject: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ljqhJx8Qxu2ivo69",
  attackrolls: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.W8uJrd1D8NeOuawp",
  unseenattackers: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.5ZJNwEPlsGurecg5",
  unseentargets: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.5ZJNwEPlsGurecg5",
  rangedattacks: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.S9aclVOCbusLE3kC",
  range: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.HjKXuB8ndjcqOds7",
  rangedattacksinclosecombat: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.qEZvxW0NM7ixSQP5",
  meleeattacks: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.GTk6emvzNxl8Oosl",
  reach: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hgZ5ZN4B3y7tmFlt",
  unarmedstrike: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.xJjJ4lhymAYXAOvO",
  opportunityattacks: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.zeU0NyCyP10lkLg3",
  twoweaponfighting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.FQTS08uH74A6psL2",
  grappling: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.YSLWJcQCP6kzsPql",
  escapingagrapple: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.2TZKy9YbMN3ZY3h8",
  movingagrappledcreature: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.x5bUdhAD7u5Bt2rg",
  shoving: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hrdqMF8hRXJdNzJx",
  cover: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.W7f7PcRubNUMIq2S",
  halfcover: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hv0J61IAfofuhy3Q",
  threequarterscover: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.zAMStUjUrPV10dFm",
  totalcover: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.BKUAxXuPEzxiEOeL",
  hitpoints: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.PFbzoMBviI2DD9QP",
  damagerolls: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.hd26AqKrCqtcQBWy",
  criticalhits: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.gFL1VhSEljL1zvje",
  damagetypes: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.jVOgf7DNEhkzYNIe",
  damageresistance: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.v0WE18nT5SJO8Ft7",
  damagevulnerability: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.v0WE18nT5SJO8Ft7",
  healing: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ICketFqbFslqKiX9",
  instantdeath: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.8BG05mA0mEzwmrHU",
  deathsavingthrows: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.JL8LePEJQYFdNuLL",
  deathsaves: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.JL8LePEJQYFdNuLL",
  stabilizing: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.r1CgZXLcqFop6Dlx",
  knockingacreatureout: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.uEwjgKGuCRTNADYv",
  temporaryhitpoints: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.AW6HpJZHqxfESXaq",
  temphp: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.AW6HpJZHqxfESXaq",
  mounting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.MFpyvUIdcBpC9kIE",
  dismounting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.MFpyvUIdcBpC9kIE",
  controllingamount: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.khmR2xFk1NxoQUgZ",
  underwatercombat: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.6zVOeLyq4iMnrQT4",
  spelllevel: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.A6k5fS0kFqPXTW3v",
  knownspells: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.oezg742GlxmEwT85",
  preparedspells: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.oezg742GlxmEwT85",
  spellslots: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Su6wbb0O9UN4ZDIH",
  castingatahigherlevel: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4H9SLM95OCLfFizz",
  upcasting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.4H9SLM95OCLfFizz",
  castinginarmor: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.z4A8vHSK2pb8YA9X",
  cantrips: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.jZD5mCTnMPJ9jW67",
  rituals: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.FjWqT5iyJ89kohdA",
  castingtime: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.zRVW8Tvyk6BECjZD",
  bonusactioncasting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.RP1WL9FXI3aknlxZ",
  reactioncasting: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.t62lCfinwU9H7Lji",
  longercastingtimes: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.gOAIRFCyPUx42axn",
  spellrange: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.RBYPyE5z5hAZSbH6",
  components: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.xeHthAF9lxfn2tII",
  verbal: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.6UXTNWMCQ0nSlwwx",
  spellduration: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.9mp0SRsptjvJcq1e",
  instantaneous: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kdlgZOpRMB6bGCod",
  concentrating: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.ow58p27ctAnr4VPH",
  spelltargets: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.G80AIQr04sxdVpw4",
  areaofeffect: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.wvtCeGHgnUmh0cuj",
  pointoforigin: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.8HxbRceQQUAhyWRt",
  spellsavingthrows: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.8DajfNll90eeKcmB",
  spellattackrolls: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.qAFzmGZKhVvAEUF3",
  combiningmagicaleffects: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.TMIN963hG773yZzO",
  schoolsofmagic: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.TeF6CKMDRpYpsLd4",
  detectingtraps: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.DZ7AhdQ94xggG4bj",
  disablingtraps: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.DZ7AhdQ94xggG4bj",
  curingmadness: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.6Icem7G3CICdNOkM",
  damagethreshold: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.9LJZhqvCburpags3",
  poisontypes: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.I6OMMWUaYCWR9xip",
  contactpoison: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.kXnCEqqGUWRZeZDj",
  ingestedpoison: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.Y0vsJYSWeQcFpJ27",
  inhaledpoison: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.KUyN4eK1xTBzXsjP",
  injurypoison: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.LUL48OUq6SJeMGc7",
  attunement: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.UQ65OwIyGK65eiOK",
  wearingitems: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.iPB8mGKuQx3X0Z2J",
  wieldingitems: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.iPB8mGKuQx3X0Z2J",
  multipleitemsofthesamekind: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.rLJdvz4Mde8GkEYQ",
  paireditems: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.rd9pCH8yFraSGN34",
  commandword: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.HiXixxLYesv6Ff3t",
  consumables: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.UEPAcZFzQ5x196zE",
  itemspells: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.DABoaeeF6w31UCsj",
  charges: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.NLRXcgrpRCfsA5mO",
  spellscroll: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.gi8IKhtOlBVhMJrN",
  creaturetags: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.9jV1fFF163dr68vd",
  telepathy: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.geTidcFIYWuUvD2L",
  legendaryactions: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.C1awOyZh78pq1xmY",
  lairactions: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.07PtjpMxiRIhkBEp",
  regionaleffects: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.uj8W27NKFyzygPUd",
  disease: "Compendium.bb1e.content24.JournalEntry.phbAppendixDRule.JournalEntryPage.oNQWvyRZkTOJ8PBq",
  d20test: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.nxPH59t3iNtWJxnU",
  advantage: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.lvs9RRDi1UA1Lff8",
  disadvantage: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.fFrHBgqKUMY0Nnco",
  difficultyclass: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.afnB0KZZk2hKtjv4",
  armorclass: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.IL73rq9BlQowdon7",
  abilitycheck: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.XBQqXCoTbvp5Dika",
  savingthrow: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.Vlri6Mp6grn9wt3g",
  challengerating: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.BMoxmXB8pX6bOBus",
  expertise: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.69nu4Sk3V5O15GFf",
  influence: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.4V59Q1dlWjNhpJGo",
  magic: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.iIIDUsmSOkL0xNzF",
  study: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.Nuz0Wx4a4aAPcC34",
  utilize: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.UDlogfdiT2uYEZz4",
  friendly: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.RVcWSqblHIs7SUzn",
  indifferent: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.eYX5eimGuYhHPoj4",
  hostile: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.BNxLbtJofbNGzjsp",
  breakingobjects: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.RXTLVpAwcGm1qtKf",
  hazards: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.5hyEitPd1Kb27fP5",
  bloodied: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.shZaSIlFPpHufPFn",
  jumping: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.aaJOlRhI1H6vAxt9",
  resistance: "Compendium.bb1e.content24.JournalEntry.phbAppendixCRule.JournalEntryPage.Uk3xhCTvEfx8BN1O"
};

/* -------------------------------------------- */
/*  Token Rings Framework                       */
/* -------------------------------------------- */

/**
 * Token Rings configuration data
 *
 * @typedef {object} TokenRingsConfiguration
 * @property {Record<string, string>} effects        Localized names of the configurable ring effects.
 * @property {string} spriteSheet                    The sprite sheet json source.
 * @property {typeof BaseSamplerShader} shaderClass  The shader class definition associated with the token ring.
 */

/**
 * @type {TokenRingsConfiguration}
 */
BB1E.tokenRings = {
  effects: {
    RING_PULSE: "BB1E.TokenRings.Effects.RingPulse",
    RING_GRADIENT: "BB1E.TokenRings.Effects.RingGradient",
    BKG_WAVE: "BB1E.TokenRings.Effects.BackgroundWave"
  },
  spriteSheet: "systems/bb1e/tokens/composite/token-rings.json",
  shaderClass: null
};
preLocalize("tokenRings.effects");

/* -------------------------------------------- */
/*  Sources                                     */
/* -------------------------------------------- */

/**
 * List of books available as sources.
 * @enum {string}
 */
BB1E.sourceBooks = {};
preLocalize("sourceBooks", { sort: true });

/* -------------------------------------------- */
/*  Themes                                      */
/* -------------------------------------------- */

/**
 * Themes that can be set for the system or on sheets.
 * @enum {string}
 */
BB1E.themes = {
  light: "SHEETS.BB1E.THEME.Light",
  dark: "SHEETS.BB1E.THEME.Dark"
};
preLocalize("themes");

/* -------------------------------------------- */
/*  Enrichment                                  */
/* -------------------------------------------- */

let _enrichmentLookup;
Object.defineProperty(BB1E, "enrichmentLookup", {
  get() {
    const slugify = value => value?.slugify().replaceAll("-", "");
    if ( !_enrichmentLookup ) {
      _enrichmentLookup = {
        abilities: foundry.utils.deepClone(BB1E.abilities),
        skills: foundry.utils.deepClone(BB1E.skills),
        spellSchools: foundry.utils.deepClone(BB1E.spellSchools),
        tools: foundry.utils.deepClone(BB1E.tools)
      };
      const addFullKeys = key => Object.entries(BB1E[key]).forEach(([k, v]) =>
        _enrichmentLookup[key][slugify(v.fullKey)] = { ...v, key: k }
      );
      addFullKeys("abilities");
      addFullKeys("skills");
      addFullKeys("spellSchools");
    }
    return _enrichmentLookup;
  },
  enumerable: true
});

/* -------------------------------------------- */

/**
 * Patch an existing config enum to allow conversion from string values to object values without
 * breaking existing modules that are expecting strings.
 * @param {string} key          Key within BB1E that has been replaced with an enum of objects.
 * @param {string} fallbackKey  Key within the new config object from which to get the fallback value.
 * @param {object} [options]    Additional options passed through to logCompatibilityWarning.
 */
function patchConfig(key, fallbackKey, options) {
  /** @override */
  function toString() {
    const message = `The value of CONFIG.BB1E.${key} has been changed to an object.`
      +` The former value can be acccessed from .${fallbackKey}.`;
    foundry.utils.logCompatibilityWarning(message, options);
    return this[fallbackKey];
  }

  Object.values(BB1E[key]).forEach(o => {
    if ( foundry.utils.getType(o) !== "Object" ) return;
    Object.defineProperty(o, "toString", {value: toString});
  });
}

/* -------------------------------------------- */

export default BB1E;
