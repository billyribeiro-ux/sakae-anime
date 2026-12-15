<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const shades=[["Forest", "#0b7257"], ["Sage", "#829553"], ["Cobalt", "#3348a3"]];
  let q=$state(49);
  let choice=$state(0);
  let ink=$derived(shades[choice][1]);
  let saved=$state(false);
  let anim:Animation|undefined;
  function apply(i:number,key:HTMLButtonElement){
    choice=i;
    anim?.cancel();
    if(!prefersReducedMotion.current)anim=key.closest('article')?.querySelector('figure svg')?.animate(
      [{transform:'scale(.78) rotate(6deg)',opacity:.4},{transform:'scale(1)',opacity:1}],
      {duration:620,easing:'cubic-bezier(.18,.95,.21,1.13)'});
  }
  onDestroy(()=>anim?.cancel());
</script>

<main>
  <article>
    <header><span>Book jacket</span><h1>Orbit Press</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Orbit Press" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M30 481V151L229 84V425Z" fill="#f3c344"/><path d="M466 58H567V450H454Z" fill="#ce443e"/><g transform="rotate(-14 300 260)">
<rect x="124" y="16" width="352" height="488" rx="11" fill={ink}/><path d="M156 19V502" stroke="#17171b55" stroke-width="7"/><text x="191" y="107" font-size="70" fill="#fff">ORBIT</text>{#each Array(9) as _,i(i)}<ellipse cx="314" cy="318" rx="125" ry={q} transform="rotate({i*20} 314 318)" stroke="white" stroke-width="3"/>{/each}
      </g></svg>
    </figure>
    <aside>
<span>{saved?'Local selection':'Finish'} · {shades[choice][0]}</span>
{#if !saved}<nav>{#each shades as shade,i(i)}<button aria-pressed={choice===i} onclick={e=>apply(i,e.currentTarget)}><i style:background={shade[1]}></i>{shade[0]}</button>{/each}</nav>
<label>Radius · {q}<input type="range" min="10" max="89" bind:value={q}/></label>
{:else}<output>Radius · {q} / €{320+q+choice*30}</output>{/if}
<button class="go" onclick={()=>saved=!saved}>{saved?'Edit piece':' Review quote '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}figure{padding:12px;border:1px solid var(--line);background:var(--tint)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}i{display:block;width:26px;height:26px;box-shadow:inset 0 -5px #0003;margin:0 auto 9px;border-radius:50%}nav button{padding:.5em .3em;font-size:14px}output{font:italic 26px Georgia,serif}
  figure{background:#25314a}aside{border-top:4px double #9cd8ff}nav button{display:flex;align-items:center;gap:7px;flex-wrap:wrap}nav button i{margin:0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
