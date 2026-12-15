from base import *
import shutil
h=root/'probe';src=repo/'verifiers/harness'
for f in ['package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.json','vite.config.ts','src/routes/+layout.svelte','src/app.html']:
 (h/f).parent.mkdir(exist_ok=True,parents=True)
 shutil.copyfile(src/f,h/f)
m=h/'node_modules';m.mkdir(exist_ok=True)
for f in (src/'node_modules').iterdir():
 if not f.name.startswith('.') and not (m/f.name).exists():(m/f.name).symlink_to(f.resolve())
c=h/'src/lib/scenes';c.mkdir(exist_ok=True,parents=True)
ids=[]
for d in sorted((root/'scenes').glob('SFT*')):
 if sys.argv[1:] and not any(d.name.startswith(x) or x==d.name[-3] for x in sys.argv[1:]):continue
 name='S'+d.name[-8:-6]+d.name[-4:]
 ids.append(name)
 shutil.copyfile(d/'CandidateScene.svelte',c/(name+'.svelte'))
(h/'src/routes/+page.svelte').write_text('''<script lang="ts">
  import { page } from '$app/state';
'''+''.join("  import "+name+" from '#lib/scenes/"+name+".svelte';\n" for name in ids)+'''
  const index=['''+','.join(ids)+'''];
  const Test=$derived(index[Number(page.url.searchParams.get('i')??0)]);
  let active=$state(true);
</script>
<svelte:window onmessage={event=>{if(event.data==='stop')active=false;}}/>
{#if active}<Test />{/if}''')
(root/'ids.json').write_text(json.dumps(ids))


if not (m/'.bin').exists():(m/'.bin').symlink_to(src/'node_modules/.bin')
(h/'src/index.ts').write_text("export type Edition = 'festival';\n")
