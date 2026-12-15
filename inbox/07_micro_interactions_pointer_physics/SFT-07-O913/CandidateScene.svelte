<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let served=$state<number[]>([]);
  let pick=$state(0);
  function advance(){
    if(served.length===8)return;
    do{pick=(pick+1)%8}while(served.includes(pick));
  }
  function serve(){served.push(pick);advance()}
  function undo(){pick=served.pop()??0}
</script>

<main>
  <article>
    <header><span>Praline ring</span><h1>Paris Brest</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Paris Brest" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><circle r="253" fill="var(--tint)" stroke="var(--key)" stroke-width="3"/><circle r="235" stroke="var(--key)" stroke-width="9" stroke-dasharray="1 16"/>
 {#each Array(8) as _,j(j)}<g transform="rotate({j*45-112.5})">
 {#if !served.includes(j)}<g style:translate={pick===j?'29px 0':'0 0'}>
 <path d="M0 0L189 -78A205 205 0 0 1 189 78Z" fill="#a8451f" stroke="var(--paper)" stroke-width="3"/>
 <path d="M4 0L174 -70A188 188 0 0 1 174 70Z" fill="#e89042"/>
 <path d="M45 0H167" stroke="#fff4df" stroke-width="43" stroke-dasharray="1 11"/><ellipse cx="146" rx="40" ry="25" fill="#ac622e"/><ellipse cx="143" cy="-7" rx="32" ry="21" fill="#f6b950"/><path d="M115 0H163" stroke="#ffebb2" stroke-width="9" stroke-dasharray="7 13"/>
 </g>{:else}<circle r="6" cx="123" fill="var(--line)"/>{/if}</g>{/each}</g>
      </svg>
    </figure>
    <aside>
<span>By the slice　 /　8</span>
<output>{served.length===8?'Clean plate!':(8-served.length)+' left'}</output>
<button class="go" disabled={served.length===8} onclick={serve}>Serve slice {served.length===8?'':pick+1}</button>
<nav><button disabled={served.length>=7} onclick={advance}>Next</button>
<button disabled={!served.length} onclick={undo}>Return</button>
<button disabled={!served.length} onclick={()=>{served=[];pick=0}}>Refill</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:inherit;font-size:clamp(24px,3vw,46px)}g{transition:translate .56s cubic-bezier(.2,.8,.2,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
