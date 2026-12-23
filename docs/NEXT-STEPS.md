# Yaajes: status and what's next (handoff for any AI)
Updated 2026-12-23 (evening) by Hark. The owner is non-technical. Finish work end to end without asking him. Confirm with him first only before spending money, changing repo visibility, or deleting data.

## Live now
| Product | Version | Repo / tag | Download | Update feed |
|---|---|---|---|---|
| Yaajes Data (.NET 4.8 WinForms) | 2.4.3 | samie3/Yajes-Data, v2.4.3 | https://data.yaajes.com/downloads/YaajesDataSetup_2.4.3.msi | https://data.yaajes.com/updates/yaajes-data.json |
| Yaajes Automation (Python) | 2.4.6 | samie3/Yajes-Data-Automation, v2.4.6 (PR #16, merge dc4a651) | https://data.yaajes.com/downloads/YaajesAutomationSetup_2.4.6.exe | https://data.yaajes.com/updates/yaajes-data-automation.json |
| Landing page | - | samie3/yaajes-data-site (GitHub Pages, public) | https://data.yaajes.com (AR) and /en/ (EN) | - |

- Updates: each app reads its feed and installs with one click. The site's download buttons also read the feeds. Older installers stay in `downloads/`.
- Releasing:
  1. Build the installer the documented way (Automation: `docs/HANDOVER.md` "Rebuild"; Data: `installer/build-msi-linux.sh`).
  2. Add it to yaajes-data-site/downloads/, keeping the old files.
  3. Update the feed's version, url, sha256 and size, and the site's static fallback links/JSON-LD.
  4. Tag the merge commit.
- Audits: docs/AUDIT.md in Yajes-Data and in Yajes-Data-Automation.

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
   - Data 2.4.3: the Emails switch on the main screen (click, Space key, Arabic layout), licence activation, Gregorian dates on an ar-SA PC, layout at 125%/150%, a live Maps search.
2. Data: regenerate `manual/YaajesData-Manual-AR.pdf` and `-EN.pdf` from `src/Assets/Manual.html` (they still say 2.4.2).
3. Code-signing certificate (owner's decision, paid) to remove SmartScreen warnings.
4. Site: privacy/terms page (needs legal review); real security headers need a host other than GitHub Pages.
5. Salla store: the Yaajes Data product shows "out of stock" (owner).
6. Automation: move the bundled Python from 3.12.6 to 3.12.10 (needs a Windows test).
7. Data: analyzer naming warnings only (do not rename settings fields); revoke licence keys instead of deleting rows; a proper WiX build on Windows for setup screens.
8. When GitHub billing is fixed, re-run CI on the latest main of each repo.
