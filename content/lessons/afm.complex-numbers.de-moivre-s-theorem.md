---
id: afm.complex-numbers.de-moivre-s-theorem
title: De Moivre's theorem
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- State De Moivre's theorem, $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$, and its exponential form $\left(re^{i\theta}\right)^n = r^ne^{in\theta}$.
- Prove the theorem by induction for positive integers $n$, setting the proof out the way mark schemes reward, and extend it to $n = 0$ and to negative integers.
- Explain why the theorem cannot simply be applied to fractional powers, and what goes wrong.
- Use the theorem to evaluate powers such as $(-1 + \sqrt3 i)^5$ exactly, and to find the integers $n$ for which $z^n$ is real, positive real or purely imaginary.
- Simplify products and quotients of powers of $\cos k\theta \pm i\sin k\theta$.
- Use $z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$ for $z = e^{i\theta}$, and derive multiple angle formulae such as $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.
- Sum trigonometric series such as $\sum \cos k\theta$ and $\sum \binom{n}{k}\cos k\theta$ by the $C + iS$ method.

# Prerequisites
- Modulus-argument and exponential form (the previous lesson): $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, the product rule "moduli multiply, arguments add", the principal argument, and the half-angle factorisations $1 + e^{i\theta} = 2\cos\frac{\theta}{2}e^{i\theta/2}$ and $e^{i\theta} - 1 = 2i\sin\frac{\theta}{2}e^{i\theta/2}$.
- Proof by induction (the Proof unit of this course): base case, inductive hypothesis, inductive step, conclusion.
- The compound angle formulae and the binomial expansion of $(a + b)^n$ for positive integer $n$ (A-level Mathematics).
- Finite and infinite geometric series: $\sum_{k=0}^{n-1} ar^k = \frac{a(r^n - 1)}{r - 1}$ for $r \neq 1$, and $\sum_{k=0}^{\infty} ar^k = \frac{a}{1 - r}$ for $|r| < 1$. Both are proved by algebra that works equally well for complex $r$.

# Why De Moivre's theorem matters
Ask a calculator-free friend to compute $(1 + i)^{20}$. In Cartesian form the honest route is the binomial theorem: 21 terms, binomial coefficients up to $\binom{20}{10} = 184756$, and a long hunt for cancellations. The previous lesson suggests a better idea. Multiplying by $1 + i$ multiplies the modulus by $\sqrt2$ and adds $\frac{\pi}{4}$ to the argument, so multiplying by it twenty times multiplies the modulus by $(\sqrt2)^{20} = 1024$ and adds $20 \times \frac{\pi}{4} = 5\pi$ to the argument. An argument of $5\pi$ is the same direction as $\pi$, so
$$(1 + i)^{20} = 1024(\cos 5\pi + i\sin 5\pi) = -1024.$$
That is the whole calculation. **De Moivre's theorem** is the precise statement behind it: raising a complex number to the power $n$ raises its modulus to the power $n$ and multiplies its argument by $n$.

The theorem is named after Abraham de Moivre (1667 to 1754), a French Protestant mathematician who moved to London as a young man to escape religious persecution, became a friend of Isaac Newton, and earned a precarious living tutoring and advising gamblers on probability. His formulae of the early 1700s were stated in terms of cosines of multiple angles; the modern form, and its explanation through $e^{i\theta}$, came later from Euler.

The theorem looks like a computational shortcut, and it is one. But its real power is what it does to trigonometry. Expanding $(\cos\theta + i\sin\theta)^3$ by the binomial theorem and comparing with $\cos 3\theta + i\sin 3\theta$ produces the triple angle formulae in three lines. Adding up $e^{i\theta} + e^{2i\theta} + \cdots$ as a geometric series produces closed forms for sums like $\cos\theta + \cos 2\theta + \cdots + \cos n\theta$, which have no easy real proof. The same two ideas run the next two lessons: roots of unity and complex numbers in trigonometric identities.

**Where it is examined.** De Moivre's theorem is A-level (not AS) content in all three specifications. The Department for Education subject content (statement B8) says: "Understand de Moivre's theorem and use it to find multiple angle formulae and sums of series." Typical questions ask you to prove the theorem by induction, to evaluate a power exactly, to find the values of $n$ that make a power real, to simplify expressions like $\frac{(\cos 2\theta + i\sin 2\theta)^3}{(\cos\theta - i\sin\theta)^4}$, to derive a multiple angle formula, or to sum a series. In STEP and university entrance problems, series summed by $C + iS$ are a favourite.

**Beyond the exam.** Powers of a single complex number of modulus 1 are the heart of the discrete Fourier transform: the "twiddle factors" in the fast Fourier transform are powers of $\omega = e^{-2\pi i/N}$, and De Moivre's theorem is exactly why $\omega^N = 1$. Engineers analysing a digital filter study powers $z^n$ of a complex number: if $|z| < 1$ the powers spiral into the origin and the system is stable; if $|z| > 1$ they spiral out and it blows up.

# The theorem and the picture
**Statement.** For every integer $n$ and every real $\theta$,
$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta.$$
With a modulus, $\left[r(\cos\theta + i\sin\theta)\right]^n = r^n(\cos n\theta + i\sin n\theta)$. In exponential form the theorem is just a law of indices:
$$\left(e^{i\theta}\right)^n = e^{in\theta}, \qquad \left(re^{i\theta}\right)^n = r^ne^{in\theta}.$$

**So $|z^n| = |z|^n$ and $n\arg z$ is an argument of $z^n$.** As with products, $n\arg z$ may fall outside the principal range, and you then add or subtract a multiple of $2\pi$ to bring it back. With large $n$ the multiple can be large: for $(1 + i)^{20}$ the angle $5\pi$ becomes $5\pi - 4\pi = \pi$.

**The picture: a spiral.** Fix $z = re^{i\theta}$ and plot $1, z, z^2, z^3, \ldots$. Each point is the previous one turned through $\theta$ and scaled by $r$. If $r = 1$ the powers walk round the unit circle in equal steps; if $r > 1$ they spiral outwards; if $r < 1$ they spiral in towards the origin. The figure shows the powers of $1 + i$, where $r = \sqrt2$ and $\theta = \frac{\pi}{4}$.

::: viz svg | The first five powers of $z = 1 + i$: $z^0 = 1$, $z = 1 + i$, $z^2 = 2i$, $z^3 = -2 + 2i$ and $z^4 = -4$. Notice that each step turns through the same angle $\frac{\pi}{4}$ and multiplies the distance from $0$ by the same factor $\sqrt2$, so the moduli are $1, \sqrt2, 2, 2\sqrt2, 4$ and the arguments are $0, \frac{\pi}{4}, \frac{\pi}{2}, \frac{3\pi}{4}, \pi$. Four steps of $\frac{\pi}{4}$ reach the negative real axis, which is why $(1 + i)^4 = -4$.
<svg viewBox="0 0 330 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="150" x2="320" y2="150"/><line x1="250" y1="195" x2="250" y2="15"/>
</g>
<text x="300" y="168" fill="currentColor">Re</text><text x="256" y="24" fill="currentColor">Im</text>
<g stroke="currentColor" stroke-dasharray="5 4" stroke-width="1.2">
<line x1="250" y1="150" x2="300" y2="100"/><line x1="250" y1="150" x2="250" y2="50"/><line x1="250" y1="150" x2="150" y2="50"/>
</g>
<path d="M 300 150 L 300 100 L 250 50 L 150 50 L 50 150" fill="none" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor">
<circle cx="300" cy="150" r="5"/><circle cx="300" cy="100" r="5"/><circle cx="250" cy="50" r="5"/><circle cx="150" cy="50" r="5"/><circle cx="50" cy="150" r="5"/>
<text x="296" y="168">1</text>
<text x="306" y="98">1 + i</text>
<text x="258" y="44">2i</text>
<text x="118" y="40">−2 + 2i</text>
<text x="40" y="170">−4</text>
<text x="254" y="166">0</text>
</g>
</svg>
:::

**Why it should be true.** For a positive integer $n$, $z^n = z \times z \times \cdots \times z$, and the product rule says the moduli multiply (giving $r^n$) and the arguments add (giving $\theta + \theta + \cdots + \theta = n\theta$). That is an informal argument; the dots hide an induction, which the next section makes explicit.

**Pause and predict.** Without expanding anything, what is $(\sqrt3 + i)^6$? (Answer: $\sqrt3 + i = 2e^{\frac{\pi}{6}i}$, so the sixth power is $2^6e^{\pi i} = -64$.)

# Proof by induction, and which powers are allowed
**Theorem.** For all positive integers $n$, $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.

**Proof.** Let $P(n)$ be the statement $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.

*Base case, $n = 1$.* The left side is $\cos\theta + i\sin\theta$ and the right side is $\cos\theta + i\sin\theta$, so $P(1)$ is true.

*Inductive step.* Assume $P(k)$ is true for some positive integer $k$, that is,
$$(\cos\theta + i\sin\theta)^k = \cos k\theta + i\sin k\theta.$$
Then
$$\begin{aligned}
(\cos\theta + i\sin\theta)^{k + 1} &= (\cos\theta + i\sin\theta)^k(\cos\theta + i\sin\theta) \\
&= (\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta) \qquad\text{by the assumption} \\
&= (\cos k\theta\cos\theta - \sin k\theta\sin\theta) + i(\sin k\theta\cos\theta + \cos k\theta\sin\theta) \\
&= \cos(k\theta + \theta) + i\sin(k\theta + \theta) \qquad\text{by the compound angle formulae} \\
&= \cos(k + 1)\theta + i\sin(k + 1)\theta.
\end{aligned}$$
So $P(k + 1)$ is true.

*Conclusion.* $P(1)$ is true, and if $P(k)$ is true then $P(k + 1)$ is true. Hence, by mathematical induction, $P(n)$ is true for all positive integers $n$. $\blacksquare$

Every line matters for the marks. The base case must be shown, not just asserted. The inductive hypothesis must be stated. The step must **use** the hypothesis visibly (the second line). The compound angle formulae must be named or clearly used. And the conclusion must say what has been proved, for which $n$, and why: "true for $n = 1$; if true for $n = k$ then true for $n = k + 1$; hence true for all $n \in \mathbb{Z}^+$ by induction."

::: viz steps | Rebuild the induction proof one line at a time. Before each Next, say aloud which fact justifies the next line: the hypothesis, $i^2 = -1$, or a compound angle formula. Those justifications are where the marks are.
**Base case.** $n = 1$: $(\cos\theta + i\sin\theta)^1 = \cos 1\theta + i\sin 1\theta$. True.
--- step
**Hypothesis.** Assume that for some positive integer $k$, $(\cos\theta + i\sin\theta)^k = \cos k\theta + i\sin k\theta$.
--- step
**Split off one factor.** $(\cos\theta + i\sin\theta)^{k + 1} = (\cos\theta + i\sin\theta)^k(\cos\theta + i\sin\theta) = (\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta)$, using the hypothesis.
--- step
**Expand, using $i^2 = -1$.** $= (\cos k\theta\cos\theta - \sin k\theta\sin\theta) + i(\sin k\theta\cos\theta + \cos k\theta\sin\theta)$.
--- step
**Compound angles.** $= \cos(k + 1)\theta + i\sin(k + 1)\theta$, which is the statement for $n = k + 1$.
--- step
**Conclusion.** True for $n = 1$, and true for $n = k$ implies true for $n = k + 1$. So by induction it is true for every positive integer $n$.
:::

**Extending to $n = 0$.** Any non-zero number to the power 0 is 1, and $\cos 0 + i\sin 0 = 1$. So the theorem holds for $n = 0$ by definition.

**Extending to negative integers.** Let $n = -m$ with $m$ a positive integer. Then
$$(\cos\theta + i\sin\theta)^{-m} = \frac{1}{(\cos\theta + i\sin\theta)^m} = \frac{1}{\cos m\theta + i\sin m\theta},$$
by the positive case. Multiply top and bottom by $\cos m\theta - i\sin m\theta$; the denominator becomes $\cos^2 m\theta + \sin^2 m\theta = 1$, so
$$(\cos\theta + i\sin\theta)^{-m} = \cos m\theta - i\sin m\theta = \cos(-m\theta) + i\sin(-m\theta) = \cos n\theta + i\sin n\theta.$$
So the theorem holds for **all integers** $n$. A useful special case: $(\cos\theta - i\sin\theta)^n = (\cos(-\theta) + i\sin(-\theta))^n = \cos n\theta - i\sin n\theta$.

**Why bother with induction, when $\left(e^{i\theta}\right)^n = e^{in\theta}$ is a law of indices?** Because the laws of indices were proved for real numbers. Using them for complex exponents assumes what we want to prove. At A level, $e^{i\theta}$ is defined by Euler's formula, and the fact that it obeys $e^{i\theta}e^{i\phi} = e^{i(\theta + \phi)}$ is exactly the product rule from the previous lesson. So the exponential "proof" is really the same proof in shorthand. If a question says "prove by induction", only the induction earns the marks; if it says "use De Moivre's theorem", you may use the exponential form freely.

**Fractional powers: a warning.** It is tempting to write $\left(e^{i\theta}\right)^{1/2} = e^{i\theta/2}$. But arguments are only defined up to $2\pi$, and that breaks the rule for fractional powers. For example $1 = e^{0i} = e^{2\pi i}$, and "applying the rule" to each gives $1^{1/2} = e^{0} = 1$ and $1^{1/2} = e^{\pi i} = -1$. Both $1$ and $-1$ are square roots of 1: the rule does not give **the** square root, it gives **a** square root, and which one depends on which argument you started with. For integer powers no ambiguity arises, because $e^{in(\theta + 2\pi)} = e^{in\theta}e^{2n\pi i} = e^{in\theta}$. For fractional powers it does, and handling that ambiguity carefully is exactly how the lesson on $n$th roots finds all $n$ roots of a complex number. Until then: **use De Moivre's theorem only for integer powers.**

**Pause and predict.** Simplify $(\cos\theta - i\sin\theta)^{-3}$. (Answer: $\cos\theta - i\sin\theta = \cos(-\theta) + i\sin(-\theta)$, so the power is $\cos 3\theta + i\sin 3\theta$. Two minus signs cancel: one inside, one in the index.)

# Computing powers
**The method.** To evaluate $(a + bi)^n$:
1. Convert $a + bi$ to $re^{i\theta}$ (sketch for the quadrant).
2. Apply the theorem: $r^ne^{in\theta}$.
3. Reduce $n\theta$ by a multiple of $2\pi$ to the principal range.
4. Convert back to $a + bi$ if asked.

**Example.** $(-1 + \sqrt3 i)^5$. The modulus is 2 and the point is in the second quadrant with acute angle $\frac{\pi}{3}$, so $-1 + \sqrt3 i = 2e^{\frac{2\pi}{3}i}$. Then
$$(-1 + \sqrt3 i)^5 = 32e^{\frac{10\pi}{3}i} = 32e^{-\frac{2\pi}{3}i} = 32\left(-\tfrac12 - \tfrac{\sqrt3}{2}i\right) = -16 - 16\sqrt3 i,$$
since $\frac{10\pi}{3} - 4\pi = -\frac{2\pi}{3}$. (Expanding by the binomial theorem gives the same answer after six terms and much more risk.)

**Example.** $(1 + i)^{10} = (\sqrt2)^{10}e^{\frac{10\pi}{4}i} = 32e^{\frac{5\pi}{2}i} = 32e^{\frac{\pi}{2}i} = 32i$.

**Negative powers in practice.** Because the theorem holds for every integer, negative powers need no new method. For example $(1 + i)^{-4} = (\sqrt2)^{-4}e^{-\pi i} = \frac14 \times (-1) = -\frac14$, which you can confirm from $(1 + i)^4 = -4$. In general $z^{-n} = r^{-n}e^{-in\theta}$: the modulus is inverted and the argument is negated. This is how to handle questions such as "find $\frac{1}{(\sqrt3 + i)^5}$ in the form $a + bi$" without ever dividing by a messy complex number: $(\sqrt3 + i)^{-5} = 2^{-5}e^{-\frac{5\pi}{6}i} = \frac{1}{32}\left(-\frac{\sqrt3}{2} - \frac12 i\right) = -\frac{\sqrt3}{64} - \frac{1}{64}i$.

**Spirals in and out, worked numerically.** The modulus of $z^n$ is $r^n$, so the size of $r$ decides the long-run behaviour. Take $z = \frac{1 + i}{2}$, with $r = \frac{\sqrt2}{2} \approx 0.707$ and $\theta = \frac{\pi}{4}$. Then $|z^2| = \frac12$, $|z^4| = \frac14$ and $|z^8| = \frac{1}{16}$, and indeed $z^4 = \frac14 e^{\pi i} = -\frac14$ and $z^8 = \frac{1}{16}e^{2\pi i} = \frac{1}{16}$. The powers circle the origin once every 8 steps while shrinking by a factor of 2 every 2 steps: a spiral into 0. With $|z| = 1$ exactly, such as $z = \frac{\sqrt3 + i}{2}$, the powers neither grow nor shrink; they cycle round the unit circle and repeat every 12 steps, since $\frac{\pi}{6} \times 12 = 2\pi$. That repetition is the seed of the roots of unity lesson.

**When is $z^n$ real, or imaginary?** Since $z^n$ has argument $n\theta$ (up to $2\pi$):
- $z^n$ is **real** exactly when $n\theta$ is a multiple of $\pi$;
- $z^n$ is **real and positive** exactly when $n\theta$ is a multiple of $2\pi$;
- $z^n$ is **real and negative** exactly when $n\theta$ is an odd multiple of $\pi$;
- $z^n$ is **purely imaginary** exactly when $n\theta$ is an odd multiple of $\frac{\pi}{2}$.

For $z = \sqrt3 - i = 2e^{-\frac{\pi}{6}i}$: $z^n$ is real when $\frac{n\pi}{6}$ is a multiple of $\pi$, so $n = 6, 12, 18, \ldots$; it is positive real when $n$ is a multiple of 12; and purely imaginary when $\frac{n\pi}{6}$ is an odd multiple of $\frac{\pi}{2}$, that is $n = 3, 9, 15, \ldots$. Indeed $z^3 = 8e^{-\frac{\pi}{2}i} = -8i$, $z^6 = 64e^{-\pi i} = -64$ and $z^{12} = 4096$.

**Simplifying products of powers.** Write each bracket as $e^{i(\text{something})}$, then use the laws of indices. For example
$$\frac{(\cos 2\theta + i\sin 2\theta)^3}{(\cos\theta - i\sin\theta)^4} = \frac{\left(e^{2i\theta}\right)^3}{\left(e^{-i\theta}\right)^4} = \frac{e^{6i\theta}}{e^{-4i\theta}} = e^{10i\theta} = \cos 10\theta + i\sin 10\theta.$$
The commonest error is to treat $\cos\theta - i\sin\theta$ as $e^{i\theta}$; it is $e^{-i\theta}$.

**Second view: working numerically.** Check the last identity at $\theta = 0.37$: the left side evaluates (by calculator, in complex mode) to $-0.848 - 0.530i$, and $\cos 3.7 + i\sin 3.7 = -0.848 - 0.530i$. A numerical spot check like this is a quick way to catch a sign error in an exam when you have a spare minute.

**Powers of numbers with non-standard arguments.** If the argument is not a nice multiple of $\pi$, keep it exact as long as possible. For $z = 3 + 4i$, $r = 5$ and $\theta = \tan^{-1}\frac43$; then $z^n = 5^n(\cos n\theta + i\sin n\theta)$. You cannot simplify $\cos n\theta$ to a surd, but you can still answer questions like $|z^n| = 5^n$ or "is $\arg(z^3)$ in the first quadrant?" ($3\theta \approx 2.78$, so no: second quadrant).

**Pause and predict.** What is $(1 - i)^7$ in the form $a + bi$? (Answer: $1 - i = \sqrt2 e^{-\frac{\pi}{4}i}$, so the seventh power is $(\sqrt2)^7e^{-\frac{7\pi}{4}i} = 8\sqrt2 e^{\frac{\pi}{4}i} = 8 + 8i$, since $-\frac{7\pi}{4} + 2\pi = \frac{\pi}{4}$.)

# Multiple angles and the identities z^n ± 1/z^n
**Two identities you will use constantly.** Let $z = e^{i\theta} = \cos\theta + i\sin\theta$. By De Moivre, $z^n = \cos n\theta + i\sin n\theta$ and $z^{-n} = \frac{1}{z^n} = \cos n\theta - i\sin n\theta$. Adding and subtracting:
$$z^n + \frac{1}{z^n} = 2\cos n\theta, \qquad z^n - \frac{1}{z^n} = 2i\sin n\theta.$$
With $n = 1$ these are the formulae $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ and $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$ from the previous lesson. Note that $\frac{1}{z} = z^*$ here, because $|z| = 1$.

**A first use.** If $z + \frac1z = \sqrt3$ and $|z| = 1$, then $2\cos\theta = \sqrt3$, so $\theta = \pm\frac{\pi}{6}$ (plus multiples of $2\pi$), and
$$z^4 + \frac{1}{z^4} = 2\cos 4\theta = 2\cos\left(\pm\tfrac{2\pi}{3}\right) = -1.$$
**Second way, by algebra alone.** Square: $\left(z + \frac1z\right)^2 = z^2 + 2 + \frac{1}{z^2}$, so $z^2 + \frac{1}{z^2} = 3 - 2 = 1$. Square again: $z^4 + \frac{1}{z^4} = 1^2 - 2 = -1$. The two methods agree, and the second does not even need $|z| = 1$.

**Multiple angle formulae.** Here is the idea that the theorem was originally famous for. Write $c = \cos\theta$ and $s = \sin\theta$. By De Moivre,
$$\cos 3\theta + i\sin 3\theta = (c + is)^3.$$
Expand the right side by the binomial theorem, using $i^2 = -1$ and $i^3 = -i$:
$$(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2s - s^3).$$
Two complex numbers are equal only if their real parts and imaginary parts are equal. So
$$\cos 3\theta = c^3 - 3cs^2, \qquad \sin 3\theta = 3c^2s - s^3.$$
To write $\cos 3\theta$ in terms of $\cos\theta$ alone, replace $s^2$ by $1 - c^2$:
$$\cos 3\theta = c^3 - 3c(1 - c^2) = 4c^3 - 3c = 4\cos^3\theta - 3\cos\theta.$$
Similarly, replacing $c^2$ by $1 - s^2$:
$$\sin 3\theta = 3(1 - s^2)s - s^3 = 3\sin\theta - 4\sin^3\theta.$$
You may have met these in A-level Mathematics as consequences of the compound angle formulae, which took several lines of $\cos(2\theta + \theta)$. De Moivre gives both at once, and it scales: $\cos 5\theta$ in terms of $\cos\theta$ is one binomial expansion of $(c + is)^5$, where compound angles would be a long slog.

::: viz plot x=-3.2:3.2 y=-1.5:2.5 | The triple angle formula, tested on a graph. The first curve is $\cos 3x$; the second is $4\cos^3 x - 3\cos x$ raised by $s$. Slide $s$ down to $0$ and notice that the second curve lands exactly on the first for every $x$: an identity, not an equation. Then notice where $\cos 3x = 1$: at $x = 0$ and $x = \pm\frac{2\pi}{3} \approx \pm 2.09$, the three cube roots of unity's arguments, a link to the roots of unity lesson.
y = cos(3*x)
y = 4*cos(x)^3 - 3*cos(x) + s
param s = 0.8 [0, 1]
:::

**"Hence solve": a cubic equation by trigonometry.** Multiple angle formulae turn some polynomial equations into trigonometric ones. Suppose you want to solve
$$8x^3 - 6x - 1 = 0.$$
Divide by 2: $4x^3 - 3x = \frac12$. The left side is exactly $4\cos^3\theta - 3\cos\theta$ if we substitute $x = \cos\theta$, so the equation becomes
$$\cos 3\theta = \tfrac12.$$
Then $3\theta = \pm\frac{\pi}{3} + 2m\pi$, so $\theta = \pm\frac{\pi}{9} + \frac{2m\pi}{3}$. Taking $\theta = \frac{\pi}{9}$, $\frac{5\pi}{9}$ and $\frac{7\pi}{9}$ gives three different values of $\cos\theta$ (other choices of $m$ repeat them, because cosine is even and has period $2\pi$):
$$x = \cos\tfrac{\pi}{9} \approx 0.940, \qquad x = \cos\tfrac{5\pi}{9} \approx -0.174, \qquad x = \cos\tfrac{7\pi}{9} \approx -0.766.$$
A cubic has at most three roots, so these are all of them. As a check, the sum of the roots of $8x^3 + 0x^2 - 6x - 1 = 0$ is $-\frac{0}{8} = 0$ and their product is $\frac{1}{8}$, and both are true of the three cosines (to the accuracy of a calculator). This is a genuinely useful method: these roots cannot be written using real square and cube roots alone, so the trigonometric form is the neatest exact answer there is. Exam questions often end a multiple angle derivation with exactly this kind of "hence".

**The other direction: powers into multiple angles.** The identities $z^n + z^{-n} = 2\cos n\theta$ also run backwards. For example
$$(2\cos\theta)^3 = \left(z + \tfrac1z\right)^3 = z^3 + 3z + \tfrac{3}{z} + \tfrac{1}{z^3} = \left(z^3 + \tfrac{1}{z^3}\right) + 3\left(z + \tfrac1z\right) = 2\cos 3\theta + 6\cos\theta,$$
so $\cos^3\theta = \frac14(\cos 3\theta + 3\cos\theta)$, which is the triple angle formula rearranged. This technique, which turns powers of $\cos\theta$ and $\sin\theta$ into sums of $\cos k\theta$ that are easy to integrate, is the subject of the trigonometric identities lesson later in this unit. Here it is enough to see that it is De Moivre's theorem again.

**Pause and predict.** Use the binomial expansion of $(c + is)^2$ to recover the double angle formulae. (Answer: $(c + is)^2 = (c^2 - s^2) + 2ics$, so $\cos 2\theta = \cos^2\theta - \sin^2\theta$ and $\sin 2\theta = 2\sin\theta\cos\theta$.)

# Sums of series: the C + iS method
**The idea.** Suppose you want a closed form for
$$C = 1 + \cos\theta + \cos 2\theta + \cdots + \cos(n - 1)\theta.$$
There is no geometric series here: the terms are not multiples of each other. But $\cos k\theta$ is the real part of $e^{ik\theta}$, and $e^{ik\theta} = \left(e^{i\theta}\right)^k$ by De Moivre. So introduce the companion sum
$$S = \sin\theta + \sin 2\theta + \cdots + \sin(n - 1)\theta$$
(with $\sin 0 = 0$ as its first term), and add $i$ times it:
$$C + iS = \sum_{k=0}^{n-1}(\cos k\theta + i\sin k\theta) = \sum_{k=0}^{n-1}e^{ik\theta} = \sum_{k=0}^{n-1}\left(e^{i\theta}\right)^k.$$
That **is** a geometric series, with first term 1 and common ratio $w = e^{i\theta}$. Sum it, simplify, and take the real part to get $C$ (and the imaginary part to get $S$, free).

**Carrying it out.** For $e^{i\theta} \neq 1$, that is, $\theta$ not a multiple of $2\pi$:
$$C + iS = \frac{e^{in\theta} - 1}{e^{i\theta} - 1}.$$
Now the key step: make the numerator and denominator real multiples of a single exponential, using the half-angle factorisation $e^{i\phi} - 1 = 2i\sin\frac{\phi}{2}\,e^{i\phi/2}$ from the previous lesson:
$$C + iS = \frac{2i\sin\frac{n\theta}{2}\,e^{in\theta/2}}{2i\sin\frac{\theta}{2}\,e^{i\theta/2}} = \frac{\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}}\,e^{i(n - 1)\theta/2}.$$
The fraction in front is real, so the real and imaginary parts come straight from $e^{i(n - 1)\theta/2}$:
$$C = \sum_{k=0}^{n-1}\cos k\theta = \frac{\sin\frac{n\theta}{2}\cos\frac{(n - 1)\theta}{2}}{\sin\frac{\theta}{2}}, \qquad S = \sum_{k=0}^{n-1}\sin k\theta = \frac{\sin\frac{n\theta}{2}\sin\frac{(n - 1)\theta}{2}}{\sin\frac{\theta}{2}}.$$

**Check with numbers.** Take $n = 6$ and $\theta = \frac{\pi}{6}$. Directly, $1 + \frac{\sqrt3}{2} + \frac12 + 0 - \frac12 - \frac{\sqrt3}{2} = 1$. From the formula, $\frac{\sin\frac{\pi}{2}\cos\frac{5\pi}{12}}{\sin\frac{\pi}{12}} = \frac{\cos\frac{5\pi}{12}}{\sin\frac{\pi}{12}} = 1$, since $\cos\frac{5\pi}{12} = \sin\left(\frac{\pi}{2} - \frac{5\pi}{12}\right) = \sin\frac{\pi}{12}$. They agree.

**A second algebraic route: multiply by the conjugate.** If you cannot remember the half-angle trick, there is a fully mechanical alternative. Multiply the top and bottom of $\frac{e^{in\theta} - 1}{e^{i\theta} - 1}$ by the conjugate of the denominator, $e^{-i\theta} - 1$. The denominator becomes real:
$$(e^{i\theta} - 1)(e^{-i\theta} - 1) = 1 - e^{i\theta} - e^{-i\theta} + 1 = 2 - 2\cos\theta.$$
The numerator becomes $(e^{in\theta} - 1)(e^{-i\theta} - 1) = e^{i(n - 1)\theta} - e^{in\theta} - e^{-i\theta} + 1$, whose real part is $\cos(n - 1)\theta - \cos n\theta - \cos\theta + 1$. So
$$C = \frac{1 - \cos\theta - \cos n\theta + \cos(n - 1)\theta}{2 - 2\cos\theta}.$$
This looks different from the half-angle answer, but it is the same function: the factor formulae convert one into the other. Check numerically with $n = 6$ and $\theta = \frac{\pi}{6}$. Here $\cos n\theta = \cos\pi = -1$ and $\cos(n - 1)\theta = \cos\frac{5\pi}{6} = -\frac{\sqrt3}{2}$, so the numerator is $1 - \frac{\sqrt3}{2} + 1 - \frac{\sqrt3}{2} = 2 - \sqrt3$ and the denominator is $2 - 2 \times \frac{\sqrt3}{2} = 2 - \sqrt3$. The quotient is 1, matching the direct sum. The step most often fumbled is $\cos(n - 1)\theta$: with $n = 6$ it is $\cos 5\theta$, not $\cos 6\theta$ and not 0. When two methods seem to disagree, recheck that kind of substitution before doubting either method. If a question says "show that $C = \ldots$" in one particular form, choose the route that lands on that form; the conjugate method is safest when the target has $1 - \cos\theta$ or $2 - 2\cos\theta$ in the denominator, and the half-angle method when it has $\sin\frac{\theta}{2}$.

**The same sum seen geometrically.** The terms $e^{ik\theta}$ are unit vectors, each turned $\theta$ further than the last. Laid head to tail they form part of a regular polygon inscribed in a circle, and $C + iS$ is the vector from the start to the end of that path: a chord of the circle. Its length is $\left|\frac{\sin(n\theta/2)}{\sin(\theta/2)}\right|$ and its direction is the average of the directions, $\frac{(n - 1)\theta}{2}$. When $n\theta$ is a multiple of $2\pi$ the path closes up into a full polygon and the sum is zero: that is the fact behind "the roots of unity add to zero".

::: viz plot x=-6.2:6.2 y=-3:6 | The sum $\cos x + \cos 2x + \cdots + \cos 5x$ added term by term (first curve), against the closed form $\frac{\sin(nx/2)\cos((n + 1)x/2)}{\sin(x/2)}$ found by $C + iS$ (second curve), where the slider sets $n$ (rounded down to a whole number). Drag $n$ to 5 and notice that the curves become one. Then try other $n$: the closed form always peaks at height $n$ as $x$ approaches 0, where every term is close to 1, and it is zero whenever $\frac{nx}{2}$ is a multiple of $\pi$, where the unit vectors close into a polygon. (This version runs from $k = 1$ to $n$, so it is the formula in the text with $n + 1$ terms, minus the $k = 0$ term, 1.)
y = cos(x) + cos(2*x) + cos(3*x) + cos(4*x) + cos(5*x)
y = sin(floor(n)*x/2)*cos((floor(n) + 1)*x/2)/sin(x/2)
param n = 3 [1, 11]
:::

**Binomial sums.** The same idea works when the coefficients are binomial coefficients. Consider
$$C = \sum_{k=0}^{n}\binom{n}{k}\cos k\theta, \qquad S = \sum_{k=0}^{n}\binom{n}{k}\sin k\theta.$$
Then $C + iS = \sum_{k=0}^{n}\binom{n}{k}e^{ik\theta} = \left(1 + e^{i\theta}\right)^n$ by the binomial theorem, read backwards. Using $1 + e^{i\theta} = 2\cos\frac{\theta}{2}e^{i\theta/2}$ and De Moivre:
$$C + iS = 2^n\cos^n\tfrac{\theta}{2}\,e^{in\theta/2},$$
so
$$C = 2^n\cos^n\tfrac{\theta}{2}\cos\tfrac{n\theta}{2}, \qquad S = 2^n\cos^n\tfrac{\theta}{2}\sin\tfrac{n\theta}{2}.$$
For example, with $n = 4$ and $\theta = \frac{\pi}{3}$: $C = 16\cos^4\frac{\pi}{6}\cos\frac{2\pi}{3} = 16 \times \frac{9}{16} \times \left(-\frac12\right) = -\frac92$. Directly, $1 + 4\left(\frac12\right) + 6\left(-\frac12\right) + 4(-1) + 1\left(-\frac12\right) = 1 + 2 - 3 - 4 - \frac12 = -\frac92$.

**The general recipe for $C + iS$.**
1. Write down the companion series $S$ (or $C$) with $\sin$ and $\cos$ swapped.
2. Form $C + iS$ and rewrite each term as a power of $e^{i\theta}$ (De Moivre).
3. Recognise a geometric series or a binomial expansion and sum it.
4. Simplify, usually by a half-angle factorisation or by multiplying by a conjugate to make the denominator real.
5. Take real (or imaginary) parts.

**Pause and predict.** For which $\theta$ is the geometric series formula for $\sum_{k=0}^{n-1}e^{ik\theta}$ not valid, and what is the sum then? (Answer: when $e^{i\theta} = 1$, that is, $\theta = 2m\pi$. Then every term is 1 and the sum is $n$, which is the limit of $\frac{\sin(n\theta/2)}{\sin(\theta/2)}$ as $\theta \to 0$.)

# How this topic is examined
**Type 1: prove De Moivre's theorem by induction.** Method: define the statement, prove the base case $n = 1$, state the hypothesis for $n = k$, multiply by one more factor, use the hypothesis, expand, use the compound angle formulae, and conclude in a full sentence. Sometimes the question asks you to extend to negative integers: use $\frac{1}{\cos m\theta + i\sin m\theta} = \cos m\theta - i\sin m\theta$.

**Type 2: evaluate a power.** "Express $(-1 + \sqrt3 i)^5$ in the form $a + bi$." Method: modulus and argument; De Moivre; reduce the argument; exact values.

**Type 3: find $n$.** "Find the smallest positive integer $n$ for which $z^n$ is real (or real and positive, or purely imaginary)." Method: $n\arg z$ must be a multiple of $\pi$ (or $2\pi$, or an odd multiple of $\frac{\pi}{2}$). Solve for the least $n$, and check by substituting.

**Type 4: simplify.** Products and quotients of $(\cos k\theta \pm i\sin k\theta)^m$. Method: write each as $e^{\pm ik\theta}$, add exponents, convert back.

**Type 5: multiple angles.** "Use De Moivre's theorem to show that $\cos 5\theta = 16\cos^5\theta - 20\cos^3\theta + 5\cos\theta$." Method: expand $(c + is)^n$ binomially, equate real (or imaginary) parts, replace $s^2$ by $1 - c^2$. Often followed by "hence solve" an equation or "hence find" an exact value.

**Type 6: $z^n \pm z^{-n}$.** Questions starting "given $z = \cos\theta + i\sin\theta$, show that $z^n + \frac{1}{z^n} = 2\cos n\theta$". Method: De Moivre for $z^n$ and $z^{-n}$, then add.

**Type 7: series.** "By considering $C + iS$, show that..." Method: the five-step recipe above. The method marks are for forming $C + iS$, recognising the series, summing it, and the simplification; equating real parts earns the final marks.

**Marks advice.** In proofs, a missing base case or conclusion costs marks even if the algebra is perfect. In "show that" questions with series, examiners expect to see the geometric series formula written with $e^{i\theta}$ as the ratio, and the step that makes the denominator real, before the final answer. Always state when a formula needs $\theta \neq 2m\pi$ (or $\sin\frac{\theta}{2} \neq 0$).

# Worked examples
::: example d1 | A fifth power
Express $(-1 + \sqrt3 i)^5$ in the form $a + bi$, where $a$ and $b$ are exact.
--- solution
**Modulus and argument.** $|-1 + \sqrt3 i| = \sqrt{1 + 3} = 2$. The point is in the second quadrant with acute angle $\tan^{-1}\sqrt3 = \frac{\pi}{3}$, so the argument is $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
$$-1 + \sqrt3 i = 2\left(\cos\tfrac{2\pi}{3} + i\sin\tfrac{2\pi}{3}\right).$$
**De Moivre.**
$$(-1 + \sqrt3 i)^5 = 2^5\left(\cos\tfrac{10\pi}{3} + i\sin\tfrac{10\pi}{3}\right).$$
**Reduce the argument.** $\frac{10\pi}{3} - 4\pi = -\frac{2\pi}{3}$, so
$$(-1 + \sqrt3 i)^5 = 32\left(\cos\left(-\tfrac{2\pi}{3}\right) + i\sin\left(-\tfrac{2\pi}{3}\right)\right) = 32\left(-\tfrac12 - \tfrac{\sqrt3}{2}i\right) = -16 - 16\sqrt3 i.$$
**Check:** the modulus of the answer is $\sqrt{256 + 768} = \sqrt{1024} = 32 = 2^5$. Correct.
:::

::: example d2 | Which powers are real?
$z = \sqrt3 - i$.
(a) Find $z^3$.
(b) Find the smallest positive integer $n$ for which $z^n$ is real, and the smallest for which $z^n$ is real and positive.
(c) Find $z^{12}$.
--- solution
$|z| = 2$; $z$ is in the fourth quadrant with acute angle $\tan^{-1}\frac{1}{\sqrt3} = \frac{\pi}{6}$, so $z = 2e^{-\frac{\pi}{6}i}$.

**(a)** $z^3 = 8e^{-\frac{\pi}{2}i} = 8(0 - i) = -8i$.

**(b)** $z^n = 2^ne^{-\frac{n\pi}{6}i}$ is real exactly when $\frac{n\pi}{6}$ is a multiple of $\pi$, that is, when $6 \mid n$. The smallest such $n$ is $6$ (and $z^6 = 64e^{-\pi i} = -64$, real but negative).

$z^n$ is real and positive exactly when $\frac{n\pi}{6}$ is a multiple of $2\pi$, that is, when $12 \mid n$. The smallest such $n$ is $12$.

**(c)** $z^{12} = 2^{12}e^{-2\pi i} = 4096$.

**Check (a)** by expanding: $(\sqrt3 - i)^2 = 3 - 2\sqrt3 i - 1 = 2 - 2\sqrt3 i$, and $(2 - 2\sqrt3 i)(\sqrt3 - i) = 2\sqrt3 - 2i - 6i + 2\sqrt3 i^2 = -8i$. Correct.
:::

::: example d2 | Simplifying a quotient of powers
(a) Express $\dfrac{(\cos 2\theta + i\sin 2\theta)^3}{(\cos\theta - i\sin\theta)^4}$ in the form $\cos n\theta + i\sin n\theta$.
(b) Hence find the value of the expression when $\theta = \frac{\pi}{20}$.
--- solution
**(a)** By De Moivre's theorem, $(\cos 2\theta + i\sin 2\theta)^3 = \cos 6\theta + i\sin 6\theta$.

Since $\cos\theta - i\sin\theta = \cos(-\theta) + i\sin(-\theta)$, De Moivre gives $(\cos\theta - i\sin\theta)^4 = \cos(-4\theta) + i\sin(-4\theta)$.

Dividing subtracts arguments: $6\theta - (-4\theta) = 10\theta$, so the expression is
$$\cos 10\theta + i\sin 10\theta.$$
(In exponential form: $\frac{e^{6i\theta}}{e^{-4i\theta}} = e^{10i\theta}$.)

**(b)** At $\theta = \frac{\pi}{20}$, $10\theta = \frac{\pi}{2}$, so the value is $\cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i$.

**Check** at $\theta = 0.37$ in complex mode: the original expression and $\cos 3.7 + i\sin 3.7$ both give $-0.848 - 0.530i$.
:::

::: example d2 | Using z + 1/z
The complex number $z$ satisfies $|z| = 1$ and $z + \frac1z = \sqrt3$.
(a) Use De Moivre's theorem to find the value of $z^4 + \frac{1}{z^4}$.
(b) Verify your answer without De Moivre's theorem.
--- solution
**(a)** Since $|z| = 1$, write $z = \cos\theta + i\sin\theta$. By De Moivre, $z^n + \frac{1}{z^n} = (\cos n\theta + i\sin n\theta) + (\cos n\theta - i\sin n\theta) = 2\cos n\theta$.

With $n = 1$: $2\cos\theta = \sqrt3$, so $\cos\theta = \frac{\sqrt3}{2}$ and $\theta = \pm\frac{\pi}{6} + 2m\pi$.

Then $z^4 + \frac{1}{z^4} = 2\cos 4\theta = 2\cos\left(\pm\frac{2\pi}{3} + 8m\pi\right) = 2 \times \left(-\frac12\right) = -1$.

**(b)** Square $z + \frac1z = \sqrt3$: $z^2 + 2 + \frac{1}{z^2} = 3$, so $z^2 + \frac{1}{z^2} = 1$. Square again: $z^4 + 2 + \frac{1}{z^4} = 1$, so $z^4 + \frac{1}{z^4} = -1$. The two methods agree.
:::

::: example d3 | A sum of cosines by C + iS
(a) By considering $C + iS$, where $C = \sum_{k=0}^{n-1}\cos k\theta$ and $S = \sum_{k=0}^{n-1}\sin k\theta$, show that for $\theta$ not a multiple of $2\pi$,
$$C = \frac{\sin\frac{n\theta}{2}\cos\frac{(n - 1)\theta}{2}}{\sin\frac{\theta}{2}}.$$
(b) Hence find the exact value of $\sum_{k=0}^{5}\cos\frac{k\pi}{6}$.
--- solution
**(a)** By De Moivre's theorem, $\cos k\theta + i\sin k\theta = \left(e^{i\theta}\right)^k$, so
$$C + iS = \sum_{k=0}^{n-1}\left(e^{i\theta}\right)^k,$$
a geometric series with first term 1 and common ratio $e^{i\theta} \neq 1$ (since $\theta$ is not a multiple of $2\pi$). Hence
$$C + iS = \frac{e^{in\theta} - 1}{e^{i\theta} - 1}.$$
Using $e^{i\phi} - 1 = e^{i\phi/2}\left(e^{i\phi/2} - e^{-i\phi/2}\right) = 2i\sin\frac{\phi}{2}\,e^{i\phi/2}$ on the top (with $\phi = n\theta$) and the bottom (with $\phi = \theta$):
$$C + iS = \frac{2i\sin\frac{n\theta}{2}\,e^{in\theta/2}}{2i\sin\frac{\theta}{2}\,e^{i\theta/2}} = \frac{\sin\frac{n\theta}{2}}{\sin\frac{\theta}{2}}\left(\cos\tfrac{(n - 1)\theta}{2} + i\sin\tfrac{(n - 1)\theta}{2}\right).$$
($\sin\frac{\theta}{2} \neq 0$ because $\theta$ is not a multiple of $2\pi$.) The factor $\frac{\sin(n\theta/2)}{\sin(\theta/2)}$ is real, so equating real parts,
$$C = \frac{\sin\frac{n\theta}{2}\cos\frac{(n - 1)\theta}{2}}{\sin\frac{\theta}{2}}. \qquad\blacksquare$$

**(b)** Take $n = 6$ and $\theta = \frac{\pi}{6}$: $\frac{n\theta}{2} = \frac{\pi}{2}$, $\frac{(n - 1)\theta}{2} = \frac{5\pi}{12}$ and $\frac{\theta}{2} = \frac{\pi}{12}$. So
$$\sum_{k=0}^{5}\cos\frac{k\pi}{6} = \frac{1 \times \cos\frac{5\pi}{12}}{\sin\frac{\pi}{12}} = 1,$$
since $\cos\frac{5\pi}{12} = \sin\left(\frac{\pi}{2} - \frac{5\pi}{12}\right) = \sin\frac{\pi}{12}$.

**Check:** $1 + \frac{\sqrt3}{2} + \frac12 + 0 - \frac12 - \frac{\sqrt3}{2} = 1$.
:::

::: stretch | An infinite series
Let $0 < r < 1$ and let $\theta$ be real.
(a) By considering $\sum_{k=0}^{\infty}\left(re^{i\theta}\right)^k$, show that
$$\sum_{k=0}^{\infty}r^k\cos k\theta = \frac{1 - r\cos\theta}{1 - 2r\cos\theta + r^2} \quad\text{and}\quad \sum_{k=1}^{\infty}r^k\sin k\theta = \frac{r\sin\theta}{1 - 2r\cos\theta + r^2}.$$
(b) Deduce that $\sum_{k=1}^{\infty}\frac{\cos k\theta}{2^k} = \frac{2\cos\theta - 1}{5 - 4\cos\theta}$, and find the value of $\sum_{k=1}^{\infty}\frac{\cos(k\pi/3)}{2^k}$.
(c) Explain why the denominator $1 - 2r\cos\theta + r^2$ is never zero for $0 < r < 1$, using a geometric interpretation.
--- solution
**(a)** Let $w = re^{i\theta}$. By De Moivre, $w^k = r^ke^{ik\theta} = r^k(\cos k\theta + i\sin k\theta)$, and $|w| = r < 1$, so the geometric series converges (its partial sums are $\frac{1 - w^n}{1 - w}$ and $|w^n| = r^n \to 0$):
$$\sum_{k=0}^{\infty}r^k(\cos k\theta + i\sin k\theta) = \frac{1}{1 - re^{i\theta}}.$$
Make the denominator real by multiplying top and bottom by its conjugate $1 - re^{-i\theta}$:
$$\frac{1 - re^{-i\theta}}{(1 - re^{i\theta})(1 - re^{-i\theta})} = \frac{1 - r\cos\theta + ir\sin\theta}{1 - r(e^{i\theta} + e^{-i\theta}) + r^2} = \frac{1 - r\cos\theta + ir\sin\theta}{1 - 2r\cos\theta + r^2}.$$
Equating real parts gives the cosine series, and equating imaginary parts gives the sine series (whose $k = 0$ term is $\sin 0 = 0$, so it may start at $k = 1$).

**(b)** Put $r = \frac12$: $\sum_{k=0}^{\infty}\frac{\cos k\theta}{2^k} = \frac{1 - \frac12\cos\theta}{\frac54 - \cos\theta} = \frac{4 - 2\cos\theta}{5 - 4\cos\theta}$. Subtract the $k = 0$ term, 1:
$$\sum_{k=1}^{\infty}\frac{\cos k\theta}{2^k} = \frac{4 - 2\cos\theta - (5 - 4\cos\theta)}{5 - 4\cos\theta} = \frac{2\cos\theta - 1}{5 - 4\cos\theta}.$$
At $\theta = \frac{\pi}{3}$, $2\cos\theta - 1 = 0$, so the sum is $0$. (Check the first terms: $\frac14 - \frac18 - \frac18 - \frac{1}{32} + \frac{1}{64} + \frac{1}{64} + \cdots$; the pattern repeats every six terms with ratio $\frac{1}{64}$, and the first six terms sum to $\frac{32 - 16 - 16 - 4 + 2 + 2}{128} = 0$.)

**(c)** $1 - 2r\cos\theta + r^2 = |1 - re^{i\theta}|^2$, the squared distance between the point $1$ and the point $re^{i\theta}$. Since $|re^{i\theta}| = r < 1$, the point $re^{i\theta}$ lies strictly inside the unit circle and cannot coincide with $1$, which is on it. So the distance is positive and the denominator is never zero. (Algebraically: $1 - 2r\cos\theta + r^2 \geq 1 - 2r + r^2 = (1 - r)^2 > 0$.)
:::

# Common mistakes
- **Forgetting to raise the modulus to the power.** $(2e^{i\theta})^5 = 32e^{5i\theta}$, not $2e^{5i\theta}$.
- **Not reducing the argument.** $\frac{10\pi}{3}$ is not a principal argument; subtract $4\pi$ to get $-\frac{2\pi}{3}$.
- **Treating $\cos\theta - i\sin\theta$ as $e^{i\theta}$.** It is $e^{-i\theta}$, so $(\cos\theta - i\sin\theta)^n = \cos n\theta - i\sin n\theta$.
- **Incomplete induction.** Missing base case, hypothesis not stated, hypothesis not used, or no concluding sentence.
- **Applying the theorem to fractional powers** as if it gave a unique answer. It gives one root among several; see the roots lesson.
- **Losing $i$ factors in binomial expansions.** $(is)^2 = -s^2$, $(is)^3 = -is^3$, $(is)^4 = s^4$. Write the powers of $i$ out.
- **Equating the wrong parts.** $\cos n\theta$ comes from the real part of $(c + is)^n$, $\sin n\theta$ from the imaginary part.
- **Dropping the condition in a series formula.** The geometric series step needs $e^{i\theta} \neq 1$; say so.
- **Forgetting the $k = 0$ term** when the sum in the question starts at $k = 1$ (or the other way round). The $k = 0$ term of a cosine series is 1; of a sine series it is 0.
- **Saying "$z^n$ is real when $n\theta = 2m\pi$".** That is "real and positive"; real includes negative, so the condition is $n\theta = m\pi$.

# Exam technique
- For any power, write the number in exponential form first; it makes every later line shorter.
- Learn the induction proof as a set piece, with each justification in words. It is standard bookwork and should be full marks.
- When the question says "use De Moivre's theorem", write "by De Moivre's theorem" at the step where you use it.
- In multiple angle questions, set $c = \cos\theta$ and $s = \sin\theta$ to keep the binomial expansion legible, and write out each power of $is$.
- In series questions, write $C + iS$ as a sum of powers of $e^{i\theta}$ explicitly before summing; then look for the half-angle factorisation or multiply by the conjugate.
- Spot-check identities numerically on your calculator at a random angle such as $\theta = 0.37$ when time allows.
- Keep answers exact (surds, $\pi$) unless decimals are requested, and give arguments in radians.

# Board notes
- **Common content.** The Department for Education subject content statement B8 requires all three boards to cover De Moivre's theorem and its use for multiple angle formulae and sums of series; it is A-level content, not AS, for AQA 7367, Pearson Edexcel 9FM0 and OCR H245.
- **Proof by induction.** All three boards include proof by induction in the A-level pure core, and proving De Moivre's theorem for positive integers by induction is a standard question type: the Pearson Core Pure Book 2 textbook sets it as a model proof. Treat it as essential bookwork whichever board you sit.
- **AQA 7367:** statement B8 reads "Understand de Moivre's theorem and use it to find multiple angle formulae and sums of series", alongside the exponential form (B9) and $n$th roots (B10).
- **Pearson Edexcel 9FM0:** Core Pure covers De Moivre's theorem, its proof by induction, multiple angles, powers of $\sin$ and $\cos$, and sums of series using the $C + iS$ method, with exponential form.
- **OCR A H245:** the pure core covers De Moivre's theorem with multiple angle formulae and sums of series, as required by the subject content, with exponential form and $n$th roots.
- **STEP:** series summed by $C + iS$, often with binomial coefficients or infinite geometric series as in the stretch problem, and identities derived from $z^n + z^{-n} = 2\cos n\theta$, appear regularly in STEP 2 and 3.

# Connections
- **Modulus-argument and exponential form (previous lesson):** De Moivre's theorem is the product rule applied $n$ times; the half-angle factorisation from that lesson is what simplifies the series.
- **Proof by induction:** the proof here is a model of an induction on a statement with a parameter $\theta$.
- **Roots of unity and $n$th roots (next lesson):** solving $z^n = 1$ means finding $\theta$ with $n\theta$ a multiple of $2\pi$, and the warning about fractional powers becomes a method that finds all $n$ roots.
- **Complex numbers and trigonometric identities:** $z^n + z^{-n} = 2\cos n\theta$ turns powers like $\cos^5\theta$ into sums of $\cos k\theta$, and binomial expansions of $(c + is)^n$ give $\cos n\theta$ in powers of $\cos\theta$.
- **Series:** the method of differences and the geometric series formula from A-level Mathematics both reappear here in complex form.
- **Further calculus:** integrals such as $\int\cos^4\theta\,d\theta$ become easy once powers are rewritten as multiple angles.
- **Computer science:** the fast Fourier transform uses powers of $e^{-2\pi i/N}$, and the identity $\sum_{k=0}^{N-1}e^{2\pi ijk/N} = 0$ for $N \nmid j$ is the $C + iS$ sum with $n\theta$ a multiple of $2\pi$.

# Summary
- De Moivre's theorem: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for every integer $n$; equivalently $\left(re^{i\theta}\right)^n = r^ne^{in\theta}$.
- Proved by induction for positive $n$ (base case, hypothesis, multiply by one factor, compound angle formulae, conclusion); $n = 0$ is immediate; negative $n$ via the reciprocal.
- Do not use it for fractional powers as if they were single-valued.
- Powers: convert, apply, reduce the argument by multiples of $2\pi$, convert back.
- $z^n$ is real iff $n\arg z$ is a multiple of $\pi$; positive real iff a multiple of $2\pi$; purely imaginary iff an odd multiple of $\frac{\pi}{2}$.
- For $z = e^{i\theta}$: $z^n + z^{-n} = 2\cos n\theta$ and $z^n - z^{-n} = 2i\sin n\theta$.
- Multiple angles: expand $(\cos\theta + i\sin\theta)^n$ binomially and equate parts; $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$, $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$.
- Series: form $C + iS$, write terms as powers of $e^{i\theta}$, sum the geometric or binomial series, simplify with half-angle factorisations or a conjugate, and take real or imaginary parts.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statement B8 (De Moivre's theorem, multiple angles and sums of series) and B9 (exponential form).
- AQA, A-level Further Mathematics specification 7367, compulsory content, section B (complex numbers), statements B8 and B9 as listed on the AQA specification page.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0: Core Pure Mathematics, complex numbers (De Moivre's theorem, its proof by induction, and applications).
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme (University of Cambridge), *Complex numbers* topic notes, the sections on De Moivre's theorem and summing series.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers: De Moivre's theorem and its applications.
- HELM (Helping Engineers Learn Mathematics), Workbook 10: Complex Numbers, section 10.3 (De Moivre's theorem), Loughborough University.
- Tristan Needham, *Visual Complex Analysis*, Chapter 1, for the geometric picture of powers and of sums of unit vectors.

# Retrieval
Q: State De Moivre's theorem.
A: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for every integer $n$; equivalently $(re^{i\theta})^n = r^ne^{in\theta}$.
Q: What are the base case and the key identity in the induction proof?
A: Base case $n = 1$; the step uses the compound angle formulae for $\cos(k\theta + \theta)$ and $\sin(k\theta + \theta)$.
Q: How is the theorem extended to negative integers?
A: $(\cos\theta + i\sin\theta)^{-m} = \frac{1}{\cos m\theta + i\sin m\theta} = \cos m\theta - i\sin m\theta = \cos(-m\theta) + i\sin(-m\theta)$.
Q: Why must you not apply the theorem naively to fractional powers?
A: Arguments are defined only up to $2\pi$, so different arguments give different results (for example $1^{1/2}$ comes out as $1$ or $-1$); fractional powers are many-valued.
Q: What is $(\cos\theta - i\sin\theta)^n$?
A: $\cos n\theta - i\sin n\theta$.
Q: When is $z^n$ real and positive?
A: When $n\arg z$ is a multiple of $2\pi$.
Q: If $z = e^{i\theta}$, what are $z^n + z^{-n}$ and $z^n - z^{-n}$?
A: $2\cos n\theta$ and $2i\sin n\theta$.
Q: Express $\cos 3\theta$ in powers of $\cos\theta$, and $\sin 3\theta$ in powers of $\sin\theta$.
A: $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$; $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$.
Q: In the $C + iS$ method for $\sum_{k=0}^{n-1}\cos k\theta$, what is the common ratio?
A: $e^{i\theta}$.
Q: What is $\sum_{k=0}^{n}\binom{n}{k}e^{ik\theta}$?
A: $(1 + e^{i\theta})^n = 2^n\cos^n\frac{\theta}{2}e^{in\theta/2}$.
Q: What is $(1 + i)^{20}$?
A: $(\sqrt2)^{20}e^{5\pi i} = -1024$.

# Questions
::: q mcq d1 id=dm-01 sec=1 kind=detail
Abraham de Moivre did most of his mathematical work in which city, where he was a friend of Isaac Newton?
- [ ] Paris
- [x] London
- [ ] Basel
- [ ] Berlin
- [ ] Cambridge
--- explanation
De Moivre, born in France in 1667, moved to London as a young Protestant refugee and spent the rest of his life there, tutoring and writing on probability. Basel and Berlin are associated with Euler, who later gave the modern exponential form of the theorem. Newton worked in Cambridge before moving to London, but de Moivre never held a Cambridge post.
:::

::: q numeric d1 id=dm-02 sec=2 answer=125 tol=0
Find $|(1 + 2i)^6|$.
--- explanation
By De Moivre's theorem the modulus of a power is the power of the modulus: $|1 + 2i| = \sqrt5$, so $|(1 + 2i)^6| = (\sqrt5)^6 = 125$.
:::

::: q mcq d1 id=dm-03 sec=2
$z = re^{i\theta}$ with $r > 0$ and $n$ a positive integer. Which statement is correct?
- [ ] $z^n = re^{in\theta}$
- [ ] $z^n = r^ne^{i\theta^n}$
- [x] $z^n = r^ne^{in\theta}$, though $n\theta$ may need reducing by a multiple of $2\pi$ to be the principal argument
- [ ] $z^n = nr\,e^{in\theta}$
- [ ] $\arg(z^n) = n\arg z$ exactly, for principal arguments
--- explanation
The modulus is raised to the power $n$ and the argument is multiplied by $n$. The first option forgets to raise the modulus; the second raises the angle to a power; the fourth multiplies the modulus by $n$. The last is false in general: for $z = -1 + \sqrt3 i$ and $n = 5$, $5 \times \frac{2\pi}{3} = \frac{10\pi}{3}$, but the principal argument is $-\frac{2\pi}{3}$.
:::

::: q mcq d1 id=dm-04 sec=3 kind=detail
In the proof of De Moivre's theorem by induction for positive integers, which facts are used in the inductive step?
- [ ] The binomial theorem and $i^2 = -1$
- [x] The inductive hypothesis, $i^2 = -1$ and the compound angle formulae
- [ ] The double angle formulae only
- [ ] Euler's formula and the laws of indices
- [ ] The formula for a geometric series
--- explanation
The step writes $(\cos\theta + i\sin\theta)^{k + 1}$ as $(\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta)$ using the hypothesis, expands using $i^2 = -1$, and recognises $\cos(k + 1)\theta$ and $\sin(k + 1)\theta$ by the compound angle formulae. Using Euler's formula and the laws of indices would assume the result. The binomial theorem is used later, for multiple angles.
:::

::: q mcq d2 id=dm-05 sec=3 kind=detail
Which step extends De Moivre's theorem from positive integers to negative integers $n = -m$?
- [ ] Replacing $\theta$ by $-\theta$ in the base case
- [ ] Starting the induction at $n = -1$ and going downwards without further work
- [x] Writing $(\cos\theta + i\sin\theta)^{-m} = \frac{1}{\cos m\theta + i\sin m\theta}$ and multiplying top and bottom by $\cos m\theta - i\sin m\theta$
- [ ] Using $\cos(-\theta) = -\cos\theta$
- [ ] Noting that negative powers are not defined for complex numbers
--- explanation
The reciprocal of $\cos m\theta + i\sin m\theta$ is $\cos m\theta - i\sin m\theta$, because their product is $\cos^2 m\theta + \sin^2 m\theta = 1$; that equals $\cos(-m\theta) + i\sin(-m\theta)$. Note that $\cos(-\theta) = \cos\theta$, not $-\cos\theta$. Negative powers of non-zero complex numbers are perfectly well defined.
:::

::: q mcq d2 id=dm-06 sec=3
A student argues: "$1 = e^{2\pi i}$, so $1^{1/2} = \left(e^{2\pi i}\right)^{1/2} = e^{\pi i} = -1$." What is the correct diagnosis?
- [ ] The argument is correct, so $1^{1/2} = -1$ and never $1$
- [ ] $e^{2\pi i}$ is not equal to 1
- [x] De Moivre's theorem is being applied to a fractional power; since arguments are defined only up to $2\pi$, this produces one of several square roots, not a unique value
- [ ] The error is that $e^{\pi i} = 1$
- [ ] The theorem fails because the modulus is 1
--- explanation
$e^{2\pi i} = 1$ is true, and $-1$ is indeed a square root of 1, but so is $1$ (from $e^{0} = 1$). Fractional powers are many-valued, so the "rule" picks out a root depending on which argument you started from. The theorem is safe only for integer powers. $e^{\pi i} = -1$, not 1.
:::

::: q numeric d1 id=dm-07 sec=4 answer=8 tol=0
$(1 - i)^7 = a + bi$. Find $a$.
--- explanation
$1 - i = \sqrt2 e^{-\frac{\pi}{4}i}$, so $(1 - i)^7 = (\sqrt2)^7e^{-\frac{7\pi}{4}i} = 8\sqrt2 e^{\frac{\pi}{4}i} = 8 + 8i$. So $a = 8$.
:::

::: q numeric d2 id=dm-08 sec=4 answer=-512 tol=0
Evaluate $(1 + \sqrt3 i)^9$.
--- explanation
$1 + \sqrt3 i = 2e^{\frac{\pi}{3}i}$, so the ninth power is $2^9e^{3\pi i} = 512e^{\pi i} = -512$.
:::

::: q numeric d2 id=dm-09 sec=4 answer=3 tol=0
Find the smallest positive integer $n$ for which $(-\sqrt3 + i)^n$ is purely imaginary.
--- explanation
$-\sqrt3 + i = 2e^{\frac{5\pi}{6}i}$. The power is purely imaginary when $\frac{5n\pi}{6}$ is an odd multiple of $\frac{\pi}{2}$, that is, $\frac{5n}{3}$ is an odd integer. The smallest positive $n$ is 3: $(-\sqrt3 + i)^3 = 8e^{\frac{5\pi}{2}i} = 8i$. For $n = 1$ and $n = 2$, $\frac{5n}{3}$ is not an integer.
:::

::: q mcq d2 id=dm-10 sec=4
Simplify $(\cos 3\theta + i\sin 3\theta)^2(\cos\theta - i\sin\theta)^3$.
- [ ] $\cos 9\theta + i\sin 9\theta$
- [x] $\cos 3\theta + i\sin 3\theta$
- [ ] $\cos 3\theta - i\sin 3\theta$
- [ ] $\cos 6\theta - i\sin 3\theta$
- [ ] $\cos 18\theta + i\sin 18\theta$
--- explanation
In exponential form the expression is $e^{6i\theta} \times e^{-3i\theta} = e^{3i\theta}$. The first option treats $\cos\theta - i\sin\theta$ as $e^{i\theta}$. The last multiplies the exponents instead of adding them. The fourth mixes real and imaginary parts from different brackets.
:::

::: q mcq d1 id=dm-11 sec=4 kind=detail
What is $(\cos\theta - i\sin\theta)^5$?
- [ ] $\cos 5\theta + i\sin 5\theta$
- [x] $\cos 5\theta - i\sin 5\theta$
- [ ] $-\cos 5\theta - i\sin 5\theta$
- [ ] $\cos^5\theta - i\sin^5\theta$
- [ ] $\cos 5\theta - 5i\sin\theta$
--- explanation
$\cos\theta - i\sin\theta = \cos(-\theta) + i\sin(-\theta)$, so the fifth power is $\cos(-5\theta) + i\sin(-5\theta) = \cos 5\theta - i\sin 5\theta$. Raising the separate parts to the fifth power is the classic error: $(a + b)^5 \neq a^5 + b^5$.
:::

::: q mcq d1 id=dm-12 sec=5 kind=detail
For $z = \cos\theta + i\sin\theta$, what is $z^n - \frac{1}{z^n}$?
- [ ] $2\cos n\theta$
- [ ] $2\sin n\theta$
- [x] $2i\sin n\theta$
- [ ] $-2i\sin n\theta$
- [ ] $0$
--- explanation
$z^n = \cos n\theta + i\sin n\theta$ and $z^{-n} = \cos n\theta - i\sin n\theta$; subtracting leaves $2i\sin n\theta$. The sum, not the difference, is $2\cos n\theta$. Forgetting the $i$ is the commonest slip.
:::

::: q numeric d2 id=dm-13 sec=5 answer=1 tol=0
$|z| = 1$ and $z + \frac1z = 1$. Find $z^5 + \frac{1}{z^5}$.
--- explanation
$2\cos\theta = 1$, so $\theta = \pm\frac{\pi}{3}$, and $z^5 + z^{-5} = 2\cos\left(\pm\frac{5\pi}{3}\right) = 2 \times \frac12 = 1$. Check algebraically: $z^2 + z^{-2} = 1 - 2 = -1$, $z^3 + z^{-3} = (z + z^{-1})^3 - 3(z + z^{-1}) = 1 - 3 = -2$, and $z^5 + z^{-5} = (z^2 + z^{-2})(z^3 + z^{-3}) - (z + z^{-1}) = 2 - 1 = 1$.
:::

::: q mcq d2 id=dm-14 sec=5
By equating real parts in $(\cos\theta + i\sin\theta)^3 = \cos 3\theta + i\sin 3\theta$ and using $\sin^2\theta = 1 - \cos^2\theta$, which formula is obtained?
- [ ] $\cos 3\theta = 3\cos\theta - 4\cos^3\theta$
- [x] $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$
- [ ] $\cos 3\theta = \cos^3\theta - 3\cos\theta$
- [ ] $\cos 3\theta = 4\cos^3\theta + 3\cos\theta$
- [ ] $\cos 3\theta = 3\cos^2\theta - 1$
--- explanation
The real part of $(c + is)^3$ is $c^3 - 3cs^2 = c^3 - 3c(1 - c^2) = 4c^3 - 3c$. The first option has the signs of the sine formula $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$. Check at $\theta = 0$, where $\cos 3\theta = 1$: the five options give $-1$, $1$, $-2$, $7$ and $2$, so only the correct option survives.
:::

::: q numeric d2 id=dm-15 sec=5 kind=detail answer=-4 tol=0
$\sin 3\theta = a\sin\theta + b\sin^3\theta$ for all $\theta$. Find $b$.
--- explanation
The imaginary part of $(c + is)^3$ is $3c^2s - s^3 = 3(1 - s^2)s - s^3 = 3s - 4s^3$. So $a = 3$ and $b = -4$.
:::

::: q mcq d1 id=dm-16 sec=6
To find a closed form for $C = \sum_{k=0}^{n-1}\cos k\theta$ by the $C + iS$ method, what kind of series is $C + iS$?
- [ ] An arithmetic series with common difference $i\theta$
- [x] A geometric series with first term 1 and common ratio $e^{i\theta}$
- [ ] A geometric series with common ratio $\cos\theta$
- [ ] A binomial expansion of $(1 + e^{i\theta})^n$
- [ ] A telescoping series of the form $f(k + 1) - f(k)$
--- explanation
$\cos k\theta + i\sin k\theta = e^{ik\theta} = (e^{i\theta})^k$ by De Moivre, so the terms are powers of $e^{i\theta}$. The real series alone is not geometric: $\frac{\cos 2\theta}{\cos\theta} \neq \frac{\cos\theta}{1}$ in general. The binomial expansion appears when the terms carry binomial coefficients.
:::

::: q numeric d2 id=dm-17 sec=6 answer=-4.5 tol=0.001
Find the value of $\sum_{k=0}^{4}\binom{4}{k}\cos\frac{k\pi}{3}$.
--- explanation
The sum is the real part of $(1 + e^{i\pi/3})^4 = \left(2\cos\frac{\pi}{6}\right)^4e^{\frac{2\pi}{3}i} = 9e^{\frac{2\pi}{3}i}$, so it is $9\cos\frac{2\pi}{3} = -4.5$. Directly: $1 + 4 \times \frac12 + 6 \times \left(-\frac12\right) + 4 \times (-1) + 1 \times \left(-\frac12\right) = -4.5$.
:::

::: q mcq d2 id=dm-18 sec=6 kind=detail
The formula $\sum_{k=0}^{n-1}e^{ik\theta} = \frac{e^{in\theta} - 1}{e^{i\theta} - 1}$ is not valid for which values of $\theta$?
- [ ] $\theta = \pi$
- [ ] $\theta = \frac{\pi}{2}$
- [x] $\theta$ a multiple of $2\pi$, where every term is 1 and the sum is $n$
- [ ] $\theta$ a multiple of $\frac{2\pi}{n}$, where the sum is $n$
- [ ] It is valid for all real $\theta$
--- explanation
The geometric series formula needs the ratio $e^{i\theta} \neq 1$, which fails exactly when $\theta = 2m\pi$; then the sum is $1 + 1 + \cdots + 1 = n$. At values such as $\theta = \frac{2\pi}{n}$, where $n\theta$ is a multiple of $2\pi$ but $\theta$ is not, the formula is valid and gives 0, not $n$. At $\theta = \pi$ the ratio is $-1$, which is allowed.
:::

::: q mcq d2 id=dm-19 sec=6 kind=detail
When simplifying $\frac{e^{in\theta} - 1}{e^{i\theta} - 1}$, which factor is taken out of the numerator so that what remains is $2i\sin\frac{n\theta}{2}$?
- [ ] $e^{in\theta}$
- [x] $e^{in\theta/2}$
- [ ] $e^{i\theta/2}$
- [ ] $e^{-in\theta}$
- [ ] $2i$
--- explanation
$e^{in\theta} - 1 = e^{in\theta/2}\left(e^{in\theta/2} - e^{-in\theta/2}\right) = e^{in\theta/2} \cdot 2i\sin\frac{n\theta}{2}$: take out the exponential with the average of the two exponents, $0$ and $n\theta$. The factor $e^{i\theta/2}$ comes out of the denominator, not the numerator.
:::

::: q mcq d2 id=dm-20 sec=7
A student's induction proof of De Moivre's theorem shows the base case and the algebra of the inductive step perfectly, but ends with the line "$= \cos(k + 1)\theta + i\sin(k + 1)\theta$". What is the most likely loss of marks?
- [ ] None: the algebra is the proof
- [ ] The base case should have been $n = 0$
- [x] The final mark, because there is no concluding statement linking the base case and the step to "true for all positive integers $n$"
- [ ] The method mark for the step, because the compound angle formulae should be quoted in degrees
- [ ] The whole question, because induction cannot prove statements involving $\theta$
--- explanation
Mark schemes for induction reserve a final mark for a conclusion such as "true for $n = 1$, and true for $n = k$ implies true for $n = k + 1$, so true for all $n \in \mathbb{Z}^+$ by induction". Starting at $n = 1$ is correct for "positive integers"; angles are in radians; and induction on $n$ works for every fixed $\theta$.
:::

::: q written d2 id=dm-21 sec=3 marks=6
Prove by induction that, for all positive integers $n$, $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.
--- markscheme
- B1 Base case: for $n = 1$ both sides equal $\cos\theta + i\sin\theta$.
- M1 Assumes true for $n = k$ and writes $(\cos\theta + i\sin\theta)^{k + 1} = (\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta)$.
- M1 Expands correctly using $i^2 = -1$.
- A1 Real part $\cos k\theta\cos\theta - \sin k\theta\sin\theta$ and imaginary part $\sin k\theta\cos\theta + \cos k\theta\sin\theta$.
- A1 Uses compound angle formulae to obtain $\cos(k + 1)\theta + i\sin(k + 1)\theta$.
- A1 Complete conclusion: true for $n = 1$, true for $n = k$ implies true for $n = k + 1$, hence true for all positive integers $n$.
--- model
Let $P(n)$ be the statement. When $n = 1$, the left side is $\cos\theta + i\sin\theta$ and the right side is $\cos\theta + i\sin\theta$, so $P(1)$ is true. Assume $P(k)$ is true for some positive integer $k$. Then $(\cos\theta + i\sin\theta)^{k + 1} = (\cos\theta + i\sin\theta)^k(\cos\theta + i\sin\theta) = (\cos k\theta + i\sin k\theta)(\cos\theta + i\sin\theta) = (\cos k\theta\cos\theta - \sin k\theta\sin\theta) + i(\sin k\theta\cos\theta + \cos k\theta\sin\theta) = \cos(k\theta + \theta) + i\sin(k\theta + \theta) = \cos(k + 1)\theta + i\sin(k + 1)\theta$, so $P(k + 1)$ is true. Since $P(1)$ is true and $P(k) \Rightarrow P(k + 1)$, by mathematical induction $P(n)$ is true for all positive integers $n$.
--- explanation
The compound angle formulae used are $\cos(A + B) = \cos A\cos B - \sin A\sin B$ and $\sin(A + B) = \sin A\cos B + \cos A\sin B$ with $A = k\theta$ and $B = \theta$.
:::

::: q written d2 id=dm-22 sec=4 marks=6
$z = 1 - \sqrt3 i$.
(a) Write $z$ in the form $r(\cos\theta + i\sin\theta)$, where $r > 0$ and $-\pi < \theta \leq \pi$.
(b) Use De Moivre's theorem to find $z^7$ in the form $a + bi$, where $a$ and $b$ are exact.
(c) Find the smallest positive integer $n$ for which $z^n$ is real and positive.
--- markscheme
- B1 $r = 2$.
- B1 $\theta = -\frac{\pi}{3}$.
- M1 $z^7 = 2^7\left(\cos\left(-\frac{7\pi}{3}\right) + i\sin\left(-\frac{7\pi}{3}\right)\right)$.
- M1 Reduces $-\frac{7\pi}{3}$ to $-\frac{\pi}{3}$ (or evaluates the trigonometric values correctly).
- A1 $z^7 = 64 - 64\sqrt3 i$.
- B1 $n = 6$, since $-\frac{n\pi}{3}$ must be a multiple of $2\pi$.
--- model
(a) $r = \sqrt{1 + 3} = 2$; the point is in the fourth quadrant with acute angle $\tan^{-1}\sqrt3 = \frac{\pi}{3}$, so $z = 2\left(\cos\left(-\frac{\pi}{3}\right) + i\sin\left(-\frac{\pi}{3}\right)\right)$. (b) By De Moivre's theorem, $z^7 = 128\left(\cos\left(-\frac{7\pi}{3}\right) + i\sin\left(-\frac{7\pi}{3}\right)\right)$. Since $-\frac{7\pi}{3} + 2\pi = -\frac{\pi}{3}$, $z^7 = 128\left(\frac12 - \frac{\sqrt3}{2}i\right) = 64 - 64\sqrt3 i$. (c) $z^n = 2^n\left(\cos\left(-\frac{n\pi}{3}\right) + i\sin\left(-\frac{n\pi}{3}\right)\right)$ is real and positive when $\frac{n\pi}{3}$ is a multiple of $2\pi$, that is, when $n$ is a multiple of 6. The smallest is $n = 6$, giving $z^6 = 64$.
--- explanation
Note $z^7 = z^6 \times z = 64z$, which confirms (b) instantly once (c) is known.
:::

::: q written d3 id=dm-23 sec=6 marks=7
Let $C = \sum_{k=0}^{n}\binom{n}{k}\cos k\theta$ and $S = \sum_{k=0}^{n}\binom{n}{k}\sin k\theta$, where $n$ is a positive integer and $-\pi < \theta < \pi$.
(a) Show that $C + iS = \left(1 + e^{i\theta}\right)^n$.
(b) Show that $1 + e^{i\theta} = 2\cos\frac{\theta}{2}\,e^{i\theta/2}$.
(c) Hence show that $S = 2^n\cos^n\frac{\theta}{2}\sin\frac{n\theta}{2}$.
--- markscheme
- M1 Uses De Moivre to write $\cos k\theta + i\sin k\theta = (e^{i\theta})^k$, so $C + iS = \sum\binom{n}{k}(e^{i\theta})^k$.
- A1 Recognises the binomial expansion of $(1 + e^{i\theta})^n$.
- M1 Takes out $e^{i\theta/2}$: $1 + e^{i\theta} = e^{i\theta/2}(e^{-i\theta/2} + e^{i\theta/2})$.
- A1 Uses $e^{i\phi} + e^{-i\phi} = 2\cos\phi$ to obtain $2\cos\frac{\theta}{2}e^{i\theta/2}$.
- M1 Applies De Moivre: $(1 + e^{i\theta})^n = 2^n\cos^n\frac{\theta}{2}\,e^{in\theta/2}$.
- M1 Writes $e^{in\theta/2} = \cos\frac{n\theta}{2} + i\sin\frac{n\theta}{2}$ and equates imaginary parts.
- A1 $S = 2^n\cos^n\frac{\theta}{2}\sin\frac{n\theta}{2}$, with the factor $2^n\cos^n\frac{\theta}{2}$ noted as real.
--- model
(a) $C + iS = \sum_{k=0}^{n}\binom{n}{k}(\cos k\theta + i\sin k\theta) = \sum_{k=0}^{n}\binom{n}{k}(e^{i\theta})^k \cdot 1^{n - k}$ by De Moivre's theorem, which is the binomial expansion of $(1 + e^{i\theta})^n$. (b) $1 + e^{i\theta} = e^{i\theta/2}\left(e^{-i\theta/2} + e^{i\theta/2}\right) = e^{i\theta/2} \cdot 2\cos\frac{\theta}{2}$. (c) By (a), (b) and De Moivre's theorem, $C + iS = 2^n\cos^n\frac{\theta}{2}\,e^{in\theta/2} = 2^n\cos^n\frac{\theta}{2}\left(\cos\frac{n\theta}{2} + i\sin\frac{n\theta}{2}\right)$. Since $2^n\cos^n\frac{\theta}{2}$ is real, equating imaginary parts gives $S = 2^n\cos^n\frac{\theta}{2}\sin\frac{n\theta}{2}$.
--- explanation
Check with $n = 2$, $\theta = \frac{\pi}{2}$: directly $S = 0 + 2\sin\frac{\pi}{2} + \sin\pi = 2$; the formula gives $4\cos^2\frac{\pi}{4}\sin\frac{\pi}{2} = 4 \times \frac12 \times 1 = 2$.
:::

::: q written d3 id=dm-24 sec=5 marks=5
Use De Moivre's theorem to show that $\cos 4\theta = 8\cos^4\theta - 8\cos^2\theta + 1$.
--- markscheme
- M1 Writes $\cos 4\theta + i\sin 4\theta = (c + is)^4$ with $c = \cos\theta$, $s = \sin\theta$.
- M1 Binomial expansion with correct coefficients 1, 4, 6, 4, 1 and powers of $i$.
- A1 Real part $c^4 - 6c^2s^2 + s^4$, equated to $\cos 4\theta$.
- M1 Substitutes $s^2 = 1 - c^2$.
- A1 Simplifies to $8c^4 - 8c^2 + 1$.
--- model
By De Moivre's theorem, $\cos 4\theta + i\sin 4\theta = (c + is)^4 = c^4 + 4c^3(is) + 6c^2(is)^2 + 4c(is)^3 + (is)^4 = (c^4 - 6c^2s^2 + s^4) + i(4c^3s - 4cs^3)$. Equating real parts, $\cos 4\theta = c^4 - 6c^2s^2 + s^4$. With $s^2 = 1 - c^2$: $\cos 4\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 = 8c^4 - 8c^2 + 1$.
--- explanation
Check at $\theta = \frac{\pi}{4}$: $\cos\pi = -1$, and $8 \times \frac14 - 8 \times \frac12 + 1 = 2 - 4 + 1 = -1$.
:::
