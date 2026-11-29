# The Living Kingdoms — 0.2.0-alpha.1

This is a continuation of 0.1.0, not a finished replacement for Heroes III Complete. Scope is the 47-section update request. Existing JS/Canvas2D engine, commands, seed determinism, campaign, editor, hot seat, and offline build are retained. The complete user request is kept in `LIVING_KINGDOMS_SPEC.md` in the downloadable distribution. Current code supports three factions, 42 creatures, nine hero identities, 29 spells, 17 secondary-skill definitions, and five expanded-mode encounter types. Only a subset of exact original rules is implemented.

## Implementation matrix

| Section | Current implementation / remaining work |
|---|---|
| 1–3 | Existing engine retained; baseline inspected, tests and screenshots preserved; classic VCMI resource names consulted. Research is limited to implemented systems, not exhaustive cross-game analysis. |
| 4 | Distinct creature art IDs and 42 original DEF mappings; generated upgraded sprites have equipment/shape additions to original fallback drawings. No claim of 42 independent high-quality authored models. |
| 5 | Local LOD/PCX/DEF/SND import expanded, portrait sheets, hero portraits, mounted DEFs, terrain, town layers, spell sheet, music aliases; synthetic tests only. No original archives bundled. |
| 6 | Frame selection for movement, attack, hit/death and spell phases; imported sequences retain registration; fallback animation still limited. No complete individual motion/sound library. |
| 7–9 | Nine character definitions, persistent identities, independent fallback portraits, class-based mounted models and player flags. Hero specialties and all unique outfits/gestures remain incomplete. |
| 10 | Three original playable factions preserved. Six additional factions not implemented. |
| 11–12 | Three imported town compositions with individual building placement, highest-tier selection, click areas and frame animation. Fallback town panoramas remain simplified; original scenes not verified with real archives. |
| 13 | Faction-specific dwelling names, additional guild tiers, prerequisites and spells. Special faction buildings and a full graphical technology tree pending. |
| 14–15 | Original terrain import mapping and five new expanded-mode locations. Existing world generation retained; full biome overhaul, coastal smoothing and broad object catalogue pending. |
| 16–19 | Guarded ruin encounter with reward and four other sites; persistent visit history. No separate underground map, multi-stage quests, negotiation, legendary boss system or full neutral roster. |
| 20 | Fifteen additional functional combat spells (including Armageddon, siege Earthquake, Blind, Disrupting Ray and Counterstrike), four school skills, costs, power, mass buffs, healing and chain damage. Town Portal and Dimension Door implemented with authoritative map commands, daily limits and save integration. Other adventure spells, exact mastery/duration/immunity semantics and many combat spells pending. |
| 21–22 | Two-page grimoire, school filters, 29 original fallback icons, imported spell sheet, target selection and improved timing. Full individual effects and exact original icon layout pending. |
| 23 | 17 skill definitions, pathfinding, intelligence, mysticism, sorcery, learning and schools wired into rules. Not all 28 skills or exact original effects. |
| 24 | 64 equipment definitions (60 additional), 14 slots, functional signed multi-stat and utility bonuses, catalogue, drag/drop and opt-in loot; original art and combinations remain pending. See EQUIPMENT_UPDATE.md. |
| 25–26 | Experimental strategic planner with threat, economy, resource, path and persistent goals, personality weights and validated action fallback. Benchmark underperformed; baseline retained by default. Personality chooser and more complete planning not done. |
| 27–28 | Deterministic tactical simulation of legal commands, attack directions, spell evaluation, limited reply search, decision trace API. Baseline retained; 100+20 paired fixtures and strategic evaluation, not a proof of universal superiority. |
| 29–30 | Existing battle mechanisms preserved; multi-direction melee and dragon breath alignment corrected, resurrection and school modifiers. Individual siege sections, gates, moat movement, automatic towers and catapult, defending garrison preservation, and basic faction-styled Canvas rendering added. Two-cell occupancy, morale/luck, exact moat damage, manual war machines, siege artwork and full parity remain pending. See SIEGE_UPDATE.md. |
| 31–35 | Mounted heroes, imported original terrain/background support, town atmosphere, grimoire and hero/codex/journal UI. Full visual overhaul, minimap, drag and drop, weather/biomes not complete. |
| 36 | Existing synthesizer preserved, local MP3 aliases corrected, SND extraction subset. Full creature SFX routing, crossfade, music per faction and volume-channel overhaul pending. |
| 37 | Separate Classic and Living Kingdoms profiles; saved, expanded locations gated. Visual setting independent. Classic is not exact Complete. |
| 38–40 | Rejected commands retried/validated; busy-port recovery, save v1 migration, new v2 fields, old format supported. Full exhaustive security/memory audit and Windows manual QA pending. |
| 41 | Common animation cropping with bounded peak decoding memory; strategic target prefilter and tactical beam bound. No measured 60 FPS guarantee. |
| 42–43 | Actual Chromium snapshots and browser end-to-end, old 28 tests plus 23 new cases, comparison suite. Missing real-archive checks, exhaustive spell/ability and long multiplayer verification. |
| 44–47 | P0/P1 foundations and several P2 features delivered; P0 visual quality and AI dominance not accepted as complete. P2/P3/P4 are not finished. |

See `AI_BENCHMARK.md`, `ART_PIPELINE.md`, `BUG_FIXES.md`, and `QA/update-0.2.0/` for details. All artwork remains local/imported or independently created fallback artwork. Do not redistribute proprietary game data.

### Continued siege QA
Nine new siege tests and 31 earlier regression tests passed in the supplemental JS adapter. A separate Canvas mock exercise passed; seven new spell tests also passed, followed by the 40 engine regressions. The strong-attacker siege previously stalled; its regression now passes after capping defensive/position utility in sieges. Native tests, browser screenshots and repeat AI tournaments are not verified in this continuation.

### Continued combat magic
Armageddon and Earthquake are available from the combat spellbook, with targetless command validation and tactical AI enumeration. Earthquake modifies surviving fortification sections in the authoritative model. Green and gold dragon immunities now differ by spell level. See `COMBAT_MAGIC_UPDATE.md`.

### Continued adventure magic
Two functional adventure spells, type filters, target selection, portal effects, guild learning fixes, save validation and experimental portal reinforcement planning. Nine new adventure tests and 47 existing engine tests passed in the supplemental JS adapter. See `ADVENTURE_MAGIC_UPDATE.md`.

### Continued combat control
Blind with initiative skipping and recovery, cumulative defense reduction, extra retaliations and corrected griffin quotas. UI reports effects, actual defense and retaliation allowance. 90 distinct supplemental checks (88 engine/resource fixtures plus two mock-Canvas tests) passed; native/browser QA remains pending. See `CONTROL_MAGIC_UPDATE.md`.
