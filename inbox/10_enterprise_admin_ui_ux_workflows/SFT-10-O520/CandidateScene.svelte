<script lang="ts">
  import '@fontsource-variable/inter';
  let word=$state("RITUAL");
  let size=$state(100),reverse=$state(false);
  let mark=$derived(word.trim().toUpperCase()||'•');
</script>

<main>
<article>
<header><small>Sleeve stamp</small><h1>Record run</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Record run">
<g style:--face={reverse?'var(--on)':'var(--key)'} style:--dye={reverse?'var(--key)':'var(--on)'}>
{#each Array(32) as _,i (i)}
<g transform="rotate({i*11.25} 270 270)"><path d="M270 14V463" stroke-width="12" stroke="var(--wash)"/></g>
{/each}<circle cx="270" cy="270" r="181" fill="var(--face)"/><circle cx="270" cy="270" r="15" fill="var(--paper)"/><text x="270" y="216" style:font-size={Math.min(247/mark.length,120)*size/100+"px"}>{mark}</text><g transform="rotate(180 270 270)"><text x="270" y="216" style:font-size={Math.min(247/mark.length,120)*size/100+"px"}>{mark}</text></g>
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
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --wash:#f9cc4c; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:1fr;grid-template-areas:"h" "a" "c";width:min(92%,720px)}}
   article{text-align:center}figure{max-height:55dvh}figure svg{max-height:55dvh}button{border-radius:40px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}h1{font-size:clamp(32px,5vw,64px)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}

  label{display:grid;gap:5px;font-weight:600}
  input:not([type]){font:600 24px system-ui;color:var(--ink);background:transparent;border:0;border-bottom:2px solid}
  text{font-family:'Inter Variable',sans-serif;letter-spacing:-.045em;fill:var(--dye)}
  g{transition:transform .24s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
