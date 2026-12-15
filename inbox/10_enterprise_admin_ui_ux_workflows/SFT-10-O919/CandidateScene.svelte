<script lang="ts">
  import '@fontsource-variable/newsreader';
  const places=["Tack", "Arena", "Barn", "Trail", "Show", "Polo"];
  let stamps=$state([0,2,4]);
  let used=$state(false);
  function redeem(){
    if(used)stamps=[];
    used=!used;
  }
</script>

<main>
  <article>
    <header><span>Equestrian</span><h1>Stampede</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Stampede" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="55" y="77" width="490" height="366" rx="23" fill="#bc7549"/><rect x="73" y="92" width="454" height="336" rx="17" stroke="#ffebbd" stroke-dasharray="7 5" stroke-width="3"/>{#each places as place,i(i)}<g transform="translate({151+149*(i%3)} {185+148*Math.floor(i/3)})">
<circle r="55" fill="var(--paper)" stroke="var(--key)" stroke-width="3" stroke-dasharray="5 7"/>
{#if stamps.includes(i)}<g class="mark"><path d="M-23 -29Q-53 36 0 36T23 -29" stroke="currentColor" stroke-width="16"/><path d="M-35 -28H-14M14 -28H35" stroke="currentColor" stroke-width="9"/></g>
{:else}<text y="10" font-size="25" text-anchor="middle" fill="currentColor">{place}</text>{/if}</g>{/each}
{#if used}<g transform="rotate(-17 300 260)"><rect x="72" y="209" width="456" height="103" fill="var(--key)"/><text x="300" y="282" text-anchor="middle" font-size="66" fill="var(--on)">CLAIMED</text></g>{/if}
      </svg>
    </figure>
    <aside>
<output>{used?'Reward claimed':stamps.length+' / 6 visits'}</output>
<div>{#each places as place,i(i)}<button disabled={stamps.includes(i)} onclick={()=>stamps.push(i)}>{stamps.includes(i)?'✓ ':''}{place}</button>{/each}</div>
<nav><button disabled={!stamps.length||used} onclick={()=>stamps.pop()}>Undo</button>
<button class="go" disabled={stamps.length!==6} onclick={redeem}>{used?'New pass':'Claim badge'}</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2a1d18;--ink:#f7eacf;--key:#f8ce7b;--on:#321c10;--wash:#e1bf9f;--alt:#967650;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:.25em}.mark{animation:stamp .44s ease-out}@keyframes stamp{from{opacity:0;transform:scale(2.4) rotate(31deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
