<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["A train enters the tunnel.", "A red dot grows into a sun.", "We emerge in spring."];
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
        scale:3.40,rotation:35,opacity:.05,ease:'power2.in',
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
  <h1>Red Signal</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      <path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g class="key"><circle cx="0" cy="0" r="153" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1404" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <circle cx="0" cy="0" r="196" fill="black" stroke="none" stroke-width="0"/>
        </mask></defs>
        <g mask="url(#C2x1404)">
          <rect x="-990" y="-797" width="1980" height="1594" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" />
          <g class="mark"><rect x="-237" y="-281" width="465" height="44" rx="5" fill="var(--paper)" stroke="none" stroke-width="0" /><rect x="-242" y="221" width="159" height="39" rx="4" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The signal is painted on the tunnel wall.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(93.6% 0.091 75.7); --paper: oklch(19.6% 0.042 286.1); --ink: oklch(91.7% 0.032 33.2); --spot: oklch(62.3% 0.184 1.4); --shade: oklch(45.3% 0.104 283.2);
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
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"lead" "body" "plate" "turn";grid-template-rows:auto auto 1fr auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;border-radius:48% 0 0 0}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"plate plate" "lead body" "lead turn";grid-template-columns:53fr 47fr;grid-template-rows:1fr auto auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.1vw,5.1dvh)}
    h1 {font-size:min(6.9vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 4.68s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translate(-15px,47px) scale(.81)}}

  }
  
</style>
