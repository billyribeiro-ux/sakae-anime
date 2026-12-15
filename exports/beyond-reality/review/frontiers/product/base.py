from pathlib import Path
s=Path('studio.py').read_text()
s=s[:s.index('layouts=')]+"""layouts=[
 ('"h f" "a f"','minmax(345px,1fr) 1.6fr','aside{border-block:1px solid var(--line);padding-block:1.4em}button{border-radius:36px}'),
 ('"h h" "f a"','1.9fr 1fr','header{display:flex;align-items:center;justify-content:space-between;gap:1em;border-bottom:1px solid;padding-bottom:12px;flex-wrap:wrap}button{background:var(--tint);border-radius:4px}'),
 ('"f h" "f a"','1.6fr 1fr','article{border-top:8px double currentColor;border-bottom:8px double currentColor;padding-block:28px}header{text-align:center}aside{align-self:center}button{border:1px solid;border-radius:7px}h1{font-style:italic}'),
 ('"f h" "f a"','1.4fr 1fr','header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}'),
 ('"h f" "a f"','1fr 1.6fr','main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}'),
 ('"a f" "a h"','minmax(307px,1fr) 1.55fr','header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}'),
 ('"f h" "f a"','1.47fr 1fr','header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}'),
 ('"h f" "a f"','1fr 1.38fr','header{display:grid;gap:8px}aside{border-radius:28px;border:2px solid var(--line);padding:clamp(12px,1vw,20px)}button{border-radius:12px}h1{line-height:.98}'),
 ('"f h" "f a"','1.74fr 1fr','article{background:var(--paper);box-shadow:0 0 0 12px var(--paper),0 0 0 13px var(--line)}header{padding:16px;background:var(--key);color:var(--on)}button{border-radius:2px}main{background:repeating-linear-gradient(60deg,var(--paper) 0 6px,var(--tint) 6px 9px)}'),
 ('"h a" "f a"','1.67fr minmax(318px,1fr)','header{text-align:center}h1{font-style:italic}aside{border-inline-start:2px solid var(--key);padding-inline-start:1.2em}button{border-radius:23px}')]
ids={'sorting':(8,1100),'transitions':(9,1100),'instruments':(7,1100),'labs':(11,1100),'studios':(7,1200),'sports':(8,1200),'workbooks':(10,1200),'dataart':(11,1200)}
def make(coll,n,name,sub,brief,physics,script,art,ui,css='',html=False,view='0 0 600 520',font=None):
 if sys.argv[1:] and str(n) not in sys.argv[1:]:return
 d,vol=ids[coll];i=list(ids).index(coll)
 world=((n-1)%10+(5 if i%2 else 0))%10
 v=((n-1)//10+i+1)%3;l=((n-1)*3+(n//6)*2+i*3)%10
 e=init(d,vol+n,name+' '+['Shuffle Works','Collection House','Timbre','Foundry','Form Studies','Arena','Ledger Works','Atlas Series'][i],name,world,v,font)
"""+s[s.index(' area,cols,custom='):]
s=s.replace('Beyond Reality','the '+'''{coll} collection''').replace("for lib in ['d3-scale','d3-shape','matter-js']:","for lib in ['d3-scale','d3-shape','matter-js','motion','animejs']:")
s=s.replace('if lib in body:', '''if "from '"+lib+"'" in body:''')
s=s.replace(" if 'aria-pressed' not in", """ if html:
    body=body[:body.index('      <svg')]+fill(art)+'\\n'+body[body.index('    </figure>'):]
    body=re.sub(r'  svg\\{display:block;[^}]*\\}', '  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}',body)
 body=body.replace('grid-template-areas:"h" "f" "a"', 'grid-template-areas:'+['"h" "f" "a"','"f" "h" "a"','"h" "a" "f"'][(n//4+i)%3])
 if 'aria-pressed' not in""")
s=s.replace('if l in [1,5,9] or','if l in [1,3,5,9] or').replace('padding:.6em .72em','padding:.54em .59em')
Path('studio.py').write_text(s)

