---
id: tmua.paper-2-mathematical-proof.disproof-by-counterexample
title: Disproof by counterexample
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- State exactly what a counterexample is, and explain why one counterexample disproves a "for all" statement while no number of examples proves one.
- Write down what a counterexample must look like for statements of every shape: "if A then B", "A only if B", "A if and only if B", statements with "and" and "or", and statements with nested quantifiers.
- Search for counterexamples efficiently, using a checklist of awkward values (zero, one, negatives, fractions, equal values, boundary values, 2 among the primes, large values).
- Recognise the famous patterns that hold for many small cases and then fail, and explain what they teach about evidence.
- Answer TMUA Paper 2 questions that ask which value is a counterexample, which statement a value disproves, or how many statements in a list are false, and avoid the "fake counterexample" that fails the hypothesis.

# Prerequisites
- *If A then B*: an implication is false in exactly one situation, A true and B false.
- *For all, for some, there exists* and *Negating quantified statements*: the negation of "for all $x$, $P(x)$" is "there exists $x$ with not $P(x)$".
- *Negating compound statements*: De Morgan's laws.
- *Direct deductive proof*: the definitions of even, odd, divisible, rational and prime.

# Why disproof by counterexample matters and where it is examined
Mathematics is full of statements that look true. "Every prime number is odd." "If $x < y$ then $x^2 < y^2$." "$n^2 + n + 41$ is prime for every whole number $n$." Each of these sounds plausible, each survives a few quick checks, and each is false. The fastest, cleanest and most convincing way to show that a general statement is false is to produce **one specific case in which it fails**. That case is called a **counterexample**, and producing one is called **disproof by counterexample**.

The official *TMUA Notes on Logic and Proof* define it in a single sentence: "A counterexample to a statement is an example that shows clearly that the statement must be false." Their first example is the statement *all prime numbers are odd*, where 2 is a counterexample "because 2 is prime but it is even." Their second is *if $x < y$ then $x^2 < y^2$*, with the counterexample $x = -2$ and $y = 1$: here $-2 < 1$ is true, but $(-2)^2 = 4$ is not less than $1^2 = 1$.

Notice the asymmetry hiding in those examples. To **prove** "every prime is odd" you would need to deal with infinitely many primes at once, by an argument. To **disprove** it you need one prime, checked by hand in a second. General statements are fragile: one failure anywhere destroys them. This is why mathematicians, when they meet a new claim, usually try to break it before they try to prove it. Ten minutes spent hunting for a counterexample either kills a false claim or, if every attempt fails, teaches you *why* the claim is true, which is the start of a proof.

**Where it is examined.** In the TMUA content specification, disproof by counterexample is listed in **Prf1** alongside direct deductive proof, proof by cases and proof by contradiction: you must "follow a proof of the following types, and in simple cases know how to construct such a proof". It is also tested indirectly almost everywhere else in Paper 2:
- in **Arg1** to **Arg4**, where deciding whether an implication, a converse or a negated quantified statement is true usually comes down to finding or ruling out a counterexample;
- in **Prf2**, "deduce implications from given statements", where a wrong option is typically eliminated by a counterexample consistent with the given facts;
- in **Prf3**, "make conjectures based on small cases, and then justify these conjectures", where you must know that small cases are evidence, not proof;
- in **Err1** and **Err2**, where a purported proof's error is often exposed by a case it overlooked.

Paper 1 also uses the idea constantly, though silently: when an option says "for all $x$" and you plug in $x = 0$ and it fails, you have just disproved that option by counterexample. Being quick at this is worth marks on both papers.

Beyond TMUA, counterexamples are central to university mathematics and computer science. In Cambridge's Part IA courses, "prove or disprove" is a standard question format, and a single input on which a program gives the wrong answer is a counterexample to the claim that the program is correct. Software testing is, in a precise sense, an organised hunt for counterexamples.

Pause and predict: the statement "for every positive integer $n$, $2^n > n^2$" is true for $n = 1$ and for every $n \ge 5$. Before reading on, find all its counterexamples.

(Answer: $n = 2$ gives $4 > 4$, false; $n = 3$ gives $8 > 9$, false; $n = 4$ gives $16 > 16$, false. So $n = 2, 3, 4$ are the counterexamples. Note that $n = 2$ and $n = 4$ fail only because of equality, a boundary case that careless checking misses.)

# The logic of a counterexample
To use counterexamples well you need to know exactly what condition a counterexample must satisfy. That depends on the shape of the statement, and the rules come straight from the lessons on implication and negation.

**Universal statements.** A statement of the form "for all $x$ in $S$, $P(x)$" is false precisely when its negation is true, and its negation is "there exists $x$ in $S$ such that not $P(x)$". So a counterexample is **one member of $S$ for which $P$ fails**. One is enough, because a single failure makes the negation true. Two points deserve emphasis:
1. The counterexample must belong to $S$. If the statement is about positive integers, a negative number or a fraction is not a counterexample, however badly it breaks the formula.
2. The counterexample must be **checked**. Saying "$n = 40$ is a counterexample" earns nothing until you show that $40^2 + 40 + 41 = 1681 = 41^2$, which is not prime.

**Implications.** Most universal statements in TMUA have the form "for all $x$, if $A(x)$ then $B(x)$". An implication "if A then B" is false in exactly one situation: **A true and B false**. So a counterexample to "for all $x$, if $A(x)$ then $B(x)$" is a value of $x$ for which $A(x)$ is true and $B(x)$ is false. Both halves are required:
- a value where $A(x)$ is false is **not** a counterexample, whatever happens to $B(x)$, because an implication with a false hypothesis is true;
- a value where $B(x)$ is true is **not** a counterexample, whatever happens to $A(x)$.

This is the single most important rule in the lesson, and the source of most wrong answers. Take "for all real $x$, if $x^2 > x$ then $x > 1$". The value $x = 0$ makes the conclusion "$0 > 1$" false, so it is tempting to call it a counterexample. But $0^2 > 0$ is false, so the hypothesis fails, and the implication is (vacuously) true at $x = 0$. A genuine counterexample is $x = -1$: then $x^2 = 1 > -1$ is true and $-1 > 1$ is false.

::: viz truthtable vars=A,B quiz=yes | Fill in the three columns. The column "not (A -> B)" is true in exactly one row: find it. Then check that "A and not B" matches it row for row. That row, A true and B false, is the only kind of counterexample an implication has.
A -> B
not (A -> B)
A and not B
:::

The algebraic version of the same fact is the equivalence
$$\neg(A \Rightarrow B) \equiv A \wedge \neg B.$$
Read it as an instruction: to break "if A then B", make A happen and stop B happening.

**A picture in sets.** "For all $x$, if $x \in S_A$ then $x \in S_B$" says that the set $S_A$ of values satisfying A lies inside the set $S_B$ of values satisfying B. A counterexample is a point that is **inside $S_A$ but outside $S_B$**. Points outside $S_A$ altogether are irrelevant: they cannot break the containment. Thinking in pictures makes the "fake counterexample" error impossible to commit, because you can see that a point outside both sets lies in neither region of interest.

::: viz venn | A is "x squared is greater than x" and B is "x is greater than 1". Shade the region where a counterexample to "if A then B" must lie. Then press the presets: the value x = 0 lies outside A altogether, so it cannot be a counterexample; x = -1 lies in A but outside B, which is exactly the region you shaded.
A: x^2 > x
B: x > 1
preset: A and B | Values like x = 2: hypothesis and conclusion both true
preset: not A | Values like x = 0 or x = 0.5: hypothesis false, implication true
check: A and not B
:::

**Why examples never prove a universal statement.** The other half of the asymmetry is just as important. A universal statement over an infinite set makes infinitely many claims. Checking a thousand of them leaves infinitely many unchecked, and any one of those could fail. The section *When small cases deceive*, below, shows statements that survive the first 40, the first 80, even the first several hundred cases and then fail. Examples are evidence that a statement is worth trying to prove; they are never a proof of a "for all" statement.

The opposite holds for **existence** statements. "There exists $x$ such that $P(x)$" is **proved** by one example and **disproved** only by an argument that covers every $x$. So:

| Statement | Proved by | Disproved by |
|---|---|---|
| For all $x$, $P(x)$ | a general argument | one counterexample |
| There exists $x$ with $P(x)$ | one example | a general argument that every $x$ fails |

Memorise this table. TMUA options regularly claim that a single example disproves an existence statement, or that several examples prove a universal one, and both are wrong.

Pause and predict: is "there exists an integer $n$ with $n^2 = 2$" disproved by noting that $n = 1$ gives $1$ and $n = 2$ gives $4$?

(No. Two failed examples disprove nothing. The disproof must cover every integer: if $|n| \le 1$ then $n^2 \le 1 < 2$, and if $|n| \ge 2$ then $n^2 \ge 4 > 2$. That general argument is the disproof.)

# Counterexamples to compound and quantified statements
Real TMUA statements are rarely as clean as "if A then B". They combine conditions with "and" and "or", use "only if" and "if and only if", and stack quantifiers. In every case the method is the same: **negate the statement correctly, and a counterexample is anything that makes the negation true.**

**"A only if B".** This means exactly the same as "if A then B", so a counterexample has A true and B false. "A number is divisible by 4 only if it is even" has no counterexample: every multiple of 4 is even. "A number is even only if it is divisible by 4" has the counterexample 6: even, but not divisible by 4.

**"A if B".** This means "if B then A", so a counterexample has **B true and A false**. Students often get the direction wrong here, so re-read the lesson on "A if B and A only if B" if this surprises you.

**"A if and only if B".** This is two implications, "if A then B" and "if B then A". It is false when either one fails, so a counterexample is any case in which **A and B have different truth values**: A true and B false, or B true and A false. For "for integers $n$, $n$ is divisible by 6 if and only if $n$ is divisible by 3", the value $n = 3$ is a counterexample (divisible by 3 but not by 6). There is no counterexample of the other kind, because every multiple of 6 is a multiple of 3, but one is enough.

**An "and" in the conclusion.** "If A then (B and C)" fails when A is true and "B and C" is false, which by De Morgan is when **B fails or C fails**. So you only need to break **one** part of the conclusion. "For all real $x$, if $x^2 < 4$ then $x < 2$ and $x > -1$" is broken by $x = -1.5$: the hypothesis $2.25 < 4$ holds, $-1.5 < 2$ holds, but $-1.5 > -1$ fails.

**An "or" in the conclusion.** "If A then (B or C)" fails only when A is true and **both** B and C fail. This makes such statements harder to break, and a wrong option in TMUA often offers a value that breaks only one of B and C. "For all real $x$, $x > 1$ or $x^2 < 1$" (an "or" statement with no hypothesis) needs a value with $x \le 1$ **and** $x^2 \ge 1$; the counterexamples are exactly $x = 1$ and $x \le -1$. The value $x = 0$ fails "$x > 1$" but satisfies "$x^2 < 1$", so it is not a counterexample.

**An "and" in the hypothesis.** "If (A and C) then B" needs a case with A true, C true and B false. Every condition in the hypothesis must be satisfied by your counterexample. This is where students lose marks by forgetting a side condition such as "$n > 1$" or "$x \ne 0$" that the statement included.

**Nested quantifiers.** The rule "negate correctly" matters most here. Consider
$$\text{for every real } x \text{ there exists a real } y \text{ such that } y^2 = x.$$
Its negation is "there exists a real $x$ such that for every real $y$, $y^2 \ne x$". So a counterexample is a **single value of $x$** together with an **argument that no $y$ works**. Take $x = -1$: for every real $y$, $y^2 \ge 0 > -1$, so $y^2 \ne -1$. Notice that this counterexample is half example, half proof. You cannot disprove a "for all, there exists" statement by examples alone, because the inner "there exists" must be shown to fail for every $y$.

Compare the statement with the quantifiers in the other order:
$$\text{there exists a real } y \text{ such that for every real } x, \ y^2 \ne x.$$
Its negation is "for every real $y$ there exists a real $x$ with $y^2 = x$", which is true (take $x = y^2$). So this statement is false, and disproving it requires an argument for **every** $y$. The shape of a disproof follows the shape of the negation, quantifier by quantifier.

A summary of what a counterexample must contain:

| Statement | A counterexample is |
|---|---|
| For all $x$, $P(x)$ | one $x$ with not $P(x)$, checked |
| For all $x$, if $A$ then $B$ | one $x$ with $A$ true and $B$ false |
| For all $x$, $A$ if and only if $B$ | one $x$ where $A$ and $B$ differ |
| For all $x$, if $A$ then ($B$ and $C$) | one $x$ with $A$ true and at least one of $B$, $C$ false |
| For all $x$, if $A$ then ($B$ or $C$) | one $x$ with $A$ true, $B$ false and $C$ false |
| For all $x$ there exists $y$ with $P(x, y)$ | one $x$, with a proof that every $y$ fails |

Pause and predict: what does a counterexample to "for all integers $a$, $b$, $c$: if $a \mid bc$ then $a \mid b$ or $a \mid c$" look like? Find one.

(It needs $a \mid bc$ with $a \nmid b$ **and** $a \nmid c$. Take $a = 6$, $b = 2$, $c = 3$: $6 \mid 6$, but $6 \nmid 2$ and $6 \nmid 3$. The statement is true when $a$ is prime, which is Euclid's lemma, so the counterexample has to use a composite $a$.)

# How to hunt for a counterexample
Finding counterexamples is a skill, and like every skill it has a method. The worst approach is to try $x = 1, 2, 3, \ldots$ and hope. The best approach is to ask **what feature of the statement could go wrong**, and to test the values that exercise that feature.

Here is a checklist of awkward values. Run through it whenever a statement claims something for all numbers.

1. **Zero.** Division by zero, $0 \times$ anything, $0^2 = 0$, and $0 = -0$ break many claims. "If $ab = ac$ then $b = c$" fails at $a = 0$.
2. **One.** $1^n = 1$, $1$ is neither prime nor composite, and $x^2 = x$ at $x = 1$. "$x^2 > x$ for all $x \ne 0$" fails at $x = 1$.
3. **Negative numbers.** Squaring reverses order for negatives, $\sqrt{x^2} = |x|$ not $x$, and multiplying an inequality by a negative flips it. The official notes' example $x = -2$, $y = 1$ uses this.
4. **Fractions between 0 and 1.** These get smaller when squared, so "$x^2 \ge x$" and "$\sqrt{x} \le x$" fail for $x = \tfrac{1}{2}$.
5. **Equal values.** Claims with strict inequalities fail at equality: "$2^n > n^2$" fails at $n = 2$ and $n = 4$ only because both sides are equal.
6. **Boundary values.** If a statement involves "$x > 3$", test $x = 3$ and values just either side.
7. **The prime 2, and composite numbers.** 2 is the only even prime and breaks "all primes are odd"; 1 is not prime; claims about primes often fail at 2, and claims true for primes often fail for composites such as 4, 6, 8, 9, 15.
8. **Squares and special structure.** Square numbers, powers of 2 and multiples of the numbers in the formula. "$n^2 + n + 41$ is prime" is broken at $n = 41$ instantly, because every term is then a multiple of 41: $41^2 + 41 + 41 = 41 \times 43$.
9. **Irrational numbers.** Claims about products or sums of irrationals fail with $\sqrt{2}$ paired with $\sqrt{2}$, $-\sqrt{2}$ or $\tfrac{1}{\sqrt{2}}$.
10. **Large values.** Some claims hold for small values and fail once growth rates take over: "$n^2 > 10n$" fails for $n \le 10$ but holds after; "$100n > n^2$" holds for small $n$ and fails for $n \ge 100$.

The checklist works because statements are usually written by someone generalising from the "nice" numbers $2, 3, 5, 10$. The awkward values are exactly the ones such a person forgot.

::: viz steps | A counterexample hunt, step by step. Before each step, decide which value from the checklist you would try next and why.
**Claim.** For all real $x$ and $y$, if $x > y$ then $x^2 > y^2$.

What could go wrong? Squaring is the risky operation: it is order-preserving only for non-negative numbers.
--- step
**Try nice values first, to understand the claim.** $x = 3$, $y = 2$: $3 > 2$ and $9 > 4$. The claim holds here. Nice values rarely break anything, but they show you what the claim says.
--- step
**Try zero.** $x = 0$, $y = -1$: $0 > -1$ is true, and $0 > 1$ is false. **Counterexample found.**

Check every part: hypothesis $x > y$ true, conclusion $x^2 > y^2$ false. Both conditions met.
--- step
**Understand the failure.** The trouble is any $y$ with $|y| \ge |x|$. For instance $x = 1$, $y = -5$ gives $1 > -5$ but $1 < 25$.

So the true statement is: if $x > y \ge 0$ then $x^2 > y^2$. Finding the counterexample has told you exactly which extra condition repairs the claim.
--- step
**Record it in exam form.** "The statement is false. Counterexample: $x = 0$, $y = -1$. Then $x > y$, but $x^2 = 0 < 1 = y^2$." One line, fully checked.
:::

**Think about where the claim's proof would break.** A deeper method is to try to prove the statement and watch where the proof gets stuck. Suppose you want to prove "if $a > b$ then $\tfrac{1}{a} < \tfrac{1}{b}$". The natural proof divides $a > b$ by $ab$ to get $\tfrac{1}{b} > \tfrac{1}{a}$. Dividing by $ab$ keeps the inequality the right way round only if $ab > 0$. So the proof is stuck exactly when $ab < 0$, which tells you where to look: $a = 1$, $b = -1$ gives $1 > -1$ but $\tfrac{1}{1} = 1 > -1 = \tfrac{1}{-1}$. The failed proof pointed to the counterexample.

**Simplify the statement before searching.** Many statements become transparent after a little algebra. "For all integers $n$, $n^4 - n$ is divisible by 4" factorises as $n(n - 1)(n^2 + n + 1)$. The factor $n(n-1)$ is even, but nothing forces a second factor of 2: try $n = 2$, which gives $2 \times 1 \times 7 = 14$, not divisible by 4. Factorising tells you what divisibility is guaranteed and therefore what is not.

**Use a computer when you can, and a table when you cannot.** In the exam you have no computer, but you can make a short table. For statements about integers, a table of $n = 0, 1, 2, \ldots, 6$ and $n = -1, -2$ takes a minute and catches most small counterexamples. Outside the exam, a short program makes the search systematic:

```python
from sympy import isprime

# Hunt for the smallest n >= 0 where n^2 + n + 41 is not prime
n = 0
while isprime(n*n + n + 41):
    n += 1
print(n, n*n + n + 41)   # 40 1681
```

The output, $n = 40$ with $1681 = 41^2$, is the counterexample discussed in the next section. A computer search can **find** a counterexample, which is then a complete disproof. It can never **prove** the statement true for all $n$, however long it runs.

**Know when to stop hunting.** If the checklist produces nothing, and the attempt at a proof shows no obvious gap, the statement may well be true. In a multiple choice question that is useful information: it is likely to be one of the true options. Switch to proving it.

Pause and predict: which item on the checklist breaks "for all positive integers $n$, $n^2 + n + 1$ is prime"?

(Small values: $n = 1$ gives 3, $n = 2$ gives 7, $n = 3$ gives 13, $n = 4$ gives 21 $= 3 \times 7$. Nothing subtle is needed; the lesson is that a pattern holding for three values is no evidence at all.)

# When small cases deceive
The most dangerous statements are the ones that hold for many small cases. They tempt you to stop checking. The famous examples below are worth knowing, both as warnings and because TMUA likes to test whether students treat a long run of successes as a proof. Every number here has been checked by computer.

**Euler's polynomial.** $n^2 + n + 41$ is prime for every integer $n$ from 0 to 39: it gives $41, 43, 47, 53, 61, \ldots, 1601$. At $n = 40$ it gives $40^2 + 40 + 41 = 1681 = 41^2$, which is not prime. A student who checked forty cases and concluded "always prime" would be wrong. Notice that $n = 40$ is easy to find by thinking rather than checking: $40^2 + 40 = 40 \times 41$, so $40^2 + 40 + 41 = 41 \times 41$. Structural thinking beats brute force.

**A shifted version.** Substituting $n \mapsto n - 40$ gives $n^2 - 79n + 1601$, which is prime for every $n$ from 0 to 79 and fails at $n = 80$, again with value $1681 = 41^2$. Eighty consecutive successes, then failure.

**Mersenne numbers.** $2^p - 1$ is prime for $p = 2, 3, 5, 7$, giving 3, 7, 31, 127. It is tempting to conjecture "if $p$ is prime then $2^p - 1$ is prime". The next prime, $p = 11$, gives $2^{11} - 1 = 2047 = 23 \times 89$. (The true statement runs the other way: if $2^n - 1$ is prime then $n$ is prime. The lesson *Proof by contrapositive* proves it. So $p$ prime is **necessary** for $2^p - 1$ to be prime, but not **sufficient**.)

**Euclid's numbers.** Multiply the first $k$ primes together and add 1. For $k = 1, 2, 3, 4, 5$ this gives $3, 7, 31, 211, 2311$, all prime. For $k = 6$ it gives $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$. Euclid's proof that there are infinitely many primes uses this number, and students often misremember the proof as claiming that the number is itself prime. It only shows that its prime factors are new primes (here 59 and 509, neither in the list).

**Fermat numbers.** Fermat believed every number $2^{2^n} + 1$ is prime: $3, 5, 17, 257, 65537$ are. Euler showed that the next one, $2^{32} + 1$, equals $641 \times 6700417$. A great mathematician was misled by five cases.

**Circle regions.** Put $n$ points on a circle and join every pair with a straight chord, with the points placed so that no three chords meet at one point. The number of regions inside the circle is $1, 2, 4, 8, 16$ for $n = 1, 2, 3, 4, 5$. The pattern "doubles each time" is irresistible, and wrong: for $n = 6$ the count is 31, not 32. The correct formula is $\binom{n}{4} + \binom{n}{2} + 1$, which for $n = 6$ gives $15 + 15 + 1 = 31$ and for $n = 7$ gives 57.

**Sums of three squares.** Every one of $1, 2, 3, 4, 5, 6$ can be written as a sum of three squares of integers (allowing 0): for instance $5 = 4 + 1 + 0$ and $6 = 4 + 1 + 1$. But 7 cannot. The squares available are $0, 1, 4$, and no three of them add to 7. The next failures are 15, 23 and 28.

::: viz plot x=0:45 y=0:2000 | The curve is y = n^2 + n + c with c starting at 41. Every whole number n from 0 to 39 gives a prime, yet the pattern dies at n = 40, where the value is 1681 = 41 x 41. Change c to 11 and notice that n = 10 and n = 11 now give 121 = 11 x 11 and 143 = 11 x 13: the polynomial is always divisible by c at n = c - 1 and n = c.
y = x^2 + x + c
param c = 41 [1, 50]
:::

What should you learn from these? Three things.

1. **A long run of examples is evidence, not proof.** It is a reason to try to prove something, never a reason to believe it is proved. TMUA options of the form "the statement has been checked for all $n$ up to 1000, so it is true" are always wrong as reasoning, even if the statement happens to be true.
2. **Look for structure.** In almost every example above, the counterexample can be found by thinking about the formula: substituting $n = 41$ into a polynomial with constant term 41, or factorising. Structure finds counterexamples that blind checking would take far longer to reach.
3. **Patterns are still valuable.** The specification point Prf3 asks you to "make conjectures based on small cases, and then justify these conjectures". Small cases are how conjectures are born. The step from conjecture to theorem is the proof, and the step from conjecture to rubbish is the counterexample. A good mathematician tries both.

Pause and predict: $n^2 + n + 17$ is prime for $n = 0, 1, \ldots, 15$. Without checking any values, predict a value of $n$ at which it is certainly composite.

(At $n = 16$: $16^2 + 16 + 17 = 16 \times 17 + 17 = 17^2 = 289$. At $n = 17$: $17^2 + 17 + 17 = 17 \times 19 = 323$. The same structure as Euler's polynomial.)

# Counterexamples in algebra, inequalities and calculus
Paper 1 and Paper 2 both test the false "rules" that students half believe. Each one below is a standard counterexample worth knowing by heart, because TMUA questions on errors in proofs (Err2) are built from them.

**Algebraic "rules" that are false.**
- $(a + b)^2 = a^2 + b^2$: false for $a = b = 1$, since $4 \ne 2$. True only when $ab = 0$.
- $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$: false for $a = b = 1$, since $\sqrt{2} \ne 2$.
- $\sqrt{x^2} = x$: false for $x = -3$, since $\sqrt{9} = 3$. The true identity is $\sqrt{x^2} = |x|$.
- If $ab = ac$ then $b = c$: false for $a = 0$, $b = 1$, $c = 2$. This is the official notes' example in Err2. The true statement needs $a \ne 0$.
- If $a^b = b^a$ then $a = b$: false for $a = 2$, $b = 4$, since $2^4 = 16 = 4^2$. Among positive integers this is the only counterexample pair (up to order).
- $\log(a + b) = \log a + \log b$: false for $a = b = 1$, since $\log 2 \ne 0$. **But** $a = b = 2$ is **not** a counterexample: $\log 4 = 2 \log 2 = \log 2 + \log 2$. When you test a false identity, a lucky value can make it look true. Always check your counterexample actually fails.

**Inequalities.**
- If $x < y$ then $x^2 < y^2$: false for $x = -2$, $y = 1$ (the official notes' example). True when $0 \le x < y$.
- If $a > b$ then $\tfrac{1}{a} < \tfrac{1}{b}$: false for $a = 1$, $b = -1$. True when $a$ and $b$ have the same sign.
- If $a > b$ then $ac > bc$: false for $c = 0$ or $c < 0$. True when $c > 0$.
- $x^2 \ge x$ for all real $x$: false exactly for $0 < x < 1$, for example $x = \tfrac{1}{2}$.
- If $x^2 > 4$ then $x > 2$: false for $x = -3$. The full solution of $x^2 > 4$ is $x > 2$ **or** $x < -2$.

::: viz numberline from=-6 to=6 int=no x=-3 | A is "x squared is greater than 4" and B is "x is greater than 2". Drag x and watch the indicator: find the region where A is true and B is false. Every x in that region, such as x = -3, is a counterexample to "if x^2 > 4 then x > 2". Then try x = 1: B is false, but A is false too, so x = 1 is not a counterexample.
A: x^2 > 4
B: x > 2
:::

**Rationals and irrationals.**
- The product of two irrational numbers is irrational: false for $\sqrt{2} \times \sqrt{2} = 2$.
- The sum of two irrational numbers is irrational: false for $\sqrt{2} + (-\sqrt{2}) = 0$.
- If $x^2$ is rational then $x$ is rational: false for $x = \sqrt{2}$.
- If $x$ is irrational then $x^2$ is irrational: false for $x = \sqrt{2}$ again.
These four all use the same number, which is no accident: $\sqrt{2}$ is the simplest irrational, and its square is as rational as possible.

**Divisibility and primes.**
- If $d \mid n^2$ then $d \mid n$: false for $d = 4$, $n = 2$. True for $d$ prime (and for square-free $d$).
- If $a \mid bc$ then $a \mid b$ or $a \mid c$: false for $a = 6$, $b = 2$, $c = 3$. True for $a$ prime.
- If $a \mid c$ and $b \mid c$ then $ab \mid c$: false for $a = 2$, $b = 4$, $c = 4$. True when $a$ and $b$ have no common factor.
- Every odd number greater than 1 is prime or a power of a prime: false for 15.

**Calculus.** TMUA's Paper 1 specification includes stationary points and the second derivative, and these generate two classic false implications.
- *If $f'(a) = 0$ then $f$ has a maximum or minimum at $a$.* False for $f(x) = x^3$ at $a = 0$: $f'(0) = 0$, but $f$ is increasing through 0, so 0 is a stationary point of inflection, not a turning point.
- *If $f''(a) = 0$ then $f$ has a point of inflection at $a$.* False for $f(x) = x^4$ at $a = 0$: $f''(0) = 0$, but $x^4 \ge 0 = f(0)$ for all $x$, so 0 is a minimum.
- *If $f$ is increasing then $f'(x) > 0$ for all $x$.* False for $f(x) = x^3$ at $x = 0$: $x^3$ is strictly increasing on the whole real line, yet $f'(0) = 0$. The true statement runs the other way: if $f'(x) > 0$ on an interval then $f$ is increasing there.

::: viz plot x=-2:2 y=-3:3 | The curve is y = x^3 + a x. With a = 0, the gradient at x = 0 is zero, but the curve keeps rising through the origin: a stationary point that is not a maximum or minimum, so a counterexample to "f'(a) = 0 implies a turning point". Make a negative and two genuine turning points appear; make a positive and there are no stationary points at all.
y = x^3 + a*x
param a = 0 [-3, 3]
:::

Notice the pattern in this section. Almost every false rule is a **true rule with a condition removed**: $ab = ac \Rightarrow b = c$ needs $a \ne 0$; $x < y \Rightarrow x^2 < y^2$ needs $x \ge 0$; $d \mid n^2 \Rightarrow d \mid n$ needs $d$ prime. Finding the counterexample tells you which condition was removed. That is the best way to remember both the rule and its exception.

Pause and predict: give a counterexample to "if $f(x) > 0$ for all $x$, then $f'(x) > 0$ for all $x$".

(Any positive function that ever decreases: $f(x) = 1 + x^2$ is positive everywhere, but $f'(x) = 2x < 0$ for $x < 0$. Or simply $f(x) = e^{-x}$.)

# How TMUA tests counterexamples, with a method for each type
Because TMUA is multiple choice, you are rarely asked to write a counterexample down. Instead you are asked to recognise one, or to use one to eliminate options. These are the question types and a method for each.

**Type 1: "Which of the following is a counterexample to the statement?"** You are given a statement and five to eight candidate values.
- Method: write down, before looking at the options, what a counterexample must satisfy. For "if A then B" that is "A true and B false". Then test each option against **both** conditions. Strike out any option where A fails (the commonest trap) and any where B holds.
- Watch for options outside the domain (a negative number when the statement is about positive integers) and options that fail only through a side condition you forgot.

**Type 2: "Which of the following statements does this value disprove?"** You are given a value, such as $x = -3$, and several statements.
- Method: for each statement, identify the hypothesis and conclusion, substitute the value, and ask "is the hypothesis true and the conclusion false?". Only then is the value a counterexample. Statements whose hypothesis the value fails are not disproved by it, even if they are false for other reasons.

**Type 3: "How many of the following statements are true?"** or "Which of the following are false?"
- Method: treat each statement as a mini "prove or disprove". For each, spend twenty seconds on the checklist (zero, one, negatives, fractions, equal values, 2, composites). If a counterexample appears, the statement is false; write the counterexample beside it. If none appears, try a two-line proof. Do not leave a statement as "probably true" without either a proof or at least a clear reason.
- Example: of the statements "$n^2 - n$ is always even", "$n^3 - n$ is always divisible by 6", "$n^2 + 1$ is never divisible by 3", "$n^4 - n$ is always divisible by 4" and "$2^n > n^2$ for every positive integer $n$", exactly two are false (the fourth, at $n = 2$, and the fifth, at $n = 2, 3, 4$). The first three have short proofs: $n(n-1)$ is a product of consecutive integers; $(n-1)n(n+1)$ is a product of three consecutive integers; $n^2$ leaves remainder 0 or 1 on division by 3, so $n^2 + 1$ leaves 1 or 2.

**Type 4: "Which condition must be added to make the statement true?"**
- Method: find a counterexample first, then ask which of the offered conditions excludes it **and every other counterexample**. An added condition that excludes your counterexample but not others is not enough; one that excludes everything, including the cases that make the statement interesting, may be true but is rarely the intended answer.

**Type 5: statements with quantifiers or "only if".**
- Method: translate into "for all $x$, if ... then ...", then apply the Type 1 method. For "there exists" statements, remember that a single failed example disproves nothing.

**Type 6: a purported proof or disproof.** Sometimes TMUA shows a student's "disproof" and asks whether it is valid.
- Method: check three things. Is the value in the domain? Does it satisfy every hypothesis? Does it really make the conclusion false (compute it, do not trust the student's arithmetic)? A "disproof" of an existence statement by one example is invalid; a "proof" of a universal statement by examples is invalid.

**Timing.** Counterexample questions are among the quickest on Paper 2 when you know the checklist: often under a minute. Bank that time for the longer chains of reasoning (Prf5).

# Errors with counterexamples
The same handful of mistakes appear in TMUA distractors year after year. Naming them makes them easier to spot.

**The fake counterexample: hypothesis not satisfied.** A student is asked to disprove "for all real $x$, if $x^2 > x$ then $x > 1$" and offers $x = 0$ "because $0 > 1$ is false". But $0^2 > 0$ is false, so the implication holds at 0. Only values in the hypothesis set count. Genuine counterexamples are the negative numbers: for $x < 0$, $x^2 > 0 > x$ but $x \le 1$.

**The fake counterexample: conclusion not actually false.** Offering $a = b = 2$ against "$\log(a + b) = \log a + \log b$" is a fake: the identity happens to hold there. Always compute both sides.

**Breaking only half of an "or".** Against "for all $x$, $x > 1$ or $x^2 < 1$", the value $x = 0$ fails the first part but satisfies the second, so the "or" statement is true at 0. A counterexample must fail every part of an "or".

**Disproving the wrong statement.** A counterexample to the **converse** says nothing about the original. "If $n$ is divisible by 4 then $n$ is even" is true; the value $n = 6$ disproves its converse, "if $n$ is even then $n$ is divisible by 4", and students then wrongly say the original has been disproved.

**Proof by example.** "The statement holds for $n = 1, 2, \ldots, 100$, so it is true for all $n$." Invalid for any universal statement over an infinite set, however many cases are checked. The only time checking examples is a proof is when the set is **finite** and you check **all** of it (a proof by exhaustion, a special case of proof by cases).

**Disproof of an existence statement by example.** A student "disproves" the claim "there is a prime of the form $n^2 + 1$ greater than 100" by noting that $11^2 + 1 = 122$ and $12^2 + 1 = 145$ are composite. Failed examples never disprove "there exists"; here the claim is in fact true, because $10^2 + 1 = 101$ is prime, and that single example **proves** it.

**A counterexample outside the domain.** "For all positive integers $n$, $n^2 \ge n$" is true; $n = \tfrac{1}{2}$ is not a counterexample because it is not a positive integer. The same formula over the real numbers is false. Always read which set the variable ranges over.

**Arithmetic slips.** A counterexample is only as good as its checking. Show the computation: "$2^{11} - 1 = 2047 = 23 \times 89$" rather than "2047 is not prime". In a written answer the mark is often for the check, not for the value.

**Confusing "false" with "false for every value".** A statement that has a counterexample is false, but its negation is not "the opposite holds for every value". "$x^2 > x$ for all real $x$" is false, but "$x^2 \le x$ for all real $x$" is also false (take $x = 2$). The negation of a universal statement is an existence statement: "there is some $x$ with $x^2 \le x$".

Pause and predict: a student says "the statement 'every integer greater than 1 is a sum of two primes' is false because 11 cannot be written as a sum of two primes". Check the claim. Is the disproof valid?

(Yes. The primes less than 11 are 2, 3, 5, 7, and $11 - 2 = 9$, $11 - 3 = 8$, $11 - 5 = 6$, $11 - 7 = 4$ are all composite, so 11 is not a sum of two primes. The value is in the domain and the failure is checked, so this is a complete disproof. Contrast the famous Goldbach conjecture, which is about **even** numbers greater than 2 and is still unproved.)

# Worked examples
::: example d1 | Exactly which values break the claim?
Disprove the statement "for all real $x$, $x^2 \ge x$", and find the set of all its counterexamples.
--- solution
**Disproof.** Take $x = \tfrac{1}{2}$. Then $x^2 = \tfrac{1}{4}$, and $\tfrac{1}{4} \ge \tfrac{1}{2}$ is false. So the statement is false.

**All counterexamples.** A counterexample is a real $x$ with $x^2 < x$, that is $x^2 - x < 0$, that is $x(x - 1) < 0$. A product of two factors is negative exactly when they have opposite signs. Since $x - 1 < x$, the only possibility is $x - 1 < 0 < x$, so $0 < x < 1$.

So the counterexamples are exactly the real numbers strictly between 0 and 1. The values $x = 0$ and $x = 1$ are **not** counterexamples, because $x^2 = x$ there and the statement allows equality.

**Comment.** One counterexample is a complete disproof; the set of all counterexamples is extra information that tells you how to repair the claim ("for all real $x$ with $x \le 0$ or $x \ge 1$, $x^2 \ge x$").
:::

::: example d2 | A counterexample that kills a hidden assumption
Prove or disprove: for all real numbers $a$, $b$ and $c$, if $a > b$ then $ac^2 > bc^2$. Then decide whether the converse is true.
--- solution
**The statement is false.** Take $a = 2$, $b = 1$, $c = 0$. Then $a > b$, but $ac^2 = 0$ and $bc^2 = 0$, so $ac^2 > bc^2$ is false.

This is the checklist value **zero** at work. Any $c \ne 0$ gives $c^2 > 0$, and multiplying $a > b$ by a positive number preserves it, so $c = 0$ is the only kind of counterexample: the counterexamples are exactly the triples with $a > b$ and $c = 0$.

**The converse** is "if $ac^2 > bc^2$ then $a > b$". This is **true**. Proof: if $ac^2 > bc^2$ then $c^2(a - b) > 0$. A product is positive only if neither factor is zero, so $c^2 \ne 0$, hence $c^2 > 0$. Dividing by the positive number $c^2$ gives $a - b > 0$, so $a > b$.

**Comment.** A statement and its converse are independent: here the statement is false and the converse true. One counterexample settled the first; the second needed a proof.
:::

::: example d2 | A compound conclusion
Consider the statement: for all real $x$, if $x^2 < 4$ then $-1 < x < 2$.
(a) Find a counterexample. (b) Explain why $x = 3$ and $x = 1$ are not counterexamples. (c) Replace $-1$ by the number that makes the statement true and as strong as possible.
--- solution
(a) The conclusion "$-1 < x < 2$" means "$x > -1$ and $x < 2$". A counterexample needs $x^2 < 4$ with at least one of these failing. Since $x^2 < 4$ means $-2 < x < 2$, the part "$x < 2$" never fails, so we need $x \le -1$ with $x > -2$. Take $x = -1.5$: $x^2 = 2.25 < 4$, but $-1.5 > -1$ is false. So $x = -1.5$ is a counterexample.

(b) For $x = 3$, the hypothesis $9 < 4$ is false, so the implication is true at $x = 3$. For $x = 1$, the hypothesis $1 < 4$ is true and the conclusion $-1 < 1 < 2$ is also true. Neither has "hypothesis true, conclusion false".

(c) The counterexamples are exactly $-2 < x \le -1$. To remove all of them we need the lower bound to be at most $-2$. With $-2$, the statement "if $x^2 < 4$ then $-2 < x < 2$" is true (in fact the two conditions are equivalent). So the required number is $-2$.
:::

::: example d3 | Rational numbers with integer sum and product
Prove or disprove: for all real numbers $a$ and $b$, if $a + b$ and $ab$ are both integers, then $a$ and $b$ are both integers.
--- solution
**Searching.** Rational values do not help. If $a + b = s$ and $ab = p$ are integers then $a$ and $b$ are the roots of $t^2 - st + p = 0$. A rational root $\tfrac{m}{k}$ in lowest terms of a monic integer quadratic must have $k = 1$ (substitute and multiply by $k^2$: $m^2 = k(sm - pk)$, so $k \mid m^2$, and with $\gcd(m, k) = 1$ this forces $k = 1$). So any rational counterexample would already be an integer. The search must go to **irrational** numbers, item 9 on the checklist.

**The statement is false.** Choose the integer quadratic $t^2 - t - 1 = 0$, whose roots are
$$a = \frac{1 + \sqrt{5}}{2}, \qquad b = \frac{1 - \sqrt{5}}{2}.$$
Then $a + b = 1$ and $ab = \frac{1 - 5}{4} = -1$, both integers, but $a$ is not an integer (it is irrational, about 1.618). So $a$, $b$ is a counterexample.

**What is true.** The search proved a corrected statement on the way: if $a$ and $b$ are **rational** and $a + b$ and $ab$ are integers, then $a$ and $b$ are integers.

**Comment.** This is the deepest use of a counterexample hunt: the failed search in the rationals is itself a proof, and it tells you exactly where the counterexample must live.
:::

::: example d3 | Disproving a "for all, there exists" statement
Decide which of these statements is true, with a proof or a disproof.
(P) For every real $M$ there exists a real $x$ with $x^2 - 4x < M$.
(Q) There exists a real $M$ such that for every real $x$, $x^2 - 4x \ge M$.
--- solution
**Complete the square:** $x^2 - 4x = (x - 2)^2 - 4 \ge -4$ for every real $x$, with equality at $x = 2$.

**(P) is false.** Its negation is "there exists $M$ such that for every $x$, $x^2 - 4x \ge M$". Take $M = -4$. For every real $x$, $x^2 - 4x = (x - 2)^2 - 4 \ge -4 = M$, so no $x$ satisfies $x^2 - 4x < -4$. This single $M$, together with the argument covering every $x$, is the counterexample.

**(Q) is true**, with the same $M = -4$ and the same calculation.

**Comment.** (P) and (Q) are negations of each other, so exactly one is true, as found. The counterexample to (P) had to be an $M$ **plus a proof about all $x$**: one value of $x$ would never be enough, because the inner quantifier is "there exists".
:::

::: stretch | No polynomial produces only primes
Euler's polynomial $n^2 + n + 41$ gives primes for $n = 0, \ldots, 39$ but not for every $n$. Prove that this failure is unavoidable: if $f$ is a non-constant polynomial with integer coefficients, then $f(n)$ is not prime for every non-negative integer $n$.

Hint: suppose $f(0) = p$ is prime, and look at $f(kp)$ for integers $k \ge 1$. (If $f(0)$ is not prime you already have your counterexample at $n = 0$.)
--- solution
Suppose, for a contradiction, that $f(n)$ is prime for every non-negative integer $n$. Then $p = f(0)$ is prime. Write
$$f(x) = a_d x^d + \cdots + a_1 x + p, \qquad a_i \in \mathbb{Z},\ d \ge 1,\ a_d \ne 0.$$
For any integer $k \ge 1$,
$$f(kp) = a_d (kp)^d + \cdots + a_1 (kp) + p.$$
Every term is a multiple of $p$, so $p \mid f(kp)$. Since $f(kp)$ is prime and divisible by the prime $p$, it equals $p$ (a prime's only positive divisors are 1 and itself, and $p > 1$).

So $f(kp) = p$ for every $k = 1, 2, 3, \ldots$. Then the polynomial $g(x) = f(x) - p$, of degree $d \ge 1$, has infinitely many roots $p, 2p, 3p, \ldots$. But a non-zero polynomial of degree $d$ has at most $d$ roots. This contradiction shows $f(n)$ cannot be prime for every $n$.

For Euler's polynomial the argument points straight at a counterexample: $p = 41$ and $f(41) = 41^2 + 41 + 41 = 41 \times 43 = 1763$, which is divisible by 41 and not equal to 41, so composite.

**Comment.** This is a proof that a counterexample **exists** for every polynomial in the family, without necessarily naming it. It combines contradiction with the "look for structure" advice: values of $n$ that are multiples of the constant term are where primality breaks.
:::

# Common mistakes
- Offering a value where the hypothesis is false as a "counterexample" to an implication. A counterexample needs the hypothesis **true** and the conclusion **false**.
- Breaking only one part of an "or" conclusion. Every part of an "or" must fail.
- Thinking you need to break every part of an "and" conclusion. One part failing is enough.
- Using a value outside the stated domain (a fraction for a statement about integers, a negative for a statement about positive reals).
- Trusting a counterexample without computing both sides: $\log(2 + 2) = \log 2 + \log 2$ really is true.
- Treating a long run of successful examples as a proof. Euler's polynomial survives 40 cases; $n^2 - 79n + 1601$ survives 80.
- Disproving the converse and claiming the original has been disproved.
- Trying to disprove a "there exists" statement, or the inner "there exists" of a nested statement, with one failed example.
- Stating a counterexample without checking it. "2047 is not prime" is an assertion; "$2047 = 23 \times 89$" is a disproof.

# Exam technique
- Before looking at the options, write the condition a counterexample must meet ("A true, B false"). Then test options against it.
- Run the checklist: zero, one, negatives, fractions between 0 and 1, equal values, boundary values, the prime 2 and small composites, irrationals such as $\sqrt{2}$, large values.
- Use structure before brute force: substitute the constant term (as with $n = 41$), factorise, or complete the square.
- Try to prove the statement for twenty seconds; the place where the proof gets stuck tells you where the counterexample is.
- For "how many are true" questions, put a tick (with a reason) or a cross (with a counterexample) beside every statement. Never leave one as a guess.
- Read the domain twice: integers, positive integers, reals, $x \ne 0$.
- When a question asks for the condition that repairs a false statement, find all counterexamples first and choose the condition that excludes all of them.

# Board notes
- **TMUA**: disproof by counterexample is in Prf1 of the content specification, with direct proof, proof by cases and proof by contradiction. Paper 2 tests it mainly through recognition: which value is a counterexample, which statement a value disproves, how many statements are false. The official *Notes on Logic and Proof* use the examples "all prime numbers are odd" (counterexample 2) and "if $x < y$ then $x^2 < y^2$" (counterexample $x = -2$, $y = 1$).
- **AQA, Edexcel and OCR A level** all list "disproof by counterexample" in the proof section of the specification (AQA 7357 section A, Edexcel 9MA0 Topic 1, OCR H240 section 1.01), usually examined as a short written question: "show by counterexample that the statement is false". Mark schemes award the mark for a value that works **and** a clear check showing the failure. TMUA does not ask you to write, but its options are built on exactly the same reasoning.
- **University** (for example Cambridge Part IA "prove or disprove" questions): a counterexample must be fully justified, including any "for every $y$" part of a nested quantifier.

# Connections
- *If A then B*: a counterexample is the one row of the truth table where an implication is false.
- *Negating quantified statements*: the shape of a counterexample is the shape of the negation.
- *Converse of a statement*: a statement and its converse need separate counterexamples; disproving one says nothing about the other.
- *Proof by contrapositive*: a counterexample to the contrapositive is a counterexample to the original.
- *Necessary and sufficient conditions*: $p$ prime is necessary but not sufficient for $2^p - 1$ to be prime, and $p = 11$ shows the failure of sufficiency.
- *Conjectures from small cases* (Prf3): small cases suggest conjectures; counterexamples kill false ones.
- *Errors in proofs* (Err1, Err2): many errors are false rules such as "$ab = ac \Rightarrow b = c$", each exposed by a standard counterexample.

# Summary
- A counterexample is a single, checked case in which a general statement fails. One counterexample disproves a "for all" statement; no number of examples proves one over an infinite set.
- For "if A then B", a counterexample has A true and B false. Values with A false are never counterexamples.
- Shapes: "only if" is "if ... then"; "if and only if" fails where the two sides differ; an "and" conclusion fails if one part fails; an "or" conclusion fails only if every part fails.
- Existence statements are proved by one example and disproved only by a general argument; nested quantifiers need half example, half proof.
- Hunt with the checklist and with structure; small cases can deceive for 40 or 80 steps.
- Most false rules are true rules with a condition removed; the counterexample shows which.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 section: Prf1 (disproof by counterexample), Prf2, Prf3, Err1 and Err2.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Disproof by counterexample" (the definition, "all prime numbers are odd" and "if $x < y$ then $x^2 < y^2$") and the Err2 example "if $ab = ac$ then $b = c$", read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 9 "Disproof", sections 9.1 (Counterexamples) and 9.2 (Disproving existence statements).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, section 1.1 on propositions, including the polynomial $n^2 + n + 41$ as a warning about checking cases.
- L. Euler on $2^{32} + 1 = 641 \times 6700417$; the circle-regions formula $\binom{n}{4} + \binom{n}{2} + 1$ (Moser's circle problem). All values checked by computer for this lesson.

# Retrieval
Q: What must a counterexample to "for all x, if A(x) then B(x)" satisfy?
A: A(x) true and B(x) false, for one x in the domain.
Q: Why is x = 0 not a counterexample to "if x^2 > x then x > 1"?
A: The hypothesis 0 > 0 is false, so the implication is true at x = 0.
Q: What counterexample do the official TMUA notes give to "if x < y then x^2 < y^2"?
A: x = -2, y = 1.
Q: What is the smallest n for which n^2 + n + 41 is not prime, and what is the value?
A: n = 40, giving 1681 = 41^2.
Q: What is 2^11 - 1, factorised?
A: 2047 = 23 x 89.
Q: How do you disprove "there exists x with P(x)"?
A: By a general argument that P(x) fails for every x; one failed example is not enough.
Q: What does a counterexample to "if A then (B or C)" need?
A: A true, B false and C false.
Q: How many regions do 6 points on a circle make, with every chord drawn and no three meeting?
A: 31, not 32.
Q: Give a counterexample to "if f'(a) = 0 then f has a turning point at a".
A: f(x) = x^3 at a = 0.
Q: What is the smallest positive integer that is not a sum of three squares?
A: 7.

# Questions
::: q mcq d1 id=dbce-01 sec=1 kind=detail
In the TMUA content specification, which code lists "disproof by counterexample" among the types of proof you must be able to follow and construct?
- [ ] Arg1
- [ ] Arg2
- [x] Prf1
- [ ] Prf2
- [ ] Prf3
- [ ] Err1
--- explanation
Prf1 lists direct deductive proof, proof by cases, proof by contradiction and disproof by counterexample. Prf2 is "deduce implications from given statements", Prf3 is conjectures from small cases, Arg1 and Arg2 are logic and necessary/sufficient, and Err1 is identifying errors in purported proofs.
:::

::: q mcq d1 id=dbce-02 sec=1
A statement claims that a certain property holds for every positive integer. Which of the following is enough, on its own, to show the statement is false?
- [ ] Checking that it holds for every integer from 1 to 100 and finding no proof
- [x] Exhibiting one positive integer for which it fails, with the failure checked
- [ ] Showing that its converse is false
- [ ] Showing that it is very hard to prove
- [ ] Showing that a similar statement about real numbers is false
--- explanation
One checked counterexample is a complete disproof of a universal statement. Failing to find a proof, or finding it hard, shows nothing about truth. The converse is a different statement, and a statement about real numbers can be false (for example at $x = \tfrac{1}{2}$) while the same claim about positive integers is true.
:::

::: q mcq d1 id=dbce-03 sec=2 kind=detail
Which combination of truth values for A and B makes the implication "if A then B" false?
- [ ] A false, B false
- [ ] A false, B true
- [x] A true, B false
- [ ] A true, B true
- [ ] Any combination in which B is false
--- explanation
An implication is false only when the hypothesis holds and the conclusion fails. With A false the implication is true whatever B is, so "any combination in which B is false" wrongly includes A false, B false.
:::

::: q mcq d2 id=dbce-04 sec=2
Consider the statement S: "There exists an integer $n$ such that $n^2 + 1$ is divisible by 3." Which of the following is a valid disproof of S?
- [ ] $n = 1$ gives 2, which is not divisible by 3.
- [ ] $n = 1$, $n = 2$ and $n = 3$ give 2, 5 and 10, none divisible by 3.
- [x] Every integer $n$ leaves remainder 0, 1 or 2 on division by 3, so $n^2$ leaves remainder 0 or 1, and $n^2 + 1$ leaves remainder 1 or 2.
- [ ] $n = 0$ gives 1, which is not divisible by 3, and 0 is the most likely counterexample.
- [ ] S is a "there exists" statement, so it cannot be disproved.
--- explanation
An existence statement is disproved only by an argument covering every integer, which the third option gives ($0^2 = 0$, $1^2 = 1$, $2^2 = 4$ leaves remainder 1). Single or several failed examples prove nothing about all integers. Existence statements can certainly be disproved, by a general argument.
:::

::: q mcq d2 id=dbce-05 sec=3
Consider the statement: "For all real $x$, $x > 1$ or $x^2 < 1$." Which of the following values of $x$ is a counterexample?
- [ ] $x = 2$
- [ ] $x = 0$
- [ ] $x = \tfrac{1}{2}$
- [ ] $x = -\tfrac{1}{2}$
- [x] $x = -2$
- [ ] $x = \tfrac{3}{2}$
--- explanation
A counterexample must make **both** parts of the "or" false: $x \le 1$ and $x^2 \ge 1$. Only $x = -2$ does ($-2 \le 1$ and $4 \ge 1$). The values $2$ and $\tfrac{3}{2}$ satisfy $x > 1$; the values $0$, $\tfrac{1}{2}$ and $-\tfrac{1}{2}$ satisfy $x^2 < 1$. (The full set of counterexamples is $x = 1$ together with $x \le -1$.)
:::

::: q mcq d1 id=dbce-06 sec=3 kind=detail
A counterexample to a statement of the form "for all $x$, A($x$) if and only if B($x$)" is a value of $x$ for which:
- [ ] A($x$) and B($x$) are both false
- [ ] A($x$) and B($x$) are both true
- [ ] A($x$) is true and B($x$) is false, but not the other way round
- [x] A($x$) and B($x$) have different truth values
- [ ] B($x$) is true, whatever A($x$) is
--- explanation
"A if and only if B" is the pair of implications A ⇒ B and B ⇒ A, so it fails when either fails: A true with B false, or B true with A false. Both kinds count. When A and B agree the biconditional holds.
:::

::: q mcq d2 id=dbce-07 sec=3
Which of the following correctly describes a disproof of "for every real $x$ there exists a real $y$ such that $y^2 = x$"?
- [ ] Find one pair $x$, $y$ with $y^2 \ne x$.
- [ ] Find one $y$ such that $y^2 \ne x$ for every $x$.
- [x] Find one $x$ and show that $y^2 \ne x$ for every real $y$.
- [ ] Show that for every $x$ and every $y$, $y^2 \ne x$.
- [ ] Find two different values of $y$ with the same square.
--- explanation
The negation is "there exists $x$ such that for all $y$, $y^2 \ne x$", so you need one $x$ (such as $-1$) and an argument covering all $y$ ($y^2 \ge 0 > -1$). A single failing pair proves nothing, since another $y$ might work. The fourth option is false (take $x = 4$, $y = 2$) and is far more than needed.
:::

::: q mcq d2 id=dbce-08 sec=4
Which value of $x$ is a counterexample to "for all real $x$, if $x^2 > x$ then $x > 1$"?
- [ ] $x = 2$
- [ ] $x = 1$
- [ ] $x = \tfrac{1}{2}$
- [ ] $x = 0$
- [x] $x = -1$
- [ ] $x = \tfrac{3}{2}$
--- explanation
We need $x^2 > x$ true and $x > 1$ false. For $x = -1$: $1 > -1$ and $-1 > 1$ is false. For $x = 0$, $1$ and $\tfrac{1}{2}$ the hypothesis fails ($0 > 0$, $1 > 1$, $\tfrac{1}{4} > \tfrac{1}{2}$ are false), so they are fake counterexamples; for $2$ and $\tfrac{3}{2}$ the conclusion holds. The checklist item "negative numbers" finds it.
:::

::: q numeric d1 id=dbce-09 sec=5 answer=40 tol=0 kind=detail
What is the smallest non-negative integer $n$ for which $n^2 + n + 41$ is not prime?
--- explanation
The values for $n = 0$ to $39$ are all prime. At $n = 40$, $40^2 + 40 + 41 = 40 \times 41 + 41 = 41^2 = 1681$.
:::

::: q numeric d2 id=dbce-10 sec=5 answer=31 tol=0
Six points are placed on a circle so that no three of the chords joining them meet at a single interior point, and every pair of points is joined by a chord. How many regions is the inside of the circle divided into?
--- explanation
The formula is $\binom{n}{4} + \binom{n}{2} + 1 = 15 + 15 + 1 = 31$. The doubling pattern $1, 2, 4, 8, 16$ for $n = 1$ to $5$ predicts 32, which is wrong.
:::

::: q mcq d1 id=dbce-11 sec=5 kind=detail
What is the smallest prime $p$ for which $2^p - 1$ is not prime?
- [ ] 2
- [ ] 5
- [ ] 7
- [x] 11
- [ ] 13
- [ ] 23
--- explanation
$2^2 - 1 = 3$, $2^3 - 1 = 7$, $2^5 - 1 = 31$ and $2^7 - 1 = 127$ are prime, but $2^{11} - 1 = 2047 = 23 \times 89$. ($2^{13} - 1 = 8191$ is prime again; 23 is a factor of $2^{11} - 1$, not an exponent.)
:::

::: q mcq d2 id=dbce-12 sec=5
The number $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031$ equals $59 \times 509$. Which statement does this disprove?
- [ ] There are infinitely many primes.
- [ ] Every prime factor of $p_1 p_2 \cdots p_k + 1$ is different from $p_1, \ldots, p_k$.
- [x] For every $k$, the product of the first $k$ primes plus 1 is prime.
- [ ] For every $k$, the product of the first $k$ primes plus 1 is odd.
- [ ] Some product of the first $k$ primes, plus 1, is composite.
--- explanation
30031 is the product of the first six primes plus 1, and it is composite, so the universal claim that such numbers are always prime is false. Euclid's theorem and the fact that the new number's prime factors are new primes (59 and 509 are not among 2 to 13) are both true and consistent with the example. The number is odd, consistent with the fourth option. The last option is an existence statement that this example **proves** rather than disproves.
:::

::: q mcq d2 id=dbce-13 sec=6
Which function and point give a counterexample to "if $f'(a) = 0$ then $f$ has a maximum or a minimum at $x = a$"?
- [ ] $f(x) = x^2$ at $a = 0$
- [x] $f(x) = x^3$ at $a = 0$
- [ ] $f(x) = x^3$ at $a = 1$
- [ ] $f(x) = x^4$ at $a = 0$
- [ ] $f(x) = x^3 - 3x$ at $a = 1$
- [ ] $f(x) = \sin x$ at $a = \tfrac{\pi}{2}$
--- explanation
For $x^3$ at 0, $f'(0) = 0$ but the function increases through 0, so there is no maximum or minimum. $x^2$ and $x^4$ have minima at 0; $x^3 - 3x$ has a minimum at 1 ($f'(1) = 0$, $f''(1) = 6 > 0$); $\sin x$ has a maximum at $\tfrac{\pi}{2}$. For $x^3$ at 1, $f'(1) = 3 \ne 0$, so the hypothesis fails.
:::

::: q mcq d2 id=dbce-14 sec=6 kind=detail
A student tests the false identity $\log(a + b) = \log a + \log b$ (for positive $a$, $b$). Which pair is **not** a counterexample?
- [ ] $a = 1$, $b = 1$
- [x] $a = 2$, $b = 2$
- [ ] $a = 1$, $b = 2$
- [ ] $a = 3$, $b = 3$
- [ ] $a = 2$, $b = 3$
- [ ] $a = 10$, $b = 10$
--- explanation
The identity holds exactly when $a + b = ab$. For $a = b = 2$: $a + b = 4 = ab$, so $\log 4 = \log 2 + \log 2$ and the identity is true there. All the other pairs have $a + b \ne ab$ (for example $2 \ne 1$, $3 \ne 2$, $6 \ne 9$, $5 \ne 6$, $20 \ne 100$), so they are genuine counterexamples. Always compute both sides.
:::

::: q mcq d2 id=dbce-15 sec=6
Which pair of numbers is a counterexample to "if $a$ and $b$ are irrational then $ab$ is irrational"?
- [ ] $\sqrt{2}$ and $\sqrt{3}$
- [ ] $\sqrt{2}$ and $2$
- [ ] $1 + \sqrt{2}$ and $1 + \sqrt{2}$
- [ ] $\sqrt{2}$ and $1 + \sqrt{2}$
- [x] $\sqrt{2}$ and $\tfrac{\sqrt{2}}{2}$
- [ ] $\sqrt{5}$ and $\sqrt{7}$
--- explanation
$\sqrt{2} \times \tfrac{\sqrt{2}}{2} = \tfrac{2}{2} = 1$, rational, and both factors are irrational. The products $\sqrt{6}$, $3 + 2\sqrt{2}$, $\sqrt{2} + 2$ and $\sqrt{35}$ are irrational, so those pairs satisfy the conclusion. The pair $\sqrt{2}$ and 2 fails the hypothesis, since 2 is rational.
:::

::: q mcq d2 id=dbce-16 sec=7
How many of the following statements are false?
I. For every integer $n$, $n^2 - n$ is even.
II. For every integer $n$, $n^3 - n$ is divisible by 6.
III. For every integer $n$, $n^2 + 1$ is not divisible by 3.
IV. For every integer $n$, $n^4 - n$ is divisible by 4.
V. For every positive integer $n$, $2^n > n^2$.
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
- [ ] 5
--- explanation
I is true ($n(n-1)$ is a product of consecutive integers). II is true ($(n-1)n(n+1)$ contains a multiple of 2 and a multiple of 3). III is true ($n^2$ leaves remainder 0 or 1 on division by 3). IV is false: $n = 2$ gives 14. V is false: $n = 2$ gives $4 > 4$, false (also $n = 3, 4$). So exactly two are false.
:::

::: q mcq d2 id=dbce-17 sec=7
The value $x = -3$ is a counterexample to exactly one of the following statements about real numbers. Which one?
- [x] If $x^2 > 4$ then $x > 2$.
- [ ] If $x > 2$ then $x^2 > 4$.
- [ ] If $x < -2$ then $x^2 > 4$.
- [ ] If $x^2 > 9$ then $x > 3$.
- [ ] If $x^3 < 0$ then $x^2 > 0$.
- [ ] If $x < 0$ then $x^2 > 4$.
--- explanation
For the first, $9 > 4$ is true and $-3 > 2$ is false: a counterexample. For the second and fourth the hypothesis fails at $-3$ ($-3 > 2$ and $9 > 9$ are false), so $-3$ is not a counterexample, although the fourth statement is false for other values such as $x = -4$. For the third, fifth and sixth the conclusion holds at $-3$ ($9 > 4$, $9 > 0$, $9 > 4$).
:::

::: q mcq d2 id=dbce-18 sec=8 kind=detail
A student writes: "The statement 'for all real $x$, if $x^2 > x$ then $x > 1$' is false, because when $x = \tfrac{1}{2}$ the conclusion $\tfrac{1}{2} > 1$ is false." What is wrong?
- [ ] Nothing: the conclusion is false, so the statement is disproved.
- [ ] $\tfrac{1}{2}$ is not a real number.
- [x] At $x = \tfrac{1}{2}$ the hypothesis $x^2 > x$ is false, so the implication is true there.
- [ ] The statement is true, so it has no counterexample.
- [ ] A counterexample must be an integer.
--- explanation
$\left(\tfrac{1}{2}\right)^2 = \tfrac{1}{4}$ is not greater than $\tfrac{1}{2}$, so the hypothesis fails and the value is a fake counterexample. The statement is in fact false (take $x = -1$), but this argument does not show it. Real counterexamples need not be integers.
:::

::: q mcq d1 id=dbce-19 sec=8
A student checks that a statement about positive integers $n$ holds for every $n$ from 1 to 10 000 and concludes that it is true for all positive integers. Which comment is correct?
- [ ] The conclusion is justified because 10 000 cases is a large sample.
- [ ] The conclusion is justified only if the statement is about primes.
- [x] The reasoning is invalid: the statement could fail for some larger $n$, as $n^2 - 79n + 1601$ fails after 80 successes.
- [ ] The reasoning is invalid because a counterexample must exist.
- [ ] The reasoning would be valid with 100 000 cases.
--- explanation
No finite number of checks proves a universal statement over an infinite set. The statement may be true, but the checks do not prove it; nothing says a counterexample must exist.
:::

::: q mcq d1 id=dbce-20 sec=1 kind=detail
The official TMUA *Notes on Logic and Proof* give a counterexample to "if $x < y$ then $x^2 < y^2$". Which pair do they use?
- [ ] $x = 1$, $y = 2$
- [x] $x = -2$, $y = 1$
- [ ] $x = 0$, $y = 0$
- [ ] $x = -1$, $y = -2$
- [ ] $x = \tfrac{1}{2}$, $y = 1$
--- explanation
With $x = -2$, $y = 1$: $-2 < 1$ but $4 \not< 1$. The pair $1, 2$ and the pair $\tfrac{1}{2}, 1$ satisfy the statement; $0, 0$ and $-1, -2$ fail the hypothesis ($0 < 0$ and $-1 < -2$ are false).
:::

::: q numeric d1 id=dbce-21 sec=4 answer=7 tol=0 kind=detail
What is the smallest positive integer that cannot be written as $a^2 + b^2 + c^2$ with $a$, $b$, $c$ integers (zero allowed)?
--- explanation
The squares up to 7 are 0, 1, 4. Sums of three of them give $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$, so 1 to 6 are all reachable ($6 = 4 + 1 + 1$) but 7 is not.
:::

::: q written d2 id=dbce-22 sec=6 marks=4
(a) Disprove the statement "for all non-zero real numbers $a$ and $b$, if $a > b$ then $\tfrac{1}{a} < \tfrac{1}{b}$".
(b) Prove that the statement is true when $a$ and $b$ are both positive.
--- markscheme
- B1 A valid counterexample with $a > b$ and $ab < 0$, such as $a = 1$, $b = -1$.
- B1 Checks it: $1 > -1$ but $\tfrac{1}{1} = 1 > -1 = \tfrac{1}{-1}$, so the conclusion is false.
- M1 For (b), uses $ab > 0$ to divide (or multiply) the inequality without reversing it.
- A1 Obtains $\tfrac{1}{b} > \tfrac{1}{a}$ with the positivity justified.
--- model
(a) Take $a = 1$, $b = -1$. Then $a > b$, but $\tfrac{1}{a} = 1$ and $\tfrac{1}{b} = -1$, and $1 < -1$ is false. So the statement is false.
(b) Let $a > b > 0$. Then $ab > 0$, so dividing $a > b$ by the positive number $ab$ keeps the direction: $\tfrac{a}{ab} > \tfrac{b}{ab}$, that is $\tfrac{1}{b} > \tfrac{1}{a}$, which is $\tfrac{1}{a} < \tfrac{1}{b}$.
--- explanation
The failed proof (dividing by $ab$) shows the counterexample must have $ab < 0$. The same argument works when both are negative, since then $ab > 0$ as well.
:::

::: q written d2 id=dbce-23 sec=4 marks=3
(a) Show that the statement "for every positive integer $n$, $n^2 + n + 1$ is prime" is false.
(b) Prove that $n^2 + n + 1$ is odd for every integer $n$.
--- markscheme
- B1 A counterexample, such as $n = 4$, with the value 21 shown.
- B1 Shows it is composite: $21 = 3 \times 7$.
- B1 For (b): $n^2 + n = n(n+1)$ is a product of consecutive integers, hence even, so $n^2 + n + 1$ is odd.
--- model
(a) $n = 1, 2, 3$ give 3, 7, 13, all prime, but $n = 4$ gives $16 + 4 + 1 = 21 = 3 \times 7$, which is not prime. So the statement is false.
(b) $n^2 + n = n(n + 1)$. One of two consecutive integers is even, so $n(n + 1) = 2m$ for some integer $m$, and $n^2 + n + 1 = 2m + 1$ is odd.
--- explanation
Part (b) shows that oddness, which is true for every $n$, needs a proof, while primality, which is false, needs only one checked value. Note that $n = 7$ ($57 = 3 \times 19$) also works for (a).
:::

::: q written d3 id=dbce-24 sec=3 marks=4
Consider the statement S: "For all positive integers $a$, $b$ and $c$, if $a$ divides $bc$ then $a$ divides $b$ or $a$ divides $c$."
(a) State precisely what a counterexample to S must satisfy.
(b) Give a counterexample, with a check.
(c) Explain why no counterexample can have $a$ prime.
--- markscheme
- B1 (a) $a \mid bc$, and $a \nmid b$, and $a \nmid c$ (all three conditions).
- B1 (b) A valid triple, such as $a = 6$, $b = 2$, $c = 3$.
- B1 Check: $6 \mid 6$, $6 \nmid 2$, $6 \nmid 3$.
- B1 (c) For prime $a$, Euclid's lemma (a prime dividing a product divides one of the factors) means the conclusion always holds.
--- model
(a) The conclusion is an "or", so a counterexample must make every part fail: $a \mid bc$ with $a \nmid b$ and $a \nmid c$.
(b) $a = 6$, $b = 2$, $c = 3$: $bc = 6$ and $6 \mid 6$, but $6 \nmid 2$ and $6 \nmid 3$.
(c) If $a = p$ is prime and $p \mid bc$, then by Euclid's lemma $p \mid b$ or $p \mid c$, so the conclusion holds and $p$ cannot be part of a counterexample. A counterexample needs a composite $a$ whose prime factors are shared out between $b$ and $c$.
--- explanation
The structure of S (an "or" conclusion) decides what the counterexample needs; finding it shows which condition, "$a$ prime", repairs the statement.
:::

::: q mcq d3 id=dbce-25 sec=2
Statement T is: "For every positive integer $n$, there is a prime $p$ with $n < p < 2n$." Which of the following is a valid disproof of T?
- [x] For $n = 1$, no integer lies strictly between 1 and 2, so no prime does.
- [ ] For $n = 10$, the number 11 is prime.
- [ ] There is a prime $p$ and a positive integer $n$ with $p > 2n$.
- [ ] The number 4 is not prime.
- [ ] None: T is a "for all" statement, so a single value of $n$ cannot disprove it.
--- explanation
A counterexample to "for every $n$ there is a $p$" is one $n$ together with an argument that every $p$ fails. For $n = 1$ the condition $1 < p < 2$ has no integer solutions at all, so T is false. The value $n = 10$ **supports** T; the third and fourth options are irrelevant to T; the last option is wrong because one value of $n$ is exactly what a counterexample to a "for every" statement needs. (For $n \ge 2$ the statement is true: this is Bertrand's postulate.)
:::
