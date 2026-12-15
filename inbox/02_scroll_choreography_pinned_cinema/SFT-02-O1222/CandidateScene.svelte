<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
  const pages=["A deer steps out of the cedar grove.", "It bows toward a paper bag.", "The path fills with quiet company."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  function animate() {
    gsap.registerPlugin(ScrollToPlugin);
    return () => {
      gsap.context(() => {}).revert();turnTween?.kill();if(!gsap.globalTimeline.getChildren().length)gsap.ticker.sleep();};
  }
  let turnTween:gsap.core.Tween;
  function turn(){
    turnTween?.kill();
    const top=((page+1)%3)*height;
    if(prefersReducedMotion.current) window.scrollTo({top,behavior:'instant'});
    else turnTween=gsap.to(window,{scrollTo:{y:top,autoKill:true},duration:.89,ease:'power3.inOut'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main {@attach animate}>
  <article>
    <h1>Nara</h1>
    <figure>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*81)+' '+(j*0)+')'}><rect x="-450" y="-340" width="40" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="press"><g class="front"><ellipse cx="0" cy="39" rx="122" ry="159" fill="var(--spot)" stroke="none" stroke-width="0"/><path d="M-66 -88L-177 -167V-231M99 -78L189 -191V-256" fill="none" stroke="var(--ink)" stroke-width="16" /><circle cx="0" cy="121" r="31" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-52" cy="12" r="17" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="52" cy="12" r="17" fill="var(--ink)" stroke="none" stroke-width="0"/></g></g>
      </svg>
      <figcaption>Travel Press　/　No. 22</figcaption>
    </figure>
    <p aria-live="polite">{notes?'The first visitor arrived on four feet.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(78.9% 0.112 52.2); --paper: oklch(87.7% 0.037 66.5); --ink: oklch(23.9% 0.025 189.0); --spot: oklch(43.9% 0.215 23.5); --shade: oklch(55.4% 0.044 163.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {height:100dvh;overflow:clip;position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-areas:"title" "image" "story" "step";grid-template-rows:auto 1fr auto auto;padding:3.5dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min(23.25vw,14dvh);line-height:.96;}
  footer {grid-area:step;align-self:center}
  p {grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}
  figure {grid-area:image;margin:0;position:relative;overflow:hidden;background:var(--paper);border-radius:50% 0 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  figcaption {position:absolute;bottom:0;left:0;background:var(--ink);color:var(--paper);padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  @media(min-width:978px) {
    article {grid-template-areas:"image title" "image story" "step story";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:4dvh 4vw}
    h1 {font-size:min(10.76vw,18dvh)}
    p {font-size:min(3.6vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .front {animation:glide 3.64s alternate infinite ease-in-out}
    @keyframes glide {to{transform:rotate(-19deg)}}
    @supports (animation-timeline:scroll()) {
      .back,.press {animation:dock linear both;animation-timeline:scroll(root block)}
      .back {animation-name:inland}
      @keyframes dock {50%{transform:translate(-15px,47px) scale(.81) scale(1.28)}to{transform:rotate(31deg) skewX(7deg) scale(1.66)}}
      @keyframes inland {50%{transform:scale(1.42)}to{transform:translateX(-15%) scale(1.92);opacity:.52}}
    }
  }
</style>
