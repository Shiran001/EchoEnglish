"""Cut a white-background illustration sheet into transparent item images.
Items are found on the whole sheet (so nothing is clipped at cell edges), grouped by proximity,
and matched to grid cells by centre. Alpha: solid inside the drawing, 'colour-to-alpha' against
white outside it, so edges and drop shadows fade smoothly instead of leaving grey halos."""
import cv2,numpy as np,sys,json
from PIL import Image
WHITE={'glass','plate','chef','full','bowl','napkin','receipt','whipped cream','tahini','tip','mug','espresso','sauce','dish','enjoy','soup','omelette','mayonnaise'}
def items(path,cols,rows,names,outdir,maxside=360,report=None):
    im=np.array(Image.open(path).convert('RGB'));H,W=im.shape[:2]
    f=im.astype(np.int16);mn=f.min(2);mx=f.max(2);sat=mx-mn
    # clearly drawn pixels: coloured, or darker than paper shadow
    ink=((sat>28)|(mn<175)).astype(np.uint8)
    ink=cv2.morphologyEx(ink,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
    # group strokes of one item
    grp=cv2.dilate(ink,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
    n,lab,st,cen=cv2.connectedComponentsWithStats(grp,8)
    cells={}
    for i in range(1,n):
        if st[i,4]<60:continue
        cx,cy=cen[i];c=int(cx//(W/cols));r=int(cy//(H/rows));k=r*cols+c
        cells.setdefault(k,[]).append(i)
    out={}
    for k,name in enumerate(names):
        if name is None or k not in cells: 
            if name: print('MISSING',name)
            continue
        cs=sorted(cells[k],key=lambda i:-st[i,4]);m=cs[0]
        def gap(i):
            ax0,ay0,ax1,ay1=st[m,0],st[m,1],st[m,0]+st[m,2],st[m,1]+st[m,3]
            bx0,by0,bx1,by1=st[i,0],st[i,1],st[i,0]+st[i,2],st[i,1]+st[i,3]
            return max(ax0-bx1,bx0-ax1,ay0-by1,by0-ay1,0)
        cells[k]=[i for i in cs if i==m or st[i,4]>=st[m,4]*.08 or gap(i)<28]
        reg=np.isin(lab,cells[k])
        x0,y0=st[cells[k],0].min(),st[cells[k],1].min();x1=max(st[i,0]+st[i,2] for i in cells[k]);y1=max(st[i,1]+st[i,3] for i in cells[k])
        if (x1-x0)>W/cols*1.25 or (y1-y0)>H/rows*1.25:print('WIDE',name,x1-x0,y1-y0)
        core=(ink.astype(bool)&reg).astype(np.uint8)*255
        # close gaps and fill enclosed white (plates, cream, hats)
        cl=cv2.morphologyEx(core,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
        P=20;pf=cv2.copyMakeBorder(cl,P,P,P,P,cv2.BORDER_CONSTANT,0);ff=pf.copy();cv2.floodFill(ff,None,(0,0),128)
        solid=(ff[P:-P,P:-P]!=128)
        if name in WHITE:
            lt=(((mn<238)|(sat>12))&cv2.dilate(reg.astype(np.uint8),np.ones((15,15),np.uint8)).astype(bool)).astype(np.uint8)*255
            lt=cv2.morphologyEx(lt,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(21,21)))
            pf=cv2.copyMakeBorder(lt,P,P,P,P,cv2.BORDER_CONSTANT,0);ff=pf.copy();cv2.floodFill(ff,None,(0,0),128)
            solid|=cv2.erode((ff[P:-P,P:-P]!=128).astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool)
            if name in ('plate','tip','chef','glass'):
                src=lt.copy() if name in ('plate','tip') else ((((mn<248)|(sat>12))&cv2.dilate(reg.astype(np.uint8),np.ones((15,15),np.uint8)).astype(bool)).astype(np.uint8)*255)
                if name=='chef':src[sat>30]=0
                n2,l2,s2,_=cv2.connectedComponentsWithStats(src,8);big=1+int(np.argmax(s2[1:,4]))
                pts=cv2.findNonZero(src if name in ('plate','glass') else (l2==big).astype(np.uint8));hull=cv2.convexHull(pts)
                hm=np.zeros_like(src);cv2.fillConvexPoly(hm,hull,255)
                solid|=cv2.erode(hm,np.ones((3,3) if name=='chef' else (7,7),np.uint8)).astype(bool)
        solid=cv2.erode(solid.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
        # colour-to-alpha against white for everything else in this item's area
        fl=im.astype(np.float32)
        a=np.clip((255-fl.min(2))/255*1.6,0,1)   # light grey shadow -> faint, edges -> smooth
        near=cv2.dilate(reg.astype(np.uint8),np.ones((9,9),np.uint8)).astype(bool)
        a=np.where(solid,1.0,np.where(near,a,0))
        sm=cv2.GaussianBlur(solid.astype(np.float32),(0,0),1.0)
        a=np.maximum(a,sm)
        # un-mix white from the semi-transparent pixels
        aa=np.maximum(a,1e-3)[...,None]
        rgb=np.clip((fl-(1-aa)*255)/aa,0,255)
        rgb=np.where((a>=.999)[...,None],fl,rgb)
        A8=(a*255).astype(np.uint8);A8[A8<6]=0
        ys,xs=np.where(A8>0);pad=8
        X0,X1,Y0,Y1=max(xs.min()-pad,0),min(xs.max()+pad+1,W),max(ys.min()-pad,0),min(ys.max()+pad+1,H)
        rgba=np.dstack([rgb.astype(np.uint8),A8])[Y0:Y1,X0:X1]
        img=Image.fromarray(rgba,'RGBA');s=maxside/max(img.size)
        if s<1:img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
        img.save(f'{outdir}/{name.replace(" ","-")}.webp',quality=90);out[name]=img.size
    return out

def cut_hull(path,cols,rows,idx,outfile,thr=250,pad=60):
    """For pale, round items (plate, glass): the item nearest the cell centre, searched with a margin
    around the cell so nothing is clipped, filled solid inside its outline (convex hull of every pixel
    darker than `thr`), with only the shadow outside faded to transparent.
    Used Dec 29 2026: plate = s0 cell 5, glass = sA cell 4."""
    im=np.array(Image.open(path).convert('RGB'));H,W=im.shape[:2]
    r,c=divmod(idx,cols);y0,y1,x0,x1=max(r*H//rows-pad,0),min((r+1)*H//rows+pad,H),max(c*W//cols-pad,0),min((c+1)*W//cols+pad,W)
    cell=im[y0:y1,x0:x1].astype(np.float32);mn=cell.min(2)
    m=cv2.morphologyEx((mn<thr).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,l,st,cen=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((9,9),np.uint8)),8)
    cy,cx=(y1-y0)/2,(x1-x0)/2
    big=min([i for i in range(1,n) if st[i,4]>2000],key=lambda i:(cen[i][0]-cx)**2+(cen[i][1]-cy)**2);m=m*(l==big)
    hm=np.zeros(m.shape,np.uint8);cv2.fillConvexPoly(hm,cv2.convexHull(cv2.findNonZero(m)),255)
    soft=cv2.GaussianBlur(hm.astype(np.float32)/255,(0,0),1.2)
    a=np.maximum(np.clip((255-mn)/255*1.6,0,1)*(cv2.dilate(hm,np.ones((25,25),np.uint8))>0),soft)
    aa=np.maximum(a,1e-3)[...,None];rgb=np.where((soft>=.99)[...,None],cell,np.clip((cell-(1-aa)*255)/aa,0,255))
    A8=(a*255).astype(np.uint8);A8[A8<6]=0
    ys,xs=np.where(A8>0);p=8
    img=Image.fromarray(np.dstack([rgb.astype(np.uint8),A8])[max(ys.min()-p,0):ys.max()+p+1,max(xs.min()-p,0):xs.max()+p+1],'RGBA')
    s=360/max(img.size)
    if s<1:img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
    img.save(outfile,quality=90)

def cut_solid(path,cols,rows,idx,outfile,thr=250,pad=60,close=15):
    """Pale-edged items: everything darker than `thr` (or slightly coloured) that belongs to the item
    nearest the cell centre is kept solid (gaps closed, holes filled); only pure-white paper fades out."""
    im=np.array(Image.open(path).convert('RGB'));H,W=im.shape[:2]
    r,c=divmod(idx,cols);y0,y1,x0,x1=max(r*H//rows-pad,0),min((r+1)*H//rows+pad,H),max(c*W//cols-pad,0),min((c+1)*W//cols+pad,W)
    cell=im[y0:y1,x0:x1].astype(np.float32);mn=cell.min(2);sat=cell.max(2)-mn
    m=((mn<thr)|(sat>10)).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
    n,l,st,cen=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((7,7),np.uint8)),8)
    cy,cx=(y1-y0)/2,(x1-x0)/2
    cand=[i for i in range(1,n) if st[i,4]>1500]
    main=min(cand,key=lambda i:(cen[i][0]-cx)**2+(cen[i][1]-cy)**2)
    keep=[main]+[i for i in cand if i!=main and abs(cen[i][0]-cen[main][0])<(W/cols)*.45 and abs(cen[i][1]-cen[main][1])<(H/rows)*.45]
    m=(m*np.isin(l,keep)).astype(np.uint8)*255
    cl=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(close,close)))
    P=10;pf=cv2.copyMakeBorder(cl,P,P,P,P,cv2.BORDER_CONSTANT,0);ff=pf.copy();cv2.floodFill(ff,None,(0,0),128)
    filled=(ff[P:-P,P:-P]!=128)
    # holes inside the outline that are bare white paper (e.g. inside a cup handle) stay see-through
    holes=(filled&(cl==0)).astype(np.uint8);hn,hl=cv2.connectedComponents(holes,8)
    for h in range(1,hn):
        hm=hl==h
        if mn[hm].mean()>248.5 and hm.sum()>30: filled[hm]=False
    solid=filled.astype(np.uint8)*255
    soft=cv2.GaussianBlur(solid.astype(np.float32)/255,(0,0),1.0)
    a=soft
    A8=(np.clip(a,0,1)*255).astype(np.uint8);A8[A8<6]=0
    ys,xs=np.where(A8>0);p=6
    rgba=np.dstack([cell.astype(np.uint8),A8])[max(ys.min()-p,0):ys.max()+p+1,max(xs.min()-p,0):xs.max()+p+1]
    img=Image.fromarray(rgba,'RGBA');s=360/max(img.size)
    if s<1:img=img.resize((round(img.width*s),round(img.height*s)),Image.LANCZOS)
    img.save(outfile,quality=90)

if __name__=='__main__':
    # usage: python3 tools/rest-cut.py <sheet image> <sheet key in tools/rest-sheets.json>
    # Since Dec 30 2026 every item is cut with cut_solid (whole item, pale rims kept, only bare paper removed).
    import os,sys,json
    here=os.path.dirname(os.path.abspath(__file__));d=json.load(open(os.path.join(here,'rest-sheets.json')))
    path,key=sys.argv[1],sys.argv[2];cols,rows=d[key].get('grid',[4,4])
    for i,c in enumerate(d[key]['cells']):
        if not c.startswith('-'):cut_solid(path,cols,rows,i,os.path.join(here,'..','img','rest',c.replace(' ','-')+'.webp'))
