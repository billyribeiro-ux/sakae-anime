<script lang="ts">
  import '@fontsource-variable/newsreader';
  const headline = 'Forum';
</script>

<main>
  <header><span>Civic square</span><span>Issue 03</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <path d="M0 0V-146Q25 -292 77 -146V0" fill="none" stroke={j%3?'var(--ink)':'var(--shade)'} stroke-width="26" transform={'translate('+(12+j*100)+' 302)'}/>
        {/each}<circle cx="398" cy="169" r="86" fill="var(--spot)"/>
    </svg>
  </div>
  <h2>The city speaks</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Civic square</strong>
    <h3>The city speaks</h3>
    <p>An acoustic canopy opens over the new debating floor.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.7% 0.016 73.7); --ink: oklch(25.4% 0.015 302.4); --spot: oklch(46.6% 0.127 24.6); --shade: oklch(44.1% 0.069 251.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"agency" "story" "picture" "letters" "action"; grid-template-rows:auto auto 1fr 1fr auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(15.4vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b { border:2px solid; border-radius:8px;box-shadow:4px 4px var(--shade) } b:nth-child(even){translate:0 -9%}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:center }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; rotate:-3deg }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency agency" "letters letters" "story picture" "action picture";grid-template-rows:auto 1fr .72fr auto;grid-template-columns:45fr 55fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(4.4vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.54s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:rotateY(24deg) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(0%)} }
  }
</style>
