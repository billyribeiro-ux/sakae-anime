<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const views = ['Seal', 'Write', 'Send'];
  const story = ['A flower in the wax', 'A brush draws a line', 'Snow over the valley'];
  let cue = $state(0);
</script>

<main>
  <header><small>Behind the curtain</small><h1>Snow Letter</h1></header>
  <section aria-label="Stage">
    {#key cue}
      <svg viewBox="-298 -258 596 516" role="img" aria-label={story[cue]}>
        {#if cue===0}
          <path d="M-278 0H279M0 -220V209" fill="none" stroke="var(--spot)" stroke-width="9" /><circle cx="0" cy="0" r="138" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><ellipse cx="0" cy="-57" rx="19" ry="53" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        {:else if cue===1}
          <g class="swing"><path d="M-191 72Q-166 -203 36 -126Q259 -31 31 89L199 152" fill="none" stroke="var(--ink)" stroke-width="28" /></g>
        {:else}
          <g class="swing"><path d="M-231 128L-52 -129L201 128Z" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M-110 -41L-52 -129L33 -41Z" fill="var(--light)" stroke="none" stroke-width="0" /><circle cx="125" cy="-107" r="61" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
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
  main { --light:oklch(98.5% 0.008 349.2); --paper: oklch(90.6% 0.017 106.7); --ink: oklch(28.6% 0.005 174.1); --spot: oklch(53.2% 0.149 29.5); --shade: oklch(67.5% 0.021 192.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;overflow:clip;padding:5dvh 5vw;display:grid;grid-template-areas:"title title" "board board" "caption caption" "select select";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 4vw}
  header {grid-area:title}
  h1,p {line-height:1.05;margin:.16em 0 0;letter-spacing:-.03em}
  h1 {font-size:clamp(2.15rem,9vw,6rem)}
  p {font-size:clamp(1.35rem,5vw,3.4rem)}
  section {position:relative;grid-area:board;min-height:0;overflow:hidden;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/12px 12px;border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  small {font:600 clamp(.82rem,1.2vw,1.3rem)/1.28 system-ui;text-transform:uppercase;letter-spacing:.12em}
  nav {display:flex;grid-area:select;gap:8px;align-self:center}
  button {flex:1;font-size:clamp(.91rem,1.4vw,1.55rem);min-height:7dvh;padding:0 .25em;border-radius:0;border-width:0 0 4px;}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:shift 1.66s ease-in-out infinite alternate}
    @keyframes unveil {from{clip-path:circle(1% at 50% 50%);transform:rotate(-9deg)}}
    @keyframes cue {from{opacity:0;translate:0 1em}}
    @keyframes shift {to{transform:rotate(18deg)}}
  }
</style>
