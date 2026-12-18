# Updating the Dev Diary

All eight home pages show the date, title and opening paragraph from the newest entry. The full diary includes the remaining paragraphs, short films and a separate text archive of the November prototype.

1. Work on a review branch. Copy the first object in [entries.json](entries.json) to the top of the array and give the new entry a unique Pacific date in YYYY-MM-DD format.
2. Write a short title and one or more plain-text paragraphs for each language. The keys are `en`, `zh-Hans`, `zh-Hant`, `es`, `ja`, `ko`, `ru` and `fr`. Keep fictional names intact. Describe visible changes and distinguish plans from completed work.
3. For a silent, approved game preview, supply the stem of the film in `film`. The matching files go in `assets/pier/` as an MP4 and a 16∶9 WebP. Omit this property for a text entry. Use localized HTML captions. Keep reference photos, source packs, original masters, retired characters and unapproved imagery out of the site.
4. From the repository root, run the commands below. Commit the updated JSON and generated pages together. Preview the homepage and diary in all eight languages. Submit the revision for review before publishing to the live Pages branch.

For a native portrait film, set `"portrait": true` on the entry. Use a 9∶16 WebP poster with the same stem as the film and a separate landscape `<stem>-cover.webp` for the home card. Preserve the full frame and use manual playback.

```sh
node diary/check.mjs
node tools/build.mjs
node tools/coverage.mjs
python -B tools/fonts.py
node tools/scan.cjs ../review-01
```

Use a current Node with full ICU data, Python with fonttools and Brotli, and Playwright for Node with a Chromium browser that supports H.264. The scan uses the Windows Chrome installation when available. Set `CHROME_PATH` to select another binary, `PYTHON` to select a Python executable, and `NODE_PATH` if Playwright is installed outside this checkout.

The last command needs a fresh output directory outside the site. It serves the static build on loopback, intercepts the registration configuration locally, and writes 16 full-page homepage screenshots, `coverage.json`, `fonts.json` and `scan.json`. No account or registration is submitted. The scan tests each page at 1440×900 and 390×844, including the expanded archive, validation messages and language links. It checks Latin text against the explicit name list in Chinese, Japanese, Korean and Russian. Spanish and French checks use English source sentences and common English markers. Inspect wording and in-scene lettering separately.

## Sources

- [Page templates](../tools/build.mjs) generate the site, social metadata, language links and sitemap. Policy and account templates end in `.html.inc`. Copy lives in [copy.mjs](../tools/copy.mjs), [forms.mjs](../tools/forms.mjs) and [extras.mjs](../tools/extras.mjs).
- [Coverage](../tools/coverage.mjs) checks each localized key, policy block, diary title and diary body against English. Each entry has one body key per language. Paragraph breaks can vary. Keep support addresses and factual service-provider names confined to their intended contexts.
- [Font verification](../tools/fonts.py) reads the shipped WOFF2 character maps. When new text needs more characters, keep full OFL variable fonts outside the repository. Name Nunito `nunito.ttf` and Noto Sans SC, TC, JP and KR `sc.ttf`, `tc.ttf`, `jp.ttf` and `kr.ttf`. Run `python -B tools/fonts.py --sources ../font-sources` after rebuilding the HTML, then rerun the checks. Keep the license files with the subsets.
- `main` serves letsmeetverse.com. Review evidence and publication decisions belong on the project's coordination issue #74.
