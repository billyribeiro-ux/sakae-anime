<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　09</small><h1>Azalea</h1></div>
<figure>
 <svg role="img" aria-label="A cluster of stars held in pink." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f5acb6"/><stop offset=".63" stop-color="#f45073"/><stop offset="1" stop-color="#f5acb6"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f5acb6"/><stop offset="1" stop-color="#f7c962"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 300 300)"}><g transform="translate(300 119) scale(0.39) translate(-300 -300)">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><g class="part"><path d="M300 311C112 43 273 51 342 79Q472 108 300 311Z" fill="#f45073" stroke="#4e1638" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#f5e5b4"/>
    <circle cx="300" cy="300" r="46" fill="#f7c962"/>{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#f5acb6"/>
    <circle cx="294" cy="269" r="4" fill="#4e1638"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#f5e5b4"/></g></g></g></g>{/each}<g transform="translate(300 300) scale(0.41) translate(-300 -300)">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><g class="part"><path d="M300 311C112 43 273 51 342 79Q472 108 300 311Z" fill="#f45073" stroke="#4e1638" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#f5e5b4"/>
    <circle cx="300" cy="300" r="46" fill="#f7c962"/>{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#f5acb6"/>
    <circle cx="294" cy="269" r="4" fill="#4e1638"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#f5e5b4"/></g></g></g></g>
 </svg>
</figure>
<footer><p>A cluster of stars held in pink.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #4e1638 l c h);color:#f5e5b4;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5e5b4;color:#4e1638;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,9.0vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-10deg) scale(.972)}to{transform:rotate(10deg) scale(1.03)}}
 }
</style>
