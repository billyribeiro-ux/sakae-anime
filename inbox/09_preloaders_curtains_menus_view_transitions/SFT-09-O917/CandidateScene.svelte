<script lang="ts">
  import '@fontsource-variable/archivo';
  const views = ['Stack', 'Cut', 'Dance'];
  const story = ['Towers of colour', 'A block comes loose', 'The blocks take flight'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Block Party</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*156)+' '+(j*0)+')'}><rect x="-225" y="-175" width="138" height="321" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*156)+' '+(j*0)+')'}><rect x="-211" y="-91" width="112" height="191" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing"><g transform="rotate(14)"><rect x="-157" y="-161" width="314" height="322" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g><circle cx="0" cy="0" r="102" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><rect x="-39" y="-193" width="85" height="85" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="67" fill="var(--spot)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(92.9% 0.186 104.9); --paper: oklch(93.7% 0.025 83.4); --ink: oklch(23.1% 0.032 252.9); --spot: oklch(65.3% 0.216 34.1); --shade: oklch(46.6% 0.191 260.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(to bottom,var(--light) 54%,transparent 54%);border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:0;border-width:0 0 4px;}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"title board" "caption board" "select board";grid-template-columns:35fr 65fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  @media(min-width:940px){nav{flex-direction:column}}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.28s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:circle(1% at 50% 50%);transform:rotate(-9deg)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(24deg)}}
  }
</style>
