import{heroDefinition}from'../game/heroes.js';import{heroFallback,upgradedSprite}from'./identity.js';
import{CREATURES}from'../game/content.js';
const base='assets/generated/';
export const art=(name,ext='png')=>globalThis.__CR_EMBEDDED?.[base+name+'.'+ext]||base+name+'.'+ext;
const upgraded=new Map;
export const unitArt=cid=>imported?.portraits?.[cid]||upgraded.get(cid)||art(CREATURES[cid]?.baseArt||CREATURES[cid]?.art||'spear');
export const heroArt=h=>imported?.heroPortraits?.[heroDefinition(h).id]||heroFallback(h);
export const factionArt=f=>asset(f+'town');
let imported=null;const images=new Map;
export function img(path){if(!path)return null;if(!images.has(path)){const im=new Image;im.src=path;images.set(path,im)}let im=images.get(path);return im.complete&&im.naturalWidth?im:null}
export function drawImage(ctx,path,...args){let im=img(path);if(im){ctx.drawImage(im,...args);return true}return false}
export function asset(name,ext='png'){return imported?.images?.[name]||art(name,ext)}
export function importedInfo(){return imported}
export function setImported(m){imported=m;return m}
export async function loadAssets(){try{if(globalThis.__CR_EMBEDDED)throw Error('offline');const r=await fetch('assets/imported/manifest.json');if(r.ok){let m=await r.json();setImported(m)}}catch{}const keys=['grass','snow','sand','swamp','water','road'].flatMap(b=>Array.from({length:4},(_,i)=>asset(b+i))).concat(['tree0','tree1','tree2','tree3','rock','castlehouse','rampart house','necropolis house','castle town','castle town'].filter(x=>!x.includes(' ')).map(x=>art(x)),['castle','rampart','necropolis'].map(f=>factionArt(f)),['mine','mill','chest','well','gold','wood','ore','mercury','sulfur','crystal','gems',...new Set(Object.values(CREATURES).map(c=>c.baseArt||c.art))].map(x=>art(x)),['menu','town-castle','town-rampart','town-necropolis','battle-grass','battle-snow','battle-sand','battle-swamp'].map(x=>art(x,'webp')));await Promise.all(keys.map(path=>new Promise(resolve=>{let im=new Image;im.onload=im.onerror=resolve;im.src=path;images.set(path,im)})));for(const c of Object.values(CREATURES).filter(c=>c.upgraded)){let base=img(art(c.baseArt));if(base)upgraded.set(c.id,upgradedSprite(base,c));}}
export function animationFrame(anim,group,time,progress=null){if(!anim)return null;const frames=anim.groups[group]?.length?anim.groups[group]:anim.groups[2]?.length?anim.groups[2]:Object.values(anim.groups).find(v=>v.length);if(!frames?.length)return null;const index=progress===null?Math.floor(Math.max(0,time)/100)%frames.length:Math.min(frames.length-1,Math.floor(Math.max(0,Math.min(1,progress))*frames.length));return frames[index];}
export function creatureFrame(cid,group,time,progress=null){return animationFrame(imported?.animations?.[cid],group,time,progress)}
export function mountedFrame(h,time,battle=true,group=0,progress=null){const d=heroDefinition(h);return animationFrame(imported?.heroAnimations?.[battle?d.battleDef:d.mapDef],group,time,progress)}
export function mapHeroArt(h){return mountedFrame(h,0,false)?.path||asset(h.faction==='necropolis'?'darkhorse':'horse');}
