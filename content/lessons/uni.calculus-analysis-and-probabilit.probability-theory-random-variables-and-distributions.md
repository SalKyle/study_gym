---
id: uni.calculus-analysis-and-probabilit.probability-theory-random-variables-and-distributions
title: Probability theory: random variables and distributions
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- State the axioms of probability on a general sample space, explain why events form a $\sigma$-algebra, and use continuity of probability.
- Define random variables through their cumulative distribution functions, and move between CDFs, mass functions and density functions.
- Work fluently with the continuous uniform, exponential and normal distributions, and with the Poisson distribution as a limit of the binomial.
- Prove the memoryless property of the exponential distribution and derive the normalising constant of the normal density.
- Find the distribution of a function of a random variable by the CDF method and the change-of-variables formula, and use inverse transform sampling to simulate.
- Handle joint densities, marginals, independence, covariance and correlation, including the classic "uncorrelated but dependent" example.
- Find distributions of sums by convolution and moment generating functions.
- Prove the weak law of large numbers, state and apply the central limit theorem, and use both to size a Monte Carlo simulation.

# Prerequisites
- *Probability for computer science*: sample spaces, conditional probability, independence, discrete random variables, expectation, linearity, variance and Chebyshev's inequality. This lesson extends that one from counting to the continuous world; it does not repeat it.
- *Single-variable calculus and series*: integration by substitution and by parts, improper integrals, the exponential series.
- *Multivariable calculus*: double integrals, changing the order of integration and polar coordinates.
- *Real analysis essentials*: limits of sequences, which the limit theorems at the end are about.

# Why probability theory matters for computer scientists
The discrete probability you met in *Probability for computer science* counts outcomes: coin flips, hash collisions, random permutations. That is enough for analysing randomised algorithms on finite inputs. But a great deal of computing is about quantities that are naturally **continuous**.

- **Time.** How long until the next packet arrives at a router, the next request hits a server, the next disk fails? Queueing theory, which sizes data centres and call centres, models these times with the **exponential distribution** and counts with the **Poisson distribution**.
- **Noise and error.** Measurement error, thermal noise on a wire, the sum of many small rounding errors and the weights of a freshly initialised neural network are modelled with the **normal distribution**, and the central limit theorem explains why it appears everywhere.
- **Simulation.** Monte Carlo methods estimate integrals, prices, physical systems and the behaviour of rendering algorithms by averaging random samples. Your computer only produces (pseudo)random bits; turning them into samples from a chosen distribution is a transformation problem, and knowing how many samples you need is a limit-theorem problem.
- **Machine learning.** Every probabilistic model (Gaussian mixtures, Bayesian networks, diffusion models, variational autoencoders) is built from joint densities, marginals and conditional densities, and the training objective is usually an expectation.

The leading courses all teach this material in the first or second year. Harvard's Stat 110, whose free textbook by Blitzstein and Hwang this lesson follows closely, spends half a semester on it; Stanford's CS109 (Probability for Computer Scientists) covers continuous variables, joint distributions and the central limit theorem with an eye on machine learning; MIT 18.05 and 6.3700 do the same; Cambridge Computer Science students take *Introduction to Probability* in Part IA, which covers continuous distributions and the limit theorems. The German and Chinese programmes (for example *Stochastik für Informatiker*) add the measure-theoretic foundations, of which this lesson gives the essential idea.

Pause and predict: a random number $X$ is drawn uniformly from $[0, 1]$. What is $\Pr[X = 0.5]$? If your answer is 0, how can every individual outcome have probability 0 and yet some outcome always occurs?

# Probability spaces and the axioms
A **probability space** has three parts.

1. A **sample space** $\Omega$: the set of possible outcomes. It may be finite ($\{H, T\}$), countably infinite (the number of tosses until the first head) or uncountable (a point in $[0, 1]$, a time in $[0, \infty)$).
2. A collection $\mathcal{F}$ of subsets of $\Omega$ called **events**: the sets we are allowed to ask the probability of.
3. A **probability measure** $\Pr : \mathcal{F} \to [0, 1]$.

**Kolmogorov's axioms** (1933). $\Pr$ must satisfy:

- $\Pr[A] \ge 0$ for every event $A$;
- $\Pr[\Omega] = 1$;
- **countable additivity**: if $A_1, A_2, \ldots$ are pairwise disjoint events, then $\Pr\left[\bigcup_{i=1}^\infty A_i\right] = \sum_{i=1}^\infty \Pr[A_i]$.

Everything else is derived: $\Pr[A^c] = 1 - \Pr[A]$, $\Pr[\emptyset] = 0$, monotonicity ($A \subseteq B \Rightarrow \Pr[A] \le \Pr[B]$), inclusion-exclusion and the union bound all follow in a line or two each.

**Why "countable"?** Finite additivity is not enough to handle limits, and limits are exactly what the continuous world needs. But **uncountable** additivity would be disastrous. For $X$ uniform on $[0, 1]$, each single point has probability 0 (it lies in an interval of length $\varepsilon$ for every $\varepsilon > 0$). If probabilities added over uncountably many disjoint pieces, $[0, 1]$, the union of its points, would have probability $\sum 0 = 0$, not 1. This resolves the opening question: **probability zero does not mean impossible**. The outcome $0.5$ can occur; it is just that no single outcome carries positive probability. Probability is spread continuously, like mass along a rod with no point masses.

**Why not every subset?** We would like $\mathcal{F}$ to contain every subset of $\Omega$, but for $\Omega = [0, 1]$ this is impossible: there is no way to assign a "length" to every subset of $[0, 1]$ that is countably additive and unchanged by shifting (Vitali's construction, using the axiom of choice, builds a non-measurable set). So events are required to form a **$\sigma$-algebra**: $\Omega \in \mathcal{F}$, and $\mathcal{F}$ is closed under complements and countable unions (hence countable intersections). On $\mathbb{R}$ one uses the **Borel sets**, the smallest $\sigma$-algebra containing all intervals. Every set you will ever meet in practice is Borel. The measure theory behind this is a third-year course; what you need now is to know why the axioms are stated as they are.

**Continuity of probability.** If $A_1 \subseteq A_2 \subseteq \cdots$ and $A = \bigcup A_n$, then $\Pr[A_n] \to \Pr[A]$. If $B_1 \supseteq B_2 \supseteq \cdots$ and $B = \bigcap B_n$, then $\Pr[B_n] \to \Pr[B]$.

*Proof of the first.* Write $A$ as the disjoint union of the "new pieces" $C_1 = A_1$, $C_n = A_n \setminus A_{n-1}$. By countable additivity, $\Pr[A] = \sum_{k=1}^\infty \Pr[C_k] = \lim_{n \to \infty} \sum_{k=1}^n \Pr[C_k] = \lim_{n\to\infty} \Pr[A_n]$, the last step by finite additivity since $A_n = C_1 \cup \cdots \cup C_n$. The second follows by taking complements. $\blacksquare$

This is the bridge between probability and the limits of the analysis lesson. Example: let $B_n$ be the event that the first $n$ tosses of a fair coin are all tails, so $\Pr[B_n] = 2^{-n}$. The events decrease to "every toss is tails", so that event has probability $\lim 2^{-n} = 0$: a fair coin tossed forever shows a head with probability 1.

# Random variables and cumulative distribution functions
A **random variable** is a function $X : \Omega \to \mathbb{R}$ such that $\{X \le x\}$ is an event for every real $x$. (That technical condition, **measurability**, holds for every function you will write down.) The most useful single description of $X$ is its **cumulative distribution function** (CDF):
$$F_X(x) = \Pr[X \le x].$$

**Every CDF has three properties**, and any function with them is the CDF of some random variable:

1. **Non-decreasing**: if $x < y$ then $F(x) \le F(y)$, since $\{X \le x\} \subseteq \{X \le y\}$.
2. **Limits**: $F(x) \to 0$ as $x \to -\infty$ and $F(x) \to 1$ as $x \to \infty$ (continuity of probability, with $\{X \le -n\}$ decreasing to $\emptyset$ and $\{X \le n\}$ increasing to $\Omega$).
3. **Right-continuous**: $F(x + h) \to F(x)$ as $h \to 0^+$ (the events $\{X \le x + \frac1n\}$ decrease to $\{X \le x\}$).

From the CDF you can read off every probability you need: $\Pr[a < X \le b] = F(b) - F(a)$, $\Pr[X > x] = 1 - F(x)$, and the size of the jump at $x$ is $\Pr[X = x] = F(x) - \lim_{h \to 0^+}F(x - h)$.

**Discrete and continuous.** If $X$ takes countably many values, $F$ is a **step function** whose jumps are the probability mass function $p(x) = \Pr[X = x]$. If $F$ has no jumps and can be written as an integral,
$$F(x) = \int_{-\infty}^{x} f(t)\,dt,$$
then $X$ is **continuous** with **probability density function** (PDF) $f$, and $f = F'$ wherever $F$ is differentiable. (There are also mixed variables, such as a waiting time that is 0 with probability $\frac12$ and exponential otherwise, and exotic singular ones; the CDF handles them all, which is why theory is built on it.)

**Quantiles.** The **quantile function** $F^{-1}(u) = \min\{x : F(x) \ge u\}$ inverts the CDF (the minimum exists by right-continuity). The **median** is $F^{-1}(\frac12)$, and the 99th percentile latency your service-level agreement promises is $F^{-1}(0.99)$ of the response-time distribution. Quantiles return in Section 7 as the key to simulation.

**Example.** Let $F(x) = 1 - \frac{1}{x^2}$ for $x \ge 1$ and $F(x) = 0$ for $x < 1$. It is non-decreasing, tends to 0 and 1, and is continuous, so it is a CDF. Then $\Pr[2 < X \le 4] = F(4) - F(2) = \frac{15}{16} - \frac34 = \frac{3}{16}$, the median solves $1 - \frac1{x^2} = \frac12$, giving $\sqrt2$, and the density is $f(x) = \frac{2}{x^3}$ for $x \ge 1$. This is a **Pareto** distribution, the standard model for heavy-tailed quantities such as file sizes and web traffic.

# Continuous random variables and densities
**Densities are not probabilities.** For a continuous $X$ with density $f$,
$$\Pr[a \le X \le b] = \int_a^b f(x)\,dx, \qquad \Pr[X = a] = 0.$$
The value $f(x)$ is a probability **per unit length**: $\Pr[x \le X \le x + h] \approx f(x)\,h$ for small $h$. So a density may exceed 1. If $X$ is uniform on $[0, \frac12]$ its density is $2$ on that interval. What a density must satisfy is $f \ge 0$ and $\int_{-\infty}^\infty f = 1$. Because single points have probability 0, it makes no difference whether inequalities are strict: $\Pr[X < b] = \Pr[X \le b]$ for continuous $X$ (but not for discrete $X$, a common source of off-by-one errors with the binomial).

**Expectation and LOTUS.** The expectation of a continuous random variable is
$$\mathbb{E}[X] = \int_{-\infty}^{\infty} x\,f(x)\,dx,$$
provided $\int |x| f(x)\,dx < \infty$ (otherwise the expectation does not exist). For a function $g$, the **law of the unconscious statistician** (LOTUS) gives
$$\mathbb{E}[g(X)] = \int_{-\infty}^\infty g(x) f(x)\,dx,$$
without first finding the distribution of $g(X)$. Linearity, $\mathbb{E}[aX + bY] = a\mathbb{E}[X] + b\mathbb{E}[Y]$, holds exactly as in the discrete case, and the variance is $\operatorname{Var}(X) = \mathbb{E}[(X - \mu)^2] = \mathbb{E}[X^2] - \mu^2$.

**The continuous uniform distribution** $X \sim \text{U}(a, b)$ has density $\frac{1}{b - a}$ on $[a, b]$. Its mean is $\frac{a + b}{2}$ and
$$\mathbb{E}[X^2] = \frac{1}{b-a}\int_a^b x^2\,dx = \frac{a^2 + ab + b^2}{3}, \qquad \operatorname{Var}(X) = \frac{a^2 + ab + b^2}{3} - \frac{(a+b)^2}{4} = \frac{(b - a)^2}{12}.$$
The 12 in that denominator is worth remembering: it is why the rounding error of a quantity rounded to the nearest unit, modelled as U$(-\frac12, \frac12)$, has standard deviation $\frac{1}{\sqrt{12}} \approx 0.289$ units, a fact used in analysing floating-point and analogue-to-digital error.

**Expectations need not exist.** The Pareto density $\frac{2}{x^3}$ on $[1, \infty)$ has mean $\int_1^\infty \frac{2}{x^2}\,dx = 2$, but $\mathbb{E}[X^2] = \int_1^\infty \frac{2}{x}\,dx = \infty$, so its variance is infinite. The **Cauchy** distribution, with density $\frac{1}{\pi(1 + x^2)}$, has no mean at all, because $\int \frac{|x|}{1 + x^2}\,dx$ diverges like $\ln x$. Heavy-tailed data in computing (file sizes, latency spikes) behave this way, and averaging them misbehaves: the sample mean of Cauchy samples does not settle down however many you take. This is the improper-integral lesson from calculus with real consequences.

# The exponential and Poisson distributions
**The exponential distribution** $T \sim \text{Exp}(\lambda)$, with **rate** $\lambda > 0$, has
$$f(t) = \lambda e^{-\lambda t}, \qquad F(t) = 1 - e^{-\lambda t}, \qquad \Pr[T > t] = e^{-\lambda t} \qquad (t \ge 0).$$
Its mean is $\frac1\lambda$ and variance $\frac{1}{\lambda^2}$ (integrate by parts: $\int_0^\infty t\lambda e^{-\lambda t}\,dt = \frac1\lambda$ and $\int_0^\infty t^2 \lambda e^{-\lambda t}\,dt = \frac{2}{\lambda^2}$). The median is $\frac{\ln 2}{\lambda}$, smaller than the mean, because the long right tail pulls the mean up.

::: viz plot x=0:5 y=0:2.1 | The exponential density (first curve) and its CDF (second curve) for rate l. Start at l = 1: the CDF at t = 1 is 1 - 1/e, about 0.632, so a mean-1 waiting time is less than its mean almost two times in three. Then drag l up to 2: the density starts higher (its value at 0 is l, so it can exceed 1) and falls faster, and the CDF climbs sooner, because the mean wait 1/l has halved. The density is never a probability; the area under it is.
y = l*exp(-l*x)
y = 1 - exp(-l*x)
param l = 1 [0.2, 2]
:::

**Memorylessness.** For all $s, t \ge 0$,
$$\Pr[T > s + t \mid T > s] = \frac{\Pr[T > s + t]}{\Pr[T > s]} = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = \Pr[T > t].$$
Having already waited $s$ seconds, the remaining wait has the same distribution as a fresh one. A light bulb that does not wear out, a radioactive nucleus, and (approximately) the gap until the next request to a busy web server behave like this.

**The converse is the deep part**: the exponential is the **only** continuous memoryless distribution. *Proof.* Let $G(t) = \Pr[T > t]$. Memorylessness says $G(s + t) = G(s)G(t)$. Then $G(2) = G(1)^2$, $G(\frac{m}{n})^n = G(m) = G(1)^m$, so $G(q) = G(1)^q$ for every positive rational $q$. Since $G$ is monotone and the rationals are dense, $G(t) = G(1)^t = e^{-\lambda t}$ for all $t \ge 0$, where $\lambda = -\ln G(1)$. $\blacksquare$ (The discrete analogue is the geometric distribution from the earlier lesson.)

**The Poisson distribution** $N \sim \text{Pois}(\lambda)$ has
$$\Pr[N = k] = e^{-\lambda}\frac{\lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots,$$
with mean and variance both $\lambda$. The probabilities sum to 1 because $\sum_k \frac{\lambda^k}{k!} = e^\lambda$, the exponential series.

**Poisson as a limit of binomial.** Suppose $n$ independent trials each succeed with probability $p = \frac{\lambda}{n}$: many trials, each unlikely, with a fixed expected number of successes. Then
$$\binom{n}{k}\left(\frac{\lambda}{n}\right)^k\left(1 - \frac{\lambda}{n}\right)^{n - k} = \frac{\lambda^k}{k!}\cdot\underbrace{\frac{n(n-1)\cdots(n-k+1)}{n^k}}_{\to 1}\cdot\underbrace{\left(1 - \frac\lambda n\right)^{n}}_{\to e^{-\lambda}}\cdot\underbrace{\left(1 - \frac\lambda n\right)^{-k}}_{\to 1} \to e^{-\lambda}\frac{\lambda^k}{k!}.$$
The middle limit is the $\left(1 + \frac{x}{n}\right)^n \to e^x$ result from the analysis lesson. In practice: with 1000 independent servers each failing today with probability 0.003, the number of failures is very nearly Pois(3), and $\Pr[\text{no failures}] \approx e^{-3} \approx 0.0498$ (the exact binomial answer is $0.0496$). The approximation is good whenever $n$ is large and $p$ small.

::: viz distribution dist=poisson lambda=3 a=0 b=2 | The Poisson distribution with mean 3, as for the 1000 servers each failing with probability 0.003. The shaded bars, 0 to 2 failures, hold about 0.423 of the probability (the exact binomial value is 0.4229). Increase lambda and watch the bars become more symmetric and bell-shaped: a Poisson with large mean is approximately normal, a first glimpse of the central limit theorem in Section 10.
:::

**The Poisson process.** Exponential times and Poisson counts are two views of one model. Suppose events (requests, packets, failures) arrive so that the gaps between them are independent Exp($\lambda$). Then the number of arrivals in any interval of length $t$ is Pois($\lambda t$), and counts in disjoint intervals are independent. *Idea of proof:* chop $[0, t]$ into $n$ tiny slots of length $\frac{t}{n}$; memorylessness makes each slot an independent trial with success probability about $\frac{\lambda t}{n}$, and the binomial-to-Poisson limit does the rest. This is the arrival model behind queueing analysis ($M/M/1$ queues, where M stands for *Markov*, i.e. memoryless), Erlang's formulas for sizing telephone exchanges and the simulation of chemical reactions.

# The normal distribution
$X \sim \text{N}(\mu, \sigma^2)$ has density
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x - \mu)^2}{2\sigma^2}\right),$$
with mean $\mu$ and variance $\sigma^2$. The **standard normal** $Z \sim \text{N}(0, 1)$ has density $\varphi(z) = \frac{1}{\sqrt{2\pi}}e^{-z^2/2}$ and CDF $\Phi(z)$, which has no formula in elementary functions and is computed numerically (by series and rational approximations, of the kind discussed in the calculus lesson).

**Standardisation.** If $X \sim \text{N}(\mu, \sigma^2)$ then $Z = \frac{X - \mu}{\sigma} \sim \text{N}(0, 1)$ (a linear change of variable, Section 7), so $\Pr[X \le x] = \Phi\!\left(\frac{x - \mu}{\sigma}\right)$. Every normal calculation reduces to $\Phi$. Key values: $\Pr[|Z| < 1] \approx 0.6827$, $\Pr[|Z| < 2] \approx 0.9545$, $\Pr[|Z| < 3] \approx 0.9973$ (the "68-95-99.7 rule") and $\Pr[|Z| < 1.96] \approx 0.9500$. For example, if $X \sim \text{N}(100, 15^2)$ then $\Pr[X > 130] = \Pr[Z > 2] \approx 0.0228$.

**Why does the constant $\frac{1}{\sqrt{2\pi}}$ appear?** Because $\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}$. There is no antiderivative to evaluate, so the proof is one of the most famous tricks in mathematics: square the integral and use polar coordinates.

::: viz steps | The Gaussian integral. Let I be the integral of e to the minus x squared over 2 along the whole real line. Before each step, predict what the next line will be.
**Square it.** Write the integral twice with different dummy variables:
$$I^2 = \int_{-\infty}^\infty e^{-x^2/2}\,dx \int_{-\infty}^\infty e^{-y^2/2}\,dy = \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)/2}\,dx\,dy.$$
A one-dimensional integral we cannot do has become a two-dimensional one, and the integrand depends only on the distance from the origin.
--- step
**Switch to polar coordinates.** With $x = r\cos\theta$, $y = r\sin\theta$, the area element is $dx\,dy = r\,dr\,d\theta$ (the Jacobian from the multivariable calculus lesson), and $x^2 + y^2 = r^2$:
$$I^2 = \int_0^{2\pi}\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta.$$
--- step
**The extra $r$ makes it integrable.** $\frac{d}{dr}\left(-e^{-r^2/2}\right) = r e^{-r^2/2}$, so $\int_0^\infty r e^{-r^2/2}\,dr = \left[-e^{-r^2/2}\right]_0^\infty = 1$.
--- step
**Finish.** $I^2 = \int_0^{2\pi} 1\,d\theta = 2\pi$, and since $I > 0$, $I = \sqrt{2\pi}$. So $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$ integrates to 1, as a density must. (Fubini's theorem justifies treating the product of integrals as a double integral, because the integrand is positive.)
:::

**Mean and variance of $Z$.** $\mathbb{E}[Z] = 0$ by symmetry (the integrand $z\varphi(z)$ is odd and integrable). For the variance, integrate by parts with $u = z$ and $dv = z\varphi(z)\,dz$, using $\varphi'(z) = -z\varphi(z)$:
$$\mathbb{E}[Z^2] = \int z \cdot z\varphi(z)\,dz = \left[-z\varphi(z)\right]_{-\infty}^\infty + \int \varphi(z)\,dz = 0 + 1 = 1.$$

::: viz distribution dist=normal mu=0 sigma=1 a=-1.96 b=1.96 | The standard normal density with the central region from -1.96 to 1.96 shaded: it holds 0.950 of the probability, which is where the 1.96 in every 95% confidence interval comes from. Change the shaded range to -1 to 1 and then -2 to 2 and check the 68% and 95% figures. Then change sigma: the curve flattens and spreads, but the probability within one sigma of the mean stays the same, because standardisation reduces every normal to this one.
:::

**Why the normal is everywhere.** Its ubiquity is not an accident of nature but a theorem: the central limit theorem (Section 10) says that a sum of many independent small effects is approximately normal, whatever the distribution of each effect. Measurement error, the total of many rounding errors and the average of many samples are such sums.

# Transformations and simulation
A recurring question: if $X$ has a known distribution and $Y = g(X)$, what is the distribution of $Y$? There are two methods.

**The CDF method** (always works). Compute $F_Y(y) = \Pr[g(X) \le y]$ by translating the event $\{g(X) \le y\}$ into an event about $X$, then differentiate if you want the density.

*Example.* $X \sim \text{U}(0, 1)$ and $Y = X^2$. For $0 \le y \le 1$, $F_Y(y) = \Pr[X^2 \le y] = \Pr[X \le \sqrt y] = \sqrt y$, so $f_Y(y) = \frac{1}{2\sqrt y}$ on $(0, 1]$. The density is unbounded near 0 (squaring crowds values towards 0) yet integrates to 1. Check by LOTUS: $\mathbb{E}[Y] = \int_0^1 y \cdot \frac{1}{2\sqrt y}\,dy = \frac13 = \int_0^1 x^2\,dx$.

**The change-of-variables formula** (for strictly monotone, differentiable $g$). If $Y = g(X)$ with inverse $x = g^{-1}(y)$, then
$$f_Y(y) = f_X(x)\left|\frac{dx}{dy}\right| = f_X\!\left(g^{-1}(y)\right)\left|\frac{d}{dy}g^{-1}(y)\right|.$$
*Proof.* If $g$ is increasing, $F_Y(y) = \Pr[X \le g^{-1}(y)] = F_X(g^{-1}(y))$; differentiate by the chain rule. If $g$ is decreasing, $F_Y(y) = 1 - F_X(g^{-1}(y))$, and the derivative picks up a minus sign, which the absolute value absorbs. $\blacksquare$ The factor $\left|\frac{dx}{dy}\right|$ is the stretching of the axis: probability is conserved, so where $g$ stretches intervals the density must thin out. In several variables it becomes the absolute value of a Jacobian determinant, exactly as in the Gaussian integral above, and it is the formula at the heart of the "normalising flow" models in machine learning.

*Example: linear maps.* If $Y = aX + b$ with $a \ne 0$, then $f_Y(y) = \frac{1}{|a|}f_X\!\left(\frac{y - b}{a}\right)$. Applied to $Z \sim \text{N}(0, 1)$ with $X = \sigma Z + \mu$, this gives the $\text{N}(\mu, \sigma^2)$ density, which justifies standardisation.

**Inverse transform sampling.** Here is the transformation that matters most in practice. **If $U \sim \text{U}(0, 1)$ and $F$ is a continuous, strictly increasing CDF, then $X = F^{-1}(U)$ has CDF $F$.** *Proof:* $\Pr[F^{-1}(U) \le x] = \Pr[U \le F(x)] = F(x)$, since applying the increasing function $F$ to both sides preserves the inequality and $\Pr[U \le u] = u$. $\blacksquare$ (With the generalised inverse from Section 3 the result holds for every CDF, including discrete ones, where it becomes "pick the first value whose cumulative probability exceeds $U$", the standard way to sample from a list of weights.)

So a program that can generate uniform random numbers can sample any distribution whose quantile function it can compute. For Exp($\lambda$), solving $u = 1 - e^{-\lambda x}$ gives $F^{-1}(u) = -\frac{\ln(1 - u)}{\lambda}$. (Since $1 - U$ is also uniform, $-\frac{\ln U}{\lambda}$ works too.) Here it is, run with a fixed seed:

```python
import numpy as np

rng = np.random.default_rng(2026)      # fixed seed, so the run is reproducible
lam = 2.0                              # rate of the exponential distribution
u = rng.random(100_000)                # 100,000 Uniform(0, 1) samples
x = -np.log(1 - u) / lam               # inverse transform: F^{-1}(u)

print(f"sample mean      {x.mean():.4f}   (theory 1/lam = {1/lam:.4f})")
print(f"sample variance  {x.var():.4f}   (theory 1/lam^2 = {1/lam**2:.4f})")
print(f"P(X > 1) approx  {(x > 1).mean():.4f}   (theory e^-2 = {np.exp(-2):.4f})")
```

Output:

```
sample mean      0.4976   (theory 1/lam = 0.5000)
sample variance  0.2486   (theory 1/lam^2 = 0.2500)
P(X > 1) approx  0.1347   (theory e^-2 = 0.1353)
```

The sample values agree with theory to about two or three decimal places, which is what 100,000 samples should give (Section 10 explains why). The normal distribution's quantile $\Phi^{-1}$ has no closed form, so libraries instead use the **Box-Muller transform**, which turns two uniforms into two independent standard normals using exactly the polar coordinates of the Gaussian integral: $R = \sqrt{-2\ln U_1}$ and $\Theta = 2\pi U_2$ give $Z_1 = R\cos\Theta$, $Z_2 = R\sin\Theta$.

# Joint distributions, independence and covariance
Two random variables $X$ and $Y$ on the same space have a **joint CDF** $F(x, y) = \Pr[X \le x, Y \le y]$. They are **jointly continuous** with joint density $f(x, y) \ge 0$ if
$$\Pr[(X, Y) \in A] = \iint_A f(x, y)\,dx\,dy$$
for (Borel) regions $A$ of the plane. The density integrates to 1 over the plane. Probabilities are volumes under the surface $z = f(x, y)$.

**Marginals.** The density of $X$ alone is obtained by integrating out $y$: $f_X(x) = \int_{-\infty}^\infty f(x, y)\,dy$. (In the discrete case, sum over $y$: the row totals of a table.)

**Independence.** $X$ and $Y$ are independent if $\Pr[X \in A, Y \in B] = \Pr[X \in A]\Pr[Y \in B]$ for all events; for jointly continuous variables this is equivalent to $f(x, y) = f_X(x) f_Y(y)$ for all $x, y$. A quick necessary condition: the region where $f > 0$ must be a "rectangle" (a product of sets). If the support is a triangle such as $0 < x < y < 1$, knowing $X$ restricts the possible values of $Y$, so they cannot be independent.

**Conditional densities.** $f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}$ where $f_X(x) > 0$. It is the continuous version of $\Pr[B \mid A] = \frac{\Pr[A \cap B]}{\Pr[A]}$, and Bayes' rule for densities, $f_{X \mid Y} = \frac{f_{Y \mid X}f_X}{f_Y}$, is the formula behind Bayesian machine learning.

**Covariance and correlation.** For random variables with finite variances,
$$\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)] = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y], \qquad \rho(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sigma_X\sigma_Y}.$$
Covariance measures linear co-movement: positive when $X$ and $Y$ tend to be above their means together. Correlation rescales it to $[-1, 1]$ (by the Cauchy-Schwarz inequality $|\mathbb{E}[UV]| \le \sqrt{\mathbb{E}[U^2]\mathbb{E}[V^2]}$ applied to the centred variables), with $\rho = \pm 1$ exactly when $Y$ is a linear function of $X$.

**The variance of a sum.** Expanding the square,
$$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y).$$
If $X$ and $Y$ are independent, $\mathbb{E}[XY] = \mathbb{E}[X]\mathbb{E}[Y]$ (the double integral of $xy f_X(x)f_Y(y)$ factorises), so the covariance is 0 and variances add. More generally $\operatorname{Var}\left(\sum X_i\right) = \sum \operatorname{Var}(X_i) + 2\sum_{i<j}\operatorname{Cov}(X_i, X_j)$, the identity behind every diversification and variance-reduction argument.

**Uncorrelated does not mean independent.** Let $X \sim \text{U}(-1, 1)$ and $Y = X^2$. Then $Y$ is completely determined by $X$, so they are as dependent as possible. But $\mathbb{E}[X] = 0$ and $\mathbb{E}[XY] = \mathbb{E}[X^3] = 0$ by symmetry, so $\operatorname{Cov}(X, Y) = 0$. Covariance only detects **linear** relationships, and this one is a parabola, symmetric about the axis. Independence implies zero covariance; the converse fails. (For jointly normal variables, and only in special cases like that, zero correlation does imply independence.) This matters in data science: a correlation near zero does not mean two features are unrelated.

# Sums of independent random variables
Many quantities of interest are sums: the total time of a sequence of tasks, the total load on a server, an average of samples. If $X$ and $Y$ are independent with densities $f$ and $g$, the density of $S = X + Y$ is the **convolution**
$$f_S(s) = \int_{-\infty}^\infty f(x)\,g(s - x)\,dx.$$
*Derivation.* $\Pr[S \le s] = \iint_{x + y \le s} f(x)g(y)\,dy\,dx = \int f(x)\,G(s - x)\,dx$, where $G$ is the CDF of $Y$; differentiate under the integral. For each way of splitting $s$ into $x$ and $s - x$, multiply the two densities and add up. (In the discrete case, $\Pr[S = s] = \sum_k \Pr[X = k]\Pr[Y = s - k]$, the same convolution as multiplying polynomials or generating functions.)

**Example: two uniforms.** If $X, Y \sim \text{U}(0, 1)$ are independent, the integrand $f(x)g(s - x)$ is 1 when both $0 \le x \le 1$ and $0 \le s - x \le 1$, so $f_S(s)$ is the length of $[0, 1] \cap [s - 1, s]$: that is $s$ for $0 \le s \le 1$ and $2 - s$ for $1 \le s \le 2$. The sum of two flat densities is a **triangle**. Adding a third gives a piecewise quadratic bell; adding more makes the shape ever closer to a normal curve.

::: viz plot x=-0.5:2.5 y=0:1.1 | The density of the sum of two independent Uniform(0, 1) numbers (the triangle) and the normal density with the same mean, 1, and variance, 1/6. Two flat densities already sum to something bell-like. Compare the areas to the left of 0.5: the triangle gives exactly 0.125, the normal about 0.110. Slide w from 0 to 1 to morph the triangle into the normal curve and see where they differ most: at the peak and in the tails.
y = (1 - w)*(1 - abs(x - 1) + abs(1 - abs(x - 1)))/2 + w*exp(-3*(x - 1)^2)/sqrt(pi/3)
y = exp(-3*(x - 1)^2)/sqrt(pi/3)
param w = 0 [0, 1]
:::

**Moment generating functions.** Convolution integrals get messy. The **moment generating function** (MGF) $M_X(t) = \mathbb{E}[e^{tX}]$ turns them into multiplication: if $X$ and $Y$ are **independent**,
$$M_{X + Y}(t) = \mathbb{E}[e^{tX}e^{tY}] = \mathbb{E}[e^{tX}]\,\mathbb{E}[e^{tY}] = M_X(t)M_Y(t).$$
Two further facts make MGFs useful: the derivatives at 0 give the moments ($M_X'(0) = \mathbb{E}[X]$, $M_X''(0) = \mathbb{E}[X^2]$, from the power series $e^{tX} = \sum \frac{t^kX^k}{k!}$), and if the MGF exists on an interval around 0 it **determines the distribution** (a theorem whose proof is beyond the course, related to the uniqueness of Laplace transforms).

| Distribution | MGF $M(t)$ |
|---|---|
| Poisson($\lambda$) | $\exp(\lambda(e^t - 1))$ |
| Exp($\lambda$) | $\frac{\lambda}{\lambda - t}$ for $t < \lambda$ |
| N($\mu, \sigma^2$) | $\exp(\mu t + \frac12\sigma^2t^2)$ |

Two consequences, each in one line:

- **Poisson plus Poisson is Poisson.** If $X \sim \text{Pois}(\lambda)$ and $Y \sim \text{Pois}(\mu)$ are independent, $M_{X+Y}(t) = e^{\lambda(e^t - 1)}e^{\mu(e^t - 1)} = e^{(\lambda + \mu)(e^t - 1)}$, so $X + Y \sim \text{Pois}(\lambda + \mu)$. Merging two independent request streams gives a Poisson stream with the combined rate.
- **Normal plus normal is normal.** Independent N$(\mu_1, \sigma_1^2)$ and N$(\mu_2, \sigma_2^2)$ sum to N$(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$: means add and variances add, so standard deviations add "in quadrature".

The MGF's exponential twist is also the engine of **Chernoff bounds**: $\Pr[X \ge a] \le e^{-ta}M_X(t)$ for every $t > 0$ (Markov's inequality applied to $e^{tX}$), which gives the exponentially small tail bounds used to analyse randomised algorithms, load balancing and hashing.

# Limit theorems: the law of large numbers and the central limit theorem
Let $X_1, X_2, \ldots$ be independent and identically distributed (i.i.d.) with mean $\mu$ and finite variance $\sigma^2$, and let $\bar X_n = \frac{1}{n}(X_1 + \cdots + X_n)$ be the sample mean. By linearity $\mathbb{E}[\bar X_n] = \mu$, and by independence
$$\operatorname{Var}(\bar X_n) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n}.$$
The spread of the average shrinks like $\frac{\sigma}{\sqrt n}$. Two theorems say what that means.

**The weak law of large numbers (WLLN).** For every $\varepsilon > 0$, $\Pr\left[|\bar X_n - \mu| \ge \varepsilon\right] \to 0$ as $n \to \infty$.

*Proof.* By Chebyshev's inequality, $\Pr\left[|\bar X_n - \mu| \ge \varepsilon\right] \le \frac{\operatorname{Var}(\bar X_n)}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2} \to 0$. $\blacksquare$

This is convergence **in probability**: a new kind of limit, not quite the $\varepsilon$-$N$ limit of a sequence of numbers but built from one (for each $\varepsilon$, a sequence of probabilities tends to 0). The proof gives a usable bound, too: to be at least 95% sure that the average of variables with $\sigma^2 = 1$ is within $0.1$ of $\mu$, it suffices that $\frac{1}{n(0.01)} \le 0.05$, that is $n \ge 2000$. (The **strong** law, that $\bar X_n \to \mu$ with probability 1, is true but harder; and the finite-variance hypothesis matters, as the Cauchy distribution shows.) The WLLN is why frequencies estimate probabilities, why Monte Carlo works at all, and why a casino's takings are predictable even though each bet is not.

**The central limit theorem (CLT).** Under the same hypotheses, the standardised sum converges in distribution to the standard normal: for every real $z$,
$$\Pr\left[\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \le z\right] \to \Phi(z), \qquad \text{equivalently} \qquad \Pr\left[\frac{\bar X_n - \mu}{\sigma/\sqrt n} \le z\right] \to \Phi(z).$$
*Idea of proof.* Standardise each term, $Y_i = \frac{X_i - \mu}{\sigma}$, with mean 0 and variance 1, so $M_{Y}(t) = 1 + \frac{t^2}{2} + o(t^2)$ near 0 (Taylor). The MGF of $\frac{1}{\sqrt n}\sum Y_i$ is
$$\left(M_Y\!\left(\tfrac{t}{\sqrt n}\right)\right)^n = \left(1 + \frac{t^2}{2n} + o\!\left(\tfrac1n\right)\right)^n \to e^{t^2/2},$$
the MGF of N(0, 1), once more by the $\left(1 + \frac{x}{n}\right)^n \to e^x$ limit. A continuity theorem for MGFs (beyond the course) turns convergence of MGFs into convergence of CDFs. The full proof uses characteristic functions, which exist even when MGFs do not.

The CLT is remarkable for what it does **not** need: the $X_i$ can be uniform, exponential, Bernoulli or lopsided in any way, provided they are independent with finite variance. The sum forgets everything about the individual distribution except its mean and variance.

**Using the CLT: normal approximations.** If $S$ is a sum of 100 i.i.d. Exp(1) task times (mean 100, standard deviation 10), then $\Pr[S > 110] \approx \Pr[Z > 1] \approx 0.1587$; the exact answer (a gamma distribution) is $0.1583$. For a binomial, which is a sum of Bernoulli variables, use a **continuity correction**: a discrete value $k$ corresponds to the interval $[k - \frac12, k + \frac12]$. For $X \sim \text{Bin}(100, \frac12)$ (mean 50, standard deviation 5), $\Pr[X \ge 60] \approx \Pr\left[Z \ge \frac{59.5 - 50}{5}\right] = \Pr[Z \ge 1.9] \approx 0.0287$, against an exact $0.0284$; without the correction you would get $\Pr[Z \ge 2] \approx 0.0228$, noticeably worse.

**Monte Carlo and the $\frac{1}{\sqrt n}$ law.** To estimate a quantity $\theta = \mathbb{E}[X]$, average $n$ independent samples. By the CLT the error is approximately normal with standard deviation $\frac{\sigma}{\sqrt n}$, so a 95% error bar is about $\pm 1.96\frac{\sigma}{\sqrt n}$. Halving the error costs four times the samples; each extra decimal digit costs a factor of 100. Here is the classic estimate of $\pi$ from random points in the unit square (a point lands in the quarter disc with probability $\frac{\pi}{4}$):

```python
import numpy as np

rng = np.random.default_rng(7)
for n in [100, 10_000, 1_000_000]:
    pts = rng.random((n, 2))                      # n points in the unit square
    inside = (pts ** 2).sum(axis=1) <= 1          # indicator: inside the quarter disc
    est = 4 * inside.mean()
    se = 4 * inside.std() / np.sqrt(n)            # estimated standard error
    print(f"n = {n:>9,}: estimate {est:.4f}, error {est - np.pi:+.4f}, standard error {se:.4f}")
```

Output:

```
n =       100: estimate 3.0800, error -0.0616, standard error 0.1683
n =    10,000: estimate 3.1620, error +0.0204, standard error 0.0163
n = 1,000,000: estimate 3.1437, error +0.0021, standard error 0.0016
```

Each factor of 100 in $n$ shrinks the standard error by a factor of 10, and the actual errors are of the size the standard errors predict (the second is somewhat over one standard error, as happens about a third of the time). The $\frac{1}{\sqrt n}$ rate does not depend on the dimension of the problem, which is why Monte Carlo beats grid-based numerical integration in high dimensions, and why it is used for rendering, finance and Bayesian inference.

# How probability theory is assessed at university
University examinations (Stat 110, CS109, Cambridge Part IA Introduction to Probability, MIT 18.05) mix calculation with short proofs. The common question types, with a method for each:

1. **Find a constant, a probability, a mean, a variance or a quantile from a density or CDF.** Normalise ($\int f = 1$), integrate over the event, use LOTUS for $\mathbb{E}[g(X)]$, and use $\mathbb{E}[X^2] - \mu^2$ for the variance. Always check the support: limits of integration come from where $f > 0$.
2. **Find the distribution of $Y = g(X)$.** Default to the CDF method; use the change-of-variables formula only for monotone $g$, and never forget the absolute derivative. Say what the support of $Y$ is.
3. **Joint distributions.** Sketch the support first; it gives the limits of integration and often settles independence at a glance. Marginals integrate out the other variable; covariance needs $\mathbb{E}[XY]$ as a double integral.
4. **Sums.** Independent Poissons, normals and (with equal rates) exponentials have named sums; prove them with MGFs. Otherwise convolve, splitting the integral where the support changes.
5. **Limit theorems.** For "how many samples" questions, use Chebyshev for a guaranteed (conservative) bound and the CLT for an approximate (sharper) one, and say which you are using. For normal approximations to discrete counts, use the continuity correction.
6. **Short proofs.** Memorylessness, the WLLN from Chebyshev, inverse transform sampling, the variance of a sum: these are bookwork and appear as the first part of longer questions.

A final habit from CS109 and Stat 110: **simulate to check**. A ten-line program like the ones above catches most algebra slips in a probability calculation, and the course problem sets encourage it.

# Worked examples
::: example d1 | Working with a density
A random variable $X$ has density $f(x) = c x^2$ for $0 \le x \le 3$ and $0$ otherwise. Find $c$, $\Pr[X > 2]$, $\mathbb{E}[X]$, $\operatorname{Var}(X)$ and the median.
--- solution
**Normalise.** $\int_0^3 c x^2\,dx = c \cdot 9 = 1$, so $c = \frac19$.

**Probability.** $\Pr[X > 2] = \int_2^3 \frac{x^2}{9}\,dx = \frac{27 - 8}{27} = \frac{19}{27} \approx 0.704$.

**Mean.** $\mathbb{E}[X] = \int_0^3 x \cdot \frac{x^2}{9}\,dx = \frac{1}{9}\cdot\frac{81}{4} = \frac94 = 2.25$.

**Variance.** $\mathbb{E}[X^2] = \int_0^3 \frac{x^4}{9}\,dx = \frac{1}{9}\cdot\frac{243}{5} = \frac{27}{5}$, so $\operatorname{Var}(X) = \frac{27}{5} - \frac{81}{16} = \frac{432 - 405}{80} = \frac{27}{80} \approx 0.3375$.

**Median.** The CDF on $[0, 3]$ is $F(x) = \frac{x^3}{27}$. Solving $\frac{x^3}{27} = \frac12$ gives $x = \frac{3}{\sqrt[3]{2}} \approx 2.381$.

**Comment.** The median exceeds the mean because the density increases: most mass sits near 3, with a long tail to the left that pulls the mean down. Checking $c$ first, and the support throughout, avoids most errors.
:::

::: example d2 | Arrivals at a server: exponential and Poisson together
Requests reach a server as a Poisson process with rate 4 per second. (a) Find the probability that no request arrives in a given half-second. (b) The server has been idle for a full second. Find the probability that it stays idle for at least another half-second. (c) Find the probability of exactly 8 requests in a 2-second window.
--- solution
**(a)** The gap $T$ until the next request is Exp(4), so $\Pr[T > 0.5] = e^{-4 \times 0.5} = e^{-2} \approx 0.1353$. Equivalently, the count in half a second is Pois(2), and $\Pr[N = 0] = e^{-2}$: the two views agree, as they must.

**(b)** By memorylessness, $\Pr[T > 1.5 \mid T > 1] = \Pr[T > 0.5] = e^{-2} \approx 0.1353$. The second of idleness carries no information about the future.

**(c)** The count in 2 seconds is Pois($4 \times 2$) = Pois(8), so
$$\Pr[N = 8] = e^{-8}\frac{8^8}{8!} \approx 0.1396.$$

**Comment.** Part (b) surprises people: an idle server is not "due" a request. If real traffic shows that long idle periods make requests more likely soon, the arrivals are not a Poisson process, and the queueing formulas built on it will mislead.
:::

::: example d2 | Deriving and simulating a transformed distribution
Let $U \sim \text{U}(0, 1)$. (a) Show that $X = -\frac{1}{\lambda}\ln U$ is Exp($\lambda$). (b) Find the density of $Y = e^{Z}$ where $Z \sim \text{N}(0, 1)$, and its median and mean.
--- solution
**(a)** $X$ takes values in $(0, \infty)$. For $x > 0$, using that $\ln$ is increasing,
$$\Pr[X > x] = \Pr\left[-\tfrac1\lambda \ln U > x\right] = \Pr[\ln U < -\lambda x] = \Pr[U < e^{-\lambda x}] = e^{-\lambda x}.$$
So $F_X(x) = 1 - e^{-\lambda x}$, the Exp($\lambda$) CDF. This is inverse transform sampling with $1 - U$ replaced by the equally uniform $U$.

**(b)** $g(z) = e^z$ is increasing with inverse $z = \ln y$ and $\frac{dz}{dy} = \frac1y$ for $y > 0$. By the change-of-variables formula,
$$f_Y(y) = \varphi(\ln y)\cdot\frac{1}{y} = \frac{1}{y\sqrt{2\pi}}e^{-(\ln y)^2/2}, \qquad y > 0.$$
This is the **log-normal** distribution. Its median is $e^{0} = 1$, because $\Pr[Y \le 1] = \Pr[Z \le 0] = \frac12$ (monotone maps preserve medians). Its mean, by LOTUS and the normal MGF with $t = 1$, is $\mathbb{E}[e^Z] = M_Z(1) = e^{1/2} \approx 1.6487$.

**Comment.** Mean above median again signals a right-skewed distribution. Log-normals model quantities that grow multiplicatively, such as file sizes and response times, and the gap between their mean and median is why "average latency" can be misleading.
:::

::: example d3 | A joint density: marginals, independence and covariance
$(X, Y)$ has joint density $f(x, y) = x + y$ on the unit square $0 \le x, y \le 1$ (and 0 elsewhere). Find the marginal density of $X$, $\mathbb{E}[X]$, $\operatorname{Cov}(X, Y)$ and $\rho(X, Y)$, decide whether $X$ and $Y$ are independent, and find $\Pr[X + Y \le 1]$.
--- solution
**Check.** $\int_0^1\int_0^1 (x + y)\,dy\,dx = \int_0^1 (x + \frac12)\,dx = 1$. Good.

**Marginal.** $f_X(x) = \int_0^1 (x + y)\,dy = x + \frac12$ for $0 \le x \le 1$. By symmetry $f_Y(y) = y + \frac12$.

**Independence.** $f_X(x)f_Y(y) = (x + \frac12)(y + \frac12) \ne x + y$ (for example at $x = y = 0$ the product is $\frac14$ but $f = 0$), so $X$ and $Y$ are **not** independent, even though the support is a square.

**Moments.** $\mathbb{E}[X] = \int_0^1 x(x + \frac12)\,dx = \frac13 + \frac14 = \frac{7}{12}$; $\mathbb{E}[X^2] = \int_0^1 x^2(x + \frac12)\,dx = \frac14 + \frac16 = \frac{5}{12}$, so $\operatorname{Var}(X) = \frac{5}{12} - \frac{49}{144} = \frac{11}{144}$. Next,
$$\mathbb{E}[XY] = \int_0^1\int_0^1 xy(x + y)\,dx\,dy = \int_0^1\int_0^1 (x^2y + xy^2)\,dx\,dy = \tfrac16 + \tfrac16 = \tfrac13.$$

**Covariance and correlation.** $\operatorname{Cov}(X, Y) = \frac13 - \left(\frac{7}{12}\right)^2 = \frac{48 - 49}{144} = -\frac{1}{144}$, and $\rho = \frac{-1/144}{11/144} = -\frac{1}{11} \approx -0.091$.

**Region.** $\Pr[X + Y \le 1] = \int_0^1\int_0^{1 - x}(x + y)\,dy\,dx = \int_0^1 \left(x(1 - x) + \frac{(1 - x)^2}{2}\right)dx = \frac16 + \frac16 = \frac13$.

**Comment.** A rectangular support is necessary for independence but not sufficient: the density must also factorise. The weak negative correlation reflects that the density is largest when **one** of $x, y$ is large, not specifically both.
:::

::: example d3 | Sizing a Monte Carlo simulation
A Monte Carlo program estimates $\pi$ as $4\bar I_n$, where $I_k$ is the indicator that a uniform random point in the unit square lies in the quarter disc. How many points are needed for the estimate to be within $0.01$ of $\pi$ with probability about 95%? What guarantee does Chebyshev's inequality give for the same $n$?
--- solution
**Variance of one sample.** $I_k$ is Bernoulli($p$) with $p = \frac\pi4 \approx 0.7854$, so $4I_k$ has standard deviation $\sigma = 4\sqrt{p(1 - p)} \approx 4\sqrt{0.7854 \times 0.2146} \approx 1.642$.

**CLT.** $4\bar I_n$ is approximately normal with mean $\pi$ and standard deviation $\frac{\sigma}{\sqrt n}$. For a 95% chance of error at most $0.01$ we need $1.96\frac{\sigma}{\sqrt n} \le 0.01$, so
$$n \ge \left(\frac{1.96 \times 1.642}{0.01}\right)^2 \approx 103{,}599.$$
About 104,000 points.

**Chebyshev.** For that $n$, $\Pr[|4\bar I_n - \pi| \ge 0.01] \le \frac{\sigma^2}{n(0.01)^2} = \frac{1}{1.96^2} \approx 0.26$. So Chebyshev only guarantees about 74% confidence, not 95%. To guarantee 95% by Chebyshev we would need $n \ge \frac{\sigma^2}{0.05 \times 0.0001} \approx 539{,}000$, over five times as many.

**Comment.** The CLT gives a sharp approximate answer; Chebyshev gives a weaker guaranteed one that needs no normal approximation. Both scale as $\frac{1}{\varepsilon^2}$: to get one more decimal digit you need 100 times as many points.
:::

::: stretch | A race of exponential clocks
Let $T_1, \ldots, T_n$ be independent with $T_i \sim \text{Exp}(\lambda_i)$ (for instance, the times until each of $n$ servers next fails).

(a) Prove that $M = \min(T_1, \ldots, T_n)$ is Exp($\lambda_1 + \cdots + \lambda_n$).

(b) Prove that $\Pr[T_1 \text{ is the minimum}] = \dfrac{\lambda_1}{\lambda_1 + \cdots + \lambda_n}$.

(c) Now let every $\lambda_i = 1$. Use memorylessness and (a) to show that the expected time until **all** $n$ servers have failed is the harmonic number $H_n = 1 + \frac12 + \cdots + \frac1n$.
--- solution
**(a)** $M > t$ exactly when every $T_i > t$, so by independence $\Pr[M > t] = \prod_i e^{-\lambda_i t} = e^{-(\sum\lambda_i)t}$, the survival function of Exp($\sum \lambda_i$). $\blacksquare$

**(b)** Let $\Lambda = \lambda_2 + \cdots + \lambda_n$ and $R = \min(T_2, \ldots, T_n) \sim \text{Exp}(\Lambda)$ by (a), independent of $T_1$. Then
$$\Pr[T_1 < R] = \int_0^\infty \lambda_1 e^{-\lambda_1 t}\Pr[R > t]\,dt = \int_0^\infty \lambda_1 e^{-(\lambda_1 + \Lambda)t}\,dt = \frac{\lambda_1}{\lambda_1 + \Lambda}. \ \blacksquare$$
(Ties have probability 0 for continuous variables.)

**(c)** With all rates 1, the first failure comes after time $\text{Exp}(n)$ by (a), with mean $\frac1n$. At that moment the other $n - 1$ servers, by memorylessness, are as good as new, so the wait for the next failure is the minimum of $n - 1$ fresh Exp(1) clocks: Exp($n - 1$), mean $\frac{1}{n-1}$. Continuing, the time until all have failed is a sum of independent Exp($n$), Exp($n - 1$), ..., Exp(1) gaps, so by linearity
$$\mathbb{E}[\max T_i] = \frac1n + \frac{1}{n-1} + \cdots + 1 = H_n \approx \ln n.$$
For $n = 3$ this is $\frac{11}{6} \approx 1.833$ (a simulation with a million trials gives $1.835$).

**Comment.** Part (b) is the rule behind the Gillespie algorithm for simulating chemical reactions and behind many queueing simulations: to simulate competing exponential events, draw the time from the total rate and choose which event happened with probability proportional to its rate. Part (c) is the continuous twin of the coupon collector problem, and $H_n$ appears for the same reason.
:::

# Common mistakes
- **Treating a density as a probability.** $f(x)$ can exceed 1, and $\Pr[X = x] = 0$ for continuous $X$. Probabilities come from **areas** under $f$.
- **Forgetting the support.** Limits of integration must follow where the density is positive; with joint densities, sketch the region before writing any integral.
- **Dropping the absolute value, or the derivative, in a change of variables.** $f_Y(y) = f_X(g^{-1}(y))$ without the factor $\left|\frac{dx}{dy}\right|$ does not even integrate to 1. Use the CDF method when $g$ is not monotone (as for $Y = X^2$ with $X$ symmetric about 0).
- **Assuming independence from zero covariance.** $X \sim \text{U}(-1, 1)$ and $Y = X^2$ are uncorrelated and completely dependent.
- **Adding standard deviations.** For independent variables, **variances** add; standard deviations add in quadrature. Without independence you need the covariance term too.
- **Using MGF multiplication without independence.** $M_{X+Y} = M_XM_Y$ needs $X$ and $Y$ independent.
- **Misreading memorylessness.** It says the **remaining** time has the original distribution, not that the total time is unaffected by what has happened.
- **Forgetting the continuity correction** when approximating a discrete count by a normal, or using it for a continuous variable.
- **Applying the CLT or LLN to heavy tails.** Both need finite variance (the LLN at least a finite mean); Cauchy averages never settle.
- **Confusing $\frac{\sigma}{\sqrt n}$ with $\frac{\sigma}{n}$.** The standard deviation of a sample mean shrinks like $\frac{1}{\sqrt n}$; this is why accuracy is expensive.

# Exam technique
- **Write down the distribution with its parameters** before calculating: "$T \sim \text{Exp}(4)$, so $\Pr[T > t] = e^{-4t}$". Half of a typical mark scheme is for identifying the right model.
- **Know the standard table by heart**: densities or mass functions, means, variances and MGFs of uniform, exponential, normal, Poisson, binomial and geometric. Derivations are quicker when you know where you are going.
- **State which theorem you use and check its hypotheses**: independence for variance addition and MGF products; finite variance for the CLT; monotonicity for the change-of-variables formula.
- **For "find the distribution" questions, finish with the support**: "$f_Y(y) = \frac{1}{2\sqrt y}$ for $0 < y \le 1$, and 0 otherwise".
- **Give exact answers first** ($\frac{19}{27}$, $e^{-2}$), then decimals to three or four significant figures.
- **Sanity-check**: probabilities in $[0, 1]$, variances positive, a density integrating to 1, the mean inside the support. A quick simulation is the best check of all when you have a computer.

# Board notes
- **Harvard Stat 110** (Blitzstein): random variables and CDFs, continuous distributions (uniform, normal, exponential, with universality of the uniform as its name for inverse transform sampling), moments and MGFs, joint distributions and covariance, transformations and convolutions, and the limit theorems, following the textbook chapters cited below.
- **Stanford CS109** (Probability for Computer Scientists): continuous random variables, the normal and exponential, joint distributions, independence, covariance, sums, the central limit theorem, sampling and simulation, with applications to machine learning.
- **MIT**: 18.05 (Introduction to Probability and Statistics) covers continuous random variables, joint distributions, covariance and the CLT in its first half; 6.3700 (formerly 6.041) treats the same material with derived distributions and Poisson processes.
- **Cambridge**: the Computer Science Tripos Part IA *Introduction to Probability* course covers continuous random variables, the exponential and normal, moment generating functions and the limit theorems; the Mathematical Tripos Part IA *Probability* course proves them with more rigour.
- **German and Chinese programmes**: *Stochastik für Informatiker* and Tsinghua's probability courses start from Kolmogorov's axioms and $\sigma$-algebras, and expect proofs of results such as the WLLN.
- **A level**: Mathematics covers the normal distribution and normal approximation to the binomial; Further Mathematics (Statistics options) adds continuous random variables with densities, the Poisson distribution, the exponential distribution in some boards, and the CLT for sample means. Joint densities, transformations, MGFs and convolutions are university material.

# Connections
- *Probability for computer science*: the discrete foundation (expectation, linearity, indicators, Chebyshev) on which this lesson builds; Chernoff bounds extend its tail bounds using MGFs.
- *Real analysis essentials*: continuity of probability is a limit theorem for sets; $\left(1 + \frac{x}{n}\right)^n \to e^x$ gives both the Poisson limit and the CLT; convergence in probability is a new kind of limit.
- *Single-variable* and *Multivariable calculus*: integration by parts for moments, improper integrals for heavy tails, the Jacobian for change of variables and the Gaussian integral.
- *Counting and generating functions*: MGFs are exponential generating functions of the moments, and discrete convolution is multiplication of generating functions.
- *Information theory and entropy*: entropy is an expectation, and the normal maximises entropy for a given variance.
- Machine learning and data science: maximum likelihood, Bayesian inference, Gaussian models, normalising flows and Monte Carlo estimation all use the tools here directly.

# Summary
- **Axioms**: non-negativity, $\Pr[\Omega] = 1$, countable additivity; events form a $\sigma$-algebra. Continuity of probability: increasing or decreasing events pass to the limit. Probability 0 is not impossibility.
- **CDF** $F(x) = \Pr[X \le x]$: non-decreasing, limits 0 and 1, right-continuous. Density $f = F'$, probability per unit length, may exceed 1.
- **Uniform**: mean $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$. **Exponential**: $\Pr[T > t] = e^{-\lambda t}$, mean $\frac1\lambda$, the only memoryless continuous distribution. **Poisson**: limit of Bin($n, \frac\lambda n$), mean = variance = $\lambda$; gaps Exp, counts Poisson.
- **Normal**: standardise with $Z = \frac{X - \mu}{\sigma}$; $\int e^{-x^2/2} = \sqrt{2\pi}$ by polar coordinates; 68-95-99.7, and 1.96 for 95%.
- **Transformations**: CDF method; $f_Y = f_X\left|\frac{dx}{dy}\right|$ for monotone $g$; $F^{-1}(U) \sim F$ (inverse transform sampling); Box-Muller for normals.
- **Joint**: marginals integrate out; independence means the density factorises; $\operatorname{Var}(X + Y) = \operatorname{Var}X + \operatorname{Var}Y + 2\operatorname{Cov}(X, Y)$; zero covariance does not imply independence.
- **Sums**: convolution (two uniforms make a triangle); $M_{X+Y} = M_XM_Y$ for independent variables; Poissons and normals are closed under independent sums.
- **Limits**: $\operatorname{Var}(\bar X_n) = \frac{\sigma^2}{n}$; WLLN by Chebyshev; CLT: standardised sums tend to N(0, 1). Monte Carlo error $\approx \frac{\sigma}{\sqrt n}$.

# Sources
- J. K. Blitzstein and J. Hwang, *Introduction to Probability* (2nd edition, free online via the Harvard Stat 110 site), Chapter 3 (random variables and their distributions, CDFs), Chapter 4 (expectation, LOTUS), Chapter 5 (continuous random variables: uniform, universality of the uniform, normal, exponential, Poisson processes), Chapter 6 (moments and moment generating functions), Chapter 7 (joint distributions, covariance and correlation), Chapter 8 (transformations and convolutions) and Chapter 10 (inequalities and limit theorems: Chebyshev, the laws of large numbers, the central limit theorem).
- Harvard Statistics 110 (Joe Blitzstein), course site and strategic practice problems with solutions (stat110.hsites.harvard.edu), for the lecture schedule and the style of exercise.
- Stanford CS109 *Probability for Computer Scientists* (Chris Piech and others), course reader chapter on continuous variables and the lecture on the central limit theorem (web.stanford.edu/class/cs109), for the computing applications and simulation emphasis.
- MIT OpenCourseWare 18.05 *Introduction to Probability and Statistics* (Spring 2022), class readings on continuous random variables, joint distributions and covariance, and the central limit theorem.
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J, 2017 edition, free PDF), the chapters on random variables and deviation from the mean, for the discrete foundations and Chebyshev's inequality.
- University of Cambridge Computer Science Tripos, Part IA *Introduction to Probability* course description, for the scope of the Cambridge course.
- Every number in this lesson (the worked-example answers, the normal and Poisson probabilities, the exact binomial and gamma comparisons, the triangle-versus-normal areas, the Monte Carlo sample size, the race-of-clocks simulation, and every question answer) was checked by running Python with NumPy, SciPy and SymPy; both code blocks were run exactly as printed, and their outputs are reproduced verbatim.

# Retrieval
Q: Kolmogorov's three axioms.
A: $\Pr[A] \ge 0$; $\Pr[\Omega] = 1$; countable additivity for pairwise disjoint events.

Q: The three properties that characterise a CDF.
A: Non-decreasing; tends to 0 at $-\infty$ and 1 at $+\infty$; right-continuous.

Q: Can a density exceed 1? Give an example.
A: Yes: U$(0, \frac12)$ has density 2. A density is probability per unit length; only its integral must be 1.

Q: Mean and variance of U$(a, b)$.
A: $\frac{a + b}{2}$ and $\frac{(b - a)^2}{12}$.

Q: State and justify the memoryless property.
A: $\Pr[T > s + t \mid T > s] = \Pr[T > t]$ for $T \sim \text{Exp}(\lambda)$, since $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$. Exponential is the only continuous memoryless distribution.

Q: When does Bin($n, p$) look like a Poisson, and with what parameter?
A: $n$ large, $p$ small, $np = \lambda$ moderate: approximately Pois($np$).

Q: The value of $\int_{-\infty}^\infty e^{-x^2/2}\,dx$, and how it is proved.
A: $\sqrt{2\pi}$: square the integral and change to polar coordinates, where the factor $r$ makes it integrable.

Q: Change-of-variables formula for monotone $g$.
A: $f_Y(y) = f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$.

Q: Inverse transform sampling.
A: If $U \sim \text{U}(0,1)$, then $F^{-1}(U)$ has CDF $F$. For Exp($\lambda$): $-\frac{\ln(1 - U)}{\lambda}$.

Q: Variance of a sum of two random variables.
A: $\operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$; the covariance is 0 if they are independent.

Q: An example of uncorrelated but dependent random variables.
A: $X \sim \text{U}(-1, 1)$ and $Y = X^2$: $\operatorname{Cov} = \mathbb{E}[X^3] = 0$, yet $Y$ is a function of $X$.

Q: What does the MGF do to sums of independent variables?
A: $M_{X+Y}(t) = M_X(t)M_Y(t)$. So independent Poissons sum to a Poisson, and independent normals to a normal.

Q: The weak law of large numbers and its one-line proof.
A: $\Pr[|\bar X_n - \mu| \ge \varepsilon] \to 0$; Chebyshev gives the bound $\frac{\sigma^2}{n\varepsilon^2}$.

Q: The central limit theorem.
A: For i.i.d. variables with finite variance, $\frac{S_n - n\mu}{\sigma\sqrt n}$ converges in distribution to N(0, 1).

# Questions
::: q mcq d1 id=prt-01 sec=1
Which quantity in computing is most naturally modelled by a continuous distribution, not a discrete one?
- [ ] The number of collisions in a hash table.
- [x] The time until the next request arrives at a server.
- [ ] The number of comparisons made by randomised quicksort.
- [ ] The number of heads in 100 coin flips.
--- explanation
Waiting times take values in a continuum and are modelled by the exponential distribution. The other three are counts, with discrete distributions (though a count can be **approximated** by a normal or Poisson, as Sections 5 and 10 show).
:::

::: q mcq d2 id=prt-02 sec=2 kind=detail
Why do the axioms require only **countable** additivity rather than additivity over arbitrary (possibly uncountable) collections of disjoint events?
- [ ] Because uncountable sums of probabilities are always infinite.
- [x] Because for a uniform point in $[0, 1]$ each single point has probability 0, and uncountable additivity would force $\Pr[[0, 1]] = 0$.
- [ ] Because countable additivity is needed only for finite sample spaces.
- [ ] Because uncountable unions of events are never events.
--- explanation
$[0, 1]$ is the disjoint union of its points, each of probability 0; adding uncountably many zeros would give 0, contradicting $\Pr[\Omega] = 1$. Uncountable sums of zeros are 0, not infinite; countable additivity matters most for **infinite** spaces; and some uncountable unions (such as an interval, a union of points) are events.
:::

::: q numeric d1 id=prt-03 sec=2 answer=0 tol=0
A fair coin is tossed forever. Let $B_n$ be the event that the first $n$ tosses are all tails, so $\Pr[B_n] = 2^{-n}$ and $B_1 \supseteq B_2 \supseteq \cdots$. Using continuity of probability, what is the probability that every toss is tails?
--- explanation
The events decrease to $\bigcap B_n$ = "all tails", so its probability is $\lim 2^{-n} = 0$. The outcome is possible (it is a point of the sample space) but has probability 0.
:::

::: q mcq d2 id=prt-04 sec=3
Which of these functions is **not** a valid CDF?
- [ ] $F(x) = 1 - e^{-x}$ for $x \ge 0$, and 0 for $x < 0$.
- [ ] $F(x) = 0$ for $x < 1$, $\frac12$ for $1 \le x < 2$, and 1 for $x \ge 2$.
- [x] $F(x) = \frac{x^2}{1 + x^2}$ for all real $x$.
- [ ] $F(x) = \frac12 + \frac1\pi\arctan x$ for all real $x$.
--- explanation
$\frac{x^2}{1 + x^2} \to 1$ as $x \to -\infty$ and is not non-decreasing (it falls on $(-\infty, 0]$), so it fails two properties. The first is the Exp(1) CDF, the second is a discrete CDF with jumps at 1 and 2 (right-continuous, as required), and the fourth is the Cauchy CDF.
:::

::: q numeric d2 id=prt-05 sec=3 answer=0.1875 tol=0.0001
$X$ has CDF $F(x) = 1 - \frac{1}{x^2}$ for $x \ge 1$ (and 0 for $x < 1$). Find $\Pr[2 < X \le 4]$.
--- explanation
$F(4) - F(2) = \left(1 - \frac1{16}\right) - \left(1 - \frac14\right) = \frac{3}{16} = 0.1875$.
:::

::: q mcq d1 id=prt-06 sec=4 kind=detail
$X \sim \text{U}(0, 0.5)$. Which statement is correct?
- [ ] $X$ is not a valid random variable, because its density is 2, which exceeds 1.
- [x] Its density is 2 on $[0, 0.5]$, and $\Pr[X = 0.25] = 0$.
- [ ] Its density is 0.5 on $[0, 0.5]$.
- [ ] $\Pr[X < 0.25] < \Pr[X \le 0.25]$.
--- explanation
The density must integrate to 1 over an interval of length 0.5, so it is 2: a density is probability per unit length and may exceed 1. Single points have probability 0, so strict and non-strict inequalities give the same probability (both 0.5 here).
:::

::: q numeric d2 id=prt-07 sec=4 answer=0.15625 tol=0.0001
$X$ has density $f(x) = c\,x(2 - x)$ on $[0, 2]$. Find $\Pr[X < 0.5]$.
--- explanation
$\int_0^2 x(2 - x)\,dx = \frac43$, so $c = \frac34$. Then $\Pr[X < 0.5] = \frac34\int_0^{0.5}(2x - x^2)\,dx = \frac34\left(0.25 - \frac{1}{24}\right) = \frac{5}{32} = 0.15625$.
:::

::: q numeric d2 id=prt-08 sec=5 answer=0.3679 tol=0.0005
A component's lifetime is exponential with mean 2 years. Given that it has already lasted 1 year, what is the probability that it lasts more than 3 years in total?
--- explanation
The rate is $\lambda = \frac12$. By memorylessness, $\Pr[T > 3 \mid T > 1] = \Pr[T > 2] = e^{-2/2} = e^{-1} \approx 0.3679$.
:::

::: q numeric d2 id=prt-09 sec=5 kind=detail answer=0.0498 tol=0.0005
Each of 1000 servers independently fails today with probability 0.003. Using the Poisson approximation, what is the probability that none fails?
--- explanation
The number of failures is approximately Pois($1000 \times 0.003$) = Pois(3), so $\Pr[0] \approx e^{-3} \approx 0.0498$. The exact binomial value $(0.997)^{1000} \approx 0.0496$ is very close.
:::

::: q mcq d2 id=prt-10 sec=5
Requests arrive as a Poisson process with rate $\lambda$. Which statement is **false**?
- [ ] The gaps between arrivals are independent Exp($\lambda$).
- [ ] The number of arrivals in an interval of length $t$ is Pois($\lambda t$).
- [ ] The numbers of arrivals in disjoint intervals are independent.
- [x] After a long gap with no arrivals, the next arrival is likely to come sooner than usual.
--- explanation
Memorylessness means the remaining wait is always Exp($\lambda$), however long you have waited. The other three are the defining properties of the Poisson process.
:::

::: q numeric d2 id=prt-11 sec=6 answer=0.0228 tol=0.0005
$X \sim \text{N}(100, 15^2)$. Find $\Pr[X > 130]$.
--- explanation
Standardise: $\Pr\left[Z > \frac{130 - 100}{15}\right] = \Pr[Z > 2] = 1 - \Phi(2) \approx 0.0228$.
:::

::: q mcq d1 id=prt-12 sec=6 kind=detail
For $Z \sim \text{N}(0, 1)$, which value is closest to $\Pr[-2 < Z < 2]$?
- [ ] 0.6827
- [ ] 0.9500
- [x] 0.9545
- [ ] 0.9973
--- explanation
The 68-95-99.7 rule gives about 95% within two standard deviations; the precise value is $0.9545$. $0.9500$ is the probability within $\pm 1.96$, and $0.6827$ and $0.9973$ are for one and three standard deviations.
:::

::: q mcq d2 id=prt-13 sec=7
A program has a function `rand()` returning Uniform(0, 1) numbers. Which expression produces samples from Exp(3)?
- [ ] `3 * rand()`
- [ ] `-3 * log(rand())`
- [x] `-log(rand()) / 3`
- [ ] `exp(-3 * rand())`
--- explanation
Inverse transform sampling for Exp($\lambda$) gives $-\frac{\ln(1 - U)}{\lambda}$, and $1 - U$ is uniform too, so $-\frac{\ln U}{3}$ works. $-3\ln U$ is Exp($\frac13$), with mean 3 instead of $\frac13$; $3U$ is U(0, 3); $e^{-3U}$ lies in $(e^{-3}, 1)$ and is not exponential.
:::

::: q numeric d2 id=prt-14 sec=7 answer=1 tol=0.0001
$X \sim \text{U}(0, 1)$ and $Y = X^2$. Find the density of $Y$ at $y = 0.25$.
--- explanation
$F_Y(y) = \Pr[X \le \sqrt y] = \sqrt y$, so $f_Y(y) = \frac{1}{2\sqrt y}$, and $f_Y(0.25) = \frac{1}{2 \times 0.5} = 1$.
:::

::: q mcq d2 id=prt-15 sec=7 kind=detail
In the change-of-variables formula $f_Y(y) = f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$, why is the absolute value needed?
- [ ] Because $g^{-1}$ might not exist.
- [x] Because when $g$ is decreasing, $F_Y(y) = 1 - F_X(g^{-1}(y))$ and differentiating gives a minus sign that makes the derivative positive.
- [ ] Because densities of transformed variables can be negative.
- [ ] Because the formula is only valid for $y > 0$.
--- explanation
For decreasing $g$ the event $\{g(X) \le y\}$ is $\{X \ge g^{-1}(y)\}$, and the derivative of $g^{-1}$ is negative; the two minus signs cancel, which the absolute value records. The formula assumes $g$ is monotone (so the inverse exists), densities are never negative, and nothing restricts $y$ to be positive.
:::

::: q numeric d2 id=prt-16 sec=8 answer=9 tol=0
$\operatorname{Var}(X) = 4$, $\operatorname{Var}(Y) = 9$ and $\operatorname{Cov}(X, Y) = -2$. Find $\operatorname{Var}(X + Y)$.
--- explanation
$\operatorname{Var}(X + Y) = 4 + 9 + 2(-2) = 9$. Negative covariance reduces the variance of the sum, which is the basis of hedging and of variance-reduction tricks in simulation.
:::

::: q mcq d2 id=prt-17 sec=8 kind=detail
$X \sim \text{U}(-1, 1)$ and $Y = X^2$. Which is true?
- [ ] $X$ and $Y$ are independent because their covariance is 0.
- [x] $\operatorname{Cov}(X, Y) = 0$, but $X$ and $Y$ are not independent.
- [ ] $\operatorname{Cov}(X, Y) > 0$, because $Y$ increases with $|X|$.
- [ ] $\rho(X, Y) = 1$, because $Y$ is a function of $X$.
--- explanation
$\operatorname{Cov}(X, Y) = \mathbb{E}[X^3] - \mathbb{E}[X]\mathbb{E}[X^2] = 0 - 0 = 0$ by symmetry, yet $Y$ is determined by $X$ (for example $\Pr[Y > \frac14 \mid X = 0] = 0 \ne \Pr[Y > \frac14]$). Correlation is $\pm1$ only for **linear** functions, and the parabola is symmetric, so there is no linear trend.
:::

::: q numeric d2 id=prt-18 sec=9 answer=0.006738 tol=0.00001
Two independent request streams have counts per second $X \sim \text{Pois}(2)$ and $Y \sim \text{Pois}(3)$. Find the probability of no requests at all in a given second.
--- explanation
By MGFs, $X + Y \sim \text{Pois}(5)$, so $\Pr[X + Y = 0] = e^{-5} \approx 0.006738$. (Directly: $\Pr[X = 0]\Pr[Y = 0] = e^{-2}e^{-3}$, the same.)
:::

::: q numeric d2 id=prt-19 sec=9 answer=0.875 tol=0.0001
$X$ and $Y$ are independent U(0, 1). Find $\Pr[X + Y \le 1.5]$.
--- explanation
The sum has the triangular density on $[0, 2]$. The region above $1.5$ is a small triangle with base $0.5$ and height $f(1.5) = 0.5$, so it has area $\frac12 \times 0.5 \times 0.5 = 0.125$. Hence $\Pr[X + Y \le 1.5] = 1 - 0.125 = 0.875$.
:::

::: q mcq d2 id=prt-20 sec=9 kind=detail
Which condition is required for $M_{X+Y}(t) = M_X(t)M_Y(t)$?
- [ ] $X$ and $Y$ have the same distribution.
- [ ] $X$ and $Y$ are uncorrelated.
- [x] $X$ and $Y$ are independent.
- [ ] $X$ and $Y$ are both normal.
--- explanation
The step $\mathbb{E}[e^{tX}e^{tY}] = \mathbb{E}[e^{tX}]\mathbb{E}[e^{tY}]$ needs independence (of $e^{tX}$ and $e^{tY}$). Zero correlation is not enough: $X$ and $X^2$ above are uncorrelated, but the MGF of $X + X^2$ does not factorise. Identical distributions and normality are not needed.
:::

::: q numeric d2 id=prt-21 sec=10 answer=2000 tol=0
$X_1, X_2, \ldots$ are i.i.d. with variance 1. Using Chebyshev's inequality, what is the smallest $n$ that guarantees $\Pr[|\bar X_n - \mu| \ge 0.1] \le 0.05$?
--- explanation
Chebyshev gives $\Pr[|\bar X_n - \mu| \ge 0.1] \le \frac{1}{n(0.1)^2} = \frac{100}{n}$. This is at most $0.05$ when $n \ge 2000$. (The CLT suggests about 385 would do, since $(1.96/0.1)^2 \approx 384.2$; Chebyshev's guarantee is conservative.)
:::

::: q numeric d2 id=prt-22 sec=10 answer=0.0287 tol=0.0005
$X \sim \text{Bin}(100, 0.5)$. Using the normal approximation with continuity correction, estimate $\Pr[X \ge 60]$.
--- explanation
Mean 50, standard deviation 5. $\Pr[X \ge 60] \approx \Pr\left[Z \ge \frac{59.5 - 50}{5}\right] = \Pr[Z \ge 1.9] \approx 0.0287$. The exact value is $0.0284$; without the correction, $\Pr[Z \ge 2] \approx 0.0228$ is a worse estimate.
:::

::: q mcq d2 id=prt-23 sec=10 kind=detail
A Monte Carlo estimate has standard error $0.01$ with $10^4$ samples. Roughly how many samples are needed for a standard error of $0.001$?
- [ ] $10^5$
- [x] $10^6$
- [ ] $10^8$
- [ ] $2 \times 10^4$
--- explanation
The standard error is $\frac{\sigma}{\sqrt n}$, so dividing it by 10 multiplies $n$ by 100: from $10^4$ to $10^6$. $10^5$ would only divide it by $\sqrt{10} \approx 3.16$.
:::

::: q mcq d2 id=prt-24 sec=11
An exam asks for the density of $Y = X^2$ where $X \sim \text{N}(0, 1)$. What is the best method?
- [ ] The change-of-variables formula with $g^{-1}(y) = \sqrt y$ only.
- [x] The CDF method: $F_Y(y) = \Pr[-\sqrt y \le X \le \sqrt y] = 2\Phi(\sqrt y) - 1$ for $y > 0$, then differentiate.
- [ ] Moment generating functions, because $X^2$ is a sum.
- [ ] Convolution of $X$ with itself.
--- explanation
$g(x) = x^2$ is not monotone on $\mathbb{R}$, so the one-branch formula misses half the probability (from $x < 0$). The CDF method gives $f_Y(y) = \frac{1}{\sqrt{y}}\varphi(\sqrt y) = \frac{1}{\sqrt{2\pi y}}e^{-y/2}$, the chi-squared distribution with one degree of freedom. $X^2$ is a product, not a sum of independent variables, so neither convolution nor MGF multiplication applies.
:::

::: q written d2 id=prt-25 sec=4 marks=6
A random variable has density $f(x) = \dfrac{c}{x^3}$ for $x \ge 1$ and 0 otherwise. Find $c$, the median, and $\mathbb{E}[X]$, and show that $\operatorname{Var}(X)$ is infinite. What does this imply for averages of samples from this distribution?
--- markscheme
- M1: sets $\int_1^\infty c x^{-3}\,dx = \frac{c}{2} = 1$.
- A1: $c = 2$.
- B1: CDF $F(x) = 1 - x^{-2}$, median $\sqrt2$.
- A1: $\mathbb{E}[X] = \int_1^\infty 2x^{-2}\,dx = 2$.
- M1: $\mathbb{E}[X^2] = \int_1^\infty 2x^{-1}\,dx$ diverges, so the variance is infinite.
- B1: the law of large numbers (in its finite-mean form) still applies, but Chebyshev and the CLT's $\frac{\sigma}{\sqrt n}$ error rate do not: averages converge slowly and erratically.
--- model
$\int_1^\infty \frac{c}{x^3}\,dx = c\left[-\frac{1}{2x^2}\right]_1^\infty = \frac{c}{2}$, so $c = 2$.

For $x \ge 1$, $F(x) = \int_1^x 2t^{-3}\,dt = 1 - \frac{1}{x^2}$. The median solves $1 - \frac{1}{x^2} = \frac12$, so $x = \sqrt2 \approx 1.414$.

$\mathbb{E}[X] = \int_1^\infty x \cdot \frac{2}{x^3}\,dx = \left[-\frac{2}{x}\right]_1^\infty = 2$.

$\mathbb{E}[X^2] = \int_1^\infty \frac{2}{x}\,dx = \lim_{R \to \infty} 2\ln R = \infty$, so $\operatorname{Var}(X) = \mathbb{E}[X^2] - 4$ is infinite.

Consequence: the mean exists, so sample averages still converge to 2 (the law of large numbers holds with a finite mean, though our Chebyshev proof does not apply). But with infinite variance there is no $\frac{\sigma}{\sqrt n}$ error bar and the CLT in its standard form fails: occasional huge samples keep jolting the average, so it converges slowly and unpredictably.
--- explanation
This Pareto distribution is a standard model of heavy-tailed data such as file sizes. Its median ($\sqrt2$) is well below its mean (2), another sign of a long right tail.
:::

::: q written d3 id=prt-26 sec=7 marks=5
Let $U \sim \text{U}(0, 1)$ and let $F$ be a continuous, strictly increasing CDF. Prove that $X = F^{-1}(U)$ has CDF $F$. Hence give a formula that turns $U$ into a sample from the distribution with CDF $F(x) = 1 - \frac{1}{x^2}$ ($x \ge 1$), and find the sample produced by $U = 0.75$.
--- markscheme
- M1: writes $\Pr[F^{-1}(U) \le x] = \Pr[U \le F(x)]$, justified by $F$ being strictly increasing (applying $F$ preserves the inequality both ways).
- A1: uses $\Pr[U \le u] = u$ for $u \in [0, 1]$ to conclude $= F(x)$.
- M1: solves $u = 1 - \frac{1}{x^2}$ for $x$.
- A1: $F^{-1}(u) = \frac{1}{\sqrt{1 - u}}$.
- A1: at $U = 0.75$, $X = \frac{1}{\sqrt{0.25}} = 2$.
--- model
Since $F$ is continuous and strictly increasing, it has an inverse on $(0, 1)$, and for every real $x$, $F^{-1}(u) \le x \iff u \le F(x)$ (apply the increasing function $F$, or its inverse, to both sides). Therefore
$$\Pr[X \le x] = \Pr[F^{-1}(U) \le x] = \Pr[U \le F(x)] = F(x),$$
because $\Pr[U \le u] = u$ for $0 \le u \le 1$ and $F(x) \in [0, 1]$. So $X$ has CDF $F$. $\blacksquare$

For $F(x) = 1 - x^{-2}$, solving $u = 1 - x^{-2}$ gives $x^{-2} = 1 - u$, so $F^{-1}(u) = \frac{1}{\sqrt{1 - u}}$. The sampler is $X = \frac{1}{\sqrt{1 - U}}$ (or $\frac{1}{\sqrt U}$, since $1 - U$ is also uniform). With $U = 0.75$, $X = \frac{1}{\sqrt{0.25}} = 2$.
--- explanation
Check: $F(2) = 1 - \frac14 = 0.75$, so the sample is the 75th percentile, as it should be. This is how libraries sample heavy-tailed workloads for performance testing.
:::

::: q written d3 id=prt-27 sec=8 marks=6
$(X, Y)$ is uniformly distributed on the triangle $0 < x < y < 1$, so $f(x, y) = 2$ there and 0 elsewhere. Find the marginal densities of $X$ and $Y$, explain why $X$ and $Y$ are not independent, and find $\operatorname{Cov}(X, Y)$.
--- markscheme
- M1: integrates out the correct variable with limits from the triangle.
- A1: $f_X(x) = 2(1 - x)$ and $f_Y(y) = 2y$ on $(0, 1)$.
- B1: non-independence justified (product $4y(1-x)$ is not $f$; or support is not a rectangle, e.g. $\Pr[X > \frac12, Y < \frac12] = 0$ while both marginal probabilities are positive).
- M1: computes $\mathbb{E}[X] = \frac13$, $\mathbb{E}[Y] = \frac23$.
- M1: computes $\mathbb{E}[XY] = \int_0^1\int_0^y 2xy\,dx\,dy = \frac14$.
- A1: $\operatorname{Cov}(X, Y) = \frac14 - \frac29 = \frac{1}{36}$.
--- model
**Marginals.** For $0 < x < 1$, $f_X(x) = \int_x^1 2\,dy = 2(1 - x)$. For $0 < y < 1$, $f_Y(y) = \int_0^y 2\,dx = 2y$.

**Not independent.** $f_X(x)f_Y(y) = 4y(1 - x)$, which is positive at, say, $(x, y) = (0.8, 0.2)$, where $f = 0$. Equivalently, $\Pr[X > \frac12, Y < \frac12] = 0$ (it would need $x < y$ with $x > \frac12 > y$), while $\Pr[X > \frac12] = \frac14$ and $\Pr[Y < \frac12] = \frac14$ are both positive.

**Means.** $\mathbb{E}[X] = \int_0^1 2x(1 - x)\,dx = 1 - \frac23 = \frac13$, and $\mathbb{E}[Y] = \int_0^1 2y^2\,dy = \frac23$.

**Covariance.** $\mathbb{E}[XY] = \int_0^1\int_0^y 2xy\,dx\,dy = \int_0^1 y \cdot y^2\,dy = \frac14$, so $\operatorname{Cov}(X, Y) = \frac14 - \frac13\cdot\frac23 = \frac14 - \frac29 = \frac{1}{36}$.
--- explanation
The positive covariance makes sense: $Y$ must exceed $X$, so a large $X$ forces a large $Y$. $(X, Y)$ has the distribution of (minimum, maximum) of two independent uniforms, which is why $\mathbb{E}[X] = \frac13$ and $\mathbb{E}[Y] = \frac23$.
:::

::: q written d3 id=prt-28 sec=10 marks=6
Let $X_1, \ldots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2 < \infty$. (a) Show that $\operatorname{Var}(\bar X_n) = \frac{\sigma^2}{n}$. (b) Prove the weak law of large numbers. (c) A load test measures $n$ independent response times with standard deviation 40 ms. Use (b)'s bound to find $n$ guaranteeing that the sample mean is within 5 ms of the true mean with probability at least 0.9, and compare with the CLT estimate.
--- markscheme
- M1: uses independence to add variances: $\operatorname{Var}\left(\sum X_i\right) = n\sigma^2$.
- A1: scales by $\frac{1}{n^2}$ to get $\frac{\sigma^2}{n}$.
- M1: applies Chebyshev to $\bar X_n$ with $\mathbb{E}[\bar X_n] = \mu$.
- A1: bound $\frac{\sigma^2}{n\varepsilon^2} \to 0$, concluding the WLLN.
- B1: $\frac{1600}{25n} \le 0.1$ gives $n \ge 640$.
- B1: CLT: $1.645 \times \frac{40}{\sqrt n} \le 5$ gives $n \ge 173.2$, so about 174; Chebyshev is conservative.
--- model
(a) By linearity $\mathbb{E}[\bar X_n] = \mu$. By independence the covariances vanish, so $\operatorname{Var}\left(\sum_{i=1}^n X_i\right) = n\sigma^2$, and $\operatorname{Var}(\bar X_n) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n}$.

(b) Let $\varepsilon > 0$. By Chebyshev's inequality applied to $\bar X_n$,
$$\Pr\left[|\bar X_n - \mu| \ge \varepsilon\right] \le \frac{\operatorname{Var}(\bar X_n)}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2},$$
which tends to 0 as $n \to \infty$. $\blacksquare$

(c) With $\sigma = 40$ and $\varepsilon = 5$, we need $\frac{1600}{25n} = \frac{64}{n} \le 0.1$, so $n \ge 640$ guarantees the requirement. The CLT instead treats $\bar X_n$ as approximately $\text{N}\left(\mu, \frac{40^2}{n}\right)$; for 90% two-sided confidence we need $1.645 \times \frac{40}{\sqrt n} \le 5$, so $\sqrt n \ge 13.16$ and $n \ge 173.2$, about 174 measurements. Chebyshev's answer is guaranteed for any distribution with that variance; the CLT's is approximate but much smaller.
--- explanation
Response times are often right-skewed, which makes the CLT approximation less accurate for small $n$; Chebyshev's bound does not care. The ratio between the two answers (here about 3.7) is typical.
:::
