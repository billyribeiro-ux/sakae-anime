from pathlib import Path
import re,sys
base=Path('/private/tmp/sakae8/spatial')
root=Path('/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness')
ts=base/'lint'
ts.mkdir(exist_ok=True)
mod=ts/'node_modules'
if not mod.exists():mod.symlink_to(root/'node_modules')
for p in sorted((base/'scenes').glob('*/CandidateScene.svelte')):
 s=p.read_text().split('</script>')[0].split('>',1)[1]
 (ts/(p.parent.name+'.ts')).write_text(s)
(ts/'tsconfig.json').write_text('{"compilerOptions":{"noEmit":true,"target":"es2023","skipLibCheck":true,"strict":true,"module":"esnext","moduleResolution":"bundler","types":["svelte"],"noUncheckedSideEffectImports":false},"include":["*.ts"]}')

