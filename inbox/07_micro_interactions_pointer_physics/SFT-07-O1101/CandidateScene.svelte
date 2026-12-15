<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {animate} from 'motion';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tones=["#a6548b", "#1a9586", "#ec8552", "#ed604e"];
  const lit='#fff0ad';
  let active=$state(-1);
  let setting=$state(0);
  let audio:AudioContext|undefined;
  let cancel:(()=>void)|undefined;
  function play(i:number,key:HTMLButtonElement){
    active=i;
    const ctx=audio??=new AudioContext();
    void ctx.resume();
    const tone=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
    tone.type='sine';
    tone.frequency.value=129*2**([0,3,7,12][i]/12)*2**(setting/12);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.085,t+.014);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.63);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);tone.stop(t+.98);
    cancel?.();
    const node=key.closest('article')?.querySelectorAll<SVGGElement>('.voice')[i];
    if(!node||prefersReducedMotion.current)return;
    const beat=animate(node,{scale:[.69,1.08,1]},{duration:.49});
    cancel=()=>beat.cancel();
  }
  onDestroy(()=>{cancel?.();void audio?.close()});
</script>

<main>
  <article>
    <header><span>Brass bowls</span><h1>Night Bell</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Night Bell" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each tones as _,i(i)}<g transform="translate({99+i*134} {100+62*i})"><g class="voice" fill={i===active?lit:tones[i]}><path d="M-65 -29H65Q59 71 0 71T-65 -29"/><ellipse cy="-28" rx="65" ry="16" fill="#421319" stroke="#ddac52" stroke-width="7"/></g></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{active===-1?'Play a note':'Tone 0'+(active+1)}</span>
<div>{#each tones as color,i(i)}
<button style:--stripe={color} aria-pressed={active===i} onclick={e=>play(i,e.currentTarget)}>0{i+1}</button>
{/each}</div>
<label>Register　{setting} st<input type="range" min="-12" max="12" bind:value={setting}/></label>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "a" "f";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}div{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}div button{border-bottom:9px solid var(--stripe);font:600 clamp(15px,2vw,26px) monospace;min-height:83px}.voice{transform-box:fill-box;transform-origin:center}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
