export function pilotMap(pilot,contacts,selected,onSelect){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const add=(tag,attrs,parent=svg)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e;};
 svg.setAttribute('viewBox','0 0 360 340');svg.setAttribute('width','100%');svg.setAttribute('aria-label','Mappa locale di navigazione');
 const scale=140/Math.max(5,...contacts.flatMap(c=>[Math.abs(c.position[0]),Math.abs(c.position[1])]),Math.abs(pilot.position[0]),Math.abs(pilot.position[1]));
 const xy=p=>[180+p[0]*scale,170-p[1]*scale], [px,py]=xy(pilot.position);
 add('rect',{width:360,height:340,rx:10,fill:'#080f1b'});
 for(let i=0;i<100;i++)add('circle',{cx:i*137.31%360,cy:i*91.17%340,r:i%11===0?.9:.35,fill:'#b9d1e5',opacity:.5});
 for(const r of [1,3,5])add('circle',{cx:180,cy:170,r:r*scale,fill:'none',stroke:'#304658','stroke-dasharray':'3 5'});
 const target=contacts.find(c=>c.id===selected);if(target){const [x,y]=xy(target.position);add('line',{x1:px,y1:py,x2:x,y2:y,stroke:'#70d9ce','stroke-dasharray':'5 5'});}
 for(const c of contacts){const [x,y]=xy(c.position),g=add('g',{transform:'translate('+x+' '+y+')',tabindex:0,role:'button','aria-label':c.name,style:'cursor:pointer'});add('circle',{r:16,fill:'transparent'},g);const star=c.type==='Stella',planet=/Pianeta|Gigante|Luna/.test(c.type);if(star||planet)add('circle',{r:star?10:7,fill:star?'#ffcf76':'#729db7'},g);else add('path',{d:'M0 -7L7 0 0 7 -7 0Z',fill:'#b49acb',stroke:'#e0d1ef'},g);if(c.id===selected)add('circle',{r:13,fill:'none',stroke:'#70d9ce','stroke-width':2},g);const t=add('text',{y:23,'text-anchor':'middle','font-size':9,fill:'#c0d0db','pointer-events':'none'},g);t.textContent=c.name;g.addEventListener('click',()=>onSelect(c.id));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(c.id);}});}
 const g=add('g',{transform:'translate('+px+' '+py+')','pointer-events':'none'});add('circle',{r:17,fill:'none',stroke:'#70d9ce','stroke-dasharray':'3 2'},g);add('path',{d:'M0 -25L8 -10 0 -14 -8 -10Z',fill:'#70d9ce',stroke:'#d5fff9'},g);const t=add('text',{y:-29,'text-anchor':'middle','font-size':10,fill:'#70d9ce'},g);t.textContent='TU';
 return svg;
}
