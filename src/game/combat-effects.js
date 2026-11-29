// Blind is a turn-control effect; taking damage awakens a stack, even
// if initiative has already passed it. The first deactivating retaliation
// uses the pre-wake multiplier and expert Blind preserves the retaliation.
export function blindRetal(u){return u.effects?.blind?(u.effectStrength?.blind??.5):1;}
export function wakeBlind(b,u,event=null){
 const factor=blindRetal(u);if(!u.effects?.blind)return factor;
 delete u.effects.blind;if(u.effectStrength)delete u.effectStrength.blind;
 const skipped=b.blindSkipped||[],i=skipped.indexOf(u.id);
 if(i>=0){skipped.splice(i,1);if(u.hp>0&&!b.queue.includes(u.id)&&!b.wait.includes(u.id))b.queue.splice(Math.min(1,b.queue.length),0,u.id);}
 if(event){event.woken??=[];event.woken.push(u.id);}return factor;
}
export function skipBlind(b,u,event){b.blindSkipped??=[];if(!b.blindSkipped.includes(u.id))b.blindSkipped.push(u.id);if(event){event.skipped??=[];event.skipped.push({unit:u.id,reason:'blind'});}}
