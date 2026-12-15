<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　24</small><h1>Yacht</h1></div>
<article>
 <svg role="img" aria-label="A floating blue jellyfish." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#3876c2"/><stop offset=".63" stop-color="#55babb"/><stop offset="1" stop-color="#3876c2"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#3876c2"/><stop offset="1" stop-color="#e4b564"/></linearGradient>
 </defs>
 <g transform="translate(314 269) scale(0.72) translate(-300 -300)"><g class="drift"><path d="M149 319Q250 142 431 61L456 298" fill="#3876c2"/>
    <ellipse cx="295" cy="307" rx="235" ry="92" fill="#55babb"/>
    <ellipse cx="254" cy="293" rx="172" ry="38" fill="#fdf6d6"/><g class="part">{#each Array(13) as _, i (i)}<g transform={"translate("+(0+i*28)+" "+(0+i*-3)+")"}><path fill="none" d="M123 359Q252 423 112 529" stroke="#55babb" stroke-width="4"/></g>{/each}</g></g></g><g transform="translate(119 458) scale(0.32) translate(-300 -300)"><g class="drift"><path d="M149 319Q250 142 431 61L456 298" fill="#3876c2"/>
    <ellipse cx="295" cy="307" rx="235" ry="92" fill="#55babb"/>
    <ellipse cx="254" cy="293" rx="172" ry="38" fill="#fdf6d6"/><g class="part">{#each Array(13) as _, i (i)}<g transform={"translate("+(0+i*28)+" "+(0+i*-3)+")"}><path fill="none" d="M123 359Q252 423 112 529" stroke="#55babb" stroke-width="4"/></g>{/each}</g></g></g><g transform="translate(428 511) scale(0.22) translate(-300 -300)"><g class="drift"><path d="M149 319Q250 142 431 61L456 298" fill="#3876c2"/>
    <ellipse cx="295" cy="307" rx="235" ry="92" fill="#55babb"/>
    <ellipse cx="254" cy="293" rx="172" ry="38" fill="#fdf6d6"/><g class="part">{#each Array(13) as _, i (i)}<g transform={"translate("+(0+i*28)+" "+(0+i*-3)+")"}><path fill="none" d="M123 359Q252 423 112 529" stroke="#55babb" stroke-width="4"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>A floating blue jellyfish.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #152854 l c h);color:#fdf6d6;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fdf6d6;color:#152854;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
