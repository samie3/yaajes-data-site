# Yaajes download site

Static site served by GitHub Pages (branch `main`, root) at https://data.yaajes.com

- `/` Arabic landing page (RTL), `/en/` English (LTR). Both are plain HTML with inline CSS/JS; edit `index.html` and `en/index.html`.
- Download buttons read the newest version from `updates/yaajes-data.json` and `updates/yaajes-data-automation.json` in the browser, with the links written in the HTML as a fallback.
- `downloads/` holds the installers and `updates/` the in-app update feeds. Keep their file names and URLs stable: the apps use them.
- `assets/style.css`, `assets/site.js` and the older media are still used by `404.html` and kept so old links keep working.
