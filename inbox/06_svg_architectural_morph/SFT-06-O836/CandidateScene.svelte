<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　11</small><h1>Cut</h1></section>
<figure>
 <svg role="img" aria-label="A circular paper cutter." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#a6aba0"/><stop offset=".63" stop-color="#e66a2d"/><stop offset="1" stop-color="#a6aba0"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#a6aba0"/><stop offset="1" stop-color="#eec774"/></linearGradient>
 </defs>
 <g class="drift"><path d="M48 393H546V454H48" fill="#251a2d"/>
    <path d="M78 314L533 249L555 425H112" fill="#e66a2d"/><g class="part"><g transform="translate(271 216) scale(0.6254826254826255) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(36) as _, i (i)}<g transform={"rotate(" + i * 10.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#251a2d"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#251a2d"/>
    <circle cx="300" cy="300" r="125" fill="#fcf2cf"/>
    <circle cx="300" cy="300" r="54" fill="#e66a2d"/>
    <circle cx="300" cy="300" r="19" fill="#fcf2cf"/></g></g></g><path d="M125 461H165V521H125" fill="#a6aba0"/>
    <path d="M406 461H446V521H406" fill="#a6aba0"/></g>
 </svg>
</figure>
<footer><p>A circular paper cutter.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #fcf2cf l c h);color:#251a2d;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#251a2d;color:#fcf2cf;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-38px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,12vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
