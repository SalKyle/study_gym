---
id: uni.mathematics-for-cs-mit-6-1200-st.proof-methods-and-well-ordering
title: Proof methods and well-ordering
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Write propositions and predicates precisely, use the quantifiers "for all" ($\forall$) and "there exists" ($\exists$), and negate quantified statements correctly.
- Choose between direct proof, proof by cases, proof by contrapositive and proof by contradiction, and write each to university standard.
- Prove the classic results: $\sqrt{2}$ is irrational, there are infinitely many primes, and $\log_2 3$ is irrational.
- Distinguish constructive and non-constructive existence proofs, and prove uniqueness claims.
- State the well-ordering principle, use the standard well-ordering proof template, and apply it to lowest terms, prime factorisation and postage problems.
- Explain the relationship between well-ordering and induction, and decide which to use.

# Prerequisites
- The TMUA logic lessons (*If A then B*, *Converse*, *Contrapositive*) and the A-level lesson *Proof by deduction and exhaustion*.
- Proof by induction (Further Mathematics).
- Basic number theory: divisibility, primes, and the fact that a prime dividing a product divides one of the factors (used once below and proved in a later lesson).

# Why proof is the first thing university computer science teaches
MIT's Mathematics for Computer Science (6.1200, formerly 6.042) and Stanford's CS103 both begin with proofs, before graphs, counting or probability. Cambridge's Part IA Discrete Mathematics does the same. The reason is that computer science makes claims that testing cannot settle.

A sorting algorithm is claimed to work on **every** input, of which there are infinitely many. A cryptographic protocol is claimed to be secure against **every** attacker. A compiler optimisation is claimed to preserve the meaning of **every** program. Tests check finitely many cases; proofs cover them all. When the stakes are high (aircraft control software, chip designs, cryptographic libraries) engineers use proofs, sometimes checked by computer, precisely because testing is not enough. Even when you never write a formal proof at work, the habit of asking "is this true in every case, and why?" is what separates code that happens to work from code you can trust.

University proofs differ from A-level ones in three ways.

- **Precision of statements.** Claims are written with explicit quantifiers and defined terms. "Every even number is the sum of two primes" becomes "for every even integer $n > 2$ there exist primes $p$ and $q$ with $n = p + q$", and the difference matters when you try to prove or refute it.
- **Choice of method.** You are expected to choose a method that fits, and to say which one you are using.
- **Writing quality.** Proofs are marked for clarity as well as correctness. MIT's guidance, for example, asks students to state the game plan, keep a linear flow, use complete sentences, and avoid excessive symbolism. A correct idea presented as a jumble of symbols can lose most of the marks.

This lesson collects the methods, then introduces the **well-ordering principle**, which MIT presents early as a proof technique in its own right and which explains why induction works.

Pause and predict: is "for every real number $x$ there is a real number $y$ with $y > x$" the same claim as "there is a real number $y$ such that for every real number $x$, $y > x$"? Decide which is true.

# Propositions, predicates and quantifiers
A **proposition** is a statement that is either true or false: "$7$ is prime", "$2 + 2 = 5$". A **predicate** is a statement with variables, which becomes a proposition when values are supplied: $P(n)$: "$n$ is prime" is a predicate; $P(7)$ is a true proposition and $P(8)$ is a false one.

Two **quantifiers** turn predicates into propositions.

- **Universal**: $\forall x \in S.\ P(x)$, "for all $x$ in $S$, $P(x)$". True if $P(x)$ holds for every element of $S$.
- **Existential**: $\exists x \in S.\ P(x)$, "there exists $x$ in $S$ such that $P(x)$". True if $P(x)$ holds for at least one element.

**The order of quantifiers matters.** This is the opening prediction.

- $\forall x \in \mathbb{R}.\ \exists y \in \mathbb{R}.\ y > x$: for each $x$ you may choose a $y$ that depends on $x$ (such as $x + 1$). **True.**
- $\exists y \in \mathbb{R}.\ \forall x \in \mathbb{R}.\ y > x$: a single $y$ must beat every $x$, including $x = y$. **False.**

A way to think of it is as a game. In $\forall x\, \exists y$, your opponent picks $x$ first and you reply with $y$. In $\exists y\, \forall x$, you must commit to $y$ first and then your opponent picks any $x$. Reversing the order hands your opponent the advantage.

**Negating quantified statements.** The rules are:

$$\neg\, \forall x.\ P(x) \;\equiv\; \exists x.\ \neg P(x), \qquad \neg\, \exists x.\ P(x) \;\equiv\; \forall x.\ \neg P(x).$$

"Not everything is P" means "something is not P"; "nothing is P" means "everything is not P". To negate a statement with several quantifiers, push the negation inwards one quantifier at a time, flipping each one, and negate the predicate at the end:

$$\neg\, \forall x\, \exists y.\ P(x, y) \;\equiv\; \exists x\, \neg \exists y.\ P(x, y) \;\equiv\; \exists x\, \forall y.\ \neg P(x, y).$$

This is not just symbol-pushing. It tells you exactly what a counterexample must look like. To refute "every $x$ has a $y$ with $P$", you must find one $x$ for which **no** $y$ works, and you must show that no $y$ works, not merely that a few do not.

**Implication inside quantifiers.** Statements like "every prime greater than 2 is odd" are universal implications: $\forall n \in \mathbb{Z}.\ (n \text{ prime} \wedge n > 2) \Rightarrow n \text{ odd}$. The negation is $\exists n.\ n \text{ prime} \wedge n > 2 \wedge n \text{ even}$: an existential conjunction, exactly as in the TMUA lessons.

**English hides quantifiers.** Ordinary language is careless about them, and translating it precisely is a skill in itself. Watch these words.

- **"A" and "an"** can mean "every" or "some". "A prime greater than 2 is odd" means every such prime; "a prime divides 12" means some prime does.
- **"Any"** usually means "every" ("any integer squared is non-negative"), but in a question or after "not" it often means "some": "is there any even prime?" asks whether one exists, and "it is not true that any square is negative" means no square is.
- **"Only"** reverses the direction of an implication, as in the TMUA lessons: "only primes have exactly two divisors" means every number with exactly two divisors is prime.
- **Implicit "for all"**. "If $n$ is even then $n^2$ is even" is a claim about every integer $n$, even though no quantifier is written. Most theorems are like this.

A good habit, recommended in Stanford's CS103, is to rewrite any statement you are asked to prove in symbols, with every quantifier and its domain explicit, before deciding on a method. The symbolic form tells you what to assume, what to show, and what a counterexample would look like. For example, "every integer greater than 1 has a prime factor" becomes $\forall n \in \mathbb{Z}.\ n > 1 \Rightarrow \exists p.\ p \text{ prime} \wedge p \mid n$; so a direct proof begins "let $n$ be an integer greater than 1" and must end by exhibiting (or proving the existence of) a suitable $p$.

# Direct proof and proof by cases
**Direct proof.** To prove $P \Rightarrow Q$, assume $P$ and deduce $Q$. To prove $\forall x \in S.\ P(x)$, let $x$ be an **arbitrary** element of $S$ and prove $P(x)$ using only the fact that $x \in S$. The word "arbitrary" carries the proof: because nothing special was assumed about $x$, the argument works for every element.

A university-standard example. **Theorem.** If $a$ divides $b$ and $b$ divides $c$, then $a$ divides $c$ (for integers $a, b, c$).

*Proof.* Assume $a \mid b$ and $b \mid c$. By definition of divisibility there are integers $k$ and $m$ with $b = ka$ and $c = mb$. Substituting, $c = m(ka) = (mk)a$. Since $mk$ is an integer, $a \mid c$. $\blacksquare$

Notice the shape: assumptions stated, definitions unpacked into equations, algebra, definition repacked, conclusion. Most direct proofs about divisibility, parity and inequalities look like this.

**Proof by cases.** If every situation falls into one of finitely many cases, prove the claim in each. The cases must be **exhaustive**. A neat example shows that cases can also be chosen cleverly rather than by parity.

**Theorem.** Among any six people, there are three who all know each other or three who are all strangers (assuming "knowing" is mutual).

*Proof.* Pick one person, $A$. Of the other five, either at least three know $A$ or at least three do not (if at most two knew $A$ and at most two did not, there would be at most four others). **Case 1:** at least three, say $B, C, D$, know $A$. If any two of $B, C, D$ know each other, those two together with $A$ are three mutual acquaintances. If no two of them know each other, $B, C, D$ are three mutual strangers. **Case 2:** at least three do not know $A$. The same argument with "know" and "do not know" swapped gives three mutual strangers or three mutual acquaintances. The cases are exhaustive, so the theorem holds. $\blacksquare$

This is the smallest case of **Ramsey theory**: in a large enough structure, order is unavoidable. (Five people are not enough: arrange them in a circle where each knows only their two neighbours.)

# Proof by contradiction
To prove $P$ by contradiction, assume $\neg P$ and deduce something false: a statement and its negation, or a fact known to be false. Then $\neg P$ cannot hold, so $P$ does. In symbols, $(\neg P \Rightarrow \text{false})$ is logically equivalent to $P$.

::: viz truthtable vars=P,Q | Why contradiction is valid. Column 1 says "not P implies a contradiction (Q and not Q)". It agrees with column 2, P itself, in every row: proving the first proves the second.
not P -> (Q and not Q)
P
:::

Contradiction is the natural method when the statement is **negative** ("there is no…", "is irrational", "is infinite"), because assuming its negation gives you something concrete to work with: an object that exists, a fraction, a finite list.

**Theorem.** $\sqrt{2}$ is irrational.

*Proof.* Suppose, for contradiction, that $\sqrt{2}$ is rational. Then $\sqrt{2} = a/b$ for integers $a, b$ with $b \ne 0$, and we may take the fraction in **lowest terms**, so that $a$ and $b$ have no common factor greater than 1. Squaring, $2b^2 = a^2$, so $a^2$ is even, so $a$ is even (if $a$ were odd, $a^2$ would be odd: the contrapositive argument from the TMUA lesson). Write $a = 2c$. Then $2b^2 = 4c^2$, so $b^2 = 2c^2$, so $b^2$ is even and $b$ is even. Now $a$ and $b$ are both even, so 2 is a common factor, contradicting lowest terms. Hence $\sqrt{2}$ is irrational. $\blacksquare$

The step "we may take the fraction in lowest terms" deserves a proof of its own, and the well-ordering principle provides one later in this lesson.

**Theorem (Euclid).** There are infinitely many primes.

*Proof.* Suppose, for contradiction, that there are finitely many primes, $p_1, p_2, \ldots, p_n$. Let $N = p_1 p_2 \cdots p_n + 1$. Then $N > 1$, so $N$ has at least one prime factor $q$ (every integer greater than 1 does; this too is proved by well-ordering below). But $q$ must be one of the $p_i$, and each $p_i$ divides $p_1 \cdots p_n$, so if $q$ also divided $N$ it would divide $N - p_1 \cdots p_n = 1$, which is impossible. So $q$ is a prime not on the list, contradicting the assumption that the list contained all primes. $\blacksquare$

A common misreading is that $N$ itself is prime. It need not be: $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$. The proof only needs $N$ to have a prime factor missing from the list.

**Theorem.** $\log_2 3$ is irrational.

*Proof.* Suppose $\log_2 3 = a/b$ with positive integers $a, b$ (it is positive, since $3 > 1$). Then $2^{a/b} = 3$, so $2^a = 3^b$. The left side is even and the right side is odd, since $a \ge 1$. Contradiction. $\blacksquare$

**Contradiction versus contrapositive.** To prove $P \Rightarrow Q$ by contradiction, you assume $P$ **and** $\neg Q$ and derive any falsehood. By contrapositive, you assume $\neg Q$ and derive $\neg P$ specifically. If your contradiction is exactly "$\neg P$, but we assumed $P$", you have really written a contrapositive proof, and it is cleaner to present it that way. Use contradiction when the falsehood you reach is something else (lowest terms violated, an even number equal to an odd one).

**A warning.** A proof by contradiction that contains an algebra error will "succeed" anyway, because from a false assumption plus a mistake you can derive anything. Check contradiction proofs with special care, and prefer a direct proof when one is available.

# Existence and uniqueness
**Constructive existence.** To prove $\exists x.\ P(x)$, the most convincing proof exhibits a specific $x$ and checks $P(x)$. "There is a prime between 90 and 100": 97 is prime. Constructive proofs are what computer scientists usually want, because they correspond to algorithms: a proof that a solution exists that also tells you how to find it.

**Non-constructive existence.** Sometimes you can prove something exists without saying which. The classic example:

**Theorem.** There exist irrational numbers $a$ and $b$ such that $a^b$ is rational.

*Proof.* Consider $\sqrt{2}^{\sqrt{2}}$. Either it is rational or it is irrational. **Case 1:** rational. Then take $a = b = \sqrt{2}$, both irrational, and $a^b$ is rational. **Case 2:** irrational. Then take $a = \sqrt{2}^{\sqrt{2}}$ and $b = \sqrt{2}$. Both are irrational, and
$$a^b = \left(\sqrt{2}^{\sqrt{2}}\right)^{\sqrt{2}} = \sqrt{2}^{\sqrt{2} \cdot \sqrt{2}} = \sqrt{2}^2 = 2,$$
which is rational. In either case suitable $a$ and $b$ exist. $\blacksquare$

The proof does not tell you which case holds. (In fact $\sqrt{2}^{\sqrt{2}}$ is irrational, by the Gelfond–Schneider theorem of 1934, but that is far harder.) Some mathematicians, and the logic underlying many proof assistants used in computer science, do not accept such proofs as fully satisfactory, precisely because they give no way to compute the witness.

**Uniqueness.** To prove "there is exactly one $x$ with $P(x)$", prove two things: **existence** (some $x$ satisfies $P$) and **uniqueness** (if $x$ and $y$ both satisfy $P$, then $x = y$). For example, the additive identity in the integers is unique: if $0$ and $0'$ both satisfy $n + 0 = n$ and $n + 0' = n$ for all $n$, then $0 = 0 + 0' = 0'$ (using each property once). Uniqueness proofs almost always take this form: assume two, show they are equal.

# The well-ordering principle
**The well-ordering principle (WOP).** Every non-empty set of non-negative integers has a smallest element.

This sounds too obvious to need stating, and that is its strength: it is easy to believe, and it is surprisingly powerful. Note what it does **not** say.

- It is false for the integers $\mathbb{Z}$: the set of negative integers has no smallest element.
- It is false for the non-negative rationals: the set $\{1, \tfrac12, \tfrac13, \tfrac14, \ldots\}$ has no smallest element (its greatest lower bound, 0, is not in the set), and neither does the set of positive rationals.
- It is false for the non-negative reals for the same reason.

What makes the natural numbers special is that you cannot go down forever: any descending sequence $n_1 > n_2 > n_3 > \cdots$ of non-negative integers must stop. This "no infinite descent" idea goes back to Fermat, who used it to prove that certain equations have no solutions in positive integers.

The WOP is used to prove statements of the form "$P(n)$ holds for every non-negative integer $n$" by contradiction, using a fixed template.

# The well-ordering proof template
To prove $\forall n \in \mathbb{N}.\ P(n)$ using the WOP:

1. **Define the set of counterexamples**: $C = \{n \in \mathbb{N} : P(n) \text{ is false}\}$.
2. **Assume, for contradiction, that $C$ is non-empty.**
3. **By the WOP, $C$ has a smallest element**, $m$. So $P(m)$ is false, and $P(k)$ is true for every $k < m$ (otherwise $k$ would be a smaller counterexample).
4. **Reach a contradiction**, usually by using the truth of $P$ at smaller values to show $P(m)$ is true after all, or by constructing a counterexample smaller than $m$.
5. **Conclude** that $C$ is empty, so $P(n)$ holds for every $n$.

The template is worth following literally at first, because it guarantees that you have used the minimality of $m$, which is where all the power lies.

Here is a first example, a sum formula you have proved by induction, now by well-ordering.

**Theorem.** For all $n \in \mathbb{N}$, $\sum_{i=0}^{n} i = \tfrac12 n(n+1)$.

*Proof.* Let $C$ be the set of $n$ for which the formula fails, and suppose $C$ is non-empty. Let $m$ be its least element. The formula holds for $n = 0$ (both sides are 0), so $m > 0$, and then $m - 1 \in \mathbb{N}$ is not in $C$ (it is smaller than $m$). So $\sum_{i=0}^{m-1} i = \tfrac12 (m-1)m$. Adding $m$ to both sides, $\sum_{i=0}^{m} i = \tfrac12(m-1)m + m = \tfrac12 m(m + 1)$, so the formula holds for $m$, contradicting $m \in C$. Hence $C$ is empty. $\blacksquare$

You can see the induction hiding inside: the base case rules out $m = 0$, and the "step" from $m - 1$ to $m$ provides the contradiction. That is no accident, as the section on induction explains.

# Well-ordering in action
The WOP shines when the natural "smaller case" is not simply $n - 1$.

**Lowest terms.** *Every positive rational number can be written as $a/b$ with positive integers $a, b$ having no common factor greater than 1.*

*Proof.* Let $q > 0$ be rational. The set $S = \{b \in \mathbb{Z}^+ : q = a/b \text{ for some positive integer } a\}$ is non-empty (because $q$ is rational), so by the WOP it has a least element $b_0$; write $q = a_0 / b_0$. Suppose, for contradiction, that $a_0$ and $b_0$ have a common factor $d > 1$. Then $q = (a_0/d) / (b_0/d)$, where $b_0/d$ is a positive integer smaller than $b_0$, and $b_0/d \in S$. This contradicts the minimality of $b_0$. So $a_0/b_0$ is in lowest terms. $\blacksquare$

This closes the gap in the proof that $\sqrt{2}$ is irrational.

**Prime factorisation (existence).** *Every integer $n > 1$ is a product of primes* (a prime itself counting as a product of one prime).

::: viz steps | A well-ordering proof that every integer greater than 1 is a product of primes. Step through the template.
**Set up the counterexamples.** Let $C$ be the set of integers $n > 1$ that **cannot** be written as a product of primes. Suppose, for contradiction, that $C$ is non-empty.
--- step
**Take the smallest.** By the well-ordering principle, $C$ has a least element $m$. So $m$ is not a product of primes, but every integer $k$ with $1 < k < m$ **is** a product of primes.
--- step
**$m$ is not prime.** If $m$ were prime, it would be a product of one prime, so it would not be in $C$. So $m$ is composite: $m = ab$ for integers $a, b$ with $1 < a, b < m$.
--- step
**Use the smaller cases.** Since $a$ and $b$ are greater than 1 and smaller than $m$, neither is in $C$. So $a = p_1 \cdots p_r$ and $b = q_1 \cdots q_s$ for primes $p_i, q_j$.
--- step
**Contradiction.** Then $m = ab = p_1 \cdots p_r q_1 \cdots q_s$ is a product of primes, so $m \notin C$, contradicting the choice of $m$. Hence $C$ is empty: every integer greater than 1 is a product of primes. $\blacksquare$

Notice that the smaller cases used were $a$ and $b$, not $m - 1$. This is where well-ordering (or strong induction) is needed rather than ordinary induction.
:::

(Uniqueness of the factorisation, the **fundamental theorem of arithmetic**, needs more: the fact that if a prime divides a product it divides one of the factors. That is proved in the number theory lesson.)

**Postage.** *Every amount of postage of 8 pence or more can be made using only 3p and 5p stamps.*

::: viz numberline from=0 to=20 int=yes x=8 | A is "n ≥ 8"; B is "n can be made from 3p and 5p stamps" (n is a multiple of 3, or 5 more than one, or 10 more than one). Step through: from 8 onwards, B always holds. Below 8, the amounts 1, 2, 4 and 7 cannot be made.
A: x >= 8
B: x % 3 = 0 or (x >= 5 and (x - 5) % 3 = 0) or (x >= 10 and (x - 10) % 3 = 0)
:::

*Proof.* Let $C$ be the set of integers $n \ge 8$ that cannot be made, and suppose $C$ is non-empty with least element $m$. Check $8 = 3 + 5$, $9 = 3 + 3 + 3$, $10 = 5 + 5$, so $m \ge 11$. Then $m - 3 \ge 8$ and $m - 3 < m$, so $m - 3 \notin C$: it can be made. Adding one 3p stamp makes $m$, contradicting $m \in C$. So $C$ is empty. $\blacksquare$

Again the useful smaller case was $m - 3$, not $m - 1$, and three base cases were needed so that $m - 3 \ge 8$ always lands in the range where the claim is asserted. (The largest amount that **cannot** be made is $7 = 3 \times 5 - 3 - 5$, an instance of the Frobenius coin problem for two coprime denominations.)

# Well-ordering and induction
Well-ordering, ordinary induction and strong induction are **equivalent**: each can be proved from the others, and any proof using one can be rewritten using another.

- **Induction from WOP.** This was the argument in the induction lesson: if induction failed, the smallest failure $m$ would have $m - 1$ succeeding, and the inductive step would force $m$ to succeed.
- **WOP from induction.** Suppose some non-empty set $S \subseteq \mathbb{N}$ had no least element. Prove by strong induction that no $n$ is in $S$: if $0, 1, \ldots, n - 1 \notin S$ and $n \in S$, then $n$ would be the least element of $S$, which does not exist; so $n \notin S$. Hence $S$ is empty, a contradiction.

**Strong induction, stated precisely.** To prove $P(n)$ for all $n \ge n_0$ by strong induction, prove:

- the base case or cases needed (often several), and
- for every $n$ beyond the base cases: **if $P(k)$ holds for all $k$ with $n_0 \le k < n$, then $P(n)$ holds**.

The only difference from ordinary induction is the hypothesis: you may assume the statement for **all** smaller values, not just the previous one. The postage proof is a strong induction with three base cases and a step that uses $P(n - 3)$; the factorisation proof is a strong induction with base case $n = 2$ (which is prime) and a step that uses $P(a)$ and $P(b)$ for the factors. Written in this form, each well-ordering proof in this lesson becomes a strong induction of the same length. The choice between them is one of presentation: well-ordering puts the emphasis on the impossible smallest counterexample, strong induction on building each case from earlier ones. Recursive algorithms, which solve a problem by solving smaller instances of any size (such as merge sort on two halves), are proved correct by strong induction on the input size.

**Which should you use?**

- Use **ordinary induction** when $P(n + 1)$ follows naturally from $P(n)$: sums, simple recurrences, loops that change one value by one step.
- Use **strong induction or well-ordering** when the smaller case you need is not $n - 1$: factorisation (factors $a, b$), postage ($n - 3$), Fibonacci (two previous terms), divide-and-conquer algorithms (half the input).
- Use **well-ordering** in particular when the argument is naturally "consider the smallest counterexample and find a smaller one", or when the object you minimise is not the variable you are proving things about (the denominator $b$ in the lowest-terms proof).

MIT's textbook introduces well-ordering before induction partly for this reason: thinking about the **least counterexample** is often the quickest way to find a proof, which can then be written in whichever form is clearest.

There is also a computational reading. Well-ordering is what guarantees that a loop or recursion terminates: if each step decreases a non-negative integer measure, there can be no infinite sequence of steps, since that would be an infinite descent. Every termination argument in programming (the OCaml lesson's "measure that decreases on each call") is an application of the WOP.

# How proof is assessed at university
In MIT 6.1200, Stanford CS103 and Cambridge Part IA, proofs are assessed through weekly problem sets, in-class problems and examinations. The marking is unusual for students used to A-level mark schemes, because there is rarely a fixed list of marks for steps: a grader asks whether the proof is **correct**, **complete** and **clear**.

**Typical tasks.**

- *Prove a statement using a named method*: "prove by contradiction that…", "use the well-ordering principle to prove…". Using a different valid method may lose marks if the question specifies one; the point of the exercise is the method.
- *Negate a quantified statement*, and then decide which version is true.
- *Find the flaw* in a supposed proof: a non-exhaustive case split, a non-constructive step treated as constructive, a "least counterexample" that was never shown to exist, or an induction whose step fails for the first value.
- *Prove existence and uniqueness* separately.
- *Choose the right method* and justify the choice.

**What graders look for**, following MIT's widely used guidance on writing proofs:

- State the method and the goal at the start ("We use the well-ordering principle. Suppose…").
- Define every variable and set before using it.
- Write in sentences, with each step justified; symbols are used for precision, not as a substitute for explanation.
- Mark the contradiction clearly ("This contradicts the minimality of $m$.").
- Finish with a clear conclusion.

Stanford's CS103 adds a useful discipline: for every proof, write down **what you are assuming** and **what you need to show** before you start. Most failed proofs fail because the writer lost track of one of these.

# Worked examples
::: example d1 | Negating a quantified statement
Write the negation of each statement in a form with no "not" in front of a quantifier, and decide which of each pair is true. ($x, y$ range over the real numbers, $n, m$ over the positive integers.)

(a) $\forall x.\ x^2 \ge 0$.
(b) $\exists n.\ \forall m.\ n \le m$.
(c) $\forall x.\ \exists y.\ xy = 1$.
--- solution
(a) Negation: $\exists x.\ x^2 < 0$. The original is true; the negation is false.

(b) Negation: $\forall n.\ \exists m.\ m < n$. The original says some positive integer is less than or equal to every positive integer: true, take $n = 1$. So the negation is false (for $n = 1$ there is no smaller positive integer).

(c) Negation: $\exists x.\ \forall y.\ xy \ne 1$. The negation is **true**: take $x = 0$, then $0 \cdot y = 0 \ne 1$ for every $y$. So the original is false. Note that to establish the negation we needed one $x$ and an argument covering **every** $y$.
:::

::: example d2 | A contradiction proof about sums
Prove that there are no integers $x$ and $y$ with $18x + 6y = 1$.
--- solution
Suppose, for contradiction, that integers $x, y$ satisfy $18x + 6y = 1$. The left side is $6(3x + y)$, a multiple of 6, while the right side, 1, is not a multiple of 6. Contradiction. So no such integers exist. $\blacksquare$

**Comment.** This is a non-existence claim, which is why contradiction is natural: assuming existence gives us actual integers to reason about. The general principle is that $ax + by$ is always a multiple of $\gcd(a, b)$, so $ax + by = c$ has integer solutions only if $\gcd(a, b)$ divides $c$ (and in fact if and only if, by Bézout's identity).
:::

::: example d2 | Existence and uniqueness
Prove that for every integer $n$ there is exactly one integer $r$ with $0 \le r < 5$ such that $n - r$ is a multiple of 5.
--- solution
**Existence.** Let $S = \{n - 5k : k \in \mathbb{Z},\ n - 5k \ge 0\}$. $S$ is non-empty (take $k$ very negative), so by the WOP it has a least element $r = n - 5k_0 \ge 0$. If $r \ge 5$, then $r - 5 = n - 5(k_0 + 1) \ge 0$ is a smaller element of $S$, contradicting minimality. So $0 \le r < 5$, and $n - r = 5k_0$ is a multiple of 5.

**Uniqueness.** Suppose $r$ and $r'$ both work, with $0 \le r, r' < 5$. Then $n - r$ and $n - r'$ are multiples of 5, so their difference $r' - r$ is a multiple of 5. But $-5 < r' - r < 5$, and the only multiple of 5 strictly between $-5$ and 5 is 0. So $r = r'$. $\blacksquare$

**Comment.** This is the division theorem for divisor 5, the basis of "remainders" in the A-level exhaustion proofs. The existence part is a well-ordering proof where the minimised quantity is a remainder, not the variable $n$.
:::

::: example d3 | Well-ordering with a non-obvious smaller case
Use the well-ordering principle to prove that for every integer $n \ge 1$, $n^3 - n$ is divisible by 3.
--- solution
Let $C = \{n \ge 1 : 3 \nmid n^3 - n\}$ and suppose $C$ is non-empty with least element $m$. Since $1^3 - 1 = 0$ is divisible by 3, $m \ge 2$, so $m - 1 \ge 1$ and $m - 1 \notin C$: $3 \mid (m-1)^3 - (m-1)$. Now expand:
$$m^3 - m = \big[(m - 1)^3 - (m - 1)\big] + 3m^2 - 3m = \big[(m - 1)^3 - (m - 1)\big] + 3(m^2 - m).$$
Check: $(m-1)^3 - (m - 1) = m^3 - 3m^2 + 3m - 1 - m + 1 = m^3 - 3m^2 + 2m$, and adding $3m^2 - 3m$ gives $m^3 - m$. Both bracketed terms are multiples of 3, so $3 \mid m^3 - m$, contradicting $m \in C$. Hence $C$ is empty. $\blacksquare$

**Comment.** Here the smaller case was $m - 1$, so this is ordinary induction in well-ordering clothing, and an induction proof would be equally good. (A direct proof also works: $n^3 - n = (n-1)n(n+1)$, a product of three consecutive integers.) Seeing the same theorem proved three ways is the best way to understand how the methods relate.
:::

::: example d3 | Finding the flaw
Here is a "proof" that every positive integer is interesting. "Suppose not. Then the set of uninteresting positive integers is non-empty, so by the WOP it has a least element $m$. But being the smallest uninteresting number is an interesting property, so $m$ is interesting. Contradiction." What is wrong?
--- solution
The structure follows the template perfectly; the flaw is that "interesting" is not a **well-defined predicate**. A predicate must give a definite true or false for each $n$, independent of the argument. Here the meaning of "interesting" changes during the proof: $m$ is uninteresting by one standard and interesting by another, so there is no fixed set $C$ to which the WOP can be applied.

**Lesson.** The WOP template is only as good as the definition of the set of counterexamples. Before step 2, check that $C$ is a genuine set of non-negative integers defined by a precise property. This "paradox" (a version of Berry's paradox) is a reminder that mathematical statements must be precise before they can be proved.
:::

::: stretch | Fermat's infinite descent
Use the well-ordering principle to prove that there are no positive integers $a, b$ with $a^2 = 3b^2$, and deduce that $\sqrt{3}$ is irrational. Then explain why the same argument, written for $a^2 = 4b^2$, fails.
--- solution
**Lemma.** If $3 \mid a^2$ then $3 \mid a$. (Proved in the A-level lesson by cases: if $a = 3k \pm 1$ then $a^2 = 9k^2 \pm 6k + 1$ leaves remainder 1.)

**Proof.** Let $C = \{b \in \mathbb{Z}^+ : a^2 = 3b^2 \text{ for some } a \in \mathbb{Z}^+\}$ and suppose $C$ is non-empty with least element $b$; let $a$ be a positive integer with $a^2 = 3b^2$. Then $3 \mid a^2$, so $3 \mid a$; write $a = 3c$ with $c$ a positive integer. Then $9c^2 = 3b^2$, so $b^2 = 3c^2$. Thus $3 \mid b^2$, so $3 \mid b$; write $b = 3d$. Then $9d^2 = 3c^2$, so $c^2 = 3d^2$, which means $d \in C$ (with the positive integer $c$ playing the role of $a$). But $d = b/3 < b$, contradicting the minimality of $b$. So $C$ is empty. $\blacksquare$

**Deduction.** If $\sqrt{3} = a/b$ with positive integers $a, b$, then $a^2 = 3b^2$, which has just been shown impossible. So $\sqrt{3}$ is irrational.

**Why it fails for 4.** With $a^2 = 4b^2$, the analogue of the lemma is "if $4 \mid a^2$ then $4 \mid a$", which is **false** ($a = 2$: $4 \mid 4$ but $4 \nmid 2$). From $a = 2c$ we get $b^2 = c^2$, which gives no smaller solution, and indeed $a = 2, b = 1$ is a solution, consistent with $\sqrt{4} = 2$ being rational. The descent works for 3 because 3 is prime (so it passes from $a^2$ to $a$); it works for any positive integer that is not a perfect square, with a slightly more careful lemma.
:::

# Common mistakes
- Swapping the order of quantifiers, turning "for every $x$ there is a $y$" into "there is a $y$ for every $x$".
- Negating $\forall x.\ P(x)$ as $\forall x.\ \neg P(x)$ instead of $\exists x.\ \neg P(x)$.
- In a direct proof of a "for all" statement, choosing a particular value instead of an arbitrary one.
- Using contradiction when the derived falsehood is just "$\neg P$, but we assumed $P$": that is a contrapositive proof and should be written as one.
- Believing Euclid's number $p_1 \cdots p_n + 1$ must be prime.
- Treating a non-constructive existence proof as if it identified the object.
- Proving existence but forgetting uniqueness (or the reverse) in "exactly one" claims.
- Applying the WOP to sets of integers that are not bounded below, or of rationals or reals.
- In a well-ordering proof, forgetting to rule out the base values, so that $m - 1$ (or $m - 3$) might fall outside the range.
- Using a predicate that is not precisely defined.

# Exam technique
- Begin each proof by naming the method: "We prove the contrapositive", "Suppose, for contradiction, that…", "We use the well-ordering principle".
- For quantified statements, write the statement symbolically first, then negate mechanically if needed, then translate back to words.
- In well-ordering proofs, write the five steps of the template explicitly, including "let $m$ be the least element of $C$" and "this contradicts the minimality of $m$".
- Check the base cases needed so that every smaller case you use lies in the range of the claim.
- For existence, give a witness if you can; if your argument is non-constructive, say so.
- For "exactly one", use two headings: Existence and Uniqueness.
- Reread the proof as a sceptical grader: is every variable defined, every step justified, every case covered?

# Board notes
- MIT 6.1200 (formerly 6.042J) Mathematics for Computer Science: the opening chapters of *Mathematics for Computer Science* by Lehman, Leighton and Meyer cover propositions and proofs, proof methods (including contrapositive, contradiction and cases), the well-ordering principle with its template and examples, and then logical formulas and quantifiers.
- Stanford CS103 (Mathematical Foundations of Computing): begins with direct proof, proof by contradiction and contrapositive, and first-order logic, with an emphasis on proof writing.
- Cambridge Part IA Discrete Mathematics: proofs, logic and quantifiers, induction and well-ordering, number theory.
- A-level and TMUA cover the propositional parts (implication, converse, contrapositive, counterexample, contradiction for $\sqrt{2}$ and infinitely many primes); quantifier negation and the WOP are university material.

# Connections
- If A then B, Converse and Contrapositive (TMUA): the propositional logic used inside every proof here.
- Proof by deduction and exhaustion (A-level): direct proof and proof by cases at A-level standard; remainders on division come from the division theorem proved here.
- Proof by induction (Further Mathematics): equivalent to well-ordering; strong induction handles "smaller cases" other than $n - 1$.
- Expressions, types and recursion in OCaml (Cambridge Part IA): termination of recursion is a well-ordering argument; accumulator invariants are proved by induction.
- Number theory (next topics): the fundamental theorem of arithmetic, Euclid's lemma, gcd and Bézout's identity.
- Graph theory and Ramsey theory: the six-people theorem is the first Ramsey number, $R(3, 3) = 6$.

# Summary
- Propositions are true or false; predicates become propositions when variables are given values. $\forall$ and $\exists$ quantify predicates, and their order matters.
- Negation flips quantifiers: $\neg \forall x.\ P \equiv \exists x.\ \neg P$ and $\neg \exists x.\ P \equiv \forall x.\ \neg P$.
- Direct proof assumes the hypothesis about an arbitrary element; proof by cases needs exhaustive cases.
- Contradiction assumes the negation and derives a falsehood; it suits negative claims: $\sqrt{2}$ and $\log_2 3$ irrational, infinitely many primes.
- Existence proofs may be constructive (exhibit a witness) or non-constructive; "exactly one" needs existence and uniqueness.
- The well-ordering principle: every non-empty set of non-negative integers has a least element. It fails for $\mathbb{Z}$, $\mathbb{Q}$ and $\mathbb{R}$.
- WOP template: define the counterexample set, assume it is non-empty, take its least element, derive a contradiction, conclude.
- WOP, induction and strong induction are equivalent; WOP and strong induction handle smaller cases other than $n - 1$, and WOP underlies every termination argument.

# Sources
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J, 2015 edition, free PDF on MIT OpenCourseWare), Chapter 1 (proofs, including proof by cases and contradiction and the irrationality of $\sqrt{2}$), Chapter 2 (the well-ordering principle, its template, lowest terms, factorisation and postage), and Chapter 3 (logical formulas, quantifiers and their negation).
- MIT OpenCourseWare 6.042J (Spring 2015), lecture videos and in-class problems on proofs and well-ordering.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2 (quantifiers and negation), Chapter 6 (proof by contradiction), Chapter 7 (existence and uniqueness, non-constructive proof).
- Jeff Erickson, *Algorithms*, Chapter 0 and the appendix on proof by induction, for the connection between induction and recursion.
- A. O. Gelfond (1934) and T. Schneider (1934), for the irrationality of $\sqrt{2}^{\sqrt{2}}$.

# Retrieval
Q: What is the negation of ∀x. P(x)?
A: ∃x. ¬P(x): there is some x for which P fails.
Q: Why is ∀x ∃y (y > x) true but ∃y ∀x (y > x) false over the reals?
A: In the first, y may depend on x (take y = x + 1); in the second a single y must exceed every x, including itself.
Q: State the well-ordering principle.
A: Every non-empty set of non-negative integers has a least element.
Q: Give a set of positive rationals with no least element.
A: {1, 1/2, 1/3, 1/4, …}.
Q: List the five steps of the WOP proof template.
A: Define the counterexample set C; assume C non-empty; take its least element m; derive a contradiction (often a smaller counterexample); conclude C is empty.
Q: In Euclid's proof, must p1···pn + 1 be prime?
A: No: 2·3·5·7·11·13 + 1 = 30031 = 59 × 509; it only needs a prime factor not on the list.
Q: Why is log₂ 3 irrational?
A: If log₂ 3 = a/b then 2^a = 3^b, but the left side is even and the right side odd.
Q: What is a non-constructive existence proof?
A: One that shows something exists without identifying it, e.g. the √2^√2 argument.
Q: How do you prove "there is exactly one x with P(x)"?
A: Prove existence, then uniqueness: if x and y both satisfy P, then x = y.
Q: Why does the postage proof need the base cases 8, 9 and 10?
A: The step uses m − 3, which must be at least 8 for the claim to apply; so m ≥ 11 must be guaranteed.
Q: Which is the largest amount that cannot be made from 3p and 5p stamps?
A: 7p (= 3 × 5 − 3 − 5).
Q: How are well-ordering and induction related?
A: They are equivalent; each can be proved from the other, and WOP underlies termination arguments.

# Questions
::: q mcq d1 id=pwo-01 sec=1
Why do university computer science courses begin with proof?
- [ ] Because programming is too hard for first-year students.
- [x] Because claims about algorithms and systems concern infinitely many inputs, which testing cannot cover but proof can.
- [ ] Because proofs are faster than testing.
- [ ] Because computers cannot run tests.
- [ ] Because proofs replace the need for code.
--- explanation
Correctness and security claims are about every input or every attacker; proofs cover all cases at once.
:::

::: q mcq d2 id=pwo-02 sec=2
Over the real numbers, which statement is true?
- [x] $\forall x.\ \exists y.\ y > x$
- [ ] $\exists y.\ \forall x.\ y > x$
- [ ] $\forall x.\ \forall y.\ y > x$
- [ ] $\exists y.\ \forall x.\ y = x + 1$
- [ ] $\forall y.\ \exists x.\ x^2 = y$
--- explanation
For each $x$, choose $y = x + 1$. The second fails because no single $y$ exceeds itself; the last fails for negative $y$.
:::

::: q mcq d2 id=pwo-03 sec=2
What is the negation of $\forall x.\ \exists y.\ P(x, y)$?
- [ ] $\forall x.\ \exists y.\ \neg P(x, y)$
- [x] $\exists x.\ \forall y.\ \neg P(x, y)$
- [ ] $\exists x.\ \exists y.\ \neg P(x, y)$
- [ ] $\forall x.\ \forall y.\ \neg P(x, y)$
- [ ] $\exists y.\ \forall x.\ \neg P(x, y)$
--- explanation
Push the negation inwards, flipping each quantifier: $\forall$ becomes $\exists$, $\exists$ becomes $\forall$, and $P$ becomes $\neg P$. The order of the variables stays the same.
:::

::: q mcq d2 id=pwo-04 sec=3
In a direct proof of "for every integer $n$, if $n$ is odd then $n^2$ is odd", what should the proof begin with?
- [ ] "Let $n = 3$."
- [x] "Let $n$ be an arbitrary odd integer, so $n = 2k + 1$ for some integer $k$."
- [ ] "Suppose $n^2$ is even."
- [ ] "Suppose $n$ is odd and $n^2$ is even."
- [ ] "Let $n = 2k$."
--- explanation
A direct proof assumes the hypothesis about an arbitrary element. The third begins a contrapositive proof; the fourth a contradiction proof.
:::

::: q mcq d2 id=pwo-05 sec=3
Why are five people not enough to guarantee three mutual acquaintances or three mutual strangers?
- [ ] Because five is odd.
- [x] Because if five people sit in a circle and each knows only their two neighbours, there are no three mutual acquaintances and no three mutual strangers.
- [ ] Because the proof by cases needs at least three in each case.
- [ ] Because acquaintance is not mutual.
- [ ] Five people are in fact enough.
--- explanation
In the pentagon arrangement, any three people include two non-neighbours (so not all acquainted) and two neighbours (so not all strangers). This shows $R(3,3) > 5$; the theorem shows $R(3,3) \le 6$.
:::

::: q mcq d2 id=pwo-06 sec=4
In the proof that $\sqrt{2}$ is irrational, what is the contradiction?
- [ ] $a^2 = 2b^2$ is impossible for any integers.
- [x] Both $a$ and $b$ turn out to be even, although the fraction $a/b$ was taken in lowest terms.
- [ ] $\sqrt{2}$ is greater than 1.
- [ ] $a$ is odd and even at the same time.
- [ ] $b$ must be zero.
--- explanation
The assumption "lowest terms" is contradicted by finding the common factor 2.
:::

::: q mcq d3 id=pwo-07 sec=4
Which statement about Euclid's proof that there are infinitely many primes is correct?
- [ ] It shows that $p_1 p_2 \cdots p_n + 1$ is always prime.
- [x] It shows that $p_1 p_2 \cdots p_n + 1$ has a prime factor not among $p_1, \ldots, p_n$.
- [ ] It works only if the primes are consecutive.
- [ ] It constructs every prime in order.
- [ ] It uses the fact that every even number is a sum of two primes.
--- explanation
No listed prime divides $N = p_1 \cdots p_n + 1$, since it would then divide 1; but $N > 1$ has some prime factor. $N$ itself need not be prime ($30031 = 59 \times 509$).
:::

::: q mcq d3 id=pwo-08 sec=5
What makes the proof that there exist irrationals $a, b$ with $a^b$ rational non-constructive?
- [ ] It uses contradiction.
- [x] It considers two cases for $\sqrt{2}^{\sqrt{2}}$ and shows a pair exists in each, without deciding which case holds.
- [ ] It uses only rational numbers.
- [ ] It relies on a computer search.
- [ ] It proves uniqueness instead of existence.
--- explanation
The argument establishes existence but does not identify which pair works without further (much harder) mathematics.
:::

::: q mcq d2 id=pwo-09 sec=6
For which of these sets does the well-ordering principle guarantee a least element?
- [ ] The set of negative integers
- [ ] The set of positive rational numbers
- [x] The set of non-negative integers $n$ with $n^2 > 50$
- [ ] The set of real numbers greater than 1
- [ ] The set $\{1/n : n \text{ a positive integer}\}$
--- explanation
It is a non-empty set of non-negative integers (its least element is 8). The other sets are not sets of non-negative integers, and none of them has a least element.
:::

::: q mcq d2 id=pwo-10 sec=7
In a well-ordering proof, after letting $m$ be the least counterexample, what fact is used next?
- [ ] $P(m)$ is true.
- [x] $P(k)$ is true for every $k$ in the range with $k < m$.
- [ ] $P(m + 1)$ is false.
- [ ] Every element of $C$ is equal to $m$.
- [ ] $m$ is prime.
--- explanation
Minimality means no smaller value is a counterexample, so the claim holds below $m$. The proof then uses these smaller cases to show $P(m)$, a contradiction.
:::

::: q mcq d3 id=pwo-11 sec=8
In the lowest-terms proof, which quantity is chosen to be minimal?
- [ ] The rational number $q$
- [ ] The numerator $a$
- [x] The denominator $b$ among all ways of writing $q = a/b$
- [ ] The common factor $d$
- [ ] The sum $a + b$
--- explanation
Minimising the denominator works: a common factor would give a smaller denominator. (Minimising the numerator, or $a + b$, would also work, but the textbook proof minimises $b$.)
:::

::: q mcq d2 id=pwo-12 sec=9
For which proof is ordinary induction (from $n$ to $n + 1$) **least** natural, so that strong induction or well-ordering is the better tool?
- [ ] $\sum_{i=1}^{n} i = \tfrac12 n(n + 1)$
- [ ] $2^n > n$ for all $n \ge 1$
- [x] Every integer greater than 1 is a product of primes
- [ ] $u_n = 2^n - 1$ for $u_1 = 1$, $u_{n+1} = 2u_n + 1$
- [ ] $6^n - 1$ is divisible by 5
--- explanation
Factorisation uses the factors $a, b$ of $m$, which are not $m - 1$. The others step naturally from $n$ to $n + 1$.
:::

::: q mcq d2 id=pwo-13 sec=10
A university problem set says "use the well-ordering principle to prove…". A student submits a correct direct proof instead. What is the most likely outcome?
- [ ] Full marks: any correct proof is accepted.
- [x] Reduced marks, because the exercise is designed to practise the named method.
- [ ] Zero marks, because direct proofs are not allowed at university.
- [ ] Extra marks for originality.
- [ ] The grader will rewrite it as a WOP proof.
--- explanation
When a method is specified, using it is part of the task. A correct alternative shows understanding of the result but not of the method being assessed.
:::

::: q numeric d1 id=pwo-14 sec=4 answer=30031 tol=0
What is $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$?
--- explanation
$30030 + 1 =$ **30031** $= 59 \times 509$, which is not prime: Euclid's number need not be prime.
:::

::: q numeric d2 id=pwo-15 sec=8 answer=7 tol=0
What is the largest amount of postage (in pence) that cannot be made from 3p and 5p stamps?
--- explanation
The amounts 1, 2, 4 and **7** cannot be made; every amount from 8 upwards can.
:::

::: q numeric d2 id=pwo-16 sec=6 answer=8 tol=0
What is the least element of $\{n \in \mathbb{N} : n^2 > 50\}$?
--- explanation
$7^2 = 49 \le 50$ and $8^2 = 64 > 50$, so the least element is **8**.
:::

::: q written d2 id=pwo-17 sec=4 marks=5
Prove by contradiction that there is no largest even integer.
--- markscheme
- B1 States the assumption: suppose there is a largest even integer $N$.
- M1 Constructs $N + 2$.
- A1 Shows $N + 2$ is even: $N = 2k$ so $N + 2 = 2(k + 1)$.
- A1 Shows $N + 2 > N$, contradicting that $N$ is largest.
- B1 Clear conclusion.
--- model
Suppose, for contradiction, that there is a largest even integer $N$. Since $N$ is even, $N = 2k$ for some integer $k$. Then $N + 2 = 2(k + 1)$ is also even, and $N + 2 > N$. This contradicts the assumption that $N$ is the largest even integer. Hence there is no largest even integer. $\blacksquare$
--- explanation
A non-existence claim ("there is no largest…") is a natural candidate for contradiction: assuming existence gives an object to work with.
:::

::: q written d3 id=pwo-18 sec=8 marks=6
Use the well-ordering principle to prove that every amount of postage of 12 pence or more can be made using only 4p and 5p stamps.
--- markscheme
- B1 Defines $C$ as the set of integers $n \ge 12$ that cannot be made, and assumes $C$ non-empty.
- B1 Takes the least element $m$ by the WOP.
- B1 Checks base cases $12 = 4+4+4$, $13 = 4+4+5$, $14 = 4+5+5$, $15 = 5+5+5$, so $m \ge 16$.
- M1 Observes $m - 4 \ge 12$ and $m - 4 < m$, so $m - 4 \notin C$.
- A1 Adds a 4p stamp to make $m$, contradicting $m \in C$.
- B1 Concludes $C$ is empty.
--- model
Let $C$ be the set of integers $n \ge 12$ that cannot be made from 4p and 5p stamps, and suppose $C$ is non-empty. By the well-ordering principle it has a least element $m$. Now $12 = 4 + 4 + 4$, $13 = 4 + 4 + 5$, $14 = 4 + 5 + 5$ and $15 = 5 + 5 + 5$, so none of 12 to 15 is in $C$ and $m \ge 16$. Then $m - 4 \ge 12$, and $m - 4 < m$, so $m - 4 \notin C$ by minimality: $m - 4$ can be made. Adding one 4p stamp makes $m$, contradicting $m \in C$. Hence $C$ is empty, and every amount of 12p or more can be made. $\blacksquare$
--- explanation
Four base cases are needed because the step reaches back by 4. The largest amount that cannot be made is $4 \times 5 - 4 - 5 = 11$.
:::

::: q written d3 id=pwo-19 sec=5 marks=5
Prove that for every real number $x$ there is exactly one real number $y$ with $x + y = 0$.
--- markscheme
- B1 Existence: takes $y = -x$ and checks $x + (-x) = 0$.
- M1 Uniqueness: supposes $y_1$ and $y_2$ both satisfy the equation.
- M1 Uses $x + y_1 = 0 = x + y_2$.
- A1 Deduces $y_1 = y_2$ (subtracting $x$, or adding $y_1$ to both sides of $x + y_2 = 0$).
- B1 Clear structure with existence and uniqueness separately stated.
--- model
**Existence.** Let $y = -x$. Then $x + y = x + (-x) = 0$. **Uniqueness.** Suppose $y_1$ and $y_2$ both satisfy $x + y_1 = 0$ and $x + y_2 = 0$. Then $x + y_1 = x + y_2$, and subtracting $x$ from both sides gives $y_1 = y_2$. So there is exactly one such $y$. $\blacksquare$
--- explanation
The pattern for uniqueness, "suppose two, show they are equal", is used throughout algebra and computer science.
:::

::: q mcq d1 id=pwo-20 sec=6 kind=detail
Which mathematician is associated with the method of infinite descent?
- [ ] Euclid
- [x] Fermat
- [ ] Gauss
- [ ] Ramsey
- [ ] Gödel
--- explanation
Fermat used infinite descent to show certain equations have no positive integer solutions; it is the well-ordering principle in another form.
:::

::: q mcq d2 id=pwo-21 sec=5 kind=detail
Which theorem shows that $\sqrt{2}^{\sqrt{2}}$ is in fact irrational?
- [ ] The fundamental theorem of arithmetic
- [ ] Fermat's last theorem
- [x] The Gelfond–Schneider theorem
- [ ] The prime number theorem
- [ ] Ramsey's theorem
--- explanation
Gelfond and Schneider (1934) proved that $a^b$ is transcendental for algebraic $a \ne 0, 1$ and irrational algebraic $b$, so $\sqrt{2}^{\sqrt{2}}$ is irrational.
:::

::: q mcq d2 id=pwo-22 sec=3 kind=detail
What is the Ramsey number $R(3, 3)$, the smallest group size that guarantees three mutual acquaintances or three mutual strangers?
- [ ] 4
- [ ] 5
- [x] 6
- [ ] 7
- [ ] 9
--- explanation
The six-people theorem shows 6 suffices, and the pentagon shows 5 does not.
:::

::: q mcq d2 id=pwo-23 sec=7 kind=detail
In the "every positive integer is interesting" argument, what is the real flaw?
- [ ] The WOP does not apply to positive integers.
- [x] "Interesting" is not a precisely defined predicate, so there is no well-defined set of counterexamples.
- [ ] The least element might be zero.
- [ ] The argument needs strong induction.
- [ ] There are only finitely many interesting numbers.
--- explanation
The template requires a precise set $C$. A vague property whose meaning shifts during the argument does not define one (Berry's paradox).
:::

::: q numeric d2 id=pwo-24 sec=8 kind=detail answer=3 tol=0
How many base cases are checked in the 3p and 5p postage proof (amounts from 8 onwards) so that the step using $m - 3$ always lands in range?
--- explanation
**3**: the amounts 8, 9 and 10. Then any $m \ge 11$ has $m - 3 \ge 8$.
:::

::: q mcq d2 id=pwo-25 sec=9 kind=detail
Why does every terminating recursion or loop rely on the well-ordering principle?
- [ ] Because loops always count upwards.
- [x] Because if each step decreases a non-negative integer measure, an infinite sequence of steps would be an infinite descent, which the WOP rules out.
- [ ] Because recursion uses a stack.
- [ ] Because the WOP proves that programs are fast.
- [ ] It does not: termination is proved only by testing.
--- explanation
A decreasing non-negative integer measure cannot decrease forever, so the process stops.
:::
