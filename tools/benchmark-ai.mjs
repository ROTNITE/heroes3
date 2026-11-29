import {createWorld,random,armyPower} from '../src/game/world.js';
import {createBattle,active,applyBattle,baselineBattleAI,battleAI,qty} from '../src/game/combat.js';
import {CREATURES} from '../src/game/content.js';
import {applyCommand,checkInvariants} from '../src/game/rules.js';
import {experimentalAI,baselineAI} from '../src/ai/strategic.js';
import {performance} from 'node:perf_hooks';
const cases=Number(process.argv[2]||100),offset=Number(process.argv[3]||0),factions=['castle','rampart','necropolis'],terrains=['grass','snow','sand','swamp'];
const summary={cases,offset,duels:0,newWins:0,oldWins:0,draws:0,errors:0,newMs:0,oldMs:0,newActions:0,oldActions:0,newLoss:0,oldLoss:0};
function fixture(i,flip){const s=createWorld({seed:41000+i,players:2,faction:factions[i%3]});let a=s.heroes[0],d=s.heroes[1];const other=factions[(i+1+Math.floor(i/3)%2)%3];d.faction=other;for(const [k,h] of [a,d].entries()){h.army=Array.from({length:2+i%3},(_,j)=>{const tier=1+((i*3+j*2+k)%7),cid=h.faction+tier+(i%2?'u':'');return{cid,n:Math.max(1,Math.floor((650+130*(i%9))/CREATURES[cid].cost.gold))}});h.mana=15+(i%5)*8;h.power=1+i%4;h.spells=['arrow','lightning','haste','slow','bless','shield','stone','curse','fireball','resurrect','animate','dispel'];}return createBattle({hero:flip?d:a,other:flip?a:d,terrain:terrains[i%4],siege:i%10===0});}
for(let i=offset;i<cases+offset;i++)for(let side=0;side<2;side++){
  const b=fixture(i,false),rng={rng:(700000+i)>>>0};let steps=0;summary.duels++;
  try{while(b.winner===null&&steps++<500&&b.round<=65){const newer=active(b).side===side,t=performance.now(),cmd=(newer?battleAI:baselineBattleAI)(b);summary[newer?'newMs':'oldMs']+=performance.now()-t;summary[newer?'newActions':'oldActions']++;applyBattle(b,cmd,()=>random(rng));}
  if(b.winner===null)summary.draws++;else summary[b.winner===side?'newWins':'oldWins']++;for(const u of b.units)summary[u.side===side?'newLoss':'oldLoss']+=(u.initial-u.hp)/CREATURES[u.cid].hp*CREATURES[u.cid].cost.gold;
  }catch(e){summary.errors++;console.error('duel',i,side,e.message);}
  if(summary.duels%20===0)console.log(JSON.stringify({progress:summary.duels,newWins:summary.newWins,oldWins:summary.oldWins,draws:summary.draws,errors:summary.errors}));
}
console.log('TACTICAL '+JSON.stringify(summary));
for(const seed of offset?[51206,82315,70149,88224,101003,905337]:[197903,42,2026,7331,80081,99991])for(const side of [0,1]){
  let s=createWorld({seed,players:2,water:true});s.players.forEach(p=>p.ai=true);let n=0,errors=0,battles=0;const start=performance.now();while(s.winner===null&&s.day<=60&&n<8000){try{let c;if(s.battle){const a=active(s.battle);const owner=a.side===0?s.heroes.find(h=>h.id===s.battle.heroId)?.owner:s.heroes.find(h=>h.id===s.battle.otherId)?.owner;c={kind:'battle',action:(owner===side?battleAI:baselineBattleAI)(s.battle)};}else c=(s.turn===side?experimentalAI:baselineAI)(s);const old=s.battle;s=applyCommand(s,c,{record:false}).state;checkInvariants(s);if(old&&!s.battle)battles++;n++;}catch(e){errors++;console.error('strategy',seed,side,e.message);break;}}
  console.log('STRATEGIC '+JSON.stringify({seed,side,day:s.day,winner:s.winner,newWin:s.winner===side,commands:n,errors,battles,towns:s.towns.map(t=>t.owner),gold:s.players.map(p=>p.resources.gold),army:s.players.map(p=>s.heroes.filter(h=>h.owner===p.id).reduce((n,h)=>n+armyPower(h.army),0)),ms:Math.round(performance.now()-start)}));
}
