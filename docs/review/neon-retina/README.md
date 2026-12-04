# Neon site photography

The staging branch contains the CJK fix and responsive delivery. The current “Your move” image still uses the old exposure. The replacement portrait needs a native Unity capture on the licensed Windows project before art approval.

## Camera and export

Use the current integrated Windows project and record its game SHA with the PNGs. In the HarbourClub interior, run the actual dance animation at PC quality. Render at native scale with antialiasing enabled. Check the active quality tier, render scale and effective AA on the capture camera. Export sRGB PNGs directly from the render target or a fixed-resolution Game view.

| PNG | Native composition | What to check at 100% |
| --- | --- | --- |
| hero.png | 1400 × 1750 or larger, 4:5 portrait | Shoot from three-quarter front at eye level. Catch a readable mid-dance silhouette with the hands clear of the face. Use the side of the floor where a practical lights both eyes and a cyan or magenta light separates the hair and shoulder from the room. Keep the face sharp, the hands and hair clear of clothing, and all visible guests posed naturally. The card caption covers the lower left. |
| floor-wide.png | 3200 × 2000 or larger, 8:5 | Wide club floor for desktop home and login. Keep dancers visible through the gaps around the approved layout. Inspect the floor lines and silhouettes. The centred 4:3 crop also supplies the gallery tile. |
| floor-tall.png | 1600 × 2600 or larger, 8:13 | Compose another camera view for phone and tablet. Check the middle of the floor in both the tall home crop and the shorter login crop. |
| pier-dusk.png, broadway-day.png, icecream.png, lawn.png, loft.png | 1280 × 960 or larger per 4:3 crop | Re-export the approved pier, street, shop, park and loft views from their original scenes. Check spokes, signage, tree edges and room detail. |

Keep the HUD off. Inspect the eyes, hairline, hands, skirt and background dancers in the original hero PNG before encoding. Retain the master PNGs with the capture receipt. The encoder crops and downsamples. It rejects an undersized master and exports width-labelled WebP and JPEG files.

```sh
python tools/neon-photos.py --masters /path/to/native-pngs
python qa/check-neon-photos.py --require-2x --screenshots /tmp/neon-retina
python qa/check-cjk.py
```

## Measurements before recapture

The figures below are pixels available in the source after the displayed crop, divided by CSS pixels. A 2× display needs at least 2 in both directions. Source density alone cannot detect a face that was already soft in the master.

| Original asset and placement | 390 × 844 | 768 × 1024 | 1440 × 900 |
| --- | ---: | ---: | ---: |
| “Your move” 4:5 cut from the 1280 × 720 JPEG | 2.05 | 1.33 | 1.33 |
| Club floor, home header | 0.70 | 0.63 | 0.84 |
| Club floor, login | 0.85 | 0.70 | 0.80 |
| Club floor, invite | 0.81 | 0.70 | 0.80 |
| Pier, Broadway, ice cream, lawn and loft gallery cards | 1.62 | 1.73 | 1.91 |
| Club gallery card | 2.88 | 3.08 | 3.40 |

The hero crop contains only 576 × 720 original pixels. The five smaller gallery cards each use about 540 × 405 original pixels. The 1200 × 630 share card incorporates the same club background. Refresh its artwork from the new wide master after checking its text at social-preview size. The 192px site mark serves as a favicon.

The existing early-access and legal pages' visible inline graphics met 2× at all three widths. On the historical diary, two inline originals fell short: the wheel hall (647 × 404) and citizens on the street (681 × 377). In the thirty full-size diary views, 3, 24 and 30 images fell below 2× at the three widths respectively. These dated entries document the browser build. Higher-resolution replacements would need the original historical captures.

## Private preview evidence

These are screenshots from the private review deployment of site commit `69c861a45ccbd4432cd7c831452ad6ed4f1d07cf`. The browser loaded the hosted pages and selected photographs and checked their bytes against the staging checkout. Chromium used a 2× display scale and Latin-only system fonts. The photos show the existing artwork while the new Unity masters are pending.

| Page or detail | 390 × 844 | 1440 × 900 |
| --- | --- | --- |
| Home | [Phone](screens/home-390.png) | [Desktop](screens/home-1440.png) |
| Entire “Your move” card | [Phone crop](screens/card-390.png) | [Desktop crop](screens/card-1440.png) |
| Login | [Phone](screens/login-390.png) | [Desktop](screens/login-1440.png) |

[Source-image inventory, including diary lightboxes](source-inventory.csv) · [WebP and JPEG selection and density](responsive-selections.csv) · [Latin-only font checks](cjk.txt)
