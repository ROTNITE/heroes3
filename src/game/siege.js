import {wakeBlind} from './combat-effects.js';
import {CREATURES} from './content.js';
// Reference-inspired fortifications, projected onto the existing 15x11 grid.
const wallRows=[1,3,7,9], wallX=10, gateY=5;
const section=(id,x,y,hp,kind)=>({id,x,y,hp,maxHp:hp,kind});
export function createFortifications(town=null){
  const built=town?.buildings||['fort'],level=built.includes('castle')?'castle':built.includes('citadel')?'citadel':'fort';
  const sections=wallRows.map((y,i)=>section('wall'+(i+1),wallX,y,level==='castle'?3:2,'wall'));
  sections.push(section('gate',wallX,gateY,2,'gate'));
  const towers=level==='fort'?[]:[section('keep',13,5,2,'keep'),...(level==='castle'?[section('upperTower',12,0,2,'tower'),section('lowerTower',12,10,2,'tower')]:[])];
  const structures=1+built.filter(k=>/^(d[1-7]|mage|market|forge|tavern)$/.test(k)).length;
  return {version:1,level,faction:town?.faction||'castle',sections,towers,structures,moat:level!=='fort',shots:24};
}
export function siegeBlocked(b,u,x,y){
  if(!b.siege||x!==wallX)return false;
  const f=b.fortifications;
  if(!f)return b.wall>0&&y!==gateY;
  const p=f.sections.find(p=>p.x===x&&p.y===y);
  if(!p)return true;
  return p.hp>0&&!(p.kind==='gate'&&u.side===1);
}
export function moatCell(b,x,y){return !!b.fortifications?.moat&&x===wallX-1&&y!==gateY;}
export function wallCover(b,a,d){
  if(!b.siege||a.side!==0||a.x>=wallX||d.x<wallX)return false;
  if(!b.fortifications)return d.x>10&&b.wall>0;
  return siegeBlocked(b,a,wallX,Math.round(a.y+(d.y-a.y)*(wallX-a.x)/(d.x-a.x)));
}
export const remainingWall=f=>f.sections.reduce((n,p)=>n+p.hp,0);
export function siegeApproach(b,u,v,dist){
  if(!b.fortifications||u.side!==0||u.x>=wallX||v.x<=wallX||CREATURES[u.cid].abilities.includes('fly'))return dist(u,v);
  let gaps=b.fortifications.sections.filter(p=>p.hp===0);
  if(!gaps.length)gaps=b.fortifications.sections.filter(p=>p.kind==='gate');
  return Math.min(...gaps.map(p=>dist(u,p)+dist(p,v)));
}
const name={gate:'Ворота',wall1:'Верхняя стена',wall2:'Северная стена',wall3:'Южная стена',wall4:'Нижняя стена',keep:'Главная башня',upperTower:'Верхняя башня',lowerTower:'Нижняя башня'};
export function fortificationName(p){return name[p.id]||p.id;}
function towerTarget(b,damage){return b.units.filter(u=>u.side===0&&u.hp>0).map(u=>({u,score:Math.min(u.hp,damage)*CREATURES[u.cid].cost.gold/CREATURES[u.cid].hp*(CREATURES[u.cid].abilities.includes('ranged')&&u.shots>0?1.35:1)})).sort((a,d)=>d.score-a.score||a.u.id.localeCompare(d.u.id))[0]?.u;}
// Automatic phase: towers first, then one catapult shot. Manual machines and
// Ballistics skill are intentionally not claimed. Only authoritative RNG is used.
export function siegePhase(b,rng,event=null){
  const f=b.fortifications;if(!f)return;
  const entries=[];
  for(const p of f.towers.filter(p=>p.hp>0)){
    const n=p.kind==='keep'?f.structures:Math.floor(f.structures/2),lo=(p.kind==='keep'?10:6)+2*n,hi=lo*2;
    const target=towerTarget(b,(lo+hi)/2);if(!target)break;
    const damage=Math.min(target.hp,lo+Math.floor(rng()*(hi-lo+1))),before=Math.ceil(target.hp/CREATURES[target.cid].hp);
    target.hp-=damage;if(damage>0)wakeBlind(b,target,event);const hit={unit:target.id,damage,killed:before-Math.ceil(target.hp/CREATURES[target.cid].hp),x:target.x,y:target.y,source:p.id};
    entries.push({kind:'tower',part:p.id,...hit});event?.hits.push(hit);
    b.log.push(fortificationName(p)+': '+damage+' урона.');
  }
  if(f.shots>0&&b.units.some(u=>u.side===0&&u.hp>0)&&b.units.some(u=>u.side===1&&u.hp>0)){
    const standing=f.sections.filter(p=>p.hp>0),targets=standing.length?standing:f.towers.filter(p=>p.hp>0);
    if(targets.length){
      const target=targets.slice().sort((a,d)=>(d.kind==='gate')-(a.kind==='gate')||a.hp-d.hp||Math.abs(a.y-5)-Math.abs(d.y-5)||a.id.localeCompare(d.id))[0];
      f.shots--;const roll=rng(),damage=Math.min(target.hp,roll<.1?0:roll<.7?1:2);target.hp-=damage;
      entries.push({kind:'catapult',part:target.id,x:target.x,y:target.y,damage,destroyed:target.hp===0});
      b.log.push('Катапульта: '+fortificationName(target)+(damage?' −'+damage+' прочности'+(target.hp===0?' (разрушено)':''):' — промах')+'.');
    }
  }
  b.wall=remainingWall(f);b.siegeEvents=entries;if(event)event.siegeEvents=[...(event.siegeEvents||[]),...entries];
}
// Earthquake affects individual surviving sections, sampled without replacement.
export function quakeTargets(b){const f=b.fortifications;return f?[...f.sections,...f.towers].filter(p=>p.hp>0):[];}
export function earthquake(b,mastery,rng,event){const targets=quakeTargets(b),hits=[];const n=Math.min(targets.length,mastery>=3?4:mastery===2?3:2);for(let i=0;i<n;i++){const p=targets.splice(Math.min(targets.length-1,Math.floor(rng()*targets.length)),1)[0];p.hp--;hits.push({kind:'earthquake',part:p.id,x:p.x,y:p.y,damage:1,destroyed:p.hp===0});b.log.push('Землетрясение: '+fortificationName(p)+(p.hp===0?' — разрушено.':' −1 прочности.'));}b.wall=remainingWall(b.fortifications);b.siegeEvents=hits;event.siegeEvents=hits;return hits;}
export function validFortifications(b){const f=b.fortifications;if(!f)return true;if(!b.siege||f.version!==1||!['fort','citadel','castle'].includes(f.level)||!Array.isArray(f.sections)||!Array.isArray(f.towers)||f.sections.length!==5||f.towers.length!==({fort:0,citadel:1,castle:3})[f.level]||!Number.isSafeInteger(f.shots)||f.shots<0||f.shots>24||!Number.isSafeInteger(f.structures)||f.structures<1)return false;const ids=new Set;for(const p of [...f.sections,...f.towers]){if(ids.has(p.id)||!Number.isInteger(p.hp)||!Number.isInteger(p.maxHp)||p.hp<0||p.hp>p.maxHp||p.maxHp<1)return false;ids.add(p.id);}return b.wall===remainingWall(f);}
