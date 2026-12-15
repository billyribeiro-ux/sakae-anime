from studio import *
import shutil,subprocess,os
h=base/'lab'
src=project/'verifiers/harness'
h.mkdir(exist_ok=True)
for x in ['package.json','tsconfig.json','vite.config.ts','pnpm-lock.yaml','pnpm-workspace.yaml','src/app.d.ts','src/app.html','src/routes/+layout.svelte']:
 if (src/x).exists():
    (h/x).parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(src/x,h/x)
(h/'node_modules').mkdir(exist_ok=True)
for x in (src/'node_modules').iterdir():
 if x.is_symlink() and not (h/'node_modules'/x.name).exists():(h/'node_modules'/x.name).symlink_to(x.resolve())
 elif x.name in ('.bin','@types','@sveltejs','@fontsource','@fontsource-variable','@playwright'):
    for x2 in x.iterdir():
       (h/'node_modules'/x.name).mkdir(exist_ok=True)
       if not (h/'node_modules'/x.name/x2.name).exists():(h/'node_modules'/x.name/x2.name).symlink_to(x2.resolve())
(h/'src/lib').mkdir(exist_ok=True)
ids=sorted(base.glob('scenes/SFT-*'))
for x in ids:
  shutil.copyfile(x/'CandidateScene.svelte',h/'src/lib'/(x.name+'.svelte'))
(h/'src/routes/+page.svelte').write_text('''<script lang="ts">
import {page} from '$app/state';
'''+'\n'.join(f"import S{j} from '../lib/{x.name}.svelte';" for j,x in enumerate(ids))+'\nconst rows:Record<string,typeof S0>={'+',\n'.join(f"'{x.name}':S{j}" for j,x in enumerate(ids))+'''};
const scene=$derived(page.url.searchParams.get("scene")??'');
const Component=$derived(rows[scene]);
</script>
{#if Component}
  <Component />
{/if}
''')
(h/'strict').mkdir(exist_ok=True)
for x in ids:
 txt=(x/'CandidateScene.svelte').read_text()
 body=re.search('<script[^>]*>(.*?)</script>',txt,re.S)
 (h/'strict'/(x.name+'.ts')).write_text(body.group(1)+'\nexport {};\n')
(h/'strict/tsconfig.json').write_text(json.dumps(dict(extends='../tsconfig.json',compilerOptions=dict(noEmit=True,skipLibCheck=True,noUncheckedSideEffectImports=False,strict=True,types=['svelte','@sveltejs/kit']),include=['**/*.ts','../src/app.d.ts'])))
os.environ.update(pnpm_config_verify_deps_before_run='false',RAYON_NUM_THREADS='2',GOMAXPROCS='2')
for name,args in [('sync','pnpm exec svelte-kit sync'),('strict','pnpm exec tsc --project strict --noEmit --pretty false'),('lint','vp check --no-fmt src'),('prod','vp build')]:
 with (base/(name+'.txt')).open('w') as f:
    result=subprocess.run(args.split(),cwd=h,stdout=f,stderr=f)
 print(name,result.returncode,flush=True)

