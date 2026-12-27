---
id: afm.complex-numbers.complex-numbers-and-trig-identities
title: Complex numbers and trig identities
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Use De Moivre's theorem and the binomial expansion of $(\cos\theta + i\sin\theta)^n$ to express $\cos n\theta$ and $\sin n\theta$ as polynomials in $\cos\theta$ and $\sin\theta$, for example $\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$.
- Derive formulae for $\tan n\theta$ in terms of $t = \tan\theta$, such as $\tan 4\theta = \frac{4t - 4t^3}{1 - 6t^2 + t^4}$, stating when they are valid.
- Use $z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$ to express powers and products such as $\cos^6\theta$ and $\sin^3\theta\cos^2\theta$ as sums of multiple angles.
- Integrate powers of sine and cosine exactly using those expressions, and explain why only the constant term survives over a full period.
- Use the identities to solve polynomial equations by a trigonometric substitution and to find exact values such as $\sin^2\frac{\pi}{5} = \frac{5 - \sqrt5}{8}$ and $\tan\frac{\pi}{8} = \sqrt2 - 1$.
- Set out "show that" and "hence" questions on this topic in the way mark schemes reward.

# Prerequisites
- De Moivre's theorem and its consequences (two lessons ago): $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$, $z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$ for $z = e^{i\theta}$, and the triple angle formulae derived there.
- Roots of unity (the previous lesson), in particular the substitution $u = z + \frac1z$ that gave $\cos\frac{2\pi}{5}$ exactly.
- The binomial expansion of $(a + b)^n$ with Pascal's triangle, and the powers of $i$: $i^2 = -1$, $i^3 = -i$, $i^4 = 1$.
- A-level Mathematics trigonometry: $\sin^2\theta + \cos^2\theta = 1$, the compound and double angle formulae, and integrating $\cos k\theta$ and $\sin k\theta$.
- Sums and products of the roots of a polynomial.

# Why this topic matters
In A-level Mathematics you proved $\cos 2\theta = 2\cos^2\theta - 1$ from the compound angle formula, and perhaps ground out $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ by writing $3\theta = 2\theta + \theta$ and expanding twice. Try $\cos 5\theta$ that way and you will fill a page with $\sin 2\theta\sin 3\theta$ terms and probably make a sign error. And try integrating $\cos^6\theta$: the double angle formula $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$ has to be applied, cubed, expanded, and applied again to the $\cos^2 2\theta$ that appears.

Complex numbers turn both jobs into a single binomial expansion. The reason is one line of algebra you already know: with $z = e^{i\theta}$,
$$\cos\theta + i\sin\theta = z, \qquad 2\cos\theta = z + \frac1z, \qquad 2i\sin\theta = z - \frac1z.$$
The first identity sends a multiple angle $n\theta$ to a **power** $z^n$; the second and third send a **power** of $\cos\theta$ or $\sin\theta$ to a power of $z \pm \frac1z$. Powers of a binomial are exactly what the binomial theorem handles. So:
- **multiple angles into powers**: expand $(c + is)^n$, where $c = \cos\theta$ and $s = \sin\theta$, and compare real and imaginary parts;
- **powers into multiple angles**: expand $\left(z \pm \frac1z\right)^n$, pair $z^k$ with $z^{-k}$, and replace each pair by $2\cos k\theta$ or $2i\sin k\theta$.

These are the two directions of the same bridge, and this lesson crosses it both ways many times. The De Moivre lesson introduced both directions with $n = 3$; here you learn to drive them for any $n$, with tangents and products as well, and to use the results for integration, equation solving and exact values.

**Where it is examined.** The Department for Education subject content, statement B8, requires you to "understand de Moivre's theorem and use it to find multiple angle formulae and sums of series". Pearson Edexcel 9FM0 Core Pure lists the use of De Moivre's theorem to find trigonometric identities explicitly, including expressing powers of $\sin\theta$ and $\cos\theta$ in terms of multiple angles. AQA 7367 (statement B8) and OCR H245 cover the same content under multiple angle formulae. A typical question has three parts: "Use De Moivre's theorem to show that $\cos 5\theta = \ldots$", "Hence solve $16x^5 - 20x^3 + 5x = \ldots$", "Hence find the exact value of $\ldots$". Another typical question: "Show that $32\cos^6\theta = \cos 6\theta + 6\cos 4\theta + 15\cos 2\theta + 10$ and hence find $\int_0^{\pi/6}\cos^6\theta\,d\theta$."

**Beyond the exam.** The polynomial with $\cos n\theta = T_n(\cos\theta)$ is the **Chebyshev polynomial** $T_n$. Chebyshev polynomials are the best polynomials for approximating functions on an interval, and they are how calculators and numerical libraries evaluate functions such as $\sin$ and $\exp$ quickly. Expressing $\cos^n\theta$ as a sum of $\cos k\theta$ is the simplest example of a **Fourier series**: writing a periodic signal as a sum of pure frequencies. A guitar string played hard produces a signal like $\cos^3\omega t$, and the identity $\cos^3\theta = \frac34\cos\theta + \frac14\cos 3\theta$ says that it contains the third harmonic at a quarter of the strength of the main note.

**Pause and predict.** Without calculation, guess which of these will contain only cosines and which will contain only sines when written as sums of multiple angles: $\cos^5\theta$, $\sin^5\theta$, $\sin^4\theta$, $\sin^3\theta\cos^2\theta$. (Answer: $\cos^5\theta$ and $\sin^4\theta$ give cosines only; $\sin^5\theta$ and $\sin^3\theta\cos^2\theta$ give sines only. The rule, explained in section 5, is that an odd power of $\sin\theta$ gives sines and an even power gives cosines, because $\sin$ is odd and $\cos$ is even.)

# The two engines
**Engine 1: from $(\cos\theta + i\sin\theta)^n$.** By De Moivre's theorem,
$$\cos n\theta + i\sin n\theta = (c + is)^n = \sum_{r=0}^{n}\binom{n}{r}c^{n-r}(is)^r.$$
The powers of $i$ cycle: $i^0 = 1$, $i^1 = i$, $i^2 = -1$, $i^3 = -i$, then repeat. So the terms with **even** $r$ are real, with alternating signs $+, -, +, \ldots$, and the terms with **odd** $r$ are imaginary, again with alternating signs. Equating real and imaginary parts:
$$\cos n\theta = c^n - \binom{n}{2}c^{n-2}s^2 + \binom{n}{4}c^{n-4}s^4 - \cdots,$$
$$\sin n\theta = \binom{n}{1}c^{n-1}s - \binom{n}{3}c^{n-3}s^3 + \binom{n}{5}c^{n-5}s^5 - \cdots.$$
These two formulae hold for every positive integer $n$ and every $\theta$. They are not yet "in terms of $\cos\theta$" or "in terms of $\sin\theta$" alone; the conversion is the next section.

**Engine 2: from $z \pm \frac1z$.** For $z = e^{i\theta}$, De Moivre gives $z^k = \cos k\theta + i\sin k\theta$ and $z^{-k} = \cos k\theta - i\sin k\theta$, so
$$z^k + \frac{1}{z^k} = 2\cos k\theta, \qquad z^k - \frac{1}{z^k} = 2i\sin k\theta.$$
With $k = 1$ these say $2\cos\theta = z + \frac1z$ and $2i\sin\theta = z - \frac1z$. So
$$(2\cos\theta)^n = \left(z + \frac1z\right)^n, \qquad (2i\sin\theta)^n = \left(z - \frac1z\right)^n.$$
Expand the right side by the binomial theorem. The terms come in pairs $z^k$ and $z^{-k}$ with equal coefficients (Pascal's triangle is symmetric), and each pair becomes $2\cos k\theta$ or, with alternating signs, $2i\sin k\theta$.

**Why two engines?** They point in opposite directions:

| Want | Start from | Typical result |
|---|---|---|
| $\cos n\theta$ or $\sin n\theta$ as a polynomial in $\cos\theta$ or $\sin\theta$ | $(c + is)^n$, equate parts | $\cos 4\theta = 8c^4 - 8c^2 + 1$ |
| $\tan n\theta$ in terms of $\tan\theta$ | $(c + is)^n$, divide imaginary by real part | $\tan 3\theta = \frac{3t - t^3}{1 - 3t^2}$ |
| $\cos^n\theta$, $\sin^n\theta$ or a product as a sum of $\cos k\theta$ or $\sin k\theta$ | $\left(z \pm \frac1z\right)^n$, pair terms | $\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3)$ |

A useful way to remember which is which: **a power on the outside of the bracket in the answer** ($\cos^n\theta$) means you start with Engine 2; **a multiple inside the bracket in the answer** ($\cos n\theta$) means you start with Engine 1. Exam questions usually tell you which to use ("by considering $\left(z + \frac1z\right)^6$", "using De Moivre's theorem"), but you should be able to choose.

**A note on the conditions.** Engine 2 needs $|z| = 1$, because $z^{-1} = z^*$ only on the unit circle, and the identities $z^k + z^{-k} = 2\cos k\theta$ need $z = e^{i\theta}$ exactly. If a question says "$z = \cos\theta + i\sin\theta$", that is the condition. If it only says "$z + \frac1z = 2\cos\theta$", you are expected to recognise it.

**Pause and predict.** If $z = e^{i\theta}$ and $z + \frac1z = \frac32$, what is $z^2 + \frac{1}{z^2}$? (Answer: square: $z^2 + 2 + \frac{1}{z^2} = \frac94$, so $z^2 + \frac{1}{z^2} = \frac14$. In trigonometric language, $2\cos\theta = \frac32$ gives $2\cos 2\theta = 2(2\cos^2\theta - 1) = 2\left(\frac98 - 1\right) = \frac14$. The two routes agree.)

# Multiple angles as polynomials in cos or sin
**Cosines of multiples in terms of $\cos\theta$.** Take the real part from Engine 1 and replace every $s^2$ by $1 - c^2$. Only even powers of $s$ appear in the real part, so this always works and always gives a polynomial in $c$ alone.

*$n = 4$.* The real part of $(c + is)^4$ is $c^4 - 6c^2s^2 + s^4$. With $s^2 = 1 - c^2$:
$$\cos 4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 = 8c^4 - 8c^2 + 1.$$
Check at $\theta = 0$: $8 - 8 + 1 = 1 = \cos 0$. At $\theta = \frac{\pi}{4}$: $c^2 = \frac12$, so $8 \times \frac14 - 8 \times \frac12 + 1 = -1 = \cos\pi$. Both correct.

*$n = 5$.* The real part of $(c + is)^5$ is $c^5 - 10c^3s^2 + 5cs^4$ (the coefficients are $\binom50, \binom52, \binom54 = 1, 10, 5$). With $s^2 = 1 - c^2$ and $s^4 = (1 - c^2)^2 = 1 - 2c^2 + c^4$:
$$\cos 5\theta = c^5 - 10c^3 + 10c^5 + 5c - 10c^3 + 5c^5 = 16c^5 - 20c^3 + 5c.$$
Check at $\theta = \frac{\pi}{3}$: $c = \frac12$ gives $\frac{16}{32} - \frac{20}{8} + \frac52 = \frac12 - \frac52 + \frac52 = \frac12$, and $\cos\frac{5\pi}{3} = \frac12$. Correct.

**The pattern.** The leading coefficient of $\cos n\theta$ as a polynomial in $c$ is $2^{n-1}$ (1, 2, 4, 8, 16 for $n = 1, \ldots, 5$), and $\cos n\theta$ is an even polynomial in $c$ when $n$ is even and odd when $n$ is odd. Both facts give quick checks on a derivation. You can also get each polynomial from the previous two by the recurrence $\cos(n + 1)\theta = 2\cos\theta\cos n\theta - \cos(n - 1)\theta$ (from the factor formula), for instance $\cos 5\theta = 2c(8c^4 - 8c^2 + 1) - (4c^3 - 3c) = 16c^5 - 20c^3 + 5c$. This second method is a useful independent check on the binomial expansion.

**Sines of multiples.** The imaginary part of $(c + is)^n$ always contains odd powers of $s$, and the powers of $c$ are $c^{n-1}, c^{n-3}, \ldots$.
- **If $n$ is odd**, those powers of $c$ are even, so replace $c^2$ by $1 - s^2$ to get $\sin n\theta$ as a polynomial in $s$ alone. For $n = 5$ the imaginary part is $5c^4s - 10c^2s^3 + s^5$, and
$$\sin 5\theta = 5(1 - s^2)^2s - 10(1 - s^2)s^3 + s^5 = 16s^5 - 20s^3 + 5s.$$
Remarkably, it has the same coefficients as $\cos 5\theta$ in $c$. (The reason: replacing $\theta$ by $\frac{\pi}{2} - \theta$ swaps $c$ and $s$, and turns $\cos 5\theta$ into $\cos\left(\frac{5\pi}{2} - 5\theta\right) = \sin 5\theta$, because $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ and cosine has period $2\pi$.)
- **If $n$ is even**, the powers of $c$ are odd, so a factor of $c$ (and of $s$) always remains. The neat form is then $\sin n\theta = \sin\theta \times (\text{polynomial in } c)$. For $n = 4$: $\sin 4\theta = 4c^3s - 4cs^3 = 4cs(c^2 - s^2) = 4cs(2c^2 - 1)$, so
$$\frac{\sin 4\theta}{\sin\theta} = 8c^3 - 4c, \qquad \sin\theta \neq 0.$$

**Quotients like $\frac{\sin n\theta}{\sin\theta}$.** Dividing the imaginary part of $(c + is)^n$ by $s$ always gives a polynomial in $c$ (for any $n$), because every term has at least one factor $s$ and the remaining powers of $s$ are even. For $n = 5$:
$$\frac{\sin 5\theta}{\sin\theta} = 5c^4 - 10c^2s^2 + s^4 = 16c^4 - 12c^2 + 1$$
after substituting $s^2 = 1 - c^2$ (check: $5c^4 - 10c^2 + 10c^4 + 1 - 2c^2 + c^4 = 16c^4 - 12c^2 + 1$). These quotients are useful in equation questions, because $\frac{\sin n\theta}{\sin\theta} = 0$ picks out the angles with $\sin n\theta = 0$ but $\sin\theta \neq 0$.

**Pause and predict.** What is the coefficient of $\cos^6\theta$ when $\cos 6\theta$ is written as a polynomial in $\cos\theta$, and what is the constant term? (Answer: $2^5 = 32$; and since $\cos 6\theta$ at $\theta = \frac{\pi}{2}$ (where $c = 0$) is $\cos 3\pi = -1$, the constant term is $-1$. Indeed $\cos 6\theta = 32c^6 - 48c^4 + 18c^2 - 1$.)

# Tangents of multiple angles
**The method.** Since $\tan n\theta = \frac{\sin n\theta}{\cos n\theta}$, divide the imaginary part of $(c + is)^n$ by its real part, then divide top and bottom by $c^n$. Every term of both parts has total degree $n$ in $c$ and $s$, so dividing by $c^n$ turns each $\frac{s^r}{c^r}$ into $t^r$, where $t = \tan\theta$:
$$\tan n\theta = \frac{\binom n1t - \binom n3t^3 + \binom n5t^5 - \cdots}{1 - \binom n2t^2 + \binom n4t^4 - \cdots}.$$
A slicker way to see the same thing: $(c + is)^n = c^n(1 + it)^n$, so $\tan n\theta$ is the ratio of the imaginary part to the real part of $(1 + it)^n$.

*$n = 3$.* $(1 + it)^3 = 1 + 3it - 3t^2 - it^3 = (1 - 3t^2) + i(3t - t^3)$, so
$$\tan 3\theta = \frac{3t - t^3}{1 - 3t^2}.$$
*$n = 4$.* $(1 + it)^4 = 1 + 4it - 6t^2 - 4it^3 + t^4$, so
$$\tan 4\theta = \frac{4t - 4t^3}{1 - 6t^2 + t^4}.$$

**Conditions.** Dividing by $c^n$ requires $\cos\theta \neq 0$; the formula also needs $\cos n\theta \neq 0$ for $\tan n\theta$ to exist. A good answer says so. For example, at $t = \frac12$, $\tan 4\theta = \frac{2 - \frac12}{1 - \frac32 + \frac{1}{16}} = \frac{1.5}{-0.4375} \approx -3.4286$; the negative value makes sense because $\theta = \tan^{-1}\frac12 \approx 0.4636$ rad gives $4\theta \approx 1.854$, just past $\frac{\pi}{2}$, where tangent is large and negative.

**Using the denominator.** Where $\tan n\theta$ is undefined, its denominator is zero. That gives exact values. At $\theta = \frac{\pi}{8}$, $4\theta = \frac{\pi}{2}$, so $t = \tan\frac{\pi}{8}$ satisfies $1 - 6t^2 + t^4 = 0$, a quadratic in $t^2$: $t^2 = 3 \pm 2\sqrt2$. Since $0 < \tan\frac{\pi}{8} < \tan\frac{\pi}{4} = 1$, $t^2 < 1$, so $t^2 = 3 - 2\sqrt2 = (\sqrt2 - 1)^2$ and $\tan\frac{\pi}{8} = \sqrt2 - 1 \approx 0.4142$. Written question ti-23 asks you to set this out.

**Using the numerator: equations in $t$.** The equation $\tan 3\theta = 1$ becomes $3t - t^3 = 1 - 3t^2$, that is
$$t^3 - 3t^2 - 3t + 1 = 0.$$
Its roots are $\tan\theta$ for the angles with $3\theta = \frac{\pi}{4} + k\pi$, namely $\theta = \frac{\pi}{12}, \frac{5\pi}{12}, \frac{3\pi}{4}$ (other $k$ repeat these, since $\tan$ has period $\pi$). So the roots are $\tan\frac{\pi}{12} \approx 0.268$, $\tan\frac{5\pi}{12} \approx 3.732$ and $\tan\frac{3\pi}{4} = -1$. Since $t = -1$ is a root, the cubic factorises as $(t + 1)(t^2 - 4t + 1)$, so the other two roots are $2 \pm \sqrt3$, and we have proved $\tan\frac{\pi}{12} = 2 - \sqrt3$ and $\tan\frac{5\pi}{12} = 2 + \sqrt3$. Worked example 4 sets this out in full. The graph below lets you see the three roots.

::: viz plot x=-2:4.5 y=-8:8 | The cubic $y = t^3 - 3t^2 - 3t + 1 + k$ (the horizontal axis is $t$). With $k = 0$ its roots are $\tan\frac{3\pi}{4} = -1$, $\tan\frac{\pi}{12} = 2 - \sqrt3 \approx 0.268$ and $\tan\frac{5\pi}{12} = 2 + \sqrt3 \approx 3.732$: the three solutions of $\tan 3\theta = 1$ with $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ give $\theta = -\frac{\pi}{4}$, $\frac{\pi}{12}$ and $\frac{5\pi}{12}$, whose tangents are these roots. Notice that the roots add to $3$ and multiply to $-1$, as the coefficients say. Move $k$ away from 0 and notice that the roots slide away from these special values: the shifted cubic no longer comes from $\tan 3\theta = 1$, so its roots are no longer tangents of nice angles.
y = x^3 - 3*x^2 - 3*x + 1 + k
param k = 0 [-6, 6]
:::

**Pause and predict.** Using the formula for $\tan 3\theta$, what cubic equation has roots $\tan\frac{\pi}{9}$, $\tan\frac{4\pi}{9}$ and $\tan\frac{7\pi}{9}$? (Answer: these are the solutions of $\tan 3\theta = \tan\frac{\pi}{3} = \sqrt3$, so $3t - t^3 = \sqrt3(1 - 3t^2)$, that is $t^3 - 3\sqrt3t^2 - 3t + \sqrt3 = 0$.)

# Powers into multiple angles
**The method, step by step.** To write $\cos^n\theta$ as a sum of $\cos k\theta$:
1. Write $(2\cos\theta)^n = \left(z + \frac1z\right)^n$.
2. Expand by the binomial theorem. The general term is $\binom nr z^{n-r}z^{-r} = \binom nr z^{n - 2r}$.
3. Pair $z^k$ with $z^{-k}$ (they have equal coefficients) and replace $z^k + z^{-k}$ by $2\cos k\theta$.
4. If $n$ is even, the middle term $\binom{n}{n/2}$ is a constant and has no partner.
5. Divide by $2^n$.

The steps viz works through $\cos^5\theta$.

::: viz steps | Expressing $\cos^5\theta$ in multiple angles. Predict each line before pressing Next. Notice that pairing $z^k$ with $z^{-k}$ works because Pascal's triangle is symmetric, and that the final coefficients $\frac{10}{16}, \frac{5}{16}, \frac{1}{16}$ are the first half of the row $1, 5, 10, 10, 5, 1$ read backwards and divided by $2^4$.
**Set up.** Let $z = e^{i\theta}$, so $2\cos\theta = z + \frac1z$ and $(2\cos\theta)^5 = 32\cos^5\theta = \left(z + \frac1z\right)^5$.
--- step
**Expand.** Using the row $1, 5, 10, 10, 5, 1$:
$$\left(z + \tfrac1z\right)^5 = z^5 + 5z^3 + 10z + \tfrac{10}{z} + \tfrac{5}{z^3} + \tfrac{1}{z^5}.$$
--- step
**Pair the terms.**
$$= \left(z^5 + \tfrac{1}{z^5}\right) + 5\left(z^3 + \tfrac{1}{z^3}\right) + 10\left(z + \tfrac1z\right).$$
--- step
**Replace each pair.** Using $z^k + z^{-k} = 2\cos k\theta$:
$$32\cos^5\theta = 2\cos 5\theta + 10\cos 3\theta + 20\cos\theta.$$
--- step
**Divide by 32.**
$$\cos^5\theta = \tfrac{1}{16}\left(\cos 5\theta + 5\cos 3\theta + 10\cos\theta\right).$$
**Check at $\theta = 0$:** $\frac{1}{16}(1 + 5 + 10) = 1 = \cos^5 0$. Correct.
:::

**Powers of sine.** Now $(2i\sin\theta)^n = \left(z - \frac1z\right)^n$, and two new features appear: alternating signs in the expansion, and a factor $(2i)^n$ on the left. The powers of $2i$ are worth tabulating: $(2i)^2 = -4$, $(2i)^3 = -8i$, $(2i)^4 = 16$, $(2i)^5 = 32i$, $(2i)^6 = -64$.

*$\sin^4\theta$.* $\left(z - \frac1z\right)^4 = z^4 - 4z^2 + 6 - \frac{4}{z^2} + \frac{1}{z^4} = 2\cos 4\theta - 8\cos 2\theta + 6$, and the left side is $16\sin^4\theta$. So
$$\sin^4\theta = \tfrac18\left(\cos 4\theta - 4\cos 2\theta + 3\right).$$
Compare $\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3)$: the same numbers with one sign changed.

*$\sin^5\theta$.* $\left(z - \frac1z\right)^5 = z^5 - 5z^3 + 10z - \frac{10}{z} + \frac{5}{z^3} - \frac{1}{z^5}$. Pair with **minus** signs: $\left(z^5 - z^{-5}\right) - 5\left(z^3 - z^{-3}\right) + 10\left(z - z^{-1}\right) = 2i\sin 5\theta - 10i\sin 3\theta + 20i\sin\theta$. The left side is $32i\sin^5\theta$, and the $i$ cancels:
$$\sin^5\theta = \tfrac{1}{16}\left(\sin 5\theta - 5\sin 3\theta + 10\sin\theta\right).$$

**Why odd powers of sine give sines.** For odd $n$, $\left(z - \frac1z\right)^n$ changes sign when $z$ is replaced by $\frac1z$, so its pairs are differences $z^k - z^{-k}$, which give sines. For even $n$ it is unchanged, so the pairs are sums, giving cosines. In the language of functions: $\sin^n\theta$ is an odd function of $\theta$ when $n$ is odd, so it must be built from the odd functions $\sin k\theta$; when $n$ is even it is even, so it is built from $\cos k\theta$. Powers of $\cos\theta$ are always even functions, so they always give cosines. That is the answer to the first "pause and predict" of the lesson, explained two ways.

**Products.** For $\sin^m\theta\cos^n\theta$, multiply the two expansions:
$$(2i\sin\theta)^m(2\cos\theta)^n = \left(z - \tfrac1z\right)^m\left(z + \tfrac1z\right)^n.$$
A trick halves the work: combine as many factors as possible into $\left(z - \frac1z\right)\left(z + \frac1z\right) = z^2 - \frac{1}{z^2}$. For $\sin^2\theta\cos^2\theta$:
$$(2i)^2\cdot 4\sin^2\theta\cos^2\theta = \left(z^2 - \tfrac{1}{z^2}\right)^2 = z^4 - 2 + \tfrac{1}{z^4} = 2\cos 4\theta - 2,$$
and $(2i)^2 \cdot 4 = -16$, so $\sin^2\theta\cos^2\theta = \frac18(1 - \cos 4\theta)$. (Check: $\sin^2\theta\cos^2\theta = \frac14\sin^2 2\theta = \frac18(1 - \cos 4\theta)$ by the double angle formula. The two methods agree.) Worked example 3 does $\sin^3\theta\cos^2\theta$.

**Checking an answer.** Three checks catch nearly every slip:
1. **$\theta = 0$**: the left and right sides must agree. For powers of $\sin$ this gives $0 = 0$, which checks the cosine combination only.
2. **$\theta = \frac{\pi}{2}$** or another simple angle: catches errors in the sine terms.
3. **The constant term**: for $\cos^{2m}\theta$ and $\sin^{2m}\theta$ it must be $\frac{1}{4^m}\binom{2m}{m}$, which is the average value of the function (section 6).

The graph below is a fourth check, which you can use while revising.

::: viz plot x=-3.2:3.2 y=-0.6:1.6 | The first curve is $\cos^4 x$; the second is $\frac18(\cos 4x + 4\cos 2x + 3)$ raised by $s$. Drag $s$ to 0 and watch the curves become one: the identity holds for every $x$. Notice that the curve oscillates between 0 and 1 about the level $\frac38 = 0.375$, the constant term. The terms $\cos 2x$ and $\cos 4x$ average to zero, so the average value of $\cos^4 x$ is exactly $\frac38$.
y = cos(x)^4
y = (cos(4*x) + 4*cos(2*x) + 3)/8 + s
param s = 0.5 [0, 1]
:::

**Pause and predict.** Write $\sin^3\theta$ in multiple angles, using the row $1, 3, 3, 1$ and $(2i)^3 = -8i$. (Answer: $\left(z - \frac1z\right)^3 = \left(z^3 - z^{-3}\right) - 3\left(z - z^{-1}\right) = 2i\sin 3\theta - 6i\sin\theta$, and dividing by $-8i$ gives $\sin^3\theta = \frac14(3\sin\theta - \sin 3\theta)$. This is $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ rearranged.)

# Integrating powers of sine and cosine
**Why we bother.** You can integrate $\cos k\theta$ and $\sin k\theta$ on sight, but not $\cos^4\theta$. The previous section rewrites any power or product as a sum of $\cos k\theta$ or $\sin k\theta$, so every such integral becomes routine:
$$\int\cos^4\theta\,d\theta = \frac18\int(\cos 4\theta + 4\cos 2\theta + 3)\,d\theta = \frac{1}{32}\sin 4\theta + \frac14\sin 2\theta + \frac38\theta + C.$$
Over $\left[0, \frac{\pi}{2}\right]$ both sine terms vanish (since $\sin 2\pi = \sin\pi = 0$), leaving
$$\int_0^{\pi/2}\cos^4\theta\,d\theta = \frac38 \times \frac{\pi}{2} = \frac{3\pi}{16} \approx 0.589.$$

**Only the constant term survives.** For every non-zero integer $k$, $\int_0^{\pi}\cos k\theta\,d\theta = \left[\frac{\sin k\theta}{k}\right]_0^{\pi} = 0$, and for every non-zero **even** $k$ the same is true over $\left[0, \frac{\pi}{2}\right]$, since $\sin\frac{k\pi}{2} = 0$. An even power of $\cos\theta$ or $\sin\theta$ contains only $\cos k\theta$ with $k$ even. So for even powers over those intervals, the integral is simply the constant term times the length of the interval. That gives a beautiful general result: the constant term in $\left(z + \frac1z\right)^{2m}$ is the middle coefficient $\binom{2m}{m}$, so
$$\cos^{2m}\theta = \frac{1}{4^m}\binom{2m}{m} + (\text{terms in } \cos 2\theta, \ldots, \cos 2m\theta),$$
and therefore
$$\int_0^{\pi}\cos^{2m}\theta\,d\theta = \frac{\pi}{4^m}\binom{2m}{m}.$$
For $m = 1, 2, 3, 4$ this gives $\frac{\pi}{2}, \frac{3\pi}{8}, \frac{5\pi}{16}, \frac{35\pi}{128}$. Exactly the same holds for $\sin^{2m}\theta$. This is the stretch problem, and it is also the result that reduction formulae give (a link to the Further calculus unit).

The interactive graph shows the idea. Think of the full expansion of $\sin^6 x$ as the constant $\frac{10}{32} = \frac{5}{16}$ plus a "wobble" made of $\cos 2x$, $\cos 4x$ and $\cos 6x$. The wobble has as much area above the level as below it.

::: viz plot x=-0.2:3.4 y=-0.4:1.2 | The first curve is $\sin^6 x$. The second is $\frac{5}{16} + w \times \frac{1}{32}(-15\cos 2x + 6\cos 4x - \cos 6x)$, its constant term plus $w$ times the oscillating terms, and the third is the constant level $\frac{5}{16} = 0.3125$. Drag $w$ from 0 to 1 and watch the flat line grow into $\sin^6 x$. The oscillating terms add equal area above and below the level over $[0, \pi]$, so the area under $\sin^6 x$ from 0 to $\pi$ equals the area of the rectangle of height $\frac{5}{16}$, which is $\frac{5\pi}{16} \approx 0.982$, and from 0 to $\frac{\pi}{2}$ it is half that, $\frac{5\pi}{32} \approx 0.491$.
y = sin(x)^6
y = 5/16 + w*(-15*cos(2*x) + 6*cos(4*x) - cos(6*x))/32
y = 5/16
param w = 0.3 [0, 1]
:::

**Odd powers and products.** For odd powers of sine, the sine terms do contribute. Over $\left[0, \frac{\pi}{2}\right]$, $\int_0^{\pi/2}\sin k\theta\,d\theta = \frac{1 - \cos\frac{k\pi}{2}}{k}$, which is $\frac1k$ for odd $k$. So, using $\sin^5\theta = \frac{1}{16}(10\sin\theta - 5\sin 3\theta + \sin 5\theta)$,
$$\int_0^{\pi/2}\sin^5\theta\,d\theta = \frac{1}{16}\left(10 - \frac53 + \frac15\right) = \frac{1}{16} \times \frac{128}{15} = \frac{8}{15}.$$
(For odd powers there is also the A-level method: write $\sin^5\theta = (1 - \cos^2\theta)^2\sin\theta$ and substitute $u = \cos\theta$, which gives $\int_0^1(1 - u^2)^2\,du = 1 - \frac23 + \frac15 = \frac{8}{15}$. Two methods, one answer. The complex method is the only easy one for even powers.)

**When to use which method.** For a single odd power, or a product with an odd power of one function, the substitution $u = \cos\theta$ or $u = \sin\theta$ is often quickest. For even powers and products of even powers, multiple angles are the method. If the question says "use De Moivre's theorem" or "by considering $\left(z \pm \frac1z\right)^n$", use multiple angles whatever the parity.

**Limits that are not multiples of $\frac{\pi}{2}$.** Then the sine terms of the antiderivative do not vanish, and you need exact values. For example,
$$\int_0^{\pi/6}\cos^6\theta\,d\theta = \frac{1}{32}\left[\tfrac16\sin 6\theta + \tfrac32\sin 4\theta + \tfrac{15}{2}\sin 2\theta + 10\theta\right]_0^{\pi/6} = \frac{5\pi}{96} + \frac{9\sqrt3}{64},$$
using $\cos^6\theta = \frac{1}{32}(\cos 6\theta + 6\cos 4\theta + 15\cos 2\theta + 10)$; written question ti-24 asks you to derive it.

**Pause and predict.** Without integrating term by term, what is $\int_0^{\pi}\sin^4\theta\,d\theta$? (Answer: the constant term of $\sin^4\theta$ is $\frac38$, and the cosine terms integrate to zero over $[0, \pi]$, so the integral is $\frac{3\pi}{8} \approx 1.178$.)

# Solving equations and finding exact values
**The idea.** A multiple angle formula is an identity between a trigonometric function and a polynomial. Read from left to right, it lets you solve a trigonometric equation with algebra. Read from right to left, it lets you solve a polynomial equation with trigonometry, and that is the more surprising direction.

**Polynomial equations by substitution.** Suppose you must solve $16x^5 - 20x^3 + 5x = k$ with $|k| \leq 1$. Put $x = \cos\theta$; the left side is $\cos 5\theta$, so the equation is $\cos 5\theta = k$, which has five solutions for $\theta$ in $[0, \pi]$ when $|k| < 1$, giving five different $x = \cos\theta$ in $[-1, 1]$. A quintic has at most five roots, so these are all of them. The graph shows why: on $[-1, 1]$ the polynomial wiggles between $-1$ and $1$, crossing each level five times.

::: viz plot x=-1.2:1.2 y=-1.6:1.6 | The polynomial $16x^5 - 20x^3 + 5x$, which equals $\cos 5\theta$ when $x = \cos\theta$, with the horizontal line $y = k$. Drag $k$ between $-1$ and $1$ and count the crossings: always five, all with $-1 \leq x \leq 1$, because $\cos 5\theta = k$ has five solutions with $0 \leq \theta \leq \pi$. Set $k = 0$: the crossings are $x = 0$, $\pm\cos\frac{\pi}{10} \approx \pm0.951$ and $\pm\cos\frac{3\pi}{10} \approx \pm0.588$. Push $k$ beyond 1 and the crossings in $[-1, 1]$ vanish, leaving a single crossing just to the right of $x = 1$: the substitution $x = \cos\theta$ only reaches $|x| \leq 1$.
y = 16*x^5 - 20*x^3 + 5*x
y = k
param k = 0 [-1.5, 1.5]
:::

**Example: $16x^4 - 20x^2 + 5 = 0$.** This is $\frac{\sin 5\theta}{\sin\theta} = 0$ in disguise if you put $x = \sin\theta$: from section 3, $\sin 5\theta = s(16s^4 - 20s^2 + 5)$. So the roots are $x = \sin\theta$ for the angles with $\sin 5\theta = 0$ but $\sin\theta \neq 0$: $\theta = \frac{\pi}{5}, \frac{2\pi}{5}, \frac{3\pi}{5}, \frac{4\pi}{5}$ and their negatives. The distinct values of $\sin\theta$ are $\pm\sin\frac{\pi}{5}$ and $\pm\sin\frac{2\pi}{5}$ (since $\sin\frac{3\pi}{5} = \sin\frac{2\pi}{5}$ and $\sin\frac{4\pi}{5} = \sin\frac{\pi}{5}$). But the quartic is also a quadratic in $x^2$:
$$x^2 = \frac{20 \pm \sqrt{400 - 320}}{32} = \frac{20 \pm 4\sqrt5}{32} = \frac{5 \pm \sqrt5}{8}.$$
Comparing the two descriptions of the same roots, and using $\sin\frac{\pi}{5} < \sin\frac{2\pi}{5}$,
$$\sin^2\frac{\pi}{5} = \frac{5 - \sqrt5}{8}, \qquad \sin^2\frac{2\pi}{5} = \frac{5 + \sqrt5}{8}.$$
Numerically $0.3455$ and $0.9045$, and $\sin\frac{\pi}{5} \approx 0.5878$, $\sin\frac{2\pi}{5} \approx 0.9511$. This "two descriptions of the same roots" argument is the engine of every exact value question.

**Matching roots: the key step.** When you equate a list of trigonometric roots with a list of algebraic roots, you must say **which** goes with which. Use the size or sign of each: here $\sin\frac{\pi}{5} < \sin\frac{2\pi}{5}$ because sine increases on $\left[0, \frac{\pi}{2}\right]$, so the smaller value of $x^2$ belongs to $\frac{\pi}{5}$. Mark schemes give a mark specifically for this justification.

**Exact values from sums and products of roots.** Sometimes you do not need to solve at all. The cubic $t^3 - 3t^2 - 3t + 1 = 0$ of section 4 has roots $\tan\frac{\pi}{12}$, $\tan\frac{5\pi}{12}$, $\tan\frac{3\pi}{4}$, so immediately
$$\tan\tfrac{\pi}{12} + \tan\tfrac{5\pi}{12} + \tan\tfrac{3\pi}{4} = 3, \qquad \tan\tfrac{\pi}{12}\tan\tfrac{5\pi}{12}\tan\tfrac{3\pi}{4} = -1.$$
Since $\tan\frac{3\pi}{4} = -1$, the second gives $\tan\frac{\pi}{12}\tan\frac{5\pi}{12} = 1$, which is right because $\frac{\pi}{12} + \frac{5\pi}{12} = \frac{\pi}{2}$ makes the two tangents reciprocals. Similarly, from $\cos 5\theta = 16c^5 - 20c^3 + 5c$, the five roots of $16x^5 - 20x^3 + 5x - k = 0$ add to zero for every $k$.

**Cosines of $\frac{\pi}{5}$ and $\frac{\pi}{10}$.** Several exact values follow from one identity. From $\cos 5\theta = 0$ with $x = \cos\theta \neq 0$: $16x^4 - 20x^2 + 5 = 0$, so $x^2 = \frac{5 \pm \sqrt5}{8}$, and the largest root is $\cos\frac{\pi}{10}$, giving $\cos^2\frac{\pi}{10} = \frac{5 + \sqrt5}{8}$. And from the roots of unity lesson, $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$, so $\cos\frac{\pi}{5} = -\cos\frac{4\pi}{5} = \frac{1 + \sqrt5}{4} \approx 0.809$, half the golden ratio. These values are consistent: $\cos\frac{\pi}{5} = 1 - 2\sin^2\frac{\pi}{10}$, and so on. A good habit is to check any exact value on a calculator before moving on.

**Pause and predict.** Which equation in $x$ has roots $\cos\frac{\pi}{9}$, $\cos\frac{5\pi}{9}$ and $\cos\frac{7\pi}{9}$? (Answer: these satisfy $\cos 3\theta = \frac12$, so $4x^3 - 3x = \frac12$, that is $8x^3 - 6x - 1 = 0$, the example from the De Moivre lesson. Its roots therefore add to 0, so $\cos\frac{\pi}{9} + \cos\frac{5\pi}{9} + \cos\frac{7\pi}{9} = 0$.)

# How this topic is examined
**Type 1: multiple angle formula.** "Use De Moivre's theorem to show that $\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$." Method: write $\cos 5\theta + i\sin 5\theta = (c + is)^5$ (M1, naming De Moivre); expand with binomial coefficients and powers of $i$ (M1); equate real parts (M1); substitute $s^2 = 1 - c^2$ and simplify (A1). Every line should be shown, because the answer is given.

**Type 2: tangent formula.** "Show that $\tan 3\theta = \frac{3\tan\theta - \tan^3\theta}{1 - 3\tan^2\theta}$." Method: as Type 1, then divide imaginary by real part and divide through by $c^3$, stating $\cos\theta \neq 0$.

**Type 3: powers into multiple angles.** "By considering $\left(z + \frac1z\right)^6$, show that $32\cos^6\theta = \cos 6\theta + 6\cos 4\theta + 15\cos 2\theta + 10$." Method: state $z + \frac1z = 2\cos\theta$ and $z^k + z^{-k} = 2\cos k\theta$ (B1); expand (M1); pair terms (M1); conclude (A1).

**Type 4: hence integrate.** Method: replace the power by the multiple angle form, integrate term by term ($\int\cos k\theta = \frac1k\sin k\theta$), and evaluate with exact values. Keep fractions exact.

**Type 5: hence solve a polynomial equation.** Method: identify the substitution ($x = \cos\theta$, $x = \sin\theta$ or $t = \tan\theta$) that turns the polynomial into the formula, solve the trigonometric equation for **all** relevant $\theta$, take the distinct values of $x$, and check the count against the degree.

**Type 6: hence find an exact value.** Method: describe the same roots in two ways (trigonometrically and by the quadratic formula), match them by size or sign with a reason, and read off the value.

**Marks advice.** Answers are often given, so the marks are for the working. Write "by De Moivre's theorem" and "equating real parts" in words. Show the binomial coefficients and the powers of $i$. When substituting $s^2 = 1 - c^2$, show the expansion of $(1 - c^2)^2$. In "hence" parts, refer back explicitly to the identity you have just proved.

# Worked examples
::: example d1 | cos to the fourth
Let $z = \cos\theta + i\sin\theta$.

(a) Show that $z^n + \dfrac{1}{z^n} = 2\cos n\theta$ for positive integers $n$.

(b) Hence show that $\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3)$.
--- solution
**(a)** By De Moivre's theorem, $z^n = \cos n\theta + i\sin n\theta$ and $z^{-n} = \cos(-n\theta) + i\sin(-n\theta) = \cos n\theta - i\sin n\theta$. **M1** Adding, $z^n + \frac{1}{z^n} = 2\cos n\theta$. **A1**

**(b)** With $n = 1$, $z + \frac1z = 2\cos\theta$, so
$$16\cos^4\theta = \left(z + \frac1z\right)^4 = z^4 + 4z^2 + 6 + \frac{4}{z^2} + \frac{1}{z^4}. \quad \textbf{M1}$$
Pairing terms:
$$= \left(z^4 + \frac{1}{z^4}\right) + 4\left(z^2 + \frac{1}{z^2}\right) + 6 = 2\cos 4\theta + 8\cos 2\theta + 6. \quad \textbf{M1}$$
Dividing by 16:
$$\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3). \quad \textbf{A1}$$
Check at $\theta = 0$: $\frac18(1 + 4 + 3) = 1$. At $\theta = \frac{\pi}{2}$: $\frac18(1 - 4 + 3) = 0 = \cos^4\frac{\pi}{2}$. Both correct.
:::

::: example d2 | sin 5θ and an exact value
(a) Use De Moivre's theorem to show that $\sin 5\theta = 16\sin^5\theta - 20\sin^3\theta + 5\sin\theta$.

(b) Hence show that $\sin^2\frac{\pi}{5} = \frac{5 - \sqrt5}{8}$.
--- solution
**(a)** Let $c = \cos\theta$ and $s = \sin\theta$. By De Moivre's theorem,
$$\cos 5\theta + i\sin 5\theta = (c + is)^5. \quad \textbf{M1}$$
Expanding, with $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^5 = i$:
$$(c + is)^5 = c^5 + 5ic^4s - 10c^3s^2 - 10ic^2s^3 + 5cs^4 + is^5. \quad \textbf{M1}$$
Equating imaginary parts:
$$\sin 5\theta = 5c^4s - 10c^2s^3 + s^5. \quad \textbf{M1}$$
Substituting $c^2 = 1 - s^2$, so $c^4 = 1 - 2s^2 + s^4$:
$$\sin 5\theta = 5s(1 - 2s^2 + s^4) - 10s^3(1 - s^2) + s^5 = 5s - 10s^3 + 5s^5 - 10s^3 + 10s^5 + s^5 = 16s^5 - 20s^3 + 5s. \quad \textbf{A1}$$

**(b)** Put $\theta = \frac{\pi}{5}$: $\sin 5\theta = \sin\pi = 0$, so $s = \sin\frac{\pi}{5}$ satisfies $16s^5 - 20s^3 + 5s = 0$. **M1** Since $s \neq 0$, divide by $s$: $16s^4 - 20s^2 + 5 = 0$. As a quadratic in $s^2$:
$$s^2 = \frac{20 \pm \sqrt{400 - 320}}{32} = \frac{5 \pm \sqrt5}{8}. \quad \textbf{A1}$$
The two values are $\sin^2\frac{\pi}{5}$ and $\sin^2\frac{2\pi}{5}$, since $\theta = \frac{2\pi}{5}$ also gives $\sin 5\theta = 0$ with $\sin\theta \neq 0$. Sine is increasing on $\left[0, \frac{\pi}{2}\right]$, so $\sin^2\frac{\pi}{5} < \sin^2\frac{2\pi}{5}$, and $\sin^2\frac{\pi}{5}$ is the smaller root: **M1**
$$\sin^2\frac{\pi}{5} = \frac{5 - \sqrt5}{8}. \quad \textbf{A1}$$
Check: $\frac{5 - 2.2361}{8} = 0.3455$ and $\sin^2 36° = 0.5878^2 = 0.3455$.
:::

::: example d2 | A product of powers
(a) By considering $\left(z - \frac1z\right)^3\left(z + \frac1z\right)^2$, where $z = e^{i\theta}$, show that
$$\sin^3\theta\cos^2\theta = \frac{1}{16}(2\sin\theta + \sin 3\theta - \sin 5\theta).$$
(b) Hence find $\displaystyle\int_0^{\pi/2}\sin^3\theta\cos^2\theta\,d\theta$.
--- solution
**(a)** $z - \frac1z = 2i\sin\theta$ and $z + \frac1z = 2\cos\theta$, so the product is $(2i)^3 \cdot 2^2\sin^3\theta\cos^2\theta = -32i\sin^3\theta\cos^2\theta$. **B1**

To expand, combine one factor of each: $\left(z - \frac1z\right)^2\left(z + \frac1z\right)^2 = \left(z^2 - \frac{1}{z^2}\right)^2 = z^4 - 2 + \frac{1}{z^4}$. **M1** Then multiply by the remaining $z - \frac1z$:
$$\left(z - \frac1z\right)\left(z^4 - 2 + \frac{1}{z^4}\right) = z^5 - 2z + \frac{1}{z^3} - z^3 + \frac2z - \frac{1}{z^5}. \quad \textbf{M1}$$
Pairing with minus signs:
$$= \left(z^5 - \frac{1}{z^5}\right) - \left(z^3 - \frac{1}{z^3}\right) - 2\left(z - \frac1z\right) = 2i\sin 5\theta - 2i\sin 3\theta - 4i\sin\theta. \quad \textbf{M1}$$
So $-32i\sin^3\theta\cos^2\theta = 2i(\sin 5\theta - \sin 3\theta - 2\sin\theta)$, and dividing by $-32i$:
$$\sin^3\theta\cos^2\theta = \frac{1}{16}(2\sin\theta + \sin 3\theta - \sin 5\theta). \quad \textbf{A1}$$

**(b)**
$$\int_0^{\pi/2}\sin^3\theta\cos^2\theta\,d\theta = \frac{1}{16}\left[-2\cos\theta - \frac13\cos 3\theta + \frac15\cos 5\theta\right]_0^{\pi/2}. \quad \textbf{M1}$$
At $\frac{\pi}{2}$ every cosine is 0. At 0 the bracket is $-2 - \frac13 + \frac15 = -\frac{32}{15}$. So the integral is $\frac{1}{16}\left(0 + \frac{32}{15}\right) = \frac{2}{15}$. **A1**

Check by the A-level method: $\sin^3\theta\cos^2\theta = (1 - \cos^2\theta)\cos^2\theta\sin\theta$, and $u = \cos\theta$ gives $\int_0^1(u^2 - u^4)\,du = \frac13 - \frac15 = \frac{2}{15}$. The same.
:::

::: example d3 | tan 3θ and two exact values
(a) Show that $\tan 3\theta = \dfrac{3t - t^3}{1 - 3t^2}$, where $t = \tan\theta$, stating any conditions.

(b) Hence show that the roots of $t^3 - 3t^2 - 3t + 1 = 0$ are $\tan\frac{\pi}{12}$, $\tan\frac{5\pi}{12}$ and $\tan\frac{3\pi}{4}$.

(c) Deduce that $\tan\frac{\pi}{12} = 2 - \sqrt3$.
--- solution
**(a)** By De Moivre's theorem, $\cos 3\theta + i\sin 3\theta = (c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$. **M1** Equating parts: $\cos 3\theta = c^3 - 3cs^2$ and $\sin 3\theta = 3c^2s - s^3$. **A1** So
$$\tan 3\theta = \frac{3c^2s - s^3}{c^3 - 3cs^2} = \frac{3t - t^3}{1 - 3t^2},$$
dividing numerator and denominator by $c^3$, which requires $\cos\theta \neq 0$; the result also requires $\cos 3\theta \neq 0$. **M1 A1**

**(b)** The equation $t^3 - 3t^2 - 3t + 1 = 0$ rearranges to $3t - t^3 = 1 - 3t^2$, which (where $1 - 3t^2 \neq 0$) is $\frac{3t - t^3}{1 - 3t^2} = 1$, that is $\tan 3\theta = 1$ with $t = \tan\theta$. **M1** (No root has $1 - 3t^2 = 0$: then $3t - t^3$ would also be 0, which needs $t = 0$ or $t^2 = 3$, contradicting $t^2 = \frac13$.)

$\tan 3\theta = 1$ gives $3\theta = \frac{\pi}{4} + k\pi$, so $\theta = \frac{\pi}{12} + \frac{k\pi}{3}$. For $k = 0, 1, 2$: $\theta = \frac{\pi}{12}, \frac{5\pi}{12}, \frac{3\pi}{4}$. **A1** Their tangents are distinct ($\tan$ is one-to-one on each interval of length $\pi$ and these angles lie in $(0, \pi)$ avoiding $\frac{\pi}{2}$), and other $k$ give the same three tangents because $\tan$ has period $\pi$. A cubic has at most three roots, so these are all of them. **A1**

**(c)** $\tan\frac{3\pi}{4} = -1$, so $t + 1$ is a factor: $t^3 - 3t^2 - 3t + 1 = (t + 1)(t^2 - 4t + 1)$. **M1** The roots of $t^2 - 4t + 1 = 0$ are $t = 2 \pm \sqrt3$. **A1** Since $0 < \frac{\pi}{12} < \frac{5\pi}{12} < \frac{\pi}{2}$ and $\tan$ is increasing there, $\tan\frac{\pi}{12}$ is the smaller: $\tan\frac{\pi}{12} = 2 - \sqrt3$. **A1**

Check: $2 - \sqrt3 \approx 0.2679$ and $\tan 15° \approx 0.2679$. Also $\tan\frac{5\pi}{12} = 2 + \sqrt3 \approx 3.732$.
:::

::: example d3 | An integral of sin to the sixth
(a) Show that $32\sin^6\theta = 10 - 15\cos 2\theta + 6\cos 4\theta - \cos 6\theta$.

(b) Hence find $\displaystyle\int_0^{\pi/2}\sin^6\theta\,d\theta$ exactly.

(c) Find also $\displaystyle\int_0^{\pi/4}\sin^6\theta\,d\theta$, giving your answer in the form $a\pi + b$ with $a$, $b$ rational.
--- solution
**(a)** With $z = e^{i\theta}$, $z - \frac1z = 2i\sin\theta$, so $(2i)^6\sin^6\theta = -64\sin^6\theta = \left(z - \frac1z\right)^6$. **B1** Expanding with the row $1, 6, 15, 20, 15, 6, 1$ and alternating signs:
$$\left(z - \frac1z\right)^6 = z^6 - 6z^4 + 15z^2 - 20 + \frac{15}{z^2} - \frac{6}{z^4} + \frac{1}{z^6} = 2\cos 6\theta - 12\cos 4\theta + 30\cos 2\theta - 20. \quad \textbf{M1 M1}$$
So $-64\sin^6\theta = 2\cos 6\theta - 12\cos 4\theta + 30\cos 2\theta - 20$, and dividing by $-2$:
$$32\sin^6\theta = 10 - 15\cos 2\theta + 6\cos 4\theta - \cos 6\theta. \quad \textbf{A1}$$
Check at $\theta = \frac{\pi}{2}$: $10 + 15 + 6 + 1 = 32$. Correct.

**(b)**
$$\int_0^{\pi/2}\sin^6\theta\,d\theta = \frac{1}{32}\left[10\theta - \frac{15}{2}\sin 2\theta + \frac32\sin 4\theta - \frac16\sin 6\theta\right]_0^{\pi/2}. \quad \textbf{M1}$$
At $\frac{\pi}{2}$ the sines are $\sin\pi$, $\sin 2\pi$, $\sin 3\pi$, all 0, so the integral is $\frac{1}{32} \times 5\pi = \frac{5\pi}{32}$. **A1** (Only the constant term contributes, as section 6 predicts: $\frac{10}{32} \times \frac{\pi}{2}$.)

**(c)** At $\frac{\pi}{4}$: $\sin\frac{\pi}{2} = 1$, $\sin\pi = 0$, $\sin\frac{3\pi}{2} = -1$. So the bracket is
$$\frac{10\pi}{4} - \frac{15}{2} + 0 + \frac16 = \frac{5\pi}{2} - \frac{22}{3}. \quad \textbf{M1}$$
So the integral is $\frac{1}{32}\left(\frac{5\pi}{2} - \frac{22}{3}\right) = \frac{5\pi}{64} - \frac{11}{48}$. **A1** Numerically $0.2454 - 0.2292 = 0.0163$, small because $\sin^6\theta \leq \frac18$ on $\left[0, \frac{\pi}{4}\right]$.
:::

::: stretch | The middle binomial coefficient
(a) Show that, for every positive integer $m$,
$$2^{2m}\cos^{2m}\theta = \binom{2m}{m} + 2\sum_{r=0}^{m-1}\binom{2m}{r}\cos 2(m - r)\theta.$$
(b) Deduce that $\displaystyle\int_0^{\pi}\cos^{2m}\theta\,d\theta = \frac{\pi}{4^m}\binom{2m}{m}$, and check the cases $m = 1, 2$.

(c) Use Stirling's approximation $\binom{2m}{m} \approx \frac{4^m}{\sqrt{\pi m}}$ to estimate $\int_0^{\pi}\cos^{2m}\theta\,d\theta$ for large $m$, and explain the answer from the graph of $\cos^{2m}\theta$.
--- solution
**(a)** With $z = e^{i\theta}$, $(2\cos\theta)^{2m} = \left(z + \frac1z\right)^{2m} = \sum_{r=0}^{2m}\binom{2m}{r}z^{2m - 2r}$. The term $r = m$ is $\binom{2m}{m}z^0$. For each $r < m$, the term $r$ is $\binom{2m}{r}z^{2(m - r)}$ and the term $2m - r$ is $\binom{2m}{2m - r}z^{-2(m - r)}$, with the same coefficient by the symmetry $\binom{2m}{2m - r} = \binom{2m}{r}$. Each such pair is $\binom{2m}{r}\left(z^{2(m-r)} + z^{-2(m-r)}\right) = 2\binom{2m}{r}\cos 2(m - r)\theta$. Adding up the middle term and the $m$ pairs gives the result.

**(b)** Divide by $4^m$ and integrate over $[0, \pi]$. Each $\cos 2j\theta$ with $j \geq 1$ integrates to $\left[\frac{\sin 2j\theta}{2j}\right]_0^{\pi} = 0$, so only the constant survives: $\int_0^\pi\cos^{2m}\theta\,d\theta = \frac{\pi}{4^m}\binom{2m}{m}$. For $m = 1$: $\frac{\pi}{4} \times 2 = \frac{\pi}{2}$, and indeed $\int_0^\pi\cos^2\theta\,d\theta = \int_0^\pi\frac{1 + \cos 2\theta}{2}\,d\theta = \frac{\pi}{2}$. For $m = 2$: $\frac{\pi}{16} \times 6 = \frac{3\pi}{8}$, matching $\frac38 \times \pi$ from worked example 1.

**(c)** $\frac{\pi}{4^m} \times \frac{4^m}{\sqrt{\pi m}} = \sqrt{\frac{\pi}{m}}$. So the integral shrinks like $\frac{1}{\sqrt m}$. On the graph, $\cos^{2m}\theta$ is tiny except near $\theta = 0$ and $\theta = \pi$, where $\cos^2\theta$ is close to 1; near 0, $\cos^{2m}\theta \approx \left(1 - \frac{\theta^2}{2}\right)^{2m} \approx e^{-m\theta^2}$, a bell curve of width about $\frac{1}{\sqrt m}$. The two half-bells at $0$ and $\pi$ together have area $\int_{-\infty}^{\infty}e^{-m\theta^2}\,d\theta = \sqrt{\frac{\pi}{m}}$. Exact algebra and a picture agree. For $m = 4$ the exact value is $\frac{35\pi}{128} \approx 0.859$ and the estimate is $\sqrt{\frac{\pi}{4}} \approx 0.886$, already close. This is how the normal distribution emerges from binomial coefficients, a link to the Statistics option and to university probability.
:::

# Common mistakes
- **Losing the powers of $i$.** $(is)^2 = -s^2$, $(is)^3 = -is^3$, $(is)^4 = s^4$, $(is)^5 = is^5$. Write each one out.
- **Forgetting the factor $(2i)^n$.** $\left(z - \frac1z\right)^n = (2i)^n\sin^n\theta$, not $2^n\sin^n\theta$ and not $2i\sin^n\theta$. For $n = 6$ it is $-64$, so a sign flips.
- **Pairing with the wrong sign.** In powers of $z - \frac1z$, a pair with a minus sign, $z^k - z^{-k}$, is $2i\sin k\theta$; a pair with a plus sign is $2\cos k\theta$. Check the parity rule: odd powers of sine give sines.
- **Halving the middle term.** The constant term in $\left(z + \frac1z\right)^{2m}$ has no partner, so it is not doubled; every other pair is $2\cos k\theta$.
- **Equating the wrong parts.** $\cos n\theta$ is the real part of $(c + is)^n$; $\sin n\theta$ is the imaginary part.
- **Stopping before the substitution.** "In terms of $\cos\theta$" means no $\sin\theta$ may remain; replace $s^2$ by $1 - c^2$ and expand fully.
- **Dividing by $\cos\theta$ or $\sin\theta$ without a condition.** The $\tan n\theta$ formula needs $\cos\theta \neq 0$; dividing $\sin 5\theta$ by $\sin\theta$ needs $\sin\theta \neq 0$.
- **Missing or repeated roots in "hence solve".** Find all $\theta$ in a full range, take the **distinct** values of $\cos\theta$ (or $\sin\theta$ or $\tan\theta$), and check you have as many as the degree.
- **Matching roots without a reason.** When you equate $\frac{5 - \sqrt5}{8}$ with $\sin^2\frac{\pi}{5}$, say why it is the smaller root.
- **Integrating $\cos k\theta$ as $k\sin k\theta$.** It is $\frac1k\sin k\theta$.

# Exam technique
- Set $c = \cos\theta$ and $s = \sin\theta$ at the start of every Engine 1 question, and $z = e^{i\theta}$ with the two key identities at the start of every Engine 2 question.
- Write the binomial row for the power you need at the side of the page (for 6: $1, 6, 15, 20, 15, 6, 1$).
- In "show that" questions, show one line per idea: De Moivre, expansion, equating parts, substitution, simplification.
- Check every identity at $\theta = 0$ and one other angle before moving on; it takes ten seconds.
- In "hence" parts, look for the substitution that makes the given polynomial match your identity exactly. A polynomial with coefficients $16, -20, 5$ is almost always $\cos 5\theta$ or $\sin 5\theta$.
- When integrating, keep the antiderivative exact and evaluate each $\sin k\theta$ at the limits separately; many vanish at multiples of $\frac{\pi}{2}$.
- If a question allows any method, use $u$-substitution for a single odd power and multiple angles for even powers.

# Board notes
- **Common content.** The Department for Education subject content statement B8 ("Understand de Moivre's theorem and use it to find multiple angle formulae and sums of series") is common to AQA 7367, Pearson Edexcel 9FM0 and OCR H245, and is A-level content, not AS.
- **Pearson Edexcel 9FM0:** Core Pure explicitly includes using De Moivre's theorem to find trigonometric identities, including expressing $\sin^n\theta$ and $\cos^n\theta$ in terms of multiple angles and using $z^n \pm z^{-n}$. Questions combining this with integration are common.
- **AQA 7367:** statement B8 covers multiple angle formulae. Expressing powers in terms of multiple angles is the reverse use of the same identities and appears in AQA questions, often with an integral; reduction formulae (statement E8) give an alternative route to integrals of powers.
- **OCR A H245:** the pure core covers De Moivre's theorem and its use for multiple angle formulae, with the same identities $z^n \pm z^{-n}$.
- **Tangent formulae** such as $\tan 3\theta$ and $\tan 4\theta$ are not named in any specification but follow directly from the multiple angle content, and appear in all three boards' papers and in STEP.
- **STEP:** the "two descriptions of the same roots" technique, Chebyshev-type polynomials and integrals of powers are regular STEP 2 and 3 themes.

# Connections
- **De Moivre's theorem:** both engines are De Moivre's theorem plus the binomial theorem; the $C + iS$ series method is a third use of the same idea.
- **Roots of unity:** the exact value $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$ came from $z + \frac1z$ there, and $\cos\frac{\pi}{5}$ and $\sin^2\frac{\pi}{5}$ here are its relatives.
- **Roots of polynomials:** sums and products of roots give trigonometric identities without solving the equation.
- **Further calculus:** reduction formulae for $\int\sin^n\theta\,d\theta$ give the same values, such as $\frac{5\pi}{32}$ and $\frac{8}{15}$, by a different route; comparing the two is excellent practice.
- **Fourier series (university):** writing $\cos^n\theta$ as a sum of $\cos k\theta$ is a finite Fourier series; the coefficients are binomial coefficients.
- **Numerical computing:** Chebyshev polynomials $T_n(\cos\theta) = \cos n\theta$ are used to approximate functions in calculators and libraries.

# Summary
- Engine 1: $\cos n\theta + i\sin n\theta = (c + is)^n$; equate real and imaginary parts, then use $s^2 = 1 - c^2$ (or $c^2 = 1 - s^2$).
- $\cos 4\theta = 8c^4 - 8c^2 + 1$, $\cos 5\theta = 16c^5 - 20c^3 + 5c$, $\sin 5\theta = 16s^5 - 20s^3 + 5s$; the leading coefficient of $\cos n\theta$ in $c$ is $2^{n-1}$.
- $\tan n\theta$ is $\frac{\operatorname{Im}}{\operatorname{Re}}$ of $(1 + it)^n$: $\tan 3\theta = \frac{3t - t^3}{1 - 3t^2}$, $\tan 4\theta = \frac{4t - 4t^3}{1 - 6t^2 + t^4}$, valid for $\cos\theta \neq 0$.
- Engine 2: $2\cos\theta = z + \frac1z$, $2i\sin\theta = z - \frac1z$, $z^k \pm z^{-k} = 2\cos k\theta$ or $2i\sin k\theta$; expand, pair, divide by $2^n$ or $(2i)^n$.
- $\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3)$, $\cos^5\theta = \frac{1}{16}(\cos 5\theta + 5\cos 3\theta + 10\cos\theta)$, $32\sin^6\theta = 10 - 15\cos 2\theta + 6\cos 4\theta - \cos 6\theta$.
- Odd powers of sine give sines; even powers and all powers of cosine give cosines.
- Integrals of even powers over $[0, \pi]$ or $\left[0, \frac{\pi}{2}\right]$ are the constant term times the length: $\int_0^\pi\cos^{2m}\theta\,d\theta = \frac{\pi}{4^m}\binom{2m}{m}$.
- To solve a polynomial equation, substitute $x = \cos\theta$, $\sin\theta$ or $\tan\theta$ to match an identity; for exact values, describe the same roots two ways and match them with a reason.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statement B8 (De Moivre's theorem and multiple angle formulae).
- AQA, A-level Further Mathematics specification 7367, compulsory content, section B (statements B8 and B9) and section E (statement E8, reduction formulae), read on the AQA specification page.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0: Core Pure Mathematics, complex numbers (De Moivre's theorem and trigonometric identities).
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme (University of Cambridge), *STEP 3 Complex numbers topic notes* (2019), the section "Trigonometric identities from de Moivre", which derives $\sin 5\theta = 16s^5 - 20s^3 + 5s$.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers: applications of De Moivre's theorem.
- HELM (Helping Engineers Learn Mathematics), Workbook 10: Complex Numbers, section 10.3, Loughborough University.

# Retrieval
Q: For $z = e^{i\theta}$, what are $z + \frac1z$ and $z - \frac1z$?
A: $2\cos\theta$ and $2i\sin\theta$.
Q: Which engine turns $\cos n\theta$ into powers of $\cos\theta$?
A: Expanding $(\cos\theta + i\sin\theta)^n$ by the binomial theorem and equating real parts (De Moivre), then $s^2 = 1 - c^2$.
Q: State $\cos 5\theta$ in powers of $\cos\theta$.
A: $16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$.
Q: State $\tan 3\theta$ in terms of $t = \tan\theta$, with its condition.
A: $\frac{3t - t^3}{1 - 3t^2}$, for $\cos\theta \neq 0$ (and $\cos 3\theta \neq 0$).
Q: Express $\cos^4\theta$ in multiple angles.
A: $\frac18(\cos 4\theta + 4\cos 2\theta + 3)$.
Q: What is $(2i)^6$, and why does it matter?
A: $-64$; it is the factor in $\left(z - \frac1z\right)^6 = (2i)^6\sin^6\theta$, and it flips the signs.
Q: When does $\sin^n\theta$ give sines rather than cosines?
A: When $n$ is odd.
Q: What is $\int_0^{\pi/2}\sin^6\theta\,d\theta$, and why so quick?
A: $\frac{5\pi}{32}$: only the constant term $\frac{10}{32}$ survives over $\left[0, \frac{\pi}{2}\right]$.
Q: What is $\int_0^\pi\cos^{2m}\theta\,d\theta$?
A: $\frac{\pi}{4^m}\binom{2m}{m}$.
Q: What is $\sin^2\frac{\pi}{5}$ exactly?
A: $\frac{5 - \sqrt5}{8}$.
Q: What is $\tan\frac{\pi}{12}$, and from which equation?
A: $2 - \sqrt3$, from $\tan 3\theta = 1$, that is $t^3 - 3t^2 - 3t + 1 = 0$.
Q: What is $\tan\frac{\pi}{8}$, and how is it found?
A: $\sqrt2 - 1$: the denominator $1 - 6t^2 + t^4$ of $\tan 4\theta$ vanishes at $\theta = \frac{\pi}{8}$.

# Questions
::: q mcq d1 id=ti-01 sec=1 kind=detail
Which of these is the usual reason for writing $\cos^4\theta$ as $\frac18(\cos 4\theta + 4\cos 2\theta + 3)$ in an exam question?
- [ ] To differentiate it
- [x] To integrate it
- [ ] To find where it is zero
- [ ] To show it is periodic
- [ ] To convert it to exponential form
--- explanation
A sum of $\cos k\theta$ can be integrated term by term on sight, whereas $\cos^4\theta$ cannot. Differentiation is easy by the chain rule without any rewriting. Zeros of $\cos^4\theta$ are just the zeros of $\cos\theta$. Periodicity is obvious either way, and the multiple angle form is a step away from exponentials, not towards them.
:::

::: q mcq d1 id=ti-02 sec=2 kind=detail
If $z = \cos\theta + i\sin\theta$, which of these equals $z^3 - \dfrac{1}{z^3}$?
- [ ] $2\cos 3\theta$
- [ ] $2\sin 3\theta$
- [x] $2i\sin 3\theta$
- [ ] $-2i\sin 3\theta$
- [ ] $8i\sin^3\theta$
--- explanation
$z^3 = \cos 3\theta + i\sin 3\theta$ and $z^{-3} = \cos 3\theta - i\sin 3\theta$, so the difference is $2i\sin 3\theta$. $2\cos 3\theta$ is the sum. Forgetting the $i$ gives $2\sin 3\theta$, and the sign of $-2i\sin 3\theta$ belongs to $z^{-3} - z^3$. $8i\sin^3\theta$ is wrong in two ways: $\left(z - \frac1z\right)^3 = (2i\sin\theta)^3 = -8i\sin^3\theta$, and that is a cube of a difference, not a difference of cubes.
:::

::: q numeric d1 id=ti-03 sec=2 answer=0.25 tol=0.001
Given that $z = e^{i\theta}$ and $z + \dfrac1z = 1.5$, find the value of $z^2 + \dfrac{1}{z^2}$.
--- explanation
$\left(z + \frac1z\right)^2 = z^2 + 2 + \frac{1}{z^2}$, so $z^2 + \frac{1}{z^2} = 2.25 - 2 = 0.25$. Trigonometrically: $2\cos\theta = 1.5$ gives $2\cos 2\theta = 2(2\cos^2\theta - 1) = 2(1.125 - 1) = 0.25$.
:::

::: q mcq d2 id=ti-04 sec=3
Which of these is $\cos 4\theta$ as a polynomial in $c = \cos\theta$?
- [ ] $4c^4 - 3c^2$
- [ ] $8c^4 - 4c^2 + 1$
- [x] $8c^4 - 8c^2 + 1$
- [ ] $16c^4 - 12c^2 + 1$
- [ ] $c^4 - 6c^2 + 1$
--- explanation
The real part of $(c + is)^4$ is $c^4 - 6c^2s^2 + s^4$, and substituting $s^2 = 1 - c^2$ gives $8c^4 - 8c^2 + 1$. Check at $c = 0$ ($\theta = \frac{\pi}{2}$): $\cos 2\pi = 1$, which rules out $4c^4 - 3c^2$. At $c = 1$ the value must be 1, which rules out $8c^4 - 4c^2 + 1 = 5$ and $c^4 - 6c^2 + 1 = -4$ (the second forgot to substitute for $s^2$ properly). $16c^4 - 12c^2 + 1$ is $\frac{\sin 5\theta}{\sin\theta}$, and it gives 5 at $c = 1$.
:::

::: q numeric d1 id=ti-05 sec=3 answer=16 tol=0
When $\cos 5\theta$ is written as a polynomial in $\cos\theta$, what is the coefficient of $\cos^5\theta$?
--- explanation
$\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$. The leading coefficient of $\cos n\theta$ is always $2^{n-1}$, here $2^4 = 16$.
:::

::: q mcq d2 id=ti-06 sec=3 kind=detail
For $\sin\theta \neq 0$, which of these equals $\dfrac{\sin 4\theta}{\sin\theta}$, where $c = \cos\theta$?
- [ ] $4c^3 - 4c$
- [x] $8c^3 - 4c$
- [ ] $8c^4 - 8c^2 + 1$
- [ ] $4c^3 - 3c$
- [ ] $16c^3 - 12c$
--- explanation
$\sin 4\theta = 4c^3s - 4cs^3$, so dividing by $s$ gives $4c^3 - 4cs^2 = 4c^3 - 4c(1 - c^2) = 8c^3 - 4c$. Stopping at $4c^3 - 4cs^2$ and then dropping $s^2$ gives $4c^3 - 4c$. $8c^4 - 8c^2 + 1$ is $\cos 4\theta$, and $4c^3 - 3c$ is $\cos 3\theta$. $16c^3 - 12c$ is four times $\cos 3\theta$. A check that separates the options: at $\theta = \frac{\pi}{3}$ ($c = \frac12$), $\frac{\sin\frac{4\pi}{3}}{\sin\frac{\pi}{3}} = -1$, and $8 \times \frac18 - 2 = -1$, while $4 \times \frac18 - 2 = -1.5$ and $16 \times \frac18 - 6 = -4$.
:::

::: q mcq d2 id=ti-07 sec=4
Which of these is $\tan 3\theta$ in terms of $t = \tan\theta$?
- [ ] $\dfrac{3t + t^3}{1 + 3t^2}$
- [x] $\dfrac{3t - t^3}{1 - 3t^2}$
- [ ] $\dfrac{3t - t^3}{1 + 3t^2}$
- [ ] $\dfrac{1 - 3t^2}{3t - t^3}$
- [ ] $3t - t^3$
--- explanation
$(1 + it)^3 = (1 - 3t^2) + i(3t - t^3)$, and $\tan 3\theta$ is the imaginary part over the real part. The all-plus version forgets that $i^2 = -1$ and $i^3 = -i$. The mixed-sign version gets one part right. The reciprocal is $\cot 3\theta$, and $3t - t^3$ alone is $\frac{\sin 3\theta}{\cos^3\theta}$, the numerator before dividing by the real part.
:::

::: q numeric d2 id=ti-08 sec=4 answer=-3.4286 tol=0.001
Use $\tan 4\theta = \dfrac{4t - 4t^3}{1 - 6t^2 + t^4}$ to find $\tan 4\theta$ when $\tan\theta = \frac12$. Give your answer to 4 decimal places.
--- explanation
Numerator: $4 \times 0.5 - 4 \times 0.125 = 2 - 0.5 = 1.5$. Denominator: $1 - 6 \times 0.25 + 0.0625 = -0.4375$. So $\tan 4\theta = \frac{1.5}{-0.4375} = -\frac{24}{7} \approx -3.4286$. It is negative because $4\theta \approx 1.854$ is just beyond $\frac{\pi}{2}$.
:::

::: q mcq d2 id=ti-09 sec=4 kind=detail
In deriving $\tan n\theta$ in terms of $t = \tan\theta$ from the real and imaginary parts of $(\cos\theta + i\sin\theta)^n$, you divide the numerator and denominator by $\cos^n\theta$. What condition does this step need?
- [ ] $\sin\theta \neq 0$
- [x] $\cos\theta \neq 0$
- [ ] $\tan\theta > 0$
- [ ] $n$ is odd
- [ ] $\theta$ is in degrees
--- explanation
Dividing by $\cos^n\theta$ needs $\cos\theta \neq 0$, which is also exactly when $t = \tan\theta$ exists. $\sin\theta \neq 0$ is the condition for dividing by $\sin\theta$ in $\frac{\sin n\theta}{\sin\theta}$. The sign of $\tan\theta$ and the parity of $n$ do not matter, and the units are irrelevant to the algebra.
:::

::: q mcq d1 id=ti-10 sec=5 kind=detail
To express $\sin^5\theta$ in multiple angles you expand $\left(z - \frac1z\right)^5$, where $z = e^{i\theta}$. What does $\left(z - \frac1z\right)^5$ equal?
- [ ] $2\sin^5\theta$
- [ ] $32\sin^5\theta$
- [x] $32i\sin^5\theta$
- [ ] $-32i\sin^5\theta$
- [ ] $2i\sin 5\theta$
--- explanation
$z - \frac1z = 2i\sin\theta$, so the fifth power is $(2i)^5\sin^5\theta = 32i^5\sin^5\theta = 32i\sin^5\theta$, since $i^5 = i$. Dropping the $i$ gives $32\sin^5\theta$; $-32i$ would be $(2i)^3$'s sign pattern, and $2i\sin 5\theta$ is $z^5 - z^{-5}$, a difference of fifth powers rather than a fifth power of a difference.
:::

::: q numeric d2 id=ti-11 sec=5 answer=5 tol=0
Given that $\cos^5\theta = \frac{1}{16}(a\cos 5\theta + b\cos 3\theta + c\cos\theta)$, find $b$.
--- explanation
$32\cos^5\theta = \left(z + \frac1z\right)^5 = 2\cos 5\theta + 10\cos 3\theta + 20\cos\theta$, so $\cos^5\theta = \frac{1}{16}(\cos 5\theta + 5\cos 3\theta + 10\cos\theta)$, giving $a = 1$, $b = 5$, $c = 10$. Check: $a + b + c = 16$, as $\theta = 0$ requires.
:::

::: q mcq d2 id=ti-12 sec=5
Which of these is equal to $\sin^4\theta$?
- [ ] $\frac18(\cos 4\theta + 4\cos 2\theta + 3)$
- [x] $\frac18(\cos 4\theta - 4\cos 2\theta + 3)$
- [ ] $\frac18(3 - 4\cos 2\theta - \cos 4\theta)$
- [ ] $\frac{1}{16}(\cos 4\theta - 4\cos 2\theta + 3)$
- [ ] $\frac18(\sin 4\theta - 4\sin 2\theta)$
--- explanation
$16\sin^4\theta = \left(z - \frac1z\right)^4 = z^4 - 4z^2 + 6 - 4z^{-2} + z^{-4} = 2\cos 4\theta - 8\cos 2\theta + 6$, using $(2i)^4 = 16$. Dividing by 16 gives the answer. The first option is $\cos^4\theta$. The third has the wrong sign on $\cos 4\theta$: at $\theta = 0$ it gives $\frac18(3 - 4 - 1) = -\frac14$, not 0. The fourth forgets to divide the pairs' factor 2. An even power of sine gives cosines, not sines.
:::

::: q numeric d2 id=ti-13 sec=5 kind=detail answer=-0.25 tol=0.001
Write $\sin^3\theta = p\sin\theta + q\sin 3\theta$. Find $q$.
--- explanation
$\left(z - \frac1z\right)^3 = (z^3 - z^{-3}) - 3(z - z^{-1}) = 2i\sin 3\theta - 6i\sin\theta$, and the left side is $(2i)^3\sin^3\theta = -8i\sin^3\theta$. So $\sin^3\theta = \frac34\sin\theta - \frac14\sin 3\theta$, giving $q = -\frac14$. A common slip is $+\frac14$, from forgetting that $(2i)^3 = -8i$ is negative.
:::

::: q numeric d2 id=ti-14 sec=6 answer=0.5890 tol=0.001
Find $\displaystyle\int_0^{\pi/2}\cos^4\theta\,d\theta$, correct to 4 decimal places.
--- explanation
$\cos^4\theta = \frac18(\cos 4\theta + 4\cos 2\theta + 3)$. Over $\left[0, \frac{\pi}{2}\right]$, $\sin 4\theta$ and $\sin 2\theta$ vanish at both limits, so the integral is $\frac38 \times \frac{\pi}{2} = \frac{3\pi}{16} \approx 0.5890$.
:::

::: q numeric d2 id=ti-15 sec=6 answer=0.19635 tol=0.0005
Find $\displaystyle\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta$, correct to 4 decimal places.
--- explanation
$\sin^2\theta\cos^2\theta = \frac18(1 - \cos 4\theta)$ (from $\left(z^2 - z^{-2}\right)^2 = -16\sin^2\theta\cos^2\theta$). The cosine term integrates to 0 over $\left[0, \frac{\pi}{2}\right]$, so the integral is $\frac18 \times \frac{\pi}{2} = \frac{\pi}{16} \approx 0.1963$.
:::

::: q mcq d3 id=ti-16 sec=6 kind=detail
What is the average value of $\cos^6\theta$ over one period?
- [ ] $\frac16$
- [ ] $\frac14$
- [x] $\frac{5}{16}$
- [ ] $\frac38$
- [ ] $\frac12$
--- explanation
The average is the constant term of the multiple angle expansion, $\frac{1}{4^3}\binom63 = \frac{20}{64} = \frac{5}{16}$, because every $\cos k\theta$ term averages to zero. $\frac38$ is the average of $\cos^4\theta$ and $\frac12$ that of $\cos^2\theta$; the averages decrease as the power rises. $\frac16$ guesses "one over the power", and $\frac14$ has no basis.
:::

::: q mcq d2 id=ti-17 sec=7
Using $\sin 5\theta = \sin\theta(16\sin^4\theta - 20\sin^2\theta + 5)$, which numbers are the roots of $16x^4 - 20x^2 + 5 = 0$?
- [ ] $\pm\cos\frac{\pi}{5}$ and $\pm\cos\frac{2\pi}{5}$
- [x] $\pm\sin\frac{\pi}{5}$ and $\pm\sin\frac{2\pi}{5}$
- [ ] $0$, $\pm\sin\frac{\pi}{5}$ and $\pm\sin\frac{2\pi}{5}$
- [ ] $\sin\frac{\pi}{5}$, $\sin\frac{2\pi}{5}$, $\sin\frac{3\pi}{5}$, $\sin\frac{4\pi}{5}$
- [ ] $\pm\sin\frac{\pi}{10}$ and $\pm\sin\frac{3\pi}{10}$
--- explanation
With $x = \sin\theta$, the quartic is zero when $\sin 5\theta = 0$ and $\sin\theta \neq 0$: $\theta = \pm\frac{\pi}{5}, \pm\frac{2\pi}{5}, \ldots$, giving the four distinct values $\pm\sin\frac{\pi}{5}$, $\pm\sin\frac{2\pi}{5}$. The option with 0 includes the root of the factor $\sin\theta$ that was removed. The list $\sin\frac{k\pi}{5}$ for $k = 1, \ldots, 4$ contains only two distinct numbers, since $\sin\frac{3\pi}{5} = \sin\frac{2\pi}{5}$ and $\sin\frac{4\pi}{5} = \sin\frac{\pi}{5}$, and misses the negatives. The cosines of $\frac{\pi}{10}$ and $\frac{3\pi}{10}$ are roots of this quartic, being equal to $\sin\frac{2\pi}{5}$ and $\sin\frac{\pi}{5}$, but $\sin\frac{\pi}{10}$ and $\sin\frac{3\pi}{10}$ are not, and neither are $\cos\frac{\pi}{5}$ and $\cos\frac{2\pi}{5}$ (check: $\cos^2\frac{\pi}{5} \approx 0.654$, not $\frac{5 \pm \sqrt5}{8}$).
:::

::: q numeric d2 id=ti-18 sec=7 answer=-1 tol=0
The numbers $\tan\frac{\pi}{12}$, $\tan\frac{5\pi}{12}$ and $\tan\frac{3\pi}{4}$ are the roots of $t^3 - 3t^2 - 3t + 1 = 0$. Without evaluating them, find their product.
--- explanation
For $at^3 + bt^2 + ct + d = 0$ the product of the roots is $-\frac{d}{a} = -1$. Check: $(2 - \sqrt3)(2 + \sqrt3)(-1) = (4 - 3)(-1) = -1$.
:::

::: q numeric d2 id=ti-19 sec=7 kind=detail answer=0.809017 tol=0.0001
The exact value of $\cos\frac{\pi}{5}$ is $\frac{1 + \sqrt5}{4}$. Give it to 6 decimal places.
--- explanation
$\frac{1 + 2.2360680}{4} = 0.809017$. It follows from $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$ (roots of unity) and $\cos\frac{\pi}{5} = -\cos\frac{4\pi}{5}$, where $\cos\frac{4\pi}{5} = -\frac{1 + \sqrt5}{4}$.
:::

::: q mcq d1 id=ti-20 sec=8 kind=detail
Part (a) of a question asks you to show that $\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$. Part (b) says "Hence find the exact value of $\cos^2\frac{\pi}{10}$." What does "hence" require?
- [ ] Any method, including a calculator value
- [x] A method that uses the identity from part (a)
- [ ] A new derivation from the compound angle formulae
- [ ] A numerical answer to 3 significant figures
- [ ] Only the final answer, with no working
--- explanation
"Hence" means the marks are for using the previous result: here, $\cos 5\theta = 0$ at $\theta = \frac{\pi}{10}$, so $16c^4 - 20c^2 + 5 = 0$, and $c^2 = \frac{5 + \sqrt5}{8}$ (the larger root, since $\cos\frac{\pi}{10}$ is the largest cosine involved). A calculator value earns nothing for an exact answer, a fresh derivation ignores the instruction, and "exact" rules out decimals. Working is always needed.
:::

::: q mcq d2 id=ti-21 sec=5 kind=detail
Without expanding, which of these will contain only sines when written as a sum of multiple angles?
- [ ] $\cos^5\theta$
- [ ] $\sin^4\theta$
- [x] $\sin^3\theta\cos^2\theta$
- [ ] $\sin^2\theta\cos^3\theta$
- [ ] $\sin^2\theta\cos^2\theta$
--- explanation
An odd power of $\sin\theta$ makes the function odd, so it is built from $\sin k\theta$; $\sin^3\theta\cos^2\theta$ is odd. All the others have an even power of sine and are even functions, so they give cosines: for example $\sin^2\theta\cos^2\theta = \frac18(1 - \cos 4\theta)$, and $\cos^5\theta$, being a power of cosine only, gives cosines whatever the power.
:::

::: q written d2 id=ti-22 sec=3 marks=7
(a) Use De Moivre's theorem to show that $\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$.

(b) Hence solve $16x^5 - 20x^3 + 5x = 0$, giving your answers in the form $\cos k\pi$ where possible.

(c) Deduce the exact value of $\cos^2\frac{\pi}{10}$.
--- markscheme
- M1: $\cos 5\theta + i\sin 5\theta = (c + is)^5$, by De Moivre.
- M1: correct binomial expansion with powers of $i$, real part $c^5 - 10c^3s^2 + 5cs^4$.
- A1: substitutes $s^2 = 1 - c^2$ and simplifies to $16c^5 - 20c^3 + 5c$.
- M1: puts $x = \cos\theta$, so $\cos 5\theta = 0$, $5\theta = \frac{\pi}{2} + k\pi$.
- A1: $x = \cos\frac{\pi}{10}, \cos\frac{3\pi}{10}, \cos\frac{\pi}{2} = 0, \cos\frac{7\pi}{10}, \cos\frac{9\pi}{10}$ (five distinct values).
- M1: divides by $x$ and solves $16x^4 - 20x^2 + 5 = 0$ as a quadratic in $x^2$: $x^2 = \frac{5 \pm \sqrt5}{8}$.
- A1: $\cos^2\frac{\pi}{10} = \frac{5 + \sqrt5}{8}$, with the reason that $\cos\frac{\pi}{10}$ is the largest root.
--- model
**(a)** With $c = \cos\theta$, $s = \sin\theta$, De Moivre's theorem gives $\cos 5\theta + i\sin 5\theta = (c + is)^5 = c^5 + 5ic^4s - 10c^3s^2 - 10ic^2s^3 + 5cs^4 + is^5$. Equating real parts, $\cos 5\theta = c^5 - 10c^3s^2 + 5cs^4 = c^5 - 10c^3(1 - c^2) + 5c(1 - c^2)^2 = c^5 - 10c^3 + 10c^5 + 5c - 10c^3 + 5c^5 = 16c^5 - 20c^3 + 5c$.

**(b)** Let $x = \cos\theta$ with $0 \leq \theta \leq \pi$. The equation is $\cos 5\theta = 0$, so $5\theta = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}, \frac{7\pi}{2}, \frac{9\pi}{2}$, giving $\theta = \frac{\pi}{10}, \frac{3\pi}{10}, \frac{\pi}{2}, \frac{7\pi}{10}, \frac{9\pi}{10}$. Cosine is one-to-one on $[0, \pi]$, so these give five distinct roots, which is all of them for a quintic: $x = \cos\frac{\pi}{10}, \cos\frac{3\pi}{10}, 0, \cos\frac{7\pi}{10}, \cos\frac{9\pi}{10}$.

**(c)** The non-zero roots satisfy $16x^4 - 20x^2 + 5 = 0$, so $x^2 = \frac{20 \pm \sqrt{80}}{32} = \frac{5 \pm \sqrt5}{8}$. The largest root is $\cos\frac{\pi}{10}$ (cosine decreases on $[0, \pi]$), so its square is the larger value: $\cos^2\frac{\pi}{10} = \frac{5 + \sqrt5}{8}$.
--- explanation
Numerically $\frac{5 + \sqrt5}{8} \approx 0.9045$ and $\cos^2 18° \approx 0.9045$. Notice that the roots come in pairs $\pm$, because $\cos\frac{9\pi}{10} = -\cos\frac{\pi}{10}$, matching the odd polynomial.
:::

::: q written d3 id=ti-23 sec=4 marks=6
(a) Show that $\tan 4\theta = \dfrac{4t - 4t^3}{1 - 6t^2 + t^4}$, where $t = \tan\theta$.

(b) By considering $\theta = \frac{\pi}{8}$, show that $\tan\frac{\pi}{8} = \sqrt2 - 1$.
--- markscheme
- M1: $\cos 4\theta + i\sin 4\theta = (c + is)^4$, expanded with powers of $i$.
- A1: $\cos 4\theta = c^4 - 6c^2s^2 + s^4$ and $\sin 4\theta = 4c^3s - 4cs^3$.
- A1: divides by $c^4$ (with $\cos\theta \neq 0$) to obtain the given result.
- M1: at $\theta = \frac{\pi}{8}$, $\cos 4\theta = 0$, so the denominator $1 - 6t^2 + t^4 = 0$.
- M1: solves the quadratic in $t^2$: $t^2 = 3 \pm 2\sqrt2$.
- A1: chooses $t^2 = 3 - 2\sqrt2$ because $0 < t < 1$, and writes $3 - 2\sqrt2 = (\sqrt2 - 1)^2$ to get $t = \sqrt2 - 1$.
--- model
**(a)** By De Moivre, $\cos 4\theta + i\sin 4\theta = (c + is)^4 = c^4 + 4ic^3s - 6c^2s^2 - 4ics^3 + s^4$. So $\cos 4\theta = c^4 - 6c^2s^2 + s^4$ and $\sin 4\theta = 4c^3s - 4cs^3$. For $\cos\theta \neq 0$, dividing both by $c^4$:
$$\tan 4\theta = \frac{4\frac{s}{c} - 4\frac{s^3}{c^3}}{1 - 6\frac{s^2}{c^2} + \frac{s^4}{c^4}} = \frac{4t - 4t^3}{1 - 6t^2 + t^4}.$$

**(b)** At $\theta = \frac{\pi}{8}$, $4\theta = \frac{\pi}{2}$, so $\cos 4\theta = 0$. Since $\cos 4\theta = c^4(1 - 6t^2 + t^4)$ and $c \neq 0$, $t = \tan\frac{\pi}{8}$ satisfies $t^4 - 6t^2 + 1 = 0$. So $t^2 = \frac{6 \pm \sqrt{32}}{2} = 3 \pm 2\sqrt2$. Since $0 < \frac{\pi}{8} < \frac{\pi}{4}$, $0 < t < 1$, so $t^2 < 1$ and $t^2 = 3 - 2\sqrt2$ (the other value exceeds 5). Now $(\sqrt2 - 1)^2 = 2 - 2\sqrt2 + 1 = 3 - 2\sqrt2$, and $\sqrt2 - 1 > 0$, so $\tan\frac{\pi}{8} = \sqrt2 - 1$.
--- explanation
The other three roots of $t^4 - 6t^2 + 1 = 0$ are $-(\sqrt2 - 1)$ and $\pm(\sqrt2 + 1)$, the tangents of $-\frac{\pi}{8}$ and $\pm\frac{3\pi}{8}$, where $\cos 4\theta$ is also zero. Numerically $\sqrt2 - 1 \approx 0.4142 = \tan 22.5°$.
:::

::: q written d3 id=ti-24 sec=6 marks=7
(a) By considering $\left(z + \frac1z\right)^6$, where $z = e^{i\theta}$, show that
$$32\cos^6\theta = \cos 6\theta + 6\cos 4\theta + 15\cos 2\theta + 10.$$
(b) Hence find the exact value of $\displaystyle\int_0^{\pi/6}\cos^6\theta\,d\theta$.
--- markscheme
- B1: $z + \frac1z = 2\cos\theta$ and $z^k + z^{-k} = 2\cos k\theta$.
- M1: expands $\left(z + \frac1z\right)^6 = z^6 + 6z^4 + 15z^2 + 20 + 15z^{-2} + 6z^{-4} + z^{-6}$.
- M1: pairs to $2\cos 6\theta + 12\cos 4\theta + 30\cos 2\theta + 20$ and equates to $64\cos^6\theta$.
- A1: divides by 2 to give the result.
- M1: integrates term by term: $\frac{1}{32}\left[\frac16\sin 6\theta + \frac32\sin 4\theta + \frac{15}{2}\sin 2\theta + 10\theta\right]$.
- M1: substitutes $\frac{\pi}{6}$ with exact values $\sin\pi = 0$, $\sin\frac{2\pi}{3} = \sin\frac{\pi}{3} = \frac{\sqrt3}{2}$.
- A1: $\frac{5\pi}{96} + \frac{9\sqrt3}{64}$.
--- model
**(a)** Since $z + \frac1z = 2\cos\theta$, $\left(z + \frac1z\right)^6 = 64\cos^6\theta$. Expanding:
$$\left(z + \tfrac1z\right)^6 = \left(z^6 + z^{-6}\right) + 6\left(z^4 + z^{-4}\right) + 15\left(z^2 + z^{-2}\right) + 20 = 2\cos 6\theta + 12\cos 4\theta + 30\cos 2\theta + 20.$$
So $64\cos^6\theta = 2\cos 6\theta + 12\cos 4\theta + 30\cos 2\theta + 20$; dividing by 2 gives the result.

**(b)**
$$\int_0^{\pi/6}\cos^6\theta\,d\theta = \frac{1}{32}\left[\tfrac16\sin 6\theta + \tfrac32\sin 4\theta + \tfrac{15}{2}\sin 2\theta + 10\theta\right]_0^{\pi/6}.$$
At $\frac{\pi}{6}$: $\sin\pi = 0$, $\sin\frac{2\pi}{3} = \frac{\sqrt3}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt3}{2}$, so the bracket is $\frac32 \cdot \frac{\sqrt3}{2} + \frac{15}{2} \cdot \frac{\sqrt3}{2} + \frac{10\pi}{6} = \frac{9\sqrt3}{2} + \frac{5\pi}{3}$. At 0 it is 0. So the integral is
$$\frac{1}{32}\left(\frac{9\sqrt3}{2} + \frac{5\pi}{3}\right) = \frac{9\sqrt3}{64} + \frac{5\pi}{96}.$$
--- explanation
Numerically $0.2436 + 0.1636 = 0.4072$, which is plausible: $\cos^6\theta$ falls from 1 to $\left(\frac{\sqrt3}{2}\right)^6 = \frac{27}{64} \approx 0.42$ over an interval of length $0.524$.
:::

::: q written d3 id=ti-25 sec=5 marks=6
(a) Express $\sin^5\theta$ in the form $a\sin 5\theta + b\sin 3\theta + c\sin\theta$.

(b) Hence evaluate $\displaystyle\int_0^{\pi/2}\sin^5\theta\,d\theta$, and confirm your answer by the substitution $u = \cos\theta$.
--- markscheme
- B1: $\left(z - \frac1z\right)^5 = (2i)^5\sin^5\theta = 32i\sin^5\theta$.
- M1: expands and pairs: $(z^5 - z^{-5}) - 5(z^3 - z^{-3}) + 10(z - z^{-1}) = 2i\sin 5\theta - 10i\sin 3\theta + 20i\sin\theta$.
- A1: $\sin^5\theta = \frac{1}{16}\sin 5\theta - \frac{5}{16}\sin 3\theta + \frac{10}{16}\sin\theta$.
- M1: integrates using $\int_0^{\pi/2}\sin k\theta\,d\theta = \frac1k$ for odd $k$.
- A1: $\frac{1}{16}\left(\frac15 - \frac53 + 10\right) = \frac{8}{15}$.
- B1: confirms with $\int_0^1(1 - u^2)^2\,du = 1 - \frac23 + \frac15 = \frac{8}{15}$.
--- model
**(a)** With $z = e^{i\theta}$, $\left(z - \frac1z\right)^5 = (2i\sin\theta)^5 = 32i\sin^5\theta$. Expanding with $1, 5, 10, 10, 5, 1$ and alternating signs, and pairing:
$$\left(z - \tfrac1z\right)^5 = \left(z^5 - z^{-5}\right) - 5\left(z^3 - z^{-3}\right) + 10\left(z - z^{-1}\right) = 2i\sin 5\theta - 10i\sin 3\theta + 20i\sin\theta.$$
Dividing by $32i$: $\sin^5\theta = \frac{1}{16}\sin 5\theta - \frac{5}{16}\sin 3\theta + \frac58\sin\theta$.

**(b)** For odd $k$, $\int_0^{\pi/2}\sin k\theta\,d\theta = \left[-\frac{\cos k\theta}{k}\right]_0^{\pi/2} = \frac1k$, since $\cos\frac{k\pi}{2} = 0$. So
$$\int_0^{\pi/2}\sin^5\theta\,d\theta = \frac{1}{16} \cdot \frac15 - \frac{5}{16} \cdot \frac13 + \frac58 \cdot 1 = \frac{1}{80} - \frac{5}{48} + \frac58 = \frac{3 - 25 + 150}{240} = \frac{128}{240} = \frac{8}{15}.$$
Check: $\sin^5\theta = (1 - \cos^2\theta)^2\sin\theta$; with $u = \cos\theta$, $du = -\sin\theta\,d\theta$, and the limits $0, \frac{\pi}{2}$ become $1, 0$: $\int_0^1(1 - u^2)^2\,du = \left[u - \frac23u^3 + \frac15u^5\right]_0^1 = \frac{8}{15}$. The same.
--- explanation
A quick check of the signs: at $\theta = \frac{\pi}{2}$ the right side is $\frac{1}{16}(1) - \frac{5}{16}(-1) + \frac{10}{16}(1) = 1 = \sin^5\frac{\pi}{2}$.
:::
