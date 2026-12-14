# Davar Hebrew

A free, installable web app (PWA) for learning to read the Hebrew Bible:
picture lessons with audio, listen-and-tap practice, spaced review, a speaking coach, an AI tutor you can talk with,
an alphabet guide (every letter and vowel mark, with audio), letter naming, tracing, and writing practice, and Scripture reading with tap-to-gloss.
No accounts or server; progress stays on each device.

## Files

- `index.html`, `styles.css`, `app.js` — the app
- `data/lessons.js` — all lesson content (add new lessons here)
- `data/alphabet.js` — the alphabet guide: letters, final forms, vowel marks
- `img/` — lesson illustrations (WebP, 512px), one per word or scene
- `audio/` — one `.mp3` per word or sentence, named to match each item's `audio` field
- `sw.js` — offline support (generated; see below)
- `worker/` — the AI tutor relay (Cloudflare Worker); setup steps in `worker/README.md`
- `manifest.webmanifest`, `icons/` — install-to-home-screen setup
- `CURRICULUM.md` — the scope and sequence

## Adding a lesson

1. Add the lesson object to `data/lessons.js`.
2. Put its audio clips in `audio/` and its pictures in `img/` (set each item's `img`).
3. Run `python tools/make_sw.py` so the new files work offline.
4. Add its Drive track to `drive/` and its length to `DRIVE_LEN` in `app.js` (see Drive mode below).

A "Read it yourself" lesson has `reading: "<passage id>"` and no items. Add the passage to `DAVAR_PASSAGES`
(its `ref`, a short `title` for the Read tab, the capstone `lesson` id, and the `heb`/`done` text for the completion card),
and its verses to `DAVAR_READINGS` with `passage` set to that id. When a unit reaches new verses, update `DAVAR_COURSE.reads`;
the welcome, About, Home and course-complete text use it. The Read tab shows the first passage to everyone and each later
passage once its lesson is unlocked; `#read-<passage id>` opens one directly.

## Trying it on your computer

From this folder run `python -m http.server 8000`, then open http://localhost:8000.
(Opening `index.html` directly from disk won't load the audio or offline support.)

## Publishing for free

Any static host works. Two good options:

- **Cloudflare Pages**: create a project, choose "Upload assets," and drag in this folder.
- **GitHub Pages**: push this folder to a repository and turn on Pages in its settings.

## Notes

- The AI tutor uses Google Gemini through the relay in `worker/`. Replies can be read aloud with the phone's built-in voices.

- The speaking coach uses the browser's built-in speech recognition (Chrome sends audio to Google,
  Safari to Apple). It needs an internet connection and a secure page (https or localhost).
  It checks against modern Israeli pronunciation and can't judge fine vowel sounds.
- The writing checker compares your drawing with every letter. It catches wrong shapes well but can't
  always tell look-alikes apart (ב/כ, ד/ר, ה/ח/ת, ו/ז/ן, ס/ם), so it shows the outline to compare.

- Audio is an ElevenLabs voice in modern Hebrew pronunciation. Verse English follows the ESV.
- Support: the ❤ button and #support page link to PayPal (https://paypal.me/JonesMatthewS); a one-time thank-you shows after each unit.
- #about explains the method, privacy, and who made it; first-time visitors see a welcome card on Home.
- Illustrations are made with OpenArt (Nano Banana 2) in one clay style, using a single reference image so the set stays consistent. Full-size originals are kept outside the repo in `D:\Dev\_davar_art`.

## Drive mode
`#drive` plays one prebuilt MP3 per lesson from `drive/` (hands-free, works with the screen locked and from steering-wheel or lock-screen controls through the Media Session API). The tracks aren't precached. They stream, or the app saves them into the `davar-drive-v1` cache when someone taps "Save lessons for offline."
Each track has three parts: hear the Hebrew then the English; hear the English, pause, then the Hebrew; hear the Hebrew, pause, then the English.
To rebuild after adding a lesson, record the English lines with ElevenLabs, split them on silence, and concatenate them with the Hebrew clips from `audio/` (the scripts used for this live in the working notes). Then update `DRIVE_LEN` in app.js.
