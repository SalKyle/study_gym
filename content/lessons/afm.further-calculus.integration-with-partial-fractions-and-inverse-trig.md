---
id: afm.further-calculus.integration-with-partial-fractions-and-inverse-trig
title: Integration with partial fractions and inverse trig
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Differentiate $\arcsin x$, $\arccos x$ and $\arctan x$ from first principles of implicit differentiation, state where each derivative is valid, and differentiate composite and product forms with the chain and product rules.
- Prove and use the standard integrals $\int\frac{1}{a^2+x^2}\,dx = \frac1a\arctan\frac xa + c$ and $\int\frac{1}{\sqrt{a^2-x^2}}\,dx = \arcsin\frac xa + c$, and adapt them when the coefficient of $x^2$ is not $1$.
- Integrate $\frac{1}{px^2+qx+r}$ and $\frac{1}{\sqrt{r+qx-px^2}}$ by completing the square, and split a linear numerator into a logarithm part and an inverse trigonometric part.
- Decompose rational functions with a linear factor and a quadratic factor of the form $ax^2 + c$ into partial fractions, using a linear numerator over the quadratic, and integrate the result.
- Choose a trigonometric substitution ($x = a\sin\theta$ or $x = a\tan\theta$) for integrands associated with $a^2 - x^2$ and $a^2 + x^2$, and carry it through including the limits.
- Evaluate definite and improper integrals of these types exactly, as combinations of logarithms and multiples of $\pi$, set out the way mark schemes reward.

# Prerequisites
- The inverse trigonometric functions $\arcsin$, $\arccos$ and $\arctan$: their domains, ranges and graphs (A-level Mathematics).
- Implicit differentiation, the chain rule and the product rule (A-level Mathematics).
- Partial fractions with distinct and repeated linear factors, and polynomial division (A-level Mathematics).
- Integration by substitution, including changing limits, and the identities $1 + \tan^2\theta = \sec^2\theta$ and $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$ (A-level Mathematics).
- Helpful: the lesson *Improper integrals*, for integrals over an infinite range.

# Why this topic matters
A-level Mathematics teaches you to integrate a rational function when its denominator splits into linear factors: $\frac{1}{x^2 - 1} = \frac12\left(\frac{1}{x-1} - \frac{1}{x+1}\right)$, and each piece integrates to a logarithm. But what about $\frac{1}{x^2 + 1}$? Its denominator never vanishes for real $x$ and does not factorise over the real numbers. No combination of logarithms of linear factors will do. The function is perfectly well behaved, its graph is a smooth bell shape, and the area beneath it is finite. Its integral needs a new function: the inverse tangent.

This lesson completes the toolkit for integrating rational functions and their square root cousins. With it, together with A-level partial fractions, you can integrate **any** rational function whose denominator factorises into linear and quadratic pieces, which over the real numbers is every polynomial. That is a striking fact: logarithms and inverse tangents are all you ever need.

Why should a future computer scientist care?
- **Signal processing and control.** Transfer functions are rational functions; inverse Laplace transforms and frequency responses are calculated by exactly this partial fraction decomposition, with quadratic factors giving the oscillating parts.
- **Probability.** The Cauchy distribution has density $\frac{1}{\pi(1 + x^2)}$, and its cumulative distribution function is $\frac12 + \frac1\pi\arctan x$. It is the standard example of a distribution with no mean, which matters in robust statistics.
- **Computing $\pi$.** The series for $\arctan x$, found by integrating $\frac{1}{1+x^2}$ term by term, gave the first efficient ways of computing $\pi$ by hand, and Machin-type formulas are still used to test supercomputers.
- **Geometry.** The area of a circle, $\pi r^2$, comes from integrating $\sqrt{r^2 - x^2}$ with the substitution $x = r\sin\theta$, one of the substitutions in this lesson.

**Where it is examined.** All of this is compulsory core content.
- **AQA 7367**, compulsory content section E (Further calculus): item E4, "Integrate using partial fractions (extend to quadratic factors $ax^2 + c$ in the denominator)"; item E5, "Differentiate inverse trigonometric functions"; and item E6, "Integrate functions of the form $(a^2 - x^2)^{-1/2}$ and $(a^2 + x^2)^{-1}$ and be able to choose trigonometric substitutions to integrate associated functions".
- **Edexcel 9FM0**, Core Pure topic 5 (Further calculus), with the same three items; in the Pearson textbooks they are in Core Pure 2, chapter 3, "Methods in calculus".
- **OCR H245**, Pure Core section 4.08 (Calculus), with the same content.

The related integrals of $(x^2 + a^2)^{-1/2}$ and $(x^2 - a^2)^{-1/2}$, which give inverse **hyperbolic** functions, belong to the hyperbolic functions topic; they are previewed in the final teaching section.

Questions range from a 3-mark "find $\int\frac{1}{9 + 4x^2}\,dx$" to 8-mark multi-step problems: partial fractions with a quadratic factor, then a definite integral to be given in the form $a\ln b + c\pi$, sometimes then used in a volume of revolution or a mean value.

Pause and predict: $\frac{d}{dx}(\arctan x)$ is a rational function. Without looking ahead, can you guess which one? Hint: think about which integral this lesson is built around.

# Differentiating the inverse trigonometric functions
**Answer to the prediction.** $\frac{d}{dx}(\arctan x) = \frac{1}{1 + x^2}$. That is the whole reason $\arctan$ appears when we integrate $\frac{1}{1+x^2}$. Here is the proof, and the corresponding results for $\arcsin$ and $\arccos$.

**Reminder of the definitions.** Each trigonometric function is many to one, so to invert it we restrict its domain to a "principal" branch on which it is one to one.
- $y = \arcsin x$ means $\sin y = x$ with $-\frac\pi2 \le y \le \frac\pi2$; the domain is $-1 \le x \le 1$.
- $y = \arccos x$ means $\cos y = x$ with $0 \le y \le \pi$; the domain is $-1 \le x \le 1$.
- $y = \arctan x$ means $\tan y = x$ with $-\frac\pi2 < y < \frac\pi2$; the domain is all real $x$.

**Derivative of $\arcsin x$.** Let $y = \arcsin x$, so $\sin y = x$. Differentiate implicitly with respect to $x$:
$$\cos y\,\frac{dy}{dx} = 1 \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{1}{\cos y}.$$
We want the answer in terms of $x$. Since $\sin^2 y + \cos^2 y = 1$, $\cos y = \pm\sqrt{1 - \sin^2 y} = \pm\sqrt{1 - x^2}$. Which sign? On the principal range $-\frac\pi2 \le y \le \frac\pi2$, $\cos y \ge 0$, so we take the positive root:
$$\frac{d}{dx}(\arcsin x) = \frac{1}{\sqrt{1 - x^2}}, \qquad -1 < x < 1.$$
At $x = \pm1$, $\cos y = 0$ and the derivative does not exist: the graph of $\arcsin$ has vertical tangents at its end points. The choice of sign is a mark in a "prove" question. Say why $\cos y \ge 0$.

**Derivative of $\arccos x$.** Let $y = \arccos x$, so $\cos y = x$. Then $-\sin y\,\frac{dy}{dx} = 1$, so $\frac{dy}{dx} = -\frac{1}{\sin y}$. On $0 \le y \le \pi$, $\sin y \ge 0$, so $\sin y = \sqrt{1 - x^2}$ and
$$\frac{d}{dx}(\arccos x) = -\frac{1}{\sqrt{1 - x^2}}, \qquad -1 < x < 1.$$
A quicker route: $\arcsin x + \arccos x = \frac\pi2$ for all $x$ in $[-1, 1]$ (the two angles are complementary in a right-angled triangle, and the identity extends to negative $x$). Differentiating a constant gives $0$, so the two derivatives are negatives of each other. Conversely, since the derivatives sum to $0$, the sum is constant, and putting $x = 0$ shows the constant is $\frac\pi2$.

**Derivative of $\arctan x$.** Let $y = \arctan x$, so $\tan y = x$. Then
$$\sec^2 y\,\frac{dy}{dx} = 1 \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{1}{\sec^2 y} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}.$$
No sign choice is needed here, because $\sec^2 y = 1 + \tan^2 y$ exactly. The result holds for every real $x$.

The visual shows $\arcsin x$ with a tangent you can slide along it. Watch how the gradient behaves as you approach the ends.

::: viz plot x=-1:1 y=-2.5:2.5 | The curve $y = \arcsin x$ (first curve), its gradient function $\frac{1}{\sqrt{1-x^2}}$ (second curve) and the tangent at $x = p$ (third line). Drag $p$ from $0$ towards $1$: the tangent steepens without limit and the gradient curve shoots upwards, because $\sqrt{1 - p^2} \to 0$. The gradient is least, exactly $1$, at $p = 0$, and it is the same at $p$ and $-p$.
y = asin(x)
d = 1/sqrt(1-x^2)
T = asin(p) + (x-p)/sqrt(1-p^2)
param p = 0.5 [-0.95, 0.95]
:::

**Composite functions.** Combine with the chain rule. If $u$ is a function of $x$,
$$\frac{d}{dx}\arcsin u = \frac{u'}{\sqrt{1 - u^2}}, \qquad \frac{d}{dx}\arctan u = \frac{u'}{1 + u^2}.$$
For example:
- $\frac{d}{dx}\arcsin(3x) = \frac{3}{\sqrt{1 - 9x^2}}$, valid for $|x| < \frac13$.
- $\frac{d}{dx}\arctan\left(\frac x2\right) = \frac{\frac12}{1 + \frac{x^2}{4}} = \frac{2}{4 + x^2}$. Multiply top and bottom by $4$ to clear the fraction; this tidy form is exactly what we need in the next section.
- $\frac{d}{dx}\arctan(e^x) = \frac{e^x}{1 + e^{2x}}$.

A common error is to write $\frac{d}{dx}\arcsin(3x) = \frac{1}{\sqrt{1 - 9x^2}}$, forgetting the factor $3$ from the chain rule; another is to write $\frac{1}{\sqrt{1 - 3x^2}}$, forgetting to square the $3$. Both come from treating $\arcsin(3x)$ as if it were $\arcsin x$ with $x$ replaced in only some places.

**Products.** By the product rule,
$$\frac{d}{dx}\left(x\arcsin x\right) = \arcsin x + \frac{x}{\sqrt{1 - x^2}}.$$
At $x = \frac12$ this is $\frac\pi6 + \frac{1/2}{\sqrt3/2} = \frac\pi6 + \frac{1}{\sqrt3} \approx 1.101$. Products like this appear when you integrate $\arcsin x$ or $\arctan x$ by parts, as in the next section.

**An alternative proof by the inverse function rule.** For any one to one differentiable function, $\frac{dx}{dy} = 1 \Big/ \frac{dy}{dx}$. Since $x = \tan y$ has $\frac{dx}{dy} = \sec^2 y$, $\frac{dy}{dx} = \frac{1}{\sec^2 y}$, as before. Geometrically, the graph of an inverse function is the reflection of the original in $y = x$, and reflection swaps the roles of rise and run, so gradients become reciprocals. Where $\sin$ has gradient $0$ (at $\pm\frac\pi2$), $\arcsin$ has a vertical tangent.

Pause and predict: since $\frac{d}{dx}\arctan\frac{x}{2} = \frac{2}{4 + x^2}$, what is $\int\frac{1}{4 + x^2}\,dx$? Be careful with the constant.

# The two standard integrals
**Answer to the prediction.** Dividing by $2$: $\int\frac{1}{4 + x^2}\,dx = \frac12\arctan\frac x2 + c$.

**The results.** For a constant $a > 0$,
$$\int\frac{1}{a^2 + x^2}\,dx = \frac1a\arctan\frac{x}{a} + c, \qquad \int\frac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\frac xa + c \quad(|x| < a).$$
These are in the formula booklets for all three boards, but you must be able to prove them, because "show that" and "prove" questions ask for exactly this, and because the methods of proof are the methods you will use on harder integrals.

**Proof 1: by differentiating the answer.** By the chain rule,
$$\frac{d}{dx}\left(\frac1a\arctan\frac xa\right) = \frac1a\cdot\frac{\frac1a}{1 + \frac{x^2}{a^2}} = \frac{1}{a^2}\cdot\frac{a^2}{a^2 + x^2} = \frac{1}{a^2 + x^2},$$
$$\frac{d}{dx}\left(\arcsin\frac xa\right) = \frac{\frac1a}{\sqrt{1 - \frac{x^2}{a^2}}} = \frac{1}{a}\cdot\frac{a}{\sqrt{a^2 - x^2}} = \frac{1}{\sqrt{a^2 - x^2}},$$
using $\sqrt{1 - \frac{x^2}{a^2}} = \frac{\sqrt{a^2 - x^2}}{a}$ for $a > 0$. Since differentiating gives back the integrand, the integrals are correct.

**Proof 2: by substitution.** This proof explains where the answers come from. For the first integral put $x = a\tan\theta$, so $dx = a\sec^2\theta\,d\theta$ and $a^2 + x^2 = a^2(1 + \tan^2\theta) = a^2\sec^2\theta$:
$$\int\frac{a\sec^2\theta}{a^2\sec^2\theta}\,d\theta = \int\frac1a\,d\theta = \frac\theta a + c = \frac1a\arctan\frac xa + c.$$
For the second put $x = a\sin\theta$ with $-\frac\pi2 \le \theta \le \frac\pi2$, so $dx = a\cos\theta\,d\theta$ and $\sqrt{a^2 - x^2} = \sqrt{a^2\cos^2\theta} = a\cos\theta$ (positive, because $\cos\theta \ge 0$ on that range):
$$\int\frac{a\cos\theta}{a\cos\theta}\,d\theta = \theta + c = \arcsin\frac xa + c.$$
The substitution is chosen so that a Pythagorean identity collapses the awkward expression into a single square.

**Notice where the $\frac1a$ goes.** The arctan result has a factor $\frac1a$ in front; the arcsin result does **not**. The reason is visible in Proof 2: in the arctan case the $a$ from $dx$ cancels only one of the two $a$s from $a^2\sec^2\theta$; in the arcsin case the $a$ from $dx$ cancels the single $a$ from the square root. Getting this wrong is the commonest error in the whole topic. A dimension check helps: if $x$ and $a$ are lengths, $\frac{1}{a^2 + x^2}\,dx$ has units of $\frac{1}{\text{length}}$, so the answer needs a $\frac1a$; $\frac{1}{\sqrt{a^2 - x^2}}\,dx$ is dimensionless, and so is $\arcsin$.

**When the coefficient of $x^2$ is not $1$.** Take out the coefficient first so the integral matches the standard form.
$$\int\frac{1}{9 + 4x^2}\,dx = \frac14\int\frac{1}{\frac94 + x^2}\,dx = \frac14\cdot\frac{1}{3/2}\arctan\frac{x}{3/2} + c = \frac16\arctan\frac{2x}{3} + c.$$
For the square root version, the factor comes out as a square root:
$$\int\frac{1}{\sqrt{25 - 4x^2}}\,dx = \int\frac{1}{2\sqrt{\frac{25}{4} - x^2}}\,dx = \frac12\arcsin\frac{x}{5/2} + c = \frac12\arcsin\frac{2x}{5} + c.$$
Alternatively, substitute $u = 2x$ directly: $du = 2\,dx$ and $\int\frac{1}{\sqrt{25 - u^2}}\cdot\frac{du}{2} = \frac12\arcsin\frac u5 + c$. Both routes give the same answer; choose whichever you are less likely to get wrong. Always check by differentiating.

**Integrating the inverse functions themselves.** By parts, with $u = \arctan x$ and $v' = 1$:
$$\int\arctan x\,dx = x\arctan x - \int\frac{x}{1 + x^2}\,dx = x\arctan x - \frac12\ln(1 + x^2) + c.$$
Similarly $\int\arcsin x\,dx = x\arcsin x + \sqrt{1 - x^2} + c$. The trick of writing the integrand as $1 \times (\text{function})$ is the same one used for $\int\ln x\,dx$.

The visual shows $\frac{1}{a^2 + x^2}$ and its integral from $0$. Change $a$ and watch what happens to the total area.

::: viz plot x=0:10 y=0:2.2 | The curve $y = \frac{1}{a^2 + x^2}$, its area function $F = \frac1a\arctan\frac xa$ from $0$ to $x$, and the limit level $\frac{\pi}{2a}$. Start at $a = 1$: the area approaches $\frac\pi2 \approx 1.571$ but never reaches it. Now halve $a$ to $0.5$: the curve becomes four times taller and half as wide, so the total area doubles to $\pi$. The factor $\frac1a$ in front of $\arctan$ is exactly this effect.
y = 1/(a^2+x^2)
F = atan(x/a)/a
L = pi/(2*a)
param a = 1 [0.5, 3]
:::

Pause and predict: $x^2 + 6x + 13$ does not factorise (its discriminant is $36 - 52 < 0$). How could you rewrite it so that $\int\frac{1}{x^2 + 6x + 13}\,dx$ becomes one of the standard forms?

# Completing the square and splitting the numerator
**Answer to the prediction.** Complete the square: $x^2 + 6x + 13 = (x + 3)^2 + 4$. With $u = x + 3$ the integral is $\int\frac{du}{u^2 + 4} = \frac12\arctan\frac{x + 3}{2} + c$.

**Quadratic denominators with no real roots.** Any quadratic $px^2 + qx + r$ with $p > 0$ and negative discriminant can be written as $p\left((x + h)^2 + k^2\right)$ with $k > 0$. Then
$$\int\frac{dx}{p\left((x+h)^2 + k^2\right)} = \frac{1}{pk}\arctan\frac{x + h}{k} + c.$$
The substitution $u = x + h$ is just a translation, so $du = dx$ and nothing else changes. In practice nobody writes the substitution; you complete the square and read off the answer. For example,
$$\int\frac{dx}{x^2 - 6x + 13} = \int\frac{dx}{(x - 3)^2 + 4} = \frac12\arctan\frac{x - 3}{2} + c,$$
and over $[1, 5]$ this gives $\frac12\left(\arctan 1 - \arctan(-1)\right) = \frac12\cdot\frac\pi2 = \frac\pi4$.

**Square roots of quadratics with a negative $x^2$ coefficient.** Similarly, $r + qx - x^2$ can be written as $k^2 - (x - h)^2$, giving an arcsin. For $8 + 2x - x^2$:
$$8 + 2x - x^2 = -(x^2 - 2x) + 8 = -\left((x - 1)^2 - 1\right) + 8 = 9 - (x - 1)^2,$$
so
$$\int\frac{dx}{\sqrt{8 + 2x - x^2}} = \arcsin\frac{x - 1}{3} + c, \qquad -2 < x < 4.$$
The domain matters: the square root is real only where $9 - (x - 1)^2 > 0$, that is $-2 < x < 4$. A definite integral outside that range is meaningless.

**What if the discriminant is positive or zero?** Then the quadratic factorises over the real numbers, and you should use partial fractions with linear factors (A-level Mathematics), giving logarithms. For example $x^2 - 6x + 5 = (x-1)(x-5)$, and completing the square gives $(x - 3)^2 - 4$, a **difference** of squares, not a sum. A sum of squares gives arctan; a difference of squares gives logarithms. Check the discriminant first and you will never confuse the two.

**A linear numerator: split into "derivative of the denominator" plus a constant.** For $\int\frac{px + q}{x^2 + bx + c}\,dx$ with a non-factorising denominator, write the numerator as a multiple of the denominator's derivative plus a constant:
$$px + q = \lambda(2x + b) + \mu.$$
The first part integrates to $\lambda\ln(x^2 + bx + c)$ (no modulus needed, since the quadratic is always positive); the second part is $\mu$ times an arctan integral after completing the square.

**Example.** $\int\frac{3x + 5}{x^2 + 4x + 13}\,dx$. The derivative of the denominator is $2x + 4$. Write $3x + 5 = \frac32(2x + 4) - 1$: check, $\frac32(2x + 4) = 3x + 6$, and $3x + 6 - 1 = 3x + 5$. So
$$\int\frac{3x + 5}{x^2 + 4x + 13}\,dx = \frac32\int\frac{2x + 4}{x^2 + 4x + 13}\,dx - \int\frac{dx}{(x + 2)^2 + 9} = \frac32\ln(x^2 + 4x + 13) - \frac13\arctan\frac{x + 2}{3} + c.$$
This "split the numerator" step is the single most important technique in the topic, because partial fractions with a quadratic factor always produce a term of this shape.

**Why it works.** The numerator $px + q$ has two degrees of freedom. The derivative of the denominator provides one direction ($2x + b$), which integrates to a logarithm; a constant provides the other, which integrates to an arctan. Every linear numerator is a combination of the two, so every such integral is a logarithm plus an arctan. You can find $\lambda$ by matching the $x$ coefficients ($p = 2\lambda$) and then $\mu$ by matching the constants ($q = \lambda b + \mu$).

**A linear numerator over the square root of a quadratic.** The same idea works with square roots. For example
$$\int\frac{x}{\sqrt{4 - x^2}}\,dx = -\sqrt{4 - x^2} + c$$
by the reverse chain rule (the numerator is a multiple of the derivative of $4 - x^2$), while $\int\frac{1}{\sqrt{4 - x^2}}\,dx = \arcsin\frac x2 + c$. So $\int\frac{x + 3}{\sqrt{4 - x^2}}\,dx = -\sqrt{4 - x^2} + 3\arcsin\frac x2 + c$. Spot the derivative of the inside and peel it off first.

Pause and predict: what form of partial fractions should you use for $\frac{6}{(x + 1)(x^2 + 2)}$? How many unknown constants will there be?

# Partial fractions with a quadratic factor
**Answer to the prediction.** $\frac{A}{x+1} + \frac{Bx + C}{x^2 + 2}$, with three unknowns. The degree of the denominator is $3$, so three constants are needed; the quadratic factor gets a **linear** numerator.

**The rule for the numerator.** In partial fractions, each factor of the denominator gets a numerator of degree one less than the factor:
- a linear factor $(px + q)$ gets a constant numerator: $\frac{A}{px + q}$;
- a repeated linear factor $(px + q)^2$ gets $\frac{A}{px+q} + \frac{B}{(px+q)^2}$;
- an irreducible quadratic factor $(ax^2 + c)$, with $a$ and $c$ of the same sign, gets a linear numerator: $\frac{Bx + C}{ax^2 + c}$.

**Why a linear numerator?** Count unknowns. A proper rational function with denominator of degree $n$ has a numerator with $n$ coefficients, so the decomposition must have $n$ free constants for it to be able to match every possible numerator. A quadratic factor contributes $2$ to the degree, so it needs $2$ constants: $Bx + C$. If you used only $\frac{B}{x^2 + 2}$ you would have too few constants, and the equations for them would usually be inconsistent. This is a favourite multiple choice trap and a frequent loss of the first M1 in written answers.

**Finding the constants.** Multiply through by the denominator and either substitute convenient values of $x$ or compare coefficients. Usually a mixture is quickest: substitute the root of the linear factor to get $A$ at once, then compare coefficients of $x^2$ and of the constant term. The steps visual works through the example from the prediction.

::: viz steps | Decompose $\dfrac{6}{(x+1)(x^2+2)}$ and integrate. Try each step yourself before revealing it.
**Step 1. Choose the form.** The linear factor gets a constant, the quadratic factor gets a linear numerator: $\dfrac{6}{(x+1)(x^2+2)} \equiv \dfrac{A}{x+1} + \dfrac{Bx + C}{x^2+2}$.
--- step
**Step 2. Clear the denominator.** $6 \equiv A(x^2 + 2) + (Bx + C)(x + 1)$.
--- step
**Step 3. Substitute $x = -1$.** $6 = 3A$, so $A = 2$.
--- step
**Step 4. Compare coefficients.** $x^2$: $0 = A + B$, so $B = -2$. Constants: $6 = 2A + C$, so $C = 2$. Check with the $x$ coefficient: $0 = B + C = -2 + 2$. Correct.
--- step
**Step 5. Write the decomposition.** $\dfrac{6}{(x+1)(x^2+2)} = \dfrac{2}{x+1} + \dfrac{2 - 2x}{x^2+2} = \dfrac{2}{x+1} - \dfrac{2x}{x^2+2} + \dfrac{2}{x^2+2}$.
--- step
**Step 6. Integrate each piece.** $2\ln|x+1| - \ln(x^2+2) + 2\cdot\dfrac{1}{\sqrt2}\arctan\dfrac{x}{\sqrt2} + c = \ln\dfrac{(x+1)^2}{x^2+2} + \sqrt2\arctan\dfrac{x}{\sqrt2} + c$.
:::

Notice how Step 5 used the "split the numerator" idea from the previous section: $\frac{2 - 2x}{x^2 + 2}$ is $-1$ times $\frac{2x}{x^2+2}$ (a logarithm) plus $\frac{2}{x^2 + 2}$ (an arctan). Every quadratic factor $ax^2 + c$ in this specification has no $x$ term, so the split is especially easy: $\frac{Bx}{ax^2 + c}$ gives $\frac{B}{2a}\ln(ax^2 + c)$ and $\frac{C}{ax^2 + c}$ gives an arctan.

**A quadratic factor with $a \ne 1$.** For $\frac{C}{ax^2 + c}$ take out $a$: $\frac{C}{a}\cdot\frac{1}{x^2 + \frac ca}$. For instance
$$\int\frac{4}{2x^2 + 3}\,dx = 2\int\frac{dx}{x^2 + \frac32} = 2\cdot\sqrt{\frac23}\arctan\left(x\sqrt{\frac23}\right) + c = \frac{2\sqrt6}{3}\arctan\frac{\sqrt6\,x}{3} + c.$$

**Improper rational functions: divide first.** If the degree of the numerator is at least the degree of the denominator, divide first. For example
$$\frac{x^3 + 2x}{x^2 + 1} = x + \frac{x}{x^2 + 1},$$
so its integral is $\frac{x^2}{2} + \frac12\ln(x^2 + 1) + c$. Partial fractions applied without dividing first gives equations with no solution, and the examiner will award nothing for the decomposition.

**Sums and differences of squares.** It is worth saying once more because it is the classic slip: $x^2 + 9$ is irreducible and gets $\frac{Bx + C}{x^2 + 9}$, leading to an arctan; $x^2 - 9 = (x - 3)(x + 3)$ factorises and gets $\frac{A}{x - 3} + \frac{B}{x + 3}$, leading to logarithms. The specification's "$ax^2 + c$" means $a$ and $c$ have the same sign. If they have opposite signs, the quadratic factorises.

**Two quadratic factors.** The same rule extends to products such as $\frac{1}{(x^2 + 1)(x^2 + 4)}$. Here a shortcut is available because only $x^2$ appears: treat $x^2$ as a single variable $u$ and decompose $\frac{1}{(u + 1)(u + 4)} = \frac13\left(\frac{1}{u + 1} - \frac{1}{u + 4}\right)$, so
$$\frac{1}{(x^2+1)(x^2+4)} = \frac13\left(\frac{1}{x^2 + 1} - \frac{1}{x^2 + 4}\right),$$
and each piece integrates to an arctan. This idea appears in harder questions and in improper integrals.

Pause and predict: what substitution would turn $\int\sqrt{9 - x^2}\,dx$ into a trigonometric integral? What does the answer represent geometrically when the limits are $-3$ and $3$?

# Choosing a trigonometric substitution
**Answer to the prediction.** $x = 3\sin\theta$. Over $[-3, 3]$ the integral is the area of a semicircle of radius $3$, which is $\frac{9\pi}{2}$.

The specification asks you to "choose trigonometric substitutions to integrate associated functions". The standard integrals worked because a substitution turned $a^2 - x^2$ or $a^2 + x^2$ into a perfect square. The same substitutions handle a whole family of related integrands.

| Expression in the integrand | Substitution | Identity used | Result |
|---|---|---|---|
| $\sqrt{a^2 - x^2}$ or $(a^2 - x^2)^{n/2}$ | $x = a\sin\theta$ | $1 - \sin^2\theta = \cos^2\theta$ | $a\cos\theta$ |
| $a^2 + x^2$ or $(a^2 + x^2)^n$ | $x = a\tan\theta$ | $1 + \tan^2\theta = \sec^2\theta$ | $a^2\sec^2\theta$ |
| $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ (or a hyperbolic substitution) | $\sec^2\theta - 1 = \tan^2\theta$ | $a\tan\theta$ |

The third row is included for completeness; questions on it usually belong to the hyperbolic functions topic.

**How to read the triangle.** For $x = a\sin\theta$, draw a right-angled triangle with angle $\theta$, hypotenuse $a$ and opposite side $x$. Pythagoras gives the adjacent side $\sqrt{a^2 - x^2}$. Then you can read off every trigonometric function of $\theta$ in terms of $x$: $\cos\theta = \frac{\sqrt{a^2 - x^2}}{a}$, $\tan\theta = \frac{x}{\sqrt{a^2 - x^2}}$. This is how you convert an answer in $\theta$ back to $x$ for an indefinite integral.

::: viz svg | The reference triangle for $x = a\sin\theta$. Read off $\cos\theta$ and $\tan\theta$ in terms of $x$, then redraw it for $x = a\tan\theta$ (opposite $x$, adjacent $a$, hypotenuse $\sqrt{a^2 + x^2}$).
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2">
<polygon points="40,170 260,170 260,40"/>
<polyline points="245,170 245,155 260,155" stroke-width="1.5"/>
<path d="M 80 170 A 40 40 0 0 0 76 152" stroke-width="1.5"/>
<text x="88" y="162" fill="currentColor" stroke="none" font-size="16">θ</text>
<text x="130" y="95" fill="currentColor" stroke="none" font-size="16">a</text>
<text x="270" y="110" fill="currentColor" stroke="none" font-size="16">x</text>
<text x="110" y="192" fill="currentColor" stroke="none" font-size="16">√(a² − x²)</text>
</svg>
:::

**Example: the area of a circle.** Find $\int_{-a}^{a}\sqrt{a^2 - x^2}\,dx$. Put $x = a\sin\theta$, $dx = a\cos\theta\,d\theta$; $x = -a$ gives $\theta = -\frac\pi2$ and $x = a$ gives $\theta = \frac\pi2$. Then
$$\int_{-\pi/2}^{\pi/2} a\cos\theta\cdot a\cos\theta\,d\theta = a^2\int_{-\pi/2}^{\pi/2}\frac{1 + \cos 2\theta}{2}\,d\theta = a^2\left[\frac\theta2 + \frac{\sin 2\theta}{4}\right]_{-\pi/2}^{\pi/2} = \frac{\pi a^2}{2}.$$
That is the area of a semicircle, so the area of the whole circle is $\pi a^2$. This is the proof of the formula you have used since primary school, and it needs this lesson's substitution.

**Example: a power of $a^2 + x^2$ in the denominator.** For $\int\frac{dx}{(1 + x^2)^2}$, partial fractions cannot help (the factor is already irreducible) and the standard result does not apply (there is a square). Put $x = \tan\theta$: $dx = \sec^2\theta\,d\theta$ and $(1 + x^2)^2 = \sec^4\theta$, so
$$\int\frac{\sec^2\theta}{\sec^4\theta}\,d\theta = \int\cos^2\theta\,d\theta = \frac\theta2 + \frac{\sin 2\theta}{4} + c.$$
To return to $x$, use $\sin 2\theta = 2\sin\theta\cos\theta = \frac{2\tan\theta}{1 + \tan^2\theta} = \frac{2x}{1 + x^2}$, giving
$$\int\frac{dx}{(1 + x^2)^2} = \frac12\arctan x + \frac{x}{2(1 + x^2)} + c.$$
Differentiate to check: $\frac{1}{2(1 + x^2)} + \frac{(1 + x^2) - 2x^2}{2(1 + x^2)^2} = \frac{(1 + x^2) + 1 - x^2}{2(1 + x^2)^2} = \frac{1}{(1+x^2)^2}$. Correct.

**Example: a power of $x$ over the square root.** For $\int\frac{x^2}{\sqrt{1 - x^2}}\,dx$, put $x = \sin\theta$: the integrand becomes $\frac{\sin^2\theta}{\cos\theta}\cdot\cos\theta = \sin^2\theta$, which integrates to $\frac\theta2 - \frac{\sin 2\theta}{4}$. In $x$, $\sin 2\theta = 2x\sqrt{1 - x^2}$, so the answer is $\frac12\arcsin x - \frac12x\sqrt{1 - x^2} + c$.

**When not to use a trigonometric substitution.** If the numerator contains the derivative of what is inside the root or bracket, a simpler substitution or the reverse chain rule is quicker: $\int\frac{x}{\sqrt{1 - x^2}}\,dx = -\sqrt{1 - x^2} + c$ and $\int\frac{x}{1 + x^2}\,dx = \frac12\ln(1 + x^2) + c$. Look for the easy route first; a trigonometric substitution is for when there is nothing to cancel.

**Exam questions usually give the substitution.** Most questions say "use the substitution $x = 2\sin\theta$ to show that ...". Then the marks are for: finding $dx$ in terms of $d\theta$ (B1), simplifying the integrand fully using an identity (M1 A1), changing the limits (B1), and integrating and evaluating (M1 A1). "Choose a substitution" questions without a hint do appear, and the table above is how you choose.

Pause and predict: $\int_{-1}^{1}\frac{dx}{\sqrt{1 - x^2}}$ has an integrand that is infinite at both ends. Does it converge? If so, to what?

# Definite integrals, exact values and improper ranges
**Answer to the prediction.** It converges, to $\pi$. Each end needs a limit: $\int_0^1\frac{dx}{\sqrt{1-x^2}} = \lim_{t\to1^-}\arcsin t = \frac\pi2$, and by symmetry the left half is also $\frac\pi2$.

**Exact values to know.** Definite integrals in this topic produce values of $\arctan$ and $\arcsin$ at "nice" points. Know these without thinking:
- $\arctan 0 = 0$, $\arctan\frac{1}{\sqrt3} = \frac\pi6$, $\arctan 1 = \frac\pi4$, $\arctan\sqrt3 = \frac\pi3$, and $\arctan x \to \frac\pi2$ as $x \to \infty$.
- $\arcsin 0 = 0$, $\arcsin\frac12 = \frac\pi6$, $\arcsin\frac{1}{\sqrt2} = \frac\pi4$, $\arcsin\frac{\sqrt3}{2} = \frac\pi3$, $\arcsin 1 = \frac\pi2$.
- Both are odd functions: $\arctan(-x) = -\arctan x$ and $\arcsin(-x) = -\arcsin x$.

So, for example, $\int_0^{\sqrt3}\frac{dx}{1 + x^2} = \frac\pi3$ and $\int_0^{3/2}\frac{dx}{\sqrt{9 - x^2}} = \arcsin\frac12 = \frac\pi6$. Questions are designed so that the limits land on these values; if yours do not, check your working.

**Answers in the form $a\ln b + c\pi$.** A definite integral after partial fractions with a quadratic factor gives logarithm terms and arctan terms. Collect the logarithms into a single logarithm using the laws of logarithms, and evaluate the arctan terms as multiples of $\pi$. Mark schemes give the final A1 only for the requested form, so simplify fully: $2\ln 3 - \ln 2 + \ln 4 = \ln 18$, for instance.

**Improper integrals over an infinite range.** The arctan has a finite limit, $\frac\pi2$, at infinity, so integrals of $\frac{1}{a^2 + x^2}$ over infinite ranges converge:
$$\int_0^\infty\frac{dx}{a^2 + x^2} = \lim_{t\to\infty}\frac1a\arctan\frac ta = \frac{\pi}{2a}, \qquad \int_{-\infty}^\infty\frac{dx}{a^2 + x^2} = \frac\pi a.$$
When partial fractions produce logarithm terms as well, those terms often diverge individually, and you must combine them **before** taking the limit, exactly as in the lesson on improper integrals. Return to the decomposition from the steps visual:
$$\int_0^t\frac{6\,dx}{(x+1)(x^2+2)} = \left[\ln\frac{(x+1)^2}{x^2 + 2} + \sqrt2\arctan\frac{x}{\sqrt2}\right]_0^t.$$
As $t \to \infty$, $\frac{(t+1)^2}{t^2 + 2} = \frac{(1 + 1/t)^2}{1 + 2/t^2} \to 1$, so its logarithm tends to $0$; and $\arctan\frac{t}{\sqrt2} \to \frac\pi2$. At $x = 0$ the bracket is $\ln\frac12 + 0$. So
$$\int_0^\infty\frac{6\,dx}{(x+1)(x^2+2)} = \left(0 + \frac{\sqrt2\,\pi}{2}\right) - \ln\frac12 = \ln 2 + \frac{\pi}{\sqrt2} \approx 2.915.$$
Writing $2\ln(t + 1) - \ln(t^2 + 2)$ and claiming "$\infty - \infty = 0$" would lose the marks; combining into one logarithm is what makes the limit visible.

**Improper integrals with an infinite integrand.** The arcsin integrals are infinite at $x = \pm a$ but converge there, because $\arcsin$ is continuous at $\pm1$. So $\int_0^a\frac{dx}{\sqrt{a^2 - x^2}} = \frac\pi2$ for every $a > 0$. Strictly this is an improper integral, and a careful answer writes the limit: $\lim_{t\to a^-}\arcsin\frac ta = \arcsin 1 = \frac\pi2$.

**A sanity check from the graph.** $\frac{1}{1 + x^2}$ lies between $0$ and $1$, so $\int_0^1\frac{dx}{1+x^2}$ must be between $0$ and $1$. It is $\frac\pi4 \approx 0.785$. Rough bounds like this catch a missing $\frac1a$ or a misplaced factor in seconds.

# How the topic is examined
**Type 1: prove a derivative.** "Given $y = \arcsin x$, show that $\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}$." Method: write $\sin y = x$, differentiate implicitly, use $\cos^2 y = 1 - \sin^2 y$, and justify the positive root from the range of $y$. Four marks are typical; the justification of the sign is one of them.

**Type 2: differentiate a composite or product.** "Differentiate $x^2\arctan(2x)$." Method: product rule and chain rule; simplify the fraction.

**Type 3: a standard integral with a coefficient.** "Find $\int\frac{1}{\sqrt{9 - 16x^2}}\,dx$." Method: take out the coefficient of $x^2$ (or substitute $u = 4x$), match to the standard form, and check by differentiating. The answer here is $\frac14\arcsin\frac{4x}{3} + c$.

**Type 4: complete the square.** "Find $\int\frac{1}{x^2 + 4x + 8}\,dx$." Method: $(x + 2)^2 + 4$; answer $\frac12\arctan\frac{x + 2}{2} + c$.

**Type 5: partial fractions with a quadratic factor, then integrate.** Usually in two parts: "(a) Express $\dots$ in partial fractions. (b) Hence find the exact value of $\int\dots$, giving your answer in the form $\dots$." Method: correct form (M1), constants (A1 A1), integrate each piece: logarithm, logarithm from the $Bx$ part, arctan from the $C$ part (M1 A1 A1), then substitute the limits and simplify to the required form (M1 A1).

**Type 6: a given trigonometric substitution.** "Use the substitution $x = 2\tan\theta$ to find the exact value of $\dots$." Method: $dx$, the identity, the new limits, the integral in $\theta$, the evaluation.

**Type 7: improper or embedded.** An integral of this type over an infinite range, or inside a volume of revolution ($\pi\int y^2\,dx$ with $y^2 = \frac{1}{4 + x^2}$, say) or a mean value. Method: as above, with the limiting process shown.

**Decision procedure for a rational integrand.** Faced with $\int\frac{P(x)}{Q(x)}\,dx$:
1. If $\deg P \ge \deg Q$, divide first.
2. If $P$ is a multiple of $Q'$, the answer is a logarithm.
3. Factorise $Q$ completely over the real numbers (linear and irreducible quadratic factors).
4. Decompose into partial fractions: constants over linear factors, linear numerators over quadratic factors.
5. Integrate: linear factors give logarithms; each $\frac{Bx + C}{x^2 + k^2}$ splits into a logarithm and an arctan.
6. For a definite integral, combine logarithms, evaluate arctans exactly, and check the sign and size.

**Decision procedure for a square root.** For $\sqrt{\text{quadratic}}$ in the denominator: if the numerator is a multiple of the derivative of the quadratic, use the reverse chain rule; otherwise complete the square to $k^2 - (x - h)^2$ and use arcsin. For $\sqrt{a^2 - x^2}$ in the numerator, or a power of $x$ over the root, use $x = a\sin\theta$.

# Beyond the specification: logarithms, hyperbolic functions and pi
**The difference of squares as a logarithm.** For $|x| < a$,
$$\int\frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\frac{a + x}{a - x} + c,$$
by partial fractions: $\frac{1}{a^2 - x^2} = \frac{1}{2a}\left(\frac{1}{a - x} + \frac{1}{a + x}\right)$. Compare with $\int\frac{dx}{a^2 + x^2} = \frac1a\arctan\frac xa + c$: one sign changes and a logarithm replaces an arctan. Some formula booklets list both. For example $\int_0^1\frac{dx}{4 - x^2} = \frac14\ln 3 \approx 0.275$.

**Inverse hyperbolic functions.** The square root integrals with a plus sign or with $x^2 - a^2$ give inverse hyperbolic functions, studied in the hyperbolic functions topic:
$$\int\frac{dx}{\sqrt{x^2 + a^2}} = \operatorname{arsinh}\frac xa + c = \ln\left(x + \sqrt{x^2 + a^2}\right) + c', \qquad \int\frac{dx}{\sqrt{x^2 - a^2}} = \operatorname{arcosh}\frac xa + c \quad (x > a).$$
So there are four related square root and reciprocal integrals; learn which is which by the sign pattern: $a^2 - x^2$ under a root gives $\arcsin$, $a^2 + x^2$ as a reciprocal gives $\arctan$, and the hyperbolic versions swap the trigonometric identities $\cos^2 + \sin^2 = 1$ for $\cosh^2 - \sinh^2 = 1$.

**Every rational function can be integrated.** Over the real numbers, every polynomial factorises into linear and irreducible quadratic factors (a consequence of the fundamental theorem of algebra and the fact that complex roots come in conjugate pairs). Partial fractions then reduce any rational function to pieces of the forms in this lesson, together with powers $(x^2 + k^2)^{-n}$, which a tan substitution or a reduction formula handles. So every rational function has an antiderivative made of rational functions, logarithms and arctans.

**The series for $\pi$.** For $|x| < 1$, $\frac{1}{1 + x^2} = 1 - x^2 + x^4 - \dots$, and integrating term by term from $0$ to $x$ gives
$$\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots$$
At $x = 1$ (where the series still converges, slowly) this gives $\frac\pi4 = 1 - \frac13 + \frac15 - \dots$, the Leibniz series. The stretch problem shows another startling connection between $\pi$ and the arctan integral.

**The universal substitution.** The substitution $t = \tan\frac\theta2$ turns any rational function of $\sin\theta$ and $\cos\theta$ into a rational function of $t$, which can then be integrated by this lesson's methods. It is sometimes called the Weierstrass substitution and appears in STEP questions.

# Worked examples
::: example d1 | Two standard integrals with coefficients
Find (a) $\displaystyle\int\frac{1}{9 + 4x^2}\,dx$ and (b) $\displaystyle\int\frac{1}{\sqrt{25 - 4x^2}}\,dx$.
--- solution
(a) Take out the coefficient of $x^2$:
$$\int\frac{1}{9 + 4x^2}\,dx = \frac14\int\frac{1}{\left(\frac32\right)^2 + x^2}\,dx \quad\text{(M1)}$$
$$= \frac14\cdot\frac{1}{\frac32}\arctan\frac{x}{\frac32} + c = \frac16\arctan\frac{2x}{3} + c. \quad\text{(A1)}$$

(b) Take out $\sqrt4 = 2$ from the root:
$$\int\frac{1}{\sqrt{25 - 4x^2}}\,dx = \frac12\int\frac{1}{\sqrt{\left(\frac52\right)^2 - x^2}}\,dx = \frac12\arcsin\frac{2x}{5} + c. \quad\text{(M1 A1)}$$

Check (a) by differentiating: $\frac16\cdot\frac{2/3}{1 + \frac{4x^2}{9}} = \frac19\cdot\frac{9}{9 + 4x^2} = \frac{1}{9 + 4x^2}$. Correct. Note the $\frac1a$ factor appears in (a) and not in (b); the $\frac12$ in (b) comes only from the coefficient.
:::

::: example d2 | Splitting the numerator over a completed square
Find the exact value of $\displaystyle\int_{-2}^{1}\frac{3x + 5}{x^2 + 4x + 13}\,dx$, giving your answer in the form $p\ln 2 + q\pi$.
--- solution
The denominator has discriminant $16 - 52 < 0$, so it does not factorise. Its derivative is $2x + 4$, and
$$3x + 5 = \tfrac32(2x + 4) - 1. \quad\text{(M1)}$$
Completing the square, $x^2 + 4x + 13 = (x + 2)^2 + 9$. So
$$\int\frac{3x + 5}{x^2 + 4x + 13}\,dx = \frac32\ln(x^2 + 4x + 13) - \frac13\arctan\frac{x + 2}{3} + c. \quad\text{(M1 A1 A1)}$$
At $x = 1$: $\frac32\ln 18 - \frac13\arctan 1 = \frac32\ln 18 - \frac{\pi}{12}$.
At $x = -2$: $\frac32\ln 9 - \frac13\arctan 0 = \frac32\ln 9$. (M1)

So the integral is
$$\frac32\ln\frac{18}{9} - \frac{\pi}{12} = \frac32\ln 2 - \frac{\pi}{12}. \quad\text{(A1)}$$
Numerically this is about $0.778$. Sanity check: on $[-2, 1]$ the integrand runs from $-\frac19$ at $x = -2$ to $\frac{8}{18} = \frac49$ at $x = 1$, so a positive total of a little under $1$ over a width of $3$ is plausible.
:::

::: example d2 | Partial fractions with a quadratic factor
(a) Express $\dfrac{5x^2 - 2x + 7}{(x - 1)(x^2 + 4)}$ in partial fractions.

(b) Hence find the exact value of $\displaystyle\int_2^{2\sqrt3}\frac{5x^2 - 2x + 7}{(x - 1)(x^2 + 4)}\,dx$.
--- solution
(a) Write
$$\frac{5x^2 - 2x + 7}{(x - 1)(x^2 + 4)} \equiv \frac{A}{x - 1} + \frac{Bx + C}{x^2 + 4}, \quad\text{(M1)}$$
so $5x^2 - 2x + 7 \equiv A(x^2 + 4) + (Bx + C)(x - 1)$.
- $x = 1$: $10 = 5A$, so $A = 2$. (A1)
- $x^2$: $5 = A + B$, so $B = 3$.
- Constants: $7 = 4A - C$, so $C = 1$. (A1)
- Check the $x$ coefficient: $-2 = C - B = 1 - 3$. Correct.

So the expression is $\dfrac{2}{x - 1} + \dfrac{3x + 1}{x^2 + 4}$.

(b) Split $\frac{3x + 1}{x^2 + 4} = \frac32\cdot\frac{2x}{x^2 + 4} + \frac{1}{x^2 + 4}$. Then
$$\int\frac{5x^2 - 2x + 7}{(x-1)(x^2+4)}\,dx = 2\ln|x - 1| + \frac32\ln(x^2 + 4) + \frac12\arctan\frac x2 + c. \quad\text{(M1 A1 A1)}$$
Limits: at $x = 2\sqrt3$, $x - 1 = 2\sqrt3 - 1$, $x^2 + 4 = 16$, $\arctan\sqrt3 = \frac\pi3$. At $x = 2$, $x - 1 = 1$, $x^2 + 4 = 8$, $\arctan 1 = \frac\pi4$. (M1)

So the integral is
$$2\ln(2\sqrt3 - 1) + \frac32\ln\frac{16}{8} + \frac12\left(\frac\pi3 - \frac\pi4\right) = 2\ln(2\sqrt3 - 1) + \frac32\ln 2 + \frac{\pi}{24}. \quad\text{(A1)}$$
Numerically about $2.974$. The limits were chosen so that $\frac x2$ is $1$ and $\sqrt3$, where arctan has exact values; recognising that is part of the skill.
:::

::: example d3 | A sine substitution with changed limits
Use the substitution $x = 2\sin\theta$ to find the exact value of $\displaystyle\int_0^1\frac{x^2}{\sqrt{4 - x^2}}\,dx$.
--- solution
$x = 2\sin\theta$ gives $dx = 2\cos\theta\,d\theta$. (B1)
$\sqrt{4 - x^2} = \sqrt{4 - 4\sin^2\theta} = 2\cos\theta$, which is positive for $0 \le \theta \le \frac\pi2$. (M1)
Limits: $x = 0 \Rightarrow \theta = 0$; $x = 1 \Rightarrow \sin\theta = \frac12 \Rightarrow \theta = \frac\pi6$. (B1)

So
$$\int_0^1\frac{x^2}{\sqrt{4 - x^2}}\,dx = \int_0^{\pi/6}\frac{4\sin^2\theta}{2\cos\theta}\cdot 2\cos\theta\,d\theta = \int_0^{\pi/6}4\sin^2\theta\,d\theta. \quad\text{(A1)}$$
Using $\sin^2\theta = \frac{1 - \cos 2\theta}{2}$:
$$\int_0^{\pi/6}2(1 - \cos 2\theta)\,d\theta = \Big[2\theta - \sin 2\theta\Big]_0^{\pi/6} = \frac\pi3 - \sin\frac\pi3 = \frac{\pi}{3} - \frac{\sqrt3}{2}. \quad\text{(M1 A1)}$$
Numerically about $0.181$. Sanity check: the integrand rises from $0$ to $\frac{1}{\sqrt3} \approx 0.577$ on $[0, 1]$ and is convex, so an area a bit under $0.29$ (half of $0.577$) is right.
:::

::: example d3 | A tan substitution for a squared denominator, and an improper extension
(a) Use the substitution $x = \tan\theta$ to show that $\displaystyle\int_0^1\frac{dx}{(1 + x^2)^2} = \frac\pi8 + \frac14$.

(b) Find $\displaystyle\int_0^\infty\frac{dx}{(1 + x^2)^2}$.
--- solution
(a) $x = \tan\theta$, $dx = \sec^2\theta\,d\theta$, $1 + x^2 = \sec^2\theta$. (B1) Limits: $x = 0 \Rightarrow \theta = 0$, $x = 1 \Rightarrow \theta = \frac\pi4$. (B1)
$$\int_0^{\pi/4}\frac{\sec^2\theta}{\sec^4\theta}\,d\theta = \int_0^{\pi/4}\cos^2\theta\,d\theta = \left[\frac\theta2 + \frac{\sin 2\theta}{4}\right]_0^{\pi/4} = \frac\pi8 + \frac14. \quad\text{(M1 A1 A1)}$$

(b) The same substitution sends $x \to \infty$ to $\theta \to \frac\pi2^-$. With $t$ for the upper limit in $x$ and $\alpha = \arctan t$,
$$\int_0^t\frac{dx}{(1+x^2)^2} = \frac\alpha2 + \frac{\sin 2\alpha}{4} \to \frac\pi4 + \frac{\sin\pi}{4} = \frac\pi4$$
as $t \to \infty$, since $\alpha \to \frac\pi2$. So the improper integral converges to $\frac\pi4$. (M1 A1)

Comment: the substitution turned an improper integral in $x$ into a proper integral in $\theta$ over $\left[0, \frac\pi2\right]$, which is a useful way to see why it converges.
:::

::: stretch | Why 22/7 is bigger than pi
(a) By polynomial division, show that
$$\frac{x^4(1 - x)^4}{1 + x^2} = x^6 - 4x^5 + 5x^4 - 4x^2 + 4 - \frac{4}{1 + x^2}.$$

(b) Hence evaluate $\displaystyle\int_0^1\frac{x^4(1-x)^4}{1 + x^2}\,dx$ exactly.

(c) Deduce that $\pi < \frac{22}{7}$, and, by bounding the denominator, show that $\frac{22}{7} - \frac{1}{630} < \pi < \frac{22}{7} - \frac{1}{1260}$.
--- solution
(a) Expand $x^4(1 - x)^4 = x^8 - 4x^7 + 6x^6 - 4x^5 + x^4$. Dividing by $x^2 + 1$ gives quotient $x^6 - 4x^5 + 5x^4 - 4x^2 + 4$ and remainder $-4$. Check by multiplying back: $(x^6 - 4x^5 + 5x^4 - 4x^2 + 4)(x^2 + 1) - 4 = x^8 - 4x^7 + 5x^6 - 4x^4 + 4x^2 + x^6 - 4x^5 + 5x^4 - 4x^2 + 4 - 4 = x^8 - 4x^7 + 6x^6 - 4x^5 + x^4$. Correct.

(b) Integrating term by term over $[0, 1]$:
$$\frac17 - \frac46 + 1 - \frac43 + 4 - 4\arctan 1 = \frac17 - \frac23 + 1 - \frac43 + 4 - \pi = \frac{22}{7} - \pi.$$
(Collecting the rational terms: $-\frac23 - \frac43 = -2$ and $1 + 4 = 5$, so they total $\frac17 + 5 - 2 = \frac17 + 3 = \frac{22}{7}$.)

(c) On $(0, 1)$ the integrand is positive (a positive numerator over a positive denominator), so the integral is positive and $\frac{22}{7} - \pi > 0$, that is $\pi < \frac{22}{7}$.

For the bounds, on $[0, 1]$ we have $1 \le 1 + x^2 \le 2$, so
$$\frac12x^4(1-x)^4 \le \frac{x^4(1-x)^4}{1 + x^2} \le x^4(1-x)^4,$$
with strict inequality except at end points. Now $\int_0^1 x^4(1-x)^4\,dx = \frac{1}{630}$ (expand and integrate: $\frac19 - \frac48 + \frac67 - \frac46 + \frac15 = \frac{1}{630}$). So
$$\frac{1}{1260} < \frac{22}{7} - \pi < \frac{1}{630},$$
which rearranges to the required result. Numerically $3.14127 < \pi < 3.14206$. A one-line integral gives $\pi$ to two decimal places with proof.
:::

# Common mistakes
- **Misplacing the $\frac1a$.** $\int\frac{dx}{a^2 + x^2} = \frac1a\arctan\frac xa$, but $\int\frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac xa$ with no $\frac1a$. Check by differentiating.
- **Not taking out the coefficient of $x^2$.** $\int\frac{dx}{9 + 4x^2}$ is not $\frac13\arctan\frac x3$; it is $\frac16\arctan\frac{2x}{3}$.
- **Forgetting the chain rule factor.** $\frac{d}{dx}\arcsin(3x) = \frac{3}{\sqrt{1 - 9x^2}}$, not $\frac{1}{\sqrt{1 - 9x^2}}$ or $\frac{3}{\sqrt{1 - 3x^2}}$.
- **Unjustified sign in the derivative proof.** In $\cos y = \sqrt{1 - x^2}$, say why the positive root is taken (the range of $\arcsin$).
- **A constant numerator over a quadratic factor.** The quadratic factor needs $\frac{Bx + C}{ax^2 + c}$, never just $\frac{B}{ax^2 + c}$.
- **Treating $x^2 - 9$ like $x^2 + 9$.** A difference of squares factorises and gives logarithms; only a sum of squares gives arctan.
- **Not dividing first.** If the numerator's degree is at least the denominator's, divide before decomposing.
- **Integrating $\frac{Bx + C}{x^2 + k^2}$ in one go.** Split it: $\frac{B}{2}\ln(x^2 + k^2) + \frac Ck\arctan\frac xk$.
- **Forgetting to change the limits** in a substitution, or converting back to $x$ and then using the $\theta$ limits.
- **Splitting divergent logarithms at infinity.** Combine logarithms into one before taking a limit.

# Exam technique
- Learn the formula booklet entries, then learn to derive them: a "show that" will not accept a quoted result.
- Before integrating a rational function, check degrees, then the discriminant of any quadratic factor.
- Write the partial fraction form with all the unknowns before finding any of them; the form is usually the first M1.
- Use the root of the linear factor to find its constant at once, then compare coefficients; use the remaining coefficient as a check.
- Split $\frac{Bx + C}{x^2 + k^2}$ explicitly into its logarithm and arctan parts, writing each integral separately.
- With a given substitution, write $dx$, simplify the integrand fully, and change the limits, each on its own line.
- Present the final answer in exactly the form requested ($p\ln q + r\pi$, a single logarithm, and so on).
- Check with a quick estimate: the integral must be between (minimum of integrand) $\times$ width and (maximum) $\times$ width.

# Board notes
- **AQA 7367**: compulsory content items E4 (partial fractions with quadratic factors $ax^2 + c$), E5 (differentiate inverse trigonometric functions) and E6 (integrate $(a^2 - x^2)^{-1/2}$ and $(a^2 + x^2)^{-1}$, and choose trigonometric substitutions). The hyperbolic analogues are item H5. AQA questions often combine these with E1 (improper integrals) and E3 (mean value).
- **Edexcel 9FM0**: Core Pure topic 5 (Further calculus); in the Pearson textbooks, Core Pure 2, chapter 3 "Methods in calculus". The formula booklet lists the derivatives of $\arcsin$, $\arccos$ and $\arctan$ and the standard integrals, but proofs of them are examined. Edexcel likes "use the substitution $x = a\tan\theta$" questions and partial fractions leading to answers of the form $a\ln b + c\pi$.
- **OCR H245**: Pure Core section 4.08 (Calculus). OCR often embeds these integrals in volume of revolution or improper integral questions.
- All three boards restrict quadratic factors in partial fractions to the form $ax^2 + c$ (no $x$ term); a general quadratic with an $x$ term appears only when you are asked to complete the square directly.
- Repeated quadratic factors such as $(x^2 + 1)^2$ in partial fractions are beyond all three specifications, though integrals like $\int\frac{dx}{(1+x^2)^2}$ appear with a given substitution.

# Connections
- **Improper integrals**: arctan's finite limit at infinity makes these integrals the standard convergent examples over infinite ranges.
- **Mean value of a function**: many mean value questions need exactly these integrals.
- **Volumes of revolution**: $\pi\int y^2\,dx$ with $y^2$ rational often produces partial fractions with a quadratic factor.
- **Hyperbolic functions**: the inverse hyperbolic integrals complete the family of four related integrals.
- **Complex numbers**: over $\mathbb{C}$, $x^2 + 1 = (x - i)(x + i)$, and the arctan is secretly a complex logarithm: $\arctan x = \frac{1}{2i}\ln\frac{1 + ix}{1 - ix}$.
- **Maclaurin series**: integrating the geometric series for $\frac{1}{1+x^2}$ gives the series for $\arctan x$ and the Leibniz series for $\frac\pi4$.
- **Differential equations**: separating variables in $\frac{dy}{dx} = 1 + y^2$ gives $y = \tan(x + c)$, using this lesson's integral.

# Summary
- $\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$, $\frac{d}{dx}\arccos x = -\frac{1}{\sqrt{1 - x^2}}$ (both for $|x| < 1$), $\frac{d}{dx}\arctan x = \frac{1}{1 + x^2}$; prove them by implicit differentiation, justifying the sign.
- $\int\frac{dx}{a^2 + x^2} = \frac1a\arctan\frac xa + c$ and $\int\frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac xa + c$; take out the coefficient of $x^2$ first.
- Complete the square to reduce any non-factorising quadratic to these forms; split a linear numerator into a multiple of the denominator's derivative (a logarithm) and a constant (an arctan).
- In partial fractions, a quadratic factor $ax^2 + c$ gets a linear numerator $Bx + C$; divide first if the fraction is improper.
- $x = a\sin\theta$ for $a^2 - x^2$, $x = a\tan\theta$ for $a^2 + x^2$; change the limits.
- Final answers are typically of the form $p\ln q + r\pi$; combine logarithms before taking limits at infinity.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, section E (Further calculus), items E4, E5 and E6, and section H item H5: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure topic 5 (Further calculus).
- OCR A Level Further Mathematics A (H245) specification, Pure Core section 4.08 (Calculus).
- Physics and Maths Tutor, Edexcel Core Pure 2 cheat sheet, chapter 3 "Methods in calculus" (inverse trigonometric derivatives and integrals, partial fractions with quadratic factors): https://pmt.physicsandmathstutor.com/download/Maths/A-level/Further/Core-Pure/Edexcel/CP2/Cheat-Sheets/Ch.3%20Methods%20in%20Calculus.pdf
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure further calculus, inverse trigonometric functions and partial fractions: https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- MEI Further Maths videos (catalogue entry `mei-fm`), further calculus: https://mei.org.uk/resource/FM-Videos-AQA/
- STEP Support Programme (catalogue entry `step-support`), for harder integration problems in the spirit of the stretch problem: https://step.maths.org/
- Physics and Maths Tutor past papers (catalogue entry `pmt-alevel`): https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: What is $\frac{d}{dx}(\arcsin x)$, and where is it valid?
A: $\frac{1}{\sqrt{1 - x^2}}$, for $-1 < x < 1$.
Q: What is $\frac{d}{dx}(\arctan x)$?
A: $\frac{1}{1 + x^2}$, for all real $x$.
Q: In proving $\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1-x^2}}$, why is the positive root taken?
A: Because $y = \arcsin x$ lies in $\left[-\frac\pi2, \frac\pi2\right]$, where $\cos y \ge 0$.
Q: State $\int\frac{1}{a^2 + x^2}\,dx$.
A: $\frac1a\arctan\frac xa + c$.
Q: State $\int\frac{1}{\sqrt{a^2 - x^2}}\,dx$.
A: $\arcsin\frac xa + c$ (no $\frac1a$ factor).
Q: What partial fraction form does a quadratic factor $ax^2 + c$ get?
A: $\frac{Bx + C}{ax^2 + c}$, a linear numerator.
Q: How do you integrate $\frac{px + q}{x^2 + bx + c}$ when the denominator does not factorise?
A: Write $px + q = \lambda(2x + b) + \mu$; the first part gives $\lambda\ln(x^2 + bx + c)$, the second an arctan after completing the square.
Q: Which substitution suits $\sqrt{a^2 - x^2}$, and which suits $(a^2 + x^2)^n$?
A: $x = a\sin\theta$ and $x = a\tan\theta$ respectively.
Q: What is $\int_0^\infty\frac{dx}{a^2 + x^2}$?
A: $\frac{\pi}{2a}$.
Q: What is the first step for a rational function whose numerator has degree at least that of the denominator?
A: Polynomial division.

# Questions
::: q mcq d1 id=pfi-01 sec=1
For which of these integrands is partial fractions with a quadratic factor the right first step?
- [ ] $\dfrac{1}{x^2 - 4}$
- [x] $\dfrac{1}{x(x^2 + 4)}$
- [ ] $\dfrac{2x}{x^2 + 4}$
- [ ] $\dfrac{1}{x^2 + 4}$
--- explanation
$\frac{1}{x(x^2+4)}$ has a linear factor and an irreducible quadratic factor, so it decomposes as $\frac Ax + \frac{Bx + C}{x^2 + 4}$. $\frac{1}{x^2 - 4}$ factorises into linear factors; $\frac{2x}{x^2+4}$ is the derivative of the denominator over the denominator (a logarithm at once); $\frac{1}{x^2+4}$ is already a standard arctan integral.
:::

::: q mcq d1 id=pfi-02 sec=2 kind=detail
What is $\dfrac{d}{dx}(\arccos x)$ for $-1 < x < 1$?
- [ ] $\dfrac{1}{\sqrt{1 - x^2}}$
- [x] $-\dfrac{1}{\sqrt{1 - x^2}}$
- [ ] $-\dfrac{1}{1 + x^2}$
- [ ] $\dfrac{1}{\sqrt{x^2 - 1}}$
--- explanation
From $\cos y = x$, $-\sin y\,y' = 1$ and $\sin y = \sqrt{1-x^2} \ge 0$ on $[0, \pi]$. Equivalently, $\arcsin x + \arccos x = \frac\pi2$, so the derivatives are negatives. The first option is the derivative of $\arcsin$; the third is minus that of $\arctan$; the fourth is not real for $|x| < 1$.
:::

::: q numeric d2 id=pfi-03 sec=2 answer=1.5 tol=0.0001
Find the gradient of $y = \arctan(3x)$ at $x = \frac13$.
--- explanation
$\frac{dy}{dx} = \frac{3}{1 + 9x^2}$, and at $x = \frac13$ this is $\frac{3}{1 + 1} = 1.5$.
:::

::: q mcq d2 id=pfi-04 sec=2 kind=detail
For which values of $x$ is $\dfrac{d}{dx}(\arcsin x) = \dfrac{1}{\sqrt{1 - x^2}}$ valid?
- [ ] All real $x$
- [ ] $-1 \le x \le 1$
- [x] $-1 < x < 1$
- [ ] $x > 0$ only
--- explanation
$\arcsin$ is defined on $[-1, 1]$, but at $x = \pm1$ the graph has vertical tangents and the formula would divide by $0$, so the derivative exists only on the open interval. Outside $[-1, 1]$ the function is not defined at all.
:::

::: q numeric d2 id=pfi-05 sec=2 answer=1.10095 tol=0.0001
Find the value of $\dfrac{d}{dx}\left(x\arcsin x\right)$ at $x = \frac12$, to 5 decimal places.
--- explanation
By the product rule the derivative is $\arcsin x + \frac{x}{\sqrt{1-x^2}}$. At $x = \frac12$: $\frac\pi6 + \frac{1/2}{\sqrt3/2} = \frac\pi6 + \frac{1}{\sqrt3} \approx 0.52360 + 0.57735 = 1.10095$.
:::

::: q mcq d1 id=pfi-06 sec=3 kind=detail
Which is $\displaystyle\int\frac{1}{a^2 + x^2}\,dx$, for a constant $a > 0$?
- [ ] $\arctan\dfrac xa + c$
- [x] $\dfrac1a\arctan\dfrac xa + c$
- [ ] $a\arctan\dfrac xa + c$
- [ ] $\dfrac1a\arctan(ax) + c$
--- explanation
Differentiating $\frac1a\arctan\frac xa$ gives $\frac1a\cdot\frac{1/a}{1 + x^2/a^2} = \frac{1}{a^2 + x^2}$. Without the $\frac1a$ you get $\frac{a}{a^2+x^2}$; with $a$ in front you get $\frac{a^2}{a^2 + x^2}$; $\arctan(ax)$ differentiates to $\frac{a}{1 + a^2x^2}$.
:::

::: q numeric d1 id=pfi-07 sec=3 answer=0.392699 tol=0.00001
Find $\displaystyle\int_0^2\frac{1}{4 + x^2}\,dx$, to 6 decimal places.
--- explanation
$\left[\frac12\arctan\frac x2\right]_0^2 = \frac12\cdot\frac\pi4 = \frac\pi8 \approx 0.392699$.
:::

::: q numeric d2 id=pfi-08 sec=3 answer=0.523599 tol=0.00001
Find $\displaystyle\int_0^1\frac{1}{\sqrt{4 - x^2}}\,dx$, to 6 decimal places.
--- explanation
$\left[\arcsin\frac x2\right]_0^1 = \arcsin\frac12 = \frac\pi6 \approx 0.523599$. There is no $\frac12$ in front: the arcsin result has no $\frac1a$ factor.
:::

::: q mcq d2 id=pfi-09 sec=3 kind=detail
Which is $\displaystyle\int\frac{1}{9 + 4x^2}\,dx$?
- [ ] $\dfrac13\arctan\dfrac x3 + c$
- [ ] $\dfrac16\arctan\dfrac{3x}{2} + c$
- [x] $\dfrac16\arctan\dfrac{2x}{3} + c$
- [ ] $\dfrac{1}{12}\arctan\dfrac{2x}{3} + c$
--- explanation
$\frac14\int\frac{dx}{(3/2)^2 + x^2} = \frac14\cdot\frac23\arctan\frac{2x}{3} = \frac16\arctan\frac{2x}{3}$. The first option ignores the $4$; the second inverts the argument; the fourth uses $\frac14\cdot\frac13$ instead of $\frac14\cdot\frac23$.
:::

::: q numeric d2 id=pfi-10 sec=4 answer=0.785398 tol=0.00001
Find $\displaystyle\int_1^5\frac{1}{x^2 - 6x + 13}\,dx$, to 6 decimal places.
--- explanation
$x^2 - 6x + 13 = (x - 3)^2 + 4$, so the integral is $\left[\frac12\arctan\frac{x - 3}{2}\right]_1^5 = \frac12\left(\frac\pi4 + \frac\pi4\right) = \frac\pi4 \approx 0.785398$.
:::

::: q numeric d2 id=pfi-11 sec=4 answer=1.047198 tol=0.00001
Find $\displaystyle\int_1^{1 + \frac{3\sqrt3}{2}}\frac{1}{\sqrt{8 + 2x - x^2}}\,dx$, to 6 decimal places.
--- explanation
$8 + 2x - x^2 = 9 - (x - 1)^2$, so the integral is $\left[\arcsin\frac{x - 1}{3}\right]_1^{1 + 3\sqrt3/2} = \arcsin\frac{\sqrt3}{2} - 0 = \frac\pi3 \approx 1.047198$.
:::

::: q written d3 id=pfi-12 sec=4 marks=6
Find the exact value of $\displaystyle\int_0^1\frac{2x + 5}{x^2 + 2x + 2}\,dx$, giving your answer in the form $\ln p + q\arctan 2 - r\pi$, where $p$, $q$ and $r$ are rational.
--- markscheme
- M1 Writes $2x + 5 = (2x + 2) + 3$, a multiple of the derivative of the denominator plus a constant.
- M1 Completes the square: $x^2 + 2x + 2 = (x + 1)^2 + 1$.
- A1 $\ln(x^2 + 2x + 2)$ for the first part.
- A1 $3\arctan(x + 1)$ for the second part.
- M1 Substitutes both limits correctly.
- A1 $\ln\frac52 + 3\arctan 2 - \frac{3\pi}{4}$.
--- model
The derivative of $x^2 + 2x + 2$ is $2x + 2$, and $2x + 5 = (2x + 2) + 3$. Also $x^2 + 2x + 2 = (x+1)^2 + 1$. So
$$\int\frac{2x + 5}{x^2 + 2x + 2}\,dx = \ln(x^2 + 2x + 2) + 3\arctan(x + 1) + c.$$
Evaluating from $0$ to $1$: $(\ln 5 + 3\arctan 2) - (\ln 2 + 3\arctan 1) = \ln\frac52 + 3\arctan 2 - \frac{3\pi}{4}$.
--- explanation
So $p = \frac52$, $q = 3$, $r = \frac34$. Numerically the value is about $1.882$. No modulus is needed in the logarithm because $x^2 + 2x + 2 > 0$ for all $x$.
:::

::: q mcq d2 id=pfi-13 sec=5 kind=detail
What is the correct form of partial fractions for $\dfrac{x^2 + 3}{(x - 2)(x^2 + 5)}$?
- [ ] $\dfrac{A}{x - 2} + \dfrac{B}{x^2 + 5}$
- [x] $\dfrac{A}{x - 2} + \dfrac{Bx + C}{x^2 + 5}$
- [ ] $\dfrac{A}{x - 2} + \dfrac{Bx}{x^2 + 5}$
- [ ] $\dfrac{Ax + B}{x - 2} + \dfrac{C}{x^2 + 5}$
--- explanation
The denominator has degree $3$, so three constants are needed, and each factor gets a numerator of degree one less than itself: a constant over the linear factor, a linear expression over the quadratic. The first and third options have too few constants and usually lead to inconsistent equations; the fourth puts the linear numerator on the wrong factor.
:::

::: q numeric d2 id=pfi-14 sec=5 answer=-1 tol=0.0001
Given that $\dfrac{3x^2 + x + 2}{(x + 1)(x^2 + 3)} \equiv \dfrac{A}{x + 1} + \dfrac{Bx + C}{x^2 + 3}$, find $C$.
--- explanation
$3x^2 + x + 2 \equiv A(x^2 + 3) + (Bx + C)(x + 1)$. At $x = -1$: $4 = 4A$, so $A = 1$. Coefficient of $x^2$: $3 = A + B$, so $B = 2$. Constants: $2 = 3A + C$, so $C = -1$. Check the $x$ coefficient: $B + C = 1$. Correct.
:::

::: q numeric d3 id=pfi-15 sec=5 answer=0.67852 tol=0.0002
Using the decomposition from the previous question, find $\displaystyle\int_0^1\frac{3x^2 + x + 2}{(x + 1)(x^2 + 3)}\,dx$, to 5 decimal places.
--- explanation
The integrand is $\frac{1}{x+1} + \frac{2x}{x^2 + 3} - \frac{1}{x^2 + 3}$, which integrates to $\ln(x + 1) + \ln(x^2 + 3) - \frac{1}{\sqrt3}\arctan\frac{x}{\sqrt3}$. From $0$ to $1$: $\ln 2 + \ln\frac43 - \frac{1}{\sqrt3}\cdot\frac\pi6 = \ln\frac83 - \frac{\pi}{6\sqrt3} \approx 0.98083 - 0.30230 = 0.67852$.
:::

::: q written d3 id=pfi-16 sec=5 marks=7
(a) Express $\dfrac{4x^2 - x + 8}{x(x^2 + 4)}$ in partial fractions.

(b) Hence show that $\displaystyle\int_2^{2\sqrt3}\frac{4x^2 - x + 8}{x(x^2 + 4)}\,dx = \ln 6 - \frac{\pi}{24}$.
--- markscheme
- M1 Correct form $\frac Ax + \frac{Bx + C}{x^2 + 4}$.
- A1 $A = 2$.
- A1 $B = 2$ and $C = -1$.
- M1 Integrates to the form $p\ln x + q\ln(x^2 + 4) + r\arctan\frac x2$.
- A1 $2\ln x + \ln(x^2 + 4) - \frac12\arctan\frac x2$.
- M1 Substitutes the limits, using $\arctan\sqrt3 = \frac\pi3$ and $\arctan 1 = \frac\pi4$.
- A1 Simplifies $2\ln\sqrt3 + \ln 2 = \ln 6$ and obtains $\ln 6 - \frac{\pi}{24}$ with no errors.
--- model
(a) $4x^2 - x + 8 \equiv A(x^2 + 4) + (Bx + C)x$. At $x = 0$: $8 = 4A$, $A = 2$. $x^2$: $4 = A + B$, $B = 2$. $x$: $-1 = C$. So the expression is $\frac2x + \frac{2x - 1}{x^2 + 4}$.

(b) $\int\left(\frac2x + \frac{2x}{x^2 + 4} - \frac{1}{x^2 + 4}\right)dx = 2\ln x + \ln(x^2 + 4) - \frac12\arctan\frac x2 + c$ for $x > 0$.
At $x = 2\sqrt3$: $2\ln(2\sqrt3) + \ln 16 - \frac12\cdot\frac\pi3$. At $x = 2$: $2\ln 2 + \ln 8 - \frac12\cdot\frac\pi4$.
Difference: $2\ln\sqrt3 + \ln 2 - \frac12\left(\frac\pi3 - \frac\pi4\right) = \ln 3 + \ln 2 - \frac{\pi}{24} = \ln 6 - \frac{\pi}{24}$.
--- explanation
Numerically $\ln 6 - \frac{\pi}{24} \approx 1.661$. The limits make $\frac x2$ equal to $1$ and $\sqrt3$, so the arctan terms are exact.
:::

::: q mcq d2 id=pfi-17 sec=5 kind=detail
Which integral leads to an inverse tangent rather than to logarithms only?
- [ ] $\displaystyle\int\frac{1}{x^2 - 9}\,dx$
- [x] $\displaystyle\int\frac{1}{x^2 + 9}\,dx$
- [ ] $\displaystyle\int\frac{2x}{x^2 + 9}\,dx$
- [ ] $\displaystyle\int\frac{1}{(x - 3)^2}\,dx$
--- explanation
A **sum** of squares is irreducible and gives $\frac13\arctan\frac x3$. $x^2 - 9 = (x - 3)(x + 3)$ factorises, giving logarithms; $\frac{2x}{x^2 + 9}$ integrates to $\ln(x^2 + 9)$; $\frac{1}{(x-3)^2}$ integrates to $-\frac{1}{x - 3}$.
:::

::: q mcq d2 id=pfi-18 sec=6 kind=detail
Which substitution is the natural choice for $\displaystyle\int\frac{x^2}{\sqrt{16 - x^2}}\,dx$?
- [x] $x = 4\sin\theta$
- [ ] $x = 4\tan\theta$
- [ ] $x = 16\sin\theta$
- [ ] $u = 16 - x^2$
--- explanation
$x = 4\sin\theta$ makes $\sqrt{16 - x^2} = 4\cos\theta$. $x = 4\tan\theta$ suits $16 + x^2$; $x = 16\sin\theta$ uses $a^2$ instead of $a$; $u = 16 - x^2$ needs an $x$ in the numerator to cancel $du = -2x\,dx$, but here there is $x^2$.
:::

::: q numeric d2 id=pfi-19 sec=6 answer=3.14159 tol=0.0001
Find $\displaystyle\int_0^2\sqrt{4 - x^2}\,dx$, to 5 decimal places.
--- explanation
With $x = 2\sin\theta$, the integral is $\int_0^{\pi/2}4\cos^2\theta\,d\theta = 4\cdot\frac\pi4 = \pi$. Geometrically it is a quarter of a circle of radius $2$, area $\frac14\pi\cdot 4 = \pi \approx 3.14159$.
:::

::: q numeric d3 id=pfi-20 sec=6 answer=0.045293 tol=0.00001
Using the substitution $x = \sin\theta$, find $\displaystyle\int_0^{1/2}\frac{x^2}{\sqrt{1 - x^2}}\,dx$, to 6 decimal places.
--- explanation
The integral becomes $\int_0^{\pi/6}\sin^2\theta\,d\theta = \left[\frac\theta2 - \frac{\sin 2\theta}{4}\right]_0^{\pi/6} = \frac{\pi}{12} - \frac{\sqrt3}{8} \approx 0.261799 - 0.216506 = 0.045293$.
:::

::: q numeric d2 id=pfi-21 sec=7 answer=1.570796 tol=0.00001
Find $\displaystyle\int_{-\infty}^{\infty}\frac{1}{x^2 + 2x + 5}\,dx$, to 6 decimal places.
--- explanation
$x^2 + 2x + 5 = (x + 1)^2 + 4$, with antiderivative $\frac12\arctan\frac{x + 1}{2}$. Split at any point; the limits at $\pm\infty$ are $\pm\frac12\cdot\frac\pi2$, so the integral is $\frac\pi4 + \frac\pi4 = \frac\pi2 \approx 1.570796$.
:::

::: q mcq d2 id=pfi-22 sec=7 kind=detail
What can be said about $\displaystyle\int_{-1}^{1}\frac{1}{\sqrt{1 - x^2}}\,dx$?
- [ ] It is a proper integral equal to $\pi$
- [x] It is improper at both ends, and it converges to $\pi$
- [ ] It is improper and diverges
- [ ] It is improper and equals $\frac\pi2$
--- explanation
The integrand is infinite at $x = \pm1$, so the integral is improper at both ends. Each half converges, $\lim_{t\to1^-}\arcsin t = \frac\pi2$, so the total is $\pi$. It is not proper, because the integrand is unbounded; $\frac\pi2$ is only one half.
:::

::: q numeric d3 id=pfi-23 sec=7 answer=0.261799 tol=0.00001
Find $\displaystyle\int_0^{\infty}\frac{1}{(x^2 + 1)(x^2 + 4)}\,dx$, to 6 decimal places.
--- explanation
$\frac{1}{(x^2+1)(x^2+4)} = \frac13\left(\frac{1}{x^2+1} - \frac{1}{x^2+4}\right)$. So the integral is $\frac13\left(\frac\pi2 - \frac12\cdot\frac\pi2\right) = \frac13\cdot\frac\pi4 = \frac{\pi}{12} \approx 0.261799$. Each piece converges separately here, because the arctans have finite limits.
:::

::: q written d2 id=pfi-24 sec=2 marks=5
(a) Given that $y = \arctan x$, prove that $\dfrac{dy}{dx} = \dfrac{1}{1 + x^2}$.

(b) Hence show that $\dfrac{d}{dx}\left(\arctan\dfrac{x}{a}\right) = \dfrac{a}{a^2 + x^2}$, where $a$ is a positive constant.
--- markscheme
- M1 Writes $\tan y = x$ and differentiates implicitly: $\sec^2 y\,\frac{dy}{dx} = 1$.
- M1 Uses $\sec^2 y = 1 + \tan^2 y$.
- A1 Obtains $\frac{dy}{dx} = \frac{1}{1 + x^2}$.
- M1 Uses the chain rule with $u = \frac xa$, $\frac{du}{dx} = \frac1a$.
- A1 Simplifies $\frac{1/a}{1 + x^2/a^2}$ to $\frac{a}{a^2 + x^2}$.
--- model
(a) $y = \arctan x \Rightarrow \tan y = x$. Differentiating with respect to $x$: $\sec^2 y\,\frac{dy}{dx} = 1$, so $\frac{dy}{dx} = \frac{1}{\sec^2 y} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}$.

(b) By the chain rule, $\frac{d}{dx}\arctan\frac xa = \frac{1}{1 + (x/a)^2}\cdot\frac1a = \frac{1}{a}\cdot\frac{a^2}{a^2 + x^2} = \frac{a}{a^2 + x^2}$.
--- explanation
Dividing (b) by $a$ proves the standard integral $\int\frac{dx}{a^2+x^2} = \frac1a\arctan\frac xa + c$. Unlike the arcsin proof, no choice of sign is needed, because $\sec^2 y = 1 + \tan^2 y$ exactly.
:::

::: q mcq d2 id=pfi-25 sec=8
What is the best first step for $\displaystyle\int\frac{x^3 + 2x}{x^2 + 1}\,dx$?
- [ ] Write it as $\dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 1}$
- [x] Divide, to get $x + \dfrac{x}{x^2 + 1}$
- [ ] Substitute $x = \tan\theta$
- [ ] Integrate the numerator and denominator separately
--- explanation
The numerator's degree ($3$) exceeds the denominator's ($2$), so divide first: $x^3 + 2x = x(x^2 + 1) + x$. Then the integral is $\frac{x^2}{2} + \frac12\ln(x^2 + 1) + c$. The first option invents a factor $x$ in the denominator; a tan substitution works but is much longer; integrating top and bottom separately is never valid.
:::

::: q numeric d3 id=pfi-26 sec=9 answer=0.274653 tol=0.00001
Find $\displaystyle\int_0^1\frac{1}{4 - x^2}\,dx$, to 6 decimal places.
--- explanation
$\frac{1}{4 - x^2} = \frac14\left(\frac{1}{2 - x} + \frac{1}{2 + x}\right)$, so the integral is $\frac14\left[\ln\frac{2 + x}{2 - x}\right]_0^1 = \frac14\ln 3 \approx 0.274653$. A difference of squares gives a logarithm, not an inverse trigonometric function.
:::

::: q mcq d2 id=pfi-27 sec=9 kind=detail
Which function is $\displaystyle\int\frac{1}{\sqrt{x^2 + a^2}}\,dx$, for $a > 0$?
- [ ] $\arcsin\dfrac xa + c$
- [ ] $\dfrac1a\arctan\dfrac xa + c$
- [x] $\operatorname{arsinh}\dfrac xa + c$
- [ ] $\operatorname{arcosh}\dfrac xa + c$
--- explanation
With a plus sign under the root the identity needed is $\cosh^2 - \sinh^2 = 1$, via $x = a\sinh u$, giving $\operatorname{arsinh}\frac xa = \ln\left(x + \sqrt{x^2 + a^2}\right) + c'$. $\arcsin$ needs $a^2 - x^2$ under the root; $\arctan$ needs $a^2 + x^2$ with no root; $\operatorname{arcosh}$ needs $x^2 - a^2$.
:::
