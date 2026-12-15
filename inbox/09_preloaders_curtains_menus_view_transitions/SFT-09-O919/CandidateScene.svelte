<script lang="ts">
  import '@fontsource-variable/unbounded';
  const views = ['Pad', 'Bass', 'Drop'];
  const story = ['The silent pad', 'A wave of bass', 'Confetti shower'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Drum Pad</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><rect x="-194" y="-191" width="388" height="382" rx="14" fill="var(--shade)" stroke="var(--ink)" stroke-width="12" /><circle cx="0" cy="0" r="133" fill="var(--spot)" stroke="var(--ink)" stroke-width="9"/><text x="0" y="38" text-anchor="middle" textLength="166" lengthAdjust="spacingAndGlyphs" font-size="104" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 0 38)" >GO</text></g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*20.0)+' 0 0)'}><rect x="-12" y="-204" width="22" height="117" rx="0" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="82" fill="var(--ink)" stroke="none" stroke-width="0"/>
        {:else}
          <g class="swing">{#each Array.from({length:38},(_,index)=>index) as j (j)}
          <rect x={j*83%440-220} y={j*73%401-203} width="20" height="43" fill={j%3?"var(--ink)":"var(--shade)"}/>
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
  main { --light:oklch(53.6% 0.259 295.7); --paper: oklch(94.9% 0.203 115.3); --ink: oklch(17.8% 0.002 286.2); --spot: oklch(98.7% 0.028 111.3); --shade: oklch(69.8% 0.168 36.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-linear-gradient(-45deg,transparent 0 19px,var(--ink) 19px 26px);border-radius:0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;box-shadow:4px 5px var(--shade)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"caption board" "title board" "select board";grid-template-columns:39fr 61fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  article{padding:1em 0;border-block:1px solid}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.90s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(50% 0);transform:scale(.88)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:scale(.76)}}
  }
</style>
