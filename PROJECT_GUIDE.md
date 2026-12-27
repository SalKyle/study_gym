# The project standard

Projects are where learning becomes ability. Lessons teach; projects make the student apply ideas to situations they have not seen, defend their choices, and be judged like real work. The student writes every word and every line of code. The app and Claude only brief and critique.

Reference projects: `content/projects/proj.cs.society-booking-design.md` (mini) and `content/projects/proj.cs.society-booking-platform.md` (major). Match their specificity.

## Kinds
- **Mini** (2 to 8 hours): tests one cluster of topics in a fresh scenario. At least 450 words. Usually no GitHub deliverable.
- **Major** (20 to 80 hours): a substantial piece of work that goes on GitHub and would impress an admissions tutor, an interviewer or an employer. At least 900 words. Has milestones and measurable success metrics.

## By subject
- **Mathematics**: prove, derive, investigate. Minis prove or break conjectures, derive results several ways, or find and fix errors in proofs. Majors replicate a body of results or a classic paper as a LaTeX write-up (with a companion program where it helps), or attack a genuinely hard problem with partial results stated honestly.
- **Computer science**: design and build. Minis are scenario-based designs (systems, algorithms, data models) with explicit numbers, constraints and users, where the student must justify every choice. Majors build real systems with requirements, a budget of available resources, metrics to hit and named users, and prove the metrics with measurements.
- **Data science**: question, analyse, validate. Minis validate methods on simulated data with a known truth before trusting them, or answer a concrete question with a defensible analysis. Majors are reproducible studies on public data, written up like a methods paper.

## Required sections (level-1 headings)
Scenario, Requirements, Constraints and resources, Users (where there are users), Deliverables, Milestones (major), Success metrics, **How you will be critiqued** (the rubric, at least 4 criteria, one bullet each in the form `Criterion: what excellent looks like`), **Questions a reviewer will ask** (at least 4, the hard ones), Hints, Stretch, References. A "Background you need" section is welcome.

## Rules
- Front matter: id (`proj.<subject>.<slug>`), title, kind, subject (maths, cs or ds), track, topics (comma-separated topic ids from www/curriculum.json, preferably topics that already have lessons), hours, github (yes or no), updated.
- Scenarios are concrete and realistic, with real numbers. Prefer scenarios close to the student's world: a university, a student society, a pharmacy, a stem cell lab, a Nigerian small business.
- Never use private or workplace data. Public datasets and simulated data only.
- Maths claims in briefs must be checked; if a brief contains a mix of true and false statements, verify which are which by proof or computation before publishing.
- Run `node tools/content.mjs --strict` and fix every error.
