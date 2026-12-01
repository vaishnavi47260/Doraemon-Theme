Put your real photos, videos and songs in this folder, then point
js/config.js at the filenames (see the MEDIA / SONG_URL / THEME_URL
fields near the top of that file).

Why bother? The page's "tap to upload" boxes only hold a file in that
visitor's own browser tab — they vanish on refresh and nobody else
sees them. If you deploy this page as a link for someone else to
open, their browser starts with everything empty unless you bake the
real files in here and reference them in config.js before deploying.

Example — you add:
  media/us-1.jpg
  media/us-2.mp4
  media/theme-song.mp3

Then in js/config.js:
  MEDIA: {
    memories: ["media/us-1.jpg", "media/us-2.mp4", null, null, null, null],
    diary: [null, null, null],
    letter: [null, null]
  },
  THEME_URL: "media/theme-song.mp3"

Supported types: .jpg/.png/.webp/.gif for photos, .mp4/.webm/.mov for
video, .mp3/.m4a/.ogg for audio.

Keep file sizes reasonable (a few MB each) — this is a static site
with no server-side processing, so everything you put here gets
downloaded by whoever opens the link.
