# výřez renderu (nahoře) a dlaždic (dole) kolem bodu: python porovnej_vyrez.py 1,0 winter x y vystup.png
import sys,json,os,math,numpy as np
sys.path.insert(0,'.')
import geo
from PIL import Image
c,v,x,y,out=sys.argv[1:6]; n='c'+c.replace(',','_'); src=(f'build/{n}' if c!='0,0' else 'build')+f'/tiles_{v}'; dst='site/tiles/'+(f'{n}/' if c!='0,0' else '')+v
I=json.load(open(src+'/info.json')); T=I['tile']; L=max(int(a) for a in os.listdir(dst)); TS=2048
h=float(sys.argv[6]) if len(sys.argv)>6 else 0
p=geo.view(float(x),float(y),h); print('view',p,{k:I[k] for k in ('x0','y1','mpp','width','height')})
px=int((p[0]-I['x0'])/I['mpp']); py=int((I['y1']-p[1])/I['mpp']); W,H=1000,560; X,Y=max(0,px-W//2),max(0,py-H//2)
def sl(f,S):
    im=Image.new('RGBA',(W,H))
    for i in range(X//S,(X+W)//S+1):
        for j in range(Y//S,(Y+H)//S+1):
            if os.path.exists(f(i,j)): im.paste(Image.open(f(i,j)).convert('RGBA'),(i*S-X,j*S-Y))
    return im
a=sl(lambda i,j:f'{src}/{i}_{j}.png',T); b=sl(lambda i,j:f'{dst}/{L}/{i}_{j}.webp',TS)
o=Image.new('RGB',(W,2*H+6),(255,0,0)); o.paste(a,(0,0)); o.paste(b,(0,H+6)); o.save(out)
r,q=np.array(a).astype(int),np.array(b).astype(int); m=(r[...,3]>127)&(r[...,1]-r[...,0]<4)&(q[...,1]-q[...,0]>=8)
C={}
for s,t in zip(map(tuple,r[m][:,:3]),map(tuple,q[m][:,:3])): C[s,t]=C.get((s,t),0)+1
print(v,int(m.sum())); [print('  ',k,tuple(map(int,s)),'->',tuple(map(int,t))) for (s,t),k in sorted(C.items(),key=lambda z:-z[1])[:12]]
