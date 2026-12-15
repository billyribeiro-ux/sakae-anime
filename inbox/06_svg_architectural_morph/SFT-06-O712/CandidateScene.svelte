<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　12</small><h1>Bagel</h1></div>
<article>
 <svg role="img" aria-label="Poppy seeds and a ring of dough." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#a04e28"/><stop offset=".63" stop-color="#e8a662"/><stop offset="1" stop-color="#a04e28"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#a04e28"/><stop offset="1" stop-color="#fcf5cb"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="322" r="228" fill="#a04e28"/>
    <circle cx="300" cy="322" r="74" fill="#f5b945"/>
    <circle cx="300" cy="306" r="229" fill="#fcf5cb"/>
    <circle cx="300" cy="301" r="64" fill="#f5b945"/><g class="part"><circle cx="300" cy="271" r="229" fill="#e8a662"/>
    <circle cx="300" cy="271" r="84" fill="#a04e28"/>
    <circle cx="300" cy="278" r="63" fill="#f5b945"/>{#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><ellipse cx="286" cy="119" rx="5" ry="13" fill="#392a21"/>
    <circle cx="340" cy="147" r="7" fill="#fcf5cb"/>
    <ellipse cx="354" cy="95" rx="11" ry="6" fill="#392a21"/>
    <ellipse cx="273" cy="172" rx="8" ry="4" fill="#392a21"/></g>{/each}</g></g>
 </svg>
</article>
<aside><p>Poppy seeds and a ring of dough.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f5b945 l c h);color:#392a21;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#392a21;color:#f5b945;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}div{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
