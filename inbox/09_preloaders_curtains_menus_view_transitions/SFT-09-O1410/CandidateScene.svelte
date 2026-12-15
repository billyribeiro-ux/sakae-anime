<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const [sky,land,rim,detail]=["#f2e5bd", "#1238ba", "#d72d18", "#fdc638"];
  const names=["Design", "Type", "Press"];
  let pick=$state(0);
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
    <header><span>Design walk</span><h1>Sign Hill</h1></header>
    <figure>
<section><svg viewBox="0 0 600 520" fill="none" aria-label="Design walk" role="img"><g transform="translate({-pick*99} {-pick*66}) scale({1+pick*.21})"><rect width="600" height="520" fill={sky}/><rect x="235" y="19" width="123" height="516" fill={land}/><path d="M52 83H481L551 158 481 231H52" fill={rim}/><path d="M521 253H121L55 321 121 394H521" fill={detail}/></g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}<path d="M284 139V327M374 334V258" stroke="#231739" stroke-width="31"/><circle cx="79" cy="71" r="39" fill="#ef4126"/></svg><div><strong>{names[pick]}</strong><span>Viewpoint 0{pick+1}</span></div></section>
    </figure>
    <aside>
<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(345px,1fr) 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  nav{display:grid;gap:7px}figure{view-transition-name:journal;padding:16px;border:1px dashed}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}section{position:relative}div{position:absolute;bottom:16px;left:16px;background:var(--paper);padding:16px}
  main{background:#f8e7c2;--ink:#1d1b27;--paper:#f8e7c2;--key:#163587;--on:white}figure{border-inline:8px solid #eb4927;padding:6px}h1{font-size:clamp(56px,7vw,83px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
