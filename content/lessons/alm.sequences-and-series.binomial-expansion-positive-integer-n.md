---
id: alm.sequences-and-series.binomial-expansion-positive-integer-n
title: Binomial expansion (positive integer n)
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Expand $(a + b)^n$ for small positive integers $n$ using Pascal's triangle, and explain why each entry is the sum of the two above it.
- Use the notations $n!$ and $\binom{n}{r}$ (also written ${}^nC_r$), know that $0! = 1$, and calculate binomial coefficients by hand and by calculator.
- State and prove the binomial theorem $(a + b)^n = \sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r$ by counting.
- Expand $(a + bx)^n$ in ascending powers of $x$, handling negative and fractional terms without sign errors.
- Find a specific term or coefficient, including the term independent of $x$ and coefficients in products such as $(2 - x)(1 + 3x)^5$.
- Use a truncated expansion to approximate a power such as $1.01^{10}$, and judge how accurate it is.
- Find unknown constants and powers from given coefficients, and link binomial coefficients to binomial probabilities.

# Prerequisites
- Expanding brackets and collecting like terms, and the laws of indices, including $\left(\frac{2}{x}\right)^3 = \frac{8}{x^3}$.
- Solving linear and quadratic equations, and simultaneous equations.
- Basic counting: if one choice can be made in $m$ ways and a second in $n$ ways, the pair can be made in $mn$ ways.
- Sigma notation $\sum$ is helpful but is explained where it is used.

# Why the binomial expansion matters
A **binomial** is an expression with two terms, such as $a + b$, $1 + x$ or $3 - 2x$. The binomial expansion answers one question: what do you get when you multiply out $(a + b)^n$? For $n = 2$ you know the answer, $a^2 + 2ab + b^2$. For $n = 3$ you can do it in a minute. For $n = 10$, multiplying out ten brackets one at a time would take a page and almost certainly contain a mistake. The binomial theorem writes down the answer directly, term by term, and lets you jump straight to any single term you need, such as the coefficient of $x^7$ in $(2 - 3x)^{12}$, without expanding anything else.

It matters well beyond algebra practice.

- **Approximation.** $(1 + x)^n \approx 1 + nx$ when $x$ is small. That one line is how compound interest is estimated in your head, how engineers linearise formulae, and the start of the Taylor series you meet in Further Mathematics.
- **Probability.** The binomial distribution, $P(X = r) = \binom{n}{r}p^r(1 - p)^{n - r}$, is named after this theorem: the probabilities are exactly the terms of $(q + p)^n$ with $q = 1 - p$. The statistics part of the course relies on it.
- **Counting.** $\binom{n}{r}$ counts the ways to choose $r$ things from $n$. It turns up in combinatorics, in algorithms (how many subsets, how many paths through a grid), and throughout Discrete Mathematics at university.
- **Calculus.** The derivative of $x^n$ is found from first principles by expanding $(x + h)^n$ with the binomial theorem: the $nx^{n-1}h$ term is the only one that survives.
- **The next lesson.** Newton's great discovery was that the same formula works, as an infinite series, for negative and fractional $n$, such as $(1 + x)^{-1}$ and $\sqrt{1 + x}$. That is A level (second year) content, and everything there builds on this lesson.

**Where it is examined.** The expansion for positive integer $n$ is **AS content** on all three boards: AQA 7357 statement D1, Edexcel 9MA0 Topic 4.1, OCR H240 statements 1.04a and 1.04b. Each board's formula booklet gives the expansion of $(a + b)^n$ with $\binom{n}{r}$, so you never need to memorise the formula, only to use it fluently and accurately. Questions are typically 4 to 8 marks: "find the first four terms in ascending powers of $x$", then "hence estimate" or "find the coefficient of $x^2$ in $(2 - x)(\ldots)^n$", or "given that the coefficient of $x^2$ is 189, find $n$".

Pause and predict: without expanding, how many terms does $(a + b)^{10}$ have when fully multiplied out and simplified? (Eleven: $a^{10}, a^9b, a^8b^2, \ldots, b^{10}$. The power of $b$ runs from 0 to 10, which is 11 values. In general $(a + b)^n$ has $n + 1$ terms.)

# Expanding brackets and Pascal's triangle
Start by expanding the first few powers and look for the pattern.
$$\begin{aligned}
(a + b)^0 &= 1\\
(a + b)^1 &= a + b\\
(a + b)^2 &= a^2 + 2ab + b^2\\
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3\\
(a + b)^4 &= a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4
\end{aligned}$$
Two patterns are visible immediately.

1. **The powers.** In each term the powers of $a$ and $b$ add up to $n$. The power of $a$ goes down from $n$ to 0 while the power of $b$ goes up from 0 to $n$.
2. **The coefficients.** Reading them off row by row gives
$$1;\quad 1\ 1;\quad 1\ 2\ 1;\quad 1\ 3\ 3\ 1;\quad 1\ 4\ 6\ 4\ 1.$$

Arranged as a triangle, these are the first rows of **Pascal's triangle**. Each row starts and ends with 1, and every other entry is **the sum of the two entries diagonally above it**. So the next row is $1,\ 1 + 4,\ 4 + 6,\ 6 + 4,\ 4 + 1,\ 1$, which is $1\ 5\ 10\ 10\ 5\ 1$, and the row after that is $1\ 6\ 15\ 20\ 15\ 6\ 1$.

::: viz svg | Pascal's triangle, rows 0 to 6. Row $n$ holds the coefficients of $(a + b)^n$. Find the two 10s in row 5 and see that they add to the 20 below them: that is Pascal's rule. Then add up each row and notice you get 1, 2, 4, 8, 16, 32, 64. Can you say why, by putting $a = b = 1$?
<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15" text-anchor="middle">
  <text x="160" y="25" fill="currentColor">1</text>
  <text x="140" y="57" fill="currentColor">1</text><text x="180" y="57" fill="currentColor">1</text>
  <text x="120" y="89" fill="currentColor">1</text><text x="160" y="89" fill="currentColor">2</text><text x="200" y="89" fill="currentColor">1</text>
  <text x="100" y="121" fill="currentColor">1</text><text x="140" y="121" fill="currentColor">3</text><text x="180" y="121" fill="currentColor">3</text><text x="220" y="121" fill="currentColor">1</text>
  <text x="80" y="153" fill="currentColor">1</text><text x="120" y="153" fill="currentColor">4</text><text x="160" y="153" fill="currentColor">6</text><text x="200" y="153" fill="currentColor">4</text><text x="240" y="153" fill="currentColor">1</text>
  <text x="60" y="185" fill="currentColor">1</text><text x="100" y="185" fill="currentColor">5</text><text x="140" y="185" fill="currentColor" font-weight="bold">10</text><text x="180" y="185" fill="currentColor" font-weight="bold">10</text><text x="220" y="185" fill="currentColor">5</text><text x="260" y="185" fill="currentColor">1</text>
  <text x="40" y="217" fill="currentColor">1</text><text x="80" y="217" fill="currentColor">6</text><text x="120" y="217" fill="currentColor">15</text><text x="160" y="217" fill="currentColor" font-weight="bold">20</text><text x="200" y="217" fill="currentColor">15</text><text x="240" y="217" fill="currentColor">6</text><text x="280" y="217" fill="currentColor">1</text>
  <rect x="122" y="168" width="76" height="24" rx="8" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>
  <line x1="146" y1="192" x2="156" y2="202" stroke="currentColor" stroke-width="1.5"/>
  <line x1="174" y1="192" x2="164" y2="202" stroke="currentColor" stroke-width="1.5"/>
  <text x="300" y="185" fill="currentColor" font-size="12">row 5</text>
  <text x="300" y="217" fill="currentColor" font-size="12">row 6</text>
  <text x="160" y="244" fill="currentColor" font-size="12">10 + 10 = 20</text>
</svg>
:::

**Why the addition rule works.** Write $(a + b)^{n+1} = (a + b)(a + b)^n$. Each term of $(a + b)^{n+1}$ with $b^r$ in it, namely $a^{n+1-r}b^r$, can be made in exactly two ways:

- $a$ times the term $a^{n-r}b^r$ of $(a + b)^n$, or
- $b$ times the term $a^{n+1-r}b^{r-1}$ of $(a + b)^n$.

So its coefficient is the sum of two coefficients from the row above: the one in the same position and the one just before it. In the triangle, those are the two entries diagonally above. That is the whole reason for Pascal's rule; it is just the distributive law.

For example, $(a + b)^4 = (a + b)(a^3 + 3a^2b + 3ab^2 + b^3)$. The $a^2b^2$ terms come from $a \times 3ab^2$ and $b \times 3a^2b$, giving $3 + 3 = 6$. Exactly the 6 in row 4.

**Using the triangle.** For small $n$ (up to about 6) the triangle is the quickest source of coefficients. To expand $(1 + x)^5$, read row 5 and attach the powers:
$$(1 + x)^5 = 1 + 5x + 10x^2 + 10x^3 + 5x^4 + x^5.$$
Note the row numbering: the top "1" is **row 0**, so row $n$ has $n + 1$ entries. Counting the top as row 1 is a classic way to expand with the wrong coefficients.

**Patterns in the triangle.** The rows are symmetric (reading backwards gives the same numbers), because swapping $a$ and $b$ does not change $(a + b)^n$. Each row adds to $2^n$, because putting $a = b = 1$ gives $(1 + 1)^n = 2^n$ = the sum of the coefficients. Putting $a = 1$, $b = -1$ gives $0^n = 0$, so the alternating sums $1 - 4 + 6 - 4 + 1$ are zero. Setting variables to clever values like this is a technique examiners love.

Pause and predict: what are the coefficients of $(a + b)^7$? (Row 7 is $1\ 7\ 21\ 35\ 35\ 21\ 7\ 1$, from row 6 by adding neighbours: $1 + 6 = 7$, $6 + 15 = 21$, $15 + 20 = 35$, then symmetric. They add to $2^7 = 128$, a good check.)

# Factorials and binomial coefficients
Pascal's triangle is slow for large $n$: to get row 20 you would need rows 1 to 19 first. A formula for each entry is needed, and it comes from counting.

**Factorials.** For a positive integer $n$,
$$n! = n \times (n - 1) \times (n - 2) \times \cdots \times 2 \times 1,$$
read "$n$ factorial". So $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$. Factorials grow astonishingly fast: $10! = 3\,628\,800$ and $20!$ is about $2.4 \times 10^{18}$.

$n!$ counts the **arrangements** of $n$ different objects in a row: $n$ choices for the first place, then $n - 1$ for the second, and so on down to 1 for the last.

**Why $0! = 1$.** The definition as a product does not cover $n = 0$, so we define $0! = 1$. There are three good reasons, which all agree:

1. The rule $n! = n \times (n - 1)!$ holds for $n \ge 2$; asking it to hold for $n = 1$ as well gives $1! = 1 \times 0!$, so $0! = 1$.
2. There is exactly one way to arrange no objects: do nothing.
3. It makes the formula for $\binom{n}{r}$ below give the right answers at the ends of each row, $\binom{n}{0} = \binom{n}{n} = 1$.

**Binomial coefficients.** The number of ways of choosing $r$ objects from $n$ different objects, when the order of choosing does not matter, is written
$$\binom{n}{r} \quad\text{or}\quad {}^nC_r, \qquad\text{read "$n$ choose $r$"}.$$
The specifications use both notations; your calculator has an $nCr$ button.

**The formula and its proof.** Count the ways to choose $r$ objects from $n$ *in order*: $n$ choices for the first, $n - 1$ for the second, down to $n - r + 1$ for the $r$th, giving
$$n(n - 1)(n - 2)\cdots(n - r + 1) = \frac{n!}{(n - r)!}$$
ordered selections. But each *unordered* group of $r$ objects has been counted once for each of its $r!$ orderings. Dividing,
$$\binom{n}{r} = \frac{n!}{r!\,(n - r)!}.$$

**Computing by hand.** Cancel before multiplying. Use the "top" form:
$$\binom{n}{r} = \frac{n(n - 1)\cdots(n - r + 1)}{r!},$$
which has $r$ factors on top and $r!$ below. So
$$\binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120, \qquad \binom{7}{3} = \frac{7 \times 6 \times 5}{6} = 35.$$
The first few are worth knowing on sight: $\binom{n}{1} = n$ and $\binom{n}{2} = \frac{n(n - 1)}{2}$. These two appear in every "find $n$" question.

**Two key properties.**

*Symmetry:* $\binom{n}{r} = \binom{n}{n - r}$. Algebraically, swapping $r$ and $n - r$ in $\frac{n!}{r!(n - r)!}$ changes nothing. In words, choosing which $r$ objects to take is the same as choosing which $n - r$ to leave. So $\binom{20}{17} = \binom{20}{3} = 1140$, which is far easier to compute.

*Pascal's rule:* $\binom{n}{r} + \binom{n}{r + 1} = \binom{n + 1}{r + 1}$. Algebraic proof, using a common denominator $(r + 1)!\,(n - r)!$:
$$\frac{n!}{r!(n - r)!} + \frac{n!}{(r + 1)!(n - r - 1)!} = \frac{n!\,(r + 1) + n!\,(n - r)}{(r + 1)!\,(n - r)!} = \frac{n!\,(n + 1)}{(r + 1)!\,(n - r)!} = \frac{(n + 1)!}{(r + 1)!\,(n - r)!},$$
which is $\binom{n + 1}{r + 1}$. Counting proof: to choose $r + 1$ people from $n + 1$, fix one person, Sam. Either Sam is chosen (then choose $r$ more from the other $n$: $\binom{n}{r}$ ways) or not (choose all $r + 1$ from the other $n$: $\binom{n}{r + 1}$ ways). The two proofs say the same thing in two languages, and the second shows *why* it is true.

So the entries of Pascal's triangle are the binomial coefficients: both start with 1 at the ends and obey the same addition rule, so they are equal throughout. Row $n$ of the triangle is $\binom{n}{0}, \binom{n}{1}, \ldots, \binom{n}{n}$.

Pause and predict: what is $\binom{12}{10}$? (By symmetry it equals $\binom{12}{2} = \frac{12 \times 11}{2} = 66$. Recognising symmetry saves you from computing $\frac{12!}{10!\,2!}$ the long way.)

# The binomial theorem
**Statement.** For any positive integer $n$,
$$(a + b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + \binom{n}{r}a^{n-r}b^r + \cdots + \binom{n}{n}b^n,$$
or in sigma notation
$$(a + b)^n = \sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r.$$
This is the form given in the formula booklets (with $n \in \mathbb N$). The expansion has $n + 1$ terms and is valid for **all** values of $a$ and $b$: it is an identity, not an approximation.

**Proof by counting.** This is the hardest idea in the lesson and the most beautiful, so here it is step by step.

::: viz steps | Why the coefficients are $\binom{n}{r}$, shown for the $a^2b^2$ term of $(a + b)^4$ and then in general. Before each step, predict how many ways there will be.
**Write out the brackets.** $(a + b)^4 = (a + b)(a + b)(a + b)(a + b)$. Multiplying out means: from **each** bracket pick either $a$ or $b$, multiply your four picks together, and add up the results over all $2^4 = 16$ ways of picking.
--- step
**Which picks give $a^2b^2$?** Exactly those that pick $b$ from two brackets and $a$ from the other two. Writing the picks in bracket order, they are
$$aabb,\ abab,\ abba,\ baab,\ baba,\ bbaa.$$
That is 6 ways, so the coefficient of $a^2b^2$ is 6.
--- step
**Count without listing.** A pick that gives $a^2b^2$ is decided entirely by **which 2 of the 4 brackets** supply a $b$. The number of ways to choose 2 brackets from 4 is $\binom{4}{2} = \frac{4 \times 3}{2} = 6$. Same answer, no list.
--- step
**In general.** In $(a + b)^n$, a pick produces $a^{n-r}b^r$ exactly when $b$ comes from $r$ of the $n$ brackets and $a$ from the rest. There are $\binom{n}{r}$ ways to choose those $r$ brackets, so
$$(a + b)^n = \sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r. \qquad\blacksquare$$
:::

**A second proof, by induction.** Pascal's triangle starts with row 0 as "1", matching $(a + b)^0 = 1$. The argument in the Pascal's triangle section showed that the coefficients of $(a + b)^{n+1}$ come from those of $(a + b)^n$ by Pascal's rule, and Pascal's rule is exactly what $\binom{n}{r}$ satisfies. So if the coefficients of $(a + b)^n$ are $\binom{n}{r}$, the coefficients of $(a + b)^{n+1}$ are $\binom{n + 1}{r}$. Starting from $n = 0$, this climbs to every $n$. That is proof by mathematical induction, which you meet formally in Further Mathematics; the counting proof is the one to understand now.

**The general term.** The term containing $b^r$ is
$$T_{r+1} = \binom{n}{r}a^{n-r}b^r.$$
It is the $(r + 1)$th term, because the first term has $r = 0$. "The fourth term of $(a + b)^9$" is the $r = 3$ term, $\binom{9}{3}a^6b^3 = 84a^6b^3$. Mixing up "$r$th term" and "the term in $b^r$" is a common error; use the power of $b$, not the position, whenever you can.

**The special case $(1 + x)^n$.** Putting $a = 1$ and $b = x$:
$$(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \frac{n(n - 1)(n - 2)}{3!}x^3 + \cdots + x^n.$$
This is also in the formula booklets. The coefficients are written in the "top" form $\frac{n(n - 1)\cdots}{r!}$, which is the form that will extend to non-integer $n$ in the next lesson. For a positive integer $n$ the series stops by itself: once the top contains the factor $(n - n) = 0$, every later coefficient is zero.

Pause and predict: what is the $x^3$ term of $(1 + x)^{10}$? ($\frac{10 \times 9 \times 8}{3!}x^3 = 120x^3$. The coefficient is $\binom{10}{3} = 120$, as computed earlier.)

# Expanding (a + bx)^n
Most exam questions use binomials like $(2 - 3x)^4$ or $\left(3 - \frac{x}{2}\right)^6$. The method is the theorem with $a$ and $b$ replaced by whole terms, **including their signs and coefficients**.

**Method.**

1. Identify the two terms, with signs: in $(2 - 3x)^4$, the first is $2$ and the second is $(-3x)$.
2. Write each term of the expansion as coefficient $\times$ (first)$^{n-r}$ $\times$ (second)$^r$, **with brackets** around the second term.
3. Simplify each term separately, then write the answer in the order asked for (usually ascending powers of $x$).

For $(2 - 3x)^4$, with coefficients $1, 4, 6, 4, 1$:
$$\begin{aligned}
(2 - 3x)^4 &= 2^4 + 4(2^3)(-3x) + 6(2^2)(-3x)^2 + 4(2)(-3x)^3 + (-3x)^4\\
&= 16 + 4 \cdot 8 \cdot (-3x) + 6 \cdot 4 \cdot 9x^2 + 4 \cdot 2 \cdot (-27x^3) + 81x^4\\
&= 16 - 96x + 216x^2 - 216x^3 + 81x^4.
\end{aligned}$$

Three things to notice.

- **The signs alternate.** Odd powers of $(-3x)$ are negative and even powers positive. If your expansion of $(a - bx)^n$ does not alternate in sign, something has gone wrong.
- **The brackets matter.** $(-3x)^2 = 9x^2$, not $-3x^2$ and not $3x^2$. The most common error in this whole topic is writing $-3x^2$ for $(-3x)^2$, which squares only the $x$.
- **Checks.** Put $x = 1$: the left side is $(2 - 3)^4 = 1$ and the right side is $16 - 96 + 216 - 216 + 81 = 1$. The check takes ten seconds and catches most slips.

**Fractions.** Treat fractional coefficients the same way: $\left(-\frac{x}{2}\right)^3 = -\frac{x^3}{8}$. Keep them as fractions rather than decimals.

**Terms with $x$ in both places.** Expansions such as $\left(x + \frac{2}{x}\right)^4$ have $x$ in both terms, and powers combine by the laws of indices:
$$\left(x + \frac2x\right)^4 = x^4 + 4x^3\left(\frac2x\right) + 6x^2\left(\frac2x\right)^2 + 4x\left(\frac2x\right)^3 + \left(\frac2x\right)^4 = x^4 + 8x^2 + 24 + \frac{32}{x^2} + \frac{16}{x^4}.$$
The middle term, 24, has no $x$ at all: it is the **term independent of $x$**, a favourite question in the next section.

**Taking out a factor.** $(a + bx)^n = a^n\left(1 + \frac{b}{a}x\right)^n$. For positive integer $n$ either form works, but for the next lesson (rational $n$) the expansion is only known for the form $(1 + \ldots)^n$, so getting used to $(2 + 3x)^5 = 32\left(1 + \frac32x\right)^5$ now is good preparation. Remember that the factor outside is $a^n$, not $a$.

**Ascending and descending powers.** "Ascending powers of $x$" means starting with the constant term and going up: $16 - 96x + 216x^2 - \cdots$. "Descending" starts with the highest power. "The first four terms in ascending powers" means the constant, $x$, $x^2$ and $x^3$ terms.

Pause and predict: what is the coefficient of $x^2$ in $\left(2 - \frac{x}{4}\right)^6$? ($\binom62 \cdot 2^4 \cdot \left(-\frac14\right)^2 = 15 \times 16 \times \frac{1}{16} = 15$. The sign is positive because the power of the negative term is even.)

# Finding a particular term or coefficient
Often you need only one term. Write the **general term**, simplify its power of $x$, and choose $r$ to give the power you want. Never expand the whole thing.

**A coefficient in $(a + bx)^n$.** The coefficient of $x^4$ in $(3 - 2x)^7$: the general term is $\binom7r 3^{7-r}(-2x)^r$, and $x^4$ needs $r = 4$:
$$\binom74 \cdot 3^3 \cdot (-2)^4 = 35 \times 27 \times 16 = 15\,120.$$

**Coefficient versus term.** The *term* in $x^4$ is $15\,120x^4$; the *coefficient* of $x^4$ is $15\,120$. Give exactly what is asked.

**The term independent of $x$.** When $x$ appears in both parts, the general term's power of $x$ depends on $r$. In $\left(x^2 - \frac{2}{x}\right)^9$, the general term is
$$\binom9r (x^2)^{9-r}\left(-\frac2x\right)^r = \binom9r (-2)^r x^{18 - 2r - r} = \binom9r(-2)^r x^{18 - 3r}.$$
Independent of $x$ means the power is zero: $18 - 3r = 0$, so $r = 6$, and the term is $\binom96(-2)^6 = 84 \times 64 = 5376$. If the equation for $r$ has no whole-number solution between 0 and $n$, there is no such term, and that is a legitimate answer.

**Products of a bracket and an expansion.** To find the coefficient of $x^2$ in $(2 - x)(1 + 3x)^5$, you need only the terms of $(1 + 3x)^5$ up to $x^2$:
$$(1 + 3x)^5 = 1 + 15x + 90x^2 + \cdots.$$
An $x^2$ term in the product comes from $2 \times 90x^2$ or $(-x) \times 15x$. So the coefficient is $2 \times 90 - 15 = 165$. The method is: list which pairs of terms multiply to give the power you want, and add their contributions. This is a very common second part to a question, often introduced with "hence".

**Spotting a simpler product.** $(1 + x)^6(1 - x)^6 = \left((1 + x)(1 - x)\right)^6 = (1 - x^2)^6$. Its coefficient of $x^4$ is $\binom62 = 15$ and of $x^3$ is 0, which would be very slow to get by multiplying two expansions. Always look for this kind of simplification before expanding.

**Two binomials with a sum.** Questions sometimes ask you to simplify $(1 + \sqrt2)^4 + (1 - \sqrt2)^4$. In the two expansions, the terms with odd powers of $\sqrt2$ are equal and opposite and cancel, and the even ones double. The stretch problem develops this idea.

Pause and predict: what is the term independent of $x$ in $\left(2x + \frac1x\right)^6$? (General term $\binom6r(2x)^{6-r}x^{-r} = \binom6r2^{6-r}x^{6-2r}$; $r = 3$ gives $20 \times 8 = 160$.)

# Approximations using the expansion
When $x$ is small, the powers $x^2, x^3, \ldots$ are very much smaller, so the first few terms of $(1 + x)^n$ give an excellent approximation:
$$(1 + x)^n \approx 1 + nx + \frac{n(n - 1)}{2}x^2 \quad\text{for small } x.$$
With $x = 0.01$, each power is a hundred times smaller than the last: $x^2 = 0.0001$, $x^3 = 0.000001$.

**Example.** Estimate $1.01^{10}$. Take $x = 0.01$ in $(1 + x)^{10} = 1 + 10x + 45x^2 + 120x^3 + \cdots$:
$$1.01^{10} \approx 1 + 0.1 + 0.0045 + 0.00012 = 1.10462.$$
The true value is $1.104622\ldots$, so four terms give 5 decimal places correctly. The next term, $210x^4 = 0.0000021$, tells you the size of the error.

**Choosing the substitution.** The question usually tells you which expansion to use; you must choose the value of $x$ that turns it into the number wanted. To estimate $0.995^{10}$ from $\left(1 - \frac{x}{4}\right)^{10}$, solve $1 - \frac{x}{4} = 0.995$, so $x = 0.02$. A common error is substituting $x = 0.995$ or $x = 0.005$: always solve for $x$ from the bracket.

**Other bases.** To estimate $2.01^5$, use $(2 + x)^5 = 32 + 80x + 80x^2 + \cdots$ with $x = 0.01$: $32 + 0.8 + 0.008 = 32.808$. The true value is $32.80804\ldots$.

::: viz plot x=-1:1 y=-1:4 | The graph of $y = (1 + x)^n$ with its two simplest approximations, the line $y = 1 + nx$ and the parabola $y = 1 + nx + \frac{n(n-1)}{2}x^2$. Start at $n = 5$. Notice that near $x = 0$ all three curves are almost indistinguishable, and that the parabola stays close for longer than the line. Now increase n and see the approximations peel away from the curve sooner: for larger $n$, $x$ has to be smaller for the approximation to be good.
y = (1 + x)^n
y = 1 + n*x
y = 1 + n*x + n*(n - 1)/2*x^2
param n = 5 [1, 10]
:::

**How good is the approximation?** Two things control the accuracy: how small $x$ is, and how big the coefficients are. Coefficients like $\binom{n}{2}$ grow with $n$, so for large $n$ you need smaller $x$. A rough rule: the first neglected term estimates the error. If that term is not small, the approximation is poor, even though the full expansion is still exactly right.

**Why not use a calculator?** In the exam you are asked to use the expansion to show understanding, and to see *why* the answer is near what it is. In practice, the same reasoning is how scientists simplify formulae: $(1 + x)^n \approx 1 + nx$ is the step behind many results in physics. It also explains percentage changes: a 1% rise ten years running is approximately, but slightly more than, a 10% rise overall, and the extra $0.0045 + \cdots$ is the compound interest.

Pause and predict: use the first three terms of $(1 - x)^6$ to estimate $0.98^6$. ($(1 - x)^6 \approx 1 - 6x + 15x^2$ with $x = 0.02$: $1 - 0.12 + 0.006 = 0.886$. The true value is $0.88584\ldots$; the next term, $-20x^3 = -0.00016$, accounts for nearly all the difference.)

# The link to binomial probabilities
Suppose a trial succeeds with probability $p$ and fails with probability $q = 1 - p$, and you repeat it $n$ times independently. Let $X$ be the number of successes. Then
$$P(X = r) = \binom{n}{r}p^r q^{n - r}, \qquad r = 0, 1, \ldots, n.$$
This is the **binomial distribution** $B(n, p)$, and the reason for its name is now clear.

**Why $\binom{n}{r}$?** Any particular sequence with $r$ successes and $n - r$ failures, such as SSFSF..., has probability $p^rq^{n - r}$, by independence. The number of such sequences is the number of ways to choose which $r$ of the $n$ trials are the successes: $\binom{n}{r}$. This is exactly the bracket-choosing argument of the binomial theorem, with "pick $b$" replaced by "success".

**The probabilities add to 1.** By the binomial theorem,
$$\sum_{r=0}^{n}\binom{n}{r}p^rq^{n - r} = (q + p)^n = 1^n = 1.$$
So the probabilities of the binomial distribution are precisely the terms of the expansion of $(q + p)^n$. It is the binomial theorem that guarantees they form a valid distribution.

**Example.** Each of 10 independent seeds germinates with probability 0.3. The probability that exactly 3 germinate is
$$\binom{10}{3}(0.3)^3(0.7)^7 = 120 \times 0.027 \times 0.0823543 \approx 0.2668.$$

::: viz distribution dist=binomial n=10 p=0.3 a=3 b=3 | The binomial distribution $B(10, 0.3)$, with the bar for exactly 3 successes shaded. Its height is $\binom{10}{3}(0.3)^3(0.7)^7 \approx 0.2668$, the fourth term of $(0.7 + 0.3)^{10}$. Change p to 0.5 and notice the bars become symmetric, just like row 10 of Pascal's triangle, because every term then has the same factor $0.5^{10}$ and only the binomial coefficients differ.
:::

**When $p = \frac12$.** Each probability is $\binom{n}{r}\left(\frac12\right)^n$, so the shape of the distribution is exactly the shape of row $n$ of Pascal's triangle, scaled down by $2^n$. Ten fair coins land with exactly 5 heads with probability $\frac{252}{1024} \approx 0.246$.

You will study the binomial distribution in full in the statistics part of the course. AQA and OCR mention this link explicitly in the pure content (D1 and 1.04b); Edexcel's 4.1 says the same.

Pause and predict: if $X \sim B(8, 0.25)$, what is $P(X = 2)$? ($\binom82(0.25)^2(0.75)^6 = 28 \times 0.0625 \times 0.17798 \approx 0.3115$.)

# How binomial expansions are examined
Questions fall into a small number of types. Here is the method for each.

**"Find the first four terms, in ascending powers of $x$, of the binomial expansion of $(a + bx)^n$, giving each term in its simplest form."** Write each term with brackets, simplify separately, then present them in order. Coefficients from the calculator's $nCr$ button are fine. A typical mark scheme: M1 for the correct binomial coefficient with the correct power of $x$ in at least two terms, B1 for the first term $a^n$, A1 A1 for the remaining terms.

**"Hence find the coefficient of $x^k$ in $(c + dx)(a + bx)^n$."** List the pairs that give $x^k$ and add. Use the terms you already found.

**"Use your expansion to estimate ..."** Solve for the value of $x$ that makes the bracket equal the given number, substitute into your terms, and give the answer to the accuracy asked. If asked to comment on accuracy, say that $x$ is small so higher powers are negligible, or compare with the calculator value.

**"Given that the coefficient of $x^2$ is 189, find $n$ (or $k$)."** Write the coefficient in terms of the unknown, using $\binom n2 = \frac{n(n - 1)}{2}$, form an equation and solve. When $n$ is unknown you get a quadratic in $n$; reject any root that is not a positive integer, and say why. When a constant $k$ is unknown and squared, check whether the question says $k > 0$.

**"Two coefficients are in a given ratio" or "two coefficients are equal".** Write both in terms of the unknown and form an equation; cancel common factors before expanding.

**"Find the term independent of $x$."** General term, simplify the power of $x$, set it to 0, solve for $r$.

**"Show that $(1 + \sqrt3)^n + (1 - \sqrt3)^n$ is an integer"** or similar. Expand both; odd powers of the surd cancel.

**Validity.** For positive integer $n$, the expansion is finite and **valid for all $x$**. (Contrast the next lesson, where for other $n$ the series is infinite and valid only for $|bx| < |a|$.) If a question about approximation asks why the estimate is good, the answer is about the size of $x$, not about validity.

Pause and predict: the coefficient of $x^2$ in $(1 + kx)^6$ is 60, and $k > 0$. What is $k$? ($\binom62k^2 = 15k^2 = 60$ gives $k^2 = 4$; with $k > 0$, $k = 2$. Without the condition, $k = -2$ is equally valid.)

# Worked examples
::: example d1 | A full expansion using Pascal's triangle
Expand $(1 + 2x)^5$ fully, in ascending powers of $x$.
--- solution
Row 5 of Pascal's triangle is $1, 5, 10, 10, 5, 1$. With first term 1 and second term $(2x)$:
$$\begin{aligned}
(1 + 2x)^5 &= 1 + 5(2x) + 10(2x)^2 + 10(2x)^3 + 5(2x)^4 + (2x)^5\\
&= 1 + 10x + 40x^2 + 80x^3 + 80x^4 + 32x^5.
\end{aligned}$$
*Check:* at $x = 1$, $3^5 = 243$, and $1 + 10 + 40 + 80 + 80 + 32 = 243$. Correct.

*Mark scheme notes:* M1 for the correct coefficients with the correct powers of $(2x)$; A1 for each pair of correct simplified terms. The common slip is $10(2x)^2 = 20x^2$, from forgetting to square the 2.
:::

::: example d2 | First four terms with a negative fraction
Find the first four terms, in ascending powers of $x$, of the binomial expansion of $\left(3 - \frac{x}{2}\right)^6$, giving each coefficient in its simplest form.
--- solution
The terms are $\binom6r 3^{6-r}\left(-\frac x2\right)^r$ for $r = 0, 1, 2, 3$, with $\binom60 = 1$, $\binom61 = 6$, $\binom62 = 15$, $\binom63 = 20$.
$$\begin{aligned}
r = 0:&\quad 3^6 = 729\\
r = 1:&\quad 6 \times 3^5 \times \left(-\tfrac x2\right) = 6 \times 243 \times \left(-\tfrac12\right)x = -729x\\
r = 2:&\quad 15 \times 3^4 \times \left(-\tfrac x2\right)^2 = 15 \times 81 \times \tfrac14x^2 = \tfrac{1215}{4}x^2\\
r = 3:&\quad 20 \times 3^3 \times \left(-\tfrac x2\right)^3 = 20 \times 27 \times \left(-\tfrac18\right)x^3 = -\tfrac{135}{2}x^3
\end{aligned}$$
So
$$\left(3 - \frac x2\right)^6 = 729 - 729x + \frac{1215}{4}x^2 - \frac{135}{2}x^3 + \cdots.$$
*Checks:* the signs alternate, as they must for a negative second term. The fractions are in lowest terms ($1215 = 5 \times 243$ is odd, and $135$ is odd).

*Mark scheme notes:* B1 for 729; M1 for the correct structure of a term (coefficient, power of 3, power of $-\frac x2$); A1 for $-729x$; A1 for both $\frac{1215}{4}x^2$ and $-\frac{135}{2}x^3$. Decimals ($303.75x^2$) are usually accepted, but fractions are safer.
:::

::: example d2 | The term independent of x
Find the term independent of $x$ in the expansion of $\left(x^2 - \dfrac{2}{x}\right)^9$.
--- solution
The general term is
$$\binom9r (x^2)^{9 - r}\left(-\frac2x\right)^r = \binom9r(-2)^r\,x^{2(9 - r)}x^{-r} = \binom9r(-2)^r\,x^{18 - 3r}.$$
The term is independent of $x$ when $18 - 3r = 0$, so $r = 6$. It is
$$\binom96(-2)^6 = 84 \times 64 = 5376.$$
*Why the general term:* the expansion has 10 terms, and writing them all out to find the constant one wastes time and invites slips. Note that $\binom96 = \binom93 = \frac{9 \times 8 \times 7}{6} = 84$ by symmetry, and $(-2)^6$ is positive because 6 is even.

*Mark scheme notes:* M1 for a general term with the correct powers of $x$; M1 for setting the power to zero; A1 for $r = 6$ (or identifying the seventh term); A1 for 5376.
:::

::: example d3 | Finding the power and the constant
In the binomial expansion of $(1 + ax)^n$, where $n$ is a positive integer and $a$ is a constant, the coefficient of $x$ is 21 and the coefficient of $x^2$ is 189.

(a) Find the values of $n$ and $a$.

(b) Find the coefficient of $x^3$.
--- solution
(a) $(1 + ax)^n = 1 + n(ax) + \dfrac{n(n - 1)}{2}(ax)^2 + \cdots$, so
$$na = 21 \qquad\text{(1)} \qquad\qquad \frac{n(n - 1)}{2}a^2 = 189 \qquad\text{(2)}.$$
Divide (2) by (1), which is allowed since $na = 21 \ne 0$:
$$\frac{(n - 1)a}{2} = 9 \quad\Longrightarrow\quad (n - 1)a = 18 \quad\Longrightarrow\quad na - a = 18.$$
Using (1), $21 - a = 18$, so $a = 3$, and then $n = \frac{21}{3} = 7$.

*Check:* $\binom72 \times 3^2 = 21 \times 9 = 189$. Correct.

(b) The coefficient of $x^3$ is $\binom73 a^3 = 35 \times 27 = 945$.

*Why divide:* dividing the two equations cancels a factor of $na$ and leaves a linear equation. Substituting $a = \frac{21}{n}$ into (2) also works: $\frac{n(n - 1)}{2} \cdot \frac{441}{n^2} = 189$ gives $\frac{441(n - 1)}{2n} = 189$, so $441n - 441 = 378n$, $63n = 441$ and $n = 7$. Either way, show the method clearly.
:::

::: example d3 | Approximation and a product
(a) Find the first three terms, in ascending powers of $x$, of the binomial expansion of $\left(1 - \frac{x}{4}\right)^{10}$.

(b) Use your answer to estimate $0.995^{10}$, giving your answer to 6 decimal places.

(c) Find the coefficient of $x^2$ in the expansion of $(2 + x)\left(1 - \frac{x}{4}\right)^{10}$.
--- solution
(a)
$$\left(1 - \frac x4\right)^{10} = 1 + 10\left(-\frac x4\right) + 45\left(-\frac x4\right)^2 + \cdots = 1 - \frac52x + \frac{45}{16}x^2 + \cdots.$$
(b) $1 - \frac x4 = 0.995$ gives $\frac x4 = 0.005$, so $x = 0.02$. Then
$$0.995^{10} \approx 1 - \frac52(0.02) + \frac{45}{16}(0.02)^2 = 1 - 0.05 + 0.001125 = 0.951125.$$
(The calculator value is $0.951110\ldots$; the next term, $-\frac{120}{64}x^3 = -0.000015$, accounts for the difference.)

(c) An $x^2$ term comes from $2 \times \frac{45}{16}x^2$ or $x \times \left(-\frac52x\right)$:
$$2 \times \frac{45}{16} - \frac52 = \frac{45}{8} - \frac{20}{8} = \frac{25}{8}.$$
*Mark scheme notes:* in (b), M1 for substituting $x = 0.02$ (substituting $x = 0.005$ or $0.995$ scores nothing); A1 for 0.951125. In (c), M1 for identifying both contributing products, A1 for $\frac{25}{8}$.
:::

::: stretch | Nearly an integer
Let $u_n = (1 + \sqrt2)^n + (1 - \sqrt2)^n$.

(a) Use the binomial theorem to show that $u_6 = 198$.

(b) Hence find, without a calculator, the integer nearest to $(1 + \sqrt2)^6$, and show that $(1 + \sqrt2)^6$ is very slightly less than 198.

(c) Prove that $u_n$ is an integer for every positive integer $n$.

(d) Explain why $(1 + \sqrt2)^n$ gets closer and closer to an integer as $n$ increases.
--- solution
(a) $(1 \pm \sqrt2)^6 = \sum_{r=0}^{6}\binom6r(\pm\sqrt2)^r$. Adding the two expansions, the odd $r$ terms cancel and the even $r$ terms double:
$$u_6 = 2\left[\binom60 + \binom62(\sqrt2)^2 + \binom64(\sqrt2)^4 + \binom66(\sqrt2)^6\right] = 2[1 + 15 \times 2 + 15 \times 4 + 8] = 2 \times 99 = 198.$$
(b) $|1 - \sqrt2| = \sqrt2 - 1 \approx 0.414$, so $(1 - \sqrt2)^6 = (\sqrt2 - 1)^6$ is positive and tiny: it is less than $0.5^6 = \frac{1}{64}$. So
$$(1 + \sqrt2)^6 = 198 - (\sqrt2 - 1)^6,$$
slightly less than 198, and the nearest integer is 198. (In fact $(1 + \sqrt2)^6 = 99 + 70\sqrt2 \approx 197.99495$.)

(c) In $u_n = \sum_{r}\binom nr\left[(\sqrt2)^r + (-\sqrt2)^r\right]$, each odd $r$ gives 0 and each even $r = 2k$ gives $2\binom{n}{2k}2^k$, an integer. So $u_n$ is a sum of integers.

(d) $(1 + \sqrt2)^n = u_n - (1 - \sqrt2)^n$, where $u_n$ is an integer and $|1 - \sqrt2|^n = (0.414\ldots)^n \to 0$. So $(1 + \sqrt2)^n$ differs from the integer $u_n$ by an amount that shrinks to zero.

*Where this goes:* numbers like $1 + \sqrt2$, whose "conjugate" is smaller than 1 in size, are called Pisot numbers. Their powers being nearly integers is the same reason that $\left(\frac{1 + \sqrt5}{2}\right)^n$, the golden ratio's powers, are close to the Lucas numbers. STEP and MAT questions use this idea regularly.
:::

# Common mistakes
- **Forgetting the brackets.** $(-3x)^2 = 9x^2$, not $-3x^2$. Write every power of the second term in brackets before simplifying.
- **Not raising the number to the power.** In $(2 + x)^5$ the first term is $2^5 = 32$, not 2, and the second term is $5 \times 2^4 \times x = 80x$, not $5 \times 2 \times x$.
- **Counting rows of Pascal's triangle from 1.** The top "1" is row 0; $(a + b)^5$ uses the row $1, 5, 10, 10, 5, 1$.
- **Confusing the $r$th term with the term in $x^r$.** The term in $x^r$ is the $(r + 1)$th term.
- **Giving the term when the coefficient is asked for**, or the other way round.
- **Wrong substitution in approximations.** To estimate $0.995^{10}$ from $\left(1 - \frac x4\right)^{10}$, solve $1 - \frac x4 = 0.995$; do not put $x = 0.995$ or $x = 0.005$.
- **Missing a contribution in products.** In $(2 - x)(1 + 3x)^5$, the $x^2$ coefficient has two contributions, $2 \times 90$ and $-1 \times 15$.
- **Losing a sign when the unknown is squared.** $15k^2 = 60$ gives $k = \pm 2$; use the question's condition to choose.
- **Keeping a non-integer $n$.** If solving for $n$ gives a fraction or negative root, reject it with a reason: $n$ must be a positive integer.
- **Writing $0! = 0$.** $0! = 1$, which is why $\binom n0 = \binom nn = 1$.

# Exam technique
- **Use the formula booklet.** It gives $(a + b)^n$ and $(1 + x)^n$. Write the general term in the question's letters before substituting.
- **Write each term in the unsimplified form first**, such as $\binom62(3)^4\left(-\frac x2\right)^2$. That line earns the method mark even if the arithmetic slips.
- **Use the calculator's nCr button** for coefficients, but know $\binom n1 = n$ and $\binom n2 = \frac{n(n - 1)}{2}$ by heart, because unknown-$n$ questions need them in algebraic form.
- **Check with $x = 1$** for a full expansion, and check that signs alternate when the second term is negative.
- **Keep fractions exact** unless decimals are asked for.
- **For "hence" parts**, use your previous answer; a new method may score nothing.
- **Answer the exact question**: "coefficient" (a number) or "term" (a number times a power of $x$); "simplest form" means cancel fractions.
- **Give approximations to the stated accuracy**, and do not round intermediate values.

# Board notes
- **AQA 7357.** D1: "understand and use the binomial expansion of $(a + bx)^n$ for positive integer $n$; the notations $n!$, ${}^nC_r$ and $\binom nr$; link to binomial probabilities". AS content (also in AS 7356). The extension to rational $n$ is in the same statement but is A level only.
- **Edexcel 9MA0.** Topic 4.1: the same content for positive integer $n$, including the notation $n!$ and ${}^nC_r$ and the link to binomial probabilities. AS content (8MA0 has it too); rational $n$ is A level only.
- **OCR H240.** 1.04a: binomial expansion of $(a + bx)^n$ for positive integer $n$ with $n!$ and ${}^nC_r$, including calculating binomial coefficients, their relationship to Pascal's triangle, and knowing that $0! = 1$. 1.04b: the link to binomial probabilities. AS content; 1.04c and 1.04d (rational $n$) are A level only.
- **All boards.** The formula booklet gives the expansion. Proofs of the binomial theorem are not examined, but understanding the counting proof makes every question easier, and the techniques (setting $x = 1$, odd terms cancelling) are fair game in problem-solving questions.

# Connections
- **Binomial expansion for rational $n$** (next lesson in this unit): $(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \cdots$ continues forever when $n$ is negative or fractional, and is valid only for $|x| < 1$.
- **Binomial distribution** (statistics): $P(X = r) = \binom nr p^rq^{n - r}$ are the terms of $(q + p)^n$.
- **Differentiation from first principles**: $(x + h)^n = x^n + nx^{n - 1}h + \binom n2x^{n - 2}h^2 + \cdots$ gives $\frac{d}{dx}x^n = nx^{n - 1}$.
- **Sequences and series**: sigma notation, and sums like $\sum_r\binom nr = 2^n$.
- **Proof**: Pascal's rule by algebra and by counting; the induction proof of the theorem (Further Mathematics).
- **Computer science**: $\binom nr$ counts subsets of size $r$, so $2^n$ counts all subsets of an $n$-element set: the size of a brute-force search over subsets, the number of rows in a truth table with $n$ variables, and the reason such searches become infeasible quickly.
- **TMUA and STEP**: questions on coefficients, the term independent of $x$, and integer parts of $(a + \sqrt b)^n$.

# Summary
- $(a + b)^n = \sum_{r=0}^{n}\binom nr a^{n-r}b^r$ for positive integer $n$: $n + 1$ terms, powers adding to $n$, valid for all $a$ and $b$.
- $\binom nr = \frac{n!}{r!(n - r)!} = \frac{n(n - 1)\cdots(n - r + 1)}{r!}$ counts the ways to choose $r$ objects from $n$; $0! = 1$.
- Pascal's triangle holds the coefficients: each entry is the sum of the two above, because $\binom nr + \binom n{r + 1} = \binom{n + 1}{r + 1}$; the rows are symmetric and row $n$ adds to $2^n$.
- The proof: in $(a + b)^n$, the term $a^{n-r}b^r$ arises once for each choice of $r$ brackets to supply $b$.
- Expanding $(a + bx)^n$: bracket the second term with its sign, simplify each term, check with $x = 1$.
- Particular terms: use the general term $\binom nr a^{n - r}b^r$ and choose $r$; for products, add all contributing pairs.
- For small $x$, the first few terms approximate $(1 + x)^n$; the first neglected term estimates the error.
- The binomial probabilities $\binom nr p^r q^{n - r}$ are the terms of $(q + p)^n = 1$.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content D1 (aqa.org.uk, subject content section D: Sequences and series).
- OCR, A Level Mathematics A H240 specification, section 2f, statements 1.04a and 1.04b (including the guidance on Pascal's triangle and $0! = 1$).
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topic 4 (Sequences and series), 4.1.
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 1 Pure section on the binomial expansion.
- Dr Frost Maths (`drfrost`), binomial expansion practice, for volume practice after this lesson.
- Maths Genie A Level videos (`mathsgenie`), Edexcel binomial expansion questions by topic.
- Physics and Maths Tutor past papers by board (`pmt-alevel`), AS and A level Paper 1 binomial questions.
- STEP Support Programme (`step-support`), for problems in the style of the stretch (integer parts and conjugate surds).

# Retrieval
Q: How many terms does $(a + b)^n$ have, and what do the powers in each term add to?
A: $n + 1$ terms; in each term the powers of $a$ and $b$ add to $n$.

Q: What is Pascal's rule, and why is it true?
A: $\binom nr + \binom n{r + 1} = \binom{n + 1}{r + 1}$; in $(a + b)^{n+1} = (a + b)(a + b)^n$ each term arises from two terms of the row above.

Q: Formula for $\binom nr$?
A: $\frac{n!}{r!(n - r)!}$, equivalently $\frac{n(n - 1)\cdots(n - r + 1)}{r!}$.

Q: What is $0!$, and why?
A: 1; it keeps $n! = n \times (n - 1)!$ true for $n = 1$, and gives $\binom n0 = \binom nn = 1$.

Q: What are $\binom n1$ and $\binom n2$?
A: $n$ and $\frac{n(n - 1)}{2}$.

Q: Why is the coefficient of $a^{n-r}b^r$ in $(a + b)^n$ equal to $\binom nr$?
A: The term arises once for each way of choosing which $r$ of the $n$ brackets supply a $b$.

Q: General term of $(a + b)^n$, and which term is it?
A: $\binom nr a^{n-r}b^r$, the $(r + 1)$th term.

Q: What does each row of Pascal's triangle add up to, and why?
A: $2^n$, by putting $a = b = 1$ in $(a + b)^n$.

Q: In Worked example 3, what is the term independent of $x$ in $\left(x^2 - \frac2x\right)^9$?
A: $r = 6$ gives $84 \times 64 = 5376$.

Q: How do the binomial expansion and the binomial distribution connect?
A: $P(X = r) = \binom nr p^r q^{n-r}$ are the terms of $(q + p)^n = 1$.

Q: Estimate $1.01^{10}$ with four terms of $(1 + x)^{10}$.
A: $1 + 0.1 + 0.0045 + 0.00012 = 1.10462$.

# Questions
::: q mcq d1 id=be-01 sec=1 kind=detail
Which statement about the binomial expansion of $(a + bx)^n$ for positive integer $n$ is correct for AQA, Edexcel and OCR?
- [ ] It is A level only, and the formula must be memorised
- [x] It is AS content, and the expansion of $(a + b)^n$ is given in the formula booklet
- [ ] It is AS content, but only Pascal's triangle may be used
- [ ] It is Further Mathematics content
--- explanation
AQA D1, Edexcel 4.1 and OCR 1.04a all place the positive integer case in the AS, and each board's formula booklet gives $(a + b)^n = \sum\binom nr a^{n-r}b^r$. Only the extension to rational $n$ is A level only. Any correct method is allowed, not just Pascal's triangle.
:::

::: q numeric d1 id=be-02 sec=2 answer=35 tol=0
Row 7 of Pascal's triangle is $1, 7, 21, a, b, 21, 7, 1$. Find $a$.
--- explanation
Row 6 is $1, 6, 15, 20, 15, 6, 1$, so $a = 15 + 20 = 35$ (and $b = 35$ by symmetry). Equivalently $a = \binom73 = 35$.
:::

::: q mcq d1 id=be-03 sec=2 kind=detail
Which identity is Pascal's rule?
- [ ] $\binom nr = \binom n{n - r}$
- [x] $\binom nr + \binom n{r + 1} = \binom{n + 1}{r + 1}$
- [ ] $\binom nr + \binom{n + 1}r = \binom{n + 2}{r}$
- [ ] $\sum_{r=0}^n\binom nr = 2^n$
--- explanation
Pascal's rule says each entry is the sum of the two entries diagonally above it: $\binom nr + \binom n{r + 1} = \binom{n + 1}{r + 1}$. The first option is the symmetry property and the last is the row-sum property, both true but not Pascal's rule; the third is false (try $n = 1$, $r = 1$: $1 + 2 \ne 3$).
:::

::: q numeric d1 id=be-04 sec=3 answer=120 tol=0
Calculate $\binom{10}{7}$.
--- explanation
By symmetry $\binom{10}{7} = \binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$.
:::

::: q mcq d1 id=be-05 sec=3 kind=detail
Why is $0!$ defined to be 1?
- [ ] Because $0 \times$ anything is 0, and $0! + 1 = 1$
- [ ] It is a convention with no reason; any value would do
- [x] So that $n! = n \times (n - 1)!$ also holds for $n = 1$, and $\binom n0 = \binom nn = 1$
- [ ] Because $0! = 0^0$
--- explanation
$1! = 1 \times 0!$ forces $0! = 1$, and the formula $\frac{n!}{r!(n - r)!}$ then gives 1 at both ends of each row, as it must (there is one way to choose nothing, and one way to choose everything). The value is not arbitrary: any other value would break these. $0^0$ is a separate matter.
:::

::: q written d2 id=be-06 sec=3 marks=4
(a) Using $\binom nr = \dfrac{n!}{r!(n - r)!}$, prove that $\binom nr = \binom n{n - r}$.

(b) Prove that $\binom n2 + \binom n3 = \binom{n + 1}{3}$ for $n \ge 3$.
--- markscheme
- B1: (a) substitutes $n - r$ for $r$ to get $\frac{n!}{(n - r)!\,(n - (n - r))!} = \frac{n!}{(n - r)!\,r!}$, which equals $\binom nr$.
- M1: (b) uses $\binom n2 = \frac{n(n - 1)}{2}$ and $\binom n3 = \frac{n(n - 1)(n - 2)}{6}$ (or factorial forms) with a common denominator.
- M1: factorises out $\frac{n(n - 1)}{6}$ to get $\frac{n(n - 1)}{6}(3 + n - 2)$.
- A1: obtains $\frac{(n + 1)n(n - 1)}{6} = \binom{n + 1}{3}$ with a conclusion.
--- model
(a) $\dbinom n{n - r} = \dfrac{n!}{(n - r)!\,\left(n - (n - r)\right)!} = \dfrac{n!}{(n - r)!\,r!} = \dbinom nr.$

(b) $\dbinom n2 + \dbinom n3 = \dfrac{n(n - 1)}{2} + \dfrac{n(n - 1)(n - 2)}{6} = \dfrac{n(n - 1)}{6}\left(3 + (n - 2)\right) = \dfrac{(n + 1)n(n - 1)}{6} = \dbinom{n + 1}{3}.$
--- explanation
Part (b) is Pascal's rule with $r = 2$. The counting proof: choose 3 people from $n + 1$; either a particular person is included ($\binom n2$ ways) or not ($\binom n3$ ways).
:::

::: q mcq d1 id=be-07 sec=4 kind=detail
In the expansion of $(a + b)^{12}$, which term contains $b^5$?
- [ ] The 5th term
- [x] The 6th term
- [ ] The 7th term
- [ ] The 8th term
--- explanation
The general term $\binom{12}r a^{12 - r}b^r$ is the $(r + 1)$th term, because the first term has $r = 0$. So $b^5$ is in the 6th term, $\binom{12}5a^7b^5$. Saying "5th" confuses the position with the power.
:::

::: q mcq d2 id=be-08 sec=4
In the counting proof of the binomial theorem, the coefficient of $a^3b^2$ in $(a + b)^5$ is $\binom52$ because:
- [ ] there are 5 brackets and 2 terms in each
- [x] it counts the ways of choosing which 2 of the 5 brackets supply a $b$
- [ ] it counts the arrangements of the 5 brackets
- [ ] $a^3b^2$ is the second term
--- explanation
Multiplying out takes one of $a$ or $b$ from each bracket. The product is $a^3b^2$ exactly when $b$ is taken from 2 brackets, and there are $\binom52 = 10$ ways to choose those 2. The arrangements of the brackets ($5!$) are not relevant, and $a^3b^2$ is the third term.
:::

::: q mcq d1 id=be-09 sec=5
Which is the full expansion of $(1 - 2x)^4$?
- [ ] $1 + 8x + 24x^2 + 32x^3 + 16x^4$
- [ ] $1 - 8x - 24x^2 - 32x^3 - 16x^4$
- [x] $1 - 8x + 24x^2 - 32x^3 + 16x^4$
- [ ] $1 - 2x + 4x^2 - 8x^3 + 16x^4$
--- explanation
$1 + 4(-2x) + 6(-2x)^2 + 4(-2x)^3 + (-2x)^4 = 1 - 8x + 24x^2 - 32x^3 + 16x^4$. The signs alternate because odd powers of $-2x$ are negative. The second option makes every term after the first negative (treating $(-2x)^2$ as $-4x^2$); the first is $(1 + 2x)^4$, ignoring the minus sign; the last forgets the binomial coefficients.
:::

::: q numeric d2 id=be-10 sec=5 answer=1080 tol=0
Find the coefficient of $x^2$ in the expansion of $(3 + 2x)^5$.
--- explanation
$\binom52 \cdot 3^3 \cdot (2x)^2 = 10 \times 27 \times 4x^2 = 1080x^2$. Forgetting to square the 2 gives 540.
:::

::: q numeric d2 id=be-11 sec=5 answer=15 tol=0
Find the coefficient of $x^2$ in the expansion of $\left(2 - \dfrac x4\right)^6$.
--- explanation
$\binom62 \cdot 2^4 \cdot \left(-\frac14\right)^2 = 15 \times 16 \times \frac{1}{16} = 15$. The sign is positive because the negative term is squared.
:::

::: q numeric d2 id=be-12 sec=6 answer=160 tol=0
Find the term independent of $x$ in the expansion of $\left(2x + \dfrac1x\right)^6$.
--- explanation
The general term is $\binom6r(2x)^{6-r}x^{-r} = \binom6r2^{6-r}x^{6-2r}$. Setting $6 - 2r = 0$ gives $r = 3$: $20 \times 8 = 160$.
:::

::: q numeric d2 id=be-13 sec=6 answer=-40 tol=0
Find the coefficient of $x^3$ in the expansion of $(1 + x)(1 - 2x)^5$.
--- explanation
$(1 - 2x)^5 = 1 - 10x + 40x^2 - 80x^3 + \cdots$. The $x^3$ terms of the product come from $1 \times (-80x^3)$ and $x \times 40x^2$, so the coefficient is $-80 + 40 = -40$.
:::

::: q mcq d2 id=be-14 sec=6
What is the coefficient of $x^5$ in the expansion of $(2x - 1)^8$?
- [ ] $1792$
- [x] $-1792$
- [ ] $-448$
- [ ] $56$
--- explanation
The $x^5$ term has $(2x)^5$ and $(-1)^3$: $\binom85 \cdot 2^5 \cdot (-1)^3 = 56 \times 32 \times (-1) = -1792$. The positive answer loses the sign of $(-1)^3$; $-448$ uses $2^3$ instead of $2^5$; 56 is just the binomial coefficient.
:::

::: q written d2 id=be-15 sec=7 marks=5
(a) Find the first four terms, in ascending powers of $x$, of the binomial expansion of $\left(1 + \dfrac x2\right)^8$, giving each coefficient as a simplified integer.

(b) Use your answer to (a) with a suitable value of $x$ to estimate $1.005^8$, giving your answer to 6 decimal places.
--- markscheme
- M1: correct structure, e.g. $\binom82\left(\frac x2\right)^2$, in at least one term beyond the second.
- A1: $1 + 4x$.
- A1: $7x^2 + 7x^3$.
- M1: solves $1 + \frac x2 = 1.005$ to get $x = 0.01$ and substitutes.
- A1: $1.040707$.
--- model
(a) $\left(1 + \frac x2\right)^8 = 1 + 8\left(\frac x2\right) + 28\left(\frac x2\right)^2 + 56\left(\frac x2\right)^3 + \cdots = 1 + 4x + 7x^2 + 7x^3 + \cdots$.

(b) $1 + \frac x2 = 1.005$ gives $x = 0.01$. Then $1.005^8 \approx 1 + 0.04 + 0.0007 + 0.000007 = 1.040707$.
--- explanation
The calculator value is $1.0407070\ldots$, so the estimate is correct to 6 decimal places: with $x = 0.01$, the next term, $\frac{70}{16}x^4 \approx 4.4 \times 10^{-8}$, is far too small to affect it.
:::

::: q mcq d2 id=be-16 sec=7 kind=detail
A student uses the first three terms of $(1 + x)^{20}$ to estimate $1.1^{20}$ and gets $1 + 2 + 1.9 = 4.9$. The true value is about $6.73$. What is the main reason the estimate is poor?
- [ ] The binomial expansion is not valid for $x = 0.1$ when $n = 20$
- [x] With $n = 20$, the neglected terms such as $\binom{20}{3}(0.1)^3 = 1.14$ are not small, so three terms are not enough
- [ ] The student should have used $x = 1.1$
- [ ] Approximations only work for negative $x$
--- explanation
For positive integer $n$ the expansion is exact for every $x$, so validity is not the issue. The problem is that large coefficients make later terms large: $\binom{20}3(0.1)^3 = 1.14$ and $\binom{20}4(0.1)^4 = 0.4845$. The approximation is good only when the neglected terms are small, which needs $x$ small compared with $\frac1n$. Substituting $x = 1.1$ would estimate $2.1^{20}$.
:::

::: q numeric d2 id=be-17 sec=7 answer=0.886 tol=0.0005
Use the first three terms of the expansion of $(1 - x)^6$ to estimate $0.98^6$.
--- explanation
$(1 - x)^6 \approx 1 - 6x + 15x^2$, and $x = 0.02$ gives $1 - 0.12 + 0.006 = 0.886$. The true value is $0.88584\ldots$.
:::

::: q numeric d2 id=be-18 sec=8 answer=0.3115 tol=0.0005
$X \sim B(8, 0.25)$. Find $P(X = 2)$ to 4 decimal places.
--- explanation
$\binom82(0.25)^2(0.75)^6 = 28 \times 0.0625 \times 0.177978\ldots \approx 0.3115$. It is the third term of the expansion of $(0.75 + 0.25)^8$.
:::

::: q mcq d1 id=be-19 sec=8 kind=detail
In $P(X = r) = \binom nr p^r(1 - p)^{n - r}$, what does $\binom nr$ count?
- [ ] The number of trials
- [ ] The probability of $r$ successes in a row
- [x] The number of different sequences of $n$ trials containing exactly $r$ successes
- [ ] The number of failures
--- explanation
Each particular sequence with $r$ successes has probability $p^r(1 - p)^{n - r}$, and $\binom nr$ is the number of ways to choose which $r$ trials are successes. This is the same choice as choosing which $r$ brackets supply a $b$ in the binomial theorem.
:::

::: q numeric d1 id=be-20 sec=9 answer=2 tol=0
The coefficient of $x^2$ in the expansion of $(1 + kx)^6$ is 60. Given that $k > 0$, find $k$.
--- explanation
$\binom62k^2 = 15k^2 = 60$, so $k^2 = 4$ and, as $k > 0$, $k = 2$.
:::

::: q written d3 id=be-21 sec=9 marks=6
In the binomial expansion of $(1 + ax)^n$, where $n$ is a positive integer and $a$ is a constant, the coefficient of $x$ is $-20$ and the coefficient of $x^2$ is $180$.

(a) Find the value of $n$ and the value of $a$.

(b) Find the coefficient of $x^3$.
--- markscheme
- B1: $na = -20$.
- B1: $\frac{n(n - 1)}{2}a^2 = 180$.
- M1: eliminates one unknown, e.g. dividing to get $(n - 1)a = -18$.
- A1: $a = -2$, $n = 10$.
- M1: $\binom{10}3a^3$ with their values.
- A1: $-960$.
--- model
(a) $na = -20$ and $\frac{n(n - 1)}{2}a^2 = 180$. Dividing the second by the first: $\frac{(n - 1)a}{2} = -9$, so $(n - 1)a = -18$, that is $na - a = -18$. So $-20 - a = -18$, $a = -2$ and $n = \frac{-20}{-2} = 10$. Check: $45 \times 4 = 180$.

(b) $\binom{10}3(-2)^3 = 120 \times (-8) = -960$.
--- explanation
The same method as Worked example 4; the negative coefficient of $x$ tells you at once that $a < 0$, a useful check.
:::

::: q mcq d1 id=be-22 sec=9 kind=detail
"Find the first three terms in ascending powers of $x$" of $(3 - x)^5$. Which terms are wanted?
- [x] The constant term, the $x$ term and the $x^2$ term
- [ ] The $x^5$, $x^4$ and $x^3$ terms
- [ ] The $x$, $x^2$ and $x^3$ terms
- [ ] Any three terms, in increasing order of size
--- explanation
Ascending powers start from $x^0$, the constant: here $243 - 405x + 270x^2$. Descending powers would start from $x^5$. The constant term counts as the first term.
:::

::: q mcq d2 id=be-23 sec=2
What is the sum of all the coefficients in the expansion of $(1 + x)^7$?
- [ ] 7
- [ ] 49
- [x] 128
- [ ] 64
--- explanation
Put $x = 1$: $(1 + 1)^7 = 2^7 = 128$, the sum of row 7 of Pascal's triangle. 64 is the sum of row 6, the result of counting rows from 1.
:::

::: q mcq d3 id=be-24 sec=6
What is the coefficient of $x^4$ in $(1 + x)^6(1 - x)^6$?
- [ ] 0
- [ ] $-15$
- [x] 15
- [ ] 225
--- explanation
$(1 + x)^6(1 - x)^6 = (1 - x^2)^6$, whose $x^4$ term is $\binom62(-x^2)^2 = 15x^4$. Multiplying the two separate coefficients of $x^4$ ($15 \times 15 = 225$) ignores every other pair of terms that combine to give $x^4$.
:::
