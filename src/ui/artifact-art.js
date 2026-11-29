// Independently drawn vector placeholders; no proprietary screenshot pixels.
const motifs={
 sword:'M31 8L35 13 34 47 29 47 28 13Z M19 45H44V50H19Z M29 50H34V60H29Z',
 axe:'M30 12H36V59H30Z M30 12Q11 3 8 24L24 36 30 25Z',
 flail:'M16 57L38 32 41 36 20 60Z M39 32Q53 24 48 14 M48 4L58 13 54 25 43 23 37 12Z',
 club:'M29 36L25 56 33 60 41 37Q52 26 45 9L34 4 22 17 20 30Z',
 shield:'M10 10Q32 17 54 10V32Q52 49 32 59Q12 49 10 32Z',
 buckler:'M32 9A24 24 0 1 1 31.9 9Z M32 19A13 13 0 1 1 31.9 19Z',
 helm:'M12 32Q12 7 32 6Q52 8 52 32L49 53 38 57 37 35H27L26 57 15 53Z M14 29H50',
 skull:'M13 25Q13 7 32 7Q51 7 51 25L47 39 40 41 40 55H24V41L17 39Z M20 26L26 24 28 31 22 34Z M38 24L44 26 42 34 36 31Z',
 crown:'M10 18L23 31 32 6 41 31 54 18 49 52H15Z M16 43H48',
 armor:'M24 7L32 16 40 7 54 17 46 32 43 55H21L18 32 10 17Z M23 29Q32 37 41 29 M32 16V52',
 ribs:'M20 9Q32 23 44 9L49 28 42 55H22L15 28Z M20 25L32 34 44 25 M20 36L32 44 44 36 M32 20V54',
 tunic:'M22 9L32 17 42 9 56 21 45 35 42 57H22L19 35 8 21Z M19 38H45',
 boots:'M13 9H28L30 40 38 50 36 57H9L7 48 15 41Z M39 9H53L54 40 60 49 57 57H39L36 47 43 39Z',
 neck:'M11 8Q5 40 32 48Q59 40 53 8 M32 37L43 49 32 60 21 49Z',
 cape:'M23 7H41L48 25 59 57Q32 48 5 57L16 25Z M32 11V45',
 ring:'M32 22A17 17 0 1 1 31.9 22Z M22 17L26 7H38L42 17 32 27Z',
 mirror:'M31 41V58H37V41 M34 7A18 18 0 1 1 33.9 7Z',
 spyglass:'M9 35L46 13 54 20 57 28 19 48Z M36 20L45 35 M14 30L23 45',
 glove:'M16 51V24L20 13 24 22V7H31V23L34 5H40V24L44 10H50V31L56 22 60 28 48 46 43 58H20Z',
 orb:'M32 8A21 21 0 1 1 31.9 8Z M18 51H46L51 58H13Z',
 vial:'M25 5H39V17L50 35Q54 57 32 57Q10 57 14 35L25 17Z M17 35Q32 42 47 35',
 cart:'M8 16H57L51 43H15Z M18 45A9 9 0 1 1 17.9 45Z M46 45A9 9 0 1 1 45.9 45Z M15 25H51',
 purse:'M23 8H41L36 20Q56 34 53 48Q50 58 32 58Q14 58 11 48Q8 34 28 20Z M22 20H42 M32 31V49 M25 36H39M25 44H39'
};
const cache=new Map;
export function artifactIllustration(a){let n=a.referenceId||({weapon:1007,shield:1013,ring:1037,boots:1098}[a.slot]||1001);if(cache.has(n))return cache.get(n);let h=(n*43)%360,shape=motifs[a.icon]||motifs[({weapon:'sword',shield:'shield',ring:'ring',boots:'boots'})[a.slot]]||motifs.orb;let svg='<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><defs><linearGradient id="m" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f0d7a1"/><stop offset=".35" stop-color="hsl('+h+',33%,48%)"/><stop offset="1" stop-color="#34271c"/></linearGradient><radialGradient id="b"><stop stop-color="#594337"/><stop offset="1" stop-color="#1b1512"/></radialGradient></defs><rect x="1" y="1" width="70" height="70" rx="4" fill="url(#b)" stroke="#b79755" stroke-width="2"/><circle cx="36" cy="36" r="30" fill="none" stroke="#b79755" opacity=".45"/><g transform="translate(4 4)" stroke="#ecd29c" stroke-width="1.5" stroke-linejoin="round"><path fill="url(#m)" d="'+shape+'"/><path fill="none" opacity=".6" d="M'+(12+n%8)+' 54L'+(45+n%7)+' 12"/><path fill="hsl('+h+',65%,58%)" d="M32 24L37 30 32 36 27 30Z"/></g><path stroke="#b79755" fill="none" d="M4 13V4H13M59 4H68V13M4 59V68H13M59 68H68V59"/></svg>';const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);cache.set(n,url);return url;}
