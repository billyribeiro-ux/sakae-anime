<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　05</small><h1>Manta</h1></section>
<figure>
 <svg role="img" aria-label="Broad fins curve into a cape." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#40629d"/><stop offset=".63" stop-color="#94c4d3"/><stop offset="1" stop-color="#40629d"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#40629d"/><stop offset="1" stop-color="#f8e6c4"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M299 300Q301 420 404 578" stroke="#f0d4bc" stroke-width="8"/><path d="M281 180Q187 225 216 71Q231 149 309 145V300H268" fill="#182745"/><g transform="translate(600 0) scale(-1 1)"><path d="M281 180Q187 225 216 71Q231 149 309 145V300H268" fill="#182745"/></g><g class="part"><path d="M299 421Q222 306 15 164Q28 93 258 191L202 98Q272 135 311 129V417" fill="#40629d"/>
    <path d="M190 178L49 152L242 293" fill="#94c4d3"/>
    <circle cx="245" cy="183" r="9" fill="#f0d4bc"/><g transform="translate(600 0) scale(-1 1)"><path d="M299 421Q222 306 15 164Q28 93 258 191L202 98Q272 135 311 129V417" fill="#40629d"/>
    <path d="M190 178L49 152L242 293" fill="#94c4d3"/>
    <circle cx="245" cy="183" r="9" fill="#f0d4bc"/></g><path d="M312 157Q266 307 301 375Q337 276 312 157" fill="#f0d4bc"/></g></g>
 </svg>
</figure>
<footer><p>Broad fins curve into a cape.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #182745 l c h);color:#f0d4bc;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f0d4bc;color:#182745;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
