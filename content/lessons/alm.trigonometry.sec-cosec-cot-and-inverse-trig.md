---
id: alm.trigonometry.sec-cosec-cot-and-inverse-trig
title: Sec, cosec, cot and inverse trig
version: 1
updated: 2026-12-29
minutes: 140
---
# Objectives
- Define $\sec\theta$, $\operatorname{cosec}\theta$ and $\cot\theta$, find their exact values at the standard angles, and evaluate them on a calculator.
- Sketch the graphs of $y = \sec x$, $y = \operatorname{cosec} x$ and $y = \cot x$ from the graphs of $\cos$, $\sin$ and $\tan$, and state their domains, ranges, periods and asymptotes; sketch transformations of them.
- Derive the identities $\sec^2\theta \equiv 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$, and use them to prove identities and to solve equations.
- Explain why $\sin$, $\cos$ and $\tan$ need restricted domains to have inverses, and state the domain and range of $\arcsin$, $\arccos$ and $\arctan$.
- Sketch the inverse trig graphs as reflections in $y = x$, and evaluate compositions such as $\arcsin(\sin x)$ and $\cos(\arcsin x)$ correctly.
- Distinguish the reciprocal $\operatorname{cosec} x = (\sin x)^{-1}$ from the inverse $\sin^{-1}x = \arcsin x$, the single most common notational error in this topic.

# Prerequisites
- Exact values of $\sin$, $\cos$, $\tan$ at $0$, $\tfrac{\pi}{6}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$ and their multiples, in radians; the signs in each quadrant (the radians lesson).
- The graphs of $y = \sin x$, $y = \cos x$ and $y = \tan x$, and the identities $\tan\theta \equiv \tfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta + \cos^2\theta \equiv 1$.
- Composite and inverse functions: one-to-one functions, domain and range, and the inverse graph as a reflection in $y = x$.
- Graph transformations $y = af(bx + c) + d$, and the reciprocal graph $y = \tfrac{1}{f(x)}$ (from the modulus and transformations lesson).
- Solving quadratic equations by factorising.

# Why these functions matter
So far trigonometry has used three functions. This lesson adds six more, in two quite different families.

**The reciprocal functions** $\sec$, $\operatorname{cosec}$ and $\cot$ are nothing new in themselves: they are $\tfrac{1}{\cos}$, $\tfrac{1}{\sin}$ and $\tfrac{1}{\tan}$. They earn names because these reciprocals turn up again and again, and naming them makes expressions shorter and patterns visible. The derivative of $\tan x$ is $\sec^2 x$; the integral of $\sec^2 x$ is $\tan x$; the identity $\sec^2\theta = 1 + \tan^2\theta$ turns many hard integrals and equations into easy ones. Historically, $\sec$ and $\cot$ were tabulated because navigators and surveyors needed them: the secant was used in Mercator's map projection, where the vertical stretch at latitude $\phi$ is $\sec\phi$.

**The inverse functions** $\arcsin$, $\arccos$ and $\arctan$ answer the reverse question: given the value of a sine, which angle produced it? You have used them on a calculator since GCSE (the $\sin^{-1}$ button). What is new is to treat them as functions in their own right, with a domain, a range and a graph, and to see why the calculator always gives one particular answer when infinitely many angles share the same sine.

For a computer scientist, both families matter. The inverse tangent, in its two-argument form `atan2(y, x)`, is how every graphics library converts a direction vector into an angle; its careful handling of the four quadrants is exactly the issue of principal values met in this lesson. And the reciprocal functions are a first example of a function with a domain full of holes, where code must check for division by zero.

**Where it is examined.** The three specifications use almost the same words: "understand and use the definitions of secant, cosecant and cotangent and of arcsin, arccos and arctan; their relationships to sine, cosine and tangent; understanding of their graphs; their ranges and domains".

- **AQA 7357**, statement E4 (definitions, graphs, domains and ranges), with the identities $\sec^2\theta \equiv 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$ in E5.
- **Edexcel 9MA0**, Topic 5.4, with the identities in 5.5.
- **OCR H240**, statements 1.05h (definitions of $\sec$, $\operatorname{cosec}$, $\cot$) and 1.05i (their graphs, ranges and domains, and the principal values of the inverse functions, written $\arcsin$ or $\sin^{-1}$ and so on, related to the graphs of $\sin$, $\cos$ and $\tan$ over the appropriate domain).

On all three boards this is **A level only**, not AS. Typical questions: sketch $y = a + b\sec x$ and state its range; prove an identity; solve a quadratic equation in $\sec$ and $\tan$; state the domain and range of $\arccos$ and sketch it; find an exact value of an expression like $\tan(\arcsin\tfrac35)$.

Pause and predict: what does the calculator's $\sin^{-1}$ button give for $\sin^{-1}(0.5)$, and why not $\tfrac{5\pi}{6}$, which has the same sine? (It gives $\tfrac{\pi}{6}$, the principal value. Of all the angles with sine 0.5, the inverse function picks the one in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. This lesson explains why that interval.)

# The reciprocal functions
**Definitions.** For any angle $\theta$ where the denominator is not zero,
$$\sec\theta = \frac{1}{\cos\theta}, \qquad \operatorname{cosec}\theta = \frac{1}{\sin\theta}, \qquad \cot\theta = \frac{1}{\tan\theta} = \frac{\cos\theta}{\sin\theta}.$$
The names come in a pattern that is easy to remember by the third letter: **s**e**c** goes with **c**os, **c**o**s**ec goes with **s**in, and **co**t goes with tan. A cruder rule that works: each of $\sec$ and $\operatorname{cosec}$ pairs with the function that does **not** share its first letter. Some books write $\csc$ for cosecant.

**Where they are undefined.** Each is undefined where its denominator is zero:

- $\sec\theta$ is undefined where $\cos\theta = 0$, at $\theta = \tfrac{\pi}{2} + n\pi$;
- $\operatorname{cosec}\theta$ is undefined where $\sin\theta = 0$, at $\theta = n\pi$;
- $\cot\theta = \tfrac{\cos\theta}{\sin\theta}$ is undefined where $\sin\theta = 0$, at $\theta = n\pi$. Note that $\cot\theta = 0$ where $\cos\theta = 0$, even though $\tan\theta$ is undefined there. The form $\tfrac{\cos\theta}{\sin\theta}$ is the safer definition for that reason.

**Exact values.** Take the reciprocal of the familiar values, and rationalise:

| $\theta$ | $\tfrac{\pi}{6}$ | $\tfrac{\pi}{4}$ | $\tfrac{\pi}{3}$ | $\tfrac{\pi}{2}$ |
|---|---|---|---|---|
| $\sec\theta$ | $\tfrac{2}{\sqrt3} = \tfrac{2\sqrt3}{3}$ | $\sqrt2$ | $2$ | undefined |
| $\operatorname{cosec}\theta$ | $2$ | $\sqrt2$ | $\tfrac{2\sqrt3}{3}$ | $1$ |
| $\cot\theta$ | $\sqrt3$ | $1$ | $\tfrac{\sqrt3}{3}$ | $0$ |

**Signs.** The reciprocal of a number has the same sign as the number, so $\sec$ has the sign of $\cos$, $\operatorname{cosec}$ the sign of $\sin$, and $\cot$ the sign of $\tan$. The quadrant rules carry over unchanged. For example, $\tfrac{2\pi}{3}$ is in the second quadrant, where cosine is negative, with reference angle $\tfrac{\pi}{3}$; so $\sec\tfrac{2\pi}{3} = -2$.

**Size.** Because $|\sin\theta| \le 1$ and $|\cos\theta| \le 1$, their reciprocals satisfy
$$|\sec\theta| \ge 1, \qquad |\operatorname{cosec}\theta| \ge 1.$$
This single fact settles many questions instantly: an equation such as $\sec x = 0.4$ or $\operatorname{cosec} x = -\tfrac13$ has **no solutions**. By contrast $\cot$ takes every real value, just as $\tan$ does.

**On a calculator.** Most calculators have no $\sec$ button. To find $\sec 1.2$, compute $\tfrac{1}{\cos 1.2} = 2.7597$; to find $\cot 2.1$, compute $\tfrac{1}{\tan 2.1} = -0.5848$. Do **not** press $\cos^{-1}$: that is the inverse function arccos, a completely different thing (see below).

**The notation trap, first look.** Powers of trig functions are written with the index after the name: $\sin^2 x$ means $(\sin x)^2$. Following that pattern, you might expect $\sin^{-1}x$ to mean $(\sin x)^{-1} = \operatorname{cosec} x$. It does **not**. By convention $\sin^{-1}x$ means the inverse function $\arcsin x$. To write the reciprocal, write $\operatorname{cosec} x$ or $(\sin x)^{-1}$ with brackets. This lesson writes $\arcsin$ to avoid the confusion entirely, and you should too in any answer where ambiguity could cost marks.

Pause and predict: what is $\operatorname{cosec}\tfrac{7\pi}{6}$? ($\tfrac{7\pi}{6} = \pi + \tfrac{\pi}{6}$, third quadrant, sine negative: $\sin\tfrac{7\pi}{6} = -\tfrac12$, so $\operatorname{cosec}\tfrac{7\pi}{6} = -2$.)

# Graphs of sec, cosec and cot
**Building a reciprocal graph.** You do not need to plot points. Sketch $y = f(x)$ lightly, then apply four rules for $y = \tfrac{1}{f(x)}$:

1. **Zeros become asymptotes.** Where $f(x) = 0$, $\tfrac{1}{f(x)}$ is undefined and $|\tfrac{1}{f}|$ grows without bound: a vertical asymptote.
2. **$\pm 1$ stay fixed.** Where $f(x) = 1$ or $-1$, so does $\tfrac{1}{f(x)}$.
3. **Large becomes small, and small becomes large.** As $|f|$ increases, $|\tfrac{1}{f}|$ decreases, so a maximum of $f$ becomes a minimum of $\tfrac{1}{f}$ (when $f > 0$), and vice versa.
4. **Signs are kept.** $\tfrac{1}{f}$ is above the axis exactly where $f$ is.

**$y = \sec x$.** Start from $y = \cos x$. It has zeros at $\pm\tfrac{\pi}{2}, \pm\tfrac{3\pi}{2}, \ldots$, which become asymptotes. The maximum $(0, 1)$ of $\cos$ becomes a **minimum** $(0, 1)$ of $\sec$; the minimum $(\pi, -1)$ of $\cos$ becomes a **maximum** $(\pi, -1)$ of $\sec$. Between asymptotes the graph is a U shape opening upwards (where $\cos > 0$) or an inverted U opening downwards (where $\cos < 0$). So:

- domain: $x \in \mathbb R$, $x \ne \tfrac{\pi}{2} + n\pi$;
- range: $y \le -1$ or $y \ge 1$;
- period $2\pi$; symmetric about the $y$-axis (sec is even, like cos).

**$y = \operatorname{cosec} x$.** The same construction on $y = \sin x$: asymptotes at $x = n\pi$, minima at $(\tfrac{\pi}{2} + 2n\pi, 1)$, maxima at $(\tfrac{3\pi}{2} + 2n\pi, -1)$. Domain $x \ne n\pi$; range $y \le -1$ or $y \ge 1$; period $2\pi$; odd, so rotationally symmetric about the origin. Since $\sin x = \cos(x - \tfrac{\pi}{2})$, the cosec graph is the sec graph translated $\tfrac{\pi}{2}$ to the right.

**$y = \cot x$.** Apply the rules to $y = \tan x$, taking care: the zeros of $\tan$ (at $n\pi$) become asymptotes of $\cot$, and the asymptotes of $\tan$ (at $\tfrac{\pi}{2} + n\pi$) become **zeros** of $\cot$, because $\tfrac{1}{\text{huge}}$ is close to 0. Each branch of $\cot$ **decreases** from $+\infty$ to $-\infty$ as $x$ goes from $n\pi$ to $(n + 1)\pi$. So:

- domain: $x \ne n\pi$;
- range: all real numbers;
- period $\pi$; odd.

Another way to see it: $\cot x = \tan(\tfrac{\pi}{2} - x)$, so the $\cot$ graph is the $\tan$ graph reflected in the $y$-axis and translated $\tfrac{\pi}{2}$ to the right.

::: viz plot x=-7:7 y=-5:5 | The curves are $y = k\cos x$ and its reciprocal $y = \tfrac{1}{k\cos x} = \tfrac1k\sec x$. Start with k = 1: notice the reciprocal touches the cosine curve exactly where $\cos x = \pm 1$, shoots off to the asymptotes where $\cos x = 0$ (at $x = \pm\tfrac{\pi}{2} \approx \pm 1.57$ and $\pm\tfrac{3\pi}{2} \approx \pm 4.71$), and never enters the band $-1 < y < 1$. Then drag k to 2: the cosine stretches to amplitude 2, while the secant branches move closer to the axis and the forbidden band shrinks to $-\tfrac12 < y < \tfrac12$. The two curves now cross where $k\cos x = \pm 1$, not at the turning points.
y = k*cos(x)
y = 1/(k*cos(x))
param k = 1 [0.5, 3]
:::

**Transformations.** Sketch transformed reciprocal graphs by transforming the key features. For $y = a + b\sec(cx)$ with $b > 0$:

- the asymptotes are where $\cos(cx) = 0$, at $x = \tfrac{1}{c}\left(\tfrac{\pi}{2} + n\pi\right)$;
- the turning points move from $y = \pm 1$ to $y = a \pm b$;
- the range is $y \le a - b$ or $y \ge a + b$;
- the period is $\tfrac{2\pi}{c}$ (and $\tfrac{\pi}{c}$ for $\cot cx$).

For example $y = 3 + 2\operatorname{cosec} x$ has range $y \le 1$ or $y \ge 5$, local minima at $(\tfrac{\pi}{2} + 2n\pi, 5)$ and local maxima at $(\tfrac{3\pi}{2} + 2n\pi, 1)$. So the equation $3 + 2\operatorname{cosec} x = k$ has no solutions for $1 < k < 5$. This "range gap" is a favourite exam question.

**The geometry behind the names.** Look back at the unit-circle figure in the small angle lesson: the tangent at $A$ meets the line $OP$ at $T$, with $AT = \tan\theta$. The length $OT$ is the hypotenuse of the right-angled triangle $OAT$ with adjacent side 1, so $OT = \tfrac{1}{\cos\theta} = \sec\theta$. The word "secant" means a cutting line, and $OT$ is a line that cuts the circle. Similarly the tangent to the circle at the top point $(0, 1)$ meets $OP$ at a distance $\operatorname{cosec}\theta$ from $O$, and the tangent length along it is $\cot\theta$. The "co-" prefix means "of the complementary angle": $\operatorname{cosec}\theta = \sec(\tfrac{\pi}{2} - \theta)$ and $\cot\theta = \tan(\tfrac{\pi}{2} - \theta)$, just as $\cos\theta = \sin(\tfrac{\pi}{2} - \theta)$.

Pause and predict: what is the period of $y = \cot 3x$, and where are its asymptotes? (Period $\tfrac{\pi}{3}$; asymptotes where $\sin 3x = 0$, at $x = \tfrac{n\pi}{3}$.)

# The Pythagorean identities
**Derivation.** Start from $\sin^2\theta + \cos^2\theta \equiv 1$ and divide every term by $\cos^2\theta$ (valid wherever $\cos\theta \ne 0$):
$$\frac{\sin^2\theta}{\cos^2\theta} + \frac{\cos^2\theta}{\cos^2\theta} \equiv \frac{1}{\cos^2\theta}, \qquad\text{so}\qquad \tan^2\theta + 1 \equiv \sec^2\theta.$$
Divide instead by $\sin^2\theta$ (valid wherever $\sin\theta \ne 0$):
$$\frac{\sin^2\theta}{\sin^2\theta} + \frac{\cos^2\theta}{\sin^2\theta} \equiv \frac{1}{\sin^2\theta}, \qquad\text{so}\qquad 1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta.$$

**A second view: Pythagoras in the triangle $OAT$.** In the unit-circle triangle $OAT$, the sides are $OA = 1$, $AT = \tan\theta$ and hypotenuse $OT = \sec\theta$. Pythagoras gives $1 + \tan^2\theta = \sec^2\theta$ directly. The three Pythagorean identities are the same right-angled triangle scaled three ways: with hypotenuse 1 (sides $\cos\theta$, $\sin\theta$), with adjacent side 1 (sides $1$, $\tan\theta$, hypotenuse $\sec\theta$), and with opposite side 1 (sides $\cot\theta$, $1$, hypotenuse $\operatorname{cosec}\theta$).

**How to remember which goes with which.** $\sec$ and $\tan$ go together (both have $\cos$ in the denominator); $\operatorname{cosec}$ and $\cot$ go together (both have $\sin$ in the denominator). The "1" is always on the same side as the $\tan$ or $\cot$ term: $\sec^2 = 1 + \tan^2$, $\operatorname{cosec}^2 = 1 + \cot^2$. A quick check with $\theta = \tfrac{\pi}{4}$: $\sec^2\tfrac{\pi}{4} = 2 = 1 + 1$.

**Rearranged forms you will use.**
$$\tan^2\theta \equiv \sec^2\theta - 1, \qquad \cot^2\theta \equiv \operatorname{cosec}^2\theta - 1, \qquad \sec^2\theta - \tan^2\theta \equiv 1.$$
The last is a difference of two squares: $(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) \equiv 1$, which is useful in harder identity questions.

**Finding one value from another.** Given $\tan\theta = 2.4$ with $\pi < \theta < \tfrac{3\pi}{2}$ (third quadrant), find $\sec\theta$:
$$\sec^2\theta = 1 + 2.4^2 = 6.76, \qquad \sec\theta = \pm 2.6.$$
In the third quadrant cosine is negative, so $\sec\theta = -2.6$. The identity gives the size and the quadrant gives the sign: always do both.

**Proving identities: a method.**

1. Start from the more complicated side; never work on both sides at once as if solving an equation.
2. Rewrite everything in terms of $\sin$ and $\cos$ if no faster route is obvious.
3. Combine fractions over a common denominator, then look for $\sin^2 + \cos^2$, or for a Pythagorean identity in reciprocal form.
4. Factorise and cancel.
5. Finish at exactly the other side, writing "$\equiv$ right-hand side" or "as required".

For example, to prove $\dfrac{1 + \sec\theta}{\tan\theta + \sin\theta} \equiv \operatorname{cosec}\theta$: multiply top and bottom by $\cos\theta$ to get $\dfrac{\cos\theta + 1}{\sin\theta + \sin\theta\cos\theta} = \dfrac{1 + \cos\theta}{\sin\theta(1 + \cos\theta)} = \dfrac{1}{\sin\theta} = \operatorname{cosec}\theta$.

::: viz steps | Proving $\dfrac{\sec\theta - \cos\theta}{\operatorname{cosec}\theta - \sin\theta} \equiv \tan^3\theta$. Before each reveal, decide what you would do next. Watch for the moment the Pythagorean identity appears in disguise.
**Rewrite in sine and cosine.** Start from the left-hand side, the more complicated one:
$$\frac{\dfrac{1}{\cos\theta} - \cos\theta}{\dfrac{1}{\sin\theta} - \sin\theta}.$$
--- step
**Combine each small fraction.**
$$\frac{1}{\cos\theta} - \cos\theta = \frac{1 - \cos^2\theta}{\cos\theta}, \qquad \frac{1}{\sin\theta} - \sin\theta = \frac{1 - \sin^2\theta}{\sin\theta}.$$
--- step
**Spot the Pythagorean identity.** $1 - \cos^2\theta = \sin^2\theta$ and $1 - \sin^2\theta = \cos^2\theta$, so the left-hand side is
$$\frac{\sin^2\theta}{\cos\theta} \div \frac{\cos^2\theta}{\sin\theta}.$$
--- step
**Divide by multiplying by the reciprocal.**
$$\frac{\sin^2\theta}{\cos\theta} \times \frac{\sin\theta}{\cos^2\theta} = \frac{\sin^3\theta}{\cos^3\theta} = \tan^3\theta. \qquad\text{(as required)}$$
--- step
**Check numerically.** At $\theta = 0.7$: $\sec 0.7 - \cos 0.7 = 0.54262$, $\operatorname{cosec} 0.7 - \sin 0.7 = 0.90805$, ratio $0.59756$; and $\tan^3 0.7 = 0.59756$. A numerical check cannot prove an identity, but it catches a wrong one instantly.
:::

Pause and predict: simplify $\dfrac{\operatorname{cosec}^2\theta - 1}{\cot\theta}$. ($\operatorname{cosec}^2\theta - 1 = \cot^2\theta$, so the expression is $\cot\theta$.)

# Solving equations with reciprocal functions
**Simple equations.** Turn the reciprocal function into its partner and solve as usual. For $\sec x = 3$ with $0 \le x < 2\pi$: $\cos x = \tfrac13$, so $x = \arccos\tfrac13 = 1.231$ or $x = 2\pi - 1.231 = 5.052$. Before starting, check the value is possible: $\sec x = 3$ is fine because $|3| \ge 1$; $\operatorname{cosec} x = 0.5$ has no solutions at all because $|\operatorname{cosec} x| \ge 1$.

**Quadratics in one function.** If an equation involves $\sec^2$ and $\sec$, or $\operatorname{cosec}^2$ and $\operatorname{cosec}$, treat it as a quadratic. Factorise, solve for the function, reject impossible values, then find the angles.

**Mixed equations: use an identity to get one function.** The typical exam equation mixes $\tan^2$ and $\sec$, or $\cot^2$ and $\operatorname{cosec}$. Replace the square using a Pythagorean identity so that everything is in one function. For example, to solve
$$2\tan^2 x + \sec x = 1, \qquad 0 \le x < 2\pi,$$
replace $\tan^2 x$ by $\sec^2 x - 1$:
$$2(\sec^2 x - 1) + \sec x = 1 \implies 2\sec^2 x + \sec x - 3 = 0 \implies (2\sec x + 3)(\sec x - 1) = 0.$$
So $\sec x = 1$ or $\sec x = -\tfrac32$, that is $\cos x = 1$ or $\cos x = -\tfrac23$. Both are possible. Worked example 3 finishes the solution.

**Which identity to use.** Look at the squared term: $\tan^2$ goes with $\sec^2$, and $\cot^2$ goes with $\operatorname{cosec}^2$. If the equation has $\sec^2$ and $\tan$, replace $\sec^2$ by $1 + \tan^2$ to get a quadratic in $\tan$. If the pair does not match (say $\sec$ and $\cot$), convert everything to $\sin$ and $\cos$.

**Dangers.**

- **Dividing by a function that can be zero** loses solutions. In $\tan x\sec x = 2\tan x$, do not divide by $\tan x$; factorise: $\tan x(\sec x - 2) = 0$, giving $\tan x = 0$ as well as $\sec x = 2$.
- **Multiplying through by a function** can create false solutions where that function is zero or the original expression is undefined. If you multiply by $\sin x$ in an equation with $\cot x$, check that no "solution" has $\sin x = 0$, where $\cot x$ does not exist.
- **Forgetting the interval.** Find every solution in the given interval by the symmetry rules: for $\cos x = c$, the solutions in $[0, 2\pi)$ are $\arccos c$ and $2\pi - \arccos c$; for $\sin x = s$, they are $\arcsin s$ and $\pi - \arcsin s$ (adding $2\pi$ to any negative value); for $\tan x = t$, they are $\arctan t$ and $\arctan t + \pi$.

Pause and predict: how many solutions does $\operatorname{cosec}^2 x = 4$ have in $0 \le x < 2\pi$? ($\operatorname{cosec} x = \pm 2$, so $\sin x = \pm\tfrac12$: $x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{7\pi}{6}, \tfrac{11\pi}{6}$, four solutions.)

# Inverse trig functions
**The problem.** A function has an inverse only if it is **one-to-one**: each output comes from exactly one input. The sine function is not one-to-one on its natural domain: $\sin x = \tfrac12$ for $x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{13\pi}{6}, \ldots$, infinitely many inputs. So "the angle whose sine is $\tfrac12$" is not well defined until we choose which one.

**The solution: restrict the domain.** Choose an interval on which sine is one-to-one and still takes every value in $[-1, 1]$ exactly once. The natural choice is $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$: sine increases steadily from $-1$ to $1$ there, and the interval contains 0, the small positive angles, and their negatives. On this restricted domain sine has an inverse, called $\arcsin$:
$$y = \arcsin x \iff \sin y = x \text{ and } -\tfrac{\pi}{2} \le y \le \tfrac{\pi}{2}.$$
The value $\arcsin x$ is called the **principal value**.

**The three inverse functions.**

| function | domain | range (principal values) | restricted function it inverts |
|---|---|---|---|
| $\arcsin x$ | $-1 \le x \le 1$ | $-\tfrac{\pi}{2} \le y \le \tfrac{\pi}{2}$ | $\sin$ on $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ |
| $\arccos x$ | $-1 \le x \le 1$ | $0 \le y \le \pi$ | $\cos$ on $[0, \pi]$ |
| $\arctan x$ | all real $x$ | $-\tfrac{\pi}{2} < y < \tfrac{\pi}{2}$ | $\tan$ on $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$ |

Three details to learn exactly:

1. **Arccos uses $[0, \pi]$, not $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$.** Cosine is not one-to-one on $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ (it is even: $\cos(-a) = \cos a$), so a different interval is needed. On $[0, \pi]$ cosine decreases steadily from 1 to $-1$. Consequently $\arccos$ of a negative number is an obtuse angle: $\arccos(-\tfrac12) = \tfrac{2\pi}{3}$, not $-\tfrac{\pi}{3}$.
2. **Arctan's range is open.** $\tan y$ never reaches $\pm\tfrac{\pi}{2}$ because $\tan$ is undefined there, so the range is $-\tfrac{\pi}{2} < y < \tfrac{\pi}{2}$ with strict inequalities, and the graph of $\arctan$ has **horizontal asymptotes** $y = \pm\tfrac{\pi}{2}$.
3. **The domains of arcsin and arccos are $[-1, 1]$.** $\arcsin 2$ does not exist (your calculator says "Math ERROR"), because no angle has sine 2.

::: viz plot x=-7:7 y=-2:2 | Why sine needs a restricted domain. The first curve is the full $y = \sin x$, the second is the principal branch on $-\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}$ (drawn over the first), and the third is the horizontal line $y = c$. Drag c anywhere between $-1$ and $1$ and count crossings with the full curve: there are five in this window when $c = 0.5$, and infinitely many on the whole axis. Now count crossings with the principal branch: always exactly one, at $x = \arcsin c$. Push c above 1 and every crossing disappears, which is why $\arcsin c$ is undefined for $c > 1$.
y = sin(x)
y = sin(x) + 0*sqrt(pi/2 - abs(x))
y = c
param c = 0.5 [-1.5, 1.5]
:::

**Graphs as reflections.** The graph of an inverse function is the reflection of the original graph in $y = x$. So:

- $y = \arcsin x$ is the reflection of the principal branch of $\sin$: it runs from $(-1, -\tfrac{\pi}{2})$ through the origin to $(1, \tfrac{\pi}{2})$, increasing, and is vertical at the ends (because sine is horizontal at $\pm\tfrac{\pi}{2}$).
- $y = \arccos x$ is the reflection of $\cos$ on $[0, \pi]$: it runs from $(-1, \pi)$ through $(0, \tfrac{\pi}{2})$ to $(1, 0)$, decreasing. It is **not** an odd function: its centre of symmetry is $(0, \tfrac{\pi}{2})$.
- $y = \arctan x$ is the reflection of the principal branch of $\tan$: it passes through the origin, increases, and flattens towards the asymptotes $y = \pm\tfrac{\pi}{2}$. The vertical asymptotes of $\tan$ become horizontal asymptotes of $\arctan$.

::: viz plot x=-1.6:3.4 y=-1.6:3.4 | The restricted cosine on $0 \le x \le \pi$, its inverse $y = \arccos x$, the mirror line $y = x$, and a horizontal line $y = c$. Notice that each point $(a, b)$ on the cosine branch appears as $(b, a)$ on the arccos curve: the start $(0, 1)$ becomes $(1, 0)$ and the end $(\pi, -1)$ becomes $(-1, \pi)$. Drag c from 0 up to 3.14: the line meets the arccos curve exactly once, so every value in $[0, \pi]$ is a principal value. Push c below 0 or above $\pi$ and the line misses the curve: that is the range of arccos.
y = cos(x) + 0*sqrt(x*(pi - x))
y = acos(x)
y = x
y = c
param c = 1 [-1, 3.5]
:::

**Using the principal value to find all solutions.** The inverse function gives one answer; symmetry gives the rest. This is why the calculator method for trig equations works: the calculator returns the principal value, and you then use the graph's symmetry and period to generate every other solution in the interval.

Pause and predict: what is $\arctan(-1)$? Is it $\tfrac{3\pi}{4}$ or $-\tfrac{\pi}{4}$? ($-\tfrac{\pi}{4}$. Both have tangent $-1$, but only $-\tfrac{\pi}{4}$ lies in the range $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$.)

# Working with inverse functions
**Two compositions that look alike and are not.** For any function and its inverse, $f(f^{-1}(x)) = x$ for every $x$ in the domain of $f^{-1}$, but $f^{-1}(f(x)) = x$ only for $x$ in the **restricted** domain of $f$. For trig:

- $\sin(\arcsin x) = x$ for **every** $x \in [-1, 1]$. The arcsin finds an angle whose sine is $x$; taking its sine gives $x$ back.
- $\arcsin(\sin x) = x$ **only** for $-\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}$. Outside that interval, arcsin returns the principal angle with the same sine, which is a different angle.

For example $\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}$, not $\tfrac{5\pi}{6}$. And $\arcsin(\sin 2.5) = \pi - 2.5 = 0.6416$, because $\sin(\pi - 2.5) = \sin 2.5$ and $\pi - 2.5$ lies in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. Similarly $\arccos\left(\cos(-\tfrac{\pi}{3})\right) = \arccos\tfrac12 = \tfrac{\pi}{3}$.

**Exact values of mixed expressions: draw the triangle.** To find $\cos(\arcsin x)$, let $\theta = \arcsin x$, so $\sin\theta = x$ with $\theta \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. Then $\cos\theta = \pm\sqrt{1 - x^2}$ by Pythagoras. In that interval, $\cos\theta \ge 0$, so
$$\cos(\arcsin x) = \sqrt{1 - x^2}.$$
The sign argument is essential and is where marks are lost: the range of the inverse function tells you which quadrant the angle is in. For a specific number, draw a right-angled triangle. For $\tan(\arccos\tfrac35)$: the angle has adjacent 3 and hypotenuse 5, so opposite 4, and $\arccos\tfrac35$ is in $[0, \tfrac{\pi}{2}]$ because $\tfrac35 > 0$. So $\tan(\arccos\tfrac35) = \tfrac43$. Likewise $\cos(\arctan\tfrac34) = \tfrac45$ (a 3-4-5 triangle again) and $\sec(\arctan x) = \sqrt{1 + x^2}$ (from $\sec^2 = 1 + \tan^2$, with $\sec > 0$ because the angle is in $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$).

**The complementary identity.** For every $x \in [-1, 1]$,
$$\arcsin x + \arccos x = \frac{\pi}{2}.$$
Proof: let $\theta = \arcsin x$, so $\sin\theta = x$ and $-\tfrac{\pi}{2} \le \theta \le \tfrac{\pi}{2}$. Then $\cos(\tfrac{\pi}{2} - \theta) = \sin\theta = x$, and $\tfrac{\pi}{2} - \theta$ lies in $[0, \pi]$, the range of arccos. So $\arccos x = \tfrac{\pi}{2} - \theta$, and the result follows. Geometrically: in a right-angled triangle, the two acute angles add to $\tfrac{\pi}{2}$, and one has sine $x$ while the other has cosine $x$. Numerically: $\arcsin 0.3 + \arccos 0.3 = 0.30469 + 1.26610 = 1.57080 = \tfrac{\pi}{2}$.

The same argument gives, for $x > 0$, $\arctan x + \arctan\tfrac1x = \tfrac{\pi}{2}$ (the two acute angles of a right-angled triangle with legs 1 and $x$). For $x < 0$ the sum is $-\tfrac{\pi}{2}$, because both arctans are then negative: the kind of detail that separates a full-mark answer from a nearly-right one.

**Equations involving inverse functions.** To solve an equation such as $\arccos x = \arctan 2$, take the cosine of both sides: $x = \cos(\arctan 2)$. A triangle with opposite 2 and adjacent 1 has hypotenuse $\sqrt5$, so $x = \tfrac{1}{\sqrt5} = \tfrac{\sqrt5}{5}$. Always check that the answer is in the domain and that the angles match the ranges; taking a function of both sides can introduce solutions that do not satisfy the original equation.

**A note on $\operatorname{arcsec}$.** You might ask whether $\sec$ has an inverse too. It does ($\operatorname{arcsec} x = \arccos\tfrac1x$ for $|x| \ge 1$), but it is not on any A level specification. If you meet $\sec\theta = k$, convert to $\cos\theta = \tfrac1k$ and use arccos.

Pause and predict: is $\arccos(\cos 4)$ equal to 4? (No: 4 is outside $[0, \pi]$. Since $\cos 4 = \cos(2\pi - 4)$ and $2\pi - 4 = 2.283$ is in $[0, \pi]$, $\arccos(\cos 4) = 2\pi - 4 \approx 2.283$.)

# How this topic is examined
**Question types and a method for each.**

1. **Exact values.** "Find the exact value of $\operatorname{cosec}\tfrac{4\pi}{3}$." Find the partner function by quadrant, reference angle and sign, then take the reciprocal and rationalise: $-\tfrac{2\sqrt3}{3}$.
2. **Sketch and state the range.** "Sketch $y = 2 - \sec x$ for $-\pi \le x \le \pi$ and state its range." Sketch the partner function lightly, build the reciprocal by the four rules, then transform. Label the asymptotes with their equations and the turning points with coordinates. State the range in inequality form: $y \le 1$ or $y \ge 3$.
3. **Prove an identity.** Start from the harder side; convert to $\sin$ and $\cos$; use a Pythagorean identity; end at the other side.
4. **Solve an equation with a mix of functions.** Use $\sec^2 = 1 + \tan^2$ or $\operatorname{cosec}^2 = 1 + \cot^2$ to get a quadratic in one function; factorise; reject impossible values ($|\sec| < 1$ or $|\operatorname{cosec}| < 1$); find every solution in the interval; give answers in the form asked (exact multiples of $\pi$, or decimals to the stated accuracy).
5. **Inverse function facts.** "State the domain and range of $\arccos$; sketch $y = \arccos x$." Learn the table exactly, including strict and non-strict inequalities.
6. **Exact value of a composition.** "Show that $\tan(\arcsin x) = \tfrac{x}{\sqrt{1 - x^2}}$." Let $\theta = \arcsin x$; draw the triangle or use Pythagoras; justify the sign from the range.
7. **Transformations of inverse functions.** "Sketch $y = \arcsin(x - 1)$, stating the domain and range." Translate the domain to $[0, 2]$; the range is unchanged.

**What earns the marks.** M1 for using the correct identity (correctly signed: $\tan^2 = \sec^2 - 1$, not $\sec^2 + 1$); M1 for solving the quadratic; A1 for each correct set of solutions, with B1 for rejecting an impossible root with a reason. In sketches, B marks for the correct shape, the asymptotes, and the turning points. In inverse questions, B1 for each of domain and range.

Pause and predict: when solving $\cot^2 x = 3\operatorname{cosec} x - 3$, which identity do you use? ($\cot^2 x = \operatorname{cosec}^2 x - 1$, giving $\operatorname{cosec}^2 x - 3\operatorname{cosec} x + 2 = 0$, so $\operatorname{cosec} x = 1$ or $2$.)

# Worked examples
::: example d1 | Exact values of reciprocal and inverse functions
Find the exact values of:
(a) $\sec\tfrac{2\pi}{3}$, (b) $\operatorname{cosec}\tfrac{5\pi}{4}$, (c) $\cot\tfrac{\pi}{3}$, (d) $\arcsin(-\tfrac12)$, (e) $\arccos(-\tfrac{\sqrt3}{2})$, (f) $\arctan\sqrt3$.
--- solution
(a) $\tfrac{2\pi}{3} = \pi - \tfrac{\pi}{3}$, second quadrant, cosine negative: $\cos\tfrac{2\pi}{3} = -\tfrac12$, so $\sec\tfrac{2\pi}{3} = -2$.

(b) $\tfrac{5\pi}{4} = \pi + \tfrac{\pi}{4}$, third quadrant, sine negative: $\sin\tfrac{5\pi}{4} = -\tfrac{\sqrt2}{2}$, so $\operatorname{cosec}\tfrac{5\pi}{4} = -\tfrac{2}{\sqrt2} = -\sqrt2$.

(c) $\tan\tfrac{\pi}{3} = \sqrt3$, so $\cot\tfrac{\pi}{3} = \tfrac{1}{\sqrt3} = \tfrac{\sqrt3}{3}$.

(d) We need the angle in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ with sine $-\tfrac12$: $\arcsin(-\tfrac12) = -\tfrac{\pi}{6}$.

(e) We need the angle in $[0, \pi]$ with cosine $-\tfrac{\sqrt3}{2}$. The reference angle is $\tfrac{\pi}{6}$ and cosine is negative in the second quadrant: $\arccos(-\tfrac{\sqrt3}{2}) = \pi - \tfrac{\pi}{6} = \tfrac{5\pi}{6}$. (Not $-\tfrac{\pi}{6}$, which has cosine $+\tfrac{\sqrt3}{2}$, and not $\tfrac{7\pi}{6}$, which is outside the range.)

(f) The angle in $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$ with tangent $\sqrt3$ is $\tfrac{\pi}{3}$.
:::

::: example d2 | Sketching a transformed cosec graph
(a) Sketch $y = 1 + \operatorname{cosec} x$ for $0 < x < 2\pi$, showing the asymptotes and the coordinates of the turning points.
(b) State the range of the function on this interval.
(c) Find the set of values of $k$ for which $1 + \operatorname{cosec} x = k$ has no solutions.
--- solution
(a) Start from $y = \sin x$: zeros at $0, \pi, 2\pi$ become asymptotes of $\operatorname{cosec} x$. The maximum $(\tfrac{\pi}{2}, 1)$ of $\sin$ becomes a minimum $(\tfrac{\pi}{2}, 1)$ of $\operatorname{cosec}$; the minimum $(\tfrac{3\pi}{2}, -1)$ becomes a maximum $(\tfrac{3\pi}{2}, -1)$. On $(0, \pi)$ the curve is a U shape above the axis; on $(\pi, 2\pi)$ an inverted U below it.

Now translate up by 1: asymptotes $x = 0$, $x = \pi$, $x = 2\pi$ (unchanged); local minimum $(\tfrac{\pi}{2}, 2)$; local maximum $(\tfrac{3\pi}{2}, 0)$. The lower branch just touches the $x$-axis at $(\tfrac{3\pi}{2}, 0)$.

(b) Range: $y \le 0$ or $y \ge 2$.

(c) No solutions when $k$ lies in the gap between the branches: $0 < k < 2$. (At $k = 0$ and $k = 2$ there is exactly one solution each, at the turning points.)
:::

::: example d2 | Solving with a Pythagorean identity
Solve $2\tan^2 x + \sec x = 1$ for $0 \le x < 2\pi$, giving your answers to 3 decimal places where they are not exact.
--- solution
Use $\tan^2 x = \sec^2 x - 1$:
$$2(\sec^2 x - 1) + \sec x = 1 \implies 2\sec^2 x + \sec x - 3 = 0 \implies (2\sec x + 3)(\sec x - 1) = 0.$$
So $\sec x = 1$ or $\sec x = -\tfrac32$. Both satisfy $|\sec x| \ge 1$, so both are possible.

$\sec x = 1 \implies \cos x = 1 \implies x = 0$ (in the interval $0 \le x < 2\pi$; $2\pi$ is excluded).

$\sec x = -\tfrac32 \implies \cos x = -\tfrac23$. The principal value is $x = \arccos(-\tfrac23) = 2.3005$, and the other solution is $2\pi - 2.3005 = 3.9827$.

Solutions: $x = 0$, $x = 2.301$, $x = 3.983$.

Check: at $x = 2.3005$, $\tan^2 x = \sec^2 x - 1 = \tfrac94 - 1 = \tfrac54$, so $2 \times \tfrac54 - \tfrac32 = 1$. Correct.

Mark scheme points: M1 for the identity, M1 for a three-term quadratic solved, A1 for $\cos x = 1$ and $\cos x = -\tfrac23$, A1 for $x = 0$, A1 for both $2.301$ and $3.983$.
:::

::: example d3 | Proving an identity
Prove that $\dfrac{\sec\theta - \cos\theta}{\operatorname{cosec}\theta - \sin\theta} \equiv \tan^3\theta$, and state the values of $\theta$ in $0 \le \theta \le 2\pi$ for which the left-hand side is undefined.
--- solution
Starting from the left-hand side and writing it in terms of $\sin$ and $\cos$:
$$\frac{\sec\theta - \cos\theta}{\operatorname{cosec}\theta - \sin\theta} = \frac{\dfrac{1 - \cos^2\theta}{\cos\theta}}{\dfrac{1 - \sin^2\theta}{\sin\theta}} = \frac{\dfrac{\sin^2\theta}{\cos\theta}}{\dfrac{\cos^2\theta}{\sin\theta}} = \frac{\sin^2\theta}{\cos\theta} \times \frac{\sin\theta}{\cos^2\theta} = \frac{\sin^3\theta}{\cos^3\theta} = \tan^3\theta.$$

The left-hand side is undefined where $\sec\theta$ or $\operatorname{cosec}\theta$ is undefined, or where the denominator $\operatorname{cosec}\theta - \sin\theta = \tfrac{\cos^2\theta}{\sin\theta}$ is zero:

- $\cos\theta = 0$: $\theta = \tfrac{\pi}{2}, \tfrac{3\pi}{2}$ (also the denominator is zero here);
- $\sin\theta = 0$: $\theta = 0, \pi, 2\pi$.

So the identity holds for all $\theta$ in the interval except $0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}, 2\pi$. (At $\theta = 0$ and $\pi$ the right-hand side $\tan^3\theta = 0$ exists, but the left does not: an identity holds only where both sides are defined.)
:::

::: example d3 | An equation with two inverse functions
Solve $3\arcsin x = \arccos x$, giving $x$ exactly and to 4 decimal places.
--- solution
Use $\arccos x = \tfrac{\pi}{2} - \arcsin x$, valid for all $x \in [-1, 1]$. Let $a = \arcsin x$:
$$3a = \frac{\pi}{2} - a \implies 4a = \frac{\pi}{2} \implies a = \frac{\pi}{8}.$$
Since $\tfrac{\pi}{8}$ lies in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$, it is a valid value of arcsin, and
$$x = \sin\frac{\pi}{8} = 0.3827 \text{ (4 d.p.)}.$$
Check: $3\arcsin(0.38268) = 3 \times 0.39270 = 1.17810$ and $\arccos(0.38268) = 1.17810$. Correct.

(With the half-angle formula from a later lesson, $\sin\tfrac{\pi}{8} = \tfrac12\sqrt{2 - \sqrt2}$ exactly.) The key step is the complementary identity, which turns two different inverse functions into one.
:::

::: stretch | Sums of arctangents
(a) Using the formula $\tan(A + B) = \dfrac{\tan A + \tan B}{1 - \tan A\tan B}$ (proved in the compound angle lesson), show that $\arctan\tfrac12 + \arctan\tfrac13 = \tfrac{\pi}{4}$. Explain carefully why the answer is $\tfrac{\pi}{4}$ and not $\tfrac{5\pi}{4}$ or $-\tfrac{3\pi}{4}$.
(b) Hence, using a result from this lesson, show that $\arctan 1 + \arctan 2 + \arctan 3 = \pi$.
(c) Computers have calculated $\pi$ to trillions of digits with formulae of the same kind, such as Machin's $\tfrac{\pi}{4} = 4\arctan\tfrac15 - \arctan\tfrac{1}{239}$. Why are small arguments like $\tfrac15$ and $\tfrac{1}{239}$ useful? (Think about the small angle approximation $\arctan x \approx x$.)
--- solution
(a) Let $A = \arctan\tfrac12$ and $B = \arctan\tfrac13$. Then
$$\tan(A + B) = \frac{\tfrac12 + \tfrac13}{1 - \tfrac16} = \frac{\tfrac56}{\tfrac56} = 1.$$
So $A + B$ is an angle with tangent 1, which could be $\tfrac{\pi}{4} + n\pi$. To decide which: $\tfrac12$ and $\tfrac13$ are between 0 and 1, and arctan is increasing with $\arctan 0 = 0$ and $\arctan 1 = \tfrac{\pi}{4}$, so $0 < A < \tfrac{\pi}{4}$ and $0 < B < \tfrac{\pi}{4}$. Hence $0 < A + B < \tfrac{\pi}{2}$, and the only angle in that interval with tangent 1 is $\tfrac{\pi}{4}$.

(b) For $x > 0$, $\arctan x + \arctan\tfrac1x = \tfrac{\pi}{2}$. So $\arctan 2 = \tfrac{\pi}{2} - \arctan\tfrac12$ and $\arctan 3 = \tfrac{\pi}{2} - \arctan\tfrac13$. Then
$$\arctan 1 + \arctan 2 + \arctan 3 = \frac{\pi}{4} + \pi - \left(\arctan\tfrac12 + \arctan\tfrac13\right) = \frac{\pi}{4} + \pi - \frac{\pi}{4} = \pi.$$
(Numerically: $0.78540 + 1.10715 + 1.24905 = 3.14159$.)

(c) For small $x$, $\arctan x \approx x$, and the next terms of the series $\arctan x = x - \tfrac{x^3}{3} + \tfrac{x^5}{5} - \cdots$ shrink very fast when $x$ is small: each term is about $x^2$ times the previous one. With $x = \tfrac{1}{239}$, each term is about 57,000 times smaller than the one before, so a few terms give many digits. With $x = 1$ (the formula $\tfrac{\pi}{4} = \arctan 1$) the terms shrink so slowly that a million terms give only about six correct digits. Machin's formula checks out: $4\arctan\tfrac15 - \arctan\tfrac{1}{239} = 0.785398\ldots = \tfrac{\pi}{4}$.
:::

# Common mistakes
- **Confusing $\sin^{-1}x$ with $\operatorname{cosec} x$.** $\sin^{-1}x = \arcsin x$, an angle; $\operatorname{cosec} x = \tfrac{1}{\sin x}$, a ratio. Never press $\cos^{-1}$ to find $\sec$.
- **Pairing the wrong functions.** $\sec$ is $\tfrac{1}{\cos}$, not $\tfrac{1}{\sin}$; $\operatorname{cosec}$ is $\tfrac{1}{\sin}$.
- **Sign errors in the identities.** $\tan^2\theta = \sec^2\theta - 1$, not $1 - \sec^2\theta$ or $\sec^2\theta + 1$.
- **Keeping impossible roots.** $\sec x = \tfrac12$ or $\operatorname{cosec} x = -\tfrac13$ have no solutions; say so and reject them.
- **The wrong range for arccos.** $\arccos$ gives values in $[0, \pi]$, so $\arccos$ of a negative number is obtuse. $\arccos(-\tfrac12) = \tfrac{2\pi}{3}$, not $-\tfrac{\pi}{3}$.
- **Closed brackets on arctan's range.** It is $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$, strict; the graph has horizontal asymptotes.
- **Assuming $\arcsin(\sin x) = x$ for every $x$.** It holds only for $x \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$.
- **Forgetting the sign in $\cos(\arcsin x)$.** Use the range of arcsin to justify $\cos \ge 0$.
- **Asymptotes of cot in the wrong place.** They are where $\sin x = 0$ (at $n\pi$), and $\cot$ is zero where $\tan$ has its asymptotes.
- **Dividing by $\tan x$ or $\sec x$** and losing solutions; factorise instead.

# Exam technique
- On a sketch, draw asymptotes as dashed lines and label each with its equation ($x = \tfrac{\pi}{2}$), and give coordinates of every turning point.
- State ranges with "or" and inequalities ($y \le -1$ or $y \ge 1$), and domains with the excluded points ($x \ne n\pi$).
- In a solve question, list the quadratic's roots in the reciprocal function, convert each to $\sin$, $\cos$ or $\tan$, and reject any impossible value with a reason in words.
- When a question says "exact", leave answers as multiples of $\pi$ and surds, rationalised.
- For inverse function compositions, write "since $\theta \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$, $\cos\theta \ge 0$": this is the B1 that most candidates miss.
- Check your solutions in the original equation, especially if you multiplied through by a trig function.

# Board notes
- **AQA 7357.** E4 covers the definitions of $\sec$, $\operatorname{cosec}$, $\cot$ and of $\arcsin$, $\arccos$, $\arctan$, their relationships to $\sin$, $\cos$, $\tan$, their graphs, ranges and domains. E5 adds $\sec^2\theta \equiv 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$. Both are full A level only; AQA AS (7356) has only $\tan\theta \equiv \tfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta + \cos^2\theta \equiv 1$.
- **Edexcel 9MA0.** Topic 5.4 matches AQA E4 word for word, and 5.5 contains the reciprocal Pythagorean identities. Edexcel frequently sets "solve, using an identity" equations in $\sec$ and $\tan$ or $\operatorname{cosec}$ and $\cot$, and sketches of $y = \arcsin x$ or $y = \arccos x$ with transformations.
- **OCR H240.** 1.05h (definitions) and 1.05i (graphs, ranges and domains, and the principal values of the inverse relations, which may be written $\arcsin$ or $\sin^{-1}$ and so on, related to $\sin$, $\cos$, $\tan$ over the appropriate domain). The reciprocal identities come in the identity statements that follow. OCR's delivery guide stresses seeing $\sin$ and $\arcsin$ as functions, not just calculator keys.
- **Notation.** All three boards accept both $\sin^{-1}x$ and $\arcsin x$; $\operatorname{cosec}$ is the standard British spelling, and $\csc$ is accepted.
- **Later use.** In differentiation (all boards), $\tfrac{\mathrm d}{\mathrm dx}\tan x = \sec^2 x$, $\tfrac{\mathrm d}{\mathrm dx}\sec x = \sec x\tan x$, and so on. Differentiating $\arcsin$, $\arccos$ and $\arctan$ is in Further Mathematics.

# Connections
- **Small angle approximations** (previous lesson): $\sec\theta \approx 1 + \tfrac12\theta^2$, $\cot\theta \approx \tfrac{1}{\theta}$, and $\arctan x \approx x$ for small $x$.
- **Composite and inverse functions**: one-to-one functions, restricted domains and reflections in $y = x$ are exactly what the inverse trig functions need.
- **Graph transformations and reciprocal graphs**: the four rules for $y = \tfrac{1}{f(x)}$.
- **Trig identities** (next lesson) and **compound and double angle formulae**: more identities to prove and equations to solve with the same methods.
- **Differentiation and integration**: $\sec^2 x$ is the derivative of $\tan x$, and $\sec^2 = 1 + \tan^2$ is the key to integrals such as $\int\tan^2 x\,\mathrm dx$.
- **Further Mathematics**: derivatives of inverse trig functions, integrals that give arcsin and arctan, and the hyperbolic functions, which have a parallel set of reciprocal functions and identities.
- **Computer science**: `atan2(y, x)` and principal values; checking for division by zero where a reciprocal function is undefined.

# Summary
- $\sec\theta = \tfrac{1}{\cos\theta}$, $\operatorname{cosec}\theta = \tfrac{1}{\sin\theta}$, $\cot\theta = \tfrac{\cos\theta}{\sin\theta}$; each has the sign of its partner, and $|\sec|, |\operatorname{cosec}| \ge 1$.
- Graphs: zeros of the partner become asymptotes; $\pm 1$ stay; maxima and minima swap. $\sec$ and $\operatorname{cosec}$ have range $y \le -1$ or $y \ge 1$ and period $2\pi$; $\cot$ has range $\mathbb R$, period $\pi$, asymptotes at $n\pi$.
- $\sec^2\theta \equiv 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$, from dividing $\sin^2 + \cos^2 = 1$ by $\cos^2$ or $\sin^2$.
- Mixed equations: use the identity to get a quadratic in one function, reject impossible values, find all solutions.
- $\arcsin: [-1, 1] \to [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$; $\arccos: [-1, 1] \to [0, \pi]$; $\arctan: \mathbb R \to (-\tfrac{\pi}{2}, \tfrac{\pi}{2})$. Their graphs are reflections of the restricted functions in $y = x$.
- $\sin(\arcsin x) = x$ always; $\arcsin(\sin x) = x$ only on $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. $\arcsin x + \arccos x = \tfrac{\pi}{2}$.
- $\sin^{-1}x$ means $\arcsin x$, not $\operatorname{cosec} x$.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.5 E: Trigonometry, statements E4 (sec, cosec, cot, arcsin, arccos, arctan; graphs, ranges and domains) and E5 (the identities). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 5: Trigonometry, 5.4 and 5.5.
- OCR, A-level Mathematics A H240, Section 1.05 Trigonometry delivery guide, statements 1.05h and 1.05i and the listed misconceptions about treating sin and arcsin as functions. https://ocr-live-prd95.cambridgeassessment.org.uk/Images/416575-section-1.05-trigonometry-delivery-guide-version-1-.docx
- A Level Maths Revision, topic summary "Trigonometry: small angle approximations and inverse trig functions", for the domains and ranges and the warning that $\sin^{-1}$ is not the reciprocal. https://alevelmathsrevision.com/topic-summary/trigonometry-small-angle-approximations-and-inverse-trig-functions/
- TLMaths, A-level Maths, Full A level, E: Trigonometry (reciprocal and inverse trig functions videos). https://sites.google.com/view/tlmaths/home/a-level-maths
- Underground Mathematics, for problems on inverse functions and identities. https://undergroundmathematics.org/

# Retrieval
Q: Define $\sec$, $\operatorname{cosec}$ and $\cot$.
A: $\sec\theta = \tfrac{1}{\cos\theta}$, $\operatorname{cosec}\theta = \tfrac{1}{\sin\theta}$, $\cot\theta = \tfrac{\cos\theta}{\sin\theta}$.
Q: What is the range of $y = \sec x$?
A: $y \le -1$ or $y \ge 1$.
Q: Where are the asymptotes of $y = \cot x$, and where are its zeros?
A: Asymptotes at $x = n\pi$ (where $\sin x = 0$); zeros at $x = \tfrac{\pi}{2} + n\pi$.
Q: State the two reciprocal Pythagorean identities.
A: $\sec^2\theta \equiv 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$.
Q: State the domain and range of $\arccos x$.
A: Domain $-1 \le x \le 1$; range $0 \le y \le \pi$.
Q: State the domain and range of $\arctan x$.
A: Domain all real $x$; range $-\tfrac{\pi}{2} < y < \tfrac{\pi}{2}$ (strict), with horizontal asymptotes $y = \pm\tfrac{\pi}{2}$.
Q: Why must sine be restricted before it has an inverse?
A: It is not one-to-one: many angles share each sine value. On $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ it is one-to-one and takes every value in $[-1, 1]$.
Q: What is $\arcsin(\sin\tfrac{5\pi}{6})$?
A: $\tfrac{\pi}{6}$, the principal value with the same sine.
Q: Simplify $\cos(\arcsin x)$.
A: $\sqrt{1 - x^2}$, positive because $\arcsin x \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$.
Q: What does $\sin^{-1}x$ mean?
A: $\arcsin x$, the inverse function, not $\operatorname{cosec} x$.

# Questions
::: q mcq d1 id=sc-01 sec=1 kind=detail
For AQA, Edexcel and OCR, the reciprocal and inverse trig functions are:
- [ ] AS and A level on all three boards
- [ ] AS on OCR only
- [x] A level only on all three boards
- [ ] Further Mathematics only
--- explanation
AQA E4, Edexcel 5.4 and OCR 1.05h/1.05i are all in the full A level, not the AS. They are not Further Mathematics content, although Further Mathematics differentiates the inverse functions. OCR's AS includes radians but not these functions.
:::

::: q mcq d1 id=sc-02 sec=2 kind=detail
Which definition is correct?
- [ ] $\sec\theta = \dfrac{1}{\sin\theta}$
- [x] $\sec\theta = \dfrac{1}{\cos\theta}$
- [ ] $\operatorname{cosec}\theta = \dfrac{1}{\cos\theta}$
- [ ] $\cot\theta = \dfrac{\sin\theta}{\cos\theta}$
--- explanation
Sec pairs with cos (the third letter rule). $\tfrac{1}{\sin\theta}$ is cosec, so the first and third options swap the pairs; $\tfrac{\sin\theta}{\cos\theta}$ is $\tan$, not $\cot$.
:::

::: q numeric d1 id=sc-03 sec=2 answer=2 tol=0
Find the exact value of $\sec\tfrac{\pi}{3}$.
--- explanation
$\cos\tfrac{\pi}{3} = \tfrac12$, so $\sec\tfrac{\pi}{3} = 2$.
:::

::: q numeric d2 id=sc-04 sec=2 answer=-0.585 tol=0.001
Find $\cot 2.1$ (radians), to 3 significant figures.
--- explanation
$\cot 2.1 = \tfrac{1}{\tan 2.1} = \tfrac{1}{-1.7098} = -0.585$. Negative because 2.1 radians is in the second quadrant, where $\tan$ is negative.
:::

::: q mcq d1 id=sc-05 sec=2 kind=detail
What does $\sin^{-1}x$ mean in A level notation?
- [ ] $\dfrac{1}{\sin x}$
- [ ] $\operatorname{cosec} x$
- [x] $\arcsin x$, the angle in $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ whose sine is $x$
- [ ] $\sin\dfrac{1}{x}$
--- explanation
By convention the index $-1$ on a trig function name means the inverse function, unlike $\sin^2 x = (\sin x)^2$. The first two options are the same thing, the reciprocal, which must be written $(\sin x)^{-1}$ or $\operatorname{cosec} x$. The last changes the argument.
:::

::: q mcq d1 id=sc-06 sec=3 kind=detail
What is the range of $y = \operatorname{cosec} x$?
- [ ] $-1 \le y \le 1$
- [x] $y \le -1$ or $y \ge 1$
- [ ] all real numbers
- [ ] $y \ge 1$
--- explanation
Since $|\sin x| \le 1$, $|\operatorname{cosec} x| \ge 1$, and both signs occur. $-1 \le y \le 1$ is the range of $\sin$; all reals is the range of $\cot$; $y \ge 1$ forgets the negative branches where $\sin x < 0$.
:::

::: q mcq d2 id=sc-07 sec=3
Where are the vertical asymptotes of $y = \cot x$?
- [ ] At $x = \tfrac{\pi}{2} + n\pi$
- [x] At $x = n\pi$
- [ ] At $x = \tfrac{n\pi}{2}$
- [ ] It has none
--- explanation
$\cot x = \tfrac{\cos x}{\sin x}$ is undefined where $\sin x = 0$. At $\tfrac{\pi}{2} + n\pi$ (where $\tan$ has its asymptotes), $\cot x = 0$: these are zeros, not asymptotes. $\tfrac{n\pi}{2}$ includes both, and $\cot$ certainly has asymptotes.
:::

::: q numeric d2 id=sc-08 sec=3 answer=1.047 tol=0.001
State the period of $y = \cot 3x$, to 3 decimal places.
--- explanation
$\cot$ has period $\pi$, so $\cot 3x$ has period $\tfrac{\pi}{3} = 1.047$.
:::

::: q numeric d2 id=sc-09 sec=3 answer=1 tol=0
The curve $y = 3 + 2\operatorname{cosec} x$ has local maximum points on its lower branches. What is their $y$-coordinate?
--- explanation
The local maxima of $\operatorname{cosec} x$ are at $y = -1$ (where $\sin x = -1$). Then $y = 3 + 2(-1) = 1$. The range is $y \le 1$ or $y \ge 5$.
:::

::: q mcq d1 id=sc-10 sec=4 kind=detail
Which identity is correct?
- [ ] $\sec^2\theta \equiv 1 + \cot^2\theta$
- [ ] $\tan^2\theta \equiv 1 + \sec^2\theta$
- [x] $\operatorname{cosec}^2\theta \equiv 1 + \cot^2\theta$
- [ ] $\cot^2\theta \equiv 1 + \operatorname{cosec}^2\theta$
--- explanation
Divide $\sin^2\theta + \cos^2\theta \equiv 1$ by $\sin^2\theta$. The first option mixes the pairs (sec goes with tan). The second and fourth put the 1 on the wrong side: at $\theta = \tfrac{\pi}{4}$, $\tan^2 = 1$ but $1 + \sec^2 = 3$.
:::

::: q numeric d2 id=sc-11 sec=4 answer=-2.6 tol=0.001
Given that $\tan\theta = 2.4$ and $\pi < \theta < \tfrac{3\pi}{2}$, find the exact value of $\sec\theta$.
--- explanation
$\sec^2\theta = 1 + 5.76 = 6.76$, so $\sec\theta = \pm 2.6$. In the third quadrant $\cos\theta < 0$, so $\sec\theta = -2.6$.
:::

::: q numeric d1 id=sc-12 sec=5 answer=1.231 tol=0.001
Solve $\sec x = 3$ for $0 < x < \tfrac{\pi}{2}$, to 3 decimal places.
--- explanation
$\cos x = \tfrac13$, so $x = \arccos\tfrac13 = 1.231$.
:::

::: q numeric d1 id=sc-13 sec=5 answer=0 tol=0 kind=detail
How many solutions does $\operatorname{cosec} x = 0.5$ have in $0 \le x < 2\pi$?
--- explanation
None: it would need $\sin x = 2$, impossible because $|\operatorname{cosec} x| \ge 1$ always.
:::

::: q numeric d2 id=sc-14 sec=5 answer=3.983 tol=0.001 kind=detail
In worked example 3, the equation $2\tan^2 x + \sec x = 1$ was solved for $0 \le x < 2\pi$. What is the largest solution, to 3 decimal places?
--- explanation
$\cos x = -\tfrac23$ gives $x = 2.3005$ and $2\pi - 2.3005 = 3.983$; the other solution is $x = 0$.
:::

::: q mcq d1 id=sc-15 sec=6 kind=detail
What is the range of $\arccos x$?
- [ ] $-\tfrac{\pi}{2} \le y \le \tfrac{\pi}{2}$
- [x] $0 \le y \le \pi$
- [ ] $-1 \le y \le 1$
- [ ] $0 \le y < 2\pi$
--- explanation
Cosine is one-to-one on $[0, \pi]$, so that is the range of arccos. $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ is arcsin's range (cosine is not one-to-one there, being even); $[-1, 1]$ is the domain; $[0, 2\pi)$ contains each cosine value twice.
:::

::: q mcq d2 id=sc-16 sec=6 kind=detail
Which statement about $\arctan$ is correct?
- [ ] Domain $[-1, 1]$, range $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$
- [ ] Domain all reals, range $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$
- [x] Domain all reals, range $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$, with horizontal asymptotes $y = \pm\tfrac{\pi}{2}$
- [ ] Domain all reals, range $[0, \pi]$
--- explanation
Tan takes every real value on $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$, so arctan accepts all reals, and $\pm\tfrac{\pi}{2}$ are never reached (tan is undefined there), giving asymptotes. $[-1, 1]$ is the domain of arcsin and arccos; closed brackets wrongly include $\pm\tfrac{\pi}{2}$; $[0, \pi]$ is arccos's range.
:::

::: q numeric d1 id=sc-17 sec=6 answer=-0.6435 tol=0.0001
Find $\arcsin(-0.6)$ in radians, to 4 decimal places.
--- explanation
$\arcsin(-0.6) = -0.6435$, a negative angle in $[-\tfrac{\pi}{2}, 0]$, because arcsin is odd.
:::

::: q mcq d2 id=sc-18 sec=6
Why must the domain of $\sin$ be restricted to define $\arcsin$?
- [ ] Because $\sin$ is undefined outside $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$
- [x] Because $\sin$ is not one-to-one on $\mathbb R$, so an inverse would not give a single output
- [ ] Because the calculator cannot evaluate $\sin$ outside that interval
- [ ] Because $\sin$ is an odd function
--- explanation
A function has an inverse only if it is one-to-one. Sine is defined everywhere (so the first option is false), calculators evaluate it everywhere, and being odd has nothing to do with being invertible (arctan inverts the odd function tan after a restriction for the same one-to-one reason).
:::

::: q numeric d2 id=sc-19 sec=7 answer=0.6416 tol=0.0001
Find $\arcsin(\sin 2.5)$, to 4 decimal places.
--- explanation
2.5 is outside $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$, so the answer is not 2.5. Since $\sin(\pi - 2.5) = \sin 2.5$ and $\pi - 2.5 = 0.6416$ lies in the range, $\arcsin(\sin 2.5) = 0.6416$.
:::

::: q numeric d2 id=sc-20 sec=7 answer=0.8 tol=0
Find the exact value of $\cos(\arctan\tfrac34)$.
--- explanation
A right-angled triangle with opposite 3 and adjacent 4 has hypotenuse 5, so the cosine is $\tfrac45 = 0.8$, positive because $\arctan\tfrac34 \in (0, \tfrac{\pi}{2})$.
:::

::: q numeric d1 id=sc-21 sec=7 answer=1.5708 tol=0.0001 kind=detail
Find $\arcsin 0.3 + \arccos 0.3$, to 4 decimal places.
--- explanation
For every $x \in [-1, 1]$, $\arcsin x + \arccos x = \tfrac{\pi}{2} = 1.5708$.
:::

::: q mcq d2 id=sc-22 sec=8 kind=detail
Solving an equation gives $(\sec x - 2)(2\sec x + 1) = 0$. What should you write next?
- [ ] $\sec x = 2$ or $\sec x = -\tfrac12$, giving four solutions in $[0, 2\pi)$
- [x] $\sec x = 2$ only, since $\sec x = -\tfrac12$ is impossible because $|\sec x| \ge 1$
- [ ] $\cos x = 2$ or $\cos x = -\tfrac12$
- [ ] $\sec x = -\tfrac12$ only
--- explanation
The B1 for rejecting an impossible root needs the reason. $\sec x = -\tfrac12$ would need $\cos x = -2$. The third option forgets to take reciprocals ($\sec x = 2$ means $\cos x = \tfrac12$); the fourth keeps the impossible root and throws away the valid one.
:::

::: q written d2 id=sc-23 sec=5 marks=6
Solve $3\cot^2 x - 5\operatorname{cosec} x + 1 = 0$ for $0 < x < 2\pi$, giving your answers in terms of $\pi$.
--- markscheme
- M1 Uses $\cot^2 x = \operatorname{cosec}^2 x - 1$.
- A1 $3\operatorname{cosec}^2 x - 5\operatorname{cosec} x - 2 = 0$.
- M1 Factorises or solves: $(3\operatorname{cosec} x + 1)(\operatorname{cosec} x - 2) = 0$.
- B1 Rejects $\operatorname{cosec} x = -\tfrac13$ because $|\operatorname{cosec} x| \ge 1$.
- M1 $\sin x = \tfrac12$.
- A1 $x = \tfrac{\pi}{6}$ and $x = \tfrac{5\pi}{6}$ only.
--- model
Using $\cot^2 x = \operatorname{cosec}^2 x - 1$:
$$3(\operatorname{cosec}^2 x - 1) - 5\operatorname{cosec} x + 1 = 0 \implies 3\operatorname{cosec}^2 x - 5\operatorname{cosec} x - 2 = 0.$$
Factorising: $(3\operatorname{cosec} x + 1)(\operatorname{cosec} x - 2) = 0$, so $\operatorname{cosec} x = 2$ or $\operatorname{cosec} x = -\tfrac13$.

$\operatorname{cosec} x = -\tfrac13$ is impossible, since $|\operatorname{cosec} x| \ge 1$ for all $x$.

$\operatorname{cosec} x = 2 \implies \sin x = \tfrac12 \implies x = \tfrac{\pi}{6}$ or $x = \pi - \tfrac{\pi}{6} = \tfrac{5\pi}{6}$.
--- explanation
Check: at $x = \tfrac{\pi}{6}$, $\cot^2 x = 3$ and $\operatorname{cosec} x = 2$, so $9 - 10 + 1 = 0$.
:::

::: q written d2 id=sc-24 sec=4 marks=4
Prove that $\dfrac{1 + \sec\theta}{\tan\theta + \sin\theta} \equiv \operatorname{cosec}\theta$.
--- markscheme
- M1 Writes the left-hand side in terms of $\sin\theta$ and $\cos\theta$, or multiplies top and bottom by $\cos\theta$.
- A1 $\dfrac{\cos\theta + 1}{\sin\theta + \sin\theta\cos\theta}$.
- M1 Factorises the denominator as $\sin\theta(1 + \cos\theta)$.
- A1 Cancels to $\dfrac{1}{\sin\theta} = \operatorname{cosec}\theta$, with a concluding statement.
--- model
Multiply the numerator and denominator of the left-hand side by $\cos\theta$:
$$\frac{1 + \sec\theta}{\tan\theta + \sin\theta} = \frac{\cos\theta + 1}{\sin\theta + \sin\theta\cos\theta} = \frac{1 + \cos\theta}{\sin\theta(1 + \cos\theta)} = \frac{1}{\sin\theta} = \operatorname{cosec}\theta. \quad\text{(as required)}$$
--- explanation
The cancellation needs $1 + \cos\theta \ne 0$, which holds wherever the left-hand side is defined (at $\theta = \pi$ the denominator $\tan\theta + \sin\theta$ is zero).
:::

::: q written d3 id=sc-25 sec=7 marks=6
(a) Sketch $y = \arccos x$, stating its domain and range and the coordinates of its end points.
(b) Show that, for $0 < x \le 1$, $\tan(\arccos x) = \dfrac{\sqrt{1 - x^2}}{x}$.
(c) Hence, or otherwise, solve $\arccos x = \arctan 2$, giving $x$ exactly.
--- markscheme
- B1 Decreasing curve from $(-1, \pi)$ through $(0, \tfrac{\pi}{2})$ to $(1, 0)$.
- B1 Domain $-1 \le x \le 1$, range $0 \le y \le \pi$.
- M1 Lets $\theta = \arccos x$, so $\cos\theta = x$, and finds $\sin\theta = \sqrt{1 - x^2}$.
- A1 Justifies $\sin\theta \ge 0$ because $\theta \in [0, \pi]$, giving the result.
- M1 Sets $\tfrac{\sqrt{1 - x^2}}{x} = 2$ (or takes cosines: $x = \cos(\arctan 2)$).
- A1 $x = \tfrac{1}{\sqrt5} = \tfrac{\sqrt5}{5}$.
--- model
(a) The graph of $y = \arccos x$ is the reflection of $y = \cos x$, $0 \le x \le \pi$, in $y = x$. It decreases from $(-1, \pi)$ through $(0, \tfrac{\pi}{2})$ to $(1, 0)$. Domain $-1 \le x \le 1$; range $0 \le y \le \pi$.

(b) Let $\theta = \arccos x$, so $\cos\theta = x$ and $0 \le \theta \le \pi$. Then $\sin^2\theta = 1 - x^2$, and since $\sin\theta \ge 0$ for $\theta \in [0, \pi]$, $\sin\theta = \sqrt{1 - x^2}$. So
$$\tan(\arccos x) = \frac{\sin\theta}{\cos\theta} = \frac{\sqrt{1 - x^2}}{x}, \qquad 0 < x \le 1.$$

(c) $\arctan 2$ lies in $(0, \tfrac{\pi}{2})$, so any solution has $x = \cos(\arctan 2) > 0$, and taking tangents of both sides with (b) gives $\tfrac{\sqrt{1 - x^2}}{x} = 2$. Then $1 - x^2 = 4x^2$, so $x^2 = \tfrac15$ and, as $x > 0$, $x = \tfrac{1}{\sqrt5} = \tfrac{\sqrt5}{5}$.
--- explanation
Check: $\arccos\tfrac{1}{\sqrt5} = 1.10715$ and $\arctan 2 = 1.10715$. The restriction $x > 0$ in (c) is what lets you discard $x = -\tfrac{1}{\sqrt5}$, which would give an obtuse arccos.
:::
