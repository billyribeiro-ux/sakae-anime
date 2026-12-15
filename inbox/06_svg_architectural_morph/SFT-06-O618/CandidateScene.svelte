<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　18</small><h1>Camellia</h1></div>
<article>
 <svg role="img" aria-label="Arc after arc of rose on rose." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e02f46"/><stop offset=".63" stop-color="#fe5b6b"/><stop offset="1" stop-color="#e02f46"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e02f46"/><stop offset="1" stop-color="#ffb241"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><g class="part"><path d="M300 311Q81 148 242 82C365 -30 535 138 300 311Z" fill="url(#wash)" stroke="#292532" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#ffcbc1" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 300 300)"}><g class="still"><path d="M300 311Q81 148 242 82C365 -30 535 138 300 311Z" fill="url(#wash)" stroke="#292532" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#ffcbc1" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><g class="still"><path d="M300 311Q81 148 242 82C365 -30 535 138 300 311Z" fill="#e02f46" stroke="#292532" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.68) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#ffcbc1"/>
    <circle cx="300" cy="300" r="46" fill="#ffb241"/>{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#e02f46"/>
    <circle cx="294" cy="269" r="4" fill="#292532"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#ffcbc1"/></g></g></g>
 </svg>
</article>
<aside><p>Arc after arc of rose on rose.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #292532 l c h);color:#ffcbc1;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,13.0vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffcbc1;color:#292532;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:6dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
