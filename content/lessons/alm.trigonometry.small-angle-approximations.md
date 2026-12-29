---
id: alm.trigonometry.small-angle-approximations
title: Small angle approximations
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- State the three small angle approximations $\sin\theta \approx \theta$, $\tan\theta \approx \theta$ and $\cos\theta \approx 1 - \tfrac12\theta^2$, and explain why each one holds only when $\theta$ is in radians and close to 0.
- Prove geometrically that $\sin\theta < \theta < \tan\theta$ for $0 < \theta < \tfrac{\pi}{2}$, and deduce that $\tfrac{\sin\theta}{\theta} \to 1$ as $\theta \to 0$.
- Derive the cosine approximation in three different ways, and explain why it needs a $\theta^2$ term when the sine and tangent approximations do not.
- Judge how accurate the approximations are, and how the error grows as $\theta$ grows.
- Use the approximations to simplify expressions to the form $a + b\theta + c\theta^2$, including ones with scaled arguments such as $\sin 3\theta$ and shifted arguments such as $\sin(\tfrac{\pi}{6} + \theta)$.
- Use them to find limits and to differentiate $\sin x$ and $\cos x$ from first principles.
- Apply them in modelling: pendulums, distant objects and nearly flat triangles.

# Prerequisites
- Radians, arcs and sectors (the previous lesson): $s = r\theta$, sector area $\tfrac12 r^2\theta$, triangle area $\tfrac12 ab\sin C$, and the limit $\tfrac{\sin\theta}{\theta} \to 1$ met informally there.
- The unit-circle definitions of $\sin$, $\cos$ and $\tan$, and the identity $\sin^2\theta + \cos^2\theta \equiv 1$.
- The binomial expansion of $(1 + x)^n$ for rational $n$, in particular $\sqrt{1 + x} \approx 1 + \tfrac12 x$ for small $x$.
- Expanding brackets and collecting terms by powers of a variable.
- Helpful but not essential: the compound angle formula $\sin(A + B) \equiv \sin A\cos B + \cos A\sin B$ (a later lesson proves it; this lesson uses it twice).

# Why small angles matter
Most of mathematics is too hard to do exactly, so a large part of a mathematician's skill is knowing when a hard function can be replaced by an easy one. The small angle approximations are the first time the A level asks you to do this deliberately. They say that for an angle $\theta$ measured in **radians** and close to 0,
$$\sin\theta \approx \theta, \qquad \tan\theta \approx \theta, \qquad \cos\theta \approx 1 - \tfrac12\theta^2.$$
A trigonometric function, which no calculator can evaluate without a long algorithm, becomes a polynomial you can handle with pencil and paper.

This is not a party trick. It is the reason so much of physics and engineering is solvable at all:

1. **The pendulum.** The exact equation of motion of a swinging pendulum involves $\sin\theta$ and has no solution in elementary functions. Replace $\sin\theta$ by $\theta$ and it becomes the equation of simple harmonic motion, whose solution is a cosine wave with period $2\pi\sqrt{\tfrac{l}{g}}$. Every pendulum clock relied on that approximation.
2. **Optics and astronomy.** A distant object of size $d$ at distance $D$ subtends an angle $\theta$ with $\tan\theta \approx \theta$, so $d \approx D\theta$. Astronomers measure the sizes of planets, and surveyors measure heights, this way.
3. **Calculus.** The derivatives of $\sin x$ and $\cos x$ come straight out of these approximations, as the section on limits shows. So does every Taylor series you will meet in Further Mathematics or at university: the small angle approximations are the first terms of the series $\sin\theta = \theta - \tfrac{\theta^3}{6} + \cdots$ and $\cos\theta = 1 - \tfrac{\theta^2}{2} + \tfrac{\theta^4}{24} - \cdots$.
4. **Computing.** Graphics engines, robotics controllers and physics simulations use the same idea, called linearisation, to replace a hard non-linear model by a simple one near an operating point. A computer scientist who can see when $\sin\theta \approx \theta$ is safe, and when it is not, writes faster and more trustworthy code.

**Where it is examined.** All three boards use nearly identical words: "understand and use the standard small angle approximations of sine, cosine and tangent", with $\theta$ in radians.

- **AQA 7357**, statement E2, with the three approximations written out and "where $\theta$ is in radians".
- **Edexcel 9MA0**, Topic 5.2, in the same words.
- **OCR H240**, statement 1.05e. OCR's delivery guide places it in the second stage of the course and gives the typical task: find an approximate expression for a given function "neglecting terms in $\theta^3$ and above".

On all three boards the topic is **A level only**, not AS, because it depends on radian measure. Questions are usually short (3 to 5 marks): show that an expression is approximately $a + b\theta + c\theta^2$, or use that form to estimate a value or solve an equation. The approximations also appear inside longer questions: differentiation from first principles of $\sin x$ and $\cos x$, and occasional modelling questions in mechanics.

Pause and predict: is $\sin 0.01$ a little more or a little less than $0.01$? (A little less. The next section proves $\sin\theta < \theta$ for every positive $\theta$; in fact $\sin 0.01 = 0.0099998$.)

# The geometry: sin θ < θ < tan θ
**Intuition first.** Draw the unit circle, centre $O$, and mark $A = (1, 0)$. Turn through a small angle $\theta$ to the point $P = (\cos\theta, \sin\theta)$. Three lengths now describe "how far up" $P$ is:

- the vertical height of $P$ above $OA$, which is $\sin\theta$;
- the arc $AP$, which is $r\theta = \theta$ because $r = 1$;
- the length $AT$ of the tangent at $A$ up to where it meets the line $OP$ extended, which is $\tan\theta$ (in the right-angled triangle $OAT$, the adjacent side $OA$ is 1, so the opposite side $AT$ is $\tan\theta$).

For a small angle, all three are almost the same length: the arc is almost straight, so it almost coincides with both the vertical drop and the tangent. That is the whole idea of $\sin\theta \approx \theta \approx \tan\theta$.

::: viz svg | The unit circle with a small angle θ at O. Compare the three marked lengths: the height PN is $\sin\theta$, the arc AP is $\theta$, and the tangent AT is $\tan\theta$. Notice the order: the height is shortest, the tangent is longest, and the arc is squeezed in between. Imagine shrinking θ: all three collapse onto the same tiny vertical segment at A, which is why they become equal in ratio.
<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
  <path d="M280,220 A240,240 0 0,0 207.9,48.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.4"/>
  <line x1="40" y1="220" x2="280" y2="220" stroke="currentColor" stroke-width="1.5"/>
  <line x1="40" y1="220" x2="280" y2="72.9" stroke="currentColor" stroke-width="1.5"/>
  <line x1="280" y1="220" x2="280" y2="72.9" stroke="currentColor" stroke-width="2.5"/>
  <line x1="244.6" y1="94.6" x2="244.6" y2="220" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 3"/>
  <path d="M280,220 A240,240 0 0,0 244.6,94.6" fill="none" stroke="currentColor" stroke-width="4"/>
  <path d="M90,220 A50,50 0 0,0 82.6,193.9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="96" y="210" fill="currentColor">θ</text>
  <text x="24" y="236" fill="currentColor">O</text>
  <text x="284" y="236" fill="currentColor">A</text>
  <text x="230" y="88" fill="currentColor">P</text>
  <text x="285" y="70" fill="currentColor">T</text>
  <text x="238" y="236" fill="currentColor">N</text>
  <text x="200" y="175" fill="currentColor">sin θ</text>
  <text x="286" y="150" fill="currentColor">tan θ</text>
  <text x="252" y="125" fill="currentColor">θ</text>
  <text x="150" y="236" fill="currentColor">1</text>
</svg>
:::

**The proof by areas.** Lengths are awkward to compare directly (the arc is curved), but areas are easy. For $0 < \theta < \tfrac{\pi}{2}$, look at three regions, each contained in the next:

1. Triangle $OAP$: base $OA = 1$, height $\sin\theta$, so area $\tfrac12\sin\theta$.
2. Sector $OAP$: radius 1, angle $\theta$, so area $\tfrac12\theta$.
3. Triangle $OAT$: base $OA = 1$, height $AT = \tan\theta$, so area $\tfrac12\tan\theta$.

The triangle $OAP$ lies inside the sector, and the sector lies inside triangle $OAT$. So
$$\tfrac12\sin\theta < \tfrac12\theta < \tfrac12\tan\theta, \qquad\text{that is,}\qquad \sin\theta < \theta < \tan\theta.$$
This inequality is exact, not approximate, and it is worth remembering in its own right.

**From the inequality to the limit.** Divide every part by $\sin\theta$, which is positive here:
$$1 < \frac{\theta}{\sin\theta} < \frac{1}{\cos\theta}.$$
Take reciprocals, which reverses the inequalities:
$$\cos\theta < \frac{\sin\theta}{\theta} < 1.$$
As $\theta \to 0$, $\cos\theta \to 1$. The ratio $\tfrac{\sin\theta}{\theta}$ is trapped between $\cos\theta$ and 1, which squeeze together, so it is forced to 1 as well:
$$\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1.$$
The same argument with negative $\theta$ works because $\tfrac{\sin\theta}{\theta}$ is unchanged when $\theta$ is replaced by $-\theta$ (both top and bottom change sign). For the tangent, $\tfrac{\tan\theta}{\theta} = \tfrac{\sin\theta}{\theta} \times \tfrac{1}{\cos\theta} \to 1 \times 1 = 1$.

**What "$\approx$" means here.** The statement $\sin\theta \approx \theta$ does **not** mean that the difference $\theta - \sin\theta$ is small compared with 1; that would be true of the useless statement $\sin\theta \approx 0$ too. It means that the **ratio** tends to 1: the relative error $\tfrac{\theta - \sin\theta}{\sin\theta}$ tends to 0. Measured in that honest way, $\sin\theta \approx 0$ is a terrible approximation (100% wrong) and $\sin\theta \approx \theta$ is an excellent one.

**Why radians.** The area of a sector is $\tfrac12 r^2\theta$ only when $\theta$ is in radians, so the proof only works in radians. In degrees, a sector of angle $\theta^\circ$ has area $\tfrac{\pi}{360}\theta$, and the same argument gives $\sin(\theta^\circ) \approx \tfrac{\pi}{180}\theta$. For example $\sin 5^\circ = 0.08716$, which is nothing like 5, but is close to $5 \times \tfrac{\pi}{180} = 0.08727$. So before using any small angle approximation, convert the angle to radians.

Pause and predict: using the inequality, which is bigger, $\sin 0.2$ or $\tan 0.2$, and roughly by how much? (Tan is bigger: $\sin 0.2 = 0.19867$ and $\tan 0.2 = 0.20271$. The arc, 0.2, is squeezed between them, closer to the sine.)

# The cosine approximation
The cosine approximation looks different: $\cos\theta \approx 1 - \tfrac12\theta^2$, with a squared term and a half. The first thing to see is why the simplest guess, $\cos\theta \approx 1$, is not good enough, and the second is where the $\tfrac12$ comes from. Here are three derivations; the second idea of each is the reason to read all three.

**Why not just $\cos\theta \approx 1$?** It is true that $\cos\theta \to 1$ as $\theta \to 0$, and in the ratio sense $\cos\theta \approx 1$ is a perfectly good approximation. But it says nothing about **how** $\cos\theta$ departs from 1, and in many problems that departure is the whole point. In $1 - \cos\theta$, or in a cosine rule like $a^2 = b^2 + c^2 - 2bc\cos\theta$ for a nearly flat triangle, the leading 1 cancels and the answer lives entirely in the next term. So the cosine approximation keeps one more term than the obvious one.

**Derivation 1: from the double angle formula.** The identity $\cos\theta \equiv 1 - 2\sin^2\tfrac{\theta}{2}$ (one of the double angle formulae, proved in a later lesson) expresses the departure of $\cos\theta$ from 1 in terms of a sine. If $\theta$ is small, so is $\tfrac{\theta}{2}$, and $\sin\tfrac{\theta}{2} \approx \tfrac{\theta}{2}$. Therefore
$$\cos\theta = 1 - 2\sin^2\frac{\theta}{2} \approx 1 - 2\left(\frac{\theta}{2}\right)^2 = 1 - \frac{\theta^2}{2}.$$
This is the derivation mark schemes have in mind if a question says "use the identity ... to show that ...".

**Derivation 2: from Pythagoras and the binomial expansion.** For small $\theta$, $\cos\theta$ is positive, so
$$\cos\theta = \sqrt{1 - \sin^2\theta} \approx \sqrt{1 - \theta^2}.$$
The binomial expansion $(1 + x)^{1/2} = 1 + \tfrac12 x - \tfrac18 x^2 + \cdots$ with $x = -\theta^2$ gives
$$\sqrt{1 - \theta^2} = 1 - \tfrac12\theta^2 - \tfrac18\theta^4 - \cdots \approx 1 - \tfrac12\theta^2.$$
This derivation shows where the $\tfrac12$ comes from: it is the $\tfrac12$ in $\sqrt{1 + x} \approx 1 + \tfrac12 x$.

**Derivation 3: from the chord.** In the unit circle, the chord $AP$ cutting off an angle $\theta$ has length $2\sin\tfrac{\theta}{2}$ (from the previous lesson), which is approximately the arc $\theta$. By Pythagoras on the points $A = (1, 0)$ and $P = (\cos\theta, \sin\theta)$,
$$AP^2 = (1 - \cos\theta)^2 + \sin^2\theta = 1 - 2\cos\theta + \cos^2\theta + \sin^2\theta = 2 - 2\cos\theta.$$
Since $AP \approx \theta$, we get $2 - 2\cos\theta \approx \theta^2$, so $\cos\theta \approx 1 - \tfrac12\theta^2$. This derivation explains the picture: $1 - \cos\theta$ is the short horizontal gap $NA$ between the foot of $P$ and the point $A$. That gap is tiny compared with $\theta$ (it is about half of $\theta^2$), which is why $P$ looks as if it is directly above $A$ for small angles.

**Why the cosine approximation has no $\theta$ term.** The function $\cos$ is **even**: $\cos(-\theta) = \cos\theta$. Its graph is symmetric about the $y$-axis and has a maximum at $\theta = 0$, so it is flat there. A term like $k\theta$ would tilt the graph and break the symmetry. So the first correction to 1 has to be a $\theta^2$ term, with a negative coefficient because the graph bends down. By contrast $\sin$ and $\tan$ are **odd** functions, which pass through the origin with gradient 1, so their best simple approximation is the line $y = \theta$, and the next correction is a $\theta^3$ term, not a $\theta^2$ term.

**This last fact matters more than it looks.** Because the sine and tangent approximations have no $\theta^2$ error, $\sin\theta \approx \theta$ is correct **to second order**: the error is about $\tfrac16\theta^3$ for sine and $\tfrac13\theta^3$ for tangent. So when a question says "neglect terms in $\theta^3$ and higher", all three approximations are accurate to exactly the order you need, and you can mix them freely. That is why the three approximations come as a set.

**The tangent approximation from the other two.** Dividing,
$$\tan\theta = \frac{\sin\theta}{\cos\theta} \approx \frac{\theta}{1 - \tfrac12\theta^2} = \theta\left(1 - \tfrac12\theta^2\right)^{-1} \approx \theta\left(1 + \tfrac12\theta^2\right) = \theta + \tfrac12\theta^3.$$
To second order this is just $\theta$. (The true cubic term is $\tfrac13\theta^3$, not $\tfrac12\theta^3$, because $\sin\theta \approx \theta$ also dropped a cubic term, $-\tfrac16\theta^3$. Cubic terms are beyond the A level, which is exactly why you stop at $\theta^2$.)

::: viz plot x=-2:2 y=-2:2 | Scaled arguments. The curves are $\sin(a\theta)$ and its approximation $a\theta$, and $\cos(a\theta)$ and its approximation $1 - \tfrac12(a\theta)^2$, with θ along the x-axis. Start at a = 1 and notice the window around 0 where each curve and its approximation are indistinguishable; the sine pair separates at about 0.5 and the cosine pair at about 0.9. Now drag a to 3: the window shrinks to a third of its width. So $\sin 3\theta \approx 3\theta$ needs θ three times smaller than $\sin\theta \approx \theta$ does: what must be small is the whole argument $a\theta$.
y = sin(a*x)
y = a*x
y = cos(a*x)
y = 1 - (a*x)^2/2
param a = 1 [0.5, 4]
:::

Pause and predict: what is the small angle approximation for $\cos 2\theta$? Is it $1 - \theta^2$, $1 - 2\theta^2$ or $1 - 4\theta^2$? (Replace $\theta$ by $2\theta$ throughout: $1 - \tfrac12(2\theta)^2 = 1 - 2\theta^2$. The common slip is to write $1 - \tfrac12 \cdot 2\theta^2 = 1 - \theta^2$, squaring only the $\theta$.)

# How accurate are the approximations?
An approximation is only useful if you know how good it is. Here is the evidence, computed directly (relative error $= \tfrac{\text{approximation} - \text{true}}{\text{true}}$, as a percentage):

| $\theta$ (radians) | $\sin\theta$ | error in $\theta$ | $\cos\theta$ | error in $1 - \tfrac12\theta^2$ | $\tan\theta$ | error in $\theta$ |
|---|---|---|---|---|---|---|
| 0.1 | 0.099833 | $+0.17\%$ | 0.995004 | $-0.0004\%$ | 0.100335 | $-0.33\%$ |
| 0.2 | 0.198669 | $+0.67\%$ | 0.980067 | $-0.007\%$ | 0.202710 | $-1.34\%$ |
| 0.5 | 0.479426 | $+4.3\%$ | 0.877583 | $-0.29\%$ | 0.546302 | $-8.5\%$ |
| 1.0 | 0.841471 | $+18.8\%$ | 0.540302 | $-7.5\%$ | 1.557408 | $-35.8\%$ |

Four things to notice.

1. **The signs match the geometry.** $\theta$ overestimates $\sin\theta$ and underestimates $\tan\theta$, exactly as $\sin\theta < \theta < \tan\theta$ says.
2. **The cosine approximation is the most accurate.** At $\theta = 0.5$ it is within 0.3%. That is because its error is a fourth-power term, about $\tfrac{1}{24}\theta^4$, while the sine and tangent errors are cubic.
3. **The errors grow fast.** For the sine, multiplying $\theta$ by 2 (from 0.1 to 0.2) multiplies the relative error by about 4 (from 0.17% to 0.67%). The relative error of $\sin\theta \approx \theta$ is about $\tfrac16\theta^2$, of $\tan\theta \approx \theta$ about $\tfrac13\theta^2$, and of $\cos\theta \approx 1 - \tfrac12\theta^2$ about $\tfrac{1}{24}\theta^4$. Halve the angle and the sine and tangent errors are quartered.
4. **"Small" depends on how accurate you need to be.** For 1% accuracy, $\sin\theta \approx \theta$ is fine up to $\theta = 0.244$ (about $14^\circ$), $\tan\theta \approx \theta$ up to $\theta = 0.173$ (about $10^\circ$), and the cosine approximation all the way up to $\theta = 0.662$ (about $38^\circ$). An angle of 1 radian is never small.

**Where the error terms come from, in outline.** The A level does not ask you to derive the error terms, but the idea is accessible. Each approximation is the start of an infinite series (the Maclaurin series, in Further Mathematics):
$$\sin\theta = \theta - \frac{\theta^3}{6} + \frac{\theta^5}{120} - \cdots, \quad \cos\theta = 1 - \frac{\theta^2}{2} + \frac{\theta^4}{24} - \cdots, \quad \tan\theta = \theta + \frac{\theta^3}{3} + \cdots$$
The first omitted term is the error, to a very good approximation. For example, at $\theta = 0.1$ the first omitted sine term is $\tfrac{0.001}{6} = 0.000167$, and indeed $0.1 - 0.099833 = 0.000167$.

::: viz plot x=0:1 y=0:10 | Relative error, as a percentage, of each approximation against θ in radians: the first curve is for $\sin\theta \approx \theta$, the second for $\tan\theta \approx \theta$, the third for $\cos\theta \approx 1 - \tfrac12\theta^2$, and the horizontal line is the accuracy you can tolerate. Start with p = 1 and read off where each curve crosses the line: at about 0.24 for sine, 0.17 for tangent and 0.66 for cosine. Then drag p to 5 and notice the crossings move only to about 0.54, 0.39 and 0.93: five times the tolerance buys much less than five times the angle, because the errors grow like $\theta^2$ and $\theta^4$.
y = 100*(x - sin(x))/sin(x)
y = 100*(tan(x) - x)/tan(x)
y = 100*abs(1 - x^2/2 - cos(x))/cos(x)
y = p
param p = 1 [0.2, 10]
:::

**Absolute and relative error.** The table uses relative error because it is the honest measure for a ratio statement. But in a problem where the expression has a leading constant, such as $1 + 5\theta + 2\theta^2$, the absolute error is what affects the final answer, and it is of order $\theta^3$. So an approximation correct to $\theta^2$ at $\theta = 0.05$ is typically good to about four decimal places. Worked example 2 shows this numerically.

Pause and predict: roughly what is the relative error of $\sin\theta \approx \theta$ at $\theta = 0.05$? (About $\tfrac16(0.05)^2 = 0.00042$, that is 0.042%, a quarter of the error at 0.1.)

# Simplifying expressions
This is the main exam use. A typical question: "Given that $\theta$ is small, show that $f(\theta) \approx a + b\theta + c\theta^2$" or "find an approximate expression for $f(\theta)$ in the form ...".

**The method.**

1. **Replace** every trig function by its approximation, keeping the argument whole: $\sin k\theta \approx k\theta$, $\tan k\theta \approx k\theta$, $\cos k\theta \approx 1 - \tfrac12(k\theta)^2 = 1 - \tfrac{k^2}{2}\theta^2$.
2. **Expand** the brackets.
3. **Discard** every term in $\theta^3$ or higher (unless the question says otherwise), and collect the rest by powers of $\theta$.
4. If there is a **quotient**, write the denominator as $(1 + \text{small})$ and use the binomial expansion, or, if the top and bottom both start with the same power of $\theta$, cancel that power first.

**Example of the method.** Approximate $f(\theta) = 3\cos 2\theta - \sin\theta\tan 3\theta$.
Replace: $3\left(1 - \tfrac12(2\theta)^2\right) - (\theta)(3\theta)$.
Expand: $3 - 6\theta^2 - 3\theta^2$.
Collect: $f(\theta) \approx 3 - 9\theta^2$.

**Products and powers.** Squaring an approximation produces higher-order terms that you then discard:
$$\cos^2\theta \approx \left(1 - \tfrac12\theta^2\right)^2 = 1 - \theta^2 + \tfrac14\theta^4 \approx 1 - \theta^2.$$
Consistency check: $\sin^2\theta + \cos^2\theta \approx \theta^2 + 1 - \theta^2 = 1$. The identity survives the approximation, a good sign that the approximations are consistent to second order. Similarly
$$\sec\theta = \frac{1}{\cos\theta} \approx \left(1 - \tfrac12\theta^2\right)^{-1} \approx 1 + \tfrac12\theta^2,$$
using $(1 - x)^{-1} \approx 1 + x$.

**Quotients.** If both top and bottom tend to 0, cancel the common power of $\theta$ before anything else:
$$\frac{\sin 4\theta}{\tan 2\theta} \approx \frac{4\theta}{2\theta} = 2, \qquad \frac{1 - \cos 2\theta}{\theta\sin\theta} \approx \frac{2\theta^2}{\theta^2} = 2.$$
If the denominator tends to a non-zero constant, divide using the binomial expansion, as for $\sec\theta$ above.

**Shifted arguments: the trap.** The approximations apply only to small arguments. An expression such as $\sin\left(\tfrac{\pi}{6} + \theta\right)$ has argument close to $\tfrac{\pi}{6}$, which is not small, so $\sin\left(\tfrac{\pi}{6} + \theta\right) \approx \tfrac{\pi}{6} + \theta$ is wrong. Expand first with the compound angle formula, which separates out the small angle:
$$\sin\left(\tfrac{\pi}{6} + \theta\right) = \sin\tfrac{\pi}{6}\cos\theta + \cos\tfrac{\pi}{6}\sin\theta \approx \tfrac12\left(1 - \tfrac12\theta^2\right) + \tfrac{\sqrt3}{2}\theta = \tfrac12 + \tfrac{\sqrt3}{2}\theta - \tfrac14\theta^2.$$
Check at $\theta = 0.1$: the true value is $\sin(0.62360) = 0.58396$, and the approximation gives $0.5 + 0.08660 - 0.0025 = 0.58410$. Some shifts need only a symmetry: $\cos(\pi - \theta) = -\cos\theta \approx -1 + \tfrac12\theta^2$ and $\sin(\pi + \theta) = -\sin\theta \approx -\theta$.

**Why this is legitimate, said a second way.** Each approximation is the original function with an error of order $\theta^3$ (sine and tangent) or $\theta^4$ (cosine). When you multiply two such expressions, each of which starts at order $\theta^0$ or $\theta^1$, the error terms only ever produce terms of order $\theta^3$ or higher. So after discarding $\theta^3$ and above, the $\theta^0$, $\theta^1$ and $\theta^2$ coefficients you keep are **exactly** the true ones. You are not getting a rough answer; you are getting the first three coefficients of the function's true expansion, exactly. The one exception is division by an expression that starts at order $\theta$ (as in $\tfrac{1 - \cos\theta}{\theta}$): dividing lowers the order of the error, so you can then trust fewer terms. That is why such quotients are only asked for their limiting value.

Pause and predict: what is the approximation of $2\sin 3\theta\cos\theta$, neglecting $\theta^3$ and above? ($2(3\theta)(1 - \tfrac12\theta^2) = 6\theta - 3\theta^3 \approx 6\theta$.)

# Limits and differentiation from first principles
**Limits.** Many limits that look impossible at first, because they give $\tfrac00$, become routine. As $x \to 0$,
$$\frac{1 - \cos 6x}{x^2} \approx \frac{\tfrac12(6x)^2}{x^2} = 18 \quad\text{so the limit is 18,}$$
$$\frac{\sin 5x}{\tan 2x} \approx \frac{5x}{2x} = \frac52 \quad\text{so the limit is } \tfrac52.$$
The reasoning is the "ratio tends to 1" meaning of the approximation: $\tfrac{\sin 5x}{\tan 2x} = \tfrac{\sin 5x}{5x}\cdot\tfrac{2x}{\tan 2x}\cdot\tfrac{5}{2}$, and the first two factors each tend to 1.

**The two key limits.** Differentiation needs exactly these two:
$$\lim_{h \to 0}\frac{\sin h}{h} = 1, \qquad \lim_{h \to 0}\frac{\cos h - 1}{h} = 0.$$
The first was proved by squeezing. For the second, $\tfrac{\cos h - 1}{h} \approx \tfrac{-\tfrac12 h^2}{h} = -\tfrac12 h \to 0$. Geometrically: the cosine graph is flat at 0, so its chord gradient from 0 to $h$ tends to 0.

**Derivative of $\cos x$ from first principles.** All three boards require you to differentiate $\sin x$ and $\cos x$ from first principles (in their differentiation sections), and the small angle approximations are the tool. Step through the derivation for $\cos x$ below; worked example 5 does $\sin x$ in mark-scheme layout.

::: viz steps | Differentiating $\cos x$ from first principles. Before revealing each step, predict what comes next. The key move is separating the expression into one piece multiplied by $\tfrac{\cos h - 1}{h}$ and one multiplied by $\tfrac{\sin h}{h}$.
**Start from the definition.** The derivative is the limit of the gradient of a chord from $x$ to $x + h$:
$$f'(x) = \lim_{h \to 0}\frac{\cos(x + h) - \cos x}{h}.$$
--- step
**Expand with the compound angle formula** $\cos(A + B) = \cos A\cos B - \sin A\sin B$:
$$\frac{\cos x\cos h - \sin x\sin h - \cos x}{h}.$$
--- step
**Group by the functions of $x$**, which do not depend on $h$:
$$\cos x\left(\frac{\cos h - 1}{h}\right) - \sin x\left(\frac{\sin h}{h}\right).$$
--- step
**Use the small angle approximations** for the small angle $h$: $\cos h - 1 \approx -\tfrac12 h^2$ and $\sin h \approx h$, so
$$\frac{\cos h - 1}{h} \approx -\tfrac12 h \to 0, \qquad \frac{\sin h}{h} \to 1 \quad\text{as } h \to 0.$$
--- step
**Conclude.** $f'(x) = \cos x \times 0 - \sin x \times 1 = -\sin x$. The minus sign comes from the compound angle formula, and the whole result depends on $h$ being in radians: in degrees, $\tfrac{\sin h^\circ}{h} \to \tfrac{\pi}{180}$, and the derivative would carry that factor.
:::

**A numerical check of the idea.** Take $x = 1$ and $h = 0.001$. The chord gradient is $\tfrac{\cos 1.001 - \cos 1}{0.001} = -0.84174$, and $-\sin 1 = -0.84147$. The difference, $0.00027$, is about $\tfrac12 h\cos 1$: the $-\tfrac12 h$ from the first bracket, multiplied by $\cos x$. As $h$ shrinks, so does the difference.

**What the mark scheme looks for.** In a first-principles proof the marks typically go: B1 for the correct definition with a limit, M1 for expanding with the compound angle formula, M1 for grouping and using both limits with a statement of what each tends to, and A1 for a correct conclusion with no errors and "$h \to 0$" (or $\delta x \to 0$) written correctly throughout. Dropping the limit notation, or writing "$= 0$" where you mean "$\to 0$", can cost the final mark.

Pause and predict: what does $\tfrac{1 - \cos x}{x \sin x}$ tend to as $x \to 0$? ($\tfrac{\frac12 x^2}{x \cdot x} = \tfrac12$.)

# Small angles in modelling
Outside pure questions, small angle approximations turn up whenever a quantity is a small angle, or a nearly flat triangle hides inside a larger problem.

**Distant objects and angular size.** An object of width $d$ at distance $D$, viewed face on, subtends an angle $\theta$ with $\tan\tfrac{\theta}{2} = \tfrac{d}{2D}$. If the angle is small, $\tfrac{\theta}{2} \approx \tfrac{d}{2D}$, so
$$d \approx D\theta.$$
This is just $s = r\theta$ again, with the object treated as a tiny arc of a huge circle. The Moon is about 384,400 km away and subtends about 0.00904 radians (just over half a degree), so its diameter is about $384{,}400 \times 0.00904 \approx 3475$ km, which matches the measured value of about 3475 km. The approximation is excellent because the angle is tiny: its relative error is about $\tfrac{1}{12}\theta^2$, under one part in a million.

**Heights from small angles of elevation.** A surveyor 2500 m from a mast measures its angle of elevation as 0.012 radians. Then the height is $h = 2500\tan 0.012 \approx 2500 \times 0.012 = 30$ m. Turned round: a 30 m mast subtending 0.012 radians is about $\tfrac{30}{0.012} = 2500$ m away.

**The simple pendulum.** A pendulum of length $l$ swinging at angle $\theta$ to the vertical has tangential acceleration $-g\sin\theta$ (the component of gravity along the arc). Since the arc length is $s = l\theta$, Newton's second law gives $l\ddot\theta = -g\sin\theta$. With $\sin\theta \approx \theta$, this becomes
$$\ddot\theta = -\frac{g}{l}\theta,$$
the equation of simple harmonic motion (Further Mathematics mechanics), whose solutions oscillate with period $2\pi\sqrt{\tfrac{l}{g}}$, independent of the amplitude. A pendulum of length 1 m has period about $2\pi\sqrt{\tfrac{1}{9.81}} = 2.01$ s. The approximation explains why pendulum clocks keep time only if the swing is small: for large swings, $\sin\theta$ is noticeably less than $\theta$, the restoring force is weaker than the model says, and the true period is longer.

**Nearly flat triangles.** When two long sides meet at a small angle, the third side is short, and the cosine rule gives it as a small difference of large numbers. Replacing $\cos\theta$ by $1 - \tfrac12\theta^2$ turns the difference into something you can see. For sides 5 and 4 with included angle $\theta$:
$$a^2 = 25 + 16 - 40\cos\theta \approx 41 - 40\left(1 - \tfrac12\theta^2\right) = 1 + 20\theta^2.$$
The side is then $\sqrt{1 + 20\theta^2} \approx 1 + 10\theta^2$ by the binomial expansion, valid when $20\theta^2$ is small. Worked example 4 does this carefully. The picture matches: at $\theta = 0$ the triangle collapses to a segment of length $5 - 4 = 1$, and opening the angle lengthens the third side, at first only quadratically, because the cosine graph is flat at 0.

**When the model breaks.** Each of these models comes with a condition, and a good answer states it: "valid while the angle is small, say under about 0.2 radians". If a question asks you to criticise or refine a model, the small angle assumption is often the first thing to name.

Pause and predict: a 1.8 m person is seen at an angle of 0.006 radians. Roughly how far away are they? ($\tfrac{1.8}{0.006} = 300$ m.)

# How this topic is examined
**Question types and a method for each.**

1. **"Show that, for small $\theta$, $f(\theta) \approx a + b\theta + c\theta^2$."** The answer is given, so every substitution must be visible. Write each approximation separately (for example "$\cos 2\theta \approx 1 - 2\theta^2$"), expand, and say explicitly that you are neglecting terms in $\theta^3$ and above.
2. **"Hence find an approximate value of $f(0.05)$" or "estimate".** Substitute into your quadratic, not into $f$. If asked, compare with the true value on your calculator (in radian mode) and comment on the accuracy.
3. **"Hence solve approximately."** Replace the equation by the quadratic approximation, solve, and reject any root that is not small, explaining that the approximation is valid only near 0.
4. **Limits.** Approximate top and bottom, cancel the common power of $\theta$, and state the limit.
5. **Shifted arguments.** Expand with a compound angle formula or a symmetry first; never apply the approximation to an argument that is not small.
6. **First principles.** Definition with limit, compound angle expansion, grouping, the two key limits, conclusion.
7. **Explain or criticise.** "Explain why the approximation is not valid for $\theta = 1.2$" wants: the angle is not small (the approximations need $\theta$ close to 0, in radians), and possibly a numerical comparison.

**Calculator discipline.** Check you are in radian mode before any numerical comparison. If a question gives an angle in degrees, convert it first: $2^\circ = \tfrac{\pi}{90} \approx 0.0349$.

**What earns the marks.** M1 for using at least one correct approximation (correctly scaled, so $\cos 3\theta \approx 1 - \tfrac92\theta^2$, not $1 - \tfrac32\theta^2$), M1 for expanding and simplifying, A1 for the exact form asked for. In "show that" questions, a final line that matches the printed answer exactly, with no unexplained jump, is needed for the last mark.

Pause and predict: an equation, after approximation, becomes $\theta^2 - 5\theta + 0.4 = 0$. Which root do you keep? (The roots are about 0.0813 and 4.92. Keep 0.0813: the approximation is only valid for small $\theta$, and 4.92 radians is not small.)

# Worked examples
::: example d1 | Estimates and their errors
Use small angle approximations to estimate $\sin 0.1$, $\cos 0.1$ and $\tan 0.1$. Find the percentage error of each estimate, and comment.
--- solution
With $\theta = 0.1$ radians:
$$\sin 0.1 \approx 0.1, \qquad \cos 0.1 \approx 1 - \tfrac12(0.1)^2 = 0.995, \qquad \tan 0.1 \approx 0.1.$$
True values (radian mode): $\sin 0.1 = 0.099833$, $\cos 0.1 = 0.995004$, $\tan 0.1 = 0.100335$.

Percentage errors, $\tfrac{\text{estimate} - \text{true}}{\text{true}} \times 100$:

- sine: $\tfrac{0.1 - 0.099833}{0.099833} \times 100 = +0.17\%$;
- cosine: $\tfrac{0.995 - 0.995004}{0.995004} \times 100 = -0.0004\%$;
- tangent: $\tfrac{0.1 - 0.100335}{0.100335} \times 100 = -0.33\%$.

Comment: all three are very good. The sine estimate is too big and the tangent estimate too small, as $\sin\theta < \theta < \tan\theta$ predicts, and the tangent error is about twice the sine error. The cosine approximation is far more accurate than the other two because its first neglected term is of order $\theta^4$.
:::

::: example d2 | Show that an expression is approximately a quadratic
(a) Given that $\theta$ is small, show that $\cos 2\theta + 3\sin\theta\tan\theta \approx 1 + \theta^2$.
(b) Use your approximation to estimate the value of $\cos 0.2 + 3\sin 0.1\tan 0.1$, and find the error.
--- solution
(a) Using the small angle approximations:
$$\cos 2\theta \approx 1 - \tfrac12(2\theta)^2 = 1 - 2\theta^2, \qquad \sin\theta \approx \theta, \qquad \tan\theta \approx \theta.$$
So
$$\cos 2\theta + 3\sin\theta\tan\theta \approx 1 - 2\theta^2 + 3\theta \cdot \theta = 1 - 2\theta^2 + 3\theta^2 = 1 + \theta^2. \qquad\text{(as required)}$$

(b) The expression is the left-hand side with $\theta = 0.1$, so the estimate is $1 + 0.1^2 = 1.01$.
The true value is $\cos 0.2 + 3\sin 0.1\tan 0.1 = 0.980067 + 3(0.099833)(0.100335) = 1.010117$.
The error is $1.01 - 1.010117 = -0.000117$, of order $\theta^3 = 0.001$ as expected (in fact rather smaller).

Mark scheme points: M1 for $\cos 2\theta \approx 1 - 2\theta^2$ (correctly scaled); M1 for $\sin\theta\tan\theta \approx \theta^2$; A1 for the printed answer with the working shown; B1 for $1.01$.
:::

::: example d2 | A limit
Find $\displaystyle\lim_{x \to 0}\frac{1 - \cos 4x}{x\sin 2x}$, and check your answer numerically.
--- solution
For small $x$:
$$1 - \cos 4x \approx 1 - \left(1 - \tfrac12(4x)^2\right) = 8x^2, \qquad x\sin 2x \approx x \cdot 2x = 2x^2.$$
So
$$\frac{1 - \cos 4x}{x\sin 2x} \approx \frac{8x^2}{2x^2} = 4,$$
and the limit is $4$.

Numerical check: at $x = 0.1$ the expression is $\tfrac{1 - \cos 0.4}{0.1\sin 0.2} = 3.9734$, and at $x = 0.01$ it is $3.99973$, approaching 4.

Note the structure: top and bottom both start with $x^2$, so the limit is the ratio of their $x^2$ coefficients. Had the top started with $x^2$ and the bottom with $x$, the limit would have been 0.
:::

::: example d3 | A nearly flat triangle
In triangle $ABC$, $AB = 5$ cm, $AC = 4$ cm and angle $BAC = \theta$ radians, where $\theta$ is small.
(a) Show that $BC^2 \approx 1 + 20\theta^2$.
(b) Hence show that $BC \approx 1 + 10\theta^2$, stating a condition for this to be valid.
(c) Compare with the true value of $BC$ when $\theta = 0.1$.
--- solution
(a) By the cosine rule,
$$BC^2 = 5^2 + 4^2 - 2(5)(4)\cos\theta = 41 - 40\cos\theta.$$
With $\cos\theta \approx 1 - \tfrac12\theta^2$:
$$BC^2 \approx 41 - 40\left(1 - \tfrac12\theta^2\right) = 41 - 40 + 20\theta^2 = 1 + 20\theta^2.$$

(b) $BC \approx (1 + 20\theta^2)^{1/2}$. By the binomial expansion $(1 + x)^{1/2} = 1 + \tfrac12 x + \cdots$ with $x = 20\theta^2$,
$$BC \approx 1 + \tfrac12(20\theta^2) = 1 + 10\theta^2,$$
neglecting terms in $\theta^4$ and higher. The binomial expansion is valid for $|20\theta^2| < 1$, that is $|\theta| < \tfrac{1}{\sqrt{20}} \approx 0.224$, and is accurate only when $20\theta^2$ is well below 1.

(c) At $\theta = 0.1$: the approximation gives $1 + 10(0.01) = 1.1$ cm. The true value is $\sqrt{41 - 40\cos 0.1} = 1.0954$ cm. The error is about $0.005$ cm, under 0.5%. The intermediate approximation $\sqrt{1 + 20\theta^2} = \sqrt{1.2} = 1.0954$ is almost exact, so nearly all of the error comes from the binomial step, whose next term is $-\tfrac18(20\theta^2)^2 = -0.005$: exactly the error observed.
:::

::: example d3 | Differentiating sin x from first principles
Prove from first principles that the derivative of $\sin x$ is $\cos x$, where $x$ is in radians.
--- solution
Let $f(x) = \sin x$. By definition,
$$f'(x) = \lim_{h \to 0}\frac{\sin(x + h) - \sin x}{h}.$$
Using $\sin(A + B) = \sin A\cos B + \cos A\sin B$:
$$\frac{\sin(x + h) - \sin x}{h} = \frac{\sin x\cos h + \cos x\sin h - \sin x}{h} = \sin x\left(\frac{\cos h - 1}{h}\right) + \cos x\left(\frac{\sin h}{h}\right).$$
For small $h$ (in radians), $\cos h \approx 1 - \tfrac12 h^2$ and $\sin h \approx h$, so
$$\frac{\cos h - 1}{h} \approx -\tfrac12 h \to 0 \quad\text{and}\quad \frac{\sin h}{h} \to 1 \quad\text{as } h \to 0.$$
Therefore
$$f'(x) = \sin x \times 0 + \cos x \times 1 = \cos x.$$

Mark scheme points: B1 for the limit definition; M1 for the compound angle expansion; M1 for grouping into the two brackets and using the small angle approximations; A1 for the conclusion with correct limit notation throughout.

Numerical check at $x = 0.5$, $h = 0.001$: $\tfrac{\sin 0.501 - \sin 0.5}{0.001} = 0.87734$, against $\cos 0.5 = 0.87758$.
:::

::: stretch | When the leading terms cancel: Archimedes and the 96-gon
(a) Explain why the small angle approximations, applied directly, give $\tan\theta - \sin\theta \approx 0$, and why this is not useful.
(b) By writing $\tan\theta - \sin\theta = \tan\theta(1 - \cos\theta)$, show that for small $\theta$, $\tan\theta - \sin\theta \approx \tfrac12\theta^3$. Hence find $\displaystyle\lim_{\theta \to 0}\frac{\tan\theta - \sin\theta}{\theta^3}$.
(c) A regular $n$-gon inscribed in a circle of radius 1 has half-perimeter $n\sin\tfrac{\pi}{n}$, and one circumscribed about it has half-perimeter $n\tan\tfrac{\pi}{n}$. Explain why $n\sin\tfrac{\pi}{n} < \pi < n\tan\tfrac{\pi}{n}$, and use (b) to estimate the gap between the two bounds when $n = 96$, the case Archimedes used.
--- solution
(a) Directly, $\tan\theta - \sin\theta \approx \theta - \theta = 0$. This is correct to second order, but it only tells us the difference is of order $\theta^3$ or smaller; it gives no information about its size, and in the ratio sense ($\tfrac{\text{approximation}}{\text{true}}$) it is 100% wrong. The leading terms have cancelled, and the information we need sits in the terms the approximations dropped.

(b) $\tan\theta - \sin\theta = \tfrac{\sin\theta}{\cos\theta} - \sin\theta = \tan\theta(1 - \cos\theta)$. Now each factor separately has a non-zero leading term:
$$\tan\theta \approx \theta, \qquad 1 - \cos\theta \approx \tfrac12\theta^2,$$
so $\tan\theta - \sin\theta \approx \tfrac12\theta^3$. Each factor is correct in the ratio sense, so the product is too, and
$$\lim_{\theta \to 0}\frac{\tan\theta - \sin\theta}{\theta^3} = \tfrac12.$$
(Check: at $\theta = 0.01$ the ratio is $0.500013$.) The trick, factorising so that no leading terms cancel, is the general cure.

(c) Put $\theta = \tfrac{\pi}{n}$ in $\sin\theta < \theta < \tan\theta$ and multiply by $n$: $n\sin\tfrac{\pi}{n} < \pi < n\tan\tfrac{\pi}{n}$. The gap is
$$n\left(\tan\tfrac{\pi}{n} - \sin\tfrac{\pi}{n}\right) \approx n \cdot \tfrac12\left(\tfrac{\pi}{n}\right)^3 = \frac{\pi^3}{2n^2}.$$
For $n = 96$: $\tfrac{\pi^3}{2 \times 9216} = 0.001682$. The exact bounds are $96\sin\tfrac{\pi}{96} = 3.141032$ and $96\tan\tfrac{\pi}{96} = 3.142715$, with gap $0.001683$, matching the estimate to three significant figures. Archimedes, working by hand around 250 BC without trigonometry, obtained $3\tfrac{10}{71} < \pi < 3\tfrac17$, a gap of about $0.0020$, slightly wider because he rounded his square roots safely. The estimate $\tfrac{\pi^3}{2n^2}$ also explains why he needed 96 sides: the gap only falls like $\tfrac{1}{n^2}$.
:::

# Common mistakes
- **Degrees.** Writing $\sin 3^\circ \approx 3$. The approximations hold only in radians: $\sin 3^\circ \approx \tfrac{3\pi}{180} = 0.0524$.
- **Mis-scaling the cosine.** Writing $\cos 3\theta \approx 1 - \tfrac32\theta^2$ or $1 - 3\theta^2$. The whole argument is squared: $1 - \tfrac12(3\theta)^2 = 1 - \tfrac92\theta^2$.
- **Approximating a shifted argument.** Writing $\cos\left(\tfrac{\pi}{3} + \theta\right) \approx 1 - \tfrac12\left(\tfrac{\pi}{3} + \theta\right)^2$. The argument is not small; expand with the compound angle formula first.
- **Using $\cos\theta \approx 1$ when the 1 cancels.** In $1 - \cos\theta$ or a cosine rule for a nearly flat triangle, the answer lives in the $\theta^2$ term.
- **Keeping terms you should drop, or dropping terms you should keep.** If asked for $a + b\theta + c\theta^2$, discard $\theta^3$ and above, but keep every $\theta^2$ term, including those that come from products like $\sin\theta\tan\theta$.
- **Substituting into the wrong thing.** After "hence estimate", substitute into the approximation, not the original function.
- **Keeping a large root.** After approximating an equation, a root such as $\theta = 4.9$ is not small and must be rejected.
- **Writing "$= 0$" in a limit argument.** In first principles proofs, $\tfrac{\cos h - 1}{h} \to 0$; it is not equal to 0 for any $h \ne 0$.

# Exam technique
- Begin every small angle question by writing the three approximations with the arguments that appear, for example "$\sin 2\theta \approx 2\theta$, $\cos 3\theta \approx 1 - \tfrac92\theta^2$". This earns the method mark even if a later slip occurs.
- Say "neglecting terms in $\theta^3$ and higher" when you drop them, so the examiner sees it is deliberate.
- In "show that" questions, end with the exact printed expression.
- For "explain why the approximation is not appropriate", give the reason (the angle is not small, or not in radians) and, ideally, a number: "for $\theta = 1$, $\sin\theta = 0.84$, not close to 1".
- Put the calculator in radian mode before any numerical check; test it with $\sin\tfrac{\pi}{2} = 1$.
- In a first principles proof, keep "$\lim_{h \to 0}$" in every line until you take the limit, and state what each bracket tends to.

# Board notes
- **AQA 7357.** Statement E2 lists $\sin\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac{\theta^2}{2}$, $\tan\theta \approx \theta$ "where $\theta$ is in radians". It is in the full A level only: AQA AS (7356) works in degrees and omits it. The approximations are not printed in the AQA formulae booklet, so you must know them. AQA has set short "show that" questions and used the approximations inside differentiation from first principles.
- **Edexcel 9MA0.** Topic 5.2 uses the same wording. The Edexcel formulae booklet does not list the approximations either. Edexcel questions often combine the approximation with a compound angle or with a "hence estimate" part, and sometimes ask for an expression in the form $a + b\theta + c\theta^2$.
- **OCR H240.** Statement 1.05e. OCR's delivery guide places it in the second stage of teaching and gives the standard task of finding an approximate expression neglecting terms in $\theta^3$ and above; OCR also lists the related misconception that students forget to switch the calculator to radians. Not in OCR AS (H230), even though OCR's AS does include radian measure.
- **Further Mathematics.** Maclaurin series (all boards' Further Pure) show where the approximations come from and give the error terms.

# Connections
- **Radians, arcs and sectors** (previous lesson): $s = r\theta$, the sector area and the limit $\tfrac{\sin\theta}{\theta} \to 1$ that underpins everything here.
- **Binomial expansion for rational $n$**: used to divide by $\cos\theta$ and to take square roots of $1 + k\theta^2$.
- **Compound and double angle formulae** (later in this unit): needed for shifted arguments and for the first derivation of the cosine approximation.
- **Differentiation**: first principles for $\sin x$ and $\cos x$ rely directly on the two key limits.
- **Sec, cosec, cot** (next lesson): $\sec\theta \approx 1 + \tfrac12\theta^2$ and $\cot\theta \approx \tfrac{1}{\theta}$ follow from this lesson.
- **Mechanics**: the simple pendulum and other oscillations, in Further Mathematics.
- **Further Pure: Maclaurin series**, which extend each approximation to as many terms as you like.
- **Computer science**: linearising a model near an operating point, and choosing approximations in numerical code with a known error bound.

# Summary
- For $\theta$ in radians and close to 0: $\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac12\theta^2$.
- For $0 < \theta < \tfrac{\pi}{2}$, $\sin\theta < \theta < \tan\theta$ exactly, proved by comparing triangle, sector and triangle areas; squeezing gives $\tfrac{\sin\theta}{\theta} \to 1$.
- The cosine approximation follows from $\cos\theta = 1 - 2\sin^2\tfrac{\theta}{2}$, from $\sqrt{1 - \theta^2}$, or from the chord; it has no $\theta$ term because cosine is even.
- All three are correct to second order, so you can mix them and discard $\theta^3$ and above. Relative errors: about $\tfrac16\theta^2$ (sine), $\tfrac13\theta^2$ (tangent), $\tfrac{1}{24}\theta^4$ (cosine).
- Scale the whole argument: $\cos k\theta \approx 1 - \tfrac{k^2}{2}\theta^2$. Expand shifted arguments first.
- Limits: approximate, cancel the common power, read off. The key limits $\tfrac{\sin h}{h} \to 1$ and $\tfrac{\cos h - 1}{h} \to 0$ give the derivatives of $\sin x$ and $\cos x$.
- In modelling, $d \approx D\theta$ for distant objects, $\sin\theta \approx \theta$ turns the pendulum into simple harmonic motion, and the cosine approximation exposes the third side of a nearly flat triangle.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.5 E: Trigonometry, statement E2 (small angle approximations, $\theta$ in radians). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 5: Trigonometry, 5.2 (standard small angle approximations).
- OCR, A-level Mathematics A H240, Section 1.05 Trigonometry delivery guide, statement 1.05e (small angle approximations, neglecting terms in $\theta^3$ and above) and its list of misconceptions. https://ocr-live-prd95.cambridgeassessment.org.uk/Images/416575-section-1.05-trigonometry-delivery-guide-version-1-.docx
- A Level Maths Revision, topic summary "Trigonometry: small angle approximations and inverse trig functions", for the "only in radians, only near zero" warnings. https://alevelmathsrevision.com/topic-summary/trigonometry-small-angle-approximations-and-inverse-trig-functions/
- TLMaths, A-level Maths, Full A level, E: Trigonometry (small angle approximations videos). https://sites.google.com/view/tlmaths/home/a-level-maths
- Underground Mathematics, for rich problems on approximation and limits. https://undergroundmathematics.org/

# Retrieval
Q: State the three small angle approximations.
A: $\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac12\theta^2$, with $\theta$ in radians and close to 0.
Q: What inequality holds between $\sin\theta$, $\theta$ and $\tan\theta$ for $0 < \theta < \tfrac{\pi}{2}$, and how is it proved?
A: $\sin\theta < \theta < \tan\theta$, by comparing the areas of triangle $OAP$, sector $OAP$ and triangle $OAT$ in the unit circle.
Q: Why does the cosine approximation have no $\theta$ term?
A: Cosine is even, so its graph is symmetric and flat at 0; the first correction is a $\theta^2$ term.
Q: What is the approximation for $\cos 3\theta$?
A: $1 - \tfrac12(3\theta)^2 = 1 - \tfrac92\theta^2$.
Q: Roughly how does the relative error of $\sin\theta \approx \theta$ change if $\theta$ is halved?
A: It is quartered, because it is about $\tfrac16\theta^2$.
Q: How do you approximate $\sin\left(\tfrac{\pi}{6} + \theta\right)$?
A: Expand first: $\tfrac12\cos\theta + \tfrac{\sqrt3}{2}\sin\theta \approx \tfrac12 + \tfrac{\sqrt3}{2}\theta - \tfrac14\theta^2$.
Q: Which two limits are needed to differentiate $\sin x$ and $\cos x$ from first principles?
A: $\tfrac{\sin h}{h} \to 1$ and $\tfrac{\cos h - 1}{h} \to 0$ as $h \to 0$.
Q: What is $\lim_{x \to 0}\tfrac{1 - \cos 4x}{x\sin 2x}$?
A: $\tfrac{8x^2}{2x^2} = 4$.
Q: After approximating an equation you get roots 0.08 and 4.9. Which do you keep, and why?
A: 0.08; the approximation is only valid for small $\theta$, so 4.9 is not a valid solution.
Q: Which boards include small angle approximations in AS?
A: None: it is A level only on AQA (E2), Edexcel (5.2) and OCR (1.05e).

# Questions
::: q mcq d1 id=sa-01 sec=1 kind=detail
On which boards are the small angle approximations part of the **AS** content?
- [ ] AQA only
- [ ] OCR only, because OCR's AS includes radians
- [ ] All three boards
- [x] None of the three: it is A level only everywhere
--- explanation
AQA E2, Edexcel 5.2 and OCR 1.05e are all in the full A level only. OCR is the tempting wrong answer: its AS does include radian measure (1.05d), but not the small angle approximations. "AQA only" and "All three" are wrong because AQA's AS works in degrees and omits E2.
:::

::: q mcq d1 id=sa-02 sec=1 kind=detail
The approximation $\sin\theta \approx \theta$ requires $\theta$ to be:
- [x] small and measured in radians
- [ ] small and measured in degrees
- [ ] less than 1 in any unit
- [ ] any angle, as long as $\cos\theta$ is close to 1
--- explanation
The proof uses the sector area $\tfrac12 r^2\theta$, which holds only in radians. In degrees, $\sin 5^\circ = 0.087$, nothing like 5. "Less than 1 in any unit" fails because 0.9 radians is not small (error over 12%) and degrees fail entirely; the last option describes a consequence, not a condition, and is not the stated requirement.
:::

::: q mcq d2 id=sa-03 sec=2 kind=detail
For $0 < \theta < \tfrac{\pi}{2}$, which ordering is correct?
- [ ] $\theta < \sin\theta < \tan\theta$
- [x] $\sin\theta < \theta < \tan\theta$
- [ ] $\sin\theta < \tan\theta < \theta$
- [ ] $\tan\theta < \theta < \sin\theta$
--- explanation
The triangle $OAP$ (area $\tfrac12\sin\theta$) lies inside the sector (area $\tfrac12\theta$), which lies inside triangle $OAT$ (area $\tfrac12\tan\theta$). The other orderings contradict, for example, $\sin 0.2 = 0.1987 < 0.2 < \tan 0.2 = 0.2027$.
:::

::: q numeric d1 id=sa-04 sec=2 answer=0.0349 tol=0.0001
Use a small angle approximation to estimate $\sin 2^\circ$, to 4 decimal places.
--- explanation
Convert to radians first: $2^\circ = \tfrac{2\pi}{180} = 0.0349$. So $\sin 2^\circ \approx 0.0349$. (The true value is $0.03490$, so the estimate is excellent.) Writing 2 is the degrees mistake.
:::

::: q mcq d2 id=sa-05 sec=2
In the proof that $\tfrac{\sin\theta}{\theta} \to 1$, the inequality $\cos\theta < \tfrac{\sin\theta}{\theta} < 1$ is used. Why does it force the limit to be 1?
- [ ] Because $\cos\theta < 1$ for all $\theta$
- [x] Because both bounds tend to 1 as $\theta \to 0$, so the ratio is squeezed to 1
- [ ] Because $\sin\theta = \theta$ when $\theta = 0$
- [ ] Because $\tfrac{\sin\theta}{\theta}$ is increasing
--- explanation
The squeeze argument: a quantity trapped between two others that both tend to 1 must tend to 1. The first option is true but does not force anything; the third is meaningless because $\tfrac{\sin\theta}{\theta}$ is undefined at 0; the fourth is false (the ratio decreases as $\theta$ grows from 0).
:::

::: q mcq d1 id=sa-06 sec=3 kind=detail
The small angle approximation for $\cos\theta$ is:
- [ ] $1 - \theta^2$
- [x] $1 - \tfrac12\theta^2$
- [ ] $1 + \tfrac12\theta^2$
- [ ] $1 - \tfrac12\theta$
--- explanation
From $\cos\theta = 1 - 2\sin^2\tfrac{\theta}{2} \approx 1 - 2\left(\tfrac{\theta}{2}\right)^2$. $1 - \theta^2$ is the approximation for $\cos^2\theta$; $1 + \tfrac12\theta^2$ is the approximation for $\sec\theta$; a $\theta$ term is impossible because cosine is even.
:::

::: q numeric d1 id=sa-07 sec=3 answer=0.955 tol=0.0005
Use the small angle approximation to estimate $\cos 0.3$.
--- explanation
$1 - \tfrac12(0.3)^2 = 1 - 0.045 = 0.955$. The true value is $0.95534$.
:::

::: q mcq d2 id=sa-08 sec=3
Why does the small angle approximation for $\cos\theta$ contain no term in $\theta$?
- [ ] Because $\cos 0 = 1$
- [ ] Because $\theta$ terms are always neglected
- [x] Because cosine is an even function, so its graph is symmetric about the $y$-axis and flat at 0
- [ ] Because the derivative of $\cos\theta$ is $-\sin\theta$, which is negative
--- explanation
A $k\theta$ term would make the approximation change sign with $\theta$, breaking the symmetry $\cos(-\theta) = \cos\theta$. "$\cos 0 = 1$" explains only the constant; $\theta$ terms are kept in sine and tangent, so they are not always neglected; and the derivative $-\sin\theta$ is zero at 0, which is the point, not that it is negative.
:::

::: q numeric d2 id=sa-09 sec=4 answer=0.167 tol=0.003 kind=detail
Find the percentage error when $\sin 0.1$ is approximated by $0.1$, to 3 significant figures.
--- explanation
$\tfrac{0.1 - 0.0998334}{0.0998334} \times 100 = 0.167\%$. This matches the estimate $\tfrac16\theta^2 = 0.00167$.
:::

::: q mcq d2 id=sa-10 sec=4 kind=detail
If $\theta$ is halved, the relative error of $\tan\theta \approx \theta$ is approximately:
- [ ] halved
- [x] quartered
- [ ] divided by 8
- [ ] unchanged
--- explanation
The relative error is about $\tfrac13\theta^2$, so halving $\theta$ divides it by 4. Dividing by 8 would describe the absolute error $\tfrac13\theta^3$; halving would hold for an error proportional to $\theta$.
:::

::: q numeric d3 id=sa-11 sec=4 answer=0.17 tol=0.005
What is the largest angle $\theta$ (in radians, to 2 decimal places) for which the approximation $\tan\theta \approx \theta$ has a relative error of at most 1%?
--- explanation
Solving $\tfrac{\tan\theta - \theta}{\tan\theta} = 0.01$ numerically gives $\theta = 0.173$, so 0.17 (about $10^\circ$). The rough estimate $\tfrac13\theta^2 = 0.01$ gives $\theta = 0.173$ too.
:::

::: q numeric d1 id=sa-12 sec=5 answer=8 tol=0
For small $\theta$, $\cos 4\theta \approx 1 - k\theta^2$. Find $k$.
--- explanation
$1 - \tfrac12(4\theta)^2 = 1 - 8\theta^2$, so $k = 8$. The slip $k = 2$ comes from squaring only the $\theta$.
:::

::: q mcq d2 id=sa-13 sec=5
For small $\theta$, $\sin\theta\tan 3\theta$ is approximately:
- [ ] $3\theta$
- [x] $3\theta^2$
- [ ] $\theta^2$
- [ ] $9\theta^2$
--- explanation
$\theta \times 3\theta = 3\theta^2$. $3\theta$ forgets the product; $\theta^2$ forgets the scaling; $9\theta^2$ squares the 3 as if it were inside a cosine.
:::

::: q numeric d2 id=sa-14 sec=5 answer=-0.5 tol=0
Given that $\theta$ is small, $(1 + \sin 2\theta)\cos\theta \approx a + b\theta + c\theta^2$. Find $c$.
--- explanation
$(1 + 2\theta)\left(1 - \tfrac12\theta^2\right) = 1 + 2\theta - \tfrac12\theta^2 - \theta^3 \approx 1 + 2\theta - \tfrac12\theta^2$, so $c = -\tfrac12$.
:::

::: q mcq d3 id=sa-15 sec=5 kind=detail
For small $\theta$, $\sin\left(\tfrac{\pi}{6} + \theta\right)$ is approximately:
- [ ] $\tfrac{\pi}{6} + \theta$
- [ ] $\tfrac12 + \theta$
- [x] $\tfrac12 + \tfrac{\sqrt3}{2}\theta - \tfrac14\theta^2$
- [ ] $\tfrac12 - \tfrac14\theta^2$
--- explanation
Expand first: $\sin\tfrac{\pi}{6}\cos\theta + \cos\tfrac{\pi}{6}\sin\theta \approx \tfrac12\left(1 - \tfrac12\theta^2\right) + \tfrac{\sqrt3}{2}\theta$. The first option applies the approximation to an argument that is not small; the second forgets the factor $\cos\tfrac{\pi}{6}$ and the $\theta^2$ term; the fourth drops the $\sin\theta$ term entirely.
:::

::: q numeric d2 id=sa-16 sec=6 answer=18 tol=0
Find $\displaystyle\lim_{x \to 0}\frac{1 - \cos 6x}{x^2}$.
--- explanation
$1 - \cos 6x \approx \tfrac12(6x)^2 = 18x^2$, so the ratio tends to 18.
:::

::: q numeric d2 id=sa-17 sec=6 answer=2.5 tol=0
Find $\displaystyle\lim_{x \to 0}\frac{\sin 5x}{\tan 2x}$.
--- explanation
$\tfrac{5x}{2x} = \tfrac52 = 2.5$.
:::

::: q mcq d2 id=sa-18 sec=6 kind=detail
When differentiating $\sin x$ from first principles, the expression is split into $\sin x\left(\tfrac{\cos h - 1}{h}\right) + \cos x\left(\tfrac{\sin h}{h}\right)$. As $h \to 0$, the two brackets tend to:
- [ ] 1 and 0
- [x] 0 and 1
- [ ] $-\tfrac12$ and 1
- [ ] 0 and 0
--- explanation
$\tfrac{\cos h - 1}{h} \approx -\tfrac12 h \to 0$ and $\tfrac{\sin h}{h} \to 1$, giving $\cos x$. The option $-\tfrac12$ confuses $\tfrac{\cos h - 1}{h}$ with $\tfrac{\cos h - 1}{h^2}$, whose limit is $-\tfrac12$.
:::

::: q numeric d1 id=sa-19 sec=7 answer=2500 tol=1
A mast 30 m tall subtends an angle of elevation of 0.012 radians at a point on level ground. Using a small angle approximation, how far (in metres) is the point from the foot of the mast?
--- explanation
$\tan 0.012 \approx 0.012$, so distance $\approx \tfrac{30}{0.012} = 2500$ m.
:::

::: q numeric d2 id=sa-20 sec=7 answer=3475 tol=5 kind=detail
Using the figures in the lesson (distance 384,400 km, angular diameter 0.00904 radians), estimate the diameter of the Moon, in kilometres to the nearest kilometre.
--- explanation
$d \approx D\theta = 384{,}400 \times 0.00904 = 3475$ km (more precisely 3474.98).
:::

::: q mcq d2 id=sa-21 sec=7
The period $2\pi\sqrt{\tfrac{l}{g}}$ of a simple pendulum is derived using $\sin\theta \approx \theta$. For a large amplitude swing, how does the true period compare with this formula?
- [ ] It is shorter, because $\sin\theta > \theta$
- [x] It is longer, because $\sin\theta < \theta$ makes the restoring force weaker than modelled
- [ ] It is the same, because the period does not depend on amplitude
- [ ] It is longer, because $\sin\theta > \theta$ makes the restoring force stronger
--- explanation
Since $\sin\theta < \theta$ for $\theta > 0$, the true restoring acceleration $g\sin\theta$ is less than the model's $g\theta$, so the pendulum returns more slowly. Amplitude-independence is a property of the approximate model only, and $\sin\theta > \theta$ is false for positive $\theta$.
:::

::: q mcq d2 id=sa-22 sec=8 kind=detail
After using small angle approximations, an equation becomes $\theta^2 - 5\theta + 0.4 = 0$, with roots about 0.0813 and 4.92. What should you do?
- [ ] Give both roots
- [x] Keep 0.0813 and reject 4.92, because the approximation is valid only for small $\theta$
- [ ] Keep 4.92, because it is more accurate
- [ ] Reject both, because approximations cannot solve equations
--- explanation
The quadratic is only a model of the original equation near $\theta = 0$, so only the small root is meaningful. 4.92 radians is not small at all, and approximations are a standard way to estimate solutions.
:::

::: q written d2 id=sa-23 sec=5 marks=4
(a) Given that $\theta$ is small, show that $2 - \cos 2\theta + 5\sin\theta \approx 1 + 5\theta + 2\theta^2$.
(b) Hence estimate the value of $2 - \cos 0.1 + 5\sin 0.05$, and find the difference between your estimate and the true value.
--- markscheme
- M1 Uses $\cos 2\theta \approx 1 - 2\theta^2$ (correctly scaled) and $\sin\theta \approx \theta$.
- A1 $2 - (1 - 2\theta^2) + 5\theta = 1 + 5\theta + 2\theta^2$ with working shown.
- M1 Substitutes $\theta = 0.05$ into the approximation.
- A1 $1.255$, and true value $1.25489$, difference about $0.0001$.
--- model
(a) For small $\theta$, $\cos 2\theta \approx 1 - \tfrac12(2\theta)^2 = 1 - 2\theta^2$ and $\sin\theta \approx \theta$. So
$$2 - \cos 2\theta + 5\sin\theta \approx 2 - 1 + 2\theta^2 + 5\theta = 1 + 5\theta + 2\theta^2.$$

(b) The expression is the left-hand side with $\theta = 0.05$, so the estimate is $1 + 5(0.05) + 2(0.05)^2 = 1 + 0.25 + 0.005 = 1.255$. The true value (radian mode) is $2 - 0.995004 + 5(0.0499792) = 1.254892$. The difference is $0.000108$, about $0.0001$.
--- explanation
Notice that $2\theta$ in $\cos 2\theta$ is 0.1, not 0.05: identify $\theta$ from the $\sin\theta$ term. The error is of order $\theta^3$, as expected.
:::

::: q written d3 id=sa-24 sec=6 marks=5
Prove from first principles that the derivative of $\sin 3x$ is $3\cos 3x$, where $x$ is in radians. You may use the compound angle formula for $\sin(A + B)$.
--- markscheme
- B1 $f'(x) = \lim_{h \to 0}\dfrac{\sin(3x + 3h) - \sin 3x}{h}$.
- M1 Expands $\sin(3x + 3h) = \sin 3x\cos 3h + \cos 3x\sin 3h$.
- M1 Groups as $\sin 3x\left(\tfrac{\cos 3h - 1}{h}\right) + \cos 3x\left(\tfrac{\sin 3h}{h}\right)$.
- M1 Uses $\cos 3h - 1 \approx -\tfrac92 h^2$ and $\sin 3h \approx 3h$, so the brackets tend to 0 and 3.
- A1 $f'(x) = 3\cos 3x$ with correct limit notation throughout.
--- model
Let $f(x) = \sin 3x$. Then
$$f'(x) = \lim_{h \to 0}\frac{\sin 3(x + h) - \sin 3x}{h} = \lim_{h \to 0}\frac{\sin 3x\cos 3h + \cos 3x\sin 3h - \sin 3x}{h}$$
$$= \lim_{h \to 0}\left[\sin 3x\left(\frac{\cos 3h - 1}{h}\right) + \cos 3x\left(\frac{\sin 3h}{h}\right)\right].$$
For small $h$, $\cos 3h \approx 1 - \tfrac92 h^2$, so $\tfrac{\cos 3h - 1}{h} \approx -\tfrac92 h \to 0$; and $\sin 3h \approx 3h$, so $\tfrac{\sin 3h}{h} \to 3$. Therefore
$$f'(x) = \sin 3x \times 0 + \cos 3x \times 3 = 3\cos 3x.$$
--- explanation
The factor 3 appears because the small angle is $3h$, not $h$: the same scaling rule as $\sin 3\theta \approx 3\theta$. This is the chain rule seen from first principles.
:::

::: q written d3 id=sa-25 sec=8 marks=5
(a) Given that $\theta$ is small, show that the equation $2\cos\theta + 5\sin\theta = 2.4$ can be approximated by $\theta^2 - 5\theta + 0.4 = 0$.
(b) Hence find an approximate solution of the equation, to 3 significant figures, explaining any root you reject.
(c) The true solution near 0 is $0.08141$ to 4 significant figures. Comment on your answer.
--- markscheme
- M1 Uses $\cos\theta \approx 1 - \tfrac12\theta^2$ and $\sin\theta \approx \theta$.
- A1 $2 - \theta^2 + 5\theta = 2.4$ rearranged to $\theta^2 - 5\theta + 0.4 = 0$.
- M1 Solves the quadratic: $\theta = \tfrac{5 \pm \sqrt{23.4}}{2}$.
- A1 $\theta = 0.0813$, rejecting $4.92$ because it is not small.
- B1 Comment: the approximation is accurate to about 0.1%, as $\theta$ is small.
--- model
(a) $2\left(1 - \tfrac12\theta^2\right) + 5\theta = 2.4$, so $2 - \theta^2 + 5\theta = 2.4$, giving $\theta^2 - 5\theta + 0.4 = 0$.

(b) $\theta = \dfrac{5 \pm \sqrt{25 - 1.6}}{2} = \dfrac{5 \pm \sqrt{23.4}}{2}$, so $\theta = 0.0813$ or $\theta = 4.92$. Reject $4.92$: the small angle approximations are only valid for $\theta$ close to 0, and 4.92 radians is not small. So $\theta \approx 0.0813$.

(c) The approximate solution $0.08132$ differs from the true $0.08141$ by about $0.0001$, a relative error of about 0.1%. This is very accurate, as expected for such a small angle.
--- explanation
The rejected root is a feature of the quadratic model, not of the original equation. Always check that a root is consistent with the assumption you made to find it.
:::
