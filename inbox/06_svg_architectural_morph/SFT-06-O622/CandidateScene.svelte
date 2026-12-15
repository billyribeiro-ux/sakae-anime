<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　22</small><h1>Anemone</h1></header>
<article>
 <svg role="img" aria-label="The pale center floats over purple petals." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#7d55e4"/><stop offset=".63" stop-color="#c4acfc"/><stop offset="1" stop-color="#7d55e4"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#7d55e4"/><stop offset="1" stop-color="#181737"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="282" fill="#c4acfc"/>
    <circle cx="300" cy="300" r="279" fill="#2e123b"/><g transform="translate(300 300) scale(0.91) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="part"><path d="M300 311C125 25 330 6 375 122Q416 230 300 311Z" fill="#7d55e4" stroke="#2e123b" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#fff2d1" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><path fill="none" d="M300 288Q313 98 210 69" stroke="#fff2d1" stroke-width="3"/>
    <circle cx="210" cy="69" r="8" fill="#181737"/></g>{/each}<g transform="translate(300 300) scale(1.4) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#fff2d1"/>
    <circle cx="300" cy="300" r="46" fill="#181737"/>{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#7d55e4"/>
    <circle cx="294" cy="269" r="4" fill="#2e123b"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#fff2d1"/></g></g></g></g>
 </svg>
</article>
<aside><p>The pale center floats over purple petals.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #2e123b l c h);color:#fff2d1;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,14.86vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fff2d1;color:#2e123b;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:7.71vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
