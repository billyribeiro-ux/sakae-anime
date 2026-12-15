<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let phrase=$state("CUT"), gap=$state(0), night=$state(false), alt=$state(false);
  let copy=$derived((phrase.trim()||'·').toUpperCase());
</script>

<main>
<article>
<header>
<b>13</b>
<h1>Cinema</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Cinema">
<g class={{night,alt}} style:letter-spacing={gap+'px'}>
<rect width="540" height="540" fill="var(--stock)" stroke="none"/>
{#each Array(3) as _,i (i)}
<g transform="translate(0 {i*163})"><text x="307" y="143" textLength="268" lengthAdjust="spacingAndGlyphs" style="font-size:124px">{copy}</text><path d="M39 67H141V146H39Z M39 48L126 21L133 40L44 68Z" fill="var(--type)" stroke="none"/><path d="M72 86L109 105L72 125Z" stroke="none" fill="var(--stock)"/>
{#each Array(7) as _,j (j)}<path d="M464 {51+j*15}H520" stroke-width={j%3?5:10} stroke="var(--type)"/>{/each}
<path d="M0 183H540" stroke="var(--type)" stroke-width="5" stroke-dasharray="11 8"/></g>
{/each}
</g>
</svg>
</figure>
<section><h2>Festival ticket</h2>

<label>Headline<input maxlength="12" bind:value={phrase}/></label>
<label>Tracking {gap}<input type="range" min="-5" max="17" bind:value={gap}/></label>
<nav><button aria-pressed={alt} onclick={()=>alt=!alt}>Typeface</button><button aria-pressed={night} onclick={()=>night=!night}>Reverse</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#e2e6df; --ink:#172535; --key:#14479a; --on:#eff8ff; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"h h" "s f";grid-template-columns:minmax(290px,1fr) 2fr }}
  article{gap:18px}header{border-block:1px solid;justify-content:center;padding:15px 0}b{order:2;border-radius:40px}figure{background:var(--soft);border:1px solid var(--line)}section{padding:10px}button{border-radius:45px}svg{display:block;width:100%;max-height:60dvh}text{font:500 36px "Jetbrains Mono Variable",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  g{--stock:var(--key);--type:var(--on)}g.night{--stock:var(--on);--type:var(--key)}text{fill:var(--type)}g.alt text{font-family:Georgia,serif;font-style:italic}input:not([type]){background:transparent;color:inherit;font:600 24px system-ui;border:0;border-bottom:2px solid}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
