The two places. Every picture is from the game (Unreal). To swap one, replace the files, same names:

  santa-monica.webp / mong-kok.webp              lying, 16:9, 1920x1080 or larger
  santa-monica-tall.webp / mong-kok-tall.webp    upright, 9:16, 1080x1920 or larger (phones)
  ...-front.webp                                 the same picture, same size, transparent except for the near things
                                                 that stand in front of the name (wheel, signs). A fully transparent
                                                 file is fine: then the name simply lies on the picture.

places.py (sources of the page) makes all of them from one picture each (sky mask for the pier, sign outlines or a matte for the street).
Alt texts and the line under the name are in the words table at the top of /home.js; run node tools/build.mjs after a change.
No real shop names, brands or people in any picture.
