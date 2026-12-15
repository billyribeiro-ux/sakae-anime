<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const headline = 'AURIC';
</script>

<main>
  <header><span>Lighting office</span><span>Issue 20</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      {#each Array.from({length:22},(_,index)=>index) as j (j)}
          <path d="M0 32Q96 170 212 45V238Q149 72 0 205Z" transform={'translate('+(j*32-61)+' 18)'} fill={'oklch(71% .21 '+(243+j*6)+')'}/>
        {/each}
    </svg>
  </div>
  <h2>New colours by night</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>Lighting office</strong>
    <h3>New colours by night</h3>
    <p>The canal receives an array of light catching sails.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.7% 0.072 289.8); --ink: oklch(93.2% 0.033 256.8); --spot: oklch(91.6% 0.108 183.1); --shade: oklch(70.8% 0.185 18.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"letters" "agency" "story" "picture" "action"; grid-template-rows:1fr auto auto 1.2fr auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(15.4vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {border-bottom:.08em solid; background:var(--ink);color:var(--paper)} b:nth-child(3n){background:var(--spot)}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:right }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; background:linear-gradient(64deg,var(--paper) 70%,color-mix(in oklch,var(--shade) 24%,transparent) 70%) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency story" "picture story" "picture action" "letters letters";grid-template-rows:auto .68fr auto 1fr;grid-template-columns:55fr 45fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(4.4vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 2.86s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:translateY(-11%) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(2%)} }
  }
h1 {margin-top:3dvh; pointer-events:none} main > button {z-index:1}
  main{background:radial-gradient(circle at 24% 17%,var(--shade),var(--paper) 46%)}
  div{background:repeating-linear-gradient(41deg,transparent 0 21px,oklch(80% .16 300/.24) 21px 23px);border-radius:50% 0;rotate:-5deg}
  h2{font-style:italic; color:var(--spot)}
  b {background:transparent;border-radius:50%;border:2px solid var(--ink);color:var(--ink)}
  b:nth-child(3n){color:var(--paper)}
  b:nth-child(even){translate:0 -12%}
  h1{margin-top:6dvh}
</style>
