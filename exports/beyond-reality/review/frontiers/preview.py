from collect import *
folder=dest/'frontiers'
(folder/'thumbs').mkdir(parents=True,exist_ok=True)
def preview(live=False):
 rows=[]
 for d in scenes():
    if check(d)!='pass':continue
    m=json.load(open(d/'meta.json'))
    copies=[(base/'thumbs'/(d.name+tag+'.webp'),d/'renders'/image) for tag,image in [('', 'enterprise_desktop_1440x900_t1500.png'),('-m','mobile_390x844_t600.png')]]
    if any(not a.exists() or a.stat().st_mtime_ns<b.stat().st_mtime_ns for a,b in copies):continue
    for f,_ in copies:
        t=folder/'thumbs'/f.name
        if not t.exists() or f.stat().st_mtime_ns>t.stat().st_mtime_ns:
            tmp=t.with_suffix('.partial')
            shutil.copy2(f,tmp)
            tmp.replace(t)
    rows.append([d.name,m['title'],['X','XI','XII','XIII'][int(d.name[8:-2])-11],categories[m['collection']],m['visual_world'].replace('_',' ').capitalize(),digest(d)[:9]])
 rows.sort(key=lambda r:(int(r[0][-2:])%25,r[2],r[3]))
 print('Published',len(rows),'previews',flush=True)
 tmp=folder/'progress.partial'
 tmp.write_text(json.dumps(dict(rows=rows,live=live,time=time.time()),ensure_ascii=False))
 tmp.replace(folder/'progress.json')
 shutil.copyfile('preview.html',folder/'preview.html')
if __name__=='__main__':
 while not Path('donepreview').exists():
    subprocess.run(['node','thumb.cjs'],check=True)
    preview('final' in sys.argv)
    if 'watch' not in sys.argv:break
    time.sleep(55)
