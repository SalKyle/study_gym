---
id: uni.calculus-analysis-and-probabilit.real-analysis-essentials-limits-and-convergence
title: Real analysis essentials: limits and convergence
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- State the completeness axiom (the least upper bound property) and explain why it separates $\mathbb{R}$ from $\mathbb{Q}$.
- Use the $\varepsilon$-$N$ definition to prove that a sequence converges, find an explicit $N$ for a given $\varepsilon$, and prove that a sequence does not converge.
- Prove the limit laws, the squeeze theorem, the monotone convergence theorem and the Bolzano-Weierstrass theorem, and use each one in the right place.
- Define Cauchy sequences, prove that they converge in $\mathbb{R}$, and use the Cauchy criterion to analyse iterative algorithms and stopping rules.
- Treat series rigorously: the divergence test, comparison, absolute convergence and the danger of rearranging conditionally convergent series.
- Use the $\varepsilon$-$\delta$ definitions of limit and continuity, prove the intermediate and extreme value theorems, and connect the first to the bisection algorithm.
- Distinguish continuity from uniform continuity and pointwise from uniform convergence, with the standard counterexamples.

# Prerequisites
- *Proof methods and well-ordering*: quantifiers, negation, contradiction and the habit of writing proofs in full sentences.
- *Single-variable calculus and series*: the informal ideas of limit, derivative, convergence tests and Taylor polynomials (this lesson supplies the definitions behind them).
- Comfort with inequalities, especially the triangle inequality $|a + b| \le |a| + |b|$ and its consequence $\big||a| - |b|\big| \le |a - b|$.

# Why analysis matters for computer scientists
Calculus as taught at school runs on intuition: "as $h$ gets small", "the terms get closer and closer", "the curve has no gaps". That intuition is usually right, and when it is wrong it is wrong in ways that are hard to see. **Real analysis** replaces every one of those phrases with a definition precise enough to prove things from. It is the first course in which you are asked to prove that something obvious is true, and the first in which some obvious things turn out to be false.

Why does a computer scientist need it? Four reasons, each of which comes back later in this lesson.

- **Algorithms that approximate.** Newton's method, gradient descent, bisection, iterative solvers for linear systems and the training of every neural network produce a sequence $x_1, x_2, x_3, \ldots$ that is supposed to approach an answer. "Does the sequence converge, to what, and how fast?" is a question in analysis. So is "when may I stop?", which turns out to be subtler than it looks.
- **Floating point.** Computers do not have real numbers. They have a finite set of floating-point numbers, and the gap between the two is exactly the property analysis calls **completeness**. When you sum the harmonic series in single precision, the computed sum stops growing at about $15.4$, although the true series diverges. Analysis tells you which answer to believe.
- **Asymptotics.** Big-O notation, the limit $\lim f(n)/g(n)$ and the comparison of growth rates are statements about limits of sequences. Proving that $n^{1/n} \to 1$ or that $\log n / n^{\varepsilon} \to 0$ uses exactly the techniques here.
- **Machine learning theory.** "A neural network can approximate any continuous function" is a theorem about **uniform** convergence on a closed bounded interval, and it is false if you drop either word. Probability, the subject of the next lesson, rests on limits too: the law of large numbers is a convergence statement.

Every leading course puts this material in the first year. MIT's 18.100A (Real Analysis) and Cambridge's Part IA Analysis I prove everything from the axioms of the real numbers; Germany's *Analysis für Informatiker* courses do the same in the first semester for computer scientists; Tsinghua's calculus sequence is taught with full $\varepsilon$-$\delta$ rigour. The Cambridge Computer Science Tripos itself takes its calculus from the Natural Sciences mathematics course, but the Discrete Mathematics and Computation Theory courses assume you can read and write proofs of exactly this kind.

Pause and predict: is the following true? "If every term of a sequence of rational numbers is closer to the next term than the one before, the sequence converges to a rational number." Hold your answer; Section 6 settles it.

# The real numbers and completeness
We take the real numbers $\mathbb{R}$ to be an **ordered field**: you can add, subtract, multiply and divide (except by 0) with the usual rules, and there is an order $<$ compatible with them (if $a < b$ then $a + c < b + c$, and if also $c > 0$ then $ac < bc$). The rationals $\mathbb{Q}$ are an ordered field too, so these rules cannot be what makes $\mathbb{R}$ special. The extra ingredient is about bounds.

**Definitions.** Let $S \subseteq \mathbb{R}$ be non-empty.

- $u$ is an **upper bound** for $S$ if $x \le u$ for every $x \in S$. If one exists, $S$ is **bounded above**.
- $s$ is the **supremum** (least upper bound) of $S$, written $\sup S$, if $s$ is an upper bound and $s \le u$ for every upper bound $u$.
- Lower bounds and the **infimum** $\inf S$ (greatest lower bound) are defined the same way with the inequalities reversed.

The supremum need not belong to the set. $\sup\{1 - \frac1n : n \ge 1\} = 1$, but $1$ is not of the form $1 - \frac1n$. When the supremum is in the set it is the **maximum**.

**The completeness axiom.** Every non-empty subset of $\mathbb{R}$ that is bounded above has a supremum in $\mathbb{R}$.

This one sentence is what the rest of analysis is built on. Every theorem in this lesson that guarantees something **exists** (a limit, a root, a maximum) will be traced back to it.

**$\mathbb{Q}$ is not complete.** Let $S = \{q \in \mathbb{Q} : q > 0,\ q^2 < 2\}$. It is non-empty ($1 \in S$) and bounded above by $2$. Suppose it had a rational supremum $s$. Since $\sqrt2$ is irrational, $s^2 \ne 2$, so either $s^2 < 2$ or $s^2 > 2$.

- If $s^2 < 2$, choose a rational $h$ with $0 < h < 1$ and $h < \frac{2 - s^2}{2s + 1}$. Then $(s + h)^2 = s^2 + 2sh + h^2 < s^2 + h(2s + 1) < 2$, so $s + h \in S$ and $s$ was not an upper bound.
- If $s^2 > 2$, choose a rational $h$ with $0 < h < \frac{s^2 - 2}{2s}$. Then $(s - h)^2 = s^2 - 2sh + h^2 > s^2 - 2sh > 2$, so $s - h$ is a smaller upper bound and $s$ was not the least.

Either way we have a contradiction. Inside $\mathbb{R}$, the same set has supremum $\sqrt2$; inside $\mathbb{Q}$ there is a "hole" where the supremum should be. Completeness says $\mathbb{R}$ has no holes.

**The approximation property.** If $s = \sup S$, then for every $\varepsilon > 0$ there is some $x \in S$ with $x > s - \varepsilon$. *Proof:* otherwise $s - \varepsilon$ would be an upper bound smaller than $s$. This is how the supremum is used in practice: it can be approached from inside the set as closely as you like.

**The Archimedean property.** For every real $x$ there is a natural number $n > x$. It sounds obvious, but it needs completeness. *Proof:* suppose not; then $\mathbb{N}$ is bounded above by $x$, so it has a supremum $s$. By the approximation property with $\varepsilon = 1$ there is $n \in \mathbb{N}$ with $n > s - 1$. Then $n + 1 > s$ and $n + 1 \in \mathbb{N}$, contradicting that $s$ is an upper bound. $\blacksquare$

Two consequences you will use constantly: for every $\varepsilon > 0$ there is $N$ with $\frac1N < \varepsilon$ (apply the property to $x = 1/\varepsilon$); and between any two reals there is a rational (the rationals are **dense**), which is why every real number can be approximated by finite decimals or binary fractions to any accuracy.

**The computer scientist's view.** A floating-point format is a finite subset of $\mathbb{Q}$. It is not complete, not even closed under addition (most sums must be rounded), and not Archimedean in the useful sense: in double precision, $2^{53} + 1$ rounds back to $2^{53}$. Every proof in this lesson is about $\mathbb{R}$, and part of the job of numerical analysis is to say how far computed answers can drift from the real ones.

# Limits of sequences: the definition
A **sequence** is a function from the natural numbers to $\mathbb{R}$, written $(a_n)$ or $a_1, a_2, a_3, \ldots$.

**Definition.** $a_n \to L$ (the sequence **converges** to $L$) if
$$\forall \varepsilon > 0\ \ \exists N \in \mathbb{N}\ \ \forall n \ge N:\quad |a_n - L| < \varepsilon.$$

Read it as a game between a sceptic and you. The sceptic names a tolerance $\varepsilon$, as small as they like. You must reply with a point $N$ in the sequence beyond which **every** term lies within $\varepsilon$ of $L$. If you have a winning reply for every $\varepsilon$, the sequence converges to $L$. The order of quantifiers matters exactly as in the proof lesson: $N$ may depend on $\varepsilon$ (smaller tolerances need later starting points), but it must not depend on $n$.

Geometrically: draw a horizontal band of half-width $\varepsilon$ around the line $y = L$. Convergence means that, however thin the band, the sequence eventually enters it and **never leaves**.

::: viz plot x=0:60 y=1.4:2.6 | The sequence a(n) = (2n + 1)/(n + 1), drawn as a curve, with the band from 2 - e to 2 + e. Drag e down to 0.05: the curve stays inside the band from n = 20 on, because |a(n) - 2| = 1/(n + 1), which is below 0.05 exactly when n > 19. Now make e smaller and watch the entry point slide to the right. However small you make e there is always an entry point: that is what convergence means.
y = (2*x + 1)/(x + 1)
y = 2 + e
y = 2 - e
param e = 0.2 [0.01, 0.5]
:::

**Example: $\frac{2n + 1}{n + 1} \to 2$.** *Scratch work.* $\left|\frac{2n+1}{n+1} - 2\right| = \left|\frac{2n + 1 - 2n - 2}{n + 1}\right| = \frac{1}{n + 1}$. We want this below $\varepsilon$, which happens when $n + 1 > 1/\varepsilon$.

*Proof.* Let $\varepsilon > 0$. By the Archimedean property choose an integer $N > 1/\varepsilon$. For $n \ge N$, $\left|\frac{2n+1}{n+1} - 2\right| = \frac{1}{n+1} < \frac{1}{N} < \varepsilon$. $\blacksquare$

For $\varepsilon = 0.01$ the smallest $N$ that works is $100$: at $n = 99$ the distance is exactly $\frac1{100}$, which is not **strictly** less than $0.01$. You never need the smallest $N$, only one that works, so feel free to be generous; but exam questions sometimes ask for the smallest, so watch strict inequalities.

Notice the shape: the scratch work runs **backwards** from what we want to a condition on $n$; the proof runs **forwards** from the choice of $N$ to the inequality. Examiners want the forward version, and they want $\varepsilon$ introduced first ("Let $\varepsilon > 0$"), because everything after depends on it.

**Uniqueness of limits.** A sequence cannot converge to two different limits. *Proof.* Suppose $a_n \to L$ and $a_n \to M$ with $L \ne M$. Take $\varepsilon = \frac{|L - M|}{2} > 0$. There is $N_1$ with $|a_n - L| < \varepsilon$ for $n \ge N_1$ and $N_2$ with $|a_n - M| < \varepsilon$ for $n \ge N_2$. For $n = \max(N_1, N_2)$,
$$|L - M| \le |L - a_n| + |a_n - M| < 2\varepsilon = |L - M|,$$
a contradiction. $\blacksquare$ Two techniques appear here that you will use again and again: **take the maximum of several $N$s** so that several conditions hold at once, and **add and subtract** an intermediate quantity so that the triangle inequality can split a distance into pieces you control.

**Convergent sequences are bounded.** *Proof.* Take $\varepsilon = 1$: there is $N$ with $|a_n - L| < 1$, so $|a_n| < |L| + 1$, for all $n \ge N$. Only finitely many terms $a_1, \ldots, a_{N-1}$ come before, so $K = \max(|a_1|, \ldots, |a_{N-1}|, |L| + 1)$ bounds every term. $\blacksquare$ The converse is false: $(-1)^n$ is bounded but, as we now show, does not converge.

**Proving divergence.** Negate the definition, flipping each quantifier: $(a_n)$ does **not** converge to $L$ when
$$\exists \varepsilon > 0\ \ \forall N\ \ \exists n \ge N:\quad |a_n - L| \ge \varepsilon.$$
There is a fixed tolerance that the sequence keeps escaping, however late you start. To show $(a_n)$ diverges you must show this for **every** candidate $L$.

*Claim:* $(-1)^n$ diverges. *Proof.* Let $L$ be any real number and take $\varepsilon = 1$. Consecutive terms differ by 2, so for any $N$, the terms $a_N$ and $a_{N+1}$ cannot both be within 1 of $L$ (if they were, $2 = |a_N - a_{N+1}| \le |a_N - L| + |L - a_{N+1}| < 2$). So some $n \ge N$ has $|a_n - L| \ge 1$. $\blacksquare$

**Divergence to infinity.** $a_n \to \infty$ means $\forall K\ \exists N\ \forall n \ge N: a_n > K$. This is a kind of divergence, not convergence: $\infty$ is not a real number, and none of the limit laws below apply to it without care.

Pause and predict: does $a_n = \frac{n}{n^2 + 1}$ converge? To what? Find an $N$ that works for $\varepsilon = 0.1$ using a generous bound rather than solving a quadratic.

(It converges to 0. For $n \ge 1$, $\frac{n}{n^2+1} < \frac{n}{n^2} = \frac1n$, so $N = 11$ certainly works; replacing a messy expression by a simpler upper bound is the main skill in these proofs.)

# Limit laws, the squeeze theorem and divergence
Proving every limit from the definition would be exhausting. The limit laws let you build complicated limits from simple ones, and they are proved once, from the definition.

**Theorem (algebra of limits).** If $a_n \to L$ and $b_n \to M$, then $a_n + b_n \to L + M$, $c\,a_n \to cL$, $a_n b_n \to LM$, and, if $M \ne 0$, $a_n / b_n \to L/M$ (the quotient being defined for all large $n$).

*Proof of the sum law.* Let $\varepsilon > 0$. Choose $N_1$ with $|a_n - L| < \varepsilon/2$ for $n \ge N_1$ and $N_2$ with $|b_n - M| < \varepsilon/2$ for $n \ge N_2$. For $n \ge \max(N_1, N_2)$,
$$|(a_n + b_n) - (L + M)| \le |a_n - L| + |b_n - M| < \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon. \ \blacksquare$$
The "$\varepsilon/2$ trick" is legitimate because the definition promises an $N$ for **every** positive tolerance, including $\varepsilon/2$.

*Proof of the product law.* Add and subtract $a_n M$:
$$a_n b_n - LM = a_n(b_n - M) + M(a_n - L).$$
Since $(a_n)$ converges it is bounded, say $|a_n| \le K$ with $K > 0$. Let $\varepsilon > 0$. Choose $N_1$ with $|b_n - M| < \frac{\varepsilon}{2K}$ and $N_2$ with $|a_n - L| < \frac{\varepsilon}{2(|M| + 1)}$. For $n \ge \max(N_1, N_2)$,
$$|a_n b_n - LM| \le K|b_n - M| + |M||a_n - L| < \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon. \ \blacksquare$$
(The $|M| + 1$ avoids dividing by zero when $M = 0$.) The quotient law is proved the same way after first showing that $|b_n| > |M|/2$ for all large $n$, which keeps the denominator away from 0.

The laws only apply when the individual limits **exist**. $a_n = n$ and $b_n = -n$ both diverge, yet $a_n + b_n = 0$ converges; and $\frac{n}{n}$ is a quotient of divergent sequences that converges to 1. A divergent ingredient tells you nothing.

**Limits preserve non-strict inequalities.** If $a_n \le b_n$ for all large $n$, $a_n \to L$ and $b_n \to M$, then $L \le M$. *Proof:* if $L > M$, take $\varepsilon = \frac{L - M}{2}$; for large $n$, $a_n > L - \varepsilon = M + \varepsilon > b_n$, a contradiction. Strict inequalities are **not** preserved: $0 < \frac1n$ for all $n$, but the limits are equal.

**The squeeze theorem.** If $a_n \le b_n \le c_n$ for all large $n$ and $a_n \to L$, $c_n \to L$, then $b_n \to L$.

*Proof.* Let $\varepsilon > 0$ and choose $N$ (the maximum of three thresholds) so that for $n \ge N$ the inequalities hold, $a_n > L - \varepsilon$ and $c_n < L + \varepsilon$. Then $L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon$. $\blacksquare$

The squeeze theorem is how you handle sequences you cannot simplify. Two classic uses:

- $\frac{\sin n}{n} \to 0$: since $-\frac1n \le \frac{\sin n}{n} \le \frac1n$. Nothing is known about $\sin n$ except that it lies in $[-1, 1]$, and nothing more is needed.
- $n^{1/n} \to 1$. Write $n^{1/n} = 1 + h_n$ with $h_n \ge 0$. For $n \ge 2$, the binomial theorem gives $n = (1 + h_n)^n \ge \binom{n}{2} h_n^2 = \frac{n(n-1)}{2}h_n^2$, so $0 \le h_n \le \sqrt{\frac{2}{n - 1}}$, which tends to 0. By the squeeze theorem $h_n \to 0$. (Numerically: $n^{1/n}$ rises from $1$ at $n = 1$ to a maximum of about $1.44225$ at $n = 3$, then falls: about $1.0471$ at $n = 100$ and $1.0069$ at $n = 1000$.) This limit is why $\log n$ grows more slowly than any power: $\frac{\ln n}{n} = \ln(n^{1/n}) \to \ln 1 = 0$, using the continuity of $\ln$ from Section 8.

**Link to asymptotics.** If $\frac{f(n)}{g(n)} \to c$ with $c$ finite, then the ratio is eventually below $c + 1$, so $f(n) = O(g(n))$; if $c = 0$, $f(n) = o(g(n))$. Every big-O argument by limits is an application of this section.

# Monotone sequences and the monotone convergence theorem
The definition of convergence has an awkward feature: to use it, you must already know the limit $L$. Many sequences in computing are defined by a rule (an iteration, a recurrence) and the whole point is that you do not know the limit in advance. The monotone convergence theorem is the first tool that proves a limit **exists** without naming it.

**Definitions.** $(a_n)$ is **increasing** if $a_{n+1} \ge a_n$ for all $n$, **decreasing** if $a_{n+1} \le a_n$, and **monotone** if either.

**Theorem (monotone convergence).** An increasing sequence that is bounded above converges, to $\sup\{a_n\}$. A decreasing sequence that is bounded below converges, to $\inf\{a_n\}$.

*Proof.* Let $(a_n)$ be increasing and bounded above. The set $\{a_n : n \ge 1\}$ is non-empty and bounded above, so by **completeness** it has a supremum $s$. Let $\varepsilon > 0$. By the approximation property some term $a_N > s - \varepsilon$. For $n \ge N$, monotonicity gives $a_n \ge a_N > s - \varepsilon$, and $s$ is an upper bound so $a_n \le s$. Hence $|a_n - s| < \varepsilon$ for all $n \ge N$. $\blacksquare$

This is exactly where completeness earns its keep. In $\mathbb{Q}$ the theorem is false: the increasing sequence $1, 1.4, 1.41, 1.414, 1.4142, \ldots$ of decimal truncations of $\sqrt2$ is bounded above by 2 and has no rational limit.

**The method for recursive sequences.** Given $a_{n+1} = g(a_n)$:

1. Compute a few terms to guess the behaviour and the limit.
2. Prove **boundedness** by induction.
3. Prove **monotonicity** by induction, or by showing $a_{n+1} - a_n$ has a fixed sign.
4. Conclude by monotone convergence that $a_n \to L$ for some $L$.
5. **Only now** find $L$: if $g$ is continuous, taking limits in $a_{n+1} = g(a_n)$ gives $L = g(L)$ (the shifted sequence $a_{n+1}$ has the same limit). Choose the right solution using the bounds from step 2.

Step 5 must come after step 4. "Assume the limit is $L$; then $L = g(L)$" proves nothing if the limit does not exist. The sequence $a_{n+1} = 2a_n$, $a_1 = 1$, "satisfies" $L = 2L$, so $L = 0$, which is absurd: the terms are $1, 2, 4, 8, \ldots$.

**Example.** $a_1 = 1$, $a_{n+1} = \sqrt{2 + a_n}$. The terms are $1, 1.7321, 1.9319, 1.9829, 1.9957, 1.9989, \ldots$, apparently increasing to 2.

- *Bounded:* if $0 < a_n < 2$ then $a_{n+1} = \sqrt{2 + a_n} < \sqrt4 = 2$ and $a_{n+1} > 0$. Since $a_1 = 1$, induction gives $0 < a_n < 2$ for all $n$.
- *Increasing:* $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$ since $0 < a_n < 2$, and both terms are positive, so $a_{n+1} > a_n$.
- *Limit:* by monotone convergence $a_n \to L$, and $L = \sqrt{2 + L}$ gives $L^2 - L - 2 = 0$, so $L = 2$ or $L = -1$. Since every $a_n > 0$, $L \ge 0$, so $L = 2$.

**Euler's number.** Let $e_n = \left(1 + \frac1n\right)^n$. By the binomial theorem,
$$e_n = \sum_{k=0}^{n} \binom{n}{k}\frac{1}{n^k} = \sum_{k=0}^{n} \frac{1}{k!}\left(1 - \frac1n\right)\left(1 - \frac2n\right)\cdots\left(1 - \frac{k-1}{n}\right).$$
Passing from $n$ to $n + 1$, each bracket $1 - \frac{j}{n}$ grows to $1 - \frac{j}{n+1}$ and a new positive term appears, so $(e_n)$ is **increasing**. Every bracket is at most 1, so $e_n \le \sum_{k=0}^n \frac1{k!} \le 1 + 1 + \frac12 + \frac14 + \cdots < 3$, using $k! \ge 2^{k-1}$. So $(e_n)$ converges, and its limit is **defined** to be $e$. The convergence is slow: $e_{10} \approx 2.5937$, $e_{100} \approx 2.7048$, $e_{1000} \approx 2.7169$, against $e \approx 2.71828$. The error is roughly $\frac{e}{2n}$, which is why compound interest and $\left(1 - \frac1n\right)^n \to \frac1e$ (balls in bins, hashing) behave as they do.

# Subsequences, Bolzano-Weierstrass and Cauchy sequences
A **subsequence** of $(a_n)$ keeps infinitely many terms in their original order: $a_{n_1}, a_{n_2}, a_{n_3}, \ldots$ with $n_1 < n_2 < n_3 < \cdots$. For example $a_2, a_4, a_6, \ldots$ or $a_1, a_4, a_9, \ldots$.

**Fact.** If $a_n \to L$, every subsequence also tends to $L$ (since $n_k \ge k$, the subsequence is eventually as far along as you like). The contrapositive is the most efficient divergence test there is: **if two subsequences have different limits, the sequence diverges.** For $(-1)^n$ the even terms tend to 1 and the odd terms to $-1$, which settles it in one line.

**Lemma (monotone subsequences).** Every sequence has a monotone subsequence.

*Proof.* Call $m$ a **peak** if $a_m \ge a_n$ for every $n > m$ (nothing later is higher). If there are infinitely many peaks $m_1 < m_2 < \cdots$, then $a_{m_1} \ge a_{m_2} \ge \cdots$ is a decreasing subsequence. If there are finitely many, choose $n_1$ beyond the last peak. Since $n_1$ is not a peak, some $n_2 > n_1$ has $a_{n_2} > a_{n_1}$; since $n_2$ is not a peak either, some $n_3 > n_2$ has $a_{n_3} > a_{n_2}$; continuing gives an increasing subsequence. $\blacksquare$

**Theorem (Bolzano-Weierstrass).** Every bounded sequence of real numbers has a convergent subsequence.

*Proof.* By the lemma it has a monotone subsequence, which is bounded, so it converges by monotone convergence. $\blacksquare$

Bolzano-Weierstrass is the workhorse for proving that things **exist** on closed bounded intervals: it will give us the extreme value theorem and uniform continuity. It says nothing about which subsequence or what limit, which is why it is a pure existence tool.

**Cauchy sequences.** $(a_n)$ is **Cauchy** if
$$\forall \varepsilon > 0\ \ \exists N\ \ \forall m, n \ge N:\quad |a_m - a_n| < \varepsilon.$$
The terms eventually become close **to each other**, and no limit is mentioned. This is the right notion for an algorithm that cannot see the answer it is approaching.

**Theorem.** In $\mathbb{R}$, a sequence converges if and only if it is Cauchy.

*Convergent implies Cauchy.* If $a_n \to L$, choose $N$ with $|a_n - L| < \frac\varepsilon2$ for $n \ge N$. For $m, n \ge N$, $|a_m - a_n| \le |a_m - L| + |L - a_n| < \varepsilon$.

*Cauchy implies convergent.* First, a Cauchy sequence is bounded (take $\varepsilon = 1$ and argue as for convergent sequences). By Bolzano-Weierstrass it has a subsequence $a_{n_k} \to L$. Now let $\varepsilon > 0$; choose $N$ from the Cauchy condition with $\frac\varepsilon2$, and choose $k$ with $n_k \ge N$ and $|a_{n_k} - L| < \frac\varepsilon2$. For $n \ge N$, $|a_n - L| \le |a_n - a_{n_k}| + |a_{n_k} - L| < \varepsilon$. $\blacksquare$

The second half used Bolzano-Weierstrass, hence monotone convergence, hence completeness. In $\mathbb{Q}$ it fails, and this answers the question from Section 1. Newton's method for $\sqrt2$, $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$ from $x_1 = 2$, produces the rationals
$$2,\ \tfrac32,\ \tfrac{17}{12},\ \tfrac{577}{408},\ \ldots \approx 2,\ 1.5,\ 1.41667,\ 1.4142157, \ldots$$
This sequence is Cauchy (its terms get closer together very fast), every term is rational, and its limit $\sqrt2$ is not. So the opening claim is false twice over: getting closer together does not give a rational limit, and even "each gap smaller than the last" is weaker than Cauchy, as the next example shows. In fact many mathematicians **define** $\mathbb{R}$ as the completion of $\mathbb{Q}$: the set of limits of rational Cauchy sequences.

**A trap: small steps are not enough.** The partial sums $H_n = 1 + \frac12 + \cdots + \frac1n$ have $H_{n+1} - H_n = \frac1{n+1} \to 0$, and each step is smaller than the last, yet $H_n \to \infty$. Cauchy requires **all** pairs $m, n \ge N$ to be close, not just neighbours: $H_{2n} - H_n \ge n \cdot \frac{1}{2n} = \frac12$ for every $n$.

**Stopping rules and contractions.** Iterative code usually stops when $|x_{n+1} - x_n| < \text{tol}$. The trap above shows this does not, by itself, guarantee you are near the limit. It does when the iteration is a **contraction**: if $|x_{n+1} - x_n| \le c\,|x_n - x_{n-1}|$ for a fixed $c < 1$, then for $m > n$,
$$|x_m - x_n| \le |x_{n+1} - x_n|(1 + c + c^2 + \cdots) \le \frac{c}{1 - c}\,|x_n - x_{n-1}|,$$
so the sequence is Cauchy, converges to some $x^*$, and the error after stopping is at most $\frac{c}{1-c}$ times the last step. When $c$ is close to 1 that factor is large: with $c = 0.99$ it is 99, so a step of $10^{-8}$ only promises an error below about $10^{-6}$.

The iteration $x_{n+1} = \cos x_n$ on $[0, 1]$ is a contraction: by the mean value theorem $|\cos x - \cos y| \le \sin(1)\,|x - y|$ on that interval, and $\sin 1 \approx 0.84 < 1$; and $\cos$ maps $[0,1]$ into $[\cos 1, 1] \subseteq [0, 1]$. So from any start in $[0, 1]$ the iterates converge to the unique solution of $\cos x = x$, which is $x^* \approx 0.739085$. This is the **contraction mapping principle**, which reappears in the convergence of value iteration in reinforcement learning and of iterative linear solvers.

# Series made rigorous
A **series** $\sum_{k=1}^\infty a_k$ is nothing more than the sequence of **partial sums** $S_n = a_1 + \cdots + a_n$. The series converges to $S$ if $S_n \to S$. Everything from the previous sections now applies.

**The Cauchy criterion for series.** Since $S_m - S_n = a_{n+1} + \cdots + a_m$, the series converges if and only if
$$\forall \varepsilon > 0\ \exists N\ \forall m > n \ge N:\ |a_{n+1} + a_{n+2} + \cdots + a_m| < \varepsilon.$$
Late **blocks** of terms must have small sums.

**The divergence test.** If $\sum a_k$ converges then $a_k \to 0$. *Proof:* $a_n = S_n - S_{n-1} \to S - S = 0$. The converse is false, and the harmonic series is the counterexample.

**The harmonic series diverges.** Group the terms in blocks that end at powers of 2:
$$H_{2^k} = 1 + \tfrac12 + \left(\tfrac13 + \tfrac14\right) + \left(\tfrac15 + \cdots + \tfrac18\right) + \cdots + \left(\tfrac{1}{2^{k-1} + 1} + \cdots + \tfrac{1}{2^k}\right).$$
The block ending at $2^j$ has $2^{j-1}$ terms, each at least $\frac{1}{2^j}$, so it sums to at least $\frac12$. Hence $H_{2^k} \ge 1 + \frac{k}{2}$, which is unbounded, and $H_n$ is increasing, so $H_n \to \infty$. (This argument is due to Oresme, around 1350.)

**Series of non-negative terms.** If every $a_k \ge 0$ the partial sums are increasing, so by monotone convergence **the series converges if and only if its partial sums are bounded**. This is the engine behind the comparison test.

**Comparison test.** If $0 \le a_k \le b_k$ for all $k$ and $\sum b_k$ converges, then $\sum a_k$ converges. *Proof:* $\sum_{k=1}^n a_k \le \sum_{k=1}^n b_k \le \sum_{k=1}^\infty b_k$, so the partial sums of $\sum a_k$ are increasing and bounded. $\blacksquare$ The ratio and integral tests from the calculus lesson are comparisons with geometric series and with integrals respectively, so they too rest on completeness.

**Absolute convergence implies convergence.** If $\sum |a_k|$ converges, so does $\sum a_k$. *Proof* (by the Cauchy criterion): $|a_{n+1} + \cdots + a_m| \le |a_{n+1}| + \cdots + |a_m|$ by the triangle inequality, and the right side is small for large $n$ because $\sum |a_k|$ satisfies the Cauchy criterion. $\blacksquare$

**Rearrangement: where intuition fails.** For finite sums the order of terms does not matter. For infinite series it can. The alternating harmonic series $1 - \frac12 + \frac13 - \frac14 + \cdots$ converges to $\ln 2 \approx 0.6931$ (after ten terms the partial sum is $0.6456$). Rearrange it as one positive term followed by two negative ones:
$$\left(1 - \tfrac12\right) - \tfrac14 + \left(\tfrac13 - \tfrac16\right) - \tfrac18 + \left(\tfrac15 - \tfrac1{10}\right) - \tfrac1{12} + \cdots = \tfrac12 - \tfrac14 + \tfrac16 - \tfrac18 + \tfrac1{10} - \tfrac1{12} + \cdots$$
which is exactly half the original series, so it sums to $\frac12 \ln 2 \approx 0.3466$. The same numbers, added in a different order, give a different total. **Riemann's rearrangement theorem** says that a conditionally convergent series (convergent but not absolutely) can be rearranged to converge to any real number you like, or to diverge. Absolutely convergent series are safe: every rearrangement has the same sum.

**What the computer does.** Summing $\sum \frac1k$ in single-precision floating point, the running total stops changing at $k = 2^{21} = 2097152$, with value about $15.403683$: each new term is smaller than half the gap between neighbouring floats near 15.4, so it rounds away. A careless programmer would conclude the harmonic series converges. The fix in practice is to sum small terms first, use higher precision, or use compensated (Kahan) summation; the fix in understanding is the proof above. Floating-point addition is not associative, which is the finite shadow of the rearrangement phenomenon: the order of a sum changes its computed value, and parallel reductions on GPUs give slightly different answers from run to run for exactly this reason.

# Limits of functions and continuity
**Definition (limit of a function).** Let $f$ be defined near $a$ (but not necessarily at $a$). Then $\lim_{x \to a} f(x) = L$ if
$$\forall \varepsilon > 0\ \ \exists \delta > 0\ \ \forall x:\quad 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon.$$
The structure matches sequences: the sceptic names an output tolerance $\varepsilon$; you reply with an input tolerance $\delta$. The condition $0 < |x - a|$ excludes $x = a$ itself, because the limit is about what happens **near** $a$, not at it: $\frac{\sin x}{x} \to 1$ as $x \to 0$ although the function is undefined at 0.

**Definition (continuity).** $f$ is **continuous at $a$** if $f$ is defined at $a$ and
$$\forall \varepsilon > 0\ \ \exists \delta > 0\ \ \forall x:\quad |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon.$$
That is, $\lim_{x \to a} f(x) = f(a)$. Small changes to the input produce small changes to the output. $f$ is continuous on a set if it is continuous at every point of it.

**Example: $f(x) = x^2$ is continuous at 3.** *Scratch work.* $|x^2 - 9| = |x - 3|\,|x + 3|$. The factor $|x - 3|$ is what we control; the factor $|x + 3|$ must be **bounded**. If we insist $|x - 3| < 1$ then $2 < x < 4$, so $|x + 3| < 7$, and $|x^2 - 9| < 7|x - 3|$.

*Proof.* Let $\varepsilon > 0$ and put $\delta = \min\left(1, \frac{\varepsilon}{7}\right)$. If $|x - 3| < \delta$, then $|x - 3| < 1$ so $|x + 3| < 7$, and $|x - 3| < \frac\varepsilon7$, so $|x^2 - 9| = |x - 3||x + 3| < \frac{\varepsilon}{7} \cdot 7 = \varepsilon$. $\blacksquare$

The $\min(1, \cdot)$ device is standard: first restrict $x$ to a fixed neighbourhood to bound the awkward factor, then shrink further to beat $\varepsilon$. Notice that $\delta$ depended on the point 3 (through the bound 7). At the point $a = 100$ the same method needs $\delta = \min\left(1, \frac{\varepsilon}{201}\right)$: the steeper the graph, the smaller $\delta$ must be. Section 10 asks when one $\delta$ can serve every point.

::: viz numberline from=2.5 to=3.5 int=no | Continuity of x squared at 3, with tolerance e = 1 and the reply d = min(1, e/7), which is about 0.143 (rounded down to 0.14 here). A is the input condition |x - 3| < 0.14 and B is the output condition |x squared - 9| < 1. Drag x through all of A and check that B always holds, so A implies B. Then try x = 3.2, just outside A: B fails there, which shows d cannot be taken as large as 0.2.
A: abs(x - 3) < 0.14
B: abs(x^2 - 9) < 1
:::

**The sequential characterisation.** $f$ is continuous at $a$ if and only if $f(x_n) \to f(a)$ for **every** sequence $x_n \to a$.

*Proof of "only if".* Let $x_n \to a$ and $\varepsilon > 0$. Take $\delta$ from continuity, then $N$ with $|x_n - a| < \delta$ for $n \ge N$. For those $n$, $|f(x_n) - f(a)| < \varepsilon$. *Idea of "if":* if $f$ were not continuous at $a$, there would be an $\varepsilon$ for which every $\delta = \frac1n$ fails, giving points $x_n$ with $|x_n - a| < \frac1n$ but $|f(x_n) - f(a)| \ge \varepsilon$: a sequence tending to $a$ whose images do not tend to $f(a)$.

This characterisation pays twice. First, it transfers the limit laws: sums, products, quotients (with non-zero denominator) and compositions of continuous functions are continuous, so every polynomial, rational function, and combination of $\sin$, $\cos$, $\exp$ and $\ln$ is continuous where defined. Second, it gives the quickest proofs of **discontinuity**: find one sequence $x_n \to a$ with $f(x_n) \not\to f(a)$.

**Dirichlet's function** is $D(x) = 1$ if $x$ is rational and $0$ if irrational. It is continuous **nowhere**: at any $a$, there are rationals $q_n \to a$ and irrationals $r_n \to a$ (both sets are dense), and $D(q_n) = 1$, $D(r_n) = 0$ cannot both tend to $D(a)$. Analysis is full of such functions, which is why the definitions have to be precise; a modified version (Thomae's function) is continuous at every irrational and discontinuous at every rational.

**Why a programmer cares.** Many functions in code are discontinuous on purpose: `floor`, rounding, comparisons, `if` statements and thresholds. A tiny change of input can flip an output completely, which is why floating-point rounding errors can change a branch, and why gradient-based optimisation cannot train through a hard threshold (machine learning replaces step functions with continuous, differentiable surrogates such as the sigmoid for exactly this reason).

# The intermediate and extreme value theorems
These are the two big existence theorems for continuous functions on a closed interval $[a, b]$, and both depend on completeness.

**Intermediate value theorem (IVT).** If $f$ is continuous on $[a, b]$ and $f(a) < 0 < f(b)$, then $f(c) = 0$ for some $c \in (a, b)$. (Equivalently, $f$ takes every value between $f(a)$ and $f(b)$.)

*Proof by bisection.* Set $a_0 = a$, $b_0 = b$. Given $[a_n, b_n]$ with $f(a_n) < 0 \le f(b_n)$, let $m = \frac{a_n + b_n}{2}$. If $f(m) < 0$ set $[a_{n+1}, b_{n+1}] = [m, b_n]$; otherwise set $[a_{n+1}, b_{n+1}] = [a_n, m]$. Either way the invariant $f(a_{n+1}) < 0 \le f(b_{n+1})$ holds, and $b_n - a_n = \frac{b - a}{2^n}$.

The left endpoints $a_n$ increase and are bounded above by $b$, so they converge to some $c$ by monotone convergence; since $b_n = a_n + \frac{b-a}{2^n}$, also $b_n \to c$. By continuity (the sequential characterisation), $f(a_n) \to f(c)$ and $f(b_n) \to f(c)$. Limits preserve non-strict inequalities, so $f(c) \le 0$ from $f(a_n) < 0$, and $f(c) \ge 0$ from $f(b_n) \ge 0$. Hence $f(c) = 0$. $\blacksquare$

The proof **is** an algorithm. It is the bisection method, and the same invariant-and-halving argument underlies binary search. Its guarantees follow from the proof: after $n$ steps the root is pinned to an interval of width $\frac{b-a}{2^n}$, regardless of how nasty $f$ is, provided only that it is continuous.

::: viz steps | Bisection on f(x) = x cubed - x - 2 over [1, 2], where f(1) = -2 < 0 < 4 = f(2). Before each step, predict the sign of f at the midpoint and which half survives.
**Step 1.** Midpoint $1.5$: $f(1.5) = 3.375 - 1.5 - 2 = -0.125 < 0$. The sign change is in the right half, so the new interval is $[1.5, 2]$.
--- step
**Step 2.** Midpoint $1.75$: $f(1.75) \approx 1.609 > 0$. Keep the left half: $[1.5, 1.75]$.
--- step
**Step 3.** Midpoint $1.625$: $f(1.625) \approx 0.666 > 0$. New interval $[1.5, 1.625]$.
--- step
**Steps 4 and 5.** $f(1.5625) \approx 0.252 > 0$ gives $[1.5, 1.5625]$; $f(1.53125) \approx 0.059 > 0$ gives $[1.5, 1.53125]$. The width has halved five times, from $1$ to $\frac1{32} = 0.03125$.
--- step
**The guarantee.** The root is $c \approx 1.5213797$. To pin it within $10^{-6}$ we need $2^{-n} < 10^{-6}$, that is $n = 20$ steps, since $2^{-20} \approx 9.54 \times 10^{-7}$ while $2^{-19} \approx 1.9 \times 10^{-6}$. Each step gains one binary digit of the answer: slow compared with Newton's method, but it can never fail on a continuous function with a sign change.
:::

**Consequences.** Every polynomial of odd degree has a real root (it is negative for large negative $x$ and positive for large positive $x$, or the reverse). Every continuous $f : [0, 1] \to [0, 1]$ has a **fixed point**: apply the IVT to $g(x) = f(x) - x$, which has $g(0) \ge 0 \ge g(1)$. That is the one-dimensional case of Brouwer's fixed point theorem, which in higher dimensions underlies the existence of Nash equilibria in game theory.

**Extreme value theorem (EVT).** A continuous function on a closed bounded interval $[a, b]$ is bounded and attains its maximum and minimum: there are $c, d \in [a, b]$ with $f(c) \le f(x) \le f(d)$ for all $x \in [a, b]$.

*Proof.* **Bounded:** suppose not; then for each $n$ there is $x_n \in [a, b]$ with $|f(x_n)| > n$. The sequence $(x_n)$ is bounded, so by Bolzano-Weierstrass a subsequence $x_{n_k} \to p$, and $p \in [a, b]$ because limits preserve non-strict inequalities. By continuity $f(x_{n_k}) \to f(p)$, so $(f(x_{n_k}))$ is bounded, contradicting $|f(x_{n_k})| > n_k \ge k$. **Attained:** let $M = \sup\{f(x) : x \in [a,b]\}$, which exists by completeness. For each $n$ pick $y_n$ with $f(y_n) > M - \frac1n$. A subsequence $y_{n_k} \to d \in [a, b]$, and $f(d) = \lim f(y_{n_k}) = M$. The minimum is the maximum of $-f$. $\blacksquare$

**Every hypothesis matters.** On the open interval $(0, 1]$, $f(x) = \frac1x$ is continuous and unbounded. On $(0, 1)$, $f(x) = x$ is bounded but attains neither its supremum 1 nor its infimum 0. On $[0, 1]$ the discontinuous function equal to $x$ for $x < 1$ and $0$ at $x = 1$ never reaches its supremum. In each case the proof breaks at the step where a limit point $p$ or $d$ fails to be in the domain, or where continuity is invoked. In optimisation, this is why a minimiser is guaranteed to exist on a closed bounded set but may not exist on an open or unbounded one.

# Uniform continuity and uniform convergence
**Uniform continuity.** $f$ is **uniformly continuous** on a set $A$ if
$$\forall \varepsilon > 0\ \ \exists \delta > 0\ \ \forall x, y \in A:\quad |x - y| < \delta \implies |f(x) - f(y)| < \varepsilon.$$
Compare with continuity on $A$, which is $\forall a\ \forall \varepsilon\ \exists \delta\ \forall x$: there, $\delta$ may depend on the point $a$. Here $\delta$ is chosen **before** the points, so one $\delta$ must work everywhere. The swap of quantifiers is the whole difference, exactly as in the "for every $x$ there is a $y$" example of the proof lesson.

- $x^2$ is continuous on $\mathbb{R}$ but **not** uniformly continuous. For any $\delta > 0$, take $x = \frac1\delta$ and $y = \frac1\delta + \frac\delta2$: then $|x - y| < \delta$ but $y^2 - x^2 = 1 + \frac{\delta^2}{4} > 1$. So $\varepsilon = 1$ defeats every $\delta$: the graph gets steeper without bound.
- A function is **Lipschitz** with constant $K$ if $|f(x) - f(y)| \le K|x - y|$ for all $x, y$. Lipschitz functions are uniformly continuous (take $\delta = \varepsilon / K$). By the mean value theorem, any differentiable function with $|f'| \le K$ is Lipschitz; $\sin$ and $\cos$ have $K = 1$. In machine learning, Lipschitz constants of networks control robustness to small changes of input.
- **Heine's theorem.** A continuous function on a closed bounded interval is uniformly continuous. *Idea of proof:* if not, there is an $\varepsilon$ and points $x_n, y_n$ with $|x_n - y_n| < \frac1n$ but $|f(x_n) - f(y_n)| \ge \varepsilon$; Bolzano-Weierstrass gives a subsequence $x_{n_k} \to p$, so $y_{n_k} \to p$ too, and continuity at $p$ forces $f(x_{n_k}) - f(y_{n_k}) \to 0$, a contradiction. This theorem is what makes the Riemann integral of a continuous function exist.

**Sequences of functions.** Algorithms often produce not a sequence of numbers but a sequence of **functions**: Taylor polynomials, Fourier partial sums, the outputs of successive training steps. Let $f_n : A \to \mathbb{R}$.

- $f_n \to f$ **pointwise** if $f_n(x) \to f(x)$ for each $x \in A$ separately: $\forall x\ \forall \varepsilon\ \exists N$, with $N$ allowed to depend on $x$.
- $f_n \to f$ **uniformly** if $\forall \varepsilon\ \exists N\ \forall n \ge N\ \forall x \in A: |f_n(x) - f(x)| < \varepsilon$. One $N$ works for every $x$. Equivalently, $\sup_{x \in A}|f_n(x) - f(x)| \to 0$.

**The standard example.** $f_n(x) = x^n$ on $[0, 1]$. For $0 \le x < 1$, $x^n \to 0$; at $x = 1$, $x^n = 1$. So the pointwise limit is $f(x) = 0$ for $x < 1$ and $f(1) = 1$: a sequence of continuous functions converges pointwise to a **discontinuous** one. The convergence is not uniform even on $[0, 1)$: $\sup_{0 \le x < 1} x^n = 1$ for every $n$, because $x^n$ climbs to near 1 as $x$ approaches 1. On $[0, 0.9]$, however, $\sup |x^n - 0| = 0.9^n \to 0$, so the convergence is uniform there; $0.9^n < 0.01$ first happens at $n = 44$ (since $0.9^{43} \approx 0.0108$ and $0.9^{44} \approx 0.0097$).

::: viz plot x=0:1 y=-0.1:1.1 | The functions x to the power n on [0, 1], with the tolerance band of height 0.1 above zero. Slide n upwards: for any fixed x below 1 the curve eventually drops under the band (pointwise convergence to 0), but however large n is, the curve still climbs out of the band just before x = 1. That escape near x = 1 is exactly the failure of uniform convergence. Then look only at x up to 0.9: by n = 22 the whole curve there is under 0.1, since 0.9 to the power 22 is about 0.098.
y = x^n
y = 0.1
param n = 1 [1, 80]
:::

**Theorem.** If continuous functions $f_n$ converge uniformly to $f$ on $A$, then $f$ is continuous.

*Proof (the $\varepsilon/3$ argument).* Fix $a \in A$ and $\varepsilon > 0$. Choose $n$ with $|f_n(x) - f(x)| < \frac\varepsilon3$ for **all** $x \in A$ (uniformity is used here). Since $f_n$ is continuous at $a$, choose $\delta$ with $|f_n(x) - f_n(a)| < \frac\varepsilon3$ when $|x - a| < \delta$. Then for such $x$,
$$|f(x) - f(a)| \le |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)| < \varepsilon. \ \blacksquare$$
The $x^n$ example shows the theorem fails for pointwise convergence. The same theme, "you may swap two limits when one of them is uniform", governs integrating and differentiating power series term by term, which the calculus lesson used without proof.

**Where uniformity appears in computing.** A numerical library computing $\sin x$ promises an error below some bound for **every** input in a range: a uniform guarantee. The Weierstrass approximation theorem says every continuous function on $[a, b]$ is a uniform limit of polynomials, and the universal approximation theorem says the same for neural networks with one hidden layer. Both are uniform statements on a closed bounded interval, and both fail on unbounded domains.

# How analysis is assessed at university
First-year analysis examinations (Cambridge Part IA Analysis I, MIT 18.100A, Oxford's Analysis I, the German *Analysis* modules) are almost entirely proof questions. They come in five recognisable types, each with a method.

1. **Prove a specific limit from the definition.** Do scratch work backwards: simplify $|a_n - L|$, replace it with a simpler upper bound (drop positive terms from denominators, bound awkward factors by restricting $n$ or $x$), and solve for $n$ or $\delta$. Then write the proof forwards: "Let $\varepsilon > 0$. Choose $N = \ldots$. For $n \ge N$, $\ldots < \varepsilon$." State any restriction such as $\delta \le 1$ explicitly.
2. **Prove a general theorem** (limit of a product, convergent implies bounded, uniform limit of continuous functions is continuous). These are bookwork: learn the proofs and their key moves (take maxima of thresholds, add and subtract, $\varepsilon/2$ and $\varepsilon/3$). Examiners mark the logical order, so introduce every quantity before using it.
3. **Decide whether a sequence or series converges, and prove it.** For recursive sequences use the five-step monotone method. For series, run the divergence test first, then comparison or ratio, then absolute convergence. For divergence, two subsequences with different limits is usually fastest.
4. **True or false, with proof or counterexample.** "Every bounded sequence converges" (false: $(-1)^n$); "the pointwise limit of continuous functions is continuous" (false: $x^n$); "a continuous function on $(0,1)$ is bounded" (false: $\frac1x$). Keep a mental library of the standard counterexamples in this lesson.
5. **Apply a big theorem.** IVT, EVT, Bolzano-Weierstrass, monotone convergence: state the theorem, check every hypothesis explicitly ("$f$ is continuous on the closed interval $[0, 1]$ as a composition of continuous functions"), then conclude. Most lost marks come from unchecked hypotheses.

Computer science courses add a sixth type: **analyse an algorithm as a sequence**. Show that an iteration converges (monotone or contraction), bound its error after $n$ steps, or find how many steps reach a tolerance, as in the bisection trace.

# Worked examples
::: example d1 | An epsilon-N proof with an explicit threshold
Prove from the definition that $a_n = \dfrac{3n + 2}{n + 4} \to 3$, and find the smallest $N$ that works for $\varepsilon = 0.001$.
--- solution
*Scratch work.* $\left|\dfrac{3n + 2}{n + 4} - 3\right| = \left|\dfrac{3n + 2 - 3n - 12}{n + 4}\right| = \dfrac{10}{n + 4}$, which is less than $\varepsilon$ exactly when $n + 4 > \dfrac{10}{\varepsilon}$.

*Proof.* Let $\varepsilon > 0$. By the Archimedean property choose an integer $N > \dfrac{10}{\varepsilon}$. For every $n \ge N$,
$$\left|\frac{3n + 2}{n + 4} - 3\right| = \frac{10}{n + 4} < \frac{10}{N} < \varepsilon.$$
Hence $a_n \to 3$. $\blacksquare$

*Smallest $N$ for $\varepsilon = 0.001$.* We need $\frac{10}{n + 4} < 0.001$, that is $n + 4 > 10000$, that is $n > 9996$. Since $\frac{10}{n+4}$ decreases in $n$, the condition holds for all $n \ge 9997$ and fails at $n = 9996$ (where the distance is exactly $0.001$). So the smallest $N$ is $9997$.

**Comment.** The proof's choice $N > 10/\varepsilon$ is more generous than necessary (it gives $N = 10001$), and that is perfectly acceptable; only the "smallest $N$" part requires the exact calculation.
:::

::: example d2 | A recursive sequence by monotone convergence
Let $a_1 = 0$ and $a_{n+1} = \sqrt{6 + a_n}$. Prove that $(a_n)$ converges and find its limit.
--- solution
The first terms are $0, 2.4495, 2.9068, 2.9844, 2.9974, \ldots$, suggesting an increasing sequence with limit 3.

**Bounded above by 3.** $a_1 = 0 < 3$. If $0 \le a_n < 3$, then $a_{n+1} = \sqrt{6 + a_n} < \sqrt{9} = 3$ and $a_{n+1} \ge 0$. By induction $0 \le a_n < 3$ for all $n$.

**Increasing.** $a_{n+1}^2 - a_n^2 = 6 + a_n - a_n^2 = (3 - a_n)(2 + a_n)$. Since $0 \le a_n < 3$, both factors are positive, so $a_{n+1}^2 > a_n^2$, and as both are non-negative, $a_{n+1} > a_n$.

**Converges.** An increasing sequence bounded above converges (monotone convergence theorem), so $a_n \to L$ for some real $L$, and $0 \le L \le 3$ because limits preserve non-strict inequalities.

**The limit.** The sequence $(a_{n+1})$ also tends to $L$, and $t \mapsto \sqrt{6 + t}$ is continuous, so $L = \sqrt{6 + L}$. Squaring, $L^2 - L - 6 = 0$, so $(L - 3)(L + 2) = 0$. Since $L \ge 0$, $L = 3$.

**Comment.** The order is essential: existence of the limit first, then the fixed-point equation. The squaring step introduced the spurious root $-2$, and the bound $L \ge 0$ from the first part removes it.
:::

::: example d2 | An epsilon-delta proof of continuity
Prove from the definition that $f(x) = \dfrac1x$ is continuous at $a = 2$, giving $\delta$ explicitly in terms of $\varepsilon$.
--- solution
*Scratch work.* $\left|\dfrac1x - \dfrac12\right| = \dfrac{|2 - x|}{2|x|}$. The factor $\frac{1}{|x|}$ must be bounded, which needs $x$ kept away from 0. If $|x - 2| < 1$ then $1 < x < 3$, so $\frac{1}{|x|} < 1$ and $\left|\frac1x - \frac12\right| < \frac{|x - 2|}{2}$. This is below $\varepsilon$ when $|x - 2| < 2\varepsilon$.

*Proof.* Let $\varepsilon > 0$ and put $\delta = \min(1, 2\varepsilon)$. Suppose $|x - 2| < \delta$. Then $|x - 2| < 1$, so $x > 1$ and $\frac{1}{|x|} < 1$; and $|x - 2| < 2\varepsilon$. Hence
$$\left|\frac1x - \frac12\right| = \frac{|x - 2|}{2|x|} < \frac{|x-2|}{2} < \frac{2\varepsilon}{2} = \varepsilon.$$
So $f$ is continuous at 2. $\blacksquare$

**Comment.** Without the restriction $\delta \le 1$ the proof fails: $x$ could be close to 0, where $\frac1x$ is huge. Choosing $\delta \le 1$ (any fixed radius smaller than 2 would do) keeps $x$ in a region where the awkward factor is bounded.
:::

::: example d3 | Newton's method for the square root of 2 converges, and how fast
Let $x_1 = 2$ and $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$. Prove that $x_n \to \sqrt2$, and show that the error $e_n = x_n - \sqrt2$ satisfies $e_{n+1} = \dfrac{e_n^2}{2x_n}$.
--- solution
**Positive.** $x_1 > 0$, and if $x_n > 0$ then $x_{n+1} > 0$; so all terms are positive.

**Bounded below by $\sqrt2$.** By the AM-GM inequality, for $n \ge 1$, $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right) \ge \sqrt{x_n \cdot \frac{2}{x_n}} = \sqrt2$. Also $x_1 = 2 \ge \sqrt2$. So $x_n \ge \sqrt2$ for all $n$.

**Decreasing.** $x_n - x_{n+1} = \frac{x_n}{2} - \frac{1}{x_n} = \frac{x_n^2 - 2}{2x_n} \ge 0$, since $x_n \ge \sqrt 2 > 0$.

**Converges.** A decreasing sequence bounded below converges, so $x_n \to L \ge \sqrt2 > 0$. Taking limits (the map $t \mapsto \frac12(t + 2/t)$ is continuous for $t > 0$), $L = \frac12\left(L + \frac2L\right)$, so $L^2 = 2$ and $L = \sqrt2$.

**Error relation.**
$$e_{n+1} = \frac{x_n^2 + 2}{2x_n} - \sqrt2 = \frac{x_n^2 - 2\sqrt2\,x_n + 2}{2x_n} = \frac{(x_n - \sqrt2)^2}{2x_n} = \frac{e_n^2}{2x_n}.$$

**How fast.** Since $x_n \ge \sqrt2$, $e_{n+1} \le \frac{e_n^2}{2\sqrt2}$: the error is roughly squared at each step (**quadratic convergence**), so the number of correct digits roughly doubles. Numerically the errors are about $0.586, 0.0858, 0.00245, 2.12 \times 10^{-6}, 1.59 \times 10^{-12}$.

**Comment.** All iterates are rational, so the sequence is a Cauchy sequence of rationals with an irrational limit: the concrete reason $\mathbb{Q}$ is incomplete. Contrast bisection, which gains one binary digit per step whatever the function.
:::

::: example d3 | Uniform convergence by finding the supremum
Let $f_n(x) = \dfrac{x}{1 + n x^2}$ for $x \in \mathbb{R}$. Find the pointwise limit, decide whether the convergence is uniform on $\mathbb{R}$, and find the smallest $n$ for which $|f_n(x)| < 0.01$ for every real $x$.
--- solution
**Pointwise limit.** At $x = 0$, $f_n(0) = 0$. For fixed $x \ne 0$, $|f_n(x)| \le \frac{|x|}{n x^2} = \frac{1}{n|x|} \to 0$. So $f_n \to 0$ pointwise.

**The supremum.** $f_n$ is odd, so consider $x \ge 0$. $f_n'(x) = \dfrac{(1 + nx^2) - x \cdot 2nx}{(1 + nx^2)^2} = \dfrac{1 - nx^2}{(1 + nx^2)^2}$, which is positive for $0 \le x < \frac{1}{\sqrt n}$ and negative after. So the maximum on $x \ge 0$ is at $x = \frac1{\sqrt n}$:
$$\sup_{x \in \mathbb{R}} |f_n(x)| = f_n\!\left(\frac{1}{\sqrt n}\right) = \frac{1/\sqrt n}{1 + 1} = \frac{1}{2\sqrt n}.$$

**Uniform.** $\sup|f_n - 0| = \frac{1}{2\sqrt n} \to 0$, so $f_n \to 0$ uniformly on $\mathbb{R}$.

**Threshold.** We need $\frac{1}{2\sqrt n} < 0.01$, that is $\sqrt n > 50$, that is $n > 2500$. At $n = 2500$ the supremum is exactly $0.01$, attained at $x = 0.02$, so the strict inequality fails there. The smallest $n$ is $2501$.

**Comment.** The method (compute $\sup_x |f_n(x) - f(x)|$ and see whether it tends to 0) is the standard test for uniform convergence. Contrast $x^n$ on $[0,1)$, where the supremum is 1 for every $n$.
:::

::: stretch | Averages of a convergent sequence (Cesàro means)
Let $a_n \to L$ and define the running averages $\sigma_n = \dfrac{a_1 + a_2 + \cdots + a_n}{n}$.

(a) Prove that $\sigma_n \to L$.

(b) Show that the converse fails: give a divergent sequence whose running averages converge.

(c) A training loop reports the running average of a loss $a_n$. Explain, using (a) and (b), what can and cannot be concluded from the running average settling down.
--- solution
**(a)** Write $\sigma_n - L = \frac{1}{n}\sum_{k=1}^n (a_k - L)$. Let $\varepsilon > 0$. Choose $N$ with $|a_k - L| < \frac\varepsilon2$ for $k > N$. Let $C = \sum_{k=1}^{N}|a_k - L|$, a fixed number. For $n > N$,
$$|\sigma_n - L| \le \frac{C}{n} + \frac1n\sum_{k=N+1}^{n}|a_k - L| < \frac{C}{n} + \frac{n - N}{n}\cdot\frac\varepsilon2 < \frac{C}{n} + \frac\varepsilon2.$$
Choose $M > N$ with $M > \frac{2C}{\varepsilon}$; then for $n \ge M$, $\frac{C}{n} < \frac\varepsilon2$ and $|\sigma_n - L| < \varepsilon$. $\blacksquare$ The idea: split the sum into a fixed early part, whose influence is diluted by $\frac1n$, and a late part, whose terms are all close to $L$.

**(b)** $a_n = (-1)^n$ diverges, but $a_1 + \cdots + a_n$ is $-1$ or $0$, so $|\sigma_n| \le \frac1n \to 0$.

**(c)** If the losses converge, the running average converges to the same value, by (a). But a settled running average does not show the losses converge: by (b) they might oscillate forever around the average. A running average also lags: a single large early value $a_1$ contributes $\frac{a_1}{n}$, which takes a long time to fade. This is why practitioners also look at recent windows or exponentially weighted averages, which forget the past.
:::

# Common mistakes
- **Letting $N$ depend on $n$.** "Choose $N = n + 1$" is meaningless: $N$ is chosen once, from $\varepsilon$, before any $n$ is considered.
- **Writing the scratch work as the proof.** Starting from "$|a_n - L| < \varepsilon$" and deducing a condition on $n$ assumes what you want to prove. Present the forward direction: choose $N$, then show the inequality.
- **Forgetting to bound the awkward factor.** In $|x^2 - 9| = |x - 3||x + 3|$ you cannot take $\delta = \varepsilon / |x + 3|$, because $\delta$ may not depend on $x$. Restrict $\delta \le 1$ first.
- **Finding the limit before proving it exists.** The equation $L = g(L)$ is only valid once convergence is established; $a_{n+1} = 2a_n$ "has limit 0" by the faulty method.
- **Using the limit laws on divergent sequences.** "$\lim (n - n) = \lim n - \lim n$" is not allowed; neither limit exists.
- **Thinking strict inequalities survive limits.** From $a_n < b_n$ you may only conclude $\lim a_n \le \lim b_n$.
- **Confusing "terms tend to 0" with "series converges".** The divergence test is one-directional; the harmonic series is the counterexample.
- **Rearranging conditionally convergent series.** It can change the sum. Only absolutely convergent series may be reordered freely.
- **Confusing continuity with uniform continuity, or pointwise with uniform convergence.** Each pair differs only in the order of quantifiers, and the standard counterexamples ($x^2$ on $\mathbb{R}$, $x^n$ on $[0,1]$) should come to mind instantly.
- **Applying the IVT or EVT without checking hypotheses.** Closed, bounded and continuous are all needed; the counterexamples on $(0, 1)$ show what goes wrong.

# Exam technique
- **Write the definition first.** Many marks for "prove that $a_n \to L$" come from writing the correct quantified statement and then following its structure: "Let $\varepsilon > 0$" is always the first line.
- **Do scratch work separately**, then present a clean forward proof. Examiners do not mind a generous $N$ or a small $\delta$; they do mind circular logic.
- **Use the standard moves by name**: maximum of thresholds, add and subtract, triangle inequality, $\varepsilon/2$ and $\varepsilon/3$, restrict $\delta \le 1$. Recognising which move a proof needs is most of the work.
- **For divergence**, negate the definition carefully, or exhibit two subsequences with different limits, or show the sequence is unbounded.
- **Name theorems and check hypotheses** in one sentence each before applying them.
- **Keep a counterexample library** for true-or-false questions: $(-1)^n$, $\frac1n$ (strict inequality lost), the harmonic series, the rearranged alternating harmonic series, $\frac1x$ on $(0,1]$, $x$ on $(0,1)$, Dirichlet's function, $x^2$ on $\mathbb{R}$, $x^n$ on $[0,1]$.
- **Check numerically when you can.** Computing a few terms of a sequence, or the supremum of $|f_n|$ at a few $n$, catches wrong guesses before you try to prove them. Never present the computation as the proof.

# Board notes
- **MIT 18.100A (Real Analysis)** builds $\mathbb{R}$ from the least upper bound property, then covers sequences, limsup and liminf, Bolzano-Weierstrass, Cauchy sequences and series (Lectures 3 to 12), limits of functions and continuity, the IVT and EVT, uniform continuity (Lectures 13 to 17), and pointwise and uniform convergence (Lectures 23 to 25). Its readings are from Lebl's *Basic Analysis I*.
- **Cambridge**: Part IA Analysis I in the Mathematical Tripos covers this lesson almost exactly (limits and convergence, completeness, series, continuity, the IVT and EVT), with example sheets of proof questions. Computer Science students take Natural Sciences Part IA Mathematics instead, which uses these ideas less formally, but the Computer Science Tripos expects proof fluency in Discrete Mathematics and later in Computation Theory and the semantics courses.
- **Stanford**: Math 61CM and 115 cover rigorous analysis; CS majors meet the ideas through CS103 proofs and the convergence arguments of CS229 and EE364.
- **German programmes**: *Analysis für Informatiker* (for example at TUM and KIT) covers completeness, $\varepsilon$-$N$, series, continuity and uniform convergence in the first semester, often with more emphasis on proof than British computer science degrees.
- **China and Japan**: Tsinghua's calculus for computer science and the University of Tokyo's first-year *Kaiseki* (analysis) courses use $\varepsilon$-$\delta$ throughout and examine bookwork proofs such as Bolzano-Weierstrass and the Cauchy criterion.
- **A level and TMUA**: limits are informal. Further Mathematics touches on convergence of series only through methods of differences and Maclaurin series; nothing in this lesson is on those specifications, though STEP questions sometimes use monotone bounded sequences.

# Connections
- *Single-variable calculus and series*: this lesson proves the facts that lesson used, including the convergence tests and the existence of limits behind the derivative; the mean value theorem there gives Lipschitz bounds here.
- *Proof methods and well-ordering*: quantifier order and negation are the language of every definition here; completeness plays the role for $\mathbb{R}$ that well-ordering plays for $\mathbb{N}$.
- *Probability theory: random variables and distributions*: the law of large numbers and central limit theorem are convergence theorems, and continuous distributions rest on integrals of continuous functions.
- *Numerical methods and floating point*: bisection, Newton's method, contraction stopping rules, rounding and non-associative summation.
- *Multivariable calculus*: continuity and limits in $\mathbb{R}^n$ use the same definitions with $|x - a|$ replaced by a norm; the EVT on closed bounded sets underlies constrained optimisation.
- Machine learning: convergence of gradient descent, Lipschitz constants, and uniform approximation theorems for neural networks.

# Summary
- **Completeness**: every non-empty set bounded above has a supremum. It fails in $\mathbb{Q}$ and is the source of every existence theorem here; it gives the Archimedean property.
- **Convergence**: $\forall \varepsilon > 0\ \exists N\ \forall n \ge N: |a_n - L| < \varepsilon$. Limits are unique; convergent sequences are bounded; divergence is the negation.
- **Tools**: limit laws (only for convergent ingredients), non-strict inequalities preserved, squeeze theorem; $n^{1/n} \to 1$.
- **Monotone convergence**: bounded monotone sequences converge. Method for recursions: bound, monotone, exists, then solve $L = g(L)$.
- **Bolzano-Weierstrass**: bounded sequences have convergent subsequences. **Cauchy** sequences are exactly the convergent ones in $\mathbb{R}$; contractions are Cauchy, with error at most $\frac{c}{1-c}$ times the last step.
- **Series**: terms $\to 0$ is necessary only; non-negative series converge iff partial sums are bounded; absolute convergence implies convergence; conditionally convergent series can be rearranged to any sum.
- **Continuity**: $\forall \varepsilon\ \exists \delta$; equivalently $x_n \to a \Rightarrow f(x_n) \to f(a)$. Restrict $\delta \le 1$ to bound awkward factors.
- **IVT** (proof is bisection: width $\frac{b-a}{2^n}$) and **EVT** (via Bolzano-Weierstrass) on closed bounded intervals.
- **Uniform** versions put $\delta$ or $N$ before the point: $x^2$ on $\mathbb{R}$ is not uniformly continuous; $x^n$ on $[0,1]$ converges pointwise but not uniformly; uniform limits of continuous functions are continuous.

# Sources
- MIT OpenCourseWare 18.100A *Real Analysis* (Fall 2020, Casey Rodriguez), lecture notes and readings: Lectures 3 to 6 (the least upper bound property, the Archimedean property), 7 to 12 (convergent sequences, the squeeze theorem, limsup, liminf and Bolzano-Weierstrass, completeness, series and their tests), 13 to 17 (limits of functions, continuity, Dirichlet's function, the min/max theorem, the intermediate value theorem, uniform continuity) and 23 to 25 (pointwise and uniform convergence).
- J. Lebl, *Basic Analysis I: Introduction to Real Analysis* (free online textbook, jirka.org/ra), Sections 1.1 to 1.3 (completeness and the Archimedean property), 2.1 to 2.6 (sequences, limits, Bolzano-Weierstrass, Cauchy sequences, series), 3.1 to 3.4 (limits of functions, continuity, the extreme and intermediate value theorems, uniform continuity) and 6.1 (pointwise and uniform convergence).
- University of Cambridge, Department of Pure Mathematics and Mathematical Statistics, Part IA Analysis I example sheets (dpmms.cam.ac.uk), for the style of proof question.
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J, 2017 edition, free PDF), Chapter 14 (sums and asymptotics), for the asymptotic uses of limits.
- Grant Sanderson (3Blue1Brown), *Essence of Calculus*, the chapter on limits and the epsilon-delta definition, for the visual intuition.
- Every number in this lesson (the thresholds 100, 20, 9997, 2501 and 44, the terms of the recursive sequences, $(1 + 1/n)^n$ and $n^{1/n}$, the Newton iterates and their errors, the bisection trace and root, the step count 20, the fixed point of cosine, the rearranged alternating harmonic sum, the single-precision harmonic stall at $k = 2^{21}$ with sum $15.403683$, and every question answer) was checked by running Python, with NumPy for single-precision arithmetic and SymPy for exact algebra.

# Retrieval
Q: State the completeness axiom.
A: Every non-empty subset of $\mathbb{R}$ that is bounded above has a least upper bound (supremum) in $\mathbb{R}$.

Q: The $\varepsilon$-$N$ definition of $a_n \to L$.
A: $\forall \varepsilon > 0\ \exists N\ \forall n \ge N: |a_n - L| < \varepsilon$. $N$ may depend on $\varepsilon$, never on $n$.

Q: The negation: what does "$a_n$ does not tend to $L$" mean?
A: $\exists \varepsilon > 0\ \forall N\ \exists n \ge N: |a_n - L| \ge \varepsilon$.

Q: Monotone convergence theorem.
A: An increasing sequence bounded above converges to its supremum; a decreasing sequence bounded below converges to its infimum.

Q: Bolzano-Weierstrass theorem.
A: Every bounded real sequence has a convergent subsequence (via the monotone subsequence lemma and monotone convergence).

Q: Cauchy sequence, and the key theorem about it.
A: $\forall \varepsilon\ \exists N\ \forall m, n \ge N: |a_m - a_n| < \varepsilon$. In $\mathbb{R}$, Cauchy is equivalent to convergent; in $\mathbb{Q}$ it is not.

Q: Error bound when stopping a contraction with constant $c < 1$.
A: Distance to the limit is at most $\frac{c}{1-c}$ times the last step $|x_n - x_{n-1}|$.

Q: Why does the harmonic series diverge?
A: Grouping into blocks ending at powers of 2, each block sums to at least $\frac12$, so $H_{2^k} \ge 1 + \frac{k}{2}$.

Q: Riemann's rearrangement theorem.
A: A conditionally convergent series can be rearranged to converge to any real number, or to diverge. Absolutely convergent series keep their sum under any rearrangement.

Q: The $\varepsilon$-$\delta$ definition of continuity at $a$.
A: $\forall \varepsilon > 0\ \exists \delta > 0\ \forall x: |x - a| < \delta \Rightarrow |f(x) - f(a)| < \varepsilon$.

Q: The standard $\delta$ for $x^2$ at 3.
A: $\delta = \min(1, \varepsilon/7)$: restricting to $|x - 3| < 1$ bounds $|x + 3| < 7$.

Q: Hypotheses of the extreme value theorem, and a counterexample for each.
A: Continuous on a closed bounded interval. $\frac1x$ on $(0,1]$ (not closed), $x$ on $(0,1)$ (sup not attained), a function with a jump on $[0,1]$ (not continuous).

Q: Pointwise versus uniform convergence, with the standard example.
A: Uniform needs one $N$ for all $x$, i.e. $\sup_x|f_n - f| \to 0$. $x^n$ on $[0,1]$ converges pointwise to a discontinuous limit, not uniformly.

# Questions
::: q mcq d1 id=rae-01 sec=1
Summing $1 + \frac12 + \frac13 + \cdots$ in single-precision floating point, the running total stops changing at about $15.4$. What is the correct conclusion?
- [ ] The harmonic series converges to about $15.4$.
- [ ] The harmonic series converges, but to a value larger than $15.4$.
- [x] The series diverges; the computed total stalls because each new term is too small to change a float near $15.4$.
- [ ] The computer has overflowed, because the partial sums exceed the largest single-precision number.
--- explanation
Oresme's grouping proves $H_{2^k} \ge 1 + \frac k2$, so the true partial sums are unbounded. The stall happens at $k = 2^{21}$ because $\frac1k$ is less than half the spacing of floats near $15.4$ and rounds away. It is not overflow (the largest float is about $3.4 \times 10^{38}$), and no value, $15.4$ or larger, is a true limit.
:::

::: q mcq d1 id=rae-02 sec=2 kind=detail
Let $S = \{1 - \frac1n : n = 1, 2, 3, \ldots\}$. Which statement is correct?
- [ ] $\sup S = 1$ and $1$ is the maximum of $S$.
- [x] $\sup S = 1$, but $S$ has no maximum.
- [ ] $\sup S$ does not exist because $S$ is infinite.
- [ ] $\sup S = \frac{n-1}{n}$ for the largest $n$.
--- explanation
Every element is below 1, and by the Archimedean property every number less than 1 is exceeded by some $1 - \frac1n$, so 1 is the least upper bound. But $1 \notin S$, so there is no maximum. Infinite sets bounded above always have a supremum (completeness), and there is no largest $n$.
:::

::: q mcq d2 id=rae-03 sec=2
Which property does $\mathbb{R}$ have that $\mathbb{Q}$ lacks?
- [ ] Being an ordered field.
- [ ] The Archimedean property.
- [ ] Density: between any two elements there is another.
- [x] Every non-empty subset that is bounded above has a supremum in the set.
--- explanation
The set $\{q \in \mathbb{Q} : q > 0, q^2 < 2\}$ has no rational supremum, so $\mathbb{Q}$ is not complete. $\mathbb{Q}$ is an ordered field, is Archimedean (every rational is below some integer) and is dense (the average of two rationals lies between them).
:::

::: q numeric d2 id=rae-04 sec=3 answer=10 tol=0
For $a_n = \dfrac{n}{n^2 + 1}$, which tends to 0, find the smallest $N$ such that $|a_n| < 0.1$ for every $n \ge N$.
--- explanation
$\frac{n}{n^2+1} < 0.1 \iff n^2 - 10n + 1 > 0 \iff n > 5 + \sqrt{24} \approx 9.899$ (for positive $n$). At $n = 9$, $\frac{9}{82} \approx 0.110$; at $n = 10$, $\frac{10}{101} \approx 0.099$, and the sequence decreases from there. So $N = 10$. (The generous bound $\frac{n}{n^2+1} < \frac1n$ gives $N = 11$, which also works but is not the smallest.)
:::

::: q mcq d2 id=rae-05 sec=3
Which is the correct statement that $(a_n)$ does **not** converge to $L$?
- [ ] $\forall \varepsilon > 0\ \exists N\ \forall n \ge N: |a_n - L| \ge \varepsilon$.
- [x] $\exists \varepsilon > 0\ \forall N\ \exists n \ge N: |a_n - L| \ge \varepsilon$.
- [ ] $\exists \varepsilon > 0\ \exists N\ \forall n \ge N: |a_n - L| \ge \varepsilon$.
- [ ] $\forall \varepsilon > 0\ \forall N\ \exists n \ge N: |a_n - L| < \varepsilon$.
--- explanation
Negating flips each quantifier and negates the inequality. The first option says the sequence eventually stays far from $L$ for every tolerance, which is far stronger (and false for $\varepsilon$ large). The third says it eventually stays outside one band, also stronger than needed: $(-1)^n$ with $L = 1$ keeps returning to 1, yet does not converge to 1. The fourth says the sequence keeps coming close to $L$, which is about cluster points and is compatible with convergence.
:::

::: q mcq d2 id=rae-06 sec=4
Which statement is true for all real sequences?
- [ ] If $a_n + b_n$ converges, then $a_n$ and $b_n$ both converge.
- [ ] If $a_n b_n \to 0$, then $a_n \to 0$ or $b_n \to 0$.
- [x] If $(a_n)$ is bounded and $b_n \to 0$, then $a_n b_n \to 0$.
- [ ] If $a_n \to L$ and $b_n$ diverges, then $a_n b_n$ diverges.
--- explanation
If $|a_n| \le K$ then $-K|b_n| \le a_n b_n \le K|b_n|$, and the squeeze theorem gives $a_n b_n \to 0$. Counterexamples to the others: $a_n = n$, $b_n = -n$; $a_n = 1, 0, 1, 0, \ldots$ and $b_n = 0, 1, 0, 1, \ldots$ (product always 0, neither tends to 0); $a_n = 0$ and $b_n = n$.
:::

::: q mcq d2 id=rae-07 sec=4 kind=detail
Suppose $a_n < b_n$ for every $n$, $a_n \to L$ and $b_n \to M$. What can be concluded?
- [ ] $L < M$.
- [x] $L \le M$, and equality is possible.
- [ ] Nothing, because inequalities are not preserved by limits.
- [ ] $L \le M$ only if both sequences are monotone.
--- explanation
Limits preserve non-strict inequalities (if $L > M$, a band of half-width $\frac{L-M}{2}$ gives a contradiction for large $n$). Strict inequality can be lost: $0 < \frac1n$ but both limits are 0. No monotonicity is needed.
:::

::: q numeric d2 id=rae-08 sec=5 answer=4 tol=0
Let $a_1 = 0$ and $a_{n+1} = \sqrt{12 + a_n}$. The sequence is increasing and bounded above by 4. What is its limit?
--- explanation
By monotone convergence the limit $L$ exists and $0 \le L \le 4$. Continuity gives $L = \sqrt{12 + L}$, so $L^2 - L - 12 = 0$, $(L - 4)(L + 3) = 0$, and $L \ge 0$ forces $L = 4$.
:::

::: q mcq d2 id=rae-09 sec=5
A student argues: "Let $a_1 = 1$ and $a_{n+1} = 2a_n$. Let the limit be $L$. Then $L = 2L$, so $L = 0$." What is wrong?
- [ ] The algebra: $L = 2L$ gives $L = 2$.
- [x] The equation $L = g(L)$ is only valid after proving the limit exists, and here it does not: $a_n = 2^{n-1} \to \infty$.
- [ ] Nothing: the limit is 0, but convergence is very slow.
- [ ] The map $t \mapsto 2t$ is not continuous.
--- explanation
The fixed-point step assumes convergence. The sequence $1, 2, 4, 8, \ldots$ is unbounded, so no limit exists. The algebra is fine ($L = 2L \Rightarrow L = 0$), and $2t$ is continuous; the missing step is the existence proof (bounded and monotone) that the method requires first.
:::

::: q mcq d2 id=rae-10 sec=6
Which sequence is guaranteed by the Bolzano-Weierstrass theorem to have a convergent subsequence?
- [ ] $a_n = n \sin n$
- [x] $a_n = (-1)^n + \frac{1}{n}$
- [ ] $a_n = n$ if $n$ is even, $0$ if $n$ is odd
- [ ] $a_n = \ln n$
--- explanation
Bolzano-Weierstrass applies to bounded sequences, and $|(-1)^n + \frac1n| \le 2$; indeed the even terms tend to 1 and the odd ones to $-1$. The other sequences are unbounded, so the theorem says nothing (the third does have a convergent subsequence, the odd terms, but not because of the theorem; $\ln n$ has none).
:::

::: q numeric d2 id=rae-11 sec=6 kind=detail answer=0.000009 tol=0.0000001
An iteration is a contraction with constant $c = 0.9$, so $|x_{n+1} - x_n| \le 0.9\,|x_n - x_{n-1}|$. It is stopped when the last step $|x_n - x_{n-1}|$ is $10^{-6}$. What is the guaranteed bound on the distance from $x_n$ to the limit?
--- explanation
The distance to the limit is at most $\frac{c}{1 - c}|x_n - x_{n-1}| = \frac{0.9}{0.1} \times 10^{-6} = 9 \times 10^{-6}$. A small last step promises nine times as much error when $c = 0.9$, which is why stopping rules for slowly contracting iterations must be stricter than the accuracy wanted.
:::

::: q mcq d2 id=rae-12 sec=6
The partial sums $H_n$ of the harmonic series satisfy $H_{n+1} - H_n \to 0$. Why is $(H_n)$ nevertheless not Cauchy?
- [ ] Because $H_n$ is irrational for $n \ge 2$.
- [ ] Because the differences $H_{n+1} - H_n$ are not decreasing.
- [x] Because $H_{2n} - H_n \ge \frac12$ for every $n$, so terms far apart never become close.
- [ ] Because a sequence is Cauchy only if it is decreasing.
--- explanation
$H_{2n} - H_n$ is a sum of $n$ terms each at least $\frac{1}{2n}$. Cauchy needs **all** pairs $m, n \ge N$ to be close, not just neighbours. The differences $\frac{1}{n+1}$ are decreasing, rationality is irrelevant in $\mathbb{R}$ (in fact $H_n$ is rational), and Cauchy sequences need not be monotone.
:::

::: q mcq d2 id=rae-13 sec=7
Which series converges conditionally (that is, converges but not absolutely)?
- [ ] $\sum \frac{(-1)^n}{n^2}$
- [x] $\sum \frac{(-1)^{n+1}}{n}$
- [ ] $\sum \frac{(-1)^n n}{n + 1}$
- [ ] $\sum \frac{1}{2^n}$
--- explanation
The alternating harmonic series converges (to $\ln 2$) by the alternating series test, but $\sum \frac1n$ diverges. $\sum \frac{(-1)^n}{n^2}$ converges absolutely; $\sum \frac{(-1)^n n}{n+1}$ diverges because its terms do not tend to 0; the geometric series converges absolutely.
:::

::: q numeric d2 id=rae-14 sec=7 kind=detail answer=0.3466 tol=0.0005
The alternating harmonic series is rearranged as one positive term followed by two negative terms: $1 - \frac12 - \frac14 + \frac13 - \frac16 - \frac18 + \cdots$. To four decimal places, what does the rearranged series sum to?
--- explanation
Grouping $\left(\frac{1}{2k-1} - \frac{1}{4k-2}\right) - \frac{1}{4k} = \frac{1}{4k-2} - \frac{1}{4k}$ shows the rearrangement is half the original series, so it sums to $\frac12 \ln 2 \approx 0.3466$, not $\ln 2 \approx 0.6931$. This is Riemann's rearrangement phenomenon for a conditionally convergent series.
:::

::: q numeric d1 id=rae-15 sec=7 answer=6 tol=0
Oresme's grouping argument gives $H_{2^k} \ge 1 + \frac{k}{2}$. What lower bound does it give for $H_{1024}$?
--- explanation
$1024 = 2^{10}$, so $H_{1024} \ge 1 + \frac{10}{2} = 6$. (The true value is about $7.509$; the bound is weak but enough to show divergence.)
:::

::: q numeric d2 id=rae-16 sec=8 answer=0.01 tol=0.00001
To prove $f(x) = x^2$ is continuous at $a = 5$, restrict $|x - 5| < 1$, so $|x + 5| < 11$, and take $\delta = \min(1, \varepsilon/11)$. What is $\delta$ when $\varepsilon = 0.11$?
--- explanation
$\min(1, 0.11/11) = \min(1, 0.01) = 0.01$. Then $|x^2 - 25| = |x - 5||x + 5| < 0.01 \times 11 = 0.11$. The steeper graph at 5 than at 3 is why the divisor is 11 rather than 7.
:::

::: q mcq d2 id=rae-17 sec=8
At which points is Dirichlet's function ($1$ on rationals, $0$ on irrationals) continuous?
- [ ] At every irrational point.
- [ ] At every rational point.
- [ ] At $0$ only.
- [x] At no point.
--- explanation
At any $a$, sequences of rationals and of irrationals both tend to $a$, giving image sequences constantly 1 and constantly 0, which cannot both tend to $D(a)$. By the sequential characterisation $D$ is discontinuous everywhere. (Continuity at every irrational is a property of Thomae's function, a different example.)
:::

::: q mcq d2 id=rae-18 sec=8 kind=detail
Why does the definition of $\lim_{x \to a} f(x) = L$ require $0 < |x - a| < \delta$ rather than just $|x - a| < \delta$?
- [ ] To make $\delta$ positive.
- [x] Because the limit describes behaviour near $a$, and $f$ need not be defined at $a$ (or may have a different value there).
- [ ] Because otherwise no function would have a limit.
- [ ] To ensure that $L = f(a)$.
--- explanation
Excluding $x = a$ lets limits such as $\frac{\sin x}{x} \to 1$ at 0 make sense where $f$ is undefined, and lets a function with a removable hole have a limit different from its value. It is continuity that adds the requirement $L = f(a)$; $\delta > 0$ is stated separately.
:::

::: q numeric d1 id=rae-19 sec=9 answer=14 tol=0
Bisection starts on $[0, 1]$. What is the smallest number of steps after which the interval containing the root has width less than $10^{-4}$?
--- explanation
After $n$ steps the width is $2^{-n}$. $2^{-13} \approx 1.22 \times 10^{-4}$ is too wide and $2^{-14} \approx 6.10 \times 10^{-5}$ is below $10^{-4}$, so 14 steps.
:::

::: q mcq d2 id=rae-20 sec=9 kind=detail
Which function shows that the extreme value theorem needs a **closed** interval, even for a bounded continuous function?
- [ ] $f(x) = \frac1x$ on $(0, 1]$
- [x] $f(x) = x$ on $(0, 1)$
- [ ] $f(x) = x^2$ on $[-1, 1]$
- [ ] $f(x) = \sin x$ on $\mathbb{R}$
--- explanation
$x$ on $(0, 1)$ is bounded and continuous but never reaches its supremum 1 or infimum 0. $\frac1x$ on $(0,1]$ shows the interval must be closed for boundedness, but it is not bounded, so it does not fit "even for a bounded function". $x^2$ on $[-1, 1]$ satisfies the theorem, and $\sin x$ on $\mathbb{R}$ attains its maximum 1 despite the unbounded domain.
:::

::: q mcq d2 id=rae-21 sec=10
Which function is **not** uniformly continuous on the given set?
- [ ] $\sin x$ on $\mathbb{R}$
- [ ] $\sqrt{x}$ on $[0, \infty)$
- [x] $x^2$ on $\mathbb{R}$
- [ ] $x^2$ on $[0, 10]$
--- explanation
For $x^2$ on $\mathbb{R}$, taking $x = \frac1\delta$ and $y = x + \frac\delta2$ gives $|y^2 - x^2| > 1$ for every $\delta$. $\sin$ is Lipschitz with constant 1; $\sqrt{x}$ satisfies $|\sqrt x - \sqrt y| \le \sqrt{|x - y|}$, so $\delta = \varepsilon^2$ works everywhere (it is uniformly continuous without being Lipschitz); $x^2$ on the closed bounded interval $[0, 10]$ is uniformly continuous by Heine's theorem (indeed Lipschitz with constant 20).
:::

::: q numeric d2 id=rae-22 sec=10 kind=detail answer=21 tol=0
On $[0, 0.8]$, $x^n \to 0$ uniformly, with $\sup_{0 \le x \le 0.8} x^n = 0.8^n$. What is the smallest $n$ with $0.8^n < 0.01$?
--- explanation
$0.8^{20} \approx 0.0115$ and $0.8^{21} \approx 0.0092$, so $n = 21$. On $[0, 0.9]$ the same calculation gives 44; on $[0, 1)$ no $n$ works, because the supremum is always 1.
:::

::: q mcq d2 id=rae-23 sec=11
An examination asks: "True or false: if each $f_n$ is continuous on $[0, 1]$ and $f_n \to f$ pointwise, then $f$ is continuous." What is the best answer?
- [ ] True, by the $\varepsilon/3$ argument.
- [ ] True, by the extreme value theorem.
- [x] False, with counterexample $f_n(x) = x^n$, whose pointwise limit is $0$ on $[0,1)$ and $1$ at $x = 1$.
- [ ] False, with counterexample $f_n(x) = \frac{x}{1 + nx^2}$.
--- explanation
The $\varepsilon/3$ argument needs **uniform** convergence. $x^n$ gives a discontinuous pointwise limit, which settles the question. $\frac{x}{1 + nx^2}$ converges uniformly to the continuous function 0, so it is not a counterexample. The extreme value theorem is irrelevant.
:::

::: q written d2 id=rae-24 sec=3 marks=5
Prove from the definition that $\dfrac{n^2 - 1}{2n^2 + 3} \to \dfrac12$.
--- markscheme
- M1: computes $\left|\frac{n^2 - 1}{2n^2 + 3} - \frac12\right| = \frac{5}{2(2n^2 + 3)}$.
- M1: bounds this by a simpler expression, e.g. $\frac{5}{4n^2}$ or $\frac{5}{4n}$ or $\frac{2}{n}$.
- B1: starts the proof with "Let $\varepsilon > 0$" and chooses $N$ depending only on $\varepsilon$ (e.g. $N > \frac{5}{4\varepsilon}$).
- A1: shows $|a_n - \frac12| < \varepsilon$ for all $n \ge N$ with a correct chain of inequalities.
- A1: clear conclusion, logic written forwards (not deducing from the desired inequality).
--- model
For $n \ge 1$,
$$\left|\frac{n^2 - 1}{2n^2 + 3} - \frac12\right| = \left|\frac{2n^2 - 2 - 2n^2 - 3}{2(2n^2 + 3)}\right| = \frac{5}{2(2n^2 + 3)} < \frac{5}{4n^2} \le \frac{5}{4n}.$$
Let $\varepsilon > 0$. By the Archimedean property choose an integer $N > \frac{5}{4\varepsilon}$. Then for all $n \ge N$,
$$\left|\frac{n^2 - 1}{2n^2 + 3} - \frac12\right| < \frac{5}{4n} \le \frac{5}{4N} < \varepsilon.$$
Hence $\frac{n^2 - 1}{2n^2 + 3} \to \frac12$. $\blacksquare$
--- explanation
The bound $\frac{5}{4n}$ is cruder than necessary but makes $N$ easy to choose; any correct simpler bound earns the marks. The essential points are the exact simplification and an $N$ chosen from $\varepsilon$ alone.
:::

::: q written d3 id=rae-25 sec=6 marks=5
(a) Prove that every convergent sequence of real numbers is Cauchy. (b) Give, with justification, a Cauchy sequence of rational numbers that has no limit in $\mathbb{Q}$, and say which property of $\mathbb{R}$ makes the converse of (a) true there.
--- markscheme
- B1: states the Cauchy condition correctly.
- M1: uses $|a_n - L| < \frac\varepsilon2$ for $n \ge N$ and the triangle inequality $|a_m - a_n| \le |a_m - L| + |L - a_n|$.
- A1: concludes $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$.
- B1: valid example, e.g. Newton iterates for $\sqrt2$ or decimal truncations $1, 1.4, 1.41, \ldots$, with reason they are Cauchy (convergent in $\mathbb{R}$, so Cauchy by (a)) and rational with limit $\sqrt2 \notin \mathbb{Q}$.
- B1: names completeness (least upper bound property), via Bolzano-Weierstrass, as what makes Cauchy sequences converge in $\mathbb{R}$.
--- model
(a) Let $a_n \to L$ and let $\varepsilon > 0$. Choose $N$ with $|a_n - L| < \frac\varepsilon2$ for all $n \ge N$. Then for all $m, n \ge N$,
$$|a_m - a_n| \le |a_m - L| + |L - a_n| < \tfrac\varepsilon2 + \tfrac\varepsilon2 = \varepsilon,$$
so $(a_n)$ is Cauchy. $\blacksquare$

(b) Let $a_n$ be the decimal expansion of $\sqrt2$ truncated to $n$ places: $1, 1.4, 1.41, 1.414, \ldots$. Each $a_n$ is rational. In $\mathbb{R}$, $|a_n - \sqrt2| < 10^{-n}$, so $a_n \to \sqrt2$ and by (a) the sequence is Cauchy (the Cauchy condition mentions only the terms, so it holds in $\mathbb{Q}$ too). If it had a rational limit $q$, then by uniqueness of limits in $\mathbb{R}$, $q = \sqrt2$, which is irrational: a contradiction. The converse of (a) holds in $\mathbb{R}$ because of **completeness**: a Cauchy sequence is bounded, Bolzano-Weierstrass (which rests on monotone convergence and hence on the least upper bound property) gives a convergent subsequence, and the Cauchy condition forces the whole sequence to the same limit.
--- explanation
Part (b) is the precise sense in which $\mathbb{Q}$ has holes. The observation that the Cauchy property is intrinsic (it never mentions a limit) is what makes it usable inside $\mathbb{Q}$.
:::

::: q written d3 id=rae-26 sec=9 marks=6
Prove that the equation $\cos x = x$ has exactly one solution in $[0, 1]$. How many steps of bisection, starting from $[0, 1]$, guarantee an interval of width at most $10^{-3}$ containing it?
--- markscheme
- B1: defines $g(x) = \cos x - x$ and states it is continuous on $[0, 1]$ (difference of continuous functions).
- M1: evaluates signs: $g(0) = 1 > 0$ and $g(1) = \cos 1 - 1 < 0$ (about $-0.46$).
- A1: applies the IVT, with hypotheses stated, to obtain a root in $(0, 1)$.
- M1: proves uniqueness: $g'(x) = -\sin x - 1 < 0$ on $[0,1]$ (since $\sin x \ge 0$ there), so $g$ is strictly decreasing.
- A1: concludes exactly one root.
- B1: $2^{-n} \le 10^{-3}$ first at $n = 10$, since $2^{-10} = \frac{1}{1024} \approx 0.000977$ and $2^{-9} \approx 0.00195$.
--- model
Let $g(x) = \cos x - x$, which is continuous on the closed interval $[0, 1]$ as a difference of continuous functions. $g(0) = 1 > 0$ and $g(1) = \cos 1 - 1 \approx -0.460 < 0$. By the intermediate value theorem there is $c \in (0, 1)$ with $g(c) = 0$, i.e. $\cos c = c$.

For uniqueness, $g'(x) = -\sin x - 1 \le -1 < 0$ on $[0,1]$, since $\sin x \ge 0$ there. So $g$ is strictly decreasing on $[0, 1]$ (by the mean value theorem) and takes the value 0 at most once. Hence there is exactly one solution, $c \approx 0.739085$.

After $n$ bisection steps the interval has width $2^{-n}$. We need $2^{-n} \le 10^{-3}$: $2^{-9} \approx 0.00195$ is too large and $2^{-10} = \frac{1}{1024} \approx 0.000977$ suffices, so **10 steps**.
--- explanation
Existence comes from the IVT, uniqueness from monotonicity: two separate arguments, both required for "exactly one". The bisection count depends only on the interval width, not on $g$.
:::

::: q written d3 id=rae-27 sec=10 marks=5
Let $f_n(x) = x^n$. Prove that $f_n \to 0$ pointwise on $[0, 1)$ but not uniformly on $[0, 1)$, and that $f_n \to 0$ uniformly on $[0, \frac12]$.
--- markscheme
- B1: pointwise: for fixed $0 \le x < 1$, $x^n \to 0$ (geometric sequence with ratio in $[0, 1)$).
- M1: computes or bounds $\sup_{0 \le x < 1} x^n$, showing it equals 1 for every $n$ (e.g. $x = (1/2)^{1/n}$ gives $x^n = \frac12$, or $x^n \to 1$ as $x \to 1^-$).
- A1: concludes the supremum does not tend to 0, so the convergence is not uniform, or states the negated uniform condition with $\varepsilon = \frac12$.
- M1: on $[0, \frac12]$, $\sup x^n = \left(\frac12\right)^n$, attained at $x = \frac12$ since $x^n$ is increasing.
- A1: $\left(\frac12\right)^n \to 0$, so the convergence is uniform there.
--- model
*Pointwise.* Fix $x \in [0, 1)$. Then $x^n$ is a geometric sequence with ratio $0 \le x < 1$, so $x^n \to 0$.

*Not uniform on $[0, 1)$.* Uniform convergence would require $\sup_{0 \le x < 1} |x^n - 0| \to 0$. But for each $n$, the point $x_n = 2^{-1/n}$ lies in $[0, 1)$ and $x_n^n = \frac12$. So $\sup_{0 \le x < 1} x^n \ge \frac12$ for every $n$ (in fact it equals 1), and with $\varepsilon = \frac12$ no $N$ works for all $x$ at once. The convergence is not uniform.

*Uniform on $[0, \frac12]$.* For $0 \le x \le \frac12$, $0 \le x^n \le \left(\frac12\right)^n$, so $\sup_{0 \le x \le 1/2}|x^n - 0| = 2^{-n} \to 0$. Hence $f_n \to 0$ uniformly on $[0, \frac12]$. $\blacksquare$
--- explanation
The point $x_n = 2^{-1/n}$ moves towards 1 as $n$ grows: that moving bad point is the signature of non-uniform convergence. For example, $(1/2)^{10} \approx 0.00098$, so on $[0, \frac12]$ ten terms already give accuracy below $10^{-3}$ everywhere.
:::
