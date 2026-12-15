<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　20</small><h1>Eel</h1></section>
<article>
 <svg role="img" aria-label="A long curve under the pier." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fb813d"/><stop offset=".63" stop-color="#f46c7c"/><stop offset="1" stop-color="#fb813d"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fb813d"/><stop offset="1" stop-color="#a684da"/></linearGradient>
 </defs>
 <g class="drift"><path d="M31 470Q104 203 291 342Q432 454 405 219L480 145Q538 592 261 403Q124 293 31 470" fill="#fbcd62"/>
    <circle cx="451" cy="165" r="62" fill="#fbcd62"/>
    <circle cx="463" cy="142" r="12" fill="#28213c"/><g class="part"><path d="M28 470Q133 229 302 396Q484 483 449 200Q506 551 303 414Q127 261 28 470" fill="#28213c"/>
    <path d="M506 152L523 169L586 119" fill="#fb813d"/></g></g>
 </svg>
</article>
<aside><p>A long curve under the pier.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #28213c l c h);color:#fbcd62;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fbcd62;color:#28213c;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}section{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
