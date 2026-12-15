<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const views = ['Night', 'Rise', 'Day'];
  const story = ['The moon slips away', 'The sun returns', 'Morning in the park'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Afterglow</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <g class="swing"><circle cx="-66" cy="-26" r="178" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-126" cy="-79" r="137" fill="var(--paper)" stroke="none" stroke-width="0"/></g><path d="M112 -116 128 -60 184 -44 128 -28 112 28 96 -28 40 -44 96 -60Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M153 -175 162 -141 196 -132 162 -123 153 -89 144 -123 110 -132 144 -141Z" fill="var(--ink)" stroke="none" stroke-width="0" />
        {:else if cue===1}
          <g class="swing">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*21.176)+' 0 0)'}><path d="M0 -221L-23 -92L31 -117Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="96" fill="var(--spot)" stroke="none" stroke-width="0"/><rect x="-239" y="65" width="478" height="124" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" />
        {:else}
          <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*164)+' '+(j*0)+')'}><path d="M-174 144V-41" fill="none" stroke="var(--ink)" stroke-width="19" /><circle cx="-174" cy="-41" r="74" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g><circle cx="99" cy="-143" r="66" fill="var(--spot)" stroke="none" stroke-width="0"/>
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
  main { --light:oklch(92.3% 0.099 91.9); --paper: oklch(34.2% 0.133 295.2); --ink: oklch(94.8% 0.018 54.0); --spot: oklch(78.4% 0.148 66.9); --shade: oklch(69.1% 0.164 358.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:linear-gradient(6deg,var(--shade) 5%,transparent 58%);border-radius:12px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:50px}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 2.59s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:inset(99% 0 0 0);transform:rotate(7deg) scale(1.08)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(23deg)}}
  }
</style>
