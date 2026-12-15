<script lang="ts">
import {onMount,untrack} from 'svelte'
import {score} from './scroll'
import {ink} from './illustration'
import {context,prompt} from './context'
import {glyph,reduced} from '../lib/motion'
import {theme,lens,pad,type Entry} from './art'
import {flow,modules,notes,accents,curve,series} from './model'
let {s}:{s:Entry}=$props()
const data=untrack(()=>s), mode=data.mode, parts=flow(data),m=modules[mode],key='longform:'+data.id
const extra=context(data), lead=data.number===1
let replay=$state(0)
let scope:HTMLElement
const initial=()=>({sel:0,v:({cash:5,card:120,split:3,exchange:250,ledger:675,race:12,chart:10,audio:96,light:14,film:30,shade:42,poster:56}[mode]??50),color:0,note:'',date:'2027-04-16',hour:'10:00',word:data.name,order:[0,1,2],pos:[[8,10],[59,22],[26,61]],tiles:[2,0,3,1,2,0,3,1,2],mix:[40,35,25],beats:[[1,0,0,0,1,0,0,0],[0,0,1,0,0,0,1,0],[1,0,1,0,1,0,1,0]],mute:[false,false,false],pin:0,setting:0,competitor:18,elapsed:0})
let state=$state(initial()),status=$state(''),current=$state(0),nav:HTMLDialogElement,mark:HTMLCanvasElement,film=$state<HTMLVideoElement>()!,home=$state('/'),tick=$state(-1),isOpen=$state(false)
let icon:Awaited<ReturnType<typeof glyph>>|undefined
let ctx:AudioContext|undefined,timer:number|undefined
let choice=$derived(s.options[state.sel]),image=$derived(s.images[state.sel]),swatch=$derived(accents[state.color])
let baseline=$derived(series(s,mode==='cash'?state.sel:mode==='race'?1:0,mode==='race'?state.competitor:0)),values=$derived(series(s,state.sel,state.v)),lo=$derived(Math.min(...baseline,...values)-5),hi=$derived(Math.max(...baseline,...values)+5)
const ordered=['sort','track','story'].includes(mode)
const ranges:Record<string,number[]>={cash:[0,11],card:[0,500],split:[1,10],exchange:[20,2000],ledger:[0,1000],race:[1,28],chart:[1,30],audio:[50,180],light:[6,20],poster:[25,95]}
const [min,max]=ranges[mode]||[0,100]
let label=$derived(mode==='audio'?state.v+' BPM':mode==='light'?pad(state.v)+':00':mode==='cash'?state.v+' days':mode==='race'?'Lap '+state.v:['card','ledger','exchange'].includes(mode)?'$'+state.v:['split','chart'].includes(mode)?String(state.v):state.v+'%')
let cost=$derived([48,96,240][state.sel])
const gap=(lap:number,tyre:number)=>((lap-[11,15,19][tyre])**2*.043+tyre*.3)
let delta=$derived(gap(state.v,state.sel)-gap(state.competitor,1))
let result=$derived.by(()=>{
 const v=state.v
 switch(mode){
 case 'cash':return 'Day '+(state.pin+1)+'   ·   $'+baseline[state.pin]+' → $'+values[state.pin]+'   /   Lowest balance $'+Math.min(...values)
 case 'chart':return 'Sample '+v+'   ·   '+values[v-1]+' vs '+baseline[v-1]+' reference'
 case 'race':return (s.id==='MOT-01'?'Lap '+v+' vs '+state.competitor:'Split '+v)+'   ·   '+Math.abs(delta).toFixed(2)+' s '+(delta<0?'ahead':delta>0?'behind':'even')
 case 'card':return '$'+cost+' sample purchase   ·   '+(v>=cost?'Approved':'Over the limit')
 case 'exchange':return 'Quote A €'+(v*.9-2).toFixed(2)+'   /   Quote B €'+(v*.88-1).toFixed(2)
 case 'ledger':return 'Register $'+[675,820,125][state.sel]+'   ·   Difference $'+(v-[675,820,125][state.sel])
 case 'split':return s.code==='FIN'?'$'+[680,1500,210][state.sel]+' split '+v+' ways   ·   $'+([680,1500,210][state.sel]/v).toFixed(2)+' each':v+' servings   ·   '+[80,20,30][state.sel]*v+' g'
 case 'allocate':return state.mix.map((x,i)=>s.options[i]+' '+x+'%').join(' / ')
 case 'tile':return state.tiles.every(t=>t===0)?'Pattern complete':state.tiles.filter(t=>t===0).length+' of 9 aligned'
 case 'book':return choice+'   ·   '+(state.date||'Date pending')+'   ·   '+state.hour
 case 'poster':return state.word+'   ·   '+choice
 case 'arrange':return choice+'   ·   '+state.pos[state.sel].join(' × ')
 case 'sort':case 'story':return state.order.map(i=>s.options[i]).join(' → ')
 case 'track':return state.v+'% · '+s.options[state.order[Math.min(state.order.length-1,Math.floor(state.order.length*state.v/100))]]+'  /  '+state.order.map(i=>s.options[i]).join(' → ')
 case 'audio':return label+'   ·   '+s.options.filter((_,i)=>!state.mute[i]).join(' / ')
 case 'shade':return choice+'   ·   '+swatch.toUpperCase()+' / '+label
 default:return choice+'   ·   '+label
 }
})
function select(i:number){
 state.sel=i;status=''
 if(mode==='cash')state.pin=4+7*i
 if(ordered){state.order=[i,...state.order.filter(x=>x!==i)]}
 if(mode==='film'){state.v=12+35*i;seek()}
 if(mode==='audio')state.mute=[0,1,2].map(n=>n!==i)
}
function seek(){scope?.dispatchEvent(new Event('manual-film'));if(film&&Number.isFinite(film.duration)){film.pause();film.currentTime=film.duration*state.v/100}}
function move(i:number){const next=(i+1)%state.order.length;const a=state.order.slice();[a[i],a[next]]=[a[next],a[i]];state.order=a}
function allot(n:number){
 const a=state.sel,b=(a+1)%3,c=(a+2)%3
 state.mix[a]=n;state.mix[b]=Math.round((100-n)*state.mix[b]/(state.mix[b]+state.mix[c]||1));state.mix[c]=100-n-state.mix[b]
}
function stop(){clearInterval(timer);tick=-1;if(ctx){void ctx.close();ctx=undefined}}
function listen(){
 if(ctx){stop();return}
 ctx=new AudioContext();void ctx.resume()
 function pulse(){
 const a=ctx;if(!a)return
 tick=(tick+1)%8
 state.beats.forEach((row,i)=>{
 if(!row[tick]||state.mute[i])return
 const osc=a.createOscillator(),gain=a.createGain(),now=a.currentTime
 osc.type=i===2?'triangle':i===1?'sawtooth':'sine'
 const hz=data.id==='MUS-01'?[135,240,3400][i]:[110,164.81,220][i]*Math.pow(2,(data.i%8)/12)
 osc.frequency.setValueAtTime(hz,now);osc.frequency.exponentialRampToValueAtTime(data.id==='MUS-01'?hz*.39:hz,now+.09)
 gain.gain.setValueAtTime(i===0?.15:.042,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.15)
 osc.connect(gain).connect(a.destination);osc.start();osc.stop(now+.16)
 })
 }
 pulse();timer=window.setInterval(pulse,30000/state.v)
}
function activate(){if(mode==='audio')listen();else replay++}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));status='Saved on this device.'}catch{status='Storage unavailable. Download a copy instead.'}}
function reset(){replay=0;stop();film?.pause();state=initial();if(mode==='cash')state.pin=4;seek();try{localStorage.removeItem(key)}catch{}status='Original choices restored.'}
function download(){
 if(data.id==='ARC-01'){
 const shape=['M30 25H370V275H30ZM120 92V208H280V92Z','M30 25H135V180H370V275H30Z','M30 25H370V275H300V103H100V275H30Z'][state.sel]
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 360"><rect width="400" height="360" fill="#f2eee3"/><path fill="#384035" fill-rule="evenodd" d="'+shape+'"/><text x="30" y="314">'+choice+' / '+label+' / '+extra.options[state.setting]+'</text></svg>'
 deliver(new Blob([svg],{type:'image/svg+xml'}),'svg');return
 }

 const packet={title:s.name,context:extra.options[state.setting],task:s.task,selection:choice,summary:result,options:s.options,settings:state,baseline:mode==='cash'?baseline:undefined,revised:mode==='cash'?values:undefined}
 let body=JSON.stringify(packet,null,2),ext='json',type='application/json'
 if(mode==='cash'){ext='csv';type='text/csv';body='Day,Original USD,Revised USD\n'+values.map((v,i)=>[i+1,baseline[i],v].join(',')).join('\n')}
 if(['poster','arrange','tile','shade','light','compare','film'].includes(mode)){
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1500
 const g=canvas.getContext('2d')!
 g.fillStyle='#f1ede2';g.fillRect(0,0,1200,1500)
 const pic=new Image()
 pic.onload=()=>{
 const a=pic.width/pic.height
 const h=Math.max(1080,1080/a),w=h*a
 g.save();g.beginPath();g.rect(60,60,1080,1080);g.clip();g.drawImage(pic,600-w/2,600-h/2,w,h)
 if(mode==='film'&&film.readyState>=2){const a=film.videoWidth/film.videoHeight;g.drawImage(film,600-Math.max(540,a*540),600-Math.max(540,540/a),Math.max(1080,1080*a),Math.max(1080,1080/a))}
 if(mode==='compare'){const ref=document.querySelector<HTMLImageElement>('.inspect img');if(ref){g.save();g.beginPath();g.rect(60+10.8*state.v,60,1080,1080);g.clip();g.drawImage(ref,60,60,1080,1080);g.restore()}}
 if(mode==='shade'||mode==='light'){g.fillStyle=swatch;g.globalAlpha=state.v/140;g.fillRect(60,60,1080,1080);g.globalAlpha=1}
 if(mode==='poster'){g.fillStyle=swatch;g.fillRect(60,780,1080,360);g.fillStyle='white';g.font='bold '+state.v*2+'px sans-serif';g.fillText(state.word,90,1000,1000)}
 if(mode==='arrange')state.pos.forEach(([x,y],i)=>{g.fillStyle=accents[i];g.fillRect(60+x*10.8,60+y*10.8,288,186);g.fillStyle='white';g.font='32px sans-serif';g.fillText(s.options[i],70+x*10.8,145+y*10.8,258)})
 if(mode==='tile')state.tiles.forEach((v,i)=>{g.save();g.translate(240+(i%3)*360,240+Math.floor(i/3)*360);g.rotate(v*Math.PI/2);g.fillStyle=accents[state.sel];g.fillRect(-171,-171,342,342);g.fillStyle='white';g.fillRect(-165,-130,330,32);g.restore()})
 g.restore();g.fillStyle='#191815';g.font='bold 70px sans-serif';g.fillText(s.name,60,1270,1080);g.font='36px sans-serif';g.fillText(result,60,1370,1080);g.fillText((state.note||extra.options[state.setting]).slice(0,72),60,1440,1080)
 canvas.toBlob(blob=>{if(blob)deliver(blob,'png')})
 }
 pic.src=image.path;return
 }
 deliver(new Blob([body],{type}),ext)
}
function deliver(blob:Blob,ext:string){const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=s.id+'.'+ext;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);status='Copy prepared.'}
function speed(v:number){state.v=v;if(ctx){stop();listen()}}
function menu(open:boolean){if(open)nav.showModal();else nav.close();isOpen=open;icon?.set(open)}
function jump(i:number){if(isOpen)menu(false);document.getElementById('part-'+i)?.scrollIntoView({behavior:reduced()?'instant':'smooth'})}
onMount(()=>{
 if(mode==='cash')state.pin=4
 try{const saved=localStorage.getItem(key);if(saved)state={...initial(),...JSON.parse(saved)};const last=sessionStorage.getItem('shelf');if(last?.startsWith('?')||last?.startsWith('#'))home='/'+last}catch{/* optional */}
 let live=true
 glyph(mark,data.design).then(g=>{if(live){icon=g;if(isOpen)g.set(true)}else g.destroy()}).catch(()=>{mark.hidden=true})
 const nodes=[...document.querySelectorAll<HTMLElement>('.chapter')]
 const dispose=score(scope,data)
 let raf=0
 function scan(){raf=0;const point=innerHeight*.42;current=nodes.reduce((acc,n,i)=>n.getBoundingClientRect().top<=point?i:acc,0);if(film&&Math.abs(film.getBoundingClientRect().top)>innerHeight*1.25)film.pause()}
 function request(){if(!raf)raf=requestAnimationFrame(scan)}
 scan();window.addEventListener('scroll',request,{passive:true})
 function inactive(){if(document.hidden){stop();film?.pause()}}
 document.addEventListener('visibilitychange',inactive)
 return ()=>{live=false;dispose();window.removeEventListener('scroll',request);document.removeEventListener('visibilitychange',inactive);cancelAnimationFrame(raf);icon?.destroy();stop()}
})
</script>
{#snippet options()}
<div class="choices">
{#each s.options as opt,i (opt)}<button data-choice={i} aria-pressed={state.sel===i} onclick={()=>select(i)}><span>{pad(i+1)}</span>{opt}{mode==='cash'?' · $'+[1200,880,1450][i]:''}<span>{state.sel===i?'●':'↗'}</span></button>{/each}
</div>
{/snippet}
{#snippet chart()}
<svg class="chart" viewBox="0 0 600 220" role="img" aria-label={result}>
{#each [20,60,100,140,180] as y (y)}<path d={'M10 '+y+'H590'} stroke="currentColor" opacity=".17"/>{/each}
<path d={curve(baseline,lo,hi)} fill="none" stroke="currentColor" stroke-dasharray="6 6" stroke-width="2" opacity=".55"/>
<path d={curve(values,lo,hi)} fill="none" stroke="var(--pop)" stroke-width="5" stroke-linejoin="round"/>
<path d={'M'+(10+(mode==='cash'?state.pin:Math.max(0,state.v-1))*20)+' 8v187'} stroke="currentColor" stroke-width="2"/>
<text fill="currentColor" x="10" y="216" font-size="14">01</text><text fill="currentColor" x="566" y="216" font-size="14">30</text>
</svg>
{/snippet}
{#snippet tones()}
<div class="tones">{#each accents as col,i (col)}<button style:--chip={col} aria-label={'Select '+col} aria-pressed={state.color===i} onclick={()=>state.color=i}></button>{/each}</div>
{/snippet}
{#snippet bench()}
<div class="bench" data-mode={mode}>
{#if mode==='audio'}
<div class="sequence">{#each state.beats as row,i (i)}
<button class="mute" aria-pressed={!state.mute[i]} onclick={()=>state.mute[i]=!state.mute[i]}>{s.options[i]} {state.mute[i]?'○':'●'}</button><div class="beatrow">{#each row as on,j (j)}<button aria-label={s.options[i]+' beat '+(j+1)} class:tick={tick===j} aria-pressed={!!on} onclick={()=>state.beats[i][j]=1-on}>{j+1}</button>{/each}</div>
{/each}</div>
<button class="primary" onclick={listen}>{tick<0?'Play loop ▷':'Stop ■'}</button>
{:else if mode==='arrange'}
<div class="board">{#each state.pos as pos,i (i)}<button style:left={pos[0]+'%'} style:top={pos[1]+'%'} aria-pressed={state.sel===i} onclick={()=>select(i)}>{s.options[i]}</button>{/each}</div>
{#each ['Across','Down'] as axis,i (axis)}<label class="range">{choice} · {axis}<input aria-label={axis} type="range" min="0" max={i?76:70} bind:value={state.pos[state.sel][i]}/></label>{/each}
{:else if mode==='tile'}
<div class="tiles">{#each state.tiles as angle,i (i)}<button aria-label={'Rotate '+(i+1)} style:--angle={angle*90+'deg'} style:--chip={accents[state.sel]} onclick={()=>state.tiles[i]=(angle+1)%4}></button>{/each}</div>
{:else if mode==='book'}
<label>Day<input type="date" bind:value={state.date}/></label>
<div class="slots">{#each ['10:00','13:30','16:00','19:30'] as time (time)}<button aria-pressed={state.hour===time} onclick={()=>state.hour=time}>{time}</button>{/each}</div>
<p>Sample schedule · No booking will be made.</p>
{:else if ordered}
{#if mode==='track'}
<svg viewBox="0 0 500 154" class="road" aria-label="Route progress" role="img"><path d="M24 110 C92 -90 150 235 250 75 S350 134 475 62" fill="none" stroke="currentColor" opacity=".25" stroke-width="3"/><path d="M24 110 C92 -90 150 235 250 75 S350 134 475 62" pathLength="100" stroke-dasharray={state.v+' 100'} fill="none" stroke="var(--pop)" stroke-linecap="round" stroke-width="8"/></svg>
{/if}
{#each state.order as n,j (n)}
<div class="trackrow"><span>{pad(j+1)}　{s.options[n]}</span><button aria-label={'Move '+s.options[n]} onclick={()=>move(j)}>{j===state.order.length-1?'↑ Top':'↓ Move'}</button>{#if state.order.length>1}<button aria-label={'Remove '+s.options[n]} onclick={()=>state.order=state.order.filter(x=>x!==n)}>×</button>{/if}</div>
{/each}
{#each s.options as opt,i (opt)}{#if !state.order.includes(i)}<button class="under" onclick={()=>state.order=[...state.order,i]}>+ {opt}</button>{/if}{/each}
{:else if mode==='allocate'}
<div class="shares">{#each state.mix as value,i (i)}<div style:background={accents[i]} style:width={value+'%'}></div>{/each}</div>
{#each state.mix as value,i (i)}<label class="range">{s.options[i]} · {value}%<input type="range" aria-label={s.options[i]} value={value} oninput={e=>{state.sel=i;allot(+e.currentTarget.value)}}/></label>{/each}
{:else if ['cash','chart','race'].includes(mode)}
{@render chart()}
{#if mode==='cash'}<label class="range">Inspect day {state.pin+1}<input aria-label="Day to compare" type="range" min="0" max="29" bind:value={state.pin}/></label>{/if}
{:else if ['compare','light','shade','poster'].includes(mode)}
{#if s.id==='ARC-01'}
<svg viewBox="0 0 400 300" class="plan" aria-label="Floor plan with moving sun" role="img"><rect width="400" height="300" fill="#eae6da"/>
<path fill="#848371" fill-rule="evenodd" d={['M30 25H370V275H30ZM120 92V208H280V92Z','M30 25H135V180H370V275H30Z','M30 25H370V275H300V103H100V275H30Z'][state.sel]}/>
<path fill="#222a2980" d={'M30 25h340l'+(state.v-13)*6+' 46H30Z'}/><circle r="15" fill="#e89938" cx={30+(state.v-6)*24} cy={126-100*Math.sin((state.v-6)/14*Math.PI)}/></svg>
{/if}<div class="inspect" style:--amount={state.v+'%'} style:--hue={swatch}>
<img src={s.images[(state.sel+1)%3].path} alt=""/>
<img class="front" src={image.path} alt={image.alt} style:clip-path={mode==='compare'?'inset(0 '+(100-state.v)+'% 0 0)':'none'} style:filter={mode==='light'?'brightness('+(.4+Math.sin((state.v-5)*.19)*.82)+')':'none'}/>
{#if mode==='compare'}<b class="divider"></b>{:else if mode==='light'}<div class="shade" style:transform={'translateX('+((state.v-13)*6)+'%) skewX(-22deg)'}></div>{:else if mode==='poster'}<b class="poster" style:font-size={'clamp(22px,'+state.v/15+'vw,76px)'}>{state.word}</b>{:else}<div class="tint" style:opacity={state.v/100}></div>{/if}
</div>
{#if mode==='poster'}<label>Title<input type="text" maxlength="40" bind:value={state.word}/></label>{/if}
{#if mode!=='compare'&&mode!=='light'}{@render tones()}{/if}
{:else if mode==='film'}
<img class="still" src={image.path} alt={image.alt}/><button class="under" onclick={()=>{seek();jump(parts.findIndex(p=>p.kind==='film'))}}>View cue in film ↗</button>
{:else}
<div class="bigread">{mode==='card'?'$'+cost:label}</div>
{/if}
{#if !['allocate','arrange','book','tile','sort','story'].includes(mode)}
<label class="range"><span>{mode==='race'&&!lead?'Split':m[4]} <b>{label}</b></span><input aria-label={m[4]} type="range" {min} {max} bind:value={state.v} oninput={()=>{if(mode==='film')queueMicrotask(seek);if(tick!==-1)stop()}}/></label>
{/if}
<output>{result}</output>
</div>
{/snippet}
<main bind:this={scope} style:--signal={ink[s.code]} class={'piece d'+s.design+' v'+(s.design%5)+' set'+(Math.floor(s.design/5))} style={theme(s)} style:--chosen={swatch}>
<header class="bar"><a href={home} aria-label="All websites"><b class="stamp"></b>Index</a><span>{s.name}</span><button aria-haspopup="dialog" onclick={()=>menu(true)}>{pad(current+1)} / {pad(parts.length)} <canvas bind:this={mark} width="96" height="96" aria-hidden="true"></canvas></button></header>
<dialog bind:this={nav} onclose={()=>{isOpen=false;icon?.set(false)}}><div class="dialoghead"><span>{s.industry}</span><button onclick={()=>menu(false)}>Close ×</button></div>{#each parts as part,i (part.kind)}<button class="navlink" onclick={()=>jump(i)}><small>{pad(i+1)}</small>{part.title}</button>{/each}</dialog>
{#each parts as part,i (part.kind)}
<section id={'part-'+i} class={'chapter '+(i===0?'opening':part.kind)} aria-label={part.title} data-animate={part.kind}>
{#if !i}
<div class="hero">
<div class="plate"><img src={s.images[0].path} alt={s.images[0].alt}/><canvas class="lens" aria-hidden="true" {@attach c=>lens(c,s)}></canvas>
{#if [1,9,11,15,17].includes(s.design)}<div class="scope"><i></i><i></i><i></i></div>{/if}</div>
{#if [2,4,8,12,14,16,19].includes(s.design)}<img class="inset" src={s.images[1].path} alt=""/>{/if}
{#if s.design===0||s.design===6||s.design===10}
<div class="graph" aria-hidden="true">{#each Array(36) as _,j (j)}<i style:height={18+Math.abs(Math.cos((s.i+4+j)*.16))*60+(j*5%20)+'%'} style:animation-delay={-j*.17+'s'}></i>{/each}</div>
{/if}
<div class="lede"><div class="eyebrow">{s.industry} <i></i> {s.id}</div><h1>{#each s.name.split(' ') as word,j (j)}<span style:--ordinal={j}>{word}</span>{' '}{/each}</h1><p>{s.task}.</p><button class="begin" onclick={()=>jump(1)}>{parts[1].title} <b>↓</b></button></div>
<div class="scroll-cue" aria-hidden="true"><i></i>Scroll to explore</div>
<div class="reveal" aria-hidden="true">
<img class="first-print" alt="" src={s.images[1].path}/>
<img class="shutter" alt="" src={s.images[2].path}/>
<div class="wash"></div>
<div class="tempo"><i></i><i></i><i></i></div>
<canvas class="engraving" width="1000" height="800"></canvas>
<div class="legend">
<div class="edition-line">{s.name} <i></i> {s.id}</div>
<div class="cuewords">{#each s.options as label,j (j)}<strong class="cueword" style:--fit={Math.min(1,8/Math.max(...label.split(' ').map(w=>w.length)))}><em>{pad(j+1)} / 03</em>{label}</strong>{/each}</div>
</div>
<span class="next-part">{parts[1].title}　↓</span>
</div>
</div>
{:else if part.kind==='end'}
<div class="finish"><span class="eyebrow">{pad(i+1)}　 /　{choice}</span><h2>{#each part.title.split(' ') as word,j (j)}<span style:--ordinal={j}>{word}</span>{' '}{/each}</h2><p>{result}</p>
{#if lead&&mode!=='cash'}<p class="selection">{extra.title} · {extra.options[state.setting]}</p>{/if}
{#if mode==='race'||mode==='audio'}
<button class="secondary" onclick={activate}>{mode==='audio'?(tick===-1?'Play selection':'Stop loop'):'Replay finish →'}</button>
{#if mode==='race'&&replay}
{#key replay}<div class="lanes"><i style:--time={2+gap(state.v,state.sel)*.08+'s'}></i><i style:--time={2+gap(state.competitor,1)*.08+'s'}></i></div>{/key}
{/if}{/if}
{#if state.note}<blockquote>{state.note}</blockquote>{/if}
<div class="actions"><button class="primary" onclick={persist}>Save locally</button><button class="secondary" onclick={download}>Download {s.id==='ARC-01'?'SVG':mode==='cash'?'CSV':['poster','arrange','tile','shade','light','compare','film'].includes(mode)?'PNG':'JSON'} ↓</button><button onclick={reset}>Reset</button></div>
<div role="status">{status}</div></div>
<img class="finalpic" src={image.path} alt={image.alt}/>
{:else}
<div class="copy"><span class="eyebrow">{pad(i+1)} <i></i> {part.kind==='pick'?s.industry:choice}</span><h2>{#each part.title.split(' ') as word,j (j)}<span style:--ordinal={j}>{word}</span>{' '}{/each}</h2>
{#if part.kind==='pick'}<p>{prompt(s)}</p>{@render options()}
{:else if part.kind==='work'}<p>{mode==='race'&&!lead?'Compare the highlighted split with a second run. The dashed line follows the reference.':m[3]}</p><button class="under" onclick={()=>jump(parts.findIndex(x=>x.kind==='pick'))}>Change selection ↗</button>
{:else if part.kind==='detail'}<p>{mode==='cash'?'Fixed outgoings for the studio month. Select a debit to inspect its effect on the projected balance.':lead?extra.lead:notes[s.code]}</p>
{:else if part.kind==='edit'}<p>{mode==='cash'?'The original collection date stays fixed. Shift its arrival in the simulator to see when the studio is exposed.':'Keep a note about '+choice+'. It will travel with your selection.'}</p>
{:else if part.kind==='proof'}<p>{result}</p><button class="under" onclick={()=>jump(parts.findIndex(x=>x.kind==='work'))}>Adjust settings ↑</button>
{:else if part.kind==='film'}<p>{mode==='cash'?'The dashed line shows the original month. The solid line includes your revised payment date.':s.id==='MUS-01'?'Hear the rhythm one layer at a time in the pattern editor. This short reference film plays silently.':'A silent visual study for '+s.name+'.'}</p>
{/if}
{#if part.kind==='film'&&mode==='cash'}<div class="film-chart">{@render chart()}<output>{result}</output></div>{/if}</div>
<div class="visual">
{#if part.kind==='pick'}
{#key state.sel}<img class="portrait" src={image.path} alt={image.alt}/>{/key}
{:else if part.kind==='work'}{@render bench()}
{:else if part.kind==='film'}
<div class="reel-title" aria-hidden="true"><b>{s.name}</b><span>{choice}</span></div>
<div class="reel-window">
<video bind:this={film} muted playsinline controls preload="metadata" poster={image.path} aria-label={s.name+' silent reference film'} src={s.film} onloadedmetadata={()=>{if(mode==='film'&&(reduced()||state.v!==30))seek()}} onpause={()=>{if(mode==='film'&&film.duration)state.v=Math.round(film.currentTime/film.duration*100)}}></video></div>
<div class="reel-track" aria-hidden="true"><i></i></div>
<button class="scroll-film under" onclick={()=>{film.pause();scope.dispatchEvent(new Event('auto-film'))}}>Sync film to scroll ↕</button>
{:else if part.kind==='detail'}
{#if mode==='cash'}
{#each ['Rent · $1,400','Payroll · $950','Services · $500'] as costName,j (costName)}
<button class="rowbutton" onclick={()=>state.pin=[6,14,20][j]} aria-pressed={state.pin===[6,14,20][j]}>Day {[7,15,21][j]}　 {costName}</button>
{/each}<output>Available on day {state.pin+1} · ${values[state.pin]}</output>
{:else}
<div class="diptych">{#each [1,2] as offset (offset)}<img src={s.images[(state.sel+offset)%3].path} alt={s.images[(state.sel+offset)%3].alt}/>{/each}</div>
{/if}
{:else if part.kind==='edit'}
{#if mode==='cash'}<div class="bigread">Day {5+7*state.sel} → {5+7*state.sel+state.v}</div>{/if}
{#if mode==='race'}
<label class="range">Reference · {lead?'Lap':'Split'} {state.competitor}<input type="range" min="1" max="28" bind:value={state.competitor}/></label><output>{result}</output>
{:else if lead&&mode==='audio'}<label class="range">Tempo · {label}<input type="range" min="50" max="180" value={state.v} oninput={e=>speed(+e.currentTarget.value)}/></label>
{:else if lead&&mode!=='cash'}<strong>{extra.title}</strong><div class="slots">{#each extra.options as opt,j (opt)}<button aria-pressed={state.setting===j} onclick={()=>state.setting=j}>{opt}</button>{/each}</div>{/if}
<label class="notepad">Notes for {choice}<textarea placeholder="Write a note…" maxlength="280" bind:value={state.note}></textarea></label>
{:else}
<div class="proofsheet"><div class="triptych">{#each s.images as pic,j (pic.path)}<img src={pic.path} alt={pic.alt} class:selected={j===state.sel}/>{/each}</div>
{#if mode==='cash'}<table><thead><tr><th>Day</th><th>Planned</th><th>Revised</th></tr></thead><tbody>{#each [4+7*state.sel,4+7*state.sel+state.v,29] as day,k (k)}<tr><td>{day+1}</td><td>${baseline[day]}</td><td>${values[day]}</td></tr>{/each}</tbody></table>
{:else}<h3>{choice}</h3><p>{state.note||result}</p>{/if}</div>
{/if}
</div>
{/if}
</section>
{/each}
<footer class="foot"><button onclick={()=>jump(0)}>Back to top ↑</button><a href={home}>All sites</a><a href={s.nextUrl}>{s.nextName} →</a></footer>
</main>
