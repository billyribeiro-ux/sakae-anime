<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　04</small><h1>Spindle</h1></header>
<article>
 <svg role="img" aria-label="Thread travels between two spools." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#b76a51"/><stop offset=".63" stop-color="#f28bba"/><stop offset="1" stop-color="#b76a51"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#b76a51"/><stop offset="1" stop-color="#fdb667"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M189 49L491 262L303 555L52 299Z" stroke="#ffeacc" stroke-width="5"/><g class="part"><g transform="translate(163 170) scale(0.47876447876447875) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#f28bba"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#f28bba"/>
    <circle cx="300" cy="300" r="125" fill="#4a1638"/>
    <circle cx="300" cy="300" r="54" fill="#f28bba"/>
    <circle cx="300" cy="300" r="19" fill="#4a1638"/></g></g><g transform="translate(402 406) scale(0.5945945945945946) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#ffeacc"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#ffeacc"/>
    <circle cx="300" cy="300" r="125" fill="#4a1638"/>
    <circle cx="300" cy="300" r="54" fill="#f28bba"/>
    <circle cx="300" cy="300" r="19" fill="#4a1638"/></g></g></g></g>
 </svg>
</article>
<aside><p>Thread travels between two spools.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #4a1638 l c h);color:#ffeacc;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,14.86vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffeacc;color:#4a1638;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateX(37px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}header{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
