<script lang="ts">
  import '@fontsource-variable/newsreader';
  const views = ['Shore', 'Pearl', 'Tide'];
  const story = ['Bring the shell close', 'A pearl appears', 'The whole bay sings'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Shell Room</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*11.154-67)+' 0 126)'}><ellipse cx="0" cy="-32" rx="33" ry="176" fill="var(--light)" stroke="var(--spot)" stroke-width="5"/></g>
        {/each}</g><ellipse cx="0" cy="116" rx="74" ry="46" fill="var(--ink)" stroke="none" stroke-width="0"/>
        {:else if cue===1}
          <g class="swing"><circle cx="0" cy="0" r="202" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-24" cy="-36" r="159" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-91" cy="-102" r="42" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {:else}
          <g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*37)+')'}><ellipse cx="0" cy="-111" rx="208" ry="63" fill="none" stroke="var(--shade)" stroke-width="8"/></g>
        {/each}</g><circle cx="0" cy="0" r="69" fill="var(--spot)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(92.7% 0.043 53.5); --paper: oklch(94.5% 0.028 86.6); --ink: oklch(30.7% 0.042 37.8); --spot: oklch(56.2% 0.089 46.2); --shade: oklch(64.3% 0.097 31.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade) 20%,transparent 68%);border-radius:55% 55% 4% 4%}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.66s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:polygon(0 0,0 0,0 100%,0 100%);transform:translateY(-9%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:scaleX(.77) translateY(28px)}}
  }
</style>
