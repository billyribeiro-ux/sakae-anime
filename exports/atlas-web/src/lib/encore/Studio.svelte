<script lang="ts">
 import {roster,originals,stored,storageKey,sites,type Artist} from './sites'
 import {url} from '../site'
 let {id}:{id:string}=$props()
 const get=()=>structuredClone(roster[id])
 let draft=$state<Artist>(get())
 let editions=$derived(sites.filter(s=>s.group===id))
 let index=$state(0),message=$state(''),reading=$state(false)
 let base=$derived('/media/'+id+'/'+index+'.jpg')
 let error=$state('')
 function changeImage(file?:File){
 if(!file)return
 error=''
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>590000){error='Choose a JPEG, PNG or WebP smaller than 590 KB.';return}
 reading=true
 const reader=new FileReader()
 reader.onerror=()=>{reading=false;error='This file could not be read.'}
 reader.onload=async()=>{
 const image=new Image()
 image.src=String(reader.result)
 try{await image.decode();draft.cover=image.src}
 catch{error='This file could not be decoded.'}
 finally{reading=false}
 }
 reader.readAsDataURL(file)
 }
 function save(e:SubmitEvent){
 e.preventDefault()
 if(!draft.name.trim()||!draft.role.trim()||!draft.bio.trim()||!draft.base.trim()){error='Fill in all the profile fields.';return}
 if(draft.links.some(l=>!/^https:\/\//i.test(l.url)||!l.label.trim())){error='Each link needs a name and a secure web address.';return}
 const value={...draft,name:draft.name.trim().replace(/\s+/g,' ')}
 try{localStorage.setItem(storageKey,JSON.stringify({...stored(),[id]:value}))}
 catch{error='Browser storage is unavailable or full. Try a smaller photograph.';return}
 location.assign(url(editions[index]))
 }
 function download(){
 const blob=new Blob([JSON.stringify({...roster,[id]:draft},null,2)],{type:'application/json'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download='artists.json';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),5000)
 message='Exported all five profiles with the current draft.'
 }
</script>
<main>
 <header><a href="/?shelf=Drummers">← Drummer sites</a><a href="/">Full index ↗</a></header>
 <h1>Artist <i>studio</i></h1>
 <p>Choose a profile to edit all ten of its sites. Saved changes stay in this browser. Export a copy to use in another build.</p>
 <a class="samples" href="/drummer-samples.zip" download>Download all 50 drum loops ↓</a>
 <nav aria-label="Musician profiles">
 {#each Object.keys(roster) as key (key)}
 <a aria-current={id===key?'page':undefined} href={'/?studio='+key}>{roster[key].name}</a>
 {/each}
 </nav>
 <div class="work">
 <div class="preview">
 <div class="poster">
 <img src={draft.cover||base} alt="Selected cover"/>
 <div class="band"><span>{draft.role}</span><span>{draft.base}</span></div>
 <div class="type"><small style:color={draft.accent}>{editions[index].name.split(' · ')[1]} &nbsp; / &nbsp; {draft.bpm+index*2} BPM</small>
 <h2>{draft.name}</h2></div>
 </div>
 <label>Open this layout after saving
 <select bind:value={index}>
 {#each editions as song,k (song.slug)}<option value={k}>{String(k+1).padStart(2,'0')} &nbsp; {song.name.split(' · ')[1]}</option>{/each}
 </select></label>
 <p class="hint">The poster previews your content. Site layouts and gallery screenshots are separate. Gallery screenshots show the original examples.</p>
 </div>
 <form onsubmit={save}>
 <label>Artist name<input required maxlength="45" bind:value={draft.name}/></label>
 <div class="pair">
 <label>Instrument or role<input required maxlength="24" bind:value={draft.role}/></label>
 <label>Home city<input required maxlength="28" bind:value={draft.base}/></label>
 </div>
 <label>Biography<textarea required maxlength="1500" rows="6" bind:value={draft.bio}></textarea></label>
 <div class="pair">
 <label>Accent colour<input type="color" bind:value={draft.accent}/></label>
 <label>Starting tempo<input type="number" min="54" max="174" step="1" required bind:value={draft.bpm}/></label>
 </div>
 <label>Optional cover for all ten sites<input type="file" accept="image/png,image/jpeg,image/webp" onchange={e=>changeImage(e.currentTarget.files?.[0])}/></label>
 {#if draft.cover}<button type="button" onclick={()=>draft.cover=''}>Use individual covers</button>{/if}
 <p class="hint">Use your own JPEG, PNG or WebP up to 590 KB. Files stay on this device.</p>
 {#each draft.links as link,j (j)}
 <div class="pair">
 <label>Link name<input required maxlength="28" bind:value={link.label}/></label>
 <label>Website<input required type="url" placeholder="https://" bind:value={link.url}/></label>
 </div>
 <button type="button" onclick={()=>draft.links.splice(j,1)}>Remove link</button>
 {/each}
 {#if draft.links.length<4}<button type="button" onclick={()=>draft.links.push({label:'',url:''})}>+ Add an artist link</button>{/if}
 <div class="buttons">
 <button class="primary" disabled={reading}>Save &amp; open ↗</button>
 <button type="button" disabled={reading} onclick={download}>Export profiles ↓</button>
 <button type="button" disabled={reading} onclick={()=>{draft=structuredClone(originals[id]);message='Original loaded. Save to apply it.';error=''}}>Load original</button>
 </div>
 <p role="status">{error||message}</p>
 </form>
 </div>
</main>
<style>
main{max-width:1540px;padding:0 5vw 90px;margin:auto;min-height:100dvh}
header,nav,.buttons,.band{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.samples{display:inline-flex;align-items:center;min-height:46px;margin-top:8px;text-decoration:underline;text-underline-offset:4px}
header{height:76px;border-bottom:1px solid}
header a{display:flex;align-items:center;min-height:46px;font-weight:600}
h1{font-size:clamp(56px,9vw,155px);letter-spacing:-.075em;line-height:1;margin:.52em 0 .16em}
i{font:italic 1.1em/.9 Instrument}
p{font:400 clamp(16px,1.3vw,21px)/1.45 Archivo;max-width:63ch}
nav,.buttons{justify-content:flex-start;margin:30px 0}
nav a,button{min-height:48px;min-width:48px;display:inline-flex;align-items:center;justify-content:center;border-radius:30px;border:1px solid #19191a55;padding:0 20px;background:none;overflow-wrap:anywhere}
nav [aria-current],.primary{color:#fff;background:#16161a}
.buttons{margin-top:12px}
.work,form,label,.pair,.preview{display:grid;gap:20px;min-width:0;align-content:start}
.work{gap:4vw;align-items:start}
label{gap:7px;font-size:15px;font-weight:600}
input,textarea,select{font:400 16px/1.4 Archivo;padding:10px;border:1px solid #17191a77;border-radius:4px;width:100%;min-width:0;min-height:48px;background:white}
input[type=color]{padding:5px}
.hint{font-size:14px}
.poster{color:white;position:relative;aspect-ratio:1/1.05;isolation:isolate;background:#161516;display:flex;flex-direction:column;justify-content:space-between;padding:6%;overflow:hidden}
.poster img,.poster:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.poster:after{content:'';background:linear-gradient(#0008,transparent 30%,#000c);z-index:-1}
h2{font-size:clamp(39px,6vw,106px);letter-spacing:-.055em;line-height:.94;margin-top:10px;overflow-wrap:anywhere}
small,.band{font:500 clamp(11px,1vw,16px) Mono;text-transform:uppercase;overflow-wrap:anywhere}
@media(min-width:560px){.pair{grid-template-columns:1fr 1fr}}
@media(min-width:840px){.work{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.preview{position:sticky;top:22px}}
@media(hover:hover) and (pointer:fine){a:hover,button:hover{text-decoration:underline;text-underline-offset:4px}}
</style>
