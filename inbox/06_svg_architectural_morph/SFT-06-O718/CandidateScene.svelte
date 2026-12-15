<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　18</small><h1>Melon</h1></div>
<article>
 <svg role="img" aria-label="A slice for a hot day." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#dc3434"/><stop offset=".63" stop-color="#efe9c4"/><stop offset="1" stop-color="#dc3434"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#dc3434"/><stop offset="1" stop-color="#61ae48"/></linearGradient>
 </defs>
 <g class="drift"><path d="M42 218L561 218Q503 800 42 218" fill="#16422e"/>
    <path d="M65 235H531Q456 740 65 235" fill="#efe9c4"/><g class="part"><path d="M89 235H512Q434 710 89 235" fill="#dc3434"/><g transform="translate(300 332) scale(0.77) translate(-300 -300)">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 300 300)"}><ellipse cx="300" cy="211" rx="8" ry="15" fill="#16422e"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>A slice for a hot day.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #faf2bd l c h);color:#16422e;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#16422e;color:#faf2bd;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
