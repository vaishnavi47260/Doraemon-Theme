/* =====================================================================
   DORAEMON BIRTHDAY SURPRISE — CONFIG
   -----------------------------------------------------------------
   Everything you're likely to want to change lives in this one file.
   No HTML/CSS knowledge needed below — just edit the text, numbers
   and file paths between the quotes.

   PERMANENT MEDIA (recommended once you deploy to Vercel):
   Drop your real photos / videos / songs into the /media folder next
   to this file, then point the arrays below at the filenames. Anyone
   who opens the deployed link will see that media immediately — no
   upload needed on their end. Leave an entry as `null` to keep that
   slot an empty upload box instead.

   Paths are relative to the site root, e.g. "media/us-1.jpg".
   Supported: images (.jpg/.png/.webp/.gif) and videos (.mp4/.webm/.mov).
   ===================================================================== */

const CONFIG = {
  // --- Screen 1 ---
  ASK_TEXT: "Are you really excited? 🤩<br>Do you want to see this?",
  NO_TEXT: "How dare you click No! 😤😡",
  YES_LABEL_AFTER_NO: "Okay okay, YES 🥺",

  // --- Screen 2 ---
  MENU_TITLE: "Pick a Doraemon pocket! 🎁",

  // --- Cake / wish ---
  WISH_TEXT: "Happy Birthday! May all your wishes come true 💙",

  // --- Diary pages (one string per page — becomes editable text) ---
  DIARY: [
    "Dear you,<br>Every day with you feels like a Doraemon gadget came true. 💙",
    "Remember our silly moments? They are my favourite memories. ✨",
    "You are 21 today. Keep shining, keep smiling. I’m always here. 🌟"
  ],

  // --- Memories grid ---
  MEMORY_SLOTS: 6,

  // --- Diary / Memories / Letter song ---
  SONG_NAME: "Kadhaippoma – Oh My Kadavule",
  // Direct path to your own mp3 in /media (optional). Leave "" to make
  // visitors choose a file instead via the "Choose song file" button.
  SONG_URL: "",

  // --- Background theme tune ---
  // Leave "" to use the built-in generated Doraemon-style tune.
  // Point at your own mp3 in /media to replace it for every visitor.
  THEME_URL: "",

  // --- Final screen ---
  FINAL_TEXT: "Love you ❤️<br>Happy 21 🎂",

  // --- Love letter (scroll-reveal page) ---
  // h = big centered heading, t = paragraph, m = a photo/video slot
  LETTER: [
    { h: "A letter for you 💌" },
    { t: "Scroll slowly… every word is for you 👇" },
    { t: "Dear birthday star, today you turn 21, and the world got a little brighter the day you arrived." },
    { m: 1 },
    { t: "Thank you for every laugh, every silly fight, and every memory that makes me smile." },
    { m: 1 },
    { t: "May your life be full of magic, just like Doraemon’s pocket. Wish big, and I’ll be right beside you." },
    { h: "Love you ❤️ Happy 21 🎂" }
  ],

  /* -------------------------------------------------------------
     PERMANENT MEDIA — fill these in with your own filenames once
     you've dropped the files into /media. Leave as null for an
     empty, tappable upload box instead.
     ------------------------------------------------------------- */
  MEDIA: {
    // one entry per memory-grid slot (length should match MEMORY_SLOTS)
    memories: [null, null, null, null, null, null],
    // one entry per diary page (length should match DIARY.length)
    diary: [null, null, null],
    // one entry per { m:1 } slot in LETTER, in order
    letter: [null, null]
  }
};
