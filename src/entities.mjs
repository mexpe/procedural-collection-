import {rng} from './universe.mjs?v=030';
import {createMaterial} from './materials.mjs?v=030';
export const STARTER=Object.freeze({hull:100,shield:50,fuel:100,cargo:20,engine:10,mining:5,weapon:5,scanner:10});
const layouts={
 'Navicella':['Scafo','Scudo','Serbatoio','Stiva','Propulsore','Estrattore','Armamento','Scanner'],
 'Relitto':['Scafo','Scudo','Serbatoio','Stiva','Propulsore','Estrattore','Armamento','Scanner'],
 'Stazione spaziale':['Scafo','Reattore','Stiva','Scanner','Attracco'],
 'Container':['Scafo','Stiva'],'Sonda':['Scafo','Reattore','Scanner','Propulsore'],
 'Satellite artificiale':['Scafo','Reattore','Scanner'],'Rovina artificiale':['Scafo','Archivio'],'Artefatto':['Scafo','Nucleo']
};
const keys={'Scafo':'hull','Scudo':'shield','Serbatoio':'fuel','Stiva':'cargo','Propulsore':'engine','Estrattore':'mining','Armamento':'weapon','Scanner':'scanner'};
export function createEntity(id,type,integrity=100,starter=false){
 const aestheticDNA=JSON.stringify([id,'visual-v1']),functionalDNA=JSON.stringify([starter?'starter':id,type,'functional-v1']),r=rng(functionalDNA),a=rng(aestheticDNA);
 const modules=(layouts[type]??[]).map((name,i)=>{const key=keys[name],capacity=starter?STARTER[key]:Math.round((STARTER[key]??30)*(.7+r()*.8));const material=createMaterial(JSON.stringify([functionalDNA,i]),{formation:'industriale'},['Scafo','Stiva','Serbatoio'].includes(name)?'alloy':'electronic');return {id:JSON.stringify([id,'module',i]),name,key:key??name,capacity,integrity:starter?100:Math.max(0,Math.min(100,integrity+Math.round(r()*20-10))),material};});
 return {version:1,aestheticDNA,functionalDNA,visual:{hue:Math.floor(a()*360),shape:Math.floor(a()*4),width:28+a()*25,length:55+a()*35,detail:Math.floor(a()*4)},modules,stats:Object.fromEntries(modules.map(m=>[m.key,m.capacity])),integrity};
}
export function starterShip(id){return createEntity(id,'Navicella',100,true);}
export function populateEntities(s){function visit(o){if(layouts[o.type])o.entity=createEntity(o.originDNA??o.id,o.type,o.state?.integrity??100);o.children.forEach(visit);}s.objects.forEach(visit);return s;}
export function entitySVG(e,type='Navicella'){
 const {hue,shape,width:w,length:l,detail}=e.visual,c='hsl('+hue+' 35% 48%)',light='hsl('+hue+' 45% 72%)',dark='hsl('+hue+' 30% 23%)';
 const poly=(points,fill)=>'<polygon points="'+points+'" fill="'+fill+'" stroke="'+light+'" stroke-width="1.2"/>';
 let body='';
 if(type==='Stazione spaziale'||type==='Satellite artificiale'){body='<circle r="'+w+'" fill="'+dark+'" stroke="'+light+'" stroke-width="9"/><rect x="-85" y="-8" width="170" height="16" fill="'+c+'"/><rect x="-15" y="-58" width="30" height="116" rx="8" fill="'+c+'"/>';for(const x of [-77,77])body+='<rect x="'+(x-18)+'" y="-30" width="36" height="60" fill="#284c70" stroke="'+light+'"/>'; }
 else if(type==='Container'){body='<rect x="'+(-w)+'" y="-40" width="'+(w*2)+'" height="80" rx="5" fill="'+c+'" stroke="'+light+'"/>';for(let i=-30;i<=30;i+=12)body+='<path d="M'+(-w)+' '+i+'H'+w+'" stroke="'+dark+'" stroke-width="3"/>';}
 else if(type==='Artefatto'||type==='Rovina artificiale'){body=poly('0,-65 '+w+',-20 '+w+',35 0,65 '+(-w)+',35 '+(-w)+',-20',dark)+poly('0,-48 20,0 0,48 -20,0',c)+'<circle r="9" fill="'+light+'"/>';}
 else {body=poly('0,'+(-l)+' '+w+','+(-15+shape*8)+' '+(w*.8)+',45 0,30 '+(-w*.8)+',45 '+(-w)+','+(-15+shape*8),c)+poly('0,'+(-l)+' 15,-15 12,40 -12,40 -15,-15',dark)+poly('0,-42 9,-18 0,-10 -9,-18','#80d7ed');for(const x of [-w*.55,w*.55])body+='<rect x="'+(x-7)+'" y="25" width="14" height="28" rx="3" fill="'+dark+'" stroke="'+light+'"/>';}
 for(let i=0;i<=detail;i++)body+='<path d="M-12 '+(8+i*8)+'H12" stroke="'+light+'" opacity=".65"/>';
 if(e.integrity<70){const r=rng(e.aestheticDNA+'damage');for(let i=0;i<Math.ceil((100-e.integrity)/20);i++){const x=(r()-.5)*w,y=(r()-.5)*70;body+='<path d="M'+x+' '+y+'l8 5 -4 9" fill="none" stroke="#e9a47d" stroke-width="2"/>';}}
 return '<svg viewBox="0 0 240 220" width="100%" style="max-width:360px" role="img" aria-label="Entità procedurale"><rect width="240" height="220" rx="8" fill="#080f1b"/><g transform="translate(120 110)">'+body+'</g></svg>';
}
