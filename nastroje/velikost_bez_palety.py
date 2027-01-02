import sys,json,os,io,time,numpy as np
from PIL import Image
c,v,i,j=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); n='' if c=='0,0' else 'c'+c.replace(',','_')+'/'
src=f'build/{n}tiles_{v}'; T=json.load(open(src+'/info.json'))['tile']; im=Image.new('RGBA',(2048,2048))
for a in range(i*2048//T,(i*2048+2047)//T+1):
  for b in range(j*2048//T,(j*2048+2047)//T+1):
    f=f'{src}/{a}_{b}.png'
    if os.path.exists(f): im.paste(Image.open(f).convert('RGBA'),(a*T-i*2048,b*T-j*2048))
A=np.array(im); A[...,3]=np.where(A[...,3]>127,255,0); A[A[...,3]==0]=0
def vel(X):
    o=io.BytesIO(); t=time.time(); Image.fromarray(X).save(o,'WEBP',lossless=True,quality=50,method=4); return len(o.getvalue()),time.time()-t
cur=os.path.getsize(f'site/tiles/{n}{v}/15/{i}_{j}.webp'); full,t=vel(A)
u=len(np.unique(A.reshape(-1,4),axis=0)); R=[]
for k in (2,4):   # zaokrouhlení složek na násobky k (chyba nejvýš k/2)
    B=A.copy(); B[...,:3]=np.minimum(255,(A[...,:3].astype(int)+k//2)//k*k); s,_=vel(B); R.append(f'krok {k}: {s/cur:.2f}x')
print(c,v,i,j,'barev',u,'dnes %d kB'%(cur//1000),'bez palety %.2fx (%.1fs)'%(full/cur,t),*R,flush=True)
