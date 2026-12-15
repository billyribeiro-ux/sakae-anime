<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
  const pages=["A ribbon of light folds over the bay.", "The sky turns the colour of mint.", "For a breath it touches the pier."];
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
    <h1>Reykjavik</h1>
    <figure>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{#each Array.from({length:80},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="press"><g class="front">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}</g></g>
      </svg>
      <figcaption>Travel Press　/　No. 13</figcaption>
    </figure>
    <p aria-live="polite">{notes?'These curves were drawn in the dark.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(93.1% 0.132 156.3); --paper: oklch(24.2% 0.053 197.4); --ink: oklch(95.0% 0.043 280.1); --spot: oklch(75.1% 0.219 306.8); --shade: oklch(61.1% 0.234 245.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  h1 {grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min(10.33vw,14dvh);line-height:.96;}
  footer {grid-area:step;align-self:center}
  p {grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}
  figure {grid-area:image;margin:0;position:relative;overflow:hidden;background:linear-gradient(112deg,var(--paper),var(--shade),var(--paper));border-radius:0 8rem}
  svg {position:absolute;inset:0;width:100%;height:100%}
  figcaption {position:absolute;top:0;left:0;background:var(--ink);color:var(--paper);padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  @media(min-width:978px) {
    article {grid-template-areas:"story step" "image image" "title title";grid-template-columns:47fr 53fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:4dvh 4vw}
    h1 {font-size:min(10.52vw,12dvh)}
    p {font-size:min(2.6vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .front {animation:glide 4.13s alternate infinite ease-in-out}
    @keyframes glide {to{transform:translate(-15px,47px) scale(.81)}}
    @supports (animation-timeline:scroll()) {
      .back,.press {animation:dock linear both;animation-timeline:scroll(root block)}
      .back {animation-name:inland}
      @keyframes dock {50%{transform:translate(33px,-28px) scale(1.28)}to{transform:scaleX(.73) scale(1.66)}}
      @keyframes inland {50%{transform:scale(1.42)}to{transform:translateX(-15%) scale(1.92);opacity:.52}}
    }
  }
</style>
