<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const views = ['Sugar', 'Swirl', 'Cloud'];
  const story = ['A paper cone', 'Ribbons of spun sugar', 'A cloud on a stick'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Candy Floss</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><path d="M-149 -144L0 221L149 -144Z" fill="var(--light)" stroke="var(--ink)" stroke-width="8" /><ellipse cx="0" cy="-139" rx="148" ry="51" fill="var(--spot)" stroke="var(--ink)" stroke-width="7"/><path d="M-95 -16L133 -101M-54 83L97 -43M-29 147L42 70" fill="none" stroke="var(--ink)" stroke-width="12" /></g>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*45)+')'}><ellipse cx="0" cy="-142" rx="196" ry="61" fill="none" stroke="var(--ink)" stroke-width="9"/></g>
        {/each}</g>
        {:else}
          <rect x="-17" y="11" width="34" height="217" rx="0" fill="var(--light)" stroke="var(--ink)" stroke-width="6" /><g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*91)+' '+(j*0)+')'}><circle cx="-94" cy="-48" r="104" fill="var(--shade)" stroke="var(--ink)" stroke-width="5"/></g>
        {/each}<circle cx="0" cy="-132" r="106" fill="var(--shade)" stroke="var(--ink)" stroke-width="5"/></g>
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
  main { --light:oklch(96.7% 0.047 92.6); --paper: oklch(88.9% 0.051 353.3); --ink: oklch(30.5% 0.137 302.7); --spot: oklch(67.6% 0.164 3.1); --shade: oklch(71.7% 0.144 351.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-conic-gradient(from 22deg,var(--shade) 0deg 9deg,transparent 9deg 18deg);border-radius:12px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50px}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.66s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(99% 0 0 0);transform:rotate(7deg) scale(1.08)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(11deg) translateY(16px)}}
  }
</style>
