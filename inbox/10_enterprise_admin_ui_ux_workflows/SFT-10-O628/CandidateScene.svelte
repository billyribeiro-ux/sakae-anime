<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const parts=[["Dorsal fin", 301, 112, "Look for the broad ridge above the body."], ["Tail fin", 504, 248, "The rear fan flares outward."], ["Eye", 122, 230, "A dark disk inside a pale ring."]] as const;
  let cursor=$state(0), open=$state(true);
  let item=$derived(parts[cursor]);
  function turn(i:number){cursor=(i+parts.length)%parts.length}
</script>

<main>
<article>
<header><small>Specimen　/　28</small><h1>Reef fish</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Reef fish">
<g stroke-width="4"><path d="M165 159Q242 41 399 64L339 180Z" fill="var(--light)"/>
<path d="M415 260L545 127V372Z" fill="var(--key)"/>
<path d="M47 256Q177 9 459 255Q209 493 47 256Z" fill="var(--wash)"/>
<path d="M180 164Q213 255 171 329M212 246Q335 194 322 320Z" fill="var(--key)"/>
<circle cx="122" cy="230" r="24" fill="var(--paper)"/><circle cx="122" cy="230" r="11" fill="currentColor"/></g>
<path d="M{item[1]} {item[2]}L{item[1]>300?530:70} 32" stroke-width="3" stroke-dasharray="6 5"/>
<circle cx={item[1]} cy={item[2]} r="31" stroke-width="4" stroke="var(--paper)"/>
<circle cx={item[1]} cy={item[2]} r="35" stroke-width="3" stroke="currentColor"/>
<text x={item[1]>300?551:48} y="37" fill="currentColor">{cursor+1}</text>
{#if open}<circle cx={item[1]} cy={item[2]} r="7" fill="var(--paper)"/>{/if}
</svg>
<figcaption>Fin study</figcaption>
</figure>
<section>

<nav><button aria-label="Back" onclick={()=>turn(cursor-1)}>←</button><output>{cursor+1} / {parts.length}</output><button aria-label="Next" onclick={()=>turn(cursor+1)}>→</button></nav>
<strong>{open?item[0]:'Name this part'}</strong>
<p>{open?item[3]:'Use the ring as a clue.'}</p>
<button onclick={()=>open=!open}>{open?'Hide label':'Reveal label'}</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --wash:#233e4b; --light:#7ee7c7;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  svg{max-height:51dvh}figure{border-block:1px solid}section{border:1px solid var(--line);padding:16px;background:var(--soft);border-radius:20px}article{gap:12px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  nav{align-items:center;gap:24px}nav button{font-size:21px}strong{font:500 clamp(25px,3vw,44px) Georgia}section>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
