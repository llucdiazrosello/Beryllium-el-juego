import numpy as np, cv2
P=[None,((0x8f,0xc2,0x4e),(0x6fa03a,),0xe0c48e,'v'),((0x92,0xa8,0x66),(0,),0xcfc4b0,'v'),((0xcc,0xa4,0x46),(0,),0xdcd0bc,'v'),((0x58,0x74,0x8e),(0,),0x98a4b8,'n'),((0xec,0xae,0x70),(0,),0xf8dcae,'a'),((0x7a,0x34,0x58),(0,),0xb86a80,'c')]
N=2048;H=18;u=N/(2*H)
def fbm(s,o,seed):
    r=np.random.default_rng(seed);a=np.zeros((N,N),np.float32);w=1;t=0
    for i in range(o):
        k=max(2,int(s*2**i));g=cv2.resize(r.random((k,k)).astype(np.float32),(N,N),interpolation=cv2.INTER_CUBIC);a+=g*w;t+=w;w*=.55
    return a/t
for e in range(1,7):
    c=np.array(P[e][0],np.float32);im=np.ones((N,N,3),np.float32)*c;r=np.random.default_rng(e);kind=P[e][3]
    b=fbm(6,5,e);im*=(.8+.4*b)[...,None];m=np.clip((fbm(4,4,e+20)-.5)*6,0,1)[...,None];alt={'v':(1.1,1.02,.7),'n':(.86,.92,1.1),'a':(1.05,.92,.8),'c':(1.25,.8,.95)}[kind];im=im*(1-m*.45)+im*np.array(alt)*m*.45
    L=np.zeros((N,N),np.float32)
    for i in range(26000 if kind!='a' else 5000):
        x,y=r.random(2)*N;a=-1.57+r.normal()*.45;l=r.uniform(5,14);v=float(r.uniform(-1,1));cv2.line(L,(int(x),int(y)),(int(x+np.cos(a)*l),int(y+np.sin(a)*l)),v,1+(i%4==0),cv2.LINE_AA)
    im*=(1+.13*cv2.GaussianBlur(L,(0,0),.6))[...,None]
    yy,xx=np.mgrid[0:N,0:N];ck=((xx//u).astype(int)+(yy//u).astype(int))&1;ck=cv2.GaussianBlur(ck.astype(np.float32),(0,0),1.2);im*=(1+.035*(ck*2-1))[...,None]
    # camino: del centro al borde de delante y cruce
    wob=(fbm(14,3,e+40)-.5)*1.1;X=(xx/u-H-.5)+wob;Z=(yy/u-H)+(fbm(14,3,e+41)-.5)*1.1
    d=np.minimum(np.where(Z>2,np.abs(X),9),np.minimum(np.where(np.abs(X)<16,np.abs(Z-6.4),9),9));pm=np.clip((.95-d)*5,0,1);pm=cv2.GaussianBlur(pm,(0,0),1.5)
    pc=np.array([P[e][2]>>16&255,P[e][2]>>8&255,P[e][2]&255],np.float32);pt=np.ones((N,N,3),np.float32)*pc*(.86+.28*fbm(30,4,e+60))[...,None]
    pe=np.zeros((N,N),np.float32)
    for i in range(5200):
        x=int(r.random()*N);y=int(r.random()*N)
        if pm[y,x]<.8: continue
        q=(int(r.uniform(3,11)),int(r.uniform(3,8)));v=float(r.uniform(-.12,.14));an=r.uniform(0,180);cv2.ellipse(pe,(x+1,y+2),q,an,0,360,-.28,-1,cv2.LINE_AA);cv2.ellipse(pe,(x,y),q,an,0,360,v,-1,cv2.LINE_AA);cv2.ellipse(pe,(x-1,y-1),(max(1,q[0]-3),max(1,q[1]-3)),an,0,360,v+.07,-1,cv2.LINE_AA)
    pt*=(1+pe)[...,None];edge=np.clip(cv2.GaussianBlur(pm,(0,0),7)*4*(1-pm),0,1)[...,None];im*=1-.2*edge;im=im*(1-pm[...,None])+pt*pm[...,None]
    # detalles
    for i in range(900):
        x,y=(r.random(2)*N).astype(int)
        if pm[y,x]>.1: continue
        if kind=='v' and e<4 and i%3==0:
            col=[(255,250,235),(255,214,90),(255,150,170)][i%9//3]
            for k in range(3): cv2.circle(im,(int(x+r.normal()*9),int(y+r.normal()*9)),2,col,-1,cv2.LINE_AA)
        elif kind=='n' and i<0: cv2.ellipse(im,(int(x),int(y)),(int(r.uniform(8,34)),int(r.uniform(5,18))),r.uniform(0,180),0,360,(214,226,244),-1,cv2.LINE_AA)
        elif kind=='a': cv2.ellipse(im,(int(x),int(y)),(int(r.uniform(3,9)),int(r.uniform(2,6))),0,0,360,(200,140,90),-1,cv2.LINE_AA)
        elif kind=='c' and i%2: cv2.circle(im,(int(x),int(y)),2,(255,90,130),-1,cv2.LINE_AA)
        elif e==3: cv2.ellipse(im,(int(x),int(y)),(5,3),r.uniform(0,180),0,360,[(232,120,50),(240,176,60),(196,72,40)][i%3],-1,cv2.LINE_AA)
    if kind=='n':
        s=fbm(9,5,77);sm=np.clip((s-.56)*22,0,1)*(1-pm*.8);sh=np.roll(sm,(5,-4),(0,1));im*=(1-.22*np.clip(sh-sm,0,1))[...,None];im=im*(1-sm[...,None])+np.array((222,232,248),np.float32)*(.93+.1*s[...,None])*sm[...,None]
    im=np.clip(im,0,255).astype(np.uint8);cv2.imwrite(f'modelos/suelo{e}.webp',im[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,80])
