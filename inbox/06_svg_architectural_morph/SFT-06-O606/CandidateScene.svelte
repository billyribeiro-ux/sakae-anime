<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　06</small><h1>Flax</h1></div>
<article>
 <svg role="img" aria-label="Five rounded sails in cornflower blue." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#126af1"/><stop offset=".63" stop-color="#a4caff"/><stop offset="1" stop-color="#126af1"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#126af1"/><stop offset="1" stop-color="#f8bf1b"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M289 602Q291 401 184 212" stroke="#1a3c6c" stroke-width="6"/>
    <path d="M306 577Q326 373 483 338Q422 516 306 577" fill="#1a3c6c"/>
    <path d="M299 529Q64 511 61 376Q232 379 299 529" fill="#1a3c6c"/><g transform="translate(223 218) scale(0.8) translate(-300 -300)">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><g class="part"><path d="M300 311C-6 101 434 -119 396 174L322 288Z" fill="url(#tone)" stroke="#ebefd6" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#1a3c6c" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.68) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#1a3c6c"/>
    <circle cx="300" cy="300" r="46" fill="#f8bf1b"/>{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#126af1"/>
    <circle cx="294" cy="269" r="4" fill="#ebefd6"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#1a3c6c"/></g></g></g></g>
 </svg>
</article>
<aside><p>Five rounded sails in cornflower blue.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ebefd6 l c h);color:#1a3c6c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#1a3c6c;color:#ebefd6;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:12vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
