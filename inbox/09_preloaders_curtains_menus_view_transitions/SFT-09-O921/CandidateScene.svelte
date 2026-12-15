<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const views = ['Wall', 'Path', 'Sun'];
  const story = ['A wall of bricks', 'A hidden staircase', 'A rooftop sunrise'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Brick Path</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*103)+')'}><rect x="-203" y="-202" width="184" height="81" rx="6" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="1" y="-202" width="183" height="81" rx="6" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="swing"><rect x="-95" y="-65" width="175" height="99" rx="6" fill="var(--ink)" stroke="var(--paper)" stroke-width="7" /></g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*53)+' '+(j*-64)+')'}><rect x="-231" y="144" width="173" height="48" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        {:else}
          <g class="swing">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*21.176)+' 0 0)'}><path d="M0 -221L-23 -92L31 -117Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="96" fill="var(--spot)" stroke="none" stroke-width="0"/><rect x="-224" y="72" width="478" height="146" rx="11" fill="var(--ink)" stroke="none" stroke-width="0" />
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
  main { --light:oklch(83.6% 0.164 81.9); --paper: oklch(91.3% 0.044 86.6); --ink: oklch(28.6% 0.025 66.5); --spot: oklch(53.5% 0.151 36.9); --shade: oklch(54.3% 0.084 62.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(to top,var(--ink) 23%,transparent 23%);border-radius:0 28% 0 28%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50%; min-height:10dvh;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 3.52s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(0 50% round 35%);transform:translateX(-5%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:translate(46px,-39px)}}
  }
</style>
