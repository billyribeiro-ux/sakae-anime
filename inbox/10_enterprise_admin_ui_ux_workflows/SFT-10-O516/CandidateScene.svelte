<script lang="ts">
  import '@fontsource-variable/archivo';
  let word=$state("MALT");
  let size=$state(100),reverse=$state(false);
  let mark=$derived(word.trim().toUpperCase()||'•');
</script>

<main>
<article>
<header><small>Label proof</small><h1>Bottle type</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Bottle type">
<g style:--face={reverse?'var(--on)':'var(--key)'} style:--dye={reverse?'var(--key)':'var(--on)'}>
<path d="M214 25H326V138Q330 174 408 212V490Q408 514 384 514H156Q132 514 132 490V212Q210 174 214 138Z" fill="var(--wash)" stroke-width="4"/><rect x="205" y="18" width="130" height="49" rx="8" fill="currentColor"/>
<rect x="133" y="235" width="274" height="194" fill="var(--face)"/>
<path d="M142 250H398M142 412H398" stroke="var(--dye)" stroke-width="2"/>
<text x="270" y="352" style:font-size={Math.min(258/mark.length,120)*size/100+"px"}>{mark}</text>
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
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --wash:#131583; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"h" "a" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.5fr) minmax(316px,1fr);grid-template-areas:"a h" "a c"}}
   footer{padding:clamp(18px,2vw,36px);border-radius:26px;background:var(--soft);box-shadow:0 2px 0 var(--line),0 20px 40px #0001}
   figure{border-radius:8%}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}

  label{display:grid;gap:5px;font-weight:600}
  input:not([type]){font:600 24px system-ui;color:var(--ink);background:transparent;border:0;border-bottom:2px solid}
  text{font-family:'Archivo Variable',sans-serif;letter-spacing:-.045em;fill:var(--dye)}
  g{transition:transform .24s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
