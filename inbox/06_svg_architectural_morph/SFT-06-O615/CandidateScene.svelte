<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　15</small><h1>Magnolia</h1></div>
<figure>
 <svg role="img" aria-label="Ivory spoons fan across a deep green sky." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fbf2db"/><stop offset=".63" stop-color="#e0b7b5"/><stop offset="1" stop-color="#fbf2db"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fbf2db"/><stop offset="1" stop-color="#d69949"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="300" r="282" fill="#e0b7b5"/>
    <circle cx="300" cy="300" r="279" fill="#0c342a"/><g transform="translate(300 300) scale(0.91) translate(-300 -300)">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 300 300)"}><g class="part"><path d="M300 311C73 147 326 -14 353 65Q441 231 300 311Z" fill="#fbf2db" stroke="#0c342a" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#d2deb6" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="still"><path d="M300 311C73 147 326 -14 353 65Q441 231 300 311Z" fill="url(#wash)" stroke="#0c342a" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#d2deb6" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#d2deb6"/>
    <circle cx="300" cy="300" r="46" fill="#d69949"/>{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fbf2db"/>
    <circle cx="294" cy="269" r="4" fill="#0c342a"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#d2deb6"/></g></g></g></g>
 </svg>
</figure>
<footer><p>Ivory spoons fan across a deep green sky.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #0c342a l c h);color:#d2deb6;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,13.0vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#d2deb6;color:#0c342a;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}div{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:6.75vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
