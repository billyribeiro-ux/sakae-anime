<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const shades=[["Oxblood", "#86253b"], ["Cobalt", "#3348a3"], ["Forest", "#0b7257"]];
  let q=$state(49);
  let choice=$state(0);
  let ink=$derived(shades[choice][1]);
  let saved=$state(false);
  let anim:Animation|undefined;
  function apply(i:number,key:HTMLButtonElement){
    choice=i;
    anim?.cancel();
    if(!prefersReducedMotion.current)anim=key.closest('article')?.querySelector('figure svg')?.animate(
      [{transform:'scale(.78) rotate(1deg)',opacity:.4},{transform:'scale(1)',opacity:1}],
      {duration:620,easing:'cubic-bezier(.18,.95,.21,1.13)'});
  }
  onDestroy(()=>anim?.cancel());
</script>

<main>
  <article>
    <header><span>Woven badge</span><h1>Patch Notes</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Patch Notes" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M40 285 160 114 282 209 430 86 573 273" stroke="#f8c552" stroke-width="43" stroke-dasharray="1 36"/><g transform="rotate(19 311 252)">
<rect x="101" y="62" width="398" height="398" rx={q} fill={ink}/><rect x="117" y="78" width="366" height="366" rx={q} stroke="#fff6d5" stroke-width="6" stroke-dasharray="11 9"/><text x="300" y="326" fill="#fbeec4" font-size="196" font-family="Georgia" text-anchor="middle">P</text>
      </g></svg>
    </figure>
    <aside>
<span>{saved?'Local selection':'Finish'} · {shades[choice][0]}</span>
{#if !saved}<nav>{#each shades as shade,i(i)}<button aria-pressed={choice===i} onclick={e=>apply(i,e.currentTarget)}><i style:background={shade[1]}></i>{shade[0]}</button>{/each}</nav>
<label>Radius · {q}<input type="range" min="10" max="89" bind:value={q}/></label>
{:else}<output>Radius · {q} / €{880+q+choice*30}</output>{/if}
<button class="go" onclick={()=>saved=!saved}>{saved?'Edit piece':' Review quote '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}figure{background:radial-gradient(var(--line) .7px,transparent .9px) 0 0/18px 18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}i{display:block;width:26px;height:26px;box-shadow:inset 0 -5px #0003;margin:0 auto 9px;border-radius:50%}nav button{padding:.5em .3em;font-size:14px}output{font:italic 26px Georgia,serif}
  figure{background:repeating-linear-gradient(62deg,#19317a 0 23px,#243f9f 23px 33px);border-radius:57% 57% 0 0}aside nav{display:grid}nav button{display:flex;align-items:center;gap:12px}nav button i{margin:0}main{background:#ffc17a}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
