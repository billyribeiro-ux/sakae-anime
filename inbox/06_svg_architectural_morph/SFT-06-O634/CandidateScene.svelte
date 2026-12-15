<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　09</small><h1>Squid</h1></div>
<figure>
 <svg role="img" aria-label="A quick flash of mottled fins." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#c64362"/><stop offset=".63" stop-color="#ff916d"/><stop offset="1" stop-color="#c64362"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#c64362"/><stop offset="1" stop-color="#ffc25e"/></linearGradient>
 </defs>
 <g transform="translate(314 269) scale(0.72) translate(-300 -300)"><g class="drift"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/></g><circle cx="251" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="349" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="261" cy="341" r="21" fill="#11373f"/>
    <circle cx="359" cy="341" r="21" fill="#11373f"/><g class="part">{#each Array(7) as _, i (i)}<g transform={"translate("+(0+i*25)+" "+(-4+i*0)+")"}><path fill="none" d="M236 369Q273 443 215 545" stroke="#c64362" stroke-width="9"/></g>{/each}<path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/></g></g></g></g><g transform="translate(119 458) scale(0.32) translate(-300 -300)"><g class="drift"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/></g><circle cx="251" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="349" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="261" cy="341" r="21" fill="#11373f"/>
    <circle cx="359" cy="341" r="21" fill="#11373f"/><g class="part">{#each Array(7) as _, i (i)}<g transform={"translate("+(0+i*25)+" "+(-4+i*0)+")"}><path fill="none" d="M236 369Q273 443 215 545" stroke="#c64362" stroke-width="9"/></g>{/each}<path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/></g></g></g></g><g transform="translate(428 511) scale(0.22) translate(-300 -300)"><g class="drift"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path d="M267 331Q18 319 300 37L303 324" fill="#c64362"/>
    <ellipse cx="295" cy="250" rx="77" ry="197" fill="#ff916d"/></g><circle cx="251" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="349" cy="337" r="40" fill="#f5d3cd"/>
    <circle cx="261" cy="341" r="21" fill="#11373f"/>
    <circle cx="359" cy="341" r="21" fill="#11373f"/><g class="part">{#each Array(7) as _, i (i)}<g transform={"translate("+(0+i*25)+" "+(-4+i*0)+")"}><path fill="none" d="M236 369Q273 443 215 545" stroke="#c64362" stroke-width="9"/></g>{/each}<path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/><g transform="translate(600 0) scale(-1 1)"><path fill="none" d="M232 378Q98 459 139 539" stroke="#ff916d" stroke-width="8"/>
    <ellipse cx="141" cy="517" rx="16" ry="38" fill="#ff916d"/></g></g></g></g>
 </svg>
</figure>
<footer><p>A quick flash of mottled fins.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #11373f l c h);color:#f5d3cd;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5d3cd;color:#11373f;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
