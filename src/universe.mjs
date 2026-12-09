import {environment} from './environment.mjs?v=021b';
import {populateMaterials} from './materials.mjs?v=021b';
import {geography} from './geography.mjs?v=021b';
export const VERSION=3;
export function rng(key){let h=2166136261;for(const c of String(key))h=Math.imul(h^c.codePointAt(0),16777619);return()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)],clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
export function mineral(dna,env){const r=rng(dna);return {dna,family:pick(r,['Vexite','Ferrite','Silicite']),origin:{...env},purity:clamp(35+r()*50-env.dust*.2),hardness:clamp(30+r()*40+Math.min(100,env.gravity*10)*.3),energy:clamp(r()*30+env.radiation*.7),stability:clamp(95-r()*20-env.radiation*.5),hue:Math.round((r()*90+env.radiation*2)%360)};}
export function sector(seed,x,y,z){
 if(![x,y,z].every(Number.isSafeInteger))throw Error('Coordinate intere richieste');
 const dna=JSON.stringify([VERSION,String(seed),x,y,z]),r=rng(dna),env=environment(dna),objects=[];
 function add(parent,type,name,extra={}){const list=parent?parent.children:objects,id=JSON.stringify([parent?parent.id:dna,list.length]);const o={id,type,name,children:[],...(['Stella','Gigante gassoso','Pianeta roccioso','Cintura di asteroidi','Asteroide','Luna','Nebulosa','Cometa'].includes(type)?{env:environment(id,parent?.env??env)}:{}),...extra};list.push(o);return o;}
 function body(parent,type,name,radius,density){const mass=4/3*Math.PI*(radius*1000)**3*density,gravity=6.67430e-11*mass/(radius*1000)**2;return add(parent,type,name,{physics:{radius,mass,density,gravity}});}
 function deposit(host,i,gas=false){const context={...host.env,gravity:host.physics.gravity,hostId:host.id,dust:0};const m=mineral(JSON.stringify([host.id,'deposit',i]),context);if(gas){m.family=pick(r,['Idrogeno','Elio']);}add(host,gas?'Riserva di gas':'Giacimento',m.family,{material:m,quantity:Math.round(100+r()*100000),depth:gas?null:Math.round(r()*500)});}
 const star=r()<.65,belt=r()<.65,anomaly=r()<.22,industry=r()<.35,war=r()<.18;
 if(star){const s=body(null,'Stella','Stella principale',300000+r()*900000,500+r()*1500);for(let i=0,n=1+Math.floor(r()*5);i<n;i++){const gas=r()<.3,p=body(s,gas?'Gigante gassoso':'Pianeta roccioso','Pianeta '+(i+1),gas?20000+r()*60000:1000+r()*9000,gas?500+r()*1500:2500+r()*5000);for(let j=0,k=1+Math.floor(r()*3);j<k;j++)deposit(p,j,gas);}}
 if(belt){const b=add(null,'Cintura di asteroidi','Cintura di asteroidi');for(let i=0,n=2+Math.floor(r()*5);i<n;i++){const a=body(b,'Asteroide','Asteroide '+(i+1),.1+r()*40,1500+r()*5000);for(let j=0,k=1+Math.floor(r()*3);j<k;j++)deposit(a,j);}}
 if(industry)add(null,'Stazione spaziale','Stazione industriale',{state:war?'danneggiata':'integra'});
 if(anomaly)add(null,'Anomalia energetica','Anomalia sconosciuta');
 if(war){for(let i=0,n=1+Math.floor(r()*3);i<n;i++){const originDNA=JSON.stringify([dna,'ship',i]),w=add(null,'Relitto','Relitto '+(i+1),{originDNA,state:{integrity:Math.floor(r()*25),cause:'guerra pregressa'}});for(const name of ['Corazza','Componenti','Stiva']){const m=mineral(JSON.stringify([originDNA,name]),{gravity:0,radiation:10,dust:0,hostId:w.id});m.family=name==='Corazza'?'Lega metallica':name==='Componenti'?'Materiale elettronico':'Materiale raffinato';add(w,'Materiale recuperabile',name,{material:m,quantity:Math.round(10+r()*1000)});}}}
 return populateMaterials(geography({version:VERSION,dna,coordinates:[x,y,z],env,history:war?'Conflitto pregresso':industry?'Attività industriale':'Nessuna storia nota',objects}));
}