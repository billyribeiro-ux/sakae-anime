<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
  const pages=["The presses sleep in a brick hall.", "A radio crackles above the belt.", "Steel starts moving to a drum beat."];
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
    <h1>Detroit</h1>
    <figure>
      <div>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*49)+' '+(j*0)+')'}><rect x="-450" y="-340" width="24" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        <g class="press"><g class="front"><path d="M0 -243 37 -185 93 -225 105 -157 172 -172 157 -105 225 -93 185 -37 243 0 185 37 225 93 157 105 172 172 105 157 93 225 37 185 0 243 -37 185 -93 225 -105 157 -172 172 -157 105 -225 93 -185 37 -243 0 -185 -37 -225 -93 -157 -105 -172 -172 -105 -157 -93 -225 -37 -185Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="0" cy="0" r="88" fill="var(--paper)" stroke="none" stroke-width="0"/></g></g>
      </svg>
      </div>
      <figcaption>Travel Press　/　No. 08</figcaption>
    </figure>
    <p aria-live="polite">{notes?'A discarded cog inspired this cover.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(75.9% 0.192 210.0); --paper: oklch(45.2% 0.290 263.2); --ink: oklch(97.0% 0.025 83.8); --spot: oklch(97.0% 0.244 88.1); --shade: oklch(64.6% 0.290 338.2);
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {height:100dvh;overflow:clip;position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-areas:"image" "title" "story" "step";grid-template-rows:1fr auto auto auto;padding:3.5dvh 5vw;gap:2dvh 3vw}
  h1 {grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min(13.29vw,14dvh);line-height:.96;text-transform:uppercase}
  footer {grid-area:step;align-self:center}
  p {grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}
  figure {grid-area:image;margin:0;position:relative}
  div {position:absolute;inset:0;overflow:hidden;background:var(--ink);rotate:4deg}
  svg {position:absolute;inset:0;width:100%;height:100%}
  figcaption {position:absolute;bottom:0;right:0;background:var(--ink);color:var(--paper);padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  @media(min-width:978px) {
    article {grid-template-areas:"image title" "image story" "step story";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:4dvh 4vw}
    h1 {font-size:min(6.15vw,18dvh)}
    p {font-size:min(3.6vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .front {animation:glide 4.13s alternate infinite ease-in-out}
    @keyframes glide {to{transform:translateY(-61px)}}
    @supports (animation-timeline:scroll()) {
      .back,.press {animation:dock linear both;animation-timeline:scroll(root block)}
      .back {animation-name:inland}
      @keyframes dock {50%{transform:skewX(-16deg) scale(1.28)}to{transform:rotate(-19deg) scale(1.66)}}
      @keyframes inland {50%{transform:scale(1.42)}to{transform:translateX(-15%) scale(1.92);opacity:.52}}
    }
  }

</style>
