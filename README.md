# Amazi+ — hold to pour

A single-file web app for tracking daily water intake. Hold the big button and the bottle fills live; release to log. Your NFC tag logs a set amount with one tap.

## What's in this folder

- `index.html` — the app itself (HTML, CSS and JavaScript in one file).
- `manifest.json` — lets the app be added to a home screen like a real app.
- `sw.js` — a service worker, so the app opens with no signal (gym, field visits).
- `icon-16.png`, `icon-32.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` — the app icon at the sizes browsers, iOS and Android expect.

Upload all of these files together, not just `index.html`.

## Using it

- **Hold to pour:** press and hold the round button. The amount starts slowly, so small glasses are easy to hit, then speeds up: about 250 ml at 1.4 s, 500 ml at 1.9 s, 1 L at 2.7 s, up to 2 L maximum per pour.
- **Release** to log it. A toast appears with **Undo** for a few seconds.
- **Slide your finger off** the button (about a finger's width away) before releasing to cancel.
- A quick tap does nothing — it just reminds you to hold.
- **Today** lists every entry with its time and where it came from (POUR or TAG). Tap × to remove one.
- **Settings (⚙):** daily goal (0.5–10 L) and the pour sound on/off.
- On a keyboard, hold Space or Enter on the button to pour; Escape cancels.

## NFC tag

Point your Hydration Check-In tag's Shortcuts automation (**Open URLs**) at:

`https://johnredcorn250.github.io/Amazi-plus/?add=250`

Swap `250` for your usual glass. Amounts over 3000 ml are ignored. `?goal=3` sets a 3 L goal.
(Check the exact address in the repo's Settings → Pages; GitHub shows it there.)

## How the data works

- Data lives in the Firebase Realtime Database (project `hydration-tracker-f003c`), so the tag (which opens in Safari) and the Home Screen app show the same totals.
- Every change is saved as a small "add / remove / reset / goal" step inside a database transaction, so two screens can't overwrite each other.
- Changes are saved on the phone first. With no signal, the badge shows "waiting · offline" and they sync automatically when you're back online — even after closing the app.
- Each past day is stored with the goal you had that day, so changing your goal doesn't rewrite your history or break your streak.
- The day rolls over at midnight even if the app is left open.
- Older (v1) data is converted automatically the first time the new version opens.

## Privacy note

The database is protected only by the long random path in `index.html` (`hydration/79d2…`). Because the repo is public, anyone who reads the code could find that path and read or change this log. This is a deliberate trade-off for a personal water log — don't reuse this setup for sensitive data.

## Updating later

When you upload changed files, bump `CACHE_NAME` in `sw.js` (e.g. `amazi-plus-v3`) so phones pick up the new version.
