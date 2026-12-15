from expo import *
deploy=root/'exports/midnight-fair'
live=json.loads(Path('live-performance.json').read_text())
rows=live['rows']
assert len(rows)==16 and all(not r['errors'] for r in rows)
print({r['gpu'] for r in rows})
print(max(r['max'] for r in rows))
assert rows[0]['id']=='SFT-06-O926'
extra=f"""<p>We repeated the 16 highlights on the live local server with Chromium’s default graphics settings. The longest of 640 measured frame intervals was {max(r['max'] for r in rows)} ms. Carnival peaked at {rows[0]['max']} ms. Chromium reported SwiftShader here too. The two runs below explicitly selected SwiftShader and intercepted file requests. We could not isolate the cause of the startup gaps.</p><p><a href="live-performance.json">Live server timings ↗</a></p><h2>Software rendering</h2>"""
p=site/'evidence.html'
s=p.read_text().replace('<h2>Frame timing</h2>','<h2>Frame timing</h2>'+extra)
p.write_text(s)
copy(base/'live-performance.json',site/'live-performance.json')
for name in ['live-performance.json','evidence.html']:copy(site/name,deploy/'site'/name)
for name in ['timelive.log','addtiming.py']:copy(base/name,deploy/'review'/name)

