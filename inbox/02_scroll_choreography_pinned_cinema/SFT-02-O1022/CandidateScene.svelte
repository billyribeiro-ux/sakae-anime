<script lang="ts">
  import '@fontsource-variable/archivo';
  import { prefersReducedMotion } from 'svelte/motion';
  const pages = [["A print shop makes copies of time.", "One more Friday slips off the press.", "You take the long way home."], ["A print shop makes copies of time.", "The calendar fades to white.", "The weekend has no end."]];
  const actions = ["Print", "Erase"];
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
    <header><h1>After Hours</h1></header>
    <figure>
      <svg viewBox="-300 -240 600 480" role="img" aria-label={message}>
        <g class="world">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*22)+' '+(j*-12)+')'}><rect x="-258" y="-124" width="388" height="252" rx="0" fill="var(--shade)" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}</g>
        <g class="role"><g class="actor"><rect x="-141" y="-78" width="322" height="195" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /><text x="23" y="79" text-anchor="middle" textLength="266" lengthAdjust="spacingAndGlyphs" font-size="155" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 23 79)" >FRI</text></g></g>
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
  main { --light:oklch(55.2% 0.109 152.4); --paper: oklch(94.8% 0.042 93.7); --ink: oklch(24.0% 0.014 326.0); --spot: oklch(41.8% 0.128 255.6); --shade: oklch(63.4% 0.217 32.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  section {position:sticky;top:0;height:100dvh;overflow:clip;display:grid;gap:2dvh 3vw;grid-template-areas:"head" "art" "verse" "branch" "foot";grid-template-rows:auto 1fr auto auto auto;padding:4dvh 5vw;box-sizing:border-box;text-align:left}
  header {grid-area:head}
  h1 {font-size:clamp(2rem,8.3vw,5rem);line-height:.98;letter-spacing:-.042em;margin:0}
  figure {grid-area:art;position:relative;overflow:hidden;min-height:0;margin:0;background:linear-gradient(56deg,var(--shade) 47%,transparent 47%)}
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
  [data-phase="1"] .world {transform:translate(17%,7%) scale(1.41)}
  [data-phase="2"] .world {opacity:.34;transform:scale(2.31)}
  [data-phase="2"] .actor {scale:1.29}
  @media(min-width:930px) {
    section {grid-template-areas:"art head" "art verse" "art branch" "art foot";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto auto;padding:6dvh 4vw;gap:3.5dvh 4vw}
    h1 {font-size:min(5.8vw,10dvh)}
    p {font-size:min(3.2vw,6dvh)}
    button {min-height:7dvh}
  }
  @media(prefers-reduced-motion:no-preference) {
    .world,.role,.actor {transition:transform 1.1s cubic-bezier(.17,.82,.29,1),opacity .7s,scale .83s}
    .actor {animation:hum 2.12s ease-in-out infinite alternate}
    @keyframes hum {to{transform:skewY(-19deg) translateY(28px)}}
  }
  
  @media(min-width:930px){section{grid-template-areas:"head art" "verse art" "branch art" "foot art";grid-template-columns:39fr 61fr;text-align:left;background:linear-gradient(105deg,var(--paper) 42%,var(--light) 42%)}figure{background:radial-gradient(ellipse,var(--shade) 32%,transparent 33%),repeating-linear-gradient(90deg,var(--ink) 0 25px,var(--spot) 25px 27px);border-radius:50%}svg{rotate:12deg;scale:.85}}
</style>
