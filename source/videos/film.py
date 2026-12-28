import json
from textes import V,E
D=json.load(open('durees.json'));P={}
for v,B in V.items():
  for l in('fr','ar'):
    t=.6;S=[]
    for i,b in enumerate(B):
      d=D[f'{v}-{l}-{i:02d}'];S.append(dict(t=round(t,3),d=round(d,3),x=b[0] if l=='fr' else b[2],i=b[4],s=b[5]));t+=d+1.05
    P[f'{v}-{l}']=dict(S=S,fin=round(t,3),T=round(t+3.6,2),l=l,v=v)
json.dump(P,open('plan.json','w'),ensure_ascii=False)
open('data.js','w').write('const P='+json.dumps(P,ensure_ascii=False)+',E='+json.dumps(E,ensure_ascii=False)+';')
print({k:p['T'] for k,p in P.items()})
