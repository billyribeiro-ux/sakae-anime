<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　17</small><h1>Truss</h1></section>
<figure>
 <svg role="img" aria-label="An overhead crane in profile." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#2b70af"/><stop offset=".63" stop-color="#f94738"/><stop offset="1" stop-color="#2b70af"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#2b70af"/><stop offset="1" stop-color="#e8e8e5"/></linearGradient>
 </defs>
 <g class="drift"><path d="M174 528V80H214V528" fill="#182d4c"/>
    <path d="M57 118H548V152H57" fill="#182d4c"/>
    <path d="M25 515H565V565H25" fill="#2b70af"/>
    <path fill="none" d="M191 82L529 133" stroke="#182d4c" stroke-width="3"/><g class="part"><g transform="translate(418 130) scale(0.3166023166023166) translate(-300 -300)"><g class="axle" style="transform-origin:300px 300px">{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><path d="M278 39H322V105H278" fill="#f94738"/></g>{/each}<circle cx="300" cy="300" r="226" fill="#f94738"/>
    <circle cx="300" cy="300" r="125" fill="#becaea"/>
    <circle cx="300" cy="300" r="54" fill="#f94738"/>
    <circle cx="300" cy="300" r="19" fill="#becaea"/></g></g><path fill="none" d="M418 130V367" stroke="#182d4c" stroke-width="5"/>
    <path d="M321 372H514V505H321" fill="#182d4c"/>
    <path d="M363 401H494V479H363" fill="#2b70af"/></g></g>
 </svg>
</figure>
<footer><p>An overhead crane in profile.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #becaea l c h);color:#182d4c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#182d4c;color:#becaea;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(-10deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
