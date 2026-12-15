<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const places=["Shaft", "Track", "Mill", "Sluice", "Rail", "Bank"];
  let stamps=$state([0,2,4]);
  let used=$state(false);
  function redeem(){
    if(used)stamps=[];
    used=!used;
  }
</script>

<main>
  <article>
    <header><span>Mine tour</span><h1>Gold Rush</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Gold Rush" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M42 350 292 102 546 350Z" stroke="#bc7841" stroke-width="43"/><path d="M42 350 292 102 546 350Z" stroke="#43361e" stroke-width="36" stroke-dasharray="6 22"/>{#each places as place,i(i)}<g transform="translate({300+160*Math.cos(i*1.047)} {265+160*Math.sin(i*1.047)})">
<circle r="55" fill="var(--paper)" stroke="var(--key)" stroke-width="3" stroke-dasharray="5 7"/>
{#if stamps.includes(i)}<g class="mark"><path d="M-36 12 -22 -13H25L39 12Z" fill="currentColor"/><path d="M-27 26H30" stroke="currentColor" stroke-width="5"/></g>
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
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(350px,5fr) 7fr}header{align-self:end}aside{align-self:start}}
  h1{font-weight:400}aside{background:var(--tint);padding:1.1em;border-radius:1em}button{border-radius:8px}figure{background:radial-gradient(ellipse closest-side,var(--tint) 99%,transparent)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:.25em}.mark{animation:stamp .44s ease-out}@keyframes stamp{from{opacity:0;transform:scale(2.4) rotate(31deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
