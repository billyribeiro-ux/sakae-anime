<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const views = ['Drop', 'Flow', 'Ring'];
  const story = ['A drop of chrome', 'A river in the mirror', 'A polished ring'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Silver Slide</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><path d="M0 -218C-394 326 397 322 0 -218" fill="var(--shade)" stroke="var(--ink)" stroke-width="8" /><ellipse cx="-41" cy="13" rx="42" ry="86" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*61)+')'}><path d="M-223 -124Q-76 -212 18 -116T230 -112" fill="none" stroke="var(--ink)" stroke-width="17" /></g>
        {/each}</g>
        {:else}
          <g class="swing"><circle cx="0" cy="0" r="202" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="141" fill="var(--shade)" stroke="none" stroke-width="0"/><path d="M127 -181 140 -112 209 -99 140 -86 127 -17 114 -86 45 -99 114 -112Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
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
  main { --light:oklch(98.1% 0.010 238.5); --paper: oklch(27.2% 0.070 264.2); --ink: oklch(94.5% 0.037 222.4); --spot: oklch(88.2% 0.156 100.2); --shade: oklch(63.3% 0.119 248.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:conic-gradient(from 142deg,var(--shade),var(--paper) 30%,var(--ink) 64%,var(--shade));border-radius:12px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50px}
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
    @keyframes unveil {from{clip-path:inset(99% 0 0 0);transform:rotate(7deg) scale(1.08)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:skewX(-13deg) scaleY(.78)}}
  }
</style>
