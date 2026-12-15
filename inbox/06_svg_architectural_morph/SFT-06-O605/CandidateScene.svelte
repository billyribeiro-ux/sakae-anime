<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Petal atlas　/　05</small><h1>Thistle</h1></section>
<figure>
 <svg role="img" aria-label="An indigo crown of pointed bracts." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#563478"/><stop offset=".63" stop-color="#846b9a"/><stop offset="1" stop-color="#563478"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#563478"/><stop offset="1" stop-color="#869358"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(37) as _, i (i)}<g transform={"rotate(" + i * 9.7297 + " 300 300)"}><g class="part"><path d="M300 311L270 138L310 42L314 183Z" fill="#563478" stroke="#ecdfb4" stroke-width="1.6"/></g></g>{/each}{#each Array(37) as _, i (i)}<g transform={"rotate(" + i * 9.7297 + " 300 300)"}><path fill="none" d="M300 271Q342 89 376 111" stroke="#869358" stroke-width="3"/>
    <circle cx="376" cy="111" r="6" fill="#869358"/></g>{/each}<g transform="translate(300 300) scale(1) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#412546"/>
    <circle cx="300" cy="300" r="46" fill="#869358"/>{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#563478"/>
    <circle cx="294" cy="269" r="4" fill="#ecdfb4"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#412546"/></g></g></g>
 </svg>
</figure>
<footer><p>An indigo crown of pointed bracts.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ecdfb4 l c h);color:#412546;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,14.86vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#412546;color:#ecdfb4;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,7.71vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
