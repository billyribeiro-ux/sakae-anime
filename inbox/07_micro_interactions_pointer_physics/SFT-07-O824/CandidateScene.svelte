<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let open=$state(false),lit=$state(true),line=$state(0);
  const names=['Bay','Park','Moon'];
</script>

<main>
<article>
<header><span>◉　Metro–24</span><h1>Air post</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Air post">
<g style:--glow={lit?'#ffdc73':'var(--ink)'}>
<path d="M42 357V159H174L217 126H415L559 257V357Z" fill="var(--key)" stroke-width="6"/><path d="M437 189L517 258H405V189Z" fill="var(--glow)" stroke-width="5"/><path d="M98 188H173V276H98Z" fill="var(--glow)"/>{#each Array(2) as _,i (i)}
<rect x={94+i*302} y="352" width="116" height="36" rx="15" fill="var(--wash)"/><ellipse cx={152+i*302} cy="412" rx="53" ry="11" fill="var(--glow)"/>
{/each}
<rect x="252" y="226" width="96" height="115" rx="7" fill="var(--ink)" stroke-width="3"/>
{#each [-1,1] as side (side)}
 <g transform="translate({300+side*(open?66:24)} 281)" class="door">
  <rect x="-23" y="-53" width="46" height="109" fill="var(--paper)" stroke-width="3"/>
  <rect x="-15" y="-41" width="30" height="49" fill="var(--glow)" stroke-width="3"/>
 </g>
{/each}
<rect x="237" y="156" width="126" height="49" rx="6" fill="var(--ink)"/>
<text x="300" y="189" style="fill:var(--paper)">{names[line]} {line+1}</text>
</g>
</svg>
</figure>
<aside><h2>Hover van</h2>

<p>{open?'Boarding':'Ready'}　/　{names[line]}</p>
<nav><button aria-pressed={open} onclick={()=>open=!open}>Doors</button><button aria-pressed={lit} onclick={()=>lit=!lit}>Lights</button></nav>
<nav>{#each names as name,i (name)}
<button aria-pressed={line===i} onclick={()=>line=i}>{name}</button>
{/each}</nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#dee3eb; --ink:#19223a; --key:#35386e; --on:#f3f7ff; --wash:#8f94aa; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(320px,1fr) 1.5fr}}
  main{background:var(--soft)}figure{background:var(--paper);border-radius:8px;box-shadow:0 16px 34px #0002}header{border-left:10px solid var(--key);padding-left:16px}button{border-radius:7px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  .door{transition:transform .46s cubic-bezier(.23,.76,.21,1)}p{font:500 clamp(22px,2.8vw,39px) Georgia}
  nav:first-of-type button{min-height:71px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
