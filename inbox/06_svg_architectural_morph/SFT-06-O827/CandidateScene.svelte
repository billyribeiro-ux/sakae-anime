<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　02</small><h1>Vane</h1></section>
<article>
 <svg role="img" aria-label="An impeller in a wind tunnel." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#d14d22"/><stop offset=".63" stop-color="#358997"/><stop offset="1" stop-color="#d14d22"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#d14d22"/><stop offset="1" stop-color="#b5843c"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="299" r="263" fill="#ecd9b0"/>
    <circle cx="300" cy="300" r="239" fill="#222c36"/>{#each Array(48) as _, i (i)}<g transform={"rotate(" + i * 7.5 + " 300 300)"}><path d="M297 71H303V95H297" fill="#ecd9b0"/></g>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><path d="M300 297Q59 157 258 109Q175 148 300 297" fill="#d14d22"/></g>{/each}</g><circle cx="300" cy="300" r="42" fill="#358997"/>
    <circle cx="300" cy="300" r="18" fill="#ecd9b0"/></g></g>
 </svg>
</article>
<aside><p>An impeller in a wind tunnel.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #222c36 l c h);color:#ecd9b0;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ecd9b0;color:#222c36;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(-10deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
