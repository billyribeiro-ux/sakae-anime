<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　25</small><h1>Orchid</h1></header>
<figure>
 <svg role="img" aria-label="Two wings turn around a violet lip." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#785694"/><stop offset=".63" stop-color="#ca75a6"/><stop offset="1" stop-color="#785694"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#785694"/><stop offset="1" stop-color="#f69938"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(3) as _, i (i)}<g transform={"rotate(" + i * 120.0 + " 300 300)"}><g class="part"><path d="M300 311C-13 182 98 51 262 91L390 49Q409 114 300 311Z" fill="#785694" stroke="#ede4c8" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 300)"}><g class="still"><path d="M300 311C-13 182 98 51 262 91L390 49Q409 114 300 311Z" fill="url(#wash)" stroke="#ede4c8" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#38234c" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(2) as _, i (i)}<g transform={"rotate(" + i * 180.0 + " 300 300)"}><g class="still"><path d="M300 311C-13 182 98 51 262 91L390 49Q409 114 300 311Z" fill="#785694" stroke="#ede4c8" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(1.13) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#38234c"/>
    <circle cx="300" cy="300" r="46" fill="#f69938"/>{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#785694"/>
    <circle cx="294" cy="269" r="4" fill="#ede4c8"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#38234c"/></g></g><g class="still"><path d="M300 315Q139 295 185 427Q243 494 299 412" fill="#ca75a6"/>
    <circle cx="263" cy="367" r="31" fill="#f69938"/><g transform="translate(600 0) scale(-1 1)"><path d="M300 315Q139 295 185 427Q243 494 299 412" fill="#ca75a6"/>
    <circle cx="263" cy="367" r="31" fill="#f69938"/></g></g></g>
 </svg>
</figure>
<footer><p>Two wings turn around a violet lip.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ede4c8 l c h);color:#38234c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#38234c;color:#ede4c8;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,9.0vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
