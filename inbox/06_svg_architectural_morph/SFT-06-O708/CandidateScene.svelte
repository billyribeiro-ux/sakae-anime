<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　08</small><h1>Bento</h1></section>
<article>
 <svg role="img" aria-label="A parcel of rice and pickles." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#2a3424"/><stop offset=".63" stop-color="#dd9a23"/><stop offset="1" stop-color="#2a3424"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#2a3424"/><stop offset="1" stop-color="#ec5343"/></linearGradient>
 </defs>
 <g class="drift"><path d="M29 119H574V504H29" fill="#2a3424"/>
    <path d="M47 141H554V484H47" fill="#923425"/>
    <path d="M48 143H336V485H48" fill="#fce8c3"/>
    <circle cx="209" cy="309" r="104" fill="#2a3424"/>
    <circle cx="209" cy="309" r="53" fill="#ec5343"/>
    <circle cx="447" cy="207" r="57" fill="#dd9a23"/>
    <circle cx="473" cy="341" r="72" fill="#2a3424"/>
    <circle cx="404" cy="421" r="47" fill="#dd9a23"/><g class="part"><path d="M105 273L543 61L549 75L116 286" fill="#fce8c3"/>
    <path d="M100 310L560 92L569 105L112 326" fill="#fce8c3"/></g></g>
 </svg>
</article>
<aside><p>A parcel of rice and pickles.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #923425 l c h);color:#fce8c3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fce8c3;color:#923425;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) scale(.972)}to{transform:rotate(9deg) scale(1.03)}}
 }
</style>
