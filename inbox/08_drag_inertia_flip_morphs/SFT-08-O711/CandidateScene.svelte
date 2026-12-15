<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
<b>11</b>
<h1>Canyon</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Canyon">
{#each keys as pitch,i (i)}
 <g class={{rolled}} style:animation-delay={i*.14+'s'}>
<path d="M0 540V{233+i*61}L{103+pitch*18} {52+i*65}L540 {249+i*65}V540Z" fill={i%2?"var(--key)":"var(--wash)"} stroke-width="5"/>
 </g>
{/each}
</svg>
</figure>
<section><h2>Synth echoes</h2>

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
    --paper:#ede6fc; --ink:#2a1449; --key:#531fad; --on:#f6f3ff; --wash:#bd80ef; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(305px,1fr) 1.7fr }}
  header{border-block:3px double;padding:12px 0}section{border-bottom:2px solid;padding-bottom:16px}figure{background:radial-gradient(circle,var(--soft) 57%,transparent 57.1%)}b,button{border-radius:48px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  nav button{min-height:60px}output{font:500 clamp(20px,2vw,36px) monospace;letter-spacing:.07em}div{display:flex;gap:7px}div button{flex:1}
  .rolled{animation:tap .95s ease-out both}
  @keyframes tap{from{opacity:.21;translate:0 21px}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
