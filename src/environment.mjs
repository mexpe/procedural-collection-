import {rng} from './universe.mjs?v=043';
export const AXES=['radiation','energy','metallicity','chemistry'];
export const LABELS=['Radiazioni','Energia','Metallicità','Chimica'];
const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
export function environment(key,parent){const r=rng(JSON.stringify([key,'environment-v1']));return Object.fromEntries(AXES.map(k=>[k,parent?clamp(parent[k]+r()*30-15):Math.floor(r()*101)]));}
export const FAMILIES=[
 {name:'Ferrite',elements:['Fe','O'],ranges:[[0,100],[0,100],[30,100],[0,100]],hardness:[35,70],energy:[0,25]},
 {name:'Silicite',elements:['Si','O'],ranges:[[0,80],[0,70],[0,100],[20,100]],hardness:[40,75],energy:[5,30]},
 {name:'Carbosite',elements:['C','Si'],ranges:[[0,100],[0,100],[0,100],[25,100]],hardness:[60,90],energy:[5,35]},
 {name:'Vexite',elements:['Vx','Si'],ranges:[[65,100],[40,90],[20,80],[0,100]],hardness:[70,95],energy:[60,90]},
 {name:'Nyrite',elements:['Ny','Fe'],ranges:[[20,70],[75,100],[0,50],[50,100]],hardness:[45,75],energy:[65,95]}
];
export function compatible(f,env){return AXES.every((k,i)=>env[k]>=f.ranges[i][0]&&env[k]<=f.ranges[i][1]);}
export function eligible(env,ancestors=[]){return FAMILIES.filter(f=>[...ancestors,env].every(e=>compatible(f,e)));}
export function property(range,value){return Math.round(range[0]+(range[1]-range[0])*value/100);}

 // Smooth deterministic value noise on a shared 3D lattice; independent field per axis.
export function regionalEnvironment(seed,x,y,z){
 const coords=[x,y,z],smooth=t=>t*t*(3-2*t);
 function noise(axis,scale){
  const base=coords.map(v=>Math.floor(v/scale)),t=coords.map((v,i)=>smooth(v/scale-base[i]));let sum=0;
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){
   const bits=[a,b,c],weight=bits.reduce((w,v,i)=>w*(v?t[i]:1-t[i]),1);
   sum+=weight*rng(JSON.stringify([String(seed),'regional-v1',axis,scale,...base.map((v,i)=>v+bits[i])]))()*100;
  }return sum;
 }
 return Object.fromEntries(AXES.map(k=>[k,clamp(.8*noise(k,12)+.2*noise(k,4))]));
}
