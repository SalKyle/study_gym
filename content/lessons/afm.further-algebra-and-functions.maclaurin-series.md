---
id: afm.further-algebra-and-functions.maclaurin-series
title: Maclaurin series
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Derive the Maclaurin series of a function from its derivatives at $0$, and write down the general term when the pattern allows.
- Recognise and use the standard series for $e^x$, $\ln(1+x)$, $\sin x$, $\cos x$ and $(1+x)^n$, and state the range of $x$ for which each is valid.
- Build the series of compound functions by substitution, multiplication, composition and by differentiating or integrating a known series, and work out the range of validity of the result.
- Find series by repeated differentiation when no standard series applies, including the trick of differentiating a relation such as $y' = 1 + y^2$ instead of $y$ itself.
- Evaluate limits of the form $\frac{0}{0}$ using series, and compare the method with l'Hôpital's rule.
- Use truncated series to approximate values and integrals, and judge how accurate the approximation is.
- Set out solutions the way mark schemes reward, especially "show that", "hence" and "state the values of $x$ for which the expansion is valid".

# Prerequisites
- Differentiation of $e^{kx}$, $\ln(ax+b)$, $\sin kx$, $\cos kx$ and $\tan x$, with the chain, product and quotient rules (A-level Mathematics).
- The binomial expansion of $(1+x)^n$ for rational $n$, with its condition $|x| < 1$ (A-level Mathematics).
- Factorial notation and $\sum$ notation.
- Odd and even functions, and the idea of a limit.
- Helpful but not essential: the lesson *Summation of series and method of differences*.

# Why Maclaurin series matter
Your calculator gives $\sin 0.2 = 0.198669\ldots$ instantly. It does not store a table of sines, and it cannot draw a triangle. What it can do, very fast, is add, subtract, multiply and divide. So the question is: how do you turn $\sin$, $e^x$ or $\ln$ into arithmetic? The answer is to replace the function by a polynomial that behaves almost exactly like it near a chosen point. For $\sin x$ near $0$ that polynomial begins
$$\sin x \approx x - \frac{x^3}{6},$$
and at $x = 0.2$ this gives $0.2 - \frac{0.008}{6} = 0.198667$, correct to five decimal places, from two operations you could do in your head.

A **Maclaurin series** is the infinite version of this idea: it writes a function as a "polynomial that never stops",
$$f(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots,$$
with each coefficient chosen so that the series matches the function and all its derivatives at $x = 0$. The series is named after Colin Maclaurin, an eighteenth-century Scottish mathematician who used it extensively, although it is the special case at $0$ of the more general series published by Brook Taylor in 1715.

Series are one of the great unifying tools of mathematics. They explain why $\frac{\sin x}{x} \to 1$ as $x \to 0$, they let you integrate functions such as $e^{-x^2}$ that have no elementary antiderivative, and in the complex numbers lesson they are the reason Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ is true. At university, in Computer Science as much as in Mathematics, series appear whenever an algorithm approximates a function, when you analyse numerical error, and in the analysis of algorithms through generating functions.

**Where it is examined.** Maclaurin series are in the compulsory core content of every A-level Further Mathematics specification:
- **AQA 7367**: section D, items D5 (find the Maclaurin series of a function, including the general term), D6 (recognise and use the standard series and their ranges of validity) and D7 (evaluation of limits using Maclaurin series or l'Hôpital's rule).
- **Edexcel 9FM0**: Core Pure topic 4, items 4.5 and 4.6, with the guidance "to include the derivation of the series expansions of compound functions". Limits by series and Taylor series sit in the optional Further Pure 1 paper.
- **OCR H245**: Pure Core items 4.08a and 4.08b, where "the interval of validity should be understood".

Typical questions are worth 4 to 8 marks and come in a small number of types: derive a series by differentiation; write down a series by adapting a standard one; find a series for a product or a logarithm of a quotient; state where it is valid; use it to find a limit or an approximation. This lesson teaches each type and proves every result it uses, apart from one convergence fact that is beyond the course and is flagged as such.

Pause and predict: which single polynomial of degree 1 best approximates $e^x$ near $x = 0$? Think about the value and the gradient of $e^x$ at $0$.

# From tangent lines to polynomial approximations
You already know the best straight-line approximation to a curve at a point: the **tangent**. For $y = e^x$ at $x = 0$ the value is $1$ and the gradient is $1$, so the tangent is $y = 1 + x$. That answers the prediction. Near $0$ the tangent is excellent: at $x = 0.1$ it gives $1.1$ while $e^{0.1} = 1.10517\ldots$. Further away it gets worse, because the tangent is straight and $e^x$ bends upwards.

**Matching more than the gradient.** The tangent matches two things: the value $f(0)$ and the first derivative $f'(0)$. The bending of the curve is measured by the second derivative. So try a quadratic $p(x) = a_0 + a_1 x + a_2 x^2$ that matches three things: $p(0) = f(0)$, $p'(0) = f'(0)$ and $p''(0) = f''(0)$. Since
$$p(0) = a_0, \qquad p'(x) = a_1 + 2a_2 x \Rightarrow p'(0) = a_1, \qquad p''(x) = 2a_2 \Rightarrow p''(0) = 2a_2,$$
the matching conditions give $a_0 = f(0)$, $a_1 = f'(0)$ and $a_2 = \frac{f''(0)}{2}$. For $e^x$ every derivative is $e^x$, which is $1$ at $0$, so the best quadratic is
$$e^x \approx 1 + x + \frac{x^2}{2}.$$
At $x = 0.1$ this gives $1.105$, now correct to three decimal places.

**Why the factorials appear.** Keep going. A cubic term $a_3 x^3$ differentiates three times to $3 \times 2 \times 1 \times a_3 = 3!\,a_3$, and every lower term has been differentiated away by then, while every higher term still contains a power of $x$ and so vanishes at $x = 0$. So matching the third derivative forces $a_3 = \frac{f'''(0)}{3!}$. In general, $x^r$ differentiated $r$ times is $r!$, which is why
$$a_r = \frac{f^{(r)}(0)}{r!}.$$
This one line is the whole of the Maclaurin idea. Everything else in the lesson is technique.

**Seeing it.** The visual below shows $\sin x$ and its polynomial approximations. Because $\sin 0 = 0$, $\sin'(0) = \cos 0 = 1$, $\sin''(0) = -\sin 0 = 0$ and $\sin'''(0) = -\cos 0 = -1$, the best cubic is $x - \frac{x^3}{3!} = x - \frac{x^3}{6}$. Adding the next two terms gives $x - \frac{x^3}{6} + \frac{x^5}{120} - \frac{x^7}{5040}$.

::: viz plot x=-7:7 y=-3:3 | The curve $y = \sin x$ and the polynomial $p = x - \frac{x^3}{6} + a\frac{x^5}{120} - b\frac{x^7}{5040}$. With $a = b = 0$ you see the cubic: it hugs $\sin x$ for $|x| < 1$ and then shoots off. Set $a = 1$ to switch on the $x^5$ term, then $b = 1$ for the $x^7$ term, and watch the region of close agreement widen each time, out to about $|x| < 3$.
y = sin(x)
p = x - x^3/6 + a*x^5/120 - b*x^7/5040
param a = 0 [0, 1]
param b = 0 [0, 1]
:::

Two lessons from the picture. First, each extra term extends the region where the polynomial is a good approximation. Second, near $0$ even a few terms are astonishingly accurate, because the neglected terms contain high powers of a small number: at $x = 0.2$ the first neglected term of the cubic is $\frac{0.2^5}{120} \approx 2.7 \times 10^{-6}$.

**A second way to see the coefficients: compare shapes.** Think of $f(0)$ as the height, $f'(0)$ as the slope, $f''(0)$ as the curvature, $f'''(0)$ as how fast the curvature is changing. A polynomial approximation of degree $n$ is a polynomial that agrees with the function in all of these "local properties" up to order $n$. Two functions that agree to high order at $0$ are, near $0$, indistinguishable at any magnification you are likely to use.

Pause and predict: the quadratic approximation to $\sqrt{1+x}$ near $0$ is $1 + \frac{x}{2} - \frac{x^2}{8}$. What does it give for $\sqrt{1.2}$, and is the error bigger or smaller than $0.001$?

# The Maclaurin series of a function
**Definition.** If $f$ and all its derivatives exist at $x = 0$, the **Maclaurin series** of $f$ is
$$f(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \cdots + \frac{f^{(r)}(0)}{r!}x^r + \cdots = \sum_{r=0}^{\infty} \frac{f^{(r)}(0)}{r!}x^r.$$
Here $f^{(r)}$ means the $r$th derivative, with $f^{(0)} = f$ and $0! = 1$. The term $\frac{f^{(r)}(0)}{r!}x^r$ is the **general term**. This formula is in the formula booklet for every board, but you must be able to derive it.

**Derivation.** Suppose $f$ can be written as a power series
$$f(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + \cdots$$
for all $x$ in some interval containing $0$, and that we may differentiate it term by term (a fact about power series proved in a first university analysis course, and assumed at A level). Put $x = 0$: every term except the first vanishes, so $a_0 = f(0)$. Differentiate:
$$f'(x) = a_1 + 2a_2 x + 3a_3 x^2 + 4a_4 x^3 + \cdots,$$
and put $x = 0$ to get $a_1 = f'(0)$. Differentiate again:
$$f''(x) = 2a_2 + 3 \cdot 2\,a_3 x + 4 \cdot 3\,a_4 x^2 + \cdots,$$
so $f''(0) = 2a_2$, that is $a_2 = \frac{f''(0)}{2!}$. Once more:
$$f'''(x) = 3 \cdot 2 \cdot 1\,a_3 + 4 \cdot 3 \cdot 2\,a_4 x + \cdots,$$
so $a_3 = \frac{f'''(0)}{3!}$. After differentiating $r$ times, the term $a_r x^r$ has become $r!\,a_r$, the lower terms have gone and the higher terms all carry a factor of $x$. Putting $x = 0$ gives $f^{(r)}(0) = r!\,a_r$, which is the result. $\blacksquare$

Notice what the derivation shows: **if** a function has a power series about $0$, that series is unique, because its coefficients are forced. This uniqueness is what makes every shortcut later in the lesson legitimate. If you find a power series for $f$ by any honest method (substitution, multiplication, integration), it must be **the** Maclaurin series, and its coefficients tell you the derivatives: $f^{(r)}(0) = r! \times (\text{coefficient of } x^r)$.

**When there is no Maclaurin series.** The definition needs $f(0)$, $f'(0)$, $f''(0)$ and so on all to exist. So:
- $\ln x$ has no Maclaurin series, because $\ln 0$ is undefined. That is why the standard series is for $\ln(1+x)$, which is $0$ at $x = 0$.
- $\sqrt{x}$ has no Maclaurin series: it is $0$ at $0$, but its derivative $\frac{1}{2\sqrt x}$ is undefined there.
- $\frac{1}{x}$ and $\cot x$ have none, for the same reason as $\ln x$.
- $|x|$ has none, since it is not differentiable at $0$.

**The routine for a direct derivation.**
1. Write $f(x)$, $f'(x)$, $f''(x)$, ... up to the order the question needs, simplifying as you go.
2. Evaluate each at $x = 0$. Lay these out in a table or a column, because examiners award a mark for the correct values.
3. Substitute into $f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots$, simplifying each coefficient.
4. If the question asks for the general term, spot the pattern in $f^{(r)}(0)$ and write $\frac{f^{(r)}(0)}{r!}x^r$.

**A first example, $e^{3x}$.** $f(x) = e^{3x}$, $f'(x) = 3e^{3x}$, $f''(x) = 9e^{3x}$, $f'''(x) = 27e^{3x}$, and in general $f^{(r)}(x) = 3^r e^{3x}$. At $0$: $f^{(r)}(0) = 3^r$. So
$$e^{3x} = 1 + 3x + \frac{9x^2}{2} + \frac{27x^3}{6} + \cdots = 1 + 3x + \frac{9}{2}x^2 + \frac{9}{2}x^3 + \cdots + \frac{3^r}{r!}x^r + \cdots.$$
You will see in a moment that this is simply the series for $e^x$ with $x$ replaced by $3x$, which is a useful check.

**Terms that vanish.** Some derivatives at $0$ are zero, so some powers are missing. A question asking for "the first three **non-zero** terms" wants you to keep going until you have three terms that are not zero; "the series up to and including the term in $x^4$" wants every power up to $x^4$, some of whose coefficients may be zero. Read the wording carefully.

**Odd and even functions.** If $f$ is **even** ($f(-x) = f(x)$), its Maclaurin series contains only even powers; if $f$ is **odd** ($f(-x) = -f(x)$), only odd powers. Proof: by uniqueness the series of $f(-x)$ is obtained by replacing $x$ with $-x$, which changes the sign of every odd-power term and leaves even-power terms alone. If $f(-x) = f(x)$, the two series are equal, so every odd coefficient equals its own negative and is zero. The odd case is the same with the roles swapped. This is a superb check: $\cos x$, $x \sin x$ and $\sec x$ are even, so their series have only even powers; $\sin x$ and $\tan x$ are odd.

Pause and predict: $f(0) = 2$, $f'(0) = -1$, $f''(0) = 6$ and $f'''(0) = 12$. What is the coefficient of $x^3$ in the Maclaurin series of $f$?

# The standard series and where they are valid
Five series are so important that you should know them as well as your times tables. Each follows from the routine above.

**1. The exponential.** Every derivative of $e^x$ is $e^x$, which is $1$ at $0$, so
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots + \frac{x^r}{r!} + \cdots, \qquad \text{valid for all } x.$$
Putting $x = 1$ gives $e = 1 + 1 + \frac12 + \frac16 + \frac1{24} + \cdots$; the first seven terms (up to $\frac{1}{6!}$) already give $2.718056$, against $e = 2.718282$.

**2. The sine.** The derivatives of $\sin x$ cycle $\sin x, \cos x, -\sin x, -\cos x$, whose values at $0$ cycle $0, 1, 0, -1$. So only odd powers survive, with alternating signs:
$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots + \frac{(-1)^r x^{2r+1}}{(2r+1)!} + \cdots, \qquad \text{valid for all } x.$$

**3. The cosine.** The derivatives of $\cos x$ cycle with values $1, 0, -1, 0$ at $0$, so
$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots + \frac{(-1)^r x^{2r}}{(2r)!} + \cdots, \qquad \text{valid for all } x.$$
A check: differentiating the sine series term by term gives exactly the cosine series, as it must.

**4. The logarithm.** Let $f(x) = \ln(1+x)$. Then
$$f'(x) = (1+x)^{-1}, \quad f''(x) = -(1+x)^{-2}, \quad f'''(x) = 2(1+x)^{-3}, \quad f^{(4)}(x) = -6(1+x)^{-4},$$
and in general $f^{(r)}(x) = (-1)^{r+1}(r-1)!\,(1+x)^{-r}$ for $r \ge 1$. At $0$: $f(0) = 0$ and $f^{(r)}(0) = (-1)^{r+1}(r-1)!$. Dividing by $r!$ leaves $\frac{(-1)^{r+1}}{r}$, so
$$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots + \frac{(-1)^{r+1}x^r}{r} + \cdots, \qquad \text{valid for } -1 < x \le 1.$$
Note that there are no factorials in the final answer: they cancel. This is the series students most often get wrong by writing $\frac{x^2}{2!}$, $\frac{x^3}{3!}$ by analogy with $e^x$.

**5. The binomial series.** Let $f(x) = (1+x)^n$. Then $f^{(r)}(x) = n(n-1)\cdots(n-r+1)(1+x)^{n-r}$, so $f^{(r)}(0) = n(n-1)\cdots(n-r+1)$ and
$$(1+x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots + \frac{n(n-1)\cdots(n-r+1)}{r!}x^r + \cdots.$$
If $n$ is a positive integer, the coefficients become zero from $r = n+1$ onwards, the series stops, and it is the ordinary binomial theorem, valid for all $x$. For any other real $n$ it never stops, and it is valid for $|x| < 1$, that is $-1 < x < 1$. (Whether it also holds at $x = \pm 1$ depends on $n$, and is not required.) This is the binomial expansion from A-level Mathematics, now seen as a special case of a more general idea.

**What "valid" means.** A Maclaurin series is an infinite sum. For some values of $x$ the partial sums $S_1, S_2, S_3, \ldots$ settle down to a limit, and that limit is $f(x)$: then we say the series **converges** to $f(x)$ and the expansion is valid. For other values the partial sums grow without bound or oscillate, and the series is useless there even though the function itself is perfectly well defined. The proof of each range of validity is beyond A level (it uses the ratio test and an estimate of the error term, met in a first analysis course), and every board says "proof not required". But you should understand **why** the ranges are what they are, and the picture makes it clear.

::: viz plot x=-0.95:2.5 y=-2:2.5 | The curve $y = \ln(1+x)$ and its Maclaurin polynomial $p$ of degree 4, plus the terms up to $x^8$ when $a = 1$. For $-1 < x < 1$, switching on the extra terms (drag $a$ to 1) moves $p$ closer to the curve. Now look to the right of $x = 1$: the extra terms make the polynomial worse, not better, and it dives away. That is what "not valid for $x > 1$" looks like.
y = ln(1 + x)
p = x - x^2/2 + x^3/3 - x^4/4 + a*(x^5/5 - x^6/6 + x^7/7 - x^8/8)
param a = 0 [0, 1]
:::

**Why the ranges are what they are, three ways.**
- *Numerically.* Put $x = 2$ into the logarithm series: $2 - 2 + \frac83 - 4 + \frac{32}{5} - \cdots$. The terms $\frac{2^r}{r}$ grow without limit, so the sum cannot settle down, although $\ln 3$ is a perfectly good number. For $|x| < 1$ the terms $\frac{x^r}{r}$ shrink at least as fast as a geometric series, so the sum converges. In $e^x$, by contrast, the terms $\frac{x^r}{r!}$ eventually shrink for **every** $x$, because $r!$ outgrows any power $x^r$; that is why $e^x$, $\sin x$ and $\cos x$ are valid everywhere.
- *By a known series.* Differentiate the logarithm series: you get $1 - x + x^2 - x^3 + \cdots$, which is the geometric series for $\frac{1}{1+x}$, with common ratio $-x$. A geometric series converges exactly when the ratio has modulus less than $1$. So the logarithm series is tied to $|x| < 1$ by the geometric series inside it.
- *By the "nearest trouble".* $\ln(1+x)$ is undefined at $x = -1$, and a power series centred at $0$ converges on an interval symmetric about $0$ (apart from its end points), so it cannot reach beyond distance $1$ on the other side either. Surprisingly, the trouble can be invisible on the real line: $\frac{1}{1+x^2} = 1 - x^2 + x^4 - \cdots$ is valid only for $|x| < 1$ even though $\frac{1}{1+x^2}$ is smooth for every real $x$. The trouble is at $x = \pm i$, where $1 + x^2 = 0$, and $|\pm i| = 1$. Power series really live in the complex plane, which is one reason they connect so beautifully with the complex numbers chapter.

**The end points of the logarithm.** At $x = 1$ the series is $1 - \frac12 + \frac13 - \frac14 + \cdots$, which does converge (to $\ln 2$, slowly), so $x = 1$ is included. At $x = -1$ it is $-(1 + \frac12 + \frac13 + \cdots)$, minus the harmonic series, which diverges, so $x = -1$ is excluded. Hence the asymmetric $-1 < x \le 1$.

Pause and predict: what is the coefficient of $x^3$ in the expansion of $(1+x)^{-\frac12}$? Write the binomial coefficient out before simplifying.

# Building new series from standard ones
Differentiating a complicated function four times is slow and error-prone. Almost always there is a faster way, because the uniqueness result means that **any** valid method of producing a power series gives the Maclaurin series. There are five techniques.

**Technique 1: substitution.** Replace $x$ in a standard series by an expression that is $0$ when $x = 0$. For example, replacing $x$ with $-2x$ in the logarithm series:
$$\ln(1-2x) = (-2x) - \frac{(-2x)^2}{2} + \frac{(-2x)^3}{3} - \cdots = -2x - 2x^2 - \frac{8}{3}x^3 - \cdots.$$
Bracket the substituted expression every time; the commonest error is $-\frac{2x^2}{2}$ instead of $-\frac{(-2x)^2}{2}$. Substituting $x^2$ into $\sin$ gives $\sin(x^2) = x^2 - \frac{x^6}{6} + \cdots$, which would take a long time by differentiation.

**The range of validity changes with substitution.** The series for $\ln(1+u)$ is valid for $-1 < u \le 1$. With $u = -2x$ that becomes $-1 < -2x \le 1$, that is $-\frac12 \le x < \frac12$. Dividing an inequality by a negative number reverses it, which is why the "included" end point has moved to the left. Always derive the range from the inequality in $u$; never guess it.

**Technique 2: laws of logarithms first.** To expand $\ln\left(\frac{1+2x}{1-x}\right)$, split it as $\ln(1+2x) - \ln(1-x)$ and expand each. To expand $\ln(3+x)$, which is not of the form $\ln(1+\ldots)$, take out the constant: $\ln(3+x) = \ln 3 + \ln\left(1 + \frac{x}{3}\right)$, valid for $-1 < \frac{x}{3} \le 1$, that is $-3 < x \le 3$. Similarly, $\sqrt{4 + x} = 2\left(1 + \frac{x}{4}\right)^{\frac12}$ before using the binomial series.

**Technique 3: multiplication.** To expand a product, multiply the two series and collect terms, keeping only what you need. For $e^x \sin x$ up to $x^3$:
$$\left(1 + x + \frac{x^2}{2} + \frac{x^3}{6}\right)\left(x - \frac{x^3}{6}\right) = x + x^2 + \left(\frac12 - \frac16\right)x^3 + \cdots = x + x^2 + \frac{x^3}{3} + \cdots.$$
The efficient way to multiply is to aim at each power in turn: "which pairs of terms give $x^3$?" The answer here is $1 \times \left(-\frac{x^3}{6}\right)$ and $\frac{x^2}{2} \times x$. Never expand terms you are going to throw away. The product is valid wherever **both** factors are valid.

**Technique 4: composition.** To expand $e^{\sin x}$, write $e^{\sin x} = 1 + s + \frac{s^2}{2} + \frac{s^3}{6} + \frac{s^4}{24} + \cdots$ with $s = \sin x = x - \frac{x^3}{6} + \cdots$. Since $s$ starts at $x$, the power $s^k$ starts at $x^k$, so to reach $x^4$ you need $k$ up to $4$:
$$s = x - \frac{x^3}{6}, \quad s^2 = x^2 - \frac{x^4}{3}, \quad s^3 = x^3, \quad s^4 = x^4 \quad (\text{to order } x^4),$$
and therefore
$$e^{\sin x} = 1 + \left(x - \frac{x^3}{6}\right) + \frac12\left(x^2 - \frac{x^4}{3}\right) + \frac{x^3}{6} + \frac{x^4}{24} + \cdots = 1 + x + \frac{x^2}{2} - \frac{x^4}{8} + \cdots.$$
The $x^3$ terms cancel exactly. Worked example 3 finds the same series by differentiation, and the two answers agree, which is the uniqueness theorem in action. Composition only works smoothly when the inner function is $0$ at $x = 0$; for $e^{\cos x}$ write $e^{\cos x} = e \cdot e^{\cos x - 1}$ first, so the inner expression $\cos x - 1$ is small.

**Technique 5: differentiate or integrate a known series.** Inside its interval of validity a power series may be differentiated or integrated term by term (another analysis fact assumed at A level). Integrating $\frac{1}{1+t} = 1 - t + t^2 - \cdots$ from $0$ to $x$ is a second derivation of the logarithm series. Integrating the series for $\frac{1}{1+t^2}$ gives
$$\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots,$$
and differentiating $\sin x$ gives $\cos x$.

**The hardest idea, two ways: the range of a combined series.** A combined series is valid only where every piece is valid, so its range is the **intersection** of the ranges. Algebraically, for $\ln\left(\frac{1+2x}{1-x}\right) = \ln(1+2x) - \ln(1-x)$:
- $\ln(1+2x)$ needs $-1 < 2x \le 1$, so $-\frac12 < x \le \frac12$;
- $\ln(1-x)$ needs $-1 < -x \le 1$, so $-1 \le x < 1$;
- both together: $-\frac12 < x \le \frac12$.

Visually, the number line below shows the three conditions as sets. The intersection is the narrowest interval, set by the term with the largest multiplier of $x$.

::: viz numberline from=-2 to=2 int=no | Three ranges of validity. A is $\ln(1+x)$, B is $\ln(1+2x)$, C is $\ln(1-x)$. Move the marker and find the values of $x$ in both B and C: that is where the series for $\ln\frac{1+2x}{1-x}$ is valid. Check the end points: $x = \frac12$ is in both, $x = -\frac12$ is not in B.
A: -1 < x and x <= 1
B: -1/2 < x and x <= 1/2
C: -1 <= x and x < 1
:::

Pause and predict: what is the range of validity of the series for $\ln(1-3x)$?

# Series by repeated differentiation
Sometimes no standard series fits, or the question says "using differentiation" or "show that $f''(x) = \ldots$, hence find the series". Then you must differentiate. Three habits make this reliable.

**Habit 1: simplify before differentiating again.** For $f(x) = \ln(\cos x)$:
$$f'(x) = \frac{-\sin x}{\cos x} = -\tan x, \qquad f''(x) = -\sec^2 x, \qquad f'''(x) = -2\sec^2 x \tan x.$$
Using $-\tan x$ instead of the quotient $\frac{-\sin x}{\cos x}$ saves a quotient rule at every later step.

**Habit 2: differentiate a relation, not the function.** For $y = \tan x$, note that $y' = \sec^2 x = 1 + \tan^2 x = 1 + y^2$. Now differentiate this **relation** with the chain rule, which is much easier than differentiating powers of $\sec x$:
$$y' = 1 + y^2, \quad y'' = 2yy', \quad y''' = 2(y')^2 + 2yy'', \quad y^{(4)} = 6y'y'' + 2yy''', \quad y^{(5)} = 6(y'')^2 + 8y'y''' + 2yy^{(4)}.$$
At $x = 0$: $y = 0$, $y' = 1$, $y'' = 0$, $y''' = 2$, $y^{(4)} = 0$, $y^{(5)} = 6(0) + 8(1)(2) + 0 = 16$. Therefore
$$\tan x = x + \frac{2}{3!}x^3 + \frac{16}{5!}x^5 + \cdots = x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots.$$
The even derivatives vanish because $\tan$ is odd, which is a check on the arithmetic. (The derivative $y^{(4)}$ comes from differentiating $2(y')^2$ to $4y'y''$ and $2yy''$ to $2y'y'' + 2yy'''$, giving $6y'y'' + 2yy'''$.) Using the series, $\tan 0.1 \approx 0.1 + \frac{0.001}{3} + \frac{2 \times 0.00001}{15} = 0.1003347$, correct to seven decimal places.

**Habit 3: tabulate the values.** Write each derivative and its value at $0$ in two columns before substituting into the formula. The mark scheme typically awards M1 for a correct method of differentiation, A1 for correct derivatives, and further marks for correct values and the final series, so a clear table protects marks even if the last line slips.

**Finding the general term by differentiation.** When the derivatives form a pattern, state it, then justify it. For $\ln(1+x)$ the pattern $f^{(r)}(x) = (-1)^{r+1}(r-1)!(1+x)^{-r}$ can be checked by differentiating once more: $\frac{d}{dx}\left[(-1)^{r+1}(r-1)!(1+x)^{-r}\right] = (-1)^{r+1}(r-1)!(-r)(1+x)^{-r-1} = (-1)^{r+2}r!(1+x)^{-(r+1)}$, which is the formula with $r$ replaced by $r+1$. That is a proof by induction in one line, and it is exactly what a "prove the general term" question wants. (See the lesson *Proof by induction*.)

**Knowing when to stop differentiating.** If the question says "up to and including the term in $x^4$", you need $f^{(4)}(0)$, so four derivatives. If it says "the first three non-zero terms", you may need more derivatives than you expect, because some values are zero; you only know when to stop once you have three non-zero terms. For $\ln(\cos x)$ the first two non-zero terms are $-\frac{x^2}{2} - \frac{x^4}{12}$, which need four derivatives.

Pause and predict: by Habit 2, if $y = \sec x$, what simple relation connects $y'$, $y$ and $\tan x$, and what is $y''(0)$?

# Limits using Maclaurin series
A limit such as $\lim_{x \to 0} \frac{\sin x}{x}$ cannot be found by substitution, because it gives $\frac{0}{0}$, which is meaningless. Series resolve it at once:
$$\frac{\sin x}{x} = \frac{x - \frac{x^3}{6} + \cdots}{x} = 1 - \frac{x^2}{6} + \cdots \to 1 \text{ as } x \to 0.$$
The idea is that near $0$ each function is essentially its first non-zero term, and the limit compares those leading terms.

**The method.**
1. Check that substituting $x = 0$ gives $\frac{0}{0}$. If it does not, the limit can be found by substitution or does not exist, and series are not needed.
2. Expand the numerator and the denominator as far as their first non-zero terms (and usually one term more, to be safe).
3. Divide numerator and denominator by the lowest power of $x$ that appears in the denominator.
4. Let $x \to 0$: every remaining term containing $x$ tends to $0$.

The steps visual takes you through a typical exam limit.

::: viz steps | Find $\lim_{x \to 0} \dfrac{e^{2x} - 1 - 2x}{x \sin x}$. Predict each line before revealing it.
**Check the form.** At $x = 0$ the numerator is $1 - 1 - 0 = 0$ and the denominator is $0 \times 0 = 0$: the form $\frac00$, so a series method is needed.
--- step
**Expand the numerator.** $e^{2x} = 1 + 2x + \frac{(2x)^2}{2} + \frac{(2x)^3}{6} + \cdots = 1 + 2x + 2x^2 + \frac43x^3 + \cdots$, so $e^{2x} - 1 - 2x = 2x^2 + \frac43x^3 + \cdots$.
--- step
**Expand the denominator.** $x\sin x = x\left(x - \frac{x^3}{6} + \cdots\right) = x^2 - \frac{x^4}{6} + \cdots$.
--- step
**Divide by the lowest power, $x^2$.** $\dfrac{2x^2 + \frac43x^3 + \cdots}{x^2 - \frac{x^4}{6} + \cdots} = \dfrac{2 + \frac43x + \cdots}{1 - \frac{x^2}{6} + \cdots}$.
--- step
**Let $x \to 0$.** The numerator tends to $2$ and the denominator to $1$, so the limit is $2$. Both leading terms were of order $x^2$, which is why the answer is finite and non-zero.
:::

**What the leading powers tell you.** If the numerator starts at $x^m$ and the denominator at $x^n$:
- $m > n$: the limit is $0$;
- $m = n$: the limit is the ratio of the leading coefficients;
- $m < n$: the expression grows without bound and there is no finite limit.

**L'Hôpital's rule.** AQA's item D7 also names **l'Hôpital's rule**: if $f(a) = g(a) = 0$, and $f$, $g$ are differentiable near $a$ with $g'(x) \ne 0$ there (except possibly at $a$), then $\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)}$ whenever the right-hand limit exists. If the new limit is still $\frac00$, apply the rule again. For the example above you would need to differentiate twice: $\frac{2e^{2x} - 2}{\sin x + x\cos x}$ is still $\frac00$, and differentiating again gives $\frac{4e^{2x}}{2\cos x - x\sin x} \to \frac42 = 2$.

**Why l'Hôpital works, by series.** If $f(0) = g(0) = 0$, then $f(x) = f'(0)x + \cdots$ and $g(x) = g'(0)x + \cdots$, so $\frac{f(x)}{g(x)} \to \frac{f'(0)}{g'(0)}$ provided $g'(0) \ne 0$. The rule is nothing but "compare the leading terms of the series". The series method is usually faster when the functions have standard series, and l'Hôpital is useful when they do not; for full marks, use whichever the question asks for, and if it says "using series", l'Hôpital scores nothing.

**A trap: $\frac{\infty}{\infty}$ and other forms.** The series method in this lesson is for limits as $x \to 0$ of the form $\frac00$. Limits like $\lim_{x \to \infty} x e^{-x}$ need different ideas (A-level Mathematics treats them informally), and the lesson *Improper integrals* uses the fact that $x^k e^{-x} \to 0$ as $x \to \infty$.

Pause and predict: what is $\lim_{x \to 0}\frac{1 - \cos 3x}{x^2}$? Expand $\cos 3x$ first.

# Approximations and estimates
**Evaluating a function.** To estimate $\ln 1.1$, use $\ln(1+x)$ with $x = 0.1$, which is inside the range of validity:
$$\ln 1.1 \approx 0.1 - \frac{0.01}{2} + \frac{0.001}{3} - \frac{0.0001}{4} = 0.0953083,$$
against the true value $0.0953102$. Four terms give five correct decimal places, because the terms shrink by a factor of about $10$ each time. For $\sqrt{1.02}$, use $(1+x)^{\frac12}$ with $x = 0.02$: $1 + 0.01 - 0.00005 + 0.0000005 = 1.0099505$, correct to seven decimal places.

**Choose $x$ so that the series converges fast.** To find $\ln 3$ you cannot put $x = 2$ into $\ln(1+x)$: the series diverges there. A better tool is the series obtained by subtracting the series for $\ln(1-x)$ from that for $\ln(1+x)$:
$$\ln\left(\frac{1+x}{1-x}\right) = 2\left(x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots\right), \qquad -1 < x < 1.$$
The even powers cancel. Putting $\frac{1+x}{1-x} = 2$ gives $x = \frac13$, so
$$\ln 2 = 2\left(\frac13 + \frac{1}{81} + \frac{1}{1215} + \cdots\right) \approx 0.693004,$$
correct to four decimal places from three terms, and adding the next term $\frac{2}{7 \times 3^7}$ gives $0.693135$ against $\ln 2 = 0.693147$. Compare $\ln 2 = 1 - \frac12 + \frac13 - \cdots$ from $x = 1$, which needs about a thousand terms for three decimal places. Choosing a small $x$ is the whole art.

**How accurate is a truncation?** For an **alternating** series whose terms decrease steadily in size towards $0$ (such as $\sin x$ for small $x$, or $\ln(1+x)$ for $0 < x \le 1$), the error made by stopping is smaller than the first term left out, and has the same sign as it. This is not on the specifications but it is easy to see: the partial sums step alternately above and below the limit, each step shorter than the last, so the limit is trapped between any two consecutive partial sums. For example, $\sin 0.5 \approx 0.5 - \frac{0.125}{6} = 0.4791667$; the first term left out is $\frac{0.5^5}{120} \approx 0.00026042$, and the true error is $\sin 0.5 - 0.4791667 = 0.00025887$, positive and just below that bound.

**Integrals with no elementary answer.** The function $e^{-x^2}$, the heart of the normal distribution, has no antiderivative in terms of standard functions. But its series is easy, by substituting $-x^2$ into the exponential series:
$$e^{-x^2} = 1 - x^2 + \frac{x^4}{2} - \frac{x^6}{6} + \cdots,$$
so
$$\int_0^{0.5} e^{-x^2}\,dx \approx \left[x - \frac{x^3}{3} + \frac{x^5}{10} - \frac{x^7}{42}\right]_0^{0.5} = 0.5 - 0.0416667 + 0.003125 - 0.0001860 = 0.4612723.$$
The true value is $0.4612810$. Three terms give $0.4614583$; four terms are accurate to about $10^{-5}$, and the alternating-series idea says the error is less than the next term, $\frac{0.5^9}{216} \approx 9.0 \times 10^{-6}$. This is how statistical tables were once computed.

**Small-angle approximations revisited.** From A-level Mathematics you know $\sin x \approx x$, $\cos x \approx 1 - \frac{x^2}{2}$ and $\tan x \approx x$ for small $x$ in radians. These are now visibly the first terms of the Maclaurin series, and the next terms tell you how good they are: the error in $\sin x \approx x$ is about $\frac{x^3}{6}$.

Pause and predict: using the logarithm series up to $x^3$, what estimate do you get for $\ln 1.2$? Will it be too large or too small?

# How Maclaurin series are examined
Questions fall into a small number of types. Here is a method for each.

**Type 1: "Use differentiation to find the Maclaurin series of $f(x)$ up to and including the term in $x^n$."** Tabulate $f$, $f'$, $f''$, ... and their values at $0$; simplify each derivative before differentiating again; substitute into the formula with the factorials shown. If a standard series would be quicker, you still must differentiate, because the question names the method. A quick standard-series check in the margin is allowed and catches errors.

**Type 2: "Show that the first three terms of the series for $f(x)$ are ..."** The answer is given, so the marks are for the working. Show each derivative and each value, and end with the given series written out in full. Never jump from a messy derivative to the given answer.

**Type 3: "Write down" or "hence find" a series from a standard one.** "Write down" means little or no working is needed: substitute into the standard series. "Hence" means use the result just found. Typical chains: find the series for $e^{2x}$, hence for $e^{2x}\cos x$; or find the series for $\ln(1+x)$, hence for $\ln\left(\frac{1+x}{1-x}\right)$.

**Type 4: "State the range of values of $x$ for which the expansion is valid."** Write the condition for the standard series in terms of the substituted expression, solve the inequality, and for combinations take the intersection. Use the right inequality signs at the end points: the logarithm includes one end point and excludes the other; the binomial series excludes both.

**Type 5: limits.** Show the expansions, divide through, and state the limit. Make the cancellation visible: write the line where you divide by the power of $x$.

**Type 6: approximations.** Show the substitution, the terms used and the value to the accuracy asked; if asked to comment, compare with the calculator value or note whether the chosen $x$ is small enough for the series to converge quickly.

**Setting out that gains marks.** Write the general term with the correct power and factorial, such as $\frac{(-1)^r x^{2r+1}}{(2r+1)!}$; examiners check both the power and the factorial. Simplify coefficients ($\frac{27}{6} = \frac92$). Keep exact fractions unless a decimal is asked for.

# Taylor series and series about other points
A Maclaurin series is centred at $0$. Exactly the same argument centred at any point $a$ gives the **Taylor series**
$$f(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots + \frac{f^{(r)}(a)}{r!}(x-a)^r + \cdots.$$
The derivation is identical: write $f(x) = \sum b_r (x-a)^r$, differentiate $r$ times and put $x = a$. This is how you expand $\ln x$, which has no Maclaurin series: centred at $a = 1$,
$$\ln x = (x-1) - \frac{(x-1)^2}{2} + \frac{(x-1)^3}{3} - \cdots, \qquad 0 < x \le 2,$$
which is just the logarithm series with $x$ replaced by $x - 1$. Similarly, about $a = \pi$, $\sin x = -(x - \pi) + \frac{(x-\pi)^3}{6} - \cdots$, because $\sin x = -\sin(x - \pi)$.

Taylor series are named in Edexcel's optional Further Pure 1 (item 2.1, "derivation and use of Taylor series", including expanding $\sin x$ in powers of $(x - \pi)$, and item 3.1, the Taylor series method for solving differential equations). They are not in the AQA or OCR core, but the idea costs nothing once you understand Maclaurin series, and it is the version used throughout university mathematics and numerical computing. For example, Newton-Raphson iteration (from the numerical methods section of A-level Mathematics) is nothing more than replacing a function by the first two terms of its Taylor series about the current estimate and solving the resulting linear equation.

**The general shape of the error.** Taylor's theorem says that if you stop after the $x^n$ term, the error is $\frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$ for some $c$ between $0$ and $x$. You do not need this at A level, but it explains everything in this lesson: the error is small when $x$ is small (high power of a small number) and when the derivatives do not grow too fast compared with the factorial. For $e^x$, $\sin x$ and $\cos x$ the derivatives are bounded on any interval while $(n+1)!$ grows enormously, so the error tends to $0$ for every $x$: that is the proof that those series are valid for all $x$.

# Worked examples
::: example d1 | A series by differentiation, with the general term
Use differentiation to find the Maclaurin series of $f(x) = \cos 2x$ up to and including the term in $x^4$. Find the general term, and state the values of $x$ for which the series is valid.
--- solution
Differentiate, simplifying each time, and evaluate at $0$:

| | expression | value at $0$ |
|---|---|---|
| $f(x)$ | $\cos 2x$ | $1$ |
| $f'(x)$ | $-2\sin 2x$ | $0$ |
| $f''(x)$ | $-4\cos 2x$ | $-4$ |
| $f'''(x)$ | $8\sin 2x$ | $0$ |
| $f^{(4)}(x)$ | $16\cos 2x$ | $16$ |

Substitute into $f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \frac{f^{(4)}(0)}{4!}x^4$:
$$\cos 2x = 1 - \frac{4}{2}x^2 + \frac{16}{24}x^4 + \cdots = 1 - 2x^2 + \frac23x^4 - \cdots.$$
The even derivatives at $0$ are $1, -4, 16, \ldots$, that is $(-4)^r$ for the $(2r)$th derivative, and the odd ones are $0$. So the general term is
$$\frac{(-4)^r x^{2r}}{(2r)!} = \frac{(-1)^r 2^{2r} x^{2r}}{(2r)!}.$$
Check: substituting $2x$ into the cosine series gives $\frac{(-1)^r(2x)^{2r}}{(2r)!}$, the same. The cosine series is valid for all real $x$, so this series is valid for all real $x$.
:::

::: example d2 | The logarithm of a quotient and its range of validity
Find the series expansion of $\ln\left(\dfrac{1+2x}{1-x}\right)$ in ascending powers of $x$, up to and including the term in $x^3$. Find the general term and state the range of values of $x$ for which the expansion is valid.
--- solution
Use the laws of logarithms: $\ln\left(\frac{1+2x}{1-x}\right) = \ln(1+2x) - \ln(1-x)$.

Substitute $2x$ into $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$:
$$\ln(1+2x) = 2x - \frac{(2x)^2}{2} + \frac{(2x)^3}{3} - \cdots = 2x - 2x^2 + \frac83x^3 - \cdots.$$
Substitute $-x$:
$$\ln(1-x) = -x - \frac{x^2}{2} - \frac{x^3}{3} - \cdots.$$
Subtract:
$$\ln\left(\frac{1+2x}{1-x}\right) = 3x - \frac32x^2 + 3x^3 - \cdots.$$
General term: the $x^r$ term of $\ln(1+2x)$ is $\frac{(-1)^{r+1}2^r x^r}{r}$ and that of $-\ln(1-x)$ is $+\frac{x^r}{r}$, so the general term is
$$\frac{\left((-1)^{r+1}2^r + 1\right)x^r}{r}.$$
(Check with $r = 2$: $\frac{-4 + 1}{2} = -\frac32$. Correct.)

Validity: $\ln(1+2x)$ needs $-1 < 2x \le 1$, so $-\frac12 < x \le \frac12$; $\ln(1-x)$ needs $-1 < -x \le 1$, so $-1 \le x < 1$. Both hold for $-\frac12 < x \le \frac12$.
:::

::: example d2 | A composite function by differentiation, checked by composition
Given $f(x) = e^{\sin x}$, use differentiation to show that the Maclaurin series of $f(x)$ up to and including the term in $x^4$ is $1 + x + \frac12x^2 - \frac18x^4$.
--- solution
Write $f$ for $f(x)$. Each derivative uses the product rule and the fact that $\frac{d}{dx}f = f\cos x$:
$$f' = f\cos x,$$
$$f'' = f'\cos x - f\sin x,$$
$$f''' = f''\cos x - 2f'\sin x - f\cos x,$$
$$f^{(4)} = f'''\cos x - 3f''\sin x - 3f'\cos x + f\sin x.$$
At $x = 0$, with $\sin 0 = 0$ and $\cos 0 = 1$:
$$f(0) = 1, \quad f'(0) = 1, \quad f''(0) = 1, \quad f'''(0) = 1 - 0 - 1 = 0, \quad f^{(4)}(0) = 0 - 0 - 3 + 0 = -3.$$
So
$$f(x) = 1 + x + \frac{1}{2!}x^2 + \frac{0}{3!}x^3 + \frac{-3}{4!}x^4 + \cdots = 1 + x + \frac12x^2 - \frac18x^4 + \cdots,$$
as required.

Check by composition (shown in the teaching): $e^s$ with $s = x - \frac{x^3}{6}$ gives the same terms. Writing each derivative in terms of the previous ones, as here, avoids ever writing $e^{\sin x}$ with its powers of $\cos x$, and keeps the expressions short.
:::

::: example d3 | A limit by series
Use Maclaurin series to find $\displaystyle\lim_{x \to 0} \frac{\ln(1+x^2) - x\sin x}{x^4}$.
--- solution
At $x = 0$ the numerator is $0 - 0 = 0$ and the denominator is $0$, so the form is $\frac00$.

Substitute $x^2$ into the logarithm series (valid since $-1 < x^2 \le 1$ near $0$):
$$\ln(1+x^2) = x^2 - \frac{x^4}{2} + \frac{x^6}{3} - \cdots.$$
Multiply the sine series by $x$:
$$x\sin x = x^2 - \frac{x^4}{6} + \frac{x^6}{120} - \cdots.$$
Subtract:
$$\ln(1+x^2) - x\sin x = -\frac{x^4}{2} + \frac{x^4}{6} + \cdots = -\frac{x^4}{3} + (\text{terms in } x^6 \text{ and higher}).$$
Divide by $x^4$:
$$\frac{\ln(1+x^2) - x\sin x}{x^4} = -\frac13 + (\text{terms in } x^2 \text{ and higher}) \to -\frac13 \text{ as } x \to 0.$$
The $x^2$ terms cancelled exactly, which is why the expansions had to go as far as $x^4$: stopping at $x^2$ would give $\frac{0}{x^4}$ and no information. (The $x^6$ coefficient, $\frac13 - \frac{1}{120} = \frac{13}{40}$, is not needed.)
:::

::: example d3 | Dividing one series by another
Find the first three non-zero terms of the Maclaurin series of $g(x) = \dfrac{x}{e^x - 1}$, where $g(0)$ is defined to be $1$.
--- solution
Expand the denominator: $e^x - 1 = x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \cdots$, so
$$g(x) = \frac{x}{x\left(1 + \frac{x}{2} + \frac{x^2}{6} + \cdots\right)} = (1 + u)^{-1}, \qquad u = \frac{x}{2} + \frac{x^2}{6} + \frac{x^3}{24} + \cdots.$$
Since $u \to 0$ as $x \to 0$, the binomial series $(1+u)^{-1} = 1 - u + u^2 - u^3 + \cdots$ applies for small $x$. To order $x^2$:
$$u = \frac{x}{2} + \frac{x^2}{6}, \qquad u^2 = \frac{x^2}{4}, \qquad u^3 = O(x^3),$$
so
$$g(x) = 1 - \frac{x}{2} - \frac{x^2}{6} + \frac{x^2}{4} + \cdots = 1 - \frac{x}{2} + \frac{x^2}{12} + \cdots.$$
These are three non-zero terms, so we can stop. (Going further, the $x^3$ coefficient turns out to be $0$ and the next term is $-\frac{x^4}{720}$. The function $g(x) + \frac{x}{2}$ is even, which explains why the odd powers beyond $x$ vanish.) Defining $g(0) = 1$ is what makes $g$ have a Maclaurin series at all: the formula $\frac{x}{e^x - 1}$ is $\frac00$ at $0$, and its limit is the constant term $1$.
:::

::: stretch | $e$ is irrational
Using the series $e = \sum_{k=0}^{\infty}\frac{1}{k!}$, prove that $e$ is irrational.

Hint: suppose $e = \frac{p}{q}$ with $p$, $q$ positive integers, and consider $N = q!\left(e - \sum_{k=0}^{q}\frac{1}{k!}\right)$.
--- solution
Suppose, for contradiction, that $e = \frac{p}{q}$ with $p$ and $q$ positive integers. Define
$$N = q!\left(e - \sum_{k=0}^{q}\frac{1}{k!}\right) = q!\,e - \sum_{k=0}^{q}\frac{q!}{k!}.$$

**$N$ is an integer.** $q!\,e = q!\frac{p}{q} = p\,(q-1)!$, an integer. For $0 \le k \le q$, $\frac{q!}{k!} = (k+1)(k+2)\cdots q$ is an integer. So $N$ is a difference of integers.

**$N$ is strictly between $0$ and $1$.** From the series,
$$N = q!\sum_{k=q+1}^{\infty}\frac{1}{k!} = \frac{1}{q+1} + \frac{1}{(q+1)(q+2)} + \frac{1}{(q+1)(q+2)(q+3)} + \cdots.$$
Every term is positive, so $N > 0$. Each factor $q+2, q+3, \ldots$ exceeds $q+1$, so after the first term each term is strictly less than the corresponding term of the geometric series:
$$N < \frac{1}{q+1} + \frac{1}{(q+1)^2} + \frac{1}{(q+1)^3} + \cdots = \frac{\frac{1}{q+1}}{1 - \frac{1}{q+1}} = \frac1q \le 1.$$

So $N$ is an integer with $0 < N < 1$, which is impossible. Hence $e$ is irrational. $\blacksquare$

The proof (due to Fourier) works because the factorials make the tail of the series shrink faster than any denominator $q$ could keep up with. The same idea does not show that $\pi$ is irrational, which needs a cleverer argument; STEP and university courses meet both.
:::

# Common mistakes
- Writing $\ln(1+x) = x - \frac{x^2}{2!} + \frac{x^3}{3!} - \cdots$. The logarithm has plain denominators $r$, not $r!$: the factorials cancel in the derivation.
- Forgetting to bracket a substitution: $\ln(1-2x) = -2x - \frac{2x^2}{2}$ is wrong in sign and size; it must be $-2x - \frac{(-2x)^2}{2} = -2x - 2x^2$.
- Trying to expand $\ln x$, $\sqrt{x}$ or $\ln(3+x)$ directly. The first two have no Maclaurin series; the third must be written as $\ln 3 + \ln\left(1 + \frac{x}{3}\right)$ first.
- Giving the range of validity of a substituted series as the original range: $\ln(1+2x)$ is valid for $-\frac12 < x \le \frac12$, not $-1 < x \le 1$.
- Reversing the inequality incorrectly when dividing by a negative number, or using $<$ where $\le$ is needed at the end point of a logarithm.
- Stopping the expansions too early in a limit, so that everything cancels and the answer looks like $\frac00$ again. Expand until the numerator and the denominator each have a surviving term.
- Using l'Hôpital's rule when the question says "using series", or using series when the question says "using differentiation". The named method is the one that earns the marks.
- Losing the factorial in the general Maclaurin formula, for instance writing $f''(0)x^2$ instead of $\frac{f''(0)}{2!}x^2$.
- Using degrees. Every series here is for $x$ in **radians**; $\sin 30$ is not $30 - \frac{30^3}{6}$.

# Exam technique
- Copy the standard series from the formula booklet exactly, then substitute with brackets. Do not rely on memory under pressure, but know the series well enough to spot a misprint in your own copying.
- In a "show that" question, end with the given result written out in full, after a line that clearly leads to it.
- When differentiating repeatedly, simplify each derivative and, where possible, write it in terms of earlier derivatives (as in Worked example 3); tabulate values at $0$.
- For products and compositions, decide at the start the highest power you need and discard higher powers as soon as they appear. Write "(terms in $x^5$ and higher)" or "$+\cdots$" to show you know they exist.
- For ranges of validity, show the inequality in the substituted variable and then solve it; with several factors, state the intersection explicitly.
- For limits, state that the form is $\frac00$, show both expansions, show the division by the power of $x$, and write the limit with "as $x \to 0$".
- Check every answer quickly: odd or even function, value at $0$, the first term against the tangent line, or substitute a small $x$ such as $0.1$ into both the function and your series on your calculator.

# Board notes
- **AQA 7367**: items D5, D6 and D7. D7 makes limits using Maclaurin series **or l'Hôpital's rule** compulsory, so AQA students must know both methods. Maclaurin series questions appear on any of the three papers.
- **Edexcel 9FM0**: Core Pure items 4.5 and 4.6, with the explicit guidance that derivation of the series of compound functions is included. Limits using series, and Taylor series (including expansions about $x = \pi$ and the Taylor series method for differential equations), are in the optional **Further Pure 1** paper (items 2.1, 2.2 and 3.1), not the core.
- **OCR H245**: Pure Core items 4.08a and 4.08b, covering the general term, the standard series and "functions based on these", with the interval of validity to be understood. Its content statements do not name limits or Taylor series, but limits by series are a natural problem-solving use and worth practising.
- All three boards give the general Maclaurin formula and the standard series, with their ranges of validity, in the formula booklet. None requires proof of the ranges of validity.
- For TMUA and STEP, series ideas appear as tools (approximations, limits and inequalities such as $e^x \ge 1 + x$) rather than as a named topic.

# Connections
- **Binomial expansion** (A-level Mathematics) is the special case $(1+x)^n$; its condition $|x| < 1$ is now explained.
- **Complex numbers**: substituting $i\theta$ into the series for $e^x$ and separating real and imaginary parts gives Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ (lesson *Modulus-argument and exponential form*).
- **Hyperbolic functions**: $\sinh x$ and $\cosh x$ have the series of $\sin x$ and $\cos x$ with every sign positive, and $\operatorname{artanh} x = x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots$ is the series in Question mac-12.
- **Proof by induction** proves general-term formulas for $f^{(r)}(x)$.
- **Improper integrals** and **Mean value of a function** use series to approximate integrals with no elementary antiderivative.
- **Differential equations**: Taylor series solutions (Edexcel Further Pure 1) find $y''(0)$, $y'''(0)$, ... from the equation itself, exactly as in the $\tan x$ example.
- **Computer Science**: library implementations of $\sin$, $\exp$ and $\log$ reduce the argument to a small range and then evaluate a short polynomial; floating-point error analysis uses Taylor's theorem; generating functions in combinatorics are power series used as bookkeeping devices.

# Summary
- The Maclaurin series of $f$ is $\sum_{r=0}^{\infty}\frac{f^{(r)}(0)}{r!}x^r$; the coefficients are forced by matching derivatives at $0$, so the series is unique.
- Standard series: $e^x$, $\sin x$, $\cos x$ are valid for all $x$; $\ln(1+x)$ for $-1 < x \le 1$; $(1+x)^n$ for $|x| < 1$ unless $n$ is a non-negative integer.
- New series come from substitution (bracket it), laws of logarithms, multiplication, composition, and term-by-term differentiation or integration. A combined series is valid on the intersection of the ranges.
- When differentiating repeatedly, simplify, use relations such as $y' = 1 + y^2$, and tabulate values at $0$.
- Limits of the form $\frac00$: expand, divide by the lowest power in the denominator, let $x \to 0$. L'Hôpital's rule is the same idea in derivative form.
- Approximations are best with small $x$; for decreasing alternating series the error is less than the first omitted term.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, items D5, D6 and D7: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure topic 4 (items 4.5 and 4.6) and Further Pure 1 topics 2 and 3: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR A Level Further Mathematics A (H245) specification, Pure Core section 4.08 (Maclaurin series).
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure "Maclaurin series": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- ExamSolutions (catalogue entry `examsolutions`), Further Maths Maclaurin series tutorials, for extra worked solutions: https://examsolutions.net/a-level-maths
- STEP Support Programme (catalogue entry `step-support`) for harder series and limit problems: https://step.maths.org/
- Every coefficient, limit and numerical approximation in this lesson was checked with sympy (series, limit and numerical evaluation).

# Retrieval
Q: Write down the Maclaurin series formula, with its general term.
A: $f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots + \frac{f^{(r)}(0)}{r!}x^r + \cdots$.
Q: Why does $\frac{f^{(r)}(0)}{r!}$ appear as the coefficient of $x^r$?
A: Differentiating $a_r x^r$ $r$ times gives $r!\,a_r$, while lower terms vanish and higher terms are $0$ at $x = 0$; so $f^{(r)}(0) = r!\,a_r$.
Q: State the series for $\ln(1+x)$ and its range of validity.
A: $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{r+1}x^r}{r} + \cdots$, valid for $-1 < x \le 1$.
Q: State the general term of the series for $\sin x$ and for $\cos x$.
A: $\frac{(-1)^r x^{2r+1}}{(2r+1)!}$ and $\frac{(-1)^r x^{2r}}{(2r)!}$; both valid for all $x$.
Q: When is the binomial series for $(1+x)^n$ valid?
A: For $|x| < 1$; for all $x$ if $n$ is a non-negative integer, since the series then stops.
Q: How do you find the range of validity of the series for $\ln(1+2x) - \ln(1-x)$?
A: Find each range ($-\frac12 < x \le \frac12$ and $-1 \le x < 1$) and take the intersection: $-\frac12 < x \le \frac12$.
Q: Why does an even function have only even powers in its Maclaurin series?
A: The series of $f(-x)$ flips the sign of every odd-power term; if $f(-x) = f(x)$, uniqueness forces every odd coefficient to equal its negative, so it is $0$.
Q: Which relation makes the series for $\tan x$ quick to find?
A: $y' = 1 + y^2$; differentiate this relation repeatedly with the chain rule.
Q: What is the method for a $\frac00$ limit by series?
A: Expand top and bottom until each has a surviving term, divide by the lowest power in the denominator, then let $x \to 0$.
Q: Why can you not estimate $\ln 3$ by putting $x = 2$ into the series for $\ln(1+x)$, and what can you do instead?
A: The series diverges for $x > 1$. Use $\ln\frac{1+x}{1-x} = 2\left(x + \frac{x^3}{3} + \cdots\right)$ with $x = \frac12$.

# Questions
::: q mcq d1 id=mac-01 sec=1 kind=detail
Which specification makes the evaluation of limits using Maclaurin series **or l'Hôpital's rule** a compulsory core item?
- [x] AQA 7367 (item D7)
- [ ] Edexcel 9FM0 Core Pure (item 4.6)
- [ ] OCR H245 Pure Core (item 4.08b)
- [ ] None of them: limits are only in optional units
--- explanation
AQA's D7 names limits using Maclaurin series or l'Hôpital's rule. Edexcel's core items 4.5 and 4.6 cover finding and using series; limits by series are in its optional Further Pure 1. OCR's 4.08 statements do not name limits.
:::

::: q numeric d1 id=mac-02 sec=2 answer=1.095 tol=0.0005
Use the quadratic approximation $\sqrt{1+x} \approx 1 + \frac{x}{2} - \frac{x^2}{8}$ to estimate $\sqrt{1.2}$.
--- explanation
With $x = 0.2$: $1 + 0.1 - \frac{0.04}{8} = 1.095$. The true value is $1.095445\ldots$, so the error is about $0.00045$, less than $0.001$.
:::

::: q mcq d1 id=mac-03 sec=2
Which quadratic $p(x)$ satisfies $p(0) = \cos 0$, $p'(0) = -\sin 0$ and $p''(0) = -\cos 0$?
- [ ] $1 - x^2$
- [x] $1 - \frac{x^2}{2}$
- [ ] $1 + x - \frac{x^2}{2}$
- [ ] $x - \frac{x^2}{2}$
--- explanation
The conditions are $p(0) = 1$, $p'(0) = 0$, $p''(0) = -1$, so $a_0 = 1$, $a_1 = 0$, $a_2 = \frac{-1}{2}$. The option $1 - x^2$ forgets to divide by $2!$; $1 + x - \frac{x^2}{2}$ has the wrong gradient at $0$; $x - \frac{x^2}{2}$ has the wrong value at $0$.
:::

::: q numeric d1 id=mac-04 sec=3 answer=2 tol=0
A function has $f(0) = 2$, $f'(0) = -1$, $f''(0) = 6$ and $f'''(0) = 12$. Find the coefficient of $x^3$ in its Maclaurin series.
--- explanation
$\frac{f'''(0)}{3!} = \frac{12}{6} = 2$.
:::

::: q mcq d1 id=mac-05 sec=3 kind=detail
Which of these functions has **no** Maclaurin series?
- [ ] $\ln(1+x)$
- [x] $\sqrt{x}$
- [ ] $x^3$
- [ ] $e^{x^2}$
--- explanation
$\sqrt{x}$ is defined at $0$ but its derivative $\frac{1}{2\sqrt x}$ is not, so $f'(0)$ does not exist. $\ln(1+x)$ is $0$ at $0$ with all derivatives defined; $x^3$ is its own (finite) Maclaurin series; $e^{x^2} = 1 + x^2 + \frac{x^4}{2} + \cdots$.
:::

::: q mcq d2 id=mac-06 sec=3 kind=detail
Which function's Maclaurin series contains **only even** powers of $x$?
- [ ] $\sin x$
- [ ] $\tan x$
- [x] $x\sin x$
- [ ] $e^x$
--- explanation
$x\sin x$ is even (odd times odd), so only even powers appear: $x^2 - \frac{x^4}{6} + \cdots$. $\sin x$ and $\tan x$ are odd, so they have only odd powers; $e^x$ is neither, and has every power.
:::

::: q mcq d1 id=mac-07 sec=4 kind=detail
For which values of $x$ is the series $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ for $\ln(1+x)$ valid?
- [ ] $-1 \le x \le 1$
- [ ] $-1 < x < 1$
- [x] $-1 < x \le 1$
- [ ] all real $x > -1$
--- explanation
At $x = 1$ the series $1 - \frac12 + \frac13 - \cdots$ converges (to $\ln 2$), so $1$ is included; at $x = -1$ it is minus the harmonic series, which diverges, so $-1$ is excluded. The function is defined for all $x > -1$, but the series diverges for $x > 1$.
:::

::: q numeric d2 id=mac-08 sec=4 answer=-0.3125 tol=0.0001
Find the coefficient of $x^3$ in the expansion of $(1+x)^{-\frac12}$.
--- explanation
$\frac{(-\frac12)(-\frac32)(-\frac52)}{3!} = \frac{-\frac{15}{8}}{6} = -\frac{15}{48} = -\frac{5}{16} = -0.3125$.
:::

::: q mcq d2 id=mac-09 sec=4
Which is the general term of the Maclaurin series for $\cos x$?
- [ ] $\frac{(-1)^r x^{2r+1}}{(2r+1)!}$
- [x] $\frac{(-1)^r x^{2r}}{(2r)!}$
- [ ] $\frac{(-1)^{r+1} x^{2r}}{(2r)!}$
- [ ] $\frac{(-1)^r x^{2r}}{r!}$
--- explanation
With $r = 0$ the correct term gives $1$, and with $r = 1$ it gives $-\frac{x^2}{2}$. The first option is the sine term; the third starts with $-1$; the last has the wrong factorial ($r!$ instead of $(2r)!$), giving $-x^2$ for $r = 1$.
:::

::: q numeric d2 id=mac-10 sec=5 answer=1.3333 tol=0.001
Find the coefficient of $x^3$ in the Maclaurin series of $e^{2x}\ln(1+x)$.
--- explanation
$e^{2x} = 1 + 2x + 2x^2 + \cdots$ and $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3}$. Pairs giving $x^3$: $1 \times \frac{x^3}{3}$, $2x \times \left(-\frac{x^2}{2}\right)$, $2x^2 \times x$. Total $\frac13 - 1 + 2 = \frac43 \approx 1.3333$.
:::

::: q mcq d2 id=mac-11 sec=5 kind=detail
For which values of $x$ is the series for $\ln(1-3x)$ valid?
- [ ] $-\frac13 < x \le \frac13$
- [x] $-\frac13 \le x < \frac13$
- [ ] $-1 < x \le 1$
- [ ] $-3 < x \le 3$
--- explanation
Need $-1 < -3x \le 1$. Dividing by $-3$ reverses both inequalities: $\frac13 > x \ge -\frac13$. The first option forgets to reverse the inequalities; the third is the unsubstituted range; the last multiplies instead of dividing.
:::

::: q written d2 id=mac-12 sec=5 marks=6
(a) Show that $\ln\sqrt{\dfrac{1+x}{1-x}} = x + \dfrac{x^3}{3} + \dfrac{x^5}{5} + \cdots$ and state the values of $x$ for which this is valid.

(b) Hence find an approximation to $\ln 2$, giving your answer to 4 decimal places.
--- markscheme
- M1 Writes $\ln\sqrt{\frac{1+x}{1-x}} = \frac12\left[\ln(1+x) - \ln(1-x)\right]$.
- M1 Uses the series for $\ln(1+x)$ and substitutes $-x$ correctly for $\ln(1-x)$.
- A1 Even powers cancel and obtains $x + \frac{x^3}{3} + \frac{x^5}{5}$ convincingly (given answer).
- B1 Valid for $-1 < x < 1$.
- M1 Solves $\sqrt{\frac{1+x}{1-x}} = \sqrt2$ (or $\frac{1+x}{1-x} = 2$) to get $x = \frac13$ and uses $\ln\sqrt2 = \frac12\ln 2$.
- A1 $\ln 2 \approx 0.6930$.
--- model
(a) $\ln\sqrt{\frac{1+x}{1-x}} = \frac12\ln(1+x) - \frac12\ln(1-x)$. Now $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \cdots$ and $\ln(1-x) = -x - \frac{x^2}{2} - \frac{x^3}{3} - \frac{x^4}{4} - \frac{x^5}{5} - \cdots$. Subtracting, $\ln(1+x) - \ln(1-x) = 2x + \frac{2x^3}{3} + \frac{2x^5}{5} + \cdots$, and halving gives $x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots$. The first series needs $-1 < x \le 1$ and the second $-1 \le x < 1$, so the result is valid for $-1 < x < 1$.

(b) $\frac{1+x}{1-x} = 2$ gives $1 + x = 2 - 2x$, so $x = \frac13$, which is in the range of validity. Then $\ln\sqrt2 = \frac12\ln 2 \approx \frac13 + \frac{1}{81} + \frac{1}{1215} = 0.346502\ldots$, so $\ln 2 \approx 0.6930$.
--- explanation
The true value is $0.693147\ldots$, so three terms already give four correct decimal places. The series is $\operatorname{artanh} x$, met again with hyperbolic functions.
:::

::: q numeric d2 id=mac-13 sec=5 kind=detail answer=-0.125 tol=0.0001
In Worked example 3 and the composition method, what is the coefficient of $x^4$ in the Maclaurin series of $e^{\sin x}$?
--- explanation
$f^{(4)}(0) = -3$, and $\frac{-3}{4!} = -\frac18 = -0.125$. By composition: $\frac12 \times \left(-\frac{x^4}{3}\right) + \frac{x^4}{24} = -\frac{x^4}{6} + \frac{x^4}{24} = -\frac{x^4}{8}$.
:::

::: q numeric d2 id=mac-14 sec=6 answer=0.125 tol=0.0001
Let $f(x) = \ln(1 + e^x)$. Use differentiation to find the coefficient of $x^2$ in the Maclaurin series of $f(x)$.
--- explanation
$f'(x) = \frac{e^x}{1+e^x}$ and $f''(x) = \frac{e^x(1 + e^x) - e^x \cdot e^x}{(1+e^x)^2} = \frac{e^x}{(1+e^x)^2}$. So $f''(0) = \frac14$ and the coefficient is $\frac{1}{4 \times 2!} = \frac18$. (The series begins $\ln 2 + \frac{x}{2} + \frac{x^2}{8} + \cdots$.)
:::

::: q written d2 id=mac-15 sec=6 marks=6
Given $f(x) = \ln(\cos x)$, $-\frac{\pi}{2} < x < \frac{\pi}{2}$:

(a) show that $f''(x) = -\sec^2 x$;

(b) hence find the Maclaurin series of $f(x)$ up to and including the term in $x^4$.
--- markscheme
- M1 Chain rule: $f'(x) = \frac{-\sin x}{\cos x}$.
- A1 $f'(x) = -\tan x$, so $f''(x) = -\sec^2 x$ (given answer, convincingly shown).
- M1 Differentiates $-\sec^2 x$ to obtain $f'''(x) = -2\sec^2 x\tan x$.
- M1 Product rule for $f^{(4)}(x) = -4\sec^2 x\tan^2 x - 2\sec^4 x$ (or equivalent).
- A1 Values at $0$: $f(0) = 0$, $f'(0) = 0$, $f''(0) = -1$, $f'''(0) = 0$, $f^{(4)}(0) = -2$.
- A1 $f(x) = -\frac{x^2}{2} - \frac{x^4}{12}$.
--- model
(a) $f'(x) = \frac{1}{\cos x} \times (-\sin x) = -\tan x$, so $f''(x) = -\sec^2 x$.

(b) $f'''(x) = -2\sec x \cdot \sec x\tan x = -2\sec^2 x\tan x$. Then by the product rule $f^{(4)}(x) = -2\left(2\sec^2 x\tan x \cdot \tan x + \sec^2 x \cdot \sec^2 x\right) = -4\sec^2 x\tan^2 x - 2\sec^4 x$.

At $x = 0$: $f(0) = \ln 1 = 0$, $f'(0) = 0$, $f''(0) = -1$, $f'''(0) = 0$, $f^{(4)}(0) = -2$. So
$$\ln(\cos x) = 0 + 0 - \frac{1}{2!}x^2 + 0 - \frac{2}{4!}x^4 + \cdots = -\frac{x^2}{2} - \frac{x^4}{12} + \cdots.$$
--- explanation
Check: $\ln(\cos x)$ is even, so only even powers appear. A composition check: $\cos x - 1 = -\frac{x^2}{2} + \frac{x^4}{24}$, and $\ln(1+u) = u - \frac{u^2}{2}$ gives $-\frac{x^2}{2} + \frac{x^4}{24} - \frac{x^4}{8} = -\frac{x^2}{2} - \frac{x^4}{12}$.
:::

::: q numeric d2 id=mac-16 sec=6 kind=detail answer=16 tol=0
For $y = \tan x$, using $y' = 1 + y^2$ and differentiating repeatedly, what is the value of the fifth derivative $y^{(5)}$ at $x = 0$?
--- explanation
$y^{(5)} = 6(y'')^2 + 8y'y''' + 2yy^{(4)}$; at $0$ this is $0 + 8(1)(2) + 0 = 16$. That gives the coefficient $\frac{16}{120} = \frac{2}{15}$ of $x^5$.
:::

::: q numeric d1 id=mac-17 sec=7 answer=4.5 tol=0.001
Find $\displaystyle\lim_{x \to 0}\frac{1 - \cos 3x}{x^2}$.
--- explanation
$\cos 3x = 1 - \frac{9x^2}{2} + \cdots$, so $1 - \cos 3x = \frac{9x^2}{2} - \cdots$. Dividing by $x^2$ and letting $x \to 0$ gives $\frac92 = 4.5$.
:::

::: q numeric d2 id=mac-18 sec=7 answer=0.16667 tol=0.0005
Find $\displaystyle\lim_{x \to 0}\frac{e^x - 1 - x - \frac{x^2}{2}}{x^3}$, as a decimal to 4 decimal places.
--- explanation
The numerator is $\frac{x^3}{6} + \frac{x^4}{24} + \cdots$, so the quotient is $\frac16 + \frac{x}{24} + \cdots \to \frac16 \approx 0.1667$.
:::

::: q written d3 id=mac-19 sec=7 marks=5
Use Maclaurin series to find $\displaystyle\lim_{x \to 0}\frac{2\sin x - \sin 2x}{x^3}$. Verify your answer using l'Hôpital's rule.
--- markscheme
- M1 Uses $\sin x = x - \frac{x^3}{6} + \cdots$ and substitutes $2x$ correctly: $\sin 2x = 2x - \frac{8x^3}{6} + \cdots$.
- A1 Numerator $= \left(2x - \frac{x^3}{3}\right) - \left(2x - \frac{4x^3}{3}\right) + \cdots = x^3 + \cdots$.
- M1 Divides by $x^3$ and lets $x \to 0$.
- A1 Limit $= 1$.
- B1 Correct verification by l'Hôpital (three applications), reaching $\frac{-2\cos x + 8\cos 2x}{6} \to 1$.
--- model
$2\sin x = 2x - \frac{x^3}{3} + \frac{x^5}{60} - \cdots$ and $\sin 2x = 2x - \frac{(2x)^3}{6} + \frac{(2x)^5}{120} - \cdots = 2x - \frac43x^3 + \frac{4}{15}x^5 - \cdots$. So $2\sin x - \sin 2x = x^3 - \frac14x^5 + \cdots$ and
$$\frac{2\sin x - \sin 2x}{x^3} = 1 - \frac{x^2}{4} + \cdots \to 1 \text{ as } x \to 0.$$
L'Hôpital: the form is $\frac00$; differentiating top and bottom gives $\frac{2\cos x - 2\cos 2x}{3x^2}$, still $\frac00$; again, $\frac{-2\sin x + 4\sin 2x}{6x}$, still $\frac00$; again, $\frac{-2\cos x + 8\cos 2x}{6} \to \frac{6}{6} = 1$.
--- explanation
The $x$ terms cancel, so the expansions must reach $x^3$. The l'Hôpital route needs three differentiations, which shows why series are often quicker.
:::

::: q mcq d2 id=mac-20 sec=7 kind=detail
What can be said about $\displaystyle\lim_{x \to 0}\frac{x - \sin x}{x^4}$?
- [ ] It equals $\frac16$
- [ ] It equals $0$
- [x] It does not exist as a finite number
- [ ] It equals $\frac{1}{24}$
--- explanation
$x - \sin x = \frac{x^3}{6} - \cdots$, so the quotient is $\frac{1}{6x} + \cdots$. The numerator's leading power ($3$) is lower than the denominator's ($4$), so the expression grows without bound (towards $+\infty$ from the right and $-\infty$ from the left). $\frac16$ would be the limit with $x^3$ in the denominator.
:::

::: q numeric d1 id=mac-21 sec=8 answer=0.18267 tol=0.0001
Use the series for $\ln(1+x)$ up to and including the term in $x^3$ to estimate $\ln 1.2$.
--- explanation
$0.2 - \frac{0.04}{2} + \frac{0.008}{3} = 0.2 - 0.02 + 0.002667 = 0.182667$. The true value is $0.182322$; the estimate is too large, by less than the first omitted term $\frac{0.2^4}{4} = 0.0004$, as the alternating-series rule predicts.
:::

::: q numeric d2 id=mac-22 sec=8 answer=0.46146 tol=0.0001
Using the first three non-zero terms of the series for $e^{-x^2}$, estimate $\displaystyle\int_0^{0.5} e^{-x^2}\,dx$.
--- explanation
$e^{-x^2} \approx 1 - x^2 + \frac{x^4}{2}$, so the integral is about $\left[x - \frac{x^3}{3} + \frac{x^5}{10}\right]_0^{0.5} = 0.5 - 0.041667 + 0.003125 = 0.461458$. The true value is $0.461281$.
:::

::: q mcq d2 id=mac-23 sec=8
Which is a valid way to approximate $\ln 3$ using Maclaurin series?
- [ ] Put $x = 2$ in $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$
- [x] Put $x = \frac12$ in $2\left(x + \frac{x^3}{3} + \frac{x^5}{5} + \cdots\right)$
- [ ] Put $x = 3$ in $(x - 1) - \frac{(x-1)^2}{2} + \cdots$
- [ ] Put $x = -2$ in $-x - \frac{x^2}{2} - \frac{x^3}{3} - \cdots$, the series for $\ln(1-x)$
--- explanation
$\frac{1 + \frac12}{1 - \frac12} = 3$ and $x = \frac12$ is inside $-1 < x < 1$; three terms give $1.0958$ against $1.0986$. $x = 2$ is outside $-1 < x \le 1$, so that series diverges. The Taylor series of $\ln x$ about $1$ is valid only for $0 < x \le 2$. $\ln(1-x)$ at $x = -2$ is $\ln 3$, but that series needs $-1 \le x < 1$, so it diverges at $x = -2$.
:::

::: q mcq d2 id=mac-24 sec=9 kind=detail
A question says: "Use differentiation to find the first three non-zero terms of the Maclaurin series for $e^{3x}$." What is the best response?
- [ ] Write down $1 + 3x + \frac92x^2$ from the standard series, since it is quicker
- [x] Differentiate to get $f^{(r)}(x) = 3^r e^{3x}$, evaluate at $0$ and substitute into the Maclaurin formula
- [ ] Use l'Hôpital's rule
- [ ] Give the general term only
--- explanation
The named method earns the marks; writing down the standard series may score nothing even though the answer is right. Use the standard series only as a check.
:::

::: q mcq d2 id=mac-25 sec=10
Which is the Taylor series of $\ln x$ about $x = 1$, and where is it valid?
- [x] $(x-1) - \frac{(x-1)^2}{2} + \frac{(x-1)^3}{3} - \cdots$, for $0 < x \le 2$
- [ ] $(x-1) - \frac{(x-1)^2}{2!} + \frac{(x-1)^3}{3!} - \cdots$, for $0 < x \le 2$
- [ ] $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$, for $-1 < x \le 1$
- [ ] $(x-1) - \frac{(x-1)^2}{2} + \cdots$, for all $x > 0$
--- explanation
Replacing $x$ by $x - 1$ in the logarithm series gives the first option; the range $-1 < x - 1 \le 1$ becomes $0 < x \le 2$. The second has spurious factorials; the third is the series for $\ln(1+x)$, not $\ln x$; the last has the wrong range, since the series diverges for $x > 2$.
:::

::: q numeric d3 id=mac-26 sec=10 answer=3.6945 tol=0.001
Find the coefficient of $(x - 2)^2$ in the Taylor series of $e^x$ about $x = 2$, to 4 decimal places.
--- explanation
Every derivative of $e^x$ is $e^x$, so the coefficient is $\frac{f''(2)}{2!} = \frac{e^2}{2} \approx 3.6945$.
:::
