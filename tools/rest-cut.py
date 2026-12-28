import json,cv2,numpy as np,sys,os
from PIL import Image
U='/mnt/user-data/uploads/';R='/home/claude/echoenglish/'
F={'sF':'6dfea55e','sE':'c1f87ea2','sB':'f90f2d09','sC':'8d916238','sD':'ff926202','sA':'8f79d2d8','s0':'3fc0a863'}
d=json.load(open(R+'tools/rest-sheets.json'))
out=R+'img/rest/';os.makedirs(out,exist_ok=True)
def cut(cell,keep=None,fill=False):
    h,w=cell.shape[:2]
    mn=cell.min(2).astype(int);mx=cell.max(2).astype(int)
    white=((mn>228)&(mx-mn<22)).astype(np.uint8)
    ff=white.copy();mask=np.zeros((h+2,w+2),np.uint8)
    bg=np.zeros((h,w),np.uint8)
    for x in range(w):
        for y in (0,h-1):
            if white[y,x] and not bg[y,x]:
                m=np.zeros((h+2,w+2),np.uint8);cv2.floodFill(ff,m,(x,y),2);
    for y in range(h):
        for x in (0,w-1):
            if ff[y,x]==1: cv2.floodFill(ff,np.zeros((h+2,w+2),np.uint8),(x,y),2)
    bg=(ff==2)
    fg=(~bg).astype(np.uint8)
    if fill:
        P=30;pf=cv2.copyMakeBorder(fg*255,P,P,P,P,cv2.BORDER_CONSTANT,0)
        cl=cv2.morphologyEx(pf,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)))
        inv=(cl==0).astype(np.uint8);m=np.zeros((inv.shape[0]+2,inv.shape[1]+2),np.uint8);cv2.floodFill(inv,m,(0,0),2)
        fg=np.where(inv[P:-P,P:-P]==2,0,1).astype(np.uint8)|fg
    # enclosed big white holes -> bg too (only very pure white, big)
    n,lab,st,_=cv2.connectedComponentsWithStats(fg,8)
    areas=st[1:,4];big=areas.max()
    comps=sorted(range(1,n),key=lambda i:-st[i,4])
    if keep is not None: sel=[comps[keep]]
    else:
        sel=[i for i in comps if st[i,4]>=big*0.012]
        sel=[i for i in sel if not(st[i,4]<big*0.5 and (st[i,0]==0 or st[i,1]==0 or st[i,0]+st[i,2]>=w or st[i,1]+st[i,3]>=h))]
    fg=np.isin(lab,sel).astype(np.uint8)*255
    fg=cv2.erode(fg,np.ones((3,3),np.uint8))
    a=cv2.GaussianBlur(fg,(0,0),0.9).astype(float)
    # soften whitish edge pixels
    near=cv2.dilate(255-fg,np.ones((7,7),np.uint8))>0
    lum=cell.mean(2)
    soft=np.clip((255-lum)/40*255,0,255)
    a=np.where(near&(fg>0),np.minimum(a,np.maximum(soft,a*0.35)),a)
    rgba=np.dstack([cell,a.astype(np.uint8)])
    ys,xs=np.where(a>8);y0,y1,x0,x1=max(ys.min()-6,0),min(ys.max()+7,h),max(xs.min()-6,0),min(xs.max()+7,w)
    im=Image.fromarray(rgba[y0:y1,x0:x1],'RGBA')
    s=300/max(im.size)
    if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    return im
names={}
for k,f in F.items():
    img=np.array(Image.open(U+f+'-image.png').convert('RGB'))
    cols,rows=d[k].get('grid',[4,4]);H,W=img.shape[:2]
    for idx,word in enumerate(d[k]['cells']):
        r,c=divmod(idx,cols)
        cell=img[r*H//rows:(r+1)*H//rows,c*W//cols:(c+1)*W//cols].copy()
        fn=word.replace(' ','-')
        cut(cell,fill=word in('plate','chef')).save(out+fn+'.webp',quality=88)
        names[fn]=1
Image.open(U+'91867b06-image.png').convert('RGB').save(out+'kitchen-bg.webp',quality=84)
print(len(names))
