<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import { SplitText } from 'gsap/SplitText';
  let back=$state(false);

  function print(title:HTMLElement) {
    gsap.registerPlugin(SplitText);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const split=SplitText.create(title,{type:'chars',tag:'span'});
      const run=gsap.to(split.chars,{
        yPercent:-23,rotation:-11,ease:'sine.inOut',duration:1.72,stagger:0.121,repeat:-1,yoyo:true
      });
      return ()=>{run.kill();split.revert();};
    });
    return ()=>{
      media.revert();
      if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();
    };
  }
</script>

<main class={{back}}>
  <h1 {@attach print}>Brass<br/>Wall</h1>
  <figure>
    <svg aria-hidden="true" viewBox="-300 -300 600 600" preserveAspectRatio="none">
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*62)+' '+(j*0)+')'}><rect x="-450" y="-340" width="31" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M-300 300V80A300 300 0 0 1 300 80V300Z" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
    </svg>
  </figure>
  <aside><small>Public art</small><p>Arcade</p></aside>
  <button aria-pressed={back} onclick={()=>back=!back}>{back?'Face A':'Face B'}</button>
</main>

<style>
  main { --light:oklch(55.7% 0.258 288.4); --paper: oklch(17.2% 0.033 215.0); --ink: oklch(89.4% 0.079 179.1); --spot: oklch(85.2% 0.284 141.6); --shade: oklch(53.1% 0.082 214.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;padding:5dvh 5vw;display:grid;grid-template-areas:"art art" "type type" "date btn";grid-template-columns:1fr 30vw;grid-template-rows:1fr auto auto;gap:3dvh 3vw}
  h1 {grid-area:type;align-self:center;perspective:760px;line-height:.94;font-size:min(15.6vw,14dvh);letter-spacing:-.046em;margin:0;letter-spacing:-.08em}
  figure {grid-area:art;min-height:0;position:relative;overflow:hidden;margin:0;background:var(--paper);border-radius:50% 50% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  aside {grid-area:date;align-self:center}
  small {font:600 clamp(.8rem,1.3vw,1.65rem)/1.24 system-ui;text-transform:uppercase;letter-spacing:.11em}
  p {font-size:clamp(1.34rem,4.8vw,3.1rem);line-height:1.03;letter-spacing:-.02em;margin:.15em 0 0}
  button {grid-area:btn;align-self:center;min-height:7dvh;padding:.3em;font-size:clamp(1rem,1.5vw,1.6rem)}
  .back figure {filter:hue-rotate(122deg) invert(.91)}
  .back svg {transform:rotate(-32deg) scale(.74)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {grid-template-areas:"art type" "art date" "btn date";grid-template-columns:47fr 53fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(10.0vw,19dvh)}
    aside{border-top:1px solid;padding-top:1em}
  }
  @media(prefers-reduced-motion:no-preference) {
    svg {animation:beat 4.48s ease-in-out alternate infinite}
    figure,svg {transition:transform .75s,filter .72s}
    @keyframes beat {to{translate:-4% -6%;rotate:1deg}}
  }
  
</style>
