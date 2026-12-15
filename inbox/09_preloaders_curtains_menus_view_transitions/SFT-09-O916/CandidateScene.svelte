<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const views = ['Look', 'Call', 'Follow'];
  const story = ['A pair of eyes', 'A cat answers', 'Footprints on the stairs'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Midnight Cat</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><path d="M-199 -185L-58 -118H48L197 -183L186 44Q36 251 -180 47Z" fill="var(--paper)" stroke="var(--spot)" stroke-width="9" /><circle cx="-91" cy="-6" r="49" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-84" cy="-6" r="24" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-81" cy="-20" r="10" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="91" cy="-6" r="49" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="98" cy="-6" r="24" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="101" cy="-20" r="10" fill="var(--light)" stroke="none" stroke-width="0"/></g><path d="M-21 56H23L0 77Z" fill="var(--spot)" stroke="none" stroke-width="0" />
        {:else if cue===1}
          <g class="swing"><path d="M-179 87H-51M-168 155L-51 109M61 87H181M62 113L170 147" fill="none" stroke="var(--ink)" stroke-width="14" /><path d="M-64 7H61L0 86Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {:else}
          <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*109)+' '+(j*114)+')'}><circle cx="-121" cy="-101" r="36" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-141" cy="-161" r="17" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-95" cy="-152" r="15" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(93.2% 0.105 104.7); --paper: oklch(18.1% 0.038 294.4); --ink: oklch(90.1% 0.060 73.5); --spot: oklch(71.7% 0.139 47.6); --shade: oklch(30.8% 0.062 318.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--spot),transparent 58%);border-radius:0 28% 0 28%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50%; min-height:10dvh;}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"board title" "board select" "board caption";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.97s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(0 50% round 35%);transform:translateX(-5%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-8deg) scale(.9)}}
  }
</style>
