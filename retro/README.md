# Interactive CV · Francisco Alfredo Sabena

A six-chapter "short film" CV: MS-DOS → Windows 98 → XP → Vista → Ubuntu → macOS.
Vanilla HTML/CSS/JS, no build step. Open `index.html` in a browser.

## Files
- `index.html` – shell: header (chapters, EN|ES, mute, PDF) and the stage.
- `style.css` – one section per era (search for `Windows XP`, `macOS`, …).
- `script.js` – everything else, in numbered sections:
  1. `PDF`, `CH`, `T` (all copy, EN + ES) · 1b. `T2` (copy for chapters 3–6), `CONTACT`, `CV` (CV data, verbatim)
  3. Audio (WebAudio synth, no files) · 4. `Seq` (typing, beats, skip)
  7. Scenes: `sceneDOS`, `sceneW98`, `sceneXP`, `sceneVista`, `sceneLinux`, `sceneMac`
  8. Router (`go(id)`), HUD · 9. Input (skip, easter eggs)
- `assets/photo.jpg` – used in the macOS chapter.

## Common edits
- **Change any text:** edit `T` / `T2` (story copy) or `CV` (CV facts). Always edit EN and ES together.
- **Update the CV:** edit `CV.en` and `CV.es`, and replace the PDFs in the repo root
  (`CV-Francisco-Alfredo-Sabena-EN.pdf` / `-ES.pdf`). The paths live in `PDF` at the top of `script.js`.
- **Jump to a chapter while working:** `index.html#1` … `#6` (one click/key on the power screen, then it goes there).
- **Typing speed:** the third argument of `seq.typeInto(...)` or `speed` in `term.type(...)` (ms per character).
- **Sounds:** `SFX` in section 3 (plus `chimeXP`, `chimeUbuntu`, `chimeMac`… in 7b).

## Behaviour
- Any key or tap skips only the part being typed. Language switch re-renders the current chapter already typed.
- Easter eggs: type `prehistorik` anywhere; DOS prompt: `help`, `whoami`, `cd..`, `dir`, `win`; Linux prompt: `ls`, `cat career.log`, `sudo`, `exit`.
- `prefers-reduced-motion`: no flicker/scanlines, text appears line by line.

## Publishing
It lives in `/retro`, so the current site is untouched. To make it the main page, move these files to the repo
root and change the `PDF` paths (and the two links in `index.html`) from `../CV-…pdf` to `CV-…pdf`.
