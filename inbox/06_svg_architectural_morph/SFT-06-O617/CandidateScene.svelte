<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Petal atlas　/　17</small><h1>Lily</h1></section>
<figure>
 <svg role="img" aria-label="Speckled orange wings around a dark pin." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f48747"/><stop offset=".63" stop-color="#fdc94d"/><stop offset="1" stop-color="#f48747"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f48747"/><stop offset="1" stop-color="#47282b"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M289 602Q291 401 184 212" stroke="#ffdf91" stroke-width="6"/>
    <path d="M306 577Q326 373 483 338Q422 516 306 577" fill="#ffdf91"/>
    <path d="M299 529Q64 511 61 376Q232 379 299 529" fill="#ffdf91"/><g transform="translate(223 218) scale(0.8) translate(-300 -300)">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><g class="part"><path d="M300 311Q189 102 279 98L304 33Q391 124 300 311Z" fill="#f48747" stroke="#14373c" stroke-width="1.6"/></g></g>{/each}{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><circle cx="312" cy="178" r="5" fill="#ffdf91"/>
    <circle cx="293" cy="190" r="6" fill="#ffdf91"/>
    <circle cx="305" cy="201" r="4" fill="#ffdf91"/>
    <circle cx="287" cy="159" r="5" fill="#ffdf91"/>
    <circle cx="321" cy="148" r="3" fill="#ffdf91"/>
    <circle cx="306" cy="130" r="4" fill="#ffdf91"/></g>{/each}<g transform="translate(300 300) scale(1) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#ffdf91"/>
    <circle cx="300" cy="300" r="46" fill="#47282b"/>{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#f48747"/>
    <circle cx="294" cy="269" r="4" fill="#14373c"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#ffdf91"/></g></g></g></g>
 </svg>
</figure>
<footer><p>Speckled orange wings around a dark pin.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #14373c l c h);color:#ffdf91;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffdf91;color:#14373c;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,12vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) scale(.972)}to{transform:rotate(9deg) scale(1.03)}}
 }
</style>
