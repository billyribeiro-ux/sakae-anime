<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　12</small><h1>Canna</h1></div>
<article>
 <svg role="img" aria-label="A vermilion fan bends toward the sun." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#d9471e"/><stop offset=".63" stop-color="#f39630"/><stop offset="1" stop-color="#d9471e"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#d9471e"/><stop offset="1" stop-color="#ffef9d"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M289 602Q291 401 184 212" stroke="#f8e78a" stroke-width="6"/>
    <path d="M306 577Q326 373 483 338Q422 516 306 577" fill="#f8e78a"/>
    <path d="M299 529Q64 511 61 376Q232 379 299 529" fill="#f8e78a"/><g transform="translate(223 218) scale(0.8) translate(-300 -300)">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 300)"}><g class="part"><path d="M300 311C-16 227 198 32 398 46Q271 91 300 311Z" fill="#d9471e" stroke="#221e1a" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#f8e78a" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.68) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#f8e78a"/>
    <circle cx="300" cy="300" r="46" fill="#ffef9d"/>{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#d9471e"/>
    <circle cx="294" cy="269" r="4" fill="#221e1a"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#f8e78a"/></g></g></g></g>
 </svg>
</article>
<aside><p>A vermilion fan bends toward the sun.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #221e1a l c h);color:#f8e78a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f8e78a;color:#221e1a;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}div{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
