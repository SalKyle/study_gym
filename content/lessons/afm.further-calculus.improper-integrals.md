---
id: afm.further-calculus.improper-integrals
title: Improper integrals
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Recognise when a definite integral is improper, and name which of the two kinds it is: an infinite range of integration, or an integrand that is undefined (unbounded) at a point of the range.
- Define an improper integral as a limit of proper integrals, and decide whether it converges or diverges.
- Evaluate improper integrals with an infinite limit, with a singularity at an end point, and with a singularity inside the range, by splitting the integral.
- Prove and use the benchmark results for $\int_1^\infty x^{-p}\,dx$ and $\int_0^1 x^{-p}\,dx$, and use them to predict convergence before you calculate.
- Prove and use the limits $x^k e^{-x} \to 0$ as $x \to \infty$ and $x^k \ln x \to 0$ as $x \to 0^+$ for $k > 0$, and apply them to improper integrals found by parts.
- Handle improper integrals with substitution, partial fractions and inverse trigonometric results, and spot the classic traps: integrating straight through a singularity, and cancelling two infinities.
- Set out solutions the way mark schemes reward: replace the problem limit by a letter, integrate, then take the limit with a stated reason.

# Prerequisites
- Integration of powers, exponentials, $\frac{1}{x}$, and standard results such as $\int \frac{1}{1+x^2}\,dx = \arctan x + c$ (A-level Mathematics and the Further Mathematics calculus lessons).
- Integration by parts, by substitution and by partial fractions (A-level Mathematics).
- Limits: what $\lim_{x \to \infty} f(x)$ means, and the behaviour of $e^{-x}$, $\frac{1}{x}$ and $\ln x$ as $x \to \infty$ or $x \to 0^+$.
- Helpful but not essential: the lesson *Maclaurin series*, which supplies the series for $e^x$ used in one proof here.

# Why improper integrals matter
Ordinary definite integrals live on a finite interval $[a, b]$ and have an integrand that stays finite there. The area under $y = x^2$ from $0$ to $3$ is a bounded region, and $\int_0^3 x^2\,dx = 9$ is never in doubt. But many of the most important integrals in mathematics break one of those two conditions.

- In probability, the exponential distribution has density $\lambda e^{-\lambda x}$ for **all** $x \ge 0$. The statement "total probability is $1$" is the integral $\int_0^\infty \lambda e^{-\lambda x}\,dx = 1$, over an infinite range.
- In physics, the work done in moving a satellite from the Earth's surface to "infinity" against gravity is $\int_R^\infty \frac{GMm}{r^2}\,dr$. This is how escape velocity is calculated.
- In pure mathematics, the gamma function $\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}\,dx$ extends the factorial to non-integers, and the bell curve's constant comes from $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$.
- In computer science, comparing a sum with an integral, such as $\sum \frac{1}{n^2}$ with $\int_1^\infty \frac{1}{x^2}\,dx$, is the standard way to bound running times and to show that a series converges.

Integrals of this kind are called **improper**. The surprising fact at the heart of the topic is that an infinitely long region can have a **finite** area. The region under $y = \frac{1}{x^2}$ to the right of $x = 1$ stretches for ever, yet its area is exactly $1$. The region under $y = \frac{1}{x}$, which looks almost the same, has infinite area. Learning to tell these apart, and to prove which is which, is the skill this lesson builds.

**Where it is examined.** Improper integrals are compulsory core content for every board.
- **AQA 7367**: item E1, "evaluate improper integrals where either the integrand is undefined at a value in the range of integration or the range of integration extends to infinity", and item E9, which asks you to evaluate the limits of $x^k e^{-x}$ as $x \to \infty$ and of $x^k \ln x$ as $x \to 0$ for $k > 0$, "applied to improper integrals".
- **Edexcel 9FM0**: Core Pure topic 5 (Further calculus), item 5.1, with the same two kinds of improper integral.
- **OCR H245**: Pure Core section 4.08 (calculus), which includes improper integrals of both kinds.

Questions are usually 3 to 7 marks, sometimes standing alone and often tucked inside a longer question on integration by parts, partial fractions or volumes of revolution. The marks almost always include one for **showing the limiting process** properly, which is the part students lose most often.

Pause and predict: before reading on, guess whether $\int_1^\infty \frac{1}{\sqrt{x}}\,dx$ is finite. The curve $\frac{1}{\sqrt x}$ does fall towards $0$. Is that enough?

# What makes an integral improper
**The two ways an integral can be improper.** The definite integral $\int_a^b f(x)\,dx$ of A-level Mathematics needs a finite interval and an integrand that is defined and bounded on it. An integral is **improper** if:
1. **the range of integration is infinite**: one or both limits is $\pm\infty$, as in $\int_1^\infty \frac{1}{x^2}\,dx$ or $\int_{-\infty}^{\infty} \frac{1}{1+x^2}\,dx$; or
2. **the integrand is undefined at a value in the range of integration**, usually because it becomes infinite there, as in $\int_0^1 \frac{1}{\sqrt x}\,dx$ (trouble at the end point $0$) or $\int_{-1}^{2} \frac{1}{x^2}\,dx$ (trouble at $0$, inside the range).

A point where the integrand becomes infinite is called a **singularity** of the integrand. Some books call kind 1 "type I" and kind 2 "type II"; examiners use neither name, so describe the problem in words.

**The key idea: an improper integral is a limit.** You cannot substitute $\infty$ into an antiderivative, and you cannot evaluate $\frac{1}{\sqrt x}$ at $0$. So we never do. Instead we stop just short of the trouble, integrate over a perfectly ordinary interval, and then ask what happens as we move the stopping point towards the trouble.

**Definition (infinite range).** If $f$ is continuous on $[a, \infty)$,
$$\int_a^\infty f(x)\,dx = \lim_{t \to \infty} \int_a^t f(x)\,dx,$$
provided the limit exists and is finite. Similarly $\int_{-\infty}^b f(x)\,dx = \lim_{s \to -\infty}\int_s^b f(x)\,dx$.

**Definition (singularity at an end point).** If $f$ is continuous on $(a, b]$ but undefined at $a$,
$$\int_a^b f(x)\,dx = \lim_{t \to a^+} \int_t^b f(x)\,dx,$$
provided the limit exists and is finite. The notation $t \to a^+$ means $t$ approaches $a$ from above, staying inside the interval. A singularity at the upper end $b$ is handled with $t \to b^-$.

**Convergence and divergence.** If the limit exists and is a finite number, the improper integral **converges** (or "exists") and its value is that number. If the limit is infinite, or does not exist at all (for example because the integral oscillates), the integral **diverges** and has no value. "Diverges" is the right word; never write that the integral "equals infinity" as your final conclusion, although writing $\int_1^t \frac1x\,dx = \ln t \to \infty$ as part of the reasoning is perfectly correct.

**Why the definition is the natural one.** Think of the area under $y = \frac{1}{x^2}$ from $1$ to $t$. For each finite $t$ this is an honest bounded region, with area
$$\int_1^t \frac{1}{x^2}\,dx = \left[-\frac1x\right]_1^t = 1 - \frac1t.$$
As $t$ grows, the region grows, and its area creeps up towards $1$ without ever reaching it: $0.5$ at $t = 2$, $0.9$ at $t = 10$, $0.999$ at $t = 1000$. The only sensible meaning for "the area of the whole infinite region" is the number these areas approach, which is $1$. So $\int_1^\infty \frac{1}{x^2}\,dx = 1$. Compare $y = \frac1x$: the area from $1$ to $t$ is $\ln t$, which is $2.30$ at $t = 10$, $6.91$ at $t = 1000$, and passes every number eventually. Its limit is infinite, so $\int_1^\infty \frac1x\,dx$ diverges.

**A first look at the sign of the trouble.** Both kinds of improper integral are really the same idea: an unbounded region, either unbounded sideways (kind 1) or unbounded upwards (kind 2). In fact a substitution can turn one kind into the other. Put $x = \frac1u$ in $\int_1^\infty \frac{1}{x^2}\,dx$: then $dx = -\frac{1}{u^2}\,du$, $x = 1$ gives $u = 1$, $x \to \infty$ gives $u \to 0^+$, and
$$\int_1^\infty \frac{1}{x^2}\,dx = \int_1^0 u^2 \cdot \left(-\frac{1}{u^2}\right)du = \int_0^1 1\,du = 1.$$
Here the substitution turned an improper integral into a proper one. With $\frac{1}{x^{3/2}}$ instead, the same substitution gives $\int_0^1 u^{-1/2}\,du$, which is improper of the second kind. Infinite width and infinite height are two views of one phenomenon.

Pause and predict: is $\int_0^2 \frac{x^2 - 4}{x - 2}\,dx$ an improper integral? Look carefully at what happens at $x = 2$.

# Infinite ranges of integration
**Answer to the prediction.** The integrand is undefined at $x = 2$, but it is not unbounded there: for $x \ne 2$ it equals $x + 2$, so it approaches $4$. This is a **removable** discontinuity, and the integral is $\int_0^2 (x+2)\,dx = 6$. Strictly the integral is improper (the integrand is undefined at a value in the range), and taking the limit as $t \to 2^-$ gives $6$ at once. Exam questions almost always involve genuine infinite behaviour, but it is worth knowing that "undefined" and "infinite" are not quite the same.

**The method for an infinite limit.**
1. Replace $\infty$ by a letter, say $t$, and write the limit: $\int_a^\infty f(x)\,dx = \lim_{t\to\infty}\int_a^t f(x)\,dx$.
2. Integrate as normal and substitute the limits $a$ and $t$.
3. Take the limit as $t \to \infty$, saying which term tends to what and why (for example "$e^{-2t} \to 0$ as $t \to \infty$").
4. Conclude: "the integral converges and its value is ...", or "the limit is infinite, so the integral diverges".

**Example: an exponential.** For $k > 0$,
$$\int_0^\infty e^{-kx}\,dx = \lim_{t\to\infty}\left[-\frac{1}{k}e^{-kx}\right]_0^t = \lim_{t\to\infty}\left(\frac{1}{k} - \frac{1}{k}e^{-kt}\right) = \frac1k,$$
because $e^{-kt} \to 0$ as $t \to \infty$. With $k = 3$ the value is $\frac13$. Taking $k = \lambda$ and multiplying by $\lambda$ gives the total probability $1$ for the exponential distribution, as promised.

**Example: an inverse tangent.**
$$\int_1^\infty \frac{1}{1+x^2}\,dx = \lim_{t\to\infty}\left[\arctan x\right]_1^t = \lim_{t\to\infty}\left(\arctan t - \frac{\pi}{4}\right) = \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4},$$
because $\arctan t \to \frac{\pi}{2}$ as $t \to \infty$ (the graph of $\arctan$ has horizontal asymptote $y = \frac\pi2$). This is worth remembering: the region under the bell-shaped curve $\frac{1}{1+x^2}$ to the right of $x = 1$ has area exactly $\frac{\pi}{4}$.

**Example: partial fractions, where the logarithm hides the limit.** Consider $\int_1^\infty \frac{1}{x(x+1)}\,dx$. Partial fractions give $\frac{1}{x(x+1)} = \frac1x - \frac{1}{x+1}$. Each piece on its own diverges, because $\int_1^\infty \frac1x\,dx$ is infinite, so we must keep them **together**:
$$\int_1^t \left(\frac1x - \frac{1}{x+1}\right)dx = \Big[\ln x - \ln(x+1)\Big]_1^t = \ln\frac{t}{t+1} - \ln\frac12.$$
Now $\frac{t}{t+1} = \frac{1}{1 + 1/t} \to 1$ as $t \to \infty$, so $\ln\frac{t}{t+1} \to \ln 1 = 0$. The value is $-\ln\frac12 = \ln 2$. The crucial step was combining the logarithms into $\ln\frac{t}{t+1}$ **before** taking the limit. If you write "$\ln t - \ln(t+1) \to \infty - \infty$" you have learned nothing, because $\infty - \infty$ can be anything. Examiners specifically reward combining the logs.

**Both limits infinite.** For $\int_{-\infty}^{\infty} f(x)\,dx$ the definition is: split at any convenient point $c$ and require **both** halves to converge separately,
$$\int_{-\infty}^\infty f(x)\,dx = \int_{-\infty}^c f(x)\,dx + \int_c^\infty f(x)\,dx.$$
The two halves have independent letters, $s \to -\infty$ and $t \to \infty$. The choice of $c$ does not affect the answer (moving $c$ moves a finite amount of area from one half to the other). For $\frac{1}{1+x^2}$, splitting at $0$ gives $\frac\pi2 + \frac\pi2 = \pi$.

**The symmetric trap.** Why not just take $\lim_{t\to\infty}\int_{-t}^t f(x)\,dx$, one letter for both ends? Because it can give an answer when the integral really diverges. Take $f(x) = x$. For every $t$, $\int_{-t}^t x\,dx = 0$, since the function is odd. But $\int_0^\infty x\,dx$ is plainly infinite: the positive area to the right is infinite, and so is the negative area to the left. "Infinite minus infinite" has been made to look like $0$ by forcing the two halves to grow at the same rate. So $\int_{-\infty}^\infty x\,dx$ **diverges**, even though the symmetric limit is $0$. (The symmetric limit has a name, the Cauchy principal value, and is used at university, but it is not the value of the improper integral.)

**Completing the square for a quadratic denominator.** For $\int_{-\infty}^\infty \frac{1}{x^2 + 4x + 5}\,dx$, write $x^2 + 4x + 5 = (x+2)^2 + 1$, so the antiderivative is $\arctan(x+2)$. As $x \to \infty$ this tends to $\frac\pi2$; as $x \to -\infty$ it tends to $-\frac\pi2$. Both halves converge, and the total is $\pi$. That should not surprise you: the curve is just $\frac{1}{1+x^2}$ translated $2$ to the left, and translation does not change area.

The visual below lets you watch the area from $1$ to $x$ under $y = x^{-p}$ as the right-hand end moves off towards infinity. It is the picture behind every result in this section and the next.

::: viz plot x=1:30 y=0:6 | The curve $y = x^{-p}$ (first curve), the area $A$ under it from $1$ to $x$ (second curve, $A = \frac{x^{1-p} - 1}{1-p}$), and the level $\frac{1}{p-1}$ (third curve). Start at $p = 2$: $A$ rises and levels off at $1$. Now slide $p$ down towards $1$ and watch the level rise: at $p = 1.2$ the area still converges, to $5$, but slowly, so by $x = 30$ it has only reached about $2.5$. Below $p = 1$ the area keeps climbing for ever and the third curve drops out of view, because there is no finite level.
y = x^(-p)
A = (x^(1-p) - 1)/(1-p)
L = 1/(p-1)
param p = 2 [0.5, 2.5]
:::

Pause and predict: the second curve at $p = 2$ is $A = 1 - \frac1x$. What is the area under $y = \frac{1}{x^3}$ from $1$ to $\infty$? Use the third curve's formula.

# Integrands that become infinite
**Answer to the prediction.** With $p = 3$ the level is $\frac{1}{3-1} = \frac12$, and indeed $\int_1^\infty x^{-3}\,dx = \lim_{t\to\infty}\left[-\frac{1}{2x^2}\right]_1^t = \frac12$.

**Singularity at an end point.** Now the range is finite but the integrand shoots up. Take $\int_0^4 \frac{1}{\sqrt x}\,dx$. The integrand is undefined at $x = 0$ and $\frac{1}{\sqrt x} \to \infty$ as $x \to 0^+$, so the integral is improper. Following the definition,
$$\int_0^4 x^{-1/2}\,dx = \lim_{t\to 0^+}\left[2x^{1/2}\right]_t^4 = \lim_{t\to0^+}\left(4 - 2\sqrt t\right) = 4.$$
The region is infinitely tall, squeezed against the $y$-axis, but its area is $4$. The method is identical to the last section, with "$t \to 0^+$" replacing "$t \to \infty$":
1. Identify where the integrand is undefined, and say so.
2. Replace that end by $t$ and write the appropriate one-sided limit.
3. Integrate, substitute and take the limit, giving a reason.
4. Conclude convergence with the value, or divergence.

**A logarithm at the end point.** $\int_0^1 \ln x\,dx$ is improper because $\ln x \to -\infty$ as $x \to 0^+$. By parts, $\int \ln x\,dx = x\ln x - x$, so
$$\int_t^1 \ln x\,dx = \big[x \ln x - x\big]_t^1 = (0 - 1) - (t\ln t - t) = -1 - t\ln t + t.$$
As $t \to 0^+$, $t \to 0$; and $t \ln t \to 0$, a limit proved in the section after next. So the integral converges to $-1$. The answer is negative because $\ln x < 0$ on $(0, 1)$, so the region lies below the axis. Notice that the limit $t\ln t \to 0$ is genuinely needed: it is a contest between $t \to 0$ and $\ln t \to -\infty$, and you must quote who wins.

**Singularity inside the range: the most important trap.** Consider $\int_{-1}^{1} \frac{1}{x^2}\,dx$. A student who ignores the singularity at $0$ writes
$$\int_{-1}^1 x^{-2}\,dx = \left[-\frac1x\right]_{-1}^1 = -1 - 1 = -2.$$
This is **nonsense**. The integrand is positive everywhere it is defined, so its integral cannot be negative. What went wrong? The Fundamental Theorem of Calculus, $\int_a^b f = F(b) - F(a)$, requires $f$ to be continuous on the **whole** of $[a, b]$. Here $f$ blows up at $0$, and the antiderivative $-\frac1x$ jumps from $+\infty$ to $-\infty$ across $0$. The theorem simply does not apply.

The correct procedure is to **split at the singularity** and treat each part as an improper integral with its own limit:
$$\int_{-1}^1 \frac{1}{x^2}\,dx = \int_{-1}^0 \frac{1}{x^2}\,dx + \int_0^1 \frac{1}{x^2}\,dx.$$
The right-hand piece is $\lim_{t\to0^+}\left[-\frac1x\right]_t^1 = \lim_{t\to0^+}\left(\frac1t - 1\right)$, which is infinite. One divergent piece is enough: the whole integral diverges. (The left piece also diverges, by symmetry.)

**The rule.** Before integrating any definite integral, scan the range for values where the integrand is undefined: zeros of a denominator, $\ln$ of $0$, square roots of $0$ in a denominator, $\tan$ at $\frac\pi2$. If one lies inside the range, split there, and the integral converges only if **every** piece converges. This is the single most common way to lose all the marks on an improper integral question, because the wrong method produces a confident, wrong number.

**A singularity inside the range that is harmless.** Not every interior singularity causes divergence. Consider
$$\int_0^3 \frac{1}{(x-1)^{2/3}}\,dx,$$
where the integrand is unbounded at $x = 1$. Here $(x-1)^{2/3} = \left((x-1)^{1/3}\right)^2$ uses the real cube root, so the integrand is defined and positive on both sides of $1$. Split at $1$. The antiderivative is $3(x-1)^{1/3}$, which is continuous at $x = 1$ (the cube root of a small number is small). So
$$\int_0^1 = \lim_{t\to1^-}\Big[3(x-1)^{1/3}\Big]_0^t = 0 - 3(-1)^{1/3} = 3, \qquad \int_1^3 = \lim_{t\to1^+}\Big[3(x-1)^{1/3}\Big]_t^3 = 3\sqrt[3]{2} - 0,$$
and the integral converges to $3 + 3\sqrt[3]2 \approx 6.780$. The steps visual below walks through the method.

::: viz steps | Evaluate $\displaystyle\int_0^3 \frac{dx}{(x-1)^{2/3}}$. Before revealing each step, say what you would write next and why.
**Step 1. Find the trouble.** The denominator is $0$ at $x = 1$, which lies inside $[0, 3]$, and the integrand $\to \infty$ there. So the integral is improper and the Fundamental Theorem cannot be applied across $x = 1$.
--- step
**Step 2. Split at the singularity.** $\displaystyle\int_0^3 = \int_0^1 + \int_1^3$, and the whole converges only if both pieces converge.
--- step
**Step 3. Integrate.** $\displaystyle\int (x-1)^{-2/3}\,dx = 3(x-1)^{1/3} + c$, using the real cube root.
--- step
**Step 4. Left piece.** $\displaystyle\lim_{t\to1^-}\Big[3(x-1)^{1/3}\Big]_0^t = \lim_{t\to1^-} 3(t-1)^{1/3} - 3(-1)^{1/3} = 0 - (-3) = 3.$
--- step
**Step 5. Right piece.** $\displaystyle\lim_{t\to1^+}\Big[3(x-1)^{1/3}\Big]_t^3 = 3\sqrt[3]{2} - \lim_{t \to 1^+} 3(t-1)^{1/3} = 3\sqrt[3]{2}.$
--- step
**Step 6. Conclude.** Both pieces converge, so the integral converges and equals $3 + 3\sqrt[3]{2} \approx 6.780$. Here the naive calculation $\big[3(x-1)^{1/3}\big]_0^3$ happens to give the same number, because the antiderivative is continuous at $1$. You still must show the split and the limits: the marks are for the method, and with $(x-1)^{-2}$ the naive method gives a wrong answer.
:::

**Why the two interior examples behave differently.** Near $x = 0$, $\frac{1}{x^2}$ is like $x^{-p}$ with $p = 2$; near $x = 1$, $\frac{1}{(x-1)^{2/3}}$ is like a power with $p = \frac23$. Which powers give finite area near a singularity is exactly what the next section settles.

Pause and predict: does $\int_0^{\pi/2} \tan x\,dx$ converge? Its antiderivative is $-\ln\cos x$. What does $\cos x$ do as $x \to \frac{\pi}{2}^-$?

# The benchmark integrals of x to the power minus p
**Answer to the prediction.** $\int_0^t \tan x\,dx = -\ln\cos t$, and $\cos t \to 0^+$ as $t \to \frac\pi2^-$, so $-\ln\cos t \to +\infty$. The integral diverges.

Two families of integrals act as the yardsticks for everything else. Learn them, and learn the proof, because examiners like to ask for exactly this kind of argument with a specific value of $p$.

**Theorem 1 (infinite range).** $\displaystyle\int_1^\infty \frac{1}{x^p}\,dx$ converges if and only if $p > 1$, and then its value is $\frac{1}{p-1}$.

*Proof.* If $p \ne 1$,
$$\int_1^t x^{-p}\,dx = \left[\frac{x^{1-p}}{1-p}\right]_1^t = \frac{t^{1-p} - 1}{1 - p}.$$
If $p > 1$ the exponent $1 - p$ is negative, so $t^{1-p} = \frac{1}{t^{p-1}} \to 0$ as $t \to \infty$, and the integral tends to $\frac{-1}{1-p} = \frac{1}{p-1}$. If $p < 1$ the exponent is positive, so $t^{1-p} \to \infty$ and the integral diverges. If $p = 1$ the integral is $\ln t \to \infty$, which diverges. $\blacksquare$

**Theorem 2 (singularity at $0$).** $\displaystyle\int_0^1 \frac{1}{x^p}\,dx$ (for $p > 0$) converges if and only if $p < 1$, and then its value is $\frac{1}{1-p}$.

*Proof.* If $p \ne 1$,
$$\int_t^1 x^{-p}\,dx = \frac{1 - t^{1-p}}{1-p}.$$
If $p < 1$, then $1 - p > 0$ and $t^{1-p} \to 0$ as $t \to 0^+$, giving $\frac{1}{1-p}$. If $p > 1$, then $t^{1-p} = \frac{1}{t^{p-1}} \to \infty$, so the integral diverges. If $p = 1$, the integral is $-\ln t \to \infty$, which diverges. $\blacksquare$

**The pattern, said three ways.**
- *In words.* Out at infinity, a curve must fall **faster** than $\frac1x$ for the area to be finite. Near a singularity at $0$, it must rise **slower** than $\frac1x$. The curve $\frac1x$ is the borderline in both directions, and it fails both tests.
- *As a table.* $\frac{1}{x^2}$: finite area to the right of $1$, infinite area near $0$. $\frac{1}{\sqrt x}$: infinite area to the right of $1$, finite area near $0$. $\frac1x$: infinite in both places. No power $x^{-p}$ has finite area over the whole of $(0, \infty)$.
- *By symmetry.* The substitution $x = \frac1u$ turns $\int_1^\infty x^{-p}\,dx$ into $\int_0^1 u^{p-2}\,du = \int_0^1 u^{-(2-p)}\,du$. By Theorem 2 this converges when $2 - p < 1$, that is $p > 1$, which is Theorem 1 again. The two theorems are mirror images of each other under $x \mapsto \frac1x$.

**Answer to the opening question.** $\int_1^\infty \frac{1}{\sqrt x}\,dx$ has $p = \frac12 < 1$, so it diverges: $\int_1^t x^{-1/2}\,dx = 2\sqrt t - 2 \to \infty$. A curve falling to $0$ is **not** enough; it has to fall fast enough. This is the integral version of the fact that $\sum \frac{1}{\sqrt n}$ diverges even though its terms tend to $0$.

**Numerically.** Take $p = 2$: the areas from $1$ to $10$, $100$ and $1000$ are $0.9$, $0.99$, $0.999$. Take $p = 1$: they are $\ln 10 \approx 2.30$, $\ln 100 \approx 4.61$, $\ln 1000 \approx 6.91$. Each factor of $10$ in $t$ adds the same $2.30$ for ever: slow, but unbounded. Take $p = \frac12$: $2\sqrt t - 2$ gives $4.32$, $18$, $61.2$, obviously unbounded.

The second visual shows the second kind, the area squeezed against the $y$-axis.

::: viz plot x=0:1 y=0:6 | The curve $y = x^{-p}$ and the area $B$ under it from $x$ to $1$ (second curve, $B = \frac{1 - x^{1-p}}{1-p}$). Read $B$ as the left end $x$ slides towards $0$. Start at $p = 0.5$: as $x \to 0$, $B$ reaches the finite value $2$, the area of an infinitely tall region. Increase $p$ towards $1$ and the value $\frac{1}{1-p}$ at the left edge climbs; past $p = 1$ the area curve shoots off the top as $x \to 0$, because the area is infinite.
y = x^(-p)
B = (1 - x^(1-p))/(1-p)
param p = 0.5 [0.2, 1.6]
:::

**Using the benchmarks as a prediction.** Before you calculate, the benchmarks tell you what to expect. If the integrand behaves like $\frac{1}{x^p}$ at the troublesome end, the integral converges or diverges as that power would. For example, $\frac{3}{x^2 + 5}$ behaves like $\frac{3}{x^2}$ for large $x$ (the $5$ becomes irrelevant), so $\int_0^\infty \frac{3}{x^2+5}\,dx$ should converge; $\frac{x}{x^2+1}$ behaves like $\frac1x$, so $\int_0^\infty \frac{x}{x^2+1}\,dx$ should diverge, and indeed it is $\lim \frac12\ln(t^2+1) = \infty$. Exams want a calculation, not just a prediction, but a prediction catches errors: if your calculation gives a finite answer for an integral that behaves like $\frac1x$, check it.

::: viz numberline from=0 to=3 int=no | Here the variable $x$ stands for the power $p$. A is "$\int_1^\infty x^{-p}\,dx$ converges" ($p > 1$); B is "$\int_0^1 x^{-p}\,dx$ converges" ($p < 1$). Move the marker and find the one value of $p$ where neither converges, and notice that no value makes both true, which is why no power has finite area over all of $(0, \infty)$.
A: x > 1
B: x < 1
:::

Pause and predict: $\int_0^1 \frac{1}{x^p}\,dx$ with $p = \frac34$. Is it finite, and if so what is it?

# Limits that decide convergence
**Answer to the prediction.** $p = \frac34 < 1$, so it converges to $\frac{1}{1 - 3/4} = 4$.

Many exam integrals are found **by parts**, and the boundary terms contain products such as $t e^{-t}$ or $t^2 \ln t$, where one factor tends to $0$ and the other to infinity. AQA lists two such limits explicitly (item E9), and every board uses them.

**Result A.** For any constant $k > 0$, $x^k e^{-x} \to 0$ as $x \to \infty$. In words: **the exponential beats any power**.

*Proof.* From the series $e^x = 1 + x + \frac{x^2}{2!} + \cdots$, every term is positive when $x > 0$, so for any whole number $n$, $e^x > \frac{x^n}{n!}$. Choose a whole number $n > k$. Then for $x > 0$,
$$0 < x^k e^{-x} = \frac{x^k}{e^x} < \frac{x^k}{x^n / n!} = \frac{n!}{x^{n-k}}.$$
Since $n - k > 0$, the right-hand side tends to $0$ as $x \to \infty$, and $x^k e^{-x}$ is squeezed between $0$ and something tending to $0$. $\blacksquare$

The same argument shows $x^k e^{-ax} \to 0$ for any $a > 0$ (put $u = ax$). Numerically the power can win for a long time: $x^4 e^{-x}$ climbs to $4^4 e^{-4} \approx 4.69$ at $x = 4$ before the exponential takes over. At $x = 30$ it is about $7.6 \times 10^{-8}$.

::: viz plot x=0:20 y=0:5 | The curve $y = x^k e^{-x}$. Drag $k$ from $0$ to $4$. The peak moves right to $x = k$ and grows (height $k^k e^{-k}$, about $4.69$ when $k = 4$), so the power wins for a while, but for every $k$ the curve is eventually crushed back to $0$. That is Result A. When $k$ is a whole number, the total area under the curve turns out to be $k!$, as the stretch problem proves.
y = x^k*exp(-x)
param k = 1 [0, 4]
:::

**Result B.** For any constant $k > 0$, $x^k \ln x \to 0$ as $x \to 0^+$. In words: **near $0$ a power beats the logarithm**.

*Proof.* Substitute $x = e^{-u}$, so $u = -\ln x$, and $x \to 0^+$ corresponds to $u \to \infty$. Then
$$x^k \ln x = e^{-ku}\cdot(-u) = -\frac{1}{k}\,(ku)\,e^{-ku}.$$
Put $v = ku$, which also tends to $\infty$; by Result A with power $1$, $v e^{-v} \to 0$. So $x^k \ln x \to 0$. $\blacksquare$

The proof shows the two results are the same fact in disguise: the logarithm is the inverse of the exponential, so "$\ln$ grows slower than any power" is "$\exp$ grows faster than any power" read backwards. Numerically, at $x = 10^{-6}$, $x \ln x \approx -1.4 \times 10^{-5}$: tiny, though $\ln x \approx -13.8$ is not.

**Applying the limits: an integral by parts.** Find $\int_0^\infty x e^{-2x}\,dx$. By parts with $u = x$, $\frac{dv}{dx} = e^{-2x}$:
$$\int_0^t x e^{-2x}\,dx = \left[-\frac{x}{2}e^{-2x}\right]_0^t + \frac12\int_0^t e^{-2x}\,dx = -\frac t2 e^{-2t} - \frac14 e^{-2t} + \frac14.$$
As $t \to \infty$, $t e^{-2t} \to 0$ by Result A, and $e^{-2t} \to 0$, so the integral converges to $\frac14$. Mark schemes give a mark specifically for stating $te^{-2t} \to 0$ (often written "since exponentials dominate powers" or "by the standard limit").

**Applying the limits: a logarithm by parts.** $\int_0^1 x \ln x\,dx$ is improper because $\ln x$ is undefined at $0$ (the product $x \ln x$ itself tends to $0$, but the integrand as written is undefined there, and the boundary term needs Result B). By parts with $u = \ln x$, $\frac{dv}{dx} = x$:
$$\int_t^1 x\ln x\,dx = \left[\frac{x^2}{2}\ln x\right]_t^1 - \int_t^1 \frac{x}{2}\,dx = -\frac{t^2}{2}\ln t - \frac14 + \frac{t^2}{4}.$$
As $t \to 0^+$, $t^2\ln t \to 0$ by Result B, and $t^2 \to 0$, so the value is $-\frac14$.

**A general formula.** The same calculation for $\int_0^1 x^n \ln x\,dx$ gives $-\frac{1}{(n+1)^2}$ for $n > -1$; for example $\int_0^1 x^2\ln x\,dx = -\frac19$. Try deriving it: it is a superb check that you can run the method with a letter.

Pause and predict: what is $\lim_{x\to\infty} \frac{\ln x}{x}$? Use Result B with $x$ replaced by $\frac1x$.

# Substitution, symmetry and comparison
**Answer to the prediction.** Put $x = \frac1y$: $\frac{\ln x}{x} = y\ln\frac1y = -y\ln y \to 0$ as $y \to 0^+$. So $\frac{\ln x}{x} \to 0$: logarithms grow slower than $x$.

**Substitution with improper limits.** When you substitute in an improper integral, transform the limits, including the infinite one, and keep the limit notation in mind. For $\int_0^\infty x e^{-x^2}\,dx$, put $u = x^2$, $du = 2x\,dx$; $x = 0$ gives $u = 0$ and $x \to \infty$ gives $u \to \infty$. So
$$\int_0^\infty x e^{-x^2}\,dx = \frac12\int_0^\infty e^{-u}\,du = \frac12.$$
A substitution can also remove the improperness altogether, as $x = \frac1u$ did earlier. Another example: $\int_0^\infty \frac{1}{\sqrt x\,(1+x)}\,dx$ is improper at **both** ends. Put $x = u^2$ (with $u \ge 0$), $dx = 2u\,du$:
$$\int_0^\infty \frac{2u}{u(1+u^2)}\,du = 2\int_0^\infty \frac{1}{1+u^2}\,du = 2 \cdot \frac{\pi}{2} = \pi.$$
The singularity at $0$ has disappeared, and only the infinite range remains, which $\arctan$ handles. Strictly, an integral improper at both ends should be split at a point such as $1$ with both halves shown to converge; the substitution shows both converge at once, because the transformed integral converges.

**An inverse sine at the boundary.** $\int_0^2 \frac{1}{\sqrt{4 - x^2}}\,dx$ is improper at $x = 2$. The antiderivative is $\arcsin\frac x2$, so the value is $\lim_{t\to2^-}\arcsin\frac t2 = \arcsin 1 = \frac\pi2$. This is a quarter-turn: the integral is related to the length of a quarter of a circle of radius $2$ divided by the radius, which is why $\pi$ appears.

**Symmetry.** If $f$ is even and $\int_0^\infty f$ converges, then $\int_{-\infty}^\infty f = 2\int_0^\infty f$. If $f$ is odd, it is tempting to say $\int_{-\infty}^\infty f = 0$, but that is only true if $\int_0^\infty f$ converges. For $f(x) = \frac{x}{1+x^2}$, which is odd, $\int_0^\infty f$ diverges, so $\int_{-\infty}^\infty f$ diverges, not $0$. For $f(x) = \frac{x}{(1+x^2)^2}$, $\int_0^\infty f = \frac12$ converges, so here symmetry legitimately gives $\int_{-\infty}^\infty f = 0$.

**Comparison: when you cannot integrate.** Some integrands have no elementary antiderivative, such as $e^{-x^2}$, yet we want to know whether the improper integral converges. The **comparison test** (beyond the A-level specifications, but natural and used at university) says: if $0 \le f(x) \le g(x)$ for all $x \ge a$ and $\int_a^\infty g$ converges, then $\int_a^\infty f$ converges; and if $\int_a^\infty f$ diverges, so does $\int_a^\infty g$.

*Why it is true.* For non-negative $f$, the function $F(t) = \int_a^t f$ only increases as $t$ grows, and it is bounded above by $\int_a^\infty g$. An increasing function that is bounded above must tend to a finite limit; this is the completeness of the real numbers, assumed at A level and proved in a first analysis course.

*Example.* For $x \ge 1$, $x^2 \ge x$, so $e^{-x^2} \le e^{-x}$. Since $\int_1^\infty e^{-x}\,dx = e^{-1}$ converges, so does $\int_1^\infty e^{-x^2}\,dx$, and adding the proper integral over $[0, 1]$ shows $\int_0^\infty e^{-x^2}\,dx$ converges. Its value, $\frac{\sqrt\pi}{2} \approx 0.8862$, needs a clever trick with a double integral in polar coordinates, met at university.

**Oscillation: divergence without infinity.** $\int_0^\infty \cos x\,dx = \lim_{t\to\infty}\sin t$, and $\sin t$ keeps oscillating between $-1$ and $1$ without settling. The limit does not exist, so the integral diverges, even though nothing becomes infinite. This is a useful example when asked to explain the meaning of "diverges".

Pause and predict: $\int_2^\infty \frac{2}{x^2 - 1}\,dx$. Which benchmark does it resemble, and does partial fractions give a finite value?

# How improper integrals are examined
**Answer to the prediction.** It behaves like $\frac{2}{x^2}$, so it should converge. Partial fractions: $\frac{2}{x^2-1} = \frac{1}{x-1} - \frac{1}{x+1}$, so $\int_2^t = \ln\frac{t-1}{t+1} - \ln\frac13$, and $\frac{t-1}{t+1} \to 1$, giving $\ln 3 \approx 1.099$.

The question types and a method for each:

**1. "Evaluate" an integral with an infinite limit.** Replace $\infty$ by $t$, integrate, take the limit with a reason, state the value. A typical mark scheme: M1 integrates to the correct form; M1 substitutes limits and **considers the limit** as $t \to \infty$; A1 correct value with justification such as "$e^{-t} \to 0$". Writing "$\left[\ldots\right]_0^\infty$" and substituting $\infty$ often loses the method mark for the limit.

**2. "Evaluate" with a singularity at an end point.** Say where the integrand is undefined, replace that end by $t$, use a one-sided limit. Same three marks.

**3. "Show that the integral converges / diverges", or "explain why the integral is improper".** For "explain why improper", one sentence wins the mark: "the integrand is undefined at $x = 0$, which is in the range of integration" or "the upper limit is infinite". For convergence, show the limit exists and is finite; for divergence, show the integral of the part from the trouble tends to infinity (or does not exist), and say "so the integral diverges" or "does not exist".

**4. "Explain the error in this working".** A common AQA and OCR style: a student integrates straight through a singularity, as in the $\int_{-1}^1 \frac{1}{x^2}$ example. The marks are for identifying that the integrand is undefined (infinite) at a value inside the range, and that the integral must be split and the parts treated as limits; then for showing a part diverges.

**5. By parts with a standard limit.** Do the parts carefully, keep the boundary term, then quote the limit. AQA papers often phrase this "you may use without proof the result $\lim_{x\to\infty} x^k e^{-x} = 0$" or ask you to "use the standard result". Write the limit statement explicitly, for example "$t^2 e^{-t} \to 0$ as $t \to \infty$".

**6. Partial fractions with logarithms.** Combine the logarithms into a single logarithm of a quotient **before** taking the limit. The mark scheme typically has M1 for combining, M1 for dividing top and bottom by the highest power of $t$, and A1 for the limit.

**7. Inside a volume or probability question.** A volume of revolution with an infinite limit, or a mean value over an infinite range, is an improper integral in disguise. The same notation and limit statement are expected.

**Setting out: a model to copy.**
$$\int_1^\infty \frac{3}{x^4}\,dx = \lim_{t\to\infty}\int_1^t 3x^{-4}\,dx = \lim_{t\to\infty}\Big[-x^{-3}\Big]_1^t = \lim_{t\to\infty}\left(1 - \frac{1}{t^3}\right) = 1,$$
since $\frac{1}{t^3} \to 0$ as $t \to \infty$. Every element is there: the letter, the limit symbol, the evaluation, the reason and the value.

**Calculator checks.** A calculator cannot integrate to infinity, but you can check an answer by integrating to a large number. For $\int_0^\infty x e^{-2x}\,dx = 0.25$, integrating from $0$ to $20$ gives $0.25$ to many decimal places. This catches sign errors and slips; it is not a substitute for the working.

Pause and predict: an exam asks "explain why $\int_0^1 \frac{\ln x}{\sqrt x}\,dx$ is an improper integral". What is the one-sentence answer?

# Improper integrals beyond the specification
**Answer to the prediction.** "The integrand is undefined at $x = 0$ (since $\ln x$ and $\frac{1}{\sqrt x}$ are undefined there), and $x = 0$ is in the range of integration." Its value, by parts and Result B, is $-4$.

**Infinite length, finite area, and an infinite surface.** In the volumes of revolution lesson you meet Gabriel's horn, the solid made by rotating $y = \frac1x$, $x \ge 1$, about the $x$-axis. Its volume is $\pi\int_1^\infty \frac{1}{x^2}\,dx = \pi$, finite by Theorem 1, while its surface area is infinite. A horn you could fill with paint but never paint: a famous paradox that is entirely explained by the benchmark integrals.

**The integral test for series.** For a decreasing positive function $f$, the series $\sum_{n=1}^\infty f(n)$ and the integral $\int_1^\infty f(x)\,dx$ either both converge or both diverge. The reason is a picture: the terms $f(2), f(3), \ldots$ are areas of rectangles that fit under the curve, and $f(1), f(2), \ldots$ are rectangles that sit over it. So $\sum \frac{1}{n^2}$ converges (its sum is $\frac{\pi^2}{6}$) and the harmonic series $\sum \frac1n$ diverges, both from the benchmark integrals. In the analysis of algorithms this is how a sum such as $\sum_{k=1}^n \frac1k \approx \ln n$ is estimated, which gives the average cost of quicksort.

**The gamma function.** $\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}\,dx$ converges for $s > 0$: at infinity the exponential beats the power (Result A), and near $0$ the integrand behaves like $x^{s-1}$, which has finite area when $1 - s < 1$ (Theorem 2). Integration by parts gives $\Gamma(s+1) = s\,\Gamma(s)$, and with $\Gamma(1) = 1$ this makes $\Gamma(n+1) = n!$. The stretch problem asks you to prove that.

**Probability.** A continuous random variable on $[0, \infty)$ has $E(X) = \int_0^\infty x f(x)\,dx$, an improper integral. For the exponential distribution with rate $\lambda$, $E(X) = \frac1\lambda$, found exactly as in the $\int_0^\infty xe^{-2x}\,dx$ example (with $\lambda = 2$, multiply $\frac14$ by $2$ to get $\frac12$). Some distributions, such as the Cauchy distribution with density $\frac{1}{\pi(1+x^2)}$, have **no** mean, because $\int_0^\infty \frac{x}{1+x^2}\,dx$ diverges: a real-world consequence of the symmetric trap.

# Worked examples
::: example d1 | An infinite upper limit
Evaluate $\displaystyle\int_2^\infty \frac{3}{x^2}\,dx$, showing the limiting process.
--- solution
The upper limit is infinite, so the integral is improper. Replace it by $t$:
$$\int_2^\infty \frac{3}{x^2}\,dx = \lim_{t\to\infty}\int_2^t 3x^{-2}\,dx = \lim_{t\to\infty}\left[-\frac{3}{x}\right]_2^t = \lim_{t\to\infty}\left(\frac32 - \frac3t\right).$$
As $t \to \infty$, $\frac3t \to 0$, so the integral converges and
$$\int_2^\infty \frac{3}{x^2}\,dx = \frac32.$$
Check against Theorem 1: $p = 2 > 1$, so convergence was expected.
:::

::: example d2 | Parts and the standard limit for a logarithm
(a) Explain why $\displaystyle\int_0^1 x\ln x\,dx$ is an improper integral.

(b) Evaluate it, stating clearly any limit you use.
--- solution
(a) $\ln x$ is undefined at $x = 0$, and $x = 0$ lies in the range of integration, so the integrand is undefined at a value in the range.

(b) By parts with $u = \ln x$, $\frac{dv}{dx} = x$, so $\frac{du}{dx} = \frac1x$ and $v = \frac{x^2}{2}$:
$$\int_t^1 x\ln x\,dx = \left[\frac{x^2}{2}\ln x\right]_t^1 - \int_t^1 \frac{x}{2}\,dx = \left(0 - \frac{t^2}{2}\ln t\right) - \left[\frac{x^2}{4}\right]_t^1 = -\frac{t^2\ln t}{2} - \frac14 + \frac{t^2}{4}.$$
As $t \to 0^+$, $t^2\ln t \to 0$ (the standard limit $x^k\ln x \to 0$ with $k = 2$) and $t^2 \to 0$. So
$$\int_0^1 x\ln x\,dx = -\frac14.$$
The value is negative because $x\ln x < 0$ for $0 < x < 1$.
:::

::: example d2 | An exponential by parts over an infinite range
Show that $\displaystyle\int_0^\infty x e^{-2x}\,dx = \frac14$.
--- solution
By parts with $u = x$, $\frac{dv}{dx} = e^{-2x}$, so $\frac{du}{dx} = 1$ and $v = -\frac12 e^{-2x}$:
$$\int_0^t xe^{-2x}\,dx = \left[-\frac{x}{2}e^{-2x}\right]_0^t + \int_0^t \frac12 e^{-2x}\,dx = -\frac{t}{2}e^{-2t} + \left[-\frac14 e^{-2x}\right]_0^t = -\frac{t}{2}e^{-2t} - \frac14 e^{-2t} + \frac14.$$
As $t \to \infty$: $te^{-2t} \to 0$, because the exponential dominates any power (standard limit), and $e^{-2t} \to 0$. Therefore
$$\int_0^\infty xe^{-2x}\,dx = \lim_{t\to\infty}\left(\frac14 - \frac t2 e^{-2t} - \frac14 e^{-2t}\right) = \frac14. \qquad \text{(as required)}$$
:::

::: example d3 | Partial fractions with an infinite limit
Find the exact value of $\displaystyle\int_1^\infty \frac{1}{x(x+1)}\,dx$.
--- solution
Partial fractions: $\frac{1}{x(x+1)} = \frac{A}{x} + \frac{B}{x+1}$ gives $1 = A(x+1) + Bx$; $x = 0$ gives $A = 1$ and $x = -1$ gives $B = -1$.
$$\int_1^t \left(\frac1x - \frac1{x+1}\right)dx = \Big[\ln x - \ln(x+1)\Big]_1^t = \left[\ln\frac{x}{x+1}\right]_1^t = \ln\frac{t}{t+1} - \ln\frac12.$$
Divide top and bottom by $t$: $\frac{t}{t+1} = \frac{1}{1 + \frac1t} \to 1$ as $t \to \infty$, so $\ln\frac{t}{t+1} \to \ln 1 = 0$. Hence
$$\int_1^\infty \frac{1}{x(x+1)}\,dx = 0 - \ln\frac12 = \ln 2.$$
The logarithms had to be combined before the limit: separately, $\ln t$ and $\ln(t+1)$ both tend to infinity, and $\infty - \infty$ is not a number.
:::

::: example d3 | A singularity inside the range
A student writes $\displaystyle\int_{-1}^{2}\frac{1}{x^2}\,dx = \left[-\frac1x\right]_{-1}^{2} = -\frac12 - 1 = -\frac32$.

(a) Explain why the answer cannot be correct, and identify the error.

(b) Determine whether the integral converges.
--- solution
(a) The integrand $\frac{1}{x^2}$ is positive wherever it is defined, so the integral cannot be negative. The error: $\frac{1}{x^2}$ is undefined (it tends to infinity) at $x = 0$, which lies inside the range $[-1, 2]$, so the integral is improper and $\left[F(x)\right]_a^b$ cannot be applied across $x = 0$. The integral must be split at $x = 0$.

(b) $\displaystyle\int_{-1}^2 \frac{dx}{x^2} = \int_{-1}^0 \frac{dx}{x^2} + \int_0^2 \frac{dx}{x^2}$. For the second part,
$$\int_0^2 \frac{dx}{x^2} = \lim_{t\to0^+}\left[-\frac1x\right]_t^2 = \lim_{t\to0^+}\left(\frac1t - \frac12\right),$$
which is infinite, since $\frac1t \to \infty$. So that part diverges, and therefore the whole integral diverges: it has no value.
:::

::: stretch | Factorials from an improper integral
(a) Prove by induction that $\displaystyle\int_0^\infty x^n e^{-x}\,dx = n!$ for every integer $n \ge 0$.

(b) Hence, using the substitution $x = -\ln u$, show that $\displaystyle\int_0^1 (\ln u)^n\,du = (-1)^n\, n!$, and state the value of $\int_0^1 (\ln u)^2\,du$.
--- solution
(a) Let $I_n = \int_0^\infty x^n e^{-x}\,dx$.

*Base case.* $I_0 = \lim_{t\to\infty}\left[-e^{-x}\right]_0^t = \lim_{t\to\infty}(1 - e^{-t}) = 1 = 0!$.

*Inductive step.* Assume $I_k = k!$ for some $k \ge 0$. By parts with $u = x^{k+1}$, $\frac{dv}{dx} = e^{-x}$:
$$\int_0^t x^{k+1}e^{-x}\,dx = \Big[-x^{k+1}e^{-x}\Big]_0^t + (k+1)\int_0^t x^k e^{-x}\,dx = -t^{k+1}e^{-t} + (k+1)\int_0^t x^k e^{-x}\,dx.$$
As $t \to \infty$, $t^{k+1}e^{-t} \to 0$ by the standard limit, and the last integral tends to $I_k = k!$ by hypothesis. So $I_{k+1}$ converges and $I_{k+1} = (k+1)\,k! = (k+1)!$.

*Conclusion.* $I_0 = 0!$, and if the result holds for $n = k$ it holds for $n = k+1$; so by induction $I_n = n!$ for all integers $n \ge 0$.

(b) Put $x = -\ln u$, so $u = e^{-x}$ and $du = -e^{-x}\,dx$. When $u \to 0^+$, $x \to \infty$; when $u = 1$, $x = 0$. Also $\ln u = -x$. So
$$\int_0^1 (\ln u)^n\,du = \int_\infty^0 (-x)^n\,(-e^{-x})\,dx = (-1)^n\int_0^\infty x^n e^{-x}\,dx = (-1)^n\,n!.$$
With $n = 2$: $\int_0^1 (\ln u)^2\,du = 2$. (This integral is improper at $u = 0$, where $\ln u$ is undefined; the substitution has turned it into the infinite-range integral of part (a).) The function $I_n$ extended to non-integer $n$ is the gamma function, $\Gamma(n+1) = n!$.
:::

# Common mistakes
- **Substituting $\infty$ directly**, as in $\left[-\frac1x\right]_1^\infty = 0 - (-1)$. The answer may be right, but the method mark for the limiting process is lost. Always use a letter and $\lim$.
- **Integrating through a singularity.** $\int_{-1}^1 \frac{dx}{x^2} = -2$ is the classic: a positive integrand with a negative "integral". Scan the range for zeros of denominators and other undefined points before you integrate.
- **Splitting partial fractions into separately divergent logarithms** and writing $\infty - \infty$. Combine into $\ln$ of a single quotient first, then take the limit.
- **Using one letter for both ends** of $\int_{-\infty}^\infty$. Split at a point and use independent limits; otherwise $\int_{-\infty}^\infty x\,dx$ appears to be $0$.
- **Thinking "the integrand tends to $0$" means convergence.** $\frac{1}{\sqrt x} \to 0$ but $\int_1^\infty \frac{dx}{\sqrt x}$ diverges.
- **Getting the benchmark backwards.** At infinity you need $p > 1$; at $0$ you need $p < 1$. Check with $\frac{1}{x^2}$, whose area to the right of $1$ is $1$ and whose area near $0$ is infinite.
- **Not justifying a limit.** "$te^{-t} \to 0$" needs a reason: "exponentials dominate powers" or "standard result". Similarly "$t\ln t \to 0$ as $t\to0^+$".
- **Forgetting the sign of a region below the axis.** $\int_0^1 \ln x\,dx = -1$, not $1$.
- **Writing "the integral equals infinity" as the conclusion.** Say it diverges, or does not exist.

# Exam technique
- Begin every improper integral by saying what makes it improper, in a few words: "infinite upper limit" or "integrand undefined at $x = 0$".
- Write $\lim_{t\to\infty}$ or $\lim_{t\to a^+}$ explicitly, keep it on every line until you take the limit, and give a reason for each term that vanishes.
- For "show that ... $= \frac14$", every step must appear, including the boundary term from integration by parts and its limit.
- If you are told "you may use without proof" a standard limit, use it by name or by stating it; that is the mark.
- For an interior singularity, write the split explicitly, deal with each part, and remember that one divergent part makes the whole integral diverge.
- Predict convergence with the benchmarks before you calculate. A finite answer for something that behaves like $\frac1x$ at the bad end means an error.
- Check a finite answer numerically on your calculator by integrating to a large number, or from a tiny number, when time allows.

# Board notes
- **AQA 7367**: item E1 covers both kinds of improper integral. Item E9 names the limits $x^k e^{-x} \to 0$ as $x \to \infty$ and $x^k\ln x \to 0$ as $x \to 0$ for $k > 0$, "applied to improper integrals", so AQA questions often require exactly the parts-plus-limit method of Worked examples 2 and 3. AQA also likes "explain why this working is wrong" questions.
- **Edexcel 9FM0**: Core Pure topic 5, item 5.1, with both kinds. Standard limits are used but tend to be given as a hint in the question. Improper integrals often appear inside volume of revolution or mean value questions in Core Pure 2.
- **OCR H245**: Pure Core section 4.08 includes improper integrals of both kinds. OCR questions often ask you to determine whether an integral converges, giving a reason, and to evaluate it if it does.
- **Beyond all boards**: the comparison test, the integral test for series, the gamma function and the Cauchy principal value are university topics. They are included here to deepen understanding and for STEP or interview preparation, and are not required in A-level answers.
- **MEI (OCR B, H645)**, if you meet its materials: improper integrals are in its Core Pure too, with the same expectations.

# Connections
- **Integration by parts and partial fractions** (A-level Mathematics) supply most of the antiderivatives; this lesson adds the limiting step.
- **Volumes of revolution** (next lesson): a solid with an infinite extent, such as Gabriel's horn, has volume given by an improper integral.
- **Mean value of a function** and **arc length and surface area**: the same limit technique applies when the range is infinite or the integrand blows up.
- **Maclaurin series**: the proof that $x^k e^{-x} \to 0$ uses the series for $e^x$.
- **Further Statistics**: expectations and probabilities for continuous distributions on infinite ranges are improper integrals.
- **Proof by induction**: the stretch problem's factorial result is a model induction with integration by parts.
- **University**: the integral test, Laplace and Fourier transforms (improper integrals with a parameter), and the gamma function, all built on this lesson's definitions.

# Summary
- An integral is improper if its range is infinite or its integrand is undefined (usually infinite) at a value in the range.
- Define it as a limit of proper integrals: $\int_a^\infty f = \lim_{t\to\infty}\int_a^t f$ and, for trouble at $a$, $\int_a^b f = \lim_{t\to a^+}\int_t^b f$. It converges if the limit is finite, and otherwise diverges.
- Split at any interior singularity and at a point for $\int_{-\infty}^\infty$; the whole converges only if every part does, with independent limits.
- Benchmarks: $\int_1^\infty x^{-p}\,dx$ converges iff $p > 1$ (value $\frac{1}{p-1}$); $\int_0^1 x^{-p}\,dx$ converges iff $p < 1$ (value $\frac{1}{1-p}$). The curve $\frac1x$ fails both.
- Standard limits: $x^k e^{-x} \to 0$ as $x\to\infty$ and $x^k\ln x \to 0$ as $x\to 0^+$ for $k > 0$.
- With partial fractions, combine logarithms before taking the limit.
- Key values: $\int_0^\infty xe^{-2x}\,dx = \frac14$, $\int_0^1 x\ln x\,dx = -\frac14$, $\int_0^1 \ln x\,dx = -1$, $\int_1^\infty \frac{dx}{x(x+1)} = \ln 2$, $\int_{-\infty}^\infty \frac{dx}{1+x^2} = \pi$, $\int_0^\infty x^n e^{-x}\,dx = n!$.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, section E (Further calculus), items E1 and E9: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure topic 5 (Further calculus), item 5.1.
- OCR A Level Further Mathematics A (H245) specification, Pure Core section 4.08 (calculus).
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure "Improper integrals": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- MEI Further Maths videos (catalogue entry `mei-fm`), further calculus: https://mei.org.uk/resource/FM-Videos-AQA/
- STEP Support Programme (catalogue entry `step-support`), for harder integration problems in the style of the stretch problem: https://step.maths.org/
- Physics and Maths Tutor past papers (catalogue entry `pmt-alevel`), for board past-paper questions on improper integrals: https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: What are the two ways a definite integral can be improper?
A: The range of integration is infinite (a limit is $\pm\infty$), or the integrand is undefined (usually infinite) at a value in the range of integration.
Q: Define $\int_a^\infty f(x)\,dx$.
A: $\lim_{t\to\infty}\int_a^t f(x)\,dx$, provided this limit exists and is finite; then the integral converges to that value. Otherwise it diverges.
Q: For which $p$ does $\int_1^\infty x^{-p}\,dx$ converge, and to what?
A: For $p > 1$, to $\frac{1}{p-1}$. It diverges for $p \le 1$.
Q: For which $p > 0$ does $\int_0^1 x^{-p}\,dx$ converge, and to what?
A: For $p < 1$, to $\frac{1}{1-p}$. It diverges for $p \ge 1$.
Q: State the two standard limits (AQA item E9).
A: For $k > 0$: $x^k e^{-x} \to 0$ as $x \to \infty$, and $x^k \ln x \to 0$ as $x \to 0^+$.
Q: Why is $\int_{-1}^1 \frac{dx}{x^2} = -2$ wrong?
A: The integrand is infinite at $x = 0$, inside the range, so the Fundamental Theorem cannot be applied across it. Splitting at $0$ shows each part diverges, so the integral diverges.
Q: How must $\int_{-\infty}^\infty f(x)\,dx$ be defined?
A: Split at a point $c$: $\int_{-\infty}^c f + \int_c^\infty f$, with independent limits; it converges only if both parts converge.
Q: In $\int_1^\infty \left(\frac1x - \frac1{x+1}\right)dx$, what must you do before taking the limit?
A: Combine the logarithms into $\ln\frac{t}{t+1}$, which tends to $\ln 1 = 0$; separately both terms tend to infinity. The value is $\ln 2$.
Q: What is $\int_0^\infty x^n e^{-x}\,dx$ for a whole number $n$?
A: $n!$, proved by induction using integration by parts and $t^{n}e^{-t} \to 0$.
Q: Give an integral that diverges without anything becoming infinite.
A: $\int_0^\infty \cos x\,dx = \lim_{t\to\infty}\sin t$, which oscillates and has no limit.

# Questions
::: q mcq d1 id=imp-01 sec=1 kind=detail
Which AQA 7367 item lists the limits $x^k e^{-x} \to 0$ as $x \to \infty$ and $x^k \ln x \to 0$ as $x \to 0$, "applied to improper integrals"?
- [ ] E1
- [ ] E3
- [ ] E7
- [x] E9
--- explanation
E9 names these limits. E1 is evaluating improper integrals themselves, E3 is the mean value of a function and E7 is arc length and surface area.
:::

::: q mcq d1 id=imp-02 sec=2
Which of these integrals is **not** improper?
- [ ] $\int_0^1 \frac{1}{\sqrt x}\,dx$
- [ ] $\int_1^\infty e^{-x}\,dx$
- [x] $\int_1^2 \frac{1}{x}\,dx$
- [ ] $\int_0^{\pi/2}\tan x\,dx$
--- explanation
$\frac1x$ is continuous on $[1, 2]$ and the range is finite, so $\int_1^2 \frac1x\,dx = \ln 2$ is an ordinary integral. The first is undefined at $0$, the second has an infinite range, and $\tan x$ is undefined at $\frac\pi2$.
:::

::: q mcq d1 id=imp-03 sec=2 kind=detail
An improper integral **diverges** when:
- [ ] its value is negative
- [ ] its integrand tends to infinity somewhere
- [x] the limit defining it is infinite or does not exist
- [ ] its range of integration is infinite
--- explanation
Divergence is about the limit of the proper integrals. A negative value is fine ($\int_0^1 \ln x\,dx = -1$), an infinite integrand can still give finite area ($\int_0^1 x^{-1/2}\,dx = 2$), and an infinite range can still give finite area ($\int_1^\infty x^{-2}\,dx = 1$).
:::

::: q numeric d1 id=imp-04 sec=3 answer=0.33333 tol=0.0005
Evaluate $\displaystyle\int_0^\infty e^{-3x}\,dx$.
--- explanation
$\lim_{t\to\infty}\left[-\frac13 e^{-3x}\right]_0^t = \lim_{t\to\infty}\left(\frac13 - \frac13 e^{-3t}\right) = \frac13$, since $e^{-3t} \to 0$.
:::

::: q numeric d2 id=imp-05 sec=3 answer=0.78540 tol=0.0005
Evaluate $\displaystyle\int_1^\infty \frac{1}{1+x^2}\,dx$, giving your answer to 4 decimal places.
--- explanation
$\lim_{t\to\infty}(\arctan t - \arctan 1) = \frac\pi2 - \frac\pi4 = \frac\pi4 \approx 0.7854$.
:::

::: q mcq d2 id=imp-06 sec=3 kind=detail
Why does $\lim_{t\to\infty}\int_{-t}^t x\,dx = 0$ **not** show that $\int_{-\infty}^\infty x\,dx = 0$?
- [ ] Because $x$ is an even function
- [x] Because the definition needs independent limits at each end, and $\int_0^\infty x\,dx$ diverges
- [ ] Because the antiderivative $\frac{x^2}{2}$ is undefined at infinity
- [ ] It does show it: the integral converges to $0$
--- explanation
Forcing both ends to move together cancels $\infty$ against $\infty$. Split at $0$: $\int_0^t x\,dx = \frac{t^2}{2} \to \infty$, so the integral diverges. $x$ is odd, not even, and the symmetric limit (the Cauchy principal value) is not the value of the improper integral.
:::

::: q numeric d2 id=imp-07 sec=3 answer=3.14159 tol=0.001
Evaluate $\displaystyle\int_{-\infty}^\infty \frac{1}{x^2 + 4x + 5}\,dx$.
--- explanation
$x^2 + 4x + 5 = (x+2)^2 + 1$, antiderivative $\arctan(x+2)$. Upper half tends to $\frac\pi2$, lower to $-\frac\pi2$; both converge, total $\pi \approx 3.1416$.
:::

::: q numeric d1 id=imp-08 sec=4 answer=6 tol=0.001
Evaluate $\displaystyle\int_0^9 \frac{1}{\sqrt x}\,dx$.
--- explanation
$\lim_{t\to0^+}\left[2\sqrt x\right]_t^9 = 6 - \lim 2\sqrt t = 6$.
:::

::: q mcq d2 id=imp-09 sec=4 kind=detail
In the lesson's steps visual, $\int_0^3 (x-1)^{-2/3}\,dx$ converges. What is its exact value?
- [ ] $3\sqrt[3]{2} - 3$
- [x] $3 + 3\sqrt[3]{2}$
- [ ] $3\sqrt[3]2$
- [ ] It diverges because the integrand is infinite at $x = 1$
--- explanation
The left piece is $0 - 3(-1)^{1/3} = 3$ and the right piece is $3\sqrt[3]2$, total about $6.780$. $3\sqrt[3]2 - 3$ comes from using $(-1)^{1/3} = 1$; an infinite integrand does not force divergence when the power is less than $1$.
:::

::: q written d2 id=imp-10 sec=4 marks=5
(a) Explain why $\displaystyle\int_{-2}^{1}\frac{1}{x^3}\,dx$ is an improper integral.

(b) A student writes $\displaystyle\int_{-2}^1 x^{-3}\,dx = \left[-\frac{1}{2x^2}\right]_{-2}^1 = -\frac12 + \frac18 = -\frac38$. Explain why this is not valid and determine whether the integral converges.
--- markscheme
- B1 The integrand is undefined (infinite) at $x = 0$, which lies in the range $[-2, 1]$.
- B1 The antiderivative cannot be applied across $x = 0$; the integral must be split at $x = 0$.
- M1 Writes one part as a limit, e.g. $\int_0^1 x^{-3}\,dx = \lim_{t\to0^+}\left[-\frac{1}{2x^2}\right]_t^1$.
- A1 Obtains $\lim_{t\to0^+}\left(\frac{1}{2t^2} - \frac12\right)$, which is infinite.
- A1 Concludes the integral diverges (has no value).
--- model
(a) $\frac{1}{x^3}$ is undefined at $x = 0$, and $0$ is in the range of integration, so the integral is improper.

(b) The Fundamental Theorem requires the integrand to be continuous on the whole range; here it is infinite at $x = 0$, so the integral must be split as $\int_{-2}^0 + \int_0^1$. Now $\int_0^1 x^{-3}\,dx = \lim_{t\to0^+}\left[-\frac{1}{2x^2}\right]_t^1 = \lim_{t\to0^+}\left(\frac{1}{2t^2} - \frac12\right)$, which is infinite. One part diverges, so the integral diverges.
--- explanation
The two parts are $-\infty$ and $+\infty$ in a sense, but you may not cancel them: each must converge separately.
:::

::: q numeric d1 id=imp-11 sec=5 answer=2 tol=0.001
Evaluate $\displaystyle\int_1^\infty x^{-3/2}\,dx$.
--- explanation
$p = \frac32 > 1$, value $\frac{1}{p-1} = 2$. Directly: $\lim\left[-2x^{-1/2}\right]_1^t = 2 - \frac{2}{\sqrt t} \to 2$.
:::

::: q numeric d2 id=imp-12 sec=5 answer=6 tol=0.001
Evaluate $\displaystyle\int_0^8 x^{-1/3}\,dx$.
--- explanation
$\lim_{t\to0^+}\left[\frac32 x^{2/3}\right]_t^8 = \frac32 \times 4 = 6$, since $8^{2/3} = 4$ and $t^{2/3} \to 0$.
:::

::: q mcq d1 id=imp-13 sec=5 kind=detail
For which value of $p$ do **both** $\int_1^\infty x^{-p}\,dx$ and $\int_0^1 x^{-p}\,dx$ diverge?
- [ ] $p = 0$
- [ ] $p = \frac12$
- [x] $p = 1$
- [ ] $p = 2$
--- explanation
At $p = 1$ both are logarithms: $\ln t \to \infty$ and $-\ln t \to \infty$. $p = \frac12$ diverges only at infinity; $p = 2$ diverges only near $0$; at $p = 0$ the integrand is $1$, so $\int_0^1$ is proper and only the infinite range diverges.
:::

::: q mcq d2 id=imp-14 sec=5
Using the benchmark integrals, which of these **converges**?
- [ ] $\int_1^\infty \frac{x}{x^2+1}\,dx$
- [x] $\int_1^\infty \frac{5}{x^2+3}\,dx$
- [ ] $\int_1^\infty \frac{1}{\sqrt{x+1}}\,dx$
- [ ] $\int_0^1 \frac{1}{x^2}\,dx$
--- explanation
$\frac{5}{x^2+3}$ behaves like $\frac{5}{x^2}$ ($p = 2 > 1$) for large $x$, and indeed it is at most $\frac{5}{x^2}$. $\frac{x}{x^2+1}$ behaves like $\frac1x$ and gives $\frac12\ln(t^2+1) \to \infty$. $\frac{1}{\sqrt{x+1}}$ behaves like $p = \frac12$. $\int_0^1 x^{-2}$ has $p = 2 \ge 1$ near $0$.
:::

::: q mcq d1 id=imp-15 sec=6 kind=detail
What is $\lim_{x\to0^+} x^3 \ln x$?
- [x] $0$
- [ ] $-\infty$
- [ ] $1$
- [ ] It does not exist
--- explanation
Standard limit with $k = 3$: near $0$ any positive power beats the logarithm. $-\infty$ would be the limit of $\ln x$ alone.
:::

::: q numeric d2 id=imp-16 sec=6 kind=detail answer=0.25 tol=0.0001
In Worked example 3, what is the value of $\displaystyle\int_0^\infty x e^{-2x}\,dx$?
--- explanation
By parts, $-\frac t2 e^{-2t} - \frac14 e^{-2t} + \frac14 \to \frac14$ as $t \to \infty$.
:::

::: q numeric d2 id=imp-17 sec=6 answer=-0.11111 tol=0.0005
Evaluate $\displaystyle\int_0^1 x^2\ln x\,dx$.
--- explanation
By parts with $u = \ln x$, $v = \frac{x^3}{3}$: $\int_t^1 = -\frac{t^3}{3}\ln t - \frac19 + \frac{t^3}{9} \to -\frac19$, using $t^3\ln t \to 0$.
:::

::: q written d3 id=imp-18 sec=6 marks=6
(a) Show that $\displaystyle\int_1^t \frac{\ln x}{x^2}\,dx = 1 - \frac{1 + \ln t}{t}$.

(b) Hence evaluate $\displaystyle\int_1^\infty \frac{\ln x}{x^2}\,dx$, justifying any limit you use.
--- markscheme
- M1 Integration by parts with $u = \ln x$, $\frac{dv}{dx} = x^{-2}$, so $v = -x^{-1}$.
- A1 $\left[-\frac{\ln x}{x}\right]_1^t + \int_1^t \frac{1}{x^2}\,dx$.
- A1 $= -\frac{\ln t}{t} + 1 - \frac1t = 1 - \frac{1+\ln t}{t}$ (given answer, convincingly).
- M1 Writes the improper integral as $\lim_{t\to\infty}$ of the result.
- B1 States $\frac{\ln t}{t} \to 0$ as $t \to \infty$ (with reason, e.g. put $t = \frac1y$ and use $y\ln y \to 0$, or "powers dominate logarithms") and $\frac1t \to 0$.
- A1 Value $1$.
--- model
(a) $u = \ln x$, $\frac{du}{dx} = \frac1x$, $\frac{dv}{dx} = x^{-2}$, $v = -\frac1x$. Then $\int_1^t \frac{\ln x}{x^2}\,dx = \left[-\frac{\ln x}{x}\right]_1^t + \int_1^t \frac{1}{x^2}\,dx = -\frac{\ln t}{t} + 0 + \left[-\frac1x\right]_1^t = -\frac{\ln t}{t} - \frac1t + 1 = 1 - \frac{1 + \ln t}{t}$.

(b) $\int_1^\infty \frac{\ln x}{x^2}\,dx = \lim_{t\to\infty}\left(1 - \frac1t - \frac{\ln t}{t}\right)$. As $t\to\infty$, $\frac1t \to 0$, and with $t = \frac1y$, $\frac{\ln t}{t} = -y\ln y \to 0$ as $y \to 0^+$ by the standard limit. So the integral converges to $1$.
--- explanation
A numerical check: integrating from $1$ to $1000$ gives about $0.992$, approaching $1$ slowly because of the $\frac{\ln t}{t}$ term.
:::

::: q numeric d2 id=imp-19 sec=7 answer=0.5 tol=0.0001
Use the substitution $u = x^2$ to evaluate $\displaystyle\int_0^\infty x e^{-x^2}\,dx$.
--- explanation
$du = 2x\,dx$, limits $0$ to $\infty$: $\frac12\int_0^\infty e^{-u}\,du = \frac12$.
:::

::: q numeric d3 id=imp-20 sec=7 answer=3.14159 tol=0.001
Use the substitution $x = u^2$ to evaluate $\displaystyle\int_0^\infty \frac{1}{\sqrt x\,(1+x)}\,dx$.
--- explanation
$dx = 2u\,du$ turns it into $2\int_0^\infty \frac{du}{1+u^2} = 2\cdot\frac\pi2 = \pi$.
:::

::: q mcq d2 id=imp-21 sec=7 kind=detail
Which statement about $\int_0^\infty \cos x\,dx$ is correct?
- [ ] It converges to $0$
- [ ] It converges to $1$
- [x] It diverges, because $\sin t$ has no limit as $t \to \infty$
- [ ] It diverges, because $\cos x$ becomes infinite
--- explanation
$\int_0^t \cos x\,dx = \sin t$, which oscillates between $-1$ and $1$, so the limit does not exist. Nothing becomes infinite; the divergence is by oscillation.
:::

::: q numeric d2 id=imp-22 sec=8 answer=1.09861 tol=0.0005
Evaluate $\displaystyle\int_2^\infty \frac{2}{x^2 - 1}\,dx$, giving your answer to 4 decimal places.
--- explanation
$\frac{2}{x^2-1} = \frac{1}{x-1} - \frac{1}{x+1}$, so $\int_2^t = \ln\frac{t-1}{t+1} - \ln\frac13$. Since $\frac{t-1}{t+1} \to 1$, the value is $\ln 3 \approx 1.0986$.
:::

::: q written d3 id=imp-23 sec=8 marks=5
Find the exact value of $\displaystyle\int_0^\infty \frac{4}{(2x+1)^3}\,dx$, showing your limiting process clearly.
--- markscheme
- B1 Notes the upper limit is infinite and writes $\lim_{t\to\infty}\int_0^t$.
- M1 Integrates to the form $k(2x+1)^{-2}$.
- A1 $-(2x+1)^{-2}$.
- M1 Substitutes limits: $1 - \frac{1}{(2t+1)^2}$, and considers $t \to \infty$.
- A1 Value $1$, with $\frac{1}{(2t+1)^2} \to 0$ stated.
--- model
$\int_0^\infty \frac{4}{(2x+1)^3}\,dx = \lim_{t\to\infty}\int_0^t 4(2x+1)^{-3}\,dx = \lim_{t\to\infty}\Big[-(2x+1)^{-2}\Big]_0^t = \lim_{t\to\infty}\left(1 - \frac{1}{(2t+1)^2}\right) = 1$, since $\frac{1}{(2t+1)^2} \to 0$ as $t \to \infty$.
--- explanation
Differentiating $-(2x+1)^{-2}$ gives $2\cdot 2(2x+1)^{-3} = 4(2x+1)^{-3}$, which checks the antiderivative.
:::

::: q mcq d2 id=imp-24 sec=8
An exam asks you to "explain why $\int_0^1 \frac{\ln x}{\sqrt x}\,dx$ is improper". Which answer earns the mark?
- [ ] Because $\ln 1 = 0$
- [ ] Because the integral is negative
- [x] Because the integrand is undefined at $x = 0$, which is in the range of integration
- [ ] Because the antiderivative contains a logarithm
--- explanation
The reason must name the point where the integrand is undefined and say it is in the range. $\ln 1 = 0$ is harmless, a negative value says nothing about improperness, and many proper integrals have logarithmic antiderivatives. Its value is $-4$.
:::

::: q mcq d2 id=imp-25 sec=9 kind=detail
Rotating $y = \frac1x$, $x \ge 1$, about the $x$-axis gives Gabriel's horn. Which is true?
- [x] Its volume is $\pi$ and its surface area is infinite
- [ ] Its volume and surface area are both infinite
- [ ] Its volume is infinite but its surface area is finite
- [ ] Its volume is $\pi^2$
--- explanation
Volume $= \pi\int_1^\infty x^{-2}\,dx = \pi$ by the benchmark with $p = 2$. The surface area is at least $2\pi\int_1^\infty \frac1x\,dx$, which diverges.
:::

::: q numeric d3 id=imp-26 sec=9 answer=6 tol=0.001
Using the stretch problem's result, evaluate $\displaystyle\int_0^\infty x^3 e^{-x}\,dx$.
--- explanation
$\int_0^\infty x^n e^{-x}\,dx = n!$, so with $n = 3$ the value is $3! = 6$.
:::
