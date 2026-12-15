<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  const pages = [["A book records tomorrow.", "One page predicts your visit.", "The last page is this one."], ["A book records tomorrow.", "You draw a door in the margin.", "The library steps outside."]];
  const actions = ["Read", "Write"];
  let fork = $state(0);
  let h = $state(1);
  let y = $state(0);
  const phase = $derived(Math.round(Math.min(2,Math.max(0,y/Math.max(h,1)))));
  const message = $derived(pages[fork][phase]);

  function proceed() {
    window.scrollTo({top:((phase+1)%3)*h,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
</script>

<svelte:window bind:innerHeight={h} bind:scrollY={y}/>
<main>
  <section data-phase={phase} data-path={fork}>
    <header><h1>The Infinite Archive</h1></header>
    <figure>
      <svg viewBox="-300 -240 600 480" role="img" aria-label={message}>
        <g class="world">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*121)+')'}><rect x="-292" y="-276" width="588" height="92" rx="3" fill="none" stroke="var(--shade)" stroke-width="6" />{#each Array.from({length:11},(_,index)=>index) as k (k)}
          <g transform={'translate('+(k*51)+' '+(k*0)+')'}><rect x="-271" y="-266" width="37" height="73" rx="2" fill="var(--shade)" stroke="var(--ink)" stroke-width="1" /></g>
        {/each}</g>
        {/each}</g>
        <g class="role"><g class="actor"><path d="M-207 -126Q-87 -164 0 -95Q88 -161 207 -125V124Q77 78 0 158Q-91 81 -207 125Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" /><path d="M0 -94V153" fill="none" stroke="var(--paper)" stroke-width="6" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><path d="M-173 -67Q-91 -88 -31 -46M35 -48Q102 -94 173 -71" fill="none" stroke="var(--paper)" stroke-width="5" /></g>
        {/each}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{message}</p>
    <nav aria-label="Select a path">
      {#each actions as action,i (action)}
        <button aria-pressed={fork===i} onclick={()=>fork=i}>{action}</button>
      {/each}
    </nav>
    <footer><output>0{phase+1} / 03</output><button onclick={proceed}>{phase===2?'Return ↑':'Continue ↓'}</button></footer>
  </section>
</main>

<style>
  main { --light:oklch(75.5% 0.132 35.4); --paper: oklch(20.4% 0.029 315.2); --ink: oklch(91.6% 0.031 67.4); --spot: oklch(79.7% 0.112 72.7); --shade: oklch(35.9% 0.050 346.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  section {position:sticky;top:0;height:100dvh;overflow:clip;display:grid;gap:2dvh 3vw;grid-template-areas:"head" "art" "verse" "branch" "foot";grid-template-rows:auto 1fr auto auto auto;padding:4dvh 5vw;box-sizing:border-box;text-align:left}
  header {grid-area:head}
  h1 {font-size:clamp(2rem,8.3vw,5rem);line-height:.98;letter-spacing:-.042em;margin:0}
  figure {grid-area:art;position:relative;overflow:hidden;min-height:0;margin:0;background:radial-gradient(ellipse,var(--shade),transparent 74%)}
  svg {width:100%;height:100%;position:absolute;inset:0;overflow:visible}
  p {grid-area:verse;align-self:center;font-size:clamp(1.36rem,5vw,3.7rem);line-height:1.19;min-height:3.6em;margin:0;text-wrap:balance}
  button {padding-inline:.5em;font-size:clamp(.93rem,1.4vw,1.6rem)}
  nav {grid-area:branch;display:flex;gap:.5rem}
  nav button {flex:1}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  footer {grid-area:foot;display:flex;align-items:center;justify-content:space-between;border-top:1px solid;padding-top:2dvh}
  output {font:600 clamp(.88rem,1.5vw,1.7rem) system-ui;letter-spacing:.14em}
  footer button {min-width:45%}
  [data-path="1"] figure {--spot:var(--light)}
  [data-path="1"] .role {transform:rotate(12deg) scale(.74)}
  [data-phase="1"] .world {transform:scale(1.6) rotate(15deg)}
  [data-phase="2"] .world {opacity:.34;transform:scale(2.31)}
  [data-phase="2"] .actor {scale:1.29}
  @media(min-width:930px) {
    section {grid-template-areas:"head art" "verse art" "branch art" "foot art";grid-template-columns:40fr 60fr;grid-template-rows:auto 1fr auto auto;padding:6dvh 4vw;gap:3.5dvh 4vw}
    h1 {font-size:min(5.8vw,10dvh)}
    p {font-size:min(3.2vw,6dvh)}
    button {min-height:7dvh}
  }
  @media(prefers-reduced-motion:no-preference) {
    .world,.role,.actor {transition:transform 1.1s cubic-bezier(.17,.82,.29,1),opacity .7s,scale .83s}
    .actor {animation:hum 2.12s ease-in-out infinite alternate}
    @keyframes hum {to{transform:rotate(-8deg) translateY(-14px)}}
  }
  figure{border-radius:46% 46% 0 0}
</style>
