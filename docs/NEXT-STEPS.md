# Yaajes: status and what's next (handoff for any AI)
Updated 2026-12-23 by Hark. The owner is non-technical. Finish work end to end without asking him. Confirm with him first only before spending money, changing repo visibility, or deleting data.

## Live now
| Product | Version | Repo / tag | Download | Update feed |
|---|---|---|---|---|
| Yaajes Data (.NET 4.8 WinForms) | 2.4.2 | samie3/Yajes-Data, v2.4.2 (merge cd5ce69) | https://data.yaajes.com/downloads/YaajesDataSetup_2.4.2.msi | https://data.yaajes.com/updates/yaajes-data.json |
| Yaajes Automation (Python) | 2.4.5 | samie3/Yajes-Data-Automation, v2.4.5 (merge 7c7927c) | https://data.yaajes.com/downloads/YaajesAutomationSetup_2.4.5.exe | https://data.yaajes.com/updates/yaajes-data-automation.json |
| Landing page | - | samie3/yaajes-data-site (GitHub Pages, public) | https://data.yaajes.com (AR) and /en/ (EN) | - |

- Updates: each app reads its feed and installs with one click. The site's download buttons also read the feeds.
- Releasing:
  1. Build the installer the documented way.
  2. Add it to yaajes-data-site/downloads/, keeping the old files.
  3. Update the feed's version, url, sha256 and size.
  4. Tag the merge commit.
- Audits: docs/AUDIT.md in Yajes-Data and in Yajes-Data-Automation.

## Constraints
- GitHub Actions is blocked by billing, so CI does not run. Verify on Linux, and never claim something was tested on Windows.
- The GitHub token works on api.github.com only (uploads.github.com is unreachable), so installers live in repos rather than release assets.
- Other AIs push to these repos. Re-fetch before each push and never force-push.
- Off limits: Yajes Plus PRs #5-#8, store/msix, feat/*, dev/1.1.0. No Azure. Keep WhatsApp Web sending as the default. "Skip numbers already sent" stays ON by default.

## Next steps, in order
1. Real Windows PC test (the owner does this). For each product, run a fresh install, an upgrade over the previous version, the one-click update and an uninstall.
   - Automation: Start double-click (only one controller should run), Update now refusing during a run, the Installed apps entry, CPU/RAM meters, and backup/restore.
   - Data: licence activation, Gregorian dates on an ar-SA PC, layout at 125%/150%, and a live Maps search.
2. Code-signing certificate, to remove the Chrome/SmartScreen warnings. The proposal is Certum cloud code signing at about EUR 209/yr, which needs the owner's approval and ID verification. Sign all installers.
3. Site:
   - Add a real privacy/terms page. Only a template exists, and it needs legal review.
   - Add an English 404 page.
   - Consider a meta Content-Security-Policy (GitHub Pages can't set headers).
4. Salla store: the Yaajes Data product shows "out of stock". The owner should fix this.
5. Automation: move the bundled Python from 3.12.6 to 3.12.10. This must be tested on Windows.
6. Yaajes Data:
   - Remaining analyzer warnings are naming/style only. Don't rename settings fields, because that would break customers' saved settings.
   - Licence: revoke keys instead of deleting their rows in the Sheet.
   - The MSI is built with wixl on Linux, so it has no setup screens. Consider a proper WiX build on Windows.
7. Fix GitHub billing so Windows CI runs again, then re-run the CI on the latest main of each repo.
