---
id: proj.maths.conjecture-portfolio
title: Prove or break: a portfolio of five conjectures
kind: mini
subject: maths
track: tmua
topics: tmua.paper-2-the-logic-of-arguments.if-a-then-b, tmua.paper-2-mathematical-proof.direct-deductive-proof, tmua.paper-2-mathematical-proof.proof-by-cases, tmua.paper-2-mathematical-proof.disproof-by-counterexample, tmua.paper-2-mathematical-proof.conjectures-from-small-cases
hours: 4
github: no
updated: 2026-12-27
---
# Scenario
You are a first-year undergraduate whose supervisor has handed you five claims at the end of a supervision and said: "Two of these are false. Find out which, and prove the rest. Bring me something I would be happy to see in a Tripos answer." Nobody will tell you which are which. Your job is to investigate like a mathematician: test small cases, form a view, then either produce a clean counterexample or a complete proof.

The five claims (all variables are integers unless stated):

1. For every integer $n$, if $n$ is odd then $n^2 - 1$ is divisible by 8.
2. For every integer $n \ge 1$, the number $n^2 + n + 1$ is prime.
3. For all integers $a$ and $b$, if $3$ divides $a^2 + b^2$ then $3$ divides both $a$ and $b$.
4. For every real number $x$, if $x^3 > x$ then $x > 1$.
5. The sum of any five consecutive integers is divisible by 5, and the sum of any four consecutive integers is never divisible by 4.

# Requirements
- For each claim, first write down the evidence from small cases (at least five cases, chosen deliberately rather than at random, including negative numbers and boundaries where relevant).
- State your verdict: true or false.
- If false: give one counterexample and verify explicitly that it makes the hypothesis true and the conclusion false. Then state the strongest correct version of the claim you can, and prove it.
- If true: give a complete proof, naming the method (direct, by cases, by contrapositive, by contradiction). At least one of your proofs must be by cases and at least one by contrapositive or contradiction.
- Claim 5 is a compound statement. Treat each half separately and explain what the truth value of the whole "and" statement is.

# Constraints and resources
Paper, pen and the lesson "If A then B". No computer algebra for the proofs; you may use a quick script to generate small cases, but say so.

# Deliverables
A write-up of no more than four sides, typed or neatly handwritten and photographed, with one section per claim: evidence, verdict, proof or counterexample, and (for false claims) the repaired statement with its proof. Paste the text, or a summary with your key steps, into the project page.

# Success metrics
- Every verdict correct.
- Every proof would earn full marks from a strict examiner: no unjustified steps, quantifiers handled correctly, each case covered.
- Every counterexample explicitly checked against both hypothesis and conclusion.

# How you will be critiqued
- Correctness: every verdict is right and every proof is logically valid, with no gaps or circular steps.
- Rigour and quantifiers: the domain of each variable is stated, cases are exhaustive, and "for all" versus "there exists" is handled precisely.
- Method choice: the proof method fits the claim, and the write-up says why that method was chosen.
- Repairing false claims: the corrected statements are as strong as possible and are themselves proved.
- Exposition: the write-up reads like a model answer, with clear structure, defined notation and no padding.

# Questions a reviewer will ask
- In claim 3, why is working modulo 3 natural, and how many cases do you really need?
- Is your counterexample to claim 2 the smallest? Does that matter?
- For claim 4, what is the exact set of real $x$ with $x^3 > x$, and how does it give you the repaired statement?
- In claim 5, what happens to your argument for five consecutive integers if you replace 5 by any odd number $k$? And by an even number?
- Which of your proofs could be shortened, and which step would a weaker student most likely get wrong?

# Hints
- Squares modulo 3 can only be 0 or 1.
- For claim 2, try $n = 4$.
- Write five consecutive integers as $m - 2, \dots, m + 2$, and four as $m, m+1, m+2, m+3$.

# Stretch
Generalise claim 5: for which positive integers $k$ is the sum of any $k$ consecutive integers always divisible by $k$? Prove your answer completely.

# References
- UAT-UK, Notes on Logic and Proof, sections on proof and counterexamples.
- Richard Hammack, Book of Proof, chapters 4 to 6.
