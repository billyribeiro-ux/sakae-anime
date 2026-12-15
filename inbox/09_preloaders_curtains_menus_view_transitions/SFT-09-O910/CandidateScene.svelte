<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const views = ['Glass', 'Focus', 'Crystal'];
  const story = ['A curious lens', 'One drop in focus', 'A six-pointed crystal'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Snow Lens</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><circle cx="-31" cy="-46" r="146" fill="var(--light)" stroke="var(--ink)" stroke-width="31"/><path d="M73 69L199 197" fill="none" stroke="var(--ink)" stroke-width="42" /><circle cx="-59" cy="-61" r="51" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {:else if cue===1}
          <g class="swing"><path d="M0 -224C-391 229 391 229 0 -224" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="-51" cy="31" r="33" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><path d="M0 0V-223M-55 -178L0 -112L55 -178" fill="none" stroke="var(--ink)" stroke-width="16" /></g>
        {/each}</g>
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
  main { --light:oklch(99.3% 0.002 345.2); --paper: oklch(91.9% 0.034 210.2); --ink: oklch(27.6% 0.054 257.6); --spot: oklch(56.6% 0.111 254.3); --shade: oklch(61.4% 0.093 248.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 69%);border-radius:12px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50px}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"title caption" "board board" "select select";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  header{text-align:center}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.28s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(99% 0 0 0);transform:rotate(7deg) scale(1.08)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-19deg) scale(1.1)}}
  }
</style>
