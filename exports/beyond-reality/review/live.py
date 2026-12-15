from expo import *
deploy=root/'exports/beyond-reality'
live=json.loads(Path('live-performance.json').read_text())
rows=live['rows']
assert len(rows)==16 and all(not r['errors'] for r in rows)
assert [r['id'] for r in rows]==json.load(open('picks.json'))
assert all(digest(site/'scenes'/d.name)==digest(base/'workers/100/verifiers/harness/src/lib/studies'/d.name) for d in scenes())
for k in ('live-performance.json','baseline.json'):
 copy(base/k,site/k)
extra=f"""<h2>Live server timing</h2><p>We opened the same 16 highlights from port 4320 in headless Chromium using its default graphics settings. The longest of 640 frame intervals was {max(r['max'] for r in rows)} ms. In a separate test with intercepted file requests, Silk Observatory had a 66.7 ms median before we grouped its drawing calls. The median fell to 16.7 ms after the change. This is a short sample on one computer.</p>
<p><a href="live-performance.json">Live timing data ↗</a>　<a href="baseline.json">Before optimization ↗</a></p>
<h2>Timing with intercepted requests</h2>"""
p=site/'evidence.html'
s=p.read_text().replace('<h2>Frame timing</h2>',extra)
p.write_text(s)
for name in ['live-performance.json','baseline.json','evidence.html']:copy(site/name,deploy/'site'/name)
for name in ['timelive.log','live.py','perf2.log','lastbuild.log','laststrict.log','lastaudit.log','lastmotion.log','lastroll.log','lint.log','compile.log','strict.log','served.log','served.json','silk.original','show.cjs']:copy(base/name,deploy/'review'/name)

