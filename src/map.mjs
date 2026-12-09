import {distance} from './geography.mjs?v=021b';
export function mapView(sector,onSelect){
 const ns='http://www.w3.org/2000/svg',make=(tag,attrs={})=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
 const svg=make('svg',{viewBox:'0 0 360 340',width:'100%',role:'group','aria-label':'Mappa interattiva del settore'});svg.append(make('rect',{width:360,height:340,fill:'#080f1b',rx:8}));
 const entries=[];function visit(o,path){if(o.position)entries.push({o,path:[...path,o]});for(const c of o.children)visit(c,[...path,o]);}for(const o of sector.objects)visit(o,[]);
 const extent=Math.max(.1,...entries.map(({o})=>Math.max(Math.abs(o.position[0]),Math.abs(o.position[1]),o.region?o.region.radius*1.1:0))),scale=145/extent;
 const xy=p=>[180+p[0]*scale,170-p[1]*scale];
 for(const {o} of entries){if(o.orbit||o.region&&sector.objects.some(s=>s.type==='Stella'))svg.append(make('circle',{cx:180,cy:170,r:(o.orbit?.radius??o.region.radius)*scale,fill:'none',stroke:'#395166','stroke-dasharray':'3 4'}));}
 for(const {o,path} of entries){const [x,y]=xy(o.position),g=make('g',{tabindex:0,role:'button','aria-label':o.name,style:'cursor:pointer'});const color=o.type==='Stella'?'#ffcf70':o.type==='Anomalia energetica'?'#c298ee':o.type==='Stazione spaziale'?'#6de0d4':o.type==='Relitto'?'#db9a74':'#9cb9d0';g.append(make('circle',{cx:x,cy:y,r:12,fill:'transparent'}),make('circle',{cx:x,cy:y,r:o.type==='Stella'?8:o.type==='Asteroide'?3:5,fill:color}));const title=make('title');title.textContent=o.name;g.append(title);if(o.type!=='Asteroide'){const t=make('text',{x:x+7,y:y-7,fill:color,'font-size':9});t.textContent=o.name;g.append(t);}g.addEventListener('click',()=>onSelect(path));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(path);}});svg.append(g);}
 return svg;
}
