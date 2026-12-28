---
id: tmua.paper-2-mathematical-proof.proof-by-contrapositive
title: Proof by contrapositive
version: 1
updated: 2026-12-28
minutes: 105
---
# Objectives
- Explain why proving *if not B then not A* proves *if A then B*, and write a proof by contrapositive with a correct, signposted opening line.
- Recognise the features that make a statement easier to prove in contrapositive form: a hypothesis about a square, product, sum or power; a conclusion that is a negative or an "or".
- Negate hypotheses and conclusions containing "and", "or", inequalities and divisibility correctly when forming the contrapositive, avoiding the "careless not" that the official notes warn about.
- Prove standard results by contrapositive: parity of squares and cubes, divisibility by 3, real-number inequalities, the "for every $\varepsilon > 0$" lemma, and the facts that $2^n - 1$ prime forces $n$ prime and $2^n + 1$ prime forces $n$ to be a power of 2.
- Choose between direct proof, contrapositive and contradiction, and identify in TMUA questions when a "proof by contrapositive" has actually proved the converse or the inverse.

# Prerequisites
- *Contrapositive of a statement*: forming the contrapositive in any wording, and the three views of why it is equivalent to the original.
- *Direct deductive proof*: the definitions of even, odd and divisible, and writing a chain of deductions.
- *Negating compound statements*: De Morgan's laws, "not (A and B)" is "not A or not B".
- *Proof by contradiction* is useful but not essential; this lesson compares the two methods.

# Why proof by contrapositive matters and where it is examined
Here is a statement that every A level student believes and few can prove directly: **if $n^2$ is even, then $n$ is even.** Try the direct route. You start with $n^2 = 2k$ for some integer $k$. Now what? You want information about $n$, but you have information about $n^2$, and taking square roots gives $n = \sqrt{2k}$, which is not obviously anything. The hypothesis is about the wrong object.

Turn it round. The contrapositive is: **if $n$ is odd, then $n^2$ is odd.** Now the hypothesis is about $n$ and the conclusion about $n^2$, and the direction of calculation is natural. $n = 2k + 1$ gives $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd. Done in one line. Because a statement and its contrapositive are logically equivalent, this one line proves the original.

That is the whole method. To prove *if A then B*, you prove *if not B then not A* instead, by any means you like, usually a direct proof. It is worth knowing as a separate method because a remarkable number of statements have the same awkward shape as the example: the hypothesis is a fact about a **combination** of things (a square, a product, a sum, a power $2^n - 1$), and the conclusion is a fact about the **parts**. Calculating from parts to combinations is easy; calculating backwards is hard. The contrapositive reverses the direction for you.

The official *Notes on Logic and Proof* make exactly this point, saying that you can prove "the contrapositive of a statement instead of proving the statement itself", and that "sometimes this can turn out to be much easier". Their example is: **if $x^3$ is odd, then $x$ is odd**, proved via the contrapositive *if $x$ is even, then $x^3$ is even*: $x = 2p$ gives $x^3 = 8p^3 = 2(4p^3)$.

**Where it is examined.** In the TMUA content specification, the contrapositive appears in Arg1 ("the contrapositive of a statement" and "the relationship between the truth of a statement and its converse and its contrapositive"), and proof by contrapositive is how that relationship is used in practice. Prf1 lists the proof types you must follow and construct, and Prf2 asks you to deduce implications from given statements, which is often a contrapositive in disguise. Paper 2 questions on this topic typically ask you to:
- identify which statement a proof by contrapositive should establish;
- recognise a correct proof by contrapositive among several, some of which prove the converse or inverse;
- deduce what must be true from given facts, using the contrapositive;
- spot the "careless not": a contrapositive with a mis-negated "and" or "or".

Beyond TMUA, A level proof units examine contrapositive-style arguments in proofs about parity and irrationality, and Cambridge's Part IA Discrete Mathematics course uses the method constantly, often silently: "suppose $f(a) \ne f(b)$; then $a \ne b$" is the contrapositive of "if $a = b$ then $f(a) = f(b)$", and "if two files have different hashes, they are different files" is the contrapositive of "the same file always has the same hash".

Pause and predict: what is the contrapositive of "if $5n + 3$ is even then $n$ is odd"? Which of the two statements is easier to prove?

# Why proving the contrapositive proves the statement
The lesson *Contrapositive of a statement* proved the equivalence three ways; here is the short version, and then the consequences for proof.

An implication *if A then B* is false in exactly one situation: A true and B false. The contrapositive *if not B then not A* is false in exactly one situation: not B true and not A false, which is B false and A true. **The same situation.** Since the two statements are false in exactly the same circumstances, they are true in exactly the same circumstances: they are logically equivalent, written $(A \Rightarrow B) \equiv (\neg B \Rightarrow \neg A)$.

::: viz truthtable vars=A,B quiz=yes | Fill in all four columns and check. The original and the contrapositive agree in every row; the converse and the inverse agree with each other but not with the original. Find the row where they differ.
A -> B
not B -> not A
B -> A
not A -> not B
:::

For a statement about a variable, "for all $x$, if $A(x)$ then $B(x)$", the same reasoning applies one value at a time. At each $x$, the implication and its contrapositive have the same truth value. So "for all $x$, $A(x) \Rightarrow B(x)$" holds exactly when "for all $x$, $\neg B(x) \Rightarrow \neg A(x)$" holds. **The quantifier stays in front and is not negated.** You are proving a different universal statement about the same set.

What this means for writing proofs:

1. **Any proof of the contrapositive is a proof of the original.** You may prove the contrapositive directly, by cases, or even by contradiction. Most often it is a short direct proof.
2. **You must prove the contrapositive, not the converse or the inverse.** The converse *if B then A* and the inverse *if not A then not B* are equivalent to each other but not to the original. A proof of either proves nothing about the original. This is the single biggest source of wrong answers in TMUA questions on the method.
3. **A counterexample to the contrapositive is a counterexample to the original.** If you are trying to decide whether a statement is true, searching for a value with "not B" true and "not A" false is the same search as for A true and B false.

There is a second, more physical way to see why the method works, which is useful when the statement is about sets. "For all $x$, if $x \in S_A$ then $x \in S_B$" says that the set $S_A$ lies inside $S_B$. The contrapositive says that everything outside $S_B$ is outside $S_A$. If a blob sits inside a bigger blob, then anything outside the bigger blob is certainly outside the smaller one. Proving the contrapositive means checking the outside region instead of the inside one, and sometimes the outside region is much easier to describe. For "$n^2$ even implies $n$ even", the outside region is the odd numbers, which have a formula ($2k + 1$); the inside region, numbers with even squares, does not, until you have proved the theorem.

# Writing a proof by contrapositive
A proof by contrapositive has four parts. Mark schemes reward each one.

1. **Signpost.** Say what you are doing: "We prove the contrapositive." This tells the reader why the next line does not start with the hypothesis.
2. **State the contrapositive exactly.** Write it out in full, with its quantifier: "For every integer $n$, if $n$ is odd then $n^2$ is odd." This is the step where errors are made, so make it visible.
3. **Prove it**, usually directly: assume not B, deduce not A.
4. **Conclude.** "This proves the contrapositive, and so the original statement holds." Some writers skip this; it costs nothing to include.

Here is the template, followed by a complete example.

> **Claim.** For all integers $n$, if A$(n)$ then B$(n)$.
> **Proof.** We prove the contrapositive: for all integers $n$, if not B$(n)$ then not A$(n)$. Let $n$ be an integer with not B$(n)$. [...] Hence not A$(n)$. Since the contrapositive is equivalent to the claim, the claim is proved. $\blacksquare$

**Example.** *For every integer $n$, if $5n + 3$ is even, then $n$ is odd.*

The direct route is possible but clumsy: from $5n + 3 = 2k$ you get $5n = 2k - 3$, and you have to argue that $n$ is odd from that. Instead:

> We prove the contrapositive: for every integer $n$, if $n$ is even then $5n + 3$ is odd. Let $n$ be even, so $n = 2k$ for some integer $k$. Then $5n + 3 = 10k + 3 = 2(5k + 1) + 1$, which is odd. This proves the contrapositive, and hence the statement.

Notice the negations. "Not ($n$ is odd)" is "$n$ is even", and "not ($5n + 3$ is even)" is "$5n + 3$ is odd". These clean negations are possible because every integer is exactly one of even or odd. With other properties you must be more careful: "not ($x > 3$)" is "$x \le 3$", not "$x < 3$"; "not ($3 \mid n$)" is "$n$ leaves remainder 1 or 2 on division by 3".

**How you know to try it.** Ask: is the hypothesis about a combination and the conclusion about a part? Is the conclusion a negative ("not divisible", "irrational", "not equal")? Is the conclusion an "or"? Each of these is a signal, because each becomes easier after contraposition. A negative conclusion becomes a positive hypothesis (something with a formula). An "or" in the conclusion becomes an "and" in the hypothesis (two facts to use instead of one of two to prove).

Pause and predict: prove "if $x^2 - 6x + 5$ is even then $x$ is odd" for integers $x$ by contrapositive. Write the opening line before calculating.

(Opening line: "We prove the contrapositive: if $x$ is even then $x^2 - 6x + 5$ is odd." With $x = 2k$, $x^2 - 6x + 5 = 4k^2 - 12k + 5 = 2(2k^2 - 6k + 2) + 1$, odd.)

# Parity, divisibility and squares
This section is the core toolkit. Each result is short, each is used in later proofs, and each shows the "combination to parts" pattern.

**Squares and parity.** *If $n^2$ is even then $n$ is even.* Contrapositive: if $n$ is odd, $n = 2k + 1$, then $n^2 = 2(2k^2 + 2k) + 1$ is odd. Equivalently, *if $n^2$ is odd then $n$ is odd* (contrapositive: if $n$ is even then $n^2 = 4k^2$ is even). Together: **$n$ and $n^2$ always have the same parity.** This is the fact the proof that $\sqrt{2}$ is irrational relies on.

**Cubes.** *If $x^3$ is odd then $x$ is odd* (the official notes' example). Contrapositive: if $x = 2p$ then $x^3 = 8p^3 = 2(4p^3)$ is even. The same works for every positive power: $x^m$ and $x$ always have the same parity.

**Products.** *If $ab$ is even then $a$ is even or $b$ is even.* Look at the conclusion: an "or". A direct proof would have to decide which one, which you cannot do in general. Contrapositive: if $a$ is odd **and** $b$ is odd, then $ab$ is odd. Now you have two facts to use: $a = 2j + 1$, $b = 2k + 1$, so $ab = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$, odd. The "or" in the conclusion became an "and" in the hypothesis, as De Morgan's law says it must.

**Divisibility by 3.** *If $3 \mid n^2$ then $3 \mid n$.* Contrapositive: if $3 \nmid n$, then $3 \nmid n^2$. "Not divisible by 3" means remainder 1 or 2, which you can write as $n = 3k \pm 1$. Then
$$n^2 = 9k^2 \pm 6k + 1 = 3(3k^2 \pm 2k) + 1,$$
which leaves remainder 1, so is not divisible by 3. This is the key lemma for proving $\sqrt{3}$ irrational. Notice that the contrapositive's hypothesis "not divisible by 3" needed **two** cases (packaged as $\pm$): when you negate a divisibility condition you get several remainders, not one. Forgetting a remainder is a common error; the lesson *Proof by contradiction* has a faulty proof that forgets $n = 4k + 2$.

**Divisibility by 8.** *For an integer $n$, if $n^2 + 2n$ is not divisible by 8, then $n$ is odd.* The conclusion is "odd", the hypothesis is a negative. Contrapositive: if $n$ is even then $8 \mid n^2 + 2n$. With $n = 2k$, $n^2 + 2n = 4k^2 + 4k = 4k(k + 1)$. One of $k$ and $k + 1$ is even, so $k(k + 1)$ is even, so $4k(k + 1)$ is divisible by 8. (A check over all even $n$ from $-200$ to $200$ confirms it, which is reassuring but not a proof.)

**Odd squares minus one.** *If $n^2 - 1$ is not divisible by 8 then $n$ is even.* Contrapositive: if $n$ is odd then $8 \mid n^2 - 1$. With $n = 2k + 1$, $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$, divisible by 8 as before. This is the fact "odd squares leave remainder 1 on division by 8" from the lesson on proof by cases, now in contrapositive dress.

::: viz numberline from=-12 to=12 int=yes x=5 | Drag n. A is "n squared is divisible by 3" and B is "n is divisible by 3". Try to find an n where A holds and B fails: there is none. Then look at the contrapositive: every n with B false (remainder 1 or 2) has A false too, because n squared leaves remainder 1.
A: n^2 - 3*floor(n^2/3) = 0
B: n - 3*floor(n/3) = 0
:::

**Which divisors work?** It is not true that $d \mid n^2$ always forces $d \mid n$. With $d = 4$, $n = 2$ gives $4 \mid 4$ but $4 \nmid 2$. With $d = 9$, $n = 3$ is a counterexample. The statement holds for primes (by Euclid's lemma) and, more generally, for **square-free** $d$, those with no repeated prime factor, such as $6$, $10$, $15$, $30$. A computer check confirms that $6 \mid n^2$ implies $6 \mid n$ for every $n$ up to 100, as square-freeness predicts. For TMUA, the safe rule is: if $d$ is prime, the implication holds; if $d$ has a square factor, look for a counterexample.

# Negating hypotheses and conclusions with "and" and "or"
The official notes warn: "It is very tempting to insert a careless 'not'." Their example is the statement *if $a$ and $b$ are odd then $ab$ is odd*, whose contrapositive is **not** "if $ab$ is even then $a$ and $b$ are even". The correct contrapositive is
$$\text{if } ab \text{ is even, then } a \text{ is even or } b \text{ is even,}$$
because the negation of "$a$ odd and $b$ odd" is "$a$ not odd **or** $b$ not odd" (De Morgan). The careless version is false: $a = 2$, $b = 3$ gives $ab = 6$ even, with $b$ odd.

De Morgan's laws are the whole story here.
$$\neg(A \wedge B) \equiv \neg A \vee \neg B, \qquad \neg(A \vee B) \equiv \neg A \wedge \neg B.$$
So when you contrapose:
- an "and" in the **hypothesis** becomes an "or" in the new **conclusion**;
- an "or" in the **conclusion** becomes an "and" in the new **hypothesis**.

The second of these is what makes the method so useful. Statements of the form *if A then (B or C)* are hard to prove directly, because you would have to show that one of B, C holds without knowing which. The contrapositive *if (not B and not C) then not A* hands you both not B and not C as facts.

::: viz venn | A is "a is odd", B is "b is odd". Shade "A and B" (both odd, so ab is odd). Now shade "not (A and B)": it is everything outside the overlap, which is "a even or b even", not just "both even". That outside region is where ab is even.
A: a is odd
B: b is odd
preset: A and B | Both odd (ab odd)
preset: not (A and B) | Not both odd (ab even)
preset: not A and not B | The careless version: both even
check: not A or not B
:::

**A sum version.** *For real numbers $a$ and $b$, if $a + b \ge 20$ then $a \ge 10$ or $b \ge 10$.* Contrapositive: if $a < 10$ **and** $b < 10$, then $a + b < 20$. That is immediate: add the two inequalities. Note the inequality negations: not ($a \ge 10$) is $a < 10$, and not ($a + b \ge 20$) is $a + b < 20$. This "averaging" style of argument is common in TMUA and in pigeonhole problems.

**Irrational sums.** *If $x + y$ is irrational then $x$ is irrational or $y$ is irrational.* Contrapositive: if $x$ and $y$ are both rational then $x + y$ is rational. Write $x = a/b$, $y = c/d$; then $x + y = (ad + bc)/(bd)$, rational. Again, the "or" in the conclusion became an easy "and". Note that the converse is false: $\sqrt{2}$ and $-\sqrt{2}$ are irrational but their sum, 0, is rational.

**Square roots.** *For $x \ge 0$, if $x$ is irrational then $\sqrt{x}$ is irrational.* Contrapositive: if $\sqrt{x}$ is rational then $x$ is rational. If $\sqrt{x} = p/q$ then $x = p^2/q^2$, rational. One line, against a direct approach that has nothing to start from. The converse is false again: $\sqrt{2}$ is irrational but $2$ is rational.

**"Neither ... nor".** "If $n$ is neither even nor a multiple of 3, then $n^2 - 1$ is a multiple of 24" has hypothesis "not even and not a multiple of 3". Its contrapositive is "if $n^2 - 1$ is not a multiple of 24 then $n$ is even or a multiple of 3". Here the original is the easier direction to prove (the hypothesis gives $n$ odd and $n = 3k \pm 1$), which is a reminder that the contrapositive is a choice, not a rule.

# Real numbers and inequalities
The method works just as well for real numbers, where the negations are inequalities.

**A monotonic argument.** *For real $x$, if $x^3 + 5x - 6 \ge 0$ then $x \ge 1$.* Solving the cubic directly is possible here (it factorises as $(x - 1)(x^2 + x + 6)$), but the contrapositive avoids solving anything. Contrapositive: if $x < 1$ then $x^3 + 5x - 6 < 0$. Since $x < 1$, we have $x^3 < 1$ (cubing preserves order, because $t \mapsto t^3$ is increasing on all reals) and $5x < 5$. Adding, $x^3 + 5x < 6$, so $x^3 + 5x - 6 < 0$. Done. This technique, bounding each term under the negated conclusion, works for many polynomial inequalities that you could not factorise.

Notice the care taken with "cubing preserves order". Squaring does **not** preserve order for negative numbers ($-3 < 1$ but $9 > 1$), so a similar argument with $x^2$ would need $x \ge 0$. TMUA often plants exactly this error.

::: viz plot x=-3:3 y=-20:20 | Change k and watch where the curve y = x^3 + 5x - 6 crosses zero. With k = 1 the curve is negative for every x below 1 and the claim "x^3 + 5x - 6 >= 0 implies x >= 1" holds. Raise k to see the shifted curve y = x^3 + 5x - 6 + k cross zero further left: the threshold moves, and the claim with threshold 1 fails.
y = x^3 + 5*x - 6 + (k - 1)
y = 0
param k = 1 [-10, 20]
:::

**The "for every epsilon" lemma.** This is a statement every first-year analysis student meets, and it is a textbook proof by contrapositive.

*For real numbers $a$ and $b$: if $a \le b + \varepsilon$ for every $\varepsilon > 0$, then $a \le b$.*

A direct proof is awkward: the hypothesis is infinitely many inequalities and you need to squeeze them into one. The contrapositive is: if $a > b$, then there is some $\varepsilon > 0$ with $a > b + \varepsilon$. Notice how the quantifier inside the hypothesis has flipped: "not (for every $\varepsilon$, $a \le b + \varepsilon$)" is "there exists $\varepsilon$ with $a > b + \varepsilon$". Now the proof is a choice: take $\varepsilon = \dfrac{a - b}{2}$, which is positive since $a > b$. Then $b + \varepsilon = \dfrac{a + b}{2} < a$, because $a + b < 2a$. So this $\varepsilon$ works.

This example matters because it shows the contrapositive interacting with quantifiers **inside** the hypothesis. The outer quantifier (for all real $a$, $b$) stays put; the inner one ("for every $\varepsilon$") is part of the hypothesis and is negated with it.

**Absolute values.** *If $|x - 3| < 1$ then $x > 2$.* This is easy directly, but consider the contrapositive for practice: if $x \le 2$ then $|x - 3| \ge 1$. Since $x \le 2$, $x - 3 \le -1$, so $|x - 3| = 3 - x \ge 1$. Both directions are fine; the exercise is in negating $<$ to $\ge$ and $>$ to $\le$ correctly.

# Powers, primes and factorisations
Some of the most elegant contrapositive proofs concern numbers of the form $2^n \pm 1$. They show the method at its best: the original statements look hopeless, and the contrapositives are one factorisation each.

**Mersenne numbers.** *If $2^n - 1$ is prime, then $n$ is prime* (for integers $n \ge 2$).

The direct approach would require you to deduce something about $n$ from the primality of a huge number, which is unpromising. Contrapositive: if $n$ is **not** prime, then $2^n - 1$ is not prime. For $n \ge 2$, "not prime" means composite: $n = ab$ with $1 < a, b < n$. Now use the factorisation
$$x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \cdots + x + 1),$$
with $x = 2^a$:
$$2^{n} - 1 = (2^a)^b - 1 = (2^a - 1)\bigl(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1\bigr).$$
The first factor satisfies $1 < 2^a - 1 < 2^n - 1$, because $1 < a < n$. So $2^n - 1$ has a factor strictly between 1 and itself, and is composite.

::: viz steps | Proof by contrapositive that if 2^n - 1 is prime then n is prime. Before each step, predict the next line, then check with the example n = 6 = 2 x 3, where 2^6 - 1 = 63.
**Choose the method.** The hypothesis is about $2^n - 1$, the conclusion about $n$: a combination-to-parts statement. We prove the contrapositive: if $n \ge 2$ is not prime, then $2^n - 1$ is not prime.
--- step
**Unpack "not prime".** $n$ composite means $n = ab$ with integers $1 < a, b < n$. Example: $6 = 2 \times 3$, so $a = 2$, $b = 3$.
--- step
**Factorise.** With $x = 2^a$, $2^n - 1 = x^b - 1 = (x - 1)(x^{b-1} + \cdots + x + 1)$. Example: $2^6 - 1 = 4^3 - 1 = (4 - 1)(16 + 4 + 1) = 3 \times 21 = 63$.
--- step
**Check the factor is proper.** $2^a - 1 > 1$ since $a > 1$, and $2^a - 1 < 2^n - 1$ since $a < n$. Example: $1 < 3 < 63$.
--- step
**Conclude.** $2^n - 1$ is composite, which proves the contrapositive and so the original statement. Note the converse is false: $11$ is prime but $2^{11} - 1 = 2047 = 23 \times 89$.
:::

The converse fails, and that is worth remembering for multiple-choice questions: $n$ prime does **not** make $2^n - 1$ prime. The smallest counterexample is $n = 11$: $2^{11} - 1 = 2047 = 23 \times 89$. Primes of the form $2^p - 1$ are called **Mersenne primes**; for $n$ from 1 to 39, $2^n - 1$ is prime exactly when $n$ is 2, 3, 5, 7, 13, 17, 19 or 31. The largest known primes are Mersenne primes, found by the GIMPS distributed computing project, because the structure of $2^p - 1$ allows a very fast primality test.

**Fermat numbers.** *If $2^n + 1$ is prime, then $n$ is a power of 2* (for integers $n \ge 1$, counting $1 = 2^0$). This is the stretch problem. The idea is the same, with the factorisation $x^m + 1 = (x + 1)(x^{m-1} - x^{m-2} + \cdots - x + 1)$, valid when $m$ is **odd**. The converse fails again: Fermat conjectured that every $2^{2^k} + 1$ is prime, but Euler showed in 1732 that $2^{32} + 1 = 641 \times 6700417$.

**Why these are contrapositives and not contradictions.** You could write either proof as "suppose $2^n - 1$ is prime and $n$ is composite; then ... so $2^n - 1$ is composite, a contradiction". That is valid, but the assumption "$2^n - 1$ is prime" is never used until the last line. When the only role of an assumption is to be contradicted at the end, the proof is really a contrapositive, and it is clearer written as one.

# Choosing between direct proof, contrapositive and contradiction
For an implication *if A then B* you have three options.

| Method | Assume | Show | Best when |
|---|---|---|---|
| Direct | A | B | A has a usable formula and leads naturally to B |
| Contrapositive | not B | not A | not B has a formula; B is a negative or an "or"; A is about a combination |
| Contradiction | A and not B | an impossibility | the impossibility comes from using A and not B together, or the statement is not an implication at all ("$\sqrt{2}$ is irrational") |

**Contrapositive versus contradiction.** These are often confused because both start by assuming "not B". The difference is the target:
- In a **contrapositive** proof, you assume only not B, and you have a fixed target: not A.
- In a **contradiction** proof, you assume not B **and** A, and you aim for any impossibility.

Every proof by contrapositive can be rewrapped as a proof by contradiction (assume A and not B, derive not A, observe the clash with A). The rewrap adds nothing. Conversely, a contradiction proof that genuinely uses both A and not B in the middle cannot usually be turned into a contrapositive proof.

The contrapositive has two advantages when it applies. First, **you know where you are going**: the target not A is fixed, so a calculation that heads somewhere else is visibly off track. Second, **errors are not disguised**. In a contradiction proof, an algebra mistake can produce a false "contradiction" that looks like success. In a contrapositive proof, an algebra mistake produces a wrong expression that fails to match not A, and you notice.

**A decision routine.**
1. Translate the statement into *for all $x$, if A then B*.
2. Write down not B. Does it have a usable formula (odd means $2k + 1$; rational means $p/q$; composite means $ab$)? Does A? Whichever side has the better formula is where to start.
3. If B is an "or", or a negative, lean towards the contrapositive.
4. If the statement is not an implication (a single fact such as "$\sqrt{2}$ is irrational", or "there are infinitely many primes"), use contradiction.
5. If a direct proof works in two lines, use it.

Pause and predict: which method would you use for "for all integers $n$, if $n^2 + 3n$ is odd then ..."? Wait: $n^2 + 3n = n(n + 3)$, and one of $n$, $n + 3$ is even, so $n^2 + 3n$ is **never** odd. A statement whose hypothesis is never true is vacuously true, whatever the conclusion. Spotting this before choosing a method saves a lot of time.

# Errors in proofs by contrapositive
TMUA Err1 questions show you a purported proof and ask where it goes wrong. For proofs by contrapositive, the errors come in a small number of types.

**Error 1: proving the converse.** To prove *if A then B*, the student proves *if B then A*. For example, "if $n^2$ is even then $n$ is even" "proved" by "let $n = 2k$; then $n^2 = 4k^2$ is even". That argument is correct, but it proves *if $n$ is even then $n^2$ is even*, the converse. It establishes nothing about the original.

**Error 2: proving the inverse.** The student proves *if not A then not B*: for the same statement, "if $n^2$ is odd then $n$ is odd". Also a true statement, also correctly proved, also not the original. (It is the contrapositive of the converse, so it is equivalent to the converse.)

**How to tell them apart quickly.** Look at the hypothesis of what was actually proved, and compare it with the four forms: original $A \Rightarrow B$, converse $B \Rightarrow A$, inverse $\neg A \Rightarrow \neg B$, contrapositive $\neg B \Rightarrow \neg A$.
- If the proof starts from A, it is (an attempt at) a direct proof of the original.
- If it starts from B, it is the converse.
- If it starts from not A, it is the inverse.
- Only if it starts from **not B**, the negation of the original conclusion, is it a proof by contrapositive.

A good habit: in any multiple-choice question about this method, first write the four forms with the actual words filled in. Then match.

**Error 3: the careless not.** Negating "A and B" as "not A and not B", or "A or B" as "not A or not B". The official notes' example: the contrapositive of "if $a$ and $b$ are odd then $ab$ is odd" is not "if $ab$ is even then $a$ and $b$ are even".

**Error 4: wrong inequality negations.** Not ($x > 3$) is $x \le 3$, not $x < 3$. Not ($x \ge 3$) is $x < 3$. Not ($a < x < b$) is $x \le a$ or $x \ge b$. A proof that negates $>$ as $<$ has left out the boundary case, and the boundary case may be the counterexample.

**Error 5: negating the quantifier.** The contrapositive of "for all $n$, if A then B" is "for all $n$, if not B then not A", with the "for all" unchanged. Writing "there exists $n$ such that if not B then not A" is a much weaker statement, and proving it proves nothing.

**Error 6: an incomplete negation of a divisibility condition.** "Not divisible by 4" is remainder 1, 2 or 3. A contrapositive proof that treats only odd numbers has missed $4k + 2$.

**Error 7: a correct contrapositive with a flawed middle.** The opening line can be perfect and the algebra still wrong. Check the middle exactly as you would a direct proof: definitions used correctly, no division by zero, no squaring of inequalities with unknown signs.

Here is a faulty argument; find the first error before reading on.

> *Claim:* for all real $x$, if $x^2 > 4$ then $x > 2$.
> (1) We prove the contrapositive: if $x \le 2$ then $x^2 \le 4$.
> (2) Let $x \le 2$.
> (3) Squaring both sides, $x^2 \le 4$.
> (4) This proves the contrapositive, so the claim holds.

Line (1) is a correct contrapositive. Line (3) is the error: squaring does not preserve $\le$ when negative numbers are involved. $x = -3$ satisfies $x \le 2$ but $x^2 = 9 > 4$. In fact the claim itself is false, with the same counterexample $x = -3$: $x^2 = 9 > 4$ but $x \not> 2$. A false claim cannot have a correct proof, so some line had to fail, and the squaring step is it.

# How TMUA tests proof by contrapositive, with a method for each type
**Type 1: "Which statement should a proof by contrapositive establish?"** Options will include the converse, inverse, contrapositive, negation and a mis-negated contrapositive. Method: translate to *for all $x$, if A then B*; write not B and not A carefully (De Morgan, inequality boundaries, remainders); assemble *if not B then not A*; match.

**Type 2: "Which of these is a valid proof of the statement?"** Several short arguments are given. Method: for each, identify what it actually assumes and what it concludes; classify it as a proof of the original, converse, inverse or contrapositive; check the middle for errors. Accept only proofs of the original or of the contrapositive with a sound middle.

**Type 3: "Given that the following is true, which must also be true?"** This is Prf2 territory. The contrapositive of the given statement always must be true. Method: form the contrapositive and look for it among the options, possibly reworded ("only if", "necessary", "sufficient"). Reject the converse and inverse unless the given statement is an "if and only if".

**Type 4: "Find the first error."** Method: check the opening line first, because a wrong contrapositive is the commonest error. Then check each negation for boundary values and missed cases. Then check the algebra for squaring, division and sign errors.

**Type 5: "Which of these statements is true?"** Several implications about integers or reals, some true and some false. Method: for each, decide whether a quick contrapositive proof exists; for the false ones, search for a counterexample (A true, B false), using boundary values, zero, negative numbers and small composites such as 4, 6, 9.

**Timing.** Most Type 1 and Type 3 questions take under two minutes once you have the four forms written out. Writing them out is not wasted time; it is the method.

# Worked examples
::: example d1 | A quadratic expression and parity
Prove that for every integer $x$, if $x^2 - 6x + 5$ is even, then $x$ is odd.
--- solution
We prove the contrapositive: for every integer $x$, if $x$ is even then $x^2 - 6x + 5$ is odd.

Let $x$ be even, so $x = 2k$ for some integer $k$. Then
$$x^2 - 6x + 5 = 4k^2 - 12k + 5 = 2(2k^2 - 6k + 2) + 1.$$
Since $2k^2 - 6k + 2$ is an integer, $x^2 - 6x + 5$ is odd.

This proves the contrapositive, which is logically equivalent to the original statement, so the statement is proved.

Why contrapositive: the hypothesis is about a combination ($x^2 - 6x + 5$) and the conclusion about a part ($x$). Starting from $x^2 - 6x + 5 = 2m$ would leave you trying to solve a quadratic for $x$.
:::

::: example d2 | An "or" in the conclusion
Let $a$ and $b$ be integers. Prove that if $ab$ is not divisible by 3, then neither $a$ nor $b$ is divisible by 3. Then state and prove the contrapositive of the statement "if $a$ and $b$ are both not divisible by 3, then $ab$ is not divisible by 3".
--- solution
**First statement.** We prove the contrapositive. The conclusion "neither $a$ nor $b$ is divisible by 3" is "$3 \nmid a$ and $3 \nmid b$"; its negation is "$3 \mid a$ or $3 \mid b$". So the contrapositive is: if $3 \mid a$ or $3 \mid b$, then $3 \mid ab$.

If $3 \mid a$, write $a = 3k$; then $ab = 3(kb)$ is divisible by 3. If $3 \mid b$, the same argument with the roles swapped applies. So in either case $3 \mid ab$, proving the contrapositive.

**Second statement.** Its contrapositive negates "$3 \nmid ab$" to "$3 \mid ab$" and "$3 \nmid a$ and $3 \nmid b$" to "$3 \mid a$ or $3 \mid b$": *if $3 \mid ab$ then $3 \mid a$ or $3 \mid b$*. This is Euclid's lemma for the prime 3. To prove the second statement directly instead, write $a = 3j + r$ and $b = 3k + s$ with $r, s \in \{1, 2\}$; then $ab = 3(3jk + js + kr) + rs$, and $rs \in \{1, 2, 4\}$, none divisible by 3, so $3 \nmid ab$.

Note the careless-not trap: the contrapositive of the second statement is not "if $3 \mid ab$ then $3 \mid a$ and $3 \mid b$", which is false ($a = 3$, $b = 1$).
:::

::: example d2 | A cubic inequality without solving
Prove that for every real $x$, if $x^3 + 5x - 6 \ge 0$ then $x \ge 1$.
--- solution
We prove the contrapositive: for every real $x$, if $x < 1$ then $x^3 + 5x - 6 < 0$.

Let $x < 1$. The function $t \mapsto t^3$ is strictly increasing on the real numbers, so $x^3 < 1^3 = 1$. Also $5x < 5$, since multiplying by the positive number 5 preserves the inequality. Adding the two strict inequalities,
$$x^3 + 5x < 1 + 5 = 6,$$
so $x^3 + 5x - 6 < 0$. This proves the contrapositive, and hence the statement.

Remarks. The negation of "$x \ge 1$" is "$x < 1$", and of "$\ge 0$" is "$< 0$": both strict. The argument used "cubing preserves order" for all reals; the corresponding claim for squares would be false for negative $x$. As a check, $x^3 + 5x - 6 = (x - 1)(x^2 + x + 6)$ and $x^2 + x + 6$ has negative discriminant ($1 - 24 = -23$), so is always positive, confirming that the expression is negative exactly when $x < 1$. A numerical scan over $[-5, 5]$ finds the smallest $x$ with $x^3 + 5x - 6 \ge 0$ at $x = 1$.
:::

::: example d3 | Mersenne numbers
Prove that if $n \ge 2$ is an integer and $2^n - 1$ is prime, then $n$ is prime. Show that the converse is false.
--- solution
We prove the contrapositive: if $n \ge 2$ is not prime, then $2^n - 1$ is not prime.

Suppose $n \ge 2$ is not prime. Then $n$ is composite, so $n = ab$ for integers $a$, $b$ with $1 < a < n$ and $1 < b < n$. For any $x$ and positive integer $b$,
$$x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \cdots + x + 1),$$
as multiplying out the right-hand side shows (all terms cancel except $x^b$ and $-1$). Put $x = 2^a$:
$$2^n - 1 = (2^a)^b - 1 = (2^a - 1)\bigl(2^{a(b-1)} + \cdots + 2^a + 1\bigr).$$
Since $a > 1$, $2^a - 1 \ge 3 > 1$. Since $a < n$, $2^a - 1 < 2^n - 1$. So $2^a - 1$ is a factor of $2^n - 1$ strictly between 1 and $2^n - 1$, and $2^n - 1$ is not prime. This proves the contrapositive, and so the statement.

**The converse is false.** The converse says: if $n$ is prime then $2^n - 1$ is prime. Take $n = 11$, which is prime: $2^{11} - 1 = 2047 = 23 \times 89$, which is not prime.

Check of the factorisation for $n = 6 = 2 \times 3$: $2^6 - 1 = 63 = 3 \times 21$, with $3 = 2^2 - 1$. (Using $a = 3$, $b = 2$ instead gives $7 = 2^3 - 1$ as a factor: $63 = 7 \times 9$.)
:::

::: example d3 | A quantifier inside the hypothesis
Prove that for real numbers $a$ and $b$, if $a < b + \varepsilon$ for every $\varepsilon > 0$, then $a \le b$.
--- solution
We prove the contrapositive. The hypothesis is "for every $\varepsilon > 0$, $a < b + \varepsilon$"; its negation is "there exists $\varepsilon > 0$ with $a \ge b + \varepsilon$". The negation of the conclusion $a \le b$ is $a > b$. So the contrapositive is: if $a > b$, then there exists $\varepsilon > 0$ with $a \ge b + \varepsilon$.

Suppose $a > b$. Let $\varepsilon = a - b$, which is positive. Then $b + \varepsilon = a$, so $a \ge b + \varepsilon$ holds (with equality). This $\varepsilon$ witnesses the conclusion, so the contrapositive is proved, and hence the statement.

Remarks. (1) Here the strict inequality in the hypothesis lets us take $\varepsilon = a - b$ exactly; in the version with "$a \le b + \varepsilon$" in the hypothesis, we need $a > b + \varepsilon$ strictly and take $\varepsilon = \dfrac{a - b}{2}$, as in the teaching section. (2) The conclusion cannot be strengthened to $a < b$: $a = b$ satisfies the hypothesis. (3) The quantifier "for every $\varepsilon$" is inside the hypothesis and is negated with it; the outer "for all real $a$, $b$" is not.
:::

::: stretch | Fermat numbers
Prove that if $n$ is a positive integer and $2^n + 1$ is prime, then $n$ is a power of 2 (where $2^0 = 1$ counts as a power of 2). Give a counterexample to the converse.
--- solution
We prove the contrapositive: if the positive integer $n$ is **not** a power of 2, then $2^n + 1$ is not prime.

**Unpack the hypothesis.** Write $n = 2^k m$ with $m$ odd (divide out all factors of 2). Then $n$ is a power of 2 exactly when $m = 1$. So "not a power of 2" means $m$ is odd and $m \ge 3$.

**Factorise.** For odd $m$,
$$x^m + 1 = (x + 1)(x^{m-1} - x^{m-2} + x^{m-3} - \cdots - x + 1),$$
since multiplying out the right-hand side, the terms cancel in pairs leaving $x^m + 1$ (the signs alternate and the last term is $+1$ because $m - 1$ is even). Put $x = 2^{2^k}$, so $x^m = 2^{2^k m} = 2^n$:
$$2^n + 1 = \bigl(2^{2^k} + 1\bigr)\bigl(\cdots\bigr).$$

**Check the factor is proper.** $2^{2^k} + 1 \ge 2^1 + 1 = 3 > 1$. And since $m \ge 3$, $2^k < n$, so $2^{2^k} + 1 < 2^n + 1$. So $2^n + 1$ has a factor strictly between 1 and itself, and is not prime. This proves the contrapositive.

**Example.** $n = 6 = 2 \times 3$: $2^6 + 1 = 65 = 5 \times 13$, with $5 = 2^2 + 1$. $n = 12 = 4 \times 3$: $2^{12} + 1 = 4097 = 17 \times 241$, with $17 = 2^4 + 1$.

**The converse is false.** The converse says: if $n$ is a power of 2 then $2^n + 1$ is prime. For $n = 1, 2, 4, 8, 16$ it gives 3, 5, 17, 257, 65537, all prime (these are the only $n$ up to 39 with $2^n + 1$ prime). But $n = 32$ gives $2^{32} + 1 = 4294967297 = 641 \times 6700417$, as Euler found in 1732.
:::

# Common mistakes
- **Proving the converse or the inverse** and calling it a contrapositive. Check: the new hypothesis must be the negation of the original **conclusion**.
- **The careless not.** "Not (a and b odd)" is "a even or b even", not "both even".
- **Boundary errors in inequality negations.** Not ($>$) is $\le$; not ($\ge$) is $<$.
- **Negating the outer quantifier.** "For all $x$" stays "for all $x$" in the contrapositive.
- **Missing remainders** when negating "divisible by $d$": "not divisible by 3" is remainder 1 or 2.
- **Squaring an inequality** under the contrapositive's hypothesis without checking signs.
- **Not signposting.** A proof that starts "let $n$ be odd" for a statement about even squares confuses the reader and the examiner unless it says "we prove the contrapositive".
- **Overusing the method.** If a direct proof is two lines, the contrapositive adds nothing.

# Exam technique
- Write all four forms (original, converse, inverse, contrapositive) with the actual words before answering any question about which is which.
- Use De Morgan mechanically: and becomes or, or becomes and, every condition gets a "not".
- When the conclusion is an "or" or a negative, try the contrapositive first.
- For "which must be true" questions, the contrapositive of a given true statement is always an answer; look for it in reworded form.
- In "which is a valid proof", the commonest wrong option is a correct proof of the converse. It will look entirely convincing, because it is a correct proof, of the wrong statement.
- Remember the counterexamples: $2^{11} - 1 = 23 \times 89$, $2^{32} + 1 = 641 \times 6700417$, $n = 2$ for "$4 \mid n^2 \Rightarrow 4 \mid n$", $x = -3$ for "$x^2 > 4 \Rightarrow x > 2$".

# Board notes
- **TMUA**: the contrapositive is named in Arg1 (with the converse, and the relationship between their truth values), and the *Notes on Logic and Proof* present proof by contrapositive with the example "if $x^3$ is odd then $x$ is odd", and warn about the careless "not". Prf1 lists the proof types to follow and construct; Prf2 (deducing implications) frequently uses the contrapositive.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: the specifications name proof by deduction, exhaustion, counterexample and contradiction, but not the contrapositive by name. Contrapositive arguments appear inside other proofs, such as the lemma "if $n^2$ is even then $n$ is even" in the $\sqrt{2}$ proof, and are accepted as deduction.
- **Cambridge**: Part IA Discrete Mathematics treats the contrapositive explicitly and uses it in proofs about divisibility, injectivity ("if $f(a) = f(b)$ then $a = b$" is often proved as "if $a \ne b$ then $f(a) \ne f(b)$", or vice versa) and in the analysis of algorithms.

# Connections
- **Contrapositive of a statement**: the logical equivalence that makes this method valid.
- **Proof by contradiction**: a close relative; a contradiction proof that only contradicts the hypothesis is a contrapositive proof.
- **Negating compound and quantified statements**: every contrapositive needs two negations, often with De Morgan or a quantifier inside.
- **Necessary and sufficient conditions**: "B is necessary for A" is $A \Rightarrow B$, and its contrapositive says "without B, no A".
- **Errors in proofs**: proving the converse is the classic Err1 pattern for this method.
- **Paper 1 algebra**: factorisations such as $x^b - 1 = (x - 1)(x^{b-1} + \cdots + 1)$ are the engine of the power proofs.

# Summary
- To prove *if A then B*, prove *if not B then not A*; they are logically equivalent. The quantifier in front stays unchanged.
- Signpost, state the contrapositive in full, prove it (usually directly), conclude.
- Use it when the hypothesis is about a combination (square, product, sum, power) and the conclusion about parts, or when the conclusion is a negative or an "or".
- Negate carefully: De Morgan (and $\leftrightarrow$ or), strict versus non-strict inequalities, all the remainders.
- Standard results: $n$ and $n^2$ have the same parity; $3 \mid n^2 \Rightarrow 3 \mid n$; $2^n - 1$ prime $\Rightarrow n$ prime; $2^n + 1$ prime $\Rightarrow n$ a power of 2. Their converses fail.
- A proof of the converse or the inverse proves nothing about the original.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2: Arg1 (contrapositive and converse), Prf1 and Prf2.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Proof by contrapositive" (the example "if $x^3$ is odd then $x$ is odd") and the warning about inserting a careless "not", read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 5 "Contrapositive Proof", sections 5.1 to 5.3.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, section "Proving an Implication", method "Prove the Contrapositive".
- L. Euler (1732) on the factorisation $2^{32} + 1 = 641 \times 6700417$; the Great Internet Mersenne Prime Search (GIMPS) for Mersenne primes.

# Retrieval
Q: To prove "if A then B" by contrapositive, what do you assume and what do you show?
A: Assume not B; show not A.
Q: What is the contrapositive of "if a and b are odd then ab is odd"?
A: If ab is even then a is even or b is even (not "both even").
Q: What happens to the quantifier "for all x" when you form the contrapositive?
A: Nothing: it stays in front, unnegated.
Q: What is the negation of "x > 3"?
A: x is at most 3 (x ≤ 3), including the boundary.
Q: Which example does the official TMUA notes use for proof by contrapositive?
A: If x cubed is odd then x is odd, via: if x = 2p then x cubed = 8p cubed is even.
Q: Give the smallest prime n for which 2^n - 1 is not prime.
A: n = 11: 2047 = 23 x 89.
Q: Which Fermat number did Euler factorise, and what are its factors?
A: 2^32 + 1 = 641 x 6700417.
Q: Why is "if n^2 is even then n is even" proved by contrapositive rather than directly?
A: The hypothesis is about n squared; "n odd" has a formula (2k + 1) that squares easily.
Q: For which divisors d does "d divides n squared implies d divides n" hold?
A: Primes, and more generally square-free d; it fails for 4 (n = 2) and 9 (n = 3).
Q: What is the key difference in target between proof by contrapositive and proof by contradiction?
A: Contrapositive has a fixed target (not A); contradiction aims at any impossibility from A and not B.

# Questions
::: q mcq d1 id=pbcp-01 sec=1 kind=detail
Which example do the official TMUA *Notes on Logic and Proof* use to illustrate proof by contrapositive?
- [ ] If $n^2$ is even then $n$ is even.
- [x] If $x^3$ is odd then $x$ is odd.
- [ ] If $2^n - 1$ is prime then $n$ is prime.
- [ ] $\sqrt{2}$ is irrational.
- [ ] There are infinitely many primes.
--- explanation
The notes prove "if $x^3$ is odd then $x$ is odd" via "if $x$ is even then $x^3$ is even", writing $x = 2p$ and $x^3 = 8p^3 = 2(4p^3)$. The square version is similar and common in textbooks; $\sqrt{2}$ is the notes' contradiction example; the primes and Mersenne results are not in the notes.
:::

::: q mcq d1 id=pbcp-02 sec=1
For which statement is proof by contrapositive the most natural method?
- [ ] The sum of two even integers is even.
- [x] If $n^2 + 4n$ is odd then $n$ is odd.
- [ ] $\sqrt{5}$ is irrational.
- [ ] For all reals $x$, $x^2 - 2x + 2 > 0$.
- [ ] There is no largest prime.
--- explanation
The hypothesis is about a combination, the conclusion about $n$: the contrapositive "if $n$ is even then $n^2 + 4n$ is even" is one line ($4k^2 + 8k$). The even-sum statement is direct; $\sqrt{5}$ and the primes are single statements, natural for contradiction; the quadratic is direct by completing the square, $(x - 1)^2 + 1$.
:::

::: q mcq d1 id=pbcp-03 sec=2 kind=detail
Which pair of statements is logically equivalent to each other but NOT to "if A then B"?
- [ ] The original and the contrapositive.
- [x] The converse and the inverse.
- [ ] The contrapositive and the converse.
- [ ] The original and the inverse.
- [ ] The negation and the contrapositive.
--- explanation
The converse $B \Rightarrow A$ and the inverse $\neg A \Rightarrow \neg B$ are contrapositives of each other, so equivalent to each other. Neither is equivalent to the original. The original is equivalent to its contrapositive; the negation is true exactly when the original is false.
:::

::: q mcq d2 id=pbcp-04 sec=2
"For all integers $n$, if $n^2$ leaves remainder 1 on division by 4, then $n$ is odd" is true. Which statement is guaranteed true as a result?
- [ ] For all integers $n$, if $n$ is odd then $n^2$ leaves remainder 1 on division by 4.
- [ ] For all integers $n$, if $n^2$ does not leave remainder 1 on division by 4 then $n$ is even.
- [x] For all integers $n$, if $n$ is even then $n^2$ does not leave remainder 1 on division by 4.
- [ ] There is an integer $n$ such that $n$ is even and $n^2$ leaves remainder 1 on division by 4.
- [ ] For some integers $n$, if $n$ is even then $n^2$ leaves remainder 1 on division by 4.
--- explanation
The contrapositive (not odd, i.e. even, implies not remainder 1) is guaranteed. The first option is the converse and the second the inverse: both happen to be true facts about integers, but they do not follow from the given statement by logic alone. The fourth is the negation of the given statement. The fifth changes the quantifier.
:::

::: q mcq d1 id=pbcp-05 sec=3
A proof begins: "Let $n$ be odd, so $n = 2k + 1$." It is meant to prove "if $n^2$ is odd then $n$ is odd" by contrapositive. What is wrong?
- [ ] Nothing; this is the correct opening.
- [x] The contrapositive's hypothesis should be "$n$ is even", the negation of the conclusion.
- [ ] It should begin "let $n^2$ be odd".
- [ ] It should begin "suppose $n^2$ is odd and $n$ is even".
- [ ] It should begin "let $n$ be odd and $n^2$ even".
--- explanation
The contrapositive is "if $n$ is even then $n^2$ is even", so it starts "let $n$ be even". Starting with $n$ odd is the converse's hypothesis. "Let $n^2$ be odd" starts a direct proof; "$n^2$ odd and $n$ even" starts a contradiction proof; the last option is nothing standard.
:::

::: q numeric d1 id=pbcp-06 sec=3 answer=13 tol=0
In the contrapositive proof that "if $5n + 3$ is even then $n$ is odd", $n = 2k$ gives $5n + 3 = 2(5k + 1) + 1$. Evaluate $5n + 3$ when $k = 1$.
--- explanation
$k = 1$ gives $n = 2$ and $5n + 3 = 13 = 2 \times 6 + 1$, odd, as the formula $2(5k + 1) + 1$ predicts.
:::

::: q mcq d2 id=pbcp-07 sec=4 kind=detail
For which value of $d$ is the statement "for every integer $n$, if $d \mid n^2$ then $d \mid n$" FALSE?
- [ ] $d = 2$
- [ ] $d = 3$
- [ ] $d = 5$
- [ ] $d = 6$
- [x] $d = 12$
- [ ] $d = 7$
--- explanation
$d = 12 = 4 \times 3$ has a square factor: $n = 6$ gives $n^2 = 36$, divisible by 12, but $12 \nmid 6$. The statement holds for primes (2, 3, 5, 7) by Euclid's lemma and for square-free $d$ such as 6.
:::

::: q mcq d2 id=pbcp-08 sec=4
In the contrapositive proof that $3 \mid n^2$ implies $3 \mid n$, what remainder does $n^2$ leave on division by 3 when $3 \nmid n$?
- [ ] 0
- [x] 1
- [ ] 2
- [ ] 1 or 2, depending on $n$
- [ ] It depends on whether $n$ is even
--- explanation
With $n = 3k \pm 1$, $n^2 = 3(3k^2 \pm 2k) + 1$, which always leaves remainder 1. Remainder 2 never occurs for a square; that is why "squares are 0 or 1 modulo 3".
:::

::: q written d2 id=pbcp-09 sec=4 marks=4
Prove that for every integer $n$, if $n^2 + 2n$ is not divisible by 8, then $n$ is odd.
--- markscheme
- B1 States the contrapositive: if $n$ is even then $8 \mid n^2 + 2n$.
- M1 Writes $n = 2k$ and obtains $n^2 + 2n = 4k(k + 1)$ (or $4k^2 + 4k$).
- A1 Argues $k(k + 1)$ is even, as a product of consecutive integers.
- A1 Concludes $8 \mid n^2 + 2n$ and that the original statement follows.
--- model
We prove the contrapositive: for every integer $n$, if $n$ is even then $n^2 + 2n$ is divisible by 8. Let $n = 2k$. Then $n^2 + 2n = 4k^2 + 4k = 4k(k + 1)$. One of the consecutive integers $k$, $k + 1$ is even, so $k(k + 1) = 2m$ for some integer $m$, and $n^2 + 2n = 8m$. This proves the contrapositive, and hence the statement.
--- explanation
The statement has a negative hypothesis and a conclusion with a simple negation; contraposition turns both into usable formulas.
:::

::: q mcq d1 id=pbcp-10 sec=5 kind=detail
What is the correct contrapositive of "if $a$ and $b$ are odd, then $ab$ is odd"?
- [ ] If $ab$ is even, then $a$ and $b$ are even.
- [x] If $ab$ is even, then $a$ is even or $b$ is even.
- [ ] If $ab$ is odd, then $a$ and $b$ are odd.
- [ ] If $a$ or $b$ is even, then $ab$ is even.
- [ ] If $a$ and $b$ are even, then $ab$ is even.
--- explanation
By De Morgan, not ($a$ odd and $b$ odd) is ($a$ even or $b$ even). The first option is the "careless not" the official notes warn about, and it is false ($a = 2$, $b = 3$). The third is the converse; the fourth is the inverse; the fifth is a different (true) statement.
:::

::: q mcq d2 id=pbcp-11 sec=5
For real numbers $a$ and $b$, which is the contrapositive of "if $a + b \ge 20$ then $a \ge 10$ or $b \ge 10$"?
- [ ] If $a < 10$ or $b < 10$, then $a + b < 20$.
- [x] If $a < 10$ and $b < 10$, then $a + b < 20$.
- [ ] If $a \le 10$ and $b \le 10$, then $a + b \le 20$.
- [ ] If $a \ge 10$ or $b \ge 10$, then $a + b \ge 20$.
- [ ] If $a + b < 20$, then $a < 10$ and $b < 10$.
--- explanation
Not ($a \ge 10$ or $b \ge 10$) is ($a < 10$ and $b < 10$), and not ($a + b \ge 20$) is $a + b < 20$. The first option uses "or" (a careless not, and false: $a = 0$, $b = 25$). The third has the wrong boundaries. The fourth is the converse and the fifth is the inverse.
:::

::: q mcq d2 id=pbcp-12 sec=5
"If $x + y$ is irrational, then $x$ is irrational or $y$ is irrational." Which statement about this is correct?
- [x] It is true, and its contrapositive is "if $x$ and $y$ are both rational then $x + y$ is rational".
- [ ] It is true, and its contrapositive is "if $x$ or $y$ is rational then $x + y$ is rational".
- [ ] It is false, because $\sqrt{2} + (-\sqrt{2}) = 0$.
- [ ] It is true, and so is its converse.
- [ ] It is false, because $\sqrt{2} + \sqrt{2}$ is irrational.
--- explanation
The contrapositive is the easy statement "rational plus rational is rational". The "or" version is a careless not (and false: $1 + \sqrt{2}$). $\sqrt{2} + (-\sqrt{2}) = 0$ is a counterexample to the converse, not the statement. $\sqrt{2} + \sqrt{2}$ satisfies the statement rather than refuting it.
:::

::: q mcq d2 id=pbcp-13 sec=6 kind=detail
A proof of "for real $x$, if $x^3 + 5x - 6 \ge 0$ then $x \ge 1$" by contrapositive uses which fact in its key step?
- [ ] Squaring preserves inequalities.
- [x] Cubing preserves inequalities for all real numbers, so $x < 1$ gives $x^3 < 1$.
- [ ] The cubic has three real roots.
- [ ] $x^3 + 5x - 6 = 0$ only at $x = 6$.
- [ ] Dividing by $x$ preserves the inequality.
--- explanation
The contrapositive "if $x < 1$ then $x^3 + 5x - 6 < 0$" follows from $x^3 < 1$ and $5x < 5$, which uses that $t \mapsto t^3$ is increasing. Squaring does not preserve order for negatives. The cubic $(x - 1)(x^2 + x + 6)$ has only one real root, at $x = 1$. No division by $x$ is involved.
:::

::: q mcq d3 id=pbcp-14 sec=6
What is the contrapositive of "for real $a$, $b$: if $a \le b + \varepsilon$ for every $\varepsilon > 0$, then $a \le b$"?
- [ ] If $a > b$, then $a > b + \varepsilon$ for every $\varepsilon > 0$.
- [x] If $a > b$, then there exists $\varepsilon > 0$ with $a > b + \varepsilon$.
- [ ] If $a \le b$, then $a \le b + \varepsilon$ for every $\varepsilon > 0$.
- [ ] There exist $a > b$ with $a > b + \varepsilon$ for some $\varepsilon > 0$.
- [ ] If $a > b$, then there exists $\varepsilon \le 0$ with $a > b + \varepsilon$.
--- explanation
The hypothesis "for every $\varepsilon > 0$, $a \le b + \varepsilon$" negates to "there exists $\varepsilon > 0$ with $a > b + \varepsilon$", and the conclusion negates to $a > b$. The first option fails to flip the inner quantifier (and is false: tiny $a - b$, large $\varepsilon$). The third is the converse. The fourth changes the outer quantifier. The fifth negates the condition $\varepsilon > 0$, which is part of the quantifier's range and stays.
:::

::: q numeric d1 id=pbcp-15 sec=7 answer=89 tol=0
$2^{11} - 1 = 2047$ is a counterexample to the converse of "if $2^n - 1$ is prime then $n$ is prime". Given that $2047 = 23 \times q$, find $q$.
--- explanation
$2047 / 23 = 89$, and $23 \times 89 = 2047$. So $n = 11$ is prime but $2^{11} - 1$ is not.
:::

::: q mcq d2 id=pbcp-16 sec=7 kind=detail
In the proof that $2^n - 1$ prime implies $n$ prime, $n = 6$ is used as an example with $a = 2$, $b = 3$. Which proper factor of $2^6 - 1$ does the method produce?
- [ ] 2
- [x] 3
- [ ] 9
- [ ] 21
- [ ] 63
--- explanation
The factor is $2^a - 1 = 2^2 - 1 = 3$, and $63 = 3 \times 21$. With $a = 3$ instead the method gives $2^3 - 1 = 7$. 63 is not a proper factor of itself; 2 does not divide 63.
:::

::: q mcq d2 id=pbcp-17 sec=7
Which statement is TRUE?
- [ ] If $n$ is prime then $2^n - 1$ is prime.
- [ ] If $n$ is a power of 2 then $2^n + 1$ is prime.
- [x] If $2^n + 1$ is prime (for a positive integer $n$) then $n$ is a power of 2.
- [ ] If $n$ is odd then $2^n + 1$ is prime.
- [ ] If $2^n - 1$ is composite then $n$ is composite.
--- explanation
The stretch problem proves the third. The first fails at $n = 11$, the second at $n = 32$ ($641 \times 6700417$), the fourth at $n = 3$ ($9$). The last is the inverse of the Mersenne result and fails at $n = 11$ ($n$ prime, $2^{11} - 1$ composite).
:::

::: q mcq d2 id=pbcp-18 sec=8
What is the main difference between a proof by contrapositive and a proof by contradiction of "if A then B"?
- [ ] The contrapositive assumes A; contradiction assumes not A.
- [x] The contrapositive assumes not B and aims at the fixed target not A; contradiction assumes A and not B and aims at any impossibility.
- [ ] The contrapositive is only valid for integers.
- [ ] Contradiction proves the converse; contrapositive proves the original.
- [ ] There is no difference; they are the same method.
--- explanation
Both start from not B, but contradiction also assumes A, and the target is open. Every contrapositive proof can be rewritten as a contradiction proof, but not the other way round in general. Neither is restricted to integers, and both prove the original.
:::

::: q mcq d2 id=pbcp-19 sec=8 kind=detail
"For all integers $n$, if $n^2 + 3n$ is odd then $n$ is a multiple of 7." Which is correct?
- [ ] It is false: $n = 1$ gives $n^2 + 3n = 4$.
- [ ] It needs a proof by contrapositive.
- [x] It is vacuously true, because $n^2 + 3n = n(n + 3)$ is always even.
- [ ] It is false: $n = 2$ is not a multiple of 7.
- [ ] It cannot be decided.
--- explanation
One of $n$ and $n + 3$ is even (they have opposite parities), so the hypothesis is never true and the implication holds for every $n$. $n = 1$ and $n = 2$ do not make the hypothesis true, so they are not counterexamples. Spotting an impossible hypothesis first saves choosing a method at all.
:::

::: q mcq d2 id=pbcp-20 sec=9 kind=detail
A student proves "if $n^2$ is even then $n$ is even" by writing "Let $n = 2k$. Then $n^2 = 4k^2 = 2(2k^2)$, which is even." What has the student proved?
- [ ] The original statement, directly.
- [ ] The contrapositive of the original.
- [x] The converse: if $n$ is even then $n^2$ is even.
- [ ] The inverse: if $n^2$ is odd then $n$ is odd.
- [ ] Nothing, because the algebra is wrong.
--- explanation
The argument assumes $n$ even and concludes $n^2$ even: the converse. The algebra is fine, which is what makes this error convincing. The contrapositive would assume $n$ odd and conclude $n^2$ odd.
:::

::: q mcq d2 id=pbcp-21 sec=9
"Claim: for all real $x$, if $x^2 > 4$ then $x > 2$. (1) We prove the contrapositive: if $x \le 2$ then $x^2 \le 4$. (2) Let $x \le 2$. (3) Squaring, $x^2 \le 4$. (4) So the claim holds." Where is the first error?
- [ ] Line (1): the contrapositive is wrong.
- [ ] Line (2): the hypothesis should be $x < 2$.
- [x] Line (3): squaring does not preserve $\le$ for negative numbers.
- [ ] Line (4): the conclusion should be the converse.
- [ ] There is no error.
--- explanation
Line (1) is the correct contrapositive (not $x > 2$ is $x \le 2$). Line (3) fails: $x = -3 \le 2$ but $x^2 = 9$. The claim is false for the same reason, so some line had to be wrong.
:::

::: q written d3 id=pbcp-22 sec=9 marks=4
A student is asked to prove "for every integer $n$, if $n^2$ is divisible by 4 then $n$ is even". They write: "We prove the contrapositive: if $n$ is odd then $n^2$ is not divisible by 4. Let $n = 2k + 1$; then $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$, which leaves remainder 1, so is not divisible by 4." (a) Is this a correct proof? (b) A second student claims that the same method proves "if $n^2$ is divisible by 4 then $n$ is divisible by 4". Explain why they are wrong.
--- markscheme
- B1 (a) Identifies the contrapositive as correctly formed: not even is odd, not divisible by 4 is the negated hypothesis.
- B1 (a) Confirms the algebra and concludes the proof is correct.
- M1 (b) States the contrapositive for the second claim: if $4 \nmid n$ then $4 \nmid n^2$, and notes "$4 \nmid n$" includes remainder 2.
- A1 (b) Gives the counterexample $n = 2$ (or any $4k + 2$): $n^2 = 4$ divisible by 4, $n$ not.
--- model
(a) Yes. The negation of "$n$ is even" is "$n$ is odd", and the negation of "$4 \mid n^2$" is "$4 \nmid n^2$", so the contrapositive is correctly stated. The algebra shows $n^2$ leaves remainder 1 on division by 4, so the contrapositive, and hence the statement, is proved.
(b) The contrapositive of the second claim is "if $4 \nmid n$ then $4 \nmid n^2$". Not divisible by 4 means remainder 1, 2 or 3, not just odd. The case $n = 4k + 2$ gives $n^2 = 4(2k + 1)^2$, divisible by 4. For example $n = 2$: $4 \mid 4$ but $4 \nmid 2$. So the second claim is false, and the odd-case calculation does not cover it.
--- explanation
Negating "divisible by 4" gives three remainders; the first student's statement only needed the odd ones because its conclusion was "even".
:::

::: q mcq d2 id=pbcp-23 sec=10
Given that "every student who passed the TMUA attended at least three practice sessions" is true, which statement must be true?
- [ ] Every student who attended at least three sessions passed.
- [ ] Every student who did not pass attended fewer than three sessions.
- [x] Every student who attended fewer than three sessions did not pass.
- [ ] Some student who attended three sessions did not pass.
- [ ] Every student who attended at most three sessions did not pass.
--- explanation
"Passed implies at least three sessions" has contrapositive "fewer than three sessions implies did not pass". The first option is the converse and the second the inverse. The fourth might be true but is not guaranteed. The fifth mis-negates "at least three" as "at most three", which wrongly includes students with exactly three.
:::

::: q written d3 id=pbcp-24 sec=10 marks=5
Prove that for every integer $n$, if $n^2 - 1$ is not divisible by 8 then $n$ is even. Then state, with a reason, whether the converse is true.
--- markscheme
- B1 States the contrapositive: if $n$ is odd then $8 \mid n^2 - 1$.
- M1 Writes $n = 2k + 1$ and obtains $n^2 - 1 = 4k(k + 1)$.
- A1 Uses that $k(k + 1)$ is even to conclude $8 \mid n^2 - 1$, and so the original statement.
- M1 States the converse: if $n$ is even then $n^2 - 1$ is not divisible by 8.
- A1 Shows it is true: for even $n$, $n^2 - 1$ is odd, so not divisible by 8.
--- model
We prove the contrapositive: if $n$ is odd then $n^2 - 1$ is divisible by 8. Let $n = 2k + 1$. Then $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$, and since $k(k + 1)$ is a product of consecutive integers it is even, so $n^2 - 1 = 8m$ for some integer $m$. This proves the contrapositive, and so the statement.
The converse is "if $n$ is even then $n^2 - 1$ is not divisible by 8". It is true: if $n$ is even, $n^2$ is even, so $n^2 - 1$ is odd and cannot be divisible by 8. So in fact "$8 \nmid n^2 - 1$ if and only if $n$ is even".
--- explanation
Truth of a converse is never automatic; here it holds for a separate reason (parity), which must be proved.
:::
