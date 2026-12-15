<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Petal atlas　/　20</small><h1>Banksia</h1></section>
<article>
 <svg role="img" aria-label="Long copper filaments form a brush." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e08f42"/><stop offset=".63" stop-color="#cf6621"/><stop offset="1" stop-color="#e08f42"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e08f42"/><stop offset="1" stop-color="#fbc862"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(48) as _, i (i)}<g transform={"rotate(" + i * 7.5 + " 300 300)"}><g class="part"><path d="M300 311L257 63Q301 26 292 72L301 257Z" fill="#e08f42" stroke="#282819" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#f4dab5" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}{#each Array(37) as _, i (i)}<g transform={"rotate(" + i * 9.7297 + " 300 300)"}><path fill="none" d="M300 271Q342 89 376 111" stroke="#fbc862" stroke-width="3"/>
    <circle cx="376" cy="111" r="6" fill="#fbc862"/></g>{/each}<g transform="translate(300 300) scale(0.77) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#f4dab5"/>
    <circle cx="300" cy="300" r="46" fill="#fbc862"/>{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#e08f42"/>
    <circle cx="294" cy="269" r="4" fill="#282819"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#f4dab5"/></g></g></g>
 </svg>
</article>
<aside><p>Long copper filaments form a brush.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #282819 l c h);color:#f4dab5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,14.86vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f4dab5;color:#282819;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}section{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
