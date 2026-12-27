---
id: alm.proof.proof-by-contradiction
title: Proof by contradiction
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain why proof by contradiction is a valid method: assuming the negation of a statement and deducing something impossible shows the statement is true.
- Write the correct opening assumption for any statement: "irrational", "infinitely many", "there is no …", "for all …" and "if … then …".
- Prove and use the lemmas "if $n^2$ is even then $n$ is even" and "if $n^2$ is a multiple of 3 then $n$ is a multiple of 3".
- Prove that $\sqrt 2$ is irrational and that there are infinitely many primes, the two proofs every board names, and set them out the way mark schemes reward.
- Adapt the method to other irrational numbers ($\sqrt 3$, $\sqrt 6$, $\sqrt[3]{2}$, $\log_2 3$), to sums and products with irrational numbers, to equations with no integer solutions, and to inequalities.
- Choose between direct proof, contrapositive and contradiction, and recognise the common errors in contradiction proofs.

# Prerequisites
- Proof by deduction and exhaustion: algebraic forms for even and odd numbers, cases by remainder.
- Disproof by counterexample: negating "for all" and "if … then …" statements.
- Rational numbers as $\tfrac{p}{q}$ with $p, q$ integers and $q \ne 0$; fractions in lowest terms; prime factorisation.
- Laws of logarithms (for the $\log_2 3$ example only).

# The idea of proof by contradiction
Some statements resist a direct attack. "$\sqrt 2$ is irrational" says that $\sqrt 2$ is **not** a fraction, and there is nothing obvious to start from: you cannot check every fraction. "There are infinitely many primes" says the list of primes **never** ends, and you cannot list them all. Statements like these, which say something does not exist or never happens, are where **proof by contradiction** is at its best.

The method has three steps.

1. **Assume the statement is false.** Write down its negation precisely, as an assumption: "suppose $\sqrt 2$ is rational".
2. **Deduce consequences** from that assumption, using correct mathematics, until you reach something impossible: a statement and its opposite both true, or a fact you know is false, such as $1 = 0$ or "this fraction is in lowest terms and both its numbers are even".
3. **Conclude.** The assumption led to an impossibility, so the assumption is false, so the original statement is true.

**Why this is valid.** Every statement is either true or false; there is no third option. (Logicians call this the law of the excluded middle.) And no statement can be both true and false at once (the law of non-contradiction). Now suppose that from "$P$ is false" you have correctly deduced a contradiction. If $P$ really were false, then correct reasoning from a true assumption would have produced a false conclusion, which correct reasoning never does. So $P$ cannot be false, and therefore it is true.

An everyday version: a detective says "suppose the butler did it. Then he was in the library at 9 pm. But at 9 pm he was seen in the village, two miles away. He cannot be in two places at once, so the butler did not do it." The detective has not found the culprit; she has eliminated one possibility by showing it leads to an impossibility. In mathematics there are often only two possibilities ($P$ true or $P$ false), so eliminating one proves the other.

**The logic as a truth table.** Let $p$ be the statement to prove and $q$ any statement. "Not $p$ implies a contradiction" is the implication $\neg p \Rightarrow (q \wedge \neg q)$. Since $q \wedge \neg q$ is always false, this implication is true only when $\neg p$ is false, that is, when $p$ is true. Fill in the table below to see it.

::: viz truthtable vars=p,q quiz=yes | Fill in each column, then check. Notice that the column "$\neg p \to (q \wedge \neg q)$" is identical to the column for $p$ itself, and the last column is true in every row. That is exactly why showing "not p leads to a contradiction" proves p.
not p
q and not q
not p -> (q and not q)
(not p -> (q and not q)) -> p
:::

**What a contradiction looks like.** In practice the impossible statement is usually one of these:

- something contradicts the assumption itself (the fraction was assumed to be in lowest terms, but both parts turn out even);
- an integer turns out to lie strictly between two consecutive integers, or 1 turns out to be divisible by a prime;
- an even number equals an odd number;
- a number is shown to be both positive and negative, or a square is shown to be negative;
- something is shown to be a member of a list and not a member of it.

**Where it is examined.** Proof by contradiction is in the second-year (A-level, not AS) content of AQA, Edexcel and OCR, and all three name the same two classic proofs: the irrationality of $\sqrt 2$ and the infinity of primes. Questions are typically worth 4 to 6 marks, and the marks reward the structure as much as the algebra: a mark for the correct opening assumption and a mark for a clear statement of the contradiction and conclusion.

Pause and predict: if you assume "$\sqrt 2 = \tfrac{a}{b}$" and square both sides, what equation in integers do you get, and what does it tell you about $a$?

# Negating the statement: the first line
The first line of a contradiction proof is the assumption, and examiners give a mark for it. It must be **exactly** the negation of the statement to be proved: not stronger, not weaker, not a different statement. If the assumption is wrong, the contradiction proves nothing about the original claim.

| Statement to prove | Correct opening assumption |
|---|---|
| $\sqrt 2$ is irrational. | Suppose $\sqrt 2$ is rational, so $\sqrt 2 = \tfrac{a}{b}$ where $a$ and $b$ are integers with $b \ne 0$ and no common factor other than 1. |
| There are infinitely many primes. | Suppose there are only finitely many primes, $p_1, p_2, \ldots, p_n$. |
| There is no largest even integer. | Suppose there is a largest even integer, $N$. |
| For every integer $n$, $n^2 - 2$ is not a multiple of 4. | Suppose there is an integer $n$ for which $n^2 - 2$ is a multiple of 4. |
| If $n^2$ is odd then $n$ is odd. | Suppose $n^2$ is odd **and** $n$ is even. |
| There are no integers $a$, $b$ with $a^2 - 4b = 2$. | Suppose there are integers $a$ and $b$ with $a^2 - 4b = 2$. |
| If $x$ is irrational then $\tfrac1x$ is irrational. | Suppose $x$ is irrational **and** $\tfrac1x$ is rational. |
| If $a + b \ge 10$ then $a \ge 5$ or $b \ge 5$. | Suppose $a + b \ge 10$ and $a < 5$ and $b < 5$. |

Look at the patterns.

- **"Irrational" becomes "rational", and rational means a fraction of integers.** Write it as $\tfrac{a}{b}$ with $a$, $b$ integers and $b \ne 0$. For square roots it is almost always wise to add "in lowest terms" (no common factor other than 1). Every rational number can be written in lowest terms, by cancelling common factors, so this adds nothing false to the assumption, and it is what makes the contradiction possible.
- **"Infinitely many" becomes "finitely many".** Name them: "let the primes be $p_1, \ldots, p_n$". Naming the finite list is what lets you build an object that is not on it.
- **"There is no …" becomes "there is a …".** Give it a name, so you can do algebra with it.
- **"For all $n$, $P(n)$" becomes "there is an $n$ with $P(n)$ false".** You then work with that particular $n$.
- **"If $A$ then $B$" becomes "$A$ and not $B$".** Do not write "suppose if $A$ then not $B$", which is a different statement. The negation of an implication is not an implication: it is a case where the hypothesis holds and the conclusion fails.
- **"$P$ or $Q$" becomes "not $P$ and not $Q$".** In the last row, the conclusion "$a \ge 5$ or $b \ge 5$" is negated to "$a < 5$ and $b < 5$" (De Morgan's law). Then $a + b < 10$, contradicting $a + b \ge 10$.

**A wrong first line costs the whole proof.** A student proving "there are infinitely many primes" who begins "suppose there are no primes" has negated the wrong statement. A student proving "$\sqrt 2$ is irrational" who begins "suppose $\sqrt 2 = \tfrac{a}{b}$" without saying $a$, $b$ are integers has not said what rational means. Write the assumption in a full sentence, and check it is the exact opposite of what you want.

# A key lemma: if n² is even then n is even
The proof that $\sqrt 2$ is irrational needs a small fact, and proving it properly is part of the full answer at A level.

**Lemma.** For every integer $n$, if $n^2$ is even then $n$ is even.

A direct proof is awkward: from $n^2 = 2k$ there is no easy way to get at $n$. Instead, prove the **contrapositive**: if $n$ is odd then $n^2$ is odd. A statement and its contrapositive are logically equivalent (they are true in exactly the same situations), so proving one proves the other.

*Proof.* Suppose $n$ is odd, so $n = 2k + 1$ for some integer $k$. Then
$$n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1,$$
which is odd, since $2k^2 + 2k$ is an integer. So if $n$ is odd then $n^2$ is odd. By the contrapositive, if $n^2$ is even then $n$ is even. $\blacksquare$

The same lemma can be phrased as a contradiction: suppose $n^2$ is even and $n$ is odd; then $n = 2k + 1$ and $n^2 = 2(2k^2 + 2k) + 1$ is odd, contradicting "$n^2$ is even". The two versions contain the same algebra. The contrapositive version is slightly cleaner, and examiners accept either.

**The same lemma for 3.** For every integer $n$, if $n^2$ is a multiple of 3 then $n$ is a multiple of 3. *Proof* (by contrapositive and exhaustion): if $n$ is not a multiple of 3, then $n = 3k + 1$ or $n = 3k + 2$. In the first case $n^2 = 3(3k^2 + 2k) + 1$; in the second, $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. Either way $n^2$ leaves remainder 1 on division by 3, so is not a multiple of 3. $\blacksquare$

**The general fact.** For any **prime** $p$, if $p$ divides $n^2$ then $p$ divides $n$. This follows from a deeper property of primes (if a prime divides a product, it divides one of the factors), which A level lets you quote for $p = 2$ and $p = 3$ once you have proved them as above. For other primes, you can quote it as "since $p$ is prime" or prove it by the same remainder method (for 5 there would be four non-zero cases).

**It fails for non-primes.** "If $n^2$ is a multiple of 4 then $n$ is a multiple of 4" is false: $n = 2$. "If $n^2$ is a multiple of 9 then $n$ is a multiple of 9" is false: $n = 3$. This is exactly why the irrationality proof works for $\sqrt 2$ and $\sqrt 3$ but must break for $\sqrt 4$, which is the integer 2. You will see where it breaks in the next section.

::: viz numberline from=-8 to=8 int=yes x=6 | A is "$x^2$ is even" and B is "$x$ is even", for integers x. Drag x across every integer, including the negatives. The verdict never shows a counterexample: whenever A holds, B holds. Watching cases is not a proof, but it shows what the lemma claims; the contrapositive proof explains why no counterexample can exist anywhere.
A: x^2 % 2 = 0
B: x % 2 = 0
:::

Pause and predict: what is the contrapositive of "if $n^2$ is a multiple of 5 then $n$ is a multiple of 5", and how many cases would a remainder proof need?

# The irrationality of √2
This is the most famous proof by contradiction, more than two thousand years old, and every board names it. Learn it so that you can write it perfectly, then learn why each line is there.

**Theorem.** $\sqrt 2$ is irrational.

::: viz steps | The proof that $\sqrt 2$ is irrational, one line at a time, the way a mark scheme wants it. At each step, say to yourself why the line is true before revealing the next.
**Assumption.** Suppose, for contradiction, that $\sqrt 2$ is rational. Then
$$\sqrt 2 = \frac{a}{b},$$
where $a$ and $b$ are integers, $b \ne 0$, and $a$ and $b$ have no common factor other than 1 (the fraction is in its lowest terms).
--- step
**Square and rearrange.** Squaring, $2 = \dfrac{a^2}{b^2}$, so
$$a^2 = 2b^2.$$
So $a^2$ is even, being 2 times an integer.
--- step
**Use the lemma.** Since $a^2$ is even, $a$ is even (if $n^2$ is even then $n$ is even). So $a = 2k$ for some integer $k$.
--- step
**Substitute.** Then $(2k)^2 = 2b^2$, so $4k^2 = 2b^2$, so
$$b^2 = 2k^2.$$
So $b^2$ is even, and by the lemma again, $b$ is even.
--- step
**Contradiction.** Both $a$ and $b$ are even, so they have a common factor of 2. This contradicts the assumption that $a$ and $b$ have no common factor other than 1.
--- step
**Conclusion.** The assumption that $\sqrt 2$ is rational leads to a contradiction, so it is false. Hence $\sqrt 2$ is irrational. $\blacksquare$
:::

**Why "lowest terms" is essential.** Without it there is no contradiction at the end: finding that $a$ and $b$ are both even would just mean the fraction could be simplified. The assumption is allowed because every rational number can be written in lowest terms. So the proof shows: **if** $\sqrt 2$ were a fraction in lowest terms, both parts would be even, which is impossible for a fraction in lowest terms.

**A second way to see it: infinite descent.** Suppose you did not insist on lowest terms. The algebra shows that if $\sqrt 2 = \tfrac{a}{b}$ with positive integers $a$, $b$, then $a = 2k$ and $b^2 = 2k^2$, so $\sqrt 2 = \tfrac{b}{k}$ as well, with $b < a$ (since $b = \tfrac{a}{\sqrt 2}$). Repeat: $\sqrt 2 = \tfrac{k}{m}$ with $k < b$, and so on forever. That would produce an endless strictly decreasing sequence of positive integers $a > b > k > m > \cdots$, which is impossible, because you can only step down from a positive integer finitely many times before going below 1. This is Fermat's method of "infinite descent", and it is the same contradiction seen from another angle: lowest terms is simply the place where the descent would have to stop.

**A third way: count the factors of 2.** Every positive integer has a prime factorisation. In $a^2$, every prime appears an **even** number of times (twice as often as in $a$). In $2b^2$, the prime 2 appears an **odd** number of times (an even number from $b^2$, plus one more). So $a^2 = 2b^2$ would mean the same number has both an even and an odd number of factors of 2 in its prime factorisation, contradicting uniqueness of prime factorisation. This version shows instantly why the argument works for $\sqrt p$ with any prime $p$, and for $\sqrt{n}$ whenever $n$ is not a perfect square.

**Where the argument breaks for √4.** Try to "prove" $\sqrt 4$ is irrational the same way. Suppose $\sqrt 4 = \tfrac{a}{b}$ in lowest terms. Then $a^2 = 4b^2$, so $a^2$ is even and $a$ is even: $a = 2k$. Then $4k^2 = 4b^2$, so $b^2 = k^2$, and there is **no reason** for $b$ to be even. No contradiction, and indeed $\sqrt 4 = \tfrac21$. If you copy the $\sqrt 2$ proof for another number, the step that needs checking is always "therefore $b^2$ is a multiple of $p$, so $b$ is a multiple of $p$".

**What a rational approximation can and cannot do.** $\tfrac{99}{70} \approx 1.414286$, and $99^2 = 9801$ while $2 \times 70^2 = 9800$. So $a^2$ and $2b^2$ can differ by just 1, but by the theorem they can never be equal. No amount of searching for a fraction will find $\sqrt 2$ exactly; the proof shows why the search must fail.

# More irrational numbers
The same structure proves many numbers irrational. Each proof follows the template: assume rational in lowest terms, derive an equation in integers, reach a contradiction about factors or parity.

**√3 is irrational.** Suppose $\sqrt 3 = \tfrac{a}{b}$ with $a$, $b$ integers, $b \ne 0$, no common factor. Then $a^2 = 3b^2$, so $a^2$ is a multiple of 3, so $a$ is a multiple of 3 (by the lemma for 3). Write $a = 3k$: $9k^2 = 3b^2$, so $b^2 = 3k^2$, so $b$ is a multiple of 3. Then 3 is a common factor of $a$ and $b$, a contradiction. Hence $\sqrt 3$ is irrational. $\blacksquare$

**√6 is irrational, using only the parity lemma.** Suppose $\sqrt 6 = \tfrac{a}{b}$ in lowest terms. Then $a^2 = 6b^2 = 2(3b^2)$, so $a^2$ is even and $a$ is even: $a = 2k$. Then $4k^2 = 6b^2$, so $2k^2 = 3b^2$. The left side is even, so $3b^2$ is even, and since 3 is odd, $b^2$ is even (an odd number times an odd number is odd), so $b$ is even. Both even: contradiction. $\blacksquare$

**∛2 is irrational.** Suppose $\sqrt[3]{2} = \tfrac{a}{b}$ in lowest terms. Cubing, $a^3 = 2b^3$, so $a^3$ is even. If $a$ were odd, $a^3$ would be odd (a product of odd numbers), so $a$ is even: $a = 2k$. Then $8k^3 = 2b^3$, so $b^3 = 4k^3$, which is even, so $b$ is even. Contradiction. $\blacksquare$

**log₂ 3 is irrational.** Suppose $\log_2 3 = \tfrac{p}{q}$ where $p$, $q$ are integers and $q \ne 0$. Since $\log_2 3 > 0$ (as $3 > 1$), we may take $p$ and $q$ both positive. Then $2^{p/q} = 3$, so, raising to the power $q$,
$$2^p = 3^q.$$
The left side is even (as $p \ge 1$) and the right side is odd (a product of 3s). An even number cannot equal an odd number, so this is a contradiction. Hence $\log_2 3$ is irrational. $\blacksquare$ Notice that this proof does not need lowest terms: the contradiction comes from parity, not from common factors.

**Sums and products.** These come up as short questions.

- *If $r$ is rational and $x$ is irrational, then $r + x$ is irrational.* Suppose $r + x = s$ is rational. Then $x = s - r$. The difference of two rationals is rational ($\tfrac{a}{b} - \tfrac{c}{d} = \tfrac{ad - bc}{bd}$, with $bd \ne 0$), so $x$ would be rational, a contradiction. $\blacksquare$
- *If $r$ is a **non-zero** rational and $x$ is irrational, then $rx$ is irrational.* Suppose $rx = s$ is rational. Then $x = \tfrac{s}{r}$, a quotient of rationals with $r \ne 0$, so rational: contradiction. $\blacksquare$ The condition $r \ne 0$ is necessary: $0 \times \sqrt 2 = 0$ is rational.
- *If $x$ is irrational then $\tfrac1x$ is irrational.* (Note $x \ne 0$, since 0 is rational.) Suppose $\tfrac1x = \tfrac{a}{b}$ is rational. Then $a \ne 0$ (as $\tfrac1x \ne 0$), so $x = \tfrac{b}{a}$ is rational: contradiction. $\blacksquare$

By contrast, a sum or product of two **irrational** numbers can be rational ($\sqrt 2 + (-\sqrt 2) = 0$, $\sqrt 2 \times \sqrt 2 = 2$), so there is no theorem there to prove, only a counterexample to give.

# There are infinitely many primes
This is the second named proof, from Euclid's *Elements* (Book IX, Proposition 20), around 300 BC. It needs one fact: **every integer greater than 1 has at least one prime factor.** (If it is prime, it is its own prime factor; if not, it splits into smaller factors, and splitting cannot go on forever, so eventually a prime is reached.)

**Theorem.** There are infinitely many prime numbers.

*Proof.* Suppose, for contradiction, that there are only finitely many primes, and list them all: $p_1, p_2, \ldots, p_n$. Consider
$$N = p_1 p_2 \cdots p_n + 1.$$
$N$ is an integer greater than 1, so it has a prime factor, $q$ say. Since the list contains every prime, $q$ is one of $p_1, \ldots, p_n$. Then $q$ divides the product $p_1 p_2 \cdots p_n$, and $q$ divides $N$, so $q$ divides their difference,
$$N - p_1 p_2 \cdots p_n = 1.$$
But no prime divides 1. This is a contradiction, so the assumption is false, and there are infinitely many primes. $\blacksquare$

An equivalent way to say the key step: dividing $N$ by any $p_i$ leaves remainder 1, so no $p_i$ is a factor of $N$. Yet $N$ has a prime factor. So $N$ has a prime factor not on the list, contradicting that the list contained every prime.

**The most common error.** Many students write "$N$ is not divisible by any prime on the list, so $N$ is prime, which contradicts the list being complete". The conclusion is right but the reasoning has a gap: $N$ need not be prime. It only has a prime factor **not on the list**. Look at the actual numbers.

| Primes in the list | $p_1 \cdots p_n + 1$ | Prime? |
|---|---|---|
| 2 | 3 | yes |
| 2, 3 | 7 | yes |
| 2, 3, 5 | 31 | yes |
| 2, 3, 5, 7 | 211 | yes |
| 2, 3, 5, 7, 11 | 2311 | yes |
| 2, 3, 5, 7, 11, 13 | 30031 | **no**: $30031 = 59 \times 509$ |

The pattern holds five times and then breaks: $30031$ is composite. Its prime factors, 59 and 509, are not in the list $2, 3, 5, 7, 11, 13$, which is all the proof needs. So the correct sentence is "$N$ has a prime factor, and that factor cannot be any $p_i$", not "$N$ is prime". (Of course, in the real world the first six primes are not all the primes; the table just shows that "$N$ is prime" is not a safe deduction.)

**A second way to see the proof: it never runs out.** Read the proof as a machine. Give it any finite list of primes, and it produces a prime not on the list (a prime factor of the product plus one). Start with $\{2\}$: it produces 3. With $\{2, 3\}$: 7. With $\{2, 3, 7\}$: $43$. With $\{2, 3, 7, 43\}$: $1807 = 13 \times 139$, giving 13. However long your list, the machine extends it, so no finite list is complete. A proof by contradiction often contains a construction like this inside it.

# Contradiction in algebra and inequalities
The method is not limited to irrationality and primes. It is the natural tool whenever a statement says "there are no solutions" or "it is impossible that".

**No integer solutions: factorise.** *Prove that there are no positive integers $a$ and $b$ with $a^2 - b^2 = 1$.* Suppose there are. Then $(a - b)(a + b) = 1$. Since $a$, $b$ are positive integers, $a + b \ge 2$ is a positive integer, so $a - b$ must also be positive, and a product of two positive integers equal to 1 needs both to be 1. But $a + b \ge 2 > 1$. Contradiction. $\blacksquare$ (So consecutive positive squares, like 1, 4, 9, 16, …, always differ by more than 1, which you also know from $(n+1)^2 - n^2 = 2n + 1 \ge 3$.)

**No integer solutions: parity or remainders.** *Prove that there are no integers $a$ and $b$ with $a^2 - 4b = 2$.* Suppose there are. Then $a^2 = 4b + 2 = 2(2b + 1)$ is even, so $a$ is even, $a = 2k$. Then $4k^2 = 4b + 2$, so $2k^2 - 2b = 1$, that is, $2(k^2 - b) = 1$: an even number equals 1, which is odd. Contradiction. $\blacksquare$ (Equivalently, a square leaves remainder 0 or 1 on division by 4, never 2.)

**No integer solutions: divisibility.** *Prove there are no integers $x$, $y$ with $6x + 15y = 1$.* Suppose there are. Then $3(2x + 5y) = 1$, so 3 divides 1. Contradiction. $\blacksquare$

**No greatest, no smallest.** *Prove that there is no smallest positive rational number.* Suppose $r$ is the smallest positive rational. Then $\tfrac{r}{2}$ is also rational and positive, and $\tfrac{r}{2} < r$. This contradicts $r$ being the smallest. $\blacksquare$ The same pattern shows there is no largest integer ($N + 1 > N$), no largest even integer ($N + 2$), and no largest prime (which is Euclid's theorem again, needing the harder argument above because "the next prime" cannot be written down by formula).

**An inequality.** *Let $n$ be a positive real number and $a$, $b$ positive reals with $ab = n$. Prove that $a \le \sqrt n$ or $b \le \sqrt n$.* Suppose not: $a > \sqrt n$ **and** $b > \sqrt n$ (the negation of "or" is "and"). Multiplying these inequalities between positive numbers, $ab > \sqrt n \times \sqrt n = n$. This contradicts $ab = n$. $\blacksquare$

This last result is the reason a primality check only needs to test divisors up to $\sqrt m$: if $m = ab$ with both factors above $\sqrt m$, the product would exceed $m$. The graph makes it visible.

::: viz plot x=0:12 y=0:12 | The three graphs are the curve $xy = n$ (that is, $y = n/x$), the line $y = x$ and the horizontal line $y = \sqrt n$. Move n. The curve crosses $y = x$ at $x = \sqrt n$. Any point on the curve to the right of that crossing lies below the horizontal line: one factor above $\sqrt n$ forces the other below it. No point of the curve has both coordinates above $\sqrt n$, which is the contradiction in the proof.
y = n/x
y = x
y = sqrt(n)
param n = 16 [1, 64]
:::

**An "if … then" statement.** *Prove that if $x^2$ is irrational then $x$ is irrational.* Suppose $x^2$ is irrational and $x$ is rational, $x = \tfrac{a}{b}$. Then $x^2 = \tfrac{a^2}{b^2}$, a ratio of integers with $b^2 \ne 0$, so $x^2$ is rational: contradiction. $\blacksquare$ (The converse is false: $x = \sqrt 2$ is irrational but $x^2 = 2$ is rational.)

**Pythagorean triples.** *Prove that if $a$, $b$, $c$ are integers with $a^2 + b^2 = c^2$, then $a$ and $b$ are not both odd.* This is Worked example 5 below; the contradiction comes from remainders on division by 4.

# Contradiction, contrapositive or direct proof?
Proof by contradiction and proof by contrapositive are often confused, because both start by assuming something "is not". They are different, and knowing the difference helps you choose.

For a statement "if $A$ then $B$":

| Method | Assume | Aim to reach |
|---|---|---|
| Direct proof | $A$ | $B$ |
| Contrapositive | not $B$ | not $A$ |
| Contradiction | $A$ and not $B$ | anything impossible |

**The contrapositive is a direct proof of an equivalent statement.** "If $n^2$ is even then $n$ is even" was proved by directly proving "if $n$ is odd then $n^2$ is odd". There is no contradiction anywhere: just a direct argument for the contrapositive.

**Contradiction is more flexible.** It assumes more ($A$ and not $B$ together) and accepts any impossibility as the finishing line. Some statements have no "if … then" form at all ("$\sqrt 2$ is irrational", "there are infinitely many primes"), and for these, contradiction is the natural method; there is no contrapositive to prove.

**A contradiction proof that is really a contrapositive.** If your contradiction proof assumes $A$ and not $B$, then uses only not $B$ to deduce not $A$, and then says "contradiction with $A$", the proof is valid but it is really a contrapositive in disguise, and could be written more simply. That is fine in an exam unless the question names the method.

**How to choose.**

- The question names the method: use it. "Prove by contradiction" means the first line must be an assumption of the negation and the last must mention the contradiction.
- The statement says something **is not** or **does not exist** (irrational, no solutions, no largest, infinitely many): contradiction.
- The statement is "if $A$ then $B$" and $B$ is hard to work with directly but not $B$ gives you an algebraic form (such as "$n$ odd" giving $n = 2k + 1$): contrapositive.
- Otherwise try direct proof first; it is usually the clearest.

**A warning about overusing contradiction.** Students sometimes wrap a perfectly good direct proof in "suppose not … contradiction". For example: "suppose the sum of two even numbers is odd. Let them be $2m$ and $2n$; the sum is $2(m + n)$, which is even, contradicting our assumption." The middle line is the whole proof; the contradiction wrapper adds nothing and makes the logic harder to follow. Use contradiction when the negation actually **gives you something to work with**.

# Setting out a contradiction proof for full marks
Mark schemes for contradiction questions are strongly structural. Across the boards, a typical 4 to 6 mark question rewards:

- B1 for the **correct assumption**, stated in full ("assume $\sqrt 2$ is rational, so $\sqrt 2 = \tfrac{a}{b}$ where $a$, $b$ are integers with no common factors");
- M1 and A1 marks for the **correct deduction**, with each key step justified ("$a^2$ is even, so $a$ is even");
- A1 for **identifying the contradiction and concluding** ("this contradicts $a$ and $b$ having no common factors, so $\sqrt 2$ is irrational").

OCR's examiners have written that candidates must set up a contradiction with "a clear assumption" and reach "a clear conclusion", and that a good answer names the technique being used. Treat the first and last lines as worth marks on their own, because they usually are.

**Template.**

> Assume, for contradiction, that [exact negation of the statement, with all letters defined].
>
> [Deductions, each justified.]
>
> This contradicts [the specific thing it contradicts].
>
> Hence [the original statement]. $\blacksquare$

**An annotated full-mark answer.** *Prove by contradiction that there is no largest odd integer.*

> Assume, for contradiction, that there is a largest odd integer, $N$.

The assumption is the exact negation, and the object is named.

> Then $N = 2k + 1$ for some integer $k$. Consider $N + 2 = 2k + 3 = 2(k + 1) + 1$.

The new object is built from the assumed one, with its form shown.

> Since $k + 1$ is an integer, $N + 2$ is odd, and $N + 2 > N$.

Both facts needed for the contradiction are stated, with the reason that $N + 2$ is odd.

> This contradicts the assumption that $N$ is the largest odd integer. Hence there is no largest odd integer. $\blacksquare$

The contradiction is named precisely and the conclusion restates the theorem.

**Errors that cost marks.**

- An assumption that is not the negation ("suppose there are no primes"; "suppose $\sqrt 2$ is an integer").
- Defining $a$ and $b$ without saying they are integers, or forgetting "no common factor" in an irrationality proof.
- Writing "$a^2$ is even, so $a$ is even" in a question that says "you must prove any results you use", without proving the lemma.
- Claiming "$N$ is prime" in Euclid's proof.
- Reaching the contradiction but not saying what it contradicts, or not writing the final conclusion.
- Writing "$a^2 = 2b^2$ so $a$ is even and $b$ is even" in one line; the evenness of $b$ needs its own deduction, via $b^2 = 2k^2$.

**How contradiction is examined.**

- **Type 1: the named proofs.** $\sqrt 2$ irrational, infinitely many primes. These must be fluent; they are sometimes set word for word as bookwork.
- **Type 2: variations.** $\sqrt 3$, $\sqrt 5$, $\sqrt 6$, $\sqrt[3]{2}$, $\log_2 3$, $\log_2 5$, $\sqrt 2 + \sqrt 3$. Method: assume rational, square or exponentiate, use parity or the prime lemma.
- **Type 3: no integer solutions.** $a^2 - b^2 = 1$, $a^2 - 4b = 2$, $x^2 - y^2 = 6$. Method: factorise, then use parity, size or remainders.
- **Type 4: rational and irrational combinations.** Method: assume the result rational, rearrange to express the irrational number in terms of rationals.
- **Type 5: inequalities and extremes.** "There is no largest …", "one of $a$, $b$ is at most $\sqrt n$". Method: assume the opposite, build a bigger object or multiply inequalities.
- **Type 6: find the error.** A flawed contradiction proof is given, usually with a wrong assumption, a missing "lowest terms", or "$N$ is prime".

# Worked examples
::: example d1 | No integer solutions
Prove by contradiction that there are no integers $a$ and $b$ such that $6a + 9b = 1$.
--- solution
Assume, for contradiction, that there are integers $a$ and $b$ with $6a + 9b = 1$.

Then $3(2a + 3b) = 1$. Since $a$ and $b$ are integers, $2a + 3b$ is an integer, so 1 is a multiple of 3, that is, $\tfrac13 = 2a + 3b$ is an integer.

But $\tfrac13$ is not an integer. This is a contradiction. Hence there are no integers $a$ and $b$ with $6a + 9b = 1$. $\blacksquare$

**General principle.** If every coefficient shares a common factor $d > 1$ and the right-hand side is not a multiple of $d$, there are no integer solutions.
:::

::: example d2 | The irrationality of √3
Prove that $\sqrt 3$ is irrational. You may use without proof that if $n^2$ is a multiple of 3 then $n$ is a multiple of 3.
--- solution
Assume, for contradiction, that $\sqrt 3$ is rational. Then $\sqrt 3 = \tfrac{a}{b}$, where $a$ and $b$ are integers, $b \ne 0$, and $a$ and $b$ have no common factor other than 1.

Squaring, $3 = \tfrac{a^2}{b^2}$, so $a^2 = 3b^2$. Hence $a^2$ is a multiple of 3, so $a$ is a multiple of 3. Write $a = 3k$ for some integer $k$.

Then $9k^2 = 3b^2$, so $b^2 = 3k^2$. Hence $b^2$ is a multiple of 3, so $b$ is a multiple of 3.

So 3 is a common factor of $a$ and $b$. This contradicts the assumption that $a$ and $b$ have no common factor other than 1. Hence $\sqrt 3$ is irrational. $\blacksquare$
:::

::: example d2 | A difference of squares
Prove by contradiction that there are no positive integers $x$ and $y$ such that $x^2 - y^2 = 10$.
--- solution
Assume, for contradiction, that there are positive integers $x$ and $y$ with $x^2 - y^2 = 10$. Then
$$(x - y)(x + y) = 10.$$
The two factors $x - y$ and $x + y$ have sum $2x$, which is even, so they are both even or both odd.

- If both are odd, their product is odd, but 10 is even.
- If both are even, write them as $2m$ and $2n$; their product is $4mn$, a multiple of 4, but 10 is not a multiple of 4.

Either way there is a contradiction. Hence there are no positive integers $x$, $y$ with $x^2 - y^2 = 10$. $\blacksquare$

**Check by listing.** Since $x + y > x - y > 0$ and the factors multiply to 10, the factor pairs are $(1, 10)$ and $(2, 5)$. Each pair has one odd and one even member, so neither can be $x - y$ and $x + y$. A remainder argument also works: squares leave remainder 0 or 1 on division by 4, so a difference of squares leaves 0, 1 or 3, never 2, and $10$ leaves 2.
:::

::: example d2 | The irrationality of log₂ 5
Prove that $\log_2 5$ is irrational.
--- solution
Assume, for contradiction, that $\log_2 5$ is rational. Since $5 > 1$, $\log_2 5 > 0$, so we may write $\log_2 5 = \tfrac{p}{q}$ where $p$ and $q$ are positive integers.

Then $2^{p/q} = 5$. Raising both sides to the power $q$,
$$2^p = 5^q.$$
Since $p \ge 1$, $2^p$ is even. Since $5^q$ is a product of odd numbers, it is odd. An even number cannot equal an odd number. This is a contradiction.

Hence $\log_2 5$ is irrational. $\blacksquare$

**Note.** Lowest terms is not needed, because the contradiction comes from parity. Positivity of $p$ and $q$ is needed, to know that $2^p$ is even (if $p$ were 0, $2^p = 1$ would be odd).
:::

::: example d3 | Pythagorean triples cannot have two odd legs
Prove that if $a$, $b$ and $c$ are integers with $a^2 + b^2 = c^2$, then at least one of $a$ and $b$ is even.
--- solution
Assume, for contradiction, that $a^2 + b^2 = c^2$ and that $a$ and $b$ are both odd.

Write $a = 2m + 1$ and $b = 2n + 1$, with $m$, $n$ integers. Then
$$a^2 + b^2 = (4m^2 + 4m + 1) + (4n^2 + 4n + 1) = 4(m^2 + m + n^2 + n) + 2,$$
so $c^2$ leaves remainder 2 on division by 4.

Now consider $c$. If $c$ is even, $c = 2k$ and $c^2 = 4k^2$ leaves remainder 0. If $c$ is odd, $c = 2k + 1$ and $c^2 = 4(k^2 + k) + 1$ leaves remainder 1. So every square leaves remainder 0 or 1 on division by 4, never 2.

This contradicts $c^2$ leaving remainder 2. Hence at least one of $a$ and $b$ is even. $\blacksquare$

**Check.** $3^2 + 4^2 = 5^2$, $5^2 + 12^2 = 13^2$, $8^2 + 15^2 = 17^2$: in each triple one leg is even. The negation of "at least one is even" is "both are odd", which is exactly the assumption used.
:::

::: stretch | Infinitely many primes of the form 4k + 3
(a) Show that the product of any two integers that each leave remainder 1 on division by 4 also leaves remainder 1 on division by 4.
(b) Prove by contradiction that there are infinitely many primes that leave remainder 3 on division by 4.
(c) Starting from the list $3, 7, 11$, compute the number $N$ your proof constructs, factorise it, and identify the new prime of the form $4k + 3$.
--- solution
(a) $(4m + 1)(4n + 1) = 16mn + 4m + 4n + 1 = 4(4mn + m + n) + 1$, which leaves remainder 1. By repeating this, any product of integers each of the form $4k + 1$ is of the form $4k + 1$.

(b) Assume, for contradiction, that there are only finitely many primes of the form $4k + 3$, and list them all: $p_1, p_2, \ldots, p_n$ (the list is not empty, since 3 is one). Let
$$N = 4p_1 p_2 \cdots p_n - 1.$$
Then $N = 4(p_1 \cdots p_n - 1) + 3$, so $N$ leaves remainder 3 on division by 4, and $N > 1$. $N$ is odd, so 2 is not a factor of it, and every prime factor of $N$ is odd, hence of the form $4k + 1$ or $4k + 3$.

If **every** prime factor of $N$ were of the form $4k + 1$, then by (a) their product $N$ would leave remainder 1 on division by 4. It leaves remainder 3, so $N$ has at least one prime factor $q$ of the form $4k + 3$.

By the assumption, $q$ is one of $p_1, \ldots, p_n$, so $q$ divides $4p_1 \cdots p_n$. Since $q$ also divides $N$, it divides $4p_1 \cdots p_n - N = 1$. No prime divides 1, which is a contradiction. Hence there are infinitely many primes of the form $4k + 3$. $\blacksquare$

(c) $N = 4 \times 3 \times 7 \times 11 - 1 = 924 - 1 = 923 = 13 \times 71$. Here $13 = 4 \times 3 + 1$ and $71 = 4 \times 17 + 3$, so 71 is the new prime of the form $4k + 3$, not in the list $3, 7, 11$, exactly as the proof predicts. As in Euclid's proof, $N$ itself need not be prime.

**Why the same trick fails for $4k + 1$.** A product of primes of the form $4k + 3$ can be of the form $4k + 1$ (for example $3 \times 7 = 21$), so the step in (b) has no analogue. The result for $4k + 1$ is true, but needs a different idea.
:::

# Common mistakes
- Writing an assumption that is not the negation, such as "suppose there are no primes" or "suppose $\sqrt 2$ is an integer".
- Forgetting "where $a$ and $b$ are integers with no common factor" in irrationality proofs; without it there is nothing to contradict.
- Concluding "$a$ and $b$ are both even" from $a^2 = 2b^2$ in one step; $b$'s evenness needs the substitution $a = 2k$.
- In Euclid's proof, claiming $p_1 \cdots p_n + 1$ is prime. It need not be: $30031 = 59 \times 509$.
- Negating "if $A$ then $B$" as "if $A$ then not $B$" instead of "$A$ and not $B$".
- Negating "$P$ or $Q$" as "not $P$ or not $Q$" instead of "not $P$ and not $Q$".
- Copying the $\sqrt 2$ proof for $\sqrt 4$ or $\sqrt 8$ without checking the lemma: "$4 \mid n^2 \Rightarrow 4 \mid n$" is false.
- Reaching a contradiction without saying what it contradicts, or omitting the final conclusion.
- Wrapping a direct proof in an unnecessary contradiction, which hides the logic.

# Exam technique
- Begin with the words "Assume, for contradiction, that …" and write the exact negation in a full sentence, defining every letter.
- In irrationality proofs, always include "integers", "$b \ne 0$" and "no common factor other than 1".
- If a lemma such as "$n^2$ even implies $n$ even" is used, check whether the question lets you quote it; if not, prove it by contrapositive in two lines.
- For "no integer solutions", try factorising first, then parity, then remainders on division by 4 or 3.
- For logarithms, exponentiate to get $2^p = 3^q$ (or similar) and compare parity.
- End with "This contradicts …" naming the specific fact, then "Hence …" restating the theorem.
- In Euclid's proof, say "$N$ has a prime factor, which is not any $p_i$", never "$N$ is prime".
- Learn the two named proofs so you can write them in under five minutes each.

# Board notes
- **AQA 7357**: Section A (Proof), A2: proof by contradiction, explicitly including proof of the irrationality of $\sqrt 2$ and the infinity of primes, and application to unfamiliar proofs. This is A-level (second-year) content, not AS.
- **Edexcel 9MA0**: Topic 1 (Proof), 1.1: proof by contradiction, including proof of the irrationality of $\sqrt 2$ and the infinity of primes, and application to unfamiliar proofs. Appears on Paper 1 or Paper 2 (pure); questions commonly start "Prove by contradiction that …".
- **OCR H240**: Section 1.01 (Proof): proof by contradiction, including the irrationality of $\sqrt 2$ and the infinity of primes. OCR examiners stress a clear assumption, a clear contradiction and an explicit conclusion.
- All boards allow candidates to use the parity lemma only if it is proved or clearly permitted; when in doubt, prove it.
- **TMUA Paper 2** and university admissions tests set multiple-choice questions on the correct opening assumption and on errors in contradiction proofs; STEP questions use contradiction freely inside longer arguments.

# Connections
- Disproof by counterexample: negation of "for all" and "if … then …" statements, which is exactly what the first line of a contradiction proof needs.
- Proof by deduction and exhaustion: the lemmas (parity, remainders on division by 3 and 4) are proved by these methods and used inside contradiction proofs.
- The contrapositive (TMUA logic): the equivalent statement "not $B \Rightarrow$ not $A$", often confused with contradiction.
- Logarithms and exponentials: $\log_2 3$ and $\log_2 5$ irrationality proofs turn logs into equations of powers.
- Number theory and Further Mathematics: unique prime factorisation, infinite descent, and primes in arithmetic progressions; proof by induction is the other major method for statements about integers.
- Computer science: the halting problem and Cantor's diagonal argument are proofs by contradiction, and both appear in the Cambridge Part IA courses.

# Summary
- Proof by contradiction: assume the statement is false, deduce an impossibility, conclude the statement is true. It is valid because a statement is either true or false and correct reasoning cannot reach a falsehood from a truth.
- The first line must be the exact negation: rational in lowest terms, finitely many named primes, "$A$ and not $B$" for an implication, "not $P$ and not $Q$" for "$P$ or $Q$".
- If $n^2$ is even then $n$ is even (and the same for 3, and for any prime), proved by contrapositive.
- $\sqrt 2$ is irrational: $a^2 = 2b^2$ forces $a$ and then $b$ even, contradicting lowest terms.
- There are infinitely many primes: $N = p_1 \cdots p_n + 1$ has a prime factor not on the list; $N$ itself need not be prime ($30031 = 59 \times 509$).
- The method extends to $\sqrt 3$, $\sqrt 6$, $\sqrt[3]{2}$, $\log_2 3$, rational plus irrational, no-integer-solution equations and "no largest" statements.
- Full marks: a clear assumption, justified deductions, a named contradiction and a concluding sentence.

# Sources
- AQA, A-level Mathematics specification 7357, Section A: Proof (A2).
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 1: Proof (1.1).
- OCR, A-level Mathematics A specification H240, Section 1.01: Proof.
- OCR, "A Level Maths: what examiners want to see for proof" (OCR maths blog), on clear assumptions and conclusions in contradiction proofs.
- TLMaths, A-level Maths, A2 Pure section A (Proof): proof by contradiction videos, including $\sqrt 2$ and the infinity of primes.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 6 (Proof by Contradiction) and Chapter 5 (Contrapositive Proof).
- Euclid, *Elements*, Book IX, Proposition 20 (the infinity of primes).

# Retrieval
Q: What are the three steps of a proof by contradiction?
A: Assume the statement is false; deduce consequences until something impossible appears; conclude the statement is true.
Q: What is the correct opening assumption for proving √2 is irrational?
A: Suppose √2 = a/b where a and b are integers, b ≠ 0, with no common factor other than 1.
Q: How is "if n² is even then n is even" usually proved?
A: By its contrapositive: if n = 2k + 1 then n² = 2(2k² + 2k) + 1 is odd.
Q: In the √2 proof, what exactly is contradicted?
A: That a and b have no common factor: both turn out to be even.
Q: In Euclid's proof, what number is constructed?
A: N = p₁p₂…pₙ + 1, the product of all the listed primes plus one.
Q: Is p₁p₂…pₙ + 1 always prime? Give the standard example.
A: No. 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031 = 59 × 509.
Q: What is the negation of "if A then B"?
A: A and not B.
Q: How do you prove log₂ 3 is irrational?
A: Suppose log₂ 3 = p/q with p, q positive integers; then 2^p = 3^q, even equals odd, a contradiction.
Q: Why does the √2 method fail for √4?
A: From b² = k² there is no reason for b to be even; the lemma "4 divides n² implies 4 divides n" is false.
Q: What is the difference between contrapositive and contradiction for "if A then B"?
A: Contrapositive assumes not B and proves not A directly; contradiction assumes A and not B and reaches any impossibility.
Q: Which remainders can a square leave on division by 4, and why does that matter here?
A: 0 or 1; so a sum of two odd squares (remainder 2) can never be a square, and a² − 4b = 2 has no integer solutions.

# Questions
::: q mcq d1 id=pbc-01 sec=1
Why does deducing a contradiction from "suppose $P$ is false" prove that $P$ is true?
- [ ] Because a contradiction shows the deduction contained an arithmetic error.
- [x] Because $P$ is either true or false, and correct reasoning from a true assumption cannot reach an impossibility, so "$P$ is false" cannot be true.
- [ ] Because two negatives make a positive.
- [ ] Because it shows $P$ is true in at least one case.
- [ ] Because the contradiction is itself a counterexample to $P$.
--- explanation
The method relies on the law of the excluded middle (true or false, no third option) and the fact that valid reasoning preserves truth. It does not show an arithmetic error, and it proves $P$ in every case, not one.
:::

::: q mcq d2 id=pbc-02 sec=1 kind=detail
Which logical principle says that every statement is either true or false, with no third option?
- [ ] The law of non-contradiction
- [x] The law of the excluded middle
- [ ] De Morgan's law
- [ ] The contrapositive law
- [ ] The principle of induction
--- explanation
The excluded middle says $P$ or not $P$. Non-contradiction says not both; De Morgan's laws negate "and" and "or"; induction is a different proof method.
:::

::: q mcq d2 id=pbc-03 sec=2
Which is the correct opening assumption for a proof by contradiction that "there are infinitely many primes"?
- [ ] Suppose there are no primes.
- [ ] Suppose every number is prime.
- [x] Suppose there are only finitely many primes, $p_1, p_2, \ldots, p_n$.
- [ ] Suppose there are infinitely many composite numbers.
- [ ] Suppose $p_1 p_2 \cdots p_n + 1$ is prime.
--- explanation
The negation of "infinitely many" is "finitely many", and naming the list is what the proof uses. The other options negate different statements or assume something the proof does not need.
:::

::: q mcq d2 id=pbc-04 sec=2
To prove "if $n^3$ is odd then $n$ is odd" by contradiction, what should you assume?
- [ ] $n^3$ is even and $n$ is even.
- [ ] If $n^3$ is odd then $n$ is even.
- [x] $n^3$ is odd and $n$ is even.
- [ ] $n^3$ is even and $n$ is odd.
- [ ] $n$ is odd.
--- explanation
The negation of "if $A$ then $B$" is "$A$ and not $B$". The second option is an implication, not a negation; assuming $n$ odd is the conclusion itself.
:::

::: q mcq d3 id=pbc-05 sec=2
For positive reals $a$ and $b$, a student wants to prove by contradiction that "if $ab > 25$ then $a > 5$ or $b > 5$". Which assumption is correct?
- [ ] $ab \le 25$ and $a \le 5$ and $b \le 5$
- [ ] $ab > 25$ and ($a \le 5$ or $b \le 5$)
- [x] $ab > 25$ and $a \le 5$ and $b \le 5$
- [ ] $ab > 25$ and $a > 5$ and $b > 5$
- [ ] $ab \le 25$ or $a > 5$
--- explanation
Negate the implication to "$A$ and not $B$", and negate "$a > 5$ or $b > 5$" to "$a \le 5$ and $b \le 5$". Then $ab \le 25$, contradicting $ab > 25$.
:::

::: q mcq d2 id=pbc-06 sec=3
Why is "if $n^2$ is even then $n$ is even" usually proved via its contrapositive?
- [ ] Because the statement is false and the contrapositive is true.
- [x] Because "$n$ is odd" gives the usable form $n = 2k + 1$, while "$n^2$ is even" gives no easy handle on $n$.
- [ ] Because the contrapositive is a stronger statement.
- [ ] Because contrapositive proofs do not need a conclusion.
- [ ] Because mark schemes forbid direct proofs.
--- explanation
A statement and its contrapositive are equivalent, so proving either works; the contrapositive is chosen because its hypothesis is easy to write algebraically.
:::

::: q mcq d2 id=pbc-07 sec=3 kind=detail
Which of these statements is **false**?
- [ ] If $n^2$ is even then $n$ is even.
- [ ] If $n^2$ is a multiple of 3 then $n$ is a multiple of 3.
- [x] If $n^2$ is a multiple of 4 then $n$ is a multiple of 4.
- [ ] If $n^2$ is a multiple of 5 then $n$ is a multiple of 5.
- [ ] If $n$ is odd then $n^2$ is odd.
--- explanation
$n = 2$ gives $n^2 = 4$, a multiple of 4, while 2 is not. The lemma holds for primes (2, 3, 5) but not for 4.
:::

::: q mcq d2 id=pbc-08 sec=4
In the proof that $\sqrt 2$ is irrational, why is it assumed that $a$ and $b$ have no common factor?
- [ ] Because $\sqrt 2$ is prime.
- [ ] Because otherwise $a^2 = 2b^2$ would be false.
- [x] Because every rational number can be written in lowest terms, and the contradiction is that $a$ and $b$ are both even.
- [ ] Because $a$ and $b$ must both be odd.
- [ ] It is not needed; it is just tradition.
--- explanation
The assumption is legitimate (any fraction can be cancelled to lowest terms) and essential (it is what the evenness of both $a$ and $b$ contradicts). Without it the conclusion "both even" is not impossible.
:::

::: q mcq d3 id=pbc-09 sec=4
A student "proves" $\sqrt 4$ is irrational: "Suppose $\sqrt 4 = \tfrac{a}{b}$ in lowest terms. Then $a^2 = 4b^2$, so $a$ is even, $a = 2k$. Then $4k^2 = 4b^2$, so $b^2 = k^2$, so $b$ is even. Contradiction." Which line is wrong?
- [ ] Assuming lowest terms
- [ ] $a^2 = 4b^2$
- [ ] $a$ is even
- [x] "so $b$ is even": $b^2 = k^2$ gives no reason for $b$ to be even
- [ ] There is no error; $\sqrt 4$ is irrational
--- explanation
From $b^2 = k^2$ nothing forces $b$ to be even, and indeed $\sqrt 4 = \tfrac21$ with $b = 1$. The earlier lines are correct.
:::

::: q mcq d2 id=pbc-10 sec=4 kind=detail
In the proof that $\sqrt 2$ is irrational, after showing $a = 2k$, which equation follows?
- [ ] $a^2 = 4b^2$
- [x] $b^2 = 2k^2$
- [ ] $b = 2k$
- [ ] $k^2 = 2b^2$
- [ ] $a^2 = 2k^2$
--- explanation
$(2k)^2 = 2b^2$ gives $4k^2 = 2b^2$, so $b^2 = 2k^2$, which shows $b^2$ is even.
:::

::: q mcq d2 id=pbc-11 sec=5
Assuming $\log_2 3 = \tfrac{p}{q}$ with $p$, $q$ positive integers, which equation leads to the contradiction?
- [ ] $2p = 3q$
- [x] $2^p = 3^q$
- [ ] $p^2 = 3q^2$
- [ ] $3^p = 2^q$
- [ ] $p \log 2 = q$
--- explanation
$2^{p/q} = 3$, and raising to the power $q$ gives $2^p = 3^q$: an even number equals an odd number. The other equations do not follow.
:::

::: q mcq d2 id=pbc-12 sec=5
Which statement is true for every rational $r$ and irrational $x$?
- [ ] $rx$ is irrational.
- [x] $r + x$ is irrational.
- [ ] $\dfrac{x}{r}$ is irrational.
- [ ] $x^2$ is irrational.
- [ ] $r - x$ is rational.
--- explanation
If $r + x = s$ were rational, $x = s - r$ would be rational. The first and third fail for $r = 0$ ($0 \cdot x = 0$, and $\tfrac{x}{0}$ is undefined); $x = \sqrt 2$ gives $x^2 = 2$; $r - x$ is irrational by the same argument as $r + x$.
:::

::: q mcq d2 id=pbc-13 sec=6
In Euclid's proof, $N = p_1 p_2 \cdots p_n + 1$. Which statement about $N$ is the correct step?
- [ ] $N$ is prime.
- [ ] $N$ is even.
- [x] $N$ has a prime factor, and dividing $N$ by any $p_i$ leaves remainder 1, so that factor is not any $p_i$.
- [ ] $N$ is divisible by $p_n$.
- [ ] $N$ is the next prime after $p_n$.
--- explanation
$N$ need not be prime ($30031 = 59 \times 509$) and need not be the next prime; it is odd when 2 is in the list. Only "it has a prime factor not on the list" is guaranteed.
:::

::: q numeric d2 id=pbc-14 sec=6 kind=detail answer=59 tol=0
$2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031$ is not prime. What is its smallest prime factor?
--- explanation
$30031 = 59 \times 509$. Neither factor is among 2, 3, 5, 7, 11, 13, as Euclid's argument predicts.
:::

::: q numeric d2 id=pbc-15 sec=6 kind=detail answer=13 tol=0
Euclid's construction applied to the list $\{2, 3, 7, 43\}$ gives $N = 1807$. What is the smallest prime factor of 1807?
--- explanation
$2 \times 3 \times 7 \times 43 + 1 = 1807 = 13 \times 139$, so the smallest prime factor is 13, a prime missing from the list.
:::

::: q mcq d2 id=pbc-16 sec=7
To prove "there is no smallest positive rational number" by contradiction, after assuming $r$ is the smallest, what is the best next step?
- [ ] Show $r$ is irrational.
- [x] Note that $\tfrac{r}{2}$ is a positive rational smaller than $r$.
- [ ] Note that $r + 1$ is rational.
- [ ] Write $r = \tfrac{a}{b}$ in lowest terms and show $a$, $b$ are even.
- [ ] Check $r = \tfrac12$, $\tfrac13$, $\tfrac14$.
--- explanation
$\tfrac{r}{2}$ is rational, positive and less than $r$, contradicting minimality. $r + 1$ is larger, so no contradiction; checking examples is not a proof.
:::

::: q mcq d3 id=pbc-17 sec=7
For positive reals with $ab = 50$, a proof by contradiction shows $a \le \sqrt{50}$ or $b \le \sqrt{50}$. Which deduction from the assumption gives the contradiction?
- [ ] $a + b > 2\sqrt{50}$, so $ab > 50$.
- [x] $a > \sqrt{50}$ and $b > \sqrt{50}$ give $ab > 50$.
- [ ] $a > \sqrt{50}$ gives $b > \sqrt{50}$.
- [ ] $a \le \sqrt{50}$ and $b \le \sqrt{50}$ give $ab \le 50$.
- [ ] $a^2 + b^2 \ge 2ab = 100$.
--- explanation
The negation of the conclusion is "$a > \sqrt{50}$ and $b > \sqrt{50}$", and multiplying positive inequalities gives $ab > 50$, contradicting $ab = 50$. The first option's step from a sum to a product is invalid; the fourth uses the conclusion rather than its negation.
:::

::: q mcq d2 id=pbc-18 sec=8
For "if $A$ then $B$", what does a proof by contrapositive assume?
- [ ] $A$
- [x] not $B$, aiming to prove not $A$
- [ ] $A$ and not $B$, aiming for any impossibility
- [ ] $B$, aiming to prove $A$
- [ ] not $A$, aiming to prove not $B$
--- explanation
The contrapositive "not $B \Rightarrow$ not $A$" is proved directly. Assuming $A$ and not $B$ is contradiction; "$B \Rightarrow A$" is the converse; "not $A \Rightarrow$ not $B$" is the inverse, which is equivalent to the converse, not the original.
:::

::: q mcq d2 id=pbc-19 sec=8
Which statement is most naturally proved by contradiction rather than by a direct proof?
- [ ] The sum of two odd numbers is even.
- [ ] $x^2 - 4x + 5 > 0$ for all real $x$.
- [x] $\sqrt 5$ is irrational.
- [ ] $n^3 - n$ is a multiple of 6 for every integer $n$.
- [ ] The product of two consecutive integers is even.
--- explanation
"Irrational" is a statement that something does not exist (no fraction equals $\sqrt 5$), the classic case for contradiction. The others have direct proofs by algebra, completing the square or factorising.
:::

::: q mcq d2 id=pbc-20 sec=9 kind=detail
In a typical mark scheme for "Prove by contradiction that $\sqrt 2$ is irrational", which item usually earns the **first** mark?
- [ ] Stating $\sqrt 2 \approx 1.414$
- [x] The assumption $\sqrt 2 = \tfrac{a}{b}$ with $a$, $b$ integers having no common factors
- [ ] Squaring to get $2 = \tfrac{a^2}{b^2}$
- [ ] Concluding that $\sqrt 2$ is irrational
- [ ] Drawing a number line
--- explanation
The first mark (often B1) is for the correct assumption, stated fully; the last is for naming the contradiction and concluding.
:::

::: q mcq d3 id=pbc-21 sec=9
A student writes: "Assume $\sqrt 2$ is rational, $\sqrt 2 = \tfrac{a}{b}$ with no common factors. Then $a^2 = 2b^2$, so $a$ and $b$ are both even, which is a contradiction." What is the main weakness?
- [ ] The assumption is wrong.
- [ ] $a^2 = 2b^2$ does not follow.
- [x] The deduction that $b$ is even is skipped: it needs $a = 2k$, then $b^2 = 2k^2$; also "integers" is missing from the assumption.
- [ ] The conclusion should be that $\sqrt 2$ is rational.
- [ ] Nothing: this is a full-mark answer.
--- explanation
From $a^2 = 2b^2$ alone you can deduce $a$ is even, not $b$. The step $b^2 = 2k^2$ is a method mark, and the assumption must say $a$, $b$ are integers. The answer also needs a final "hence $\sqrt 2$ is irrational".
:::

::: q written d2 id=pbc-22 sec=5 marks=5
Prove by contradiction that $\sqrt 6$ is irrational. You may use without proof that if $n^2$ is even then $n$ is even.
--- markscheme
- B1 Assumes $\sqrt 6 = \tfrac{a}{b}$ with $a$, $b$ integers, $b \ne 0$, having no common factor other than 1.
- M1 Squares to obtain $a^2 = 6b^2$ and deduces $a^2$ is even, so $a$ is even.
- M1 Substitutes $a = 2k$ to obtain $4k^2 = 6b^2$, that is, $2k^2 = 3b^2$.
- A1 Deduces $3b^2$ is even, so $b^2$ is even (3 is odd), so $b$ is even.
- A1 States the contradiction (2 is a common factor of $a$ and $b$) and concludes $\sqrt 6$ is irrational.
--- model
Assume, for contradiction, that $\sqrt 6$ is rational, so $\sqrt 6 = \tfrac{a}{b}$ where $a$ and $b$ are integers, $b \ne 0$, with no common factor other than 1. Squaring, $a^2 = 6b^2 = 2(3b^2)$, so $a^2$ is even, and hence $a$ is even. Write $a = 2k$ with $k$ an integer. Then $4k^2 = 6b^2$, so $2k^2 = 3b^2$. So $3b^2$ is even. Since 3 is odd, if $b^2$ were odd then $3b^2$ would be odd; so $b^2$ is even, and hence $b$ is even. Then $a$ and $b$ have the common factor 2, contradicting the assumption. Hence $\sqrt 6$ is irrational. $\blacksquare$
--- explanation
An alternative uses the lemma for 3: $a^2 = 6b^2$ makes $a^2$ a multiple of 3, so $a = 3k$, then $3k^2 = 2b^2$ makes $b$ a multiple of 3. Either prime gives the contradiction.
:::

::: q written d3 id=pbc-23 sec=7 marks=5
Prove by contradiction that there are no integers $x$ and $y$ such that $x^2 - y^2 = 6$.
--- markscheme
- B1 Assumes there exist integers $x$, $y$ with $x^2 - y^2 = 6$.
- M1 Factorises: $(x - y)(x + y) = 6$.
- M1 Observes that $x - y$ and $x + y$ differ by $2y$ (or sum to $2x$), so they have the same parity.
- A1 Both odd gives an odd product; both even gives a multiple of 4; 6 is even and not a multiple of 4.
- A1 States the contradiction and concludes no such integers exist.
--- model
Assume, for contradiction, that there are integers $x$ and $y$ with $x^2 - y^2 = 6$. Then $(x - y)(x + y) = 6$. The factors satisfy $(x + y) - (x - y) = 2y$, which is even, so $x - y$ and $x + y$ are both even or both odd. If both are odd, their product is odd, but 6 is even. If both are even, say $2m$ and $2n$, their product is $4mn$, a multiple of 4, but 6 is not a multiple of 4. Either case is a contradiction. Hence there are no integers $x$ and $y$ with $x^2 - y^2 = 6$. $\blacksquare$
--- explanation
A remainder argument also works: squares leave 0 or 1 on division by 4, so $x^2 - y^2$ leaves 0, 1 or 3 (that is, $-1$), never 2, while 6 leaves 2. The same reasoning shows no number of the form $4k + 2$ is a difference of two squares.
:::

::: q written d2 id=pbc-24 sec=6 marks=4
Prove that there are infinitely many prime numbers. You may use that every integer greater than 1 has a prime factor.
--- markscheme
- B1 Assumes there are finitely many primes and lists them, $p_1, \ldots, p_n$.
- M1 Considers $N = p_1 p_2 \cdots p_n + 1$.
- M1 Argues that $N$ has a prime factor $q$, which must be some $p_i$, so $q$ divides $N - p_1 \cdots p_n = 1$ (or: each $p_i$ leaves remainder 1 when dividing $N$).
- A1 States the contradiction (no prime divides 1, or $N$ has a prime factor not in the list) and concludes there are infinitely many primes. Do not award if the answer claims $N$ is prime.
--- model
Assume, for contradiction, that there are only finitely many primes, $p_1, p_2, \ldots, p_n$. Let $N = p_1 p_2 \cdots p_n + 1$. Then $N > 1$, so $N$ has a prime factor $q$. Since the list contains every prime, $q = p_i$ for some $i$, so $q$ divides $p_1 p_2 \cdots p_n$. As $q$ also divides $N$, it divides $N - p_1 p_2 \cdots p_n = 1$. No prime divides 1, which is a contradiction. Hence there are infinitely many primes. $\blacksquare$
--- explanation
The final mark is withheld for "$N$ is prime", which is not justified (30031 is the standard counterexample).
:::

::: q written d2 id=pbc-25 sec=5 marks=3
Prove by contradiction that if $x$ is irrational then $\dfrac{1}{x}$ is irrational.
--- markscheme
- B1 Assumes $x$ is irrational and $\tfrac1x$ is rational, $\tfrac1x = \tfrac{a}{b}$ with $a$, $b$ integers, $b \ne 0$.
- M1 Notes $a \ne 0$ (since $\tfrac1x \ne 0$) and deduces $x = \tfrac{b}{a}$.
- A1 States that $x$ is then rational, contradicting its irrationality, and concludes.
--- model
Assume, for contradiction, that $x$ is irrational and $\tfrac1x$ is rational, so $\tfrac1x = \tfrac{a}{b}$ with $a$, $b$ integers and $b \ne 0$. Since $\tfrac1x \ne 0$, $a \ne 0$. Then $x = \tfrac{b}{a}$, a ratio of integers with non-zero denominator, so $x$ is rational. This contradicts $x$ being irrational. Hence $\tfrac1x$ is irrational. $\blacksquare$
--- explanation
The check $a \ne 0$ is the detail most often missed: without it, $\tfrac{b}{a}$ might not exist.
:::
