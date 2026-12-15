<script lang="ts">
  import '@fontsource-variable/fraunces';
  let angle=$state(19),tilt=$state(-16);
</script>

<main>
<article>
<figure>

<div class="box" style:transform={'rotateX('+tilt+'deg) rotateY('+angle+'deg)'}>
 <div class="front"><strong>Frame</strong></div>
 <div class="back"><span>Frame<br/>EDITION 20</span></div>
 <div class="left">Frame</div>
 <div class="right">✳</div>
 <div class="top"></div>
 <div class="base"></div>
</div>
</figure>
<header>
<b>20</b>
<h1>Edition</h1>
</header>
<section><h2>Photo portfolio</h2>

<nav>{#each [0,90,180] as deg,i (deg)}
 <button aria-pressed={angle===deg} onclick={()=>angle=deg}>{['Front','Spine','Back'][i]}</button>
{/each}</nav>
<label>Turn　{angle}°<input type="range" min="-180" max="180" bind:value={angle}/></label>
<label>Tilt　{tilt}°<input type="range" min="-65" max="65" bind:value={tilt}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --light:#af9cb9;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.55fr minmax(326px,1fr) }}
  main{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:11px 11px}figure{background:var(--paper);outline:1px solid;outline-offset:4px}header,section{background:var(--paper);padding:18px}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}

  figure{perspective:1000px;min-height:330px;container-type:inline-size;background:radial-gradient(ellipse at 50% 83%,#0003,transparent 29%),var(--soft)}
  @media(min-width:630px){figure{min-height:clamp(430px,61vw,650px)}}
  .box{--w:61cqw;--h:39cqw;--z:9cqw;position:relative;width:var(--w);height:var(--h);transform-style:preserve-3d;transition:transform .68s cubic-bezier(.2,.8,.25,1)}
  .box div{position:absolute;display:grid;place-items:center;text-align:center;width:100%;height:100%;border:1px solid #0003;backface-visibility:hidden}
  .front{background:var(--key);color:var(--on);transform:translateZ(calc(var(--z)/2));background:linear-gradient(90deg,var(--key) 54%,var(--light) 54%)}
  strong{font:490 7cqw/1 'Fraunces Variable',serif;letter-spacing:-.06em;justify-self:start;margin:3cqw;font-style:italic}
  .back{background:var(--ink);color:var(--paper);transform:rotateY(180deg) translateZ(calc(var(--z)/2));font:600 3cqw monospace}
  .back span{border-block:2px solid;padding:1em 0}
  .box .left,.box .right{width:var(--z);left:calc((var(--w) - var(--z))/2);background:color-mix(in oklch,var(--key) 82%,black);color:var(--on);font-size:min(4cqw,26px);writing-mode:vertical-rl}
  .left{transform:rotateY(-90deg) translateZ(calc(var(--w)/2))}
  .right{transform:rotateY(90deg) translateZ(calc(var(--w)/2))}
  .box .top,.box .base{height:var(--z);top:calc((var(--h) - var(--z))/2);background:var(--wash)}
  .top{transform:rotateX(90deg) translateZ(calc(var(--h)/2))}
  .base{transform:rotateX(-90deg) translateZ(calc(var(--h)/2))}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
