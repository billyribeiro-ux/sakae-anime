<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["The lights cut through the curtain.", "A hand breaks through the cloth.", "The bass shakes the ceiling."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  function turn(){
    window.scrollTo({top:((page+1)%3)*height,behavior:prefersReducedMotion.current?'instant':'smooth'});
  }
  function activate(host:HTMLElement){
    gsap.registerPlugin(ScrollTrigger);
    if(!ScrollTrigger.getAll().length){
      ScrollTrigger.disable();
      ScrollTrigger.enable();
    }
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.to(host.querySelector('.veil'),{
        scale:4.62,rotation:17,opacity:.05,ease:'power2.in',
        scrollTrigger:{trigger:host,start:'top top',end:'bottom bottom',scrub:true}
      });
    });
    return ()=>{
      media.revert();
      if(!ScrollTrigger.getAll().length) ScrollTrigger.disable();
      if(!gsap.globalTimeline.getChildren().some(a=>a.duration()&&a.isActive())) gsap.ticker.sleep();
    };
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main {@attach activate}>
  <article>
  <h1>Stage Dive</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*22.5)+' 0 0)'}><path d="M-13 -412H16L0 -41Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="key"><path d="M0 -242 38 -104 156 -185 96 -56 238 -42 109 19 210 121 71 85 83 227 0 111 -83 227 -71 85 -210 121 -109 19 -238 -42 -96 -55 -156 -185 -38 -104Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1402" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <path d="M0 -294 38 -143 147 -255 105 -105 255 -147 143 -38 294 0 143 38 255 147 105 105 147 255 38 143 0 294 -38 143 -147 255 -105 105 -255 147 -143 38 -294 0 -143 -38 -255 -147 -105 -105 -147 -255 -38 -143Z" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C2x1402)">
          <rect x="-990" y="-797" width="1980" height="1594" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" />
          <g class="mark"><text x="-248" y="51" text-anchor="middle" textLength="105" lengthAdjust="spacingAndGlyphs" font-size="289" fill="var(--spot)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -248 51)" >!</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The crowd counts in double time.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(74.9% 0.192 199.0); --paper: oklch(67.3% 0.273 0.5); --ink: oklch(18.5% 0.025 259.5); --spot: oklch(96.6% 0.040 53.3); --shade: oklch(30.1% 0.131 279.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0}
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"lead" "plate" "body" "turn";grid-template-rows:auto 1fr auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;rotate:-6deg}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"plate lead" "plate body" "plate turn";grid-template-columns:64fr 36fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(3vw,5.1dvh)}
    h1 {font-size:min(5.5vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 3.64s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateX(48px)}}

  }
  h1{text-transform:uppercase}
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>
