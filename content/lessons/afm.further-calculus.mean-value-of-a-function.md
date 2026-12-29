---
id: afm.further-calculus.mean-value-of-a-function
title: Mean value of a function
version: 1
updated: 2026-12-29
minutes: 100
---
# Objectives
- Explain what the mean value of a function over an interval means, and why it is the natural extension of the mean of a list of numbers.
- Derive the formula $\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx$ from the mean of equally spaced samples, and interpret it as the height of the rectangle with the same width and the same signed area as the region under the curve.
- State and prove the mean value theorem for integrals: a continuous function actually takes its mean value somewhere in the interval, and find that point.
- Use the properties of the mean value: adding a constant, scaling, reflecting, odd and periodic functions, and combining means over adjacent intervals.
- Find mean values using every integration technique in the course, including parts, substitution, partial fractions and inverse trigonometric integrals, and give exact answers.
- Solve "find $k$" problems where the mean value is given, and check which solutions are admissible.
- Apply mean values in context, choosing the right variable to average with respect to, and know where the root mean square fits in.

# Prerequisites
- Definite integration of polynomials, exponentials, $\frac1x$ and trigonometric functions, and the interpretation of $\int_a^b f(x)\,dx$ as signed area (A-level Mathematics).
- Integration by parts and by substitution, and the double angle formulae for $\sin^2 x$ and $\cos^2 x$ (A-level Mathematics).
- The standard integral $\int \frac{1}{a^2+x^2}\,dx = \frac1a\arctan\frac xa + c$ is used in a few examples; it is proved in the lesson *Integration with partial fractions and inverse trig*.
- Helpful but not essential: the lesson *Improper integrals*, for the one example whose integrand is unbounded.

# Why the mean value of a function matters
You already know how to find the mean of a list of numbers: add them up and divide by how many there are. But many quantities are not lists. The temperature in a room changes continuously through the day. The speed of a car changes continuously during a journey. The voltage from a wall socket swings smoothly up and down fifty times a second. If someone asks for the **average** temperature over the day, or the **average** speed over the journey, they are asking for the mean of a function, not of a list.

The answer turns out to be one of the most useful formulas in applied mathematics:
$$\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx.$$
It says: find the total (the integral, which plays the role of "adding up") and divide by the length of the interval (which plays the role of "how many"). This lesson builds the formula from scratch, proves the facts that make it trustworthy, and trains you to use it under exam conditions.

Here is where the idea appears beyond the exam room.
- **Physics.** Average velocity over a time interval is $\frac{1}{T}\int_0^T v\,dt$, which equals total displacement divided by time. The rating "230 volts" on UK mains electricity is not the mean voltage (that is zero) but a **root mean square**, a mean value of the square of the voltage.
- **Probability.** A continuous uniform random variable on $[a, b]$ has expected value of $g(X)$ equal to exactly the mean value of $g$ over $[a, b]$. This is how Monte Carlo methods estimate integrals: average $g$ at random points and multiply by $b - a$.
- **Engineering and computing.** The average load on a server over an hour, the average power drawn by a circuit, and the average error of a numerical approximation are all mean values of functions.
- **Pure mathematics.** The mean value theorem for integrals is the integral cousin of the mean value theorem of differential calculus, and both underpin the proofs of the Fundamental Theorem of Calculus at university.

**Where it is examined.** The mean value of a function is compulsory core content for all three boards.
- **AQA 7367**: compulsory content section E (Further calculus), item E3, "Understand and evaluate the mean value of a function."
- **Edexcel 9FM0**: Core Pure, topic 5 (Further calculus), with the same wording; in the Pearson textbooks it sits in Core Pure 2, chapter 3, "Methods in calculus".
- **OCR H245**: Pure Core, section 4.08 (Calculus).

Questions are usually short, 2 to 6 marks, but they are rarely just "integrate and divide". Typically the integral needs a technique from elsewhere in the course (parts, substitution, partial fractions, an inverse trigonometric result), or the mean value is given and you must find an unknown limit, or the question asks you to deduce the mean value of a related function such as $3f(x) - 2$ without integrating again. Each of these has a method in this lesson.

Pause and predict: what do you think the mean value of $\sin x$ over $[0, \pi]$ is? The function rises from $0$ to $1$ and falls back to $0$. Is the mean more or less than $\frac12$?

# From the mean of a list to the mean of a function
**Answer to the prediction.** The mean is $\frac{2}{\pi} \approx 0.637$, which is **more** than $\frac12$. The sine curve is "fat": it spends a lot of its time near the top. We will prove this in the next section; first we need the formula.

**Sampling a function.** Suppose we want the mean of $f(x) = x^2$ over $[0, 3]$. A natural first attempt is to sample the function at a few points and average the samples. Split $[0, 3]$ into $n$ equal strips of width $h = \frac{3}{n}$ and take one sample in each strip, say at its midpoint.

With $n = 3$ the strips are $[0,1]$, $[1,2]$, $[2,3]$, the midpoints are $0.5, 1.5, 2.5$, and the samples are $0.25, 2.25, 6.25$. Their mean is $\frac{8.75}{3} \approx 2.917$.

With $n = 6$ the midpoints are $0.25, 0.75, \dots, 2.75$, and the mean of their squares is $2.979$ to three decimal places. With $n = 30$ it is $2.9992$. The sample means are settling down towards $3$. What is that limit, and how do we find it without sampling?

**The key algebraic step.** Write $x_1, x_2, \dots, x_n$ for the sample points. The mean of the samples is
$$\frac{1}{n}\sum_{i=1}^n f(x_i).$$
Now use the fact that the strip width is $h = \frac{b-a}{n}$, so $\frac1n = \frac{h}{b-a}$. Substituting,
$$\frac{1}{n}\sum_{i=1}^n f(x_i) = \frac{1}{b-a}\sum_{i=1}^n f(x_i)\,h.$$
The sum on the right is a **Riemann sum**: each term $f(x_i)\,h$ is the area of a thin rectangle of height $f(x_i)$ and width $h$. As $n \to \infty$, $h \to 0$, and A-level Mathematics tells you that the sum of these rectangles tends to the definite integral:
$$\sum_{i=1}^n f(x_i)\,h \;\longrightarrow\; \int_a^b f(x)\,dx.$$
So the sample mean tends to
$$\frac{1}{b-a}\int_a^b f(x)\,dx.$$

**Definition.** The **mean value** of a function $f$ over the interval $[a, b]$, where $a < b$, is
$$\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx.$$
You will also see it written $\langle f \rangle$, or simply "the mean value of $f(x)$ for $a \le x \le b$". The formula needs $f$ to be integrable on $[a, b]$; in this course that means continuous, or at worst with finitely many jumps, or (with care) an improper integral that converges.

For $x^2$ on $[0, 3]$: $\bar f = \frac13\int_0^3 x^2\,dx = \frac13 \cdot 9 = 3$. That is the limit the samples were approaching.

**Why the factor is $\frac{1}{b-a}$.** In the mean of a list you divide by the **number** of values. A continuous interval does not have a number of values (it has infinitely many), but it has a **length**, and the length plays exactly the same role. The integral is a "continuous sum" in which each value $f(x)$ is weighted by a tiny width $dx$, so the total weight is $\int_a^b 1\,dx = b - a$. Dividing the weighted total by the total weight gives a weighted average. If you forget the factor you have found the total, not the mean; if you use $\frac{1}{a-b}$ you get the right size with the wrong sign.

The steps visual walks through the derivation once more with the numbers. Try to say each line before you reveal it.

::: viz steps | Build the mean value formula from samples of $f(x) = x^2$ on $[0, 3]$. Before each step, predict the next line, then check.
**Step 1. Sample.** Split $[0, 3]$ into $n$ strips of width $h = \frac{3}{n}$ and sample $f$ at one point $x_i$ in each. With $n = 3$ and midpoints, the samples are $0.25$, $2.25$, $6.25$, with mean $2.917$.
--- step
**Step 2. Average the samples.** The sample mean is $\displaystyle \frac{1}{n}\sum_{i=1}^n f(x_i)$.
--- step
**Step 3. Trade $\frac1n$ for the strip width.** Since $h = \frac{b-a}{n}$, we have $\frac1n = \frac{h}{b-a}$, so the mean is $\displaystyle \frac{1}{b-a}\sum_{i=1}^n f(x_i)\,h$.
--- step
**Step 4. Recognise a Riemann sum.** Each $f(x_i)\,h$ is the area of a thin rectangle, so the sum approximates the area under the curve. With $n = 6$ the mean is $2.979$; with $n = 30$ it is $2.9992$.
--- step
**Step 5. Let $n \to \infty$.** The sum tends to $\int_a^b f(x)\,dx$, so the mean tends to $\displaystyle \bar f = \frac{1}{b-a}\int_a^b f(x)\,dx = \frac13\int_0^3 x^2\,dx = \frac13\cdot 9 = 3.$
:::

**A second way to see it: the mean of a list is a special case.** Suppose $f$ is a step function that takes the value $y_1$ on $[0, 1)$, $y_2$ on $[1, 2)$, and so on up to $y_n$ on $[n-1, n]$. Then
$$\frac{1}{n - 0}\int_0^n f(x)\,dx = \frac{1}{n}\left(y_1 \cdot 1 + y_2 \cdot 1 + \dots + y_n \cdot 1\right) = \frac{y_1 + y_2 + \dots + y_n}{n},$$
which is the ordinary mean of the list. If the steps had different widths $w_i$, the formula would give $\frac{\sum y_i w_i}{\sum w_i}$, a **weighted** mean, with each value weighted by how long the function holds it. The mean value of a function is therefore a weighted mean in which every value of $x$ gets equal weight per unit length. Keep that phrase in mind: it explains the trap in the applications section, where the choice of variable changes the weights.

**Signs.** The integral is a **signed** area, so a function that is negative on part of the interval contributes negatively to its mean. The mean value of $\sin x$ over $[0, 2\pi]$ is $\frac{1}{2\pi}\left[-\cos x\right]_0^{2\pi} = 0$: the positive hump and the negative hump cancel exactly. That is the correct mean value, not a mistake to fix. If a question wants something like an average size, it will ask for the mean of $|f|$ or a root mean square instead.

Pause and predict: the mean value of $x^2$ over $[0, 3]$ is $3$. At which value of $x$ in $[0, 3]$ does the function $x^2$ actually equal $3$? Is it the midpoint of the interval?

# The geometric picture and the mean value theorem for integrals
**Answer to the prediction.** $x^2 = 3$ at $x = \sqrt3 \approx 1.732$, not at the midpoint $1.5$. There is no reason for a function to hit its mean at the midpoint; only linear functions always do.

**The rectangle of equal area.** Multiply the definition by $b - a$:
$$\bar f\,(b - a) = \int_a^b f(x)\,dx.$$
The left side is the area of a rectangle of width $b - a$ and height $\bar f$. The right side is the (signed) area under the curve. So:

> The mean value is the height of the rectangle on $[a, b]$ that has the same area as the region under the curve.

Picture the region under $y = x^2$ from $0$ to $3$ as water in a tank with a curved bottom edge on top. If the water could slosh flat, it would settle at a level of height $3$ across the whole width. Where the curve is above the level, area is "removed"; where it is below, area is "filled in"; the two exactly balance. The visual below shows this for the family $y = x^p$.

::: viz plot x=0:4 y=0:16 | The curve $y = x^p$ and its mean level $M = \frac{b^p}{p+1}$ over $[0, b]$, drawn only above $[0, b]$. Drag $b$ and watch the level rise. Now set $p = 1$: the level is exactly half the end height and the line crosses the curve at the midpoint $\frac b2$. Increase $p$ to $3$ or $4$: the curve hugs the axis for longer, so the level drops to a smaller fraction $\frac{1}{p+1}$ of the end height and the crossing point moves to the right of the midpoint.
y = x^p
M = b^p/(p+1) + 0*sqrt(x*(b-x))
param b = 3 [0.5, 4]
param p = 2 [0.5, 4]
:::

**Mean value of $\sin x$ over $[0, \pi]$.** Now we can settle the opening prediction.
$$\bar f = \frac{1}{\pi - 0}\int_0^\pi \sin x\,dx = \frac{1}{\pi}\Big[-\cos x\Big]_0^\pi = \frac{1}{\pi}\big(1 - (-1)\big) = \frac{2}{\pi} \approx 0.6366.$$
The area under one arch of sine is $2$, spread across a width of $\pi \approx 3.14$, so the level is about $0.64$, comfortably above $\frac12$. The arch is closer in shape to a rectangle than to a triangle (a triangle of height $1$ would have mean $\frac12$).

**Bounds on the mean value.** If $m \le f(x) \le M$ for every $x$ in $[a, b]$, then integrating the inequalities over $[a, b]$ gives
$$m(b - a) \le \int_a^b f(x)\,dx \le M(b - a), \qquad\text{so}\qquad m \le \bar f \le M.$$
The mean value always lies between the least and greatest values of the function. This is the first thing to check on any answer: a mean of $x^2$ over $[0, 3]$ must be between $0$ and $9$, and a mean of $\sin x$ over $[0, \pi]$ must be between $0$ and $1$.

**The mean value theorem for integrals.** Bounds say the mean is in the right range. A stronger fact is true: a continuous function actually **takes** its mean value somewhere.

**Theorem.** If $f$ is continuous on $[a, b]$, there is a number $c$ with $a \le c \le b$ such that
$$f(c) = \bar f = \frac{1}{b-a}\int_a^b f(x)\,dx.$$

**Proof.** A continuous function on a closed interval attains a least value $m$, at some point $x_m$, and a greatest value $M$, at some point $x_M$. (This is the extreme value theorem; its proof needs the completeness of the real numbers and is beyond the course, but the fact is used throughout A level.) By the bounds just proved, $m \le \bar f \le M$, that is, $f(x_m) \le \bar f \le f(x_M)$. Now $f$ is continuous on the closed interval between $x_m$ and $x_M$, so by the **intermediate value theorem** it takes every value between $f(x_m)$ and $f(x_M)$ somewhere between those two points. In particular it takes the value $\bar f$ at some $c$, which lies in $[a, b]$. $\blacksquare$

**Why continuity matters.** Take the step function $g(x) = 0$ for $0 \le x < 1$ and $g(x) = 2$ for $1 \le x \le 2$. Its mean over $[0, 2]$ is $\frac12(0 + 2) = 1$, but $g$ never equals $1$. The theorem fails because $g$ jumps over the value $1$. In exam questions the functions are continuous, but you should be able to state the condition and give this counterexample.

**Finding $c$.** To find where $f$ equals its mean, solve $f(c) = \bar f$ and keep only the solutions in $[a, b]$.
- For $x^2$ on $[0, 3]$: $c^2 = 3$, so $c = \sqrt3$ (rejecting $-\sqrt3$, which is outside the interval).
- For $\sin x$ on $[0, \pi]$: $\sin c = \frac2\pi$, so $c = \arcsin\frac{2}{\pi} \approx 0.6901$ or $c = \pi - 0.6901 \approx 2.4515$. Both lie in $[0, \pi]$, so there are two such points, symmetric about $\frac\pi2$. The theorem promises at least one, not exactly one.

**Connection with the mean value theorem of differential calculus.** Let $F(x) = \int_a^x f(t)\,dt$. Then $F'(x) = f(x)$ by the Fundamental Theorem, and the mean value of $f$ is
$$\frac{F(b) - F(a)}{b - a},$$
which is the gradient of the chord of $F$ from $a$ to $b$. The mean value theorem of differentiation says some tangent to $F$ is parallel to this chord: $F'(c) = \frac{F(b)-F(a)}{b-a}$ for some $c$. Since $F'(c) = f(c)$, this is exactly the integral theorem again. So:

> The mean value of $f$ over $[a, b]$ is the average gradient of its antiderivative over $[a, b]$.

That is the third way of looking at the same number: an average height of $f$, a rectangle of equal area, and an average rate of change of $F$. When you meet average velocity below, notice that it is all three at once: the mean height of the velocity graph, and the gradient of the chord on the displacement graph.

Pause and predict: the mean value of $f$ over $[1, 4]$ is $5$. Without any more information, what is the mean value of $f(x) + 2$ over $[1, 4]$? And of $3f(x)$?

# Properties of the mean value
**Answer to the prediction.** $7$ and $15$. Shifting a function up by $2$ shifts its mean up by $2$; tripling a function triples its mean. Here is why, and what else follows.

All of these properties come straight from the corresponding properties of the integral. In each, $\bar f$ means the mean of $f$ over $[a, b]$ and $L = b - a$.

**Linearity.** For constants $p$ and $q$ and functions $f$ and $g$,
$$\overline{pf + qg} = \frac{1}{L}\int_a^b \big(pf(x) + qg(x)\big)\,dx = p\cdot\frac1L\int_a^b f(x)\,dx + q\cdot\frac1L\int_a^b g(x)\,dx = p\bar f + q\bar g.$$
Special cases worth knowing by heart:
- the mean of a constant $k$ is $k$ (because $\frac1L\int_a^b k\,dx = \frac{kL}{L} = k$);
- the mean of $f(x) + k$ is $\bar f + k$;
- the mean of $kf(x)$ is $k\bar f$;
- the mean of $-f(x)$ is $-\bar f$.

So if the mean of $f$ over an interval is $5$, the mean of $3f(x) - 2$ over the same interval is $3 \cdot 5 - 2 = 13$. Examiners like this because it tests understanding rather than integration: you must **not** integrate again. Be careful, though: the mean of a **product** is not the product of the means, and the mean of $f^2$ is not $(\bar f)^2$. For $x$ on $[0, 3]$ the mean is $\frac32$, so $(\bar f)^2 = \frac94$, but the mean of $x^2$ is $3$.

**The mean of a square is at least the square of the mean.** In fact, for any $f$,
$$\overline{f^2} - (\bar f)^2 = \overline{(f - \bar f)^2} \ge 0,$$
because expanding $(f - \bar f)^2 = f^2 - 2\bar f f + (\bar f)^2$ and using linearity gives $\overline{f^2} - 2(\bar f)^2 + (\bar f)^2$. This is the same identity as "variance equals mean of squares minus square of mean" in statistics, and it is why a root mean square is never smaller than the absolute value of the mean.

**Reflection: changing $x$ to $a + b - x$.** The function $g(x) = f(a + b - x)$ is the reflection of $f$ in the line $x = \frac{a+b}{2}$, the midpoint of the interval. It has the same mean as $f$ over $[a, b]$: substitute $u = a + b - x$, so $du = -dx$, $x = a$ gives $u = b$ and $x = b$ gives $u = a$, and
$$\int_a^b f(a + b - x)\,dx = \int_b^a f(u)\,(-du) = \int_a^b f(u)\,du.$$
Reflecting the region does not change its area.

**Odd and even functions on a symmetric interval.** If $f$ is odd ($f(-x) = -f(x)$) then $\int_{-a}^a f(x)\,dx = 0$, so the mean of an odd function over $[-a, a]$ is $0$. If $f$ is even, its mean over $[-a, a]$ equals its mean over $[0, a]$, because the region on the left is a mirror image of the region on the right and the width doubles along with the area.

**Periodic functions.** If $f$ has period $T$, the integral over any interval of length $T$ is the same, so the mean over one full period does not depend on where the period starts, and the mean over $n$ full periods equals the mean over one. Two results you should be able to produce instantly:
$$\text{mean of } \sin^2 x \text{ over a period} = \frac12, \qquad \text{mean of } \cos^2 x \text{ over a period} = \frac12.$$
Proof: $\sin^2 x = \frac12 - \frac12\cos 2x$, and $\cos 2x$ has mean $0$ over any whole number of its periods, so the mean is $\frac12$. Or, more elegantly: $\sin^2 x$ and $\cos^2 x$ have the same mean over a period (one is the other shifted by $\frac\pi2$), and their sum is $1$, so each mean is $\frac12$.

The same is true for $\sin^2(kx)$ and $\cos^2(kx)$ over a period $\frac{\pi}{k}$: the frequency changes how quickly the function oscillates, not the balance between its peaks and troughs. Over an interval that is **not** a whole number of periods the mean is not exactly $\frac12$, but it gets closer as the interval grows. For $\sin^2(kx)$ over $[0, t]$,
$$\frac1t\int_0^t \sin^2(kx)\,dx = \frac1t\left[\frac x2 - \frac{\sin 2kx}{4k}\right]_0^t = \frac12 - \frac{\sin 2kt}{4kt},$$
and the correction term is at most $\frac{1}{4kt}$ in size, which tends to $0$. The visual lets you watch this happen.

::: viz plot x=0:20 y=-0.2:1.2 | The curve $y = \sin^2(kx)$ and its running mean $m$ over $[0, x]$, which is $\frac12 - \frac{\sin(2kx)}{4kx}$. Watch $m$ wobble and then settle on $\frac12$. Now increase $k$: the oscillations get faster and the running mean settles sooner, but always on $\frac12$. The running mean equals $\frac12$ exactly wherever $\sin(2kx) = 0$, that is, at every multiple of half a period.
y = sin(k*x)^2
m = 1/2 - sin(2*k*x)/(4*k*x)
param k = 1 [0.2, 3]
:::

**Combining means over adjacent intervals.** Suppose $a < b < c$, the mean of $f$ over $[a, b]$ is $\mu_1$ and the mean over $[b, c]$ is $\mu_2$. The integrals add, so
$$\int_a^c f = \int_a^b f + \int_b^c f = \mu_1(b - a) + \mu_2(c - b),$$
and the mean over $[a, c]$ is
$$\frac{\mu_1(b-a) + \mu_2(c-b)}{c - a}.$$
This is a **weighted** mean of $\mu_1$ and $\mu_2$, weighted by the lengths of the intervals, not the simple average $\frac{\mu_1+\mu_2}{2}$. If a car averages $60$ km/h for $1$ hour and then $30$ km/h for $3$ hours, its average over the $4$ hours is $\frac{60 + 90}{4} = 37.5$ km/h, not $45$. This is the most common way the mean value appears disguised in a "real life" question.

**Transformations of the variable.** What about $f(2x)$? If the mean of $f$ over $[0, 2]$ is $\mu$, then the mean of $g(x) = f(2x)$ over $[0, 1]$ is also $\mu$: substitute $u = 2x$, so
$$\frac{1}{1}\int_0^1 f(2x)\,dx = \frac12\int_0^2 f(u)\,du = \mu.$$
Compressing the graph horizontally by a factor $2$ halves both the area and the width, so the height of the equal-area rectangle is unchanged. In general, the mean of $f(kx)$ over $\left[\frac ak, \frac bk\right]$ equals the mean of $f$ over $[a, b]$ for $k > 0$. Stretches parallel to the $x$-axis do not change mean values; stretches parallel to the $y$-axis scale them.

Pause and predict: to find the mean value of $\frac{1}{x(x+2)}$ over $[1, 3]$, which integration technique will you need? What do you expect the answer to look like, a fraction, a logarithm or a multiple of $\pi$?

# Computing mean values with every technique
**Answer to the prediction.** Partial fractions, and the answer is a logarithm: $\frac{1}{x(x+2)} = \frac{1}{2}\left(\frac1x - \frac{1}{x+2}\right)$, so the integral is $\frac12\ln\frac{x}{x+2}$ and the mean is $\frac14\ln\frac95 \approx 0.147$. The worked examples below carry out this calculation in full.

The formula for the mean value is trivial; the integral inside it is where the marks are. Mean value questions are the examiners' favourite way to make you use an integration technique from elsewhere in the specification, so here is a tour, with each technique shown on a mean value.

**Polynomials and powers.** Mean of $\sqrt x$ over $[0, 4]$:
$$\frac{1}{4}\int_0^4 x^{1/2}\,dx = \frac14\left[\frac23 x^{3/2}\right]_0^4 = \frac14 \cdot \frac23 \cdot 8 = \frac43.$$
Sanity check: $\sqrt x$ runs from $0$ to $2$, and the curve is concave (it bulges upwards), so the mean should be above the halfway value $1$. It is.

**Exponentials and the meaning of $\frac{1}{b-a}$ for a long interval.** Mean of $e^{-x}$ over $[0, t]$:
$$\frac1t\int_0^t e^{-x}\,dx = \frac{1 - e^{-t}}{t}.$$
At $t = 1$ this is $1 - e^{-1} \approx 0.632$; at $t = 10$ it is about $0.1$. As $t \to \infty$ the total area tends to $1$ but the width grows without limit, so the mean tends to $0$. A function can have a finite improper integral and still have mean value $0$ "over the whole positive axis"; that phrase only makes sense as a limit, and exam questions always give a finite interval.

**Trigonometric identities.** Mean of $\cos^2 x$ over $\left[0, \frac\pi4\right]$, which is **not** a full period, so the shortcut $\frac12$ does not apply:
$$\frac{4}{\pi}\int_0^{\pi/4}\frac{1 + \cos 2x}{2}\,dx = \frac4\pi\left[\frac x2 + \frac{\sin 2x}{4}\right]_0^{\pi/4} = \frac4\pi\left(\frac\pi8 + \frac14\right) = \frac12 + \frac1\pi \approx 0.818.$$
Sanity check: on $\left[0, \frac\pi4\right]$, $\cos^2 x$ falls from $1$ to $\frac12$, so the mean must lie between $\frac12$ and $1$.

**Integration by parts.** Mean of $\ln x$ over $[1, e]$: $\int \ln x\,dx = x\ln x - x$, so
$$\frac{1}{e - 1}\Big[x\ln x - x\Big]_1^e = \frac{1}{e-1}\big((e - e) - (0 - 1)\big) = \frac{1}{e-1} \approx 0.582.$$

**Substitution.** Mean of $x\sqrt{1 + x^2}$ over $[0, 2]$: with $u = 1 + x^2$, $du = 2x\,dx$,
$$\int_0^2 x\sqrt{1+x^2}\,dx = \frac12\int_1^5 u^{1/2}\,du = \frac13\left[u^{3/2}\right]_1^5 = \frac{5\sqrt5 - 1}{3},$$
so the mean is $\frac{5\sqrt5 - 1}{6} \approx 1.697$. When you substitute in a definite integral, change the limits; it saves a step and avoids the classic error of substituting the old limits into the new variable.

**Inverse trigonometric integrals.** Mean of $\frac{1}{4 + x^2}$ over $[0, 2]$: using $\int\frac{1}{a^2 + x^2}\,dx = \frac1a\arctan\frac xa$ with $a = 2$,
$$\frac12\int_0^2\frac{dx}{4+x^2} = \frac12\cdot\frac12\Big[\arctan\frac x2\Big]_0^2 = \frac14\cdot\frac\pi4 = \frac{\pi}{16} \approx 0.196.$$
Similarly the mean of $\frac{1}{\sqrt{1 - x^2}}$ over $\left[0, \frac12\right]$ is $2\left[\arcsin x\right]_0^{1/2} = 2 \cdot \frac\pi6 = \frac\pi3$.

**An improper integral.** Mean of $\frac{1}{\sqrt x}$ over $(0, 4]$. The integrand is unbounded at $0$, so the integral is improper, but it converges:
$$\int_0^4 x^{-1/2}\,dx = \lim_{t\to0^+}\left[2\sqrt x\right]_t^4 = 4,$$
and the mean is $\frac44 = 1$. A function can be infinite at one end and still have a perfectly good finite mean. (The mean value theorem still holds here in the sense that $\frac{1}{\sqrt x} = 1$ at $x = 1$, but the theorem as stated needs continuity on the closed interval, which fails at $0$.)

**The method, every time.**
1. Write the formula with the correct factor: $\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx$.
2. Choose the technique from the form of the integrand: a product suggests parts; a function and its derivative suggest substitution; a factorised denominator suggests partial fractions; $a^2 + x^2$ or $\sqrt{a^2 - x^2}$ suggests an inverse trigonometric result; $\sin^2$ or $\cos^2$ suggests a double angle formula.
3. Evaluate the integral exactly, then multiply by $\frac{1}{b-a}$. Simplify, keeping $\pi$, $e$, logarithms and surds exact unless a decimal is requested.
4. Check that the answer lies between the least and greatest values of $f$ on the interval.

Pause and predict: a ball is dropped from rest and falls for $T$ seconds, reaching speed $V$. Its speed is $v = gt$. What is its average speed over the time of the fall? Now a harder question: what is its average speed averaged over the **distance** fallen?

# Applications and the choice of variable
**Answer to the prediction.** Averaged over time, $\frac1T\int_0^T gt\,dt = \frac{gT}{2} = \frac V2$. Averaged over distance, the answer is $\frac{2V}{3}$, which is different. This section explains why, and why the difference matters.

**Average velocity is a mean value.** If a particle moves along a line with velocity $v(t)$, its displacement between times $0$ and $T$ is $\int_0^T v(t)\,dt$, so the mean value of $v$ over $[0, T]$ is
$$\bar v = \frac{1}{T}\int_0^T v(t)\,dt = \frac{\text{displacement}}{\text{time taken}},$$
which is exactly the familiar definition of average velocity. For example, with $v = 3t^2$ m/s over $[0, 2]$, the displacement is $\left[t^3\right]_0^2 = 8$ m and the mean velocity is $4$ m/s. Notice that this is **not** the average of the start and end velocities, $\frac{0 + 12}{2} = 6$ m/s. The shortcut "average of the ends" works only when $v$ is linear in $t$, that is, under constant acceleration, which is why the formula $s = \frac{(u + v)t}{2}$ belongs to the constant acceleration equations and nowhere else.

**Which variable are you averaging over?** Return to the falling ball. The definition says the mean value of $f$ is a weighted mean in which every value of the **variable of integration** gets equal weight per unit length. Averaging over time gives every second equal weight. Averaging over distance gives every metre equal weight. The ball moves slowly at the start and quickly at the end, so it covers most of its metres while it is fast. A distance average therefore weights the high speeds more heavily and comes out larger.

Here is the calculation. Under gravity from rest, $v^2 = 2gs$, so as a function of distance fallen $v = \sqrt{2gs}$. If the total drop is $H$ (so $V = \sqrt{2gH}$),
$$\frac{1}{H}\int_0^H \sqrt{2g}\,s^{1/2}\,ds = \frac{\sqrt{2g}}{H}\cdot\frac23 H^{3/2} = \frac23\sqrt{2gH} = \frac23 V.$$
Same ball, same fall, two different "average speeds": $\frac12 V$ over time and $\frac23 V$ over distance. Neither is wrong; they answer different questions. In an exam, the variable is fixed by the question ("the mean value of $v$ for $0 \le t \le 5$"), and you must integrate with respect to that variable. If a question gives $v$ as a function of $t$ and asks for the mean over a range of **distances**, you must change variable before you integrate.

**The expected value of a uniform random variable.** If $X$ is uniformly distributed on $[a, b]$, its probability density is $\frac{1}{b-a}$ on that interval, so for any function $g$,
$$E\big(g(X)\big) = \int_a^b g(x)\cdot\frac{1}{b-a}\,dx = \bar g.$$
The mean value of $g$ over $[a, b]$ **is** the expected value of $g$ at a random point chosen uniformly from $[a, b]$. This is the idea behind Monte Carlo integration: to estimate $\int_a^b g$, average $g$ at many random points and multiply by $b - a$.

**Do not confuse the mean value of a density with the mean of the distribution.** For a random variable with density $f$ on $[0, 1]$, the **mean of the distribution** is $E(X) = \int_0^1 x f(x)\,dx$, whereas the **mean value of the function $f$** is $\int_0^1 f(x)\,dx = 1$ (for any density on $[0,1]$). With $f(x) = 2x$, $E(X) = \int_0^1 2x^2\,dx = \frac23$, while the mean value of $f$ over $[0,1]$ is $1$. They are different numbers answering different questions.

**Root mean square.** For an alternating current $I = I_0\sin(\omega t)$, the mean value over a period is $0$, which tells you nothing useful about how much heating the current does. The power dissipated in a resistor is proportional to $I^2$, so the useful average is the mean of $I^2$. Its square root is called the **root mean square**:
$$I_{\text{rms}} = \sqrt{\overline{I^2}} = \sqrt{I_0^2\cdot\overline{\sin^2(\omega t)}} = \sqrt{\frac{I_0^2}{2}} = \frac{I_0}{\sqrt2}.$$
UK mains is quoted as $230$ V rms, so the peak voltage is $230\sqrt2 \approx 325$ V. Root mean square is not named in the further mathematics specifications, but it is a mean value calculation of exactly the kind examined, and it appears in A-level Physics. Treat it as a standard application.

Pause and predict: an exam question says "the mean value of $f(x) = 6x - x^2$ over $[0, k]$ is $5$; find $k$". How many values of $k$ do you expect? Could one of them be unacceptable?

# How the mean value is examined
**Answer to the prediction.** The equation turns into a quadratic in $k$, so expect two roots, here $k = \frac{9 \pm \sqrt{21}}{2}$. Both are positive, so both are admissible unless the question imposes another condition, such as $f(x) \ge 0$ on the interval. Always test each root against every condition in the question.

The question types, and a method for each:

**Type 1: evaluate a mean value directly.** "Find the exact mean value of $f(x) = \dots$ over the interval $\dots$." Method: write $\frac{1}{b-a}\int_a^b f(x)\,dx$ explicitly, integrate with the right technique, simplify exactly. The first mark (M1) is very often for the correct formula with the correct factor. Write it down even if it feels obvious.

**Type 2: deduce a related mean value.** "Given that the mean value of $f$ over $[a, b]$ is $\mu$, find the mean value of $2f(x) + 3$" (or of $-f(x)$, or of $f(a + b - x)$). Method: use linearity or symmetry and say which property you are using. If the question says "hence" or "deduce", integrating again will usually earn no marks even if correct.

**Type 3: find an unknown limit.** "The mean value of $f$ over $[0, k]$ is $\mu$. Find $k$." Method: write $\frac1k\int_0^k f(x)\,dx = \mu$, integrate to get an equation in $k$, solve it, then check each root against the conditions ($k > 0$, $k$ in a stated range, $f$ non-negative on the interval, and so on). The visual below shows why there are often two roots: the mean over $[0, k]$ rises and then falls as $k$ grows.

::: viz plot x=0:10 y=-2:10 | The mean value $M(k) = 3k - \frac{k^2}{3}$ of $f(x) = 6x - x^2$ over $[0, k]$, plotted against the right-hand end $k$ (the horizontal axis here is $k$), together with the target level $c$. Start at $c = 5$: the line meets the curve twice, at $k \approx 2.21$ and $k \approx 6.79$, so there are two answers. Raise $c$ above $6.75$ and the solutions disappear: no interval $[0, k]$ has a mean value that large. The largest possible mean, $6.75$, occurs at $k = 4.5$.
M = 3*x - x^2/3
y = c
param c = 5 [-1, 8]
:::

**Type 4: mean value in context.** Average velocity, average temperature, average concentration of a drug in the bloodstream over a dosing interval. Method: identify the function, the variable and the interval from the words; integrate with respect to the stated variable; give units; interpret. Be ready to explain why the mean is not the average of the end values.

**Type 5: the point where the mean is attained.** "Find the value of $x$ in the interval at which $f(x)$ equals its mean value." Method: compute $\bar f$, solve $f(c) = \bar f$, and keep only solutions in $[a, b]$, giving all of them.

**Setting out.** Mark schemes reward:
- the formula with $\frac{1}{b-a}$ written explicitly;
- correct integration (M1 for the method, A1 for the result);
- correct use of limits;
- an exact final answer in the form requested, often "in the form $a + b\ln c$" or "a multiple of $\pi$".
Do not round mid-calculation. If the question asks for a decimal, give it to the accuracy requested and keep the exact form in your working.

**Checking.** Before you move on, check that the mean lies between the least and greatest values of the function on the interval. This catches a missing factor $\frac{1}{b-a}$, a sign error, or the wrong limits, all in a few seconds.

# The mean value beyond the specification
These ideas go beyond the specification, but they show where the mean value leads and give you something to say at interview.

**Mean values of convex functions.** If $f$ is convex on $[a, b]$ (it curves upwards, $f'' \ge 0$), then
$$f\left(\frac{a+b}{2}\right) \le \bar f \le \frac{f(a) + f(b)}{2}.$$
This is the **Hermite-Hadamard inequality**. The right-hand inequality holds because a convex curve lies below its chord, and the mean of the chord (a straight line) is the average of its end values. The left-hand inequality holds because a convex curve lies above its tangent at the midpoint, and the mean of that tangent line is its value at the midpoint. For concave functions both inequalities reverse. For $x^2$ on $[0, 3]$: $f(1.5) = 2.25 \le 3 \le 4.5$. The stretch problem uses this idea.

**Averages of averages.** The logarithmic mean of two positive numbers $a < b$ is $\frac{b - a}{\ln b - \ln a}$, the reciprocal of the mean value of $\frac1x$ over $[a, b]$. It always lies strictly between the geometric mean $\sqrt{ab}$ and the arithmetic mean $\frac{a+b}{2}$. It appears in heat exchanger design (the "log mean temperature difference") and in economics.

**Mean values in higher dimensions.** The mean value of a function of two variables over a region $R$ is $\frac{1}{\text{area}(R)}\iint_R f\,dA$. For a harmonic function (one satisfying Laplace's equation, such as a steady temperature distribution) the mean value over any circle equals the value at its centre. This **mean value property** is one of the most beautiful results in university analysis.

**Time averages and space averages.** In statistical physics, the time average of a quantity for one system, $\frac1T\int_0^T f\,dt$ as $T \to \infty$, is compared with the average over all possible states. The assumption that they are equal is called the ergodic hypothesis. The falling ball, where time and distance averages differ, is a tiny warning that the choice of what you average over always matters.

# Worked examples
::: example d1 | A polynomial mean value
Find the mean value of $f(x) = 3x^2 - 2x + 1$ over the interval $[1, 4]$.
--- solution
The mean value is
$$\bar f = \frac{1}{4 - 1}\int_1^4 (3x^2 - 2x + 1)\,dx. \quad \text{(M1: formula with } \tfrac{1}{b-a}\text{)}$$
Integrate:
$$\int_1^4 (3x^2 - 2x + 1)\,dx = \Big[x^3 - x^2 + x\Big]_1^4 = (64 - 16 + 4) - (1 - 1 + 1) = 52 - 1 = 51. \quad \text{(M1 A1)}$$
So $\bar f = \frac{51}{3} = 17$. (A1)

Check: on $[1, 4]$ the function is increasing (since $f'(x) = 6x - 2 > 0$ there), from $f(1) = 2$ to $f(4) = 41$, and $17$ lies between them.
:::

::: example d2 | A mean value by parts
Find the exact mean value of $\ln x$ over the interval $[1, e]$, and find the value of $x$ in the interval at which $\ln x$ equals its mean value.
--- solution
$$\bar f = \frac{1}{e - 1}\int_1^e \ln x\,dx. \quad\text{(M1)}$$
By parts with $u = \ln x$, $\frac{dv}{dx} = 1$, so $\frac{du}{dx} = \frac1x$, $v = x$:
$$\int \ln x\,dx = x\ln x - \int x\cdot\frac1x\,dx = x\ln x - x + c. \quad\text{(M1 A1)}$$
So
$$\int_1^e \ln x\,dx = (e\ln e - e) - (1\ln 1 - 1) = (e - e) - (0 - 1) = 1,$$
and $\bar f = \dfrac{1}{e - 1}$. (A1)

The value of $x$ at which $\ln x = \frac{1}{e-1}$ is $x = e^{1/(e-1)} \approx 1.790$, which lies in $[1, e]$ as the mean value theorem promises. (B1)

Check: $\ln x$ runs from $0$ to $1$ on $[1, e]$, and $\frac{1}{e-1} \approx 0.582$ lies between them. The curve is concave, so the mean is above the average of the end values, $\frac12$, as expected.
:::

::: example d2 | An inverse tangent, then a related mean
(a) Find the exact mean value of $f(x) = \dfrac{1}{4 + x^2}$ over $[0, 2]$.

(b) Hence write down the mean value of $g(x) = 5 - \dfrac{3}{4 + x^2}$ over $[0, 2]$.
--- solution
(a)
$$\bar f = \frac{1}{2 - 0}\int_0^2\frac{1}{4 + x^2}\,dx = \frac12\left[\frac12\arctan\frac x2\right]_0^2 = \frac14\left(\arctan 1 - \arctan 0\right) = \frac14\cdot\frac\pi4 = \frac{\pi}{16}.$$
(M1 for the formula, M1 for $k\arctan\frac x2$, A1 for $\frac12\arctan\frac x2$, A1 for $\frac\pi{16}$.)

(b) $g = 5 - 3f$, so by linearity of the mean value,
$$\bar g = 5 - 3\bar f = 5 - \frac{3\pi}{16}. \quad\text{(B1)}$$
No further integration is needed; the word "hence" signals this. Numerically $\bar g \approx 4.411$.
:::

::: example d3 | Finding the upper limit from the mean value
The mean value of $f(x) = 6x - x^2$ over the interval $[0, k]$, where $k > 0$, is $5$.

(a) Find the possible values of $k$, giving your answers in exact form.

(b) Given also that $f(x) \ge 0$ for all $x$ in $[0, k]$, find $k$.
--- solution
(a)
$$\frac1k\int_0^k (6x - x^2)\,dx = \frac1k\left[3x^2 - \frac{x^3}{3}\right]_0^k = \frac1k\left(3k^2 - \frac{k^3}{3}\right) = 3k - \frac{k^2}{3}. \quad\text{(M1 A1)}$$
Setting this equal to $5$:
$$3k - \frac{k^2}{3} = 5 \iff k^2 - 9k + 15 = 0 \iff k = \frac{9 \pm \sqrt{81 - 60}}{2} = \frac{9 \pm \sqrt{21}}{2}. \quad\text{(M1 A1)}$$
Both roots are positive ($\approx 2.209$ and $\approx 6.791$), so both are possible values of $k$. (A1)

(b) $f(x) = x(6 - x) \ge 0$ exactly when $0 \le x \le 6$. For $f \ge 0$ on the whole of $[0, k]$ we need $k \le 6$, so $k = \dfrac{9 - \sqrt{21}}{2}$. (B1)

Why does the larger root work in (a) at all? On $[0, 6.791]$ the function goes negative after $x = 6$, which pulls the mean back down from its maximum of $6.75$ (reached at $k = 4.5$) to $5$ again. The visual in the section on examining shows the two crossings.
:::

::: example d3 | Partial fractions and the rectangle of equal area
(a) Show that the mean value of $f(x) = \dfrac{1}{x(x+2)}$ over $[1, 3]$ is $\frac14\ln\frac95$.

(b) Find the value of $x$ in $[1, 3]$ at which $f(x)$ equals its mean value, to three significant figures.
--- solution
(a) Partial fractions: $\frac{1}{x(x+2)} = \frac{A}{x} + \frac{B}{x+2}$ gives $1 = A(x + 2) + Bx$. Putting $x = 0$: $A = \frac12$. Putting $x = -2$: $B = -\frac12$. (M1 A1)

So
$$\int_1^3\frac{dx}{x(x+2)} = \frac12\Big[\ln x - \ln(x+2)\Big]_1^3 = \frac12\left(\ln\frac35 - \ln\frac13\right) = \frac12\ln\frac95. \quad\text{(M1 A1)}$$
The interval has length $2$, so
$$\bar f = \frac12\cdot\frac12\ln\frac95 = \frac14\ln\frac95. \quad\text{(A1)}$$

(b) Let $\mu = \frac14\ln\frac95 \approx 0.14695$. Solve $\frac{1}{x(x+2)} = \mu$, that is, $x^2 + 2x - \frac1\mu = 0$:
$$x = -1 + \sqrt{1 + \frac1\mu} = -1 + \sqrt{1 + 6.8051} \approx 1.79. \quad\text{(M1 A1)}$$
The other root is negative and is rejected. Check: $1.79$ lies in $[1, 3]$, and it is to the left of the midpoint $2$, which makes sense for a decreasing convex function: it drops quickly at first, so it reaches its mean early.
:::

::: stretch | The logarithmic mean
Let $0 < a < b$.

(a) Show that the mean value of $\frac1x$ over $[a, b]$ is $\dfrac{\ln b - \ln a}{b - a}$.

(b) By considering the tangent to $y = \frac1x$ at the midpoint of $[a, b]$, show that this mean value is greater than $\dfrac{2}{a+b}$.

(c) By writing $b = at^2$ with $t > 1$ and considering $g(t) = t - \frac1t - 2\ln t$, show that the mean value is less than $\dfrac{1}{\sqrt{ab}}$.

(d) Deduce that $\sqrt{ab} < \dfrac{b - a}{\ln b - \ln a} < \dfrac{a + b}{2}$, and verify the inequalities when $a = 1$, $b = 4$.
--- solution
(a) $\frac{1}{b-a}\int_a^b\frac{dx}{x} = \frac{\ln b - \ln a}{b - a}$, since $a, b > 0$.

(b) Let $m = \frac{a+b}{2}$. The function $f(x) = \frac1x$ has $f''(x) = \frac{2}{x^3} > 0$ for $x > 0$, so it is convex and lies above each of its tangents. The tangent at $m$ is $T(x) = \frac1m - \frac{1}{m^2}(x - m)$, and $f(x) > T(x)$ for $x \ne m$, so (the two differ on a whole interval)
$$\bar f > \bar T = T(m) = \frac1m = \frac{2}{a+b},$$
because the mean of the linear function $T$ over an interval symmetric about $m$ is its value at $m$ (the term $x - m$ is odd about $m$ and has mean $0$).

(c) With $b = at^2$, $t = \sqrt{b/a} > 1$, we have $\ln b - \ln a = 2\ln t$, $b - a = a(t^2 - 1)$ and $\sqrt{ab} = at$. The claim $\frac{\ln b - \ln a}{b - a} < \frac{1}{\sqrt{ab}}$ becomes
$$\frac{2\ln t}{a(t^2 - 1)} < \frac{1}{at} \iff 2t\ln t < t^2 - 1 \iff 2\ln t < t - \frac1t,$$
dividing by $t > 0$ and multiplying by $a > 0$ and $t^2 - 1 > 0$. Let $g(t) = t - \frac1t - 2\ln t$. Then $g(1) = 0$ and
$$g'(t) = 1 + \frac{1}{t^2} - \frac2t = \left(1 - \frac1t\right)^2 > 0 \quad\text{for } t > 1,$$
so $g$ is strictly increasing on $[1, \infty)$ and $g(t) > 0$ for $t > 1$. This is the required inequality.

(d) Taking reciprocals of $\frac{2}{a+b} < \frac{\ln b - \ln a}{b-a} < \frac{1}{\sqrt{ab}}$ (all positive) reverses both inequalities:
$$\sqrt{ab} < \frac{b-a}{\ln b - \ln a} < \frac{a+b}{2}.$$
With $a = 1$, $b = 4$: $\sqrt{4} = 2$, $\frac{3}{\ln 4} \approx 2.164$, $\frac52 = 2.5$, and indeed $2 < 2.164 < 2.5$.
:::

# Common mistakes
- **Forgetting the factor $\frac{1}{b-a}$.** This gives the area, not the mean. Check: a mean must lie between the least and greatest values of the function.
- **Dividing by the wrong length.** Over $[2, 5]$ you divide by $3$, not by $5$. The factor is the length of the interval, $b - a$.
- **Averaging the end values.** $\frac{f(a) + f(b)}{2}$ equals the mean value only for linear functions. For a curve it is usually wrong, and examiners set questions in which it is tempting.
- **Integrating again when "hence" or "deduce" is used.** The mean of $pf + q$ is $p\bar f + q$; use it.
- **Assuming the mean of a product or square is the product or square of means.** The mean of $x^2$ over $[0,3]$ is $3$, not $\left(\frac32\right)^2$.
- **Using $\frac12$ for $\sin^2$ or $\cos^2$ over an interval that is not a whole number of periods.** The shortcut needs complete periods.
- **Rejecting a valid root, or keeping an invalid one, in a "find $k$" question.** Test each root against every stated condition, and say why you reject one.
- **Averaging over the wrong variable.** A time average and a distance average are different quantities. Integrate with respect to the variable the question names.
- **Rounding too early.** Keep $\pi$, $e$, surds and logarithms exact until the end.

# Exam technique
- Write the definition with the correct factor as your first line; it is usually worth M1 on its own.
- Decide the integration technique from the integrand before you start, and if partial fractions or a substitution is needed, show the setting up clearly.
- In a definite integral by substitution, change the limits.
- For "find $k$", collect into a polynomial equation, solve exactly, then state which roots are admissible and why.
- For "hence find the mean of ...", name the property: "by linearity", "by symmetry", "since $\sin^2$ has mean $\frac12$ over a whole period".
- For contextual questions, include units and one sentence of interpretation.
- Always do the bounds check: least value $\le$ mean $\le$ greatest value.

# Board notes
- **AQA 7367**: item E3, "Understand and evaluate the mean value of a function", in compulsory content. Mean value questions often combine with E4 (partial fractions with quadratic factors) and E6 (inverse trigonometric integrals). AQA papers allow the formula booklet, which gives the inverse trigonometric integrals.
- **Edexcel 9FM0**: Core Pure topic 5 (Further calculus), tested on Core Pure Papers 1 and 2. In the Pearson textbooks the topic is in Core Pure 2, chapter 3, "Methods in calculus", alongside the properties "mean of $f(x) + k$" and "mean of $kf(x)$", which Edexcel likes to examine directly. The formula booklet gives $\int\frac{1}{a^2+x^2}\,dx$ and $\int\frac{1}{\sqrt{a^2-x^2}}\,dx$.
- **OCR H245**: Pure Core section 4.08 (Calculus), on the Pure Core papers. OCR questions often set the mean value in a modelling context and ask for a comment on the model.
- The mean value theorem for integrals is not named in any specification, but "find the value of $x$ at which $f(x)$ equals its mean value" is a reasonable question on all three.
- Root mean square is not on any further mathematics specification but is a natural application; the Further Mechanics options may use mean values of velocity or force over time.

# Connections
- **Improper integrals**: a mean value may need an integral whose integrand is unbounded at an end point.
- **Integration with partial fractions and inverse trig**: supplies many of the integrals that mean value questions require.
- **Volumes of revolution**: the same Riemann sum argument, slices instead of samples, builds the volume formula.
- **Continuous random variables** (statistics options): the expected value of $g(X)$ for $X$ uniform on $[a, b]$ is the mean value of $g$; the variance identity is the "mean of the square minus square of the mean" result.
- **Mean value theorem of differential calculus** (university analysis): the mean value of $f$ is the average gradient of its antiderivative.
- **Monte Carlo methods** (data science track): estimate an integral by averaging the integrand at random points.

# Summary
- The mean value of $f$ over $[a, b]$ is $\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx$: the limit of the mean of equally spaced samples.
- Geometrically it is the height of the rectangle on $[a, b]$ with the same signed area as the region under the curve; it is also the average gradient of an antiderivative.
- It lies between the least and greatest values of $f$; if $f$ is continuous, $f$ actually takes the value $\bar f$ at some $c$ in $[a, b]$ (mean value theorem for integrals).
- The mean is linear: $\overline{pf + q} = p\bar f + q$. It is unchanged by reflecting in the midpoint and by horizontal stretches; it is $0$ for odd functions on symmetric intervals; $\sin^2$ and $\cos^2$ have mean $\frac12$ over whole periods.
- Means over adjacent intervals combine as a length-weighted average.
- The mean depends on the variable of integration: a time average is not a distance average.
- In exams: formula first, technique second, exact answer, admissibility check, bounds check.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, section E (Further calculus), item E3: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure topic 5 (Further calculus).
- OCR A Level Further Mathematics A (H245) specification, Pure Core section 4.08 (Calculus).
- Physics and Maths Tutor, Edexcel Core Pure 2 cheat sheet, chapter 3 "Methods in calculus" (mean value and its properties): https://pmt.physicsandmathstutor.com/download/Maths/A-level/Further/Core-Pure/Edexcel/CP2/Cheat-Sheets/Ch.3%20Methods%20in%20Calculus.pdf
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure further calculus, "Mean value of a function": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- MEI Further Maths videos (catalogue entry `mei-fm`), further calculus: https://mei.org.uk/resource/FM-Videos-AQA/
- Physics and Maths Tutor past papers (catalogue entry `pmt-alevel`), for board questions on mean values: https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: State the formula for the mean value of $f$ over $[a, b]$.
A: $\bar f = \dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$.
Q: Give a geometric interpretation of the mean value.
A: The height of the rectangle on $[a, b]$ whose area equals the signed area between the curve and the $x$-axis over $[a, b]$.
Q: What is the mean value of $\sin x$ over $[0, \pi]$?
A: $\frac{2}{\pi} \approx 0.637$.
Q: State the mean value theorem for integrals, including its condition.
A: If $f$ is continuous on $[a, b]$, there is $c$ in $[a, b]$ with $f(c) = \frac{1}{b-a}\int_a^b f(x)\,dx$.
Q: The mean of $f$ over an interval is $\mu$. What is the mean of $pf(x) + q$ over the same interval?
A: $p\mu + q$, by linearity of the integral.
Q: What is the mean value of $\sin^2(kx)$ over a whole number of periods?
A: $\frac12$.
Q: Means $\mu_1$ over $[a, b]$ and $\mu_2$ over $[b, c]$. What is the mean over $[a, c]$?
A: $\dfrac{\mu_1(b-a) + \mu_2(c-b)}{c-a}$, a length-weighted average.
Q: A ball falls from rest to speed $V$. What are its time-averaged and distance-averaged speeds?
A: $\frac12V$ over time and $\frac23V$ over distance.
Q: What is the root mean square of $I_0\sin\omega t$ over a period?
A: $\frac{I_0}{\sqrt2}$.
Q: When does $\frac{f(a)+f(b)}{2}$ equal the mean value of $f$ over $[a, b]$ for every interval?
A: When $f$ is linear.

# Questions
::: q mcq d1 id=mvf-01 sec=1
Which of the following is a mean value of a function in the sense of this lesson?
- [ ] The median of the marks in a class test
- [ ] The mean of the ten numbers $1, 2, \dots, 10$
- [x] The average temperature in a room over a day, found from a continuous temperature record
- [ ] The most common shoe size in a shop's sales
--- explanation
A mean value of a function averages a quantity that varies continuously, here temperature as a function of time, using $\frac{1}{b-a}\int_a^b f$. The mean of ten numbers is the mean of a list (a special case only for step functions), and the median and mode are different kinds of average altogether.
:::

::: q numeric d1 id=mvf-02 sec=2 answer=5 tol=0.001
Find the mean value of $f(x) = 2x + 1$ over the interval $[0, 4]$.
--- explanation
$\frac14\int_0^4(2x+1)\,dx = \frac14\left[x^2 + x\right]_0^4 = \frac{20}{4} = 5$. As $f$ is linear, this is also the average of the end values $1$ and $9$.
:::

::: q mcq d1 id=mvf-03 sec=2 kind=detail
Which expression is the mean value of $f$ over $[a, b]$, where $a < b$?
- [ ] $\displaystyle\int_a^b f(x)\,dx$
- [x] $\displaystyle\frac{1}{b-a}\int_a^b f(x)\,dx$
- [ ] $\displaystyle\frac{1}{a-b}\int_a^b f(x)\,dx$
- [ ] $\displaystyle(b-a)\int_a^b f(x)\,dx$
--- explanation
The integral is the "total" and $b - a$ is the length playing the role of "how many", so we divide by $b - a$. Without the factor you have the area; $\frac{1}{a-b}$ gives the right size with the wrong sign; multiplying by $b - a$ has the units wrong.
:::

::: q numeric d2 id=mvf-04 sec=2 answer=1.3125 tol=0.0001
Split $[0, 2]$ into $4$ equal strips and sample $f(x) = x^2$ at the midpoint of each strip. Find the mean of the four samples. (Compare it with the exact mean value $\frac43$.)
--- explanation
Midpoints $0.25, 0.75, 1.25, 1.75$; squares $0.0625, 0.5625, 1.5625, 3.0625$; sum $5.25$; mean $1.3125$. The exact mean value is $\frac12\int_0^2 x^2\,dx = \frac12\cdot\frac83 = \frac43 \approx 1.3333$, and more strips bring the sample mean closer.
:::

::: q numeric d1 id=mvf-05 sec=3 answer=3.4641 tol=0.001
Find the value of $c$ in $[0, 6]$ at which $f(x) = x^2$ equals its mean value over $[0, 6]$. Give your answer to 4 decimal places.
--- explanation
Mean $= \frac16\int_0^6 x^2\,dx = \frac{72}{6} = 12$. Solve $c^2 = 12$: $c = \sqrt{12} = 2\sqrt3 \approx 3.4641$, rejecting the negative root as outside the interval.
:::

::: q mcq d2 id=mvf-06 sec=3 kind=detail
The mean value theorem for integrals says that $f(c) = \bar f$ for some $c$ in $[a, b]$. Which condition on $f$ does the theorem need?
- [ ] $f$ is differentiable on $[a, b]$
- [x] $f$ is continuous on $[a, b]$
- [ ] $f$ is positive on $[a, b]$
- [ ] $f$ is increasing on $[a, b]$
--- explanation
Continuity is exactly what the proof uses: the extreme value theorem and the intermediate value theorem. Differentiability is more than needed, and positivity and monotonicity are irrelevant. Without continuity it can fail: $g = 0$ on $[0,1)$ and $g = 2$ on $[1,2]$ has mean $1$ but never equals $1$.
:::

::: q numeric d2 id=mvf-07 sec=3 answer=0.63662 tol=0.0001
Find the mean value of $\sin x$ over $[0, \pi]$, to 5 decimal places.
--- explanation
$\frac1\pi\int_0^\pi\sin x\,dx = \frac1\pi\left[-\cos x\right]_0^\pi = \frac{2}{\pi} \approx 0.63662$.
:::

::: q mcq d2 id=mvf-08 sec=4 kind=detail
The mean value of $f$ over $[2, 7]$ is $5$. What is the mean value of $3f(x) - 2$ over $[2, 7]$?
- [ ] $3$
- [ ] $5$
- [x] $13$
- [ ] $15$
--- explanation
By linearity the mean of $pf + q$ is $p\bar f + q = 3 \cdot 5 - 2 = 13$. The option $15$ forgets the $-2$; $5$ assumes the mean is unchanged; $3$ subtracts before multiplying.
:::

::: q numeric d2 id=mvf-09 sec=4 answer=1.75 tol=0.001
The mean value of $f$ over $[0, 2]$ is $4$ and the mean value of $f$ over $[2, 8]$ is $1$. Find the mean value of $f$ over $[0, 8]$.
--- explanation
$\int_0^2 f = 4 \cdot 2 = 8$ and $\int_2^8 f = 1 \cdot 6 = 6$, so $\int_0^8 f = 14$ and the mean is $\frac{14}{8} = 1.75$. The simple average $\frac{4+1}{2} = 2.5$ is wrong because the intervals have different lengths.
:::

::: q mcq d1 id=mvf-10 sec=4 kind=detail
$f$ is an odd function, continuous on $[-3, 3]$. What is the mean value of $f$ over $[-3, 3]$?
- [x] $0$
- [ ] $f(3)$
- [ ] $\frac{f(3) - f(-3)}{6}$
- [ ] It cannot be determined without knowing $f$
--- explanation
For odd $f$, the signed areas on $[-3, 0]$ and $[0, 3]$ are equal and opposite, so $\int_{-3}^3 f = 0$ and the mean is $0$. The third option is the average gradient of $f$, not its mean value.
:::

::: q numeric d2 id=mvf-11 sec=4 answer=0.5 tol=0.0001
Find the mean value of $\cos^2(3x)$ over $\left[0, \frac{\pi}{3}\right]$.
--- explanation
$\cos^2(3x) = \frac12 + \frac12\cos 6x$ has period $\frac{\pi}{3}$, so the interval is exactly one period and $\cos 6x$ has mean $0$ over it. The mean is $\frac12$.
:::

::: q numeric d2 id=mvf-12 sec=5 answer=1 tol=0.0001
Find the mean value of $xe^x$ over $[0, 1]$.
--- explanation
By parts, $\int xe^x\,dx = xe^x - e^x$, so $\int_0^1 xe^x\,dx = (e - e) - (0 - 1) = 1$ and the mean over an interval of length $1$ is $1$.
:::

::: q numeric d2 id=mvf-13 sec=5 answer=0.087266 tol=0.00001
Find the mean value of $\dfrac{1}{9 + x^2}$ over $[0, 3]$, to 6 decimal places.
--- explanation
$\int_0^3\frac{dx}{9+x^2} = \frac13\left[\arctan\frac x3\right]_0^3 = \frac13\cdot\frac\pi4 = \frac{\pi}{12}$. Dividing by $3$ gives $\frac{\pi}{36} \approx 0.087266$.
:::

::: q numeric d3 id=mvf-14 sec=5 answer=0.20273 tol=0.0001
Find the mean value of $\dfrac{1}{(x+1)(x+2)}$ over $[0, 2]$, to 5 decimal places.
--- explanation
$\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2}$, so $\int_0^2 = \left[\ln\frac{x+1}{x+2}\right]_0^2 = \ln\frac34 - \ln\frac12 = \ln\frac32$. The mean is $\frac12\ln\frac32 \approx 0.20273$.
:::

::: q written d2 id=mvf-15 sec=5 marks=5
Show that the mean value of $\ln x$ over the interval $[1, e^2]$ is $\dfrac{e^2 + 1}{e^2 - 1}$.
--- markscheme
- M1 Writes $\frac{1}{e^2 - 1}\int_1^{e^2}\ln x\,dx$.
- M1 Uses integration by parts with $u = \ln x$, $v' = 1$.
- A1 Obtains $x\ln x - x$.
- M1 Substitutes the limits correctly: $(e^2\cdot 2 - e^2) - (0 - 1)$.
- A1 Obtains $e^2 + 1$ and hence the given mean $\frac{e^2+1}{e^2-1}$ with no errors seen.
--- model
$\bar f = \frac{1}{e^2 - 1}\int_1^{e^2}\ln x\,dx$. By parts with $u = \ln x$, $\frac{dv}{dx} = 1$: $\int\ln x\,dx = x\ln x - \int 1\,dx = x\ln x - x$. Then $\int_1^{e^2}\ln x\,dx = (e^2\ln e^2 - e^2) - (1\ln1 - 1) = (2e^2 - e^2) + 1 = e^2 + 1$. So $\bar f = \frac{e^2+1}{e^2-1}$.
--- explanation
This is a "show that", so every step must be visible, in particular $\ln e^2 = 2$ and $\ln 1 = 0$. Check: the value is about $1.313$, between $\ln 1 = 0$ and $\ln e^2 = 2$.
:::

::: q numeric d2 id=mvf-16 sec=6 answer=8 tol=0.001
A particle moves with velocity $v = 4 + 3\sqrt{t}$ m/s. Find its mean velocity, in m/s, over $0 \le t \le 4$.
--- explanation
$\int_0^4(4 + 3t^{1/2})\,dt = \left[4t + 2t^{3/2}\right]_0^4 = 16 + 16 = 32$ m, so the mean velocity is $\frac{32}{4} = 8$ m/s. The average of the end velocities, $\frac{4 + 10}{2} = 7$, is not the mean because $v$ is not linear in $t$.
:::

::: q mcq d3 id=mvf-17 sec=6 kind=detail
A stone falls from rest under gravity and reaches speed $V$ after falling a distance $H$. What is the mean value of its speed over the **distance** fallen, $0 \le s \le H$?
- [ ] $\frac12V$
- [x] $\frac23V$
- [ ] $\frac{1}{\sqrt2}V$
- [ ] $V$
--- explanation
$v = \sqrt{2gs}$, so $\frac1H\int_0^H\sqrt{2gs}\,ds = \frac23\sqrt{2gH} = \frac23V$. The option $\frac12V$ is the mean over **time**, which weights the slow early seconds more; $\frac{1}{\sqrt2}V$ is a root mean square.
:::

::: q written d3 id=mvf-18 sec=6 marks=6
A car starts from rest and its velocity after $t$ seconds is modelled by $v = 20\left(1 - e^{-t/5}\right)$ m/s.

(a) Find the exact mean velocity of the car over the first $10$ seconds, and give it to 3 significant figures.

(b) Explain, with reference to the shape of the graph of $v$ against $t$, why your answer is greater than $\frac{v(0) + v(10)}{2}$.
--- markscheme
- M1 Writes $\frac{1}{10}\int_0^{10}20\left(1 - e^{-t/5}\right)dt$.
- M1 Integrates to the form $20\left(t + ke^{-t/5}\right)$.
- A1 $20\left(t + 5e^{-t/5}\right)$.
- A1 Mean $= 10\left(1 + e^{-2}\right) \approx 11.4$ m/s.
- B1 Computes $\frac{v(0) + v(10)}{2} = 10\left(1 - e^{-2}\right) \approx 8.65$ m/s.
- B1 Explains that the graph is concave (it rises steeply then levels off), so it lies above the chord joining its end points, and the mean of the chord is the average of the end values.
--- model
(a) $\bar v = \frac{1}{10}\int_0^{10}20(1 - e^{-t/5})\,dt = 2\left[t + 5e^{-t/5}\right]_0^{10} = 2\left((10 + 5e^{-2}) - 5\right) = 10(1 + e^{-2}) \approx 11.4$ m/s.

(b) $\frac{v(0)+v(10)}{2} = \frac{0 + 20(1 - e^{-2})}{2} \approx 8.65$ m/s. The graph of $v$ is concave ($\frac{d^2v}{dt^2} = -\frac45e^{-t/5} < 0$): the car gains speed quickly and then levels off, so the curve lies above the straight line joining $(0, 0)$ and $(10, v(10))$. The mean of that straight line is the average of its end values, and the curve encloses more area, so its mean is larger.
--- explanation
The end-value average works only for linear velocity, that is constant acceleration. Here the acceleration decreases.
:::

::: q numeric d1 id=mvf-19 sec=7 answer=21 tol=0.001
The mean value of $f$ over $[2, 5]$ is $7$. Find $\displaystyle\int_2^5 f(x)\,dx$.
--- explanation
$\int_a^b f = \bar f\,(b - a) = 7 \times 3 = 21$: the rectangle of equal area.
:::

::: q numeric d2 id=mvf-20 sec=7 answer=6 tol=0.001
The mean value of $x^2$ over $[0, k]$, where $k > 0$, is $12$. Find $k$.
--- explanation
$\frac1k\int_0^k x^2\,dx = \frac{k^2}{3} = 12$, so $k^2 = 36$ and $k = 6$, rejecting $k = -6$ because $k > 0$.
:::

::: q written d3 id=mvf-21 sec=7 marks=6
The function $f$ is given by $f(x) = 8x - x^2$.

(a) Show that the mean value of $f$ over $[0, k]$, where $k > 0$, is $4k - \dfrac{k^2}{3}$.

(b) The mean value of $f$ over $[0, k]$ is $7$. Find the two possible values of $k$ in exact form.

(c) Given that $f(x) \ge 0$ throughout $[0, k]$, state which value of $k$ is correct, with a reason.
--- markscheme
- M1 Writes $\frac1k\int_0^k(8x - x^2)\,dx$.
- A1 Obtains $\frac1k\left(4k^2 - \frac{k^3}{3}\right) = 4k - \frac{k^2}{3}$.
- M1 Forms $k^2 - 12k + 21 = 0$.
- A1 $k = 6 \pm \sqrt{15}$.
- M1 Uses $f(x) = x(8 - x) \ge 0 \iff 0 \le x \le 8$, so $k \le 8$.
- A1 $k = 6 - \sqrt{15}$, since $6 + \sqrt{15} \approx 9.87 > 8$.
--- model
(a) $\frac1k\int_0^k(8x - x^2)\,dx = \frac1k\left[4x^2 - \frac{x^3}{3}\right]_0^k = \frac1k\left(4k^2 - \frac{k^3}{3}\right) = 4k - \frac{k^2}{3}$.

(b) $4k - \frac{k^2}{3} = 7 \iff k^2 - 12k + 21 = 0 \iff k = \frac{12 \pm\sqrt{144 - 84}}{2} = 6 \pm\sqrt{15}$.

(c) $f(x) = x(8 - x)$ is non-negative exactly for $0 \le x \le 8$, so we need $k \le 8$. Since $6 + \sqrt{15} \approx 9.87 > 8$, the correct value is $k = 6 - \sqrt{15} \approx 2.13$.
--- explanation
Both roots are positive, so the extra condition in (c) is what decides between them. On $[0, 9.87]$ the function goes negative after $x = 8$, which drags the mean back down to $7$.
:::

::: q mcq d2 id=mvf-22 sec=8 kind=detail
What is the root mean square of $V_0\sin(\omega t)$ over one full period?
- [ ] $0$
- [ ] $\frac{2V_0}{\pi}$
- [x] $\frac{V_0}{\sqrt2}$
- [ ] $\frac{V_0}{2}$
--- explanation
The mean of $\sin^2$ over a period is $\frac12$, so the mean of $V^2$ is $\frac{V_0^2}{2}$ and its square root is $\frac{V_0}{\sqrt2}$. The mean of $V$ itself over a period is $0$; $\frac{2V_0}{\pi}$ is the mean over half a period; $\frac{V_0}{2}$ is the mean of $V^2$ divided by $V_0$, not a square root.
:::

::: q numeric d2 id=mvf-23 sec=8 answer=325.27 tol=0.1
UK mains voltage has root mean square value $230$ V and is sinusoidal. Find its peak voltage, to 2 decimal places.
--- explanation
$V_{\text{rms}} = \frac{V_0}{\sqrt2}$, so $V_0 = 230\sqrt2 \approx 325.27$ V.
:::

::: q mcq d2 id=mvf-24 sec=6 kind=detail
A random variable $X$ has density $f(x) = 2x$ on $[0, 1]$. Which statement is correct?
- [ ] The mean value of $f$ over $[0, 1]$ is $\frac23$, which is $E(X)$
- [x] $E(X) = \frac23$, but the mean value of the function $f$ over $[0, 1]$ is $1$
- [ ] $E(X) = 1$, which is the mean value of $f$ over $[0, 1]$
- [ ] $E(X)$ and the mean value of $f$ are always equal
--- explanation
$E(X) = \int_0^1 x\cdot 2x\,dx = \frac23$, while the mean value of $f$ is $\int_0^1 2x\,dx \div 1 = 1$. They answer different questions. For any density on $[0, 1]$ the mean value of $f$ is $1$, because the total probability is $1$.
:::

::: q numeric d3 id=mvf-25 sec=3 answer=0.54132 tol=0.0001
Find the value of $c$ in $[0, 1]$ at which $e^x$ equals its mean value over $[0, 1]$, to 5 decimal places.
--- explanation
The mean is $\int_0^1 e^x\,dx = e - 1$. Solve $e^c = e - 1$: $c = \ln(e - 1) \approx 0.54132$, which lies in $[0, 1]$ and is to the right of the midpoint because $e^x$ is convex.
:::
