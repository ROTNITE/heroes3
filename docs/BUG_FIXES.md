# Bug fixes — alpha.1

- Imported dendroid base/upgrade DEF identities no longer reversed; each of 42 entries has an independent original-resource key.
- Hero portraits are separated from creature art; hero identity survives saves, tavern recruitment and combat snapshots.
- Save version 1 migration produces version 2 state on a new object; existing storage is not overwritten by decoding. Preserve army, money, RNG and old IDs.
- Spell cost and target validation shared by UI, engine and tactical AI; add dead-stack resurrection guard and no duplicate queue entry. Opposing haste/slow and bless/curse replace one another; cure cannot resurrect.
- Dragon breath follows the axial direction behind the melee target, not an arbitrary adjacent hex.
- Expanded encounters are opt-in, with visit history and repeated reward protection. Stable bonus expires by week.
- AI command refusals are not automatically treated as an entire turn failure; candidate commands are validated and rejected candidates can be excluded. Default baseline is preserved after poor experimental planner benchmark.
- Server handles EADDRINUSE with bounded retry, reports actual loopback port. Local game remains Node/Python-independent in portable build.
- DEF frame extraction uses two passes for common bounds; shadows included and peak decoded-frame memory bounded. Actual original archive compatibility still requires user-provided files.

New regression suite: `tests/living.test.mjs`. See raw QA logs; this is not an exhaustive bug audit.

## alpha.2 continuation
- Vampire life drain is capped by actual HP lost; undead and nonliving targets cannot be drained. Combat hit events report actual HP lost rather than overkill. Reference: https://staroceans.org/hero3/Life_drain .
- Friendly occupied destinations and fractional coordinates rejected. Capturing a second capitol removes the captured duplicate; captured mage guilds now work after combat. Equipment changes cap current mana at the new maximum.

## Siege continuation
- A town's visiting hero no longer hides the defending garrison; the armies retain distinct origin tags and return surviving units to the proper containers.
- Fortifications track independent health; opening one breach no longer removes the entire wall's protection. Gate passability is side-aware and towers cannot fire after destruction.
- Fixed siege-specific tactical stagnation where an overwhelming army defended indefinitely because its self-valued defensive bonus exceeded the value of all enemies.
- Old animation timeout cannot clear a newer battle animation token.

- Green and gold dragons no longer share blanket magic immunity: immunity checks now use spell level for both direct and area magic.
- Neutral guard objects with zero surviving troops are removed on simultaneous destruction rather than retained as empty guards.
- Targetless combat spells are dispatched without requiring a target hex; Earthquake cannot be cast on the open field, by defenders, or against fully destroyed fortifications.

- A hero already visiting a town learns eligible spells when a guild tier is constructed or Wisdom increases. Newly hired heroes learn available guild spells.
- Adventure spells are excluded from tactical spell validation/AI; invalid hidden Dimension Door landings cannot teleport through blocked destinations, disclose tile state by hovering, or bypass daily accounting.
- A stale map animation timeout cannot clear a newer animation. Map targeting cancels when changing screens or heroes.

- Blind skips initiative automatically and restores a missed action exactly once when removed by damage/Cure/Dispel. Expert blind does not consume a retaliation on the awakening attack.
- Base griffins no longer have unlimited retaliations; Counterstrike tracks its temporary additional quota separately.
- Disrupting Ray persists through dispel and round changes; no longer possible for stale spell targeting to survive a non-spell battle action.
