<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
   osc.frequency.exponentialRampToValueAtTime(hz*.92,t+.31);
   gain.gain.setValueAtTime(.0001,t);
   gain.gain.exponentialRampToValueAtTime(.083,t+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,t+.43);
   osc.connect(gain).connect(ctx.destination);
   osc.start(t);osc.stop(t+.43+.03);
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
<b>02</b>
<h1>Bass room</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Bass room">
{#key strike}
<g class="pulse" transform="translate(0 {octave?-9:0})">
{#each Array(5) as _,i (i)}
<path d="M57 {104+i*83}Q270 {104+i*83+(i===note?113:0)} 483 {104+i*83}" stroke={i===note?"var(--key)":"currentColor"} stroke-width={17-i*2}/>
{/each}<path d="M55 68V468M485 68V468" stroke-width="20"/>
</g>
{/key}
</svg>
</figure>
<section><h2>Plucked bass</h2>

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
    --paper:#1b2223; --ink:#f1ead1; --key:#ff6b50; --on:#190f0a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h h" "f s";grid-template-columns:1.9fr minmax(315px,1fr) }}
  header{padding-bottom:15px;border-bottom:7px solid;justify-content:space-between}figure{background:radial-gradient(ellipse,var(--soft),transparent 72%)}button{border-radius:36px}section{padding:20px;border-radius:12px;background:var(--soft)}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  div{display:flex;gap:8px}div button{flex:1}nav button{padding:0;min-height:68px}
  .pulse{transform-origin:center;animation:hit .48s ease-out}
  @keyframes hit{from{scale:.91;opacity:.53}}
  nav button{height:99px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
