<script lang="ts">
  import '@fontsource-variable/inter';
  const places=["Dive", "Float", "Swim", "Floaty", "Surf", "Slide"];
  let stamps=$state([0,2,4]);
  let used=$state(false);
  function redeem(){
    if(used)stamps=[];
    used=!used;
  }
</script>

<main>
  <article>
    <header><span>Swim pass</span><h1>Wave Club</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Wave Club" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each Array(8) as _,i(i)}<path d="M10 {109+i*43}Q80 {50+i*43} 150 {109+i*43}T290 {109+i*43}T430 {109+i*43}T570 {109+i*43}" stroke="var(--alt)" stroke-width="22"/>{/each}{#each places as place,i(i)}<g transform="translate({97+i*80} {i%2?172:343})">
<circle r="55" fill="var(--paper)" stroke="var(--key)" stroke-width="3" stroke-dasharray="5 7"/>
{#if stamps.includes(i)}<g class="mark"><path d="M-39 -17Q-18 -31 0 -17T39 -17M-39 2Q-18 -12 0 2T39 2M-39 21Q-18 7 0 21T39 21" stroke="currentColor" stroke-width="8"/></g>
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
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:2fr 3fr}header{align-self:end}aside{align-self:start}}
  article{border-top:10px double;border-bottom:10px double;padding-block:1.5em}header{text-align:center}button{border:2px solid;border-radius:10px}figure{background:repeating-linear-gradient(90deg,transparent 0 24px,var(--tint) 24px 48px);border-radius:20%}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}div button{padding:.25em}.mark{animation:stamp .44s ease-out}@keyframes stamp{from{opacity:0;transform:scale(2.4) rotate(31deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
