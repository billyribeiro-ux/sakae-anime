<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
  const pages=["Lanterns sway above the crossing.", "A thousand lights open at once.", "Even the paving starts to glow."];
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
    <h1>Macau</h1>
    <figure>
      <svg viewBox="-380 -300 760 600" aria-hidden="true" preserveAspectRatio="none">
        <g class="back">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}</g>
        <g class="press"><g class="front"><path d="M0 -315V-127M0 142V264" fill="none" stroke="var(--ink)" stroke-width="21" /><ellipse cx="0" cy="0" rx="182" ry="206" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*59)+')'}><ellipse cx="0" cy="-148" rx="111" ry="47" fill="none" stroke="var(--paper)" stroke-width="6"/></g>
        {/each}</g></g>
      </svg>
      <figcaption>Travel Press　/　No. 25</figcaption>
    </figure>
    <p aria-live="polite">{notes?'A silk shade filters the city.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>
<style>
  main { --light:oklch(95.1% 0.104 192.3); --paper: oklch(26.2% 0.042 233.4); --ink: oklch(97.0% 0.034 316.1); --spot: oklch(77.1% 0.172 342.8); --shade: oklch(63.1% 0.184 281.7);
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
  h1 {grid-area:title;align-self:center;letter-spacing:-.075em;margin:0;font-size:min(18.60vw,14dvh);line-height:.96;}
  footer {grid-area:step;align-self:center}
  p {grid-area:story;align-self:center;margin:0;line-height:1.17;letter-spacing:-.027em;font-size:clamp(1.38rem,5.9vw,2.46rem);text-wrap:balance}
  figure {grid-area:image;margin:0;position:relative;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 71%)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  figcaption {position:absolute;top:0;left:0;background:var(--ink);color:var(--paper);padding:.68em 1em;font:600 clamp(.78rem,1.4vw,1.98rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  @media(min-width:978px) {
    article {grid-template-areas:"title image" "story image" "step image";grid-template-columns:44fr 56fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:4dvh 4vw}
    h1 {font-size:min(8.61vw,18dvh)}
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
