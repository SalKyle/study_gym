---
id: tmua.paper-2-errors-in-proofs.invalid-deductions-with-trig-and-inverse-functions
title: Invalid deductions with trig and inverse functions
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Explain why "$f(A) = f(B)$, so $A = B$" is valid exactly when $f$ is one-to-one on a set containing $A$ and $B$, and prove that strictly monotonic functions are one-to-one.
- State and prove, from the unit circle, the complete solutions of $\sin A = \sin B$, $\cos A = \cos B$ and $\tan A = \tan B$, and use them to count solutions in an interval.
- Define $\arcsin$, $\arccos$ and $\arctan$ with their principal ranges, and evaluate expressions such as $\arcsin(\sin x)$ correctly for any $x$.
- Recognise the parallel errors with other inverse pairs: $\sqrt{x^2} = |x|$, $e^{\ln x} = x$ only for $x > 0$, and $\ln(x^2) = 2\ln|x|$.
- Spot lost and extra solutions in trigonometric equations caused by dividing by $\sin x$ or $\cos x$, by squaring, or by using a false "identity".
- Apply trigonometric and inverse trigonometric functions to inequalities only on intervals where they are monotonic.
- Decide when context (a triangle, a restricted range) makes a deduction like $\sin A = \sin B \Rightarrow A = B$ valid after all.

# Prerequisites
- Identifying errors in purported proofs, Dividing by zero and cancelling, Squaring equations and extra solutions, and Inequalities: multiplying, squaring, applying functions.
- Radians, the graphs of $\sin$, $\cos$ and $\tan$, exact values at multiples of $\frac\pi6$ and $\frac\pi4$, and the identities $\sin^2 x + \cos^2 x = 1$ and $\tan x = \frac{\sin x}{\cos x}$.
- The idea of a function and its inverse, as for $e^x$ and $\ln x$.

# Why this matters and where it is examined
The TMUA content specification, in the Paper 2 section on errors in proofs, lists common mathematical errors that candidates should recognise in a purported proof. It gives two examples by name. One is cancelling a common factor to conclude from $ab = ac$ that $b = c$. The other is assuming that **if $\sin A = \sin B$ then $A = B$**. Neither is a valid deduction. The *TMUA Notes on Logic and Proof* add, in their section on inequalities, the example of taking the cosine of both sides of $\frac\pi4 < \frac\pi3$, which produces a false inequality.

This lesson is about the second named error and its relatives. They all have the same shape: a function is "cancelled" from both sides, or "undone" by an inverse, as though it lost no information. For functions such as $x \mapsto x + 3$ or $x \mapsto e^x$, nothing is lost, and the step is fine. For $\sin$, $\cos$ and $\tan$, which repeat their values forever, a great deal is lost. Knowing $\sin A$ tells you $A$ only up to an infinite family of possibilities.

You have already met the simplest example of this error, two lessons ago. Squaring is not one-to-one, because $3^2 = (-3)^2$, so "$a^2 = b^2$, so $a = b$" is invalid. "$\sin A = \sin B$, so $A = B$" is the same mistake with a function that is even more many-to-one: $\sin 0 = \sin \pi = \sin 2\pi = \sin(-\pi) = 0$, and so on without end.

The cancelled-factor example in the specification is the same mistake once more. From $ab = ac$, "cancelling $a$" is applying the function "divide by $a$", which does not exist when $a = 0$. And multiplication by 0 is the most many-to-one function there is: it sends every number to 0. So both of the specification's examples are cases of one principle:

> **You may conclude $A = B$ from $f(A) = f(B)$ only if $f$ is one-to-one on a set that contains both $A$ and $B$.**

Where it is examined:

- **TMUA Paper 2**: a purported proof or solution in numbered lines, one of which divides by a trigonometric expression, cancels a function, or applies an inverse function outside its principal range. You choose the first incorrect line, or the description of the error.
- **TMUA Paper 1**: "how many solutions does this equation have in the interval $0 \le x \le 2\pi$?" The candidate who writes $\sin 2x = \sin x \Rightarrow 2x = x$ finds one solution where there are five.
- **Both papers**: evaluating expressions like $\arcsin\left(\sin\frac{5\pi}{6}\right)$, or deciding whether an inequality survives an application of $\cos$ or $\arcsin$.

Beyond the exam, this idea is central in computer science. Any function that is not one-to-one, such as a hash function, the remainder on division by $n$, or rounding to the nearest integer, throws information away, and you cannot get it back by "applying the inverse". Modular arithmetic is the clearest parallel: $\sin$ only knows its input "modulo $2\pi$", just as $x \bmod 7$ only knows $x$ modulo 7, and $3 \equiv 10 \pmod 7$ does not mean $3 = 10$.

Pause and predict: $\cos A = \cos B$ where $A = \frac\pi3$. Give two values of $B$ other than $\frac\pi3$ that make this true. (For example $B = -\frac\pi3$ and $B = \frac{7\pi}{3}$; in fact $B = \pm\frac\pi3 + 2k\pi$ for any integer $k$.)

# One-to-one functions and the step from f(A) = f(B) to A = B
**Definition.** A function $f$ is **one-to-one** (or **injective**) on a set $D$ if, for all $a, b \in D$,
$$f(a) = f(b) \Rightarrow a = b.$$
Equivalently, by the contrapositive, different inputs in $D$ always give different outputs: $a \ne b \Rightarrow f(a) \ne f(b)$.

The deduction "$f(A) = f(B)$, so $A = B$" is therefore not a rule of algebra at all. It is **the definition of $f$ being one-to-one**, applied to $A$ and $B$. It is valid exactly when you know that $f$ is one-to-one on a set containing both.

Contrast this with the forward step. "$A = B$, so $f(A) = f(B)$" is valid for **every** function, because a function gives one output for each input. Applying a function to both sides of an equation is always safe. Removing a function from both sides is safe only for one-to-one functions. This asymmetry is the whole lesson in one sentence.

**How to recognise a one-to-one function.** The most useful sufficient condition is monotonicity.

**Theorem 1.** If $f$ is strictly increasing (or strictly decreasing) on an interval $I$, then $f$ is one-to-one on $I$.

*Proof.* Take $a, b \in I$ with $a \ne b$. By trichotomy, either $a < b$ or $a > b$. If $f$ is strictly increasing, the first gives $f(a) < f(b)$ and the second gives $f(a) > f(b)$; in both cases $f(a) \ne f(b)$. The decreasing case is the same with the inequalities reversed. So $a \ne b \Rightarrow f(a) \ne f(b)$, which is the contrapositive form of one-to-one. $\square$

**The horizontal line test.** Graphically, $f$ is one-to-one on $D$ exactly when every horizontal line meets the part of the graph above $D$ at most once. Two meeting points would be two different inputs with the same output.

**A catalogue to remember.**

| function | one-to-one on | not one-to-one on |
|---|---|---|
| $x + c$, $mx$ ($m \ne 0$), $x^3$, $e^x$ | all of $\mathbb{R}$ | |
| $\ln x$, $\sqrt x$ | their whole domains | |
| $x^2$, $\lvert x\rvert$ | $[0, \infty)$, or $(-\infty, 0]$ | $\mathbb{R}$ |
| $\sin x$ | $\left[-\frac\pi2, \frac\pi2\right]$ (or any interval of length $\pi$ between consecutive turning points) | any interval longer than $\pi$ |
| $\cos x$ | $[0, \pi]$ | any interval longer than $\pi$ |
| $\tan x$ | $\left(-\frac\pi2, \frac\pi2\right)$ | any interval containing two points $\pi$ apart |

Notice that each trigonometric function is one-to-one on some interval, but never on all of $\mathbb{R}$. So "$\sin A = \sin B \Rightarrow A = B$" is not always wrong. It is **valid if $A$ and $B$ are both known to lie in $\left[-\frac\pi2, \frac\pi2\right]$**, and in a few other situations we will meet in the section on context. The error is to use it without such knowledge.

**The cancelled factor, revisited.** The function $g(x) = ax$ is one-to-one when $a \ne 0$ (it is strictly monotonic) and constant when $a = 0$. So "$ab = ac \Rightarrow b = c$" is valid when $a \ne 0$, and fails for $a = 0$: $0 \times 7 = 0 \times 5$. The correct full statement is $ab = ac \iff (a = 0 \text{ or } b = c)$.

**What is lost, exactly?** When $f$ is not one-to-one, $f(A) = f(B)$ is still a perfectly good equation; it is simply weaker than $A = B$. The right move is to find **all** the $A$ that satisfy it, which for the trigonometric functions means a general solution. That is the next section.

Pause and predict: is the step "$e^{2x} = e^{x + 3}$, so $2x = x + 3$" valid? And "$(2x)^2 = (x + 3)^2$, so $2x = x + 3$"? (The first is valid, since $e^t$ is strictly increasing, hence one-to-one, so $x = 3$. The second is not: $(2x)^2 = (x + 3)^2$ also allows $2x = -(x + 3)$, giving $x = -1$ as well.)

# Solving sin A = sin B, cos A = cos B and tan A = tan B
Here are the correct replacements for the invalid deduction, with proofs from the unit circle.

**Setting up.** For an angle $\theta$ (in radians), let $P_\theta$ be the point on the unit circle reached by turning anticlockwise through $\theta$ from $(1, 0)$. By definition, $P_\theta = (\cos\theta, \sin\theta)$. Two angles give the same point exactly when they differ by a whole number of turns:
$$P_\alpha = P_\beta \iff \alpha = \beta + 2k\pi \text{ for some integer } k.$$
This is the precise meaning of "the trig functions have period $2\pi$".

**Theorem 2 (equal sines).** $\sin A = \sin B \iff A = B + 2k\pi$ or $A = \pi - B + 2k\pi$, for some integer $k$.

*Proof.* $\sin A = \sin B$ says that $P_A$ and $P_B$ have the same $y$-coordinate, call it $s$. The horizontal line $y = s$ (with $-1 \le s \le 1$) meets the unit circle in the points $\left(\sqrt{1 - s^2}, s\right)$ and $\left(-\sqrt{1 - s^2}, s\right)$, which are reflections of each other in the $y$-axis (they coincide when $s = \pm 1$). So $P_A$ is either $P_B$ itself or the reflection of $P_B$ in the $y$-axis.

Reflecting in the $y$-axis sends the point at angle $B$ to the point at angle $\pi - B$: turning through $\pi - B$ from $(1, 0)$ is the same as turning through $B$ clockwise from $(-1, 0)$, the mirror image of turning through $B$ anticlockwise from $(1, 0)$. So $P_A = P_B$ or $P_A = P_{\pi - B}$, which gives $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$.

Conversely, if $A = B + 2k\pi$ then $P_A = P_B$, and if $A = \pi - B + 2k\pi$ then $P_A = P_{\pi - B}$, the reflection of $P_B$; in both cases the $y$-coordinates agree. $\square$

The reflection gives the familiar identity $\sin(\pi - B) = \sin B$, which you may also know from the symmetry of the sine graph about $x = \frac\pi2$.

**Theorem 3 (equal cosines).** $\cos A = \cos B \iff A = B + 2k\pi$ or $A = -B + 2k\pi$, for some integer $k$. In short, $A = \pm B + 2k\pi$.

*Proof.* Now $P_A$ and $P_B$ share an $x$-coordinate, so they lie on the same vertical line and $P_A$ is $P_B$ or its reflection in the $x$-axis. Reflection in the $x$-axis turns anticlockwise rotation through $B$ into clockwise rotation through $B$, which is the point $P_{-B}$. The rest is as before. $\square$

**Theorem 4 (equal tangents).** Where both are defined, $\tan A = \tan B \iff A = B + k\pi$ for some integer $k$.

*Proof.* $\tan\theta = \frac{\sin\theta}{\cos\theta}$ is the gradient of the line from the origin to $P_\theta$. Two points on the unit circle lie on the same line through the origin exactly when they are equal or diametrically opposite. Opposite points differ by half a turn, so $A = B + 2k\pi$ or $A = B + \pi + 2k\pi$, which together are $A = B + k\pi$. $\square$

So the true content of each equation is a whole family of possibilities. Here is the comparison you should be able to write from memory.

| equation | invalid deduction | correct deduction |
|---|---|---|
| $\sin A = \sin B$ | $A = B$ | $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$ |
| $\cos A = \cos B$ | $A = B$ | $A = \pm B + 2k\pi$ |
| $\tan A = \tan B$ | $A = B$ | $A = B + k\pi$ |

**The picture.** A horizontal line at height $k$ meets the sine curve infinitely often. Every crossing is a value of $x$ with $\sin x = k$.

::: viz plot x=-7:7 y=-1.5:1.5 | The curve y = sin(x) and the horizontal line y = k. Start at k = 0.5 and count the crossings between 0 and 2*pi: there are two, at pi/6 and 5*pi/6, and 5*pi/6 = pi - pi/6, the second family in Theorem 2. Slide k towards 1: the two crossings in each period move together and merge at pi/2 when k = 1. Every horizontal line with -1 < k < 1 crosses the curve twice per period, which is why sin A = sin B cannot pin down A.
y = sin(x)
y = k
param k = 0.5 [-1.2, 1.2]
:::

**Using the general solution to count solutions.** Solve $\sin 2x = \sin x$ for $0 \le x \le 2\pi$.

The invalid route says $2x = x$, so $x = 0$. That finds one solution. The correct route uses Theorem 2 with $A = 2x$, $B = x$:

- $2x = x + 2k\pi$ gives $x = 2k\pi$; in the interval, $x = 0$ and $x = 2\pi$.
- $2x = \pi - x + 2k\pi$ gives $3x = \pi + 2k\pi$, so $x = \frac{\pi}{3} + \frac{2k\pi}{3}$; in the interval, $x = \frac\pi3, \pi, \frac{5\pi}{3}$ (from $k = 0, 1, 2$; $k = 3$ gives $\frac{7\pi}{3} > 2\pi$).

So there are **five** solutions: $0, \frac\pi3, \pi, \frac{5\pi}3, 2\pi$. Check one: $x = \frac{5\pi}{3}$ gives $\sin\frac{10\pi}{3} = \sin\left(\frac{4\pi}{3}\right) = -\frac{\sqrt3}{2}$ and $\sin\frac{5\pi}{3} = -\frac{\sqrt3}2$. Correct. The invalid deduction lost four of the five.

**A second view: the substitution $u = 2x$.** Why is it so easy to lose solutions here? Because as $x$ runs over $[0, 2\pi]$, the angle $2x$ runs over $[0, 4\pi]$, two full periods. Any time the argument of a trigonometric function covers more than one period, expect more solutions, and count them by listing the values of $k$ that keep you in range. Forgetting to extend the interval for the multiplied angle is itself a standard error.

Pause and predict: how many solutions has $\cos 3x = \cos x$ for $0 \le x \le \pi$? (By Theorem 3, $3x = x + 2k\pi$ gives $x = k\pi$, and $3x = -x + 2k\pi$ gives $x = \frac{k\pi}{2}$. In $[0, \pi]$ the solutions are $0, \frac\pi2, \pi$: three in all.)

# Inverse functions and principal values
The second half of the error concerns inverses. A student who writes "$\sin x = \frac12$, so $x = \arcsin\frac12 = \frac\pi6$" has found **one** solution, not the solution. And a student who writes "$\arcsin(\sin x) = x$" for every $x$ has made the same error the other way round.

**Inverse functions.** If $f$ is one-to-one on a set $D$, then each output $y$ in $f(D)$ comes from exactly one input $x \in D$, and the **inverse function** $f^{-1}$ is defined by
$$f^{-1}(y) = \text{the unique } x \in D \text{ with } f(x) = y.$$
Two facts follow straight from this definition:
$$f\left(f^{-1}(y)\right) = y \text{ for every } y \in f(D), \qquad f^{-1}\left(f(x)\right) = x \text{ for every } x \in D.$$
The first says "applying $f$ to the answer gives back $y$". The second says "if you started in $D$, the inverse takes you back to where you started". The second identity **requires $x \in D$**. If you start outside $D$, $f^{-1}(f(x))$ is the unique point of $D$ with the same output as $x$, which is generally a different number.

**Restricting the domain.** Since $\sin$ is not one-to-one on $\mathbb{R}$, it has no inverse there. We choose an interval on which it is one-to-one and takes every value in $[-1, 1]$ exactly once. The standard choice gives the **principal values**:

- $\arcsin y$, for $-1 \le y \le 1$, is the unique $x \in \left[-\frac\pi2, \frac\pi2\right]$ with $\sin x = y$.
- $\arccos y$, for $-1 \le y \le 1$, is the unique $x \in [0, \pi]$ with $\cos x = y$.
- $\arctan y$, for any real $y$, is the unique $x \in \left(-\frac\pi2, \frac\pi2\right)$ with $\tan x = y$.

(These are also written $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$. The notation $\sin^{-1} x$ means the inverse function, **not** $\frac{1}{\sin x}$; that is another common slip.) Inverse trigonometric functions are part of full A level rather than AS, but TMUA questions can and do define or use them, and the logic is the general logic of inverses.

**The two compositions.**

- $\sin(\arcsin y) = y$ for every $y \in [-1, 1]$. Always true where defined. (And $\arcsin 2$ is not defined at all, since no real angle has sine 2.)
- $\arcsin(\sin x) = x$ **only for $x \in \left[-\frac\pi2, \frac\pi2\right]$.** For other $x$, $\arcsin(\sin x)$ is the angle in $\left[-\frac\pi2, \frac\pi2\right]$ with the same sine.

Examples, each worth doing by the rule "find the angle in the principal range with the same value":

- $\arcsin\left(\sin\frac{5\pi}{6}\right)$: $\sin\frac{5\pi}6 = \frac12$, and the angle in $\left[-\frac\pi2, \frac\pi2\right]$ with sine $\frac12$ is $\frac\pi6$. So the answer is $\frac\pi6$, not $\frac{5\pi}{6}$. (Theorem 2: $\frac{5\pi}6 = \pi - \frac\pi6$.)
- $\arccos\left(\cos\left(-\frac\pi3\right)\right) = \frac\pi3$, since $-\frac\pi3 \notin [0, \pi]$ and $\cos$ is even.
- $\arctan\left(\tan\frac{3\pi}{4}\right) = -\frac\pi4$, since $\tan\frac{3\pi}4 = -1$ and $\frac{3\pi}{4} - \pi = -\frac\pi4$ is in the principal range (Theorem 4).
- $\arcsin(\sin 3) = \pi - 3 \approx 0.1416$, since $3 > \frac\pi2$, and $\pi - 3$ is in the principal range with the same sine.

**The graph of $\arcsin(\sin x)$.** For $x \in \left[-\frac\pi2, \frac\pi2\right]$ the graph is the line $y = x$. Between $\frac\pi2$ and $\frac{3\pi}{2}$, $\arcsin(\sin x) = \pi - x$, a line of gradient $-1$. The pattern repeats with period $2\pi$, so the whole graph is a zigzag, or "triangle wave", bouncing between $-\frac\pi2$ and $\frac\pi2$. The plot draws it with a formula built from $\lfloor\cdot\rfloor$ and $|\cdot|$ that agrees with $\arcsin(\sin x)$ everywhere.

::: viz plot x=-8:8 y=-3:3 | The zigzag is y = arcsin(sin x), and the straight line through the origin is y = m*x. Start with m = 1: the two graphs agree only between -pi/2 and pi/2 (about -1.57 to 1.57), which is exactly where arcsin(sin x) = x is true. Outside that interval the zigzag turns back. Now slide m to 0.5 and count the crossings: there are three, at x = 0 and x = 2*pi/3 and x = -2*pi/3, which is the stretch problem.
y = pi/2 - abs((x + pi/2) - 2*pi*floor((x + pi/2)/(2*pi)) - pi)
y = m*x
param m = 1 [0, 1.5]
:::

**The same error with other inverse pairs.** Every function that needs a restricted domain to have an inverse produces this error. You have met these already, and it helps to see them as one family.

| pair | always true (where defined) | true only on a restricted set |
|---|---|---|
| square and square root | $(\sqrt y)^2 = y$ for $y \ge 0$ | $\sqrt{x^2} = x$ only for $x \ge 0$; in general $\sqrt{x^2} = \lvert x\rvert$ |
| $\exp$ and $\ln$ | $\ln(e^x) = x$ for all real $x$ | $e^{\ln x} = x$ only for $x > 0$ (for $x \le 0$, $\ln x$ is undefined) |
| $\sin$ and $\arcsin$ | $\sin(\arcsin y) = y$ for $-1 \le y \le 1$ | $\arcsin(\sin x) = x$ only for $-\frac\pi2 \le x \le \frac\pi2$ |
| $\cos$ and $\arccos$ | $\cos(\arccos y) = y$ for $-1 \le y \le 1$ | $\arccos(\cos x) = x$ only for $0 \le x \le \pi$ |
| $\tan$ and $\arctan$ | $\tan(\arctan y) = y$ for all real $y$ | $\arctan(\tan x) = x$ only for $-\frac\pi2 < x < \frac\pi2$ |

The pattern: "function of its inverse" is safe; "inverse of the function" is safe only on the restricted domain. One more relative is $\ln(x^2) = 2\ln x$, which is true only for $x > 0$; for all $x \ne 0$ the correct identity is $\ln(x^2) = 2\ln|x|$. A purported solution that turns $\ln(x^2) = 2$ into $2\ln x = 2$ loses the solution $x = -e$.

**Solving with an inverse: one solution is not all solutions.** "$\sin x = \frac12$, so $x = \arcsin\frac12$" is a valid deduction only if you already know $x \in \left[-\frac\pi2, \frac\pi2\right]$. In general, $\arcsin\frac12 = \frac\pi6$ is one solution, and Theorem 2 gives all of them: $x = \frac\pi6 + 2k\pi$ or $x = \frac{5\pi}{6} + 2k\pi$. On a calculator, the button gives the principal value; the general solution is your job.

Pause and predict: what is $\arccos\left(\cos\frac{5\pi}{3}\right)$? (Since $\cos\frac{5\pi}3 = \frac12$, the angle in $[0, \pi]$ with cosine $\frac12$ is $\frac\pi3$.)

# Other invalid manipulations in trigonometric equations
The "$\sin A = \sin B$" error has some close cousins that turn up in purported solutions of trigonometric equations. Each is one of the errors from the earlier lessons in this unit, wearing trigonometric clothes.

**Dividing by a trigonometric expression that can be zero.** Solve $\sin x\cos x = \frac12\sin x$ for $0 \le x \le 2\pi$. A faulty solution divides by $\sin x$ to get $\cos x = \frac12$, so $x = \frac\pi3$ or $\frac{5\pi}{3}$. But dividing by $\sin x$ assumes $\sin x \ne 0$, and it loses every solution with $\sin x = 0$. The correct method factorises:
$$\sin x\left(\cos x - \tfrac12\right) = 0 \iff \sin x = 0 \text{ or } \cos x = \tfrac12.$$
So $x \in \left\{0, \frac\pi3, \pi, \frac{5\pi}3, 2\pi\right\}$: five solutions, of which the faulty method found two. (If you know the double angle formula $\sin 2x = 2\sin x\cos x$, you will recognise this equation as $\sin 2x = \sin x$ from the previous section, with the same five solutions; two different methods agreeing is a good check.)

**Dividing by $\cos x$ to make $\tan x$.** "$\sin x = \sqrt3\cos x$, so $\tan x = \sqrt3$" divides by $\cos x$. Here it happens to be safe, and it is worth knowing why: if $\cos x = 0$ then $\sin x = \pm 1$, and the equation would say $\pm 1 = 0$, which is false. So no solution has $\cos x = 0$, and nothing is lost. A good solution says this in one line. Compare $\sin x\cos x = \cos x$: dividing by $\cos x$ gives $\sin x = 1$ and loses the solutions $\cos x = 0$, such as $x = \frac{3\pi}{2}$, where both sides are 0.

**Squaring a trigonometric equation.** Solve $\sin x + \cos x = 1$ for $0 \le x < 2\pi$. Squaring gives $\sin^2 x + 2\sin x\cos x + \cos^2 x = 1$, so by $\sin^2 x + \cos^2 x = 1$, $2\sin x\cos x = 0$. The candidates are $x = 0, \frac\pi2, \pi, \frac{3\pi}{2}$. Checking in the original: $x = 0$ gives $0 + 1 = 1$, correct; $x = \frac\pi2$ gives $1 + 0 = 1$, correct; $x = \pi$ gives $0 - 1 = -1$, wrong; $x = \frac{3\pi}{2}$ gives $-1 + 0 = -1$, wrong. So only $x = 0$ and $x = \frac\pi2$. The two extra candidates solve the partner equation $\sin x + \cos x = -1$, exactly as in the lesson on squaring.

**False identities.** Some "identities" are simply false, and a purported proof that uses one has an error at that line. The commonest:

- $\sin(A + B) = \sin A + \sin B$. False: $A = B = \frac\pi2$ gives $\sin\pi = 0$ but $1 + 1 = 2$.
- $\sin 2x = 2\sin x$. False: $x = \frac\pi2$ gives $0$ and $2$.
- $\sin^2 x = \sin(x^2)$. False: $\sin^2 x$ means $(\sin x)^2$. At $x = \sqrt\pi$, $\sin(x^2) = \sin\pi = 0$ but $\sin^2\sqrt\pi \approx 0.96$.
- $\frac{\sin x}{x} = \sin$, or "cancel the $x$ in $\frac{\sin x}{x}$". Not even meaningful: $\sin$ is not a number multiplying $x$.
- $\sin^{-1} x = \frac{1}{\sin x}$. False as notation: $\sin^{-1}$ is $\arcsin$.

To test a suspected identity, substitute a convenient value ($0$, $\frac\pi2$, $\frac\pi6$). One failure kills it. One success proves nothing.

**Forgetting where $\tan$ is undefined.** A purported solution that replaces $\frac{\sin x}{\cos x}$ by $\tan x$, or multiplies through by $\cos x$, may produce a "solution" at which $\cos x = 0$ and the original expression does not exist. Such a value must be rejected, exactly as $x = 2$ was rejected for $\frac{x}{x - 2}$ in the previous lesson.

Pause and predict: a student solves $\tan x = \sin x$ on $0 \le x \le 2\pi$ by dividing by $\sin x$: "$\frac{1}{\cos x} = 1$, so $\cos x = 1$, so $x = 0$ or $2\pi$." What did they lose? (The solution $x = \pi$, where $\sin x = 0$ and $\tan x = 0$. The full set is $0, \pi, 2\pi$.)

# Trigonometric functions and inequalities
The previous lesson showed that a function can be applied to both sides of an inequality only on an interval where it is monotonic. The trigonometric functions are monotonic only on short intervals, so this is where the error bites hardest.

**The Notes' example.** $\frac\pi4 < \frac\pi3$, but $\cos\frac\pi4 = \frac{\sqrt2}{2} \approx 0.707$ is greater than $\cos\frac\pi3 = \frac12$. Both angles lie in $[0, \pi]$, where cosine is strictly decreasing, so the inequality reverses; that is the correct deduction.

**Applying an inverse to an inequality.** The inverse functions are monotonic on their whole domains:

- $\arcsin$ is strictly increasing on $[-1, 1]$;
- $\arccos$ is strictly decreasing on $[-1, 1]$;
- $\arctan$ is strictly increasing on $\mathbb{R}$.

(The inverse of a strictly increasing function is strictly increasing, and similarly for decreasing: if $f$ is increasing and $y_1 < y_2$, then $f^{-1}(y_1) \ge f^{-1}(y_2)$ would give $y_1 \ge y_2$ on applying $f$, a contradiction.)

So, for instance, $\arccos x < \frac\pi3 \iff x > \frac12$ (for $x \le 1$): applying the decreasing function $\cos$ on $[0, \pi]$ reverses the order, and both $\arccos x$ and $\frac\pi3$ are in $[0, \pi]$.

**The classic error.** "$\sin x > \frac12$, so $x > \arcsin\frac12 = \frac\pi6$." Applying $\arcsin$ to both sides is valid, but it gives $\arcsin(\sin x) > \frac\pi6$, and $\arcsin(\sin x)$ equals $x$ only for $x \in \left[-\frac\pi2, \frac\pi2\right]$. On a wider range, the deduction fails. On $[0, 2\pi]$ the correct solution set of $\sin x > \frac12$ is
$$\frac\pi6 < x < \frac{5\pi}{6},$$
while "$x > \frac\pi6$" wrongly includes $\frac{5\pi}{6} \le x \le 2\pi$, where $\sin x \le \frac12$. Try $x = \pi$: $\sin\pi = 0$.

::: viz numberline from=-1 to=7 int=no x=3.14 | A is sin x > 1/2 and B is the faulty deduction x > pi/6 (about 0.52). Start at x = pi (about 3.14): B holds but A fails, so B does not imply A. Drag x through the whole range from 0 to 2*pi (about 6.28): A holds only between pi/6 and 5*pi/6 (about 0.52 to 2.62). Then drag x below 0 to about -0.5: A also fails there, so the solution of a trig inequality is a union of intervals, one per period, not a single ray.
A: sin(x) > 0.5
B: x > pi/6
:::

**The method for trigonometric inequalities.** Never "take arcsin of both sides" on a range wider than the principal range. Instead: solve the **equation** first (here $\sin x = \frac12$, giving $\frac\pi6$ and $\frac{5\pi}{6}$ in the range), then use the graph to decide on which of the resulting intervals the inequality holds. This is the trigonometric version of the sign table.

**Comparing values without a calculator.** Deciding whether $\sin 1 > \sin 2$ is a typical TMUA task. Since $2 > \frac\pi2$, the two are not in one interval where $\sin$ is monotonic, so you cannot just compare 1 and 2. Use $\sin 2 = \sin(\pi - 2)$, with $\pi - 2 \approx 1.14$. Now $1$ and $1.14$ are both in $\left[0, \frac\pi2\right]$, where $\sin$ is increasing, so $\sin 1 < \sin(\pi - 2) = \sin 2$. (Numerically $\sin 1 \approx 0.841$ and $\sin 2 \approx 0.909$.) The trick is to move both angles into one monotonic interval using a symmetry, then compare.

Pause and predict: is $\cos 1 > \cos 2$? Is $\cos 1 > \cos 6$? (Yes to the first: $1$ and $2$ are both in $[0, \pi]$, where $\cos$ is decreasing. No to the second: $\cos 6 = \cos(2\pi - 6)$, and $2\pi - 6 \approx 0.28 < 1$, so $\cos 6 > \cos 1$.)

# When context makes the deduction valid
The specification calls "$\sin A = \sin B \Rightarrow A = B$" an invalid deduction, and in general it is. But a deduction that is invalid in general can be valid under extra hypotheses. Recognising when a context rescues it is part of judging a proof, because TMUA sometimes presents an argument that looks like the famous error but is in fact correct.

**Restricted ranges.** If $A, B \in \left[-\frac\pi2, \frac\pi2\right]$, then $\sin A = \sin B \Rightarrow A = B$ is valid, by Theorem 1, since $\sin$ is strictly increasing there. If $A, B \in [0, \pi]$, then $\cos A = \cos B \Rightarrow A = B$ is valid. The proof must state the range; a proof that uses the deduction without stating why the angles are in such an interval has a gap.

**Angles of a triangle.** Let $A$ and $B$ be two angles of a triangle, so $A > 0$, $B > 0$ and $A + B < \pi$ (the third angle is positive). Then:

- **$\cos A = \cos B \Rightarrow A = B$ is valid**, because $A, B \in (0, \pi)$ and cosine is one-to-one there.
- **$\sin A = \sin B \Rightarrow A = B$ is also valid**, but for a subtler reason. Sine is **not** one-to-one on $(0, \pi)$: $\sin\frac\pi6 = \sin\frac{5\pi}6$. By Theorem 2, $\sin A = \sin B$ gives $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$. As $A, B \in (0, \pi)$, the difference $A - B$ is strictly between $-\pi$ and $\pi$, so the first family forces $k = 0$ and $A = B$. In the second family, $A + B = \pi + 2k\pi$, and as $0 < A + B < \pi$ this is impossible for every integer $k$. So $A = B$.

The second result is a lovely example of a "correct proof that looks wrong". It proves, for instance, that a triangle in which $\sin A = \sin B$ is isosceles. If a TMUA question shows such an argument, the right response is not "this is the famous error" but "this needs the fact $A + B < \pi$; is it stated?"

**But: the ambiguous case.** If you know only that $B$ is **one** angle of a triangle and $\sin B = \frac12$, you cannot conclude $B = \frac\pi6$. Both $\frac\pi6$ and $\frac{5\pi}{6}$ are possible triangle angles. This is the ambiguous case of the sine rule: given two sides and a non-included angle, there may be two triangles. A purported solution that takes $B = \arcsin(\ldots)$ without considering $\pi - B$ may miss a triangle. (The rescue above needed **two** angles of the same triangle with equal sines.)

**Other contexts.** The same reasoning applies whenever extra information pins the angles into an interval on which the function is one-to-one: bearings measured in $[0, 2\pi)$ with cosine and sine both known; acute angles in a right-angled triangle; or an angle given to lie in a specific quadrant. A useful fact: if both $\sin A = \sin B$ **and** $\cos A = \cos B$, then $P_A = P_B$, so $A = B + 2k\pi$, and in any interval of length less than $2\pi$ that means $A = B$.

**The steps of a purported proof.** Here is an argument of the kind TMUA uses, with an error to find. Before revealing each comment, decide whether the line is justified.

::: viz steps | A purported proof that pi = 0. Reveal one line at a time and, before each comment, decide whether the line follows from what came before. The first unjustified step is where a function is removed from both sides.
**Line 1.** $\tan\frac\pi4 = 1$ and $\tan\frac{5\pi}{4} = 1$.
True: $\frac{5\pi}4 = \frac\pi4 + \pi$, and $\tan$ has period $\pi$.
--- step
**Line 2.** So $\tan\frac\pi4 = \tan\frac{5\pi}{4}$.
True: both equal 1.
--- step
**Line 3.** Hence $\frac\pi4 = \frac{5\pi}{4}$.
**This is the error.** It assumes $\tan A = \tan B \Rightarrow A = B$, which needs $\tan$ to be one-to-one on a set containing both angles. It is not: the correct deduction is $\frac\pi4 = \frac{5\pi}4 + k\pi$ for some integer $k$, which is true with $k = -1$.
--- step
**Line 4.** Subtracting $\frac\pi4$, $0 = \pi$.
A valid step from a false line. Once Line 3 is accepted, everything after it inherits the error.
:::

# How TMUA tests this, and a method for each type
**Type 1: "Which line is the first error?"** Method: at each line, name the operation. The usual culprits are (a) removing a function from both sides ($\sin A = \sin B \Rightarrow A = B$, $A^2 = B^2 \Rightarrow A = B$, $\ln$ of both sides of something not shown to be positive); (b) applying an inverse outside its principal range ($\arcsin(\sin x) = x$ for $x$ not in $\left[-\frac\pi2, \frac\pi2\right]$); (c) dividing by $\sin x$, $\cos x$ or $\tan x$ when it can be zero; (d) a false identity; (e) squaring. Confirm by finding a value for which the earlier line is true and the later line false.

**Type 2: "How many solutions in the interval?"** Method: write the general solution from Theorems 2 to 4 (or factorise, if the equation is a product), then list the integer values of $k$ that keep $x$ in range. Watch multiplied angles: $\sin 3x$ on $[0, 2\pi]$ covers three periods. Then check for any value counted twice: the two families can share values. For $\cos 2x = \cos x$ on $[0, 2\pi]$, the family $x = 2k\pi$ gives $0$ and $2\pi$, and the family $x = \frac{2k\pi}{3}$ gives $0, \frac{2\pi}3, \frac{4\pi}3, 2\pi$; adding the counts gives 6, but there are only 4 distinct solutions. Collect the solutions into a single set before counting.

**Type 3: "Evaluate $\arcsin(\sin x)$" and similar.** Method: compute $\sin x$, then find the angle in the principal range with that value, using the symmetries $\sin(\pi - \theta) = \sin\theta$, $\cos(-\theta) = \cos\theta$ and the periods. The answer is always in the principal range, so any option outside $\left[-\frac\pi2, \frac\pi2\right]$ for $\arcsin$ (or $[0, \pi]$ for $\arccos$) is wrong at sight.

**Type 4: "Which deduction is valid?"** Method: for each, ask whether the function removed is one-to-one on a set the problem guarantees contains both sides. A stated range ("$0 < A < \frac\pi2$") or a triangle often makes an apparently invalid deduction valid. Test the others with $\frac\pi6$ and $\frac{5\pi}6$ (equal sines), $\pm\frac\pi3$ (equal cosines) or $\frac\pi4$ and $\frac{5\pi}{4}$ (equal tangents).

**Type 5: "Compare these values" or "solve this trig inequality".** Method: move all angles into one interval of monotonicity with a symmetry, then compare. For inequalities, solve the equation first and read the intervals from the graph; never take $\arcsin$ of both sides across more than the principal range.

A stock of standard counterexamples makes all of this fast: $\sin\frac\pi6 = \sin\frac{5\pi}6$; $\cos\frac\pi3 = \cos\left(-\frac\pi3\right)$; $\tan\frac\pi4 = \tan\frac{5\pi}4$; $\arcsin\left(\sin\frac{5\pi}{6}\right) = \frac\pi6$; $\sin(A + B) \ne \sin A + \sin B$ at $A = B = \frac\pi2$; $\ln\left((-e)^2\right) = 2$ but $2\ln(-e)$ is undefined.

# Worked examples

::: example d1 | Principal values
Evaluate exactly: (a) $\arcsin\left(\sin\frac{2\pi}{3}\right)$, (b) $\arccos\left(\cos\frac{4\pi}{3}\right)$, (c) $\arctan\left(\tan\left(-\frac{5\pi}{6}\right)\right)$.
--- solution
In each case, find the angle **in the principal range** with the same function value.

**(a)** $\sin\frac{2\pi}3 = \frac{\sqrt3}2$. The angle in $\left[-\frac\pi2, \frac\pi2\right]$ with sine $\frac{\sqrt3}2$ is $\frac\pi3$ (indeed $\frac{2\pi}3 = \pi - \frac\pi3$). Answer: $\frac\pi3$.

**(b)** $\cos\frac{4\pi}3 = -\frac12$. The angle in $[0, \pi]$ with cosine $-\frac12$ is $\frac{2\pi}3$ (indeed $\frac{4\pi}{3} = 2\pi - \frac{2\pi}{3}$, and $\cos(2\pi - \theta) = \cos\theta$). Answer: $\frac{2\pi}3$.

**(c)** $\tan$ has period $\pi$, so $\tan\left(-\frac{5\pi}6\right) = \tan\left(-\frac{5\pi}6 + \pi\right) = \tan\frac\pi6 = \frac{1}{\sqrt3}$, and $\frac\pi6 \in \left(-\frac\pi2, \frac\pi2\right)$. Answer: $\frac\pi6$.

None of the answers equals the original angle, because none of the original angles was in the principal range. That is the whole point: $f^{-1}(f(x)) = x$ needs $x$ in the restricted domain.
:::

::: example d2 | Counting solutions without losing any
Solve $\sin 3x = \sin x$ for $0 \le x \le \pi$.
--- solution
The invalid step "$3x = x$, so $x = 0$" finds one solution. Use Theorem 2 with $A = 3x$, $B = x$ instead.

**First family**: $3x = x + 2k\pi$, so $x = k\pi$. In $[0, \pi]$: $x = 0$ ($k = 0$) and $x = \pi$ ($k = 1$).

**Second family**: $3x = \pi - x + 2k\pi$, so $4x = \pi + 2k\pi$, so $x = \frac\pi4 + \frac{k\pi}2$. In $[0, \pi]$: $x = \frac\pi4$ ($k = 0$) and $x = \frac{3\pi}4$ ($k = 1$); $k = 2$ gives $\frac{5\pi}4 > \pi$.

**Solutions**: $x = 0, \frac\pi4, \frac{3\pi}4, \pi$, four in all, with no value repeated.

**Check** $x = \frac{3\pi}4$: $\sin\frac{9\pi}4 = \sin\frac\pi4 = \frac{\sqrt2}2$ and $\sin\frac{3\pi}4 = \frac{\sqrt2}2$. Correct.
:::

::: example d2 | Find the error: a logarithm that is not one-to-one in disguise
A student solves $\ln(x^2) = 2\ln(x + 2)$ as follows.

(1) $\ln(x^2) = 2\ln(x + 2)$.
(2) So $2\ln x = 2\ln(x + 2)$.
(3) So $\ln x = \ln(x + 2)$.
(4) So $x = x + 2$, which is impossible. Hence there are no solutions.

Find the first incorrect step and solve the equation correctly.
--- solution
**Step (2) is the first error.** The law $\ln(x^2) = 2\ln x$ holds only for $x > 0$; for all $x \ne 0$ the correct identity is $\ln(x^2) = 2\ln|x|$. The equation itself only needs $x \ne 0$ and $x > -2$, so negative values of $x$ were silently thrown away. (Steps (3) and (4) are valid deductions from (2): dividing by 2 is fine, and $\ln$ is one-to-one.)

**Correct solution.** The domain is $x > -2$, $x \ne 0$. Write the right side as $\ln\left((x + 2)^2\right)$, valid since $x + 2 > 0$. Then $\ln(x^2) = \ln\left((x + 2)^2\right)$, and since $\ln$ is one-to-one on the positive numbers, $x^2 = (x + 2)^2$. Squaring is not one-to-one, so this gives $x = x + 2$ (impossible) **or** $x = -(x + 2)$, that is $x = -1$. This is in the domain.

**Check**: $\ln\left((-1)^2\right) = \ln 1 = 0$ and $2\ln(-1 + 2) = 2\ln 1 = 0$. So $x = -1$ is the unique solution, and the student's "no solutions" is wrong.
:::

::: example d3 | Mixing sine and cosine
Find all solutions of $\sin 2x = \cos x$ with $0 \le x \le 2\pi$.
--- solution
To use Theorem 2, write both sides as sines: $\cos x = \sin\left(\frac\pi2 - x\right)$ (the sine of the complementary angle). So the equation is $\sin 2x = \sin\left(\frac\pi2 - x\right)$.

**First family**: $2x = \frac\pi2 - x + 2k\pi$, so $x = \frac\pi6 + \frac{2k\pi}3$. In $[0, 2\pi]$: $\frac\pi6, \frac{5\pi}6, \frac{3\pi}2$ ($k = 0, 1, 2$); $k = 3$ gives $\frac{13\pi}{6} > 2\pi$.

**Second family**: $2x = \pi - \left(\frac\pi2 - x\right) + 2k\pi = \frac\pi2 + x + 2k\pi$, so $x = \frac\pi2 + 2k\pi$. In $[0, 2\pi]$: $\frac\pi2$ only.

**Solutions**: $\frac\pi6, \frac\pi2, \frac{5\pi}6, \frac{3\pi}2$, four in all.

**Check** $x = \frac{3\pi}2$: $\sin 3\pi = 0$ and $\cos\frac{3\pi}2 = 0$. Correct. (With the double angle formula, $2\sin x\cos x = \cos x$ factorises as $\cos x(2\sin x - 1) = 0$, giving the same four values; dividing by $\cos x$ would have lost $\frac\pi2$ and $\frac{3\pi}2$.)
:::

::: example d3 | A plausible proof about a triangle
**Claim.** If the angles $A$ and $B$ of a triangle satisfy $\sin 2A = \sin 2B$, then the triangle is isosceles with $A = B$.
**Purported proof.** Since $A$ and $B$ are angles of a triangle, $\sin A = \sin B$ implies $A = B$, as shown in the lesson. Similarly $\sin 2A = \sin 2B$ implies $2A = 2B$, so $A = B$.

Is the proof valid? Is the claim true?
--- solution
**The proof is invalid**, at the word "similarly". The rescue for $\sin A = \sin B$ used $A + B < \pi$. For the doubled angles, $2A$ and $2B$ lie in $(0, 2\pi)$ with $2A + 2B < 2\pi$, and that does **not** rule out the second family of Theorem 2.

**Correct analysis.** By Theorem 2, $2A = 2B + 2k\pi$ or $2A = \pi - 2B + 2k\pi$.
- First family: $A - B = k\pi$, and $|A - B| < \pi$ forces $k = 0$, so $A = B$.
- Second family: $A + B = \frac\pi2 + k\pi$. Since $0 < A + B < \pi$, only $k = 0$ works: $A + B = \frac\pi2$, so the third angle is $C = \frac\pi2$.

So $\sin 2A = \sin 2B$ means the triangle is isosceles with $A = B$ **or** right-angled at $C$.

**The claim is false.** Counterexample: $A = \frac\pi6$, $B = \frac\pi3$, $C = \frac\pi2$. Then $\sin 2A = \sin\frac\pi3 = \frac{\sqrt3}2$ and $\sin 2B = \sin\frac{2\pi}3 = \frac{\sqrt3}2$, but $A \ne B$.
:::

::: stretch | A zigzag meets a line
Find, with proof, all real solutions of
$$\arcsin(\sin x) = \frac{x}{2}.$$
--- solution
**Answer**: $x = 0$, $x = \frac{2\pi}3$ and $x = -\frac{2\pi}3$.

**Range restriction.** The left side always lies in $\left[-\frac\pi2, \frac\pi2\right]$, so any solution has $\left|\frac x2\right| \le \frac\pi2$, that is $-\pi \le x \le \pi$. On this interval, find a formula for $\arcsin(\sin x)$ in three pieces, each time choosing the angle in the principal range with the same sine.

- **$-\frac\pi2 \le x \le \frac\pi2$**: $\arcsin(\sin x) = x$. Equation: $x = \frac x2$, so $x = 0$, which is in this piece.
- **$\frac\pi2 \le x \le \pi$**: $\pi - x \in \left[0, \frac\pi2\right]$ and $\sin(\pi - x) = \sin x$, so $\arcsin(\sin x) = \pi - x$. Equation: $\pi - x = \frac x2$, so $x = \frac{2\pi}3$, which is in $\left[\frac\pi2, \pi\right]$ (since $\frac{2\pi}{3} \approx 2.09$).
- **$-\pi \le x \le -\frac\pi2$**: $-\pi - x \in \left[-\frac\pi2, 0\right]$ and $\sin(-\pi - x) = -\sin(\pi + x) = \sin x$, so $\arcsin(\sin x) = -\pi - x$. Equation: $-\pi - x = \frac x2$, so $x = -\frac{2\pi}3$, which is in this piece.

Each piece gives a linear equation with exactly one solution, and each solution lies in its piece, so there are exactly three solutions.

**Check** $x = \frac{2\pi}3$: $\sin\frac{2\pi}3 = \frac{\sqrt3}2$ and $\arcsin\frac{\sqrt3}2 = \frac\pi3 = \frac12 \cdot \frac{2\pi}3$. Correct.

**Why the naive route fails.** "$\arcsin(\sin x) = x$, so $x = \frac x2$, so $x = 0$" finds one solution of three, by applying the cancellation outside the principal range. The zigzag plot in the section on inverse functions shows all three crossings.
:::

# Common mistakes
- **"$\sin A = \sin B$, so $A = B$"** (and the same for $\cos$ and $\tan$) without a range that makes the function one-to-one. Use the general solutions: $A = B + 2k\pi$ or $\pi - B + 2k\pi$; $A = \pm B + 2k\pi$; $A = B + k\pi$.
- **Writing $\arcsin(\sin x) = x$ for every $x$**. It holds only on $\left[-\frac\pi2, \frac\pi2\right]$; $\arccos(\cos x) = x$ only on $[0, \pi]$; $\arctan(\tan x) = x$ only on $\left(-\frac\pi2, \frac\pi2\right)$.
- **Giving only the calculator value**: $\sin x = \frac12 \Rightarrow x = \frac\pi6$ misses $\frac{5\pi}6$ and all the shifts by $2\pi$.
- **Not extending the range for a multiplied angle**: for $\sin 3x$ on $[0, 2\pi]$, the angle $3x$ runs over $[0, 6\pi]$.
- **Dividing by $\sin x$ or $\cos x$** and losing the solutions where it is zero. Factorise instead.
- **Squaring a trig equation and not checking**: the partner equation's solutions sneak in.
- **Using a false identity** such as $\sin(A + B) = \sin A + \sin B$ or $\sin 2x = 2\sin x$; or reading $\sin^{-1} x$ as $\frac1{\sin x}$.
- **Writing $\ln(x^2) = 2\ln x$ for negative $x$**, losing solutions; the correct identity is $2\ln|x|$.
- **Taking $\arcsin$ of both sides of a trig inequality** across more than the principal range.
- **Calling a correct argument wrong**: for two angles of one triangle, $\sin A = \sin B$ does imply $A = B$, because $A + B < \pi$.

# Exam technique
- When a line removes a function from both sides, ask at once: "is this function one-to-one on a set containing both sides, and does the argument know that?" If not, that line is your answer; confirm with $\frac\pi6$ and $\frac{5\pi}6$, or $\pm\frac\pi3$.
- For "how many solutions" questions, write the general solution, list $k$ values in a column, and collect distinct values. Do not trust a sketch alone for multiplied angles.
- For $\arcsin(\sin x)$-type expressions, eliminate any option outside the principal range at sight.
- To compare trigonometric values, move both angles into one interval of monotonicity first.
- Remember the triangle rescue and the ambiguous case: two angles of one triangle with equal sines are equal; one angle with a known sine has two possibilities.
- Keep exact values ready: $\frac\pi6, \frac\pi4, \frac\pi3$ and their supplements are the raw material of almost every counterexample here.

# Board notes
- **TMUA**: the specification's Paper 2 errors-in-proofs section names "$\sin A = \sin B$ implies $A = B$" as an example of an invalid deduction, alongside cancelling a common factor. Paper 1 covers the trigonometry itself: radians, graphs and symmetries of $\sin$, $\cos$, $\tan$, exact values, $\sin^2 x + \cos^2 x = 1$, $\tan x = \frac{\sin x}{\cos x}$, and solving equations in a given interval.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: AS content includes solving trigonometric equations in a given interval, including quadratic equations in $\sin$ or $\cos$ and multiplied angles. The inverse functions $\arcsin$, $\arccos$, $\arctan$ with their restricted domains, compound and double angle formulae, and the ambiguous case of the sine rule appear in the full A level. A level papers ask you to solve; TMUA often asks you to find the step where someone else's solution goes wrong.
- **Degrees versus radians**: A level and TMUA questions use both. The general solutions become $A = B + 360^\circ k$ or $180^\circ - B + 360^\circ k$ in degrees.

# Connections
- **Squaring equations and extra solutions**: $x^2$ is the simplest function that is not one-to-one, and $\sqrt{x^2} = |x|$ is the simplest case of "inverse of the function is not the identity".
- **Dividing by zero and cancelling**: the specification's other named error, $ab = ac \Rightarrow b = c$, is the same principle with multiplication by zero as the function that loses information.
- **Inequalities: multiplying, squaring, applying functions**: applying $\cos$ to $\frac\pi4 < \frac\pi3$ is the inequality version of this lesson's error; there you need monotonicity, here you need one-to-one.
- **Necessary and sufficient conditions**: "$A = B$" is sufficient for "$\sin A = \sin B$" but not necessary; the general solution is the exact necessary and sufficient condition.
- **Proof by cases**: the general solution splits an equation into two families, each handled as a case, and the stretch problem splits by interval.
- **Computer science**: hash functions and remainders are not one-to-one, so equal outputs do not prove equal inputs; and floating-point functions like `asin` in Python's `math` module return principal values only.

# Summary
- $A = B \Rightarrow f(A) = f(B)$ for every function; $f(A) = f(B) \Rightarrow A = B$ only when $f$ is one-to-one on a set containing $A$ and $B$. Strictly monotonic functions are one-to-one.
- The specification's two named invalid deductions, $ab = ac \Rightarrow b = c$ and $\sin A = \sin B \Rightarrow A = B$, both remove a function that is not one-to-one.
- $\sin A = \sin B \iff A = B + 2k\pi$ or $A = \pi - B + 2k\pi$; $\cos A = \cos B \iff A = \pm B + 2k\pi$; $\tan A = \tan B \iff A = B + k\pi$.
- $\arcsin$, $\arccos$, $\arctan$ return principal values in $\left[-\frac\pi2, \frac\pi2\right]$, $[0, \pi]$, $\left(-\frac\pi2, \frac\pi2\right)$. "Function of inverse" is always the identity where defined; "inverse of function" only on the principal range.
- Divide by a trig expression only after showing it is non-zero; otherwise factorise. Squaring a trig equation can add solutions; check them.
- Trig inequalities: solve the equation, then read intervals from the graph; compare values after moving angles into one monotonic interval.
- Context can rescue the deduction: angles in a stated monotonic interval, or two angles of one triangle.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2, Err1 "Identifying errors in purported proofs" and Err2, which gives as examples of invalid deductions cancelling a common factor and assuming that $\sin A = \sin B$ implies $A = B$; reproduced in the *TMUA Notes on Logic and Proof* (2021) under "The relevant part of the specification". Read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Common errors in proofs": the example of taking the cosine of both sides of $\frac\pi4 < \frac\pi3$, and the warnings on squaring and dividing by zero.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 12 "Functions", sections 12.2 "Injective and Surjective Functions" and 12.6 "Inverse Functions", for the definitions and the injectivity argument used throughout.
- University of Warwick, TMUA support video walkthroughs of Paper 2 questions, for the "find the first error" format.
- Every exact value, general solution, solution count and comparison in this lesson was checked by computation in Python (SymPy `solveset` on each interval, and NumPy sign-change scans for the zigzag and stretch problem).

# Retrieval
Q: Which two invalid deductions does the TMUA specification name as examples in Err2?
A: Cancelling a common factor ($ab = ac \Rightarrow b = c$) and $\sin A = \sin B \Rightarrow A = B$.

Q: When is "$f(A) = f(B)$, so $A = B$" valid?
A: When $f$ is one-to-one on a set known to contain $A$ and $B$ (for example, strictly monotonic there).

Q: Complete solution of $\sin A = \sin B$?
A: $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$, $k$ an integer.

Q: Complete solution of $\cos A = \cos B$? Of $\tan A = \tan B$?
A: $A = \pm B + 2k\pi$; $A = B + k\pi$.

Q: Principal ranges of $\arcsin$, $\arccos$, $\arctan$?
A: $\left[-\frac\pi2, \frac\pi2\right]$, $[0, \pi]$, $\left(-\frac\pi2, \frac\pi2\right)$.

Q: What is $\arcsin\left(\sin\frac{5\pi}6\right)$?
A: $\frac\pi6$, the angle in the principal range with the same sine.

Q: For which $x$ is $e^{\ln x} = x$? For which is $\ln(e^x) = x$?
A: $x > 0$; all real $x$.

Q: Why is dividing $\sin x = \sqrt3\cos x$ by $\cos x$ safe?
A: If $\cos x = 0$ then $\sin x = \pm 1 \ne 0$, so no solution has $\cos x = 0$.

Q: How many solutions has $\sin 2x = \sin x$ on $[0, 2\pi]$?
A: Five: $0, \frac\pi3, \pi, \frac{5\pi}3, 2\pi$.

Q: In a triangle, why does $\sin A = \sin B$ imply $A = B$?
A: The other family gives $A + B = \pi$, impossible since $A + B < \pi$.

Q: Solution of $\sin x > \frac12$ on $[0, 2\pi]$?
A: $\frac\pi6 < x < \frac{5\pi}6$, not $x > \frac\pi6$.

# Questions
::: q mcq d1 id=trinv-01 sec=1 kind=detail
The TMUA content specification (Paper 2, errors in proofs) gives two named examples of invalid deductions. Which pair?
- [ ] Dividing by zero, and squaring both sides of an inequality
- [x] Cancelling a common factor ($ab = ac \Rightarrow b = c$), and $\sin A = \sin B \Rightarrow A = B$
- [ ] $\sqrt{x^2} = x$, and $\ln(x^2) = 2\ln x$
- [ ] Multiplying an inequality by a negative number, and taking cosines of an inequality
- [ ] $\sin(A + B) = \sin A + \sin B$, and $\arcsin(\sin x) = x$
--- explanation
The specification names cancelling a common factor and assuming $\sin A = \sin B$ implies $A = B$. The other pairs are all genuine errors, and several appear in the *Notes on Logic and Proof* or in this lesson, but they are not the two named in Err2.
:::

::: q mcq d1 id=trinv-02 sec=1
What single principle explains why both "$ab = ac \Rightarrow b = c$" and "$\sin A = \sin B \Rightarrow A = B$" are invalid in general?
- [ ] Both divide by zero.
- [ ] Both square an equation.
- [x] Both remove from each side a function that is not one-to-one on the values involved.
- [ ] Both confuse an implication with its contrapositive.
- [ ] Both apply a decreasing function without reversing an inequality.
--- explanation
Multiplication by $a$ is not one-to-one when $a = 0$, and $\sin$ is not one-to-one on $\mathbb{R}$. Only the first deduction involves a possible zero divisor; neither involves squaring, contrapositives or inequalities.
:::

::: q mcq d1 id=trinv-03 sec=2 kind=detail
Which statement is the definition of "$f$ is one-to-one on $D$"?
- [ ] For all $a, b \in D$, $a = b \Rightarrow f(a) = f(b)$.
- [x] For all $a, b \in D$, $f(a) = f(b) \Rightarrow a = b$.
- [ ] For every $y$ there is some $x \in D$ with $f(x) = y$.
- [ ] For all $a, b \in D$, $a < b \Rightarrow f(a) < f(b)$.
- [ ] $f(f(x)) = x$ for all $x \in D$.
--- explanation
The first statement holds for every function. The third is "onto". The fourth is strictly increasing, which implies one-to-one but is not the definition (a strictly decreasing function is also one-to-one). The last says $f$ is its own inverse.
:::

::: q mcq d2 id=trinv-04 sec=2
Which of these deductions is valid for all real $x$?
- [ ] $(x - 1)^2 = (2x)^2 \Rightarrow x - 1 = 2x$
- [x] $e^{x - 1} = e^{2x} \Rightarrow x - 1 = 2x$
- [ ] $\cos(x - 1) = \cos 2x \Rightarrow x - 1 = 2x$
- [ ] $\lvert x - 1\rvert = \lvert 2x\rvert \Rightarrow x - 1 = 2x$
- [ ] $(x - 1)\sin x = 2x\sin x \Rightarrow x - 1 = 2x$
--- explanation
$e^t$ is strictly increasing on $\mathbb{R}$, hence one-to-one, so the second is valid. Squaring, modulus and cosine are not one-to-one: for instance $x = \frac13$ gives $(x - 1)^2 = \frac49 = (2x)^2$ but $x - 1 \ne 2x$. The last cancels $\sin x$, which may be 0 (for example $x = \pi$).
:::

::: q mcq d2 id=trinv-05 sec=2
For real numbers $a$, $b$, $c$, the statement $ab = ac$ is equivalent to which of the following?
- [ ] $b = c$
- [ ] $a = 0$ and $b = c$
- [x] $a = 0$ or $b = c$
- [ ] $a \ne 0$ and $b = c$
- [ ] $a = b = c$
--- explanation
$ab = ac \iff a(b - c) = 0 \iff a = 0$ or $b = c$, by the zero product property. "$b = c$" alone loses the case $a = 0$, which is the cancelled-factor error.
:::

::: q mcq d1 id=trinv-06 sec=3 kind=detail
Which is the complete set of solutions of $\cos A = \cos B$ (with $k$ ranging over the integers)?
- [ ] $A = B + 2k\pi$
- [ ] $A = B + k\pi$
- [ ] $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$
- [x] $A = B + 2k\pi$ or $A = -B + 2k\pi$
- [ ] $A = \pi - B + k\pi$
--- explanation
Equal cosines means the points on the unit circle share an $x$-coordinate, so they are equal or reflections in the $x$-axis: $A = \pm B + 2k\pi$. The third option is the solution of $\sin A = \sin B$; the second is that of $\tan A = \tan B$; the first misses the reflected family.
:::

::: q numeric d2 id=trinv-07 sec=3 answer=3 tol=0
How many solutions does $\sin 2x = \sin x$ have with $0 \le x \le \pi$?
--- explanation
First family: $x = 2k\pi$ gives $x = 0$. Second family: $x = \frac\pi3 + \frac{2k\pi}3$ gives $\frac\pi3$ and $\pi$. So $\{0, \frac\pi3, \pi\}$: three solutions. (On $[0, 2\pi]$ there would be five.)
:::

::: q mcq d3 id=trinv-08 sec=3
How many solutions does $\tan 2x = \tan x$ have with $0 < x < \pi$ (counting only values where both sides are defined)?
- [x] 0
- [ ] 1
- [ ] 2
- [ ] 3
- [ ] Infinitely many
--- explanation
By Theorem 4, $2x = x + k\pi$, so $x = k\pi$, and no multiple of $\pi$ lies strictly between 0 and $\pi$. (The value $x = \frac\pi2$ is excluded since $\tan\frac\pi2$ is undefined, and $\tan 2x$ is undefined at $\frac\pi4$ and $\frac{3\pi}4$.) A student who writes "$\tan A = \tan B$ iff $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$", copying the sine rule, would wrongly find $x = \frac\pi3$ and $x = \pi$; at $x = \frac\pi3$, $\tan\frac{2\pi}3 = -\sqrt3 \ne \sqrt3$.
:::

::: q numeric d3 id=trinv-09 sec=3 answer=4 tol=0
How many distinct solutions does $\cos 4x = \cos x$ have with $0 \le x \le \pi$?
--- explanation
$4x = x + 2k\pi$ gives $x = \frac{2k\pi}3$: $0, \frac{2\pi}3$. $4x = -x + 2k\pi$ gives $x = \frac{2k\pi}5$: $0, \frac{2\pi}5, \frac{4\pi}5$. The value 0 is in both lists, so the distinct solutions are $0, \frac{2\pi}5, \frac{2\pi}3, \frac{4\pi}5$: four. Adding the list lengths would wrongly give 5.
:::

::: q mcq d1 id=trinv-10 sec=4 kind=detail
What is the range of principal values of $\arccos$?
- [ ] $\left[-\frac\pi2, \frac\pi2\right]$
- [x] $[0, \pi]$
- [ ] $\left(-\frac\pi2, \frac\pi2\right)$
- [ ] $[0, 2\pi)$
- [ ] $[-1, 1]$
--- explanation
$\cos$ is one-to-one on $[0, \pi]$ and takes every value in $[-1, 1]$ there, so $\arccos$ returns values in $[0, \pi]$. $\left[-\frac\pi2, \frac\pi2\right]$ is the range of $\arcsin$, the open interval that of $\arctan$, and $[-1, 1]$ is the domain of $\arccos$, not its range.
:::

::: q mcq d2 id=trinv-11 sec=4
What is $\arcsin\left(\sin\frac{7\pi}{6}\right)$?
- [ ] $\frac{7\pi}6$
- [ ] $\frac\pi6$
- [x] $-\frac\pi6$
- [ ] $-\frac{5\pi}6$
- [ ] $\frac{5\pi}6$
--- explanation
$\sin\frac{7\pi}6 = -\frac12$, and the angle in $\left[-\frac\pi2, \frac\pi2\right]$ with sine $-\frac12$ is $-\frac\pi6$. The options $\frac{7\pi}6$, $-\frac{5\pi}6$ and $\frac{5\pi}6$ are outside the principal range, and $\frac\pi6$ has the wrong sign.
:::

::: q mcq d2 id=trinv-12 sec=4
What is $\arctan(\tan 2)$? (The angle is 2 radians.)
- [ ] $2$
- [x] $2 - \pi$
- [ ] $\pi - 2$
- [ ] $2 - 2\pi$
- [ ] $\frac\pi2 - 2$
--- explanation
$2 > \frac\pi2 \approx 1.571$, so 2 is outside $\left(-\frac\pi2, \frac\pi2\right)$. Since $\tan$ has period $\pi$, $\tan 2 = \tan(2 - \pi)$, and $2 - \pi \approx -1.14$ is in the principal range. $\pi - 2$ has tangent $-\tan 2$, the wrong sign; $2 - 2\pi \approx -4.28$ is outside the range.
:::

::: q mcq d1 id=trinv-13 sec=4 kind=detail
Which of these is true for **every** real $x$?
- [ ] $e^{\ln x} = x$
- [ ] $\sqrt{x^2} = x$
- [x] $\ln(e^x) = x$
- [ ] $\arcsin(\sin x) = x$
- [ ] $\ln(x^2) = 2\ln x$
--- explanation
$e^x$ is defined and positive for all $x$, and $\ln$ inverts it, so $\ln(e^x) = x$ always. $e^{\ln x}$ needs $x > 0$; $\sqrt{x^2} = |x|$; $\arcsin(\sin x) = x$ only on $\left[-\frac\pi2, \frac\pi2\right]$; $\ln(x^2) = 2\ln|x|$, which differs from $2\ln x$ for negative $x$ (where $2\ln x$ is undefined).
:::

::: q mcq d2 id=trinv-14 sec=4
A student solves $\ln(x^2) = 2$ by writing "$2\ln x = 2$, so $\ln x = 1$, so $x = e$". What is the correct solution set?
- [ ] $\{e\}$
- [ ] $\{e^2\}$
- [x] $\{e, -e\}$
- [ ] $\{\sqrt e, -\sqrt e\}$
- [ ] $\{-e\}$
--- explanation
$\ln(x^2) = 2 \iff x^2 = e^2 \iff x = \pm e$ (with $x \ne 0$). The student used $\ln(x^2) = 2\ln x$, valid only for $x > 0$, and lost $x = -e$. $e^2$ would come from forgetting the square on $x$.
:::

::: q mcq d2 id=trinv-15 sec=5
A student solves $\sin x\cos x = \cos x$ for $0 \le x \le 2\pi$ by dividing by $\cos x$, getting $\sin x = 1$, so $x = \frac\pi2$. What is the complete solution set?
- [ ] $\left\{\frac\pi2\right\}$
- [x] $\left\{\frac\pi2, \frac{3\pi}2\right\}$
- [ ] $\left\{0, \frac\pi2, \pi\right\}$
- [ ] $\left\{\frac\pi2, \pi, \frac{3\pi}2\right\}$
- [ ] $\left\{\frac\pi2, \frac{3\pi}2, \frac{5\pi}2\right\}$
--- explanation
Factorise: $\cos x(\sin x - 1) = 0$, so $\cos x = 0$ ($\frac\pi2, \frac{3\pi}2$) or $\sin x = 1$ ($\frac\pi2$). The distinct solutions are $\frac\pi2$ and $\frac{3\pi}2$. Dividing lost $\frac{3\pi}2$. $\pi$ is not a solution ($0 \ne -1$), and $\frac{5\pi}2$ is outside the interval.
:::

::: q mcq d1 id=trinv-16 sec=5 kind=detail
Which one of these is **not** an identity (true for all real $A$, $B$, $x$)?
- [ ] $\sin(\pi - x) = \sin x$
- [ ] $\cos(-x) = \cos x$
- [ ] $\sin^2 x + \cos^2 x = 1$
- [x] $\sin(A + B) = \sin A + \sin B$
- [ ] $\tan(x + \pi) = \tan x$ (where defined)
--- explanation
$A = B = \frac\pi2$ gives $\sin\pi = 0$ but $\sin\frac\pi2 + \sin\frac\pi2 = 2$. The other four are true: the symmetry used in Theorem 2, the evenness of cosine, Pythagoras on the unit circle, and the period of tangent.
:::

::: q mcq d2 id=trinv-17 sec=5
A student squares $\sin x - \cos x = 1$ to get $\sin x\cos x = 0$ and lists the candidates $0, \frac\pi2, \pi, \frac{3\pi}2$ in $0 \le x < 2\pi$. Which candidates are extraneous?
- [ ] None
- [ ] $\frac\pi2$ and $\pi$
- [x] $0$ and $\frac{3\pi}2$
- [ ] $\pi$ and $\frac{3\pi}2$
- [ ] All four
--- explanation
$x = 0$: $0 - 1 = -1$; $x = \frac{3\pi}2$: $-1 - 0 = -1$. Both solve the partner equation $\sin x - \cos x = -1$, not the original. $x = \frac\pi2$: $1 - 0 = 1$, and $x = \pi$: $0 - (-1) = 1$, both genuine.
:::

::: q mcq d2 id=trinv-18 sec=6
What is the solution set of $\sin x > \frac{\sqrt3}2$ for $0 \le x \le 2\pi$?
- [ ] $x > \frac\pi3$
- [x] $\frac\pi3 < x < \frac{2\pi}3$
- [ ] $\frac\pi6 < x < \frac{5\pi}6$
- [ ] $0 \le x < \frac\pi3$
- [ ] $\frac\pi3 < x < \frac{5\pi}3$
--- explanation
Solve the equation first: $\sin x = \frac{\sqrt3}2$ at $\frac\pi3$ and $\pi - \frac\pi3 = \frac{2\pi}3$. The sine curve is above $\frac{\sqrt3}{2}$ between them. "$x > \frac\pi3$" applies $\arcsin$ outside its principal range. $\frac\pi6 < x < \frac{5\pi}6$ is the answer for $\sin x > \frac12$; $\frac{5\pi}3$ is a cosine-type reflection, not a sine one.
:::

::: q mcq d3 id=trinv-19 sec=6
Without a calculator, put $\sin 1$, $\sin 2$ and $\sin 3$ (angles in radians) in increasing order.
- [ ] $\sin 1 < \sin 2 < \sin 3$
- [x] $\sin 3 < \sin 1 < \sin 2$
- [ ] $\sin 1 < \sin 3 < \sin 2$
- [ ] $\sin 3 < \sin 2 < \sin 1$
- [ ] $\sin 2 < \sin 1 < \sin 3$
--- explanation
Move all angles into $\left[0, \frac\pi2\right]$, where $\sin$ is increasing: $\sin 2 = \sin(\pi - 2) \approx \sin 1.14$ and $\sin 3 = \sin(\pi - 3) \approx \sin 0.14$. Since $0.14 < 1 < 1.14$, $\sin 3 < \sin 1 < \sin 2$. The first option compares 1, 2, 3 directly, which assumes $\sin$ is increasing beyond $\frac\pi2$.
:::

::: q mcq d2 id=trinv-20 sec=6 kind=detail
For $-1 \le x \le 1$, which is equivalent to $\arccos x > \frac\pi3$?
- [ ] $x > \frac12$
- [x] $-1 \le x < \frac12$
- [ ] $x > \frac{\sqrt3}2$
- [ ] $-1 \le x < \frac{\sqrt3}2$
- [ ] $x < \frac\pi3$
--- explanation
$\arccos$ is strictly decreasing, so the inequality reverses: $\arccos x > \arccos\frac12 \iff x < \frac12$. "$x > \frac12$" forgets the reversal; $\frac{\sqrt3}2$ is $\cos\frac\pi6$; "$x < \frac\pi3$" confuses an angle with a cosine value.
:::

::: q mcq d2 id=trinv-21 sec=7
$A$ and $B$ are two angles of the same triangle. Which of the following deductions are valid?

(I) $\cos A = \cos B \Rightarrow A = B$ (II) $\sin A = \sin B \Rightarrow A = B$ (III) $\sin 2A = \sin 2B \Rightarrow A = B$
- [ ] None of them
- [ ] I only
- [x] I and II only
- [ ] I and III only
- [ ] All three
--- explanation
(I) $\cos$ is one-to-one on $(0, \pi)$. (II) The second family would need $A + B = \pi$, impossible in a triangle. (III) fails: $A = \frac\pi6$, $B = \frac\pi3$ give $\sin\frac\pi3 = \sin\frac{2\pi}3$, from a right-angled triangle. Rejecting II as "the famous error" overlooks the triangle condition $A + B < \pi$.
:::

::: q mcq d2 id=trinv-22 sec=7 kind=detail
In a triangle, one angle $B$ is known to satisfy $\sin B = \frac12$, and nothing else is known about the angles. What can be concluded?
- [ ] $B = \frac\pi6$
- [x] $B = \frac\pi6$ or $B = \frac{5\pi}6$
- [ ] $B = \frac\pi6$ or $B = -\frac\pi6$
- [ ] $B = \frac{5\pi}6$
- [ ] $B = \frac\pi6 + 2k\pi$ for some integer $k$
--- explanation
Both $\frac\pi6$ and $\frac{5\pi}6$ lie in $(0, \pi)$ and have sine $\frac12$: this is the ambiguous case. Negative angles and shifts by $2\pi$ are not triangle angles. The triangle rescue needs two angles of the same triangle with equal sines, not one.
:::

::: q mcq d3 id=trinv-23 sec=8
A purported solution of $\arcsin(\sin x) = \frac\pi4$ for $0 \le x \le 2\pi$ reads:
(1) $\arcsin(\sin x) = \frac\pi4$.
(2) Applying $\sin$ to both sides, $\sin(\arcsin(\sin x)) = \sin\frac\pi4$.
(3) So $\sin x = \frac{\sqrt2}2$.
(4) So $x = \frac\pi4$ or $x = \frac{3\pi}4$.
(5) Since $\arcsin(\sin x) = x$, the equation says $x = \frac\pi4$, so the only solution is $x = \frac\pi4$.
Which statement is correct?
- [ ] The first error is in line (2), because you cannot apply $\sin$ to both sides.
- [ ] The first error is in line (3), because $\sin(\arcsin y) = y$ fails for some $y$ in $[-1, 1]$.
- [ ] The first error is in line (4), because $\sin x = \frac{\sqrt2}2$ has infinitely many solutions in the interval.
- [x] The first error is in line (5), because $\arcsin(\sin x) = x$ only for $x \in \left[-\frac\pi2, \frac\pi2\right]$; both $\frac\pi4$ and $\frac{3\pi}4$ are solutions.
- [ ] There is no error; the only solution is $x = \frac\pi4$.
--- explanation
Applying a function to both sides is always valid, and $\sin(\arcsin y) = y$ for all $y \in [-1, 1]$, so (2) and (3) are fine. Line (4) is correct in $[0, 2\pi]$. Line (5) uses the cancellation outside the principal range. Check: $\arcsin\left(\sin\frac{3\pi}4\right) = \arcsin\frac{\sqrt2}2 = \frac\pi4$, so $\frac{3\pi}4$ is a genuine solution. Lines (2) to (4) only show the solutions are among $\frac\pi4, \frac{3\pi}{4}$; both pass the check.
:::

::: q written d3 id=trinv-24 sec=3 marks=5
Find all solutions of $\sin\left(x + \frac\pi6\right) = \sin 2x$ with $0 \le x \le 2\pi$. Explain why the deduction "$x + \frac\pi6 = 2x$" alone is not enough.
--- markscheme
- B1: Explains that $\sin A = \sin B$ does not imply $A = B$, since $\sin$ is not one-to-one; quotes $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$.
- M1: First family: $x + \frac\pi6 = 2x + 2k\pi$, giving $x = \frac\pi6 - 2k\pi$, so $x = \frac\pi6$ in range.
- M1: Second family: $2x = \pi - x - \frac\pi6 + 2k\pi$, giving $x = \frac{5\pi}{18} + \frac{2k\pi}3$.
- A1: Values $\frac{5\pi}{18}, \frac{17\pi}{18}, \frac{29\pi}{18}$ from $k = 0, 1, 2$, with $k = 3$ rejected.
- A1: Complete list of four solutions: $\frac\pi6, \frac{5\pi}{18}, \frac{17\pi}{18}, \frac{29\pi}{18}$.
--- model
$\sin$ is not one-to-one, so $\sin A = \sin B$ only gives $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$ for some integer $k$; "$x + \frac\pi6 = 2x$" is just one case and loses the others.

First family: $x + \frac\pi6 = 2x + 2k\pi$, so $x = \frac\pi6 - 2k\pi$. In $[0, 2\pi]$ only $k = 0$ works: $x = \frac\pi6$.

Second family: $2x = \pi - \left(x + \frac\pi6\right) + 2k\pi$, so $3x = \frac{5\pi}6 + 2k\pi$ and $x = \frac{5\pi}{18} + \frac{2k\pi}3 = \frac{(5 + 12k)\pi}{18}$. For $k = 0, 1, 2$: $\frac{5\pi}{18}, \frac{17\pi}{18}, \frac{29\pi}{18}$; $k = 3$ gives $\frac{41\pi}{18} > 2\pi = \frac{36\pi}{18}$.

So the solutions are $x = \frac\pi6, \frac{5\pi}{18}, \frac{17\pi}{18}, \frac{29\pi}{18}$.
--- explanation
The deduction $x + \frac\pi6 = 2x$ finds one of the four solutions, $\frac\pi6$.
:::

::: q written d2 id=trinv-25 sec=4 marks=4
(a) Evaluate $\arcsin\left(\sin\frac{3\pi}4\right)$ and $\arccos\left(\cos\left(-\frac{2\pi}3\right)\right)$, explaining your reasoning.
(b) A student says "$\arcsin(\sin x) = x$ for all $x$". Give the largest interval on which this is true and a counterexample outside it.
--- markscheme
- B1: $\arcsin\left(\sin\frac{3\pi}4\right) = \frac\pi4$, with reason ($\sin\frac{3\pi}4 = \frac{\sqrt2}2$ and $\frac\pi4$ is the angle in $\left[-\frac\pi2, \frac\pi2\right]$ with that sine).
- B1: $\arccos\left(\cos\left(-\frac{2\pi}3\right)\right) = \frac{2\pi}3$, with reason ($\cos$ is even, $\frac{2\pi}3 \in [0, \pi]$).
- B1: Interval $\left[-\frac\pi2, \frac\pi2\right]$.
- B1: A valid counterexample, such as $x = \pi$: $\arcsin(\sin\pi) = \arcsin 0 = 0 \ne \pi$.
--- model
(a) $\sin\frac{3\pi}4 = \frac{\sqrt2}2$, and the unique angle in $\left[-\frac\pi2, \frac\pi2\right]$ with this sine is $\frac\pi4$, so $\arcsin\left(\sin\frac{3\pi}4\right) = \frac\pi4$. Next, $\cos\left(-\frac{2\pi}3\right) = \cos\frac{2\pi}3 = -\frac12$, and the unique angle in $[0, \pi]$ with this cosine is $\frac{2\pi}3$, so the second value is $\frac{2\pi}3$.

(b) $\arcsin(\sin x) = x$ exactly when $x$ is in the principal range $\left[-\frac\pi2, \frac\pi2\right]$, since $\arcsin$ always returns a value there. Counterexample: $x = \pi$ gives $\arcsin(\sin\pi) = \arcsin 0 = 0 \ne \pi$.
--- explanation
"Inverse of the function" returns the original input only on the restricted domain used to define the inverse.
:::

::: q written d3 id=trinv-26 sec=7 marks=5
(a) Prove that if $A$ and $B$ are angles of the same triangle with $\sin A = \sin B$, then $A = B$.
(b) Show by an example that the conclusion can fail if $A$ and $B$ are merely known to lie in $(0, \pi)$.
(c) Explain why (a) does not contradict the statement in the TMUA specification that "$\sin A = \sin B$ implies $A = B$" is an invalid deduction.
--- markscheme
- M1: Uses the general solution: $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$.
- A1: First family: $|A - B| < \pi$ forces $k = 0$, so $A = B$.
- A1: Second family: $A + B = (2k + 1)\pi$ is impossible as $0 < A + B < \pi$ in a triangle.
- B1: Example, for instance $A = \frac\pi6$, $B = \frac{5\pi}6$ (both in $(0, \pi)$, equal sines, $A \ne B$).
- B1: Explains that the specification means the deduction is invalid in general (without further hypotheses); here the extra hypothesis $A + B < \pi$ makes it valid.
--- model
(a) $\sin A = \sin B$ gives $A = B + 2k\pi$ or $A = \pi - B + 2k\pi$ for some integer $k$. In a triangle, $A, B > 0$ and $A + B < \pi$, so $0 < A, B < \pi$ and $|A - B| < \pi$. In the first case, $|2k\pi| = |A - B| < \pi$ forces $k = 0$, so $A = B$. In the second case $A + B = (2k + 1)\pi$, an odd multiple of $\pi$, but $0 < A + B < \pi$ contains no odd multiple of $\pi$. So $A = B$.

(b) $A = \frac\pi6$ and $B = \frac{5\pi}6$ lie in $(0, \pi)$ and $\sin A = \sin B = \frac12$, but $A \ne B$. (They cannot be two angles of one triangle, since their sum is $\pi$.)

(c) The specification means that the deduction is not valid for arbitrary $A$ and $B$. In (a) we have an additional hypothesis, that $A$ and $B$ are angles of one triangle, which gives $A + B < \pi$ and rules out the second family. An invalid general rule can still give a valid conclusion under extra conditions, provided the proof uses them.
--- explanation
A purported proof that uses (a) without mentioning $A + B < \pi$ has a gap even though its conclusion is true.
:::
