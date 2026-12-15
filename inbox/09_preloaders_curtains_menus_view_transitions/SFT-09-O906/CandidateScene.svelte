<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const views = ['Hat', 'Spell', 'Bow'];
  const story = ['A magician’s hat', 'A spark in the crown', 'A pair of white ears'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Velvet Hat</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><rect x="-158" y="-167" width="317" height="268" rx="21" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="-161" y="-8" width="321" height="93" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /><ellipse cx="0" cy="108" rx="252" ry="43" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {:else if cue===1}
          <g class="swing"><path d="M0 -208 37 -90 147 -147 90 -37 208 0 90 37 147 147 37 90 0 208 -37 90 -147 147 -90 37 -208 0 -90 -37 -147 -147 -37 -90Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" /><path d="M0 -167 35 -61 145 -84 71 0 145 83 35 61 0 167 -35 61 -145 84 -71 0 -145 -84 -36 -61Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {:else}
          <g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*110)+' '+(j*0)+')'}><ellipse cx="-55" cy="-64" rx="46" ry="163" fill="var(--ink)" stroke="none" stroke-width="0"/><ellipse cx="-55" cy="-92" rx="21" ry="97" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g><rect x="-188" y="12" width="376" height="199" rx="7" fill="var(--shade)" stroke="none" stroke-width="0" /><ellipse cx="0" cy="8" rx="248" ry="37" fill="var(--shade)" stroke="none" stroke-width="0"/>
        {/if}
      </svg>
    {/key}
  </section>
  <nav aria-label="Change scene">
    {#each views as view,k (view)}
      <button aria-pressed={cue===k} onclick={()=>cue=k}>{view}</button>
    {/each}
  </nav>
  <article aria-live="polite">
    <small>Act 0{cue+1}</small>
    {#key cue}<p>{story[cue]}</p>{/key}
  </article>
</main>

<style>
  main { --light:oklch(82.1% 0.116 80.0); --paper: oklch(20.3% 0.040 337.5); --ink: oklch(93.1% 0.036 79.7); --spot: oklch(58.0% 0.215 21.9); --shade: oklch(43.9% 0.110 357.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-linear-gradient(90deg,var(--shade) 0 8%,transparent 8% 12%);border-radius:0 28% 0 28%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50%; min-height:10dvh;}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"title select" "board board" "caption caption";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  article{text-align:center}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 3.21s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(0 50% round 35%);transform:translateX(-5%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(16deg) translateY(-26px)}}
  }
</style>
