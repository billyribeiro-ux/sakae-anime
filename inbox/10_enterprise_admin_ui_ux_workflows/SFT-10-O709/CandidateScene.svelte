<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let phrase=$state("BOX"), gap=$state(0), night=$state(false), alt=$state(false);
  let copy=$derived((phrase.trim()||'·').toUpperCase());
</script>

<main>
<article>
<header>
<b>09</b>
<h1>Axis</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Axis">
<g class={{night,alt}} style:letter-spacing={gap+'px'}>
<rect width="540" height="540" fill="var(--stock)" stroke="none"/>
{#each Array(4) as _,i (i)}
<g transform="translate({123+i*104} 0) rotate(90)"><text x="270" y="0" textLength="452" lengthAdjust="spacingAndGlyphs" style="font-size:97px">{copy}</text></g>
{/each}
</g>
</svg>
</figure>
<section><h2>Spine type</h2>

<label>Headline<input maxlength="12" bind:value={phrase}/></label>
<label>Tracking {gap}<input type="range" min="-5" max="17" bind:value={gap}/></label>
<nav><button aria-pressed={alt} onclick={()=>alt=!alt}>Typeface</button><button aria-pressed={night} onclick={()=>night=!night}>Reverse</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#211624; --ink:#f8e4da; --key:#fdbc63; --on:#2c111a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(305px,1fr) 1.7fr }}
  header{border-block:3px double;padding:12px 0}section{border-bottom:2px solid;padding-bottom:16px}figure{background:radial-gradient(circle,var(--soft) 57%,transparent 57.1%)}b,button{border-radius:48px}svg{display:block;width:100%;max-height:77dvh}text{font:500 36px "Space Grotesk Variable",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  g{--stock:var(--key);--type:var(--on)}g.night{--stock:var(--on);--type:var(--key)}text{fill:var(--type)}g.alt text{font-family:Georgia,serif;font-style:italic}input:not([type]){background:transparent;color:inherit;font:600 24px system-ui;border:0;border-bottom:2px solid}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
