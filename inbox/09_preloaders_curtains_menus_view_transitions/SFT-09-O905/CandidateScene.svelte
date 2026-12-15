<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const views = ['Cut', 'Spin', 'Pour'];
  const story = ['A mirror ball orange', 'Eight bright wedges', 'A glass of light'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Disco Fruit</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><circle cx="0" cy="0" r="197" fill="var(--spot)" stroke="var(--ink)" stroke-width="6"/>{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><path d="M0 -169L-47 -19L68 -21Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="39" fill="var(--ink)" stroke="none" stroke-width="0"/>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><path d="M0 -211L-75 -64L47 -51Z" fill="var(--light)" stroke="var(--ink)" stroke-width="9" /></g>
        {/each}</g>
        {:else}
          <g class="swing"><path d="M-122 -181H122L89 169H-89Z" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /><path d="M-99 -29H101L84 144H-83Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="126" cy="-126" r="71" fill="var(--shade)" stroke="var(--ink)" stroke-width="6"/></g>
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
  main { --light:oklch(91.9% 0.165 101.3); --paper: oklch(46.0% 0.226 293.5); --ink: oklch(98.9% 0.054 108.5); --spot: oklch(71.4% 0.189 44.4); --shade: oklch(65.6% 0.230 347.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-linear-gradient(18deg,transparent 0 19px,var(--shade) 19px 26px);border-radius:12px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50px}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"board title" "board caption" "board select";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  @media(min-width:940px){nav{flex-direction:column} header{text-align:right}}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.90s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(99% 0 0 0);transform:rotate(7deg) scale(1.08)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(49deg)}}
  }
</style>
