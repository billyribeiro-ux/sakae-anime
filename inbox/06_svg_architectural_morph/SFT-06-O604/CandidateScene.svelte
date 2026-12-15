<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　04</small><h1>Lotus</h1></header>
<article>
 <svg role="img" aria-label="Three floating layers frame a gold heart." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ed7c8b"/><stop offset=".63" stop-color="#fde3cf"/><stop offset="1" stop-color="#ed7c8b"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ed7c8b"/><stop offset="1" stop-color="#eab350"/></linearGradient>
 </defs>
 <g fill="none" stroke="#7294c3" opacity=".65">
  {#each [161, 196, 232, 270] as size (size)}<circle cx="262" cy="314" r={size}/>{/each}
 </g>
 <path fill="#47a097" d="M138 54A149 149 0 1 0 233 105L109 200Z"/>
 <path fill="#a4c688" d="M411 412A88 88 0 1 0 467 372L492 458Z"/>
 <path fill="#499987" d="M562 302A54 54 0 1 0 586 338L536 350Z"/>
 <circle cx="113" cy="249" r="12" fill="#bdded2"/>
 <circle cx="146" cy="264" r="6" fill="#bdded2"/>
 <g transform="translate(70 122) scale(.64)">
 <g class="drift">{#each Array(11) as _, i (i)}<g transform={"rotate(" + i * 32.7273 + " 300 300)"}><g class="part"><path d="M300 311C159 212 321 60 300 23Q417 186 300 311Z" fill="#fde3cf" stroke="#263863" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#efdfc3" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><g class="still"><path d="M300 311C159 212 321 60 300 23Q417 186 300 311Z" fill="url(#wash)" stroke="#263863" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#efdfc3" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 300)"}><g class="still"><path d="M300 311C159 212 321 60 300 23Q417 186 300 311Z" fill="#ed7c8b" stroke="#263863" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(1.4) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#efdfc3"/>
    <circle cx="300" cy="300" r="46" fill="#eab350"/>{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#ed7c8b"/>
    <circle cx="294" cy="269" r="4" fill="#263863"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#efdfc3"/></g></g></g>
 </g></svg>
</article>
<aside><p>Three floating layers frame a gold heart.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #263863 l c h);color:#efdfc3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#efdfc3;color:#263863;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}header{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
