<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　07</small><h1>Hour</h1></header>
<figure>
 <svg role="img" aria-label="A model of a long afternoon." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#0f2a24"/><stop offset=".63" stop-color="#ec7546"/><stop offset="1" stop-color="#0f2a24"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#0f2a24"/><stop offset="1" stop-color="#68b0a8"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="264" fill="#f3c975"/>
    <circle cx="300" cy="300" r="257" fill="#1a3b34"/>{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><path d="M300 66L310 137H290" fill="#f3c975"/>
    <circle cx="300" cy="97" r="9" fill="#ec7546"/></g>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px"><path d="M300 130L285 321L519 255L322 257" fill="#ec7546"/>
    <circle cx="300" cy="300" r="46" fill="#0f2a24"/>
    <circle cx="300" cy="300" r="19" fill="#f3c975"/></g></g></g>
 </svg>
</figure>
<footer><p>A model of a long afternoon.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #1a3b34 l c h);color:#f3c975;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f3c975;color:#1a3b34;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(-10deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}header{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:12vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
