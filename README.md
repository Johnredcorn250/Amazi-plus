# Hydration — water intake tracker

A single-file web app: an animated water bottle that fills up as you log water through the day. Built to pair with your "Hydration Check-In" NFC tag.

## What's in this folder

- `index.html` — the app itself (HTML, CSS, JS in one file).
- `manifest.json` — lets the app be "installed" to a home screen/app drawer like a real app.
- `sw.js` — a service worker so the app still opens (with your last-logged data) even with no signal, e.g. at the gym.
- `icon-16.png`, `icon-32.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` — the app icon at the sizes browsers, iOS, and Android each expect.

Upload all of these to the repo, not just `index.html` — the icon and offline support won't work without them.

(Two extra files, `preview-icon-512.png` and `preview-icon-512b.png`, were just for me to check the icon design — you can delete those, no need to upload them.)

## Host it on GitHub Pages (free, ~5 minutes)

1. Go to [github.com](https://github.com) and sign in, then click the **+** in the top right → **New repository**.
2. Name it something like `hydration-tracker`. Keep it **Public** (required for free GitHub Pages). Click **Create repository**.
3. On the new repo page, click **Add file → Upload files**, then drag in all the files listed above (except the two preview PNGs). Click **Commit changes**.
4. Go to the repo's **Settings** tab → **Pages** (left sidebar).
5. Under **Build and deployment → Source**, choose **Deploy from a branch**. Under **Branch**, choose `main` and folder `/ (root)`, then **Save**.
6. Wait about a minute, then refresh the page — GitHub shows your live URL, something like:
   `https://<your-username>.github.io/hydration-tracker/`

That URL is your app. Open it on your phone and add it to your home screen (Safari → Share → Add to Home Screen) so it feels like a real app.

## Wire it into your Hydration Check-In NFC tag

Right now Tag 2 (Hydration Check-In) opens the Health app. You can make it smarter: have the tap open your live URL with a preset amount, and the app logs it instantly with the animation — no typing needed.

Example: tapping the tag logs 250 ml automatically.

`https://<your-username>.github.io/hydration-tracker/?add=250`

To wire this up in Shortcuts:

1. Open **Shortcuts → Automation** → tap your existing **Hydration Check-In** automation (or create it fresh from the NFC guide).
2. Remove or keep the Health app action, and add a new action: **Open URLs**.
3. Paste in your live URL with `?add=250` on the end (swap `250` for whatever your usual glass size is).
4. Save. Now tapping the tag opens the app and the bottle fills automatically.

You can also set your goal remotely the same way, e.g. `?goal=3` sets a 3-liter goal — handy if you ever want a second tag for "set weekend goal" or similar.

## Notes

- Data now lives in a free Firebase Realtime Database (project `hydration-tracker-f003c`), not just your browser. That's what makes the NFC tag (which opens in Safari) and your Home Screen icon show the same numbers — both read and write the same shared total. It resets automatically each day.
- The database is locked down with security rules so only this app's specific data path can be read or written — see the "How the data is secured" section below if you're curious.
- Firebase's free Spark plan has no cost and no credit card on file. A personal water log is nowhere near its limits.
- The daily goal defaults to 2.5 L — tap the gear icon in the app to change it any time.
- If you're offline when you tap the tag, the log won't save until you're back online — there's no offline queue for the shared data (the app itself still opens fine offline thanks to the service worker, just without saving a new entry).

## How the data is secured

The app's Firebase config (in `index.html`) isn't a secret — it's meant to be visible in client-side code, and since GitHub Pages requires a public repo on the free plan, anyone could technically find it. What actually protects your data is the database's security rules, which only allow reading and writing at one specific, randomly generated path (`hydration/79d2e44039d2c403ac8e4f5935b5a8ed`) and deny everything else. That's a reasonable, low-stakes setup for a personal hydration log — not something to reuse for sensitive data.
