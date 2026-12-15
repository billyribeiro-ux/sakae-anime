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
   osc.type="sine";
   osc.frequency.setValueAtTime(hz,t);

   gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.083,t+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+1.09);
   osc.connect(gain).connect(ctx.destination);
   osc.start(t);osc.stop(t+1.09+.03);
  }
  const notes=[["C", 3], ["D", 5], ["E", 7], ["G", 10], ["A", 12]];
  let note=$state(1),octave=$state(false),strike=$state(0);
  function hit(i:number){
   note=i;
   strike++;
   sound(220*2**(Number(notes[i][1])/12)*(octave?2:1));
  }
</script>

<main>
<article>
<header>
<b>01</b>
<h1>Glass bell</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Glass bell">
{#key strike}
<g class="pulse" transform="translate(0 {octave?-9:0})">
{#each Array(5) as _,i (i)}
<g transform="translate({90+i*90} 0)"><path d="M0 57V{183+i*39}" stroke-width="5"/><circle cy={183+i*39} r={note===i?57:39} fill={note===i?"var(--key)":"var(--wash)"} stroke-width="4"/><circle cx="-10" cy={167+i*39} r="9" fill="var(--paper)"/></g>
{/each}<path d="M39 57H501" stroke-width="12"/>
</g>
{/key}
</svg>
</figure>
<section><h2>Bell choir</h2>

<nav aria-label="Notes">
 {#each notes as key,i (i)}
 <button aria-pressed={note===i} onclick={()=>hit(i)}>{key[0]}</button>
 {/each}
</nav>
<div><button aria-pressed={octave} onclick={()=>octave=!octave}>+ Octave</button><button onclick={()=>hit(note)}>↺ Replay</button></div>
<small>Sound on key press · {strike} strikes</small>
</section>
</article>
</main>

<style>
  main {
    --paper:#101335; --ink:#f2f2ff; --key:#99c2ff; --on:#091223; --wash:#5031c2; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.68fr minmax(298px,1fr) }}
  header{align-items:start;flex-direction:column}b{background:transparent;border:1px solid;color:var(--ink);border-radius:50%}figure{background:var(--soft);clip-path:polygon(7% 0,100% 0,100% 93%,93% 100%,0 100%,0 7%)}button{border-radius:16px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  div{display:flex;gap:8px}div button{flex:1}nav button{padding:0;min-height:68px}
  .pulse{transform-origin:center;animation:hit .48s ease-out}
  @keyframes hit{from{scale:.91;opacity:.53}}
  nav button{border-radius:50%}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
