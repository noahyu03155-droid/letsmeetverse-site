# Neon preview glyph retest

Site SHA `d98163b5276ec4fbfcf136870f86053c6fa23f98`. Screenshots were taken from the [private review site](https://lmv-date-night-design-review.noah0315.chatgpt.site/), at 2× with only Liberation system fonts. Home and login HTML, selected photos, stylesheets and downloaded fonts matched the staging checkout by SHA-256. The hero in these screenshots is the previous exposure.

| Hosted view | 390 × 844 | 1440 × 900 |
| --- | --- | --- |
| Home | [Phone](home-en-390.png) | [Desktop](home-en-1440.png) |
| Login | [Phone](login-en-390.png) | [Desktop](login-en-1440.png) |
| “Your move ✦” | [Phone](caption-en-390.png) | [Desktop](caption-en-1440.png) |
| Chinese hero caption | [Phone](caption-zh-390.png) | [Desktop](caption-zh-1440.png) |
| 中文 selector | [Phone](selector-en-390.png) | [Desktop](selector-en-1440.png) |

Chromium attributed the star in each of seven home placements and two login placements to the self-hosted Noto Sans Symbols 2 file in both languages. The two selector characters came from the self-hosted Noto Sans SC font. The eight-route Chinese text regression also passed at both widths. [Hosted render checks](hosted.log) · [Browser regression](font.log)

The photography check still reports 52 of 60 selections below 2×. The accepted Cove Studio glass and fountain were inspected by Claude on the Windows machine. Their native PNGs and the dance portrait are pending. [Photo check](photo.log) · [Windows review](https://github.com/noahyu03155-droid/letsmeetverse/issues/69#issuecomment-7432058013)
