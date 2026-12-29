---
id: ds.statistics-foundations.likelihood-ratios-and-model-selection-criteria
title: Likelihood ratios and model selection criteria
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Use the likelihood ratio to weigh the evidence that data give for one parameter value or model over another, and state the Neyman–Pearson lemma.
- Carry out a likelihood ratio test for nested models: compute the statistic $2(\ell_1 - \ell_0)$, count its degrees of freedom, and find a p-value from the chi-squared distribution.
- Explain why Wilks' theorem makes the statistic approximately chi-squared, derive it from a quadratic approximation, and recognise when it fails (parameters on a boundary, small or discrete samples, non-nested models, unidentified parameters).
- Explain why the maximised log-likelihood is an optimistic measure of fit, and how the Akaike information criterion (AIC) corrects that optimism.
- Compute and interpret AIC, AICc, BIC, differences between them and Akaike weights, and say what each criterion is trying to achieve.
- Choose sensibly between a likelihood ratio test, AIC, BIC and cross-validation, and run all of them in Python with `statsmodels` and `scipy` on simulated data.

# Prerequisites
- The likelihood function and maximum likelihood estimation (for example, $\hat p = x/n$ for a binomial).
- Hypothesis tests and p-values; the chi-squared distribution as a sum of squared standard normals.
- Taylor expansion to second order, and the idea of Fisher information (the expected curvature of the log-likelihood).
- Basic Python with NumPy and SciPy.

# Why compare models with likelihood
Almost every analysis in data science ends with a choice between models. Is a straight line enough, or does the curve need a quadratic term? Do gene counts follow a Poisson distribution, or is there extra variation that needs a negative binomial? Does the treatment effect differ between sexes, so that an interaction term is needed? Should a mixture model have two components or three? Each of these questions compares a simpler model with a richer one, and the richer one always fits the data you have at least as well. The real question is whether it fits **better than chance alone would allow**, or whether it will **predict new data** better.

The likelihood is the common currency for all of these comparisons. For a model with parameters $\theta$ and data $y$, the likelihood $L(\theta) = p(y \mid \theta)$ measures how probable the observed data are under each parameter value. Comparing likelihoods compares how well models account for the same data. Three tools come out of this idea, and this lesson teaches all three:

1. **The likelihood ratio test (LRT)**: a hypothesis test for whether the extra parameters of a richer, nested model are needed. Its statistic is twice the gain in maximised log-likelihood, and Wilks' theorem tells us its null distribution.
2. **The Akaike information criterion (AIC)**: a score that estimates how well a model will predict new data, by penalising the maximised log-likelihood for the number of parameters.
3. **The Bayesian information criterion (BIC)**: a score that approximates the Bayesian evidence for a model, with a penalty that grows with sample size, so it favours simpler models in large data sets.

Where is this examined? In university statistics modules (the likelihood ratio test and Wilks' theorem are core content in second-year inference courses, such as MIT 18.05 and the inference parts of Harvard Stat 110 style courses), in statistical learning courses (AIC, BIC and cross-validation appear together in *An Introduction to Statistical Learning*, Chapter 6), and constantly in applied genomics. Differential expression tools such as DESeq2 and edgeR offer likelihood ratio tests, and single-cell analyses compare Poisson with negative binomial models of counts. In apprenticeship and project assessments the skill being tested is usually judgement: picking an appropriate comparison, computing it correctly, and explaining what the result does and does not mean.

The hardest idea in the lesson is why $2(\ell_1 - \ell_0)$ behaves like a chi-squared variable, and why the "correct" penalty for a parameter is 2 for one purpose and $\ln n$ for another. Both get more than one explanation.

Pause and predict: you add a completely useless predictor (pure random noise) to a regression. Will the maximised log-likelihood go up, go down, or stay the same? Hold your answer; the section on overfitting settles it.

# Likelihood as evidence: the likelihood ratio
Start with the simplest comparison: two **specific** parameter values. Suppose a coin is tossed $n = 100$ times and lands heads $x = 62$ times. Compare the hypotheses $p = 0.5$ and $p = 0.7$. The binomial likelihood is
$$L(p) = \binom{100}{62} p^{62} (1-p)^{38}.$$
The binomial coefficient is the same for every $p$, so it cancels in any ratio:
$$\frac{L(0.7)}{L(0.5)} = \left(\frac{0.7}{0.5}\right)^{62} \left(\frac{0.3}{0.5}\right)^{38}.$$
Taking logs, $62 \ln 1.4 + 38 \ln 0.6 = 20.861 - 19.411 = 1.450$, so the ratio is $e^{1.450} \approx 4.26$. The data are about 4.3 times more probable if $p = 0.7$ than if $p = 0.5$.

**The law of likelihood** (Hacking, Royall) says this ratio is the measure of how strongly the data support one hypothesis over the other. A ratio of 1 means the data cannot tell them apart. Royall suggested the benchmarks 8 ("fairly strong") and 32 ("strong") for likelihood ratios, which is a useful reminder that a ratio of 4 is real but modest evidence.

Three properties make the likelihood ratio the natural measure.

- **It ignores constants.** Anything in the probability that does not depend on the parameter, such as the binomial coefficient, cancels. This is why we can drop such terms when we write log-likelihoods.
- **It depends on the data only through what is relevant.** For the coin, the ratio depends only on the number of heads, not on the order, because the number of heads is a sufficient statistic.
- **It is invariant to reparameterisation.** If you describe the coin by its log-odds $\eta = \ln\{p/(1-p)\}$ instead of $p$, the ratio of likelihoods at corresponding values is unchanged.

**The Neyman–Pearson lemma.** For testing a simple null $H_0: \theta = \theta_0$ against a simple alternative $H_1: \theta = \theta_1$ at significance level $\alpha$, the most powerful test rejects $H_0$ when the likelihood ratio $L(\theta_1)/L(\theta_0)$ exceeds a constant $c$ chosen so that the probability of rejection under $H_0$ is $\alpha$. "Most powerful" means no other test with the same size has a higher probability of rejecting $H_0$ when $H_1$ is true.

The proof is short and worth knowing. Let $R$ be the likelihood ratio rejection region $\{y : L_1(y) > c L_0(y)\}$ and let $R'$ be any other region with $P_0(R') \le \alpha = P_0(R)$. Consider the integral
$$\int \big(\mathbf 1_R(y) - \mathbf 1_{R'}(y)\big)\big(L_1(y) - c L_0(y)\big)\, dy.$$
The integrand is never negative: where $y \in R$ the second factor is positive and the first factor is $0$ or $1$; where $y \notin R$ the second factor is at most zero and the first factor is $0$ or $-1$. So the integral is at least zero, which rearranges to
$$P_1(R) - P_1(R') \ge c\,\big(P_0(R) - P_0(R')\big) \ge 0.$$
The likelihood ratio region therefore has at least as much power as any competitor of the same size.

For the coin, $L(0.7)/L(0.5) = (1.4)^x (0.6)^{100-x}$ increases with $x$, so "reject when the ratio is large" is the same as "reject when the number of heads is large". The lemma tells us that the familiar one-sided test on the number of heads is the best possible test of $p = 0.5$ against $p = 0.7$.

Real questions are rarely simple against simple. We usually ask "is $p = 0.5$?" against "$p$ is something else", or "is this coefficient zero?" against "it is not". For those, we replace each likelihood by its **maximum** over the values the hypothesis allows. That is the generalised likelihood ratio, and it is the subject of the next section.

Pause and predict: the maximum likelihood estimate for the coin is $\hat p = 0.62$. Will $L(0.62)/L(0.5)$ be larger or smaller than 4.26? Why must it be?

(It must be larger, because $\hat p$ maximises the likelihood over all $p$, including $0.7$. It is about 18.3.)

# Nested models and the likelihood ratio test
Two models are **nested** when the simpler one is a special case of the richer one, obtained by fixing some parameters (usually to zero) or imposing equality constraints. Examples:

- the binomial with $p = 0.5$ inside the binomial with any $p$;
- linear regression $y = \beta_0 + \beta_1 x$ inside $y = \beta_0 + \beta_1 x + \beta_2 x^2$ (set $\beta_2 = 0$);
- two Poisson groups with a common rate inside two groups with separate rates (set $\lambda_A = \lambda_B$);
- the Poisson distribution inside the negative binomial (set the dispersion $\alpha = 0$).

Write $\Theta_0 \subset \Theta$ for the null parameter space inside the full one. The **generalised likelihood ratio statistic** is
$$\Lambda = 2\Big(\max_{\theta \in \Theta} \ell(\theta) - \max_{\theta \in \Theta_0} \ell(\theta)\Big) = 2(\ell_1 - \ell_0),$$
where $\ell = \ln L$ and $\ell_1$, $\ell_0$ are the maximised log-likelihoods of the full and null models. Some books write $\lambda = L_0 / L_1$ and use $-2 \ln \lambda$; it is the same number. Because the null space is inside the full space, the maximum over the larger set is at least as large, so $\Lambda \ge 0$ always.

**Wilks' theorem.** If the null hypothesis is true, the models are nested, the true parameter lies in the interior of the parameter space, and the usual regularity conditions hold (the log-likelihood is smooth, the Fisher information is positive definite, the support does not depend on the parameter), then as the sample size grows
$$\Lambda \xrightarrow{d} \chi^2_r, \qquad r = \dim \Theta - \dim \Theta_0,$$
the difference in the number of free parameters. The test rejects $H_0$ at level $\alpha$ when $\Lambda$ exceeds the upper $\alpha$ point of $\chi^2_r$: 3.841 for one degree of freedom at 5%, 5.991 for two, 7.815 for three.

**Counting degrees of freedom.** Count **free** parameters, not symbols. Two Poisson rates constrained equal have one free parameter; unconstrained they have two; $r = 1$. A categorical predictor with four levels adds three coefficients (one level is the reference), so dropping it gives $r = 3$. A regression with an unknown error variance has that variance in both models, so it cancels in $r$.

**Deviance.** In generalised linear models the same idea appears as the **deviance**, $D = 2(\ell_{\text{sat}} - \ell)$, where the saturated model has one parameter per observation and fits the data exactly. The difference in deviance between two nested models is $D_0 - D_1 = 2(\ell_1 - \ell_0) = \Lambda$, so an "analysis of deviance" table is a sequence of likelihood ratio tests. For Poisson and binomial data the deviance takes the form $G = 2\sum O \ln(O/E)$, the **G-test**, which is the likelihood ratio cousin of Pearson's chi-squared test $\sum (O-E)^2/E$.

Back to the coin. Under $H_0: p = 0.5$ there are no free parameters, so $\ell_0 = 62 \ln 0.5 + 38 \ln 0.5$. Under the full model, $\hat p = 0.62$ and $\ell_1 = 62 \ln 0.62 + 38 \ln 0.38$. Then
$$\Lambda = 2\Big(62 \ln \tfrac{0.62}{0.5} + 38 \ln \tfrac{0.38}{0.5}\Big) = 2(13.336 - 10.428) = 5.817.$$
With $r = 1$, the p-value is $P(\chi^2_1 > 5.817) \approx 0.016$. We reject $p = 0.5$ at the 5% level. The likelihood ratio itself is $e^{5.817/2} \approx 18.3$.

Compare this with the familiar score test, $z^2 = (\hat p - 0.5)^2 / (0.25/100) = 5.76$. The two statistics are close, because both measure the same distance, one through the height of the log-likelihood and one through its slope at $p_0$. This is the "trinity" of large-sample tests: the **likelihood ratio**, **Wald** and **score** (Lagrange multiplier) tests all have the same $\chi^2_r$ limit under $H_0$, and differ in finite samples. The likelihood ratio test is usually the most reliable of the three, and unlike the Wald test it gives the same answer whatever parameterisation you use.

**Likelihood intervals.** Inverting the test gives a confidence interval: the set of $p_0$ that the likelihood ratio test would not reject at 5% is $\{p : \ell(p) \ge \ell(\hat p) - 1.92\}$, because $3.841/2 = 1.92$. For the coin this is about $(0.523, 0.711)$, slightly asymmetric about $0.62$, unlike the Wald interval $0.62 \pm 1.96\sqrt{0.62 \times 0.38/100} = (0.525, 0.715)$.

::: viz plot x=0.3:0.95 y=-8:1 | The log-likelihood ratio $\ell(p) - \ell(\hat p)$ for h heads in m tosses, against p. It is zero at $\hat p = h/m$. The flat line is at $-1.92$: values of p where the curve is above it form the 95% likelihood interval, and values below it are rejected by the likelihood ratio test. Start at h = 62, m = 100 and check that p = 0.5 is rejected. Then double both h and m and watch the curve narrow: the same proportion with more data gives stronger evidence.
y = h*ln(x/(h/m)) + (m - h)*ln((1 - x)/(1 - h/m))
cut = -1.92
param h = 62 [5, 190]
param m = 100 [20, 200]
:::

# Wilks' theorem: why the statistic is chi-squared
This is the hardest idea in the lesson, so here it is three ways: exactly in a case where no approximation is needed, by a Taylor expansion that shows the general mechanism, and by simulation.

**First way: the normal mean, where it is exact.** Let $y_1, \dots, y_n$ be independent $N(\mu, \sigma^2)$ with $\sigma$ known, and test $H_0: \mu = \mu_0$. The log-likelihood is
$$\ell(\mu) = -\frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \mu)^2 + \text{const}.$$
Using $\sum (y_i - \mu)^2 = \sum (y_i - \bar y)^2 + n(\bar y - \mu)^2$, the maximum is at $\hat\mu = \bar y$ and
$$\Lambda = 2\big(\ell(\bar y) - \ell(\mu_0)\big) = \frac{n(\bar y - \mu_0)^2}{\sigma^2} = Z^2, \qquad Z = \frac{\bar y - \mu_0}{\sigma/\sqrt n}.$$
Under $H_0$, $Z \sim N(0,1)$ exactly, so $\Lambda = Z^2 \sim \chi^2_1$ exactly, for every $n$. The 5% critical value $3.841$ is just $1.96^2$: rejecting when $\Lambda > 3.841$ is rejecting when $|Z| > 1.96$.

::: viz distribution dist=normal mu=0 sigma=1 a=-1.96 b=1.96 | The standard normal Z. When $\Lambda = Z^2$, the event $\Lambda > 3.841$ is the event $|Z| > 1.96$, so the unshaded tails are the size of the test. Check that the shaded area is about 0.95. Now set a and b to $\pm 2.41$ (that is, $\pm\sqrt{5.817}$) to see the coin's p-value of about 0.016 as the two tails.
:::

**Second way: every regular model looks normal near its peak.** The general argument says that, with lots of data, every smooth log-likelihood is close to a quadratic near its maximum, so every regular problem behaves like the normal mean. Step through the derivation.

::: viz steps | Wilks' theorem for one parameter, step by step. The key move is step 2: near its peak, any smooth log-likelihood is a parabola whose curvature is the information.
**Step 1. Expand around the maximum.** Write $\ell(\theta_0)$ as a Taylor series about the MLE $\hat\theta$:
$$\ell(\theta_0) = \ell(\hat\theta) + \ell'(\hat\theta)(\theta_0 - \hat\theta) + \tfrac12 \ell''(\tilde\theta)(\theta_0 - \hat\theta)^2,$$
for some $\tilde\theta$ between $\theta_0$ and $\hat\theta$.
--- step
**Step 2. The slope at the maximum is zero.** Since $\hat\theta$ maximises $\ell$ in the interior, $\ell'(\hat\theta) = 0$. Rearranging,
$$\Lambda = 2\big(\ell(\hat\theta) - \ell(\theta_0)\big) = -\ell''(\tilde\theta)\,(\hat\theta - \theta_0)^2.$$
--- step
**Step 3. The curvature is the information.** $-\ell''(\theta) = -\sum_i \frac{\partial^2}{\partial\theta^2} \ln f(y_i;\theta)$ is a sum of $n$ independent terms, so by the law of large numbers $-\ell''(\tilde\theta)/n \to I(\theta_0)$, the Fisher information per observation (using $\tilde\theta \to \theta_0$ under $H_0$).
--- step
**Step 4. The MLE is asymptotically normal.** Standard theory gives $\sqrt{n}\,(\hat\theta - \theta_0) \xrightarrow{d} N\big(0, 1/I(\theta_0)\big)$, so $Z = \sqrt{n I(\theta_0)}\,(\hat\theta - \theta_0) \xrightarrow{d} N(0,1)$.
--- step
**Step 5. Put it together.**
$$\Lambda = \frac{-\ell''(\tilde\theta)}{n I(\theta_0)} \cdot n I(\theta_0)(\hat\theta - \theta_0)^2 \approx 1 \cdot Z^2 \xrightarrow{d} \chi^2_1.$$
--- step
**Step 6. More parameters.** With $r$ constrained parameters the same expansion gives a quadratic form $(\hat\theta - \theta_0)^\top \mathcal I (\hat\theta - \theta_0)$ in an approximately normal vector, which is a sum of $r$ squared independent standard normals after rotating and rescaling: $\chi^2_r$. Free nuisance parameters, re-estimated in both models, do not add degrees of freedom.
:::

Read the steps again and notice which assumptions were used. Step 2 needed the maximum to be in the **interior**, so that the slope is zero. Step 3 needed **many independent observations**, so that the curvature settles down. Step 4 needed the regularity conditions that make the MLE normal. Each failure in the next section breaks one of these steps.

**Third way: simulate it.** If you doubt an approximation, simulate the statistic under the null and look. This code tosses a fair coin 100 times, 20,000 times over, and computes $\Lambda$ for each.

```python
import numpy as np
from scipy import stats
from scipy.special import xlogy

rng = np.random.default_rng(1)
reps, n, p0 = 20000, 100, 0.5
heads = rng.binomial(n, p0, reps)        # data generated under H0
p_hat = heads / n

def loglik(h, n, p):
    return xlogy(h, p) + xlogy(n - h, 1 - p)

lam = 2 * (loglik(heads, n, p_hat) - loglik(heads, n, p0))
print("mean of statistic:", lam.mean().round(3))                  # chi-squared(1) has mean 1
print("P(statistic > 3.841):", (lam > stats.chi2.ppf(0.95, 1)).mean())
```

Running it prints a mean of 0.994 (a $\chi^2_1$ variable has mean 1) and a rejection rate of 0.056, close to the nominal 0.05. `xlogy` computes $x \ln y$ and returns 0 when $x = 0$, which avoids `nan` when a simulated sample has no heads or no tails. The small excess over 5% comes from the discreteness of the binomial: with only 100 tosses, $\Lambda$ can take only about a hundred distinct values. If you repeat the simulation with $n = 10$ tosses, the rejection rate rises to about 0.11, double the nominal level. Wilks' theorem is a large-sample result, and "large" depends on the problem.

Pause and predict: in a regression, you test whether three extra predictors are all zero. What distribution should $2(\ell_1 - \ell_0)$ follow under the null, and what is its mean?

($\chi^2_3$, with mean 3.)

# When the chi-squared approximation fails
Wilks' theorem has conditions, and real problems break them more often than textbooks admit. Know these four failures by name.

**1. The null value is on the boundary of the parameter space.** Variances, dispersion parameters and mixing proportions cannot be negative. Testing "the variance of a random effect is zero" or "the negative binomial dispersion is zero (so the data are Poisson)" puts the null value at the edge. Step 2 of the derivation fails: when the unconstrained estimate would be negative, the MLE sits at zero and the slope there is not zero. In the simplest one-parameter case, the MLE is at the boundary about half of the time under $H_0$, giving $\Lambda = 0$, and the other half of the time it behaves as usual. The null distribution is then the **50:50 mixture** $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$, where $\chi^2_0$ is a point mass at zero (Self and Liang, 1987). The practical fix is to **halve** the naive $\chi^2_1$ p-value. Using the naive p-value is conservative: it rejects too rarely and loses power.

**2. Small or discrete samples.** The approximation needs the log-likelihood to be nearly quadratic. With few observations, rare events or sparse contingency tables it is not, and the test's true size can be well away from $\alpha$ (as the $n = 10$ coin showed). Remedies: exact tests (for example Fisher's exact test), a parametric bootstrap of $\Lambda$ (simulate from the fitted null model, refit both models each time, and use the simulated distribution), or a Bartlett correction that rescales $\Lambda$.

**3. The models are not nested.** Wilks' theorem compares a model with a special case of itself. A log-normal model and a gamma model for the same positive data are not nested: neither is obtained by fixing parameters of the other. $2(\ell_1 - \ell_0)$ can then be negative, and it has no $\chi^2$ reference distribution. Use AIC or BIC, cross-validation, the Vuong test, or a parametric bootstrap instead.

**4. Parameters that vanish under the null.** Testing a two-component mixture against one component: under the null, the second component's mean is not defined (it has no effect when its weight is zero). Such parameters are **unidentified** under $H_0$, the Fisher information is singular, and $\Lambda$ does not follow $\chi^2$ with any obvious degrees of freedom. Choosing the number of clusters or mixture components is therefore usually done with BIC or a bootstrap, not with a naive likelihood ratio test.

Here is the boundary problem checked by simulation: counts that really are Poisson, compared under a Poisson model and a negative binomial model.

```python
import numpy as np
import statsmodels.api as sm
import warnings; warnings.filterwarnings("ignore")
rng = np.random.default_rng(3)
stats_ = []
for r in range(2000):
    y = rng.poisson(8.0, 200)                # truth is Poisson: alpha = 0, on the boundary
    X = np.ones((200, 1))
    lp = sm.Poisson(y, X).fit(disp=0).llf
    lnb = sm.NegativeBinomial(y, X).fit(disp=0).llf
    stats_.append(max(0.0, 2 * (lnb - lp)))
stats_ = np.array(stats_)
print("share essentially zero:", np.mean(stats_ < 1e-3).round(3))
print("P(stat > 3.841):", np.mean(stats_ > 3.841).round(3), " P(stat > 2.706):", np.mean(stats_ > 2.706).round(3))
```

It reports that about 53% of the statistics are essentially zero, close to the half predicted by the mixture. Only about 1.8% exceed 3.841, so the naive $\chi^2_1$ test at "5%" really has size under 2%. The mixture theory says the cut-off for a true 5% test is the upper 10% point of $\chi^2_1$, which is 2.706, and the simulation rejects at about 3.8% with that cut-off, so even the mixture is a little generous at $n = 200$. When the answer matters, simulate.

Pause and predict: a colleague tests "is there a random effect of batch?" with a naive $\chi^2_1$ likelihood ratio test and gets $p = 0.08$. Should they report $p = 0.08$, a smaller p-value, or a larger one?

(Smaller: the boundary correction halves it to about 0.04.)

# The overfitting problem: why the maximised likelihood is optimistic
Now return to the prediction from the start. Adding a useless predictor to a regression **never decreases** the maximised log-likelihood. The reason is algebraic, not statistical: the richer model can always reproduce the simpler model by setting the new coefficient to zero, so its maximum is over a larger set and must be at least as high. In practice it is almost always strictly higher, because the estimated coefficient of pure noise is not exactly zero, and fitting it soaks up a little of the random variation in this particular sample.

That is the core problem of model selection. The maximised log-likelihood $\ell(\hat\theta)$ measures how well the model fits **the data used to fit it**. What we usually want is how well it will fit **new data from the same process**. The first is a biased estimate of the second, because the parameters were tuned to this sample, including its noise.

Make this precise. Let $g$ be the true distribution of the data and $f(\cdot\,;\theta)$ a model. The Kullback–Leibler divergence
$$\mathrm{KL}(g \,\|\, f_\theta) = \mathbb E_g[\ln g(Y)] - \mathbb E_g[\ln f(Y;\theta)]$$
measures how much information is lost by using $f_\theta$ in place of $g$. The first term does not depend on the model, so ranking models by KL divergence is the same as ranking them by the **expected log-likelihood of new data**, $\mathbb E_g[\ln f(Y;\theta)]$, larger being better. With $n$ new observations, the quantity to estimate is
$$\text{target} = \mathbb E_{\text{new}}\big[\ell_{\text{new}}(\hat\theta)\big],$$
the log-likelihood that the fitted model will achieve on a fresh sample of the same size.

**Akaike's result.** If the model family contains the truth (or is close to it) and the regularity conditions hold, then to first order
$$\mathbb E\big[\ell(\hat\theta)\big] - \mathbb E\big[\ell_{\text{new}}(\hat\theta)\big] \approx k,$$
where $k$ is the number of estimated parameters. The in-sample log-likelihood is optimistic by about one unit per parameter.

The idea of the derivation uses the same quadratic approximation as Wilks' theorem. Let $\theta^*$ be the best parameter value (the one minimising KL divergence). Split the optimism into two halves.

- **In-sample gain.** $\ell(\hat\theta) - \ell(\theta^*)$ is half a likelihood ratio statistic for testing $\theta = \theta^*$ with all $k$ parameters free, so by Wilks it is about $\tfrac12\chi^2_k$, with expectation $k/2$. Fitting moves the parameters towards this sample's noise and gains about $k/2$.
- **Out-of-sample loss.** On new data, $\theta^*$ is the best value, and $\hat\theta$ is a random distance from it. Expanding the new-data log-likelihood around $\theta^*$, the loss from using $\hat\theta$ is $\tfrac12 n(\hat\theta - \theta^*)^\top I (\hat\theta - \theta^*)$, which again has expectation about $k/2$.

Adding the two halves gives a total optimism of about $k$. So an approximately unbiased estimate of the target is $\ell(\hat\theta) - k$.

A second way to see the same thing: each parameter "spends" some of the data's randomness. A model with as many parameters as observations fits the sample perfectly and predicts badly; the penalty $k$ is the price of the information used up by estimation.

Pause and predict: two nested models differ by one parameter. The richer one has a maximised log-likelihood 0.7 higher. Is it expected to predict new data better or worse?

(Worse: the gain of 0.7 is less than the expected optimism of 1 for the extra parameter.)

# The Akaike information criterion
Multiplying the estimate $\ell(\hat\theta) - k$ by $-2$, for historical compatibility with deviance, gives
$$\boxed{\mathrm{AIC} = -2\ell(\hat\theta) + 2k.}$$
Smaller is better. The first term rewards fit, the second penalises complexity, and the factor of 2 per parameter comes directly from the optimism calculation.

**Counting $k$.** Count every estimated parameter, including variance and dispersion parameters. A normal linear regression with an intercept, two slopes and an unknown error variance has $k = 4$. A negative binomial model has its dispersion counted. Software is not consistent about this: `statsmodels` OLS counts only the regression coefficients in `.aic` (it leaves out $\sigma^2$), whereas R's `AIC()` on an `lm` fit includes it. Within one piece of software the difference is a constant and does not change rankings, but never mix AIC values computed by different tools.

**Only differences matter.** AIC values contain arbitrary constants (they depend on whether constants such as $\binom{n}{x}$ were dropped), so a single AIC is meaningless. Compare models fitted **to exactly the same data**, with the same response (not $y$ for one and $\ln y$ for another without a Jacobian adjustment), and look at
$$\Delta_i = \mathrm{AIC}_i - \mathrm{AIC}_{\min}.$$
Burnham and Anderson's rough guide: $\Delta_i$ from 0 to 2 means substantial support, 4 to 7 considerably less, and above 10 essentially none.

**Akaike weights.** Since $\exp(-\Delta_i/2)$ is proportional to an estimate of the relative expected predictive likelihood, the normalised values
$$w_i = \frac{\exp(-\Delta_i/2)}{\sum_j \exp(-\Delta_j/2)}$$
can be read as the weight of evidence that model $i$ is the best predictor in the set. Two models with $\Delta = 0$ and $\Delta = 2$ have weights $1/(1 + e^{-1}) \approx 0.73$ and $0.27$. Weights are useful for **model averaging**: rather than betting everything on the winner, average predictions weighted by $w_i$.

**AICc for small samples.** Akaike's approximation is asymptotic. When $n$ is not large relative to $k$, AIC under-penalises and picks models that are too complex. For normal linear models Hurvich and Tsai derived the corrected criterion
$$\mathrm{AICc} = \mathrm{AIC} + \frac{2k(k+1)}{n - k - 1},$$
which converges to AIC as $n \to \infty$. A common rule is to use AICc whenever $n/k < 40$; since AICc and AIC agree for large $n$, there is little cost in using AICc by default.

What AIC does **not** do: it does not test anything, it gives no p-value, and a smallest AIC does not mean the model is "true" or even good. If every model in the set is poor, AIC picks the least poor. Always check the chosen model's fit (residuals, posterior predictive checks, calibration) as well.

# The Bayesian information criterion
BIC comes from a different question. A Bayesian comparing models $M_1$ and $M_2$ wants the **posterior odds**
$$\frac{P(M_1 \mid y)}{P(M_2 \mid y)} = \frac{P(M_1)}{P(M_2)} \times \underbrace{\frac{p(y \mid M_1)}{p(y \mid M_2)}}_{\text{Bayes factor}},$$
where the **marginal likelihood** or evidence $p(y \mid M) = \int p(y \mid \theta, M)\,\pi(\theta \mid M)\,d\theta$ averages the likelihood over the prior. Unlike the maximised likelihood, the evidence automatically penalises complexity: a model with many parameters spreads its prior over a large space, and most of that space fits the data badly, so the average is low. This automatic penalty is often called **Occam's razor**.

**Schwarz's approximation.** Apply Laplace's method to the integral. Near the MLE the integrand is approximately $L(\hat\theta)\,\pi(\hat\theta)\exp\{-\tfrac12(\theta - \hat\theta)^\top H (\theta - \hat\theta)\}$, where $H = -\nabla^2 \ell(\hat\theta)$ is the observed information. A Gaussian integral in $k$ dimensions gives
$$\ln p(y \mid M) \approx \ell(\hat\theta) + \ln \pi(\hat\theta) + \frac{k}{2}\ln(2\pi) - \frac12 \ln |H|.$$
With $n$ independent observations, $H \approx n I_1$, so $\ln|H| = k \ln n + \ln |I_1|$. Keep only the terms that grow with $n$:
$$\ln p(y \mid M) = \ell(\hat\theta) - \frac{k}{2}\ln n + O(1).$$
Multiplying by $-2$ gives
$$\boxed{\mathrm{BIC} = -2\ell(\hat\theta) + k \ln n.}$$
Smaller is better, and $\exp(-\Delta\mathrm{BIC}/2)$ approximates the Bayes factor between two models. The dropped $O(1)$ terms involve the prior, which is why BIC is called a crude approximation: it corresponds roughly to a "unit information" prior worth one observation.

**Interpreting differences.** Kass and Raftery (1995) give a scale for $2\ln(\text{Bayes factor})$, which is approximately the BIC difference: 0 to 2 is not worth more than a bare mention, 2 to 6 positive, 6 to 10 strong, and above 10 very strong.

**Consistency.** The penalty per parameter is $\ln n$, which grows without limit. As a result, if one of the candidate models is the true model and the set is fixed, BIC selects it with probability tending to 1 as $n \to \infty$. AIC does not: its fixed penalty of 2 means it keeps a positive probability (about 16% for each spare parameter, as the next section shows) of choosing a model that is too big, however much data you have. This is the price AIC pays for its own optimality property, which is predictive: when the truth is not in the set, or is very complex, AIC tends to choose models that predict well.

**What $n$ means.** In BIC, $n$ is the number of independent observations. For simple random samples that is clear. In hierarchical or correlated data (cells within donors, repeated measures within patients) the effective sample size is ambiguous, and different software makes different choices. Report what you used.

# Choosing between the likelihood ratio test, AIC, BIC and cross-validation
The criteria are not rivals that one should rank once and for all. They answer different questions.

| Tool | Question it answers | Penalty per parameter | Needs nesting? | Main weakness |
|---|---|---|---|---|
| Likelihood ratio test | Is there evidence against the simpler model? | via $\chi^2_r$ critical value | yes | conditions of Wilks; tests, does not rank many models |
| AIC (AICc) | Which model will predict new data best? | 2 | no | tends to overfit when a simple true model exists |
| BIC | Which model has most posterior support, assuming one is true? | $\ln n$ | no | can underfit for prediction; $n$ ambiguous in hierarchical data |
| Cross-validation | Which model predicts held-out data best, measured directly? | none (estimated) | no | computational cost, variability, needs exchangeable data |

**The hidden test inside AIC and BIC.** For two nested models differing by one parameter, AIC prefers the richer model exactly when
$$-2\ell_1 + 2(k+1) < -2\ell_0 + 2k \iff 2(\ell_1 - \ell_0) > 2.$$
So choosing by AIC is the same as a likelihood ratio test with critical value 2, whose significance level is $P(\chi^2_1 > 2) \approx 0.157$. AIC is a lenient test. BIC prefers the richer model when $2(\ell_1 - \ell_0) > \ln n$, an implied level $P(\chi^2_1 > \ln n)$ that shrinks as $n$ grows: about 0.032 for $n = 100$ and 0.0086 for $n = 1000$. BIC becomes stricter as data accumulate, which is exactly why it is consistent. BIC's penalty exceeds AIC's once $\ln n > 2$, that is, $n > e^2 \approx 7.39$, so for any data set of 8 or more observations BIC is the stricter criterion.

::: viz plot x=0:10 y=0:60 | Penalty against the number of parameters k. The line $2k$ is AIC's penalty; $k \ln n$ is BIC's. Move n and watch: at n = 7 or below BIC's line is the lower one, from n = 8 it is the steeper one, and for n in the thousands each parameter costs BIC about 7 to 9 units of $-2\ell$ against AIC's 2.
AIC = 2*x
BIC = x*ln(n)
param n = 50 [2, 5000]
:::

**AIC and cross-validation.** Stone (1977) showed that, for regular models, AIC and leave-one-out cross-validation of the log-likelihood are asymptotically equivalent. AIC is therefore a cheap, analytic stand-in for cross-validation, valid when the model is fitted by maximum likelihood and the conditions hold. When they fail (penalised models such as the lasso, models with many parameters relative to $n$, non-likelihood losses), use cross-validation directly; it is the subject of a later lesson on model assessment.

**How to choose in practice.**

- A **specific scientific question** about whether some parameters are needed ("does the treatment effect change over time?") with nested models: use a likelihood ratio test, and check its conditions.
- **Prediction** is the goal and you have a handful of candidate models: use AIC or AICc, report $\Delta$ and weights, and consider averaging.
- You believe a **fairly simple true model** is in the set and want to identify it, or you are choosing the number of components in a mixture or clusters: BIC is the standard choice.
- Many candidates, flexible models, or a loss that is not a likelihood: cross-validation.
- In every case: compare models on the same data, report the criterion and how $k$ and $n$ were counted, and check the chosen model's fit.

A warning about **searching**. If you try hundreds of models and keep the best by AIC, the winning AIC is itself optimistic, because you have selected on noise. P-values from a likelihood ratio test after a search are invalid for the same reason. Fix the candidate set in advance where you can, and validate on held-out data.

# Doing it in Python
Everything above takes a few lines with `statsmodels`, which exposes the maximised log-likelihood of a fitted model as `.llf` and offers `.aic` and `.bic`. The following code simulates data from a quadratic curve and compares polynomials of degree 1 to 5. It computes AIC and BIC by hand, counting the error variance as a parameter, so that you can see exactly what goes into them.

```python
import numpy as np
import statsmodels.api as sm
from scipy import stats

rng = np.random.default_rng(42)
n = 60
x = rng.uniform(-2, 2, n)
y = 1.0 + 0.8 * x - 0.5 * x**2 + rng.normal(0, 1.0, n)   # true curve is quadratic

rows = []
for degree in range(1, 6):
    X = np.column_stack([x**j for j in range(degree + 1)])   # columns 1, x, ..., x^degree
    fit = sm.OLS(y, X).fit()
    k = degree + 2                                           # coefficients plus the error variance
    aic = -2 * fit.llf + 2 * k
    bic = -2 * fit.llf + k * np.log(n)
    rows.append((degree, fit.llf, aic, bic, fit.aic))
    print(f"degree {degree}: logLik {fit.llf:8.2f}  AIC {aic:7.2f}  BIC {bic:7.2f}  statsmodels aic {fit.aic:7.2f}")

# likelihood ratio test, quadratic (k=4) against linear (k=3)
lr = 2 * (rows[1][1] - rows[0][1])
print("LR statistic", round(lr, 2), "p =", stats.chi2.sf(lr, df=1))
```

The output (with this seed) is:

| Degree | $\ell$ | AIC | BIC |
|---|---|---|---|
| 1 | −78.86 | 163.72 | 170.00 |
| 2 | −67.65 | 143.30 | 151.67 |
| 3 | −65.99 | 141.98 | 152.45 |
| 4 | −65.97 | 143.95 | 156.51 |
| 5 | −65.54 | 145.08 | 159.74 |

Read it carefully, because it teaches three lessons at once. First, the log-likelihood rises with every extra term, as it must. Second, BIC chooses the true degree, 2. Third, AIC chooses degree 3: the cubic term gained 1.66 in log-likelihood, a statistic of 3.32, above AIC's critical value of 2 but below BIC's $\ln 60 \approx 4.09$. This is AIC's 16% overfitting risk happening in front of you; a different seed would often choose degree 2. Finally, `statsmodels` reports `.aic` exactly 2 less than the hand calculation, because it does not count $\sigma^2$. The linear-versus-quadratic likelihood ratio test gives $\Lambda = 22.42$ and $p \approx 2 \times 10^{-6}$: strong evidence that curvature is needed.

The second example is closer to genomics: counts in two conditions, simulated with extra-Poisson variation, as gene counts typically have.

```python
import numpy as np
import statsmodels.api as sm
from scipy import stats

rng = np.random.default_rng(7)
n = 400
group = rng.integers(0, 2, n)                       # two conditions, 0 and 1
mu = np.exp(2.0 + 0.4 * group)                      # true means about 7.4 and 11.0
alpha = 0.3                                         # NB dispersion: Var = mu + alpha * mu^2
y = rng.negative_binomial(1 / alpha, 1 / (1 + alpha * mu))
X = sm.add_constant(group.astype(float))

pois = sm.Poisson(y, X).fit(disp=0)
nb = sm.NegativeBinomial(y, X).fit(disp=0)          # estimates alpha as an extra parameter
print("Poisson logLik", round(pois.llf, 2), "AIC", round(pois.aic, 2), "BIC", round(pois.bic, 2))
print("NB      logLik", round(nb.llf, 2), "AIC", round(nb.aic, 2), "BIC", round(nb.bic, 2))
print("alpha hat", round(nb.params[-1], 3))
D = 2 * (nb.llf - pois.llf)
print("LR statistic", round(D, 1), "boundary-corrected p =", 0.5 * stats.chi2.sf(D, df=1))

# Does the condition matter?  NB with group against NB without it (1 df, not on a boundary)
nb0 = sm.NegativeBinomial(y, np.ones((n, 1))).fit(disp=0)
G = 2 * (nb.llf - nb0.llf)
print("group LR", round(G, 2), "p =", stats.chi2.sf(G, df=1))
```

It reports a Poisson log-likelihood of −1561.31 against −1239.35 for the negative binomial, an estimated dispersion of 0.348 (the truth was 0.3), and a likelihood ratio statistic of 643.9. The overdispersion is overwhelming by every criterion: AIC falls from 3126.6 to 2484.7. Notice the two different tests. Poisson against negative binomial is a **boundary** test, so its p-value is halved. The group effect within the negative binomial model is an ordinary interior test with one degree of freedom, giving $\Lambda = 27.5$ and $p \approx 1.6 \times 10^{-7}$. Had we tested the group effect inside the Poisson model, the ignored overdispersion would have made the test far too eager.

The pattern for any pair of nested `statsmodels` fits is the same: `2 * (full.llf - reduced.llf)`, degrees of freedom equal to the difference in the number of estimated parameters, and `scipy.stats.chi2.sf` for the p-value.

# Where you will meet this in genomics
**Differential expression.** DESeq2 models each gene's counts with a negative binomial generalised linear model. Its default Wald test examines one coefficient at a time. Its likelihood ratio test, `DESeq(dds, test = "LRT", reduced = ~ batch)`, compares the full design with a reduced design and tests **all** the removed coefficients at once, which is what you want for a factor with several levels or a time course ("is there any change over time?"). The p-value of the LRT therefore does not refer to any single fold change, a frequent misreading. edgeR offers `glmLRT` and the quasi-likelihood F-test `glmQLFTest`, which is often preferred because it accounts for uncertainty in the dispersion estimates.

**Count models in single-cell data.** Whether UMI counts need a negative binomial rather than a Poisson model is a nested comparison on a boundary (dispersion zero), exactly as in the simulation above. Analyses of public data sets have found that, for many genes measured with UMIs, overdispersion is modest once cell-to-cell differences in sequencing depth are modelled, which is one reason normalisation methods differ in which count model they assume.

**Choosing the number of components.** Gaussian mixture models, including those used to separate cell populations or to model bimodal gene expression, are compared by BIC (for example `sklearn.mixture.GaussianMixture.bic`), because the likelihood ratio test for the number of components is not chi-squared (failure 4 above).

**Phylogenetics and population genetics.** Model choice for substitution models is routinely done by AIC, AICc or BIC, and nested comparisons such as "is the molecular clock rejected?" use the likelihood ratio test.

# How this is assessed, and a method for each question type
University exam questions and data science project briefs on this topic come in a small number of types. Here is a method for each.

**"Carry out a likelihood ratio test."** (1) State the two models and why they are nested. (2) Write the log-likelihood and find both maximised values, dropping constants that cancel. (3) Compute $\Lambda = 2(\ell_1 - \ell_0)$. (4) State $r$, the difference in free parameters, and the reference distribution $\chi^2_r$. (5) Compare with the critical value or give the p-value. (6) Conclude in context, and mention any condition of Wilks' theorem that is doubtful.

**"Derive the LRT and show its distribution."** Use the normal-mean argument for exact cases, and the quadratic expansion for the general case, naming the steps (zero slope at the MLE, curvature tends to information, asymptotic normality of the MLE).

**"Compare these models using AIC and BIC."** Tabulate $\ell$, $k$, AIC and BIC; compute $\Delta$ for each; state which model each criterion prefers; explain any disagreement by the different penalties (2 against $\ln n$) and different goals (prediction against identifying the true model). If asked, compute Akaike weights.

**"Explain or criticise a model selection."** Check: same data and response for every model; $k$ counted consistently; nested before using a likelihood ratio test; boundary or unidentified parameters; multiple comparisons after a search; whether the chosen model's fit was checked at all.

**Project reports.** Markers reward a justified choice of criterion that matches the purpose, a table of the comparisons, transparent counting of parameters and observations, and a sentence on what the comparison does not show (that the best model is good enough, or causal).

# Worked examples
::: example d1 | A likelihood ratio test for a coin
A coin lands heads 62 times in 100 tosses. Use a likelihood ratio test at the 5% level to test $H_0: p = 0.5$ against $H_1: p \ne 0.5$.
--- solution
Log-likelihood, dropping the binomial coefficient: $\ell(p) = 62\ln p + 38 \ln(1-p)$.

Under $H_1$ the MLE is $\hat p = 62/100 = 0.62$.

$$\Lambda = 2\big(\ell(0.62) - \ell(0.5)\big) = 2\Big(62 \ln\frac{0.62}{0.5} + 38 \ln\frac{0.38}{0.5}\Big) = 2(13.336 - 10.428) = 5.817.$$

The null fixes one parameter, so $r = 1$ and under $H_0$, $\Lambda \approx \chi^2_1$. The 5% critical value is 3.841, and $5.817 > 3.841$. The p-value is $P(\chi^2_1 > 5.817) \approx 0.016$.

**Conclusion:** there is evidence at the 5% level that the coin is biased towards heads. With 100 independent tosses and $p_0$ well inside $(0, 1)$, the chi-squared approximation is reasonable.
:::

::: example d2 | Are two Poisson rates equal?
A lab records 45 events in 10 hours under condition A and 70 events in 10 hours under condition B. Assuming Poisson counts, test whether the rates are equal.
--- solution
Full model: separate rates, $\hat\lambda_A = 4.5$ and $\hat\lambda_B = 7.0$ per hour (two free parameters). Null model: a common rate, $\hat\lambda = 115/20 = 5.75$ per hour (one free parameter). So $r = 1$.

For a Poisson count $y$ with mean $\lambda t$, $\ell = y \ln(\lambda t) - \lambda t$ up to a constant. The expected counts under the null are $E_A = E_B = 57.5$, and the total fitted count is the same (115) under both models, so the $-\lambda t$ terms cancel and
$$\Lambda = 2\Big(45 \ln\frac{45}{57.5} + 70 \ln \frac{70}{57.5}\Big) = 2(-11.031 + 13.770) = 5.478.$$
This is the G-statistic $2\sum O\ln(O/E)$.

$P(\chi^2_1 > 5.478) \approx 0.019 < 0.05$, so we reject equal rates at the 5% level.

**Caveat in context:** this assumes Poisson variation. If events cluster (for example, several happen together), the counts are overdispersed, the true variance is larger than assumed, and the p-value is too small. A negative binomial or quasi-Poisson model would be the check.
:::

::: example d2 | AIC, BIC and a likelihood ratio test that disagree
Four nested regression models are fitted to the same $n = 50$ observations. Their numbers of parameters $k$ (counting the error variance) and maximised log-likelihoods are: $k = 2$, $\ell = -92.4$; $k = 3$, $\ell = -80.1$; $k = 4$, $\ell = -78.6$; $k = 5$, $\ell = -78.1$. Find the model chosen by AIC, by AICc and by BIC, the Akaike weights, and the result of a likelihood ratio test of $k = 3$ against $k = 4$.
--- solution
$\ln 50 = 3.912$.

| $k$ | $\ell$ | AIC | AICc | BIC |
|---|---|---|---|---|
| 2 | −92.4 | 188.8 | 189.06 | 192.62 |
| 3 | −80.1 | 166.2 | 166.72 | **171.94** |
| 4 | −78.6 | **165.2** | **166.09** | 172.85 |
| 5 | −78.1 | 166.2 | 167.56 | 175.76 |

For example, for $k = 4$: AIC $= 157.2 + 8 = 165.2$; AICc $= 165.2 + \frac{2 \cdot 4 \cdot 5}{45} = 166.09$; BIC $= 157.2 + 4 \times 3.912 = 172.85$.

AIC and AICc choose $k = 4$; BIC chooses $k = 3$.

AIC differences: $23.6, 1.0, 0, 1.0$. Weights: $e^{-\Delta/2}$ gives $0.0000, 0.607, 1, 0.607$, total $2.213$, so $w \approx (0.000, 0.274, 0.452, 0.274)$. No model dominates: the three richer models share the weight.

LRT of $k = 3$ against $k = 4$: $\Lambda = 2(-78.6 + 80.1) = 3.0$, $r = 1$, $p = P(\chi^2_1 > 3) \approx 0.083$. Not significant at 5%.

**Why they disagree:** the extra parameter adds 3.0 to $2\ell$. That beats AIC's penalty of 2, but not BIC's $\ln 50 = 3.91$, nor the 5% critical value 3.84. AIC is the most lenient of the three because it aims at prediction; BIC and the 5% test demand stronger evidence before adding a parameter.
:::

::: example d3 | Poisson or negative binomial for a gene's counts?
For one gene across 300 cells, a Poisson model gives $\ell_P = -612.40$, and a negative binomial model (one extra dispersion parameter) gives $\ell_{NB} = -610.95$. Test whether the negative binomial is needed, handling the boundary correctly, and compare with AIC.
--- solution
The Poisson is the negative binomial with dispersion $\alpha = 0$, so the models are nested with $r = 1$. But $\alpha \ge 0$, so $H_0: \alpha = 0$ is on the **boundary** of the parameter space and Wilks' theorem does not apply as usual.

$\Lambda = 2(-610.95 + 612.40) = 2.90$.

Naive $\chi^2_1$ p-value: $P(\chi^2_1 > 2.90) \approx 0.089$.

Under $H_0$ the statistic follows the mixture $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$, so the correct p-value is half the naive one: $p \approx 0.044$. At the 5% level there is (just) evidence of overdispersion; the naive test would have missed it.

AIC: Poisson $= 1224.80 + 2 = 1226.80$ with $k = 1$ (a mean only); negative binomial $= 1221.90 + 4 = 1225.90$ with $k = 2$. The negative binomial has the lower AIC, by 0.9: a weak preference, consistent with the borderline test.

**In context:** with a single gene, this is weak evidence. Methods such as DESeq2 and sctransform do not decide gene by gene in isolation; they share information across genes to estimate dispersions, because per-gene tests of this kind are noisy.
:::

::: stretch | The significance level hidden inside AIC and BIC
(a) Let $y_1, \dots, y_n$ be independent $N(\mu, \sigma^2)$ with $\sigma^2$ known. Show that the likelihood ratio statistic for $H_0: \mu = \mu_0$ is exactly $\chi^2_1$ under $H_0$ for every $n$.

(b) Two nested models differ by one parameter, and the conditions of Wilks' theorem hold. Show that selecting between them by AIC is equivalent to a likelihood ratio test, and find its significance level.

(c) Do the same for BIC with $n$ observations. Find the level for $n = 100$ and $n = 1000$, and its limit as $n \to \infty$. Use your answer to explain why BIC is consistent and AIC is not.

(d) For which sample sizes is BIC more lenient than AIC?
--- solution
(a) $\ell(\mu) = -\frac{1}{2\sigma^2}\sum(y_i - \mu)^2 + c$. Since $\sum (y_i - \mu)^2 = \sum(y_i - \bar y)^2 + n(\bar y - \mu)^2$, the MLE is $\bar y$ and $\Lambda = 2(\ell(\bar y) - \ell(\mu_0)) = n(\bar y - \mu_0)^2/\sigma^2$. Under $H_0$, $\bar y \sim N(\mu_0, \sigma^2/n)$, so $Z = \sqrt n(\bar y - \mu_0)/\sigma \sim N(0, 1)$ exactly and $\Lambda = Z^2 \sim \chi^2_1$ exactly.

(b) With $\ell_0$, $k$ and $\ell_1$, $k + 1$: AIC prefers the larger model iff $-2\ell_1 + 2k + 2 < -2\ell_0 + 2k$, iff $\Lambda = 2(\ell_1 - \ell_0) > 2$. This is a test with critical value 2. Under $H_0$, $\Lambda \approx \chi^2_1$, so its level is $P(\chi^2_1 > 2) = P(|Z| > \sqrt 2) \approx 0.157$.

(c) BIC prefers the larger model iff $\Lambda > \ln n$. Level $P(\chi^2_1 > \ln n)$: for $n = 100$, $\ln n = 4.605$ and the level is about $0.032$; for $n = 1000$, $\ln n = 6.908$ and the level is about $0.0086$. As $n \to \infty$, $\ln n \to \infty$ and the level tends to 0. So when the smaller model is true, BIC's probability of wrongly choosing the larger one tends to 0. When the larger model is true, $\Lambda$ grows in proportion to $n$ (the log-likelihood gain per observation is a fixed positive KL divergence), faster than $\ln n$, so BIC's probability of choosing it tends to 1. Both errors vanish: BIC is consistent. AIC's level stays at about 0.157 for ever, so it keeps a fixed chance of choosing an unnecessary parameter: it is not consistent.

(d) BIC's penalty is below AIC's when $\ln n < 2$, i.e. $n < e^2 \approx 7.39$. So BIC is more lenient only for $n \le 7$; from $n = 8$ it is stricter.
:::

# Common mistakes
- **Comparing AIC or BIC across different data.** Dropping rows with missing values in one model but not another, or comparing a model of $y$ with a model of $\ln y$, makes the comparison meaningless.
- **Using a likelihood ratio test on non-nested models.** The statistic can be negative and has no $\chi^2$ distribution.
- **Wrong degrees of freedom.** Counting symbols rather than free parameters, or forgetting that a factor with $L$ levels contributes $L - 1$ coefficients.
- **Ignoring the boundary.** Testing a variance component, dispersion or mixture weight against zero with a naive $\chi^2_1$ gives conservative p-values; halve them (one parameter) or simulate.
- **Treating a lower AIC as proof.** AIC differences of 1 or 2 are weak; the smallest AIC in a poor set is still poor.
- **Mixing software.** Different tools count parameters and constants differently; compute every criterion in the same way.
- **Reading a DESeq2 LRT p-value as the p-value of one fold change.** It tests all removed terms together.
- **Selecting on noise.** Searching hundreds of models then reporting the winner's p-value or AIC as if it had been chosen in advance.

# Exam technique
- Always write the log-likelihood first and drop constants that cancel; it makes $\Lambda$ quick and safe.
- Show $\Lambda = 2(\ell_1 - \ell_0)$ with its sign; if you get a negative value for nested models, the "full" fit has not converged or you have the models the wrong way round.
- State $r$ and the reference distribution explicitly, then the critical value (3.841, 5.991, 7.815 for 1, 2, 3 degrees of freedom at 5%).
- For AIC and BIC, tabulate and give $\Delta$ values; explain disagreement using "2 versus $\ln n$" in one sentence.
- Finish every test with a sentence in context, and mention one assumption that could fail.

# Board notes
- This topic belongs to the University Data Science track's statistics foundations unit. It is not on A-level or TMUA specifications, although A-level Further Statistics chi-squared tests are related (Pearson's statistic is the score-test cousin of the G-test).
- University inference courses (for example MIT 18.05 and Carnegie Mellon 36-705) state Wilks' theorem and derive it by Taylor expansion as here; more advanced courses prove asymptotic normality of the MLE in full.
- Statistical learning courses (ISL, ESL) present AIC, BIC, $C_p$ and adjusted $R^2$ alongside cross-validation; for least squares with known $\sigma^2$, Mallows' $C_p$ and AIC are equivalent.
- Notation varies: some texts define AIC divided by $n$, or use $\lambda = L_0/L_1$ and the statistic $-2\ln\lambda$. Check the convention before comparing numbers.

# Connections
- Maximum likelihood estimation and Fisher information: the likelihood ratio test is built from them, and the Wald test uses the information directly.
- Hypothesis testing and p-values: the LRT is a general way to construct tests; the Neyman–Pearson lemma explains why likelihood ratios are optimal.
- Bayesian inference basics: BIC approximates the log marginal likelihood; Bayes factors are the exact version.
- Information theory: AIC estimates expected KL divergence from the truth.
- Resampling: the parametric bootstrap repairs the LRT when Wilks' conditions fail.
- Multiple testing: genome-wide likelihood ratio tests need false discovery rate control.
- Generalised linear models and single-cell normalisation: deviance, Poisson against negative binomial, and DESeq2's LRT.
- Cross-validation and model assessment: the direct, computational alternative to AIC.

# Summary
- The likelihood ratio measures the relative support data give two hypotheses; the Neyman–Pearson lemma makes it the most powerful test for simple hypotheses.
- For nested models, $\Lambda = 2(\ell_1 - \ell_0) \ge 0$, and by Wilks' theorem $\Lambda \approx \chi^2_r$ under $H_0$, with $r$ the difference in free parameters.
- Wilks follows from the quadratic shape of the log-likelihood near its peak; it is exact for a normal mean with known variance.
- It fails on boundaries (use $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$, i.e. halve the p-value), in small or discrete samples, for non-nested models, and when parameters are unidentified under $H_0$. Simulate when in doubt.
- The maximised log-likelihood is optimistic by about $k$; $\mathrm{AIC} = -2\ell + 2k$ corrects it to estimate predictive performance. Use AICc when $n/k < 40$.
- $\mathrm{BIC} = -2\ell + k\ln n$ approximates $-2\ln p(y \mid M)$; it is consistent and stricter than AIC for $n \ge 8$.
- AIC is a likelihood ratio test at level about 0.157 for one parameter; BIC's level $P(\chi^2_1 > \ln n)$ falls to zero.
- Choose by purpose: LRT for a specific nested question, AIC for prediction, BIC for identifying a simple true model or choosing a number of components, cross-validation when assumptions fail.

# Sources
- MIT 18.05 Introduction to Probability and Statistics (Spring 2022), Class 10 reading and slides: maximum likelihood estimates; later classes on significance testing.
- Harvard Stat 110 (Blitzstein and Hwang, *Introduction to Probability*): chi-squared distribution as a sum of squared normals.
- L. Wasserman, Carnegie Mellon 36-705 Intermediate Statistics lecture notes, likelihood ratio tests and Wilks' theorem.
- G. James, D. Witten, T. Hastie, R. Tibshirani and J. Taylor, *An Introduction to Statistical Learning* (2nd edition, statlearning.com), Section 6.1.3: choosing the optimal model ($C_p$, AIC, BIC, adjusted $R^2$).
- K. P. Burnham and D. R. Anderson, *Model Selection and Multimodel Inference* (2002): AIC differences, Akaike weights and AICc.
- R. E. Kass and A. E. Raftery, "Bayes factors", *Journal of the American Statistical Association* (1995): the scale for $2\ln$ Bayes factor and the BIC approximation.
- S. G. Self and K.-Y. Liang, "Asymptotic properties of maximum likelihood estimators and likelihood ratio tests under nonstandard conditions", *JASA* (1987): the boundary mixture.
- M. Stone, "An asymptotic equivalence of choice of model by cross-validation and Akaike's criterion", *JRSS B* (1977).
- W. Huber and S. Holmes, *Modern Statistics for Modern Biology*, chapters on generative models and count data (Poisson and negative binomial).
- DESeq2 vignette (Bioconductor), section on the likelihood ratio test; `statsmodels` documentation for `OLS`, `Poisson` and `NegativeBinomial` results (`llf`, `aic`, `bic`).
- All numerical results in this lesson were computed in Python (NumPy, SciPy, statsmodels) on simulated data.

# Retrieval
Q: Define the generalised likelihood ratio statistic for nested models.
A: $\Lambda = 2(\ell_1 - \ell_0)$, twice the difference between the maximised log-likelihoods of the full and null models.
Q: State Wilks' theorem.
A: Under $H_0$, with nested models, an interior true value and regularity conditions, $\Lambda$ converges in distribution to $\chi^2_r$, where $r$ is the difference in the number of free parameters.
Q: What does the Neyman–Pearson lemma say?
A: For simple against simple hypotheses, the test that rejects when the likelihood ratio exceeds a constant is the most powerful test of its size.
Q: What is the null distribution of the LRT when testing one parameter on the boundary, such as a variance equal to zero?
A: The 50:50 mixture $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$, so the naive $\chi^2_1$ p-value should be halved.
Q: Write down AIC and BIC.
A: $\mathrm{AIC} = -2\ell + 2k$; $\mathrm{BIC} = -2\ell + k\ln n$.
Q: Write down AICc and say when to use it.
A: $\mathrm{AICc} = \mathrm{AIC} + 2k(k+1)/(n - k - 1)$; use it when $n/k$ is small (rule of thumb below 40).
Q: Why is the maximised log-likelihood optimistic, and by how much?
A: The parameters were fitted to this sample's noise; the in-sample log-likelihood exceeds the expected new-data log-likelihood by about $k$.
Q: What significance level is implied by choosing between models differing by one parameter using AIC?
A: $P(\chi^2_1 > 2) \approx 0.157$.
Q: Above what sample size is BIC stricter than AIC?
A: When $\ln n > 2$, that is $n > e^2 \approx 7.39$, so from $n = 8$.
Q: What does BIC approximate?
A: $-2$ times the log marginal likelihood (evidence) of the model; BIC differences approximate $-2\ln$ Bayes factors.
Q: Give the Akaike weight formula.
A: $w_i = \exp(-\Delta_i/2) / \sum_j \exp(-\Delta_j/2)$, with $\Delta_i = \mathrm{AIC}_i - \mathrm{AIC}_{\min}$.
Q: What does a DESeq2 likelihood ratio test p-value refer to?
A: All coefficients removed between the full and reduced designs, tested together, not a single fold change.

# Questions
::: q mcq d1 id=lrms-01 sec=1
A richer model always has a maximised log-likelihood at least as high as a simpler model nested inside it. What, then, is the central question of model selection?
- [ ] Which model has the highest maximised log-likelihood
- [x] Whether the richer model fits better than chance alone would allow, or will predict new data better
- [ ] Which model has the fewest parameters
- [ ] Whether the residuals of the simpler model are exactly normal
--- explanation
The highest maximised log-likelihood always belongs to the richest model, so it cannot be the criterion. Fewest parameters ignores fit entirely. Residual normality is a diagnostic, not a comparison. Every tool in the lesson asks whether the gain in fit is more than chance or overfitting would produce.
:::

::: q numeric d2 id=lrms-02 sec=2 answer=2.277 tol=0.005
A trial gives 7 successes in 10 independent attempts. Find the likelihood ratio $L(0.7)/L(0.5)$, to 3 decimal places.
--- explanation
$(0.7^7 \times 0.3^3)/0.5^{10} = (0.0823543 \times 0.027)/0.0009765625 \approx 2.277$. The binomial coefficient cancels. The data favour $p = 0.7$ by a factor of about 2.3: real but weak evidence on Royall's benchmarks.
:::

::: q mcq d2 id=lrms-03 sec=2 kind=detail
Which statement is the Neyman–Pearson lemma?
- [ ] The likelihood ratio statistic is approximately chi-squared for nested models
- [x] For a simple null against a simple alternative, rejecting when the likelihood ratio exceeds a constant gives the most powerful test of its size
- [ ] The maximised log-likelihood is optimistic by about one unit per parameter
- [ ] The likelihood ratio between two models approximates the Bayes factor
--- explanation
The first option is Wilks' theorem. The third is Akaike's result behind AIC. The fourth is roughly what BIC differences approximate. The Neyman–Pearson lemma is about optimal power for simple hypotheses, proved by the integral argument in the lesson.
:::

::: q numeric d1 id=lrms-04 sec=3 answer=8.6 tol=0.01
A null model has maximised log-likelihood $-210.4$ and a full model, nested and with two more free parameters, has $-206.1$. Compute the likelihood ratio statistic.
--- explanation
$\Lambda = 2(-206.1 - (-210.4)) = 2 \times 4.3 = 8.6$. With $r = 2$ the 5% critical value is 5.991, so $H_0$ is rejected ($p \approx 0.014$).
:::

::: q numeric d1 id=lrms-05 sec=3 kind=detail answer=3 tol=0
A regression includes a categorical predictor "site" with four levels (one used as the reference). You test whether site can be dropped using a likelihood ratio test. How many degrees of freedom does the test have?
--- explanation
**3.** A factor with $L$ levels contributes $L - 1$ coefficients beyond the reference level. Counting four would count the reference level, which is absorbed by the intercept.
:::

::: q numeric d1 id=lrms-06 sec=3 kind=detail answer=5.82 tol=0.02
In the coin example (62 heads in 100 tosses, testing $p = 0.5$), what is the likelihood ratio statistic, to 2 decimal places?
--- explanation
$\Lambda = 2(62\ln(0.62/0.5) + 38\ln(0.38/0.5)) \approx 5.82$, with $p \approx 0.016$ on $\chi^2_1$.
:::

::: q mcq d2 id=lrms-07 sec=4
In the Taylor-expansion proof of Wilks' theorem, which step uses the assumption that the true parameter is in the interior of the parameter space?
- [ ] Replacing the observed curvature by $n$ times the Fisher information
- [x] Setting the first derivative of the log-likelihood at the MLE equal to zero
- [ ] Using asymptotic normality of the MLE
- [ ] Dropping the constant terms of the log-likelihood
--- explanation
The slope at a maximum is zero only if the maximum is an interior turning point. On a boundary the MLE can sit at the edge with non-zero slope, which is exactly why boundary tests need the mixture distribution. The curvature step uses the law of large numbers; normality uses regularity; constants cancel regardless.
:::

::: q numeric d1 id=lrms-08 sec=4 kind=detail answer=3.841 tol=0.002
What is the 5% critical value of the $\chi^2_1$ distribution, to 3 decimal places?
--- explanation
**3.841**, which is $1.96^2$. For a normal mean with known variance $\Lambda = Z^2$, so $\Lambda > 3.841$ is the same as $|Z| > 1.96$.
:::

::: q mcq d2 id=lrms-09 sec=4
You simulate the likelihood ratio statistic 10,000 times under a null hypothesis that fixes two parameters, in a large, regular problem. Roughly what should the mean of the simulated statistics be?
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3.84
- [ ] 5.99
--- explanation
Under $H_0$, $\Lambda \approx \chi^2_2$, whose mean equals its degrees of freedom, 2. One is the mean for $\chi^2_1$; 3.84 and 5.99 are 5% critical values for 1 and 2 degrees of freedom, not means.
:::

::: q mcq d2 id=lrms-10 sec=5 kind=detail
A likelihood ratio test of "the variance of a random batch effect is zero" gives a naive $\chi^2_1$ p-value of 0.08. What p-value should be reported, under the standard boundary result?
- [ ] 0.16, because the test is two-sided
- [ ] 0.08, because Wilks' theorem still applies
- [x] 0.04, because the null distribution is $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$
- [ ] It cannot be computed, because the models are not nested
--- explanation
The models are nested (the variance is set to zero), but the null value is on the boundary. Half of the time the estimate sits at zero and $\Lambda = 0$, so tail probabilities are halved. Doubling confuses this with a two-sided correction; the naive value is conservative.
:::

::: q mcq d2 id=lrms-11 sec=5
Which of these comparisons can be tested with an ordinary $\chi^2$ likelihood ratio test, assuming large samples?
- [ ] A log-normal model against a gamma model for the same data
- [ ] A one-component against a two-component Gaussian mixture
- [ ] A Poisson model against a negative binomial model, with $\chi^2_1$ unadjusted
- [x] A logistic regression with three predictors against the same model without one of them
--- explanation
Dropping one coefficient from a logistic regression is a standard nested, interior comparison with $r = 1$. Log-normal and gamma are not nested. The mixture comparison has parameters unidentified under the null. Poisson against negative binomial is on a boundary, so the unadjusted $\chi^2_1$ is wrong.
:::

::: q mcq d2 id=lrms-12 sec=6
You add a column of pure random noise as a predictor in a linear regression fitted by maximum likelihood. What happens to the maximised log-likelihood?
- [ ] It decreases, because noise makes the fit worse
- [x] It stays the same or increases, and in practice almost always increases slightly
- [ ] It stays exactly the same, because the true coefficient is zero
- [ ] It could go either way with equal probability
--- explanation
The richer model can reproduce the simpler one by setting the new coefficient to zero, so its maximum is at least as high. The estimated coefficient of noise is almost never exactly zero, so it absorbs some sample noise and the maximum rises a little. This is why the maximised log-likelihood cannot be used alone to choose models.
:::

::: q numeric d1 id=lrms-13 sec=6 kind=detail answer=5 tol=0
According to Akaike's result, by approximately how much does the expected in-sample maximised log-likelihood of a regular model with 5 estimated parameters exceed its expected log-likelihood on a fresh sample of the same size?
--- explanation
About $k = 5$: half from the in-sample gain ($k/2$) and half from the out-of-sample loss ($k/2$).
:::

::: q numeric d1 id=lrms-14 sec=7 answer=249 tol=0.01
A model with 4 estimated parameters has maximised log-likelihood $-120.5$. Compute its AIC.
--- explanation
$\mathrm{AIC} = -2(-120.5) + 2 \times 4 = 241 + 8 = 249$.
:::

::: q numeric d2 id=lrms-15 sec=7 answer=0.731 tol=0.002
Two models have AIC values 310.0 and 312.0. What is the Akaike weight of the first model, to 3 decimal places?
--- explanation
$\Delta = (0, 2)$, so $w_1 = 1/(1 + e^{-1}) \approx 0.731$. The second model keeps a weight of about 0.269, which is why a difference of 2 is not decisive.
:::

::: q numeric d2 id=lrms-16 sec=7 kind=detail answer=2.667 tol=0.005
For a model with $k = 4$ parameters fitted to $n = 20$ observations, by how much does AICc exceed AIC? Give 3 decimal places.
--- explanation
$2k(k+1)/(n - k - 1) = 40/15 \approx 2.667$. With $n/k = 5$, far below 40, the correction matters.
:::

::: q numeric d2 id=lrms-17 sec=8 answer=259.42 tol=0.02
The model in the AIC question above (4 parameters, $\ell = -120.5$) was fitted to $n = 100$ observations. Compute its BIC, to 2 decimal places.
--- explanation
$\mathrm{BIC} = 241 + 4\ln 100 = 241 + 18.42 = 259.42$.
:::

::: q mcq d2 id=lrms-18 sec=8 kind=detail
On Kass and Raftery's scale, a BIC difference of 8 between two models (approximately $2\ln$ of the Bayes factor) counts as what strength of evidence?
- [ ] Not worth more than a bare mention
- [ ] Positive
- [x] Strong
- [ ] Very strong
--- explanation
The scale is 0 to 2 bare mention, 2 to 6 positive, 6 to 10 strong, above 10 very strong. 8 lies in the strong band.
:::

::: q numeric d2 id=lrms-19 sec=9 kind=detail answer=0.157 tol=0.002
Choosing between two nested models that differ by one parameter using AIC is equivalent to a likelihood ratio test at what significance level? Give 3 decimal places.
--- explanation
AIC prefers the larger model when $\Lambda > 2$, and $P(\chi^2_1 > 2) \approx 0.157$. AIC is a lenient test, which is consistent with its goal of prediction.
:::

::: q numeric d2 id=lrms-20 sec=9 kind=detail answer=8 tol=0
What is the smallest whole number of observations $n$ for which BIC's penalty per parameter exceeds AIC's?
--- explanation
We need $\ln n > 2$, so $n > e^2 \approx 7.39$; the smallest whole number is **8**.
:::

::: q mcq d3 id=lrms-21 sec=9
A group wants to predict patient outcomes as accurately as possible and has five candidate regression models. Their model with the lowest BIC is the second simplest; AIC's lowest is the second most complex. Which approach best matches their goal?
- [ ] Use BIC, because it is consistent
- [x] Use AIC (or AICc) and consider averaging with Akaike weights, ideally checked by cross-validation
- [ ] Use a likelihood ratio test between the two winners, and pick the smaller unless $p < 0.05$
- [ ] Pick the model with the highest maximised log-likelihood
--- explanation
Their goal is prediction, which is what AIC estimates; averaging hedges between close models, and cross-validation checks directly. BIC's consistency is about identifying a true model, a different goal. A 5% LRT is stricter than prediction needs. The highest likelihood always picks the most complex model.
:::

::: q mcq d2 id=lrms-22 sec=10 kind=detail
In the Python example, the hand-computed AIC for each OLS fit was exactly 2 larger than `statsmodels`' `.aic`. Why?
- [ ] `statsmodels` uses the AICc correction
- [ ] `statsmodels` uses BIC's penalty for OLS
- [x] `statsmodels` does not count the error variance $\sigma^2$ as a parameter in OLS
- [ ] The hand calculation used the wrong log-likelihood
--- explanation
The log-likelihood was the same `.llf`; the hand calculation counted $k$ as the coefficients plus $\sigma^2$. Rankings within one tool are unaffected, but never mix AIC values from tools that count differently.
:::

::: q mcq d2 id=lrms-23 sec=10
In the simulated count example, why was the group effect tested by comparing two negative binomial models rather than two Poisson models?
- [ ] Poisson models cannot include a group predictor
- [x] The counts are overdispersed, so a Poisson model understates the variance and makes the group test far too eager
- [ ] Negative binomial tests have no degrees of freedom to count
- [ ] Comparing Poisson models would put the group effect on a boundary
--- explanation
The Poisson model assumes variance equal to the mean. With overdispersion its standard errors are too small and its likelihood ratio test rejects too often. Group effects are ordinary interior parameters in either model; the boundary issue concerns the dispersion, not the group effect.
:::

::: q mcq d2 id=lrms-24 sec=11
An analyst runs DESeq2 with `test = "LRT"`, full design `~ batch + time` (time has four levels) and reduced design `~ batch`, and reports "gene X has $p = 0.001$ for the fold change at the last time point". What is wrong?
- [ ] DESeq2 does not offer a likelihood ratio test
- [ ] The test has one degree of freedom, so the p-value is for time as a single number
- [x] The LRT tests all three time coefficients together ("any change over time"), so its p-value does not refer to one particular fold change
- [ ] The reduced model must always be `~ 1`
--- explanation
Removing a four-level factor removes three coefficients, and the LRT asks whether any of them is non-zero. A single contrast needs a Wald test or a specific contrast. The reduced design can be any nested design, such as `~ batch`.
:::

::: q mcq d2 id=lrms-25 sec=11
Why is the number of components in a Gaussian mixture usually chosen with BIC rather than a naive $\chi^2$ likelihood ratio test?
- [ ] Mixtures have no likelihood
- [ ] BIC always picks more components
- [x] Under the smaller model, some parameters of the extra component are unidentified, so the LRT statistic is not $\chi^2$ with any simple degrees of freedom
- [ ] The likelihood ratio statistic is always negative for mixtures
--- explanation
When the extra component's weight is zero, its mean and variance have no effect, which breaks Wilks' theorem (failure 4). The statistic is non-negative and the likelihood exists; BIC tends to pick fewer components than AIC, not more.
:::

::: q mcq d1 id=lrms-26 sec=12
In an exam answer to "carry out a likelihood ratio test", which step is most often left out by weak answers?
- [ ] Writing the log-likelihood
- [x] Stating the degrees of freedom and reference distribution, and concluding in context
- [ ] Using the letter $\Lambda$
- [ ] Drawing a diagram
--- explanation
The method is: models and nesting, log-likelihood, both maxima, $\Lambda$, degrees of freedom and $\chi^2_r$, comparison or p-value, conclusion in context with assumptions. Marks are routinely lost on the degrees of freedom and on the final contextual conclusion.
:::

::: q written d2 id=lrms-27 sec=4 marks=5
Let $y_1, \dots, y_n$ be independent $N(\mu, \sigma^2)$ with $\sigma^2$ known. Derive the likelihood ratio statistic for $H_0: \mu = \mu_0$ against $H_1: \mu \ne \mu_0$, show that it has an exact $\chi^2_1$ distribution under $H_0$, and explain how this case illustrates Wilks' theorem.
--- markscheme
- M1 Writes $\ell(\mu) = -\frac{1}{2\sigma^2}\sum(y_i - \mu)^2 + c$ and identifies $\hat\mu = \bar y$.
- M1 Uses $\sum(y_i - \mu)^2 = \sum(y_i - \bar y)^2 + n(\bar y - \mu)^2$ or equivalent.
- A1 Obtains $\Lambda = n(\bar y - \mu_0)^2/\sigma^2$.
- B1 States $Z = \sqrt n(\bar y - \mu_0)/\sigma \sim N(0, 1)$ under $H_0$, so $\Lambda = Z^2 \sim \chi^2_1$ exactly.
- B1 Explains that in general the log-likelihood is only approximately quadratic near the MLE, so Wilks gives the same result asymptotically; here it is exactly quadratic.
--- model
$\ell(\mu) = -\frac{1}{2\sigma^2}\sum(y_i - \mu)^2 + c$. Since $\sum(y_i - \mu)^2 = \sum(y_i - \bar y)^2 + n(\bar y - \mu)^2$, the log-likelihood is maximised at $\hat\mu = \bar y$ and $\ell(\bar y) - \ell(\mu_0) = \frac{n(\bar y - \mu_0)^2}{2\sigma^2}$. So $\Lambda = 2(\ell(\bar y) - \ell(\mu_0)) = n(\bar y - \mu_0)^2/\sigma^2$. Under $H_0$, $\bar y \sim N(\mu_0, \sigma^2/n)$, so $Z = \sqrt n(\bar y - \mu_0)/\sigma \sim N(0, 1)$ and $\Lambda = Z^2 \sim \chi^2_1$, exactly for every $n$. Wilks' theorem says that for any regular model the log-likelihood near its maximum is approximately a parabola with curvature $n I(\theta)$, and the MLE is approximately normal, so $\Lambda$ is approximately the square of a standard normal. The normal mean is the case where the parabola is exact, so the approximation becomes an identity.
--- explanation
This derivation is the backbone of the topic: every regular model looks like this one with enough data.
:::

::: q written d3 id=lrms-28 sec=9 marks=5
Three models are fitted to the same 200 observations: model A has $k = 3$ and $\ell = -415.0$; model B has $k = 5$ and $\ell = -410.2$; model C has $k = 8$ and $\ell = -406.9$. Models are nested A inside B inside C. Compute AIC and BIC for each, state which model each criterion selects, and explain the disagreement. Then carry out a likelihood ratio test of B against C.
--- markscheme
- M1 Computes AIC: A 836.0, B 830.4, C 829.8.
- M1 Computes BIC with $\ln 200 \approx 5.298$: A 845.9, B 846.9, C 856.2.
- A1 AIC selects C; BIC selects A.
- B1 Explains: BIC penalises each parameter $\ln 200 \approx 5.30$ against AIC's 2, because BIC targets identifying a true model (posterior support) while AIC targets prediction.
- B1 LRT B vs C: $\Lambda = 2(3.3) = 6.6$ on 3 df, $p \approx 0.086$, not significant at 5%.
--- model
AIC $= -2\ell + 2k$: A $830 + 6 = 836.0$; B $820.4 + 10 = 830.4$; C $813.8 + 16 = 829.8$. BIC $= -2\ell + k\ln 200$ with $\ln 200 = 5.298$: A $830 + 15.89 = 845.9$; B $820.4 + 26.49 = 846.9$; C $813.8 + 42.39 = 856.2$. AIC selects C (just: B is only 0.6 behind) and BIC selects A (B is 1.0 behind). They disagree because BIC charges about 5.3 units of $-2\ell$ per parameter and AIC only 2: C's three extra parameters improve $-2\ell$ by 6.6, which beats AIC's 6 but not BIC's 15.9. AIC estimates predictive accuracy; BIC approximates posterior support for the model, assuming one of them is true, and becomes stricter as $n$ grows. LRT of B against C: $\Lambda = 2(-406.9 + 410.2) = 6.6$, $r = 3$, critical value 7.815, $p = P(\chi^2_3 > 6.6) \approx 0.086$. Not significant at 5%: there is no strong evidence that C's extra parameters are needed, which agrees with the small AIC gap.
--- explanation
Disagreement between criteria is information, not a contradiction: here the evidence for the extra parameters is modest, and the choice should follow the purpose of the analysis.
:::

::: q written d3 id=lrms-29 sec=5 marks=4
A student compares a Poisson model and a negative binomial model for a gene's counts across cells, finds $2(\ell_{NB} - \ell_P) = 3.2$, and reports "$p = 0.074$ from $\chi^2_1$, so there is no evidence of overdispersion". Explain what is wrong, give a corrected p-value, and describe a simulation that would check it.
--- markscheme
- B1 The Poisson is the negative binomial with dispersion zero, and the dispersion cannot be negative: the null value is on the boundary.
- B1 Under $H_0$ the statistic follows $\tfrac12\chi^2_0 + \tfrac12\chi^2_1$ (Self and Liang), so the naive p-value is too large.
- A1 Corrected $p \approx 0.074/2 = 0.037$, which is evidence of overdispersion at the 5% level.
- B1 Parametric bootstrap: simulate many data sets from the fitted Poisson, fit both models to each, compute the statistic, and take the proportion at least 3.2 as the p-value.
--- model
The models are nested, but the Poisson corresponds to dispersion $\alpha = 0$, the edge of the allowed range $\alpha \ge 0$. Wilks' theorem assumes an interior null value. Under $H_0$, about half of samples have the dispersion estimate at zero and a statistic of zero, so the null distribution is the 50:50 mixture of a point mass at 0 and $\chi^2_1$. The p-value should be halved: $p \approx 0.037$, which is evidence of overdispersion at 5%. To check, simulate from the fitted Poisson model (same number of cells and the fitted mean), fit both models to each simulated data set, record $2(\ell_{NB} - \ell_P)$, and report the fraction of simulated statistics at least as large as 3.2. In finite samples this can differ from the mixture result, so the simulation is the more trustworthy answer.
--- explanation
Boundary problems are the most common way the likelihood ratio test is misused in genomics, because dispersions and variance components are everywhere.
:::
