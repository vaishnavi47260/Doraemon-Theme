# Doraemon Birthday Surprise 🎂

A self-contained, mobile-first Doraemon-themed birthday page: a wish-making
cake, a memories grid, a diary, and a scroll-reveal love letter — all with
an inline-SVG Doraemon, Web-Audio generated music, and an in-page edit mode.

## Project structure

```
doraemon-birthday/
├── index.html        # markup only
├── css/style.css      # all styling, light/dark theme variables
├── js/config.js       # <- edit THIS for all text, songs, and media
├── js/app.js          # app logic (shouldn't need to change)
├── media/             # put your real photos/videos/songs here
├── vercel.json        # Vercel static-hosting config
└── package.json
```

## 1. Edit the content

Open `js/config.js`. Every piece of text (the opening question, the "No"
reply, diary pages, the love letter paragraphs, the final message) and
every media reference lives in the `CONFIG` object there, with comments
explaining each field.

## 2. Two ways to add photos/videos/songs

- **Quick preview, just for you right now:** open the page, leave "✏️ Edit
  mode" on, and tap any photo/video/song box to upload a file. This only
  fills that box in your current browser tab — it resets on refresh and
  nobody else who opens the link will see it.
- **Permanent, for anyone who opens the link (recommended before you
  deploy):** drop the real files into the `media/` folder and reference
  the filenames in `js/config.js` (`MEDIA`, `SONG_URL`, `THEME_URL`). See
  `media/README.txt` for the exact fields. This is the only way the
  content survives for a visitor other than you.

**Important — edit mode is locked for everyone except you.** The plain
deployed link (e.g. `https://your-site.vercel.app`) always opens in
view-only mode: no "Edit mode" button, no editable text, no upload boxes.
To get editing powers yourself, open it with `?edit=1` added to the URL,
e.g. `https://your-site.vercel.app?edit=1` (or add `#edit`). Keep that
version of the link to yourself — don't send it as the surprise, since
anyone with it can edit/upload over your content. The plain link is the
one to actually share.

## 3. Run it locally

No build step — it's plain HTML/CSS/JS. Either:

- Double-click `index.html` to open it directly in a browser, or
- From this folder, run:
  ```
  npm run dev
  ```
  and open the printed `localhost` address (some browsers block file
  uploads/autoplay when opened directly from disk, so this is a bit more
  reliable for testing).

## 4. Deploy to Vercel

**Option A — Vercel CLI (fastest):**
```
npm i -g vercel
cd doraemon-birthday
vercel          # first deploy, creates a preview URL
vercel --prod   # promote to your production URL
```

**Option B — GitHub + Vercel dashboard:**
```
git init
git add .
git commit -m "Doraemon birthday surprise"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```
Then on vercel.com → **Add New… → Project** → import that repo. Vercel
auto-detects it as a static site (no build command needed) and deploys it.

Either way, you'll get a shareable `https://…vercel.app` link.

## Notes

- `index.html` includes `<meta name="robots" content="noindex, nofollow">`
  so search engines won't index this personal page once it's public.
  Remove that tag if you ever want it discoverable.
- Everything runs client-side — there's no backend, database, or analytics.
- The background theme tune and the Happy-Birthday melody are both
  generated live with the Web Audio API (oscillators), not audio files,
  unless you supply your own via `THEME_URL` / the "Replace theme" button.
