import {defineConfig} from 'vite-plus'
const group=process.env.DIVISION||'interactive'
export default defineConfig({publicDir:false,build:{
 outDir:'audit/lib/'+group,
 lib:{entry:'src/lib/'+group+'/index.ts',name:'Studio',formats:['iife'],fileName:()=>'draw.js'},
 minify:true
}})
