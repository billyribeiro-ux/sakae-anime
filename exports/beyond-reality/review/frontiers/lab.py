from pathlib import Path
import subprocess,time,threading,concurrent.futures,os,sys,shutil,json,hashlib
base=Path(__file__).parent
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime')
os.environ.update(pnpm_config_verify_deps_before_run='false',RAYON_NUM_THREADS='2',GOMAXPROCS='2',UV_THREADPOOL_SIZE='3')
def prepare(i):
 slot=base/'workers'/str(i)
 h=slot/'verifiers/harness'
 if not h.exists():
    for name in ['scripts/verify_scene.mjs','verifiers/verify_candidate.mjs','SAKAE_ANIME_LOCK.json','benchmarks/FREEZE_MANIFEST.json']:
        (slot/name).parent.mkdir(exist_ok=True,parents=True)
        os.link(root/name,slot/name)
    shutil.copytree(root/'verifiers/harness',h,ignore=shutil.ignore_patterns('node_modules','build','.svelte-kit','.verifier.lock','candidate'))
    deps=h/'node_modules'
    deps.mkdir()
    (h/'src/lib/candidate').mkdir(exist_ok=True)
    for mod in (root/'verifiers/harness/node_modules').iterdir():
        if not mod.name.startswith(('.vite','.cache','$app')):(deps/mod.name).symlink_to(mod.resolve())
 return slot
def scenes():
 return sorted(x for x in base.glob('*/scenes/SFT-??-O1[1234]??') if x.parents[1].name in ('type','product','spatial','studio'))
def digest(d):
 h=hashlib.sha256()
 for f in sorted(d.rglob('*')):
    if f.suffix in ['.svelte','.ts','.css','.glsl','.js','.vert','.frag']:h.update(f'FILE:{f.relative_to(d)}\n'.encode()+f.read_bytes()+b'\n')
 return h.hexdigest()
def check(d):
 if not (d/'verdict.json').exists():return 'pending'
 v=json.loads((d/'verdict.json').read_text())
 return 'stale' if v.get('source_sha256')!=digest(d) else 'pass' if v['pass'] else 'fail'
def run(i,d):
 slot=prepare(i)
 t=time.time()
 r=subprocess.run(['node',str(slot/'scripts/verify_scene.mjs'),str(d)],cwd=root,capture_output=True,text=True)
 (base/'logs'/(d.name+'.log')).write_text(r.stdout+r.stderr+f'\nexit_code={r.returncode}\n')
 print(d.name,i,r.returncode,round(time.time()-t),r.stderr[:120],flush=True)
def monitor():
 jobs={};seen={}
 with concurrent.futures.ThreadPoolExecutor(24) as ex:
    while not (base/'finished').exists():
        slots=int((base/'slots').read_text())
        for i,(f,d) in list(jobs.items()):
            if f.done():
                try:f.result()
                except Exception as e:print(e,flush=True)
                del jobs[i]
        free=[i for i in range(slots) if i not in jobs]
        if free:
            candidates=[]
            for d in scenes():
                flag=d/'ready'
                if not flag.exists() or any(j[1]==d for j in jobs.values()):continue
                stamp=flag.stat().st_mtime_ns
                if seen.get(d)==stamp:continue
                candidates.append((stamp,d))
            for stamp,d in sorted(candidates):
                if not free:break
                seen[d]=stamp
                if check(d)=='pass':continue
                i=free.pop(0)
                jobs[i]=(ex.submit(run,i,d),d)
        time.sleep(1)
if __name__=='__main__':
 if sys.argv[1]=='run':monitor()
 elif sys.argv[1]=='ready':
    for d in scenes():
        if any(d.match(x) or d.name.startswith(x) for x in sys.argv[2:]) and check(d)!='pass':(d/'ready').touch()
 else:
    import collections
    print(collections.Counter((d.parents[1].name,check(d)) for d in scenes()))
    for d in scenes():
        if check(d)=='fail' and (len(sys.argv)<3 or sys.argv[2]==d.parents[1].name):print(d.name,str(json.loads((d/'verdict.json').read_text())['failures'])[:270])
