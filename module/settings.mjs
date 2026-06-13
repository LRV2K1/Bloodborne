import BastionSettingsConfig from "./applications/settings/bastion-settings.mjs";
import CombatSettingsConfig from "./applications/settings/combat-settings.mjs";
import CompendiumBrowserSettingsConfig from "./applications/settings/compendium-browser-settings.mjs";
import ModuleArtSettingsConfig from "./applications/settings/module-art-settings.mjs";
import VariantRulesSettingsConfig from "./applications/settings/variant-rules-settings.mjs";
import VisibilitySettingsConfig from "./applications/settings/visibility-settings.mjs";
import BastionSetting from "./data/settings/bastion-setting.mjs";
import PrimaryPartySetting from "./data/settings/primary-party-setting.mjs";
import TransformationSetting from "./data/settings/transformation-setting.mjs";
import * as LEGACY from "./config-legacy.mjs";

/**
 * Register all of the system's keybindings.
 */
export function registerSystemKeybindings() {
  game.keybindings.register("bb1e", "skipDialogNormal", {
    name: "KEYBINDINGS.BB1E.SkipDialogNormal",
    editable: [{ key: "ShiftLeft" }, { key: "ShiftRight" }]
  });

  game.keybindings.register("bb1e", "skipDialogAdvantage", {
    name: "KEYBINDINGS.BB1E.SkipDialogAdvantage",
    editable: [{ key: "AltLeft" }, { key: "AltRight" }]
  });

  game.keybindings.register("bb1e", "skipDialogDisadvantage", {
    name: "KEYBINDINGS.BB1E.SkipDialogDisadvantage",
    editable: [{ key: "ControlLeft" }, { key: "ControlRight" }, { key: "OsLeft" }, { key: "OsRight" }]
  });

  game.keybindings.register("bb1e", "dragCopy", {
    name: "KEYBINDINGS.BB1E.DragCopy",
    editable: [{ key: "ControlLeft" }, { key: "ControlRight" }, { key: "AltLeft" }, { key: "AltRight" }]
  });

  game.keybindings.register("bb1e", "dragMove", {
    name: "KEYBINDINGS.BB1E.DragMove",
    editable: [{ key: "ShiftLeft" }, { key: "ShiftRight" }, { key: "OsLeft" }, { key: "OsRight" }]
  });
}

/* -------------------------------------------- */

/**
 * Register all of the system's settings.
 */
export function registerSystemSettings() {
  // Internal System Migration Version
  game.settings.register("bb1e", "systemMigrationVersion", {
    name: "System Migration Version",
    scope: "world",
    config: false,
    type: String,
    default: ""
  });

  // Polymorph Settings
  game.settings.register("bb1e", "transformationSettings", {
    scope: "client",
    config: false,
    type: TransformationSetting
  });

  // Rules version
  game.settings.register("bb1e", "rulesVersion", {
    name: "SETTINGS.BB1E.RULESVERSION.Name",
    hint: "SETTINGS.BB1E.RULESVERSION.Hint",
    scope: "world",
    config: true,
    default: "modern",
    type: String,
    choices: {
      modern: "SETTINGS.BB1E.RULESVERSION.Modern",
      legacy: "SETTINGS.BB1E.RULESVERSION.Legacy"
    },
    requiresReload: true
  });

  // Movement automation
  game.settings.register("bb1e", "disableMovementAutomation", {
    name: "SETTINGS.BB1E.AUTOMATION.Movement.Name",
    hint: "SETTINGS.BB1E.AUTOMATION.Movement.Hint",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Allow rotating square templates
  game.settings.register("bb1e", "gridAlignedSquareTemplates", {
    name: "SETTINGS.5eGridAlignedSquareTemplatesN",
    hint: "SETTINGS.5eGridAlignedSquareTemplatesL",
    scope: "world",
    config: true,
    default: true,
    type: Boolean
  });

  // Loyalty
  game.settings.register("bb1e", "loyaltyScore", {
    name: "SETTINGS.BB1E.LOYALTY.Name",
    hint: "SETTINGS.BB1E.LOYALTY.Hint",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Disable Advancements
  game.settings.register("bb1e", "disableAdvancements", {
    name: "SETTINGS.5eNoAdvancementsN",
    hint: "SETTINGS.5eNoAdvancementsL",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Disable Concentration Tracking
  game.settings.register("bb1e", "disableConcentration", {
    name: "SETTINGS.5eNoConcentrationN",
    hint: "SETTINGS.5eNoConcentrationL",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Collapse Item Cards (by default)
  game.settings.register("bb1e", "autoCollapseItemCards", {
    name: "SETTINGS.5eAutoCollapseCardN",
    hint: "SETTINGS.5eAutoCollapseCardL",
    scope: "client",
    config: true,
    default: false,
    type: Boolean,
    onChange: s => {
      ui.chat.render();
    }
  });

  // Collapse Chat Card Trays
  game.settings.register("bb1e", "autoCollapseChatTrays", {
    name: "SETTINGS.BB1E.COLLAPSETRAYS.Name",
    hint: "SETTINGS.BB1E.COLLAPSETRAYS.Hint",
    scope: "client",
    config: true,
    default: "older",
    type: String,
    choices: {
      manual: "SETTINGS.BB1E.COLLAPSETRAYS.Manual",
      never: "SETTINGS.BB1E.COLLAPSETRAYS.Never",
      older: "SETTINGS.BB1E.COLLAPSETRAYS.Older",
      always: "SETTINGS.BB1E.COLLAPSETRAYS.Always"
    }
  });

  // Allow Rests from Sheet
  game.settings.register("bb1e", "allowRests", {
    name: "SETTINGS.BB1E.PERMISSIONS.AllowRests.Name",
    hint: "SETTINGS.BB1E.PERMISSIONS.AllowRests.Hint",
    scope: "world",
    config: true,
    default: true,
    type: Boolean
  });

  // Allow Polymorphing
  game.settings.register("bb1e", "allowPolymorphing", {
    name: "SETTINGS.BB1E.PERMISSIONS.AllowTransformation.Name",
    hint: "SETTINGS.BB1E.PERMISSIONS.AllowTransformation.Hint",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Allow Summoning
  game.settings.register("bb1e", "allowSummoning", {
    name: "SETTINGS.BB1E.PERMISSIONS.AllowSummoning.Name",
    hint: "SETTINGS.BB1E.PERMISSIONS.AllowSummoning.Hint",
    scope: "world",
    config: true,
    default: false,
    type: Boolean
  });

  // Metric Length Weights
  game.settings.register("bb1e", "metricLengthUnits", {
    name: "SETTINGS.BB1E.METRIC.LengthUnits.Name",
    hint: "SETTINGS.BB1E.METRIC.LengthUnits.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: false
  });

  // Metric Volume Weights
  game.settings.register("bb1e", "metricVolumeUnits", {
    name: "SETTINGS.BB1E.METRIC.VolumeUnits.Name",
    hint: "SETTINGS.BB1E.METRIC.VolumeUnits.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: false
  });

  // Metric Unit Weights
  game.settings.register("bb1e", "metricWeightUnits", {
    name: "SETTINGS.BB1E.METRIC.WeightUnits.Name",
    hint: "SETTINGS.BB1E.METRIC.WeightUnits.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: false
  });

  // Strict validation
  game.settings.register("bb1e", "strictValidation", {
    scope: "world",
    config: false,
    type: Boolean,
    default: true
  });

  // Dynamic art.
  game.settings.registerMenu("bb1e", "moduleArtConfiguration", {
    name: "BB1E.ModuleArtConfigN",
    label: "BB1E.ModuleArtConfigL",
    hint: "BB1E.ModuleArtConfigH",
    icon: "fa-solid fa-palette",
    type: ModuleArtSettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "moduleArtConfiguration", {
    name: "Module Art Configuration",
    scope: "world",
    config: false,
    type: Object,
    default: {
      bb1e: {
        portraits: true,
        tokens: true
      }
    }
  });

  // Compendium Browser source exclusion
  game.settings.registerMenu("bb1e", "packSourceConfiguration", {
    name: "BB1E.CompendiumBrowser.Sources.Name",
    label: "BB1E.CompendiumBrowser.Sources.Label",
    hint: "BB1E.CompendiumBrowser.Sources.Hint",
    icon: "fas fa-book-open-reader",
    type: CompendiumBrowserSettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "packSourceConfiguration", {
    name: "Pack Source Configuration",
    scope: "world",
    config: false,
    type: Object,
    default: {}
  });

  // Bastions
  game.settings.registerMenu("bb1e", "bastionConfiguration", {
    name: "BB1E.Bastion.Configuration.Name",
    label: "BB1E.Bastion.Configuration.Label",
    hint: "BB1E.Bastion.Configuration.Hint",
    icon: "fas fa-chess-rook",
    type: BastionSettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "bastionConfiguration", {
    name: "Bastion Configuration",
    scope: "world",
    config: false,
    type: BastionSetting,
    default: {
      button: false,
      enabled: false,
      duration: 7
    },
    onChange: () => game.bb1e.bastion.initializeUI()
  });

  // Combat Settings
  game.settings.registerMenu("bb1e", "combatConfiguration", {
    name: "SETTINGS.BB1E.COMBAT.Name",
    label: "SETTINGS.BB1E.COMBAT.Label",
    hint: "SETTINGS.BB1E.COMBAT.Hint",
    icon: "fas fa-explosion",
    type: CombatSettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "autoRecharge", {
    name: "SETTINGS.BB1E.NPCS.AutoRecharge.Name",
    hint: "SETTINGS.BB1E.NPCS.AutoRecharge.Hint",
    scope: "world",
    config: false,
    default: "no",
    type: String,
    choices: {
      no: "SETTINGS.BB1E.NPCS.AutoRecharge.No",
      silent: "SETTINGS.BB1E.NPCS.AutoRecharge.Silent",
      yes: "SETTINGS.BB1E.NPCS.AutoRecharge.Yes"
    }
  });

  game.settings.register("bb1e", "autoRollNPCHP", {
    name: "SETTINGS.BB1E.NPCS.AutoRollNPCHP.Name",
    hint: "SETTINGS.BB1E.NPCS.AutoRollNPCHP.Hint",
    scope: "world",
    config: false,
    default: "no",
    type: String,
    choices: {
      no: "SETTINGS.BB1E.NPCS.AutoRollNPCHP.No",
      silent: "SETTINGS.BB1E.NPCS.AutoRollNPCHP.Silent",
      yes: "SETTINGS.BB1E.NPCS.AutoRollNPCHP.Yes"
    }
  });

  game.settings.register("bb1e", "criticalDamageModifiers", {
    name: "SETTINGS.BB1E.CRITICAL.MultiplyModifiers.Name",
    hint: "SETTINGS.BB1E.CRITICAL.MultiplyModifiers.Hint",
    scope: "world",
    config: false,
    type: Boolean,
    default: false
  });

  game.settings.register("bb1e", "criticalDamageMaxDice", {
    name: "SETTINGS.BB1E.CRITICAL.MaxDice.Name",
    hint: "SETTINGS.BB1E.CRITICAL.MaxDice.Hint",
    scope: "world",
    config: false,
    type: Boolean,
    default: false
  });

  game.settings.register("bb1e", "initiativeDexTiebreaker", {
    name: "SETTINGS.BB1E.COMBAT.DexTiebreaker.Name",
    hint: "SETTINGS.BB1E.COMBAT.DexTiebreaker.Hint",
    scope: "world",
    config: false,
    default: false,
    type: Boolean
  });

  game.settings.register("bb1e", "initiativeScore", {
    name: "SETTINGS.BB1E.COMBAT.InitiativeScore.Name",
    hint: "SETTINGS.BB1E.COMBAT.InitiativeScore.Hint",
    scope: "world",
    config: false,
    default: "none",
    type: String,
    choices: {
      none: "SETTINGS.BB1E.COMBAT.InitiativeScore.None",
      npcs: "SETTINGS.BB1E.COMBAT.InitiativeScore.NPCs",
      all: "SETTINGS.BB1E.COMBAT.InitiativeScore.All"
    }
  });

  // Variant Rules
  game.settings.registerMenu("bb1e", "variantRulesConfiguration", {
    name: "SETTINGS.BB1E.VARIANT.Name",
    label: "SETTINGS.BB1E.VARIANT.Label",
    hint: "SETTINGS.BB1E.VARIANT.Hint",
    icon: "fas fa-list-check",
    type: VariantRulesSettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "allowFeats", {
    name: "SETTINGS.BB1E.VARIANT.AllowFeats.Name",
    hint: "SETTINGS.BB1E.VARIANT.AllowFeats.Hint",
    scope: "world",
    config: false,
    default: true,
    type: Boolean
  });

  game.settings.register("bb1e", "currencyWeight", {
    name: "SETTINGS.BB1E.VARIANT.CurrencyWeight.Name",
    hint: "SETTINGS.BB1E.VARIANT.CurrencyWeight.Hint",
    scope: "world",
    config: false,
    default: true,
    type: Boolean
  });

  game.settings.register("bb1e", "encumbrance", {
    name: "SETTINGS.BB1E.VARIANT.Encumbrance.Name",
    hint: "SETTINGS.BB1E.VARIANT.Encumbrance.Hint",
    scope: "world",
    config: false,
    default: "none",
    type: String,
    choices: {
      none: "SETTINGS.BB1E.VARIANT.Encumbrance.None",
      normal: "SETTINGS.BB1E.VARIANT.Encumbrance.Normal",
      variant: "SETTINGS.BB1E.VARIANT.Encumbrance.Variant"
    }
  });

  game.settings.register("bb1e", "honorScore", {
    name: "SETTINGS.BB1E.VARIANT.HonorScore.Name",
    hint: "SETTINGS.BB1E.VARIANT.HonorScore.Hint",
    scope: "world",
    config: false,
    default: false,
    type: Boolean,
    requiresReload: true
  });

  game.settings.register("bb1e", "levelingMode", {
    name: "SETTINGS.BB1E.VARIANT.LevelingMode.Name",
    hint: "SETTINGS.BB1E.VARIANT.LevelingMode.Hint",
    scope: "world",
    config: false,
    default: "xpBoons",
    type: String,
    choices: {
      noxp: "SETTINGS.BB1E.VARIANT.LevelingMode.NoXP",
      xp: "SETTINGS.BB1E.VARIANT.LevelingMode.XP",
      xpBoons: "SETTINGS.BB1E.VARIANT.LevelingMode.XPBoons"
    }
  });

  game.settings.register("bb1e", "proficiencyModifier", {
    name: "SETTINGS.BB1E.VARIANT.ProficiencyModifier.Name",
    hint: "SETTINGS.BB1E.VARIANT.ProficiencyModifier.Hint",
    scope: "world",
    config: false,
    default: "bonus",
    type: String,
    choices: {
      bonus: "SETTINGS.BB1E.VARIANT.ProficiencyModifier.Bonus",
      dice: "SETTINGS.BB1E.VARIANT.ProficiencyModifier.Dice"
    }
  });

  game.settings.register("bb1e", "restVariant", {
    name: "SETTINGS.BB1E.VARIANT.Rest.Name",
    hint: "SETTINGS.BB1E.VARIANT.Rest.Hint",
    scope: "world",
    config: false,
    default: "normal",
    type: String,
    choices: {
      normal: "SETTINGS.BB1E.VARIANT.Rest.Normal",
      gritty: "SETTINGS.BB1E.VARIANT.Rest.Gritty",
      epic: "SETTINGS.BB1E.VARIANT.Rest.Epic"
    }
  });

  game.settings.register("bb1e", "sanityScore", {
    name: "SETTINGS.BB1E.VARIANT.SanityScore.Name",
    hint: "SETTINGS.BB1E.VARIANT.SanityScore.Hint",
    scope: "world",
    config: false,
    default: false,
    type: Boolean,
    requiresReload: true
  });

  // Visibility Settings
  game.settings.registerMenu("bb1e", "visibilityConfiguration", {
    name: "SETTINGS.BB1E.VISIBILITY.Name",
    label: "SETTINGS.BB1E.VISIBILITY.Label",
    hint: "SETTINGS.BB1E.VISIBILITY.Hint",
    icon: "fas fa-eye",
    type: VisibilitySettingsConfig,
    restricted: true
  });

  game.settings.register("bb1e", "attackRollVisibility", {
    name: "SETTINGS.BB1E.VISIBILITY.Attack.Name",
    hint: "SETTINGS.BB1E.VISIBILITY.Attack.Hint",
    scope: "world",
    config: false,
    default: "none",
    type: String,
    choices: {
      all: "SETTINGS.BB1E.VISIBILITY.Attack.All",
      hideAC: "SETTINGS.BB1E.VISIBILITY.Attack.HideAC",
      none: "SETTINGS.BB1E.VISIBILITY.Attack.None"
    }
  });

  game.settings.register("bb1e", "bloodied", {
    name: "SETTINGS.BB1E.BLOODIED.Name",
    hint: "SETTINGS.BB1E.BLOODIED.Hint",
    scope: "world",
    config: false,
    default: "player",
    type: String,
    choices: {
      all: "SETTINGS.BB1E.BLOODIED.All",
      player: "SETTINGS.BB1E.BLOODIED.Player",
      none: "SETTINGS.BB1E.BLOODIED.None"
    }
  });

  game.settings.register("bb1e", "challengeVisibility", {
    name: "SETTINGS.BB1E.VISIBILITY.Challenge.Name",
    hint: "SETTINGS.BB1E.VISIBILITY.Challenge.Hint",
    scope: "world",
    config: false,
    default: "player",
    type: String,
    choices: {
      all: "SETTINGS.BB1E.VISIBILITY.Challenge.All",
      player: "SETTINGS.BB1E.VISIBILITY.Challenge.Player",
      none: "SETTINGS.BB1E.VISIBILITY.Challenge.None"
    }
  });

  game.settings.register("bb1e", "concealItemDescriptions", {
    name: "SETTINGS.BB1E.VISIBILITY.ItemDescriptions.Name",
    hint: "SETTINGS.BB1E.VISIBILITY.ItemDescriptions.Hint",
    scope: "world",
    config: false,
    default: false,
    type: Boolean
  });

  // Primary Group
  game.settings.register("bb1e", "primaryParty", {
    name: "Primary Party",
    scope: "world",
    config: false,
    default: null,
    type: PrimaryPartySetting,
    onChange: s => ui.actors.render()
  });

  // Control hints
  game.settings.register("bb1e", "controlHints", {
    name: "BB1E.Controls.Name",
    hint: "BB1E.Controls.Hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true
  });

  // NPC sheet default skills
  game.settings.register("bb1e", "defaultSkills", {
    name: "SETTINGS.BB1E.DEFAULTSKILLS.Name",
    hint: "SETTINGS.BB1E.DEFAULTSKILLS.Hint",
    type: new foundry.data.fields.SetField(
      new foundry.data.fields.StringField({
        choices: () => CONFIG.BB1E.skills
      })
    ),
    default: [],
    config: true
  });
}

/* -------------------------------------------- */

/**
 * Register additional settings after modules have had a chance to initialize to give them a chance to modify choices.
 */
export function registerDeferredSettings() {
  game.settings.register("bb1e", "theme", {
    name: "SETTINGS.BB1E.THEME.Name",
    hint: "SETTINGS.BB1E.THEME.Hint",
    scope: "client",
    config: false,
    default: "",
    type: String,
    choices: {
      "": "SHEETS.BB1E.THEME.Automatic",
      ...CONFIG.BB1E.themes
    },
    onChange: s => setTheme(document.body, s)
  });

  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    setTheme(document.body, game.settings.get("bb1e", "theme"));
  });
  matchMedia("(prefers-contrast: more)").addEventListener("change", () => {
    setTheme(document.body, game.settings.get("bb1e", "theme"));
  });

  // Hook into core color scheme setting.
  const setting = game.settings.get("core", "uiConfig");
  const settingConfig = game.settings.settings.get("core.uiConfig");
  const { onChange } = settingConfig ?? {};
  if ( onChange ) settingConfig.onChange = (s, ...args) => {
    onChange(s, ...args);
    setTheme(document.body, s.colorScheme);
  };
  setTheme(document.body, setting.colorScheme);
}

/* -------------------------------------------- */

/**
 * Update configuration data when legacy rules are set.
 */
export function applyLegacyRules() {
  const BB1E = CONFIG.BB1E;

  // Set half-casters to round down.
  BB1E.spellcasting.spell.progression.half.roundUp = false;

  // Adjust Wild Shape and Polymorph presets.
  for ( const preset of ["polymorph", "wildshape"] ) {
    BB1E.transformation.presets[preset].settings.keep.delete("hp");
    BB1E.transformation.presets[preset].settings.keep.delete("languages");
    BB1E.transformation.presets[preset].settings.keep.delete("type");
    delete BB1E.transformation.presets[preset].settings.tempFormula;
  }

  // Adjust language categories.
  delete BB1E.languages.standard.children.sign;
  BB1E.languages.exotic.children.draconic = BB1E.languages.standard.children.draconic;
  delete BB1E.languages.standard.children.draconic;
  BB1E.languages.cant = BB1E.languages.exotic.children.cant;
  delete BB1E.languages.exotic.children.cant;
  BB1E.languages.druidic = BB1E.languages.exotic.children.druidic;
  delete BB1E.languages.exotic.children.druidic;

  // Stunned stops movement in legacy & surprised doesn't provide initiative disadvantage.
  BB1E.conditionEffects.noMovement.add("stunned");
  BB1E.conditionEffects.initiativeAdvantage.delete("invisible");
  BB1E.conditionEffects.initiativeDisadvantage.delete("incapacitated");
  BB1E.conditionEffects.initiativeDisadvantage.delete("surprised");

  // Incapacitated creatures within 2 size categories still cannot be moved through in legacy
  delete BB1E.conditionTypes.incapacitated.neverBlockMovement;

  // Adjust references.
  Object.assign(BB1E.rules, LEGACY.RULES);
  for ( const [cat, value] of Object.entries(LEGACY.REFERENCES) ) {
    Object.entries(value).forEach(([k, v]) => BB1E[cat][k].reference = v);
  }

  // Adjust base item IDs.
  for ( const [cat, value] of Object.entries(LEGACY.IDS) ) {
    if ( cat === "focusTypes" ) Object.entries(value).forEach(([k, v]) => BB1E[cat][k].itemIds = v);
    else if ( cat === "tools" ) Object.entries(value).forEach(([k, v]) => BB1E[cat][k].id = v);
    else BB1E[cat] = value;
  }

  // Swap spell lists.
  BB1E.SPELL_LISTS = LEGACY.SPELL_LISTS;
}

/* -------------------------------------------- */

/**
 * Set the theme on an element, removing the previous theme class in the process.
 * @param {HTMLElement} element     Body or sheet element on which to set the theme data.
 * @param {string} [theme=""]       Theme key to set.
 * @param {Set<string>} [flags=[]]  Additional theming flags to set.
 */
export function setTheme(element, theme="", flags=new Set()) {
  if ( foundry.utils.getType(theme) === "Object" ) theme = theme.applications;
  element.className = element.className.replace(/\bbb1e-(theme|flag)-[\w-]+\b/g, "");

  // Primary Theme
  if ( !theme && (element === document.body) ) {
    if ( matchMedia("(prefers-color-scheme: dark)").matches ) theme = "dark";
    if ( matchMedia("(prefers-color-scheme: light)").matches ) theme = "light";
  }
  if ( theme ) {
    element.classList.add(`bb1e-theme-${theme.slugify()}`);
    element.dataset.theme = theme;
  }
  else delete element.dataset.theme;

  // Additional Flags
  if ( (element === document.body) && matchMedia("(prefers-contrast: more)").matches ) flags.add("high-contrast");
  for ( const flag of flags ) element.classList.add(`bb1e-flag-${flag.slugify()}`);
  element.dataset.themeFlags = Array.from(flags).join(" ");
}
