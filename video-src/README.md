# How the films are made

- `films.js` holds the words and scenes. `characters.js` draws Mira and Kavi.
- `audio.py` makes the voice, music and sounds. It uses a macOS voice, which you can replace with a recording.
- `film.html` draws each frame. `render.mjs` joins picture and sound.

You need macOS, ffmpeg, Python with numpy and scipy, and puppeteer-core. The page screenshots in `shots/` and the fonts in `fonts/` are not in the repository.

Put finished films in `public/videos` and their lengths in `seed/films.json`.
