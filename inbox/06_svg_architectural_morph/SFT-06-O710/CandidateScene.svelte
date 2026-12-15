<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　10</small><h1>Grapes</h1></header>
<article>
 <svg role="img" aria-label="The weight of a bunch." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#87578f"/><stop offset=".63" stop-color="#47265c"/><stop offset="1" stop-color="#87578f"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#87578f"/><stop offset="1" stop-color="#a5ac51"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M411 60Q254 146 331 273" stroke="#a5ac51" stroke-width="9"/>
    <path d="M325 126Q132 10 101 167L91 211L231 154" fill="#a5ac51"/>
    <path d="M329 139Q381 212 529 134L471 89" fill="#a5ac51"/><g class="part">{#each Array(5) as _, i (i)}<g transform={"translate(0 "+(148+i*73)+")"}>{#each Array(5-i) as _,j (j)}<circle cx={123+i*44+j*87} r="58" fill={(i+j)%2?"#87578f":"#47265c"}/><circle cx={104+i*44+j*87} cy="-18" r="9" fill="#f9dba3"/>{/each}</g>{/each}</g></g>
 </svg>
</article>
<aside><p>The weight of a bunch.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #1f3029 l c h);color:#f9dba3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f9dba3;color:#1f3029;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
