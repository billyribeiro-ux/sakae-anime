<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let count=$state(15), weight=$state(5), dark=$state(false);
  let color=$derived(dark?'#f2f2ff':'#99c2ff');
  let d=$derived(Array.from({length:count},(_,i)=>{
   const p=i/count;
   return 'M'+(30+p*480)+' 26L512 '+(26+p*485)+'L'+(506-p*480)+' 513L28 '+(510-p*480)+'Z';
  }).join(' '));
  let file=$derived('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 540"><rect width="540" height="540" fill="#101335"/><path d="'+d+'" stroke="'+color+'" stroke-width="'+weight+'" fill="none"/></svg>');
</script>

<main>
<article>
<header><small>Line matrix</small><h1>Trellis</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Trellis">
<rect width="540" height="540" fill="var(--paper)" stroke="none"/>
<path {d} stroke={color} stroke-width={weight}/>
</svg>
</figure>
<footer>

<label>Density · {count}<input type="range" min="4" max="45" bind:value={count}/></label>
<label>Weight · {weight}<input type="range" min="1" max="16" bind:value={weight}/></label>
<button aria-pressed={dark} onclick={()=>dark=!dark}>Alternate ink</button>
<a href={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file)} download="Trellis.svg">Download SVG ↓</a>
</footer>
</article>
</main>

<style>
  main {
    --paper:#101335; --ink:#f2f2ff; --key:#99c2ff; --on:#091223; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:minmax(0,1.5fr) minmax(290px,1fr);grid-template-areas:"a h" "a c"}}
   header{text-align:center}figure{background:var(--soft);clip-path:polygon(6% 0,100% 0,100% 94%,94% 100%,0 100%,0 6%)}footer{border-block:1px dashed;padding:20px 0}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  a{display:grid;place-items:center;padding:14px;background:var(--ink);color:var(--paper);text-decoration:none;font-weight:700;min-height:48px}
  @media (hover: hover) and (pointer: fine){a:hover{text-decoration:underline}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
