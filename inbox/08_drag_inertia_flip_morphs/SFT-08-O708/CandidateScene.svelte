<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {onDestroy} from 'svelte';
  let context:AudioContext|undefined;
  onDestroy(()=>{void context?.close()});
  function sound(hz:number,delay=0){
   const ctx=context??=new AudioContext();
   if(ctx.state==='suspended') void ctx.resume();
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   const t=ctx.currentTime+delay;
   osc.type="sine";
   osc.frequency.setValueAtTime(hz,t);

   gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.083,t+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.78);
   osc.connect(gain).connect(ctx.destination);
   osc.start(t);osc.stop(t+.78+.03);
  }
  const chords=[["Rain", [0, 3, 7, 10]], ["Mist", [1, 5, 9, 14]], ["Sun", [4, 9, 12, 16]]] as const;
  let chord=$state(0),rolled=$state(true);
  let keys=$derived(chords[chord][1]);
  function play(i:number){
   chord=i;
   chords[i][1].forEach((v,j)=>sound(165*2**(v/12),rolled?j*.14:0));
  }
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Skylight">
{#each keys as pitch,i (i)}
 <g class={{rolled}} style:animation-delay={i*.14+'s'}>
<path d="M{91+i*118} 469V{426-pitch*17}" stroke-width="13"/><circle cx={91+i*118} cy={426-pitch*17} r="48" stroke-width="4" fill={i%2?"var(--key)":"var(--light)"}/>
 </g>
{/each}
</svg>
</figure>
<header>
<b>08</b>
<h1>Skylight</h1>
</header>
<section><h2>Climbing bells</h2>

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
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(315px,1fr) 1.7fr }}
  article{background:var(--soft);padding:clamp(16px,3vw,42px);border-radius:32px}figure{background:var(--paper);border-radius:19px}section{border-top:1px dashed;padding-top:15px}b{transform:rotate(-9deg)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  nav button{min-height:60px}output{font:500 clamp(20px,2vw,36px) monospace;letter-spacing:.07em}div{display:flex;gap:7px}div button{flex:1}
  .rolled{animation:tap .95s ease-out both}
  @keyframes tap{from{opacity:.21;translate:0 21px}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
