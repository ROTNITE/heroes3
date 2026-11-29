// Complete-inspired functional equipment subset; referenceId is not a DEF frame index.
export const ARTIFACT_SLOTS={weapon:'Оружие',shield:'Щит',helm:'Шлем',armor:'Доспех',neck:'Амулет',cape:'Плащ',ring:'Кольцо I',ring2:'Кольцо II',boots:'Обувь',misc1:'Талисман I',misc2:'Талисман II',misc3:'Талисман III',misc4:'Талисман IV',misc5:'Талисман V'};
export const BONUS_NAMES={attack:'Атака',defense:'Защита',power:'Сила магии',knowledge:'Знания',move:'Движение в день',scout:'Радиус разведки',manaRegen:'Мана в день',duration:'Раунды заклинаний',battleSpeed:'Скорость в бою',gold:'Золото в день',wood:'Древесина в день',ore:'Руда в день',mercury:'Ртуть в день',sulfur:'Сера в день',crystal:'Кристаллы в день',gems:'Самоцветы в день'};
const all=n=>({attack:n,defense:n,power:n,knowledge:n});
const rows=[
[7,'centaurAxe','Топор кентавра','weapon',{attack:2},'treasure','axe'],
[8,'blackshard','Чёрный меч мёртвого рыцаря','weapon',{attack:3},'minor','sword'],
[9,'gnollFlail','Цеп великого гнолла','weapon',{attack:4},'minor','flail'],
[10,'ogreClub','Дубина свирепого огра','weapon',{attack:5},'major','club'],
[11,'hellfireSword','Меч адского пламени','weapon',{attack:6},'major','sword'],
[12,'titanGladius','Меч титана','weapon',{attack:12,defense:-3},'relic','sword'],
[13,'dwarfShield','Щит гномьих лордов','shield',{defense:2},'treasure','shield'],
[14,'deadShield','Щит мёртвых','shield',{defense:3},'minor','shield'],
[15,'gnollBuckler','Щит короля гноллов','shield',{defense:4},'minor','buckler'],
[16,'ogreTarg','Щит огра','shield',{defense:5},'major','buckler'],
[17,'damnedShield','Щит проклятых','shield',{defense:6},'major','shield'],
[18,'sentinelShield','Щит часового','shield',{defense:12,attack:-3},'relic','shield'],
[19,'unicornHelm','Шлем белого единорога','helm',{knowledge:1},'treasure','helm'],
[20,'skullHelm','Шлем-череп','helm',{knowledge:2},'minor','skull'],
[21,'chaosHelm','Шлем хаоса','helm',{knowledge:3},'minor','helm'],
[22,'magiCrown','Корона верховных магов','helm',{knowledge:4},'major','crown'],
[23,'hellstormHelm','Шлем адской бури','helm',{knowledge:5},'major','helm'],
[24,'thunderHelm','Шлем грома','helm',{knowledge:10,power:-2},'relic','helm'],
[25,'woodArmor','Панцирь окаменевшего дерева','armor',{power:1},'treasure','armor'],
[26,'ribCage','Рёберный панцирь','armor',{power:2},'minor','ribs'],
[27,'basiliskScales','Чешуя великого василиска','armor',{power:3},'minor','armor'],
[28,'cyclopsTunic','Туника короля циклопов','armor',{power:4},'major','tunic'],
[29,'brimstoneArmor','Серный нагрудник','armor',{power:5},'major','armor'],
[30,'titanArmor','Кираса титана','armor',{power:10,knowledge:-2},'relic','armor'],
[31,'wonderArmor','Доспех чудес','armor',all(1),'treasure','armor'],
[32,'saintSandals','Сандалии святого','boots',all(2),'relic','boots'],
[33,'celestialNecklace','Небесное ожерелье','neck',all(3),'relic','neck'],
[34,'lionShield','Щит львиной отваги','shield',all(4),'relic','shield'],
[35,'judgementSword','Меч правосудия','weapon',all(5),'relic','sword'],
[36,'heavenlyHelm','Шлем небесного просвещения','helm',all(6),'relic','crown'],
[37,'dragonEye','Тихий глаз дракона','ring',{attack:1,defense:1},'treasure','ring'],
[38,'dragonTongue','Огненный язык красного дракона','weapon',{attack:2,defense:2},'minor','sword'],
[39,'dragonShield','Щит из драконьей чешуи','shield',{attack:3,defense:3},'major','shield'],
[40,'dragonArmor','Доспех из драконьей чешуи','armor',{attack:4,defense:4},'relic','armor'],
[41,'dragonGreaves','Поножи из костей дракона','boots',{knowledge:1,power:1},'treasure','boots'],
[42,'dragonTabard','Накидка из крыла дракона','cape',{knowledge:2,power:2},'minor','cape'],
[43,'dragonTeeth','Ожерелье из зубов дракона','neck',{knowledge:3,power:3},'major','neck'],
[44,'dragonCrown','Корона из зубов дракона','helm',{knowledge:4,power:4},'relic','crown'],
[52,'speculum','Зеркало разведчика','misc',{scout:1},'treasure','mirror'],
[53,'spyglass','Подзорная труба','misc',{scout:1},'treasure','spyglass'],
[69,'wayfarerRing','Кольцо путника','ring',{battleSpeed:1},'major','ring'],
[70,'riderGloves','Перчатки всадника','ring',{move:300},'minor','glove'],
[73,'manaCharm','Амулет маны','misc',{manaRegen:1},'treasure','orb'],
[74,'manaTalisman','Талисман маны','misc',{manaRegen:2},'minor','orb'],
[75,'manaOrb','Мистическая сфера маны','misc',{manaRegen:3},'major','orb'],
[76,'conjuringCollar','Ожерелье колдовства','neck',{duration:1},'treasure','neck'],
[77,'conjuringRing','Кольцо колдовства','ring',{duration:2},'minor','ring'],
[78,'conjuringCape','Плащ колдовства','cape',{duration:3},'major','cape'],
[97,'swiftnessNecklace','Ожерелье стремительности','neck',{battleSpeed:1},'treasure','neck'],
[98,'speedBoots','Сапоги скорости','boots',{move:600},'minor','boots'],
[99,'velocityCape','Накидка скорости','cape',{battleSpeed:2},'major','cape'],
[109,'crystalCape','Плащ неиссякаемых кристаллов','cape',{crystal:1},'major','cape'],
[110,'gemRing','Кольцо бесконечных самоцветов','ring',{gems:1},'major','ring'],
[111,'mercuryVial','Неиссякаемый сосуд ртути','misc',{mercury:1},'major','vial'],
[112,'oreCart','Неиссякаемая тележка руды','misc',{ore:1},'major','cart'],
[113,'sulfurRing','Кольцо вечной серы','ring',{sulfur:1},'major','ring'],
[114,'lumberCart','Неиссякаемая тележка древесины','misc',{wood:1},'major','cart'],
[115,'goldSack','Бездонный мешок золота','misc',{gold:1000},'relic','purse'],
[116,'goldBag','Бесконечная сумка золота','misc',{gold:750},'major','purse'],
[117,'goldPurse','Бесконечный кошелёк золота','misc',{gold:500},'major','purse']
];
export const RARITY_NAMES={treasure:'Сокровище',minor:'Малый',major:'Большой',relic:'Реликвия'};
export const EXTRA_ARTIFACTS=Object.fromEntries(rows.map(([referenceId,artifactKey,name,slot,bonuses,rarity,icon])=>[artifactKey,{artifactKey,referenceId,name,slot,bonuses,rarity,icon}]));
export function itemBonuses(a){if(!a)return {};return a.bonuses||((typeof a.stat==='string'&&Number.isFinite(a.value))?{[a.stat]:a.value}:{});}
export function artifactBonus(h,key){const used=new Set;let total=0;for(const a of Object.values(h.equipment||{})){if(a.artifactKey&&used.has(a.artifactKey))continue;if(a.artifactKey)used.add(a.artifactKey);total+=itemBonuses(a)[key]||0;}return total;}
export function allowedSlots(a){if(!a)return [];if(a.slot==='ring')return ['ring','ring2'];if(a.slot==='misc')return ['misc1','misc2','misc3','misc4','misc5'];return Object.hasOwn(ARTIFACT_SLOTS,a.slot)?[a.slot]:[];}
export function equipmentSlot(h,a){const slots=allowedSlots(a);return slots.find(k=>!h.equipment[k])||slots.sort((a,b)=>artifactScore(h.equipment[a])-artifactScore(h.equipment[b]))[0];}
const weights={attack:5,defense:5,power:5,knowledge:4,move:.012,scout:2,manaRegen:2,duration:1.5,battleSpeed:9,gold:.008,wood:3,ore:3,mercury:4,sulfur:4,crystal:4,gems:4};
export function artifactScore(a){return Object.entries(itemBonuses(a)).reduce((n,[k,v])=>n+(weights[k]||0)*v,0);}
export function equipImproves(h,a){const slot=equipmentSlot(h,a);return !!slot&&!Object.entries(h.equipment).some(([k,v])=>k!==slot&&a.artifactKey&&v.artifactKey===a.artifactKey)&&artifactScore(a)>artifactScore(h.equipment[slot]);}
export function artifactDescription(a){return Object.entries(itemBonuses(a)).map(([k,v])=>(BONUS_NAMES[k]||k)+' '+(v>0?'+':'')+v).join(' · ');}
export function pickArtifact(rng,{guarded=false}={}){const r=rng(),rarity=r<(guarded?.20:.005)?'relic':r<(guarded?.65:.12)?'major':r<(guarded?.9:.48)?'minor':'treasure';const choices=Object.values(EXTRA_ARTIFACTS).filter(a=>a.rarity===rarity);return choices[Math.min(choices.length-1,Math.floor(rng()*choices.length))].artifactKey;}
