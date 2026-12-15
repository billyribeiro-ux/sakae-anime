<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　22</small><h1>Loaf</h1></header>
<article>
 <svg role="img" aria-label="Three clean cuts through the crust." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#b85b24"/><stop offset=".63" stop-color="#ffd687"/><stop offset="1" stop-color="#b85b24"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#b85b24"/><stop offset="1" stop-color="#e89a42"/></linearGradient>
 </defs>
 <g class="drift"><path d="M32 392Q136 63 497 126Q607 157 529 289Q226 590 32 392" fill="#b85b24"/>
    <ellipse cx="135" cy="367" rx="101" ry="83" fill="#62311a"/>
    <ellipse cx="128" cy="360" rx="82" ry="74" fill="#ffd687"/><g class="part"><path d="M318 144L311 229L392 306Q286 295 264 158" fill="#ffd687"/>
    <path d="M231 177L224 267L291 346Q201 320 180 199" fill="#ffd687"/>
    <path d="M416 128L431 198L490 244Q425 247 375 125" fill="#ffd687"/></g></g>
 </svg>
</article>
<aside><p>Three clean cuts through the crust.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f3ca80 l c h);color:#62311a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#62311a;color:#f3ca80;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:12vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
