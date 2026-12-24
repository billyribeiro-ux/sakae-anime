from pathlib import Path
import sys,subprocess,os,json,hashlib,shutil
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
site=root/'exports/beyond-reality/site'
base=Path(__file__).resolve().parent
old=Path('/private/tmp/sakae8/workers/101/verifiers/harness')
teams=['studio','type','spatial','product']
worlds=json.loads((root/'SAKAE_ANIME_LOCK.json').read_text())['inventiveness_and_diversity_policy']['visual_worlds']
def init(t):
 h=base/t/'app'
 if not h.exists():
    shutil.copytree(old,h,ignore=shutil.ignore_patterns('node_modules','build','.svelte-kit','lib','+page.svelte'))
    (h/'src/lib').mkdir()
    (h/'node_modules').mkdir()
    for mod in (old/'node_modules').iterdir():
        if not mod.name.startswith(('.vite','.cache','$app')):(h/'node_modules'/mod.name).symlink_to(mod.resolve())
 return h
def copy(t):
 h=init(t)
 shutil.copytree(base/t/'src',h/'src/lib/art',dirs_exist_ok=True)
 shutil.copy2(base/'qa.svelte',h/'src/routes/+page.svelte')
if __name__=='__main__':
 if len(sys.argv)==1:
    for t in teams+['show']:init(t)
 else:copy(sys.argv[1])

