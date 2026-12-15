<script lang="ts">
  import '@fontsource-variable/fraunces';
  const views = ['Pick', 'Play', 'Encore'];
  const story = ['The first berries', 'A pair of maracas', 'A leafy crown'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Berry Band</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><path d="M-124 58L0 -182L119 51M0 -182Q92 -259 158 -140Q61 -125 0 -182Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="9" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*226)+' '+(j*0)+')'}><circle cx="-113" cy="85" r="106" fill="var(--spot)" stroke="var(--ink)" stroke-width="8"/><circle cx="-138" cy="46" r="15" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*209)+' '+(j*0)+')'}><rect x="-127" y="-51" width="43" height="264" rx="14" fill="var(--ink)" stroke="none" stroke-width="0" /><ellipse cx="-105" cy="-99" rx="81" ry="113" fill="var(--spot)" stroke="var(--ink)" stroke-width="7"/></g>
        {/each}</g>
        {:else}
          <g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="-118" rx="52" ry="85" fill="var(--shade)" stroke="var(--ink)" stroke-width="5"/></g>
        {/each}</g><circle cx="0" cy="0" r="82" fill="var(--spot)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(96.2% 0.052 91.8); --paper: oklch(91.8% 0.076 94.5); --ink: oklch(31.5% 0.024 100.8); --spot: oklch(61.7% 0.206 27.7); --shade: oklch(67.9% 0.121 133.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(37deg,var(--shade) 34%,transparent 34%);border-radius:55% 55% 4% 4%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:1.7rem 1.7rem 0 0;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.97s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:polygon(0 0,0 0,0 100%,0 100%);transform:translateY(-9%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(12deg) translateY(-15px)}}
  }
</style>
