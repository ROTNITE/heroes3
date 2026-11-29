import {SPELLS,spellCost,spellMastery} from './content.js';
import {idx,heroAt,objAt,townAt,ownTowns,passable,visible,reveal} from './world.js';
// Adventure spell targets are validated independently of renderer/camera.
export const adventureMoveCost=(h,key)=>spellMastery(h,SPELLS[key])>=3?200:300;
export const dimensionLimit=h=>spellMastery(h,SPELLS.dimensionDoor)>=3?4:spellMastery(h,SPELLS.dimensionDoor)===2?3:2;
export const dimensionUsed=(s,h)=>h.dimensionDoorDay===s.day?(h.dimensionDoorUses||0):0;
export function townPortalTargets(s,h){
 const towns=ownTowns(s,h.owner).slice().sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y)||a.id.localeCompare(b.id));
 return (spellMastery(h,SPELLS.townPortal)>=2?towns:towns.slice(0,1)).map(t=>({town:t,reason:t.x===h.x&&t.y===h.y?'Герой уже в этом городе':heroAt(s,t.x,t.y,h.id)?'Город занят другим героем':!passable(s,t.x,t.y)?'Недоступная клетка города':''}));
}
export function dimensionLanding(s,h,x,y){return passable(s,x,y)&&!s.tiles[idx(s,x,y)].water&&!heroAt(s,x,y,h.id)&&!objAt(s,x,y)&&!townAt(s,x,y);}
export function dimensionTargetReason(s,h,x,y){
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=s.width||y>=s.height)return 'Клетка вне карты';
 if(x===h.x&&y===h.y)return 'Герой уже здесь';
 if(Math.abs(x-h.x)>9||y-h.y>9||h.y-y>8)return 'Цель за пределами дальности';
 // Do not leak occupancy or terrain in fog via preview/validation.
 if(visible(s,x,y,h.owner)&&!dimensionLanding(s,h,x,y))return 'Требуется свободная клетка суши';
 return '';
}
export function adventureSpellReason(s,h,key){
 const sp=SPELLS[key];if(!h||h.owner!==s.turn||!sp||sp.kind!=='adventure'||!h.spells.includes(key))return 'Заклинание недоступно';
 if(s.battle||s.pendingResult||s.pendingChest||s.winner!==null)return 'Сначала завершите текущее действие';
 if(h.mana<spellCost(h,sp))return 'Не хватает маны';
 if(h.move<=adventureMoveCost(h,key))return 'Не хватает очков движения';
 if(key==='dimensionDoor'&&dimensionUsed(s,h)>=dimensionLimit(h))return 'Дневной лимит исчерпан';
 if(key==='townPortal'&&!townPortalTargets(s,h).some(t=>!t.reason))return 'Нет доступного города для портала';
 return '';
}
export function castAdventure(s,h,c,event){
 const key=c.spell,reason=adventureSpellReason(s,h,key);if(reason)throw Error(reason);
 let target;if(key==='townPortal'){const entry=townPortalTargets(s,h).find(e=>e.town.id===c.town);if(!entry||entry.reason)throw Error(entry?.reason||'Город недоступен для портала');target=entry.town;}
 else if(key==='dimensionDoor'){const reason=dimensionTargetReason(s,h,c.x,c.y);if(reason)throw Error(reason);target={x:c.x,y:c.y};}
 else throw Error('Неизвестное приключенческое заклинание');
 event.spell=key;event.hero=h.id;event.from={x:h.x,y:h.y};event.to={x:target.x,y:target.y};event.mana=spellCost(h,SPELLS[key]);event.movement=adventureMoveCost(h,key);
 h.mana-=event.mana;h.move-=event.movement;
 if(key==='dimensionDoor'){const uses=dimensionUsed(s,h);h.dimensionDoorDay=s.day;h.dimensionDoorUses=uses+1;if(!dimensionLanding(s,h,target.x,target.y)){event.failed=true;return;}}
 h.x=target.x;h.y=target.y;reveal(s,h);event.failed=false;if(key==='townPortal')event.town=target.id;
}
export function validAdventureMagic(s,h){if(h.dimensionDoorDay===undefined&&h.dimensionDoorUses===undefined)return true;return Number.isSafeInteger(h.dimensionDoorDay)&&h.dimensionDoorDay>=1&&h.dimensionDoorDay<=s.day&&Number.isSafeInteger(h.dimensionDoorUses)&&h.dimensionDoorUses>=1&&h.dimensionDoorUses<=4;}
