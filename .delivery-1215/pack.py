from pathlib import Path
import os,sys,shutil,zipfile,hashlib,stat,time,json
D=Path('.delivery-1215/Sakae-Anime-2026-12-15')
sets={
'01-Websites-and-Rushes':['exports/atlas-frontiers','exports/atlas-web'],
'02-Scenes':['exports/'+d for d in ['beyond-reality','folio20','volume3','atlas60']],
'03-Editions':['exports/editions'],
'04-Originals-and-Tools':['exports/'+d for d in ['department14-original','department14-gallery','department14-volume2','motion-atlas','midnight-fair','moving-pictures','coverage-10000-2026-12-14','coverage-audit-2026-12-14','coverage-after-arc']]+['inbox','verifiers','scripts','data/sft','Start-Aftertide.command']+sorted(str(x) for x in Path('.').glob('*.md'))+['SAKAE_ANIME_LOCK.json']
}
def files(base):
 if os.path.isfile(base):
  yield base
  return
 if not os.path.isdir(base): raise Exception(base)
 def fail(err):raise err
 for root,dirs,items in os.walk(base,onerror=fail):
  dirs[:]=sorted(d for d in dirs if d not in ['.git','.svelte-kit','node_modules','__pycache__','.pnpm-store','.cache','.vite','.venv'] and root+'/'+d!='exports/atlas-web/audit/engines')
  for d in dirs:
   if os.path.islink(root+'/'+d): raise Exception('link '+root+'/'+d)
  for f in sorted(items):
   if f in ['.DS_Store','.npmrc','.netrc'] or f.startswith(('.env','._')) or f.endswith(('.pyc','.key','.pem','.p12')):continue
   yield root+'/'+f
def pack(key):
 out=D/(key+'.zip')
 temp=out.with_suffix('.partial')
 start=time.time()
 old=[];raw=0;count=0
 ledger=D/(key+'.sha256')
 with zipfile.ZipFile(temp,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=2,allowZip64=True) as z, ledger.open('x') as hashes:
  for group in sets[key]:
   for p in files(group):
    if p.endswith('.zip'):
     old.append(p)
     continue
    if count%500==0:
     if shutil.disk_usage('.').free<6*1024**3:raise RuntimeError('Space reserve reached')
     if count%25000==0:print(key,count,z.fp.tell(),int(time.time()-start),flush=True)
    s=os.lstat(p)
    if not stat.S_ISREG(s.st_mode):raise Exception(p)
    with open(p,'rb') as src: data=src.read()
    if len(data)!=s.st_size:raise Exception('Changed '+p)
    info=zipfile.ZipInfo(p,time.localtime(s.st_mtime)[:6])
    info.external_attr=(s.st_mode&0xffff)<<16
    method=zipfile.ZIP_STORED if p.lower().endswith(('.jpg','.jpeg','.webp','.png','.avif','.woff2','.mp3','.mp4','.mov','.webm','.m4a','.gz','.gif')) else zipfile.ZIP_DEFLATED
    z.writestr(info,data,compress_type=method,compresslevel=2 if method else None)
    hashes.write(hashlib.sha256(data).hexdigest()+'  '+p+'\n')
    raw+=len(data); count+=1
   print('done',group,count,raw,flush=True)
 (D.parent/(key+'.originals.json')).write_text(json.dumps(old))
 temp.rename(out)
 print('packed',key,count,raw,out.stat().st_size,len(old),int(time.time()-start),flush=True)
 verify(key)
def verify(key):
 out=D/(key+'.zip')
 with zipfile.ZipFile(out,'r') as z, (D/(key+'.sha256')).open() as hashes:
  for i in z.infolist():
   sha,p=hashes.readline().rstrip('\n').split('  ',1)
   if p!=i.filename or hashlib.sha256(z.read(i)).hexdigest()!=sha:raise Exception(i.filename)
  if hashes.readline() or len(z.NameToInfo)!=len(z.infolist()):raise Exception('mismatched ledger')
  n=len(z.infolist());raw=sum(i.file_size for i in z.infolist())
 with out.open('rb') as f: digest=hashlib.file_digest(f,'sha256').hexdigest()
 (D.parent/(key+'.verified.json')).write_text(json.dumps(dict(file=out.name,count=n,bytes=raw,zip=out.stat().st_size,sha256=digest)))
 print('VERIFIED',key,n,digest,flush=True)
if __name__=='__main__':pack(list(sets)[int(sys.argv[1])-1])
