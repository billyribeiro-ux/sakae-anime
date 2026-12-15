<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  const pages = [["A snail brings you a ticket.", "Its shell is a winding station.", "Your train arrives in spring."], ["A snail brings you a ticket.", "A silver trail crosses the path.", "It leads to a lost season."]];
  const actions = ["Ride", "Follow"];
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
    <header><h1>Moss Courier</h1></header>
    <figure>
      <svg viewBox="-300 -240 600 480" role="img" aria-label={message}>
        <g class="world">{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*167%671-335} cy={j*293%563-281} r={j%5+1} fill="var(--shade)"/>
        {/each}<path d="M-387 127Q0 -76 413 189V361H-387Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="role"><g class="actor"><ellipse cx="0" cy="94" rx="193" ry="49" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-29" cy="-12" r="114" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-29" cy="-12" r="81" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="-29" cy="-12" r="41" fill="var(--spot)" stroke="none" stroke-width="0"/><path d="M131 90L116 -38M137 90L187 -22" fill="none" stroke="var(--spot)" stroke-width="8" /><circle cx="115" cy="-38" r="12" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="187" cy="-22" r="12" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g>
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
  main { --light:oklch(72.7% 0.128 12.2); --paper: oklch(29.6% 0.046 162.8); --ink: oklch(94.4% 0.049 86.4); --spot: oklch(81.5% 0.144 73.7); --shade: oklch(54.5% 0.071 126.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  section {position:sticky;top:0;height:100dvh;overflow:clip;display:grid;gap:2dvh 3vw;grid-template-areas:"head" "verse" "art" "branch" "foot";grid-template-rows:auto auto 1fr auto auto;padding:4dvh 5vw;box-sizing:border-box;text-align:right}
  header {grid-area:head}
  h1 {font-size:clamp(2rem,8.3vw,5rem);line-height:.98;letter-spacing:-.042em;margin:0}
  figure {grid-area:art;position:relative;overflow:hidden;min-height:0;margin:0;background:radial-gradient(ellipse at bottom,var(--shade),transparent 69%)}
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
  [data-phase="1"] .world {transform:rotate(-62deg) scale(1.25)}
  [data-phase="2"] .world {opacity:.34;transform:scale(2.31)}
  [data-phase="2"] .actor {scale:1.29}
  @media(min-width:930px) {
    section {grid-template-areas:"art head" "art verse" "art branch" "art foot";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr auto auto;padding:6dvh 4vw;gap:3.5dvh 4vw}
    h1 {font-size:min(5.8vw,10dvh)}
    p {font-size:min(3.2vw,6dvh)}
    button {min-height:7dvh}
  }
  @media(prefers-reduced-motion:no-preference) {
    .world,.role,.actor {transition:transform 1.1s cubic-bezier(.17,.82,.29,1),opacity .7s,scale .83s}
    .actor {animation:hum 2.12s ease-in-out infinite alternate}
    @keyframes hum {to{transform:translateX(41px)}}
  }
  
</style>
