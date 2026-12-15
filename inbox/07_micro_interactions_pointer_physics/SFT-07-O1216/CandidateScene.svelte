<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const shades=[["Coral", "#ed5d4e"], ["Sage", "#829553"], ["Clay", "#b55f3b"]];
  let q=$state(24);
  let choice=$state(0);
  let ink=$derived(shades[choice][1]);
  let saved=$state(false);
  let anim:Animation|undefined;
  function apply(i:number,key:HTMLButtonElement){
    choice=i;
    anim?.cancel();
    if(!prefersReducedMotion.current)anim=key.closest('article')?.querySelector('figure svg')?.animate(
      [{transform:'scale(.78) rotate(-4deg)',opacity:.4},{transform:'scale(1)',opacity:1}],
      {duration:620,easing:'cubic-bezier(.18,.95,.21,1.13)'});
  }
  onDestroy(()=>anim?.cancel());
</script>

<main>
  <article>
    <header><span>Stamped seal</span><h1>Medallion</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Medallion" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><circle r="216" fill={ink}/>{#each Array(q) as _,i(i)}<circle cy="-215" r={278/q+4} transform="rotate({360*i/q})" fill={ink}/>{/each}<circle r="168" stroke="#f7d994" stroke-width="6"/><path d="M-74 72 0 -95 74 72Z" stroke="#ffe2aa" stroke-width="23"/></g>
      </svg>
    </figure>
    <aside>
<span>{saved?'Local selection':'Finish'} · {shades[choice][0]}</span>
{#if !saved}<nav>{#each shades as shade,i(i)}<button aria-pressed={choice===i} onclick={e=>apply(i,e.currentTarget)}><i style:background={shade[1]}></i>{shade[0]}</button>{/each}</nav>
<label>Teeth · {q}<input type="range" min="13" max="36" bind:value={q}/></label>
{:else}<output>Teeth · {q} / €{640+q+choice*30}</output>{/if}
<button class="go" onclick={()=>saved=!saved}>{saved?'Edit piece':' Review quote '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.74fr 1fr}header{align-self:end}aside{align-self:start}}
  article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}i{display:block;width:26px;height:26px;box-shadow:inset 0 -5px #0003;margin:0 auto 9px;border-radius:50%}nav button{padding:.5em .3em;font-size:14px}output{font:italic 26px Georgia,serif}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
