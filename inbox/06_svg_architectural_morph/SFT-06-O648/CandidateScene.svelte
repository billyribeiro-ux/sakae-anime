<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　23</small><h1>Nacre</h1></section>
<figure>
 <svg role="img" aria-label="A shell forms a pearly spiral." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#9d5169"/><stop offset=".63" stop-color="#f79463"/><stop offset="1" stop-color="#9d5169"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#9d5169"/><stop offset="1" stop-color="#bd443d"/></linearGradient>
 </defs>
 <path d="M45 512L279 169L540 521" fill="#f79463"/><g transform="translate(248 238) scale(0.7) translate(-300 -300)"><g class="drift"><circle cx="300" cy="300" r="236" fill="#9d5169"/>
    <circle cx="341" cy="324" r="189" fill="#f79463"/>
    <circle cx="344" cy="361" r="145" fill="#49223a"/>
    <circle cx="319" cy="361" r="106" fill="#9d5169"/>
    <circle cx="342" cy="385" r="64" fill="#f8dcc3"/>
    <circle cx="357" cy="376" r="30" fill="#49223a"/><g class="part">{#each Array(23) as _, i (i)}<g transform={"rotate(" + i * 15.6522 + " 300 300)"}><path d="M300 78L318 77L305 129" fill="#bd443d"/></g>{/each}</g></g></g><g transform="translate(438 401) scale(0.38) translate(-300 -300)"><g class="drift"><circle cx="300" cy="300" r="236" fill="#9d5169"/>
    <circle cx="341" cy="324" r="189" fill="#f79463"/>
    <circle cx="344" cy="361" r="145" fill="#49223a"/>
    <circle cx="319" cy="361" r="106" fill="#9d5169"/>
    <circle cx="342" cy="385" r="64" fill="#f8dcc3"/>
    <circle cx="357" cy="376" r="30" fill="#49223a"/><g class="part">{#each Array(23) as _, i (i)}<g transform={"rotate(" + i * 15.6522 + " 300 300)"}><path d="M300 78L318 77L305 129" fill="#bd443d"/></g>{/each}</g></g></g>
 </svg>
</figure>
<footer><p>A shell forms a pearly spiral.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f8dcc3 l c h);color:#49223a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#49223a;color:#f8dcc3;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}section{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
