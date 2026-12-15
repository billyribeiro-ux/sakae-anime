<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　24</small><h1>Mobile</h1></div>
<article>
 <svg role="img" aria-label="A suspended kinetic sculpture." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#1b695f"/><stop offset=".63" stop-color="#e94f35"/><stop offset="1" stop-color="#1b695f"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#1b695f"/><stop offset="1" stop-color="#f9af38"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M300 30V308" stroke="#241e30" stroke-width="6"/>
    <path d="M140 60H458V69H140" fill="#241e30"/><g class="part"><g class="axle" style="transform-origin:300px 302px"><path fill="none" d="M119 302L455 302" stroke="#241e30" stroke-width="6"/>
    <path fill="none" d="M119 302V382" stroke="#241e30" stroke-width="6"/>
    <path fill="none" d="M455 302V171" stroke="#241e30" stroke-width="6"/>
    <circle cx="119" cy="382" r="72" fill="#e94f35"/>
    <circle cx="455" cy="171" r="89" fill="#1b695f"/>
    <circle cx="300" cy="302" r="27" fill="#f9af38"/></g></g></g>
 </svg>
</article>
<aside><p>A suspended kinetic sculpture.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #d3e4de l c h);color:#241e30;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#241e30;color:#d3e4de;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateX(37px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
