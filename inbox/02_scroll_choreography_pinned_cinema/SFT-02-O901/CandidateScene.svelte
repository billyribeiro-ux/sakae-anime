<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const stops = ['Quay', 'Big top', 'Moon gate'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-72+170*t)+' '+(66*Math.sin(t*6.28))+') rotate('+(16*t)+')');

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
    <header><small>Fair parade　•　01</small><h1>Night Circus</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A leaping circus lion surrounded by a wheel of fire" role="img">
      <g transform={'translate('+(-365*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--light)"/>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*292)+' '+(j*0)+')'}><path d="M-182 655Q-11 59 172 655Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing"><path d="M0 -242 30 -178 79 -229 86 -158 149 -191 132 -122 203 -132 165 -72 235 -59 179 -15 241 20 174 44 222 97 151 98 178 164 111 142 115 213 58 170 40 239 0 180 -40 239 -58 170 -115 213 -111 142 -178 164 -151 98 -222 97 -174 44 -241 20 -179 -15 -235 -59 -165 -72 -203 -132 -132 -122 -149 -191 -86 -158 -79 -229 -30 -178Z" fill="var(--spot)" stroke="var(--light)" stroke-width="7" /></g><circle cx="0" cy="0" r="146" fill="var(--light)" stroke="none" stroke-width="0"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*126)+' '+(j*0)+')'}><circle cx="-63" cy="-18" r="14" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}<ellipse cx="0" cy="57" rx="92" ry="51" fill="var(--ink)" stroke="none" stroke-width="0"/><path d="M-28 34H28L0 62Z" fill="var(--paper)" stroke="none" stroke-width="0" /><path d="M0 62Q-27 95 -52 67M0 62Q27 95 52 67" fill="none" stroke="var(--paper)" stroke-width="6" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*157)+' '+(j*0)+')'}><path d="M0 588 12 631 55 643 12 655 0 698 -12 655 -55 643 -12 631Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(81.0% 0.149 68.4); --paper: oklch(23.0% 0.047 311.1); --ink: oklch(96.2% 0.052 91.8); --spot: oklch(60.4% 0.194 30.2); --shade: oklch(37.5% 0.074 327.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:center }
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
    .float {animation:bob 1.50s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 1.70s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-32px) rotate(-6deg)}}
    @keyframes turn {to {transform:rotate(38deg)}}
  }
  
  @media(min-width:980px){.dolly{scale:.82}header{text-align:left}}
</style>
