<script lang="ts">
  import '@fontsource-variable/unbounded';
  const views = ['Load', 'Read', 'Print'];
  const story = ['A card full of holes', 'Machine language', 'A fresh ticket'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Punch Card</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><rect x="-247" y="-164" width="494" height="328" rx="4" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*66)+' '+(j*0)+')'}><rect x="-189" y="-114" width="30" height="73" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /><rect x="-160" y="30" width="32" height="101" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*96)+')'}><text x="0" y="-121" text-anchor="middle" textLength="437" lengthAdjust="spacingAndGlyphs" font-size="78" fill="var(--spot)" stroke="none" stroke-width="0" transform="rotate(0 0 -121)" >101101</text></g>
        {/each}</g>
        {:else}
          <g class="swing"><rect x="-198" y="-139" width="397" height="278" rx="11" fill="var(--spot)" stroke="none" stroke-width="0" /><text x="0" y="51" text-anchor="middle" textLength="352" lengthAdjust="spacingAndGlyphs" font-size="166" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 0 51)" >001</text></g>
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
  main { --light:oklch(93.5% 0.214 122.5); --paper: oklch(64.6% 0.211 33.8); --ink: oklch(21.7% 0.037 318.0); --spot: oklch(97.4% 0.034 90.5); --shade: oklch(68.0% 0.169 41.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-linear-gradient(147deg,transparent 0 23px,var(--shade) 23px 34px);border-radius:0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;box-shadow:4px 5px var(--shade)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.97s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(50% 0);transform:scale(.88)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:skewY(10deg)}}
  }
</style>
