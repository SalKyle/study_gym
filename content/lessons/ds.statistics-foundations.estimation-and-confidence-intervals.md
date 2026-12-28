---
id: ds.statistics-foundations.estimation-and-confidence-intervals
title: Estimation and confidence intervals
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Distinguish an estimand, an estimator and an estimate, and judge estimators by bias, variance, mean squared error and consistency.
- Prove that the sample variance with divisor $n - 1$ is unbiased, and derive the bias-variance decomposition of mean squared error.
- Find estimators by the method of moments and by maximum likelihood, and use Fisher information to give an approximate standard error.
- Derive confidence intervals by pivoting, and state precisely what "95% confidence" does and does not mean.
- Construct and interpret $z$ and $t$ intervals for a mean, Wald, Wilson and Clopper-Pearson intervals for a proportion, and a chi-squared interval for a variance.
- Choose a sample size for a target margin of error, and explain how width depends on $n$, the spread and the confidence level.
- Build intervals for a difference in means (Welch, pooled and paired), and know which to use.
- Compute bootstrap percentile intervals in Python, and say when the bootstrap can fail.
- Interpret intervals correctly in data science and genomics, distinguishing confidence intervals from prediction intervals and connecting them to hypothesis tests.

# Prerequisites
- Sampling distributions, the standard error $\sigma/\sqrt{n}$, the central limit theorem and the $t$ and chi-squared results for normal samples (the previous lesson).
- The binomial, Poisson and normal distributions and their means and variances.
- Differentiation, including of logarithms, to maximise a function.
- Basic NumPy and SciPy: arrays, `axis=`, `scipy.stats` distributions with `.ppf`.

# Why estimation matters
Every analysis eventually has to say how big something is. What proportion of patients respond to a drug? What is the average expression of a gene in T cells? By how much does a new page layout change the time users stay? A single number in answer, a **point estimate**, is only half an answer. The other half is how precisely the data pin that number down. An estimate of 30% from 40 people and an estimate of 30% from 40,000 people are the same number and completely different pieces of evidence.

A **confidence interval** supplies the missing half. It is a range of plausible values for the unknown quantity, constructed by a method that captures the truth a known proportion of the time. Reporting "30% (95% CI 18% to 45%)" instead of "30%" tells the reader at once that the study was small and the true rate could be well below a fifth or well above two fifths.

The vocabulary matters because it keeps three different things apart:

- the **estimand**, or **parameter**, is the fixed, unknown quantity you want, such as the population mean $\mu$ or proportion $p$;
- an **estimator** is a rule for computing a guess from the data, such as $\bar X$; it is a random variable, with a sampling distribution;
- an **estimate** is the number the rule produces from your particular data, such as $\bar x = 72.4$.

Statistical theory studies estimators, because only a rule can be judged by how it behaves across repeated samples. Your one estimate is a single draw from the estimator's sampling distribution, and the confidence interval is how you report where that draw might sit relative to the truth.

This lesson follows MIT 18.05 (maximum likelihood, confidence intervals for normal data and the bootstrap) and the Data 8 textbook (resampling and confidence intervals), and adds the corrections to textbook formulas that matter in practice: the failure of the simple interval for a proportion, Welch's interval for two groups, and the unit-of-replication problem in genomics.

Pause and predict: a 95% confidence interval for a mean is $(70.4, 74.4)$. Is it correct to say "there is a 95% probability that $\mu$ lies between 70.4 and 74.4"? If not, what is the correct statement?

# Estimators and their properties
Suppose $\hat\theta$ estimates a parameter $\theta$. Three properties describe how good it is.

**Bias.** $\operatorname{bias}(\hat\theta) = E[\hat\theta] - \theta$. An estimator is **unbiased** if its bias is zero for every value of $\theta$. The sample mean is unbiased for $\mu$, and the sample proportion for $p$.

**Variance and standard error.** $\operatorname{Var}(\hat\theta)$ measures how much the estimator scatters from sample to sample; its square root is the **standard error**, $\operatorname{SE}(\hat\theta)$.

**Mean squared error.** $\operatorname{MSE}(\hat\theta) = E[(\hat\theta - \theta)^2]$ combines the two:
$$\operatorname{MSE}(\hat\theta) = \operatorname{Var}(\hat\theta) + \operatorname{bias}(\hat\theta)^2.$$
*Proof.* Write $m = E[\hat\theta]$. Then $\hat\theta - \theta = (\hat\theta - m) + (m - \theta)$, and squaring,
$$E[(\hat\theta - \theta)^2] = E[(\hat\theta - m)^2] + 2(m - \theta)E[\hat\theta - m] + (m - \theta)^2.$$
The middle term is zero because $E[\hat\theta - m] = 0$, leaving $\operatorname{Var}(\hat\theta) + \operatorname{bias}^2$. $\blacksquare$

This is the **bias-variance trade-off** that runs through all of statistics and machine learning. A slightly biased estimator with much less variance can have a smaller MSE than an unbiased one. Shrinkage estimators (ridge regression, the moderated fold changes of DESeq2, empirical Bayes) deliberately accept bias to cut variance.

**Consistency.** $\hat\theta_n$ is **consistent** if $\hat\theta_n \to \theta$ in probability as $n \to \infty$. A sufficient condition is that both the bias and the variance tend to zero, since then the MSE tends to zero and Chebyshev's inequality (applied to $(\hat\theta - \theta)^2$ through Markov's inequality) forces the probability of a large error to zero. The sample mean is consistent by the law of large numbers. Unbiasedness and consistency are different: $X_1$ alone is unbiased for $\mu$ but not consistent, while $\frac{1}{n}\sum(X_i - \bar X)^2$ is biased but consistent.

**Why the sample variance divides by $n - 1$.** Let $X_1, \dots, X_n$ be iid with mean $\mu$ and variance $\sigma^2$. The key identity is
$$\sum_{i=1}^n (X_i - \bar X)^2 = \sum_{i=1}^n (X_i - \mu)^2 - n(\bar X - \mu)^2,$$
obtained by writing $X_i - \bar X = (X_i - \mu) - (\bar X - \mu)$, expanding, and using $\sum(X_i - \mu) = n(\bar X - \mu)$. Taking expectations,
$$E\!\left[\sum (X_i - \bar X)^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n - 1)\sigma^2.$$
So $S^2 = \frac{1}{n-1}\sum(X_i - \bar X)^2$ has $E[S^2] = \sigma^2$, while dividing by $n$ gives expectation $\frac{n-1}{n}\sigma^2$, too small. The intuition: deviations are measured from $\bar X$, which is fitted to the same data and is therefore closer to them than $\mu$ is, so the raw sum of squares is systematically too small, by exactly one $\sigma^2$. Equivalently, one degree of freedom has been used up estimating the mean.

Two subtleties catch strong students. First, $S$ is **not** unbiased for $\sigma$: since the square root is concave, Jensen's inequality gives $E[S] < \sqrt{E[S^2]} = \sigma$. Second, unbiased is not the same as best: for normal data, the divisor $n + 1$ gives the smallest mean squared error of any multiple of $\sum (X_i - \bar X)^2$ (the stretch problem). For $n = 10$ and $\sigma = 1$ the MSEs are $0.222$ (divisor 9), $0.190$ (divisor 10) and $0.182$ (divisor 11).

Pause and predict: an estimator has bias 0.3 and standard error 0.4. What is its root mean squared error?

(Answer: $\sqrt{0.16 + 0.09} = 0.5$.)

# Finding estimators: moments and maximum likelihood
**The method of moments.** Equate population moments, written in terms of the parameters, to the corresponding sample moments, and solve. For a uniform population on $(0, \theta)$, $E[X] = \theta/2$, so setting $\theta/2 = \bar x$ gives $\hat\theta = 2\bar x$. For a negative binomial with mean $\mu$ and variance $\mu + \mu^2/r$, matching the sample mean and variance gives $\hat\mu = \bar x$ and $\hat r = \bar x^2/(s^2 - \bar x)$, the method used in the previous lesson. Moment estimators are quick and usually consistent but not always efficient, and they can produce impossible values (a negative $\hat r$ when $s^2 < \bar x$).

**Maximum likelihood.** The **likelihood** of a parameter value $\theta$ is the probability (or density) of the observed data, viewed as a function of $\theta$:
$$L(\theta) = \prod_{i=1}^n f(x_i; \theta), \qquad \ell(\theta) = \log L(\theta) = \sum_{i=1}^n \log f(x_i; \theta).$$
The **maximum likelihood estimate** (MLE) $\hat\theta$ is the value that makes the observed data most probable. In practice you maximise the log-likelihood, which turns products into sums and has the same maximiser: solve $\ell'(\theta) = 0$ and check it is a maximum.

*Bernoulli.* With $k$ successes in $n$ trials, $\ell(p) = k\log p + (n - k)\log(1 - p)$. Then $\ell'(p) = k/p - (n - k)/(1 - p) = 0$ gives $\hat p = k/n$, and $\ell''(p) = -k/p^2 - (n-k)/(1-p)^2 < 0$ confirms a maximum.

*Poisson.* $\ell(\lambda) = \sum x_i \log\lambda - n\lambda - \sum\log x_i!$, so $\ell'(\lambda) = \sum x_i/\lambda - n = 0$ gives $\hat\lambda = \bar x$.

*Normal.* $\ell(\mu, \sigma^2) = -\frac{n}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum(x_i - \mu)^2$. Setting both partial derivatives to zero gives $\hat\mu = \bar x$ and $\hat\sigma^2 = \frac1n\sum(x_i - \bar x)^2$, the biased divisor-$n$ version. Maximum likelihood estimators are often slightly biased in small samples.

*Exponential with rate $\lambda$.* $\ell(\lambda) = n\log\lambda - \lambda\sum x_i$, giving $\hat\lambda = 1/\bar x$.

**Invariance.** If $\hat\theta$ is the MLE of $\theta$, then $g(\hat\theta)$ is the MLE of $g(\theta)$. The MLE of the mean waiting time $1/\lambda$ is $\bar x$; the MLE of $\sigma$ is $\sqrt{\hat\sigma^2}$; the MLE of the log odds is $\log(\hat p/(1 - \hat p))$.

**Fisher information and the standard error of an MLE.** The curvature of the log-likelihood at its peak measures how sharply the data pin down $\theta$: a sharp peak means only a narrow range of $\theta$ is compatible with the data. The **Fisher information** in one observation is
$$I(\theta) = -E\!\left[\frac{\partial^2}{\partial\theta^2}\log f(X; \theta)\right],$$
and under regularity conditions (the support does not depend on $\theta$, and $\theta$ is not on the boundary) the MLE is consistent and approximately
$$\hat\theta \approx N\!\left(\theta, \frac{1}{nI(\theta)}\right), \qquad \operatorname{SE}(\hat\theta) \approx \frac{1}{\sqrt{nI(\hat\theta)}}.$$
For the Bernoulli, $-\partial^2_p \log f = x/p^2 + (1-x)/(1-p)^2$, with expectation $1/p + 1/(1-p) = 1/(p(1-p))$, so $\operatorname{SE}(\hat p) = \sqrt{\hat p(1 - \hat p)/n}$, the familiar formula. For the Poisson, $I(\lambda) = 1/\lambda$ and $\operatorname{SE}(\hat\lambda) = \sqrt{\hat\lambda/n}$. For the exponential rate, $I(\lambda) = 1/\lambda^2$ and $\operatorname{SE}(\hat\lambda) = \hat\lambda/\sqrt{n}$. The **Cramér-Rao bound** says no unbiased estimator can have variance below $1/(nI(\theta))$, so the MLE is asymptotically as precise as possible. (The proof uses the Cauchy-Schwarz inequality on the score function and is beyond this course.)

The uniform $(0, \theta)$ population breaks the regularity conditions, because its support depends on $\theta$: there the MLE is the sample maximum, and its error is of order $1/n$ rather than $1/\sqrt{n}$, as the stretch problem of the previous lesson showed.

::: viz plot x=0:1 y=0:1.1 | The curve is the relative likelihood $L(p)/L(\hat p)$ for a binomial sample with observed proportion q and n trials; it peaks at 1 when p equals q. The flat line at 0.1465 is the likelihood-ratio cut-off for 95%: the values of p where the curve is above it form an interval. With q = 0.3 and n = 40 (12 successes) that interval is about 0.173 to 0.451. Drag n up to 400 and watch the curve sharpen, which is what higher Fisher information means; drag q towards 0.05 and see the curve become lopsided, which is why symmetric intervals fail near 0.
y = (x/q)^(n*q)*((1-x)/(1-q))^(n*(1-q))
y = 0.1465
param q = 0.3 [0.05, 0.95]
param n = 40 [5, 400]
:::

# What a confidence interval is
**The pivot.** Suppose $X_1, \dots, X_n$ are iid $N(\mu, \sigma^2)$ with $\sigma$ known. Then
$$Z = \frac{\bar X - \mu}{\sigma/\sqrt{n}} \sim N(0, 1),$$
whatever $\mu$ is. A quantity like this, which depends on the data and the unknown parameter but whose distribution is completely known, is called a **pivot**. Pivots are the standard tool for building intervals.

::: viz steps | Step through the derivation of the $z$ interval by pivoting. Notice that the probability statement is about the random endpoints, not about $\mu$.
**Start from the pivot.** $P\!\left(-1.96 \le \dfrac{\bar X - \mu}{\sigma/\sqrt{n}} \le 1.96\right) = 0.95$, because the middle is $N(0, 1)$ and $\Phi(1.96) - \Phi(-1.96) = 0.95$.
--- step
**Multiply through by $\sigma/\sqrt{n} > 0$.** $P\!\left(-1.96\dfrac{\sigma}{\sqrt n} \le \bar X - \mu \le 1.96\dfrac{\sigma}{\sqrt n}\right) = 0.95$.
--- step
**Rearrange to isolate $\mu$.** Subtract $\bar X$ and multiply by $-1$, which reverses both inequalities: $P\!\left(\bar X - 1.96\dfrac{\sigma}{\sqrt n} \le \mu \le \bar X + 1.96\dfrac{\sigma}{\sqrt n}\right) = 0.95$.
--- step
**Read it correctly.** The random quantities are the endpoints $\bar X \pm 1.96\sigma/\sqrt{n}$. The statement says: the random interval covers the fixed $\mu$ with probability 0.95.
--- step
**Plug in the data.** With observed $\bar x$, the realised interval is $\bar x \pm 1.96\,\sigma/\sqrt{n}$. It either contains $\mu$ or it does not; the 95% describes the method, not this particular interval.
:::

**The general shape.** Most intervals in practice have the form
$$\text{estimate} \pm (\text{critical value}) \times (\text{standard error}),$$
where the critical value is a quantile of the pivot's distribution: $z_{0.975} = 1.960$ for 95%, $z_{0.95} = 1.645$ for 90% and $z_{0.995} = 2.576$ for 99%. The product of the critical value and the standard error is the **margin of error**.

**What "95% confidence" means.** The **coverage probability** of an interval procedure is the probability, over repeated samples, that the interval contains the true parameter. A 95% confidence interval is one produced by a procedure with coverage 95%. Imagine many research groups, each sampling independently and computing an interval: about 95% of their intervals contain the true $\mu$, and about 5% miss it. You cannot tell which kind yours is.

::: viz svg | Twenty 95% $t$ intervals, each from a separate simulated sample of 10 observations from $N(10, 2^2)$, with the dot marking each sample mean and the dashed line the true mean 10. Count the intervals that cross the dashed line: in this run 19 do, and one (the thick line) misses entirely above 10. Notice that the intervals have different centres and different widths, because each sample has its own mean and standard deviation. Over 200,000 such samples the coverage was 0.950.
<svg viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="220" y1="10" x2="220" y2="265" stroke-dasharray="4 3"/>
<text x="224" y="20" stroke="none">true mean 10</text>
<line x1="57.1" y1="30.0" x2="355.8" y2="30.0" stroke-width="1.5"/>
<circle cx="206.5" cy="30.0" r="2.2" stroke="none"/>
<line x1="152.3" y1="41.5" x2="251.2" y2="41.5" stroke-width="1.5"/>
<circle cx="201.8" cy="41.5" r="2.2" stroke="none"/>
<line x1="201.3" y1="53.0" x2="344.1" y2="53.0" stroke-width="1.5"/>
<circle cx="272.7" cy="53.0" r="2.2" stroke="none"/>
<line x1="72.1" y1="64.5" x2="286.6" y2="64.5" stroke-width="1.5"/>
<circle cx="179.3" cy="64.5" r="2.2" stroke="none"/>
<line x1="191.3" y1="76.0" x2="318.0" y2="76.0" stroke-width="1.5"/>
<circle cx="254.7" cy="76.0" r="2.2" stroke="none"/>
<line x1="110.5" y1="87.5" x2="280.4" y2="87.5" stroke-width="1.5"/>
<circle cx="195.5" cy="87.5" r="2.2" stroke="none"/>
<line x1="51.1" y1="99.0" x2="256.3" y2="99.0" stroke-width="1.5"/>
<circle cx="153.7" cy="99.0" r="2.2" stroke="none"/>
<line x1="111.6" y1="110.5" x2="297.6" y2="110.5" stroke-width="1.5"/>
<circle cx="204.6" cy="110.5" r="2.2" stroke="none"/>
<line x1="155.3" y1="122.0" x2="341.0" y2="122.0" stroke-width="1.5"/>
<circle cx="248.1" cy="122.0" r="2.2" stroke="none"/>
<line x1="131.2" y1="133.5" x2="286.9" y2="133.5" stroke-width="1.5"/>
<circle cx="209.0" cy="133.5" r="2.2" stroke="none"/>
<line x1="179.0" y1="145.0" x2="335.3" y2="145.0" stroke-width="1.5"/>
<circle cx="257.2" cy="145.0" r="2.2" stroke="none"/>
<line x1="86.5" y1="156.5" x2="334.3" y2="156.5" stroke-width="1.5"/>
<circle cx="210.4" cy="156.5" r="2.2" stroke="none"/>
<line x1="185.5" y1="168.0" x2="354.8" y2="168.0" stroke-width="1.5"/>
<circle cx="270.2" cy="168.0" r="2.2" stroke="none"/>
<line x1="147.7" y1="179.5" x2="303.7" y2="179.5" stroke-width="1.5"/>
<circle cx="225.7" cy="179.5" r="2.2" stroke="none"/>
<line x1="123.3" y1="191.0" x2="318.9" y2="191.0" stroke-width="1.5"/>
<circle cx="221.1" cy="191.0" r="2.2" stroke="none"/>
<line x1="126.5" y1="202.5" x2="224.8" y2="202.5" stroke-width="1.5"/>
<circle cx="175.6" cy="202.5" r="2.2" stroke="none"/>
<line x1="152.5" y1="214.0" x2="332.3" y2="214.0" stroke-width="1.5"/>
<circle cx="242.4" cy="214.0" r="2.2" stroke="none"/>
<line x1="226.0" y1="225.5" x2="375.0" y2="225.5" stroke-width="3.5"/>
<circle cx="300.5" cy="225.5" r="2.2" stroke="none"/>
<text x="381.0" y="229.5" stroke="none">misses</text>
<line x1="205.2" y1="237.0" x2="356.7" y2="237.0" stroke-width="1.5"/>
<circle cx="280.9" cy="237.0" r="2.2" stroke="none"/>
<line x1="135.1" y1="248.5" x2="277.2" y2="248.5" stroke-width="1.5"/>
<circle cx="206.1" cy="248.5" r="2.2" stroke="none"/>
<line x1="40" y1="270" x2="400" y2="270"/>
<line x1="40" y1="270" x2="40" y2="275"/><text x="36" y="288" stroke="none">7</text>
<line x1="100" y1="270" x2="100" y2="275"/><text x="96" y="288" stroke="none">8</text>
<line x1="160" y1="270" x2="160" y2="275"/><text x="156" y="288" stroke="none">9</text>
<line x1="220" y1="270" x2="220" y2="275"/><text x="216" y="288" stroke="none">10</text>
<line x1="280" y1="270" x2="280" y2="275"/><text x="276" y="288" stroke="none">11</text>
<line x1="340" y1="270" x2="340" y2="275"/><text x="336" y="288" stroke="none">12</text>
<line x1="400" y1="270" x2="400" y2="275"/><text x="396" y="288" stroke="none">13</text>
</svg>
:::

**What it does not mean.** Once the data are in, $\mu$ is a fixed number and the interval $(70.4, 74.4)$ is a fixed pair of numbers, so in the frequentist framework "$P(70.4 \le \mu \le 74.4) = 0.95$" is not a meaningful statement: the probability is 0 or 1, and we do not know which. The correct reading is: "this interval was produced by a method that captures the true mean in 95% of samples". Other common misreadings:

- It is not true that 95% of the data lie in the interval. That would be a range for individuals, much wider than an interval for the mean.
- It is not true that a repeat experiment's mean will fall in the interval with probability 0.95. (The actual probability is lower, about 83% for a $z$ interval, because both means vary.)
- It is not a statement about the probability of the parameter, which needs a prior distribution and Bayesian reasoning. A Bayesian **credible interval** does carry that meaning, and in simple problems with flat priors it often has the same endpoints, which is why the misreading feels harmless; but the logic is different, and in other problems the two disagree.

**Exact, approximate and conservative.** A procedure is **exact** if its coverage equals the nominal level, **approximate** if it does so only for large $n$, and **conservative** if its coverage is at least the nominal level. The $z$ interval with known $\sigma$ for normal data is exact; the same interval using the central limit theorem for non-normal data is approximate; the Clopper-Pearson interval for a proportion is conservative.

**Intervals and the confidence level.** Raising the level from 95% to 99% widens the interval by the factor $2.576/1.960 = 1.31$. There is no free lunch: more confidence means less precision for the same data. With $\bar x = 72.4$, $\sigma = 5$ and $n = 25$ (standard error 1), the 95% interval is $(70.44, 74.36)$ and the 99% interval is $(69.82, 74.98)$.

# Intervals for a mean when the spread is unknown
In practice $\sigma$ is unknown and is replaced by the sample standard deviation $s$. That replacement adds uncertainty, and for normal data the exact pivot is
$$T = \frac{\bar X - \mu}{S/\sqrt{n}} \sim t_{n - 1},$$
which has heavier tails than the normal (previous lesson). Pivoting exactly as before gives the **$t$ interval**
$$\bar x \pm t_{n-1,\,0.975}\,\frac{s}{\sqrt{n}}.$$

The critical values show how much the extra uncertainty costs for small samples:

| degrees of freedom | 1 | 2 | 4 | 9 | 19 | 29 | 99 | $\infty$ |
|---|---|---|---|---|---|---|---|---|
| $t_{0.975}$ | 12.706 | 4.303 | 2.776 | 2.262 | 2.093 | 2.045 | 1.984 | 1.960 |

With only two observations (1 degree of freedom) the multiplier is 12.7: two points tell you almost nothing about spread. Using 1.96 with $s$ for small samples gives intervals that are too narrow: with $n = 10$ normal observations the coverage of $\bar x \pm 1.96s/\sqrt{n}$ is only $0.918$, and with $n = 5$ it is $0.878$.

**Robustness.** For non-normal data the $t$ interval is still approximately right when $n$ is moderate and the population is not strongly skewed, because the central limit theorem makes $\bar X$ near normal and $S$ converges to $\sigma$. It is sensitive to strong skewness in small samples and to outliers, which inflate $s$ and drag $\bar x$. Before using it, look at the data: a dot plot or a QQ plot of a small sample is worth more than any rule.

**An interval for a variance.** For normal data, $(n - 1)S^2/\sigma^2 \sim \chi^2_{n-1}$, so pivoting gives the 95% interval
$$\left(\frac{(n-1)s^2}{\chi^2_{n-1,\,0.975}}, \; \frac{(n-1)s^2}{\chi^2_{n-1,\,0.025}}\right).$$
It is not symmetric about $s^2$, because the chi-squared distribution is skewed. Unlike the $t$ interval, it is **not robust**: its coverage depends on the kurtosis of the population and can be badly wrong for heavy-tailed data, even with large $n$. For non-normal data, bootstrap the variance instead.

**Prediction intervals.** A confidence interval is for the **mean**. To predict a **single new observation** $X_{\text{new}}$ from a normal population, note that $X_{\text{new}} - \bar X$ has variance $\sigma^2 + \sigma^2/n$, so
$$\bar x \pm t_{n-1,\,0.975}\; s\sqrt{1 + \frac{1}{n}}.$$
As $n$ grows the confidence interval for $\mu$ shrinks to a point, but the prediction interval shrinks only to $\mu \pm 1.96\sigma$, because individuals keep varying however well you know the mean. Confusing the two is one of the commonest errors in reporting.

Pause and predict: a sample of 8 has standard deviation 0.845. Which is wider, the 95% confidence interval for $\mu$ or the 95% prediction interval for one new value, and by roughly what factor?

(Answer: the prediction interval, by $\sqrt{1 + 1/8}/\sqrt{1/8} = \sqrt{9} = 3$.)

# Intervals for a proportion
For $k$ successes in $n$ independent trials, $\hat p = k/n$ and the textbook **Wald interval** is
$$\hat p \pm 1.96\sqrt{\frac{\hat p(1 - \hat p)}{n}}.$$
It comes from treating $(\hat p - p)/\sqrt{\hat p(1-\hat p)/n}$ as standard normal. It is simple, and it is taught everywhere, but it performs badly unless $n$ is large and $p$ is not near 0 or 1. Two problems combine. The binomial is skewed near the edges, so a symmetric interval is the wrong shape; and the standard error is estimated from $\hat p$ itself, so when $\hat p$ happens to be small the interval is also too narrow. In the extreme, $k = 0$ gives $\hat p = 0$, an estimated standard error of 0, and the absurd interval $(0, 0)$.

::: viz distribution dist=binomial n=20 p=0.05 a=0 b=0 | The number of successes in 20 trials when the true p is 0.05, with $P(X = 0)$ shaded: it reads 0.3585. In each of those samples the Wald interval is $(0, 0)$, which cannot contain 0.05. Overall the Wald interval's coverage here is only 0.639, not 0.95. Raise n to 100 and watch $P(X = 0)$ fall (coverage rises to 0.877, still short); then set p = 0.5 and see the distribution become symmetric, where the Wald interval works (coverage 0.959 at n = 20).
:::

**The Wilson interval** fixes both problems by inverting the test that uses the true standard error. It is the set of $p$ for which
$$\frac{|\hat p - p|}{\sqrt{p(1 - p)/n}} \le z,$$
with $z = 1.96$. Squaring gives a quadratic inequality in $p$, whose roots are
$$\frac{\hat p + \dfrac{z^2}{2n}}{1 + \dfrac{z^2}{n}} \;\pm\; \frac{z}{1 + \dfrac{z^2}{n}}\sqrt{\frac{\hat p(1 - \hat p)}{n} + \frac{z^2}{4n^2}}.$$
The centre is pulled from $\hat p$ towards $\tfrac12$, the interval is asymmetric when $\hat p$ is near an edge, and it never leaves $[0, 1]$. Its coverage stays close to 95% even for small $n$: 0.925 for $n = 20$, $p = 0.05$, against 0.639 for Wald.

**The Agresti-Coull interval** is a simple approximation to Wilson: add two successes and two failures, $\tilde p = (k + 2)/(n + 4)$, and use the Wald formula with $\tilde p$ and $n + 4$. It is easy to compute by hand and much better than Wald.

**The Clopper-Pearson ("exact") interval** inverts the binomial distribution directly: the lower limit is the $p$ for which $P(X \ge k) = 0.025$ and the upper limit the $p$ for which $P(X \le k) = 0.025$. It can be computed with beta quantiles. It is guaranteed to have coverage at least 95% for every $p$, so it is **conservative** and somewhat wider than necessary. Regulators often require it.

**For $12$ responders out of $40$** ($\hat p = 0.3$):

| method | 95% interval |
|---|---|
| Wald | $(0.158, 0.442)$ |
| Wilson | $(0.181, 0.454)$ |
| Agresti-Coull | $(0.181, 0.456)$ |
| Clopper-Pearson | $(0.166, 0.465)$ |

The Wilson interval is shifted towards $\tfrac12$ compared with Wald. For $0$ successes out of $20$: Wald gives $(0, 0)$; Wilson gives $(0, 0.161)$; Clopper-Pearson gives $(0, 0.168)$.

**The rule of three.** When no events are observed in $n$ trials, a quick 95% upper bound for $p$ is $3/n$. It comes from solving $(1 - p)^n = 0.05$: since $\log 0.05 \approx -3$ and $\log(1 - p) \approx -p$, $p \approx 3/n$. For $n = 20$ the rule gives $0.15$ and the exact one-sided bound is $1 - 0.05^{1/20} = 0.139$. If a new treatment causes no serious side effect in 300 patients, the rate could still plausibly be as high as 1%.

# Width, confidence level and sample size
The margin of error of a $z$ interval is $E = z\,\sigma/\sqrt{n}$. Every factor matters:

- **Confidence level.** Higher confidence means a larger $z$ and a wider interval.
- **Spread.** A noisier population (larger $\sigma$) gives proportionally wider intervals. Reducing measurement noise is often cheaper than collecting more data.
- **Sample size.** Width falls like $1/\sqrt{n}$: four times the data halves the width.

**Choosing $n$.** To guarantee a margin of error at most $E$, solve $z\sigma/\sqrt{n} \le E$:
$$n \ge \left(\frac{z\sigma}{E}\right)^2,$$
and round up. For a mean with $\sigma = 10$, a margin of 1 at 95% needs $n \ge (19.6)^2 = 384.1$, so 385. For a proportion, $\sigma^2 = p(1-p) \le \tfrac14$, so the worst case is
$$n \ge \frac{z^2}{4E^2};$$
a margin of 3 percentage points needs $n \ge 1.96^2/(4 \times 0.0009) = 1067.1$, so 1,068. This is why so many opinion polls use about a thousand people. If you have a credible prior guess for $p$ far from $\tfrac12$, you can use $p(1-p)$ instead and need fewer.

These calculations require a guess for $\sigma$, from a pilot study or earlier work. Since the guess can be wrong, sensible plans add a margin, and they recheck the precision once data arrive.

::: viz plot x=1:400 y=0:20 | The curve is the margin of error $z\sigma/\sqrt{n}$ against the sample size n. With z = 1.96 and s = 10 it is 1.96 at n = 100 and 0.98 at n = 400: four times the data for half the margin. Drag z to 2.58 (99%) and see the whole curve rise by about 31%. Drag s down to 5 and notice that halving the noise does as much as quadrupling n.
y = z*s/sqrt(x)
param z = 1.96 [1, 3]
param s = 10 [1, 30]
:::

**Width is not the same as accuracy.** A narrow interval from a biased study is precisely wrong. Confidence intervals describe **sampling** error only. They say nothing about selection bias (who was sampled), measurement bias, confounding, or the analysis choices made after seeing the data. A survey of a million volunteers can produce a tiny interval around a badly wrong number.

# Comparing two groups
Most scientific questions are comparisons: treated versus control, one cell type versus another. The estimand is a difference, such as $\mu_1 - \mu_2$.

**Independent samples, unequal variances (Welch).** With sample sizes $n_1, n_2$, means $\bar x_1, \bar x_2$ and standard deviations $s_1, s_2$, independence of the groups gives
$$\operatorname{SE}(\bar X_1 - \bar X_2) = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}},$$
and the interval is $(\bar x_1 - \bar x_2) \pm t_\nu\,\operatorname{SE}$, where the degrees of freedom come from the **Welch-Satterthwaite** formula
$$\nu = \frac{\left(\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}\right)^2}{\dfrac{(s_1^2/n_1)^2}{n_1 - 1} + \dfrac{(s_2^2/n_2)^2}{n_2 - 1}}.$$
$\nu$ is usually not a whole number and lies between $\min(n_1, n_2) - 1$ and $n_1 + n_2 - 2$.

**Pooled (equal variances).** If the two populations are assumed to have the same variance, combine the sums of squares:
$$s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad \operatorname{SE} = s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}},$$
with $n_1 + n_2 - 2$ degrees of freedom. When variances and sample sizes both differ, the pooled interval can have badly wrong coverage, whereas Welch loses almost nothing when variances are in fact equal. So **Welch is the sensible default**; R's `t.test` uses it by default, while SciPy's `ttest_ind` needs `equal_var=False`.

**Paired samples.** When each observation in one group is matched with one in the other (before and after on the same patient, two treatments on the same donor's cells, left and right eye), analyse the **differences** $d_i = x_i - y_i$ as a single sample:
$$\bar d \pm t_{n-1,\,0.975}\frac{s_d}{\sqrt{n}}.$$
Pairing removes the between-subject variation, often making the interval much narrower. Treating paired data as two independent samples throws that advantage away; treating independent data as paired is simply wrong. Ten paired differences with $\bar d = 0.71$ and $s_d = 0.522$ give $0.71 \pm 2.262 \times 0.522/\sqrt{10}$, the interval $(0.337, 1.083)$.

**Proportions.** For two independent proportions, the simplest interval is $(\hat p_1 - \hat p_2) \pm 1.96\sqrt{\hat p_1(1-\hat p_1)/n_1 + \hat p_2(1 - \hat p_2)/n_2}$, with the same small-sample weaknesses as the one-sample Wald interval; Newcombe's method, which combines two Wilson intervals, is better.

**Overlap is not a test.** If two 95% intervals do not overlap, the difference is significant at well below the 5% level; but they can overlap substantially and the difference can still be significant, because the standard error of a difference is $\sqrt{\operatorname{SE}_1^2 + \operatorname{SE}_2^2}$, smaller than $\operatorname{SE}_1 + \operatorname{SE}_2$. Always compute the interval for the difference itself.

# The bootstrap
For the mean and a proportion we have formulas. For the median, a correlation, a ratio of means, the 90th percentile or the number of clusters found by an algorithm, there is often no usable formula. The **bootstrap** (Efron, 1979) estimates the sampling distribution by simulation, using the data themselves as a stand-in for the population.

**The idea.** The sampling distribution is what you would see if you could draw many samples from the population. You cannot, but the sample's empirical distribution is the best available estimate of the population. So draw many samples **of the same size, with replacement, from the data**, compute the statistic on each, and use the spread of those **bootstrap replicates** as an estimate of the statistic's sampling variability.

**The algorithm.**
1. From the data $x_1, \dots, x_n$, draw $n$ values with replacement to form a resample $x^*_1, \dots, x^*_n$. Some originals appear several times, others not at all (on average a fraction $(1 - 1/n)^n \approx e^{-1} = 0.368$ are left out).
2. Compute the statistic $\hat\theta^*$ on the resample.
3. Repeat $B$ times (typically $B$ is 2,000 to 10,000).
4. **Bootstrap standard error:** the standard deviation of the $B$ replicates.
5. **Percentile interval:** the 2.5th and 97.5th percentiles of the replicates.

Why sampling with replacement? Sampling $n$ values without replacement from $n$ just returns the original data in a different order, so every resample would give the same statistic. Sampling with replacement mimics independent draws from a population whose distribution is the empirical one.

**Variants.** The **basic** (or empirical) bootstrap interval, used by MIT 18.05, reflects the percentiles around the estimate: $(2\hat\theta - q_{0.975}, 2\hat\theta - q_{0.025})$, which is justified by assuming that the distribution of $\hat\theta^* - \hat\theta$ approximates that of $\hat\theta - \theta$. The **BCa** (bias-corrected and accelerated) interval adjusts the percentiles for bias and skewness, has better coverage, and is the default in `scipy.stats.bootstrap`.

**When the bootstrap fails.** It is not magic: it can only reproduce the variability visible in the sample.
- **Small samples.** With $n = 10$, the empirical distribution is a crude stand-in for the population and intervals are too narrow.
- **Statistics that depend on extremes.** For the sample maximum, the bootstrap replicates can never exceed the observed maximum, and the bootstrap distribution is badly wrong.
- **Dependent data.** Resampling individual observations destroys correlation. For time series use block bootstrap; for clustered data (cells within donors) **resample the clusters**, not the individual units. Resampling cells when donors are the true replicates reproduces the pseudoreplication error in bootstrap form.
- **Heavy tails.** For a population with infinite variance, the bootstrap of the mean is inconsistent.

# Intervals in Python
SciPy and statsmodels compute all the standard intervals. Check that you know which method a function uses.

```python
import numpy as np
from scipy import stats

x = np.array([4.1, 5.3, 3.8, 6.2, 5.0, 4.7, 5.9, 4.4])
res = stats.ttest_1samp(x, popmean=0)
print(np.round(res.confidence_interval(confidence_level=0.95), 3))   # t interval for the mean

ci = stats.t.interval(0.95, df=x.size - 1, loc=x.mean(), scale=stats.sem(x))
print(np.round(ci, 3))                                              # the same interval by hand

from statsmodels.stats.proportion import proportion_confint
print(np.round(proportion_confint(12, 40, method="wilson"), 3))
print(np.round(proportion_confint(12, 40, method="beta"), 3))       # Clopper-Pearson
```

The output is `[4.219 5.631]` twice, then `[0.181 0.454]` and `[0.166 0.465]`. Note that `stats.sem` uses `ddof=1` by default, unlike `np.std`. In statsmodels, `method="normal"` is the Wald interval, which is the default, so always pass the method explicitly.

**Coverage can be computed exactly** for a proportion interval, by summing binomial probabilities over the outcomes $k$ whose interval contains the true $p$. This is how the coverage figures in this lesson were obtained.

```python
import numpy as np
from scipy import stats

def wald(k, n, z=1.96):
    p = k / n
    h = z * np.sqrt(p * (1 - p) / n)
    return p - h, p + h

def wilson(k, n, z=1.96):
    p = k / n
    centre = (p + z**2 / (2 * n)) / (1 + z**2 / n)
    half = z / (1 + z**2 / n) * np.sqrt(p * (1 - p) / n + z**2 / (4 * n**2))
    return centre - half, centre + half

def coverage(method, n, p):
    k = np.arange(n + 1)
    lo, hi = method(k, n)
    covers = (lo <= p) & (p <= hi)
    return stats.binom.pmf(k, n, p)[covers].sum()   # exact, no simulation needed

for n, p in [(20, 0.05), (100, 0.05), (20, 0.5)]:
    print(n, p, round(coverage(wald, n, p), 3), round(coverage(wilson, n, p), 3))
```

This prints coverages of 0.639 and 0.925 for $n = 20$, $p = 0.05$; 0.877 and 0.966 for $n = 100$; and 0.959 for both at $p = 0.5$.

**A bootstrap interval for a median**, on simulated right-skewed (lognormal) data whose true median is $e^{1} = 2.718$:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(42)
x = rng.lognormal(mean=1.0, sigma=0.8, size=40)     # simulated skewed data

B = 10_000
idx = rng.integers(0, x.size, size=(B, x.size))     # resample indices with replacement
boot_medians = np.median(x[idx], axis=1)

est = np.median(x)
lo, hi = np.percentile(boot_medians, [2.5, 97.5])
print(round(est, 3), round(lo, 3), round(hi, 3))     # 2.774 2.081 3.809

# The same with SciPy's built-in bootstrap (BCa interval by default)
res = stats.bootstrap((x,), np.median, n_resamples=B, random_state=rng)
print(np.round(res.confidence_interval, 3))         # [2.081 3.809]
```

The sample median is 2.774 and the 95% percentile interval is $(2.081, 3.809)$, which contains the true 2.718. In this run the BCa interval happens to agree to three decimal places; with other data or statistics the two usually differ a little. Drawing all resample indices as one $B \times n$ matrix keeps the code vectorised and fast.

# Interpreting intervals in practice
**Report intervals, not just p-values.** An interval shows both whether an effect could be zero and how large it plausibly is. A drug that lowers blood pressure by 0.5 mmHg (95% CI 0.2 to 0.8) is "significant" and clinically trivial; one that lowers it by 8 mmHg (95% CI $-1$ to 17) is "not significant" and potentially important, with a study simply too small to tell.

**Duality with tests.** A two-sided test of $H_0: \mu = \mu_0$ at the 5% level rejects exactly when $\mu_0$ lies outside the 95% interval built from the same pivot. The interval is the set of null values the data do not reject. So an interval for a difference that excludes 0 corresponds to $p < 0.05$; one that includes 0 to $p \ge 0.05$. The next lesson, on hypothesis testing, develops this.

**Intervals on the log scale.** For ratios and fold changes, build the interval for the logarithm (where the sampling distribution is closer to normal and the delta method applies) and exponentiate the endpoints. The result is asymmetric on the original scale, as it should be: a fold change of 2 with interval $(1.2, 3.3)$ reflects a symmetric interval $\log 2 \pm 0.51$ on the log scale.

**The unit of replication.** In single-cell studies the interval for a difference between conditions must be built from **donors** (or other independent biological replicates), not cells. With three donors per condition, a pseudobulk interval for a log fold change honestly uses a $t$ multiplier with few degrees of freedom and is wide; an interval that treats 6,000 cells as independent is narrow and wrong, with coverage far below 95%. The same principle applies to the bootstrap: resample donors. This is one of the points emphasised in the single-cell best-practice literature (Heumos et al. 2023; Squair et al. 2021).

**Many intervals at once.** If you compute 95% intervals for 20,000 genes, about 1,000 will miss their true value by design. Simultaneous coverage needs wider intervals (for example Bonferroni, using $z_{1 - 0.025/m}$) or a false coverage rate approach, the interval analogue of the false discovery rate covered later in this unit.

**Choosing what to estimate.** Decide the estimand before looking at the data: a mean or a median, a difference or a ratio, per cell or per donor. Changing the estimand after seeing which gives the narrowest interval or the most exciting result invalidates the coverage guarantee.

# How this is assessed
University statistics papers and data science coursework test this topic in six recurring ways.

1. **Properties of estimators.** Show an estimator is unbiased, find its variance and MSE, or compare two estimators. *Method:* compute $E[\hat\theta]$ with linearity; compute $\operatorname{Var}$ using independence; combine with $\operatorname{MSE} = \operatorname{Var} + \operatorname{bias}^2$; compare MSEs as functions of $n$.
2. **Maximum likelihood.** Find an MLE and its approximate standard error. *Method:* write the likelihood, take logs, differentiate, solve, check the second derivative, then compute Fisher information and $1/\sqrt{nI(\hat\theta)}$.
3. **Constructing an interval.** *Method:* identify the parameter and the data type; choose the procedure ($z$ if $\sigma$ known, $t$ if not, Wilson for a proportion, Welch for two independent means, paired $t$ for matched data); write estimate, critical value with its degrees of freedom, standard error; compute; state the interval with units.
4. **Interpretation.** *Method:* refer to the procedure's long-run coverage; do not assign probability to the fixed parameter; mention assumptions (independence, approximate normality); answer the question in context (does the interval include the value of interest?).
5. **Sample size.** *Method:* $n \ge (z\sigma/E)^2$, with $\sigma^2 = \tfrac14$ for a worst-case proportion; round up.
6. **Critique.** Given a reported interval, identify the flaw: Wald with $k = 0$, $z$ instead of $t$ for small $n$, a pooled interval with very unequal variances, cells used as replicates, a confidence interval quoted as a range for individuals.

In coding coursework, expect to implement the bootstrap from scratch and to check coverage by simulation.

# Worked examples
::: example d1 | A $z$ interval with known spread
A machine fills bags whose weights are normal with standard deviation 5 g. A sample of 25 bags has mean weight 72.4 g. (a) Find a 95% confidence interval for the mean fill weight $\mu$. (b) Find a 99% interval. (c) The target is 75 g. What do the intervals suggest?
--- solution
**(a)** $\operatorname{SE} = 5/\sqrt{25} = 1$ g. With $z_{0.975} = 1.960$, the interval is $72.4 \pm 1.960 \times 1 = (70.44, 74.36)$ g.

**(b)** With $z_{0.995} = 2.576$: $72.4 \pm 2.576 = (69.82, 74.98)$ g, wider by the factor $2.576/1.960 = 1.31$.

**(c)** Both intervals lie entirely below 75 g, so the data are inconsistent with a mean of 75 g at both the 5% and the 1% levels: the machine appears to be underfilling. The 99% interval's upper end, 74.98, is only just below 75, so the evidence is strong but not overwhelming at the 1% level.
:::

::: example d2 | A $t$ interval and a prediction interval
Eight measurements of a protein level are 4.1, 5.3, 3.8, 6.2, 5.0, 4.7, 5.9, 4.4. (a) Find a 95% confidence interval for the population mean, stating your assumptions. (b) Explain why using 1.96 instead of the $t$ multiplier would be wrong here. (c) Find a 95% prediction interval for one further measurement.
--- solution
**(a)** $\bar x = 39.4/8 = 4.925$ and $s = 0.8447$, so $\operatorname{SE} = 0.8447/\sqrt{8} = 0.2987$. With 7 degrees of freedom, $t_{7,\,0.975} = 2.365$. The interval is
$$4.925 \pm 2.365 \times 0.2987 = 4.925 \pm 0.706 = (4.219, 5.631).$$
Assumptions: the measurements are independent and approximately normal (with $n = 8$ we rely on normality; a dot plot shows no outliers or strong skew).

**(b)** $\sigma$ is unknown and estimated from only 8 values, so the pivot is $t_7$, not normal. Using 1.96 gives $(4.340, 5.510)$, about 17% too narrow, with true coverage below 95%.

**(c)** $4.925 \pm 2.365 \times 0.8447\sqrt{1 + 1/8} = 4.925 \pm 2.119 = (2.806, 7.044)$. It is three times as wide as the confidence interval, because it must allow for the variability of a single individual as well as the uncertainty in the mean.
:::

::: example d2 | Three intervals for a proportion
In a pilot study, 12 of 40 patients respond to a treatment. (a) Compute the Wald and Wilson 95% intervals. (b) In a second study, 0 of 20 patients have a serious side effect. Compute the Wald interval, the Wilson interval and the rule-of-three bound, and explain which you would report.
--- solution
**(a)** $\hat p = 0.3$, $\operatorname{SE} = \sqrt{0.3 \times 0.7/40} = 0.07246$, so Wald gives $0.3 \pm 0.142 = (0.158, 0.442)$. For Wilson with $z^2 = 3.8415$: $z^2/n = 0.09604$; centre $= (0.3 + 0.04802)/1.09604 = 0.3175$; half-width $= \frac{1.96}{1.09604}\sqrt{0.00525 + 0.000600} = 1.7883 \times 0.07649 = 0.1368$. So Wilson gives $(0.181, 0.454)$, shifted towards $\tfrac12$.

**(b)** $\hat p = 0$ gives a Wald standard error of 0 and the interval $(0, 0)$, which absurdly claims certainty. Wilson: centre $= (0 + 3.8415/40)/(1 + 3.8415/20) = 0.09604/1.19207 = 0.0806$, half-width $= \frac{1.96}{1.19207}\sqrt{0 + 3.8415/1600} = 1.6442 \times 0.04900 = 0.0806$, so $(0, 0.161)$. Rule of three: upper bound $3/20 = 0.15$. Report the Wilson (or Clopper-Pearson, $(0, 0.168)$) interval: with only 20 patients, a side-effect rate as high as about 16% is compatible with seeing none.
:::

::: example d3 | Maximum likelihood for Poisson counts
A gene's UMI counts in 50 cells of one type sum to 35. Assume the counts are independent Poisson($\lambda$). (a) Derive the MLE of $\lambda$. (b) Use Fisher information to find its approximate standard error and an approximate 95% interval. (c) The exact (Garwood) interval, from chi-squared quantiles, is $(0.488, 0.974)$. Explain why it differs from (b), and give one reason the Poisson model itself might be doubted.
--- solution
**(a)** $\ell(\lambda) = \sum x_i\log\lambda - n\lambda - \sum\log x_i!$. Then $\ell'(\lambda) = \sum x_i/\lambda - n = 0$ gives $\hat\lambda = \bar x = 35/50 = 0.7$, and $\ell''(\lambda) = -\sum x_i/\lambda^2 < 0$ confirms a maximum.

**(b)** For one Poisson observation, $-\partial^2_\lambda \log f = x/\lambda^2$, with expectation $\lambda/\lambda^2 = 1/\lambda$, so $I(\lambda) = 1/\lambda$ and $\operatorname{SE}(\hat\lambda) \approx \sqrt{\hat\lambda/n} = \sqrt{0.7/50} = 0.1183$. The interval is $0.7 \pm 1.96 \times 0.1183 = (0.468, 0.932)$.

**(c)** The total of 35 counts is Poisson, which is right-skewed, so the exact interval is asymmetric and shifted upwards: $(0.488, 0.974)$ against the symmetric $(0.468, 0.932)$. With a total of 35, the normal approximation is reasonable but not perfect. The Poisson model assumes every cell has the same rate; real cells differ biologically, which produces overdispersion (variance above the mean). If the sample variance of the 50 counts is well above 0.7, the Poisson standard error is too small and a negative binomial model, or a bootstrap over cells, is needed. And if the cells come from a few donors, the true uncertainty about the population rate is larger still.
:::

::: example d3 | Welch versus pooled intervals
Group A has $n_1 = 12$, $\bar x_1 = 5.4$, $s_1 = 1.1$; group B has $n_2 = 10$, $\bar x_2 = 4.6$, $s_2 = 1.6$. (a) Compute the Welch 95% interval for $\mu_1 - \mu_2$. (b) Compute the pooled interval. (c) Which would you report, and what do both say about the difference?
--- solution
**(a)** $s_1^2/n_1 = 1.21/12 = 0.10083$ and $s_2^2/n_2 = 2.56/10 = 0.256$, so $\operatorname{SE} = \sqrt{0.35683} = 0.5974$. The Welch degrees of freedom are
$$\nu = \frac{0.35683^2}{0.10083^2/11 + 0.256^2/9} = \frac{0.127330}{0.000924 + 0.007282} = 15.52,$$
giving $t_{15.52,\,0.975} = 2.125$. The interval is $0.8 \pm 2.125 \times 0.5974 = 0.8 \pm 1.270 = (-0.470, 2.070)$.

**(b)** $s_p^2 = (11 \times 1.21 + 9 \times 2.56)/20 = 1.8175$, $s_p = 1.348$, $\operatorname{SE} = 1.348\sqrt{1/12 + 1/10} = 0.5772$, $t_{20,\,0.975} = 2.086$. The interval is $0.8 \pm 1.204 = (-0.404, 2.004)$.

**(c)** Report Welch: the standard deviations differ by a factor of about 1.5 and the sample sizes differ, so the equal-variance assumption is doubtful, and Welch's interval is valid either way. Both intervals contain 0, so the data are compatible with no difference; but they also extend to differences of about 2 units, so the study cannot rule out a substantial effect. The honest conclusion is "inconclusive", not "no effect".
:::

::: stretch | The best multiple of the sum of squares
Let $X_1, \dots, X_n$ be iid $N(\mu, \sigma^2)$ with $n \ge 2$, and let $Q = \sum_{i=1}^n (X_i - \bar X)^2$. Consider estimators of $\sigma^2$ of the form $cQ$ for a constant $c > 0$.
(a) Using $Q/\sigma^2 \sim \chi^2_{n-1}$, show that $E[Q] = (n-1)\sigma^2$ and $\operatorname{Var}(Q) = 2(n-1)\sigma^4$.
(b) Show that $\operatorname{MSE}(cQ) = \sigma^4\big[c^2(n^2 - 1) - 2c(n - 1) + 1\big]$.
(c) Find the value of $c$ minimising the MSE, and compare the MSEs for $c = 1/(n-1)$, $1/n$ and $1/(n+1)$ when $n = 10$.
(d) Explain why statisticians nonetheless usually report $S^2 = Q/(n - 1)$.
--- solution
**(a)** A $\chi^2_k$ variable is a sum of $k$ squared independent standard normals, each with mean 1 and variance $E[Z^4] - 1 = 3 - 1 = 2$. So $\chi^2_{n-1}$ has mean $n - 1$ and variance $2(n - 1)$, and scaling by $\sigma^2$ gives the results.

**(b)** $E[cQ] = c(n-1)\sigma^2$, so the bias is $\sigma^2(c(n-1) - 1)$, and $\operatorname{Var}(cQ) = 2c^2(n-1)\sigma^4$. Then
$$\operatorname{MSE} = \sigma^4\big[2c^2(n-1) + (c(n-1) - 1)^2\big] = \sigma^4\big[c^2(2(n-1) + (n-1)^2) - 2c(n-1) + 1\big],$$
and $2(n-1) + (n-1)^2 = (n-1)(n+1) = n^2 - 1$.

**(c)** Differentiating in $c$: $2c(n^2 - 1) - 2(n - 1) = 0$, so $c = \frac{n-1}{n^2-1} = \frac{1}{n+1}$; the second derivative $2(n^2-1) > 0$ confirms a minimum. For $n = 10$ and $\sigma = 1$: $c = 1/9$ gives $\frac{99}{81} - \frac{18}{9} + 1 = 0.2222$; $c = 1/10$ gives $0.99 - 1.8 + 1 = 0.1900$; $c = 1/11$ gives $\frac{99}{121} - \frac{18}{11} + 1 = 0.1818$. The biased divisor $n + 1$ wins, by about 18% over $n - 1$.

**(d)** The gain is modest and specific to normal data (it depends on the kurtosis), while unbiasedness makes $S^2$ combine correctly across studies and gives the exact $t$ and chi-squared pivots used for intervals. MSE is only one criterion; for interval construction what matters is a known sampling distribution, which $S^2$ provides.
:::

# Common mistakes
- **Saying "there is a 95% probability that $\mu$ is in this interval"** in a frequentist analysis. The 95% is the long-run coverage of the method.
- **Using $z$ instead of $t$** when $\sigma$ is estimated from a small sample, which makes intervals too narrow.
- **Using the Wald interval for a proportion** with small $n$ or $\hat p$ near 0 or 1, including the absurd $(0, 0)$ when no events occur.
- **Confusing a confidence interval for the mean with a range for individuals.** Use a prediction interval for a new observation.
- **Pooling variances by default.** Use Welch unless there is a strong reason to assume equal variances.
- **Ignoring pairing**, or comparing two intervals for overlap instead of computing the interval for the difference.
- **Treating cells, or any correlated sub-units, as independent replicates**, in formula intervals or in the bootstrap.
- **Forgetting that intervals cover sampling error only**, not bias from how the data were collected.
- **Rounding a sample size down.**

# Exam technique
- Start by naming the parameter in words and symbols ("$\mu$, the mean fill weight in grams").
- State the procedure and its assumptions before computing ("one-sample $t$ interval; independent observations, approximately normal").
- Show the three ingredients separately: estimate, critical value with degrees of freedom, standard error. Many marks are for the setup, not the arithmetic.
- Keep four significant figures in intermediate steps and round the final interval sensibly, with units.
- In interpretation questions, write one sentence about coverage and one about the context ("the interval lies entirely below the target of 75 g, so ...").
- For MLE questions, always check the second derivative or argue that the stationary point is a maximum.
- For "comment" questions, name the specific flaw and its direction: "too narrow", "coverage below 95%".

# Board notes
- At A level (AQA 7357, Edexcel 9MA0, OCR H240) confidence intervals appear only in Further Statistics options (AQA and OCR include $z$ and $t$ intervals for a mean); the main courses examine estimation implicitly through hypothesis tests.
- MIT 18.05 teaches $z$, $t$ and chi-squared intervals for normal data, intervals for proportions via polling, the duality with tests, and the empirical bootstrap. The Data 8 textbook builds intervals entirely from the bootstrap before introducing formulas, which is a good way to develop intuition.
- Cambridge Part IB Statistics treats estimation more formally: sufficiency, the Rao-Blackwell theorem and the Cramér-Rao bound, as well as pivots and likelihood-ratio intervals.

# Connections
- **Previous lesson:** standard errors, the central limit theorem and the exact normal-sample results are the raw material of every interval here.
- **Next lesson, hypothesis testing and p-values:** a test is an interval turned inside out; the 95% interval is the set of null values not rejected at the 5% level.
- **Multiple testing:** simultaneous intervals and false coverage rates extend the false discovery rate idea.
- **Bayesian inference:** credible intervals answer the question people usually think confidence intervals answer, at the price of a prior.
- **Regression:** intervals for coefficients and predictions use the same estimate-plus-or-minus structure with $t$ multipliers.
- **Single-cell genomics:** pseudobulk differential expression and donor-level bootstraps put the unit of replication right; shrinkage estimators trade bias for variance in fold changes.

# Summary
- An estimator is a rule with a sampling distribution; judge it by bias, variance, MSE $=$ variance $+$ bias$^2$, and consistency.
- $S^2$ with divisor $n - 1$ is unbiased; $S$ is not; the MSE-optimal divisor for normal data is $n + 1$.
- Maximum likelihood maximises the log-likelihood; its standard error is about $1/\sqrt{nI(\hat\theta)}$.
- A confidence interval is produced by a procedure that covers the true parameter with the stated probability over repeated samples. Build it by pivoting: estimate $\pm$ critical value $\times$ standard error.
- Use $t_{n-1}$ when $\sigma$ is estimated; use Wilson or Clopper-Pearson, not Wald, for small-sample proportions; use Welch for two independent groups and a one-sample interval on differences for paired data.
- Width falls like $1/\sqrt{n}$; $n \ge (z\sigma/E)^2$; about 1,068 for a 3-point polling margin.
- The bootstrap approximates a sampling distribution by resampling the data with replacement; resample the independent units.

# Sources
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 10 reading on maximum likelihood estimates, Class 22 "Confidence intervals for normal data" ($z$, $t$ and chi-squared intervals, polling and margin of error, the link to tests), Class 23 on confidence intervals and hypothesis tests, and Class 24 reading on bootstrap confidence intervals.
- A. Adhikari, J. DeNero and D. Wagner, *Computational and Inferential Thinking* (Data 8 textbook), Chapter 13 "Estimation" (the bootstrap, confidence intervals, using confidence intervals) and Chapter 14 "Why the Mean Matters" (choosing a sample size).
- J. Blitzstein and J. Hwang, *Introduction to Probability* (Harvard Stat 110 book), for the bias-variance decomposition and Jensen's inequality.
- L. D. Brown, T. T. Cai and A. DasGupta, "Interval estimation for a binomial proportion", *Statistical Science* 16 (2001), on the poor coverage of the Wald interval and the case for Wilson and Agresti-Coull.
- B. Efron and R. Tibshirani, *An Introduction to the Bootstrap* (Chapman and Hall, 1993), for the percentile and BCa intervals.
- J. W. Squair et al., "Confronting false discoveries in single-cell differential expression", *Nature Communications* 12 (2021), and L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), on donors as the unit of replication.
- SciPy documentation for `scipy.stats.ttest_1samp`, `t`, `sem` and `bootstrap`; statsmodels documentation for `proportion_confint`.
- Every number in this lesson was computed in Python (NumPy 2.5, SciPy 1.18, statsmodels) and every code block was run. All data are simulated or invented for illustration.

# Retrieval
Q: Distinguish an estimand, an estimator and an estimate.
A: The estimand is the fixed unknown parameter; the estimator is the rule (a random variable); the estimate is the number the rule gives on your data.
Q: State the bias-variance decomposition.
A: $\operatorname{MSE}(\hat\theta) = \operatorname{Var}(\hat\theta) + \operatorname{bias}(\hat\theta)^2$.
Q: Why does the sample variance divide by $n - 1$?
A: Because $E[\sum(X_i - \bar X)^2] = (n-1)\sigma^2$: deviations from the fitted mean are too small by one $\sigma^2$, so dividing by $n - 1$ makes $S^2$ unbiased.
Q: Give the approximate standard error of an MLE.
A: $1/\sqrt{nI(\hat\theta)}$, where $I$ is the Fisher information per observation.
Q: What does "95% confidence" mean?
A: The procedure produces intervals that contain the true parameter in 95% of repeated samples.
Q: What is a pivot?
A: A function of the data and the parameter whose distribution is known and does not depend on the parameter.
Q: Why does the Wald interval fail for a proportion near 0?
A: The binomial is skewed and the estimated standard error is too small (zero when $k = 0$), so the symmetric interval undercovers.
Q: State the rule of three.
A: With 0 events in $n$ trials, an approximate 95% upper bound for the rate is $3/n$.
Q: What sample size gives a 3-point margin of error for a proportion at 95%?
A: $n \ge 1.96^2/(4 \times 0.03^2) = 1067.1$, so 1,068.
Q: When should you use a paired interval?
A: When each observation in one group is matched with one in the other; analyse the differences as one sample.
Q: Name two situations where the bootstrap fails.
A: Statistics that depend on extremes (the maximum), dependent or clustered data resampled at the wrong level, very small samples, infinite variance.
Q: How does a prediction interval differ from a confidence interval for $\mu$?
A: It covers a single new observation, so its half-width uses $s\sqrt{1 + 1/n}$ and does not shrink to zero as $n$ grows.

# Questions
::: q mcq d1 id=est-01 sec=1 kind=detail
A study reports "mean expression 3.2". In this sentence, which is the estimate?
- [ ] The population mean expression $\mu$.
- [ ] The rule "average the sample values".
- [x] The number 3.2.
- [ ] The standard error of the mean.
--- explanation
The estimand is $\mu$, the estimator is the averaging rule $\bar X$, and the estimate is the realised value 3.2. The standard error describes the estimator's spread.
:::

::: q numeric d1 id=est-02 sec=2 answer=0.5 tol=0.001
An estimator has bias 0.3 and standard error 0.4. Find its root mean squared error.
--- explanation
$\operatorname{MSE} = 0.4^2 + 0.3^2 = 0.25$, so the root MSE is 0.5.
:::

::: q mcq d2 id=est-03 sec=2 kind=detail
Which statement about the sample standard deviation $S$ (divisor $n - 1$) is correct?
- [ ] $S$ is unbiased for $\sigma$ because $S^2$ is unbiased for $\sigma^2$.
- [x] $S$ underestimates $\sigma$ on average, because the square root is concave (Jensen's inequality).
- [ ] $S$ overestimates $\sigma$ on average.
- [ ] $S$ is unbiased only for normal data.
--- explanation
$E[S] < \sqrt{E[S^2]} = \sigma$ by Jensen's inequality for the concave square root, whatever the population. Unbiasedness does not survive non-linear transformations.
:::

::: q mcq d2 id=est-04 sec=2
Which estimator of $\mu$ is unbiased but not consistent?
- [ ] $\bar X$
- [x] $X_1$, the first observation alone
- [ ] $\bar X + 1/n$
- [ ] The sample median for a symmetric population
--- explanation
$X_1$ has mean $\mu$ but its variance $\sigma^2$ never shrinks, so it does not converge. $\bar X$ is unbiased and consistent; $\bar X + 1/n$ is biased but consistent; the median of a symmetric continuous population is consistent.
:::

::: q numeric d2 id=est-05 sec=3 answer=0.25 tol=0.001
Waiting times are exponential with rate $\lambda$. A sample of 25 has mean 4 minutes. Find the maximum likelihood estimate of $\lambda$ (per minute).
--- explanation
$\ell(\lambda) = n\log\lambda - \lambda\sum x_i$, so $\hat\lambda = 1/\bar x = 1/4 = 0.25$ per minute.
:::

::: q numeric d2 id=est-06 sec=3 answer=0.05 tol=0.001 kind=detail
For the sample in the previous question, use the Fisher information $I(\lambda) = 1/\lambda^2$ to give the approximate standard error of $\hat\lambda$.
--- explanation
$\operatorname{SE} \approx 1/\sqrt{nI(\hat\lambda)} = \hat\lambda/\sqrt{n} = 0.25/5 = 0.05$.
:::

::: q mcq d2 id=est-07 sec=3 kind=detail
What is the maximum likelihood estimator of $\sigma^2$ for a normal sample with unknown mean?
- [ ] $\frac{1}{n-1}\sum (x_i - \bar x)^2$
- [x] $\frac{1}{n}\sum (x_i - \bar x)^2$
- [ ] $\frac{1}{n+1}\sum (x_i - \bar x)^2$
- [ ] $\frac{1}{n}\sum x_i^2$
--- explanation
Setting the partial derivative of the normal log-likelihood in $\sigma^2$ to zero gives the divisor $n$. It is biased in small samples; $n - 1$ gives the unbiased $S^2$; $n + 1$ minimises MSE; $\frac1n\sum x_i^2$ ignores the mean.
:::

::: q mcq d1 id=est-08 sec=4
A 95% confidence interval for $\mu$ is $(70.4, 74.4)$. Which interpretation is correct?
- [ ] There is a 95% probability that $\mu$ is between 70.4 and 74.4.
- [ ] 95% of the observations lie between 70.4 and 74.4.
- [x] The interval was produced by a method that captures the true mean in 95% of repeated samples.
- [ ] If the study were repeated, its sample mean would lie in the interval with probability 0.95.
--- explanation
In the frequentist framework $\mu$ is fixed, so the 95% describes the procedure. The interval is for the mean, not individuals, and a replicate mean falls inside with probability lower than 0.95 (about 0.83), because both means vary.
:::

::: q numeric d1 id=est-09 sec=4 answer=74.36 tol=0.01
Normal data with known $\sigma = 5$ give $\bar x = 72.4$ from $n = 25$. Find the upper end of the 95% $z$ interval.
--- explanation
$72.4 + 1.96 \times 5/5 = 74.36$.
:::

::: q mcq d2 id=est-10 sec=4 kind=detail
By what factor is a 99% $z$ interval wider than a 95% $z$ interval from the same data?
- [ ] 1.04
- [x] 1.31
- [ ] 1.96
- [ ] 2.58
--- explanation
$z_{0.995}/z_{0.975} = 2.576/1.960 = 1.31$. The other options are the 99% to 95% level ratio, and the two critical values themselves.
:::

::: q numeric d2 id=est-11 sec=5 answer=2.776 tol=0.001 kind=detail
Find the $t$ multiplier for a 95% confidence interval for a mean from a sample of 5, to 3 decimal places.
--- explanation
4 degrees of freedom: $t_{4,\,0.975} = 2.776$, about 42% larger than 1.96.
:::

::: q mcq d2 id=est-12 sec=5
Ten normal observations are summarised by $\bar x \pm 1.96\,s/\sqrt{10}$. What is the actual coverage of this interval procedure?
- [ ] Exactly 0.95.
- [x] About 0.918, because the correct multiplier is $t_{9,\,0.975} = 2.262$.
- [ ] About 0.99, because $s$ overestimates $\sigma$.
- [ ] It depends on $\mu$.
--- explanation
$P(|T_9| \le 1.96) = 0.918$. Estimating $\sigma$ adds variability that the $z$ multiplier ignores. Coverage does not depend on $\mu$ because $T$ is a pivot.
:::

::: q numeric d2 id=est-13 sec=5 answer=7.044 tol=0.005
Eight observations have $\bar x = 4.925$ and $s = 0.8447$. Find the upper end of the 95% prediction interval for one new observation, to 3 decimal places.
--- explanation
$4.925 + 2.3646 \times 0.8447 \times \sqrt{1.125} = 4.925 + 2.119 = 7.044$.
:::

::: q mcq d2 id=est-14 sec=5 kind=detail
Which interval for normal-theory data is least robust to heavy tails in the population?
- [ ] The $t$ interval for a mean with $n = 50$.
- [ ] The Welch interval for a difference of means with 40 per group.
- [x] The chi-squared interval for a variance.
- [ ] The paired $t$ interval with 30 pairs.
--- explanation
The chi-squared interval relies on $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$, which depends on the population's kurtosis and does not improve with $n$. Intervals for means are protected by the central limit theorem.
:::

::: q numeric d2 id=est-15 sec=6 answer=0.181 tol=0.002
Compute the lower end of the 95% Wilson interval for 12 successes in 40 trials, to 3 decimal places.
--- explanation
Centre $0.3175$, half-width $0.1368$, so the lower end is $0.181$ (Wald would give $0.158$).
:::

::: q numeric d2 id=est-16 sec=6 answer=0.15 tol=0.001 kind=detail
No adverse events occur in 20 patients. What upper 95% bound for the event rate does the rule of three give?
--- explanation
$3/n = 3/20 = 0.15$. The exact one-sided bound is $1 - 0.05^{1/20} = 0.139$.
:::

::: q mcq d2 id=est-17 sec=6
For $n = 20$ and true $p = 0.05$, the Wald 95% interval has coverage 0.639. What is the main cause?
- [ ] The Wald interval is too wide.
- [x] With probability 0.358 no successes occur, giving the interval $(0, 0)$, and small $\hat p$ values give too-small standard errors.
- [ ] The binomial distribution is symmetric at $p = 0.05$.
- [ ] Coverage is low only because 20 is an even number.
--- explanation
$P(X = 0) = 0.95^{20} = 0.358$, and every such sample's Wald interval misses. The skewness at $p = 0.05$ and the plug-in standard error make the interval too narrow, not too wide.
:::

::: q mcq d1 id=est-18 sec=6 kind=detail
Which interval for a binomial proportion is guaranteed to have coverage at least the nominal level for every $p$?
- [ ] Wald
- [ ] Wilson
- [ ] Agresti-Coull
- [x] Clopper-Pearson
--- explanation
Clopper-Pearson inverts the exact binomial tails, so it is conservative. Wilson and Agresti-Coull have coverage close to, but sometimes slightly below, 95%; Wald can be far below.
:::

::: q numeric d1 id=est-19 sec=7 answer=1068 tol=0
What sample size guarantees a 95% margin of error of at most 0.03 for a proportion, with no prior information about $p$?
--- explanation
$n \ge 1.96^2/(4 \times 0.03^2) = 1067.07$; round up to 1,068.
:::

::: q numeric d1 id=est-20 sec=7 answer=385 tol=0
A measurement has standard deviation 10. How many observations are needed for a 95% margin of error of at most 1?
--- explanation
$n \ge (1.96 \times 10/1)^2 = 384.15$; round up to 385.
:::

::: q mcq d2 id=est-21 sec=7
A survey of 2 million self-selected website visitors gives a 95% interval of $(41.9\%, 42.1\%)$ for support of a policy. What is the main concern?
- [ ] The interval is too wide for such a large sample.
- [ ] The $z$ multiplier should be replaced by $t$.
- [x] The interval reflects only sampling error; self-selection can bias the estimate far more than the interval's width.
- [ ] Large samples make confidence intervals invalid.
--- explanation
Confidence intervals quantify random sampling error under the assumed sampling scheme. A biased sample produces a precise estimate of the wrong quantity. With $n$ in the millions, $t$ and $z$ coincide.
:::

::: q numeric d3 id=est-22 sec=8 answer=15.52 tol=0.02 kind=detail
Group A: $n = 12$, $s = 1.1$; group B: $n = 10$, $s = 1.6$. Compute the Welch-Satterthwaite degrees of freedom to 2 decimal places.
--- explanation
$\nu = (0.10083 + 0.256)^2/(0.10083^2/11 + 0.256^2/9) = 0.12733/0.008206 = 15.52$.
:::

::: q mcq d2 id=est-23 sec=8
Ten patients have blood pressure measured before and after a drug. Which interval is appropriate for the mean change?
- [ ] A Welch two-sample interval comparing before and after.
- [ ] A pooled two-sample interval.
- [x] A one-sample $t$ interval on the ten differences.
- [ ] A Wilson interval.
--- explanation
The measurements are paired by patient, so analyse the differences. Two-sample intervals ignore the pairing and include between-patient variation, making the interval much wider than necessary. Wilson is for proportions.
:::

::: q mcq d3 id=est-24 sec=8
Two groups' 95% intervals for their means are $(4.0, 6.0)$ and $(5.6, 7.6)$, from independent samples with equal standard errors. What can you conclude?
- [ ] The difference is not significant because the intervals overlap.
- [x] Nothing directly from overlap; the interval for the difference uses $\sqrt{\operatorname{SE}_1^2 + \operatorname{SE}_2^2}$, which here gives $1.6 \pm 1.41$, excluding 0.
- [ ] The difference is significant at the 0.1% level.
- [ ] The groups must have equal means.
--- explanation
Each standard error is $1.0/1.96 = 0.510$, so the difference $1.6$ has standard error $0.722$ and 95% half-width $1.414$ (with $z$), giving about $(0.19, 3.01)$, which excludes 0. Overlap of individual intervals is a poor guide.
:::

::: q mcq d2 id=est-25 sec=9 kind=detail
Why does the bootstrap resample with replacement?
- [ ] To make the resample larger than the data.
- [x] Because resampling $n$ from $n$ without replacement just permutes the data, so every resample gives the same statistic.
- [ ] To remove outliers.
- [ ] Because sampling without replacement is biased for the mean.
--- explanation
Sampling with replacement mimics independent draws from the empirical distribution. Without replacement, every resample is the original data reordered.
:::

::: q mcq d3 id=est-26 sec=9
Single-cell data come from 4 donors with 1,500 cells each. To bootstrap an interval for a mean expression across donors, what should be resampled?
- [ ] Individual cells, 6,000 at a time.
- [x] Donors, with all of each sampled donor's cells.
- [ ] Genes.
- [ ] Nothing: the bootstrap cannot be used with 6,000 cells.
--- explanation
Resample the independent units. Resampling cells treats correlated cells as independent and gives intervals that are far too narrow. With only 4 donors the honest interval is wide; that reflects the real information.
:::

::: q mcq d2 id=est-27 sec=10 kind=detail
Which statsmodels call gives the Wilson interval for 12 successes in 40?
- [ ] `proportion_confint(12, 40)`
- [x] `proportion_confint(12, 40, method="wilson")`
- [ ] `proportion_confint(12, 40, method="beta")`
- [ ] `proportion_confint(0.3, 40, method="wilson")`
--- explanation
The default method is `"normal"`, the Wald interval. `"beta"` is Clopper-Pearson. The function takes the count of successes, not the proportion.
:::

::: q mcq d2 id=est-28 sec=11
A 95% interval for a mean difference between conditions is $(-1, 17)$ mmHg. Which conclusion is best?
- [ ] The drug has no effect.
- [x] The data are compatible with no effect and with a large effect; the study is inconclusive.
- [ ] The effect is 8 mmHg with 95% probability.
- [ ] The drug's effect is significant at the 5% level.
--- explanation
The interval includes 0, so a test at 5% would not reject, but it also includes effects of up to 17 mmHg. Absence of evidence is not evidence of absence.
:::

::: q mcq d2 id=est-29 sec=12 kind=detail
A question asks for an interval for the mean difference in reaction time between two independent groups of 15 and 9 people with clearly different spreads. Which procedure should you name?
- [ ] Paired $t$ interval.
- [ ] Pooled two-sample $t$ interval with 22 degrees of freedom.
- [x] Welch two-sample $t$ interval with Welch-Satterthwaite degrees of freedom.
- [ ] Wilson interval.
--- explanation
The groups are independent (not paired) and the spreads differ, so pooling is inappropriate; Welch handles unequal variances.
:::

::: q written d2 id=est-30 sec=2 marks=5
Let $X_1, \dots, X_n$ be iid with mean $\mu$ and variance $\sigma^2$. (a) Prove that $\operatorname{MSE}(\hat\theta) = \operatorname{Var}(\hat\theta) + \operatorname{bias}(\hat\theta)^2$. (b) Prove that $S^2 = \frac{1}{n-1}\sum(X_i - \bar X)^2$ is unbiased for $\sigma^2$.
--- markscheme
- M1 Writes $\hat\theta - \theta = (\hat\theta - E\hat\theta) + (E\hat\theta - \theta)$ and expands the square.
- A1 Shows the cross term has zero expectation and concludes.
- M1 Establishes $\sum(X_i - \bar X)^2 = \sum(X_i - \mu)^2 - n(\bar X - \mu)^2$.
- M1 Takes expectations using $E[(X_i - \mu)^2] = \sigma^2$ and $E[(\bar X - \mu)^2] = \sigma^2/n$.
- A1 Obtains $(n-1)\sigma^2$ and hence $E[S^2] = \sigma^2$.
--- model
(a) With $m = E[\hat\theta]$, $E[(\hat\theta - \theta)^2] = E[(\hat\theta - m)^2] + 2(m - \theta)E[\hat\theta - m] + (m - \theta)^2 = \operatorname{Var}(\hat\theta) + 0 + \operatorname{bias}^2$.
(b) $\sum(X_i - \bar X)^2 = \sum[(X_i - \mu) - (\bar X - \mu)]^2 = \sum(X_i - \mu)^2 - 2(\bar X - \mu)\sum(X_i - \mu) + n(\bar X - \mu)^2 = \sum(X_i - \mu)^2 - n(\bar X - \mu)^2$, since $\sum(X_i - \mu) = n(\bar X - \mu)$. Taking expectations: $n\sigma^2 - n\cdot\sigma^2/n = (n-1)\sigma^2$. Dividing by $n - 1$ gives $E[S^2] = \sigma^2$.
--- explanation
The variance of $\bar X$, $\sigma^2/n$, uses independence; say so.
:::

::: q written d3 id=est-31 sec=3 marks=6
A gene's counts in $n$ cells are modelled as iid Poisson($\lambda$). (a) Derive the maximum likelihood estimator of $\lambda$ and verify it is a maximum. (b) Find the Fisher information $I(\lambda)$ and hence an approximate 95% confidence interval for $\lambda$. (c) For counts summing to 35 over 50 cells, compute the interval. (d) State one way the Poisson assumption could fail in single-cell data and its effect on the interval.
--- markscheme
- M1 Writes the log-likelihood $\sum x_i\log\lambda - n\lambda - \sum\log x_i!$.
- A1 Differentiates to get $\hat\lambda = \bar x$, with negative second derivative.
- M1 Computes $I(\lambda) = E[X/\lambda^2] = 1/\lambda$.
- A1 Interval $\hat\lambda \pm 1.96\sqrt{\hat\lambda/n}$.
- A1 Numerical interval $0.7 \pm 0.232 = (0.468, 0.932)$.
- B1 Overdispersion (cell-to-cell variation in rate) or correlated cells within donors makes the true standard error larger, so the interval is too narrow.
--- model
(a) $\ell'(\lambda) = \sum x_i/\lambda - n = 0$ gives $\hat\lambda = \bar x$; $\ell''(\lambda) = -\sum x_i/\lambda^2 < 0$.
(b) $-\partial^2_\lambda\log f(x;\lambda) = x/\lambda^2$, with expectation $1/\lambda$. So $\operatorname{SE} \approx \sqrt{\hat\lambda/n}$ and the interval is $\bar x \pm 1.96\sqrt{\bar x/n}$.
(c) $\bar x = 0.7$, $\operatorname{SE} = \sqrt{0.014} = 0.1183$, interval $(0.468, 0.932)$.
(d) Cells vary biologically in their expression rate, so counts are overdispersed (variance above the mean); the Poisson standard error is then too small, and the interval undercovers. A negative binomial model or a donor-level bootstrap gives an honest interval.
--- explanation
Comparing the sample variance with the sample mean is the quickest check of the Poisson assumption.
:::

::: q written d2 id=est-32 sec=8 marks=5
Ten paired differences (after minus before) have mean 0.71 and standard deviation 0.522. (a) Find a 95% confidence interval for the mean change. (b) Interpret it. (c) Explain why analysing the data as two independent samples would be a mistake.
--- markscheme
- M1 Uses the one-sample $t$ interval on differences with 9 degrees of freedom.
- A1 $t_{9,\,0.975} = 2.262$, $\operatorname{SE} = 0.522/\sqrt{10} = 0.165$, interval $(0.337, 1.083)$.
- B1 Interprets: the method captures the true mean change 95% of the time; the interval excludes 0, so the data indicate an increase, of plausibly 0.34 to 1.08 units.
- B1 Two-sample analysis ignores the pairing.
- B1 It therefore includes between-subject variation in the standard error, giving a wider interval and less power (and the two samples are not independent, violating the assumption).
--- model
(a) $0.71 \pm 2.262 \times 0.522/\sqrt{10} = 0.71 \pm 0.373 = (0.337, 1.083)$.
(b) This interval comes from a procedure with 95% coverage. It lies entirely above 0, so the data indicate a genuine mean increase, plausibly between about 0.34 and 1.08 units.
(c) The before and after values on each subject are correlated, so the two samples are not independent. A two-sample interval would count between-subject variation, which pairing cancels, and would be wider and invalid.
--- explanation
Pairing is a design choice that removes nuisance variation; the analysis must respect it.
:::
