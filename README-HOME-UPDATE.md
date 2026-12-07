# Sekhar Portfolio — Phase 01: Cinematic Home

This update replaces only the Home section with a reference-inspired animated landing. The original Flask application and content in the About, Skills, Experience, Projects, Certificates, Education, Knowledge, Mentoring and Contact sections are retained. The viewport and mobile menu behavior have also been corrected.

## Run locally (Windows)

```powershell
py -m pip install -r requirements.txt
py app.py
```

Open http://127.0.0.1:5000/ in your browser. If `py` is unavailable, use `python` instead. On the first visit in a tab, the introduction plays for approximately 5.5 seconds. Use Skip Intro or Replay Intro to control it. The original audio introduction is available through the new Play voice intro button. The former illustrated AI character is no longer displayed in the Home section.

The hero uses CSS/SVG and vanilla JavaScript (no animation dependencies). The portrait uses the existing transparent profile asset, cropped and optimized as WebP. Anton and Caveat are optional Google Fonts; system font fallbacks work offline. No background video or autoplay audio is required.

## Verification

The Jinja template was rendered with local asset paths and tested in Chromium with inlined local assets at 1440×900 and 390×844. The portrait loaded, skip/replay worked, mobile navigation opened/closed, and there were no uncaught browser JavaScript errors or horizontal overflow in these tests. External fonts were intentionally unavailable in the test. Flask itself and the live Vercel deployment were not run in this environment.

## V5 — Reference-style illuminated lettering
- PORTFOLIO keeps the V4 spaced vector letter artwork.
- A shared 2.85-second linear SVG-mask sweep drives the soft fill reveal and the moving orange/white contour glow.
- Permanent red-to-near-black vertical gradient; no visible shine remains in the finished state.
- Portrait starts at 2.72 seconds. Existing skip/replay and persistent final states remain.
- Tested the actual SVG and CSS in Chromium at 11 animation positions and after removing the playing class. Full Flask deployment was not tested.
