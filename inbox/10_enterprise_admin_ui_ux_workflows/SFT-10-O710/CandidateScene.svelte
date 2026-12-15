<script lang="ts">
  import '@fontsource-variable/fraunces';
  let phrase=$state("RUN"), gap=$state(0), night=$state(false), alt=$state(false);
  let copy=$derived((phrase.trim()||'·').toUpperCase());
</script>

<main>
<article>
<header>
<b>10</b>
<h1>Scorecard</h1>
</header>
<section><h2>Race poster</h2>

<label>Headline<input maxlength="12" bind:value={phrase}/></label>
<label>Tracking {gap}<input type="range" min="-5" max="17" bind:value={gap}/></label>
<nav><button aria-pressed={alt} onclick={()=>alt=!alt}>Typeface</button><button aria-pressed={night} onclick={()=>night=!night}>Reverse</button></nav>
</section>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Scorecard">
<g class={{night,alt}} style:letter-spacing={gap+'px'}>
<rect width="540" height="540" fill="var(--stock)" stroke="none"/>
<text x="270" y="288" textLength="452" lengthAdjust="spacingAndGlyphs" style="font-size:180px">{copy}</text>{#each Array(7) as _,i (i)}
<path d="M45 {347+i*18}H495" stroke-width={3+i} stroke="var(--type)"/>
{/each}
</g>
</svg>
</figure>
</article>
</main>

<style>
  main {
    --paper:#e3e4c7; --ink:#233327; --key:#235542; --on:#f8f8e1; --wash:#d5923d; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"h" "s" "f"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.62fr minmax(300px,1fr) }}
  article{gap:0;background:var(--soft);border-radius:20px;overflow:hidden}header,section{padding:24px}figure{background:var(--wash);height:100%;min-height:320px}b{border-radius:50%}svg{display:block;width:100%;max-height:77dvh}text{font:500 36px "Fraunces Variable",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  g{--stock:var(--key);--type:var(--on)}g.night{--stock:var(--on);--type:var(--key)}text{fill:var(--type)}g.alt text{font-family:Georgia,serif;font-style:italic}input:not([type]){background:transparent;color:inherit;font:600 24px system-ui;border:0;border-bottom:2px solid}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
