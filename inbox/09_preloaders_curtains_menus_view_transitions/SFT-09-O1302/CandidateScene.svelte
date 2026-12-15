<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#e3d3bb", "#ac3323", "#333739"];
  import {flushSync,onDestroy} from 'svelte';
  import {gsap} from 'gsap';
  import {Flip} from 'gsap/Flip';
  let active=$state(0);
  let host:HTMLDivElement|undefined;
  let tween:gsap.core.Timeline|undefined;
  function aim(i:number){
    if(!host||prefersReducedMotion.current){active=i;return}
    gsap.registerPlugin(Flip);
    tween?.progress(1).kill();
    const state=Flip.getState(host.querySelectorAll('button'));
    flushSync(()=>{active=i});
    tween=Flip.from(state,{duration:.79,scale:true,ease:'power3.inOut'});
  }
  onDestroy(()=>{
    tween?.kill();
    if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep();
  });
</script>

<main>
  <article>
    <header><span>Flying cranes</span><h1>Feather Room</h1></header>
    <figure>
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><circle cx="242" cy="168" r="123" fill={color}/><path d="M36 130 261 265 527 41 341 395 165 377Z" fill={light}/><path d="M58 462 337 155 255 438" fill={color}/><path d="M239 307 486 201 541 291 473 254" fill={light}/>
{/snippet}<div {@attach node=>{host=node}}>{#each palette as tone,i(i)}
<button aria-pressed={active===i} aria-label={'Plate '+(i+1)} onclick={()=>aim(i)} style:background={tone}>
<svg viewBox="0 0 600 520" fill="none" aria-hidden="true">{@render panel(i)}</svg>
</button>{/each}</div>
    </figure>
    <aside>
<output>Plate 0{active+1} / 03</output><nav><button class="go" onclick={()=>aim((active+1)%3)}>Advance</button><button onclick={()=>aim(0)}>Rewind</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}main{background:linear-gradient(-35deg,var(--paper) 63%,var(--tint) 63%)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;gap:8px;align-items:center;justify-content:center;padding:8px}div button{padding:0;overflow:hidden;border:0;min-width:0;width:100%;display:grid;align-items:center}svg{display:block;width:100%}div button[aria-pressed=true]{order:-1;outline:3px solid var(--key);outline-offset:2px}output{font:500 clamp(22px,3vw,42px) Georgia,serif}div{grid-template-columns:1.9fr 1fr 1fr}div button{height:clamp(200px,42vw,531px);border-radius:145px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
