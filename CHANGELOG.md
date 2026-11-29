# Changelog

## 0.2.0-alpha.1 — The Living Kingdoms development preview

- Added nine independently identified heroes, local import mappings for original portraits and mounted heroes, hero/creature visual separation and creature codex.
- Added local sprite sheet and town layer extraction, SND metadata and selected WAV extraction, coherent frame bounds and town composition.
- Expanded 12 to 22 combat spells and 8 to 17 skills, four schools, spellbook UI, guild tiers and new rule tests.
- Separate Classic and Living Kingdoms profiles; five adventure encounter types and persistent journal, save v1 migration.
- Expanded tactical action enumeration and bounded lookahead. Experimental strategic planner and its baseline comparison; baseline remains default because new strategy lost the development tournament.
- Kept dependency-free HTML/Canvas engine and improved port handling. Documentation and regression tests updated.

Not a full 0.2.0 release; see `docs/UPDATE_0.2.0.md` for remaining content and visual limitations.

### Equipment continuation
- Expanded catalogue to 64 definitions, signed multi-stat and utility bonuses, rarity loot, fourteen equipment slots, item illustration placeholders, drag-and-drop, and equipment-aware AI. Six new engine tests pass in supplementary JS adapter; native/browser verification pending.

### Siege continuation
- Individual wall sections and gate, persistent destruction, moat stopping rules, automatic tower/catapult phase, garrison plus defending hero, siege-aware tactical scoring, distinct faction fallback siege visuals and impact effects, fortification inspection. Nine new siege tests and ten earlier regressions pass in restricted JS adapter; native/browser QA pending.

### Combat magic continuation
- Added Armageddon (global damage, including friendly troops) and Earthquake (persistent damage to distinct fortification parts), level-aware green/gold dragon immunity, spellbook icons, optional original icon mappings, tactical enumeration and fallback impact effects. Removed empty neutral guards after simultaneous army destruction. Seven new spell tests and 40 existing engine tests passed in the supplemental JS adapter; native/browser verification pending.

### Adventure magic continuation
- Town Portal and Dimension Door, mastery-dependent mana/movement costs and daily limits, spell type filters, city selection, map target mode, portal effects, guild learning on construction/Wisdom/hire, save validation and experimental portal reinforcement logic. 56 engine checks passed in supplemental JS adapter; native/browser verification pending.

### Combat control continuation
- Blind, Disrupting Ray, Counterstrike; reactivation after blind skip, permanent defense debuffs, extra retaliation quota, accurate base/royal griffin retaliations, spellbook target validation, actual defense/retaliation inspection and distinct Canvas effects. Total 29 spells. 90 supplemental checks passed; native/browser QA pending.
