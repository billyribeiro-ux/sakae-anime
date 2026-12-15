<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　10</small><h1>Turtle</h1></header>
<article>
 <svg role="img" aria-label="Stripes and plates on a green swimmer." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#143931"/><stop offset=".63" stop-color="#94b845"/><stop offset="1" stop-color="#143931"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#143931"/><stop offset="1" stop-color="#e5d96c"/></linearGradient>
 </defs>
 <g class="drift"><path d="M177 256Q71 86 26 160Q133 234 153 328" fill="#94b845"/>
    <path d="M160 394Q48 516 171 516L233 426" fill="#94b845"/><g transform="translate(600 0) scale(-1 1)"><path d="M177 256Q71 86 26 160Q133 234 153 328" fill="#94b845"/>
    <path d="M160 394Q48 516 171 516L233 426" fill="#94b845"/></g><ellipse cx="300" cy="128" rx="56" ry="87" fill="#94b845"/>
    <circle cx="266" cy="104" r="11" fill="#143931"/>
    <circle cx="333" cy="104" r="11" fill="#143931"/>
    <ellipse cx="300" cy="338" rx="175" ry="207" fill="#143931"/><g class="part"><path d="M300 148Q57 218 182 435L299 349" fill="#94b845"/>
    <path d="M183 445L300 361V511" fill="#94b845"/><g transform="translate(600 0) scale(-1 1)"><path d="M300 148Q57 218 182 435L299 349" fill="#94b845"/>
    <path d="M183 445L300 361V511" fill="#94b845"/></g><path d="M268 178L328 179L387 309L301 397L211 311" fill="#143931"/>
    <circle cx="300" cy="283" r="58" fill="#e5d96c"/></g></g>
 </svg>
</article>
<aside><p>Stripes and plates on a green swimmer.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #337262 l c h);color:#fcebc7;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fcebc7;color:#337262;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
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
