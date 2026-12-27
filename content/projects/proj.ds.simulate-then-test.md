---
id: proj.ds.simulate-then-test
title: Simulate first, then test: did the new timetable reduce lateness?
kind: mini
subject: ds
track: ds
topics: ds.statistics-foundations.hypothesis-testing-and-p-values, ds.statistics-foundations.resampling-bootstrap-and-permutation-tests, ds.statistics-foundations.estimation-and-confidence-intervals, ds.experimental-design-and-causal-i.design-of-experiments-and-a-b-testing
hours: 5
github: no
updated: 2026-12-27
---
# Scenario
A sixth-form college changed its timetable so that first period starts 20 minutes later. The head wants to know whether students now arrive late less often. Before you analyse any real data, a good data scientist checks that their method can recover an answer they already know. So in this project you will build the data yourself, with a true effect that you choose, and see whether your analysis finds it, how often, and how wrongly it can behave.

# Requirements
1. Write a simulation (Python or R, fixed random seed) of 300 students over 30 school days before and 30 after the change. Each student has their own baseline lateness probability (draw it from a Beta distribution), and the change multiplies everyone's odds of lateness by a factor you choose (for example 0.7). Include one realistic complication of your choice: a two-week bus strike in the "after" period, a few chronically late students, or exam weeks with less lateness.
2. Analyse your simulated data three ways: a naive two-proportion z-test on all student-days; a paired analysis per student (each student compared with themselves); and a permutation or bootstrap approach.
3. For each method, report the estimated effect, a 95% confidence interval and a p-value, and say whether the interval contains your true effect.
4. Repeat the whole simulation 1,000 times. For each method, report how often the 95% interval contains the truth (coverage) and how often you detect the effect (power). Repeat with a true factor of 1.0 (no effect) and report the false positive rate.
5. Explain, in plain English for the head, which method you would trust on real data and why.

# Constraints and resources
Your own laptop, Python with NumPy, pandas and SciPy, or R. No real student data.

# Deliverables
A short report (800 to 1,200 words) with one table of coverage, power and false positive rate per method, one figure, and the key code. Paste the report and a link or the code into the project page.

# Success metrics
- Your preferred method has coverage close to 95% and a false positive rate close to 5% when there is no effect.
- You can explain why the naive test misbehaves when students differ from each other.

# How you will be critiqued
- Simulation design: the data-generating process is realistic, clearly stated, reproducible with a seed, and includes a genuine complication.
- Correct inference: each test is applied correctly, assumptions are stated, and the paired structure is respected where it matters.
- Validation by repetition: coverage, power and false positive rate are computed properly from repeated simulations, with enough repetitions.
- Interpretation: conclusions follow from the numbers, uncertainty is communicated honestly, and the advice to the head is clear and non-technical.
- Code quality: readable, seeded, and runnable from start to finish.

# Questions a reviewer will ask
- Why might the naive z-test give intervals that are too narrow here?
- What does your complication do to each method, and could it fake an effect?
- If the head's real data showed a p-value of 0.04, what exactly would you tell them, and what would you not tell them?
- How would a randomised design (for example trialling the timetable in half the year groups first) change your analysis?

# Hints
- Lateness on different days for the same student is not independent. That is the heart of the project.
- A permutation test that shuffles the before and after labels within each student respects the pairing.

# Stretch
Fit a mixed-effects logistic regression with a random intercept per student, and compare its estimate and coverage with your other methods.

# References
- Berkeley Data 8 textbook, chapters on A/B testing and the bootstrap.
- Any standard text on mixed-effects models, for the stretch.
