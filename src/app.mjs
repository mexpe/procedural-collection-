import {sector} from './universe.mjs';
import {mineralSVG} from './svg.mjs';
const $=id=>document.getElementById(id);
let current,stack=[];
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
function render(){const out=$('out');out.replaceChildren();const host=stack.at(-1);out.append(el('p','Settore '+current.coordinates.join(' / ')+' — '+current.history+' | Radiazioni '+current.env.radiation+' · Polveri '+current.env.dust));
 const nav=el('p');const home=el('button','Settore');home.onclick=()=>{stack=[];render();};nav.append(home);stack.forEach((o,i)=>{const b=el('button',o.name);b.onclick=()=>{stack=stack.slice(0,i+1);render();};nav.append(b);});out.append(nav);
 if(host){out.append(el('h2',host.name));if(host.physics){const p=host.physics;out.append(el('p','Raggio: '+p.radius.toPrecision(3)+' km · Massa: '+p.mass.toExponential(2)+' kg · Densità: '+Math.round(p.density)+' kg/m³ · Gravità superficiale: '+p.gravity.toPrecision(3)+' m/s²'));}if(host.state)out.append(el('p',typeof host.state==='string'?host.state:'Integrità '+host.state.integrity+'% · '+host.state.cause));
 if(host.material){const m=host.material;out.append(el('p','Origine: '+(stack.at(-2)?.name??'Sconosciuta')));const image=el('div');if(host.type!=='Riserva di gas')image.innerHTML=mineralSVG(m);out.append(image,el('p',m.family+' · Quantità stimata: '+host.quantity+' kg'),el('p','Purezza '+m.purity+'% · Durezza '+m.hardness+' · Energia '+m.energy+' · Stabilità '+m.stability));if(host.depth!=null)out.append(el('p','Profondità: '+host.depth+' m'));const d=el('details');d.append(el('summary','Dati tecnici'),el('p',m.dna));out.append(d);}}
 const children=host?host.children:current.objects;if(!children.length&&!host?.material)out.append(el('p','Nessun altro oggetto rilevato.'));
 for(const o of children){const a=el('article'),b=el('button',o.name+' →');b.style.width='100%';b.style.textAlign='left';b.onclick=()=>{stack.push(o);render();};a.append(b,el('small',o.type));out.append(a);}
}
function scan(){try{current=sector($('seed').value,...['x','y','z'].map(k=>Number($(k).value)));stack=[];render();}catch(e){$('out').textContent=e.message;}}
$('nav').addEventListener('submit',e=>{e.preventDefault();scan();});$('next').addEventListener('click',()=>{for(const k of ['x','y','z'])$(k).value=Math.floor(Math.random()*2001)-1000;scan();});scan();