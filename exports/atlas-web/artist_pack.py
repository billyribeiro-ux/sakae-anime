from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from html import escape
import json,hashlib
source=Path('audit/volume2')
profiles=Path('src/lib/encore/artists.json')
artists=json.loads(profiles.read_text())
sites=json.loads(Path('audit/catalog.json').read_text())
results=json.loads((source/'music.json').read_text())
checks={r['site']:r for r in results['rows']}
assert len(checks)==50
out=Path('static/drummer-samples.zip')
html="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rhythm archive</title>
<style>*{box-sizing:border-box}body{font:17px/1.4 Arial,sans-serif;background:#f7f6f2;color:#1a1918;margin:5vw}h1,h2{font-size:clamp(44px,7vw,108px);line-height:.95;letter-spacing:-.07em;margin:64px 0 24px}h2{font-size:clamp(38px,4vw,72px)}p{max-width:64ch}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:32px 20px}img,audio{display:block;width:100%}a{color:inherit;display:inline-flex;align-items:center;min-height:44px}nav{display:flex;flex-wrap:wrap;gap:24px}article>a{width:100%}strong{display:block;margin:14px 0}</style>
<h1>Rhythm archive</h1><p>Five fictional artists. Fifty original drum loops. Each is a single four-beat bar. The previews and WAV files work offline once extracted. Editing and site links use the Motion Atlas preview on this computer.</p><nav>"""
html+=''.join(f'<a href="#{g}">{escape(a["name"])}</a>' for g,a in artists.items())+'</nav>'
with ZipFile(out.with_suffix('.part'),'w',compression=ZIP_DEFLATED) as z:
 z.write(profiles,'artists.json')
 z.write(source/'music.json','checks.json')
 for group,a in artists.items():
  html+=f'<h2 id="{group}">{escape(a["name"])}</h2><p>{escape(a["bio"])}</p><a href="http://127.0.0.1:4325/?studio={group}">Edit this artist ↗</a><section>'
  for s in sites:
   if s['group']!=group:continue
   slug=s['slug'];r=checks[slug];wav=source/'wav'/(slug+'.wav')
   assert hashlib.sha256(wav.read_bytes()).hexdigest()==r['hash']
   clip=f'{group}/{slug}-{r["originalBpm"]}bpm.wav'
   cover=f'{group}/{slug}.jpg'
   z.write(wav,clip)
   z.write(Path('static/covers')/(slug+'.jpg'),cover)
   html+=f'<article><a href="http://127.0.0.1:4325/?site={slug}"><img alt="{escape(s["name"])}" src="{cover}"></a><strong>{escape(s["name"])} · {r["originalBpm"]} BPM</strong><audio controls preload="none" src="{clip}"></audio><a href="{clip}" download>Download WAV ↓</a></article>'
  html+='</section>'
 z.writestr('index.html',html+'</html>')
with ZipFile(out.with_suffix('.part')) as z:
 assert z.testzip() is None and len(z.namelist())==103
out.with_suffix('.part').replace(out)
print(out,out.stat().st_size)
