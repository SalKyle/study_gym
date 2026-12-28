---
id: ds.mathematics-for-machine-learning.information-theory-entropy-and-kl-divergence
title: Information theory: entropy and KL divergence
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Define the information content (surprisal) of an outcome, justify the logarithm from simple requirements, and convert between bits and nats.
- Define entropy, compute it, and prove that $0 \le H(X) \le \log K$ with equality exactly for certain and for uniform distributions.
- Explain entropy as the limit of lossless compression: prefix codes, the Kraft inequality, Huffman coding and the bound $H \le \bar L < H + 1$.
- Compute joint and conditional entropy, prove the chain rule, and compute mutual information and information gain.
- Define cross-entropy and the Kullback-Leibler divergence, prove Gibbs' inequality, and explain why KL is not a distance.
- Show that minimising cross-entropy loss is maximum likelihood, and explain the difference between forward and reverse KL (mass-covering and mode-seeking).
- Derive the differential entropy of a Gaussian and the KL divergence between two Gaussians, including the KL term of a variational autoencoder such as scVI.
- Derive maximum-entropy distributions with Lagrange multipliers, and compute every quantity stably in Python.

# Prerequisites
- Discrete and continuous probability: distributions, expectation, joint, marginal and conditional probabilities, independence.
- Logarithms and the inequality $\ln x \le x - 1$ (the tangent line at $x = 1$ lies above the concave curve $\ln x$).
- Lagrange multipliers, from the lesson on optimisation and gradient descent.
- Basic Python with NumPy and SciPy.

# Why information theory belongs in data science
Claude Shannon founded information theory in 1948 to answer an engineering question: how many binary digits does it take to send a message reliably? His answer introduced a single number, **entropy**, that measures how uncertain a random quantity is. Within a few decades the same ideas had become part of the everyday language of statistics and machine learning. You will meet them constantly:

- **Classification losses.** The loss used to train logistic regression and almost every neural network classifier is **cross-entropy**. Minimising it is exactly maximum likelihood.
- **Decision trees.** A tree chooses the split with the greatest **information gain**, the drop in entropy of the labels.
- **Feature selection and dependence.** **Mutual information** measures how much knowing one variable tells you about another, including non-linear relationships that correlation misses.
- **Variational inference and generative models.** A variational autoencoder (VAE) is trained by maximising a bound whose penalty term is a **KL divergence**. scVI, the standard deep generative model for single-cell RNA-seq counts, is a VAE of this kind.
- **Embeddings.** t-SNE places points so as to minimise a KL divergence between neighbour probabilities in high and low dimensions, and its "perplexity" is $2^{H}$. UMAP minimises a cross-entropy between two fuzzy neighbour graphs.
- **Model comparison and monitoring.** KL divergence measures how far a model's predictions are from reality, how much a data distribution has shifted, and it underlies the Akaike information criterion.

The whole subject rests on one idea, which this lesson builds carefully: **the information in an outcome is the logarithm of how surprising it is**, and everything else is an average of that. This lesson follows the treatment in Chapter 3 of Goodfellow, Bengio and Courville's *Deep Learning* (section 3.13) and the information theory section of *Dive into Deep Learning*, with the proofs that university modules expect.

Pause and predict: a fair coin and a coin that lands heads 99% of the time are each tossed once. Before you know any formulas, which outcome carries more "news": heads on the fair coin, or tails on the biased coin? Which coin is more uncertain before it is tossed?

# Surprisal: measuring information in an outcome
**What we want.** Suppose an event has probability $p$. We want a number $I(p)$, its **information content** or **surprisal**, that measures how much you learn when it happens. Three requirements are natural.

1. **Certain events carry no information**: $I(1) = 0$.
2. **Rarer events carry more**: $I$ is decreasing in $p$.
3. **Information from independent events adds**: if $A$ and $B$ are independent, learning both should give $I(P(A)P(B)) = I(P(A)) + I(P(B))$.

**The logarithm is forced.** Requirement 3 says $I(pq) = I(p) + I(q)$. Write $p = e^{-s}$ and define $g(s) = I(e^{-s})$ for $s \ge 0$; the requirement becomes $g(s + t) = g(s) + g(t)$, Cauchy's functional equation. For a monotone function its only solutions are $g(s) = cs$. (Sketch: additivity gives $g(ns) = ng(s)$ and then $g(s) = cs$ for every rational $s$; monotonicity squeezes the irrational values between rational ones.) So $I(p) = -c\ln p$ with $c > 0$ by requirement 2. The constant just chooses a unit:

$$I(p) = -\log_b p = \log_b\frac1p.$$

- Base 2 gives **bits** (also called shannons). An event of probability $1/2$ carries 1 bit; one of probability $1/8$ carries 3 bits.
- Base $e$ gives **nats**. Machine learning code uses natural logarithms, so losses are in nats.
- Converting: $1$ nat $= 1/\ln 2 \approx 1.4427$ bits, and $1$ bit $= \ln 2 \approx 0.6931$ nats.

**Why bits make sense.** If an outcome has probability $2^{-k}$, it is one of $2^k$ equally likely possibilities, and identifying one of $2^k$ possibilities takes exactly $k$ yes-or-no questions (halve the possibilities each time). Surprisal in bits is the number of binary questions an outcome answers.

**The coin.** Heads on a fair coin carries $\log_2 2 = 1$ bit. On a coin with $P(\text{heads}) = 0.99$, heads carries $\log_2(1/0.99) \approx 0.0145$ bits (almost no news), and tails carries $\log_2 100 \approx 6.64$ bits (big news). Rare outcomes are informative, but they are rare: what matters for the coin as a whole is the average.

Pause and predict: what is the surprisal, in bits, of rolling a six on a fair die? Of rolling a six twice in a row?

# Entropy
**Definition.** The entropy of a discrete random variable $X$ with probabilities $p_1, \dots, p_K$ is its expected surprisal:

$$H(X) = \mathbb{E}\Big[\log\frac{1}{p(X)}\Big] = -\sum_{k=1}^K p_k\log p_k,$$

with the convention $0\log 0 = 0$ (justified by $\lim_{p\to0}p\log p = 0$: impossible outcomes contribute nothing). Entropy depends only on the probabilities, not on the values: relabelling the outcomes does not change it.

**Examples.**

- A fair coin: $H = -2 \times \frac12\log_2\frac12 = 1$ bit.
- A fair die: $H = \log_2 6 \approx 2.585$ bits.
- Probabilities $(\frac12, \frac14, \frac18, \frac18)$: $H = \frac12(1) + \frac14(2) + \frac18(3) + \frac18(3) = 1.75$ bits.
- A coin with $P(\text{heads}) = 0.1$: $H = -0.1\log_2 0.1 - 0.9\log_2 0.9 \approx 0.469$ bits.

**The binary entropy function.** For a Bernoulli variable with $P(1) = p$, write $H_b(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$. It is 0 at $p = 0$ and $p = 1$, symmetric about $\frac12$, and reaches its maximum of 1 bit at $p = \frac12$. Its derivative is $H_b'(p) = \log_2\frac{1 - p}{p}$, which is zero only at $p = \frac12$, and $H_b''(p) = -\frac{1}{p(1 - p)\ln 2} < 0$, so it is strictly concave.

::: viz plot x=0.01:0.99 y=0:1.1 | The binary entropy $H_b(x)$ in bits against the probability $x$ of a 1, with a flat line at the entropy of the chosen p. Drag p: the line touches the curve at $x = p$ and at $x = 1 - p$, because swapping the labels does not change the uncertainty. Find the p that pushes the line to its highest (0.5, giving 1 bit), then notice how slowly the curve falls near the top: $H_b(0.25) \approx 0.811$ bits, so a 3-to-1 coin is still more than 80% as uncertain as a fair one.
y = -(x*ln(x) + (1 - x)*ln(1 - x))/ln(2)
y = -(p*ln(p) + (1 - p)*ln(1 - p))/ln(2)
param p = 0.1 [0.01, 0.99]
:::

**Bounds: $0 \le H(X) \le \log K$.**

*Lower bound.* Every term $-p_k\log p_k$ is non-negative because $0 \le p_k \le 1$. The sum is zero only if every term is zero, that is every $p_k$ is 0 or 1: the outcome is certain.

*Upper bound.* Using $\ln x \le x - 1$ (with equality only at $x = 1$), work in nats:

$$H(X) - \ln K = \sum_k p_k\ln\frac{1}{p_k} - \sum_k p_k\ln K = \sum_k p_k\ln\frac{1}{Kp_k} \le \sum_k p_k\Big(\frac{1}{Kp_k} - 1\Big) = \sum_{k:\,p_k>0}\frac1K - 1 \le 0,$$

where the sums run over outcomes with $p_k > 0$. Equality requires $Kp_k = 1$ for every such $k$ and all $K$ outcomes present: the uniform distribution. $\blacksquare$ So entropy measures spread: zero when you know the answer, largest when every outcome is equally likely. A distribution over $K$ outcomes with entropy $H$ bits is "as uncertain as" a uniform choice among $2^H$ outcomes; this number is the **perplexity**, used to report language model quality and as the main tuning parameter of t-SNE.

**Concavity.** Entropy is a concave function of the probability vector: mixing two distributions gives at least the average of their entropies, $H(\theta p + (1 - \theta)q) \ge \theta H(p) + (1 - \theta)H(q)$. Mixing never reduces uncertainty.

Pause and predict: which has higher entropy, a fair die or the distribution $(0.5, 0.1, 0.1, 0.1, 0.1, 0.1)$? Which has higher entropy, the second one or a fair coin?

# Entropy as the limit of compression
The deepest meaning of entropy is operational: **it is the smallest average number of bits per symbol needed to encode outcomes without loss.** This section proves the two halves of that statement for symbol-by-symbol codes.

**Prefix codes.** A code assigns a binary codeword to each outcome. It is a **prefix code** if no codeword is the beginning of another, so a stream of codewords can be decoded left to right without separators. For example $\{0, 10, 110, 111\}$ is a prefix code; $\{0, 01, 11\}$ is not ($0$ begins $01$). A prefix code is a binary tree in which the codewords are leaves.

**The Kraft inequality.** A prefix code with codeword lengths $\ell_1, \dots, \ell_K$ exists if and only if

$$\sum_{k=1}^K 2^{-\ell_k} \le 1.$$

*Proof of necessity.* Let $\ell_{\max}$ be the longest length. In the complete binary tree of depth $\ell_{\max}$ there are $2^{\ell_{\max}}$ leaves at the bottom. A codeword of length $\ell_k$ is a node whose subtree contains $2^{\ell_{\max} - \ell_k}$ of those bottom leaves, and because no codeword is a prefix of another, these subtrees do not overlap. So $\sum_k 2^{\ell_{\max} - \ell_k} \le 2^{\ell_{\max}}$; divide by $2^{\ell_{\max}}$. *Sufficiency* works by assigning codewords in order of increasing length, always taking the leftmost free node, which never runs out while the sum stays at most 1. $\blacksquare$ Think of $2^{-\ell}$ as the share of a budget of 1 that a codeword of length $\ell$ uses up: short codewords are expensive.

**Lower bound: $\bar L \ge H$.** Let a prefix code have lengths $\ell_k$ and expected length $\bar L = \sum_k p_k\ell_k$. Define $q_k = 2^{-\ell_k}/S$ where $S = \sum_j 2^{-\ell_j} \le 1$. Then $\ell_k = \log_2\frac{1}{q_k} - \log_2 S$ and

$$\bar L - H = \sum_k p_k\log_2\frac{p_k}{q_k} - \log_2 S \ge 0,$$

because the first sum is a KL divergence, which is non-negative (Gibbs' inequality, proved in the section on KL below), and $-\log_2 S \ge 0$ since $S \le 1$. Equality needs $p_k = 2^{-\ell_k}$: the probabilities must be powers of $\frac12$. $\blacksquare$

**Upper bound: a code with $\bar L < H + 1$ exists.** Choose $\ell_k = \lceil\log_2(1/p_k)\rceil$ (the **Shannon code**). Then $2^{-\ell_k} \le p_k$, so the Kraft sum is at most $\sum p_k = 1$ and a prefix code with these lengths exists. And $\ell_k < \log_2(1/p_k) + 1$, so $\bar L < H + 1$. $\blacksquare$ Encoding blocks of $n$ symbols at once shrinks the overhead to under $1/n$ bit per symbol, which gives Shannon's **source coding theorem**: the best achievable rate is exactly $H$ bits per symbol.

**Huffman coding.** The optimal prefix code (smallest $\bar L$) is built by Huffman's algorithm: repeatedly merge the two least probable items into one node whose probability is their sum, until one node remains; then read codewords off the tree, 0 for one branch and 1 for the other.

::: viz steps | Huffman coding of four symbols A, B, C, D with probabilities 0.4, 0.3, 0.2, 0.1. Before each step, predict which two items will be merged.
Start with four nodes: A 0.4, B 0.3, C 0.2, D 0.1. The entropy is $-\sum p\log_2 p \approx 1.846$ bits, so no prefix code can average fewer bits than that.
--- step
Merge the two smallest, C (0.2) and D (0.1), into a node CD with probability 0.3. Remaining: A 0.4, B 0.3, CD 0.3.
--- step
Merge the two smallest, B (0.3) and CD (0.3), into BCD with probability 0.6. (A tie between B and CD would not change the expected length.) Remaining: A 0.4, BCD 0.6.
--- step
Merge A and BCD into the root. Reading 0 for left and 1 for right: A = 0, B = 10, C = 110, D = 111. The lengths 1, 2, 3, 3 satisfy Kraft with equality: $\frac12 + \frac14 + \frac18 + \frac18 = 1$.
--- step
Expected length: $0.4(1) + 0.3(2) + 0.2(3) + 0.1(3) = 1.9$ bits per symbol, between $H \approx 1.846$ and $H + 1$. A fixed-length code would need 2 bits. The gap of about 0.054 bits exists because the probabilities are not powers of $\frac12$; for $(\frac12, \frac14, \frac18, \frac18)$ the same code achieves exactly $H = 1.75$.
:::

**Why this matters for data science.** Compression and prediction are the same problem: a model that assigns probability $q$ to what actually happens can encode it in about $\log_2(1/q)$ bits. A better predictive model is a better compressor, and the average code length of the data under a model is exactly the cross-entropy loss. Keep this in mind for the sections on cross-entropy.

Pause and predict: an alphabet has 8 equally likely symbols. What does Huffman coding give, and how does it compare with the entropy?

# Joint and conditional entropy
**Joint entropy.** For two discrete variables with joint probabilities $p(x, y)$,

$$H(X, Y) = -\sum_{x,y}p(x, y)\log p(x, y).$$

It is just the entropy of the pair treated as one variable.

**Conditional entropy.** The uncertainty left in $Y$ once you know $X$ is the average, over values of $X$, of the entropy of the conditional distribution:

$$H(Y \mid X) = \sum_x p(x)\,H(Y \mid X = x) = -\sum_{x,y}p(x, y)\log p(y \mid x).$$

Note the order of operations: compute the entropy of $Y$ within each slice $X = x$, then average with weights $p(x)$. It is **not** the entropy of some single distribution called $p(y \mid x)$.

**The chain rule.** $H(X, Y) = H(X) + H(Y \mid X)$.

*Proof.* Since $p(x, y) = p(x)p(y \mid x)$, $\log p(x, y) = \log p(x) + \log p(y \mid x)$. Take $-\mathbb{E}$ of both sides: $H(X, Y) = -\mathbb{E}[\log p(X)] - \mathbb{E}[\log p(Y \mid X)] = H(X) + H(Y \mid X)$. $\blacksquare$

In words: the uncertainty of the pair is the uncertainty of the first plus the remaining uncertainty of the second. The rule extends to any number of variables, $H(X_1, \dots, X_n) = \sum_i H(X_i \mid X_1, \dots, X_{i-1})$.

**Conditioning reduces entropy, on average.** $H(Y \mid X) \le H(Y)$, with equality if and only if $X$ and $Y$ are independent. (This follows from the next section: the difference is the mutual information, which is a KL divergence and so non-negative.) A single observed value can increase uncertainty, $H(Y \mid X = x) > H(Y)$ is possible, but the average cannot. Consequences: $H(X, Y) \le H(X) + H(Y)$, with equality exactly under independence.

**A worked table.** Let $X$ be the weather (rain or dry) and $Y$ whether a commuter carries an umbrella:

| | umbrella | none | total |
|---|---|---|---|
| rain | 0.3 | 0.1 | 0.4 |
| dry | 0.1 | 0.5 | 0.6 |
| total | 0.4 | 0.6 | 1 |

Then $H(X) = H(Y) = H_b(0.4) \approx 0.971$ bits, $H(X, Y) \approx 1.685$ bits, and $H(Y \mid X) = 0.4H_b(0.75) + 0.6H_b(\frac56) \approx 0.4(0.811) + 0.6(0.650) \approx 0.715$ bits. Check the chain rule: $0.971 + 0.715 = 1.686$, matching $H(X, Y)$ to rounding. Knowing the weather cuts the uncertainty about the umbrella from 0.971 to 0.715 bits. Worked example 2 completes this table.

Pause and predict: if $Y$ is a deterministic function of $X$ (say $Y = X^2$), what is $H(Y \mid X)$? Is $H(X \mid Y)$ necessarily zero too?

# Mutual information
**Definition.** The mutual information between $X$ and $Y$ is the reduction in uncertainty about one from learning the other:

$$I(X; Y) = H(Y) - H(Y \mid X) = H(X) - H(X \mid Y) = H(X) + H(Y) - H(X, Y).$$

The three forms are equal by the chain rule applied both ways. Mutual information is symmetric: $X$ tells you as much about $Y$ as $Y$ tells you about $X$. Directly from the probabilities,

$$I(X; Y) = \sum_{x,y}p(x, y)\log\frac{p(x, y)}{p(x)p(y)},$$

which is the KL divergence (next section) between the joint distribution and the product of the marginals: **mutual information measures how far the pair is from being independent.** So $I(X; Y) \ge 0$, with equality if and only if $X$ and $Y$ are independent.

For the weather table, $I(X; Y) \approx 0.971 - 0.715 \approx 0.256$ bits.

**The information diagram.** The relations among these quantities are exactly the relations among areas in a Venn diagram: let one circle stand for $H(X)$ and the other for $H(Y)$. Then the overlap is $I(X; Y)$, the part of $H(X)$ outside the overlap is $H(X \mid Y)$, and the union is $H(X, Y)$.

::: viz venn | A stands for the uncertainty $H(X)$ and B for $H(Y)$. Use the buttons to shade each quantity, and check each identity by eye: the overlap is $I(X;Y)$; A without B is $H(X \mid Y)$; the union is $H(X, Y)$. Then shade A and check that it is the overlap plus $H(X \mid Y)$, which is the identity $H(X) = I(X;Y) + H(X \mid Y)$. With independent variables the circles would not overlap at all.
A: H(X), uncertainty in X
B: H(Y), uncertainty in Y
preset: A and B | I(X;Y), mutual information
preset: A and not B | H(X given Y)
preset: B and not A | H(Y given X)
preset: A or B | H(X,Y), joint entropy
:::

**Mutual information versus correlation.** Correlation detects only linear association. If $X$ is uniform on $\{-1, 0, 1\}$ and $Y = X^2$, the correlation is 0 (by symmetry), yet $Y$ is a function of $X$, and $I(X; Y) = H(Y) = H_b(\frac13) \approx 0.918$ bits. For a bivariate normal with correlation $\rho$ the two do agree in ranking: $I = -\frac12\ln(1 - \rho^2)$, which is about 0.511 nats (0.737 bits) at $\rho = 0.8$.

**Information gain in decision trees.** When a tree splits a node, the **information gain** of the split is the mutual information between the label and the split indicator: the entropy of the labels before, minus the weighted average entropy of the labels in the children. Example: a node holds 10 positive and 10 negative examples (entropy 1 bit). A split sends 12 examples left (9 positive, 3 negative) and 8 right (1 positive, 7 negative). The children's entropies are $H_b(0.75) \approx 0.811$ and $H_b(0.125) \approx 0.544$, so the gain is $1 - (\frac{12}{20}(0.811) + \frac{8}{20}(0.544)) \approx 0.296$ bits. The tree compares this number across candidate splits and takes the largest.

**The data processing inequality.** If $X \to Y \to Z$ is a Markov chain ($Z$ depends on $X$ only through $Y$), then $I(X; Z) \le I(X; Y)$: **no processing of data can create information about the source.** Normalising, filtering or embedding single-cell data can only keep or lose information about the true biological state; it cannot add any. Choosing a pipeline is choosing what to throw away.

Pause and predict: $X$ and $Y$ are independent fair coins and $Z = X \oplus Y$ (exclusive or). What is $I(X; Z)$? What is $I(X; Z \mid Y)$, informally: once you know $Y$, does $Z$ tell you about $X$?

# Cross-entropy and KL divergence
**Cross-entropy.** Suppose outcomes come from a distribution $p$, but you encode (or predict) them as if they came from $q$. Each outcome $x$ costs $\log\frac{1}{q(x)}$, and on average you pay the **cross-entropy**

$$H(p, q) = -\sum_x p(x)\log q(x).$$

**KL divergence.** The extra cost of using $q$ instead of the truth $p$ is the **Kullback-Leibler divergence** (relative entropy):

$$D_{\mathrm{KL}}(p\,\|\,q) = H(p, q) - H(p) = \sum_x p(x)\log\frac{p(x)}{q(x)}.$$

It is the expected log-likelihood ratio between $p$ and $q$ when the data come from $p$: how much evidence, on average, each observation gives in favour of $p$ over $q$.

**Gibbs' inequality: $D_{\mathrm{KL}}(p\,\|\,q) \ge 0$, with equality if and only if $p = q$.**

*Proof.* Work in nats and sum over $x$ with $p(x) > 0$. Using $\ln t \le t - 1$,

$$-D_{\mathrm{KL}}(p\,\|\,q) = \sum_x p(x)\ln\frac{q(x)}{p(x)} \le \sum_x p(x)\Big(\frac{q(x)}{p(x)} - 1\Big) = \sum_{x:\,p(x)>0}q(x) - 1 \le 0.$$

Equality in $\ln t \le t - 1$ needs $t = 1$, that is $q(x) = p(x)$ wherever $p(x) > 0$, and then the last step needs $q$ to put no mass elsewhere. $\blacksquare$ (An alternative proof uses Jensen's inequality for the concave function $\log$.) Consequences: $H(p, q) \ge H(p)$, so the best "code" for data from $p$ is $p$ itself; and $\bar L \ge H$ in the coding section.

**KL is not a distance.** It is non-negative and zero only for equal distributions, but:

- **It is not symmetric.** For $p = (0.5, 0.3, 0.2)$ and the uniform $q = (\frac13, \frac13, \frac13)$: $D_{\mathrm{KL}}(p\,\|\,q) \approx 0.0995$ bits but $D_{\mathrm{KL}}(q\,\|\,p) \approx 0.1013$ bits. For Bernoulli distributions the asymmetry can be large: $D_{\mathrm{KL}}(\mathrm{Bern}(0.5)\,\|\,\mathrm{Bern}(0.1)) \approx 0.511$ nats but $D_{\mathrm{KL}}(\mathrm{Bern}(0.1)\,\|\,\mathrm{Bern}(0.5)) \approx 0.368$ nats.
- **It does not satisfy the triangle inequality.**
- **It can be infinite.** If $q(x) = 0$ for some $x$ with $p(x) > 0$, then $D_{\mathrm{KL}}(p\,\|\,q) = \infty$: a model that says an observed outcome is impossible is infinitely wrong. This is why classifiers must never output a probability of exactly 0, and why smoothing (adding a small pseudocount) is used when estimating $q$ from counts.

Because of the asymmetry, the word "divergence" is used instead of "distance". The symmetric **Jensen-Shannon divergence** $\frac12D_{\mathrm{KL}}(p\,\|\,m) + \frac12D_{\mathrm{KL}}(q\,\|\,m)$ with $m = \frac12(p + q)$ is always finite (at most 1 bit), and its square root is a true metric.

**A useful identity.** Against the uniform distribution $u$ on $K$ outcomes, $D_{\mathrm{KL}}(p\,\|\,u) = \log K - H(p)$. The entropy deficit from the maximum is exactly how far $p$ is from uniform. Check: $\log_2 3 - H(0.5, 0.3, 0.2) \approx 1.585 - 1.485 = 0.0995$ bits, as above.

::: viz plot x=0.01:0.99 y=0:3 | For a Bernoulli truth with $P(1) = p$, the cross-entropy $H(p, q)$ in bits as a function of the model's probability q (horizontal axis), and the flat line at the entropy $H(p)$. Drag p and find the q at which the curve touches the line: it is always $q = p$, and the vertical gap between the curve and the line at any other q is the KL divergence. Notice that the curve shoots up as q approaches 0 or 1 on the wrong side: at p = 0.5 and q = 0.01 the cross-entropy is about 3.3 bits, off the top of the chart.
y = -(p*ln(x) + (1 - p)*ln(1 - x))/ln(2)
y = -(p*ln(p) + (1 - p)*ln(1 - p))/ln(2)
param p = 0.3 [0.01, 0.99]
:::

Pause and predict: a weather model always says "70% chance of rain" in a town where it rains on 30% of days. Without calculating, is the KL divergence from truth to model larger or smaller than for a model that always says 50%?

# Cross-entropy loss and maximum likelihood
**The loss.** A classifier outputs a probability vector $q_\theta(\cdot \mid x)$ over $K$ classes (for example by softmax). For one example with true class $y$, the **cross-entropy loss** is

$$\ell = -\log q_\theta(y \mid x),$$

the cross-entropy between the one-hot target (all mass on $y$) and the prediction. If the correct class gets probability 0.7 the loss is $-\ln 0.7 \approx 0.357$ nats; if it gets 0.2 the loss is $-\ln 0.2 \approx 1.609$ nats; as the probability tends to 0 the loss tends to infinity. Confident mistakes are punished hardest.

**It is maximum likelihood.** The average loss over a training set is

$$\frac1n\sum_{i=1}^n -\log q_\theta(y_i \mid x_i) = -\frac1n\log\prod_i q_\theta(y_i \mid x_i),$$

the negative log-likelihood divided by $n$. Minimising cross-entropy loss and maximising the likelihood are the same problem. Logistic regression is the case $K = 2$, and the binary cross-entropy $-[y\log q + (1 - y)\log(1 - q)]$ is the per-example negative log-likelihood of a Bernoulli model.

**It is minimising KL to the data.** Let $\hat p$ be the empirical distribution of the data (mass $1/n$ on each observation). Ignoring inputs for clarity, the average negative log-likelihood of a model $q$ is $-\sum_x\hat p(x)\log q(x) = H(\hat p, q) = H(\hat p) + D_{\mathrm{KL}}(\hat p\,\|\,q)$. The first term does not depend on the model. So **maximum likelihood chooses the model closest to the data in forward KL.** As $n$ grows, $\hat p$ approaches the true distribution $p$, and maximum likelihood approaches the model minimising $D_{\mathrm{KL}}(p\,\|\,q_\theta)$, which is why maximum likelihood is consistent when the model family contains the truth.

**What the loss value means.** A cross-entropy of $\ln K$ nats is what you get by predicting uniformly over $K$ classes: for 10 classes, $\ln 10 \approx 2.303$. A model whose validation loss is above this is worse than guessing. The minimum achievable value is the conditional entropy $H(Y \mid X)$ of the labels, which is zero only if the label is a deterministic function of the input; noisy labels put a floor under the loss.

**Calibration.** Because the loss is minimised in expectation by predicting the true conditional probabilities (Gibbs' inequality, applied for each $x$), cross-entropy is a **proper scoring rule**: it rewards honest probabilities, not just correct rankings. Accuracy, by contrast, only cares which class is largest. This is why the two metrics can disagree, and why a model trained to very low training loss can become overconfident on new data.

**Computing it stably.** Never compute $\log(\operatorname{softmax}(z))$ by taking the softmax and then the logarithm: a large logit makes $e^{z}$ overflow and a small probability underflows to 0, giving $\log 0 = -\infty$. Use the identity $\log\operatorname{softmax}(z)_k = z_k - \operatorname{logsumexp}(z)$ with $\operatorname{logsumexp}(z) = m + \log\sum_j e^{z_j - m}$, $m = \max_j z_j$. Libraries do this inside `torch.nn.CrossEntropyLoss` (which takes raw logits) and `scipy.special.log_softmax`.

```python
import numpy as np
from scipy.special import logsumexp, log_softmax

z = np.array([1000.0, 999.0, 990.0])          # logits; naive exp overflows
with np.errstate(over="ignore", invalid="ignore", divide="ignore"):
    naive = np.log(np.exp(z) / np.exp(z).sum())
stable = z - logsumexp(z)
print(naive)                                   # [nan nan nan]
print(np.round(stable, 4))                     # [-0.3133 -1.3133 -10.3133]
print(np.allclose(stable, log_softmax(z)))     # True
y = 1                                          # true class index
print("loss in nats:", round(-stable[y], 4))   # 1.3133
```

Pause and predict: a 4-class classifier has a validation cross-entropy of 1.5 nats. Is it better than guessing uniformly? (Compare with $\ln 4$.)

# Forward and reverse KL: mass-covering and mode-seeking
Because KL is asymmetric, fitting a simple model $q$ to a complicated distribution $p$ gives different answers depending on the direction. This is the hardest idea in the lesson and it decides how real methods behave, so we look at it three ways.

**Algebraically.** Write the two objectives out.

- **Forward KL**, $D_{\mathrm{KL}}(p\,\|\,q) = \sum_x p(x)\log\frac{p(x)}{q(x)}$. The average is over $p$. Wherever $p(x) > 0$ and $q(x) \to 0$, the term blows up. So $q$ must put mass **everywhere $p$ does**. Where $p$ is zero, $q$ pays nothing for having mass. Result: $q$ spreads out to cover all of $p$, even if that means putting mass in between modes. This is called **mass-covering** (or zero-avoiding). Maximum likelihood minimises forward KL.
- **Reverse KL**, $D_{\mathrm{KL}}(q\,\|\,p) = \sum_x q(x)\log\frac{q(x)}{p(x)}$. The average is over $q$. Wherever $q(x) > 0$ and $p(x) \to 0$, the term blows up. So $q$ must avoid **regions where $p$ is small**, but it pays nothing for ignoring regions where $p$ has mass. Result: $q$ locks onto one mode and fits it well. This is **mode-seeking** (or zero-forcing). Variational inference (including VAEs such as scVI) minimises reverse KL from the approximation to the true posterior, because the expectation over $q$ is the one you can compute by sampling from your own model.

**Numerically.** Let $p$ be an equal mixture of $N(-2, 0.5^2)$ and $N(2, 0.5^2)$, two well-separated bumps, and fit a single Gaussian $q = N(\mu, \sigma^2)$ each way. Worked example 4 does this by numerical integration and optimisation:

- **Forward KL** is minimised by matching moments: $\mu = 0$ and $\sigma^2 = 0.25 + 4 = 4.25$ ($\sigma \approx 2.06$), with $D_{\mathrm{KL}}(p\,\|\,q) \approx 0.724$ nats. The fitted Gaussian sits in the empty valley between the bumps, where $p$ has almost no mass.
- **Reverse KL** is minimised (locally) by $\mu \approx \pm2$ and $\sigma \approx 0.5$: a copy of one bump, with $D_{\mathrm{KL}}(q\,\|\,p) \approx 0.693 \approx \ln 2$ nats. That value is exactly the price of ignoring half of $p$: $q$ matches one component perfectly, where $p = \frac12q$, so $\log\frac{q}{p} = \ln 2$ everywhere $q$ has mass.
- Each answer is bad by the other's standard: the reverse-KL fit has forward KL about 15.3 nats (it gives almost no probability to the other bump), and the forward-KL fit has reverse KL about 2.10 nats (it puts mass in the valley).

**Visually.** Picture $p$ as two hills. Forward KL asks $q$ to be a blanket that covers both hills, so it is a broad mound spanning them and sagging over the valley. Reverse KL asks $q$ to be a tent pitched only where the ground is high, so it sits neatly on one hill. With a family that is flexible enough to represent $p$ exactly, both directions give $q = p$; the difference appears only when the model is too simple, which is always the case in practice.

::: viz plot x=0.01:0.99 y=0:2.5 | The two KL divergences between Bernoulli distributions, in nats, as the model probability q (horizontal axis) varies for a fixed truth p: one curve is $D_{\mathrm{KL}}(p\,\|\,q)$ (forward) and the other is $D_{\mathrm{KL}}(q\,\|\,p)$ (reverse). Both touch zero only at $q = p$. Set p = 0.1 and compare the curves at q = 0.5: forward is about 0.368 and reverse about 0.511. Now push q towards 0.99: the forward curve shoots up, because the model nearly rules out an outcome that happens 90% of the time. Notice that the curves swap roles when you reflect p to 0.9.
y = p*ln(p/x) + (1 - p)*ln((1 - p)/(1 - x))
y = x*ln(x/p) + (1 - x)*ln((1 - x)/(1 - p))
param p = 0.1 [0.02, 0.98]
:::

**Where you meet each.**

| Method | Minimises | Behaviour |
|---|---|---|
| Maximum likelihood, cross-entropy training | $D_{\mathrm{KL}}(p_{\text{data}}\,\|\,q_\theta)$ (forward) | covers all the data; can be over-dispersed |
| Variational inference, VAEs, scVI | $D_{\mathrm{KL}}(q_\phi\,\|\,p(z \mid x))$ (reverse) | under-estimates posterior spread; may miss modes |
| t-SNE | $D_{\mathrm{KL}}(P\,\|\,Q)$, $P$ high-dimensional, $Q$ embedding | heavily penalises putting true neighbours far apart; keeps local structure, distorts global |
| Expectation propagation | forward, locally | mass-covering approximations |

The t-SNE line explains a well-known behaviour: because the cost is forward KL from the high-dimensional similarities $P$ to the embedding $Q$, placing two genuine neighbours far apart (large $P$, small $Q$) is expensive, while placing two non-neighbours close together (small $P$, large $Q$) is cheap. So t-SNE faithfully keeps neighbourhoods but the distances between clusters in the picture mean little.

Pause and predict: in variational inference with a single Gaussian approximation to a posterior with two modes, will the approximate posterior's variance usually be too large or too small? Why?

# Continuous distributions: differential entropy and Gaussian KL
**Differential entropy.** For a density $f$, the analogue of entropy is

$$h(X) = -\int f(x)\log f(x)\,dx.$$

Two warnings. It is **not** the limit of discrete entropy: discretising into bins of width $\Delta$ gives $H \approx h - \log\Delta$, which tends to infinity as $\Delta \to 0$ (a real number takes infinitely many bits to specify exactly). And it can be **negative**: the uniform distribution on $[0, a]$ has $h = \log a$, which is negative for $a < 1$. It also changes under rescaling, $h(cX) = h(X) + \log|c|$. Differences of differential entropies, and in particular KL divergences and mutual information, do not have these problems: they are invariant under any smooth invertible change of variable.

**The Gaussian.** For $X \sim N(\mu, \sigma^2)$, $-\ln f(x) = \frac12\ln(2\pi\sigma^2) + \frac{(x - \mu)^2}{2\sigma^2}$. Taking expectations, $\mathbb{E}[(X - \mu)^2] = \sigma^2$, so

$$h(X) = \tfrac12\ln(2\pi\sigma^2) + \tfrac12 = \tfrac12\ln(2\pi e\sigma^2) \text{ nats}.$$

Among all densities with variance $\sigma^2$, the Gaussian has the **largest** differential entropy (proved by the maximum-entropy method in the next section). This is one justification for Gaussian noise models: assuming a Gaussian with the right variance assumes the least extra structure. In $d$ dimensions with covariance $\Sigma$, $h = \frac12\ln\big((2\pi e)^d\det\Sigma\big)$.

**KL between two Gaussians.** For $p = N(\mu_1, \sigma_1^2)$ and $q = N(\mu_2, \sigma_2^2)$,

$$D_{\mathrm{KL}}(p\,\|\,q) = \ln\frac{\sigma_2}{\sigma_1} + \frac{\sigma_1^2 + (\mu_1 - \mu_2)^2}{2\sigma_2^2} - \frac12.$$

*Derivation.* $\ln\frac{p(x)}{q(x)} = \ln\frac{\sigma_2}{\sigma_1} - \frac{(x - \mu_1)^2}{2\sigma_1^2} + \frac{(x - \mu_2)^2}{2\sigma_2^2}$. Take the expectation under $p$. The middle term gives $-\frac12$. For the last, write $x - \mu_2 = (x - \mu_1) + (\mu_1 - \mu_2)$; its square has expectation $\sigma_1^2 + (\mu_1 - \mu_2)^2$ (the cross term has mean zero). $\blacksquare$

Example: $D_{\mathrm{KL}}(N(1, 1)\,\|\,N(0, 4)) = \ln 2 + \frac{1 + 1}{8} - \frac12 \approx 0.443$ nats, but $D_{\mathrm{KL}}(N(0, 4)\,\|\,N(1, 1)) = \ln\frac12 + \frac{4 + 1}{2} - \frac12 \approx 1.307$ nats. Asymmetry again: the narrow model is badly surprised by the wide truth.

**The KL term in a VAE, and in scVI.** A VAE encodes each data point $x$ into an approximate posterior $q(z \mid x) = N(\mu, \operatorname{diag}(\sigma^2))$ over a latent vector $z$, decodes $z$ back into a distribution over data, and maximises the **evidence lower bound** (ELBO)

$$\mathbb{E}_{q(z\mid x)}[\log p(x \mid z)] - D_{\mathrm{KL}}\big(q(z \mid x)\,\|\,N(0, I)\big) \le \log p(x).$$

The first term rewards accurate reconstruction; the second pulls each cell's latent code towards the standard normal prior. With the Gaussian formula ($\mu_2 = 0$, $\sigma_2 = 1$), summed over latent dimensions, the penalty is

$$D_{\mathrm{KL}} = -\frac12\sum_j\big(1 + \ln\sigma_j^2 - \mu_j^2 - \sigma_j^2\big).$$

For one dimension with $\mu = 1$ and $\sigma = 0.5$ this is $-\frac12(1 + \ln 0.25 - 1 - 0.25) \approx 0.818$ nats. In scVI the decoder is a negative binomial (or zero-inflated negative binomial) model of each gene's counts given $z$ and the cell's library size, and the ELBO is maximised with Adam on mini-batches of cells (the optimisation lesson). The gap between the ELBO and $\log p(x)$ is exactly the reverse KL from $q(z \mid x)$ to the true posterior, which is why the mode-seeking behaviour of the previous section applies.

Pause and predict: what happens to the VAE's KL penalty for one latent dimension if the encoder outputs $\mu = 0$ and $\sigma = 1$ for every cell? What would that say about how much the latent code tells you?

# Maximum entropy distributions
**The principle.** If all you know about a distribution is a few constraints (its support, its mean, its variance), the **maximum-entropy** choice is the distribution with the largest entropy that satisfies them: it is the most uncertain, the one that assumes nothing you have not been told. This principle, championed by E. T. Jaynes, explains why the standard distributions are standard.

**The method.** Maximise $H(p) = -\sum_k p_k\ln p_k$ subject to $\sum_k p_k = 1$ and $\sum_k p_kf(x_k) = c$. With the Lagrangian

$$\mathcal L = -\sum_k p_k\ln p_k + \alpha\Big(\sum_k p_k - 1\Big) + \lambda\Big(\sum_k p_kf(x_k) - c\Big),$$

setting $\partial\mathcal L/\partial p_k = -\ln p_k - 1 + \alpha + \lambda f(x_k) = 0$ gives $p_k \propto e^{\lambda f(x_k)}$, an **exponential family** (Gibbs) distribution. The multiplier $\lambda$ is chosen to meet the constraint, and normalisation fixes the constant. Entropy is strictly concave and the constraints are linear, so this stationary point is the global maximum.

**Results.**

| Known | Maximum-entropy distribution |
|---|---|
| Only the finite support $\{1, \dots, K\}$ | Uniform |
| Support $\{0, 1, 2, \dots\}$ and the mean | Geometric |
| Support $[0, \infty)$ and the mean | Exponential |
| Support $\mathbb{R}$, mean and variance | Normal |

The normal row is the continuous version with two constraints: $f \propto e^{\lambda_1x + \lambda_2x^2}$, which is a Gaussian when $\lambda_2 < 0$. So among all distributions with a given variance, the Gaussian is the most uncertain, as claimed above.

**Softmax is a maximum-entropy distribution.** The softmax $p_k = e^{z_k}/\sum_je^{z_j}$ has exactly the Gibbs form. With a temperature, $p_k \propto e^{z_k/T}$: as $T \to \infty$ the distribution flattens towards uniform (maximum entropy), and as $T \to 0$ it concentrates on the largest logit (zero entropy). Sampling temperature in language models and the "temperature" used in knowledge distillation are this parameter.

Pause and predict: a die is known only to have mean 3.5. What is its maximum-entropy distribution? What if the mean is 4.5 (the stretch problem)?

# Computing information quantities in practice
**Conventions to get right.**

- **Base.** `scipy.stats.entropy` uses natural logarithms unless you pass `base=2`. PyTorch and TensorFlow losses are in nats.
- **$0 \log 0$.** Use `scipy.special.xlogy(p, p)` or `scipy.special.entr`, which return 0 at $p = 0$, instead of `p * np.log(p)`, which gives `nan`.
- **Normalisation.** `scipy.stats.entropy(pk, qk)` normalises its inputs to sum to 1 and, given `qk`, returns the KL divergence $D_{\mathrm{KL}}(p\,\|\,q)$, not the cross-entropy.
- **Zeros in $q$.** If $q$ has a zero where $p$ does not, KL is infinite. Smooth estimated distributions with a pseudocount, or clip predicted probabilities away from 0.

```python
import numpy as np
from scipy.stats import entropy
from scipy.special import xlogy

def H(p, base=2):
    p = np.asarray(p, dtype=float)
    return -xlogy(p, p).sum() / np.log(base)

def kl(p, q, base=2):
    p, q = np.asarray(p, float), np.asarray(q, float)
    return (xlogy(p, p) - xlogy(p, q)).sum() / np.log(base)

p = np.array([0.5, 0.3, 0.2]); q = np.ones(3) / 3
print(round(H([0.5, 0.25, 0.125, 0.125]), 4))           # 1.75
print(round(H(p), 4), round(entropy(p, base=2), 4))     # 1.4855 1.4855
print(round(kl(p, q), 4), round(kl(q, p), 4))           # 0.0995 0.1013
print(round(entropy(p, q, base=2), 4))                  # 0.0995 (KL, not cross-entropy)
print(round(np.log2(3) - H(p), 4))                      # 0.0995 = log K - H(p)

def mutual_information(P, base=2):
    P = np.asarray(P, float); P = P / P.sum()
    return H(P.sum(1), base) + H(P.sum(0), base) - H(P.ravel(), base)

print(round(mutual_information([[0.3, 0.1], [0.1, 0.5]]), 4))   # 0.2564
```

**Estimating entropy from samples.** The **plug-in** estimate (compute the entropy of the observed frequencies) is biased **downwards**: a small sample makes the distribution look less uniform than it is, and categories never seen contribute nothing. For a uniform distribution on 10 categories (true entropy $\ln 10 \approx 2.303$ nats) and samples of 20, the plug-in estimate averages about 2.04 nats in simulation. The **Miller-Madow** correction adds $(K - 1)/(2n)$ nats, here $9/40 = 0.225$, bringing the average to about 2.27. Mutual information estimated by plug-in is correspondingly biased **upwards**, so two independent variables will show positive estimated MI in any finite sample. Compare an estimate against a permutation baseline (shuffle one variable and re-estimate) before believing it.

```python
import numpy as np
from scipy.stats import entropy

rng = np.random.default_rng(0)
K, n = 10, 20
est = [entropy(np.bincount(rng.integers(0, K, n), minlength=K)) for _ in range(20000)]
print(round(np.mean(est), 3), "plug-in, nats")              # about 2.044
print(round(np.mean(est) + (K - 1) / (2 * n), 3), "Miller-Madow")  # about 2.269
print(round(np.log(K), 3), "true")                          # 2.303
```

For continuous variables, use estimators built for them, such as the $k$-nearest-neighbour estimators behind `sklearn.feature_selection.mutual_info_regression` and `mutual_info_classif`, rather than binning, whose answers depend strongly on the bin width.

**In single-cell analysis.** Entropy turns up as a diagnostic as well as a loss. The entropy of the batch labels among a cell's nearest neighbours is one measure of how well batches are mixed after integration: high entropy means neighbourhoods contain cells from every batch. The KL term of scVI and the KL cost of t-SNE are computed exactly as above. When you read that a t-SNE perplexity of 30 was used, it means each point's neighbour distribution was tuned to have entropy $\log_2 30 \approx 4.91$ bits, as uncertain as a uniform choice among 30 neighbours.

Pause and predict: you estimate the mutual information between two genes' expression from 50 cells and get 0.08 bits. Why is this number, on its own, not evidence of dependence, and what would you compare it with?

# How this is assessed
University mathematics for machine learning and statistics modules test this material in a few standard ways.

**1. Compute.** "Find the entropy of this distribution", "compute $H(X \mid Y)$ and $I(X; Y)$ from the table", "find $D_{\mathrm{KL}}(p\,\|\,q)$ and $D_{\mathrm{KL}}(q\,\|\,p)$". Method: state the units, write each term $p\log p$ separately, sum, and check against a bound ($0 \le H \le \log K$, $I \le \min(H(X), H(Y))$, $D_{\mathrm{KL}} \ge 0$). For a table, find the marginals first, then use $I = H(X) + H(Y) - H(X, Y)$, which needs only three entropies.

**2. Prove a property.** "Show that $D_{\mathrm{KL}} \ge 0$", "show that entropy is maximised by the uniform distribution", "prove the chain rule". Method: Gibbs via $\ln t \le t - 1$ (or Jensen), stating where equality holds; chain rule via $\log p(x, y) = \log p(x) + \log p(y \mid x)$.

**3. Connect to learning.** "Show that minimising cross-entropy is equivalent to maximum likelihood", "explain the KL term in a VAE". Method: write the average negative log-likelihood, recognise it as $H(\hat p, q)$, split it as $H(\hat p) + D_{\mathrm{KL}}(\hat p\,\|\,q)$, and note that $H(\hat p)$ does not depend on the parameters.

**4. Interpret asymmetry.** "Which direction of KL does variational inference minimise, and what are the consequences?" Method: write both sums, identify which distribution the expectation is under, and argue from where each term blows up.

**5. Coding.** "Construct a Huffman code and compare its expected length with the entropy." Method: show every merge, draw or describe the tree, list the codewords, compute $\bar L$, and check $H \le \bar L < H + 1$.

**6. Derive a closed form.** The Gaussian entropy, the Gaussian KL, or a maximum-entropy distribution with Lagrange multipliers.

Good answers always state units (bits or nats) and say what a number means ("knowing the weather removes about a quarter of a bit of uncertainty about the umbrella").

Pause and predict: an exam asks for $I(X; Y)$ where $Y = X$ and $X$ is uniform on 8 values. What is the answer, in bits, without any table?

# Worked examples
::: example d1 | Entropy and an optimal code
A source emits A, B, C, D with probabilities $\frac12, \frac14, \frac18, \frac18$.

(a) Find the entropy in bits and in nats.
(b) Construct a Huffman code and find its expected length.
(c) How many bits per symbol does a fixed-length code use, and what fraction of that does Huffman save?
--- solution
(a) $H = \frac12\log_22 + \frac14\log_24 + \frac18\log_28 + \frac18\log_28 = \frac12 + \frac12 + \frac38 + \frac38 = 1.75$ bits. In nats, $1.75\ln 2 \approx 1.213$ nats.

(b) Merge C and D ($\frac18 + \frac18 = \frac14$), then B with CD ($\frac14 + \frac14 = \frac12$), then A with BCD. Codewords: A = 0, B = 10, C = 110, D = 111. Expected length $\frac12(1) + \frac14(2) + \frac18(3) + \frac18(3) = 1.75$ bits.

(c) A fixed-length code for 4 symbols uses 2 bits. Huffman saves $0.25$ bits per symbol, that is $12.5\%$. Here the code achieves $\bar L = H$ exactly because every probability is a power of $\frac12$, so each codeword length equals the surprisal $\log_2(1/p)$ of its symbol: frequent symbols get short codewords, exactly in proportion to their information content.
:::

::: example d2 | Conditional entropy and mutual information from a table
For the weather and umbrella table in the lesson ($P(\text{rain, umbrella}) = 0.3$, $P(\text{rain, none}) = 0.1$, $P(\text{dry, umbrella}) = 0.1$, $P(\text{dry, none}) = 0.5$), compute in bits $H(X)$, $H(Y)$, $H(X, Y)$, $H(Y \mid X)$, $H(X \mid Y)$ and $I(X; Y)$, and interpret.
--- solution
Marginals: $P(\text{rain}) = 0.4$, $P(\text{dry}) = 0.6$, $P(\text{umbrella}) = 0.4$, $P(\text{none}) = 0.6$.

- $H(X) = H(Y) = -0.4\log_20.4 - 0.6\log_20.6 \approx 0.5288 + 0.4422 = 0.9710$ bits.
- $H(X, Y) = -2(0.1\log_20.1) - 0.3\log_20.3 - 0.5\log_20.5 \approx 0.6644 + 0.5211 + 0.5 = 1.6855$ bits.
- $H(Y \mid X) = H(X, Y) - H(X) \approx 1.6855 - 0.9710 = 0.7145$ bits. Directly: given rain, $Y$ is $(0.75, 0.25)$ with entropy 0.8113; given dry, $(\frac16, \frac56)$ with entropy 0.6500; weighted, $0.4(0.8113) + 0.6(0.6500) = 0.7145$. The two routes agree.
- $H(X \mid Y) = H(X, Y) - H(Y) \approx 0.7145$ bits (the table is symmetric).
- $I(X; Y) = H(X) + H(Y) - H(X, Y) \approx 0.9710 + 0.9710 - 1.6855 = 0.2564$ bits.

Interpretation: before you look outside you have 0.971 bits of uncertainty about the umbrella; seeing the weather removes about 0.256 bits of it, roughly a quarter. The variables are clearly dependent ($I > 0$) but far from determined by each other ($I$ is much less than $H(Y)$). Check of bounds: $0 \le I \le \min(H(X), H(Y))$.
:::

::: example d2 | KL divergence, cross-entropy and a classifier's loss
A three-class problem has true class frequencies $p = (0.5, 0.3, 0.2)$.

(a) A lazy model predicts $q = (\frac13, \frac13, \frac13)$ for every example. Find $H(p)$, $H(p, q)$ and $D_{\mathrm{KL}}(p\,\|\,q)$ in bits, and $D_{\mathrm{KL}}(q\,\|\,p)$.
(b) A classifier assigns probabilities $(0.7, 0.2, 0.1)$ to one example whose true class is the second. What is its cross-entropy loss in nats? What would it be if the true class were the first?
(c) Which constant prediction minimises the average cross-entropy over the data set, and what is that minimum?
--- solution
(a) $H(p) = -0.5\log_20.5 - 0.3\log_20.3 - 0.2\log_20.2 \approx 0.5 + 0.5211 + 0.4644 = 1.4855$ bits. Every $\log_2 q = -\log_23$, so $H(p, q) = \log_23 \approx 1.5850$ bits. Then $D_{\mathrm{KL}}(p\,\|\,q) = 1.5850 - 1.4855 = 0.0995$ bits (also $\log K - H(p)$). The reverse is $\sum_k\frac13\log_2\frac{1/3}{p_k} = \frac13\big(\log_2\frac23 + \log_2\frac{10}{9} + \log_2\frac53\big) \approx \frac13(-0.5850 + 0.1520 + 0.7370) \approx 0.1013$ bits. Close, but not equal: KL is asymmetric.

(b) True class second: loss $-\ln 0.2 \approx 1.609$ nats. True class first: $-\ln 0.7 \approx 0.357$ nats. The loss depends only on the probability given to the correct class.

(c) The average cross-entropy of a constant prediction $q$ is $H(p, q) = H(p) + D_{\mathrm{KL}}(p\,\|\,q)$, minimised by $q = p$ (Gibbs' inequality), giving $H(p) \approx 1.4855$ bits $\approx 1.0297$ nats. This is the baseline a real classifier using the inputs must beat; the amount by which it beats it is an estimate of the information the inputs carry about the label.
:::

::: example d3 | Forward and reverse KL for a two-mode target
Let $p$ be the mixture $\frac12N(-2, 0.5^2) + \frac12N(2, 0.5^2)$. Fit $q = N(\mu, \sigma^2)$ by minimising (a) $D_{\mathrm{KL}}(p\,\|\,q)$ and (b) $D_{\mathrm{KL}}(q\,\|\,p)$. Prove the answer to (a) analytically, compute both numerically, and explain the value of the reverse-KL minimum.
--- solution
(a) **Analytically.** $D_{\mathrm{KL}}(p\,\|\,q) = -h(p) - \mathbb{E}_p[\ln q(X)]$, and only the second term depends on $(\mu, \sigma)$:

$$-\mathbb{E}_p[\ln q(X)] = \tfrac12\ln(2\pi\sigma^2) + \frac{\mathbb{E}_p[(X - \mu)^2]}{2\sigma^2}.$$

$\mathbb{E}_p[(X - \mu)^2] = \operatorname{Var}_p(X) + (\mathbb{E}_pX - \mu)^2$ is minimised at $\mu = \mathbb{E}_pX = 0$. Then, with $v = \operatorname{Var}_p(X)$, minimising $\frac12\ln\sigma^2 + v/(2\sigma^2)$ over $\sigma^2$ gives $\sigma^2 = v$. The mixture variance is the within-component variance plus the variance of the means: $v = 0.25 + 4 = 4.25$. So the forward-KL fit is $N(0, 4.25)$, moment matching, and $\sigma \approx 2.062$.

**Numerically**, on a fine grid:

```python
import numpy as np
from scipy.optimize import minimize

x = np.linspace(-12, 12, 24001); dx = x[1] - x[0]
def normal(x, m, s):
    return np.exp(-(x - m) ** 2 / (2 * s * s)) / (s * np.sqrt(2 * np.pi))
p = 0.5 * normal(x, -2, 0.5) + 0.5 * normal(x, 2, 0.5)
tiny = 1e-300

def forward(theta):                      # KL(p || q)
    q = normal(x, theta[0], np.exp(theta[1]))
    return np.sum(p * (np.log(p + tiny) - np.log(q + tiny))) * dx

def reverse(theta):                      # KL(q || p)
    q = normal(x, theta[0], np.exp(theta[1]))
    return np.sum(q * (np.log(q + tiny) - np.log(p + tiny))) * dx

opts = dict(xatol=1e-6, fatol=1e-10)
f = minimize(forward, [0.5, 0.0], method="Nelder-Mead", options=opts)
r = minimize(reverse, [1.0, 0.0], method="Nelder-Mead", options=opts)
print("forward:", round(f.x[0], 3), round(np.exp(f.x[1]), 3), round(f.fun, 3))  # 0.0 2.062 0.724
print("reverse:", round(r.x[0], 3), round(np.exp(r.x[1]), 3), round(r.fun, 3))  # 2.0 0.5 0.693
print("cross-checks:", round(reverse(f.x), 2), round(forward(r.x), 1))           # 2.1 15.3
```

The forward fit is $\mu \approx 0$, $\sigma \approx 2.062$, with $D_{\mathrm{KL}}(p\,\|\,q) \approx 0.724$ nats, confirming the analysis.

(b) The reverse fit, started at $\mu = 1$, converges to $\mu \approx 2.000$, $\sigma \approx 0.500$, with $D_{\mathrm{KL}}(q\,\|\,p) \approx 0.693$ nats; started at $\mu = -1$ it finds the mirror-image solution at $-2$. (Reverse KL has two local minima here, one per mode.)

**Why $\ln 2$.** If $q$ equals the right-hand component exactly, then on the region where $q$ has mass, $p(x) \approx \frac12q(x)$ (the left component is negligible there), so $\ln\frac{q(x)}{p(x)} \approx \ln 2$ and $D_{\mathrm{KL}}(q\,\|\,p) \approx \ln 2 \approx 0.693$. Reverse KL accepts this fixed price for ignoring half of $p$ rather than pay the much larger price of putting mass in the valley, where $p$ is nearly zero.

**Cross-checks.** The forward fit scores about 2.10 nats in reverse KL (it puts mass in the valley), and the reverse fit scores about 15.3 nats in forward KL (it all but rules out the left bump). Each direction's optimum is poor by the other's standard, which is the whole point: the choice of divergence is a modelling decision.
:::

::: stretch | Jaynes' die: maximum entropy with a known mean
A six-sided die is known only to have mean 4.5 (rather than 3.5).

(a) Using Lagrange multipliers, show that the maximum-entropy distribution has the form $p_k = e^{\lambda k}/Z(\lambda)$ for $k = 1, \dots, 6$, and write the equation that determines $\lambda$.
(b) Solve it numerically and give the probabilities and the entropy in bits.
(c) Show that among all distributions on $\{1, \dots, 6\}$ with mean 4.5, this one minimises the KL divergence from it to the uniform distribution, and explain why that is the same statement.
--- solution
(a) Maximise $-\sum_kp_k\ln p_k$ subject to $\sum_kp_k = 1$ and $\sum_kkp_k = 4.5$. The Lagrangian $\mathcal L = -\sum p_k\ln p_k + \alpha(\sum p_k - 1) + \lambda(\sum kp_k - 4.5)$ has $\partial\mathcal L/\partial p_k = -\ln p_k - 1 + \alpha + \lambda k = 0$, so $p_k = e^{\alpha - 1}e^{\lambda k}$. Normalisation gives $p_k = e^{\lambda k}/Z$ with $Z = \sum_{j=1}^6e^{\lambda j}$. The mean constraint becomes
$$\frac{\sum_{k=1}^6ke^{\lambda k}}{\sum_{k=1}^6e^{\lambda k}} = 4.5.$$
The left side is increasing in $\lambda$ (its derivative is the variance of $k$ under $p$, which is positive), equal to 3.5 at $\lambda = 0$, so there is exactly one solution and it has $\lambda > 0$. Since $H$ is strictly concave and the constraints are linear, this stationary point is the unique maximum.

(b) Solving with a root finder:

```python
import numpy as np
from scipy.optimize import brentq
from scipy.stats import entropy

k = np.arange(1, 7)
mean_minus = lambda lam: (k * np.exp(lam * k)).sum() / np.exp(lam * k).sum() - 4.5
lam = brentq(mean_minus, -5, 5)
p = np.exp(lam * k) / np.exp(lam * k).sum()
print(round(lam, 4), np.round(p, 4), round(entropy(p, base=2), 4))
```

This gives $\lambda \approx 0.3710$ and $p \approx (0.0544, 0.0788, 0.1142, 0.1654, 0.2398, 0.3475)$, with entropy about 2.328 bits, less than the fair die's $\log_26 \approx 2.585$: knowing the mean removes about 0.257 bits of uncertainty. Each probability is about $e^{0.371} \approx 1.45$ times the one before.

(c) For any $p$ on six outcomes, $D_{\mathrm{KL}}(p\,\|\,u) = \log 6 - H(p)$, where $u$ is uniform. Minimising the left side over the constraint set is the same as maximising $H(p)$ over it, because $\log 6$ is a constant. So the maximum-entropy distribution is the **information projection** of the uniform distribution onto the set of distributions with mean 4.5: of all distributions consistent with what you know, it is the closest to "knowing nothing". The minimum KL is $2.585 - 2.328 \approx 0.257$ bits.
:::

# Common mistakes
- **Mixing bases.** Entropy in bits and losses in nats differ by a factor of $\ln 2$. State the unit every time.
- **Writing $p\log p$ without handling $p = 0$.** Use the convention $0\log 0 = 0$ (and `xlogy` in code).
- **Treating KL as symmetric or as a metric.** $D_{\mathrm{KL}}(p\,\|\,q) \ne D_{\mathrm{KL}}(q\,\|\,p)$ in general, and the triangle inequality fails.
- **Getting the direction of KL wrong in a method.** Maximum likelihood is forward KL from data to model; variational inference is reverse KL from approximation to posterior.
- **Computing $H(Y \mid X)$ as the entropy of the table of conditional probabilities.** Average the slice entropies with weights $p(x)$.
- **Assuming zero correlation means zero mutual information.** $Y = X^2$ with symmetric $X$ is the standard counterexample.
- **Thinking differential entropy behaves like entropy.** It can be negative and changes under rescaling; KL and mutual information do not.
- **Believing a plug-in entropy or MI estimate from a small sample.** Entropy is underestimated and MI overestimated; compare with a permutation baseline.
- **Computing $\log(\operatorname{softmax})$ naively.** Use log-sum-exp; feed logits, not probabilities, to library cross-entropy losses.
- **Reading `scipy.stats.entropy(p, q)` as cross-entropy.** It returns the KL divergence.

# Exam technique
- Write the definition first, then substitute: "$H(X) = -\sum p\log_2p = \dots$". Show each term; marks are given for the terms as well as the total.
- For a joint table, compute the marginals, then the three entropies $H(X)$, $H(Y)$, $H(X, Y)$; everything else follows by subtraction.
- Sanity-check every number: $0 \le H \le \log K$; $0 \le I \le \min(H(X), H(Y))$; $D_{\mathrm{KL}} \ge 0$; $H(Y \mid X) \le H(Y)$.
- In proofs of Gibbs' inequality, state the inequality you use ($\ln t \le t - 1$ or Jensen) and the condition for equality.
- When explaining forward and reverse KL, name which distribution the expectation is taken under and where the log ratio blows up; then give the behaviour (mass-covering or mode-seeking) and one method that uses it.
- Keep four significant figures in intermediate logarithms; rounding early can make a small KL come out negative.

# Board notes
This is a university topic; information theory is not in the A-level Mathematics or Further Mathematics specifications (AQA 7357/7367, Edexcel 9MA0/9FM0, OCR H240/H245), although the logarithms, expectation and discrete distributions it uses are. OCR's A-level Computer Science (H446) touches Huffman coding as a lossless compression method in its data representation content, without entropy. At university, the material appears in mathematics for machine learning modules, in probability and statistics courses, and in full information theory courses (in Cambridge Computer Science, the Part IB/II Information Theory course). Notation varies: $H(p, q)$ is sometimes written $H_q(p)$ or $H(p; q)$, and the divergence as $\mathrm{KL}(p\,\|\,q)$ or $D(p\,\|\,q)$.

# Connections
- **Optimisation and gradient descent** (previous lesson): cross-entropy is the loss those optimisers minimise; Lagrange multipliers give the maximum-entropy distributions here.
- **Calculus and gradients**: the gradient of softmax cross-entropy with respect to the logits is $p - y$, derived in that lesson's stretch problem.
- **Probability: expectation, variance and limit theorems** (next in this unit): entropy is an expectation, and the law of large numbers explains why the average surprisal of a long sequence approaches $H$ (the asymptotic equipartition property).
- **Statistics foundations**: maximum likelihood, likelihood-ratio tests and the AIC are all KL ideas in disguise.
- **Supervised machine learning**: decision trees use information gain; classifiers are trained and evaluated with cross-entropy (log loss).
- **Genomics data science**: t-SNE's KL objective and perplexity, UMAP's cross-entropy, scVI's ELBO with its KL term, and entropy-based batch-mixing scores.

# Summary
- Surprisal $\log(1/p)$: the only measure that is zero for certain events, decreasing, and additive over independent events. Bits use base 2, nats base $e$.
- Entropy $H = -\sum p\log p$ is expected surprisal; $0 \le H \le \log K$, zero for certainty and maximal for uniform.
- Entropy is the limit of compression: prefix codes obey Kraft, $\sum2^{-\ell} \le 1$; every prefix code has $\bar L \ge H$; Huffman and Shannon codes achieve $\bar L < H + 1$.
- Chain rule $H(X, Y) = H(X) + H(Y \mid X)$; conditioning reduces entropy on average.
- Mutual information $I = H(X) + H(Y) - H(X, Y) = D_{\mathrm{KL}}(p(x, y)\,\|\,p(x)p(y)) \ge 0$, zero exactly under independence; information gain in trees is MI.
- Cross-entropy $H(p, q) = H(p) + D_{\mathrm{KL}}(p\,\|\,q)$; Gibbs: $D_{\mathrm{KL}} \ge 0$ with equality iff $p = q$; KL is asymmetric and can be infinite.
- Cross-entropy loss is average negative log-likelihood; maximum likelihood minimises forward KL from the data to the model.
- Forward KL is mass-covering (moment matching for Gaussians); reverse KL, used in variational inference, is mode-seeking.
- Gaussian: $h = \frac12\ln(2\pi e\sigma^2)$; $D_{\mathrm{KL}}$ between Gaussians $= \ln\frac{\sigma_2}{\sigma_1} + \frac{\sigma_1^2 + (\mu_1 - \mu_2)^2}{2\sigma_2^2} - \frac12$; the VAE penalty is $-\frac12\sum(1 + \ln\sigma^2 - \mu^2 - \sigma^2)$.
- Maximum entropy under linear constraints gives $p \propto e^{\lambda f(x)}$: uniform, geometric, exponential, normal, softmax.

# Sources
- Goodfellow, Bengio and Courville, *Deep Learning* (deeplearningbook.org), section 3.13 (Information Theory) and section 5.5 (Maximum Likelihood Estimation, including its interpretation as minimising KL divergence).
- Zhang, Lipton, Li and Smola, *Dive into Deep Learning*, appendix Mathematics for Deep Learning, section "Entropy, Cross-Entropy, and KL Divergence" (https://d2l.ai/chapter_appendix-mathematics-for-deep-learning/information-theory.html).
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (mml-book.com), Chapter 6 (Probability and Distributions) for the probability background, section 6.6 on the exponential family, and section 7.2 for Lagrange multipliers.
- Josh Starmer, StatQuest video index: the explainers on entropy, mutual information and cross-entropy, for a second, visual explanation.
- Shannon, "A Mathematical Theory of Communication", *Bell System Technical Journal* (1948); Kullback and Leibler, "On Information and Sufficiency", *Annals of Mathematical Statistics* (1951); Jaynes, "Information Theory and Statistical Mechanics", *Physical Review* (1957).
- van der Maaten and Hinton, "Visualizing Data using t-SNE", *JMLR* (2008), for the KL objective and perplexity; Lopez et al., "Deep generative modeling for single-cell transcriptomics", *Nature Methods* (2018), for scVI; the Single-cell Best Practices book (sc-best-practices.org), chapters on data integration, for scVI and batch-mixing metrics in context.
- SciPy documentation for `scipy.stats.entropy`, `scipy.special.xlogy` and `scipy.special.logsumexp`. Every code block in this lesson was run in Python 3 with NumPy 2 and SciPy 1.18 on simulated data, and every number in the examples, captions and questions was computed and checked.

# Retrieval
Q: What is the surprisal of an event with probability $p$, and why the logarithm?
A: $\log(1/p)$; it is the only (monotone) function that is 0 for certain events, decreasing, and additive over independent events.

Q: Define entropy and state its bounds for $K$ outcomes.
A: $H = -\sum_kp_k\log p_k$; $0 \le H \le \log K$, with 0 for a certain outcome and $\log K$ for the uniform distribution.

Q: How do bits and nats convert?
A: 1 nat $= 1/\ln 2 \approx 1.443$ bits; 1 bit $= \ln 2 \approx 0.693$ nats.

Q: State the Kraft inequality.
A: A prefix code with lengths $\ell_k$ exists iff $\sum_k2^{-\ell_k} \le 1$.

Q: State the chain rule for entropy.
A: $H(X, Y) = H(X) + H(Y \mid X)$.

Q: Give three expressions for mutual information.
A: $H(X) - H(X \mid Y)$, $H(X) + H(Y) - H(X, Y)$, $D_{\mathrm{KL}}(p(x, y)\,\|\,p(x)p(y))$.

Q: How are cross-entropy, entropy and KL related?
A: $H(p, q) = H(p) + D_{\mathrm{KL}}(p\,\|\,q)$.

Q: State Gibbs' inequality and the key step of its proof.
A: $D_{\mathrm{KL}}(p\,\|\,q) \ge 0$ with equality iff $p = q$; use $\ln t \le t - 1$ on $t = q/p$.

Q: Which KL direction does maximum likelihood minimise, and which does variational inference?
A: Maximum likelihood: forward $D_{\mathrm{KL}}(p_{\text{data}}\,\|\,q_\theta)$, mass-covering. Variational inference: reverse $D_{\mathrm{KL}}(q\,\|\,p_{\text{posterior}})$, mode-seeking.

Q: What is the differential entropy of $N(\mu, \sigma^2)$?
A: $\frac12\ln(2\pi e\sigma^2)$ nats.

Q: What is the VAE's KL penalty for a diagonal Gaussian encoder against $N(0, I)$?
A: $-\frac12\sum_j(1 + \ln\sigma_j^2 - \mu_j^2 - \sigma_j^2)$.

Q: What does t-SNE's perplexity mean?
A: $2^{H}$ of each point's neighbour distribution (H in bits): the effective number of neighbours.

# Questions
::: q mcq d1 id=ie-01 sec=1
Which of these is minimised when a neural network classifier is trained in the standard way?
- [ ] The entropy of the inputs
- [ ] The mutual information between the inputs and the labels
- [x] The cross-entropy between the labels and the predicted probabilities
- [ ] The reverse KL from the labels to the model
- [ ] The differential entropy of the weights
--- explanation
The standard classification loss is cross-entropy (log loss), the average negative log-likelihood. The input entropy and the input-label mutual information are properties of the data, not things training changes; reverse KL is the variational inference objective.
:::

::: q numeric d1 id=ie-02 sec=2 answer=5.17 tol=0.01
What is the surprisal, in bits, of rolling a six twice in a row on a fair die? Give two decimal places.
--- explanation
The probability is $1/36$, so the surprisal is $\log_236 = 2\log_26 \approx 5.17$ bits. Independent events add: $2.585 + 2.585$.
:::

::: q mcq d1 id=ie-03 sec=2 kind=detail
Which requirement forces the information content of an event to be a logarithm of its probability?
- [ ] That rare events carry less information
- [x] That information from independent events adds, so $I(pq) = I(p) + I(q)$
- [ ] That information is always an integer number of bits
- [ ] That information is bounded above by 1
- [ ] That certain events carry 1 bit
--- explanation
Additivity over independent events turns multiplication of probabilities into addition of information, which (with monotonicity) only the logarithm does. Rare events carry more, not less; certain events carry 0 bits; surprisal is unbounded and need not be an integer.
:::

::: q numeric d1 id=ie-04 sec=2 kind=detail answer=1.4427 tol=0.001
How many bits are there in one nat? Give four decimal places.
--- explanation
$1/\ln 2 \approx 1.4427$ bits. Conversely 1 bit is $\ln 2 \approx 0.6931$ nats.
:::

::: q numeric d1 id=ie-05 sec=3 answer=0.469 tol=0.002
What is the entropy, in bits, of a coin with $P(\text{heads}) = 0.1$? Give three decimal places.
--- explanation
$-0.1\log_20.1 - 0.9\log_20.9 \approx 0.3322 + 0.1368 = 0.469$ bits.
:::

::: q mcq d2 id=ie-06 sec=3
Which distribution on six outcomes has the largest entropy?
- [ ] $(0.5, 0.1, 0.1, 0.1, 0.1, 0.1)$
- [x] $(\frac16, \frac16, \frac16, \frac16, \frac16, \frac16)$
- [ ] $(1, 0, 0, 0, 0, 0)$
- [ ] $(0.5, 0.5, 0, 0, 0, 0)$
- [ ] They all have the same entropy because they have six outcomes
--- explanation
Entropy is maximised by the uniform distribution, at $\log_26 \approx 2.585$ bits. The first option has about 2.161 bits, the point mass 0, and the two-way split 1 bit. Entropy depends on the probabilities, not just the number of outcomes.
:::

::: q written d2 id=ie-07 sec=3 marks=4
Prove that the entropy of a distribution on $K$ outcomes satisfies $H(X) \le \ln K$ (in nats), with equality if and only if the distribution is uniform.
--- markscheme
- M1 Writes $H(X) - \ln K = \sum_kp_k\ln\frac{1}{Kp_k}$ over outcomes with $p_k > 0$.
- M1 Applies $\ln t \le t - 1$ with $t = 1/(Kp_k)$.
- A1 Obtains $\le \sum_{k:p_k>0}\frac1K - 1 \le 0$.
- B1 Equality: $\ln t = t - 1$ only at $t = 1$, so $p_k = 1/K$ for all present outcomes and all $K$ present; that is uniform.
--- model
Sum over $k$ with $p_k > 0$. Then $H(X) - \ln K = \sum_kp_k\ln\frac1{p_k} - \sum_kp_k\ln K = \sum_kp_k\ln\frac{1}{Kp_k}$. Since $\ln t \le t - 1$ for $t > 0$, this is at most $\sum_kp_k\big(\frac{1}{Kp_k} - 1\big) = \frac{m}{K} - 1$, where $m \le K$ is the number of outcomes with $p_k > 0$, so it is at most 0. Equality in $\ln t \le t - 1$ holds only at $t = 1$, so we need $Kp_k = 1$ for every present outcome, and $m = K$ for the last step: every $p_k = 1/K$. Conversely the uniform distribution has $H = \ln K$.
--- explanation
This is Gibbs' inequality for $D_{\mathrm{KL}}(p\,\|\,u) = \ln K - H(p) \ge 0$. Examiners want the equality condition stated.
:::

::: q numeric d2 id=ie-08 sec=3 kind=detail answer=30 tol=0.01
What is the perplexity of a uniform distribution over 30 neighbours?
--- explanation
Its entropy is $\log_230$ bits, so the perplexity $2^H$ is exactly 30. This is why t-SNE's perplexity is read as an effective number of neighbours.
:::

::: q mcq d2 id=ie-09 sec=4 kind=detail
Which set of codeword lengths can be the lengths of a binary prefix code?
- [ ] 1, 1, 2
- [ ] 1, 2, 2, 2
- [x] 1, 2, 3, 3
- [ ] 2, 2, 2, 2, 2
- [ ] 1, 2, 2, 3
--- explanation
Kraft: $\frac12 + \frac14 + \frac18 + \frac18 = 1 \le 1$. The others sum to $1.25$, $1.25$, $1.25$ and $1.125$, all above 1, so no prefix code has those lengths.
:::

::: q numeric d2 id=ie-10 sec=4 kind=detail answer=1.9 tol=0.001
In the Huffman visual, what is the expected codeword length, in bits per symbol, for probabilities 0.4, 0.3, 0.2, 0.1?
--- explanation
Lengths 1, 2, 3, 3 give $0.4 + 0.6 + 0.6 + 0.3 = 1.9$ bits, against an entropy of about 1.846 bits and a fixed-length cost of 2 bits.
:::

::: q written d3 id=ie-11 sec=4 marks=5
Let a prefix code have lengths $\ell_k$ for outcomes with probabilities $p_k$. (a) Prove that its expected length satisfies $\bar L \ge H(X)$ in bits. (b) Show that the lengths $\ell_k = \lceil\log_2(1/p_k)\rceil$ give a prefix code with $\bar L < H(X) + 1$.
--- markscheme
- M1 Defines $q_k = 2^{-\ell_k}/S$ with $S = \sum_j2^{-\ell_j} \le 1$ by Kraft.
- M1 Writes $\bar L - H = \sum_kp_k\log_2\frac{p_k}{q_k} - \log_2S$.
- A1 Concludes $\ge 0$ by Gibbs' inequality and $S \le 1$.
- M1 For (b), shows $2^{-\ell_k} \le p_k$, so the Kraft sum is at most 1 and a prefix code exists.
- A1 Uses $\ell_k < \log_2(1/p_k) + 1$ to get $\bar L < H + 1$.
--- model
(a) By Kraft, $S = \sum_j2^{-\ell_j} \le 1$. Let $q_k = 2^{-\ell_k}/S$, a probability distribution, so $\ell_k = -\log_2q_k - \log_2S$. Then $\bar L - H = \sum_kp_k\ell_k + \sum_kp_k\log_2p_k = \sum_kp_k\log_2\frac{p_k}{q_k} - \log_2S = D_{\mathrm{KL}}(p\,\|\,q) - \log_2S$. The KL term is non-negative by Gibbs' inequality and $-\log_2S \ge 0$ because $S \le 1$, so $\bar L \ge H$. (b) With $\ell_k = \lceil\log_2(1/p_k)\rceil \ge \log_2(1/p_k)$ we get $2^{-\ell_k} \le p_k$, so $\sum_k2^{-\ell_k} \le 1$ and by Kraft a prefix code with these lengths exists. Also $\ell_k < \log_2(1/p_k) + 1$, so $\bar L = \sum p_k\ell_k < \sum p_k\log_2(1/p_k) + 1 = H + 1$.
--- explanation
This is the symbol-by-symbol source coding theorem. Equality in (a) needs every $p_k$ to be a power of $\frac12$.
:::

::: q numeric d2 id=ie-12 sec=5 answer=0.7145 tol=0.001
For the weather and umbrella table, what is $H(Y \mid X)$ in bits? Give four decimal places.
--- explanation
$H(Y \mid X) = 0.4H_b(0.75) + 0.6H_b(1/6) \approx 0.4(0.8113) + 0.6(0.6500) = 0.7145$ bits, which also equals $H(X, Y) - H(X) \approx 1.6855 - 0.9710$.
:::

::: q mcq d2 id=ie-13 sec=5 kind=detail
Which statement about conditional entropy is always true?
- [ ] $H(Y \mid X = x) \le H(Y)$ for every value $x$
- [x] $H(Y \mid X) \le H(Y)$, with equality if and only if $X$ and $Y$ are independent
- [ ] $H(Y \mid X) = H(X \mid Y)$
- [ ] $H(Y \mid X) = H(Y) - H(X)$
- [ ] $H(Y \mid X)$ can be negative for discrete variables
--- explanation
Conditioning reduces entropy on average, not for every observed value: a surprising observation can raise uncertainty. $H(Y \mid X)$ and $H(X \mid Y)$ differ unless $H(X) = H(Y)$; the correct identity is $H(Y \mid X) = H(X, Y) - H(X)$; discrete conditional entropy is never negative.
:::

::: q numeric d1 id=ie-14 sec=5 answer=0 tol=0
If $Y = g(X)$ is a deterministic function of a discrete variable $X$, what is $H(Y \mid X)$?
--- explanation
Once $X$ is known, $Y$ is certain, so every slice has entropy 0. Then $H(X, Y) = H(X)$. But $H(X \mid Y)$ need not be 0: for $Y = X^2$ with $X \in \{-1, 0, 1\}$, knowing $Y = 1$ leaves $X = \pm1$ uncertain.
:::

::: q numeric d2 id=ie-15 sec=6 answer=0.918 tol=0.002
$X$ is uniform on $\{-1, 0, 1\}$ and $Y = X^2$. What is $I(X; Y)$ in bits? Give three decimal places.
--- explanation
$Y$ is a function of $X$, so $H(Y \mid X) = 0$ and $I(X; Y) = H(Y)$. $Y$ is 0 with probability $\frac13$ and 1 with probability $\frac23$, so $H(Y) = H_b(\frac13) \approx 0.918$ bits, even though the correlation of $X$ and $Y$ is 0.
:::

::: q numeric d2 id=ie-16 sec=6 kind=detail answer=0.296 tol=0.002
In the decision tree example, a node with 10 positive and 10 negative examples is split into 12 (9 positive) and 8 (1 positive). What is the information gain in bits? Give three decimal places.
--- explanation
$1 - [\frac{12}{20}H_b(0.75) + \frac{8}{20}H_b(0.125)] \approx 1 - [0.6(0.8113) + 0.4(0.5436)] \approx 0.296$ bits.
:::

::: q mcq d2 id=ie-17 sec=6 kind=detail
What does the data processing inequality say?
- [ ] Processing data always reduces its entropy
- [x] If $X \to Y \to Z$ is a Markov chain, then $I(X; Z) \le I(X; Y)$
- [ ] $I(X; Y) \le I(X; Z)$ for any $Z$
- [ ] Normalising data increases mutual information with the labels
- [ ] Mutual information is preserved by any function
--- explanation
Processing $Y$ into $Z$ cannot create information about $X$. It concerns mutual information with the source, not the entropy of the data itself (an invertible transform keeps entropy; adding noise can raise it). Only invertible processing is guaranteed to preserve $I$.
:::

::: q numeric d2 id=ie-18 sec=7 answer=0.0995 tol=0.0005
For $p = (0.5, 0.3, 0.2)$ and the uniform $q$ on three outcomes, what is $D_{\mathrm{KL}}(p\,\|\,q)$ in bits? Give four decimal places.
--- explanation
$\log_23 - H(p) \approx 1.5850 - 1.4855 = 0.0995$ bits. The reverse direction is about 0.1013 bits.
:::

::: q mcq d2 id=ie-19 sec=7
Why is the KL divergence not a distance (metric)?
- [ ] It can be negative
- [ ] It is zero for some pairs of different distributions
- [x] It is not symmetric and does not satisfy the triangle inequality
- [ ] It is only defined for Gaussians
- [ ] It is always infinite for continuous distributions
--- explanation
Gibbs' inequality shows it is non-negative and zero only for equal distributions, but $D_{\mathrm{KL}}(p\,\|\,q) \ne D_{\mathrm{KL}}(q\,\|\,p)$ in general and the triangle inequality fails. It is defined for any pair of distributions (possibly infinite), and it is finite for most pairs of continuous ones, such as two Gaussians.
:::

::: q mcq d2 id=ie-20 sec=7 kind=detail
A model gives probability 0 to an outcome that occurs in the data. What is $D_{\mathrm{KL}}(p_{\text{data}}\,\|\,q_{\text{model}})$?
- [ ] 0
- [ ] 1 bit
- [ ] $\log K$
- [x] Infinite
- [ ] Undefined only if the outcome is rare
--- explanation
The term $p(x)\log\frac{p(x)}{0}$ is infinite whenever $p(x) > 0$, however small. This is why predicted probabilities are clipped away from 0 and estimated distributions are smoothed with pseudocounts.
:::

::: q written d2 id=ie-21 sec=8 marks=4
Show that, for a model $q_\theta$ and an empirical distribution $\hat p$ of $n$ observations, minimising the average negative log-likelihood is equivalent to minimising $D_{\mathrm{KL}}(\hat p\,\|\,q_\theta)$.
--- markscheme
- B1 Writes the average negative log-likelihood $-\frac1n\sum_i\log q_\theta(x_i)$.
- M1 Recognises it as $-\sum_x\hat p(x)\log q_\theta(x) = H(\hat p, q_\theta)$.
- M1 Splits $H(\hat p, q_\theta) = H(\hat p) + D_{\mathrm{KL}}(\hat p\,\|\,q_\theta)$.
- A1 Notes $H(\hat p)$ does not depend on $\theta$, so the minimisers coincide.
--- model
The average negative log-likelihood is $-\frac1n\sum_{i=1}^n\log q_\theta(x_i)$. Grouping equal observations, with $\hat p(x)$ the fraction of observations equal to $x$, this is $-\sum_x\hat p(x)\log q_\theta(x) = H(\hat p, q_\theta)$. By definition of KL, $H(\hat p, q_\theta) = H(\hat p) + D_{\mathrm{KL}}(\hat p\,\|\,q_\theta)$. The entropy of the data, $H(\hat p)$, does not involve $\theta$, so the $\theta$ that minimises the average negative log-likelihood is the one that minimises $D_{\mathrm{KL}}(\hat p\,\|\,q_\theta)$. Maximum likelihood therefore picks the model closest to the data in forward KL.
--- explanation
The same argument with inputs, $-\frac1n\sum\log q_\theta(y_i \mid x_i)$, shows that cross-entropy training of a classifier is maximum likelihood.
:::

::: q numeric d1 id=ie-22 sec=8 kind=detail answer=1.609 tol=0.002
A classifier gives probability 0.2 to the correct class. What is its cross-entropy loss in nats for that example? Give three decimal places.
--- explanation
$-\ln 0.2 \approx 1.609$ nats. With 0.7 on the correct class it would be about 0.357.
:::

::: q mcq d2 id=ie-23 sec=8
A 4-class classifier has validation cross-entropy 1.5 nats. What can you conclude?
- [ ] It is perfect
- [ ] It is better than uniform guessing, because $1.5 < 2$
- [x] It is worse than predicting uniformly at random, because $\ln 4 \approx 1.386 < 1.5$
- [ ] Nothing, because cross-entropy has no reference value
- [ ] Its accuracy must be below 25%
--- explanation
Uniform predictions give $\ln 4 \approx 1.386$ nats on every example. A higher loss means worse probabilities than guessing, often because of overconfident mistakes. The value 2 is $\log_24$ in bits, the wrong unit. Accuracy can still be above 25%, because accuracy only looks at the largest probability.
:::

::: q mcq d2 id=ie-24 sec=9
A single Gaussian $q$ is fitted to a two-mode distribution $p$ by minimising $D_{\mathrm{KL}}(q\,\|\,p)$. What typically happens?
- [ ] $q$ covers both modes, with its mean between them
- [x] $q$ locks onto one mode and under-represents the overall spread
- [ ] $q$ becomes uniform
- [ ] $q$ matches the mean and variance of $p$
- [ ] The divergence is infinite for any Gaussian
--- explanation
Reverse KL averages over $q$ and blows up where $q$ has mass but $p$ is tiny, so $q$ avoids the valley and sits on one mode (mode-seeking). Matching mean and variance, with $q$ spanning both modes, is the forward-KL solution. The divergence is finite.
:::

::: q numeric d3 id=ie-25 sec=9 kind=detail answer=4.25 tol=0.01
In worked example 4, what is the variance of the Gaussian that minimises the forward KL $D_{\mathrm{KL}}(p\,\|\,q)$, for $p = \frac12N(-2, 0.5^2) + \frac12N(2, 0.5^2)$?
--- explanation
Forward KL to a Gaussian is minimised by moment matching. The mixture variance is the component variance plus the variance of the component means: $0.25 + 4 = 4.25$.
:::

::: q mcq d2 id=ie-26 sec=9 kind=detail
Why does t-SNE preserve local neighbourhoods better than distances between clusters?
- [ ] It minimises reverse KL, which ignores neighbours
- [x] Its cost $D_{\mathrm{KL}}(P\,\|\,Q)$ heavily penalises placing true neighbours (large $P$) far apart, while placing non-neighbours close (small $P$) costs little
- [ ] It uses mutual information instead of KL
- [ ] Its perplexity is always 30
- [ ] It maximises the entropy of the embedding
--- explanation
The expectation is under the high-dimensional $P$: terms with large $p_{ij}$ and small $q_{ij}$ are expensive, so neighbours stay together; terms with small $p_{ij}$ contribute little whatever $q_{ij}$ is, so global arrangements are weakly constrained. Perplexity is a tuning parameter, not fixed.
:::

::: q numeric d2 id=ie-27 sec=10 answer=0.443 tol=0.002
What is $D_{\mathrm{KL}}(N(1, 1)\,\|\,N(0, 4))$ in nats? (The second argument has variance 4.) Give three decimal places.
--- explanation
$\ln\frac{2}{1} + \frac{1 + (1 - 0)^2}{2 \times 4} - \frac12 = 0.6931 + 0.25 - 0.5 \approx 0.443$ nats. The reverse direction is about 1.307 nats.
:::

::: q numeric d2 id=ie-28 sec=10 kind=detail answer=0.818 tol=0.002
For one latent dimension, a VAE encoder outputs $\mu = 1$ and $\sigma = 0.5$. What is the KL penalty against $N(0, 1)$, in nats? Give three decimal places.
--- explanation
$-\frac12(1 + \ln 0.25 - 1 - 0.25) = -\frac12(-1.3863 - 0.25) \approx 0.818$ nats.
:::

::: q mcq d2 id=ie-29 sec=10 kind=detail
Which statement about the differential entropy $h(X)$ of a continuous variable is true?
- [ ] It is always non-negative
- [ ] It is unchanged when $X$ is multiplied by a constant
- [x] It can be negative, for example for a uniform distribution on $[0, 0.5]$
- [ ] It equals the limit of the discrete entropy of finer and finer binnings
- [ ] It is largest for the uniform distribution on $\mathbb{R}$ with a given variance
--- explanation
Uniform on $[0, a]$ has $h = \log a$, which is $\log 0.5 < 0$ here. Rescaling adds $\log|c|$; binned entropy diverges like $h - \log\Delta$; with a fixed variance the Gaussian, not the uniform, maximises $h$.
:::

::: q numeric d2 id=ie-30 sec=11 answer=2.328 tol=0.003
In the stretch problem, what is the entropy in bits of the maximum-entropy distribution on $\{1, \dots, 6\}$ with mean 4.5? Give three decimal places.
--- explanation
With $\lambda \approx 0.3710$, $p \approx (0.0544, 0.0788, 0.1142, 0.1654, 0.2398, 0.3475)$ and $H \approx 2.328$ bits, about 0.257 bits less than a fair die.
:::

::: q mcq d2 id=ie-31 sec=11 kind=detail
Among all distributions on the real line with a given mean and variance, which has the largest differential entropy?
- [ ] The uniform distribution
- [ ] The exponential distribution
- [x] The normal distribution
- [ ] The Laplace distribution
- [ ] The Cauchy distribution
--- explanation
Maximising entropy with constraints on $\mathbb{E}[X]$ and $\mathbb{E}[X^2]$ gives $f \propto e^{\lambda_1x + \lambda_2x^2}$, a Gaussian. The exponential is the maximiser on $[0, \infty)$ with a fixed mean; the Cauchy has no variance.
:::

::: q mcq d2 id=ie-32 sec=12
You compute `scipy.stats.entropy(p, q)` for two probability vectors. What does it return?
- [ ] The cross-entropy $H(p, q)$ in bits
- [x] The KL divergence $D_{\mathrm{KL}}(p\,\|\,q)$ in nats (after normalising $p$ and $q$)
- [ ] The KL divergence $D_{\mathrm{KL}}(q\,\|\,p)$
- [ ] The mutual information between $p$ and $q$
- [ ] The Jensen-Shannon divergence
--- explanation
With two arguments SciPy returns relative entropy, $\sum p\log(p/q)$, in natural units unless `base` is given. Cross-entropy is that plus $H(p)$.
:::

::: q mcq d2 id=ie-33 sec=12 kind=detail
The plug-in estimate of entropy from a small sample is typically:
- [ ] Unbiased
- [x] Biased downwards; the Miller-Madow correction adds $(K - 1)/(2n)$ nats
- [ ] Biased upwards; subtract $(K - 1)/(2n)$
- [ ] Exact if the sample is random
- [ ] Biased only for continuous data
--- explanation
Small samples look less uniform than the truth and miss rare categories, so entropy is underestimated (about 2.04 against 2.30 nats in the lesson's simulation with $K = 10$, $n = 20$). Plug-in mutual information is biased the other way, upwards.
:::

::: q mcq d1 id=ie-34 sec=13
An exam asks for $I(X; Y)$ when $Y = X$ and $X$ is uniform on 8 values. What is the answer?
- [ ] 0 bits
- [ ] 1 bit
- [x] 3 bits
- [ ] 8 bits
- [ ] It cannot be found without a table
--- explanation
$I(X; X) = H(X) - H(X \mid X) = H(X) - 0 = \log_28 = 3$ bits. A variable's information about itself is its entropy.
:::
