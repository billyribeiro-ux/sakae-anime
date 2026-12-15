from studio import *
def make_chart(n,title,sub,labels,unit,pens,art):
 mode=(n-1)//5
 amount=[4,5,3,4,3][mode]
 items=labels.split()
 assert len(items)==amount
 scale=random.Random(n*31)
 numbers=scale.sample(range(29,92),amount)
 clean=''.join('#'+i+' ' for i in pens.split()).split()
 base=clean.pop(0)
 script='''  import {scaleLinear} from 'd3-scale';
  const colors='''+json.dumps(clean)+''';
  const names='''+json.dumps(items)+''';
  const records='''+json.dumps(numbers)+''';
  const rate=scaleLinear().domain([0,100]).range([0,1]).clamp(true);
  let focus=$state(0);
  let values=$state([...records]);'''
 copy=['Normalize contribution against a selected reference','Make local adjustments to one quantity at a time','Compare a trial scenario against the original','Remove outliers from the active average','Assign a limited buffer of units'][mode]
 direct=['''let benchmark=$state(0);
  let summary=$derived(Math.round((values[focus]/records[benchmark]-1)*100)+'% vs '+names[benchmark]);''',
 '''let adjustment=$state(4);
  let summary=$derived(values[focus]-records[focus]+' net change');''',
 '''let factor=$state(75);
  let summary=$derived(values[focus]-records[focus]+' vs recorded');''',
 '''let enabled=$derived(values.filter(v=>v>0));
  let summary=$derived('Mean · '+(enabled.reduce((a,b)=>a+b,0)/Math.max(enabled.length,1)).toFixed(1));''',
 '''let reserve=$derived(8-values.reduce((sum,v,i)=>sum+v-records[i],0));
  let summary=$derived(reserve+' extra available');'''][mode]
 script+='\n  '+direct
 active=['benchmark=focus','values[focus]=Math.min(100,Math.max(1,values[focus]+adjustment))','values[focus]=Math.round(records[focus]*factor/100)','values[focus]=values[focus]?0:records[focus]','if(reserve>0)values[focus]++'][mode]
 CTA=['Set reference','Apply change','Use scenario',"{values[focus]?'Exclude':'Include'}",'Assign one'][mode]
 reset=['benchmark=0','adjustment=4','factor=75','',''][mode]
 controls=['','''<label>Adjustment · {adjustment}<input type="range" min="-7" max="7" bind:value={adjustment}/></label>''','''<label>Projection · {factor}%<input type="range" min="20" max="100" bind:value={factor}/></label>''','','''<button disabled={values[focus]===records[focus]} onclick={()=>values[focus]--}>Release one</button>'''][mode]
 disable=['disabled={focus===benchmark}','disabled={adjustment===0}','','disabled={values[focus]>0&&enabled.length===1}','disabled={reserve===0}'][mode]
 text='<output>{names[focus]} · {values[focus]} '+unit+'</output><span>{summary}</span>'
 ui=controls+'\n<button class="go" '+disable+' onclick={()=>{'+active+'}}>'+CTA+'</button>\n<button onclick={()=>{values=[...records];focus=0;'+reset+'}}>Restore original</button>'
 if mode==0:
    arr='<td>{Math.round(100*value/records[benchmark])}%</td>'
    head='<th>Index</th>'
 elif mode in [1,2]:
    arr='<td>{records[i]}</td>'
    head='<th>Base</th>'
 elif mode==3:
    arr='<td>{value?"In":"Out"}</td>'
    head='<th>Group</th>'
 else:
    arr='<td>+{value-records[i]}</td>';head='<th>Extra</th>'
 table='''<table>
  <thead><tr><th>Label</th><th>'''+unit+'''</th>'''+head+'''</tr></thead>
  <tbody>{#each values as value,i(i)}
  <tr><th><button aria-pressed={focus===i} onclick={()=>focus=i}>{names[i]}</button></th><td>{value}</td>'''+arr+'''</tr>
  {/each}</tbody></table>'''
 chart='''<svg viewBox="0 0 600 480" fill="none" stroke-linecap="round" role="img" aria-label="'''+sub+'''">
<rect width="600" height="480" fill="'''+base+'''"/>
{#each values as value,i(i)}
  {const h = $derived(rate(value))}
  {const ink = $derived(colors[i%colors.length])}
  <g opacity={focus===i?1:.67}>
  '''+art+'''</g>
{/each}
</svg>'''
 css='''table{border-spacing:5px;width:100%;font-variant-numeric:tabular-nums}td{text-align:center;padding:4px}th button{width:100%}thead{font-size:12px;text-transform:uppercase}svg{width:100%;max-height:54dvh;display:block}output{font:540 clamp(24px,2.55vw,43px) Georgia,serif;display:block}g{transition:opacity .3s}'''+(rangeCss if mode in [1,2] else '')
 view=n%7
 if view==0:
    content=chart+text;side=table+ui;css+='figure{padding:12px;border:3px double}output{margin:12px 0}tbody{background:var(--tint)}td{border-bottom:1px solid var(--line)}'
 elif view==1:
    content=table+chart;side=text+ui;css+='thead{background:var(--ink);color:var(--paper)}table{border-spacing:0}th,td{border-bottom:1px solid var(--line)}svg{background:'+base+';max-height:34dvh}aside{border-top:8px solid var(--key);padding-block:17px}'
 elif view==2:
    content=chart+table;side=text+ui;css+='thead{display:none}tbody{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:5px}tr{display:grid;align-items:center;background:var(--tint);padding:4px}td:first-of-type{font-size:27px}svg{border-radius:50%;max-height:41dvh}table{display:block}'
 elif view==3:
    content=chart;side=text+table+ui;css+='svg{border-radius:49% 49% 5px 5px}td{border:1px solid var(--line)}aside{background:var(--tint);padding:1em}table{border-spacing:3px}'
 elif view==4:
    content=text+chart;side=table+ui;css+='svg{margin-top:16px}figure{text-align:center}tbody tr:nth-child(even){background:var(--tint)}table{border-block:3px solid}'
 elif view==5:
    content=chart+table;side=text+ui;css+='svg{max-height:39dvh}td{text-align:right;font-family:monospace}tbody tr th{max-width:148px}th button{text-align:left}table{border-bottom:4px double}'
 else:
    content=chart;side=table+text+ui;css+='figure{background:'+base+';border-radius:22px}td{font-size:1.2em}th button{border-radius:19px}thead{color:var(--key)}'
 make('analysts',n,title,sub,copy+' for a '+sub.lower()+' workbook, then restore the original data.','Map each measurement into a clamped D3 unit interval. Highlight the selected series and preserve a read-only baseline.',script,content,side,css,html=True)
plots=[
('Red Eye','Night trains','A B C D','cars','24172d fbc864 e44729 619acd d56eb0','<path d="M0 {71+i*114}H600" stroke="#593945" stroke-width="49"/><rect x="21" y={31+i*114} width={85+h*482} height="81" rx="29" fill={ink}/><path d="M47 {61+i*114}h{430*h}" stroke="#20162d" stroke-width="25" stroke-dasharray="1 34"/>'),
('Slice Map','Quarter sales','Q1 Q2 Q3 Q4','lots','ff6427 1a1d2e fbf254 4144dd f8f8da','<g transform="rotate({i*90} 300 240)"><path d="M300 240V33A207 207 0 0 1 507 240Z" fill={ink}/><circle cx="397" cy="141" r={h*82} fill="#fd692f"/></g>'),
('Cedar Year','Tree studies','Pine Ash Fir Elm','cm','e5decd 294939 548c43 356450 af8834','<path d="M{75+150*i} 440V{440-h*376}" stroke="#4e322b" stroke-width="20"/><path d="M{75+150*i} {440-h*408}l69 {321*h}h-138Z" fill={ink}/>'),
('Root Index','Bulb trials','Gold Lime Red Plum','buds','20473b f0ce57 81d34e e66945 e383c4','<ellipse transform="rotate({i*90+45} 300 240)" cx="300" cy={139-43*h} rx={h*135} ry="117" fill={ink}/>'),
('Heliotrope','Lens tests','A2 X5 J9 V4','lux','2a183f cf88ff 8c7be6 e073ba 91e4ff','<ellipse transform="rotate({i*45} 300 239)" cx="300" cy="239" rx={26+h*189} ry="218" stroke={ink} stroke-width="26"/>'),
('Mercury Room','Reflector stock','A B C D E','pcs','212643 f1ecff 707bb9 58d4cf a3a0e7 6b97cd','<g transform="translate({65+i*118} 238)"><rect x="-41" y={-213*h} width="82" height={426*h} rx="41" fill={ink}/><ellipse cy={-185*h} rx="25" ry="15" fill="white"/></g>'),
('Saffron','Pigment mixes','Clay Rust Sand Wine Leaf','kg','f7ecd9 854333 b04728 d6a865 913254 649357','<path d="M0 {61+i*89}Q217 {87+i*89-62*h} {50+511*h} {29+i*89}" stroke={ink} stroke-width={h*60+25}/><circle cx={74+511*h} cy={32+i*89} r="16" fill={ink}/>'),
('Type Cases','Font licenses','Aa Bb Cc Dd Ee','keys','f2f2ea e82d21 2948c7 1f1d18 f38824 0837c3','<text x={8+i*118} y={i%2?406:198} font-size={75+145*h} fill={ink} font-weight="900">{names[i][0]}</text>'),
('Loft Plan','Room allocation','A B C D E','m²','524635 d6a256 bd8451 ffe2be a6b897 e5ac4b','<g transform="translate({37+i*104} {370-39*i})"><path d="M0 0v{-278*h}l54 -22 50 22V0L51 22Z" fill={ink}/><path d="M51 22V{-278*h+19}l53 -19V0Z" fill="#210d0755"/></g>'),
('Launch Pad','Telemetry buffers','RX TX V1 H4 C6','MB','0b2232 87d3ff 5aeeae ee7a48 edcc6b a092f4','<circle transform="rotate(-120 300 240)" cx="300" cy="240" r={64+i*36} stroke={ink} stroke-width="24" stroke-dasharray="{(64+i*36)*h*6.28} 2000"/>'),
('Studio Day','Set lighting','Key Rim Fill','min','381521 f5b750 f6754e c051ac','<path d="M{95+i*192} 21l{110*h} 411h{-220*h}Z" fill={ink}/><ellipse cx={95+i*192} cy="429" rx={110*h} ry="27" fill={ink}/>'),
('Tempo Desk','Sound checks','Hall Pit Deck','dB','2526bd fffc42 fa6826 74f5cf','{#each Array(19) as _,j(j)}<path d="M{27+j*30} {82+i*157-69*h*Math.cos(j)}v{138*h*Math.cos(j)}" stroke={ink} stroke-width="19"/>{/each}'),
('Shoji Sun','Shade forecast','East West Hall','hrs','ecdbbf 9f3816 394636 994e30','<circle cx={116+i*184} cy={374-283*h} r={46+54*h} fill={ink}/><path d="M{39+i*184} 410h154" stroke="#3d392c" stroke-width="9"/>'),
('Olive Pool','Harvest forecast','Glen Mesa Bay','kg','204538 8eca75 b5ba57 efc275','<ellipse transform="rotate({i*120} 300 240)" cx="300" cy={167-66*h} rx={95*h} ry={46+67*h} fill={ink}/>'),
('Glass Cast','Glazing forecast','North South Roof','m²','1d203a aeb6f6 6b94b5 d69bb9','<path d="M{59+i*157} 404V{403-360*h}l137 -27V374Z" fill={ink} stroke="#d3e5ec" stroke-width="6"/><path d="M{78+i*157} 367l69 {-257*h}" stroke="white" stroke-width="5"/>'),
('Radiance','Stage sampling','Mint Pink Sky Gold','lux','221335 58e9c3 fc68ad 5e7de1 f7e882','{#each Array(13) as _,j(j)}<path transform="rotate({i*90+j*6.8} 300 239)" d="M300 209v{-191*h}" stroke={ink} stroke-width="13"/>{/each}'),
('Papyrus','Page counts','N1 N2 N3 N4','pp','f7ead6 924727 a9783d 452c23 cb6641','<g transform="translate({41+i*138} {440-h*375})"><rect width="115" height={385*h} fill={ink}/><path d="M12 19H104" stroke="#fff8e3" stroke-width="4"/></g>'),
('Parcel Run','Pack density','A B C D','kg','ffcf2d 1536a1 ed462b 37343a 147166','<g transform="translate({130+i%2*302} {115+Math.floor(i/2)*246}) rotate(-8)"><rect x={-115*h} y={-115*h} width={230*h} height={230*h} fill={ink}/><path d="M0 {-115*h}V{115*h}" stroke="#fef3ce" stroke-width="22"/></g>'),
('Foundry','Kiln audit','I II III IV','loads','453736 b78651 d55b38 f4e2ad da9f68','<path d="M{23+i*145} 409v{-296*h}a59 59 0 1 1 118 0V409Z" fill={ink}/><circle cx={81+i*145} cy="368" r={28*h} fill="#42312c"/>'),
('Air Grid','Radio quality','K3 M9 V1 T6','dB','102630 6de3e4 4cb298 ed8a4c 6b8be4','<g transform="translate({71+i*151} 244)">{#each Array(7) as _,j(j)}<circle cy={174-j*59} r={19*h+7} fill={ink} opacity={j>7*h?.1:1}/>{/each}</g>'),
('Crowd','Auditorium seats','Floor Box Wing','seats','41222e eb552d ffce65 ff9757','{#each Array(9) as _,j(j)}<rect x={36+j*61} y={52+i*146} width="47" height="73" rx="16" fill={ink} opacity={j>=h*9?.12:1}/>{/each}'),
('Poster Map','Outdoor inventory','X Y Z','ads','df3024 f7c52e 1934c1 161527','<path d="M{28+i*189} 449  {54+i*189} 31H{196+i*189}L{174+i*189} 449Z" fill={ink}/><text x={56+i*189} y="293" fill="white" font-size={116*h+45} font-weight="900">{names[i]}</text>'),
('Clay Lots','Craft reserves','Kiln Aisle Yard','pots','e3d4bb 894b37 a15b3d 603e33','<path transform="translate({104+i*192} 410) scale({.48+.55*h})" d="M-53 0Q-148 -129 -34 -239V-331H34V-239Q148 -129 53 0Z" fill={ink}/>'),
('Elm Lane','Street planting','Hill River Road','trees','214237 e2ba55 9db93f 4ea771','{#each Array(7) as _,j(j)}<circle cx={57+j*81} cy={99+i*145} r={54*h} fill={ink}/><circle cx={57+j*81} cy={99+i*145} r="7" fill="#443728"/>{/each}'),
('Circuit','Node budgets','RGB UV IR','W','220f37 e45a99 9273fd 55e2fa','<path d="M0 {45+i*153}H{390*h}l93 74H600" stroke={ink} stroke-width="49"/><circle cx={390*h} cy={45+i*153} r="39" fill="#120923" stroke={ink} stroke-width="14"/>')]
for n,plot in enumerate(plots,1):make_chart(n,*plot)
