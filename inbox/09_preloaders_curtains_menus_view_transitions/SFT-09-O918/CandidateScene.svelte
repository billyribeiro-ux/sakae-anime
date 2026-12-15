<script lang="ts">
  import '@fontsource-variable/newsreader';
  const views = ['Pour', 'Steep', 'Read'];
  const story = ['Three leaves', 'A fragrant cup', 'The landscape inside'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Tea Leaves</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*120.0)+' 0 0)'}><path d="M0 0Q-135 -156 0 -213Q76 -56 0 0" fill="var(--shade)" stroke="var(--ink)" stroke-width="8" /><path d="M0 0V-123" fill="none" stroke="var(--ink)" stroke-width="7" /></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing"><circle cx="0" cy="0" r="201" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="151" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="131" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {:else}
          <path d="M-248 137L-113 -143L2 -19L112 -194L252 137Z" fill="var(--shade)" stroke="none" stroke-width="0" /><g class="swing"><circle cx="-47" cy="-116" r="84" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(91.2% 0.053 81.2); --paper: oklch(92.9% 0.042 83.9); --ink: oklch(30.8% 0.040 51.3); --spot: oklch(58.1% 0.146 39.2); --shade: oklch(60.3% 0.084 124.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-radial-gradient(circle,transparent 0 23px,var(--shade) 23px 25px);border-radius:55% 55% 4% 4%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:1.7rem 1.7rem 0 0;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.59s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:polygon(0 0,0 0,0 100%,0 100%);transform:translateY(-9%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(62deg)}}
  }
</style>
