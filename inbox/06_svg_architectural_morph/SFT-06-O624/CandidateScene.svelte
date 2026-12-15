<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　24</small><h1>Daisy</h1></div>
<article>
 <svg role="img" aria-label="A small sun inside a fringe of white." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fffff0"/><stop offset=".63" stop-color="#ded8c7"/><stop offset="1" stop-color="#fffff0"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fffff0"/><stop offset="1" stop-color="#f4a226"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M289 602Q291 401 184 212" stroke="#ffd969" stroke-width="6"/>
    <path d="M306 577Q326 373 483 338Q422 516 306 577" fill="#ffd969"/>
    <path d="M299 529Q64 511 61 376Q232 379 299 529" fill="#ffd969"/><g transform="translate(223 218) scale(0.8) translate(-300 -300)">{#each Array(18) as _, i (i)}<g transform={"rotate(" + i * 20.0 + " 300 300)"}><g class="part"><path d="M300 311Q228 69 299 63Q381 60 300 311Z" fill="#ded8c7" stroke="#184aac" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#ffd969" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.68) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#ffd969"/>
    <circle cx="300" cy="300" r="46" fill="#f4a226"/>{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fffff0"/>
    <circle cx="294" cy="269" r="4" fill="#184aac"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#ffd969"/></g></g></g></g>
 </svg>
</article>
<aside><p>A small sun inside a fringe of white.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #184aac l c h);color:#ffd969;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffd969;color:#184aac;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
