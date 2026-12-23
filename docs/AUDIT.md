# Site audit (2026-12-23)
- Passed: axe WCAG 2.x A/AA has no violations, no console errors, no horizontal scroll (AR, EN, 404 at desktop and phone), all links 200, Lighthouse 100 measured on a local copy.
- Fixed: the static fallback download buttons and the JSON-LD now show Automation 2.4.5 (16.1 MB) and Data 2.4.2. Sitemap dates are updated.
- Fixed (2): a meta Content-Security-Policy and a referrer policy on all pages (all resources are same-origin), and the 404 page is now bilingual with an English link.
- Open: real HTTP headers (frame-ancestors, HSTS) need a host other than GitHub Pages or a Cloudflare proxy, and there is no privacy/terms page (needs legal review).
- 2026-12-23 evening: fallback links, version labels and JSON-LD now point to Automation 2.4.6 and Data 2.4.3; installers and feeds added (older files kept). The two open items above still need another host or a legal review, so they stay open.
- 2026-12-23 night: Data 2.4.4 (simplified screens) added to `downloads/` and the feed; fallback buttons, version labels and JSON-LD point to Data 2.4.4 (Automation stays 2.4.6). Older installers kept.
