#!/usr/bin/env python3
"""Build the hidden /dev/ test copy of the app.

Usage (from anywhere):
    python3 tools/mkdev.py <source_dir> <main_checkout_dir>

<source_dir>        a checkout of the `dev` branch (index.html + travel.js are read from here)
<main_checkout_dir> a checkout (or worktree) of `main`; the result is written to its dev/ folder

The test copy differs from production only in: its own localStorage key (angli.dev1),
DEVBUILD=true (extra admin/dev tools), ../ asset paths, its own service worker dev/sw.js (cache 'echo-dev-v…'), noindex, and a red "גרסת בדיקה" badge.
"""
import os, shutil, sys

src, dst = (sys.argv[1:3] + ['.', '.'])[:2]
s = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
R = [
    ("KEY='angli.v1'", "KEY='angli.dev1'", 1),
    ("const DEVBUILD=false;", "const DEVBUILD=true;", 1),
    ('href="icons/', 'href="../icons/', 2),
    ('href="manifest.webmanifest"', 'href="../manifest.webmanifest"', 1),
    ('href="privacy.html"', 'href="../privacy.html"', 1),
    ("<title>אקו – לומדים אנגלית</title>", '<title>אקו – גרסת בדיקה</title>\n<meta name="robots" content="noindex">', 1),
    ("<body>", '<body>\n<div style="position:fixed;bottom:6px;left:6px;z-index:50;background:#e5484d;color:#fff;font:700 12px system-ui;padding:3px 8px;border-radius:8px;pointer-events:none">גרסת בדיקה</div>', 1),
]
for a, b, n in R:
    c = s.count(a)
    assert c == n, f"expected {n}x {a!r}, found {c} - update tools/mkdev.py"
    s = s.replace(a, b)
os.makedirs(os.path.join(dst, 'dev'), exist_ok=True)
open(os.path.join(dst, 'dev', 'index.html'), 'w', encoding='utf-8').write(s)
for f in ('travel.js', 'quest.js', 'rest.js'):
    shutil.copy(os.path.join(src, f), os.path.join(dst, 'dev', f))
for d in ('img', 'video'):
    if os.path.isdir(os.path.join(src, d)):
        t = os.path.join(dst, 'dev', d)
        if os.path.isdir(t):
            shutil.rmtree(t)
        shutil.copytree(os.path.join(src, d), t)
adst = os.path.join(dst, 'dev', 'audio')
if os.path.isdir(adst):
    shutil.rmtree(adst)
shutil.copytree(os.path.join(src, 'audio'), adst)
# its own service worker (scope /dev/) with its own cache names, so it never touches production's cache
w = open(os.path.join(src, 'sw.js'), encoding='utf-8').read()
for a, b in (("const CACHE = 'echo-v", "const CACHE = 'echo-dev-v"), ("const PFX = 'echo-v'", "const PFX = 'echo-dev-v'"),
             ("'./manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/badge-96.png'",
              "'../manifest.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/apple-touch-icon.png', '../icons/badge-96.png'"),
             ("icon: 'icons/icon-192.png'", "icon: '../icons/icon-192.png'"), ("badge: 'icons/badge-96.png'", "badge: '../icons/badge-96.png'")):
    assert w.count(a) == 1, f"sw.js changed - update tools/mkdev.py ({a!r})"
    w = w.replace(a, b)
open(os.path.join(dst, 'dev', 'sw.js'), 'w', encoding='utf-8').write(w)
print('dev/ test copy written to', os.path.join(dst, 'dev'))
