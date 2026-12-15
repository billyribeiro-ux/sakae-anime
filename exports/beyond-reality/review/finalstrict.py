from lab import *
import re
h=base/'workers/100/verifiers/harness'
dst=h/'strict'
dst.mkdir(exist_ok=True)
for d in scenes():
    txt=(d/'CandidateScene.svelte').read_text()
    name=dst/d.name
    name.mkdir(exist_ok=True)
    for f in d.glob('*.ts'):shutil.copyfile(f,name/f.name)
    body=re.search('<script[^>]*>(.*?)</script>',txt,re.S)
    (name/'stage.ts').write_text((body.group(1) if body else '')+'\nexport {};\n')
(dst/'tsconfig.json').write_text(json.dumps(dict(extends='../tsconfig.json',compilerOptions=dict(noEmit=True,skipLibCheck=True,noUncheckedSideEffectImports=False,strict=True,types=['svelte','@sveltejs/kit']),include=['**/*.ts','../src/app.d.ts'])))
p=subprocess.run(['pnpm','exec','tsc','--project','strict','--noEmit','--pretty','false'],cwd=h,capture_output=True,text=True)
(base/'strict.log').write_text(p.stdout+p.stderr)
print(p.returncode, (p.stdout+p.stderr)[:1400])
