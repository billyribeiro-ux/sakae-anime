from studio import *
plates=[
 ('Rewind','Tape library','Roxy Nina Vale Oz','min','''<rect x="82" y="8" width="432" height="230" rx="26" fill="#272334"/><rect x="117" y="33" width="360" height="154" rx="17" fill="#ca734e"/>{#each [217,381] as x,j(j)}<circle cx={x} cy="105" r={j?42+v/4:67-v/4} fill="#35191a"/><circle cx={x} cy="105" r="21" fill="#fff0cc" stroke="#64412a" stroke-width="9"/>{/each}'''),
 ('Launches','Packaging runs','Cans Wrap Seals Glass','lots','''{#each Array(5) as _,i(i)}<g transform="translate({86+107*i} 212)"><rect x="-47" y={-122-i*11} width="94" height={122+i*11} fill={i===active?'#ffbf48':'#3431b3'}/><path d="M-47 -91H47" stroke="#fff" stroke-width="26"/><text x="0" y="-16" fill="white" font-size="39" text-anchor="middle">{i===4?v:i+1}</text></g>{/each}'''),
 ('Hatchery','Bird census','Reeds Oak Hazel Pines','nests','''<path d="M66 231Q238 191 348 88L531 41" stroke="#724730" stroke-width="20"/>{#each Array(7) as _,i(i)}<ellipse cx={97+i*61} cy={184-i*21} rx={18+v/9} ry="36" transform="rotate({i%2?42:-42} {97+i*61} {184-i*21})" fill={i%2?'#627b43':'#db843a'}/>{/each}'''),
 ('Bay Tide','Water samples','Inlet Rocks Beach Pool','ppm','''{#each Array(6) as _,i(i)}<path d="M0 {79+i*27}Q84 {i*27-v} 159 {79+i*27}T318 {79+i*27}T477 {79+i*27}T636 {79+i*27}" stroke={i%2?'#258a9f':'#3e5fc1'} stroke-width="17"/>{/each}'''),
 ('Archive IX','Film sleeves','Slide Reel Strip Print','boxes','''<path d="M34 221H567" stroke="currentColor" stroke-width="8"/>{#each Array(19) as _,i(i)}<rect x={39+i*28} y={28+i*7%53} width="24" height={190-i*7%53} fill={i%3?'#c67c42':'#774237'}/>{/each}<path d="M40 132H{40+5*v}" stroke="#fff2c8" stroke-width="35" stroke-dasharray="12 16"/>'''),
 ('Air Hours','Wind farm','Elm Cedar Farm Ridge','hours','''{#each [109,300,492] as x,i(i)}<path d="M{x} 108V237" stroke="currentColor" stroke-width="7"/>{#each Array(3) as _,j(j)}<path d="M-8 0 0 -97 9 0Z" transform="translate({x} 108) rotate({i*39+j*120+v})" fill="#78adbc"/>{/each}{/each}'''),
 ('Milling','Grain pool','Spelt Corn Rye Rice','tons','''<ellipse cx="300" cy="126" rx="236" ry="101" fill="#794424"/>{#each Array(80) as _,i(i)}<ellipse cx={300+22*Math.sqrt(i)*Math.sin(i*2.4)} cy={121+9*Math.sqrt(i)*Math.cos(i*2.4)} rx="19" ry="9" transform="rotate({i*28+v} {300+22*Math.sqrt(i)*Math.sin(i*2.4)} {121+9*Math.sqrt(i)*Math.cos(i*2.4)})" fill={i%2?'#f7c471':'#d99d5a'}/>{/each}'''),
 ('Rose House','Cut flowers','Lily Iris Fern Rose','beds','''{#each Array(5) as _,i(i)}<g transform="translate({69+114*i} {i%2?75:168})">{#each Array(7) as _,j(j)}<ellipse rx="17" ry="31" cy="-34" transform="rotate({j*360/7+v})" fill={i%2?'#dd4865':'#ed8a4c'}/>{/each}<circle r="18" fill="#642723"/></g>{/each}'''),
 ('Byte Shift','Render pool','Mica Ivy Neon Slate','units','''{#each Array(40) as _,i(i)}<path d="M{43+i%10*54} {47+Math.floor(i/10)*53}h33" stroke={i<v/2?'#fe775a':'#6b80d6'} stroke-width="36" stroke-linecap="butt"/>{/each}'''),
 ('Rise', 'Bread batches','Rye Roll Bun Malt','trays','''{#each Array(4) as _,i(i)}<g transform="translate({92+i*139} 117) rotate(-26)"><rect x="-59" y="-105" width="118" height="210" rx="56" fill={i===active?'#f8943f':'#b86431'}/>{#each Array(3) as _,j(j)}<path d="M-27 {-33+j*47} 22 {-67+j*47}" stroke="#ffeab0" stroke-width={6+v/10}/>{/each}</g>{/each}'''),
 ('Night Lab','Glass inventory','Blue Smoke Opal Jet','sheets','''{#each Array(10) as _,i(i)}<rect x={61+i*39} y="38" width="130" height="163" rx="18" fill="hsl({v+i*25} 89% 65%/.4)" stroke="#fff8" stroke-width="3" transform="rotate({i*6-26} {118+i*39} 122)"/>{/each}'''),
 ('Beacon','Lamp assembly','Beam Loft Port Stem','kits','''{#each Array(4) as _,j(j)}<g transform="translate({86+j*142} 70)"><path d="M0 -69V59" stroke="currentColor" stroke-width="6"/><circle cy={76-j*12} r={28+v/5} fill={j===active?'#ffbb2f':'#df965a'}/><path d="M-57 63Q0 -59 57 63Z" fill="#682f3f"/></g>{/each}'''),
 ('Boardwalk','Paving lots','Sand Moss Paver Seal','m²','''{#each Array(32) as _,j(j)}<rect x={21+j%8*72} y={17+Math.floor(j/8)*56} width="65" height="46" fill={['#9b5440','#c08160','#ecce97'][(v+j)%3]}/>{/each}'''),
 ('Silhouette','Street surveys','West East Depot Arch','visits','''<circle cx={389+v} cy="83" r="76" fill="#ffbe65"/>{#each Array(18) as _,i(i)}<rect x={7+i*33} y={75+i*53%100} width="30" height="151" fill={i%2?'#383962':'#a75554'}/>{/each}'''),
 ('Gridline','Meter readings','Hall Loft Pump Rail','kWh','''<g transform="translate(300 218)"><path d="M-196 0A196 196 0 0 1 196 0" stroke="#ebac45" stroke-width="37"/><path d="M0 0H-179" transform="rotate({v*1.8})" stroke="currentColor" stroke-width="15"/><circle r="23" fill="currentColor"/></g>'''),
 ('Fader Bank','Recording desk','Brass Lead Vox Bass','takes','''{#each Array(54) as _,j(j)}<path d="M{33+j*10} 120v{94*Math.cos(j*.61+v)}" stroke={j%2?'#eb7c5c':'#6ba8b3'} stroke-width="7"/>{/each}'''),
 ('Citrus Run','Fruit picking','Lime Gold Peel Yuzu','bins','''{#each Array(4) as _,j(j)}<g transform="translate({96+129*j} {j%2?142:88}) rotate({j*18+v})"><circle r="66" fill="#e1801d" stroke="#ffd35c" stroke-width="6"/>{#each [0,45,90,135] as a(a)}<path transform="rotate({a})" d="M0 -58V58" stroke="#ffe8b1" stroke-width="6"/>{/each}</g>{/each}'''),
 ('Circuits','Parts desk','Latch Shift Bus LED','parts','''{#each Array(6) as _,i(i)}<path d="M0 {23+i*33}H{104+i*36}l{v} 54H600" stroke={i%2?'#a49341':'#23735a'} stroke-width="12" stroke-dasharray={i===active?'7 9':'none'}/>{/each}'''),
 ('Oak Bar','Cellar counts','Oak Pear Malt Mead','casks','''{#each [0,1,2,3] as k(k)}<g transform="translate({83+k*143} 122)"><rect x="-58" y="-95" width="116" height="190" rx="36" fill={k===active?'#dc9841':'#955032'}/><path d="M-55 -54H55M-55 54H55" stroke="#341f18" stroke-width="17"/><circle r={7+v*.22} fill="#ffddad"/></g>{/each}'''),
 ('Pocket Sky','Satellite passes','Dove Lynx Kite Iris','passes','''<circle cx="300" cy="123" r="94" fill="#338abc"/>{#each Array(5) as _,k(k)}<ellipse cx="300" cy="123" rx="213" ry="63" transform="rotate({k*9-v*.25} 300 123)" stroke="currentColor" stroke-width="3"/>{/each}'''),
 ('Red Carpet','Venue entries','Gate Loft Ring Hall','entries','''<path d="M99 240 229 19H371L501 240Z" fill="#b7332a"/>{#each [1,-1] as s(s)}{#each Array(4) as _,k(k)}<circle cx={300+s*(107+k*47)} cy={31+k*52} r={11+v/12} fill="#edac43"/>{/each}{/each}'''),
 ('Plates','Print orders','Cyan Pink Gold Black','runs','''{#each Array(4) as _,k(k)}<circle cx={135+k*106} cy="119" r={60+v*.48} fill={['#028fd8aa','#d61876aa','#ffcb00aa','#000a'][k]}/>{/each}'''),
 ('Carpool','Bike docks','East Lake Mill Gate','bikes','''<g stroke-width="13">{#each [127,470] as x(x)}<circle cx={x} cy="141" r="87" stroke="currentColor"/>{/each}<path d="M127 141 204 54H406L470 141M406 54 290 158H127M290 158 178 26H227M406 54V19H458" stroke="hsl({v*3} 78% 53%)"/></g>'''),
 ('Mineral','Quarry weights','Stone Clay Jade Salt','kg','''{#each Array(7) as _,i(i)}<g transform="translate({54+i*81} 141) rotate({i%2?-8:13})"><path d="M-36 72V-38L0 {-61-v*.5} 36 -44V72Z" fill={i%2?'#a56cdb':'#487c98'}/><path d="M0 72V{-61-v*.5}L36 -44V72" fill="#fff6"/></g>{/each}'''),
 ('Paper Fleet','Shipping lanes','Port Hill Vale Bay','ships','''<path d="M41 177H550L486 223H105Z" fill="#ba4934"/>{#each Array(4) as _,i(i)}<path d="M{64+i*123} 164h110V{17+v*.36}Z" fill={i===active?'#efa533':'#45a5ae'}/>{/each}''')]
for n,(name,sub,labels,unit,art) in enumerate(plates,1):
 mode=(n-1)//5
 funcs,buttons,task=[
 ('''  let sorted=$state(false);
  let rows=$derived(sorted?[0,1,2,3].sort((a,b)=>values[b]-values[a]):[0,1,2,3]);''','''<button class="go" aria-pressed={sorted} onclick={()=>sorted=!sorted}>{sorted?'Original order':'Sort high to low'}</button>''','Sort rows by decreasing quantity and restore input order.'),
 ('''  let rows=$derived([0,1,2,3]);''','''<label>Quantity　{v}<input type="range" min="1" max="100" bind:value={values[active]}/></label>''','Adjust the active quantity between 1 and 100.'),
 ('''  let rows=$state([0,1,2,3]);
  function top(){rows=[active,...rows.filter(i=>i!==active)]}''','''<button class="go" onclick={top} disabled={rows[0]===active}>Move to top</button>''','Promote any work item to first priority.'),
 ('''  let rows=$derived([0,1,2,3]);''','''<nav><button disabled={v<=1} onclick={()=>values[active]--}>− One</button><button class="go" disabled={v>=100} onclick={()=>values[active]++}>+ One</button></nav>''','Increment or decrement individual readings within bounds.'),
 ('''  let rows=$state([0,1,2,3]);
  function swap(){const k=rows.indexOf(active);[rows[k],rows[k+1]]=[rows[k+1],rows[k]]}''','''<button class="go" disabled={rows[3]===active} onclick={swap}>Move down</button>''','Move selected entries down one row at a time.')][mode]
 arr=json.dumps(random.Random(n).sample(range(11,88),4))
 make('workbooks',n,name,sub,'Build a local '+sub.lower()+' workbook in '+unit+' with real table semantics, illustrated selection and totals. '+task,'Retain stable identifiers for all four rows, derive the active value independently from the sorted order and synchronize the illustration.',
 '''  const labels='''+json.dumps(labels.split())+''';
  let active=$state(0);
  let values=$state('''+arr+''');
  let v=$derived(values[active]);
'''+funcs,
 '''<svg viewBox="0 0 600 249" fill="none" stroke-linecap="round" role="img" aria-label="'''+sub+''' preview">'''+art+'''</svg>
<table><thead><tr><th>Line</th><th>'''+unit+'''</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>''',
 '''<output>{labels[active]} · {v} '''+unit+'''</output>'''+buttons+'''
<button onclick={()=>{active=0;values='''+arr+';'+('sorted=false' if not mode else 'rows=[0,1,2,3]' if mode in (2,4) else '')+'''}}>Reset sheet</button>''',
 '''table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}'''+(row if mode==3 else '')+(rangeCss if mode==1 else '')+[
 'svg{background:var(--tint)}',
 'table{background:var(--paper)}thead{background:var(--ink);color:var(--paper)}',
 'tbody tr:nth-child(even){background:var(--tint)}svg{border-bottom:2px solid}',
 'i{height:19px;border-radius:15px}thead{font-family:monospace}',
 'table{border-inline-start:5px solid var(--key)}i{background:repeating-linear-gradient(90deg,var(--key) 0 5px,transparent 5px 8px)}'][n%5],True)

