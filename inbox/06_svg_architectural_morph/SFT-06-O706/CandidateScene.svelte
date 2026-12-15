<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　06</small><h1>Tea</h1></div>
<article>
 <svg role="img" aria-label="Steam rises from a footed pot." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f8d468"/><stop offset=".63" stop-color="#7a5637"/><stop offset="1" stop-color="#f8d468"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f8d468"/><stop offset="1" stop-color="#8e522a"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="450" cy="329" r="119" fill="#273835"/>
    <circle cx="462" cy="329" r="62" fill="#efb9a3"/>
    <path d="M167 371L62 176L36 174L44 224L145 437" fill="#273835"/>
    <ellipse cx="292" cy="368" rx="195" ry="147" fill="#273835"/>
    <ellipse cx="290" cy="361" rx="122" ry="97" fill="#f8d468"/>
    <ellipse cx="290" cy="361" rx="83" ry="65" fill="#273835"/><g class="part"><path d="M153 228Q310 155 427 228" fill="#273835"/>
    <circle cx="294" cy="174" r="46" fill="#273835"/>
    <circle cx="278" cy="154" r="13" fill="#f8d468"/></g><g class="still"><path fill="none" d="M66 162Q104 138 74 98" stroke="#7a5637" stroke-width="4"/>
    <path fill="none" d="M39 138Q53 112 30 82" stroke="#7a5637" stroke-width="4"/></g></g>
 </svg>
</article>
<aside><p>Steam rises from a footed pot.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #efb9a3 l c h);color:#273835;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#273835;color:#efb9a3;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:12vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
