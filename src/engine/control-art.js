// Compact distinct Canvas effects. Cosmetic only.
const controlSpells=new Set(['blind','disruptingRay','counterstrike']);
export function drawControlSpell(ctx,event,point,g,q,settings={}){
 if(!controlSpells.has(event?.spell))return false;
 if(settings.reduce||settings.effects===0)return true;
 const points=event.affected?.length?event.affected:event.to?[event.to]:[];
 ctx.save();ctx.globalAlpha=Math.sin(Math.PI*q)*.9;ctx.lineWidth=Math.max(1,g.dx*.045);
 for(const at of points){const p=point(at.x,at.y),r=g.dx*(.24+.3*q),y=p.y-g.dy*.6;
 if(event.spell==='blind'){
   ctx.strokeStyle='#e7c583';ctx.fillStyle='#ffdf9855';ctx.beginPath();ctx.ellipse(p.x,y,r,r*.44,0,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(p.x-r,y+r*.48);ctx.lineTo(p.x+r,y-r*.48);ctx.stroke();
   for(let i=0;i<6;i++){let a=i*Math.PI/3+q*2;ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*r,y+Math.sin(a)*r*.55);ctx.lineTo(p.x+Math.cos(a)*(r+g.dx*.11),y+Math.sin(a)*(r+g.dx*.11)*.55);ctx.stroke();}
 }else if(event.spell==='disruptingRay'){
   ctx.strokeStyle='#aed9f1';ctx.beginPath();ctx.moveTo(p.x-g.dx*1.1*(1-q),y-g.dy*1.7*(1-q));ctx.lineTo(p.x,y);ctx.stroke();
   ctx.strokeStyle='#e2d9bf';ctx.beginPath();ctx.moveTo(p.x-r*.3,y-r);ctx.lineTo(p.x+r*.15,y-r*.3);ctx.lineTo(p.x-r*.22,y+r*.15);ctx.lineTo(p.x+r*.3,y+r);ctx.stroke();
   ctx.strokeStyle='#b8a988';for(let i=0;i<4;i++){const a=i*Math.PI*.5+q;ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25);ctx.lineTo(p.x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke();}
 }else{
   ctx.strokeStyle='#ecd8a1';for(const sign of [-1,1]){ctx.beginPath();ctx.moveTo(p.x+sign*r,y+r);ctx.quadraticCurveTo(p.x+sign*r*.15,y-r*.25,p.x-sign*r*.8,y-r);ctx.lineTo(p.x-sign*r*.3,y-r);ctx.moveTo(p.x-sign*r*.8,y-r);ctx.lineTo(p.x-sign*r*.8,y-r*.5);ctx.stroke();}
 }}
 ctx.restore();return true;
}
export function drawControlStatus(ctx,u,x,y,dx,dy){if(!u.effects?.blind&&!u.defensePenalty&&!u.effects?.counterstrike)return;ctx.save();ctx.font='bold '+Math.max(9,Math.min(12,dx*.20))+'px Georgia';ctx.textAlign='center';let labels=[];if(u.effects?.blind)labels.push('Слепота');if(u.defensePenalty)labels.push('−'+u.defensePenalty+' Зщ');if(u.effects?.counterstrike)labels.push('Контрудар');const label=labels.join(' · ');const w=Math.min(dx*2.7,ctx.measureText(label).width+8);ctx.fillStyle='#241f22d9';ctx.fillRect(x-w/2,y+dy*.70,w,13);ctx.fillStyle='#f0d7a2';ctx.fillText(label,x,y+dy*.70+10,w-2);ctx.restore();}
