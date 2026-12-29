---
id: ds.statistics-foundations.bayesian-inference-basics
title: Bayesian inference basics
version: 1
updated: 2026-12-29
minutes: 115
---
# Objectives
- State Bayes' theorem in its probability, proportional and odds forms, and use it to update belief about discrete hypotheses, including the base-rate effect.
- Explain the roles of the prior, the likelihood, the evidence (marginal likelihood) and the posterior, and why the evidence can usually be ignored until the end.
- Derive and use the three core conjugate models: beta-binomial, gamma-Poisson and normal-normal with known variance, and read each posterior as a compromise between prior and data.
- Summarise a posterior with a mean, median or mode and a credible interval (equal-tailed or highest density), and explain exactly how a credible interval differs from a confidence interval.
- Compute posterior predictive probabilities and explain why they are wider than plug-in predictions.
- Choose priors deliberately (flat, Jeffreys, weakly informative, informative), check sensitivity to the prior, and recognise when the prior matters.
- Compute a posterior by grid approximation and by a simple Metropolis sampler in Python, and check one against the other.
- Recognise Bayesian ideas in genomics: empirical Bayes shrinkage (as in DESeq2 and limma) and Bayes factors, including Lindley's paradox.

# Prerequisites
- Conditional probability and the law of total probability.
- The binomial, Poisson and normal distributions, and the idea of a likelihood and a maximum likelihood estimate (see the lesson on estimation and confidence intervals).
- Confidence intervals and p-values, so that the contrast with Bayesian intervals and Bayes factors makes sense.
- Basic Python with NumPy and SciPy.

# Why Bayesian inference matters
Every statistical analysis turns data into a statement about something you cannot see directly: the true proportion of doublets in a sample, the mean expression of a gene in a cell type, the effect of a treatment. There are two great traditions for making that statement, and a data scientist needs to be fluent in both.

The **frequentist** tradition, which you met in the lessons on confidence intervals and hypothesis tests, treats the unknown parameter as a fixed number. Probability describes only the data: how often a procedure would give a certain answer if the experiment were repeated. A 95% confidence interval is a recipe that captures the true value in 95% of repetitions; it says nothing about the probability that *this* interval contains it.

The **Bayesian** tradition treats probability as a measure of uncertainty about anything you do not know, including a parameter. Before seeing data you describe your uncertainty with a **prior distribution**. The data then update it, through Bayes' theorem, into a **posterior distribution**. Every answer you want is read off the posterior: "the probability that the doublet rate exceeds 10% is 0.03", "there is a 95% probability that the mean lies between 99.7 and 118.3". These are exactly the sentences people try, wrongly, to say about confidence intervals and p-values. Bayesian inference is the framework in which those sentences are correct.

Why does this matter for you?

- **It answers the questions people actually ask.** Clinicians, biologists and managers want the probability that a hypothesis is true given the data. Only Bayesian reasoning delivers that, and only if a prior is stated.
- **It handles small samples gracefully.** A cluster of 7 cells in which 3 express a marker does not justify an estimate of 43%. A prior built from the other clusters pulls the estimate towards a sensible value. This **shrinkage** is the idea behind the moderated statistics in limma, the fold-change shrinkage in DESeq2, and many single-cell methods.
- **It combines evidence cleanly.** Today's posterior is tomorrow's prior. Sequential experiments, A/B tests and adaptive designs are natural in the Bayesian frame.
- **It underlies modern machine learning.** Regularisation is a prior in disguise (ridge regression is a normal prior on the coefficients), naive Bayes classifiers are Bayes' theorem applied directly, and probabilistic models of single-cell data (scVI and its relatives) are fitted by approximate Bayesian inference.

Bayesian inference is examined in university statistics courses (MIT 18.05 devotes a third of its course to it, side by side with frequentist methods), in machine learning modules, and in any genomics course that explains empirical Bayes. Questions typically ask you to update a prior, find a posterior mean or interval, compute a predictive probability, or compare a Bayesian and a frequentist answer to the same problem.

Pause and predict: a doublet detector flags a barcode. The detector catches 90% of doublets and wrongly flags only 5% of single cells. Is the flagged barcode more likely than not to be a doublet? Keep your answer; the next section settles it.

# Bayes' theorem as a rule for updating
Start with discrete hypotheses. Let $H$ be a hypothesis and $D$ the observed data. The definition of conditional probability gives $P(H \cap D) = P(H)P(D \mid H) = P(D)P(H \mid D)$. Dividing by $P(D)$:

$$P(H \mid D) = \frac{P(D \mid H)\,P(H)}{P(D)}.$$

Each piece has a name you must know:

- $P(H)$ is the **prior**: how plausible $H$ was before the data.
- $P(D \mid H)$ is the **likelihood**: how well $H$ predicted the data that actually occurred.
- $P(D)$ is the **evidence** or **marginal likelihood**: the total probability of the data, averaged over all hypotheses.
- $P(H \mid D)$ is the **posterior**: the updated plausibility.

When the hypotheses $H_1, \dots, H_k$ are mutually exclusive and exhaustive, the law of total probability gives the evidence as $P(D) = \sum_j P(D \mid H_j)P(H_j)$. So the posterior is

$$P(H_i \mid D) = \frac{P(D \mid H_i)P(H_i)}{\sum_j P(D \mid H_j)P(H_j)}.$$

The denominator is the same for every hypothesis. It is only there to make the posteriors add up to 1. That observation is so important that it gets its own form:

$$\text{posterior} \propto \text{likelihood} \times \text{prior}.$$

**The doublet example.** Suppose 8% of barcodes in a sample are doublets. A detector flags 90% of doublets (its sensitivity) and 5% of singlets (its false positive rate). A barcode is flagged. Then

$$P(\text{doublet} \mid \text{flag}) = \frac{0.9 \times 0.08}{0.9 \times 0.08 + 0.05 \times 0.92} = \frac{0.072}{0.072 + 0.046} = 0.610.$$

So the answer to the "pause and predict" is yes, but only just: 61%, not the 90% or 95% that most people guess. The 92% of singlets are so numerous that their 5% false positives (0.046 of all barcodes) are almost as many as the true positives (0.072). This is the **base-rate effect**, and ignoring it is called the **base-rate fallacy**. It is the reason a "95% accurate" test for a rare condition produces mostly false alarms.

A second way to see it is with **natural frequencies**. Imagine 10,000 barcodes: 800 doublets and 9,200 singlets. The detector flags $0.9 \times 800 = 720$ doublets and $0.05 \times 9200 = 460$ singlets. Of the $1{,}180$ flagged barcodes, $720$ are doublets: $720/1180 = 0.610$. Counting people (or barcodes) instead of multiplying probabilities is how to explain the result to someone who distrusts formulas, and it is the safest way to check your own algebra.

**The odds form.** Write the posterior for $H$ and for its complement $\bar H$ and divide. The evidence cancels:

$$\underbrace{\frac{P(H \mid D)}{P(\bar H \mid D)}}_{\text{posterior odds}} = \underbrace{\frac{P(D \mid H)}{P(D \mid \bar H)}}_{\text{likelihood ratio}} \times \underbrace{\frac{P(H)}{P(\bar H)}}_{\text{prior odds}}.$$

For the doublet detector the prior odds are $0.08/0.92 = 0.0870$, the likelihood ratio of a flag is $0.9/0.05 = 18$, and the posterior odds are $18 \times 0.0870 = 1.565$, giving probability $1.565/2.565 = 0.610$, as before. The odds form shows the structure cleanly: **the data act only through the likelihood ratio, and they multiply whatever prior odds you started with.** A likelihood ratio of 18 is strong evidence, but it cannot turn odds of 1 in 11.5 into near certainty.

If a second, independent detector with the same characteristics also flags the barcode, multiply by 18 again: posterior odds $0.0870 \times 18^2 = 28.2$, probability 0.966. This is **sequential updating**: yesterday's posterior becomes today's prior.

**Updating a table of hypotheses.** For several hypotheses, an update table keeps the work honest. Suppose a bag holds three biased coins with $P(\text{heads})$ equal to 0.3, 0.5 and 0.7, one is drawn at random, and four tosses give H, H, T, H.

| Hypothesis $p$ | Prior | Likelihood $p^3(1-p)$ | Prior $\times$ likelihood | Posterior |
|---|---|---|---|---|
| 0.3 | 1/3 | 0.0189 | 0.00630 | 0.103 |
| 0.5 | 1/3 | 0.0625 | 0.02083 | 0.339 |
| 0.7 | 1/3 | 0.1029 | 0.03430 | 0.558 |
| Total | 1 | | 0.06143 | 1 |

The column total, 0.06143, is the evidence $P(D)$. Dividing each product by it gives the posterior. Notice that the likelihood column does **not** add to 1: a likelihood is a function of the hypothesis for fixed data, not a probability distribution over hypotheses.

Two facts about updating that examiners like:

1. **Order does not matter, and batches equal sequences.** Updating on H, then H, then T, then H, one toss at a time, gives exactly the same posterior as updating once on all four, because the likelihoods multiply and multiplication is commutative.
2. **A prior of zero can never be revived.** If $P(H) = 0$ then $P(H \mid D) = 0$ whatever the data. This is sometimes called **Cromwell's rule** (after "I beseech you, in the bowels of Christ, think it possible that you may be mistaken"): never give probability zero to something that is merely unlikely.

Pause and predict: in the coin table, what is the probability that the next toss is heads? (Average the three values of $p$ with posterior weights. The answer is in the section on prediction.)

# From hypotheses to parameters: prior, likelihood, posterior
In most problems the unknown is not one of three coins but a continuous parameter $\theta$: a proportion between 0 and 1, a rate above 0, a mean anywhere on the real line. Bayes' theorem carries over with densities in place of probabilities. Let $\pi(\theta)$ be the prior density and $f(x \mid \theta)$ the probability (or density) of the data given $\theta$. Then the posterior density is

$$\pi(\theta \mid x) = \frac{f(x \mid \theta)\,\pi(\theta)}{\int f(x \mid \theta')\,\pi(\theta')\,d\theta'} \propto f(x \mid \theta)\,\pi(\theta).$$

The sum over hypotheses has become an integral over all parameter values. That integral is the evidence $m(x)$, and it is the hard part: for most models it has no closed form. Three ways round it run through the rest of this lesson.

- **Conjugacy.** For some pairs of likelihood and prior, the product $f(x \mid \theta)\pi(\theta)$ is recognisably a standard density in $\theta$, so you can name the posterior without ever computing the integral.
- **Grid approximation.** For one or two parameters, evaluate prior times likelihood on a fine grid and divide by the sum.
- **Sampling.** Markov chain Monte Carlo (MCMC) methods draw samples from the posterior using only the unnormalised product, so the integral is never needed.

**Reading the proportional form.** "$\propto$" means "equal up to a factor that does not depend on $\theta$". You may drop any such factor at any stage: binomial coefficients, $1/x!$ terms, the $1/\sqrt{2\pi}$ in a normal density, and the evidence itself. What remains is the **kernel** of the posterior. The skill is to collect every factor that does involve $\theta$ and then recognise the family. For example, if the kernel is $\theta^{8}(1 - \theta)^{4}$ on $[0, 1]$, the posterior is Beta(9, 5), because the Beta($\alpha$, $\beta$) density is proportional to $\theta^{\alpha - 1}(1 - \theta)^{\beta - 1}$.

**What the likelihood is and is not.** For fixed data, $L(\theta) = f(x \mid \theta)$ is a function of $\theta$. It is not a density in $\theta$: it need not integrate to 1, and multiplying it by a constant changes nothing in Bayesian or likelihood inference. This is the **likelihood principle**: two experiments whose likelihoods are proportional should lead to the same inference. Bayesian inference obeys it automatically. Frequentist p-values do not, which leads to a famous puzzle: tossing a coin 12 times and seeing 3 heads gives a likelihood proportional to $p^3(1-p)^9$; tossing until the third head and needing 12 tosses gives a likelihood proportional to the same function. The Bayesian posterior is identical in both cases, but the frequentist p-values differ, because the two experiments have different sets of "more extreme" outcomes that never happened.

**Where priors come from.** A prior summarises what was known before this dataset: previous experiments, physical constraints, the behaviour of thousands of other genes, or a deliberate statement of ignorance. It must be chosen before looking at the data it will be combined with; choosing a prior to get the answer you want is the Bayesian version of p-hacking. The section on choosing priors returns to this.

**The posterior is a compromise.** Because the posterior is prior times likelihood, it is high only where both are reasonably high. With little data the likelihood is flat and the prior dominates; with lots of data the likelihood is sharp and overwhelms any reasonable prior. You will see this algebraically in each conjugate model below, and you can watch it happen in the interactive plot in the next section.

# The beta-binomial model
The workhorse model for a proportion is a binomial likelihood with a beta prior. Here the parameter $p$ might be the fraction of cells expressing a marker, the conversion rate in an A/B test, or a doublet rate.

**The beta distribution.** For $\alpha > 0$, $\beta > 0$, the Beta($\alpha, \beta$) density on $[0, 1]$ is

$$\pi(p) = \frac{p^{\alpha - 1}(1 - p)^{\beta - 1}}{B(\alpha, \beta)}, \qquad B(\alpha, \beta) = \frac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha + \beta)}.$$

Its key properties (proofs in Stat 110, Chapter 8):

- mean $\dfrac{\alpha}{\alpha + \beta}$;
- mode $\dfrac{\alpha - 1}{\alpha + \beta - 2}$ when $\alpha, \beta > 1$;
- variance $\dfrac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}$.

Beta(1, 1) is the uniform distribution. Beta(2, 2) is a gentle hump centred on 0.5. Beta(20, 20) is a narrow hump centred on 0.5. Beta(0.5, 0.5) is U-shaped, piling mass near 0 and 1.

**The update.** Observe $s$ successes in $n$ independent trials. The likelihood is $\binom{n}{s}p^s(1-p)^{n-s}$. The step-by-step derivation is below.

::: viz steps | Step through the conjugate update. At each step, ask which factors depend on $p$; those are the only ones that survive. Notice that the evidence integral never has to be computed.
**Step 1. Write prior and likelihood.** Prior $\pi(p) = \dfrac{p^{\alpha-1}(1-p)^{\beta-1}}{B(\alpha,\beta)}$. Likelihood $f(s \mid p) = \dbinom{n}{s}p^{s}(1-p)^{n-s}$.
--- step
**Step 2. Multiply.** $\pi(p \mid s) \propto \dbinom{n}{s}\dfrac{1}{B(\alpha,\beta)}\,p^{s+\alpha-1}(1-p)^{n-s+\beta-1}$.
--- step
**Step 3. Drop constants.** $\dbinom{n}{s}$ and $1/B(\alpha,\beta)$ do not involve $p$, so $\pi(p \mid s) \propto p^{(\alpha+s)-1}(1-p)^{(\beta+n-s)-1}$.
--- step
**Step 4. Recognise the kernel.** This is the kernel of a beta density, so the posterior is $\text{Beta}(\alpha + s,\ \beta + n - s)$. The normalising constant must be $1/B(\alpha+s, \beta+n-s)$, because densities integrate to 1.
--- step
**Step 5. Read off the evidence for free.** Comparing constants, $m(s) = \dbinom{n}{s}\dfrac{B(\alpha+s,\beta+n-s)}{B(\alpha,\beta)}$. This is the beta-binomial distribution, which reappears in prediction and in empirical Bayes.
:::

So **the posterior is Beta($\alpha + s$, $\beta + n - s$)**: add the successes to $\alpha$ and the failures to $\beta$. Because the posterior is in the same family as the prior, the beta family is called **conjugate** to the binomial likelihood.

**Pseudo-counts.** The update rule gives the prior parameters a concrete meaning: a Beta($\alpha$, $\beta$) prior behaves like having already seen $\alpha$ successes and $\beta$ failures (strictly, $\alpha - 1$ and $\beta - 1$ beyond a flat prior, but the "pseudo-count" reading of $\alpha$ and $\beta$ is standard and more useful). The sum $\alpha + \beta$ is the prior's **effective sample size**: how many observations' worth of information it carries.

**The posterior mean is a weighted average.** The posterior mean is

$$E[p \mid s] = \frac{\alpha + s}{\alpha + \beta + n} = \underbrace{\frac{\alpha + \beta}{\alpha + \beta + n}}_{w}\cdot\frac{\alpha}{\alpha + \beta} + \underbrace{\frac{n}{\alpha + \beta + n}}_{1 - w}\cdot\frac{s}{n}.$$

Check by multiplying out: the first term is $\alpha/(\alpha + \beta + n)$ and the second is $s/(\alpha + \beta + n)$. So the posterior mean lies between the prior mean $\alpha/(\alpha+\beta)$ and the maximum likelihood estimate $s/n$, with weights proportional to the prior's effective sample size and the real sample size. As $n \to \infty$ the weight on the prior goes to 0 and the posterior mean approaches the MLE.

**A full example.** Take a Beta(2, 2) prior and 7 successes in 10 trials. The posterior is Beta(9, 5):

- posterior mean $9/14 = 0.643$, between the prior mean 0.5 and the MLE 0.7, with prior weight $4/14 = 0.286$;
- posterior mode $8/12 = 0.667$;
- posterior median 0.650 (no closed form; computed numerically);
- posterior standard deviation 0.124;
- $P(p > 0.5 \mid \text{data}) = 0.867$.

::: viz plot x=0:1 y=0:1.1 | Three curves, each scaled to peak at 1 so their shapes can be compared: the Beta(a, b) prior, the likelihood for s successes and f failures, and the posterior Beta(a + s, b + f). With the defaults (a = 2, b = 2, s = 7, f = 3) the posterior peaks at 0.667, between the prior's peak at 0.5 and the likelihood's at 0.7. Drag s and f up together (say to 21 and 9, the same 70% rate) and watch the posterior move onto the likelihood and narrow. Then set a = b = 10 and see a strong prior hold the posterior back towards 0.5.
prior = (x/((a-1)/(a+b-2)))^(a-1)*((1-x)/(1-(a-1)/(a+b-2)))^(b-1)
likelihood = (x/(s/(s+f)))^s*((1-x)/(1-s/(s+f)))^f
posterior = (x/((a+s-1)/(a+b+s+f-2)))^(a+s-1)*((1-x)/(1-(a+s-1)/(a+b+s+f-2)))^(b+f-1)
param a = 2 [1, 10]
param b = 2 [1, 10]
param s = 7 [0, 30]
param f = 3 [0, 30]
:::

In Python, SciPy does the arithmetic:

```python
from scipy import stats

post = stats.beta(2 + 7, 2 + 3)              # Beta(9, 5)
print(post.mean(), post.median())            # 0.6429 0.6498
print(post.ppf([0.025, 0.975]))              # [0.3857 0.8614]
print(post.sf(0.5))                          # P(p > 0.5) = 0.8666
```

**Sequential updating, again.** If the first 10 trials give Beta(9, 5) and the next 20 give 12 successes, the new posterior is Beta(21, 13), exactly what you would get by updating Beta(2, 2) on all 30 trials (19 successes, 11 failures) at once. The beta-binomial model makes sequential analysis trivial: keep two running counts.

Pause and predict: a Beta(1, 1) prior and 0 successes in 5 trials. What is the posterior mean? Is it 0, as the MLE says? (It is $1/7 = 0.143$: the flat prior stops the estimate collapsing to zero, which is the point of the prior.)

# Two more conjugate models: gamma-Poisson and normal-normal
**Gamma-Poisson: rates and counts.** Counts per cell of a lowly expressed gene, UMIs per droplet, mutations per megabase: the Poisson($\lambda$) model is the starting point. The conjugate prior for $\lambda$ is the gamma distribution with shape $\alpha$ and rate $\beta$:

$$\pi(\lambda) = \frac{\beta^\alpha}{\Gamma(\alpha)}\lambda^{\alpha - 1}e^{-\beta\lambda}, \qquad \lambda > 0,$$

with mean $\alpha/\beta$ and variance $\alpha/\beta^2$. Observe independent counts $x_1, \dots, x_n$. The likelihood is $\prod_i e^{-\lambda}\lambda^{x_i}/x_i! \propto \lambda^{\sum x_i}e^{-n\lambda}$. Multiply by the prior kernel:

$$\pi(\lambda \mid x) \propto \lambda^{\alpha + \sum x_i - 1}e^{-(\beta + n)\lambda},$$

which is the kernel of **Gamma($\alpha + \sum x_i$, $\beta + n$)**. The update is again pseudo-counts: $\alpha$ behaves like a prior total count, $\beta$ like a prior number of observations. The posterior mean is

$$\frac{\alpha + \sum x_i}{\beta + n} = \frac{\beta}{\beta + n}\cdot\frac{\alpha}{\beta} + \frac{n}{\beta + n}\cdot\bar x,$$

a weighted average of the prior mean and the sample mean $\bar x$, with weights $\beta$ and $n$.

For example, a Gamma(2, 1) prior (mean 2) and counts summing to 35 over 50 cells gives Gamma(37, 51): posterior mean $37/51 = 0.725$, close to the sample mean 0.7 because 50 cells outweigh the prior's single pseudo-observation. The 95% equal-tailed credible interval is (0.511, 0.977).

There is a deep link here to single-cell data. If each cell has its own rate $\lambda$ drawn from a gamma distribution, and its count is Poisson given that rate, then the count's marginal distribution is **negative binomial**. That is exactly the mixture that explains overdispersion in UMI counts (see the lesson on probability distributions). The Bayesian gamma-Poisson model and the negative binomial count model are the same mathematics viewed from two sides.

**Normal-normal: a mean with known spread.** Suppose $x_1, \dots, x_n$ are independent $N(\mu, \sigma^2)$ with $\sigma$ known, and the prior is $\mu \sim N(\mu_0, \tau^2)$. The likelihood, as a function of $\mu$, is

$$\prod_i \exp\!\left(-\frac{(x_i - \mu)^2}{2\sigma^2}\right) \propto \exp\!\left(-\frac{n(\mu - \bar x)^2}{2\sigma^2}\right),$$

because $\sum(x_i - \mu)^2 = \sum(x_i - \bar x)^2 + n(\bar x - \mu)^2$ and the first term does not involve $\mu$. Multiply by the prior kernel $\exp(-(\mu - \mu_0)^2/(2\tau^2))$. The exponent is a quadratic in $\mu$:

$$-\frac{1}{2}\left[\left(\frac{1}{\tau^2} + \frac{n}{\sigma^2}\right)\mu^2 - 2\left(\frac{\mu_0}{\tau^2} + \frac{n\bar x}{\sigma^2}\right)\mu\right] + \text{const}.$$

Completing the square, a quadratic $-\tfrac{1}{2}(a\mu^2 - 2b\mu)$ equals $-\tfrac{a}{2}(\mu - b/a)^2$ plus a constant, which is the kernel of $N(b/a, 1/a)$. So the posterior is normal with

$$\text{precision } \frac{1}{\tau_n^2} = \frac{1}{\tau^2} + \frac{n}{\sigma^2}, \qquad \text{mean } \mu_n = \frac{\mu_0/\tau^2 + n\bar x/\sigma^2}{1/\tau^2 + n/\sigma^2}.$$

**Precision** means one over variance. The rule is memorable: **precisions add, and the posterior mean is the precision-weighted average of the prior mean and the sample mean.** The prior contributes precision $1/\tau^2$; the data contribute $n/\sigma^2$, which is one over the variance of $\bar x$.

A worked case: prior $N(100, 15^2)$, $\sigma = 10$, and $n = 4$ observations with mean 110. Prior precision $1/225 = 0.00444$; data precision $4/100 = 0.04$; total $0.04444$, so the posterior variance is $22.5$ and the standard deviation $4.74$. The posterior mean is $(100 \times 0.00444 + 110 \times 0.04)/0.04444 = 109.0$. The data carry 90% of the weight. The 95% credible interval is $109.0 \pm 1.96 \times 4.74 = (99.7, 118.3)$.

::: viz plot x=0:50 y=80:120 | The curved line is the posterior mean against the number of observations n, for prior mean m, prior standard deviation t, sample mean xb and known spread s. The two flat lines are the prior mean and the sample mean. With the defaults, read the curve at n = 4: it is at 109.0, as in the text. Drag t down to 3 (a confident prior) and watch the curve need far more data to approach the sample mean. Drag s up to 40 (noisy measurements) and see the same effect: what matters is the ratio of prior variance to measurement variance.
posterior = (m/t^2 + x*xb/s^2)/(1/t^2 + x/s^2)
prior = m + 0*x
sample = xb + 0*x
param m = 100 [80, 120]
param t = 15 [1, 40]
param xb = 110 [80, 120]
param s = 10 [1, 40]
:::

**The table of conjugate pairs.** You should know these by heart; MIT 18.05 (Class 15) gives the same table.

| Likelihood | Parameter | Conjugate prior | Posterior |
|---|---|---|---|
| Bernoulli or binomial | $p$ | Beta($\alpha, \beta$) | Beta($\alpha + s$, $\beta + n - s$) |
| Poisson | $\lambda$ | Gamma($\alpha, \beta$) | Gamma($\alpha + \sum x_i$, $\beta + n$) |
| Normal, $\sigma$ known | $\mu$ | $N(\mu_0, \tau^2)$ | normal, precisions add |
| Exponential | rate $\lambda$ | Gamma($\alpha, \beta$) | Gamma($\alpha + n$, $\beta + \sum x_i$) |
| Multinomial | probabilities | Dirichlet($\alpha_1, \dots, \alpha_k$) | Dirichlet($\alpha_j + n_j$) |

The Dirichlet is the multi-category beta: it is used for cell-type proportions across many types, for instance in compositional analyses of single-cell experiments.

# Summarising a posterior: point estimates and credible intervals
The posterior is the complete answer. In reports you summarise it with a point estimate and an interval.

**Point estimates.** Three are common, and each is optimal for a different loss.

- The **posterior mean** minimises expected squared error, $E[(\theta - a)^2 \mid x]$. Proof: the expectation equals $\operatorname{Var}(\theta \mid x) + (E[\theta \mid x] - a)^2$, which is smallest when $a = E[\theta \mid x]$.
- The **posterior median** minimises expected absolute error, $E[|\theta - a| \mid x]$. (Differentiate: the derivative is $P(\theta < a \mid x) - P(\theta > a \mid x)$, which is zero at the median.)
- The **posterior mode**, called the **maximum a posteriori (MAP)** estimate, maximises the posterior density. With a flat prior the MAP equals the MLE. With a normal prior on regression coefficients the MAP is the ridge estimate; with a Laplace prior it is the lasso. This is the precise sense in which regularisation is a prior.

For Beta(9, 5): mean 0.643, median 0.650, mode 0.667. For a skewed posterior they differ; say which you report.

**Credible intervals.** A 95% **credible interval** is any interval $[l, u]$ with $P(l \le \theta \le u \mid x) = 0.95$. Two standard choices:

- The **equal-tailed** interval puts 2.5% of posterior probability below $l$ and 2.5% above $u$: $l$ and $u$ are the 0.025 and 0.975 quantiles. For Beta(9, 5) it is (0.386, 0.861). It is easy to compute and it transforms correctly: the equal-tailed interval for $\log\theta$ is the log of the interval for $\theta$.
- The **highest posterior density (HPD)** interval contains the values with the highest density: every point inside has higher density than every point outside. It is the **shortest** 95% interval. For Beta(9, 5) it is (0.401, 0.874), width 0.472, against 0.476 for the equal-tailed interval. For a symmetric unimodal posterior the two coincide. For a skewed one the HPD interval shifts towards the mode. For a bimodal posterior the HPD region can be two separate intervals, which is honest and informative.

**What a credible interval means, and how it differs from a confidence interval.** This is the conceptual heart of the lesson, so here it is three ways.

*In words.* A 95% credible interval is a statement about the parameter given the observed data: "given the model, the prior and these data, $\theta$ lies in $[l, u]$ with probability 0.95." A 95% confidence interval is a statement about a procedure: "if this experiment were repeated many times, 95% of the intervals produced would contain the fixed true $\theta$." The confidence interval's probability is about the random interval, before the data; once the data are in, the frequentist says the particular interval either contains $\theta$ or it does not.

*In symbols.* Credible: $P(l(x) \le \theta \le u(x) \mid x) = 0.95$, where $\theta$ is random and $x$ fixed. Confidence: $P(l(X) \le \theta \le u(X) \mid \theta) = 0.95$ for every $\theta$, where $X$ is random and $\theta$ fixed.

*Numerically.* For 7 successes in 10 trials:

| Interval | Lower | Upper |
|---|---|---|
| Wald confidence interval $\hat p \pm 1.96\sqrt{\hat p(1 - \hat p)/n}$ | 0.416 | 0.984 |
| Equal-tailed credible, flat Beta(1, 1) prior | 0.390 | 0.891 |
| Equal-tailed credible, Beta(2, 2) prior | 0.386 | 0.861 |
| HPD credible, Beta(2, 2) prior | 0.401 | 0.874 |

With a flat prior and large samples, credible and confidence intervals are numerically close (this is the Bernstein-von Mises theorem: the posterior becomes approximately normal, centred at the MLE, with variance one over the Fisher information). That is why the misreading of confidence intervals usually does little harm. But at $n = 10$ the Wald interval reaches 0.984, uncomfortably close to 1, while every credible interval respects the boundary and is shifted by the skew of the posterior.

Pause and predict: you report "$P(p > 0.5 \mid \text{data}) = 0.87$". What would a frequentist report instead, and does it answer the same question? (A one-sided p-value for $H_0: p \le 0.5$, here $P(X \ge 7 \mid p = 0.5) = 0.172$. It is a probability of data at least this extreme given the null, not a probability of the hypothesis. The two numbers answer different questions and need not add to 1.)

# Prediction with the posterior
Often the goal is not the parameter but the next observation: will the next cell express the marker, how many UMIs will the next droplet have? The Bayesian answer averages the model's predictions over the posterior:

$$f(\tilde x \mid x) = \int f(\tilde x \mid \theta)\,\pi(\theta \mid x)\,d\theta.$$

This is the **posterior predictive distribution**. It accounts for two sources of uncertainty: the randomness of the next observation given $\theta$, and our uncertainty about $\theta$ itself.

**The next trial.** For a Bernoulli trial, $P(\tilde x = 1 \mid \theta) = \theta$, so $P(\tilde x = 1 \mid x) = \int\theta\,\pi(\theta \mid x)\,d\theta = E[\theta \mid x]$. **The predictive probability of a success is the posterior mean.** For Beta(9, 5) it is $9/14 = 0.643$.

The coin-bag example from the second section works the same way with a sum: $P(\text{next H} \mid D) = 0.3 \times 0.103 + 0.5 \times 0.339 + 0.7 \times 0.558 = 0.591$.

**Laplace's rule of succession.** With a flat Beta(1, 1) prior and $s$ successes in $n$ trials, the predictive probability of a success is $(s + 1)/(n + 2)$. Laplace used it to ask how likely the sun is to rise tomorrow. In data science it is a sensible default for rates estimated from few events: a marker seen in 0 of 20 cells gets a predictive probability of $1/22 = 0.045$, not 0.

**Several future trials.** The number of successes in $m$ future trials has the **beta-binomial** distribution. With posterior Beta(9, 5) and $m = 5$, the probabilities of 0 to 5 successes are 0.015, 0.074, 0.184, 0.289, 0.289, 0.150, with mean $5 \times 9/14 = 3.21$. A plug-in binomial with $p = 0.643$ would have the same mean but a smaller variance, because it pretends $p$ is known exactly.

**Counts.** For the gamma-Poisson model, the predictive distribution of a new count is negative binomial with size $\alpha + \sum x_i$ and success probability $(\beta + n)/(\beta + n + 1)$. With the Gamma(37, 51) posterior from the previous section, the predictive probability that the next cell has zero counts is 0.487, and the predictive variance is 0.740, slightly above the mean 0.725: the extra variance is parameter uncertainty.

**Why predictive beats plug-in.** Plugging the MLE into the model and predicting from it ignores uncertainty in the estimate, so plug-in predictions are overconfident: their intervals are too narrow and they give zero probability to events never yet seen. The posterior predictive is always at least as spread out. With large samples the difference vanishes, which is a useful check: if your predictive and plug-in answers differ a lot, your data are not telling you much about $\theta$.

**Posterior predictive checks.** Prediction is also how a Bayesian checks a model. Simulate many replicate datasets from the posterior predictive and compare them with the real data on some summary (the fraction of zeros, the maximum, the variance). If the real data look unlike the replicates, the model is wrong in a way the prior cannot fix. In single-cell work, a Poisson model fails exactly this check on the variance of highly expressed genes, which is one route to the negative binomial.

# Choosing a prior and checking sensitivity
The prior is the most criticised part of Bayesian inference and the most useful. Choosing one is a modelling decision like choosing a likelihood, and it should be made in the open and tested.

**Kinds of prior.**

- **Flat (uniform) priors**, such as Beta(1, 1) for a proportion. They seem neutral, but "flat" depends on the scale: a flat prior on $p$ is not flat on the log-odds $\log(p/(1-p))$. There is no prior that is uninformative on every scale.
- **Jeffreys priors** are defined to be invariant under reparametrisation: $\pi(\theta) \propto \sqrt{I(\theta)}$, where $I$ is the Fisher information. For the binomial, $I(p) = n/(p(1-p))$, so the Jeffreys prior is proportional to $p^{-1/2}(1-p)^{-1/2}$: **Beta(1/2, 1/2)**. For a Poisson rate it is $\pi(\lambda) \propto \lambda^{-1/2}$, and for a normal mean it is flat.
- **Improper priors** do not integrate to 1, such as a flat prior on the whole real line for a normal mean. They are acceptable only if the posterior is proper (integrates to a finite value), which must be checked. The Jeffreys prior for the Poisson rate is improper but gives a proper posterior as soon as one observation exists.
- **Weakly informative priors** rule out absurd values without imposing a strong opinion: a $N(0, 1.5^2)$ prior on the log-odds says that proportions very close to 0 or 1 are unlikely, but leaves everything from about 0.05 to 0.95 plausible. Modern practice (as in Gelman and colleagues' *Bayesian Data Analysis*) favours these.
- **Informative priors** encode real knowledge, such as the doublet rate expected for a given cell loading, or a distribution of effect sizes learned from previous studies.

**Sensitivity analysis.** Always ask: would a reasonable person with a different prior reach a different conclusion? Rerun the analysis with two or three plausible priors and report whether the answer changes. For 7 successes in 10 trials:

| Prior | Posterior mean | 95% equal-tailed interval |
|---|---|---|
| Beta(1, 1), flat | 0.667 | (0.390, 0.891) |
| Beta(1/2, 1/2), Jeffreys | 0.682 | (0.394, 0.907) |
| Beta(2, 2), weak | 0.643 | (0.386, 0.861) |
| Beta(20, 20), strong, centred on 0.5 | 0.540 | (0.402, 0.675) |

The first three agree closely; the strong prior, worth 40 observations, overwhelms 10 real ones. With 70 successes in 100 trials the flat prior gives mean 0.696 and the strong prior 0.643: the gap has shrunk from 0.127 to 0.053, and it keeps shrinking as $n$ grows. That is the general rule: **with enough data, any prior that does not rule out the truth is overwhelmed.** With little data, the prior matters, and you must say so.

::: viz plot x=0:100 y=0:1 | The curve is the posterior mean of a proportion against the prior's effective sample size k (a Beta prior with mean m0 and a + b = k), for s successes in n trials; the flat line is the MLE s/n. With the defaults, k = 4 (Beta(2, 2)) gives 0.643 and k = 40 (Beta(20, 20)) gives 0.540. Now drag n to 100 and s to 70, and notice how much flatter the curve becomes: the same priors barely move the answer. Find the k at which the curve is halfway between m0 and s/n; it is always k = n.
posterior = (x*m0 + s)/(x + n)
mle = s/n + 0*x
param s = 7 [0, 100]
param n = 10 [1, 100]
param m0 = 0.5 [0, 1]
:::

(The horizontal axis is the prior weight $k = a + b$, drawn as x in the formula. The sliders for s and n move continuously, so keep $s \le n$.)

**Two warnings.**

1. **Never let the data choose the prior and then use the same data in the posterior** as if the prior had been fixed in advance. It double-counts the evidence and produces overconfident intervals. Empirical Bayes, in the section on genomics, seems to do this, but it borrows the prior from *many* parallel units, so each unit's own data contribute only a tiny part to its prior.
2. **A prior with zero mass on the truth can never recover it** (Cromwell's rule again). A Beta prior always gives some mass to every $p$ in $(0, 1)$, but a prior restricted to $p \le 0.5$ could never learn that $p = 0.7$.

# Computing posteriors without conjugacy
Conjugate pairs are convenient but restrictive. Suppose you prefer a normal prior on the log-odds, $\theta = \log(p/(1-p)) \sim N(0, 1.5^2)$, for the same 7 successes in 10 trials. The product of this prior and the binomial likelihood is not a standard density, so there is no formula for the posterior. Two general methods work.

**Grid approximation.** For one parameter, evaluate the unnormalised posterior at many points and normalise numerically. It is crude, exact enough for teaching and for one- or two-parameter problems, and it is the best way to see what the posterior looks like.

**Markov chain Monte Carlo.** The **Metropolis algorithm** produces a sequence of values $\theta^{(1)}, \theta^{(2)}, \dots$ whose long-run distribution is the posterior. From the current value $\theta$:

1. propose $\theta' = \theta + \varepsilon$, with $\varepsilon$ drawn from a symmetric distribution such as $N(0, 1)$;
2. compute the ratio $r = \dfrac{\pi(\theta' \mid x)}{\pi(\theta \mid x)} = \dfrac{f(x \mid \theta')\pi(\theta')}{f(x \mid \theta)\pi(\theta)}$;
3. accept the move (set the next value to $\theta'$) with probability $\min(1, r)$; otherwise stay at $\theta$ (and record $\theta$ again).

The evidence cancels in the ratio, which is why MCMC needs only the unnormalised product. Moves uphill are always accepted; moves downhill are accepted sometimes, in proportion to how far down they go, so the chain spends time in each region in proportion to its posterior probability. The idea of why this works: the acceptance rule makes the chain satisfy **detailed balance**, $\pi(\theta)q(\theta \to \theta') = \pi(\theta')q(\theta' \to \theta)$, which implies that the posterior is the chain's stationary distribution. (The proof that the chain also converges to it needs Markov chain theory beyond this course.)

Practical vocabulary: the early part of the chain, before it has forgotten its starting point, is discarded as **burn-in**; the **acceptance rate** should be moderate (very high means tiny steps that explore slowly, very low means the chain is stuck); successive draws are correlated, so 50,000 draws carry less information than 50,000 independent ones. Real work uses better samplers (Hamiltonian Monte Carlo in Stan or PyMC) and diagnostics such as running several chains and checking they agree.

Here is the grid and Metropolis computation for the logit-normal model, side by side. Both run in a few seconds; `np.trapezoid` needs NumPy 2.0 or later.

```python
import numpy as np
from scipy import stats

s, n = 7, 10

# Grid approximation
p = np.linspace(0.0005, 0.9995, 2000)
theta = np.log(p / (1 - p))                               # log-odds
prior = stats.norm.pdf(theta, 0, 1.5) / (p * (1 - p))     # density of p, by change of variables
post = prior * stats.binom.pmf(s, n, p)
post /= np.trapezoid(post, p)                              # normalise numerically
mean = np.trapezoid(p * post, p)
cdf = np.cumsum(post) * (p[1] - p[0])
lo, hi = p[np.searchsorted(cdf, 0.025)], p[np.searchsorted(cdf, 0.975)]
print(f"grid: mean {mean:.4f}, 95% interval ({lo:.3f}, {hi:.3f})")

# Metropolis on the log-odds scale
rng = np.random.default_rng(2026)
def log_post(t):                       # log prior + log likelihood, up to a constant
    return stats.norm.logpdf(t, 0, 1.5) + s * t - n * np.log1p(np.exp(t))

t, draws, accepted = 0.0, [], 0
for i in range(60_000):
    prop = t + rng.normal(0, 1.0)      # symmetric random-walk proposal
    if np.log(rng.uniform()) < log_post(prop) - log_post(t):
        t, accepted = prop, accepted + 1
    draws.append(t)
draws = 1 / (1 + np.exp(-np.array(draws[10_000:])))      # drop burn-in, convert to p
print(f"MCMC: mean {draws.mean():.4f}, 95% interval "
      f"({np.quantile(draws, 0.025):.3f}, {np.quantile(draws, 0.975):.3f}), "
      f"acceptance {accepted / 60_000:.2f}")
```

Output:

```text
grid: mean 0.6664, 95% interval (0.390, 0.887)
MCMC: mean 0.6662, 95% interval (0.394, 0.887), acceptance 0.57
```

Three things to notice. First, the two methods agree to two or three decimal places, which is exactly the kind of cross-check you should always run. Second, the log-likelihood on the log-odds scale is $s\theta - n\log(1 + e^\theta)$, because $p = e^\theta/(1 + e^\theta)$; writing it this way avoids computing tiny probabilities. Third, the prior density for $p$ in the grid needs the **change of variables** factor $|d\theta/dp| = 1/(p(1-p))$; forgetting it is a classic error that silently changes the prior.

Pause and predict: why does the Metropolis sampler work with log posteriors and compare `log(u)` with a difference, rather than computing the ratio $r$ directly? (Products of many probabilities underflow to zero in floating point; sums of logs do not.)

# Bayes in genomics: empirical Bayes and Bayes factors
**Empirical Bayes: borrowing strength.** Genomics is full of parallel estimation problems: 20,000 genes, each with its own variance; 30 clusters, each with its own proportion of a cell state. Each unit has few observations, but there are many units. Empirical Bayes uses the whole collection to estimate the prior, then applies Bayes' theorem to each unit.

Here is a simulated example. Thirty clusters have true proportions of a cell state drawn from Beta(4, 16) (mean 0.2), cluster sizes from 5 to 200 cells, and binomial counts. We fit a beta prior to all the clusters by maximising the beta-binomial marginal likelihood (Step 5 of the derivation), then shrink each cluster's raw proportion towards the prior:

```python
import numpy as np
from scipy import stats, optimize

rng = np.random.default_rng(7)
J = 30
true_p = rng.beta(4, 16, size=J)                  # simulated truth, mean 0.2
sizes = rng.integers(5, 201, size=J)              # cluster sizes 5 to 200
k = rng.binomial(sizes, true_p)
raw = k / sizes

def nll(par):                                     # beta-binomial marginal likelihood
    a, b = np.exp(par)                            # log scale keeps a, b positive
    return -stats.betabinom.logpmf(k, sizes, a, b).sum()

a_hat, b_hat = np.exp(optimize.minimize(nll, [0.0, 1.0], method="Nelder-Mead").x)
shrunk = (a_hat + k) / (a_hat + b_hat + sizes)    # posterior means

print(f"fitted prior Beta({a_hat:.2f}, {b_hat:.2f}), mean {a_hat / (a_hat + b_hat):.3f}")
print(f"MSE raw {np.mean((raw - true_p)**2):.5f}, shrunk {np.mean((shrunk - true_p)**2):.5f}")
```

Output:

```text
fitted prior Beta(3.52, 14.83), mean 0.192
MSE raw 0.00503, shrunk 0.00241
```

The fitted prior is close to the true Beta(4, 16), and shrinkage halves the mean squared error. The smallest cluster has 7 cells, 3 of them in the state: raw proportion 0.429, shrunk estimate 0.257, truth 0.153. Large clusters barely move; small clusters move a lot, because their data carry little weight against the prior's effective sample size of about 18. This is the beta-binomial weighted average from earlier, with the prior learned from the data.

The same idea drives two tools you will use constantly. **limma** (Smyth, 2004) fits a scaled inverse chi-squared prior to gene-wise variances and shrinks each gene's variance towards the common value, giving "moderated $t$-statistics" that are far more stable with three replicates than ordinary $t$-tests. **DESeq2** (Love, Huber and Anders, 2014) shrinks gene-wise dispersions towards a trend, and shrinks log fold changes of low-count genes towards zero, so that a gene with 2 counts versus 8 does not top the list with a fourfold change. Efron's *Large-Scale Inference* explains why shrinkage wins: when you estimate many quantities at once, the raw estimates are collectively too spread out (Stein's paradox).

**Bayes factors: comparing hypotheses.** To compare two models $M_0$ and $M_1$, apply the odds form of Bayes' theorem to the models themselves:

$$\frac{P(M_1 \mid x)}{P(M_0 \mid x)} = \underbrace{\frac{m_1(x)}{m_0(x)}}_{\text{Bayes factor } BF_{10}} \times \frac{P(M_1)}{P(M_0)}.$$

The Bayes factor is the ratio of evidences, each the likelihood averaged over that model's prior. For 7 successes in 10 trials, compare $M_0: p = 0.5$ with $M_1: p \sim \text{Beta}(1, 1)$. Under $M_0$, $m_0 = \binom{10}{7}0.5^{10} = 0.117$. Under $M_1$, the beta-binomial with $\alpha = \beta = 1$ gives $m_1 = 1/(n + 1) = 1/11 = 0.0909$ for every $s$. So $BF_{10} = 0.776$: the data slightly **favour** the fair coin. The two-sided p-value is 0.344, so neither approach finds evidence against $p = 0.5$, but the Bayes factor says something a p-value cannot: the data mildly support the null. With 70 successes in 100 trials, $BF_{10} = 427$, decisive evidence against a fair coin, matching a p-value of $7.9 \times 10^{-5}$.

Bayes factors depend strongly on the prior under $M_1$, even when the posterior within $M_1$ does not: a very diffuse prior spreads $m_1$ thinly and makes $M_1$ look bad. This is **Lindley's paradox**, and the stretch problem makes it precise. It is one reason many Bayesians prefer to report posterior intervals for effect sizes rather than test point null hypotheses.

# How this is assessed
University statistics exams and problem sets (MIT 18.05 is a good model) ask a small number of question types. Have a method for each.

1. **Discrete update.** Build an update table: hypotheses, prior, likelihood, product, posterior (product divided by its total). For two hypotheses use the odds form. Check with natural frequencies.
2. **Conjugate update.** Name the prior and likelihood, write the kernel of their product, recognise the posterior family, and state its parameters. Then answer the question asked: mean, mode, probability above a threshold, or interval, using the formulas or software.
3. **Interpretation.** Explain a credible interval in one sentence that starts "given the data and the prior". Contrast with a confidence interval. Say which assumptions (prior, model) the answer rests on.
4. **Prediction.** Write the predictive as the integral (or sum) of the model over the posterior. For one Bernoulli trial the answer is the posterior mean.
5. **Prior choice and sensitivity.** Give the effective sample size of the prior, compare it with $n$, and say whether the conclusion would change under a flatter prior.
6. **Computation.** Write grid or Metropolis code, explain why the normalising constant is not needed, and check the method on a conjugate case where the exact answer is known.
7. **Comparing paradigms.** For a given dataset, compute a confidence interval and a credible interval, a p-value and a Bayes factor, and explain why they differ.

Marks are lost most often for: treating the likelihood as a distribution over the parameter, forgetting to normalise a discrete posterior, swapping the beta parameters (adding failures to $\alpha$), and interpreting a credible interval as a confidence interval or the reverse.

# Worked examples
::: example d1 | A contamination flag and the base rate
A quality-control classifier flags samples as contaminated. Historically 2% of samples are contaminated. The classifier flags 95% of contaminated samples and correctly passes 97% of clean ones. (a) A sample is flagged. Find the probability that it is contaminated. (b) A sample is passed. Find the probability that it is nevertheless contaminated. (c) Express part (a) in odds form.
--- solution
(a) Let $C$ be "contaminated" and $F$ "flagged". $P(C) = 0.02$, $P(F \mid C) = 0.95$, $P(F \mid \bar C) = 1 - 0.97 = 0.03$.

$$P(C \mid F) = \frac{0.95 \times 0.02}{0.95 \times 0.02 + 0.03 \times 0.98} = \frac{0.0190}{0.0190 + 0.0294} = 0.393.$$

Fewer than two in five flagged samples are contaminated, because clean samples are 49 times as common.

(b) $P(\bar F \mid C) = 0.05$, $P(\bar F \mid \bar C) = 0.97$:

$$P(C \mid \bar F) = \frac{0.05 \times 0.02}{0.05 \times 0.02 + 0.97 \times 0.98} = \frac{0.001}{0.9516} = 0.00105.$$

A pass is very reassuring: about 1 in 950.

(c) Prior odds $0.02/0.98 = 0.0204$. Likelihood ratio of a flag $0.95/0.03 = 31.7$. Posterior odds $0.0204 \times 31.7 = 0.646$, probability $0.646/1.646 = 0.393$.

Check with natural frequencies: of 10,000 samples, 200 are contaminated and 190 flagged; 9,800 are clean and 294 flagged; $190/484 = 0.393$.
:::

::: example d2 | A beta prior updated in two stages
The proportion $p$ of cells in a tissue that express a marker is given a Beta(3, 7) prior. A first batch has 12 positive cells out of 30; a second batch has 8 out of 20. (a) Find the posterior after the first batch and its mean. (b) Find the posterior after both batches, its mean and mode, and show the mean as a weighted average. (c) Find a 95% equal-tailed credible interval and $P(p > 0.5)$ after both batches, and interpret the interval.
--- solution
(a) Add successes to the first parameter and failures to the second: Beta($3 + 12$, $7 + 18$) = Beta(15, 25), mean $15/40 = 0.375$.

(b) Use Beta(15, 25) as the prior for the second batch, which has 8 successes and $20 - 8 = 12$ failures: Beta($15 + 8$, $25 + 12$) = Beta(23, 37). Updating Beta(3, 7) on all 50 cells at once (20 positive, 30 negative) gives Beta($3 + 20$, $7 + 30$), the same answer, as it must.

Mean $23/60 = 0.383$. Mode $(23 - 1)/(60 - 2) = 22/58 = 0.379$.

Weighted-average check: the prior has mean $3/10 = 0.3$ and effective sample size 10; the data have MLE $20/50 = 0.4$ and size 50. So the posterior mean should be $rac{10}{60}(0.3) + rac{50}{60}(0.4) = 0.0500 + 0.3333 = 0.383$, which agrees. Always run this check: a common slip is to write Beta(23, 35) by adding only the first batch's failures, which would give a mean of 0.397 and fail the check at once.

(c) For Beta(23, 37), software (`stats.beta(23, 37).ppf([0.025, 0.975])`) gives the 0.025 and 0.975 quantiles as 0.265 and 0.509, so the 95% equal-tailed credible interval is (0.265, 0.509), and `stats.beta(23, 37).sf(0.5)` gives $P(p > 0.5) = 0.034$. Interpretation: given the Beta(3, 7) prior, the binomial model and these 50 cells, there is a 95% probability that the true proportion of marker-positive cells lies between 27% and 51%, and only a 3.4% probability that more than half the cells express it.
:::

::: example d2 | A gamma prior for a gene's expression rate
The UMI count of a gene in a cell is modelled as Poisson($\lambda$), independently across cells of one type. From similar genes, a Gamma(4, 2) prior (shape 4, rate 2) is chosen. Five cells give counts 0, 1, 3, 0, 2. (a) State the prior mean and the effective number of prior observations. (b) Find the posterior, its mean, and a 95% equal-tailed credible interval. (c) Find the posterior predictive probability that a sixth cell has zero counts, and compare it with the plug-in Poisson value.
--- solution
(a) Prior mean $\alpha/\beta = 4/2 = 2$. The rate parameter $\beta = 2$ acts like two prior cells (with a prior total count of 4).

(b) $\sum x_i = 6$ and $n = 5$, so the posterior is Gamma($4 + 6$, $2 + 5$) = Gamma(10, 7). Posterior mean $10/7 = 1.429$, which is the weighted average $\frac{2}{7}(2) + \frac{5}{7}(1.2) = 0.571 + 0.857 = 1.429$, where 1.2 is the sample mean. The 0.025 and 0.975 quantiles of Gamma(10, rate 7) are 0.685 and 2.441, so the 95% credible interval is (0.685, 2.441).

(c) The posterior predictive for a new count is negative binomial: $P(\tilde x = 0 \mid x) = \int e^{-\lambda}\pi(\lambda \mid x)\,d\lambda = \left(\frac{7}{7 + 1}\right)^{10} = 0.875^{10} = 0.263.$ The integral is the gamma moment generating function evaluated at $-1$: $E[e^{-\lambda}] = (\beta/(\beta + 1))^\alpha$. The plug-in value is $e^{-10/7} = 0.240$. The predictive probability is higher because averaging over uncertainty in $\lambda$ gives more weight to small rates, where zeros are common; this is the same extra-zeros effect that the negative binomial produces in single-cell data.
:::

::: example d3 | Normal-normal: credible interval, confidence interval and sample size
A calibrated assay measures a quantity $\mu$ with known noise $\sigma = 2$ per reading. Past batches suggest a prior $\mu \sim N(5, 1^2)$. Eight readings have mean 6.5. (a) Derive the posterior and give a 95% credible interval. (b) Compare it with the 95% confidence interval and explain the difference in centre and width. (c) How many readings are needed for the posterior standard deviation to be at most 0.25?
--- solution
(a) Prior precision $1/1^2 = 1$. Data precision $n/\sigma^2 = 8/4 = 2$. Posterior precision $1 + 2 = 3$, so posterior variance $1/3$ and standard deviation $0.577$. Posterior mean $(5 \times 1 + 6.5 \times 2)/3 = 18/3 = 6.0$. So $\mu \mid x \sim N(6.0, 0.577^2)$ and the 95% credible interval is $6.0 \pm 1.96 \times 0.577 = (4.87, 7.13)$.

(b) The confidence interval is $\bar x \pm 1.96\sigma/\sqrt n = 6.5 \pm 1.96 \times 0.707 = (5.11, 7.89)$. The credible interval is centred at 6.0 rather than 6.5 because the prior, with a third of the total precision, pulls the estimate towards 5. It is narrower (width 2.26 against 2.77) because the prior adds information equivalent to $\sigma^2/\tau^2 = 4$ extra readings. If the prior is wrong (past batches were not like this one), the credible interval will be confidently wrong; if it is right, the credible interval is more accurate. That is the trade, and why the prior must be justified.

(c) Posterior standard deviation $(1 + n/4)^{-1/2} \le 0.25$ requires $1 + n/4 \ge 16$, so $n \ge 60$. Check: $n = 60$ gives exactly 0.25; $n = 59$ gives 0.252.
:::

::: stretch | Lindley's paradox
Test $M_0: p = \tfrac12$ against $M_1: p \sim \text{Beta}(1, 1)$ for $s$ successes in $n$ trials. (a) Show that $m_1(s) = 1/(n + 1)$ for every $s$. (b) Using the normal approximation to the binomial, show that when $s$ is chosen so that $z = (s - n/2)/\sqrt{n/4}$ is fixed, $BF_{01} = m_0/m_1 \approx \sqrt{2n/\pi}\,e^{-z^2/2}$. (c) Hence show that a result that is "significant at 5%" ($z = 2$) can be strong evidence *for* $M_0$ when $n$ is large, and compute $BF_{01}$ for $n = 100$ and $n = 10{,}000$. (d) Explain what this says about p-values and about diffuse priors.
--- solution
(a) $m_1(s) = \int_0^1\binom{n}{s}p^s(1-p)^{n-s}\,dp = \binom{n}{s}B(s+1, n-s+1) = \binom{n}{s}\frac{s!\,(n-s)!}{(n+1)!} = \frac{1}{n+1}.$ Every count from 0 to $n$ is equally likely under a uniform prior.

(b) Under $M_0$, $S$ is approximately $N(n/2, n/4)$, so $m_0(s) \approx \frac{1}{\sqrt{2\pi n/4}}e^{-z^2/2} = \sqrt{\frac{2}{\pi n}}e^{-z^2/2}$. Dividing by $1/(n+1) \approx 1/n$: $BF_{01} \approx n\sqrt{2/(\pi n)}\,e^{-z^2/2} = \sqrt{2n/\pi}\,e^{-z^2/2}$.

(c) With $z = 2$, $e^{-2} = 0.1353$. For $n = 100$ the approximation gives $\sqrt{63.66} \times 0.1353 = 1.08$ (exact, with $s = 60$: 1.10). For $n = 10{,}000$ it gives $79.79 \times 0.1353 = 10.8$ (exact, with $s = 5{,}100$: 10.80). The two-sided p-value is 0.0455 in both cases, yet at $n = 10{,}000$ the data favour the null by a factor of about 11, and the factor grows like $\sqrt n$.

(d) A fixed p-value means different amounts of evidence at different sample sizes: at large $n$, $z = 2$ corresponds to an observed proportion very close to 0.5 (here 0.51), which is far more probable under $p = 0.5$ than under a prior that spreads its belief over the whole of $[0, 1]$. The diffuse prior is the other half of the story: $M_1$ "wastes" probability on values like $p = 0.9$ that the data rule out, so its evidence is low. A more focused alternative (say $p \sim \text{Beta}(50, 50)$) would give a very different Bayes factor. The lesson is that Bayes factors need carefully chosen priors, and p-values need to be read alongside effect sizes and sample sizes.
:::

# Common mistakes
- **Ignoring the base rate.** Reporting the sensitivity (or the likelihood) as if it were the posterior. Always multiply by the prior, or count natural frequencies.
- **Confusing $P(D \mid H)$ with $P(H \mid D)$.** This is the prosecutor's fallacy. A p-value is a probability of data given the null, never the probability that the null is true.
- **Treating the likelihood as a probability distribution over the parameter.** It does not sum or integrate to 1 over the parameter, and in an update table it is the posterior column, not the likelihood column, that sums to 1.
- **Forgetting to normalise a discrete posterior**, so the "posterior probabilities" add to 0.06.
- **Swapping the beta parameters**, adding failures to $\alpha$, or adding $n$ instead of $n - s$ to $\beta$. Worked example 2 shows how the weighted-average check catches this.
- **Mixing up gamma parameterisations.** SciPy's `stats.gamma` takes a shape `a` and a `scale`, which is one over the rate. Gamma(10, rate 7) is `stats.gamma(10, scale=1/7)`.
- **Calling a credible interval a confidence interval** or the reverse, or saying a confidence interval has a 95% probability of containing the parameter.
- **Thinking a flat prior is uninformative on every scale.** Flat on $p$ is not flat on the log-odds.
- **Choosing the prior after seeing the data** and then reporting the posterior as if the prior were independent evidence.
- **Using improper priors without checking that the posterior is proper.**
- **Forgetting the Jacobian** when transforming a prior to a new scale, as in the grid code.
- **Running too short an MCMC chain**, keeping the burn-in, or treating correlated draws as independent.

# Exam technique
- For any Bayes' theorem question, write the four named pieces (prior, likelihood, evidence, posterior) before calculating. For two hypotheses, the odds form is usually fastest.
- For conjugate updates, write "posterior $\propto$ likelihood $\times$ prior", show the kernel, then name the family. Examiners give method marks for the kernel even if the arithmetic slips.
- Always check a posterior mean with the weighted-average formula. It takes seconds and catches swapped parameters.
- State the interpretation of every interval in a full sentence that names the prior and the model.
- When asked to "compare with a frequentist analysis", compute both, then say why they differ: the prior's pull, the prior's added information, and the different meaning of the probability.
- For prediction, say explicitly "average over the posterior", and for a single Bernoulli trial give the posterior mean.
- In code questions, comment where the normalising constant is dropped and why it does not matter.

# Board notes
This is a university-level topic, so there is no A-level board variation. Two course conventions differ and are worth knowing. MIT 18.05 writes the beta and gamma updates with the hypothesis-table language throughout ("prior, likelihood, Bayes numerator, posterior") and uses R; this lesson uses the same structure and Python. Some texts (and SciPy) parameterise the gamma distribution by scale rather than rate, and some write the beta mode only for $\alpha, \beta > 1$; always state your parameterisation. In single-cell papers and documentation, "Bayesian" often refers to variational inference in a deep generative model (scVI), which approximates the posterior by optimisation rather than sampling; the logic of prior, likelihood and posterior is the same.

# Connections
- **Estimation and confidence intervals**: the MLE, Fisher information and confidence intervals that the Bayesian quantities are compared with; the Bernstein-von Mises theorem connects them for large samples.
- **Hypothesis testing and p-values**: Bayes factors are the Bayesian alternative, and Lindley's paradox shows how they can disagree.
- **Multiple testing and the false discovery rate**: the local false discovery rate is a posterior probability, and Storey's $q$-value has a Bayesian reading.
- **Probability distributions**: the gamma-Poisson mixture is the negative binomial, the count model of single-cell data.
- **Likelihood ratios and model selection criteria** (the next topic): BIC approximates $-2\log$ of the evidence, so it is a large-sample Bayes factor.
- **Supervised machine learning**: naive Bayes classifiers; ridge and lasso as MAP estimates; Bayesian optimisation.
- **Single-cell genomics**: empirical Bayes shrinkage in differential expression (limma, DESeq2), Dirichlet models for cell-type composition, and doublet detection scores combined with prior doublet rates.

# Summary
- Bayes' theorem: posterior $\propto$ likelihood $\times$ prior. In odds form, posterior odds = likelihood ratio $\times$ prior odds, so data act only through the likelihood ratio.
- Base rates matter: a strong test for a rare condition still produces many false positives.
- Conjugate updates: Beta($\alpha$, $\beta$) + binomial gives Beta($\alpha + s$, $\beta + n - s$); Gamma($\alpha$, $\beta$) + Poisson gives Gamma($\alpha + \sum x$, $\beta + n$); normal-normal adds precisions and averages means by precision.
- Every conjugate posterior mean is a weighted average of the prior mean and the MLE, with weights given by the prior's effective sample size and $n$.
- Posterior mean, median and mode minimise squared, absolute and "all-or-nothing" loss; MAP with a normal prior is ridge regression.
- A credible interval is a probability statement about the parameter given the data; a confidence interval is a coverage statement about a procedure. Equal-tailed and HPD intervals differ when the posterior is skewed.
- The posterior predictive averages over parameter uncertainty and is wider than plug-in prediction; for one Bernoulli trial it equals the posterior mean.
- Priors should be chosen in advance and tested for sensitivity; with enough data, any prior that allows the truth is overwhelmed.
- Grid approximation and Metropolis sampling compute posteriors without conjugacy; the normalising constant is never needed.
- Empirical Bayes borrows strength across many parallel units and underlies shrinkage in limma and DESeq2; Bayes factors compare models but are sensitive to diffuse priors (Lindley's paradox).

# Sources
- MIT 18.05 Introduction to Probability and Statistics, Spring 2022 (Orloff and Bloom), Classes 11 to 15 readings and slides on Bayesian updating, from discrete priors to continuous priors; Class 15: beta distributions and conjugate priors, including the table of conjugate pairs and normal-normal updating. https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
- Blitzstein and Hwang, *Introduction to Probability* (Harvard Stat 110), Chapter 8: the beta and gamma distributions, beta-binomial conjugacy and the gamma-Poisson link. https://stat110.hsites.harvard.edu/
- Holmes and Huber, *Modern Statistics for Modern Biology*, Chapter 2 (Statistical Modeling), section on Bayesian thinking, and Chapter 8 on count data and shrinkage. https://www.huber.embl.de/msmb/
- Gelman, Carlin, Stern, Dunson, Vehtari and Rubin, *Bayesian Data Analysis*, 3rd edition, Chapters 1 to 3 (single-parameter and normal models, prior choice) and Chapter 11 (Metropolis algorithm).
- Smyth (2004), Linear models and empirical Bayes methods for assessing differential expression in microarray experiments, *Statistical Applications in Genetics and Molecular Biology*.
- Love, Huber and Anders (2014), Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2, *Genome Biology*.
- Efron, *Large-Scale Inference: Empirical Bayes Methods for Estimation, Testing, and Prediction* (Cambridge University Press, 2010), Chapter 1.
- All numbers in this lesson were computed in Python (NumPy 2.5, SciPy 1.18) on simulated data, with the code shown.

# Retrieval
Q: State Bayes' theorem in proportional form.
A: Posterior is proportional to likelihood times prior: $\pi(\theta \mid x) \propto f(x \mid \theta)\pi(\theta)$.
Q: What is the odds form of Bayes' theorem?
A: Posterior odds equal the likelihood ratio times the prior odds.
Q: What is the posterior for a Beta($\alpha$, $\beta$) prior after $s$ successes in $n$ trials?
A: Beta($\alpha + s$, $\beta + n - s$).
Q: What is the posterior for a Gamma($\alpha$, $\beta$) prior (rate $\beta$) after Poisson counts $x_1, \dots, x_n$?
A: Gamma($\alpha + \sum x_i$, $\beta + n$).
Q: In the normal-normal model with known variance, how are the posterior precision and mean found?
A: Precisions add ($1/\tau^2 + n/\sigma^2$), and the posterior mean is the precision-weighted average of the prior mean and $\bar x$.
Q: What is the effective sample size of a Beta($\alpha$, $\beta$) prior?
A: $\alpha + \beta$.
Q: Which point estimates minimise squared error and absolute error?
A: The posterior mean and the posterior median respectively.
Q: What is the Jeffreys prior for a binomial proportion?
A: Beta(1/2, 1/2), proportional to $p^{-1/2}(1-p)^{-1/2}$.
Q: What is the predictive probability that the next Bernoulli trial is a success?
A: The posterior mean of $p$.
Q: What is Laplace's rule of succession?
A: With a flat prior, $P(\text{next success}) = (s + 1)/(n + 2)$.
Q: Why does the Metropolis algorithm not need the evidence?
A: It uses only a ratio of posterior densities, in which the normalising constant cancels.
Q: What is an HPD interval?
A: The shortest credible interval: every value inside has higher posterior density than every value outside.
Q: What is a Bayes factor?
A: The ratio of the marginal likelihoods (evidences) of two models; it converts prior odds of the models into posterior odds.

# Questions
::: q mcq d1 id=bay-01 sec=1 kind=detail
In Bayesian inference, what is treated as a random quantity with a probability distribution?
- [ ] Only the data, never the parameter
- [x] The unknown parameter, described first by a prior and then by a posterior
- [ ] Only the confidence interval
- [ ] Nothing: Bayesian inference is deterministic
--- explanation
Bayesian probability measures uncertainty about anything unknown, including parameters. The frequentist view treats the parameter as fixed and only the data (and procedures like intervals) as random. A Bayesian analysis is not deterministic: it produces a distribution.
:::

::: q numeric d1 id=bay-02 sec=2 answer=0.3333 tol=0.002
A condition affects 1% of a population. A test detects it in 99% of cases and gives a false positive in 2% of people without it. Find the probability that a person who tests positive has the condition.
--- explanation
$0.99 \times 0.01 = 0.0099$ and $0.02 \times 0.99 = 0.0198$, so $0.0099/(0.0099 + 0.0198) = 1/3$. Of 10,000 people, 99 true positives and 198 false positives.
:::

::: q numeric d2 id=bay-03 sec=2 answer=0.6 tol=0.001
The prior odds of a hypothesis are 1 to 4. The data have a likelihood ratio of 6 in its favour. Find the posterior probability of the hypothesis.
--- explanation
Posterior odds $= 6 \times 1/4 = 1.5$, so the probability is $1.5/2.5 = 0.6$.
:::

::: q mcq d1 id=bay-04 sec=2 kind=detail
In Bayes' theorem $P(H \mid D) = P(D \mid H)P(H)/P(D)$, what is $P(D)$ called?
- [ ] The prior
- [ ] The likelihood ratio
- [x] The evidence, or marginal likelihood
- [ ] The posterior predictive
--- explanation
$P(D) = \sum_j P(D \mid H_j)P(H_j)$ is the evidence or marginal likelihood: the probability of the data averaged over hypotheses. The prior is $P(H)$; the likelihood ratio compares two values of $P(D \mid H)$; the posterior predictive concerns future data.
:::

::: q mcq d2 id=bay-05 sec=3
A student writes the posterior for a parameter as $\pi(\theta \mid x) \propto \theta^{5}e^{-3\theta}$ for $\theta > 0$, having dropped several factors. Which statement is correct?
- [ ] The posterior cannot be identified without computing the evidence integral
- [x] The posterior is Gamma(6, 3) (shape 6, rate 3), because the kernel $\theta^{\alpha-1}e^{-\beta\theta}$ identifies the family and the constant follows
- [ ] The posterior is Gamma(5, 3)
- [ ] The dropped factors must be restored because they depend on the data
--- explanation
The kernel $\theta^{6-1}e^{-3\theta}$ is that of Gamma(6, 3), and the normalising constant is then fixed because densities integrate to 1. Gamma(5, 3) misreads the exponent (it is $\alpha - 1$). Factors that depend on the data but not on $\theta$ are constants for this purpose and can be dropped.
:::

::: q mcq d2 id=bay-06 sec=3 kind=detail
For fixed data, the likelihood $L(\theta) = f(x \mid \theta)$ is
- [ ] a probability density in $\theta$ that integrates to 1
- [x] a function of $\theta$ that need not integrate to 1, and is defined only up to a constant factor for inference
- [ ] the same thing as the posterior when the prior is informative
- [ ] the probability that $\theta$ is true
--- explanation
The likelihood is a function of the parameter for fixed data, not a distribution over the parameter. Only with a flat prior is the posterior proportional to it, and it is never "the probability that $\theta$ is true". The likelihood principle says proportional likelihoods give the same inference.
:::

::: q numeric d1 id=bay-07 sec=4 answer=0.2857 tol=0.001
With a Beta(1, 1) prior, 3 successes are observed in 12 trials. Find the posterior mean of $p$.
--- explanation
The posterior is Beta(1 + 3, 1 + 9) = Beta(4, 10), with mean $4/14 = 0.2857$.
:::

::: q numeric d2 id=bay-08 sec=4 answer=0.2 tol=0.001 kind=detail
A Beta(6, 4) prior is combined with 20 successes in 40 trials. What weight does the posterior mean give to the prior mean (the coefficient $w$ in the weighted average)?
--- explanation
$w = (\alpha + \beta)/(\alpha + \beta + n) = 10/50 = 0.2$. Check: $0.2 \times 0.6 + 0.8 \times 0.5 = 0.52 = 26/50$, the mean of Beta(26, 24).
:::

::: q mcq d2 id=bay-09 sec=4
A Beta(2, 2) prior is updated on 10 trials (7 successes), and the result is then updated on 20 more trials (12 successes). Which is the final posterior?
- [ ] Beta(9, 5)
- [x] Beta(21, 13)
- [ ] Beta(19, 11)
- [ ] It depends on the order of the trials
--- explanation
Successes total $7 + 12 = 19$ and failures $3 + 8 = 11$, so Beta($2 + 19$, $2 + 11$) = Beta(21, 13). Beta(9, 5) is the posterior after the first batch only; Beta(19, 11) forgets the prior; order never matters because likelihoods multiply.
:::

::: q numeric d1 id=bay-10 sec=5 answer=3 tol=0.001
A Poisson rate has a Gamma(3, 1) prior (shape 3, rate 1). Four cells have counts summing to 12. Find the posterior mean of the rate.
--- explanation
The posterior is Gamma(3 + 12, 1 + 4) = Gamma(15, 5), mean $15/5 = 3$.
:::

::: q numeric d2 id=bay-11 sec=5 answer=58 tol=0.01
A mean has prior $N(50, 10^2)$. Sixteen observations with known standard deviation 20 have sample mean 60. Find the posterior mean.
--- explanation
Prior precision $1/100 = 0.01$; data precision $16/400 = 0.04$. Posterior mean $(50 \times 0.01 + 60 \times 0.04)/0.05 = 2.9/0.05 = 58$.
:::

::: q mcq d2 id=bay-12 sec=5 kind=detail
Which pairing of likelihood and conjugate prior is correct?
- [ ] Poisson likelihood with a beta prior on the rate
- [ ] Binomial likelihood with a gamma prior on the proportion
- [x] Multinomial likelihood with a Dirichlet prior on the category probabilities
- [ ] Normal likelihood (known variance) with a gamma prior on the mean
--- explanation
Multinomial-Dirichlet is the multi-category version of binomial-beta. A Poisson rate takes a gamma prior; a proportion takes a beta prior; a normal mean with known variance takes a normal prior. (A gamma prior is conjugate for a normal precision, not a mean.)
:::

::: q mcq d2 id=bay-13 sec=6
A 95% credible interval for $p$ is (0.39, 0.86). Which statement is correct?
- [x] Given the prior, the model and the data, there is probability 0.95 that $p$ lies between 0.39 and 0.86
- [ ] 95% of intervals computed this way in repeated experiments contain the true $p$, but nothing can be said about this interval
- [ ] 95% of the data lie between 0.39 and 0.86
- [ ] The true $p$ is 0.625, the midpoint
--- explanation
A credible interval is a posterior probability statement about the parameter. The second option is the definition of a confidence interval. The interval is about the parameter, not the data, and its midpoint need not be the posterior mean, let alone the truth.
:::

::: q numeric d2 id=bay-14 sec=6 answer=0.8666 tol=0.002
The posterior for a proportion is Beta(9, 5). Find $P(p > 0.5 \mid \text{data})$.
--- explanation
`stats.beta(9, 5).sf(0.5)` gives 0.8666.
:::

::: q mcq d2 id=bay-15 sec=6 kind=detail
Which statement about highest posterior density (HPD) and equal-tailed credible intervals is correct?
- [ ] They are always identical
- [x] The HPD interval is the shortest interval with the stated probability; the equal-tailed interval transforms correctly under monotone reparametrisation
- [ ] The equal-tailed interval is always shorter
- [ ] The HPD interval always has 2.5% of probability in each tail
--- explanation
The HPD interval is the shortest; for a skewed posterior its tails are unequal. The equal-tailed interval is defined by quantiles, which commute with monotone transformations. They coincide only for symmetric unimodal posteriors.
:::

::: q numeric d1 id=bay-16 sec=7 answer=0.04545 tol=0.0005
With a flat prior, a marker has been seen in 0 of 20 cells. By Laplace's rule of succession, find the predictive probability that the next cell expresses it.
--- explanation
$(s + 1)/(n + 2) = 1/22 = 0.0455$. The posterior is Beta(1, 21), with mean $1/22$.
:::

::: q mcq d2 id=bay-17 sec=7 kind=detail
Compared with plugging the MLE into the model, the posterior predictive distribution of a new observation is
- [ ] always identical
- [ ] narrower, because the prior adds information
- [x] at least as spread out, because it also includes uncertainty about the parameter
- [ ] undefined unless the prior is flat
--- explanation
The predictive averages the model over the posterior, adding parameter uncertainty to observation noise. The beta-binomial and negative binomial predictives have larger variances than the plug-in binomial and Poisson. The difference vanishes as $n$ grows.
:::

::: q mcq d1 id=bay-18 sec=8 kind=detail
What is the Jeffreys prior for a binomial proportion $p$?
- [ ] Beta(1, 1)
- [x] Beta(1/2, 1/2)
- [ ] Beta(2, 2)
- [ ] A point mass at 0.5
--- explanation
The Jeffreys prior is proportional to $\sqrt{I(p)} \propto p^{-1/2}(1-p)^{-1/2}$, which is Beta(1/2, 1/2). Beta(1, 1) is the flat prior, which is not invariant under reparametrisation. A point mass would make learning impossible.
:::

::: q mcq d3 id=bay-19 sec=8
Two analysts estimate a proportion from 7 successes in 10 trials. One uses Beta(1, 1) (posterior mean 0.667); the other uses Beta(20, 20) (posterior mean 0.540). What is the best response?
- [ ] The Beta(20, 20) analysis is wrong because priors should never be informative
- [ ] The Beta(1, 1) analysis is wrong because flat priors are improper
- [x] The conclusion is sensitive to the prior because the strong prior carries 40 observations' worth of information against 10 real ones; report both, justify the prior, or collect more data
- [ ] Average the two posterior means and report 0.603
--- explanation
Informative priors are legitimate if justified; Beta(1, 1) is proper. The disagreement is a sensitivity finding: with $n = 10$ a prior of effective size 40 dominates. With 100 trials the gap shrinks. Averaging estimates from different priors has no justification.
:::

::: q mcq d2 id=bay-20 sec=9 kind=detail
In a random-walk Metropolis sampler, why is the evidence (normalising constant) not needed?
- [ ] Because it equals 1 for every model
- [x] Because the acceptance probability uses the ratio of posterior densities at the proposed and current values, in which the constant cancels
- [ ] Because the burn-in period estimates it
- [ ] Because the proposals are drawn from the prior
--- explanation
The acceptance ratio $\pi(\theta' \mid x)/\pi(\theta \mid x)$ is unchanged if both are multiplied by the same constant. The evidence is not 1 in general; burn-in only discards early draws; the proposal here is a symmetric random walk, not the prior.
:::

::: q mcq d2 id=bay-21 sec=9
A grid approximation uses a $N(0, 1.5^2)$ prior on the log-odds $\theta = \log(p/(1-p))$ but evaluates everything on a grid of $p$ values. What must the prior density on the $p$ grid include?
- [ ] Nothing extra: the normal density at $\theta(p)$ is the density of $p$
- [x] The Jacobian factor $1/(p(1-p))$, because $d\theta/dp = 1/(p(1-p))$
- [ ] A factor $p(1-p)$
- [ ] The binomial coefficient $\binom{n}{s}$
--- explanation
A density on $\theta$ becomes a density on $p$ only after multiplying by $|d\theta/dp| = 1/(p(1-p))$. Leaving it out silently changes the prior. The binomial coefficient is a constant and can be dropped.
:::

::: q numeric d2 id=bay-22 sec=10 answer=0.28 tol=0.001
An empirical Bayes analysis fits a Beta(4, 16) prior to the proportion of a cell state across clusters. A small cluster has 3 of 5 cells in the state. Find its shrunk estimate (posterior mean).
--- explanation
$(4 + 3)/(4 + 16 + 5) = 7/25 = 0.28$, pulled from the raw 0.6 most of the way to the prior mean 0.2, because the prior's effective size 20 is four times the cluster's 5.
:::

::: q numeric d3 id=bay-23 sec=10 answer=0.776 tol=0.003
For 7 successes in 10 trials, compute the Bayes factor $BF_{10}$ comparing $M_1: p \sim \text{Beta}(1, 1)$ with $M_0: p = 0.5$.
--- explanation
$m_1 = 1/11 = 0.0909$; $m_0 = \binom{10}{7}0.5^{10} = 120/1024 = 0.1172$. $BF_{10} = 0.0909/0.1172 = 0.776$: the data slightly favour $M_0$.
:::

::: q mcq d2 id=bay-24 sec=10
Why does DESeq2 shrink the log fold changes of low-count genes towards zero?
- [ ] To make every gene significant
- [ ] Because low-count genes are always unexpressed
- [x] Because their raw fold changes are very noisy, and a prior learned from all genes gives better estimates on average, preventing genes with tiny counts from dominating rankings
- [ ] Because the Poisson distribution has no variance at low counts
--- explanation
Shrinkage is empirical Bayes: a gene with 2 versus 8 counts has a fourfold raw change but almost no information. Borrowing strength across genes lowers total estimation error. It does not make genes significant, and Poisson variance is not zero.
:::

::: q mcq d2 id=bay-25 sec=11
An exam asks for the posterior of $p$ given a Beta(3, 7) prior and 20 successes in 50 trials, and you get mean 0.397. What is the quickest check?
- [x] Compute the weighted average $\frac{10}{60}(0.3) + \frac{50}{60}(0.4) = 0.383$; the mismatch shows a slip in the posterior parameters
- [ ] Run an MCMC sampler
- [ ] Compare with the p-value
- [ ] Check that the likelihood integrates to 1
--- explanation
The posterior mean must equal the weighted average of the prior mean and the MLE. Here it should be $23/60 = 0.383$ from Beta(23, 37). MCMC is slow and unnecessary; p-values answer a different question; the likelihood need not integrate to 1.
:::

::: q written d2 id=bay-26 sec=4 marks=5
Let $p$ have a Beta($\alpha$, $\beta$) prior and let $s$ successes be observed in $n$ independent Bernoulli($p$) trials. (a) Derive the posterior distribution. (b) Show that the posterior mean is a weighted average of the prior mean and the MLE, and identify the weights. (c) Explain what happens to the weights as $n \to \infty$, and what this means.
--- markscheme
- M1 Writes posterior $\propto p^s(1-p)^{n-s} \cdot p^{\alpha-1}(1-p)^{\beta-1}$, dropping constants.
- A1 Recognises the kernel and states Beta($\alpha + s$, $\beta + n - s$).
- M1 Writes the posterior mean $(\alpha + s)/(\alpha + \beta + n)$ and splits it into two fractions.
- A1 Identifies weights $(\alpha + \beta)/(\alpha + \beta + n)$ on $\alpha/(\alpha + \beta)$ and $n/(\alpha + \beta + n)$ on $s/n$.
- B1 As $n \to \infty$ the prior weight tends to 0, so the posterior mean tends to the MLE: the data overwhelm any prior that does not exclude the truth.
--- model
(a) $\pi(p \mid s) \propto \binom{n}{s}p^s(1-p)^{n-s} \cdot \frac{p^{\alpha-1}(1-p)^{\beta-1}}{B(\alpha,\beta)} \propto p^{\alpha+s-1}(1-p)^{\beta+n-s-1}$, the kernel of Beta($\alpha + s$, $\beta + n - s$).
(b) $\frac{\alpha + s}{\alpha + \beta + n} = \frac{\alpha + \beta}{\alpha + \beta + n}\cdot\frac{\alpha}{\alpha + \beta} + \frac{n}{\alpha + \beta + n}\cdot\frac{s}{n}$, since the two terms are $\frac{\alpha}{\alpha + \beta + n}$ and $\frac{s}{\alpha + \beta + n}$.
(c) With $\alpha, \beta$ fixed, $(\alpha + \beta)/(\alpha + \beta + n) \to 0$, so the mean tends to $s/n$. The prior acts like $\alpha + \beta$ extra observations, which become negligible against $n$.
--- explanation
The weighted-average form is the most useful fact in the lesson: use it as a check on every conjugate calculation.
:::

::: q written d3 id=bay-27 sec=5 marks=6
Observations $x_1, \dots, x_n$ are independent $N(\mu, \sigma^2)$ with $\sigma$ known, and $\mu \sim N(\mu_0, \tau^2)$. (a) Show that the likelihood is proportional to $\exp(-n(\mu - \bar x)^2/(2\sigma^2))$. (b) Derive the posterior distribution of $\mu$ by completing the square. (c) For $\mu_0 = 100$, $\tau = 15$, $\sigma = 10$, $n = 4$, $\bar x = 110$, find the posterior mean, standard deviation and a 95% credible interval.
--- markscheme
- M1 Uses $\sum(x_i - \mu)^2 = \sum(x_i - \bar x)^2 + n(\bar x - \mu)^2$ and drops the term free of $\mu$.
- M1 Multiplies by the prior and collects terms in $\mu^2$ and $\mu$.
- A1 Completes the square to obtain precision $1/\tau^2 + n/\sigma^2$.
- A1 Posterior mean $(\mu_0/\tau^2 + n\bar x/\sigma^2)/(1/\tau^2 + n/\sigma^2)$.
- A1 Numerical: precision 0.04444, variance 22.5, standard deviation 4.74, mean 109.0.
- B1 Interval $109.0 \pm 1.96 \times 4.74 = (99.7, 118.3)$.
--- model
(a) $\sum(x_i - \mu)^2 = \sum[(x_i - \bar x) + (\bar x - \mu)]^2 = \sum(x_i - \bar x)^2 + n(\bar x - \mu)^2$, since the cross term $2(\bar x - \mu)\sum(x_i - \bar x) = 0$. The first term does not involve $\mu$.
(b) The log posterior is $-\frac12[(1/\tau^2 + n/\sigma^2)\mu^2 - 2(\mu_0/\tau^2 + n\bar x/\sigma^2)\mu] + c$. Writing $a = 1/\tau^2 + n/\sigma^2$ and $b = \mu_0/\tau^2 + n\bar x/\sigma^2$, this is $-\frac{a}{2}(\mu - b/a)^2 + c'$, so $\mu \mid x \sim N(b/a, 1/a)$.
(c) $a = 1/225 + 4/100 = 0.04444$, so the variance is 22.5 and the standard deviation 4.743. $b/a = (0.4444 + 4.4)/0.04444 = 109.0$. Interval $(99.7, 118.3)$.
--- explanation
"Precisions add, means are precision-weighted" is the summary; the data's precision is one over the variance of $\bar x$.
:::

::: q written d3 id=bay-28 sec=10 marks=6
Thirty clusters each report $k_j$ cells in a state out of $n_j$ cells, with $n_j$ from 5 to 200. (a) Explain why the raw proportions $k_j/n_j$ are poor estimates for the small clusters. (b) Describe how an empirical Bayes analysis with a beta prior estimates each cluster's proportion, naming the distribution used to fit the prior. (c) If the fitted prior is Beta(3.5, 14.8), find the shrunk estimate for a cluster with 3 of 7 cells in the state, and explain why a cluster with 40 of 200 barely moves. (d) Give one assumption the method relies on.
--- markscheme
- B1 Small $n_j$ gives raw proportions with large variance (standard error about $\sqrt{p(1-p)/n_j}$), so extremes are mostly noise.
- M1 Fit $\alpha, \beta$ by maximising the beta-binomial marginal likelihood of all $k_j$ (or by moments).
- A1 Each cluster's estimate is its posterior mean $(\alpha + k_j)/(\alpha + \beta + n_j)$.
- A1 $(3.5 + 3)/(3.5 + 14.8 + 7) = 6.5/25.3 = 0.257$.
- B1 With $n_j = 200$ the prior weight is $18.3/218.3 = 0.084$, so the estimate stays near $0.2$: $(3.5 + 40)/218.3 = 0.199$.
- B1 Assumption: clusters are exchangeable, their true proportions drawn from a common distribution (no known structure separating them), and cells within a cluster independent.
--- model
(a) A cluster of 7 cells can only show proportions in steps of 1/7, and its standard error near $p = 0.2$ is about 0.15, so a raw 0.43 is mostly noise. (b) Treat the true proportions as draws from Beta($\alpha$, $\beta$); then each $k_j$ is beta-binomial, and maximising the product of beta-binomial probabilities over $\alpha, \beta$ estimates the prior. Each cluster's posterior is Beta($\alpha + k_j$, $\beta + n_j - k_j$). (c) $6.5/25.3 = 0.257$. For 40 of 200, $43.5/218.3 = 0.199$ against a raw 0.200: the prior has effective size about 18, negligible against 200. (d) Exchangeability: if, say, clusters from one tissue have systematically higher proportions, a single shared prior shrinks them wrongly; then fit separate priors or add covariates.
--- explanation
This is exactly the shrinkage in limma and DESeq2, applied to proportions.
:::
