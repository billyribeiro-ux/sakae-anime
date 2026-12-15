<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　16</small><h1>Anise</h1></header>
<article>
 <svg role="img" aria-label="Ruby pods split down the seam." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#98391f"/><stop offset=".63" stop-color="#b56826"/><stop offset="1" stop-color="#98391f"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#98391f"/><stop offset="1" stop-color="#531810"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="part"><path d="M300 311Q195 186 300 60Q417 219 300 311Z" fill="url(#tone)" stroke="#f4a07e" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#471e1a" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="part"><ellipse cx="300" cy="175" rx="28" ry="65" fill="#471e1a"/>
    <ellipse cx="300" cy="176" rx="19" ry="27" fill="#531810"/>
    <circle cx="306" cy="169" r="5" fill="#b56826"/></g></g>{/each}<g transform="translate(300 300) scale(1.4) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#471e1a"/>
    <circle cx="300" cy="300" r="46" fill="#531810"/>{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#98391f"/>
    <circle cx="294" cy="269" r="4" fill="#f4a07e"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#471e1a"/></g></g></g>
 </svg>
</article>
<aside><p>Ruby pods split down the seam.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f4a07e l c h);color:#471e1a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#471e1a;color:#f4a07e;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
