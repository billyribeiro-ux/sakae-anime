<script lang="ts">
  import '@fontsource-variable/newsreader';
  const bank = [{name:'Bulk',x:53,y:52}, {name:'Sample',x:20,y:76}, {name:'Case',x:90,y:62}];
  let x = $state(bank[0].x);
  let y = $state(bank[0].y);
  let a = $derived(x/100);
  let b = $derived(y/100);
  let saved = $state([bank[1].x, bank[1].y]);
  function compare() {
    const current = [x,y];
    [x,y] = saved;
    saved = current;
  }
</script>

<main>
<article>
<aside>
<header>
<small>✦　FORM / 03</small>
<h1>Parcel nest</h1>
</header>
<nav aria-label="Presets">
 {#each bank as entry (entry.name)}
  <button aria-pressed={x===entry.x && y===entry.y} onclick={()=>{x=entry.x;y=entry.y}}>{entry.name}</button>
 {/each}
</nav>
</aside>
<figure>
<svg viewBox="0 0 600 360" aria-label="Parcel nest preview" role="img" fill="none" stroke="currentColor" stroke-width="3">
<g transform="translate(17 14)">
{#each Array(Math.floor(566/(54+114*a))) as _,i (i)}
 {#each Array(4) as _,j (j)}
 <g transform="translate({(54+114*a)*i} {82*j})">
 <rect width={52+114*a-b*24} height={80-b*24} rx="4" fill={i%2===j%2?'var(--key)':'none'}/>
 <path d="M6 6l17 17M6 14l9 9"/>
 </g>
 {/each}
{/each}</g>
</svg>
</figure>
<section>
 <label>
<i style:--r={-134+a*268+'deg'}>
</i>
<span>Length <output>{x}</output>
<input type="range" bind:value={x}/>
</span>
</label>
 <label>
<i style:--r={-134+b*268+'deg'}>
</i>
<span>Gutter <output>{y}</output>
<input type="range" bind:value={y}/>
</span>
</label>
</section>
<button class="swap" onclick={compare}>⇄　Swap<span>{saved[0]} / {saved[1]}</span>
</button>
</article>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{
     display:grid;place-items:center;padding:clamp(15px,3vw,56px);
     background:radial-gradient(ellipse at top left,#fcf5eb 5%,color-mix(in oklch,#e1bf9f 43%,#fcf5eb));
   }
   article{
     display:grid;align-items:center;gap:clamp(16px,2vw,32px);width:min(100%,1220px);min-width:0;
     background:var(--paper);padding:clamp(18px,3.4vw,56px);border:1px solid var(--line);
     box-shadow:0 28px 62px -18px #0006,0 4px 0 var(--line),inset 0 2px #fff4;
   }
   header,figure,section,nav,article>*{min-width:0}
   h1{font-size:clamp(32px,4.6vw,70px);margin-top:.22em}
   small,label,button{font:700 clamp(12px,1.05vw,17px)/1.25 ui-monospace,monospace}
   small{letter-spacing:.16em;color:var(--key)}
   figure{margin:0;padding:4%;border:1px solid var(--line);background-color:var(--soft);overflow:hidden}
   svg{display:block;width:100%;animation:ignite 1.3s cubic-bezier(.2,.75,.16,1) both}
   @keyframes ignite{from{opacity:.18;transform:scale(.72) translateY(20px)}}
   nav{display:flex;gap:5px}
   button{
     padding:.5em;flex:1;background:var(--soft);border-radius:6px;
     box-shadow:inset 0 1px #fff3,0 3px var(--line);transition:.22s;
   }
   button[aria-pressed=true]{color:var(--on);background:var(--key);box-shadow:inset 0 2px 4px #0004;transform:translateY(2px)}
   button:active{transform:translateY(2px)}
   .swap{display:flex;justify-content:space-between;align-items:center;padding:0 1em;background:var(--ink);color:var(--paper);width:100%}
   section{display:grid;gap:14px}
   label{display:flex;align-items:center;gap:18px;min-width:0}
   label span{flex:1;min-width:0}
   output{float:right}
   input{display:block;width:100%;height:46px;margin:0;accent-color:var(--key);cursor:ew-resize}
   i{
     display:block;position:relative;width:clamp(58px,6vw,86px);aspect-ratio:1;border-radius:50%;
     background:linear-gradient(165deg,#fff4,#0002),var(--ink);
     box-shadow:0 5px 6px #0005,inset 0 2px 2px #fff4,0 0 0 4px var(--line)
   }
   i::before{content:'';position:absolute;background:var(--paper);width:6%;left:47%;height:38%;top:5%;transform-origin:50% 118%;transform:rotate(var(--r));transition:transform .15s}
  aside{display:grid;gap:clamp(18px,2.2vw,40px)}
  article{border-top:12px solid var(--key)}figure{background-image:radial-gradient(var(--line) .8px,transparent .8px);background-size:12px 12px}
   @media(min-width:870px){article{grid-template-columns:1fr 1.8fr}figure{grid-column:2;grid-row:1/4}}i{display:none}input{appearance:none;border:1px solid var(--line);border-radius:6px;margin-top:7px;background:repeating-linear-gradient(90deg,transparent 0 7px,var(--line) 7px 8px),var(--soft)}
   input::-webkit-slider-thumb{appearance:none;width:32px;height:42px;background:var(--key);border:5px solid var(--key);border-radius:4px;box-shadow:0 1px 4px #0004}output{font-size:19px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
