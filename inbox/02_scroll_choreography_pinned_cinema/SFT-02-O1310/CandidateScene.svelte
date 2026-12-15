<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["We follow a twist of blue.", "Two dragonflies cross the current.", "The banks close behind us."];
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
    <h1>River Fern</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky"><path d="M-456 36Q-283 -222 -141 -63T137 11Q228 -85 453 67L473 336H-465Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M-35 -62C368 67 -409 102 -266 378H53C-237 94 342 98 -35 -62Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><g transform="translate(29 -32)">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*90.0)+' 0 0)'}><ellipse cx="0" cy="-64" rx="23" ry="69" fill="var(--light)" stroke="var(--ink)" stroke-width="3"/></g>
        {/each}</g></g></g>
        <g class="bank"><g transform="translate(-298 237)">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--ink)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g><g transform="translate(366 207)">{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--shade)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g></g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The water cuts a double bend.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(79.0% 0.121 18.6); --paper: oklch(87.0% 0.063 143.8); --ink: oklch(31.3% 0.064 170.2); --spot: oklch(52.5% 0.184 60.7); --shade: oklch(59.9% 0.132 158.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:300dvh}
  footer {display:flex;gap:.4rem;justify-content:space-between;align-items:center}
  output {font:600 clamp(.86rem,1.15vw,1.6rem) system-ui}
  button {min-width:31%;min-height:6dvh;padding:.35em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"words" "land" "mast" "step";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:linear-gradient(68deg,var(--shade),var(--paper))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"words step" "land land" "mast mast";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,10dvh)}
    p {font-size:min(2.58vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 6.02s ease-in-out infinite alternate}
    @keyframes glide {to{transform:rotate(31deg) skewX(7deg)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(4%)}}
      @keyframes rush {to{transform:scale(3.4) translateY(16%)}}
      @keyframes veer {50%{transform:translateY(-61px) scale(1.33)}to{transform:translate(-15px,47px) scale(.81) scale(2.19)}}
    }
  }
  
</style>
