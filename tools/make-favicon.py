#!/usr/bin/env python3
"""Cut the gold ram out of the full-colour Bellwether logo and write square icons (no library; sizes made with macOS sips).
usage: python3 tools/make-favicon.py   -> assets/img/icon-ram.png (transparent, square), apple-touch-icon.png (cream, 180)"""
src=open(__file__.replace('make-favicon.py','recolor-logo.py')).read().split("src, dst, hexcolor")[0]
exec(src)
w,h,rows=read_png('assets/img/bellwether-logo.png')
def gold(r,g,b,a): return a>60 and r>140 and g>110 and b<150 and r-b>35
pts=[(x//4,y) for y in range(150,h) for x in range(0,4*w,4) if gold(*rows[y][x:x+4])]
x0=min(p[0] for p in pts); x1=max(p[0] for p in pts); y0=min(p[1] for p in pts); y1=max(p[1] for p in pts)
side=max(x1-x0,y1-y0)+1; pad=side//8; S=side+2*pad
ox=(x0+x1)//2-S//2; oy=(y0+y1)//2-S//2
def make(bg):
    out=[]
    for y in range(S):
        line=bytearray(4*S)
        for x in range(S):
            sx,sy=ox+x,oy+y
            px=(0,0,0,0)
            if 0<=sx<w and 0<=sy<h:
                r_,g_,b_,a_=rows[sy][4*sx:4*sx+4]
                if a_>0 and r_-b_>20 and r_>g_>b_: px=(r_,g_,b_,a_)   # gold only; drops the gray letters touching the ram
            if bg:
                a=px[3]/255; px=tuple(int(px[i]*a+bg[i]*(1-a)) for i in range(3))+(255,)
            line[4*x:4*x+4]=bytes(px)
        out.append(line)
    return out
write_png('assets/img/icon-ram.png',S,S,make(None))
write_png('assets/img/apple-touch-icon-src.png',S,S,make((0xFF,0xF8,0xEB)))
print(S,(x0,y0,x1,y1))
