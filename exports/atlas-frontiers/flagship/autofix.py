import json,os,pathlib,subprocess
root=pathlib.Path('audit/flagship')
result={}
for f in pathlib.Path('src/flagship').glob('*.svelte'):
 req={'jsonrpc':'2.0','method':'tools/call','id':1,'params':{'name':'svelte-autofixer','arguments':{'code':f.read_text(),'desired_svelte_version':'5.60.2','filename':f.name}}}
 r=subprocess.run([os.environ['SVELTE_MCP']],input=json.dumps(req)+'\n',text=True,capture_output=True,check=True)
 m=json.loads(r.stdout)['result']
 result[f.name]=m.get('structuredContent') or json.loads(m['content'][0]['text'])
 print(f.name,result[f.name].get('issues'),flush=True)
(root/'autofixer.json').write_text(json.dumps(result,indent=2))
assert all(not v.get('issues') for v in result.values())
