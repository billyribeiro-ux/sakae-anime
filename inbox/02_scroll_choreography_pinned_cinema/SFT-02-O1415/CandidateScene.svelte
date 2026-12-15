<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["A poster tears in the rain.", "A second date shows through.", "The party starts again."];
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
        scale:5.23,rotation:-28,opacity:.05,ease:'power2.in',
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
  <h1>After Party</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      <path d="M0 -242 31 -107 131 -204 84 -73 220 -101 110 -16 240 34 101 46 183 158 60 93 68 232 0 111 -68 232 -60 93 -183 158 -101 46 -240 34 -110 -16 -220 -101 -84 -73 -131 -204 -31 -107Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g class="key"><text x="0" y="103" text-anchor="middle" textLength="396" lengthAdjust="spacingAndGlyphs" font-size="287" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 103)" >02</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1415" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <path d="M-391 -62L-183 -146L81 -112L367 -229L311 29L61 143L-394 115Z" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C2x1415)">
          <rect x="-990" y="-797" width="1980" height="1594" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" />
          <g class="mark"><text x="-192" y="-145" text-anchor="middle" textLength="211" lengthAdjust="spacingAndGlyphs" font-size="136" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -192 -145)" >01</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The second date is tomorrow.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(75.9% 0.178 238.0); --paper: oklch(45.2% 0.288 291.2); --ink: oklch(97.0% 0.023 111.8); --spot: oklch(97.0% 0.227 116.1); --shade: oklch(64.6% 0.276 6.2);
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
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"plate" "lead" "body" "turn";grid-template-rows:1fr auto auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;rotate:5deg}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"lead turn" "plate plate" "body body";grid-template-columns:60fr 40fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.7vw,5.1dvh)}
    h1 {font-size:min(6.6vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 4.16s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translate(33px,-28px)}}

  }
  h1{text-transform:uppercase}
figure{rotate:2deg;scale:.91} @media(min-width:960px){h1{font-size:min(4.6vw,9dvh);white-space:nowrap}}
</style>
