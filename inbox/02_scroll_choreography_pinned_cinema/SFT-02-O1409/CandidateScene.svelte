<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  const pages=["A bead of light splits in two.", "One colour takes the stairs.", "The other floats through a mirror."];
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
        scale:4.01,rotation:-1,opacity:.05,ease:'power2.in',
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
  <h1>Glass Portal</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:72},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--shade)" stroke-width="5" fill="none"/>
        {/each}
      <g class="key"><circle cx="-113" cy="8" r="121" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="123" cy="-3" r="123" fill="var(--light)" stroke="none" stroke-width="0"/></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C2x1409" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <ellipse cx="0" cy="0" rx="279" ry="169" fill="black" stroke="none" stroke-width="0"/>
        </mask></defs>
        <g mask="url(#C2x1409)">
          <ellipse cx="0" cy="0" rx="341" ry="241" fill="var(--ink)" stroke="none" stroke-width="0"/>
          <g class="mark"><path d="M-126 -198H126" fill="none" stroke="var(--spot)" stroke-width="13" /></g>
        </g>
      </svg>
    </div>
  </figure>
  <p aria-live="polite">{notes?'A rainbow makes a good compass.':pages[page]}</p>
  <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(91.1% 0.095 219.3); --paper: oklch(20.7% 0.060 317.9); --ink: oklch(95.2% 0.017 225.8); --spot: oklch(90.4% 0.095 226.7); --shade: oklch(68.4% 0.150 343.2);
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)} article {position:sticky;top:0}
  article {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"plate" "lead" "body" "turn";grid-template-rows:1fr auto auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:conic-gradient(var(--spot),var(--paper),var(--shade),var(--spot));border-radius:50%}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    article {grid-template-areas:"plate plate" "lead body" "lead turn";grid-template-columns:53fr 47fr;grid-template-rows:1fr auto auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.1vw,5.1dvh)}
    h1 {font-size:min(6.9vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 4.16s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(-61px)}}

  }
  
</style>
