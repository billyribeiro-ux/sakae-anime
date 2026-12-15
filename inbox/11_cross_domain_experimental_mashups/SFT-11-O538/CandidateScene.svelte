<script lang="ts">
  import '@fontsource-variable/syne';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　13</small><span>Sun crown</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a lion with an accordion mane" stroke-linecap="round"><g class="wind">{#each Array(22) as _, i (i)}<g transform={"rotate(" + i * 16.3636 + " 300 300)"}><ellipse cx="300" cy="150" rx="39" ry="128" fill="#db5230"/>
    <circle cx="299" cy="73" r="9" fill="#ffda65"/></g>{/each}</g><g class="tick"><ellipse cx="300" cy="288" rx="154" ry="178" fill="#ffda65"/>
    <ellipse cx="300" cy="367" rx="98" ry="73" fill="#fcf0ce"/>
    <path d="M246 305L354 305L300 370" fill="#221723"/>
    <path fill="none" d="M257 380Q300 434 343 380" stroke="#221723" stroke-width="7"/>
    <ellipse cx="224" cy="277" rx="13" ry="23" fill="#221723"/>
    <ellipse cx="376" cy="277" rx="13" ry="23" fill="#221723"/></g></svg>
</figure>
<footer><h1>Nico</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></footer>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #522238 l c h);color:#ffda65;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,footer {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 footer{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Syne Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#ffda65;color:#522238}}
 @media(min-width:760px) and (orientation:landscape){footer{flex-direction:row} figure{position:absolute;left:3vw;bottom:4dvh}svg{width:min(54vw,80dvh)}footer{flex-direction:column;align-items:end}h1{writing-mode:vertical-lr;font-size:13dvh}main{gap:2em}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 3.24s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
