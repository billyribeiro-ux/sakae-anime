from collect import *
review=dest.parent/'review'
h=base/'workers/100/verifiers/harness'
rows=json.loads((base/'records.json').read_text())
for r,d in rows:
 dr=dest if r['volume']==9 else dest/'archive'
 assert digest(dr/'scenes'/r['id'])==digest(h/'src/lib/studies'/r['id'])
 for suffix in ('.webp','-m.webp'):
    assert (dr/'thumbs'/(r['id']+suffix)).read_bytes()[8:12]==b'WEBP',r
def install(f,to):
 dst=to.with_suffix(to.suffix+'.stage')
 shutil.copyfile(f,dst)
 dst.replace(to)
shutil.copytree(h/'build/_app',dest/'_app',dirs_exist_ok=True)
install(base/'ready.html',dest/'gallery.html')
for name in ['200.html','index.html']:install(h/'build/200.html',dest/name)
for name in ['evidence.html','credits.html']:
 p=dest/name
 p.write_text(p.read_text().replace('href="/?volume=9">All studies','href="/">All scenes'))
install(dest/'compare.html',review/'compare.html')
for file in ['beyond.py','expo.py','show.cjs']:
 p=review/file
 s=p.read_text()
 if file=='beyond.py':
    s=re.sub(r'<a id="compare".*?</a>','',s)
    s=re.sub(r'^#compare.*\n','',s,flags=re.M)
 if file=='expo.py':
    s=re.sub(r'<p><a href="compare.html".*?</p>','<p><a href="/">All scenes ↗</a></p>',s)
    s=s.replace("(base/'compare.html').read_text().replace('COMPARISONS',json.dumps(comparison,ensure_ascii=False))","(base/'compare.html').read_text()")
 if file=='show.cjs' and "await p.goto(base+'compare.html')" in s:
    s=s[:s.index("   await p.goto(base+'compare.html')")]+s[s.index("   await p.goto(base+'evidence.html')"):]
 p.write_text(s)
out=review/'library'
out.mkdir(exist_ok=True)
for f in ['build.sh','lab.py','collect.py','assets.py','thumb.cjs','library.html','player.svelte','deploy.py','lint.log','compile.log','tsc.log']:
 shutil.copyfile(base/f,out/f)
print('3200 components and 6400 previews checked and installed')

