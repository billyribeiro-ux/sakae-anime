<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Series A", "Second pass", "Overprint"];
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
        line.to('.back',{transform:'translate(3.4%,24%) scale(1.23)',duration:1},0)
          .to('.middle',{transform:'translateX(32%)',duration:.78},.05)
          .to('.near',{transform:'translate(-24%,-3%) scale(1.36)',duration:.65,ease:'sine.inOut'},.35);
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
    <header><small>Schnitt Journal</small>
      <h1>SCHNITT</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a registration mark on shifting ultramarine and ivory stripes" role="img">
      <g transform="translate(0 0)" class="layer back"><rect width="600" height="600" fill="var(--ink)"/>{#each Array.from({length:19},(_,idx)=>idx) as j (j)}
          <path d="M-20 0H620" stroke="var(--paper)" stroke-width={j%2?17:5} transform={'translate(0 '+j*33+')'}/>
        {/each}</g>
      <g transform="translate(0 0)" class="layer middle"><path d="M36 0L272 0L574 601H339Z" fill="var(--spot)"/></g>
      <g transform="translate(0 0)" class="layer near"><circle cx="306" cy="300" r="107" fill="var(--ink)"/><path d="M306 195V405M201 300H411" stroke="var(--paper)" stroke-width="24"/></g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(41.4% 0.188 261.8); --ink: oklch(95.7% 0.027 95.3); --spot: oklch(87.5% 0.170 98.5); --shade: oklch(18.9% 0.019 235.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:355dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"h" "s" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:auto minmax(0,1fr) auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  header { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(16.22vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:7.53vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:3deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}

  svg {clip-path:inset(2%)}
</style>
