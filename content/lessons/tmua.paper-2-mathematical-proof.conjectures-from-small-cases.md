---
id: tmua.paper-2-mathematical-proof.conjectures-from-small-cases
title: Conjectures from small cases
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Generate small cases of a problem systematically, record them in a table that reveals structure, and turn the table into a precise conjecture.
- Recognise the common shapes a pattern takes (polynomial, exponential, periodic, recursive) and use finite differences, ratios, cycles and recurrences to identify each one.
- Explain why a finite list of cases can never prove a statement about infinitely many cases, and recall famous patterns that hold for many cases and then fail.
- Justify a conjecture with a genuine proof: an algebraic identity, a factorisation, a counting argument, a recurrence argument or a cycle argument.
- Answer the TMUA Paper 2 question types built on Prf3 quickly and reliably, including "which formula fits", "what is the last digit" and "which conjecture is true".

# Prerequisites
- Disproof by counterexample, and the difference between evidence and proof.
- Direct deductive proof and proof by cases (especially cases by remainder).
- Algebraic fluency: expanding, factorising, and working with $n$, $n+1$, $n+2$ as consecutive integers.
- Basic number facts: primes, divisibility, last digits and remainders.

# Why conjecturing matters and where it is examined
Every theorem you have ever been taught began life as a guess. Somebody computed a few examples, noticed something, wrote it down as a precise claim, tested it further, and only then tried to prove it. That guess, stated precisely but not yet proved, is a **conjecture**. Mathematicians spend far more of their time conjecturing than proving, because you cannot prove a statement until you know what statement to prove.

The TMUA content specification makes this an explicit skill. Under *Mathematical proof*, item **Prf3** reads: *"Make conjectures based on small cases, and then justify these conjectures."* Notice the two halves. The first half is creative: look at small cases and see a pattern. The second half is rigorous: justify it. A student who only does the first half has a hunch; a student who only does the second half needs someone else to hand them the statement. The TMUA wants both, and it often tests them in the same question: you compute small cases to work out what the answer must be, then you reason about why, so that you can be confident before committing to an option.

You will also meet this skill far beyond the TMUA. In the Cambridge Computer Science course, analysing the running time of an algorithm often starts with computing the cost for inputs of size 1, 2, 3, 4, guessing a formula, and then proving it (usually by induction, which you will learn at university or in A level Further Mathematics). In programming, testing small inputs and conjecturing a general behaviour is exactly how you find bugs and invariants. And in olympiad problems, "try small cases" is the single most useful piece of advice there is.

Three famous conjectures show the range of the idea:

- **Goldbach's conjecture** (1742): every even integer greater than 2 is the sum of two primes. It has been checked by computer for all even numbers up to $4 \times 10^{18}$ and is still unproved. Small cases: $4 = 2+2$, $6 = 3+3$, $8 = 3+5$, $10 = 3+7 = 5+5$.
- **The four colour conjecture** (1852): any map can be coloured with four colours so that neighbouring regions differ. It became the Four Colour *Theorem* in 1976.
- **Fermat's conjecture** that $2^{2^n} + 1$ is always prime: true for $n = 0, 1, 2, 3, 4$ (giving 3, 5, 17, 257, 65537) and false for $n = 5$, as Euler showed in 1732.

The first is still a conjecture, the second became a theorem, and the third turned out to be false. That is the honest status of any pattern spotted from small cases: it might be any of the three until someone does the work.

Pause and predict: the sums $1$, $1 + 3$, $1 + 3 + 5$, $1 + 3 + 5 + 7$ are $1, 4, 9, 16$. What do you conjecture about the sum of the first $n$ odd numbers? Will you believe it more after checking $n = 5$? After $n = 100$? Is checking ever enough?

# The conjecture cycle
Good conjecturing is not a flash of inspiration. It is a process with five stages, and naming them helps you do each one deliberately.

1. **Compute.** Work out the first few cases exactly. Start as small as the problem allows ($n = 0$ or $n = 1$), because the smallest cases are the quickest and often the most revealing.
2. **Tabulate.** Put the results in a table with $n$ in one column and the value in another. Add columns for anything that might help: differences, ratios, factorisations, remainders.
3. **Conjecture.** State a precise claim. "It seems to grow" is not a conjecture. "For every positive integer $n$, the sum of the first $n$ odd numbers is $n^2$" is.
4. **Test.** Check the conjecture on a case you did *not* use to make it. A formula built to fit $n = 1, 2, 3, 4$ will fit those four by construction; only $n = 5$ or $n = 10$ is a real test. Also try to break it: look for the case most likely to fail.
5. **Prove (or disprove).** Find a reason. If the conjecture survives testing but you cannot find a reason, you do not yet know it is true. If testing breaks it, you have a counterexample, which settles the matter at once.

Let us run the cycle on the prediction from the last section.

**Compute and tabulate.**

| $n$ | sum of first $n$ odd numbers |
|---|---|
| 1 | 1 |
| 2 | 1 + 3 = 4 |
| 3 | 4 + 5 = 9 |
| 4 | 9 + 7 = 16 |
| 5 | 16 + 9 = 25 |
| 6 | 25 + 11 = 36 |

**Conjecture.** For every positive integer $n$, $1 + 3 + 5 + \dots + (2n - 1) = n^2$.

**Test.** For $n = 6$ we get 36, which is $6^2$, and we did not use $n = 6$ to form the guess if we stopped at $n = 5$.

**Prove.** Here are two proofs, one algebraic and one visual, because seeing why a pattern holds in two different ways is how understanding becomes secure.

*Algebraic proof.* Pair the terms from the outside in, in the style of the young Gauss. Write the sum $S$ forwards and backwards:
$$S = 1 + 3 + \dots + (2n-3) + (2n-1),$$
$$S = (2n-1) + (2n-3) + \dots + 3 + 1.$$
Adding term by term, each of the $n$ columns sums to $2n$. So $2S = n \times 2n = 2n^2$, and $S = n^2$. Every step holds for every $n$, so this is a proof, not a check.

*Visual proof.* Build a square of dots. A $1 \times 1$ square has 1 dot. To grow a $k \times k$ square into a $(k+1) \times (k+1)$ square you add an L-shaped border of $k + (k+1) = 2k + 1$ dots, which is the next odd number. So the odd numbers are exactly the layers of a growing square, and $n$ layers make an $n \times n$ square.

::: viz svg | Count the dots in each coloured L-shape: 1, 3, 5, 7. Each new L turns a k by k square into a (k + 1) by (k + 1) square, which is why the sum of the first n odd numbers is n squared.
<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
<g fill="currentColor">
<circle cx="30" cy="190" r="9"/>
</g>
<g fill="currentColor" fill-opacity="0.75">
<circle cx="80" cy="190" r="9"/><circle cx="80" cy="140" r="9"/><circle cx="30" cy="140" r="9"/>
</g>
<g fill="currentColor" fill-opacity="0.5">
<circle cx="130" cy="190" r="9"/><circle cx="130" cy="140" r="9"/><circle cx="130" cy="90" r="9"/><circle cx="80" cy="90" r="9"/><circle cx="30" cy="90" r="9"/>
</g>
<g fill="currentColor" fill-opacity="0.28">
<circle cx="180" cy="190" r="9"/><circle cx="180" cy="140" r="9"/><circle cx="180" cy="90" r="9"/><circle cx="180" cy="40" r="9"/><circle cx="130" cy="40" r="9"/><circle cx="80" cy="40" r="9"/><circle cx="30" cy="40" r="9"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3">
<path d="M15 175 H45 V205 H15 Z"/>
<path d="M15 125 H95 V205 H65 V155 H15 Z"/>
<path d="M15 75 H145 V205 H115 V105 H15 Z"/>
<path d="M15 25 H195 V205 H165 V55 H15 Z"/>
</g>
<g fill="currentColor">
<text x="200" y="20">7</text><text x="150" y="70">5</text><text x="100" y="120">3</text><text x="50" y="170">1</text>
</g>
</svg>
:::

The two proofs explain the same fact from different directions. The algebra shows that the average odd number in the list is $n$, and there are $n$ of them. The picture shows that adding the next odd number is the same as completing the next square. Either one would earn full marks; having both means you will never forget the result.

Pause and predict: compute $1^3$, $1^3 + 2^3$, $1^3 + 2^3 + 3^3$ and $1^3 + 2^3 + 3^3 + 4^3$. You should get $1, 9, 36, 100$. What kind of numbers are these? (All are perfect squares: $1^2, 3^2, 6^2, 10^2$, and $1, 3, 6, 10$ are the triangular numbers $1$, $1+2$, $1+2+3$, $1+2+3+4$. The conjecture is $1^3 + \dots + n^3 = (1 + 2 + \dots + n)^2$. It is true, and a classic.)

# Organising small cases so the pattern shows
The quality of a conjecture depends almost entirely on how well you organise the small cases. Five habits make the difference.

**Habit 1: be systematic.** Take $n = 1, 2, 3, \dots$ in order, and do not skip. A missing value hides the pattern, and an out-of-order list makes differences meaningless. When the cases are objects rather than numbers (arrangements, paths, strings), list them in a fixed order, such as alphabetical or by size, so that you know you have them all.

**Habit 2: keep raw forms as well as final values.** If you are computing $n^3 - n$, record not only $0, 6, 24, 60, 120, 210$ but also $1 \times 2 \times 3 = 6$, $2 \times 3 \times 4 = 24$. The unsimplified form often *is* the pattern. Here it shows at once that $n^3 - n = (n-1)n(n+1)$, a product of three consecutive integers.

**Habit 3: factorise the values.** Prime factorisations reveal divisibility patterns. The values of $n^3 - n$ for $n = 2$ to $6$ are $6, 24, 60, 120, 210$, which factorise as $2 \cdot 3$, $2^3 \cdot 3$, $2^2 \cdot 3 \cdot 5$, $2^3 \cdot 3 \cdot 5$, $2 \cdot 3 \cdot 5 \cdot 7$. Every one contains $2 \cdot 3$. The highest common factor of the five values is exactly 6, which suggests the conjecture "6 divides $n^3 - n$ for every integer $n$" and also suggests that 6 is the best possible such number.

**Habit 4: include the boundary cases.** Try $n = 0$, $n = 1$, negative values if allowed, and the smallest object of the right kind. Boundary cases catch formulas that are almost right: a formula that gives the right answer for $n \ge 2$ but not $n = 1$ is a different claim from one that works for all $n \ge 1$.

**Habit 5: look at the problem, not just the numbers.** Small cases give you the *structure* of the problem as well as its values. When you draw the regions or list the arrangements for $n = 3$, you often see how the $n = 4$ case is built from it, and that is usually where the proof lives.

Here is a counting example run through these habits. How many diagonals does a convex polygon with $n$ sides have?

| $n$ (sides) | shape | diagonals |
|---|---|---|
| 3 | triangle | 0 |
| 4 | quadrilateral | 2 |
| 5 | pentagon | 5 |
| 6 | hexagon | 9 |
| 7 | heptagon | 14 |

The differences are $2, 3, 4, 5$, so the values grow quadratically (the next section explains why that follows). But looking at the *problem* gives a faster route and a proof at the same time. From each of the $n$ vertices you can draw a diagonal to every other vertex except itself and its two neighbours, so $n - 3$ diagonals start at each vertex. That counts $n(n-3)$ diagonal ends, and each diagonal has two ends, so there are
$$\frac{n(n-3)}{2}$$
diagonals. Check: $n = 7$ gives $7 \times 4 / 2 = 14$. The table suggested the shape, and the structure of the problem supplied both the formula and its justification.

# Finite differences and polynomial patterns
The most common TMUA pattern is a sequence given by a polynomial in $n$. The tool for spotting one is the **difference table**.

Given a sequence $u_1, u_2, u_3, \dots$, its **first differences** are $u_2 - u_1$, $u_3 - u_2$, and so on. The differences of those are the **second differences**, and so on. The key facts are:

- A sequence has constant first differences exactly when it is **linear**: $u_n = an + b$, and then the constant difference is $a$.
- A sequence has constant second differences exactly when it is **quadratic**: $u_n = an^2 + bn + c$ with $a \ne 0$, and then the constant second difference is $2a$.
- In general, if $u_n$ is a polynomial of degree $k$ with leading coefficient $a$, then its $k$-th differences are all equal to $a \times k!$, and its $(k+1)$-th differences are all zero.

**Why differencing lowers the degree.** Take $u_n = an^2 + bn + c$. Then
$$u_{n+1} - u_n = a\big((n+1)^2 - n^2\big) + b\big((n+1) - n\big) = a(2n + 1) + b = 2an + (a + b),$$
which is linear with leading coefficient $2a$. Differencing again gives the constant $2a$. In general, $(n+1)^k - n^k = k n^{k-1} + (\text{lower powers})$ by the binomial expansion, so differencing a degree $k$ polynomial with leading coefficient $a$ gives a degree $k - 1$ polynomial with leading coefficient $ak$. Repeating $k$ times gives the constant $a \cdot k \cdot (k-1) \cdots 1 = a \cdot k!$. For example, the third differences of $n^3$ are all $6$, and those of $2n^3 + 5n$ are all $12$.

The converse also holds for sequences: if the $k$-th differences are constant, the sequence is given by a polynomial of degree at most $k$. (The idea of the proof: a constant sequence is a degree 0 polynomial, and "undoing" a difference, by adding up, raises the degree by at most one each time, because sums like $1 + 2 + \dots + n$ are polynomials of one higher degree.)

**Finding the formula from the table.** Suppose a sequence starts $3, 8, 15, 24, 35$. The method is shown step by step below. Work out each step yourself before revealing it.

::: viz steps | Fit a formula to 3, 8, 15, 24, 35 using a difference table. Before each step, predict what it will show.
**Step 1. First differences.** $8 - 3 = 5$, $15 - 8 = 7$, $24 - 15 = 9$, $35 - 24 = 11$. Not constant, so the sequence is not linear.
--- step
**Step 2. Second differences.** $7 - 5 = 2$, $9 - 7 = 2$, $11 - 9 = 2$. Constant, so the sequence is quadratic: $u_n = an^2 + bn + c$.
--- step
**Step 3. Leading coefficient.** The second difference is $2a$, so $2a = 2$ and $a = 1$.
--- step
**Step 4. Strip off the square.** $u_n - n^2$ gives $3 - 1, 8 - 4, 15 - 9, 24 - 16, 35 - 25$, which is $2, 4, 6, 8, 10$. That is $2n$. So $u_n = n^2 + 2n$.
--- step
**Step 5. Test on a new case and tidy.** $u_6 = 36 + 12 = 48$, and indeed the next first difference should be 13, giving $35 + 13 = 48$. Tidy form: $u_n = n^2 + 2n = (n + 1)^2 - 1$, one less than a square: $4 - 1$, $9 - 1$, $16 - 1$, and so on.
:::

There is a second method, often quicker in an exam with options: **substitute**. If the options are formulas, put $n = 1, 2, 3$ into each and discard any that fail. Then, crucially, test a value that was not given (such as $n = 0$ or $n = 6$) on the survivors, because two formulas can agree on the given values and differ elsewhere.

**The big warning: finitely many values fit infinitely many formulas.** Given any five numbers, there is a polynomial of degree at most 4 that passes through them, and many others of higher degree. So *no finite list of terms determines a sequence*. The sequence $1, 2, 3$ looks as if it must continue $4$, but the formula
$$u_n = (n-1)(n-2)(n-3) + n$$
gives $1, 2, 3$ for $n = 1, 2, 3$ (the product is zero there) and then $u_4 = 6 + 4 = 10$, $u_5 = 24 + 5 = 29$. Adding any multiple of $(n-1)(n-2)(n-3)$ leaves the first three terms unchanged. This is why "what is the next term?" is a meaningless question without a rule, and why TMUA questions always give you either a rule or a precise description of what is being counted.

Pause and predict: the sequence $2, 5, 10, 17$ fits $n^2 + 1$. What does $n^2 + 1 + (n-1)(n-2)(n-3)(n-4)$ give for $n = 1, 2, 3, 4$, and for $n = 5$? (The same four values; then $26 + 24 = 50$ instead of $26$.)

# Other pattern shapes: ratios, cycles and recursions
Not every pattern is a polynomial. Three other shapes come up constantly, and each has its own detector.

**Exponential patterns: look at ratios.** If the differences never settle down but the *ratios* $u_{n+1} / u_n$ do, the pattern is geometric, like $3 \times 2^n$. A useful sign: differences that reproduce the original sequence (as with $1, 2, 4, 8, 16$, whose differences are $1, 2, 4, 8$) mean doubling. Many counting problems are exponential: the number of subsets of an $n$-element set is $2^n$, because each element is either in or out.

**Periodic patterns: look at last digits and remainders.** Powers of a fixed number, taken mod 10 or mod some $m$, always cycle eventually. The last digits of $7^1, 7^2, 7^3, \dots$ are
$$7, 9, 3, 1, 7, 9, 3, 1, \dots$$
The **reason** it cycles is a proof in itself: the last digit of $7^{n+1}$ depends only on the last digit of $7^n$ (multiply it by 7 and take the last digit). There are only 10 possible last digits, so some last digit must eventually repeat, and from then on the whole sequence repeats. Here $7^4$ ends in 1, and $1 \times 7$ ends in 7 again, so the cycle has length 4.

This gives a reliable method for questions like "what is the last digit of $7^{2026}$?". The cycle has length 4, and $2026 = 4 \times 506 + 2$, so $7^{2026}$ ends in the same digit as $7^2$, which is 9. Be careful with remainder 0: if the exponent is a multiple of 4, use the *fourth* term of the cycle, not a "zeroth" one.

The same idea works for remainders. Powers of 2 divided by 7 leave remainders $2, 4, 1, 2, 4, 1, \dots$, a cycle of length 3. Since $100 = 3 \times 33 + 1$, the remainder when $2^{100}$ is divided by 7 is 2.

A cycle does not have to start at the first term. For $a_1 = 1$ and $a_{n+1} = a_n^2 + 1$, the last digits are $1, 2, 5, 6, 7, 0, 1, 2, 5, \dots$: once the last digit returns to 1, the same rule produces the same digits again, so the cycle has length 6 here.

**Remainder conjectures and the numberline.** Here is a conjecture found by small cases. For $n = 1, 2, 4, 5, 7, 8$ (the integers not divisible by 3), the squares $1, 4, 16, 25, 49, 64$ all leave remainder 1 on division by 3. Conjecture: *if $3$ does not divide $n$, then $n^2$ leaves remainder 1 on division by 3.* Test it on many values, including negatives, below.

::: viz numberline from=-12 to=12 int=yes x=4 | A says "n is not a multiple of 3"; B says "n squared leaves remainder 1 on division by 3". Drag n through every value, including negatives. Each time A holds, B holds too, so the verdict never fails; then check that when n is a multiple of 3, B fails (the remainder is 0).
A: x - 3*floor(x/3) != 0
B: x^2 - 3*floor(x^2/3) = 1
:::

All twenty-five values in the window are consistent with the conjecture, but that is still evidence. The proof is by cases: if $n = 3k + 1$ then $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$; if $n = 3k + 2$ then $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. Both leave remainder 1. The small cases told us *what* to prove; the cases on remainder told us *why*.

**Recursive patterns: look for how case $n$ is built from earlier cases.** Some counting problems produce sequences like $1, 2, 3, 5, 8, 13$, where each term is the sum of the previous two (the Fibonacci pattern). Neither differences nor ratios settle into anything simple quickly, but the recurrence $u_{n} = u_{n-1} + u_{n-2}$ is obvious once you look for it. The point is that recursive patterns usually come with a *structural* reason, which is also the proof.

The classic example: in how many ways can a $2 \times n$ strip be tiled with $1 \times 2$ dominoes? Small cases: $n = 1$ gives 1 way (one vertical domino), $n = 2$ gives 2 ways (two vertical or two horizontal), $n = 3$ gives 3 ways, $n = 4$ gives 5 ways, $n = 5$ gives 8 ways. The reason: look at the right-hand end of the strip. Either it is covered by one vertical domino, leaving a $2 \times (n-1)$ strip to tile in $T_{n-1}$ ways, or it is covered by two horizontal dominoes stacked on top of each other, leaving a $2 \times (n-2)$ strip, tiled in $T_{n-2}$ ways. These two situations are exhaustive and do not overlap, so $T_n = T_{n-1} + T_{n-2}$. The recurrence, plus the starting values $T_1 = 1$, $T_2 = 2$, determines every term: $T_{10} = 89$.

# When patterns lie
This section is the reason the second half of Prf3, "and then justify", exists. A pattern that holds for every case you have checked can still be false. Here are the standard examples. Learn them; they are your evidence that checking is never proof, and they also appear in TMUA questions in disguise.

**Euler's prime-generating polynomial.** The expression $n^2 + n + 41$ gives
$$41, 43, 47, 53, 61, 71, 83, 97, 113, 131, \dots$$
for $n = 0, 1, 2, 3, \dots$, and every value is prime for $n = 0$ to $n = 39$: forty primes in a row. The conjecture "always prime" is irresistible. It fails at $n = 40$:
$$40^2 + 40 + 41 = 40(40 + 1) + 41 = 40 \times 41 + 41 = 41 \times 41 = 1681.$$
Once you see the factorisation, the failure looks inevitable; no non-constant polynomial with integer coefficients can produce only primes. (A smaller version for practice: $n^2 - n + 11$ is prime for $n = 1, 2, \dots, 10$ and equals $121 = 11^2$ at $n = 11$.)

**Regions of a circle.** Place $n$ points on a circle, join every pair with a chord, and choose the points so that no three chords meet at one interior point. Count the regions inside the circle. For $n = 1, 2, 3, 4, 5$ the counts are
$$1, 2, 4, 8, 16.$$
Powers of 2: surely the next is 32. It is 31. The true formula is
$$\binom{n}{4} + \binom{n}{2} + 1,$$
which for $n = 6$ gives $15 + 15 + 1 = 31$, and then $57, 99, 163, 256$ for $n = 7, 8, 9, 10$. The plot below shows how a quartic polynomial can agree with $2^{n-1}$ at five points and then peel away.

::: viz plot x=0:8.5 y=0:135 | Compare the two curves at x = 1, 2, 3, 4 and 5: they meet at heights 1, 2, 4, 8 and 16. Now look at x = 6, 7 and 8. The doubling curve gives 32, 64, 128; the circle-regions quartic gives 31, 57, 99. Five matching values did not determine the pattern.
y = 2^(x-1)
y = (x^4 - 6*x^3 + 23*x^2 - 18*x + 24)/24
:::

(The quartic in the plot is $\binom{n}{4} + \binom{n}{2} + 1$ multiplied out. Expanding gives $\frac{1}{24}(n^4 - 6n^3 + 23n^2 - 18n + 24)$; you can check it gives 1 at $n = 1$ and 16 at $n = 5$.)

**Mersenne numbers.** Numbers of the form $2^p - 1$ with $p$ prime are called Mersenne numbers. For $p = 2, 3, 5, 7$ they are $3, 7, 31, 127$, all prime. Conjecture: $2^p - 1$ is prime whenever $p$ is prime. But $2^{11} - 1 = 2047 = 23 \times 89$. (The converse direction is true and provable: if $2^m - 1$ is prime then $m$ is prime, because $2^{ab} - 1$ factorises with $2^a - 1$ as a factor.)

**Fermat numbers.** As mentioned earlier, $2^{2^n} + 1$ is prime for $n = 0$ to $4$, but $2^{32} + 1 = 641 \times 6700417$.

**A sneaky one about divisibility.** For every prime $p$, $p$ divides $2^p - 2$ (this is a case of Fermat's little theorem). Check a few non-primes: $4$ does not divide $14$, $6$ does not divide $62$, $9$ does not divide $510$. Conjecture: $n$ divides $2^n - 2$ *only* when $n$ is prime (or $n = 1$). This survives every $n$ up to 340, and fails at $n = 341 = 11 \times 31$. The next failure is $561$.

The number theorist Richard Guy called this phenomenon the **strong law of small numbers**: *there aren't enough small numbers to meet the many demands made of them.* With only a handful of small values available, coincidences are inevitable, and many different rules are forced to agree at the start. The lesson for the TMUA is simple: small cases tell you what to *try* to prove, never what is true.

Pause and predict: a student checks a statement for $n = 1$ to $1000$ by computer and it holds every time. Has the student proved it for all positive integers? (No. The 341 example shows a statement can hold for the first 340 cases and fail. Evidence can be overwhelming and still not be proof.)

# From conjecture to proof
Once small cases have given you a conjecture, you need a reason that works for every case at once. Five kinds of justification cover nearly everything at TMUA level. For each one, notice how the small cases themselves pointed towards the argument.

**1. An algebraic identity.** Many conjectures are identities in disguise. Compute $n(n+1)(n+2)(n+3) + 1$ for $n = 1, 2, 3, 4, 5$: you get $25, 121, 361, 841, 1681$, which are $5^2, 11^2, 19^2, 29^2, 41^2$. Conjecture: always a perfect square. The square roots $5, 11, 19, 29, 41$ have differences $6, 8, 10, 12$, so they are quadratic in $n$ with leading coefficient 1, and fitting gives $n^2 + 3n + 1$. Now prove the identity: pair the outer and inner factors,
$$n(n+3) = n^2 + 3n, \qquad (n+1)(n+2) = n^2 + 3n + 2.$$
Writing $m = n^2 + 3n$, the expression is $m(m+2) + 1 = m^2 + 2m + 1 = (m+1)^2 = (n^2 + 3n + 1)^2$. Small cases found the formula; algebra proved it.

**2. A factorisation.** The conjecture "6 divides $n^3 - n$" follows from $n^3 - n = (n-1)n(n+1)$. Among any three consecutive integers, at least one is even and exactly one is a multiple of 3, so the product is divisible by 2 and by 3, and since 2 and 3 share no common factor, by 6. The raw forms in the table ($1 \times 2 \times 3$, $2 \times 3 \times 4$, $\dots$) displayed the factorisation before we knew it.

**3. A counting argument.** The diagonal formula $\frac{n(n-3)}{2}$ was proved by counting ends of diagonals. Similarly, if $n$ people each shake hands once with everyone else, the counts $0, 1, 3, 6, 10$ for $n = 1$ to $5$ suggest $\frac{n(n-1)}{2}$, and the proof is: each person shakes $n - 1$ hands, giving $n(n-1)$ hand-ends, and each handshake uses two. Counting the same thing in two ways is a powerful source of proofs.

**4. A recurrence argument.** The domino tilings were justified by looking at how the end of the strip is covered, which gives $T_n = T_{n-1} + T_{n-2}$. The justification is a split into exhaustive, non-overlapping cases, exactly as in proof by cases, followed by the observation that the starting values and the rule fix every term.

**5. A cycle argument.** The last digit of a power depends only on the last digit of the previous power, so once a last digit repeats, the sequence of last digits repeats forever. That is a complete proof that the pattern $7, 9, 3, 1$ continues, not just an observation.

**Telescoping**, a sixth tool, deserves mention because it turns many "sum" conjectures into one-line proofs. The sums
$$\frac{1}{1 \times 2}, \quad \frac{1}{1 \times 2} + \frac{1}{2 \times 3}, \quad \dots$$
come out as $\frac12, \frac23, \frac34, \frac45$, suggesting $\frac{n}{n+1}$. Since $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, the sum is $\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac1n - \frac{1}{n+1}\right)$, and everything cancels except $1 - \frac{1}{n+1} = \frac{n}{n+1}$.

**What about induction?** At university and in A level Further Mathematics you will learn proof by induction, which is tailor-made for conjectures found from small cases: you prove the first case and then show that each case implies the next. The TMUA specification does not require induction, and TMUA questions are designed to be answerable without it. In fact, the recurrence and cycle arguments above are induction in everyday clothing: they show how each case is built from the one before.

**When the conjecture is false.** Sometimes the honest outcome of "justify" is "disprove". If testing turns up a case where the pattern fails, a single explicit counterexample is a complete disproof. State it and verify it: "$n = 11$ gives $121 = 11^2$, which is not prime, so the conjecture is false."

# How TMUA tests conjectures, and a method for each type
Prf3 rarely appears with the word "conjecture" in the question. Instead it is built into questions that are impossible to answer by brute force but easy once you have spotted and trusted the right pattern. Here are the five common types and a method for each.

**Type 1: "Which formula gives the $n$th term?"** Five or six candidate formulas, a description of a sequence or counting problem.
*Method:* compute the first three or four values directly from the description. Substitute $n = 1$ and $n = 2$ into each option and discard failures. Then test a further value on the survivors; two options designed to agree on small values will usually differ at $n = 3$ or $n = 4$. If you have no options, use a difference table.

**Type 2: "What is the last digit (or remainder) of a huge power?"**
*Method:* list the last digits (or remainders) of the first few powers until one repeats. Find the cycle length $L$. Reduce the exponent modulo $L$, and use the $L$th term of the cycle when the remainder is 0. Check the cycle starts where you think it does.

**Type 3: "Which of the following statements is true for all $n$?"** Several conjectures, only one survives.
*Method:* check each against the smallest cases, including $n = 1$ and any natural boundary. False statements in TMUA questions usually fail early (often at $n = 1, 2$ or the first composite or the first even prime). For the survivor, look for the reason, which confirms you have not been unlucky.

**Type 4: "For how many $n$ in a range does a property hold?"** For example, "for how many integers $1 \le n \le 100$ is $2^n + 1$ divisible by 3?"
*Method:* find the pattern on small $n$ ($2^n$ leaves remainders $2, 1, 2, 1, \dots$ on division by 3, so $2^n + 1$ is divisible by 3 exactly when $n$ is odd), justify it briefly (multiplying by 2 swaps remainders 1 and 2), then count (50 odd numbers from 1 to 100).

**Type 5: "What is the smallest $n$ for which the pattern fails?"**
*Method:* look for the structural reason the pattern fails, usually a factorisation, rather than computing blindly. For $n^2 + n + 41$ the failure comes when $41$ divides the value, and $n = 40$ makes the expression $41^2$.

Three general habits sit on top of these methods. First, *the options are data*: an option that is a polynomial of the wrong degree, or the wrong size for large $n$, can be eliminated without computing anything. Second, *a pattern is a hypothesis, not a fact*: before committing, spend ten seconds asking why it would hold. Third, *keep the small cases in the margin*: in Paper 2 you have no calculator, and a neat table of the first few values is the fastest way to check an option.

# Worked examples
::: example d1 | The last digit of a large power
What is the last digit of $3^{2027}$?

A 1 &nbsp;&nbsp; B 3 &nbsp;&nbsp; C 7 &nbsp;&nbsp; D 9
--- solution
**Small cases.** The last digits of $3^1, 3^2, 3^3, 3^4, 3^5$ are $3, 9, 7, 1, 3$.

**Conjecture and justification.** The last digit of $3^{n+1}$ is the last digit of $3 \times$ (last digit of $3^n$). Since $3^4$ ends in 1 and $3^5$ ends in 3, the pattern $3, 9, 7, 1$ repeats with period 4 for ever.

**Apply.** $2027 = 4 \times 506 + 3$, so $3^{2027}$ has the same last digit as $3^3 = 27$.

**Answer: C, 7.** (Option B is what you get if you use remainder 1 instead of 3; option A is the answer for an exponent that is a multiple of 4.)
:::

::: example d2 | Choosing the right formula
A sequence begins $1, 3, 7, 13, 21$. Which formula gives the $n$th term, and what is the 20th term?

A $2n - 1$ &nbsp;&nbsp; B $n^2 - n + 1$ &nbsp;&nbsp; C $2^n - 1$ &nbsp;&nbsp; D $n^2 - 2n + 2$ &nbsp;&nbsp; E $\frac{n(n+1)}{2}$
--- solution
**Differences.** First differences $2, 4, 6, 8$; second differences $2, 2, 2$. So the sequence is quadratic with $2a = 2$, $a = 1$. This rules out A (linear), C (exponential) and E (leading coefficient $\frac12$) at once.

**Fit.** Subtract $n^2$: $1 - 1, 3 - 4, 7 - 9, 13 - 16, 21 - 25$ gives $0, -1, -2, -3, -4$, which is $1 - n$. So $u_n = n^2 - n + 1$.

**Check the other quadratic option.** D gives $1, 2, 5, \dots$, failing at $n = 2$.

**Test on an unused term.** B predicts $u_6 = 31$; the next first difference should be 10, and $21 + 10 = 31$. Consistent.

**20th term:** $400 - 20 + 1 = 381$. **Answer: B.**
:::

::: example d2 | A product that is always a square
Compute $n(n+1)(n+2)(n+3) + 1$ for $n = 1, 2, 3$, make a conjecture, and prove it.
--- solution
**Small cases.** $n = 1$: $1 \cdot 2 \cdot 3 \cdot 4 + 1 = 25 = 5^2$. $n = 2$: $2 \cdot 3 \cdot 4 \cdot 5 + 1 = 121 = 11^2$. $n = 3$: $3 \cdot 4 \cdot 5 \cdot 6 + 1 = 361 = 19^2$.

**Conjecture.** For every positive integer $n$, $n(n+1)(n+2)(n+3) + 1$ is a perfect square. The roots $5, 11, 19$ have differences $6, 8$ and second difference 2, so try $n^2 + 3n + 1$ (check: $1 + 3 + 1 = 5$, $4 + 6 + 1 = 11$, $9 + 9 + 1 = 19$).

**Proof.** Group the factors as $[n(n+3)][(n+1)(n+2)] = (n^2 + 3n)(n^2 + 3n + 2)$. Let $m = n^2 + 3n$. Then
$$n(n+1)(n+2)(n+3) + 1 = m(m + 2) + 1 = m^2 + 2m + 1 = (m + 1)^2 = (n^2 + 3n + 1)^2.$$
Since $n^2 + 3n + 1$ is an integer, the expression is a perfect square for every integer $n$ (in fact for every real $n$ it is the square of a real number). $\blacksquare$

**Comment.** The grouping is the key move: pairing outer and inner factors makes the two brackets differ by a constant, 2, which is what lets $+1$ complete the square.
:::

::: example d3 | Strings with no two adjacent ones
Let $s_n$ be the number of strings of $n$ digits, each 0 or 1, with no two 1s next to each other. Find $s_1, s_2, s_3, s_4$, conjecture a rule, justify it, and find $s_{10}$.
--- solution
**Small cases (listed systematically).**
- $n = 1$: 0, 1. So $s_1 = 2$.
- $n = 2$: 00, 01, 10 (not 11). So $s_2 = 3$.
- $n = 3$: 000, 001, 010, 100, 101. So $s_3 = 5$.
- $n = 4$: 0000, 0001, 0010, 0100, 0101, 1000, 1001, 1010. So $s_4 = 8$.

**Conjecture.** $s_n = s_{n-1} + s_{n-2}$ for $n \ge 3$.

**Justification.** Split the valid strings of length $n$ by their last digit.
- If the last digit is 0, the first $n - 1$ digits can be any valid string of length $n - 1$, and adding a 0 never creates "11". That gives $s_{n-1}$ strings.
- If the last digit is 1, the digit before it must be 0 (otherwise "11" appears), so the string ends "01", and the first $n - 2$ digits can be any valid string of length $n - 2$. That gives $s_{n-2}$ strings.
The two cases are exhaustive and do not overlap, so $s_n = s_{n-1} + s_{n-2}$. $\blacksquare$

**Compute.** $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$, so $s_{10} = 144$.

**Comment.** Notice that the table of small cases (listed in order) shows the split: the length 4 strings ending in 0 are the five length 3 strings with a 0 added, and those ending in 01 are the three length 2 strings with 01 added.
:::

::: example d3 | When does the pattern break?
For $n = 1, 2, 3, \dots$, the expression $n^2 - n + 41$ takes the values $41, 43, 47, 53, \dots$ Find the smallest positive integer $n$ for which $n^2 - n + 41$ is not prime, and explain why it is not prime.

A 39 &nbsp;&nbsp; B 40 &nbsp;&nbsp; C 41 &nbsp;&nbsp; D 42 &nbsp;&nbsp; E it is always prime
--- solution
**Look for structure, not just values.** Write $n^2 - n + 41 = n(n - 1) + 41$. If $n$ or $n - 1$ is a multiple of 41, both terms are multiples of 41.

**Candidates.** $n = 41$: $41 \times 40 + 41 = 41 \times 41 = 1681$, not prime. Is there an earlier failure? Substituting $n = m + 1$ gives $(m+1)^2 - (m+1) + 41 = m^2 + m + 41$, Euler's polynomial, which is prime for $m = 0$ to $39$, that is $n = 1$ to $40$. So no earlier failure exists.

**Answer: C, $n = 41$.** Option B is the failing value for Euler's form $n^2 + n + 41$; reading the shift wrongly gives B. Option E is the trap of trusting forty cases. (Note $n = 42$ also fails, giving $42 \times 41 + 41 = 41 \times 43$, but it is not the smallest.)
:::

::: stretch | Lines in the plane
Draw $n$ straight lines in the plane so that no two are parallel and no three pass through a single point. Let $R_n$ be the number of regions the plane is divided into.

(a) Find $R_0, R_1, R_2, R_3, R_4$ by drawing.
(b) Conjecture a formula for $R_n$ and prove it.
(c) Find $R_{10}$.
(d) Explain why the same kind of argument does not give $2^{n-1}$ for the circle-and-chords problem, even though both sequences begin $1, 2, 4$.
--- solution
**(a)** With no lines there is 1 region. One line makes 2, two crossing lines make 4, three lines (a triangle in the middle) make 7, four lines make 11. So $1, 2, 4, 7, 11$.

**(b)** Differences $1, 2, 3, 4$ suggest $R_n = R_{n-1} + n$, and hence $R_n = 1 + (1 + 2 + \dots + n) = 1 + \frac{n(n+1)}{2} = \frac{n^2 + n + 2}{2}$.

*Proof of the recurrence.* Add the $n$th line to a picture of $n - 1$ lines. It is not parallel to any of them, so it crosses each one, and no three lines are concurrent, so the $n - 1$ crossing points on the new line are all different. These $n - 1$ points cut the new line into $n$ pieces (two of them infinite). Each piece runs through one existing region and splits it into two. So adding the $n$th line adds exactly $n$ regions: $R_n = R_{n-1} + n$. With $R_0 = 1$, summing gives $R_n = 1 + \frac{n(n+1)}{2}$. $\blacksquare$

**(c)** $R_{10} = \frac{100 + 10 + 2}{2} = 56$.

**(d)** For lines, every new line meets every old line, so the number of new regions follows a simple rule. For chords, a new chord from the $n$th point meets only the chords that separate its two ends, and the number of such crossings depends on how many points lie on each side, so the increments are not the doubling pattern. The regions count is $\binom{n}{4} + \binom{n}{2} + 1$: each set of 4 points gives one interior crossing, and each crossing and each chord adds one region. The sequences agree on $1, 2, 4$ (and the circle one even on 8 and 16) by coincidence of small numbers, not because the structures are the same. The moral: a conjecture is only as good as the reason behind it.
:::

# Common mistakes
- **Treating checked cases as proof.** No number of examples proves a statement about infinitely many cases. Euler's polynomial, the circle regions and $2^{11} - 1$ are your reminders.
- **Testing a formula only on the values used to build it.** A formula fitted to four terms always matches those four terms. Test on a fifth.
- **Skipping the smallest cases.** Starting at $n = 3$ hides the boundary behaviour, and many false options in TMUA questions fail at $n = 1$ or $n = 2$.
- **Simplifying too early.** Writing 24 instead of $2 \times 3 \times 4$ throws away the factorisation that is the proof.
- **Misreading a cycle.** Using the remainder of the exponent directly when it is 0 (there is no "zeroth" term: use the last term of the cycle), or assuming a cycle starts at the first term when it starts later.
- **Stating a vague conjecture.** "It gets bigger" cannot be proved or disproved. Say for which $n$, and exactly what.
- **Assuming the obvious next term.** $1, 2, 4, 8, 16$ need not continue 32; $1, 2, 3$ need not continue 4. Without a rule, the next term is not determined.

# Exam technique
- In Paper 2 you have no calculator, so keep a neat table of small cases in the margin. It is your fastest checking tool for every option.
- Compute the first cases **from the description in the question**, not from an option, so that you have independent data.
- Eliminate options by size and shape before computing: degree, leading coefficient, parity, sign.
- When two options survive the given values, test $n = 0$ or a larger $n$; the setter almost always built them to differ there.
- For huge powers, write the cycle out and underline its length before reducing the exponent.
- Ask "why?" for about ten seconds before committing. If you can see the reason, you can be confident; if the pattern seems to have no reason, check another case.
- Budget your time: Paper 2 has 20 questions in 75 minutes, about 3 minutes 45 seconds each. A small-case table usually takes under a minute.

# Board notes
- **TMUA:** Prf3 asks you to make conjectures from small cases and then justify them. Induction is not on the specification; justification is by direct algebra, cases, counting or counterexample.
- **A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240):** proof by deduction, exhaustion and disproof by counterexample are required; conjecturing appears in problem-solving questions, especially on sequences and series.
- **A level Further Mathematics (AQA 7367, Edexcel 9FM0, OCR H245):** proof by induction is required, and is the standard way to prove a conjecture about sums, divisibility or recurrences found from small cases.
- **Cambridge CS (Part IA Discrete Mathematics):** induction and recurrences are taught in detail, and conjecturing a closed form for a recurrence is a routine first step.

# Connections
- **Disproof by counterexample:** when testing breaks a conjecture, the failing case is the counterexample.
- **Proof by cases:** cycle and recurrence arguments are proofs by exhaustive cases (remainders, or how a structure ends).
- **Direct deductive proof:** algebraic identities and factorisations are direct proofs of conjectures.
- **Sequences and series (A level):** difference tables, arithmetic and geometric sequences, and sigma notation.
- **Counting and combinatorics:** the diagonal and handshake formulas are binomial coefficients $\binom{n}{2}$ in disguise.
- **Algorithms:** recurrences such as $T_n = T_{n-1} + T_{n-2}$ describe running times and are solved by exactly this conjecture-then-prove cycle.

# Summary
- A conjecture is a precise statement suggested by evidence but not yet proved.
- The cycle: compute small cases, tabulate them, conjecture, test on unused cases, then prove or disprove.
- Constant $k$th differences signal a polynomial of degree $k$, with $k$th difference $a \cdot k!$; ratios reveal exponentials; last digits and remainders of powers always cycle; counting problems often give recurrences.
- Finitely many values never determine a sequence; famous patterns fail at $n = 40$ (Euler), $n = 6$ (circle regions: 31), $p = 11$ ($2047 = 23 \times 89$) and $n = 341$.
- Justify with an identity, a factorisation, a counting argument, a recurrence or a cycle argument; disprove with one verified counterexample.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 section: Prf3 "Make conjectures based on small cases, and then justify these conjectures", with Prf1 and Err1 (read via the Physics and Maths Tutor copy of the specification).
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), "The relevant part of the specification" (Prf3) and "Proof: Direct deductive proofs" and "Disproof by counterexample", read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 9 "Disproof" (9.1 Counterexamples) and Chapter 10 "Mathematical Induction" (for the university continuation).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 (the polynomial $n^2 + n + 41$ and the warning about checking cases) and the chapter on recurrences.
- Richard K. Guy, "The Strong Law of Small Numbers", *American Mathematical Monthly* 95 (1988), including the circle-regions sequence. All values in this lesson (Euler's polynomial, circle regions, Mersenne and Fermat factorisations, the 341 and 561 cases, tilings and strings) were checked by computer.

# Retrieval
Q: What does TMUA specification item Prf3 ask you to do?
A: Make conjectures based on small cases, and then justify these conjectures.
Q: What is a conjecture?
A: A precise statement suggested by evidence that has not yet been proved (or disproved).
Q: What are the five stages of the conjecture cycle?
A: Compute, tabulate, conjecture, test on unused cases, prove or disprove.
Q: If a sequence has constant second difference 6, what is the coefficient of $n^2$?
A: 3, because the second difference of $an^2 + bn + c$ is $2a$.
Q: What are the $k$th differences of a degree $k$ polynomial with leading coefficient $a$?
A: All equal to $a \cdot k!$.
Q: At which $n$ does $n^2 + n + 41$ first fail to be prime, and what is the value?
A: $n = 40$, giving $1681 = 41^2$.
Q: How many regions do 6 points on a circle give when all chords are drawn (no three concurrent)?
A: 31, not 32. The formula is $\binom{n}{4} + \binom{n}{2} + 1$.
Q: Which Mersenne number with prime exponent is the first composite one?
A: $2^{11} - 1 = 2047 = 23 \times 89$.
Q: What is the cycle of last digits of powers of 7, and why must powers cycle?
A: 7, 9, 3, 1. Each last digit depends only on the previous one and there are only 10 possible digits.
Q: What is Guy's "strong law of small numbers"?
A: There aren't enough small numbers to meet the many demands made of them, so early patterns are often coincidences.
Q: What is the recurrence for domino tilings of a 2 by n strip, and why?
A: $T_n = T_{n-1} + T_{n-2}$: the end is either one vertical domino or two stacked horizontal ones.
Q: What identity shows $n(n+1)(n+2)(n+3) + 1$ is always a square?
A: It equals $(n^2 + 3n + 1)^2$.

# Questions
::: q mcq d1 id=csc-01 sec=1 kind=detail
Which of these is the wording of TMUA specification item Prf3?
- [ ] Identify errors in purported proofs.
- [ ] Deduce implications from given statements.
- [x] Make conjectures based on small cases, and then justify these conjectures.
- [ ] Rearrange a sequence of statements into the correct order.
- [ ] Be able to negate statements that use any of the above terms.
--- explanation
Prf3 has two halves: make the conjecture from small cases, then justify it. The other options are Err1, Prf2, Prf4 and Arg4 respectively.
:::

::: q mcq d1 id=csc-02 sec=1
Which of the following statements is still a conjecture, neither proved nor disproved?
- [ ] Every map can be coloured with four colours so that neighbouring regions differ.
- [x] Every even integer greater than 2 is the sum of two primes.
- [ ] $2^{2^n} + 1$ is prime for every non-negative integer $n$.
- [ ] The sum of the first $n$ odd numbers is $n^2$.
- [ ] There are infinitely many primes.
--- explanation
Goldbach's conjecture has been checked to enormous bounds but is unproved. The four colour statement was proved in 1976; Fermat's claim was disproved by Euler ($2^{32} + 1 = 641 \times 6700417$); the odd-number sum and the infinitude of primes are proved theorems.
:::

::: q mcq d1 id=csc-03 sec=2
A student checks that a statement about positive integers $n$ is true for $n = 1, 2, \dots, 50$. Which is the most accurate description of what she now knows?
- [ ] The statement is true for all positive integers $n$.
- [ ] The statement is true for all positive integers, provided it is also true for $n = 51$.
- [x] The statement is true for $n \le 50$; for larger $n$ it is a conjecture until it is proved.
- [ ] The statement is false, because checking cases is not a valid method.
- [ ] The statement is true for all even $n$, since 25 even cases have been checked.
--- explanation
Checking gives evidence, not proof. One more case does not change that. Checking is not invalid; it proves exactly the cases checked. The last option still generalises from finitely many cases.
:::

::: q mcq d1 id=csc-04 sec=2 kind=detail
In the conjecture cycle, why should a formula be tested on a case that was not used to build it?
- [ ] Because small cases are usually computed wrongly.
- [x] Because a formula fitted to given values matches those values by construction, so only a new case can expose it.
- [ ] Because the TMUA mark scheme requires at least five cases.
- [ ] Because testing on new cases proves the formula.
- [ ] Because the first case is always an exception.
--- explanation
Any finite set of values can be fitted, so agreement on them is no test. A new case is a genuine test, but even passing it is evidence, not proof.
:::

::: q numeric d1 id=csc-05 sec=3 answer=6 tol=0
Compute $n^3 - n$ for $n = 2, 3, 4, 5, 6$. What is the largest positive integer that divides all five values?
--- explanation
The values are $6, 24, 60, 120, 210$. Their highest common factor is 6 (6 itself is a value). The raw forms $1 \cdot 2 \cdot 3$, $2 \cdot 3 \cdot 4$, $\dots$ show why: a product of three consecutive integers is divisible by 2 and by 3.
:::

::: q numeric d1 id=csc-06 sec=3 answer=170 tol=0
How many diagonals does a convex polygon with 20 sides have?
--- explanation
Each vertex joins to $20 - 3 = 17$ others by a diagonal, giving $20 \times 17 = 340$ ends, and each diagonal has two ends: $340 / 2 = 170$. Check the formula $\frac{n(n-3)}{2}$ against small cases: $n = 4$ gives 2, $n = 5$ gives 5.
:::

::: q numeric d2 id=csc-07 sec=4 answer=193 tol=0
A sequence begins $4, 9, 18, 31, 48$. Assuming it is given by a quadratic in $n$ (with $u_1 = 4$), find $u_{10}$.
--- explanation
First differences $5, 9, 13, 17$; second differences all 4, so $2a = 4$ and $a = 2$. Then $u_n - 2n^2$ gives $2, 1, 0, -1, -2$, which is $3 - n$. So $u_n = 2n^2 - n + 3$ and $u_{10} = 200 - 10 + 3 = 193$.
:::

::: q numeric d2 id=csc-08 sec=4 kind=detail answer=12 tol=0
Every third difference of the sequence $u_n = 2n^3 + 5n$ is the same number. What is it?
--- explanation
For a degree $k$ polynomial with leading coefficient $a$, the $k$th differences are $a \cdot k!$. Here $2 \times 3! = 12$. Directly: $u_1, \dots, u_5 = 7, 26, 69, 148, 275$; first differences $19, 43, 79, 127$; second $24, 36, 48$; third $12, 12$. The $5n$ term contributes nothing to third differences.
:::

::: q mcq d2 id=csc-09 sec=4
The formulas $u_n = n^2 + 1$ and $v_n = n^2 + 1 + (n-1)(n-2)(n-3)(n-4)$ both give $2, 5, 10, 17$ for $n = 1, 2, 3, 4$. What is $v_5$?
- [ ] 26
- [ ] 42
- [x] 50
- [ ] 26 + 120 = 146
- [ ] It cannot be found without more terms
--- explanation
At $n = 5$ the product is $4 \times 3 \times 2 \times 1 = 24$, so $v_5 = 26 + 24 = 50$. 26 is $u_5$; 146 uses $5!$ instead of $4!$. The formula is given, so $v_5$ is determined; the point is that the first four terms alone do not determine the fifth.
:::

::: q numeric d1 id=csc-10 sec=5 answer=9 tol=0
What is the last digit of $7^{2026}$?
--- explanation
Last digits of powers of 7 cycle $7, 9, 3, 1$ with period 4. $2026 = 4 \times 506 + 2$, so the last digit is that of $7^2 = 49$, namely 9.
:::

::: q mcq d2 id=csc-11 sec=5
What is the remainder when $2^{100}$ is divided by 7?
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
- [ ] 6
--- explanation
Remainders of $2^1, 2^2, 2^3, \dots$ on division by 7 are $2, 4, 1, 2, 4, 1, \dots$, period 3 (since $2^3 = 8 = 7 + 1$). $100 = 3 \times 33 + 1$, so the remainder is that of $2^1$, which is 2. Answer 1 comes from assuming the exponent is a multiple of 3; 4 from using remainder 2.
:::

::: q numeric d2 id=csc-12 sec=5 answer=377 tol=0
How many strings of 12 digits, each 0 or 1, contain no two 1s next to each other?
--- explanation
With $s_1 = 2$, $s_2 = 3$ and $s_n = s_{n-1} + s_{n-2}$ (split by whether the string ends in 0 or in 01): $2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377$.
:::

::: q mcq d3 id=csc-13 sec=5
A sequence is defined by $a_1 = 1$ and $a_{n+1} = a_n^2 + 1$. What is the last digit of $a_{100}$?
- [ ] 0
- [ ] 1
- [ ] 2
- [ ] 5
- [x] 6
- [ ] 7
--- explanation
The last digit of $a_{n+1}$ depends only on the last digit of $a_n$. Last digits: $a_1 = 1$, $a_2 = 2$, $a_3 = 5$, $a_4 = 26 \to 6$, $a_5 = 677 \to 7$, $a_6 \to 7^2 + 1 = 50 \to 0$, $a_7 \to 1$. So the cycle $1, 2, 5, 6, 7, 0$ has period 6 starting at $a_1$. Since $100 - 1 = 99 = 6 \times 16 + 3$, $a_{100}$ has the same last digit as $a_4$, which is 6. Choosing 7 or 5 comes from an off-by-one error in the index.
:::

::: q mcq d1 id=csc-14 sec=6 kind=detail
For which value of $n$ does $n^2 + n + 41$ first fail to be prime, for $n \ge 0$?
- [ ] $n = 39$
- [x] $n = 40$
- [ ] $n = 41$
- [ ] $n = 80$
- [ ] It never fails
--- explanation
$40^2 + 40 + 41 = 40 \times 41 + 41 = 41^2 = 1681$. The values for $n = 0$ to $39$ are all prime. $n = 41$ also fails ($41 \times 43$), but it is not the first. For $n^2 - n + 41$ the first failure is at $n = 41$, a common confusion.
:::

::: q mcq d2 id=csc-15 sec=6 kind=detail
Six points are placed on a circle and every pair is joined by a chord, with no three chords meeting at an interior point. How many regions is the inside of the circle divided into?
- [ ] 30
- [x] 31
- [ ] 32
- [ ] 36
- [ ] 64
--- explanation
The formula $\binom{n}{4} + \binom{n}{2} + 1$ gives $15 + 15 + 1 = 31$. The first five counts $1, 2, 4, 8, 16$ tempt you to answer 32, which is exactly the trap this example teaches.
:::

::: q mcq d2 id=csc-16 sec=6 kind=detail
A student conjectures that $2^p - 1$ is prime whenever $p$ is prime. What is the smallest counterexample?
- [ ] $p = 2$, since $2^2 - 1 = 3$ is not prime
- [ ] $p = 7$, since $127$ is composite
- [ ] $p = 9$, since $511 = 7 \times 73$
- [x] $p = 11$, since $2047 = 23 \times 89$
- [ ] $p = 13$, since $8191$ is composite
--- explanation
$3, 7, 31, 127$ (for $p = 2, 3, 5, 7$) are prime, and $2047 = 23 \times 89$. 3 and 127 are prime; 9 is not prime, so it is not a counterexample to a statement about prime $p$; $8191$ is in fact prime.
:::

::: q written d2 id=csc-17 sec=6 marks=3
A student evaluates $n^2 - n + 11$ for $n = 1, 2, \dots, 10$, finds that every value is prime, and conjectures that $n^2 - n + 11$ is prime for every positive integer $n$. Show that the conjecture is false, and explain why no amount of checking small cases could have proved it.
--- markscheme
- M1 Chooses a value that makes 11 a factor, e.g. writes $n^2 - n + 11 = n(n-1) + 11$ and takes $n = 11$.
- A1 Evaluates $11^2 - 11 + 11 = 121 = 11 \times 11$, not prime, so the conjecture is false.
- B1 Explains that checking finitely many cases gives evidence only; a statement about all positive integers needs a general argument (or one counterexample to disprove it).
--- model
Write $n^2 - n + 11 = n(n - 1) + 11$. When $n = 11$, both terms are multiples of 11: $11 \times 10 + 11 = 121 = 11^2$, which is not prime. So $n = 11$ is a counterexample and the conjecture is false. Checking $n = 1$ to $10$ only shows the statement for those ten values; there are infinitely many positive integers, and a pattern can hold for many cases and then fail, so finite checking can never prove a "for all" statement.
--- explanation
The factorisation trick is the same one that breaks Euler's $n^2 + n + 41$ at $n = 40$. Look for a value that makes every term share a factor.
:::

::: q written d2 id=csc-18 sec=7 marks=5
(a) Evaluate $S_n = \dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dots + \dfrac{1}{n(n+1)}$ for $n = 1, 2, 3, 4$.
(b) Make a conjecture for $S_n$.
(c) Prove your conjecture.
--- markscheme
- B1 $S_1 = \frac12$, $S_2 = \frac23$, $S_3 = \frac34$, $S_4 = \frac45$ (all four correct).
- B1 Conjecture $S_n = \frac{n}{n+1}$ for every positive integer $n$.
- M1 Writes $\frac{1}{k(k+1)} = \frac1k - \frac{1}{k+1}$ (with a check or derivation, e.g. common denominator).
- M1 Writes the sum as a telescoping sum and shows the cancellation.
- A1 Obtains $1 - \frac{1}{n+1} = \frac{n}{n+1}$ and concludes for all $n$.
--- model
(a) $S_1 = \frac12$. $S_2 = \frac12 + \frac16 = \frac23$. $S_3 = \frac23 + \frac{1}{12} = \frac34$. $S_4 = \frac34 + \frac{1}{20} = \frac45$.
(b) Conjecture: $S_n = \frac{n}{n+1}$ for every positive integer $n$.
(c) For each $k$, $\frac1k - \frac{1}{k+1} = \frac{(k+1) - k}{k(k+1)} = \frac{1}{k(k+1)}$. So
$$S_n = \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \dots + \left(\tfrac1n - \tfrac{1}{n+1}\right).$$
Each $-\frac1k$ cancels the following $+\frac1k$, leaving $S_n = 1 - \frac{1}{n+1} = \frac{n}{n+1}$, for every positive integer $n$. $\blacksquare$
--- explanation
A sum conjecture is often proved by telescoping: rewrite each term as a difference so that neighbouring terms cancel.
:::

::: q written d3 id=csc-19 sec=7 marks=5
Compute the sum of three consecutive cubes $n^3 + (n+1)^3 + (n+2)^3$ for $n = 1, 2, 3$. Make a conjecture about a number that always divides it, and prove your conjecture for every positive integer $n$.
--- markscheme
- B1 Values $36, 99, 216$ and a conjecture that 9 always divides the sum.
- M1 Expands correctly to $3n^3 + 9n^2 + 15n + 9$.
- M1 Reduces to showing 9 divides $3n^3 + 15n$, i.e. that 3 divides $n^3 + 5n$.
- M1 Shows 3 divides $n^3 + 5n$, e.g. $n^3 + 5n = (n-1)n(n+1) + 6n$, or by cases on $n$ mod 3.
- A1 Complete, correctly concluded argument valid for every positive integer $n$.
--- model
$n = 1$: $1 + 8 + 27 = 36$. $n = 2$: $8 + 27 + 64 = 99$. $n = 3$: $27 + 64 + 125 = 216$. These are $9 \times 4$, $9 \times 11$, $9 \times 24$. Conjecture: 9 divides $n^3 + (n+1)^3 + (n+2)^3$ for every positive integer $n$.

Proof. Expanding, $n^3 + (n^3 + 3n^2 + 3n + 1) + (n^3 + 6n^2 + 12n + 8) = 3n^3 + 9n^2 + 15n + 9$. Since $9n^2 + 9$ is a multiple of 9, it suffices to show that 9 divides $3n^3 + 15n = 3(n^3 + 5n)$, that is, that 3 divides $n^3 + 5n$. Now $n^3 + 5n = (n^3 - n) + 6n = (n-1)n(n+1) + 6n$. The product of three consecutive integers is divisible by 3, and $6n$ is divisible by 3, so 3 divides $n^3 + 5n$. Hence 9 divides the sum of any three consecutive cubes. $\blacksquare$
--- explanation
Notice how the earlier conjecture "6 divides $n^3 - n$" was reused. Proved conjectures become tools for later ones.
:::

::: q mcq d2 id=csc-20 sec=7
Let $T_n$ be the number of ways to tile a $2 \times n$ strip with $1 \times 2$ dominoes. Which statement gives a correct justification of $T_n = T_{n-1} + T_{n-2}$?
- [ ] The values $1, 2, 3, 5, 8$ for $n = 1$ to $5$ each equal the sum of the previous two.
- [x] The right-hand end is covered either by one vertical domino (leaving a $2 \times (n-1)$ strip) or by two stacked horizontal dominoes (leaving a $2 \times (n-2)$ strip), and these cases are exhaustive and exclusive.
- [ ] Every tiling contains at least one vertical domino and at least one horizontal domino.
- [ ] The number of dominoes needed is $n$, and $n = (n-1) + 1$.
- [ ] Removing any domino from a tiling of a $2 \times n$ strip leaves a tiling of a smaller strip.
--- explanation
The first option is evidence, not justification. The third is false (all vertical is a tiling). The fourth counts dominoes, not tilings. The fifth is false: removing a middle domino leaves a holed shape. The correct argument splits by how the end is covered, so each tiling is counted exactly once.
:::

::: q mcq d2 id=csc-21 sec=7 kind=detail
Why does 6 divide $n^3 - n$ for every integer $n$?
- [ ] Because $n^3 - n$ is always even.
- [ ] Because the first five values are 6, 24, 60, 120, 210.
- [x] Because $n^3 - n = (n-1)n(n+1)$, and three consecutive integers include a multiple of 2 and a multiple of 3.
- [ ] Because $n^3$ and $n$ are both multiples of 6.
- [ ] Because $n^3 - n = n(n^2 - 1)$ and $n^2 - 1$ is always a multiple of 6.
--- explanation
Being even gives only 2. The values are evidence. $n^3$ and $n$ are not multiples of 6 in general (take $n = 1$). $n^2 - 1$ is not always a multiple of 6 ($n = 2$ gives 3). The factorisation into three consecutive integers gives both factors 2 and 3.
:::

::: q mcq d2 id=csc-22 sec=8 kind=detail
In a "which formula gives the $n$th term" question, two options both match the first three terms. What is the best next step?
- [ ] Choose the simpler formula.
- [ ] Choose the formula with the larger leading coefficient.
- [x] Compute a further term from the description in the question and test both options on it.
- [ ] Check both options again at $n = 1, 2, 3$.
- [ ] Choose either, as they must be equal for all $n$.
--- explanation
Formulas that agree on three values can differ everywhere else, so neither simplicity nor re-checking the same values decides it. Independent data from a new case does.
:::

::: q mcq d2 id=csc-23 sec=8
For how many integers $n$ with $1 \le n \le 100$ is $2^n + 1$ divisible by 3?
- [ ] 0
- [ ] 33
- [ ] 34
- [x] 50
- [ ] 100
--- explanation
Remainders of $2^n$ on division by 3 alternate $2, 1, 2, 1, \dots$ (multiplying by 2 swaps remainders 1 and 2). So $2^n + 1$ is divisible by 3 exactly when $n$ is odd, and there are 50 odd numbers from 1 to 100. 33 and 34 come from wrongly assuming a period of 3.
:::

::: q mcq d3 id=csc-24 sec=8
Which one of the following statements is true for every positive integer $n$?
- [ ] $n^2 + n + 1$ is prime.
- [ ] $2^n + 1$ is prime when $n$ is odd.
- [ ] $n^2 + 1$ is never divisible by 5.
- [x] $n^2 + n$ is even.
- [ ] $3^n + 1$ is divisible by 4.
--- explanation
$n^2 + n = n(n+1)$ is a product of consecutive integers, so it is even. The others fail at small cases: $n = 4$ gives $21 = 3 \times 7$; $n = 3$ gives $9$; $n = 2$ gives $5$; $n = 2$ gives $10$, which is not divisible by 4. Each false option is broken by a case at most 4, which is why the small cases come first.
:::
