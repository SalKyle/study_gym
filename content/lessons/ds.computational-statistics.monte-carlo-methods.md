---
id: ds.computational-statistics.monte-carlo-methods
title: Monte Carlo methods
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Express a probability, mean or integral as an expectation and estimate it by averaging simulated draws.
- Prove that the Monte Carlo estimator is unbiased, find its variance, and use the central limit theorem to give a standard error and confidence interval.
- Choose the number of simulations needed for a target precision, and explain why the error falls like $1/\sqrt N$ whatever the dimension.
- Generate random variables by the inverse transform and by rejection sampling, and prove that both methods are correct.
- Reduce Monte Carlo variance with antithetic variables, control variates and importance sampling, and recognise when importance sampling fails.
- Plan, run and report a simulation study (aims, data-generating mechanism, estimands, methods, performance measures), including Monte Carlo standard errors.
- Write reproducible Monte Carlo code in Python with NumPy's `Generator` and `SeedSequence`, and compute Monte Carlo p-values correctly.

# Prerequisites
- Expectation and variance, including $\operatorname{Var}(\bar X) = \sigma^2/n$ for independent draws.
- The law of large numbers and the central limit theorem.
- Cumulative distribution functions and their inverses; probability density functions.
- Basic Python with NumPy (arrays, vectorised operations).

# Why Monte Carlo
Many quantities in statistics are integrals that cannot be done by hand. The probability that a test statistic exceeds its observed value under the null hypothesis, the expected error of an estimator, the posterior mean of a parameter, the power of an experiment with 30 mice per group, the chance that a clustering pipeline recovers the right number of cell types: each is an expectation of some function of random variables, and each is usually hopeless to compute exactly.

**Monte Carlo methods** answer such questions by simulation. If $\theta = \mathbb E[h(X)]$, draw $X_1, \dots, X_N$ independently from the distribution of $X$ and estimate
$$\hat\theta_N = \frac1N \sum_{i=1}^N h(X_i).$$
The law of large numbers guarantees that $\hat\theta_N \to \theta$, and the central limit theorem tells us how far off we are likely to be. That is the whole idea, and everything else in this lesson is about doing it efficiently, correctly and reproducibly.

The name comes from the casino in Monaco. Stanislaw Ulam, John von Neumann and Nicholas Metropolis developed the method in the 1940s at Los Alamos to study neutron diffusion, a problem whose integrals were too hard for analysis but easy to simulate one particle at a time.

You have already used Monte Carlo even if you did not call it that. A **permutation test** estimates a p-value by shuffling labels thousands of times. The **bootstrap** estimates a standard error by resampling. **Markov chain Monte Carlo** (the next lesson) samples from posterior distributions. **Power calculations** for complicated designs are done by simulating many experiments. In single-cell genomics, methods are benchmarked by simulating count matrices where the truth is known.

Where is it examined? In university computational statistics modules (estimators, error analysis, inverse transform, rejection sampling, importance sampling and variance reduction are standard content), in Data 8 style courses (simulation as the main tool of inference), and in project work, where the skill being tested is designing and reporting a simulation study so that someone else can trust and reproduce it.

The hardest idea in this lesson is **importance sampling**: why sampling from the "wrong" distribution can be far better than sampling from the right one, and why it can also fail silently. It gets a visual, a numerical example and a theoretical explanation.

Pause and predict: to halve the Monte Carlo error of an estimate, how many times more simulations do you need: 2, 4 or 10?

# The Monte Carlo estimator
Start with a quantity we know, so that we can check the method. Let $U \sim \text{Uniform}(0, 1)$. Then
$$\mathbb E[e^U] = \int_0^1 e^u \, du = e - 1 \approx 1.71828.$$
Monte Carlo turns this integral into an average. Draw $U_1, \dots, U_N$ uniformly and compute $\hat\theta_N = \frac1N\sum e^{U_i}$.

More generally, any integral $\int_a^b g(x)\,dx$ can be written as $(b - a)\,\mathbb E[g(U)]$ with $U \sim \text{Uniform}(a, b)$, and any integral $\int g(x) f(x)\,dx$ against a density $f$ is $\mathbb E_f[g(X)]$. Probabilities are expectations of indicators: $P(X \in A) = \mathbb E[\mathbf 1\{X \in A\}]$.

**Unbiasedness.** By linearity of expectation,
$$\mathbb E[\hat\theta_N] = \frac1N \sum_{i=1}^N \mathbb E[h(X_i)] = \frac1N \cdot N\theta = \theta.$$

**Variance.** If $\sigma^2 = \operatorname{Var}(h(X))$ is finite, independence gives
$$\operatorname{Var}(\hat\theta_N) = \frac{1}{N^2}\sum_{i=1}^N \operatorname{Var}(h(X_i)) = \frac{\sigma^2}{N}, \qquad \operatorname{SD}(\hat\theta_N) = \frac{\sigma}{\sqrt N}.$$

**Consistency.** By the strong law of large numbers, $\hat\theta_N \to \theta$ with probability 1 as $N \to \infty$ (this needs only $\mathbb E|h(X)| < \infty$).

**Approximate normality.** By the central limit theorem, $\sqrt N(\hat\theta_N - \theta)/\sigma \xrightarrow{d} N(0, 1)$. In practice $\sigma$ is unknown, so we estimate it by the sample standard deviation $s$ of the values $h(X_i)$, giving the **Monte Carlo standard error** $s/\sqrt N$ and the approximate 95% interval $\hat\theta_N \pm 1.96\, s/\sqrt N$.

For $h(U) = e^U$ we can compute $\sigma^2$ exactly: $\mathbb E[e^{2U}] = (e^2 - 1)/2 \approx 3.1945$, so $\sigma^2 = 3.1945 - (e - 1)^2 = 3.1945 - 2.9525 = 0.2420$ and $\sigma \approx 0.4920$. With $N = 10{,}000$ the standard error is $0.4920/100 \approx 0.0049$.

```python
import numpy as np
rng = np.random.default_rng(2026)

N = 10_000
u = rng.uniform(0, 1, N)
h = np.exp(u)                               # integrand evaluated at uniform points
est = h.mean()
se = h.std(ddof=1) / np.sqrt(N)
print(f"estimate {est:.4f}, SE {se:.4f}, 95% CI ({est - 1.96*se:.4f}, {est + 1.96*se:.4f})")
print(f"exact    {np.e - 1:.4f}")

# the same idea for pi: the fraction of the unit square inside the quarter circle is pi/4
x, y = rng.uniform(size=(2, N))
inside = (x**2 + y**2 <= 1)
pi_hat = 4 * inside.mean()
pi_se = 4 * inside.std(ddof=1) / np.sqrt(N)
print(f"pi estimate {pi_hat:.4f}, SE {pi_se:.4f}")
```

This prints an estimate of 1.7273 with standard error 0.0049 and interval $(1.7176, 1.7369)$, which contains the true value 1.7183, and an estimate of $\pi$ of 3.1588 with standard error 0.0163. The first estimate is almost two standard errors high: that is not a bug, it is what a 95% interval looks like from the inside. About one run in twenty will miss.

The $\pi$ example shows Monte Carlo for a probability. The point $(x, y)$ lands inside the quarter circle with probability $p = \pi/4 \approx 0.785$, so each indicator has variance $p(1-p) \approx 0.169$ and $4 \times$ the indicator has standard deviation $4\sqrt{p(1-p)} \approx 1.642$. With $N = 10{,}000$, the standard error is about $0.0164$, matching the code.

**Why not use a grid?** In one dimension, numerical quadrature (the trapezium rule, Simpson's rule) is far better than Monte Carlo: Simpson's error falls like $N^{-4}$. But a grid with $m$ points per axis in $d$ dimensions needs $m^d$ points. Ten points per axis in 10 dimensions is $10^{10}$ evaluations, and in a posterior with 50 parameters a grid is unthinkable. A rule with error $O(N^{-r})$ in one dimension typically has error $O(N^{-r/d})$ in $d$ dimensions. Monte Carlo's error $\sigma/\sqrt N$ does not depend on $d$ at all; $\sigma$ may grow with the problem, but the rate does not. This is the reason Monte Carlo dominates high-dimensional statistics.

Pause and predict: an estimate based on $N = 2{,}500$ draws has standard error 0.02. What standard error do you expect with $N = 10{,}000$?

(0.01: four times as many draws halves the error.)

# How accurate? Monte Carlo error and choosing N
Every Monte Carlo answer is itself an estimate with sampling error, and that error must be reported. A result such as "the simulated power is 0.83" is incomplete without "(Monte Carlo standard error 0.012, from 1,000 simulated experiments)".

**The square-root law.** Since the standard error is $\sigma/\sqrt N$, the error halves only when $N$ quadruples, and one more decimal place of accuracy costs 100 times the computing. Monte Carlo is a slow method that never gets stuck.

**Choosing $N$ for a target precision.** To reach standard error $\varepsilon$ we need
$$N \ge \frac{\sigma^2}{\varepsilon^2}.$$
Estimate $\sigma$ from a pilot run of a few hundred draws, then compute $N$. For $\mathbb E[e^U]$ with $\sigma^2 = 0.2420$, a standard error of 0.01 needs $N \ge 2{,}421$; a standard error of 0.001 needs $N \ge 242{,}036$.

**Probabilities.** If the quantity is a probability $p$, each draw is an indicator with variance $p(1-p)$, so the standard error is $\sqrt{p(1-p)/N}$. This is largest at $p = 0.5$, which gives a safe worst case: $N = 10{,}000$ always gives a standard error of at most 0.005.

**Relative error and rare events.** For small $p$, what matters is the error relative to $p$:
$$\frac{\sqrt{p(1-p)/N}}{p} \approx \frac{1}{\sqrt{Np}}.$$
To estimate $p$ to within 10% relative standard error you need $Np \approx 100$: about a hundred occurrences of the event. For $p = 10^{-6}$ that is $10^8$ simulations. This is why rare events need the importance sampling of a later section.

**Monte Carlo p-values.** In a permutation or parametric bootstrap test with $B$ simulated statistics, of which $b$ are at least as extreme as the observed one, the recommended p-value is
$$\hat p = \frac{b + 1}{B + 1}.$$
The "+1"s count the observed data set as one of the possible arrangements. They guarantee that $\hat p$ is never zero (a p-value of exactly zero from a finite simulation is always wrong), and they make the test exactly valid: under the null hypothesis the observed statistic is equally likely to have any rank among the $B + 1$ values, so $P(\hat p \le \alpha) \le \alpha$. Phipson and Smyth (2010) showed that omitting the +1 can inflate false positives badly when many tests are done, as in genomics. Choosing $B = 999$ or $9{,}999$ makes $\hat p$ a round number.

::: viz plot x=0.1:20 y=0:0.1 | Monte Carlo standard error $\sigma/\sqrt N$ against N (in thousands of draws). Set s, the standard deviation of a single draw, to 0.49 for the $e^U$ example. Read off the standard error at N = 1 (thousand), then at N = 4: it halves. Then try to get the curve below 0.005 and notice how far right you must go.
SE = s/sqrt(1000*x)
target = 0.005
param s = 0.49 [0.05, 3]
:::

Pause and predict: a permutation test with $B = 999$ finds $b = 0$ permutations as extreme as the data. What p-value should you report?

(0.001, that is $1/1000$, not 0.)

# Generating random variables: the inverse transform
Every Monte Carlo method needs random draws. Computers produce **pseudo-random numbers**: a deterministic algorithm (NumPy's default is PCG64) generates a sequence that passes stringent statistical tests for uniformity and independence. Being deterministic is a feature, because a **seed** makes the sequence reproducible. From uniform draws on $(0, 1)$ we build every other distribution.

**The inverse transform method.** Let $F$ be a continuous, strictly increasing cumulative distribution function, and let $U \sim \text{Uniform}(0, 1)$. Then $X = F^{-1}(U)$ has distribution function $F$.

*Proof.* For any $x$,
$$P(X \le x) = P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x),$$
where the middle step applies the increasing function $F$ to both sides, and the last uses $P(U \le t) = t$ for $t \in [0, 1]$. $\square$

For a general $F$ (with jumps or flat parts) the same result holds with the generalised inverse $F^{-1}(u) = \inf\{x : F(x) \ge u\}$.

**Example: the exponential.** For rate $\lambda$, $F(x) = 1 - e^{-\lambda x}$, so solving $u = 1 - e^{-\lambda x}$ gives
$$X = -\frac{\ln(1 - U)}{\lambda}.$$
Since $1 - U$ is also uniform, $-\ln(U)/\lambda$ works too. With $\lambda = 2$ and $u = 0.3$, $x = -\ln(0.7)/2 \approx 0.178$.

**Discrete distributions.** For a discrete variable with values $x_1 < x_2 < \dots$ and cumulative probabilities $F_k = P(X \le x_k)$, the generalised inverse says: draw $U$ and return the first $x_k$ with $F_k \ge U$. This is exactly how a loaded die is simulated, and `np.searchsorted(np.cumsum(p), u)` implements it.

**Other standard methods.** The normal distribution has no closed-form inverse, so libraries use the Box–Muller transform (two uniforms to two independent normals via polar coordinates) or faster "ziggurat" methods. In practice you call `rng.normal`, `rng.gamma`, `rng.negative_binomial` and so on; the point of learning the inverse transform is to understand what they do and to simulate distributions the library does not have.

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(11)

# inverse transform for Exponential(rate=2): F^{-1}(u) = -ln(1 - u) / 2
u = rng.uniform(size=100_000)
x = -np.log1p(-u) / 2
print("sample mean", x.mean().round(4), "(theory 0.5)")
print("KS test p-value", round(stats.kstest(x, stats.expon(scale=0.5).cdf).pvalue, 3))

# rejection sampling for Beta(2, 2), density f(x) = 6x(1-x), uniform proposal, M = 1.5
M = 1.5
y = rng.uniform(size=150_000)                # proposals from g = Uniform(0, 1)
v = rng.uniform(size=150_000)
keep = v <= 6 * y * (1 - y) / M              # accept with probability f(y) / (M g(y))
s = y[keep]
print("acceptance rate", keep.mean().round(4), "(theory 1/M = 0.6667)")
print("accepted", s.size, "mean", s.mean().round(4), "variance", s.var().round(4), "(theory 0.5 and 0.05)")
```

The exponential draws have mean 0.5001 (theory 0.5), and a Kolmogorov–Smirnov test against the exponential distribution gives $p = 0.8$, no evidence of a mismatch. `np.log1p(-u)` computes $\ln(1 - u)$ accurately when $u$ is tiny. The second half of the code is the subject of the next section.

# Rejection sampling
The inverse transform needs $F^{-1}$. When we only know the density $f$, perhaps only up to a constant, **rejection sampling** (also called accept–reject) still works.

**The algorithm.** Choose a proposal density $g$ that we can sample from, and a constant $M$ with $f(x) \le M g(x)$ for all $x$ (an envelope). Then repeat:

1. draw $Y \sim g$ and $V \sim \text{Uniform}(0, 1)$ independently;
2. if $V \le f(Y)/\{M g(Y)\}$, accept and return $X = Y$; otherwise go back to step 1.

**Why it works (picture first).** The point $(Y, V M g(Y))$ is uniformly distributed under the curve $M g$. Accepting it when it also lies under $f$ leaves a point uniformly distributed under $f$, and the horizontal coordinate of a point uniform under a density curve has that density.

**Why it works (algebra).** For one round,
$$P(Y \le x \text{ and accept}) = \int_{-\infty}^x g(y)\,\frac{f(y)}{M g(y)}\,dy = \frac{F(x)}{M}.$$
Letting $x \to \infty$, $P(\text{accept}) = 1/M$. So
$$P(X \le x) = P(Y \le x \mid \text{accept}) = \frac{F(x)/M}{1/M} = F(x).$$
Since rounds are independent, the accepted value has distribution $F$ exactly. The number of rounds until acceptance is geometric with mean $M$.

Three consequences follow.

- **$M$ is the cost.** On average $M$ proposals are needed per accepted draw, so the envelope should hug $f$ as tightly as possible; the best $M$ is $\sup_x f(x)/g(x)$.
- **Unnormalised densities are fine.** If you know $f$ only up to a constant, $\tilde f = c f$, use $\tilde f \le \tilde M g$; the algorithm is unchanged and the constant never needs to be computed. This matters in Bayesian statistics, where posteriors are known only up to their normalising constant.
- **High dimensions are hard.** In $d$ dimensions the best $M$ typically grows exponentially in $d$, so rejection sampling is a low-dimensional tool. MCMC takes over beyond a few dimensions.

**Example.** The Beta(2, 2) density is $f(x) = 6x(1-x)$ on $[0, 1]$, with maximum $1.5$ at $x = 0.5$. With a uniform proposal, $g(x) = 1$ and $M = 1.5$. The acceptance probability is $1/M = 2/3$, and the code above accepts 66.6% of proposals, giving draws with mean 0.5007 and variance 0.050, matching the Beta(2, 2) values $1/2$ and $1/20$.

::: viz plot x=0:1 y=0:3.2 | Rejection sampling for the Beta(2, 2) density f (the curve) with a uniform proposal: the envelope is the flat line at height M. Proposals are accepted with probability f/M, so the area under f divided by the area under the envelope, 1/M, is the acceptance rate. Lower M towards 1.5 and watch the wasted area shrink; below 1.5 the envelope cuts through the top of f, and the method silently samples the wrong distribution.
f = 6*x*(1 - x)
envelope = M
param M = 2.5 [1, 3]
:::

Pause and predict: if you choose $M = 3$ for the Beta(2, 2) example instead of 1.5, are the accepted draws still exactly Beta(2, 2)? What changes?

(Yes, they are still exact, because $f \le 3g$ still holds. Only the efficiency changes: the acceptance rate drops to $1/3$.)

# Variance reduction: antithetic variables and control variates
Because the error is $\sigma/\sqrt N$, there are two ways to improve it: increase $N$, or reduce $\sigma$. Halving $\sigma$ is worth quadrupling $N$. **Variance reduction** techniques change the estimator so that it has the same expectation but smaller variance.

**Antithetic variables.** If $U$ is uniform, so is $1 - U$. If $h$ is monotone, $h(U)$ and $h(1 - U)$ are negatively correlated: when one is large, the other is small. Averaging them,
$$\hat\theta_{\text{anti}} = \frac{1}{N/2}\sum_{j=1}^{N/2} \frac{h(U_j) + h(1 - U_j)}{2},$$
uses $N$ evaluations of $h$ and has variance
$$\frac{2}{N}\cdot\frac{\sigma^2 + \operatorname{Cov}(h(U), h(1-U))}{2} = \frac{\sigma^2}{N}\big(1 + \rho\big),$$
where $\rho$ is the correlation between $h(U)$ and $h(1 - U)$. With $\rho < 0$, this beats plain Monte Carlo. For $h(u) = e^u$, $\operatorname{Cov}(e^U, e^{1-U}) = \mathbb E[e] - (e - 1)^2 = e - (e-1)^2 \approx -0.2342$, so $\rho \approx -0.968$ and the variance falls by a factor of about 31 for the same number of function evaluations. The trick needs $h$ to be monotone (or nearly so); for a symmetric function such as $h(u) = (u - 0.5)^2$, $h(U) = h(1-U)$ and antithetic pairs are worse than useless, since $\rho = 1$ doubles the variance.

**Control variates.** Suppose a variable $G$ is correlated with $h(X)$ and its mean $\mu_G$ is known exactly. Define
$$Y = h(X) + c\,(G - \mu_G).$$
For any constant $c$, $\mathbb E[Y] = \theta$, because the added term has mean zero. Its variance is
$$\operatorname{Var}(Y) = \sigma^2 + 2c\operatorname{Cov}(h, G) + c^2 \operatorname{Var}(G).$$
This quadratic in $c$ is minimised at
$$c^* = -\frac{\operatorname{Cov}(h, G)}{\operatorname{Var}(G)}, \qquad \operatorname{Var}(Y^*) = \sigma^2(1 - \rho^2),$$
where $\rho$ is the correlation between $h(X)$ and $G$. A control with correlation 0.9 removes 81% of the variance. (The stretch problem asks you to prove this.) In practice $c^*$ is estimated from the same simulations, which is exactly a regression of $h$ on $G$: the control variate estimate is the regression's prediction at $G = \mu_G$.

For $h(U) = e^U$, the obvious control is $G = U$ itself, with known mean $1/2$ and variance $1/12$. One finds $\operatorname{Cov}(e^U, U) = 1 - (e-1)/2 \approx 0.1409$, so $c^* \approx -1.690$, $\rho^2 \approx 0.984$, and the variance falls by a factor of about 61.

**Stratification**, briefly. Split $(0, 1)$ into $m$ equal strata and draw the same number of points in each. This removes the variability in how many points land in each region and never increases variance for proportional allocation. Latin hypercube sampling extends the idea to many dimensions.

```python
import numpy as np
rng = np.random.default_rng(5)
N = 10_000                                   # evaluations of the integrand per method

# plain Monte Carlo
u = rng.uniform(size=N)
plain = np.exp(u)

# antithetic: N/2 pairs (U, 1 - U), average each pair
u2 = rng.uniform(size=N // 2)
pairs = (np.exp(u2) + np.exp(1 - u2)) / 2

# control variate: Y = e^U + c (U - 1/2) with the coefficient estimated from the sample
u3 = rng.uniform(size=N)
h, g = np.exp(u3), u3
c = -np.cov(h, g)[0, 1] / g.var(ddof=1)
cv = h + c * (g - 0.5)

for name, vals in [("plain", plain), ("antithetic", pairs), ("control variate", cv)]:
    print(f"{name:16s} estimate {vals.mean():.5f}  SE {vals.std(ddof=1) / np.sqrt(vals.size):.5f}")
print("c =", round(c, 3), " exact answer", round(np.e - 1, 5))
```

The output is:

| Method | Estimate | Standard error |
|---|---|---|
| Plain | 1.71600 | 0.00493 |
| Antithetic | 1.71837 | 0.00087 |
| Control variate | 1.71904 | 0.00064 |

with estimated $c = -1.688$, close to the theoretical $-1.690$. The standard errors agree with theory ($0.00492$, $0.00088$ and $0.00063$). The control variate's error is about 7.7 times smaller than plain Monte Carlo's, which would otherwise need about 60 times as many draws.

# Importance sampling
Plain Monte Carlo samples where the distribution puts its mass. But sometimes the quantity of interest lives somewhere else. Take $\theta = P(Z > 4)$ for $Z \sim N(0, 1)$. The true value is $3.167 \times 10^{-5}$. With $N = 10{,}000$ standard normal draws you expect about 0.3 exceedances, so you will usually see none and estimate zero. The relative error formula says you need $N \approx 100/p \approx 3.2$ million draws for 10% relative error.

**The idea.** Sample from a different density $q$ that puts mass where it matters, and correct with weights. For any $q$ with $q(x) > 0$ wherever $h(x)p(x) \ne 0$,
$$\theta = \int h(x) p(x)\,dx = \int h(x)\,\frac{p(x)}{q(x)}\,q(x)\,dx = \mathbb E_q\big[h(X)\,w(X)\big], \qquad w(x) = \frac{p(x)}{q(x)}.$$
So draw $X_1, \dots, X_N$ from $q$ and estimate
$$\hat\theta_{\text{IS}} = \frac1N\sum_{i=1}^N h(X_i)\,w(X_i).$$
It is unbiased, by the identity above, and its variance is $\frac1N\big(\mathbb E_q[h^2 w^2] - \theta^2\big)$.

**Three ways to see why it helps.**

*Numerically.* For $P(Z > 4)$, take $q = N(4, 1)$, a normal shifted onto the region of interest. Then about half the draws exceed 4, and each carries weight
$$w(x) = \frac{\phi(x)}{\phi(x - 4)} = \exp\!\Big(-\frac{x^2}{2} + \frac{(x-4)^2}{2}\Big) = e^{-4x + 8},$$
which is tiny (at most $e^{-8} \approx 0.00034$ for $x > 4$), compensating for the fact that we sampled the tail far too often. With $N = 10{,}000$ the estimate below has a relative standard error of about 2%.

*Algebraically.* The variance depends on how constant $h w$ is under $q$. The ideal proposal $q^*(x) \propto |h(x)|p(x)$ makes $h w$ constant for non-negative $h$, giving **zero** variance. It is unusable (its normalising constant is $\theta$ itself), but it tells you what to aim for: a proposal shaped like the integrand, $|h|p$, not like $p$.

*Visually.* The plot below shows the target density and a proposal you can move. Plain Monte Carlo spends almost all its draws where $h = 0$; the shifted proposal spends them where the answer is decided.

::: viz plot x=-4:8 y=0:0.45 | The standard normal density p and a proposal q = N(m, 1). We want the tail area of p beyond x = 4, which is invisible at this scale. Slide m from 0 to 4 and watch the proposal move its mass onto the tail, so that about half of its draws land beyond 4. Push m to 7 and the proposal overshoots: draws are far out where p is negligible, the weights $p/q$ near x = 4 become very large, and the variance rises again.
p = exp(-x^2/2)/sqrt(2*pi)
q = exp(-(x - m)^2/2)/sqrt(2*pi)
param m = 0 [0, 7]
:::

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(8)
N = 10_000
truth = stats.norm.sf(4)

# naive: draw from N(0, 1) and count exceedances
z = rng.standard_normal(N)
naive = (z > 4).mean()

# importance sampling: draw from q = N(4, 1), weight by p(x)/q(x) = exp(-4x + 8)
x = rng.normal(4, 1, N)
w = np.exp(-4 * x + 8)
vals = (x > 4) * w
is_est = vals.mean()
is_se = vals.std(ddof=1) / np.sqrt(N)

print(f"truth {truth:.4e}")
print(f"naive {naive:.4e}  (exceedances: {(z > 4).sum()})")
print(f"IS    {is_est:.4e}  SE {is_se:.2e}  relative SE {is_se / is_est:.3f}")
```

With this seed the naive estimate is exactly 0 (no exceedances at all), while importance sampling gives $3.188 \times 10^{-5}$ with standard error $6.8 \times 10^{-7}$, a relative error of 2.1%, against a truth of $3.167 \times 10^{-5}$.

**When importance sampling fails.** The variance involves $\mathbb E_q[h^2 w^2] = \int h^2 p^2/q\,dx$. If $q$ has **lighter tails** than $hp$, then $p/q$ grows without bound in the tails and this integral can be infinite. The estimator is still unbiased and still converges, but it does so erratically: most of the time it looks stable and too small, and occasionally a single huge weight jumps it. Worse, the sample standard error is also unreliable, so the output can look precise while being wrong. Rule: **the proposal must have tails at least as heavy as the target.** Defensive choices are a $t$ distribution, or a mixture of the target and a shifted proposal.

**Self-normalised importance sampling.** Often $p$ is known only up to a constant (a posterior, for instance). Then use normalised weights:
$$\tilde\theta = \frac{\sum_i w(X_i)\,h(X_i)}{\sum_i w(X_i)},$$
in which any constant in $w$ cancels. This estimator is slightly biased but consistent.

**Effective sample size.** A useful diagnostic for weighted samples is Kish's effective sample size
$$\text{ESS} = \frac{\big(\sum_i w_i\big)^2}{\sum_i w_i^2},$$
which equals $N$ when all weights are equal and 1 when one weight dominates. For weights $1, 2, 3, 4$ it is $100/30 \approx 3.33$ out of 4. The demonstration below estimates $\mathbb E[X^2] = 1$ for $X \sim N(0, 1)$ with three proposals.

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(3)
N = 20_000
x = rng.standard_normal(N)                     # we use these to build proposals with other spreads

def snis_mean_sq(scale):
    """Self-normalised IS estimate of E[X^2] for X ~ N(0,1), proposal N(0, scale^2)."""
    y = scale * x
    logw = stats.norm.logpdf(y) - stats.norm.logpdf(y, scale=scale)
    w = np.exp(logw - logw.max())              # subtract the max for numerical safety
    est = np.sum(w * y**2) / np.sum(w)
    ess = w.sum()**2 / np.sum(w**2)
    return est, ess

for scale in [2.0, 1.0, 0.5]:
    est, ess = snis_mean_sq(scale)
    print(f"proposal sd {scale}: estimate of E[X^2] = {est:.3f} (truth 1), ESS = {ess:.0f} of {N}")
```

The wide proposal (standard deviation 2) gives 1.011 with ESS 13,225. The exact proposal gives ESS 20,000, as it must. The narrow proposal (standard deviation 0.5, lighter tails than the target) gives 0.816, badly wrong, with ESS only 1,996: its weights $\propto e^{3y^2/2}$ blow up in the tails, and for any proposal standard deviation below $1/\sqrt 2$ the weights have infinite variance. Computing weights on the log scale and subtracting the maximum before exponentiating is standard practice to avoid overflow.

Pause and predict: you want $P(X > 10)$ for a $t$ distribution with 3 degrees of freedom. Is a shifted normal proposal $N(10, 1)$ a safe choice?

(No: the normal's tails are much lighter than the $t$'s, so the weights are unbounded beyond 10. Use a shifted $t$ or a heavier-tailed proposal.)

# Simulation studies: testing statistical methods
The most important use of Monte Carlo for a working data scientist is not computing integrals. It is finding out whether a statistical method works: whether a confidence interval covers as often as it claims, whether a test keeps its size, how much power an analysis has, or which of two normalisation methods recovers known structure. Morris, White and Crowther (2019) give a structure for planning such a study, called **ADEMP**.

::: viz steps | Planning a simulation study with ADEMP. Step through, and for each step ask what you would write in the methods section of a report.
**A: Aims.** State the question precisely. Example: "Does the Wald interval for a binomial proportion achieve 95% coverage when $n = 20$ and $p = 0.1$, and does the Wilson interval do better?"
--- step
**D: Data-generating mechanism.** Say exactly how data are simulated, and which factors vary: here $X \sim \text{Binomial}(20, 0.1)$. A full study would vary $n$ and $p$ over a grid.
--- step
**E: Estimands.** Name the true quantity each method targets: here the proportion $p = 0.1$, known because we chose it.
--- step
**M: Methods.** List the methods compared: the Wald interval $\hat p \pm 1.96\sqrt{\hat p(1-\hat p)/n}$ and the Wilson score interval.
--- step
**P: Performance measures.** Choose what to measure and give each a Monte Carlo standard error: coverage (MCSE $\sqrt{c(1-c)/R}$ for $R$ repetitions), bias, empirical standard error, mean squared error, power or size. Choose $R$ so the MCSE is small enough to answer the aim.
--- step
**Then run, check and report.** Set and record the seed, store the simulated estimates (not only summaries), look for failures (non-convergence, infinite values), and report every performance measure with its MCSE.
:::

Here is that study in code.

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(20)

n, p, reps = 20, 0.1, 20_000
x = rng.binomial(n, p, reps)
p_hat = x / n
z = 1.96

# Wald interval
se = np.sqrt(p_hat * (1 - p_hat) / n)
wald = (p_hat - z * se <= p) & (p <= p_hat + z * se)

# Wilson interval
centre = (p_hat + z**2 / (2 * n)) / (1 + z**2 / n)
half = z * np.sqrt(p_hat * (1 - p_hat) / n + z**2 / (4 * n**2)) / (1 + z**2 / n)
wilson = (centre - half <= p) & (p <= centre + half)

for name, hit in [("Wald", wald), ("Wilson", wilson)]:
    cov = hit.mean()
    mcse = np.sqrt(cov * (1 - cov) / reps)
    print(f"{name:6s} coverage {cov:.4f}  (Monte Carlo SE {mcse:.4f})")
```

It reports Wald coverage of 0.876 (MCSE 0.002) and Wilson coverage of 0.954 (MCSE 0.0015). Because there are only 21 possible outcomes here, we can also compute the exact coverages, 0.876 and 0.957, which agree with the simulation to within two Monte Carlo standard errors. The nominal "95%" Wald interval covers less than 88% of the time: when $X = 0$, it collapses to the single point 0, which never contains $p$. This is a classic finding, and a simulation study is how you would discover it for a method nobody has analysed.

**How many repetitions?** For coverage near 0.95, the MCSE is $\sqrt{0.95 \times 0.05/R}$: 0.0069 for $R = 1{,}000$. To get it below 0.005 you need $R \ge 0.0475/0.000025 = 1{,}900$. Decide this before running, from the precision the aim requires.

**Common errors in simulation studies:** using the same seed for every scenario (so scenarios are not independent, which may or may not be intended), reporting no Monte Carlo error, simulating only the easy cases where every method works, and simulating from the very model one of the methods assumes, which tilts the comparison towards it.

# Monte Carlo in genomics and data science
**Permutation and resampling tests.** When the distribution of a statistic is unknown (a difference in median expression, an enrichment score), permuting labels and recomputing gives its null distribution by Monte Carlo. Gene set enrichment analysis (GSEA) uses label or gene permutations; single-cell differential abundance and cluster-stability methods use repeated resampling.

**Simulating single-cell data to benchmark methods.** Tools such as Splatter (Bioconductor) and scDesign simulate count matrices with known cell types, library sizes and dropout, fitted to the features of a real public data set. Analysts then run a normalisation, clustering or differential expression method on many simulated data sets and measure how often it recovers the truth. That is an ADEMP simulation study: the data-generating mechanism is the simulator, the estimands are the known groups or effects, and the performance measures are accuracy, false discovery rate and power.

**Power and sample size.** For complex designs (mixed models with cells nested in donors, say), power formulas do not exist, so power is estimated by simulating many experiments under an assumed effect size and counting how often the analysis detects it. The answer is a proportion with a Monte Carlo standard error like any other.

**Bayesian computation.** Posterior expectations are integrals. When the posterior can be sampled directly, plain Monte Carlo applies; when it can be evaluated only up to a constant in many dimensions, Markov chain Monte Carlo builds a dependent sequence of draws whose averages still converge, with a standard error that accounts for the dependence. Importance sampling also returns here, in methods for comparing Bayesian models by approximate leave-one-out cross-validation (Pareto-smoothed importance sampling, which stabilises exactly the heavy-tailed weights discussed above).

**Stochastic algorithms.** Random initialisation in $k$-means, random projections in UMAP and t-SNE, and stochastic gradient descent all use pseudo-random numbers. The same seeding discipline applies: a clustering result that changes with the seed is telling you something about its stability.

Here is a permutation test with a correct Monte Carlo p-value, on simulated expression values for one gene in two groups of 12 cells.

```python
import numpy as np
rng = np.random.default_rng(99)

# simulated expression of one gene in two groups of 12 cells (public-style toy data)
a = rng.normal(5.0, 1.0, 12)
b = rng.normal(6.0, 1.0, 12)
observed = b.mean() - a.mean()
pooled = np.concatenate([a, b])

B = 9_999
count = 0
for _ in range(B):
    perm = rng.permutation(pooled)
    diff = perm[12:].mean() - perm[:12].mean()
    count += abs(diff) >= abs(observed)
p_value = (count + 1) / (B + 1)                 # never exactly zero
print(f"observed difference {observed:.3f}, exceedances {count}, Monte Carlo p = {p_value:.4f}")
print(f"Monte Carlo SE of p about {np.sqrt(p_value * (1 - p_value) / B):.4f}")

# independent, reproducible streams for parallel workers
streams = [np.random.default_rng(s) for s in np.random.SeedSequence(2026).spawn(4)]
print([round(g.uniform(), 4) for g in streams])
```

It finds an observed difference of 1.131, with 33 of 9,999 permutations at least as extreme, so $\hat p = 34/10{,}000 = 0.0034$ with Monte Carlo standard error about 0.0006.

# Reproducibility, seeds and good practice
Monte Carlo results must be reproducible, or nobody can check them.

- **Use a `Generator`, not the legacy global state.** `rng = np.random.default_rng(seed)` creates an independent generator; pass `rng` into functions rather than calling `np.random.seed` and the old `np.random.rand`. Libraries such as scikit-learn and scanpy accept a `random_state` argument for the same reason.
- **Record the seed** with the results and in the report.
- **Parallel streams.** Giving workers the seeds 1, 2, 3, ... is not guaranteed to produce independent streams. `np.random.SeedSequence(seed).spawn(k)` produces $k$ child seeds designed to give statistically independent streams, as in the last code block.
- **Vectorise.** Drawing arrays and operating on them is often 100 times faster in Python than a loop over single draws, which matters when you need $10^6$ draws.
- **Report Monte Carlo error** for every simulated quantity, and choose $N$ from the precision you need, not by habit.
- **Check against a known answer.** Before trusting a simulation of something unknown, run it on a case with a known answer (as we did with $e - 1$, $\pi$, and the exact binomial coverage).
- **Work on the log scale** for weights and likelihoods, to avoid overflow and underflow; this is the subject of the lesson on numerical stability.
- **Use only public or simulated data** in teaching and portfolio work, and state which.

Pause and predict: two analysts run the same clustering pipeline with different seeds and get 9 and 11 clusters. Is one of them wrong?

(Not necessarily: the result is sensitive to randomness, which is a finding about stability. Report it, and examine stability across many seeds.)

# How this is assessed, and a method for each question type
**"Estimate this quantity by simulation and give its error."** (1) Write the quantity as $\mathbb E[h(X)]$. (2) Say how $X$ is generated. (3) Give the estimator $\frac1N\sum h(X_i)$. (4) Give the standard error $s/\sqrt N$ and a 95% interval. (5) State $N$ and the seed.

**"How many simulations are needed?"** Use $N \ge \sigma^2/\varepsilon^2$, with $\sigma^2 = p(1-p)$ for probabilities. For relative error on a rare event, $N \approx 1/(p\,r^2)$ for relative standard error $r$.

**"Derive a sampler."** For the inverse transform: find $F$, solve $u = F(x)$, prove $P(F^{-1}(U) \le x) = F(x)$. For rejection sampling: find $M = \sup f/g$, state the acceptance rule and the acceptance rate $1/M$, and give the proof via $P(Y \le x, \text{accept}) = F(x)/M$.

**"Reduce the variance."** Name the method; show the new estimator is unbiased; compute or estimate the new variance; compare at equal cost (number of function evaluations).

**"Design a simulation study."** Use ADEMP headings and include Monte Carlo standard errors and the reasoning for the number of repetitions.

Markers reward: unbiasedness shown, not assumed; correct standard errors; fair comparisons at equal cost; reproducibility details; and honest interpretation, including when a method fails.

# Worked examples
::: example d1 | How many draws for a target precision?
You estimate $\theta = \int_0^1 e^x\,dx$ by plain Monte Carlo with uniform draws. Find the variance of a single draw $e^U$ exactly, the standard error for $N = 10{,}000$, and the number of draws needed for a standard error of 0.001.
--- solution
$\mathbb E[e^U] = e - 1$ and $\mathbb E[e^{2U}] = \int_0^1 e^{2u}\,du = \frac{e^2 - 1}{2} \approx 3.19453$.

$\sigma^2 = 3.19453 - (e - 1)^2 = 3.19453 - 2.95249 = 0.24204$, so $\sigma \approx 0.49197$.

For $N = 10{,}000$: SE $= 0.49197/\sqrt{10{,}000} \approx 0.00492$.

For SE $\le 0.001$: $N \ge \sigma^2/0.001^2 = 0.24204/10^{-6} \approx 242{,}036$. **About 242,000 draws.**

Note that 10 times more accuracy cost 24 times more than $N = 10{,}000$; in general one extra decimal place costs 100 times the work.
:::

::: example d2 | Is a permutation p-value reliably below 0.05?
A permutation test uses $B = 999$ random permutations, of which $b = 37$ give a statistic at least as extreme as the observed one. Compute the Monte Carlo p-value and its standard error, and decide whether more permutations are needed to report "significant at 5%" with confidence.
--- solution
$\hat p = (b + 1)/(B + 1) = 38/1000 = 0.038$.

Monte Carlo SE $\approx \sqrt{\hat p(1 - \hat p)/B} = \sqrt{0.038 \times 0.962/999} \approx 0.0060$.

The gap to 0.05 is $0.012$, about 2 standard errors. A different set of 999 permutations could plausibly give a p-value near or above 0.05, so the conclusion is fragile.

With $B = 9{,}999$, the SE would be about $\sqrt{0.038 \times 0.962/9999} \approx 0.0019$, and a p-value near 0.038 would then be about 6 standard errors below 0.05. **Run more permutations before reporting.** Note the "+1"s: they keep the test valid and the p-value away from zero.
:::

::: example d2 | Combining the inverse transform with rejection sampling
The density $f(x) = 3x^2$ on $[0, 1]$ is to be sampled. (a) Derive the inverse transform sampler for it. (b) Instead, use rejection sampling with proposal $g(x) = 2x$ on $[0, 1]$: show how to sample from $g$, find the best $M$, the acceptance rule and the acceptance rate.
--- solution
(a) $F(x) = x^3$, so $u = x^3$ gives $X = U^{1/3}$.

(b) $G(x) = x^2$, so $Y = \sqrt U$ samples from $g$ by the inverse transform.

$f(x)/g(x) = 3x^2/(2x) = 1.5x$, which is largest at $x = 1$, so $M = \sup f/g = 1.5$.

Rule: draw $Y = \sqrt{U_1}$ and $V = U_2$; accept if $V \le f(Y)/(M g(Y)) = 1.5Y/1.5 = Y$.

Acceptance rate $1/M = 2/3$: on average 1.5 proposals per accepted draw.

Compare with a uniform proposal, where $\sup f/1 = 3$ gives acceptance rate only $1/3$: a proposal shaped like the target is twice as efficient. (In this example the inverse transform is simplest of all; rejection sampling earns its keep when $F^{-1}$ is unavailable.)
:::

::: example d3 | A rare event by importance sampling
Let $\theta = P(Z > 4)$ for $Z \sim N(0, 1)$, with $\theta \approx 3.167 \times 10^{-5}$. (a) How many plain Monte Carlo draws are needed for a 10% relative standard error? (b) With proposal $q = N(4, 1)$, find the variance of one importance-sampling term exactly, and the number of draws needed for the same relative error.
--- solution
(a) Plain: relative SE $= \sqrt{\theta(1-\theta)/N}/\theta = 0.1$ gives $N = (1 - \theta)/(0.01\,\theta) \approx 3.16$ million.

(b) Each term is $T = \mathbf 1\{X > 4\}\,w(X)$ with $w(x) = \phi(x)/\phi(x-4) = e^{-4x + 8}$.

Second moment: $\mathbb E_q[T^2] = \int_4^\infty \frac{\phi(x)^2}{\phi(x-4)}\,dx$. The exponent is $-x^2 + \frac{(x-4)^2}{2} = -\frac{(x+4)^2}{2} + 16$, so
$$\mathbb E_q[T^2] = e^{16}\int_4^\infty \phi(x + 4)\,dx = e^{16}\,P(Z > 8) \approx 8.886 \times 10^{6} \times 6.221 \times 10^{-16} \approx 5.528 \times 10^{-9}.$$
Variance: $5.528 \times 10^{-9} - \theta^2 = 5.528 \times 10^{-9} - 1.003 \times 10^{-9} \approx 4.525 \times 10^{-9}$.

Relative SD per term: $\sqrt{4.525 \times 10^{-9}}/\theta \approx 2.124$. For 10% relative SE: $N = 2.124^2/0.01 \approx 451$.

**About 451 draws instead of 3.16 million**, a saving by a factor of about 7,000. The simulation in the lesson ($N = 10{,}000$, relative SE 0.021 $\approx 2.124/100$) confirms it.
:::

::: stretch | The optimal control variate, and when it pays
Let $H = h(X)$ have variance $\sigma_H^2$, and let $G$ have known mean $\mu_G$, variance $\sigma_G^2$ and correlation $\rho$ with $H$.

(a) Show that $Y_c = H + c(G - \mu_G)$ is unbiased for $\mathbb E[H]$ for every $c$, and find the $c$ that minimises $\operatorname{Var}(Y_c)$.

(b) Show that the minimum variance is $\sigma_H^2(1 - \rho^2)$.

(c) For $H = e^U$ and $G = U$ with $U \sim \text{Uniform}(0, 1)$, compute $c^*$, $\rho^2$ and the factor by which the variance falls.

(d) Generating $G$ costs nothing extra here. Suppose instead each draw of $(H, G)$ costs 1.5 times as much as a draw of $H$ alone. For what values of $|\rho|$ is the control variate still worth using?
--- solution
(a) $\mathbb E[Y_c] = \mathbb E[H] + c(\mathbb E[G] - \mu_G) = \mathbb E[H]$. $\operatorname{Var}(Y_c) = \sigma_H^2 + 2c\operatorname{Cov}(H, G) + c^2\sigma_G^2$, a quadratic in $c$ with positive leading coefficient. Setting the derivative $2\operatorname{Cov}(H, G) + 2c\sigma_G^2$ to zero gives $c^* = -\operatorname{Cov}(H, G)/\sigma_G^2$.

(b) Substituting, $\operatorname{Var}(Y_{c^*}) = \sigma_H^2 - \frac{\operatorname{Cov}(H,G)^2}{\sigma_G^2} = \sigma_H^2\Big(1 - \frac{\operatorname{Cov}(H,G)^2}{\sigma_H^2\sigma_G^2}\Big) = \sigma_H^2(1 - \rho^2)$.

(c) $\mathbb E[Ue^U] = \int_0^1 ue^u\,du = [ue^u - e^u]_0^1 = 1$, so $\operatorname{Cov}(e^U, U) = 1 - \frac{e-1}{2} \approx 0.14086$. With $\sigma_G^2 = 1/12$: $c^* = -0.14086 \times 12 \approx -1.690$. $\sigma_H^2 = 0.24204$, so $\rho^2 = 0.14086^2/(0.24204/12) \approx 0.9837$. The variance falls to $0.0163\,\sigma_H^2$: a factor of about **61**.

(d) For a fixed budget, the variance of an estimator is proportional to (variance per draw) $\times$ (cost per draw). Plain: $\sigma_H^2 \times 1$. Control variate: $\sigma_H^2(1-\rho^2) \times 1.5$. It pays when $1.5(1 - \rho^2) < 1$, i.e. $\rho^2 > 1/3$, $|\rho| > 0.577$. The principle: always compare variance reduction methods **at equal cost**.
:::

# Common mistakes
- **Reporting a simulated number without its Monte Carlo error**, or with too few repetitions to support the conclusion.
- **Reporting a Monte Carlo p-value of 0.** Use $(b+1)/(B+1)$.
- **Forgetting the square-root law** and expecting 10 times the draws to give 10 times the accuracy.
- **An envelope that is not an envelope.** In rejection sampling, $f \le Mg$ must hold everywhere; an $M$ that is too small samples the wrong distribution with no warning.
- **Light-tailed importance proposals.** The estimator can have infinite variance while looking stable.
- **Comparing variance reduction at unequal cost.** Count function evaluations (antithetic pairs use two each).
- **Using antithetic variables with a non-monotone function**, which can increase variance.
- **Seeding parallel workers with consecutive integers** or reusing one global seed carelessly; use `SeedSequence.spawn`.
- **Simulating only from the model one method assumes**, which biases a method comparison.

# Exam technique
- Start every Monte Carlo answer with "$\theta = \mathbb E[h(X)]$ where ...". It makes the estimator, its unbiasedness and its variance immediate.
- For "how many simulations", write $N \ge \sigma^2/\varepsilon^2$ and say where $\sigma^2$ comes from (exact, pilot run, or the worst case $p(1-p) \le 1/4$).
- For samplers, always include the proof line ($P(F^{-1}(U) \le x) = F(x)$, or $P(Y \le x, \text{accept}) = F(x)/M$) and the acceptance rate.
- For importance sampling, write the weight $p/q$ explicitly and comment on the tails.
- In project reports, include the seed, $N$, and an MCSE for every simulated quantity, and a check against a known case.

# Board notes
- This topic belongs to the University Data Science track's computational statistics unit. Simulation also appears in A-level Statistics as an informal tool, but the theory here is university level.
- Data 8 (*Computational and Inferential Thinking*) teaches simulation-based inference (Chapters 9 to 13: randomness, sampling, testing hypotheses, comparing two samples, estimation by the bootstrap) without the variance-reduction theory.
- Second-year computational statistics courses add the inverse transform, rejection sampling, importance sampling and variance reduction, following texts such as Owen's *Monte Carlo theory, methods and examples* and Robert and Casella's *Monte Carlo Statistical Methods*.
- Notation differs: some texts write $n$ for the number of simulations; here $N$ (or $B$, $R$) is used to keep it separate from the data sample size $n$.

# Connections
- Probability, expectation and limit theorems: the law of large numbers proves consistency, the central limit theorem gives the standard error.
- Resampling: bootstrap and permutation tests are Monte Carlo approximations to resampling distributions.
- Likelihood ratios and model selection: the parametric bootstrap of the likelihood ratio statistic is a Monte Carlo test.
- Bayesian inference basics and Markov chain Monte Carlo: posterior expectations are integrals, approximated by averages over (possibly dependent) draws.
- Numerical stability: log-scale weights and the log-sum-exp trick.
- Multiple testing: Monte Carlo p-values must be exactly valid, or false discovery rate control breaks down.
- Single-cell analysis: simulated count data for benchmarking normalisation, clustering and differential expression.

# Summary
- Write the target as $\theta = \mathbb E[h(X)]$ and estimate it by $\frac1N\sum h(X_i)$: unbiased, consistent, with standard error $\sigma/\sqrt N$, estimated by $s/\sqrt N$.
- The error rate $1/\sqrt N$ does not depend on dimension, which is why Monte Carlo beats grids in high dimensions; but each extra decimal place costs 100 times the work.
- Choose $N \ge \sigma^2/\varepsilon^2$; for rare events you need about $100/p$ draws for 10% relative error.
- Monte Carlo p-values: $(b+1)/(B+1)$.
- Inverse transform: $X = F^{-1}(U)$. Rejection sampling: accept $Y \sim g$ with probability $f(Y)/\{Mg(Y)\}$; acceptance rate $1/M$.
- Variance reduction: antithetic pairs (monotone $h$, variance factor $1 + \rho$), control variates (factor $1 - \rho^2$ at $c^* = -\operatorname{Cov}/\operatorname{Var}$), stratification.
- Importance sampling reweights draws from $q$ by $p/q$; the ideal $q$ is shaped like $|h|p$; proposals need tails at least as heavy as the target; check the effective sample size.
- Simulation studies follow ADEMP and report every performance measure with its Monte Carlo standard error.
- Reproducibility: `default_rng(seed)`, `SeedSequence.spawn` for parallel streams, record seeds, check against known answers.

# Sources
- A. B. Owen, *Monte Carlo theory, methods and examples* (free online book, artowen.su.domains/mc), Chapters 2 (simple Monte Carlo), 4 (non-uniform random variables: inverse transform and acceptance–rejection), 8 (variance reduction) and 9 (importance sampling).
- A. Adhikari, J. DeNero and D. Wagner, *Computational and Inferential Thinking* (Data 8 textbook, inferentialthinking.com), Chapter 9 (randomness and simulation) and Chapters 11 to 13 (testing, comparing samples, the bootstrap).
- MIT 18.05 Introduction to Probability and Statistics (Spring 2022), readings on the central limit theorem and on bootstrap confidence intervals.
- J. K. Blitzstein and J. Hwang, *Introduction to Probability* (Harvard Stat 110), the universality of the uniform (inverse transform) and the law of large numbers.
- T. P. Morris, I. R. White and M. J. Crowther, "Using simulation studies to evaluate statistical methods", *Statistics in Medicine* (2019): the ADEMP framework and Monte Carlo standard errors.
- B. Phipson and G. K. Smyth, "Permutation p-values should never be zero", *Statistical Applications in Genetics and Molecular Biology* (2010).
- L. Zappia, B. Phipson and A. Oshlack, "Splatter: simulation of single-cell RNA sequencing data", *Genome Biology* (2017).
- W. Huber and S. Holmes, *Modern Statistics for Modern Biology*, chapters on generative models and simulation.
- NumPy documentation, "Random Generator" and "Parallel random number generation" (`default_rng`, `SeedSequence.spawn`).
- All numerical results in this lesson were computed in Python (NumPy, SciPy) on simulated data, with the seeds shown.

# Retrieval
Q: What is the plain Monte Carlo estimator of $\theta = \mathbb E[h(X)]$, and its standard error?
A: $\hat\theta = \frac1N\sum h(X_i)$ with $X_i$ independent draws; standard error $\sigma/\sqrt N$, estimated by $s/\sqrt N$.
Q: How must N change to halve the Monte Carlo error?
A: It must be multiplied by 4.
Q: How many draws give standard error $\varepsilon$?
A: $N \ge \sigma^2/\varepsilon^2$.
Q: What is the correct Monte Carlo p-value from B permutations with b at least as extreme?
A: $(b + 1)/(B + 1)$.
Q: State the inverse transform method.
A: If $U \sim \text{Uniform}(0,1)$ then $F^{-1}(U)$ has distribution function $F$ (using the generalised inverse if needed).
Q: In rejection sampling, what is the acceptance rate and the condition on M?
A: Acceptance rate $1/M$, where $f(x) \le M g(x)$ for all $x$; the best $M$ is $\sup f/g$.
Q: What is the variance factor for antithetic variables, and when do they help?
A: $1 + \rho$, with $\rho$ the correlation of $h(U)$ and $h(1-U)$; they help when $h$ is monotone, so $\rho < 0$.
Q: Give the optimal control variate coefficient and resulting variance.
A: $c^* = -\operatorname{Cov}(H, G)/\operatorname{Var}(G)$, giving variance $\sigma_H^2(1 - \rho^2)$.
Q: What is the importance sampling estimator?
A: $\frac1N\sum h(X_i)p(X_i)/q(X_i)$ with $X_i \sim q$.
Q: What is the danger of a proposal with lighter tails than the target?
A: The weights $p/q$ are unbounded, so the estimator can have infinite variance and look stable while being wrong.
Q: Give Kish's effective sample size.
A: $(\sum w_i)^2/\sum w_i^2$.
Q: What does ADEMP stand for?
A: Aims, Data-generating mechanisms, Estimands, Methods, Performance measures.
Q: How do you get independent random streams for parallel workers in NumPy?
A: `np.random.SeedSequence(seed).spawn(k)` and a `default_rng` for each child seed.

# Questions
::: q mcq d1 id=mcm-01 sec=1
Which of these is **not** naturally a Monte Carlo computation?
- [ ] Estimating a permutation-test p-value by shuffling labels 9,999 times
- [ ] Estimating the power of a mixed-model design by simulating 1,000 experiments
- [x] Computing the mean of a list of 50 recorded measurements
- [ ] Estimating a posterior mean by averaging posterior draws
--- explanation
The mean of recorded data is a direct calculation; nothing random is simulated. The other three each approximate an expectation by averaging over simulated draws (permutations, simulated experiments, posterior draws).
:::

::: q mcq d2 id=mcm-02 sec=1 kind=detail
Why does Monte Carlo beat grid-based numerical integration in high dimensions?
- [ ] Monte Carlo has no error
- [ ] Monte Carlo converges like $1/N$
- [x] Its error rate $\sigma/\sqrt N$ does not depend on the dimension, whereas a grid needs a number of points that grows exponentially with dimension
- [ ] Grids cannot be used for integrals over more than three dimensions
--- explanation
Monte Carlo's rate is $N^{-1/2}$ whatever $d$ is. A grid with $m$ points per axis needs $m^d$ points, and a rule with error $O(N^{-r})$ in one dimension typically has error $O(N^{-r/d})$ in $d$ dimensions. The rate is $N^{-1/2}$, not $1/N$, and grids are possible in any dimension, just impractical.
:::

::: q numeric d1 id=mcm-03 sec=2 answer=0.01 tol=0.0001
A Monte Carlo estimate from $N = 2{,}500$ draws has standard error 0.02. What standard error do you expect with $N = 10{,}000$ draws from the same distribution?
--- explanation
The standard error is $\sigma/\sqrt N$. Multiplying $N$ by 4 divides it by 2: $0.02/2 = 0.01$.
:::

::: q numeric d2 id=mcm-04 sec=2 answer=0.0164 tol=0.0002
You estimate $\pi$ as 4 times the fraction of uniform points in the unit square that fall inside the quarter circle. What is the standard error with $N = 10{,}000$ points, to 4 decimal places?
--- explanation
Each indicator has $p = \pi/4 \approx 0.7854$, variance $p(1-p) \approx 0.1686$. The standard error is $4\sqrt{0.1686/10{,}000} \approx 0.0164$.
:::

::: q mcq d2 id=mcm-05 sec=2
Which condition is needed for the Monte Carlo estimator to have a finite standard error that the central limit theorem describes?
- [ ] $h$ must be continuous
- [ ] The draws must come from a uniform distribution
- [x] $\operatorname{Var}(h(X))$ must be finite
- [ ] $N$ must exceed 30
--- explanation
The standard error is $\sigma/\sqrt N$, which requires $\sigma^2 = \operatorname{Var}(h(X)) < \infty$. Continuity of $h$ is not needed (indicators are discontinuous), any distribution can be sampled, and "30" is a rule of thumb, not a condition.
:::

::: q numeric d1 id=mcm-06 sec=3 answer=2421 tol=1
For $\int_0^1 e^x\,dx$ estimated with uniform draws, the variance of one draw is $\sigma^2 \approx 0.24204$. What is the smallest $N$ giving a standard error of at most 0.01?
--- explanation
$N \ge \sigma^2/\varepsilon^2 = 0.24204/0.0001 = 2420.4$, so $N = 2421$.
:::

::: q numeric d1 id=mcm-07 sec=3 kind=detail answer=0.001 tol=0
A permutation test with $B = 999$ random permutations finds none as extreme as the observed statistic. What Monte Carlo p-value should be reported?
--- explanation
$(b+1)/(B+1) = 1/1000 = 0.001$. Reporting 0 is never correct from a finite simulation, and the +1 makes the test exactly valid.
:::

::: q numeric d2 id=mcm-08 sec=3 answer=0.0060 tol=0.0002
A Monte Carlo p-value of 0.038 comes from $B = 999$ permutations. Estimate its Monte Carlo standard error, to 4 decimal places.
--- explanation
$\sqrt{0.038 \times 0.962/999} \approx 0.0060$. The p-value is only about 2 standard errors below 0.05, so more permutations are needed before relying on "significant at 5%".
:::

::: q numeric d1 id=mcm-09 sec=4 answer=0.178 tol=0.001
Using the inverse transform for an exponential distribution with rate 2, what value is generated from $u = 0.3$ by $x = -\ln(1 - u)/2$? Give 3 decimal places.
--- explanation
$x = -\ln(0.7)/2 = 0.35667/2 \approx 0.178$.
:::

::: q mcq d2 id=mcm-10 sec=4 kind=detail
Which step is the heart of the proof that $F^{-1}(U)$ has distribution function $F$ (for continuous, strictly increasing $F$)?
- [ ] $P(F^{-1}(U) \le x) = P(U \ge F(x))$
- [x] $P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)$
- [ ] $\mathbb E[F^{-1}(U)] = F^{-1}(\mathbb E[U])$
- [ ] $F(U)$ is uniform
--- explanation
Applying the increasing $F$ to both sides of $F^{-1}(U) \le x$ preserves the inequality, and $P(U \le t) = t$. The first option reverses the inequality; the third is false in general (Jensen); the fourth is a different fact (the probability integral transform applies $F$ to $X$, not to $U$).
:::

::: q mcq d2 id=mcm-11 sec=5 kind=detail
In rejection sampling with envelope $Mg \ge f$, what is the expected number of proposals per accepted draw?
- [ ] $1/M$
- [x] $M$
- [ ] $M^2$
- [ ] It depends on $x$
--- explanation
Each proposal is accepted with probability $1/M$, so the number of proposals is geometric with mean $M$. $1/M$ is the acceptance probability, not the number of proposals.
:::

::: q mcq d2 id=mcm-12 sec=5
You sample the Beta(2, 2) density $6x(1-x)$ by rejection from a uniform proposal, but by mistake use $M = 1.2$. What happens?
- [ ] The draws are still exactly Beta(2, 2), only more efficient
- [ ] The algorithm stops with an error
- [x] Near $x = 0.5$, where $f > 1.2$, proposals are always accepted, so the draws come from a flattened version of the density, not Beta(2, 2)
- [ ] The acceptance rate becomes exactly 1
--- explanation
The proof needs $f \le Mg$ everywhere. Where $f(y)/(Mg(y)) > 1$, the acceptance probability is capped at 1, so the centre is under-represented. Nothing warns you. Efficiency is not the issue, and the acceptance rate is below 1 because the tails are still rejected sometimes.
:::

::: q numeric d2 id=mcm-13 sec=6 answer=0.19 tol=0.001
A control variate has correlation 0.9 with the quantity being estimated. Using the optimal coefficient, what fraction of the original variance remains?
--- explanation
$1 - \rho^2 = 1 - 0.81 = 0.19$. The variance falls by 81%, equivalent to about 5.3 times as many plain draws.
:::

::: q mcq d2 id=mcm-14 sec=6 kind=detail
For which integrand on $(0, 1)$ would antithetic pairs $(U, 1-U)$ **increase** the variance compared with plain Monte Carlo at the same number of evaluations?
- [ ] $h(u) = e^u$
- [ ] $h(u) = u^3$
- [x] $h(u) = (u - 0.5)^2$
- [ ] $h(u) = \ln(1 + u)$
--- explanation
$(u - 0.5)^2$ is symmetric about 0.5, so $h(U) = h(1-U)$ and $\rho = 1$: the variance factor $1 + \rho = 2$ doubles the variance. The other three are monotone, so the pairs are negatively correlated and help.
:::

::: q numeric d2 id=mcm-15 sec=6 answer=-1.69 tol=0.01
For $H = e^U$ and control $G = U$ with $U \sim \text{Uniform}(0,1)$, $\operatorname{Cov}(H, G) \approx 0.14086$. What is the optimal coefficient $c^*$, to 2 decimal places?
--- explanation
$c^* = -\operatorname{Cov}/\operatorname{Var}(G) = -0.14086 \times 12 \approx -1.69$. The simulation estimated $-1.688$.
:::

::: q mcq d2 id=mcm-16 sec=7
To estimate $P(Z > 4)$ for a standard normal, which proposal gives the most efficient importance sampler?
- [ ] $N(0, 1)$, the target itself
- [x] $N(4, 1)$, centred on the boundary of the region of interest
- [ ] $N(10, 1)$, far into the tail
- [ ] $N(0, 0.5^2)$, concentrated near zero
--- explanation
$N(4, 1)$ puts about half its draws in the region and keeps the weights small and fairly even. The target wastes almost every draw. $N(10, 1)$ overshoots, so the few draws near 4 carry huge weights. $N(0, 0.5^2)$ is concentrated in the wrong place and has lighter tails than the target.
:::

::: q mcq d2 id=mcm-17 sec=7 kind=detail
Which rule protects importance sampling from infinite-variance weights?
- [ ] The proposal must have the same mean as the target
- [x] The proposal must have tails at least as heavy as the target (more precisely, as $|h|p$)
- [ ] The proposal must be normal
- [ ] The weights must sum to $N$
--- explanation
The variance involves $\int h^2p^2/q$, which diverges when $q$ decays faster than $|h|p$ in the tails. Matching means is neither necessary nor sufficient; normality is often the problem rather than the cure; and the weights summing to anything is a normalisation, not a safeguard.
:::

::: q numeric d2 id=mcm-18 sec=7 kind=detail answer=3.333 tol=0.005
Four importance weights are $1, 2, 3, 4$. Compute Kish's effective sample size, to 3 decimal places.
--- explanation
$(\sum w)^2/\sum w^2 = 10^2/30 \approx 3.333$ out of 4.
:::

::: q numeric d3 id=mcm-19 sec=7 answer=451 tol=5
In the rare-event example, one importance-sampling term (proposal $N(4,1)$ for $P(Z > 4)$) has a standard deviation about 2.124 times the true value. About how many draws are needed for a 10% relative standard error?
--- explanation
Relative SE $= 2.124/\sqrt N = 0.1$ gives $N = 2.124^2/0.01 \approx 451$, against about 3.16 million for plain Monte Carlo.
:::

::: q numeric d2 id=mcm-20 sec=8 kind=detail answer=1900 tol=1
In a simulation study of a 95% confidence interval, how many repetitions $R$ are needed for the Monte Carlo standard error of the estimated coverage to be at most 0.005, if the true coverage is 0.95?
--- explanation
$\sqrt{0.95 \times 0.05/R} \le 0.005$ gives $R \ge 0.0475/0.000025 = 1900$.
:::

::: q mcq d2 id=mcm-21 sec=8 kind=detail
In the simulation study of the binomial proportion with $n = 20$ and $p = 0.1$, about what coverage did the nominal 95% Wald interval achieve?
- [ ] 0.95
- [ ] 0.93
- [x] 0.88
- [ ] 0.65
--- explanation
About 0.876 (simulated and exact). One reason: when $X = 0$, which happens with probability $0.9^{20} \approx 0.12$, the Wald interval is the single point 0 and cannot cover $p$. The Wilson interval achieved about 0.954 to 0.957.
:::

::: q mcq d3 id=mcm-22 sec=8
A student compares two normalisation methods by simulating counts from a negative binomial model whose structure is identical to the model assumed by method A. Method A wins clearly. What is the main weakness of this simulation study?
- [ ] It has no Monte Carlo error
- [x] The data-generating mechanism matches method A's own assumptions, so the comparison is tilted in its favour; realistic or varied mechanisms are needed
- [ ] Negative binomial data cannot be simulated
- [ ] Simulation studies cannot compare methods, only estimate integrals
--- explanation
The ADEMP "D" step should include mechanisms that break each method's assumptions, or are fitted to real public data, so that the comparison is fair. Monte Carlo error is a separate issue that should also be reported.
:::

::: q mcq d2 id=mcm-23 sec=9
Why do benchmarking studies of single-cell methods often use simulated count matrices (for example from Splatter)?
- [ ] Simulated data are always more realistic than real data
- [x] In simulated data the true cell groups and effects are known, so accuracy, false discovery rate and power can be measured
- [ ] Real data cannot be clustered
- [ ] Simulation removes the need to report Monte Carlo error
--- explanation
The point is a known truth (the estimand). Realism is the weakness of simulation, not its strength, which is why simulators are fitted to real public data sets; and simulated performance still has Monte Carlo error.
:::

::: q mcq d2 id=mcm-24 sec=10 kind=detail
What is the recommended way to give four parallel workers independent, reproducible random streams in NumPy?
- [ ] `np.random.seed(1)` in every worker
- [ ] Seeds 1, 2, 3 and 4 passed to the legacy `np.random.RandomState`
- [x] `np.random.SeedSequence(seed).spawn(4)`, then `np.random.default_rng` on each child
- [ ] No seed, so that each worker is random
--- explanation
`SeedSequence.spawn` is designed to give statistically independent child streams and is reproducible from one recorded seed. The same seed everywhere makes the workers identical; consecutive integer seeds carry no independence guarantee; no seed is irreproducible.
:::

::: q mcq d1 id=mcm-25 sec=11
In an exam answer to "estimate this probability by simulation", which element is most often missing from weak answers?
- [ ] The word "Monte Carlo"
- [x] A standard error or interval for the simulated estimate, with $N$ stated
- [ ] A plot
- [ ] The name of the random number generator
--- explanation
A simulated estimate without its Monte Carlo error cannot be judged. Write $\theta = \mathbb E[h(X)]$, give the estimator, and give $s/\sqrt N$ (or $\sqrt{\hat p(1-\hat p)/N}$) and $N$.
:::

::: q written d2 id=mcm-26 sec=5 marks=5
Describe rejection sampling with proposal density $g$ and constant $M$ for a target density $f$, and prove that accepted values have density $f$. State the acceptance rate and explain how $M$ should be chosen.
--- markscheme
- B1 States the requirement $f(x) \le Mg(x)$ for all $x$.
- B1 States the algorithm: draw $Y \sim g$, $V \sim U(0,1)$; accept $Y$ if $V \le f(Y)/(Mg(Y))$, else repeat.
- M1 Computes $P(Y \le x, \text{accept}) = \int_{-\infty}^x g(y)\frac{f(y)}{Mg(y)}dy = F(x)/M$.
- A1 Deduces $P(\text{accept}) = 1/M$ and $P(Y \le x \mid \text{accept}) = F(x)$.
- B1 Choose $M = \sup_x f(x)/g(x)$ (as small as possible) with $g$ shaped like $f$, since the expected number of proposals per draw is $M$.
--- model
Choose $g$ that can be sampled and $M$ with $f(x) \le Mg(x)$ for all $x$. Repeat: draw $Y \sim g$ and independent $V \sim U(0, 1)$; if $V \le f(Y)/(Mg(Y))$ return $Y$. For one round, $P(Y \le x, \text{accept}) = \int_{-\infty}^x g(y)\cdot\frac{f(y)}{Mg(y)}\,dy = \frac{F(x)}{M}$. Letting $x \to \infty$ gives $P(\text{accept}) = 1/M$. Therefore $P(Y \le x \mid \text{accept}) = F(x)$, and since rounds are independent the returned value has distribution $F$. The number of rounds is geometric with mean $M$, so $M$ should be as small as possible: $M = \sup_x f(x)/g(x)$, which is small when $g$ has a shape close to $f$.
--- explanation
The condition $f \le Mg$ is used in the step where $f/(Mg)$ is treated as a probability; if it fails, that step is wrong.
:::

::: q written d3 id=mcm-27 sec=7 marks=5
Explain importance sampling for estimating $\theta = \mathbb E_p[h(X)]$. Show that the estimator is unbiased, write its variance, describe the ideal proposal, and explain with an example why a proposal with lighter tails than the target is dangerous.
--- markscheme
- B1 Estimator $\frac1N\sum h(X_i)w(X_i)$, $X_i \sim q$, $w = p/q$, with $q > 0$ wherever $hp \ne 0$.
- M1 Unbiasedness: $\mathbb E_q[hw] = \int h\frac{p}{q}q = \int hp = \theta$.
- B1 Variance $\frac1N(\int h^2p^2/q - \theta^2)$.
- B1 Ideal proposal $q^* \propto |h|p$ (zero variance for $h \ge 0$), unusable in practice but a guide.
- B1 Lighter tails: $p/q$ unbounded so $\int h^2p^2/q$ can be infinite; example such as target $N(0,1)$ with proposal $N(0, 0.5^2)$, or a $t$ target with a normal proposal; the estimate looks stable but is unreliable.
--- model
Draw $X_1, \dots, X_N$ from a proposal $q$ that is positive wherever $h(x)p(x) \ne 0$, and estimate $\hat\theta = \frac1N\sum h(X_i)w(X_i)$ with $w = p/q$. It is unbiased because $\mathbb E_q[h(X)w(X)] = \int h(x)\frac{p(x)}{q(x)}q(x)\,dx = \int h(x)p(x)\,dx = \theta$. Its variance is $\frac1N\big(\int h^2p^2/q\,dx - \theta^2\big)$. For $h \ge 0$ the proposal $q^* = hp/\theta$ makes $hw = \theta$ constant, so the variance is zero; it needs $\theta$, so it cannot be used, but good proposals imitate the shape of $|h|p$. If $q$ has lighter tails than $|h|p$, then $p/q \to \infty$ in the tails and $\int h^2p^2/q$ can diverge. For example, with target $N(0,1)$ and proposal $N(0, 0.5^2)$, $w \propto e^{3x^2/2}$ and $\int p^2/q \propto \int e^{-x^2 + 2x^2}dx = \infty$. The estimator then converges erratically: typical runs look stable but too small (our simulation gave 0.816 for a true value of 1), and the sample standard error is itself unreliable.
--- explanation
Effective sample size is a useful warning sign, but it can also be fooled; heavy-tailed proposals are the real protection.
:::

::: q written d3 id=mcm-28 sec=8 marks=4
You want to know whether a new single-cell clustering method recovers known cell types better than an existing one. Plan a simulation study using the ADEMP headings, including how you would choose the number of repetitions and what you would report.
--- markscheme
- B1 Aims and data-generating mechanisms: precise question; simulated count matrices with known groups (for example Splatter fitted to a public data set), varying factors such as number of cells, group separation and depth, including mechanisms that do not match either method's assumptions.
- B1 Estimands and methods: the true group labels; both clustering methods run with stated settings and seeds.
- B1 Performance measures with MCSE: for example adjusted Rand index (mean and its Monte Carlo SE) and proportion of runs recovering the right number of clusters; number of repetitions chosen so that the MCSE is small relative to the difference that matters (from a pilot run).
- B1 Reporting and reproducibility: record seeds (independent streams), store per-repetition results, report failures, check on an easy case with an obvious answer.
--- model
Aims: does method B recover simulated cell types more accurately than method A, and in which conditions? Data-generating mechanisms: simulate count matrices with Splatter fitted to a public PBMC data set, varying the number of cells (1,000, 5,000), group separation (low, high) and sequencing depth, and include a scenario not generated from either method's assumed model. Estimands: the true labels of each simulated cell. Methods: A and B with fixed, documented settings, each run with seeds from `SeedSequence.spawn`. Performance measures: mean adjusted Rand index with Monte Carlo standard error (SD across repetitions over $\sqrt R$), the proportion of runs finding the true number of groups with MCSE $\sqrt{c(1-c)/R}$, and running time. From a pilot of 50 repetitions estimate the SD of the ARI difference and choose $R$ so that the MCSE of the difference is well below the smallest difference worth reporting. Report every measure with its MCSE, store per-repetition results, list any failed runs, and check first on an easy scenario where both methods should succeed.
--- explanation
A simulation study is an experiment on methods, so it needs the same rigour as any experiment: a clear question, controlled conditions, replication and error bars.
:::
