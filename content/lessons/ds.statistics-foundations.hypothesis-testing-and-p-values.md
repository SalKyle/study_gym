---
id: ds.statistics-foundations.hypothesis-testing-and-p-values
title: Hypothesis testing and p-values
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Set up a hypothesis test properly: null and alternative hypotheses, test statistic, null distribution, rejection region and significance level.
- Define a p-value exactly, compute it for one-sided and two-sided tests, and prove that it is uniformly distributed when the null hypothesis is true and the statistic is continuous.
- Distinguish type I and type II errors, compute the power of a $z$ test, and choose a sample size for a target power.
- Carry out and justify $z$ tests, one-sample, paired and Welch $t$ tests, the exact binomial test, chi-squared tests of fit and independence, and Fisher's exact test.
- Build an exact permutation test, explain what the Mann-Whitney and Wilcoxon tests test, and know when to prefer them.
- Use the duality between tests and confidence intervals, and state the Neyman-Pearson lemma.
- Run every one of these tests in Python with SciPy and statsmodels, and read the output correctly.
- Recognise the classic misreadings of p-values, p-hacking and optional stopping, and calculate how often a "significant" result is true.
- Apply tests correctly to genomics and single-cell data, where the unit of replication and double dipping decide whether a p-value means anything.

# Prerequisites
- Sampling distributions, standard errors and the central limit theorem.
- Confidence intervals by pivoting, the $t$ distribution and Welch's interval (the previous lesson, estimation and confidence intervals).
- The binomial, Poisson and normal distributions, and their cumulative distribution functions.
- Basic NumPy and SciPy: arrays, `axis=`, and `scipy.stats` distributions with `.cdf`, `.sf` and `.ppf`.

# Why hypothesis testing matters
A data scientist is constantly asked whether a pattern is real. A new checkout page raises conversion from 4.1% to 4.4%: is that the page, or the ordinary week-to-week wobble? A gene looks higher in tumour cells than in healthy ones: is the difference larger than the noise in the measurement? A coin, a die, a random number generator, a model's accuracy on two test sets: in every case you have one set of data and two stories that could have produced it. A **hypothesis test** is a disciplined way of deciding whether the data are hard to explain under the boring story.

The boring story is the **null hypothesis**, $H_0$: no effect, no difference, nothing but chance. The interesting story is the **alternative hypothesis**, $H_1$. The test does not prove either. It asks a single precise question: *if the null hypothesis were true, how surprising would data like mine be?* If the answer is "very surprising", that is evidence against $H_0$. If the answer is "not very", the data are compatible with $H_0$, which is not the same as showing that $H_0$ is true.

This idea is old. In the 1920s R. A. Fisher described a lady who claimed she could tell whether milk had been poured into a cup before or after the tea. Fisher's design was to give her eight cups, four of each kind, in random order. If she had no ability at all, every way of choosing four cups as "milk first" would be equally likely, and there are $\binom{8}{4} = 70$ of them. Picking all four correctly by luck has probability $1/70 \approx 0.014$. So if she gets them all right, either she has a real skill or something with probability 1.4% has happened. That number, the probability under the null of a result at least as extreme as the one observed, is a **p-value**, and Fisher's design is an exact **permutation test**, which you will meet properly in this lesson.

Two traditions are blended in modern practice, and it helps to know which is which.

- **Fisher's significance testing** treats the p-value as a continuous measure of evidence against $H_0$: the smaller it is, the stronger the evidence.
- **Neyman and Pearson's hypothesis testing** treats a test as a decision rule chosen in advance. You fix a **significance level** $\alpha$, the long-run rate at which you are willing to reject a true null, and you design the test to have high **power**, the probability of rejecting a false null. The output is a decision, reject or do not reject.

Modern practice computes Fisher's p-value and compares it with Neyman and Pearson's $\alpha$. That is coherent, as long as you remember that the guarantee "I wrongly reject a true null only 5% of the time" belongs to the procedure applied honestly, once, with $\alpha$ fixed beforehand.

**Where you will be examined on this.** Hypothesis testing appears throughout a university data science or statistics degree: a first-year statistics module (in the style of MIT 18.05, classes 17 to 19), every module on experimental design and A/B testing, regression (tests on coefficients), and genomics (differential expression, where thousands of tests are run at once, which is the next lesson). At A level, tests for a binomial proportion, a normal mean and correlation appear in AQA 7357, Edexcel 9MA0 and OCR H240, and further statistics options add $t$ tests, chi-squared tests and nonparametric tests. University questions expect you to state hypotheses, justify the choice of test from the design and assumptions, compute the statistic and p-value, interpret them in context, and criticise poor uses of testing.

Pause and predict: a study reports $p = 0.03$. Before reading on, write down what you think that number is the probability *of*. You will check your answer against the definition in the section on p-values, and against the list of common misreadings near the end.

# The logic of a test
Every test, however complicated, has the same five ingredients. MSMB (Holmes and Huber, Chapter 6) calls them the five steps of hypothesis testing.

1. **Hypotheses.** A null hypothesis $H_0$ and an alternative $H_1$, both statements about the population or the process that generated the data, never about the sample. For a coin, $H_0: p = 0.5$ and $H_1: p \neq 0.5$ (two-sided) or $H_1: p > 0.5$ (one-sided).
2. **A test statistic** $T$, a number computed from the data that tends to be larger (or more extreme) when $H_1$ is true. For the coin, the number of heads $X$.
3. **The null distribution**: the sampling distribution of $T$ assuming $H_0$ is true. For $n = 20$ tosses of a fair coin, $X \sim B(20, 0.5)$.
4. **A rejection region** (or critical region) $R$: the set of values of $T$ that will lead you to reject $H_0$, chosen so that $P(T \in R \mid H_0) \le \alpha$.
5. **A decision and an interpretation**: reject $H_0$ if the observed statistic falls in $R$, and say what that means in context.

**Simple and composite hypotheses.** A hypothesis is **simple** if it specifies the distribution completely ($p = 0.5$), and **composite** if it allows a range ($p > 0.5$, or "the mean is 0 but the variance is unknown"). Null hypotheses are usually simple in the parameter of interest, which is what lets you compute a null distribution. When the null leaves a **nuisance parameter** free, such as an unknown variance, the statistic has to be built so that its null distribution does not depend on it; that is exactly what dividing by the estimated standard error in a $t$ statistic achieves.

**Building a rejection region.** Suppose a treatment is claimed to help more than half of patients, and you will test it on $n = 20$ patients, rejecting $H_0: p = 0.5$ in favour of $H_1: p > 0.5$ if the number helped, $X$, is large. You want $P(X \ge c \mid p = 0.5) \le 0.05$. Computing the upper tail of $B(20, 0.5)$:

| $c$ | 13 | 14 | 15 | 16 | 17 |
|---|---|---|---|---|---|
| $P(X \ge c)$ | 0.1316 | 0.0577 | 0.0207 | 0.0059 | 0.0013 |

The smallest $c$ with tail probability at most 0.05 is $c = 15$, so the rejection region is $\{15, 16, \dots, 20\}$. Notice that the **actual size** of this test, $P(X \ge 15 \mid H_0) = 0.0207$, is well below the nominal 0.05. With a discrete statistic you usually cannot hit $\alpha$ exactly, and the test is **conservative**. The region $\{14, \dots, 20\}$ would have size 0.0577, just over 5%, so it is not allowed.

**Why the null gets the benefit of the doubt.** The asymmetry is deliberate. The null hypothesis is the claim you only abandon in the face of strong evidence, and the significance level caps how often you abandon it wrongly. It is the statistical version of "innocent until proven guilty": the court's verdict "not guilty" does not mean "innocent", only that the evidence was not strong enough. In the same way, "do not reject $H_0$" is not "accept $H_0$". A small, noisy study can fail to reject a null that is badly false.

**One-sided or two-sided?** The alternative must be decided *before* seeing the data, from the scientific question. If only an increase would matter, or a decrease is impossible, a one-sided test is legitimate and more powerful in that direction. If a change in either direction would be interesting, the test must be two-sided. Choosing a one-sided test after seeing which way the data went secretly doubles the type I error rate, because you would have rejected in whichever direction the noise happened to fall.

Pause and predict: for the same 20 patients, what would the two-sided rejection region at $\alpha = 0.05$ be? (Think about splitting 0.05 between the two tails, then check against the computation in the section on p-values: it is $X \le 5$ or $X \ge 15$.)

# p-values
**Definition.** Given a test statistic $T$ for which larger values are more extreme, and its observed value $t_{\text{obs}}$, the **p-value** is
$$p = P(T \ge t_{\text{obs}} \mid H_0).$$
In words: *the probability, computed assuming the null hypothesis is true, of getting a test statistic at least as extreme as the one actually observed.* Every word of that sentence matters. It is a probability about data (the statistic), not about hypotheses. It is computed in a world where $H_0$ is true. And it counts results at least as extreme, not exactly equal.

The decision rule "reject $H_0$ when $p \le \alpha$" is the same as "reject when $t_{\text{obs}}$ is in the rejection region of size $\alpha$", so the p-value is the smallest significance level at which the observed data would lead to rejection. That is a useful second way to think of it: a p-value of 0.02 means you would reject at the 5% level but not at the 1% level.

**One-sided and two-sided p-values.** For a statistic $Z$ that is $N(0, 1)$ under $H_0$, with observed value $z$:

- right-sided: $p = P(Z \ge z) = 1 - \Phi(z)$;
- left-sided: $p = P(Z \le z) = \Phi(z)$;
- two-sided: $p = P(|Z| \ge |z|) = 2\big(1 - \Phi(|z|)\big)$.

With $z = 2.1$ the two-sided p-value is $2(1 - \Phi(2.1)) = 0.0357$; with $z = 1.5$ the right-sided p-value is $0.0668$. For a symmetric null distribution, doubling the one-sided p-value gives the two-sided one. For an asymmetric discrete distribution there are several conventions; SciPy's `binomtest` adds up the probabilities of all outcomes no more likely than the one observed. For the 20 patients with 15 helped, the one-sided p-value is $P(X \ge 15) = 0.0207$ and the two-sided p-value is $P(X \ge 15) + P(X \le 5) = 0.0414$, because $B(20, 0.5)$ is symmetric.

::: viz distribution dist=binomial n=20 p=0.5 a=15 b=20 | This is the null distribution of the number helped out of 20 when $p = 0.5$, with the right tail $X \ge 15$ shaded: the readout says 0.0207, the one-sided p-value for 15 successes. Move "from" to 14 and watch the tail jump to 0.0577, above 5%, which is why 14 is not in the rejection region. Then set "from" to 16 to see 0.0059, and set p to 0.7 to see how often a treatment that really helps 70% of patients would land in the region (this is the power, 0.4164).
:::

**The p-value is uniform under the null.** This is the single most important fact about p-values, and it is what makes them comparable across completely different tests.

*Theorem.* Let $T$ have a continuous distribution under $H_0$, with survival function $G(t) = P(T \ge t \mid H_0)$, and let $p = G(T)$. Then under $H_0$, $p \sim U(0, 1)$.

*Proof.* $G$ is continuous and non-increasing. For $u \in (0, 1)$, the event $\{G(T) \le u\}$ is the event that $T$ lies in a right tail of null probability $u$: since $G$ is continuous it takes the value $u$, so let $t_u$ be a point with $G(t_u) = u$, and then $G(T) \le u$ exactly when $T \ge t_u$ (up to a set of probability zero where $G$ is flat). Hence $P(p \le u) = P(T \ge t_u) = G(t_u) = u$. A random variable with $P(p \le u) = u$ for all $u$ is uniform on $(0, 1)$. $\blacksquare$

The intuition is the probability integral transform: putting any continuous random variable through its own distribution function flattens it out. The consequence is the definition of a valid test, seen from the other side: if you reject when $p \le 0.05$, then when the null is true you reject with probability exactly 0.05. In a simulation of 100,000 one-sample $t$ tests on samples of size 10 drawn from $N(0, 1)$, the fraction of p-values below 0.05 was 0.0498 and the fraction below 0.01 was 0.0103.

For a **discrete** statistic, the p-value can only take a few values and is **super-uniform**: $P(p \le u) \le u$. For the two-sided binomial test with $n = 20$, the outcomes with $p \le 0.05$ are $X \le 5$ and $X \ge 15$, with total null probability 0.0414, not 0.05. Discrete tests are therefore conservative, which matters when you later try to estimate how many nulls are true from a histogram of p-values.

**What p-values look like when the null is false.** Under an alternative, small p-values become more likely, and the histogram piles up near zero. The height of the pile depends on the power.

::: viz svg | Histograms, on the same vertical scale, of 100,000 p-values from one-sample $t$ tests of $H_0: \mu = 0$ with $n = 10$. On the left the data come from $N(0, 1)$, so the null is true and every bin of width 0.1 holds about 10,000 p-values: the histogram is flat. On the right the data come from $N(0.8, 1)$: 75,618 p-values fall below 0.1 and 62.0% fall below 0.05, which is the power of the test. Notice that even with a real effect, a sizeable minority of p-values are large: a single non-significant result is weak evidence of no effect. Keep this picture: in the next lesson a histogram of thousands of gene p-values is a mixture of these two shapes.
<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor" stroke="currentColor">
<text x="20" y="18" stroke="none">H0 true: flat (about 10,000 per bin)</text>
<line x1="20" y1="190" x2="200" y2="190"/>
<rect x="21" y="170.2" width="16" height="19.8" fill-opacity="0.35" stroke-width="1"/>
<rect x="39" y="169.8" width="16" height="20.2" fill-opacity="0.35" stroke-width="1"/>
<rect x="57" y="170.6" width="16" height="19.4" fill-opacity="0.35" stroke-width="1"/>
<rect x="75" y="170.1" width="16" height="19.9" fill-opacity="0.35" stroke-width="1"/>
<rect x="93" y="170.1" width="16" height="19.9" fill-opacity="0.35" stroke-width="1"/>
<rect x="111" y="170.2" width="16" height="19.8" fill-opacity="0.35" stroke-width="1"/>
<rect x="129" y="170.2" width="16" height="19.8" fill-opacity="0.35" stroke-width="1"/>
<rect x="147" y="170.4" width="16" height="19.6" fill-opacity="0.35" stroke-width="1"/>
<rect x="165" y="169.8" width="16" height="20.2" fill-opacity="0.35" stroke-width="1"/>
<rect x="183" y="170.3" width="16" height="19.7" fill-opacity="0.35" stroke-width="1"/>
<text x="17" y="205" stroke="none">0</text><text x="104" y="205" stroke="none">0.5</text><text x="194" y="205" stroke="none">1</text>
<text x="70" y="222" stroke="none">p-value</text>
<text x="240" y="18" stroke="none">H1 true (effect 0.8 sd, n = 10)</text>
<line x1="240" y1="190" x2="420" y2="190"/>
<rect x="241" y="40.0" width="16" height="150.0" fill-opacity="0.35" stroke-width="1"/>
<rect x="259" y="167.0" width="16" height="23.0" fill-opacity="0.35" stroke-width="1"/>
<rect x="277" y="179.8" width="16" height="10.2" fill-opacity="0.35" stroke-width="1"/>
<rect x="295" y="184.7" width="16" height="5.3" fill-opacity="0.35" stroke-width="1"/>
<rect x="313" y="186.7" width="16" height="3.3" fill-opacity="0.35" stroke-width="1"/>
<rect x="331" y="188.0" width="16" height="2.0" fill-opacity="0.35" stroke-width="1"/>
<rect x="349" y="188.5" width="16" height="1.5" fill-opacity="0.35" stroke-width="1"/>
<rect x="367" y="188.8" width="16" height="1.2" fill-opacity="0.35" stroke-width="1"/>
<rect x="385" y="189.1" width="16" height="0.9" fill-opacity="0.35" stroke-width="1"/>
<rect x="403" y="189.2" width="16" height="0.8" fill-opacity="0.35" stroke-width="1"/>
<text x="237" y="205" stroke="none">0</text><text x="324" y="205" stroke="none">0.5</text><text x="414" y="205" stroke="none">1</text>
<text x="290" y="222" stroke="none">p-value</text>
</svg>
:::

**A p-value is a statement about the data given the hypothesis, not the reverse.** $P(\text{data this extreme} \mid H_0)$ is not $P(H_0 \mid \text{data})$. The second needs a prior probability for $H_0$ and Bayes' theorem. Confusing them is the **prosecutor's fallacy**: "the chance of a DNA match this good if the defendant were innocent is one in a million" is not "the chance the defendant is innocent is one in a million". The section on what a p-value is not returns to this with numbers.

# Errors, significance and power
A test can go wrong in two ways.

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error** (false positive), probability $\alpha$ | Correct: probability is the **power**, $1 - \beta$ |
| Do not reject | Correct, probability $1 - \alpha$ | **Type II error** (false negative), probability $\beta$ |

The **significance level** $\alpha$ is the type I error rate you choose. The **size** of a test is its actual maximum type I error probability over the null, which equals $\alpha$ for continuous statistics and is at most $\alpha$ for discrete ones. The **power** is $1 - \beta$, the probability of correctly rejecting a false null. Power is not one number: it is a **power function** of the true parameter value. A test has little power against an alternative close to the null and high power against one far away.

**Deriving the power of a $z$ test.** Let $X_1, \dots, X_n$ be iid $N(\mu, \sigma^2)$ with $\sigma$ known. Test $H_0: \mu = \mu_0$ against $H_1: \mu > \mu_0$ with $Z = (\bar X - \mu_0)/(\sigma/\sqrt n)$, rejecting when $Z \ge z_{1-\alpha}$ (1.645 for $\alpha = 0.05$). If in truth $\mu = \mu_1 > \mu_0$, then
$$Z = \frac{\bar X - \mu_1}{\sigma/\sqrt n} + \frac{\mu_1 - \mu_0}{\sigma/\sqrt n} = Z' + \delta\sqrt{n}, \qquad Z' \sim N(0, 1), \quad \delta = \frac{\mu_1 - \mu_0}{\sigma}.$$
So under the alternative, $Z$ is normal with mean $\delta\sqrt n$ and variance 1, and
$$\text{power} = P(Z' + \delta\sqrt n \ge z_{1-\alpha}) = 1 - \Phi\big(z_{1-\alpha} - \delta\sqrt n\big).$$
The quantity $\delta = (\mu_1 - \mu_0)/\sigma$ is the **standardised effect size** (Cohen's $d$), and $\delta\sqrt n$ is how many standard errors the truth sits from the null. With $\delta\sqrt{n} = 2.5$, the power is $1 - \Phi(1.645 - 2.5) = \Phi(0.855) = 0.804$. For a two-sided test at level $\alpha$, replace $z_{1-\alpha}$ by $z_{1-\alpha/2}$ and add the (usually negligible) probability of rejecting in the wrong tail: power $= 1 - \Phi(z_{1-\alpha/2} - \delta\sqrt n) + \Phi(-z_{1-\alpha/2} - \delta\sqrt n)$.

**Four levers on power.** The formula shows every way to raise power: a larger effect $\delta$ (which you cannot usually control), a larger sample size $n$, smaller noise $\sigma$ (better measurement, blocking, pairing), and a larger $\alpha$ (accepting more false positives). Power grows with $\sqrt n$, not $n$: to double $\delta\sqrt n$ you need four times the data.

::: viz plot x=0:200 y=0:1.05 | The curve is the power of a two-sided one-sample $z$ test at the 5% level against sample size n, for standardised effect d. It is drawn with the logistic approximation $\Phi(z) \approx 1/(1 + e^{-1.702z})$, which is within 0.01 of the exact value everywhere; the flat line marks the conventional target of 0.8. With d = 0.5 the curve reads about 0.71 at n = 25 (exactly 0.705) and crosses 0.8 at about n = 31 (the exact formula gives 31.4). Drag d down to 0.2, a "small" effect, and see how far right the crossing moves (to nearly 200; the exact formula gives 196.2); drag d to 1 and see that about eight observations suffice.
y = 1/(1 + exp(-1.702*(d*sqrt(x) - 1.96)))
y = 0.8
param d = 0.5 [0.1, 1.5]
:::

**Choosing a sample size.** Setting the one-sided power formula equal to $1 - \beta$ gives $z_{1-\alpha} - \delta\sqrt n = -z_{1-\beta}$, so
$$n = \left(\frac{z_{1-\alpha} + z_{1-\beta}}{\delta}\right)^2,$$
with $z_{1-\alpha/2}$ in place of $z_{1-\alpha}$ for a two-sided test. For **two independent groups** of size $n$ each, the standard error of $\bar X_1 - \bar X_2$ is $\sigma\sqrt{2/n}$, so the formula gains a factor of 2:
$$n_{\text{per group}} = \frac{2\,(z_{1-\alpha/2} + z_{1-\beta})^2}{\delta^2}.$$
For $\delta = 0.5$, two-sided $\alpha = 0.05$ and power 0.8: $2(1.960 + 0.842)^2/0.25 = 62.8$, so 63 per group. The exact calculation with the $t$ distribution (statsmodels' `TTestIndPower().solve_power(0.5, alpha=0.05, power=0.8)`) gives 63.8, so 64 per group: the $t$ correction adds about one observation. Always round up.

```python
from statsmodels.stats.power import TTestIndPower
analysis = TTestIndPower()
print(analysis.solve_power(effect_size=0.5, alpha=0.05, power=0.8))  # 63.77 -> 64 per group
print(analysis.power(effect_size=0.5, nobs1=30, alpha=0.05))         # 0.478: 30 per group is underpowered
```

**Why underpowered studies are worse than they look.** A study with power 0.48 misses a real effect of size 0.5 more than half the time. Worse, when it does reach significance, the estimated effect is exaggerated, because only the samples where noise pushed the estimate up cleared the bar. This is the **winner's curse** (or type M error, a magnitude error): significant results from small studies systematically overstate effects. It is one reason published effects shrink when studies are repeated.

Pause and predict: if you halve $\sigma$ by measuring more precisely, by what factor does the required sample size change? (Answer: $n \propto 1/\delta^2 \propto \sigma^2$, so it falls by a factor of 4.)

# Tests for means: z and t
**The one-sample $z$ test** uses $Z = (\bar X - \mu_0)/(\sigma/\sqrt n)$, which is exactly $N(0, 1)$ under $H_0$ for normal data with known $\sigma$, and approximately so for large $n$ by the central limit theorem. Known $\sigma$ is rare outside textbooks, but the $z$ test is the template for all the others, and it is what large-sample tests on proportions and on maximum likelihood estimates reduce to.

**The one-sample $t$ test.** When $\sigma$ is unknown, replace it by the sample standard deviation $S$:
$$T = \frac{\bar X - \mu_0}{S/\sqrt n} \sim t_{n-1} \quad \text{under } H_0,$$
for iid normal data. The reason is the same pivot as in the previous lesson: $\bar X$ and $S^2$ are independent for normal samples, $(\bar X - \mu_0)/(\sigma/\sqrt n) \sim N(0, 1)$, $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$, and a standard normal divided by the square root of an independent chi-squared over its degrees of freedom has a $t$ distribution. The unknown $\sigma$ cancels, so the null distribution is fully known even though the null hypothesis is composite in $\sigma$. The $t$ distribution has heavier tails than the normal, which pays for the extra uncertainty of estimating $\sigma$: the two-sided 5% critical value is 2.201 with 11 degrees of freedom and 2.131 with 15, against 1.960 for the normal.

**Robustness.** The $t$ test assumes normality, but by the central limit theorem it is reasonably robust for moderate $n$ as long as the data are not heavily skewed or full of outliers. Outliers are the bigger danger: one huge value inflates $S$ and can either create or destroy significance. Independence matters far more than normality: correlated observations make $S/\sqrt n$ an underestimate of the true standard error, and the test then rejects far too often.

**The paired $t$ test.** When each subject is measured twice (before and after, left and right, treated and untreated cells from the same donor), analyse the differences $D_i = X_{i,\text{after}} - X_{i,\text{before}}$ with a one-sample $t$ test of $H_0: \mu_D = 0$. Pairing removes the variation between subjects, which is often most of the variation, so a paired test can be far more powerful than an unpaired one on the same numbers. Analysing paired data as two independent samples is a mistake twice over: the independence assumption is false, and the power thrown away is usually large.

**The two-sample $t$ tests.** For independent groups of sizes $n_1$ and $n_2$:

- **Welch's test** uses $T = (\bar X_1 - \bar X_2)/\sqrt{S_1^2/n_1 + S_2^2/n_2}$, compared with a $t$ distribution whose degrees of freedom come from the Welch-Satterthwaite formula
$$\nu = \frac{(S_1^2/n_1 + S_2^2/n_2)^2}{\dfrac{(S_1^2/n_1)^2}{n_1 - 1} + \dfrac{(S_2^2/n_2)^2}{n_2 - 1}}.$$
It does not assume equal variances, and it is the right default.
- **The pooled (Student) test** assumes equal variances, pools them into $S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}$, and uses $n_1 + n_2 - 2$ degrees of freedom. If the variances differ and the group sizes are unequal, its type I error rate can be badly wrong in either direction. The gain when variances really are equal is tiny, so prefer Welch.

::: viz steps | Step through a Welch test on two small groups, A = 12.1, 14.3, 13.8, 15.2, 14.9 and B = 11.2, 12.5, 11.9, 13.1, 12.0. Before each step, predict the number.
**Summaries.** $\bar x_A = 14.06$, $s_A = 1.222$; $\bar x_B = 12.14$, $s_B = 0.709$; $n_A = n_B = 5$. The difference in means is $1.92$.
--- step
**Standard error.** $\sqrt{s_A^2/5 + s_B^2/5} = \sqrt{0.2986 + 0.1006} = 0.632$.
--- step
**Statistic.** $t = 1.92/0.632 = 3.039$: the observed difference is about three standard errors from zero.
--- step
**Degrees of freedom.** The Welch-Satterthwaite formula gives $\nu = 6.42$, fewer than the pooled $8$, because one group is much more variable than the other.
--- step
**p-value.** Two-sided $p = 2P(t_{6.42} \ge 3.039) = 0.0210$. At the 5% level reject $H_0: \mu_A = \mu_B$. Notice that an exact permutation test on the same data gives $0.0238$: close, without any normality assumption.
:::

**Large samples and tiny effects.** A test statistic is an effect divided by a standard error, and the standard error shrinks like $1/\sqrt n$. With 20,000 users in each arm of an A/B test, a difference of only 0.02 standard deviations gives $z = 0.02/\sqrt{2/20000} = 2.0$ and $p = 0.0455$. The effect is "significant" and almost certainly irrelevant. Statistical significance answers "is there evidence of any difference?"; it never answers "is the difference big enough to matter?". That is why every test should be reported with an effect size and a confidence interval.

# Tests for proportions, counts and tables
**The exact binomial test.** For $X \sim B(n, p)$ and $H_0: p = p_0$, compute tail probabilities of $B(n, p_0)$ directly, as for the 20 patients. For large $n$ the normal approximation $Z = (\hat p - p_0)/\sqrt{p_0(1 - p_0)/n}$ is standard; note that the standard error uses $p_0$, the value under the null, not $\hat p$. A **continuity correction** improves the approximation for moderate $n$: for 15 out of 20, $P(X \ge 15) \approx P(Z \ge (14.5 - 10)/\sqrt 5) = 0.0221$, against the exact 0.0207. With software, use the exact test.

**The chi-squared goodness-of-fit test.** With $k$ categories, observed counts $O_i$ and expected counts $E_i$ under $H_0$,
$$X^2 = \sum_{i=1}^k \frac{(O_i - E_i)^2}{E_i} \;\approx\; \chi^2_{k - 1 - m} \text{ under } H_0,$$
where $m$ is the number of parameters estimated from the data to compute the $E_i$. A die rolled 60 times giving 8, 12, 9, 15, 6, 10 has $E_i = 10$ and $X^2 = (4 + 4 + 1 + 25 + 16 + 0)/10 = 5.0$ on 5 degrees of freedom, $p = 0.416$: no evidence the die is unfair. The 5% critical value is 11.07. The test is always right-tailed: large $X^2$ means a poor fit. (A very small $X^2$, a fit too good to be true, is suspicious in a different way, and famously led Fisher to question Mendel's pea data.)

*Why the degrees of freedom are $k - 1$.* The counts must add up to $n$, so once $k - 1$ of the deviations $O_i - E_i$ are known the last is fixed: only $k - 1$ of them can vary freely. Each parameter estimated from the data imposes another constraint and removes another degree of freedom. The full proof (that the statistic is approximately a sum of squares of $k - 1$ independent standard normals) uses the multivariate central limit theorem and is beyond this course; the idea is that each $(O_i - E_i)/\sqrt{E_i}$ is roughly normal, and the constraint removes one dimension.

**The chi-squared test of independence.** For an $r \times c$ contingency table, the null hypothesis is that rows and columns are independent. The expected count in cell $(i, j)$ is
$$E_{ij} = \frac{(\text{row } i \text{ total}) \times (\text{column } j \text{ total})}{n},$$
and $X^2 = \sum (O_{ij} - E_{ij})^2/E_{ij} \approx \chi^2_{(r-1)(c-1)}$. The degrees of freedom are $(r-1)(c-1)$ because, once the margins are fixed, only that many cells can be filled freely: a $2 \times 2$ table has 1 and a $3 \times 4$ table has 6.

The approximation needs large expected counts; the usual rule is all $E_{ij} \ge 5$ (or at least 80% of them, with none below 1). For $2 \times 2$ tables, **Yates' continuity correction** subtracts 0.5 from each $|O - E|$, making the test more conservative; SciPy applies it by default in `chi2_contingency` for $2 \times 2$ tables, which is why you should know whether you want it.

**Fisher's exact test** conditions on both margins of a $2 \times 2$ table. Under independence, the count in the top-left cell then has a **hypergeometric** distribution, and the p-value is computed exactly, with no large-count approximation. It is the right test for small counts. The lady tasting tea is Fisher's exact test: margins of 4 and 4, and the probability that all four "milk first" cups are chosen correctly is $\binom{4}{4}\binom{4}{0}/\binom{8}{4} = 1/70$.

**When the expected counts are fine, which to use?** For the table of 30 responders out of 50 on treatment against 18 out of 50 on control, the expected counts are 24 and 26 in each row, all well above 5. The uncorrected chi-squared statistic is 5.769 on 1 degree of freedom, $p = 0.0163$; with Yates' correction it is 4.848, $p = 0.0277$; Fisher's exact test gives $p = 0.0272$. The three agree on the decision at 5%, and the corrected and exact versions are close. The uncorrected statistic is the square of the two-proportion $z$ statistic with a pooled standard error.

Pause and predict: in a $2 \times 2$ table, if you know the four margins and one cell, how many cells can you fill in? (All four: that is why there is one degree of freedom.)

# Permutation and rank tests
**The permutation test** is the most transparent test there is, and the one the Data 8 textbook (Chapters 11 and 12) builds everything on. The idea: if the null hypothesis says the group labels make no difference, then every way of reassigning the labels to the observed values was equally likely. So

1. compute a statistic on the real data, such as the difference in means;
2. recompute it for every reassignment of the labels (or a large random sample of them);
3. the p-value is the proportion of reassignments giving a statistic at least as extreme as the real one.

For the groups A and B above, there are $\binom{10}{5} = 252$ ways to choose which five of the ten values are labelled A. The observed difference in means is 1.92. Of the 252 splits, 3 give a difference of at least 1.92, so the one-sided exact p-value is $3/252 = 0.0119$; 6 give a difference of at least 1.92 in absolute value, so the two-sided p-value is $6/252 = 0.0238$. The observed split is one of the three, which is why the p-value can never be zero: the real labelling always counts.

The permutation test makes no assumption about the shape of the distribution. Its key assumption is **exchangeability** under the null: the labels could have been swapped without changing the joint distribution. That holds after random assignment in an experiment, but it fails if, for instance, one group has a larger variance even when the means are equal. The test then tests "same distribution", not "same mean". When the number of rearrangements is too large to enumerate, draw a random sample of $B$ of them; the conventional Monte Carlo p-value $(1 + \#\{\text{at least as extreme}\})/(B + 1)$ counts the observed labelling and is never zero.

**Paired permutation tests** flip signs instead of swapping labels: under $H_0$, each paired difference is equally likely to be positive or negative, so the null distribution comes from the $2^n$ sign patterns.

**Rank tests** replace values by their ranks, which makes them robust to outliers and skew.

- The **Mann-Whitney U test** (also called the Wilcoxon rank-sum test) compares two independent groups. $U$ counts, over all pairs with one value from each group, how many times the group-1 value is larger. Under $H_0$ that the two distributions are identical, $U/(n_1 n_2)$ estimates $P(X_1 > X_2) = 0.5$. It tests whether one distribution tends to give larger values; it is a test of medians only if the two distributions have the same shape. For A and B, $U = 23$ out of a possible 25 and the exact two-sided $p = 0.0317$.
- The **Wilcoxon signed-rank test** is the paired version: rank the absolute differences, then sum the ranks of the positive ones.

Rank tests lose surprisingly little power when the data really are normal (the Mann-Whitney test has asymptotic relative efficiency $3/\pi \approx 0.955$ against the $t$ test), and gain a lot when there are outliers. With very small samples, though, they have a floor: with two groups of 3, the smallest possible two-sided Mann-Whitney p-value is $2/\binom{6}{3} = 0.1$, so it can never reach significance at 5%. Know that before you design an experiment with three replicates.

Pause and predict: with 4 paired differences, all positive, what is the smallest two-sided p-value a sign-flip permutation test can give? (There are $2^4 = 16$ sign patterns; all positive and all negative are the two most extreme, so $2/16 = 0.125$.)

# Tests and confidence intervals
**Duality.** A two-sided test at level $\alpha$ and a $100(1 - \alpha)\%$ confidence interval are the same information arranged differently:
$$\mu_0 \text{ is rejected at level } \alpha \iff \mu_0 \text{ lies outside the } 100(1-\alpha)\% \text{ confidence interval}.$$
For the $t$ procedures this is a one-line calculation: $|(\bar x - \mu_0)/(s/\sqrt n)| \ge t^*$ is equivalent to $\mu_0 \notin \bar x \pm t^* s/\sqrt n$. More generally, if you have a test for every possible null value, the set of values not rejected is a confidence set; this is called **inverting a test**, and it is how the Wilson and Clopper-Pearson intervals for a proportion are built.

The interval is more informative than the test. The 12 bottles in worked example 2 give a 95% interval of $(497.59, 499.38)$ ml for the mean. The test only says "500 is rejected". The interval says which means are plausible, how precisely the data pin it down, and whether the shortfall (between about 0.6 and 2.4 ml) matters to anyone. Report both.

**One-sided tests** correspond to one-sided confidence bounds. A one-sided test at 5% matches a 95% upper or lower bound, not the 95% two-sided interval, which matches a two-sided test.

**The Neyman-Pearson lemma.** How should a test statistic be chosen? For testing a simple null $H_0: \theta = \theta_0$ against a simple alternative $H_1: \theta = \theta_1$, the lemma says that the most powerful test of size $\alpha$ rejects when the **likelihood ratio** is large:
$$\Lambda(x) = \frac{L(\theta_1; x)}{L(\theta_0; x)} \ge k, \quad \text{with } k \text{ chosen so that } P(\Lambda \ge k \mid H_0) = \alpha.$$
*Idea of the proof.* Let $R^*$ be the likelihood ratio region and $R$ any other region of size at most $\alpha$. On $R^* \setminus R$, $f_1 \ge k f_0$; on $R \setminus R^*$, $f_1 < k f_0$. So
$$P_1(R^*) - P_1(R) = \int_{R^* \setminus R} f_1 - \int_{R \setminus R^*} f_1 \ge k\left(\int_{R^* \setminus R} f_0 - \int_{R \setminus R^*} f_0\right) = k\big(P_0(R^*) - P_0(R)\big) \ge 0.$$
The likelihood ratio region gains the most alternative probability per unit of null probability spent. $\blacksquare$ For normal means, the likelihood ratio is an increasing function of $\bar x$, so the $z$ test is the most powerful test; and because the region does not depend on which $\mu_1 > \mu_0$ was chosen, the one-sided $z$ test is **uniformly most powerful** against all of them. The stretch problem works this through. For composite hypotheses, the **generalised likelihood ratio test** uses $2\log(\text{max likelihood under } H_1 / \text{max likelihood under } H_0)$, which by Wilks' theorem is approximately $\chi^2$ with degrees of freedom equal to the number of constrained parameters. Many named tests, including the chi-squared tests and the tests in generalised linear models such as DESeq2's likelihood ratio test, are of this form.

# Hypothesis tests in Python
SciPy's `scipy.stats` implements every test in this lesson and returns an object with `.statistic` and `.pvalue` (and, for $t$ tests, `.df` and `.confidence_interval()`). The code below reproduces the numbers in this lesson; it was run with NumPy 2.5 and SciPy 1.18.

```python
import numpy as np
from scipy import stats

# 1. Exact binomial test: 15 successes in 20 trials, H0: p = 0.5
res = stats.binomtest(15, n=20, p=0.5, alternative="greater")
print(f"one-sided p = {res.pvalue:.4f}")                      # 0.0207
print(f"two-sided p = {stats.binomtest(15, 20, 0.5).pvalue:.4f}")  # 0.0414

# 2. One-sample t-test: do the bottles hold 500 ml on average?
x = np.array([498.2, 501.1, 497.6, 499.0, 496.8, 500.4,
              497.9, 498.5, 499.7, 496.5, 498.8, 497.3])
t = stats.ttest_1samp(x, popmean=500)
print(f"t = {t.statistic:.3f}, df = {t.df}, p = {t.pvalue:.4f}")  # t = -3.737, p = 0.0033
print(t.confidence_interval(0.95))                           # (497.59, 499.38)

# 3. Welch two-sample test (note equal_var=False) and an exact permutation test
a = np.array([12.1, 14.3, 13.8, 15.2, 14.9])
b = np.array([11.2, 12.5, 11.9, 13.1, 12.0])
w = stats.ttest_ind(a, b, equal_var=False)
print(f"Welch t = {w.statistic:.3f}, df = {w.df:.2f}, p = {w.pvalue:.4f}")  # 3.039, 6.42, 0.0210
perm = stats.permutation_test((a, b), lambda u, v: u.mean() - v.mean(),
                              permutation_type="independent", n_resamples=np.inf)
print(f"exact permutation p = {perm.pvalue:.4f}")             # 6/252 = 0.0238

# 4. Chi-squared test of independence and Fisher's exact test on a 2x2 table
table = np.array([[30, 20],     # treatment: responded, did not
                  [18, 32]])    # control
chi2, p, dof, expected = stats.chi2_contingency(table, correction=False)
print(f"chi2 = {chi2:.3f}, df = {dof}, p = {p:.4f}")          # 5.769, 1, 0.0163
print(f"Fisher p = {stats.fisher_exact(table).pvalue:.4f}")   # 0.0272

# 5. Under H0, p-values are uniform: about 5% fall below 0.05
rng = np.random.default_rng(1)
sims = rng.normal(0, 1, size=(100_000, 10))
pvals = stats.ttest_1samp(sims, 0, axis=1).pvalue
print(f"fraction of null p-values below 0.05: {np.mean(pvals < 0.05):.4f}")  # about 0.050
```

Points that catch people out in the software:

- `ttest_ind` uses the **pooled** test by default (`equal_var=True`); pass `equal_var=False` for Welch.
- `ttest_rel` is the paired test; it is identical to `ttest_1samp` on the differences.
- `chi2_contingency` applies **Yates' correction** to $2 \times 2$ tables unless `correction=False`.
- Every test is two-sided unless you set `alternative="greater"` or `"less"`, and the direction refers to the first argument minus the second.
- Most functions accept `axis=`, so thousands of tests (one per gene, say) run in a single vectorised call, as in part 5. That speed is exactly what makes multiple testing, the next lesson, unavoidable.
- `permutation_test` with `n_resamples=np.inf` enumerates every rearrangement when that is feasible; otherwise it samples them.

# What a p-value is not
In 2016 the American Statistical Association issued its first ever statement on a specific matter of practice, on p-values (Wasserstein and Lazar, *The American Statistician*). Its six principles are worth knowing nearly word for word, because they are the standard answer to "criticise this use of testing".

1. P-values can indicate how incompatible the data are with a specified statistical model.
2. P-values do not measure the probability that the studied hypothesis is true, or the probability that the data were produced by random chance alone.
3. Scientific conclusions and business or policy decisions should not be based only on whether a p-value passes a specific threshold.
4. Proper inference requires full reporting and transparency.
5. A p-value, or statistical significance, does not measure the size of an effect or the importance of a result.
6. By itself, a p-value does not provide a good measure of evidence regarding a model or hypothesis.

**Misreadings to recognise.** If $p = 0.03$, it is **not** true that:

- there is a 3% chance the null hypothesis is true (that is $P(H_0 \mid \text{data})$, which needs a prior);
- there is a 3% chance the result is due to chance (the same error in different words);
- there is a 97% chance the alternative is true, or that the result will replicate;
- the effect is large or important;
- $p = 0.20$ means "no effect" (absence of evidence is not evidence of absence, especially with low power).

What *is* true: if $H_0$ and every assumption of the test held, data at least this extreme would occur 3% of the time. Note also that the p-value tests the whole model, not just the hypothesis: a small p-value can come from a violated assumption (dependence, outliers, a wrong distribution) rather than a false null.

**How often is a significant result true?** Consider many studies, a fraction $\pi$ of which test a real effect. Each real effect is detected with probability equal to the power; each true null gives a false positive with probability $\alpha$. Of all significant results, the fraction that are real, the **positive predictive value**, is
$$\text{PPV} = \frac{\pi \cdot \text{power}}{\pi \cdot \text{power} + (1 - \pi)\alpha}.$$
With $\pi = 0.1$, power 0.8 and $\alpha = 0.05$: $\text{PPV} = 0.08/(0.08 + 0.045) = 0.64$, so more than a third of the "discoveries" are false. With power 0.2 it drops to 0.31. With $\pi = 0.5$ and power 0.8 it is 0.94. The lesson is that the reliability of a significant result depends on the field's prior odds and the study's power, not just on $\alpha$. This calculation, run across thousands of genes, *is* the false discovery rate of the next lesson.

**p-hacking and the garden of forking paths.** Every choice made after seeing the data (which outliers to drop, which covariates to include, which subgroup to report, which of several outcomes to emphasise, when to stop collecting) is a chance to find $p < 0.05$ by luck. MSMB (Section 6.6) calls this p-value hacking. Even without intent, trying several reasonable analyses and reporting the one that "worked" inflates the false positive rate far above 5%.

**Optional stopping** is the cleanest example. A researcher collects data in batches of 10, runs a $t$ test after each batch, and stops as soon as $p < 0.05$, up to 100 observations. When the null is true, in 20,000 simulations this procedure declared significance 20.1% of the time, four times the nominal rate. Each individual test is valid; the procedure is not, because it gives the null ten chances to look unlikely. Sequential designs that allow early stopping exist (group sequential tests with adjusted thresholds, alpha spending), but the stopping rule must be fixed in advance and the thresholds adjusted for it.

The remedies are procedural rather than mathematical: pre-register the hypothesis, the outcome, the test and the sample size; report every test run; give effect sizes with confidence intervals; and treat a single $p$ just below 0.05 as a reason to replicate, not a conclusion.

# Testing in genomics and single-cell data
A test is only as good as its null distribution, and in high-throughput biology the null distribution is where most mistakes happen. Two errors dominate single-cell analysis, and both are discussed in the Single-cell Best Practices book (the chapter on differential gene expression) and in Heumos et al. (2023).

**Pseudoreplication: the wrong unit of replication.** A single-cell experiment might have three donors per condition and thousands of cells per donor. It is tempting to compare conditions with a test that treats every cell as an independent observation. But cells from the same donor share that donor's genetics, environment and sample handling, so they are not independent replicates of the condition: the true sample size for a comparison between conditions is the number of donors, not the number of cells. Treating cells as replicates makes the standard error far too small.

A simulation shows the size of the problem. Take two conditions with three donors each, 200 cells per donor, no real difference between conditions, a donor effect with standard deviation 0.5 and cell-level noise with standard deviation 1. A $t$ test on all 600 versus 600 cells rejected the true null at the 5% level in 76.3% of 2,000 simulated experiments. Averaging the cells within each donor first and testing the six donor means (a **pseudobulk** analysis) rejected in 4.7%, close to the nominal 5%. Squair et al. (2021) showed on real data that cell-level tests produce hundreds of false discoveries, and that pseudobulk methods, which aggregate counts per donor and sample and then use a bulk RNA-seq method such as DESeq2 or edgeR, are far more reliable. Mixed models with a random effect for donor are the other principled option.

**Double dipping: testing the clusters you just found.** The second error is subtler. A standard workflow clusters cells, then tests each gene for differences between clusters to find "marker genes". But the clusters were chosen precisely because the cells in them differ in expression. Testing for a difference between groups defined by that difference uses the data twice, and the p-values are no longer valid: even pure noise, clustered into two groups, will produce "significant" markers. The marker p-values are still useful for *ranking* genes to help annotate clusters, but they are not evidence that the clusters are real. Valid alternatives include splitting the data (cluster on one half, test on the other, or count splitting for count data) and selective inference methods that condition on the clustering. The lesson on single-cell clustering and annotation uses marker genes in exactly this ranking sense.

**Discreteness and many zeros.** Counts are discrete, and single-cell counts are mostly zeros. Tests based on normal approximations can behave badly for low counts, and as shown earlier, discrete p-values are conservative. Count-based models (negative binomial generalised linear models) are the standard for differential expression, with Wald or likelihood ratio tests on the coefficients.

**Thousands of tests at once.** A differential expression analysis runs one test per gene, typically 10,000 to 20,000 of them. At $\alpha = 0.05$, if no gene changed at all you would still expect 500 to 1,000 "significant" genes. Controlling errors across a whole family of tests, by the family-wise error rate or the false discovery rate, is the subject of the next lesson.

All examples here use simulated data; no real patient or donor data are involved.

# How this is assessed
University and A level questions on testing come in a small number of types, and each has a method.

- **"Carry out a test" questions.** (1) State $H_0$ and $H_1$ in terms of a named population parameter, with the direction fixed by the question, not by the data. (2) Name the test and justify it from the design: paired or independent, known or unknown variance, counts or measurements, sample size. (3) State the assumptions (independence first, then distributional ones). (4) Compute the statistic, showing the standard error. (5) Give the p-value or compare with a critical value, quoting degrees of freedom. (6) Conclude in context with non-absolute language: "there is evidence at the 5% level that the mean fill is below 500 ml", never "this proves".
- **"Find the critical region" questions** for discrete distributions: tabulate tail probabilities, choose the most extreme region whose probability does not exceed $\alpha$ (for two-tailed tests, at most $\alpha/2$ in each tail), and state the actual significance level.
- **Power and sample size questions:** write the statistic's distribution under the alternative, find the probability of landing in the rejection region, or solve for $n$ and round up.
- **"Which test?" and "criticise" questions:** look for paired data analysed as independent, pseudoreplication, unequal variances with the pooled test, small expected counts in a chi-squared test, one-sided tests chosen after the event, multiple testing, optional stopping, and confusion of significance with importance.
- **Interpretation questions:** define the p-value precisely, and say what it is not.
- **Proof questions:** uniformity of the p-value, the power formula, the Neyman-Pearson lemma, and the duality with intervals.

Questions in this lesson's bank are tagged by section; the written ones are marked in the M1/A1/B1 style used in A level and in many university mark schemes, where M marks are for method, A marks for accurate answers that depend on the method, and B marks for independent correct statements.

# Worked examples
::: example d1 | An exact binomial test
A clinic claims that a new physiotherapy routine helps more than half of patients with a particular injury. In a trial, 15 of 20 patients improve. (a) State suitable hypotheses. (b) Find the critical region for a one-sided test at the 5% level and its actual significance level. (c) Carry out the test and give the p-value. (d) What would the two-sided p-value be?
--- solution
**(a)** Let $p$ be the probability that a patient improves. $H_0: p = 0.5$, $H_1: p > 0.5$. The alternative is one-sided because the claim is "more than half".

**(b)** Under $H_0$, $X \sim B(20, 0.5)$. $P(X \ge 14) = 0.0577 > 0.05$ and $P(X \ge 15) = 0.0207 \le 0.05$. So the critical region is $X \ge 15$, with actual significance level 0.0207 (2.07%).

**(c)** The observed $x = 15$ lies in the critical region. The p-value is $P(X \ge 15 \mid H_0) = 0.0207 < 0.05$. Reject $H_0$: there is evidence at the 5% level that the routine helps more than half of patients.

**(d)** The null distribution is symmetric about 10, so the two-sided p-value is $P(X \ge 15) + P(X \le 5) = 2 \times 0.0207 = 0.0414$. It is still below 0.05, but a two-sided test is only appropriate if a worse-than-chance result would also have been of interest, which must be decided before the trial.
:::

::: example d2 | A one-sample t test with an interval
A bottling line should fill bottles with 500 ml. A sample of 12 bottles holds (ml) 498.2, 501.1, 497.6, 499.0, 496.8, 500.4, 497.9, 498.5, 499.7, 496.5, 498.8, 497.3. Test at the 5% level whether the mean fill differs from 500 ml, and give a 95% confidence interval.
--- solution
**Hypotheses.** $H_0: \mu = 500$, $H_1: \mu \ne 500$, where $\mu$ is the mean fill of all bottles from the line.

**Test and assumptions.** The standard deviation is unknown and $n = 12$ is small, so use a one-sample $t$ test, assuming the fills are independent and roughly normal (a dot plot shows no outliers or strong skew).

**Statistic.** $\bar x = 498.483$, $s = 1.406$, so $\operatorname{SE} = 1.406/\sqrt{12} = 0.4058$ and
$$t = \frac{498.483 - 500}{0.4058} = -3.737 \text{ on } 11 \text{ degrees of freedom}.$$

**p-value.** $p = 2P(t_{11} \ge 3.737) = 0.0033$. (Equivalently, $|t| = 3.737 > t_{11, 0.975} = 2.201$.)

**Conclusion.** Reject $H_0$ at the 5% level (indeed at 1%): there is strong evidence that the mean fill is not 500 ml.

**Interval.** $498.483 \pm 2.201 \times 0.4058 = (497.59, 499.38)$ ml. It excludes 500, consistent with the test, and shows the line underfills by between about 0.6 and 2.4 ml on average, which is the information a manager needs.
:::

::: example d2 | Sample size for a two-group experiment
A team plans an A/B test of a new search ranking. The outcome is time to first click, with standard deviation about 10 seconds in both arms. They want to detect a difference of 5 seconds with power 0.8 using a two-sided test at the 5% level. (a) Find the standardised effect size. (b) Find the number of users needed per arm using the normal approximation. (c) What would the power be with only 30 users per arm?
--- solution
**(a)** $\delta = 5/10 = 0.5$.

**(b)** For two independent groups,
$$n = \frac{2(z_{0.975} + z_{0.8})^2}{\delta^2} = \frac{2(1.960 + 0.842)^2}{0.25} = 62.8,$$
so 63 users per arm (round up). The exact $t$-based calculation gives 63.8, so 64 per arm.

**(c)** With $n = 30$ per arm, the expected value of the $z$ statistic under the alternative is $\delta\sqrt{n/2} = 0.5\sqrt{15} = 1.936$, and the power is about $1 - \Phi(1.960 - 1.936) \approx 0.49$; the exact two-sample $t$ calculation gives 0.478. The experiment would miss a real 5-second effect more often than it found it, and any significant estimate it produced would tend to exaggerate the effect.
:::

::: example d3 | A 2x2 table three ways
In a randomised trial, 30 of 50 patients on a new treatment respond, against 18 of 50 on the control. (a) Test whether response is independent of treatment using the chi-squared test without continuity correction. (b) Show that the expected counts justify the test. (c) Compare with Yates' correction and Fisher's exact test, and explain the differences.
--- solution
**(a)** $H_0$: response is independent of treatment (equivalently, the response probabilities are equal). Row totals are 50 and 50, column totals 48 responders and 52 non-responders, $n = 100$. Expected counts: $50 \times 48/100 = 24$ responders and 26 non-responders in each row. Then
$$X^2 = \frac{(30-24)^2}{24} + \frac{(20-26)^2}{26} + \frac{(18-24)^2}{24} + \frac{(32-26)^2}{26} = 1.5 + 1.385 + 1.5 + 1.385 = 5.769,$$
on $(2-1)(2-1) = 1$ degree of freedom, giving $p = 0.0163$. Reject $H_0$ at the 5% level: the treatment group's response rate (60%) is higher than the control's (36%).

**(b)** All expected counts (24 and 26) are well above 5, so the chi-squared approximation is reliable.

**(c)** Yates' correction replaces each $|O - E| = 6$ by 5.5, giving $X^2 = 4.848$ and $p = 0.0277$. Fisher's exact test, conditioning on the margins and using the hypergeometric distribution, gives $p = 0.0272$. The corrected test approximates the exact one closely; the uncorrected test is slightly anti-conservative for a $2 \times 2$ table of this size. All three reject at 5%, so the conclusion is robust. With small expected counts, Fisher's exact test would be the only safe choice.
:::

::: example d3 | An exact permutation test
Two small groups of measurements are A: 12.1, 14.3, 13.8, 15.2, 14.9 and B: 11.2, 12.5, 11.9, 13.1, 12.0. (a) Describe an exact permutation test of the null hypothesis that the group labels are irrelevant, using the difference in means. (b) Given that exactly 6 of the possible label assignments give a difference at least as large in absolute value as the observed one, find the p-value. (c) Compare with Welch's test, and say which assumption each test needs.
--- solution
**(a)** The statistic is $\bar x_A - \bar x_B = 14.06 - 12.14 = 1.92$. Under $H_0$ the ten values would have been the same whatever the labels, so every one of the $\binom{10}{5} = 252$ ways of choosing five values to call A is equally likely. Compute the difference in means for each, giving the exact null distribution.

**(b)** The two-sided p-value is the proportion of assignments with $|\bar x_A - \bar x_B| \ge 1.92$: $6/252 = 0.0238$. (The 6 are the observed split, its mirror image, and two more in each direction.) Reject at 5%.

**(c)** Welch's test gives $t = 3.039$ on 6.42 degrees of freedom and $p = 0.0210$, close to the permutation value. Welch's test assumes independent, approximately normal observations within each group; the permutation test assumes only exchangeability under the null, which random assignment guarantees. With five observations per group, normality cannot be checked, so the permutation test's agreement is reassuring.
:::

::: stretch | The most powerful test, and how big a sample it needs
Let $X_1, \dots, X_n$ be iid $N(\mu, 4)$, so $\sigma = 2$. (a) Use the Neyman-Pearson lemma to find the most powerful test of size 0.05 of $H_0: \mu = 0$ against $H_1: \mu = 1$, and show that it rejects for large $\bar x$. (b) Explain why the same test is uniformly most powerful against $H_1: \mu > 0$. (c) Find the smallest $n$ for which the power at $\mu = 1$ is at least 0.9, and the critical value of $\bar x$ for that $n$. (d) Explain why no uniformly most powerful test exists against $H_1: \mu \ne 0$.
--- solution
**(a)** The likelihood ratio is
$$\Lambda = \frac{\prod \exp(-(x_i - 1)^2/8)}{\prod \exp(-x_i^2/8)} = \exp\!\left(\frac{1}{8}\sum (2x_i - 1)\right) = \exp\!\left(\frac{n(2\bar x - 1)}{8}\right),$$
an increasing function of $\bar x$. So $\Lambda \ge k$ is equivalent to $\bar x \ge c$, and size 0.05 requires $P(\bar X \ge c \mid \mu = 0) = 0.05$ with $\bar X \sim N(0, 4/n)$, giving $c = 1.645 \times 2/\sqrt n$. By the lemma, rejecting when $\bar x \ge 3.29/\sqrt n$ is most powerful.

**(b)** For any $\mu_1 > 0$ the likelihood ratio is $\exp(n(2\mu_1\bar x - \mu_1^2)/8)$, still increasing in $\bar x$, so the most powerful region is again $\bar x \ge c$ with the same $c$ (which depends only on the null). One test is most powerful against every alternative $\mu_1 > 0$ simultaneously: it is uniformly most powerful.

**(c)** Under $\mu = 1$, $\bar X \sim N(1, 4/n)$, so the power is $P(\bar X \ge c) = 1 - \Phi\big(1.645 - \sqrt n/2\big)$. Power $\ge 0.9$ needs $\sqrt n/2 - 1.645 \ge 1.2816$, so $\sqrt n \ge 5.853$, $n \ge 34.26$. The smallest $n$ is **35**, with power $1 - \Phi(1.645 - 2.958) = 0.905$ and critical value $c = 3.29/\sqrt{35} = 0.556$.

**(d)** Against $\mu_1 < 0$ the likelihood ratio is decreasing in $\bar x$, so the most powerful test rejects for small $\bar x$. No single region is most powerful in both directions, so for a two-sided alternative there is no UMP test; the usual two-sided $z$ test is instead UMP among unbiased tests, a weaker property.
:::

# Common mistakes
- **Reading the p-value as the probability that $H_0$ is true**, or that the result is "due to chance". It is the probability of data at least this extreme if $H_0$ is true.
- **Treating "not significant" as "no effect".** With low power, a real effect usually gives a large p-value. Report the confidence interval, which shows how large an effect remains plausible.
- **Treating "significant" as "important".** With huge samples, trivial effects are significant. Give the effect size.
- **Choosing a one-sided test after seeing the data**, which doubles the real type I error rate.
- **Stating hypotheses about the sample** ("$H_0: \bar x = 500$") instead of the population parameter.
- **Using the pooled $t$ test by default.** SciPy's `ttest_ind` does this unless you pass `equal_var=False`.
- **Analysing paired data as independent samples**, throwing away the pairing and violating independence.
- **Using a chi-squared test with small expected counts** instead of Fisher's exact test, or using observed rather than expected counts to check the rule.
- **Treating cells as independent replicates** in single-cell comparisons between conditions (pseudoreplication). The replicates are the donors or samples.
- **Testing marker genes between clusters found on the same data** and presenting the p-values as evidence that the clusters are real (double dipping).
- **Peeking and stopping when $p < 0.05$**, and other p-hacking.

# Exam technique
- Write hypotheses with a named parameter and define it in words: "Let $\mu$ be the mean fill in ml of all bottles produced by the line."
- Always state the test and the reason for it in one line, and the assumptions in one more; examiners award marks for both.
- Show the standard error before the statistic, and the degrees of freedom with the p-value.
- For discrete distributions, give the actual significance level of a critical region, and compare tail probabilities with $\alpha$ (or $\alpha/2$ per tail), not the single probability $P(X = x)$.
- Conclude in context with hedged language and the significance level: "There is sufficient evidence at the 5% level to suggest..."
- When asked to criticise a study, check in this order: the unit of replication and independence, pairing, the choice of test against the data type, assumptions, one-sided or two-sided, multiple testing, and effect size.
- In proofs, define the survival function or the rejection region explicitly before manipulating probabilities.

# Board notes
- **A level.** AQA 7357, Edexcel 9MA0 and OCR H240 examine binomial tests (critical regions and actual significance levels), tests for a normal mean with known variance and tests for correlation. Edexcel and OCR use "critical region" and expect the actual significance level for discrete tests. Further statistics options add $t$ tests, chi-squared tests of goodness of fit and independence (with the expected frequencies at least 5 rule and merging of classes), Wilcoxon tests and type I and II errors and power. A level answers must be in context with non-assertive conclusions.
- **University.** MIT 18.05 (classes 17 to 19) teaches NHST with rejection regions, significance and power, then $z$, $t$, chi-squared and $F$ tests, and contrasts frequentist and Bayesian inference. The Data 8 textbook builds testing from simulation and permutation before formulas. Cambridge Part IB Statistics proves the Neyman-Pearson lemma, uses generalised likelihood ratio tests and Wilks' theorem, and treats goodness of fit and contingency tables as likelihood ratio tests.
- **Genomics.** MSMB Chapter 6 frames testing for high-throughput data and leads directly into multiple testing; the Single-cell Best Practices book insists on pseudobulk or mixed-model tests across donors.

# Connections
- **Previous lesson, estimation and confidence intervals:** every test here is an interval turned inside out; the standard errors and pivots are the same.
- **Next lesson, multiple testing and the false discovery rate:** the positive predictive value calculation and the p-value histograms in this lesson are the foundations of Benjamini-Hochberg.
- **Sampling distributions and the central limit theorem:** they justify the $z$ approximation and the robustness of the $t$ test.
- **Information theory and likelihood:** the likelihood ratio, the Neyman-Pearson lemma and the KL divergence are closely linked; the expected log likelihood ratio under $H_1$ is the KL divergence from $H_1$ to $H_0$.
- **Regression and generalised linear models:** coefficient tests are $t$, Wald or likelihood ratio tests; DESeq2 uses Wald and likelihood ratio tests on negative binomial models.
- **Single-cell genomics:** pseudobulk differential expression, double dipping in marker detection, and the clustering and annotation lesson.

# Summary
- A test asks how surprising the data would be if $H_0$ were true. Its ingredients are hypotheses about parameters, a statistic, its null distribution, a rejection region of size at most $\alpha$, and a decision in context.
- The p-value is $P(T \text{ at least as extreme as observed} \mid H_0)$. Under a continuous null it is uniform on $(0, 1)$; for discrete tests it is super-uniform, so they are conservative.
- Type I error probability $\alpha$; type II error probability $\beta$; power $1 - \beta = 1 - \Phi(z_{1-\alpha} - \delta\sqrt n)$ for a one-sided $z$ test. For two groups, $n = 2(z_{1-\alpha/2} + z_{1-\beta})^2/\delta^2$ per group, 63 to 64 for $\delta = 0.5$.
- Use $t$ tests for means with unknown variance: one-sample, paired (on differences) or Welch for independent groups. Use exact binomial, chi-squared ($k - 1$ or $(r-1)(c-1)$ degrees of freedom, expected counts at least 5) or Fisher's exact test for counts.
- Permutation tests need only exchangeability; rank tests are robust to outliers but have a floor on the p-value in tiny samples.
- A two-sided level-$\alpha$ test rejects $\mu_0$ exactly when $\mu_0$ is outside the $100(1-\alpha)\%$ interval. The Neyman-Pearson lemma makes likelihood ratio tests most powerful.
- A p-value is not the probability that $H_0$ is true, nor a measure of effect size. The share of significant results that are real is $\pi \cdot \text{power}/(\pi \cdot \text{power} + (1-\pi)\alpha)$. Optional stopping and p-hacking destroy the error guarantee.
- In single-cell data, test across donors (pseudobulk), not cells, and do not treat marker p-values from clusters found on the same data as confirmatory.

# Sources
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 17 slides "Frequentist statistics and hypothesis testing" (statistics, NHST ingredients, rejection regions, significance level, $z$ tests and p-values), Reading 18 "Null hypothesis significance testing II" ($t$, chi-squared and two-sample tests, power) and Class 19 on NHST III and the comparison of frequentist and Bayesian inference.
- A. Adhikari, J. DeNero and D. Wagner, *Computational and Inferential Thinking* (Data 8 textbook), Chapter 11 "Testing Hypotheses" (11.1 Assessing a Model, 11.3 Decisions and Uncertainty, 11.4 Error Probabilities) and Chapter 12 "Comparing Two Samples" (12.1 A/B Testing, permutation tests).
- S. Holmes and W. Huber, *Modern Statistics for Modern Biology*, Chapter 6 "Testing": 6.3 the five steps of hypothesis testing, 6.4 types of error, 6.5 the $t$-test, 6.6 p-value hacking.
- R. L. Wasserstein and N. A. Lazar, "The ASA statement on p-values: context, process, and purpose", *The American Statistician* 70 (2016).
- J. W. Squair et al., "Confronting false discoveries in single-cell differential expression", *Nature Communications* 12 (2021); L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023); and the Single-cell Best Practices online book, chapter on differential gene expression, on pseudobulk testing, donors as replicates and double dipping.
- J. Neyman and E. S. Pearson, "On the problem of the most efficient tests of statistical hypotheses", *Philosophical Transactions of the Royal Society A* 231 (1933), for the lemma; R. A. Fisher, *The Design of Experiments* (1935), for the lady tasting tea.
- SciPy documentation for `binomtest`, `ttest_1samp`, `ttest_ind`, `ttest_rel`, `chi2_contingency`, `fisher_exact`, `mannwhitneyu` and `permutation_test`; statsmodels documentation for `TTestIndPower`.
- Every number in this lesson was computed in Python (NumPy 2.5, SciPy 1.18, statsmodels 0.15) and every code block was run. All data are simulated or invented for illustration.

# Retrieval
Q: Define a p-value precisely.
A: The probability, computed assuming $H_0$ is true, of obtaining a test statistic at least as extreme as the one observed.
Q: What is the distribution of a p-value when $H_0$ is true and the statistic is continuous?
A: Uniform on $(0, 1)$, so $P(p \le \alpha) = \alpha$. For a discrete statistic it is super-uniform: $P(p \le \alpha) \le \alpha$.
Q: Define type I error, type II error and power.
A: Type I: rejecting a true $H_0$ (probability $\alpha$). Type II: failing to reject a false $H_0$ (probability $\beta$). Power: $1 - \beta$, the probability of rejecting a false $H_0$.
Q: Give the power of a one-sided $z$ test with standardised effect $\delta$.
A: $1 - \Phi(z_{1-\alpha} - \delta\sqrt n)$.
Q: Sample size per group for a two-sided two-sample comparison?
A: $n = 2(z_{1-\alpha/2} + z_{1-\beta})^2/\delta^2$; about 63 (64 with the $t$ correction) for $\delta = 0.5$, power 0.8, $\alpha = 0.05$.
Q: Which two-sample $t$ test should be the default, and how do you get it in SciPy?
A: Welch's test, which does not assume equal variances: `ttest_ind(a, b, equal_var=False)`.
Q: Degrees of freedom for a chi-squared test of independence on an $r \times c$ table?
A: $(r - 1)(c - 1)$.
Q: When should you use Fisher's exact test instead of the chi-squared test?
A: When expected counts are small (the usual rule: any expected count below 5) in a $2 \times 2$ table.
Q: What does a permutation test assume?
A: Exchangeability under the null: the labels could be reassigned without changing the joint distribution.
Q: State the duality between tests and confidence intervals.
A: A two-sided level-$\alpha$ test rejects $\mu_0$ exactly when $\mu_0$ lies outside the $100(1-\alpha)\%$ confidence interval.
Q: What does the Neyman-Pearson lemma say?
A: For simple versus simple hypotheses, rejecting when the likelihood ratio $L_1/L_0$ exceeds a constant gives the most powerful test of its size.
Q: Give the positive predictive value of a significant result.
A: $\pi \cdot \text{power}/(\pi \cdot \text{power} + (1 - \pi)\alpha)$; 0.64 for $\pi = 0.1$, power 0.8, $\alpha = 0.05$.
Q: What is pseudoreplication in single-cell differential expression, and the fix?
A: Treating cells as independent replicates when the replicates are donors; aggregate per donor (pseudobulk) or use a mixed model.
Q: What is double dipping?
A: Testing for differences between clusters that were defined from the same data, which makes the p-values invalid.

# Questions
::: q mcq d1 id=ht-01 sec=1
What does a hypothesis test fundamentally assess?
- [ ] The probability that the alternative hypothesis is true
- [x] How surprising the observed data would be if the null hypothesis were true
- [ ] Whether the sample mean equals the population mean
- [ ] How large the effect is
--- explanation
A test computes probabilities in a world where $H_0$ holds. It says nothing directly about the probability of either hypothesis (that needs a prior), the sample mean is known exactly, and effect size needs an estimate and interval, not a test.
:::

::: q mcq d1 id=ht-02 sec=1 kind=detail
In the lady tasting tea experiment with 8 cups, 4 of each kind, what is the probability under the null of identifying all four "milk first" cups correctly?
- [ ] $1/16$
- [ ] $1/8$
- [x] $1/70$
- [ ] $1/256$
--- explanation
There are $\binom{8}{4} = 70$ equally likely ways to choose four cups, and only one is entirely correct. $1/16$ and $1/256$ treat the cups as independent guesses ($2^4$ or $2^8$), which ignores the fixed design of four of each.
:::

::: q numeric d2 id=ht-03 sec=2 answer=15 tol=0
$X \sim B(20, 0.5)$ under $H_0$. For a one-sided test of $H_0: p = 0.5$ against $H_1: p > 0.5$ at the 5% level, the critical region is $X \ge c$. Find $c$.
--- explanation
$P(X \ge 14) = 0.0577 > 0.05$, $P(X \ge 15) = 0.0207 \le 0.05$, so $c = 15$.
:::

::: q numeric d2 id=ht-04 sec=2 answer=0.0207 tol=0.0005 kind=detail
What is the actual significance level of the test in the previous question (to 4 decimal places)?
--- explanation
The actual size is $P(X \ge 15 \mid p = 0.5) = 0.0207$, below the nominal 0.05 because the statistic is discrete.
:::

::: q mcq d1 id=ht-05 sec=2 kind=detail
Which of these is a correctly stated null hypothesis for testing whether a machine's mean fill is 500 ml?
- [ ] $H_0: \bar x = 500$
- [x] $H_0: \mu = 500$, where $\mu$ is the mean fill of all bottles from the machine
- [ ] $H_0: \mu \ne 500$
- [ ] $H_0$: the sample shows no difference
--- explanation
Hypotheses concern population parameters, not sample statistics (the sample mean is simply known). $\mu \ne 500$ is the alternative, not the null, and "the sample shows no difference" is about the sample.
:::

::: q numeric d1 id=ht-06 sec=3 answer=0.0357 tol=0.0005
A statistic that is $N(0, 1)$ under $H_0$ takes the value $z = 2.1$. Find the two-sided p-value.
--- explanation
$2(1 - \Phi(2.1)) = 2 \times 0.01786 = 0.0357$.
:::

::: q numeric d1 id=ht-07 sec=3 answer=0.01 tol=0 kind=detail
A test statistic has a continuous distribution and $H_0$ is true. What is the probability that the p-value is at most 0.01?
--- explanation
Under a continuous null the p-value is uniform on $(0, 1)$, so $P(p \le 0.01) = 0.01$.
:::

::: q mcq d2 id=ht-08 sec=3
For a discrete test statistic, which statement about the p-value under $H_0$ is correct?
- [ ] It is exactly uniform on $(0, 1)$
- [x] $P(p \le u) \le u$ for every $u$, so the test is conservative
- [ ] $P(p \le u) \ge u$, so the test rejects too often
- [ ] It is always 0 or 1
--- explanation
Discrete p-values take only some values and are super-uniform. For the two-sided binomial test with $n = 20$, $P(p \le 0.05) = 0.0414$. Exact uniformity needs a continuous statistic; "rejects too often" reverses the inequality.
:::

::: q numeric d2 id=ht-09 sec=4 answer=0.804 tol=0.002
A one-sided $z$ test at the 5% level is used, and under the alternative the truth lies $\delta\sqrt n = 2.5$ standard errors above the null value. Find the power.
--- explanation
$1 - \Phi(1.645 - 2.5) = \Phi(0.855) = 0.804$.
:::

::: q numeric d2 id=ht-10 sec=4 answer=63 tol=0 kind=detail
Using the normal approximation, how many observations per group (rounded up) are needed to detect a standardised difference $\delta = 0.5$ between two independent groups with power 0.8 at two-sided $\alpha = 0.05$?
--- explanation
$2(1.960 + 0.842)^2/0.25 = 62.8$, rounded up to 63. (The exact $t$ calculation gives 64.)
:::

::: q mcq d2 id=ht-11 sec=4
Which change does **not** increase the power of a two-sample $t$ test against a fixed true difference?
- [ ] Increasing the sample size in each group
- [ ] Reducing measurement noise
- [ ] Raising $\alpha$ from 0.01 to 0.05
- [x] Switching from a one-sided test in the correct direction to a two-sided test
--- explanation
A two-sided test splits $\alpha$ between two tails, raising the critical value in the true direction, so power falls. The other three all raise power: larger $n$ and smaller $\sigma$ increase $\delta\sqrt n$, and a larger $\alpha$ lowers the critical value.
:::

::: q mcq d1 id=ht-12 sec=4 kind=detail
A type II error is:
- [ ] rejecting $H_0$ when it is true
- [x] failing to reject $H_0$ when it is false
- [ ] rejecting $H_0$ when it is false
- [ ] choosing the wrong test
--- explanation
Type II is a false negative, probability $\beta$. Rejecting a true null is type I; rejecting a false null is a correct decision, with probability equal to the power.
:::

::: q numeric d2 id=ht-13 sec=5 answer=0.092 tol=0.002
A sample of 16 observations has mean 10.9 and standard deviation 2.0. Test $H_0: \mu = 10$ against a two-sided alternative with a $t$ test. Give the p-value to 3 decimal places.
--- explanation
$t = 0.9/(2/4) = 1.8$ on 15 degrees of freedom; $p = 2P(t_{15} \ge 1.8) = 0.092$. Not significant at 5% (the critical value is 2.131).
:::

::: q mcq d2 id=ht-14 sec=5 kind=detail
Blood pressure is measured on 8 people before and after a change in diet. Which test is appropriate for the mean change?
- [ ] Welch's two-sample $t$ test
- [ ] Pooled two-sample $t$ test
- [x] Paired $t$ test (a one-sample $t$ test on the differences)
- [ ] Chi-squared test of independence
--- explanation
The same people are measured twice, so the measurements are paired. Two-sample tests wrongly assume independence and waste the reduction in variance that pairing gives; the chi-squared test is for counts.
:::

::: q mcq d2 id=ht-15 sec=5
With 20,000 users per arm, an A/B test finds a difference of 0.02 standard deviations with $p = 0.046$. What is the best conclusion?
- [ ] The new design has a large effect
- [ ] The result is probably a false positive because the sample is too large
- [x] There is some evidence of a real difference, but it is tiny and may not matter in practice
- [ ] The test is invalid because the p-value is close to 0.05
--- explanation
Large samples give small standard errors, so even trivial effects reach significance ($z = 0.02/\sqrt{2/20000} = 2.0$). Significance says nothing about size; a large sample does not cause false positives; and a p-value near 0.05 is valid, just not strong evidence.
:::

::: q numeric d2 id=ht-16 sec=6 answer=5.8 tol=0.01
A die is rolled 60 times, giving counts 14, 7, 10, 12, 5, 12 for faces 1 to 6. Compute the chi-squared goodness-of-fit statistic for a fair die.
--- explanation
Each $E_i = 10$. $X^2 = (16 + 9 + 0 + 4 + 25 + 4)/10 = 5.8$, on 5 degrees of freedom ($p = 0.326$): no evidence of bias.
:::

::: q numeric d1 id=ht-17 sec=6 answer=6 tol=0 kind=detail
How many degrees of freedom does a chi-squared test of independence on a $3 \times 4$ contingency table have?
--- explanation
$(3 - 1)(4 - 1) = 6$.
:::

::: q mcq d2 id=ht-18 sec=6 kind=detail
In a $2 \times 2$ table, one expected count is 2.4. Which is the best course of action?
- [ ] Use the chi-squared test; the observed counts are all above 5
- [x] Use Fisher's exact test
- [ ] Add 5 to every cell
- [ ] Use a two-sample $t$ test on the counts
--- explanation
The chi-squared approximation needs expected (not observed) counts of at least about 5. Fisher's exact test conditions on the margins and is exact. Adding constants changes the data, and a $t$ test is for measurements, not a table.
:::

::: q numeric d1 id=ht-19 sec=7 answer=252 tol=0 kind=detail
An exact permutation test compares two groups of 5 observations each. How many distinct ways are there to assign the group labels?
--- explanation
$\binom{10}{5} = 252$.
:::

::: q mcq d2 id=ht-20 sec=7
What does the Mann-Whitney U test assess when the two distributions may differ in shape?
- [ ] Whether the two means are equal
- [ ] Whether the two medians are equal
- [x] Whether a value from one group tends to be larger than a value from the other, $P(X_1 > X_2) = 0.5$
- [ ] Whether the two variances are equal
--- explanation
$U/(n_1 n_2)$ estimates $P(X_1 > X_2)$. It is a test of medians only when the shapes are the same, and it is not a test of means or variances.
:::

::: q mcq d3 id=ht-21 sec=7
An experiment has two groups of 3 replicates. Why can a two-sided Mann-Whitney test never give $p < 0.05$?
- [ ] Rank tests require at least 30 observations
- [x] There are only $\binom{6}{3} = 20$ possible rank splits, so the smallest two-sided p-value is $2/20 = 0.1$
- [ ] The test statistic is always zero for small groups
- [ ] Ties are inevitable with 6 observations
--- explanation
Even the most extreme split has two-sided p-value $0.1$. There is no rule requiring 30 observations, $U$ is not always zero, and ties are not inevitable.
:::

::: q mcq d2 id=ht-22 sec=8
A 95% confidence interval for a mean is $(497.6, 499.4)$. Which statement is correct?
- [x] A two-sided test at the 5% level would reject $H_0: \mu = 500$
- [ ] A two-sided test at the 1% level would certainly reject $H_0: \mu = 500$
- [ ] A test at the 5% level would reject $H_0: \mu = 498$
- [ ] There is a 95% probability that $\mu$ is in the interval
--- explanation
500 lies outside the 95% interval, so it is rejected at 5% by duality. The 99% interval is wider and might contain 500 (here $p = 0.0033$ so it does not, but you cannot tell from the 95% interval alone). 498 is inside, so it is not rejected. The last option is the classic misreading of a confidence interval.
:::

::: q mcq d3 id=ht-23 sec=8 kind=detail
According to the Neyman-Pearson lemma, the most powerful test of a simple null against a simple alternative rejects when:
- [ ] the p-value is below 0.05
- [x] the likelihood ratio $L(\theta_1)/L(\theta_0)$ exceeds a constant fixed by the size
- [ ] the maximum likelihood estimate exceeds $\theta_0$
- [ ] the data are more likely under the null than under the alternative
--- explanation
The lemma is about the likelihood ratio. The third option is true for one-sided normal tests as a consequence, not in general; the last option reverses the ratio.
:::

::: q mcq d2 id=ht-24 sec=9 kind=detail
What does `scipy.stats.ttest_ind(a, b)` compute with its default arguments?
- [ ] Welch's $t$ test
- [x] The pooled (equal-variance) two-sample $t$ test, two-sided
- [ ] A paired $t$ test
- [ ] A one-sided test that the mean of `a` exceeds that of `b`
--- explanation
The default is `equal_var=True`, the pooled test, and `alternative="two-sided"`. Welch needs `equal_var=False`; the paired test is `ttest_rel`.
:::

::: q numeric d2 id=ht-25 sec=10 answer=0.64 tol=0.005
In a field where 10% of tested hypotheses are true effects, studies have power 0.8 and use $\alpha = 0.05$. What proportion of significant results are true effects?
--- explanation
$\text{PPV} = 0.1 \times 0.8/(0.1 \times 0.8 + 0.9 \times 0.05) = 0.08/0.125 = 0.64$.
:::

::: q mcq d2 id=ht-26 sec=10
A study reports $p = 0.03$ for a new drug. Which statement is correct?
- [ ] There is a 3% chance the drug has no effect
- [ ] There is a 97% chance the drug works
- [x] If the drug had no effect and the model's assumptions held, results at least this extreme would occur 3% of the time
- [ ] The drug's effect is large
--- explanation
The p-value is computed assuming $H_0$, so it cannot be the probability of $H_0$ or $H_1$ (both need a prior). It says nothing about effect size.
:::

::: q mcq d3 id=ht-27 sec=10
A researcher tests after every 10 observations, up to 100, stopping as soon as $p < 0.05$. If the null is true, the probability of eventually declaring significance is closest to:
- [ ] 0.05
- [ ] 0.10
- [x] 0.20
- [ ] 0.50
--- explanation
Each look is another chance for noise to cross the threshold. Simulation gives about 0.20. Not 0.05, because the procedure has ten chances; not $1 - 0.95^{10} = 0.40$ or more, because successive tests share most of their data and are strongly correlated.
:::

::: q mcq d2 id=ht-28 sec=11 kind=detail
A single-cell study compares 3 patients with 3 controls, with about 2,000 cells each. What is the effective sample size for testing a gene's mean expression between conditions?
- [ ] 12,000 cells
- [ ] 6,000 cells per condition
- [x] 3 donors per condition
- [ ] 1, because it is one experiment
--- explanation
Cells from the same donor are not independent replicates of the condition; donors are. Treating cells as replicates is pseudoreplication and produces far too many false positives (76% versus 5% in this lesson's simulation).
:::

::: q mcq d3 id=ht-29 sec=11
Cells are clustered, and then each gene is tested for differential expression between cluster 1 and cluster 2 using the same cells. Why are the p-values invalid as evidence that the clusters differ?
- [ ] Clustering removes the genes' variance
- [x] The clusters were chosen because they differ, so the null distribution assumed by the test does not apply (double dipping)
- [ ] The tests are not two-sided
- [ ] Single-cell counts cannot be tested
--- explanation
Using the data to define the groups and then to test them is double dipping: even noise gives "significant" markers. The p-values remain useful for ranking marker genes, but not as confirmatory evidence. The other options are false.
:::

::: q mcq d2 id=ht-30 sec=12
A question asks you to "test at the 5% level whether the proportion has increased" and you observe a decrease. What should you do?
- [ ] Switch to a two-sided test
- [ ] Switch to a left-sided test
- [x] Keep the right-sided test fixed by the question; the p-value is large and you do not reject $H_0$
- [ ] Report that the test is invalid
--- explanation
The alternative is fixed by the question before the data are seen. Changing direction after seeing the data inflates the type I error rate. A decrease simply gives a large one-sided p-value.
:::

::: q written d2 id=ht-31 sec=3 marks=5
Let $T$ be a test statistic with a continuous distribution under $H_0$ and survival function $G(t) = P(T \ge t \mid H_0)$. Let $p = G(T)$. (a) Prove that $p \sim U(0, 1)$ under $H_0$. (b) Deduce the type I error rate of the rule "reject when $p \le \alpha$". (c) Explain briefly why this fails for discrete statistics, and in which direction.
--- markscheme
- M1 For $u \in (0, 1)$, uses continuity of $G$ to find $t_u$ with $G(t_u) = u$.
- M1 Shows $\{G(T) \le u\} = \{T \ge t_u\}$ (up to probability zero), using that $G$ is non-increasing.
- A1 Concludes $P(p \le u) = G(t_u) = u$, so $p$ is uniform.
- B1 Type I error rate is $P(p \le \alpha \mid H_0) = \alpha$.
- B1 Discrete statistics give only some p-values, so $P(p \le \alpha) \le \alpha$: conservative (for example 0.0414 for the two-sided binomial test with $n = 20$).
--- model
(a) Fix $u \in (0, 1)$. $G$ is continuous and decreases from 1 to 0, so there is $t_u$ with $G(t_u) = u$. Since $G$ is non-increasing, $G(T) \le u$ if and only if $T \ge t_u$, except on a set where $G$ is constant, which has probability zero. So $P(p \le u) = P(T \ge t_u) = G(t_u) = u$, which is the distribution function of $U(0, 1)$.
(b) $P(\text{reject} \mid H_0) = P(p \le \alpha) = \alpha$.
(c) If $T$ is discrete, $G$ jumps, so most values $u$ are not attained and $P(p \le u)$ equals the largest attainable value not exceeding $u$, which is at most $u$. The test is conservative: its actual size is below $\alpha$.
--- explanation
Name the property (non-increasing, continuous) each time you use it; that is where the method marks are.
:::

::: q written d2 id=ht-32 sec=5 marks=6
Eight people have their resting heart rate measured before and after a training programme. Before: 142, 138, 150, 145, 160, 155, 148, 152. After: 137, 135, 146, 146, 151, 150, 144, 149. (a) State suitable hypotheses and justify your choice of test. (b) Carry out the test at the 5% level. (c) Give a 95% confidence interval for the mean change. (d) Name a test you could use if the differences looked strongly non-normal.
--- markscheme
- B1 $H_0: \mu_D = 0$, $H_1: \mu_D \ne 0$, $\mu_D$ the population mean of after minus before; paired $t$ test because each person is measured twice.
- M1 Computes the differences $-5, -3, -4, 1, -9, -5, -4, -3$, with $\bar d = -4$ and $s_d = 2.777$.
- M1 $t = -4/(2.777/\sqrt 8) = -4.073$ on 7 degrees of freedom.
- A1 $p = 0.0047 < 0.05$ (or $|t| > 2.365$): reject $H_0$; evidence that the mean rate changed (fell).
- A1 Interval $-4 \pm 2.365 \times 0.982 = (-6.32, -1.68)$.
- B1 Wilcoxon signed-rank test (or a sign-flip permutation test).
--- model
(a) The same people are measured twice, so analyse the differences $d = \text{after} - \text{before}$ with a paired $t$ test of $H_0: \mu_D = 0$ against $H_1: \mu_D \ne 0$, assuming the differences are independent across people and roughly normal.
(b) $d = -5, -3, -4, 1, -9, -5, -4, -3$; $\bar d = -4.0$, $s_d = 2.777$, $\operatorname{SE} = 2.777/\sqrt 8 = 0.982$; $t = -4.073$ on 7 degrees of freedom, $p = 0.0047$. Reject $H_0$ at 5%: there is evidence that the programme changes resting heart rate; on average it fell.
(c) $t_{7, 0.975} = 2.365$, so $-4.0 \pm 2.365 \times 0.982 = (-6.32, -1.68)$ beats per minute.
(d) The Wilcoxon signed-rank test (here $p = 0.0156$), or an exact sign-flip permutation test.
--- explanation
An unpaired analysis of these numbers would mix the large differences between people into the noise and could miss the effect.
:::

::: q written d3 id=ht-33 sec=4 marks=5
A team will compare two independent groups with a two-sided test at the 5% level. The outcome has standard deviation 10 in each group and the smallest difference worth detecting is 4. (a) Derive the per-group sample size formula $n = 2(z_{1-\alpha/2} + z_{1-\beta})^2/\delta^2$, stating the approximation you make. (b) Find $n$ for power 0.9. (c) Explain why an underpowered study that does reach significance tends to overestimate the effect.
--- markscheme
- M1 $\operatorname{SE}(\bar X_1 - \bar X_2) = \sigma\sqrt{2/n}$, so under the alternative $Z \sim N(\delta\sqrt{n/2}, 1)$.
- M1 Ignores the far tail, sets $1 - \Phi(z_{1-\alpha/2} - \delta\sqrt{n/2}) = 1 - \beta$ and solves.
- A1 $\delta = 0.4$; $n = 2(1.960 + 1.282)^2/0.16 = 131.3$, so 132 per group.
- B1 Only samples in which noise pushed the estimated difference beyond the critical value are significant.
- B1 So, conditional on significance, the estimate is biased upwards (the winner's curse), and more so the lower the power.
--- model
(a) $Z = (\bar X_1 - \bar X_2)/(\sigma\sqrt{2/n})$. If the true difference is $\Delta$, then $Z \sim N(\delta\sqrt{n/2}, 1)$ with $\delta = \Delta/\sigma$. Ignoring the negligible probability of rejecting in the wrong tail, the power is $1 - \Phi(z_{1-\alpha/2} - \delta\sqrt{n/2})$. Setting this to $1 - \beta$ gives $z_{1-\alpha/2} - \delta\sqrt{n/2} = -z_{1-\beta}$, so $n = 2(z_{1-\alpha/2} + z_{1-\beta})^2/\delta^2$.
(b) $\delta = 4/10 = 0.4$; $n = 2(1.960 + 1.2816)^2/0.16 = 131.3$, so 132 per group (the exact $t$ calculation gives 132.3, so 133).
(c) With low power, the test only reaches significance when the observed difference happens to be well above the truth, because the critical value lies above the true mean of the statistic. Averaging over the significant studies alone therefore gives an estimate that is too large.
:::

::: q written d3 id=ht-34 sec=11 marks=5
A study measures a gene's expression in 2,400 cells from 4 patients and 2,400 cells from 4 healthy donors. The authors run a Wilcoxon test on all 4,800 cells and report $p = 10^{-12}$. (a) Identify the main statistical flaw. (b) Explain why it makes the p-value too small. (c) Describe a better analysis. (d) Explain how the experiment's design limits what any analysis can show.
--- markscheme
- B1 Pseudoreplication: cells are treated as independent replicates, but the condition was applied at the level of individuals.
- M1 Cells from the same person share a person-level effect, so they are correlated; the effective sample size is near the number of people, not cells.
- A1 The test's standard error (or null distribution) assumes 4,800 independent units, so it is far too narrow and the p-value too small; differences between individuals are mistaken for an effect of the condition.
- B1 Pseudobulk: sum or average counts per person, then compare the 4 versus 4 profiles with a bulk method (DESeq2 or edgeR) or a $t$ test; or a mixed model with a random effect for person.
- B1 With 4 people per group, power is limited, and the conclusion generalises only as far as those individuals represent their populations.
--- model
(a) The unit of replication is the person, but the test treats cells as replicates (pseudoreplication).
(b) Cells within a person are correlated through that person's genetics and sample handling, so 4,800 cells carry roughly the information of 8 people about the condition. The test assumes independence, so it underestimates the variability between conditions and produces an absurdly small p-value. In this lesson's simulation, a cell-level test rejected a true null 76% of the time.
(c) Aggregate to pseudobulk profiles per person and test 4 against 4 with DESeq2 or edgeR, or fit a mixed model with a random intercept per person.
(d) Only 8 independent units exist, so power is modest whatever method is used; more donors, not more cells, is the way to more evidence.
:::
