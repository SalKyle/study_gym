---
id: uni.calculus-analysis-and-probabilit.single-variable-calculus-and-series
title: Single-variable calculus and series
version: 1
updated: 2026-12-27
minutes: 150
---
# Objectives
- Define the derivative as a limit, prove the product and chain rules from that definition, and use them fluently.
- State and prove Rolle's theorem and the mean value theorem, and use L'Hôpital's rule to compare growth rates such as $\ln n$, $n^\varepsilon$ and $2^n$.
- State the fundamental theorem of calculus, derive substitution and integration by parts from the chain and product rules, and decide when an improper integral converges.
- Bound sums by integrals to obtain $\ln n \le H_n \le \ln n + 1$, $\ln n! = n\ln n - n + O(\ln n)$ and similar estimates used in algorithm analysis.
- Decide whether a series converges using the divergence, comparison, ratio, integral and alternating series tests, and distinguish absolute from conditional convergence.
- State Taylor's theorem with the Lagrange remainder, derive the standard Maclaurin series, find radii of convergence, and use the remainder to guarantee an approximation to a stated accuracy.
- Explain why Newton's method converges quadratically, and use Taylor approximations such as $1 - x \le e^{-x}$ in probabilistic and algorithmic arguments.

# Prerequisites
- A-level Mathematics differentiation and integration: standard derivatives, the chain, product and quotient rules as methods, integration by substitution and by parts as methods.
- A-level geometric series and the binomial expansion; the Further Mathematics lesson on Maclaurin series if you have taken it.
- *Recurrences* and *Counting and generating functions* in this track (sums and power series appear there first).
- Comfort with proof by contradiction and induction (*Proof methods and well-ordering*).

# Why calculus and series matter in computer science
Every serious computer science degree requires calculus in the first year. MIT students take 18.01 (Single Variable Calculus) and 18.02; Cambridge Computer Science students take the Natural Sciences Part IA Mathematics course alongside the Tripos; Stanford requires Math 19 to 21; German *Informatik* degrees open with *Analysis für Informatiker*; Tsinghua's Yao Class starts with a demanding calculus sequence. It is fair to ask why, when so much of computer science is discrete.

The answer is that calculus is the language of **approximation and growth**, and computer scientists approximate and measure growth constantly.

- **Algorithm analysis.** The cost of an algorithm is usually a sum: $\sum_{k=1}^{n} 1/k$ comparisons for one step of an analysis, $\sum \log k$ for building a heap, $\sum k^2$ for a triple loop. Integrals give tight bounds on such sums in one line, and the result $\log_2 n! \approx n\log_2 n - 1.44n$ is exactly why comparison sorting needs about $n \log_2 n$ comparisons.
- **Comparing growth.** Statements like "$\log n$ grows more slowly than any power of $n$" are limits, and L'Hôpital's rule proves them.
- **Probability.** The birthday bound, the analysis of hashing and the Chernoff bound all rely on $1 - x \le e^{-x}$ and on $(1 - 1/n)^n \to 1/e$, both facts from calculus.
- **Numerical computing.** How does a computer evaluate $e^x$ or $\sqrt{2}$? With truncated Taylor series and Newton's method, with error bounds that come straight from Taylor's theorem. Floating-point libraries are calculus made concrete.
- **Machine learning.** Training a model means minimising a function by following its derivative; the single-variable case here is the foundation for the gradient methods of the next lesson.

This lesson is pitched at the level of MIT 18.01 and the Cambridge Part IA Mathematical Methods schedules (calculus, convergence of series with the comparison and ratio tests, Taylor's theorem). It assumes you can already differentiate and integrate at A level, and focuses on what university adds: **precise definitions, proofs of the rules, convergence, and error bounds**. The rigorous theory of limits ($\varepsilon$ and $\delta$) has its own lesson, *Real analysis essentials*; here limits are used with care but without the full formal machinery.

Pause and predict: the harmonic sum $1 + \tfrac12 + \tfrac13 + \cdots$ has terms that shrink to zero. Does the sum settle down to a finite value, or does it grow without bound? If it grows, roughly how big is it after a million terms?

# Limits and the derivative
**Limits, informally but precisely.** We write $\lim_{x \to a} f(x) = L$ to mean that $f(x)$ can be made as close to $L$ as we like by taking $x$ close enough to $a$, but not equal to $a$. The value $f(a)$ itself, if it exists, plays no part. A function is **continuous** at $a$ if $\lim_{x \to a} f(x) = f(a)$: no jump, no hole. Sums, products, quotients (where the denominator is not zero) and compositions of continuous functions are continuous, and polynomials, $e^x$, $\sin x$ and $\cos x$ are continuous everywhere; these facts are proved in the analysis lesson and used freely here.

**The derivative.** The derivative of $f$ at $a$ is
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h},$$
if this limit exists. The fraction is the gradient of the **secant** through $(a, f(a))$ and $(a + h, f(a + h))$; the limit is the gradient of the **tangent**. If $f'(a)$ exists we say $f$ is **differentiable** at $a$.

For $f(x) = x^2$: $\dfrac{(a + h)^2 - a^2}{h} = \dfrac{2ah + h^2}{h} = 2a + h$, which tends to $2a$. The secant gradient is exactly $2a + h$, so you can watch it approach the tangent gradient.

::: viz plot x=-3:3 y=-2:8 | The curve y = x², the tangent at x = a (gradient 2a) and the secant from a to a + h (gradient 2a + h). Drag h towards 0 from either side and watch the secant swing onto the tangent: that limit is the derivative. Then move a and check that the tangent gradient is always twice a.
y = x^2
t = 2*a*(x - a) + a^2
s = (2*a + h)*(x - a) + a^2
param a = 1 [-2, 2]
param h = 1.5 [-2, 2]
:::

**A second way to see it: the best linear approximation.** Rearranging the definition, $f$ is differentiable at $a$ with derivative $m$ exactly when
$$f(a + h) = f(a) + m h + \varepsilon(h)\, h, \qquad \text{where } \varepsilon(h) \to 0 \text{ as } h \to 0.$$
So the derivative is the number $m$ that makes $f(a) + mh$ the best straight-line approximation to $f$ near $a$: the error is not just small, it is small **compared with $h$**. This "linear approximation" view is the one that generalises to several variables in the next lesson, and it makes the rules below easy to prove.

**Differentiable implies continuous.** From the display, $f(a + h) - f(a) = (m + \varepsilon(h))h \to 0$. The converse fails: $|x|$ is continuous at 0 but its secant gradients are $+1$ for $h > 0$ and $-1$ for $h < 0$, so there is no single limit.

**The product rule, proved.** Suppose $f$ and $g$ are differentiable at $a$. Then
$$\frac{f(a + h)g(a + h) - f(a)g(a)}{h} = f(a + h)\,\frac{g(a + h) - g(a)}{h} + g(a)\,\frac{f(a + h) - f(a)}{h}.$$
(Add and subtract $f(a + h)g(a)$ in the numerator.) As $h \to 0$, $f(a + h) \to f(a)$ by continuity, and the two difference quotients tend to $g'(a)$ and $f'(a)$. So $(fg)'(a) = f(a)g'(a) + g(a)f'(a)$.

**The chain rule, proved.** Let $g$ be differentiable at $a$ and $f$ differentiable at $b = g(a)$. Using the linear-approximation form for $f$ at $b$: $f(b + k) = f(b) + f'(b)k + \eta(k)k$ with $\eta(k) \to 0$ as $k \to 0$, and set $\eta(0) = 0$. Put $k = g(a + h) - g(a)$, which tends to 0 as $h \to 0$. Then
$$\frac{f(g(a + h)) - f(g(a))}{h} = \big(f'(b) + \eta(k)\big)\,\frac{g(a + h) - g(a)}{h} \;\to\; f'(g(a))\,g'(a).$$
The tempting shortcut, "multiply and divide by $g(a + h) - g(a)$", fails when that difference is zero for small $h$; the linear-approximation form avoids dividing by it at all. This is a typical example of what university adds to A level: the rule is the same, but the argument has to work in every case.

**Derivatives you must know**, all provable from the definition and the rules: $(x^r)' = r x^{r-1}$; $(e^x)' = e^x$; $(\ln x)' = 1/x$ for $x > 0$; $(\sin x)' = \cos x$; $(\cos x)' = -\sin x$; and for an inverse function, $(f^{-1})'(y) = 1/f'(x)$ where $y = f(x)$ and $f'(x) \ne 0$ (differentiate $f(f^{-1}(y)) = y$ by the chain rule). With $a^x = e^{x \ln a}$, the chain rule gives $(a^x)' = a^x \ln a$, and $(\log_2 x)' = 1/(x \ln 2)$, which is where the constant $\ln 2 \approx 0.693$ in so many algorithm bounds comes from.

# The mean value theorem and L'Hôpital's rule
The derivative is defined at a single point, but most useful facts about functions are global: "if $f' > 0$ then $f$ is increasing", "if $|f'| \le M$ then $f$ cannot change by more than $M$ per unit". The bridge from local to global is the mean value theorem.

**Extreme value theorem** (proved in analysis, assumed here): a function continuous on a closed interval $[a, b]$ attains a maximum and a minimum there.

**Interior extremum lemma.** If $f$ has a maximum or minimum at an interior point $c$ and is differentiable there, then $f'(c) = 0$. *Proof for a maximum.* For $h > 0$, $\frac{f(c + h) - f(c)}{h} \le 0$, so the limit $f'(c) \le 0$; for $h < 0$ the quotient is $\ge 0$, so $f'(c) \ge 0$. Hence $f'(c) = 0$.

**Rolle's theorem.** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then $f'(c) = 0$ for some $c \in (a, b)$. *Proof.* If $f$ is constant, any $c$ works. Otherwise $f$ takes a value above or below $f(a)$, so its maximum or minimum (which exist by the extreme value theorem) occurs at an interior point $c$, where $f'(c) = 0$ by the lemma.

**Mean value theorem (MVT).** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then for some $c \in (a, b)$,
$$f'(c) = \frac{f(b) - f(a)}{b - a}.$$
*Proof.* Subtract the chord: $g(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a)$ has $g(a) = g(b) = f(a)$, so Rolle gives $g'(c) = 0$, which is the claim.

In words: somewhere, the instantaneous rate equals the average rate. If you drive 120 km in 1.5 hours, at some instant your speedometer read exactly 80 km/h.

**Consequences used everywhere.**
- If $f' = 0$ on an interval, $f$ is constant there. (Any two values differ by $f'(c)(b - a) = 0$.) This is why antiderivatives are unique up to a constant.
- If $f' > 0$ on an interval, $f$ is strictly increasing there.
- **Bounding by the derivative**: if $|f'(x)| \le M$ on the interval, then $|f(b) - f(a)| \le M|b - a|$. This is how one proves inequalities such as $|\sin b - \sin a| \le |b - a|$, and it is the basis of convergence proofs for iterative methods.

**A key inequality.** For every real $x$, $1 + x \le e^x$, with equality only at $x = 0$. *Proof.* Let $g(x) = e^x - 1 - x$. Then $g'(x) = e^x - 1$, negative for $x < 0$ and positive for $x > 0$, so $g$ decreases then increases and has its minimum $g(0) = 0$. Replacing $x$ by $-x$: $1 - x \le e^{-x}$. Remember this one; it will turn a product into an exponential in the probability lessons, and it gives $(1 - 1/n)^n \le e^{-1}$ at once.

**Cauchy's mean value theorem and L'Hôpital's rule.** If $f, g$ are continuous on $[a, b]$, differentiable inside, and $g' \ne 0$ there, then $\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}$ for some $c$. (Apply Rolle to $f(x)(g(b) - g(a)) - g(x)(f(b) - f(a))$.) From it:

**L'Hôpital's rule.** If $f(a) = g(a) = 0$ (or both tend to $\pm\infty$), and $\lim_{x \to a} f'(x)/g'(x)$ exists, then $\lim_{x \to a} f(x)/g(x)$ exists and equals it. The same holds as $x \to \infty$.

*Idea of the proof for the $0/0$ case at a point:* Cauchy's MVT on $[a, x]$ gives $\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(c_x)}{g'(c_x)}$ with $c_x$ between $a$ and $x$, and $c_x \to a$ as $x \to a$.

The conditions matter. L'Hôpital applies only to the indeterminate forms $0/0$ and $\infty/\infty$; applied to $\lim_{x \to 0} \frac{x + 1}{x + 2} = \frac12$ it would give the wrong answer $1$.

**Growth rates, the computer scientist's use of L'Hôpital.** For any constant $\varepsilon > 0$,
$$\lim_{n \to \infty} \frac{\ln n}{n^\varepsilon} = \lim_{n \to \infty} \frac{1/n}{\varepsilon n^{\varepsilon - 1}} = \lim_{n \to \infty} \frac{1}{\varepsilon n^{\varepsilon}} = 0.$$
So **every logarithm grows more slowly than every positive power**: $\ln n = o(n^{0.01})$. And for any power $k$ and any base $b > 1$, applying the rule $k$ times (each time reducing the power by one) gives $\lim n^k / b^n = 0$: **every exponential beats every polynomial**. The hierarchy
$$1 \ll \ln n \ll n^{\varepsilon} \ll n \ll n \ln n \ll n^2 \ll 2^n \ll n! \ll n^n$$
underlies the whole of asymptotic notation.

But "eventually" can be very late. $n^{0.1}$ exceeds $\ln n$ only for $n$ greater than about $3.4 \times 10^{15}$ (and, curiously, for $n$ below about $3.06$). For every input you will ever run, an $O(n^{0.1})$ term is larger than an $O(\ln n)$ one. Limits tell you the order; constants and crossovers tell you what happens in practice.

Pause and predict: what is $\lim_{x \to 0^+} x \ln x$? It is of the form $0 \times (-\infty)$. Rewrite it as $\frac{\ln x}{1/x}$ and apply the rule.

(It is $\lim \frac{1/x}{-1/x^2} = \lim(-x) = 0$. This limit is why the term $p \log p$ in the entropy formula is taken to be 0 when $p = 0$.)

# Integration and the fundamental theorem
**The integral as a limit of sums.** For $f$ on $[a, b]$, split the interval into $n$ pieces of width $\Delta x = (b - a)/n$ and form the Riemann sum $\sum_{i} f(x_i^*)\,\Delta x$, where $x_i^*$ is any point in the $i$-th piece. If these sums approach a single limit as $n \to \infty$, whatever points are chosen, that limit is $\int_a^b f(x)\,dx$. Continuous functions on closed intervals are always integrable (another analysis result). The Cambridge schedule puts it in exactly these words: "the integral as the limit of a sum". Keep this picture; in the next section we run it backwards and use integrals to estimate sums.

**The fundamental theorem of calculus (FTC).**
1. If $f$ is continuous and $F(x) = \int_a^x f(t)\,dt$, then $F'(x) = f(x)$.
2. If $G' = f$ on $[a, b]$ with $f$ continuous, then $\int_a^b f(x)\,dx = G(b) - G(a)$.

*Proof of part 1.* $\frac{F(x + h) - F(x)}{h} = \frac1h \int_x^{x + h} f(t)\,dt$, the average value of $f$ on a short interval. Since $f$ is continuous, this average lies between the minimum and maximum of $f$ on $[x, x + h]$, both of which tend to $f(x)$ as $h \to 0$. *Proof of part 2.* $F$ and $G$ have the same derivative, so by the MVT consequence they differ by a constant: $G(x) = F(x) + C$. Then $G(b) - G(a) = F(b) - F(a) = \int_a^b f$.

Part 1 says that integration followed by differentiation gets you back where you started; part 2 turns the computation of a limit of sums into finding an antiderivative.

**Substitution is the chain rule backwards.** If $u = g(x)$, then $\frac{d}{dx} F(g(x)) = f(g(x))g'(x)$ where $F' = f$, so
$$\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du.$$

**Integration by parts is the product rule backwards.** Integrating $(uv)' = u'v + uv'$ from $a$ to $b$:
$$\int_a^b u\,v'\,dx = \big[uv\big]_a^b - \int_a^b u'\,v\,dx.$$
Two examples you will meet in computer science: $\int \ln x\,dx = x\ln x - x + C$ (take $u = \ln x$, $v' = 1$), which gives the Stirling estimate below; and $\int_0^\infty x e^{-x}\,dx = 1$, the expected value of an exponential random variable.

**Improper integrals.** An integral over an infinite range is defined as a limit: $\int_1^\infty f = \lim_{R \to \infty}\int_1^R f$, which **converges** if the limit is finite. The most important family:
$$\int_1^\infty \frac{dx}{x^p} = \lim_{R \to \infty} \frac{R^{1 - p} - 1}{1 - p} = \frac{1}{p - 1} \quad (p > 1), \qquad \int_1^\infty \frac{dx}{x} = \lim_{R \to \infty} \ln R = \infty.$$
For $p < 1$ the integral also diverges, since $R^{1-p} \to \infty$. So $\int_1^\infty x^{-p}\,dx$ converges **exactly when $p > 1$**. The boundary case $p = 1$ diverges, but only logarithmically, which is about as slowly as anything can diverge in practice. Integrals can also be improper because the integrand blows up: $\int_0^1 x^{-p}\,dx$ converges exactly when $p < 1$, the mirror image.

# Sums and integrals: bounding what algorithms cost
This is the section that most directly pays for itself in a computer science degree. MIT's *Mathematics for Computer Science* devotes a chapter to it (Sums and Asymptotics), and it is the standard tool in *Introduction to Algorithms*.

**The integral method.** Let $f$ be **decreasing** on $[1, n + 1]$. On each interval $[k, k + 1]$, $f(k + 1) \le f(x) \le f(k)$. Integrating over the interval,
$$f(k + 1) \le \int_k^{k + 1} f(x)\,dx \le f(k).$$
Summing over $k$ gives the two-sided bound
$$\int_1^{n + 1} f(x)\,dx \;\le\; \sum_{k = 1}^{n} f(k) \;\le\; f(1) + \int_1^{n} f(x)\,dx.$$
(The right inequality comes from summing $f(k + 1) \le \int_k^{k+1} f$ for $k = 1, \ldots, n - 1$ and adding $f(1)$.) For **increasing** $f$, the inequalities reverse: $\int_0^{n} f \le \sum_{k=1}^n f(k) \le \int_1^{n+1} f$ when $f$ is increasing on $[0, n+1]$, or in the form $f(1) + \int_1^n f \le \sum \le f(n) + \int_1^n f$.

Visually: the sum is the total area of unit-width rectangles. Rectangles whose height is taken at the **left** end of each interval sit above a decreasing curve; rectangles using the **right** end sit below it.

::: viz plot x=1:10 y=0:1.1 | The curve y = 1/x with two staircases. The upper staircase has height 1/k on [k, k + 1] (left endpoints), so its area up to x = n + 1 is the harmonic number H_n; the lower staircase uses right endpoints, so its area from 1 to n is H_n minus 1. The curve is trapped between them. Look at the gaps: each is a small curved triangle, and the gaps shrink so quickly that their total stays below 1. That is why H_n and ln n differ by a bounded amount (it tends to about 0.5772).
y = 1/x
u = 1/floor(x)
l = 1/ceil(x)
:::

**Harmonic numbers.** With $f(x) = 1/x$ and $H_n = \sum_{k=1}^{n} 1/k$:
$$\ln(n + 1) \le H_n \le 1 + \ln n.$$
So $H_n \sim \ln n$, and the opening question is answered: the harmonic series diverges, but only like a logarithm. After a million terms $H_n \approx 14.39$, while $\ln 10^6 \approx 13.82$. A finer analysis shows $H_n - \ln n$ decreases to a limit, the Euler–Mascheroni constant $\gamma \approx 0.5772$ (the stretch-style argument: each gap between the staircase and the curve is positive and the total of the gaps is bounded). For $n = 1000$, $H_n \approx 7.4855$ and $\ln 1000 + \gamma \approx 7.4850$.

Harmonic numbers appear in the expected number of comparisons of quicksort ($2(n+1)H_n - 4n$), the coupon collector ($nH_n$), the number of times the running maximum changes in a random permutation ($H_n$), and the analysis of union-find.

**Sums of powers.** With $f(x) = x^2$ (increasing), $\int_0^n x^2\,dx \le \sum_{k=1}^n k^2 \le \int_1^{n+1} x^2\,dx$, so $\frac{n^3}{3} \le \sum k^2 \le \frac{(n+1)^3 - 1}{3}$: the sum is $\frac{n^3}{3} + O(n^2)$, which is all most algorithm analyses need. (The exact value $\frac{n(n+1)(2n+1)}{6}$ agrees.)

**Factorials and Stirling's formula.** Taking logarithms turns a product into a sum: $\ln n! = \sum_{k=1}^n \ln k$. Since $\ln x$ is increasing,
$$\int_1^n \ln x\,dx \le \sum_{k=2}^{n} \ln k \le \int_1^{n+1} \ln x\,dx,$$
and $\int_1^n \ln x\,dx = n\ln n - n + 1$. So
$$n \ln n - n + 1 \;\le\; \ln n! \;\le\; (n + 1)\ln(n + 1) - n.$$
Both sides are $n\ln n - n + O(\ln n)$. Exponentiating, $n! $ lies between $e(n/e)^n$ and $(n+1)(n+1)^n e^{-n}$: the dominant behaviour is $(n/e)^n$. The precise result, **Stirling's formula**, is
$$n! \sim \sqrt{2\pi n}\,\left(\frac{n}{e}\right)^n,$$
meaning the ratio tends to 1. Its proof needs a finer estimate than the integral method (the trapezium rule plus a separate computation of the constant $\sqrt{2\pi}$) and is beyond this course; you should be able to quote it. It is already accurate for small $n$: for $n = 10$ the ratio of Stirling's value to $10! = 3628800$ is about $0.9917$, and for $n = 20$ about $0.9958$.

**Why this matters for sorting.** A comparison sort must distinguish $n!$ orderings, and each comparison has two outcomes, so it needs at least $\log_2 n!$ comparisons in the worst case. By the bound above,
$$\log_2 n! = \frac{\ln n!}{\ln 2} \ge \frac{n\ln n - n + 1}{\ln 2} = n\log_2 n - \frac{n - 1}{\ln 2} \approx n \log_2 n - 1.44n.$$
Calculus turns an information-theoretic argument into the concrete statement "merge sort is optimal up to lower-order terms".

**Pause and predict.** Is $\sum_{k=1}^{n} \sqrt{k}$ closer to $\frac23 n^{3/2}$ or to $n^{3/2}$? Decide using the integral method before reading on. (The integral of $\sqrt{x}$ from 0 to $n$ is $\frac23 n^{3/2}$, and the error is $O(\sqrt n)$, so the answer is $\frac23 n^{3/2}$.)

# Sequences and series: when does an infinite sum exist?
**Sequences.** A sequence $(a_n)$ **converges** to $L$ if its terms get and stay arbitrarily close to $L$. Two facts from analysis are used constantly: a sequence that is increasing and bounded above converges (the **monotone convergence theorem**), and limits respect sums, products and inequalities.

**Series.** An infinite series $\sum_{n=1}^\infty a_n$ is **defined** as the limit of its partial sums $S_N = \sum_{n=1}^N a_n$. If $S_N \to S$, the series converges with sum $S$; otherwise it diverges. A series is not a sum of infinitely many numbers in any naive sense: it is a limit, and every convergence question is a question about that limit.

**Geometric series**, the model for everything else. For $r \ne 1$, $S_N = \sum_{n=0}^{N-1} r^n = \frac{1 - r^N}{1 - r}$ (multiply by $1 - r$ and watch the terms cancel). If $|r| < 1$ then $r^N \to 0$ and $\sum_{n \ge 0} r^n = \frac{1}{1 - r}$; if $|r| \ge 1$ the terms do not tend to 0 and the series diverges.

**Divergence test.** If $\sum a_n$ converges then $a_n \to 0$. *Proof:* $a_n = S_n - S_{n-1} \to S - S = 0$. The converse is false, and the harmonic series is the standard counterexample: its terms tend to 0 but the sum diverges.

**Series of non-negative terms.** If every $a_n \ge 0$, the partial sums increase, so by monotone convergence the series converges **if and only if the partial sums are bounded**. All the tests below exploit this.

**Comparison test.** If $0 \le a_n \le b_n$ for all large $n$ and $\sum b_n$ converges, then $\sum a_n$ converges; if $\sum a_n$ diverges, so does $\sum b_n$. (The partial sums of $\sum a_n$ are bounded by those of $\sum b_n$.) The **limit comparison test** is often easier: if $a_n, b_n > 0$ and $a_n / b_n \to c$ with $0 < c < \infty$, the two series converge or diverge together. So $\sum \frac{3n + 1}{n^3 - 2}$ converges because the terms behave like $3/n^2$.

**Integral test.** If $f$ is positive and decreasing on $[1, \infty)$, then $\sum f(n)$ converges if and only if $\int_1^\infty f$ converges. This is the integral method of the previous section with $n \to \infty$. Combined with the improper integrals computed earlier:
$$\sum_{n=1}^\infty \frac{1}{n^p} \text{ converges exactly when } p > 1.$$
These **$p$-series** are the most useful comparison targets. The integral method also bounds the tail: $\int_{N+1}^\infty f \le \sum_{n > N} f(n) \le \int_N^\infty f$. For $\sum 1/n^2$ with $N = 10$, the tail lies between $\frac1{11} \approx 0.0909$ and $\frac1{10}$; its true value is about $0.0952$. (The full sum is $\pi^2/6$, Euler's solution of the Basel problem.)

**Ratio test.** Suppose $a_n > 0$ and $\frac{a_{n+1}}{a_n} \to \rho$.
- If $\rho < 1$ the series converges.
- If $\rho > 1$ it diverges.
- If $\rho = 1$ the test says **nothing**.

*Proof of the first case.* Choose $r$ with $\rho < r < 1$. For all $n \ge N$, $a_{n+1} \le r\, a_n$, so $a_{N + j} \le a_N r^j$. The tail is bounded by a convergent geometric series, so the series converges. (If $\rho > 1$ the terms eventually increase, so they do not tend to 0.) The test is a comparison with a geometric series, which is why it works so well for terms involving $n!$ and $c^n$, and why it is useless for $p$-series: $\frac{1/(n+1)^p}{1/n^p} \to 1$ for every $p$, convergent or not.

::: viz steps | The ratio test on the series of n squared over 2 to the n. Step through, and before each step say what you expect it to show.
**The ratio.** With $a_n = n^2/2^n$, $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{2^{n+1}} \cdot \dfrac{2^n}{n^2} = \dfrac12\left(1 + \dfrac1n\right)^2.$
--- step
**The limit.** As $n \to \infty$ this tends to $\rho = \frac12 < 1$, so the series converges. Notice that the ratio is above $\frac12$ for every finite $n$: at $n = 1$ it is $2$, at $n = 2$ it is $\frac98$, and it first drops below 1 at $n = 3$, where it is $\frac89$.
--- step
**Why the comparison works.** Pick $r = \frac34$. Once $\frac12(1 + \frac1n)^2 \le \frac34$, which holds for $n \ge 5$, each term is at most $\frac34$ of the one before, so the tail from $n = 5$ is at most $a_5(1 + \frac34 + \frac9{16} + \cdots) = 4a_5$.
--- step
**The actual sum.** Differentiating the geometric series $\sum x^n = \frac1{1-x}$ twice and recombining gives $\sum_{n \ge 1} n^2 x^n = \frac{x(1 + x)}{(1 - x)^3}$, so at $x = \frac12$ the sum is $\frac{\frac12 \cdot \frac32}{\frac18} = 6$. (Similarly $\sum n/2^n = 2$.) The ratio test told us the sum exists; power series told us its value.
:::

**Alternating series test.** If $b_n$ decreases to 0, then $\sum (-1)^{n+1} b_n = b_1 - b_2 + b_3 - \cdots$ converges, and the error after $N$ terms is at most the first omitted term, $b_{N+1}$. *Idea of proof:* the even partial sums increase, the odd ones decrease, each odd partial sum exceeds each even one, and consecutive partial sums differ by $b_n \to 0$, so they squeeze together to a limit. Example: $1 - \frac12 + \frac13 - \cdots = \ln 2$. After 10 terms the partial sum is about $0.6456$, within $b_{11} = \frac1{11} \approx 0.091$ of $\ln 2 \approx 0.6931$ as promised; this series converges far too slowly to be a good way of computing $\ln 2$.

**Absolute and conditional convergence.** $\sum a_n$ converges **absolutely** if $\sum |a_n|$ converges. Absolute convergence implies convergence (apply comparison to $0 \le a_n + |a_n| \le 2|a_n|$). A series that converges but not absolutely, like the alternating harmonic series, converges **conditionally**, and conditional convergence is fragile: Riemann's rearrangement theorem says its terms can be reordered to sum to any value you like. Absolutely convergent series can be rearranged and multiplied freely. This has a computational echo: adding floating-point numbers in a different order gives a different answer, and summing a conditionally convergent series numerically is asking for trouble.

**A method for convergence questions.** (1) Do the terms tend to 0? If not, divergent; stop. (2) Factorials or powers $c^n$? Ratio test. (3) A rational or algebraic expression in $n$? Limit comparison with a $p$-series. (4) Logarithms, or a function you can integrate? Integral test. (5) Signs alternate? Test absolute convergence first; if that fails, try the alternating series test.

# Power series and Taylor's theorem
**Power series.** A power series is $\sum_{n \ge 0} c_n x^n$. For each $x$ it is a series of numbers, which may or may not converge.

**Radius of convergence.** There is an $R$ with $0 \le R \le \infty$ such that the series converges absolutely for $|x| < R$ and diverges for $|x| > R$; at $|x| = R$ anything can happen. When $\left|\frac{c_{n+1}}{c_n}\right| \to L$, the ratio test applied to $|c_n x^n|$ gives ratio $L|x|$, so $R = 1/L$ (with $R = \infty$ if $L = 0$). For example, $\sum x^n/n$ has $R = 1$; at $x = 1$ it is the harmonic series (divergent), and at $x = -1$ it is minus the alternating harmonic series (convergent). Inside its radius a power series can be differentiated and integrated term by term, and the results have the same radius (proved in analysis). That is what licensed the differentiation of the geometric series in the visual above.

**Taylor polynomials.** The degree-$n$ Taylor polynomial of $f$ at $a$ is the unique polynomial of degree at most $n$ whose value and first $n$ derivatives at $a$ match those of $f$:
$$T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k.$$
(Differentiate $(x - a)^k$ exactly $k$ times and you get $k!$; that is where the factorials come from.) With $a = 0$ this is a **Maclaurin** polynomial. $T_1$ is the tangent line from the linear-approximation view of the derivative; $T_2$ adds the curvature.

**Taylor's theorem with the Lagrange remainder.** If $f$ has $n + 1$ continuous derivatives on an interval containing $a$ and $x$, then
$$f(x) = T_n(x) + R_n(x), \qquad R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$$
for some $\xi$ between $a$ and $x$. In particular, if $|f^{(n+1)}| \le M$ between $a$ and $x$, then
$$|f(x) - T_n(x)| \le \frac{M\,|x - a|^{n+1}}{(n + 1)!}.$$
For $n = 0$ this is exactly the mean value theorem; Taylor's theorem is its higher-order generalisation. Here is a derivation by repeated integration by parts, which gives an exact integral form of the remainder first.

::: viz steps | Taylor's theorem from the fundamental theorem of calculus, one integration by parts at a time. At each step, predict the next term before revealing it.
**Start from the FTC.** $f(x) = f(a) + \displaystyle\int_a^x f'(t)\,dt.$ This is Taylor's theorem with $n = 0$, remainder in integral form.
--- step
**Integrate by parts once.** Take $u = f'(t)$ and $v = -(x - t)$, so $v' = 1$. Then $\displaystyle\int_a^x f'(t)\,dt = \big[-(x - t)f'(t)\big]_a^x + \int_a^x (x - t) f''(t)\,dt = f'(a)(x - a) + \int_a^x (x - t)f''(t)\,dt.$
--- step
**Again.** With $u = f''(t)$ and $v = -\frac{(x - t)^2}{2}$: $\displaystyle\int_a^x (x - t)f''(t)\,dt = \frac{f''(a)}{2}(x - a)^2 + \int_a^x \frac{(x - t)^2}{2} f'''(t)\,dt.$
--- step
**The pattern, by induction.** After $n$ steps, $f(x) = T_n(x) + R_n(x)$ with $R_n(x) = \displaystyle\int_a^x \frac{(x - t)^n}{n!} f^{(n+1)}(t)\,dt.$ Each step moves one derivative onto $f$ and one power onto $(x - t)$, and the boundary term at $t = a$ is the next Taylor term.
--- step
**From integral to Lagrange form.** The weight $\frac{(x - t)^n}{n!}$ does not change sign between $a$ and $x$, so by the mean value theorem for integrals $R_n(x) = f^{(n+1)}(\xi)\displaystyle\int_a^x \frac{(x - t)^n}{n!}\,dt = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$ for some $\xi$ between $a$ and $x$. $\blacksquare$
:::

**The standard Maclaurin series.** Each comes from computing derivatives at 0, and each equals its function wherever the remainder tends to 0.
- $e^x = \sum_{n \ge 0} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \cdots$ for all $x$. Every derivative of $e^x$ is $e^x$, bounded by $e^{|x|}$ between 0 and $x$, so $|R_n(x)| \le e^{|x|}\frac{|x|^{n+1}}{(n+1)!} \to 0$ for every fixed $x$, because factorials beat powers.
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ and $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$ for all $x$ (every derivative is bounded by 1).
- $\frac{1}{1 - x} = \sum_{n \ge 0} x^n$ for $|x| < 1$ (the geometric series).
- $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ for $-1 < x \le 1$ (integrate $\frac1{1+t} = \sum (-t)^n$ term by term from 0 to $x$).
- $(1 + x)^\alpha = \sum_{n \ge 0} \binom{\alpha}{n} x^n$ for $|x| < 1$, where $\binom{\alpha}{n} = \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}$: the binomial series, valid for any real $\alpha$, which you met for generating functions.

::: viz plot x=-7:7 y=-3:3 | The sine curve and its Maclaurin polynomial. Slide N from 1 upwards: the polynomial jumps to degree 3, 5, 7, 9 and 11 as N passes each odd number. Watch the region of good agreement grow by roughly the same width each time, and notice that outside it the polynomial shoots off to infinity, because any polynomial must. For a fixed x, the error is at most |x| to the power N + 2 divided by (N + 2) factorial for odd N, since every derivative of sine is at most 1 in size.
y = sin(x)
p = x - (N >= 3)*x^3/6 + (N >= 5)*x^5/120 - (N >= 7)*x^7/5040 + (N >= 9)*x^9/362880 - (N >= 11)*x^11/39916800
param N = 3 [1, 11]
:::

**Using the remainder: a guaranteed approximation.** To compute $\sin(0.5)$ with $T_3(x) = x - x^3/6$: $T_3(0.5) = 0.479167$ (to six places). Since $\sin$ has $T_3 = T_4$ (the $x^4$ coefficient is 0), use $R_4$: every derivative is bounded by 1, so the error is at most $\frac{0.5^5}{5!} \approx 0.000260$. The true value is $0.479426$, so the actual error is about $0.000259$: the bound is almost exact, because the first omitted term $x^5/120$ is the dominant part of the error.

**A second view of the hardest idea.** Students often confuse "the Taylor polynomial is a good approximation near $a$" with "the Taylor series converges to $f$". They are different claims. Taylor's theorem is a statement about a **fixed degree** $n$ as $x \to a$: the error is $O(|x - a|^{n+1})$. Convergence of the series is a statement about a **fixed $x$** as $n \to \infty$, and it can fail. The function $f(x) = e^{-1/x^2}$ (with $f(0) = 0$) has every derivative zero at 0, so its Maclaurin series is identically 0 and converges everywhere, but to the wrong function at every $x \ne 0$. And $\ln(1 + x)$ has derivatives of every order at $x = 2$, but its Maclaurin series diverges there because $R = 1$. The remainder estimate is the tool that tells you which situation you are in.

**Big-O notation for Taylor expansions.** Writing $e^x = 1 + x + \frac{x^2}{2} + O(x^3)$ as $x \to 0$ packs Taylor's theorem into one line: the error is bounded by a constant times $|x|^3$ for small $x$. This notation is the same $O$ as in algorithm analysis, but the limit is $x \to 0$ rather than $n \to \infty$, and this is used all the time to evaluate limits: $\frac{e^x - 1 - x}{x^2} = \frac{x^2/2 + O(x^3)}{x^2} \to \frac12$, with no need for L'Hôpital.

# Approximation at work: Newton's method and computing functions
**Newton's method.** To solve $f(x) = 0$, replace $f$ near the current guess $x_k$ by its tangent line $f(x_k) + f'(x_k)(x - x_k)$ and solve that instead:
$$x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}.$$
For $\sqrt 2$, take $f(x) = x^2 - 2$, giving $x_{k+1} = \frac{x_k}{2} + \frac{1}{x_k}$ (the Babylonian method). From $x_0 = 1$ the iterates are $1.5$, $1.416667$, $1.4142157$, $1.41421356237$, with errors about $0.086$, $0.0025$, $2.1 \times 10^{-6}$ and $1.6 \times 10^{-12}$. The number of correct digits roughly doubles each step.

**Why: quadratic convergence from Taylor's theorem.** Let $r$ be the root and $e_k = x_k - r$. Expand $f$ about $x_k$ with the Lagrange remainder of order 2:
$$0 = f(r) = f(x_k) + f'(x_k)(r - x_k) + \tfrac12 f''(\xi_k)(r - x_k)^2.$$
Divide by $f'(x_k)$ and rearrange: $x_k - \frac{f(x_k)}{f'(x_k)} - r = \frac{f''(\xi_k)}{2f'(x_k)}(x_k - r)^2$, that is,
$$e_{k+1} = \frac{f''(\xi_k)}{2 f'(x_k)}\, e_k^2.$$
So near a root where $f' \ne 0$, the new error is proportional to the **square** of the old one. If $|f''/(2f')| \le C$ near the root and $C|e_0| < 1$, the errors fall like $(C|e_0|)^{2^k}/C$. When $f'(r) = 0$ (a repeated root) the argument breaks and convergence becomes merely linear; and from a bad starting point Newton's method can wander off or cycle. Both are classic exam points.

**How a library computes $e^x$.** Taylor's theorem gives the recipe and the error budget. Using $T_n$ at $x = 1$, the remainder is at most $\frac{e}{(n+1)!} < \frac{3}{(n+1)!}$; to guarantee error below $10^{-10}$ we need $(n + 1)! > 3 \times 10^{10}$, which first happens at $n = 13$. Real libraries first use **range reduction**: write $x = m\ln 2 + r$ with $|r| \le \frac12\ln 2$, so $e^x = 2^m e^r$, where multiplying by $2^m$ is exact in binary floating point and the series for $e^r$ needs far fewer terms because $|r|$ is small. Polynomials are then evaluated by Horner's rule, $c_0 + x(c_1 + x(c_2 + \cdots))$, which needs only $n$ multiplications. The lesson on numerical methods and floating point takes this further.

**Exponential approximations in probability.** Three facts from this lesson do a great deal of work later.
- $1 - x \le e^{-x}$ for all $x$ (proved above), so $\prod_{i=1}^{k-1}\left(1 - \frac{i}{m}\right) \le \exp\!\left(-\frac{k(k-1)}{2m}\right)$: the birthday bound in one line.
- $\left(1 - \frac{1}{n}\right)^n \to e^{-1}$, and more generally $\left(1 + \frac{a}{n}\right)^n \to e^a$. *Proof:* $n\ln(1 + a/n) = n\left(\frac{a}{n} + O(1/n^2)\right) = a + O(1/n) \to a$, by the Taylor expansion of $\ln(1 + x)$, and $\exp$ is continuous. For $n = 100$, $(0.99)^{100} \approx 0.3660$, close to $1/e \approx 0.3679$. This is the probability that a particular bin stays empty when $n$ balls are thrown into $n$ bins.
- $\ln(1 + x) \le x$, the logarithmic form of the first inequality, used to bound products by sums.

Pause and predict: with $m = 10^6$ hash slots, roughly how many random keys make a collision more likely than not? Using the bound, set $k^2/(2m) \approx \ln 2$, so $k \approx \sqrt{2m\ln 2} \approx 1177$.

# How calculus and series are assessed at university
At MIT, 18.01 is assessed by weekly problem sets, unit exams and a final; Cambridge Natural Sciences Part IA Mathematics by supervision work and two three-hour papers, with Course A and the more demanding Course B; German *Analysis* courses by weekly *Übungsblätter* that must be passed to sit the *Klausur*. The question types are consistent across these.

**Typical tasks, and a method for each.**
- *Differentiate from first principles, or prove a rule.* Write the difference quotient, simplify until $h$ can be cancelled or a known limit appears, and say which limit facts you used.
- *Use the MVT to prove an inequality*, such as $\frac{x}{1+x} \le \ln(1 + x) \le x$ for $x > 0$. Apply the MVT to the function on $[0, x]$, write the derivative at the unknown point $c$, and bound it using $0 < c < x$.
- *Evaluate a limit.* Identify the indeterminate form; prefer Taylor expansions with $O(\cdot)$ when several terms cancel; use L'Hôpital when the derivatives are simpler; for $1^\infty$, $0^0$ or $\infty^0$ forms take logarithms first.
- *Bound a sum by integrals*, typically to show something is $\Theta(n\log n)$ or to estimate a harmonic sum. Draw the rectangles, decide whether $f$ is increasing or decreasing, and write both bounds.
- *Determine convergence* of several series, often absolutely, conditionally or not at all. Follow the method in the series section and **name the test** you used, including checking its conditions (positivity, monotonicity, limit of the ratio).
- *Find a Taylor series and its radius of convergence*, often by combining known series (substitution, multiplication, term-by-term integration) rather than computing derivatives.
- *Approximate with a guaranteed error*: write $T_n$, bound the next derivative on the interval, and solve the remainder inequality for $n$.

**What markers look for.** Conditions stated before a theorem is used ("$f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, so by the MVT…"); the name of each convergence test; inequalities in the right direction; and, for approximations, an error **bound**, not just a comparison with a calculator value.

# Worked examples
::: example d1 | An optimisation with the product and chain rules
Find the maximum value of $f(x) = x^2 e^{-3x}$ for $x \ge 0$, and justify that it is a maximum.
--- solution
By the product and chain rules, $f'(x) = 2x e^{-3x} - 3x^2 e^{-3x} = x e^{-3x}(2 - 3x)$.

Since $e^{-3x} > 0$, $f'(x) = 0$ only at $x = 0$ and $x = \frac23$. For $0 < x < \frac23$, $f'(x) > 0$; for $x > \frac23$, $f'(x) < 0$. So $f$ increases on $[0, \frac23]$ and decreases on $[\frac23, \infty)$, and $x = \frac23$ gives the global maximum on $x \ge 0$.

The maximum value is $f(\frac23) = \frac49 e^{-2} \approx 0.0601$.

**Comment.** The sign analysis of $f'$ uses the MVT consequence "$f' > 0$ on an interval implies increasing", which justifies a **global** maximum; a second-derivative test would only show a local one. Also note $f(x) \to 0$ as $x \to \infty$ (exponential beats polynomial), consistent with the picture.
:::

::: example d2 | Limits and growth rates
(a) Find $\lim_{x \to 0} \dfrac{e^x - 1 - x}{x^2}$ in two ways.

(b) Show that $\lim_{n \to \infty} n^{1/n} = 1$.

(c) Put in increasing order of growth: $(\ln n)^3$, $n^{0.5}$, $n/\ln n$, $1.01^n$.
--- solution
(a) **By L'Hôpital.** The form is $0/0$. Differentiating, $\frac{e^x - 1}{2x}$, still $0/0$; again, $\frac{e^x}{2} \to \frac12$. **By Taylor.** $e^x = 1 + x + \frac{x^2}{2} + O(x^3)$, so the fraction is $\frac{x^2/2 + O(x^3)}{x^2} = \frac12 + O(x) \to \frac12$. The limit is $\frac12$.

(b) The form is $\infty^0$, so take logarithms: $\ln n^{1/n} = \frac{\ln n}{n}$, of the form $\infty/\infty$. By L'Hôpital, $\frac{1/n}{1} \to 0$. Since $\exp$ is continuous, $n^{1/n} \to e^0 = 1$.

(c) $(\ln n)^3 \ll n^{0.5}$, because $\frac{(\ln n)^3}{n^{0.5}} = \left(\frac{\ln n}{n^{1/6}}\right)^3 \to 0$ (log beats no positive power). $n^{0.5} \ll n/\ln n$, because $\frac{n^{0.5}}{n/\ln n} = \frac{\ln n}{n^{0.5}} \to 0$. And $n/\ln n \ll n \ll 1.01^n$ (exponential beats polynomial). So the order is $(\ln n)^3,\ n^{0.5},\ n/\ln n,\ 1.01^n$.

**Comment.** In (c), raising $\frac{\ln n}{n^{1/6}}$ to the third power is the standard trick for powers of logarithms: reduce to the basic limit $\ln n / n^\varepsilon \to 0$ rather than applying L'Hôpital three times.
:::

::: example d2 | A Taylor approximation with a guaranteed error
Use the Maclaurin polynomial of degree 3 for $\ln(1 + x)$ to estimate $\ln 1.1$, and give a bound on the error that does not use a calculator value of $\ln 1.1$.
--- solution
$T_3(x) = x - \frac{x^2}{2} + \frac{x^3}{3}$, so $T_3(0.1) = 0.1 - 0.005 + 0.000333\ldots = 0.095333$ (to six places).

**Error bound.** $f(x) = \ln(1 + x)$ has $f^{(4)}(x) = -\frac{6}{(1 + x)^4}$. For $0 \le \xi \le 0.1$, $|f^{(4)}(\xi)| \le 6$. By the Lagrange remainder,
$$|R_3(0.1)| \le \frac{6}{4!}(0.1)^4 = \frac{(0.1)^4}{4} = 0.000025.$$
So $\ln 1.1 = 0.095333 \pm 0.000025$.

**Alternative.** For $0 < x \le 1$ the series is alternating with decreasing terms, so the error is at most the first omitted term, $\frac{x^4}{4} = 0.000025$: the same bound by the alternating series test.

**Check.** The true value is $0.0953102$, so the actual error is about $0.0000232$, inside the bound.
:::

::: example d3 | Three convergence decisions
Decide whether each series converges absolutely, converges conditionally, or diverges. Name each test and check its conditions.

(a) $\displaystyle\sum_{n \ge 1} \frac{n!}{n^n}$ (b) $\displaystyle\sum_{n \ge 2} \frac{1}{n \ln n}$ (c) $\displaystyle\sum_{n \ge 1} \frac{(-1)^n}{\sqrt n}$
--- solution
(a) **Ratio test** (positive terms, factorials). 
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!} = \frac{n^n}{(n+1)^n} = \left(1 + \frac1n\right)^{-n} \to e^{-1} < 1.$$
So the series converges, and since the terms are positive, absolutely.

(b) **Integral test.** $f(x) = \frac{1}{x\ln x}$ is positive and decreasing on $[2, \infty)$ (both $x$ and $\ln x$ increase). With $u = \ln x$, $du = dx/x$:
$$\int_2^R \frac{dx}{x \ln x} = \ln\ln R - \ln\ln 2 \to \infty.$$
So the series diverges. (The ratio test is useless here: the ratio tends to 1.) It diverges astonishingly slowly: the partial sums grow like $\ln \ln n$.

(c) **Absolute convergence fails**: $\sum \frac{1}{\sqrt n}$ is a $p$-series with $p = \frac12 \le 1$, so it diverges. **Alternating series test**: $b_n = \frac1{\sqrt n}$ is positive, decreasing and tends to 0, so the series converges. Hence it converges **conditionally**.

**Comment.** Part (b) is the classic trap: $\frac{1}{n\ln n}$ is "nearly" $\frac1n$ but smaller, so comparison with $\frac1n$ points the wrong way (smaller than a divergent series proves nothing), and comparison with $\frac1{n^{1+\varepsilon}}$ also points the wrong way (eventually $\frac1{n\ln n}$ is the larger). Only the integral test settles it.
:::

::: example d3 | Newton's method, with numbers and a proof
(a) Write down Newton's iteration for $f(x) = x^3 - 2x - 5$ and compute $x_1, x_2$ from $x_0 = 2$.

(b) For $f(x) = x^2 - 2$ show that the errors satisfy $e_{k+1} = \dfrac{e_k^2}{2x_k}$ exactly, and deduce that for $x_0 = 1$ every iterate after the first exceeds $\sqrt2$ and the errors at least square at each step once they are below 1.
--- solution
(a) $f'(x) = 3x^2 - 2$, so $x_{k+1} = x_k - \dfrac{x_k^3 - 2x_k - 5}{3x_k^2 - 2}$. From $x_0 = 2$: $f(2) = -1$, $f'(2) = 10$, so $x_1 = 2.1$. Then $f(2.1) = 9.261 - 4.2 - 5 = 0.061$ and $f'(2.1) = 11.23$, so $x_2 = 2.1 - \frac{0.061}{11.23} \approx 2.094568$. (The root is $2.0945515\ldots$: already six correct significant figures. This is the equation Newton himself used to illustrate the method.)

(b) $x_{k+1} = x_k - \frac{x_k^2 - 2}{2x_k} = \frac{x_k^2 + 2}{2x_k}$. Then
$$x_{k+1} - \sqrt2 = \frac{x_k^2 - 2\sqrt2 x_k + 2}{2x_k} = \frac{(x_k - \sqrt2)^2}{2x_k}.$$
So $e_{k+1} = \frac{e_k^2}{2x_k}$ exactly. For any $x_k > 0$ the right side is $\ge 0$, so $x_1, x_2, \ldots \ge \sqrt2$ (strictly, since no iterate equals $\sqrt 2$ exactly). Then $2x_k \ge 2\sqrt2 > 1$ for $k \ge 1$, so $e_{k+1} < e_k^2$: once an error is below 1 it at least squares every step. With $x_0 = 1$: $x_1 = 1.5$, $e_1 \approx 0.0858$, then $e_2 \approx 0.00245$, $e_3 \approx 2.1 \times 10^{-6}$.

**Comment.** This is the general formula $e_{k+1} = \frac{f''(\xi)}{2f'(x_k)}e_k^2$ with $f'' = 2$ constant, so here it holds with no unknown $\xi$.
:::

::: stretch | Why e is irrational, and how fast its series converges
(a) Let $s_n = \sum_{k=0}^{n} \frac{1}{k!}$. Using Taylor's theorem, show that $0 < e - s_n < \frac{3}{(n+1)!}$.

(b) Improve this to $0 < e - s_n < \frac{1}{n!\,n}$ by comparing the tail with a geometric series.

(c) Suppose $e = p/q$ with positive integers $p, q$. By multiplying $e - s_q$ by $q!$, obtain a contradiction, and so prove that $e$ is irrational.

(d) How many terms of the series guarantee $e$ to 10 decimal places according to the bound in (b)?
--- solution
(a) By Taylor's theorem for $e^x$ at $x = 1$, $e - s_n = \frac{e^\xi}{(n+1)!}$ for some $\xi \in (0, 1)$. Since $1 < e^\xi < e < 3$, we get $0 < e - s_n < \frac{3}{(n+1)!}$. (That $e < 3$ follows from (b) with $n = 1$: $e < 2 + 1 = 3$; there is no circularity because (b) does not use a numerical value of $e$.)

(b) The tail is $\sum_{k > n} \frac{1}{k!} = \frac{1}{(n+1)!}\left(1 + \frac{1}{n+2} + \frac{1}{(n+2)(n+3)} + \cdots\right) < \frac{1}{(n+1)!}\sum_{j \ge 0}\frac{1}{(n+1)^j} = \frac{1}{(n+1)!}\cdot\frac{n+1}{n} = \frac{1}{n!\,n}.$ The inequality is strict because the comparison is strict from the second term on.

(c) If $e = p/q$, then $q!(e - s_q) = q!\cdot\frac{p}{q} - \sum_{k=0}^{q}\frac{q!}{k!}$. Each term is an integer (since $q \mid q!$ and $k! \mid q!$ for $k \le q$), so $q!(e - s_q)$ is an integer. But by (b), $0 < q!(e - s_q) < \frac{1}{q} \le 1$. There is no integer strictly between 0 and 1: contradiction. So $e$ is irrational. $\blacksquare$

(d) We need $\frac{1}{n!\,n} < 0.5 \times 10^{-10}$, that is $n!\,n > 2 \times 10^{10}$. Now $12! \times 12 \approx 5.7 \times 10^9$, too small, and $13! \times 13 \approx 8.1 \times 10^{10}$, enough. So $n = 13$, which means the 14 terms $k = 0, 1, \ldots, 13$.

**Comment.** The proof works because the series converges so fast that $q!$ times the tail is less than 1. The same idea, with more effort, proves $\pi$ and $e^2$ irrational; it is a model for Tripos and STEP questions in which an estimate does the work of a proof.
:::

# Common mistakes
- **Treating the divergence test as a convergence test.** $a_n \to 0$ is necessary, not sufficient: $\sum 1/n$ diverges.
- **Using the ratio test when the limit is 1** and concluding anything. For every $p$-series the ratio tends to 1.
- **Comparing in the wrong direction.** Being smaller than a divergent series, or larger than a convergent one, proves nothing.
- **Applying L'Hôpital to a form that is not $0/0$ or $\infty/\infty$**, or differentiating the quotient $f/g$ with the quotient rule instead of differentiating $f$ and $g$ separately.
- **Forgetting the conditions of the MVT or the integral test** (continuity on the closed interval, differentiability inside; positivity and monotonicity of $f$).
- **Confusing "Taylor polynomial approximates $f$ near $a$" with "Taylor series converges to $f$".** The remainder decides; $e^{-1/x^2}$ and $\ln(1 + x)$ at $x = 2$ are the warnings.
- **Using a calculator value as an error bound.** An approximation question asks for a bound from the remainder, not a comparison with the true value.
- **Off-by-one errors in the integral method**: check which rectangles lie above the curve, and whether the integral runs to $n$ or $n + 1$.
- **Forgetting that the radius of convergence says nothing at $|x| = R$**: endpoints must be tested separately.
- **Writing $\log$ without a base** when constants matter: $\log_2 n = \ln n / \ln 2 \approx 1.44 \ln n$.

# Exam technique
- For a limit, first name the indeterminate form. If two or more Taylor terms will cancel, expand with $O(\cdot)$; it is usually faster and less error-prone than repeated L'Hôpital.
- For a convergence question, write the test's name and verify each of its hypotheses in one line before applying it. Markers award marks for the conditions.
- For a sum, sketch the rectangles. Thirty seconds of sketch prevents the off-by-one errors that cost most marks here.
- For an approximation "to $d$ decimal places", the target error is $0.5 \times 10^{-d}$. Solve the remainder inequality explicitly for $n$, and show the two neighbouring values of $n$ (one fails, one works).
- In an MVT inequality proof, the unknown point $c$ is your friend: write the derivative at $c$, then use only $a < c < b$ to bound it.
- Keep exact forms ($\frac49 e^{-2}$) until the final line, then give a decimal if asked.

# Board notes
- **MIT 18.01 (Single Variable Calculus)**: Units 1 to 4 cover differentiation, applications including the MVT and Newton's method, the definite integral and techniques of integration; Unit 5, *Exploring the infinite*, covers L'Hôpital's rule, improper integrals and Taylor series. MIT's *Mathematics for Computer Science* (6.1200) covers sums, the integral method and Stirling's formula in its chapter on sums and asymptotics.
- **Cambridge**: Computer Science students take Natural Sciences Part IA Mathematics. Course A covers the integral as the limit of a sum, methods of integration, power series and a statement of Taylor's theorem; Course B adds convergence of series with the comparison and ratio tests. Rigorous analysis (the definitions behind the limits used here) is in *Real analysis essentials*.
- **Stanford**: Math 19 to 21 (single-variable calculus through series) are prerequisites for CS; CS109 and CS161 use the integral method and harmonic numbers directly.
- **German and Chinese programmes**: *Analysis für Informatiker* (for example at TUM) and Tsinghua's calculus courses prove the theorems in this lesson with full $\varepsilon$-$\delta$ rigour in the first semester; expect more proofs and fewer routine calculations than in the American courses.
- **A level**: Mathematics covers the rules, first principles for simple functions, substitution and parts, and geometric series; Further Mathematics adds Maclaurin series and improper integrals. Proofs of the rules, the MVT, convergence tests, remainders and the integral method for sums are university material.

# Connections
- *Real analysis essentials: limits and convergence*: the $\varepsilon$-$\delta$ definitions and proofs of the facts assumed here (extreme value theorem, monotone convergence, term-by-term differentiation).
- *Multivariable calculus*: the linear-approximation view of the derivative becomes the gradient and the Jacobian; Taylor's theorem becomes the Hessian test; Newton's method becomes the basis of second-order optimisation.
- *Recurrences* and *Counting and generating functions*: power series, the geometric series and the binomial series are the engine of generating functions; harmonic numbers solve the quicksort recurrence.
- *Probability for computer science*: $1 - x \le e^{-x}$ gives the birthday and union-style bounds; $(1 - 1/n)^n \to 1/e$ appears in balls and bins and Bloom filters.
- *Numerical methods and floating point*: range reduction, Horner's rule, convergence order and rounding error.
- Algorithms: the $\Omega(n \log n)$ lower bound for comparison sorting via Stirling; harmonic numbers in union-find and quicksort.

# Summary
- $f'(a) = \lim_{h\to0}\frac{f(a+h) - f(a)}{h}$, equivalently the best linear approximation $f(a + h) = f(a) + f'(a)h + o(h)$. Product and chain rules follow from it.
- Rolle and the MVT turn local information into global: $f' = 0 \Rightarrow$ constant, $|f'| \le M \Rightarrow |f(b) - f(a)| \le M|b - a|$. Key inequality: $1 + x \le e^x$.
- L'Hôpital (for $0/0$ and $\infty/\infty$) proves $\ln n \ll n^\varepsilon \ll c^n$, but crossovers can be astronomically late.
- FTC links integrals and antiderivatives; substitution and parts are the chain and product rules backwards; $\int_1^\infty x^{-p}$ converges exactly when $p > 1$.
- Integral method: $\ln(n + 1) \le H_n \le 1 + \ln n$; $\ln n! = n\ln n - n + O(\ln n)$; Stirling $n! \sim \sqrt{2\pi n}(n/e)^n$; sorting needs about $n\log_2 n - 1.44n$ comparisons.
- Series are limits of partial sums. Tests: divergence (necessary only), comparison, integral ($\sum n^{-p}$ converges iff $p > 1$), ratio (silent at 1), alternating (error at most the next term). Absolute implies convergent; conditional is fragile.
- Taylor: $f = T_n + R_n$, $R_n = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$. Standard series for $e^x$, $\sin$, $\cos$, $\frac1{1-x}$, $\ln(1+x)$, $(1+x)^\alpha$, with their radii.
- Newton's method: $e_{k+1} = \frac{f''(\xi)}{2f'(x_k)}e_k^2$, quadratic convergence at a simple root.

# Sources
- MIT OpenCourseWare 18.01SC *Single Variable Calculus* (Fall 2010), syllabus and units: Unit 1 (differentiation, definition and basic rules), Unit 2 Parts B and C (Newton's method; the mean value theorem), Unit 3 (the definite integral and the fundamental theorems), Unit 4 Part B (integration by parts) and Unit 5 (L'Hôpital's rule, improper integrals; Part B, Taylor series, Sessions 98 and 99).
- G. Strang, *Calculus* (MIT OpenCourseWare RES.18-001, free online textbook), Chapter 2 (derivatives), Chapter 3 (applications, including the mean value theorem and Newton's method), Chapter 5 (integrals), Chapter 7 (techniques of integration) and Chapter 10 (infinite series: convergence tests, Taylor series, power series).
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J, 2017 edition, free PDF via MIT OpenCourseWare), Chapter 14 (sums and asymptotics: the integral method, harmonic numbers, products and Stirling's formula, asymptotic notation).
- University of Cambridge, Natural Sciences Tripos Part IA Mathematics schedules (Courses A and B, Mathematical Methods I: calculus, series and Taylor's theorem), the course taken by Cambridge Computer Science students.
- Grant Sanderson (3Blue1Brown), *Essence of Calculus*, chapters on derivatives, the fundamental theorem and Taylor series, for the visual intuition behind the secant and Taylor visuals.
- T. Cormen, C. Leiserson, R. Rivest and C. Stein, *Introduction to Algorithms* (3rd edition), Appendix A (summations, bounding sums by integrals) and Section 8.1 (the lower bound for comparison sorting).
- Every number in this lesson (harmonic numbers and their bounds, Stirling ratios, the $n^{0.1}$ versus $\ln n$ crossover, the Taylor estimates of $\sin 0.5$, $\ln 1.1$ and $e$ with their remainder bounds, the tail of $\sum 1/n^2$, the sums $\sum n^2/2^n = 6$ and $\sum n/2^n = 2$, the Newton iterates and errors, the limits, the optimisation in the first worked example, and every question answer) was checked by running Python, with SymPy for exact limits, sums and integrals.

# Retrieval
Q: State the definition of $f'(a)$ and its linear-approximation form.
A: $f'(a) = \lim_{h \to 0}\frac{f(a+h) - f(a)}{h}$; equivalently $f(a+h) = f(a) + f'(a)h + \varepsilon(h)h$ with $\varepsilon(h) \to 0$.

Q: State the mean value theorem and its hypotheses.
A: If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then $f'(c) = \frac{f(b) - f(a)}{b - a}$ for some $c \in (a, b)$.

Q: Which forms does L'Hôpital's rule apply to?
A: Only $0/0$ and $\infty/\infty$ (other forms must first be rewritten as one of these, for example by taking logarithms).

Q: Bounds on the harmonic number $H_n$ from the integral method.
A: $\ln(n + 1) \le H_n \le 1 + \ln n$; and $H_n - \ln n \to \gamma \approx 0.5772$.

Q: Stirling's formula.
A: $n! \sim \sqrt{2\pi n}\,(n/e)^n$ (the ratio tends to 1); more crudely $\ln n! = n\ln n - n + O(\ln n)$.

Q: For which $p$ does $\sum 1/n^p$ converge?
A: Exactly when $p > 1$ (integral test). $p = 1$ is the divergent harmonic series.

Q: What does the ratio test conclude when the limit of $a_{n+1}/a_n$ is 1?
A: Nothing: the series may converge or diverge.

Q: Lagrange form of the Taylor remainder.
A: $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}$ for some $\xi$ between $a$ and $x$.

Q: Radius of convergence of the Maclaurin series of $\ln(1 + x)$, and what happens at the endpoints.
A: $R = 1$; it converges at $x = 1$ (to $\ln 2$, conditionally) and diverges at $x = -1$.

Q: Newton's method error relation.
A: $e_{k+1} = \frac{f''(\xi_k)}{2f'(x_k)}e_k^2$: quadratic convergence at a simple root ($f'(r) \ne 0$).

Q: The inequality that turns products into exponentials.
A: $1 + x \le e^x$ for all real $x$, so $1 - x \le e^{-x}$.

# Questions
::: q mcq d1 id=svc-01 sec=1
Which of the following is the main reason calculus is used in the analysis of algorithms?
- [ ] Algorithms are continuous processes, so their running times are differentiable functions.
- [x] Running times are often sums, and integrals give tight two-sided bounds on sums in one step.
- [ ] Computers evaluate every function by differentiating it.
- [ ] Big-O notation is defined using derivatives.
--- explanation
The integral method bounds sums such as $H_n$ and $\ln n!$ directly. Running times are functions of a discrete $n$, not differentiable processes; computers evaluate functions with polynomials (from Taylor series), not by differentiating; and big-O is defined by inequalities, not derivatives (though limits help to prove big-O facts).
:::

::: q numeric d1 id=svc-02 sec=2 answer=0.25 tol=0.0001
Using the definition of the derivative, the difference quotient of $f(x) = \sqrt{x}$ at $a = 4$ simplifies to $\dfrac{1}{\sqrt{4 + h} + 2}$. What is $f'(4)$?
--- explanation
Multiply $\frac{\sqrt{4+h} - 2}{h}$ by $\frac{\sqrt{4+h} + 2}{\sqrt{4+h} + 2}$ to get $\frac{h}{h(\sqrt{4+h}+2)}$; as $h \to 0$ this tends to $\frac{1}{4} = 0.25$, matching $\frac{1}{2\sqrt x}$ at $x = 4$.
:::

::: q mcq d2 id=svc-03 sec=2
Why does the proof of the chain rule use the linear-approximation form of the derivative instead of writing $\frac{f(g(a+h)) - f(g(a))}{g(a+h) - g(a)}\cdot\frac{g(a+h) - g(a)}{h}$?
- [ ] Because the linear-approximation form gives a different, more general rule.
- [ ] Because $f$ might not be continuous.
- [x] Because $g(a + h) - g(a)$ can be zero for arbitrarily small $h$, so the first fraction may be undefined.
- [ ] Because the product of two limits need not equal the limit of the product.
--- explanation
If $g$ is constant near $a$, or oscillates through $g(a)$ (as $x^2\sin(1/x)$ does near 0), the "multiply and divide" step divides by zero. The rule is the same either way, so the first option is wrong; $f$ is differentiable at $g(a)$ and hence continuous there; and the product of limits does equal the limit of the product when both exist.
:::

::: q mcq d2 id=svc-04 sec=3
The function $f(x) = |x|$ on $[-1, 1]$ has $f(-1) = f(1)$, but there is no $c$ with $f'(c) = 0$. Which hypothesis of Rolle's theorem fails?
- [ ] Continuity on $[-1, 1]$.
- [x] Differentiability on $(-1, 1)$.
- [ ] The condition $f(a) = f(b)$.
- [ ] None: Rolle's theorem is false for this function.
--- explanation
$|x|$ is continuous everywhere and does satisfy $f(-1) = f(1) = 1$, but it is not differentiable at $0$, which lies in the open interval. Rolle's theorem is true; its hypotheses are simply not all met, so it makes no promise here.
:::

::: q numeric d2 id=svc-05 sec=3 answer=0.5 tol=0.0001
Evaluate $\displaystyle\lim_{x \to 0}\frac{1 - \cos x}{x^2}$.
--- explanation
$\cos x = 1 - \frac{x^2}{2} + O(x^4)$, so $\frac{1 - \cos x}{x^2} = \frac12 + O(x^2) \to \frac12$. L'Hôpital twice gives $\frac{\sin x}{2x} \to \frac{\cos x}{2} \to \frac12$.
:::

::: q mcq d2 id=svc-06 sec=3
Which statement about $\ln n$ and $n^{0.1}$ is correct?
- [ ] $\ln n > n^{0.1}$ for all $n \ge 3$, so $\ln n$ grows faster.
- [ ] $n^{0.1} > \ln n$ for all $n \ge 3$.
- [x] $\ln n / n^{0.1} \to 0$, yet $\ln n > n^{0.1}$ for every $n$ from about 3.1 up to about $3.4 \times 10^{15}$.
- [ ] The two grow at the same rate because both are "almost constant".
--- explanation
L'Hôpital gives $\frac{\ln n}{n^{0.1}} \to 0$, so $n^{0.1}$ eventually wins, which rules out the first option. But the crossover is at about $3.43 \times 10^{15}$, so the second option is false for all practical $n$. They do not grow at the same rate: their ratio tends to 0, not to a constant.
:::

::: q mcq d1 id=svc-07 sec=4
Integration by parts is obtained by integrating which rule?
- [ ] The chain rule.
- [x] The product rule.
- [ ] The quotient rule.
- [ ] The mean value theorem.
--- explanation
Integrating $(uv)' = u'v + uv'$ gives $\int uv' = uv - \int u'v$. Substitution comes from the chain rule; the quotient rule is the product rule combined with the chain rule; the MVT gives uniqueness of antiderivatives up to a constant, not integration by parts.
:::

::: q numeric d2 id=svc-08 sec=4 answer=0.5 tol=0.0001
Evaluate the improper integral $\displaystyle\int_1^\infty \frac{dx}{x^3}$.
--- explanation
With $p = 3 > 1$, $\int_1^\infty x^{-p}dx = \frac{1}{p - 1} = \frac12$. Directly: $\left[-\frac{1}{2x^2}\right]_1^R = \frac12 - \frac{1}{2R^2} \to \frac12$.
:::

::: q mcq d2 id=svc-09 sec=5
For a **decreasing** positive function $f$, which inequality is correct?
- [x] $\displaystyle\int_1^{n+1} f(x)\,dx \le \sum_{k=1}^n f(k) \le f(1) + \int_1^n f(x)\,dx$
- [ ] $\displaystyle\sum_{k=1}^n f(k) \le \int_1^{n+1} f(x)\,dx$
- [ ] $\displaystyle f(1) + \int_1^n f(x)\,dx \le \sum_{k=1}^n f(k)$
- [ ] $\displaystyle\sum_{k=1}^n f(k) = \int_1^n f(x)\,dx$ exactly.
--- explanation
On $[k, k+1]$, $f(k+1) \le f(x) \le f(k)$. Left-endpoint rectangles lie above the curve, giving the lower bound on the sum by $\int_1^{n+1}$; right-endpoint rectangles below it give the upper bound. The second and third options reverse these; the last is false (for $f = 1/x$, $H_n \ne \ln n$).
:::

::: q numeric d2 id=svc-10 sec=5 answer=7.485 tol=0.002
Estimate $H_{1000} = \sum_{k=1}^{1000}\frac1k$ to three decimal places using $H_n \approx \ln n + \gamma$ with $\gamma = 0.5772$.
--- explanation
$\ln 1000 = 6.9078$, so $H_{1000} \approx 7.4850$. The exact value is $7.48547$; the next correction term is $\frac{1}{2n} = 0.0005$. Either way, $7.485$ to three decimal places.
:::

::: q mcq d3 id=svc-11 sec=5
A loop runs $\sum_{k=1}^{n}\lfloor\log_2 k\rfloor$ steps. Which is the tightest correct statement?
- [ ] The total is $\Theta(n)$, since $\log_2 k$ grows so slowly.
- [x] The total is $n\log_2 n - O(n)$, so it is $\Theta(n \log n)$.
- [ ] The total is $\Theta(\log^2 n)$.
- [ ] The total is $\Theta(n^2)$.
--- explanation
$\sum \log_2 k = \log_2 n! = n\log_2 n - O(n)$ by the integral method (or Stirling), and the floors change each term by less than 1, so by at most $n$ overall. "Grows slowly" does not make a sum of $n$ terms linear: half the terms exceed $\log_2(n/2) = \log_2 n - 1$. $\Theta(\log^2 n)$ would be the sum over only $\log n$ terms, and $\Theta(n^2)$ overestimates.
:::

::: q mcq d1 id=svc-12 sec=6
The terms of a series tend to 0. What can you conclude?
- [ ] The series converges.
- [ ] The series converges absolutely.
- [x] Nothing yet: the series may converge or diverge.
- [ ] The series diverges.
--- explanation
$a_n \to 0$ is necessary for convergence but not sufficient. $\sum 1/n^2$ converges and $\sum 1/n$ diverges, and both have terms tending to 0.
:::

::: q mcq d2 id=svc-13 sec=6
Which series converges?
- [ ] $\displaystyle\sum_{n\ge1}\frac{n}{n^2 + 1}$
- [x] $\displaystyle\sum_{n\ge1}\frac{\sqrt n}{n^2 + 1}$
- [ ] $\displaystyle\sum_{n\ge2}\frac{1}{\ln n}$
- [ ] $\displaystyle\sum_{n\ge1}\frac{2^n}{n^3}$
--- explanation
$\frac{\sqrt n}{n^2+1}$ behaves like $n^{-3/2}$, a convergent $p$-series ($p = 1.5$), by limit comparison. $\frac{n}{n^2+1}$ behaves like $\frac1n$ (divergent). $\frac{1}{\ln n} > \frac1n$ for $n \ge 2$, so it diverges by comparison. $\frac{2^n}{n^3} \to \infty$, so it fails the divergence test.
:::

::: q numeric d2 id=svc-14 sec=6 answer=2 tol=0.0001
Find the sum $\displaystyle\sum_{n\ge1}\frac{n}{2^n}$.
--- explanation
Differentiate $\sum_{n\ge0}x^n = \frac1{1-x}$ to get $\sum n x^{n-1} = \frac{1}{(1-x)^2}$, so $\sum n x^n = \frac{x}{(1-x)^2}$. At $x = \frac12$: $\frac{1/2}{1/4} = 2$. This is the expected number of fair coin tosses up to and including the first head.
:::

::: q numeric d2 id=svc-15 sec=7 answer=3 tol=0
What is the radius of convergence of $\displaystyle\sum_{n\ge0}\frac{x^n}{3^n(n+1)}$?
--- explanation
$\left|\frac{c_{n+1}}{c_n}\right| = \frac{3^n(n+1)}{3^{n+1}(n+2)} \to \frac13$, so $R = 3$.
:::

::: q mcq d2 id=svc-16 sec=7
The function $f(x) = e^{-1/x^2}$ (with $f(0) = 0$) has $f^{(n)}(0) = 0$ for every $n$. What does this show?
- [ ] Its Maclaurin series diverges for every $x \ne 0$.
- [ ] Taylor's theorem is false for this function.
- [x] A function can have a Maclaurin series that converges everywhere but equals the function only at 0.
- [ ] The function is not differentiable at 0.
--- explanation
The Maclaurin series is identically 0, which converges everywhere, but $f(x) > 0$ for $x \ne 0$. Taylor's theorem still holds: the remainder $R_n(x) = f(x)$ for every $n$, and it simply does not tend to 0. The function is differentiable infinitely often at 0, with all derivatives 0.
:::

::: q numeric d2 id=svc-17 sec=7 answer=0.00026 tol=0.00001
Bound the error in approximating $\sin(0.5)$ by $0.5 - \frac{0.5^3}{6}$, using the Lagrange remainder of order 4 (give the bound to two significant figures).
--- explanation
$T_3 = T_4$ for $\sin$, and $|\sin^{(5)}| \le 1$, so the error is at most $\frac{0.5^5}{5!} = \frac{0.03125}{120} \approx 0.00026$. The actual error is $0.000259$.
:::

::: q mcq d2 id=svc-18 sec=8
Newton's method is applied to $f(x) = (x - 1)^2$, which has a repeated root at 1. What happens to the error?
- [ ] It squares at each step, as for any root.
- [x] It halves at each step: convergence is only linear.
- [ ] The method fails immediately because $f'(1) = 0$.
- [ ] It doubles at each step, so the method diverges.
--- explanation
$x_{k+1} = x_k - \frac{(x_k - 1)^2}{2(x_k - 1)} = x_k - \frac{x_k - 1}{2}$, so $e_{k+1} = \frac{e_k}{2}$. Quadratic convergence needs $f'(r) \ne 0$. The iteration never evaluates $f'$ at the root itself (unless it lands there exactly), so it does not fail at once, and the error shrinks rather than grows.
:::

::: q numeric d2 id=svc-19 sec=8 answer=1.41421568627 tol=0.0000001
Starting from $x_0 = 1$, compute $x_3$ for Newton's method on $x^2 - 2$ (that is, $x_{k+1} = x_k/2 + 1/x_k$). Give at least eight decimal places.
--- explanation
$x_1 = 1.5$, $x_2 = \frac{17}{12} \approx 1.4166667$, $x_3 = \frac{577}{408} \approx 1.41421569$. Its error is about $2.1 \times 10^{-6}$.
:::

::: q mcq d2 id=svc-20 sec=8
Why does a library computing $e^x$ first write $x = m\ln 2 + r$ with $|r| \le \frac12\ln 2$?
- [ ] Because the Taylor series for $e^x$ diverges for $|x| > \ln 2$.
- [x] Because $e^x = 2^m e^r$, multiplying by $2^m$ is exact in binary floating point, and far fewer Taylor terms are needed for small $|r|$.
- [ ] Because $\ln 2$ is rational.
- [ ] Because Horner's rule only works on $[-1, 1]$.
--- explanation
The remainder $\frac{e^{|r|}|r|^{n+1}}{(n+1)!}$ is tiny for small $|r|$ with few terms, and scaling by a power of 2 only changes the exponent field. The series for $e^x$ converges for every $x$ (infinite radius); $\ln 2$ is irrational; Horner's rule works for any $x$.
:::

::: q mcq d1 id=svc-21 sec=9
A question asks: "Determine whether $\sum (-1)^n n/(n^2+1)$ converges absolutely, conditionally, or not at all." What must a full answer include?
- [ ] Only the final classification.
- [ ] A numerical computation of the first 100 partial sums.
- [x] A test showing $\sum n/(n^2+1)$ diverges (so not absolutely), and the alternating series test with its conditions checked (so conditionally).
- [ ] The ratio test, since it decides every series.
--- explanation
Markers want each test named with its hypotheses verified: limit comparison with $\frac1n$ shows absolute convergence fails; $b_n = \frac{n}{n^2+1}$ is decreasing for $n \ge 1$ and tends to 0, so the alternating series test gives convergence. Partial sums prove nothing; the ratio test gives limit 1 here and decides nothing.
:::

::: q written d2 id=svc-22 sec=3 marks=5
Use the mean value theorem to prove that $\dfrac{x}{1 + x} < \ln(1 + x) < x$ for all $x > 0$.
--- markscheme
- B1: applies the MVT to $f(t) = \ln(1 + t)$ on $[0, x]$, noting $f$ is continuous on $[0, x]$ and differentiable on $(0, x)$.
- M1: obtains $\frac{\ln(1 + x) - 0}{x} = \frac{1}{1 + c}$ for some $c \in (0, x)$.
- M1: uses $0 < c < x$ to bound $\frac{1}{1+x} < \frac{1}{1 + c} < 1$.
- A1: multiplies by $x > 0$ to get both inequalities.
- A1: clear conclusion with strict inequalities justified.
--- model
Let $f(t) = \ln(1 + t)$, which is continuous on $[0, x]$ and differentiable on $(0, x)$ with $f'(t) = \frac{1}{1 + t}$. By the mean value theorem there is $c \in (0, x)$ with
$$\frac{\ln(1 + x) - \ln 1}{x - 0} = \frac{1}{1 + c}.$$
Since $0 < c < x$, we have $1 < 1 + c < 1 + x$, so $\frac{1}{1 + x} < \frac{1}{1 + c} < 1$. Hence $\frac{1}{1 + x} < \frac{\ln(1 + x)}{x} < 1$, and multiplying by $x > 0$ gives $\frac{x}{1 + x} < \ln(1 + x) < x$. $\blacksquare$
--- explanation
The unknown point $c$ is bounded using only $0 < c < x$. Applied with $x = 1/k$ this gives $\frac{1}{k+1} < \ln\frac{k+1}{k} < \frac1k$, and summing over $k$ gives the harmonic bounds again.
:::

::: q written d3 id=svc-23 sec=5 marks=6
(a) Use the integral method to prove that for $n \ge 1$, $\ln(n + 1) \le H_n \le 1 + \ln n$.

(b) Let $D_n = H_n - \ln n$. Show that $D_n$ is decreasing and bounded below by 0, and deduce that $\lim D_n$ exists.
--- markscheme
- M1: for decreasing $f(x) = 1/x$, states $\frac{1}{k+1} \le \int_k^{k+1}\frac{dx}{x} \le \frac1k$.
- A1: sums to get $\ln(n+1) \le H_n$ (left inequality summed for $k = 1..n$).
- A1: sums the right inequality for $k = 1..n-1$ and adds 1 to get $H_n \le 1 + \ln n$.
- M1: computes $D_{n+1} - D_n = \frac{1}{n+1} - \ln\frac{n+1}{n}$ and shows it is $\le 0$ using $\frac{1}{n+1} \le \int_n^{n+1}\frac{dx}{x}$.
- B1: $D_n \ge \ln(n+1) - \ln n > 0$ from part (a).
- A1: invokes the monotone convergence theorem (decreasing and bounded below) to conclude the limit exists.
--- model
(a) For $k \le x \le k + 1$, $\frac{1}{k+1} \le \frac1x \le \frac1k$; integrating over $[k, k+1]$ gives $\frac1{k+1} \le \ln(k+1) - \ln k \le \frac1k$. Summing the right inequality for $k = 1, \ldots, n$: $\ln(n+1) \le H_n$. Summing the left for $k = 1, \ldots, n - 1$: $H_n - 1 \le \ln n$, so $H_n \le 1 + \ln n$.

(b) $D_{n+1} - D_n = \frac{1}{n+1} - (\ln(n+1) - \ln n) \le 0$ by the left inequality with $k = n$. So $D_n$ is decreasing. By (a), $D_n \ge \ln(n+1) - \ln n > 0$. A decreasing sequence bounded below converges (monotone convergence), so $\gamma = \lim D_n$ exists, and $0 \le \gamma \le D_1 = 1$. (Numerically $\gamma \approx 0.5772$.)
--- explanation
This is the rigorous version of the staircase picture: $D_n$ is the total area of the gaps between the upper staircase and the curve up to $n$, which only grows, minus the last rectangle.
:::

::: q written d3 id=svc-24 sec=7 marks=6
(a) Write down the Maclaurin series for $\frac{1}{1 + t^2}$ and state where it converges.

(b) By integrating term by term, find the Maclaurin series of $\arctan x$ and its radius of convergence.

(c) Using the alternating series bound, how many terms of the series at $x = 1$ guarantee $\frac{\pi}{4}$ to within $10^{-3}$? Comment on whether this is a good way to compute $\pi$.
--- markscheme
- B1: $\frac{1}{1+t^2} = \sum_{n\ge0}(-1)^n t^{2n}$ for $|t| < 1$ (geometric series with ratio $-t^2$).
- M1: integrates term by term from 0 to $x$, justified inside the radius.
- A1: $\arctan x = \sum_{n\ge0}\frac{(-1)^n x^{2n+1}}{2n+1}$, radius 1.
- M1: error after $N$ terms at most $\frac{1}{2N+1}$; requires $\frac{1}{2N+1} \le 10^{-3}$.
- A1: $N = 500$ terms (since $2N + 1 \ge 1000$ needs $N \ge 499.5$).
- B1: comments that convergence is far too slow; faster methods (Machin-type formulae with small $x$) are used in practice.
--- model
(a) Geometric series with ratio $-t^2$: $\frac{1}{1+t^2} = 1 - t^2 + t^4 - \cdots$, valid for $|t| < 1$.

(b) For $|x| < 1$, $\arctan x = \int_0^x\frac{dt}{1+t^2} = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots = \sum_{n\ge0}\frac{(-1)^n x^{2n+1}}{2n+1}$, with radius of convergence 1 (term-by-term integration preserves the radius). At $x = 1$ it converges by the alternating series test, and by Abel's theorem its sum is $\arctan 1 = \frac\pi4$.

(c) After $N$ terms the error is at most the next term, $\frac{1}{2N+1}$. We need $2N + 1 \ge 1000$, so $N = 500$ terms. This is a very poor method: each extra correct digit costs ten times as many terms. Machin's formula $\frac\pi4 = 4\arctan\frac15 - \arctan\frac1{239}$ uses $x = \frac15$ and $\frac1{239}$, where the terms shrink geometrically.
--- explanation
Part (c) illustrates the difference between a series converging and converging usefully: the radius tells you it works, the remainder tells you the cost.
:::

::: q mcq d2 id=svc-25 sec=2 kind=detail
Which function is continuous at 0 but not differentiable there?
- [ ] $x^2$
- [x] $|x|$
- [ ] $\sin x$
- [ ] $e^x$
--- explanation
The secant gradients of $|x|$ at 0 are $+1$ from the right and $-1$ from the left, so no limit exists. The others are differentiable everywhere. Differentiable implies continuous, never the reverse.
:::

::: q mcq d2 id=svc-26 sec=3 kind=detail
What is $\displaystyle\lim_{x\to0^+} x\ln x$, and where is this used?
- [ ] $-\infty$; it is why $\log 0$ is undefined.
- [x] $0$; it justifies taking $0 \log 0 = 0$ in the entropy formula.
- [ ] $1$; it is the base case of Stirling's formula.
- [ ] It does not exist, because $\ln x$ is undefined at 0.
--- explanation
Write it as $\frac{\ln x}{1/x}$ ($\infty/\infty$ form) and apply L'Hôpital: $\frac{1/x}{-1/x^2} = -x \to 0$. A one-sided limit can exist even when the function is undefined at the point itself.
:::

::: q numeric d2 id=svc-27 sec=5 kind=detail answer=0.9917 tol=0.0002
To four decimal places, what is the ratio of Stirling's approximation $\sqrt{2\pi n}(n/e)^n$ to $n!$ when $n = 10$ (the value quoted in the lesson)?
--- explanation
$\sqrt{20\pi}(10/e)^{10} \approx 3{,}598{,}696$ and $10! = 3{,}628{,}800$, so the ratio is about $0.9917$. The relative error is close to $\frac{1}{12n} \approx 0.0083$.
:::

::: q mcq d2 id=svc-28 sec=6 kind=detail
After 10 terms of $1 - \frac12 + \frac13 - \cdots$, what does the alternating series test guarantee about the error in approximating $\ln 2$?
- [ ] It is at most $\frac{1}{10}$.
- [x] It is at most $\frac{1}{11}$, the first omitted term.
- [ ] It is at most $\frac{1}{2^{10}}$.
- [ ] Nothing, because the series converges only conditionally.
--- explanation
The bound is the first omitted term, $b_{11} = \frac1{11}$; the actual error is about $0.0475$. Conditional convergence does not stop the alternating series bound from holding; $\frac1{2^{10}}$ would be a geometric rate this series does not have.
:::

::: q mcq d2 id=svc-29 sec=6 kind=detail
Riemann's rearrangement theorem says that the terms of which kind of series can be reordered to give any sum?
- [ ] Every convergent series.
- [ ] Every absolutely convergent series.
- [x] Every conditionally convergent series of real numbers.
- [ ] Every divergent series.
--- explanation
Conditionally convergent series have positive and negative parts that each diverge, which is what allows any target to be reached. Absolutely convergent series give the same sum in every order.
:::

::: q numeric d2 id=svc-30 sec=8 kind=detail answer=13 tol=0
Using the bound $|e - T_n(1)| < \frac{3}{(n+1)!}$, what is the smallest degree $n$ that guarantees an error below $10^{-10}$?
--- explanation
$\frac{3}{13!} \approx 4.8 \times 10^{-10}$ (fails for $n = 12$) and $\frac{3}{14!} \approx 3.4 \times 10^{-11}$ (works for $n = 13$).
:::

::: q mcq d2 id=svc-31 sec=9 kind=detail
In a Cambridge Natural Sciences Part IA question you are asked to approximate a value "and justify the accuracy of your answer". What is expected?
- [ ] The approximation and a calculator value showing they agree.
- [x] The approximation and an explicit upper bound on the error, from the remainder term or the alternating series test.
- [ ] Only the number of terms used.
- [ ] A statement that Taylor series always converge.
--- explanation
Justifying accuracy means proving a bound, not checking against a known answer. Taylor series do not always converge, and the number of terms alone says nothing about the error.
:::
