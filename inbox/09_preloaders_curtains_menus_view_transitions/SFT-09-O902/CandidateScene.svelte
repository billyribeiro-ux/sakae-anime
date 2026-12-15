<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const views = ['Fold', 'Lift', 'Land'];
  const story = ['A letter from shore', 'Wings of paper', 'An island in the mist'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Paper Flight</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><rect x="-224" y="-127" width="448" height="254" rx="11" fill="var(--light)" stroke="var(--ink)" stroke-width="6" /><path d="M-221 -121L0 27L224 -127" fill="none" stroke="var(--ink)" stroke-width="7" /><circle cx="0" cy="34" r="53" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {:else if cue===1}
          <g class="swing"><path d="M-242 -169L221 -28L-132 166L-37 2Z" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /><path d="M-132 166L-37 2L222 -28Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {:else}
          <circle cx="118" cy="-65" r="92" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><path d="M-232 106L-77 -117L192 106Z" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*27)+')'}><rect x="-199" y="116" width="398" height="7" rx="3" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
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
  main { --light:oklch(98.7% 0.021 95.3); --paper: oklch(92.4% 0.033 93.5); --ink: oklch(29.0% 0.035 210.6); --spot: oklch(54.0% 0.159 30.5); --shade: oklch(67.2% 0.042 155.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 70%);border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:0;border-width:0 0 4px;}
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
    @keyframes unveil {from{clip-path:circle(1% at 50% 50%);transform:rotate(-9deg)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-14deg) translateY(-29px)}}
  }
</style>
