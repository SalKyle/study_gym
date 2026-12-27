# Parallel lesson writers

Seven scheduled writers run at the same time, one per track: `tmua`, `alm`, `afm`, `ocs`, `ds`, `cam1`, `uni`. Each writer works **only** on its own track and only on lesson files. This file is the procedure every run follows. `LESSON_GUIDE.md` is the standard every lesson meets; nothing here relaxes it.

## One run
1. **Set up.** Clone `SalKyle/study_gym` (main), run `npm ci` if `node_modules` is missing, and read `LESSON_GUIDE.md` in full. Read one finished lesson in your track if there is one (otherwise `content/lessons/tmua.paper-2-the-logic-of-arguments.contrapositive-of-a-statement.md`) to see the level expected.
2. **Pick topics.** Run `node tools/content.mjs --next 2 --track <track>`. If it prints `REMAINING in <track>: 0`, the track is finished: turn your own scheduled task off and stop.
3. **Claim them first.** For each topic id, write `content/claims/<topic id>.claim` containing the current UTC time in ISO format on the first line. Commit only those files (`Claim: <ids>`), `git pull --rebase`, and push straight away. If the push fails because someone else claimed the same topic, pull, rerun step 2 and claim again. A claim reserves a topic for 3 hours.
4. **Research.** Read the official specification or syllabus for the topic, the entries for its unit in `content/resources.json`, and the best of those resources. Cite the specific chapter, lecture or reading in **Sources**.
5. **Write** each lesson to `content/lessons/<topic id>.md`, to the full standard in `LESSON_GUIDE.md`: 5,000+ words of teaching, 4+ worked examples, a stretch problem, 20+ questions (3+ written with mark schemes, 6+ `kind=detail`, every question tagged `sec=`, every teaching section covered), 8+ retrieval cards, and 3+ `::: viz` visuals of which 2+ are interactive, each with a caption telling the student what to do or notice.
6. **Check everything by running it.** Every numerical answer, every number in a caption, every worked example: compute it with code. Code in lessons must run: Python with public or simulated data only (never workplace data); OCaml by installing it (`apt-get update && apt-get install -y ocaml-nox`) and running every snippet in the toplevel; Little Man Computer and pseudocode by simulating them. Fix anything that disagrees.
7. **Validate.** `node tools/content.mjs --strict` must report 0 failed and 0 below standard. Remove any em dashes. British English throughout.
8. **Publish.** In one commit per lesson, add the lesson and delete its claim file (`Lesson: <title> (<track name>)`). `git pull --rebase`, then push. Then check the GitHub Actions run for your push (use `gh api repos/SalKyle/study_gym/actions/runs`; `gh run` commands that use GraphQL are blocked). If it fails because of your file, fix it and push again. A failure caused by another track's file is not yours to fix: note it in your summary.

## Rules that keep parallel writers out of each other's way
- Touch only `content/lessons/<your topic ids>.md` and `content/claims/<your topic ids>.claim`. Do not edit `content/resources.json`, the guides, the app, the tools, the curriculum, projects or other tracks' lessons. If you find a resource worth adding to the catalogue, name it with its URL in your run summary instead.
- Never write a topic that already has a lesson file or a fresh claim by another run.
- Two lessons per run, at full quality. Never shorten a lesson or skip checks to fit more in. If time runs short, push the lesson that is finished and leave the other's claim to expire.
- Never commit secrets, API keys or workplace data.

## Summary at the end of each run
Lessons added (title, words, questions, visuals), anything checked and corrected, resource suggestions, and the CI result.
