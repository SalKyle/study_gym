---
id: proj.cs.logic-engine-sat-solver
title: Major project: a logic engine and SAT solver that checks TMUA logic, measured on the phase transition
kind: major
subject: cs
track: uni
topics: tmua.paper-2-the-logic-of-arguments.if-a-then-b, tmua.paper-2-the-logic-of-arguments.a-if-b-and-a-only-if-b, tmua.paper-2-the-logic-of-arguments.converse-of-a-statement, cam1.discrete-mathematics.propositional-logic-and-proof, uni.logic-and-proof.logic-and-proof-resolution, uni.algorithms-mit-6-006-and-6-046-s.np-completeness-and-reductions
hours: 40
github: yes
updated: 2026-12-27
---
# Scenario
A sixth-form maths department of four teachers runs a TMUA club for 30 students. Every week the teachers write logic questions by hand ("which of these is equivalent to *P only if Q*?", "which of these statements must be true?") and every term at least one published answer turns out to be wrong, because nobody checked the keys mechanically. The head of department has asked you to build them a tool: type in statements in plain structured form, and the tool decides equivalence, finds counterexamples, and checks "must be true" questions. Underneath, it needs a real satisfiability (SAT) solver, because a question with many atomic statements, or a timetabling constraint the department also wants to try, is too large for truth tables.

This is the project where the logic lessons become software, and where the software teaches you something the lessons cannot: that checking logic is, in general, one of the hardest problems in computer science. You will build the engine, prove it correct on everything small enough to check exhaustively, and then measure how it behaves on hard random instances, reproducing one of the best-known experiments in the study of algorithms.

# Background you need
A propositional formula is built from variables with not, and, or, implies and iff. It is **satisfiable** if some assignment of true and false to its variables makes it true. Two formulas $\varphi$ and $\psi$ are equivalent exactly when $\lnot(\varphi \leftrightarrow \psi)$ is unsatisfiable, and a set of premises entails a conclusion $C$ exactly when the premises together with $\lnot C$ are unsatisfiable. So one SAT solver answers every question type the department writes. A truth table with $n$ variables has $2^n$ rows, so exhaustive checking stops being practical somewhere around $n = 25$. Real solvers convert the formula to conjunctive normal form (CNF) and search with the DPLL algorithm: choose a variable, assign it, simplify, propagate any clause that has been reduced to a single literal (unit propagation), and backtrack on contradiction. SAT was the first problem proved NP-complete (Cook 1971, Levin 1973), so no known algorithm is fast on every input, yet modern solvers handle industrial instances with millions of clauses. Random 3-SAT shows why both facts are true: with $n$ variables and $m = rn$ random three-literal clauses, formulas are almost always satisfiable for small $r$, almost always unsatisfiable for large $r$, and hardest near a sharp threshold, which experiments place at about $r \approx 4.27$ for large $n$.

# Requirements
1. **Parser.** Read formulas in a plain syntax (`not`, `and`, `or`, `->`, `<->`, brackets, variable names) and also the English templates the department uses: "A if B", "A only if B", "A unless B", "A is necessary for B", "A is sufficient for B", "only A are B". Each template must map to the translation given in the library lessons, and the mapping must be covered by tests.
2. **Truth-table engine.** Evaluate any formula on all assignments; print a truth table; decide equivalence, satisfiability and validity by enumeration for up to 20 variables.
3. **Statement family.** Given an implication, generate its converse, inverse, contrapositive and negation, and report which are equivalent to the original. Prove in your write-up, not just test, that the contrapositive is always equivalent and the converse is not.
4. **CNF conversion.** Implement both the naive distributive conversion and the Tseitin transformation. Show on a family of formulas that the naive method can blow up exponentially (for example $(x_1 \land y_1) \lor (x_2 \land y_2) \lor \cdots \lor (x_k \land y_k)$ produces $2^k$ clauses) while Tseitin stays linear, and explain why Tseitin's output is equisatisfiable but not equivalent.
5. **DPLL solver** with unit propagation, pure literal elimination (optional), a branching heuristic of your choice, and a returned satisfying assignment or a verdict of unsatisfiable. Read and write the standard DIMACS CNF format so you can compare with other solvers.
6. **Question checker.** Given a multiple-choice question as premises plus options, report for each option whether it must be true, could be true, or cannot be true, with a counterexample assignment for every "need not be true" verdict. Run it on the 20 or more logic questions in the library lessons (*If A then B*, *A if B and A only if B*, *Converse of a statement*) that can be expressed in propositional form, and report every disagreement with the published key.
7. **Experiment.** Reproduce the random 3-SAT phase transition: for $n = 20, 50, 100$ and ratios $r$ from 3.0 to 6.0 in steps of 0.2, generate at least 100 formulas per point, record the fraction satisfiable and the median and 90th percentile solving time (or number of branching decisions, which is machine-independent).
8. **Hard family.** Encode the pigeonhole principle (put $n + 1$ pigeons in $n$ holes, no two sharing) as CNF and measure how your solver's decisions grow with $n$. For $n = 8$ the encoding has 72 variables and $9 + 8\binom{9}{2} = 297$ clauses; check your generator against these counts.

# Constraints and resources
- Language: Python 3 (no SAT libraries inside your solver). You may install PySAT or pycosat **only** as a reference to test against.
- Hardware: your own laptop or phone-plus-cloud notebook; report the machine you timed on.
- Time: about 40 hours over 5 to 6 weeks.
- Budget: £0. GitHub, free CI and the free tier of any notebook service.
- Data: only generated formulas and the questions in the library lessons. No exam board content beyond short references by name.

# Users
The four maths teachers (comfortable with logic, not with code: they need a command-line tool or a single-page interface with clear output), the 30 students (who will use the checker to test their own answers and need counterexamples explained in words), and you as maintainer six months from now.

# Deliverables
- A public GitHub repository with the package, a README with installation and three worked examples, unit tests, and CI running the tests on every push.
- `CORRECTNESS.md`: the exhaustive cross-check method and results, the reference-solver comparison, and your written proofs for requirement 3 and for the soundness of unit propagation.
- `EXPERIMENT.md`: the phase-transition graphs (fraction satisfiable against $r$ for each $n$; median decisions against $r$ on a log scale), the pigeonhole growth table, method, machine, and an honest discussion.
- `CHECKED_QUESTIONS.md`: every library question you checked, its encoding, your tool's verdicts and any disagreements.
- A one-page user guide for the teachers.
- Paste the repository link and your headline numbers into the project page.

# Milestones
1. Weeks 1 to 2: parser with English templates, truth-table engine, statement family, tests.
2. Week 3: CNF conversion (both methods) and DPLL with unit propagation; DIMACS input and output.
3. Week 4: exhaustive cross-check and reference comparison; question checker run on the library questions.
4. Week 5: phase-transition and pigeonhole experiments, graphs.
5. Week 6: write-ups, user guide, buffer.

# Success metrics
- **Correctness**: zero disagreements between DPLL and the truth-table engine on at least 10,000 random formulas with up to 12 variables, and zero disagreements with a reference solver on at least 1,000 random 3-SAT instances with $n = 50$.
- **Every satisfying assignment returned is verified** by evaluating the original formula, in every test run.
- **Speed**: median solving time under 10 seconds for random 3-SAT with $n = 100$ at $r = 4.26$ in pure Python (a straightforward DPLL with unit propagation solves $n = 75$ at this ratio in well under a second on a typical laptop, so this is achievable with care).
- **Experiment**: the 50% satisfiable point is reported for each $n$ with a confidence interval, and the curves visibly sharpen as $n$ grows.
- **Question checker**: all checked library questions agree with their keys, or each disagreement is explained.

# How you will be critiqued
- Correctness evidence: the solver is shown to be right by exhaustive and reference testing with recorded results, not by a handful of examples, and every returned model is checked.
- Logic and proofs: the English-template translations match the lessons exactly, and the proofs (contrapositive equivalence, converse non-equivalence, unit propagation soundness, Tseitin equisatisfiability) are complete and in your own words.
- Algorithm and engineering quality: clean data structures for clauses and assignments, a justified branching heuristic, tests and CI, and no dead code.
- Experimental method: instances generated reproducibly with recorded seeds, enough samples per point, machine-independent measures alongside times, and graphs that a reader can interpret without the text.
- Honesty and analysis: the write-up says where the solver is slow and why, relates the hardness peak and the pigeonhole growth to NP-completeness and to resolution lower bounds accurately, and does not overclaim.
- Usefulness to the users: the teachers can install it from the README and check a question in under five minutes, and counterexamples are explained in words students understand.

# Questions a reviewer will ask
- How do you know your solver never says "unsatisfiable" when the formula is satisfiable? A returned model can be checked; an unsatisfiable verdict cannot. What evidence do you have?
- Why is the hardest point near $r \approx 4.27$ rather than at the largest $r$, where formulas have the most clauses?
- Your timing curves: are they measuring the algorithm or Python overhead? Show the same curve in branching decisions.
- Tseitin's CNF is not equivalent to the original formula. Why is it still correct to use it for every question type your checker answers?
- Why does the pigeonhole family stay hard for DPLL even though a human sees at once that it is unsatisfiable, and what does Haken's 1985 result on resolution say about this?
- If the department typed "A only if B" and your tool read it as $B \Rightarrow A$, which test would have caught it?

# Hints
- Represent literals as non-zero integers ($+3$ for $x_3$, $-3$ for not $x_3$), as DIMACS does; a clause is a list of literals.
- Write the truth-table engine first and use it as the oracle for everything else.
- Count decisions and propagations inside the solver; they make graphs you can trust across machines.
- For the question checker, a premise list $P$ and option $C$: $C$ must be true iff $P \land \lnot C$ is unsatisfiable; $C$ could be true iff $P \land C$ is satisfiable.
- Seed every random generator and store the seed with each result.

# Stretch
Turn DPLL into a conflict-driven clause-learning (CDCL) solver with two-watched-literal propagation and restarts, and show with measurements how far the $n$ you can solve at $r = 4.26$ moves. Then use the solver on a real department problem: encode the TMUA club's room and teacher timetable as CNF and find a valid schedule.

# References
- UAT-UK, *Notes on Logic and Proof*, and the library lessons on implication, "if" and "only if", and the converse.
- Martin Davis, George Logemann and Donald Loveland, "A machine program for theorem-proving", *Communications of the ACM* (1962).
- Stephen Cook, "The complexity of theorem-proving procedures" (1971).
- David Mitchell, Bart Selman and Hector Levesque, "Hard and easy distributions of SAT problems", AAAI (1992).
- Armin Haken, "The intractability of resolution", *Theoretical Computer Science* (1985).
- Donald Knuth, *The Art of Computer Programming*, Volume 4B, section on satisfiability.
- Cambridge Computer Science Tripos, Part IB *Logic and Proof* course materials.
