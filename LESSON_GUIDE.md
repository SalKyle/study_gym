# The lesson standard

Every library lesson must meet this standard. The reference lesson is
`content/lessons/tmua.paper-2-the-logic-of-arguments.if-a-then-b.md`: read it before writing a new one and match or beat its depth.

## Who the lesson is for
One ambitious student aiming for Cambridge Computer Science, studying alone on a phone in 30-minute blocks. The lesson replaces a teacher. Write as the best teacher in England would for a gifted pupil: no gaps, no hand-waving, no "it can be shown that".

## What every lesson contains
1. **Objectives and prerequisites** as bullet lists.
2. **Teaching sections** (each a level-1 heading), together at least **5,000 words** of teaching, more for big topics:
   - why the topic matters and where it is examined;
   - intuition before formalism, then precise definitions;
   - full derivations and proofs of every result used (or an explicit note that a proof is beyond the course, with the idea of it);
   - the hardest idea explained at least two different ways (algebraic, visual, worked numerically);
   - "Pause and predict" retrieval prompts inside the teaching;
   - how the topic is examined, with a method for each question type;
   - links to neighbouring topics.
3. **Worked examples**: at least 4, rising from d1 to d3, each with a complete model solution written the way the mark scheme wants it set out.
4. **At least one stretch problem** (TMUA, MAT, STEP, Olympiad or Tripos flavour as fits the track).
5. **Common mistakes, Exam technique, Board notes** (where AQA, Edexcel and OCR differ, or TMUA versus A level), **Connections, Summary, Sources**.
6. **Retrieval**: at least 8 short Q/A cards.
7. **Questions**: at least 20, at least 3 of them written with mark schemes (M1/A1/B1 style). Mix difficulties. TMUA tracks use 5 to 8 option multiple choice like the real paper.
   - **Whole-lesson coverage**: tag every question with `sec=<n>`, the teaching section it tests. Every teaching section must have at least one question, so the questions test the whole lesson, not just its main idea.
   - **Detail questions**: at least 6 tagged `kind=detail`, testing the specific things that slip from memory: names of methods and errors, exact conditions, exceptions, boundary cases, the key numbers from the worked examples. These sit alongside the general questions and make the check genuinely demanding.

## Accuracy rules
- Check every numerical answer by computation (run code) before writing it in.
- Every multiple-choice question has exactly one correct option, and the explanation says why each tempting wrong option is wrong.
- Write original questions in the style of the real exams. Never copy past paper questions word for word; refer to official papers by name instead.
- Base specification content on the official specifications and notes (UAT-UK TMUA specification and notes, AQA 7357/7367, Edexcel 9MA0/9FM0, OCR H240/H245/H446, Cambridge course pages). List what you used under Sources.
- British English. No em dashes. LaTeX in `$...$` and `$$...$$`. Code in fenced blocks.

## File format
See the comment at the top of `www/lesson.js`. File name is `<topic id>.md`, and the id must exist in `www/curriculum.json`. Question ids must be unique within the lesson and must never be reused for a different question in a later version (review history is keyed by them).

## Projects
Projects follow PROJECT_GUIDE.md.

## Process for each lesson
1. Pick the next topic: `node tools/content.mjs --next 5`.
2. Read the official specification wording for the topic and any official notes.
3. Write the lesson.
4. Check every answer by computation.
5. Run `node tools/content.mjs --strict` and fix every error and depth warning.
6. Commit with the message `Lesson: <title> (<track>)`.

## Updating a lesson
Increase `version`, update `updated`, keep existing question ids for questions that are unchanged, and give new ids to new or substantially changed questions.
