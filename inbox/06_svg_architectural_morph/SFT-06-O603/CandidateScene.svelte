<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　03</small><h1>Ixora</h1></div>
<figure>
 <svg role="img" aria-label="Small red crosses gather like lanterns." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fd2446"/><stop offset=".63" stop-color="#b6062c"/><stop offset="1" stop-color="#fd2446"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fd2446"/><stop offset="1" stop-color="#ffc554"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><g transform="translate(300 119) scale(0.39) translate(-300 -300)">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 300)"}><g class="part"><path d="M300 311Q153 103 317 47Q419 195 300 311Z" fill="url(#wash)" stroke="#15271c" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#fbf3c2" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#fbf3c2"/>
    <circle cx="300" cy="300" r="46" fill="#ffc554"/>{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fd2446"/>
    <circle cx="294" cy="269" r="4" fill="#15271c"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#fbf3c2"/></g></g></g></g>{/each}<g transform="translate(300 300) scale(0.41) translate(-300 -300)">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 300)"}><g class="part"><path d="M300 311Q153 103 317 47Q419 195 300 311Z" fill="url(#wash)" stroke="#15271c" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#fbf3c2" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#fbf3c2"/>
    <circle cx="300" cy="300" r="46" fill="#ffc554"/>{#each Array(14) as _, i (i)}<g transform={"rotate(" + i * 25.7143 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fd2446"/>
    <circle cx="294" cy="269" r="4" fill="#15271c"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#fbf3c2"/></g></g></g></g>
 </svg>
</figure>
<footer><p>Small red crosses gather like lanterns.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #15271c l c h);color:#fbf3c2;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fbf3c2;color:#15271c;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,10.8vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
