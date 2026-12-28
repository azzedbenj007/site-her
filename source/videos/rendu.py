import json,sys,subprocess,os
from playwright.sync_api import sync_playwright as P
D=json.load(open('plan.json'));os.makedirs('seg',exist_ok=True)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    q=b.new_page(viewport={'width':1080,'height':1080},device_scale_factor=2/3)
    for k in sys.argv[1:]:
        F=D[k];q.goto('file:///home/claude/vid/film.html?v='+k);q.evaluate('document.fonts.ready');q.wait_for_timeout(500)
        N=round(F['T']*30);c=[0]+[round((s['t']-.75)*30) for s in F['S'][1:]]+[N];L=[]
        for i,(a,z) in enumerate(zip(c,c[1:])):
            o=f'seg/{k}-{i:02d}.mp4';L.append(o)
            if os.path.exists(o):continue
            e=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','medium','-crf','24','-threads','1',o+'.tmp.mp4'],stdin=subprocess.PIPE)
            for f in range(a,z):q.evaluate(f'seek({f/30})');e.stdin.write(q.screenshot(type='jpeg',quality=92))
            e.stdin.close();assert e.wait()==0;os.rename(o+'.tmp.mp4',o)
        open(f'{k}.txt','w').write(''.join(f"file '{o}'\n" for o in L))
        A=[];fl=''
        for i,s in enumerate(F['S']):A+=['-i',f'wav/{k}-{i:02d}.wav'];fl+=f"[{i+1}:a]adelay={round(s['t']*1000)}:all=1[a{i}];"
        n=len(F['S']);fl+=''.join(f'[a{i}]' for i in range(n))+f"amix={n}:normalize=0,loudnorm=I=-16:TP=-1.5,aresample=44100,apad,atrim=0:{F['T']}[o]"
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-i',f'{k}.txt',*A,'-filter_complex',fl,'-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','64k','-ac','1','-movflags','+faststart','-t',str(F['T']),f'{k}.mp4'],check=True);print('ok',k,flush=True)
