<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const views = ['Listen', 'Find', 'Reply'];
  const story = ['Search for a signal', 'A voice at midnight', 'Reply in Morse'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Radial Relay</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36)+')'}><ellipse cx="0" cy="-5" rx="61" ry="200" fill="none" stroke="var(--ink)" stroke-width="6"/></g>
        {/each}</g><circle cx="0" cy="0" r="82" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="19" fill="var(--paper)" stroke="none" stroke-width="0"/>
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <rect x={-237+j*32} width="18" y={-50-j*29%115} height={100+2*(j*29%115)} rx="8" fill="var(--ink)"/>
        {/each}</g>
        {:else}
          <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*144)+' '+(j*0)+')'}><circle cx="-144" cy="-86" r="29" fill="var(--spot)" stroke="none" stroke-width="0"/><rect x="-181" y="-26" width="86" height="36" rx="16" fill="var(--light)" stroke="none" stroke-width="0" /><circle cx="-144" cy="86" r="29" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(70.7% 0.186 30.4); --paper: oklch(17.7% 0.062 266.1); --ink: oklch(97.9% 0.029 177.8); --spot: oklch(88.3% 0.210 136.9); --shade: oklch(41.1% 0.115 268.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:conic-gradient(from 70deg at 50% 50%,transparent,var(--shade),transparent);border-radius:0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;box-shadow:4px 5px var(--shade)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper);border-color:var(--ink)}
  @media(min-width:940px){
    main {grid-template-areas:"board title" "board select" "board caption";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw}
    h1 {font-size:min(5.3vw,11dvh)}
    p {font-size:min(3.6vw,7dvh)}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:unveil .69s cubic-bezier(.27,.01,.22,1)}
    p {animation:cue .48s ease-out}
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.59s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(50% 0);transform:scale(.88)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(72deg)}}
  }
</style>
