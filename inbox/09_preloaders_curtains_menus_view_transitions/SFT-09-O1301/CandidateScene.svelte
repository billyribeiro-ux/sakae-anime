<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#c99551", "#433c36", "#f5db9e"];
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
    <header><span>Arcades</span><h1>Solar Hall</h1></header>
    <figure>
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/>{#each Array(4) as _,j(j)}<path transform="translate(300 507) scale({1-j*.21})" d="M-248 0V-251A248 213 0 0 1 248 -251V0Z" fill={j%2?base:color}/>{/each}<circle cx="300" cy="413" r="51" fill={light}/>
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
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}main{background:repeating-linear-gradient(45deg,var(--paper) 0 42px,var(--tint) 42px 44px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;gap:8px;align-items:center;justify-content:center;padding:8px}div button{padding:0;overflow:hidden;border:0;min-width:0;width:100%;display:grid;align-items:center}svg{display:block;width:100%}div button[aria-pressed=true]{order:-1;outline:3px solid var(--key);outline-offset:2px}output{font:500 clamp(22px,3vw,42px) Georgia,serif}div{grid-template-columns:repeat(2,1fr)}div button[aria-pressed=true]{grid-column:span 2}svg{max-height:36dvh}div button{border-radius:70px 70px 10px 10px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
