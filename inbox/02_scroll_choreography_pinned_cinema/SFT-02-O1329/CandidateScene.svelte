<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["A train leaves the orbital loop.", "We watch the planet shrink.", "The next stop appears on radar."];
  let notes=$state(false);
  let height=$state(1);
  let y=$state(0);
  const page=$derived(Math.min(2,Math.max(0,Math.round(y/Math.max(height,1)))));
  let shuttle:Lenis|undefined;
  function animate(){
    if(prefersReducedMotion.current) return;
    const instance=new Lenis({autoRaf:true,lerp:.135,smoothWheel:true,respectReducedMotion:true});
    shuttle=instance;
    return ()=>{instance.destroy();shuttle=undefined};
  }
  function turn(){
    const top=((page+1)%3)*height;
    if(shuttle&&!prefersReducedMotion.current) shuttle.scrollTo(top,{duration:.92});
    else window.scrollTo({top,behavior:'instant'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height}/>
<main {@attach animate}>
  <article>
    <h1>Star Train</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky">{#each Array.from({length:137},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<circle cx="61" cy="-33" r="201" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*180.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="351" ry="57" fill="none" stroke="var(--ink)" stroke-width="6"/></g>
        {/each}</g>
        <g class="distant"><g class="life"><rect x="-273" y="-102" width="249" height="79" rx="41" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*41)+' '+(j*0)+')'}><circle cx="-227" cy="-62" r="14" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}</g></g>
        <g class="bank"><g transform="translate(309 278)">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <circle r={18+j*42} stroke="var(--ink)" stroke-width="13" fill="none"/>
        {/each}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The carriage follows the outer rail.':pages[page]}</p>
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
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"land" "mast" "words" "step";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:radial-gradient(var(--shade),var(--paper) 66%)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"mast land" "words land" "step land";grid-template-columns:42fr 58fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,15dvh)}
    p {font-size:min(3.38vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 6.77s ease-in-out infinite alternate}
    @keyframes glide {to{transform:scale(1.3)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(-4%)}}
      @keyframes rush {to{transform:scale(4.0) translateY(16%)}}
      @keyframes veer {50%{transform:scaleX(.73) scale(1.33)}to{transform:rotate(-19deg) scale(2.19)}}
    }
  }
  svg{rotate:-16deg}h1{text-transform:uppercase}
</style>
