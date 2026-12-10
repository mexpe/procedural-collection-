import {rng} from './universe.mjs?v=040';
export const AU=149597870.7;
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export function geography(s){
 const star=s.objects.find(o=>o.type==='Stella');
 const position=(r,d)=>{const a=r()*Math.PI*2;return [d*Math.cos(a),d*Math.sin(a),d*(r()-.5)*.12];};
 if(star){const r=rng(star.id+'geo');const temperature=3000+r()*6500;star.position=[0,0,0];star.stellar={temperature,classification:temperature<3900?'M':temperature<5200?'K':temperature<6000?'G':temperature<7500?'F':'A',luminosity:(star.physics.radius/695700)**2*(temperature/5772)**4};let orbit=.15;
 for(const p of star.children){const q=rng(p.id+'geo');orbit*=1.6+q()*.8;p.position=position(q,orbit);p.orbit={radius:distance(p.position,star.position),periodDays:2*Math.PI*Math.sqrt((distance(p.position,star.position)*AU*1000)**3/(6.67430e-11*star.physics.mass))/86400};p.temperature=278*star.stellar.luminosity**.25/Math.sqrt(p.orbit.radius);const gas=p.type==='Gigante gassoso';p.atmosphere=gas?{composition:'Idrogeno / elio',pressure:null}:q()<.55?{composition:['Azoto / CO₂','CO₂','Azoto / ossigeno'][Math.floor(q()*3)],pressure:.01+q()*5}:null;}}
 const belt=s.objects.find(o=>o.type==='Cintura di asteroidi');
 if(belt){const r=rng(belt.id+'geo');const outer=star?Math.max(...star.children.map(p=>p.orbit.radius),.5):1;const radius=outer*1.5+r();belt.region={radius,width:radius*.2};belt.position=position(r,radius);for(const a of belt.children){const q=rng(a.id+'geo');a.position=star?position(q,radius*(.9+q()*.2)):belt.position.map(v=>v+(q()-.5)*radius*.2);a.temperature=star?278*star.stellar.luminosity**.25/Math.sqrt(distance(a.position,star.position)):30;}}
 const wrecks=s.objects.filter(o=>o.type==='Relitto');const warCenter=wrecks.length?position(rng(s.dna+'war'),2):null;
 for(const o of s.objects){if(o.position)continue;if(o.eventId){const center=position(rng(o.eventId+'center'),2+rng(o.eventId+'radius')()*5),q=rng(o.id+'offset');o.position=center.map(v=>v+(q()-.5)*.12);continue;}const r=rng(o.id+'geo');o.position=o.type==='Relitto'?warCenter.map(v=>v+(r()-.5)*.08):o.type==='Stazione spaziale'&&belt?belt.position.map(v=>v+(r()-.5)*.02):position(r,.5+r()*8);}
 return s;
}
