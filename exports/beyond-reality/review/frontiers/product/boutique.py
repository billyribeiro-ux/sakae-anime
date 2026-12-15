from studio import *
items=[
 ('Caravan','Luggage','Carry Cabin Check','<rect x="-81" y="-88" width="162" height="187" rx="22"/><path d="M-26 -89V-111H26V-89M-42 -88V97M42 -88V97" stroke="#361e18" stroke-width="13" fill="none"/><path d="M-81 -27H81V11H-81Z" fill="#ffeaab77"/>'),
 ('Sabi','Tea sets','Pine Clay Bone','<path d="M-76 -31Q-86 85 0 84T76 -31Z"/><path d="M70 -23Q149 -36 68 44" fill="none" stroke={color} stroke-width="17"/><ellipse cy="-30" rx="78" ry="31" fill="#ad753f" stroke="#fff1cb" stroke-width="8"/>'),
 ('Flora','Bloom stems','Daisy Iris Lily','<path d="M0 0V115" stroke="#286442" stroke-width="11"/>{#each Array(6+i) as _,j(j)}<ellipse transform="rotate({360*j/(6+i)} 0 -22)" cy="-73" rx="24" ry="44"/>{/each}<circle cy="-22" r="28" fill="#ffb736"/>'),
 ('Focus One','Glass lenses','Wide Prime Macro','<circle r="107"/>{#each Array(5) as _,j(j)}<circle r={92-j*15} fill="#112134" stroke="#97d9e3" stroke-width={j+1}/>{/each}<ellipse cx="-18" cy="-43" rx="23" ry="15" fill="#fff8"/>'),
 ('Pearl Sky','Brooches','Ripple Nova Leaf','{#each Array(12) as _,j(j)}<ellipse transform="rotate({30*j})" rx={16+i*4} ry="35" cy="-76" stroke="#b8995b" stroke-width="4"/>{/each}<circle r="45" fill="#fff8e3" stroke="#c49a47" stroke-width="5"/>'),
 ('Wax Room','Records','Soul Folk Jazz','<circle r="116"/>{#each Array(16) as _,j(j)}<circle r={107-j*4} stroke="#231622" stroke-width="3" fill="none"/>{/each}<circle r="41" fill="#ffe5ac"/><circle r="9"/>'),
 ('Paper Run','Notebooks','Memo List Draft','<rect x="-78" y="-109" width="156" height="218" rx="7"/><path d="M-60 -109V109" stroke="#fff5" stroke-width="6"/><text x="7" y="25" text-anchor="middle" font-size="61" fill="#fff6db">0{i+1}</text>'),
 ('Carafe','Blown glass','Tall Flare Pour','<path d="M-22 -113H22V-63Q{140-i*22} 93 48 109H-48Q{-140+i*22} 93 -22 -63Z"/><path d="M-38 75Q-57 52 -26 -19" stroke="white" stroke-opacity=".61" stroke-width="9" fill="none"/>'),
 ('Fast Lane','Boards','Dash Drift Drop','<g transform="rotate({18+i*12})"><rect x="-42" y="-113" width="84" height="226" rx="42"/><path d="M-37 -70H37M-37 70H37" stroke="#121b30" stroke-width="20"/><path d="M-42 -46 42 34M-42 -7 16 46" stroke="#ffe98c" stroke-width="12"/></g>'),
 ('Decibel','Monitors','One Pair Set','<rect x="-75" y="-112" width="150" height="224" rx="18"/><circle cy="31" r="59" fill="#17161c"/><circle cy="31" r="24" stroke="#fff6" stroke-width="7"/><circle cy="-63" r="23" fill="#1e2028"/>'),
 ('Souk','Woven rugs','Geo Sun Rain','<rect x="-91" y="-109" width="182" height="218"/>{#each Array(8) as _,j(j)}<path transform="scale({1-.099*j})" d="M0 -93 77 0 0 93 -77 0Z" fill="none" stroke="#ffe394" stroke-width="8"/>{/each}'),
 ('Kumo','Silk fans','Snow Wind Bird','{#each Array(17) as _,j(j)}<path transform="rotate({(j-8)*7} 0 67)" d="M0 83 -11 -59H11Z" stroke="#ffdfb5" stroke-width="2"/>{/each}'),
 ('Sun Drop','Citrus oils','Lime Blood Yuzu','<rect x="-45" y="-62" width="90" height="146" rx="14"/><rect x="-35" y="-99" width="70" height="45" fill="#634722"/><rect x="-45" y="-21" width="90" height="73" fill="#f8f2d9"/><circle r="24" cy="17"/>'),
 ('Vector','Field packs','Fold Trek Map','<rect x="-78" y="-105" width="156" height="215" rx="38"/><rect x="-65" y="12" width="130" height="76" rx="21" fill="#1c171c66"/><path d="M-37 -101V-7M37 -101V-7" stroke="#111c" stroke-width="18"/>'),
 ('Plume','Feather pens','Dawn Night Glow','<g transform="rotate({27+i*9})"><path d="M0 92Q-114 -67 0 -117Q99 -14 0 92"/><path d="M0 -103V118" stroke="#d5a955" stroke-width="7"/></g>'),
 ('Midtown','Lighting','Arc Ring Rail','<path d="M0 -119V-64" stroke="currentColor" stroke-width="5"/><circle r="52" fill="#ffdd83"/><path d="M-98 19Q-95 -76 0 -76T98 19Z"/>'),
 ('Mode Six','Canvas totes','Work City Coast','<path d="M-47 -41Q0 -160 47 -41" fill="none" stroke={color} stroke-width="10"/><path d="M-98 -48H98L74 106H-74Z"/><circle r="36" cy="21" fill="#fff2b7"/>'),
 ('Sandal','Incense','Cedar Snow Spice','<path d="M-83 70H84L57 108H-57Z"/>{#each Array(5+i) as _,j(j)}<path d="M0 72 {j*22-70} -95" stroke={color} stroke-width="7"/>{/each}'),
 ('Flywheel','Track tires','Road Dirt Park','<circle r="98" fill="none" stroke={color} stroke-width="29"/>{#each Array(8+i) as _,j(j)}<path transform="rotate({j*180/(8+i)})" d="M0 -91V91" stroke="currentColor" stroke-width="3"/>{/each}<circle r="23"/>'),
 ('Solstice','Optics','Oak Moss Coal','<g transform="rotate(-19)">{#each [-53,53] as x(x)}<circle cx={x} r="46" stroke="#7e5734" stroke-width="8"/><path d="M{x-23} 3l28 -23" stroke="#fff7" stroke-width="11"/>{/each}<path d="M-10 -4H10" stroke="#643422" stroke-width="9"/></g>'),
 ('Chime','Brass bells','Alto Bass Tenor','<circle cy="-77" r="25" stroke={color} fill="none" stroke-width="10"/><path d="M-96 61Q-70 42 -55 -39Q0 -109 55 -39Q70 42 96 61Z"/><circle r="21" cy="75"/>'),
 ('Tsuki','Tea sweets','Plum Foam Leaf','{#each Array(9) as _,j(j)}<ellipse cy="-47" transform="rotate({j*40})" rx="29" ry="42" stroke="#f9d8b3" stroke-width="2"/>{/each}<circle r="32" fill="#f0ac53"/>'),
 ('Trellis','Seed packs','Sage Anise Fern','<rect x="-90" y="-110" width="180" height="220" rx="9"/><path d="M0 72V-81M0 44Q-92 33 -71 -43Q0 -22 0 44M0 -1Q0 -73 71 -86Q75 -26 0 -1" fill="#f4dfbb" stroke="#f4dfbb" stroke-width="4"/>'),
 ('Altitude','Travel tags','Peak Wild Trail','<path d="M-74 101V-66L0 -106 74 -66V101Z"/><circle cy="-65" r="14" fill="var(--paper)"/><path d="M-57 69 0 -17 57 69" fill="#fcf4e2"/>'),
 ('Ice Room','Gem cuts','Ruby Ice Jet','<path d="M-109 -34 -73 -80H73L109 -34 0 96Z"/><path d="M-58 -34H58L0 96Z" fill="#fff5"/><path d="M-58 -34 0 -80 58 -34Z" fill="#fff9"/>')]
for n,(name,sub,tags,art) in enumerate(items,1):
 mode=(n-1)%5
 price=17*n+11
 stage='''<div class={{detail:open!==-1}}>
{#each colors as color,i(i)}
{#if open===-1||open===i}
<button style:view-transition-name={'product-'+i} onclick={()=>show(open===i?-1:i)}>
<svg viewBox="-125 -125 250 250" fill={color} aria-hidden="true">'''+art+'''</svg>
<strong>{labels[i]}</strong>
{#if open===i}<small>Close ×</small>{/if}</button>
{/if}{/each}</div>'''
 make('transitions',n,name,sub,'Design a local '+sub.lower()+' boutique for '+tags+'. Enlarge a product with native View Transitions, save favorites and return to the collection.','Assign an individual view-transition-name to each product and synchronously commit the detail view. Skip transitions on reduced motion or unsupported browsers.',
 '''  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels='''+json.dumps(tags.split())+''';
  const colors='''+json.dumps(random.Random(n).sample(['#ac5436','#b2843e','#38736b','#df4559','#433c8a','#633557','#13808e','#e09332'],3))+''';
  let open=$state(-1);
  let saved=$state<number[]>([]);
  function show(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){open=i;return}
    document.startViewTransition(()=>flushSync(()=>{open=i}));
  }
  function toggle(){saved=saved.includes(open)?saved.filter(k=>k!==open):[...saved,open]}''',
 stage,
 '''{#if open===-1}
<output>''' + ['Choose a piece','Explore the series','Select an edition','Open a design','View the collection'][mode]+'''</output>
{:else}
<output>{labels[open]} · €{'''+str(price)+'''+open*14}</output>
<button class="go" aria-pressed={saved.includes(open)} onclick={toggle}>{saved.includes(open)?'Remove from list':'Save to list'}</button>
<button onclick={()=>show(-1)}>← Collection</button>
{/if}
<span>Saved　{saved.length} / 3</span>''',
 '''div{display:grid;gap:12px;padding:5px}div button{padding:9px 4px;display:grid;justify-items:center;align-items:center;gap:9px}svg{width:100%;max-height:50dvh;display:block;filter:drop-shadow(0 8px 4px #210a1d28)}output{font:italic clamp(23px,2.3vw,43px) Georgia,serif}small{font:14px monospace}div.detail{grid-template-columns:1fr}div.detail button{background:var(--tint);border-radius:16px;font-size:1.3em}'''+[
 '''div{grid-template-columns:repeat(3,1fr)}div button{min-height:clamp(190px,32vw,408px);border-radius:80px 80px 5px 5px;background:var(--tint)}''',
 '''div:not(.detail) button{grid-template-columns:1fr 1fr;text-align:start;border:none;border-bottom:1px solid var(--line)}div:not(.detail) svg{max-height:18dvh}strong{font-size:clamp(18px,2.3vw,40px)}''',
 '''div{grid-template-columns:1fr 1fr}div:not(.detail) button:first-child{grid-row:span 2;background:var(--tint)}div:not(.detail) button:not(:first-child) svg{max-height:18dvh}''',
 '''div{grid-template-columns:repeat(3,1fr);background:linear-gradient(145deg,var(--tint),var(--paper));gap:2px}div:not(.detail) button{border:0;box-shadow:none;background:none}div:not(.detail) button:nth-child(2){margin-top:70px}div:not(.detail) button:not(:nth-child(2)){margin-bottom:70px}''',
 '''div{grid-template-columns:1fr 1fr}div:not(.detail) button:last-child{grid-column:1/-1;grid-template-columns:1fr 1fr;background:var(--tint)}div:not(.detail) svg{max-height:23dvh}'''][mode],True)

