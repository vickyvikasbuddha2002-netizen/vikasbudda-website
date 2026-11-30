#!/usr/bin/env python3
"""Writes the data-driven lists into the HTML so crawlers, link previews and no-JS visitors
see real content, and builds a static page for every note in notes/.
Run after editing js/data.js:  python3 tools/prerender.py   (needs: pip install playwright)"""
import functools, html, http.server, json, os, re, socketserver, threading, sys
from datetime import date
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://buddavikasportfolio.com'
os.chdir(ROOT)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/'

def fill(path, parts):
    s = open(path, encoding='utf-8').read()
    for name, markup in parts.items():
        pat = re.compile(r'(<!--pre:' + re.escape(name) + r'-->)(.*?)(<!--/pre-->)', re.S)
        if not pat.search(s): sys.exit(f'{path}: marker pre:{name} not found')
        s = pat.sub(lambda m: m.group(1) + markup + m.group(3), s, count=1)
    open(path, 'w', encoding='utf-8').write(s)

def rel(s, up='../'):
    """prefix relative URLs so a page works one folder down"""
    return re.sub(r'(\s(?:href|src)=")(?!https?:|mailto:|tel:|#|/|data:|\.\./)([^"]+)"', lambda m: m.group(1) + up + m.group(2) + '"', s)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    pg = b.new_page()
    pg.route(re.compile(r'https://(fonts|cdn)\.'), lambda r: r.abort())
    pg.goto(BASE + 'index.html'); pg.wait_for_function('window.VB')
    get = lambda n: pg.evaluate('n => VB.html(n)', n)
    data = pg.evaluate('({drawings:(DATA.drawings||[]).length,pmi:(DATA.pmi||[]).length,remaster:(DATA.remaster||[]).length})')
    fill('index.html', {'practice': get('practice'), 'certs': get('certs'), 'notes': get('notes'),
                        'sheetlist': get('sheetlist'), 'pmilist': get('pmilist'), 'remlist': get('remlist')})
    s = open('index.html', encoding='utf-8').read()
    for sec, n in data.items():   # sections with content are shown without JS too
        s = re.sub(r'(<section class="sec slot" id="' + sec + r'"[^>]*?)( hidden)?>', lambda m: m.group(1) + ('' if n else ' hidden') + '>', s, count=1)
    open('index.html', 'w', encoding='utf-8').write(s)
    fill('notes.html', {'notesall': get('notesAll')})
    fill('vix.html', {'log': get('log')})

    # one static page per note, from the note.html template
    tpl = open('note.html', encoding='utf-8').read()
    notes = pg.evaluate('VB.notes.map(n => ({id: n.id, title: n.title, summary: n.summary, topic: n.topic, createdAt: n.createdAt, url: VB.noteURL(n)}))')
    os.makedirs('notes', exist_ok=True)
    keep = set()
    for n in notes:
        pg.goto(BASE + 'note.html?prerender=' + n['id'] + '#' + n['id']); pg.wait_for_function('document.querySelector("#note h1").textContent.length > 0')
        art = pg.evaluate('(() => { const a = document.querySelector("#note").cloneNode(true); a.setAttribute("data-static", ""); a.querySelectorAll("[data-r]").forEach(e => e.classList.remove("in")); return a.outerHTML; })()')
        t = html.escape(n['title']); d = html.escape(n['summary']); url = SITE + '/' + n['url']
        page = re.sub(r'<article class="article" id="note">.*?</article>', lambda m: art, tpl, count=1, flags=re.S)
        page = re.sub(r'<title>.*?</title>', f'<title>{t} | Vikas Budda</title>', page, count=1, flags=re.S)
        page = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">', page, count=1)
        meta = (f'<link rel="canonical" href="{url}">\n<meta property="og:type" content="article">\n<meta property="og:title" content="{t}">\n'
                f'<meta property="og:description" content="{d}">\n<meta property="og:url" content="{url}">\n<meta property="article:published_time" content="{n["createdAt"]}">\n'
                f'<meta property="og:image" content="{SITE}/assets/og.png">\n<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n')
        page = re.sub(r'<meta property="og:[^>]*>|<meta name="twitter:[^>]*>|<link rel="canonical"[^>]*>', '', page)
        page = re.sub(r'\n\s*\n', '\n', page)
        page = page.replace('</head>', meta + '</head>', 1)
        page = page.replace('<script src="js/figures.js"></script>\n', '').replace('<meta name="robots" content="noindex">\n', '')
        page = page.replace("<html lang=\"en\">", '<html lang="en" data-root="../">', 1)
        page = rel(page)
        fn = n['url']; keep.add(os.path.basename(fn))
        open(fn, 'w', encoding='utf-8').write(page)
    for f in os.listdir('notes'):
        if f.endswith('.html') and f not in keep: os.remove(os.path.join('notes', f))
    b.close()

# sitemap
urls = ['', 'vix.html', 'notes.html'] + [n['url'] for n in notes]
today = date.today().isoformat()
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{SITE}/{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n'
open('sitemap.xml', 'w').write(sm)
srv.shutdown()
print(f'prerendered index, notes, vix and {len(notes)} note pages')
