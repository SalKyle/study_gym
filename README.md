# Study Gym

A personal study app laid out like a training log: short daily sessions, in-depth lessons, spaced-repetition reviews, timed mocks and progress tracking. It runs fully offline on Android and on Windows or macOS. No account and no server.

Tracks: TMUA, A-level Maths, A-level Further Maths, OCR A-level Computer Science, Data Science and Machine Learning, Cambridge Computer Science Part IA, and university computer science (Cambridge Part IB, MIT and Stanford core courses). 449 topics in total.

## Install
Open the latest release on this repository:
- **Android**: download `study-gym.apk` on your phone and open it. Allow installs from your browser if Android asks.
- **Windows**: the `.msi` or `-setup.exe` file.
- **macOS**: the `.dmg` file (right-click, Open the first time, because the app is not notarised).

Installing a newer build over an older one keeps your progress.

## How it works
- **Projects** are Markdown files in `content/projects`: mini projects to apply a topic and major projects for GitHub, each with a rubric and reviewer questions. Critique comes from Claude (with an API key) or by copying your work into a Claude chat.
- **Free resources** (`content/resources.json`): a checked catalogue of free university courses, textbooks, notes, problem sets and past papers for every unit, shown on each topic page and in Syllabus, Free resources library. For any video, paste its YouTube transcript and the app turns it into notes (with Claude) or cleaned readable text (without).
- **Visuals**: lessons contain interactive illustrations (`::: viz` blocks, drawn by `www/viz.js`): graphs with sliders, number lines that test implications, Venn diagrams to shade, truth tables to fill in, matrix transformations, probability distributions, sorting and graph-search step-throughs, k-means, least squares, and step-by-step reveals.
- **Lessons** are Markdown files in `content/lessons`, written to the standard in `LESSON_GUIDE.md`. They are checked and bundled into the app at build time, so every push to `main` produces new installers with the latest lessons.
- **Optional Claude**: with your own Anthropic API key (entered in More), the app can write lessons for topics not yet in the library, write fresh questions, mark written answers and act as a tutor. Without a key, written answers are self-marked against the mark scheme.
- **Storage** is IndexedDB on the device, designed to stay small and fast for years:
  - one record per topic for progress (at most 392);
  - one record per topic holding all its review cards, which store only a question id and review dates (at most 392);
  - one record per month for daily logs (60 over five years);
  - one small due index, so start-up reads only the index, topic progress and the current month;
  - one record per mock.
  Five years of daily use comes to under a thousand records and a few megabytes.
- **Topic ids are permanent.** Rename a topic by changing its `name` only. If topics are merged, add `"oldId": "newId"` to `aliases` in `www/curriculum.json` and progress moves across automatically.
- **Backup**: More, Back up now. The same file restores progress on another device.

## Build it yourself
```
npm ci
node tools/content.mjs           # check and bundle lessons
npx serve www                    # try it in a browser
npx cap add android && npx cap sync android && (cd android && ./gradlew assembleDebug)
npx tauri build                  # desktop app (needs Rust)
```
The Android build is signed with the debug key in `tools/debug.keystore` so that updates install over each other. For a store release, create a private release key instead.

## Tech
Plain JavaScript with no build step (`www/`), Capacitor 7 for Android, Tauri 2 for desktop, KaTeX for maths, marked and DOMPurify for Markdown. GitHub Actions builds everything (`.github/workflows/build.yml`).

## Listen mode

Every lesson has a **Listen** button. The app reads the lesson aloud with the device's own voice, highlights the sentence being read and shows it as a large caption, so you can follow on a treadmill or a stair machine. Maths is spoken properly (Speech Rule Engine turns KaTeX's MathML into words: "x squared over 2"), code, tables and diagrams are announced rather than read, and recall cards pause so you can answer before the answer is read. Controls: speed 0.8× to 2×, previous and next sentence, next section; tap any paragraph to read from there. Your place is saved per lesson. Nothing is generated per lesson: the spoken script is built on the device when you press play, so new lessons are listenable as soon as they arrive. On Android the screen stays awake while listening.
