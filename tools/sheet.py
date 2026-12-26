# 그림 모아 보기: python tools/sheet.py 나올파일 id...
import sys, os
from PIL import Image
R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','img')
ids=sys.argv[2:]; c=min(5,len(ids)); s=300
S=Image.new('RGB',(c*s,-(-len(ids)//c)*s),(190,206,198))
for i,n in enumerate(ids):
    im=Image.open(os.path.join(R,n+'.webp')).convert('RGBA'); im.thumbnail((s-8,s-8))
    S.paste(im,(i%c*s+4,i//c*s+4),im)
S.save(sys.argv[1])
