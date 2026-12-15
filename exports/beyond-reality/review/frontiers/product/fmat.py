from fix import *
import re,json
fix(7,1303,'main{background:#293552;--paper:#1a2943;--ink:#f8f4ed;--key:#a0dcfa;--on:#151b28}figure{border-radius:48px;border:7px double #f4edda}h1{font-size:clamp(64px,8vw,112px);font-style:italic}',[('fill="#202947"','fill="#192043"'),('stroke="#434e7c" stroke-width="82"','stroke="#d6d8eb" stroke-width="40" stroke-dasharray="6 22"')])
fix(7,1305,'main{background:#261979;--ink:#fcf4e6;--paper:#3325b7;--key:#fcce4e;--on:#191426}figure{border-radius:48% 48% 12px 12px}h1{font-size:clamp(46px,7vw,85px)}@media(max-width:899px){article{grid-template-areas:"f" "h" "a"}}',[('fill="#3921c7"','fill="#dc4826"'),('#543af5','#2c1d32')])
fig=Path('scenes/SFT-07-O1418/CandidateScene.svelte')
raw=re.search('const seed=(.*);',fig.read_text())[1]
arr=json.loads(raw)
for dot,y in zip(arr,[195,337,143,81,199,409,344,152]):dot['y']=y
fix(7,1418,'',[(raw,json.dumps(arr,separators=(',',':')))])
fix(7,1417,'@media(min-width:940px){article{grid-template-columns:1.4fr 1fr;grid-template-areas:"f h" "f a"}aside{display:grid}}')
