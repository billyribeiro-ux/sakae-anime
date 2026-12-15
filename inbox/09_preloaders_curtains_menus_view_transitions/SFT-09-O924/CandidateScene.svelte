<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const views = ['Panel', 'Turn', 'Stars'];
  const story = ['The docking panel', 'Rotate the release', 'Stars beyond the glass'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Air Lock</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <rect x="-223" y="-178" width="446" height="356" rx="41" fill="var(--shade)" stroke="var(--ink)" stroke-width="8" /><g class="swing">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><rect x="-11" y="-139" width="22" height="55" rx="2" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="52" fill="var(--spot)" stroke="none" stroke-width="0"/></g>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*354)+' '+(j*0)+')'}><circle cx="-177" cy="-132" r="17" fill="var(--paper)" stroke="none" stroke-width="0"/><circle cx="-177" cy="136" r="17" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}
        {:else if cue===1}
          <g class="swing"><circle cx="0" cy="0" r="202" fill="var(--ink)" stroke="none" stroke-width="0"/>{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><path d="M0 0V-159" fill="none" stroke="var(--paper)" stroke-width="26" /></g>
        {/each}</g>
        {:else}
          <g class="swing">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*32.727)+' 0 0)'}><path d="M0 -213 8 -167 54 -159 8 -151 0 -105 -8 -151 -54 -159 -8 -167Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M0 -97 23 -23 97 0 23 23 0 97 -23 23 -97 0 -23 -23Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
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
  main { --light:oklch(74.9% 0.128 271.7); --paper: oklch(22.5% 0.031 221.6); --ink: oklch(92.2% 0.070 171.2); --spot: oklch(95.0% 0.193 117.9); --shade: oklch(44.3% 0.049 210.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"board board" "title title" "caption caption" "select select";grid-template-rows:1fr auto auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(131deg,var(--shade) 13%,transparent 13% 87%,var(--shade) 87%);border-radius:0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;box-shadow:4px 5px var(--shade)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"title select" "board board" "caption caption";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  article{text-align:center}
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.28s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(50% 0);transform:scale(.88)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-35deg)}}
  }
</style>
