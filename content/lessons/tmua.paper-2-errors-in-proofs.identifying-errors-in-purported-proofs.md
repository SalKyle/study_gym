---
id: tmua.paper-2-errors-in-proofs.identifying-errors-in-purported-proofs
title: Identifying errors in purported proofs
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain what makes a proof wrong: some step does not follow from what came before, whatever the truth of the conclusion.
- Audit a purported proof line by line, asking of each step what justifies it, whether it can be reversed, and which conditions it needs.
- Use the substitution test: plug a specific value into every line to find the first line that turns true into false.
- Recognise the main logical errors: proving the converse, affirming the consequent, arguing backwards from the conclusion, circular reasoning, and treating examples as a proof of "for all".
- Recognise the main algebraic errors named in the specification and Notes: dividing or cancelling by something that may be zero, squaring equations, square roots, inequality steps, and invalid deductions such as $\sin A = \sin B \Rightarrow A = B$.
- Recognise errors of scope: missing cases, reusing a letter, hidden assumptions, unjustified "without loss of generality" and assuming something exists.
- Answer TMUA Paper 2 error questions ("which line is wrong", "which best describes the error") quickly and reliably.

# Prerequisites
- Implication, converse and contrapositive, and the quantifiers "for all" and "there exists".
- Direct proof, proof by cases, proof by contradiction and disproof by counterexample.
- Confident algebra: factorising, solving quadratics, manipulating inequalities and square roots.

# Why errors in proofs matter and where they are examined
The TMUA content specification has a short section of its own on errors. Item **Err1** reads *"Identifying errors in purported proofs."* Item **Err2** asks candidates to *"Be aware of common mathematical errors in purported proofs"*, and gives two examples: claiming that if $ab = ac$ then $b = c$, and claiming that if $\sin A = \sin B$ then $A = B$. Neither deduction is valid. The official *Notes on Logic and Proof* add a section called "Common errors in proofs", which opens by saying there are lots of pitfalls in setting out proofs, gives examples involving square roots and squaring, inequality signs, and dividing or multiplying by zero, and advises students to collect their own examples of where proofs go wrong.

A **purported** proof is something that claims to be a proof. It may be perfectly correct, or it may contain a flaw. Your job in an Err1 question is to be the examiner: read the argument critically, find the first line that does not follow, and say what kind of mistake it is. This is the reverse of writing a proof, and it is the skill that makes you good at writing them. Every time you learn to spot an error in someone else's argument, you stop making it in your own.

This lesson is the first of five in the unit. It gives you the general method and a map of every family of error. The next lessons go deep on the algebraic families: dividing by zero and cancelling; squaring equations and extra solutions; inequalities (multiplying, squaring and applying functions); and invalid deductions with trigonometric and inverse functions. You will meet all of these here, briefly, so that you can recognise them; the later lessons give the full theory and many more examples.

In TMUA Paper 2, error questions appear most years, usually in one of these forms:

- A purported proof is given with numbered lines. *"Which line contains the first error?"* Options include "there is no error".
- A purported proof is given. *"Which of the following best describes the proof?"* Options describe kinds of error, and include "the proof is correct" and "the statement is false but the proof is correct", which is impossible.
- A purported solution of an equation or inequality is given, and you must say which values it wrongly includes or excludes.

Why this matters beyond the exam: in computer science, finding the flaw in an argument is the same activity as debugging. A program is a chain of steps; a bug is a step that does not do what the next step assumes. The habits in this lesson (check each step, test with a specific value, look for the first place things go wrong, check the edge cases like zero and negatives) are the habits of a good debugger. Proof assistants such as those used in the Cambridge Part IB and Part II courses check every step of a proof mechanically, and they reject exactly the errors listed here.

Pause and predict: a "proof" concludes with a statement you know is true. Can the proof still be wrong? Decide before reading on. (Yes. Section 2 explains why, and the stretch problem is an example.)

# What makes a proof wrong
A proof is a sequence of statements in which each statement is justified when it appears: by the hypotheses, by definitions, by known results, or by earlier statements. A proof is **wrong** if at least one statement is not justified. That is the whole definition. It has three consequences that TMUA questions test again and again.

**First, a wrong proof can have a true conclusion.** Suppose someone "proves" that 7 is prime by saying "7 is odd, and odd numbers are prime". The conclusion is true; the proof is rubbish, because "odd numbers are prime" is false (9 is odd). Correctness of a proof is about the **links**, not about the **last line**. So the option "the proof is wrong but the result is true" is often the right answer.

**Second, a false conclusion guarantees an error.** If the conclusion is false, the proof cannot be correct, because valid steps from true hypotheses always give true conclusions. So when a purported proof reaches a false statement (like $2 = 1$, or a claim that fails for a specific number), you know an error exists and your task is to find it. The option "the statement is false but the proof is correct" is never the answer, unless the hypotheses themselves are contradictory.

**Third, the error is a specific step.** "The proof is wrong" is not an answer; "line 4 is wrong because it divides by $x - y$, which is zero" is. When looking for the error, look for the **first** step that does not follow. Later steps may be fine given the bad step, or may be wrong too; the question almost always asks for the first.

Here is a purported proof that $2 = 1$. It is written in a deliberately innocent way. Step through it and, at each line, substitute $x = y = 5$ to see whether the line is still true.

::: viz steps | A purported proof that 2 = 1. At each step, substitute x = y = 5 before revealing the comment. The first line that becomes false for these values sits straight after the faulty step.
**Line 1.** Let $x$ and $y$ be numbers with $x = y$.
With $x = y = 5$: $5 = 5$. True.
--- step
**Line 2.** Then $2x = x + y$ (adding $x$ to both sides of $x = y$).
With $x = y = 5$: $10 = 10$. True.
--- step
**Line 3.** Subtract $2y$ from both sides: $2x - 2y = x - y$.
With $x = y = 5$: $0 = 0$. True.
--- step
**Line 4.** Factorise: $2(x - y) = 1(x - y)$.
With $x = y = 5$: $2 \times 0 = 1 \times 0$, that is $0 = 0$. True.
--- step
**Line 5.** Divide both sides by $x - y$: $2 = 1$.
With $x = y = 5$: $2 = 1$. **False.**
--- step
**Diagnosis.** Lines 1 to 4 are true for $x = y = 5$, and line 5 is false. So the step from line 4 to line 5 is invalid. The reason: line 1 says $x = y$, so $x - y = 0$, and dividing by zero is not allowed. From $2 \cdot 0 = 1 \cdot 0$ you can conclude nothing about 2 and 1. This is exactly the first example in Err2: $ab = ac$ does not imply $b = c$ when $a = 0$.
:::

This idea, that the first false line tells you where the faulty step is, is the most useful single technique in this lesson. Section 3 turns it into a method.

**Valid and true are different words.** A step is **valid** if it follows from what came before. A statement is **true** if it is actually the case. A valid step from a false statement can give a false statement (from $2 = 1$, adding 1 gives $3 = 2$, validly). An invalid step from a true statement can give a true statement by luck. The examiner's question is always about validity.

Pause and predict: a proof contains an invalid step at line 3, but every line is true for the particular example you tried. What does this tell you? (Nothing about where the error is; the example happened to slip through. Try a different value, especially an edge case such as 0, a negative number or two equal values.)

# A method: audit and substitute
When you face a purported proof, use two complementary methods. The first reads the proof as logic; the second tests it as arithmetic. Strong candidates use both, because each catches errors the other misses.

**Method 1: the line-by-line audit.** For each line, ask four questions.

1. **What justifies this line?** Name the earlier line, hypothesis, definition or known result it uses. If you cannot name one, this is the error.
2. **Does it actually follow?** Check the algebra or the logic. Expanding, factorising and adding to both sides are always valid. Dividing, cancelling, square-rooting, squaring an inequality, multiplying an inequality and applying a function to both sides all need conditions.
3. **Are the conditions met?** If a step needs "$a \ne 0$" or "$x > 0$" or "the cases cover everything", check that this is known at that point.
4. **Which way does the implication go?** A proof of "if $P$ then $Q$" must go from $P$ to $Q$. If the argument goes from $Q$ to something true, or from $Q$ to $P$, it proves the wrong thing.

**Method 2: the substitution test.** If you suspect the conclusion is false, find a specific counterexample: values that satisfy the hypotheses but not the conclusion. Then substitute those values into every line. Since the first line (the hypothesis) is true and the last is false, there must be a first line that is false. The faulty step is the one leading into that line.

The substitution test is mechanical, which is its strength. You do not need to understand the error to locate it. And it often reveals the reason too: in the $2 = 1$ proof, substituting showed $0 = 0$ just before the failure, which points straight at division by zero.

**Choosing a good test value.** The best values are edge cases: 0, 1, $-1$, a negative number, two equal values, a value at the boundary of an inequality. Errors live at edges, because that is where conditions like "non-zero" and "positive" fail. If a test value passes every line, it may just be a value for which the faulty step happens to be fine; try another.

**Testing a purported identity.** A common error is a false "rule" applied as if it were an identity, such as $\sqrt{x^2 + 16} = x + 4$. Substitution kills it at once: $x = 3$ gives $\sqrt{25} = 5$ on the left and $7$ on the right. A picture shows the same thing. The plot below draws both sides.

::: viz plot x=-8:8 y=-4:12 | The two curves are y = sqrt(x^2 + a^2) and y = x + a. Slide a. However you set it, the curves touch only at x = 0, so "sqrt(x^2 + a^2) = x + a" is true for one value and false for every other. Notice that the left side is never negative, while the right side is negative for x < -a.
y = sqrt(x^2 + a^2)
y = x + a
param a = 4 [1, 6]
:::

The algebra agrees: if $\sqrt{x^2 + 16} = x + 4$ then squaring gives $x^2 + 16 = x^2 + 8x + 16$, so $8x = 0$ and $x = 0$. Checking, $x = 0$ does satisfy the original. So the "identity" holds only at $x = 0$. (Notice that this check required squaring, and we had to test the result in the original, which is the topic of the squaring lesson.)

**Putting the methods together.** In the exam: first decide quickly whether the conclusion is true. If it is false, find a counterexample and run the substitution test. If it is true, or you cannot tell, run the audit and pay special attention to the four danger questions above. In either case, finish by checking that the option you choose describes the error accurately, not just roughly.

Pause and predict: a purported proof concludes "for all real $x$, $x^2 \ge x$". Which test value would you try first? (Something between 0 and 1, such as $x = \tfrac12$: then $x^2 = \tfrac14 < \tfrac12$. The edge region between 0 and 1 is where squaring makes numbers smaller.)

# Logical errors
Some proofs have impeccable algebra and are still wrong, because the logic is wrong: the argument proves a different statement from the one claimed. These errors are the heart of Paper 2, because they connect to the logic you studied in the first unit.

**Proving the converse.** The claim is "if $P$ then $Q$" and the argument assumes $Q$ and deduces $P$. For example:

*Claim.* For every integer $n$, if $n^2$ is even then $n$ is even.
*Purported proof.* Suppose $n$ is even, so $n = 2k$. Then $n^2 = 4k^2 = 2(2k^2)$, which is even. Hence if $n^2$ is even, $n$ is even.

Every line is correct, but it proves "if $n$ is even then $n^2$ is even", the converse. The claim happens to be true (prove it by the contrapositive: if $n$ is odd, $n^2$ is odd), but this argument does not show it. A quick test for this error: read the first line of the proof. A proof of "if $P$ then $Q$" should begin by assuming $P$ (or, for the contrapositive, "not $Q$").

**Affirming the consequent.** This is the same error in a single step: from "if $P$ then $Q$" and "$Q$", concluding "$P$". "If a number is a multiple of 6 then it is even; 14 is even; so 14 is a multiple of 6." The valid rule is **modus ponens**: from "if $P$ then $Q$" and "$P$", conclude "$Q$". Its partner, also valid, is **modus tollens**: from "if $P$ then $Q$" and "not $Q$", conclude "not $P$". The invalid partner of modus tollens is **denying the antecedent**: from "if $P$ then $Q$" and "not $P$", concluding "not $Q$". The truth table below separates the valid forms from the invalid ones.

::: viz truthtable vars=p,q quiz=yes | Each column is an argument form written as a single implication. Fill in the columns and check. A valid form is T in every row. The first and third are valid (modus ponens and modus tollens); the second (affirming the consequent) and fourth (denying the antecedent) each fail in exactly one row. Find that row and say in words what it means.
((p -> q) and p) -> q
((p -> q) and q) -> p
((p -> q) and not q) -> not p
((p -> q) and not p) -> not q
:::

The failing row for affirming the consequent is $p$ false, $q$ true: the implication holds, $q$ holds, but $p$ does not. In the example: 14 is even ($q$ true) without being a multiple of 6 ($p$ false).

**Arguing backwards from the conclusion.** The claim is $Q$, and the argument starts from $Q$, manipulates it, and reaches something true, such as $0 = 0$ or $(x - 1)^2 \ge 0$, and then declares $Q$ proved. This proves "if $Q$ then (something true)", which is worthless: a false statement can imply a true one. For instance, from the false statement $-1 = 1$, squaring gives the true statement $1 = 1$.

Backwards working is a fine way to **discover** a proof. It becomes a correct proof only if every step can be reversed, and the proof is then written forwards. Whether a step reverses is exactly the question of conditions: adding to both sides reverses, multiplying by a positive number reverses, but squaring and multiplying by something that might be zero do not. The stretch problem is a full example.

**Circular reasoning.** The argument uses the conclusion, or something equivalent to it, as a step. This is also called **begging the question**. "Suppose $\sqrt2 = p/q$. Since $\sqrt2$ is irrational, this is impossible, so $\sqrt2$ is irrational." The circularity is usually better hidden than this, for example inside a "known result" that is really the claim in disguise.

**Examples are not a proof of "for all".** Checking that a statement holds for $n = 1, 2, 3, \ldots, 10$ shows nothing about $n = 11$. The classic warning: $n^2 + n + 41$ is prime for $n = 0, 1, \ldots, 39$ and fails at $n = 40$, where it equals $41^2$. A purported proof that checks cases and then says "and so on" has a gap, even if the statement is true. The opposite direction is fine: **one** counterexample does disprove a "for all".

**Contradiction from the wrong assumption.** A proof by contradiction assumes "not $Q$" and reaches a contradiction. If the argument secretly uses an extra assumption that is not justified, the contradiction might come from that extra assumption rather than from "not $Q$". Also check that the negation was formed correctly: the negation of "for all $x$, $P(x)$" is "there exists $x$ with not $P(x)$", not "for all $x$, not $P(x)$".

Pause and predict: a purported proof of "if $x^2 = 9$ then $x = 3$" begins "Suppose $x = 3$." Which error is this, and is the claim true? (It proves the converse, and the claim is false: $x = -3$.)

# Algebraic errors: a map of the unit
The specification and the Notes single out a few algebraic errors as especially common. Each has its own lesson later in this unit; here is the map, so that you can recognise each family at sight.

**Dividing by zero and cancelling.** From $ab = ac$ you may conclude $b = c$ only if $a \ne 0$. The correct deduction is $a(b - c) = 0$, so $a = 0$ or $b = c$. Cancelling a factor that might be zero loses solutions: from $x(x - 4) = 3(x - 4)$, cancelling $x - 4$ gives $x = 3$, but $x = 4$ is also a solution. The safe method is to collect everything on one side and factorise: $(x - 4)(x - 3) = 0$. Multiplying both sides by zero is the mirror-image error: it is valid, but it destroys information, and it can make a false equation look true.

**Squaring equations.** Squaring is valid in the forward direction ($a = b$ implies $a^2 = b^2$) but not reversible ($a^2 = b^2$ implies only $a = \pm b$). So squaring an equation to solve it can introduce **extra solutions**, which must be checked in the original. To solve $\sqrt{x + 7} = x - 5$: squaring gives $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$ and $x = 2$ or $x = 9$. Checking: $x = 9$ gives $\sqrt{16} = 4 = 9 - 5$, which works; $x = 2$ gives $\sqrt9 = 3$ but $2 - 5 = -3$, which fails. A purported solution that lists both has made the squaring error.

**Square roots.** $\sqrt{x^2} = |x|$, not $x$. The symbol $\sqrt{\ }$ means the non-negative root, so $\sqrt{(-3)^2} = 3$. Also $\sqrt{a + b} \ne \sqrt a + \sqrt b$ in general (try $a = b = 1$) and $\sqrt{ab} = \sqrt a \sqrt b$ only when $a, b \ge 0$.

**Inequalities.** Three operations need care. Multiplying or dividing by a negative number **reverses** the inequality; multiplying by an expression of unknown sign is therefore not allowed without cases. Squaring is safe only when both sides are non-negative ($-3 < 2$ but $9 > 4$). Applying a function preserves the inequality only if the function is increasing on the relevant range: taking reciprocals reverses an inequality between two positive numbers, but between a positive and a negative number it does not (for $a = 2$, $b = -3$, we have $a > b$ and $\tfrac1a > \tfrac1b$). The number line below shows a deduction that looks natural and is wrong.

::: viz numberline from=-6 to=6 int=no x=3 | A is x^2 > 4 and B is x > 2. A purported step says "x^2 > 4, so x > 2". Drag x to a negative value such as -3: A holds and B fails, so the step is invalid. The correct deduction from A is x > 2 or x < -2.
A: x^2 > 4
B: x > 2
:::

**Trigonometric and inverse functions.** The second example in Err2: $\sin A = \sin B$ does not imply $A = B$, because the sine function is not one-to-one. For instance $\sin 30^\circ = \sin 150^\circ = \tfrac12$. The correct deduction is $A = B + 360^\circ k$ or $A = 180^\circ - B + 360^\circ k$ for some integer $k$. In general, $f(A) = f(B)$ implies $A = B$ only when $f$ is one-to-one on the relevant domain. The same care applies to $\tan$, $\cos$, squaring (which is not one-to-one on all reals), and inverse functions, whose ranges are restricted ($\sin^{-1}(\sin x) = x$ only for $-90^\circ \le x \le 90^\circ$).

**False rules.** Some errors are simply wrong algebra dressed up as a rule: $(a + b)^2 = a^2 + b^2$, $\frac{1}{a + b} = \frac1a + \frac1b$, $\log(a + b) = \log a + \log b$, $\sqrt{a^2 + b^2} = a + b$. Each fails at the first substitution you try. If a step in a proof uses a "rule" you do not recognise, test it with small numbers.

What these errors have in common is that each is a step that is **valid under a condition**, used without the condition. That is why the audit asks "are the conditions met?" at every line. A good mental list of conditions:

| Step | Condition |
|---|---|
| Divide or cancel by $a$ | $a \ne 0$ |
| Square an equation and keep all solutions | check each solution in the original |
| Square an inequality | both sides $\ge 0$ |
| Multiply an inequality by $c$ | $c > 0$ keeps it; $c < 0$ reverses it |
| Apply $f$ to an equation and reverse it | $f$ one-to-one |
| Apply $f$ to an inequality | $f$ increasing (keeps) or decreasing (reverses) on the range |
| $\sqrt{ab} = \sqrt a\sqrt b$ | $a, b \ge 0$ |

Pause and predict: a purported proof says "$a > b$, so $a^2 > b^2$". Give a counterexample. (Any case with $b$ negative and large: $a = 1$, $b = -2$ gives $1 > -2$ but $1 < 4$.)

# Errors with cases and letters
**Missing cases.** A proof by cases is valid only if the cases cover every possibility. A purported proof of "for all real $x$, $x^2 \ge x$" might say: if $x \ge 1$ then $x^2 = x \cdot x \ge 1 \cdot x = x$; if $x \le 0$ then $x^2 \ge 0 \ge x$. Both cases are argued correctly. But the cases miss $0 < x < 1$, and there the claim is false ($x = \tfrac12$). Whenever you see a proof by cases, list the cases and ask: do they cover the whole domain? Common gaps are zero, equality ($a = b$), the number 1 (neither prime nor composite), and even numbers when only $4k + 1$ and $4k + 3$ were considered.

**Reusing a letter.** When two different objects are each described by a definition, they need different letters. A purported proof:

*Claim.* If $m$ and $n$ are odd, then $mn$ leaves remainder 1 on division by 4.
*Purported proof.* Since $m$ and $n$ are odd, $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$. So $mn = (2k + 1)^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$, which leaves remainder 1.

The error is in the first line. Using the same $k$ for both forces $m = n$, so the argument only covers the case where the two numbers are equal (and it does correctly show that odd **squares** leave remainder 1). The claim is false: $3 \times 5 = 15 = 4 \times 3 + 3$. With separate letters, $m = 2j + 1$ and $n = 2k + 1$, you get $mn = 4jk + 2j + 2k + 1$, which is odd but need not leave remainder 1 on division by 4. This error is easy to miss because the algebra after it is flawless. Always check, when a letter is introduced, whether it has already been used for something else.

**Unjustified "without loss of generality".** Writing "without loss of generality, suppose $x \ge y$" is valid only when the statement is **symmetric**: swapping $x$ and $y$ gives the same statement, so the case $x < y$ is the same argument with the names swapped. If the statement is not symmetric, the phrase hides a missing case. For example, "if $x + y = 1$ then $x \ge \tfrac12$; without loss of generality $x \ge y$, so $2x \ge x + y = 1$". The statement treats $x$ and $y$ differently, and $x = 0$, $y = 1$ is a counterexample.

**Quantifier slips.** A proof of "for all $x$, $P(x)$" must work for an arbitrary $x$, not one chosen to be convenient. "Let $x = 2$; then $P(2)$ holds; so $P(x)$ holds for all $x$" proves only one case. Conversely, a proof of "there exists $x$ with $P(x)$" can, and should, pick a specific $x$. Watch also for the order of quantifiers: "for every $\varepsilon$ there is a $\delta$" is different from "there is a $\delta$ that works for every $\varepsilon$", and an argument that silently swaps them is wrong.

Pause and predict: a proof considers the cases "$n = 3k$" and "$n = 3k + 1$" and concludes something for all integers $n$. What is wrong? (The case $n = 3k + 2$ is missing.)

# Errors of scope and hidden assumptions
The last family is the hardest to spot, because the error is not in any line you can point to on the page. It is in something the proof assumed without saying.

**Hidden sign assumptions.** A purported proof that "if $a > b$ then $a^2 > b^2$" might go: multiply $a > b$ by $a$ to get $a^2 > ab$; multiply $a > b$ by $b$ to get $ab > b^2$; so $a^2 > ab > b^2$. Each multiplication assumes the multiplier is positive. The proof is correct for positive $a$ and $b$, and wrong in general. With $a = 1$, $b = -2$, the first multiplication happens to be fine ($a > 0$), but the second multiplies by a negative number, which reverses the inequality: $ab = -2$ is not greater than $b^2 = 4$. The error is the unstated assumption that $a$ and $b$ are positive.

**Hidden domain assumptions.** A step that is valid for integers may fail for reals, and vice versa. "If $x^2 < 1$ then $x = 0$" is true for integers and false for reals ($x = \tfrac12$). "If $n > 2$ then $n \ge 3$" is true for integers and false for reals. Check what kind of object each letter is, and whether each step uses a property of that kind.

**Assuming the thing exists.** A famous purported proof: *Let $N$ be the largest positive integer. Since $N \ge 1$, $N^2 \ge N$. But $N$ is the largest, so $N^2 \le N$. Hence $N^2 = N$, so $N = 1$. Therefore 1 is the largest positive integer.* The algebra is fine. The error is in the first sentence: there is no largest positive integer ($N + 1$ is always bigger). What the argument really proves is the conditional statement "if a largest positive integer exists, it is 1", which is true but vacuous. Whenever a proof begins "let $X$ be the largest" or "let $X$ be the solution", ask whether such an $X$ is known to exist.

**Diagrams and special cases.** A proof that relies on a diagram may silently assume the diagram's special features: that a triangle is acute, that two lines meet inside a figure, that a point lies between two others. Similarly, a proof that sets $a = 1$ "for simplicity" has proved only the case $a = 1$, unless it explains why that is no loss of generality (for instance by scaling).

**Using a result outside its conditions.** Quoting a theorem without checking its hypotheses is the same error as dividing by something that might be zero. For instance, "the product of two consecutive integers is even" is a good result; quoting it for $n(n + 2)$ is not, because $n$ and $n + 2$ are not consecutive (and $3 \times 5$ is odd).

A single question unifies this section: **what does each step assume that the problem did not give?** If a step uses positivity, existence, integrality, a special shape or a theorem's condition, look back and check that it was given or proved.

Pause and predict: a purported proof of "for all positive integers $n$, $n^2 \ge 2n$" says "since $n \ge 2$, $n^2 = n \cdot n \ge 2n$". What is wrong, and is the claim true? (It assumes $n \ge 2$, but $n = 1$ is allowed, and $1 < 2$, so the claim is false.)

# How TMUA tests Err1, and a method for each type
**Type 1: "Which line contains the first error?"** Method: decide whether the conclusion is true. If it is false, find a counterexample satisfying the hypotheses and run the substitution test: the first false line follows the faulty step. Check the options carefully: they may number the lines, or they may name the step between two lines. If the conclusion is true, run the audit, starting with the lines that divide, cancel, square, take roots, multiply inequalities or introduce letters. Do not choose "there is no error" unless every line has passed the audit.

**Type 2: "Which of the following best describes the proof?"** Typical options:
- the proof is correct;
- the statement is true but the proof is wrong;
- the statement is false and the proof is wrong at a named step;
- the proof proves the converse;
- the proof only checks examples;
- the statement is false but the proof is correct (never right if the hypotheses are consistent).

Method: decide first whether the statement is true (try to prove it, or find a counterexample). Then decide whether the proof is valid (audit). Two independent questions, two answers, one option. Many candidates lose marks by deciding only one of these.

**Type 3: "The purported solution of this equation or inequality is wrong. Which values are wrongly included or excluded?"** Method: solve correctly yourself, using safe steps (collect on one side and factorise; check squared solutions in the original; split inequalities into cases by sign). Compare your solution set with the purported one.

**Type 4: "Which additional line would make the proof correct?"** Method: find the error first, then choose the line that supplies the missing condition (such as "since $x \ne 0$", "the case $x = 0$ is checked separately", "since both sides are positive") or the missing case.

General advice:
- Read the claim before the proof, and decide what a correct proof would need.
- Mark any line with a division, cancellation, root, square, inequality multiplication, function application, new letter, case split or "without loss of generality". Most errors live there.
- Test edge cases: 0, 1, $-1$, equal values, a negative.
- If you find an error quickly, still check the earlier lines: the question asks for the **first** error.
- Budget: about three to four minutes. The substitution test is mechanical and fast once you have a counterexample.

Pause and predict: in a Type 2 question, you find that the statement is true and that line 3 does not follow from line 2. Which option should you look for? (The statement is true but the proof is wrong; ideally the option that names line 3.)

# Worked examples
::: example d1 | A familiar-looking contradiction
A purported proof:

(1) Let $x = 3$. Then $x^2 = 9 = 3x$.
(2) So $x^2 - 9 = 3x - 9$.
(3) So $(x - 3)(x + 3) = 3(x - 3)$.
(4) So $x + 3 = 3$.
(5) So $x = 0$. But $x = 3$, so $3 = 0$.

In which line does the first error occur?

A (1) B (2) C (3) D (4) E (5) F there is no error
--- solution
**The conclusion is false**, so there is an error. Run the substitution test with $x = 3$.

- (1): $9 = 9 = 9$. True.
- (2): $0 = 0$. True.
- (3): $0 \times 6 = 3 \times 0$, so $0 = 0$. True.
- (4): $6 = 3$. **False.**

The first false line is (4), so the faulty step is the move from (3) to (4): dividing both sides by $x - 3$, which is zero when $x = 3$. Line (5) is correct algebra applied to a false line.

**Answer: D.** (Option F is impossible because the conclusion $3 = 0$ is false.)
:::

::: example d2 | A squared equation
A student solves $\sqrt{x + 7} = x - 5$ as follows. Squaring, $x + 7 = x^2 - 10x + 25$. So $x^2 - 11x + 18 = 0$, which factorises as $(x - 2)(x - 9) = 0$. "Hence the solutions are $x = 2$ and $x = 9$." Which of the following is correct?

A The solutions are $x = 2$ and $x = 9$, and the working is correct.
B The only solution is $x = 2$; the error is in the factorisation.
C The only solution is $x = 9$; squaring introduced the extra value $x = 2$.
D The only solution is $x = 9$; the error is in the expansion of $(x - 5)^2$.
E There are no solutions, because squaring is not allowed.
F The solutions are $x = -2$ and $x = -9$.
--- solution
**Check the algebra.** $(x - 5)^2 = x^2 - 10x + 25$, correct. $x^2 - 11x + 18 = (x - 2)(x - 9)$, correct ($2 \times 9 = 18$, $2 + 9 = 11$). So B and D are wrong.

**Check each value in the original equation.** $x = 9$: $\sqrt{16} = 4$ and $9 - 5 = 4$. Works. $x = 2$: $\sqrt{9} = 3$ but $2 - 5 = -3$. Fails.

**Diagnose.** Squaring is valid forwards, but $a^2 = b^2$ only gives $a = \pm b$. The value $x = 2$ satisfies $\sqrt{x + 7} = -(x - 5)$, the equation with the other sign. The error is the last sentence: not checking the squared solutions in the original.

**Answer: C.** E is wrong because squaring is allowed as long as you check the results.
:::

::: example d2 | Which way does it go?
*Claim.* For every integer $n$, if $n^2$ is a multiple of 3 then $n$ is a multiple of 3.

*Purported proof.* Suppose $n$ is a multiple of 3, so $n = 3k$ for some integer $k$. Then $n^2 = 9k^2 = 3(3k^2)$, which is a multiple of 3. This proves the claim.

Which of the following best describes this?

A The claim is true and the proof is correct.
B The claim is true, but the proof proves the converse instead.
C The claim is false, and the proof proves the converse.
D The claim is true, but the proof contains an algebraic error.
E The claim is false, but the proof is correct.
--- solution
**Is the proof valid for the claim?** The claim has the form "if $P$ then $Q$" with $P$: $3 \mid n^2$ and $Q$: $3 \mid n$. The proof assumes $Q$ and deduces $P$, which is the converse. Its algebra is correct ($9k^2 = 3(3k^2)$). So it does not prove the claim. This rules out A and D.

**Is the claim true?** Yes, by the contrapositive: if $n$ is not a multiple of 3, then $n = 3k + 1$ or $3k + 2$, and $n^2 = 3(3k^2 + 2k) + 1$ or $3(3k^2 + 4k + 1) + 1$, neither a multiple of 3. This rules out C and E (and E is impossible in any case).

**Answer: B.**
:::

::: example d3 | The same letter twice
*Claim.* If $m$ and $n$ are odd integers, then $m^2 + n^2$ leaves remainder 2 on division by 8.

*Purported proof.*
(1) Since $m$ and $n$ are odd, $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$.
(2) So $m^2 + n^2 = 2(2k + 1)^2 = 8k^2 + 8k + 2$.
(3) Hence $m^2 + n^2 = 8(k^2 + k) + 2$, which leaves remainder 2 on division by 8.

Which of the following is correct?

A The claim is false and the first error is in line (1).
B The claim is false and the first error is in line (2).
C The claim is true and the proof is correct.
D The claim is true but the first error is in line (1).
E The claim is true but the first error is in line (3).
F The claim is false and the first error is in line (3).
--- solution
**Spot the letter reuse.** Line (1) uses the same $k$ for $m$ and $n$, which forces $m = n$. That is an error: two arbitrary odd numbers need two letters. Lines (2) and (3) are correct algebra given line (1).

**Is the claim true anyway?** With separate letters, $m = 2j + 1$, $n = 2k + 1$: $m^2 = 4j(j + 1) + 1$ and $n^2 = 4k(k + 1) + 1$. Since $j(j + 1)$ and $k(k + 1)$ are products of consecutive integers, they are even, so $m^2 = 8a + 1$ and $n^2 = 8b + 1$ for integers $a$, $b$. Hence $m^2 + n^2 = 8(a + b) + 2$. The claim is **true**: every odd square leaves remainder 1 on division by 8. Check: $1^2 + 3^2 = 10 = 8 + 2$, and $3^2 + 5^2 = 34 = 32 + 2$.

**Answer: D.** This is a good example of why "the claim is true" and "the proof is correct" are separate questions. Here the error is real but, by luck, the conclusion survives. Compare with the claim "$mn$ leaves remainder 1 on division by 4", where the same error gives a false conclusion ($3 \times 5 = 15$).
:::

::: example d3 | Dividing an inequality
*Claim.* For every non-zero real number $x$, $x + \dfrac1x \ge 2$.

*Purported proof.*
(1) For every real $x$, $(x - 1)^2 \ge 0$.
(2) So $x^2 - 2x + 1 \ge 0$.
(3) So $x^2 + 1 \ge 2x$.
(4) Dividing by $x$, $x + \dfrac1x \ge 2$.

Which of the following is correct?

A The proof is correct.
B The claim is false; the first error is in line (2).
C The claim is false; the first error is in line (4), because $x$ may be negative.
D The claim is false; the first error is in line (4), because $x$ may be zero.
E The claim is true; the first error is in line (3).
F The claim is true for all non-zero $x$, but line (1) needs $x > 1$.
--- solution
**Test the claim.** $x = -1$: $-1 + \tfrac1{-1} = -2 < 2$. So the claim is false, and A, E and F are out.

**Substitution test with $x = -1$.** (1): $4 \ge 0$, true. (2): $1 + 2 + 1 = 4 \ge 0$, true. (3): $2 \ge -2$, true. (4): $-2 \ge 2$, **false**. So the faulty step is from (3) to (4).

**Diagnose.** Dividing an inequality by $x$ keeps its direction only when $x > 0$. For negative $x$ the inequality reverses: $x + \tfrac1x \le 2$, and in fact $x + \tfrac1x \le -2$. Zero is excluded by the hypothesis "non-zero", so D gives the wrong reason.

**Answer: C.** The corrected statement, "for every **positive** real $x$, $x + \tfrac1x \ge 2$", is true and lines (1) to (4) prove it, with the reason "since $x > 0$" added to line (4).
:::

::: stretch | A true result, a false proof
*Claim.* For all positive real numbers $a$ and $b$, $\dfrac{a + b}{2} \ge \sqrt{ab}$.

*Purported proof.* Suppose $\dfrac{a + b}{2} \ge \sqrt{ab}$. Squaring, $\dfrac{(a + b)^2}{4} \ge ab$, so $a^2 + 2ab + b^2 \ge 4ab$, so $a^2 - 2ab + b^2 \ge 0$, that is $(a - b)^2 \ge 0$. This is true, so the claim is proved.

(a) Explain precisely what is wrong with this argument, and why reaching a true statement does not help.
(b) Write a correct proof, and state when equality holds.
--- solution
**(a)** The argument starts by assuming the claim and deduces a true statement. That establishes only "if the claim holds then $(a - b)^2 \ge 0$", which is the wrong direction: a false statement can imply a true one (from the false $-1 = 1$, squaring gives the true $1 = 1$). So the conclusion $(a - b)^2 \ge 0$ tells us nothing about the claim. The algebra is correct; the logic is backwards. The argument could be rescued only by showing that every step is **reversible**, and the squaring step needs a reason for that.

**(b)** Work forwards, justifying each step. Since $a, b > 0$, the real numbers $\sqrt a$ and $\sqrt b$ exist. Then
$$(\sqrt a - \sqrt b)^2 \ge 0,$$
because a square is non-negative. Expanding, $a - 2\sqrt{ab} + b \ge 0$, using $\sqrt a\sqrt b = \sqrt{ab}$, valid as $a, b \ge 0$. Rearranging, $a + b \ge 2\sqrt{ab}$, and dividing by the positive number 2 gives $\dfrac{a + b}{2} \ge \sqrt{ab}$. $\square$

**Equality** holds exactly when $(\sqrt a - \sqrt b)^2 = 0$, that is when $a = b$.

*Alternative repair.* The original chain can be reversed: $(a - b)^2 \ge 0$ gives $(a + b)^2 \ge 4ab$, so $\left(\tfrac{a + b}{2}\right)^2 \ge (\sqrt{ab})^2$. Both $\tfrac{a + b}{2}$ and $\sqrt{ab}$ are non-negative, and for non-negative numbers $u^2 \ge v^2$ implies $u \ge v$. That last reason is precisely what the purported proof never supplied.
:::

# Common mistakes
- **Thinking a true conclusion means a correct proof.** The links matter, not the last line.
- **Answering "the statement is false but the proof is correct".** If the hypotheses are consistent, valid steps cannot reach a false conclusion.
- **Choosing a later error instead of the first one.** Once a false line appears, later lines may be fine algebra on a false statement.
- **Testing only with a "nice" value.** Errors hide at 0, negatives, equal values and boundaries. A value that passes every line proves nothing about the proof.
- **Missing a reused letter.** $m = 2k + 1$, $n = 2k + 1$ is the error, even though every later line is perfect.
- **Accepting "without loss of generality" without checking symmetry.**
- **Accepting a backwards argument because each step is correct.** Ask which way the implications go.
- **Forgetting that cancelling and dividing need a non-zero quantity**, and that squaring needs a check in the original.
- **Describing the error vaguely.** "Line 4 is wrong" is weaker than "line 4 divides by $x - y$, which is zero"; options often differ only in the reason.

# Exam technique
- Read the claim first. Decide quickly whether it is true, by trying an edge case.
- If the claim is false, run the substitution test with your counterexample and find the first false line.
- If the claim is true, audit the risky lines: divisions, cancellations, squares, roots, inequality multiplications, function applications, new letters, case splits, "without loss of generality", "let $X$ be the largest".
- Keep two questions separate: is the claim true? Is the proof valid? Then find the option that matches both answers.
- Read every option's reason, not just its line number.
- Do not spend more than about four minutes; the methods are mechanical, so if they are not working, move on and return.

# Board notes
- **TMUA**: Err1 and Err2 are a separate section of the Paper 2 specification. Questions are multiple choice and usually ask for the first erroneous line or the best description of a proof. The Err2 examples ($ab = ac \Rightarrow b = c$ and $\sin A = \sin B \Rightarrow A = B$) are named explicitly, so expect them in some form.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: all three specifications include proof and the overarching theme of mathematical argument (AQA OT1.4 asks students to comment on and correct errors in arguments). A level questions tend to show a student's working and ask you to identify and correct a mistake, with marks for the explanation. TMUA asks the same thing in multiple choice form and leans more heavily on logical errors (converse, backwards reasoning, letters).
- **MAT and STEP**: there is no separate error section, but every long answer is marked as a proof, so these errors cost marks there.

# Connections
- **Dividing by zero and cancelling**, **Squaring equations and extra solutions**, **Inequalities: multiplying, squaring, applying functions** and **Invalid deductions with trig and inverse functions**: the next four lessons, each a deep dive into one family from Section 5.
- **Converse of a statement** and **contrapositive**: the logical basis of the "proving the converse" error.
- **Ordering statements into a proof**: the justification test used there is the audit used here.
- **Proof by cases**: the requirement that cases be exhaustive.
- **Disproof by counterexample**: the tool for showing a claim is false before hunting the error.
- **Computer science**: debugging (finding the first wrong state), test cases at boundary values, and proof assistants that reject unjustified steps.

# Summary
- A proof is wrong exactly when some step is not justified; the conclusion may still be true.
- A false conclusion from consistent hypotheses guarantees an error; look for the first one.
- Audit each line: what justifies it, does it follow, are its conditions met, which way does it go?
- Substitution test: plug in a counterexample; the first false line follows the faulty step.
- Logical errors: converse, affirming the consequent, backwards from the conclusion, circularity, examples for "for all".
- Algebraic errors: dividing or cancelling by zero, squaring without checking, $\sqrt{x^2} = x$, inequality steps, $\sin A = \sin B \Rightarrow A = B$, false rules.
- Scope errors: missing cases, reused letters, unjustified "without loss of generality", hidden assumptions, assuming existence.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2, section on errors in proofs: Err1 "Identifying errors in purported proofs" and Err2 on common errors (the examples $ab = ac \Rightarrow b = c$ and $\sin A = \sin B \Rightarrow A = B$), as reproduced in the *TMUA Notes on Logic and Proof* (2021), "The relevant part of the specification", read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Common errors in proofs" (square roots and squaring equations; dealing with inequality signs; dividing or multiplying by zero), and the sections on converses, contrapositives and quantifiers.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2 "Logic" (sections 2.6 on logical equivalence and inference) and Chapter 4 "Direct Proof" (4.5 "Using Cases" and the guidelines on not reusing variables and on "without loss of generality").
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 "What is a Proof?", section "Good Proofs in Practice", on bogus proofs and their typical flaws.
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes, OT1 Mathematical argument, language and proof. All solution sets, counterexamples and remainders in this lesson were checked by computation in Python.

# Retrieval
Q: What is TMUA specification item Err1?
A: Identifying errors in purported proofs.
Q: Which two invalid deductions does Err2 name?
A: If $ab = ac$ then $b = c$; and if $\sin A = \sin B$ then $A = B$.
Q: Can a proof with an error have a true conclusion?
A: Yes; correctness is about the steps, not the conclusion.
Q: What is the substitution test?
A: Plug a counterexample into every line; the first false line comes straight after the faulty step.
Q: What is affirming the consequent?
A: Concluding $P$ from "if $P$ then $Q$" and $Q$; it is invalid.
Q: Why does reaching a true statement from the conclusion prove nothing?
A: It shows only "conclusion implies something true", and a false statement can imply a true one.
Q: What does $\sqrt{x^2}$ equal?
A: $|x|$.
Q: When is "without loss of generality, $x \ge y$" justified?
A: When the statement is symmetric in $x$ and $y$.
Q: What is wrong with "let $N$ be the largest positive integer"?
A: No such $N$ exists, so the argument only proves a vacuous conditional.
Q: What is wrong with writing $m = 2k + 1$ and $n = 2k + 1$ for two odd numbers?
A: Using the same letter forces $m = n$.

# Questions
::: q mcq d1 id=eip-01 sec=1 kind=detail
Which is the wording of TMUA specification item Err1?
- [ ] Problems requiring a sophisticated chain of reasoning to solve.
- [x] Identifying errors in purported proofs.
- [ ] Rearrange a sequence of statements into the correct order.
- [ ] Deduce implications from given statements.
- [ ] Make conjectures based on small cases.
--- explanation
Err1 is the error item. The others are Prf5, Prf4, Prf2 and Prf3.
:::

::: q mcq d1 id=eip-02 sec=1 kind=detail
Which pair of invalid deductions is given as the examples in specification item Err2?
- [ ] $a^2 = b^2 \Rightarrow a = b$ and $\log(a + b) = \log a + \log b$
- [x] $ab = ac \Rightarrow b = c$ and $\sin A = \sin B \Rightarrow A = B$
- [ ] $a > b \Rightarrow a^2 > b^2$ and $\sqrt{x^2} = x$
- [ ] $(a + b)^2 = a^2 + b^2$ and $\tfrac{1}{a + b} = \tfrac1a + \tfrac1b$
- [ ] $x^2 > 4 \Rightarrow x > 2$ and $\cos A = \cos B \Rightarrow A = B$
--- explanation
Err2 names cancelling ($ab = ac$ does not give $b = c$ when $a = 0$) and the sine deduction (sine is not one-to-one). The other pairs are all genuine errors, discussed in the lesson, but they are not the specification's examples.
:::

::: q mcq d1 id=eip-03 sec=2 kind=detail
A purported proof of a statement contains an invalid step. What can you conclude about the statement?
- [ ] It is false.
- [ ] It is true.
- [x] Nothing: it may be true or false.
- [ ] It is true only for the values tested.
- [ ] Its converse is false.
--- explanation
A wrong proof establishes nothing either way. The statement may be true (with a different, correct proof) or false. Only a counterexample shows it is false, and only a correct proof shows it is true.
:::

::: q mcq d2 id=eip-04 sec=2
*Claim.* For every real $x$, if $x^2 = 2x$ then $x = 2$. *Purported proof.* (1) Suppose $x^2 = 2x$. (2) Then $x^2 - 2x = 0$. (3) Dividing by $x$, $x - 2 = 0$. (4) So $x = 2$. Which is correct?
- [ ] The claim is true and the proof is correct.
- [ ] The claim is false; the first error is in line (2).
- [x] The claim is false; the first error is in line (3).
- [ ] The claim is false; the first error is in line (4).
- [ ] The claim is true; the first error is in line (3).
--- explanation
$x = 0$ satisfies $x^2 = 2x$ but not $x = 2$, so the claim is false. Substituting $x = 0$: line (2) gives $0 = 0$, true; line (3) gives $-2 = 0$, false. The step from (2) to (3) divides by $x$, which may be zero. The correct deduction is $x(x - 2) = 0$, so $x = 0$ or $x = 2$.
:::

::: q mcq d2 id=eip-05 sec=3
For which real values of $x$ is $\sqrt{x^2 + 16} = x + 4$ true?
- [ ] all real $x$
- [ ] all $x \ge -4$
- [ ] all $x \ge 0$
- [x] $x = 0$ only
- [ ] $x = 0$ and $x = -8$
- [ ] no real $x$
--- explanation
Squaring gives $x^2 + 16 = x^2 + 8x + 16$, so $x = 0$, and $x = 0$ does satisfy the original ($4 = 4$). Any other value fails: $x = 3$ gives $5 \ne 7$. The tempting "all $x \ge -4$" comes from noticing the right side is non-negative there, which is necessary but not sufficient. $x = -8$ makes the right side negative.
:::

::: q mcq d1 id=eip-06 sec=3 kind=detail
You substitute values satisfying the hypotheses into every line of a purported proof. Line 4 is true and line 5 is false. What follows?
- [ ] Line 4 is the first error.
- [x] The step from line 4 to line 5 is invalid.
- [ ] Every line after line 5 is also invalid.
- [ ] The hypotheses are contradictory.
- [ ] The proof is correct, because line 4 is true.
--- explanation
A valid step cannot take a true statement to a false one, so the step into line 5 is the faulty one. Later lines may be valid steps from a false line. Hypotheses that can be satisfied by actual values are not contradictory.
:::

::: q mcq d2 id=eip-07 sec=4
"If a number is a multiple of 6, it is even. The number 14 is even, so 14 is a multiple of 6." Which error is this?
- [ ] Modus tollens
- [x] Affirming the consequent
- [ ] Denying the antecedent
- [ ] Circular reasoning
- [ ] Dividing by zero
--- explanation
From "if $P$ then $Q$" and $Q$ it concludes $P$: affirming the consequent. Modus tollens is a valid form (from not $Q$ conclude not $P$). Denying the antecedent concludes not $Q$ from not $P$.
:::

::: q mcq d2 id=eip-08 sec=4 kind=detail
A purported proof of "for every integer $n$, if $n^2$ is even then $n$ is even" begins "Suppose $n$ is even, so $n = 2k$." Which best describes it?
- [ ] It is a correct direct proof.
- [ ] It is a correct proof by contrapositive.
- [x] It proves the converse, not the claim.
- [ ] It is circular.
- [ ] It is a proof by counterexample.
--- explanation
It assumes the conclusion of the claim and deduces the hypothesis, so it proves "if $n$ is even then $n^2$ is even", the converse. A proof by contrapositive would begin "suppose $n$ is odd".
:::

::: q mcq d2 id=eip-09 sec=4
*Claim.* For every real $x$, $x^2 + 1 \ge 2x$. *Purported proof.* $x^2 + 1 \ge 2x$, so $x^2 - 2x + 1 \ge 0$, so $(x - 1)^2 \ge 0$, which is true. Hence the claim holds. Which is correct?
- [ ] The claim is false.
- [ ] The proof is correct as written.
- [x] The claim is true, but the proof argues from the claim to a true statement; it becomes valid only when written forwards with reversible steps.
- [ ] The proof contains an algebraic error in the factorisation.
- [ ] The proof is circular because it uses the definition of a square.
--- explanation
The algebra is right, and the claim is true. But as written the argument shows only that the claim implies something true. Each step here (subtracting $2x$, factorising) is reversible, so writing the chain from $(x - 1)^2 \ge 0$ forwards gives a correct proof.
:::

::: q mcq d2 id=eip-10 sec=4
*Purported proof that $\sqrt2$ is irrational.* "Suppose $\sqrt2 = \tfrac pq$ with $p$, $q$ integers. Because $\sqrt2$ cannot be written as a fraction, this is impossible. So $\sqrt2$ is irrational." Which error is this?
- [ ] Proving the converse
- [ ] A missing case
- [x] Circular reasoning: it uses the conclusion as a step
- [ ] Dividing by zero
- [ ] Affirming the consequent
--- explanation
"$\sqrt2$ cannot be written as a fraction" is the statement being proved. Using it to prove itself is begging the question. A correct proof derives a contradiction from $\sqrt2 = p/q$ in lowest terms by showing $p$ and $q$ are both even.
:::

::: q mcq d2 id=eip-11 sec=5
A student writes: "$x(x - 4) = 3(x - 4)$, so $x = 3$." What is the complete solution set of the equation?
- [ ] $\{3\}$
- [ ] $\{4\}$
- [x] $\{3, 4\}$
- [ ] $\{0, 3, 4\}$
- [ ] $\{-3, 4\}$
--- explanation
Collect on one side: $(x - 4)(x - 3) = 0$, so $x = 3$ or $x = 4$. Cancelling $x - 4$ lost the solution $x = 4$, where $x - 4 = 0$. $x = 0$ gives $0 = -12$, false.
:::

::: q mcq d2 id=eip-12 sec=5
How many real solutions does $\sqrt{x + 7} = x - 5$ have?
- [ ] 0
- [x] 1
- [ ] 2
- [ ] 3
- [ ] infinitely many
--- explanation
Squaring gives $(x - 2)(x - 9) = 0$. Checking in the original: $x = 9$ works ($4 = 4$); $x = 2$ fails ($3 \ne -3$). So one solution. "2" is the squaring error.
:::

::: q mcq d1 id=eip-13 sec=5 kind=detail
A purported proof uses "$\sqrt{x^2} = x$ for all real $x$". Which value of $x$ shows this is false?
- [ ] $x = 0$
- [ ] $x = 1$
- [ ] $x = 4$
- [x] $x = -3$
- [ ] $x = \tfrac12$
--- explanation
$\sqrt{(-3)^2} = \sqrt9 = 3 \ne -3$. The correct identity is $\sqrt{x^2} = |x|$, which agrees with $x$ exactly when $x \ge 0$, so the other values all satisfy it.
:::

::: q mcq d2 id=eip-14 sec=5
A purported proof uses "if $a > b$ then $\tfrac1a < \tfrac1b$" for non-zero reals. Which pair $(a, b)$ is a counterexample?
- [ ] $(3, 2)$
- [x] $(2, -3)$
- [ ] $(-2, -3)$
- [ ] $(5, 1)$
- [ ] $(-1, -4)$
--- explanation
For $(2, -3)$: $2 > -3$ but $\tfrac12 > -\tfrac13$, so the conclusion fails. Taking reciprocals reverses an inequality only when both numbers have the same sign, which is the case in every other option: $(3, 2)$ gives $\tfrac13 < \tfrac12$; $(-2, -3)$ gives $-\tfrac12 < -\tfrac13$; $(5, 1)$ gives $\tfrac15 < 1$; $(-1, -4)$ gives $-1 < -\tfrac14$.
:::

::: q mcq d1 id=eip-15 sec=5 kind=detail
Which pair of angles shows that "$\sin A = \sin B$ implies $A = B$" is invalid?
- [x] $A = 30^\circ$, $B = 150^\circ$
- [ ] $A = 30^\circ$, $B = 60^\circ$
- [ ] $A = 45^\circ$, $B = 90^\circ$
- [ ] $A = 60^\circ$, $B = 240^\circ$
- [ ] $A = 90^\circ$, $B = 270^\circ$
--- explanation
$\sin 30^\circ = \sin 150^\circ = \tfrac12$ with $A \ne B$. In the other pairs the sines differ: for example $\sin 60^\circ = \tfrac{\sqrt3}2$ while $\sin 240^\circ = -\tfrac{\sqrt3}2$, and $\sin 90^\circ = 1$ while $\sin 270^\circ = -1$.
:::

::: q mcq d2 id=eip-16 sec=6
*Claim.* For all real $x$, $x^2 \ge x$. *Purported proof.* If $x \ge 1$ then $x^2 = x \cdot x \ge 1 \cdot x = x$. If $x \le 0$ then $x^2 \ge 0 \ge x$. So the claim holds. Which is correct?
- [ ] The claim is true and the proof is correct.
- [ ] The claim is true but the case $x \le 0$ is argued wrongly.
- [x] The claim is false; the cases miss $0 < x < 1$.
- [ ] The claim is false; the case $x \ge 1$ is argued wrongly.
- [ ] The claim is false; the cases overlap at $x = 0$.
--- explanation
Both cases are argued correctly, but they do not cover $0 < x < 1$, and there the claim fails ($x = \tfrac12$ gives $\tfrac14 < \tfrac12$). The cases do not overlap at 0 (only one includes it), and overlapping would not be an error anyway.
:::

::: q mcq d3 id=eip-17 sec=6
*Claim.* If $m$ and $n$ are odd integers then $mn$ leaves remainder 1 on division by 4. *Purported proof.* (1) $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$. (2) So $mn = 4k^2 + 4k + 1$. (3) So $mn = 4(k^2 + k) + 1$. Which is correct?
- [ ] The claim is true and the proof is correct.
- [x] The claim is false, and the first error is line (1), which uses the same letter for both numbers.
- [ ] The claim is false, and the first error is the expansion in line (2).
- [ ] The claim is true, but line (3) should have remainder 3.
- [ ] The claim is false, and the first error is line (3).
--- explanation
$3 \times 5 = 15$ leaves remainder 3, so the claim is false. Using one letter $k$ forces $m = n$; with separate letters, $mn = 4jk + 2j + 2k + 1$, which is odd but can leave remainder 1 or 3. Lines (2) and (3) are correct algebra from line (1).
:::

::: q mcq d2 id=eip-18 sec=6
*Claim.* If $x + y = 1$ then $x \ge \tfrac12$. *Purported proof.* Without loss of generality, $x \ge y$. Then $2x \ge x + y = 1$, so $x \ge \tfrac12$. What is wrong?
- [ ] Nothing: the proof is correct.
- [ ] The step $2x \ge x + y$ is false when $x \ge y$.
- [x] The claim is not symmetric in $x$ and $y$, so assuming $x \ge y$ loses a case; $x = 0$, $y = 1$ is a counterexample.
- [ ] It divides by zero.
- [ ] It proves the converse.
--- explanation
"Without loss of generality" needs the statement to be unchanged when $x$ and $y$ are swapped. Here the conclusion is about $x$ alone, so the case $x < y$ is genuinely different, and it is where the claim fails. Given $x \ge y$, the step $2x \ge x + y$ is correct.
:::

::: q mcq d2 id=eip-19 sec=7 kind=detail
"Let $N$ be the largest positive integer. Since $N \ge 1$, $N^2 \ge N$; since $N$ is the largest, $N^2 \le N$. So $N^2 = N$ and $N = 1$." What is the error?
- [ ] $N^2 \ge N$ is false for positive integers.
- [ ] Dividing $N^2 = N$ by $N$ is dividing by zero.
- [x] It assumes a largest positive integer exists, which is false.
- [ ] It should conclude $N = 0$ or $N = 1$.
- [ ] It is a correct proof that 1 is the largest positive integer.
--- explanation
There is no largest positive integer ($N + 1 > N$). The argument correctly proves only "if a largest positive integer exists, it is 1", a vacuous statement. Dividing by $N$ is fine because $N \ge 1$.
:::

::: q mcq d2 id=eip-20 sec=7
*Claim.* For all real $a$ and $b$, if $a > b$ then $a^2 > b^2$. *Purported proof.* Multiply $a > b$ by $a$: $a^2 > ab$. Multiply $a > b$ by $b$: $ab > b^2$. So $a^2 > b^2$. Which best describes this?
- [ ] The claim is true and the proof is correct.
- [ ] The claim is true, but the last step needs $ab > 0$.
- [x] The claim is false; the proof silently assumes $a$ and $b$ are positive.
- [ ] The claim is false; the error is only in the final step.
- [ ] The claim is false, but the proof is correct.
--- explanation
Multiplying an inequality by $a$ or by $b$ keeps its direction only if the multiplier is positive. With $a = 1$, $b = -2$: $1 > -2$ but $1 < 4$, so the claim is false. Substituting, $a^2 > ab$ reads $1 > -2$ (true) but $ab > b^2$ reads $-2 > 4$ (false): multiplying by the negative $b$ should have reversed the inequality. The final step, chaining $a^2 > ab > b^2$, is valid given the two inequalities, so the fault is the hidden positivity assumption.
:::

::: q mcq d2 id=eip-21 sec=8 kind=detail
In a "which line contains the first error?" question, you have found a counterexample to the claim. What is the most efficient next step?
- [ ] Re-derive the proof from scratch.
- [x] Substitute the counterexample into each line and find the first line that becomes false.
- [ ] Choose the line with the most algebra.
- [ ] Choose the last line, since the conclusion is false.
- [ ] Choose "there is no error", since the counterexample might be wrong.
--- explanation
The substitution test is mechanical and locates the faulty step directly: it is the step leading into the first false line. The last line is false, but the error is usually earlier.
:::

::: q mcq d2 id=eip-22 sec=8
*Claim.* For every integer $n$, $n^2 + n$ is even. *Purported proof.* For $n = 1, 2, 3, 4$ we get $2, 6, 12, 20$, all even, and the pattern continues. Which best describes this?
- [ ] The claim is false and the proof is wrong.
- [ ] The claim is true and the proof is correct.
- [x] The claim is true, but checking examples does not prove a statement about all integers.
- [ ] The claim is false but the proof is correct.
- [ ] The proof is circular.
--- explanation
$n^2 + n = n(n + 1)$ is a product of consecutive integers, so it is always even: the claim is true. But a finite list of examples never proves a "for all" statement (compare $n^2 + n + 41$, prime up to $n = 39$ and composite at $n = 40$).
:::

::: q written d2 id=eip-23 sec=2 marks=4
*Purported proof that $3 = 1$.* (1) Let $x = y$. (2) Then $3x - 3y = x - y$. (3) So $3(x - y) = 1(x - y)$. (4) So $3 = 1$.

(a) Explain why line (2) follows from line (1). (b) Use the values $x = y = 2$ to locate the first false line, and hence the faulty step. (c) Explain precisely what is wrong with that step.
--- markscheme
- B1: (a) Since $x = y$, both sides of line (2) are 0 (or: $3x - 3y = 0 = x - y$).
- M1: (b) Substitutes $x = y = 2$ into each line: (1) $2 = 2$, (2) $0 = 0$, (3) $0 = 0$, (4) $3 = 1$.
- A1: Identifies that line (4) is the first false line, so the step from (3) to (4) is faulty.
- B1: (c) The step divides by $x - y$, which equals 0 because $x = y$; from $a \cdot 0 = b \cdot 0$ nothing follows about $a$ and $b$.
--- model
(a) From $x = y$, $3x - 3y = 3(x - y) = 0$ and $x - y = 0$, so the two sides are equal. (b) With $x = y = 2$: line (1) reads $2 = 2$; line (2) reads $6 - 6 = 2 - 2$, that is $0 = 0$; line (3) reads $3 \times 0 = 1 \times 0$, that is $0 = 0$; line (4) reads $3 = 1$, false. So the faulty step is from (3) to (4). (c) That step divides both sides by $x - y$, but $x - y = 0$. Division by zero is undefined, and $3 \times 0 = 1 \times 0$ does not imply $3 = 1$. This is the Err2 error "$ab = ac$ implies $b = c$" with $a = 0$.
--- explanation
The substitution test finds the location; the audit explains the reason. A full answer gives both.
:::

::: q written d3 id=eip-24 sec=6 marks=5
*Claim.* If $m$ and $n$ are odd integers, then $mn$ leaves remainder 1 on division by 4.

*Purported proof.* Since $m$ and $n$ are odd, $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$. So $mn = (2k + 1)^2 = 4(k^2 + k) + 1$, which leaves remainder 1.

(a) Identify the error. (b) Show that the claim is false. (c) State and prove a correct result about $mn$.
--- markscheme
- B1: (a) The same letter $k$ is used for both $m$ and $n$, which forces $m = n$.
- B1: (b) A valid counterexample, such as $3 \times 5 = 15 = 4 \times 3 + 3$.
- M1: (c) Writes $m = 2j + 1$, $n = 2k + 1$ with separate integers $j$, $k$.
- M1: Expands $mn = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$.
- A1: Concludes that $mn$ is odd (or another correct result, such as "$mn$ leaves remainder 1 on division by 4 exactly when $m$ and $n$ leave the same remainder on division by 4", with proof).
--- model
(a) Writing both $m$ and $n$ as $2k + 1$ with the same $k$ means $m = n$, so the argument only covers odd squares. (b) $m = 3$, $n = 5$: $mn = 15 = 4 \times 3 + 3$, remainder 3, not 1. (c) Claim: $mn$ is odd. Let $m = 2j + 1$ and $n = 2k + 1$ for integers $j$, $k$. Then $mn = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$, and $2jk + j + k$ is an integer, so $mn$ is odd. $\square$
--- explanation
The original argument does prove a true special case: every odd square leaves remainder 1 on division by 4. The error was claiming it for all products.
:::

::: q written d2 id=eip-25 sec=7 marks=4
*Purported proof.* "Let $N$ be the largest positive integer. Since $N \ge 1$, multiplying by $N$ gives $N^2 \ge N$. But $N$ is the largest positive integer and $N^2$ is a positive integer, so $N^2 \le N$. Hence $N^2 = N$, so $N(N - 1) = 0$, and since $N \ge 1$, $N = 1$. So 1 is the largest positive integer."

(a) Identify the error and prove that the assumption is false. (b) State precisely what the argument does prove.
--- markscheme
- B1: (a) Identifies the error as assuming that a largest positive integer exists.
- M1: Shows no largest exists: for any positive integer $N$, $N + 1$ is a positive integer greater than $N$.
- B1: Notes that the algebraic steps themselves are valid.
- B1: (b) The argument proves "if a largest positive integer exists, then it equals 1", which is true but vacuous since its hypothesis is false.
--- model
(a) The first sentence assumes there is a largest positive integer. There is not: for any positive integer $N$, $N + 1$ is a positive integer and $N + 1 > N$. Every later step is valid given that assumption (multiplying by $N \ge 1 > 0$ keeps the inequality, and $N \ge 1$ excludes $N = 0$). (b) It is a valid proof of the conditional statement "if there is a largest positive integer, it is 1". Since the hypothesis is false, this statement is vacuously true and tells us nothing about the positive integers.
--- explanation
Errors of existence are invisible to the substitution test, because there is no value of $N$ to substitute. Only the audit question "what does this line assume that was not given?" catches them.
:::
