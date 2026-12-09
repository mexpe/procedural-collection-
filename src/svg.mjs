import {rng} from './universe.mjs?v=021b';
export function mineralSVG(m){
 const r=rng(m.dna),points=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,d=25+r()*18;return [50+Math.cos(a)*d,50+Math.sin(a)*d];});
 const facets=points.map((p,i)=>'<polygon points="50,50 '+p.join(',')+' '+points[(i+1)%8].join(',')+'" fill="hsl('+m.hue+',45%,'+(30+Math.round(r()*40))+'%)" stroke="#aab9c5" stroke-width=".5"/>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" role="img" aria-label="Minerale">'+facets+'</svg>';
}
