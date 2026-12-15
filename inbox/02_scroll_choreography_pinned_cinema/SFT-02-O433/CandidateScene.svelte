<script lang="ts">
  import '@fontsource-variable/newsreader';
  import Lenis from 'lenis';
  import type { Attachment } from 'svelte/attachments';

  const acts = ["Dig site", "Fragments", "Restored"];
  let progress = $state(0);
  const act = $derived(progress < .34 ? 0 : progress < .8 ? 1 : 2);

  const travel: Attachment<HTMLElement> = node => {
    const rest=matchMedia('(prefers-reduced-motion: reduce)');
    const smooth=new Lenis({ autoRaf:false,lerp:.11,smoothWheel:!rest.matches });
    let cancel: (()=>void) | undefined;
    let live=true;
    void import('tempus').then(({default:clock})=>{
      if(!live){
        if(!clock.inspect().length)clock.pause();
        return;
      }
      clock.play();
      const off=clock.add(({time})=>{if(!document.hidden)smooth.raf(time)});
      cancel=()=>{
        off?.();
        if(!clock.inspect().length) clock.pause();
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
      smooth.scrollTo(top,{immediate:rest.matches});
    }
    button?.addEventListener('click',advance);
    window.addEventListener('scroll',measure,{passive:true});
    window.addEventListener('resize',measure);
    measure();
    return ()=>{
      live=false;
      cancel?.();
      smooth.destroy();
      button?.removeEventListener('click',advance);
      window.removeEventListener('scroll',measure);
      window.removeEventListener('resize',measure);
    };
  };
</script>

<main {@attach travel}>
  <section style:--p={progress}>
    <header><small>Etruria Journal</small>
      <h1>Etruria</h1>
      <p>{acts[act]}</p>
    </header>
    <svg viewBox="0 0 600 600" aria-label="a clay vessel emerging between fragments of a mosaic" role="img">
      <g class="layer back">{#each Array.from({length:24},(_,idx)=>idx) as j (j)}
          <path d="M302 13H349L338 54H311Z" transform={'rotate('+j*15+' 300 300)'} fill="var(--shade)"/>
        {/each}</g>
      <g class="layer middle"><path d="M229 99H371Q339 163 412 223Q523 314 401 464H206Q65 333 202 219Q261 169 229 99Z" fill="var(--spot)"/><ellipse cx="300" cy="101" rx="87" ry="16" fill="var(--ink)"/></g>
      <g class="layer near"><path d="M151 281H455M147 335H456M164 384H439" stroke="var(--paper)" stroke-width="9"/>{#each Array.from({length:8},(_,idx)=>idx) as j (j)}
          <path d="M0 0L19 -17V17Z" transform={'translate('+(169+35*j)+' 309)'} fill="var(--ink)"/>
        {/each}</g>
    </svg>
    <footer>
      <output>0{act+1} / 03</output>
      <div aria-hidden="true"></div>
      <button>{act===2?'Restart ↑':'Next act ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --paper: oklch(85.0% 0.020 72.5); --ink: oklch(27.9% 0.027 359.7); --spot: oklch(42.3% 0.100 34.4); --shade: oklch(50.6% 0.041 68.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:310dvh }
  section { box-sizing:border-box;position:sticky;top:0;height:100dvh;display:grid;gap:3dvh;
    grid-template-areas:"h" "s" "f";grid-template-columns:minmax(0,1fr);
    grid-template-rows:auto minmax(0,1fr) auto;align-items:center;
    overflow:clip;padding:5dvh 5vw }
  header { grid-area:h;min-width:0 }
  small,output {font:500 clamp(.75rem,1vw,1.15rem) ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  h1 {font:inherit; font-size:min(20.69vw,15dvh);line-height:1;letter-spacing:-.064em; margin:.14em 0}
  p {margin:0; font-size:clamp(1.2rem,2.5vw,3.3rem);letter-spacing:-.04em}
  svg {grid-area:s; width:100%;height:100%;min-height:0;min-width:0; overflow:hidden}
  .layer {transform-origin:50% 50%;transform-box:view-box}
  footer {grid-area:f;display:flex;align-items:center;gap:2em}
  footer div {height:2px;flex:1;background:linear-gradient(90deg,var(--ink) calc(var(--p)*100%),var(--shade) 0)}
  @media(min-width:768px) { section {padding:5dvh 6vw} }
  @media(min-width:1200px) {
    section {grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr) auto;gap:4vw}
    h1 {font-size:9.61vw}
  }
  @keyframes enter {from {opacity:.53;scale:.86; rotate:-9deg}}
  @media(prefers-reduced-motion:no-preference) {svg {animation:enter 1.95s cubic-bezier(.15,.6,.3,1)}}
  @media (prefers-reduced-motion:no-preference) {
    .back {transform:rotate(calc(var(--p)*60deg))}
    .middle {transform:scale(calc(1 + var(--p)*0.14))}
    .near {transform:scale(calc(1 + var(--p)*0.14))}
  }
  @media(min-width:1200px) { header { align-self:end;text-align:left;padding-block:6dvh } }
  svg {clip-path:polygon(0 0,100% 12%,100% 100%,0 88%)}
  h1 {font-style:italic}
</style>
