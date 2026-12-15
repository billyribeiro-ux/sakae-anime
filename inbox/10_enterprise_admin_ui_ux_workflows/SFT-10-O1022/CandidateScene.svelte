<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let copy=$state('The quiet hours');
  let size=$state(83);
  let track=$state(-3);
  let black=$state(false);
</script>

<main>
  <article>
    <header><small>◩　FOUNDRY</small><span>Proof desk</span><h1>Type House</h1></header>
    <figure>
<section class={{black}}><em>Qq</em><b>Ag　/　Specimen IX</b>
<div style:font-size={'min('+size+'px,17vw)'} style:letter-spacing={track/100+'em'}>{copy||'—'}</div>
<small>{copy.length} characters · {size}px</small></section>    </figure>
    <aside>
<label>Proof text<input maxlength="46" bind:value={copy}/></label>
<label>Size · {size}<input type="range" min="20" max="140" bind:value={size}/></label>
<label>Tracking · {track/100} em<input type="range" min="-6" max="14" bind:value={track}/></label>
<nav><button aria-pressed={black} onclick={()=>black=!black}>Invert</button><button class="go" onclick={()=>{size=83;track=-3;copy='The quiet hours';black=false}}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "a f";grid-template-columns:minmax(326px,1fr) 1.8fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}button{border-radius:1.6em}header{border-bottom:3px double;padding-bottom:14px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}section{padding:2em 1em;border:1px solid currentColor;transition:background .5s}section.black{color:var(--paper);background:var(--ink)}section small{color:inherit}div{font-family:'Instrument Serif',serif;line-height:1;margin-block:.86em;overflow-wrap:anywhere}input:not([type]){background:transparent;color:inherit;font:inherit;border:1px solid;padding:0 .6em}
  section{background:#efd546}section.black{background:#14151a;color:white}em{display:block;font:italic clamp(99px,12vw,211px)/.95 Georgia;color:#bc291b;text-align:right;padding-right:.1em}div{margin-block:.5em}main{--paper:#cbded4}section small{font-size:12px}
  @media(min-width:900px){main{--paper:#321426;--ink:#ffe6ad;--key:#ff8b41;--on:#351210}article{grid-template-areas:"f h" "f a";grid-template-columns:1.65fr 1fr}header{display:grid;gap:20px;border:none}h1{font-size:clamp(58px,7vw,111px);font-style:italic}section{border:none;background:repeating-linear-gradient(130deg,#f8a034 0 25px,#f9ae41 25px 27px);color:#341423;border-radius:52% 52% 3px 3px;padding:44px}section.black{color:#fffce5;background:#090516}em{font-size:236px;text-align:center;display:block}section b{display:none}aside{border-radius:3px}input{accent-color:#ec9323}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
