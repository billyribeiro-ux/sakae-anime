<script lang="ts">
 import {Tabs} from 'bits-ui'
 import {ElementSize} from 'runed'
 import {scaleLinear} from 'd3-scale'
 import {area,line,curveBasis} from 'd3-shape'
 import {createChart,CandlestickSeries,HistogramSeries,AreaSeries,BaselineSeries,LineSeries,ColorType,type UTCTimestamp} from 'lightweight-charts'
 import type {Args} from './record'
 let {score:s,progress,paused}:Args=$props()
 let tab=$state('Full')
 let factor=$derived(tab==='Full'?1:tab==='Half'?.5:.25)
 let container=$state<HTMLDivElement>()
 const box=new ElementSize(()=>container)
 let w=$derived(Math.max(280,box.width))
 let h=$derived(Math.max(200,box.height))
 let data=$derived(s.series.map(d=>d.y.slice(-d.y.length*factor)))
 let select=$state(0)
 let rose=$derived(s.mode===2)
 let cursor=$derived(rose
   ? Math.round(progress*(data[0].length-1))
   : Math.floor((.3+.69*progress)*(data[0].length-1)))
 let x=$derived(scaleLinear().domain([0,data[0].length-1]).range([0,w]))
 let tone=$derived([s.pal[2],s.pal[3],s.pal[4],s.pal[1]])
 function shape(y:number[],i:number){
    const Y=(v:number)=>h*(.1+i*.089+(.5-v)*(s.mode===4?.165:.25))
    const path=area<number>().x((_,j)=>x(j)).y1(Y).y0(h).curve(curveBasis)
    if(s.mode===1){
       const offset=(j:number)=>h*(.47-data.reduce((a,r)=>a+r[j]*.073,0)+data.slice(0,i).reduce((a,r)=>a+r[j]*.146,0))
       return path.y0((_,j)=>offset(j)).y1((v,j)=>offset(j)+v*h*.146)(y)
    }
    return s.mode===4 ? line<number>().x((_,j)=>x(j)).y(Y)(y) : path(y)
 }
 function chart(el:HTMLDivElement){
    const rows=data[0].map((v,j)=>({value:+(v*100).toFixed(1),time:(1711929600+86400*j) as UTCTimestamp}))
    const c=createChart(el,{autoSize:true,layout:{background:{type:ColorType.Solid,color:s.pal[0]},textColor:s.pal[1],fontSize:10,attributionLogo:false},grid:{vertLines:{visible:false},horzLines:{color:s.pal[1]+'29'}},handleScroll:false,handleScale:false,rightPriceScale:{borderVisible:false},timeScale:{borderVisible:false}})
    switch(s.mode){
       case 5:c.addSeries(CandlestickSeries,{upColor:tone[0],downColor:tone[3],wickUpColor:tone[0],wickDownColor:tone[3],borderVisible:false}).setData(rows.map(({time,value},i)=>{const open=rows[i-1]?.value??value;return{time,open,close:value,low:Math.min(value,open)-1,high:Math.max(value,open)+1}}));break
       case 6:c.addSeries(HistogramSeries).setData(rows.map(r=>({...r,color:r.value>50?tone[0]:tone[3]})));break
       case 7:c.addSeries(AreaSeries,{lineColor:tone[0],topColor:tone[0]+'ef',bottomColor:tone[0]+'11'}).setData(rows);break
       case 8:c.addSeries(BaselineSeries,{baseValue:{type:'price',price:50},topFillColor1:tone[0],topLineColor:tone[0],bottomFillColor2:tone[3],bottomLineColor:tone[3]}).setData(rows);break
       default:c.addSeries(LineSeries,{color:tone[0],lineWidth:3}).setData(rows)
    }
    c.timeScale().fitContent()
    return ()=>c.remove()
 }
 // Each station owns a sector. Map the entire selected window into its interior.
 let r=$derived(Math.max(1,Math.min(box.width,box.height)/2-21))
 let sector=$derived(360/data.length)
 let stepAngle=$derived((sector-3)/data[0].length)
 let rotation=$derived(progress*45)
 function bearing(j:number){return (j+.5)*stepAngle-(sector-3)/2}
 function radius(v:number){return r*(.26+v*.74)}
 let step=$derived(Math.min(w/19,h/16))
 let focus=$derived(data[select][cursor])
</script>
<div class="dashboard" class:rose class:stacked={s.layout===0||s.layout===1} class:swap={s.layout===3||s.layout===1}>
 <aside>
  <div class="micro">{s.place} · {s.metric}</div>
  <h1>{(focus*100).toFixed(1)}<em>{s.unit}</em></h1>
  <div class="micro">Sample {cursor+1} / {data[0].length}</div>
  <Tabs.Root bind:value={tab}>
   <Tabs.List aria-label="Time window">
    {#each ['Full','Half','Quarter'] as t (t)}<Tabs.Trigger value={t}>{t}</Tabs.Trigger>{/each}
   </Tabs.List>
  </Tabs.Root>
  <svg class="trend" viewBox="0 0 180 36" aria-label="Trend">
   <path fill="none" stroke="var(--tone)" stroke-width="2" d={line<number>().x((_,i)=>180*i/(data[0].length-1)).y(v=>35-34*v).curve(curveBasis)(data[select])}/>
   <circle cx={cursor*180/(data[0].length-1)} cy={35-34*focus} r="3" fill="var(--ink)"/>
  </svg>
 </aside>
 <div class="plot" bind:this={container}>
 {#if s.mode>=5}
  <div class="graph" {@attach chart}></div>
 {:else}
 <svg class="rise" width="100%" height="100%" role="img" aria-label={rose?s.collection+', station '+(select+1)+', sample '+(cursor+1)+' of '+data[0].length+', '+(focus*100).toFixed(1)+' '+s.unit:s.collection}>
   {#if rose}
    <g transform="translate({box.width/2},{box.height/2}) rotate({rotation})">
     {#each [1,.815,.63,.445,.26] as f (f)}<circle r={r*f} fill="none" stroke="var(--fade)" stroke-dasharray="2 4"/>{/each}
     {#each data as series,i (i)}
      <g data-station={i+1} transform="rotate({i*sector})">
       <g stroke={select===i?tone[0]:tone[1+i%3]} stroke-width={r*stepAngle*Math.PI/180*.77}>
        {#each series as v,j (j)}
         <path transform="rotate({bearing(j)})" d="M0 {-r*.26}V{-radius(v)}"/>
        {/each}
       </g>
       <g transform="translate(0,{-r-11}) rotate({-rotation-i*sector})">
        {#if i===select}<circle r="10" fill="var(--ink)"/>{/if}
        <text text-anchor="middle" dominant-baseline="central" fill={i===select?'var(--paper)':'var(--ink)'} font-size="12">{i+1}</text>
       </g>
      </g>
     {/each}
     <g transform="rotate({select*sector+bearing(cursor)})" data-sample={cursor+1}>
      <line y1={-r*.22} y2={-r} stroke="var(--ink)" stroke-width="1.5"/>
      <circle cy={-radius(focus)} r="4.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
     </g>
     <circle r={r*.155} fill="var(--tone)"/>
    </g>
   {:else if s.mode===3}
    <g transform="translate({w/2},{h/2-step*2}) scale({step})">
     {#each data as series,i (i)}
      {#each series.slice(-9) as v,j (j)}
       {const z = $derived(v*(3+progress*4))}
       <g transform="translate({j-i},{(i+j)*.5-z})" stroke="var(--paper)" stroke-width=".03">
        <path fill={select===i?tone[0]:tone[3]} d="M-.98 0L0 .49v{z}l-.98 -.49Z"/>
        <path fill={select===i?tone[0]:tone[1]} d="M.98 0L0 .49v{z}l.98 -.49Z"/>
        <path fill={select===i?tone[0]:tone[2]} d="M-.98 0 0 -.49 .98 0 0 .49Z"/>
       </g>
      {/each}
     {/each}
    </g>
   {:else}
    {#each data as series,i (i)}
     <path class:sweep={!paused&&i===select} pathLength="1" d={shape(series,i)} stroke={s.mode===1?s.pal[0]:i===select?tone[0]:tone[3]} stroke-width={i===select?3:1.5} fill={s.mode===4?'none':s.mode===1?i===select?tone[0]:tone[1+i%3]:s.pal[0]}/>
    {/each}
    <path d="M{x(cursor)} 0V{h}" stroke="var(--ink)" stroke-dasharray="3 4"/>
    <circle cx={x(cursor)} cy={h*.96} r="5" fill="var(--tone)"/>
   {/if}
 </svg>
 {/if}
 </div>
 <footer>
  {#if s.mode<5}
   {#each s.series as row,i (i)}<button class:fill={i===select} aria-label={s.item+' '+(i+1)} aria-pressed={i===select} onclick={()=>select=i}><span>{s.item}</span> {i+1}</button>{/each}
  {:else}
    <span>Simulated series · Scroll to sample</span>
    <a href="https://www.tradingview.com/" rel="noopener noreferrer" target="_blank">Lightweight Charts™ © 2026 TradingView, Inc.</a>
  {/if}
 </footer>
</div>
<style>
 .dashboard{display:grid;height:100%;grid-template-rows:auto minmax(200px,1fr) auto;gap:10px;padding-top:18px}
 aside{display:grid;gap:6px;grid-template-columns:1fr auto;align-items:center}
 aside :global([data-tabs-root]){grid-column:1/3;grid-row:3}
 aside h1{font-size:clamp(58px,min(9vw,14dvh),150px)!important;grid-row:2}
 em{font:20px Beyond;letter-spacing:0;margin-left:6px}
 .trend{width:120px;grid-row:2;overflow:visible}
 .rise{animation:lift .75s cubic-bezier(.1,.4,.25,1) both;transform-origin:50% 90%}
 @keyframes lift{from{transform:scaleY(.94)}}
 .plot{position:relative;min-width:0;min-height:0}
 .rose .rise{position:absolute;inset:0}
 .rose footer{display:grid;grid-template-columns:repeat(9,minmax(0,1fr))}
 @container(max-width:440px){.rose footer{grid-template-columns:repeat(3,minmax(0,1fr))}.rose footer button span{display:block}}
 .graph{position:absolute;inset:0}
 footer{display:flex;grid-column:1/-1;flex-wrap:wrap;justify-content:space-between;border-top:1px solid var(--fade);font-size:11px;padding-top:8px}
 footer button{flex:1}
 footer a{color:inherit;min-width:44px;min-height:44px;display:inline-flex;align-items:center}
 footer{align-items:center}
 @container(max-width:410px){footer button{flex:1 1 25%}}
 footer button span{display:none}
 .sweep{stroke-dasharray:1;animation:draw 3s ease both}
 @keyframes draw{from{stroke-dashoffset:1}}
 @container(min-width:790px){
  .dashboard:not(.stacked){grid-template-columns:34% 1fr;grid-template-rows:1fr auto}
  .dashboard:not(.stacked).swap{grid-template-columns:1fr 34%}
  .dashboard.stacked.swap{grid-template-rows:minmax(200px,1fr) auto auto}
  .swap aside{order:1}
  .swap footer{order:2}
  aside{display:flex;align-items:flex-start;justify-content:center;gap:22px;flex-direction:column}
  .stacked aside{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .stacked aside h1{font-size:clamp(58px,7vw,118px)!important}
  .stacked .trend{display:none}
  footer button span{display:block}
 }
</style>
