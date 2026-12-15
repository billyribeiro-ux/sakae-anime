<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let wisps=$state(64);
  let hue=$state(323);
</script>

<main>
  <article>
    <header><span>Candy floss</span><h1>Cotton Sky</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Cotton Sky" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M300 231 273 501" stroke="#ffe7ce" stroke-width="24"/>
{#each Array(wisps) as _,i(i)}<g transform="translate({300+17*Math.sqrt(i)*Math.cos(i*2.4)} {219+13*Math.sqrt(i)*Math.sin(i*2.4)}) rotate({i*17})"><ellipse rx="74" ry="85" fill="hsl({hue+i%32} 95% {69+i%25}%)" opacity=".57"/><ellipse rx="85" ry="73" stroke="#fff9" stroke-width="1.5"/></g>{/each}
      </svg>
    </figure>
    <aside>
<output>{wisps} wisps</output>
<label>Tint <input type="range" max="359" bind:value={hue}/></label>
<nav><button disabled={wisps===0} onclick={()=>wisps-=8}>Unwind</button><button class="go" disabled={wisps===96} onclick={()=>wisps+=8}>Spin +8</button></nav>
<button disabled={!wisps} onclick={()=>wisps=0}>Clear stick</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#101335;--ink:#f2f2ff;--key:#99c2ff;--on:#091223;--wash:#5031c2;--alt:#fc74ac;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}ellipse{animation:puff .7s ease-out}@keyframes puff{from{opacity:0;transform:scale(.1)}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
