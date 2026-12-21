# Rishabh & Poojan wedding site

## Where things are

- `website/`: the wedding site. `index.html`, `media/` and `photos/` are what deploys; beside them, `scripts/` (the photo builder and the wishes sheet script), `storyboards/`, `versions/` (saved copies) and `concepts/` (early alternative designs).
- `video/`: the WhatsApp invite video (two films; see `video/README.md`), with its own `storyboards/`, sounds and photos. The camera originals for its photos are in `video/photos/originals/`, kept out of git. **Never commit or push anything in `video/`**: the video project stays on this Mac only. When committing, add files by name and leave `video/` out.
- `reference/`: inspiration shared by both: the saved Instagram reels (`inspiration-reels/`, kept out of git), their analysis (`reel-analysis.md`) and motion-graphics notes.

## The site

- The live page is `website/index.html`, one self-contained file. Pushing to `main` deploys it to GitHub Pages through `.github/workflows/deploy.yml`, which publishes only `index.html`, `media/ishq-hai-clip.mp3` (the song) and `website/photos/` (the `.webp` files and `photos.js`).
- Only when the user asks for one: a full copy of the page goes in `website/versions/vNN-short-name/index.html`, with a row added to `website/versions/README.md`. In the copy, point the song at `../../media/ishq-hai-clip.mp3` and set `PHOTOS_BASE` to `'../../photos/'`. Don't make one after every design change.
- Storyboards for proposed changes to the site live in `website/storyboards/` (for the video, in `video/storyboards/`). The user picks options from a storyboard before anything is built, and pushes changes together once they are final.
- Make storyboards from still pictures, as in `calendar.html` and `ganesh-garland.html`: screenshots of the live page with each option drawn in, or drawn sketches, for a phone and a computer. Don't build working previews (live iframes or interactive mock-ups, as in `wishes.html`) unless the user asks for them: they take much longer to make and check.

## Photos: adding, replacing or reordering

Always use the script. Never copy camera files into the repo or point the page at them.

```
python3 website/scripts/build_photos.py "/path/to/folder" [--order "cover.jpg,second.jpg,..."]
```

- The folder must hold the **complete set** to show. The script deletes and rewrites every `.webp` in `website/photos/`. To add photos, put the new ones beside the existing originals and run it on that folder.
- Order is by file name unless `--order` is given; any files not named in `--order` follow in name order. **The first photo is the cover** (the marigold ring).
- It needs `sips` (built into macOS), `cwebp` (`brew install webp`) and `ffmpeg`, all already installed here.
- About 25 seconds for 12 photos of 45 megapixels.

What the script does, and why. Keep these when changing it:

1. **Turns each photo upright** using its EXIF orientation tag. WebP files carry no orientation, so a phone or camera photo stored sideways would otherwise show sideways. One of the current photos (`0Q6A5609`) is stored this way.
2. **Writes three WebP sizes**: 720, 1280 and 2048 px wide, never larger than the original. The settings are quality 80/82/80, `-m 6` and `-sharp_yuv`. Portraits use the full width (the long side is rounded up).
3. **Keeps the colour profile.** The photos are Display P3. The ICC profile is embedded (`-metadata icc`), so colours stay as edited on phones and Macs. Don't convert to sRGB or drop the profile, or the photos look washed out.
4. **Strips all other metadata** (camera details and GPS location), since the site is public.
5. **Makes a tiny copy of each photo**: 40 px wide, blurred and darkened, about 300–700 bytes. It is embedded as base64 in `photos.js`. The page shows it in the photo's place while the full photo loads, so something appears at once without the device running a costly CSS blur. (Behind the photos the viewer is plain black, on phones and computers.)
6. **Writes `website/photos/photos.js`**, the photo list as a small script (`window.__PHOTOS = {...}`) rather than JSON, because browsers refuse to `fetch` a JSON file when the page is opened straight from the folder (`file://`), and the photo section would hide itself. It holds `source`, `file`, `w`, `h`, `widths`, `lqip`, `caption` and `focus` for each photo. `caption` (shown at the bottom of a story) and `focus` (the CSS `object-position` of the round cover crop) can be edited by hand. Both are kept on the next run, matched by the original file name.

How the page loads them (the "Photographs" script at the end of `index.html`). Don't regress this:

- Nothing photo-related is fetched until the section is within 1200 px of the screen. Then the page loads `photos.js` (by adding a script tag) and the cover.
- Every `<img>` uses `srcset` with all widths, plus a `sizes` value set to its laid-out CSS width. The browser then picks the right file for the screen's density: about 720 for the cover, 1280 on phones, and up to 2048 for wide photos on large screens.
- The viewer loads only the photo on screen and its neighbours (`ensure(cur ± 1)`). Pointing at the cover preloads the first photo, after the layout is set so it fetches the right size.
- Each photo's 7 seconds (`DUR`) start only once it has decoded. Holding a finger or the mouse on it pauses it.
- Two fingers zoom a photo, as on Instagram stories: it pauses, follows the fingers and springs back when they lift. Once a photo is zoomed past 1.3×, its `sizes` is raised 2.5× so the browser fetches the 2048 file. This is the one deliberate exception to "`sizes` = laid-out width", and it applies only to photos someone has zoomed.

After rebuilding, check:

- Open `website/index.html` both straight from the folder and served locally (`python3 -m http.server` in `website/`).
- On a phone-sized and a desktop-sized window, open the stories and look at a portrait photo, a landscape photo and the cover crop. Confirm any rotated photos are upright.
- Keep the files in proportion: around 300 KB or less per 1280 file, and about 5 MB for twelve photos at all sizes.

## The opening: palace, morning lake, boat

- The `.stage` height sets how long the opening holds the screen: 230vh on phones and 240vh from 760 px wide, which is 1.3 and 1.4 screens of scrolling. The scroll points in `onScroll` (palace) and `dayDraw` (morning lake) are in screens scrolled, not fractions of the stage, so they stay put if the height changes.
- The palace gives way to the morning lake over the first half screen (`BA`). Then the boat crosses with the scroll alone (no clock), until .1 of a screen before the stage lets go: .75 of a screen on a phone, .85 on wider screens. With reduced motion the date shows whole from the start.
- Hints: on the lit palace, a pill in the place of the light button (`.onward`, "Swipe up" / "Scroll down"). On the lake, the same pill (`#dhint`, see `hintTick`): "Swipe up to reveal date" ("Scroll down to reveal date" with a mouse) comes in as the palace pill goes and stays until the boat has been moving for 1 s; it comes back only after a return to the palace. "Swipe up for events" ("Scroll for events") comes once the whole date has been showing and the page has been still for 2 s, and goes as soon as the page scrolls. Neither shows once the guest has reached the lane.

## The events lane: its last doorway

- A push on past the last doorway (a swipe, trackpad swipe, mouse drag or the → key) stretches the street a little and springs it back, and brings the pill `#ehint`, "Swipe up for more" ("Scroll for more" with a mouse). It comes on every push, and goes as soon as the page scrolls. It also comes after 2 s of rest at the last doorway, until the guest has been down to the photos.
- The third push carries the page on down to the photos. The count (`tries`, see `endTick`) starts again once the guest moves on, half a screen into the photos or back up above the lane. A trackpad swipe that coasts into the end from an earlier doorway, a push pulled back before letting go, and a held →'s repeats don't count.

## Stories viewer settings

- `DUR` in `index.html`: how long each photo shows (7000 ms).
- On a phone (narrower than 760 px) the viewer is full screen. On anything wider it is a card the shape of each photo, as large as the screen allows, which the couple chose over a full-screen layout.

## Wishes ("Leave us a note")

- Guests' notes are kept in a Google Sheet on the couple's Google account by `website/scripts/wishes-sheet.gs`, deployed as an Apps Script web app. `WISHES_URL` in the "Wishes" script at the end of `index.html` is its address.
- To take a wish down, tick Hide in its row (or delete the row). It leaves the site within a minute.
- After changing `wishes-sheet.gs`, paste it into the sheet's Apps Script and use Deploy > Manage deployments > Edit > Version: New version, so the address stays the same. A new deployment gets a new address, and `WISHES_URL` must change with it.
- The page checks what the script checks (a name, a few words, no links) so guests see why at once. Keep the two in step.
- Never send test wishes to the real sheet: every send adds a row that all guests see. Tests stand in for the address (Playwright `page.route`) and only read the real sheet.
- The page holds still at the top until the diya is lit. Scripted checks must click `#light` and wait for `html.hold` to go before scrolling, or the evening sky won't follow the page.
