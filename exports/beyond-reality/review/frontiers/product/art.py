from studio import *
designs=[
('Peak Hour','Passenger pulses','curveStepAfter',17,16,'[24+i*36, 464-j*17-raw*124-q*1.5*Math.cos(i*.39)]','#f24923 #fed632 #142352','<path d={line(points(j))} stroke={ink} stroke-width="12"/>'),
('Mercurial','Reflected light','curveCardinalClosed',38,16,'[300+(33+j*13)*Math.cos(a)+q*raw*.42,260+(8+j*13)*Math.sin(a)*(.8+raw*.3)]','#5782bc #adeaff #636c76','<path d={line(points(j))} stroke={ink} stroke-width="8" opacity=".9"/>'),
('Traffic','Road densities','curveLinear',6,11,'[36+i*102, 39+j*41+29*Math.sin((a+j)*q/45)]','#1a37a5 #fb3f21 #dc9f2a','<path d={line(points(j))} stroke={ink} stroke-width={j%3?7:22}/>{#each points(j) as p,i(i)}<circle cx={p[0]} cy={p[1]} r={5+samples[j][i]*11} fill="var(--paper)" stroke={ink} stroke-width="5"/>{/each}'),
('Arboretum','Tree rings','curveBasisClosed',25,21,'[310+(23+j*11+raw*q*.5)*Math.sin(a),239+(2+j*10+raw*.43*q)*Math.cos(a)]','#815130 #a67441 #653824','<path d={line(points(j))} stroke={ink} stroke-width={j%3?3:10}/>'),
('Film Burn','Grain traces','curveNatural',21,12,'[30+j*44+q*raw*.61,27+i*23+17*Math.sin(a*3)]','#ea4223 #ffb94a #faffdc','<path d={line(points(j))} stroke={ink} stroke-width={27-j} stroke-dasharray={j%3?"7 13":"28 12"}/>'),
('Haze','Laser prism','curveLinearClosed',3,22,'[300+224*Math.cos(a+j*q/729),260+213*Math.sin(a+j*q/729)]','#fb4797 #744aff #60efff','<path d={line(points(j))} stroke={ink} fill={ink} fill-opacity=".06" stroke-width={2+samples[j][0]*6}/>'),
('Spar Grid','Roof loads','curveStep',12,10,'[40+i*47, 42+j*46+raw*q*.35]','#a87742 #84674a #f9cf91','<path d={line(points(j))} stroke={ink} stroke-width="7"/>{#each points(j) as p,i(i)}<rect x={p[0]-6} y={p[1]-6} width="13" height="22" fill={ink}/>{/each}'),
('Fan Palm','Leaf spans','curveBasis',14,35,'[300+(i*16+raw*16)*Math.cos(j*.17+.35),274+(i*15+raw*q*.28)*Math.sin(j*.17+.35)]','#63964b #95c36f #609f81','<path d={line(points(j))} stroke={ink} stroke-width={7+(j%4)*3}/>'),
('Aster','Orbit samples','curveCatmullRomClosed',28,13,'[300+210*Math.cos(a)*Math.cos(j*.4)-q*Math.sin(a)*Math.sin(j*.4),247+192*Math.cos(a)*Math.sin(j*.4)+q*Math.sin(a)*Math.cos(j*.4)]','#245ca4 #ec7137 #7597c2','<path d={line(points(j))} stroke={ink} stroke-width="4"/><circle cx={points(j)[0][0]} cy={points(j)[0][1]} r={12*samples[j][0]+6} fill={ink}/>'),
('Tidal Ink','Coastal contours','curveBumpX',8,13,'[32+i*76,180+j*18+raw*107-Math.sin(3*a+q*.04)*q]','#378187 #ec6432 #225463','<path d={line(points(j))} stroke={ink} stroke-width={5+j*.61}/>'),
('Flux Glass','Lens sampling','curveBasisClosed',22,12,'[280+(87+q)*Math.sin(a)+j*5,117+23*j+82*Math.cos(a)+raw*33]','#664aae #62a6cb #9fbfff','<path d={line(points(j))} stroke={ink} fill={ink} fill-opacity=".18" stroke-width="6"/>'),
('Ikat','Warp tension','curveLinear',10,27,'[15+j*19+Math.sin(i*21+q*.03)*30+raw*33,18+i*53]','#9c4636 #b68949 #58422d','<path d={line(points(j))} stroke={ink} stroke-width="13" stroke-dasharray="26 6"/>'),
('Optogram','Shutter capture','curveCardinal',29,9,'[34+i*19,266+(q*1.4+raw*77)*Math.cos(a*2+j*.32)]','#d85b29 #b52946 #f9a369','<path d={line(points(j))} stroke={ink} stroke-width="8"/>{#each points(j) as p,i(i)}<circle cx={p[0]} cy={p[1]} r={i%3?2:9} fill={ink}/>{/each}'),
('Deadline','Hours to press','curveStepBefore',19,6,'[37+i*29,68+j*59+q*raw]','#fd4f36 #3f49ee #3cad98','<path d={line(points(j))} stroke={ink} stroke-width="24"/>'),
('Index Key','Price springs','curveBumpY',14,8,'[58+j*62+raw*q,24+i*35]','#ea3021 #17349b #141414','<path d={line(points(j))} stroke={ink} stroke-width={4+j*2}/>{#each points(j) as p,i(i)}<circle cx={p[0]} cy={p[1]} r={4+i} fill={ink}/>{/each}'),
('Horn Fold','Shell resonance','curveNatural',23,10,'[88+15*i+132*Math.cos(a*2+j*.075),89+i*16+(q*.85+raw*13)*Math.sin(a*2+j*.075)]','#ef7457 #c5985c #a15b36','<path d={line(points(j))} stroke={ink} stroke-width="8"/>'),
('Helix','Radio loops','curveBasis',34,14,'[60+i*14,268+Math.sin(a*3+j*.18)*(q+raw*145)]','#74dae2 #277fc7 #f1824c','<path d={line(points(j))} stroke={ink} stroke-width="4" stroke-dasharray="38 10"/>'),
('Plum Ink','Bloom forecast','curveBasisClosed',9,23,'[305+Math.cos(a+j*.24)*(75+q*raw)+91*Math.sin(j*.36),260+Math.sin(a+j*.24)*(76+q*raw)+93*Math.cos(j*.36)]','#ae403d #da8770 #998361','<path d={line(points(j))} stroke={ink} stroke-width="3" fill={ink} fill-opacity=".22"/>'),
('Interlace','Photon fringes','curveLinearClosed',5,27,'[300+(61+6*j)*Math.sin(a*2+j*q/353),260+(88+6*j)*Math.cos(a*2+j*q/353)]','#924cea #ff5595 #6fe6db','<path d={line(points(j))} stroke={ink} stroke-width={2+samples[j][0]*4}/>'),
('Lakebed','Rain gauges','curveStepAfter',9,16,'[33+i*64,461-raw*q-19*j-Math.sin(a*.5)*86]','#27867e #d79e46 #549044','<path d={line(points(j))} stroke={ink} stroke-width="13" stroke-dasharray="6 14"/>'),
('Vortex 27','Cyclone tracks','curveNatural',29,14,'[295+(19+i*8)*Math.cos(a+j*.48+q*.02),260+(20+i*7)*Math.sin(a+j*.48+q*.02)]','#ff703c #543ced #e0f647','<path d={line(points(j))} stroke={ink} stroke-width={6+samples[j][0]*8}/>'),
('Drop Map','Surface tension','curveCardinalClosed',13,16,'[72+j%4*147+Math.cos(a)*(26+raw*q*.63),68+Math.floor(j/4)*128+Math.sin(a)*(25+raw*q*.49)]','#5183e5 #a26ef1 #65bfde','<path d={line(points(j))} fill={ink} stroke={ink} fill-opacity=".42" stroke-width="4"/>'),
('Sundial','Shadow length','curveBasis',12,22,'[292+i*(14+raw*9)*Math.cos(j*.132+.11),79+i*(18+q*.15)*Math.sin(j*.132+.11)]','#934927 #8c723e #b7804d','<path d={line(points(j))} stroke={ink} stroke-width={22-j*.73}/><circle cx={points(j)[11][0]} cy={points(j)[11][1]} r="13" fill={ink}/>'),
('Switchback','Course gradients','curveLinear',4,24,'[27+i*174,20+j*18+q*raw]','#3251c8 #ed5031 #cb972d','<path d={line(points(j))} stroke={ink} stroke-width={j%3?5:19}/>'),
('Shadow Play','Puppet strings','curveBasis',5,29,'[21+j*18+40*Math.sin(j+i+q*.08),31+i*99+raw*64]','#fbce70 #ec603d #a34458','<path d={line(points(j))} stroke={ink} stroke-width="4"/><circle cx={points(j)[4][0]} cy={points(j)[4][1]} r={7+samples[j][3]*16} fill={ink}/>')]
for n,(title,subject,curve,count,lines,formula,palette,mark) in enumerate(designs,1):
 palette=['#'+c if c[0]!='#' else c for c in palette.split()]
 if 'raw' not in formula:formula=formula.replace('300+','300+raw*7+')
 if 'raw' not in formula:formula=formula.replace('295+','295+raw*9+')
 if 'a' not in formula.replace('Math','').replace('raw',''):formula=formula[:-1]+'+Math.sin(a)*7]'
 script='''  import {line as trace,'''+curve+'''} from 'd3-shape';
  const pens='''+json.dumps(palette)+''';
  const line=trace().curve('''+curve+''');
  let pass=$state(0);
  let q=$state('''+str((n*47)%46+37)+''');
  let layer=$state(0);
  let samples=$derived(Array.from({length:'''+str(lines)+'''},(_,j)=>
    Array.from({length:'''+str(count)+'''},(_,i)=>.5+.49*Math.sin(i*'''+str(1+n*.61)+'''+j*7.26+pass*8))));
  function points(j:number):[number,number][]{
    return samples[j].map((raw,i)=>{
      const a=i*Math.PI*2/'''+str(count)+''';
      return '''+formula+''';
    });
  }'''
 ui='''<span>Study {pass+1} · '''+str(lines)+''' traces</span>
<nav>{#each ["All","First","Last"] as key,i(i)}<button aria-pressed={layer===i} onclick={()=>layer=i}>{key}</button>{/each}</nav>
<label>'''+['Spread','Offset','Bias','Depth','Amplitude'][n%5]+''' · {q}<input type="range" min="11" max="97" bind:value={q}/></label>
<button class="go" onclick={()=>pass++}>Resample</button>'''
 art='''{#each samples as sample,j(j)}
  {const ink = $derived(pens[(j+pass)%3])}
  <g class={{muted:layer===1?j>=samples.length/2:layer===2?j<samples.length/2:false}}>
  '''+mark+'''
  </g>
{/each}'''
 art=art.replace('as sample,j','as _,j')
 make('dataart',n,title,subject,'Convert synthetic '+subject.lower()+' readings to a layered print. Isolate groups, adjust the mapping and resample.','Build '+str(lines)+' paths with D3 '+curve+' from '+str(count)+' phase-shifted samples. Sweep the selected traces into view.',script,art,ui,row+rangeCss+'g{transition:opacity .42s ease,transform .47s cubic-bezier(.24,.73,.23,1);transform-origin:center}g.muted{opacity:.06;transform:'+['scale(.61)','rotate(20deg)','translateY(48px)','scaleX(.2)','rotate(-28deg)'][n%5]+'}')

