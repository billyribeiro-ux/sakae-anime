<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　10</small><h1>Dahlia</h1></header>
<article>
 <svg role="img" aria-label="Long curves spiral toward the middle." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#da3030"/><stop offset=".63" stop-color="#d66427"/><stop offset="1" stop-color="#da3030"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#da3030"/><stop offset="1" stop-color="#f9d424"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><g class="part"><path d="M300 311C163 63 350 166 333 30Q382 312 300 311Z" fill="#da3030" stroke="#f4da9d" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#52311f" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><g class="still"><path d="M300 311C163 63 350 166 333 30Q382 312 300 311Z" fill="url(#wash)" stroke="#f4da9d" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#52311f" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><g class="still"><path d="M300 311C163 63 350 166 333 30Q382 312 300 311Z" fill="#da3030" stroke="#f4da9d" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(1.4) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#52311f"/>
    <circle cx="300" cy="300" r="46" fill="#f9d424"/>{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#da3030"/>
    <circle cx="294" cy="269" r="4" fill="#f4da9d"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#52311f"/></g></g></g>
 </svg>
</article>
<aside><p>Long curves spiral toward the middle.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f4da9d l c h);color:#52311f;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#52311f;color:#f4da9d;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
