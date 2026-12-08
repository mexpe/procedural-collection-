export const VERSION = 1;
export function rng(key) {
  let h=2166136261;
  for(const c of String(key)) h=Math.imul(h^c.codePointAt(0),16777619);
  return ()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};
}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
export function mineral(dna,env){
 const r=rng(dna), family=pick(r,['Vexite','Ferrite','Silicite']);
 return {dna,family,origin:{...env},purity:clamp(35+r()*50-env.dust*0.2),hardness:clamp(30+r()*40+env.gravity*0.3),energy:clamp(r()*30+env.radiation*0.7),stability:clamp(95-r()*20-env.radiation*0.5),hue:Math.round((r()*90+env.radiation*2)%360)};
}
export function sector(seed,x,y,z){
 if(![x,y,z].every(Number.isSafeInteger)) throw new Error('Coordinate intere richieste');
 const dna=JSON.stringify([VERSION,String(seed),x,y,z]),r=rng(dna);
 const env={gravity:Math.round(r()*100),radiation:Math.round(r()*100),dust:Math.round(r()*100)};
 const objects=[]; const add=(type,extra={})=>{const id=JSON.stringify([dna,objects.length]);objects.push({id,type,...extra});};
 const star=r()<0.65, belt=r()<0.65, anomaly=r()<0.22, industry=r()<0.35, war=r()<0.18;
 if(star){add('Stella');for(let i=0,n=1+Math.floor(r()*5);i<n;i++)add('Pianeta');}
 if(belt){add('Cintura di asteroidi');for(let i=0,n=1+Math.floor(r()*4);i<n;i++)add('Minerale',{material:mineral(JSON.stringify([dna,'ore',i]),env)});}
 if(industry)add('Stazione spaziale',{state:war?'danneggiata':'integra'});
 if(anomaly)add('Anomalia energetica');
 if(war){for(let i=0,n=1+Math.floor(r()*3);i<n;i++){const originDNA=JSON.stringify([dna,'ship',i]);add('Relitto',{originDNA,state:{integrity:Math.floor(r()*25),cause:'guerra pregressa'},material:mineral(JSON.stringify([originDNA,'alloy']),{gravity:20,radiation:10,dust:0})});}}
 return {version:VERSION,dna,coordinates:[x,y,z],env,history:war?'Conflitto pregresso':industry?'Attività industriale':'Nessuna storia nota',objects};
}
