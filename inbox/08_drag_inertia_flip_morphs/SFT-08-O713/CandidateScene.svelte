<script lang="ts">
  import '@fontsource-variable/archivo';
  import {onDestroy} from 'svelte';
  let context:AudioContext|undefined;
  onDestroy(()=>{void context?.close()});
  function sound(hz:number,delay=0){
   const ctx=context??=new AudioContext();
   if(ctx.state==='suspended') void ctx.resume();
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   const t=ctx.currentTime+delay;
   osc.type="triangle";
   osc.frequency.setValueAtTime(hz,t);

   gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.083,t+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.78);
   osc.connect(gain).connect(ctx.destination);
   osc.start(t);osc.stop(t+.78+.03);
  }
  const chords=[["Open", [0, 7, 12, 16]], ["Close", [0, 4, 7, 11]], ["Dream", [2, 9, 14, 19]]] as const;
  let chord=$state(0),rolled=$state(true);
  let keys=$derived(chords[chord][1]);
  function play(i:number){
   chord=i;
   chords[i][1].forEach((v,j)=>sound(165*2**(v/12),rolled?j*.14:0));
  }
</script>

<main>
<article>
<header>
<b>13</b>
<h1>Bay leaves</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Bay leaves">
{#each keys as pitch,i (i)}
 <g class={{rolled}} style:animation-delay={i*.14+'s'}>
<path transform="rotate({i*90+pitch*4} 270 270)" d="M270 270Q150 101 270 44Q390 101 270 270Z" fill={i%2?"var(--key)":"var(--wash)"} stroke-width="6"/>
 </g>
{/each}
</svg>
</figure>
<section><h2>Leaf quartet</h2>

<nav>{#each chords as name,i (i)}
<button aria-pressed={chord===i} onclick={()=>play(i)}>{name[0]}</button>
{/each}</nav>
<output>{keys.join(' · ')}</output>
<div><button aria-pressed={rolled} onclick={()=>rolled=!rolled}>Roll</button><button onclick={()=>play(chord)}>▶ Play</button></div>
</section>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --wash:#5e51e1; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.68fr minmax(298px,1fr) }}
  header{align-items:start;flex-direction:column}b{background:transparent;border:1px solid;color:var(--ink);border-radius:50%}figure{background:var(--soft);clip-path:polygon(7% 0,100% 0,100% 93%,93% 100%,0 100%,0 7%)}button{border-radius:16px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  nav button{min-height:60px}output{font:500 clamp(20px,2vw,36px) monospace;letter-spacing:.07em}div{display:flex;gap:7px}div button{flex:1}
  .rolled{animation:tap .95s ease-out both}
  @keyframes tap{from{opacity:.21;translate:0 21px}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
