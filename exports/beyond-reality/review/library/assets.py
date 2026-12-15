from collect import *
redirect='<!doctype html><meta charset="utf-8"><title>All scenes</title><meta http-equiv="refresh" content="0;url=/"><a href="/">See all scenes</a>'
(dest/'compare.html').write_text(redirect)
for p in [dest/'gallery.html',dest/'evidence.html',dest/'credits.html']:
 s=p.read_text()
 s=re.sub(r'<a id="compare".*?</a>',r'<a href="#grid" target="_self">Browse all 400 ↓</a>',s)
 s=re.sub(r'<p><a href="compare.html".*?</p>',r'<p><a href="/">Browse all scenes ↗</a></p>',s)
 p.write_text(s)
rows=json.loads((base/'records.json').read_text())
archive=dest/'archive'
(archive/'thumbs').mkdir(parents=True,exist_ok=True)
for row,path in rows:
 if row['volume']==9:continue
 d=Path(path)
 dst=archive/'scenes'/d.name
 if not dst.exists():shutil.copytree(d,dst)
 if row['volume']>2:
    for ext in ('.webp','-m.webp'):
        f=d.parents[1]/'thumbs'/(d.name+ext)
        if not (archive/'thumbs'/f.name).exists():shutil.copyfile(f,archive/'thumbs'/f.name)
print('Complete',len(list((archive/'scenes').iterdir())))
