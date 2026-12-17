# Inzamam & Hiba — Wedding Invitation Website

A static single-page site: plain HTML, CSS and JS. There's no build step, so it deploys as-is on Vercel, Netlify or GitHub Pages.

## What's inside
```
index.html            ← the whole page
vercel.json           ← caching settings for Vercel
assets/css/style.css  ← design & animations
assets/js/main.js     ← opening gate, music button, countdown, map, calendar, petals (CONFIG block at top)
assets/js/lenis.min.js← smooth-scroll library (vendored, MIT)
assets/fonts/         ← self-hosted fonts (Pinyon Script, Cormorant Garamond, Cinzel, Amiri — OFL)
assets/img/           ← couple illustration, florals, favicon, link-preview image (og.jpg)
assets/media/music.mp3 ← background music ("Under the Silk Canopy"), loops
```

## Preview on your computer (optional)
Open a terminal in this folder and run:
```
python -m http.server 8000
```
Then open http://localhost:8000. (Double-clicking index.html also works, but the map and music behave better through a server.)

---

## Deploy: GitHub + Vercel (about 10 minutes, free)

### 1. Create the GitHub repository
1. Sign in at https://github.com (create a free account if needed).
2. Click **+** (top right) → **New repository**.
3. Name: `inzamamxhiba` · Visibility: **Public** (or Private, since Vercel works with both) · leave the "Add README" box **unticked** → **Create repository**.

### 2. Upload the files
**Easiest (no software needed):**
1. On the new empty repo page, click **"uploading an existing file"**.
2. Unzip `inzamamxhiba-website.zip` on your computer. Open the unzipped folder, select **everything inside it** (`index.html`, `vercel.json`, `README.md` and the `assets` folder), and drag it all into the browser.
   *Important: `index.html` must sit at the top level of the repo, not inside a sub-folder.*
3. Click **Commit changes**.

**Or with Git (if installed):**
```
cd path/to/unzipped-folder
git init
git add .
git commit -m "Wedding invitation website"
git branch -M main
git remote add origin https://github.com/<your-username>/inzamamxhiba.git
git push -u origin main
```

### 3. Deploy on Vercel
1. Go to https://vercel.com → **Sign up / Log in with GitHub**.
2. **Add New… → Project** → find `inzamamxhiba` → **Import**.
3. Project Name: `inzamamxhiba` · Framework Preset: **Other** · leave Build Command and Output Directory **empty**.
4. Click **Deploy**. About 30 seconds later the site is live at **https://inzamamxhiba.vercel.app**.

If that name is already taken, Vercel will add a suffix. To choose a different name: Project → **Settings → Domains → Edit** the `.vercel.app` domain, e.g. `inzamam-weds-hiba.vercel.app`.

### 4. After it's live
- **Link preview (WhatsApp thumbnail):** if your final URL is *not* `inzamamxhiba.vercel.app`, open `index.html` and replace that domain in the two `og:` lines near the top, then commit. Vercel redeploys automatically.
- **Check the map pin.** If it isn't exactly on the auditorium, open Google Maps, find Sun City Auditorium, and copy its coordinates (long-press the pin on mobile; on desktop, right-click the pin and click the numbers). Then in `assets/js/main.js` set e.g. `mapQuery: "11.2345,76.0512"`.
- Test on your phone, then share the link. 💍

## Editing later
Any change you commit on GitHub (you can edit files right in the browser with the ✏️ icon) goes live on Vercel within a minute.

| To change… | Edit |
|---|---|
| Date / time / venue / share message | `CONFIG` at the top of `assets/js/main.js` |
| Text on the page (names, family, wishes) | `index.html` |
| Background music | replace `assets/media/music.mp3` (keep the same file name). Music is **off by default**; guests turn it on with the ♪ button. Playback volume is set by `fadeTo(0.32` in `main.js`. |
| Colors | the `:root` variables at the top of `assets/css/style.css` |

## About the URL
`&` can't be used in web addresses (domain names only allow letters, numbers and hyphens). `inzamamxhiba` works and is short. `inzamam-weds-hiba` is an alternative that reads more clearly when spoken.
