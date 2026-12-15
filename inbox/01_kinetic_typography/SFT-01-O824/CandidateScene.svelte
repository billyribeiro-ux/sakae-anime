<script lang="ts">
  import '@fontsource-variable/unbounded';
  const headline = 'SURGE';
</script>

<main>
  <header><span>Energy hall</span><span>Issue 24</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(25.714*j-0)+' 401 166)'}><path d="M401 118Q309 45 460 24L396 141" fill="var(--shade)"/></g>
        {/each}<path d="M11 160H269M541 160H790" fill="none" stroke="var(--shade)" stroke-width="37" /><circle cx="401" cy="166" r="39" fill="var(--ink)"/>
    </svg>
  </div>
  <h2>Power from the tide</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Energy hall</strong>
    <h3>Power from the tide</h3>
    <p>The downstream turbine draws its first current from the estuary.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"letters" "agency" "story" "picture" "action"; grid-template-rows:1fr auto auto 1.2fr auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(13.2vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-bottom:.08em solid; background:var(--ink);color:var(--paper)} b:nth-child(3n){background:var(--spot)}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:center }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; background:linear-gradient(64deg,var(--paper) 70%,color-mix(in oklch,var(--shade) 24%,transparent) 70%) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency story" "picture story" "picture action" "letters letters";grid-template-rows:auto .68fr auto 1fr;grid-template-columns:55fr 45fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(3.7vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.86s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:translateY(-11%) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(1%)} }
  }
b:nth-child(3n){color:var(--ink)}
</style>
