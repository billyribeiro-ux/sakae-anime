<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const places=["Fox", "Owl", "Swan", "Lynx", "Moon", "Hare"];
  let stamps=$state([0,2,4]);
  let used=$state(false);
  function redeem(){
    if(used)stamps=[];
    used=!used;
  }
</script>

<main>
  <article>
    <header><span>Masquerade</span><h1>Mask Ball</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Mask Ball" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M11 277Q260 -198 588 262Q294 743 11 277Z" fill="var(--wash)"/><path d="M91 15V479M509 15V479" stroke="var(--key)" stroke-width="4" stroke-dasharray="4 10"/>{#each places as place,i(i)}<g transform="translate({155+144*(i%3)} {182+151*Math.floor(i/3)})">
<circle r="55" fill="var(--paper)" stroke="var(--key)" stroke-width="3" stroke-dasharray="5 7"/>
{#if stamps.includes(i)}<g class="mark"><path d="M-44 -21Q0 2 44 -21Q45 27 0 19Q-45 27 -44 -21Z" fill="currentColor"/><path d="M-22 0H-13M22 0H13" stroke="var(--paper)" stroke-width="11"/></g>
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
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:.25em}.mark{animation:stamp .44s ease-out}@keyframes stamp{from{opacity:0;transform:scale(2.4) rotate(31deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
