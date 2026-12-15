<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let word=$state("LOCAL");
  let size=$state(100),reverse=$state(false);
  let mark=$derived(word.trim().toUpperCase()||'•');
</script>

<main>
<article>
<header><small>Souvenir proof</small><h1>Cup print</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Cup print">
<g style:--face={reverse?'var(--on)':'var(--key)'} style:--dye={reverse?'var(--key)':'var(--on)'}>
<path d="M391 179C556 146 529 353 386 339" stroke-width="34" stroke="var(--face)"/><path d="M76 129H416L384 426Q248 459 110 426Z" fill="var(--face)" stroke-width="4"/><ellipse cx="246" cy="130" rx="170" ry="41" fill="var(--paper)" stroke-width="5"/><g transform="translate(-24 0)"><text x="270" y="326" style:font-size={Math.min(275/mark.length,120)*size/100+"px"}>{mark}</text></g>
</g>
</svg>
</figure>
<footer>

<label>Legend<input maxlength="9" bind:value={word} /></label>
<label>Scale　{size}%<input type="range" min="60" max="136" bind:value={size}/></label>
<button aria-pressed={reverse} onclick={()=>reverse=!reverse}>Invert ink　◒</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#0c1624; --ink:#e4eeff; --key:#9cd8ff; --on:#17172a; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "c" "a"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(272px,1fr) minmax(0,1.3fr);grid-template-areas:"h a" "c a"}}
   main{background:linear-gradient(30deg,var(--soft) 26%,transparent 26%),var(--paper)}figure{border:8px solid var(--ink);outline:1px solid;outline-offset:4px}header{padding-top:18px;border-top:6px solid var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}

  label{display:grid;gap:5px;font-weight:600}
  input:not([type]){font:600 24px system-ui;color:var(--ink);background:transparent;border:0;border-bottom:2px solid}
  text{font-family:'Plus Jakarta Sans Variable',sans-serif;letter-spacing:-.045em;fill:var(--dye)}
  g{transition:transform .24s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
