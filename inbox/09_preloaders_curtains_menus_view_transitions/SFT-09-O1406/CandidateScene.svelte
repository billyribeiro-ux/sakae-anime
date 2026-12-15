<script lang="ts">
  import '@fontsource-variable/archivo';
  const [sky,land,rim,detail]=["#d1be9a", "#483836", "#a9824c", "#f4e5c9"];
  const names=["Court", "Vault", "Plinth"];
  let pick=$state(2);
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  let marked=$state([false,false,false]);
  function go(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){pick=i;return}
    document.startViewTransition(()=>flushSync(()=>{pick=i}));
  }
</script>

<main>
  <article>
    <header><span>Sculpture walk</span><h1>Clay Park</h1></header>
    <figure>
<section><svg viewBox="0 0 600 520" fill="none" aria-label="Sculpture walk" role="img"><g transform="translate({-pick*71} {-pick*66}) scale({1+pick*.21})"><rect width="600" height="520" fill={sky}/><path d="M0 292H600V520H0" fill={rim}/><rect x="131" y="326" width="355" height="123" fill={land}/><circle cx="309" cy="190" r="136" fill={detail}/><path d="M308 54A136 136 0 0 1 308 326" fill={land}/></g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}</svg><div><strong>{names[pick]}</strong><span>Viewpoint 0{pick+1}</span></div></section>
    </figure>
    <aside>
<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.9fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}figure{view-transition-name:journal;border-radius:50% 50% 12px 12px}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}section{position:relative}div{position:absolute;bottom:16px;left:16px;background:var(--paper);padding:16px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
