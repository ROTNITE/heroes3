# Combat magic continuation

Two new combat spells bring the roster to 24 functional definitions. Armageddon is fourth-level Fire magic, 24/20 mana, 50×Power plus 30/30/60/120 by mastery, before the existing Sorcery modifier. It damages both armies, including the caster's troops, subject to magic immunity. Green dragons resist levels 1–3; gold dragons resist levels 1–4. Dispel retains the prior exception. In the three implemented factions Armageddon is included in Necropolis guilds at level four or higher, not Castle/Rampart. Existing guild acquisition is still a deterministic list, not the original randomized spell selection.

Earthquake is third-level Earth magic, 20/17 mana. With no/basic/advanced/expert Earth magic it damages up to 2/2/3/4 distinct surviving sections (one HP each). It requires a new-model siege and the attacking hero. This projects classic magic onto the project's simplified fortification model rather than reproducing every original target exception. Both spells obey the once-per-round mana/cast rules, use the normal command path and are included in tactical AI search. AI evaluates damage to walls and towers; no new comparative benchmark has been run.

Combat rendering adds fiery impacts and masonry dust. Local SPELLS.DEF icon mapping is optional and has not been tested with a proprietary archive. The fallback glyphs and effects are original code-based artwork. No new browser screenshots or native Node test runs are claimed.

## Sources
- https://heroes.thelazy.net/index.php/Armageddon
- https://heroes.thelazy.net/index.php/Earthquake
- https://heroes.thelazy.net/index.php/Green_Dragon_and_Gold_Dragon

## Verification
The seven new spell regression cases and 40 existing engine cases (siege, equipment, alpha2, game) executed successfully in a supplemental JavaScript module/test adapter. The modified UI, renderer and importer modules passed syntax parsing. This is not a native Node or real-browser test. Run npm test, npm run build and npm run test:e2e locally. See ADVENTURE_MAGIC_UPDATE.md for subsequent adventure spells. See CONTROL_MAGIC_UPDATE.md for subsequent Blind, Disrupting Ray and Counterstrike. Remaining original spells and exact immunity/skill edge cases are incomplete.
