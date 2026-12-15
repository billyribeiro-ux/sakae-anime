<script lang="ts">
  import '@fontsource-variable/newsreader';
  let points=$state([[113,124],[454,98],[294,246],[128,365],[478,384]]);
  let amount=$state(8);
  function place(e:MouseEvent & {currentTarget:HTMLButtonElement}){
    const transform=e.currentTarget.querySelector('svg')?.getScreenCTM();
    if(!transform||points.length>=10)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(transform.inverse());
    const next=e.detail?[Math.max(88,Math.min(512,p.x)),Math.max(92,Math.min(426,p.y))]:[100+points.length*133%398,100+points.length*81%318];
    points.push(next);
  }
</script>

<main>
  <article>
    <header><span>Origami swifts</span><h1>Whisper</h1></header>
    <figure><button disabled={points.length>=10} aria-label="Add to Whisper" onclick={place}>
      <svg viewBox="0 0 600 520" role="img" aria-label="Whisper" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each points as p,i(i)}<g transform="translate({p[0]} {p[1]}) rotate({i*21-53})"><path d="M-79 -52 8 -4 81 -64 34 7 57 68 3 27 -31 58 -22 9Z" fill={i%2?'#b34523':'#176362'}/><path d="M-79 -52 7 -3 34 7 -21 9Z" fill="#fff5"/><path d="M0 -{amount*5} 17 5 4 27 -12 12Z" fill="#ed9b3b"/></g>{/each}
      </svg>
    </button></figure>
    <aside>
<span>Tap stage　·　{points.length} / 10</span>
<label>Crease · {amount}<input type="range" min="3" max="18" bind:value={amount}/></label>
<nav><button disabled={!points.length} onclick={()=>points.pop()}>Undo</button>
<button class="go" disabled={!points.length} onclick={()=>points=[]}>Clear</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#eee7d9;--ink:#242f2f;--key:#185a5a;--on:#fff6d6;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure button{width:100%;display:block;background:transparent;box-shadow:none;padding:0;cursor:crosshair;border:none}figure button:focus-visible{outline-offset:-5px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
