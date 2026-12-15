<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const views = ['Knock', 'Fire', 'Shape'];
  const story = ['Three heavy plates', 'A charcoal glow', 'A bell takes shape'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Forge Door</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*153)+' '+(j*0)+')'}><rect x="-214" y="-215" width="132" height="430" rx="4" fill="var(--shade)" stroke="var(--ink)" stroke-width="6" /><circle cx="-155" cy="-157" r="16" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-155" cy="144" r="16" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}<g class="swing"><circle cx="0" cy="0" r="108" fill="var(--spot)" stroke="var(--ink)" stroke-width="13"/><circle cx="0" cy="0" r="59" fill="var(--paper)" stroke="var(--ink)" stroke-width="11"/></g>
        {:else if cue===1}
          <g class="swing"><path d="M-166 78L-142 -94L-53 -19L12 -227L49 -35L124 -110L173 54Q159 218 0 208Q-196 204 -166 78" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="0" cy="101" r="75" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing"><circle cx="0" cy="129" r="71" fill="var(--spot)" stroke="none" stroke-width="0"/><path d="M-192 111Q-119 42 -116 -93Q1 -261 116 -93Q123 62 192 111Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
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
  main { --light:oklch(96.2% 0.116 104.1); --paper: oklch(26.9% 0.006 337.7); --ink: oklch(95.8% 0.037 79.1); --spot: oklch(72.7% 0.168 54.6); --shade: oklch(55.5% 0.024 71.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(45deg,var(--spot) 22%,transparent 22% 78%,var(--spot) 78%);border-radius:0 28% 0 28%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50%; min-height:10dvh;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.59s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:Metal shop;transform:translateX(-5%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:translateY(36px)}}
  }
</style>
