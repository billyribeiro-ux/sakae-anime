<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　17</small><h1>Dango</h1></section>
<figure>
 <svg role="img" aria-label="Three dumplings on a skewer." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fea6a9"/><stop offset=".63" stop-color="#f4ead0"/><stop offset="1" stop-color="#fea6a9"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fea6a9"/><stop offset="1" stop-color="#a2ae57"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M300 58V563" stroke="#eed69f" stroke-width="9"/>
    <circle cx="300" cy="397" r="87" fill="#a2ae57"/>
    <circle cx="300" cy="245" r="87" fill="#f4ead0"/><g class="part"><circle cx="300" cy="106" r="88" fill="#fea6a9"/>
    <circle cx="268" cy="71" r="17" fill="#f4ead0"/>
    <circle cx="308" cy="127" r="6" fill="#322e31"/>
    <circle cx="339" cy="127" r="6" fill="#322e31"/></g></g>
 </svg>
</figure>
<footer><p>Three dumplings on a skewer.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #322e31 l c h);color:#eed69f;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#eed69f;color:#322e31;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,10.8vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) scale(.972)}to{transform:rotate(9deg) scale(1.03)}}
 }
</style>
