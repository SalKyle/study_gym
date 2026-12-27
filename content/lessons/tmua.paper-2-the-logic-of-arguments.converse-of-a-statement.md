---
id: tmua.paper-2-the-logic-of-arguments.converse-of-a-statement
title: Converse of a statement
version: 2
updated: 2026-12-27
minutes: 100
---
# Objectives
- Form the converse of any implication, whatever wording it is written in ("if", "only if", "whenever", "sufficient", "necessary", "all", "only"), keeping any quantifier in place.
- Explain, with a truth table and with a set picture, why the truth of a statement tells you nothing about the truth of its converse, and give examples of all four combinations.
- Distinguish the converse from the inverse, the contrapositive and the negation, and know which pairs are equivalent.
- Recognise the converse error inside a proof or a solution, especially squaring, and know how to repair it.
- Prove converses of standard results (Pythagoras, divisibility tests, Mersenne numbers) and disprove false ones (Fermat's little theorem).
- Answer TMUA questions that ask which statements have true converses, which statement is the converse, and what follows from a statement and its converse.

# Prerequisites
- The lessons *If A then B* and *A if B and A only if B*: translating every wording to *if … then …*, and the rule that an implication is false only when its hypothesis is true and its conclusion false.
- The idea of a counterexample and of the hidden "for all".
- Basic number facts: primes, divisibility, prime factorisation, and the fact that if a prime divides a product it divides one of the factors.

# Why the converse matters
The TMUA content specification lists the converse under Arg1, and it is one of the most heavily examined ideas on Paper 2. The reason is simple: confusing a statement with its converse is the most common logical error in mathematics, in science and in everyday argument, and the test exists partly to find out whether you make it.

You have already met the error under other names. In the lesson on *if A then B* it was called **affirming the consequent**: from "if it is Sunday the bells ring" and "the bells are ringing", concluding "it is Sunday". That deduction would be valid if the converse, "if the bells ring then it is Sunday", were true. It is not, and that is the whole problem. In the lesson on "if" and "only if", swapping "if" for "only if" turned a statement into its converse. This lesson brings these threads together and makes the converse an object you can name, form, test and prove.

It matters far beyond the exam. A doctor who reasons "this illness causes a fever; the patient has a fever; so the patient has this illness" has used the converse. A data scientist who reasons "cells of this type express gene X; this cell expresses gene X; so it is of this type" has used the converse, and in single-cell work that error produces confident and wrong cell-type labels. A programmer who reasons "if my code is correct, the tests pass; the tests pass; so my code is correct" has used the converse. In every case the original implication is true and the converse is not, and the error is invisible unless you are trained to look for it.

In proofs the converse appears in a second way. Many of the most beautiful results in mathematics are "if and only if" theorems, and proving one means proving a statement **and** its converse, as two separate tasks. Students who prove one direction and assume the other lose marks at A level, at STEP, and in every university examination. Learning to ask "does the converse hold?" every time you meet a theorem is one of the habits that separates a strong mathematician from a merely competent one.

Pause and predict: the statement "if a whole number ends in 0, then it is divisible by 5" is true. Is its converse true? Write the converse down and decide before reading on.

# Forming the converse in any wording
The **converse** of *if A then B* is *if B then A*: swap the hypothesis and the conclusion. That is the entire definition. The difficulty is only that statements arrive in disguise, so the reliable method has two steps:

1. **Translate** the statement into the standard form *if H then C*, identifying the hypothesis H and conclusion C.
2. **Swap** them to get *if C then H*. Then, if you like, translate back into the original wording.

Here is the converse in each of the common wordings. In every row the converse means *if B then A*.

| Statement | Means | Converse in the same style |
|---|---|---|
| If A then B | if A then B | If B then A |
| A implies B ($A \Rightarrow B$) | if A then B | B implies A ($B \Rightarrow A$) |
| A only if B | if A then B | B only if A |
| B if A | if A then B | A if B |
| B whenever A | if A then B | A whenever B |
| A is sufficient for B | if A then B | B is sufficient for A |
| B is necessary for A | if A then B | A is necessary for B |
| All A are B | if A then B | All B are A |
| Only B are A | if A then B | Only A are B |

Look at the "only if" row carefully. The converse of "A only if B" is "B only if A", which is the same as "A if B". So **"A if B" and "A only if B" are converses of each other**: this is exactly why the word "only" reversed the meaning in the previous lesson.

Pause and predict: return to "if a whole number ends in 0, then it is divisible by 5". Its converse is "if a whole number is divisible by 5, then it ends in 0", which is false: 15 is divisible by 5 and ends in 5. The original is true and the converse false.

**Quantifiers stay outside.** Most statements with a variable carry a hidden "for all", as you know. When you form the converse, the quantifier stays exactly where it is; only the implication inside it is reversed:

$$\text{converse of } \big(\text{for all } x \in S,\ \text{if } A(x) \text{ then } B(x)\big) \;=\; \text{for all } x \in S,\ \text{if } B(x) \text{ then } A(x).$$

The set $S$ does not change. If the original is about positive integers, so is the converse. Changing the set while swapping is a common slip, and it can change the truth value.

**Statements that are not implications.** Only implications have converses in this sense. "17 is prime" has no converse. But many statements that do not look like implications are implications underneath. "Every square is a rectangle" is *for all quadrilaterals, if it is a square then it is a rectangle*, and its converse is "every rectangle is a square" (false). "Prime numbers greater than 2 are odd" is *for all integers $n$, if $n$ is prime and $n > 2$, then $n$ is odd*, and its converse is "if $n$ is odd then $n$ is prime and $n > 2$" (false: take $n = 9$). Translate first, then swap.

# A statement and its converse are independent
The central fact of this lesson is:

> The truth value of a statement tells you **nothing** about the truth value of its converse.

All four combinations happen, and you should be able to give an example of each from memory. Throughout, $n$ is a positive integer and $x$ is real.

| Original | Converse | Original true? | Converse true? |
|---|---|---|---|
| If $n$ is even, then $n^2$ is even. | If $n^2$ is even, then $n$ is even. | true | true |
| If $x > 3$, then $x^2 > 9$. | If $x^2 > 9$, then $x > 3$. | true | false ($x = -4$) |
| If $n$ is prime, then $2^n - 1$ is prime. | If $2^n - 1$ is prime, then $n$ is prime. | false ($n = 11$) | true |
| If $n$ is odd, then $n$ is prime. | If $n$ is prime, then $n$ is odd. | false ($n = 9$) | false ($n = 2$) |

The first row's converse is proved by contrapositive: if $n$ is odd, $n = 2k + 1$, then $n^2 = 4k^2 + 4k + 1$ is odd, so "$n^2$ even" forces "$n$ even". The third row's converse is proved in the stretch problem of this lesson. The other entries have the counterexamples shown.

The third row deserves attention because it surprises people: a **false** statement can have a **true** converse. That means you cannot use "the original is false" to reject the converse either. Each direction must be checked on its own merits.

This independence is why TMUA questions so often ask "which of these statements has a true converse?" or present a true statement and ask which option "must also be true". The converse is planted among the options precisely because it is tempting and not guaranteed.

# Why the converse cannot be deduced
It is one thing to know that the converse can fail and another to see why, at the level where the error becomes impossible to make. Here are three explanations. The first is algebraic, the second is a picture, and the third is an example worked numerically.

**Way 1: the truth table.** Lay out the four situations for A and B, and record both implications.

| A | B | if A then B | if B then A |
|---|---|---|---|
| true | true | true | true |
| true | false | **false** | true |
| false | true | true | **false** |
| false | false | true | true |

::: viz truthtable vars=A,B quiz=yes | Fill in both columns before reading on. The two F entries should land in different rows.
A -> B
B -> A
:::

The original is false only in row 2. The converse is false only in row 3. They fail in **different** rows. Knowing that the original is true tells you that row 2 is not the actual situation, but row 3 might be, and in row 3 the converse is false. So the truth of the original leaves the converse undecided. For two statements to be equivalent they must agree in every row; these two disagree in rows 2 and 3.

**Way 2: the set picture.** For statements with a variable, *for all $x$, if A($x$) then B($x$)* means the A-set is inside the B-set: $S_A \subseteq S_B$. The converse says $S_B \subseteq S_A$. Draw a small circle inside a big one. The small circle being inside the big one is certainly no reason for the big one to be inside the small one. The two containments hold together only when the two sets are **equal**. So:

- original true, converse true: the sets are equal;
- original true, converse false: $S_A$ is a proper subset of $S_B$ (the region of $S_B$ outside $S_A$ contains the counterexamples to the converse);
- original false, converse true: $S_B$ is a proper subset of $S_A$;
- both false: neither set is inside the other (they overlap partly, or not at all).

::: viz venn | The original says A sits inside B. Shade the region where a counterexample to the converse must live, then check.
A: where the hypothesis A holds
B: where the conclusion B holds
subset: A in B
check: B and not A
:::

The picture also tells you **where to look for a counterexample to the converse**: in $S_B$ but outside $S_A$, that is, a value that satisfies the original's conclusion but not its hypothesis.

**Way 3: numerically, with a real case.** Take the true statement "if a positive integer is a multiple of 4, then it is even". In the range 1 to 20 the multiples of 4 are 4, 8, 12, 16, 20 (five numbers) and the even numbers are 2, 4, 6, …, 20 (ten numbers). Every one of the five is among the ten: the original is true. The converse says every one of the ten is among the five. The other five even numbers, 2, 6, 10, 14, 18, are exactly the counterexamples to the converse: even, not multiples of 4. The converse fails five times out of ten in this range, while the original never fails. Counting like this makes concrete what the picture shows: the converse asks the bigger set to fit inside the smaller one.

::: viz numberline from=1 to=20 int=yes x=8 | Original: "if n is a multiple of 4 then n is even". Step through 1 to 20: it never fails.
A: x % 4 = 0
B: x % 2 = 0
:::

::: viz numberline from=1 to=20 int=yes x=8 | Converse: "if n is even then n is a multiple of 4". Step through until the verdict turns red: 2, 6, 10, 14 and 18 are all counterexamples.
A: x % 2 = 0
B: x % 4 = 0
:::

The three views say the same thing. Use the table to explain, the picture to solve inequality questions, and counting to convince yourself in an unfamiliar case.

# Converse, inverse, contrapositive: the four related statements
From one implication *if A then B* you can build three others by swapping and negating. The full family is:

| Name | Statement | Equivalent to the original? |
|---|---|---|
| Original | if A then B | itself |
| Converse | if B then A | no |
| Inverse | if not A then not B | no |
| Contrapositive | if not B then not A | **yes** |

Two of these pairs are equivalent:

- The **original and its contrapositive** are equivalent. Both are false only when A is true and B is false. (The contrapositive is false when "not B" is true and "not A" is false, that is, B false and A true: the same row.)
- The **converse and the inverse** are equivalent, because the inverse is the contrapositive of the converse. The inverse *if not A then not B* is false only when "not A" is true and "not B" is false, that is, A false and B true: the same row as the converse.

::: viz truthtable vars=A,B | Original, converse, inverse, contrapositive. Columns 1 and 4 match in every row; so do columns 2 and 3. Those are the two teams.
A -> B
B -> A
not A -> not B
not B -> not A
:::

So the four statements fall into two teams. The original and contrapositive always share a truth value; the converse and inverse always share a truth value; and the two teams are independent of each other.

A useful picture is a square. Put the original top left and the converse top right (swap). Put the inverse bottom left (negate both) and the contrapositive bottom right (swap and negate). Diagonally opposite corners are equivalent; neighbours are not.

The TMUA specification lists the converse and the contrapositive by name, and the official notes discuss both. The inverse is not on the specification, but recognising it protects you: "if not A then not B" is the everyday error of **denying the antecedent**, and an option written as the inverse is wrong for exactly the same reason that the converse is wrong. If you meet a statement of the form "if not … then not …", ask whether it is the contrapositive (swapped and negated, equivalent) or the inverse (only negated, not equivalent).

Pause and predict: the statement "if a shape is a square, then it has four equal sides" is true. Without thinking about shapes, which of these must also be true: "if a shape does not have four equal sides, it is not a square"; "if a shape has four equal sides, it is a square"; "if a shape is not a square, it does not have four equal sides"? (Only the first, which is the contrapositive. The second is the converse and the third the inverse; both fail for a rhombus that is not a square.)

# When both hold: if and only if
When a statement and its converse are both true, the two together form an **if and only if** statement:

$$(\text{if A then B}) \text{ and } (\text{if B then A}) \;\equiv\; \text{A if and only if B} \;\equiv\; A \Leftrightarrow B.$$

In the set picture this is the case $S_A = S_B$: the conditions pick out exactly the same values, so they are interchangeable. The lesson *A if and only if B* develops this in full. Here we need three consequences.

**First, proving an "iff" means proving two implications.** To prove *A if and only if B* you must prove *if A then B* and separately prove its converse *if B then A*. These are genuinely different tasks, and one is often much harder than the other. A well-written proof labels them: "($\Rightarrow$) Suppose A. … so B. ($\Leftarrow$) Suppose B. … so A." Alternatively you may prove the original and the **inverse** (if not A then not B), because the inverse is equivalent to the converse. What you may **not** do is prove the original and the contrapositive and think you are finished: those are the same statement, so you have proved only one direction.

**Second, a statement whose converse is true is "reversible".** When an implication is reversible you may use it in both directions in a chain of reasoning. When it is not, you may use it only forwards (and backwards through its contrapositive). Much of the art of writing correct solutions is keeping track of which steps are reversible.

**Third, "iff" statements are their own converses.** The converse of *A iff B* is *B iff A*, which says the same thing. The official notes make exactly this point: for "if", "only if" and "if … then" the converse is a different statement, but for "if and only if" it is equivalent.

# Converses of famous theorems
Some of the best theorems in mathematics come with true converses, and some come with converses that are famously false. Studying them gives you a stock of examples and shows how a converse is proved independently.

**Pythagoras' theorem and its converse.** The theorem: *if a triangle has a right angle between sides $a$ and $b$, and third side $c$, then $a^2 + b^2 = c^2$.* The converse: *if a triangle has sides $a$, $b$, $c$ with $a^2 + b^2 = c^2$, then the angle between the sides $a$ and $b$ is a right angle.* The converse is true, and its proof shows how a converse can be derived from the original:

Suppose triangle $T$ has sides $a$, $b$, $c$ with $a^2 + b^2 = c^2$. Construct a second triangle $T'$ with a right angle between two sides of lengths $a$ and $b$. By Pythagoras' theorem (the original direction) the third side of $T'$ has length $\sqrt{a^2 + b^2} = c$. So $T$ and $T'$ have the same three side lengths, and by the SSS congruence criterion they are congruent. Corresponding angles of congruent triangles are equal, so the angle of $T$ between $a$ and $b$ equals the right angle of $T'$. $\blacksquare$

An alternative proof uses the cosine rule, $c^2 = a^2 + b^2 - 2ab\cos C$: if $a^2 + b^2 = c^2$ then $2ab \cos C = 0$, so $\cos C = 0$ and, since $0 < C < 180^\circ$, $C = 90^\circ$. This version proves both directions at once, because every step reverses on the range $0 < C < 180^\circ$.

**The angle in a semicircle.** Thales' theorem: *if $P$ lies on a circle with diameter $AB$ ($P \ne A, B$), then angle $APB$ is a right angle.* Converse: *if angle $APB$ is a right angle, then $P$ lies on the circle with diameter $AB$.* Both are true, and a vector argument proves them together. Let $M$ be the midpoint of $AB$ and let $\mathbf{u} = \overrightarrow{MB}$, so $\overrightarrow{MA} = -\mathbf{u}$. Write $\mathbf{p} = \overrightarrow{MP}$. Then
$$\overrightarrow{PA} \cdot \overrightarrow{PB} = (-\mathbf{u} - \mathbf{p}) \cdot (\mathbf{u} - \mathbf{p}) = |\mathbf{p}|^2 - |\mathbf{u}|^2.$$
So the angle at $P$ is right ($\overrightarrow{PA} \cdot \overrightarrow{PB} = 0$) exactly when $|\mathbf{p}| = |\mathbf{u}|$, that is, exactly when $P$ is at distance $\tfrac12 AB$ from $M$, which means $P$ is on the circle. Each step is an equality that reverses, so both directions are proved in one chain.

**The divisibility test for 9.** *If a positive integer is divisible by 9, then the sum of its digits is divisible by 9*, and conversely. The worked examples prove both directions for three-digit numbers. This is an "iff", which is exactly what makes it useful as a test: a test that worked in one direction only could reject but never confirm.

**Mersenne numbers.** *If $n$ is prime, then $2^n - 1$ is prime* is false ($2^{11} - 1 = 2047 = 23 \times 89$). Its converse, *if $2^n - 1$ is prime, then $n$ is prime*, is true. The stretch problem asks you to prove it.

**Fermat's little theorem.** *If $p$ is prime and $a$ is not a multiple of $p$, then $a^{p-1} - 1$ is divisible by $p$.* A natural converse is *if $a^{n-1} - 1$ is divisible by $n$ for every $a$ coprime to $n$, then $n$ is prime*. This converse is **false**: the smallest counterexample is $561 = 3 \times 11 \times 17$, a so-called Carmichael number. Primality tests used in cryptography have to cope with exactly this failure of the converse, which is why they are more elaborate than "check Fermat's condition".

A pattern to notice: true converses usually need their own proof, and that proof often uses the original theorem as a tool (as in Pythagoras). False converses are disproved by one counterexample, which may be very large (561 is the smallest of its kind; for some converses the smallest counterexample has hundreds of digits).

# The converse error in proofs and in solving equations
The converse error is not only a matter of reading statements. It hides inside calculations, where a one-way step is quietly used in both directions. This is the main source of **extra solutions** and of false "proofs", and TMUA questions on errors in proofs often turn on it.

**Squaring.** The implication *if $a = b$ then $a^2 = b^2$* is true. Its converse *if $a^2 = b^2$ then $a = b$* is false ($a = 2$, $b = -2$). So squaring both sides of an equation is a one-way step: it preserves every true solution but may create new, false ones. When you solve $\sqrt{x + 6} = x$ by squaring, you get $x + 6 = x^2$, so $x = 3$ or $x = -2$. The squaring step only said *if $\sqrt{x + 6} = x$ then $x + 6 = x^2$*. Its converse is what you would need to accept both answers, and it is false. Checking: $x = 3$ gives $\sqrt9 = 3$, correct; $x = -2$ gives $\sqrt4 = 2 \ne -2$, so $-2$ is an extra solution produced by the converse error.

**Multiplying by something that might be zero.** *If $a = b$ then $ac = bc$* is true; its converse *if $ac = bc$ then $a = b$* fails when $c = 0$. Every "proof" that $1 = 2$ by cancelling a hidden zero is the converse error.

**Applying a function that is not one-to-one.** *If $A = B$ then $\sin A = \sin B$* is true; its converse fails ($\sin 30^\circ = \sin 150^\circ$). The official notes give exactly this example of a common error. In general, *if $x = y$ then $f(x) = f(y)$* is true for every function, while its converse holds only for one-to-one functions.

**Inequalities.** *If $0 < a < b$ then $a^2 < b^2$* is true; but *if $a < b$ then $a^2 < b^2$* is false ($-3 < 1$, yet $9 > 1$), and so the converse-style step from $a^2 < b^2$ to $a < b$ is unsafe without knowing signs.

::: viz plot x=-3:4 y=-3:4 | Solving $\sqrt{x+2} = x$ by squaring gives $x^2 = x + 2$, so $x = 2$ or $x = -1$. The squared equation also holds where $-\sqrt{x+2} = x$, which is why $x = -1$ appears: the curves $y = \sqrt{x+2}$ and $y = x$ meet only at $x = 2$.
y = sqrt(x + 2)
y2 = x
y3 = -sqrt(x + 2)
:::

The repair is always the same: **either justify the reverse direction, or check the candidates in the original equation.** Writing $\Rightarrow$ (rather than $\Leftrightarrow$) between lines of working is a written promise that you have only the forward direction, and that you will check at the end.

**Working backwards.** A related mistake in proofs is starting from the statement you want to prove and deducing something true, then claiming you have proved the starting statement. That argument proves *if (claim) then (true thing)*, which says nothing about the claim: it is the converse of what you need. Example: "to prove $\sqrt2 + \sqrt3 > \sqrt{10}$: square both sides to get $5 + 2\sqrt6 > 10$, so $2\sqrt6 > 5$, so $24 > 25$". The last line is false, so the claim was false, and that deduction is fine (by the contrapositive). But had the last line been true, nothing would follow unless every step reverses. Correct working-backwards proofs either check that each step is reversible (here, squaring is reversible because both sides are positive) or rewrite the argument forwards.

# Converses of compound and quantified statements
Some statements have a hypothesis with several parts, and then "the converse" needs care.

**Compound hypotheses.** The full converse of *if (A and B) then C* is *if C then (A and B)*. But mathematicians also speak of **partial converses**, which swap only one hypothesis with the conclusion and keep the other: *if (A and C) then B*. For example, from "if $n$ is even and $n > 2$, then $n$ is not prime" (true), the full converse is "if $n$ is not prime, then $n$ is even and $n > 2$" (false: $n = 9$), while one partial converse is "if $n > 2$ and $n$ is not prime, then $n$ is even" (also false, $n = 9$), and another is "if $n$ is even and $n$ is not prime, then $n > 2$", which is true for positive integers, because the only even positive integer that is at most 2 is 2 itself, and 2 is prime. Partial converses are common in geometry, where a theorem has several conditions and you ask which of them can be recovered from the conclusion. In the TMUA, "the converse" means the full swap unless the question says otherwise.

**"All" and "only".** "All P are Q" is *if P then Q*, so its converse is "all Q are P". And "only P are Q" is *if Q then P*, so its converse is "only Q are P", which means *if P then Q*: the converse of "only P are Q" is "all P are Q". Translate, swap, translate back.

**Statements with "or" in the conclusion.** The converse of *if A then (B or C)* is *if (B or C) then A*, which is equivalent to the pair *if B then A* and *if C then A*. So the converse of a statement with an "or" conclusion is a strong claim: every one of the alternatives must lead back to A.

**Quantifiers.** As noted earlier, the quantifier stays put and only the implication inside is reversed. One more warning: the converse of a "for all" statement is refuted by a single value, just like any "for all" statement. You do not need the converse to fail everywhere; one value in $S_B$ outside $S_A$ is enough.

# The converse is not the negation
A frequent muddle is to treat "the converse is false" as if it meant "the statement is false", or to treat the converse as the opposite of the statement. These are different ideas.

- The **negation** of a statement is true exactly when the statement is false. Its role is to deny the statement. The negation of *if A then B* is *A and not B*.
- The **converse** of a statement is a different claim about the same two conditions. It can be true or false whatever the original is.

So "the converse of S is false" does not mean "S is false"; it means that there is a situation with B true and A false. In symbols, the negation of the converse is *B and not A*. Compare:

| Statement | Its negation |
|---|---|
| if A then B | A and not B |
| if B then A (the converse) | B and not A |

Both negations are "and" statements, and they describe different rows of the truth table. A counterexample to the original lives in row 2 (A true, B false); a counterexample to the converse lives in row 3 (A false, B true).

A neat consequence: if you are told that a statement S is true and its converse is false, then you know there exists a value with B true and A false, and there is no value with A true and B false. In set terms, $S_A$ is a **proper** subset of $S_B$. TMUA questions sometimes give this information in words and ask what follows.

# How TMUA tests this, and a method for each type
**Type 1: which is the converse?** The options include the converse, the contrapositive, the inverse and some distractors, often in mixed wordings. Method: translate the given statement to *if H then C* and write $H \Rightarrow C$ in the margin. Translate each option to an arrow too. The converse is the option with arrow $C \Rightarrow H$ (no negations). The contrapositive has negations and a swap; the inverse has negations without a swap.

**Type 2: which statements have a true converse?** You are given several true (or not) statements. Method: for each, write the converse explicitly, then test it on its own merits, looking for a counterexample in the region "conclusion true, hypothesis false". Do not let the truth of the original influence you.

**Type 3: which must be true, given that S is true?** Method: only S and its contrapositive are guaranteed. The converse and inverse are traps. If the question also tells you the converse is true, then all four are true and the conditions are equivalent.

**Type 4: spot the error.** In a purported proof or solution, look for a step that uses a one-way implication backwards: squaring, cancelling, applying sin or another many-to-one function, or a "proof" that works backwards from the claim. Name the step and the direction that fails.

**Type 5: parameter or condition questions.** "For which values of $k$ are both the statement and its converse true?" Method: both are true exactly when the two solution sets are **equal**. Solve each as a set in terms of $k$ and find when they coincide.

Throughout, the protective habit is a single question asked every time: **"is this the statement, or its converse?"**

# Worked examples
::: example d1 | Writing converses in different wordings
Write down the converse of each statement in the form *if … then …*, and say whether the original and the converse are true. Here $n$ is a positive integer and $x$ is real.

(a) If $n$ is a multiple of 10, then $n$ is even.
(b) $x^2 = x$ only if $x = 0$ or $x = 1$.
(c) $n$ is odd whenever $n^2$ is odd.
(d) All prime numbers are odd.
(e) Being a multiple of 4 is necessary for being a multiple of 12.
--- solution
(a) Converse: *if $n$ is even, then $n$ is a multiple of 10*. Original **true** ($10k = 2 \cdot 5k$); converse **false** ($n = 2$).

(b) Translate: *if $x^2 = x$ then $x = 0$ or $x = 1$*. Converse: *if $x = 0$ or $x = 1$, then $x^2 = x$*. Both **true**: $x^2 = x \iff x(x - 1) = 0 \iff x = 0$ or $x = 1$.

(c) Translate: *if $n^2$ is odd then $n$ is odd*. Converse: *if $n$ is odd then $n^2$ is odd*. Both **true** (the converse is a direct calculation, $(2k + 1)^2 = 2(2k^2 + 2k) + 1$; the original is its contrapositive partner of "if $n$ even then $n^2$ even").

(d) Translate: *if $n$ is prime then $n$ is odd*. Converse: *if $n$ is odd then $n$ is prime*. Both **false**: $n = 2$ breaks the original, $n = 9$ (or $n = 1$) breaks the converse.

(e) "A is necessary for B" means *if B then A*: *if $n$ is a multiple of 12, then $n$ is a multiple of 4*. Converse: *if $n$ is a multiple of 4, then $n$ is a multiple of 12*. Original **true**, converse **false** ($n = 4$).

All four combinations of truth values except "false, true" appear here; the Mersenne example in the teaching supplies that one.
:::

::: example d2 | Proving a converse: the test for 9
Let $N$ be a three-digit number with digits $a$, $b$, $c$, so $N = 100a + 10b + c$.

(a) Prove that if $N$ is divisible by 9, then $a + b + c$ is divisible by 9.
(b) State the converse and prove it.
(c) Explain why a divisibility test needs the converse to be true.
--- solution
The key identity is
$$N = 100a + 10b + c = 99a + 9b + (a + b + c) = 9(11a + b) + (a + b + c).$$

(a) Suppose $9 \mid N$. Then $a + b + c = N - 9(11a + b)$ is a difference of two multiples of 9, so it is a multiple of 9.

(b) Converse: *if $a + b + c$ is divisible by 9, then $N$ is divisible by 9*. Proof: suppose $9 \mid (a + b + c)$. Then $N = 9(11a + b) + (a + b + c)$ is a sum of two multiples of 9, so $9 \mid N$. $\blacksquare$

So $N$ is divisible by 9 **if and only if** its digit sum is.

(c) We use the test by computing the digit sum and then drawing a conclusion about $N$. If the digit sum is a multiple of 9 and we conclude "$N$ is a multiple of 9", we are using direction (b), the converse. If the digit sum is not a multiple of 9 and we conclude "$N$ is not", we are using the contrapositive of (a). A test needs both, so it needs the full "iff". Compare the test "if $N$ is divisible by 9 then $N$ is divisible by 3": true, but useless as a test for divisibility by 9, because its converse fails ($N = 12$).
:::

::: example d2 | Where did the extra solution come from?
A student solves $\sqrt{2x + 3} = x$ as follows.

Line 1: $\sqrt{2x + 3} = x$.
Line 2: $2x + 3 = x^2$.
Line 3: $x^2 - 2x - 3 = 0$.
Line 4: $(x - 3)(x + 1) = 0$.
Line 5: $x = 3$ or $x = -1$.

(a) Which implication between consecutive lines is not reversible, and why?
(b) Which of the answers is correct?
(c) Rewrite the solution so that it is logically correct.
--- solution
(a) Line 1 $\Rightarrow$ Line 2 is true (square both sides). But Line 2 $\Rightarrow$ Line 1 is false: Line 2 also holds when $\sqrt{2x + 3} = -x$, because squaring loses the sign. Lines 2, 3, 4 and 5 are all equivalent to each other (rearranging, factorising, and the fact that a product is zero if and only if a factor is zero).

(b) Check in Line 1. $x = 3$: $\sqrt{9} = 3$. Correct. $x = -1$: $\sqrt{1} = 1 \ne -1$. Not a solution. So the only solution is $x = 3$. The value $-1$ solves $\sqrt{2x + 3} = -x$, the equation hidden inside the converse.

(c) "If $\sqrt{2x + 3} = x$, then $2x + 3 = x^2$, so $(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$. This shows that any solution must be 3 or $-1$. Checking each in the original equation, $x = 3$ works and $x = -1$ does not (the square root is never negative, so $x \ge 0$ is needed). So the solution is $x = 3$." The words "any solution must be" make clear that only the forward direction has been established, and the check supplies what the converse could not.
:::

::: example d3 | Which converses are true? A divisibility family
For each positive integer $k$, consider

$S(k)$: for every positive integer $n$, if $n$ is divisible by $k$ then $n^2$ is divisible by $k$.

(a) Show that $S(k)$ is true for every $k$.
(b) Write down the converse $C(k)$.
(c) For which $k$ with $1 \le k \le 12$ is $C(k)$ true? Prove your answer.
--- solution
(a) If $n = km$ then $n^2 = k(km^2)$, a multiple of $k$. So $S(k)$ is always true.

(b) $C(k)$: for every positive integer $n$, if $n^2$ is divisible by $k$ then $n$ is divisible by $k$.

(c) **Claim: $C(k)$ is true exactly when $k$ is not divisible by the square of any prime.**

*If $k$ has a square factor $p^2$ (with $p$ prime), $C(k)$ is false.* Take $n = k/p$, which is a positive integer smaller than $k$, so $k \nmid n$. But $n^2 = \dfrac{k^2}{p^2} = k \cdot \dfrac{k}{p^2}$, and $k/p^2$ is an integer, so $k \mid n^2$. This $n$ is a counterexample. In the range: $k = 4$ ($n = 2$), $k = 8$ ($n = 4$: $16$ is divisible by 8, 4 is not), $k = 9$ ($n = 3$), $k = 12$ ($n = 6$: $36 = 3 \times 12$, but $12 \nmid 6$).

*If $k$ has no square factor, $C(k)$ is true.* Then $k = p_1 p_2 \cdots p_r$ is a product of distinct primes (or $k = 1$, where $C(1)$ is trivially true). Suppose $k \mid n^2$. Each $p_i$ divides $n^2 = n \cdot n$, and a prime that divides a product divides one of the factors, so $p_i \mid n$. The primes are distinct, so their product $k$ divides $n$. $\blacksquare$

The values of $k$ from 1 to 12 with no square prime factor are $1, 2, 3, 5, 6, 7, 10, 11$: **eight values**. The others, $4, 8, 9, 12$, have false converses.

Notice the structure: the original is true for every $k$, while the converse holds for some $k$ and not others. The truth of $S(k)$ never told us anything about $C(k)$.
:::

::: example d3 | A statement and its converse with a parameter
For a real constant $a$, consider the statement

$T(a)$: for every real $x$, if $|x| < a$ then $x^2 < 4$.

(a) For which $a$ is $T(a)$ true?
(b) For which $a$ is the converse of $T(a)$ true?
(c) For which $a$ are both true?
--- solution
The set where $x^2 < 4$ is $(-2, 2)$. The set where $|x| < a$ is $(-a, a)$ if $a > 0$, and empty if $a \le 0$.

(a) $T(a)$ says $\{x : |x| < a\} \subseteq (-2, 2)$. If $a \le 0$ the left side is empty, so the statement is vacuously true. If $a > 0$ we need $(-a, a) \subseteq (-2, 2)$, that is, $a \le 2$. So $T(a)$ is true exactly when $a \le 2$.

(b) The converse says: for every real $x$, if $x^2 < 4$ then $|x| < a$, that is, $(-2, 2) \subseteq \{x : |x| < a\}$. This needs $a > 0$ and $(-2, 2) \subseteq (-a, a)$, so $a \ge 2$. (For $a < 2$, any $x$ with $\max(a, 0) \le x < 2$, such as $x = \tfrac{\max(a,0) + 2}{2}$, satisfies $x^2 < 4$ but not $|x| < a$.)

(c) Both hold exactly when $a \le 2$ and $a \ge 2$, so $a = 2$. Then the two sets are equal, $(-2, 2)$, and "$|x| < 2$ if and only if $x^2 < 4$" is true.

Notice the vacuous case in (a): for $a \le 0$ the hypothesis is never satisfied, so the statement is true, while its converse is false. This is the "true original, false converse" combination produced by an empty hypothesis set.
:::

::: stretch | A true converse and a false one
(a) Prove that, for every positive integer $n$, if $2^n - 1$ is prime then $n$ is prime. (This is the converse of the false statement "if $n$ is prime then $2^n - 1$ is prime".)

(b) Fermat's little theorem says: if $p$ is prime and $p \nmid a$, then $p \mid a^{p-1} - 1$. You may assume it. Show that its natural converse, "if $n > 1$ and $n \mid a^{n-1} - 1$ for every $a$ coprime to $n$, then $n$ is prime", is false, by proving that $n = 561$ is a counterexample.
--- solution
(a) Prove the contrapositive: *if $n$ is not prime, then $2^n - 1$ is not prime*. If $n = 1$, then $2^1 - 1 = 1$, which is not prime. Otherwise $n$ is composite, $n = ab$ with $1 < a, b < n$. Use the factorisation $y^b - 1 = (y - 1)(y^{b-1} + y^{b-2} + \cdots + y + 1)$ with $y = 2^a$:
$$2^n - 1 = (2^a)^b - 1 = (2^a - 1)\big(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1\big).$$
Since $1 < a < n$, the first factor satisfies $1 < 2^a - 1 < 2^n - 1$, so it is a proper factor and $2^n - 1$ is composite. $\blacksquare$ (Example: $n = 6$, $a = 2$: $63 = 3 \times 21$.)

(b) $561 = 3 \times 11 \times 17$, so it is not prime. Let $a$ be coprime to 561, so none of 3, 11, 17 divides $a$. Note that $560 = 2 \times 280 = 10 \times 56 = 16 \times 35$, so $p - 1$ divides 560 for each of $p = 3, 11, 17$.

By Fermat, $3 \mid a^2 - 1$. Since $a^{560} - 1 = (a^2)^{280} - 1$, and $y - 1$ divides $y^m - 1$ for any integer $y$ and positive integer $m$ (the factorisation in (a)), we get $(a^2 - 1) \mid a^{560} - 1$, so $3 \mid a^{560} - 1$. In the same way, $11 \mid a^{10} - 1 \mid a^{560} - 1$ and $17 \mid a^{16} - 1 \mid a^{560} - 1$.

So the distinct primes 3, 11 and 17 all divide $a^{560} - 1$, and therefore so does their product 561. Thus $561 \mid a^{561 - 1} - 1$ for every $a$ coprime to 561, yet 561 is composite: a counterexample to the converse. $\blacksquare$

Composite numbers with this property are called **Carmichael numbers**, and 561 is the smallest. The criterion used here (each prime factor $p$ appears once and $p - 1$ divides $n - 1$) is called Korselt's criterion. In 1994 Alford, Granville and Pomerance proved that there are infinitely many Carmichael numbers, so the converse of Fermat's little theorem fails infinitely often.
:::

# Common mistakes
- Assuming the converse of a true statement is true. Each direction needs its own check.
- Assuming the converse of a false statement is false. The Mersenne example shows a false statement with a true converse.
- Forming the converse without translating first, for example writing the converse of "A only if B" as "B if A" (which is the original, not the converse).
- Changing the quantifier or the set of allowed values while forming the converse.
- Confusing the converse with the contrapositive. The converse swaps; the contrapositive swaps and negates, and only the contrapositive is equivalent.
- Proving a statement and its contrapositive and believing you have proved an "iff". You have proved one direction twice.
- Treating "the converse is false" as "the statement is false". They describe different rows of the truth table.
- Squaring, cancelling or applying sin in a solution and keeping every answer, which uses a false converse. Check candidates in the original equation.
- Looking for a counterexample to the converse in the wrong place: it must satisfy the original's conclusion and fail its hypothesis.

# Exam technique
- Write $H \Rightarrow C$ in the margin for the original. The converse is then $C \Rightarrow H$, with no negation signs. Compare options by arrows, not by words.
- When an option begins "if not … then not …", decide whether it is swapped (contrapositive, equivalent) or not swapped (inverse, equivalent to the converse).
- In "which converses are true" questions, physically write each converse before judging it; the act of writing breaks the halo effect of the true original.
- To refute a converse, search in "conclusion true, hypothesis false". Boundary values and negative numbers are the usual places.
- In "both directions" parameter questions, find when the two solution sets are equal.
- In written solutions, use $\Rightarrow$ for one-way steps and check candidate answers at the end. Use $\Leftrightarrow$ only when every step reverses, and say why if it is not obvious.
- No marks are lost for wrong TMUA answers, so if short of time, eliminate any option that is just the converse of the given true statement.

# Board notes
- TMUA: the converse is named in Arg1 of the content specification, with the statement that candidates should understand the relationship between the truth of a statement and the truth of its converse and contrapositive. The official *Notes on Logic and Proof* list the converse of each form ("if A then B", "A if B", "A only if B", "A iff B") and stress that only the "iff" form is equivalent to its converse.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the converse appears through proof questions and through the notation $\Rightarrow$, $\Leftarrow$, $\Leftrightarrow$. GCSE and A-level geometry use converses explicitly (the converse of Pythagoras' theorem, the converse of the circle theorems), and mark schemes require answers to be checked when squaring both sides.
- Further Mathematics: proofs of equivalences (for example in matrices, "$\det M \ne 0$ if and only if $M$ is invertible") need both directions.
- STEP and MAT: questions frequently ask "is the converse true?" and expect a proof or a counterexample; giving only a verdict scores little.
- Cambridge Part IA Discrete Mathematics: the converse and contrapositive are defined in the propositional logic lectures, and "iff" proofs are expected in two labelled directions.

# Connections
- If A then B: affirming the consequent is the converse error in deductive form.
- A if B and A only if B: these two forms are converses of each other.
- Contrapositive of a statement: the one rearrangement that is equivalent to the original; the converse is equivalent to the inverse.
- A if and only if B: a statement together with its converse.
- Necessary and sufficient conditions: a condition that is both necessary and sufficient is one where the statement and its converse are true.
- Errors in proofs: squaring equations, cancelling and many-to-one functions are converse errors.
- Modular arithmetic: Fermat's little theorem and Carmichael numbers.
- Data science: "type X expresses marker gene G" does not give "expresses G, so type X"; this is why marker-based cell annotation needs several markers and validation.

# Summary
- The converse of *if A then B* is *if B then A*. Translate any wording first, then swap; the quantifier and the set stay the same.
- "A if B" and "A only if B" are converses of each other; "all A are B" and "all B are A" are converses; "iff" statements are their own converses.
- A statement and its converse are independent: all four truth combinations occur.
- In sets, the original says $S_A \subseteq S_B$ and the converse says $S_B \subseteq S_A$; both hold exactly when $S_A = S_B$.
- The original is equivalent to its contrapositive; the converse is equivalent to the inverse.
- A counterexample to the converse has the original's conclusion true and its hypothesis false.
- Squaring, cancelling and applying many-to-one functions are one-way steps; using them backwards is the converse error and creates extra solutions.
- To prove "iff", prove the statement and its converse (or its inverse), as two separate arguments.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2, Arg1 (converse and contrapositive, and the relationship between their truth values).
- UAT-UK, *Notes on Logic and Proof* (hosted by the University of Cambridge STEP support pages), section on converses, including the table of converses of each form and the examples with products of odd numbers.
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes, and the mathematical notation appendix.
- Richard Hammack, *Book of Proof*, chapter 2 (conditional statements, converses) and chapter 5 (contrapositive proof).
- W. R. Alford, A. Granville and C. Pomerance, "There are infinitely many Carmichael numbers", *Annals of Mathematics* 139 (1994).
- Cambridge Computer Science Part IA Discrete Mathematics course pages.

# Retrieval
Q: What is the converse of "if A then B"?
A: If B then A.
Q: What is the converse of "A only if B"?
A: B only if A, which is the same as "A if B".
Q: If a statement is true, what can you say about its converse?
A: Nothing: it may be true or false and must be checked separately.
Q: Give a false statement with a true converse.
A: "If n is prime then 2^n − 1 is prime" is false (n = 11); its converse is true.
Q: Which of the converse, inverse and contrapositive is equivalent to the original?
A: Only the contrapositive. The converse and inverse are equivalent to each other.
Q: In set terms, when are a statement and its converse both true?
A: When the hypothesis set and the conclusion set are equal.
Q: Where do you look for a counterexample to the converse of "if A then B"?
A: Among values with B true and A false.
Q: Why does squaring both sides of an equation create extra solutions?
A: "If a = b then a² = b²" is true but its converse is false, so squaring is one-way.
Q: What is the smallest Carmichael number, the counterexample to the converse of Fermat's little theorem?
A: 561 = 3 × 11 × 17.
Q: To prove "A iff B", which two statements may you prove?
A: "If A then B" and its converse "if B then A" (or the inverse "if not A then not B" in place of the converse).
Q: What is the negation of the converse of "if A then B"?
A: B and not A.

# Questions
::: q mcq d1 id=conv-01 sec=2
What is the converse of the statement "if a quadrilateral is a square, then its diagonals are equal"?
- [ ] If a quadrilateral is not a square, then its diagonals are not equal.
- [x] If a quadrilateral has equal diagonals, then it is a square.
- [ ] If a quadrilateral does not have equal diagonals, then it is not a square.
- [ ] A quadrilateral is a square and its diagonals are not equal.
- [ ] A quadrilateral is a square only if its diagonals are equal.
--- explanation
The converse swaps hypothesis and conclusion. Option 1 is the inverse, option 3 the contrapositive, option 4 the negation, and option 5 is the original in "only if" form. The converse is false: a non-square rectangle has equal diagonals.
:::

::: q mcq d2 id=conv-02 sec=2
What is the converse of "$P$ only if $Q$"?
- [ ] $P$ if $Q$ is false.
- [x] $P$ if $Q$.
- [ ] $Q$ if $P$.
- [ ] If not $Q$ then not $P$.
- [ ] $P$ only if not $Q$.
--- explanation
"$P$ only if $Q$" means *if $P$ then $Q$*, so the converse is *if $Q$ then $P$*, which is "$P$ if $Q$". Option 3, "$Q$ if $P$", means *if $P$ then $Q$*, the original. Option 4 is the contrapositive.
:::

::: q mcq d2 id=conv-03 sec=3
For positive integers $n$, consider:

I. If $n$ is a multiple of 6, then $n$ is a multiple of 3.
II. If $n^2$ is a multiple of 3, then $n$ is a multiple of 3.
III. If $n$ is prime, then $n + 2$ is prime.

For which of these statements is the **converse** true?
- [ ] I only
- [x] II only
- [ ] III only
- [ ] I and II only
- [ ] II and III only
--- explanation
I's converse "multiple of 3 implies multiple of 6" fails at 3. II's converse "if $n$ is a multiple of 3 then $n^2$ is" is true ($9k^2 = 3 \cdot 3k^2$). III's converse "if $n + 2$ is prime then $n$ is prime" fails at $n = 1$ (3 is prime, 1 is not) and at $n = 9$ (11 prime, 9 not). Note III itself is false ($n = 7$), and II is true too, but the question is only about the converses.
:::

::: q mcq d2 id=conv-04 sec=4
For real $x$, let A be "$x^2 < 1$" and B be "$x < 1$". The statement "if A then B" is true. Which value of $x$ is a counterexample to its converse?
- [ ] $x = 0$
- [ ] $x = 0.5$
- [ ] $x = 2$
- [x] $x = -3$
- [ ] The converse is also true, so there is none.
--- explanation
The converse is *if $x < 1$ then $x^2 < 1$*. A counterexample needs $x < 1$ and $x^2 \ge 1$: $x = -3$ gives $-3 < 1$ and $9 \ge 1$. $x = 0$ and $0.5$ satisfy both; $x = 2$ makes the converse's hypothesis false. In sets, $(-1, 1)$ is a proper subset of $(-\infty, 1)$, and the counterexamples to the converse lie in $(-\infty, -1]$.
:::

::: q mcq d2 id=conv-05 sec=5
It is known that "if a student passes the exam, then they attended the revision course" is true. Which of the following **must** also be true?
- [ ] If a student attended the revision course, then they passed the exam.
- [ ] If a student did not pass the exam, then they did not attend the revision course.
- [x] If a student did not attend the revision course, then they did not pass the exam.
- [ ] Every student attended the revision course.
- [ ] Some student attended the revision course but did not pass.
--- explanation
Only the contrapositive (swap and negate) is guaranteed. Option 1 is the converse and option 2 is the inverse, which are equivalent to each other and not to the original. Options 4 and 5 are claims about which situations actually occur, which the implication does not tell us.
:::

::: q mcq d2 id=conv-06 sec=5
Which pair of statements is always logically equivalent?
- [ ] A statement and its converse.
- [x] The converse and the inverse of a statement.
- [ ] A statement and its inverse.
- [ ] The converse and the contrapositive of a statement.
- [ ] A statement and its negation.
--- explanation
The inverse *if not A then not B* is the contrapositive of the converse *if B then A*, so they are equivalent: both fail only when A is false and B is true. The original is equivalent to its contrapositive, not to the converse or inverse.
:::

::: q mcq d2 id=conv-07 sec=6
A student wants to prove that, for integers $n$, "$n$ is even if and only if $n^2$ is even". Which pair of proofs would be enough?
- [ ] A proof that if $n$ is even then $n^2$ is even, and a proof that if $n^2$ is odd then $n$ is odd.
- [x] A proof that if $n$ is even then $n^2$ is even, and a proof that if $n$ is odd then $n^2$ is odd.
- [ ] A proof that if $n^2$ is odd then $n$ is odd, and a proof that if $n$ is even then $n^2$ is even, checked for $n = 2, 4, 6$.
- [ ] A proof that if $n$ is even then $n^2$ is even, alone.
- [ ] Checking all integers from 1 to 100.
--- explanation
We need *if $n$ even then $n^2$ even* and its converse *if $n^2$ even then $n$ even*. "If $n$ odd then $n^2$ odd" is the contrapositive of the converse, so it proves the converse. In option 1, "if $n^2$ odd then $n$ odd" is the contrapositive of the first statement, so the same direction is proved twice. Checking examples proves nothing general.
:::

::: q mcq d2 id=conv-08 sec=7
Which of the following statements has a **false** converse?
- [ ] If a triangle has a right angle opposite side $c$, then $a^2 + b^2 = c^2$.
- [ ] If a positive integer is divisible by 9, then its digit sum is divisible by 9.
- [ ] If $P$ lies on the circle with diameter $AB$ (and $P \ne A, B$), then angle $APB$ is a right angle.
- [x] If $p$ is prime, then $p$ divides $2^p - 2$.
- [ ] If the last digit of a positive integer is 0 or 5, then it is divisible by 5.
--- explanation
The converse of option 4, "if $n$ divides $2^n - 2$ then $n$ is prime", fails at $n = 341 = 11 \times 31$. The converses of Pythagoras, the test for 9 and Thales' theorem are all true, as proved in the lesson. The converse of option 5, "if a positive integer is divisible by 5 then its last digit is 0 or 5", is also true, since a multiple of 5 is $10q + r$ with $r = 0$ or $5$ forced.
:::

::: q mcq d3 id=conv-09 sec=8
A student solves $\sqrt{x + 2} = -x$ by squaring to get $x^2 - x - 2 = 0$, so $x = 2$ or $x = -1$. Which statement is correct?
- [ ] Both values are solutions, because each step was correct.
- [ ] Only $x = 2$ is a solution.
- [x] Only $x = -1$ is a solution; $x = 2$ arises because squaring is not reversible.
- [ ] Neither value is a solution.
- [ ] The equation has no real solutions because square roots cannot equal negative numbers.
--- explanation
Check: $x = -1$ gives $\sqrt1 = 1 = -(-1)$, correct. $x = 2$ gives $\sqrt4 = 2 \ne -2$. Squaring gave the forward implication only; its converse is false, so it let in the solution of $\sqrt{x + 2} = x$. Option 5 is wrong because $-x$ is positive when $x$ is negative.
:::

::: q mcq d2 id=conv-10 sec=9
What is the converse of "only prime numbers have exactly two positive factors"?
- [ ] Only numbers with exactly two positive factors are not prime.
- [x] All prime numbers have exactly two positive factors.
- [ ] Only prime numbers do not have exactly two positive factors.
- [ ] Some prime numbers have exactly two positive factors.
- [ ] No prime number has exactly two positive factors.
--- explanation
"Only P are Q" means *if Q then P*: if a number has exactly two factors, it is prime. The converse is *if a number is prime, it has exactly two factors*, that is, "all primes have exactly two positive factors". Both are true here (this is the definition of a prime).
:::

::: q mcq d3 id=conv-11 sec=10
It is known that the statement "for all $x$, if A($x$) then B($x$)" is true and that its converse is false. Which of the following must be true?
- [ ] There is a value of $x$ with A($x$) true and B($x$) false.
- [x] There is a value of $x$ with B($x$) true and A($x$) false.
- [ ] A($x$) is false for every $x$.
- [ ] B($x$) is true for every $x$.
- [ ] The negation of the original statement is true.
--- explanation
The converse is false, so its negation holds: some $x$ has B true and A false. Option 1 would make the original false. Options 3 and 4 are possible situations but not forced. In sets, the A-set is a proper subset of the B-set.
:::

::: q mcq d3 id=conv-12 sec=11
For which real values of $k$ are both the statement "for all real $x$, if $x > k$ then $x^2 > 1$" and its converse true?
- [ ] $k = 1$
- [ ] $k \ge 1$
- [ ] $k = -1$
- [ ] $-1 \le k \le 1$
- [x] No values of $k$
--- explanation
Both are true exactly when $(k, \infty) = (-\infty, -1) \cup (1, \infty)$. A single interval $(k, \infty)$ can never equal a set with two separate pieces, so no $k$ works. The original alone is true for $k \ge 1$; the converse fails for every $k$ because $x = \min(k, -1) - 1$ has $x^2 > 1$ but $x \le k$.
:::

::: q numeric d2 id=conv-13 sec=4 answer=10 tol=0
The statement "if a positive integer is a multiple of 6, then it is even" is true. How many integers from 1 to 30 are counterexamples to its **converse**?
--- explanation
The converse is "if a positive integer is even, then it is a multiple of 6". Counterexamples are even numbers that are not multiples of 6. There are 15 even numbers up to 30 and 5 multiples of 6, so **10** counterexamples: 2, 4, 8, 10, 14, 16, 20, 22, 26, 28.
:::

::: q numeric d3 id=conv-14 sec=9 answer=11 tol=0
For each positive integer $k$, the statement "for every positive integer $n$, if $k$ divides $n$ then $k$ divides $n^2$" is true. For how many values of $k$ with $1 \le k \le 15$ is its converse true?
--- explanation
The converse "if $k \mid n^2$ then $k \mid n$" holds exactly when $k$ has no square prime factor. In 1 to 15 the values with a square prime factor are 4, 8, 9 and 12, so the converse is true for the other $15 - 4 = $ **11** values: 1, 2, 3, 5, 6, 7, 10, 11, 13, 14, 15. A counterexample for each of the four failures is $n = k/p$, for example $k = 12$, $n = 6$.
:::

::: q written d2 id=conv-15 sec=3 marks=3
For positive integers $a$ and $b$, consider the statement "if $a$ and $b$ are both odd, then $ab$ is odd".

(a) Write down its converse.
(b) Prove that both the statement and its converse are true.
--- markscheme
- B1 Converse: if $ab$ is odd, then $a$ and $b$ are both odd.
- B1 Proves the original, for example $(2m + 1)(2n + 1) = 2(2mn + m + n) + 1$.
- B1 Proves the converse, for example by contrapositive: if one of $a$, $b$ is even, say $a = 2m$, then $ab = 2mb$ is even.
--- model
(a) If $ab$ is odd, then $a$ and $b$ are both odd.
(b) Original: write $a = 2m + 1$ and $b = 2n + 1$. Then $ab = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1$, which is odd. Converse: prove the contrapositive, "if $a$ and $b$ are not both odd, then $ab$ is not odd". If they are not both odd, one is even; say $a = 2m$. Then $ab = 2(mb)$ is even. So the converse holds, and $ab$ is odd if and only if $a$ and $b$ are both odd.
--- explanation
This example is from the style of the official notes, and it is an "iff". Proving the converse via its contrapositive is the standard technique.
:::

::: q written d3 id=conv-16 sec=6 marks=4
A student claims to have proved "for every integer $n$, $n^2 - 1$ is divisible by 8 if and only if $n$ is odd" by writing:

"Suppose $n$ is odd, $n = 2k + 1$. Then $n^2 - 1 = 4k(k + 1)$, which is divisible by 8 because $k(k + 1)$ is even. Also, if $n^2 - 1$ is not divisible by 8, then $n$ is not odd, by the same argument. So the result holds both ways."

(a) Explain what the student has actually proved.
(b) Complete a correct proof of the "if and only if" statement.
--- markscheme
- B1 Identifies that the first part proves "if $n$ is odd then $8 \mid n^2 - 1$".
- B1 Identifies that the second sentence is the contrapositive of the first, so the same direction has been proved, not the converse.
- M1 States the converse needed: if $8 \mid n^2 - 1$ then $n$ is odd (or the inverse: if $n$ is even then $8 \nmid n^2 - 1$).
- A1 Proves it, for example: if $n$ is even, $n^2 - 1$ is odd, so not divisible by 8.
--- model
(a) The first part proves "if $n$ is odd, then $8 \mid n^2 - 1$". The second sentence is "if $8 \nmid n^2 - 1$ then $n$ is not odd", which is the contrapositive of the first, so it is the same statement. The converse, "if $8 \mid n^2 - 1$ then $n$ is odd", has not been addressed.
(b) The first part stands. For the converse, prove the inverse (which is equivalent to it): suppose $n$ is even, $n = 2k$. Then $n^2 - 1 = 4k^2 - 1$ is odd, so it is not divisible by 8. Hence if $8 \mid n^2 - 1$, $n$ cannot be even, so $n$ is odd. Both directions are now proved.
--- explanation
This is the most common flaw in "iff" proofs: proving a statement and its contrapositive. Equivalent statements prove nothing new.
:::

::: q written d3 id=conv-17 sec=8 marks=4
Solve $\sqrt{3x + 10} = x + 2$ for real $x$, making clear which steps are reversible and how you deal with any step that is not.
--- markscheme
- M1 Squares to obtain $3x + 10 = x^2 + 4x + 4$, noting this is a one-way step (or using $\Rightarrow$).
- A1 Obtains $x^2 + x - 6 = 0$, so $x = 2$ or $x = -3$.
- M1 Checks both candidates in the original equation (or uses the condition $x + 2 \ge 0$).
- A1 Concludes $x = 2$ only, with $x = -3$ rejected because $\sqrt1 = 1 \ne -1$.
--- model
If $\sqrt{3x + 10} = x + 2$, then squaring gives $3x + 10 = x^2 + 4x + 4$ (this step is not reversible, because squaring loses sign). So $x^2 + x - 6 = 0$, that is, $(x + 3)(x - 2) = 0$, so $x = -3$ or $x = 2$. These are the only possible solutions. Check: $x = 2$ gives $\sqrt{16} = 4 = 2 + 2$, which works. $x = -3$ gives $\sqrt{1} = 1$ but $x + 2 = -1$, which fails. So the only solution is $x = 2$.
--- explanation
The squaring step shows any solution lies in $\{-3, 2\}$; the check supplies the converse direction for each candidate individually.
:::

::: q mcq d1 id=conv-18 sec=1 kind=detail
In the lesson *If A then B*, the error of using the converse of a true statement in a deduction was given a name. What is it?
- [ ] Denying the antecedent
- [x] Affirming the consequent
- [ ] Modus tollens
- [ ] Modus ponens
- [ ] Proof by contradiction
--- explanation
From *if A then B* and B, concluding A uses the converse *if B then A*. That is affirming the consequent. Denying the antecedent uses the inverse, which is equivalent to the converse, but the name for the converse error is affirming the consequent.
:::

::: q mcq d1 id=conv-19 sec=2 kind=detail
When you form the converse of "for all positive integers $n$, if A($n$) then B($n$)", what happens to the quantifier and the set?
- [x] Both stay the same; only the implication inside is reversed.
- [ ] "For all" becomes "there exists".
- [ ] The set changes to all integers.
- [ ] The quantifier is removed.
- [ ] "For all" becomes "for no".
--- explanation
The converse is "for all positive integers $n$, if B($n$) then A($n$)". Changing the quantifier is what happens in a negation, not a converse.
:::

::: q numeric d1 id=conv-20 sec=7 kind=detail answer=561 tol=0
What is the smallest Carmichael number, the counterexample in this lesson to the converse of Fermat's little theorem?
--- explanation
$561 = 3 \times 11 \times 17$, and for each prime factor $p$, $p - 1$ divides 560. So $561 \mid a^{560} - 1$ for every $a$ coprime to 561, although 561 is composite.
:::

::: q mcq d2 id=conv-21 sec=7 kind=detail
In the lesson's proof of the converse of Pythagoras' theorem by construction, which congruence criterion is used?
- [ ] SAS
- [ ] ASA
- [x] SSS
- [ ] RHS
- [ ] AAA
--- explanation
A right-angled triangle with legs $a$ and $b$ is constructed; by Pythagoras its third side is $c$. The two triangles share three side lengths, so they are congruent by SSS, and the angle between $a$ and $b$ is a right angle. (RHS would need a right angle in the original triangle, which is what we are trying to prove.)
:::

::: q mcq d2 id=conv-22 sec=5 kind=detail
In the "square" of four related statements, which statement sits diagonally opposite the converse, and so is equivalent to it?
- [ ] The original
- [x] The inverse
- [ ] The contrapositive
- [ ] The negation
- [ ] None; no statement is equivalent to the converse
--- explanation
Original (top left) and contrapositive (bottom right) are one diagonal; converse (top right) and inverse (bottom left) are the other. Diagonal pairs are equivalent.
:::

::: q mcq d2 id=conv-23 sec=9 kind=detail
From the true statement "if $n$ is even and $n > 2$, then $n$ is not prime" (positive integers $n$), which partial converse is **true**?
- [ ] If $n$ is not prime, then $n$ is even and $n > 2$.
- [ ] If $n > 2$ and $n$ is not prime, then $n$ is even.
- [x] If $n$ is even and $n$ is not prime, then $n > 2$.
- [ ] If $n$ is not prime, then $n > 2$.
- [ ] If $n$ is not prime, then $n$ is even.
--- explanation
The even positive integers that are not prime are 4, 6, 8, …, all greater than 2 (the only even number at most 2 is 2 itself, which is prime). Options 1, 2 and 5 fail at $n = 9$, and option 4 fails at $n = 1$, which is not prime and not greater than 2.
:::

::: q mcq d2 id=conv-24 sec=10 kind=detail
What is the negation of the converse of "if A then B"?
- [ ] A and not B
- [x] B and not A
- [ ] If not B then not A
- [ ] Not A or B
- [ ] If B then not A
--- explanation
The converse is *if B then A*, and the negation of *if X then Y* is *X and not Y*. So the negation of the converse is *B and not A*. "A and not B" is the negation of the original.
:::

::: q numeric d2 id=conv-25 sec=11 kind=detail answer=2 tol=0
In the worked example "A statement and its converse with a parameter", $T(a)$ was "for every real $x$, if $|x| < a$ then $x^2 < 4$". For which single value of $a$ are $T(a)$ and its converse both true?
--- explanation
$T(a)$ is true for $a \le 2$ and its converse for $a \ge 2$, so both hold exactly at $a = 2$, where the two sets are both $(-2, 2)$.
:::
