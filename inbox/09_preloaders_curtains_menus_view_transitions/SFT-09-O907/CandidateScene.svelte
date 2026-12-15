<script lang="ts">
  import '@fontsource-variable/archivo';
  const views = ['Door', 'Dial', 'Call'];
  const story = ['The last phone booth', 'Turn the dial', 'A call from the sea'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Blue Booth</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <rect x="-147" y="-225" width="294" height="450" rx="6" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="-116" y="-177" width="229" height="291" rx="2" fill="var(--light)" stroke="none" stroke-width="0" /><g class="swing"><path d="M-82 -115Q-5 -173 77 -118L51 -69L-51 -71Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="0" cy="22" r="66" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="0" cy="22" r="29" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {:else if cue===1}
          <circle cx="0" cy="0" r="202" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36.0)+' 0 0)'}><circle cx="0" cy="-142" r="34" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g><circle cx="0" cy="0" r="81" fill="var(--spot)" stroke="none" stroke-width="0"/>
        {:else}
          <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*54)+')'}><path d="M-222 -130Q-121 -207 -25 -130T177 -130" fill="none" stroke="var(--ink)" stroke-width="26" /></g>
        {/each}</g><circle cx="111" cy="-123" r="58" fill="var(--spot)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(94.8% 0.036 100.1); --paper: oklch(86.0% 0.150 93.0); --ink: oklch(42.4% 0.174 263.1); --spot: oklch(57.4% 0.195 31.7); --shade: oklch(68.9% 0.089 256.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(122deg,var(--shade) 45%,transparent 45%);border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:0;border-width:0 0 4px;}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"board title" "board select" "board caption";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 3.52s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:circle(1% at 50% 50%);transform:rotate(-9deg)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-14deg)}}
  }
</style>
