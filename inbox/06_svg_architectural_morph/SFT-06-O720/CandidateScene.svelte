<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　20</small><h1>Dill</h1></section>
<article>
 <svg role="img" aria-label="Green fronds around a silver fish." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#80a5ae"/><stop offset=".63" stop-color="#9ccb60"/><stop offset="1" stop-color="#80a5ae"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#80a5ae"/><stop offset="1" stop-color="#ee9257"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="300" cy="306" rx="279" ry="208" fill="#fdeabc"/>
    <ellipse cx="300" cy="306" rx="251" ry="178" fill="#214954"/>
    <path d="M109 312Q280 115 518 333Q312 456 109 312L118 213L84 349" fill="#80a5ae"/>
    <circle cx="437" cy="306" r="22" fill="#214954"/>
    <circle cx="418" cy="385" r="44" fill="#ee9257"/><g class="part"><path fill="none" d="M86 379L471 143" stroke="#9ccb60" stroke-width="9"/>
    <path d="M144 342L251 169L188 345" fill="#9ccb60"/>
    <path d="M294 258L346 124L327 241" fill="#9ccb60"/>
    <path d="M304 238L543 224L339 204" fill="#9ccb60"/></g></g>
 </svg>
</article>
<aside><p>Green fronds around a silver fish.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #214954 l c h);color:#fdeabc;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fdeabc;color:#214954;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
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
