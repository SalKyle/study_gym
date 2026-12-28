---
id: ds.statistics-foundations.probability-distributions-binomial-poisson-normal-negative-binomial
title: Probability distributions: binomial, Poisson, normal, negative binomial
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Describe a random variable by its probability mass or density function and its cumulative distribution function, and move between them.
- Derive the probability mass function, mean and variance of the Bernoulli and binomial distributions, and find the mode.
- Derive the Poisson distribution as a limit of the binomial, prove that its mean and variance are both $\lambda$, and use its addition and thinning properties.
- Work fluently with the normal distribution: standardise, use symmetry, quote the 68-95-99.7 rule, and justify the normalising constant.
- Choose and apply the Poisson and normal approximations to the binomial, including the continuity correction, and say when each is acceptable.
- Explain overdispersion, derive the negative binomial as a gamma-Poisson mixture, prove its quadratic mean-variance relationship with the law of total variance, and connect it to count models in genomics.
- Check a proposed distribution against data with mean-variance plots, zero fractions and QQ plots, and fit simple models by the method of moments.
- Compute and simulate with `scipy.stats` and NumPy without falling into their parameterisation traps.

# Prerequisites
- Basic probability: independence, the addition and multiplication rules, and combinations $\binom{n}{k}$.
- Expectation and variance of a random variable, $E[aX + b] = aE[X] + b$, $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$, and variance of a sum of independent variables (the lesson on probability, expectation, variance and limit theorems).
- The exponential series $e^\lambda = \sum_{k \ge 0} \lambda^k / k!$ and the limit $(1 + x/n)^n \to e^x$.
- Descriptive statistics: mean, variance, skew and quantiles (the previous lesson).

# Why distributions matter in data science
A probability distribution is a model of how data could have been generated. When you say "the number of defective items in a batch is binomial", or "measurement error is normal", or "UMI counts for this gene are negative binomial", you are committing to a story about the process behind the numbers. That story does three jobs.

1. **It summarises.** A distribution with one or two parameters can describe thousands of observations. "Counts are Poisson with mean 2.5" tells you the whole shape: how often you will see zero, how often ten.
2. **It predicts and quantifies uncertainty.** Once you have a model, you can ask how likely a result is, which is the basis of confidence intervals and hypothesis tests in the lessons that follow.
3. **It exposes what is unusual.** If a gene's counts have far more variance than a Poisson model allows, something beyond pure sampling noise is going on: biological variation between cells, perhaps, or a hidden population.

Four distributions do most of the work in introductory data science, and they are linked to one another:

- the **binomial**, for the number of successes in a fixed number of independent yes-or-no trials;
- the **Poisson**, for counts of rare events, which is the limit of the binomial when trials are many and successes are rare;
- the **normal**, the bell curve, which appears as the limit of sums of many small effects (the central limit theorem) and approximates the binomial and Poisson when counts are large;
- the **negative binomial**, for counts that vary more than a Poisson allows, which arises when the Poisson rate itself varies from unit to unit.

The last of these is not usually taught at A level, but it is essential in modern biology. Sequencing data are counts, and almost every method for differential expression in bulk RNA-seq (DESeq2, edgeR) and many in single-cell analysis (sctransform, scVI) model counts with a negative binomial. Understanding why requires the other three first.

This lesson follows the course structure of MIT 18.05 and the approach of *Modern Statistics for Modern Biology*, which calls the negative binomial the "gamma-Poisson" distribution to emphasise where it comes from.

Pause and predict: a gene has a mean of 2 UMIs per cell in a sample of similar cells. If counts were pure random sampling of molecules (Poisson), what fraction of cells would show zero UMIs? Would you expect real data to show more or fewer zeros, and why?

# Random variables, mass, density and distribution functions
A **random variable** $X$ is a numerical outcome of a random process. Its **distribution** says how probability is spread over its possible values.

**Discrete random variables** take separate values (usually integers). Their distribution is given by a **probability mass function** (pmf)
$$p(k) = P(X = k), \qquad p(k) \ge 0, \qquad \sum_k p(k) = 1.$$

**Continuous random variables** take values in an interval, and every single value has probability zero. Their distribution is given by a **probability density function** (pdf) $f(x) \ge 0$ with $\int_{-\infty}^\infty f(x)\,dx = 1$, and probabilities are areas:
$$P(a \le X \le b) = \int_a^b f(x)\,dx.$$
A density is not a probability. It can exceed 1 (a uniform density on $[0, 0.5]$ equals 2 everywhere), and only its area means anything. The density at $x$ times a small width $\Delta x$ is approximately the probability of landing in that small interval.

**The cumulative distribution function** (cdf) works for both:
$$F(x) = P(X \le x).$$
It rises from 0 to 1, never decreases, and is continuous from the right. For a discrete variable it is a staircase with jumps of size $p(k)$ at each value $k$; for a continuous variable it is smooth and $F'(x) = f(x)$. The cdf is what software uses to compute interval probabilities: $P(a < X \le b) = F(b) - F(a)$.

For discrete variables you must be careful about the endpoints, because $P(X \le 5)$ and $P(X < 5)$ differ by $P(X = 5)$. A common exam trap is $P(X \ge 3) = 1 - P(X \le 2)$, not $1 - P(X \le 3)$.

**The survival function** is $S(x) = 1 - F(x) = P(X > x)$. SciPy provides it as `.sf`, and it is more accurate than `1 - cdf` for tiny tail probabilities, because subtracting a number very close to 1 from 1 loses precision.

**The quantile function** is the inverse of the cdf: $F^{-1}(q)$ is the value with probability $q$ below it. For the standard normal, $F^{-1}(0.975) \approx 1.96$. In SciPy it is `.ppf` (percent point function).

**Expectation and variance.** For a discrete variable, $E[X] = \sum_k k\,p(k)$ and $\operatorname{Var}(X) = E[(X - \mu)^2] = E[X^2] - (E[X])^2$; for a continuous variable, replace sums by integrals with $f(x)\,dx$. These are the population versions of the sample mean and variance from the previous lesson. A trick used repeatedly below: for counting distributions it is often easier to compute the **factorial moment** $E[X(X-1)]$ than $E[X^2]$, then use $E[X^2] = E[X(X-1)] + E[X]$.

**Parameters, families and shape.** Each named distribution is a family indexed by parameters: the binomial by $(n, p)$, the Poisson by $\lambda$, the normal by $(\mu, \sigma)$, the negative binomial by two parameters. Fitting a distribution to data means choosing the parameters; checking it means asking whether any member of the family looks like the data.

# Bernoulli and binomial
**The Bernoulli distribution** is the simplest of all: a single trial that succeeds with probability $p$. $X = 1$ for success and $X = 0$ for failure. Then
$$E[X] = 1 \cdot p + 0 \cdot (1 - p) = p, \qquad E[X^2] = p, \qquad \operatorname{Var}(X) = p - p^2 = p(1 - p).$$
The variance is largest at $p = 1/2$ (where it equals $1/4$) and zero at $p = 0$ or $1$, when the outcome is certain.

**The binomial distribution** $X \sim B(n, p)$ counts successes in $n$ independent Bernoulli trials, each with the same success probability $p$. The four conditions to check are worth memorising, because exam questions test them: **a fixed number of trials**, **two outcomes per trial**, **independent trials**, **constant probability of success**.

**Deriving the pmf.** Any particular sequence with $k$ successes and $n - k$ failures, such as SSFSF..., has probability $p^k(1-p)^{n-k}$ by independence. The number of such sequences is the number of ways of choosing which $k$ of the $n$ positions are successes, $\binom{n}{k}$. Since the sequences are mutually exclusive,
$$P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}, \qquad k = 0, 1, \dots, n.$$
These sum to 1 by the binomial theorem: $\sum_k \binom{n}{k}p^k(1-p)^{n-k} = (p + (1-p))^n = 1$. That is where the distribution gets its name.

**Mean and variance by indicators.** Write $X = I_1 + I_2 + \dots + I_n$, where $I_j$ is 1 if trial $j$ succeeds. Each $I_j$ is Bernoulli($p$). Expectation is linear, so $E[X] = np$. The trials are independent, so variances add:
$$E[X] = np, \qquad \operatorname{Var}(X) = np(1-p).$$
This indicator method avoids messy sums and is a technique worth reusing: to find the mean of a count, write the count as a sum of indicators.

**Shape and mode.** The ratio of successive probabilities is
$$\frac{P(X = k+1)}{P(X = k)} = \frac{n-k}{k+1}\cdot\frac{p}{1-p}.$$
This ratio exceeds 1 exactly when $(n-k)p > (k+1)(1-p)$, which simplifies to $k < (n+1)p - 1$. So the probabilities increase while $k + 1 < (n+1)p$ and decrease after, and the **mode** is $\lfloor (n+1)p \rfloor$ (when $(n+1)p$ is a whole number there are two modes, $(n+1)p$ and $(n+1)p - 1$). The distribution is symmetric when $p = 1/2$, right-skewed when $p < 1/2$ and left-skewed when $p > 1/2$; the skew fades as $n$ grows.

For example, if 12 cells are sampled independently and each expresses a marker gene with probability 0.3, the number expressing it is $B(12, 0.3)$, with mean $3.6$, variance $2.52$ and mode $\lfloor 13 \times 0.3 \rfloor = 3$.

::: viz distribution dist=binomial n=12 p=0.3 a=2 b=5 | $X \sim B(12, 0.3)$ with $P(2 \le X \le 5)$ shaded: it reads 0.7971, the value in Worked example 1. Slide p to 0.5 and watch the distribution become symmetric; slide it to 0.9 and see the skew flip to the left. Then raise n towards 40 and notice the skew fading as the shape approaches a bell.
:::

**Where the binomial fails.** Real "trials" often violate the conditions. Sampling without replacement from a small population breaks independence (use the hypergeometric distribution instead; the binomial is a good approximation when the sample is under about 10% of the population). Cells from different donors have different expression probabilities, breaking "constant $p$"; the resulting counts are more variable than binomial, a first glimpse of overdispersion. A useful diagnostic: for a binomial, the variance $np(1-p)$ is always **less** than the mean $np$, by a factor $1 - p$.

Pause and predict: you count how many of 20 independent cells express a gene with $p = 0.3$. What is the ratio of the variance to the mean?

# Poisson: counting rare events
Many counts have no natural "number of trials": the number of emails arriving in an hour, mutations in a stretch of DNA, radioactive decays in a second, UMIs of a particular gene captured from a cell. What they share is a very large number of opportunities, each with a very small chance. The Poisson distribution is the model for this situation.

**Definition.** $X \sim \text{Po}(\lambda)$, with $\lambda > 0$, has
$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}, \qquad k = 0, 1, 2, \dots$$
The probabilities sum to 1 because $\sum_{k \ge 0} \lambda^k/k! = e^\lambda$.

**As the limit of the binomial.** Take $X_n \sim B(n, p)$ with $p = \lambda/n$, so the mean $np = \lambda$ stays fixed while trials become more numerous and each becomes rarer.

::: viz steps | Step through the derivation of the Poisson distribution as the limit of $B(n, \lambda/n)$ as $n \to \infty$, with $k$ fixed. Notice which factor tends to $e^{-\lambda}$ and which tends to 1.
**Start.** $P(X_n = k) = \dbinom{n}{k}\left(\dfrac{\lambda}{n}\right)^k\left(1 - \dfrac{\lambda}{n}\right)^{n-k}$.
--- step
**Rearrange.** Write $\dbinom{n}{k} = \dfrac{n(n-1)\cdots(n-k+1)}{k!}$, so
$$P(X_n = k) = \frac{\lambda^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\left(1 - \frac{\lambda}{n}\right)^{n}\cdot\left(1 - \frac{\lambda}{n}\right)^{-k}.$$
--- step
**First limit.** $\dfrac{n(n-1)\cdots(n-k+1)}{n^k} = 1\cdot\left(1 - \tfrac1n\right)\cdots\left(1 - \tfrac{k-1}{n}\right) \to 1$, since $k$ is fixed.
--- step
**Second limit.** $\left(1 - \dfrac{\lambda}{n}\right)^n \to e^{-\lambda}$, the standard limit $(1 + x/n)^n \to e^x$ with $x = -\lambda$.
--- step
**Third limit.** $\left(1 - \dfrac{\lambda}{n}\right)^{-k} \to 1$, since the power $k$ is fixed.
--- step
**Conclusion.** $P(X_n = k) \to \dfrac{\lambda^k e^{-\lambda}}{k!}$, the Poisson pmf. This is why the Poisson is called the law of rare events.
:::

**Mean and variance.** Using the series,
$$E[X] = \sum_{k \ge 1} k\frac{e^{-\lambda}\lambda^k}{k!} = \lambda e^{-\lambda}\sum_{k \ge 1}\frac{\lambda^{k-1}}{(k-1)!} = \lambda e^{-\lambda}e^\lambda = \lambda.$$
For the factorial moment, $E[X(X-1)] = \sum_{k \ge 2} k(k-1)\frac{e^{-\lambda}\lambda^k}{k!} = \lambda^2 e^{-\lambda}\sum_{k \ge 2}\frac{\lambda^{k-2}}{(k-2)!} = \lambda^2$. So $E[X^2] = \lambda^2 + \lambda$ and
$$\operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda.$$
**For a Poisson variable the mean equals the variance.** This is its defining fingerprint, and the reason the **index of dispersion** $\operatorname{Var}/\text{mean}$ is so useful: it is 1 for Poisson, $1 - p < 1$ for binomial (underdispersed), and greater than 1 for overdispersed counts. You can also see the binomial limit here: $np(1-p) \to \lambda$ as $p \to 0$ with $np = \lambda$.

Two consequences matter in practice. The standard deviation is $\sqrt{\lambda}$, so the **coefficient of variation is $1/\sqrt{\lambda}$**: counts of 100 vary by about 10% from pure sampling, counts of 4 by about 50%. Low counts are intrinsically noisy, which is why lowly expressed genes look erratic. And the square root roughly stabilises the variance: if $X \sim \text{Po}(\lambda)$ with $\lambda$ not too small, $\operatorname{Var}(\sqrt{X}) \approx 1/4$ whatever $\lambda$ is, by the delta method ($\operatorname{Var}(g(X)) \approx g'(\lambda)^2\lambda = \frac{1}{4\lambda}\lambda$).

**Addition.** If $X \sim \text{Po}(\lambda)$ and $Y \sim \text{Po}(\mu)$ are independent, then $X + Y \sim \text{Po}(\lambda + \mu)$. Proof by convolution:
$$P(X + Y = n) = \sum_{k=0}^n \frac{e^{-\lambda}\lambda^k}{k!}\cdot\frac{e^{-\mu}\mu^{n-k}}{(n-k)!} = \frac{e^{-(\lambda+\mu)}}{n!}\sum_{k=0}^n\binom{n}{k}\lambda^k\mu^{n-k} = \frac{e^{-(\lambda+\mu)}(\lambda+\mu)^n}{n!}.$$
So pooling counts from two cells, two lanes or two hours gives another Poisson.

**Thinning.** If $N \sim \text{Po}(\lambda)$ events occur and each is independently kept with probability $q$, the number kept is $\text{Po}(q\lambda)$. (Condition on $N$: the kept number is $B(N, q)$; summing over $N$ gives the Poisson pmf with rate $q\lambda$.) This is a model of capture: if a cell holds a Poisson number of transcripts of a gene and each is captured and sequenced with small probability, the observed UMI count is again Poisson with a smaller mean. It is the reason sequencing depth acts as a multiplier on the Poisson mean, and the reason that "size factors" in normalisation scale means.

**The Poisson process.** If events happen independently at a constant average rate $r$ per unit time, the count in any interval of length $t$ is $\text{Po}(rt)$, counts in disjoint intervals are independent, and the waiting time between events is exponential with mean $1/r$. Whenever a count is "the number of events in a window" and the events do not cluster, the Poisson is the first model to try.

::: viz distribution dist=poisson lambda=3 a=0 b=2 | $X \sim \text{Po}(3)$ with $P(X \le 2)$ shaded: it reads 0.4232. The exact binomial $B(10000, 0.0003)$, with the same mean, gives 0.4232 to four decimal places, which is why the Poisson replaces the binomial for rare events. Raise lambda to 20 and watch the shape become an almost symmetric bell centred on lambda.
:::

# The normal distribution
The normal (Gaussian) distribution $N(\mu, \sigma^2)$ has density
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x - \mu)^2}{2\sigma^2}\right), \qquad -\infty < x < \infty.$$
Its mean is $\mu$, its variance is $\sigma^2$, it is symmetric about $\mu$, and it has points of inflection at $\mu \pm \sigma$. Notation varies: many statistics texts write $N(\mu, \sigma^2)$ with the variance, but software (`scipy.stats.norm(loc, scale)`, `numpy.random.Generator.normal(loc, scale)`) takes the **standard deviation**. Writing `norm(100, 225)` when you mean a variance of 225 is a classic bug.

**Why the constant is $\sqrt{2\pi}$.** Let $I = \int_{-\infty}^\infty e^{-x^2/2}\,dx$. Then
$$I^2 = \int\!\!\int e^{-(x^2 + y^2)/2}\,dx\,dy = \int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta = 2\pi\big[-e^{-r^2/2}\big]_0^\infty = 2\pi,$$
using polar coordinates ($dx\,dy = r\,dr\,d\theta$). So $I = \sqrt{2\pi}$, and substituting $z = (x - \mu)/\sigma$ shows that $f$ integrates to 1.

**Standardising.** If $X \sim N(\mu, \sigma^2)$, then $Z = (X - \mu)/\sigma \sim N(0, 1)$, the **standard normal**, with cdf $\Phi$. Every normal probability reduces to $\Phi$:
$$P(a \le X \le b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right).$$
Symmetry gives $\Phi(-z) = 1 - \Phi(z)$. For example, if adult heights are $N(170, 8^2)$ in centimetres, $P(160 < X < 180) = \Phi(1.25) - \Phi(-1.25) = 2\Phi(1.25) - 1 \approx 0.789$, and the 90th percentile is $170 + 8 \times 1.2816 \approx 180.3$ cm.

**Facts worth knowing by heart.**
- About 68.27% of the distribution lies within $1\sigma$ of the mean, 95.45% within $2\sigma$ and 99.73% within $3\sigma$ (the **68-95-99.7 rule**).
- Exactly 95% lies within $1.96\sigma$; 90% within $1.645\sigma$; 99% within $2.576\sigma$.
- The quartiles are at $\mu \pm 0.6745\sigma$, which is where the MAD constant 1.4826 in the previous lesson came from.

**Sums and linear combinations.** If $X \sim N(\mu_1, \sigma_1^2)$ and $Y \sim N(\mu_2, \sigma_2^2)$ are independent, then $aX + bY \sim N(a\mu_1 + b\mu_2,\ a^2\sigma_1^2 + b^2\sigma_2^2)$. Note that variances add even for a difference: $X - Y$ has variance $\sigma_1^2 + \sigma_2^2$, not $\sigma_1^2 - \sigma_2^2$.

**Why the normal is everywhere.** The central limit theorem (the subject of a later lesson) says that the sum or mean of many independent contributions, each small, is approximately normal whatever their individual distributions. Measurement error, which is the sum of many small disturbances, is therefore often close to normal. So are means of samples, which is why normal-based confidence intervals work so widely. But many quantities are not sums: they are products of many factors (growth, concentrations, incomes), and the logarithm of a product is a sum, so such quantities are often **log-normal**: $\log X$ is normal. Log-normal data are right-skewed and become symmetric after a log transformation, connecting this lesson to the previous one.

::: viz distribution dist=normal mu=0 sigma=1 a=-1.96 b=1.96 | The standard normal with the central region from $-1.96$ to $1.96$ shaded: the probability reads 0.9500. Drag a and b to $-1$ and $1$ to see about 0.6827, then to $-2$ and $2$ for about 0.9545. Change sigma and notice that the probability within $\pm 1.96\sigma$ does not change, only the width does.
:::

Pause and predict: if $X \sim N(100, 15^2)$, what is $P(X < 115)$ without a calculator? (One standard deviation above the mean: $\Phi(1) \approx 0.841$.)

# Approximations between distributions
Before computers, approximations were the only way to get binomial probabilities for large $n$. Today software computes exact probabilities instantly, but the approximations still matter: they explain why distributions look the way they do, they underlie many tests and confidence intervals, and exam questions use them.

**Poisson approximation to the binomial.** When $n$ is large and $p$ is small, $B(n, p) \approx \text{Po}(np)$. A common rule of thumb is $n \ge 50$ and $np \le 5$, but the real requirement is just that $p$ is small; the error in total probability is at most about $np^2$ (Le Cam's inequality bounds it by $2np^2$). For $B(10000, 0.0003)$, exact $P(X = 0) = 0.04976$ and the Poisson $\text{Po}(3)$ gives $e^{-3} = 0.04979$.

**Normal approximation to the binomial.** When $np$ and $n(1-p)$ are both reasonably large (rules of thumb say at least 5, or at least 10 for more accuracy), $B(n, p) \approx N(np, np(1-p))$. This is the central limit theorem applied to the sum of indicators.

**Normal approximation to the Poisson.** When $\lambda$ is large (say over 20), $\text{Po}(\lambda) \approx N(\lambda, \lambda)$.

**The continuity correction.** A discrete variable puts probability on integers; a continuous approximation spreads it over intervals. The integer $k$ is represented by the interval $[k - 0.5, k + 0.5]$. So
$$P(X \le k) \approx P(Y \le k + 0.5), \qquad P(X \ge k) \approx P(Y \ge k - 0.5), \qquad P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5),$$
where $Y$ is the approximating normal. For $X \sim B(100, 0.4)$, the exact $P(X \le 35) = 0.1795$. The normal approximation $N(40, 24)$ gives $\Phi\big((35.5 - 40)/\sqrt{24}\big) = \Phi(-0.919) \approx 0.1792$ with the correction and $\Phi(-1.021) \approx 0.1537$ without it. Forgetting the correction here costs more than 2.5 percentage points.

Which side of the half? Translate to an inequality on integers first. $P(X < 35)$ means $P(X \le 34)$, so the boundary is $34.5$. $P(X > 35)$ means $P(X \ge 36)$, so the boundary is $35.5$. Writing the integer version before correcting avoids almost every error.

**The general picture.** Binomial with rare successes becomes Poisson; Poisson with a large mean becomes normal; binomial with a moderate $p$ and large $n$ becomes normal. All three limits share a moral: when many independent small contributions add up, the details of each contribution stop mattering, and only the mean and variance survive.

# Overdispersion and the negative binomial
Now return to the pause-and-predict question from the start. If a gene's UMI counts in a population of cells were Poisson with mean 2, the variance would also be 2, and a fraction $e^{-2} \approx 0.135$ of cells would show zero. In real data, the variance of counts across cells is usually **larger than the mean**, often much larger, and for moderately expressed genes there are usually **more zeros** than the Poisson predicts. This is **overdispersion**, and it is the normal state of biological count data.

Why does it happen? The Poisson model assumes every cell has the **same** underlying rate $\lambda$. Real cells differ: in size, in cell-cycle stage, in transcriptional bursting, in sequencing depth. If each cell has its own rate, the counts combine two layers of randomness: variation in the rate across cells and Poisson sampling given the rate. The total variance must exceed the Poisson variance.

## The law of total variance makes this exact
Let $\Lambda$ be the rate for a randomly chosen cell, with mean $E[\Lambda] = \mu$ and variance $\operatorname{Var}(\Lambda) = \tau^2$, and given $\Lambda = \lambda$ let $X \sim \text{Po}(\lambda)$. The law of total expectation gives $E[X] = E[E[X \mid \Lambda]] = E[\Lambda] = \mu$. The **law of total variance** is
$$\operatorname{Var}(X) = E[\operatorname{Var}(X \mid \Lambda)] + \operatorname{Var}(E[X \mid \Lambda]).$$
For a Poisson given the rate, both the conditional mean and the conditional variance equal $\Lambda$, so
$$\operatorname{Var}(X) = E[\Lambda] + \operatorname{Var}(\Lambda) = \mu + \tau^2.$$
**Poisson noise plus the variance of the rate.** The first term is technical sampling noise; the second is genuine variation between cells. Any heterogeneity at all ($\tau^2 > 0$) makes the counts overdispersed.

(Proof of the law, briefly: $E[X^2] = E[E[X^2 \mid \Lambda]] = E[\operatorname{Var}(X \mid \Lambda) + E[X \mid \Lambda]^2]$, and subtracting $E[X]^2 = E[E[X \mid \Lambda]]^2$ leaves $E[\operatorname{Var}(X \mid \Lambda)] + \operatorname{Var}(E[X \mid \Lambda])$.)

## Gamma rates give the negative binomial
The most convenient model for the varying rate is a **gamma distribution**, a flexible family on the positive numbers with density proportional to $\lambda^{r-1}e^{-\beta\lambda}$ (shape $r$, rate $\beta$), mean $r/\beta$ and variance $r/\beta^2$. Choose $\beta = r/\mu$, so the rate has mean $\mu$ and variance $\mu^2/r$. Then the counts have
$$E[X] = \mu, \qquad \operatorname{Var}(X) = \mu + \frac{\mu^2}{r}.$$
The integral that gives the pmf (worked through in the stretch problem) produces
$$P(X = k) = \binom{k + r - 1}{k}\left(\frac{r}{r + \mu}\right)^{r}\left(\frac{\mu}{r + \mu}\right)^{k}, \qquad k = 0, 1, 2, \dots$$
This is the **negative binomial** distribution, which *Modern Statistics for Modern Biology* prefers to call the **gamma-Poisson** distribution because that name records how it arises.

## Two parameterisations, one distribution
The negative binomial has a second, older story, and you need both because software uses the older one.

**Waiting for successes.** In independent trials with success probability $p$, let $K$ be the number of **failures** before the $r$-th success. The last trial must be the $r$-th success, and the previous $k + r - 1$ trials contain exactly $k$ failures in any order, so
$$P(K = k) = \binom{k + r - 1}{k}p^r(1 - p)^k, \qquad E[K] = \frac{r(1-p)}{p}, \qquad \operatorname{Var}(K) = \frac{r(1-p)}{p^2}.$$
With $r = 1$ this is the **geometric** distribution, the number of failures before the first success, with mean $(1-p)/p$.

**Mean and size (or dispersion).** Compare the two pmfs: they match with $p = r/(r + \mu)$. Then $E = r(1-p)/p = \mu$, as it should. Applied statistics uses $(\mu, r)$, because $\mu$ is the quantity of interest (expression level) and $r$ measures how much extra variation there is. Names for these parameters vary, which causes confusion:
- $r$ is called the **size** (R's `rnbinom(size = , mu = )`), or $\theta$ (in sctransform and glmGamPoi);
- $\phi = 1/r$ is called the **dispersion** ($\alpha$ in DESeq2, $\phi$ in edgeR), giving $\operatorname{Var}(X) = \mu + \phi\mu^2$;
- for counts arising from trials, $r$ is a whole number, but in the gamma-Poisson story it can be any positive real number.

**The two limits.** As $r \to \infty$ ($\phi \to 0$), the gamma rate concentrates on $\mu$ and the negative binomial becomes Poisson: the variance $\mu + \mu^2/r \to \mu$. As $r$ decreases, the extra variance grows. For $r = 1$, $\operatorname{Var} = \mu + \mu^2$; for $r = 0.5$ it is $\mu + 2\mu^2$.

**The quadratic mean-variance relationship.** This is the hardest and most important idea in the lesson, so look at it three ways.
- **Algebraically:** $\operatorname{Var} = \mu + \mu^2/r$. For small means the linear Poisson term dominates; for large means the quadratic term dominates. The squared coefficient of variation is $\operatorname{Var}/\mu^2 = 1/\mu + 1/r$, which falls with $\mu$ but levels off at $1/r$: however deeply you sequence, you cannot reduce the relative variation below the biological floor $1/\sqrt{r}$.
- **Visually:** on a plot of variance against mean, Poisson genes lie on the line $y = x$; negative binomial genes lie on a parabola above it, bending away as the mean grows.
- **Numerically:** with $r = 5$, a gene with mean 1 has variance 1.2 (barely more than Poisson), but a gene with mean 20 has variance $20 + 400/5 = 100$, five times the Poisson value.

::: viz plot x=0:20 y=0:120 | The line is the Poisson variance, equal to the mean. The curve is the negative binomial variance $\mu + \mu^2/r$. Drag r: at r = 5 a mean of 20 has variance 100, five times the Poisson value; drag r up towards 50 and the curve flattens onto the line (the Poisson limit); drag it down towards 0.5 and overdispersion explodes.
y = x
y = x + x^2/r
param r = 5 [0.5, 50]
:::

**Zeros.** The probability of a zero is $(r/(r + \mu))^r$ for the negative binomial against $e^{-\mu}$ for the Poisson. For $\mu = 2$ and $r = 0.5$, these are $0.447$ and $0.135$: more than three times as many zeros, with no special "zero" mechanism at all, just variation in the rate. This matters because single-cell data are often described as "zero-inflated", and much effort went into zero-inflated models. Svensson (2020) examined negative control datasets, in which droplets contain identical RNA, and found that UMI counts fit a negative binomial (often nearly Poisson) without any zero inflation. Most of the zeros in droplet data are what sampling from a heterogeneous population with low means predicts. Heterogeneity in the biology then adds further overdispersion across real cells. This is why current best practice (Heumos et al., 2023) models UMI counts with negative binomial or Poisson models rather than zero-inflated ones.

::: viz plot x=0:10 y=0:1 | The lower curve is the Poisson zero probability $e^{-\mu}$; the upper is the negative binomial zero probability $(r/(r+\mu))^r$, plotted against the mean $\mu$. At $\mu = 2$ with r = 0.5 they are 0.135 and 0.447. Drag r upwards and watch the extra zeros disappear as the model approaches the Poisson; set r = 2 and check the value 0.111 at $\mu = 4$ from Worked example 4.
y = exp(-x)
y = (r/(r + x))^r
param r = 0.5 [0.1, 50]
:::

**Where it is used.** DESeq2 and edgeR model each gene's counts across bulk RNA-seq samples as negative binomial with a mean depending on condition and a gene-specific dispersion. In single-cell analysis, sctransform (Hafemeister and Satija, 2019) fits a negative binomial regression of each gene's UMI counts on sequencing depth and uses the residuals as normalised values; scVI uses a negative binomial likelihood inside a neural network. The analytic Pearson residuals method described in the single-cell normalisation lesson is built on the same model with a fixed $\theta$. Sarkar and Stephens (2021) argued for separating a Poisson **measurement** model (sampling of molecules) from an **expression** model (variation of the true rate across cells), which is exactly the two layers in the law of total variance above.

Pause and predict: a gene has mean 10 and negative binomial size $r = 5$. What is its variance, and what would it be if the gene were Poisson?

# Choosing and checking a distribution
A distribution is a hypothesis about the data. Before using one, check it.

**Start from the mechanism.** Ask how the numbers arose.
- A count of successes out of a known number of independent trials: binomial.
- A count of events in a window with no natural maximum, from many rare independent opportunities: Poisson.
- The same, but with units (cells, patients, regions) that may differ in their rate: negative binomial.
- A measurement that is the sum of many small independent effects: normal.
- A positive measurement that is the product of many factors: log-normal.

**Check the mean-variance relationship.** For counts this is the single most informative check. Compute the sample mean $m$ and variance $v$ (per gene, per group). Then:
- $v/m \approx 1$ suggests Poisson;
- $v/m < 1$ suggests binomial-like counts with a ceiling;
- $v/m > 1$ suggests overdispersion. Plot $v$ against $m$ on log axes for many genes: Poisson genes lie on the line $v = m$; negative binomial genes curve upwards along $v = m + m^2/r$.

**Check the zeros.** Compare the observed fraction of zeros with $e^{-m}$ (Poisson) and $(r/(r + m))^r$ (negative binomial). More zeros than both suggests a separate zero-generating process or a mixture of populations, and should be investigated before reaching for a zero-inflated model.

**Fit by the method of moments.** Set the model's mean and variance equal to the sample's and solve. For the negative binomial, $m = \mu$ and $v = \mu + \mu^2/r$ give
$$\hat{\mu} = m, \qquad \hat{r} = \frac{m^2}{v - m} \quad (\text{when } v > m).$$
If $v \le m$ there is no overdispersion to estimate, and the Poisson is the better fit. Method-of-moments estimates are quick and transparent but noisy; maximum likelihood (a later lesson) is more efficient, and genomics tools also share information across genes to stabilise dispersion estimates, because a single gene's variance from a few samples is very uncertain.

**For continuous data, use a QQ plot.** Plot the sorted data against the theoretical quantiles of the proposed distribution (`scipy.stats.probplot`). If the model is right, the points lie close to a straight line. Typical departures are easy to read: an upward curve at the right end means a heavier right tail than the model (right skew); an S-shape means heavier tails on both sides. QQ plots are far more informative than histograms for judging tails, and far more informative than a formal test of normality, which with large samples rejects for trivial departures and with small samples cannot detect important ones.

**Remember what the model is for.** No real data are exactly binomial, Poisson or normal. The question is whether the departures matter for the purpose. A normal model for the mean of 100 observations is usually fine even if individual observations are skewed (central limit theorem); a Poisson model for counts that are four times more variable than Poisson will make every $p$-value far too small.

# Distributions in Python
`scipy.stats` represents each distribution as an object with the same methods, which makes it easy to work with any of them once you know the pattern.

```python
import numpy as np
from scipy import stats

X = stats.binom(12, 0.3)                 # B(n=12, p=0.3)
print(X.pmf(3), X.cdf(5) - X.cdf(1))     # P(X=3), P(2 <= X <= 5)
print(X.mean(), X.var())                 # 3.6, 2.52

Y = stats.poisson(2.5)                   # Po(lambda=2.5): SciPy calls lambda "mu"
print(Y.pmf(0), Y.cdf(2), Y.sf(2))       # P(Y=0), P(Y<=2), P(Y>=3)

Z = stats.norm(loc=170, scale=8)         # scale is the STANDARD DEVIATION, not the variance
print(Z.cdf(180) - Z.cdf(160), Z.ppf(0.9))

# Negative binomial with mean mu and size r: SciPy wants (n=r, p=r/(r+mu))
mu, r = 4.0, 2.0
W = stats.nbinom(r, r / (r + mu))
print(W.mean(), W.var(), W.pmf(0))       # 4.0, 12.0, 0.111...

# The geometric trap: SciPy's geom counts TRIALS (support 1, 2, ...), not failures
print(stats.geom(0.2).mean(), stats.nbinom(1, 0.2).mean())   # 5.0 trials, 4.0 failures
```

The methods are: `pmf` (discrete) or `pdf` (continuous), `cdf`, `sf` (survival, $P(X > x)$), `ppf` (quantile), `mean`, `var`, `std`, `interval` and `rvs` (random samples). For simulation, NumPy's `Generator` is faster and preferred:

```python
rng = np.random.default_rng(42)          # always seed simulations for reproducibility
lam = rng.gamma(shape=25 / 4, scale=4 / 5, size=1_000_000)   # rates with mean 5, variance 4
x = rng.poisson(lam)                     # Poisson counts given each rate
print(x.mean().round(3), x.var().round(3))   # about 5 and 9: mean + variance of the rate
```

This simulation confirms the law of total variance numerically: rates with mean 5 and variance 4 give counts with variance about $5 + 4 = 9$.

**Checking a count model on a simulated matrix.** A public single-cell dataset would normally be used here, but downloads are not available in the environment where this lesson's code was checked, so the following example simulates a cells-by-genes UMI matrix with the same shape and statistical structure as droplet data: 2,000 cells, 500 genes, log-normally distributed gene means and negative binomial counts with $r = 5$. The same code runs unchanged on `adata.X` from a real dataset (after converting it to a dense array for a subset of genes).

```python
import numpy as np

rng = np.random.default_rng(2026)
n_cells, n_genes = 2000, 500
gene_mean = rng.lognormal(mean=-1.0, sigma=1.5, size=n_genes)   # means from about 0.01 to 20
r = 5.0                                                        # one shared NB size (dispersion 1/r = 0.2)
p = r / (r + gene_mean)                                        # NumPy and SciPy use (n=r, p)
counts = rng.negative_binomial(r, p, size=(n_cells, n_genes))

m = counts.mean(axis=0)
v = counts.var(axis=0, ddof=1)
keep = m > 0.5
print("genes with mean > 0.5:", keep.sum())
print("median variance / mean ratio:", np.median(v[keep] / m[keep]).round(2))

r_hat = m[keep] ** 2 / np.clip(v[keep] - m[keep], 1e-9, None)  # method of moments
print("median r estimate:", np.median(r_hat).round(2))

obs_zero = (counts == 0).mean(axis=0)
pois_zero = np.exp(-m)
nb_zero = (r / (r + m)) ** r
j = np.argmin(abs(m - 2.0))                                    # a gene with mean near 2
print(f"gene mean {m[j]:.2f}: observed zeros {obs_zero[j]:.3f}, "
      f"Poisson predicts {pois_zero[j]:.3f}, NB predicts {nb_zero[j]:.3f}")
```

With this seed, 217 genes have mean above 0.5, the median variance-to-mean ratio among them is 1.25 (overdispersed), the median method-of-moments estimate of $r$ is 4.99 (recovering the true value 5), and for a gene with mean 1.99 the observed zero fraction is 0.189, against 0.136 predicted by the Poisson and 0.187 by the negative binomial. The Poisson model under-predicts zeros; the negative binomial, with no zero inflation at all, gets them right.

# How this is assessed
University statistics and data science modules test distributions in four ways.

**Recognise the model.** "The number of ... is modelled as ... State two assumptions." Method: name the distribution and its parameters with values, then state the conditions in context ("the 20 cells are independent; each has the same probability 0.3 of expressing the gene"). Generic conditions without context earn little.

**Compute probabilities.** Method: write the event in symbols first, convert any strict inequality to a non-strict one on integers, then use the pmf, cdf or survival function. Show the formula and the substitution, and give answers to 3 or 4 significant figures. For normal probabilities, standardise explicitly.

**Derive properties.** "Show that the mean of a Poisson distribution is $\lambda$"; "Show that the negative binomial variance exceeds the mean". Method: start from the definition (series, integral or indicator decomposition), name each standard result you use (exponential series, binomial theorem, law of total variance), and finish with a clear statement.

**Judge a model against data.** "Counts have mean 4 and variance 12; is a Poisson model appropriate? Fit a better one." Method: compute the index of dispersion, name overdispersion, propose the negative binomial with a mechanism (varying rates), fit by moments, and compare a prediction (often the zero fraction or a tail probability) under both models.

Coursework and notebooks add simulation: generate data from the model, compare with observed data, and report the check. Markers reward fixed seeds, correct parameterisations, and a sentence explaining what each comparison shows.

# Worked examples
::: example d1 | A binomial count of expressing cells
Each of 12 independently sampled cells expresses a marker gene with probability 0.3. Let $X$ be the number that express it. (a) Find $P(X = 3)$. (b) Find $P(2 \le X \le 5)$. (c) Find $P(X \ge 1)$. (d) State the mean, variance and mode.
--- solution
$X \sim B(12, 0.3)$, assuming the cells are independent and each has the same probability.

**(a)** $P(X = 3) = \binom{12}{3}(0.3)^3(0.7)^9 = 220 \times 0.027 \times 0.040354 \approx 0.2397$.

**(b)** $P(2 \le X \le 5) = P(X \le 5) - P(X \le 1)$. The individual probabilities are $P(2) \approx 0.1678$, $P(3) \approx 0.2397$, $P(4) \approx 0.2311$, $P(5) \approx 0.1585$, summing to $0.7971$.

**(c)** $P(X \ge 1) = 1 - P(X = 0) = 1 - 0.7^{12} = 1 - 0.01384 \approx 0.9862$.

**(d)** Mean $np = 3.6$; variance $np(1-p) = 12 \times 0.3 \times 0.7 = 2.52$; mode $\lfloor (n+1)p \rfloor = \lfloor 3.9 \rfloor = 3$, which agrees with (a) and (b): $P(3)$ is the largest of the individual probabilities.
:::

::: example d2 | Poisson counts, pooling and the rare-event approximation
A gene's UMI count in a cell is modelled as $\text{Po}(2.5)$. (a) Find the probability that a cell has no UMIs of the gene, and the probability that it has at least 3. (b) Two cells are pooled. Find the probability that the pooled count is at most 2. (c) A cell holds 10,000 molecules of another gene, and each is captured independently with probability 0.0003. Compare the exact probability of capturing none with its Poisson approximation.
--- solution
**(a)** $P(X = 0) = e^{-2.5} \approx 0.0821$. $P(X \ge 3) = 1 - P(X \le 2) = 1 - e^{-2.5}\left(1 + 2.5 + \frac{2.5^2}{2}\right) = 1 - 0.0821 \times 6.625 \approx 1 - 0.5438 = 0.4562$.

**(b)** Assuming the cells are independent, the pooled count is $\text{Po}(2.5 + 2.5) = \text{Po}(5)$ by the addition property. $P(\le 2) = e^{-5}\left(1 + 5 + 12.5\right) = 18.5\,e^{-5} \approx 0.1247$.

**(c)** Exactly, the number captured is $B(10000, 0.0003)$, and $P(0) = 0.9997^{10000} \approx 0.04976$. The Poisson approximation with $\lambda = np = 3$ gives $e^{-3} \approx 0.04979$. They agree to three significant figures because $p$ is tiny; Le Cam's bound on the total error, $2np^2 = 0.0018$, confirms the approximation is safe.
:::

::: example d2 | The normal approximation with a continuity correction
$X \sim B(100, 0.4)$. Use a normal approximation to estimate $P(X \le 35)$ and $P(X > 45)$, and compare the first with the exact value 0.1795.
--- solution
**Check the conditions.** $np = 40$ and $n(1-p) = 60$, both well above 10, so the approximation $Y \sim N(40, 24)$ is reasonable, with $\sigma = \sqrt{24} \approx 4.899$.

**$P(X \le 35)$.** The integer 35 occupies $[34.5, 35.5]$, so $P(X \le 35) \approx P(Y \le 35.5) = \Phi\!\left(\frac{35.5 - 40}{4.899}\right) = \Phi(-0.9186) \approx 0.1792$. The exact value is 0.1795, so the error is about 0.0003. Without the correction, $\Phi\big((35 - 40)/4.899\big) = \Phi(-1.0206) \approx 0.1537$, an error of about 0.026.

**$P(X > 45)$.** On integers this is $P(X \ge 46)$, so the boundary is $45.5$: $P(Y \ge 45.5) = 1 - \Phi\!\left(\frac{5.5}{4.899}\right) = 1 - \Phi(1.1227) \approx 0.1308$. (The exact value is 0.1311.)

**Method note.** Always rewrite the event as $\le k$ or $\ge k$ on integers before adding or subtracting 0.5.
:::

::: example d3 | Is this gene Poisson? Fitting a negative binomial
Across 1,000 similar cells, a gene has sample mean 4 and sample variance 12. (a) Is a Poisson model plausible? (b) Fit a negative binomial by the method of moments, giving $\mu$, $r$, the dispersion $\phi$, and the SciPy parameters. (c) Compare the expected numbers of cells with zero counts, and the probabilities of a count of 10 or more, under the two models.
--- solution
**(a)** The index of dispersion is $12/4 = 3$. A Poisson model requires a ratio near 1; with 1,000 cells the sample variance is precise enough that a ratio of 3 is far outside what Poisson sampling would produce. The counts are overdispersed, so a Poisson model is not plausible.

**(b)** Set $\mu = 4$ and $\mu + \mu^2/r = 12$, so $16/r = 8$ and $r = 2$. The dispersion is $\phi = 1/r = 0.5$, so $\operatorname{Var} = \mu + 0.5\mu^2$. For SciPy, $n = r = 2$ and $p = r/(r + \mu) = 2/6 = 1/3$; `stats.nbinom(2, 1/3)` has mean 4 and variance 12, as required.

**(c) Zeros.** Poisson: $e^{-4} \approx 0.0183$, so about 18 cells. Negative binomial: $(r/(r + \mu))^r = (1/3)^2 = 1/9 \approx 0.111$, so about 111 cells. **Upper tail.** Poisson: $P(X \ge 10) \approx 0.0081$; negative binomial: $P(X \ge 10) \approx 0.0751$, more than nine times larger.

**Interpretation.** Overdispersion raises **both** ends: more zeros and more large counts, with the same mean. A Poisson model would treat a cell with 12 UMIs as extraordinary; under the fitted negative binomial it is unremarkable. That is why using the Poisson for overdispersed counts makes tests wildly overconfident.
:::

::: example d3 | Splitting variance into technical and biological parts
In a population of cells, a gene's true expression rate $\Lambda$ has mean 5 and standard deviation 2. Given $\Lambda$, the observed UMI count is $\text{Po}(\Lambda)$. (a) Find the mean and variance of the count. (b) What fraction of the variance is technical (Poisson) and what fraction biological? (c) If the cells are sequenced half as deeply, so that each observed count is $\text{Po}(\Lambda/2)$, how do these change?
--- solution
**(a)** $E[X] = E[\Lambda] = 5$. By the law of total variance, $\operatorname{Var}(X) = E[\Lambda] + \operatorname{Var}(\Lambda) = 5 + 4 = 9$. A simulation of a million cells with gamma rates of mean 5 and variance 4 gives a sample mean of 5.000 and variance of 8.99.

**(b)** Technical: $5/9 \approx 56\%$. Biological: $4/9 \approx 44\%$.

**(c)** The rate becomes $\Lambda/2$, with mean 2.5 and variance $4/4 = 1$. So $E[X] = 2.5$ and $\operatorname{Var}(X) = 2.5 + 1 = 3.5$. Now the technical share is $2.5/3.5 \approx 71\%$ and the biological share only about 29%. Shallower sequencing does not change the biology, but it makes Poisson sampling noise a larger part of what you see, which is why low-depth data make biological variation harder to detect, and why normalisation methods model depth explicitly.
:::

::: stretch | Deriving the gamma-Poisson distribution
Let $\Lambda$ have a gamma distribution with shape $r > 0$ and rate $\beta > 0$, with density $g(\lambda) = \dfrac{\beta^r}{\Gamma(r)}\lambda^{r-1}e^{-\beta\lambda}$ for $\lambda > 0$, and given $\Lambda = \lambda$ let $X \sim \text{Po}(\lambda)$. (a) Show that $X$ is negative binomial with parameters $r$ and $p = \beta/(1 + \beta)$. (b) Deduce that with $\beta = r/\mu$ the mean is $\mu$ and the variance is $\mu + \mu^2/r$. (c) Show that for fixed $\mu$ the pmf tends to the Poisson pmf as $r \to \infty$.
--- solution
**(a)** Integrate the Poisson probability over the distribution of the rate:
$$P(X = k) = \int_0^\infty \frac{e^{-\lambda}\lambda^k}{k!}\cdot\frac{\beta^r}{\Gamma(r)}\lambda^{r-1}e^{-\beta\lambda}\,d\lambda = \frac{\beta^r}{k!\,\Gamma(r)}\int_0^\infty \lambda^{k+r-1}e^{-(1+\beta)\lambda}\,d\lambda.$$
The remaining integral is a gamma integral: $\int_0^\infty \lambda^{a-1}e^{-b\lambda}\,d\lambda = \Gamma(a)/b^a$. With $a = k + r$ and $b = 1 + \beta$,
$$P(X = k) = \frac{\Gamma(k+r)}{k!\,\Gamma(r)}\cdot\frac{\beta^r}{(1+\beta)^{k+r}} = \binom{k+r-1}{k}\left(\frac{\beta}{1+\beta}\right)^r\left(\frac{1}{1+\beta}\right)^k,$$
using $\Gamma(k+r)/(k!\,\Gamma(r)) = \binom{k+r-1}{k}$, which is the definition of the binomial coefficient for real $r$. This is the negative binomial pmf with $p = \beta/(1+\beta)$ and $1 - p = 1/(1+\beta)$.

**(b)** With $\beta = r/\mu$, $p = \dfrac{r/\mu}{1 + r/\mu} = \dfrac{r}{r + \mu}$. The negative binomial mean is $r(1-p)/p = r \cdot \dfrac{\mu}{r+\mu}\cdot\dfrac{r+\mu}{r} = \mu$. The variance is $r(1-p)/p^2 = \mu/p = \mu(r+\mu)/r = \mu + \mu^2/r$. (Equivalently: $E[\Lambda] = r/\beta = \mu$, $\operatorname{Var}(\Lambda) = r/\beta^2 = \mu^2/r$, and the law of total variance gives $\mu + \mu^2/r$.)

**(c)** Write the pmf as
$$P(X = k) = \frac{\mu^k}{k!}\cdot\frac{(r+k-1)(r+k-2)\cdots r}{(r+\mu)^k}\cdot\left(1 + \frac{\mu}{r}\right)^{-r}.$$
As $r \to \infty$ with $k$ fixed, the middle factor is a product of $k$ terms each of the form $(r + j)/(r + \mu) \to 1$, and the last factor tends to $e^{-\mu}$. So $P(X = k) \to e^{-\mu}\mu^k/k!$, the Poisson pmf.

**Check.** For $\mu = 4$ and $r = 2$ the formula gives $P(X = 0) = (2/6)^2 = 1/9$, matching Worked example 4 and SciPy. Taking $r = 10^6$ in SciPy gives $P(X = 0)$ within $10^{-5}$ of $e^{-4}$.
:::

# Common mistakes
- **Using the binomial without checking its conditions**, especially independence and constant $p$. Cells from different donors, or sampling without replacement from a small population, break them.
- **Confusing $P(X \ge k)$ with $1 - P(X \le k)$.** It is $1 - P(X \le k - 1)$.
- **Passing a variance where software wants a standard deviation.** `norm(loc, scale)` and `rng.normal(loc, scale)` take $\sigma$.
- **Subtracting variances for a difference.** $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ for independent variables.
- **Forgetting or misplacing the continuity correction.** Convert to $\le k$ or $\ge k$ on integers first.
- **Mixing up negative binomial parameterisations.** SciPy and NumPy use $(n = r, p)$ counting failures; R and genomics tools use mean and size; DESeq2's dispersion is $1/r$. Always check the mean and variance of what you built.
- **Mixing up geometric conventions.** SciPy's `geom` and NumPy's `geometric` count trials (starting at 1); many textbooks, including MIT 18.05, count failures (starting at 0).
- **Assuming excess zeros need a zero-inflated model.** Check first whether a negative binomial with the observed mean and variance already predicts them.
- **Using a Poisson model for overdispersed counts.** Standard errors and $p$-values will be far too small.
- **Treating a density value as a probability.** Only areas under a density are probabilities.

# Exam technique
- Begin every question by defining the random variable in words and naming its distribution with parameters: "Let $X$ be the number of ... Then $X \sim B(12, 0.3)$."
- When asked for assumptions, state them **in context**, not as a generic list.
- For "show that" derivations, quote the standard result you use (exponential series, binomial theorem, law of total variance, gamma integral).
- For normal questions, draw a quick sketch with the shaded region; it catches sign errors.
- For approximations, state the approximating distribution, check its conditions numerically, and apply the continuity correction where a discrete variable is approximated by a continuous one.
- When judging a count model, compute the variance-to-mean ratio first; it is usually the key to the question.
- Give probabilities to 3 or 4 significant figures, and check that they lie between 0 and 1 and that complementary events sum to 1.

# Board notes
- This lesson belongs to the University Data Science track, Statistics foundations unit. The binomial and normal distributions, the normal approximation to the binomial and hypothesis tests built on them are in A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240). The Poisson distribution, its approximation to the binomial and its sums are in A-level Further Mathematics statistics options (AQA 7367, Edexcel 9FM0, OCR H245). The negative binomial and gamma-Poisson mixture are university-level.
- Some A-level courses (for example Edexcel's current specification) do not require the continuity correction in every context, while university courses expect it whenever a discrete variable is approximated by a normal.
- MIT 18.05 defines the geometric distribution as the number of failures before the first success; SciPy and NumPy count trials. Say which you use.
- In genomics papers, "dispersion" usually means $\phi = 1/r$ in $\operatorname{Var} = \mu + \phi\mu^2$, and "overdispersion parameter" or $\theta$ sometimes means $r$ itself. Read the variance formula, not the name.

# Connections
- **Descriptive statistics and exploratory analysis**: sample means, variances, skewness and QQ-style reasoning, which this lesson turns into models.
- **Probability: expectation, variance and limit theorems**: the definitions of expectation and variance, and the conditional expectation behind the law of total variance.
- **Sampling distributions and the central limit theorem** (next): why normal approximations work, made precise.
- **Single-cell normalisation**: size factors scale the Poisson or negative binomial mean; analytic Pearson residuals and sctransform are built on the negative binomial.
- **Single-cell feature selection**: highly variable genes are those whose variance exceeds what the mean-variance trend predicts.
- **Hypothesis testing and generalised linear models**: Poisson and negative binomial regression, and why overdispersion changes standard errors.
- **Bayesian statistics**: the gamma distribution is the conjugate prior for a Poisson rate, and the gamma-Poisson is the resulting predictive distribution.

# Summary
- A pmf gives probabilities of values; a pdf gives density, and only areas are probabilities; the cdf $F(x) = P(X \le x)$ works for both.
- **Binomial** $B(n, p)$: fixed $n$ independent trials with constant $p$; pmf $\binom{n}{k}p^k(1-p)^{n-k}$; mean $np$, variance $np(1-p)$ (less than the mean); mode $\lfloor (n+1)p \rfloor$.
- **Poisson** $\text{Po}(\lambda)$: limit of $B(n, \lambda/n)$; pmf $e^{-\lambda}\lambda^k/k!$; mean = variance = $\lambda$; sums of independent Poissons are Poisson; thinning a Poisson gives a Poisson.
- **Normal** $N(\mu, \sigma^2)$: standardise with $Z = (X - \mu)/\sigma$; 68-95-99.7; 1.96 for 95%; software takes $\sigma$, not $\sigma^2$.
- Approximations: Poisson for binomial with small $p$; normal for binomial with large $np$ and $n(1-p)$, and for Poisson with large $\lambda$, with the continuity correction.
- Overdispersion (variance > mean) arises when the Poisson rate varies between units: $\operatorname{Var} = E[\Lambda] + \operatorname{Var}(\Lambda)$.
- **Negative binomial** (gamma-Poisson): mean $\mu$, variance $\mu + \mu^2/r$ (dispersion $\phi = 1/r$); tends to Poisson as $r \to \infty$; geometric when $r = 1$ in the trials form; predicts more zeros and heavier tails than the Poisson with the same mean.
- Check models with the mean-variance relationship, zero fractions, method-of-moments fits and QQ plots, and always verify a software parameterisation by printing its mean and variance.

# Sources
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 4 reading "Discrete Random Variables" (Bernoulli, binomial, geometric as failures before the first success, uniform) and the following readings on variance and continuous random variables (exponential and normal).
- S. Holmes and W. Huber, *Modern Statistics for Modern Biology*, Chapter 4 "Mixture Models", section 4.4.3 on the gamma distribution and the gamma-Poisson mixture, with variance $\mu + \alpha\mu^2$; Chapter 1 on generative models for discrete data (binomial and Poisson).
- J. Blitzstein and J. Hwang, *Introduction to Probability* (Harvard Stat 110 book), chapters on discrete random variables, continuous random variables and conditional expectation (law of total variance).
- V. Svensson, "Droplet scRNA-seq is not zero-inflated", *Nature Biotechnology* 38 (2020).
- C. Hafemeister and R. Satija, "Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression", *Genome Biology* 20 (2019).
- A. Sarkar and M. Stephens, "Separating measurement and expression models clarifies confusion in single-cell RNA sequencing analysis", *Nature Genetics* 53 (2021).
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), sections on count models and normalisation.
- M. I. Love, W. Huber and S. Anders, "Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2", *Genome Biology* 15 (2014).
- SciPy documentation for `scipy.stats.binom`, `poisson`, `norm`, `nbinom` and `geom`; NumPy documentation for `numpy.random.Generator`.
- Every number in this lesson was computed in Python (NumPy 2.5, SciPy 1.18) and every code block was run. The count-matrix example uses simulated data because public datasets could not be downloaded in the checking environment.

# Retrieval
Q: State the four conditions for a binomial model.
A: A fixed number of trials, two outcomes per trial, independent trials, and a constant probability of success.
Q: Give the mean and variance of $B(n, p)$, and say how the variance compares with the mean.
A: Mean $np$, variance $np(1-p)$, which is smaller than the mean by the factor $1 - p$.
Q: What is the mode of $B(n, p)$?
A: $\lfloor (n+1)p \rfloor$ (two modes when $(n+1)p$ is a whole number).
Q: Of which limit is the Poisson distribution the result?
A: $B(n, \lambda/n)$ as $n \to \infty$ with $\lambda$ fixed: many trials, each rare.
Q: What is special about the mean and variance of a Poisson distribution?
A: They are equal, both $\lambda$; so the index of dispersion is 1.
Q: State the continuity correction for $P(X \le k)$ and $P(X > k)$.
A: $P(Y \le k + 0.5)$ and $P(Y \ge k + 0.5)$, after rewriting $X > k$ as $X \ge k + 1$.
Q: What is the law of total variance for a Poisson count with a random rate $\Lambda$?
A: $\operatorname{Var}(X) = E[\Lambda] + \operatorname{Var}(\Lambda)$: Poisson noise plus variation in the rate.
Q: Give the negative binomial mean-variance relationship in mean-size form.
A: $\operatorname{Var} = \mu + \mu^2/r$, or $\mu + \phi\mu^2$ with dispersion $\phi = 1/r$.
Q: What are SciPy's negative binomial parameters for mean $\mu$ and size $r$?
A: `nbinom(n=r, p=r/(r+mu))`, counting failures.
Q: What does SciPy's `norm(loc, scale)` take as its scale?
A: The standard deviation $\sigma$, not the variance.
Q: What did Svensson (2020) find about zeros in droplet scRNA-seq?
A: Negative control data fit a negative binomial (often nearly Poisson) without zero inflation; zeros are explained by low means and sampling.
Q: Give the method-of-moments estimate of the negative binomial size.
A: $\hat{r} = m^2/(v - m)$ when the sample variance $v$ exceeds the sample mean $m$.

# Questions
::: q mcq d1 id=dist-01 sec=1
Why do methods such as DESeq2, edgeR and sctransform model sequencing counts with a negative binomial rather than a Poisson distribution?
- [ ] Sequencing counts can be negative.
- [ ] The negative binomial is the only distribution for integers.
- [x] Counts vary more between samples or cells than a Poisson allows (overdispersion), and the negative binomial has a separate parameter for that extra variance.
- [ ] The Poisson distribution cannot have a mean above 1.
- [ ] The negative binomial is symmetric, which simplifies testing.
--- explanation
The Poisson forces variance to equal the mean. Biological counts are usually overdispersed, so a model with a dispersion parameter fits. Counts are never negative (the "negative" in the name refers to the series expansion), and the negative binomial is right-skewed, not symmetric.
:::

::: q mcq d1 id=dist-02 sec=2 kind=detail
A continuous random variable has a density with $f(0.2) = 2.5$. What can you conclude?
- [ ] This is impossible, because probabilities cannot exceed 1.
- [ ] $P(X = 0.2) = 2.5$.
- [x] Nothing is wrong: a density can exceed 1; only areas under it are probabilities, and $P(X = 0.2) = 0$.
- [ ] $P(X \le 0.2) = 2.5$.
- [ ] The variable must be discrete.
--- explanation
For a continuous variable every single value has probability 0. A density is probability per unit length and can exceed 1 when the distribution is concentrated (for example, uniform on $[0, 0.4]$ has density 2.5).
:::

::: q mcq d1 id=dist-03 sec=2
For a discrete random variable $X$ taking integer values, which expression equals $P(X \ge 3)$?
- [ ] $1 - P(X \le 3)$
- [x] $1 - P(X \le 2)$
- [ ] $P(X \le 3) - P(X \le 2)$
- [ ] $1 - P(X < 2)$
- [ ] $P(X > 3)$
--- explanation
The complement of $X \ge 3$ is $X \le 2$. $1 - P(X \le 3)$ is $P(X \ge 4)$; $P(X \le 3) - P(X \le 2)$ is $P(X = 3)$; $1 - P(X < 2)$ is $P(X \ge 2)$.
:::

::: q numeric d1 id=dist-04 sec=3 answer=0.3125 tol=0.0005
Find $P(X = 2)$ for $X \sim B(5, 0.5)$.
--- explanation
$\binom{5}{2}(0.5)^5 = 10/32 = 0.3125$.
:::

::: q numeric d1 id=dist-05 sec=3 answer=0.7 tol=0.001 kind=detail
For $X \sim B(20, 0.3)$, find the ratio of the variance to the mean.
--- explanation
$np(1-p)/(np) = 1 - p = 0.7$. A binomial is always underdispersed relative to a Poisson with the same mean.
:::

::: q mcq d2 id=dist-06 sec=3 kind=detail
Which situation violates a binomial condition most seriously?
- [ ] Counting heads in 50 tosses of a fair coin
- [ ] Counting defective items in 20 drawn with replacement from a large batch
- [x] Counting how many of 8 cards dealt from a 52-card deck are hearts
- [ ] Counting how many of 100 independent patients respond to a drug with probability 0.6
- [ ] Counting successes in 10 independent Bernoulli(0.1) trials
--- explanation
Dealing without replacement from a small deck changes the probability after each card and makes the draws dependent, so the count is hypergeometric. Eight cards are over 15% of the deck, so the binomial is a poor approximation. The others satisfy all four conditions.
:::

::: q numeric d2 id=dist-07 sec=3 answer=3 tol=0.001 kind=detail
Find the mode of $B(12, 0.3)$.
--- explanation
$\lfloor (n+1)p \rfloor = \lfloor 13 \times 0.3 \rfloor = \lfloor 3.9 \rfloor = 3$. Worked example 1 confirms that $P(X = 3) \approx 0.2397$ is the largest probability.
:::

::: q numeric d1 id=dist-08 sec=4 answer=0.406 tol=0.001
For $X \sim \text{Po}(2)$, find $P(X \le 1)$ to 3 decimal places.
--- explanation
$e^{-2}(1 + 2) = 3e^{-2} \approx 0.406$.
:::

::: q mcq d2 id=dist-09 sec=4
In the derivation of the Poisson distribution as the limit of $B(n, \lambda/n)$, which factor tends to $e^{-\lambda}$?
- [ ] $\dbinom{n}{k}$
- [ ] $\left(\dfrac{\lambda}{n}\right)^k$
- [x] $\left(1 - \dfrac{\lambda}{n}\right)^n$
- [ ] $\left(1 - \dfrac{\lambda}{n}\right)^{-k}$
- [ ] $\dfrac{n(n-1)\cdots(n-k+1)}{n^k}$
--- explanation
$(1 - \lambda/n)^n \to e^{-\lambda}$ by the standard exponential limit. The ratio $n(n-1)\cdots(n-k+1)/n^k$ and $(1 - \lambda/n)^{-k}$ both tend to 1; $\binom{n}{k}$ and $(\lambda/n)^k$ separately diverge and vanish, combining to $\lambda^k/k!$ times the ratio.
:::

::: q numeric d2 id=dist-10 sec=4 answer=0.1353 tol=0.0005 kind=detail
A cell contains a $\text{Po}(20)$ number of transcripts of a gene, and each transcript is independently captured with probability 0.1. Find the probability that none is captured.
--- explanation
By thinning, the captured number is $\text{Po}(20 \times 0.1) = \text{Po}(2)$, so $P(0) = e^{-2} \approx 0.1353$.
:::

::: q numeric d1 id=dist-11 sec=4 answer=0.1 tol=0.001
A Poisson count has mean 100. Find its coefficient of variation (standard deviation divided by mean).
--- explanation
$\sqrt{100}/100 = 0.1$. In general the CV is $1/\sqrt{\lambda}$, so larger counts are relatively less noisy.
:::

::: q numeric d1 id=dist-12 sec=5 answer=0.0668 tol=0.0005
For $Z \sim N(0, 1)$, find $P(Z > 1.5)$ to 3 significant figures.
--- explanation
$1 - \Phi(1.5) \approx 1 - 0.9332 = 0.0668$.
:::

::: q mcq d1 id=dist-13 sec=5 kind=detail
In SciPy, which call creates a normal distribution with mean 100 and variance 225?
- [ ] `stats.norm(100, 225)`
- [x] `stats.norm(loc=100, scale=15)`
- [ ] `stats.norm(loc=225, scale=100)`
- [ ] `stats.norm(100, 225**2)`
- [ ] `stats.norm(mean=100, var=225)`
--- explanation
`scale` is the standard deviation, $\sqrt{225} = 15$. `norm(100, 225)` gives standard deviation 225. SciPy has no `mean` or `var` keyword arguments.
:::

::: q mcq d2 id=dist-14 sec=5
$X \sim N(10, 4)$ and $Y \sim N(6, 9)$ are independent (second parameters are variances). What is the distribution of $X - Y$?
- [ ] $N(4, -5)$
- [ ] $N(4, 5)$
- [x] $N(4, 13)$
- [ ] $N(16, 13)$
- [ ] $N(4, \sqrt{13})$ where the second parameter is a variance
--- explanation
Means subtract and variances add: $10 - 6 = 4$ and $4 + 9 = 13$. Subtracting variances would give a negative variance; $\sqrt{13}$ is the standard deviation, not the variance.
:::

::: q mcq d2 id=dist-15 sec=6 kind=detail
Using a normal approximation $Y$ to a binomial $X$, which expression approximates $P(X < 20)$?
- [ ] $P(Y < 20.5)$
- [ ] $P(Y < 20)$
- [x] $P(Y < 19.5)$
- [ ] $P(Y > 19.5)$
- [ ] $P(Y < 21)$
--- explanation
$X < 20$ means $X \le 19$, and the integer 19 extends to 19.5. $P(Y < 20.5)$ would include $X = 20$; $P(Y < 20)$ includes half of it.
:::

::: q mcq d2 id=dist-16 sec=6
For which binomial is the Poisson approximation with $\lambda = np$ most accurate?
- [ ] $B(20, 0.5)$
- [ ] $B(10, 0.3)$
- [x] $B(2000, 0.001)$
- [ ] $B(50, 0.4)$
- [ ] $B(5, 0.9)$
--- explanation
The Poisson approximation needs $p$ small; its error is bounded by about $2np^2$, which is $0.004$ for $B(2000, 0.001)$ and large for the others. $B(20, 0.5)$ and $B(50, 0.4)$ suit a normal approximation instead.
:::

::: q numeric d2 id=dist-17 sec=6 answer=0.1792 tol=0.001
$X \sim B(100, 0.4)$. Use a normal approximation with a continuity correction to estimate $P(X \le 35)$.
--- explanation
$Y \sim N(40, 24)$. $P(Y \le 35.5) = \Phi\big((35.5 - 40)/\sqrt{24}\big) = \Phi(-0.9186) \approx 0.1792$, against the exact 0.1795.
:::

::: q numeric d1 id=dist-18 sec=7 answer=30 tol=0.001
A gene's counts are negative binomial with mean 10 and size $r = 5$. Find the variance.
--- explanation
$\mu + \mu^2/r = 10 + 100/5 = 30$, three times the Poisson variance of 10.
:::

::: q mcq d2 id=dist-19 sec=7 kind=detail
In the form $\operatorname{Var}(X) = \mu + \phi\mu^2$, what happens to the negative binomial as $\phi \to 0$?
- [ ] It becomes the geometric distribution.
- [ ] It becomes the normal distribution.
- [x] It becomes the Poisson distribution with mean $\mu$.
- [ ] Its variance becomes infinite.
- [ ] It becomes the binomial distribution.
--- explanation
$\phi = 1/r \to 0$ means $r \to \infty$: the gamma rate concentrates on $\mu$ and the variance tends to $\mu$, the Poisson limit (proved in the stretch problem). The geometric is the case $r = 1$.
:::

::: q numeric d2 id=dist-20 sec=7 answer=9 tol=0.001
A cell's expression rate $\Lambda$ has mean 5 and variance 4; given $\Lambda$, the count is Poisson($\Lambda$). Find the variance of the count.
--- explanation
By the law of total variance, $E[\Lambda] + \operatorname{Var}(\Lambda) = 5 + 4 = 9$.
:::

::: q mcq d3 id=dist-21 sec=7
A gene has mean 2 across cells and 45% of cells show zero counts. A colleague says this proves the data are zero-inflated. What is the best response?
- [ ] Agree: a Poisson with mean 2 predicts only 13.5% zeros, so a zero-inflated model is needed.
- [x] Check first: a negative binomial with mean 2 and size about 0.5 predicts about 45% zeros with no zero inflation, so compare against the overdispersed model before adding a zero component.
- [ ] Disagree: zeros cannot be modelled by any count distribution.
- [ ] Agree: any zero fraction above 10% is zero inflation.
- [ ] Remove all zero counts and fit a Poisson to the rest.
--- explanation
$(0.5/2.5)^{0.5} \approx 0.447$. Overdispersion alone produces many zeros; Svensson (2020) found droplet data consistent with negative binomial counts without zero inflation. Dropping zeros biases every estimate.
:::

::: q numeric d2 id=dist-22 sec=8 answer=2 tol=0.001
Counts have sample mean 4 and sample variance 12. Find the method-of-moments estimate of the negative binomial size $r$.
--- explanation
$\hat{r} = m^2/(v - m) = 16/8 = 2$.
:::

::: q mcq d2 id=dist-23 sec=8 kind=detail
A QQ plot of data against normal quantiles is straight in the middle but curves upwards at the right end. What does this indicate?
- [ ] A lighter right tail than the normal
- [x] A heavier right tail than the normal (right skew)
- [ ] Left skew
- [ ] The data are exactly normal
- [ ] The data are discrete
--- explanation
The largest observations lie above where the normal would put them, so the right tail extends further than normal. A lighter tail would bend the other way; left skew shows at the left end.
:::

::: q mcq d1 id=dist-24 sec=8
Counts of a gene across many similar cells have mean 3.1 and variance 3.0. Which model is the natural first choice?
- [x] Poisson, because the variance is close to the mean
- [ ] Negative binomial with a small size, because the counts are overdispersed
- [ ] Normal, because the mean is above 3
- [ ] Binomial with $n = 3$
- [ ] Geometric
--- explanation
An index of dispersion near 1 is the Poisson fingerprint. There is no overdispersion to model; a binomial with $n = 3$ cannot produce counts above 3; a normal ignores that the data are small integers.
:::

::: q numeric d2 id=dist-25 sec=9 answer=0.3333 tol=0.001 kind=detail
You want a SciPy `nbinom(n, p)` object with mean 4 and size $r = 2$. What value of `p` should you pass?
--- explanation
$p = r/(r + \mu) = 2/6 \approx 0.3333$. Then `nbinom(2, 1/3)` has mean $r(1-p)/p = 4$ and variance 12.
:::

::: q mcq d2 id=dist-26 sec=9 kind=detail
What is the mean of `scipy.stats.geom(0.2)`?
- [ ] 4, because it counts failures before the first success
- [x] 5, because SciPy's geometric counts trials up to and including the first success
- [ ] 0.2
- [ ] 0.8
- [ ] 1.25
--- explanation
SciPy's `geom` has support 1, 2, ... and mean $1/p = 5$. The failures version (as in MIT 18.05, and `nbinom(1, p)` in SciPy) has mean $(1-p)/p = 4$.
:::

::: q written d2 id=dist-27 sec=4 marks=5
Let $X \sim \text{Po}(\lambda)$. (a) Show that $E[X] = \lambda$. (b) Show that $E[X(X-1)] = \lambda^2$ and hence that $\operatorname{Var}(X) = \lambda$. (c) Explain briefly why this makes the variance-to-mean ratio a useful diagnostic for count data.
--- markscheme
- M1 Writes $E[X] = \sum_{k \ge 0} k e^{-\lambda}\lambda^k/k!$ and drops the $k = 0$ term, cancelling $k$ with $k!$.
- A1 Factors out $\lambda e^{-\lambda}$ and uses $\sum \lambda^{k-1}/(k-1)! = e^\lambda$ to get $\lambda$.
- M1 Computes $E[X(X-1)]$ similarly, factoring out $\lambda^2 e^{-\lambda}$, to get $\lambda^2$.
- A1 Uses $E[X^2] = E[X(X-1)] + E[X] = \lambda^2 + \lambda$ to obtain $\operatorname{Var}(X) = \lambda$.
- B1 Explains that Poisson counts have ratio 1, so a ratio well above 1 indicates overdispersion (extra variation, for example varying rates) and below 1 indicates underdispersion.
--- model
(a) $E[X] = \sum_{k \ge 1} k\frac{e^{-\lambda}\lambda^k}{k!} = \lambda e^{-\lambda}\sum_{k \ge 1}\frac{\lambda^{k-1}}{(k-1)!} = \lambda e^{-\lambda}e^{\lambda} = \lambda$.
(b) $E[X(X-1)] = \sum_{k \ge 2} k(k-1)\frac{e^{-\lambda}\lambda^k}{k!} = \lambda^2 e^{-\lambda}\sum_{k \ge 2}\frac{\lambda^{k-2}}{(k-2)!} = \lambda^2$. Then $E[X^2] = \lambda^2 + \lambda$, so $\operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$.
(c) Because a Poisson count's variance equals its mean, the ratio is 1 under the model whatever $\lambda$ is. A ratio clearly above 1 shows overdispersion, for example rates varying between units, which calls for a negative binomial; a ratio below 1 suggests a ceiling, as in binomial counts.
--- explanation
The factorial-moment trick avoids the awkward sum $\sum k^2\lambda^k/k!$.
:::

::: q written d3 id=dist-28 sec=7 marks=6
Let $\Lambda$ be a positive random variable with mean $\mu$ and variance $\tau^2$, and given $\Lambda$ let $X \sim \text{Po}(\Lambda)$. (a) Use the law of total variance to find $\operatorname{Var}(X)$. (b) If $\Lambda$ has a gamma distribution with mean $\mu$ and variance $\mu^2/r$, write down $\operatorname{Var}(X)$ and name the distribution of $X$. (c) Explain what the two terms in the variance represent in a single-cell experiment, and why the relative variation of $X$ cannot fall below $1/\sqrt{r}$ however deeply cells are sequenced.
--- markscheme
- M1 States $\operatorname{Var}(X) = E[\operatorname{Var}(X \mid \Lambda)] + \operatorname{Var}(E[X \mid \Lambda])$.
- A1 Uses $E[X \mid \Lambda] = \operatorname{Var}(X \mid \Lambda) = \Lambda$ to get $\mu + \tau^2$.
- A1 With gamma rates, $\operatorname{Var}(X) = \mu + \mu^2/r$; $X$ is negative binomial (gamma-Poisson).
- B1 Interprets $\mu$ as technical Poisson sampling noise of molecule capture and $\mu^2/r$ as biological variation of the true rate between cells.
- M1 Computes the squared coefficient of variation $\operatorname{Var}(X)/\mu^2 = 1/\mu + 1/r$.
- A1 Argues that deeper sequencing raises $\mu$, so $1/\mu \to 0$, but $1/r$ remains: the CV tends to $1/\sqrt{r}$ from above.
--- model
(a) By the law of total variance, $\operatorname{Var}(X) = E[\operatorname{Var}(X \mid \Lambda)] + \operatorname{Var}(E[X \mid \Lambda]) = E[\Lambda] + \operatorname{Var}(\Lambda) = \mu + \tau^2$, since a Poisson's conditional mean and variance both equal its rate.
(b) With $\tau^2 = \mu^2/r$, $\operatorname{Var}(X) = \mu + \mu^2/r$, and $X$ has the negative binomial (gamma-Poisson) distribution with mean $\mu$ and size $r$.
(c) The term $\mu$ is the Poisson noise of sampling a finite number of molecules from each cell, which would be present even if all cells were identical. The term $\mu^2/r$ is real cell-to-cell variation in expression. The squared CV is $(\mu + \mu^2/r)/\mu^2 = 1/\mu + 1/r$. Sequencing more deeply multiplies $\mu$ (by thinning in reverse), shrinking $1/\mu$, but leaves $1/r$, a property of the biology, unchanged. So the CV decreases towards $1/\sqrt{r}$ and never below it.
--- explanation
This decomposition is the conceptual basis of separating measurement and expression models (Sarkar and Stephens, 2021) and of highly-variable-gene selection, which looks for genes whose variance exceeds the technical expectation.
:::

::: q written d3 id=dist-29 sec=10 marks=5
A data scientist models the number of daily support tickets as Poisson. Over 200 days, the mean is 18 and the variance is 54. (a) Assess the Poisson model. (b) Fit a negative binomial by the method of moments, giving $\mu$, $r$ and the SciPy parameters. (c) Compare $P(\text{at least 30 tickets})$ under both models (you may quote values from software), and explain the practical consequence for staffing.
--- markscheme
- B1 Computes the index of dispersion $54/18 = 3$ and concludes the data are overdispersed, so the Poisson model is inadequate.
- M1 Solves $18 + 18^2/r = 54$ for $r$.
- A1 $r = 324/36 = 9$; SciPy `nbinom(9, 9/27)` i.e. $p = 1/3$.
- B1 Gives tail probabilities: Poisson about 0.0059, negative binomial about 0.072 (more than ten times larger).
- B1 Explains that a Poisson-based plan would expect a 30-ticket day about twice a year, while the fitted model predicts it about once a fortnight, so staffing for the Poisson would be overwhelmed far more often; also notes possible causes (weekday effects, incidents) to investigate.
--- model
(a) The variance is three times the mean, while a Poisson requires them to be equal; with 200 days this is far beyond sampling variation, so the counts are overdispersed and the Poisson model is inadequate. Plausible causes are day-to-day variation in the underlying rate: weekdays versus weekends, product releases, outages.
(b) Set $\mu = 18$ and $18 + 324/r = 54$, so $r = 324/36 = 9$. In SciPy, `stats.nbinom(9, 9/27)`, that is $p = 1/3$; its mean is 18 and variance 54.
(c) `stats.poisson(18).sf(29)` $\approx 0.0059$ and `stats.nbinom(9, 1/3).sf(29)` $\approx 0.072$. Under the Poisson a day with 30 or more tickets happens about twice a year ($365 \times 0.0059 \approx 2.2$); under the fitted model it happens on about 7% of days, roughly once every 14 days. Staffing to the Poisson would leave the team overwhelmed far more often than planned. Better: staff to a quantile of the negative binomial, and model the causes of variation (day of week, incidents) explicitly.
--- explanation
Overdispersion changes tail probabilities far more than it changes the mean, and tails are what planning depends on.
:::
