# Yaajes: status and what's next (handoff for any AI)
Updated 2026-12-24 by Hark. The owner is non-technical. Finish work end to end without asking him. Confirm with him first only before spending money, changing repo visibility, or deleting data.

## Live now
| Product | Version | Repo / tag | Download | Update feed |
|---|---|---|---|---|
| Yaajes Data (.NET 4.8 WinForms) | 2.4.5 | samie3/Yajes-Data, v2.4.5 | https://data.yaajes.com/downloads/YaajesDataSetup_2.4.5.msi | https://data.yaajes.com/updates/yaajes-data.json |
| Yaajes Automation (Python) | 2.4.8 | samie3/Yajes-Data-Automation, v2.4.8 (PR #18, merge 757ad5d) | https://data.yaajes.com/downloads/YaajesAutomationSetup_2.4.8.exe | https://data.yaajes.com/updates/yaajes-data-automation.json |
| Sales pages | - | samie3/yaajes-data-site (GitHub Pages, public) | https://data.yaajes.com (AR) and /en/ sell Yaajes Data only; Automation lives at /automation/ and /en/automation/ | - |

- Updates: each app reads its feed and installs with one click. The site's download buttons also read the feeds. Older installers stay in `downloads/`.
- Releasing:
  1. Build the installer the documented way (Automation: `docs/HANDOVER.md` "Rebuild"; Data: `installer/build-msi-linux.sh`).
  2. Add it to yaajes-data-site/downloads/, keeping the old files.
  3. Update the feed's version, url, sha256 and size, and the site's static fallback links/JSON-LD.
  4. Tag the merge commit.
- Audits: docs/AUDIT.md in Yajes-Data and in Yajes-Data-Automation.

## Done on 2026-12-24 (visual check of the sales pages + Automation 2.4.8)
- First real render of /, /en/, /automation/, /en/automation/ at 1440 and 390 px (Playwright Chromium; `playwright install-deps` fixed the missing libs). 0 console errors, 0 failed requests, no sideways scroll.
- Fixed: the home hero showed og-image.jpg (an Arabic social card with a tiny unreadable app shot, also on the English page) -> now a real Yaajes Data 2.4.5 screenshot per language (`assets/img/data-{ar,en}-245*`, rendered on Linux, empty "no results yet" state, nothing invented). og-image.jpg stays as the social card (it shows no fake data). "3 steps" left step 3 alone on a second row -> 3 columns on desktop. On phones the Chrome/Windows warning chips had a dangling arrow -> stacked with a down arrow.
- Copy: the hero said "Hundreds of real customers..." (a number we cannot back) -> "Real customers with phone numbers, in minutes". No testimonials, guarantee or countdown on any page.
- Automation 2.4.8 published: `downloads/YaajesAutomationSetup_2.4.8.exe` (SHA-256 3ad75c626eed996de0b973eb1875daf255d824236e6cb77e88438163e3428495, 16,224,256 bytes), feed and /automation/ fallbacks + JSON-LD point to 2.4.8, hero shot is the 2.4.8 panel at 2x. Older installers kept.
- Still for the owner: a real testimonial or guarantee only if he gives one; privacy/terms page (legal review).

## Done on 2026-12-23 night (Data 2.4.4: radical simplification)
- Main window: one search row (Activity + City with suggestions, an Ideas symbol, **Search** as the only primary button), the table, and a status bar with progress, count, saved file and symbol actions (Export menu Excel/CSV/JSON, History, Open file, Open folder). Emails, workers, licence and help live in Settings. Settings: two columns, four sections, switches, Help as one menu, Licence row. Nothing removed; inventory and decisions in `docs/UX-SIMPLIFY.md`.
- Linux: build 0 errors / 0 warnings; self-test under Mono 138/12 before and after (same RSACng-only failures); headless layout check of every form at 1093x582, 1280x688, 1366x728, 1040x720 in AR and EN: 0 overlaps, 0 clipped controls. Not tested on Windows.
- Site: 2.4.4 MSI in `downloads/`, feed and static fallback point to 2.4.4 (older MSIs kept).

## Done on 2026-12-23 evening (premium UX pass)
- Automation 2.4.6: one Save for all of Settings with an unsaved marker, rounded on/off switches for every yes/no setting, inline validation, exactly one primary action per section, setup checklist folded into the step cards, tooltips on icon-only buttons, focus rings. Linux: release 63/63, tools 24/24, sweep 68/68, UI smoke 184/184, flows 64/64 (EN+AR, desktop+phone, 0 console errors), axe 0 violations. Evidence: `automation-2.4/evidence/ux/2.4.6/`.
- Data 2.4.3: the main screen's Emails option is now a rounded switch (Settings already used switches; icon buttons already had tooltips). Build 0 errors; self-test no new failures (`docs/AUDIT.md` "2.4.3").
- Site: new installers and feeds; fallback links and JSON-LD point to 2.4.6 / 2.4.3. The site's AUDIT.md open items (real HTTP headers, privacy/terms page) cannot be done without another host or legal review.

## Constraints
- GitHub Actions is blocked by billing, so CI does not run. Verify on Linux, and never claim something was tested on Windows.
- The GitHub token works on api.github.com only (uploads.github.com is unreachable), so installers live in repos rather than release assets.
- Other AIs push to these repos. Re-fetch before each push and never force-push.
- Off limits: Yajes Plus PRs #5-#8, store/msix, feat/*, dev/1.1.0. No Azure. Keep WhatsApp Web sending as the default. "Skip numbers already sent" stays ON by default.
- Anything paid (code-signing, GitHub billing) waits for the owner; do not raise it again.

## Next steps, in order
1. Real Windows PC test (the owner does this). For each product: fresh install, upgrade over the previous version, the one-click update and an uninstall.
   - Automation 2.4.6: Settings -> change workers and a Telegram option -> one Save keeps both after reopening; switches and tooltips in WebView2/Edge at 100/125/150%; Start double-click (one controller only); Update now refused during a run; Installed apps entry; CPU/RAM meters; backup/restore.
   - Data 2.4.4: the new search row (activity + city, autocomplete lists, Ideas menu, Enter), "restaurants, cafes" + "Riyadh" runs 2 searches, the status bar (progress line, Export menu, History, open file/folder), Settings in two columns (emails switch, Help menu, Licence row) in Arabic and English at 100/125/150%, the 4-stop tour, upgrade over 2.4.3 keeps settings, licence activation, a live Maps search. Then run `tests/ui/main_window_test.py` (updated for the new automation ids).
2. Data: regenerate `manual/YaajesData-Manual-AR.pdf` and `-EN.pdf` from `src/Assets/Manual.html` (they still say 2.4.2 and show the old screen; the in-app manual is current).
3. Code-signing certificate (owner's decision, paid) to remove SmartScreen warnings.
4. Site: privacy/terms page (needs legal review); real security headers need a host other than GitHub Pages.
5. Salla store: the Yaajes Data product shows "out of stock" (owner).
6. Automation: move the bundled Python from 3.12.6 to 3.12.10 (needs a Windows test).
7. Data: analyzer naming warnings only (do not rename settings fields); revoke licence keys instead of deleting rows; a proper WiX build on Windows for setup screens.
8. When GitHub billing is fixed, re-run CI on the latest main of each repo.

## Visual audit, Dec 23 2026
- Hero shots now show the current Automation 2.4.7 main screen (Arabic on /, English on /en/), as WebP with PNG fallback and 560w/1086w srcset. The old demo video and "watch it work" button were removed because they showed the pre-2.4.4 screen. og-image.jpg now shows the 2.4.4 search screen.
- Old files no longer referenced, kept for now: assets/media/poster*, demo.*, shot-0*.webp, assets/img/app-en*.webp, assets/style.css (only 404.html uses it).
- Not yet on the site: a good Yaajes Data 2.4.4 screenshot. The ones in docs/ux-2.4.4 come from a Linux render with placeholder rows and clipped labels ("إعدادات", "أفكار", "سجل", "تصدير" cut off); take a real Windows screenshot with real results, then add it to the Yaajes Data card.
- A new demo video of 2.4.4 would bring back the "watch it work" button.

## 2026-12-24 — Sales landing page for Yaajes Data
Done:
- Home (/ and /en/) now sells Yaajes Data only, in a benefit-led "Grand Slam Offer" structure: hero (dream outcome, Buy on Salla `https://yaajes.com/payment/p643925690` + free download), pain, before/after, 3 steps, who it's for, value stack, price anchoring (SAR 194 one time), objection FAQ, final CTA. Hero image = og-image.jpg (no placeholder-row screenshots).
- All Automation content moved to /automation/ and /en/automation/ (download buttons still read the update feed); home links to it only from the footer. Automation removed from home JSON-LD.
- Sitemap lists the 2 new pages. Font, CSP, 404 unchanged. Static check: no missing local refs, balanced HTML, no duplicate ids.
- `<!-- OWNER: add guarantee / testimonials -->` placeholder in the value stack: add only real testimonials and a guarantee once the refund policy passes legal review.
Left:
- Headless render at 1440/390 (AR/EN, home + automation): done 2026-12-24, see the section at the top.
- Done later the same day: docs/MAC-PORT.md in samie3/Yajes-Data (commit 37277f5), linked from its docs/NEXT-STEPS.md.
- The "hundreds of customers" hero wording depends on how many results Google Maps returns for a search; soften if the owner prefers.

## Sales page upgrade (2026-12-24 evening, Hark)
Live on https://data.yaajes.com (AR) and /en/ (EN). Built by `work/site-sales/patch.py` in the Hark project (applied to the HTML on main; idempotent).
- Free trial message for Data 2.4.6: secondary CTA now «جرّبه مجانًا: 50 نتيجة» / "Try free: 50 results"; a line under the hero CTAs; FAQ "try before buying" answer rewritten. The download href/version/size strings were left alone for the release agent.
- `#demo` section: a looping HTML/CSS/JS search demo (type «مطاعم» + «جدة», press بحث, rows appear, export to Excel, saved toast; about 18 s). Pure DOM, no image, so no LCP cost. Starts only when scrolled into view, pauses off-screen, play/pause button, does not autoplay under prefers-reduced-motion (static full table is the poster).
- Sample Excel: /downloads/yaajes-data-sample.xlsx (AR) and /downloads/yaajes-data-sample-en.xlsx (EN). Same 15 columns, in the same order, as ExcelExport.cs in Yajes-Data (#, اسم النشاط, رقم الجوال, واتساب, عدد التقييمات, التقييم, التصنيف, العنوان, الموقع الإلكتروني, البريد الإلكتروني, رابط خرائط جوجل, خط العرض, خط الطول, المنطقة, المدينة). 15 made-up Jeddah restaurants with masked phones (05X XXX 1234), plus a «عينة توضيحية» note row above the header. No real numbers.
- Proof placeholders: testimonials and a guarantee badge are in the page but hidden (`data-proof="off"`). Each one has an `<!-- OWNER: ... -->` comment. To show one, put in real content and set `data-proof="on"`. Never invent reviews or a guarantee.
- Mobile (≤720px): a sticky compact buy bar (price, trial note, Buy). It hides while the hero or final CTAs are on screen.
- Performance: preload for the hero WebP LCP image (imagesrcset); fonts preload unchanged (only the two used subsets). Contrast fixed in the demo.
- Lighthouse (local copy of the same files, Lighthouse 12): mobile AR 99/100/100/100, EN 100/100/100/100; desktop AR and EN 100/100/100/100. CLS 0. No console errors or 404s, and no horizontal overflow at 1440, 1024, 768 or 390 px.

### Left for the owner / next run
- Owner: real testimonials and a guarantee decision (then flip the data-proof flags).
- The hero screenshot (data-ar-245 / data-en-245) shows an empty "no results" app screen. Swap it for a 2.4.6 screenshot with results filled in (keep 1366x560, WebP 683w + 1366w, same filenames or update the preload).
- After 2.4.6 ships, check that the trial copy matches the app exactly (50 results, Excel export, no key).
