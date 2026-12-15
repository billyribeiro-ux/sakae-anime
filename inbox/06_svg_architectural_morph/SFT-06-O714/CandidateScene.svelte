<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　14</small><h1>Gateau</h1></section>
<article>
 <svg role="img" aria-label="Cherry on a striped sponge." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#9b3557"/><stop offset=".63" stop-color="#fff3ce"/><stop offset="1" stop-color="#9b3557"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#9b3557"/><stop offset="1" stop-color="#de3b3a"/></linearGradient>
 </defs>
 <g class="drift"><path d="M72 237L404 158L543 301V503H72" fill="#4b2245"/>
    <path d="M73 265H543V306H73" fill="#fff3ce"/>
    <path d="M73 345H543V389H73" fill="#fff3ce"/>
    <path d="M73 422H543V454H73" fill="#fff3ce"/>
    <path d="M73 235L409 144L546 271L73 264" fill="#fff3ce"/><g class="part"><circle cx="391" cy="189" r="72" fill="#de3b3a"/>
    <path fill="none" d="M389 184Q364 87 439 29" stroke="#4b2245" stroke-width="7"/>
    <circle cx="362" cy="156" r="14" fill="#fff3ce"/></g></g>
 </svg>
</article>
<aside><p>Cherry on a striped sponge.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #dab4c1 l c h);color:#4b2245;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#4b2245;color:#dab4c1;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:9.0vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
