<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
  const pages=["A limestone crescent turns to gold.", "Rain runs from arch to arch.", "Each door becomes a private river."];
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
    <h1>Bath</h1>
    <figure>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*148)+' '+(j*0)+')'}><path d="M-341 208V-75A62 63 0 0 1 -217 -75V208Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="press"><g class="front"><circle cx="121" cy="-113" r="119" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g>
      </svg>
      <figcaption>Travel Press　/　No. 15</figcaption>
    </figure>
    <p aria-live="polite">{notes?'Warm brass marks the first house.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(84.4% 0.143 98.8); --paper: oklch(93.6% 0.036 105.3); --ink: oklch(34.0% 0.020 90.9); --spot: oklch(57.3% 0.092 98.9); --shade: oklch(65.3% 0.036 95.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {height:100dvh;overflow:clip;position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-areas:"story" "image" "title" "step";grid-template-rows:auto 1fr auto auto;padding:3.5dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min(23.25vw,14dvh);line-height:.96;}
  footer {grid-area:step;align-self:center}
  p {grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}
  figure {grid-area:image;margin:0;position:relative;overflow:hidden;background:var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  figcaption {position:absolute;top:0;left:0;background:var(--ink);color:var(--paper);padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  @media(min-width:978px) {
    article {grid-template-areas:"image title" "image story" "step story";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:4dvh 4vw}
    h1 {font-size:min(10.76vw,18dvh)}
    p {font-size:min(3.6vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .front {animation:glide 5.11s alternate infinite ease-in-out}
    @keyframes glide {to{transform:scale(1.3)}}
    @supports (animation-timeline:scroll()) {
      .back,.press {animation:dock linear both;animation-timeline:scroll(root block)}
      .back {animation-name:inland}
      @keyframes dock {50%{transform:rotate(31deg) skewX(7deg) scale(1.28)}to{transform:skewX(-16deg) scale(1.66)}}
      @keyframes inland {50%{transform:scale(1.42)}to{transform:translateX(-15%) scale(1.92);opacity:.52}}
    }
  }
</style>
