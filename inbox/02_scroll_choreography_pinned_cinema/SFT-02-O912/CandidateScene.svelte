<script lang="ts">
  import '@fontsource-variable/archivo';
  const stops = ['Railway', 'Bridge', 'South gate'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(95-190*t)+' '+(-24*Math.sin(t*Math.PI))+') rotate('+(-14*t)+')');

  function onward() {
    window.scrollTo({top:((stop+1)%3)*h,behavior: quiet?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={h}/>
<main {@attach ()=>{
  const pref=matchMedia('(prefers-reduced-motion:reduce)');
  const read=()=>{quiet=pref.matches;};
  read();
  pref.addEventListener('change',read);
  return ()=>pref.removeEventListener('change',read);
}}>
  <section>
    <header><small>Fair parade　•　12</small><h1>Folk Train</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A scarlet locomotive carrying accordion players" role="img">
      <g transform={'translate('+(-442*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*245)+' '+(j*0)+')'}><path d="M0 640V426Q105 286 216 426V640" fill="none" stroke="var(--shade)" stroke-width="22" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <rect x="-216" y="-41" width="435" height="149" rx="12" fill="var(--spot)" stroke="var(--ink)" stroke-width="9" /><rect x="-231" y="-172" width="193" height="174" rx="3" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="-191" y="-137" width="119" height="103" rx="4" fill="var(--light)" stroke="none" stroke-width="0" /><rect x="106" y="-174" width="60" height="135" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="-115" cy="103" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' -115 103)'}><path d="M-115 42V103" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="-115" cy="103" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="113" cy="103" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 113 103)'}><path d="M113 42V103" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="113" cy="103" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><circle cx="136" cy="-222" r="37" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="47" cy="-259" r="55" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*152)+' '+(j*0)+')'}><rect x="0" y="610" width="14" height="71" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="0" y="639" width="156" height="9" rx="1" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(79.1% 0.151 70.7); --paper: oklch(94.4% 0.043 107.2); --ink: oklch(20.1% 0.017 312.7); --spot: oklch(62.4% 0.215 29.4); --shade: oklch(76.9% 0.048 110.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:right }
  small,output {font:600 clamp(.84rem,1.3vw,1.3rem)/1.4 system-ui;letter-spacing:.1em;text-transform:uppercase}
  h1 {font-size:clamp(2.5rem,11vw,6.6rem);line-height:1.04;margin:.12em 0 0;letter-spacing:-.03em}
  svg {position:absolute;inset:0;width:100%;height:100%;z-index:-1}
  .dolly {scale:.53}
  footer {display:flex;align-items:center;justify-content:space-between;text-align:left}
  strong {display:block;font:600 clamp(1.1rem,3vw,3rem)/1.1 system-ui;text-transform:none;letter-spacing:0;margin-top:.16em}
  button {font-size:clamp(.95rem,1.4vw,1.6rem);min-height:7dvh;padding-inline:1em}
  @media(min-width:650px) {.dolly{scale:.84}}
  @media(min-width:1100px) {.dolly{scale:1.05} h1{font-size:min(7.3vw,12dvh)}}
  @media(prefers-reduced-motion:no-preference) {
    .float {animation:bob 2.58s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.30s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-9px)}}
    @keyframes turn {to {transform:translate(-121px,-28px) scale(.8)}}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    .axle{transform-box:fill-box;transform-origin:center;animation:roll 4s linear infinite}
    @keyframes roll{to{transform:rotate(360deg)}}
  }
  @media(min-width:980px){.dolly{scale:.89}}
  @media(min-width:980px){ .dolly{scale:0.78} h1{font-size:min(6vw,10dvh)} }
</style>
