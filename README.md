# vikasbudda-website

Static portfolio site, deployed by Vercel on every push to `main`.

## Updating content

1. Edit `js/data.js` (CAD practice cards, certificates, notes, VIX build log, and the drawings, PMI and remastering showcases).
2. Run `python3 tools/prerender.py` (needs `pip install playwright` and `playwright install chromium`).
   It writes the lists into the HTML so search engines, link previews and visitors without JavaScript see them,
   builds one static page per note in `notes/`, and refreshes `sitemap.xml`.
3. Commit and push.

## Showcases that stay hidden until filled

- `drawings`: manufacturing drawing sheets as PNG or JPG, shown in a pan and zoom viewer.
- `pmi`: two renders of one model, with PMI shown and hidden.
- `remaster`: a STEP import and the rebuilt parametric model, compared with a slider.

Put the images under `assets/` and add entries as described at the top of `js/data.js`.
