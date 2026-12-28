---
id: ds.mathematics-for-machine-learning.probability-expectation-variance-and-limit-theorems
title: Probability: expectation, variance and limit theorems
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain why machine learning is built on expectations: the risk of a model is an expected loss, a training set is a sample, and a minibatch gradient is a random estimate of the true gradient.
- Compute expectations of discrete and continuous random variables, use the law of the unconscious statistician, and prove and exploit linearity of expectation, including the indicator trick.
- Compute variances, covariances and correlations; prove $\operatorname{Var}(X) = E[X^2] - (E[X])^2$, $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$ and the variance of a sum; work with covariance matrices and $\operatorname{Var}(a^\top X) = a^\top\Sigma a$.
- Use conditional expectation, the tower property and the law of total variance, and apply them to mixture models.
- State and prove Markov's and Chebyshev's inequalities, state Jensen's inequality and Hoeffding's inequality, and use each to bound a probability or a sample size.
- State and prove the weak law of large numbers, state the central limit theorem precisely, and use both to size a Monte Carlo experiment or a minibatch and to build an approximate confidence interval.
- Define the bias, variance and mean squared error of an estimator, prove the decomposition $\text{MSE} = \text{bias}^2 + \text{variance}$, and prove that the sample variance needs the divisor $n - 1$.
- Check every one of these results by simulation in Python.

# Prerequisites
- A-level probability: events, independence, discrete distributions, the binomial and normal distributions, and summation notation.
- Integration of polynomials and exponentials, for continuous expectations.
- Vectors and matrices, as in the lesson on linear algebra for data (for covariance matrices and $a^\top\Sigma a$).
- Basic Python with NumPy.

# Why probability is the language of machine learning
Every dataset you will ever fit is a sample. The cells in a single-cell experiment are a sample of the cells in a tissue; the images in a training set are a sample of all the images the model will ever see; the users in an A/B test are a sample of all users. Machine learning makes sense only because we assume that there is a fixed but unknown **data-generating distribution**, and that our data are draws from it. Once you accept that, three questions follow, and this lesson answers all three.

1. **What are we really trying to minimise?** Not the error on the training set, but the **risk**, the expected loss on a fresh draw from the distribution: $R(w) = E[\ell(f_w(X), Y)]$. The training loss $\frac1n\sum_i \ell(f_w(x_i), y_i)$ is an *estimate* of that expectation, a sample mean. Whether the estimate is any good is a question about sample means.
2. **Why does averaging work?** The **law of large numbers** says that sample means converge to expectations. This is why a validation score computed on enough held-out points tells you about future performance, why Monte Carlo simulation works, and why stochastic gradient descent, which follows the gradient of a tiny random minibatch, still heads in the right direction on average.
3. **How wrong might the average be?** The **variance** of a sample mean is $\sigma^2/n$, so its typical error, the **standard error**, is $\sigma/\sqrt n$. The **central limit theorem** says that the error is approximately normal, which gives confidence intervals. **Concentration inequalities** such as Chebyshev's and Hoeffding's give guarantees that hold without any approximation, and they are the starting point of learning theory.

There is a fourth theme that runs underneath: **bias versus variance**. An estimator can be wrong on average (biased) or right on average but noisy (high variance), and its mean squared error is exactly the sum of the squared bias and the variance. The same decomposition, applied to the predictions of a model, is the bias-variance trade-off you will meet in model selection.

This lesson follows Chapter 6 (Probability and Distributions) of *Mathematics for Machine Learning* by Deisenroth, Faisal and Ong, especially Section 6.4 on summary statistics and independence, and fills in the limit theorems from Blitzstein and Hwang's *Introduction to Probability* (Harvard Statistics 110). In university data science modules this material is examined by short derivations ("show that the sample variance with divisor $n - 1$ is unbiased"), calculations of expectations and variances, and applied questions about sample sizes and the behaviour of averages.

Pause and predict: a model scores 91% accuracy on a test set of 100 images. Roughly how far might its true accuracy on all future images be from 91%: about 0.3 percentage points, about 3, or about 30? Keep your guess; you will be able to compute it by the end of the section on the central limit theorem.

# Random variables and expectation
**Random variables.** A random variable is a number whose value depends on chance: formally, a function $X$ from the outcomes of an experiment to the real numbers. The outcomes of rolling a die are faces; the random variable "score" maps each face to a number from 1 to 6. A **discrete** random variable has a **probability mass function** $p(x) = P(X = x)$, with $p(x) \ge 0$ and $\sum_x p(x) = 1$. A **continuous** random variable has a **probability density function** $f(x) \ge 0$ with $\int f(x)\,dx = 1$, and probabilities are areas: $P(a \le X \le b) = \int_a^b f(x)\,dx$. A density is not a probability (it can exceed 1), and $P(X = x) = 0$ for every single value $x$.

**Expectation.** The expectation, or mean, of $X$ is its probability-weighted average:

$$E[X] = \sum_x x\,p(x) \quad\text{(discrete)}, \qquad E[X] = \int x\,f(x)\,dx \quad\text{(continuous)},$$

provided the sum or integral converges absolutely. Intuitively, $E[X]$ is the long-run average of many independent copies of $X$ (that intuition is a theorem, the law of large numbers, which we prove later). It is also the balance point of the distribution: if you made the mass function out of weights on a ruler, the ruler would balance at $E[X]$.

For a fair die, $E[X] = \frac16(1 + 2 + 3 + 4 + 5 + 6) = 3.5$. Notice that the expectation need not be a possible value. For $X \sim \text{Exponential}(\lambda)$, with density $\lambda e^{-\lambda x}$ for $x \ge 0$, integration by parts gives $E[X] = 1/\lambda$.

**Expectations can fail to exist.** The Cauchy distribution, with density $\frac{1}{\pi(1 + x^2)}$, is symmetric about 0, yet $\int |x|\frac{1}{\pi(1 + x^2)}\,dx$ diverges, so it has no mean at all. Averages of Cauchy samples never settle down. This is the standard counterexample that shows why the limit theorems need finite means and variances, and it is a reminder that heavy-tailed data (some count data, financial returns) can make averages unstable.

**The law of the unconscious statistician (LOTUS).** To find the expectation of a function $g(X)$ you do not need the distribution of $g(X)$; you can weight $g(x)$ by the distribution of $X$:

$$E[g(X)] = \sum_x g(x)\,p(x), \qquad E[g(X)] = \int g(x)\,f(x)\,dx.$$

*Why it holds (discrete case).* Group the values $x$ by the value $y = g(x)$ they produce. Then $\sum_x g(x)p(x) = \sum_y y\sum_{x: g(x) = y}p(x) = \sum_y y\,P(g(X) = y) = E[g(X)]$, which is the definition of the expectation of $g(X)$. $\blacksquare$

For a die, $E[X^2] = \frac16(1 + 4 + 9 + 16 + 25 + 36) = \frac{91}{6}$. Notice that $E[X^2] = 15.17 \ne (E[X])^2 = 12.25$. In general $E[g(X)] \ne g(E[X])$ unless $g$ is linear; Jensen's inequality, later, says which way the inequality goes when $g$ is convex.

**Linearity of expectation.** For any random variables $X$ and $Y$ (independent or not) and constants $a, b, c$:

$$E[aX + bY + c] = aE[X] + bE[Y] + c.$$

*Proof (discrete case).* Using the joint mass function $p(x, y)$ and LOTUS for a function of two variables,

$$E[aX + bY + c] = \sum_{x,y}(ax + by + c)\,p(x, y) = a\sum_{x,y}x\,p(x,y) + b\sum_{x,y}y\,p(x,y) + c\sum_{x,y}p(x,y).$$

Summing the joint mass function over $y$ gives the marginal of $X$, so the first sum is $E[X]$; similarly the second is $E[Y]$; and the third is 1. $\blacksquare$ The continuous proof is the same with integrals. The striking point is that **no independence is needed**. This makes linearity the most useful single tool in the lesson.

**The indicator trick.** An **indicator** $I_A$ is 1 if event $A$ happens and 0 otherwise. Its expectation is $E[I_A] = 1\cdot P(A) + 0\cdot P(A^c) = P(A)$. To find the expected number of events that happen, write the count as a sum of indicators and use linearity: the expectation of a count is the sum of the probabilities, whatever the dependence between the events.

*Example: the bootstrap.* A bootstrap sample draws $n$ points with replacement from a dataset of $n$ points. How many distinct original points does it contain on average? Let $I_j$ indicate that point $j$ appears at least once. Point $j$ is missed by one draw with probability $1 - 1/n$, so it is missed by all $n$ independent draws with probability $(1 - 1/n)^n$, and $E[I_j] = 1 - (1 - 1/n)^n$. By linearity, the expected number of distinct points is $n\left(1 - (1 - 1/n)^n\right)$. As $n \to \infty$, $(1 - 1/n)^n \to e^{-1}$, so a bootstrap sample contains about $1 - e^{-1} \approx 63.2\%$ of the original points. The indicators here are dependent (if point 1 is missing, the others are slightly more likely to be present), and it does not matter. This is the origin of the "0.632" in the .632 bootstrap estimator of prediction error and of the "out-of-bag" points in random forests, which are the roughly 36.8% of points each tree never saw.

**Expectation of a product.** If $X$ and $Y$ are **independent**, then $E[XY] = E[X]E[Y]$. *Proof:* independence means $p(x, y) = p_X(x)p_Y(y)$, so $\sum_{x,y}xy\,p_X(x)p_Y(y) = \left(\sum_x x\,p_X(x)\right)\left(\sum_y y\,p_Y(y)\right)$. $\blacksquare$ Unlike linearity, this **does** need independence (or at least zero covariance). If $Y = X$ with $X$ a fair $\pm1$ coin, $E[XY] = E[X^2] = 1$ but $E[X]E[Y] = 0$.

**Random vectors.** For a random vector $X = (X_1, \dots, X_d)^\top$, the expectation is taken entry by entry, $E[X] = (E[X_1], \dots, E[X_d])^\top$, and linearity becomes $E[AX + b] = AE[X] + b$ for any fixed matrix $A$ and vector $b$. This one line is used every time you compute the mean of a linear layer's output or of a projection onto principal components.

::: viz distribution dist=binomial n=20 p=0.3 a=4 b=8 | The number of successes in 20 independent trials with success probability 0.3. Its mean is $np = 6$, which the indicator trick gives at once (20 indicators, each with expectation 0.3), and its variance is $np(1 - p) = 4.2$, so its standard deviation is about 2.05. The shaded range, 4 to 8 successes (within one standard deviation of the mean, roughly), holds about 0.780 of the probability. Change n to 100 and watch the bars move to a mean of 30 and spread to a standard deviation of about 4.58: the spread grows like $\sqrt n$, not like $n$, which is the seed of the law of large numbers.
:::

Pause and predict: you hash 1,000 items into 1,000 buckets uniformly at random. Using indicators, what is the expected number of empty buckets? (Answer: $1000(1 - 1/1000)^{1000} \approx 368$, the same 36.8% as the bootstrap.)

# Variance, covariance and correlation
The mean says where a distribution sits; the variance says how widely it spreads.

**Definition.** With $\mu = E[X]$, the variance is the expected squared distance from the mean,

$$\operatorname{Var}(X) = E\left[(X - \mu)^2\right],$$

and the standard deviation is $\sigma = \sqrt{\operatorname{Var}(X)}$, which has the same units as $X$. Squaring is chosen (rather than absolute deviation) because it makes the algebra linear-friendly: variances of independent variables add, as you will see shortly.

**The computational formula.** $\operatorname{Var}(X) = E[X^2] - (E[X])^2$.

*Proof.* Expand the square and use linearity, remembering that $\mu$ is a constant: $E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2] = E[X^2] - 2\mu E[X] + \mu^2 = E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2$. $\blacksquare$

For a die, $\operatorname{Var}(X) = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12} \approx 2.917$. The formula also shows that $E[X^2] \ge (E[X])^2$ always, since a variance cannot be negative.

**Shifting and scaling.** $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.

*Proof.* $E[aX + b] = a\mu + b$, so $aX + b - E[aX + b] = a(X - \mu)$, and $E[a^2(X - \mu)^2] = a^2\operatorname{Var}(X)$. $\blacksquare$ Adding a constant moves the distribution without spreading it; multiplying by $a$ stretches every deviation by $|a|$, so the squared deviations by $a^2$. This is why standardising, $Z = (X - \mu)/\sigma$, gives a variable with mean 0 and variance 1, and why z-scoring features before PCA or $k$-means puts them on a common scale.

**Covariance.** For two random variables,

$$\operatorname{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]E[Y].$$

The second form follows by expanding, exactly as for the variance; indeed $\operatorname{Var}(X) = \operatorname{Cov}(X, X)$. Covariance is positive when $X$ and $Y$ tend to be above their means together, negative when one tends to be above while the other is below. Independence implies $E[XY] = E[X]E[Y]$, so **independent variables have zero covariance**. The converse is false: if $X$ is uniform on $\{-1, 0, 1\}$ and $Y = X^2$, then $Y$ is completely determined by $X$, yet $E[XY] = E[X^3] = 0 = E[X]E[Y]$, so the covariance is 0. Covariance only detects *linear* association.

**Correlation.** Covariance depends on units. Dividing by the standard deviations gives the dimensionless **correlation**

$$\rho(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sigma_X\sigma_Y}, \qquad -1 \le \rho \le 1.$$

*Why $|\rho| \le 1$.* Standardise: $U = (X - \mu_X)/\sigma_X$ and $V = (Y - \mu_Y)/\sigma_Y$ have variance 1, and $\operatorname{Cov}(U, V) = \rho$. Then $0 \le \operatorname{Var}(U \pm V) = 1 + 1 \pm 2\rho$, which gives $\rho \le 1$ and $\rho \ge -1$. Equality, $\rho = \pm1$, happens exactly when $U \mp V$ has variance 0, that is, when $Y$ is an exact linear function of $X$. $\blacksquare$

**The variance of a sum: the hardest idea in this section, two ways.**

$$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y).$$

*Algebraically.* Let $\tilde X = X - \mu_X$ and $\tilde Y = Y - \mu_Y$. Then $\operatorname{Var}(X + Y) = E[(\tilde X + \tilde Y)^2] = E[\tilde X^2] + E[\tilde Y^2] + 2E[\tilde X\tilde Y]$. $\blacksquare$ More generally, for $n$ variables,

$$\operatorname{Var}\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n\operatorname{Var}(X_i) + 2\sum_{i < j}\operatorname{Cov}(X_i, X_j),$$

because the square of a sum has $n$ squared terms and $2\binom n2$ cross terms. **If the variables are uncorrelated, and in particular if they are independent, variances add.** Standard deviations do not: two independent dice have total variance $2 \times 35/12 \approx 5.83$, standard deviation about 2.42, not $2 \times 1.71$.

*Geometrically.* Think of centred random variables as vectors, with the inner product $\langle \tilde X, \tilde Y\rangle = E[\tilde X\tilde Y] = \operatorname{Cov}(X, Y)$. Then the variance is a squared length, $\operatorname{Var}(X) = \|\tilde X\|^2$, the standard deviation is a length, and the correlation is the cosine of the angle between the two vectors. The formula for $\operatorname{Var}(X + Y)$ is the law of cosines, $\|\tilde X + \tilde Y\|^2 = \|\tilde X\|^2 + \|\tilde Y\|^2 + 2\|\tilde X\|\|\tilde Y\|\cos\theta$, and "variances of uncorrelated variables add" is Pythagoras's theorem for perpendicular vectors. The bound $|\rho| \le 1$ is the Cauchy-Schwarz inequality. This picture is exact, not a metaphor, and it is why least squares, PCA and regression all have the same geometry.

**Covariance matrices.** For a random vector $X \in \mathbb{R}^d$ with mean $\mu$, the covariance matrix collects every covariance:

$$\Sigma = \operatorname{Cov}(X) = E\left[(X - \mu)(X - \mu)^\top\right], \qquad \Sigma_{ij} = \operatorname{Cov}(X_i, X_j).$$

It is symmetric, its diagonal holds the variances, and for a fixed vector $a$,

$$\operatorname{Var}(a^\top X) = a^\top\Sigma a.$$

*Proof.* $a^\top X - a^\top\mu = a^\top(X - \mu)$, a scalar, so its square equals $a^\top(X - \mu)(X - \mu)^\top a$; take expectations and use linearity to bring $a$ outside. $\blacksquare$ Since a variance is never negative, $a^\top\Sigma a \ge 0$ for every $a$: **every covariance matrix is positive semidefinite**. More generally $\operatorname{Cov}(AX + b) = A\Sigma A^\top$. PCA finds the unit vector $a$ that maximises $a^\top\Sigma a$, the direction of greatest variance, and the answer is the top eigenvector of $\Sigma$.

*Numerical example.* If $\operatorname{Var}(X_1) = 4$, $\operatorname{Var}(X_2) = 1$ and $\operatorname{Cov}(X_1, X_2) = 1.2$, the correlation is $1.2/(2 \times 1) = 0.6$, and the variance of $X_1 - 2X_2$ is $a^\top\Sigma a$ with $a = (1, -2)$: $4 + 4 \times 1 - 2 \times 2 \times 1.2 = 3.2$. Treating the variables as independent would have given 8, which shows how much correlation matters when you combine features or average correlated measurements.

Pause and predict: in a portfolio of two features, does positive correlation make the variance of their *sum* larger or smaller than the sum of their variances? What about their *difference*?

# Conditional expectation and the laws of total expectation and variance
**Conditional expectation.** Given that $Y = y$, the conditional expectation of $X$ is its mean under the conditional distribution, $E[X \mid Y = y] = \sum_x x\,P(X = x \mid Y = y)$. As a function of $y$, it is a number for each $y$; written $E[X \mid Y]$, with $Y$ left random, it is itself a **random variable**, a function of $Y$. This is the best prediction of $X$ from $Y$ in the squared-error sense: among all functions $g$, $E[(X - g(Y))^2]$ is smallest for $g(Y) = E[X \mid Y]$. That is precisely what a regression model with squared loss is trying to learn: the **regression function** $E[Y \mid X = x]$.

**The tower property (law of total expectation).**

$$E\left[E[X \mid Y]\right] = E[X].$$

*Proof (discrete).* $E[E[X \mid Y]] = \sum_y E[X \mid Y = y]P(Y = y) = \sum_y\sum_x x\,P(X = x \mid Y = y)P(Y = y) = \sum_x x\sum_y P(X = x, Y = y) = \sum_x x\,P(X = x)$. $\blacksquare$ In words: average the group means, weighted by group sizes, and you get the overall mean. If 30% of cells are of a type with mean expression 5 and 70% of a type with mean 0, the overall mean is $0.3 \times 5 + 0.7 \times 0 = 1.5$.

**The law of total variance (Eve's law).**

$$\operatorname{Var}(X) = E\left[\operatorname{Var}(X \mid Y)\right] + \operatorname{Var}\left(E[X \mid Y]\right).$$

The total variance is the average variance *within* groups plus the variance *between* the group means. This is the identity behind analysis of variance, behind the "explained variance" $R^2$ of a regression, and behind the observation that a mixture of populations is more spread out than any one of them.

*Proof.* Write $m(Y) = E[X \mid Y]$. By the computational formula applied conditionally, $\operatorname{Var}(X \mid Y) = E[X^2 \mid Y] - m(Y)^2$. Taking expectations with the tower property, $E[\operatorname{Var}(X \mid Y)] = E[X^2] - E[m(Y)^2]$. Also $\operatorname{Var}(m(Y)) = E[m(Y)^2] - (E[m(Y)])^2 = E[m(Y)^2] - (E[X])^2$. Adding the two, the $E[m(Y)^2]$ terms cancel and leave $E[X^2] - (E[X])^2 = \operatorname{Var}(X)$. $\blacksquare$

**Mixtures.** A Gaussian mixture model generates data by first choosing a component $Z$ at random, then drawing $X$ from that component. With two components, $P(Z = 1) = 0.3$, $X \mid Z = 1 \sim N(5, 1)$ and $X \mid Z = 0 \sim N(0, 4)$ (variance 4), the laws give $E[X] = 1.5$, within-component variance $E[\operatorname{Var}(X \mid Z)] = 0.3 \times 1 + 0.7 \times 4 = 3.1$, and between-component variance $\operatorname{Var}(E[X \mid Z]) = 5^2 \times 0.3 \times 0.7 = 5.25$ (the means are 5 and 0, so $E[X \mid Z] = 5Z$ with $Z$ Bernoulli). The total variance is $3.1 + 5.25 = 8.35$, much larger than either component's. Worked Example 4 sets this out in full, and the simulation section confirms it. The same reasoning explains why an unclustered single-cell dataset has inflated variance for marker genes: much of their variance is *between* cell types.

Pause and predict: if every group has the same mean, which term of the law of total variance vanishes? If every group has zero spread around its own mean, which vanishes?

# Tail bounds: Markov, Chebyshev, Jensen and Hoeffding
Means and variances summarise a distribution, but often you need a guarantee: how likely is a value far from the mean? Inequalities give answers that hold for **every** distribution satisfying mild conditions, with no normal approximation.

**Markov's inequality.** If $X \ge 0$ and $a > 0$, then

$$P(X \ge a) \le \frac{E[X]}{a}.$$

*Proof.* The indicator $I_{\{X \ge a\}}$ satisfies $a\,I_{\{X \ge a\}} \le X$ for every outcome: when $X \ge a$ the left side is $a \le X$, and otherwise it is $0 \le X$. Take expectations of both sides: $a\,P(X \ge a) \le E[X]$. $\blacksquare$ In words: a non-negative variable cannot often be much bigger than its mean, because those large values alone would pull the mean up. At most a quarter of a population can earn four times the average income.

Markov is crude. For $X \sim \text{Exponential}(1)$, with mean 1, it gives $P(X \ge 3) \le 1/3$, while the truth is $e^{-3} \approx 0.0498$.

::: viz plot x=0:8 y=0:1.2 | Markov's bound against the truth for an exponential distribution with rate $\lambda$ (mean $1/\lambda$). The first curve is the exact tail $P(X \ge x) = e^{-\lambda x}$; the second is Markov's bound $E[X]/x = 1/(\lambda x)$. At $\lambda = 1$ and $x = 3$ the bound is 0.333 and the truth 0.0498. Slide $\lambda$: the bound is always above the truth, as the proof promises, and it is useless (above 1) for $x$ below the mean. Notice how much slower $1/x$ falls than an exponential; better bounds use more information than the mean.
y = exp(-lam*x)
y = 1/(lam*x)
param lam = 1 [0.3, 3]
:::

**Chebyshev's inequality.** If $X$ has mean $\mu$ and finite variance $\sigma^2$, then for any $k > 0$,

$$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}, \qquad\text{equivalently}\qquad P(|X - \mu| \ge \varepsilon) \le \frac{\sigma^2}{\varepsilon^2}.$$

*Proof.* Apply Markov to the non-negative variable $(X - \mu)^2$ with $a = \varepsilon^2$: $P(|X - \mu| \ge \varepsilon) = P((X - \mu)^2 \ge \varepsilon^2) \le E[(X - \mu)^2]/\varepsilon^2 = \sigma^2/\varepsilon^2$. $\blacksquare$ So for any distribution at all, at most 25% of the probability lies two or more standard deviations from the mean, and at most 11.1% three or more. For a normal distribution the true figures are about 4.55% and 0.27%: Chebyshev pays for its generality with looseness.

**Jensen's inequality.** If $g$ is convex (curving upwards, like $x^2$, $e^x$ or $-\ln x$), then

$$g(E[X]) \le E[g(X)],$$

and the inequality reverses for concave $g$, such as $\ln x$ or $\sqrt x$. *Idea of the proof.* A convex function lies above each of its tangent lines. Take the tangent at $\mu = E[X]$: $g(x) \ge g(\mu) + g'(\mu)(x - \mu)$ for all $x$. Substitute $X$ and take expectations; the last term has expectation zero, leaving $E[g(X)] \ge g(\mu)$. $\blacksquare$ With $g(x) = x^2$ this is again $E[X^2] \ge (E[X])^2$. With $g = \ln$ (concave) it says $E[\ln X] \le \ln E[X]$: for $X$ uniform on $[1, 3]$, $E[\ln X] = \frac{3\ln 3 - 2}{2} \approx 0.648 < \ln 2 \approx 0.693$. Jensen is the step that proves KL divergence is non-negative (see the information theory lesson) and that derives the evidence lower bound used in variational autoencoders.

**Hoeffding's inequality (statement).** If $X_1, \dots, X_n$ are independent and each lies in $[a, b]$, their mean $\bar X$ satisfies

$$P\left(|\bar X - E[\bar X]| \ge \varepsilon\right) \le 2\exp\left(-\frac{2n\varepsilon^2}{(b - a)^2}\right).$$

The proof (beyond this course) applies Markov's inequality to $e^{s(\bar X - \mu)}$ and bounds the moment generating function of a bounded variable. The idea to keep is the shape: the failure probability falls **exponentially** in $n$, whereas Chebyshev gives only $1/n$. Hoeffding is the inequality behind the simplest generalisation bounds in learning theory: the test error of one fixed classifier, measured on $n$ independent test points (each loss 0 or 1), is within $\varepsilon$ of its true error except with probability $2e^{-2n\varepsilon^2}$.

Pause and predict: Chebyshev's bound on $P(|X - \mu| \ge \sigma/2)$ is 4. What does a bound bigger than 1 tell you?

# The law of large numbers
**The setting.** Let $X_1, X_2, \dots, X_n$ be independent and identically distributed (i.i.d.), each with mean $\mu$ and variance $\sigma^2$. The **sample mean** is $\bar X_n = \frac1n\sum_{i=1}^n X_i$. It is itself a random variable: draw a different sample and you get a different mean.

**The mean and variance of the sample mean.**

$$E[\bar X_n] = \mu, \qquad \operatorname{Var}(\bar X_n) = \frac{\sigma^2}{n}, \qquad \operatorname{SE}(\bar X_n) = \frac{\sigma}{\sqrt n}.$$

::: viz steps | Why the sample mean's variance is $\sigma^2/n$, and how that proves the weak law of large numbers. Step through, and at each step name the rule being used.
**Step 1: linearity.** $E[\bar X_n] = \frac1n\sum_i E[X_i] = \frac1n\cdot n\mu = \mu$. No independence needed yet.
--- step
**Step 2: scaling.** $\operatorname{Var}(\bar X_n) = \operatorname{Var}\left(\frac1n\sum_i X_i\right) = \frac{1}{n^2}\operatorname{Var}\left(\sum_i X_i\right)$, because $\operatorname{Var}(aY) = a^2\operatorname{Var}(Y)$ with $a = 1/n$.
--- step
**Step 3: independence.** The $X_i$ are independent, so every covariance is zero and the variance of the sum is the sum of the variances: $\operatorname{Var}\left(\sum_i X_i\right) = n\sigma^2$.
--- step
**Step 4: combine.** $\operatorname{Var}(\bar X_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$, so the standard error is $\sigma/\sqrt n$.
--- step
**Step 5: Chebyshev.** For any $\varepsilon > 0$, $P(|\bar X_n - \mu| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2}$.
--- step
**Step 6: the limit.** The right side tends to 0 as $n \to \infty$, so $P(|\bar X_n - \mu| \ge \varepsilon) \to 0$ for every $\varepsilon > 0$. That is the weak law of large numbers. $\blacksquare$
:::

**The weak law of large numbers.** For i.i.d. variables with finite variance, for every $\varepsilon > 0$,

$$\lim_{n \to \infty}P\left(|\bar X_n - \mu| \ge \varepsilon\right) = 0.$$

This is **convergence in probability**: for large $n$, the sample mean is very likely to be close to $\mu$. The proof is the six steps above. (The law holds with only a finite mean, but that proof needs more machinery.) The **strong law** says more: with probability 1, the sequence $\bar X_1, \bar X_2, \dots$ converges to $\mu$ (**almost sure** convergence). For applied work, the weak law and the $\sigma/\sqrt n$ rate are what you use.

**The $\sqrt n$ law: the hardest practical idea, two ways.** The standard error falls like $1/\sqrt n$, not $1/n$.

*Numerically.* To halve the error you need **four times** the data; to gain one more decimal place (a factor of 10) you need **100 times** the data. A Monte Carlo estimate from 10,000 draws is typically accurate to about 1% of $\sigma$; to reach 0.1% you need a million draws.

*Algebraically.* Errors partly cancel. The sum of $n$ independent deviations has variance $n\sigma^2$, so it grows like $\sqrt n\,\sigma$, not $n\sigma$: the positive and negative deviations offset each other, but not perfectly. Dividing a sum of size about $\sqrt n\,\sigma$ by $n$ leaves $\sigma/\sqrt n$. If the draws were perfectly correlated there would be no cancellation at all, and averaging would not help: $\operatorname{Var}(\bar X_n)$ would stay at $\sigma^2$. Correlated data, such as repeated measurements from the same patient or cells from the same donor, have an effective sample size smaller than $n$, which is why single-cell differential expression is done on pseudobulk samples per donor.

::: viz plot x=1:400 y=0:2 | The standard error $\sigma/\sqrt n$ (first curve) and the Chebyshev bound $\sigma^2/(n\varepsilon^2)$ on $P(|\bar X_n - \mu| \ge \varepsilon)$ (second curve), against the sample size $n$. With $\sigma = 1$ and $\varepsilon = 0.1$, the bound only drops below 0.05 at $n = 2000$, off the right of the chart, while the standard error is already 0.1 at $n = 100$. Double sigma and see the standard error double and the bound quadruple. Then find the $n$ at which the standard error has halved from its value at $n = 100$: it is $n = 400$, not 200.
y = s/sqrt(x)
y = s^2/(x*eps^2)
param s = 1 [0.2, 3]
param eps = 0.1 [0.05, 1]
:::

**Applications in machine learning.**

- **Monte Carlo estimation.** To estimate any expectation $E[g(X)]$ you can simulate, average, and report the standard error $s/\sqrt n$, where $s$ is the sample standard deviation of the $g(X_i)$. This is how you estimate a p-value by permutation, an integral in a Bayesian model, or the expected reward of a policy.
- **Validation and test error.** The test accuracy of a fixed model on $n$ independent test points is a sample mean of 0/1 indicators, with standard error $\sqrt{p(1 - p)/n}$.
- **Stochastic gradient descent.** The full-data gradient is an average over the training set. A minibatch gradient of size $B$, sampled at random, has the full gradient as its expectation (it is **unbiased**), and its variance is about $\sigma_g^2/B$ (exactly $\frac{\sigma_g^2}{B}\cdot\frac{N - B}{N - 1}$ without replacement, as the stretch problem proves). A batch four times larger halves the noise in each step but costs four times as much computation, the reason moderate batch sizes are popular.
- **Ensembles and bagging.** Averaging $M$ models with prediction variance $\sigma^2$ and pairwise correlation $\rho$ gives variance $\rho\sigma^2 + \frac{1 - \rho}{M}\sigma^2$. As $M$ grows this falls to $\rho\sigma^2$, not 0: correlation limits how much averaging can help, which is why random forests decorrelate their trees by subsampling features.

Pause and predict: you have a Monte Carlo estimate with standard error 0.02 from 2,500 draws. How many draws do you need for a standard error of 0.005?

# The central limit theorem
The law of large numbers says the sample mean converges to $\mu$; the standard error says the typical error is $\sigma/\sqrt n$. The central limit theorem says what **shape** the error has.

**Statement.** Let $X_1, X_2, \dots$ be i.i.d. with mean $\mu$ and finite variance $\sigma^2 > 0$. Then the standardised sample mean

$$Z_n = \frac{\bar X_n - \mu}{\sigma/\sqrt n} = \frac{\sum_{i=1}^n X_i - n\mu}{\sigma\sqrt n}$$

converges **in distribution** to the standard normal: for every real $z$, $P(Z_n \le z) \to \Phi(z)$, where $\Phi$ is the standard normal cumulative distribution function. Informally, for large $n$,

$$\bar X_n \approx N\left(\mu, \frac{\sigma^2}{n}\right), \qquad \sum_i X_i \approx N(n\mu, n\sigma^2).$$

Read the statement carefully, because each condition matters. The variables must be independent (or only weakly dependent), identically distributed (there are versions without this), and have **finite variance** (the Cauchy distribution fails, and its sample mean is Cauchy for every $n$). Nothing is assumed about the shape of the distribution of each $X_i$: it can be skewed, discrete, bimodal. That is what makes the theorem astonishing, and it is why the normal distribution appears whenever many small independent effects add up.

**Why it is true: the idea of the proof.** The moment generating function $M_X(t) = E[e^{tX}]$ determines a distribution (when it exists near 0), and the MGF of a sum of independent variables is the product of their MGFs. Standardise so that each $Y_i = (X_i - \mu)/\sigma$ has mean 0 and variance 1. Its MGF has the Taylor expansion $M_Y(t) = 1 + 0\cdot t + \frac{t^2}{2} + o(t^2)$, since $E[Y] = 0$ and $E[Y^2] = 1$. Then $Z_n = \frac{1}{\sqrt n}\sum_i Y_i$ has MGF

$$M_{Z_n}(t) = \left[M_Y\left(\frac{t}{\sqrt n}\right)\right]^n = \left[1 + \frac{t^2}{2n} + o\left(\frac1n\right)\right]^n \to e^{t^2/2},$$

which is the MGF of $N(0, 1)$. Only the mean and the variance survive the limit: every higher moment is washed out by the $\sqrt n$ scaling. (A fully rigorous proof uses characteristic functions, which always exist, and a continuity theorem; that is beyond this course.)

**How large must $n$ be?** There is no universal answer. The **Berry-Esseen theorem** bounds the error of the normal approximation by a constant times $E|X - \mu|^3/(\sigma^3\sqrt n)$: the more skewed the distribution, the larger $n$ must be. For symmetric distributions $n = 10$ is often plenty; for an exponential, $n = 30$ is good to about one percentage point in the tails; for very skewed data, such as highly variable gene counts, far more is needed.

*Numerical check.* The mean of 30 draws from Exponential(1) has mean 1 and standard deviation $1/\sqrt{30} \approx 0.183$. The CLT gives $P(\bar X_{30} > 1.2) \approx P(Z > 0.2\sqrt{30}) = P(Z > 1.095) \approx 0.1367$. The exact answer (the sum of exponentials has a gamma distribution) is $0.1379$. The approximation is good, but slightly too small in the right tail, because the exponential is skewed to the right.

::: viz distribution dist=normal mu=0 sigma=1 a=-1.96 b=1.96 | The limiting distribution of the standardised sample mean. The shaded range, $\pm1.96$, holds 95% of the probability: this is where the 1.96 in every 95% confidence interval comes from. Change a and b to $\pm1$ and read about 68%; to $\pm2.576$ for 99%. Then compare with Chebyshev, which guarantees only 75% inside $\pm2$ for an arbitrary distribution: the CLT buys much tighter intervals by assuming $n$ is large.
:::

**Confidence intervals.** If $\bar X_n$ is approximately $N(\mu, \sigma^2/n)$, then $P(|\bar X_n - \mu| \le 1.96\,\sigma/\sqrt n) \approx 0.95$, so the interval

$$\bar X_n \pm 1.96\,\frac{s}{\sqrt n}$$

(with the sample standard deviation $s$ in place of the unknown $\sigma$) covers the true mean in about 95% of repeated samples. The 95% belongs to the *procedure*, not to any one interval: once computed, a particular interval either contains $\mu$ or it does not.

*Answer to the opening question.* A test accuracy of 0.91 on 100 independent images is a sample mean of 0/1 indicators, with estimated standard error $\sqrt{0.91 \times 0.09/100} \approx 0.0286$, about **3 percentage points**. A 95% interval is roughly $91\% \pm 5.6\%$. Two models scoring 91% and 89% on the same 100 images are not convincingly different.

**Normal approximation to the binomial.** A binomial count is a sum of $n$ indicators, so it is approximately $N(np, np(1 - p))$ when $np$ and $n(1 - p)$ are both reasonably large (a common rule is at least 5 to 10). For 100 fair coin flips, $P(X \ge 60)$ is exactly 0.0284; the normal approximation with the **continuity correction** (use 59.5, because the discrete value 60 is spread over $[59.5, 60.5]$) gives $P(Z \ge 1.9) \approx 0.0287$.

**Where the CLT is used in machine learning.** Error bars on validation metrics; A/B tests; the normal approximation behind the Wald test for regression coefficients; the justification for modelling measurement noise as Gaussian (it is the sum of many small effects); and the analysis of stochastic gradient descent, where the minibatch gradient noise is approximately Gaussian for moderate batch sizes.

Pause and predict: does the central limit theorem say that a large *dataset* looks normally distributed? (No. It is about the distribution of the *mean* of the data across repeated samples. A histogram of a million exponential draws still looks exponential.)

# Estimators: bias, variance and mean squared error
**Estimators.** An estimator $\hat\theta$ is any rule that turns data into a guess at an unknown quantity $\theta$: the sample mean for $\mu$, the sample variance for $\sigma^2$, the fitted weights of a regression for the true coefficients. Because the data are random, $\hat\theta$ is a random variable with its own distribution, the **sampling distribution**.

**Bias, variance, MSE.**

- **Bias:** $\operatorname{bias}(\hat\theta) = E[\hat\theta] - \theta$. An estimator is **unbiased** if its bias is zero for every value of $\theta$.
- **Variance:** $\operatorname{Var}(\hat\theta)$, how much the estimate moves from sample to sample. Its square root is the standard error.
- **Mean squared error:** $\operatorname{MSE}(\hat\theta) = E[(\hat\theta - \theta)^2]$, the average squared distance from the truth.

**The decomposition.** $\operatorname{MSE}(\hat\theta) = \operatorname{bias}(\hat\theta)^2 + \operatorname{Var}(\hat\theta)$.

*Proof.* Let $m = E[\hat\theta]$. Then $\hat\theta - \theta = (\hat\theta - m) + (m - \theta)$, where the second bracket is a constant. Square and take expectations:

$$E[(\hat\theta - \theta)^2] = E[(\hat\theta - m)^2] + 2(m - \theta)E[\hat\theta - m] + (m - \theta)^2 = \operatorname{Var}(\hat\theta) + 0 + \operatorname{bias}^2. \;\blacksquare$$

This is the same algebra as the computational formula for variance and the same geometry (Pythagoras, with the cross term vanishing). Its lesson is that unbiasedness is not everything: a slightly biased estimator with much smaller variance can have smaller MSE. Ridge regression, lasso and every shrinkage method deliberately accept bias to cut variance. The bias-variance trade-off for a model's predictions has the same form, with an extra irreducible noise term.

**Consistency.** An estimator is **consistent** if $\hat\theta_n \to \theta$ in probability as $n \to \infty$. A sufficient condition, by Chebyshev applied to the MSE, is that both the bias and the variance tend to 0. The sample mean is consistent by the law of large numbers.

**Why the sample variance divides by $n - 1$.** Define $S^2 = \frac{1}{n - 1}\sum_{i=1}^n(X_i - \bar X)^2$ for an i.i.d. sample with variance $\sigma^2$. Then $E[S^2] = \sigma^2$.

*Proof.* First the algebraic identity $\sum_i(X_i - \bar X)^2 = \sum_i(X_i - \mu)^2 - n(\bar X - \mu)^2$, which follows by writing $X_i - \bar X = (X_i - \mu) - (\bar X - \mu)$, expanding, and using $\sum_i(X_i - \mu) = n(\bar X - \mu)$. Take expectations: $E\left[\sum_i(X_i - \mu)^2\right] = n\sigma^2$, and $E[n(\bar X - \mu)^2] = n\operatorname{Var}(\bar X) = n\cdot\sigma^2/n = \sigma^2$. So $E\left[\sum_i(X_i - \bar X)^2\right] = (n - 1)\sigma^2$, and dividing by $n - 1$ gives an unbiased estimator. $\blacksquare$

*The intuition.* Deviations are measured from $\bar X$, which is computed from the same data and so sits closer to the data than the true $\mu$ does. The squared deviations are systematically too small, by exactly one $\sigma^2$'s worth in total. Another way to say it: the $n$ deviations $X_i - \bar X$ sum to zero, so only $n - 1$ of them are free; the sum has $n - 1$ **degrees of freedom**.

The estimator with divisor $n$, $\hat\sigma^2 = \frac1n\sum(X_i - \bar X)^2$, is the maximum likelihood estimator for a normal sample. It has expectation $\frac{n - 1}{n}\sigma^2$, so its bias is $-\sigma^2/n$, which vanishes as $n$ grows: it is biased but consistent. For normal data it even has a smaller MSE than $S^2$ (Worked Example 5), another instance of bias being worth paying for.

Pause and predict: is $S = \sqrt{S^2}$ an unbiased estimator of $\sigma$? (No. $\sqrt{\cdot}$ is concave, so by Jensen $E[S] \le \sqrt{E[S^2]} = \sigma$, with strict inequality unless $S$ is constant.)

# Simulation in Python: checking everything
Every result in this lesson can be checked in a few lines of NumPy, and you should make that a habit: a derivation you have confirmed by simulation is one you will remember and trust. The script below uses only simulated data and checks five results: the bootstrap count, the law of total variance, the $\sqrt n$ law, the CLT approximation and the bias of the sample variance.

```python
import numpy as np

rng = np.random.default_rng(2026)

# 1. Linearity and the bootstrap: distinct points in a bootstrap sample of size 10
n = 10
distinct = [len(np.unique(rng.integers(0, n, n))) for _ in range(100_000)]
print("bootstrap distinct:", round(np.mean(distinct), 3), "theory:", round(n * (1 - (1 - 1/n)**n), 3))

# 2. Law of total variance for a two-component mixture
m = 1_000_000
z = rng.random(m) < 0.3
x = np.where(z, rng.normal(5, 1, m), rng.normal(0, 2, m))
print("mixture mean, var:", round(x.mean(), 3), round(x.var(), 3), "theory: 1.5 8.35")

# 3. The sqrt(n) law: standard error of the mean of n uniform(0, 1) draws
for n in [25, 100, 400]:
    means = rng.random((20_000, n)).mean(axis=1)
    print(f"n={n:4d}  sd of mean={means.std():.4f}  theory={np.sqrt(1/12/n):.4f}")

# 4. Central limit theorem: mean of 30 Exponential(1) draws exceeds 1.2
means = rng.exponential(1.0, (200_000, 30)).mean(axis=1)
print("P(mean > 1.2):", round((means > 1.2).mean(), 4), "normal approx: 0.1367, exact: 0.1379")

# 5. Bias of the sample variance with n = 5, sigma^2 = 4
y = rng.normal(0, 2, (200_000, 5))
print("divisor n:", round(y.var(axis=1).mean(), 3), " divisor n-1:", round(y.var(axis=1, ddof=1).mean(), 3))
```

Running it (NumPy 2.5) prints:

```text
bootstrap distinct: 6.515 theory: 6.513
mixture mean, var: 1.501 8.352 theory: 1.5 8.35
n=  25  sd of mean=0.0580  theory=0.0577
n= 100  sd of mean=0.0289  theory=0.0289
n= 400  sd of mean=0.0146  theory=0.0144
P(mean > 1.2): 0.1382 normal approx: 0.1367, exact: 0.1379
divisor n: 3.197  divisor n-1: 3.996
```

Read the output critically. Each simulated figure differs from the theory in the third decimal place, and that difference is itself predicted: a simulation is a Monte Carlo estimate with its own standard error. In line 4, with 200,000 replicates, the standard error of a proportion near 0.138 is $\sqrt{0.138 \times 0.862/200000} \approx 0.0008$, so 0.1382 is consistent with the exact 0.1379. The $\sqrt n$ law shows up in line 3: quadrupling $n$ from 25 to 100 to 400 halves the standard deviation each time.

**Two traps in the libraries.** NumPy's `var` and `std` divide by $n$ by default (`ddof=0`); pass `ddof=1` for the unbiased $S^2$. pandas' `Series.var` and `DataFrame.std` default to `ddof=1`. The same data can therefore give two different "variances" depending on the library, and small-sample results differ noticeably. And always seed your generator (`np.random.default_rng(seed)`) so that a simulation can be reproduced exactly.

# How this is assessed, and what good looks like
University data science and machine learning modules test this material in four ways.

1. **Calculations.** "Find $E[X]$ and $\operatorname{Var}(X)$", "find $\operatorname{Var}(2X - 3Y)$". *Method:* compute $E[X]$ and $E[X^2]$ (by LOTUS), then use $\operatorname{Var} = E[X^2] - (E[X])^2$. For combinations, write the linear combination as $a^\top X$ and use $a^\top\Sigma a$, or expand the variance of the sum, never forgetting the covariance terms.
2. **Short proofs.** "Show that $E[S^2] = \sigma^2$", "prove Chebyshev's inequality", "show $\operatorname{MSE} = \text{bias}^2 + \text{variance}$". *Method:* state the definition you start from, add and subtract the mean, expand, and name each rule as you use it (linearity, independence, the tower property). Examiners give marks for named steps.
3. **Counting with indicators.** "Find the expected number of ..." *Method:* define one indicator per item, find the probability for one item, multiply by the number of items. Say explicitly that linearity does not need independence.
4. **Applied sample size and interval questions.** "How many simulations are needed?", "Is the difference between two models significant?" *Method:* write the quantity as a sample mean, find its standard error $\sigma/\sqrt n$, then either use the CLT ($1.96$ for 95%) or a guaranteed bound (Chebyshev or Hoeffding), and say which you used and why.

A strong answer states assumptions (independence, finite variance), keeps track of what is random and what is fixed, and distinguishes the population quantity ($\mu$, $\sigma^2$) from its estimate ($\bar X$, $S^2$).

# Worked examples
::: example d1 | Mean and variance of a die, and of a linear function of it
Let $X$ be the score on a fair six-sided die and $Y = 2X + 1$. Find $E[X]$, $\operatorname{Var}(X)$, $E[Y]$ and $\operatorname{Var}(Y)$, giving exact values.
--- solution
$E[X] = \frac16(1 + 2 + 3 + 4 + 5 + 6) = \frac{21}{6} = \frac72$.

By LOTUS, $E[X^2] = \frac16(1 + 4 + 9 + 16 + 25 + 36) = \frac{91}{6}$.

$\operatorname{Var}(X) = E[X^2] - (E[X])^2 = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12} \approx 2.917$.

By linearity, $E[Y] = 2 \times \frac72 + 1 = 8$. By the scaling rule, $\operatorname{Var}(Y) = 2^2 \times \frac{35}{12} = \frac{35}{3} \approx 11.67$. The constant 1 shifts the distribution and does not change its spread.
:::

::: example d2 | The bootstrap and the indicator trick
A bootstrap sample of size $n = 10$ is drawn with replacement from 10 distinct data points. (a) Find the expected number of distinct original points in the bootstrap sample. (b) Find the expected number of out-of-bag points (points never drawn). (c) What fraction does each tend to as $n \to \infty$?
--- solution
(a) Let $I_j = 1$ if point $j$ is drawn at least once. Each draw misses point $j$ with probability $1 - \frac1{10} = 0.9$, and the 10 draws are independent, so $P(I_j = 0) = 0.9^{10} \approx 0.3487$ and $E[I_j] = 1 - 0.9^{10} \approx 0.6513$. The number of distinct points is $\sum_{j=1}^{10}I_j$, so by linearity of expectation (which needs no independence between the $I_j$, and they are in fact dependent) its expectation is $10 \times 0.6513 = 6.513$.

(b) The out-of-bag count is $10 - \sum_j I_j$, with expectation $10 - 6.513 = 3.487$.

(c) $(1 - 1/n)^n \to e^{-1} \approx 0.368$, so the distinct fraction tends to $1 - e^{-1} \approx 0.632$ and the out-of-bag fraction to $0.368$. The simulation section confirms (a): 6.515 from 100,000 simulated bootstrap samples.
:::

::: example d2 | Sizing a Monte Carlo experiment three ways
You estimate an unknown probability $p$ by the proportion $\bar X$ of successes in $n$ independent simulated trials. You want $P(|\bar X - p| \ge 0.01) \le 0.05$. Find the $n$ required using (a) Chebyshev's inequality, (b) Hoeffding's inequality, (c) the central limit theorem. Comment on the differences.
--- solution
Each trial is Bernoulli($p$), with variance $p(1 - p) \le \frac14$ (the maximum, at $p = \frac12$). So $\operatorname{Var}(\bar X) \le \frac{1}{4n}$.

(a) Chebyshev: $P(|\bar X - p| \ge 0.01) \le \dfrac{1/(4n)}{0.01^2} = \dfrac{2500}{n}$. Setting $2500/n \le 0.05$ gives $n \ge 50{,}000$.

(b) Hoeffding with values in $[0, 1]$: $2e^{-2n(0.01)^2} \le 0.05$ gives $n \ge \dfrac{\ln 40}{2 \times 0.0001} \approx 18{,}444.4$, so $n = 18{,}445$.

(c) CLT: we need $1.96\sqrt{p(1 - p)/n} \le 0.01$; in the worst case $p = \frac12$, $n \ge \left(\dfrac{1.96 \times 0.5}{0.01}\right)^2 = 9604$.

Comment: Chebyshev and Hoeffding are guarantees that hold for every $n$; the CLT figure is an approximation that is accurate here because $n$ is large. Hoeffding beats Chebyshev because its bound decays exponentially in $n$. The CLT gives the smallest $n$ because it uses the (approximately normal) shape of the error, not just its variance. In practice you would use the CLT figure, perhaps rounded up to 10,000.
:::

::: example d3 | Variance of a Gaussian mixture by the law of total variance
A latent label $Z$ is 1 with probability 0.3 and 0 otherwise. Given $Z = 1$, $X \sim N(5, 1)$; given $Z = 0$, $X \sim N(0, 4)$, where the second parameter is the variance. Find $E[X]$ and $\operatorname{Var}(X)$, and say what fraction of the variance is between components.
--- solution
Conditional means: $E[X \mid Z] = 5Z$ (5 if $Z = 1$, 0 if $Z = 0$). Conditional variances: $\operatorname{Var}(X \mid Z) = 1$ if $Z = 1$, and 4 if $Z = 0$.

Tower property: $E[X] = E[5Z] = 5 \times 0.3 = 1.5$.

Within: $E[\operatorname{Var}(X \mid Z)] = 0.3 \times 1 + 0.7 \times 4 = 3.1$.

Between: $\operatorname{Var}(E[X \mid Z]) = \operatorname{Var}(5Z) = 25 \times 0.3 \times 0.7 = 5.25$, using $\operatorname{Var}(Z) = p(1 - p)$ for a Bernoulli variable.

Law of total variance: $\operatorname{Var}(X) = 3.1 + 5.25 = 8.35$. The between-component fraction is $5.25/8.35 \approx 0.629$, about 63%. A simulation of a million draws gives 8.352. In clustering language: knowing the component would explain 63% of the variance.
:::

::: example d3 | Which sample variance has the smaller mean squared error?
For an i.i.d. normal sample of size $n$ with variance $\sigma^2$, it is a standard fact (from the chi-squared distribution) that $\operatorname{Var}(S^2) = \dfrac{2\sigma^4}{n - 1}$, where $S^2$ uses divisor $n - 1$. Compare the MSE of $S^2$ with that of $\hat\sigma^2 = \frac{n - 1}{n}S^2$ (divisor $n$), in general and for $n = 5$, $\sigma^2 = 4$.
--- solution
$S^2$ is unbiased, so $\operatorname{MSE}(S^2) = \operatorname{Var}(S^2) = \dfrac{2\sigma^4}{n - 1}$.

For $\hat\sigma^2 = cS^2$ with $c = \frac{n - 1}{n}$: the bias is $c\sigma^2 - \sigma^2 = -\sigma^2/n$, and the variance is $c^2\cdot\dfrac{2\sigma^4}{n - 1} = \dfrac{2(n - 1)\sigma^4}{n^2}$. By the decomposition,

$$\operatorname{MSE}(\hat\sigma^2) = \frac{\sigma^4}{n^2} + \frac{2(n - 1)\sigma^4}{n^2} = \frac{(2n - 1)\sigma^4}{n^2}.$$

Compare: $\dfrac{2n - 1}{n^2} < \dfrac{2}{n - 1}$ because $(2n - 1)(n - 1) = 2n^2 - 3n + 1 < 2n^2$ for $n \ge 1$. So the biased estimator always has the smaller MSE for normal data.

For $n = 5$, $\sigma^4 = 16$: $\operatorname{MSE}(S^2) = 32/4 = 8$ and $\operatorname{MSE}(\hat\sigma^2) = 9 \times 16/25 = 5.76$. A simulation with 400,000 samples gives 7.99 and 5.76. Unbiased is not the same as best.
:::

::: stretch | Minibatches drawn without replacement
A training set has $N$ examples whose per-example gradients (take one coordinate, so they are numbers) are $g_1, \dots, g_N$, with mean $\bar g$ and population variance $\sigma^2 = \frac1N\sum_j(g_j - \bar g)^2$. A minibatch of $B$ distinct examples is chosen uniformly at random without replacement, and its mean $\hat g$ is used as the gradient estimate. (a) Show that $\hat g$ is unbiased. (b) Prove that

$$\operatorname{Var}(\hat g) = \frac{\sigma^2}{B}\cdot\frac{N - B}{N - 1}.$$

(c) Evaluate the correction factor for $N = 1000$, $B = 100$, and explain what happens when $B = N$.
--- solution
Let $I_j$ indicate that example $j$ is in the batch, so $\hat g = \frac1B\sum_j g_jI_j$.

(a) By symmetry each example is included with probability $B/N$, so $E[\hat g] = \frac1B\sum_j g_j\frac BN = \bar g$.

(b) Let $a_j = g_j - \bar g$, so $\sum_j a_j = 0$ and $\sum_j a_j^2 = N\sigma^2$. Since $\sum_j I_j = B$ is fixed, $\sum_j g_jI_j = \sum_j a_jI_j + B\bar g$, and the constant does not affect the variance. The indicators satisfy $\operatorname{Var}(I_j) = \frac BN\left(1 - \frac BN\right)$ and, for $j \ne k$, $P(I_j = I_k = 1) = \frac{B(B - 1)}{N(N - 1)}$, so $\operatorname{Cov}(I_j, I_k) = \frac{B(B - 1)}{N(N - 1)} - \frac{B^2}{N^2}$. Then

$$\operatorname{Var}\left(\sum_j a_jI_j\right) = \operatorname{Var}(I_1)\sum_j a_j^2 + \operatorname{Cov}(I_1, I_2)\sum_{j \ne k}a_ja_k.$$

Because $\sum_{j \ne k}a_ja_k = \left(\sum_j a_j\right)^2 - \sum_j a_j^2 = -\sum_j a_j^2$, this equals $\left(\operatorname{Var}(I_1) - \operatorname{Cov}(I_1, I_2)\right)N\sigma^2$. The bracket simplifies: the $B^2/N^2$ terms cancel, leaving $\frac BN - \frac{B(B - 1)}{N(N - 1)} = \frac BN\cdot\frac{N - B}{N - 1}$. So $\operatorname{Var}\left(\sum_j a_jI_j\right) = B\sigma^2\frac{N - B}{N - 1}$, and dividing by $B^2$ gives the result. $\blacksquare$

(c) $\frac{N - B}{N - 1} = \frac{900}{999} \approx 0.901$: sampling without replacement removes about 10% of the variance. When $B = N$ the factor is 0: the batch is the whole training set and the gradient is exact. A simulation with $N = 1000$, $B = 100$ gives a ratio of 0.898 to $\sigma^2/B$, consistent with 0.901. This is the **finite population correction** of survey sampling.
:::

# Common mistakes
- Assuming $E[g(X)] = g(E[X])$ for a non-linear $g$, for example $E[X^2] = (E[X])^2$ or $E[1/X] = 1/E[X]$. Jensen's inequality says which way the error goes for convex $g$.
- Thinking linearity of expectation needs independence. It never does. $E[XY] = E[X]E[Y]$ and "variances add" are the results that need independence (or zero covariance).
- Writing $\operatorname{Var}(X - Y) = \operatorname{Var}(X) - \operatorname{Var}(Y)$. Variances of independent variables add whether you add or subtract: $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X, Y)$.
- Adding standard deviations instead of variances.
- Treating zero correlation as independence. $Y = X^2$ with $X$ symmetric is uncorrelated with $X$ but entirely dependent on it.
- Saying the CLT makes the *data* normal. It makes the *sample mean* (or sum) approximately normal.
- Forgetting the $\sqrt n$: thinking twice the data halves the error. It cuts the standard error by a factor of $\sqrt 2$.
- Applying the CLT or the law of large numbers to heavy-tailed data with no finite variance (or mean), or to strongly correlated observations treated as independent.
- Using NumPy's default `ddof=0` when the unbiased sample variance was intended.
- Interpreting a 95% confidence interval as "there is a 95% probability that $\mu$ is in this interval" in the frequentist framework. The 95% describes the procedure over repeated samples.

# Exam technique
- Begin every expectation or variance question by writing what is random, what is fixed, and which independence assumptions you are using.
- For a variance of a combination, write the full expansion including covariances, then cross out the terms that vanish, saying why.
- For "expected number of" questions, define the indicators in words before using them.
- When asked for a sample size, give the inequality, solve it, round **up**, and state which bound or approximation you used.
- In proofs, the move "add and subtract the mean" ($X - \mu = (X - m) + (m - \mu)$) unlocks the variance formula, the MSE decomposition and the $n - 1$ proof. Recognise it.
- Check answers for sense: a variance cannot be negative, a probability bound above 1 is vacuous, and a correlation lies in $[-1, 1]$.

# Board notes
University modules differ in notation more than content. *Mathematics for Machine Learning* writes $\mathbb{E}_X[x]$ and $\mathbb{V}_X[x]$ and uses $\operatorname{Cov}[x, y]$ with square brackets; many statistics courses write $\operatorname{Var}(X)$ and $\sigma^2$. Some texts define the sample covariance matrix with divisor $n$ (MML, for the maximum likelihood estimate) and others with $n - 1$ (most statistics software). Learning theory courses state Hoeffding's inequality one-sided ($e^{-2n\varepsilon^2}$) or two-sided ($2e^{-2n\varepsilon^2}$); check which your course uses. Compared with A level, the new material is covariance matrices, conditional expectation as a random variable, the inequalities, and the limit theorems with proofs.

# Connections
- **Linear algebra for data:** covariance matrices, positive semidefiniteness and $a^\top\Sigma a$ connect to PCA, whose principal components are eigenvectors of $\Sigma$.
- **Information theory: entropy and KL divergence:** entropy and cross-entropy are expectations, and Jensen's inequality proves $D_{\mathrm{KL}} \ge 0$.
- **Optimisation and gradient descent:** stochastic gradient descent relies on the minibatch gradient being an unbiased estimate with variance about $\sigma_g^2/B$.
- **Statistics foundations:** the unit on probability distributions develops the binomial, Poisson and normal families; hypothesis testing and confidence intervals build directly on the CLT and the standard error.
- **Single-cell genomics:** the variance of counts grows with their mean (Poisson and negative binomial), the reason normalisation and variance-stabilising transforms are needed; pseudobulk analysis is the $\sqrt n$ law applied with the right unit of independence (the donor, not the cell).
- **Matrix calculus (next lesson):** maximum likelihood estimates of a mean vector and covariance matrix are found by differentiating with respect to vectors and matrices.

# Summary
- $E[X]$ is the probability-weighted average; LOTUS gives $E[g(X)]$ directly; **linearity holds always**, and indicators turn counting into summing probabilities.
- $\operatorname{Var}(X) = E[X^2] - (E[X])^2$, $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$, and $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$. Covariance is an inner product; correlation is a cosine.
- $\operatorname{Var}(a^\top X) = a^\top\Sigma a \ge 0$, so covariance matrices are positive semidefinite.
- Tower property $E[E[X \mid Y]] = E[X]$; law of total variance: within plus between.
- Markov $P(X \ge a) \le E[X]/a$; Chebyshev $P(|X - \mu| \ge \varepsilon) \le \sigma^2/\varepsilon^2$; Jensen $g(E[X]) \le E[g(X)]$ for convex $g$; Hoeffding gives exponential concentration for bounded variables.
- The sample mean has mean $\mu$ and standard error $\sigma/\sqrt n$; the weak law of large numbers follows from Chebyshev.
- CLT: $\bar X_n \approx N(\mu, \sigma^2/n)$ for large $n$ when the variance is finite; $\pm1.96$ standard errors gives a 95% interval.
- $\text{MSE} = \text{bias}^2 + \text{variance}$; $S^2$ with divisor $n - 1$ is unbiased, but the divisor-$n$ estimator has smaller MSE for normal data.

# Sources
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF at mml-book.com), Chapter 6 (Probability and Distributions): 6.1 construction of a probability space, 6.2 discrete and continuous probabilities, 6.4 summary statistics and independence (means, covariances, sums and affine transformations of random variables, statistical independence, inner products of random variables), 6.5 the Gaussian distribution and mixtures.
- Blitzstein and Hwang, *Introduction to Probability* (2nd edition, CRC Press, 2019), the textbook of Harvard Statistics 110 (course site stat110.hsites.harvard.edu): Chapter 4 (expectation, linearity, indicator random variables, LOTUS, variance), Chapter 7 (joint distributions, covariance and correlation), Chapter 9 (conditional expectation, Adam's law and Eve's law), Chapter 10 (inequalities and limit theorems: Cauchy-Schwarz, Jensen, Markov, Chebyshev, the law of large numbers and the central limit theorem).
- Gilbert Strang, MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing, and Machine Learning* (Spring 2018, MIT OpenCourseWare): the lectures on probability, covariance matrices and the joint distribution, for the matrix view of covariance.
- NumPy documentation for `numpy.var` (the `ddof` argument) and `numpy.random.Generator`. Every code block in this lesson was run in Python 3 with NumPy 2.5 and SciPy 1.18 on simulated data only, and every number in the worked examples, captions and questions was computed and checked.

# Retrieval
Q: State linearity of expectation, and say what it does not require.
A: $E[aX + bY + c] = aE[X] + bE[Y] + c$, for any random variables; it does not require independence.

Q: What is the expectation of an indicator $I_A$?
A: $P(A)$.

Q: Give the computational formula for variance.
A: $\operatorname{Var}(X) = E[X^2] - (E[X])^2$.

Q: What is $\operatorname{Var}(X + Y)$ in general?
A: $\operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.

Q: What is $\operatorname{Var}(a^\top X)$ for a random vector with covariance $\Sigma$, and what does it imply about $\Sigma$?
A: $a^\top\Sigma a$; since it is never negative, $\Sigma$ is positive semidefinite.

Q: State the law of total variance.
A: $\operatorname{Var}(X) = E[\operatorname{Var}(X \mid Y)] + \operatorname{Var}(E[X \mid Y])$: within plus between.

Q: State Markov's and Chebyshev's inequalities.
A: For $X \ge 0$, $P(X \ge a) \le E[X]/a$; for finite variance, $P(|X - \mu| \ge \varepsilon) \le \sigma^2/\varepsilon^2$.

Q: State Jensen's inequality.
A: For convex $g$, $g(E[X]) \le E[g(X)]$; reversed for concave $g$.

Q: What are the mean and standard error of the sample mean of $n$ i.i.d. draws?
A: Mean $\mu$, standard error $\sigma/\sqrt n$.

Q: State the central limit theorem and its key condition.
A: For i.i.d. variables with finite variance, $(\bar X_n - \mu)/(\sigma/\sqrt n)$ converges in distribution to $N(0, 1)$.

Q: State the MSE decomposition.
A: $\operatorname{MSE}(\hat\theta) = \operatorname{bias}(\hat\theta)^2 + \operatorname{Var}(\hat\theta)$.

Q: Why does the sample variance divide by $n - 1$?
A: Deviations from $\bar X$ are too small on average: $E[\sum(X_i - \bar X)^2] = (n - 1)\sigma^2$.

Q: What fraction of points does a bootstrap sample contain, for large $n$?
A: About $1 - e^{-1} \approx 63.2\%$.

# Questions
::: q mcq d1 id=pev-01 sec=1
In supervised learning, the training loss $\frac1n\sum_i\ell(f_w(x_i), y_i)$ is best described as:
- [ ] The risk of the model
- [x] A sample-mean estimate of the risk $E[\ell(f_w(X), Y)]$
- [ ] An upper bound on the risk
- [ ] The variance of the loss
- [ ] The expected loss on the training set's distribution only
--- explanation
The risk is the expected loss over the data-generating distribution. The training loss is a sample mean of losses, so it estimates that expectation (and, once $w$ has been fitted to the same data, tends to underestimate it). It is not the risk itself, it is not a guaranteed bound, and it is a mean, not a variance.
:::

::: q numeric d1 id=pev-02 sec=2 answer=1.4 tol=0.001
A random variable takes the values 0, 1 and 3 with probabilities 0.2, 0.5 and 0.3. Find $E[X]$.
--- explanation
$E[X] = 0 \times 0.2 + 1 \times 0.5 + 3 \times 0.3 = 0.5 + 0.9 = 1.4$.
:::

::: q numeric d2 id=pev-03 sec=3 answer=11.16 tol=0.01
For the random variable in the previous question, find $\operatorname{Var}(3X - 2)$.
--- explanation
$E[X^2] = 1 \times 0.5 + 9 \times 0.3 = 3.2$, so $\operatorname{Var}(X) = 3.2 - 1.4^2 = 1.24$. Then $\operatorname{Var}(3X - 2) = 9 \times 1.24 = 11.16$. The $-2$ has no effect on the variance.
:::

::: q numeric d2 id=pev-04 sec=2 answer=368 tol=1
1,000 items are hashed independently and uniformly into 1,000 buckets. To the nearest whole number, what is the expected number of empty buckets?
--- explanation
Bucket $j$ is empty with probability $(1 - 1/1000)^{1000} \approx 0.3677$. By linearity over 1,000 indicators the expectation is $1000 \times 0.3677 \approx 367.7$, so 368. Independence of the indicators is not needed (and they are not independent).
:::

::: q mcq d2 id=pev-05 sec=2 kind=detail
Which statement about linearity of expectation is correct?
- [ ] It requires the variables to be independent
- [ ] It requires the variables to be uncorrelated
- [x] It holds for any random variables with finite expectations
- [ ] It holds only for discrete random variables
- [ ] It holds for sums but not for differences
--- explanation
$E[aX + bY] = aE[X] + bE[Y]$ follows from the linearity of sums and integrals, with no assumption about dependence. Independence is what is needed for $E[XY] = E[X]E[Y]$. It holds for continuous variables and for any signs of $a$ and $b$.
:::

::: q mcq d1 id=pev-06 sec=2 kind=detail
Which distribution is the standard example of a symmetric distribution with no mean, so that sample averages never settle down?
- [ ] The uniform distribution
- [ ] The exponential distribution
- [x] The Cauchy distribution
- [ ] The Poisson distribution
- [ ] The standard normal distribution
--- explanation
The Cauchy density $\frac{1}{\pi(1 + x^2)}$ has $\int |x| f(x)\,dx = \infty$, so it has no mean, and the mean of $n$ Cauchy draws is again Cauchy. The other four all have finite means and variances.
:::

::: q numeric d2 id=pev-07 sec=3 answer=10 tol=0.001
$X$ and $Y$ have standard deviations 2 and 3 and correlation 0.25. Find $\operatorname{Var}(X - Y)$.
--- explanation
$\operatorname{Cov}(X, Y) = 0.25 \times 2 \times 3 = 1.5$. $\operatorname{Var}(X - Y) = 4 + 9 - 2 \times 1.5 = 10$. Subtracting still adds the variances; only the covariance term changes sign.
:::

::: q mcq d2 id=pev-08 sec=3 kind=detail
$X$ is uniform on $\{-1, 0, 1\}$ and $Y = X^2$. Which is true?
- [ ] $X$ and $Y$ are independent and uncorrelated
- [x] $X$ and $Y$ are uncorrelated but not independent
- [ ] $X$ and $Y$ are independent but correlated
- [ ] $X$ and $Y$ have correlation 1
- [ ] Their covariance is undefined
--- explanation
$E[XY] = E[X^3] = 0$ and $E[X] = 0$, so the covariance is 0. But $Y$ is a function of $X$ ($P(Y = 0 \mid X = 0) = 1 \ne P(Y = 0) = 1/3$), so they are dependent. Correlation detects only linear association. The correlation is 0, not 1, and it is defined because both variances are positive.
:::

::: q numeric d2 id=pev-09 sec=3 answer=3.2 tol=0.001
A random vector has $\operatorname{Var}(X_1) = 4$, $\operatorname{Var}(X_2) = 1$ and $\operatorname{Cov}(X_1, X_2) = 1.2$. Find $\operatorname{Var}(X_1 - 2X_2)$.
--- explanation
With $a = (1, -2)$, $a^\top\Sigma a = 1 \times 4 + 4 \times 1 + 2 \times (1)(-2)(1.2) = 4 + 4 - 4.8 = 3.2$.
:::

::: q numeric d1 id=pev-10 sec=4 answer=16 tol=0.001
40% of a population is in group A, with mean 10, and 60% in group B, with mean 20. Find the overall mean.
--- explanation
Tower property: $E[X] = 0.4 \times 10 + 0.6 \times 20 = 4 + 12 = 16$.
:::

::: q numeric d2 id=pev-11 sec=4 answer=10 tol=0.001
Two equally likely groups have means 0 and 6 and both have variance 1. Find the variance of a value drawn from the combined population.
--- explanation
Within: $E[\operatorname{Var}(X \mid G)] = 1$. Between: the group mean is 0 or 6 with probability $\frac12$ each, so its variance is $\frac12 \times 9 + \frac12 \times 9 = 9$ (each mean is 3 away from the overall mean 3). Total $1 + 9 = 10$.
:::

::: q numeric d1 id=pev-12 sec=5 answer=0.2 tol=0.001
A non-negative random variable has mean 2. What is the best upper bound Markov's inequality gives for $P(X \ge 10)$?
--- explanation
$P(X \ge 10) \le E[X]/10 = 2/10 = 0.2$.
:::

::: q mcq d2 id=pev-13 sec=5 kind=detail
Chebyshev's inequality says that, for any distribution with finite variance, the proportion of probability at least 4 standard deviations from the mean is at most:
- [ ] 0.25
- [ ] 0.0027
- [x] 0.0625
- [ ] 0.125
- [ ] 0.0456
--- explanation
$1/k^2 = 1/16 = 0.0625$. 0.25 is the bound for $k = 2$; 0.0456 is the normal figure for 2 standard deviations; 0.0027 is the normal figure for 3 (and the normal figure for 4 is only about 0.00006). 0.125 confuses $1/k^2$ with $1/(2k)$.
:::

::: q mcq d2 id=pev-14 sec=5
For a positive random variable $X$ that is not constant, which inequality is guaranteed by Jensen's inequality?
- [ ] $E[\ln X] > \ln E[X]$
- [x] $E[\ln X] < \ln E[X]$
- [ ] $E[X^2] < (E[X])^2$
- [ ] $E[1/X] < 1/E[X]$
- [ ] $E[e^X] < e^{E[X]}$
--- explanation
$\ln$ is concave, so $E[\ln X] \le \ln E[X]$, strictly when $X$ is not constant. The other three options state the wrong direction for convex functions: $x^2$, $1/x$ (for $x > 0$) and $e^x$ are convex, so $E[g(X)] \ge g(E[X])$ for each.
:::

::: q numeric d3 id=pev-15 sec=5 answer=738 tol=0
Test losses lie in $[0, 1]$ and are independent. Using the two-sided Hoeffding inequality, what is the smallest number of test points that guarantees $P(|\bar X - \mu| \ge 0.05) \le 0.05$?
--- explanation
Need $2e^{-2n(0.05)^2} \le 0.05$, so $n \ge \ln(40)/(2 \times 0.0025) = 737.78$, and rounding up gives 738.
:::

::: q numeric d2 id=pev-16 sec=6 answer=40000 tol=0
A Monte Carlo estimate from 2,500 draws has standard error 0.02. How many draws give standard error 0.005?
--- explanation
The standard error is proportional to $1/\sqrt n$. Dividing it by 4 needs $4^2 = 16$ times the draws: $16 \times 2500 = 40{,}000$.
:::

::: q mcq d2 id=pev-17 sec=6 kind=detail
The proof of the weak law of large numbers given in this lesson uses which two ingredients?
- [ ] Jensen's inequality and the tower property
- [x] $\operatorname{Var}(\bar X_n) = \sigma^2/n$ and Chebyshev's inequality
- [ ] The central limit theorem and Markov's inequality applied to $\bar X_n$
- [ ] Hoeffding's inequality and bounded variables
- [ ] Moment generating functions and a Taylor expansion
--- explanation
Independence gives $\operatorname{Var}(\bar X_n) = \sigma^2/n$; Chebyshev turns that into $P(|\bar X_n - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2) \to 0$. The MGF argument is the CLT sketch; Hoeffding needs boundedness the weak law does not; Jensen and the tower property are not used.
:::

::: q numeric d3 id=pev-18 sec=6 answer=0.55 tol=0.001
An ensemble averages 10 models whose predictions each have variance 1 and pairwise correlation 0.5. What is the variance of the averaged prediction?
--- explanation
$\rho\sigma^2 + \frac{1 - \rho}{M}\sigma^2 = 0.5 + 0.5/10 = 0.55$. However many models you add, the variance cannot fall below $\rho\sigma^2 = 0.5$.
:::

::: q numeric d2 id=pev-19 sec=7 answer=0.0228 tol=0.0005
A quantity has mean 50 and standard deviation 10. Using the central limit theorem, estimate the probability that the mean of 100 independent measurements exceeds 52.
--- explanation
The standard error is $10/\sqrt{100} = 1$, so $P(\bar X > 52) \approx P(Z > 2) \approx 0.0228$.
:::

::: q mcq d2 id=pev-20 sec=7 kind=detail
Which condition is essential for the classical central limit theorem in this lesson?
- [ ] Each $X_i$ is normally distributed
- [ ] Each $X_i$ is symmetric about its mean
- [x] The $X_i$ are i.i.d. with finite variance
- [ ] $n \ge 30$
- [ ] The $X_i$ are bounded
--- explanation
The theorem needs independence, identical distribution (in this version) and finite variance. It assumes nothing about shape: if the $X_i$ were already normal there would be nothing to prove. "$n \ge 30$" is a rule of thumb about when the approximation is good, not a condition of the limit theorem. Boundedness is needed for Hoeffding, not for the CLT.
:::

::: q numeric d2 id=pev-21 sec=7 answer=0.0392 tol=0.0005
A classifier is correct on 320 of 400 independent test images. What is the half-width of the approximate 95% confidence interval for its true accuracy?
--- explanation
$\hat p = 0.8$, standard error $\sqrt{0.8 \times 0.2/400} = 0.02$, half-width $1.96 \times 0.02 = 0.0392$, so the interval is about $0.80 \pm 0.04$.
:::

::: q mcq d1 id=pev-22 sec=7
A histogram of a million draws from an exponential distribution will look:
- [ ] Approximately normal, by the central limit theorem
- [x] Exponential: the CLT is about the distribution of the mean, not of the data
- [ ] Uniform, by the law of large numbers
- [ ] Like a Cauchy distribution
- [ ] Symmetric about the mean
--- explanation
The law of large numbers makes the histogram close to the true exponential density. The CLT describes how the *sample mean* varies across repeated samples. The data keep their skewed shape.
:::

::: q numeric d2 id=pev-23 sec=8 answer=-0.5 tol=0.001
For an i.i.d. sample of size 10 with variance 5, what is the bias of the estimator $\frac1n\sum(X_i - \bar X)^2$?
--- explanation
Its expectation is $\frac{n - 1}{n}\sigma^2 = 0.9 \times 5 = 4.5$, so the bias is $4.5 - 5 = -0.5$, which is $-\sigma^2/n$.
:::

::: q numeric d1 id=pev-24 sec=8 answer=0.25 tol=0.001
An estimator has bias 0.3 and variance 0.16. What is its mean squared error?
--- explanation
$\text{MSE} = 0.3^2 + 0.16 = 0.09 + 0.16 = 0.25$.
:::

::: q mcq d2 id=pev-25 sec=8 kind=detail
Which statement about $S = \sqrt{S^2}$, where $S^2$ is the unbiased sample variance, is correct?
- [ ] $S$ is unbiased for $\sigma$ because $S^2$ is unbiased for $\sigma^2$
- [x] $S$ underestimates $\sigma$ on average, by Jensen's inequality
- [ ] $S$ overestimates $\sigma$ on average, by Jensen's inequality
- [ ] $S$ is unbiased only for normal data
- [ ] $S$ is not consistent
--- explanation
$\sqrt{\cdot}$ is concave, so $E[S] \le \sqrt{E[S^2]} = \sigma$, strictly unless $S$ is constant. Unbiasedness does not pass through non-linear functions. $S$ is still consistent, because its bias and variance both vanish as $n$ grows.
:::

::: q mcq d1 id=pev-26 sec=9 kind=detail
In NumPy, `np.var(x)` with no other arguments computes:
- [x] The variance with divisor $n$ (`ddof=0`)
- [ ] The variance with divisor $n - 1$ (`ddof=1`)
- [ ] The standard deviation
- [ ] The standard error of the mean
- [ ] The same value as pandas' `Series.var()` by default
--- explanation
NumPy defaults to `ddof=0`, divisor $n$. Pass `ddof=1` for the unbiased $S^2$. pandas defaults to `ddof=1`, so the two libraries disagree by default.
:::

::: q numeric d2 id=pev-27 sec=9 answer=0.0008 tol=0.0002
A simulation estimates a probability near 0.138 from 200,000 independent replicates. To one significant figure, what is the Monte Carlo standard error of the estimate?
--- explanation
$\sqrt{0.138 \times 0.862/200000} \approx 0.00077$, so about 0.0008. A discrepancy of 0.0003 from the exact value is well within one standard error.
:::

::: q mcq d2 id=pev-28 sec=10
An exam asks for the number of simulations needed to estimate a probability to within 0.01 "with certainty of at least 95%". Which method matches the wording best?
- [ ] The CLT, because $n$ will be large
- [x] A guaranteed bound such as Chebyshev or Hoeffding, stating which is used
- [ ] Markov's inequality on the estimate itself
- [ ] Jensen's inequality
- [ ] The law of total variance
--- explanation
"With certainty of at least" asks for a guarantee, which the CLT (an approximation) does not give. Chebyshev or Hoeffding provide one; say which and why. Markov applied to the estimate ignores the variance and gives a poor bound; Jensen and Eve's law do not bound tail probabilities.
:::

::: q written d2 id=pev-29 sec=3 marks=5
Prove that $\operatorname{Var}(X) = E[X^2] - (E[X])^2$, and hence show that for independent $X$ and $Y$, $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$.
--- markscheme
- M1 Expands $E[(X - \mu)^2]$ as $E[X^2 - 2\mu X + \mu^2]$.
- A1 Uses linearity with $\mu$ constant to reach $E[X^2] - \mu^2$.
- M1 Writes $\operatorname{Var}(X - Y) = E[(X - Y)^2] - (E[X] - E[Y])^2$ or expands about the means.
- M1 Uses independence to give $E[XY] = E[X]E[Y]$ (so the covariance is zero).
- A1 Reaches $\operatorname{Var}(X) + \operatorname{Var}(Y)$, with the cross term correctly vanishing.
--- model
Let $\mu = E[X]$. $\operatorname{Var}(X) = E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2] = E[X^2] - 2\mu E[X] + \mu^2 = E[X^2] - \mu^2$, by linearity, since $\mu$ is a constant.

Then $\operatorname{Var}(X - Y) = E[(X - Y)^2] - (E[X] - E[Y])^2 = E[X^2] - 2E[XY] + E[Y^2] - (E[X])^2 + 2E[X]E[Y] - (E[Y])^2$. By independence, $E[XY] = E[X]E[Y]$, so the two middle terms cancel, leaving $(E[X^2] - (E[X])^2) + (E[Y^2] - (E[Y])^2) = \operatorname{Var}(X) + \operatorname{Var}(Y)$.
--- explanation
The key mark is using independence for $E[XY] = E[X]E[Y]$, and noticing that the cross term carries a minus sign that cancels, so variances add even for a difference.
:::

::: q written d3 id=pev-30 sec=8 marks=6
Let $X_1, \dots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2$. Prove that $S^2 = \frac{1}{n - 1}\sum_i(X_i - \bar X)^2$ is an unbiased estimator of $\sigma^2$, and explain in one sentence why the divisor is not $n$.
--- markscheme
- M1 Writes $X_i - \bar X = (X_i - \mu) - (\bar X - \mu)$.
- A1 Obtains $\sum(X_i - \bar X)^2 = \sum(X_i - \mu)^2 - n(\bar X - \mu)^2$, using $\sum(X_i - \mu) = n(\bar X - \mu)$.
- B1 $E[\sum(X_i - \mu)^2] = n\sigma^2$.
- B1 $E[(\bar X - \mu)^2] = \operatorname{Var}(\bar X) = \sigma^2/n$, citing independence.
- A1 Concludes $E[\sum(X_i - \bar X)^2] = (n - 1)\sigma^2$, so $E[S^2] = \sigma^2$.
- E1 Explains that deviations from $\bar X$ are systematically smaller than from $\mu$ (or that one degree of freedom is used estimating $\mu$).
--- model
Write $X_i - \bar X = (X_i - \mu) - (\bar X - \mu)$. Squaring and summing, $\sum_i(X_i - \bar X)^2 = \sum_i(X_i - \mu)^2 - 2(\bar X - \mu)\sum_i(X_i - \mu) + n(\bar X - \mu)^2$. Since $\sum_i(X_i - \mu) = n(\bar X - \mu)$, this is $\sum_i(X_i - \mu)^2 - n(\bar X - \mu)^2$. Taking expectations: $E[(X_i - \mu)^2] = \sigma^2$ for each $i$, giving $n\sigma^2$; and, by independence, $E[(\bar X - \mu)^2] = \operatorname{Var}(\bar X) = \sigma^2/n$, giving $n \times \sigma^2/n = \sigma^2$. So $E[\sum(X_i - \bar X)^2] = (n - 1)\sigma^2$ and $E[S^2] = \sigma^2$. The divisor is $n - 1$ because $\bar X$ is fitted to the same data, so the deviations from it are too small on average by a total of $\sigma^2$.
--- explanation
The identity in the second mark is the heart of the proof; most lost marks come from not justifying $\operatorname{Var}(\bar X) = \sigma^2/n$ by independence.
:::

::: q written d3 id=pev-31 sec=6 marks=6
Stochastic gradient descent estimates the full gradient $\bar g = \frac1N\sum_j g_j$ (one coordinate) by the mean $\hat g$ of a minibatch of $B$ examples drawn uniformly **with** replacement. (a) Show that $\hat g$ is unbiased. (b) Show that $\operatorname{Var}(\hat g) = \sigma^2/B$, where $\sigma^2$ is the population variance of the $g_j$. (c) Using Chebyshev's inequality, find a batch size that guarantees $P(|\hat g - \bar g| \ge 0.5) \le 0.1$ when $\sigma^2 = 4$, and say whether the CLT would suggest a smaller one.
--- markscheme
- M1 Each draw $G_k$ is uniform on $\{g_1, \dots, g_N\}$, so $E[G_k] = \bar g$.
- A1 $E[\hat g] = \bar g$ by linearity.
- M1 Draws with replacement are independent with $\operatorname{Var}(G_k) = \sigma^2$.
- A1 $\operatorname{Var}(\hat g) = \sigma^2/B$ by scaling and adding variances.
- M1 Sets $\sigma^2/(B \times 0.25) \le 0.1$.
- A1 $B \ge 160$; the CLT suggests a smaller batch, about $B \ge (1.645 \times 2/0.5)^2 \approx 43.3$, so 44.
--- model
(a) Each sampled gradient $G_k$ is one of the $g_j$ with probability $1/N$, so $E[G_k] = \frac1N\sum_j g_j = \bar g$, and $E[\hat g] = \frac1B\sum_k E[G_k] = \bar g$.

(b) With replacement the $G_k$ are i.i.d. with variance $\frac1N\sum_j(g_j - \bar g)^2 = \sigma^2$. So $\operatorname{Var}(\hat g) = \frac{1}{B^2}\cdot B\sigma^2 = \sigma^2/B$.

(c) Chebyshev: $P(|\hat g - \bar g| \ge 0.5) \le \dfrac{4/B}{0.25} = \dfrac{16}{B} \le 0.1$ when $B \ge 160$. The CLT approximation needs $P(|Z| \ge 0.5\sqrt B/2) \le 0.1$, that is $0.25\sqrt B \ge 1.645$, so $B \ge 43.3$, about 44: much smaller, because it uses the normal shape rather than a worst-case bound.
--- explanation
This is the law of large numbers applied to the optimiser itself. Part (c) shows the usual gap between a guarantee (Chebyshev) and an approximation (CLT).
:::
