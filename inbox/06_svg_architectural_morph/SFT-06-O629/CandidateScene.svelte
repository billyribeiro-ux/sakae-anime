<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　04</small><h1>Luna</h1></header>
<article>
 <svg role="img" aria-label="The edge of a sand dollar." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#eacba9"/><stop offset=".63" stop-color="#508671"/><stop offset="1" stop-color="#eacba9"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#eacba9"/><stop offset="1" stop-color="#e6ad71"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="243" fill="#e9e7c2"/>
    <circle cx="300" cy="300" r="231" fill="#0d433e"/>
    <circle cx="300" cy="300" r="228" fill="#eacba9"/>{#each Array(41) as _, i (i)}<g transform={"rotate(" + i * 8.7805 + " 300 300)"}><ellipse cx="300" cy="97" rx="4" ry="16" fill="#508671"/></g>{/each}<g class="part">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><path d="M300 287Q212 139 300 104Q388 139 300 287" fill="#0d433e"/>
    <ellipse cx="300" cy="171" rx="12" ry="49" fill="#e6ad71"/>
    <circle cx="322" cy="111" r="7" fill="#e9e7c2"/></g>{/each}<circle cx="300" cy="300" r="24" fill="#e9e7c2"/></g></g>
 </svg>
</article>
<aside><p>The edge of a sand dollar.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #0d433e l c h);color:#e9e7c2;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#e9e7c2;color:#0d433e;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}header{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
