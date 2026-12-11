import {stellarMap} from './stellar-map.mjs?v=044';
import {pilotMap} from './pilot-map.mjs?v=043';
import {startPilot,travel,travelCost,scanContacts,scanPilot} from './navigation.mjs?v=043';
import {starterShip,entitySVG} from './entities.mjs?v=043';
import {AXES,LABELS,eligible} from './environment.mjs?v=043';
import {ELEMENTS} from './materials.mjs?v=043';
import {sector} from './universe.mjs?v=043';
import {mapView} from './map.mjs?v=043';
import {distance} from './geography.mjs?v=043';
import {mineralSVG} from './svg.mjs?v=043';
const $=id=>document.getElementById(id);
let current,stack=[];
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
function render(){const out=$('out');out.replaceChildren();const host=stack.at(-1);out.append(el('p','Settore '+current.coordinates.join(' / ')+' | '+AXES.map((k,i)=>LABELS[i]+' '+current.env[k]).join(' · ')));
 const nav=el('p');const home=el('button','Settore');home.onclick=()=>{stack=[];render();};nav.append(home);stack.forEach((o,i)=>{const b=el('button',o.name);b.onclick=()=>{stack=stack.slice(0,i+1);render();};nav.append(b);});out.append(nav);if(!host){out.append(el('p','Minerali compatibili: '+(eligible(current.env).map(f=>f.name).join(', ')||'Nessuno')));out.append(mapView(current,path=>{stack=path;render();}),el('small','Proiezione XY · simboli non in scala · seleziona un oggetto sulla mappa o nella lista.'));}
 if(host){out.append(el('h2',host.name));if(host.env&&['Stella','Gigante gassoso','Pianeta roccioso','Cintura di asteroidi','Asteroide','Luna','Nebulosa','Cometa'].includes(host.type))out.append(el('p',AXES.map((k,i)=>LABELS[i]+' '+host.env[k]).join(' · ')),el('p','Minerali compatibili: '+(eligible(host.env,[current.env,...stack.slice(0,-1).map(o=>o.env).filter(Boolean)]).map(f=>f.name).join(', ')||'Nessuno')));if(host.position)out.append(el('p','Posizione locale (UA): '+host.position.map(v=>v.toFixed(3)).join(' / ')+' · Distanza dal centro: '+distance(host.position,[0,0,0]).toFixed(3)+' UA'));if(host.stellar)out.append(el('p','Classe '+host.stellar.classification+' · Temperatura stellare '+Math.round(host.stellar.temperature)+' K · Luminosità '+host.stellar.luminosity.toFixed(2)+' L☉'));if(host.orbit)out.append(el('p','Orbita: '+host.orbit.radius.toFixed(3)+' UA · Periodo '+host.orbit.periodDays.toFixed(1)+' giorni'));if(host.temperature!=null)out.append(el('p','Temperatura stimata: '+Math.round(host.temperature)+' K'));if('atmosphere' in host)out.append(el('p',host.atmosphere?'Atmosfera: '+host.atmosphere.composition+(host.atmosphere.pressure==null?' · pressione variabile':' · '+host.atmosphere.pressure.toFixed(2)+' bar'):'Nessuna atmosfera significativa'));if(host.physics){const p=host.physics;out.append(el('p','Raggio: '+p.radius.toPrecision(3)+' km · Massa: '+p.mass.toExponential(2)+' kg · Densità: '+Math.round(p.density)+' kg/m³ · Gravità superficiale: '+p.gravity.toPrecision(3)+' m/s²'));}if(host.entity){const e=host.entity,art=el('div');art.innerHTML=entitySVG(e,host.type);out.append(art,el('h3','Componenti installati'));for(const m of e.modules){const d=el('details');d.append(el('summary',m.name+' · '+m.integrity+'%'),el('p','Capacità nominale: '+m.capacity),el('p','Materiale: '+m.material.family+' · '+m.material.composition.map(c=>c.symbol+' '+c.percent+'%').join(', ')));out.append(d);}}if(host.clue)out.append(el('p','Osservazione: '+host.clue));if(host.state)out.append(el('p',typeof host.state==='string'?host.state:'Integrità '+host.state.integrity+'%'+(host.state.cause?' · '+host.state.cause:'')));
 if(host.material){const m=host.material;out.append(el('p','Luogo del ritrovamento: '+(stack.at(-2)?.name??'Sconosciuto')));const image=el('div');if(host.type!=='Riserva di gas')image.innerHTML=mineralSVG(m);out.append(image,el('p',m.family+' · Quantità stimata: '+host.quantity+' kg'),el('p','Purezza '+m.purity+'% · Durezza '+m.hardness+' · Energia '+m.energy+' · Stabilità '+m.stability));out.append(el('p','Categoria: '+({mineral:'Minerale naturale',gas:'Gas',alloy:'Lega',electronic:'Composito elettronico',refined:'Raffinato'}[m.kind])),el('h3','Composizione'));for(const c of m.composition)out.append(el('p',ELEMENTS[c.symbol].name+' ('+c.symbol+') — '+c.percent+'%'));out.append(el('p','Densità indicativa: '+m.density.toPrecision(3)+' kg/m³ · Conducibilità '+m.conductivity+'/100 · Resistenza termica '+m.thermalResistance+'/100'));if(host.condition)out.append(el('p','Integrità '+host.condition.integrity+'% · Contaminazione '+host.condition.contamination+'%'));if(host.depth!=null)out.append(el('p','Profondità: '+host.depth+' m'));const d=el('details');d.append(el('summary','Dati tecnici'),el('p',JSON.stringify(m.genome)),el('p',m.dna));out.append(d);}}
 const children=host?host.children:current.objects;if(!children.length&&!host?.material)out.append(el('p','Nessun altro oggetto rilevato.'));
 for(const o of children){const a=el('article'),b=el('button',o.name+' →');b.style.width='100%';b.style.textAlign='left';b.onclick=()=>{stack.push(o);render();};a.append(b,el('small',o.type));out.append(a);}
}
function preview(){const out=$('out');out.replaceChildren(el('h2','Navicelle iniziali — confronto'));for(let i=0;i<3;i++){const e=starterShip(JSON.stringify([$('seed').value,'preview',i])),a=el('article'),v=el('div');v.innerHTML=entitySVG(e);a.append(v,el('p',Object.entries(e.stats).map(([k,v])=>k+': '+v).join(' · ')));out.append(a);}}$('preview').onclick=preview;
function scan(){try{current=sector($('seed').value,...['x','y','z'].map(k=>Number($(k).value)));stack=[];render();}catch(e){$('out').textContent=e.message;}}
$('nav').addEventListener('submit',e=>{e.preventDefault();scan();});$('next').addEventListener('click',()=>{for(const k of ['x','y','z'])$(k).value=Math.floor(Math.random()*2001)-1000;scan();});scan();
let pilot=null, pilotMode=false;
const pilotId=()=>{try{let id=localStorage.getItem('pc-pilot-id');if(!id){id=crypto.randomUUID();localStorage.setItem('pc-pilot-id',id);}return id;}catch{return String(Math.random());}};
let selectedContact=null;
function renderPilot(message=''){
 const out=$('out');out.replaceChildren(el('h2','Navigazione'),el('p','Settore '+pilot.coordinates.join(' / ')+' · Posizione UA '+pilot.position.map(v=>v.toFixed(2)).join(' / ')),el('p','Carburante '+pilot.fuel+' / '+pilot.ship.stats.fuel+' · Crediti '+pilot.credits));
 if(message)out.append(el('p',message));
 const ambient=sector(pilot.seed,...pilot.coordinates).env;out.append(el('p','Ambiente del settore: '+AXES.map((k,i)=>LABELS[i]+' '+ambient[k]).join(' · ')));
 const button=(name,fn)=>{const b=el('button',name);b.type='button';b.onclick=fn;out.append(b);return b;};
 button('Mappa stellare 3D',()=>renderStellar());
 const contacts=scanContacts(pilot).filter(c=>pilot.known.includes(c.id));
 if(!contacts.some(c=>c.id===selectedContact))selectedContact=null;
 const select=id=>{selectedContact=id;renderPilot();};
 out.append(pilotMap(pilot,contacts,selectedContact,select),el('small','Proiezione XY · simboli non in scala · seleziona un contatto.'));
 button('Scansiona spazio locale',()=>{pilot=scanPilot(pilot);renderPilot('Scansione completata');});
 out.append(el('h3','Contatti rilevati'));
 if(!contacts.length)out.append(el('p','Nessun contatto rilevato.'));
 for(const c of contacts){const b=button(c.name+' · '+c.distance.toFixed(2)+' UA',()=>select(c.id));b.setAttribute('aria-pressed',String(c.id===selectedContact));}
 const target=contacts.find(c=>c.id===selectedContact);
 if(target){const cost=travelCost(pilot,pilot.coordinates,target.position);out.append(el('h3','Destinazione: '+target.name),el('p','Consumo previsto: '+cost+' carburante'));const b=button(cost===0?'Destinazione raggiunta':'Raggiungi destinazione',()=>{try{pilot=travel(pilot,pilot.coordinates,target.position);renderPilot('Arrivato: '+target.name);}catch(e){renderPilot(e.message);}});b.disabled=cost===0||cost>pilot.fuel;if(cost>pilot.fuel)out.append(el('p','Carburante insufficiente'));}
 out.append(el('h3','Salto verso settore adiacente'));for(let i=0;i<3;i++)for(const d of [-1,1]){const target=pilot.coordinates.map((v,j)=>v+(j===i?d:0));button(['X','Y','Z'][i]+(d>0?'+':'−')+' · '+travelCost(pilot,target)+' carburante',()=>{try{pilot=travel(pilot,target);selectedContact=null;renderPilot('Salto completato');}catch(e){renderPilot(e.message);}});}
 const details=el('details'),art=el('div');art.innerHTML=entitySVG(pilot.ship);details.append(el('summary','Visualizza navicella'),art);out.append(details);
 button('Torna alla consultazione',()=>{pilotMode=false;scan();});
}
$('pilot').onclick=()=>{if(!pilot)pilot=startPilot($('seed').value,pilotId());pilotMode=true;renderPilot();};

const stellarView={layer:'neutral'};
function renderStellar(message=''){const out=$('out');out.replaceChildren(el('h2','Navigazione stellare'),el('p','Settore '+pilot.coordinates.join(' / ')+' · Carburante '+pilot.fuel+' / '+pilot.ship.stats.fuel));if(message)out.append(el('p',message));out.append(stellarMap(pilot,target=>{try{pilot=travel(pilot,target);selectedContact=null;renderStellar('Salto completato');}catch(e){renderStellar(e.message);}},()=>renderPilot(),stellarView));}
