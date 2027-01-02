# které barvy renderu paleta otočila do zelena (raw r>=g, dlaždice g>r): python nastroje/barvy_kontrola.py 1,0 summer
import sys,json,math,glob,os,numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
c,v=sys.argv[1:3]; n='c'+c.replace(',','_'); src=(f'build/{n}' if c!='0,0' else 'build')+f'/tiles_{v}'; dst='site/tiles/'+(f'{n}/' if c!='0,0' else '')+v
I=json.load(open(src+'/info.json')); T=I['tile']; L=max(int(x) for x in os.listdir(dst)); TS=2048; C={}; tot=0
for i in range(0,math.ceil(I['width']/TS)):
  for j in range(0,math.ceil(I['height']/TS)):
    q=np.array(Image.open(f'{dst}/{L}/{i}_{j}.webp').convert('RGBA')); h,w=q.shape[:2]; raw=Image.new('RGBA',(w,h))
    for a in range(i*TS//T,(i*TS+w-1)//T+1):
      for b in range(j*TS//T,(j*TS+h-1)//T+1):
        f=f'{src}/{a}_{b}.png'
        if os.path.exists(f): raw.paste(Image.open(f).convert('RGBA'),(a*T-i*TS,b*T-j*TS))
    r=np.array(raw).astype(int); qq=q.astype(int); m=(r[...,3]>127)&(r[...,0]>=r[...,1])&(r[...,1]>r[...,2]+25)&(qq[...,1]>qq[...,0]+12)
    tot+=m.sum(); k=(r[...,0][m]<<16)|(r[...,1][m]<<8)|r[...,2][m]; kq=(qq[...,0][m]<<16)|(qq[...,1][m]<<8)|qq[...,2][m]
    for x,y in zip(*np.unique(np.stack([k,kq]),axis=1,return_counts=True)) if False else []: pass
    u,cnt=np.unique(k.astype(np.int64)*(1<<24)+kq,return_counts=True)
    for x,y in zip(u.tolist(),cnt.tolist()): C[x]=C.get(x,0)+y
h=lambda x:((x>>16)&255,(x>>8)&255,x&255)
print(c,v,'pixelů otočených do zelena',int(tot)); [print('  ',y,h(x>>24),'->',h(x&0xffffff)) for x,y in sorted(C.items(),key=lambda t:-t[1])[:12]]
