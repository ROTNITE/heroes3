// Authored Canvas fallback for siege structures. No imported/proprietary pixels.
// Geometry follows the authoritative fortification grid. Visual randomness is
// independent of game RNG and does not change hitboxes, movement or damage.
const palettes={
 castle:{face:'#a39577',light:'#e0d1a8',dark:'#514a3e',mortar:'#655c4b',roof:'#73523b',wood:'#73503b',water:'#405a53',glint:'#a4beae'},
 rampart:{face:'#776d48',light:'#c5b88b',dark:'#3f4030',mortar:'#484632',roof:'#394a31',wood:'#5c4832',water:'#344b38',glint:'#879f72'},
 necropolis:{face:'#777482',light:'#b2abb1',dark:'#32313d',mortar:'#45414a',roof:'#423345',wood:'#433745',water:'#292e3b',glint:'#9291b6'}
};
const palette=f=>palettes[f.faction]||palettes.castle;
function poly(ctx,points,fill,stroke=null,width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
function shade(ctx,x,y,w,h,top,bottom){const gr=ctx.createLinearGradient(x,y,x+w*.35,y+h);gr.addColorStop(0,top);gr.addColorStop(1,bottom);return gr;}
function brickFace(ctx,x,y,w,h,p,seed){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=shade(ctx,x,y,w,h,p.light,p.dark);ctx.fillRect(x,y,w,h);let brickH=h/5,brickW=w/2.5;
 for(let r=0;r<5;r++)for(let c=-1;c<4;c++){let xx=x+c*brickW+(r%2?brickW*.5:0),yy=y+r*brickH,n=Math.sin(seed*13+r*11+c*19);ctx.fillStyle=n>.35?'#fff5cf25':n<-.35?'#211d1930':'#b2a17a12';ctx.fillRect(xx+1,yy+1,brickW-1,brickH-1);ctx.strokeStyle=p.mortar;ctx.lineWidth=.65;ctx.strokeRect(xx,yy,brickW,brickH);ctx.fillStyle='#ffefbc21';ctx.fillRect(xx+1,yy+1,brickW-2,1);}
 ctx.restore();}
function shadow(ctx,x,y,w,h){ctx.fillStyle='#19171355';ctx.beginPath();ctx.ellipse(x+w*.16,y,w*.55,h*.2,0,0,Math.PI*2);ctx.fill();}
function rubble(ctx,pnt,g,p,seed){let x=pnt.x,y=pnt.y+g.dy*.24;shadow(ctx,x,y,g.dx*.7,g.dy*.6);for(let i=0;i<8;i++){const dx=Math.sin(i*12.7+seed)*g.dx*.27,dy=Math.cos(i*9.1+seed)*g.dy*.17,s=g.dx*(.07+(i%3)*.035);poly(ctx,[[x+dx-s,y+dy],[x+dx-s*.65,y+dy-s*.7],[x+dx+s*.25,y+dy-s*.9],[x+dx+s,y+dy-s*.15],[x+dx+s*.55,y+dy+s*.26]],i%2?p.face:p.dark,p.mortar,.7);}}
function wall(ctx,pt,g,p,section,faction,row){if(section&&section.hp===0){rubble(ctx,pt,g,p,row);return;}const damaged=section&&section.hp<section.maxHp,x=pt.x-g.dx*.27,y=pt.y+g.dy*.28,w=g.dx*.54,h=g.dy*(damaged?1.00:1.28),top=y-h,depth=g.dx*.16;
 shadow(ctx,pt.x,y,w,h);brickFace(ctx,x,top,w,h,p,row);poly(ctx,[[x+w,top],[x+w+depth,top-g.dy*.23],[x+w+depth,y-g.dy*.21],[x+w,y]],p.dark,p.mortar,.8);poly(ctx,[[x,top],[x+depth,top-g.dy*.23],[x+w+depth,top-g.dy*.23],[x+w,top]],p.light,p.mortar,.8);
 const crenels=damaged?2:3;for(let i=0;i<crenels;i++){const bx=x+i*w/3,bw=w*.20,bh=g.dy*.19;brickFace(ctx,bx,top-bh,bw,bh,p,row+i);poly(ctx,[[bx,top-bh],[bx+depth*.5,top-bh-g.dy*.08],[bx+bw+depth*.5,top-bh-g.dy*.08],[bx+bw,top-bh]],p.light,p.mortar,.7);}
 if(faction==='rampart'){ctx.strokeStyle='#4b5c2f';ctx.lineWidth=Math.max(1,g.dx*.035);ctx.beginPath();ctx.moveTo(x+w*.13,y);ctx.quadraticCurveTo(x+w*.9,top+g.dy*.65,x+w*.25,top);ctx.stroke();for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#899356':'#50613c';ctx.beginPath();ctx.ellipse(x+w*(.23+.14*(i%2)),y-h*(i+1)/5,g.dx*.07,g.dy*.06,i,0,Math.PI*2);ctx.fill();}}
 if(damaged){ctx.strokeStyle='#292724';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+w*.52,top);ctx.lineTo(x+w*.4,top+h*.3);ctx.lineTo(x+w*.65,top+h*.48);ctx.lineTo(x+w*.32,y);ctx.stroke();rubble(ctx,pt,g,p,row);}
}
function gate(ctx,pt,g,p,s,open){if(s.hp===0){rubble(ctx,pt,g,p,5);return;}const w=g.dx*.72,h=g.dy*1.6,x=pt.x-w/2,y=pt.y+g.dy*.32,top=y-h;
 shadow(ctx,pt.x,y,w,h);brickFace(ctx,x,top,w,h,p,55);ctx.fillStyle=p.dark;ctx.beginPath();ctx.moveTo(x+w*.19,y);ctx.lineTo(x+w*.19,top+h*.38);ctx.quadraticCurveTo(x+w*.5,top-h*.08,x+w*.81,top+h*.38);ctx.lineTo(x+w*.81,y);ctx.closePath();ctx.fill();
 if(!open){ctx.save();ctx.clip();ctx.fillStyle=shade(ctx,x,top,w,h,p.wood,'#201915');ctx.fillRect(x,top,w,h);for(let i=0;i<6;i++){ctx.strokeStyle='#292421';ctx.beginPath();ctx.moveTo(x+w*(.22+i*.11),top+h*.17);ctx.lineTo(x+w*(.22+i*.11),y);ctx.stroke();}for(let i=0;i<2;i++){ctx.fillStyle='#ad9a79';ctx.fillRect(x+w*.2,top+h*(.48+i*.34),w*.61,g.dy*.075);}ctx.restore();}
 else{poly(ctx,[[x+w*.19,y],[x+w*.81,y],[x+w*.55,y+g.dy*.44],[x-w*.1,y+g.dy*.44]],p.wood,p.mortar,1);}
 ctx.strokeStyle=p.light;ctx.lineWidth=Math.max(1,g.dx*.035);ctx.beginPath();ctx.moveTo(x+w*.16,y);ctx.lineTo(x+w*.16,top+h*.37);ctx.quadraticCurveTo(x+w*.5,top-h*.13,x+w*.84,top+h*.37);ctx.lineTo(x+w*.84,y);ctx.stroke();
 if(s.hp<s.maxHp){ctx.strokeStyle='#211c1a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+w*.9,top);ctx.lineTo(x+w*.81,top+h*.23);ctx.lineTo(x+w*.95,top+h*.4);ctx.stroke();}
}
function tower(ctx,pt,g,p,s,faction){if(!s.hp){rubble(ctx,pt,g,p,8+s.y);return;}const w=g.dx*(s.kind==='keep'?.80:.64),h=g.dy*(s.kind==='keep'?2.15:1.72),x=pt.x-w/2+g.dx*.26,y=pt.y+g.dy*.16,top=y-h,dep=g.dx*.18;
 shadow(ctx,x+w/2,y,w,h);brickFace(ctx,x,top,w,h,p,18+s.y);poly(ctx,[[x+w,top],[x+w+dep,top-g.dy*.2],[x+w+dep,y-g.dy*.18],[x+w,y]],p.dark,p.mortar);
 ctx.fillStyle='#211e24';ctx.beginPath();ctx.moveTo(x+w*.40,top+h*.52);ctx.lineTo(x+w*.40,top+h*.32);ctx.quadraticCurveTo(x+w*.5,top+h*.12,x+w*.60,top+h*.32);ctx.lineTo(x+w*.60,top+h*.52);ctx.fill();
 if(faction==='necropolis'||faction==='rampart'){poly(ctx,[[x-g.dx*.07,top],[x+w*.48,top-g.dy*.84],[x+w+dep+g.dx*.05,top-g.dy*.15],[x+w,top+g.dy*.1]],p.roof,p.light,.9);ctx.strokeStyle=p.mortar;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+w*.48,top-g.dy*.84);ctx.lineTo(x+w*i/4,top);ctx.stroke();}}
 else{poly(ctx,[[x,top],[x+dep,top-g.dy*.22],[x+w+dep,top-g.dy*.22],[x+w,top]],p.light,p.mortar);for(let i=0;i<4;i++)brickFace(ctx,x+i*w/4,top-g.dy*.21,w*.17,g.dy*.21,p,32+i);}
 if(s.hp<s.maxHp){ctx.strokeStyle='#29222a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+w*.72,top);ctx.lineTo(x+w*.46,top+h*.39);ctx.lineTo(x+w*.68,top+h*.58);ctx.stroke();}
 // Tower silhouette is background art, not a clickable creature.
 const fx=x+w*.72,fy=top-g.dy*.28;ctx.strokeStyle='#c7b184';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(fx,fy-g.dy*.4);ctx.lineTo(fx,fy+g.dy*.25);ctx.stroke();poly(ctx,[[fx,fy-g.dy*.37],[fx+g.dx*.37,fy-g.dy*.24],[fx,fy-g.dy*.10]],faction==='necropolis'?'#6a5076':faction==='rampart'?'#7b9250':'#9d4342','#d2b97b',.6);
}
export function drawSiegeGround(ctx,b,g,point,t,set={}){const f=b.fortifications;if(!f?.moat)return;const p=palette(f);ctx.save();for(let row=0;row<11;row++){if(row===5)continue;const a=point(9,row),x=a.x,y=a.y,w=g.dx*.39,h=g.dy*.64;poly(ctx,[[x-w,y-h*.72],[x,y-h],[x+w,y-h*.66],[x+w,y+h*.66],[x,y+h],[x-w,y+h*.72]],'#544e3a');poly(ctx,[[x-w*.78,y-h*.7],[x,y-h*.89],[x+w*.78,y-h*.61],[x+w*.78,y+h*.61],[x,y+h*.91],[x-w*.78,y+h*.72]],shade(ctx,x-w,y-h,w*2,h*2,p.water,'#151c1c'));
 if(!set.reduce&&set.visual!=='classic'){ctx.strokeStyle=p.glint+'66';ctx.lineWidth=1;for(let i=0;i<2;i++){let yy=y+Math.sin(t/700+row+i*2)*h*.38+i*h*.13;ctx.beginPath();ctx.moveTo(x-w*.47,yy);ctx.quadraticCurveTo(x,yy+1.5,x+w*.37,yy);ctx.stroke();}}}ctx.restore();}
export function drawSiegeFortifications(ctx,b,g,point,prior=null){const f=prior||b.fortifications;if(!f)return;const p=palette(f);ctx.save();
 // Rear towers before the wall and troops; all damaged parts keep their state.
 for(const s of f.towers)tower(ctx,point(s.x,s.y),g,p,s,f.faction);
 for(let row=0;row<11;row++){const at=point(10,row),s=f.sections.find(v=>v.y===row);if(s?.kind==='gate')gate(ctx,at,g,p,s,b.units.some(u=>u.hp>0&&u.side===1&&u.x===10&&u.y===row));else wall(ctx,at,g,p,s,f.faction,row);}
 ctx.restore();}
export function drawSiegeImpact(ctx,b,g,point,event,progress,set={}){if(!event?.siegeEvents?.length||set.reduce||set.effects===0)return;const f=b.fortifications;if(!f)return;ctx.save();for(const e of event.siegeEvents){const target=point(e.x,e.y);if(e.kind==='catapult'){const start=point(0,10),q=Math.min(1,progress/.65);if(q<1){const x=start.x+(target.x-start.x)*q,y=start.y+(target.y-start.y)*q-Math.sin(q*Math.PI)*g.dy*4;ctx.fillStyle='#392d24';ctx.beginPath();ctx.ellipse(x,y,g.dx*.095,g.dy*.105,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#c1ac89';ctx.stroke();}else{const k=(progress-.65)/.35;for(let i=0;i<14;i++){const a=i*2.399,r=(.12+k*.8)*g.dx*(.4+(i%5)*.11);ctx.globalAlpha=(1-k)*.68;ctx.fillStyle=i%3?'#ae9b7d':'#544b40';ctx.beginPath();ctx.ellipse(target.x+Math.cos(a)*r,target.y+Math.sin(a)*r*.65-g.dy*.42,g.dx*(.04+k*.1),g.dy*(.06+k*.1),a,0,Math.PI*2);ctx.fill();}}}
 else if(e.kind==='earthquake'){const k=progress;for(let i=0;i<15;i++){const a=i*2.399,r=(.12+k*.95)*g.dx*(.4+(i%5)*.11);ctx.globalAlpha=(1-k)*.76;ctx.fillStyle=i%3?'#ae9b7d':'#544b40';ctx.beginPath();ctx.ellipse(target.x+Math.cos(a)*r,target.y+Math.sin(a)*r*.55-g.dy*.42,g.dx*(.04+k*.09),g.dy*(.06+k*.09),a,0,Math.PI*2);ctx.fill();}}else if(e.kind==='tower'){const s=f.towers.find(p=>p.id===e.part);if(!s)continue;const start=point(s.x,s.y),q=Math.min(1,progress/.62),x=start.x+(target.x-start.x)*q,y=start.y-g.dy*1.5+(target.y-start.y+g.dy*1.5)*q-Math.sin(q*Math.PI)*g.dy;ctx.globalAlpha=q<1?1:0;ctx.strokeStyle='#e6d3a1';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+g.dx*.16,y-3);ctx.lineTo(x,y);ctx.stroke();}}
 ctx.restore();}
