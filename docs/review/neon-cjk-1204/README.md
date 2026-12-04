# Chinese fallback font review

Staged revision `0a5c599acfedac45b95cebb1fcb5be6b144e233b` on the approved neon release `16251441`. [Private login preview](https://lmv-date-night-design-review.noah0315.chatgpt.site/login/)

Both Chromium runs used a temporary Fontconfig inventory containing only Liberation fonts. The test confirmed that `fc-list :lang=zh` was empty. The side-by-side image shows actual selector pixels enlarged 2×. [Before and after](selector-comparison.png)

| View | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| English login with 中文 selector | [Desktop](login-en-1440x900.png) | [Phone](login-en-390x844.png) |
| Chinese login | [Desktop](login-zh-1440x900.png) | [Phone](login-zh-390x844.png) |
| Chinese homepage | [Desktop](home-zh-1440x900.png) | [Phone](home-zh-390x844.png) |

On the baseline both characters were missing from Inter. On staging Chrome attributed both painted glyphs to the self-hosted Noto Sans SC variable font. The English login downloaded only the 1,252-byte selector subset. The second file covers the remaining Chinese copy, including punctuation and account responses. The subset coverage check found 1,088 distinct required code points.

The browser test checked both login tabs, persistence after a reload, the homepage, diary, early access, privacy, terms and account deletion. At both widths all visible Han characters in each distinct family and weight resolved to the downloaded Noto font. [Baseline browser report](baseline.txt) · [Staged browser report](staging.txt)

To reproduce from the staging checkout on Linux with Chromium, the Liberation system fonts, Python Playwright and FontTools with WOFF2 support:

```sh
python tools/subset-cjk.py --check
python qa/check-cjk.py --screenshots /tmp/neon-cjk-screens
```
