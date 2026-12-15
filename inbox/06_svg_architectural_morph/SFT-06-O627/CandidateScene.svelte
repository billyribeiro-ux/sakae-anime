<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　02</small><h1>Bream</h1></section>
<article>
 <svg role="img" aria-label="Gold scales catch the morning." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f1b246"/><stop offset=".63" stop-color="#ad504c"/><stop offset="1" stop-color="#f1b246"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f1b246"/><stop offset="1" stop-color="#d6df94"/></linearGradient>
 </defs>
 <g transform="translate(314 269) scale(0.72) translate(-300 -300)"><g class="drift"><path d="M159 295L23 151V469" fill="#ad504c"/>
    <path d="M50 301Q356 -34 569 298Q380 598 50 301" fill="#f1b246"/>
    <circle cx="455" cy="252" r="37" fill="#f3eabc"/>
    <circle cx="469" cy="251" r="19" fill="#1e4d51"/>
    <path d="M380 311Q344 210 422 168Q304 228 380 311" fill="#1e4d51"/><g class="part"><path d="M301 301L154 232Q177 349 301 301" fill="#ad504c"/>
    <path d="M101 291L162 224L145 298L186 357" fill="#ad504c"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(0+i*37)+" "+(0+i*0)+")"}><path fill="none" d="M200 196Q159 282 236 385" stroke="#d6df94" stroke-width="5"/></g>{/each}</g></g></g><g transform="translate(119 458) scale(0.32) translate(-300 -300)"><g class="drift"><path d="M159 295L23 151V469" fill="#ad504c"/>
    <path d="M50 301Q356 -34 569 298Q380 598 50 301" fill="#f1b246"/>
    <circle cx="455" cy="252" r="37" fill="#f3eabc"/>
    <circle cx="469" cy="251" r="19" fill="#1e4d51"/>
    <path d="M380 311Q344 210 422 168Q304 228 380 311" fill="#1e4d51"/><g class="part"><path d="M301 301L154 232Q177 349 301 301" fill="#ad504c"/>
    <path d="M101 291L162 224L145 298L186 357" fill="#ad504c"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(0+i*37)+" "+(0+i*0)+")"}><path fill="none" d="M200 196Q159 282 236 385" stroke="#d6df94" stroke-width="5"/></g>{/each}</g></g></g><g transform="translate(428 511) scale(0.22) translate(-300 -300)"><g class="drift"><path d="M159 295L23 151V469" fill="#ad504c"/>
    <path d="M50 301Q356 -34 569 298Q380 598 50 301" fill="#f1b246"/>
    <circle cx="455" cy="252" r="37" fill="#f3eabc"/>
    <circle cx="469" cy="251" r="19" fill="#1e4d51"/>
    <path d="M380 311Q344 210 422 168Q304 228 380 311" fill="#1e4d51"/><g class="part"><path d="M301 301L154 232Q177 349 301 301" fill="#ad504c"/>
    <path d="M101 291L162 224L145 298L186 357" fill="#ad504c"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(0+i*37)+" "+(0+i*0)+")"}><path fill="none" d="M200 196Q159 282 236 385" stroke="#d6df94" stroke-width="5"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>Gold scales catch the morning.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #1e4d51 l c h);color:#f3eabc;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f3eabc;color:#1e4d51;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
