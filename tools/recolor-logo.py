#!/usr/bin/env python3
"""Recolor a transparent RGBA PNG to one flat color, keeping its alpha (no third-party libraries).
usage: recolor-logo.py in.png out.png RRGGBB
Used to make the cream footer logo from the supplied white logo (Bellwether PrimaryLogo.White)."""
import struct, sys, zlib

def read_png(path):
    d = open(path, 'rb').read()
    assert d[:8] == b'\x89PNG\r\n\x1a\n'
    w, h, bd, ct, _, _, il = struct.unpack('>IIBBBBB', d[16:29])
    assert (bd, ct, il) == (8, 6, 0), 'only 8-bit RGBA, non-interlaced'
    idat, i = b'', 8
    while i < len(d):
        n, = struct.unpack('>I', d[i:i+4]); t = d[i+4:i+8]
        if t == b'IDAT': idat += d[i+8:i+8+n]
        i += 12 + n
    raw, bpp, stride = zlib.decompress(idat), 4, 4 * w
    rows, prev, p = [], bytearray(stride), 0
    for _ in range(h):
        f = raw[p]; line = bytearray(raw[p+1:p+1+stride]); p += 1 + stride
        for x in range(stride):
            a = line[x-bpp] if x >= bpp else 0; b = prev[x]; c = prev[x-bpp] if x >= bpp else 0
            if f == 1: line[x] = (line[x] + a) & 255
            elif f == 2: line[x] = (line[x] + b) & 255
            elif f == 3: line[x] = (line[x] + ((a + b) >> 1)) & 255
            elif f == 4:
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                pr = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                line[x] = (line[x] + pr) & 255
        rows.append(line); prev = line
    return w, h, rows

def write_png(path, w, h, rows):
    def chunk(t, b): c = struct.pack('>I', len(b)) + t + b; return c + struct.pack('>I', zlib.crc32(t + b) & 0xffffffff)
    raw = b''.join(b'\x00' + bytes(r) for r in rows)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))

src, dst, hexcolor = sys.argv[1:4]
r, g, b = (int(hexcolor[i:i+2], 16) for i in (0, 2, 4))
w, h, rows = read_png(src)
for row in rows:
    for x in range(0, 4 * w, 4):
        row[x], row[x+1], row[x+2] = r, g, b
write_png(dst, w, h, rows)
print('wrote', dst, w, h)
