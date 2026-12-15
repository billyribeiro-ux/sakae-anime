<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　16</small><h1>Rose</h1></header>
<article>
 <svg role="img" aria-label="Branching fans of coral." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fa6c72"/><stop offset=".63" stop-color="#c04643"/><stop offset="1" stop-color="#fa6c72"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fa6c72"/><stop offset="1" stop-color="#eaa557"/></linearGradient>
 </defs>
 {#each Array(14) as _, i (i)}<circle fill="none" stroke="#c04643" stroke-width="3" cx={300+248*Math.cos(i*2.4)} cy={300+255*Math.sin(i*2.4)} r={5+i%6*4}/>{/each}<g class="drift"><path d="M51 522Q173 401 268 467L291 62L344 464Q427 373 571 529" fill="#fa6c72"/><g class="part">{#each Array(4) as _, i (i)}<g transform={"translate("+(0+i*29)+" "+(0+i*-77)+")"}><path d="M259 503Q4 380 132 250Q83 420 281 419" fill="#fa6c72"/>
    <path d="M141 451Q74 378 80 318Q81 467 327 499" fill="#c04643"/></g>{/each}<g transform="translate(600 0) scale(-1 1)">{#each Array(4) as _, i (i)}<g transform={"translate("+(0+i*29)+" "+(0+i*-77)+")"}><path d="M259 503Q4 380 132 250Q83 420 281 419" fill="#fa6c72"/>
    <path d="M141 451Q74 378 80 318Q81 467 327 499" fill="#c04643"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>Branching fans of coral.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #441e38 l c h);color:#ffeeae;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffeeae;color:#441e38;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:12vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
