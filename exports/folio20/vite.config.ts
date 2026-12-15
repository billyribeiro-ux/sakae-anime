import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { enhancedImages } from '@sveltejs/enhanced-img'
import { defineConfig } from 'vite-plus'
export default defineConfig({
 plugins:[enhancedImages(),sveltekit({adapter:adapter({pages:'edition',assets:'edition',fallback:'200.html',strict:false})})],
 build:{chunkSizeWarningLimit:1400},
 fmt:{ignorePatterns:['static/**','build/**','src/lib/**/works.json','harness-link/**','records/**','proof/**']},
 lint:{ignorePatterns:['static/**','build/**','harness-link/**','records/**','proof/**']},
})
