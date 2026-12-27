---
id: uni.mathematics-for-cs-mit-6-1200-st.probability-for-computer-science
title: Probability for computer science
version: 1
updated: 2026-12-27
minutes: 140
---
# Objectives
- Model a random experiment as a probability space, and use the four-step method (tree diagrams) to compute probabilities without being misled by intuition.
- Compute conditional probabilities, apply the law of total probability and Bayes' theorem, and explain the base-rate effect in testing and spam filtering.
- Distinguish mutual from pairwise independence, use the union bound, and analyse the birthday problem and hash collisions.
- Define random variables and the Bernoulli, uniform, binomial and geometric distributions, and compute expectations with linearity of expectation and indicator variables.
- Derive the expected number of comparisons of randomised quicksort, the coupon collector's expected time and the expected number of fixed points of a random permutation.
- Compute variances, and use the Markov, Chebyshev and Chernoff bounds to show that random quantities are close to their means.
- Solve the gambler's ruin problem with a linear recurrence.

# Prerequisites
- Counting: the sum, product and division rules and binomial coefficients (the lesson *Counting and generating functions*).
- Linear recurrences and their characteristic equations (the lesson *Recurrences*), used for gambler's ruin.
- Sets: union, intersection, complement, and the inclusion–exclusion rule for two sets.
- Sums: the harmonic number $H_n = 1 + \frac12 + \dots + \frac1n \approx \ln n$, and geometric series.

# Why probability is part of computer science
Probability sits in the first-year core of every leading computer science degree. MIT's Mathematics for Computer Science (6.1200) spends its last third on it; Stanford has a whole course, CS109 *Probability for Computer Scientists*; Cambridge examines it in Part IA. The reasons are practical.

- **Randomised algorithms.** Quicksort with a random pivot runs in expected $O(n \log n)$ time on **every** input; no adversary can choose a bad one. Randomised primality tests make RSA key generation feasible.
- **Hashing.** Hash tables, Bloom filters, consistent hashing and content-addressed storage all rely on keys behaving like random values. How often do they collide? That is the birthday problem.
- **Systems and networks.** Packet loss, server failure, load balancing and queueing are random processes; reliability engineering is applied probability.
- **Machine learning and data science.** Classifiers output probabilities, spam filters apply Bayes' theorem, and the guarantees that "more data gives better estimates" are the tail inequalities of this lesson.
- **Security.** A password or key is secure when guessing it succeeds with negligible probability.

Two habits set university probability apart from A level. First, you must **set up the probability space** explicitly before computing, because intuition is unreliable: the Monty Hall problem below has fooled professional mathematicians. Second, the main tool is **expectation**, and especially **linearity of expectation**, which lets you compute averages of complicated quantities without ever finding their distributions.

Pause and predict: in a room of 23 people, is it more likely than not that two share a birthday? Commit to an answer; you will compute it in section 4.

# Probability spaces and the four-step method
**Definitions.** A **sample space** $S$ is the set of all possible **outcomes** of an experiment. An **event** is a subset of $S$. A **probability function** assigns to each outcome $\omega$ a number $\Pr[\omega] \ge 0$ with $\sum_{\omega \in S} \Pr[\omega] = 1$, and the probability of an event $E$ is

$$\Pr[E] = \sum_{\omega \in E} \Pr[\omega].$$

(This is the discrete setting used by MIT and CS109 at first; continuous distributions need integrals instead of sums.) From the definition follow the rules you know: $\Pr[\overline{E}] = 1 - \Pr[E]$; if $E$ and $F$ are disjoint, $\Pr[E \cup F] = \Pr[E] + \Pr[F]$; in general $\Pr[E \cup F] = \Pr[E] + \Pr[F] - \Pr[E \cap F]$ (inclusion–exclusion); and if $E \subseteq F$ then $\Pr[E] \le \Pr[F]$.

When all $|S|$ outcomes are equally likely, $\Pr[E] = |E| / |S|$, and probability becomes counting. But outcomes are often **not** equally likely, and the commonest error in probability is to assume they are.

**The four-step method** (MIT's name for it) makes the setup mechanical.

1. **Find the sample space.** Draw a tree: each branching is one random choice, in the order they happen. Each leaf is an outcome.
2. **Define the events of interest** as sets of leaves.
3. **Determine outcome probabilities.** Label each edge with the probability of that branch **given the path so far**; the probability of a leaf is the product along its path.
4. **Compute event probabilities** by adding leaf probabilities.

**The Monty Hall problem.** A prize is behind one of three doors, equally likely. You pick a door. The host, who knows where the prize is, opens a **different** door that hides no prize (choosing at random if he has two options), and offers you the chance to switch to the remaining closed door. Should you switch?

Intuition says "two doors left, so 50–50". The four-step method says otherwise.

::: viz steps | The four-step method on Monty Hall. Step through the tree, and before each step predict the number that appears.
**Step 1: the tree.** First choice: the prize door (A, B or C, each $\tfrac13$). Second: your pick (each $\tfrac13$). Third: the door the host opens, which depends on the first two. By symmetry, fix your pick as door A; the tree then starts with the prize at A, B or C, each with probability $\tfrac13$.
--- step
**Step 2: prize at A (your door).** The host can open B or C, each with probability $\tfrac12$. Two leaves, each with probability $\tfrac13 \times \tfrac12 = \tfrac16$. In both, **switching loses**.
--- step
**Step 3: prize at B.** The host must open C (he cannot open your door A or the prize door B). One leaf with probability $\tfrac13 \times 1 = \tfrac13$. **Switching wins** (you move to B).
--- step
**Step 4: prize at C.** The host must open B. One leaf with probability $\tfrac13$. **Switching wins.**
--- step
**Step 5: add up.** $\Pr[\text{switching wins}] = \tfrac13 + \tfrac13 = \tfrac23$, and $\Pr[\text{staying wins}] = \tfrac16 + \tfrac16 = \tfrac13$. The four leaves are **not** equally likely, which is exactly where the "50–50" intuition goes wrong. Switch.
:::

The cleanest way to see it: staying wins exactly when your first pick was right, which happens with probability $\tfrac13$, and nothing the host does can change that. Switching wins in every other case. A full enumeration over all 9 (prize, pick) pairs gives the same $\tfrac23$.

The modelling assumptions matter. If the host opened a door **at random** and it happened to hide no prize, switching would win with probability only $\tfrac12$. The answer depends on the host's strategy, which is why step 3 asks for probabilities **given the path so far**: the tree encodes the rules of the game.

# Conditional probability and Bayes' theorem
**Definition.** For an event $B$ with $\Pr[B] > 0$, the **conditional probability** of $A$ given $B$ is

$$\Pr[A \mid B] = \frac{\Pr[A \cap B]}{\Pr[B]}.$$

Intuitively, learning that $B$ happened shrinks the sample space to $B$, and we renormalise so it has total probability 1. Rearranging gives the **product rule** $\Pr[A \cap B] = \Pr[B]\,\Pr[A \mid B]$, which is exactly what multiplying along a tree path does.

**Law of total probability.** If $B_1, \dots, B_k$ partition the sample space (disjoint, covering everything), then

$$\Pr[A] = \sum_{i=1}^{k} \Pr[A \mid B_i]\,\Pr[B_i].$$

*Proof.* The events $A \cap B_i$ are disjoint and their union is $A$, so $\Pr[A] = \sum \Pr[A \cap B_i]$, and each term is $\Pr[A \mid B_i]\Pr[B_i]$ by the product rule. $\blacksquare$

**Bayes' theorem.** Writing $\Pr[A \cap B]$ two ways, $\Pr[B \mid A]\Pr[A] = \Pr[A \mid B]\Pr[B]$, so

$$\Pr[B \mid A] = \frac{\Pr[A \mid B]\,\Pr[B]}{\Pr[A]} = \frac{\Pr[A \mid B]\,\Pr[B]}{\Pr[A \mid B]\Pr[B] + \Pr[A \mid \overline B]\Pr[\overline B]}.$$

Bayes' theorem **reverses** a conditional: from "how likely is the evidence given the hypothesis" to "how likely is the hypothesis given the evidence". Confusing the two, $\Pr[A \mid B]$ with $\Pr[B \mid A]$, is called the **prosecutor's fallacy** (or confusion of the inverse).

**The base-rate effect, three ways.** A condition affects 0.5% of a population. A test detects it 98% of the time (the **sensitivity**) and gives a false positive 3% of the time. You test positive. How likely is it that you have the condition?

*Algebraically.* Let $D$ be "has the condition" and $+$ be "tests positive".

$$\Pr[+] = 0.98 \times 0.005 + 0.03 \times 0.995 = 0.0049 + 0.02985 = 0.03475,$$
$$\Pr[D \mid +] = \frac{0.0049}{0.03475} = \frac{98}{695} \approx 0.141.$$

Only about 14%, despite the test being "98% accurate".

*With natural frequencies.* Imagine 100,000 people. 500 have the condition, and 490 of them test positive. Of the 99,500 without it, 3% test positive: 2,985 people. So 3,475 positives, of whom 490 are genuine: $490/3475 \approx 14\%$. The false positives win because the healthy group is so much larger.

*Visually.* In the Venn diagram below, the "tests positive" circle is mostly outside the "has the condition" circle, even though nearly all of the condition circle lies inside the positive circle. $\Pr[+ \mid D]$ asks what fraction of $D$ is inside $+$ (almost all); $\Pr[D \mid +]$ asks what fraction of $+$ is inside $D$ (a small part).

::: viz venn | A is "tests positive", B is "has the condition". Shade the region that the numerator of P(B | A) counts: the people who test positive and have the condition. Then compare it with the whole of circle A, which is the denominator. With the numbers in the text, your shaded region is 490 people out of the 3,475 in circle A, about 14%. Notice that the shaded region is nearly all of circle B (490 of 500) but only a small part of circle A: that asymmetry is the base-rate effect.
A: tests positive
B: has the condition
check: A and B
preset: A and not B | False positives
:::

A second, independent positive test changes the picture a lot. If the two tests are independent **given** the person's status (conditional independence), then

$$\Pr[D \mid ++] = \frac{0.005 \times 0.98^2}{0.005 \times 0.98^2 + 0.995 \times 0.03^2} \approx 0.843.$$

**Spam filtering** is the same calculation. Suppose 40% of email is spam, a particular word appears in 30% of spam and 2% of genuine email. Then $\Pr[\text{spam} \mid \text{word}] = \frac{0.4 \times 0.3}{0.4 \times 0.3 + 0.6 \times 0.02} = \frac{0.12}{0.132} = \frac{10}{11} \approx 0.909$. A naive Bayes classifier combines many words this way, assuming (naively) that words are conditionally independent given the class. CS109 builds one as a programming assignment.

Pause and predict: if the condition affected 50% of the population instead of 0.5%, would a positive result from the same test be more or less convincing? (Much more: $\Pr[D \mid +] = 0.49/0.505 \approx 0.970$.)

# Independence, the union bound and the birthday problem
**Definition.** Events $A$ and $B$ are **independent** if $\Pr[A \cap B] = \Pr[A]\Pr[B]$; equivalently (when $\Pr[B] > 0$), $\Pr[A \mid B] = \Pr[A]$: learning $B$ tells you nothing about $A$.

Independence is a property of the **probabilities**, not of physical causation, and it is not the same as being disjoint. Disjoint events with positive probability are never independent: if $A$ happens, $B$ certainly did not.

**Mutual versus pairwise independence.** Events $A_1, \dots, A_n$ are **mutually independent** if for **every** subcollection, the probability of the intersection is the product of the probabilities. They are **pairwise independent** if this holds for every pair. Pairwise does not imply mutual. Toss two fair coins; let $A$ be "first is heads", $B$ "second is heads", and $C$ "the coins differ" (the exclusive or of the two bits). Each has probability $\tfrac12$; each pair has intersection probability $\tfrac14$ (for example $A \cap C$ is "heads then tails"); so they are pairwise independent. But $A \cap B \cap C$ is impossible (both heads means they agree), so $\Pr[A \cap B \cap C] = 0 \ne \tfrac18$. This matters in computer science: some hash families and pseudorandom generators guarantee only pairwise independence, which is cheaper to produce and is enough for Chebyshev's inequality (section 8) but not for Chernoff bounds.

**The union bound.** For any events, independent or not,

$$\Pr[A_1 \cup \dots \cup A_n] \le \Pr[A_1] + \dots + \Pr[A_n].$$

*Proof.* By induction from $\Pr[A \cup B] = \Pr[A] + \Pr[B] - \Pr[A \cap B] \le \Pr[A] + \Pr[B]$. $\blacksquare$

It is crude but needs no independence, which makes it the workhorse of algorithm analysis: "each of 1,000 servers fails with probability $10^{-5}$, so the probability that **any** fails is at most $0.01$." (With independence the exact value is $1 - (1 - 10^{-5})^{1000} \approx 0.00995$; the bound is excellent when the probabilities are small.)

**The birthday problem.** $n$ people have birthdays independently and uniformly among $m = 365$ days. The probability that all are different is

$$\Pr[\text{no match}] = \frac{m}{m} \cdot \frac{m - 1}{m} \cdots \frac{m - n + 1}{m} = \prod_{i=0}^{n-1}\left(1 - \frac{i}{m}\right).$$

For $n = 23$ this is about $0.4927$, so a shared birthday has probability about $0.507$: more likely than not. By $n = 57$ it exceeds $0.99$.

**Why so few?** The approximation $1 - x \le e^{-x}$ (close for small $x$) gives

$$\Pr[\text{no match}] \approx \exp\!\left(-\sum_{i=0}^{n-1}\frac{i}{m}\right) = \exp\!\left(-\frac{n(n-1)}{2m}\right).$$

The exponent counts **pairs**: $n$ people form $\binom n2$ pairs, each matching with probability $1/m$. Twenty-three people form 253 pairs, and 253 chances at $\frac{1}{365}$ add up quickly. Setting the approximation equal to $\tfrac12$ gives $n \approx \sqrt{2m \ln 2} \approx 1.18\sqrt m$: collisions appear after about $\sqrt m$ items, not $m$.

**Hash collisions.** Insert $n = 1000$ keys into a hash table with $m = 10^6$ slots, assuming a uniformly random hash. The expected number of colliding pairs is $\binom{1000}{2}/10^6 = 0.4995$, and the probability of no collision at all is about $e^{-0.4995} \approx 0.607$. A table a thousand times larger than the data still has a 39% chance of a collision. This $\sqrt m$ law is also why a cryptographic hash with $b$-bit outputs resists collision-finding only up to about $2^{b/2}$ attempts (the **birthday attack**), and why 128-bit hashes are considered too short for collision resistance.

::: viz plot x=0:100 y=0:1.05 | The approximate probability of at least one shared value when x items are placed in m equally likely slots (first curve), with the 50% line. Start at m = 365 and read off where the curve crosses one half: at about x = 23, so 23 people are enough. Now drag m up to 2000: the crossing moves only to about x = 53, because it grows like the square root of m, not like m.
y = 1 - exp(-x*(x - 1)/(2*m))
y = 0.5
param m = 365 [50, 2000]
:::

# Random variables and the standard distributions
A **random variable** is a function $X : S \to \mathbb{R}$ that assigns a number to each outcome. (It is neither random nor a variable: it is a fixed function, and the randomness is in which outcome occurs.) "$X = x$" is shorthand for the event $\{\omega : X(\omega) = x\}$. The **probability mass function** (PMF) is $p_X(x) = \Pr[X = x]$.

Random variables $X$ and $Y$ are **independent** if $\Pr[X = x \text{ and } Y = y] = \Pr[X = x]\Pr[Y = y]$ for all $x, y$.

An **indicator** random variable $I_A$ is 1 if event $A$ happens and 0 otherwise. Indicators turn events into numbers and are the key to the next two sections.

**The standard discrete distributions** (with $0 < p < 1$, $q = 1 - p$):

| Distribution | Models | PMF | Mean | Variance |
|---|---|---|---|---|
| Bernoulli($p$) | one trial, success 1 | $\Pr[X = 1] = p$ | $p$ | $pq$ |
| Uniform on $\{1, \dots, n\}$ | fair die, random index | $1/n$ | $\frac{n+1}{2}$ | $\frac{n^2 - 1}{12}$ |
| Binomial($n, p$) | successes in $n$ independent trials | $\binom nk p^k q^{n-k}$ | $np$ | $npq$ |
| Geometric($p$) | trials up to and including the first success | $q^{k-1}p$, $k \ge 1$ | $1/p$ | $q/p^2$ |

The binomial PMF is a product-rule calculation: a particular sequence with $k$ successes has probability $p^k q^{n-k}$, and $\binom nk$ sequences have exactly $k$ successes. (Check the uniform variance with a die: $n = 6$ gives $35/12$.)

The geometric distribution is **memoryless**: $\Pr[X > k + j \mid X > k] = \Pr[X > j]$, because $\Pr[X > k] = q^k$. Having failed 10 times does not make success more likely next time, a fact that misled gamblers ignore.

Probability for computer science differs from A-level statistics in emphasis: we rarely need the full PMF, and we almost always need the **mean** and how far $X$ is likely to stray from it.

# Expectation and linearity
**Definition.** The **expectation** (mean) of $X$ is

$$\mathrm{E}[X] = \sum_{\omega \in S} X(\omega)\Pr[\omega] = \sum_{x} x \Pr[X = x].$$

The two sums agree: group the outcomes by the value of $X$. For an indicator, $\mathrm{E}[I_A] = 1 \cdot \Pr[A] + 0 = \Pr[A]$.

**Linearity of expectation.** For any random variables $X, Y$ and constants $a, b$,

$$\mathrm{E}[aX + bY] = a\,\mathrm{E}[X] + b\,\mathrm{E}[Y].$$

*Proof.* Using the outcome form of the definition,

$$\mathrm{E}[aX + bY] = \sum_{\omega}\big(aX(\omega) + bY(\omega)\big)\Pr[\omega] = a\sum_\omega X(\omega)\Pr[\omega] + b\sum_\omega Y(\omega)\Pr[\omega]. \;\blacksquare$$

The proof is two lines, and it uses **no independence at all**. That is what makes linearity so powerful: you can find the mean of a sum of heavily dependent quantities by adding their means.

Contrast this with products. $\mathrm{E}[XY] = \mathrm{E}[X]\mathrm{E}[Y]$ holds when $X$ and $Y$ are independent, but not in general: if $X$ is a fair 0/1 coin, $\mathrm{E}[X \cdot X] = \tfrac12$ while $\mathrm{E}[X]^2 = \tfrac14$.

**The indicator method.** To find the expected number of things that happen, write the count as a sum of indicators, $X = I_1 + \dots + I_n$, and use

$$\mathrm{E}[X] = \Pr[A_1] + \dots + \Pr[A_n].$$

Examples:

- **Binomial mean.** $X$ = successes in $n$ trials = $\sum I_i$ with $\mathrm{E}[I_i] = p$, so $\mathrm{E}[X] = np$, with no binomial sums.
- **Two dice.** $\mathrm{E}[\text{sum}] = 3.5 + 3.5 = 7$.
- **Shared birthdays.** Among 30 people, the expected number of pairs sharing a birthday is $\binom{30}{2} \cdot \frac{1}{365} = \frac{435}{365} \approx 1.19$. The pair indicators are not independent (if A matches B and B matches C, then A matches C), but linearity does not care.

**Law of total expectation.** If $B_1, \dots, B_k$ partition $S$, then $\mathrm{E}[X] = \sum_i \mathrm{E}[X \mid B_i]\Pr[B_i]$, where $\mathrm{E}[X \mid B]$ is the expectation computed with the conditional probabilities. This gives a slick derivation of the geometric mean. Let $X$ be the number of trials until the first success. Condition on the first trial: with probability $p$ it succeeds and $X = 1$; with probability $q$ it fails and, by memorylessness, we start again having used one trial. So

$$\mathrm{E}[X] = p \cdot 1 + q\,(1 + \mathrm{E}[X]) \implies p\,\mathrm{E}[X] = 1 \implies \mathrm{E}[X] = \frac1p.$$

So the expected number of rolls of a fair die until the first six is 6. (Strictly, the algebra assumes $\mathrm{E}[X]$ is finite, which follows from the geometric series $\sum k q^{k-1} p$.)

**Expectation can mislead.** A random variable can have a large mean that is rarely close to its typical value. In the St Petersburg game you win $2^k$ pounds if the first head appears on toss $k$; the expectation is $\sum_k 2^k \cdot 2^{-k} = \infty$, yet you usually win only a few pounds. That is why section 8 measures spread.

# Indicators in action: fixed points, coupons and quicksort
**Fixed points of a random permutation (the hat-check problem).** $n$ people check their hats, and the hats are returned in a uniformly random order. What is the expected number of people who get their own hat back? Let $I_j$ indicate that person $j$ does. By symmetry $\Pr[I_j = 1] = \frac1n$ (person $j$'s hat is equally likely to go to any of the $n$ people). So

$$\mathrm{E}[\text{fixed points}] = n \cdot \frac1n = 1,$$

for **every** $n$. The distribution is complicated (the probability that nobody gets their own hat is $D_n/n!$, the derangement fraction, which tends to $1/e \approx 0.368$; for $n = 4$ it is $9/24 = 0.375$), but the mean is trivial.

**The coupon collector.** Each cereal box contains one of $n$ equally likely toys. How many boxes do you expect to buy to collect all $n$? Split the process into **phases**: phase $k$ starts when you have $k - 1$ distinct toys and ends when you get a new one. In phase $k$, each box is new with probability $\frac{n - k + 1}{n}$, so the length of the phase is geometric with mean $\frac{n}{n - k + 1}$. By linearity,

$$\mathrm{E}[\text{boxes}] = \sum_{k=1}^{n} \frac{n}{n - k + 1} = n\left(\frac1n + \frac{1}{n-1} + \dots + \frac11\right) = nH_n \approx n\ln n.$$

For a six-sided die (collect every face) that is $6H_6 = 14.7$ rolls; for 10 toys, $10H_{10} \approx 29.3$ boxes; for 50, about 225. The last few toys take most of the time: the final phase alone averages $n$ boxes. In computer science this is the expected number of random probes needed to hit every bucket, or every machine in a cluster with randomly routed jobs.

**Randomised quicksort.** Quicksort picks a pivot uniformly at random, partitions the other elements into those smaller and larger (comparing each with the pivot), and recurses on both sides. Let $C$ be the number of comparisons on $n$ distinct items. We find $\mathrm{E}[C]$ two ways.

*Way 1: indicators.* Name the items in sorted order $z_1 < z_2 < \dots < z_n$. Two items are compared at most once (only when one of them is the pivot), so $C = \sum_{i<j} I_{ij}$, where $I_{ij}$ indicates that $z_i$ and $z_j$ are ever compared. Consider the block $z_i, z_{i+1}, \dots, z_j$. As long as no pivot has been chosen from this block, all of it stays together in one sublist. The first pivot chosen from the block decides: if it is $z_i$ or $z_j$, those two are compared; if it is anything strictly between them, they are separated forever and never compared. Every element of the block is equally likely to be that first pivot, so

$$\Pr[I_{ij} = 1] = \frac{2}{j - i + 1}.$$

By linearity,

$$\mathrm{E}[C] = \sum_{1 \le i < j \le n} \frac{2}{j - i + 1} = 2(n+1)H_n - 4n \approx 2n\ln n \approx 1.39\,n\log_2 n.$$

(Sum over $d = j - i$: there are $n - d$ pairs at distance $d$, contributing $\sum_{d=1}^{n-1} \frac{2(n - d)}{d + 1}$, which simplifies to the closed form.) For $n = 10$ this is $\frac{30791}{1260} \approx 24.44$; a simulation of 200,000 runs averaged 24.43. For $n = 1000$ it is about 10,986.

*Way 2: a recurrence.* Conditioning on the rank of the pivot (law of total expectation), with $T(n) = \mathrm{E}[C]$ for $n$ items:

$$T(n) = (n - 1) + \frac1n\sum_{k=1}^{n}\big(T(k-1) + T(n-k)\big) = (n - 1) + \frac2n\sum_{k=0}^{n-1}T(k).$$

Computing this for $n$ up to 10 gives $0, 0, 1, \tfrac83, \tfrac{29}{6}, \dots$, matching the closed form at every step; for example $T(3) = 2 + \tfrac23(0 + 0 + 1) = \tfrac83$. The recurrence can be solved exactly by multiplying by $n$ and subtracting consecutive equations, a technique from the recurrences lesson. Two methods, one answer: and the indicator method needed no recurrence at all.

The guarantee is about the **algorithm's** randomness, not the input's. For every fixed input, including an already sorted one, the expected number of comparisons is the same $2(n+1)H_n - 4n$. Deterministic quicksort with the first element as pivot takes $\binom n2$ comparisons on sorted input.

# Variance and tail bounds
Expectation says where a random variable is centred; **variance** says how far it typically strays.

**Definition.** $\mathrm{Var}[X] = \mathrm{E}\big[(X - \mu)^2\big]$ where $\mu = \mathrm{E}[X]$. Expanding and using linearity, $\mathrm{Var}[X] = \mathrm{E}[X^2] - \mu^2$. The **standard deviation** is $\sigma = \sqrt{\mathrm{Var}[X]}$, in the same units as $X$.

**Rules.** $\mathrm{Var}[aX + b] = a^2\mathrm{Var}[X]$. If $X$ and $Y$ are **independent** (pairwise independence suffices for a sum of many), $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. *Proof.* $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] + 2\big(\mathrm{E}[XY] - \mathrm{E}[X]\mathrm{E}[Y]\big)$ by expanding, and the bracket (the **covariance**) is zero for independent variables. $\blacksquare$ Unlike linearity of expectation, this **does** need independence (or at least zero covariance): $\mathrm{Var}[X + X] = 4\mathrm{Var}[X]$, not $2\mathrm{Var}[X]$.

So the sum of two dice has variance $2 \times \frac{35}{12} = \frac{35}{6}$, and a Binomial($n, p$) has variance $npq$ as a sum of $n$ independent Bernoullis each with variance $pq$.

**Markov's inequality.** If $X \ge 0$ and $a > 0$, then

$$\Pr[X \ge a] \le \frac{\mathrm{E}[X]}{a}.$$

*Proof.* $X \ge a \cdot I_{X \ge a}$ (when the indicator is 1, $X \ge a$; when it is 0, $X \ge 0$). Take expectations: $\mathrm{E}[X] \ge a\Pr[X \ge a]$. $\blacksquare$

Example: if a server's mean response time is 20 ms, at most $20/100 = 20\%$ of requests take 100 ms or more, whatever the distribution. Markov needs only the mean and non-negativity, so it is weak but universal.

**Chebyshev's inequality.** For any $X$ with finite variance and $a > 0$,

$$\Pr\big[|X - \mu| \ge a\big] \le \frac{\mathrm{Var}[X]}{a^2}.$$

*Proof.* Apply Markov to the non-negative variable $(X - \mu)^2$ with threshold $a^2$: $\Pr[(X - \mu)^2 \ge a^2] \le \mathrm{E}[(X-\mu)^2]/a^2$, and the event $(X - \mu)^2 \ge a^2$ is the event $|X - \mu| \ge a$. $\blacksquare$ Equivalently, $\Pr[|X - \mu| \ge k\sigma] \le 1/k^2$.

**Chebyshev three ways: 1,000 fair coins.** Let $X$ be the number of heads, so $\mu = 500$ and $\mathrm{Var}[X] = 250$, $\sigma \approx 15.8$.

- *Algebraically:* $\Pr[|X - 500| \ge 50] \le 250/2500 = 0.1$.
- *Exactly (by summing binomial probabilities):* the true value is about $0.0017$, so Chebyshev is valid but loose.
- *Visually:* in the distribution below (with 100 coins), nearly all the probability sits within a few standard deviations of the mean.

::: viz distribution dist=binomial n=100 p=0.5 a=40 b=60 | 100 fair coins: the number of heads has mean 50 and standard deviation 5. The shaded bars, 40 to 60 heads, hold about 0.965 of the probability. Chebyshev only promises that the complement, |X - 50| ≥ 11, has probability at most 25/121 ≈ 0.21; the truth is about 0.035. Now increase n and watch the bars bunch together relative to the full range 0 to n: the spread grows like √n while the range grows like n.
:::

**Application: how big a poll?** To estimate an unknown fraction $p$ (of voters, of faulty chips, of cache hits) take $n$ independent samples and let $\hat p$ be the sample fraction. Then $\mathrm{E}[\hat p] = p$ and $\mathrm{Var}[\hat p] = \frac{p(1-p)}{n} \le \frac{1}{4n}$. Chebyshev gives $\Pr[|\hat p - p| \ge \varepsilon] \le \frac{1}{4n\varepsilon^2}$. For error at most $\varepsilon = 0.05$ with probability at least $0.95$, it suffices that $\frac{1}{4n(0.05)^2} \le 0.05$, that is $n \ge 2000$. Remarkably, the answer does not depend on the size of the population.

**Chernoff bounds.** For a sum $X$ of **mutually independent** indicator (or $[0,1]$-valued) variables with mean $\mu$, MIT's textbook proves that for $c \ge 1$,

$$\Pr[X \ge c\mu] \le e^{-\beta(c)\mu}, \qquad \beta(c) = c\ln c - c + 1.$$

The bound is **exponentially** small in $\mu$, whereas Chebyshev's is only polynomially small. For 10,000 fair coins, $\Pr[X \ge 5500]$: Chebyshev gives at most $2500/500^2 = 0.01$, while Chernoff with $c = 1.1$ and $\beta(1.1) \approx 0.00484$ gives $e^{-24.2} \approx 3 \times 10^{-11}$ (the true value is far smaller still, about $8 \times 10^{-24}$). Chernoff bounds are why randomised algorithms can be made reliable: repeat a test that succeeds with probability $\tfrac23$ a few dozen times, take the majority, and the chance of the wrong answer becomes astronomically small. The proof, which applies Markov to $e^{tX}$, is beyond this lesson but is in MIT's Chapter 20.

# Gambler's ruin: a random walk meets a recurrence
A gambler starts with $k$ pounds and bets one pound at a time, winning each bet with probability $p$ and losing with probability $q = 1 - p$, independently. She stops when she reaches $N$ pounds (success) or 0 (ruin). What is the probability $w_k$ that she succeeds? This is a **random walk** on $\{0, 1, \dots, N\}$, the model behind many analyses of randomised algorithms (for example, the randomised 2-SAT algorithm).

**Setting up the recurrence.** Condition on the first bet (law of total probability): for $0 < k < N$,

$$w_k = p\,w_{k+1} + q\,w_{k-1}, \qquad w_0 = 0, \quad w_N = 1.$$

This is a second-order linear homogeneous recurrence, with **boundary values** at both ends rather than two initial values. Rearrange as $p\,w_{k+1} - w_k + q\,w_{k-1} = 0$; the characteristic equation is $pr^2 - r + q = 0$, which factorises as $(r - 1)(pr - q) = 0$ (check: $pr^2 - pr - qr + q = pr^2 - r + q$ since $p + q = 1$). The roots are $1$ and $q/p$.

**Unfair game ($p \ne \tfrac12$).** The roots are distinct, so $w_k = A + B(q/p)^k$. From $w_0 = 0$, $B = -A$; from $w_N = 1$, $A\big(1 - (q/p)^N\big) = 1$. Hence

$$w_k = \frac{(q/p)^k - 1}{(q/p)^N - 1}.$$

**Fair game ($p = \tfrac12$).** The root 1 is double, so $w_k = A + Bk$, and the boundary values give

$$w_k = \frac{k}{N}.$$

**What the numbers say.** In a fair game, starting with 100 and aiming for 200, $w = \tfrac12$. With a slight disadvantage, $p = 0.49$, the same target gives $w \approx 0.018$: a 1% edge for the house turns an even chance into near-certain ruin, because over the long walk the drift dominates the fluctuations. Starting at 10 and aiming for 20 at roulette (betting on red, $p = \frac{18}{38}$) gives $w \approx 0.259$; a simulation of 100,000 games gave 0.260. Short games favour the gambler more than long ones; the casino's edge needs time to work, which is a recurring theme of the tail bounds.

The same method finds the **expected duration**: for the fair game $D_k = 1 + \tfrac12 D_{k+1} + \tfrac12 D_{k-1}$ with $D_0 = D_N = 0$, an inhomogeneous recurrence (with resonance, since 1 is a double root) whose solution is $D_k = k(N - k)$. Starting at 10 with target 20, the expected number of bets is 100.

# How probability is assessed at university
University probability questions fall into five types.

1. **Compute a probability from a described experiment.** Method: four-step method. Draw the tree, label edges with conditional probabilities, multiply along paths, add leaves. State any modelling assumptions (independence, uniformity, the host's strategy).
2. **Conditional probability and Bayes.** Method: write down what is given as conditional probabilities ($\Pr[+ \mid D]$, not "the accuracy"), find the denominator with the law of total probability, then divide. Check against natural frequencies.
3. **Independence claims.** Method: verify the product rule for every pair, and for mutual independence for every subcollection. To disprove, exhibit one failing product.
4. **Expected values of counts.** Method: write the count as a sum of indicators, find each probability (often by symmetry), and add. Say explicitly that linearity needs no independence.
5. **Concentration.** Method: find the mean and variance (variance of a sum of independent parts is the sum of variances), then choose Markov (non-negative, mean only), Chebyshev (variance known) or Chernoff (independent indicator sum, exponential bound). Rearrange to find a required sample size.

MIT problem sets favour type 4, often in algorithmic dress (expected collisions, expected comparisons). Stanford CS109 mixes all five with programming. Cambridge Tripos questions frequently combine conditional probability with a recurrence (random walks, repeated games), so the gambler's ruin method is worth mastering.

# Worked examples
::: example d1 | Expected shared birthdays
In a group of 40 people with independent, uniformly random birthdays (365 days), find the expected number of pairs who share a birthday and the expected number of days on which nobody has a birthday.
--- solution
**Pairs.** For each of the $\binom{40}{2} = 780$ pairs, let $I$ indicate a shared birthday; $\Pr[I = 1] = \frac{1}{365}$. By linearity, $\mathrm{E}[\text{pairs}] = \frac{780}{365} \approx 2.14$.

**Empty days.** For each of the 365 days, let $J_d$ indicate that nobody has day $d$. Each person avoids day $d$ with probability $\frac{364}{365}$, independently, so $\Pr[J_d = 1] = \left(\frac{364}{365}\right)^{40}$. By linearity,
$$\mathrm{E}[\text{empty days}] = 365\left(\frac{364}{365}\right)^{40} \approx 327.1.$$

**Comment.** Neither count's distribution is needed, and the indicators are dependent, which linearity ignores.
:::

::: example d2 | Bayes with two pieces of evidence
A factory has two machines. Machine A makes 70% of the chips and 2% of its chips are faulty; machine B makes 30% and 5% of its chips are faulty. (a) What fraction of all chips is faulty? (b) A chip is faulty; what is the probability that machine B made it? (c) Two chips from the same (unknown) machine, chosen uniformly at random from that machine's output, are both faulty, with faults independent given the machine. Now what is the probability that the machine was B?
--- solution
**(a)** Law of total probability: $\Pr[F] = 0.7 \times 0.02 + 0.3 \times 0.05 = 0.014 + 0.015 = 0.029$.

**(b)** Bayes: $\Pr[B \mid F] = \frac{0.015}{0.029} = \frac{15}{29} \approx 0.517$.

**(c)** $\Pr[FF \mid A] = 0.02^2 = 0.0004$ and $\Pr[FF \mid B] = 0.05^2 = 0.0025$. So
$$\Pr[B \mid FF] = \frac{0.3 \times 0.0025}{0.7 \times 0.0004 + 0.3 \times 0.0025} = \frac{0.00075}{0.00028 + 0.00075} = \frac{75}{103} \approx 0.728.$$

**Comment.** Each faulty chip multiplies the odds in favour of B by $\frac{0.05}{0.02} = 2.5$: prior odds $\frac{0.3}{0.7}$, then $\frac{0.3}{0.7}\times 2.5 = \frac{15}{14}$, then $\times 2.5 = \frac{75}{28}$. Bayes' theorem in odds form is often the fastest route.
:::

::: example d2 | Pairwise but not mutually independent
Roll two fair dice. Let $A$ be "the first die is even", $B$ "the second die is even", and $C$ "the sum is even". Show that $A$, $B$, $C$ are pairwise independent but not mutually independent.
--- solution
Each event has probability $\tfrac12$ (for $C$: the sum is even exactly when both dice have the same parity, probability $\tfrac14 + \tfrac14$).

Pairs: $A \cap B$ is "both even", probability $\tfrac14 = \tfrac12 \cdot \tfrac12$. $A \cap C$ is "first even and sum even", which means both even, probability $\tfrac14$. Similarly $B \cap C$ has probability $\tfrac14$. So every pair is independent.

Triple: $A \cap B \cap C$ is "both even" (the sum is then automatically even), probability $\tfrac14 \ne \tfrac18$. So they are not mutually independent. $\blacksquare$

**Comment.** $C$ is determined by $A$ and $B$ together (it is "$A$ and $B$ agree"), though by neither alone. Mutual independence requires checking every subcollection, including the whole collection.
:::

::: example d3 | Expected comparisons of quicksort, from scratch
Randomised quicksort is run on the 5 distinct numbers $z_1 < \dots < z_5$. (a) What is the probability that $z_1$ and $z_5$ are compared? (b) That $z_2$ and $z_3$ are compared? (c) Find the expected total number of comparisons exactly, and check it with the recurrence $T(n) = (n - 1) + \frac2n\sum_{k<n}T(k)$.
--- solution
**(a)** $z_1$ and $z_5$ are compared exactly when the first pivot chosen from $\{z_1, \dots, z_5\}$, which is the very first pivot, is $z_1$ or $z_5$: probability $\frac{2}{5}$.

**(b)** For the adjacent pair $z_2, z_3$ the block has size 2, so the probability is $\frac22 = 1$: adjacent items are always compared, since nothing can separate them.

**(c)** Pairs at distance $d = j - i$ have probability $\frac{2}{d+1}$, and there are $5 - d$ such pairs:
$$\mathrm{E}[C] = 4\cdot\frac22 + 3\cdot\frac23 + 2\cdot\frac24 + 1\cdot\frac25 = 4 + 2 + 1 + 0.4 = 7.4.$$
Closed form: $2(6)H_5 - 20 = 12 \cdot \frac{137}{60} - 20 = 27.4 - 20 = 7.4$. ✓

Recurrence: $T(0) = T(1) = 0$, $T(2) = 1$, $T(3) = 2 + \tfrac23(1) = \tfrac83$, $T(4) = 3 + \tfrac24(1 + \tfrac83) = 3 + \tfrac{11}{6} = \tfrac{29}{6}$, $T(5) = 4 + \tfrac25(1 + \tfrac83 + \tfrac{29}{6}) = 4 + \tfrac25 \cdot \tfrac{17}{2} = 4 + 3.4 = 7.4$. ✓
:::

::: example d3 | Chebyshev for a randomised algorithm
A randomised test reports "yes" for a correct input with probability $0.75$, independently on each run. We run it $n$ times and accept if at least half the runs say "yes". Use Chebyshev's inequality to find an $n$ that guarantees a correct input is rejected with probability at most $0.01$. Then say what a Chernoff bound would give qualitatively.
--- solution
Let $X$ be the number of "yes" answers: Binomial($n, 0.75$), with $\mu = 0.75n$ and $\mathrm{Var}[X] = n(0.75)(0.25) = 0.1875n$.

Rejection means $X < 0.5n$, which implies $|X - \mu| > 0.25n$. By Chebyshev,
$$\Pr[\text{reject}] \le \Pr[|X - \mu| \ge 0.25n] \le \frac{0.1875n}{(0.25n)^2} = \frac{3}{n}.$$
So $n = 300$ runs suffice for probability at most $0.01$.

**Chernoff.** Because the runs are mutually independent, the lower-tail Chernoff bound gives a failure probability that decreases **exponentially** in $n$, of the form $e^{-cn}$ for a constant $c > 0$. So a few dozen runs already achieve 0.01 and every extra run multiplies the error by a constant factor less than 1. Chebyshev's guarantee only falls like $1/n$, so it overestimates the runs needed.
:::

::: stretch | Bloom filters
A **Bloom filter** stores a set of $n$ keys in an array of $m$ bits, initially all 0, using $k$ hash functions, each mapping a key to a uniformly random position, independently. To insert a key, set its $k$ bits to 1. To query a key, answer "present" if all its $k$ bits are 1. Keys that were inserted are always reported present; a key that was not may be wrongly reported present (a **false positive**).

(a) Show that a particular bit is still 0 after all insertions with probability $(1 - 1/m)^{kn} \approx e^{-kn/m}$.
(b) Treating the bits as independent (a good approximation), show that the false-positive probability is about $f(k) = (1 - e^{-kn/m})^k$.
(c) With $m/n = 10$ bits per key, find the $k$ that minimises $f$, and the resulting false-positive rate.
--- solution
**(a)** Each of the $kn$ hash evaluations misses a given bit with probability $1 - \frac1m$, independently, so the bit stays 0 with probability $(1 - \frac1m)^{kn}$. Since $\ln(1 - \frac1m) \approx -\frac1m$, this is about $e^{-kn/m}$.

**(b)** A key not in the set has $k$ uniformly random positions; it is a false positive when all are 1. If a fraction $1 - e^{-kn/m}$ of bits is 1 and positions behave independently, the probability is $(1 - e^{-kn/m})^k$.

**(c)** Let $t = n/m$ and minimise $g(k) = \ln f(k) = k\ln(1 - e^{-kt})$. Differentiating,
$$g'(k) = \ln(1 - e^{-kt}) + \frac{kt\,e^{-kt}}{1 - e^{-kt}}.$$
Put $u = e^{-kt}$, so $kt = -\ln u$: $g' = \ln(1 - u) - \frac{u \ln u}{1 - u}$, which is zero at $u = \tfrac12$ (both terms are then $\pm\ln\frac12$). So the optimum has **half the bits set**, $e^{-kt} = \tfrac12$, giving $k = \frac mn \ln 2$. With $m/n = 10$, $k \approx 6.93$; use $k = 7$. Then $f(7) = (1 - e^{-0.7})^7 \approx 0.0082$: under 1% false positives at 10 bits per key, however long the keys are. A simulation with $m = 10\,000$, $n = 1000$, $k = 7$ gave a false-positive rate of 0.0082.

**Comment.** At the optimum $f = 2^{-k} = (0.6185)^{m/n}$: each extra bit per key cuts false positives by about 38%. This is why Bloom filters are used in databases and web caches to avoid expensive lookups for absent keys.
:::

# Common mistakes
- **Assuming outcomes are equally likely** when they are not (the Monty Hall leaves; the sums of two dice).
- **Confusing $\Pr[A \mid B]$ with $\Pr[B \mid A]$** (the prosecutor's fallacy), and ignoring the base rate.
- **Treating disjoint as independent.** Disjoint events with positive probability are dependent.
- **Assuming pairwise independence gives mutual independence.**
- **Using independence where none is given**, for example multiplying probabilities of overlapping events. The union bound needs no independence; products do.
- **Thinking linearity of expectation needs independence.** It never does. Variance of a sum does.
- **Writing $\mathrm{E}[XY] = \mathrm{E}[X]\mathrm{E}[Y]$ or $\mathrm{E}[1/X] = 1/\mathrm{E}[X]$** without justification.
- **Applying Markov to a variable that can be negative.**
- **Forgetting the square** in Chebyshev: the bound is $\mathrm{Var}/a^2$, not $\mathrm{Var}/a$ or $\sigma/a$.
- **The gambler's fallacy**: believing a geometric process "is due" a success after many failures.

# Exam technique
- Begin every probability answer by defining the sample space or the random variables in words. Many marks are for the model.
- Write given information as conditional probabilities with symbols before calculating.
- For expectations of counts, say "let $I_j$ be the indicator that…", give $\Pr[I_j = 1]$ with a reason, then say "by linearity of expectation".
- For Bayes, a natural-frequency table (out of 10,000 or 100,000) is a quick independent check.
- Leave answers as exact fractions where possible; give decimals to 3 significant figures as well.
- When asked whether a bound is tight, compare with the exact value or a simulation; examiners like seeing that you know Chebyshev is loose.

# Board notes
- **MIT 6.1200 / 6.042J**: the textbook's Part IV, *Probability*, covers events and probability spaces with the four-step method and Monty Hall (Chapter 17), conditional probability, Bayes and independence (Chapter 18), random variables, distributions and expectation with linearity (Chapter 19), deviation from the mean with Markov, Chebyshev and Chernoff bounds (Chapter 20), and random walks with gambler's ruin (Chapter 21).
- **Stanford CS109**: a full course in probability for computer scientists, from counting through Bayes, random variables, continuous distributions, the central limit theorem and maximum likelihood to naive Bayes and logistic regression.
- **Cambridge Part IA**: *Introduction to Probability* covers axioms, conditional probability, discrete and continuous random variables, expectation, variance, and generating functions; Part IB *Algorithms* uses randomised quicksort and hashing.
- **A level**: Statistics covers conditional probability with tree diagrams and Venn diagrams, independence, and the binomial and normal distributions. Linearity of expectation for dependent variables, indicator methods and tail inequalities are university material, and Further Statistics options add the geometric distribution and $\mathrm{E}$ and $\mathrm{Var}$ of combinations of independent variables.

# Connections
- *Counting and generating functions*: equally likely probability is counting; derangements and binomial coefficients appear throughout.
- *Recurrences*: gambler's ruin and quicksort's expected cost are recurrences; the characteristic-equation method solves them.
- *Proof methods and well-ordering*: the union bound is proved by induction; probabilistic arguments are proofs like any other.
- *Graph theory*: random graphs and the probabilistic method (if a random object has a property with positive probability, an object with that property exists) give lower bounds for Ramsey numbers.
- Algorithms: hashing, Bloom filters, randomised selection and quicksort, and the analysis of load balancing.
- Machine learning: Bayes' theorem underlies naive Bayes and Bayesian inference; concentration bounds explain generalisation.
- Cryptography: the birthday attack sets hash lengths; negligible probability defines security.

# Summary
- A probability space is a sample space with outcome probabilities summing to 1; the four-step method (tree, events, outcome probabilities, event probabilities) avoids intuition traps such as Monty Hall (switching wins with probability $\tfrac23$).
- $\Pr[A \mid B] = \Pr[A \cap B]/\Pr[B]$; the law of total probability and Bayes' theorem reverse conditionals; base rates dominate when conditions are rare.
- Independence means the product rule; mutual independence needs it for every subcollection; pairwise is weaker. The union bound needs no independence.
- Birthday problem: collisions appear after about $\sqrt{m}$ items; 23 people give probability about $0.507$.
- Linearity of expectation holds always; with indicators it gives the hat-check answer 1, the coupon collector's $nH_n$ and quicksort's $2(n+1)H_n - 4n$.
- Variance adds for independent variables. Markov: $\Pr[X \ge a] \le \mathrm{E}[X]/a$. Chebyshev: $\Pr[|X - \mu| \ge a] \le \mathrm{Var}[X]/a^2$. Chernoff: exponentially small tails for independent sums.
- Gambler's ruin: $w_k = k/N$ for a fair game and $\frac{(q/p)^k - 1}{(q/p)^N - 1}$ otherwise, from a linear recurrence with roots $1$ and $q/p$.

# Sources
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J; revised edition of 2017, free PDF linked from MIT OpenCourseWare), Part IV: Chapter 17 (events and probability spaces, the four-step method, the Monty Hall problem, the birthday principle), Chapter 18 (conditional probability, the law of total probability, Bayes' rule, independence and mutual independence), Chapter 19 (random variables, distributions, expectation, linearity of expectation, the coupon collector), Chapter 20 (deviation from the mean: Markov, Chebyshev and Chernoff bounds, sampling and polling) and Chapter 21 (random walks and gambler's ruin).
- MIT OpenCourseWare 6.1200J (Spring 2024), lecture notes and videos: Lecture 18 (Probability), Lecture 19 (Conditional Probability), Lecture 21 (Random Variables), Lecture 22 (Expectation) and Lecture 23 (Expectation and Variance).
- Chris Piech, *Probability for Computer Scientists* (the Stanford CS109 course reader, free online), Part 1 (conditional probability, independence, Bayes' theorem) and Part 2 (random variables, expectation, variance, the binomial distribution), and the CS109 naive Bayes material.
- T. Cormen, C. Leiserson, R. Rivest and C. Stein, *Introduction to Algorithms* (3rd edition), Section 5.4 (birthday paradox, balls and bins) and Section 7.4 (analysis of randomised quicksort by indicator variables).
- Harvard Stat 110 (Joe Blitzstein), strategic practice problems on conditional probability and linearity of expectation, used for checking the style of the questions.
- Every probability, expectation and bound in this lesson (Monty Hall by enumeration, the test and spam posteriors, birthday and hash-collision probabilities, the XOR and dice independence examples, derangement fractions, coupon collector values, quicksort's exact expectation against both the recurrence and a 200,000-run simulation, the Chebyshev and Chernoff comparisons against exact binomial sums, the gambler's ruin values against simulation, and the Bloom filter optimum against simulation) was checked by running Python with exact fractions where possible.

# Retrieval
Q: What are the four steps of MIT's four-step method?
A: Find the sample space (tree); define events; determine outcome probabilities (multiply along paths); compute event probabilities (add leaves).
Q: In Monty Hall, with the host always opening a prize-free door other than yours, what is P(switching wins)?
A: 2/3.
Q: State Bayes' theorem.
A: P(B | A) = P(A | B) P(B) / P(A), with P(A) from the law of total probability.
Q: What is the base-rate effect?
A: When a condition is rare, most positive results can be false positives even for an accurate test.
Q: Give three events that are pairwise but not mutually independent.
A: Two fair bits A, B and C = "A and B differ": each pair has probability 1/4, but all three is impossible.
Q: State the union bound.
A: P(A₁ ∪ … ∪ Aₙ) ≤ P(A₁) + … + P(Aₙ), with no independence needed.
Q: How many people are needed for a shared birthday to be more likely than not?
A: 23 (probability about 0.507); in general about 1.18√m.
Q: Does linearity of expectation need independence?
A: No, never. (Variance of a sum does need it, or zero covariance.)
Q: What is the expected number of fixed points of a random permutation of n items?
A: 1, for every n.
Q: What is the coupon collector's expected time for n coupons?
A: n·Hₙ ≈ n ln n.
Q: What is the probability that randomised quicksort compares zᵢ and zⱼ?
A: 2 / (j − i + 1).
Q: State Markov's and Chebyshev's inequalities.
A: X ≥ 0: P(X ≥ a) ≤ E[X]/a. Any X: P(|X − μ| ≥ a) ≤ Var[X]/a².
Q: What is the probability of success in a fair gambler's ruin starting at k with target N?
A: k/N.

# Questions
::: q mcq d1 id=pcs-01 sec=1
Why does randomised quicksort give a stronger guarantee than quicksort with the first element as pivot?
- [ ] It never makes more than $n\log_2 n$ comparisons.
- [x] Its expected running time is $O(n\log n)$ for every input, so no particular input is bad.
- [ ] It sorts already sorted input in linear time.
- [ ] It uses less memory.
- [ ] It is deterministic.
--- explanation
The expectation is over the algorithm's own random choices, for each fixed input. It can still be slow with tiny probability, so "never more than" is false; it is not deterministic.
:::

::: q mcq d1 id=pcs-02 sec=2
Two fair dice are rolled. Which probability is correct?
- [ ] $\Pr[\text{sum} = 7] = \tfrac{1}{11}$, since there are 11 possible sums
- [x] $\Pr[\text{sum} = 7] = \tfrac{6}{36}$
- [ ] $\Pr[\text{sum} = 2] = \Pr[\text{sum} = 7]$
- [ ] $\Pr[\text{sum} = 12] = \tfrac{2}{36}$
- [ ] $\Pr[\text{sum} = 7] = \tfrac{7}{36}$
--- explanation
The 36 ordered outcomes are equally likely; six give 7. The 11 sums are not equally likely, which is the classic error. Only $(6,6)$ gives 12.
:::

::: q mcq d2 id=pcs-03 sec=2
In a variant of Monty Hall, the host opens one of the two other doors **at random**, and it happens to show no prize. What is the probability that switching wins?
- [ ] $\tfrac13$
- [x] $\tfrac12$
- [ ] $\tfrac23$
- [ ] $\tfrac34$
- [ ] 1
--- explanation
Fix your pick as A and suppose the host opens B at random. Prize at A: host opens B with probability $\tfrac12$ (no prize shown). Prize at C: opens B with probability $\tfrac12$ (no prize shown). Prize at B: opening B shows the prize, excluded. So the two surviving cases have equal weight $\tfrac16$ each: $\tfrac12$. The $\tfrac23$ answer needs the host to know and avoid the prize.
:::

::: q numeric d2 id=pcs-04 sec=3 answer=0.141 tol=0.002
A condition affects 0.5% of people. A test is positive for 98% of those with it and 3% of those without. Find $\Pr[\text{condition} \mid \text{positive}]$ to 3 decimal places.
--- explanation
$\frac{0.98 \times 0.005}{0.98 \times 0.005 + 0.03 \times 0.995} = \frac{0.0049}{0.03475} \approx 0.141$.
:::

::: q mcq d2 id=pcs-05 sec=3
A barrister says: "The chance of this DNA match occurring by coincidence is one in a million, so the chance the defendant is innocent is one in a million." What is the error?
- [ ] There is none.
- [x] It confuses $\Pr[\text{match} \mid \text{innocent}]$ with $\Pr[\text{innocent} \mid \text{match}]$, ignoring how many people could have matched.
- [ ] It assumes independence of DNA tests.
- [ ] It should have used the union bound.
- [ ] One in a million is too small to compute with.
--- explanation
This is the prosecutor's fallacy. In a population of millions, several innocent people would match, so $\Pr[\text{innocent} \mid \text{match}]$ can be large without other evidence. Bayes needs the prior.
:::

::: q numeric d2 id=pcs-06 sec=3 answer=0.909 tol=0.002
40% of email is spam. A word appears in 30% of spam and 2% of genuine email. Find $\Pr[\text{spam} \mid \text{word appears}]$ to 3 decimal places.
--- explanation
$\frac{0.4 \times 0.3}{0.4 \times 0.3 + 0.6 \times 0.02} = \frac{0.12}{0.132} = \frac{10}{11} \approx 0.909$.
:::

::: q mcq d2 id=pcs-07 sec=4
Events $A$ and $B$ have $\Pr[A] = 0.3$, $\Pr[B] = 0.4$ and are disjoint. Which is true?
- [ ] They are independent, because they cannot affect each other.
- [x] They are dependent, because $\Pr[A \cap B] = 0 \ne 0.12$.
- [ ] They are independent, because $\Pr[A \cup B] = 0.7$.
- [ ] Independence cannot be decided without more information.
- [ ] They are conditionally independent.
--- explanation
Independence requires $\Pr[A \cap B] = \Pr[A]\Pr[B] = 0.12$. Disjoint events with positive probability are always dependent: knowing $A$ happened tells you $B$ did not.
:::

::: q numeric d2 id=pcs-08 sec=4 answer=0.507 tol=0.002
To 3 decimal places, what is the probability that among 23 people (365 equally likely birthdays, independent) at least two share a birthday?
--- explanation
$1 - \prod_{i=0}^{22}(1 - i/365) \approx 1 - 0.4927 = 0.507$.
:::

::: q mcq d3 id=pcs-09 sec=4
A hash function has $b$-bit outputs and behaves like a random function. Roughly how many random inputs must an attacker hash to find two with the same output with probability about one half?
- [ ] $2^b$
- [ ] $2^{b-1}$
- [x] About $2^{b/2}$
- [ ] $b^2$
- [ ] $\log_2 b$
--- explanation
By the birthday bound, collisions appear after about $1.18\sqrt{m}$ items with $m = 2^b$, so about $2^{b/2}$. $2^b$ is the expected number of attempts to find an input matching a **given** output (a preimage), a much harder task; $2^{b-1}$ attempts would find one with probability only about 0.39.
:::

::: q mcq d1 id=pcs-10 sec=5
$X$ counts the number of tosses of a coin with $\Pr[\text{heads}] = 0.2$ up to and including the first head. What is $\mathrm{E}[X]$?
- [ ] 0.2
- [ ] 4
- [x] 5
- [ ] 20
- [ ] 1.25
--- explanation
Geometric with $p = 0.2$: mean $1/p = 5$. Four is the expected number of tails before the first head; 1.25 is $1/(1-p)$.
:::

::: q mcq d2 id=pcs-11 sec=5
A program retries a network request until it succeeds; each attempt succeeds with probability $0.1$, independently. It has already failed 9 times. What is the probability that the next attempt succeeds?
- [x] 0.1
- [ ] 0.9
- [ ] 1, because ten attempts are expected
- [ ] $1 - 0.9^{10}$
- [ ] $0.9^9 \times 0.1$
--- explanation
Independent attempts are memoryless: past failures do not change the next attempt's probability. $1 - 0.9^{10}$ is the probability of at least one success in ten fresh attempts; $0.9^9 \times 0.1$ is the probability, from the start, that the first success is on attempt 10.
:::

::: q mcq d2 id=pcs-12 sec=6
Which statement about random variables $X$ and $Y$ is true **without** any independence assumption?
- [ ] $\mathrm{E}[XY] = \mathrm{E}[X]\mathrm{E}[Y]$
- [ ] $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$
- [x] $\mathrm{E}[X + Y] = \mathrm{E}[X] + \mathrm{E}[Y]$
- [ ] $\mathrm{E}[X/Y] = \mathrm{E}[X]/\mathrm{E}[Y]$
- [ ] $\Pr[X = 1 \text{ and } Y = 1] = \Pr[X = 1]\Pr[Y = 1]$
--- explanation
Linearity of expectation always holds. The product rule for expectations, additivity of variance and the product rule for probabilities all need independence (or zero covariance for variance); the ratio rule is false in general.
:::

::: q numeric d2 id=pcs-13 sec=6 answer=1.19 tol=0.01
Among 30 people with independent uniform birthdays (365 days), what is the expected number of pairs sharing a birthday? Give 2 decimal places.
--- explanation
$\binom{30}{2}/365 = 435/365 \approx 1.19$, by linearity over pair indicators.
:::

::: q mcq d2 id=pcs-14 sec=7
A shuffled deck of 52 cards is laid next to an ordered deck. What is the expected number of positions where the two decks show the same card?
- [ ] $1/52$
- [ ] $1/e$
- [x] 1
- [ ] 26
- [ ] $52/e$
--- explanation
Each position matches with probability $1/52$; by linearity the expected number is $52 \times 1/52 = 1$. $1/e$ is roughly the probability of **no** match.
:::

::: q numeric d2 id=pcs-15 sec=7 answer=14.7 tol=0.01
What is the expected number of rolls of a fair six-sided die needed to see every face at least once?
--- explanation
$6H_6 = 6(1 + \tfrac12 + \tfrac13 + \tfrac14 + \tfrac15 + \tfrac16) = 6 \times 2.45 = 14.7$.
:::

::: q mcq d3 id=pcs-16 sec=7
In randomised quicksort on $z_1 < \dots < z_{10}$, what is the probability that $z_3$ and $z_7$ are compared?
- [ ] $\tfrac{1}{10}$
- [ ] $\tfrac{2}{10}$
- [x] $\tfrac{2}{5}$
- [ ] $\tfrac{1}{5}$
- [ ] $\tfrac{2}{4}$
--- explanation
The block $z_3, \dots, z_7$ has 5 elements; they are compared exactly when the first pivot from this block is $z_3$ or $z_7$: $\frac{2}{7 - 3 + 1} = \frac25$. $\tfrac24$ uses $j - i$ instead of $j - i + 1$.
:::

::: q numeric d2 id=pcs-17 sec=8 answer=0.1 tol=0
1,000 fair coins are tossed. What upper bound does Chebyshev's inequality give for $\Pr[|X - 500| \ge 50]$, where $X$ is the number of heads?
--- explanation
$\mathrm{Var}[X] = 1000 \times \tfrac14 = 250$, so the bound is $250/50^2 = 0.1$. (The true value is about 0.0017.)
:::

::: q mcq d2 id=pcs-18 sec=8
A non-negative random variable has mean 4. What is the best bound Markov's inequality gives on $\Pr[X \ge 20]$?
- [ ] 0.04
- [x] 0.2
- [ ] 0.8
- [ ] 5
- [ ] Nothing, without the variance
--- explanation
$\Pr[X \ge 20] \le 4/20 = 0.2$. Markov needs only the mean and non-negativity. 0.04 would come from wrongly squaring.
:::

::: q numeric d3 id=pcs-19 sec=8 answer=2000 tol=0
Using Chebyshev's inequality with $\mathrm{Var}[\hat p] \le \frac{1}{4n}$, what is the smallest number of independent samples $n$ guaranteeing $\Pr[|\hat p - p| \ge 0.05] \le 0.05$?
--- explanation
Need $\frac{1}{4n(0.05)^2} \le 0.05$, that is $\frac{1}{0.01n} \le 0.05$, so $n \ge 2000$.
:::

::: q numeric d2 id=pcs-20 sec=9 answer=0.25 tol=0
In a fair gambler's ruin game, a player starts with 5 pounds and stops on reaching 20 pounds or 0. What is the probability of reaching 20?
--- explanation
$w_k = k/N = 5/20 = 0.25$.
:::

::: q mcq d3 id=pcs-21 sec=9
In gambler's ruin with win probability $p \ne \tfrac12$, the recurrence $w_k = p\,w_{k+1} + q\,w_{k-1}$ has characteristic roots:
- [ ] $p$ and $q$
- [x] $1$ and $q/p$
- [ ] $1$ and $p/q$
- [ ] $\pm\sqrt{q/p}$
- [ ] $1$ (double)
--- explanation
$pr^2 - r + q = (r - 1)(pr - q)$, roots $1$ and $q/p$. The double root 1 happens only when $p = q = \tfrac12$.
:::

::: q mcq d2 id=pcs-22 sec=10
An exam question asks for the expected number of empty buckets when $n$ keys are hashed into $n$ buckets. Which approach is best?
- [ ] Find the full distribution of the number of empty buckets, then compute its mean.
- [x] Let $I_j$ indicate that bucket $j$ is empty, note $\Pr[I_j = 1] = (1 - 1/n)^n$, and sum by linearity.
- [ ] Use Chebyshev's inequality.
- [ ] Assume the buckets are independent and multiply.
- [ ] Use Bayes' theorem.
--- explanation
The indicator method gives $n(1 - 1/n)^n \approx n/e$ directly (about 36.6 for $n = 100$). The full distribution is hard; Chebyshev bounds deviations, not the mean; the bucket indicators are dependent, but linearity does not need independence.
:::

::: q written d2 id=pcs-23 sec=3 marks=5
A disc drive comes from supplier X with probability $0.6$ and supplier Y with probability $0.4$. Drives from X fail within a year with probability $0.01$, from Y with probability $0.04$. (a) Find the probability that a random drive fails within a year. (b) Given that a drive failed, find the probability that it came from Y.
--- markscheme
- M1 Uses the law of total probability with the partition {X, Y}.
- A1 $\Pr[F] = 0.6 \times 0.01 + 0.4 \times 0.04 = 0.022$.
- M1 Uses Bayes' theorem: $\Pr[Y \mid F] = \Pr[F \mid Y]\Pr[Y]/\Pr[F]$.
- A1 $0.016/0.022 = 8/11$.
- A1 $\approx 0.727$, with a correct interpretation (most failures come from Y despite Y supplying fewer drives).
--- model
(a) By the law of total probability, $\Pr[F] = \Pr[F \mid X]\Pr[X] + \Pr[F \mid Y]\Pr[Y] = 0.6 \times 0.01 + 0.4 \times 0.04 = 0.006 + 0.016 = 0.022$.

(b) By Bayes' theorem, $\Pr[Y \mid F] = \frac{0.016}{0.022} = \frac{8}{11} \approx 0.727$. Although Y supplies only 40% of drives, its failure rate is four times higher, so about 73% of failed drives are from Y.
--- explanation
A natural-frequency check: of 1,000 drives, 600 from X give 6 failures and 400 from Y give 16, so $16/22$.
:::

::: q written d3 id=pcs-24 sec=7 marks=6
$n$ keys are inserted into a hash table with $m$ buckets, each key independently and uniformly hashed. (a) Find the expected number of pairs of keys that land in the same bucket. (b) Find the expected number of empty buckets. (c) Evaluate both for $n = m = 100$.
--- markscheme
- M1 Defines an indicator for each of the $\binom n2$ pairs, with probability $1/m$.
- A1 $\mathrm{E}[\text{colliding pairs}] = \binom n2/m$.
- M1 Defines an indicator for each bucket being empty, with probability $(1 - 1/m)^n$.
- A1 $\mathrm{E}[\text{empty}] = m(1 - 1/m)^n$.
- B1 States that linearity of expectation needs no independence (the indicators are dependent).
- A1 For $n = m = 100$: $4950/100 = 49.5$ pairs, and $100(0.99)^{100} \approx 36.6$ empty buckets.
--- model
(a) For each pair $\{a, b\}$ of keys let $I_{ab}$ indicate $h(a) = h(b)$. Whatever bucket $a$ lands in, $b$ lands there with probability $1/m$, so $\mathrm{E}[I_{ab}] = 1/m$. By linearity, $\mathrm{E}[\text{colliding pairs}] = \binom n2 \frac1m$.

(b) For each bucket $j$ let $J_j$ indicate that it is empty. Each key misses it with probability $1 - 1/m$, independently, so $\mathrm{E}[J_j] = (1 - 1/m)^n$, and $\mathrm{E}[\text{empty buckets}] = m(1 - 1/m)^n$.

Linearity of expectation applies even though these indicators are dependent.

(c) With $n = m = 100$: $\binom{100}{2}/100 = 4950/100 = 49.5$ colliding pairs, and $100 \times 0.99^{100} \approx 36.6$ empty buckets (close to $100/e \approx 36.8$).
--- explanation
These two numbers explain why hash tables use chaining or open addressing: even at load factor 1, over a third of the buckets are empty while others hold several keys.
:::

::: q written d3 id=pcs-25 sec=8 marks=6
State and prove Chebyshev's inequality, assuming Markov's inequality. Then use it to bound the probability that the sum of 100 fair dice differs from 350 by at least 50.
--- markscheme
- B1 States: for any $X$ with mean $\mu$ and finite variance, and $a > 0$, $\Pr[|X - \mu| \ge a] \le \mathrm{Var}[X]/a^2$.
- M1 Applies Markov to the non-negative variable $(X - \mu)^2$ with threshold $a^2$.
- A1 Notes the events $|X - \mu| \ge a$ and $(X - \mu)^2 \ge a^2$ are equal, and $\mathrm{E}[(X - \mu)^2] = \mathrm{Var}[X]$.
- M1 For the dice: variance of one die $35/12$, and variances add because the dice are independent.
- A1 $\mathrm{Var} = 100 \times 35/12 = 875/3 \approx 291.7$.
- A1 Bound $= \frac{875/3}{2500} = \frac{7}{60} \approx 0.117$.
--- model
**Statement.** If $X$ has mean $\mu$ and finite variance, then for every $a > 0$, $\Pr[|X - \mu| \ge a] \le \frac{\mathrm{Var}[X]}{a^2}$.

**Proof.** $Y = (X - \mu)^2$ is non-negative with $\mathrm{E}[Y] = \mathrm{Var}[X]$. By Markov, $\Pr[Y \ge a^2] \le \mathrm{E}[Y]/a^2$. Since $a > 0$, the event $Y \ge a^2$ is exactly the event $|X - \mu| \ge a$. $\blacksquare$

**Dice.** One die has variance $\frac{91}{6} - \frac{49}{4} = \frac{35}{12}$. The 100 dice are independent, so the sum has mean 350 and variance $100 \times \frac{35}{12} = \frac{875}{3}$. Hence
$$\Pr[|S - 350| \ge 50] \le \frac{875/3}{50^2} = \frac{7}{60} \approx 0.117.$$
--- explanation
The standard deviation is about 17.1, so 50 is nearly 3 standard deviations; the true probability is far smaller than the bound.
:::

::: q mcq d1 id=pcs-26 sec=2 kind=detail
What is the name MIT's textbook gives to the method "sample space (tree), events, outcome probabilities, event probabilities"?
- [ ] The tree theorem
- [x] The four-step method
- [ ] The law of total probability
- [ ] The product rule
- [ ] The indicator method
--- explanation
MIT calls it the four-step method. The product rule is what step 3 uses along each path.
:::

::: q mcq d2 id=pcs-27 sec=3 kind=detail
In the testing example (0.5% prevalence, 98% sensitivity, 3% false-positive rate), what is the posterior probability after **two** positive tests that are independent given the person's status?
- [ ] About 0.141
- [ ] About 0.28
- [x] About 0.843
- [ ] About 0.98
- [ ] About 0.9996
--- explanation
$\frac{0.005 \times 0.98^2}{0.005 \times 0.98^2 + 0.995 \times 0.03^2} \approx 0.843$. Doubling 0.141 is not how evidence combines; multiply the odds by the likelihood ratio $0.98/0.03$ again.
:::

::: q mcq d2 id=pcs-28 sec=4 kind=detail
For which kind of independence is it enough to check only pairs of events?
- [ ] Mutual independence of any number of events
- [x] Pairwise independence (by definition), and mutual independence only when there are exactly two events
- [ ] Mutual independence of three events
- [ ] Conditional independence
- [ ] None: pairs are never enough
--- explanation
With three or more events, mutual independence needs every subcollection (the XOR and dice examples are pairwise but not mutually independent). For exactly two events the two notions coincide.
:::

::: q numeric d2 id=pcs-29 sec=7 kind=detail answer=7.4 tol=0.001
What is the exact expected number of comparisons randomised quicksort makes on 5 distinct items?
--- explanation
$2(n+1)H_n - 4n$ with $n = 5$: $12 \times \frac{137}{60} - 20 = 27.4 - 20 = 7.4$. The recurrence gives the same value.
:::

::: q mcq d2 id=pcs-30 sec=8 kind=detail
Which bound requires the summands to be **mutually** independent, not merely pairwise independent?
- [ ] Markov's inequality
- [ ] Chebyshev's inequality for a sum
- [x] The Chernoff bound
- [ ] The union bound
- [ ] Linearity of expectation
--- explanation
Chernoff's exponential bound needs mutual independence. Chebyshev for a sum needs only that the variances add, which pairwise independence gives. Markov, the union bound and linearity need no independence at all.
:::

::: q numeric d2 id=pcs-31 sec=9 kind=detail answer=100 tol=0
In a fair gambler's ruin game starting at 10 pounds with target 20, what is the expected number of bets until the game ends?
--- explanation
$D_k = k(N - k) = 10 \times 10 = 100$.
:::

::: q mcq d3 id=pcs-32 sec=6 kind=detail
In the derivation $\mathrm{E}[X] = p \cdot 1 + q(1 + \mathrm{E}[X])$ for the geometric distribution, which property justifies "$1 + \mathrm{E}[X]$" after a failure?
- [ ] Linearity of expectation alone
- [x] Memorylessness: after a failure, the remaining number of trials has the same distribution as $X$
- [ ] Markov's inequality
- [ ] The union bound
- [ ] Bayes' theorem
--- explanation
Independence of trials makes the process restart after a failure, so the conditional expectation given a failure is $1 + \mathrm{E}[X]$; the law of total expectation then combines the two cases.
:::
