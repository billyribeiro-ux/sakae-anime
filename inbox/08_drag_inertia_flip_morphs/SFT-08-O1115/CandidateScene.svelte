<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {flip} from 'svelte/animate';
  import {quintOut} from 'svelte/easing';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Hill", "Park", "Arcade", "Wharf"];
  const colors=["#dd5231", "#364ac1", "#b53c8a", "#197968"];
  let order=$state([0,1,2,3]);

  function send(k:number,last:boolean){
    const rest=order.filter(x=>x!==k);
    order=last?[...rest,k]:[k,...rest];
  }
</script>

<main>
  <article>
    <header><span>City loop</span><h1>Night Bus</h1></header>
    <figure>
<section>{#each order as k,i(k)}
<button animate:flip={{duration:prefersReducedMotion.current?0:560,easing:quintOut}} onclick={()=>send(k,false)}>
<svg viewBox="-50 -50 100 100" aria-hidden="true" fill={colors[k]}><path d="M0 43Q-72 -29 0 -41Q72 -29 0 43"/><circle cy="-10" r="15" fill="white"/></svg>
<b>0{i+1}　{labels[k]}</b></button>{/each}</section>
    </figure>
    <aside>
<span>First　/　{labels[order[0]]}</span>
<strong>Tap to bring forward</strong><button class="go" onclick={()=>order.reverse()}>Reverse</button>
<button onclick={()=>order=[0,1,2,3]}>Reset</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}
  section{display:grid;gap:10px;padding:6px}section button{display:grid;place-items:center;gap:8px;font-size:clamp(14px,1.3vw,20px);padding:10px;min-width:0}svg{display:block;width:100%;max-height:26dvh;aspect-ratio:1.1}strong{font:italic clamp(23px,2vw,35px) serif}section{grid-template-columns:1fr 1fr}section button{background:var(--tint);border-radius:23px}
  main{--paper:#fece7b;--ink:#341338;--key:#3f1945;--on:#fffdee}section{gap:1px;background:repeating-linear-gradient(61deg,#fff6cf 0 25px,#f8aca0 25px 38px);border-radius:40px}section button{color:#341338;background:#fff5}section svg{max-height:15dvh}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
