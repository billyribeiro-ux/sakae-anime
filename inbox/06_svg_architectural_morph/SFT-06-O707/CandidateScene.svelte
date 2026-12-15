<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　07</small><h1>Olive</h1></header>
<figure>
 <svg role="img" aria-label="A branch above a pool of oil." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#668132"/><stop offset=".63" stop-color="#afad29"/><stop offset="1" stop-color="#668132"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#668132"/><stop offset="1" stop-color="#fbfcdd"/></linearGradient>
 </defs>
 <g class="drift"><ellipse cx="300" cy="387" rx="253" ry="129" fill="#668132"/>
    <ellipse cx="300" cy="372" rx="224" ry="96" fill="#26371b"/>
    <ellipse cx="300" cy="372" rx="191" ry="79" fill="#afad29"/>
    <ellipse cx="323" cy="339" rx="99" ry="8" fill="#fbfcdd"/>
    <ellipse cx="200" cy="367" rx="49" ry="28" fill="#668132"/><g class="part"><path fill="none" d="M219 257Q349 104 541 94" stroke="#26371b" stroke-width="9"/>
    <path d="M355 145Q326 47 145 77Q167 142 355 145" fill="#26371b"/>
    <path d="M373 131Q558 242 544 351Q396 272 373 131" fill="#668132"/>
    <ellipse cx="308" cy="228" rx="55" ry="78" fill="#26371b"/>
    <circle cx="284" cy="190" r="13" fill="#afad29"/></g></g>
 </svg>
</figure>
<footer><p>A branch above a pool of oil.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f1e398 l c h);color:#26371b;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#26371b;color:#f1e398;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}header{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
