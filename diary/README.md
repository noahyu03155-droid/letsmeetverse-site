# Updating the Dev Diary

The homepage and [Dev Diary](./index.html) read the same [entries.json](./entries.json). The first object supplies the homepage date, headline and first paragraph. The diary renders all paragraphs in file order. No build step or separate HTML edit is needed.

1. On a review branch, copy the first object to the top of the array, including a comma between entries. Use the Pacific calendar date. Keep each title short and lead with what a visitor can see.
2. Replace both languages. Each body is an array of plain text paragraphs. Remove the optional `film` property for a text entry.
3. To include a new silent preview, use a lowercase stem such as `pier`. Add the approved, web-sized MP4 and its matching 16∶9 WebP poster at `assets/pier/pier.mp4` and `assets/pier/pier.webp` with the new stem. Use only cleared current game visuals. Keep reference material, source packs and original masters off the site.
4. Run `node diary/check.mjs` from the repository root. Serve the root locally, review both languages on the homepage and diary, and check the phone layout. If the new text introduces Chinese characters outside the bundled subset, refresh the open-licensed fallback for devices without a Chinese system font. Keep the November prototype notes in `archive.json` text-only.

The Pages source is `main`. Preview on a branch and wait for owner approval through Claude on project issue 69 before release.
