<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　07</small><h1>Claw</h1></header>
<figure>
 <svg role="img" aria-label="A scarlet crab waves along the jetty." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#dd3226"/><stop offset=".63" stop-color="#f06e37"/><stop offset="1" stop-color="#dd3226"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#dd3226"/><stop offset="1" stop-color="#fff0cf"/></linearGradient>
 </defs>
 <g class="drift"><path fill="none" d="M163 344L91 293L16 414" stroke="#dd3226" stroke-width="9"/>
    <path fill="none" d="M173 385L96 358L43 477" stroke="#dd3226" stroke-width="9"/>
    <path fill="none" d="M182 400L142 475L101 531" stroke="#dd3226" stroke-width="9"/><g transform="translate(600 0) scale(-1 1)"><path fill="none" d="M163 344L91 293L16 414" stroke="#dd3226" stroke-width="9"/>
    <path fill="none" d="M173 385L96 358L43 477" stroke="#dd3226" stroke-width="9"/>
    <path fill="none" d="M182 400L142 475L101 531" stroke="#dd3226" stroke-width="9"/></g><ellipse cx="300" cy="357" rx="175" ry="112" fill="#dd3226"/>
    <circle cx="243" cy="253" r="38" fill="#fff0cf"/>
    <circle cx="357" cy="253" r="38" fill="#fff0cf"/>
    <circle cx="251" cy="253" r="21" fill="#17232b"/>
    <circle cx="366" cy="255" r="21" fill="#17232b"/><g class="part"><path d="M167 327Q-44 216 84 79L120 191L201 95Q254 185 151 238L191 301" fill="#dd3226"/>
    <circle cx="97" cy="226" r="21" fill="#f06e37"/><g transform="translate(600 0) scale(-1 1)"><path d="M167 327Q-44 216 84 79L120 191L201 95Q254 185 151 238L191 301" fill="#dd3226"/>
    <circle cx="97" cy="226" r="21" fill="#f06e37"/></g></g></g>
 </svg>
</figure>
<footer><p>A scarlet crab waves along the jetty.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f6cf81 l c h);color:#17232b;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#17232b;color:#f6cf81;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}header{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:12vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
