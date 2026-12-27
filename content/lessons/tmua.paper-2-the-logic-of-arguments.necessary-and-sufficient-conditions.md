---
id: tmua.paper-2-the-logic-of-arguments.necessary-and-sufficient-conditions
title: Necessary and sufficient conditions
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Translate "A is sufficient for B" and "A is necessary for B" into the standard form *if … then …* instantly, and explain why the arrows point the way they do.
- Explain, in at least three different ways, why "A is necessary for B" means *if B then A* and not *if A then B*.
- Classify any condition as necessary but not sufficient, sufficient but not necessary, necessary and sufficient, or neither, and justify each verdict with a proof or a counterexample.
- Use the set picture: a sufficient condition sits inside the target set, a necessary condition sits around it.
- Recognise necessary and sufficient conditions in algebra, number and calculus: discriminants, divisibility tests, stationary points and squaring both sides of an equation.
- Find the values of a parameter for which a given condition is sufficient, or necessary, for a given statement.

# Prerequisites
- The lesson *If A then B*: an implication is false only when its hypothesis is true and its conclusion is false.
- The lessons *A if B and A only if B*, *Converse of a statement* and *Contrapositive of a statement*.
- Solving linear and quadratic inequalities, the discriminant of a quadratic, and basic facts about divisibility and parity.

# Why necessary and sufficient matters
The TMUA content specification lists the terms **necessary** and **sufficient** among the logic of arguments, alongside *if A then B*, "only if", "if and only if", the converse and the contrapositive. In Paper 2 they appear in one of the most recognisable question shapes in the whole test: a statement is given, a condition is given, and you must decide whether the condition is necessary, sufficient, both or neither. The five or so options look the same in every paper, which is good news. Once you have a reliable method, these questions become some of the quickest marks available.

They also matter far beyond the TMUA. Every theorem at university is a statement about conditions. "A continuous function on a closed interval is bounded" says that continuity on a closed interval is **sufficient** for boundedness. "If a series converges then its terms tend to zero" says that terms tending to zero is **necessary** for convergence (and, famously, not sufficient: think of $1 + \tfrac12 + \tfrac13 + \cdots$). A Cambridge supervisor will ask you, again and again, "is that condition necessary, or only sufficient?" Being able to answer quickly and correctly is a large part of thinking like a mathematician.

Here is the whole lesson in two lines. Learn them now; the rest of the lesson makes them impossible to forget.

> **A is sufficient for B** means **if A then B**: A is enough to guarantee B.
>
> **A is necessary for B** means **if B then A**: B cannot happen without A.

Notice that the two definitions put A on opposite sides of the arrow. A sufficient condition sits at the **start** of the arrow. A necessary condition sits at the **end** of the arrow. That reversal is the single source of almost every error in this topic, so it deserves most of our attention.

Pause and predict: for a whole number $n$, is "$n$ is even" necessary for "$n$ is divisible by 4", sufficient for it, both, or neither? Decide before reading on, and say why.

(Answer: necessary but not sufficient. Every multiple of 4 is even, so *if divisible by 4 then even*, which makes "even" necessary. But 6 is even and not divisible by 4, so "even" is not enough, not sufficient.)

# Sufficient: enough to guarantee
Start with the easier word. A condition is **sufficient** for an outcome if, whenever the condition holds, the outcome is guaranteed. Formally:

$$\text{A is sufficient for B} \quad\text{means}\quad \text{if A then B} \quad (A \Rightarrow B).$$

Everyday examples make the idea natural.

- "Being in London is sufficient for being in England." If you are in London, you are certainly in England.
- "Scoring 100% is sufficient for passing the test." Nothing more is needed.
- "Having a winning lottery ticket is sufficient for winning a prize." The ticket alone does it.

Mathematical examples work exactly the same way.

- For an integer $n$: "$n$ is divisible by 10" is sufficient for "$n$ is even", because $10k = 2(5k)$.
- For real $x$: "$x > 5$" is sufficient for "$x^2 > 25$", because if $x > 5 > 0$ then multiplying $x > 5$ by the positive numbers $x$ and $5$ gives $x^2 > 5x > 25$.
- For a quadratic $ax^2 + bx + c$ with $a \neq 0$: "$b^2 - 4ac > 0$" is sufficient for "the equation $ax^2 + bx + c = 0$ has a real root".

The key thing to understand is what a sufficient condition does **not** say. It says nothing at all about what happens when the condition fails. Being in London is sufficient for being in England, but people in Manchester are also in England. "$x > 5$" is sufficient for "$x^2 > 25$", but $x = -6$ also has $x^2 > 25$. A sufficient condition is one route to the outcome, not the only route.

The TMUA Notes on Logic and Proof make this point with primes. Being an odd natural number greater than 1 whose only factors are 1 and itself is sufficient for being prime. The number 2 is prime and fails this condition (it is even), but that does not contradict anything: a sufficient condition never claimed to catch every case. If you meet a value where the condition fails and the outcome still holds, you have learnt that the condition is **not necessary**. You have not learnt anything against its sufficiency.

So there is exactly one way to show that A is **not** sufficient for B: produce an example in which A is true and B is false. That is a counterexample to *if A then B*, in the familiar sense.

- "$n$ is even" is not sufficient for "$n$ is divisible by 4": take $n = 6$, even, not divisible by 4.
- "$x^2 > 25$" is not sufficient for "$x > 5$": take $x = -6$, with $36 > 25$ and $-6 \le 5$.

A useful phrase to have in your head: **sufficient means "that will do"**. If someone tells you the condition holds, you can stop worrying about the outcome.

# Necessary: cannot do without
A condition is **necessary** for an outcome if the outcome cannot happen without it. Whenever the outcome happens, the condition must have held. Formally:

$$\text{A is necessary for B} \quad\text{means}\quad \text{if B then A} \quad (B \Rightarrow A).$$

Everyday examples again:

- "Being over 17 is necessary for holding a full UK driving licence." Everyone with a full licence is over 17, but being over 17 does not give you a licence.
- "Oxygen is necessary for a fire." Wherever there is a fire, there is oxygen; but oxygen alone does not make a fire.
- "Entering the lottery is necessary for winning it." Every winner entered; most people who entered did not win.

In each case the condition is a **requirement**, a gate that the outcome has to pass through. It does not cause the outcome or guarantee it.

Mathematical examples:

- For an integer $n$: "$n$ is even" is necessary for "$n$ is divisible by 4". Every multiple of 4 is even.
- For real $x$: "$x > -3$" is necessary for "$x^2 < 9$", because $x^2 < 9$ forces $-3 < x < 3$.
- For two triangles: having one side of the same length is necessary for the triangles to be congruent. Congruent triangles have all three sides equal, so certainly one pair of equal sides. But two triangles can share a side length without being congruent. This is the example given in the TMUA Notes on Logic and Proof, and it shows the typical shape: a necessary condition is often a small piece of the outcome.

The most useful reformulation uses the contrapositive. *If B then A* is equivalent to *if not A then not B*. So:

$$\text{A is necessary for B} \;\equiv\; \text{if not A then not B}.$$

This is the reading that matches the English word. "Necessary" means "you cannot have B without A", which literally says that without A there is no B. When you are unsure which way a necessary condition points, say this sentence aloud: **without A, no B**. Then turn it round into *if B then A*.

To show that A is **not** necessary for B, you need an example in which B happens without A: B true and A false. That is a counterexample to *if B then A*.

- "$n$ is divisible by 4" is not necessary for "$n$ is even": take $n = 2$, even but not divisible by 4.
- "$x > 0$" is not necessary for "$x^2 > 1$": take $x = -2$.

A useful phrase: **necessary means "you can't do without it"**.

# Why "necessary for B" means if B then A
This is the idea that trips up most students, because the word order "A is necessary for B" puts A first, and instinct wants the arrow to start at A. We will look at it from four directions. Any one of them should convince you; together they make the direction impossible to forget.

**Way 1: rule out the forbidden situation.** List the four combinations of truth values and ask which one "A is necessary for B" forbids.

| A | B | Allowed by "A is necessary for B"? |
|---|---|---|
| true | true | Yes: B happened, and the requirement A was met. |
| true | false | Yes: meeting a requirement does not force the outcome. |
| false | true | **No**: B happened without its requirement A. |
| false | false | Yes: without A there is no B, as promised. |

The single forbidden row is B true with A false. The implication *if B then A* is false in exactly that row and true in the other three. Two statements that are false in exactly the same situations are logically equivalent, so "A is necessary for B" is *if B then A*.

Do the same for "A is sufficient for B". It forbids A true with B false (A happened, and yet it did not deliver B). That is the falsifying row of *if A then B*. So the two definitions differ in exactly one respect: which row they forbid.

::: viz truthtable vars=A,B quiz=yes | Column 1 is "A is sufficient for B"; column 2 is "A is necessary for B". Fill both in by finding the single forbidden row of each, then check. Notice that they disagree in two rows.
A -> B
B -> A
:::

**Way 2: the contrapositive.** "Necessary" means "without A, no B", which is *if not A then not B*. The contrapositive of *if not A then not B* is *if B then A*. So the necessary condition must sit at the end of the arrow.

**Way 3: a sentence you cannot misread.** "A passport is necessary for boarding an international flight." Nobody thinks this means *if you have a passport then you board a flight*: millions of people with passports are at home right now. It means *if you board an international flight then you have a passport*. The passport is checked at the gate; it is a requirement. Whenever you are unsure, replace A and B by "passport" and "board the flight" and read the arrow off the example.

**Way 4: numerically.** For real $x$, consider the claim "$x^2 = 4$ is necessary for $x = 2$". Reading it correctly as *if $x = 2$ then $x^2 = 4$*, it is true. Reading it wrongly as *if $x^2 = 4$ then $x = 2$*, it is false, because $x = -2$. Ask which reading is the sensible claim: "you cannot have $x = 2$ without $x^2 = 4$". Plainly true. So the correct reading is *if $x = 2$ then $x^2 = 4$*, the necessary condition at the end of the arrow.

There is one more tidy way to see the whole picture. The two words describe the **same** arrow from opposite ends:

$$A \Rightarrow B \quad\text{means}\quad \text{A is sufficient for B} \quad\text{and equally}\quad \text{B is necessary for A}.$$

That is the most important single line in the lesson. One implication, two descriptions. The start of the arrow is sufficient for the end; the end of the arrow is necessary for the start. "If it is raining then the ground is wet" tells you that rain is sufficient for a wet ground, and that a wet ground is necessary for rain (it cannot be raining while the ground stays dry).

Pause and predict: "a number is divisible by 9 only if it is divisible by 3". Which condition is necessary for which? (Translate: *if divisible by 9 then divisible by 3*. The start, divisible by 9, is sufficient for divisible by 3; the end, divisible by 3, is necessary for divisible by 9.)

# The set picture: inside and around
In the lesson on *if A then B* you saw that *for all $x$, if P($x$) then Q($x$)* means that the set of values making P true is a subset of the set making Q true. Apply this to the two words. Let $T$ be the **target** set, where the outcome B holds, and $S$ the set where the condition A holds.

- A is **sufficient** for B means $A \Rightarrow B$, so $S \subseteq T$. **A sufficient condition's set sits inside the target.**
- A is **necessary** for B means $B \Rightarrow A$, so $T \subseteq S$. **A necessary condition's set sits around the target.**
- A is **both** means $S = T$.
- A is **neither** means neither set contains the other.

This gives a second way to remember the words. A sufficient condition is a **smaller**, more demanding region: if you are in it, you are certainly in the target. A necessary condition is a **larger**, more relaxed region: everyone in the target is in it, but it lets in extra people too.

Take the target B: $x^2 < 4$, so $T = (-2, 2)$.

- "$0 < x < 1$" has set $(0, 1) \subseteq (-2, 2)$, so it is sufficient. It is not necessary, because $x = -1$ is in the target but not in $(0, 1)$.
- "$x < 3$" has set $(-\infty, 3) \supseteq (-2, 2)$, so it is necessary. It is not sufficient, because $x = -5$ satisfies $x < 3$ but not $x^2 < 4$.
- "$|x| < 2$" has set exactly $(-2, 2)$, so it is necessary and sufficient.
- "$x > 1$" has set $(1, \infty)$, which neither contains nor is contained in $(-2, 2)$. It is not sufficient ($x = 3$) and not necessary ($x = 0$).

::: viz numberline from=-4 to=4 int=no x=0.5 | Sufficient: A is $0 < x < 1$, B is $x^2 < 4$. Drag x everywhere. The check never fails, because the A band sits inside the B band. Then notice the values in B but not in A, such as $x = -1$: they show A is not necessary.
A: x > 0 and x < 1
B: x^2 < 4
:::

::: viz numberline from=-6 to=4 int=no x=0 | Necessary: here the arrow runs from the target. A is $x^2 < 4$ and B is $x < 3$, so the check is "if $x^2 < 4$ then $x < 3$", which says $x < 3$ is necessary for $x^2 < 4$. Drag x: it never fails. Now find a value like $x = -5$ in the B band but outside the A band: that shows $x < 3$ is not sufficient.
A: x^2 < 4
B: x < 3
:::

The set picture turns every classification question about inequalities into a question about intervals. Solve the target to a set, solve the condition to a set, and look at which contains which. Always test the boundary points and negative values on purpose; that is where setters hide the trap.

# Both, one or neither: the four verdicts
Putting the two words together gives four possible verdicts for a condition A and a target B. TMUA options very often list exactly these.

| Verdict | $A \Rightarrow B$? | $B \Rightarrow A$? | Sets |
|---|---|---|---|
| sufficient but not necessary | yes | no | $S \subsetneq T$ |
| necessary but not sufficient | no | yes | $T \subsetneq S$ |
| necessary and sufficient | yes | yes | $S = T$ |
| neither necessary nor sufficient | no | no | neither contains the other |

Each verdict is a pair of yes/no answers, so **every classification needs two checks**, one for each direction. Students lose marks by doing one check and stopping. If you show A is sufficient, you still have to decide whether it is also necessary.

"A is necessary and sufficient for B" is exactly "A if and only if B". One half, *if A then B*, is the sufficiency; the other half, *if B then A*, is the necessity. The TMUA Notes give the example that two triangles having the same three angles is a necessary and sufficient condition for them to be similar. Necessary and sufficient conditions are the most valuable kind, because they let you replace a statement with something equivalent that may be far easier to check: "a whole number is divisible by 3 if and only if the sum of its digits is divisible by 3" lets you test 7,341,252 in your head.

Here is a complete classification against the target B: "$n$ is divisible by 12", for positive integers $n$.

- "$n$ is divisible by 24": sufficient ($24k = 12 \cdot 2k$), not necessary ($n = 12$).
- "$n$ is divisible by 6": necessary ($12k = 6 \cdot 2k$), not sufficient ($n = 6$).
- "$n$ is divisible by 3 and by 4": necessary and sufficient, because 3 and 4 have no common factor, so a number divisible by both is divisible by $3 \times 4 = 12$, and conversely.
- "$n$ is divisible by 8": neither. Not sufficient ($n = 8$ is not a multiple of 12). Not necessary ($n = 12$ is not a multiple of 8).

::: viz venn | A is "divisible by 12", B is "divisible by 6". A sits inside B. Shade "A and not B" to confirm it is empty (so divisible by 12 is sufficient for divisible by 6), then shade "B and not A" and name a number living there, such as 18 (so it is not necessary).
A: divisible by 12
B: divisible by 6
subset: A in B
check: A and not B
preset: B and not A | Divisible by 6 but not by 12
preset: A -> B | If divisible by 12 then divisible by 6
:::

Notice the word **"but"** in the verdicts. "Necessary but not sufficient" is a claim with two parts and both must be justified: the "necessary" part with a proof (or a set inclusion), the "not sufficient" part with a counterexample. The same goes for "sufficient but not necessary".

# Stronger and weaker conditions
The set picture suggests a useful vocabulary. Say that a condition P is **stronger** than Q if $P \Rightarrow Q$: P is more demanding, so its set is smaller. Then Q is **weaker** than P. Divisible by 24 is stronger than divisible by 12, which is stronger than divisible by 6, which is stronger than even. We can draw this as a chain:

$$24 \mid n \;\Rightarrow\; 12 \mid n \;\Rightarrow\; 6 \mid n \;\Rightarrow\; 2 \mid n.$$

Relative to the target "$12 \mid n$", everything to the **left** is sufficient and everything to the **right** is necessary. This is the general pattern:

> Conditions **stronger** than the target are sufficient for it. Conditions **weaker** than the target are necessary for it.

The chain also explains two facts that TMUA questions like to test.

1. **Sufficiency passes forwards along a chain.** If P is sufficient for Q and Q is sufficient for R, then P is sufficient for R. ($P \Rightarrow Q$ and $Q \Rightarrow R$ give $P \Rightarrow R$.)
2. **Necessity passes backwards.** If R is necessary for Q and Q is necessary for P, then R is necessary for P. This is the same chain read from the other end.

Mixed statements chain too, once each is turned into an arrow. Suppose P is sufficient for R and Q is necessary for R. The arrows are $P \Rightarrow R$ and $R \Rightarrow Q$, so $P \Rightarrow Q$: P is sufficient for Q. With the chain: divisible by 24 is sufficient for divisible by 12, and even is necessary for divisible by 12, so divisible by 24 is sufficient for even. But if P and Q are **both** sufficient for R ($P \Rightarrow R$ and $Q \Rightarrow R$), the arrows meet head to head and nothing follows about P and Q: divisible by 24 and divisible by 36 are both sufficient for divisible by 12, yet neither implies the other (24 and 36). Chains are the cleanest way to handle these deductions. Write every statement as an arrow and follow the arrows; only arrows that line up nose to tail can be combined.

A parameter version of this idea is extremely common. Consider the quadratic equation $x^2 + bx + 4 = 0$. It has real roots exactly when the discriminant is non-negative:

$$b^2 - 16 \ge 0 \iff |b| \ge 4.$$

So "$|b| \ge 4$" is the necessary and sufficient condition. Now classify some others:

- "$b > 5$" is stronger (its set $(5, \infty)$ is inside $(-\infty, -4] \cup [4, \infty)$), so it is sufficient, not necessary ($b = 4$ gives the repeated root $x = -2$).
- "$b^2 \ge 9$" is weaker ($|b| \ge 3$ contains $|b| \ge 4$), so it is necessary, not sufficient ($b = 3.5$ gives discriminant $12.25 - 16 = -3.75 < 0$).
- "$b \ge 4$" is sufficient but not necessary ($b = -4$ gives the repeated root $x = 2$).
- "$b \ne 0$" is necessary (if $|b| \ge 4$ then certainly $b \ne 0$) but far from sufficient.

::: viz plot x=-6:6 y=-4:12 | Slide b and watch the parabola $y = x^2 + bx + 4$. It meets the x-axis exactly when $|b| \ge 4$. Try $b = 3.5$: it satisfies $b^2 \ge 9$, yet the curve stays above the axis, so $b^2 \ge 9$ is necessary but not sufficient.
y = x^2 + b*x + 4
param b = 3.5 [-6, 6]
:::

Pause and predict: is "$b > 4$" necessary for the equation to have two **distinct** real roots? (Two distinct roots need $b^2 - 16 > 0$, that is, $|b| > 4$. The value $b = -5$ gives two distinct roots with $b \not> 4$, so "$b > 4$" is not necessary. It is sufficient.)

# Necessary and sufficient among if, only if and the arrows
Necessary and sufficient are just another vocabulary for implications, so they connect to every phrasing you have met. Here is the complete dictionary, with A and B statements.

| Wording | Standard form | Arrow |
|---|---|---|
| A is sufficient for B | if A then B | $A \Rightarrow B$ |
| A only if B | if A then B | $A \Rightarrow B$ |
| B if A | if A then B | $A \Rightarrow B$ |
| B is necessary for A | if A then B | $A \Rightarrow B$ |
| A is necessary for B | if B then A | $B \Rightarrow A$ |
| A if B | if B then A | $B \Rightarrow A$ |
| A is necessary and sufficient for B | A if and only if B | $A \Leftrightarrow B$ |

Two memory links connect this table to the previous lesson.

- The **sufficient** condition is the one introduced by **"if"**. In "B if A", the clause after "if" is A, which is sufficient for B.
- The **necessary** condition is the one introduced by **"only if"**. In "A only if B", the clause after "only if" is B, which is necessary for A.

So "A is necessary for B" can be written as "B only if A", or equally as "A if B". The TMUA Notes on Logic and Proof present it in that form. Do not let the letters confuse you: always ask, in the sentence in front of you, which clause is the requirement and which is the guarantee.

The converse and contrapositive also translate cleanly.

- The **contrapositive** of *if A then B* is *if not B then not A*. In the new words: if A is sufficient for B, then not B is sufficient for not A, and equally not A is necessary for not B. A useful consequence: **if A is necessary for B, then not A is sufficient for not B.** Without oxygen, no fire: the absence of oxygen is enough to guarantee no fire.
- The **converse** swaps the roles. If A is sufficient for B, the converse says A is necessary for B. These are different claims, and the classic error in this topic is to assume one from the other.

# How to show a condition fails
Every classification ends with a "yes" or a "no" for each direction, and the "no" answers are proved by examples. The rules are worth stating very precisely, because the wrong kind of example is a common way to lose a mark.

- To show A is **not sufficient** for B: find a case with **A true and B false**. (It breaks $A \Rightarrow B$.)
- To show A is **not necessary** for B: find a case with **B true and A false**. (It breaks $B \Rightarrow A$.)

A case with A false and B false shows nothing either way: it is consistent with sufficiency and with necessity. A case with both true shows nothing either way too. Only the two "mixed" cases carry information, and each one kills exactly one of the two properties.

Here is a numerical illustration. For integers $n$ from 1 to 20, consider the condition A: "$n$ is prime" and the target B: "$n$ is odd".

- Cases with A true and B false: $n = 2$ only. So "prime" is **not sufficient** for "odd", and $n = 2$ is the only counterexample in this range.
- Cases with B true and A false: $n = 1, 9, 15$. So "prime" is **not necessary** for "odd". (1 is not prime.)

Verdict: neither. Notice how different the two counterexample lists are: one has a single member, the other three. A setter may ask you to count them.

The negations are also worth writing out in words, since TMUA options sometimes describe them.

- "A is not sufficient for B" means: **there is a case where A holds and B fails.**
- "A is not necessary for B" means: **there is a case where B holds and A fails.**

Both negations are existence statements. You disprove a "for all" claim with one example; you never need more than one.

# Necessary and sufficient across mathematics
The words appear throughout the TMUA syllabus, and some of the examples below are favourites of question setters.

**Discriminants.** For $ax^2 + bx + c$ with $a \ne 0$, "$b^2 - 4ac \ge 0$" is necessary and sufficient for real roots, "$b^2 - 4ac > 0$" for two distinct real roots, and "$b^2 - 4ac = 0$" for a repeated root. A common slip is to drop the condition $a \ne 0$: if $a = 0$ the equation is not a quadratic, and "$b^2 - 4ac \ge 0$" is no longer the right test ($0x^2 + 0x + 1 = 0$ has $b^2 - 4ac = 0$ but no solutions at all).

**Divisibility tests.** "The digit sum is divisible by 9" is necessary and sufficient for divisibility by 9. "The last digit is even" is necessary and sufficient for divisibility by 2. "The last digit is 4" is sufficient for being even but not necessary.

**Stationary points.** For a differentiable function $f$ and an interior point $a$, "$f'(a) = 0$" is **necessary** for $f$ to have a local maximum or minimum at $a$. It is **not sufficient**: $f(x) = x^3$ has $f'(0) = 0$ but no maximum or minimum at 0 (it is a point of inflection). Going the other way, "$f'(a) = 0$ and $f''(a) > 0$" is **sufficient** for a local minimum, but **not necessary**: $f(x) = x^4$ has a minimum at 0 with $f''(0) = 0$. This pair of examples, $x^3$ and $x^4$, is worth knowing by heart; they are the standard counterexamples.

**Squaring both sides.** Solving $\sqrt{x + 6} = x$, we square to get $x + 6 = x^2$, so $x^2 - x - 6 = 0$, giving $x = 3$ or $x = -2$. Checking, $\sqrt{9} = 3$ works, but $\sqrt{4} = 2 \ne -2$. What happened? Squaring gives a **necessary** condition: if $\sqrt{x+6} = x$ then $x + 6 = x^2$. It is not sufficient, because squaring also lets in solutions of $-\sqrt{x+6} = x$. That is exactly why you must check solutions after squaring. In the language of this lesson, each step of working should say whether it gives a necessary condition ($\Rightarrow$) or a necessary and sufficient one ($\Leftrightarrow$). Errors in proofs, a later topic, are very often a $\Rightarrow$ step treated as a $\Leftrightarrow$.

**Parity and squares.** "$n$ is even" is necessary and sufficient for "$n^2$ is even". The "if" direction is direct ($n = 2k$ gives $n^2 = 4k^2$); the "only if" direction is best done by contrapositive (if $n$ is odd, $n = 2k + 1$, so $n^2 = 4k^2 + 4k + 1$ is odd).

**Series (a look ahead).** "The terms tend to zero" is necessary for an infinite series to converge, and not sufficient. This is the example every first-year analysis course uses, and the harmonic series is the counterexample.

# How TMUA tests this, and a method for each type
**Type 1: classify the condition.** A statement and a condition are given; the options are some version of necessary but not sufficient / sufficient but not necessary / necessary and sufficient / neither. Method:

1. Write the target as B and the condition as A.
2. Check $A \Rightarrow B$ (sufficiency). Prove it, or find A true and B false.
3. Check $B \Rightarrow A$ (necessity). Prove it, or find B true and A false.
4. Read the verdict off the pair of answers.

Never skip step 3 because step 2 felt decisive.

**Type 2: which of these conditions is sufficient (or necessary)?** Several conditions are listed. Method: solve the target to a set if possible. Sufficient conditions are those whose sets lie inside it; necessary conditions are those whose sets contain it. Expect one option to be the converse trap: a necessary condition offered as sufficient.

**Type 3: translate a sentence.** "Which statement says that P is necessary for Q?" Method: write the arrow $Q \Rightarrow P$, then translate each option to an arrow and match. The contrapositive $\text{not } P \Rightarrow \text{not } Q$ is a correct match and is often the intended answer because it looks different.

**Type 4: parameter questions.** "Find the values of $k$ for which '$x > k$' is a sufficient condition for '$x^2 > 9$'." Method: write the required set inclusion and solve it, testing the boundary.

**Type 5: deduction.** Several facts are given in the language of necessary and sufficient conditions, perhaps mixed with "if" and "only if". Method: convert every fact to an arrow, chain them, and use contrapositives to run arrows backwards from known falsehoods.

In every type, the decisive step is the translation into arrows. Write the arrow in the margin every time. It costs five seconds and prevents the most common error in the topic.

# Worked examples
::: example d1 | Classifying four conditions
For positive integers $n$, let B be the statement "$n$ is divisible by 12". Classify each condition as necessary but not sufficient, sufficient but not necessary, necessary and sufficient, or neither, for B.

(a) $n$ is divisible by 6.
(b) $n$ is divisible by 36.
(c) $n$ is divisible by 3 and by 4.
(d) $n$ is divisible by 8.
--- solution
For each condition A we check $A \Rightarrow B$ (sufficient) and $B \Rightarrow A$ (necessary).

(a) Sufficient? $n = 6$ is divisible by 6 but not by 12, so **no**. Necessary? If $n = 12k$ then $n = 6(2k)$, so **yes**. Verdict: **necessary but not sufficient**.

(b) Sufficient? If $n = 36k$ then $n = 12(3k)$, so **yes**. Necessary? $n = 12$ is divisible by 12 but not by 36, so **no**. Verdict: **sufficient but not necessary**.

(c) Sufficient? If $3 \mid n$ and $4 \mid n$, write $n = 4m$. Then $3 \mid 4m$, and since 3 is prime and does not divide 4, $3 \mid m$, so $m = 3j$ and $n = 12j$. **Yes**. Necessary? If $n = 12k$ then $n = 3(4k) = 4(3k)$. **Yes**. Verdict: **necessary and sufficient**.

(d) Sufficient? $n = 8$ is not divisible by 12. **No**. Necessary? $n = 12$ is not divisible by 8. **No**. Verdict: **neither**.

Mark-scheme point: each verdict needs two justifications, one for each direction. A counterexample must be checked against both statements.
:::

::: example d2 | Inequalities and the set picture
For real $x$, let B be the statement "$x^2 - 5x + 4 < 0$". Classify each of the following as a condition for B.

(a) $2 < x < 3$
(b) $x > 0$
(c) $|x - 2.5| < 1.5$
(d) $x > 3$
--- solution
First solve B: $x^2 - 5x + 4 = (x - 1)(x - 4) < 0 \iff 1 < x < 4$. So the target set is $T = (1, 4)$.

(a) The set $(2, 3)$ lies inside $(1, 4)$, so the condition is sufficient. It is not necessary: $x = 1.5$ is in $T$ but not in $(2, 3)$. **Sufficient but not necessary.**

(b) The set $(0, \infty)$ contains $(1, 4)$, so every $x$ in the target satisfies $x > 0$: necessary. It is not sufficient: $x = 5$ has $x > 0$ but $25 - 25 + 4 = 4 > 0$. **Necessary but not sufficient.**

(c) $|x - 2.5| < 1.5 \iff 1 < x < 4$, exactly $T$. **Necessary and sufficient.**

(d) The set $(3, \infty)$ is neither inside nor around $(1, 4)$. Not sufficient: $x = 5$. Not necessary: $x = 2$ is in $T$ but $2 \le 3$. **Neither.**

The habit to copy: solve the target first, then compare sets, then give one specific number for each "not".
:::

::: example d2 | The parameter versions
For real $x$ and a constant $k$:

(a) Find all values of $k$ for which "$x > k$" is a sufficient condition for "$x^2 > 9$".
(b) Find all values of $k$ for which "$x > k$" is a necessary condition for "$x^2 - 5x + 4 < 0$".
--- solution
(a) Sufficient means $x > k \Rightarrow x^2 > 9$, so we need $(k, \infty) \subseteq (-\infty, -3) \cup (3, \infty)$. A ray going off to infinity can only fit inside the right-hand piece, so we need $(k, \infty) \subseteq (3, \infty)$, that is, $k \ge 3$. Boundary check: at $k = 3$, every $x > 3$ has $x^2 > 9$. Good. At $k = 2.9$, the value $x = 3$ satisfies $x > 2.9$ but $x^2 = 9 \not> 9$. So the answer is $k \ge 3$.

(b) Necessary means $x^2 - 5x + 4 < 0 \Rightarrow x > k$, so we need $(1, 4) \subseteq (k, \infty)$, that is, $k \le 1$. Boundary check: at $k = 1$, every $x$ in $(1, 4)$ is greater than 1. Good. At $k = 1.1$, the value $x = 1.05$ is in the target but not greater than $1.1$. So the answer is $k \le 1$.

Notice the shape: sufficiency asks the condition to fit **inside** the target, which pushed $k$ up; necessity asks the condition to wrap **around** the target, which pushed $k$ down.
:::

::: example d3 | A divisibility classification with proofs
For a positive integer $n$, let B be "$n^2 - 1$ is divisible by 8". Classify each condition for B, with proof.

(a) $n$ is odd.
(b) $n$ is prime.
(c) $n$ leaves remainder 1 when divided by 4.
(d) $n$ is not divisible by 4.
--- solution
First we find out exactly when B holds.

If $n$ is odd, $n = 2k + 1$, and $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$. One of $k$ and $k + 1$ is even, so $k(k+1)$ is even and $8 \mid n^2 - 1$. If $n$ is even, $n^2$ is even, so $n^2 - 1$ is odd and not divisible by 8. Hence **B holds if and only if $n$ is odd**.

(a) By the argument above, **necessary and sufficient**.

(b) Sufficient? $n = 2$ is prime, and $2^2 - 1 = 3$ is not divisible by 8. **No.** Necessary? $n = 9$ is not prime, and $81 - 1 = 80 = 8 \times 10$. **No.** Verdict: **neither**.

(c) Sufficient? If $n = 4m + 1$ then $n$ is odd, so B holds. **Yes.** Necessary? $n = 3$ gives $9 - 1 = 8$, so B holds, but 3 leaves remainder 3. **No.** Verdict: **sufficient but not necessary**.

(d) Necessary? If B holds then $n$ is odd, so $n$ is not divisible by 4. **Yes.** Sufficient? $n = 2$ is not divisible by 4, but $3$ is not divisible by 8. **No.** Verdict: **necessary but not sufficient**.

The efficient strategy was to find a necessary and sufficient condition for B first ("$n$ odd"), and then compare every other condition with that simpler one. Comparing with "$n$ odd" is far easier than comparing with "$8 \mid n^2 - 1$".
:::

::: example d3 | Stationary points: two classic counterexamples
Let $f$ be a function that is differentiable everywhere, and let $a$ be a real number. Consider the statements

P: $f'(a) = 0$,  Q: $f$ has a local minimum at $a$,  R: $f'(a) = 0$ and $f''(a) > 0$ (assume $f''$ exists).

(a) Is P necessary for Q? Is it sufficient?
(b) Is R necessary for Q? Is it sufficient?
--- solution
(a) **Necessary: yes.** At an interior local minimum of a differentiable function the derivative is zero. (Idea of the proof: just to the right of $a$, the difference quotient $\frac{f(a+h) - f(a)}{h}$ is $\ge 0$; just to the left it is $\le 0$; both tend to $f'(a)$, so $f'(a) = 0$.) **Sufficient: no.** Take $f(x) = x^3$ and $a = 0$: $f'(0) = 0$, but $f(x) < 0 = f(0)$ for $x < 0$, so 0 is not a local minimum.

(b) **Sufficient: yes**, this is the second derivative test (if $f'(a) = 0$ and $f''(a) > 0$, then $f'$ is increasing through $a$, so negative just before and positive just after, and $f$ falls then rises). **Necessary: no.** Take $f(x) = x^4$ and $a = 0$: 0 is a minimum, since $x^4 \ge 0$, but $f''(0) = 12 \cdot 0^2 = 0$, so R fails.

Summary in arrows: $R \Rightarrow Q \Rightarrow P$, and neither arrow reverses. R is stronger than the target, P is weaker, exactly as in the chain picture.
:::

::: stretch | Two distinct positive roots
Let $p$ and $q$ be real numbers, and consider $x^2 + px + q = 0$.

(a) Show that "$q > 0$" is necessary but not sufficient for the equation to have two distinct positive real roots.
(b) Prove that the equation has two distinct positive real roots **if and only if** $p < 0$, $q > 0$ and $p^2 > 4q$.
(c) Is "$p < 0$ and $q > 0$" sufficient? Is "$p^2 > 4q$ and $q > 0$" sufficient? Justify.
--- solution
Write the roots, when real, as $\alpha$ and $\beta$. Comparing $x^2 + px + q = (x - \alpha)(x - \beta)$ gives $\alpha + \beta = -p$ and $\alpha\beta = q$.

(a) If there are two distinct positive roots then $q = \alpha\beta > 0$. So $q > 0$ is necessary. Not sufficient: $x^2 + 1 = 0$ has $q = 1 > 0$ and no real roots.

(b) *Only if.* Suppose there are two distinct positive roots. Distinct real roots need discriminant $p^2 - 4q > 0$. Then $q = \alpha\beta > 0$ and $p = -(\alpha + \beta) < 0$.

*If.* Suppose $p < 0$, $q > 0$ and $p^2 > 4q$. The discriminant is positive, so there are two distinct real roots $\alpha$, $\beta$. Their product $q$ is positive, so they have the same sign. Their sum $-p$ is positive, so they cannot both be negative. Hence both are positive.

(c) "$p < 0$ and $q > 0$" is not sufficient: $x^2 - x + 1 = 0$ has discriminant $1 - 4 = -3 < 0$, so no real roots. "$p^2 > 4q$ and $q > 0$" is not sufficient: $x^2 + 3x + 1 = 0$ has $9 > 4$ and $q > 0$, but the roots $\frac{-3 \pm \sqrt5}{2}$ are both negative. Each of the three conditions in (b) is necessary, but only all three together are sufficient. This is typical: a necessary and sufficient condition is often built by collecting several necessary conditions until together they become enough.
:::

# Common mistakes
- Writing "A is necessary for B" as *if A then B*. It is *if B then A*: the necessary condition sits at the end of the arrow.
- Doing one check and stopping. Every classification needs both directions.
- Using the wrong kind of counterexample. "Not sufficient" needs A true and B false; "not necessary" needs B true and A false. A case where both are false proves nothing.
- Assuming a sufficient condition is necessary because it is the only one you have thought of (forgetting that $x = -6$ also has $x^2 > 25$).
- Forgetting boundary values when comparing intervals, for instance deciding $k > 3$ instead of $k \ge 3$.
- Treating $f'(a) = 0$ as sufficient for a turning point ($x^3$), or $f''(a) > 0$ as necessary for a minimum ($x^4$).
- Forgetting that squaring gives only a necessary condition, so solutions must be checked.
- Forgetting a hidden assumption such as $a \ne 0$ in a discriminant condition.

# Exam technique
- Write the arrow first. "A is sufficient for B": $A \Rightarrow B$. "A is necessary for B": $B \Rightarrow A$. Then reason only with arrows.
- Remember the one-line link: $A \Rightarrow B$ means A is sufficient for B **and** B is necessary for A.
- If the target is complicated, find a simpler necessary and sufficient form of it first, then compare every option with that.
- For inequalities, solve to sets and ask "inside or around?". Inside is sufficient; around is necessary.
- For each "not", have a specific number ready, and check it against both statements.
- Options often include both "necessary but not sufficient" and "sufficient but not necessary". These are converses of each other; slow down when you see them side by side.
- There is no penalty for wrong answers: if time is short, eliminate the verdicts you have disproved and choose among the rest.

# Board notes
- TMUA: necessary and sufficient conditions are named in the content specification under the logic of arguments, and the Notes on Logic and Proof define them as here, with the prime, congruent triangle and similar triangle examples. Questions are in words, very often with the four verdicts as options.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the language appears in the overarching theme of mathematical argument and in the use of $\Rightarrow$, $\Leftarrow$ and $\Leftrightarrow$. Mark schemes expect you to check solutions after squaring, which is the necessary-but-not-sufficient idea in action.
- STEP and MAT: questions frequently ask "find a necessary and sufficient condition on $a$ and $b$ for…". Full marks need both directions proved.
- Cambridge Part IA: Discrete Mathematics introduces the terms with implication, and Analysis I uses them constantly, for example "terms tending to zero is necessary but not sufficient for convergence".

# Connections
- If A then B: every necessary or sufficient claim is an implication in disguise.
- A if B and A only if B: the "if" clause is sufficient, the "only if" clause is necessary.
- A if and only if B: necessary and sufficient together.
- Converse of a statement: "A is sufficient for B" and "A is necessary for B" are converses.
- Contrapositive of a statement: "A is necessary for B" is "without A, no B".
- Errors in proofs: a $\Rightarrow$ step treated as $\Leftrightarrow$ turns a necessary condition into a false claim of sufficiency.
- Differentiation and quadratics: stationary point tests and discriminant conditions.

# Summary
- A is **sufficient** for B: *if A then B*. A is enough.
- A is **necessary** for B: *if B then A*, equivalently *if not A then not B*. B cannot happen without A.
- One arrow, two descriptions: in $A \Rightarrow B$, A is sufficient for B and B is necessary for A.
- In sets: sufficient sits inside the target, necessary sits around it, necessary and sufficient is equal to it.
- Stronger conditions are sufficient, weaker conditions are necessary.
- Not sufficient: find A true, B false. Not necessary: find B true, A false.
- Necessary and sufficient means "if and only if".
- Standard examples: $x^3$ ($f'(a) = 0$ is not sufficient), $x^4$ ($f''(a) > 0$ is not necessary), squaring gives a necessary condition only.

# Sources
- UAT-UK, *TMUA Content Specification*, logic of arguments: necessary and sufficient conditions, alongside if, only if, if and only if, converse and contrapositive.
- UAT-UK, *Notes on Logic and Proof* (2021 edition, hosted by the STEP Support Programme at maths.org), section "Necessary and sufficient", including the prime, congruent triangles and similar triangles examples.
- Richard Hammack, *Book of Proof*, 3rd edition, Chapter 2, Sections 2.3 (conditional statements, including "necessary" and "sufficient") and 2.4 (biconditional statements).
- NRICH, *Notes on logic* (nrich.maths.org/notes-logic), on necessary and sufficient conditions.
- AQA 7357 A-level Mathematics specification, OT1 Mathematical argument, language and proof, and the notation appendix.

# Retrieval
Q: Write "A is sufficient for B" as an implication.
A: If A then B ($A \Rightarrow B$).
Q: Write "A is necessary for B" as an implication.
A: If B then A ($B \Rightarrow A$), equivalently if not A then not B.
Q: In $P \Rightarrow Q$, which statement is necessary for which?
A: Q is necessary for P (and P is sufficient for Q).
Q: What example shows that A is not sufficient for B?
A: A case with A true and B false.
Q: What example shows that A is not necessary for B?
A: A case with B true and A false.
Q: In the set picture, where does a sufficient condition's set lie relative to the target set?
A: Inside it (a subset). A necessary condition's set lies around it.
Q: Are stronger conditions necessary or sufficient for the target?
A: Sufficient. Weaker conditions are necessary.
Q: Which function shows that $f'(a) = 0$ is not sufficient for a turning point?
A: $f(x) = x^3$ at $a = 0$.
Q: Which function shows that $f''(a) > 0$ is not necessary for a minimum?
A: $f(x) = x^4$ at $a = 0$.
Q: What does "necessary and sufficient" mean in terms of if?
A: If and only if.

# Questions
::: q mcq d1 id=nsc-01 sec=2
Which of the following is logically equivalent to "P is sufficient for Q"?
- [x] If P then Q.
- [ ] If Q then P.
- [ ] If not P then not Q.
- [ ] P if Q.
- [ ] P and Q are both true.
--- explanation
Sufficient means "enough to guarantee", so P guarantees Q: *if P then Q*. "If Q then P" and "P if Q" are the converse, which would make P necessary for Q. "If not P then not Q" is the inverse, equivalent to the converse.
:::

::: q mcq d1 id=nsc-02 sec=3
Which of the following is logically equivalent to "P is necessary for Q"?
- [ ] If P then Q.
- [x] If not P then not Q.
- [ ] If not Q then not P.
- [ ] P only if Q.
- [ ] Q is sufficient for not P.
--- explanation
"Necessary" means Q cannot happen without P: *if not P then not Q*, which is the contrapositive of *if Q then P*. "If P then Q" and "P only if Q" both make P sufficient. "If not Q then not P" is the contrapositive of *if P then Q*, so it also says P is sufficient.
:::

::: q mcq d1 id=nsc-03 sec=1 kind=detail
The lesson's two-line summary describes a necessary condition A for B in everyday words. Which phrase is it?
- [ ] A is enough to guarantee B.
- [x] B cannot happen without A.
- [ ] A and B always happen together.
- [ ] A happens whenever B does not.
- [ ] A causes B.
--- explanation
"Necessary" means a requirement: B cannot happen without A, which is *if B then A*. "Enough to guarantee" is the description of a sufficient condition. "Always together" is necessary and sufficient. Necessity says nothing about causation.
:::

::: q mcq d2 id=nsc-04 sec=4
The claim "A is necessary for B" is false in exactly one combination of truth values. Which?
- [ ] A true, B true
- [ ] A true, B false
- [x] A false, B true
- [ ] A false, B false
- [ ] It is never false.
--- explanation
"A is necessary for B" is *if B then A*, which fails only when B is true and A is false: B happened without its requirement. The combination A true, B false is the one that breaks *sufficiency*, not necessity.
:::

::: q mcq d2 id=nsc-05 sec=5
For real $x$, which of the following conditions is sufficient for $x^2 > 1$?
- [ ] $x > 0$
- [ ] $x \ne 1$
- [x] $x < -2$
- [ ] $|x| \ge 1$
- [ ] $x > -1$
--- explanation
The target set is $(-\infty, -1) \cup (1, \infty)$. Only $(-\infty, -2)$ lies inside it. $x > 0$ fails at $x = 0.5$; $x \ne 1$ fails at $x = 0$; $|x| \ge 1$ fails at the boundary $x = 1$, where $x^2 = 1 \not> 1$; $x > -1$ fails at $x = 0$.
:::

::: q mcq d2 id=nsc-06 sec=5
For real $x$, which of the following conditions is necessary for $0 < x < 1$?
- [ ] $x > \tfrac12$
- [ ] $x < \tfrac12$
- [x] $x < 2$
- [ ] $x > 0.1$
- [ ] $x$ is an integer
--- explanation
A necessary condition's set must contain $(0, 1)$. Only $(-\infty, 2)$ does. The others each miss part of the target: $x = 0.25$ breaks $x > \tfrac12$; $x = 0.75$ breaks $x < \tfrac12$; $x = 0.05$ breaks $x > 0.1$; no integer lies in $(0, 1)$ at all.
:::

::: q mcq d2 id=nsc-07 sec=6
For an integer $n$, the condition "$n$ is divisible by 4" is, for the statement "$n$ is even":
- [ ] necessary but not sufficient
- [x] sufficient but not necessary
- [ ] necessary and sufficient
- [ ] neither necessary nor sufficient
--- explanation
$4k = 2(2k)$, so divisible by 4 guarantees even: sufficient. But $n = 2$ is even and not divisible by 4: not necessary. Choosing "necessary" is the converse error.
:::

::: q mcq d2 id=nsc-08 sec=6
For real $x$, the condition "$x^3 = 8$" is, for the statement "$x = 2$":
- [ ] necessary but not sufficient
- [ ] sufficient but not necessary
- [x] necessary and sufficient
- [ ] neither necessary nor sufficient
--- explanation
If $x = 2$ then $x^3 = 8$. Conversely $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ and $x^2 + 2x + 4 = (x + 1)^2 + 3 > 0$, so the only real solution is $x = 2$. Students who think of $x^2 = 4$ by analogy wrongly choose "necessary but not sufficient"; cubing, unlike squaring, loses no information over the reals.
:::

::: q mcq d2 id=nsc-09 sec=7
P is sufficient for Q, and R is necessary for Q. Which of the following must be true?
- [ ] Q is sufficient for P.
- [x] P is sufficient for R.
- [ ] R is sufficient for P.
- [ ] P is necessary for R.
- [ ] Nothing can be deduced about P and R.
--- explanation
Arrows: $P \Rightarrow Q$ and $Q \Rightarrow R$ (R necessary for Q means *if Q then R*). Chaining gives $P \Rightarrow R$: P is sufficient for R (equivalently R is necessary for P). None of the reversed arrows follows.
:::

::: q numeric d3 id=nsc-10 sec=7 answer=6 tol=0
The equation $x^2 + bx + 9 = 0$ has real roots exactly when a certain condition on $b$ holds. Find the smallest value of $c$ for which "$b \ge c$" is a sufficient condition for the equation to have real roots.
--- explanation
Real roots $\iff b^2 - 36 \ge 0 \iff |b| \ge 6$. Sufficiency needs $[c, \infty) \subseteq (-\infty, -6] \cup [6, \infty)$, so $c \ge 6$. The smallest is $c = 6$: at $b = 6$ the equation is $(x + 3)^2 = 0$, a repeated real root.
:::

::: q mcq d2 id=nsc-11 sec=8
Which one of the following does **not** say the same as "A is necessary for B"?
- [ ] B only if A.
- [ ] A if B.
- [ ] If not A then not B.
- [ ] B is sufficient for A.
- [x] A only if B.
--- explanation
"A is necessary for B" is $B \Rightarrow A$. "B only if A", "A if B", "if not A then not B" and "B is sufficient for A" all mean $B \Rightarrow A$. "A only if B" means $A \Rightarrow B$, the converse.
:::

::: q mcq d2 id=nsc-12 sec=9
To prove that a condition A is **not sufficient** for B, which of the following is enough?
- [ ] A case in which A is false and B is false.
- [ ] A case in which A is false and B is true.
- [x] A case in which A is true and B is false.
- [ ] A case in which A and B are both true.
- [ ] A proof that B implies A.
--- explanation
"A is sufficient for B" is $A \Rightarrow B$, broken only by A true and B false. A false with B true breaks necessity instead. The other cases are consistent with both properties.
:::

::: q numeric d2 id=nsc-13 sec=9 answer=4 tol=0
Someone claims that, for integers $n$ from 1 to 50, "$n$ is divisible by 4" is necessary for "$n$ is divisible by 6". How many integers in this range are counterexamples to the claim?
--- explanation
"Divisible by 4 is necessary for divisible by 6" means *if $6 \mid n$ then $4 \mid n$*. A counterexample is a multiple of 6 that is not a multiple of 4. The multiples of 6 up to 50 are 6, 12, 18, 24, 30, 36, 42, 48 (eight of them); those divisible by 4 are the multiples of 12: 12, 24, 36, 48. That leaves 6, 18, 30, 42: **4** counterexamples.
:::

::: q mcq d2 id=nsc-14 sec=10
Let $f$ be differentiable everywhere. For the statement "$f$ has a local maximum at $x = a$", the condition "$f'(a) = 0$" is:
- [x] necessary but not sufficient
- [ ] sufficient but not necessary
- [ ] necessary and sufficient
- [ ] neither necessary nor sufficient
--- explanation
At a local maximum of a differentiable function the derivative is zero, so the condition is necessary. It is not sufficient: $f(x) = x^3$ (or $f(x) = -x^3$) has $f'(0) = 0$ with no maximum at 0, and $f(x) = x^2$ has $f'(0) = 0$ at a minimum.
:::

::: q mcq d3 id=nsc-15 sec=10
A student solves $\sqrt{2x + 3} = x$ by squaring to get $x^2 - 2x - 3 = 0$, and so $x = 3$ or $x = -1$. Which statement is correct?
- [ ] "$x^2 = 2x + 3$" is sufficient but not necessary for "$\sqrt{2x+3} = x$", and both values are solutions.
- [x] "$x^2 = 2x + 3$" is necessary but not sufficient for "$\sqrt{2x+3} = x$", and only $x = 3$ is a solution.
- [ ] The two equations are equivalent, so both values are solutions.
- [ ] "$x^2 = 2x + 3$" is necessary but not sufficient, and only $x = -1$ is a solution.
- [ ] Neither value is a solution.
--- explanation
Squaring gives $\sqrt{2x+3} = x \Rightarrow 2x + 3 = x^2$, a necessary condition. Checking: $\sqrt{9} = 3$ works; $\sqrt{1} = 1 \ne -1$ fails, because $x = -1$ solves $-\sqrt{2x+3} = x$ instead. So squaring is not sufficient and only $x = 3$ survives.
:::

::: q mcq d3 id=nsc-16 sec=11
The line $y = mx$ and the circle $x^2 + y^2 - 6x + 5 = 0$ are given, where $m$ is real. Which of the following is a necessary and sufficient condition for the line to meet the circle (at one or more points)?
- [ ] $|m| < 1$
- [ ] $|m| \le \tfrac12$
- [x] $5m^2 \le 4$
- [ ] $5m^2 < 4$
- [ ] $m \ge 0$
--- explanation
The circle is $(x - 3)^2 + y^2 = 4$, centre $(3, 0)$, radius 2. The distance from the centre to $mx - y = 0$ is $\frac{|3m|}{\sqrt{m^2 + 1}}$, and the line meets the circle iff this is at most 2: $9m^2 \le 4m^2 + 4$, so $5m^2 \le 4$. $|m| < 1$ is necessary only (e.g. $m = 0.95$ misses since $5(0.9025) > 4$); $|m| \le \tfrac12$ is sufficient only; $5m^2 < 4$ misses the two tangent lines; $m \ge 0$ is neither.
:::

::: q written d2 id=nsc-17 sec=6 marks=5
For real $x$, let B be the statement "$x^2 - 5x + 6 > 0$". For each condition below, state whether it is necessary but not sufficient, sufficient but not necessary, necessary and sufficient, or neither, for B. Justify each answer.

(a) $x > 4$
(b) $x \ne 2.5$
(c) $|x - 2.5| > 0.5$
--- markscheme
- M1 Solves B: $(x - 2)(x - 3) > 0 \iff x < 2$ or $x > 3$.
- A1 (a) sufficient, since $(4, \infty)$ lies inside the target set; not necessary, with a valid example such as $x = 0$.
- A1 (b) necessary, since $2.5$ is not in the target set (at $x = 2.5$, $x^2 - 5x + 6 = -0.25$).
- A1 (b) not sufficient, with a valid example such as $x = 2.4$ (gives $-0.24$).
- B1 (c) necessary and sufficient: $|x - 2.5| > 0.5 \iff x < 2$ or $x > 3$.
--- model
$x^2 - 5x + 6 = (x - 2)(x - 3) > 0$ exactly when $x < 2$ or $x > 3$.
(a) If $x > 4$ then $x > 3$, so B holds: sufficient. Not necessary: $x = 0$ satisfies B ($6 > 0$) but not $x > 4$. **Sufficient but not necessary.**
(b) If B holds then $x < 2$ or $x > 3$, so $x \ne 2.5$: necessary. Not sufficient: $x = 2.4$ has $x \ne 2.5$ but $5.76 - 12 + 6 = -0.24 < 0$. **Necessary but not sufficient.**
(c) $|x - 2.5| > 0.5 \iff x - 2.5 > 0.5$ or $x - 2.5 < -0.5 \iff x > 3$ or $x < 2$, exactly the solution set of B. **Necessary and sufficient.**
--- explanation
Solve the target to a set first, then compare. (b) shows how weak a necessary condition can be: it removes one point from the line.
:::

::: q written d3 id=nsc-18 sec=10 marks=5
Prove that, for every integer $n$, "$3$ divides $n$" is a necessary and sufficient condition for "$3$ divides $n^2$".
--- markscheme
- B1 States that two directions are needed: $3 \mid n \Rightarrow 3 \mid n^2$ (sufficiency) and $3 \mid n^2 \Rightarrow 3 \mid n$ (necessity).
- M1 Sufficiency: $n = 3k$ gives $n^2 = 3(3k^2)$.
- M1 Necessity by contrapositive: assumes $3 \nmid n$, so $n = 3k + 1$ or $n = 3k + 2$.
- A1 Expands correctly: $n^2 = 3(3k^2 + 2k) + 1$ or $n^2 = 3(3k^2 + 4k + 1) + 1$.
- A1 Concludes that $n^2$ leaves remainder 1, so $3 \nmid n^2$, completing the proof.
--- model
*Sufficient.* If $3 \mid n$, write $n = 3k$. Then $n^2 = 9k^2 = 3(3k^2)$, so $3 \mid n^2$.
*Necessary.* We prove the contrapositive: if $3 \nmid n$ then $3 \nmid n^2$. If $3 \nmid n$ then $n = 3k + 1$ or $n = 3k + 2$ for some integer $k$. In the first case $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$. In the second, $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. Either way $n^2$ leaves remainder 1 on division by 3, so $3 \nmid n^2$.
Both directions hold, so the condition is necessary and sufficient.
--- explanation
"Necessary and sufficient" always means two proofs. The necessity direction is easiest by contrapositive, because "3 does not divide $n$" gives you a concrete form to work with.
:::

::: q written d3 id=nsc-19 sec=4 marks=4
Explain why "A is necessary for B" is logically equivalent to "if B then A", and not to "if A then B". Then give an example, about integers or real numbers, of a condition that is necessary but not sufficient, justifying both parts.
--- markscheme
- B1 "Necessary" means B cannot happen without A, so the only forbidden case is B true and A false.
- B1 "If B then A" is false exactly when B is true and A is false, so the two are equivalent; "if A then B" fails in a different case (A true, B false), so it is not equivalent.
- B1 A valid example with the necessity proved, such as "$n$ even" for "$4 \mid n$" ($4k = 2 \cdot 2k$).
- B1 Non-sufficiency shown with a checked counterexample, such as $n = 6$.
--- model
To say A is necessary for B is to say B never happens without A. So the only situation ruled out is B true with A false. The implication "if B then A" is false in exactly that situation and true in the other three, so the statements are equivalent. "If A then B" is false when A is true and B is false, which "necessary" allows (meeting a requirement does not guarantee the outcome), so it is not equivalent. Example: for integers, "$n$ is even" is necessary for "$n$ is divisible by 4", since $n = 4k = 2(2k)$. It is not sufficient: $n = 6$ is even but $6 = 4 \times 1.5$ is not a multiple of 4.
--- explanation
Comparing forbidden rows is the cleanest proof that two statements are equivalent. A good example must have both halves checked.
:::

::: q mcq d1 id=nsc-20 sec=3 kind=detail
In the TMUA Notes on Logic and Proof, "two triangles having one side of the same length" is given as a condition for the triangles to be congruent. What kind of condition is it?
- [x] Necessary but not sufficient.
- [ ] Sufficient but not necessary.
- [ ] Necessary and sufficient.
- [ ] Neither.
- [ ] It is the definition of congruence.
--- explanation
Congruent triangles have all three sides equal, so they certainly share one side length: necessary. Sharing one side length is nowhere near enough for congruence: not sufficient. The Notes use having the same three angles as their example of a necessary and sufficient condition, for similarity.
:::

::: q mcq d1 id=nsc-21 sec=5 kind=detail
In the set picture, with $T$ the target set and $S$ the set where condition A holds, A is sufficient for the target exactly when:
- [x] $S \subseteq T$
- [ ] $T \subseteq S$
- [ ] $S = T$
- [ ] $S$ and $T$ do not overlap
- [ ] $S \cup T$ is everything
--- explanation
Sufficient means $A \Rightarrow$ target, so every point of $S$ lies in $T$: the condition sits inside. $T \subseteq S$ is the necessary case, and $S = T$ is necessary and sufficient.
:::

::: q mcq d1 id=nsc-22 sec=10 kind=detail
Which function is the standard example showing that $f'(a) = 0$ is not sufficient for $f$ to have a local maximum or minimum at $a$?
- [ ] $f(x) = x^2$ at $a = 0$
- [x] $f(x) = x^3$ at $a = 0$
- [ ] $f(x) = x^4$ at $a = 0$
- [ ] $f(x) = |x|$ at $a = 0$
- [ ] $f(x) = \sin x$ at $a = \tfrac{\pi}{2}$
--- explanation
$x^3$ has $f'(0) = 0$ but is increasing through 0, a point of inflection. $x^2$ and $x^4$ do have minima at 0 ($x^4$ is the example showing $f''(a) > 0$ is not necessary). $|x|$ is not differentiable at 0, and $\sin x$ has a genuine maximum at $\tfrac{\pi}{2}$.
:::

::: q mcq d1 id=nsc-23 sec=8 kind=detail
In the dictionary of phrasings, which clause is the necessary condition in "A only if B"?
- [ ] A
- [x] B
- [ ] Both A and B
- [ ] Neither
- [ ] It depends on whether A is true
--- explanation
"A only if B" is $A \Rightarrow B$, and the end of an arrow is necessary for its start. So B is necessary for A, and A is sufficient for B. The rule: the clause after "only if" is necessary, the clause after "if" is sufficient.
:::

::: q mcq d2 id=nsc-24 sec=7 kind=detail
In the lesson's example on $x^2 + bx + 4 = 0$, which value of $b$ was used to show that "$b^2 \ge 9$" is not sufficient for real roots?
- [ ] $b = 3$
- [x] $b = 3.5$
- [ ] $b = 4$
- [ ] $b = -4$
- [ ] $b = 5$
--- explanation
$b = 3.5$ gives $b^2 = 12.25 \ge 9$ but discriminant $12.25 - 16 = -3.75 < 0$. $b = 3$ also has no real roots and satisfies $b^2 \ge 9$, so it would work too, but it was not the lesson's example. $b = \pm 4$ give repeated roots and $b = 5$ gives two roots, so none of these is a counterexample.
:::

::: q mcq d2 id=nsc-25 sec=9 kind=detail
For integers $n$ from 1 to 20, how many values show that "$n$ is prime" is not necessary for "$n$ is odd"?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 8
- [ ] 10
--- explanation
Not necessary needs "odd" true and "prime" false: $n = 1, 9, 15$, which is 3 values. The single value $n = 2$ (prime, not odd) is the counterexample to sufficiency, a different question. There are 10 odd numbers in the range, 7 of which are prime.
:::

::: q mcq d2 id=nsc-26 sec=2 kind=detail
The TMUA Notes say that being an odd natural number greater than 1 with no factors other than 1 and itself is sufficient for being prime. Why does the prime number 2 not contradict this?
- [ ] Because 2 is not really prime.
- [x] Because a sufficient condition need not hold in every case where the outcome holds; 2 only shows the condition is not necessary.
- [ ] Because 2 satisfies the condition.
- [ ] Because 2 shows the condition is necessary.
- [ ] Because sufficient conditions only apply to odd numbers.
--- explanation
Sufficiency is broken only by a case with the condition true and the outcome false. For 2 the condition is false and the outcome true, which breaks necessity, not sufficiency.
:::
