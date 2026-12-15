<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const views = ['Wake', 'Mix', 'Serve'];
  const story = ['The chef is asleep', 'Wake the mixers', 'Your drink is ready'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Robot Café</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <rect x="-191" y="-144" width="382" height="287" rx="61" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*171)+' '+(j*0)+')'}><rect x="-127" y="-31" width="85" height="16" rx="3" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="swing"><path d="M0 -143V-197" fill="none" stroke="var(--ink)" stroke-width="18" /><circle cx="0" cy="-202" r="36" fill="var(--spot)" stroke="none" stroke-width="0"/></g><rect x="-65" y="68" width="137" height="18" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" />
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><rect x="-38" y="-191" width="75" height="147" rx="9" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="67" fill="var(--spot)" stroke="none" stroke-width="0"/>
        {:else}
          <path d="M67 -44Q237 -80 145 39Q111 92 41 68" fill="none" stroke="var(--spot)" stroke-width="27" /><rect x="-146" y="-72" width="253" height="236" rx="65" fill="var(--ink)" stroke="none" stroke-width="0" /><g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*48)+' '+(j*0)+')'}><path d="M-73 -96Q-110 -147 -56 -206" fill="none" stroke="var(--spot)" stroke-width="11" /></g>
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
  main { --light:oklch(89.5% 0.204 123.2); --paper: oklch(24.5% 0.044 246.7); --ink: oklch(93.6% 0.010 155.1); --spot: oklch(78.9% 0.155 66.7); --shade: oklch(53.2% 0.092 190.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "caption caption" "board board" "select select";grid-template-rows:auto auto 1fr auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:repeating-linear-gradient(90deg,transparent 0 30px,var(--shade) 30px 32px);border-radius:0}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 3.52s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(50% 0);transform:scale(.88)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(-17deg)}}
  }
</style>
