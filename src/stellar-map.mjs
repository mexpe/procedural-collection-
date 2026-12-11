import {regionalEnvironment,AXES,LABELS,eligible} from './environment.mjs?v=043';
import {travelCost} from './navigation.mjs?v=043';
export function stellarMap(pilot,onTravel,onBack,view={layer:'neutral'}){
 const root=document.createElement('section'), make=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 const canvas=make('canvas');canvas.style.cssText='width:100%;height:360px;display:block;touch-action:none;background:#080f1b;border-radius:8px';canvas.setAttribute('aria-label','Mappa stellare 3D ruotabile');
 const ctx=canvas.getContext('2d'),info=make('p'),jump=make('button','Effettua salto'),zoom=make('input'),reset=make('button','Centra'),back=make('button','Mappa locale'),select=make('select');
 zoom.type='range';zoom.min=.6;zoom.max=1.5;zoom.step=.05;zoom.value=1;zoom.style.width='140px';zoom.setAttribute('aria-label','Zoom');select.setAttribute('aria-label','Settore destinazione');
 const colors=['#ed6979','#e9bc5e','#679ee8','#59c9a0'],filters=make('div'),legend=make('div'),ambient=make('p'),buttons=[];
 let layer=AXES.includes(view.layer)?view.layer:'neutral';
 for(const [i,key] of ['neutral',...AXES].entries()){const b=make('button',i?LABELS[i-1]:'Neutra');b.type='button';b.setAttribute('aria-pressed',String(key===layer));if(i)b.style.color=colors[i-1];b.onclick=()=>{layer=key;view.layer=key;draw();};buttons.push([key,b]);filters.append(b);}
 legend.style.cssText='font-size:13px;margin:8px 0';
 let ax=.38,ay=-.6,selected=[0,0,0],hits=[],drag=null,W=340,H=360;
 const nodes=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){const offset=[x,y,z],coordinates=pilot.coordinates.map((v,i)=>v+offset[i]);nodes.push({offset,coordinates,env:regionalEnvironment(pilot.seed,...coordinates)});const o=make('option',coordinates.join(' / '));o.value=offset.join(',');select.append(o);}
 function project(x,y,z){const a=x*Math.cos(ay)+z*Math.sin(ay),b=-x*Math.sin(ay)+z*Math.cos(ay),v=y*Math.cos(ax)-b*Math.sin(ax),d=y*Math.sin(ax)+b*Math.cos(ax),s=Math.min(W,H)/8.5*Number(zoom.value);return {x:W/2+a*s,y:H/2-v*s,z:d};}
 function line(a,b,color,width=.6){const p=project(...a),q=project(...b);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
 function cube(x,y,z,r,color,width){for(const i of [-r,r])for(const j of [-r,r]){line([x-r,y+i,z+j],[x+r,y+i,z+j],color,width);line([x+i,y-r,z+j],[x+i,y+r,z+j],color,width);line([x+i,y+j,z-r],[x+i,y+j,z+r],color,width);}}
 function draw(){W=canvas.clientWidth||340;H=canvas.clientHeight||360;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 for(let i=0;i<100;i++){ctx.fillStyle='#34495d';ctx.fillRect(i*137.31%W,i*91.17%H,.8,.8);}
 for(let i=-2.5;i<=2.5;i++)for(let j=-2.5;j<=2.5;j++){line([-2.5,i,j],[2.5,i,j],'#25394b');line([i,-2.5,j],[i,2.5,j],'#25394b');line([i,j,-2.5],[i,j,2.5],'#25394b');}cube(0,0,0,2.5,'#69839a',1);
 hits=nodes.map(n=>({...n,p:project(...n.offset)})).sort((a,b)=>a.p.z-b.p.z);
 for(const n of hits){const {x,y}=n.p,home=n.offset.every(v=>v===0);const value=n.env[layer],color=colors[AXES.indexOf(layer)];if(layer!=='neutral'){ctx.globalAlpha=.18+.82*value/100;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,4+value*.055,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}ctx.fillStyle=home?'#70d9ce':layer==='neutral'?'#8296ac':color;ctx.beginPath();if(home){ctx.moveTo(x,y-8);ctx.lineTo(x+6,y+6);ctx.lineTo(x,y+3);ctx.lineTo(x-6,y+6);ctx.closePath();}else ctx.arc(x,y,layer==='neutral'?2.5:1.2,0,Math.PI*2);if(!home&&layer!=='neutral')ctx.globalAlpha=.2+.8*value/100;ctx.fill();ctx.globalAlpha=1;}
 cube(...selected,.48,'#70d9ce',1.8);line([0,0,0],selected,'#70d9ce',1.4);
 for(const [v,col,label] of [[[3,0,0],'#e98d8d','X'],[[0,3,0],'#80d6a5','Y'],[[0,0,3],'#83b4f1','Z']]){line([0,0,0],v,col,1.3);const p=project(...v);ctx.fillStyle=col;ctx.font='bold 12px system-ui';ctx.fillText(label,p.x+4,p.y-4);}
 const p=project(0,0,0);ctx.fillStyle='#70d9ce';ctx.font='bold 11px system-ui';ctx.fillText('TU',p.x+9,p.y-8);
 const target=pilot.coordinates.map((v,i)=>v+selected[i]),cost=travelCost(pilot,target),d=Math.hypot(...selected);select.value=selected.join(',');info.textContent='Destinazione: '+target.join(' / ')+' · Distanza indicativa: '+(d*5).toFixed(2)+' AL · Carburante: '+cost+(cost>pilot.fuel?' (insufficiente)':'');jump.disabled=!d||cost>pilot.fuel;
 const node=nodes.find(n=>n.offset.every((v,i)=>v===selected[i]));ambient.textContent='Ambiente previsto: '+AXES.map((k,i)=>LABELS[i]+' '+node.env[k]+'/100').join(' · ')+' | Famiglie potenzialmente compatibili: '+(eligible(node.env).map(f=>f.name).join(', ')||'Nessuna');
 for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===layer));legend.replaceChildren();if(layer==='neutral'){legend.textContent='Modalità neutra · punti grigi: settori non classificati';}else{const color=colors[AXES.indexOf(layer)],bar=make('div');bar.style.cssText='height:10px;border-radius:4px;background:linear-gradient(to right,#080f1b,'+color+');border:1px solid #476477';const labels=make('div','0 — basso                                      100 — alto');labels.style.whiteSpace='pre-wrap';legend.append(make('strong',LABELS[AXES.indexOf(layer)]+' · intensità ambientale'),bar,labels);}
 }
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>5)drag.moved=true;if(drag.moved){ay+=(e.clientX-drag.x)*.009;ax+=(e.clientY-drag.y)*.009;draw();}drag.x=e.clientX;drag.y=e.clientY;});
 canvas.addEventListener('pointerup',e=>{if(drag&&!drag.moved){const r=canvas.getBoundingClientRect();let best=null,dist=16;for(const n of [...hits].reverse()){const d=Math.hypot(n.p.x-e.clientX+r.left,n.p.y-e.clientY+r.top);if(d<dist){best=n;dist=d;}}if(best)selected=best.offset;}drag=null;draw();});canvas.addEventListener('pointercancel',()=>drag=null);
 select.onchange=()=>{selected=select.value.split(',').map(Number);draw();};zoom.oninput=draw;reset.onclick=()=>{ax=.38;ay=-.6;zoom.value=1;selected=[0,0,0];draw();};back.onclick=onBack;jump.onclick=()=>onTravel(pilot.coordinates.map((v,i)=>v+selected[i]));
 root.append(make('h3','Mappa stellare 3D · 125 settori'),filters,legend,canvas,make('small','Trascina per ruotare · tocca un punto per selezionare. Dati ambientali previsti, non rilevamento di oggetti.'),make('p','Zoom'),zoom,reset,make('p','Selezione alternativa'),select,info,ambient,jump,back);
 requestAnimationFrame(draw);return root;
}
