<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const bank = [{name:'Speech',x:69,y:34}, {name:'Drums',x:18,y:78}, {name:'Tape',x:92,y:64}];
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
<header>
<small>✦　FORM / 01</small>
<h1>Sweep meter</h1>
</header>
<figure>
<svg viewBox="0 0 600 360" aria-label="Sweep meter preview" role="img" fill="none" stroke="currentColor" stroke-width="3">
<path d="M40 300A260 260 0 0 1 560 300" stroke-width="44" opacity=".13"/>
{#each Array(61) as _,i (i)}
 <g transform="rotate({i*3-90} 300 300)">
  <path d="M300 17v{i%5?14:33}" stroke-width={i%5?2:5} stroke={i>48?'var(--light)':'currentColor'}/>
  {#if i%10===0}<text x="300" y="86">{i-30}</text>{/if}
 </g>
{/each}
<text x="300" y="202" style="font-size:58px">VU</text>
<g transform="rotate({(a+b-1)*86} 300 300)" stroke="var(--key)">
 <path d="M300 300V10" stroke-width="6"/><circle cx="300" cy="300" r="24" fill="var(--key)"/>
</g>
</svg>
</figure>
<aside>
<nav aria-label="Presets">
 {#each bank as entry (entry.name)}
  <button aria-pressed={x===entry.x && y===entry.y} onclick={()=>{x=entry.x;y=entry.y}}>{entry.name}</button>
 {/each}
</nav>
<section>
 <label>
<i style:--r={-134+a*268+'deg'}>
</i>
<span>Gain <output>{x}</output>
<input type="range" bind:value={x}/>
</span>
</label>
 <label>
<i style:--r={-134+b*268+'deg'}>
</i>
<span>Bias <output>{y}</output>
<input type="range" bind:value={y}/>
</span>
</label>
</section>
<button class="swap" onclick={compare}>⇄　Swap<span>{saved[0]} / {saved[1]}</span>
</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --light:#f69e53;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{
     display:grid;place-items:center;padding:clamp(15px,3vw,56px);
     background:radial-gradient(ellipse at top left,#091a19 5%,color-mix(in oklch,#2a4c44 43%,#091a19));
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
  text{font:600 24px monospace;stroke:none;text-anchor:middle;fill:currentColor}
  article{border-radius:44px}figure{border-radius:50% 50% 16px 16px;box-shadow:inset 0 7px 16px #0003}
   @media(min-width:840px){article{grid-template-columns:1.65fr 1fr}header{grid-column:1/-1;display:flex;align-items:center;gap:36px;border-bottom:2px solid;padding-bottom:24px}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
