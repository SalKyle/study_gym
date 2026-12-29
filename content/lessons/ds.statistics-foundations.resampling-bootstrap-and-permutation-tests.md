---
id: ds.statistics-foundations.resampling-bootstrap-and-permutation-tests
title: "Resampling: bootstrap and permutation tests"
version: 1
updated: 2026-12-29
minutes: 115
---
# Objectives
- State the plug-in principle and explain why the empirical distribution can stand in for the population, and which two errors every bootstrap answer carries.
- Compute bootstrap standard errors and bias estimates, and prove that the bootstrap standard error of a mean is $\hat\sigma/\sqrt n$ with the divisor-$n$ variance.
- Construct percentile, basic, studentised and BCa bootstrap intervals, explain the assumption behind each, and compare their coverage by simulation.
- Use the parametric bootstrap, and choose a scale (such as the log scale) on which the bootstrap pivot is nearly exact.
- Recognise when the bootstrap fails (extremes, tiny samples, dependence, heavy tails) and resample at the right level for clustered data.
- Explain the logic of a permutation test, the exchangeability condition, and exactly which null hypothesis is tested.
- Compute exact permutation p-values by enumeration and Monte Carlo p-values with the $(k + 1)/(B + 1)$ correction, and quantify Monte Carlo error.
- Adapt permutation tests to paired data (sign flips), correlation, and stratified designs, and apply them correctly to donor-level single-cell comparisons and gene-set tests.

# Prerequisites
- Sampling distributions, standard errors and the central limit theorem.
- Confidence intervals, including the brief introduction to the bootstrap in the lesson on estimation and confidence intervals.
- Hypothesis tests and p-values, the $t$-test and Welch's test.
- Python with NumPy and SciPy (`scipy.stats.bootstrap` and `scipy.stats.permutation_test`).

# Why resampling matters
Classical statistics gives formulas for a handful of statistics under a handful of models: the standard error of a mean, the $t$-test for normal data, the interval for a binomial proportion. Real data science asks about everything else. What is the uncertainty in a median library size, in the coefficient of variation of a gene, in the number of clusters Leiden finds, in a ratio of two means, in the area under a ROC curve? Is the difference between two groups of donors real when the data are skewed and there are only three donors per group?

**Resampling** answers these questions by computation instead of algebra. The two main tools are opposites in purpose:

- The **bootstrap** (Efron, 1979) estimates the *sampling variability* of a statistic, by resampling the data with replacement to imitate drawing new samples from the population. It produces standard errors, bias estimates and confidence intervals.
- The **permutation test** (Fisher, 1935, and Pitman, 1937) tests a *null hypothesis of no difference*, by shuffling group labels to see what the statistic looks like when the labels carry no information. It produces p-values that are exact under a stated condition, whatever the distribution of the data.

Both replace a distributional assumption ("the data are normal", "$n$ is large enough for the central limit theorem") with a weaker one ("the sample represents the population", "the labels are exchangeable under the null"). Both are general: any statistic you can compute, you can bootstrap or permute. And both have precise failure modes, which this lesson sets out, because a resampling method used at the wrong level gives confidently wrong answers. In single-cell genomics the commonest error in published work is exactly that: resampling or permuting **cells** when the independent units are **donors**.

Where this is examined: MIT 18.05 (Class 24 on bootstrap confidence intervals, and the permutation and significance testing classes), the Data 8 textbook (Chapter 12 on A/B testing by permutation, Chapter 13 on the bootstrap), and every applied statistics or machine learning module that asks you to compare models or quantify uncertainty without a formula. Questions ask you to describe the algorithm, compute a small case by hand, interpret code output, choose between interval types, or criticise a resampling design.

Pause and predict: you have 40 cells and resample 40 of them with replacement. Roughly what fraction of the original cells will be missing from the resample? (Answer in the next section.)

# The plug-in principle and the empirical distribution
Every statistic $\hat\theta$ is a function of a sample drawn from an unknown distribution $F$. Its sampling distribution, the thing we need for standard errors and intervals, depends on $F$. We cannot sample from $F$ again. The bootstrap's move is to replace $F$ by the best estimate of it the data provide.

**The empirical distribution.** Given data $x_1, \dots, x_n$, the **empirical distribution** $\hat F$ puts probability $1/n$ on each observed value. Its cumulative distribution function is

$$\hat F(t) = \frac{1}{n}\sum_{i=1}^n \mathbf{1}(x_i \le t),$$

the proportion of observations at or below $t$. By the law of large numbers $\hat F(t) \to F(t)$ for each $t$, and the Glivenko-Cantelli theorem strengthens this to uniform convergence: $\sup_t|\hat F(t) - F(t)| \to 0$. With a large sample, $\hat F$ looks like $F$ everywhere.

**The plug-in principle.** To estimate any feature of $F$, compute the same feature of $\hat F$. The mean of $\hat F$ is $\bar x$; the median of $\hat F$ is the sample median; the variance of $\hat F$ is $\hat\sigma^2 = \frac{1}{n}\sum(x_i - \bar x)^2$, with divisor $n$, not $n - 1$. The bootstrap applies the plug-in principle to the sampling distribution itself:

> The sampling distribution of $\hat\theta$ under $F$ is estimated by the sampling distribution of $\hat\theta^*$ under $\hat F$.

Drawing a sample of size $n$ from $\hat F$ means choosing $n$ values from the data, independently and uniformly, **with replacement**. That is a **bootstrap resample** $x_1^*, \dots, x_n^*$, and the statistic computed on it is a **bootstrap replicate** $\hat\theta^*$. MIT 18.05 uses the star notation throughout, and so will we.

**Why with replacement, and why the same size?** Without replacement, $n$ draws from $n$ values reproduce the data in a new order, so every replicate equals $\hat\theta$ and there is no variability to measure. With replacement, each draw is an independent draw from $\hat F$, exactly as each original observation was an independent draw from $F$. The resample has size $n$ because the variability of a statistic depends on the sample size: a resample of size $2n$ would imitate a sample twice as large and understate the uncertainty.

**What a resample looks like.** Each original observation appears in a resample a number of times that is Binomial($n$, $1/n$): there are $n$ draws, each picking that observation with probability $1/n$. The probability that a given observation is left out is

$$\left(1 - \frac{1}{n}\right)^n \to e^{-1} = 0.368 \quad (n \to \infty).$$

For $n = 10$ it is 0.349; for $n = 40$ it is 0.363. So a resample typically contains about 63% of the distinct original values, some of them two or three times. (This is also why "out-of-bag" error in random forests uses about a third of the data.)

::: viz distribution dist=binomial n=20 p=0.05 a=0 b=0 | The number of times one particular observation appears in a bootstrap resample of size n = 20 is Binomial(20, 1/20). The shaded bar is $P(0)$: it reads 0.3585, so about 36% of the original observations are missing from any one resample. Set n = 40 and p = 0.025 (always keep p = 1/n): $P(0)$ becomes 0.3632, creeping towards $e^{-1} = 0.3679$. Now shade from 2 to 40 to see how often an observation appears at least twice.
:::

**Two errors, not one.** A bootstrap answer differs from the truth for two reasons, and it matters which is which.

1. **Statistical error**: $\hat F$ is not $F$. This is reduced only by collecting more data. With $n = 10$, the bootstrap cannot know about values the sample never produced.
2. **Monte Carlo error**: we approximate the exact bootstrap distribution (over all $n^n$ possible ordered resamples) by $B$ random ones. This is reduced by increasing $B$, which costs only computer time.

For standard errors, $B$ of a few hundred to 1,000 is usually enough; for 95% interval endpoints, which depend on tail quantiles, use $B$ of 2,000 to 10,000. Increasing $B$ beyond that does not fix a small $n$.

Pause and predict: how many *distinct* resamples (ignoring order) are possible for $n = 3$? (Count the multisets of size 3 from 3 items: $\binom{2n - 1}{n} = \binom{5}{3} = 10$. Worked example 1 lists them.)

# The bootstrap for standard errors and bias
**The algorithm.**

1. Draw $B$ resamples of size $n$ with replacement.
2. Compute the replicate $\hat\theta^*_b$ on each, $b = 1, \dots, B$.
3. The **bootstrap standard error** is the standard deviation of the replicates:
$$\widehat{\operatorname{se}}_{\text{boot}} = \sqrt{\frac{1}{B - 1}\sum_{b=1}^B(\hat\theta^*_b - \bar\theta^*)^2}, \qquad \bar\theta^* = \frac{1}{B}\sum_b \hat\theta^*_b.$$
4. The **bootstrap bias estimate** is $\widehat{\text{bias}} = \bar\theta^* - \hat\theta$. It estimates $E[\hat\theta] - \theta$ by the plug-in principle: under $\hat F$, the "true" value is $\hat\theta$ and the average estimate is $\bar\theta^*$.

**A check where the answer is known: the mean.** For $\hat\theta = \bar x$, the exact bootstrap standard error (as $B \to \infty$) can be found by algebra. Under $\hat F$, each $x_i^*$ has mean $\bar x$ and variance $\hat\sigma^2 = \frac1n\sum(x_i - \bar x)^2$, the variance of the empirical distribution. The $x_i^*$ are independent, so

$$\operatorname{Var}^*(\bar x^*) = \frac{\hat\sigma^2}{n}, \qquad \operatorname{se}_{\text{boot}}(\bar x) = \frac{\hat\sigma}{\sqrt n} = \sqrt{\frac{n - 1}{n}}\cdot\frac{s}{\sqrt n}.$$

So the bootstrap reproduces the textbook formula, except that it uses the divisor-$n$ variance and is therefore smaller by a factor $\sqrt{(n-1)/n}$. For $n = 3$ the factor is 0.816; for $n = 40$ it is 0.987. This small downward bias for tiny samples is one reason bootstrap intervals are too narrow when $n$ is small. It also shows that the bootstrap, at heart, is the plug-in principle applied to the formula you would have used if you had one.

**Bias and bias correction.** If $\widehat{\text{bias}}$ is large compared with the standard error, the estimator is noticeably biased, and a **bias-corrected estimate** is

$$\hat\theta_{\text{bc}} = \hat\theta - \widehat{\text{bias}} = 2\hat\theta - \bar\theta^*.$$

Use bias correction cautiously: it removes bias but adds variance, and Efron and Tibshirani advise it only when the estimated bias is more than about a quarter of the standard error. A ratio of means, a correlation, and the coefficient of variation all have small-sample bias that the bootstrap detects.

**An example with no simple formula.** The coefficient of variation (CV), the standard deviation divided by the mean, is a common summary of how variable library sizes or a gene's expression are. Its standard error has no exact formula for skewed data. Here is the bootstrap for 40 simulated library sizes from a lognormal distribution whose true CV is 0.658.

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(42)
x = rng.lognormal(mean=8, sigma=0.6, size=40)      # simulated library sizes (UMIs per cell)

def cv(v, axis=-1):                                 # coefficient of variation, sd / mean
    return np.std(v, axis=axis, ddof=1) / np.mean(v, axis=axis)

theta_hat = cv(x)
B = 10_000
idx = rng.integers(0, len(x), size=(B, len(x)))    # B resamples of indices, with replacement
reps = cv(x[idx], axis=1)                           # bootstrap replicates

se = reps.std(ddof=1)
bias = reps.mean() - theta_hat
q_lo, q_hi = np.quantile(reps, [0.025, 0.975])
print(f"CV {theta_hat:.3f}, bootstrap SE {se:.3f}, bias estimate {bias:.3f}")
print(f"percentile ({q_lo:.3f}, {q_hi:.3f})")
print(f"basic      ({2*theta_hat - q_hi:.3f}, {2*theta_hat - q_lo:.3f})")

res = stats.bootstrap((x,), cv, n_resamples=10_000, method="BCa", rng=rng)
print(f"BCa        ({res.confidence_interval.low:.3f}, {res.confidence_interval.high:.3f})")
print(f"true CV of this lognormal: {np.sqrt(np.exp(0.6**2) - 1):.3f}")
```

Output:

```text
CV 0.528, bootstrap SE 0.084, bias estimate -0.020
percentile (0.366, 0.665)
basic      (0.392, 0.691)
BCa        (0.399, 0.740)
true CV of this lognormal: 0.658
```

Two programming points. Drawing an index matrix with `rng.integers` and applying the statistic along `axis=1` computes all 10,000 replicates in one vectorised step, which is far faster than a Python loop. And `scipy.stats.bootstrap` takes a tuple of samples (here one) and a statistic that accepts an `axis` argument; recent SciPy versions take the random generator as `rng`.

The sample CV (0.528) happens to be well below the truth (0.658): the sample missed some of the long right tail. The negative bias estimate says the CV tends to be underestimated, which is correct for skewed data. The intervals differ, and that is the subject of the next section.

**The jackknife, briefly.** An older resampling method, the **jackknife** (Quenouille, Tukey), recomputes the statistic $n$ times, each time leaving out one observation. Its replicates $\hat\theta_{(i)}$ give a standard error $\sqrt{\frac{n-1}{n}\sum(\hat\theta_{(i)} - \bar\theta_{(\cdot)})^2}$ and a bias estimate $(n - 1)(\bar\theta_{(\cdot)} - \hat\theta)$. It is deterministic and cheap, works well for smooth statistics like means and ratios, and fails for non-smooth ones like the median. Its main modern use is inside the BCa interval, to estimate the acceleration constant.

# Bootstrap confidence intervals: percentile, basic, studentised and BCa
There are several bootstrap intervals because there are several ways to turn the replicates into a statement about $\theta$, each resting on a different approximation. Know four.

**1. Percentile interval.** Take the 2.5% and 97.5% quantiles of the replicates, $(q^*_{0.025}, q^*_{0.975})$. This is the simplest, used by Data 8. Its logic: the replicates scatter around $\hat\theta$ as estimates scatter around $\theta$, so their range is a plausible range for $\theta$. It respects transformations (the percentile interval for $\log\theta$ is the log of the interval for $\theta$) and never goes outside the possible range of the statistic. But it assumes the bootstrap distribution is centred correctly, and it is not when the estimator is biased or its spread depends on $\theta$.

**2. Basic (empirical, or reverse percentile) interval.** MIT 18.05 calls this the empirical bootstrap interval. Let $\delta = \hat\theta - \theta$ be the estimation error. We want its quantiles, because

$$P(\delta_{0.025} \le \hat\theta - \theta \le \delta_{0.975}) = 0.95 \iff P(\hat\theta - \delta_{0.975} \le \theta \le \hat\theta - \delta_{0.025}) = 0.95.$$

The bootstrap principle says the distribution of $\delta^* = \hat\theta^* - \hat\theta$ approximates that of $\delta$. So the interval is

$$\left(\hat\theta - \delta^*_{0.975},\ \hat\theta - \delta^*_{0.025}\right) = \left(2\hat\theta - q^*_{0.975},\ 2\hat\theta - q^*_{0.025}\right).$$

The quantiles swap places: the *upper* quantile of the replicates gives the *lower* endpoint. This is the step most often got wrong in exams. The basic interval corrects for bias in the right direction, but it reverses the asymmetry of the replicates. In the CV example the replicates reach 0.162 below the estimate and 0.137 above it; the basic interval therefore reaches 0.136 below and 0.163 above. Whether that reversal is right depends on the statistic, which is why BCa estimates the correction from the data instead of assuming it.

**3. Studentised (bootstrap-$t$) interval.** Bootstrap a standardised quantity instead of the raw error. For each resample compute

$$t^*_b = \frac{\hat\theta^*_b - \hat\theta}{\widehat{\operatorname{se}}^*_b},$$

where $\widehat{\operatorname{se}}^*_b$ is a standard error computed *within* resample $b$ (for a mean, $s^*_b/\sqrt n$). Then the interval is $(\hat\theta - t^*_{0.975}\widehat{\operatorname{se}},\ \hat\theta - t^*_{0.025}\widehat{\operatorname{se}})$. Because $t$ is closer to pivotal (its distribution depends less on the unknown $\theta$) than the raw error, this interval is more accurate in theory: its coverage error shrinks like $1/n$ rather than $1/\sqrt n$. The price is that you need a standard error formula, or a nested bootstrap, inside every resample.

**4. BCa (bias-corrected and accelerated) interval.** Efron's BCa interval keeps the percentile interval's good behaviour under transformation but adjusts which percentiles to use. Two constants are estimated:

- the **bias correction** $\hat z_0 = \Phi^{-1}\big(\text{proportion of } \hat\theta^*_b < \hat\theta\big)$, which is 0 if the replicates are centred on the estimate;
- the **acceleration** $\hat a$, which measures how fast the standard error changes with $\theta$, estimated from the skewness of the jackknife replicates: $\hat a = \dfrac{\sum(\bar\theta_{(\cdot)} - \hat\theta_{(i)})^3}{6\left[\sum(\bar\theta_{(\cdot)} - \hat\theta_{(i)})^2\right]^{3/2}}$.

The interval is then $(q^*_{\alpha_1}, q^*_{\alpha_2})$ with

$$\alpha_1 = \Phi\!\left(\hat z_0 + \frac{\hat z_0 + z_{0.025}}{1 - \hat a(\hat z_0 + z_{0.025})}\right), \qquad \alpha_2 = \Phi\!\left(\hat z_0 + \frac{\hat z_0 + z_{0.975}}{1 - \hat a(\hat z_0 + z_{0.975})}\right).$$

When $\hat z_0 = \hat a = 0$ these reduce to 0.025 and 0.975, the percentile interval. BCa is the default in `scipy.stats.bootstrap`. Like the studentised interval it has coverage error of order $1/n$, and it needs no inner standard error. In the CV example BCa moves the interval up to (0.399, 0.740), centred much nearer the true value 0.658, which sits right at the top edge of the percentile interval (0.665): BCa has detected that the estimate is biased low and that its spread grows with the CV.

**The same idea, seen as a simulation.** Which interval actually covers the truth 95% of the time? Theory gives rates; simulation gives numbers. Here 2,000 samples of size 15 from an exponential distribution (true mean 1, strongly right-skewed) each get four 95% intervals for the mean:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(1)
n, B, reps, mu = 15, 999, 2000, 1.0               # Exponential(1) data: true mean 1, strongly skewed
hits = {"t": 0, "percentile": 0, "basic": 0, "studentised": 0}
tq = stats.t.ppf(0.975, n - 1)
for r in range(reps):
    x = rng.exponential(mu, n)
    m, s = x.mean(), x.std(ddof=1)
    xs = x[rng.integers(0, n, size=(B, n))]
    ms, ss = xs.mean(axis=1), xs.std(axis=1, ddof=1)
    lo, hi = np.quantile(ms, [0.025, 0.975])
    tstar = (ms - m) / (ss / np.sqrt(n))           # studentised replicates
    t_lo, t_hi = np.quantile(tstar, [0.025, 0.975])
    intervals = {
        "t": (m - tq * s / np.sqrt(n), m + tq * s / np.sqrt(n)),
        "percentile": (lo, hi),
        "basic": (2 * m - hi, 2 * m - lo),
        "studentised": (m - t_hi * s / np.sqrt(n), m - t_lo * s / np.sqrt(n)),
    }
    for k, (a, b) in intervals.items():
        hits[k] += a <= mu <= b
for k, h in hits.items():
    print(f"{k:12s} coverage {h / reps:.3f}")
```

Output:

```text
t            coverage 0.903
percentile   coverage 0.878
basic        coverage 0.857
studentised  coverage 0.934
```

Read this table carefully, because it overturns a common belief. With 15 skewed observations, the simple percentile and basic bootstrap intervals cover *worse* than the ordinary $t$ interval. The bootstrap is not automatically better than a formula; the first-order bootstrap intervals inherit the narrowness of $\hat F$ at small $n$ (the $\sqrt{(n-1)/n}$ factor) and its missing tail. Only the studentised interval, the second-order method, comes close to 95%. Each coverage estimate has Monte Carlo standard error about $\sqrt{0.95 \times 0.05/2000} = 0.005$, so the differences are real.

**Choosing.** As a rule: use BCa (SciPy's default) or studentised intervals when you can; use percentile intervals for quick exploratory work and for statistics with a natural range; avoid the basic interval when the replicates are visibly skewed; and with fewer than about 20 independent observations, do not trust any first-order bootstrap interval to have its stated coverage.

Pause and predict: an estimate is $\hat\theta = 5$ and the replicates have 2.5% and 97.5% quantiles 4.2 and 6.5. Write down both the percentile and the basic interval before reading on. (Percentile (4.2, 6.5); basic $(10 - 6.5, 10 - 4.2) = (3.5, 5.8)$.)

# The parametric bootstrap
The bootstrap so far, the **non-parametric** or empirical bootstrap, resamples the data. If you are willing to assume a model $F_\theta$ (Poisson, exponential, negative binomial), the **parametric bootstrap** simulates new datasets from the fitted model $F_{\hat\theta}$ instead:

1. Fit the model to get $\hat\theta$.
2. Simulate $B$ datasets of size $n$ from $F_{\hat\theta}$.
3. Re-estimate $\hat\theta^*_b$ on each, and form intervals from the replicates as before.

When the model is right, the parametric bootstrap is more accurate than the non-parametric one, especially for small $n$, because it fills in the tails the sample did not reach. When the model is wrong, it inherits the error. It is also the tool of choice when resampling the data makes no sense: for a fitted mixture model, a phylogenetic tree, or the null distribution of a goodness-of-fit statistic.

**Choosing the right scale.** The basic interval assumes that $\hat\theta^* - \hat\theta$ behaves like $\hat\theta - \theta$. That is exactly true when the error is a **pivot**, a quantity whose distribution does not depend on $\theta$. For many parameters the error is not a pivot on the original scale but is on another. For an exponential rate $\lambda$ estimated by $\hat\lambda = 1/\bar x$, the ratio $\hat\lambda/\lambda$ has a distribution that does not depend on $\lambda$ (it is $n$ divided by a Gamma($n$, 1) variable). So bootstrap the log ratio, $\log(\hat\lambda^*/\hat\lambda)$, and back-transform.

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(3)
x = rng.exponential(scale=2.0, size=50)            # simulated waiting times, true rate 0.5
lam_hat = 1 / x.mean()

B = 10_000
xs = rng.exponential(scale=1 / lam_hat, size=(B, 50))   # parametric: simulate from the fitted model
lam_star = 1 / xs.mean(axis=1)
d_lo, d_hi = np.quantile(lam_star - lam_hat, [0.025, 0.975])
print(f"rate estimate {lam_hat:.3f}")
print(f"parametric basic interval ({lam_hat - d_hi:.3f}, {lam_hat - d_lo:.3f})")

# basic interval on the log scale: log(lam_star / lam_hat) mimics log(lam_hat / lam)
r_lo, r_hi = np.quantile(np.log(lam_star / lam_hat), [0.025, 0.975])
print(f"log-scale basic interval  ({lam_hat * np.exp(-r_hi):.3f}, {lam_hat * np.exp(-r_lo):.3f})")

# exact interval: 2 * lambda * sum(x) ~ chi-squared with 2n degrees of freedom
S = x.sum()
print(f"exact interval            ({stats.chi2.ppf(0.025, 100) / (2*S):.3f}, {stats.chi2.ppf(0.975, 100) / (2*S):.3f})")
```

Output:

```text
rate estimate 0.485
parametric basic interval (0.317, 0.596)
log-scale basic interval  (0.361, 0.628)
exact interval            (0.360, 0.629)
```

On the raw scale the basic interval is shifted down by 0.03 to 0.04 at each end, because the distribution of $\hat\lambda$ is right-skewed and the basic interval reflects the skew. On the log scale, where the error is an exact pivot, the bootstrap reproduces the exact chi-squared interval to within Monte Carlo error. The lesson generalises: **bootstrap on a scale where the estimator's error looks the same whatever the true value** (log for positive quantities and ratios, logit for proportions, Fisher's $z = \operatorname{artanh} r$ for correlations), then transform back. BCa does this automatically, without being told the scale, which is the real reason it works.

# When the bootstrap fails, and how to resample dependent data
The bootstrap can only reproduce variability that the empirical distribution contains. Know these failure cases by name.

**Statistics that depend on extremes.** Take $x_1, \dots, x_n$ uniform on $(0, \theta)$ and estimate $\theta$ by the maximum $x_{(n)}$. A resample's maximum equals $x_{(n)}$ whenever the largest observation is drawn at least once, which happens with probability $1 - (1 - 1/n)^n \to 1 - e^{-1} = 0.632$. So 63% of the bootstrap distribution sits on a single point, while the true sampling distribution of $x_{(n)}$ is continuous. The non-parametric bootstrap is **inconsistent** here: it does not improve as $n$ grows. The stretch problem works through this case and its parametric fix.

**Very small samples.** With $n = 5$ there are only $\binom{9}{5} = 126$ distinct resamples, the empirical distribution has five atoms, and intervals are too narrow. No choice of $B$ helps.

**Heavy tails.** For a distribution with infinite variance (a Cauchy, or a power law with a small exponent), the bootstrap distribution of the sample mean does not converge to the true sampling distribution. Bootstrap a robust statistic (median, trimmed mean) instead.

**Dependence.** Resampling individual observations assumes they are independent. If they are not, resampling destroys the dependence and understates the variance. The fix is to **resample the independent units**:

- **Clustered data** (cells within donors, repeated measures within patients, technical replicates within samples): use the **cluster bootstrap**, resampling whole clusters with replacement and keeping every observation inside each chosen cluster. If there are 6 donors, each resample is 6 donors drawn with replacement, with all their cells.
- **Time series and spatial data**: use the **block bootstrap**, resampling contiguous blocks long enough to contain the dependence.
- **Regression**: either resample cases (rows), which is robust to heteroscedasticity, or resample residuals added back to fitted values, which assumes the model and constant variance are right.

**Statistics that involve a selection step.** If a pipeline selects variables, tunes a parameter or chooses clusters and then estimates something, bootstrap the **whole pipeline**, including the selection, inside every resample. Bootstrapping only the last step ignores the uncertainty of the selection and is too optimistic. (The project on cluster stability in this track does exactly this for Leiden clusters.)

**Duplicated observations and clustering algorithms.** A resample contains exact duplicates. Any method that behaves strangely with ties or duplicates (some nearest-neighbour graphs, which will connect duplicates at distance zero) can produce artefacts. For cluster stability, subsampling without replacement (say 80% of cells) is often used instead; it is a different method, the **$m$-out-of-$n$ bootstrap**, and with $m$ well below $n$ it also repairs the bootstrap of extremes.

Pause and predict: you have 6 donors, 500 cells each, and you bootstrap the mean expression of a gene by resampling 3,000 cells. Will your standard error be too large or too small? (Too small, often by a factor of several, because cells from one donor are correlated: the effective sample size is closer to 6 than to 3,000.)

# Permutation tests: the idea and exchangeability
Now the second tool. A permutation test answers: *could this difference between groups have arisen by the way the units happened to be allocated to groups?*

**The logic.** Suppose 12 cells are treated and 10 are controls, and the mean expression is higher in the treated group. If the treatment had no effect at all, each cell's value would have been the same whichever group it was in. The group labels would then be arbitrary: any other assignment of 12 "treated" and 10 "control" labels to the same 22 values would have been just as likely. So:

1. compute the test statistic on the real labels (the **observed statistic**);
2. compute it for every possible relabelling (or many random ones);
3. the p-value is the proportion of relabellings that give a statistic at least as extreme as the observed one.

This builds the null distribution from the data themselves, with no assumption of normality, equal variances or large samples.

::: viz steps | Step through a complete exact permutation test on five values. Before each step, predict the next number. Notice that the null distribution is built from the data, and that the p-value is a simple count.
**The data.** Treated: 8, 10. Control: 3, 4, 6. Statistic: treated mean minus control mean $= 9 - 4.333 = 4.667$.
--- step
**The null.** If treatment has no effect, the five values would be the same under any labelling. There are $\binom{5}{2} = 10$ ways to choose which two values are called "treated", all equally likely under the null in a randomised experiment.
--- step
**Enumerate.** The ten differences in means, largest first: 4.667 (8, 10), 3.000 (10, 6), 1.333 (8, 6), 1.333 (10, 4), 0.500 (10, 3), $-0.333$ (8, 4), $-1.167$ (8, 3), $-2.000$ (6, 4), $-2.833$ (6, 3), $-4.500$ (4, 3).
--- step
**Count.** Only the observed labelling gives a difference of 4.667 or more. One-sided p-value $= 1/10 = 0.1$. Because the groups have unequal sizes the null distribution is not symmetric, and the most negative labelling gives only $-4.500$, so the two-sided p-value $P(|D| \ge 4.667)$ is also $1/10$.
--- step
**Conclude.** Even the most extreme possible split gives $p = 0.1$. With 2 and 3 units, no result can ever be significant at 5%: the design, not the data, limits the evidence.
:::

**Exchangeability: the one condition.** The permutation p-value is exact when, under the null hypothesis, the joint distribution of the data is unchanged by permuting the labels. This property is called **exchangeability**. It holds in two common situations:

- **Randomised experiments**: if units were randomly assigned to groups, then under the "sharp" null of no effect on any unit, every relabelling had the same chance of being the real one. This is Fisher's **randomisation test**, and its validity comes from the design itself.
- **Independent samples from two populations**, under the null that the two populations have the **same distribution**: then all $n_1 + n_2$ values are independent draws from one distribution, and any assignment of labels is equally likely.

Exchangeability fails when units are not interchangeable under the null: cells nested within donors, samples processed in different batches, observations ordered in time, or groups whose *variances* differ while you are testing only their *means*.

**What null hypothesis is being tested?** This detail matters. The permutation test's null is that the **distributions are identical** (or, in an experiment, that treatment has no effect on any unit), not merely that the means are equal. If the groups have equal means but very different variances or shapes, labels are not exchangeable, and a permutation test of the difference in means can reject more or less often than its nominal level. With unequal group sizes and unequal variances it can be badly miscalibrated. A practical defence is to permute a **studentised** statistic, such as Welch's $t$, rather than the raw difference in means: the permutation test then stays exact under identical distributions and is approximately valid for equal means with unequal variances.

**Choosing the statistic.** Any statistic can be permuted: difference in means, difference in medians, a $t$-statistic, the Kolmogorov-Smirnov distance between the two empirical distributions, or the difference in the fraction of cells expressing a gene. The test is valid for every choice; the choice decides what the test is *sensitive* to. The Mann-Whitney test is itself a permutation test of the rank-sum statistic, with the null distribution tabulated once and for all because ranks do not depend on the data values.

# Exact and Monte Carlo permutation p-values
**Exact tests.** With group sizes $n_1$ and $n_2$ there are $\binom{n_1 + n_2}{n_1}$ distinct labellings. If the number is manageable (up to around a million), enumerate them all, as in the steps above. The exact p-value is

$$p = \frac{\#\{\text{labellings with } T \ge T_{\text{obs}}\}}{\binom{n_1 + n_2}{n_1}},$$

and it is a multiple of $1/\binom{n_1 + n_2}{n_1}$. The smallest attainable p-value is therefore $1/\binom{n_1 + n_2}{n_1}$ one-sided (twice that two-sided for equal group sizes, where the distribution is symmetric):

| Design | Labellings | Smallest one-sided p | Smallest two-sided p |
|---|---|---|---|
| 3 vs 3 | 20 | 0.05 | 0.10 |
| 4 vs 4 | 70 | 0.0143 | 0.0286 |
| 5 vs 5 | 252 | 0.0040 | 0.0079 |
| 10 vs 10 | 184,756 | $5.4 \times 10^{-6}$ | $1.1 \times 10^{-5}$ |

A 3-versus-3 comparison of donors can never reach two-sided significance at 5%. This is not a weakness of permutation tests; it is an honest statement of how little six independent units can tell you. A $t$-test on the same data can give a smaller p-value only by leaning on the normality assumption.

**Monte Carlo tests.** For larger designs, sample $B$ random permutations. Let $k$ be the number of them with a statistic at least as extreme as the observed one. The correct p-value is

$$p = \frac{k + 1}{B + 1},$$

not $k/B$. The reasoning: under the null, the observed labelling is just one more random permutation, so among the $B + 1$ statistics (the $B$ random ones plus the observed) the observed one's rank is uniform. The $(k + 1)/(B + 1)$ formula gives a test that is exactly valid: $P(p \le \alpha) \le \alpha$ under the null. Using $k/B$ can report $p = 0$, which is impossible for a permutation test (the observed labelling always counts), and it makes the test anti-conservative. Phipson and Smyth's (2010) paper is titled, memorably, "Permutation p-values should never be zero". This matters most in genomics, where thousands of tests are corrected for multiplicity: a $p = 0$ survives any correction.

**Monte Carlo error.** A Monte Carlo p-value is an estimate of the exact permutation p-value $p$, with standard error

$$\operatorname{se} \approx \sqrt{\frac{p(1 - p)}{B}}.$$

At $p = 0.05$ with $B = 999$ the standard error is 0.0069, so a reported 0.04 could easily be an exact 0.055. With $B = 9{,}999$ it falls to 0.0022. To estimate a p-value near 0.05 with standard error 0.001 you need $B \approx 0.05 \times 0.95/0.001^2 = 47{,}500$. And to have any chance of reporting $p = 10^{-6}$, as a genome-wide threshold requires, you need well over a million permutations, or a different method.

::: viz plot x=100:10000 y=0:0.03 | The curve is the Monte Carlo standard error $\sqrt{p(1-p)/B}$ of a permutation p-value against the number of permutations B, for a true p-value p. With p = 0.05, read the curve at B = 999: about 0.0069; at B = 9,999 it is 0.0022. Notice that ten times the permutations buys only about a third of the error ($1/\sqrt{10}$). Drag p down to 0.005 and see that small p-values have small absolute error, but the relative error, which is what matters for a multiple-testing threshold, gets worse.
mcse = sqrt(p*(1 - p)/x)
param p = 0.05 [0.001, 0.5]
:::

**Code.** A manual Monte Carlo test and SciPy's `permutation_test`, on simulated skewed expression values:

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(11)
a = rng.lognormal(1.0, 0.8, size=12)               # simulated expression, condition A
b = rng.lognormal(1.6, 0.8, size=10)               # condition B

def diff_means(u, v, axis=-1):
    return np.mean(v, axis=axis) - np.mean(u, axis=axis)

obs = diff_means(a, b)
pooled = np.concatenate([a, b])
B = 9_999
count = 0
for _ in range(B):
    perm = rng.permutation(pooled)                 # shuffle the labels
    count += abs(diff_means(perm[:12], perm[12:])) >= abs(obs)
p_manual = (count + 1) / (B + 1)                   # include the observed arrangement
print(f"observed difference {obs:.3f}, Monte Carlo p = {p_manual:.4f}")

res = stats.permutation_test((a, b), diff_means, permutation_type="independent",
                             n_resamples=9_999, alternative="two-sided", rng=rng)
print(f"scipy permutation_test p = {res.pvalue:.4f}")
print(f"Welch t-test p = {stats.ttest_ind(a, b, equal_var=False).pvalue:.4f}")
print(f"Mann-Whitney p = {stats.mannwhitneyu(a, b).pvalue:.4f}")
```

Output:

```text
observed difference 1.424, Monte Carlo p = 0.2401
scipy permutation_test p = 0.2372
Welch t-test p = 0.2529
Mann-Whitney p = 0.2485
```

The two Monte Carlo p-values differ by 0.003, well within their standard error of about 0.004. All four tests agree that a difference of this size is unremarkable with 22 skewed observations. (SciPy enumerates all labellings automatically when their number is below `n_resamples`, and otherwise counts the observed statistic as in the $(k+1)/(B+1)$ rule.)

# Designs: paired, correlation and stratified permutation
The general recipe is always the same: **permute only what is exchangeable under the null, and keep everything else fixed.** Different designs exchange different things.

**Paired data: sign flipping.** With $n$ pairs (before and after in the same donor, two conditions in the same sample), the null of no effect says each within-pair difference $d_i$ is as likely to be $+d_i$ as $-d_i$: swapping the two labels inside a pair just flips the sign. So the permutation distribution comes from the $2^n$ sign patterns. The observed statistic is the mean difference $\bar d$, and the p-value is the proportion of sign patterns giving $|\bar d^*| \ge |\bar d|$. Shuffling labels *between* pairs would be wrong: it breaks the pairing and throws away the very precision the design was meant to gain.

With 5 pairs all showing a positive difference, only one of the $2^5 = 32$ sign patterns gives a mean as large (all positive), so the one-sided p-value is $1/32 = 0.031$ and the two-sided p-value $2/32 = 0.0625$.

**Correlation and association.** To test whether $x$ and $y$ are associated, permute $y$ relative to $x$ (shuffle one column, keep the other fixed) and recompute the correlation each time. Under the null of independence, every pairing of the $x$ values with the $y$ values is equally likely. The same idea tests any association statistic: mutual information, a regression slope, the agreement between two clusterings.

**Stratified (restricted) permutation.** Suppose samples were processed in two batches, and each batch contains both treated and control samples. Batches differ in their overall level. Shuffling labels across batches would mix batch differences into the null distribution and is invalid if treatment and batch are unbalanced. Instead, **permute within each batch**: keep the number of treated samples in each batch fixed and shuffle labels only among samples of the same batch. With two batches each of 2 treated and 2 control samples, the number of allowed relabellings is $\binom{4}{2}^2 = 36$, not $\binom{8}{4} = 70$. Stratified permutation is how to respect blocking, pairing (pairs are strata of size 2), and any nuisance factor that is not exchangeable.

**Permutation tests and confidence intervals.** Tests and intervals are two sides of one coin. To get an interval for a shift $\Delta$ between two groups, subtract $\Delta$ from every treated value and test "no difference"; the set of $\Delta$ values not rejected at 5% is a 95% confidence interval. This **test inversion** gives permutation-based intervals with exact coverage under the shift model, and it is how the Hodges-Lehmann interval accompanying the Mann-Whitney test is built.

**Permutation in machine learning.** Two uses you will meet. **Permutation importance** shuffles one feature in the test set and measures how much a model's accuracy drops: a large drop means the model relies on that feature. And a **permutation test of a classifier's accuracy** shuffles the class labels, retrains, and asks whether the real accuracy beats the null distribution, which guards against accuracy that comes from leakage or class imbalance.

# Resampling in genomics
**Pseudoreplication in single-cell comparisons.** The central design fact of single-cell studies is that the experimental units are usually **donors** (or animals, or samples), not cells. Cells from one donor share genetics, environment, sample handling and batch, so they are correlated. A test that treats thousands of cells as independent replicates mistakes the number of cells for the amount of evidence. Here is a simulation in which there is **no treatment effect at all**: three control and three treated donors, 200 cells each, with donors differing from one another.

```python
import numpy as np
from itertools import combinations

rng = np.random.default_rng(5)
donors, cells = 6, 200
condition = np.array([0, 0, 0, 1, 1, 1])           # 3 control donors, 3 treated donors
donor_effect = rng.normal(0, 0.5, size=donors)     # donors differ; there is NO treatment effect
expr = [donor_effect[d] + rng.normal(0, 1, size=cells) for d in range(donors)]

# Wrong: treat 1,200 cells as independent and permute cell labels
cell_x = np.concatenate(expr)
cell_g = np.repeat(condition, cells)
obs = cell_x[cell_g == 1].mean() - cell_x[cell_g == 0].mean()
B, count = 9_999, 0
for _ in range(B):
    g = rng.permutation(cell_g)
    count += abs(cell_x[g == 1].mean() - cell_x[g == 0].mean()) >= abs(obs)
print(f"cell-level permutation p = {(count + 1) / (B + 1):.4f}")

# Right: one value per donor (pseudobulk mean), permute donor labels exactly
donor_mean = np.array([e.mean() for e in expr])
obs_d = donor_mean[condition == 1].mean() - donor_mean[condition == 0].mean()
diffs = []
for treated in combinations(range(donors), 3):     # all 20 ways to choose 3 treated donors
    g = np.isin(np.arange(donors), treated)
    diffs.append(donor_mean[g].mean() - donor_mean[~g].mean())
diffs = np.array(diffs)
p_exact = np.mean(np.abs(diffs) >= abs(obs_d) - 1e-12)
print(f"observed difference {obs:.3f}; donor-level exact p = {p_exact:.2f} (from {len(diffs)} arrangements)")
```

Output:

```text
cell-level permutation p = 0.0001
observed difference 0.788; donor-level exact p = 0.10 (from 20 arrangements)
```

The cell-level test reports the smallest p-value it can (1 in 10,000) for an effect that does not exist: by chance, the three "treated" donors had higher donor effects, and the cell-level test cannot tell donor variation from treatment. The donor-level test, which permutes the exchangeable units, gives $p = 0.10$, the smallest value a 3-versus-3 design can produce: the data are as extreme as possible, and still the design cannot rule out chance. (The `- 1e-12` guards against floating-point rounding when the observed arrangement is compared with itself.) This is the resampling version of the argument for **pseudobulk** differential expression (Squair and colleagues, 2021; the *Single-cell Best Practices* chapter on differential gene expression): aggregate cells to one profile per donor and per cell type, then test across donors. The same rule applies to the bootstrap: resample donors, not cells.

**Gene-set tests: which labels to permute.** A gene-set analysis asks whether a set of genes (a pathway) is more differentially expressed than expected. There are two ways to build a null:

- **Sample permutation** shuffles the condition labels of the samples and recomputes every gene's statistic. It keeps the correlation between genes intact, so it tests the "self-contained" question: is this set associated with the condition? This is what GSEA does by default when there are enough samples.
- **Gene permutation** (gene-set randomisation) compares the set with random sets of genes of the same size. It is cheap and works with few samples, but it assumes genes are independent. Genes in a pathway are correlated, so gene permutation can give far too many false positives. Tools such as CAMERA (in limma) adjust for the inter-gene correlation explicitly.

**Permutation for clustering and markers.** Two traps here. First, testing marker genes between clusters with ordinary tests uses the data twice (the clusters were defined from the same expression), so the p-values are too small; permuting the cluster labels does **not** fix this, because a permutation null ignores the selection step. Only methods that account for the clustering, or validation on held-out cells or donors, do. Second, cluster stability is assessed by bootstrapping or subsampling cells, re-running the whole pipeline (normalisation, feature selection, PCA, graph, Leiden), and measuring how often pairs of cells stay together; bootstrapping only the final clustering step overstates stability.

**False discovery rates by permutation.** Methods such as SAM (significance analysis of microarrays) estimate the false discovery rate by permuting sample labels many times and counting how many genes pass a threshold in each permuted dataset: the average count estimates the number of false discoveries at that threshold. This links this lesson to the one on multiple testing.

# How this is assessed
Questions on resampling fall into a few types. Have a method for each.

1. **Describe the algorithm.** For a bootstrap: resample $n$ with replacement, compute the statistic, repeat $B$ times, then the SE or interval. For a permutation test: state the null and the exchangeable units, compute the observed statistic, permute labels, recompute, count. Always say what is resampled or permuted, and why.
2. **Small case by hand.** Enumerate all resamples or labellings, list the statistics, count. Check that the number of cases is $\binom{2n-1}{n}$ (distinct bootstrap resamples) or $\binom{n_1+n_2}{n_1}$ (labellings).
3. **Interval construction.** Given $\hat\theta$ and replicate quantiles, write the percentile and basic intervals; remember the swap in the basic interval.
4. **Interpret output.** Explain what a bootstrap SE, a bias estimate or a Monte Carlo p-value means, and whether $B$ was large enough.
5. **Choose the method.** Bootstrap for uncertainty, permutation for testing a null of no difference; parametric when a model is trusted; cluster or stratified versions for structured data.
6. **Criticise a design.** Identify the independent units, spot pseudoreplication, spot $p = 0$ reported from $k/B$, spot a bootstrap of the maximum, spot a selection step left out of the resampling.

Marks are lost most often for resampling at the wrong level, swapping the basic interval's quantiles, forgetting the $+1$, and claiming that a permutation test of means tests only equality of means.

# Worked examples
::: example d1 | The complete bootstrap distribution of a mean
The data are 2, 4, 9. (a) How many distinct bootstrap resamples (ignoring order) are there, and how many ordered ones? (b) Find the exact bootstrap distribution of the mean. (c) Find the exact bootstrap standard error and compare it with $s/\sqrt n$. (d) Find the bootstrap probability that $\bar x^* \ge 7$.
--- solution
(a) Ordered resamples: $3^3 = 27$, each with probability $1/27$. Distinct multisets of size 3 from 3 values: $\binom{2 \times 3 - 1}{3} = \binom{5}{3} = 10$.

(b) Each multiset's probability is its number of orderings divided by 27:

| Resample | Mean | Orderings |
|---|---|---|
| 2, 2, 2 | 2.000 | 1 |
| 2, 2, 4 | 2.667 | 3 |
| 2, 4, 4 | 3.333 | 3 |
| 4, 4, 4 | 4.000 | 1 |
| 2, 2, 9 | 4.333 | 3 |
| 2, 4, 9 | 5.000 | 6 |
| 4, 4, 9 | 5.667 | 3 |
| 2, 9, 9 | 6.667 | 3 |
| 4, 9, 9 | 7.333 | 3 |
| 9, 9, 9 | 9.000 | 1 |

The orderings sum to 27, as they must.

(c) The plug-in variance is $\hat\sigma^2 = \frac{1}{3}[(2-5)^2 + (4-5)^2 + (9-5)^2] = \frac{26}{3} = 8.667$. So the exact bootstrap SE is $\sqrt{8.667/3} = 1.700$. (Computing the standard deviation of the 27 means directly gives the same 1.700.) The usual $s/\sqrt n$ uses $s^2 = 26/2 = 13$, giving $\sqrt{13/3} = 2.082$. The ratio is $\sqrt{2/3} = 0.816$: with $n = 3$ the bootstrap understates the standard error by 18%.

(d) $\bar x^* \ge 7$ for (4, 9, 9) and (9, 9, 9): probability $(3 + 1)/27 = 4/27 = 0.148$.
:::

::: example d2 | An exact permutation test by enumeration
Three treated samples have values 7, 9, 12 and three controls 3, 5, 6. Test, by an exact permutation test of the difference in means, whether treatment increases the value. Then give the two-sided p-value, and compare with Welch's $t$-test (two-sided p = 0.064).
--- solution
Observed statistic: $\bar x_T - \bar x_C = 9.333 - 4.667 = 4.667$.

Under the null of no treatment effect, with treatment randomly assigned, each of the $\binom{6}{3} = 20$ ways to label three of the six values "treated" is equally likely. Because the observed treated group (7, 9, 12) contains the three largest values, no other labelling gives a larger difference: the observed labelling is the unique maximum.

One-sided p-value $= 1/20 = 0.05$.

With equal group sizes the null distribution is symmetric (swapping the two groups negates the statistic), so the labelling (3, 5, 6) "treated" gives $-4.667$. Two-sided p-value $= 2/20 = 0.10$.

Comparison: Welch's two-sided p is 0.064, smaller than the exact permutation value of 0.10, because the $t$-test borrows strength from an assumption of normality that six values cannot check. The permutation test's 0.05 one-sided and 0.10 two-sided are the smallest values this design can ever produce. Conclusion: at the 5% level, the one-sided test is (just) significant, which is the strongest evidence a 3 versus 3 design can give; the two-sided test is not.
:::

::: example d2 | A Monte Carlo p-value and its error
A permutation test with $B = 999$ random permutations finds $k = 12$ permuted statistics at least as extreme as the observed one. (a) Give the p-value. (b) Give its approximate Monte Carlo standard error. (c) The analyst had used $p = k/B$. What value did they report, and why is it wrong? (d) How many permutations are needed to make the standard error at most 0.001 if the true p is about 0.013?
--- solution
(a) $p = (k + 1)/(B + 1) = 13/1000 = 0.013$.

(b) $\operatorname{se} \approx \sqrt{0.013 \times 0.987/999} = 0.0036$. So the exact permutation p-value is plausibly anywhere from about 0.006 to 0.020.

(c) $k/B = 12/999 = 0.0120$. It omits the observed labelling, which is itself one of the equally likely labellings under the null, so it is biased downwards and gives an anti-conservative test; with $k = 0$ it would report $p = 0$, which a permutation test can never truly give.

(d) Need $\sqrt{0.013 \times 0.987/B} \le 0.001$, so $B \ge 0.013 \times 0.987/10^{-6} = 12{,}831$. In practice, use $B = 19{,}999$ or more.
:::

::: example d3 | Donors, cells and the right resampling unit
A study compares a gene's expression between 4 healthy and 4 diseased donors, with about 800 cells per donor. The authors (i) bootstrap cells to get a 95% interval for the difference in means, which excludes 0 by a wide margin, and (ii) report a cell-level permutation p-value of 0.0001. (a) Explain what is wrong with both analyses. (b) Describe a correct bootstrap and a correct permutation test. (c) What is the smallest two-sided p-value the correct permutation test can give? (d) If the observed donor-level difference is exceeded in absolute value by 3 of the other labellings, what is the p-value?
--- solution
(a) Both treat cells as independent replicates. Cells within a donor are correlated (shared genotype, environment, handling, batch), so the effective sample size for a disease effect is near 8 donors, not 6,400 cells. Resampling or permuting cells ignores donor-to-donor variation, so the interval is far too narrow and the p-value far too small: this is pseudoreplication. Any between-donor difference, even pure noise, is declared significant.

(b) Bootstrap: resample donors with replacement *within each group* (4 healthy from the 4 healthy, 4 diseased from the 4 diseased), keep all cells of each chosen donor (or use donor means), and recompute the difference in group means. With 4 donors per group this interval is crude, which is honest. Permutation: compute one pseudobulk value per donor, then permute the disease labels among the 8 donors: $\binom{8}{4} = 70$ labellings, enumerated exactly.

(c) With equal group sizes the distribution is symmetric, so the observed labelling and its mirror image are both counted: smallest two-sided $p = 2/70 = 0.029$.

(d) The observed labelling plus 3 others: $p = 4/70 = 0.057$.
:::

::: stretch | Why the bootstrap of a maximum fails, and how to repair it
Let $X_1, \dots, X_n$ be independent Uniform$(0, \theta)$, and $\hat\theta = X_{(n)}$, the sample maximum. (a) Show that $P\big(n(\theta - X_{(n)})/\theta > t\big) \to e^{-t}$ for $t \ge 0$, so the true sampling distribution of the scaled error is Exponential(1), continuous with no atom at 0. (b) Show that in the non-parametric bootstrap $P^*(X^*_{(n)} = X_{(n)}) = 1 - (1 - 1/n)^n$, and find its limit. Explain why this proves the bootstrap is inconsistent. (c) Describe a parametric bootstrap that works, and explain why it does. (d) Name a non-parametric repair.
--- solution
(a) $P(X_{(n)} \le x) = (x/\theta)^n$ for $0 \le x \le \theta$. So $P\big(n(\theta - X_{(n)})/\theta > t\big) = P\big(X_{(n)} < \theta(1 - t/n)\big) = (1 - t/n)^n \to e^{-t}$.

(b) The resample maximum equals the sample maximum unless the largest observation is never drawn. Each of the $n$ draws misses it with probability $1 - 1/n$, independently, so $P^*(X^*_{(n)} = X_{(n)}) = 1 - (1 - 1/n)^n \to 1 - e^{-1} = 0.632$. (For $n = 10$: 0.651; $n = 100$: 0.634; $n = 1000$: 0.632.) So the bootstrap distribution of $n(X_{(n)} - X^*_{(n)})/X_{(n)}$ has an atom of mass about 0.632 at 0 for every $n$, while the true distribution in (a) has none. The bootstrap distribution does not converge to the true one: it is inconsistent, and more data do not help.

(c) Simulate $B$ samples of size $n$ from Uniform$(0, \hat\theta)$, the fitted model, and compute each sample's maximum. The scaled error $n(\hat\theta - \hat\theta^*)/\hat\theta$ then has exactly the distribution in (a) (with $\hat\theta$ in place of $\theta$), because $X_{(n)}/\theta$ is a pivot whose distribution, Beta($n$, 1), does not depend on $\theta$. The resulting interval is $(X_{(n)},\ X_{(n)}/0.05^{1/n})$ for 95% one-sided coverage, which is exact.

(d) The $m$-out-of-$n$ bootstrap: resample $m$ values with $m \to \infty$ but $m/n \to 0$ (for instance $m = \sqrt n$), with or without replacement. With $m$ much smaller than $n$ the chance of drawing the maximum falls to about $m/n \to 0$, so the atom disappears and the method is consistent for the maximum, at the price of choosing $m$.
:::

# Common mistakes
- **Resampling or permuting at the wrong level.** Cells instead of donors, reads instead of samples, time points instead of blocks. Identify the independent units first.
- **Swapping the quantiles in the basic interval.** It is $(2\hat\theta - q^*_{0.975},\ 2\hat\theta - q^*_{0.025})$.
- **Resampling without replacement, or with a different size**, which gives zero variability or the wrong variability.
- **Thinking more resamples fix a small sample.** $B$ controls Monte Carlo error only; $n$ controls statistical error.
- **Bootstrapping the maximum, minimum or an extreme quantile** with the non-parametric bootstrap.
- **Bootstrapping only the last step of a pipeline** that also selected features or tuned parameters.
- **Reporting $p = k/B$**, and especially $p = 0$. Use $(k + 1)/(B + 1)$.
- **Claiming a permutation test of means tests only equal means.** Its null is identical distributions; with unequal variances, permute a studentised statistic.
- **Shuffling across strata** (batches, pairs) when only within-stratum labels are exchangeable.
- **Using gene permutation for gene-set tests** without accounting for correlation between genes.
- **Expecting a 3 versus 3 design to reach $p < 0.05$ two-sided** by permutation; it cannot.
- **Ignoring Monte Carlo error** when a p-value is near a threshold.

# Exam technique
- Begin every resampling answer by naming the units being resampled or permuted, and the assumption that justifies it (independence for the bootstrap, exchangeability under the null for permutation).
- For small cases, write the total number of resamples or labellings first; it is your check that the enumeration is complete.
- For intervals, write the defining probability statement for $\delta = \hat\theta - \theta$ and derive the basic interval from it; that avoids the quantile swap.
- For p-values, write $(k + 1)/(B + 1)$ and its Monte Carlo standard error.
- When comparing with a classical test, say which assumption the classical test adds and whether the data support it.
- When criticising a study, the strongest point is almost always the unit of replication.

# Board notes
This is a university-level topic, so there is no A-level board variation. Terminology differs between sources, so state which interval you mean: MIT 18.05's "empirical bootstrap confidence interval" is the **basic** interval in Efron and Tibshirani and in SciPy (`method="basic"`), while Data 8's bootstrap interval is the **percentile** interval. Some texts use "randomisation test" only for designs with random assignment and "permutation test" for independent samples; the computation is identical, but the justification differs (the design versus exchangeability of identically distributed samples). SciPy's `stats.bootstrap` defaults to BCa and `stats.permutation_test` enumerates exactly when the number of distinct permutations is no more than `n_resamples`.

# Connections
- **Estimation and confidence intervals**: the first introduction to the bootstrap, and the formulas the bootstrap reproduces.
- **Sampling distributions and the central limit theorem**: the bootstrap estimates the sampling distribution; the CLT explains when simple intervals work and when they do not.
- **Hypothesis testing and p-values**: the permutation test as the assumption-light alternative to the $t$-test, and Mann-Whitney as a rank permutation test.
- **Multiple testing and the false discovery rate**: why $p = 0$ breaks corrections, and permutation-based FDR estimation.
- **Bayesian inference basics**: the Bayesian bootstrap (Dirichlet weights on observations) is a Bayesian reading of the same resampling idea.
- **Supervised machine learning**: bagging and random forests (bootstrap aggregation, out-of-bag error), permutation importance, and permutation tests of classifier accuracy.
- **Single-cell genomics**: pseudobulk differential expression, cluster stability by subsampling, and the project on cluster stability in this track.

# Summary
- The bootstrap estimates a sampling distribution by resampling the data with replacement, at the same size: the plug-in principle applied to $\hat F$.
- Every bootstrap answer has statistical error (from $n$) and Monte Carlo error (from $B$); only the second is cured by more resamples.
- The bootstrap SE of a mean is $\hat\sigma/\sqrt n$ with the divisor-$n$ variance, slightly smaller than $s/\sqrt n$.
- Percentile, basic, studentised and BCa intervals rest on different approximations; studentised and BCa are second-order accurate, and with small skewed samples the first-order intervals undercover.
- The parametric bootstrap simulates from a fitted model; bootstrapping a pivot (often on the log scale) gives nearly exact intervals.
- The bootstrap fails for extremes, tiny samples, heavy tails and dependent data; resample clusters or blocks, and resample whole pipelines.
- A permutation test builds the null distribution by relabelling; it is exact when labels are exchangeable under the null, and its null is identical distributions.
- Exact p-values come from enumeration and are multiples of $1/\binom{n_1+n_2}{n_1}$; Monte Carlo p-values are $(k + 1)/(B + 1)$ with standard error $\sqrt{p(1-p)/B}$.
- Paired data use sign flips; association tests shuffle one variable; stratified designs permute within strata.
- In single-cell studies, resample and permute donors, not cells; in gene-set tests, prefer sample permutation or correlation-adjusted methods.

# Sources
- MIT 18.05 Introduction to Probability and Statistics, Spring 2022 (Orloff and Bloom), Class 24 reading "Bootstrap confidence intervals": empirical distribution, resampling, the bootstrap principle, the empirical (basic) and percentile intervals, and the parametric bootstrap. https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
- Adhikari, DeNero and Wagner, *Computational and Inferential Thinking* (Data 8 textbook), Chapter 12.1 "A/B Testing" (permutation tests) and Chapter 13 "Estimation" (the bootstrap and percentile intervals). https://inferentialthinking.com/chapters/12/1/ab-testing
- Efron and Tibshirani, *An Introduction to the Bootstrap* (Chapman and Hall, 1993): bootstrap standard errors and bias (Chapters 6 and 10), bootstrap-$t$ and BCa intervals (Chapters 12 to 14), permutation tests (Chapter 15).
- Phipson and Smyth (2010), Permutation p-values should never be zero: calculating exact p-values when permutations are randomly drawn, *Statistical Applications in Genetics and Molecular Biology*.
- Holmes and Huber, *Modern Statistics for Modern Biology*, Chapter 6 (Testing), on permutation tests and the role of exchangeability. https://www.huber.embl.de/msmb/
- Squair et al. (2021), Confronting false discoveries in single-cell differential expression, *Nature Communications*; and the *Single-cell Best Practices* book, chapter on differential gene expression (pseudobulk and pseudoreplication).
- SciPy documentation for `scipy.stats.bootstrap` and `scipy.stats.permutation_test` (SciPy 1.18).
- All numbers in this lesson were computed in Python (NumPy 2.5, SciPy 1.18) on simulated data, with the code shown.

# Retrieval
Q: What is the plug-in principle?
A: Estimate a feature of the unknown distribution $F$ by the same feature of the empirical distribution $\hat F$.
Q: How is a bootstrap resample drawn?
A: $n$ values from the data, with replacement, the same size as the original sample.
Q: What fraction of observations is missing from a typical bootstrap resample for large $n$?
A: About $e^{-1} = 0.368$.
Q: What is the bootstrap bias estimate?
A: The mean of the replicates minus the original estimate, $\bar\theta^* - \hat\theta$.
Q: Write the basic bootstrap interval.
A: $(2\hat\theta - q^*_{0.975},\ 2\hat\theta - q^*_{0.025})$.
Q: Which bootstrap interval does `scipy.stats.bootstrap` use by default?
A: BCa, the bias-corrected and accelerated interval.
Q: What is the parametric bootstrap?
A: Simulating new datasets from the fitted model $F_{\hat\theta}$ instead of resampling the data.
Q: Name a statistic for which the non-parametric bootstrap is inconsistent.
A: The sample maximum (or minimum, or an extreme quantile).
Q: What condition makes a permutation test exact?
A: Exchangeability of the labels under the null hypothesis.
Q: What is the correct Monte Carlo permutation p-value?
A: $(k + 1)/(B + 1)$, where $k$ of $B$ permuted statistics are at least as extreme as the observed one.
Q: What is the smallest two-sided p-value in a 3 versus 3 permutation test?
A: $2/20 = 0.1$.
Q: How is a paired permutation test carried out?
A: By flipping the signs of the within-pair differences, giving $2^n$ arrangements.
Q: In a single-cell comparison of conditions, what should be permuted or resampled?
A: Donors (or samples), not cells.

# Questions
::: q mcq d1 id=rsm-01 sec=1
What is the main purpose of the bootstrap, as opposed to a permutation test?
- [x] To estimate the sampling variability of a statistic (standard errors, bias, confidence intervals)
- [ ] To test a null hypothesis of no difference between groups by shuffling labels
- [ ] To increase the sample size so that tests become more powerful
- [ ] To remove outliers from the data
--- explanation
The bootstrap imitates repeated sampling to measure variability. Shuffling labels to test a null is the permutation test. Resampling never adds information, so it cannot increase the effective sample size, and it has nothing to do with outlier removal.
:::

::: q numeric d1 id=rsm-02 sec=2 answer=0.3487 tol=0.0005 kind=detail
For a sample of size $n = 10$, find the probability that a particular observation does not appear in a bootstrap resample.
--- explanation
$(1 - 1/10)^{10} = 0.9^{10} = 0.3487$. As $n$ grows this tends to $e^{-1} = 0.368$.
:::

::: q mcq d1 id=rsm-03 sec=2 kind=detail
Why is a bootstrap resample drawn with replacement?
- [ ] To make the resample larger than the original sample
- [ ] Because sampling without replacement is too slow
- [x] Because drawing $n$ values without replacement from $n$ just reorders the data, so every replicate would equal the original statistic
- [ ] To ensure every observation appears exactly once
--- explanation
With replacement, each draw is an independent draw from the empirical distribution, mimicking independent sampling from the population. Without replacement there is no variability. The resample is the same size, and observations can appear zero, one or several times.
:::

::: q numeric d2 id=rsm-04 sec=3 answer=1.118 tol=0.002
The data are 1, 3, 5, 7. Find the exact bootstrap standard error of the sample mean (as $B \to \infty$).
--- explanation
$\bar x = 4$; plug-in variance $\hat\sigma^2 = (9 + 1 + 1 + 9)/4 = 5$; SE $= \sqrt{5/4} = 1.118$. The usual $s/\sqrt n = \sqrt{(20/3)/4} = 1.291$ is larger by $\sqrt{4/3}$.
:::

::: q numeric d2 id=rsm-05 sec=3 answer=9.4 tol=0.001 kind=detail
An estimate is $\hat\theta = 10$ and the mean of 5,000 bootstrap replicates is 10.6. Find the bias-corrected estimate.
--- explanation
Bias estimate $10.6 - 10 = 0.6$, so $\hat\theta_{\text{bc}} = \hat\theta - 0.6 = 2\hat\theta - \bar\theta^* = 9.4$. The correction moves the estimate in the opposite direction to the replicates' shift.
:::

::: q numeric d2 id=rsm-06 sec=4 answer=5.8 tol=0.001
An estimate is $\hat\theta = 5$, and the bootstrap replicates have 2.5% and 97.5% quantiles 4.2 and 6.5. Find the upper endpoint of the 95% basic bootstrap interval.
--- explanation
Basic interval $(2\hat\theta - q_{0.975},\ 2\hat\theta - q_{0.025}) = (3.5, 5.8)$. The upper endpoint uses the lower quantile.
:::

::: q mcq d2 id=rsm-07 sec=4 kind=detail
In the lesson's simulation with 15 exponential observations, which 95% interval for the mean had coverage closest to 0.95?
- [ ] The percentile interval (0.878)
- [ ] The basic interval (0.857)
- [ ] The $t$ interval (0.903)
- [x] The studentised bootstrap interval (0.934)
--- explanation
The studentised (bootstrap-$t$) interval is second-order accurate. The percentile and basic intervals did worse than the $t$ interval with this small skewed sample, which shows that a first-order bootstrap is not automatically better than a formula.
:::

::: q mcq d2 id=rsm-08 sec=4
Which property belongs to the percentile interval but not the basic interval?
- [x] It respects monotone transformations: the interval for $\log\theta$ is the log of the interval for $\theta$
- [ ] It corrects for bias in the direction of the bootstrap shift
- [ ] It requires a standard error computed inside each resample
- [ ] It always has exactly 95% coverage
--- explanation
Quantiles commute with monotone transformations, so the percentile interval is transformation-respecting. The basic interval corrects for bias (and reflects skew); the studentised interval needs inner standard errors; no bootstrap interval has exact coverage in general.
:::

::: q mcq d2 id=rsm-09 sec=5 kind=detail
In a parametric bootstrap, where do the bootstrap datasets come from?
- [ ] Resampling the observed data with replacement
- [x] Simulating from the model fitted to the observed data
- [ ] Permuting the group labels
- [ ] Leaving out one observation at a time
--- explanation
The parametric bootstrap simulates from $F_{\hat\theta}$. Resampling the data is the non-parametric bootstrap; permuting labels is a permutation test; leaving one out is the jackknife.
:::

::: q mcq d3 id=rsm-10 sec=5
For an exponential rate estimated by $\hat\lambda = 1/\bar x$, why does a basic bootstrap interval computed on the log scale nearly reproduce the exact interval, while the raw-scale basic interval does not?
- [ ] Because logarithms reduce Monte Carlo error
- [x] Because $\hat\lambda/\lambda$ has a distribution that does not depend on $\lambda$, so $\log(\hat\lambda^*/\hat\lambda)$ mimics $\log(\hat\lambda/\lambda)$ exactly; on the raw scale the error's spread depends on $\lambda$
- [ ] Because the log scale makes the data normal
- [ ] Because the raw-scale interval uses the wrong number of resamples
--- explanation
The log ratio is a pivot, which is exactly the condition under which the basic interval is exact. The log does not reduce Monte Carlo error or make the data normal, and the number of resamples was the same.
:::

::: q numeric d2 id=rsm-11 sec=6 answer=0.634 tol=0.001 kind=detail
For $n = 100$, find the probability that a non-parametric bootstrap resample has the same maximum as the original sample.
--- explanation
$1 - (1 - 1/100)^{100} = 1 - 0.366 = 0.634$. This atom, which tends to 0.632, is why the bootstrap of the maximum is inconsistent.
:::

::: q mcq d2 id=rsm-12 sec=6
Data consist of 8 donors with 500 cells each. To bootstrap the mean expression of a gene, what should be resampled?
- [ ] 4,000 cells with replacement
- [x] 8 donors with replacement, keeping all the cells of each chosen donor
- [ ] 500 cells from each donor, with replacement within donor only
- [ ] One cell per donor
--- explanation
Cells within a donor are correlated, so the donor is the independent unit: the cluster bootstrap resamples donors. Resampling cells (in either way) ignores donor-to-donor variation and gives too small a standard error. One cell per donor throws away information.
:::

::: q mcq d2 id=rsm-13 sec=7 kind=detail
What condition must hold for a permutation test to give an exact p-value?
- [ ] The data are normally distributed
- [ ] The two groups have equal sizes
- [x] The labels are exchangeable under the null hypothesis
- [ ] The number of permutations exceeds 10,000
--- explanation
Exchangeability under the null is the only requirement. Normality is not needed (that is the point); equal sizes are not needed; an exact test enumerates all labellings, and a Monte Carlo test with $(k+1)/(B+1)$ is valid for any $B$.
:::

::: q mcq d3 id=rsm-14 sec=7 kind=detail
A permutation test uses the difference in means as its statistic. Strictly, what is its null hypothesis for two independent samples?
- [ ] The two population means are equal, whatever the variances
- [x] The two populations have the same distribution
- [ ] The two sample means are equal
- [ ] The two populations are normal with equal variance
--- explanation
Exchangeability requires the whole distribution to be the same. With equal means but different variances, the labels are not exchangeable and the test can be miscalibrated. A null about sample means makes no sense (they are observed), and normality is not assumed.
:::

::: q numeric d1 id=rsm-15 sec=8 answer=0.02857 tol=0.0002
In an exact permutation test comparing 4 units with 4 units, what is the smallest possible two-sided p-value?
--- explanation
There are $\binom{8}{4} = 70$ labellings, and the distribution is symmetric for equal sizes, so the smallest two-sided p is $2/70 = 0.0286$.
:::

::: q numeric d1 id=rsm-16 sec=8 answer=0.0002 tol=0.00001 kind=detail
A Monte Carlo permutation test uses $B = 4{,}999$ permutations and none gives a statistic as extreme as the observed one. What p-value should be reported?
--- explanation
$(0 + 1)/(4999 + 1) = 1/5000 = 0.0002$. Reporting 0 is never correct for a permutation test.
:::

::: q numeric d2 id=rsm-17 sec=8 answer=0.0069 tol=0.0002
Find the approximate Monte Carlo standard error of a permutation p-value of 0.05 estimated with $B = 999$ permutations.
--- explanation
$\sqrt{0.05 \times 0.95/999} = 0.0069$.
:::

::: q numeric d2 id=rsm-18 sec=9 answer=0.0625 tol=0.0001
Five pairs of measurements all show a positive within-pair difference. Using a sign-flipping permutation test of the mean difference, find the two-sided p-value.
--- explanation
There are $2^5 = 32$ sign patterns. Only "all positive" gives a mean as large, and "all negative" gives one as large in absolute value, so the two-sided p is $2/32 = 0.0625$.
:::

::: q mcq d2 id=rsm-19 sec=9 kind=detail
Samples were processed in two batches, each containing treated and control samples. How should a permutation test of treatment be carried out?
- [ ] Shuffle the treatment labels across all samples ignoring batch
- [x] Shuffle the treatment labels only within each batch, keeping each batch's number of treated samples fixed
- [ ] Shuffle the batch labels
- [ ] Analyse each batch with a $t$-test and add the p-values
--- explanation
Only labels within a batch are exchangeable under the null, because batches differ. This is stratified (restricted) permutation. Shuffling across batches mixes batch effects into the null; shuffling batch labels tests the wrong thing; adding p-values is not a valid combination.
:::

::: q mcq d2 id=rsm-20 sec=9
To test whether two variables $x$ and $y$ measured on the same 30 cells are associated, the permutation test should
- [ ] resample cells with replacement and compute the correlation
- [x] shuffle the $y$ values relative to the $x$ values and recompute the correlation each time
- [ ] shuffle both $x$ and $y$ independently and sort them
- [ ] flip the signs of $x$
--- explanation
Under independence every pairing of $x$ with $y$ is equally likely, so permuting one column gives the null distribution. Resampling pairs estimates variability (a bootstrap), sorting creates perfect correlation, and sign flips are for paired differences.
:::

::: q mcq d3 id=rsm-21 sec=10 kind=detail
Why can gene permutation (comparing a gene set with random sets of genes) give too many false positives in gene-set testing?
- [ ] Because it uses too few permutations
- [x] Because it treats genes as independent, while genes in a pathway are correlated, which inflates the variance of the set statistic beyond what random sets show
- [ ] Because it permutes sample labels
- [ ] Because random gene sets are always larger
--- explanation
Correlated genes move together, so a set statistic varies more than for random (roughly independent) genes. Sample permutation keeps the correlation and avoids the problem; CAMERA adjusts for it. Random sets are chosen to have the same size.
:::

::: q numeric d2 id=rsm-22 sec=10 answer=0.1 tol=0.0001
In a single-cell study with 3 control and 3 treated donors, what is the smallest two-sided p-value a donor-level exact permutation test can give?
--- explanation
$\binom{6}{3} = 20$ labellings; symmetric for equal sizes, so the smallest two-sided p is $2/20 = 0.1$. A cell-level test can report far smaller values, but only by pseudoreplication.
:::

::: q mcq d2 id=rsm-23 sec=11
A question asks for a confidence interval for the median survival time from 60 patients, with no parametric model assumed. Which approach fits best?
- [ ] A permutation test of the median
- [x] A non-parametric bootstrap of the median with a BCa or percentile interval
- [ ] A parametric bootstrap from a normal model
- [ ] A $t$ interval for the mean
--- explanation
An interval for one statistic with no model calls for the non-parametric bootstrap. A permutation test answers a testing question between groups; a normal model is unjustified for survival times; a $t$ interval estimates a different quantity (the mean).
:::

::: q written d2 id=rsm-24 sec=3 marks=5
Let $x_1, \dots, x_n$ be data with mean $\bar x$. (a) Show that a bootstrap draw $x^*$ from the empirical distribution has mean $\bar x$ and variance $\hat\sigma^2 = \frac1n\sum(x_i - \bar x)^2$. (b) Hence derive the exact bootstrap standard error of $\bar x^*$. (c) Compare it with $s/\sqrt n$, where $s^2$ uses divisor $n - 1$, and explain what this implies for bootstrap intervals in small samples.
--- markscheme
- M1 Uses $P^*(x^* = x_i) = 1/n$ to get $E^*[x^*] = \frac1n\sum x_i = \bar x$.
- A1 $\operatorname{Var}^*(x^*) = \frac1n\sum(x_i - \bar x)^2 = \hat\sigma^2$.
- M1 Uses independence of the $n$ draws: $\operatorname{Var}^*(\bar x^*) = \hat\sigma^2/n$.
- A1 $\operatorname{se}_{\text{boot}} = \hat\sigma/\sqrt n = \sqrt{(n-1)/n}\;s/\sqrt n$.
- B1 The bootstrap SE is too small by the factor $\sqrt{(n-1)/n}$ (0.816 at $n = 3$), so bootstrap intervals tend to be too narrow and undercover when $n$ is small.
--- model
(a) Each draw equals $x_i$ with probability $1/n$, so $E^*[x^*] = \sum x_i/n = \bar x$ and $\operatorname{Var}^*(x^*) = \sum(x_i - \bar x)^2/n = \hat\sigma^2$.
(b) The $n$ draws are independent and identically distributed under $\hat F$, so $\operatorname{Var}^*(\bar x^*) = \hat\sigma^2/n$ and the SE is $\hat\sigma/\sqrt n$.
(c) $\hat\sigma^2 = \frac{n-1}{n}s^2$, so $\operatorname{se}_{\text{boot}} = \sqrt{\frac{n-1}{n}}\frac{s}{\sqrt n}$. The factor is close to 1 for large $n$ (0.987 at $n = 40$) but noticeably below 1 for tiny samples, which contributes to the undercoverage of first-order bootstrap intervals seen in the simulation.
--- explanation
This calculation shows that the bootstrap is the plug-in principle applied to the standard error formula.
:::

::: q written d2 id=rsm-25 sec=8 marks=6
Three treated samples give 11, 14, 15 and four controls give 8, 9, 10, 12. (a) State the null hypothesis and the condition under which an exact permutation test is valid. (b) Find the observed difference in means (treated minus control). (c) How many labellings are there? (d) Two labellings, including the observed one, give a difference of at least the observed value, and three give an absolute difference at least as large. Find the one-sided and two-sided p-values. (e) Comment on the result in relation to the smallest p-value the design allows.
--- markscheme
- B1 Null: treatment has no effect (the two groups' distributions are identical); valid if labels are exchangeable, for example under random assignment.
- A1 $\bar x_T - \bar x_C = 13.333 - 9.75 = 3.583$.
- B1 $\binom{7}{3} = 35$ labellings.
- A1 One-sided $p = 2/35 = 0.057$.
- A1 Two-sided $p = 3/35 = 0.086$.
- B1 The smallest one-sided p is $1/35 = 0.029$, so the design can reach significance at 5%, but these data do not: the treated group does not contain all three largest values (12 is a control).
--- model
(a) $H_0$: the treatment has no effect on any sample, so the seven values would be the same under any labelling. With treatment randomly assigned, all labellings are equally likely under $H_0$.
(b) $40/3 - 39/4 = 13.333 - 9.75 = 3.583$.
(c) $\binom{7}{3} = 35$.
(d) One-sided $2/35 = 0.0571$ (the labelling 12, 14, 15 gives 4.167, more extreme than the observed). Two-sided $3/35 = 0.0857$ (the groups have unequal sizes, so the null distribution is not symmetric and the extra extreme value on the negative side must be counted directly).
(e) Neither p-value is below 0.05. The design's floor is $1/35 = 0.029$ one-sided, which would require the treated group to hold the three largest values; one control (12) is larger than a treated value (11).
--- explanation
With unequal group sizes, count the two-sided tail directly rather than doubling.
:::

::: q written d3 id=rsm-26 sec=10 marks=6
A paper compares 5 patients with 5 healthy donors using about 1,000 cells per person, and reports that a gene is differentially expressed with $p = 0$ from 1,000 permutations of cell labels, and a bootstrap 95% interval for the fold change (resampling cells) of (1.8, 2.1). (a) Identify two separate errors in the p-value. (b) Explain why the interval is too narrow. (c) Describe a valid analysis, including the permutation scheme, the smallest attainable two-sided p-value, and how to bootstrap. (d) Explain why a valid analysis might give a much less impressive result, and why that is the correct outcome.
--- markscheme
- B1 Permuting cells is pseudoreplication: cells within a person are not exchangeable independent units, so donor differences masquerade as condition effects.
- B1 $p = 0$ is impossible for a permutation test; report $(k + 1)/(B + 1) = 1/1001 \approx 0.001$ at best.
- B1 Resampling cells ignores between-person variation and treats 10,000 correlated cells as independent, so the SE is far too small.
- M1 Aggregate to one pseudobulk value per person, and permute condition labels among the 10 people: $\binom{10}{5} = 252$ labellings, enumerated exactly.
- A1 Smallest two-sided $p = 2/252 = 0.0079$.
- B1 Bootstrap people within each group (5 from 5 patients, 5 from 5 donors), recomputing the fold change; the result reflects the real replication of 10 people, so it is wider but honest.
--- model
(a) First, the cell is the wrong unit: under the null, labels are exchangeable between people, not between cells, so shuffling cells builds a null distribution with almost no variability and any donor difference looks significant. Second, a permutation p-value can never be 0, because the observed labelling is itself one of the possible labellings; with 1,000 permutations the smallest valid value is $1/1001$.
(b) Cells from one person are correlated, so the effective sample size is close to 10, not 10,000. Resampling cells reproduces only within-person variation, not between-person variation, so the interval is much too narrow.
(c) Compute a pseudobulk value (for example the normalised mean, or summed counts with a count model) per person. Permute the 10 condition labels exactly, 252 labellings, smallest two-sided $p = 2/252 = 0.0079$. For uncertainty, resample people with replacement within each group and recompute the fold change.
(d) If people vary a lot, the real evidence from 5 versus 5 is modest. The cell-level analysis was precise about the wrong quantity (these particular 10 people), whereas the question is about patients and healthy people in general, for which only 10 independent observations exist.
--- explanation
This is the single most important design point in single-cell differential expression.
:::
