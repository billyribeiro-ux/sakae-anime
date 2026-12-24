from pathlib import Path
import shutil,hashlib,json,statistics,tarfile,sys
here=Path(__file__).resolve().parent
app=here/'app'
build=app/'build'
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality')
review=root/'review/ten'
dest=review/'scroll'
dest.mkdir(exist_ok=True)
site=root/'site'
ten=site/'ten'
rows=json.load(open(here.parent/'manifest.json'))
ids=set(r['id']for r in rows if r.get('scroll'))
def write(p,data):
 temp=p.with_name(p.name+'.pending')
 if isinstance(data,Path):shutil.copyfile(data,temp)
 else:temp.write_text(data)
 temp.replace(p)
def compare(kind):
 def values(name):
    res=[json.loads((here/(name+str(width)+'.json')).read_text())for width in (390,1440)]
    assert all(not v['errors'] for v in res)
    return [r for v in res for r in v['out']]
 before=values('before')
 after=values(kind)
 assert len(before)==len(after)==20
 for l,r in zip(before,after):
    assert l['id']==r['id']
    for i in [0,1]:
       a,b=l['normal'][i],r['normal'][i]
       assert abs(a['end']-b['end'])<.002 and b['monotone'] and b['step']<a['step']*.75,(r['id'],a,b)
       assert abs(b['end']-r['reduced'][i]['end'])<.002
       assert r['reduced'][i]['step']>.26
 def stats(data):
    return {direction:{'medianLargestStep':statistics.median(r['normal'][i]['step']for r in data),'medianTimeTo95PercentMs':statistics.median(r['normal'][i]['settle']for r in data)}for i,direction in enumerate(['forward','reverse'])}
 return {'samples':20,'viewports':['390x844','1440x900'],'units':'Normalized scene progress. Programmatic steps from 0 to 0.37, then to 0.09. One sample per renderer per viewport.','original':stats(before),'tuned':stats(after)}
def pack():
 assert 'Wrote site to "build"' in (here/'build.log').read_text()
 af=json.load(open(here/'af.json'))
 assert len(af)==10 and all(not a['result']['issues'] for a in af.values())
 for name,a in af.items():assert hashlib.sha256((here.parent/name).read_bytes()).hexdigest()==a['sig']
 assert (app/'src/lib/catalogue.ts').read_bytes()==(here.parent/'show/app/src/lib/catalogue.ts').read_bytes()
 files=['scrollResponse.ts']
 for t in set(r['team']for r in rows if 'team'in r):
    for f in (app/'src/lib'/t).iterdir():
       if f.read_bytes()!=(here.parent/'show/app/src/lib'/t/f.name).read_bytes():files.append(t+'/'+f.name)
 assert len(files)==15,files
 with tarfile.open(here/'gallery.tar.gz','w:gz',compresslevel=4)as tar:
    for f in ['src','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts']:tar.add(app/f,arcname='gallery/'+f)
 (here/'changes.json').write_text(json.dumps(files))
 print('Checked',len(files),'files')
def install():
 stats=compare('stage')
 sweep=json.load(open(here/'stage-sweep.json'))
 assert len(sweep)==3655 and set(sweep)==ids
 bad={k for k,v in sweep.items()if not v.get('valid')or v['errors']}
 assert not bad,list(bad)[:10]
 stats['verifiedScenes']=len(sweep)
 stats['sweep']='Every new scroll scene was tested forward and back in the production build, distributed across phone, tablet and desktop sizes.'
 for f in (build/'_app').rglob('*'):
    if not f.is_file():continue
    path=site/f.relative_to(build)
    if not path.exists()or path.read_bytes()!=f.read_bytes():
       path.parent.mkdir(exist_ok=True,parents=True)
       write(path,f)
 if not (dest/'original.tar.gz').exists():shutil.copy2(review/'svelte-gallery.tar.gz',dest/'original.tar.gz')
 write(review/'svelte-gallery.tar.gz',here/'gallery.tar.gz')
 for f in json.load(open(here/'changes.json')):
    write(ten/'source'/(f+'.txt'),app/'src/lib'/f)
 for name in ['200.html','index.html']:write(site/name,build/'200.html')
 write(ten/'scroll.json',json.dumps(stats,indent=2))
 g=(site/'gallery.html').read_text()
 if 'scrollResponse.ts.txt' not in g:
    g=g.replace("    for(const f of files[r.team])", """    if(r.scroll){
      link('ten/source/scrollResponse.ts.txt','Scroll easing')
      link('ten/scroll.json','Scroll tests')
    }
    for(const f of files[r.team])""").replace("+'.json','Browser checks'","+'.json','Initial browser checks'")
    write(site/'gallery.html',g)
    write(review/'gallery.html',g)
 ev=(ten/'evidence.html').read_text()
 if 'Scroll response' not in ev:
    ev=ev.replace('<h2>Live player test</h2>',"""<h2>Scroll response</h2><p>All 3,655 scroll scenes from volumes XIV–XXVI passed a forward and reverse test after the motion update. A separate timing test covered all ten renderer variants on phone and desktop. The controls, stills, filmstrips and original browser reports below document the initial release.</p><nav class="links"><a href="scroll.json">Scroll measurements ↗</a></nav><h2>Live player test</h2>""")
    write(ten/'evidence.html',ev)
    write(review/'evidence.html',ev)
 print(stats)
def finish():
 out=compare('live')
 stats=json.loads((ten/'scroll.json').read_text())
 stats['liveRetest']=out['tuned']
 stats['chapterChecks']=(here/'chapters.log').read_text().splitlines()
 assert len(stats['chapterChecks'])==2 and all('passed' in s for s in stats['chapterChecks'])
 write(ten/'scroll.json',json.dumps(stats,indent=2))
 for f in here.iterdir():
    if f.is_file() and f.suffix in ('.py','.log','.json','.jpg','.cjs','.sh'):shutil.copy2(f,dest/f.name)
 shutil.copy2(ten/'scroll.json',dest/'scroll.json')
 readme=review/'README.md'
 if '## Scroll update' not in readme.read_text():
    write(readme,readme.read_text()+"""
## Scroll update

The current project source archive includes the smoother player. The previous archive is preserved in scroll/original.tar.gz. The initial release reports and thumbnails document the original build. The updated renderer sources and scrollResponse.ts are available via Inspect. New measurements, the Chromium timing traces, build output and all 3,655 forward and reverse checks are under scroll/. The sweep uses one viewport per ID. Timing samples cover the ten renderer variants at phone and desktop sizes.
""")
 print(stats)
if __name__=='__main__':
 for task in sys.argv[1:]:dict(pack=pack,install=install,finish=finish)[task]()
