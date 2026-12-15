import json,hashlib,pathlib,collections
root=pathlib.Path(__file__).parent
def data(s):return json.loads((root/s).read_text())
a=data('af.json');d=sorted((root/'scenes').iterdir());z=data('sizes.json')
assert len(a)==len(d)==len(z)==400
records=[]
for f in d:
 h=hashlib.sha256((f/'CandidateScene.svelte').read_bytes()).hexdigest()
 t=data('tests/'+f.name+'.json')
 assert z[f.name]['sha']==a[f.name]['sha']==h==t['sha'],f.name
 assert not a[f.name]['issues'] and not a[f.name]['suggestions'] and not a[f.name]['require_another_tool_call_after_fixing'],f.name
 assert not t['errors'] and not t['measure']['cutoff'] and t['measure']['minTarget']>=44 and not t['after'],(f.name,t)
 assert len(z[f.name]['viewports'])==3
 for v in z[f.name]['viewports']:
    assert not v['badWords'] and not v['overflow'] and not v['cutoffs'],v
 records.append(dict(id=f.name,file_sha256=h,controls=t,geometry=z[f.name]['viewports']))
artifact=dict(method='Independent production build of the product scenes in SvelteKit. Chromium loaded local fixtures one page at a time. SHA-256 covers the raw CandidateScene.svelte. Each controls probe starts at 390×844 with reduced motion. Additional animation checks switch to 1440×900 with no motion preference. Figure hashes measure markup changes between actions. Where recorded, frames count distinct computed transforms over 11 requestAnimationFrame samples. Geometry checks at rest inspect split heading words, horizontal overflow, controls under 44 px and horizontal bounds of buttons and inputs. Probes cover selected workflows, not every possible state.',entries=records)
(root/'product-evidence.json').write_text(json.dumps(artifact,indent=2,ensure_ascii=False)+'\n')
print(len(records),'passed; min target',min(x['controls']['measure']['minTarget'] for x in records))
