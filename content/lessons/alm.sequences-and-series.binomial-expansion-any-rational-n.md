---
id: alm.sequences-and-series.binomial-expansion-any-rational-n
title: Binomial expansion (any rational n)
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Write down the general binomial coefficient $\frac{n(n-1)\cdots(n-r+1)}{r!}$ and use it when $n$ is negative or fractional, where $\binom{n}{r}$ in factorial form makes no sense.
- Expand $(1 + x)^n$ for any rational $n$ as an infinite series in ascending powers of $x$, and $(1 + bx)^n$ with $b$ negative or fractional, without sign errors.
- State and explain the condition for validity, $|x| < 1$ for $(1 + x)^n$, and $\left|\frac{bx}{a}\right| < 1$ for $(a + bx)^n$, and say why the series fails outside it.
- Expand $(a + bx)^n$ by first taking out the factor $a^n$, including roots such as $\sqrt{4 - x}$ and $\sqrt[3]{8 + 3x}$.
- Use a truncated expansion to approximate a root or a reciprocal, choose a suitable value of $x$, and judge the accuracy.
- Expand products, quotients and partial fractions such as $\frac{3}{(1 + x)(1 - 2x)}$ and state the range of validity of the combined series.
- Find unknown constants $n$ and $a$ from given coefficients of $(1 + ax)^n$.

# Prerequisites
- The binomial expansion for positive integer $n$, including $\binom{n}{r}$, $r!$ and the general term (previous lesson in this unit).
- Laws of indices for negative and fractional powers: $(1 + x)^{-2} = \frac{1}{(1 + x)^2}$ and $(1 + x)^{\frac12} = \sqrt{1 + x}$.
- Modulus notation: $|x| < 1$ means $-1 < x < 1$.
- Partial fractions with linear factors in the denominator (Algebra and functions unit).
- The idea of a geometric series is helpful; it is developed fully in a later lesson of this unit.

# Why the general binomial expansion matters
In the previous lesson you expanded $(1 + x)^n$ when $n$ was a positive whole number, and got a polynomial with $n + 1$ terms. This lesson asks what happens when $n$ is $-1$, $-2$, $\frac12$ or $-\frac13$. The answer, found by Isaac Newton in about 1665, is one of the great discoveries of mathematics: **the same formula still works**, except that the series never stops. For example,
$$\frac{1}{1 + x} = (1 + x)^{-1} = 1 - x + x^2 - x^3 + x^4 - \cdots \qquad\text{and}\qquad \sqrt{1 + x} = 1 + \tfrac12x - \tfrac18x^2 + \tfrac1{16}x^3 - \cdots,$$
provided that $x$ lies between $-1$ and $1$.

Why should you care?

- **Approximation without a calculator.** Before electronic calculators, the binomial series was how people computed square roots, cube roots and reciprocals to many decimal places. Newton used it to compute logarithms to more than fifty places. You will use it to estimate $\sqrt{23}$ or $\sqrt[3]{1.03}$ to five or six significant figures with a few lines of arithmetic.
- **Turning awkward functions into polynomials.** A polynomial is easy to differentiate, integrate and evaluate. Replacing $\frac{1}{(1 - 2x)^2}$ by $1 + 4x + 12x^2 + \cdots$ near $x = 0$ is the simplest example of the idea behind Taylor and Maclaurin series (Further Mathematics) and behind how computers evaluate functions.
- **Physics and engineering.** The approximation $(1 + x)^n \approx 1 + nx$ for small $x$ is used constantly: relativistic kinetic energy reduces to $\frac12mv^2$ by expanding $(1 - v^2/c^2)^{-\frac12}$; the period of a pendulum, the sag of a cable and the bending of light all use the same step.
- **Counting and computer science.** The series $(1 - 4x)^{-\frac12}$ has coefficients $1, 2, 6, 20, 70, \ldots$, the central binomial coefficients $\binom{2r}{r}$. Infinite series whose coefficients count things are called generating functions; they are a central tool in the analysis of algorithms. The stretch problem in this lesson gives you a first taste.
- **A first meeting with convergence.** This is the first place in A level where an infinite sum appears and where you must ask whether it means anything. That question, "for which $x$ does this series converge?", is the starting point of university Analysis.

**Where it is examined.** This is **A level (second year) content only** on all three boards; it is not in the AS papers. It appears as AQA 7357 statement D1 (the extension to any rational $n$), Edexcel 9MA0 Topic 4.1, and OCR H240 statements 1.04c and 1.04d. All three state that the expansion is valid for $\left|\frac{bx}{a}\right| < 1$ and that the proof is not required. The formula booklets give
$$(1 + x)^n = 1 + nx + \frac{n(n - 1)}{1 \times 2}x^2 + \cdots + \frac{n(n - 1)\cdots(n - r + 1)}{1 \times 2 \times \cdots \times r}x^r + \cdots \qquad (|x| < 1,\ n \in \mathbb{Q}).$$
Notice what the booklet gives: the expansion of $(1 + x)^n$, with a 1 in front. If you are faced with $(a + bx)^n$, you must convert it to that form yourself. Typical questions are 4 to 10 marks: expand up to $x^2$ or $x^3$, state the range of validity, then "hence" approximate a root or expand a quotient, often after splitting it into partial fractions.

Pause and predict: does the expansion of $(1 + x)^{-1}$ have a last term? (No. A positive integer power gives a polynomial that stops. A negative power can never be a polynomial: if $\frac{1}{1 + x}$ equalled a polynomial $p(x)$, then $(1 + x)p(x) = 1$ for all $x$, but the left side has degree at least 1 unless $p = 0$. So the series must go on forever.)

# Extending the coefficients to any n
**Where the factorial formula breaks.** For a positive integer $n$ the coefficient of $x^r$ in $(1 + x)^n$ is
$$\binom{n}{r} = \frac{n!}{r!\,(n - r)!}.$$
Try to use this with $n = -2$ and you need $(-2)!$, which is undefined; with $n = \frac12$ you need $\left(\frac12\right)!$ and $\left(\frac12 - r\right)!$. The factorial form simply does not apply. But the previous lesson gave a second form of the same number, the "top" form, which has no factorial of $n$ in it:
$$\binom{n}{r} = \frac{n(n - 1)(n - 2)\cdots(n - r + 1)}{r!}.$$
Read it as: start at $n$, write $r$ factors, each one less than the last, and divide by $r!$. This product makes perfect sense for **any** number $n$: there are always exactly $r$ factors on top. We take it as the definition of the coefficient for any $n$:

**Definition (generalised binomial coefficient).** For any rational $n$ and any integer $r \ge 1$,
$$\binom{n}{r} = \frac{n(n - 1)(n - 2)\cdots(n - r + 1)}{r!}, \qquad \binom{n}{0} = 1.$$

So the general binomial expansion is
$$(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \frac{n(n - 1)(n - 2)}{3!}x^3 + \frac{n(n - 1)(n - 2)(n - 3)}{4!}x^4 + \cdots$$
which is exactly the booklet formula (the booklet writes $1 \times 2$ and $1 \times 2 \times 3$ instead of $2!$ and $3!$).

**Computing coefficients reliably.** Work through the first few by hand to see the pattern.

For $n = -2$:
$$\binom{-2}{1} = -2, \qquad \binom{-2}{2} = \frac{(-2)(-3)}{2} = 3, \qquad \binom{-2}{3} = \frac{(-2)(-3)(-4)}{6} = -4, \qquad \binom{-2}{4} = \frac{(-2)(-3)(-4)(-5)}{24} = 5.$$
For $n = \frac12$:
$$\binom{\frac12}{1} = \frac12, \qquad \binom{\frac12}{2} = \frac{\frac12\left(-\frac12\right)}{2} = -\frac18, \qquad \binom{\frac12}{3} = \frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{6} = \frac{1}{16}.$$

Notice two things. First, each new factor is **one less** than the previous factor: after $\frac12$ comes $-\frac12$, then $-\frac32$, then $-\frac52$. Students often write $\frac12, \frac13, \frac14$ by mistake; that is not "one less". Second, the series never stops. For a positive integer $n$, the factor $(n - n) = 0$ eventually appears on top and every later coefficient is zero, which is why the expansion terminates. For $n = -2$ or $n = \frac12$ the factors $n, n - 1, n - 2, \ldots$ never hit zero, so no coefficient vanishes.

**A quick way to build each coefficient from the last.** Since
$$\binom{n}{r + 1} = \binom{n}{r} \times \frac{n - r}{r + 1},$$
you can go along the series multiplying by a simple fraction each time. For $n = -\frac12$: start at 1; multiply by $\frac{-\frac12 - 0}{1} = -\frac12$ to get $-\frac12$; multiply by $\frac{-\frac12 - 1}{2} = -\frac34$ to get $\frac38$; multiply by $\frac{-\frac12 - 2}{3} = -\frac56$ to get $-\frac5{16}$. So
$$(1 + x)^{-\frac12} = 1 - \tfrac12x + \tfrac38x^2 - \tfrac5{16}x^3 + \cdots$$
This "ratio" method is also the key to understanding validity, later in the lesson.

**Consistency with what you already know.** If $n$ is a positive integer, the new definition gives the same numbers as before, because the top form and the factorial form are equal. So the general expansion contains the old one as a special case: for $n = 3$ the coefficients are $1, 3, \frac{3 \times 2}{2} = 3, \frac{3 \times 2 \times 1}{6} = 1$, and then $\frac{3 \times 2 \times 1 \times 0}{24} = 0$ and zero for ever after.

Pause and predict: what is the coefficient of $x^3$ in $(1 + x)^{-4}$? (It is $\frac{(-4)(-5)(-6)}{3!} = \frac{-120}{6} = -20$. Three factors, each one less than the last, starting at $-4$.)

# Expanding (1 + x)^n for negative and fractional n
Now put the coefficients to work. Three expansions are worth knowing so well that you could check any answer against them.

**1. The reciprocal, $n = -1$.** The coefficients are $\frac{(-1)(-2)\cdots(-r)}{r!} = \frac{(-1)^r r!}{r!} = (-1)^r$, so
$$(1 + x)^{-1} = 1 - x + x^2 - x^3 + x^4 - \cdots, \qquad |x| < 1.$$
Replacing $x$ by $-x$,
$$(1 - x)^{-1} = 1 + x + x^2 + x^3 + \cdots,$$
which is the geometric series with first term 1 and common ratio $x$. This is the most important single expansion in the topic. You can check it directly: $(1 - x)(1 + x + x^2 + \cdots + x^m) = 1 - x^{m + 1}$, which tends to 1 when $|x| < 1$ because $x^{m + 1} \to 0$.

**2. The reciprocal square, $n = -2$.** From the coefficients above,
$$(1 + x)^{-2} = 1 - 2x + 3x^2 - 4x^3 + 5x^4 - \cdots, \qquad (1 - x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \cdots.$$
In general the coefficient of $x^r$ in $(1 - x)^{-2}$ is $r + 1$. (Another check: $(1 - x)^{-2}$ is the derivative of $(1 - x)^{-1}$, and differentiating $1 + x + x^2 + x^3 + \cdots$ term by term gives $1 + 2x + 3x^2 + \cdots$.)

**3. The square root, $n = \frac12$.**
$$(1 + x)^{\frac12} = 1 + \tfrac12x - \tfrac18x^2 + \tfrac1{16}x^3 - \tfrac5{128}x^4 + \cdots, \qquad |x| < 1.$$
The first two terms give the familiar approximation $\sqrt{1 + x} \approx 1 + \frac12x$: the square root of a number slightly more than 1 exceeds 1 by about half as much. So $\sqrt{1.02} \approx 1.01$, and the next term refines it to $1.01 - \frac18(0.02)^2 = 1.00995$, against the true value $1.0099505\ldots$.

**Replacing $x$ by $kx$.** Almost every exam question asks for $(1 + kx)^n$ with $k$ a number such as $-3$ or $\frac12$. Put $kx$ in place of $x$ **in brackets** in every term, then simplify:
$$(1 + kx)^n = 1 + n(kx) + \frac{n(n - 1)}{2!}(kx)^2 + \frac{n(n - 1)(n - 2)}{3!}(kx)^3 + \cdots$$
The brackets are not decoration. $(kx)^2 = k^2x^2$, and when $k = -3$ this is $9x^2$, not $-3x^2$ and not $-9x^2$.

For example, expand $(1 - 3x)^{-\frac13}$ up to $x^2$:
$$1 + \left(-\tfrac13\right)(-3x) + \frac{\left(-\frac13\right)\left(-\frac43\right)}{2}(-3x)^2 = 1 + x + \frac{\frac49}{2} \times 9x^2 = 1 + x + 2x^2.$$
Signs are where the marks are lost. Two negatives make a positive in the second term; in the third term $\left(-\frac13\right)\left(-\frac43\right) = +\frac49$ and $(-3x)^2 = +9x^2$.

**Setting out.** Mark schemes award an M1 for "an attempt at the binomial expansion with the correct structure", typically checked on the $x^2$ term: a correct coefficient form $\frac{n(n - 1)}{2!}$ with the correct power of $(kx)$. Then A1 marks are given for correct simplified terms. So always write the unsimplified line first (it earns the method mark even if you slip in arithmetic), then simplify.

Pause and predict: what are the first three terms of $(1 - x)^{-\frac12}$? (Using the ratio method: $1$, then $\left(-\frac12\right)(-x) = \frac12x$, then $\frac{\left(-\frac12\right)\left(-\frac32\right)}{2}(-x)^2 = \frac38x^2$. So $1 + \frac12x + \frac38x^2$. All the terms are positive, because every factor $n - k$ is negative and every $(-x)$ is negative, so they pair up.)

# Why the formula is right
The specifications say "proof not required", and a full proof needs ideas about convergence that come later. But you should not have to take the formula on trust, and seeing why it works will help you remember it and spot errors. Here are three different views of the same fact.

**View 1: multiply the series back.** If $1 - x + x^2 - x^3 + \cdots$ really is $\frac{1}{1 + x}$, then multiplying it by $(1 + x)$ must give 1. It does:
$$(1 + x)(1 - x + x^2 - x^3 + \cdots) = (1 - x + x^2 - \cdots) + (x - x^2 + x^3 - \cdots) = 1,$$
because every power of $x$ cancels with its neighbour. Similarly, if $S = 1 + \frac12x - \frac18x^2 + \frac1{16}x^3 - \cdots$ is $\sqrt{1 + x}$, then $S^2$ should be $1 + x$. Squaring and collecting powers of $x$ in turn:

- constant: $1$;
- $x$: $2 \times \frac12 = 1$;
- $x^2$: $\left(\frac12\right)^2 + 2 \times \left(-\frac18\right) = \frac14 - \frac14 = 0$;
- $x^3$: $2 \times \frac1{16} + 2 \times \frac12 \times \left(-\frac18\right) = \frac18 - \frac18 = 0$.

The coefficients are exactly the ones needed to make every term beyond $1 + x$ cancel. That is a strong check, and you can use the same check in an exam to catch a wrong coefficient.

**View 2: the idea of the proof by differentiation.** Suppose $(1 + x)^n$ can be written as a power series $a_0 + a_1x + a_2x^2 + \cdots$ near $x = 0$, and that we may differentiate it term by term (this is the part that needs university Analysis to justify). Put $x = 0$: $a_0 = 1$. Differentiate once: $n(1 + x)^{n - 1} = a_1 + 2a_2x + 3a_3x^2 + \cdots$, and at $x = 0$, $a_1 = n$. Differentiate again: $n(n - 1)(1 + x)^{n - 2} = 2a_2 + 6a_3x + \cdots$, so $a_2 = \frac{n(n - 1)}{2}$. Each differentiation brings down one more factor, one less than the last, and the derivative of $x^r$ taken $r$ times is $r!$. So
$$a_r = \frac{n(n - 1)\cdots(n - r + 1)}{r!}.$$
This is the Maclaurin series of $(1 + x)^n$, which you meet in Further Mathematics. Nothing in it needed $n$ to be a positive integer, which is why the formula is the same for every $n$.

::: viz steps | The differentiation idea, one step at a time, for $(1 + x)^n$. Before each step, predict which factor will appear next and why the $r!$ ends up underneath.
**Assume a series exists.** Write $(1 + x)^n = a_0 + a_1x + a_2x^2 + a_3x^3 + \cdots$ for small $x$. Putting $x = 0$ gives $1^n = a_0$, so $a_0 = 1$.
--- step
**Differentiate once.** $n(1 + x)^{n - 1} = a_1 + 2a_2x + 3a_3x^2 + \cdots$. Put $x = 0$: $a_1 = n$.
--- step
**Differentiate twice.** $n(n - 1)(1 + x)^{n - 2} = 2a_2 + 3 \times 2\,a_3x + \cdots$. Put $x = 0$: $2a_2 = n(n - 1)$, so $a_2 = \dfrac{n(n - 1)}{2!}$.
--- step
**Differentiate $r$ times.** The left side becomes $n(n - 1)\cdots(n - r + 1)(1 + x)^{n - r}$: each differentiation brings down the current power and lowers it by one. On the right, $x^r$ differentiated $r$ times is $r!$, and every earlier power has vanished. Put $x = 0$:
$$a_r = \frac{n(n - 1)\cdots(n - r + 1)}{r!}.$$
--- step
**What the proof did not need.** At no point did we use that $n$ is a positive integer. If $n$ is a positive integer, the factor $(n - n)$ appears once $r > n$ and the series stops. Otherwise it never stops. The step that needs care, beyond A level, is showing the infinite series actually adds up to $(1 + x)^n$; that is true exactly when $|x| < 1$.
:::

**View 3: numerically.** Take $x = 0.1$ and $n = -3$. The series $(1 + x)^{-3} = 1 - 3x + 6x^2 - 10x^3 + 15x^4 - \cdots$ gives partial sums $1$, $0.7$, $0.76$, $0.75$, $0.7515$, which settle down towards $1.1^{-3} = 0.751314\ldots$. The terms shrink because each is roughly $x$ times the previous one, and $x = 0.1$ is small.

These three views reinforce each other. The algebraic view (multiply back) checks the coefficients. The calculus view explains where they come from. The numerical view shows the infinite sum really does approach the right value, and hints at what goes wrong when $x$ is not small, which is the subject of the next section.

Pause and predict: if you square $1 + \frac12x - \frac18x^2$ (stopping at $x^2$), what is the $x^3$ term of the result? (It is $2 \times \frac12 \times \left(-\frac18\right)x^3 = -\frac18x^3$. It is not zero because you left out the $\frac1{16}x^3$ term, which would contribute $2 \times 1 \times \frac1{16}x^3 = +\frac18x^3$ and cancel it. A truncated series is only correct up to the power you kept.)

# Validity: when the infinite series converges
**The problem.** Put $x = 2$ into $(1 - x)^{-1} = 1 + x + x^2 + x^3 + \cdots$. The left side is $\frac{1}{1 - 2} = -1$. The right side is $1 + 2 + 4 + 8 + \cdots$, whose partial sums $1, 3, 7, 15, 31, \ldots$ grow without limit. Positive numbers can never add up to $-1$. So the equation is false at $x = 2$. Put $x = -1$: the left side is $\frac12$ and the right side is $1 - 1 + 1 - 1 + \cdots$, whose partial sums $1, 0, 1, 0, \ldots$ never settle. Also false. But at $x = 0.5$ the partial sums $1, 1.5, 1.75, 1.875, 1.9375, \ldots$ close in on $2 = \frac{1}{1 - 0.5}$, exactly as they should.

**What "equals" means for an infinite series.** An infinite sum $t_0 + t_1 + t_2 + \cdots$ has a value $S$ only if its partial sums $S_m = t_0 + t_1 + \cdots + t_m$ get as close to $S$ as we like, and stay there, as $m$ increases. We then say the series **converges** to $S$. If the partial sums grow without limit, or keep oscillating, the series **diverges** and has no value. The binomial expansion of $(1 + x)^n$ (when it does not terminate) converges to $(1 + x)^n$ when $|x| < 1$ and diverges when $|x| > 1$.

::: viz plot x=-2:2 y=-4:8 | The curve $y = \frac{1}{1 - x}$ and the partial sum $1 + x + x^2 + \cdots + x^N$ of its series. Increase N slowly from 1 to 20. Notice that for $-1 < x < 1$ the partial sums hug the curve more and more closely, but for $x > 1$ they shoot upwards and for $x < -1$ they swing wildly, getting worse as N grows. The window $-1 < x < 1$ is the interval of validity.
y = 1/(1 - x)
y = (1 - x^(floor(N) + 1))/(1 - x)
param N = 3 [1, 20]
:::

**Why the boundary is at $|x| = 1$: the ratio of terms.** Look at consecutive terms of the expansion of $(1 + x)^n$. Using the ratio rule from earlier,
$$\frac{t_{r + 1}}{t_r} = \frac{n - r}{r + 1}\,x.$$
As $r$ gets large, $\frac{n - r}{r + 1}$ gets closer and closer to $-1$ (divide top and bottom by $r$: $\frac{n/r - 1}{1 + 1/r} \to -1$). So far along the series, each term is roughly $-x$ times the one before. The series then behaves like a geometric series with ratio about $-x$:

- if $|x| < 1$, the terms eventually shrink geometrically and the sum converges;
- if $|x| > 1$, the terms eventually grow geometrically in size, so they cannot add up to anything.

You can see this numerically with $\sqrt{1 + x}$. At $x = 0.5$ the partial sums are $1, 1.25, 1.21875, 1.22656, 1.22412, 1.22498, \ldots$, homing in on $\sqrt{1.5} = 1.22474\ldots$. At $x = 3$ they are $1, 2.5, 1.375, 3.0625, -0.102, 6.543, -8.407, \ldots$, swinging further and further from $\sqrt4 = 2$. The same formula, a different $x$, and the series has become useless.

**What about $|x| = 1$ exactly?** At the endpoints the behaviour depends on $n$ and is beyond the course: for example $(1 + x)^{-1}$ diverges at $x = 1$ (the sum $1 - 1 + 1 - \cdots$) while $(1 + x)^{\frac12}$ converges at $x = 1$ to $\sqrt2$. A level asks only for the open interval, so the answer to "state the range of values of $x$ for which the expansion is valid" is **$|x| < 1$**, or equivalently $-1 < x < 1$, with strict inequalities.

**When there is no restriction.** If $n$ is a positive integer (or zero), the series stops, there is no infinite sum, and the expansion is valid for **all** $x$. A question that says "state the range of validity" is a strong hint that $n$ is negative or fractional.

**A second picture of the same idea.** Think of approximating a function by polynomials centred at $x = 0$. A polynomial is finite everywhere, but $\frac{1}{1 - x}$ blows up at $x = 1$. No series built at 0 can "see past" that blow-up: the series can only be valid as far as the nearest point where the function goes wrong, which is distance 1 from 0. For $(1 + x)^{\frac12}$ the function does not blow up at $x = -1$, but it stops being defined (as a real function) to the left of it, and that edge again limits the series to distance 1. In both cases the radius of validity is set by the distance to the nearest trouble spot. This picture becomes precise in complex analysis at university, and it is a good way to remember why the condition is a symmetric interval $|x| < 1$ even when the function itself is perfectly well behaved for, say, $x = 5$.

Pause and predict: is the expansion of $(1 + x)^{-1}$ valid at $x = -0.99$? (Yes: $|-0.99| < 1$. The series converges to $\frac{1}{0.01} = 100$, though it does so very slowly, because each term is $0.99$ times the last. Valid does not mean useful for approximation.)

# Expanding (a + bx)^n
**The booklet formula needs a 1.** The general expansion is for $(1 + x)^n$. To expand $(a + bx)^n$ when $n$ is not a positive integer, first take out the factor $a$:
$$(a + bx)^n = \left[a\left(1 + \frac{b}{a}x\right)\right]^n = a^n\left(1 + \frac{b}{a}x\right)^n.$$
Then expand $\left(1 + \frac{b}{a}x\right)^n$ with $\frac{b}{a}x$ in place of $x$, and multiply every term by $a^n$.

The most common error in this topic is forgetting to raise $a$ to the power $n$. For $(4 - x)^{\frac12}$ the factor outside is $4^{\frac12} = 2$, not 4. For $(2 + x)^{-3}$ it is $2^{-3} = \frac18$, not 2. For $(8 + 3x)^{\frac13}$ it is $8^{\frac13} = 2$.

**The validity condition moves.** The expansion of $(1 + u)^n$ is valid when $|u| < 1$. Here $u = \frac{b}{a}x$, so the condition is
$$\left|\frac{bx}{a}\right| < 1 \quad\Longleftrightarrow\quad |x| < \left|\frac{a}{b}\right|.$$
This is exactly the form all three specifications quote. For $(4 - x)^{\frac12} = 2\left(1 - \frac{x}{4}\right)^{\frac12}$, the condition is $\left|\frac{x}{4}\right| < 1$, so $|x| < 4$. For $(3 - 2x)^{-1}$, it is $\left|\frac{2x}{3}\right| < 1$, so $|x| < \frac32$. A good sense check: the expansion is valid up to the point where $a + bx = 0$, the value of $x$ that makes the bracket vanish, and no further. For $3 - 2x$ that is $x = \frac32$.

::: viz steps | Expanding $(4 - x)^{\frac12}$ up to the term in $x^3$, the way a mark scheme sets it out. Try each step yourself before revealing it.
**Take out the factor.** $(4 - x)^{\frac12} = 4^{\frac12}\left(1 - \frac{x}{4}\right)^{\frac12} = 2\left(1 - \frac{x}{4}\right)^{\frac12}$. (B1 for the 2 outside.)
--- step
**Expand the bracket with $u = -\frac{x}{4}$.**
$$\left(1 - \tfrac{x}{4}\right)^{\frac12} = 1 + \tfrac12\left(-\tfrac{x}{4}\right) + \frac{\frac12\left(-\frac12\right)}{2!}\left(-\tfrac{x}{4}\right)^2 + \frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{3!}\left(-\tfrac{x}{4}\right)^3$$
(M1 for the correct structure, with $(-\frac x4)$ in brackets.)
--- step
**Simplify each term.** $\tfrac12 \times \left(-\tfrac x4\right) = -\tfrac x8$. Next, $-\tfrac18 \times \tfrac{x^2}{16} = -\tfrac{x^2}{128}$. Then $\tfrac1{16} \times \left(-\tfrac{x^3}{64}\right) = -\tfrac{x^3}{1024}$. So the bracket is $1 - \tfrac x8 - \tfrac{x^2}{128} - \tfrac{x^3}{1024}$.
--- step
**Multiply by 2 and state validity.** $(4 - x)^{\frac12} = 2 - \tfrac x4 - \tfrac{x^2}{64} - \tfrac{x^3}{512} + \cdots$, valid for $\left|\tfrac x4\right| < 1$, that is $|x| < 4$. (A1 A1 for the terms, B1 for validity.)
:::

**When $a$ is negative.** Occasionally you meet something like $(-2 + x)^{-1}$. Taking out $-2$ gives $(-2)^{-1}\left(1 - \frac x2\right)^{-1} = -\frac12\left(1 - \frac x2\right)^{-1}$, which is fine for integer powers. For a fractional power such as $(-4 + x)^{\frac12}$ the real function is not defined near $x = 0$ at all, so no real expansion exists there; exam questions avoid this.

**When the variable term comes first.** $(x + 2)^{-1}$ is the same as $(2 + x)^{-1}$; write it with the constant first before taking out the factor. But $(1 + 2x)^{-1}$ expanded "in ascending powers of $x$" is quite different from an expansion in powers of $\frac1x$; at A level it is always ascending powers of $x$ near $x = 0$.

Pause and predict: what is the range of validity of the expansion of $(5 + 2x)^{-\frac32}$? (Take out $5^{-\frac32}$, leaving $\left(1 + \frac{2x}{5}\right)^{-\frac32}$. Valid for $\left|\frac{2x}{5}\right| < 1$, so $|x| < \frac52$. The power $-\frac32$ plays no part in the condition.)

# Approximations using the expansion
**The idea.** When $|x|$ is small, the terms of the series shrink fast, so the first few terms give an excellent approximation:
$$(1 + x)^n \approx 1 + nx \quad (\text{linear}), \qquad (1 + x)^n \approx 1 + nx + \frac{n(n - 1)}{2}x^2 \quad (\text{quadratic}).$$
The error is roughly the size of the first term you left out. With $x = 0.01$, each term is about a hundred times smaller than the last, so three terms are accurate to about six decimal places.

::: viz plot x=-0.95:2 y=-1:5 | The curve $y = (1 + x)^n$ with its linear, quadratic and cubic approximations from the binomial series. Start at $n = -1$ and look near $x = 0$: all four curves almost coincide. Now move right towards $x = 1$ and watch the approximations peel away, the linear one first. Try $n = 0.5$ and $n = -2$, and then $n = 2$, where the quadratic is exact because the series stops.
y = (1 + x)^n
y = 1 + n*x
y = 1 + n*x + n*(n - 1)/2*x^2
y = 1 + n*x + n*(n - 1)/2*x^2 + n*(n - 1)*(n - 2)/6*x^3
param n = -1 [-3, 3]
:::

**Choosing the value of $x$.** Exam questions usually give you an expansion and ask you to use it, with a suitable value of $x$, to estimate a root. The method:

1. Write the number you want in terms of the expression you expanded. If you have expanded $\sqrt{1 - 8x}$ and want $\sqrt{23}$, look for $x$ with $1 - 8x$ equal to 23 divided by a perfect square. Taking $x = 0.01$ gives $1 - 8x = 0.92 = \frac{23}{25}$, so $\sqrt{0.92} = \frac{\sqrt{23}}{5}$.
2. Check that $x$ lies in the range of validity (here $|8x| < 1$, so $|x| < \frac18$, and $0.01$ is fine), and ideally that $x$ is small, so the approximation is good.
3. Substitute into the truncated series and rearrange: $\sqrt{23} = 5\sqrt{0.92}$.

With $\sqrt{1 - 8x} = 1 - 4x - 8x^2 - 32x^3 - \cdots$ and $x = 0.01$:
$$\sqrt{0.92} \approx 1 - 0.04 - 0.0008 - 0.000032 = 0.959168, \qquad \sqrt{23} \approx 5 \times 0.959168 = 4.79584.$$
The true value is $4.7958315\ldots$, so the estimate is correct to five significant figures.

**Why not use $x$ = something larger?** You could try to reach $\sqrt{23}$ by making $1 - 8x = 23$, which needs $x = -2.75$. That is far outside $|x| < \frac18$: the series diverges and the "estimate" is nonsense. Exam questions often ask you to "explain why" a given value of $x$ is unsuitable; the answer is that it does not satisfy the validity condition (or, if it is valid but not small, that the approximation will be poor because the neglected terms are not small).

**Judging accuracy.** Two ways to comment on accuracy:

- **Compare with a calculator.** Percentage error $= \frac{|\text{approximation} - \text{true value}|}{\text{true value}} \times 100\%$. For $(1.1)^{-3} \approx 1 - 0.3 + 0.06 - 0.01 = 0.75$ against $0.751314\ldots$, the error is about $0.175\%$.
- **Look at the next term.** The first neglected term estimates the error. For $\sqrt{1.02} \approx 1.00995$, the next term is $\frac{1}{16}(0.02)^3 = 5 \times 10^{-7}$, so the estimate is good to about six decimal places, which a calculator confirms: $\sqrt{1.02} = 1.0099505\ldots$.

**A clever rearrangement.** Sometimes no simple choice works directly, and you must scale. To estimate $\sqrt{11}$ from the expansion of $\sqrt{4 - x}$: $\sqrt{3.96} = \sqrt{\frac{396}{100}} = \frac{6\sqrt{11}}{10}$. So $x = 0.04$ gives $\sqrt{11} = \frac{10}{6}\sqrt{3.96}$, and $\sqrt{3.96} \approx 2 - 0.01 - 0.000025 - 0.000000125 = 1.989974875$, so $\sqrt{11} \approx 3.31662479$, correct to eight significant figures. The art is finding a number close to the expansion's centre that is a perfect square times the number you want.

Pause and predict: using $(1 + x)^{\frac13} \approx 1 + \frac13x - \frac19x^2$, estimate $\sqrt[3]{1.03}$. (Put $x = 0.03$: $1 + 0.01 - 0.0001 = 1.0099$. A calculator gives $1.0099016\ldots$, so the error is about $1.6 \times 10^{-6}$, close to the next term $\frac5{81}(0.03)^3 \approx 1.7 \times 10^{-6}$.)

# Partial fractions, products and quotients
**Products and quotients.** To expand something like $\frac{1 + x}{(1 - 2x)^2}$, write it as a product $(1 + x)(1 - 2x)^{-2}$, expand the awkward factor, and multiply out, keeping only the powers you need:
$$(1 - 2x)^{-2} = 1 + (-2)(-2x) + \frac{(-2)(-3)}{2}(-2x)^2 + \cdots = 1 + 4x + 12x^2 + \cdots$$
$$(1 + x)(1 + 4x + 12x^2 + \cdots) = 1 + 4x + 12x^2 + x + 4x^2 + \cdots = 1 + 5x + 16x^2 + \cdots$$
To get the $x^2$ term of a product you need every pair of terms whose powers add to 2: here $1 \times 12x^2$ and $x \times 4x$. A grid with one factor's terms across the top and the other's down the side stops you missing a pair.

**Partial fractions first.** A rational function such as $\frac{3}{(1 + x)(1 - 2x)}$ could be expanded as a product of two series, but it is cleaner to split it into partial fractions and expand each simple piece. This is why questions on this topic so often begin "express in partial fractions". Find $A$ and $B$ with
$$\frac{3}{(1 + x)(1 - 2x)} = \frac{A}{1 + x} + \frac{B}{1 - 2x}, \qquad 3 = A(1 - 2x) + B(1 + x).$$
At $x = -1$: $3 = 3A$, so $A = 1$. At $x = \frac12$: $3 = \frac32B$, so $B = 2$. Then
$$\frac{1}{1 + x} = 1 - x + x^2 - \cdots, \qquad \frac{2}{1 - 2x} = 2(1 + 2x + 4x^2 + \cdots) = 2 + 4x + 8x^2 + \cdots,$$
and adding, $\frac{3}{(1 + x)(1 - 2x)} = 3 + 3x + 9x^2 + \cdots$.

**Validity of a combined expansion.** Each piece has its own interval: $\frac{1}{1 + x}$ needs $|x| < 1$ and $\frac{1}{1 - 2x}$ needs $|2x| < 1$, that is $|x| < \frac12$. The sum is valid only where **both** series converge, so where both conditions hold. Since $|x| < \frac12$ already implies $|x| < 1$, the combined condition is $|x| < \frac12$: always the **narrower** of the intervals. A frequent mark-losing slip is to give the wider one.

::: viz numberline from=-1.5 to=1.5 int=no | Condition A is the validity of $\frac{1}{1 - 2x}$, condition B the validity of $\frac{1}{1 + x}$. Drag x across the line. Every x that satisfies A also satisfies B, but not the other way round (try $x = 0.7$). The combined expansion needs both, so its interval is the smaller one, A.
A: abs(x) < 0.5
B: abs(x) < 1
:::

**Why partial fractions help with the general term.** With partial fractions you can write down any coefficient directly. For the function above, the coefficient of $x^r$ is $(-1)^r + 2 \times 2^r = (-1)^r + 2^{r + 1}$. Check $r = 2$: $1 + 8 = 9$. Multiplying two series together would make that general term much harder to see.

**Products of two roots.** For something like $\sqrt{\frac{1 + x}{1 - x}} = (1 + x)^{\frac12}(1 - x)^{-\frac12}$, expand each factor and multiply, taking care to collect all pairs. Each factor needs $|x| < 1$, so the product does too. The result here begins $1 + x + \frac12x^2 + \frac12x^3 + \cdots$, which you can check by squaring: the square should be $\frac{1 + x}{1 - x} = (1 + x)(1 + x + x^2 + \cdots) = 1 + 2x + 2x^2 + 2x^3 + \cdots$, and indeed $(1 + x + \frac12x^2 + \cdots)^2 = 1 + 2x + (1 + 1)x^2 + \cdots = 1 + 2x + 2x^2 + \cdots$.

Pause and predict: the expansion of $\frac{2}{1 - x} + \frac{1}{1 + 2x}$ is valid for which $x$? (The first piece needs $|x| < 1$, the second $|2x| < 1$. Both together: $|x| < \frac12$.)

# How the general binomial expansion is examined
Questions on this topic come in a small number of types, often stacked into one multi-part question. Here is a method for each.

**Type 1: "Find the first three (or four) terms, in ascending powers of $x$, of the binomial expansion of $(a + bx)^n$, and state the range of values of $x$ for which the expansion is valid."**
1. Write $(a + bx)^n = a^n\left(1 + \frac{b}{a}x\right)^n$, evaluating $a^n$ exactly.
2. Write the unsimplified expansion with $\left(\frac{b}{a}x\right)$ in brackets, up to the requested power.
3. Simplify each term, then multiply by $a^n$.
4. State validity as $|x| < \left|\frac{a}{b}\right|$, with a strict inequality.

**Type 2: "Hence, or otherwise, find the expansion of $\frac{p + qx}{(a + bx)^n}$."** Multiply your series by $(p + qx)$, collect terms up to the required power, and keep the same validity condition.

**Type 3: "Express $f(x)$ in partial fractions. Hence find the series expansion of $f(x)$ up to $x^2$, and state the range of validity."** Do the partial fractions carefully (check by recombining at one value of $x$), expand each piece separately, add, and give the narrowest interval.

**Type 4: "Use your expansion with a suitable value of $x$ to find an approximation to $\sqrt{\ldots}$."** Choose $x$ so the expression becomes a perfect square multiple of the target; say explicitly that this $x$ satisfies the validity condition; show the substitution; give the answer to the requested accuracy. If asked to explain why some other value of $x$ cannot be used, say it lies outside the range of validity.

**Type 5: "Given that the coefficient of $x$ is $p$ and of $x^2$ is $q$, find $n$ and $k$ in $(1 + kx)^n$."** Write $nk = p$ and $\frac{n(n - 1)}{2}k^2 = q$. Eliminate $k$ by squaring the first: $n^2k^2 = p^2$, so $\frac{n - 1}{2n}p^2 = q$, which is linear in $n$. Then find $k$.

**What earns and loses marks.**
- The method mark for an expansion is usually checked at the $x^2$ term: the form $\frac{n(n - 1)}{2}(kx)^2$ with the correct $n$ and $k$.
- Missing brackets, as in $kx^2$ for $(kx)^2$, loses that method mark.
- Forgetting $a^n$, or using $a$ instead of $a^n$, typically loses all accuracy marks.
- Validity must be a strict inequality in $x$, simplified: "$|x| < \frac32$" or "$-\frac32 < x < \frac32$". Writing $|x| < 1$ for $(3 - 2x)^{-1}$ scores nothing.
- "Exact" or "as fractions" means do not give decimals for coefficients.

Pause and predict: in Type 5, why do we square $nk = p$ rather than divide? (Because the $x^2$ condition contains $k^2$, so squaring the first equation lets us replace $k^2n^2$ by $p^2$ in one move. Dividing works too, but squaring gives a linear equation in $n$ immediately.)

# Worked examples
::: example d1 | A negative integer power
Find the first four terms, in ascending powers of $x$, of the binomial expansion of $(1 + x)^{-3}$, and state the range of values of $x$ for which it is valid. Use your expansion to estimate $1.1^{-3}$.
--- solution
Using $(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \frac{n(n - 1)(n - 2)}{3!}x^3 + \cdots$ with $n = -3$:
$$(1 + x)^{-3} = 1 + (-3)x + \frac{(-3)(-4)}{2}x^2 + \frac{(-3)(-4)(-5)}{6}x^3 + \cdots \quad\text{(M1)}$$
$$= 1 - 3x + 6x^2 - 10x^3 + \cdots \quad\text{(A1 A1)}$$
Valid for $|x| < 1$. (B1)

With $x = 0.1$, which is within the range of validity:
$$1.1^{-3} \approx 1 - 0.3 + 0.06 - 0.01 = 0.75.$$
The true value is $0.751314\ldots$, so the error is about $0.0013$, or $0.175\%$. The next term, $15x^4 = 0.0015$, is the main part of that error, as expected.
:::

::: example d2 | Taking out a factor
Find the binomial expansion of $\sqrt{4 - x}$, in ascending powers of $x$, up to and including the term in $x^3$, giving each coefficient as a simplified fraction. State the range of validity. By choosing a suitable value of $x$, use your expansion to find an approximation to $\sqrt{11}$.
--- solution
$$\sqrt{4 - x} = (4 - x)^{\frac12} = 4^{\frac12}\left(1 - \frac{x}{4}\right)^{\frac12} = 2\left(1 - \frac{x}{4}\right)^{\frac12} \quad\text{(B1)}$$
$$\left(1 - \frac x4\right)^{\frac12} = 1 + \frac12\left(-\frac x4\right) + \frac{\frac12\left(-\frac12\right)}{2}\left(-\frac x4\right)^2 + \frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{6}\left(-\frac x4\right)^3 + \cdots \quad\text{(M1)}$$
$$= 1 - \frac x8 - \frac{x^2}{128} - \frac{x^3}{1024} + \cdots$$
So
$$\sqrt{4 - x} = 2 - \frac x4 - \frac{x^2}{64} - \frac{x^3}{512} + \cdots \quad\text{(A1 A1)}$$
valid for $\left|\frac x4\right| < 1$, that is $|x| < 4$. (B1)

For $\sqrt{11}$: with $x = 0.04$, $4 - x = 3.96 = \frac{396}{100} = \frac{36 \times 11}{100}$, so $\sqrt{3.96} = \frac{6\sqrt{11}}{10}$, and $x = 0.04$ satisfies $|x| < 4$. (M1)
$$\sqrt{3.96} \approx 2 - 0.01 - 0.000025 - 0.000000125 = 1.989974875$$
$$\sqrt{11} \approx \frac{10}{6} \times 1.989974875 = 3.316624792 \quad\text{(A1)}$$
A calculator gives $\sqrt{11} = 3.316624790\ldots$, so the approximation is correct to nine significant figures. It is so good because $\frac x4 = 0.01$ is tiny.
:::

::: example d2 | Approximating a surd and explaining a bad choice
(a) Show that the expansion of $(1 - 8x)^{\frac12}$ up to the term in $x^3$ is $1 - 4x - 8x^2 - 32x^3$, and state its validity.
(b) Use $x = \frac{1}{100}$ to find an approximation to $\sqrt{23}$, giving your answer to 5 decimal places.
(c) Explain why $x = \frac{1}{4}$ should not be used to estimate $\sqrt{(1 - 8x)}$.
--- solution
(a)
$$(1 - 8x)^{\frac12} = 1 + \frac12(-8x) + \frac{\frac12\left(-\frac12\right)}{2}(-8x)^2 + \frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{6}(-8x)^3 + \cdots \quad\text{(M1)}$$
$$= 1 - 4x - \frac18(64x^2) + \frac1{16}(-512x^3) = 1 - 4x - 8x^2 - 32x^3 \quad\text{(A1, given answer, so every step shown)}$$
Valid for $|8x| < 1$, that is $|x| < \frac18$. (B1)

(b) With $x = 0.01$, $1 - 8x = 0.92 = \frac{23}{25}$, so $\sqrt{0.92} = \frac{\sqrt{23}}{5}$. (M1)
$$\sqrt{0.92} \approx 1 - 0.04 - 0.0008 - 0.000032 = 0.959168$$
$$\sqrt{23} \approx 5 \times 0.959168 = 4.79584 \quad\text{(A1)}$$
(The true value is $4.795831\ldots$.)

(c) $x = \frac14$ does not satisfy $|x| < \frac18$, so the expansion is not valid there and the series does not converge to $\sqrt{1 - 8x}$. Indeed $1 - 8 \times \frac14 = -1$, whose square root is not even real. (B1)
:::

::: example d3 | Partial fractions, then a series
Given that $f(x) = \dfrac{3 + 3x}{(1 - x)(1 + 2x)}$:
(a) express $f(x)$ in partial fractions;
(b) hence find the series expansion of $f(x)$ in ascending powers of $x$ up to and including the term in $x^3$, simplifying each term;
(c) state, with a reason, the range of values of $x$ for which your expansion is valid.
--- solution
(a) Let $\dfrac{3 + 3x}{(1 - x)(1 + 2x)} = \dfrac{A}{1 - x} + \dfrac{B}{1 + 2x}$, so $3 + 3x = A(1 + 2x) + B(1 - x)$. (M1)

$x = 1$: $6 = 3A$, so $A = 2$. $x = -\frac12$: $\frac32 = \frac32B$, so $B = 1$. (A1)
$$f(x) = \frac{2}{1 - x} + \frac{1}{1 + 2x}$$
(Check at $x = 0$: $f(0) = 3$ and $2 + 1 = 3$. Good.)

(b)
$$\frac{2}{1 - x} = 2(1 - x)^{-1} = 2(1 + x + x^2 + x^3 + \cdots) = 2 + 2x + 2x^2 + 2x^3 + \cdots \quad\text{(M1)}$$
$$\frac{1}{1 + 2x} = (1 + 2x)^{-1} = 1 - 2x + (2x)^2 - (2x)^3 + \cdots = 1 - 2x + 4x^2 - 8x^3 + \cdots \quad\text{(M1)}$$
$$f(x) = 3 + 0x + 6x^2 - 6x^3 + \cdots = 3 + 6x^2 - 6x^3 + \cdots \quad\text{(A1 A1)}$$
The $x$ term vanishes: $2x - 2x = 0$. Do not be alarmed by a zero coefficient; check it, then write the series without it.

(c) $(1 - x)^{-1}$ is valid for $|x| < 1$ and $(1 + 2x)^{-1}$ for $|x| < \frac12$. Both must hold, so the expansion of $f(x)$ is valid for $|x| < \frac12$. (B1)
:::

::: example d3 | Finding n and the constant
In the binomial expansion of $(1 + kx)^n$, where $k$ and $n$ are constants and $n$ is not a positive integer, the coefficient of $x$ is $-6$ and the coefficient of $x^2$ is $27$.
(a) Find the values of $n$ and $k$.
(b) Find the coefficient of $x^3$.
(c) State the range of validity of the expansion.
--- solution
(a) $nk = -6$ and $\dfrac{n(n - 1)}{2}k^2 = 27$. (M1 for both)

Squaring the first: $n^2k^2 = 36$. Divide the second equation by this: $\dfrac{n(n - 1)k^2}{2n^2k^2} = \dfrac{27}{36}$, so $\dfrac{n - 1}{2n} = \dfrac34$. (M1)

$4(n - 1) = 6n$, so $-4 = 2n$ and $n = -2$. Then $k = \dfrac{-6}{n} = 3$. (A1 A1)

Check: $(1 + 3x)^{-2}$ has $x$ coefficient $(-2)(3) = -6$ and $x^2$ coefficient $\frac{(-2)(-3)}{2} \times 9 = 27$. Correct.

(b) Coefficient of $x^3$: $\dfrac{(-2)(-3)(-4)}{6} \times 3^3 = -4 \times 27 = -108$. (M1 A1)

(c) Valid for $|3x| < 1$, that is $|x| < \frac13$. (B1)
:::

::: stretch | Central binomial coefficients
(a) Show that the coefficient of $x^r$ in the expansion of $(1 - 4x)^{-\frac12}$ is $\dbinom{2r}{r}$, so that
$$(1 - 4x)^{-\frac12} = 1 + 2x + 6x^2 + 20x^3 + 70x^4 + \cdots, \qquad |x| < \tfrac14.$$
(b) By considering $(1 - 4x)^{-\frac12} \times (1 - 4x)^{-\frac12}$, prove that for every non-negative integer $r$,
$$\sum_{k=0}^{r}\binom{2k}{k}\binom{2r - 2k}{r - k} = 4^r.$$
(c) Check your identity for $r = 3$ by direct calculation.
--- solution
(a) The coefficient of $x^r$ is
$$\frac{\left(-\frac12\right)\left(-\frac32\right)\left(-\frac52\right)\cdots\left(-\frac{2r - 1}{2}\right)}{r!}(-4)^r.$$
There are $r$ factors on top, each negative, so their product is $(-1)^r\dfrac{1 \times 3 \times 5 \times \cdots \times (2r - 1)}{2^r}$. Multiplying by $(-4)^r = (-1)^r4^r$, the signs cancel ($(-1)^{2r} = 1$) and $\frac{4^r}{2^r} = 2^r$, leaving
$$\frac{2^r \times 1 \times 3 \times 5 \times \cdots \times (2r - 1)}{r!}.$$
Now $2^r \times r! = 2 \times 4 \times 6 \times \cdots \times 2r$, the product of the even numbers up to $2r$. So multiply top and bottom by $r!$:
$$\frac{(1 \times 3 \times \cdots \times (2r - 1)) \times (2 \times 4 \times \cdots \times 2r)}{r!\,r!} = \frac{(2r)!}{r!\,r!} = \binom{2r}{r}.$$
For $r = 0, 1, 2, 3, 4$ this gives $1, 2, 6, 20, 70$. The expansion is valid for $|4x| < 1$, so $|x| < \frac14$.

(b) For $|x| < \frac14$,
$$(1 - 4x)^{-\frac12} \times (1 - 4x)^{-\frac12} = (1 - 4x)^{-1} = \sum_{r \ge 0}4^rx^r.$$
On the left, the coefficient of $x^r$ in the product of two series is obtained by pairing the $x^k$ term of the first with the $x^{r - k}$ term of the second, for $k = 0, 1, \ldots, r$, and adding: $\sum_{k=0}^{r}\binom{2k}{k}\binom{2r - 2k}{r - k}$. Two power series that are equal on an interval around 0 have equal coefficients, so this sum equals $4^r$.

(c) For $r = 3$: $\binom00\binom63 + \binom21\binom42 + \binom42\binom21 + \binom63\binom00 = 20 + 2 \times 6 + 6 \times 2 + 20 = 64 = 4^3$.

This identity has no simple direct counting proof that most people find, yet the series makes it two lines. That is the power of generating functions, a technique you will meet in Discrete Mathematics at university.
:::

# Common mistakes
- **Forgetting $a^n$.** $(4 - x)^{\frac12} = 2(1 - \frac x4)^{\frac12}$, not $4(1 - \frac x4)^{\frac12}$ and not $(1 - \frac x4)^{\frac12}$.
- **Missing brackets.** $(-3x)^2 = 9x^2$. Writing $-3x^2$ loses the method mark.
- **Wrong sequence of factors.** For $n = \frac12$ the factors are $\frac12, -\frac12, -\frac32, \ldots$ (each one less), not $\frac12, \frac13, \frac14$.
- **Using factorials of $n$.** $\binom{-2}{3}$ is not $\frac{(-2)!}{3!(-5)!}$; use the top form.
- **Wrong validity for $(a + bx)^n$.** For $(3 - 2x)^{-1}$ it is $|x| < \frac32$, not $|x| < 1$ and not $|x| < \frac23$.
- **Wider interval for combined expansions.** The combined interval is the narrower one.
- **Non-strict inequalities.** Validity is $|x| < 1$, never $|x| \le 1$.
- **Using an $x$ outside the interval** to approximate. Always state that your chosen $x$ is within the range of validity.
- **Missing pairs in a product.** The $x^2$ term of $(p + qx)(1 + ax + bx^2)$ is $pb + qa$, not just $pb$.

# Exam technique
- Write the booklet formula with your $n$ and your bracketed $kx$ substituted, **before** simplifying. This line earns the method mark.
- Simplify one term at a time: coefficient, then sign, then power. Keep fractions exact unless decimals are asked for.
- If a part says "show that", the answer is given: show every intermediate line, especially the $a^n$ factor and the simplification of each term.
- Check the first two terms using $(1 + kx)^n \approx 1 + nkx$, and check a root by squaring your series mentally up to $x^2$.
- When approximating, state the value of $x$, say why it is valid, show the substituted series, then rearrange to the target.
- For "find $n$ and $k$" questions, divide the $x^2$ equation by the square of the $x$ equation to get a linear equation in $n$, and check your values by recomputing both coefficients.
- Always finish with the range of validity if asked, as a simplified strict inequality in $x$.

# Board notes
- **AQA 7357.** Statement D1 extends the expansion of $(a + bx)^n$ to any rational $n$, including its use for approximation; be aware that it is valid for $\left|\frac{bx}{a}\right| < 1$; proof not required. A level only (not in AS 7356). Partial fractions (B16 in Algebra and functions) are commonly combined with it.
- **Edexcel 9MA0.** Topic 4.1 has the same content: extension to any rational $n$, use for approximation, validity $\left|\frac{bx}{a}\right| < 1$, and the expansion may be used together with partial fractions. A level only (not in AS 8MA0). Questions often begin "find the first three terms ... and state the range of values of $x$".
- **OCR H240.** Statement 1.04c covers the expansion of $(a + bx)^n$ for any rational $n$, including its use for approximation; the guidance notes say the general term is not required and that you may need to write the expression as $a^n\left(1 + \frac{b}{a}x\right)^n$ first. 1.04d covers the validity condition $\left|\frac{bx}{a}\right| < 1$, with proof not required. A level only.
- **All boards.** The formula booklet gives the expansion of $(1 + x)^n$ for $|x| < 1$, $n \in \mathbb{Q}$, but not the version for $(a + bx)^n$. Behaviour at $|x| = 1$ is not examined. Further Mathematics extends this to Maclaurin series, of which the binomial series is a special case.

# Connections
- **Binomial expansion for positive integer $n$** (previous lesson): the same coefficients in top form; the series terminates when $n$ is a non-negative integer.
- **Geometric series** (later in this unit): $(1 - x)^{-1} = 1 + x + x^2 + \cdots$ is the sum to infinity of a geometric series with ratio $x$, valid for $|x| < 1$.
- **Sequences, recurrence and sigma notation** (next lesson): partial sums, convergence and divergence, and sigma notation for series such as $\sum_{r \ge 0}\binom nr x^r$.
- **Partial fractions** (Algebra and functions): the main route to expanding rational functions.
- **Differentiation**: term-by-term differentiation of $(1 - x)^{-1}$ gives $(1 - x)^{-2}$; small-angle and linear approximations use the same idea.
- **Further Mathematics**: Maclaurin series $f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots$, of which the binomial series is a special case.
- **University**: convergence of series and radius of convergence (Analysis); generating functions for counting and for the running time of algorithms (Discrete Mathematics, as in the stretch problem).

# Summary
- For any rational $n$, $(1 + x)^n = 1 + nx + \frac{n(n - 1)}{2!}x^2 + \frac{n(n - 1)(n - 2)}{3!}x^3 + \cdots$, using the top form of the coefficient: $r$ factors, each one less than the last, over $r!$.
- If $n$ is a non-negative integer the series stops and is valid for all $x$; otherwise it is infinite and valid only for $|x| < 1$.
- Key expansions: $(1 - x)^{-1} = 1 + x + x^2 + \cdots$, $(1 + x)^{-2} = 1 - 2x + 3x^2 - \cdots$, $(1 + x)^{\frac12} = 1 + \frac12x - \frac18x^2 + \frac1{16}x^3 - \cdots$.
- For $(a + bx)^n$, write $a^n\left(1 + \frac{b}{a}x\right)^n$; valid for $\left|\frac{bx}{a}\right| < 1$.
- Outside the interval the terms grow roughly geometrically and the series diverges; inside, the first few terms give accurate approximations, with error about the size of the first neglected term.
- Expand rational functions via partial fractions; a combined expansion is valid on the narrower interval.
- To find $n$ and $k$ from coefficients, solve $nk = p$ and $\frac{n(n - 1)}{2}k^2 = q$.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content D: Sequences and series, statement D1 (aqa.org.uk, opened in this run).
- OCR, A Level Mathematics A H240 specification, section 1.04 Sequences and series, statements 1.04c and 1.04d with guidance notes.
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topic 4 Sequences and series, 4.1.
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 2 Pure, binomial expansion for rational $n$ and validity.
- ExamSolutions (`examsolutions`), binomial series for negative and fractional powers, for worked exam-style solutions.
- Maths Genie (`mathsgenie`), Edexcel binomial expansion questions by topic, and Physics and Maths Tutor (`pmt-alevel`) for A level Paper 1 and Paper 2 questions combining binomial series with partial fractions.
- STEP Support Programme (`step-support`), for problems in the style of the stretch, where series are multiplied and coefficients compared.

# Retrieval
Q: What is the coefficient of $x^r$ in $(1 + x)^n$ for any rational $n$?
A: $\frac{n(n - 1)(n - 2)\cdots(n - r + 1)}{r!}$: $r$ factors on top, each one less than the last.

Q: Why can the factorial formula $\frac{n!}{r!(n - r)!}$ not be used for $n = -2$?
A: Factorials of negative numbers and fractions are undefined; the top form has no factorial of $n$.

Q: State the expansion of $(1 - x)^{-1}$ and its validity.
A: $1 + x + x^2 + x^3 + \cdots$, valid for $|x| < 1$.

Q: First four terms of $(1 + x)^{\frac12}$?
A: $1 + \frac12x - \frac18x^2 + \frac1{16}x^3$.

Q: When is the expansion of $(1 + x)^n$ valid for all $x$?
A: When $n$ is a non-negative integer, because the series terminates.

Q: Range of validity of the expansion of $(a + bx)^n$ for non-integer or negative $n$?
A: $\left|\frac{bx}{a}\right| < 1$, that is $|x| < \left|\frac ab\right|$.

Q: First step in expanding $(9 + 2x)^{-\frac12}$?
A: Take out $9^{-\frac12} = \frac13$: $\frac13\left(1 + \frac{2x}{9}\right)^{-\frac12}$.

Q: Validity of a sum of two expansions valid for $|x| < 1$ and $|x| < \frac12$?
A: $|x| < \frac12$, the narrower interval.

Q: Why does the series diverge for $|x| > 1$?
A: The ratio of consecutive terms tends to $-x$, so the terms eventually grow in size like a geometric series.

Q: What value of $x$ in $(1 - 8x)^{\frac12}$ gives an estimate of $\sqrt{23}$?
A: $x = 0.01$, since $\sqrt{0.92} = \frac{\sqrt{23}}{5}$.

# Questions
::: q mcq d1 id=br-01 sec=1 kind=detail
On which boards is the binomial expansion for negative and fractional $n$ part of the AS papers?
- [ ] AQA only
- [ ] Edexcel and OCR only
- [ ] All three boards
- [x] None of them: it is A level (second year) content on all three
--- explanation
AQA D1, Edexcel 4.1 and OCR 1.04c to 1.04d all place the extension to rational $n$ in the full A level only. The AS papers include only the positive integer case.
:::

::: q mcq d1 id=br-02 sec=2 kind=detail
Why is the formula $\binom nr = \frac{n!}{r!\,(n - r)!}$ not used to find coefficients in $(1 + x)^{-2}$?
- [ ] It gives the right numbers but with the wrong signs
- [x] $(-2)!$ and $(-2 - r)!$ are undefined, so the top form $\frac{n(n - 1)\cdots(n - r + 1)}{r!}$ is used instead
- [ ] The expansion of $(1 + x)^{-2}$ has no binomial coefficients
- [ ] It only fails for $r > 2$
--- explanation
Factorials are defined only for non-negative integers. The top form has $r$ factors starting at $n$ and makes sense for any $n$. The coefficients do exist ($1, -2, 3, -4, \ldots$), so the third option is wrong, and the factorial form fails for every $r \ge 1$, not just large $r$.
:::

::: q numeric d1 id=br-03 sec=2 answer=-20 tol=0
Find the coefficient of $x^3$ in the expansion of $(1 + x)^{-4}$.
--- explanation
$\frac{(-4)(-5)(-6)}{3!} = \frac{-120}{6} = -20$.
:::

::: q mcq d1 id=br-04 sec=3
Which is the expansion of $(1 + x)^{-1}$ up to the term in $x^3$?
- [ ] $1 + x + x^2 + x^3$
- [x] $1 - x + x^2 - x^3$
- [ ] $1 - x - x^2 - x^3$
- [ ] $-1 + x - x^2 + x^3$
--- explanation
The coefficients are $\frac{(-1)(-2)\cdots(-r)}{r!} = (-1)^r$, so the signs alternate starting with $+1$. The first option is $(1 - x)^{-1}$. The third has the wrong signs from $x^2$ on, and the fourth starts at $-1$, but every binomial expansion of $(1 + x)^n$ starts at 1.
:::

::: q numeric d2 id=br-05 sec=3 answer=-0.11111 tol=0.0005
Find the coefficient of $x^2$ in the expansion of $(1 + x)^{\frac13}$, as a decimal to 4 significant figures.
--- explanation
$\frac{\frac13\left(-\frac23\right)}{2} = -\frac{2}{9} \times \frac12 = -\frac19 \approx -0.1111$.
:::

::: q written d2 id=br-06 sec=3 marks=4
Find the binomial expansion of $(1 - x)^{-\frac12}$ in ascending powers of $x$ up to and including the term in $x^3$, giving each coefficient as an exact fraction.
--- markscheme
- M1: correct structure with $n = -\frac12$ and $(-x)$ in brackets, for example $\frac{(-\frac12)(-\frac32)}{2}(-x)^2$
- A1: $1 + \frac12x$
- A1: $+\frac38x^2$
- A1: $+\frac5{16}x^3$
--- model
$(1 - x)^{-\frac12} = 1 + \left(-\frac12\right)(-x) + \frac{\left(-\frac12\right)\left(-\frac32\right)}{2}(-x)^2 + \frac{\left(-\frac12\right)\left(-\frac32\right)\left(-\frac52\right)}{6}(-x)^3 + \cdots = 1 + \frac12x + \frac38x^2 + \frac5{16}x^3 + \cdots$
--- explanation
Every coefficient factor is negative and every power of $(-x)$ supplies a matching sign, so all terms are positive. The ratio method checks it: multiply by $-\frac12 \cdot (-1)$, then $-\frac34 \cdot (-1)$, then $-\frac56 \cdot (-1)$.
:::

::: q mcq d1 id=br-07 sec=4 kind=detail
What do the A level specifications say about proving the binomial expansion for rational $n$?
- [ ] It must be proved by induction on $n$
- [ ] It must be proved by multiplying out $n$ brackets
- [x] Proof is not required; the idea comes from Maclaurin series and term-by-term differentiation
- [ ] It can be proved by Pascal's triangle
--- explanation
All three boards state "proof not required". Induction and multiplying out brackets only work for positive integer $n$, and Pascal's triangle has rows only for whole-number $n$.
:::

::: q written d3 id=br-08 sec=4 marks=4
Square $1 + \frac12x - \frac18x^2$, the first three terms of the expansion of $\sqrt{1 + x}$, giving the result in full. Explain why the answer is not exactly $1 + x$, and show that including the next term, $\frac1{16}x^3$, removes the $x^3$ term of the square.
--- markscheme
- M1: attempt to square, collecting powers of $x$
- A1: $1 + x - \frac18x^3 + \frac1{64}x^4$ (with the $x^2$ term shown to be $\frac14 - \frac14 = 0$)
- B1: explanation that a truncated series is only correct up to the power kept, so higher powers need not cancel
- B1: extra $x^3$ contribution $2 \times 1 \times \frac1{16}x^3 = \frac18x^3$ cancels $-\frac18x^3$
--- model
$\left(1 + \frac12x - \frac18x^2\right)^2 = 1 + x + \left(\frac14 - \frac14\right)x^2 + 2\left(\frac12\right)\left(-\frac18\right)x^3 + \frac1{64}x^4 = 1 + x - \frac18x^3 + \frac1{64}x^4$. Because we stopped at $x^2$, the square is correct only up to $x^2$; the terms we left out would contribute to $x^3$ and beyond. Adding $\frac1{16}x^3$ contributes $2 \times 1 \times \frac1{16}x^3 = \frac18x^3$ to the square, which cancels $-\frac18x^3$.
--- explanation
This is the "multiply back" check from the lesson. It confirms the coefficients and shows why each extra term is needed.
:::

::: q mcq d1 id=br-09 sec=5 kind=detail
For which values of $x$ is the expansion of $(1 + x)^{-2}$ valid?
- [ ] All real $x$
- [ ] $|x| \le 1$
- [x] $|x| < 1$
- [ ] $|x| < 2$
--- explanation
For negative or fractional $n$ the series of $(1 + x)^n$ converges to it for $|x| < 1$. The inequality is strict: endpoint behaviour is not examined and the series diverges at $x = -1$ here. "All real $x$" is true only for non-negative integer $n$, and the power $-2$ has no effect on the interval.
:::

::: q mcq d2 id=br-10 sec=5
What happens to the partial sums $1$, $1 + x$, $1 + x + x^2$, ... of the series for $(1 - x)^{-1}$ when $x = 2$?
- [ ] They approach $-1$, which equals $\frac{1}{1 - 2}$
- [ ] They approach 0
- [x] They are $1, 3, 7, 15, \ldots$ and grow without limit, so the series diverges and does not equal $-1$
- [ ] They alternate between 1 and 3
--- explanation
Each partial sum is $2^{m + 1} - 1$. Positive terms cannot add to $-1$. This is why the expansion needs $|x| < 1$. The alternating pattern $1, 0, 1, 0$ happens at $x = -1$, not at $x = 2$.
:::

::: q mcq d2 id=br-11 sec=5 kind=detail
For which values of $n$ is the binomial expansion of $(1 + x)^n$ valid for every real $x$?
- [ ] All negative integers
- [ ] All rational $n$ with $|n| < 1$
- [x] Non-negative integers only, because only then does the series terminate
- [ ] Positive fractions only
--- explanation
If $n$ is $0, 1, 2, \ldots$, the factor $(n - n) = 0$ eventually appears and the series becomes a polynomial, an identity for all $x$. For any other $n$ the series is infinite and valid only for $|x| < 1$.
:::

::: q mcq d1 id=br-12 sec=6 kind=detail
State the range of validity of the expansion of $(3 - 2x)^{-1}$ in ascending powers of $x$.
- [ ] $|x| < 1$
- [ ] $|x| < \frac23$
- [x] $|x| < \frac32$
- [ ] $|x| < 3$
--- explanation
$(3 - 2x)^{-1} = \frac13\left(1 - \frac{2x}{3}\right)^{-1}$, valid for $\left|\frac{2x}{3}\right| < 1$, so $|x| < \frac32$. Note that $x = \frac32$ makes the bracket zero. The option $\frac23$ is the reciprocal mistake; $|x| < 1$ forgets to rescale.
:::

::: q numeric d2 id=br-13 sec=6 answer=0.125 tol=0.0001
Find the coefficient of $x^2$ in the expansion of $\frac{1}{2 + x}$ in ascending powers of $x$.
--- explanation
$\frac{1}{2 + x} = \frac12\left(1 + \frac x2\right)^{-1} = \frac12\left(1 - \frac x2 + \frac{x^2}{4} - \cdots\right)$, so the coefficient is $\frac18 = 0.125$.
:::

::: q written d2 id=br-14 sec=6 marks=5
Find the first three terms, in ascending powers of $x$, of the binomial expansion of $\sqrt[3]{8 + 3x}$, giving each coefficient in its simplest form, and state the range of values of $x$ for which the expansion is valid.
--- markscheme
- B1: $8^{\frac13} = 2$ taken out, giving $2\left(1 + \frac{3x}{8}\right)^{\frac13}$
- M1: correct structure, for example $\frac{\frac13(-\frac23)}{2}\left(\frac{3x}{8}\right)^2$
- A1: $2 + \frac14x$
- A1: $-\frac1{32}x^2$
- B1: $|x| < \frac83$
--- model
$(8 + 3x)^{\frac13} = 2\left(1 + \frac{3x}{8}\right)^{\frac13} = 2\left[1 + \frac13 \cdot \frac{3x}{8} + \frac{\frac13\left(-\frac23\right)}{2}\left(\frac{3x}{8}\right)^2 + \cdots\right] = 2\left[1 + \frac x8 - \frac19 \cdot \frac{9x^2}{64}\right] = 2 + \frac x4 - \frac{x^2}{32} + \cdots$, valid for $\left|\frac{3x}{8}\right| < 1$, that is $|x| < \frac83$.
--- explanation
The two traps are writing 8 instead of $8^{\frac13} = 2$ outside the bracket, and writing $\frac{3x^2}{8}$ for $\left(\frac{3x}{8}\right)^2$.
:::

::: q numeric d2 id=br-15 sec=6 answer=-0.001953125 tol=0.000001
In the expansion of $\sqrt{4 - x}$ (worked example 2), the coefficient of $x^3$ is $-\frac{1}{512}$. Give it as a decimal.
--- explanation
$2 \times \frac1{16} \times \left(-\frac1{64}\right) = -\frac{1}{512} = -0.001953125$. The 2 comes from $4^{\frac12}$, the $\frac1{16}$ from $\binom{\frac12}{3}$ and the $-\frac1{64}$ from $\left(-\frac14\right)^3$.
:::

::: q numeric d2 id=br-16 sec=7 answer=1.0099 tol=0.00005
Use $(1 + x)^{\frac13} \approx 1 + \frac13x - \frac19x^2$ with a suitable value of $x$ to estimate $\sqrt[3]{1.03}$. Give your answer to 4 decimal places.
--- explanation
With $x = 0.03$: $1 + 0.01 - 0.0001 = 1.0099$. A calculator gives $1.0099016\ldots$, so the estimate is correct to 4 decimal places (in fact to about 6).
:::

::: q mcq d2 id=br-17 sec=7 kind=detail
You have expanded $\sqrt{1 - 8x}$. Which value of $x$ lets you estimate $\sqrt{23}$, and how?
- [ ] $x = -2.75$, because $1 - 8x = 23$
- [x] $x = 0.01$, because $\sqrt{0.92} = \frac{\sqrt{23}}{5}$, so $\sqrt{23} = 5\sqrt{0.92}$
- [ ] $x = 0.23$, because then $8x$ involves 23
- [ ] $x = 0.1$, because $1 - 0.8 = 0.2$
--- explanation
$x = -2.75$ gives exactly 23 but is far outside $|x| < \frac18$, so the series diverges. $x = 0.23$ is also outside the interval and gives $\sqrt{-0.84}$. $x = 0.1$ is inside the interval, but $\sqrt{0.2}$ is not a simple multiple of $\sqrt{23}$, and with $8x = 0.8$ the terms shrink slowly, so the estimate would be poor.
:::

::: q mcq d3 id=br-18 sec=7
A student uses $\sqrt{1 + x} \approx 1 + \frac12x - \frac18x^2$ with $x = 3$ to "estimate" $\sqrt4$ and gets $1.375$. What is the best explanation of the failure?
- [ ] They should have used more decimal places
- [ ] The formula is wrong for $n = \frac12$
- [x] $x = 3$ lies outside $|x| < 1$, so the series diverges and its partial sums do not approach $\sqrt4$
- [ ] They should have used $x = -3$ instead
--- explanation
At $x = 3$ the partial sums are $1, 2.5, 1.375, 3.06, -0.10, \ldots$, swinging further away from 2. The formula is correct; it is simply not valid there. $x = -3$ is also outside the interval and gives $\sqrt{-2}$.
:::

::: q numeric d2 id=br-19 sec=8 answer=16 tol=0
Find the coefficient of $x^2$ in the expansion of $\dfrac{1 + x}{(1 - 2x)^2}$ in ascending powers of $x$.
--- explanation
$(1 - 2x)^{-2} = 1 + 4x + 12x^2 + \cdots$. Multiply by $(1 + x)$: the $x^2$ terms are $1 \times 12x^2$ and $x \times 4x$, giving $16$.
:::

::: q mcq d2 id=br-20 sec=8 kind=detail
The expansion of $\dfrac{2}{1 - x} + \dfrac{1}{1 + 2x}$ in ascending powers of $x$ is valid for:
- [ ] $|x| < 1$
- [x] $|x| < \frac12$
- [ ] $|x| < 2$
- [ ] $\frac12 < |x| < 1$
--- explanation
The first series needs $|x| < 1$ and the second $|x| < \frac12$. Both must hold, so the narrower interval $|x| < \frac12$ applies. The last option is where only the first one converges.
:::

::: q written d3 id=br-21 sec=8 marks=6
(a) Express $\dfrac{3}{(1 + x)(1 - 2x)}$ in partial fractions.
(b) Hence find its expansion in ascending powers of $x$ up to and including the term in $x^2$.
(c) State the range of values of $x$ for which this expansion is valid.
--- markscheme
- M1: $3 = A(1 - 2x) + B(1 + x)$ and an attempt to find $A$ and $B$
- A1: $\frac{1}{1 + x} + \frac{2}{1 - 2x}$
- M1: correct expansion of at least one of $(1 + x)^{-1}$ or $(1 - 2x)^{-1}$
- A1: $1 - x + x^2$ and $2 + 4x + 8x^2$
- A1: $3 + 3x + 9x^2$
- B1: $|x| < \frac12$
--- model
(a) $3 = A(1 - 2x) + B(1 + x)$. $x = -1$: $A = 1$. $x = \frac12$: $B = 2$. So $\frac{1}{1 + x} + \frac{2}{1 - 2x}$.
(b) $(1 + x)^{-1} = 1 - x + x^2 - \cdots$ and $2(1 - 2x)^{-1} = 2 + 4x + 8x^2 + \cdots$, total $3 + 3x + 9x^2 + \cdots$.
(c) $|x| < 1$ and $|x| < \frac12$ both needed, so $|x| < \frac12$.
--- explanation
A check: at $x = 0$ the function is 3, matching the constant term. The general coefficient is $(-1)^r + 2^{r + 1}$, which gives 9 for $r = 2$.
:::

::: q mcq d2 id=br-22 sec=9 kind=detail
In an exam question on $(a + bx)^n$, where is the method mark for "an attempt at the binomial expansion" usually checked?
- [ ] On the constant term only
- [x] On the $x^2$ term: the form $\frac{n(n - 1)}{2}(kx)^2$ with the correct $n$ and bracketed $kx$
- [ ] On the range of validity
- [ ] Only on the final simplified answer
--- explanation
Mark schemes typically award M1 for the correct structure of the $x^2$ (or $x^3$) term, which is why the unsimplified line with brackets is worth writing. The constant term is too easy to show method, validity is a separate B mark, and the final answer earns the A marks.
:::

::: q numeric d3 id=br-23 sec=4 answer=70 tol=0
Using the result of the stretch problem, or directly, find the coefficient of $x^4$ in the expansion of $(1 - 4x)^{-\frac12}$.
--- explanation
$\frac{\left(-\frac12\right)\left(-\frac32\right)\left(-\frac52\right)\left(-\frac72\right)}{24}(-4)^4 = \frac{105/16}{24} \times 256 = 70 = \binom84$.
:::

::: q numeric d3 id=br-24 sec=9 answer=2.5 tol=0.0001
In the expansion of $(1 + kx)^n$, the coefficient of $x$ is $2$ and the coefficient of $x^2$ is $-\frac12$. Find $k$.
--- explanation
$nk = 2$ and $\frac{n(n - 1)}{2}k^2 = -\frac12$. Dividing by $n^2k^2 = 4$: $\frac{n - 1}{2n} = -\frac18$, so $8(n - 1) = -2n$, $n = \frac45$, and $k = \frac{2}{n} = \frac52 = 2.5$. Check: $\frac{\frac45 \times (-\frac15)}{2} \times \frac{25}{4} = -\frac{2}{25} \times \frac{25}{4} = -\frac12$.
:::

::: q mcq d1 id=br-25 sec=1
Which of these expansions needs the general (rational $n$) binomial series and a range of validity?
- [ ] $(1 + 2x)^5$
- [ ] $(3 - x)^4$
- [x] $\dfrac{1}{(1 + 2x)^3}$
- [ ] $(2 + x)^0$
--- explanation
$\frac{1}{(1 + 2x)^3} = (1 + 2x)^{-3}$ has a negative power, so its series is infinite and valid for $|x| < \frac12$. The others have non-negative integer powers, so they are finite polynomials valid for all $x$.
:::
