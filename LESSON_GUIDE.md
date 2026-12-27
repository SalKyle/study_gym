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
   - **Visual aids**: at least **3** `::: viz` blocks inside the teaching sections, at least **2** of them interactive (any kind except `svg`). Put each one exactly where it teaches its point, and give it a caption that tells the student what to do or notice ("Drag x until you find a counterexample"), not just what it is. Aim for one visual for every major idea; the hardest idea should always have one. See "Visuals" below.
3. **Worked examples**: at least 4, rising from d1 to d3, each with a complete model solution written the way the mark scheme wants it set out.
4. **At least one stretch problem** (TMUA, MAT, STEP, Olympiad or Tripos flavour as fits the track).
5. **Common mistakes, Exam technique, Board notes** (where AQA, Edexcel and OCR differ, or TMUA versus A level), **Connections, Summary, Sources**.
6. **Retrieval**: at least 8 short Q/A cards.
7. **Questions**: at least 20, at least 3 of them written with mark schemes (M1/A1/B1 style). Mix difficulties. TMUA tracks use 5 to 8 option multiple choice like the real paper.
   - **Whole-lesson coverage**: tag every question with `sec=<n>`, the teaching section it tests. Every teaching section must have at least one question, so the questions test the whole lesson, not just its main idea.
   - **Detail questions**: at least 6 tagged `kind=detail`, testing the specific things that slip from memory: names of methods and errors, exact conditions, exceptions, boundary cases, the key numbers from the worked examples. These sit alongside the general questions and make the check genuinely demanding.

## Visuals
Students understand faster when they can see and play with an idea. Choose the kind that fits the idea:

| Idea | Kind | Example head and body |
|---|---|---|
| A function, family of graphs, transformation, tangent, area | `plot` | `::: viz plot x=-4:4 y=-3:6 \| Change a and watch the vertex move` then `y = a*(x-h)^2 + k`, `param a = 1 [-3, 3]`, `param h = 0 [-3, 3]`, `param k = 0 [-3, 3]` |
| Inequalities, conditions, implication, counterexamples, solution sets | `numberline` | `::: viz numberline from=-6 to=6 int=no` then `A: x^2 > 9`, `B: x > 3` (two conditions check A ⇒ B live) |
| Sets, events, logic as regions, probability of unions | `venn` | `A: label`, `B: label`, optional `C: label`, `subset: A in B`, `check: A and not B` (shade-to-answer), `preset: A or B \| Union` |
| Logical equivalence, compound statements | `truthtable` | `::: viz truthtable vars=p,q quiz=yes` then one column per line, e.g. `p -> q`, `not q -> not p` |
| Matrices, linear maps, determinants, eigenvectors | `matrix` | `::: viz matrix a=2 b=1 c=1 d=2` |
| Normal, binomial, Poisson probabilities | `distribution` | `::: viz distribution dist=binomial n=12 p=0.3 a=2 b=5` |
| Sorting algorithms, invariants | `sort` | `::: viz sort algo=quick data=7,2,9,4,1,8,3` |
| Graph search and shortest paths | `graph` | `::: viz graph algo=dijkstra start=A` then edges `A-B 4`, `A-C 1` |
| Clustering, iteration to convergence | `kmeans` | `::: viz kmeans k=3 clusters=3 seed=7` |
| Correlation, least squares, outliers, leverage | `regression` | `::: viz regression points="1,2 2,3 3,5 4,4"` |
| A derivation, proof or algorithm trace to reveal step by step | `steps` | body parts split by `--- step`, Markdown and LaTeX in each |
| A labelled diagram nothing above can draw (circuit, tree, memory layout, triangle) | `svg` | body is a hand-written `<svg viewBox=...>` using `currentColor` so it works in dark mode |

Expressions use `+ - * / ^`, `sqrt abs sin cos tan exp ln log floor`, `pi e`, comparisons `< <= > >= = !=` and logic `and or not -> <->`. Write multiplication explicitly (`2*x`, not `2x`). The build checks every visual and fails on an unknown kind or an expression it cannot read, so run `--strict` after adding them. Visuals sit inside teaching sections only (not inside worked examples).

## Free resources (`content/resources.json`)
The catalogue lists the best free courses, books, notes, problem sets and past papers for every unit, each with a "fastest route" (reading beats watching). When writing a lesson:
- Read the catalogue entries for the topic's unit and use them: cite the specific chapter, lecture or reading in **Sources** (for example "MIT 6.006 Spring 2020, Lecture 9 notes: BFS", "Book of Proof, Chapter 2").
- If you find a better free resource while researching, add it to the catalogue: an object with `id`, `title`, `by`, `type` (video, book, notes, problems, course, channel or papers), `url`, `units` (`"<track>|<unit name>"`, or `"<track>|*"` for the whole track), optional `topics` (topic ids it fits especially well), `about` and optional `fast`. Only add a URL you have opened or seen in a search result in this run; never type one from memory. Never add pirated material.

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
3. Read the catalogue entries for the unit (`content/resources.json`) and the best of those resources for the topic.
4. Write the lesson, including its visuals.
5. Check every answer by computation, including any numbers a visual's caption claims.
6. Run `node tools/content.mjs --strict` and fix every error and depth warning.
7. Commit with the message `Lesson: <title> (<track>)`.

## Updating a lesson
Increase `version`, update `updated`, keep existing question ids for questions that are unchanged, and give new ids to new or substantially changed questions.
