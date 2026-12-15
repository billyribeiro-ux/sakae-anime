<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const views = ['Gate', 'Turn', 'Enter'];
  const story = ['An iron key', 'The lock wakes', 'The vault of stars'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Lock Tower</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <circle cx="0" cy="0" r="202" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing"><g transform="rotate(-39)"><circle cx="-101" cy="-4" r="81" fill="none" stroke="var(--spot)" stroke-width="34"/><path d="M-23 -4H199V66M122 0V50" fill="none" stroke="var(--spot)" stroke-width="34" /></g></g>
        {:else if cue===1}
          <circle cx="0" cy="0" r="202" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><circle cx="0" cy="-50" r="77" fill="var(--ink)" stroke="none" stroke-width="0"/><path d="M0 -57L57 106H-57Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {:else}
          <circle cx="0" cy="0" r="202" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><path d="M0 -213 8 -167 54 -159 8 -151 0 -105 -8 -151 -54 -159 -8 -167Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><path d="M0 -113 22 -30 107 -35 35 11 66 91 0 37 -66 91 -35 11 -107 -35 -22 -30Z" fill="var(--light)" stroke="none" stroke-width="0" />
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
  main { --light:oklch(97.5% 0.063 101.7); --paper: oklch(90.7% 0.049 83.3); --ink: oklch(31.1% 0.010 48.4); --spot: oklch(79.6% 0.152 74.5); --shade: oklch(60.4% 0.096 54.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(118deg,var(--shade) 50%,transparent 50%);border-radius:0 28% 0 28%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50%; min-height:10dvh;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.66s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(0 50% round 35%);transform:translateX(-5%)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(47deg)}}
  }
</style>
