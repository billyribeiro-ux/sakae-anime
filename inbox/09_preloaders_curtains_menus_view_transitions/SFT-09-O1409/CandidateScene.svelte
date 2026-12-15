<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const [sky,land,rim,detail]=["#c7d3bf", "#374439", "#c05232", "#909e55"];
  const names=["Foot", "Hill", "Lodge"];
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
    <header><span>Hill retreat</span><h1>Tea Terrace</h1></header>
    <figure>
<section><svg viewBox="0 0 600 520" fill="none" aria-label="Hill retreat" role="img"><g transform="translate({-pick*92} {-pick*66}) scale({1+pick*.21})"><rect width="600" height="520" fill={sky}/><circle cx="206" cy="178" r="139" fill={rim}/>{#each Array(8) as _,i(i)}<path d="M0 {122+i*50}Q347 {361+i*32} 600 {124+i*47}V520H0" fill={i%2?land:detail}/>{/each}</g><rect width="600" height="520" fill={["#fff4a8","#b24b2c","#182167"][pick]} opacity={pick*.11}/>{#if marked[pick]}<circle cx="486" cy="404" r="73" fill="#feedd9" stroke="#9f3116" stroke-width="8" stroke-dasharray="3 5"/><path d="M449 403 478 428 526 368" stroke="#9f3116" stroke-width="22"/>{/if}<path d="M202 378V210H160L306 63 441 210H399V378" fill="#78432d"/><path d="M270 378V265H332V378" fill="#ffc457"/><path d="M181 222 307 94 426 222" stroke="#c19c66" stroke-width="24" fill="none"/></svg><div><strong>{names[pick]}</strong><span>Viewpoint 0{pick+1}</span></div></section>
    </figure>
    <aside>
<span>Collected · {marked.filter(Boolean).length} / 3</span>
<nav>{#each names as label,i(i)}<button aria-pressed={pick===i} onclick={()=>go(i)}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>marked[pick]=!marked[pick]}>{marked[pick]?'Remove stamp':'Stamp view'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#0c1624;--ink:#e4eeff;--key:#9cd8ff;--on:#17172a;--wash:#34539f;--alt:#bbeaed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}h1{letter-spacing:-.055em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}figure{view-transition-name:journal;border:8px solid var(--ink)}svg{width:100%;max-height:52dvh;display:block}strong{font:italic clamp(26px,4vw,59px) Georgia,serif}div{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}section{position:relative}div{position:absolute;bottom:16px;left:16px;background:var(--paper);padding:16px}
  main{background:#294737;--paper:#1f3826;--ink:#f8e0bf;--key:#e0bb77;--on:#13272a}figure{border-radius:25% 25% 0 0}svg{background:#15221a}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
