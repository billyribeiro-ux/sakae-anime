<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const seed="0110100110010110".split('').map(bit=>bit==='1');
  let bits=$state([...seed]);
  function read(i:number,j:number){return bits[i%4+j%4*4]}
</script>

<main>
<article>
<header><small>Ceramic tile</small><h1>Railroad</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Railroad">
{#each Array(12) as _,i (i)}
{#each Array(12) as _,j (j)}
<g transform="translate({22.5+i*45} {22.5+j*45})" fill={read(i,j)?'var(--key)':'var(--wash)'}>
<rect x="-22" y="-22" width="44" height="44" stroke="none"/><path transform="rotate({read(i,j)?90:0})" d="M-22 -22L22 22" stroke-width="9"/>
</g>
{/each}
{/each}
</svg>
</figure>
<footer>

<p>Tap a cell to edit the repeat.</p>
<section>
 {#each bits as bit,i (i)}
 <button aria-label={'Cell '+(i+1)} aria-pressed={bit} onclick={()=>bits[i]=!bits[i]}>{bit?'●':'○'}</button>
 {/each}
</section>
<nav><button onclick={()=>bits=bits.map(b=>!b)}>Invert</button><button onclick={()=>bits=[...seed]}>Original</button></nav>
</footer>
</article>
</main>

<style>
  main {
    --paper:#061828; --ink:#dff4ff; --key:#6ee9ff; --on:#081e2b; --wash:#184d68; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   header{text-align:center}figure{background:var(--soft);clip-path:polygon(6% 0,100% 0,100% 94%,94% 100%,0 100%,0 6%)}footer{border-block:1px dashed;padding:20px 0}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  section{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}section button{padding:0;font-size:18px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
