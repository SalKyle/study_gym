---
id: afm.further-algebra-and-functions.summation-of-series-and-method-of-differences
title: Summation of series and method of differences
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Use sigma notation fluently, including the rules for constants, linearity and changing the limits of a sum.
- Prove and use the standard results for $\sum r$, $\sum r^2$ and $\sum r^3$, and use them to sum other polynomial series, giving answers fully factorised.
- Find sums with limits other than 1, such as $\sum_{r=n+1}^{2n}$, by subtracting two sums.
- Use the method of differences to sum series whose terms can be written as $f(r) - f(r+1)$, including where partial fractions produce the differences and where more than one term survives at each end.
- Find the sum to infinity of a telescoping series by taking a limit, and explain why the limit exists.
- Recognise differences in disguise: factorials, logarithms, surds and trigonometric terms.

# Prerequisites
- Sigma notation for a finite sum, and arithmetic and geometric series (A-level Mathematics).
- Partial fractions with distinct linear factors (A-level Mathematics).
- Proof by induction for sums (lesson *Proof by induction*), which is how many of these results can also be proved.
- Limits of simple expressions such as $\frac{1}{n} \to 0$ as $n \to \infty$.

# Why summing series matters
A sum such as $1^2 + 2^2 + \cdots + n^2$ has $n$ terms. Adding them one at a time takes $n - 1$ additions; a **closed form** such as $\frac16 n(n+1)(2n+1)$ takes a few operations whatever $n$ is. This is the difference between an algorithm that slows down as the input grows and one that does not, and it is why summation is one of the first topics in every discrete mathematics and algorithms course. Counting the steps of a nested loop, for example, means summing $\sum_{i=1}^{n} i$ or $\sum_{i=1}^{n} i^2$, and the closed forms tell you the loop is $O(n^2)$ or $O(n^3)$.

There is a famous story, possibly embellished, that the young Carl Friedrich Gauss was told to add the numbers from 1 to 100 and wrote down 5050 almost at once. He paired the first and last numbers, $1 + 100$, then $2 + 99$, and so on: 50 pairs, each adding to 101. This pairing is a proof of the first standard result, and it shows the spirit of the whole topic: **find structure so that you never add term by term.**

In Further Mathematics the topic has two halves.

1. **Standard results.** Formulas for $\sum r$, $\sum r^2$ and $\sum r^3$, and their use to sum any polynomial series by splitting it up.
2. **The method of differences.** If each term can be written as a difference $f(r) - f(r+1)$, almost everything cancels, and the sum collapses to a couple of terms. Combined with partial fractions, this sums series such as $\sum \frac{1}{r(r+1)}$ that no standard result touches.

Both are compulsory Core Pure content: Edexcel 9FM0 items 4.3 and 4.4, AQA 7367 items D3 and D4, and OCR H245 Pure Core. Questions are usually 5 to 8 marks and often finish with a sum to infinity or a "hence" step.

Pause and predict: using Gauss's pairing, what is $1 + 2 + \cdots + 40$? What changes if the last number is odd, such as 41?

# Sigma notation and its rules
The notation
$$\sum_{r=1}^{n} f(r) = f(1) + f(2) + \cdots + f(n)$$
means: substitute $r = 1, 2, \ldots, n$ into the general term $f(r)$ and add. The letter $r$ is a **dummy variable**: it has no meaning outside the sum, and $\sum_{r=1}^{n} r^2$ and $\sum_{k=1}^{n} k^2$ are the same number. The **limits** are the values below and above the sigma. The number of terms is (top limit) $-$ (bottom limit) $+ 1$, so $\sum_{r=5}^{20}$ has 16 terms, not 15. This off-by-one fact causes more lost marks than anything else in the topic.

**Rule 1: constants.** Adding the same constant $c$ for each of $n$ values of $r$ gives
$$\sum_{r=1}^{n} c = cn.$$
It is not $c$. The sum $\sum_{r=1}^{n} 5$ is $5 + 5 + \cdots + 5$ with $n$ fives, which is $5n$. When you split $\sum (r^2 + 3)$ into parts, the $3$ becomes $3n$.

**Rule 2: linearity.** Sums can be split and constants taken outside:
$$\sum_{r=1}^{n} \big(a f(r) + b g(r)\big) = a\sum_{r=1}^{n} f(r) + b\sum_{r=1}^{n} g(r).$$
This is just the commutative and distributive laws for a finite list of numbers: you can add the $a f(r)$ parts and the $b g(r)$ parts separately and factor out $a$ and $b$. It is what lets you sum any polynomial in $r$ from the standard results.

**Products do not split.** $\sum f(r) g(r)$ is **not** $\sum f(r) \times \sum g(r)$. Check with $n = 2$ and $f(r) = g(r) = r$: $\sum r^2 = 1 + 4 = 5$, but $(\sum r)^2 = 9$. To sum $r(r+2)$, expand it first into $r^2 + 2r$.

**Rule 3: changing the lower limit.** For a sum that does not start at 1, subtract:
$$\sum_{r=k}^{n} f(r) = \sum_{r=1}^{n} f(r) - \sum_{r=1}^{k-1} f(r).$$
The subtracted sum stops at $k - 1$, not at $k$, because the term $f(k)$ belongs to the sum you want. For example
$$\sum_{r=5}^{20} r = \sum_{r=1}^{20} r - \sum_{r=1}^{4} r = 210 - 10 = 200.$$
Check: 16 terms with mean $\frac{5 + 20}{2} = 12.5$ give $200$.

**Rule 4: shifting the index.** Replacing $r$ by $r + 1$ changes the limits in the opposite direction: $\sum_{r=1}^{n} f(r+1) = \sum_{r=2}^{n+1} f(r)$. Both are $f(2) + \cdots + f(n+1)$. Shifting is the engine of the method of differences.

Pause and predict: how many terms does $\sum_{r=n+1}^{2n} r^2$ have, and what are the two sums you would subtract to find it?

# The standard results and their proofs
The three standard results are
$$\sum_{r=1}^{n} r = \frac12 n(n+1), \qquad \sum_{r=1}^{n} r^2 = \frac16 n(n+1)(2n+1), \qquad \sum_{r=1}^{n} r^3 = \frac14 n^2(n+1)^2.$$
They are given in the formulae booklets of the boards, but you must be able to use them fluently and, in harder questions, prove them. Here are proofs that use only ideas from this lesson.

**$\sum r$ by pairing.** Write the sum forwards and backwards:
$$S = 1 + 2 + \cdots + n, \qquad S = n + (n-1) + \cdots + 1.$$
Adding column by column, each of the $n$ columns sums to $n + 1$, so $2S = n(n+1)$ and $S = \frac12 n(n+1)$. This works whether $n$ is odd or even, which is why it is better than Gauss's pairing within a single list.

**$\sum r^2$ by differences.** This proof is the first use of the method of differences, and it shows why the method is so strong. Start from an identity whose left side is a difference:
$$(r+1)^3 - r^3 = 3r^2 + 3r + 1.$$
Sum both sides from $r = 1$ to $n$. On the left almost everything cancels, as the steps below show.

::: viz steps | Deriving $\sum r^2$ from the identity $(r+1)^3 - r^3 = 3r^2 + 3r + 1$. Step through, and at each step say what will cancel before revealing it.
**Write out the left side.** Summing $(r+1)^3 - r^3$ for $r = 1, 2, \ldots, n$:
$$(2^3 - 1^3) + (3^3 - 2^3) + (4^3 - 3^3) + \cdots + \big((n+1)^3 - n^3\big).$$
--- step
**Cancel.** Each $+k^3$ is followed by $-k^3$ in the next bracket: $2^3$, $3^3$, ..., $n^3$ all cancel. Only $(n+1)^3$ and $-1^3$ survive. So the left side is $(n+1)^3 - 1$.
--- step
**Sum the right side by linearity.** $\sum(3r^2 + 3r + 1) = 3\sum r^2 + 3 \cdot \tfrac12 n(n+1) + n$.
--- step
**Equate and rearrange.**
$$3\sum r^2 = (n+1)^3 - 1 - \tfrac32 n(n+1) - n = (n+1)^3 - (n+1) - \tfrac32 n(n+1).$$
--- step
**Factorise, taking out $(n+1)$.**
$$3\sum r^2 = (n+1)\big[(n+1)^2 - 1 - \tfrac32 n\big] = (n+1)\big[n^2 + \tfrac12 n\big] = \tfrac12 n(n+1)(2n+1).$$
So $\sum r^2 = \tfrac16 n(n+1)(2n+1)$.
:::

The same idea with $(r+1)^4 - r^4 = 4r^3 + 6r^2 + 4r + 1$ gives $\sum r^3$, and in principle any $\sum r^k$. Here is that derivation in full, because it shows that each standard result is built from the ones before it. Sum $(r+1)^4 - r^4 = 4r^3 + 6r^2 + 4r + 1$ from $r = 1$ to $n$. The left side telescopes to $(n+1)^4 - 1$. The right side is $4\sum r^3 + 6 \cdot \frac16 n(n+1)(2n+1) + 4 \cdot \frac12 n(n+1) + n$. So
$$4\sum r^3 = (n+1)^4 - 1 - n(n+1)(2n+1) - 2n(n+1) - n.$$
Group $-1 - n = -(n+1)$ so that every term on the right has the factor $(n+1)$:
$$4\sum r^3 = (n+1)\big[(n+1)^3 - 1 - n(2n+1) - 2n\big] = (n+1)\big[n^3 + 3n^2 + 3n - 2n^2 - 3n\big] = (n+1)(n^3 + n^2) = n^2(n+1)^2.$$
The step that makes it work is the grouping: by collecting the stray constants into $-(n+1)$, you can take out $(n+1)$ at once instead of expanding a quartic. The same idea would give $\sum r^4$ from $(r+1)^5 - r^5$, though no specification requires it.

There is a neater identity for cubes:
$$r^2(r+1)^2 - (r-1)^2 r^2 = r^2\big[(r+1)^2 - (r-1)^2\big] = r^2 \cdot 4r = 4r^3.$$
Summing from $1$ to $n$, the left side telescopes to $n^2(n+1)^2 - 0$, so $4\sum r^3 = n^2(n+1)^2$, which is the result.

**A remarkable fact.** Compare $\sum r^3 = \frac14 n^2(n+1)^2$ with $\sum r = \frac12 n(n+1)$: the sum of the first $n$ cubes is the **square of the sum** of the first $n$ integers. For $n = 4$: $1 + 8 + 27 + 64 = 100 = 10^2$. This is sometimes called Nicomachus's theorem.

**Why the leading terms make sense.** For large $n$, $\sum r^2 \approx \frac{n^3}{3}$, which is the area under $y = x^2$ from $0$ to $n$. A sum of values of $x^2$ at integer points is like an integral, and the extra terms $\frac{n^2}{2} + \frac{n}{6}$ are corrections because the rectangles stick out above the curve.

::: viz plot x=0:20 y=0:3000 | The sum of squares $y = \frac16 x(x+1)(2x+1)$ against $y = c x^3$. Drag $c$ until the two curves agree for large $x$: you should find $c = \frac13$, the leading coefficient. At $x = 10$ the ratio of the sum to $\frac{x^3}{3}$ is $1.155$; at $x = 100$ it is about $1.015$, so the lower-order terms matter less and less.
y = x*(x + 1)*(2*x + 1)/6
y = c*x^3
param c = 0.5 [0.1, 1]
:::

**Proof by induction is the other route.** Each standard result can be proved by induction (see the induction lesson), and some exam questions ask for that explicitly. Induction **verifies** a formula you already have; the method of differences **derives** it. Knowing both is the mark of real understanding.

# Summing other series with the standard results
Any series whose general term is a polynomial in $r$ can be summed by expanding the term, splitting by linearity and using the three standard results. The skill that earns full marks is **factorising as you go**.

**Example.** $\sum_{r=1}^{n} r(r+2) = \sum r^2 + 2\sum r = \frac16 n(n+1)(2n+1) + n(n+1)$.

Now take out the common factor $\frac16 n(n+1)$ straight away rather than expanding:
$$= \frac16 n(n+1)\big[(2n+1) + 6\big] = \frac16 n(n+1)(2n+7).$$
If you expand everything you get $\frac13 n^3 + \frac32 n^2 + \frac76 n$, which is correct but very hard to factorise back, and questions almost always ask for a form such as $\frac16 n(n+1)(an + b)$.

**Method for factorising.** Look at the parts. The factor $n(n+1)$ appears in both $\sum r$ and $\sum r^2$, and $n^2(n+1)^2$ in $\sum r^3$, so $n(n+1)$ is common to all three. Take out the lowest common multiple of the denominators along with it: $\frac16 n(n+1)$ if $\sum r^2$ is present, $\frac14 n(n+1)$ if $\sum r^3$ is present and $\sum r^2$ is not, $\frac{1}{12} n(n+1)$ if both are. The constant term $\sum c = cn$ only contains $n$, so if it is present take out just $\frac{1}{6}n$ (or similar) and factorise the rest.

**Example with a constant.** $\sum_{r=1}^{n}(2r - 1)^2 = \sum(4r^2 - 4r + 1) = \frac23 n(n+1)(2n+1) - 2n(n+1) + n$. Take out $\frac13 n$:
$$= \frac13 n\big[2(n+1)(2n+1) - 6(n+1) + 3\big] = \frac13 n\big[4n^2 + 6n + 2 - 6n - 6 + 3\big] = \frac13 n(4n^2 - 1) = \frac13 n(2n-1)(2n+1).$$
This is the sum of the squares of the first $n$ odd numbers. Check $n = 2$: $1 + 9 = 10$, and $\frac13 \cdot 2 \cdot 3 \cdot 5 = 10$.

**Sums between $n$-dependent limits.** For $\sum_{r=n+1}^{2n} r^2$, use Rule 3 with the upper limit $2n$:
$$\sum_{r=n+1}^{2n} r^2 = \sum_{r=1}^{2n} r^2 - \sum_{r=1}^{n} r^2 = \frac16 (2n)(2n+1)(4n+1) - \frac16 n(n+1)(2n+1).$$
To get $\sum_{r=1}^{2n}$, replace **every** $n$ in the formula by $2n$: $\frac16 n(n+1)(2n+1)$ becomes $\frac16 (2n)(2n+1)(4n+1)$. Then take out $\frac16 n(2n+1)$: $\frac16 n(2n+1)\big[2(4n+1) - (n+1)\big] = \frac16 n(2n+1)(7n+1)$. This is Worked example 2.

**Alternating sums by pairing.** A sum such as $\sum_{r=1}^{2n} (-1)^r r^2 = -1 + 4 - 9 + 16 - \cdots + (2n)^2$ is not a polynomial series, because the sign changes. Pair consecutive terms instead: the $k$th pair is $(2k)^2 - (2k-1)^2 = 4k - 1$. There are $n$ pairs, so
$$\sum_{r=1}^{2n} (-1)^r r^2 = \sum_{k=1}^{n} (4k - 1) = 2n(n+1) - n = n(2n+1).$$
Check $n = 2$: $-1 + 4 - 9 + 16 = 10 = 2 \times 5$. Pairing works only when the number of terms is even; for $2n + 1$ terms, pair the first $2n$ and add the last one separately: $\sum_{r=1}^{2n+1} (-1)^r r^2 = n(2n+1) - (2n+1)^2 = -(n+1)(2n+1)$. Another route is to split the sum into even and odd terms: the even squares add to $4\sum_{k=1}^{n} k^2$, and the odd squares are what is left of $\sum_{r=1}^{2n} r^2$. Both routes give the same answer, which is a good check.

**Numerical sums.** For a specific number of terms, use the formula with that $n$: $\sum_{r=1}^{20} r^3 = \frac14 \cdot 400 \cdot 441 = 44100$, and $\sum_{r=11}^{20} r^2 = 2870 - 385 = 2485$. A calculator's sum function is a good check, but the method marks require the formulas.

**Always check a small case.** After finding a formula, put $n = 1$ (and perhaps $n = 2$) into both the original sum and your answer. It takes a few seconds and catches most algebra slips.

Pause and predict: what is $\sum_{r=1}^{n} r(r+1)$ in factorised form? (It is in the Questions.)

# The method of differences
**The idea.** Suppose the general term of a series can be written as a difference
$$u_r = f(r) - f(r+1)$$
for some function $f$. Then the sum **telescopes**, like a telescope folding shut:
$$\sum_{r=1}^{n} u_r = \big(f(1) - f(2)\big) + \big(f(2) - f(3)\big) + \cdots + \big(f(n) - f(n+1)\big) = f(1) - f(n+1).$$
Every intermediate value $f(2), \ldots, f(n)$ appears once with a plus and once with a minus and cancels. What survives is the first value and the last.

**Algebraic proof, without dots.** By linearity and Rule 4,
$$\sum_{r=1}^{n} f(r) - \sum_{r=1}^{n} f(r+1) = \sum_{r=1}^{n} f(r) - \sum_{r=2}^{n+1} f(r) = f(1) - f(n+1),$$
since the two sums share the terms $r = 2$ to $n$. This proof is useful when you want to be certain which terms survive.

The difference can equally be written the other way round: if $u_r = f(r+1) - f(r)$ the sum is $f(n+1) - f(1)$. And it need not be consecutive: if $u_r = f(r) - f(r+2)$, then the terms cancel in a pattern two apart, and **two** terms survive at each end:
$$\sum_{r=1}^{n} \big(f(r) - f(r+2)\big) = f(1) + f(2) - f(n+1) - f(n+2).$$
The general rule: if the gap is $k$, then $k$ terms survive at the start and $k$ at the end.

**The setting-out examiners want.** Write out the first three rows and the last two rows of the differences, one row per value of $r$, lined up so the cancelling terms are visible, then state what remains. For $\sum_{r=1}^{n} \left(\frac1r - \frac1{r+1}\right)$:

| $r$ | term |
|---|---|
| $1$ | $\frac11 - \frac12$ |
| $2$ | $\frac12 - \frac13$ |
| $3$ | $\frac13 - \frac14$ |
| $\vdots$ | $\vdots$ |
| $n - 1$ | $\frac{1}{n-1} - \frac1n$ |
| $n$ | $\frac1n - \frac{1}{n+1}$ |

Everything cancels except $\frac11$ and $-\frac{1}{n+1}$, so the sum is $1 - \frac{1}{n+1} = \frac{n}{n+1}$. Mark schemes give M1 for writing enough rows at **both ends** to show the cancellation; showing only the first few rows often loses it, because the surviving terms at the end are where the errors happen.

The cancellation itself is the hardest idea to see at first, so here it is as a reveal.

::: viz steps | Watch $\sum_{r=1}^{4}\left(\frac1r - \frac1{r+1}\right)$ collapse. Before each step, predict which fractions vanish.
**Write the four rows.**
$$\left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \left(\tfrac13 - \tfrac14\right) + \left(\tfrac14 - \tfrac15\right)$$
--- step
**Pair each negative with the positive in the next row.** $-\tfrac12 + \tfrac12 = 0$, $-\tfrac13 + \tfrac13 = 0$, $-\tfrac14 + \tfrac14 = 0$.
--- step
**What survives.** The first positive term, $1$, and the last negative term, $-\tfrac15$. The sum is $\tfrac45$.
--- step
**Generalise.** With $n$ rows the survivors are $1$ and $-\frac{1}{n+1}$, so the sum is $\frac{n}{n+1}$. Check against the numbers: $n = 4$ gives $\frac45$.
--- step
**Check by adding directly.** $\tfrac12 + \tfrac16 + \tfrac1{12} + \tfrac1{20} = \tfrac{30 + 10 + 5 + 3}{60} = \tfrac{48}{60} = \tfrac45$. The general term $\frac1r - \frac1{r+1}$ is $\frac{1}{r(r+1)}$, which is where these fractions come from.
:::

**A polynomial example.** Since $r(r+1)(r+2)(r+3) - (r-1)r(r+1)(r+2) = r(r+1)(r+2)\big[(r+3) - (r-1)\big] = 4r(r+1)(r+2)$, summing from $1$ to $n$ telescopes to $n(n+1)(n+2)(n+3) - 0$, so
$$\sum_{r=1}^{n} r(r+1)(r+2) = \frac14 n(n+1)(n+2)(n+3).$$
This is much faster than expanding into $r^3 + 3r^2 + 2r$ and using three standard results. Products of consecutive integers always telescope this way: the pattern is "one more factor, divided by the number of factors".

# Partial fractions and the method of differences
Most exam questions give a rational term such as $\frac{1}{r(r+1)}$ or $\frac{2}{(r+1)(r+3)}$. The method is:

1. Split the term into **partial fractions**.
2. Write out the first few and last few rows.
3. Identify the surviving terms.
4. Combine them over a common denominator if the question asks for a single fraction.

**Example: a gap of 2.** $\frac{1}{r(r+2)} = \frac{A}{r} + \frac{B}{r+2}$. Multiply through: $1 = A(r+2) + Br$. Put $r = 0$: $A = \frac12$. Put $r = -2$: $B = -\frac12$. So
$$\frac{1}{r(r+2)} = \frac12\left(\frac1r - \frac1{r+2}\right).$$
Here the gap is 2, so two terms survive at each end. The rows:
- $r = 1$: $\frac11 - \frac13$
- $r = 2$: $\frac12 - \frac14$
- $r = 3$: $\frac13 - \frac15$
- $\ldots$
- $r = n - 1$: $\frac1{n-1} - \frac1{n+1}$
- $r = n$: $\frac1n - \frac1{n+2}$

The $\frac13$ from row 1 cancels with row 3, and so on. Surviving: $\frac11$ and $\frac12$ at the start, $-\frac{1}{n+1}$ and $-\frac{1}{n+2}$ at the end. So
$$\sum_{r=1}^{n} \frac{1}{r(r+2)} = \frac12\left(1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}\right) = \frac34 - \frac{2n+3}{2(n+1)(n+2)}.$$
The last step combines $\frac{1}{n+1} + \frac{1}{n+2} = \frac{2n+3}{(n+1)(n+2)}$ and halves it.

**Three linear factors.** For $\frac{2}{r(r+1)(r+2)}$, partial fractions give $\frac1r - \frac{2}{r+1} + \frac{1}{r+2}$. With three fractions per row, the cancellation runs across three rows: the $-\frac{2}{k}$ in one row combines with $\frac1k$ from the next row and $\frac1k$ from the row before. It is easier to rewrite the term as a difference of two consecutive-type fractions:
$$\frac{2}{r(r+1)(r+2)} = \frac{1}{r(r+1)} - \frac{1}{(r+1)(r+2)},$$
which you can check by putting the right side over a common denominator: $\frac{(r+2) - r}{r(r+1)(r+2)}$. Now it is a gap-1 difference with $f(r) = \frac{1}{r(r+1)}$, so the sum is $f(1) - f(n+1) = \frac12 - \frac{1}{(n+1)(n+2)}$, and
$$\sum_{r=1}^{n} \frac{1}{r(r+1)(r+2)} = \frac14 - \frac{1}{2(n+1)(n+2)}.$$
Both routes give the same answer; Worked example 5 sets it out.

**Starting from $r = 2$.** For $\sum_{r=2}^{n} \frac{1}{r^2 - 1}$, the factorisation $r^2 - 1 = (r-1)(r+1)$ explains the lower limit: $r = 1$ would divide by zero. Partial fractions give $\frac12\left(\frac{1}{r-1} - \frac{1}{r+1}\right)$, a gap of 2, so the first rows are $r = 2$: $\frac11 - \frac13$ and $r = 3$: $\frac12 - \frac14$. Survivors $1$, $\frac12$, $-\frac1n$, $-\frac{1}{n+1}$, so the sum is $\frac34 - \frac{2n+1}{2n(n+1)}$. Always write the rows starting from the actual lower limit.

**Checking.** Put $n$ equal to the lower limit: the sum is one term, and your formula must give it. For $\sum_{r=1}^{n} \frac{1}{r(r+2)}$ with $n = 1$: the formula gives $\frac34 - \frac{5}{12} = \frac13$, and the single term is $\frac{1}{1 \cdot 3} = \frac13$. Correct.

Pause and predict: in $\sum_{r=1}^{n} \left(\frac1r - \frac1{r+3}\right)$, how many terms survive at each end, and which are they?

# Sums to infinity
A telescoping sum gives a formula $S_n$ for the sum of the first $n$ terms. If $S_n$ approaches a finite limit $S$ as $n \to \infty$, the series **converges** and we write
$$\sum_{r=1}^{\infty} u_r = \lim_{n \to \infty} S_n.$$
This is the definition of an infinite sum: you cannot literally add infinitely many numbers, so the sum is defined as the limit of the partial sums.

For $\sum \frac{1}{r(r+1)}$: $S_n = 1 - \frac{1}{n+1} \to 1$, because $\frac{1}{n+1} \to 0$. For $\sum \frac{1}{r(r+2)}$: $S_n = \frac34 - \frac{2n+3}{2(n+1)(n+2)} \to \frac34$, because the fraction has a linear numerator over a quadratic denominator and so tends to 0. For $\sum \frac{1}{(2r-1)(2r+1)}$, $S_n = \frac{n}{2n+1} \to \frac12$ (divide top and bottom by $n$).

::: viz plot x=0:40 y=0:1 | The partial sums $S_n$ of $\sum \frac{1}{r(r+2)}$ as a staircase (each step is one more term), with a horizontal line $y = L$. Drag $L$ to where you think the staircase is heading; it should be $\frac34$. Notice how slowly it climbs: $S_{10} \approx 0.663$, $S_{30} \approx 0.718$, and it first exceeds $0.74$ only at $n = 99$.
y = 3/4 - (2*floor(x) + 3)/(2*(floor(x) + 1)*(floor(x) + 2))
y = L
param L = 0.5 [0, 1]
:::

**A warning: terms tending to zero is not enough.** The harmonic series $\sum \frac1r$ has terms tending to 0, but its partial sums grow without limit (roughly like $\ln n$). Telescoping shows why: $\ln(r+1) - \ln r = \ln\frac{r+1}{r}$, and $\sum_{r=1}^{n}\ln\frac{r+1}{r} = \ln(n+1) \to \infty$. Since $\frac1r > \ln\frac{r+1}{r}$ for every $r \ge 1$ (a fact from comparing $\frac1r$ with $\int_r^{r+1} \frac{dx}{x}$), the harmonic series grows at least as fast and so diverges. The terms of a convergent series must tend to 0, but that alone does not guarantee convergence.

**Comparison, a STEP-flavour idea.** Telescoping series give easy bounds for series that do not telescope. For $r \ge 2$, $\frac{1}{r^2} < \frac{1}{r(r-1)} = \frac{1}{r-1} - \frac1r$, so
$$\sum_{r=1}^{n} \frac{1}{r^2} < 1 + \sum_{r=2}^{n} \left(\frac{1}{r-1} - \frac1r\right) = 1 + 1 - \frac1n < 2.$$
So $\sum \frac{1}{r^2}$ converges to something below 2. (Its exact value, $\frac{\pi^2}{6} \approx 1.645$, was found by Euler and is far beyond A level.)

**Setting out a sum to infinity.** Write $S_n$ first, then "as $n \to \infty$, $\frac{1}{n+1} \to 0$, so $S_n \to 1$", then state $\sum_{r=1}^{\infty} u_r = 1$. The reason the limit exists is part of the answer.

# Differences in disguise
Not every telescoping series arrives as a fraction. Learn to spot these patterns.

**Factorials.** $(r+1)! - r! = r!\,\big((r+1) - 1\big) = r \cdot r!$. So
$$\sum_{r=1}^{n} r \cdot r! = (n+1)! - 1! = (n+1)! - 1.$$
Check $n = 3$: $1 + 4 + 18 = 23 = 24 - 1$. Similarly $\frac{r}{(r+1)!} = \frac{1}{r!} - \frac{1}{(r+1)!}$, so $\sum_{r=1}^{n} \frac{r}{(r+1)!} = 1 - \frac{1}{(n+1)!} \to 1$.

**Logarithms.** $\ln\frac{r+1}{r} = \ln(r+1) - \ln r$, so $\sum_{r=1}^{99} \ln\frac{r+1}{r} = \ln 100 \approx 4.605$. Equivalently, the product $\frac21 \cdot \frac32 \cdots \frac{100}{99}$ telescopes to 100: the method of differences for sums is the same as cancellation in products, transferred through logarithms.

**Surds.** Rationalise: $\frac{1}{\sqrt r + \sqrt{r+1}} = \frac{\sqrt{r+1} - \sqrt r}{(r+1) - r} = \sqrt{r+1} - \sqrt r$. So $\sum_{r=1}^{24} \frac{1}{\sqrt r + \sqrt{r+1}} = \sqrt{25} - \sqrt1 = 4$.

**Trigonometry.** The identity $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$, with $\tan A = r + 1$ and $\tan B = r$, gives $\arctan(r+1) - \arctan r = \arctan\frac{1}{1 + r(r+1)}$. So $\sum \arctan\frac{1}{r^2 + r + 1}$ telescopes. This is the stretch problem. Another classic: $2\sin\frac12\cos r = \sin\left(r + \frac12\right) - \sin\left(r - \frac12\right)$, which sums $\cos 1 + \cos 2 + \cdots + \cos n$.

**Building a difference yourself.** Sometimes you are given a term and must find the $f$ for which it is a difference. Try the simplest $f$ that has the right shape, compute $f(r) - f(r+1)$, and compare. For $u_r = \frac{2r+1}{r^2(r+1)^2}$, the denominator suggests $f(r) = \frac{1}{r^2}$:
$$\frac{1}{r^2} - \frac{1}{(r+1)^2} = \frac{(r+1)^2 - r^2}{r^2(r+1)^2} = \frac{2r+1}{r^2(r+1)^2}.$$
It matches exactly, so $\sum_{r=1}^{n} u_r = 1 - \frac{1}{(n+1)^2}$, with sum to infinity $1$. If the trial had come out as a multiple of $u_r$, say $3u_r$, you would divide by 3; if it had the wrong numerator, you would try $f(r) = \frac{a}{r^2} + \frac{b}{r}$ and solve for $a$ and $b$. This is the same idea as integration by inspection: guess, differentiate (here, difference), adjust.

The same reasoning extends the products of consecutive integers to their reciprocals. With $g(r) = \frac{1}{r(r+1)(r+2)}$,
$$g(r) - g(r+1) = \frac{(r+3) - r}{r(r+1)(r+2)(r+3)} = \frac{3}{r(r+1)(r+2)(r+3)},$$
so $\sum_{r=1}^{n} \frac{1}{r(r+1)(r+2)(r+3)} = \frac13\left(\frac16 - \frac{1}{(n+1)(n+2)(n+3)}\right)$, with sum to infinity $\frac{1}{18}$. The pattern is now visible: a reciprocal product of $m$ consecutive integers is $\frac{1}{m-1}$ times a difference of reciprocal products of $m - 1$ consecutive integers.

**How to spot a difference.** Ask: is the term roughly the "derivative" of something simple? $\frac{1}{r^2}$-like terms come from $\frac1r$; $r \cdot r!$ from $r!$; $\frac{1}{\sqrt r}$-like terms from $\sqrt r$. Then try $f(r+1) - f(r)$ for that $f$ and adjust. In exams the difference is nearly always given or prompted in an earlier part ("Show that ... Hence find ..."), so the real skill is recognising the structure once it is in front of you.

# How series are examined
Most questions are one of five types. A method for each:

**Type 1: sum a polynomial series.** Expand the general term, split by linearity, substitute the standard results (remember $\sum c = cn$), take out the common factor immediately, and factorise the bracket. Check $n = 1$.

**Type 2: a sum with other limits.** $\sum_{r=k}^{n} = \sum_{1}^{n} - \sum_{1}^{k-1}$. For $\sum_{r=n+1}^{2n}$, substitute $2n$ for every $n$ in the first sum.

**Type 3: method of differences with a given difference.** "Show that $f(r) - f(r+1) = u_r$. Hence find $\sum u_r$." Prove the identity by putting over a common denominator, then write rows (first three, last two), state the survivors, simplify.

**Type 4: partial fractions then differences.** Split, write rows, notice the gap (how many survive at each end), combine. Questions often prescribe the final form, such as $\frac{an^2 + bn}{(n+1)(n+2)}$; give it in exactly that form.

**Type 5: sums to infinity or inequalities.** Take the limit of $S_n$ with a reason, or solve $S_n > c$ for the smallest integer $n$. For the inequality, rearrange to a polynomial inequality, solve, and check the integers either side, because rounding can mislead.

**Using the formulae booklet.** The booklets give the three standard results, so do not waste memory on them; but they do not give the method of differences, and they cannot factorise for you.

**Links.** Proof by induction verifies every formula in this lesson. Roots of polynomials meet series in the power sums $\sum\alpha^k$. Maclaurin series (later in Core Pure) are infinite sums whose convergence is the next step after sums to infinity here, and the comparison idea above is the first taste of university analysis.

# Worked examples
::: example d1 | A polynomial series, factorised
(a) Show that $\displaystyle\sum_{r=1}^{n} r(r+2) = \frac16 n(n+1)(2n+7)$.

(b) Hence find $\displaystyle\sum_{r=1}^{10} r(r+2)$.
--- solution
**(a)** Expand and split:
$$\sum_{r=1}^{n} r(r+2) = \sum_{r=1}^{n} r^2 + 2\sum_{r=1}^{n} r$$
(M1)
$$= \frac16 n(n+1)(2n+1) + 2 \cdot \frac12 n(n+1)$$
(M1 for correct use of both standard results)
$$= \frac16 n(n+1)\big[(2n+1) + 6\big] = \frac16 n(n+1)(2n+7).$$
(M1 for taking out the common factor, A1 for the given answer with no errors)

**Check** $n = 1$: the sum is $1 \times 3 = 3$, and $\frac16 \times 1 \times 2 \times 9 = 3$.

**(b)** With $n = 10$: $\frac16 \times 10 \times 11 \times 27 = \frac{2970}{6} = 495$. (B1)
:::

::: example d2 | A sum from $n + 1$ to $2n$
Show that $\displaystyle\sum_{r=n+1}^{2n} r^2 = \frac16 n(2n+1)(7n+1)$.
--- solution
$$\sum_{r=n+1}^{2n} r^2 = \sum_{r=1}^{2n} r^2 - \sum_{r=1}^{n} r^2$$
(M1 for the subtraction with correct limits)
$$= \frac16 (2n)(2n+1)(4n+1) - \frac16 n(n+1)(2n+1)$$
(M1 for replacing $n$ by $2n$ throughout)
$$= \frac16 n(2n+1)\big[2(4n+1) - (n+1)\big] = \frac16 n(2n+1)(7n + 1).$$
(M1 for the common factor $\frac16 n(2n+1)$, A1)

**Check** $n = 1$: the sum is the single term $2^2 = 4$, and $\frac16 \times 1 \times 3 \times 8 = 4$. For $n = 2$: $3^2 + 4^2 = 25$, and $\frac16 \times 2 \times 5 \times 15 = 25$.
:::

::: example d2 | Partial fractions with a gap of one
(a) Express $\dfrac{1}{(2r-1)(2r+1)}$ in partial fractions.

(b) Hence show that $\displaystyle\sum_{r=1}^{n} \frac{1}{(2r-1)(2r+1)} = \frac{n}{2n+1}$.

(c) Find the sum to infinity.
--- solution
**(a)** $1 = A(2r+1) + B(2r-1)$. Put $r = \frac12$: $1 = 2A$, $A = \frac12$. Put $r = -\frac12$: $1 = -2B$, $B = -\frac12$. So
$$\frac{1}{(2r-1)(2r+1)} = \frac12\left(\frac{1}{2r-1} - \frac{1}{2r+1}\right).$$
(M1 A1)

**(b)** Write out the rows (the factor $\frac12$ outside):
- $r = 1$: $\frac11 - \frac13$
- $r = 2$: $\frac13 - \frac15$
- $r = 3$: $\frac15 - \frac17$
- $\ldots$
- $r = n - 1$: $\frac{1}{2n-3} - \frac{1}{2n-1}$
- $r = n$: $\frac{1}{2n-1} - \frac{1}{2n+1}$

(M1 for rows at both ends showing cancellation)

Only $1$ and $-\frac{1}{2n+1}$ survive, so
$$\sum_{r=1}^{n} \frac{1}{(2r-1)(2r+1)} = \frac12\left(1 - \frac{1}{2n+1}\right) = \frac12 \cdot \frac{2n}{2n+1} = \frac{n}{2n+1}.$$
(M1 A1)

**(c)** $\frac{n}{2n+1} = \frac{1}{2 + \frac1n} \to \frac12$ as $n \to \infty$, since $\frac1n \to 0$. So the sum to infinity is $\frac12$. (B1)
:::

::: example d3 | Two survivors at each end, and an inequality
(a) Show that $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r+2)} = \frac34 - \frac{2n+3}{2(n+1)(n+2)}$.

(b) Find the smallest $n$ for which the sum exceeds $0.74$.
--- solution
**(a)** Partial fractions: $\frac{1}{r(r+2)} = \frac12\left(\frac1r - \frac1{r+2}\right)$. (B1)

Rows:
- $r = 1$: $1 - \frac13$
- $r = 2$: $\frac12 - \frac14$
- $r = 3$: $\frac13 - \frac15$
- $\ldots$
- $r = n - 1$: $\frac{1}{n-1} - \frac{1}{n+1}$
- $r = n$: $\frac1n - \frac{1}{n+2}$

(M1) The surviving terms are $1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}$. (A1) So the sum is
$$\frac12\left(\frac32 - \frac{(n+2) + (n+1)}{(n+1)(n+2)}\right) = \frac34 - \frac{2n+3}{2(n+1)(n+2)}.$$
(M1 A1)

**(b)** We need $\frac34 - \frac{2n+3}{2(n+1)(n+2)} > 0.74$, so $\frac{2n+3}{2(n+1)(n+2)} < 0.01$, that is
$$2n + 3 < 0.02(n+1)(n+2) \quad\Longleftrightarrow\quad 100(2n+3) < 2(n^2 + 3n + 2) \quad\Longleftrightarrow\quad n^2 - 97n - 148 > 0.$$
(M1) The positive root of $n^2 - 97n - 148 = 0$ is $\frac{97 + \sqrt{9409 + 592}}{2} = \frac{97 + \sqrt{10001}}{2} \approx 98.5$. So $n \ge 99$. (A1)

**Check the integers either side.** $S_{98} \approx 0.73995$ (just below) and $S_{99} \approx 0.74005$ (just above). So the smallest $n$ is $99$. (A1)
:::

::: example d3 | Three linear factors
(a) Show that $\dfrac{1}{r(r+1)} - \dfrac{1}{(r+1)(r+2)} = \dfrac{2}{r(r+1)(r+2)}$.

(b) Hence find $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r+1)(r+2)}$, giving your answer as a single fraction, and state its sum to infinity.
--- solution
**(a)** Over the common denominator $r(r+1)(r+2)$:
$$\frac{(r+2) - r}{r(r+1)(r+2)} = \frac{2}{r(r+1)(r+2)}.$$
(M1 A1)

**(b)** Let $f(r) = \frac{1}{r(r+1)}$. Then $\frac{2}{r(r+1)(r+2)} = f(r) - f(r+1)$, so
$$\sum_{r=1}^{n} \frac{2}{r(r+1)(r+2)} = f(1) - f(n+1) = \frac12 - \frac{1}{(n+1)(n+2)}.$$
(M1 for the telescoping, A1)

Halving,
$$\sum_{r=1}^{n} \frac{1}{r(r+1)(r+2)} = \frac14 - \frac{1}{2(n+1)(n+2)} = \frac{(n+1)(n+2) - 2}{4(n+1)(n+2)} = \frac{n(n+3)}{4(n+1)(n+2)}.$$
(M1 A1)

As $n \to \infty$, $\frac{1}{2(n+1)(n+2)} \to 0$, so the sum to infinity is $\frac14$. (B1)

**Check** $n = 1$: the term is $\frac16$, and $\frac{1 \times 4}{4 \times 2 \times 3} = \frac16$. Correct.

**Alternative.** Partial fractions give $\frac{1}{r(r+1)(r+2)} = \frac{1}{2r} - \frac{1}{r+1} + \frac{1}{2(r+2)}$. Writing the rows, each reciprocal $\frac1k$ with $3 \le k \le n$ collects $\frac12 - 1 + \frac12 = 0$ from three neighbouring rows, and the terms left at the ends again give $\frac14 - \frac{1}{2(n+1)(n+2)}$, with more bookkeeping. Grouping into a two-term difference first is quicker and safer.
:::

::: example d2 | Finding the difference yourself
(a) Show that $\dfrac{1}{r^2} - \dfrac{1}{(r+1)^2} = \dfrac{2r+1}{r^2(r+1)^2}$.

(b) Hence find $\displaystyle\sum_{r=1}^{n} \frac{2r+1}{r^2(r+1)^2}$, and the sum to infinity.

(c) Find $\displaystyle\sum_{r=n+1}^{2n} \frac{2r+1}{r^2(r+1)^2}$ in terms of $n$.
--- solution
**(a)** Over the common denominator: $\frac{(r+1)^2 - r^2}{r^2(r+1)^2} = \frac{r^2 + 2r + 1 - r^2}{r^2(r+1)^2} = \frac{2r+1}{r^2(r+1)^2}$. (M1 A1)

**(b)** With $f(r) = \frac{1}{r^2}$ the term is $f(r) - f(r+1)$. Rows: $r = 1$: $1 - \frac14$; $r = 2$: $\frac14 - \frac19$; ...; $r = n$: $\frac{1}{n^2} - \frac{1}{(n+1)^2}$. So
$$\sum_{r=1}^{n} \frac{2r+1}{r^2(r+1)^2} = 1 - \frac{1}{(n+1)^2}.$$
(M1 A1) As $n \to \infty$, $\frac{1}{(n+1)^2} \to 0$, so the sum to infinity is $1$. (B1)

**(c)** Subtract: $S_{2n} - S_n = \left(1 - \frac{1}{(2n+1)^2}\right) - \left(1 - \frac{1}{(n+1)^2}\right) = \frac{1}{(n+1)^2} - \frac{1}{(2n+1)^2}$. (M1 A1) Directly by telescoping from $r = n + 1$: $f(n+1) - f(2n+1)$, the same.

**Check** $n = 1$: (c) is the single term $r = 2$, $\frac{5}{4 \times 9} = \frac{5}{36}$, and $\frac14 - \frac19 = \frac{5}{36}$. Correct.
:::

::: stretch | An arctangent series
(a) Using the identity for $\tan(A - B)$, show that $\arctan(r + 1) - \arctan r = \arctan\left(\dfrac{1}{r^2 + r + 1}\right)$ for $r \ge 0$.

(b) Hence find $\displaystyle\sum_{r=1}^{n} \arctan\left(\frac{1}{r^2 + r + 1}\right)$ and its sum to infinity.

(c) By comparing with a telescoping series, show that $\displaystyle\sum_{r=1}^{n} \frac{1}{r^2} < 2$ for every $n$.
--- solution
**(a)** Let $A = \arctan(r+1)$ and $B = \arctan r$, so $\tan A = r + 1$, $\tan B = r$. Then
$$\tan(A - B) = \frac{(r+1) - r}{1 + r(r+1)} = \frac{1}{r^2 + r + 1}.$$
For $r \ge 0$ both $A$ and $B$ lie in $\left[0, \frac\pi2\right)$ and $A > B$, so $0 < A - B < \frac\pi2$, which is within the range of $\arctan$. Hence $A - B = \arctan\frac{1}{r^2 + r + 1}$. (The range check matters: without it you only know $\tan(A - B)$, and $A - B$ could differ from the arctan by a multiple of $\pi$.)

**(b)** The sum telescopes with $f(r) = \arctan r$:
$$\sum_{r=1}^{n} \big(\arctan(r+1) - \arctan r\big) = \arctan(n+1) - \arctan 1 = \arctan(n+1) - \frac\pi4.$$
As $n \to \infty$, $\arctan(n+1) \to \frac\pi2$, so the sum to infinity is $\frac\pi2 - \frac\pi4 = \frac\pi4$. Numerically, the first 10 terms add to $\arctan 11 - \frac\pi4 \approx 0.6947$, and the first 100,000 terms to within $10^{-5}$ of $\frac\pi4 \approx 0.7854$.

**(c)** For $r \ge 2$, $r^2 > r(r - 1)$, so $\frac{1}{r^2} < \frac{1}{r(r-1)} = \frac{1}{r-1} - \frac1r$. For $n \ge 2$,
$$\sum_{r=1}^{n} \frac{1}{r^2} < 1 + \sum_{r=2}^{n}\left(\frac{1}{r-1} - \frac1r\right) = 1 + \left(1 - \frac1n\right) = 2 - \frac1n < 2,$$
and for $n = 1$ the sum is $1 < 2$. So the partial sums are increasing and bounded above by 2, and therefore converge; the limit is $\frac{\pi^2}{6} \approx 1.645$, a result due to Euler.
:::

# Common mistakes
- **$\sum_{r=1}^{n} c = c$.** It is $cn$. This is the most common single error in polynomial series.
- **Wrong lower limit when subtracting.** $\sum_{r=k}^{n} = \sum_1^n - \sum_1^{k-1}$, not $\sum_1^n - \sum_1^{k}$.
- **Replacing only some $n$ by $2n$** when finding $\sum_{r=1}^{2n}$.
- **Splitting a product:** $\sum r(r+2) \ne \sum r \times \sum(r+2)$. Expand first.
- **Expanding everything** into a polynomial in $n$ and then failing to factorise. Take out the common factor at once.
- **Showing only the first rows** in the method of differences. The surviving terms at the end are where marks are lost; write the last two rows too.
- **Getting the number of survivors wrong.** A gap of $k$ leaves $k$ terms at each end.
- **Forgetting the factor** from the partial fractions, such as the $\frac12$ in $\frac12\left(\frac1r - \frac1{r+2}\right)$.
- **Stating a sum to infinity without a reason** for the limit.

# Exam technique
- Write the standard results you are using before substituting. The formulas are in the booklet, so the marks are for using them correctly.
- When a target form is given, such as $\frac16 n(n+1)(2n+7)$, work towards it: take out exactly that factor and simplify the bracket.
- In "show that" questions, every step must be visible; the final line must match the given answer exactly.
- For the method of differences, lay out rows vertically, one per $r$, aligned so that cancelling terms sit under each other. Write the first three and the last two.
- If the question says "hence", use the partial fractions or the identity from the previous part.
- Check $n = 1$ (or the lower limit) in your final formula every time.
- For "smallest $n$" questions, solve the inequality, then evaluate the sum at the boundary integers to confirm.

# Board notes
- **Edexcel 9FM0**: Core Pure section 4, item 4.3 (sums of integers, squares and cubes, used to sum other series) and item 4.4 (method of differences including partial fractions). Sums of the form $\sum_{r=n+1}^{2n}$ and requests for a given factorised form are common.
- **AQA 7367**: section D, items D3 (the three standard results used to sum other series) and D4 (method of differences, including partial fractions). AQA sometimes combines D4 with proof by induction in one question.
- **OCR H245**: Pure Core includes the same two halves: standard results and the method of differences. OCR questions often require you to find the partial fractions without the form being given.
- **AS level**: the standard results appear in the AS Further Mathematics core of all three boards; check your own board's AS specification for whether the method of differences is included, as it is mainly full A-level content.
- **Formulae booklets**: all three boards give $\sum r$, $\sum r^2$ and $\sum r^3$. None gives the method of differences.
- **STEP and MAT**: telescoping and comparison with telescoping series, as in the stretch problem, are favourite techniques.

# Connections
- **Proof by induction**: every closed form here can be verified by induction, and some questions ask for an induction proof of a sum found by differences.
- **Roots of polynomials**: power sums of roots, $\sum\alpha^k$, obey a recurrence much like the identities used to derive $\sum r^k$.
- **Integration**: $\sum r^2 \approx \frac{n^3}{3}$ mirrors $\int_0^n x^2\,dx = \frac{n^3}{3}$; the method of differences is the discrete version of the fundamental theorem of calculus ($\sum (f(r+1) - f(r))$ like $\int f'$).
- **Maclaurin series and convergence**: sums to infinity here are the first examples of convergent infinite series.
- **Algorithms**: closed forms give the running time of nested loops, such as $\sum_{i=1}^{n} i = \frac12 n(n+1)$ comparisons in a simple sort.

# Summary
- $\sum_{r=1}^{n} c = cn$; sums are linear; $\sum_{r=k}^{n} = \sum_1^n - \sum_1^{k-1}$; the number of terms is top $-$ bottom $+ 1$.
- $\sum r = \frac12 n(n+1)$, $\sum r^2 = \frac16 n(n+1)(2n+1)$, $\sum r^3 = \frac14 n^2(n+1)^2 = \left(\sum r\right)^2$.
- To sum a polynomial series: expand, split, substitute, take out the common factor, factorise.
- Method of differences: $\sum_{r=1}^{n}\big(f(r) - f(r+1)\big) = f(1) - f(n+1)$; with a gap of $k$, $k$ terms survive at each end.
- Partial fractions turn rational terms into differences. Write the first three and last two rows.
- A sum to infinity is the limit of $S_n$; give the reason the limit exists. Terms tending to 0 is necessary but not sufficient.
- Watch for disguised differences: $r \cdot r! = (r+1)! - r!$, $\ln\frac{r+1}{r}$, $\frac{1}{\sqrt r + \sqrt{r+1}}$, arctan identities.

# Sources
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure section 4, items 4.3 and 4.4: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- AQA A-level Further Mathematics (7367) specification, subject content, section D, items D3 and D4: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- OCR A Level Further Mathematics A (H245) specification, Pure Core.
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure "Series" and "Method of differences": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- Underground Mathematics (catalogue entry `underground`), series and telescoping resources: https://undergroundmathematics.org/
- STEP Support Programme (catalogue entry `step-support`), assignments on series and telescoping sums: https://step.maths.org/
- Every closed form and number in this lesson was checked with sympy (symbolic summation, partial fractions and limits) and exact fractions in Python.

# Retrieval
Q: What is $\sum_{r=1}^{n} c$ for a constant $c$?
A: $cn$.
Q: State $\sum r$, $\sum r^2$ and $\sum r^3$ from $1$ to $n$.
A: $\frac12 n(n+1)$, $\frac16 n(n+1)(2n+1)$, $\frac14 n^2(n+1)^2$.
Q: How do you find $\sum_{r=k}^{n} f(r)$ from sums starting at 1?
A: $\sum_{r=1}^{n} f(r) - \sum_{r=1}^{k-1} f(r)$.
Q: What is $\sum_{r=1}^{n} \big(f(r) - f(r+1)\big)$?
A: $f(1) - f(n+1)$.
Q: If the difference is $f(r) - f(r+2)$, how many terms survive?
A: Two at each end: $f(1) + f(2) - f(n+1) - f(n+2)$.
Q: Which identity derives $\sum r^2$ by differences?
A: $(r+1)^3 - r^3 = 3r^2 + 3r + 1$, summed from $1$ to $n$.
Q: What is $\sum_{r=1}^{n} \frac{1}{r(r+1)}$ and its sum to infinity?
A: $\frac{n}{n+1}$, tending to $1$.
Q: What is $\sum_{r=1}^{n} r \cdot r!$?
A: $(n+1)! - 1$, since $r \cdot r! = (r+1)! - r!$.
Q: Why is "terms tend to zero" not enough for convergence?
A: The harmonic series $\sum\frac1r$ has terms tending to 0 but its partial sums grow like $\ln n$ without limit.
Q: How many rows should you write in a method of differences answer?
A: The first three and the last two, so the cancellation and the survivors at both ends are visible.

# Questions
::: q mcq d1 id=sos-01 sec=2
What is $\displaystyle\sum_{r=1}^{n} 5$?
- [ ] $5$
- [x] $5n$
- [ ] $5(n+1)$
- [ ] $\frac52 n(n+1)$
- [ ] $n + 5$
--- explanation
There are $n$ terms, each equal to 5, so the sum is $5n$. Writing $5$ forgets that the term is repeated; $5(n+1)$ counts one term too many; $\frac52 n(n+1)$ is $5\sum r$.
:::

::: q mcq d2 id=sos-02 sec=2 kind=detail
Which expression equals $\displaystyle\sum_{r=5}^{20} f(r)$?
- [ ] $\sum_{r=1}^{20} f(r) - \sum_{r=1}^{5} f(r)$
- [x] $\sum_{r=1}^{20} f(r) - \sum_{r=1}^{4} f(r)$
- [ ] $\sum_{r=1}^{15} f(r)$
- [ ] $\sum_{r=1}^{16} f(r)$
--- explanation
The term $f(5)$ belongs to the sum, so the subtracted sum must stop at $4$. Subtracting up to $5$ removes $f(5)$. $\sum_{r=1}^{15} f(r)$ has one term too few and the wrong values of $r$; $\sum_{r=1}^{16} f(r)$ has the right number of terms but adds $f(1), \ldots, f(16)$ instead of $f(5), \ldots, f(20)$.
:::

::: q numeric d1 id=sos-03 sec=3 answer=44100 tol=0
Find $\displaystyle\sum_{r=1}^{20} r^3$.
--- explanation
$\frac14 \times 20^2 \times 21^2 = \frac14 \times 400 \times 441 = 44100$. Equivalently $(\sum r)^2 = 210^2$.
:::

::: q numeric d2 id=sos-04 sec=3 kind=detail answer=2485 tol=0
Find $\displaystyle\sum_{r=11}^{20} r^2$.
--- explanation
$\sum_1^{20} r^2 - \sum_1^{10} r^2 = \frac16(20)(21)(41) - \frac16(10)(11)(21) = 2870 - 385 = 2485$.
:::

::: q mcq d2 id=sos-05 sec=3 kind=detail
Which statement is true for every positive integer $n$?
- [ ] $\sum_{r=1}^{n} r^2 = \left(\sum_{r=1}^{n} r\right)^2$
- [x] $\sum_{r=1}^{n} r^3 = \left(\sum_{r=1}^{n} r\right)^2$
- [ ] $\sum_{r=1}^{n} r^3 = \left(\sum_{r=1}^{n} r^2\right)^{3/2}$
- [ ] $\sum_{r=1}^{n} r^3 = n \sum_{r=1}^{n} r^2$
--- explanation
$\frac14 n^2(n+1)^2 = \left(\frac12 n(n+1)\right)^2$ (Nicomachus's theorem). For $n = 2$: the first option gives $5$ against $9$; the third gives $9$ against $5^{3/2} \approx 11.2$; the fourth gives $9$ against $10$.
:::

::: q numeric d2 id=sos-06 sec=4 answer=1794 tol=0
Find $\displaystyle\sum_{r=1}^{12} (3r^2 - 2r)$.
--- explanation
$3 \times \frac16(12)(13)(25) - 2 \times \frac12(12)(13) = 3 \times 650 - 156 = 1794$.
:::

::: q written d2 id=sos-07 sec=4 marks=5
Using the standard results, show that $\displaystyle\sum_{r=1}^{n} (2r-1)^2 = \frac13 n(2n-1)(2n+1)$.
--- markscheme
- M1 Expands $(2r-1)^2 = 4r^2 - 4r + 1$ and splits the sum.
- M1 Uses $\sum r^2$ and $\sum r$ correctly.
- B1 Uses $\sum 1 = n$.
- M1 Takes out the factor $\frac13 n$ and simplifies the bracket to $4n^2 - 1$.
- A1 Reaches $\frac13 n(2n-1)(2n+1)$ with no errors.
--- model
$\sum(4r^2 - 4r + 1) = 4 \cdot \frac16 n(n+1)(2n+1) - 4 \cdot \frac12 n(n+1) + n = \frac13 n\big[2(n+1)(2n+1) - 6(n+1) + 3\big] = \frac13 n\big[4n^2 + 6n + 2 - 6n - 6 + 3\big] = \frac13 n(4n^2 - 1) = \frac13 n(2n-1)(2n+1)$.
--- explanation
Because of the constant term, the common factor is $\frac13 n$, not $\frac13 n(n+1)$. Check $n = 3$: $1 + 9 + 25 = 35 = \frac13 \cdot 3 \cdot 5 \cdot 7$.
:::

::: q mcq d2 id=sos-08 sec=4
$\displaystyle\sum_{r=1}^{n} r(r+1)$ equals which of these?
- [ ] $\frac12 n(n+1)(n+2)$
- [x] $\frac13 n(n+1)(n+2)$
- [ ] $\frac16 n(n+1)(2n+3)$
- [ ] $\frac14 n^2(n+1)^2$
--- explanation
$\sum r^2 + \sum r = \frac16 n(n+1)(2n+1) + \frac12 n(n+1) = \frac16 n(n+1)(2n+4) = \frac13 n(n+1)(n+2)$. Check $n = 1$: the sum is 2; the options give $3$, $2$, $\frac53$ and $1$, so only the second works.
:::

::: q numeric d3 id=sos-09 sec=4 answer=19270 tol=0
Find $\displaystyle\sum_{r=21}^{40} r^2$.
--- explanation
$\sum_1^{40} - \sum_1^{20} = \frac16(40)(41)(81) - 2870 = 22140 - 2870 = 19270$. Or use $\frac16 n(2n+1)(7n+1)$ with $n = 20$: $\frac16 \times 20 \times 41 \times 141 = 19270$.
:::

::: q mcq d2 id=sos-10 sec=5
For any function $f$, $\displaystyle\sum_{r=1}^{n} \big(f(r) - f(r+1)\big)$ equals
- [ ] $f(n+1) - f(1)$
- [x] $f(1) - f(n+1)$
- [ ] $f(1) - f(n)$
- [ ] $0$
--- explanation
All the middle values cancel, leaving the first positive term $f(1)$ and the last negative term $-f(n+1)$. The first option has the signs reversed; the third stops one term early; the sum is not zero because the end terms do not cancel.
:::

::: q numeric d1 id=sos-11 sec=5 answer=9 tol=0
Find $\displaystyle\sum_{r=1}^{99} \left(\sqrt{r+1} - \sqrt{r}\right)$.
--- explanation
It telescopes to $\sqrt{100} - \sqrt1 = 10 - 1 = 9$.
:::

::: q written d3 id=sos-12 sec=6 marks=6
Show that $\displaystyle\sum_{r=2}^{n} \frac{1}{r^2 - 1} = \frac34 - \frac{2n+1}{2n(n+1)}$.
--- markscheme
- M1 Partial fractions: $\frac{1}{r^2 - 1} = \frac{1}{2(r-1)} - \frac{1}{2(r+1)}$.
- A1 Correct partial fractions.
- M1 Writes rows from $r = 2$ and at the end, showing cancellation with a gap of 2.
- A1 Identifies survivors $1 + \frac12 - \frac1n - \frac{1}{n+1}$ (inside the factor $\frac12$).
- M1 Combines $\frac1n + \frac{1}{n+1} = \frac{2n+1}{n(n+1)}$.
- A1 Reaches the given answer.
--- model
$\frac{1}{(r-1)(r+1)} = \frac12\left(\frac{1}{r-1} - \frac{1}{r+1}\right)$. Rows: $r=2$: $1 - \frac13$; $r = 3$: $\frac12 - \frac14$; $r = 4$: $\frac13 - \frac15$; ...; $r = n-1$: $\frac{1}{n-2} - \frac1n$; $r = n$: $\frac{1}{n-1} - \frac{1}{n+1}$. Survivors: $1 + \frac12 - \frac1n - \frac{1}{n+1}$. Sum $= \frac12\left(\frac32 - \frac{2n+1}{n(n+1)}\right) = \frac34 - \frac{2n+1}{2n(n+1)}$.
--- explanation
Check $n = 2$: the single term is $\frac13$; the formula gives $\frac34 - \frac{5}{12} = \frac13$.
:::

::: q numeric d2 id=sos-13 sec=6 answer=0.98039 tol=0.00001
Find $\displaystyle\sum_{r=1}^{50} \frac{1}{r(r+1)}$ to 5 decimal places.
--- explanation
$\frac{n}{n+1}$ with $n = 50$ gives $\frac{50}{51} \approx 0.98039$.
:::

::: q mcq d2 id=sos-14 sec=6 kind=detail
Which terms survive in $\displaystyle\sum_{r=1}^{n} \left(\frac1r - \frac{1}{r+2}\right)$?
- [ ] $1 - \frac{1}{n+2}$
- [ ] $1 - \frac{1}{n+1}$
- [x] $1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}$
- [ ] $1 + \frac12 + \frac13 - \frac1n - \frac{1}{n+1} - \frac{1}{n+2}$
--- explanation
A gap of 2 leaves two terms at each end. The first two options act as if the gap were 1; the last is the pattern for a gap of 3.
:::

::: q numeric d2 id=sos-15 sec=7 answer=0.5 tol=0
Find $\displaystyle\sum_{r=1}^{\infty} \frac{1}{(2r-1)(2r+1)}$.
--- explanation
$S_n = \frac{n}{2n+1} = \frac{1}{2 + 1/n} \to \frac12$.
:::

::: q mcq d2 id=sos-16 sec=7 kind=detail
Which series has a finite sum to infinity?
- [ ] $\sum_{r=1}^{\infty} \frac1r$
- [ ] $\sum_{r=1}^{\infty} \ln\frac{r+1}{r}$
- [x] $\sum_{r=1}^{\infty} \frac{1}{r(r+2)}$
- [ ] $\sum_{r=1}^{\infty} \left(\sqrt{r+1} - \sqrt r\right)$
--- explanation
$\sum \frac{1}{r(r+2)}$ has partial sums tending to $\frac34$. The harmonic series diverges; $\sum \ln\frac{r+1}{r} = \ln(n+1) \to \infty$; $\sum(\sqrt{r+1} - \sqrt r) = \sqrt{n+1} - 1 \to \infty$. In all three the terms tend to 0, which shows that is not enough.
:::

::: q numeric d3 id=sos-17 sec=7 answer=0.25 tol=0
Find $\displaystyle\sum_{r=1}^{\infty} \frac{1}{r(r+1)(r+2)}$.
--- explanation
$S_n = \frac14 - \frac{1}{2(n+1)(n+2)} \to \frac14$ (Worked example 5).
:::

::: q written d3 id=sos-18 sec=8 marks=5
(a) Show that $(r+1)! - r! = r \cdot r!$. (b) Hence find $\displaystyle\sum_{r=1}^{n} r \cdot r!$ and evaluate it for $n = 6$.
--- markscheme
- M1 Writes $(r+1)! = (r+1) \cdot r!$.
- A1 Factorises to $r!\big((r+1) - 1\big) = r \cdot r!$.
- M1 Uses the method of differences with rows or a clear statement of cancellation.
- A1 $(n+1)! - 1$.
- B1 $5039$ for $n = 6$.
--- model
(a) $(r+1)! - r! = (r+1)r! - r! = r!\,(r + 1 - 1) = r \cdot r!$. (b) Rows: $2! - 1!$, $3! - 2!$, ..., $(n+1)! - n!$. All middle factorials cancel, so $\sum_{r=1}^{n} r \cdot r! = (n+1)! - 1$. For $n = 6$: $7! - 1 = 5039$.
--- explanation
Check $n = 3$: $1 + 4 + 18 = 23 = 4! - 1$.
:::

::: q numeric d2 id=sos-19 sec=8 answer=4.6052 tol=0.0001
Find $\displaystyle\sum_{r=1}^{99} \ln\left(\frac{r+1}{r}\right)$ to 4 decimal places.
--- explanation
$\ln(r+1) - \ln r$ telescopes to $\ln 100 - \ln 1 = \ln 100 \approx 4.6052$.
:::

::: q mcq d2 id=sos-20 sec=8
What is $\displaystyle\sum_{r=1}^{24} \frac{1}{\sqrt r + \sqrt{r+1}}$?
- [ ] $5$
- [x] $4$
- [ ] $\sqrt{24} - 1$
- [ ] $\frac{1}{5}$
--- explanation
Rationalising, each term is $\sqrt{r+1} - \sqrt r$, so the sum is $\sqrt{25} - \sqrt{1} = 4$. $5$ forgets to subtract $\sqrt1$; $\sqrt{24} - 1$ stops one term early; $\frac15$ treats the sum as a single fraction.
:::

::: q mcq d2 id=sos-21 sec=9 kind=detail
In a method of differences answer, which rows should you write to earn the method mark reliably?
- [ ] Only the first row and the answer
- [ ] The first three rows only
- [x] The first three rows and the last two rows
- [ ] Every row from $r = 1$ to $r = n$
--- explanation
The examiner needs to see cancellation at both ends, because the surviving terms at the end are part of the answer. Every row is impossible for general $n$; the first rows alone do not show what survives at the end.
:::

::: q numeric d1 id=sos-22 sec=1 kind=detail answer=5050 tol=0
Gauss's pairing: find $1 + 2 + \cdots + 100$.
--- explanation
50 pairs each summing to 101, or $\frac12 \times 100 \times 101 = 5050$.
:::

::: q numeric d1 id=sos-23 sec=4 kind=detail answer=495 tol=0
From Worked example 1, what is $\displaystyle\sum_{r=1}^{10} r(r+2)$?
--- explanation
$\frac16 \times 10 \times 11 \times 27 = 495$.
:::

::: q numeric d3 id=sos-24 sec=7 kind=detail answer=99 tol=0
From Worked example 4, what is the smallest $n$ for which $\displaystyle\sum_{r=1}^{n} \frac{1}{r(r+2)} > 0.74$?
--- explanation
The inequality becomes $n^2 - 97n - 148 > 0$, with positive root about $98.5$; $S_{98} \approx 0.73995$ and $S_{99} \approx 0.74005$, so $n = 99$.
:::
