<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["A number appears in the noise.", "The receiver finds a second copy.", "We recover the last word."];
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
        scale:5.23,rotation:8,opacity:.05,ease:'power2.in',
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
  <h1>Lost Packet</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="key"><text x="0" y="91" text-anchor="middle" textLength="336" lengthAdjust="spacingAndGlyphs" font-size="261" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" transform="rotate(0 0 91)" >01</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1419" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <ellipse cx="0" cy="0" rx="219" ry="155" fill="black" stroke="none" stroke-width="0"/>
        </mask></defs>
        <g mask="url(#C2x1419)">
          <path d="M0 -294 80 -193 208 -208 193 -80 294 0 193 80 208 208 80 193 0 294 -80 193 -208 208 -193 80 -294 0 -193 -80 -208 -208 -80 -193Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M-269 -51L-317 -179L-274 -312M267 -21L298 -162L193 -296" fill="none" stroke="var(--ink)" stroke-width="14" />
          <g class="mark">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*79)+' '+(j*0)+')'}><circle cx="-183" cy="183" r="11" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'The message was repeated twice.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(61.7% 0.184 240.4); --paper: oklch(23.2% 0.023 167.0); --ink: oklch(95.4% 0.057 131.1); --spot: oklch(91.2% 0.203 93.6); --shade: oklch(59.1% 0.059 166.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"body lead" "plate plate" "turn turn";grid-template-columns:57fr 43fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.6vw,5.1dvh)}
    h1 {font-size:min(6vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 6.24s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(-61px)}}

  }
  
figure{background:repeating-linear-gradient(-35deg,var(--shade) 0 13px,var(--paper) 13px 37px);border-radius:48% 0}svg{rotate:-13deg}h1{text-transform:uppercase}
</style>
