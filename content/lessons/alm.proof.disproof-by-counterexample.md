---
id: alm.proof.disproof-by-counterexample
title: Disproof by counterexample
version: 1
updated: 2026-12-27
minutes: 95
---
# Objectives
- Explain why a single counterexample disproves a statement about all cases, while no number of examples proves one.
- Write the negation of "for all", "there exists", "if … then …" and "if and only if" statements, and so say exactly what a counterexample must do.
- Search for counterexamples systematically: zero, one, negative numbers, fractions between 0 and 1, irrational numbers, the prime 2, boundary values and values chosen to make an expression factorise.
- Disprove false claims across the A-level course: number properties, algebraic "identities", inequalities, logarithms, trigonometry, functions and calculus.
- Decide whether a "prove or disprove" statement is true or false, and either prove it or give a checked counterexample.
- Set out a disproof the way A-level mark schemes reward: the value, the calculation, and a sentence explaining why the statement is therefore false.

# Prerequisites
- Proof by deduction and exhaustion (the previous lesson): algebraic forms for even, odd and consecutive integers, and what a complete proof looks like.
- Prime numbers, factors, rational and irrational numbers.
- Laws of indices and logarithms, basic trigonometric values, and the derivative as a gradient (for the later sections).

# Why one counterexample is enough
Most statements in mathematics are claims about **every** member of some collection, even when they do not say so. "The square of an odd number is odd" means: for **every** odd number $n$, $n^2$ is odd. "$\sin 2x = 2 \sin x$" written as an identity means: for **every** real $x$, $\sin 2x = 2 \sin x$. Statements of this shape are called **universal statements**, and the hidden words "for all" are the key to this whole lesson.

A universal statement is a promise with no exceptions. That makes it very hard to prove and very easy to break. To **prove** it you must deal with every case, usually infinitely many, which is why proofs use algebra: a letter stands for an arbitrary member, so an argument about the letter covers all of them at once. To **disprove** it you need only one case where the promise fails. That single failing case is a **counterexample**.

Think of a claim made by a shop: "every item in this shop costs less than £10". One item at £12 shows the claim is false. It does not matter how many items cost £3, £5 or £9.99; a thousand cheap items do not repair the claim, and one expensive item destroys it. Mathematics works in the same way, except that the "shop" usually has infinitely many items.

This asymmetry is worth stating carefully, because students lose marks by forgetting it in both directions.

| Task | What is enough | What is not enough |
|---|---|---|
| Prove "for all $x$, $P(x)$" | A general argument covering every $x$ | Any number of examples, however many |
| Disprove "for all $x$, $P(x)$" | One $x$ for which $P(x)$ is false | A general argument "showing it looks unlikely" |
| Prove "there exists $x$ with $P(x)$" | One $x$ for which $P(x)$ is true | Nothing more is needed |
| Disprove "there exists $x$ with $P(x)$" | A general argument showing $P(x)$ fails for every $x$ | Any number of failing examples |

The last two rows show the mirror image. An **existence statement** ("there is a prime between 20 and 25") is proved by one example (23) and disproved only by a general argument. A counterexample to a universal statement is in fact a proof of an existence statement: it proves "there exists an $x$ for which $P(x)$ fails".

**Why mathematicians take counterexamples seriously.** History is full of statements that held for every case anyone had checked and were still false. You will meet several in this lesson: a formula that gives primes for 40 consecutive values, a pattern that doubles five times and then fails, and a famous claim of Fermat's that was broken by a single factorisation. Every one of them was disproved by a counterexample, and every one of them would have been "proved" by someone who trusted examples.

There is also a positive reason to look for counterexamples. When you are not sure whether a statement is true, trying to break it is the fastest way to understand it. Either you find a counterexample, and you are done, or your attempts keep failing for a reason, and that reason is usually the heart of the proof. Professional mathematicians spend a large part of their time doing exactly this.

Pause and predict: the statement "$n^2 - n + 11$ is prime for every positive integer $n$" is true for $n = 1, 2, \ldots, 10$. Without computing anything, can you name a value of $n$ that must make it fail? (The answer appears in the section on patterns that break.)

# What a counterexample must do
A counterexample is not just "a value where something goes wrong". It must make the statement false, and to know what makes a statement false you need its **negation**: the statement that is true exactly when the original is false. Getting the negation right is the whole skill. Here are the shapes you will meet.

**Universal statements.** The negation of "for all $x$, $P(x)$" is "there exists an $x$ such that $P(x)$ is false". In symbols,
$$\neg\big(\forall x,\ P(x)\big) \iff \exists x,\ \neg P(x).$$
So a counterexample is a single $x$, **in the collection the statement talks about**, for which $P(x)$ fails. The phrase in bold matters. If the statement is about positive integers, a counterexample must be a positive integer; $x = -1$ or $x = \tfrac12$ is not allowed, however badly it breaks the formula.

**Implications.** Most A-level statements have the form "if $A$ then $B$", with a hidden "for all" in front: for all $x$, if $A(x)$ then $B(x)$. An implication is false only when the hypothesis is true and the conclusion is false. So the negation is
$$\neg\big(\forall x,\ A(x) \Rightarrow B(x)\big) \iff \exists x,\ A(x) \text{ and } \neg B(x).$$
A counterexample to "if $A$ then $B$" must therefore **satisfy $A$ and fail $B$**. A value that does not satisfy $A$ tells you nothing: the statement makes no promise about it.

For example, take "if $n$ is a multiple of 4 then $n$ is a multiple of 8". The value $n = 12$ is a counterexample: 12 is a multiple of 4 (hypothesis true) and not a multiple of 8 (conclusion false). The value $n = 6$ is **not** a counterexample, even though 6 is not a multiple of 8, because 6 is not a multiple of 4; the statement never claimed anything about 6. The value $n = 16$ is not a counterexample either: both parts are true.

**"If and only if" statements.** "$A$ if and only if $B$" is two implications: $A \Rightarrow B$ and $B \Rightarrow A$. It is false if **either** fails. So a counterexample is a value with $A$ true and $B$ false, **or** a value with $B$ true and $A$ false. To disprove an "if and only if" you need to break only one direction, but you must say which.

**Statements with two variables.** "For all real $a$ and $b$, $(a + b)^2 = a^2 + b^2$" needs a **pair** that breaks it. $a = 1$, $b = 1$ gives $4 \ne 2$. Note that some pairs satisfy it ($a = 0$ and any $b$), which is exactly why a few lucky checks can mislead.

**Nested quantifiers.** "For every positive integer $n$ there is a prime $p$ with $n < p < 2n$." Its negation is "there is a positive integer $n$ such that **no** prime lies strictly between $n$ and $2n$". Look at $n = 1$: the only integers strictly between 1 and 2 are none at all, so there is no prime there, and the statement as written is false. (The famous true version, Bertrand's postulate, is stated for $n \ge 2$; the boundary value $n = 1$ is the counterexample to the careless version.) Notice that this counterexample required checking **every** candidate $p$ for the one value $n = 1$: when the statement says "there exists" inside a "for all", the counterexample must show that **nothing** works for its chosen value.

Here is a compact table of negations to learn.

| Statement | Negation (what a counterexample shows) |
|---|---|
| For all $x$, $P(x)$ | There is an $x$ with $P(x)$ false |
| There exists $x$ with $P(x)$ | For all $x$, $P(x)$ is false |
| If $A$ then $B$ (for all $x$) | There is an $x$ with $A$ true and $B$ false |
| $A$ if and only if $B$ | There is an $x$ with $A$ true and $B$ false, or with $B$ true and $A$ false |
| For all $n$ there exists $m$ with $P(n, m)$ | There is an $n$ such that $P(n, m)$ fails for every $m$ |
| $P$ and $Q$ (for all $x$) | There is an $x$ with $P$ false or $Q$ false |
| $P$ or $Q$ (for all $x$) | There is an $x$ with $P$ false and $Q$ false |

The last two rows are De Morgan's laws in disguise: to break "and" you need only one part to fail; to break "or" you need both parts to fail at the same value.

**A common confusion: "false" is not "never true".** Disproving "for all $x$, $x^2 > x$" with $x = \tfrac12$ does not mean $x^2 > x$ is never true; it is true for $x = 2$. A counterexample shows the claim has **at least one** exception, nothing more. Equally, a statement with a counterexample can often be **repaired** by restricting the collection: "for all $x > 1$, $x^2 > x$" is true, and the counterexample tells you which restriction to make.

Pause and predict: what must a counterexample to "if $n^2$ is a multiple of 4 then $n$ is a multiple of 4" satisfy? Find one before reading on. (Any $n = 2 \times \text{odd}$ works: $n = 2$ gives $n^2 = 4$, a multiple of 4, but 2 is not a multiple of 4.)

# Where to look: a hunting strategy
Finding a counterexample is a search, and good searches are systematic. When a statement looks plausible, run through this checklist before you start trying to prove it. Most false A-level statements fail at one of these values.

1. **Zero.** Zero breaks division, makes products vanish and is neither positive nor negative. "If $ab = ac$ then $b = c$" fails for $a = 0$, $b = 1$, $c = 2$.
2. **One.** One is neither prime nor composite, equals its own square and its own reciprocal, and has $\ln 1 = 0$. "Every positive integer has a prime factor" fails at 1.
3. **Negative numbers.** Squaring forgets signs, and multiplying an inequality by a negative reverses it. "If $a > b$ then $a^2 > b^2$" fails for $a = 1$, $b = -2$: $1 > -2$, but $1 < 4$.
4. **Numbers between 0 and 1.** Squaring makes them smaller and reciprocals make them bigger. "$x^2 \ge x$ for all real $x$" fails at $x = \tfrac12$, since $\tfrac14 < \tfrac12$.
5. **Irrational numbers.** "If $ab$ is rational then $a$ and $b$ are rational" fails for $a = b = \sqrt{2}$: the product is 2, but $\sqrt 2$ is irrational. "The sum of two irrational numbers is irrational" fails for $\sqrt 2$ and $-\sqrt 2$, whose sum is 0.
6. **The prime 2.** It is the only even prime, so it breaks almost every claim of the form "primes are odd" or "$p + q$ is even for primes $p$, $q$": $2 + 3 = 5$.
7. **Boundary values.** If a statement includes "$\ge$" or "for $n \ge 1$", test the first allowed value. Many careless statements fail only at the edge, like the Bertrand example in the previous section.
8. **Values that make the expression factorise.** For statements of the form "$f(n)$ is always prime", choose $n$ so that a factor appears. If $f(n) = n^2 + n + c$, try $n = c$: then $f(c) = c^2 + 2c = c(c + 2)$, or try $n = c - 1$: then $f(c-1) = (c-1)^2 + (c - 1) + c = c^2$. This beats trial and error.
9. **Large values.** Some statements are true for small cases and fail later. A quick spreadsheet or a short loop in code is a fine way to search in rough work, as long as the final answer shows one checked value.
10. **Special angles.** For trigonometric "identities", try $0$, $30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$ (or $0$, $\tfrac{\pi}{6}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$ in radians), whose sines and cosines you know exactly.

The first six items share an idea: they are the numbers where **ordinary intuition about numbers fails**. Intuition is trained on positive whole numbers bigger than 1, so look first where that training does not apply.

**Use the structure of the claim.** Ask which part of the statement is doing the work and push against it. A claim about all primes is weakest at 2. A claim about all real numbers is weakest between $-1$ and $1$. A claim involving $\sqrt{\ }$ or $\ln$ might fail when the argument is 1 or less. A claim "$f(n)$ is prime" is weakest when $n$ is related to the constants in $f$.

The interactive number line below lets you hunt for counterexamples to an implication about real numbers.

::: viz numberline from=-3 to=3 int=no x=2 | The claim is "if $x^2 > x$ then $x > 1$". A is the hypothesis $x^2 > x$, B is the conclusion $x > 1$. Drag x to the left through 1, 0 and into the negatives, and watch the verdict. Every negative x is a counterexample: $x = -1$ gives $1 > -1$ but $-1 \le 1$. Notice that values between 0 and 1 are not counterexamples, because they fail the hypothesis.
A: x^2 > x
B: x > 1
:::

Notice what the picture shows. The set where A holds is $x < 0$ together with $x > 1$. The set where B holds is $x > 1$ only. The implication $A \Rightarrow B$ is true exactly when the A-set sits inside the B-set, and the counterexamples are the points of A outside B: here, every negative number. One of them is enough, and $x = -1$ is the cleanest to write down.

**Choose the simplest counterexample you can.** Any valid counterexample earns the marks, but a simple one is easier to check, for you and for the examiner. Prefer $x = -1$ to $x = -2.73$, and prefer $n = 4$ to $n = 400$ if both work. If the only counterexample you can find is large, that is fine, but show the arithmetic in a way that can be checked, for example by giving the factorisation.

# Patterns that break: the strong law of small numbers
The mathematician Richard Guy described "the strong law of small numbers": there are not enough small numbers to meet the many demands made of them. In other words, small cases often show patterns that are coincidences. Here are the classic examples. Every one of them is a counterexample you can quote, and every one teaches the same lesson.

**Euler's prime-generating polynomial.** $f(n) = n^2 + n + 41$ gives
$$f(0) = 41,\ f(1) = 43,\ f(2) = 47,\ f(3) = 53,\ \ldots,\ f(39) = 1601,$$
all of them prime: 40 consecutive primes. Surely it always gives primes? No:
$$f(40) = 1600 + 40 + 41 = 1681 = 41^2.$$
And $f(41) = 41^2 + 41 + 41 = 41 \times 43$ is even easier to see without a calculator, because every term has a factor of 41. This is strategy 8 from the previous section in action: choosing $n$ equal to the constant makes the expression factorise.

**The answer to the earlier prediction.** For $n^2 - n + 11$, put $n = 11$: $121 - 11 + 11 = 121 = 11^2$. Every term contains 11 or cancels, so the value is a multiple of 11 bigger than 11 and cannot be prime. The values for $n = 1$ to 10 are 11, 13, 17, 23, 31, 41, 53, 67, 83, 101, all prime, so the formula holds for ten values and then fails at the eleventh.

**Fermat numbers.** Pierre de Fermat noticed that $2^{2^n} + 1$ is prime for $n = 0, 1, 2, 3, 4$, giving 3, 5, 17, 257 and 65537, and in 1640 he wrote that he believed all such numbers were prime. In 1732 Leonhard Euler found that the next one fails:
$$2^{32} + 1 = 4294967297 = 641 \times 6700417.$$
One factorisation disproved the claim of one of the greatest mathematicians in history. (No Fermat number beyond the fifth has ever been found to be prime.)

**Mersenne numbers.** If $2^n - 1$ is prime then $n$ must be prime. Is the converse true: if $p$ is prime, is $2^p - 1$ prime? For $p = 2, 3, 5, 7$ it gives 3, 7, 31, 127, all prime. But for $p = 11$,
$$2^{11} - 1 = 2047 = 23 \times 89.$$
So "if $p$ is prime then $2^p - 1$ is prime" is false. The primes of this form, the Mersenne primes, are the largest primes known, but they are rare.

**Factorials plus one.** $n! + 1$ gives $2, 3, 7$ for $n = 1, 2, 3$, all prime, and then $4! + 1 = 25 = 5^2$.

**Powers of three plus two.** $3^n + 2$ gives 5, 11, 29, 83 for $n = 1$ to 4, all prime. Then $3^5 + 2 = 245 = 5 \times 7^2$.

**Regions of a circle.** This is the most famous geometric example, and it is worth watching unfold.

::: viz steps | Points are placed on a circle and every pair is joined by a chord, with the points placed so that no three chords meet at one point. Count the regions the circle is cut into. Step through and predict each answer before you reveal it. The doubling pattern looks certain after five steps, and then it breaks.
**1 point.** No chords. The circle is one region: **1**.

**2 points.** One chord cuts the circle in two: **2**.
--- step
**3 points.** Three chords make a triangle inside, with three slivers around it: **4**.

So far 1, 2, 4. It looks like doubling.
--- step
**4 points.** Six chords: the two diagonals of the quadrilateral cross once. Count: **8**.

1, 2, 4, 8. The pattern $2^{n-1}$ predicts 16 next.
--- step
**5 points.** Ten chords, five crossings inside (a pentagram). Count: **16**.

1, 2, 4, 8, 16. Five agreements in a row. Prediction for 6 points: 32.
--- step
**6 points.** Fifteen chords. Careful counting gives **31**, not 32.

The true formula is $\binom{n}{4} + \binom{n}{2} + 1$. Each crossing inside comes from a choice of 4 points (the two chords joining them in a crossed pattern), and each chord from a choice of 2. For $n = 6$: $15 + 15 + 1 = 31$.
--- step
**The lesson.** $\binom{n}{4} + \binom{n}{2} + 1$ and $2^{n-1}$ agree for $n = 1, 2, 3, 4, 5$ and then part company: for $n = 10$ the regions number 256, while $2^9 = 512$. Five confirming cases proved nothing. The single value $n = 6$ is a counterexample to "the number of regions is $2^{n-1}$".
:::

**Why this matters to you.** In an exam, the question "prove that $f(n)$ is prime for all positive integers $n$" will never appear, because it is almost never true. But "show that the statement '…is prime for all $n$' is false" appears often. Your first move should be to look for a value that makes the expression factorise, not to try values one by one. If none suggests itself, then work up from $n = 1$, showing each value checked, until one fails.

**A general fact behind these examples.** No polynomial with integer coefficients (other than a constant) gives a prime for every positive integer. The idea is short. Let $f(1) = m$ and suppose $|m| > 1$ (otherwise start from a different value). For any integer $k$, $f(1 + km)$ leaves the same remainder as $f(1)$ on division by $m$, because every power $(1 + km)^r$ expands to 1 plus multiples of $m$. So $f(1 + km)$ is a multiple of $m$ for every $k$, and since a non-constant polynomial takes each value only finitely often, some $f(1 + km)$ is a multiple of $m$ that is not equal to $\pm m$, so it is not prime. You are not expected to reproduce this argument, but it explains why the search in an exam always succeeds.

# Counterexamples in algebra, functions and calculus
Counterexamples are not only about integers. A whole family of errors in A-level algebra comes from believing that operations "distribute" when they do not. Each false rule is killed by one numerical check, and checking with numbers is a habit that will save you marks in every topic.

**False algebraic "identities".**

| False claim | Counterexample | What is true instead |
|---|---|---|
| $(a + b)^2 = a^2 + b^2$ | $a = b = 1$: $4 \ne 2$ | $(a+b)^2 = a^2 + 2ab + b^2$ |
| $\sqrt{a^2 + b^2} = a + b$ | $a = 3$, $b = 4$: $5 \ne 7$ | No simplification in general |
| $\sqrt{x^2} = x$ for all real $x$ | $x = -3$: $\sqrt{9} = 3 \ne -3$ | $\sqrt{x^2} = \lvert x \rvert$ |
| $\dfrac{1}{a + b} = \dfrac1a + \dfrac1b$ | $a = b = 1$: $\tfrac12 \ne 2$ | Combine over a common denominator |
| $\ln(a + b) = \ln a + \ln b$ | $a = b = 1$: $\ln 2 \ne 0$ | $\ln(ab) = \ln a + \ln b$ |
| $(\ln a)^2 = 2 \ln a$ | $a = e$: $1 \ne 2$ | $\ln(a^2) = 2 \ln a$ for $a > 0$ |
| $\sin(A + B) = \sin A + \sin B$ | $A = B = 90^\circ$: $0 \ne 2$ | $\sin A \cos B + \cos A \sin B$ |
| $\lvert x + y \rvert = \lvert x \rvert + \lvert y \rvert$ | $x = 1$, $y = -1$: $0 \ne 2$ | $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$ |

A trap hides in the logarithm row. If you test $\ln(a + b) = \ln a + \ln b$ with $a = b = 2$, you get $\ln 4 = \ln 2 + \ln 2$, which is **true**, because $2 + 2 = 2 \times 2$. One lucky value does not prove an identity, and a check that happens to work tells you nothing. If your first test agrees, try a second, less special one.

**An identity must hold for every value.** This is the hardest idea in the topic, so here it is a second way, as a picture. Two expressions are identical when their graphs are the **same curve**, not merely when the graphs cross. The graphs of $\sin(x + a)$ and $\sin x + \sin a$ cross at some points for most values of $a$, so checking at a crossing point would wrongly "confirm" the identity.

::: viz plot x=-6.3:6.3 y=-2.5:2.5 | The curves are $y = \sin(x + a)$ and $y = \sin x + \sin a$, with x in radians. Move a. The curves are the same curve only when $a = 0$. For any other a they are different curves that still cross at some points, so a single check at a crossing point would mislead you. Try $a = 3.14$ (about $\pi$): one curve is $-\sin x$, the other is almost $\sin x$, and they meet only close to where $\sin x = 0$.
y = sin(x + a)
y = sin(x) + sin(a)
param a = 1.5 [-3, 3]
:::

Algebraically, the same point: an identity $f(x) \equiv g(x)$ claims $f(x) - g(x) = 0$ for **all** $x$. Finding one $x$ with $f(x) - g(x) = 0$ is solving an equation, not proving an identity. Finding one $x$ with $f(x) - g(x) \ne 0$ disproves the identity at once.

**Inequalities.** Inequalities are a rich source of counterexamples because of signs.

- "If $a > b$ then $\dfrac1a < \dfrac1b$." False: $a = 1$, $b = -1$ gives $1 > -1$, but $\tfrac1a = 1$ is not less than $\tfrac1b = -1$. (True when $a$ and $b$ have the same sign.)
- "If $a > b$ then $ac > bc$." False: $c = -1$ (or $c = 0$).
- "If $x^2 > 4$ then $x > 2$." False: $x = -3$.
- "If $a < b$ then $a^2 < b^2$." False: $a = -3$, $b = 1$.

**Functions.**

- "Every function with $f(x) = f(y)$ has $x = y$" (that is, every function is one-to-one). False: $f(x) = x^2$ with $x = 2$, $y = -2$.
- "Every cubic has three real roots." False: $x^3 + x = x(x^2 + 1)$ has the single real root 0.
- "If $f$ and $g$ are increasing then $fg$ is increasing." False: $f(x) = g(x) = x$ on all of $\mathbb{R}$ gives $fg = x^2$, which decreases for $x < 0$.
- "$f(g(x)) = g(f(x))$ for all functions." False: $f(x) = x + 1$ and $g(x) = 2x$ give $2x + 1$ and $2x + 2$.

**Calculus.** Calculus statements often fail because their converse is true, or because a condition was left out.

- "If $f'(a) = 0$ then $f$ has a maximum or a minimum at $x = a$." False: $f(x) = x^3$ at $a = 0$ has $f'(0) = 0$ but is a point of inflection, because $f$ increases on both sides.
- "If $f''(a) = 0$ then $f$ has a point of inflection at $a$." False: $f(x) = x^4$ at $a = 0$ has $f''(0) = 0$ but is a minimum.
- "If $f(x) > 0$ for all $x$ then $f'(x) > 0$ for all $x$." False: $f(x) = e^{-x}$ is positive but $f'(x) = -e^{-x} < 0$.
- "$\dfrac{d}{dx}\big(f(x) g(x)\big) = f'(x) g'(x)$." False: $f(x) = g(x) = x$ gives $2x$ on the left and 1 on the right (try $x = 1$: $2 \ne 1$).
- "$\displaystyle\int_0^1 f(x) g(x)\,dx = \int_0^1 f(x)\,dx \int_0^1 g(x)\,dx$." False: $f(x) = g(x) = x$ gives $\tfrac13$ on the left and $\tfrac14$ on the right.

These are not trivia. Each row is a mistake that A-level students make in real answers, and the habit of testing a "rule" with one quick counterexample is how you catch it in your own work.

# Counterexamples to converses and to "if and only if"
Many false statements are **converses of true ones**. The converse of "if $A$ then $B$" is "if $B$ then $A$", and the two are logically independent: either can be true while the other is false.

- True: "if $n$ is a multiple of 4 then $n$ is even." Converse: "if $n$ is even then $n$ is a multiple of 4." Counterexample: $n = 2$ (or 6, 10, …).
- True: "if $x = 2$ then $x^2 = 4$." Converse: "if $x^2 = 4$ then $x = 2$." Counterexample: $x = -2$.
- True: "if $f$ is differentiable at $a$ and has a minimum there, then $f'(a) = 0$." Converse: "if $f'(a) = 0$ then $f$ has a minimum at $a$." Counterexample: $f(x) = x^3$ at 0 (or $f(x) = -x^2$, a maximum).
- True: "if $2^n - 1$ is prime then $n$ is prime." Converse: "if $n$ is prime then $2^n - 1$ is prime." Counterexample: $n = 11$, since $2047 = 23 \times 89$.
- True: "if a quadrilateral is a square then its diagonals are equal." Converse: "if a quadrilateral has equal diagonals then it is a square." Counterexample: a rectangle that is not a square, say 1 by 2.

When an exam question gives a true statement and asks about its converse, a counterexample is almost always what is wanted.

**Regions and implications.** Another way to see an implication is as a statement about sets: "if $x$ is in $A$ then $x$ is in $B$" says $A$ is a subset of $B$. A counterexample is a point of $A$ outside $B$. Use the diagram below to locate exactly where the counterexamples to a claim live.

::: viz venn | A is the set of prime numbers and B is the set of odd numbers, inside the universal set of positive integers. The claim is "every prime is odd", that is, A sits inside B. Shade the region where counterexamples to the claim would be, then press Check. Then name the only number that lives there.
A: prime numbers
B: odd numbers
check: A and not B
:::

The region "in A and not in B" contains exactly one positive integer, namely 2. That is a striking fact: the claim "every prime is odd" fails in exactly one place, and one place is enough. By contrast, the region "in B and not in A" (odd numbers that are not prime: 1, 9, 15, 21, …) contains infinitely many numbers, and **none** of them is a counterexample to the claim. They would be counterexamples to the converse, "every odd number is prime".

**"If and only if".** An "if and only if" statement claims both directions, so it is false if either direction fails. Take "$n^2$ is even if and only if $n$ is even". Both directions are true (one by direct proof, one by contrapositive), so there is no counterexample. Now take "$n^2$ is a multiple of 4 if and only if $n$ is a multiple of 4". The direction "if $n$ is a multiple of 4 then $n^2$ is a multiple of 4" is true. The direction "if $n^2$ is a multiple of 4 then $n$ is a multiple of 4" is false, with counterexample $n = 2$. So the "if and only if" statement is false, and the complete answer names the direction that fails: "$n = 2$ has $n^2 = 4$, a multiple of 4, but 2 is not a multiple of 4, so the 'only if' direction fails and the statement is false."

**Necessary and sufficient.** You may see the language of conditions. "$A$ is sufficient for $B$" means $A \Rightarrow B$; "$A$ is necessary for $B$" means $B \Rightarrow A$. To show a condition is **not sufficient**, give a case where it holds and $B$ fails. To show it is **not necessary**, give a case where $B$ holds and the condition fails. "Being even is necessary but not sufficient for being a multiple of 4": 2 is even but not a multiple of 4 (not sufficient), and every multiple of 4 is even (necessary).

# Prove or disprove? Deciding which
Many exam questions do not tell you whether the statement is true. They say "prove or disprove", "determine whether the statement is true, giving a reason", or "a student claims …; comment on the claim". You must decide first, and deciding is where good answers separate from weak ones. Here is a method.

**Step 1: test small and special cases quickly, in rough.** Try the checklist values: 0, 1, $-1$, $\tfrac12$, 2, a prime, a square. Use a table. This takes a minute and either finds a counterexample or builds confidence.

**Step 2: if the cases all work, look for a reason.** Ask why they work. Does a factorisation explain it? Does parity or a remainder argument explain it? A reason that works for the special cases usually becomes the proof.

**Step 3: if the reason seems to need a condition, test where the condition fails.** If your proof would need "$x > 0$" or "$n$ odd", try a value that breaks that condition and still satisfies the hypothesis. That is often where the counterexample hides.

**Step 4: write up one or the other, not both.** Either a proof, or a counterexample with its calculation and a concluding sentence. Never write "it works for $n = 1, 2, 3$, so it is true".

Here is the method applied to three claims.

*Claim 1: "For every integer $n$, $n^2 + n$ is even."* Testing: $n = 0, 1, 2, -1$ give $0, 2, 6, 0$, all even. Reason: $n^2 + n = n(n + 1)$, the product of consecutive integers, one of which is even. So it is true, and that sentence is the proof.

*Claim 2: "For every integer $n$, $n^2 + 1$ is not a multiple of 3."* Testing: $n = 0, 1, 2, 3, 4$ give $1, 2, 5, 10, 17$, none a multiple of 3. Reason: by remainders on division by 3, $n^2$ leaves 0 or 1, so $n^2 + 1$ leaves 1 or 2, never 0. True; the proof is a three-case exhaustion from the previous lesson.

*Claim 3: "For every real $x$, $x^3 \ge x$."* Testing: $x = 2$ gives $8 \ge 2$; $x = 1$ gives equality; $x = \tfrac12$ gives $\tfrac18 < \tfrac12$. False, with counterexample $x = \tfrac12$. (So does $x = -2$: $-8 < -2$.)

**When the statement is true, say so and prove it.** A frequent error in "prove or disprove" questions is to look hard for a counterexample, fail to find one, and then write "I could not find a counterexample, so it is true". That is not a proof. If the statement is true, a general argument is required.

**When a statement is false, consider whether a repair is wanted.** Some questions continue: "state a condition on $x$ under which the statement is true, and prove it". The counterexample tells you what condition to add. In Claim 3, the counterexamples are $0 < x < 1$ and $x < -1$; the repaired statement "for $x \ge 1$, $x^3 \ge x$" is true, because $x^3 - x = x(x - 1)(x + 1)$ and each factor is non-negative when $x \ge 1$.

# Setting out a disproof for full marks
Counterexample questions are usually short, worth 1 to 3 marks, and examiners report the same problem every year: students find a correct counterexample and then fail to say why it is one. The OCR examiners' blog on proof gives a typical case. A candidate disproving "$6n - 1$ is prime for every positive integer $n$" wrote "$n = 6$: $6n - 1 = 35$" and stopped. That is not quite enough: the answer must also say that $35 = 5 \times 7$, so 35 is not prime, so the statement is false.

A full-mark disproof has three parts.

1. **State the value**, and make sure it lies in the collection the statement is about (a positive integer, a prime, a real number greater than 2, and so on). If the statement is an implication, check the value satisfies the hypothesis and say so.
2. **Show the calculation** that the conclusion fails, with enough detail to be checked: the arithmetic, the factorisation, the two sides of the "identity" evaluated separately.
3. **Conclude in words**: "so the statement is false" or "this is a counterexample, so the claim is not true".

Mark schemes for a 2-mark counterexample question typically look like this:

- B1 (or M1): a correct counterexample, with the value chosen and the expression evaluated.
- A1: a clear statement of why it disproves the claim, for example "245 = 5 × 49, which is not prime, so the statement is false".

Here is an annotated full-mark answer.

*Show that the statement "$3^n + 2$ is prime for every positive integer $n$" is false.*

> Take $n = 5$, which is a positive integer.

The value is in the right collection, and the answer says so.

> Then $3^5 + 2 = 243 + 2 = 245 = 5 \times 49$.

The arithmetic is shown, and the factorisation proves the number is composite. Writing "245, not prime" without a factor is weaker: give the factor.

> Since 245 has a factor of 5, it is not prime. So the statement is false, and $n = 5$ is a counterexample.

The concluding sentence ties the calculation to the claim.

**Errors that lose the marks.**

- Giving a value outside the collection: $n = 0$ when the statement is about positive integers, or $x = -1$ when it says $x > 0$.
- Giving a value that does not satisfy the hypothesis of an implication.
- Giving the value without the calculation, or the calculation without the conclusion.
- Giving several "counterexamples" when one is valid and others are not. An examiner may mark the wrong one. Give one, carefully checked.
- Using a calculator value such as "$\sin 30^\circ + \sin 60^\circ \approx 1.37$" when an exact form ($\tfrac12 + \tfrac{\sqrt3}{2}$) is easy. Exact values are clearer and cannot be misread.
- Writing "the statement is false for some values". The answer must name a specific value.

**Algebra as a counterexample.** Sometimes the neatest disproof is a family rather than a single value: "$n^2 + n + 41$ is not prime when $n = 41$, because every term has a factor of 41". That is still a single counterexample, but the reason is visible without arithmetic. Use it when you can; it shows understanding.

# How counterexamples are examined
Disproof by counterexample is in the first-year content of every board and appears across the papers, sometimes on its own and sometimes buried inside a longer question. These are the question types you should recognise.

**Type 1: "Show that this statement is false."** Usually about integers and primes. Method: look for a value that makes the expression factorise; otherwise test from the smallest allowed value upward. Write the value, the calculation and the conclusion.

**Type 2: "Prove or disprove."** Method: the four-step decision method from the earlier section. Test, look for a reason, test where the reason needs a condition, then write up one outcome.

**Type 3: "A student claims … Explain why the student is wrong."** The claim is often a false algebraic rule or a converse. Method: give a counterexample and, if asked, state the correct version. For a false converse, say "the converse of a true statement need not be true" and give the value.

**Type 4: "Explain why the argument is not a proof."** A student checks some cases and declares the result proved. Method: say that checking cases does not cover all values; if possible give a value where the statement fails, which shows the danger concretely.

**Type 5: counterexamples inside other topics.** "Show that $f$ is not one-to-one" (find $x \ne y$ with $f(x) = f(y)$), "show that the function has no inverse", "show that the stationary point is not a maximum", "explain why $\ln(a + b) \ne \ln a + \ln b$". These are counterexample questions in disguise and they appear in functions, calculus and logarithms.

**Type 6: in TMUA and admissions tests.** The TMUA Paper 2 asks which of several values is a counterexample to a statement, or which statements are false. Here the logic section of this lesson matters: the correct option must satisfy the hypothesis and fail the conclusion, and distractors are usually values that fail the hypothesis.

A final point of technique. Read the collection carefully: "positive integers", "integers", "real numbers", "primes greater than 2". Almost every lost mark in this topic comes from a counterexample outside the collection, and almost every clever counterexample comes from a value at the edge of it.

# Worked examples
::: example d1 | A factorial claim
Show that the statement "$n! + 1$ is prime for every positive integer $n$" is false.
--- solution
Take $n = 4$, a positive integer. Then
$$4! + 1 = 24 + 1 = 25 = 5 \times 5.$$
Since 25 has a factor of 5 other than 1 and itself, it is not prime. Hence the statement is false, and $n = 4$ is a counterexample.

**Note.** The values for $n = 1, 2, 3$ are 2, 3 and 7, all prime, so the search from $n = 1$ upward finds the first counterexample at $n = 4$. $n = 5$ also works: $121 = 11^2$.
:::

::: example d2 | Break it, then repair it
(a) Show that "for all real numbers $a$ and $b$, if $a > b$ then $a^2 > b^2$" is false.
(b) Prove that the statement is true if, in addition, $b \ge 0$.
--- solution
(a) Take $a = 1$ and $b = -2$. Then $a > b$, since $1 > -2$, so the hypothesis holds. But $a^2 = 1$ and $b^2 = 4$, so $a^2 < b^2$ and the conclusion fails. Hence the statement is false.

(b) Suppose $a > b \ge 0$. Then $a - b > 0$, and $a + b > 0$ because $a > 0$ and $b \ge 0$. So
$$a^2 - b^2 = (a - b)(a + b) > 0,$$
being a product of two positive numbers. Hence $a^2 > b^2$. $\blacksquare$

**Why the counterexample guided the repair.** The counterexample used a negative $b$ with $|b| > |a|$. The factorisation $(a - b)(a + b)$ shows the problem is the sign of $a + b$, and the condition $b \ge 0$ forces it positive.
:::

::: example d2 | Stationary points and a converse
(a) Disprove: "if $f'(a) = 0$ then $f$ has a maximum or a minimum at $x = a$."
(b) Disprove: "if $f$ has a minimum at $x = a$ then $f'(a) = 0$."
--- solution
(a) Let $f(x) = x^3$ and $a = 0$. Then $f'(x) = 3x^2$, so $f'(0) = 0$ and the hypothesis holds. But $f(x) < 0 = f(0)$ for $x < 0$ and $f(x) > 0 = f(0)$ for $x > 0$, so $f$ takes values both below and above $f(0)$ arbitrarily close to 0. So $x = 0$ is neither a maximum nor a minimum (it is a point of inflection), and the statement is false.

(b) Let $f(x) = |x|$ and $a = 0$. Then $f(x) \ge 0 = f(0)$ for all $x$, so $f$ has a minimum at 0 and the hypothesis holds. But $f$ is not differentiable at 0: the gradient is $-1$ to the left and $+1$ to the right, so $f'(0)$ does not exist and in particular is not 0. Hence the statement is false.

**Comment.** Statement (b) is true for functions that are differentiable at $a$. The counterexample shows the condition "differentiable at $a$" cannot be dropped. In A-level questions about stationary points this is assumed, which is why (a) is the version you are more likely to meet.
:::

::: example d2 | Prove or disprove, two claims about irrational numbers
You may assume that $\sqrt 2$ is irrational. Prove or disprove each statement.
(a) The sum of two irrational numbers is irrational.
(b) If $x$ is irrational then $x + 1$ is irrational.
--- solution
(a) **False.** Take $\sqrt 2$ and $-\sqrt 2$. Both are irrational ($-\sqrt 2$ is irrational, since if $-\sqrt 2 = \tfrac{p}{q}$ then $\sqrt 2 = \tfrac{-p}{q}$ would be rational). Their sum is $0 = \tfrac01$, which is rational. So the statement is false.

(b) **True.** Suppose $x$ is irrational, and suppose for contradiction that $x + 1$ is rational, say $x + 1 = \tfrac{p}{q}$ with $p, q$ integers and $q \ne 0$. Then $x = \tfrac{p}{q} - 1 = \tfrac{p - q}{q}$, which is rational because $p - q$ and $q$ are integers with $q \ne 0$. This contradicts the irrationality of $x$. Hence $x + 1$ is irrational. $\blacksquare$

**Lesson.** Similar-looking statements can have different truth values. Test each one on its own. Part (b) uses proof by contradiction, which is the next lesson.
:::

::: example d3 | Making a polynomial factorise
Show that for each of the following, the claim "$f(n)$ is prime for every positive integer $n$" is false, giving the counterexample with a reason that needs no long arithmetic.
(a) $f(n) = n^2 + n + 17$
(b) $f(n) = n^2 - 79n + 1601$
--- solution
(a) Take $n = 17$. Then $f(17) = 17^2 + 17 + 17 = 17(17 + 1 + 1) = 17 \times 19 = 323$. Since 323 has the factor 17 and $323 > 17$, it is not prime. Hence the claim is false.

(b) Take $n = 1601$. Then $f(1601) = 1601^2 - 79 \times 1601 + 1601 = 1601(1601 - 79 + 1) = 1601 \times 1523$. This is a product of two integers greater than 1, so it is not prime. Hence the claim is false.

**A smaller counterexample to (b).** $f(80) = 6400 - 6320 + 1601 = 1681 = 41^2$. Both answers are valid; the first needs no search.

**Why this works in general.** If $f(n) = n^2 + bn + c$, then $f(c) = c^2 + bc + c = c(c + b + 1)$, which has the factor $c$. As long as $c + b + 1$ is not $\pm 1$ or 0, this is a counterexample. Choosing $n$ to equal the constant term is the quickest route.
:::

::: stretch | A converse of Fermat's little theorem
Fermat's little theorem says: if $p$ is prime, then $2^p - 2$ is a multiple of $p$. (You may quote this.) A student claims the converse: "if $n \ge 2$ and $2^n - 2$ is a multiple of $n$, then $n$ is prime."
(a) Show that $2^{10} - 1$ is a multiple of 341.
(b) Hence show that the student's claim is false.
(c) Explain why checking the claim for every $n$ from 2 to 340 would not have revealed the problem, and state what this tells you about evidence from examples.
--- solution
(a) $2^{10} = 1024$ and $3 \times 341 = 1023$, so $2^{10} - 1 = 1023 = 3 \times 341$, a multiple of 341.

(b) Write $2^{10} = 341k + 1$ with $k = 3$. Then $2^{340} = (2^{10})^{34}$. Expanding $(341k + 1)^{34}$ by the binomial theorem, every term except the last contains a factor of 341, and the last term is 1. So $2^{340} = 341m + 1$ for some integer $m$, hence
$$2^{341} - 2 = 2(2^{340} - 1) = 2 \times 341m,$$
a multiple of 341. So $n = 341$ satisfies the hypothesis. But $341 = 11 \times 31$, so 341 is not prime and the conclusion fails. Hence the claim is false, with counterexample $n = 341$.

(c) 341 is the **smallest** counterexample: for every $n$ from 2 to 340, $2^n - 2$ is a multiple of $n$ only when $n$ is prime. So a check of the first 339 cases would agree with the claim every time. This is the strong law of small numbers again: a long run of agreements is not a proof, and the first counterexample can lie far beyond any reasonable hand search. Composite numbers like 341 are called Fermat pseudoprimes to base 2; the next is 561.
:::

# Common mistakes
- Thinking examples prove a universal statement. They never do, except in a finite exhaustion where the examples are the whole collection.
- Giving a "counterexample" that does not satisfy the hypothesis, such as $n = 9$ for "if $n$ is prime then $n$ is odd".
- Choosing a value outside the collection: $n = 0$ or $n = -1$ when the statement is about positive integers.
- Stopping after the calculation: "$n = 6$ gives 35" without "$35 = 5 \times 7$, not prime, so the statement is false".
- Testing an "identity" at a single value that happens to work, such as $a = b = 2$ for $\ln(a + b) = \ln a + \ln b$, and concluding it is true.
- Confusing "false" with "never true": one counterexample shows there is an exception, not that the statement fails everywhere.
- For an "if and only if", not saying which direction the counterexample breaks.
- In "prove or disprove", writing "I cannot find a counterexample, so it is true" instead of a proof.
- Giving several candidate counterexamples, some wrong; examiners may mark the wrong one.

# Exam technique
- Underline the collection the statement is about before choosing a value.
- For implications, write "the hypothesis holds because … but the conclusion fails because …".
- For "always prime" claims, try making the expression factorise (set $n$ equal to the constant term) before trial and error.
- For identities, evaluate the two sides **separately** and show they differ; use exact values.
- If your first test of an identity agrees, try a second, less special value before believing it.
- End with a sentence: "so the statement is false". It is often the second mark.
- In "prove or disprove", decide in rough with a quick table, then write up only one outcome.
- Keep counterexamples simple: $-1$, 0, $\tfrac12$, 2 and the first failing integer are easier to check than large or messy values.

# Board notes
- **AQA 7357**: Section A (Proof), A1: "disproof by counter example" sits alongside proof by deduction and exhaustion in the AS (first-year) content. AQA papers often phrase it as "Prove or disprove" or ask you to explain why a student's claim is wrong.
- **Edexcel 9MA0**: Topic 1 (Proof), 1.1: "disproof by counter example" is listed with deduction, exhaustion and contradiction. Edexcel commonly sets short "show that the statement is false" questions, typically 2 marks, on integer and prime properties.
- **OCR H240**: Section 1.01 (Proof) includes disproof by counterexample. OCR examiners have stressed that candidates must state explicitly how the counterexample disproves the claim (for example by giving the factorisation), not just give the value.
- All three boards test counterexamples across later topics too: functions that are not one-to-one, stationary points that are not turning points, and false rules for logarithms and trigonometry.
- **TMUA Paper 2** asks which value is a counterexample to a given statement in multiple-choice form. The usual distractors are values that fail the hypothesis.

# Connections
- Proof by deduction and exhaustion: the methods you use when a "prove or disprove" statement turns out to be true.
- Proof by contradiction: assuming a statement is false and reaching an impossibility; the next lesson.
- If A then B, Converse and Contrapositive (TMUA logic lessons): the precise meaning of hypothesis, conclusion and negation behind every counterexample.
- Functions: a counterexample to one-to-one is a pair $x \ne y$ with $f(x) = f(y)$, and it shows a function has no inverse.
- Differentiation: stationary points of inflection such as $x^3$ at 0 are the standard counterexamples to "$f'(a) = 0$ means a turning point".
- Number theory and computing: Fermat numbers, Mersenne numbers and pseudoprimes; in programming, a counterexample is a failing test case, and testing can show the presence of bugs but never their absence.

# Summary
- A universal statement ("for all …") is disproved by one counterexample and never proved by examples.
- The negation of "for all $x$, $P(x)$" is "there exists $x$ with $P(x)$ false"; a counterexample to "if $A$ then $B$" must satisfy $A$ and fail $B$.
- An "if and only if" statement fails if either direction fails; say which one.
- Hunt systematically: 0, 1, negatives, numbers between 0 and 1, irrationals, the prime 2, boundary values, and values that make the expression factorise.
- Classic counterexamples: $41^2 + 41 + 41 = 41 \times 43$, $2^{32} + 1 = 641 \times 6700417$, $2^{11} - 1 = 23 \times 89$, six points on a circle give 31 regions, $x^3$ at 0.
- An identity must hold for every value; a single agreement proves nothing and a single disagreement disproves it.
- A full-mark disproof gives the value (in the right collection), the checked calculation, and a sentence saying why the statement is therefore false.

# Sources
- AQA, A-level Mathematics specification 7357, Section A: Proof (A1).
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 1: Proof (1.1).
- OCR, A-level Mathematics A specification H240, Section 1.01: Proof.
- OCR, "A Level Maths: what examiners want to see for proof" (OCR maths blog), on stating explicitly how a counterexample disproves a claim.
- TLMaths, A-level Maths, AS Pure section A (Proof): disproof by counterexample videos and worksheets.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2 (quantifiers and negation) and Chapter 9 (Disproof).
- Richard K. Guy, "The Strong Law of Small Numbers", *The American Mathematical Monthly* 95 (1988), for the circle-regions and prime-pattern examples.

# Retrieval
Q: How many counterexamples are needed to disprove a "for all" statement?
A: One, provided it lies in the collection the statement is about and makes the statement fail.
Q: What must a counterexample to "if A then B" satisfy?
A: A must be true and B must be false for that value.
Q: Is n = 9 a counterexample to "if n is prime then n is odd"? Why?
A: No. 9 is not prime, so it does not satisfy the hypothesis. The only counterexample is n = 2.
Q: What is the negation of "for all x, P(x)"?
A: There exists an x for which P(x) is false.
Q: Give the smallest non-negative n for which n² + n + 41 is not prime.
A: n = 40, since 1600 + 40 + 41 = 1681 = 41².
Q: Factorise the fifth Fermat number 2³² + 1.
A: 641 × 6700417 (Euler, 1732).
Q: What is a counterexample to "if p is prime then 2^p − 1 is prime"?
A: p = 11: 2¹¹ − 1 = 2047 = 23 × 89.
Q: How many regions do chords between 6 points on a circle make (no three chords concurrent)?
A: 31, not 32. The formula is C(n,4) + C(n,2) + 1.
Q: Give a counterexample to "if f′(a) = 0 then f has a maximum or minimum at a".
A: f(x) = x³ at a = 0: a stationary point of inflection.
Q: How do you disprove an "if and only if" statement?
A: Break either direction: a value with A true and B false, or with B true and A false, and say which direction fails.
Q: What are the three parts of a full-mark disproof?
A: The value (in the right collection), the calculation showing the conclusion fails, and a sentence saying the statement is therefore false.
Q: Why can testing ln(a + b) = ln a + ln b at a = b = 2 mislead?
A: 2 + 2 = 2 × 2, so both sides equal ln 4. One agreeing value proves nothing; test a less special value such as a = b = 1.

# Questions
::: q mcq d1 id=dce-01 sec=1
Which statement about proving and disproving "for all positive integers $n$, $P(n)$" is correct?
- [ ] Checking $P(n)$ for $n = 1$ to $1000$ proves it.
- [ ] One counterexample is not enough; you need several to be sure.
- [x] One positive integer $n$ for which $P(n)$ is false disproves it.
- [ ] A counterexample with $n = -3$ is acceptable if $P(-3)$ is false.
- [ ] It can only be disproved by proof by contradiction.
--- explanation
A universal statement is broken by a single failure in its collection. Examples, however many, do not prove it; $n = -3$ is outside the collection of positive integers; and contradiction is not required.
:::

::: q mcq d2 id=dce-02 sec=1
Which of these statements could be **proved** by giving a single example?
- [ ] Every prime greater than 2 is odd.
- [x] There is a prime between 90 and 100.
- [ ] No square number ends in the digit 7.
- [ ] For all real $x$, $x^2 + 1 > 0$.
- [ ] Every multiple of 6 is a multiple of 3.
--- explanation
"There is a prime between 90 and 100" is an existence statement, proved by the example 97. The others are universal statements, which need general proofs.
:::

::: q mcq d2 id=dce-03 sec=2
Which value is a counterexample to "if $n$ is a multiple of 6 then $n$ is a multiple of 12"?
- [ ] $n = 24$
- [ ] $n = 8$
- [x] $n = 18$
- [ ] $n = 4$
- [ ] $n = 36$
--- explanation
18 is a multiple of 6 (hypothesis true) and not a multiple of 12 (conclusion false). 24 and 36 make both parts true; 8 and 4 are not multiples of 6, so they do not test the statement.
:::

::: q mcq d2 id=dce-04 sec=2
What is the negation of "for every integer $n$, there is an integer $m$ with $m > n^2$"?
- [ ] For every integer $n$, there is no integer $m$ with $m > n^2$.
- [x] There is an integer $n$ such that every integer $m$ satisfies $m \le n^2$.
- [ ] There is an integer $n$ and an integer $m$ with $m \le n^2$.
- [ ] For every integer $n$ and every integer $m$, $m \le n^2$.
- [ ] There is an integer $m$ with $m > n^2$ for every $n$.
--- explanation
"For all $n$" becomes "there exists $n$", and "there exists $m$ with $m > n^2$" becomes "for all $m$, $m \le n^2$". The third option is too weak: one small $m$ always exists and says nothing.
:::

::: q mcq d2 id=dce-05 sec=3
Which is a counterexample to "for all real $x$, if $x^2 > 1$ then $x > 1$"?
- [ ] $x = 2$
- [ ] $x = 0.5$
- [x] $x = -2$
- [ ] $x = 1$
- [ ] $x = -0.5$
--- explanation
$(-2)^2 = 4 > 1$ (hypothesis true) but $-2 \not> 1$. The values 0.5, 1 and $-0.5$ fail the hypothesis, and 2 satisfies both parts.
:::

::: q mcq d2 id=dce-06 sec=3
A student wants a counterexample to "for all real $x$ and $y$, if $x < y$ then $\dfrac1x > \dfrac1y$". Which pair works?
- [ ] $x = 1$, $y = 2$
- [ ] $x = -2$, $y = -1$
- [x] $x = -1$, $y = 1$
- [ ] $x = 2$, $y = 3$
- [ ] $x = 0.5$, $y = 4$
--- explanation
$-1 < 1$, but $\tfrac{1}{-1} = -1$ is not greater than $\tfrac11 = 1$. When $x$ and $y$ have the same sign, as in every other option, the statement holds: for example $-\tfrac12 > -1$.
:::

::: q mcq d2 id=dce-07 sec=4
The polynomial $n^2 - n + 11$ is prime for $n = 1, 2, \ldots, 10$. Which value of $n$ gives a counterexample with no long arithmetic?
- [ ] $n = 12$, because 12 is even
- [x] $n = 11$, because the value is $11^2$
- [ ] $n = 0$, because 11 is prime
- [ ] There is none: it is always prime.
- [ ] $n = 13$, because 13 is prime
--- explanation
$11^2 - 11 + 11 = 121 = 11^2$. At $n = 0$ the value is 11, which is prime; $n = 12$ gives 143 = 11 × 13, a counterexample too, but evenness of 12 is not the reason.
:::

::: q mcq d2 id=dce-08 sec=5
Which pair of values shows that $\ln(a + b) = \ln a + \ln b$ is **not** an identity?
- [ ] $a = 2$, $b = 2$
- [x] $a = 1$, $b = 1$
- [ ] $a = 3$, $b = 1.5$
- [ ] $a = 1.5$, $b = 3$
- [ ] Any positive pair, because the two sides are never equal
--- explanation
At $a = b = 1$: $\ln 2 \approx 0.693$ but $\ln 1 + \ln 1 = 0$. The other specific pairs satisfy $a + b = ab$ ($4 = 4$, $4.5 = 4.5$), so both sides agree there. The last option is false for the same reason.
:::

::: q mcq d2 id=dce-09 sec=5
Which function is a counterexample to "if $f''(a) = 0$ then $f$ has a point of inflection at $x = a$"?
- [ ] $f(x) = x^3$ at $a = 0$
- [x] $f(x) = x^4$ at $a = 0$
- [ ] $f(x) = x^2$ at $a = 0$
- [ ] $f(x) = \sin x$ at $a = 0$
- [ ] $f(x) = e^x$ at $a = 0$
--- explanation
$x^4$ has $f''(0) = 0$ but a minimum at 0. $x^3$ and $\sin x$ do have inflections at 0, so they satisfy the statement; $x^2$ and $e^x$ have $f''(0) = 2$ and $1$, so they fail the hypothesis.
:::

::: q mcq d2 id=dce-10 sec=5
Which pair shows that $f(x) = x^2 - 4x$ is not one-to-one?
- [ ] $x = 1$ and $x = 2$
- [x] $x = 0$ and $x = 4$
- [ ] $x = 2$ and $x = 2$
- [ ] $x = -1$ and $x = 1$
- [ ] $x = 0$ and $x = -4$
--- explanation
$f(0) = 0$ and $f(4) = 16 - 16 = 0$, with $0 \ne 4$. The pair must be different inputs with equal outputs: $f(1) = -3 \ne f(2) = -4$; $f(-1) = 5 \ne f(1) = -3$; $f(-4) = 32 \ne 0$.
:::

::: q mcq d2 id=dce-11 sec=6
The statement "if $n$ is a multiple of 10 then $n$ is a multiple of 5" is true. Which value disproves its converse?
- [ ] $n = 20$
- [x] $n = 15$
- [ ] $n = 4$
- [ ] $n = 10$
- [ ] The converse is also true.
--- explanation
The converse is "if $n$ is a multiple of 5 then $n$ is a multiple of 10". 15 is a multiple of 5 but not of 10. 20 and 10 satisfy both; 4 fails the converse's hypothesis.
:::

::: q mcq d3 id=dce-12 sec=6
Consider "$n^2$ is a multiple of 9 if and only if $n$ is a multiple of 3", for integers $n$. Which is correct?
- [ ] It is false: $n = 3$ is a counterexample.
- [ ] It is false: $n = 6$ shows the "if" direction fails.
- [x] It is true: neither direction has a counterexample.
- [ ] It is false: $n = 9$ shows the "only if" direction fails.
- [ ] It cannot be decided without a calculator.
--- explanation
If $n = 3k$ then $n^2 = 9k^2$. Conversely, if $n$ is not a multiple of 3 then $n^2$ leaves remainder 1 on division by 3, so is not a multiple of 3, let alone 9. Both directions hold. The listed values all satisfy both sides ($36 = 9 \times 4$, $81 = 9 \times 9$).
:::

::: q mcq d2 id=dce-13 sec=7
"For every real $x$, $x^4 \ge x^2$." Prove or disprove: which response is best?
- [ ] Prove it: $x^4 = (x^2)^2$ and a square is non-negative.
- [x] Disprove it with $x = \tfrac12$: $\tfrac{1}{16} < \tfrac14$.
- [ ] Prove it by checking $x = 0, 1, 2, -1, -2$.
- [ ] Disprove it with $x = -2$: $16 < 4$.
- [ ] Disprove it with $x = 0$: $0 < 0$.
--- explanation
Between 0 and 1, raising to a higher power makes numbers smaller, so $x = \tfrac12$ works. The first option proves only $x^4 \ge 0$. At $x = -2$, $16 > 4$; at $x = 0$, both sides are 0, so $0 \ge 0$ holds.
:::

::: q mcq d3 id=dce-14 sec=7
"For every integer $n$, $n^3 - n$ is a multiple of 3." Prove or disprove. Which is correct?
- [ ] False: $n = 2$ gives 6, which is not a multiple of 3.
- [ ] False: $n = 0$ gives 0, which is not a multiple of 3.
- [x] True: $n^3 - n = (n - 1)n(n + 1)$, a product of three consecutive integers, one of which is a multiple of 3.
- [ ] True: it holds for $n = 1, 2, 3$.
- [ ] False: $n = -1$ gives a negative number.
--- explanation
6 and 0 are multiples of 3, and $n = -1$ gives 0. Checking three cases is not a proof; the factorisation is.
:::

::: q mcq d2 id=dce-15 sec=8
A student is asked to show that "$6n + 1$ is prime for all positive integers $n$" is false. Which answer earns full marks?
- [ ] "$n = 4$ gives 25."
- [ ] "It is false for some values of $n$."
- [x] "$n = 4$ gives $6 \times 4 + 1 = 25 = 5 \times 5$, which is not prime, so the statement is false."
- [ ] "$n = 0$ gives 1, which is not prime, so the statement is false."
- [ ] "$n = 5$ gives 31, so the statement is false."
--- explanation
Full marks need the value, the calculation with the factor, and the conclusion. The first lacks the reason; $n = 0$ is not a positive integer; 31 is prime, so $n = 5$ is not a counterexample.
:::

::: q mcq d2 id=dce-16 sec=9
"Explain why $f(x) = x^2 + 2x$, for all real $x$, has no inverse function." Which answer is a counterexample argument?
- [ ] Because $f$ is a quadratic.
- [x] $f(0) = 0$ and $f(-2) = 4 - 4 = 0$, so two different inputs give the same output; $f$ is not one-to-one.
- [ ] Because $f(1) = 3$.
- [ ] Because $f$ has a minimum at $x = -1$, so $f$ is continuous.
- [ ] Because $f(x) > 0$ for all $x$.
--- explanation
A function has an inverse only if it is one-to-one, and the pair $0, -2$ breaks that. "It is a quadratic" is a description, not a reason; the last option is false ($f(-1) = -1$).
:::

::: q numeric d1 id=dce-17 sec=4 kind=detail answer=40 tol=0
What is the smallest non-negative integer $n$ for which $n^2 + n + 41$ is **not** prime?
--- explanation
$40^2 + 40 + 41 = 1681 = 41^2$. All values from $n = 0$ to $39$ are prime.
:::

::: q numeric d2 id=dce-18 sec=4 kind=detail answer=641 tol=0
Euler showed that $2^{32} + 1$ is not prime. What is its smallest prime factor?
--- explanation
$2^{32} + 1 = 4294967297 = 641 \times 6700417$.
:::

::: q numeric d2 id=dce-19 sec=4 kind=detail answer=31 tol=0
Six points are placed on a circle and every pair is joined by a chord, with no three chords meeting at a point. How many regions is the circle divided into?
--- explanation
$\binom64 + \binom62 + 1 = 15 + 15 + 1 = 31$, breaking the doubling pattern 1, 2, 4, 8, 16.
:::

::: q numeric d2 id=dce-20 sec=8 kind=detail answer=5 tol=0
What is the smallest positive integer $n$ for which $3^n + 2$ is not prime?
--- explanation
$n = 1, 2, 3, 4$ give 5, 11, 29, 83, all prime; $n = 5$ gives $245 = 5 \times 7^2$.
:::

::: q mcq d2 id=dce-21 sec=4 kind=detail
Which prime $p$ is the smallest for which $2^p - 1$ is **not** prime?
- [ ] $p = 7$
- [ ] $p = 13$
- [x] $p = 11$
- [ ] $p = 5$
- [ ] $p = 2$
--- explanation
$2^2 - 1 = 3$, $2^3 - 1 = 7$, $2^5 - 1 = 31$, $2^7 - 1 = 127$ are prime, but $2^{11} - 1 = 2047 = 23 \times 89$. ($2^{13} - 1 = 8191$ is prime.)
:::

::: q mcq d2 id=dce-22 sec=3 kind=detail
In the hunting checklist, why are numbers between 0 and 1 a good place to look for counterexamples?
- [ ] They are all irrational.
- [x] Squaring and higher powers make them smaller, and reciprocals make them larger, which reverses common intuitions.
- [ ] They are negative.
- [ ] Division by them is undefined.
- [ ] Their logarithms are positive.
--- explanation
For $0 < x < 1$, $x^2 < x$ and $\tfrac1x > 1$. They are not all irrational, they are positive, division by them is fine, and their logarithms are negative.
:::

::: q mcq d2 id=dce-23 sec=2 kind=detail
To disprove a statement of the form "for all $x$, $P(x)$ or $Q(x)$", what must a single counterexample $x$ do?
- [ ] Make $P(x)$ false.
- [ ] Make $Q(x)$ false.
- [x] Make both $P(x)$ and $Q(x)$ false.
- [ ] Make exactly one of them false.
- [ ] Make both true.
--- explanation
By De Morgan's law, "not ($P$ or $Q$)" is "not $P$ and not $Q$". An "or" statement survives if either part holds.
:::

::: q mcq d3 id=dce-24 sec=5 kind=detail
Which is a counterexample to "if $f$ has a minimum at $x = a$ then $f'(a) = 0$", and why?
- [ ] $f(x) = x^2$ at 0, because $f'(0) = 0$
- [ ] $f(x) = x^3$ at 0, because it is an inflection
- [x] $f(x) = |x|$ at 0, because it has a minimum there but $f'(0)$ does not exist
- [ ] $f(x) = -x^2$ at 0, because it is a maximum
- [ ] $f(x) = e^x$ at 0, because $f'(0) = 1$
--- explanation
The counterexample must have a minimum (hypothesis) without $f'(a) = 0$. $x^2$ satisfies both; $x^3$, $-x^2$ and $e^x$ have no minimum at 0, so they fail the hypothesis.
:::

::: q written d2 id=dce-25 sec=8 marks=2
Show that the statement "$n^2 + 3n + 1$ is prime for every positive integer $n$" is false.
--- markscheme
- B1 Chooses a positive integer that works and evaluates the expression correctly, for example $n = 6$: $36 + 18 + 1 = 55$ (values $n = 1$ to 5 give primes, so they earn nothing).
- A1 Gives a factor ($55 = 5 \times 11$), so 55 is not prime, and states that the statement is false.
--- model
Take $n = 6$, a positive integer. Then $n^2 + 3n + 1 = 36 + 18 + 1 = 55 = 5 \times 11$, which is not prime. Hence the statement is false.
--- explanation
$n = 1$ to 5 give 5, 11, 19, 29, 41, all prime, so $n = 6$ is the first counterexample. The next is $n = 11$: $155 = 5 \times 31$ (the values for $n = 7$ to 10, namely 71, 89, 109 and 131, are all prime). A search shows why the factorising trick is not always available: here the constant term is 1, so setting $n$ equal to it gives nothing.
:::

::: q written d2 id=dce-26 sec=6 marks=3
(a) Prove that if $n$ is a multiple of 6 then $n^2$ is a multiple of 12.
(b) Show that the converse, "if $n^2$ is a multiple of 12 then $n$ is a multiple of 6", is true or false, justifying your answer.
--- markscheme
- B1 (a) Writes $n = 6k$ and $n^2 = 36k^2 = 12(3k^2)$, with conclusion.
- M1 (b) Considers whether $n^2 = 12m$ forces $n$ to be a multiple of 6, for example by testing $n = 6$, $12$, or by factorising: $12 \mid n^2$ means $4 \mid n^2$ and $3 \mid n^2$.
- A1 (b) Correct conclusion with reason: $3 \mid n^2 \Rightarrow 3 \mid n$, and $4 \mid n^2 \Rightarrow 2 \mid n$ (since an odd $n$ has odd $n^2$), so $6 \mid n$; the converse is **true**.
--- model
(a) Let $n = 6k$ with $k$ an integer. Then $n^2 = 36k^2 = 12(3k^2)$, and $3k^2$ is an integer, so $n^2$ is a multiple of 12. $\blacksquare$

(b) Suppose $n^2$ is a multiple of 12. Then $n^2$ is even, so $n$ is even (if $n$ were odd, $n^2$ would be odd). Also $n^2$ is a multiple of 3, so $n$ is a multiple of 3 (if $n$ leaves remainder 1 or 2 on division by 3, $n^2$ leaves remainder 1). So $n$ is a multiple of 2 and of 3, which are coprime, hence of 6. The converse is true.
--- explanation
This question tests the decision step: not every converse is false. Testing $n^2 = 36, 144$ suggests truth, and the reason is the two divisibility lemmas. Compare "if $n^2$ is a multiple of 4 then $n$ is a multiple of 4", which is false ($n = 2$).
:::

::: q written d3 id=dce-27 sec=7 marks=5
For each statement, prove it or give a counterexample.
(a) For all real $x$, $x^2 - 5x + 7 > 0$.
(b) For all real $x$, $x^2 - 5x + 6 > 0$.
(c) For all positive integers $n$, $n^2 + n + 1$ is odd.
--- markscheme
- M1 (a) Completes the square: $(x - \tfrac52)^2 + \tfrac34$.
- A1 (a) States $(x - \tfrac52)^2 \ge 0$, so the expression is at least $\tfrac34 > 0$; true.
- B1 (b) Counterexample, for example $x = 2.5$: $6.25 - 12.5 + 6 = -0.25 < 0$ (or $x = 2$ or $x = 3$ giving 0, which is not $> 0$); false.
- M1 (c) Uses $n^2 + n = n(n + 1)$, a product of consecutive integers, so even (or cases by parity).
- A1 (c) Concludes $n^2 + n + 1$ is even plus 1, so odd; true.
--- model
(a) $x^2 - 5x + 7 = (x - \tfrac52)^2 - \tfrac{25}{4} + 7 = (x - \tfrac52)^2 + \tfrac34$. Since $(x - \tfrac52)^2 \ge 0$ for all real $x$, the expression is at least $\tfrac34$, so it is positive for all real $x$. True.

(b) Take $x = 2$: $4 - 10 + 6 = 0$, which is not greater than 0. So the statement is false.

(c) $n^2 + n + 1 = n(n + 1) + 1$. Since $n$ and $n + 1$ are consecutive integers, one of them is even, so $n(n + 1)$ is even, and $n(n+1) + 1$ is odd. True for every positive integer $n$. $\blacksquare$
--- explanation
In (b), $x^2 - 5x + 6 = (x - 2)(x - 3)$, which is negative for $2 < x < 3$ and zero at the roots. A boundary value (a root) gives the neatest counterexample to a strict inequality.
:::
