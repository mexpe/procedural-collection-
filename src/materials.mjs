import {eligible,property,AXES} from './environment.mjs?v=021b';
import {rng} from './universe.mjs?v=021b';
export const ELEMENTS=Object.freeze({
 H:{name:'Idrogeno',density:.09,hardness:0,conductivity:5,thermal:5,energy:65},
 He:{name:'Elio',density:.18,hardness:0,conductivity:2,thermal:10,energy:35},
 Fe:{name:'Ferro',density:7870,hardness:65,conductivity:65,thermal:70,energy:5},
 Si:{name:'Silicio',density:2330,hardness:70,conductivity:30,thermal:65,energy:10},
 C:{name:'Carbonio',density:2200,hardness:85,conductivity:35,thermal:85,energy:10},
 O:{name:'Ossigeno',density:1.43,hardness:0,conductivity:0,thermal:5,energy:15},
 Ti:{name:'Titanio',density:4500,hardness:80,conductivity:40,thermal:90,energy:5},
 Vx:{name:'Vexio (immaginario)',density:5400,hardness:90,conductivity:75,thermal:85,energy:95},
 Ny:{name:'Nyrio (immaginario)',density:3200,hardness:55,conductivity:95,thermal:45,energy:80}
});
const recipes={mineral:[['Fe','O'],['Si','O'],['C','Si'],['Vx','Si'],['Ny','Fe']],gas:[['H','He'],['He','H']],alloy:[['Fe','Ti'],['Ti','C'],['Fe','Vx']],electronic:[['Si','C'],['Si','Ny']],refined:[['Fe'],['Vx'],['C']]};
const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
export function createMaterial(key,context,kind='mineral',ancestors=[]){
 const r=rng(JSON.stringify([key,'material-v1'])),rad=context.radiation??0,temp=context.temperature??200;
 const local=Object.fromEntries(AXES.map(k=>[k,context[k]??50]));const families=kind==='mineral'?eligible(local,ancestors):[];if(kind==='mineral'&&!families.length)return null;const chosen=kind==='mineral'?families[Math.floor(r()*families.length)]:null;const pool=chosen?[chosen.elements]:recipes[kind];
 const elements=pool[Math.floor(r()*pool.length)],primary=elements.length===1?100:60+Math.floor(r()*36);
 const composition=elements.map((symbol,i)=>({symbol,percent:i===0?primary:100-primary}));
 const avg=k=>composition.reduce((a,c)=>a+ELEMENTS[c.symbol][k]*c.percent/100,0);
 let purity=clamp(55+r()*35-(context.dust??0)*.2+(kind==='mineral'||kind==='gas'?0:15));
 let hardness=kind==='gas'?0:clamp(avg('hardness')*(.7+purity*.003)+Math.min(15,(context.gravity??0)*.4));
 let energy=clamp(avg('energy')*.6+rad*.35+r()*10);
 let stability=clamp(95-r()*15-rad*.35-Math.max(0,temp-500)*.015);
 if(chosen){purity=property([40,98],local.chemistry);hardness=property(chosen.hardness,local.metallicity);energy=property(chosen.energy,local.energy);stability=property([30,90],100-local.radiation);}
 const family=kind==='gas'?ELEMENTS[elements[0]].name+' / '+ELEMENTS[elements[1]].name:kind==='mineral'?({Fe:'Ferrite',Si:'Silicite',C:'Carbosite',Vx:'Vexite',Ny:'Nyrite'}[elements[0]]):({alloy:'Lega',electronic:'Composito elettronico',refined:'Materiale raffinato'}[kind]+' '+elements.join('-'));
 return {dna:key,genome:{version:2,kind,composition,purity,structure:kind==='gas'?'gassosa':kind==='mineral'?'cristallina':'lavorata'},family,kind,composition,origin:{...context},purity,hardness,energy,stability,density:kind==='gas'?1/(composition.reduce((a,c)=>a+c.percent/100/ELEMENTS[c.symbol].density,0)):Math.round(avg('density')),conductivity:chosen?property([Math.round(avg('conductivity')*.6),Math.round(avg('conductivity'))],local.energy):clamp(avg('conductivity')*purity/100),thermalResistance:chosen?property([Math.round(avg('thermal')*.7),Math.round(avg('thermal'))],local.radiation):clamp(avg('thermal')),hue:Math.round((r()*90+rad*2)%360)};
}
export function populateMaterials(s){
 function visit(o,parent,ancestors){if(o.material){const old=o.material,kind=o.type==='Riserva di gas'?'gas':o.type==='Giacimento'?'mineral':o.name==='Corazza'?'alloy':o.name==='Componenti'?'electronic':'refined';
 const natural=kind==='mineral'||kind==='gas';
 const context={...(natural?parent.env:{radiation:10,energy:50,metallicity:50,chemistry:50}),hostId:parent.id,hostType:parent.type,formation:natural?'naturale':'industriale'};
 o.material=createMaterial(old.dna,context,kind,ancestors.slice(0,-1));if(!o.material)return false;if(natural)o.name=o.material.family;
 if(!natural)o.condition={integrity:parent.state?.integrity??100,contamination:Math.round((100-(parent.state?.integrity??100))*.4)};
 }o.children=o.children.filter(c=>visit(c,o,o.env?[...ancestors,o.env]:ancestors));return true;}
 s.objects=s.objects.filter(o=>visit(o,null,[s.env]));return s;
}
