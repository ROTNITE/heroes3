# Combat control magic

Completes three further combat spell definitions from the spell and tactical system requirements. Total: 29 spell definitions (27 combat, two adventure).

- Blind: level 2 Fire, 10/8 mana, duration Power plus duration bonuses. A blinded creature cannot move, shoot, attack, wait, or defend on its initiative; the engine advances without requiring a fake action. Damage, Cure, Dispel, or expiry removes the effect. When a creature's initiative has already been skipped it is reinserted after the current action, once only. First deactivating melee retaliation deals 50/25/0% of ordinary damage by proficiency; expert preserves the unused retaliation. Undead, nonliving units and dragons immune to the spell cannot be targeted. Towers and spell damage also awaken targets. A bounded initiative recovery loop prevents an unbounded loop if a malformed state has no actionable stack.
- Disrupting Ray: level 2 Air, 10/8 mana. Cumulative 3/4/5 defense loss, capped at the current effective defense on cast. A separate persistent battle field survives Cure, Dispel and round changes. It is not a generic temporary debuff.
- Counterstrike: level 4 Air, 24/20 mana, one/two additional retaliations, mass at expert. The current round's additional quota survives dispel; the effect is refreshed or expires at the next round. Does not override attacks that prevent retaliation.
- Fixed base griffins' retaliation quota (two); Royal Griffins retain unlimited retaliations.
- AI validates legal targets, values blindness and permanent defense loss, and models the real retaliation quota. No comparative strength claim without a new tournament.
- Spellbook disables spells with no legal target; combat hover shows immunity/invalid-target reason; inspection shows actual defense and remaining retaliations. Individual glyphs, distinct effects and persistent on-field state labels use authored Canvas/SVG fallbacks. Reduced-motion mode skips new transient effects.

Sources: https://heroes.thelazy.net/index.php/Blind ; https://heroes.thelazy.net/index.php/Disrupting_Ray ; https://heroes.thelazy.net/index.php/Counterstrike ; https://heroes.thelazy.net/index.php/Damage .

## QA
Nine new control tests, nine new adventure tests, 21 game tests, nine siege tests, seven siege-magic tests, 23 living tests, six equipment tests and four alpha2 tests passed in the supplemental restricted-JS adapter (88 distinct test cases). One SND fixture was rerun using ASCII-compatible TextEncoder/TextDecoder shims for its ASCII filename. Two separate mock-Canvas tests passed (90 cases total). The modified browser modules passed syntax parsing. The seven asynchronous/Buffer/zlib-dependent import tests, actual native Node test suite, portable build, browser interaction and comparative AI benchmark were not run in this environment. Native testing remains required. Morale/luck, other combat and adventure spells, full original graphics and six additional factions remain incomplete.
