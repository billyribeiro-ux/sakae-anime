<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　03</small><h1>Fennel</h1></div>
<figure>
 <svg role="img" aria-label="Pale layers under a green fan." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#61954b"/><stop offset=".63" stop-color="#fbf1c6"/><stop offset="1" stop-color="#61954b"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#61954b"/><stop offset="1" stop-color="#91b571"/></linearGradient>
 </defs>
 <g class="drift"><path d="M302 366L85 143L162 107L318 283L333 61L404 129L354 288L509 140L551 224L341 357" fill="#61954b"/>
    <ellipse cx="290" cy="403" rx="145" ry="137" fill="#fbf1c6"/><g class="part"><path d="M190 277Q67 514 300 536Q217 405 190 277" fill="#91b571"/>
    <path d="M414 289Q503 529 308 523Q411 454 414 289" fill="#fbf1c6"/>
    <path d="M267 487Q326 442 222 355" fill="#61954b"/></g><g class="still"><path fill="none" d="M202 361Q177 438 262 497" stroke="#0c3422" stroke-width="4"/>
    <path fill="none" d="M338 497Q398 439 398 384" stroke="#0c3422" stroke-width="4"/></g></g>
 </svg>
</figure>
<footer><p>Pale layers under a green fan.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #dbe5bf l c h);color:#0c3422;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#0c3422;color:#dbe5bf;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,9.0vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
