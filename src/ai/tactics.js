import {siegeApproach} from '../game/siege.js';
import {CREATURES,SPELLS,spellCost} from '../game/content.js';
import {active,alive,abilities,qty,reachable,attackPlans,spellTargetReason,applyBattle,distance,rangedOK,speed} from '../game/combat.js';

// Enumerate commands using the same validators as the player. Simulations never
// touch the authoritative RNG or state. Stable ordering makes decisions reproducible.
export function legalTactics(b){
  const u=active(b);if(!u)return [];
  const enemies=b.units.filter(v=>alive(v)&&v.side!==u.side),h=b.heroes[u.side];
  const out=[];
  const cells=reachable(b,u);
  for(const v of enemies)for(const p of attackPlans(b,u,v,cells))out.push({kind:'attack',target:v.id,...(!p.ranged?{from:{x:p.x,y:p.y}}:{})});
  for(const p of cells.values())if(p.cost)out.push({kind:'move',x:p.x,y:p.y});
  if(h&&!b.cast[u.side])for(const spell of h.spells){const s=SPELLS[spell];if(!s||s.kind==='adventure'||h.mana<spellCost(h,s))continue;if(['global','fortification'].includes(s.kind)){if(!spellTargetReason(b,u.side,spell,null))out.push({kind:'spell',spell});continue;}for(const v of b.units){
    if(spellTargetReason(b,u.side,spell,v))continue;
    if(s.kind==='heal'&&v.hp===v.initial||s.kind==='cure'&&v.hp===qty(v)*CREATURES[v.cid].hp&&!Object.keys(v.effects).length)continue;
    if(s.kind==='dispel'&&!Object.keys(v.effects).length)continue;
    if(s.effect==='blind'&&v.effects.blind>=2)continue;
    out.push({kind:'spell',spell,target:v.id});
  }}
  if(!b.acted.includes(u.id))out.push({kind:'wait'});
  out.push({kind:'defend'});return out;
}
function price(u){return CREATURES[u.cid].cost.gold/CREATURES[u.cid].hp;}
function utility(b,side){
  if(b.winner!==null)return b.winner===side?1e9:-1e9;
  let value=0;
  for(const u of b.units.filter(alive)){
    const enemies=b.units.filter(v=>alive(v)&&v.side!==u.side);
    const near=Math.min(...enemies.map(v=>distance(u,v))),ranged=abilities(u).includes('ranged')&&u.shots>0;
    const buff=Object.keys(u.effects).reduce((n,k)=>n+(k==='blind'?-.22:['haste','bless','shield','stone','precision','airshield','bloodlust','counterstrike'].includes(k)?0.035:-0.045),0)-Math.min(.2,(u.defensePenalty||0)*.012);
    const worth=u.hp*price(u),positional=b.fortifications?Math.min(worth,enemies.reduce((n,e)=>n+e.hp*price(e),0)):worth;
    let p=worth+positional*(buff+(u.defend?.018:0));
    if(ranged)p+=positional*(near===1?-.13:.035);
    else p+=positional*.035*(1-Math.min(near,15)/15);
    value+=(u.side===side?1:-1)*p;
  }
  for(let i=0;i<2;i++)value+=(i===side?1:-1)*(b.heroes[i]?.mana||0)*2;
  return value;
}
function simulate(b,c){const copy=structuredClone(b);try{applyBattle(copy,c,()=>.5);return copy}catch{return null}}
function candidates(b,side){const u=active(b),base=utility(b,side);return legalTactics(b).map(c=>{const next=simulate(b,c);if(!next)return null;let score=utility(next,side)-base;const v=next.units.find(v=>v.id===u.id);
  if(c.kind==='move'&&alive(v)){const enemies=next.units.filter(v=>alive(v)&&v.side!==side);const nearest=(a)=>Math.min(...enemies.map(e=>siegeApproach(next,{...u,x:a.x,y:a.y},e,distance)));if(!rangedOK(b,u))score+=(nearest(u)-nearest(v))*(b.fortifications?Math.min(Math.max(4,qty(u)*1.5),Math.max(1,enemies.reduce((n,e)=>n+e.hp*price(e),0)*.02)):Math.max(4,qty(u)*1.5));if(abilities(u).includes('ranged')&&u.shots&&nearest(v)>nearest(u))score+=5;score-=.1;}
  if(b.fortifications&&c.kind==='attack'){const victim=b.units.find(e=>e.id===c.target),after=next.units.find(e=>e.id===c.target);if(victim&&after&&!alive(after))score+=Math.min(100,victim.hp*price(victim)*.35);}
  if(c.kind==='wait')score-=2;
  if(c.kind==='defend')score-=7;
  if(c.kind==='spell'&&c.spell==='earthquake'&&b.fortifications){const f=b.fortifications,n=next.fortifications;const delta=f.sections.reduce((sum,p,i)=>sum+(p.hp-n.sections[i].hp)*18+(p.hp>0&&n.sections[i].hp===0?36:0),0)+f.towers.reduce((sum,p,i)=>sum+(p.hp-n.towers[i].hp)*25+(p.hp>0&&n.towers[i].hp===0?65:0),0);score+=delta;}if(c.kind==='spell'&&score<=0)score-=50;
  return {command:c,score,next};}).filter(Boolean).sort((a,d)=>d.score-a.score);}
export function tacticalDecision(b,{depth=2,beam=3}={}){
  const u=active(b);if(!u)return {command:null,considered:[]};const side=u.side,rank=candidates(b,side);
  if(!rank.length)return {command:{kind:'defend'},considered:[]};
  // Limited one-ply adversarial reply; consider only top candidates to bound cost.
  const selected=rank.slice(0,beam).map(a=>{let reply=0;if(depth>1&&a.next.winner===null&&active(a.next)?.side!==side){const q=candidates(a.next,1-side)[0];if(q)reply=q.score;}return {...a,total:a.score-.28*reply};}).sort((a,d)=>d.total-a.total);
  return {command:selected[0].command,considered:selected.map(({command,score,total})=>({command,score,total})),legalCount:rank.length};
}
