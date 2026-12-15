<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Launch pad", "Gravity turn", "Coast"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    let cleanup: (()=>void) | undefined;
    let live=true;
    void import('gsap/ScrollTrigger').then(({ScrollTrigger})=>{
      gsap.registerPlugin(ScrollTrigger);
      if(!live){
        if(!ScrollTrigger.getAll().length) { ScrollTrigger.disable(); gsap.ticker.sleep(); }
        return;
      }
      if(!ScrollTrigger.getAll().length) { ScrollTrigger.disable(); ScrollTrigger.enable(); }
      const match=gsap.matchMedia();
      match.add('(prefers-reduced-motion: no-preference)',()=>{
        const line=gsap.timeline({
          scrollTrigger:{trigger:node,start:'top top',end:'bottom bottom',scrub:true},
          defaults:{ease:'none'}
        });
        line.to('.back',{transform:'translate(0%,0%) rotate(-23deg) scale(1)',duration:1},0)
          .to('.middle',{transform:'translate(-8%,4%) rotate(15deg) scale(1)',duration:.78},.05)
          .to('.near',{transform:'translate(1%,7%) rotate(13deg) scale(1)',duration:.65,ease:'sine.inOut'},.35);
      },node);
      cleanup=()=>{
        match.revert();
        if(!ScrollTrigger.getAll().length) { ScrollTrigger.disable(); gsap.ticker.sleep(); }
      };
    });
    function measure() {
      const bounds=node.getBoundingClientRect();
      progress=Math.min(1,Math.max(0,-bounds.top/Math.max(1,bounds.height-innerHeight)));
    }
    const button=node.querySelector('button');
    function advance() {
      const next=act===0?.5:act===1?1:0;
      const top=scrollY+node.getBoundingClientRect().top+next*(node.clientHeight-innerHeight);
      window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    button?.addEventListener('click',advance);
    window.addEventListener('scroll',measure,{passive:true});
    window.addEventListener('resize',measure);
    measure();
    return ()=>{
      live=false;
      cleanup?.();
      button?.removeEventListener('click',advance);
      window.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
    };
  };
</script>

<main {@attach travel}>
  <section style:--p={progress}>
    <svg viewBox="0 0 600 600" aria-label="a trajectory plotted from a curved horizon to a distant satellite" role="img">
      <g transform="translate(0 0)" class="layer back"><circle cx="300" cy="300" r="245" stroke="var(--ink)" fill="none" stroke-width="1.4"/>{#each Array.from({length:72},(_,idx)=>idx) as j (j)}
          <path d={j%6?'M300 19V37':'M300 19V65'} transform={'rotate('+j*5+' 300 300)'} stroke="var(--shade)" stroke-width="3"/>
        {/each}</g>
      <g transform="translate(0 0)" class="layer middle">{#each Array.from({length:6},(_,idx)=>idx) as j (j)}
          <path fill="none" stroke="var(--ink)" stroke-width="2" transform={'rotate('+(j*7-17)+' 300 300)'} d="M160 619Q-92 45 573 149"/>
        {/each}</g>
      <g transform="translate(0 0)" class="layer near"><circle cx="242" cy="850" r="410" fill="var(--shade)"/><circle cx="453" cy="142" r="16" fill="var(--spot)"/><path d="M453 76V211M385 142H521" stroke="var(--spot)" stroke-width="3"/></g>
    </svg>
    <article><small>Orbit Journal</small>
      <h1>ORBIT</h1>
      <p>{acts[act]}</p>
    </article>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(20.2% 0.046 253.5); --ink: oklch(92.9% 0.047 224.1); --spot: oklch(69.6% 0.201 39.9); --shade: oklch(59.1% 0.082 219.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:310dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"s" "h" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(0,1fr) auto auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  article { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(24.00vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"s h" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:13.00vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-5deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}

  @media(min-width:1200px) { article {text-align:right} }
  svg {clip-path:circle(49%)}
</style>
