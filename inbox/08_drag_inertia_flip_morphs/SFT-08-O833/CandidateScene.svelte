<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const rules:Record<string,string>={"X": "F+[[X]-X]-F[-FX]+X", "F": "FF"};
  let level=$state(4),angle=$state(23);
  let drawing=$derived.by(()=>{
   let word="X";
   for(let i=0;i<level;i++)word=Array.from(word,s=>rules[s]??s).join('');
   let x=0,y=0,heading=-104,steps=0;
   const stack:number[][]=[];
   const points:[string,number,number][]=[['M',0,0]];
   for(const c of word){
    if(c==='+'||c==='-') heading+=c==='+'?angle:-angle;
    else if(c==='[')stack.push([x,y,heading]);
    else if(c===']'){
     [x,y,heading]=stack.pop()!;
     points.push(['M',x,y]);
    }else if('FGAB'.includes(c)){
     x+=Math.cos(heading*Math.PI/180);
     y+=Math.sin(heading*Math.PI/180);
     steps++;
     points.push(['L',x,y]);
    }
   }
   const xs=points.map(p=>p[1]),ys=points.map(p=>p[2]);
   const width=Math.max(...xs)-Math.min(...xs),height=Math.max(...ys)-Math.min(...ys);
   const scale=Math.min(532/Math.max(width,.01),452/Math.max(height,.01));
   const minX=Math.min(...xs),minY=Math.min(...ys);
   const d=points.map(([op,u,v])=>op+(300+scale*(u-minX-width/2)).toFixed(2)+' '+(260+scale*(v-minY-height/2)).toFixed(2)).join(' ');
   return {d,steps};
  });
</script>

<main>
<article>
<header><span>◉　Kinetic–33</span><h1>Coral</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Coral">
<path d={drawing.d} fill="none" stroke="var(--key)" stroke-width={Math.max(1,10-level*1.5)} stroke-linejoin="round" stroke-linecap="round"/>
</svg>
</figure>
<aside><h2>Branching reef</h2>

<output>{drawing.steps} strokes</output>
<nav><button disabled={level<=1} onclick={()=>level--}>−</button><span>Depth {level}</span><button disabled={level>=4} onclick={()=>level++}>+</button></nav>
<label>Turn {angle}°<input type="range" min="12" max="160" bind:value={angle}/></label>
<button onclick={()=>{angle=23;level=4}}>Restore</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.65fr minmax(316px,1fr)}}
  article{border-bottom:8px solid var(--key);padding-bottom:18px}figure{border:1px solid var(--line);border-radius:8px}aside{background:var(--soft);padding:20px}h1{font-style:italic}button{border-radius:32px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  output{font:500 clamp(24px,2.8vw,39px) Georgia}nav{align-items:center;gap:15px}nav button{font-size:23px;background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
