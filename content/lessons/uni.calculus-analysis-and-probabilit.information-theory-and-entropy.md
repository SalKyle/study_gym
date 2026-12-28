---
id: uni.calculus-analysis-and-probabilit.information-theory-and-entropy
title: Information theory and entropy
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Define surprisal and Shannon entropy, compute them for discrete distributions, and prove that $0 \le H(X) \le \log_2 n$ with equality exactly for certainty and for the uniform distribution.
- Define joint and conditional entropy, mutual information and relative entropy (KL divergence); prove the chain rule and Gibbs' inequality, and read off "conditioning reduces entropy".
- State and prove the Kraft inequality for prefix codes, state McMillan's extension to all uniquely decodable codes, and explain why prefix codes lose nothing.
- Prove the source coding theorem for symbol codes, $H(X) \le L^* < H(X) + 1$, and show how block coding drives the overhead to zero.
- Construct Huffman codes by hand and in code, and prove that Huffman's algorithm is optimal.
- Explain typical sequences and the asymptotic equipartition property, and use them to state Shannon's fixed-length source coding theorem.
- Compute the capacity of the binary symmetric and binary erasure channels, state the noisy-channel coding theorem with its converse, and compare real codes (repetition, Hamming) against capacity.

# Prerequisites
- *Probability theory: random variables and distributions* (this unit): expectation, independence, the weak law of large numbers.
- *Real analysis essentials: limits and convergence*: limits and the behaviour of $x \log x$ near 0.
- Logarithm laws, and Jensen's inequality for a concave function (stated and used below; proved for the case we need).
- Binary trees (from *Graph theory* in the MIT 6.1200 unit): depth, leaves, full binary trees.

# Why information theory matters for computer scientists
In 1948 Claude Shannon, an engineer at Bell Labs, published *A Mathematical Theory of Communication*. In one paper he defined a quantity, **entropy**, that measures how much information a source produces, and proved two theorems that set hard limits on every compression program and every communication system that would ever be built. Seventy-five years later those limits are still the targets: modern mobile and satellite codes operate within a fraction of a decibel of Shannon's capacity, and the best compressors are judged by how close they get to the entropy of their data.

For a computer scientist information theory shows up in at least five places.

- **Compression.** Every file format from ZIP to PNG to MP3 is a source code. Entropy tells you the best possible average number of bits per symbol, and Huffman and arithmetic coding are the classic ways to reach it.
- **Communication and storage.** Wi-Fi, 5G, QR codes, RAID arrays and SSDs all add redundancy to survive noise. Channel capacity says how much redundancy is unavoidable and promises that no more is needed.
- **Lower bounds for algorithms.** "Any comparison sort needs about $\log_2 n!$ comparisons" is an information argument: each comparison yields at most one bit, and you must learn which of $n!$ orders you have. The stretch problem makes this precise.
- **Machine learning.** Cross-entropy is the standard classification loss, KL divergence measures how far a model is from the data, and mutual information drives feature selection and decision trees. (The Data Science track's lesson *Information theory: entropy and KL divergence* develops these uses; this lesson concentrates on the coding theorems.)
- **Cryptography.** Shannon also founded the mathematical theory of secrecy: a one-time pad is perfectly secret exactly because the ciphertext has zero mutual information with the message.

At university the topic appears as Cambridge's Part II course *Information Theory* (lectures on entropy, source coding, Huffman codes, the asymptotic equipartition principle, channel capacity and the noisy-channel coding theorem), Stanford's EE376A, MIT 6.441, and as the closing part of many first and second year probability courses, including chapters in MIT 6.1200's probability unit. The level of this lesson matches the first half of those courses: every theorem is proved except the full noisy-channel coding theorem, whose proof idea is given.

Pause and predict: a source emits the letters A, B, C, D with probabilities $\frac12, \frac14, \frac18, \frac18$. You must encode a long message in binary. What is the smallest average number of bits per letter you think is achievable? Two bits per letter is easy (A=00, B=01, C=10, D=11). Can you beat it, and by how much?

# Surprisal and entropy
**Measuring surprise.** Suppose an event has probability $p$. How much information do you gain on learning that it happened? Shannon asked for a measure $I(p)$ with three natural properties:

1. $I(p) \ge 0$, and $I(1) = 0$: learning something certain tells you nothing.
2. $I$ is decreasing in $p$: rarer events are more informative.
3. For **independent** events, information adds: $I(pq) = I(p) + I(q)$.

Property 3 is the functional equation of the logarithm. If $I$ is also continuous, the only solutions are $I(p) = -c \log p$ for a constant $c > 0$. (Sketch: set $g(t) = I(e^{-t})$; then $g(s + t) = g(s) + g(t)$, and a continuous additive function on $[0, \infty)$ is linear, $g(t) = ct$.) Choosing logarithms to base 2 fixes the unit as the **bit**: a fair coin flip, with $p = \frac12$, carries exactly 1 bit.

**Definition (surprisal).** The *surprisal* or *self-information* of an outcome of probability $p$ is
$$h(p) = \log_2 \frac{1}{p} = -\log_2 p \text{ bits.}$$

A fair die roll showing 6 has surprisal $\log_2 6 \approx 2.585$ bits. An event of probability $\frac{1}{1024}$ has surprisal 10 bits: as much as ten fair coin flips all coming up heads.

**Definition (entropy).** For a discrete random variable $X$ taking values in a finite set $\mathcal{X}$ with probability mass function $p(x)$, the **entropy** of $X$ is the expected surprisal:
$$H(X) = \mathbb{E}\!\left[\log_2 \frac{1}{p(X)}\right] = -\sum_{x \in \mathcal{X}} p(x) \log_2 p(x),$$
with the convention $0 \log_2 0 = 0$, justified by the limit $\lim_{t \to 0^+} t \log t = 0$ from the analysis lesson. Entropy depends only on the **probabilities**, not on the values $X$ takes: relabelling outcomes does not change it.

For the opening source, $p = (\frac12, \frac14, \frac18, \frac18)$:
$$H = \tfrac12 \cdot 1 + \tfrac14 \cdot 2 + \tfrac18 \cdot 3 + \tfrac18 \cdot 3 = 1.75 \text{ bits.}$$
So the prediction's answer, which the next sections prove, is 1.75 bits per letter, and the code A=0, B=10, C=110, D=111 achieves it exactly: its average length is $\frac12 \cdot 1 + \frac14 \cdot 2 + \frac18 \cdot 3 + \frac18 \cdot 3 = 1.75$. Each letter's codeword length equals its surprisal. That is no accident.

**The binary entropy function.** For a single biased coin with $\Pr[\text{heads}] = p$, the entropy is
$$H_2(p) = -p \log_2 p - (1 - p)\log_2(1 - p).$$
It is 0 at $p = 0$ and $p = 1$ (no uncertainty), symmetric about $p = \frac12$, and reaches its maximum of 1 bit at $p = \frac12$. Useful values to remember: $H_2(0.1) \approx 0.469$, $H_2(0.11) \approx 0.500$, $H_2(0.25) \approx 0.811$.

::: viz plot x=0:1 y=0:1.7 | The first curve is the binary entropy H2(x): find its maximum of 1 bit at x = 0.5 and check that it falls steeply near 0 and 1, so a slightly biased coin is almost as unpredictable as a fair one but a very biased coin is almost free to encode. The second curve is the entropy of a three-outcome distribution (x, q, 1 - x - q). With q = 0.33, its peak is close to log2 3, about 1.585, at x = (1 - q)/2. Drag q and watch the peak always sit where the two free probabilities are equal.
y = -(x*ln(x) + (1-x)*ln(1-x))/ln(2)
y = -(x*ln(x) + q*ln(q) + (1-x-q)*ln(1-x-q))/ln(2)
param q = 0.33 [0.05, 0.9]
:::

**Theorem (range of entropy).** If $X$ takes at most $n$ values, then
$$0 \le H(X) \le \log_2 n,$$
with $H(X) = 0$ exactly when $X$ is constant, and $H(X) = \log_2 n$ exactly when $X$ is uniform on $n$ values.

*Proof of the lower bound.* Each term $-p(x)\log_2 p(x)$ is non-negative because $0 \le p(x) \le 1$ makes $\log_2 p(x) \le 0$. A sum of non-negative terms is zero only if every term is zero, which forces each $p(x)$ to be 0 or 1; since they sum to 1, exactly one is 1 and $X$ is constant.

*Proof of the upper bound.* We use the inequality $\ln t \le t - 1$ for $t > 0$, with equality only at $t = 1$. (Proof: $f(t) = t - 1 - \ln t$ has $f'(t) = 1 - \frac1t$, negative on $(0, 1)$ and positive on $(1, \infty)$, so its minimum is $f(1) = 0$.) Sum over the support $S = \{x : p(x) > 0\}$, which has at most $n$ elements:
$$H(X) - \log_2 n = \sum_{x \in S} p(x) \log_2 \frac{1}{n\,p(x)} = \frac{1}{\ln 2}\sum_{x \in S} p(x) \ln \frac{1}{n\,p(x)} \le \frac{1}{\ln 2}\sum_{x \in S} p(x)\left(\frac{1}{n\,p(x)} - 1\right).$$
The right-hand side is $\frac{1}{\ln 2}\left(\frac{|S|}{n} - 1\right) \le 0$. Equality needs $\frac{1}{n p(x)} = 1$ for every $x$ in the support and $|S| = n$, that is, $p(x) = \frac1n$ for all $n$ values. $\blacksquare$

**Two readings of entropy.** It pays to hold two pictures in mind, because the hardest idea in the subject, that entropy *is* a number of bits, is understood through both.

- **Uncertainty before the outcome.** $H(X)$ is how uncertain you are about $X$, measured so that a uniform choice among $2^k$ options is exactly $k$ bits.
- **Bits needed after the outcome.** $H(X)$ is the average number of yes/no questions (or bits) needed to describe the outcome, if you ask cleverly. For the opening source: "Is it A?" (answered with certainty half the time after one question), then "Is it B?", then "Is it C?". The expected number of questions is 1.75.

The source coding theorem below is the precise statement that these two readings agree.

Pause and predict: which has more entropy, one roll of a fair four-sided die or two flips of a fair coin? (Both are uniform on four outcomes, so both have exactly 2 bits.)

# Joint entropy, conditional entropy, mutual information and relative entropy
**Joint entropy** is just the entropy of the pair:
$$H(X, Y) = -\sum_{x, y} p(x, y) \log_2 p(x, y).$$

**Conditional entropy** is the average remaining uncertainty about $Y$ once $X$ is known:
$$H(Y \mid X) = \sum_x p(x)\, H(Y \mid X = x) = -\sum_{x, y} p(x, y) \log_2 p(y \mid x).$$
Note the weighting: it is an **average over $x$** of the entropy of the conditional distribution, not the entropy of any single distribution.

**Theorem (chain rule).** $H(X, Y) = H(X) + H(Y \mid X)$.

*Proof.* Since $p(x, y) = p(x)\,p(y \mid x)$, we have $\log_2 \frac{1}{p(x, y)} = \log_2 \frac{1}{p(x)} + \log_2 \frac{1}{p(y \mid x)}$. Take expectations of both sides over $(X, Y)$: the left is $H(X, Y)$, the first term on the right is $H(X)$ (it depends only on $x$), and the second is $H(Y \mid X)$. $\blacksquare$

The chain rule extends by induction to $H(X_1, \ldots, X_n) = \sum_{i} H(X_i \mid X_1, \ldots, X_{i-1})$: describe the first variable, then the second given the first, and so on.

**Relative entropy (KL divergence).** For two distributions $p$ and $q$ on the same set, with $q(x) > 0$ wherever $p(x) > 0$,
$$D(p \,\|\, q) = \sum_x p(x) \log_2 \frac{p(x)}{q(x)}.$$
Interpretation: if the data come from $p$ but you design your code for $q$ (giving outcome $x$ a codeword of length about $\log_2 \frac{1}{q(x)}$), your average length is $\sum_x p(x)\log_2\frac{1}{q(x)} = H(p) + D(p \,\|\, q)$. So $D$ is the **penalty in bits per symbol for using the wrong model**. It is not a distance: it is not symmetric, and it does not satisfy the triangle inequality.

**Theorem (Gibbs' inequality).** $D(p \,\|\, q) \ge 0$, with equality if and only if $p = q$.

*Proof.* Again use $\ln t \le t - 1$, now with $t = \frac{q(x)}{p(x)}$, summing over the support of $p$:
$$-D(p \,\|\, q) = \frac{1}{\ln 2}\sum_x p(x) \ln\frac{q(x)}{p(x)} \le \frac{1}{\ln 2}\sum_x p(x)\left(\frac{q(x)}{p(x)} - 1\right) = \frac{1}{\ln 2}\left(\sum_{x:\,p(x)>0} q(x) - 1\right) \le 0.$$
Equality requires $q(x) = p(x)$ on the support of $p$ and no mass of $q$ elsewhere, so $q = p$. $\blacksquare$

Notice that the upper bound $H(X) \le \log_2 n$ is the special case $q$ uniform: $D(p \,\|\, u) = \log_2 n - H(p) \ge 0$. One inequality, used twice; this is the workhorse of the whole subject.

**Mutual information** measures how much knowing one variable tells you about the other:
$$I(X; Y) = H(Y) - H(Y \mid X) = H(X) - H(X \mid Y) = H(X) + H(Y) - H(X, Y).$$
The three forms are equal by the chain rule applied both ways round. A fourth form shows why it is never negative:
$$I(X; Y) = \sum_{x, y} p(x, y) \log_2 \frac{p(x, y)}{p(x)\,p(y)} = D\big(p_{XY} \,\big\|\, p_X\, p_Y\big) \ge 0.$$
So $I(X; Y)$ is the KL divergence between the true joint distribution and the one you would have if $X$ and $Y$ were independent. It is zero exactly when they are independent.

**Corollary (conditioning reduces entropy).** $H(Y \mid X) \le H(Y)$, with equality exactly when $X$ and $Y$ are independent. On average, more information never increases uncertainty. (A *particular* observation can: learning that a rare symptom is present may leave a diagnosis more uncertain than before. The inequality is about the average over $x$.)

A diagram helps: draw $H(X)$ and $H(Y)$ as two overlapping discs. The overlap is $I(X; Y)$, the part of $H(X)$ outside the overlap is $H(X \mid Y)$, and the union is $H(X, Y)$. This picture is a memory aid for identities with two variables; with three variables the "region" for $I(X;Y;Z)$ can be negative, so do not trust it there.

**The data processing inequality.** If $X \to Y \to Z$ is a Markov chain ($Z$ depends on $X$ only through $Y$), then $I(X; Z) \le I(X; Y)$. Processing cannot create information about the source. The proof expands $I(X; Y, Z)$ by the chain rule for mutual information in two ways; it appears in the questions. The practical message for computer scientists: no clever post-processing of a noisy measurement recovers more than the measurement contained.

Pause and predict: if $Y = X$, what is $I(X; Y)$? (It is $H(X) - H(X \mid X) = H(X)$: a variable shares all its information with itself. This is why entropy is sometimes called *self-information*.)

# Symbol codes and the Kraft inequality
Now we turn entropy into bits on a wire. A **binary symbol code** $C$ assigns each source symbol $x$ a codeword $C(x)$, a finite string of 0s and 1s, of length $\ell(x)$. A message is encoded by concatenating codewords. The **expected length** is $L(C) = \sum_x p(x)\,\ell(x)$.

Three properties, each stronger than the last:

- **Non-singular**: distinct symbols get distinct codewords.
- **Uniquely decodable**: every finite concatenation of codewords can be split back into codewords in only one way.
- **Prefix (or prefix-free, or instantaneous)**: no codeword is a prefix of another.

The code $\{0, 01, 11\}$ is uniquely decodable but not prefix: after reading 0 you cannot tell whether a symbol has ended until you see what follows, so you may need unbounded look-ahead. The code $\{0, 10, 110, 111\}$ is prefix: you can decode each symbol the moment its last bit arrives. The code $\{0, 1, 01\}$ is non-singular but not uniquely decodable, because $01$ could be one symbol or two.

**Prefix codes are trees.** Draw a binary tree in which going left reads 0 and going right reads 1. A codeword is a path from the root; the prefix condition says no codeword's node lies on another codeword's path, so the codewords sit at the **leaves** of the subtree they span. Decoding walks from the root, outputs a symbol on reaching a leaf, and jumps back to the root.

**Theorem (Kraft inequality).** A binary prefix code with codeword lengths $\ell_1, \ldots, \ell_m$ exists **if and only if**
$$\sum_{i=1}^m 2^{-\ell_i} \le 1.$$

*Proof ($\Rightarrow$).* Let $\ell_{\max}$ be the longest length. Extend the tree to the full binary tree of depth $\ell_{\max}$, which has $2^{\ell_{\max}}$ leaves at the bottom. A codeword of length $\ell_i$ is the root of a subtree containing $2^{\ell_{\max} - \ell_i}$ of those bottom leaves. Because no codeword is a prefix of another, these subtrees are disjoint. So
$$\sum_i 2^{\ell_{\max} - \ell_i} \le 2^{\ell_{\max}},$$
and dividing by $2^{\ell_{\max}}$ gives the inequality.

*Proof ($\Leftarrow$).* Sort the lengths so $\ell_1 \le \ell_2 \le \cdots \le \ell_m$. Assign codewords greedily: the codeword for $\ell_i$ is the first $\ell_i$ bits of the binary expansion of $c_i = \sum_{j < i} 2^{-\ell_j}$. Interpreting codewords as dyadic intervals, codeword $i$ corresponds to $[c_i, c_i + 2^{-\ell_i})$; these intervals are disjoint, consecutive, and all fit inside $[0, 1)$ precisely because the Kraft sum is at most 1. Because $c_i$ is a multiple of $2^{-\ell_i}$ (each earlier term $2^{-\ell_j}$ with $\ell_j \le \ell_i$ is), the first $\ell_i$ bits of $c_i$ represent it exactly. Two binary strings are prefixes of one another exactly when their dyadic intervals are nested, and disjoint intervals are not nested, so the code is prefix. $\blacksquare$

The Kraft sum is a **budget**. Each codeword of length $\ell$ spends $2^{-\ell}$ of a total budget of 1: a 1-bit codeword spends half the budget, a 3-bit codeword one eighth. Short codewords are expensive; you cannot give every symbol a short one.

**Theorem (McMillan, 1956).** Every *uniquely decodable* binary code also satisfies $\sum_i 2^{-\ell_i} \le 1$.

*Proof.* Let $S = \sum_i 2^{-\ell_i}$ and consider $S^k$ for a positive integer $k$. Expanding the product,
$$S^k = \sum_{i_1, \ldots, i_k} 2^{-(\ell_{i_1} + \cdots + \ell_{i_k})} = \sum_{n = k}^{k \ell_{\max}} A_n 2^{-n},$$
where $A_n$ counts the sequences of $k$ codewords whose total length is $n$. Unique decodability means distinct sequences of codewords give distinct bit strings, and there are only $2^n$ bit strings of length $n$, so $A_n \le 2^n$. Hence $S^k \le k\ell_{\max}$. If $S > 1$, then $S^k$ grows exponentially in $k$ while $k \ell_{\max}$ grows linearly, which is impossible for large $k$. So $S \le 1$. $\blacksquare$

**Consequence.** Any lengths achievable by a uniquely decodable code are achievable by a prefix code (by Kraft, $\Leftarrow$). So restricting attention to prefix codes, which are far easier to decode, costs nothing at all. From now on, "code" means prefix code.

The proof of McMillan is a lovely example of a technique worth stealing: to show a quantity is at most 1, show its $k$th power grows at most polynomially.

Pause and predict: you have the codewords 0 and 10. How many codewords of length 3 can you still add while keeping the code prefix-free? (The budget used is $\frac12 + \frac14 = \frac34$, leaving $\frac14$, which buys exactly two codewords of length 3: 110 and 111.)

# The source coding theorem for symbol codes
**Theorem (source coding theorem for symbol codes).** Let $X$ have entropy $H(X)$. Every uniquely decodable binary code for $X$ has expected length $L \ge H(X)$. Moreover there is a prefix code with $L < H(X) + 1$. So the minimal expected length satisfies
$$H(X) \le L^* < H(X) + 1.$$

*Proof of the lower bound.* Let the code have lengths $\ell(x)$ and Kraft sum $K = \sum_x 2^{-\ell(x)} \le 1$ (by McMillan). Define a probability distribution $q(x) = 2^{-\ell(x)}/K$. Then $\ell(x) = \log_2 \frac{1}{q(x)} - \log_2 K$, and
$$L - H(X) = \sum_x p(x)\left(\log_2 \frac{1}{q(x)} - \log_2 K\right) - \sum_x p(x)\log_2\frac{1}{p(x)} = D(p \,\|\, q) + \log_2\frac{1}{K} \ge 0,$$
because $D \ge 0$ by Gibbs and $K \le 1$. Equality holds exactly when $K = 1$ and $q = p$, that is, when every $\ell(x) = \log_2 \frac{1}{p(x)}$. This needs every probability to be a power of $\frac12$ (a **dyadic** distribution), as in the opening example.

*Proof of the upper bound (Shannon's code).* Choose $\ell(x) = \left\lceil \log_2 \frac{1}{p(x)} \right\rceil$. Then $\ell(x) \ge \log_2 \frac{1}{p(x)}$, so $2^{-\ell(x)} \le p(x)$ and the Kraft sum is at most $\sum_x p(x) = 1$: a prefix code with these lengths exists. Also $\ell(x) < \log_2 \frac{1}{p(x)} + 1$; multiply by $p(x)$ and sum to get $L < H(X) + 1$. $\blacksquare$

The proof of the lower bound contains the deepest idea in the lesson, so here it is a second way. **A code is a probability model.** Any set of lengths satisfying Kraft with equality defines the distribution $q(x) = 2^{-\ell(x)}$: the code "believes" symbol $x$ has probability $2^{-\ell(x)}$. Its expected length is then $H(p) + D(p\,\|\,q)$: the entropy, which nobody can avoid, plus the price of the code's wrong beliefs. The best code is the one whose beliefs are closest to the truth, and no code beats the entropy because no model beats the truth. This is why compression and prediction are the same problem: a good compressor is a good probabilistic predictor, and vice versa. (Modern text compressors built on language models exploit exactly this.)

And a third way, numerically. For $p = (0.4, 0.3, 0.2, 0.1)$, the entropy is $H \approx 1.846$ bits. Shannon's lengths are $\lceil \log_2 2.5 \rceil = 2$, $\lceil \log_2 3.33 \rceil = 2$, $\lceil \log_2 5 \rceil = 3$ and $\lceil \log_2 10 \rceil = 4$, with Kraft sum $\frac14 + \frac14 + \frac18 + \frac1{16} = 0.6875$ and expected length $0.8 + 0.6 + 0.6 + 0.4 = 2.4$ bits. That is inside $[H, H + 1)$, but the unspent budget of $0.3125$ shows it is wasteful. Huffman's algorithm, next, spends the whole budget and does better.

**Block coding removes the overhead.** The "+1" can be a large fraction of $H$ when $H$ is small (a source with $H = 0.08$ bits per symbol still costs at least 1 bit per symbol with a symbol code). The fix is to code **blocks**: treat $n$ consecutive independent symbols $X^n = (X_1, \ldots, X_n)$ as one super-symbol. Independence gives $H(X^n) = nH(X)$ by the chain rule, so the theorem applied to blocks gives
$$nH(X) \le L_n^* < nH(X) + 1 \quad\Longrightarrow\quad H(X) \le \frac{L_n^*}{n} < H(X) + \frac1n.$$
The cost **per original symbol** tends to $H(X)$. Entropy is therefore exactly the compression limit: achievable to within any $\varepsilon > 0$, and never beatable. The price is a codebook that grows exponentially with $n$, which motivates arithmetic coding later.

# Huffman coding
In 1952 David Huffman, then a graduate student at MIT, found the optimal symbol code while trying to avoid a final exam: his professor, Robert Fano, offered the term paper as an alternative, and Huffman beat the method Fano and Shannon had published.

**Huffman's algorithm.**

1. Start with one node per symbol, weighted by its probability.
2. Repeatedly remove the two nodes of **smallest** weight, make them the two children of a new node whose weight is their sum, and put the new node back.
3. Stop when one node (the root) remains. Label each left edge 0 and each right edge 1; each symbol's codeword is its path from the root.

With a priority queue this takes $O(m \log m)$ time for $m$ symbols. Ties may be broken any way; different tie-breaks can give different lengths for individual symbols but always the same, optimal, expected length.

::: viz steps | Huffman's algorithm on five symbols with probabilities A 0.3, B 0.25, C 0.2, D 0.15, E 0.1. Before each Next, predict which two nodes will be merged.
**Start.** Five nodes: A 0.30, B 0.25, C 0.20, D 0.15, E 0.10. The entropy is $H \approx 2.228$ bits.
--- step
**Merge 1.** The two smallest are E (0.10) and D (0.15). Merge them into DE with weight 0.25. Nodes: A 0.30, B 0.25, DE 0.25, C 0.20.
--- step
**Merge 2.** The two smallest are C (0.20) and one of the 0.25 nodes. There is a tie: choose B. Merge into BC with weight 0.45. Nodes: BC 0.45, A 0.30, DE 0.25.
--- step
**Merge 3.** The two smallest are DE (0.25) and A (0.30). Merge into ADE with weight 0.55. Nodes: ADE 0.55, BC 0.45.
--- step
**Merge 4.** Merge the last two into the root, weight 1. Read off the codewords: A = 00, D = 010, E = 011, B = 10, C = 11.
--- step
**Check.** Lengths 2, 2, 2, 3, 3 give $L = 0.3 \cdot 2 + 0.25 \cdot 2 + 0.2 \cdot 2 + 0.15 \cdot 3 + 0.1 \cdot 3 = 2.25$ bits, within 0.022 bits of the entropy. The Kraft sum is $3 \cdot \tfrac14 + 2 \cdot \tfrac18 = 1$: Huffman always spends the whole budget. Had you merged C with DE instead of B in step 2, the codewords would change but the lengths and $L = 2.25$ would not.
:::

Here is a complete implementation. It keeps, for each subtree, a dictionary of partial codewords and prepends a bit at each merge.

```python
import heapq
from math import log2

def entropy(probs):
    """Shannon entropy in bits; zero probabilities contribute nothing."""
    return -sum(p * log2(p) for p in probs.values() if p > 0)

def huffman(probs):
    """Return a dict symbol -> codeword for a binary Huffman code."""
    # Each heap entry: (probability, tie-break counter, {symbol: partial codeword})
    heap = [(p, i, {s: ""}) for i, (s, p) in enumerate(probs.items())]
    heapq.heapify(heap)
    counter = len(heap)
    while len(heap) > 1:
        p0, _, c0 = heapq.heappop(heap)   # least probable subtree
        p1, _, c1 = heapq.heappop(heap)   # second least probable
        merged = {s: "0" + w for s, w in c0.items()}
        merged.update({s: "1" + w for s, w in c1.items()})
        heapq.heappush(heap, (p0 + p1, counter, merged))
        counter += 1
    return heap[0][2]

probs = {"A": 0.3, "B": 0.25, "C": 0.2, "D": 0.15, "E": 0.1}
code = huffman(probs)
L = sum(probs[s] * len(w) for s, w in code.items())
print(sorted(code.items()))
print(f"H = {entropy(probs):.4f} bits, L = {L:.4f} bits")
```

It prints `[('A', '11'), ('B', '01'), ('C', '00'), ('D', '101'), ('E', '100')]` and `H = 2.2282 bits, L = 2.2500 bits`. The program makes the same merges as the hand tree (it also pairs C with B in merge 2) but labels the two children of each merge the other way round, so its codewords differ from the hand tree's while the lengths, and hence $L$, agree. The tie-break counter matters in Python: without it, two equal probabilities would make `heapq` compare the dictionaries, which raises an error.

**Theorem (optimality of Huffman codes).** For any distribution, the Huffman code has the minimum expected length among all prefix codes (and so, by McMillan, among all uniquely decodable codes).

The proof rests on two lemmas. Order the symbols so that $p_1 \ge p_2 \ge \cdots \ge p_m$.

**Lemma 1.** There is an optimal code in which the two least probable symbols, $m - 1$ and $m$, are **siblings at the greatest depth**.

*Proof.* Take any optimal code. (i) If $p_i > p_j$ then $\ell_i \le \ell_j$: otherwise swapping the two codewords changes the expected length by $(p_i - p_j)(\ell_j - \ell_i) < 0$, contradicting optimality. So the least probable symbol may be taken to have maximal length. (ii) In an optimal tree every internal node has two children: a node with one child could be removed, shortening every codeword below it. So the deepest leaf has a sibling, which is also a leaf at the maximal depth. (iii) Swap symbols so that symbols $m - 1$ and $m$ occupy this sibling pair; by (i) the swap does not increase the expected length. $\blacksquare$

**Lemma 2 (reduction).** Merge symbols $m - 1$ and $m$ into one symbol of probability $p_{m-1} + p_m$, giving a source with $m - 1$ symbols. If $C'$ is any prefix code for the reduced source, splitting the merged leaf into two children gives a code $C$ for the original source with
$$L(C) = L(C') + p_{m-1} + p_m,$$
because the two symbols each sit one level below the merged leaf and every other length is unchanged. Conversely, any code for the original source in which $m - 1$ and $m$ are siblings collapses to a code for the reduced source with the same relation.

*Proof of the theorem* by induction on $m$. For $m = 2$, Huffman gives two 1-bit codewords, which is clearly optimal. Suppose Huffman is optimal for every source with $m - 1$ symbols. On an $m$-symbol source, Huffman first merges the two least probable symbols and then builds the Huffman code $H'$ for the reduced source, which by hypothesis is optimal for it, and finally splits: $L(\text{Huffman}) = L(H') + p_{m-1} + p_m$. By Lemma 1 there is an optimal code $C^*$ for the original source with $m - 1$ and $m$ as deepest siblings; collapsing them gives a code $C'^*$ for the reduced source with $L(C^*) = L(C'^*) + p_{m-1} + p_m$. Since $H'$ is optimal for the reduced source, $L(H') \le L(C'^*)$, so $L(\text{Huffman}) \le L(C^*)$. Huffman is optimal. $\blacksquare$

**Limits of Huffman coding.** Huffman is optimal among codes that encode **one symbol at a time**. It still pays up to nearly 1 bit per symbol over the entropy when one symbol is very likely: for a source with $\Pr[0] = 0.99$, $H_2(0.01) \approx 0.081$ bits, yet any symbol code costs at least 1 bit per symbol, more than twelve times the entropy. Block Huffman codes fix this but need codebooks of size $2^n$. Huffman also needs the probabilities in advance, and the decoder must know the tree.

# Typical sequences and the asymptotic equipartition property
Huffman's theorem is about symbol-by-symbol codes. Shannon's original source coding theorem looks at long blocks and asks a sharper question: if we use **fixed-length** codewords for blocks of $n$ symbols and allow a small probability of failure, how many bits do we need? The answer explains *why* entropy is the right number.

Let $X_1, X_2, \ldots$ be independent with the same distribution $p$. The probability of a particular sequence $x^n = (x_1, \ldots, x_n)$ is $p(x^n) = \prod_i p(x_i)$, so
$$-\frac1n \log_2 p(X^n) = \frac1n \sum_{i=1}^n \log_2 \frac{1}{p(X_i)}.$$
The right-hand side is an average of $n$ independent copies of the surprisal, whose mean is $H(X)$. By the **weak law of large numbers**:

**Theorem (asymptotic equipartition property, AEP).** For every $\varepsilon > 0$,
$$\Pr\left[\left| -\frac1n \log_2 p(X^n) - H(X)\right| \le \varepsilon\right] \to 1 \quad \text{as } n \to \infty.$$

In words: with high probability, the sequence you actually observe has probability close to $2^{-nH}$. Define the **typical set** $A_\varepsilon^{(n)}$ as the sequences with $2^{-n(H + \varepsilon)} \le p(x^n) \le 2^{-n(H - \varepsilon)}$. Three facts follow.

1. $\Pr[X^n \in A_\varepsilon^{(n)}] > 1 - \varepsilon$ for large $n$ (the AEP).
2. $|A_\varepsilon^{(n)}| \le 2^{n(H + \varepsilon)}$. *Proof:* $1 \ge \sum_{x^n \in A} p(x^n) \ge |A| \cdot 2^{-n(H + \varepsilon)}$.
3. $|A_\varepsilon^{(n)}| \ge (1 - \varepsilon) 2^{n(H - \varepsilon)}$ for large $n$. *Proof:* $1 - \varepsilon < \Pr[A] \le |A| \cdot 2^{-n(H - \varepsilon)}$.

So the typical set has about $2^{nH}$ members, each of probability about $2^{-nH}$, and between them they carry almost all the probability. "Equipartition" names this: the probability is shared out almost equally among about $2^{nH}$ sequences.

**Fixed-length source coding theorem.** Index the typical sequences with $\lceil n(H + \varepsilon) \rceil$ bits and give up (or send a flag and the raw block) on the rest. The rate is about $H + \varepsilon$ bits per symbol and the failure probability tends to 0. Conversely, any set of $2^{n(H - \delta)}$ sequences has probability tending to 0, so no fixed-length scheme at a rate below $H$ can succeed. The limit is $H$ once again, now from a counting argument rather than from Kraft.

Make it concrete with a coin that shows 1 with probability $0.1$ and $n = 100$ flips. There are $2^{100}$ possible sequences, but $nH_2(0.1) \approx 46.9$, so only about $2^{47}$ of them matter. Typical sequences have about ten 1s. The number of 1s is binomial with $n = 100$, $p = 0.1$.

::: viz distribution dist=binomial n=100 p=0.1 a=5 b=15 | The number of 1s in 100 flips of a coin with P(1) = 0.1. The shaded bars, 5 to 15 ones, hold about 0.936 of the probability, yet the sequences with that many 1s number only about 2 to the 58, a vanishing fraction of the 2 to the 100 sequences. Notice also that the single most likely sequence, all zeros, sits at the far left with negligible total probability: the most probable sequence is not typical. Increase n and watch the bulk concentrate around 0.1n.
:::

**The most probable sequence is not typical.** The all-zeros sequence has probability $0.9^{100} \approx 2.7 \times 10^{-5}$, far more than a typical sequence's $2^{-46.9} \approx 7.6 \times 10^{-15}$. Yet it is atypical, because its surprisal per symbol, $\log_2 \frac{1}{0.9} \approx 0.152$, is far from $H = 0.469$. There is only one such sequence, whereas there are about $2^{47}$ typical ones. Typicality is about **where the probability mass is**, not about which individual outcome is most likely. This trips up many students, and Cambridge examiners like to test it.

(A count check on the figure: the sequences with between 5 and 15 ones number $\sum_{k=5}^{15}\binom{100}{k} \approx 2^{58.1}$. That is more than $2^{46.9}$ because a fixed band of counts is a cruder set than the typical set, but still only a fraction $2^{-41.9}$ of all sequences.)

# Stream codes: arithmetic coding and beyond
The AEP says that about $nH$ bits suffice for a block of $n$ symbols, but listing the typical set is hopeless for large $n$. **Arithmetic coding** (Rissanen and Pasco, 1976, made practical by Witten, Neal and Cleary in 1987) achieves about $nH + 2$ bits for the whole message without ever building a codebook.

**The idea.** Represent a message as a sub-interval of $[0, 1)$. Start with $[0, 1)$. To encode a symbol, split the current interval into pieces proportional to the symbol probabilities and keep the piece for the symbol that occurred. After $n$ symbols the interval has width exactly $p(x^n)$. Any binary fraction inside it identifies the message, and an interval of width $w$ always contains a dyadic interval of width at least $w/4$, so about $\log_2 \frac{1}{p(x^n)} + 2$ bits pin it down. Averaging, the total is under $nH + 2$ bits: the overhead is 2 bits **per message**, not per symbol.

Arithmetic coding wins over Huffman when probabilities are skewed (the $0.99$ source costs about $0.081$ bits per symbol instead of 1) and, crucially, because the probabilities can **change from symbol to symbol**. The coder only needs a model that predicts the next symbol given the past; plug in an adaptive model and the same coder compresses English, images or DNA. This is the clean separation that Shannon's theory suggests: **modelling** (predicting probabilities) and **coding** (turning predictions into bits) are separate problems, and arithmetic coding solves the second one essentially perfectly.

Other practical families, for orientation:

- **Lempel–Ziv** (LZ77, LZ78 and descendants such as DEFLATE in ZIP and PNG) replaces repeated substrings with back-references. It needs no probability model at all, and for stationary ergodic sources its rate provably tends to the entropy rate: it is **universal**.
- **Asymmetric numeral systems** (ANS, Duda, 2009 onwards) matches arithmetic coding's compression at Huffman-like speed, and is used in Zstandard and in Apple's and Facebook's compressors.
- **Entropy rate.** For sources with memory, such as English text, the relevant limit is the entropy rate $\lim_{n\to\infty} \frac1n H(X_1, \ldots, X_n)$. Shannon estimated English at roughly 1 bit per letter, far below the $\log_2 27 \approx 4.75$ bits of a uniform choice of 26 letters and a space.

No lossless compressor can shrink every file: there are $2^n$ files of length $n$ but only $2^n - 1$ shorter strings, so at least one file must not get shorter. Compression works only because real data are far from uniform, and entropy measures exactly how far.

# Noisy channels and channel capacity
We now switch problems. Instead of removing redundancy, we will add it, to fight noise.

**A discrete memoryless channel** has an input alphabet $\mathcal{X}$, an output alphabet $\mathcal{Y}$, and transition probabilities $p(y \mid x)$; each use of the channel is independent of the others. Two channels capture most of the intuition.

- **Binary symmetric channel, BSC($p$)**: input and output are bits; each bit is flipped with probability $p$, independently.
- **Binary erasure channel, BEC($\varepsilon$)**: each bit arrives correctly with probability $1 - \varepsilon$, or is replaced by an erasure symbol "?" with probability $\varepsilon$. The receiver knows *which* bits were lost, but not their values. Packet loss on the internet behaves like this.

**Definition (capacity).** The capacity of the channel is the largest mutual information between input and output that any input distribution can produce:
$$C = \max_{p(x)} I(X; Y).$$
Intuitively, $I(X;Y) = H(Y) - H(Y \mid X)$ is the output's uncertainty minus the part that is pure noise. The sender controls $p(x)$ and chooses it to make the useful part as large as possible.

**Theorem.** The capacity of BSC($p$) is $C = 1 - H_2(p)$ bits per channel use.

*Proof.* Let $\Pr[X = 1] = q$. Given $X = x$, the output is $x$ with probability $1 - p$ and flipped with probability $p$, so $H(Y \mid X = x) = H_2(p)$ for both inputs, and $H(Y \mid X) = H_2(p)$ whatever $q$ is. Hence $I(X; Y) = H(Y) - H_2(p)$. Since $Y$ is a bit, $H(Y) \le 1$, so $I(X; Y) \le 1 - H_2(p)$. Equality is achieved at $q = \frac12$, which makes $\Pr[Y = 1] = \frac12(1 - p) + \frac12 p = \frac12$ and $H(Y) = 1$. $\blacksquare$

Read the formula: each received bit carries 1 bit of uncertainty, of which $H_2(p)$ is noise. At $p = 0.11$, $H_2(p) \approx 0.500$, so the capacity is about half a bit per use: even when 11% of bits are corrupted, half of the channel's raw rate can be used with **arbitrarily small** error. At $p = \frac12$ the output is independent of the input and $C = 0$. And BSC($0.9$) has the same capacity as BSC($0.1$): a channel that almost always flips is as good as one that rarely does, because the receiver simply flips every bit back.

::: viz plot x=0:1 y=0:1 | The first curve is the mutual information I(X;Y) of a BSC with flip probability p, as a function of the input probability x = P(X = 1); the flat line is the capacity 1 - H2(p). Start at p = 0.1: the curve peaks at x = 0.5, touching the line at about 0.531 bits, and at x = 0.3 it gives only about 0.456. Drag p towards 0.5 and watch the whole curve, and the capacity, sink to 0; drag it to 0.01 and the capacity approaches 1 bit per use.
y = (-((x*(1-p)+(1-x)*p)*ln(x*(1-p)+(1-x)*p) + (1-(x*(1-p)+(1-x)*p))*ln(1-(x*(1-p)+(1-x)*p))) + p*ln(p) + (1-p)*ln(1-p))/ln(2)
y = 1 + (p*ln(p) + (1-p)*ln(1-p))/ln(2)
param p = 0.1 [0.01, 0.5]
:::

**Theorem.** The capacity of BEC($\varepsilon$) is $C = 1 - \varepsilon$.

*Proof.* Let $\Pr[X = 1] = q$ and let $E$ be the indicator that an erasure occurs; $E$ is independent of $X$, and $E$ is a function of $Y$. Then $H(X \mid Y)$: if $Y$ is not "?", $X$ is known exactly; if $Y$ is "?" (probability $\varepsilon$), nothing has been learnt about $X$, so the remaining uncertainty is $H(X) = H_2(q)$. Hence $H(X \mid Y) = \varepsilon H_2(q)$ and
$$I(X; Y) = H(X) - H(X \mid Y) = (1 - \varepsilon) H_2(q) \le 1 - \varepsilon,$$
with equality at $q = \frac12$. $\blacksquare$

This answer matches common sense: a fraction $\varepsilon$ of the bits never arrive, so you can hope to use at most the fraction $1 - \varepsilon$ that do. The surprise of Shannon's theorem is that, with clever coding, you **can** use all of it, even though the sender does not know which bits will be erased.

Pause and predict: is the BSC with $p = 0.11$ better or worse than the BEC with $\varepsilon = 0.5$? (Both have capacity about 0.5. An erasure is "known noise" and a flip is "hidden noise"; hiding the noise costs so much that 11% flips are as bad as 50% erasures.)

# The noisy-channel coding theorem
**Codes and rates.** An $(n, M)$ block code for a channel uses $n$ channel uses to send one of $M$ messages: an encoder maps each message to a codeword in $\mathcal{X}^n$, and a decoder maps each received word in $\mathcal{Y}^n$ to a guess. The **rate** is $R = \frac{\log_2 M}{n}$ bits per channel use. The **error probability** is the chance the guess is wrong (maximised over messages, or averaged; for the theorem it does not matter).

**Theorem (Shannon's noisy-channel coding theorem, 1948).** Let $C$ be the capacity of a discrete memoryless channel.

- **Achievability.** For every rate $R < C$ and every $\delta > 0$, for all large enough $n$ there is a code of rate at least $R$ and block length $n$ with error probability below $\delta$.
- **Converse.** For any sequence of codes with rate $R > C$, the error probability is bounded away from 0 (in fact for the strong converse it tends to 1).

This was astonishing in 1948. Engineers assumed that driving errors down required driving the rate down towards zero, as with repetition. Shannon showed that reliability and a positive rate are compatible, up to an exact threshold.

**Idea of the achievability proof: random coding.** Choose $M = 2^{nR}$ codewords **at random**, each symbol independently from the capacity-achieving input distribution. Send a codeword over the channel. The received word is, with high probability, *jointly typical* with the codeword that was sent (by the AEP for pairs). How likely is it that some *other* codeword also looks jointly typical with what was received? A wrong codeword is independent of the received word, and the chance that an independent pair looks jointly typical is about $2^{-nI(X;Y)}$. By the union bound over the $2^{nR}$ wrong codewords, the chance of confusion is at most about $2^{nR} \cdot 2^{-nI(X;Y)} = 2^{-n(C - R)}$, which tends to 0 when $R < C$. If the average over random codebooks has small error, some particular codebook does too: a non-constructive existence proof, of exactly the kind met in *Proof methods and well-ordering*.

A second picture, geometric: in BSC($p$) a sent codeword of length $n$ is received with about $np$ flips, so it lands somewhere in a "noise ball" of about $2^{nH_2(p)}$ words. The $2^n$ possible received words can hold at most $2^n / 2^{nH_2(p)} = 2^{n(1 - H_2(p))}$ disjoint noise balls, one per message. So the rate is at most $1 - H_2(p) = C$, and random coding shows the balls can be packed almost that tightly. This is sphere-packing, and it is also the idea of the converse.

**The converse, via Fano's inequality.** If the receiver guesses $\hat W$ for the message $W$ with error probability $P_e$, Fano's inequality states $H(W \mid \hat W) \le 1 + P_e \log_2 M$: if you are usually right, little uncertainty remains. With $W$ uniform on $M = 2^{nR}$ messages,
$$nR = H(W) = H(W \mid \hat W) + I(W; \hat W) \le 1 + P_e\, nR + nC,$$
using the data processing inequality and memorylessness to get $I(W; \hat W) \le I(X^n; Y^n) \le nC$. Rearranging, $P_e \ge 1 - \frac{C}{R} - \frac{1}{nR}$, which stays above $1 - \frac{C}{R} > 0$ when $R > C$. $\blacksquare$ (Fano's inequality itself is proved by applying the chain rule to the pair (error indicator, message); see Cover and Thomas, or MacKay's exercises.)

**How real codes compare.** Take BSC($0.05$), with capacity $1 - H_2(0.05) \approx 0.714$.

- **Repetition code R3**: send each bit three times and take a majority vote. Rate $\frac13$. A bit is decoded wrongly when at least two of three copies flip: $3p^2(1 - p) + p^3 = 0.00725$. Better, but to drive errors to zero, repetition needs ever longer repetition and the rate falls to 0.
- **Hamming (7, 4) code**: 4 data bits, 3 parity bits, corrects any single flip in a block of 7. Rate $\frac47 \approx 0.571$, below capacity. A block fails when 2 or more of its 7 bits flip: $1 - (0.95^7 + 7 \cdot 0.05 \cdot 0.95^6) \approx 0.0444$. Higher rate than repetition, but the block error is not small, and it will not fall with this code: only longer, better codes approach the theorem's promise.
- **Modern codes** (turbo codes from 1993, LDPC codes rediscovered in the late 1990s, polar codes from 2009) come within a small fraction of capacity in practice. Polar codes were the first family proved to achieve capacity with efficient encoding and decoding, and are used in 5G control channels.

**Source and channel together.** The **separation theorem** says you lose nothing (asymptotically) by first compressing to $H$ bits per symbol and then channel-coding at a rate below $C$: a source can be sent reliably over a channel if and only if $H < C$ (in matching units). So compression and error correction can be designed independently, which is how every real system is built.

Pause and predict: a sender must deliver 1000 source bits over BSC($0.05$). By the converse, what is the least number of channel uses any reliable scheme can hope to use? ($1000 / 0.714 \approx 1401.3$, so at least 1402; the converse rules out anything faster for reliable communication, and the theorem says rates just below capacity are achievable with long enough blocks.)

# How information theory is assessed at university
University questions on this material fall into a handful of types. Each has a dependable method.

- **Compute entropies and mutual information from a table.** Write the marginals in the margins first. Compute $H(X)$, $H(Y)$ and $H(X, Y)$ directly, then get everything else by subtraction: $H(Y \mid X) = H(X, Y) - H(X)$ and $I(X; Y) = H(X) + H(Y) - H(X, Y)$. Check $0 \le I \le \min(H(X), H(Y))$. Leave answers exact (as fractions times logs) unless asked for decimals, and use $H_2$ values where possible.
- **Prove an information inequality.** Nearly every one reduces to Gibbs' inequality ($D \ge 0$) or to $\ln t \le t - 1$, plus the chain rule. Write the quantity as a KL divergence or as an expectation of a log of a ratio, then apply the inequality, then state the equality case.
- **Kraft and prefix codes.** To test whether lengths are achievable, compute $\sum 2^{-\ell_i}$. To construct the code, sort lengths and assign codewords greedily (the canonical construction from the Kraft proof). For "is this code uniquely decodable?", look for a string with two parses; for a proof that it is, show it is prefix or suffix-free (a suffix-free code is decodable by reading backwards).
- **Huffman construction.** Lay out merges in a table, one row per step, recording the weights. State tie-breaks. Report codewords, lengths, $L$, $H$, and the efficiency $H / L$. Check the Kraft sum is exactly 1.
- **Typical sets.** Compute $nH$, translate typicality into a statement about counts (for a binary source, the number of 1s is close to $np$), and use the size bounds $2^{n(H \pm \varepsilon)}$.
- **Capacity of a given channel.** Write $I(X; Y) = H(Y) - H(Y \mid X)$ (or the other form, if the channel erases), express it as a function of the input distribution, and maximise. For symmetric channels the uniform input is optimal and $H(Y \mid X)$ does not depend on the input, which makes the maximisation one line. For asymmetric channels (such as the Z channel, where only 1s can flip), differentiate and solve.
- **Statements of theorems.** Examiners regularly ask for precise statements, so learn them with their conditions: independence and identical distribution for the AEP, "uniquely decodable" for McMillan, "$R < C$" with "arbitrarily small error, for large enough block length" for the coding theorem.

Cambridge's Part II Information Theory papers, for example, typically combine a definition, a short computation and a proof in one question; Stanford's EE376A homework leans towards longer derivations. MacKay's book has hundreds of exercises with worked solutions, which are the best free practice.

# Worked examples
::: example d1 | Entropy, Kraft and a code for a four-letter source
A source emits A, B, C, D with probabilities $0.4, 0.3, 0.2, 0.1$. (a) Compute its entropy. (b) Can a prefix code have lengths 1, 2, 2, 3? (c) Find the lengths of Shannon's code $\ell = \lceil \log_2 (1/p) \rceil$ and its expected length, and check it obeys the source coding theorem.
--- solution
(a) $H = -(0.4\log_2 0.4 + 0.3 \log_2 0.3 + 0.2 \log_2 0.2 + 0.1 \log_2 0.1)$. The terms are $0.5288, 0.5211, 0.4644, 0.3322$, so $H \approx 1.846$ bits.

(b) Kraft sum: $2^{-1} + 2^{-2} + 2^{-2} + 2^{-3} = 0.5 + 0.25 + 0.25 + 0.125 = 1.125 > 1$. No prefix code (indeed no uniquely decodable code, by McMillan) has these lengths.

(c) $\log_2(1/0.4) = 1.32$, $\log_2(1/0.3) = 1.74$, $\log_2 5 = 2.32$, $\log_2 10 = 3.32$, so the lengths are $2, 2, 3, 4$. Kraft sum $\frac14 + \frac14 + \frac18 + \frac1{16} = 0.6875 \le 1$, so the code exists (for example 00, 01, 100, 1010 by the greedy construction). Expected length $L = 0.4 \cdot 2 + 0.3 \cdot 2 + 0.2 \cdot 3 + 0.1 \cdot 4 = 2.4$ bits. Check: $1.846 \le 2.4 < 2.846$, as the theorem promises. The slack (unused budget 0.3125) shows the Shannon code is not optimal here.
:::

::: example d2 | A Huffman code for six symbols
Symbols A to F have probabilities $0.35, 0.2, 0.15, 0.15, 0.1, 0.05$. Construct a Huffman code, state the tie-breaks used, compute $L$, $H$ and the efficiency $H / L$, and compare with Shannon's code.
--- solution
Merges, smallest two each time:

1. F (0.05) + E (0.10) = EF 0.15. Remaining: A 0.35, B 0.20, C 0.15, D 0.15, EF 0.15.
2. Three nodes tie at 0.15; take C and D: CD 0.30. Remaining: A 0.35, CD 0.30, B 0.20, EF 0.15.
3. EF (0.15) + B (0.20) = BEF 0.35. Remaining: A 0.35, BEF 0.35, CD 0.30.
4. Tie at 0.35; take CD (0.30) + A (0.35) = ACD 0.65. Remaining: ACD 0.65, BEF 0.35.
5. Root: 1.00.

Codewords (0 for the first child listed): A = 00, C = 010, D = 011, B = 10, E = 110, F = 111. Lengths: A 2, B 2, C 3, D 3, E 3, F 3. Kraft sum $2 \cdot \frac14 + 4 \cdot \frac18 = 1$.

$L = 0.35 \cdot 2 + 0.2 \cdot 2 + (0.15 + 0.15 + 0.1 + 0.05) \cdot 3 = 0.7 + 0.4 + 1.35 = 2.45$ bits.

$H = 2.3639$ bits (computed term by term), so the efficiency is $2.3639 / 2.45 \approx 0.965$, and Huffman is within $0.086$ bits of the entropy.

Shannon's code has lengths $\lceil \log_2 (1/p) \rceil = 2, 3, 3, 3, 4, 5$ and $L = 0.7 + 0.6 + 0.45 + 0.45 + 0.4 + 0.25 = 2.85$ bits, 0.4 bits per symbol worse. Other tie-breaks in steps 2 and 4 give different individual lengths but the same $L = 2.45$, as optimality requires.
:::

::: example d2 | Information quantities from a joint table
$X$ and $Y$ are bits with joint distribution $p(0, 0) = \frac14$, $p(0, 1) = \frac14$, $p(1, 0) = 0$, $p(1, 1) = \frac12$. Find $H(X)$, $H(Y)$, $H(X, Y)$, $H(Y \mid X)$, $H(X \mid Y)$ and $I(X; Y)$.
--- solution
Marginals: $\Pr[X = 0] = \frac12$, $\Pr[X = 1] = \frac12$; $\Pr[Y = 0] = \frac14$, $\Pr[Y = 1] = \frac34$.

$H(X) = H_2(\tfrac12) = 1$ bit. $H(Y) = H_2(\tfrac14) = \tfrac14 \cdot 2 + \tfrac34 \log_2 \tfrac43 \approx 0.5 + 0.3113 = 0.8113$ bits.

$H(X, Y) = \tfrac14 \cdot 2 + \tfrac14 \cdot 2 + \tfrac12 \cdot 1 + 0 = 1.5$ bits (the zero cell contributes nothing).

Chain rule: $H(Y \mid X) = 1.5 - 1 = 0.5$ bits. Check directly: given $X = 0$, $Y$ is a fair bit (1 bit); given $X = 1$, $Y = 1$ for certain (0 bits); average $\frac12 \cdot 1 + \frac12 \cdot 0 = 0.5$. Good.

$H(X \mid Y) = 1.5 - 0.8113 = 0.6887$ bits.

$I(X; Y) = H(X) + H(Y) - H(X, Y) = 1 + 0.8113 - 1.5 = 0.3113$ bits. Checks: $0 \le 0.3113 \le \min(1, 0.8113)$, and $H(Y \mid X) = 0.5 \le H(Y) = 0.8113$, as conditioning must reduce entropy on average.
:::

::: example d3 | Coding over a binary symmetric channel
A link behaves as BSC($0.05$). (a) Find its capacity. (b) Compare the rate and error probability of the repetition code R3 and of the Hamming (7, 4) code. (c) A file of 1000 bits, already compressed to its entropy, must be sent reliably. What does Shannon's theory say about the number of channel uses?
--- solution
(a) $H_2(0.05) = -0.05\log_2 0.05 - 0.95 \log_2 0.95 = 0.2161 + 0.0703 = 0.2864$, so $C = 1 - 0.2864 = 0.7136$ bits per use.

(b) R3: rate $\frac13 \approx 0.333$. Majority decoding fails when 2 or 3 copies flip: $3(0.05)^2(0.95) + (0.05)^3 = 0.007125 + 0.000125 = 0.00725$ per data bit.

Hamming (7, 4): rate $\frac47 \approx 0.571$, which is below capacity. It corrects one flip per block, so a block fails if at least two of its seven bits flip: $1 - 0.95^7 - 7(0.05)(0.95)^6 = 1 - 0.69834 - 0.25728 = 0.04438$. Higher rate, but a 4.4% block failure rate, which this code cannot reduce.

(c) Reliable communication needs rate $\frac{1000}{n} \le C$, so $n \ge \frac{1000}{0.7136} \approx 1401.3$: at least 1402 channel uses by the converse, which applies to every code. The achievability half says that for any rate below 0.7136 there are codes with error probability as small as desired once blocks are long enough, so about 1402 uses (plus a margin that shrinks as block length grows) suffices in principle. Neither R3 (3000 uses) nor Hamming (1750 uses, with unacceptable error) comes close; LDPC or polar codes would.
:::

::: example d3 | How many sequences matter
A sensor outputs 1 with probability $0.1$ and 0 otherwise, independently, and you record blocks of $n = 100$ readings. (a) Compute $nH$ and interpret it. (b) Compare the probability of the all-zeros block with the probability of a typical block, and explain why the all-zeros block is not typical. (c) Using the AEP, how many bits would a fixed-length code for blocks of 100 need, roughly?
--- solution
(a) $H_2(0.1) = 0.1 \log_2 10 + 0.9 \log_2 \tfrac{10}{9} = 0.3322 + 0.1368 = 0.4690$, so $nH \approx 46.9$. About $2^{46.9}$ sequences form the typical set, out of $2^{100}$ possible.

(b) $\Pr[\text{all zeros}] = 0.9^{100} \approx 2.66 \times 10^{-5}$. A typical sequence has probability about $2^{-46.9} \approx 7.6 \times 10^{-15}$. The all-zeros block is about $3.5 \times 10^{9}$ times more likely than any typical block, but its surprisal per symbol is $\log_2(1/0.9) = 0.152$, far from $H = 0.469$, so for small $\varepsilon$ it is outside the typical set. It is a single sequence with total probability $2.7 \times 10^{-5}$, whereas the typical set (sequences with about 10 ones) has total probability near 1. A binomial calculation confirms that 5 to 15 ones occur with probability $0.936$.

(c) About $n(H + \varepsilon)$ bits: roughly 47 bits plus a margin (say 50 to 60 bits for $n = 100$, since convergence at this $n$ is still loose), instead of 100 raw bits, with a small probability of failure that vanishes as $n$ grows.
:::

::: stretch | The information-theoretic lower bound for sorting
A comparison sort on $n$ distinct keys can be drawn as a binary decision tree: each internal node is a comparison, each leaf is an output order, and every one of the $n!$ orders must appear at some leaf.

(a) Use the Kraft inequality to show that if all $n!$ inputs are equally likely, the **average** number of comparisons is at least $\log_2 n!$.

(b) For $n = 5$, show the worst case needs at least 7 comparisons, and find the exact minimum **average** depth of a binary tree with 120 leaves. Is it larger than $\log_2 120$?

(c) Using $\ln n! = n \ln n - n + O(\ln n)$, deduce that every comparison sort needs $\Omega(n \log n)$ comparisons on average, and give the leading term in bits.
--- solution
(a) The root-to-leaf paths, written as strings of comparison outcomes (0 for "less", 1 for "greater"), form a **prefix code** for the $n!$ orders: no path is a prefix of another because leaves are not ancestors of leaves. With each order of probability $\frac{1}{n!}$, the source coding theorem says the expected codeword length (the average number of comparisons) is at least $H = \log_2 n!$. Equivalently: the algorithm must learn about $\log_2 n!$ bits, and each comparison reveals at most one bit.

(b) A tree of depth $d$ has at most $2^d$ leaves, so the worst case $d$ satisfies $2^d \ge 120$; since $2^6 = 64 < 120 \le 128 = 2^7$, $d \ge 7$. (Seven comparisons are achievable for $n = 5$, by the Ford–Johnson merge-insertion method.)

For the average: an optimal tree for 120 equally likely leaves is a Huffman tree, whose leaves sit at two adjacent depths, 6 and 7. With $k$ leaves at depth 6 and $m$ at depth 7, we need $k + m = 120$ and Kraft equality $k\,2^{-6} + m\,2^{-7} = 1$, so $2k + m = 128$, giving $k = 8$ and $m = 112$. The average depth is $\frac{8 \cdot 6 + 112 \cdot 7}{120} = \frac{832}{120} \approx 6.933$, slightly more than $\log_2 120 \approx 6.907$: the gap is the integer-length overhead of a symbol code for a non-dyadic distribution.

Why must the optimum use only two adjacent depths? If leaves sat at depths $a$ and $b$ with $b \ge a + 2$, take a deepest leaf and its sibling (also a leaf in an optimal tree), remove them, making their parent a leaf, and hang two children below the shallow leaf. The number of leaves is unchanged and the total depth changes by $-2b + (b - 1) - a + 2(a + 1) = a - b + 1 < 0$, a strict improvement.

(c) $\log_2 n! = \frac{\ln n!}{\ln 2} = \frac{n \ln n - n + O(\ln n)}{\ln 2} = n \log_2 n - n \log_2 e + O(\log n)$. So every comparison sort uses at least $n \log_2 n - 1.443n + O(\log n)$ comparisons on average: $\Omega(n \log n)$, with leading term $n \log_2 n$. Merge sort uses at most $n \log_2 n - n + 1$ for $n$ a power of 2, so it is within a linear term of optimal.
:::

# Common mistakes
- **Using natural logs and calling the answer bits.** $-\sum p \ln p$ is in **nats**; divide by $\ln 2$ to convert. State the unit.
- **Forgetting the $0 \log 0 = 0$ convention**, or evaluating $\log 0$ on a calculator and getting an error. Zero-probability outcomes contribute nothing.
- **Computing $H(Y \mid X)$ as the entropy of one conditional distribution** rather than the $p(x)$-weighted average over all $x$.
- **Treating KL divergence as symmetric or as a distance.** $D(p\,\|\,q) \ne D(q\,\|\,p)$ in general, and $D$ is infinite if $q(x) = 0$ where $p(x) > 0$.
- **Applying Kraft in the wrong direction.** Kraft's inequality holding for some lengths does not make a *given* code with those lengths prefix-free; it says *some* prefix code with those lengths exists. $\{0, 01\}$ has Kraft sum $\frac34$ but is not prefix.
- **Thinking non-prefix codes can beat prefix codes.** McMillan says they cannot: the lengths obey the same inequality.
- **Merging the two largest weights in Huffman,** or re-sorting incorrectly after a merge. Always merge the two *smallest* current weights, including newly created nodes.
- **Claiming the most probable sequence is typical.** It usually is not; typicality is about where the probability mass lies.
- **Confusing capacity with raw bit rate**, or believing that error-free communication above capacity is possible with enough cleverness. The converse forbids it.
- **Saying Shannon's theorem gives zero error.** It gives *arbitrarily small* error for long enough blocks, at any rate below capacity.

# Exam technique
- **Start every calculation by writing the distribution clearly**, marginals included. Many lost marks come from a wrong marginal.
- **Quote exact values where possible** ($H_2(\frac14) = 2 - \frac34\log_2 3$) and give decimals to 3 or 4 significant figures.
- **For proofs, name the inequality**: "by Gibbs' inequality", "by $\ln t \le t - 1$", "by the chain rule". Then state when equality holds; many mark schemes reserve a mark for the equality case.
- **For Huffman, tabulate.** One row per merge, show the two weights merged and the new weight, then draw the tree and read off codewords. Finish with $L$, $H$ and a Kraft check.
- **For capacity, show the maximisation**: write $I(X;Y)$ as a function of the input probability, then justify the maximiser (symmetry, or differentiation with a check that it is a maximum).
- **State theorems with their hypotheses.** "For $R < C$ and any $\delta > 0$ there exist codes of rate at least $R$ with error below $\delta$ for all sufficiently large $n$."
- **Sanity-check every number**: entropies lie between 0 and $\log_2 n$, mutual information between 0 and the smaller entropy, expected lengths between $H$ and $H + 1$ for optimal codes, capacities between 0 and $\log_2 |\mathcal{X}|$.

# Board notes
University courses differ mainly in emphasis and notation, not content.

- **Cambridge Part II Information Theory** follows MacKay closely: surprise and weighing problems first, then entropy, the source coding theorem via typical sets, Huffman and stream (arithmetic) codes, noisy channels and capacity, continuous entropy and Gaussian channels, and relative entropy in machine learning. Notation $H(X)$, $I(X;Y)$, $D_{KL}(P\,\|\,Q)$.
- **Stanford EE376A and MIT 6.441** follow Cover and Thomas: definitions and inequalities first (often with Jensen's inequality rather than $\ln t \le t - 1$), the AEP, entropy rates of Markov sources, then channel capacity with full proofs of the coding theorem, rate distortion and Gaussian channels.
- **First and second year probability courses** (including parts of MIT 6.1200 and Harvard's Stat 110) treat entropy as an example of expectation and may stop at the definition, the range theorem and Huffman coding.
- Some texts write $\log$ for $\log_2$ throughout; others use natural logs and nats. Always check, and state your base.
- The Data Science track's lesson *Information theory: entropy and KL divergence* covers cross-entropy loss, forward and reverse KL, differential entropy and maximum entropy distributions, which this lesson treats only briefly.

# Connections
- **Probability theory** (this unit): entropy is an expectation; the AEP is the weak law of large numbers applied to surprisal; the union bound drives the random coding argument.
- **Real analysis**: $\lim_{t \to 0} t \log t = 0$, concavity, and the inequality $\ln t \le t - 1$ all come from the analysis toolkit.
- **Proof methods and well-ordering**: random coding is a non-constructive existence proof; Huffman optimality is a proof by induction with an exchange argument.
- **Algorithms**: Huffman coding is a greedy algorithm with a priority queue; the decision-tree lower bound for sorting is an information argument; hashing and fingerprinting rely on counting arguments like the typical-set bounds.
- **Machine learning**: cross-entropy loss, KL divergence in variational inference, information gain in decision trees.
- **Networks and systems**: CRCs, Reed–Solomon codes on CDs and QR codes, LDPC codes in Wi-Fi and 5G, erasure codes in distributed storage.
- **Cryptography**: perfect secrecy ($I(M; C) = 0$) and the one-time pad; password entropy as a measure of guessing difficulty.

# Summary
- Surprisal $\log_2 \frac1p$ is the unique continuous, additive measure of information; entropy $H(X) = \mathbb{E}[\log_2 \frac{1}{p(X)}]$ is its average, with $0 \le H \le \log_2 n$.
- Chain rule $H(X, Y) = H(X) + H(Y \mid X)$; mutual information $I(X;Y) = H(X) + H(Y) - H(X,Y) = D(p_{XY}\,\|\,p_X p_Y) \ge 0$; conditioning reduces entropy on average.
- Gibbs' inequality $D(p\,\|\,q) \ge 0$, proved from $\ln t \le t - 1$, underlies almost every bound.
- Prefix codes exist with lengths $\ell_i$ iff $\sum 2^{-\ell_i} \le 1$ (Kraft); uniquely decodable codes obey the same inequality (McMillan).
- Optimal expected length satisfies $H \le L^* < H + 1$; block coding gives $H + \frac1n$ per symbol; entropy is the compression limit.
- Huffman's greedy merge of the two smallest weights is optimal among symbol codes; arithmetic coding reaches $nH + 2$ bits per message and separates modelling from coding.
- AEP: about $2^{nH}$ typical sequences, each of probability about $2^{-nH}$, carry almost all the probability; the most probable sequence need not be typical.
- Capacity $C = \max_{p(x)} I(X;Y)$: $1 - H_2(p)$ for BSC($p$), $1 - \varepsilon$ for BEC($\varepsilon$). Below capacity, arbitrarily reliable communication is possible; above it, it is not.

# Sources
- University of Cambridge, Computer Science Tripos Part II, *Information Theory* (2024–25, Dr Robert Harle): syllabus covering information and surprise, entropy, source coding, Huffman codes, the asymptotic equipartition principle, noisy channels, capacity and the noisy-channel coding theorem. https://www.cl.cam.ac.uk/teaching/2425/InfoTheory/
- David J. C. MacKay, *Information Theory, Inference, and Learning Algorithms* (Cambridge University Press, 2003; free to read online from the author's site): Chapter 1 (introduction and repetition and Hamming codes), Chapter 2 (probability and entropy), Chapter 4 (the source coding theorem and typicality), Chapter 5 (symbol codes, Kraft, Huffman), Chapter 6 (stream codes and arithmetic coding), Chapter 8 (dependent random variables and mutual information), Chapters 9 and 10 (noisy channels and the noisy-channel coding theorem).
- Stanford EE376A, *Information Theory*, course lecture notes (scribed notes on entropy, prefix codes and Kraft–McMillan, Huffman coding, the AEP, channel capacity and the coding theorem). https://web.stanford.edu/class/ee376a/files/scribes/lecture_notes.pdf
- Harvard Stat 110 (Joe Blitzstein), from this unit's catalogue: the probability background (expectation, the law of large numbers) used for the AEP.
- C. E. Shannon, *A Mathematical Theory of Communication*, Bell System Technical Journal 27 (1948), the original statement of both coding theorems; and T. M. Cover and J. A. Thomas, *Elements of Information Theory* (2nd edition, Wiley, 2006), Chapters 2, 3, 5 and 7, the standard reference for the proofs of the AEP, Huffman optimality, Fano's inequality and the channel coding theorem.
- All numbers in this lesson (entropies, Huffman and Shannon code lengths, mutual information, capacities, repetition and Hamming error rates, typical-set counts and the binomial probability 0.936) were computed in Python, and the Huffman program was run as printed.

# Retrieval
Q: What is the surprisal of an event of probability $\frac1{32}$?
A: $\log_2 32 = 5$ bits.

Q: State the range of the entropy of a random variable taking at most $n$ values, with the equality cases.
A: $0 \le H(X) \le \log_2 n$; 0 exactly when $X$ is constant, $\log_2 n$ exactly when $X$ is uniform on $n$ values.

Q: State the chain rule for entropy.
A: $H(X, Y) = H(X) + H(Y \mid X)$.

Q: Write mutual information as a KL divergence.
A: $I(X; Y) = D(p_{XY} \,\|\, p_X\, p_Y)$, which is non-negative and zero exactly when $X$ and $Y$ are independent.

Q: What is Gibbs' inequality and what one-line fact proves it?
A: $D(p\,\|\,q) \ge 0$ with equality iff $p = q$; it follows from $\ln t \le t - 1$.

Q: State the Kraft inequality.
A: A binary prefix code with lengths $\ell_1, \ldots, \ell_m$ exists iff $\sum_i 2^{-\ell_i} \le 1$.

Q: What does McMillan's theorem add to Kraft?
A: Every uniquely decodable code satisfies the same inequality, so prefix codes are no worse than any uniquely decodable code.

Q: Bounds on the optimal expected length of a symbol code?
A: $H(X) \le L^* < H(X) + 1$; for blocks of $n$ symbols, per-symbol cost below $H + \frac1n$.

Q: Which two nodes does Huffman's algorithm merge at each step?
A: The two with the smallest current weights (including previously merged nodes).

Q: What does the AEP say?
A: For i.i.d. symbols, $-\frac1n\log_2 p(X^n) \to H(X)$ in probability: about $2^{nH}$ typical sequences, each of probability about $2^{-nH}$, carry almost all the probability.

Q: Capacity of BSC($p$) and of BEC($\varepsilon$)?
A: $1 - H_2(p)$ and $1 - \varepsilon$ bits per channel use, both achieved by a uniform input.

Q: State the noisy-channel coding theorem in one sentence.
A: Every rate below capacity is achievable with arbitrarily small error probability for long enough blocks, and no rate above capacity is.

Q: What is $H_2(0.11)$, roughly, and why is that value memorable?
A: About 0.5 bits, so BSC($0.11$) has capacity about one half.

# Questions
::: q mcq d1 id=ite-01 sec=1 kind=detail
Which paper first defined entropy as a measure of information and proved the source and channel coding theorems?
- [ ] Huffman, *A Method for the Construction of Minimum-Redundancy Codes* (1952)
- [x] Shannon, *A Mathematical Theory of Communication* (1948)
- [ ] Hamming, *Error Detecting and Error Correcting Codes* (1950)
- [ ] Kraft, master's thesis on coding with variable-length codewords (1949)
--- explanation
Shannon's 1948 Bell System Technical Journal paper introduced entropy, capacity and both coding theorems. Huffman's 1952 paper gave the optimal symbol code, Hamming's 1950 paper the single-error-correcting codes, and Kraft's 1949 thesis the inequality for prefix codes: all important, but all building on or alongside Shannon's framework.
:::

::: q mcq d2 id=ite-02 sec=1
Each comparison in a comparison sort has two outcomes. Which statement is the information-theoretic reason that sorting $n$ distinct keys needs about $n \log_2 n$ comparisons?
- [ ] Each comparison removes one key from consideration, so $n$ comparisons are needed for each of $\log_2 n$ rounds.
- [x] The algorithm must distinguish $n!$ equally likely orders, which is $\log_2 n! \approx n\log_2 n$ bits, and each comparison yields at most one bit.
- [ ] Merge sort uses $n \log_2 n$ comparisons, so no algorithm can use fewer.
- [ ] The entropy of a single key is $\log_2 n$, and there are $n$ keys, each needing its own comparisons.
--- explanation
The lower bound is a counting (information) argument over all algorithms: $\log_2 n!$ bits of uncertainty, at most one bit per comparison. The first option describes no real argument. The merge sort option reasons from one algorithm's cost, which cannot bound all algorithms. The last option double counts: what matters is the uncertainty in the ordering as a whole, which is $\log_2 n!$, not $n$ independent quantities.
:::

::: q numeric d1 id=ite-03 sec=2 answer=3 tol=0.001
What is the entropy, in bits, of one roll of a fair eight-sided die?
--- explanation
Uniform on 8 outcomes: $H = \log_2 8 = 3$ bits, the maximum possible for 8 outcomes.
:::

::: q numeric d1 id=ite-04 sec=2 answer=0.8113 tol=0.0005
A biased coin lands heads with probability $\frac14$. Find its entropy $H_2(\frac14)$ in bits, to 4 decimal places.
--- explanation
$H_2(\tfrac14) = \tfrac14\log_2 4 + \tfrac34\log_2\tfrac43 = 0.5 + 0.75 \times 0.41504 = 0.8113$ bits.
:::

::: q mcq d2 id=ite-05 sec=2 kind=detail
In the proof that $H(X) \le \log_2 n$, which single inequality is used, and when does equality hold?
- [ ] $\ln t \ge 1 - t$, with equality when $X$ is constant.
- [x] $\ln t \le t - 1$ (equality only at $t = 1$), with equality in the theorem exactly when $X$ is uniform on $n$ values.
- [ ] The triangle inequality for KL divergence, with equality when $X$ is uniform.
- [ ] Markov's inequality, with equality when every probability is $\frac1n$ or 0.
--- explanation
Applying $\ln t \le t - 1$ with $t = \frac{1}{n\,p(x)}$ gives the bound; equality needs every $t = 1$ and full support, so $p(x) = \frac1n$ for all $n$ values. The first option has the right inequality family but the wrong equality case (constant $X$ gives $H = 0$, the lower bound). KL divergence does not satisfy a triangle inequality. Markov's inequality bounds tail probabilities and plays no part.
:::

::: q numeric d2 id=ite-06 sec=3 answer=0.1887 tol=0.0005
$X$ is a fair bit, and $Y$ equals $X$ with probability $\frac34$ and $1 - X$ with probability $\frac14$. Find $I(X; Y)$ in bits to 4 decimal places.
--- explanation
$Y$ is also a fair bit, so $H(Y) = 1$. Given $X$, $Y$ is flipped with probability $\frac14$, so $H(Y \mid X) = H_2(\frac14) = 0.8113$. Hence $I = 1 - 0.8113 = 0.1887$ bits. This is the BSC($\frac14$) with uniform input.
:::

::: q numeric d2 id=ite-07 sec=3 answer=0.2075 tol=0.0005
Let $p = (\frac12, \frac12)$ and $q = (\frac14, \frac34)$. Compute $D(p\,\|\,q)$ in bits to 4 decimal places.
--- explanation
$D(p\,\|\,q) = \tfrac12 \log_2 \tfrac{1/2}{1/4} + \tfrac12 \log_2 \tfrac{1/2}{3/4} = \tfrac12(1) + \tfrac12(-0.58496) = 0.2075$ bits. The reverse, $D(q\,\|\,p) = 0.1887$, is different: KL divergence is not symmetric.
:::

::: q mcq d2 id=ite-08 sec=3 kind=detail
Which statement about information quantities is **false**?
- [ ] $H(Y \mid X) \le H(Y)$, with equality iff $X$ and $Y$ are independent.
- [ ] $I(X; Y) = I(Y; X)$.
- [x] $D(p\,\|\,q) = D(q\,\|\,p)$ for all distributions $p$ and $q$.
- [ ] If $X \to Y \to Z$ is a Markov chain then $I(X; Z) \le I(X; Y)$.
--- explanation
KL divergence is not symmetric (see the previous question: 0.2075 versus 0.1887). The others are true: conditioning reduces entropy on average with equality exactly under independence; mutual information is symmetric since $H(X) + H(Y) - H(X, Y)$ is; and the data processing inequality holds for Markov chains.
:::

::: q mcq d2 id=ite-09 sec=4
For which set of codeword lengths does a binary prefix code exist?
- [ ] 1, 1, 2
- [ ] 1, 2, 2, 3
- [x] 2, 2, 2, 3, 3
- [ ] 1, 2, 3, 3, 3
--- explanation
Kraft sums: $1 + \frac14 = 1.25$; $\frac12 + \frac14 + \frac14 + \frac18 = 1.125$; $3 \cdot \frac14 + 2 \cdot \frac18 = 1$; $\frac12 + \frac14 + 3 \cdot \frac18 = 1.125$. Only the third is at most 1, and it is the length set of the Huffman code in the lesson's step-by-step figure.
:::

::: q numeric d2 id=ite-10 sec=4 answer=2 tol=0
A prefix code already contains the codewords 0 and 10. What is the largest number of codewords of length exactly 3 that can be added while keeping the code prefix-free?
--- explanation
The Kraft budget used is $\frac12 + \frac14 = \frac34$, leaving $\frac14$. Each length-3 codeword costs $\frac18$, so at most 2 can be added: 110 and 111.
:::

::: q mcq d2 id=ite-11 sec=4 kind=detail
The code $\{0, 01, 11\}$ is:
- [ ] not uniquely decodable, because 0 is a prefix of 01.
- [x] uniquely decodable but not a prefix code; its lengths satisfy Kraft, as McMillan requires.
- [ ] a prefix code, because no codeword is repeated.
- [ ] uniquely decodable, and its Kraft sum exceeds 1, showing McMillan's theorem is only for prefix codes.
--- explanation
It is not prefix (0 is a prefix of 01), but it is suffix-free (no codeword is a suffix of another), so it can be decoded uniquely by reading from the right. Its Kraft sum is $\frac12 + \frac14 + \frac14 = 1$. Being non-prefix does not by itself make a code ambiguous; and McMillan's theorem covers every uniquely decodable code, so a Kraft sum above 1 would be impossible.
:::

::: q numeric d2 id=ite-12 sec=5 answer=2.4 tol=0.001
For the source $p = (0.4, 0.3, 0.2, 0.1)$, what is the expected length in bits of Shannon's code, with lengths $\lceil \log_2 (1/p) \rceil$?
--- explanation
Lengths 2, 2, 3, 4, so $L = 0.8 + 0.6 + 0.6 + 0.4 = 2.4$ bits. The entropy is 1.846, so $H \le L < H + 1$ holds.
:::

::: q mcq d2 id=ite-13 sec=5 kind=detail
When does an optimal symbol code achieve expected length **exactly** equal to the entropy?
- [ ] Always, by the source coding theorem.
- [ ] When the source has a power-of-two number of symbols.
- [x] Exactly when every probability is a power of $\frac12$ (a dyadic distribution).
- [ ] Only when the distribution is uniform.
--- explanation
Equality in $L \ge H$ needs $\ell(x) = \log_2 \frac{1}{p(x)}$ to be an integer for every $x$, so each $p(x)$ must be $2^{-k}$. A uniform distribution on 3 symbols has no exact code (it is not dyadic), while the non-uniform $(\frac12, \frac14, \frac18, \frac18)$ has one; the number of symbols is irrelevant except through the probabilities.
:::

::: q numeric d2 id=ite-14 sec=5 answer=0.1 tol=0.0001
By coding blocks of $n$ independent symbols with an optimal code, the expected number of bits per original symbol is guaranteed to be below $H + \frac{1}{n}$. What is the largest guaranteed overhead per symbol, in bits, for blocks of $n = 10$?
--- explanation
$\frac{1}{n} = \frac{1}{10} = 0.1$ bits per symbol, from applying $L^* < H(X^n) + 1 = nH + 1$ to the block and dividing by $n$.
:::

::: q numeric d2 id=ite-15 sec=6 answer=1.9 tol=0.001
Find the expected length in bits of a Huffman code for the source $p = (0.4, 0.3, 0.2, 0.1)$.
--- explanation
Merge 0.1 + 0.2 = 0.3, then 0.3 + 0.3 = 0.6, then 0.4 + 0.6 = 1. Lengths 1, 2, 3, 3 (for example 0, 10, 110, 111), so $L = 0.4 + 0.6 + 0.6 + 0.3 = 1.9$ bits, against $H \approx 1.846$ and Shannon's 2.4.
:::

::: q mcq d2 id=ite-16 sec=6 kind=detail
Which lemma is the key step in the proof that Huffman's algorithm is optimal?
- [ ] There is an optimal code in which the two **most** probable symbols are siblings at depth 1.
- [x] There is an optimal code in which the two **least** probable symbols are siblings at the greatest depth.
- [ ] Every optimal code has all codewords within one bit of the same length.
- [ ] An optimal code always has Kraft sum strictly less than 1.
--- explanation
The exchange argument shows less probable symbols can be given codewords at least as long, and a full tree gives the deepest leaf a sibling; so the two least probable symbols can be deepest siblings, which justifies Huffman's first merge and the induction. Optimal codes need not have nearly equal lengths (the dyadic example has lengths 1, 2, 3, 3), and an optimal tree is full, so its Kraft sum equals 1.
:::

::: q numeric d2 id=ite-17 sec=7 answer=500 tol=1
For 1000 independent bits, each equal to 1 with probability $0.11$, about how many bits is $\log_2$ of the size of the typical set? (Give $nH$ to the nearest whole number.)
--- explanation
$nH_2(0.11) = 1000 \times 0.49992 \approx 499.9$, so about $2^{500}$ typical sequences out of $2^{1000}$.
:::

::: q mcq d2 id=ite-18 sec=7 kind=detail
A source emits 1 with probability 0.1 and 0 with probability 0.9, and $n$ is large. Which statement about the all-zeros sequence is correct?
- [ ] It is typical, because it is the single most probable sequence.
- [x] It is the most probable sequence but is not typical, since its per-symbol surprisal is $\log_2 \frac{1}{0.9} \approx 0.152$, far from $H \approx 0.469$.
- [ ] It is typical, because its probability is about $2^{-nH}$.
- [ ] It has probability 0 in the limit, so it is excluded from every code.
--- explanation
Typicality asks whether $-\frac1n \log_2 p(x^n)$ is close to $H$; for all zeros it is 0.152, not 0.469. Its probability, $0.9^n$, is much larger than $2^{-nH}$, not equal to it. It has positive probability for every $n$; a code may still include it (it is cheap to add one sequence), but it is not part of the typical set.
:::

::: q numeric d2 id=ite-19 sec=8 answer=0.0808 tol=0.0005
A source emits 0 with probability 0.99 and 1 with probability 0.01. Arithmetic coding approaches its entropy per symbol, while any symbol code needs at least 1 bit per symbol. What is the entropy in bits per symbol, to 4 decimal places?
--- explanation
$H_2(0.01) = 0.01\log_2 100 + 0.99\log_2\frac{1}{0.99} = 0.06644 + 0.01435 = 0.0808$ bits, about one twelfth of what a symbol-by-symbol Huffman code would spend.
:::

::: q mcq d2 id=ite-20 sec=8
What is the main reason arithmetic coding is preferred to Huffman coding in modern compressors?
- [ ] It is lossless whereas Huffman coding is lossy.
- [ ] It always uses fewer bits than Huffman coding on every individual message.
- [x] Its overhead is about 2 bits per message rather than up to 1 bit per symbol, and it can use probabilities that change from symbol to symbol, separating modelling from coding.
- [ ] It does not need any probability model.
--- explanation
Both are lossless. Arithmetic coding is better on average, not on every message (a message can be unlucky). It needs a model, unlike Lempel–Ziv; its strength is that any adaptive model plugs straight in.
:::

::: q numeric d2 id=ite-21 sec=9 answer=0.7136 tol=0.0005
Find the capacity, in bits per channel use, of the binary symmetric channel with flip probability 0.05, to 4 decimal places.
--- explanation
$C = 1 - H_2(0.05) = 1 - (0.2161 + 0.0703) = 0.7136$ bits per use.
:::

::: q mcq d2 id=ite-22 sec=9 kind=detail
Which statement about channel capacities is correct?
- [ ] BSC($0.9$) has capacity close to 0, because nine bits in ten are corrupted.
- [ ] BEC($\varepsilon$) has capacity $1 - H_2(\varepsilon)$.
- [x] BSC($0.5$) has capacity 0, and BSC($0.9$) has the same capacity as BSC($0.1$).
- [ ] The capacity of a BSC is achieved by the input distribution that makes 1 as likely as the flip probability.
--- explanation
At $p = \frac12$ the output is independent of the input, so $C = 0$; and $H_2(0.9) = H_2(0.1)$, because a channel that nearly always flips can be inverted by the receiver. The BEC's capacity is $1 - \varepsilon$, not $1 - H_2(\varepsilon)$. The BSC's capacity is achieved by the uniform input.
:::

::: q numeric d2 id=ite-23 sec=9 answer=1334 tol=0
A binary erasure channel erases each bit with probability 0.25. Using the capacity, what is the smallest whole number of channel uses with which reliable transmission of 1000 information bits is not ruled out by the converse?
--- explanation
$C = 1 - 0.25 = 0.75$, and the rate $1000/n$ must not exceed it, so $n \ge 1333.3$, giving at least 1334 uses.
:::

::: q numeric d2 id=ite-24 sec=10 answer=0.00725 tol=0.00001
Over BSC($0.05$), each bit is sent three times and decoded by majority vote. What is the probability that a data bit is decoded wrongly?
--- explanation
At least two of three copies must flip: $3(0.05)^2(0.95) + (0.05)^3 = 0.007125 + 0.000125 = 0.00725$.
:::

::: q mcq d2 id=ite-25 sec=10 kind=detail
Which is a correct statement of what the noisy-channel coding theorem guarantees for a rate $R < C$?
- [ ] There is a code of rate $R$ with zero error probability for some fixed block length.
- [x] For every $\delta > 0$ there are codes of rate at least $R$ whose error probability is below $\delta$, provided the block length is large enough.
- [ ] Every code of rate $R$ has error probability tending to 0 as block length grows.
- [ ] The repetition code achieves rate $R$ with vanishing error.
--- explanation
The guarantee is existence of good codes with arbitrarily small (not zero) error for long blocks. Badly designed codes of the same rate can perform poorly, and repetition codes achieve vanishing error only by letting their rate tend to 0.
:::

::: q mcq d2 id=ite-26 sec=11
You must find the capacity of a channel whose transition matrix has every row a permutation of every other row and every column a permutation of every other column. What is the efficient method?
- [ ] Differentiate $I(X;Y)$ with respect to each input probability and solve the resulting non-linear system.
- [x] Note that $H(Y \mid X)$ is the same for every input, so maximise $H(Y)$: the uniform input makes the output uniform, giving $C = \log_2|\mathcal{Y}| - H(\text{row})$.
- [ ] Use the Kraft inequality on the output alphabet.
- [ ] Take $C = 1 - H_2(p)$, whatever the alphabet size.
--- explanation
For such symmetric channels $H(Y \mid X) = H(\text{row})$ for every input, and a uniform input gives a uniform output, maximising $H(Y)$. Differentiation works but is needlessly long; Kraft concerns codeword lengths; and $1 - H_2(p)$ is the special case of the binary symmetric channel only.
:::

::: q written d2 id=ite-27 sec=4 marks=5
Prove that if a binary prefix code has codeword lengths $\ell_1, \ldots, \ell_m$, then $\sum_{i=1}^m 2^{-\ell_i} \le 1$. Then show that no prefix code for four symbols can have lengths 1, 2, 2, 3.
--- markscheme
- M1: represents codewords as nodes of a binary tree and extends to the full tree of depth $\ell_{\max}$.
- A1: a codeword of length $\ell_i$ has $2^{\ell_{\max} - \ell_i}$ descendants at depth $\ell_{\max}$.
- M1: uses the prefix condition to argue these descendant sets are disjoint.
- A1: concludes $\sum_i 2^{\ell_{\max} - \ell_i} \le 2^{\ell_{\max}}$ and divides to obtain the inequality.
- B1: computes $\frac12 + \frac14 + \frac14 + \frac18 = \frac98 > 1$, so no such prefix code exists.
--- model
Represent each codeword as a node in the infinite binary tree, reading 0 as "left" and 1 as "right". Let $\ell_{\max} = \max_i \ell_i$ and consider the $2^{\ell_{\max}}$ nodes at depth $\ell_{\max}$. The node of a codeword of length $\ell_i$ has exactly $2^{\ell_{\max} - \ell_i}$ descendants at that depth (each extension by $\ell_{\max} - \ell_i$ bits).

If two codewords shared a descendant at depth $\ell_{\max}$, both would lie on the path from the root to it, so the shorter would be a prefix of the longer, contradicting the prefix condition. Hence the descendant sets are disjoint and
$$\sum_{i=1}^m 2^{\ell_{\max} - \ell_i} \le 2^{\ell_{\max}}.$$
Dividing by $2^{\ell_{\max}}$ gives $\sum_i 2^{-\ell_i} \le 1$. $\blacksquare$

For lengths 1, 2, 2, 3 the sum is $\frac12 + \frac14 + \frac14 + \frac18 = \frac98 > 1$, so no prefix code has these lengths (and by McMillan, no uniquely decodable code either).
--- explanation
The same counting argument, written with dyadic intervals instead of tree leaves, gives the converse construction. Marks are lost most often for not justifying disjointness from the prefix condition.
:::

::: q written d3 id=ite-28 sec=5 marks=6
Let $X$ have distribution $p$ and let a uniquely decodable binary code for $X$ have lengths $\ell(x)$. Prove that the expected length satisfies $L \ge H(X)$, stating any theorems you use, and find the condition for equality. Then show that the lengths $\ell(x) = \lceil \log_2 \frac{1}{p(x)}\rceil$ give a prefix code with $L < H(X) + 1$.
--- markscheme
- B1: quotes McMillan (or Kraft) to get $K = \sum_x 2^{-\ell(x)} \le 1$.
- M1: defines $q(x) = 2^{-\ell(x)}/K$ and rewrites $L - H$ as $D(p\,\|\,q) + \log_2 \frac1K$.
- A1: concludes $L - H \ge 0$ using Gibbs' inequality and $K \le 1$.
- B1: equality iff $K = 1$ and $p = q$, i.e. $\ell(x) = \log_2 \frac{1}{p(x)}$ for all $x$ (dyadic $p$).
- M1: shows the ceiling lengths satisfy Kraft since $2^{-\ell(x)} \le p(x)$.
- A1: uses $\ell(x) < \log_2\frac{1}{p(x)} + 1$ to get $L < H + 1$.
--- model
By McMillan's theorem, $K = \sum_x 2^{-\ell(x)} \le 1$. Let $q(x) = 2^{-\ell(x)}/K$, a probability distribution, so $\ell(x) = \log_2\frac{1}{q(x)} - \log_2 K$. Then
$$L - H(X) = \sum_x p(x)\left[\log_2\frac{1}{q(x)} - \log_2 K - \log_2\frac{1}{p(x)}\right] = \sum_x p(x)\log_2\frac{p(x)}{q(x)} + \log_2\frac1K = D(p\,\|\,q) + \log_2\frac1K.$$
By Gibbs' inequality $D(p\,\|\,q) \ge 0$, and $\log_2\frac1K \ge 0$ since $K \le 1$. So $L \ge H(X)$. Equality requires both terms to vanish: $K = 1$ and $q = p$, i.e. $p(x) = 2^{-\ell(x)}$ for every $x$, so every probability is a power of $\frac12$.

For the upper bound, set $\ell(x) = \lceil \log_2\frac{1}{p(x)}\rceil$. Then $\ell(x) \ge \log_2\frac{1}{p(x)}$, so $2^{-\ell(x)} \le p(x)$ and $\sum_x 2^{-\ell(x)} \le 1$: by Kraft, a prefix code with these lengths exists. Also $\ell(x) < \log_2\frac{1}{p(x)} + 1$, so $L = \sum_x p(x)\ell(x) < \sum_x p(x)\log_2\frac{1}{p(x)} + 1 = H(X) + 1$. $\blacksquare$
--- explanation
The decomposition $L = H + D(p\,\|\,q) + \log_2\frac1K$ says a code's cost is the entropy plus the price of its implied probability model being wrong plus any unspent Kraft budget. It is worth memorising.
:::

::: q written d3 id=ite-29 sec=9 marks=6
A binary symmetric channel flips each bit independently with probability $p$, where $0 \le p \le \frac12$. Prove that its capacity is $1 - H_2(p)$. Evaluate it for $p = 0.1$, and find $I(X;Y)$ when instead the input has $\Pr[X = 1] = 0.3$.
--- markscheme
- M1: writes $I(X;Y) = H(Y) - H(Y \mid X)$.
- A1: shows $H(Y \mid X) = H_2(p)$ for every input distribution.
- M1: bounds $H(Y) \le 1$ because $Y$ is binary.
- A1: shows the uniform input achieves $H(Y) = 1$, so $C = 1 - H_2(p)$.
- B1: $C(0.1) = 1 - 0.469 = 0.531$ bits per use.
- B1: with $\Pr[X=1] = 0.3$, $\Pr[Y=1] = 0.3 \cdot 0.9 + 0.7 \cdot 0.1 = 0.34$, and $I = H_2(0.34) - H_2(0.1) \approx 0.925 - 0.469 = 0.456$ bits.
--- model
Let $q = \Pr[X = 1]$. Then $I(X;Y) = H(Y) - H(Y \mid X)$. Given $X = 0$, $Y$ is 1 with probability $p$; given $X = 1$, $Y$ is 0 with probability $p$; either way the conditional entropy is $H_2(p)$, so $H(Y \mid X) = H_2(p)$ regardless of $q$.

$Y$ is binary, so $H(Y) \le 1$, and $I(X;Y) \le 1 - H_2(p)$. With $q = \frac12$, $\Pr[Y = 1] = \frac12(1-p) + \frac12 p = \frac12$, so $H(Y) = 1$ and the bound is achieved. Hence $C = \max_q I(X;Y) = 1 - H_2(p)$. $\blacksquare$

For $p = 0.1$: $H_2(0.1) = 0.4690$, so $C = 0.5310$ bits per use.

With $q = 0.3$: $\Pr[Y = 1] = 0.3 \times 0.9 + 0.7 \times 0.1 = 0.34$, $H_2(0.34) = 0.9248$, so $I(X;Y) = 0.9248 - 0.4690 = 0.4558$ bits, below capacity as it must be.
--- explanation
The structure (conditional entropy independent of the input, then maximise the output entropy) works for every symmetric channel. The interactive figure in the lesson plots $I(X;Y)$ against $q$ for this channel.
:::
