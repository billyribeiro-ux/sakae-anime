<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["The exit leads onto a roof.", "The city folds into a map.", "A square marks our street."];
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
        scale:3.40,rotation:26,opacity:.05,ease:'power2.in',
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
  <h1>Side Door</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*51)+' '+(j*0)+')'}><rect x="-450" y="-340" width="25" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="key"><rect x="-96" y="-137" width="211" height="181" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1412" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <rect x="-173" y="-197" width="346" height="352" rx="0" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C2x1412)">
          <rect x="-263" y="-268" width="521" height="532" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" />
          <g class="mark"><path d="M-157 216H146" fill="none" stroke="var(--ink)" stroke-width="27" /></g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The map is printed on the door.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(97.0% 0.127 69.7); --paper: oklch(23.6% 0.059 280.1); --ink: oklch(95.7% 0.045 27.2); --spot: oklch(66.3% 0.257 355.4); --shade: oklch(49.3% 0.145 277.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0}
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"plate" "lead" "body" "turn";grid-template-rows:1fr auto auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"body lead" "plate plate" "turn turn";grid-template-columns:57fr 43fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.6vw,5.1dvh)}
    h1 {font-size:min(6vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 5.72s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateX(48px)}}

  }
  
</style>
