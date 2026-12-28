---
id: ds.statistics-foundations.sampling-distributions-and-the-central-limit-theorem
title: Sampling distributions and the central limit theorem
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Distinguish the population distribution, the distribution of one sample, and the sampling distribution of a statistic, and explain why a statistic is itself a random variable.
- Derive the mean and standard error of the sample mean, $E[\bar X] = \mu$ and $\operatorname{SD}(\bar X) = \sigma/\sqrt{n}$, and apply the finite population correction.
- Prove the weak law of large numbers from Chebyshev's inequality and say exactly what it does and does not promise.
- State the central limit theorem precisely, with its conditions, prove it for variables with a moment generating function, and use it to approximate probabilities for means, sums and proportions.
- Judge how large $n$ must be by looking at skewness and tails, and recognise the cases where the theorem fails (infinite variance, extremes such as the maximum).
- Find the sampling distributions of the sample proportion, the sample variance and the sample median, and use the delta method for smooth functions of a mean.
- Simulate sampling distributions in Python and use them to check every approximation in this lesson.
- Apply these ideas to averages of counts across cells, the basis of pseudobulk analysis in genomics.

# Prerequisites
- Expectation and variance, with $E[aX + b] = aE[X] + b$ and $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ for independent $X$ and $Y$ (the lesson on probability, expectation, variance and limit theorems).
- The binomial, Poisson, normal and negative binomial distributions, standardising with $Z = (X - \mu)/\sigma$, and the continuity correction (the previous lesson).
- Descriptive statistics: the sample mean, sample variance with divisor $n - 1$, skewness and quantiles.
- Taylor series for $e^x$ and $\ln(1 + x)$, and the limit $(1 + x/n)^n \to e^x$.

# Why sampling distributions matter
Almost every number a data scientist reports is computed from a sample: the mean expression of a gene across 300 cells, the proportion of patients who respond, the average time a user spends on a page. The number you get depends on which units happened to land in your sample. Draw a different sample and you get a different number. So before you can say what a number tells you about the world, you need to know how much it would wobble if you repeated the whole study.

That wobble has a name. The **sampling distribution** of a statistic is the distribution of values the statistic would take over all possible samples of the same size from the same population. Its spread, the **standard error**, is the single most important number in inferential statistics: confidence intervals are built from it, hypothesis tests compare effects with it, and sample sizes are chosen to shrink it.

Two theorems make sampling distributions tractable.

1. **The law of large numbers** says the sample mean settles down on the population mean as $n$ grows. It is the reason averaging works at all.
2. **The central limit theorem** says that, for large $n$, the sample mean is approximately normally distributed, whatever the shape of the population, as long as the population has a finite variance. It is the reason the normal distribution is everywhere, and the reason you can compute a confidence interval for the mean of skewed, lumpy, count-valued data using the same $1.96$ as for heights.

Together they turn "I have one sample" into "I know roughly how far my estimate is likely to be from the truth". The next lesson, on estimation and confidence intervals, builds directly on this one; hypothesis testing and multiple testing build on both.

In university data science courses (MIT 18.05, Berkeley Data 8 and similar) the central limit theorem is examined in three ways: as a calculation (approximate a probability for a mean or a sum), as a concept (what exactly converges, and to what), and as a judgement (is $n$ large enough here, and what would go wrong if it were not). This lesson trains all three.

Pause and predict: a population is extremely right-skewed, like the incomes in a country or the counts of a lowly expressed gene. You take many samples of size 50 and compute the mean of each. Will the histogram of those 50-observation means be skewed like the population, perfectly symmetric, or something in between?

# Statistics, samples and sampling distributions
Three distributions are easily confused, and keeping them apart is half the battle.

- The **population distribution** describes one randomly chosen unit: the heights of all adults, the UMI counts of a gene across all cells of a type. Its mean is $\mu$ and its standard deviation is $\sigma$. These are **parameters**: fixed but usually unknown.
- The **distribution of a sample** (the empirical distribution) is the histogram of the $n$ values you actually observed. As $n$ grows it looks more and more like the population distribution. It does **not** become normal unless the population is normal.
- The **sampling distribution of a statistic** describes the value of a summary, such as the sample mean $\bar X$, across repeated samples. It is a distribution of means, not of individuals.

**A statistic** is any function of the sample, $T = t(X_1, \dots, X_n)$: the mean, the median, the maximum, the proportion of zeros. Before the data are collected the $X_i$ are random variables, so $T$ is a random variable too, with its own distribution. After the data are collected you have one realised value $t$, a single draw from that sampling distribution.

**The standard model: independent and identically distributed.** Throughout this lesson the sample $X_1, \dots, X_n$ is **iid**: each $X_i$ has the population distribution, and they are independent of one another. This models sampling with replacement, or sampling without replacement from a population much larger than the sample. It fails when units are clustered (several cells from the same donor, several measurements on the same patient), and then the formulas below overstate how much information you have. This failure is one of the most important practical lessons in genomics, and we return to it in the section on averages of counts.

**The thought experiment.** Imagine a machine that draws a fresh sample of size $n$ from the population, computes $T$, writes it down, and repeats a million times. The histogram of the million values is the sampling distribution. You never run this machine on a real population, because you have one sample. But you can run it on a computer for a population you specify, which is exactly what simulation does, and theory tells you what the machine would produce without running it.

A concrete example. Let the population be the outcome of one fair die, values 1 to 6 with equal probability, so $\mu = 3.5$ and $\sigma^2 = 35/12 \approx 2.917$. The population distribution is flat. Take samples of size 2 and compute the mean: the possible means run from 1 to 6 in steps of 0.5, and their distribution is a triangle peaking at 3.5, because there are more ways to average 3.5 than 1. Take samples of size 10 and the distribution of means is already bell-shaped and much narrower. The population did not change; only the statistic and the sample size did.

Pause and predict: if you double the sample size, does the population standard deviation change? Does the standard deviation of the sample mean change?

# The sample mean: expectation and standard error
Let $X_1, \dots, X_n$ be iid with mean $\mu$ and variance $\sigma^2$, and let $\bar X = \frac{1}{n}\sum_{i=1}^n X_i$.

**The mean of the sample mean.** By linearity of expectation, which needs no independence,
$$E[\bar X] = \frac{1}{n}\sum_{i=1}^n E[X_i] = \frac{1}{n}\cdot n\mu = \mu.$$
So $\bar X$ is **unbiased** for $\mu$: on average over repeated samples it hits the target.

**The variance of the sample mean.** Variance scales by the square of a constant, and for independent variables variances add:
$$\operatorname{Var}(\bar X) = \frac{1}{n^2}\operatorname{Var}\!\left(\sum_{i=1}^n X_i\right) = \frac{1}{n^2}\sum_{i=1}^n \operatorname{Var}(X_i) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n}.$$
Taking square roots,
$$\operatorname{SD}(\bar X) = \frac{\sigma}{\sqrt{n}}.$$
This standard deviation of a statistic is called its **standard error** (SE). When $\sigma$ is unknown, as it almost always is, you estimate the standard error by $s/\sqrt{n}$, where $s$ is the sample standard deviation; that estimate is also loosely called the standard error.

**The square-root law.** The standard error falls like $1/\sqrt{n}$, not $1/n$. To halve it you need four times the data; to make it ten times smaller you need a hundred times the data. This is the most expensive fact in science. It explains why polls of 1,000 people are common and polls of 100,000 are rare (a hundredfold cost for a tenfold gain in precision), and why sequencing a sample ever more deeply gives diminishing returns.

**Where independence entered.** Only the variance step used independence, through $\operatorname{Var}(\sum X_i) = \sum \operatorname{Var}(X_i)$. With correlation, the general formula is
$$\operatorname{Var}\!\left(\sum X_i\right) = \sum_i \operatorname{Var}(X_i) + \sum_{i \ne j}\operatorname{Cov}(X_i, X_j).$$
If every pair has correlation $\rho$, this becomes $n\sigma^2 + n(n-1)\rho\sigma^2$, and
$$\operatorname{Var}(\bar X) = \frac{\sigma^2}{n}\big(1 + (n - 1)\rho\big).$$
Even a small positive correlation is ruinous for large $n$: with $\rho = 0.1$ and $n = 1000$, the variance is $100.9$ times larger than the iid formula claims, and as $n \to \infty$ it tends to $\rho\sigma^2$, not zero. Extra samples that are copies of one another add almost nothing. The factor $1 + (n - 1)\rho$ is called the **design effect** in survey statistics.

**The sum.** For $S_n = X_1 + \dots + X_n = n\bar X$,
$$E[S_n] = n\mu, \qquad \operatorname{Var}(S_n) = n\sigma^2, \qquad \operatorname{SD}(S_n) = \sigma\sqrt{n}.$$
The sum's spread **grows** like $\sqrt{n}$ while the mean's **shrinks** like $1/\sqrt{n}$. Both are the same fact: the sum grows like $n$ but its spread only like $\sqrt{n}$, so relative to its size the sum becomes more and more predictable.

**The finite population correction.** If you sample $n$ units **without** replacement from a finite population of size $N$, the draws are slightly negatively correlated (once you have drawn a tall person, the rest of the population is a little shorter on average). The exact result is
$$\operatorname{Var}(\bar X) = \frac{\sigma^2}{n}\cdot\frac{N - n}{N - 1},$$
where $\sigma^2$ is the population variance with divisor $N$. The square root of the extra factor, $\sqrt{(N - n)/(N - 1)}$, is the **finite population correction** (FPC). When $n = N$ it is zero, as it should be: sample everyone and there is no sampling error. For $N = 500$ and $n = 100$ the FPC is $\sqrt{400/499} \approx 0.895$, so the standard error is about 10% smaller than the iid formula. When $n$ is under about 5% of $N$, the correction is negligible and is usually ignored.

::: viz plot x=-3:3 y=0:4.2 | The flat-looking curve is the population density, normal with standard deviation s. The tall curve is the sampling distribution of the mean of n observations, with standard deviation $s/\sqrt{n}$. Drag n from 1 to 4: the peak doubles in height and the width halves. Now drag n from 4 to 16: it halves again. Notice that each halving of the width costs four times the data, and that changing s stretches both curves together.
y = exp(-x^2/(2*s^2))/(s*sqrt(2*pi))
y = sqrt(n)*exp(-n*x^2/(2*s^2))/(s*sqrt(2*pi))
param n = 1 [1, 100]
param s = 1 [0.5, 2]
:::

Pause and predict: a lab measures a protein level with standard deviation 12 units between subjects. How many subjects are needed to bring the standard error of the mean down to 2 units?

(Answer: $12/\sqrt{n} = 2$ gives $\sqrt{n} = 6$, so $n = 36$.)

# The law of large numbers
The standard error formula already suggests that $\bar X$ concentrates around $\mu$. The **weak law of large numbers** makes that precise.

**Theorem (weak law of large numbers).** If $X_1, X_2, \dots$ are iid with mean $\mu$ and finite variance $\sigma^2$, then for every $\varepsilon > 0$,
$$P\big(|\bar X_n - \mu| \ge \varepsilon\big) \to 0 \quad \text{as } n \to \infty.$$
This mode of convergence is called **convergence in probability**, written $\bar X_n \xrightarrow{p} \mu$.

**Chebyshev's inequality first.** For any random variable $Y$ with mean $m$ and finite variance $v$, and any $k > 0$,
$$P(|Y - m| \ge k) \le \frac{v}{k^2}.$$
*Proof.* Let $A$ be the event $|Y - m| \ge k$. On $A$, $(Y - m)^2 \ge k^2$; off $A$, $(Y - m)^2 \ge 0$. So $(Y - m)^2 \ge k^2 \mathbf{1}_A$ always. Take expectations: $v = E[(Y - m)^2] \ge k^2 P(A)$. Divide by $k^2$. $\blacksquare$

**Proof of the weak law.** Apply Chebyshev to $Y = \bar X_n$, with mean $\mu$ and variance $\sigma^2/n$:
$$P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0. \qquad \blacksquare$$

The proof is two lines, but it gives a usable, if crude, bound. With $\sigma = 2$, $n = 400$ and $\varepsilon = 0.25$, Chebyshev guarantees $P(|\bar X - \mu| \ge 0.25) \le 4/(400 \times 0.0625) = 0.16$. The normal approximation, which we are about to justify, gives $2\Phi(-0.25\sqrt{400}/2) = 2\Phi(-2.5) \approx 0.0124$, much smaller. Chebyshev is valid for every distribution with that variance, so it must allow for the worst case; the central limit theorem uses more information about the shape of $\bar X$ and is far sharper.

**What the law does not say.** It is often misread as a law of "balancing out". It does not say that after a run of heads, tails become more likely: the coin has no memory, and each toss is still 50:50. What happens is **dilution**, not correction. If the first 10 tosses gave 8 heads, the expected number of heads in 1,010 tosses is $8 + 500 = 508$, a proportion of $0.503$. The excess of 3 heads does not disappear; it just becomes a negligible fraction of a much larger total. In fact the expected absolute difference between the number of heads and half the number of tosses grows like $\sqrt{n}$. The **proportion** converges; the **count** of excess heads does not. Believing otherwise is the **gambler's fallacy**.

**Conditions.** The weak law actually holds whenever $E|X| < \infty$ (a finite mean), even with infinite variance; the finite variance just makes the Chebyshev proof easy. The **strong law of large numbers** says more: $\bar X_n \to \mu$ with probability 1, meaning that almost every infinite sequence of draws has running means that converge. The difference between the weak and strong law is subtle and rarely matters in applied work. What does matter is the case with **no** finite mean, such as the Cauchy distribution, where the running mean never settles at all (we will see this in the section on how fast the theorem kicks in).

**Why simulation works.** The law of large numbers is the justification for Monte Carlo methods. To estimate any expectation $E[g(X)]$, draw many independent copies and average $g$; to estimate a probability $P(X \in A)$, average the indicator $\mathbf{1}_{X \in A}$. Every simulation check in this lesson is an application of the law, and the central limit theorem then tells you its precision: a probability estimated from $R$ simulations has standard error $\sqrt{p(1 - p)/R}$.

# The central limit theorem
The law of large numbers says $\bar X_n - \mu \to 0$. That is not very informative on its own: it says the error vanishes but not how it is distributed on the way. The central limit theorem zooms in. Since the error has size about $\sigma/\sqrt{n}$, multiply it by $\sqrt{n}/\sigma$ to keep it at a fixed scale, and ask what shape is left.

**Theorem (central limit theorem, Lindeberg and Lévy).** Let $X_1, X_2, \dots$ be iid with mean $\mu$ and finite, non-zero variance $\sigma^2$. Then
$$Z_n = \frac{\bar X_n - \mu}{\sigma/\sqrt{n}} = \frac{S_n - n\mu}{\sigma\sqrt{n}}$$
converges in distribution to $N(0, 1)$: for every real $z$,
$$P(Z_n \le z) \to \Phi(z) \quad \text{as } n \to \infty.$$

Three things are worth reading carefully.

1. **What converges** is the distribution of the standardised mean, not the data. The individual $X_i$ keep their skewed or discrete population distribution forever.
2. **The conditions** are only iid and finite variance. The population can be discrete, skewed, bimodal or bounded. Versions of the theorem relax "identically distributed" (Lindeberg's condition: no single variable dominates the sum) and "independent" (weak dependence, as in time series), but finite variance cannot simply be dropped.
3. **It is a limit theorem.** It says nothing about any particular $n$. Whether $n = 30$ is "large" depends on the population, which is the subject of the next section.

In practice we use it as the approximation
$$\bar X \approx N\!\left(\mu, \frac{\sigma^2}{n}\right), \qquad S_n \approx N(n\mu, n\sigma^2), \qquad \hat p \approx N\!\left(p, \frac{p(1-p)}{n}\right),$$
where the last line treats a proportion as the mean of Bernoulli indicators.

**Intuition one: many small independent pushes.** Each observation pushes the sum up or down a little. When many independent pushes are added, the particular shape of each push washes out, because extreme totals need many pushes to go the same way, and the number of ways of doing that is small compared with the number of ways of mixing ups and downs. The binomial is the clearest picture: a single Bernoulli is two spikes, but $B(n, p)$, the sum of $n$ of them, is a bell for large $n$.

::: viz distribution dist=binomial n=10 p=0.1 a=0 b=2 | $B(10, 0.1)$ is the sum of 10 Bernoulli(0.1) indicators, a strongly right-skewed shape with skewness 0.84. Raise n to 30, then 100, keeping p = 0.1: the skewness falls to 0.49 and then 0.27, and the shape becomes a bell centred on np. Then set p = 0.5 and notice that a symmetric population needs far fewer terms before the sum looks normal.
:::

**Intuition two: the normal is a fixed point.** The sum of two independent normals is normal. So if sums of many terms settle on any shape at all after standardising, the normal is the natural candidate: standardising a sum of two independent copies of a normal returns the same normal. The central limit theorem says that the normal is not just a fixed point but an attracting one, for every starting distribution with finite variance.

**Intuition three: moments.** Standardising fixes the mean at 0 and the variance at 1. The next shape descriptor, skewness, is divided by $\sqrt{n}$ when you average $n$ iid variables (proved in the next section), and the excess kurtosis by $n$. So every feature of shape beyond the variance is ground down towards the values of the normal, which has skewness 0 and excess kurtosis 0.

**A proof for variables with a moment generating function.** The full theorem needs characteristic functions, but the idea is clearest with the **moment generating function** (mgf) $M_X(t) = E[e^{tX}]$. Two facts are needed: the mgf of a sum of independent variables is the product of their mgfs, and if $M_{Z_n}(t) \to M_Z(t)$ for all $t$ near 0, then $Z_n$ converges in distribution to $Z$ (the continuity theorem, whose proof is beyond the course). The mgf of $N(0, 1)$ is $e^{t^2/2}$.

::: viz steps | Step through the mgf proof of the central limit theorem. Watch which term of the Taylor series survives, and notice exactly where the finite variance is used.
**Set up.** Let $Y_i = (X_i - \mu)/\sigma$, so $E[Y_i] = 0$ and $E[Y_i^2] = 1$. Then $Z_n = \dfrac{1}{\sqrt{n}}\sum_{i=1}^n Y_i$. Let $M(t) = E[e^{tY}]$ be the common mgf of the $Y_i$.
--- step
**Product of mgfs.** By independence, $M_{Z_n}(t) = E\!\left[\prod_i e^{tY_i/\sqrt{n}}\right] = \prod_i E\!\left[e^{tY_i/\sqrt{n}}\right] = \left[M\!\left(\dfrac{t}{\sqrt{n}}\right)\right]^n$.
--- step
**Taylor expand near 0.** $M(s) = 1 + sE[Y] + \dfrac{s^2}{2}E[Y^2] + o(s^2) = 1 + \dfrac{s^2}{2} + o(s^2)$. The linear term vanishes because $E[Y] = 0$, and the quadratic term is $s^2/2$ because $E[Y^2] = 1$: this is where the finite variance is used.
--- step
**Substitute $s = t/\sqrt{n}$.** $M_{Z_n}(t) = \left[1 + \dfrac{t^2}{2n} + o\!\left(\dfrac{1}{n}\right)\right]^n$.
--- step
**Take the limit.** Using $(1 + a_n/n)^n \to e^a$ whenever $a_n \to a$, with $a_n = t^2/2 + n\cdot o(1/n) \to t^2/2$, we get $M_{Z_n}(t) \to e^{t^2/2}$.
--- step
**Conclude.** $e^{t^2/2}$ is the mgf of $N(0, 1)$, so by the continuity theorem $Z_n$ converges in distribution to $N(0, 1)$. Every detail of the original distribution beyond its mean and variance sat in the $o(s^2)$ term and was crushed by the limit. $\blacksquare$
:::

The proof shows why the normal is universal: only the first two moments survive. It also shows the role of the finite variance, which provides the quadratic term. (Distributions such as the Cauchy have no mgf and no variance; the proof has nothing to expand.)

**Using the theorem: a first calculation.** Battery lifetimes have mean 40 hours and standard deviation 6 hours, with an unknown, probably skewed, distribution. For a sample of 36 batteries, the standard error of the mean is $6/\sqrt{36} = 1$ hour, and the central limit theorem gives $\bar X \approx N(40, 1^2)$. So $P(\bar X > 41.5) \approx P(Z > 1.5) = 0.0668$, while a single battery lasting over 41.5 hours is not unusual at all.

::: viz distribution dist=normal mu=40 sigma=1 a=41.5 b=46 | The approximate sampling distribution of the mean lifetime of 36 batteries, $N(40, 1^2)$, with $P(\bar X > 41.5)$ shaded: it reads 0.0668, the answer in Worked example 1. Change sigma to 6, the population standard deviation, and see how ordinary 41.5 hours is for a single battery. Then set sigma to 0.5 (the standard error for 144 batteries) and watch the shaded area all but vanish.
:::

Pause and predict: a fair die is rolled 100 times. Using only the mean $3.5$ and variance $35/12$ of a single roll, what is the standard deviation of the total?

(Answer: $\sqrt{100 \times 35/12} \approx 17.08$.)

# How fast does the central limit theorem kick in?
Textbooks often say "$n \ge 30$ is large enough". That rule is a rough guide for moderately skewed populations, not a theorem, and it can be badly wrong in both directions.

**Symmetric populations converge fast.** If the population is symmetric, the skewness of $\bar X$ is already zero, and the remaining discrepancy is in the tails (kurtosis), which shrinks like $1/n$. The mean of 12 uniform variables is so close to normal that it was once used to generate normal random numbers.

**Skewness of a mean.** Let $\gamma = E[(X - \mu)^3]/\sigma^3$ be the population skewness. Third central moments of independent variables add, just like variances (expand the cube; every cross term contains a factor $E[X_i - \mu] = 0$). So
$$E\big[(S_n - n\mu)^3\big] = n\,E[(X - \mu)^3] = n\gamma\sigma^3,$$
and the skewness of $S_n$, which is also that of $\bar X$, is
$$\frac{n\gamma\sigma^3}{(\sigma\sqrt{n})^3} = \frac{\gamma}{\sqrt{n}}.$$
**Averaging divides skewness by $\sqrt{n}$.** This gives a practical rule: if you want the skewness of the mean below some level $g_0$, you need $n \ge (\gamma/g_0)^2$. The exponential distribution has $\gamma = 2$, so a mean of 25 exponentials still has skewness $0.4$, and you need $n = 100$ to bring it down to $0.2$. A Poisson count with mean $\lambda$ has skewness $1/\sqrt{\lambda}$; a gene with mean 0.1 UMIs per cell has skewness about 3.16 per cell, so averaging over 250 cells is needed to reach skewness 0.2.

::: viz plot x=1:200 y=0:2 | The curve is the skewness of a mean of n observations, $\gamma/\sqrt{n}$, and the flat line marks a skewness of 0.2. With g = 2 (the exponential) the curve meets the line at n = 100. Drag g to 0.5 for a mildly skewed population and see that a few dozen observations suffice; drag g to 4 and see that even 200 is not enough, which is why "n at least 30" is only a rule of thumb.
y = g/sqrt(x)
y = 0.2
param g = 2 [0, 6]
:::

**The tails converge slowest of all.** The theorem guarantees that $P(Z_n \le z) - \Phi(z) \to 0$ uniformly in $z$, and the **Berry-Esseen theorem** bounds the error by $C\rho/(\sigma^3\sqrt{n})$, where $\rho = E|X - \mu|^3$ and $C < 0.48$. But this is an absolute error. For a tail probability that is itself small, a small absolute error is a large relative one. Take $\bar X$, the mean of $n$ independent Exp(1) variables, for which $\mu = \sigma = 1$, and the exact distribution is known (a gamma). Compare the exact $P(\bar X > 1.5)$ with the normal approximation $P(Z > 0.5\sqrt{n})$:

| $n$ | skewness of $\bar X$ | exact | normal approximation | ratio |
|---|---|---|---|---|
| 10 | 0.63 | 0.0699 | 0.0569 | 1.2 |
| 30 | 0.37 | 0.00734 | 0.00308 | 2.4 |
| 100 | 0.20 | $5.9 \times 10^{-6}$ | $2.9 \times 10^{-7}$ | 21 |

The approximation in the middle of the distribution improves with $n$, but far out in the right tail it gets **relatively worse**, because the event "$\bar X > 1.5$" moves further into the tail as $n$ grows. The moral: the central limit theorem is excellent for central probabilities and 95% intervals, and unreliable for extreme tail probabilities such as the tiny p-values reported in genome-wide studies. The asymmetry also matters: with $n = 10$, the normal approximation gives the same probability, 0.0569, for $\bar X > 1.5$ and $\bar X < 0.5$, but the exact values are 0.0699 and 0.0318. A right-skewed population makes the mean more likely to overshoot than undershoot by the same amount.

**When the theorem fails: infinite variance.** The standard Cauchy distribution, with density $1/(\pi(1 + x^2))$, is symmetric and bell-shaped, but its tails are so heavy that it has no mean and no variance. Its characteristic function is $e^{-|t|}$, so the mean of $n$ iid Cauchy variables has characteristic function $(e^{-|t|/n})^n = e^{-|t|}$: **the average of $n$ Cauchy variables has exactly the same Cauchy distribution as one of them.** Averaging achieves nothing. Plot the running mean of Cauchy draws and it jumps whenever a huge value arrives, forever. Real data with power-law tails (file sizes, city populations, wealth, some network degree distributions) behave like this to a lesser extent: their means converge, but painfully slowly and erratically. When tails are heavy, the median is a much more stable summary.

**When the theorem does not apply: extremes.** The theorem is about sums. Statistics that are not driven by sums, such as the maximum, have different limits. For $n$ uniform variables on $(0, 1)$, the maximum $M_n$ satisfies $P(n(1 - M_n) > t) = (1 - t/n)^n \to e^{-t}$, an exponential, not a normal (this is the stretch problem). Extreme value theory, not the central limit theorem, governs the largest flood, the highest expression in a cell population, or the longest run.

# Sampling distributions of other statistics
**The sample proportion.** If $X_i$ are Bernoulli($p$), the sample proportion is $\hat p = \bar X$, with
$$E[\hat p] = p, \qquad \operatorname{SE}(\hat p) = \sqrt{\frac{p(1 - p)}{n}}.$$
Exactly, $n\hat p \sim B(n, p)$; approximately, $\hat p \approx N(p, p(1-p)/n)$, adequate when $np$ and $n(1 - p)$ are both at least about 10. The standard error is largest at $p = 1/2$, where it equals $1/(2\sqrt{n})$, which gives the pollster's rule: a sample of 1,000 has a standard error of at most $0.0158$, so a 95% margin of error of about $\pm 3$ percentage points.

**The sample variance.** With $S^2 = \frac{1}{n - 1}\sum (X_i - \bar X)^2$, it is a standard result (proved in the next lesson) that $E[S^2] = \sigma^2$ for any population with finite variance. Its sampling distribution depends heavily on the population's tails. For a **normal** population there is an exact result:
$$\frac{(n - 1)S^2}{\sigma^2} \sim \chi^2_{n - 1},$$
the chi-squared distribution with $n - 1$ degrees of freedom, which has mean $n - 1$ and variance $2(n - 1)$. Hence $\operatorname{Var}(S^2) = \frac{\sigma^4}{(n - 1)^2}\cdot 2(n - 1) = \frac{2\sigma^4}{n - 1}$. For $\sigma^2 = 4$ and $n = 11$ this is $2 \times 16/10 = 3.2$, so the standard error of $S^2$ is about $1.79$ around a true value of 4: sample variances from small samples are very noisy. For heavy-tailed populations, $\operatorname{Var}(S^2)$ is larger still, because it depends on the fourth moment: in general $\operatorname{Var}(S^2) = \frac{\sigma^4}{n}\left(\kappa - \frac{n - 3}{n - 1}\right)$, where $\kappa = E[(X - \mu)^4]/\sigma^4$ is the kurtosis (3 for the normal, which recovers $2\sigma^4/(n - 1)$).

**The sample median.** For a continuous population with median $m$ and density $f(m) > 0$ at the median, the sample median $\tilde X$ satisfies
$$\tilde X \approx N\!\left(m, \frac{1}{4nf(m)^2}\right).$$
The idea of the proof: $\tilde X \le x$ exactly when at least half the sample is at most $x$, and the number of observations below $x$ is binomial with probability $F(x)$; apply the normal approximation to that binomial and linearise $F$ near $m$ using $F(x) \approx \tfrac12 + f(m)(x - m)$. For a normal population, $f(m) = 1/(\sigma\sqrt{2\pi})$, so
$$\operatorname{SE}(\tilde X) \approx \sqrt{\frac{2\pi\sigma^2}{4n}} = \sqrt{\frac{\pi}{2}}\cdot\frac{\sigma}{\sqrt{n}} \approx 1.2533\,\frac{\sigma}{\sqrt{n}}.$$
For normal data the median is about 25% noisier than the mean, and its **relative efficiency** is $(\sigma^2/n)/(\pi\sigma^2/2n) = 2/\pi \approx 0.637$: the median of 157 observations is about as precise as the mean of 100. For heavy-tailed populations the ranking reverses. For the Cauchy, the mean is useless while the median has standard error $\pi/(2\sqrt{n})$ (the Cauchy density at its median is $1/\pi$).

**Smooth functions of a mean: the delta method.** Often the quantity of interest is a function of a mean, such as $\log \bar X$ (a log fold change), $1/\bar X$ (a rate) or $\sqrt{\bar X}$. If $\bar X \approx N(\mu, \sigma^2/n)$ and $g$ is differentiable with $g'(\mu) \ne 0$, a first-order Taylor expansion $g(\bar X) \approx g(\mu) + g'(\mu)(\bar X - \mu)$ gives
$$g(\bar X) \approx N\!\left(g(\mu), \frac{g'(\mu)^2\sigma^2}{n}\right).$$
This is the **delta method**. For $g = \log$, $g'(\mu) = 1/\mu$, so $\operatorname{SE}(\log \bar X) \approx \frac{\sigma}{\mu\sqrt{n}}$, the coefficient of variation divided by $\sqrt{n}$. The approximation needs $\bar X$ to stay well away from regions where $g$ curves sharply (for the log, well away from zero).

Pause and predict: for normal data, which has the smaller standard error, the mean of 100 observations or the median of 150?

# Exact results for normal samples
When the population itself is normal, the sampling distributions are exact for every $n$, not just approximate. Three facts underpin the $t$ and chi-squared methods of the next lesson.

1. **The mean is exactly normal.** A sum of independent normals is normal, so $\bar X \sim N(\mu, \sigma^2/n)$ exactly.
2. **The variance is scaled chi-squared.** $(n - 1)S^2/\sigma^2 \sim \chi^2_{n - 1}$. The chi-squared distribution with $k$ degrees of freedom is the distribution of $Z_1^2 + \dots + Z_k^2$ for independent standard normals. The degrees of freedom are $n - 1$, not $n$, because the deviations $X_i - \bar X$ satisfy one linear constraint (they sum to zero), so they live in an $(n - 1)$-dimensional space.
3. **They are independent.** For normal samples, $\bar X$ and $S^2$ are independent random variables. This is surprising (both are computed from the same data) and it characterises the normal: for no other population are the sample mean and variance independent. For a right-skewed population, samples with a large mean tend to have a large variance too.

**Student's $t$.** Combining the three facts,
$$T = \frac{\bar X - \mu}{S/\sqrt{n}} = \frac{(\bar X - \mu)/(\sigma/\sqrt{n})}{\sqrt{S^2/\sigma^2}} \sim t_{n - 1}.$$
The numerator is standard normal, the denominator is the square root of an independent $\chi^2_{n-1}/(n-1)$, and that ratio is the definition of the $t$ distribution with $n - 1$ degrees of freedom. Replacing the unknown $\sigma$ by $S$ adds extra uncertainty, so $t$ has heavier tails than the normal: the 0.975 quantile is $2.776$ for 4 degrees of freedom and $2.262$ for 9, against $1.960$ for the normal. As $n$ grows, $S \to \sigma$ and $t_{n-1} \to N(0, 1)$.

**For non-normal populations,** the central limit theorem still makes $\bar X$ approximately normal, and $S \to \sigma$ by the law of large numbers, so $T$ is approximately $N(0, 1)$ for large $n$ (this combination is justified by Slutsky's theorem: if $A_n \to A$ in distribution and $B_n \to b$ in probability, then $A_n/B_n \to A/b$). The $t$ procedures are therefore robust to non-normality for moderate $n$ when the population is not too skewed, but the chi-squared result for $S^2$ is not robust at all, because it depends on the kurtosis.

# Simulating sampling distributions in Python
Simulation is the most reliable way to see a sampling distribution, and the way to check any approximation before trusting it. The recipe is always the same: choose a population, draw many samples of size $n$ as the rows of a matrix, compute the statistic along each row, and study the resulting values.

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(2026)
R, n = 100_000, 10

# 100,000 samples of size 10 from Exp(1), one sample per row
X = rng.exponential(scale=1.0, size=(R, n))
means = X.mean(axis=1)

print(round(means.mean(), 3))            # close to mu = 1
print(round(means.std(ddof=1), 3))       # close to sigma/sqrt(n) = 0.316
print(round(stats.skew(means), 2))       # close to 2/sqrt(10) = 0.63

# Compare the simulated tail with the exact gamma and the CLT approximation
sim = (means > 1.5).mean()
exact = stats.gamma(a=n, scale=1/n).sf(1.5)
clt = stats.norm.sf(0.5 * np.sqrt(n))
print(round(sim, 4), round(exact, 4), round(clt, 4))   # 0.0688 0.0699 0.0569
```

Three points of technique matter. First, `ddof=1` gives the divisor $n - 1$; NumPy's default `ddof=0` divides by $n$, while pandas defaults to `ddof=1`, a common source of small discrepancies. Second, the simulation itself has error: with $R = 100{,}000$ the estimate of a probability near 0.07 has standard error $\sqrt{0.07 \times 0.93/100000} \approx 0.0008$, so the simulated value (0.0688 with this seed) lies within about 1.4 Monte Carlo standard errors of the exact 0.0699, while the normal approximation's 0.0569 is about 16 standard errors away: the simulation clearly confirms that the approximation is off. Third, put samples in rows and use `axis=1`; vectorised NumPy is hundreds of times faster than a Python loop.

**Exact sampling distributions by convolution.** For discrete populations you can compute the exact distribution of a sum by repeated convolution of the probability mass function, which is a useful check on the continuity-corrected normal approximation.

```python
import numpy as np
from scipy import stats

pmf = np.ones(6) / 6                 # one fair die, faces 1 to 6
dist = np.array([1.0])
for _ in range(100):
    dist = np.convolve(dist, pmf)    # index k now means a total of k + 100

exact = dist[370 - 100:].sum()       # P(total >= 370)
sd = np.sqrt(100 * 35 / 12)
approx = stats.norm.sf((369.5 - 350) / sd)
print(round(exact, 4), round(approx, 4))    # 0.1269 0.1268
```

**Seeing the law of large numbers fail.** The running mean of Cauchy draws never settles, in contrast to the running mean of normal draws.

```python
import numpy as np

rng = np.random.default_rng(7)
n = np.arange(1, 100_001)
normal_run = np.cumsum(rng.normal(size=n.size)) / n
cauchy_run = np.cumsum(rng.standard_cauchy(size=n.size)) / n
for k in [100, 1_000, 10_000, 100_000]:
    print(k, round(normal_run[k - 1], 3), round(cauchy_run[k - 1], 3))
```

Run it with several seeds: the normal column shrinks towards 0 roughly like $1/\sqrt{k}$, while the Cauchy column wanders and jumps, because occasional enormous draws dominate the sum.

# Averages of counts across cells
Single-cell RNA sequencing gives a count of unique molecular identifiers (UMIs) for each gene in each cell. Individual counts are small, discrete, full of zeros and far from normal; a typical gene might have a mean of 0.5 UMIs per cell. Yet many analyses work with **averages across cells**: the mean expression of a gene in a cluster, or the **pseudobulk** profile obtained by summing counts over all cells of a type from one donor. Sampling theory tells you what those averages are worth.

**The standard error of a cluster mean.** If the count of a gene in a cell is negative binomial with mean $\mu$ and dispersion parameter $r$ (variance $\mu + \mu^2/r$, as in the previous lesson), and cells are independent, then the mean over $n$ cells has standard error $\sqrt{(\mu + \mu^2/r)/n}$. With $\mu = 0.5$, $r = 0.2$ and $n = 200$ cells, the variance per cell is $0.5 + 1.25 = 1.75$ and the standard error is $\sqrt{1.75/200} \approx 0.0935$, about 19% of the mean. The skewness per cell is large, but averaging 200 cells divides it by $\sqrt{200} \approx 14$, so the cluster mean is close to normal even though no single count is.

```python
import numpy as np

rng = np.random.default_rng(11)
mu, r, n, R = 0.5, 0.2, 200, 20_000
p = r / (r + mu)                       # NumPy's negative_binomial(n=r, p) has mean r(1-p)/p = mu
counts = rng.negative_binomial(r, p, size=(R, n))
cluster_means = counts.mean(axis=1)
print(round(counts.var(), 2))                      # about 1.75 per cell
print(round(cluster_means.std(ddof=1), 4))         # about 0.0935
print(round(np.sqrt((mu + mu**2 / r) / n), 4))     # 0.0935
```

**The log of a mean.** Fold changes are usually reported on a log scale. By the delta method, $\operatorname{SE}(\log \bar X) \approx \sqrt{1.75/200}/0.5 \approx 0.187$ for the example above, so the log mean is known to within about $\pm 0.37$ (two standard errors) on the natural-log scale. Genes with lower means have larger coefficients of variation and noisier log means, which is one reason why fold changes of lowly expressed genes are shrunk towards zero by methods such as DESeq2.

**The trap: cells are not the independent unit.** The calculation above treated 200 cells as 200 independent draws. In a real experiment, cells come from a handful of donors, and cells from one donor share that donor's genetics, environment and sample handling. They are correlated, and the design-effect formula from the section on the sample mean applies: with within-donor correlation $\rho$, the true variance of a mean over $n$ cells from one donor is inflated by $1 + (n - 1)\rho$, and as $n$ grows it plateaus at the between-donor variance. Adding cells cannot reduce uncertainty about differences between donors; only adding donors can. Treating cells as independent replicates in a differential expression test across conditions is called **pseudoreplication**, and it produces wildly overconfident p-values. The recommended remedy (Squair et al. 2021; Heumos et al. 2023) is to sum counts within each donor and cell type to form pseudobulk samples, then compare donors with bulk methods such as edgeR or DESeq2, so that the unit of replication is the donor.

This is the most valuable practical lesson of sampling theory for genomics: the $\sqrt{n}$ in the standard error refers to the number of **independent** units, and the first question about any data set is what those units are.

# How this is assessed
University statistics papers and data science coursework test sampling distributions in five recurring ways.

1. **Standard error calculations.** Given $\sigma$ and $n$, find $\operatorname{SE}(\bar X)$; or find $n$ to achieve a target standard error. *Method:* write $\sigma/\sqrt{n}$ and solve; remember that the answer for $n$ rounds **up**.
2. **CLT probability calculations for means, sums and proportions.** *Method:* (i) identify the statistic and state its approximate distribution with both parameters, for example "$\bar X \approx N(40, 1^2)$ by the central limit theorem since $n = 36$ is large"; (ii) standardise; (iii) use $\Phi$, with a continuity correction if the statistic is a sum of integers; (iv) answer in context.
3. **Statement and conditions.** State the theorem exactly, including iid and finite variance, and say what converges. *Method:* write the standardised form and "converges in distribution to $N(0,1)$"; never write "the data become normal".
4. **Judgement of adequacy.** Is the approximation reasonable here? *Method:* comment on skewness (divided by $\sqrt{n}$), heavy tails, discreteness (continuity correction), dependence between units, and whether the question asks about the centre or the far tail.
5. **Derivations.** Prove $E[\bar X] = \mu$ and $\operatorname{Var}(\bar X) = \sigma^2/n$, the weak law from Chebyshev, or the skewness of a mean. *Method:* state which properties (linearity, independence) each step uses; markers award a mark for naming independence where it is used.

A sixth type, increasingly common in data science modules, gives code or simulation output and asks you to interpret it: explain why a histogram of means is narrower than a histogram of data, or why a simulated probability differs from a normal approximation.

# Worked examples
::: example d1 | The mean lifetime of 36 batteries
Battery lifetimes have mean 40 hours and standard deviation 6 hours; their distribution is unknown and probably right-skewed. A quality check tests a random sample of 36 batteries. (a) State the mean and standard error of the sample mean $\bar X$. (b) Find, approximately, $P(\bar X > 41.5)$. (c) Find, approximately, $P(39 < \bar X < 41)$. (d) Explain why the central limit theorem is needed, and why it is reasonable here.
--- solution
**(a)** $E[\bar X] = \mu = 40$ hours and $\operatorname{SE}(\bar X) = \sigma/\sqrt{n} = 6/\sqrt{36} = 1$ hour.

**(b)** By the central limit theorem, since the batteries are a random sample and $n = 36$ is fairly large, $\bar X \approx N(40, 1^2)$. Then
$$P(\bar X > 41.5) \approx P\!\left(Z > \frac{41.5 - 40}{1}\right) = 1 - \Phi(1.5) = 0.0668.$$

**(c)** $P(39 < \bar X < 41) \approx \Phi(1) - \Phi(-1) = 0.6827$.

**(d)** The population is not known to be normal, so we cannot say $\bar X$ is exactly normal; the central limit theorem says it is approximately normal for large $n$. It is reasonable because lifetimes have a finite variance, the skewness of the mean is the population skewness divided by $\sqrt{36} = 6$, and the probabilities asked for are central rather than far in a tail.
:::

::: example d2 | The total of 100 dice, with and without a continuity correction
A fair die is rolled 100 times and $S$ is the total score. (a) Find the mean and standard deviation of $S$. (b) Use the central limit theorem with a continuity correction to estimate $P(S \ge 370)$. (c) The exact value, computed by convolution, is $0.1269$. Compare it with the approximation with and without the continuity correction.
--- solution
**(a)** One roll has mean $3.5$ and variance $E[X^2] - 3.5^2 = 91/6 - 49/4 = 35/12$. So $E[S] = 100 \times 3.5 = 350$ and $\operatorname{Var}(S) = 100 \times 35/12 = 291.67$, giving $\operatorname{SD}(S) = \sqrt{291.67} = 17.078$.

**(b)** $S$ is integer-valued, so $S \ge 370$ is the same event as $S > 369.5$. By the central limit theorem $S \approx N(350, 17.078^2)$, so
$$P(S \ge 370) \approx P\!\left(Z > \frac{369.5 - 350}{17.078}\right) = 1 - \Phi(1.1418) = 0.1268.$$

**(c)** With the continuity correction the approximation is $0.1268$ against the exact $0.1269$, an error of about $0.0002$. Without it, $1 - \Phi(20/17.078) = 1 - \Phi(1.1711) = 0.1208$, an error of $0.006$, thirty times larger. The correction matters because each integer total carries probability about $0.02$ here, so treating the boundary value 370 as a point rather than an interval of width 1 shifts the answer noticeably.
:::

::: example d2 | Choosing a number of cells
A gene has Poisson counts with mean $\lambda = 0.5$ UMIs per cell in a homogeneous population of cells, and cells are independent. (a) Find the standard error of the mean count over $n$ cells. (b) How many cells are needed for the standard error to be at most 5% of the true mean? (c) For that $n$, what is the skewness of the cluster mean, and is a normal approximation reasonable?
--- solution
**(a)** A Poisson count has variance $\lambda$, so $\operatorname{SE}(\bar X) = \sqrt{\lambda/n} = \sqrt{0.5/n}$.

**(b)** We need $\sqrt{\lambda/n} \le 0.05\lambda$. Squaring, $\lambda/n \le 0.0025\lambda^2$, so $n \ge \dfrac{1}{0.0025\lambda} = \dfrac{1}{0.0025 \times 0.5} = 800$. At least **800 cells**. Notice the general lesson: the required $n$ is inversely proportional to the mean, so a gene expressed ten times more weakly needs ten times as many cells for the same relative precision.

**(c)** The skewness of one Poisson count is $1/\sqrt{\lambda} = 1/\sqrt{0.5} = 1.414$; the mean of 800 has skewness $1.414/\sqrt{800} = 0.05$, which is negligible, so the normal approximation is excellent. (Equivalently, the total over 800 cells is Poisson with mean 400, which is very close to normal.) The calculation assumes independent cells; cells from a few donors would be correlated, and then more donors, not more cells, would be needed.
:::

::: example d3 | When the normal approximation misleads in the tail
Waiting times between requests to a server are independent Exp(1) random variables, measured in seconds. Let $\bar X$ be the mean of $n = 10$ waiting times. (a) Write down the normal approximation to the distribution of $\bar X$ and use it to estimate $P(\bar X > 1.5)$ and $P(\bar X < 0.5)$. (b) The exact distribution of $\bar X$ is gamma with shape 10 and scale $0.1$, which gives $P(\bar X > 1.5) = 0.0699$ and $P(\bar X < 0.5) = 0.0318$. Explain the direction of both errors. (c) For $n = 30$, the exact and approximate values of $P(\bar X > 1.5)$ are $0.00734$ and $0.00308$. Why is the relative error larger, even though $n$ has tripled?
--- solution
**(a)** An Exp(1) variable has mean 1 and variance 1, so $\bar X \approx N(1, 1/10)$, with standard error $1/\sqrt{10} = 0.3162$. Then
$$P(\bar X > 1.5) \approx 1 - \Phi\!\left(\frac{0.5}{0.3162}\right) = 1 - \Phi(1.5811) = 0.0569,$$
and by symmetry $P(\bar X < 0.5) \approx 0.0569$ too.

**(b)** The exponential has skewness 2, so $\bar X$ has skewness $2/\sqrt{10} = 0.63$: its right tail is longer than the normal's and its left tail shorter. The normal approximation, being symmetric, underestimates the right tail ($0.0569 < 0.0699$) and overestimates the left tail ($0.0569 > 0.0318$). In addition, $\bar X$ can never be negative, which squashes the left tail.

**(c)** At $n = 30$ the skewness has fallen to $2/\sqrt{30} = 0.37$, but the event $\bar X > 1.5$ is now $0.5\sqrt{30} = 2.74$ standard errors out, much further into the tail. The central limit theorem controls the **absolute** error of the cdf, which shrinks like $1/\sqrt{n}$, but the tail probability itself shrinks much faster, so the **relative** error grows: the exact value is $2.4$ times the approximation at $n = 30$, against $1.2$ times at $n = 10$. Normal approximations are reliable for central probabilities, not for extreme tails.
:::

::: example d3 | Mean or median for normal data?
Measurements are $N(\mu, \sigma^2)$ with $\sigma = 10$. (a) Find the standard error of the sample mean and the approximate standard error of the sample median for $n = 400$. (b) How many observations does the median need to match the precision of the mean of 400? (c) Explain why the comparison would reverse for data from a heavy-tailed distribution.
--- solution
**(a)** $\operatorname{SE}(\bar X) = 10/\sqrt{400} = 0.5$. The median has $\operatorname{SE} \approx 1/(2\sqrt{n}f(m))$ with $f(m) = 1/(\sigma\sqrt{2\pi})$, so $\operatorname{SE}(\tilde X) \approx \sqrt{\pi/2}\cdot\sigma/\sqrt{n} = 1.2533 \times 0.5 = 0.6267$.

**(b)** We need $\sqrt{\pi/2}\cdot 10/\sqrt{m} = 0.5$, so $m = 400 \times \pi/2 = 628.3$: about **629 observations**. The relative efficiency is $400/628.3 = 2/\pi = 0.637$. A simulation with 20,000 samples of size 100 from $N(0, 1)$ gives standard deviations of 0.1009 for the mean and 0.1248 for the median, against the theoretical $0.1$ and $0.1253$.

**(c)** The median depends only on the density near the centre, $f(m)$, while the mean's standard error depends on $\sigma$, which heavy tails inflate (or make infinite, as for the Cauchy). With heavy tails the median's standard error stays moderate while the mean's grows, so the median becomes the more efficient estimator of the centre.
:::

::: stretch | The maximum of a uniform sample is not normal
Let $X_1, \dots, X_n$ be iid uniform on $(0, 1)$ and $M_n = \max_i X_i$.
(a) Show that $P(M_n \le x) = x^n$ for $0 \le x \le 1$, and find $E[M_n]$ and $\operatorname{Var}(M_n)$.
(b) Show that $n(1 - M_n)$ converges in distribution to an Exp(1) random variable.
(c) Explain why the central limit theorem does not apply to $M_n$, and why the natural scaling here is $n$ rather than $\sqrt{n}$.
(d) A data scientist estimates the unknown upper limit $\theta$ of a uniform $(0, \theta)$ population by $\frac{n+1}{n}M_n$ rather than by $2\bar X$. Compare the standard errors of the two estimators for large $n$, and say which you would use.
--- solution
**(a)** $M_n \le x$ exactly when every $X_i \le x$, and by independence $P(M_n \le x) = \prod P(X_i \le x) = x^n$. The density is $nx^{n-1}$, so $E[M_n] = \int_0^1 nx^n\,dx = \frac{n}{n+1}$ and $E[M_n^2] = \frac{n}{n+2}$, giving
$$\operatorname{Var}(M_n) = \frac{n}{n+2} - \frac{n^2}{(n+1)^2} = \frac{n}{(n+1)^2(n+2)}.$$

**(b)** For $t \ge 0$ and $n > t$, $P(n(1 - M_n) > t) = P(M_n < 1 - t/n) = (1 - t/n)^n \to e^{-t}$, which is the survival function of Exp(1). For example, at $t = 1$ the values are $0.3277$, $0.3585$ and $0.3660$ for $n = 5, 20, 100$, approaching $e^{-1} = 0.3679$.

**(c)** The central limit theorem is about sums of many terms each contributing a little. The maximum is determined by a single observation, the largest, so there is no averaging of small contributions. Its standard deviation, from (a), is about $1/n$ rather than $1/\sqrt{n}$, which is why $n(1 - M_n)$ has a non-degenerate limit, and the limit is the skewed exponential, an extreme value distribution, not the normal.

**(d)** For a uniform $(0, \theta)$ population, $\sigma^2 = \theta^2/12$, so $\operatorname{SE}(2\bar X) = 2\theta/\sqrt{12n} = \theta/\sqrt{3n}$. By (a), scaled by $\theta$, $\operatorname{SE}\!\left(\frac{n+1}{n}M_n\right) = \frac{n+1}{n}\cdot\theta\sqrt{\frac{n}{(n+1)^2(n+2)}} = \frac{\theta}{\sqrt{n(n+2)}} \approx \frac{\theta}{n}$. Both estimators are unbiased, but the maximum-based one has a standard error of order $1/n$ against $1/\sqrt{n}$: for $n = 100$, about $0.0099\theta$ against $0.0577\theta$. Use the maximum-based estimator, provided the uniform model is trustworthy, because it is extremely sensitive to a single outlier above $\theta$.
:::

# Common mistakes
- **Saying the data become normal.** The central limit theorem is about the sampling distribution of the mean (or sum). A histogram of a large sample from a skewed population is still skewed.
- **Using $\sigma$ where $\sigma/\sqrt{n}$ belongs.** Probabilities about $\bar X$ use the standard error, not the population standard deviation. Check the units of the question: one battery, or the mean of 36?
- **Forgetting that $\sqrt{n}$ counts independent units.** Correlated observations (cells from one donor, repeated measures, neighbouring time points) give far less information than their number suggests. This is pseudoreplication.
- **Treating "$n \ge 30$" as a theorem.** Strong skewness or heavy tails need much larger $n$; symmetric light-tailed populations need far fewer. Tail probabilities need larger $n$ than central ones.
- **Applying the theorem with infinite variance** (Cauchy, some power laws) or to statistics that are not sums (maximum, minimum).
- **Omitting the continuity correction** for sums of integers, and especially getting its direction wrong: $P(S \ge 370)$ becomes $P(S > 369.5)$, while $P(S > 370)$ becomes $P(S > 370.5)$.
- **Confusing the law of large numbers with the gambler's fallacy.** Proportions converge by dilution; nothing compensates for past deviations.
- **Using `np.std` without `ddof=1`** when the sample standard deviation is wanted.

# Exam technique
- Always state the approximate distribution with both parameters before standardising, and name the theorem that justifies it: "By the CLT, $\bar X \approx N(40, 1^2)$". This line usually carries a method mark.
- Write the standard error as a separate line. Most lost marks come from dividing by $\sigma$ instead of $\sigma/\sqrt{n}$.
- For sums of discrete variables, write the event as an inequality on integers first, then apply the continuity correction, then standardise.
- When asked whether an approximation is reasonable, give two specific reasons drawn from the context (sample size relative to skewness; independence; centre versus tail; discreteness), not a general remark.
- For a sample size question, solve the inequality and round up, then state the answer with a unit ("at least 800 cells").
- In derivations, write "by independence" at the step where variances are added. It is the one property examiners look for.

# Board notes
- At A level (AQA 7357, Edexcel 9MA0, OCR H240) the distribution of the sample mean appears only in Further Statistics options; the main course uses the normal approximation to the binomial and hypothesis tests for the mean of a normal population with known variance.
- University first-year courses (MIT 18.05, Cambridge Part IA Probability, Data 8) state the central limit theorem with iid and finite variance and prove it with moment generating or characteristic functions; MIT 18.05 states it without proof and emphasises simulation and applications.
- Data science modules expect simulation fluency: being able to produce and interpret a sampling distribution in code is examined as often as the algebra.

# Connections
- **Previous lessons:** expectation and variance rules give the standard error; the binomial and Poisson distributions supply the populations and the continuity correction; the negative binomial gives the variance of counts across cells.
- **Next lesson, estimation and confidence intervals:** an interval is the estimate plus or minus a multiple of its standard error, and the multiple comes from this lesson's sampling distributions (normal, $t$, chi-squared).
- **Hypothesis testing:** a test statistic is an estimate divided by its standard error, compared with its sampling distribution under the null hypothesis.
- **Bootstrap:** when no formula exists, resampling from the data approximates the sampling distribution, using the law of large numbers twice over.
- **Single-cell genomics:** pseudobulk aggregation turns the correct unit of replication, the donor, into the unit of analysis; the delta method explains the noise in log fold changes of lowly expressed genes.
- **Machine learning:** the variance of stochastic gradient estimates falls like $1/\text{batch size}$, the same $\sigma^2/n$ law.

# Summary
- A statistic is a random variable; its distribution over repeated samples is its sampling distribution, and its standard deviation is its standard error.
- $E[\bar X] = \mu$ and $\operatorname{SE}(\bar X) = \sigma/\sqrt{n}$ for iid samples; the variance step needs independence, and correlation inflates the variance by $1 + (n - 1)\rho$.
- The weak law of large numbers follows from Chebyshev: $P(|\bar X - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2)$.
- The central limit theorem: for iid data with finite variance, $(\bar X - \mu)/(\sigma/\sqrt{n})$ converges in distribution to $N(0, 1)$. Only the mean and variance survive the limit.
- Averaging divides skewness by $\sqrt{n}$; tails converge slowest; the theorem fails for infinite variance and for extremes.
- Proportions, medians and smooth functions of means (delta method) have approximately normal sampling distributions with their own standard errors; normal samples give exact normal, chi-squared and $t$ results.
- In genomics, the $n$ in $\sqrt{n}$ is the number of independent donors, not cells.

# Sources
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 6b reading and slides "Central Limit Theorem and the Law of Large Numbers", and Class 6a "Continuous Expectation and Variance, Quantiles, and Law of Large Numbers".
- A. Adhikari, J. DeNero and D. Wagner, *Computational and Inferential Thinking* (Data 8 textbook), Chapter 14 "Why the Mean Matters", sections on the central limit theorem, the variability of the sample mean and choosing a sample size.
- J. Blitzstein and J. Hwang, *Introduction to Probability* (Harvard Stat 110 book), chapter on inequalities and limit theorems (Chebyshev, laws of large numbers, central limit theorem).
- S. Holmes and W. Huber, *Modern Statistics for Modern Biology*, Chapter 1 on generative models for discrete data and Chapter 6 on testing, for the role of sampling variation in biological counts.
- J. W. Squair et al., "Confronting false discoveries in single-cell differential expression", *Nature Communications* 12 (2021), on pseudoreplication and pseudobulk.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), section on differential gene expression and pseudobulk.
- NumPy documentation for `numpy.random.Generator` (`exponential`, `negative_binomial`, `standard_cauchy`) and SciPy documentation for `scipy.stats.gamma`, `norm` and `skew`.
- Every number in this lesson was computed in Python (NumPy 2.5, SciPy 1.18) and every code block was run. All data are simulated.

# Retrieval
Q: What is the sampling distribution of a statistic?
A: The distribution of the values the statistic would take over all possible samples of the same size from the same population.
Q: Give the mean and standard error of the sample mean of $n$ iid observations.
A: Mean $\mu$; standard error $\sigma/\sqrt{n}$.
Q: Which step of the derivation of $\operatorname{Var}(\bar X) = \sigma^2/n$ needs independence?
A: Adding the variances, $\operatorname{Var}(\sum X_i) = \sum \operatorname{Var}(X_i)$; linearity of expectation needs no independence.
Q: What is the finite population correction?
A: The factor $\sqrt{(N - n)/(N - 1)}$ multiplying the standard error when sampling $n$ of $N$ units without replacement.
Q: State Chebyshev's inequality.
A: $P(|Y - m| \ge k) \le \operatorname{Var}(Y)/k^2$ for any $k > 0$.
Q: State the central limit theorem with its conditions.
A: For iid variables with finite non-zero variance, $(\bar X_n - \mu)/(\sigma/\sqrt{n})$ converges in distribution to $N(0, 1)$.
Q: How does averaging $n$ iid observations change skewness?
A: It divides it by $\sqrt{n}$.
Q: What is special about the mean of $n$ iid Cauchy variables?
A: It has the same Cauchy distribution as a single observation, so averaging gives no improvement.
Q: Give the approximate standard error of the sample median for normal data.
A: $\sqrt{\pi/2}\,\sigma/\sqrt{n} \approx 1.2533\,\sigma/\sqrt{n}$; relative efficiency $2/\pi$.
Q: State the delta method for $g(\bar X)$.
A: $g(\bar X) \approx N(g(\mu), g'(\mu)^2\sigma^2/n)$ when $g'(\mu) \ne 0$.
Q: What is the distribution of $(n - 1)S^2/\sigma^2$ for a normal sample?
A: Chi-squared with $n - 1$ degrees of freedom.
Q: What is pseudoreplication in single-cell analysis?
A: Treating correlated cells from the same donor as independent replicates, which makes standard errors far too small.

# Questions
::: q mcq d1 id=clt-01 sec=1
Why is the standard error of a statistic central to inferential statistics?
- [ ] It measures how spread out the individual data values are.
- [x] It measures how much the statistic would vary from sample to sample, which is what intervals and tests must account for.
- [ ] It is the bias of the statistic.
- [ ] It equals the population standard deviation for large samples.
- [ ] It is only needed when the data are normal.
--- explanation
The spread of individual values is the population or sample standard deviation, not the standard error. The standard error is the spread of the statistic's sampling distribution, which shrinks with $n$ and does not equal $\sigma$. It says nothing about bias, and it is needed whatever the population's shape.
:::

::: q mcq d1 id=clt-02 sec=2 kind=detail
A researcher takes one sample of 500 skewed income values and draws a histogram. Which distribution does that histogram estimate?
- [x] The population distribution of incomes.
- [ ] The sampling distribution of the mean income.
- [ ] A normal distribution, by the central limit theorem.
- [ ] The distribution of the standard error.
--- explanation
A histogram of one sample's values is the empirical distribution, which approximates the population distribution and stays skewed. The sampling distribution of the mean would need many sample means. The central limit theorem says nothing about the shape of individual values.
:::

::: q mcq d1 id=clt-03 sec=2
Which situation breaks the iid assumption most seriously?
- [ ] Sampling 100 voters with replacement from a national register.
- [ ] Sampling 50 cells without replacement from a tumour of a billion cells.
- [x] Measuring 1,000 cells taken from three donors and treating them as 1,000 independent observations.
- [ ] Rolling a fair die 200 times.
--- explanation
Cells from the same donor share genetic and technical effects, so they are correlated: the 1,000 cells carry information closer to three independent units for questions about donors. Sampling 50 from a billion without replacement is essentially independent, and with-replacement sampling and die rolls are iid.
:::

::: q numeric d1 id=clt-04 sec=3 answer=3 tol=0.001
A population has standard deviation 12. Find the standard error of the mean of a random sample of 16 observations.
--- explanation
$\sigma/\sqrt{n} = 12/\sqrt{16} = 12/4 = 3$.
:::

::: q mcq d1 id=clt-05 sec=3
A survey's standard error is 0.04. Roughly what sample size multiplier would reduce it to 0.01?
- [ ] 4 times the sample size.
- [ ] 8 times the sample size.
- [x] 16 times the sample size.
- [ ] 2 times the sample size.
- [ ] 64 times the sample size.
--- explanation
The standard error is proportional to $1/\sqrt{n}$. To divide it by 4 you must multiply $n$ by $4^2 = 16$. Multiplying by 4 only halves it; multiplying by 2 reduces it by a factor of $\sqrt2$.
:::

::: q numeric d2 id=clt-06 sec=3 answer=0.8953 tol=0.0005 kind=detail
A sample of 100 is drawn without replacement from a population of 500. Find the finite population correction factor $\sqrt{(N - n)/(N - 1)}$ to 4 decimal places.
--- explanation
$\sqrt{400/499} = \sqrt{0.80160} = 0.8953$. The standard error is about 10% smaller than the iid formula gives.
:::

::: q mcq d2 id=clt-07 sec=3 kind=detail
Observations each have variance $\sigma^2$ and every pair has correlation $\rho = 0.1$. As $n \to \infty$, what happens to $\operatorname{Var}(\bar X)$?
- [ ] It tends to 0, as for independent data.
- [x] It tends to $0.1\sigma^2$.
- [ ] It tends to $\sigma^2$.
- [ ] It grows without bound.
--- explanation
$\operatorname{Var}(\bar X) = \frac{\sigma^2}{n}(1 + (n-1)\rho) \to \rho\sigma^2 = 0.1\sigma^2$. Correlated observations stop adding information: there is a floor that no sample size removes.
:::

::: q numeric d2 id=clt-08 sec=4 answer=0.16 tol=0.001
Observations have standard deviation 2. Use Chebyshev's inequality to bound $P(|\bar X - \mu| \ge 0.25)$ for a sample of 400.
--- explanation
$\operatorname{Var}(\bar X) = 4/400 = 0.01$, so the bound is $0.01/0.25^2 = 0.01/0.0625 = 0.16$. The normal approximation gives about $0.0124$; Chebyshev is valid for every distribution and so is much more conservative.
:::

::: q mcq d1 id=clt-09 sec=4 kind=detail
A fair coin shows 8 heads in its first 10 tosses. What does the law of large numbers imply about the next 1,000 tosses?
- [ ] Tails will be more likely until the excess of heads is cancelled.
- [ ] The expected number of heads in the next 1,000 is less than 500.
- [x] The expected proportion of heads over all 1,010 tosses is about 0.503, because the early excess is diluted rather than corrected.
- [ ] The proportion of heads will be exactly 0.5 after 1,010 tosses.
--- explanation
The coin has no memory, so the next 1,000 tosses have expected 500 heads, giving $508/1010 \approx 0.503$. Expecting compensation is the gambler's fallacy; no finite number of tosses guarantees exactly one half.
:::

::: q mcq d2 id=clt-10 sec=5
Which statement of the central limit theorem is correct?
- [ ] For large $n$, the sample values $X_1, \dots, X_n$ are approximately normally distributed.
- [ ] For any population, $\bar X$ is exactly normal when $n \ge 30$.
- [x] For iid observations with finite variance, the distribution of $(\bar X - \mu)/(\sigma/\sqrt{n})$ approaches $N(0, 1)$ as $n \to \infty$.
- [ ] For iid observations, $\bar X$ converges to $\mu$ with probability 1.
- [ ] For any observations, sums are normal.
--- explanation
The theorem is about the standardised mean, under iid and finite variance, as a limit. The data themselves keep their distribution; there is no exact threshold at 30; convergence to $\mu$ is the strong law of large numbers, a different theorem; and dependence or infinite variance can break the result.
:::

::: q numeric d1 id=clt-11 sec=5 answer=0.1587 tol=0.0005
IQ-style scores have mean 100 and standard deviation 12. For a random sample of 16 people, estimate $P(\bar X > 103)$ to 4 decimal places.
--- explanation
$\operatorname{SE} = 12/4 = 3$, so $P(\bar X > 103) \approx P(Z > 1) = 1 - \Phi(1) = 0.1587$. (If the scores are normal this is exact.)
:::

::: q mcq d2 id=clt-12 sec=5 kind=detail
In the moment generating function proof of the central limit theorem, where is the finite variance used?
- [ ] To show that the mgf of a sum is the product of the mgfs.
- [x] To give the quadratic term $s^2/2$ in the Taylor expansion of the mgf of the standardised variable.
- [ ] To make the linear term in the Taylor expansion vanish.
- [ ] To justify the limit $(1 + a/n)^n \to e^a$.
--- explanation
The linear term vanishes because the mean is zero, and the product rule uses independence. The variance being 1 (finite) gives the $s^2/2$ term that becomes $t^2/2$, the exponent in the normal mgf.
:::

::: q numeric d1 id=clt-13 sec=6 answer=0.4 tol=0.001 kind=detail
An exponential population has skewness 2. What is the skewness of the mean of 25 independent observations?
--- explanation
Averaging divides skewness by $\sqrt{n}$: $2/\sqrt{25} = 0.4$.
:::

::: q mcq d2 id=clt-14 sec=6
Ten thousand independent draws from a standard Cauchy distribution are averaged. Which best describes the average?
- [ ] It is approximately $N(0, 1/10000)$ by the central limit theorem.
- [ ] It is very close to 0 by the law of large numbers.
- [x] It has the same standard Cauchy distribution as a single draw.
- [ ] It is approximately normal but with a larger variance.
--- explanation
The Cauchy has no mean or variance, so neither the law of large numbers nor the central limit theorem applies. Its characteristic function $e^{-|t|}$ shows that the mean of $n$ draws is again standard Cauchy, whatever $n$ is.
:::

::: q mcq d3 id=clt-15 sec=6
For the mean of $n$ Exp(1) variables, the ratio of the exact value of $P(\bar X > 1.5)$ to its normal approximation is 1.2 at $n = 10$ and 2.4 at $n = 30$. Which explanation is correct?
- [ ] The central limit theorem stops holding beyond $n = 10$.
- [ ] The exact gamma probabilities were computed wrongly.
- [x] The event moves further into the tail as $n$ grows, and the theorem controls absolute, not relative, error in the cdf.
- [ ] Skewness increases with $n$.
--- explanation
At $n = 30$, 1.5 is 2.74 standard errors above the mean. The absolute error in the cdf does shrink, but the tail probability itself shrinks faster, so the relative error grows. Skewness falls with $n$, and the theorem still holds.
:::

::: q numeric d2 id=clt-16 sec=7 answer=0.0952 tol=0.0005
In a population 30% of cells express a marker. For a random sample of 400 cells, estimate the probability that the sample proportion exceeds 0.33, to 4 decimal places (no continuity correction).
--- explanation
$\operatorname{SE}(\hat p) = \sqrt{0.3 \times 0.7/400} = 0.02291$. So $P(\hat p > 0.33) \approx P(Z > 0.03/0.02291) = P(Z > 1.3093) = 0.0952$.
:::

::: q numeric d2 id=clt-17 sec=7 answer=0.6267 tol=0.001 kind=detail
Normal data have $\sigma = 10$. Find the approximate standard error of the sample median for $n = 400$, to 4 decimal places.
--- explanation
$\sqrt{\pi/2}\cdot\sigma/\sqrt{n} = 1.25331 \times 10/20 = 0.6267$, about 25% larger than the mean's standard error of 0.5.
:::

::: q numeric d2 id=clt-18 sec=7 answer=3.2 tol=0.001
A normal population has variance $\sigma^2 = 4$. Find $\operatorname{Var}(S^2)$ for samples of size 11.
--- explanation
For normal samples $\operatorname{Var}(S^2) = 2\sigma^4/(n-1) = 2 \times 16/10 = 3.2$.
:::

::: q mcq d2 id=clt-19 sec=7
Which statistic's sampling distribution is not governed by the central limit theorem, even for large samples?
- [ ] The sample proportion of successes.
- [ ] The sample total of Poisson counts.
- [ ] $\log \bar X$ for a positive population with finite variance.
- [x] The sample maximum.
- [ ] The sample median of a continuous population.
--- explanation
Proportions and totals are sums; $\log \bar X$ is approximately normal by the delta method; the median is asymptotically normal by the binomial argument. The maximum depends on one extreme observation and has an extreme value limit, such as the exponential limit of $n(1 - M_n)$ for uniform data.
:::

::: q numeric d2 id=clt-20 sec=8 answer=2.262 tol=0.001 kind=detail
Find the 0.975 quantile of the $t$ distribution with 9 degrees of freedom, to 3 decimal places (the multiplier for a 95% interval from a sample of 10).
--- explanation
`scipy.stats.t(9).ppf(0.975)` gives 2.262, against 1.960 for the normal: the heavier tails account for estimating $\sigma$ by $S$.
:::

::: q numeric d3 id=clt-21 sec=8 answer=0.1321 tol=0.001
A sample of size 11 is drawn from a normal population with variance $\sigma^2$. Find $P(S^2 > 1.5\sigma^2)$ to 4 decimal places.
--- explanation
$(n-1)S^2/\sigma^2 = 10S^2/\sigma^2 \sim \chi^2_{10}$, so the probability is $P(\chi^2_{10} > 15) = 0.1321$. A sample variance 50% too large happens about one time in eight with 11 observations.
:::

::: q mcq d2 id=clt-22 sec=8 kind=detail
For which populations are the sample mean $\bar X$ and sample variance $S^2$ independent?
- [ ] All populations with finite variance.
- [ ] All symmetric populations.
- [x] Only normal populations.
- [ ] Only populations with large $n$.
--- explanation
Independence of $\bar X$ and $S^2$ characterises the normal distribution. It is what makes the $t$ statistic exactly $t$-distributed. For a right-skewed population, a large mean tends to come with a large variance.
:::

::: q mcq d1 id=clt-23 sec=9 kind=detail
A student computes `x.std()` on a NumPy array of 8 values and gets a smaller answer than pandas `Series(x).std()`. Why?
- [ ] NumPy uses a different formula for the mean.
- [x] NumPy's default is `ddof=0` (divisor $n$) while pandas defaults to `ddof=1` (divisor $n - 1$).
- [ ] pandas removes outliers before computing.
- [ ] NumPy rounds intermediate results.
--- explanation
With $n = 8$ the two differ by the factor $\sqrt{7/8}$. Use `ddof=1` in NumPy for the sample standard deviation.
:::

::: q mcq d2 id=clt-24 sec=9
A simulation with 100,000 replicates estimates a probability as 0.0702. Roughly what is the Monte Carlo standard error of this estimate?
- [ ] 0.0702
- [ ] 0.008
- [x] 0.0008
- [ ] 0.00001
--- explanation
The estimate is a proportion of $R$ independent indicators, with standard error $\sqrt{p(1-p)/R} = \sqrt{0.0702 \times 0.9298/100000} \approx 0.0008$. So the simulation agrees with an exact 0.0699 and is clearly different from 0.0569.
:::

::: q numeric d2 id=clt-25 sec=10 answer=0.0935 tol=0.0005
A gene's count per cell has mean 0.5 and variance $0.5 + 0.5^2/0.2$ (negative binomial with $r = 0.2$). Assuming 200 independent cells, find the standard error of the cluster mean to 4 decimal places.
--- explanation
Variance per cell $= 0.5 + 1.25 = 1.75$, so $\operatorname{SE} = \sqrt{1.75/200} = \sqrt{0.00875} = 0.0935$.
:::

::: q mcq d2 id=clt-26 sec=10
A study compares a gene between 3 treated and 3 control donors, with 2,000 cells per donor, and runs a $t$-test treating all 12,000 cells as independent. What is the main problem?
- [ ] The test has too little power because each cell has small counts.
- [x] Cells from one donor are correlated, so the effective sample size is closer to 6 donors than 12,000 cells and the p-values are far too small.
- [ ] The $t$-test requires exactly normal counts.
- [ ] 2,000 cells per donor is too many for the central limit theorem.
--- explanation
This is pseudoreplication. The variation that matters for a treatment effect is between donors, and adding cells cannot reduce it. Aggregating to pseudobulk per donor makes the donor the unit of replication. Non-normality is a lesser issue at these sample sizes, and power is wildly overstated, not too low.
:::

::: q mcq d3 id=clt-27 sec=11
A question asks for $P(S > 370)$ where $S$ is the total of 100 dice. Which continuity-corrected expression is right?
- [ ] $P(Z > (369.5 - 350)/17.08)$
- [x] $P(Z > (370.5 - 350)/17.08)$
- [ ] $P(Z > (370 - 350)/17.08)$
- [ ] $P(Z > (370 - 350)/291.67)$
--- explanation
$S > 370$ means $S \ge 371$, which becomes $S > 370.5$. The value 369.5 belongs to $S \ge 370$. Using 370 omits the correction, and dividing by 291.67 uses the variance instead of the standard deviation.
:::

::: q written d2 id=clt-28 sec=4 marks=6
Let $X_1, \dots, X_n$ be iid with mean $\mu$ and variance $\sigma^2$. (a) Show that $E[\bar X] = \mu$ and $\operatorname{Var}(\bar X) = \sigma^2/n$, stating where independence is used. (b) Prove Chebyshev's inequality and use it to prove the weak law of large numbers.
--- markscheme
- M1 Uses linearity: $E[\bar X] = \frac1n\sum E[X_i] = \mu$.
- M1 Uses $\operatorname{Var}(aY) = a^2\operatorname{Var}(Y)$ to write $\operatorname{Var}(\bar X) = \frac{1}{n^2}\operatorname{Var}(\sum X_i)$.
- A1 States that independence gives $\operatorname{Var}(\sum X_i) = n\sigma^2$, so $\operatorname{Var}(\bar X) = \sigma^2/n$.
- M1 For Chebyshev, uses $(Y - m)^2 \ge k^2\mathbf{1}_{\{|Y - m| \ge k\}}$ and takes expectations.
- A1 Obtains $P(|Y - m| \ge k) \le \operatorname{Var}(Y)/k^2$.
- A1 Applies it to $\bar X$: $P(|\bar X - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2) \to 0$.
--- model
(a) $E[\bar X] = \frac1n\sum_{i} E[X_i] = \frac1n \cdot n\mu = \mu$ by linearity. $\operatorname{Var}(\bar X) = \frac{1}{n^2}\operatorname{Var}(\sum_i X_i) = \frac{1}{n^2}\sum_i\operatorname{Var}(X_i) = \frac{\sigma^2}{n}$, where the middle step uses independence (all covariances are zero).
(b) Let $A = \{|Y - m| \ge k\}$. Then $(Y - m)^2 \ge k^2\mathbf{1}_A$, so $\operatorname{Var}(Y) = E[(Y-m)^2] \ge k^2P(A)$, giving $P(A) \le \operatorname{Var}(Y)/k^2$. With $Y = \bar X$, $m = \mu$ and $k = \varepsilon$: $P(|\bar X - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2)$, which tends to 0 as $n \to \infty$, so $\bar X \to \mu$ in probability.
--- explanation
Examiners look for the word "independence" at the variance step, and for the indicator inequality in Chebyshev's proof.
:::

::: q written d2 id=clt-29 sec=5 marks=5
A fair die is rolled 100 times. (a) Find the mean and variance of the total $S$. (b) Use the central limit theorem with a continuity correction to estimate $P(340 \le S \le 360)$. (c) State one reason the approximation is good here.
--- markscheme
- B1 Mean 350.
- B1 Variance $100 \times 35/12 = 291.67$ (standard deviation 17.08).
- M1 Applies the continuity correction: $P(339.5 < S < 360.5)$.
- A1 Standardises to $P(-0.6148 < Z < 0.6148) = 0.4613$ (exact value 0.4608).
- B1 Valid reason: the die is symmetric so the total has no skew, and $n = 100$ independent rolls with finite variance.
--- model
(a) One roll has mean 3.5 and variance $35/12$, so $E[S] = 350$ and $\operatorname{Var}(S) = 291.67$, $\operatorname{SD}(S) = 17.078$.
(b) By the CLT $S \approx N(350, 17.078^2)$. With the continuity correction, $P(340 \le S \le 360) \approx P(339.5 < S < 360.5) = \Phi(10.5/17.078) - \Phi(-10.5/17.078) = 2\Phi(0.6148) - 1 = 0.4613$.
(c) A single roll is symmetric about 3.5, so the total has zero skewness and is close to normal even for modest $n$; the exact value by convolution is 0.4608.
--- explanation
Both endpoints are included, so the interval widens by 0.5 at each end.
:::

::: q written d3 id=clt-30 sec=6 marks=6
A data scientist reports "the mean of our 30 observations is approximately normal by the central limit theorem, so the probability of a mean more than 3 standard errors above $\mu$ is 0.00135". The population is known to be strongly right-skewed with skewness 4. (a) Find the skewness of the mean of 30 observations. (b) Explain why the stated probability is likely to be an underestimate. (c) Suggest two ways to obtain a more trustworthy figure.
--- markscheme
- B1 Skewness of the mean $= 4/\sqrt{30} = 0.73$.
- M1 Explains that positive skewness makes the right tail of $\bar X$ longer than the normal's.
- A1 Concludes that the normal approximation underestimates the right-tail probability, especially 3 standard errors out where relative errors are largest.
- B1 Notes the theorem controls absolute, not relative, cdf error, so tail figures are least reliable.
- B1 Suggests simulation from a fitted model, or the bootstrap, to estimate the tail.
- B1 Suggests an exact distribution where one exists (for example gamma for exponential-type data), or a transformation such as the log before averaging, or a larger $n$.
--- model
(a) $4/\sqrt{30} = 0.730$, far from 0, so $\bar X$ is still noticeably right-skewed.
(b) A right-skewed sampling distribution has a longer right tail than a normal with the same mean and variance, so $P(\bar X > \mu + 3\,\text{SE})$ is larger than $1 - \Phi(3) = 0.00135$. The central limit theorem bounds the absolute error of the cdf, and at 3 standard errors the true probability is tiny, so even a small absolute error is a large relative one.
(c) Simulate many samples of 30 from a model fitted to the data (or bootstrap the observed sample) and count how often the mean exceeds the threshold; or use an exact distribution if the population family is known; or analyse on a log scale where the data are closer to symmetric.
--- explanation
For an exponential population (skewness 2) at $n = 30$, the exact tail at 2.74 standard errors is already 2.4 times the normal value, so with skewness 4 the error is worse.
:::
