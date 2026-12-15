<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Petal atlas　/　14</small><h1>Nerine</h1></section>
<article>
 <svg role="img" aria-label="Ribbon forms twist out of a little star." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#d91b56"/><stop offset=".63" stop-color="#e24c65"/><stop offset="1" stop-color="#d91b56"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#d91b56"/><stop offset="1" stop-color="#fcf2bc"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><g class="part"><path d="M300 311C33 178 505 199 231 14C594 175 149 191 300 311Z" fill="#e24c65" stroke="#ecc378" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#59213c" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.77) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#59213c"/>
    <circle cx="300" cy="300" r="46" fill="#fcf2bc"/>{#each Array(18) as _, i (i)}<g transform={"rotate(" + i * 20.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#d91b56"/>
    <circle cx="294" cy="269" r="4" fill="#ecc378"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#59213c"/></g></g></g>
 </svg>
</article>
<aside><p>Ribbon forms twist out of a little star.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ecc378 l c h);color:#59213c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#59213c;color:#ecc378;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:9.0vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) scale(.972)}to{transform:rotate(6deg) scale(1.03)}}
 }
</style>
