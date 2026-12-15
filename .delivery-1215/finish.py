from pack import *
import math
def load(path):return json.loads((D.parent/path).read_text())
info=[load(k+'.verified.json') for k in sets]
proof={}
for i in [1,2,3]:proof.update(load('coverage-'+str(i)+'.json'))
originals=load('original-zip-checks.json')
assert set(originals)=={p for k in sets for p in load(k+'.originals.json')}
assert all((D/i['file']).stat().st_size==i['zip'] for i in info)
assert all((D/'Original-downloads'/p).stat().st_size==i['zip'] for p,i in originals.items())
assert not list(D.glob('*.partial'))
assert set(x.name for x in Path('exports').iterdir() if x.is_dir())=={p.split('/')[1] for items in sets.values() for p in items if p.startswith('exports/')}
checks={x['file']:x['sha256'] for x in info}
checks.update({'Original-downloads/'+p:v['sha256'] for p,v in originals.items()})
assert set(checks)=={str(p.relative_to(D)) for p in D.rglob('*.zip')}
raw=sum(i['bytes'] for i in info)
size=sum(i['zip'] for i in info)
count=sum(i['count'] for i in info)
oldsize=sum(i['zip'] for i in originals.values())
report=dict(collection='Sakae Anime',date='2026-12-15',catalogs=proof,files_in_four_archives=count,bytes_unpacked=raw,bytes_compressed=size,archives=info,original_download_bytes=oldsize,original_downloads=originals)
(D/'Verification.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
index='\n'.join(f"{x['file']}    {x['count']:,} files    {x['zip']/1e9:.2f} GB zipped    {x['bytes']/1e9:.2f} GB unpacked" for x in info)
text=f"""SAKAE ANIME    /    COLLECTION BACKUP    /    15 DECEMBER 2026

Open Catalog.csv in Numbers or another spreadsheet app to search 136,000
titles by collection, ID and type. Each row gives a ZIP and a file path.
Some websites share a player and have individual local preview URLs. These
links require the galleries to be running. See Local Preview below.

The four numbered ZIPs can be opened independently. Use a ZIP64 reader.
Keep the folder structure intact so the galleries can find their files.

{index}

01    WEBSITES AND RUSHES
4,000 websites across five releases and 12,000 Rushes projects.
For all websites use the Folio gallery on port 4329 with /?view=All.
The earlier websites use the galleries on ports 4325, 4326 and 4328.
The 12,000 Rushes projects are in the Projects view on port 4328.

02    SCENES
60,000 standalone scenes across six volumes. Keep all four folders
together under exports. Start with exports/atlas60/Start-Atlas.command
on a Mac with Vite+ and the project dependencies available.

03    EDITIONS
60,000 projects. Standalone HTML players and matching JSON files live
under exports/editions/build/projects. Open an HTML file directly, or use
exports/editions/Start-Editions.command for the gallery on port 4324.

04    ORIGINALS AND TOOLS
Earlier galleries, original submissions and renders, analysis, project
notes, local scene data, verification tools and the Aftertide launcher.

SPACE AND RESTORE

The four main archives contain {count:,} files and {raw/1e9:.2f} GB before
filesystem overhead. Use a separate drive with at least {math.ceil((raw+oldsize)/1e9)+6} GB free for a
full restore including the original downloads. Keep the existing workspace
intact. To restore everything into a new empty directory on another drive,
open Terminal in this backup folder and adapt the destination below.

dest="/Volumes/YourDrive/Sakae-Restored"
mkdir "$dest" && (
  for part in 0[1-4]-*.zip
  do
    /usr/bin/unzip -qn "$part" -d "$dest" || exit 1
  done
  /usr/bin/ditto Original-downloads "$dest"
)

Original-downloads preserves {len(originals)} pre-existing ZIPs at their original relative
paths. These overlap the numbered archives. Some were published before the
latest fixes. Keep them zipped for the galleries' download links. The four
numbered archives contain the current working files as of this backup.
Reinstallable packages, browser binaries, tool caches, OS metadata and
local credential files are excluded. The source and review material is private
workspace content. Review it before sharing.

LOCAL PREVIEW

For a clean copy, follow each project's README and use pnpm install
--frozen-lockfile from the relevant package folder when needed. Use Vite+
for gallery previews. Run the following in separate terminals from the
indicated folders if the previews are stopped. Keep each terminal open.

exports/atlas-web
EDITION=build vp preview --config preview.ts --host 127.0.0.1 --port 4325 --strictPort --bypass-lock

exports/atlas-frontiers
EDITION=build vp preview --config preview.ts --host 127.0.0.1 --port 4326 --strictPort --bypass-lock
EDITION=audit/after/dist vp preview --config preview.ts --host 127.0.0.1 --port 4328 --strictPort --bypass-lock
EDITION=audit/folio/dist vp preview --config preview.ts --host 127.0.0.1 --port 4329 --strictPort --bypass-lock

Websites    http://127.0.0.1:4329/?view=All
Rushes      http://127.0.0.1:4328/
Scenes      http://127.0.0.1:4323/
Editions    http://127.0.0.1:4324/

INTEGRITY

Each numbered ZIP was read back and every entry checked against the
SHA-256 digest of its source bytes. Original download copies were compared
by SHA-256 and checked for ZIP read errors. Verification.json records counts
and hashes. Each numbered .sha256 file lists the paths inside its ZIP.
To check the delivered files, run this from the backup directory.

shasum -a 256 -c SHA256SUMS.txt
"""
(D/'START-HERE.txt').write_text(text)
for p in [D/'Catalog.csv',D/'Verification.json',D/'START-HERE.txt',*sorted(D.glob('*.sha256'))]:
 checks[p.name]=hashlib.sha256(p.read_bytes()).hexdigest()
(D/'SHA256SUMS.txt').write_text(''.join(h+'  '+name+'\n' for name,h in sorted(checks.items())))
print(index,proof,count,raw,size,oldsize,len(checks),sep='\n')
