<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["A curtain parts for the sitter.", "A marble cheek takes on colour.", "Someone behind the glass blinks."];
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
        scale:4.01,rotation:35,opacity:.05,ease:'power2.in',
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
  <h1>Wax Museum</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      <ellipse cx="0" cy="0" rx="181" ry="211" fill="var(--light)" stroke="none" stroke-width="0"/>
      <g class="key"><ellipse cx="21" cy="-21" rx="137" ry="71" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="23" cy="-21" r="51" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1413" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <ellipse cx="0" cy="0" rx="207" ry="237" fill="black" stroke="none" stroke-width="0"/>
        </mask></defs>
        <g mask="url(#C2x1413)">
          <rect x="-329" y="-259" width="658" height="518" rx="71" fill="var(--shade)" stroke="none" stroke-width="0" />
          <g class="mark">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*528)+' '+(j*0)+')'}><path d="M-266 -167V178" fill="none" stroke="var(--spot)" stroke-width="18" /></g>
        {/each}</g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The sitter was a keeper of keys.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(97.0% 0.057 87.4); --paper: oklch(92.3% 0.029 268.3); --ink: oklch(20.2% 0.049 270.5); --spot: oklch(55.5% 0.199 250.7); --shade: oklch(79.0% 0.058 288.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0}
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"lead" "body" "plate" "turn";grid-template-rows:auto auto 1fr auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;border-radius:50%;background:var(--paper)}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"lead plate" "body plate" "turn plate";grid-template-columns:39fr 61fr;grid-template-rows:1fr auto auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(3vw,5.1dvh)}
    h1 {font-size:min(5.5vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 6.24s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(-19deg)}}

  }
  
</style>
