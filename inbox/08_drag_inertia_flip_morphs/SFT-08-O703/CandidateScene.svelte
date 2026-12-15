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
   osc.type="sine";
   osc.frequency.setValueAtTime(hz,t);
   osc.frequency.exponentialRampToValueAtTime(hz*.36,t+.22);
   gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.083,t+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.71);
   osc.connect(gain).connect(ctx.destination);
   osc.start(t);osc.stop(t+.71+.03);
  }
  const notes=[["D", -7], ["F", -4], ["G", -2], ["A", 0], ["C", 3]];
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
<b>03</b>
<h1>Dawn drum</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Dawn drum">
{#key strike}
<g class="pulse" transform="translate(0 {octave?-9:0})">
{#each Array(5) as _,i (i)}
<g transform="rotate({i*72} 270 270)"><circle cx="270" cy="119" r="87" fill={note===i?"var(--key)":"var(--soft)"} stroke-width="8"/><circle cx="270" cy="119" r="69" stroke-width="4" stroke-dasharray="7 9"/></g>
{/each}<circle cx="270" cy="270" r="64" fill="var(--light)"/>
</g>
{/key}
</svg>
</figure>
<section><h2>Pitched drums</h2>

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
    --paper:#fb5a23; --ink:#1b1312; --key:#1d1917; --on:#fff3bc; --light:#411ec1;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:850px){article{grid-template-areas:"h h" "s f";grid-template-columns:minmax(290px,1fr) 2fr }}
  article{gap:18px}header{border-block:1px solid;justify-content:center;padding:15px 0}b{order:2;border-radius:40px}figure{background:var(--soft);border:1px solid var(--line)}section{padding:10px}button{border-radius:45px}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  div{display:flex;gap:8px}div button{flex:1}nav button{padding:0;min-height:68px}
  .pulse{transform-origin:center;animation:hit .48s ease-out}
  @keyframes hit{from{scale:.91;opacity:.53}}
  nav button{border-radius:50%;border:4px double}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
