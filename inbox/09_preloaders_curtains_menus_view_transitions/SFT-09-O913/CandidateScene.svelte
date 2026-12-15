<script lang="ts">
  import '@fontsource-variable/fraunces';
  const views = ['Cap', 'Door', 'Hollow'];
  const story = ['Under a red cap', 'A door in the stem', 'The glow of fireflies'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Mushroom Key</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <rect x="-63" y="-51" width="126" height="251" rx="41" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /><g class="swing"><path d="M-232 16C-219 -272 206 -272 232 16Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" />{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*93)+' '+(j*0)+')'}><circle cx="-88" cy="-59" r="28" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        {:else if cue===1}
          <rect x="-149" y="-212" width="298" height="433" rx="112" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /><g class="swing"><rect x="-98" y="-67" width="196" height="286" rx="95" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="49" cy="58" r="16" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing">{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36.0)+' 0 0)'}><path d="M0 -213 8 -167 54 -159 8 -151 0 -105 -8 -151 -54 -159 -8 -167Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M0 -208 37 -90 147 -147 90 -37 208 0 90 37 147 147 37 90 0 208 -37 90 -147 147 -90 37 -208 0 -90 -37 -147 -147 -37 -90Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" /></g>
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
  main { --light:oklch(89.5% 0.089 83.5); --paper: oklch(31.8% 0.068 130.5); --ink: oklch(95.8% 0.071 96.1); --spot: oklch(60.9% 0.188 33.6); --shade: oklch(68.8% 0.118 129.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade) 14%,transparent 71%);border-radius:55% 55% 4% 4%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:1.7rem 1.7rem 0 0;}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"board title" "board select" "board caption";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 3.21s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:polygon(0 0,0 0,0 100%,0 100%);transform:translateY(-9%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:scaleX(1.1) translateY(-12px)}}
  }
</style>
