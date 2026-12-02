#!/usr/bin/env python3
"""Make the footer variant of the Maximum Farming logo: gray/dark text -> cream #FFF8EB, red mark kept. Transparent, no library.
usage: python3 tools/mf-cream-variant.py   (reads/writes assets/img)"""
src=open(__file__.replace('mf-cream-variant.py','recolor-logo.py')).read().split("src, dst, hexcolor")[0]
exec(src)
w,h,rows=read_png('assets/img/maximum-farming-logo.png')
for row in rows:
    for x in range(0,4*w,4):
        r,g,b,a=row[x:x+4]
        if a and max(r,g,b)-min(r,g,b)<40: row[x],row[x+1],row[x+2]=0xFF,0xF8,0xEB
write_png('assets/img/maximum-farming-logo-cream.png',w,h,rows)
