<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {animate} from 'animejs';
  import {onDestroy} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const tones=["#ec8552", "#1a9586", "#dba645", "#a6548b"];
  const lit='#fa2a6b';
  let active=$state(-1);
  let setting=$state(9);
  let audio:AudioContext|undefined;
  let cancel:(()=>void)|undefined;
  function play(i:number,key:HTMLButtonElement){
    active=i;
    const ctx=audio??=new AudioContext();
    void ctx.resume();
    const tone=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
    tone.type='triangle';
    tone.frequency.value=275*2**([0,4,7,12][i]/12)*1;
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.085,t+setting/100);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.63);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);tone.stop(t+.98);
    cancel?.();
    const node=key.closest('article')?.querySelectorAll<SVGGElement>('.voice')[i];
    if(!node||prefersReducedMotion.current)return;
    const beat=animate(node,{scale:[.66,1],duration:570,ease:'outBack'});
    cancel=()=>beat.revert();
  }
  onDestroy(()=>{cancel?.();void audio?.close()});
</script>

<main>
  <article>
    <header><span>Singing water</span><h1>Bubble Bay</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Bubble Bay" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each tones as _,i(i)}<g transform="translate({102+128*i} {i%2?333:177})"><g class="voice" fill={i===active?lit:tones[i]}><circle r={72+i*13} stroke="currentColor" stroke-width="2"/><ellipse cx="-27" cy="-26" rx="32" ry="19" fill="#fff8" transform="rotate(-29)"/></g></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{active===-1?'Play a note':'Tone 0'+(active+1)}</span>
<div>{#each tones as color,i(i)}
<button style:--stripe={color} aria-pressed={active===i} onclick={e=>play(i,e.currentTarget)}>0{i+1}</button>
{/each}</div>
<label>Attack　{setting} cs<input type="range" min="1" max="25" bind:value={setting}/></label>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e3e4c7;--ink:#233327;--key:#235542;--on:#f8f8e1;--wash:#d5923d;--alt:#7e995d;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true]{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}div{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}div button{border-bottom:9px solid var(--stripe);font:600 clamp(15px,2vw,26px) monospace;min-height:83px}.voice{transform-box:fill-box;transform-origin:center}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
