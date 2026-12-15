<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let phrase=$state("NOON"), gap=$state(0), night=$state(false), alt=$state(false);
  let copy=$derived((phrase.trim()||'·').toUpperCase());
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Sun dial">
<g class={{night,alt}} style:letter-spacing={gap+'px'}>
<rect width="540" height="540" fill="var(--stock)" stroke="none"/>
{#each Array(6) as _,i (i)}
<g transform="rotate({i*60.0} 270 270)"><text x="270" y="91" textLength="203" lengthAdjust="spacingAndGlyphs" style="font-size:72px">{copy}</text></g>
{/each}<circle cx="270" cy="270" r="87" fill="var(--type)"/>
</g>
</svg>
</figure>
<header>
<b>14</b>
<h1>Sun dial</h1>
</header>
<section><h2>Circular broadside</h2>

<label>Headline<input maxlength="12" bind:value={phrase}/></label>
<label>Tracking {gap}<input type="range" min="-5" max="17" bind:value={gap}/></label>
<nav><button aria-pressed={alt} onclick={()=>alt=!alt}>Typeface</button><button aria-pressed={night} onclick={()=>night=!night}>Reverse</button></nav>
</section>
</article>
</main>

<style>
  main {
    --paper:#f2e6ce; --ink:#292725; --key:#7c471f; --on:#f6f1e0; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"f s" "f h";grid-template-columns:1.6fr minmax(302px,1fr) }}
  main{background:linear-gradient(120deg,var(--soft) 33%,transparent 33%),var(--paper)}figure{border:3px solid;box-shadow:7px 7px var(--ink);background:var(--paper)}section{background:var(--paper);padding:15px}button{box-shadow:0 3px var(--line)}svg{display:block;width:100%;max-height:77dvh}text{font:500 36px "Rethink Sans Variable",serif;stroke:none;text-anchor:middle}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  g{--stock:var(--key);--type:var(--on)}g.night{--stock:var(--on);--type:var(--key)}text{fill:var(--type)}g.alt text{font-family:Georgia,serif;font-style:italic}input:not([type]){background:transparent;color:inherit;font:600 24px system-ui;border:0;border-bottom:2px solid}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
