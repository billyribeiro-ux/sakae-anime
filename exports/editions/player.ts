import {defineConfig} from 'vite-plus'
export default defineConfig({publicDir:false,build:{
 outDir:'audit/player',
 lib:{entry:'src/lib/player.ts',name:'Edition',formats:['iife'],fileName:()=>'player.js'},minify:true
}})
