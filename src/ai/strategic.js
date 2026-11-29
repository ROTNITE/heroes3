import {adventureSpellReason,townPortalTargets,adventureMoveCost} from '../game/adventure-magic.js';
import {equipImproves,artifactScore,equipmentSlot} from '../game/artifacts.js';
import {BUILDINGS,CREATURES,RES} from '../game/content.js';
import {ownHeroes,ownTowns,visible,pathfind,armyPower,passable,objAt,townAt,heroAt,cost,moveMax} from '../game/world.js';
import {buildingReason,canPay,applyCommand,townIncome} from '../game/rules.js';
import {aiCommand as baselineAI} from './strategic-baseline.js';
export {baselineAI};
export const PERSONALITIES={conqueror:{war:1.35,economy:.85,explore:.8},guardian:{war:.85,economy:1.35,explore:.85},explorer:{war:.85,economy:1,explore:1.4},archmage:{war:1,economy:1.1,explore:1.05},necromancer:{war:1.2,economy:1,explore:1},opportunist:{war:1.1,economy:1.1,explore:1.1}};
export function strategicDecision(s,{exclude=[]}={}){
  const p=s.players[s.turn],hs=ownHeroes(s),ts=ownTowns(s),known=(x,y)=>visible(s,x,y,p.id),foes=s.heroes.filter(h=>h.owner!==p.id&&known(h.x,h.y));
  const style=PERSONALITIES[p.personality]||PERSONALITIES[p.faction==='necropolis'?'necromancer':['conqueror','guardian','explorer','archmage','opportunist'][p.id%5]];
  const choices=[];const add=(command,score,reason)=>{if(Number.isFinite(score))choices.push({command,score,reason});};
  if(s.pendingResult)return {command:{kind:'result'},considered:[]};
  if(s.pendingChest)return {command:{kind:'chest',choice:p.resources.gold>4500?'xp':'gold'},considered:[]};
  for(const h of hs){if(h.levelChoices.length)for(const skill of h.levelChoices[0])add({kind:'skill',hero:h.id,skill},1e5,'level');for(const a of h.bag)if(equipImproves(h,a))add({kind:'equip',hero:h.id,artifact:a.id,slot:equipmentSlot(h,a)},1000+artifactScore(a),'equipment');}
  for(const t of ts){
    const h=hs.find(h=>h.x===t.x&&h.y===t.y),threat=foes.reduce((v,e)=>Math.max(v,armyPower(e.army)/Math.max(2,Math.hypot(e.x-t.x,e.y-t.y))),0),near=threat>450;
    if(h||near){const army=h?.army||t.garrison;for(let i=7;i>=1;i--){const cid=t.faction+i+(t.buildings.includes('u'+i)?'u':''),v=CREATURES[cid];if(!t.buildings.includes('d'+i)||army.length>=7&&!army.some(a=>a.cid===cid))continue;const n=Math.min(t.pool[i-1],...Object.entries(v.cost).filter(([,n])=>n>0).map(([k,n])=>Math.floor(p.resources[k]/n)));if(n>0)add({kind:'recruit',town:t.id,...(h?{hero:h.id}:{}),cid,n},75+Math.min(70,n*v.cost.gold/70)+(near?30:0),'reinforce');}
      if(h)for(let i=0;i<t.garrison.length;i++){const u=t.garrison[i];if(h.army.length<7||h.army.some(v=>v.cid===u.cid))add({kind:'transfer',town:t.id,hero:h.id,from:'garrison',slot:i,n:u.n},130,'transfer');}
    }
    for(const [id,b] of Object.entries(BUILDINGS))if(!buildingReason(s,t,id)){
      let gain=id==='hall'?500:id==='city'?1000:id==='capitol'?2000:0;
      let score=gain?35+gain*8/(b.cost.gold||1)*20*style.economy: id==='mage'?38+(p.personality==='archmage'?25:0): /^d/.test(id)?52+Number(id[1])*3: /^u/.test(id)?24+Number(id[1])*2: ['fort','citadel','castle'].includes(id)?25+(near?55:0):15;
      if(['market','forge','mage','castle'].includes(id)&&t.buildings.includes('hall')&&!t.buildings.includes('city'))score+=18;
      add({kind:'build',town:t.id,building:id},score,'development');
    }
    if(!hs.length&&p.resources.gold>=2500&&!heroAt(s,t.x,t.y)&&t.buildings.includes('tavern'))add({kind:'hire',town:t.id},500,'recover hero');
  }
  for(const h of hs){if(h.move<75)continue;const power=armyPower(h.army);let goals=[];
    const goal=(x,y,value,reason)=>{if(x===h.x&&y===h.y||!known(x,y))return;goals.push({x,y,value,reason});};
    for(const o of s.objects){if(!known(o.x,o.y))continue;if(o.kind==='mine'&&o.owner!==p.id)goal(o.x,o.y,45+(o.resource==='gold'?20:0),'income');else if(['resource','artifact','chest'].includes(o.kind))goal(o.x,o.y,26*style.explore,'loot');else if(o.kind==='guard'&&power>armyPower(o.army)*1.55)goal(o.x,o.y,25*style.war,'safe battle');else if(['learning','training','shrine'].includes(o.kind)&&!o.visited?.[h.id])goal(o.x,o.y,36*style.explore,'training');else if(o.kind==='stables'&&h.stablesWeek!==Math.floor((s.day-1)/7))goal(o.x,o.y,28*style.explore,'stables');else if(o.kind==='well'&&h.mana<h.knowledge*5)goal(o.x,o.y,18,'mana');}
    for(const t of s.towns){if(!known(t.x,t.y))continue;const defender=foes.find(v=>v.x===t.x&&v.y===t.y);if(t.owner!==p.id&&power>1.5*(armyPower(t.garrison)+armyPower(defender?.army||[])))goal(t.x,t.y,100*style.war,'capture');if(t.owner===p.id){const nearby=foes.some(e=>Math.hypot(e.x-t.x,e.y-t.y)<6);const recruit=t.pool.reduce((n,x,i)=>n+x*CREATURES[t.faction+(i+1)].cost.gold,0);if(recruit>power*.35&&p.resources.gold>=1200||nearby)goal(t.x,t.y,nearby?100:Math.min(60,25+recruit/(power+1)*20),'reinforce town');}}
    for(const e of foes)if(power>armyPower(e.army)*1.45)goal(e.x,e.y,90*style.war,'intercept');
    for(let y=Math.max(0,h.y-8);y<Math.min(s.height,h.y+9);y++)for(let x=Math.max(0,h.x-8);x<Math.min(s.width,h.x+9);x++)if(passable(s,x,y)&&known(x,y)&&!objAt(s,x,y)&&!townAt(s,x,y)&&!heroAt(s,x,y)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>x+dx>=0&&y+dy>=0&&x+dx<s.width&&y+dy<s.height&&!known(x+dx,y+dy)))goal(x,y,22*style.explore,'frontier');
    // Portal is considered only for a meaningful known reinforcement goal.
    if(!adventureSpellReason(s,h,'townPortal'))for(const {town:t,reason} of townPortalTargets(s,h)){if(reason)continue;const g=goals.find(g=>g.x===t.x&&g.y===t.y&&g.reason==='reinforce town');if(!g||Math.hypot(t.x-h.x,t.y-h.y)*75<adventureMoveCost(h,'townPortal')*2)continue;const path=pathfind(s,h,t.x,t.y);let travel=0,prev=h;for(const pos of path||[]){travel+=cost(s,prev,pos,h);prev=pos;}if(!path||travel>adventureMoveCost(h,'townPortal')*2)add({kind:'adventure-spell',hero:h.id,spell:'townPortal',town:t.id},g.value*.85,'portal reinforcement');}
    // Cheap bound before costly path searches. Prioritize a stable goal from the last move.
    const previous=s.aiGoals?.[h.id];goals.sort((a,b)=>b.value/(2+Math.hypot(b.x-h.x,b.y-h.y))-a.value/(2+Math.hypot(a.x-h.x,a.y-h.y)));
    for(const g of goals.slice(0,s.difficulty==='hard'?40:24)){const path=pathfind(s,h,g.x,g.y);if(!path?.length||cost(s,h,path[0])>h.move)continue;let prev=h,travel=0;for(const pos of path){travel+=cost(s,prev,pos,h);prev=pos;}let risk=foes.filter(e=>armyPower(e.army)>power*1.25).reduce((n,e)=>n+Math.max(0,6-Math.hypot(e.x-g.x,e.y-g.y))*4,0);const repeat=previous?.x===g.x&&previous?.y===g.y?1.12:1;add({kind:'move',hero:h.id,x:g.x,y:g.y},g.value*repeat/(.8+travel/moveMax(h))-risk,g.reason);}
  }
  choices.sort((a,b)=>b.score-a.score);const rejected=new Set(exclude.map(c=>JSON.stringify(c)));
  for(const a of choices){if(rejected.has(JSON.stringify(a.command)))continue;try{applyCommand(s,a.command,{record:false});return {command:a.command,considered:choices.slice(0,12)}}catch{}}
  return {command:{kind:'end'},considered:choices.slice(0,12)};
}
export function experimentalAI(s,options){return strategicDecision(s,options).command;}
// Do not promote an underperforming experimental strategy to the default.
export function aiCommand(s,options={}){
  if(s.aiStrategy==='experimental')return experimentalAI(s,options);
  let c=baselineAI(s);if(!['result','chest','skill'].includes(c.kind)){const upgrades=ownHeroes(s).flatMap(h=>h.bag.filter(a=>a.artifactKey&&equipImproves(h,a)).map(a=>({h,a,slot:equipmentSlot(h,a)}))).sort((a,b)=>artifactScore(b.a)-artifactScore(a.a));if(upgrades.length){const {h,a,slot}=upgrades[0];c={kind:'equip',hero:h.id,artifact:a.id,slot};}}if(c.kind==='equip'){const h=ownHeroes(s).find(h=>h.id===c.hero),a=h?.bag.find(a=>a.id===c.artifact);if(!a||!equipImproves(h,a))return experimentalAI(s,options);c.slot=equipmentSlot(h,a);}if(!(options.exclude||[]).some(e=>JSON.stringify(e)===JSON.stringify(c))){try{applyCommand(s,c,{record:false});return c}catch{}}
  return experimentalAI(s,options);
}
