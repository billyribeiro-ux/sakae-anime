<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　12</small><h1>Pods</h1></div>
<article>
 <svg role="img" aria-label="A centrifugal rack." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#81a789"/><stop offset=".63" stop-color="#fc6956"/><stop offset="1" stop-color="#81a789"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#81a789"/><stop offset="1" stop-color="#edb843"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="120" fill="#1a432d"/>
    <circle cx="300" cy="300" r="106" fill="#81a789"/><g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(3) as _, i (i)}<g transform={"rotate(" + i * 120.0 + " 300 300)"}><path d="M271 299L252 98H348L326 299" fill="#1a432d"/>
    <circle cx="300" cy="113" r="85" fill="#1a432d"/>
    <circle cx="300" cy="113" r="67" fill="#d5dfbf"/>
    <circle cx="300" cy="113" r="44" fill="#fc6956"/></g>{/each}</g></g><circle cx="300" cy="300" r="51" fill="#edb843"/></g>
 </svg>
</article>
<aside><p>A centrifugal rack.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #d5dfbf l c h);color:#1a432d;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#1a432d;color:#d5dfbf;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(-10deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}div{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
