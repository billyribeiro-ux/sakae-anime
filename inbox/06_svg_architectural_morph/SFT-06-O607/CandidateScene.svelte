<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　07</small><h1>Asters</h1></header>
<figure>
 <svg role="img" aria-label="Slim white rays mark a second orbit." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#efebd0"/><stop offset=".63" stop-color="#d7cee1"/><stop offset="1" stop-color="#efebd0"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#efebd0"/><stop offset="1" stop-color="#ec7a1b"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><g class="part"><path d="M300 311Q228 67 285 52Q312 40 334 120Z" fill="#efebd0" stroke="#24392b" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#f5cd6c" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}<g transform="translate(300 300) scale(1.13) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#f5cd6c"/>
    <circle cx="300" cy="300" r="46" fill="#ec7a1b"/>{#each Array(18) as _, i (i)}<g transform={"rotate(" + i * 20.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#efebd0"/>
    <circle cx="294" cy="269" r="4" fill="#24392b"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#f5cd6c"/></g></g></g>
 </svg>
</figure>
<footer><p>Slim white rays mark a second orbit.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #24392b l c h);color:#f5cd6c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5cd6c;color:#24392b;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}header{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
