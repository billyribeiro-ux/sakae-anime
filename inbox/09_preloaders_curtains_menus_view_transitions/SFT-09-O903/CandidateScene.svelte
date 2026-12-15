<script lang="ts">
  import '@fontsource-variable/fraunces';
  const views = ['Shade', 'Glow', 'Flight'];
  const story = ['A little table lamp', 'A moth finds the light', 'Wings in the dark'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Moth House</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <path d="M0 -34V171M-123 171H123" fill="none" stroke="var(--ink)" stroke-width="26" /><g class="swing"><circle cx="0" cy="12" r="77" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-127 -186H127L208 5H-208Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="9" /></g>
        {:else if cue===1}
          <circle cx="0" cy="0" r="202" fill="var(--light)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*140)+' '+(j*0)+')'}><ellipse cx="-70" cy="0" rx="56" ry="92" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}<ellipse cx="0" cy="0" rx="19" ry="102" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*204)+' '+(j*0)+')'}><ellipse cx="-102" cy="-47" rx="94" ry="103" fill="var(--spot)" stroke="none" stroke-width="0"/><ellipse cx="-96" cy="94" rx="72" ry="68" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-107" cy="-42" r="36" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g><ellipse cx="0" cy="0" rx="23" ry="144" fill="var(--ink)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(89.3% 0.139 95.4); --paper: oklch(24.6% 0.027 111.4); --ink: oklch(96.1% 0.068 96.6); --spot: oklch(74.0% 0.151 50.0); --shade: oklch(48.9% 0.066 131.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse at 50% 82%,var(--shade),transparent 71%);border-radius:55% 55% 4% 4%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:1.7rem 1.7rem 0 0;}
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
    @keyframes unveil {from{clip-path:polygon(0 0,0 0,0 100%,0 100%);transform:translateY(-9%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:skewX(-8deg) scaleX(.82)}}
  }
</style>
