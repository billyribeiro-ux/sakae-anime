<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const views = ['Reed', 'Nest', 'Sky'];
  const story = ['A moving reed', 'An egg in the grass', 'White wings at last'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Crane Song</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <circle cx="42" cy="-24" r="159" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*61)+' '+(j*0)+')'}><path d="M-122 225Q-75 59 -126 -155" fill="none" stroke="var(--ink)" stroke-width="7" /><ellipse cx="-124" cy="-129" rx="13" ry="61" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing"><ellipse cx="0" cy="-29" rx="114" ry="160" fill="var(--light)" stroke="var(--ink)" stroke-width="7"/></g>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*27)+')'}><ellipse cx="0" cy="76" rx="201" ry="45" fill="none" stroke="var(--shade)" stroke-width="12"/></g>
        {/each}
        {:else}
          <g class="swing"><path d="M-225 -128Q-62 -131 0 -27Q92 -142 243 -92Q98 -82 0 108Q-71 -74 -225 -128Z" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /></g>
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
  main { --light:oklch(99.4% 0.027 106.9); --paper: oklch(93.6% 0.022 95.3); --ink: oklch(25.6% 0.024 218.4); --spot: oklch(64.1% 0.189 34.6); --shade: oklch(69.0% 0.033 131.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(to top,var(--shade) 17%,transparent 17%);border-radius:50%}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.90s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:circle(1% at 50% 50%);transform:rotate(-9deg)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:skewX(9deg)}}
  }
</style>
