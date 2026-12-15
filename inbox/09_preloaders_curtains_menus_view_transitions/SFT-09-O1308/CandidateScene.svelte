<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {prefersReducedMotion} from 'svelte/motion';
  const palette=["#f4e3c9", "#854734", "#c58129"];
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
    <header><span>Gallery wall</span><h1>Sienna Pass</h1></header>
    <figure>
{#snippet panel(i:number)}
 {const base=$derived(palette[i])}
 {const color=$derived(palette[(i+1)%3])}
 {const light=$derived(palette[(i+2)%3])}
 <rect width="600" height="520" fill={base}/><path d="M55 88H523V411H55Z" fill={color}/><path d="M138 139H445V359H138Z" fill={base}/><ellipse cx="285" cy="263" rx="89" ry="131" fill={light}/><path d="M281 136V391" stroke={color} stroke-width="7"/>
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
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}article{border-inline:1px solid var(--line);padding:clamp(7px,1vw,18px)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;gap:8px;align-items:center;justify-content:center;padding:8px}div button{padding:0;overflow:hidden;border:0;min-width:0;width:100%;display:grid;align-items:center}svg{display:block;width:100%}div button[aria-pressed=true]{order:-1;outline:3px solid var(--key);outline-offset:2px}output{font:500 clamp(22px,3vw,42px) Georgia,serif}div{grid-template-columns:1fr 2fr}div button[aria-pressed=true]{grid-column:2;grid-row:span 2}div button{transform:rotate(-6deg)}
  div{padding:7% 6%;gap:13px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
