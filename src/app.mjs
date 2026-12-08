import {sector} from './universe.mjs';
import {mineralSVG} from './svg.mjs';
const $=id=>document.getElementById(id);
function scan(){
 const out=$('out');out.replaceChildren();
 try{
 const s=sector($('seed').value,...['x','y','z'].map(k=>Number($(k).value)));
 const h=document.createElement('p');h.textContent='Settore '+s.coordinates.join(' / ')+' — '+s.history+' | Gravità '+s.env.gravity+' · Radiazioni '+s.env.radiation+' · Polveri '+s.env.dust;out.append(h);
 if(!s.objects.length)out.append('Spazio profondo: nessun oggetto rilevato.');
 for(const o of s.objects){const a=document.createElement('article');const title=document.createElement('strong');title.textContent=o.type;a.append(title);if(o.state){const p=document.createElement('p');p.textContent=JSON.stringify(o.state);a.append(p);}if(o.material){const m=o.material;const p=document.createElement('p');p.textContent=m.family+' · Purezza '+m.purity+'% · Durezza '+m.hardness+' · Energia '+m.energy+' · Stabilità '+m.stability;a.append(p);const image=document.createElement('span');image.innerHTML=mineralSVG(m);a.append(image);const d=document.createElement('small');d.textContent='DNA: '+m.dna;a.append(d);}out.append(a);}
 }catch(e){out.textContent=e.message;}
}
$('nav').addEventListener('submit',e=>{e.preventDefault();scan();});
$('next').addEventListener('click',()=>{for(const k of ['x','y','z'])$(k).value=Math.floor(Math.random()*2001)-1000;scan();});scan();
