import sherpa_onnx as s,soundfile as sf,numpy as np,json,glob,os,re,sys
from textes import V
os.makedirs('wav',exist_ok=True)
def tts(d,sp):
    p='modeles/'+d;m=glob.glob(p+'/*.onnx')[0]
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=m,tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data',length_scale=sp),num_threads=2)))
T={'fr':tts('vits-piper-fr_FR-siwis-medium',1.2),'ar':tts('vits-piper-ar_JO-kareem-medium',1.0)}
w='modeles/sherpa-onnx-whisper-small/small-'
R={l:s.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language=l,num_threads=2) for l in('fr','ar')}
D={}
for v,B in V.items():
  for l in('fr','ar'):
    for i,b in enumerate(B):
      n=f'{v}-{l}-{i:02d}'
      txt=(b[1] or b[0]) if l=='fr' else b[3]
      a=T[l].generate(txt,sid=0);x=np.array(a.samples);k=np.where(abs(x)>.012)[0];x=x[max(0,k[0]-400):k[-1]+1500]
      sf.write(f'wav/{n}.wav',x,a.sample_rate);D[n]=len(x)/a.sample_rate
      st=R[l].create_stream();st.accept_waveform(a.sample_rate,x);R[l].decode_stream(st);print(n,round(D[n],1),'|',st.result.text.strip())
json.dump(D,open('durees.json','w'))
