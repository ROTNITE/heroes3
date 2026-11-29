# Siege: per-section fortifications and defending garrison

Living Kingdoms §29–30; original specification §32. New battles use individual persistent sections: four destructible walls, two-HP gate, six permanent cells, moat for Citadel/Castle, one or three towers. Wall HP (2 or 3) and gate/tower HP (2) follow documented Complete tiers. Attackers cannot walk through intact gates; defenders can; flyers can cross intact structures but cannot land on them. Entering a moat stops further ground movement; leaving is possible next action. Ranged cover uses the particular wall crossing. AI path scoring favors actual breaches; positional utility in siege is capped by the opponent's value so proximity to weak enemies does not outweigh destroying them.

Automatic round phase fires surviving towers first and then one catapult shot (24 maximum). Tower damage follows base-plus-structure range with simplified structure count. Catapult severity uses 10/60/30 no-skill distribution. Gate-first target selection is a deliberately simplified policy, not the original random targeting algorithm. No claim of exact parity for moat damage, wall geometry, automatic gate animation, Ballistics, manually controlled machines, Earthquake or original siege artwork.

Visiting defending hero and garrison deploy together with distinct origin tags and nonoverlapping positions. If defender wins, survivors return to their own containers; a fallen visiting hero is removed without wiping surviving garrison. Victory transfers ownership only after all defending troops are defeated. Old in-progress saves without fortifications retain old battle behavior. New saves retain fortification damage and ammunition.

References: https://heroes.thelazy.net/index.php/Fortifications ; https://heroes.thelazy.net/index.php/Wall ; https://heroes.thelazy.net/index.php/Arrow_Tower ; https://heroes.thelazy.net/index.php/Ballistics (Complete values, not HotA).

QA: 18 tests passed, 1 failed in supplementary restricted-JS adapter (new siege tests, prior equipment and alpha2 regressions). Not native Node/browser QA. Run npm test, npm run build and npm run test:e2e for native verification. Rendering integration is separate.
