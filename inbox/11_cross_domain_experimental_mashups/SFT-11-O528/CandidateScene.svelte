<script lang="ts">
  import '@fontsource-variable/archivo';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　03</small><span>Two moons</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a red owl with luminous eyes" stroke-linecap="round"><circle cx="301" cy="294" r="260" fill="#f9da8c"/>
    <path d="M300 554Q42 486 80 107L297 214L520 107Q549 500 300 554" fill="#da5747"/><g class="tick"><circle cx="190" cy="257" r="116" fill="#222038"/>
    <circle cx="194" cy="256" r="81" fill="#f9f2e2"/>
    <circle cx="209" cy="254" r="51" fill="#222038"/>
    <circle cx="226" cy="235" r="15" fill="#f9f2e2"/>
    <path d="M175 396Q170 440 220 421Q182 469 175 396" fill="#222038"/></g><g transform="translate(600 0) scale(-1 1)"><g class="tick"><circle cx="190" cy="257" r="116" fill="#222038"/>
    <circle cx="194" cy="256" r="81" fill="#f9f2e2"/>
    <circle cx="209" cy="254" r="51" fill="#222038"/>
    <circle cx="226" cy="235" r="15" fill="#f9f2e2"/>
    <path d="M175 396Q170 440 220 421Q182 469 175 396" fill="#222038"/></g></g><g class="wind"><path d="M298 295L350 350L302 440L251 350" fill="#f9da8c"/>
    <circle cx="300" cy="482" r="13" fill="#222038"/></g></svg>
</figure>
<section><h1>Oona</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></section>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #222038 l c h);color:#f9da8c;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,section {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 section{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Archivo Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f9da8c;color:#222038}}
 @media(min-width:760px) and (orientation:landscape){section{flex-direction:row} figure{position:absolute;left:3vw;bottom:4dvh}svg{width:min(54vw,80dvh)}section{flex-direction:column;align-items:end}h1{writing-mode:vertical-lr;font-size:13dvh}main{gap:2em}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.04s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
