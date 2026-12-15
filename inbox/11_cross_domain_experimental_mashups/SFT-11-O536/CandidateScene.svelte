<script lang="ts">
  import '@fontsource-variable/archivo';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　11</small><span>Tall grass</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a striped tiger with long whiskers" stroke-linecap="round"><g class="wind"><circle cx="147" cy="166" r="88" fill="#ff7936"/>
    <circle cx="151" cy="166" r="53" fill="#141a1c"/><g transform="translate(600 0) scale(-1 1)"><circle cx="147" cy="166" r="88" fill="#ff7936"/>
    <circle cx="151" cy="166" r="53" fill="#141a1c"/></g><ellipse cx="300" cy="327" rx="238" ry="210" fill="#ff7936"/>
    <path d="M215 130L260 235L263 119" fill="#141a1c"/>
    <path d="M338 119L342 235L382 132" fill="#141a1c"/>
    <path d="M290 115L307 260L322 115" fill="#141a1c"/><path d="M62 306L161 337L66 252" fill="#141a1c"/>
    <circle cx="219" cy="299" r="41" fill="#f9efe1"/>
    <circle cx="236" cy="305" r="19" fill="#141a1c"/>
    <circle cx="234" cy="401" r="75" fill="#f9efe1"/>
    <circle cx="213" cy="451" r="52" fill="#f9efe1"/><g transform="translate(600 0) scale(-1 1)"><path d="M62 306L161 337L66 252" fill="#141a1c"/>
    <circle cx="219" cy="299" r="41" fill="#f9efe1"/>
    <circle cx="236" cy="305" r="19" fill="#141a1c"/>
    <circle cx="234" cy="401" r="75" fill="#f9efe1"/>
    <circle cx="213" cy="451" r="52" fill="#f9efe1"/></g><path d="M240 353L360 353L300 413" fill="#141a1c"/></g><g class="tick"><path fill="none" d="M23 377L174 414" stroke="#141a1c" stroke-width="5"/>
    <path fill="none" d="M13 457L182 439" stroke="#141a1c" stroke-width="5"/><g transform="translate(600 0) scale(-1 1)"><path fill="none" d="M23 377L174 414" stroke="#141a1c" stroke-width="5"/>
    <path fill="none" d="M13 457L182 439" stroke="#141a1c" stroke-width="5"/></g></g></svg>
</figure>
<div><h1>Mako</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></div>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #ffe185 l c h);color:#141a1c;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,div {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 div{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Archivo Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#141a1c;color:#ffe185}}
 @media(min-width:760px) and (orientation:landscape){div{flex-direction:row} svg{width:min(59vw,70dvh)} h1{font-size:15dvh}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 3.0s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
