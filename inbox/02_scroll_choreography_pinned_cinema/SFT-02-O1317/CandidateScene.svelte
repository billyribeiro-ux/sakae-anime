<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { prefersReducedMotion } from 'svelte/motion';
  import Lenis from 'lenis';
  const pages=["A blue pool gathers in a hollow.", "Bubbles magnify the stones.", "A prism breaks at the surface."];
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
    <h1>Blue Springs</h1>
    <figure>
      <svg viewBox="-408 -300 816 600" preserveAspectRatio="none" aria-hidden="true">
        <g class="sky"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        <g class="distant"><g class="life"><circle cx="62" cy="-94" r="91" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="29" cy="-141" r="23" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*129)+' '+(j*-23)+')'}><circle cx="-195" cy="-23" r="84" fill="none" stroke="var(--light)" stroke-width="12"/></g>
        {/each}</g></g>
        <g class="bank">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 151)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
      </svg>
    </figure>
    <p aria-live="polite">{notes?'The stones bend the reflected sky.':pages[page]}</p>
    <footer>
      <output>0{page+1} / 03</output>
      <button aria-pressed={notes} onclick={()=>notes=!notes}>{notes?'Story':'Note'}</button>
      <button onclick={()=>{notes=false;turn()}}>{page===2?'Start ↑':'Next ↓'}</button>
    </footer>
  </article>
</main>

<style>
  main { --light:oklch(90.1% 0.132 201.3); --paper: oklch(15.7% 0.091 300.8); --ink: oklch(90.2% 0.042 267.8); --spot: oklch(88.6% 0.136 194.1); --shade: oklch(67.8% 0.233 29.9);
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
  article {box-sizing:border-box;height:100dvh;position:sticky;top:0;overflow:clip;display:grid;grid-template-areas:"land" "mast" "words" "step";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw}
  h1 {grid-area:mast;font-size:clamp(2.34rem,9vw,5rem);line-height:.94;letter-spacing:-.061em;margin:0;align-self:center}
  figure {grid-area:land;margin:0;position:relative;overflow:hidden;background:linear-gradient(var(--paper),var(--shade),var(--spot))}
  svg {position:absolute;inset:0;width:100%;height:100%}
  p {grid-area:words;margin:0;font-size:clamp(1.4rem,5.3vw,2.6rem);letter-spacing:-.02em;line-height:1.12;align-self:center;text-wrap:balance}
  footer {grid-area:step;align-self:center}
  @media(min-width:960px) {
    article {grid-template-areas:"words step" "land land" "mast mast";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(7vw,10dvh)}
    p {font-size:min(2.58vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .life {animation:glide 6.77s ease-in-out infinite alternate}
    @keyframes glide {to{transform:translate(-15px,47px) scale(.81)}}
    @supports(animation-timeline:scroll()) {
      .sky,.bank,.distant {animation:advance linear both;animation-timeline:scroll(root block)}
      .bank {animation-name:rush}
      .distant {animation-name:veer}
      @keyframes advance {to{transform:scale(1.54) translateX(4%)}}
      @keyframes rush {to{transform:scale(4.0) translateY(16%)}}
      @keyframes veer {50%{transform:scale(1.3) scale(1.33)}to{transform:rotate(66deg) scale(2.19)}}
    }
  }
  figure{border-radius:0 0 7rem 7rem}
figure{background:repeating-linear-gradient(-56deg,var(--paper) 0 45px,var(--shade) 45px 49px);border-radius:50%;border:2px solid var(--shade)}svg{rotate:-17deg;scale:1.25}@media(min-width:960px){article{grid-template-areas:"land mast" "land words" "land step";grid-template-columns:59fr 41fr;grid-template-rows:auto 1fr auto}}
</style>
