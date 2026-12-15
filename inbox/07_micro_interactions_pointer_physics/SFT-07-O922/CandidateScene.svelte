<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let depth=$state(29);
  let stain=$state(0);
  let milk=$state(false);
  let chocolate=$derived(milk?'#a0603a':'#52252c');
  function dip(e:Event & {currentTarget:HTMLInputElement}){
    depth=e.currentTarget.valueAsNumber;
    stain=Math.max(stain,depth);
  }
</script>

<main>
  <article>
    <header><span>Chocolate bath</span><h1>Fondue</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Fondue" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M65 306H535Q494 489 300 489T65 306" fill="#ffae3b"/><ellipse cx="300" cy="306" rx="235" ry="61" fill={chocolate}/>
<defs><clipPath id="berry"><path d="M300 250C70 98 257 27 300 82C343 27 530 98 300 250Z"/></clipPath></defs>
<g transform="translate(0 {depth*2})"><path d="M300 -200V117" stroke="#ffbd7d" stroke-width="21"/>
<g clip-path="url(#berry)"><rect x="177" y="54" width="240" height="210" fill="#ff3344"/>
{#each Array(49) as _,i(i)}<ellipse cx={209+i%7*30} cy={88+Math.floor(i/7)*26} rx="4" ry="7" fill="#ffe87f"/>{/each}
<rect x="170" y={326-stain*2} width="260" height="250" fill={chocolate}/></g>
<path d="M300 70Q213 15 204 70L270 82 236 115 300 94 364 115 330 82 396 70Q383 15 300 70" fill="#62ab49"/></g>
<path d="M65 306Q300 359 535 306Q491 426 300 426T65 306" fill="#ffae3b"/><path d="M65 306Q300 359 535 306" stroke="#ffeaa0" stroke-width="10"/>
      </svg>
    </figure>
    <aside>
<label>Lower the berry　{depth}%<input type="range" value={depth} oninput={dip}/></label>
<nav><button class="go" onclick={()=>depth=0}>Lift</button><button onclick={()=>milk=!milk}>{milk?'Try dark':'Try milk'}</button></nav>
<button onclick={()=>{stain=0;depth=0}}>Fresh fruit</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.45fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
