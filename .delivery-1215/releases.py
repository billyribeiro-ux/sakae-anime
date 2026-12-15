import ctypes,os,hashlib,json,zipfile
from pack import D,sets,Path
clone=ctypes.CDLL(None,use_errno=True).clonefile
clone.argtypes=(ctypes.c_char_p,ctypes.c_char_p,ctypes.c_int)
clone.restype=ctypes.c_int
folder=D/'Original-downloads'
folder.mkdir(exist_ok=True)
def sha(p):
 with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
report={}
tested={}
for group in sum(sets.values(),[]):
 if not os.path.isdir(group):continue
 for root,dirs,fs in os.walk(group):
  dirs[:]=sorted(d for d in dirs if d not in ['.git','.svelte-kit','node_modules','__pycache__','.pnpm-store','.cache','.vite','.venv'] and root+'/'+d!='exports/atlas-web/audit/engines')
  for f in fs:
   if not f.endswith('.zip') or f.startswith('._'):continue
   p=Path(root)/f
   assert not p.is_symlink()
   dst=folder/p
   dst.parent.mkdir(parents=True,exist_ok=True)
   if not dst.exists() and clone(os.fsencode(p),os.fsencode(dst),0):
    code=ctypes.get_errno()
    raise OSError(code,os.strerror(code),str(p))
   h=sha(dst)
   if h!=sha(p):raise Exception(str(p))
   if h not in tested:
    with zipfile.ZipFile(dst,'r') as z:
     broken=z.testzip()
     if broken is not None:raise Exception((str(p),broken))
     tested[h]=len(z.filelist)
   report[str(p)]={'sha256':h,'zip':dst.stat().st_size,'entries':tested[h]}
   print(p,dst.stat().st_size,tested[h],flush=True)
(D.parent/'original-zip-checks.json').write_text(json.dumps(report))
print('verified',len(report),len(tested),sum(x['zip'] for x in report.values()))
