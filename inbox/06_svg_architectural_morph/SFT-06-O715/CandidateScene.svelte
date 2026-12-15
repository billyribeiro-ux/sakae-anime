<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　15</small><h1>Shiitake</h1></div>
<figure>
 <svg role="img" aria-label="Brown caps with a star cut." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#844123"/><stop offset=".63" stop-color="#c88646"/><stop offset="1" stop-color="#844123"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#844123"/><stop offset="1" stop-color="#f3ae7e"/></linearGradient>
 </defs>
 <g class="drift"><path d="M264 277L377 274L370 531L232 531" fill="#f8d8b5"/>
    <ellipse cx="296" cy="278" rx="226" ry="91" fill="#c88646"/>
    <ellipse cx="300" cy="292" rx="180" ry="36" fill="#f8d8b5"/><g class="part"><path d="M69 302Q96 30 371 64Q543 102 526 302" fill="#844123"/>
    <path d="M291 147L239 69L327 115L383 81L355 146L431 195L330 177L256 235L289 176L201 123" fill="#f8d8b5"/></g></g>
 </svg>
</figure>
<footer><p>Brown caps with a star cut.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #252e22 l c h);color:#f8d8b5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,13.0vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f8d8b5;color:#252e22;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(37deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}div{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:6.75vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
