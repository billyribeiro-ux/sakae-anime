<script lang="ts">
  import '@fontsource-variable/newsreader';
  const seed="0101101001011010".split('').map(bit=>bit==='1');
  let bits=$state([...seed]);
  function read(i:number,j:number){return bits[i%4+j%4*4]}
</script>

<main>
<article>
<header><small>Textile sample</small><h1>Brocade</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Brocade">
{#each Array(12) as _,i (i)}
{#each Array(12) as _,j (j)}
<g transform="translate({22.5+i*45} {22.5+j*45})" fill={read(i,j)?'var(--key)':'var(--wash)'}>
<path d="M-20 0L0 -20L20 0L0 20Z" stroke-width="2"/><path d="M-11 0H11M0 -11V11" stroke="var(--paper)" stroke-width={read(i,j)?4:10}/>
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
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --wash:#a3ad8f; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   figure{border-radius:8%}small{color:var(--key)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}
  section{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}section button{padding:0;font-size:18px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
