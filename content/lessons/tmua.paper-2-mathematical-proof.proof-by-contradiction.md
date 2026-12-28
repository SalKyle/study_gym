---
id: tmua.paper-2-mathematical-proof.proof-by-contradiction
title: Proof by contradiction
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- State the logical rule behind proof by contradiction and explain, with a truth table and in words, why deriving an impossibility from "not P" proves P.
- Set up a proof by contradiction correctly: write the exact negation of the statement to be proved, including statements with "for all", "there exists", "at most one", "infinitely many" and implications.
- Reproduce and explain the standard proofs: the irrationality of $\sqrt{2}$ (two ways), the irrationality of $\log_2 3$, the infinitude of primes, and impossibility results about integers.
- Recognise when contradiction is the natural method: statements about irrational numbers, non-existence, infinitude, uniqueness and "at least one".
- Distinguish proof by contradiction from proof by contrapositive, and spot the common errors in purported contradiction proofs, as TMUA Paper 2 asks you to do.

# Prerequisites
- *Direct deductive proof* and *Proof by cases*: setting out a chain of deductions, the definitions of even, odd, divisible, rational.
- *Negating compound statements* and *Negating quantified statements*: "not (A and B)" is "not A or not B", and "not (for all x, P(x))" is "there exists x with not P(x)".
- *Contrapositive of a statement*: *if A then B* is equivalent to *if not B then not A*.

# Why proof by contradiction matters and where it is examined
Some statements give you nothing to work with. "$\sqrt{2}$ is irrational" says that something does **not** happen: there are no integers $p$ and $q$ with $p/q = \sqrt{2}$. "There are infinitely many primes" says the primes do **not** stop. "There is no largest even number", "the equation $x^2 - y^2 = 10$ has no integer solutions", "at least one of these numbers is greater than 5": each is a claim of non-existence or a claim that some bound is never reached. A direct proof starts from a hypothesis and calculates forwards, but here there is nothing to calculate with. "Irrational" is defined as "not rational", and you cannot write down a formula for a number that is not a fraction.

Proof by contradiction solves this by giving you something to work with. You **assume the opposite** of what you want to prove. That assumption is concrete: "suppose $\sqrt{2} = p/q$ for integers $p$, $q$" hands you two integers to manipulate. You then reason correctly from that assumption until you reach something impossible, a statement and its negation both holding at once. Since correct reasoning from a true assumption can never produce an impossibility, the assumption must have been false. So the original statement is true.

The method is old. Euclid's proof that there are infinitely many primes (Elements, Book IX, around 300 BC) and the Pythagorean discovery that the diagonal of a square is incommensurable with its side are the two most famous early examples, and both are in this lesson. G. H. Hardy, in *A Mathematician's Apology*, called the method "one of a mathematician's finest weapons", far finer than a chess gambit: the chess player may sacrifice a pawn, but the mathematician offers the whole game.

**Where it is examined.** The TMUA content specification lists, under Prf1, that you should "follow a proof of the following types, and in simple cases know how to construct such a proof", and proof by contradiction is one of the four named types, alongside direct deductive proof, proof by cases and disproof by counterexample. The official *Notes on Logic and Proof* use the irrationality of $\sqrt{2}$ as their worked example, and ask you to explain why the same argument fails for $\sqrt{9}$ and to adapt it to $\sqrt{p}$ for a prime $p$. In Paper 2 you will meet the method in four ways: choosing the correct opening assumption, completing or ordering a contradiction proof, finding the first error in a faulty one (Err1), and deciding which of several statements a contradiction argument actually establishes.

It matters beyond the test. A level proof units (AQA 7357, Edexcel 9MA0, OCR H240) name proof by contradiction explicitly and examine $\sqrt{2}$ and the primes by name. At Cambridge, the Part IA Discrete Mathematics course uses it constantly, and Computer Science's most famous theorem, Turing's proof that the halting problem is undecidable, is a proof by contradiction: assume a program that decides halting exists, and build a program that halts if and only if it does not.

Pause and predict: before reading on, write down the first line of a proof by contradiction that "there is no largest prime". What exactly are you assuming?

# The logic behind contradiction
A **contradiction** is a statement that is false in every situation, the standard shape being "$Q$ and not $Q$": a number that is both even and odd, a fraction in lowest terms whose top and bottom are both even, an integer strictly between 0 and 1. A proof by contradiction of a statement $P$ has this structure:

1. Assume $\neg P$ (read "not $P$").
2. Deduce, by valid steps, some statement $Q$ and also its negation $\neg Q$.
3. Conclude $P$.

Why is step 3 justified? Steps 1 and 2 together establish the implication $\neg P \Rightarrow (Q \wedge \neg Q)$. An implication is false only when its hypothesis is true and its conclusion false. The conclusion $Q \wedge \neg Q$ is **always** false. So the implication can only be true if its hypothesis $\neg P$ is false, that is, if $P$ is true. In symbols,

$$\bigl(\neg P \Rightarrow (Q \wedge \neg Q)\bigr) \;\equiv\; P.$$

You can check this mechanically with a truth table. The column for the implication matches the column for $P$ in every row.

::: viz truthtable vars=P,Q quiz=yes | Fill in each column, then check. Notice that "Q and not Q" is F in every row, so "not P -> (Q and not Q)" is true exactly when P is true: the last column copies the P column.
not P
Q and not Q
not P -> (Q and not Q)
(not P -> (Q and not Q)) <-> P
:::

A second way to see it is through the idea of **consistency**. Imagine the collection of everything you know to be true, plus your assumption $\neg P$. If every statement in the collection were true, then everything correctly deduced from it would also be true. But you deduced $Q$ and $\neg Q$, and they cannot both be true. So at least one member of the collection is false. Everything in it except $\neg P$ was already known to be true (definitions, established theorems, the hypotheses of the problem), so the false one is $\neg P$. This view tells you what you are allowed to use during the proof: **anything already known, plus the assumption**. It also tells you what you are not allowed to use: the statement $P$ itself, which would be circular.

A third view, which suits people who like rules of inference, is that a proof by contradiction is **modus tollens** in disguise. You show *if $\neg P$ then $R$*, where $R$ is something known to be false (such as "$p/q$ is in lowest terms and $p$, $q$ are both even"). Modus tollens then gives *not $\neg P$*, which is $P$. The "known false" statement does not have to be of the literal form $Q \wedge \neg Q$; it can be anything that contradicts a fact you already have, such as $1 < 0$, or "this prime divides 1", or "this positive integer is smaller than the smallest positive integer with the property".

Notice one thing that is **not** required: you do not have to know in advance which contradiction you are aiming for. In a direct proof you know the destination; in a contradiction proof you know only the starting point and you explore until something breaks. This is both the method's power and its danger. Its power is that you have an extra hypothesis to work with. Its danger, discussed in a later section, is that a mistake in the algebra also "breaks something", and an error can look like a contradiction.

Pause and predict: is "Assume $\neg P$, deduce $P$, conclude $P$" a valid proof? (It is: $\neg P$ together with $P$ is a contradiction. This form, sometimes called *consequentia mirabilis*, appears whenever an assumption turns out to defeat itself.)

# Setting up the assumption correctly
The first line of a proof by contradiction is the negation of the statement. Get it wrong and the rest of the proof proves nothing, however good it looks. This is the single most tested point in TMUA questions on the method, so you should be able to negate every common shape of statement accurately.

| Statement to prove | Assume (its negation) |
|---|---|
| $x$ is irrational | $x$ is rational: $x = p/q$ for integers $p$, $q$ with $q \ne 0$ |
| There are infinitely many primes | There are only finitely many primes, say $p_1, p_2, \dots, p_k$ |
| There is no largest $X$ | There is a largest $X$, call it $M$ |
| The equation has no integer solutions | There exist integers $x$, $y$ satisfying the equation |
| For all $n$, $P(n)$ | There exists an $n$ with not $P(n)$ |
| There exists $x$ with $P(x)$ | For all $x$, not $P(x)$ |
| At least one of $a$, $b$, $c$ exceeds 5 | All of $a$, $b$, $c$ are at most 5 |
| There is at most one such $x$ | There are at least two different such $x$, say $x_1 \ne x_2$ |
| If $A$ then $B$ (for all $x$) | There exists an $x$ with $A$ true and $B$ false |

Three rows deserve comment.

**Implications.** The negation of *if A then B* is **not** *if A then not B*. An implication fails in exactly one situation, A true and B false, so its negation is "A and not B". To prove *for all integers $n$, if $n^2$ is even then $n$ is even* by contradiction, you assume: there is an integer $n$ such that $n^2$ is even **and** $n$ is odd. You keep the hypothesis as a fact and deny the conclusion. A very common wrong opening is "assume that if $n^2$ is even then $n$ is odd", which is a different universal statement and is not the negation.

**Quantifiers.** Negating "for all" gives "there exists", and the negation applies to the condition inside: "every $x$ in the interval satisfies $f(x) > 0$" becomes "some $x$ in the interval has $f(x) \le 0$". Watch the boundary: the negation of $>$ is $\le$, not $<$.

**"At most one" and uniqueness.** To prove that something is unique, you often assume there are two different ones and derive that they are equal, contradicting "different". For example, to show the additive identity of a number system is unique, suppose $e$ and $e'$ both satisfy $a + e = a$ and $a + e' = a$ for every $a$; then $e = e + e' = e'$, so the "two different ones" are the same. Many textbooks present this as a direct proof of "any two are equal", which is cleaner. Both are acceptable; what matters is that you do not assume the thing you want.

A final setting-up point. When the assumption introduces numbers, say what kind they are and put in any restriction you are entitled to. For $\sqrt{2} = p/q$ you may take $q > 0$, and you may take the fraction **in lowest terms**, because every rational number can be written in lowest terms (cancel the highest common factor). That extra clause is what the contradiction will hit, so it must be stated in the opening line, not slipped in later.

Pause and predict: write the negation of "for every real $x$, $x^2 - 4x + 5 > 0$". Then decide whether a contradiction proof would start well from it.

(The negation is "there is a real $x$ with $x^2 - 4x + 5 \le 0$". It works: completing the square, $(x - 2)^2 + 1 \le 0$, so $(x - 2)^2 \le -1$, which contradicts the fact that squares of reals are non-negative. A direct proof by completing the square is equally short, and many examiners would prefer it.)

# The irrationality of the square root of 2
This is the proof in the official notes and the one you must be able to write from memory, explain line by line, and adapt.

**Theorem.** $\sqrt{2}$ is irrational.

We need one fact about parity first, proved in the lesson on the contrapositive: **if $n^2$ is even then $n$ is even** (because if $n$ were odd, $n = 2k + 1$, then $n^2 = 4k^2 + 4k + 1$ would be odd).

::: viz steps | The classical proof that the square root of 2 is irrational. Before revealing each step, say which fact or definition the next line will use.
**Assume the opposite.** Suppose $\sqrt{2}$ is rational. Then $\sqrt{2} = \dfrac{p}{q}$ for integers $p$, $q$ with $q > 0$, and we may take the fraction **in lowest terms**: $p$ and $q$ have no common factor greater than 1.
--- step
**Square and rearrange.** $2 = \dfrac{p^2}{q^2}$, so $p^2 = 2q^2$. Hence $p^2$ is even.
--- step
**Use the parity fact.** If $p^2$ is even then $p$ is even, so $p = 2m$ for some integer $m$.
--- step
**Substitute back.** $(2m)^2 = 2q^2$ gives $4m^2 = 2q^2$, so $q^2 = 2m^2$. Hence $q^2$ is even, and so $q$ is even.
--- step
**The contradiction.** Both $p$ and $q$ are even, so 2 is a common factor greater than 1. This contradicts "in lowest terms". So the assumption was false, and $\sqrt{2}$ is irrational.
:::

Read the proof again with these questions in mind, because TMUA asks exactly these.

- *Which line uses the lowest-terms assumption?* Only the last. Without it, there is no contradiction: $p$ and $q$ both even is perfectly possible for a fraction like $4/6$.
- *Which line uses the special property of 2?* The parity step: "if $p^2$ is even then $p$ is even" is the statement "if $2 \mid p^2$ then $2 \mid p$", which holds because 2 is prime.
- *Where would the proof break for $\sqrt{9}$?* At that same step. $p^2 = 9q^2$ tells you $9 \mid p^2$, but $9 \mid p^2$ does not imply $9 \mid p$: take $p = 3$. What is true is $3 \mid p$, so $p = 3m$, giving $9m^2 = 9q^2$, so $q^2 = m^2$, which says nothing about $q$ being divisible by 3. Indeed $p = 3$, $q = 1$ satisfies $p^2 = 9q^2$ in lowest terms. No contradiction arises, which is just as well, because $\sqrt{9} = 3$ is rational. A proof technique that "proved" $\sqrt{9}$ irrational would be broken; testing a proof on a case where the conclusion is false is an excellent way to locate the step that does the real work.

**Adapting to $\sqrt{p}$ for a prime $p$.** Replace 2 by the prime $p$ throughout (rename the fraction $a/b$ to avoid a clash of letters). The key fact becomes "if $p \mid a^2$ then $p \mid a$", which is true for primes by **Euclid's lemma**: if a prime divides a product $xy$, it divides $x$ or $y$; apply it with $x = y = a$. The proof then runs exactly as before. For $\sqrt{6}$, which is not the square root of a prime, you can run the argument with the prime 2: $a^2 = 6b^2$ makes $a^2$ even, so $a = 2m$; then $4m^2 = 6b^2$, so $2m^2 = 3b^2$; so $3b^2$ is even, and since 3 is odd, $b^2$ is even, so $b$ is even. Both are even: contradiction. Worked example 4 sets this out in full.

**A second proof, by the "smallest counterexample".** This version uses the well-ordering principle: every non-empty set of positive integers has a least element. Suppose $\sqrt{2} = p/q$ with $p, q$ positive integers, and choose the representation with $q$ **as small as possible**. Since $1 < \sqrt{2} < 2$, we have $q < p < 2q$. Now consider
$$\frac{2q - p}{p - q}.$$
Its denominator $p - q$ is a positive integer smaller than $q$ (because $p < 2q$). And it equals $\sqrt{2}$: using $p = \sqrt{2}\,q$,
$$\frac{2q - \sqrt{2}q}{\sqrt{2}q - q} = \frac{2 - \sqrt{2}}{\sqrt{2} - 1} = \frac{\sqrt{2}(\sqrt{2} - 1)}{\sqrt{2} - 1} = \sqrt{2}.$$
So we have written $\sqrt{2}$ as a fraction with a smaller positive denominator than the smallest one: a contradiction. This proof never mentions parity, and it has a geometric meaning: cut a square of side $p - q$ from an isosceles right triangle and the leftover is a smaller isosceles right triangle with integer sides, so integer sides would give an infinite descent of ever smaller integer triangles. The "minimal counterexample" pattern is itself a standard tool, and you will see it again in the lesson on infinitely many primes of a special form.

**A third view, through prime factorisation.** Write $p^2 = 2q^2$. In the prime factorisation of a square, every prime appears to an **even** power. So 2 appears an even number of times in $p^2$, but an odd number of times in $2q^2$ (an even number from $q^2$, plus one). By uniqueness of prime factorisation, the same number cannot have both, contradiction. This version generalises at once: $\sqrt{n}$ is irrational for every positive integer $n$ that is not a perfect square, because some prime appears to an odd power in $n$.

Pause and predict: does the parity proof need the fraction to be in lowest terms, or would "$p$ and $q$ not both even" be enough? (Enough, and it is all the proof uses. Lowest terms is simply the standard way to guarantee it.)

# Infinitely many primes
**Theorem (Euclid).** There are infinitely many prime numbers.

**Proof.** Suppose not: suppose there are only finitely many primes, and list all of them as $p_1, p_2, \dots, p_k$. Let
$$N = p_1 p_2 \cdots p_k + 1.$$
$N$ is an integer greater than 1, so it has at least one prime factor $r$ (every integer greater than 1 is prime or a product of primes). Since our list contains every prime, $r$ is one of the $p_i$. But $p_i$ divides the product $p_1 p_2 \cdots p_k$, and $p_i$ divides $N$, so $p_i$ divides their difference, which is $N - p_1 \cdots p_k = 1$. No prime divides 1. This contradiction shows that the list cannot contain every prime, so there are infinitely many. $\blacksquare$

There is a misreading of this proof that is so common it appears regularly as a TMUA distractor: **"$N$ is a new prime."** The proof does not say that, and it is false. Taking the first six primes,
$$2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509,$$
which is not prime. What the proof says is that $N$ has a prime factor **not in the list**. That factor may be $N$ itself (it is for the first five primes: 3, 7, 31, 211 and 2311 are all prime), or it may be something like 59.

The misreading is not harmless. A student who thinks the proof claims "$N$ is prime" may decide the proof is wrong when shown 30031, or may write "so $N$ is a prime bigger than all the $p_i$", which is an unjustified step that a mark scheme penalises.

| Primes used | $N = $ product $+ 1$ | Factorisation of $N$ |
|---|---|---|
| 2 | 3 | prime |
| 2, 3 | 7 | prime |
| 2, 3, 5 | 31 | prime |
| 2, 3, 5, 7 | 211 | prime |
| 2, 3, 5, 7, 11 | 2311 | prime |
| 2, 3, 5, 7, 11, 13 | 30031 | $59 \times 509$ |
| 2, 3, 5, 7, 11, 13, 17 | 510511 | $19 \times 97 \times 277$ |

Notice too that the argument does not need the $p_i$ to be the **first** $k$ primes. It works with any finite list of primes: the number (product) + 1 always has a prime factor outside the list. That is how the proof shows that no finite list is complete.

**Is Euclid's proof really a contradiction proof?** Arguably it is a direct proof dressed up. The direct version reads: "given any finite list of primes, the number (product) + 1 has a prime factor not in the list; so no finite list contains all primes." That statement is exactly what infinitude means. Many mathematicians prefer this direct form because it shows something constructive: from any finite list you can produce a new prime. When a contradiction proof never actually uses its assumption until the very last line, it can usually be rewritten directly, and the rewrite is often clearer. You will not lose marks in TMUA for either form, but you should be able to recognise both as correct.

**Variations.** The same idea, with a twist, shows that there are infinitely many primes of the form $4k + 3$ (the stretch problem). Two further results use contradiction with no clever construction at all:

- *There is no largest even number.* Suppose $M$ is the largest even number. Then $M + 2$ is even and larger than $M$: contradiction.
- *There is no smallest positive rational number.* Suppose $r$ is the smallest. Then $r/2$ is a positive rational smaller than $r$: contradiction.

These are short, but notice that each still has the full structure: a precise assumption, a deduction, a named contradiction, a conclusion.

::: viz numberline from=0 to=40 int=yes x=30 | Drag n. A is "n is a prime that divides 2 x 3 x 5 x 7 x 11 x 13 + 1 = 30031" and B is "n is greater than 13". Try every prime up to 13: none of them makes A true, because each leaves remainder 1. A prime factor of 30031 must lie outside the list, and in fact the smallest is 59, off the right of this line.
A: 30031 - n*floor(30031/n) = 0 and n > 1
B: n > 13
:::

# Contradiction with integers, equations and inequalities
A large family of TMUA-style results says that some equation or condition has **no** integer solutions. Contradiction is the natural framing: assume a solution exists, then show it violates a remainder condition.

**No integer solutions to $a^2 - 4b = 2$.** Suppose integers $a$, $b$ satisfy $a^2 = 4b + 2$. The right-hand side is even, so $a^2$ is even, so $a$ is even, so $a = 2m$ and $a^2 = 4m^2$ is a multiple of 4. But $4b + 2$ leaves remainder 2 on division by 4. A number cannot leave remainders 0 and 2 on division by 4: contradiction. The same proof says squares leave remainder 0 or 1 on division by 4, and is the logic behind the fact, used again and again, that $x^2 + y^2$ never leaves remainder 3 on division by 4.

**No integer solutions to $x^2 - y^2 = 10$.** Suppose there were. Factorise: $(x - y)(x + y) = 10$. The two factors $x - y$ and $x + y$ differ by $2y$, an even number, so they have the **same parity**. If both are odd, their product is odd, but 10 is even. If both are even, their product is a multiple of 4, but 10 is not. Either way, contradiction. (Compare $x^2 - y^2 = 12$, which does have solutions, for example $x = 4$, $y = 2$: here both factors can be even, $2 \times 6 = 12$. The general fact is that $x^2 - y^2$ can never be $\equiv 2 \pmod 4$.)

Notice how proof by cases sits inside proof by contradiction here. That combination is very common, and the case split must be exhaustive just as in a direct proof by cases.

**An odd-coefficient quadratic has no rational roots.** *If $a$, $b$, $c$ are odd integers, then $ax^2 + bx + c = 0$ has no rational solution.* Suppose $x = p/q$ is a solution in lowest terms. Multiply by $q^2$: $ap^2 + bpq + cq^2 = 0$. Lowest terms means $p$ and $q$ are not both even, so there are three cases.
- $p$ odd, $q$ odd: all three terms are odd, and odd + odd + odd is odd, so not 0.
- $p$ even, $q$ odd: $ap^2$ and $bpq$ are even, $cq^2$ is odd, so the sum is odd.
- $p$ odd, $q$ even: $ap^2$ is odd, the others even, so the sum is odd.

In every case the left-hand side is odd, so it cannot equal 0, which is even. Contradiction. (A computer search over every odd $a$, $b$, $c$ between $-15$ and $15$ finds no case with a perfect-square discriminant, which is consistent with the theorem but is not a proof of it.)

**Inequalities.** Contradiction is often the cleanest way to prove an inequality whose direct proof needs a trick. Consider: *for every positive real $x$, $x + \dfrac{1}{x} \ge 2$.* Suppose not: there is $x > 0$ with $x + \dfrac{1}{x} < 2$. Multiply by $x$, which is positive so the inequality is preserved: $x^2 + 1 < 2x$, so $x^2 - 2x + 1 < 0$, that is $(x - 1)^2 < 0$. A real square is never negative: contradiction.

Pay attention to the line "multiply by $x$, which is positive". In a contradiction proof you are working under an assumption and it is easy to forget the conditions on your variables; multiplying an inequality by something of unknown sign is one of the classic errors TMUA plants in faulty proofs.

::: viz plot x=0:6 y=0:8 | Change c. The curve is y = x + 1/x for x > 0, and the horizontal line is y = c. For c below 2 the line never meets the curve: the assumption "x + 1/x < 2 for some x > 0" has no witness. At c = 2 the line just touches at x = 1, the equality case (x - 1)^2 = 0.
y = x + 1/x
y = c
param c = 1.5 [0, 6]
:::

**Pigeonhole arguments.** "If 13 people are in a room, at least two share a birth month" is a proof by contradiction at heart: suppose no two share a month; then the 13 people occupy 13 different months, but there are only 12. More generally, if $n + 1$ objects go into $n$ boxes, some box holds at least two, because if every box held at most one there would be at most $n$ objects. A frequent TMUA move is to combine pigeonhole with remainders: among any $n + 1$ integers, two leave the same remainder on division by $n$, so their difference is divisible by $n$.

**Averages.** *If the mean of $a$, $b$, $c$ is 6, then at least one of them is at least 6.* Suppose all three are less than 6. Then $a + b + c < 18$, so the mean is less than 6: contradiction. "At least one" statements are almost always proved this way, because their negation "all of them fail" gives you something uniform to add up.

**Logarithms.** *$\log_2 3$ is irrational.* Suppose $\log_2 3 = p/q$ with $p$, $q$ positive integers (it is positive because $3 > 1$). Then $2^{p/q} = 3$, so $2^p = 3^q$. The left side is even (as $p \ge 1$) and the right side is odd: contradiction. This is a worked example below, with the details that mark schemes look for.

# Negations that go wrong, and contradictions that are not
The method is only as good as its two ends: the assumption at the start and the contradiction at the end. Both can be faked. This section collects the errors that TMUA builds faulty proofs from, so that you can recognise them on sight.

**Error 1: the wrong assumption.** A "proof" that $\sqrt{2} + \sqrt{3}$ is irrational that begins "assume $\sqrt{2} + \sqrt{3}$ is an integer" has assumed something stronger than the negation. Showing that it is not an integer proves only that it is not an integer. The negation of "irrational" is "rational", full stop. Similarly, negating "for all $n \ge 1$, $f(n) > 0$" as "for all $n \ge 1$, $f(n) \le 0$" is wrong: one bad $n$ is enough.

**Error 2: assuming the conclusion.** A proof of "$P$" that uses $P$ along the way, even implicitly, is circular. For example, in proving there are infinitely many primes, writing "let $p$ be a prime larger than every $p_i$" assumes what is to be proved.

**Error 3: the "contradiction" is with something that was never established.** "We obtain $p$ even, contradicting the fact that $p$ is odd" is only a contradiction if the proof showed or assumed that $p$ is odd. Students often import a property they expected to hold. Before accepting a contradiction, check: are both halves, $Q$ and $\neg Q$, genuinely established?

**Error 4: an invalid step produces the "contradiction".** Since any mistake in reasoning can produce a false statement, a contradiction proof with an algebra error will often reach a contradiction anyway, and appear to succeed. Typical culprits are dividing by something that might be zero, squaring both sides of an equation or inequality (squaring can introduce false solutions and does not preserve $<$ for negative numbers), and multiplying an inequality by a negative quantity. In a direct proof an error usually leads to a wrong answer that you notice; in a contradiction proof the "wrong answer" is exactly what you were hoping for. Be most suspicious of a contradiction that arrives too easily.

**Error 5: proving the wrong thing.** Assuming "not $P$" and deriving a contradiction proves $P$. It does not prove $P$'s converse, and it does not prove a stronger statement. If the assumption was "$n^2$ even and $n$ odd", the conclusion is "if $n^2$ is even then $n$ is even", not "$n$ is even" for all $n$.

**Error 6: stopping one step short.** A proof that ends "so $p$ and $q$ are both even" without saying why that is impossible (the lowest-terms clause) is incomplete. Mark schemes give the final mark for naming the contradiction and stating the conclusion.

Here is a faulty proof of a false statement. Find the first wrong line before reading the diagnosis.

> *Claim:* there is no real number $x$ with $x^2 = x$ other than $x = 1$.
> (1) Suppose $x$ is real, $x^2 = x$ and $x \ne 1$.
> (2) Divide both sides by $x$: $x = 1$.
> (3) This contradicts $x \ne 1$.
> (4) So the only real solution is $x = 1$.

Line (2) is wrong: it divides by $x$, which could be zero, and $x = 0$ is a second solution. The "contradiction" in line (3) is real, but it was manufactured by the invalid step, exactly as in Error 4. The correct deduction is $x^2 - x = 0$, so $x(x - 1) = 0$, so $x = 0$ or $x = 1$; under the assumption $x \ne 1$ we get $x = 0$, a genuine solution and no contradiction at all.

**A subtler error: a contradiction proof that does not use its assumption.** If you assume $\neg P$ and then derive a contradiction without ever using $\neg P$, you have shown that your other "known" facts are inconsistent, which means one of them is false, or that you have made an error. A real contradiction proof always uses the assumption somewhere. When you check a proof, find the line that uses it.

# Contradiction, contrapositive and direct proof
Three methods can prove an implication *if A then B*.

| Method | You assume | You show |
|---|---|---|
| Direct | A | B |
| Contrapositive | not B | not A |
| Contradiction | A **and** not B | something impossible |

The contradiction method gives you the most to work with, two assumptions rather than one, and it lets you aim at **any** impossibility rather than one fixed target. That is why it is the most flexible. It is also why it is the easiest to abuse.

The relationship with the contrapositive is close. A proof by contrapositive shows *not B $\Rightarrow$ not A*. If you write it inside the frame "assume A and not B; ...; so not A, contradicting A", you have a proof by contradiction whose contradiction is with the hypothesis A. That is legitimate but roundabout. If, in a contradiction proof, you never use the assumption A until the final line where you contradict it, then you really wrote a contrapositive proof, and it reads better presented as one.

For example, "if $n^2$ is even then $n$ is even":
- *By contrapositive:* if $n$ is odd, $n = 2k + 1$, then $n^2 = 2(2k^2 + 2k) + 1$ is odd. Done.
- *By contradiction:* suppose $n^2$ is even and $n$ is odd. Then $n = 2k + 1$, so $n^2 = 2(2k^2 + 2k) + 1$ is odd, contradicting $n^2$ even.

Both are correct. The first is cleaner. The second shows the structure: the algebra is identical, and the "contradiction" is only the hypothesis being violated.

**When to choose contradiction.**
- The statement is a **negative**: irrational, no solution, not divisible, impossible.
- The statement is about **infinity**: infinitely many, no largest, no smallest.
- The statement says **at least one** of several things holds, or that something is **unique**.
- The negation gives you a concrete object to compute with, such as a fraction $p/q$, a finite list, a smallest counterexample or a solution $(x, y)$.

**When not to.** If a direct proof is available and short, use it. A proof by contradiction of "the sum of two even numbers is even" ("suppose $2a + 2b$ is odd...") adds nothing and is harder to follow.

**Proofs that combine methods.** In real problems the methods nest. The $x^2 - y^2 = 10$ argument is a contradiction containing a proof by cases. The $\sqrt{2}$ proof is a contradiction containing a use of a contrapositive result ("$p^2$ even implies $p$ even"). Being able to name each layer is what TMUA's "which method is used in this proof" questions check.

Pause and predict: classify this argument. "Suppose the product of two consecutive integers were odd. Then both integers would be odd. But one of two consecutive integers is even." Is it a valid proof that the product of two consecutive integers is even, and which method is it? (Valid: a proof by contradiction. The step "a product is odd only if both factors are odd" is correct. A direct proof by cases on parity would do just as well.)

# How TMUA tests proof by contradiction, with a method for each type
**Type 1: "Which is the correct first line?"** You are given a statement and several possible opening assumptions. Method: write the statement in standard form (identify any "for all", any "if ... then ...", any "at least" or "infinitely many"), negate it carefully using the table earlier in this lesson, and match. Typical wrong options negate the conclusion only of an implication but also drop the hypothesis, assume something too strong (an integer instead of a rational), or keep a "for all" that should become "there exists".

**Type 2: "Complete or order the proof."** Given shuffled lines of a contradiction proof, the assumption comes first, the contradiction and conclusion last. In between, each line must follow from earlier lines. A good check is to underline, in each line, the earlier fact it uses.

**Type 3: "Where is the first error?"** Work through line by line asking three questions: is this line a correct consequence of earlier lines and known facts? Does it divide by zero, square an inequality, multiply by a negative, or reverse an implication? Is the "contradiction" really between two established statements? The first line that fails is the answer. Remember that the opening assumption itself can be the error.

**Type 4: "What does this argument prove?"** Sometimes a correct contradiction argument is given, and you must say what it establishes. The answer is the negation of the assumption, no more. If the assumption was "there exist positive integers $x$, $y$ with ...", the conclusion is "there are no positive integers $x$, $y$ with ...", which says nothing about negative integers or zero.

**Type 5: "Why does this proof fail when adapted?"** Following the official notes, TMUA may give the $\sqrt{2}$ proof adapted to $\sqrt{4}$, $\sqrt{9}$ or $\sqrt{12}$ and ask where it breaks. Method: find the line that uses a property special to the original number, usually "if $k \mid p^2$ then $k \mid p$", which needs $k$ to be prime (or at least square-free).

**Timing.** Paper 2 gives about two and a half minutes per question. Recognising the assumption and the contradiction is quick; checking every line of a long faulty proof is not, so start with the lines that do something risky (division, squaring, inequalities, "so it must be prime").

# Worked examples
::: example d1 | Rational plus irrational
Prove that if $r$ is rational and $x$ is irrational, then $r + x$ is irrational.
--- solution
Suppose, for a contradiction, that $r$ is rational, $x$ is irrational and $r + x$ is rational.

Write $r = \dfrac{a}{b}$ and $r + x = \dfrac{c}{d}$ with $a, b, c, d$ integers and $b, d \ne 0$. Then
$$x = (r + x) - r = \frac{c}{d} - \frac{a}{b} = \frac{bc - ad}{bd}.$$
Here $bc - ad$ and $bd$ are integers and $bd \ne 0$, so $x$ is rational.

This contradicts the hypothesis that $x$ is irrational. Hence $r + x$ is irrational.

Notes for the mark scheme: the assumption keeps both hypotheses and negates only the conclusion; the denominator is shown to be non-zero; the contradiction is named. The same proof shows that a non-zero rational times an irrational is irrational (write $x = \dfrac{rx}{r}$). Note that the sum of two irrationals can be rational: $\sqrt{2} + (-\sqrt{2}) = 0$.
:::

::: example d2 | A logarithm that is not a fraction
Prove that $\log_2 3$ is irrational.
--- solution
Suppose, for a contradiction, that $\log_2 3$ is rational. Since $3 > 1$, $\log_2 3 > 0$, so we can write $\log_2 3 = \dfrac{p}{q}$ with $p$ and $q$ **positive** integers.

By the definition of logarithm, $2^{p/q} = 3$. Raise both sides to the power $q$: $2^p = 3^q$.

Since $p \ge 1$, $2^p$ is even. Since 3 is odd, $3^q$ is a product of odd numbers and so is odd. An integer cannot be both even and odd: contradiction.

Hence $\log_2 3$ is irrational.

Check of the positivity step: it matters. If $p$ could be 0 the left-hand side would be $2^0 = 1$, which is odd, and the argument would fail. Numerically $\log_2 3 \approx 1.585$, between 1 and 2, as $2 < 3 < 4$ predicts.
:::

::: example d2 | No integer solutions
Prove that there are no integers $x$ and $y$ such that $x^2 - y^2 = 10$.
--- solution
Suppose, for a contradiction, that integers $x$ and $y$ satisfy $x^2 - y^2 = 10$. Then $(x - y)(x + y) = 10$.

The difference $(x + y) - (x - y) = 2y$ is even, so $x - y$ and $x + y$ are both even or both odd.

*Case 1: both odd.* Their product is odd, but 10 is even. Contradiction.

*Case 2: both even.* Write $x - y = 2s$ and $x + y = 2t$. Their product is $4st$, a multiple of 4, but 10 is not a multiple of 4. Contradiction.

The two cases are exhaustive, so in every case we reach a contradiction. Hence there are no integer solutions.

Remark: the same argument shows that $x^2 - y^2$ is never of the form $4k + 2$. A check by computer over all $x$, $y$ from $-50$ to $50$ finds no solution of $x^2 - y^2 = 10$, while $x^2 - y^2 = 12$ has $(4, 2)$.
:::

::: example d3 | The square root of 6 and the sum of two roots
(a) Prove that $\sqrt{6}$ is irrational. (b) Hence prove that $\sqrt{2} + \sqrt{3}$ is irrational.
--- solution
**(a)** Suppose $\sqrt{6} = \dfrac{a}{b}$ with $a$, $b$ positive integers and the fraction in lowest terms. Then $a^2 = 6b^2$, so $a^2$ is even and therefore $a$ is even: $a = 2m$. Substituting, $4m^2 = 6b^2$, so $2m^2 = 3b^2$. Hence $3b^2$ is even. Since 3 is odd, $b^2$ must be even (odd times odd is odd), so $b$ is even. Then $a$ and $b$ share the factor 2, contradicting lowest terms. So $\sqrt{6}$ is irrational.

**(b)** Suppose $\sqrt{2} + \sqrt{3} = r$ with $r$ rational. Square both sides:
$$2 + 2\sqrt{6} + 3 = r^2, \quad\text{so}\quad \sqrt{6} = \frac{r^2 - 5}{2}.$$
The right-hand side is rational, because rationals are closed under multiplication, subtraction and division by a non-zero rational. So $\sqrt{6}$ is rational, contradicting part (a). Hence $\sqrt{2} + \sqrt{3}$ is irrational.

Why squaring is safe here: we squared an *equation*, which gives a true consequence (if $s = r$ then $s^2 = r^2$). Squaring only causes trouble when you need to reverse it, which we never do. Numerically $\sqrt{2} + \sqrt{3} \approx 3.146$, irritatingly close to $\pi$ but provably not rational.
:::

::: example d3 | Spotting the flaw
A student writes: "Claim: if $n$ is an integer and $n^2$ is divisible by 4, then $n$ is divisible by 4. Proof: suppose $n^2$ is divisible by 4 and $n$ is not divisible by 4. Then $n = 4k + 1$ or $n = 4k + 3$. In the first case $n^2 = 16k^2 + 8k + 1$, and in the second $n^2 = 16k^2 + 24k + 9$; both are odd, so neither is divisible by 4. Contradiction." Is the claim true? Identify the error.
--- solution
The claim is **false**: $n = 2$ gives $n^2 = 4$, divisible by 4, while $n = 2$ is not divisible by 4.

The error is in the case split. "Not divisible by 4" means the remainder on division by 4 is 1, 2 or 3, so there are three cases: $n = 4k + 1$, $n = 4k + 2$, $n = 4k + 3$. The student omitted $n = 4k + 2$. In that case $n^2 = 16k^2 + 16k + 4 = 4(4k^2 + 4k + 1)$, which **is** divisible by 4, and no contradiction arises.

So the negation of the conclusion was written as an incomplete list, and the "contradiction" was reached only in the cases considered. This is the classic Err1 pattern: a proof by contradiction can only be as complete as its case analysis. The correct statement is "if $n^2$ is divisible by 4 then $n$ is even", and the student's working (with the odd cases) proves exactly that.
:::

::: stretch | Infinitely many primes of the form 4k + 3
Prove that there are infinitely many primes that leave remainder 3 on division by 4. You may use the fact that the product of numbers each leaving remainder 1 on division by 4 also leaves remainder 1.
--- solution
Suppose, for a contradiction, that there are only finitely many such primes, $p_1, p_2, \dots, p_k$. (There is at least one, namely 3, so the list is not empty.) Let
$$N = 4p_1 p_2 \cdots p_k - 1.$$

**$N$ leaves remainder 3 on division by 4**, since $N = 4(p_1 \cdots p_k - 1) + 3$. In particular $N$ is odd and $N > 1$.

**$N$ has a prime factor of the form $4k + 3$.** Every prime factor of $N$ is odd, so leaves remainder 1 or 3 on division by 4. If every prime factor left remainder 1, then $N$, as their product, would leave remainder 1 (the given fact). It leaves 3, so at least one prime factor $r$ leaves remainder 3.

**$r$ is not in the list.** If $r = p_i$ for some $i$, then $r$ divides $4p_1 \cdots p_k$ and divides $N$, so it divides their difference, which is 1. No prime divides 1. Contradiction.

So the list was incomplete, and there are infinitely many primes of the form $4k + 3$.

Why $-1$ and not $+1$? The number $4p_1 \cdots p_k + 1$ leaves remainder 1 on division by 4, and a number with remainder 1 can be a product of primes that all leave remainder 3 (for example $3 \times 7 = 21 = 4 \times 5 + 1$), so it need not have a prime factor of the right type. Example with the list $3, 7, 11$: $N = 4 \times 231 - 1 = 923 = 13 \times 71$, and $71 = 4 \times 17 + 3$ is a new prime of the right form. The analogous result for primes $4k + 1$ is also true, but needs a different idea (Dirichlet's theorem on primes in arithmetic progressions covers all such cases, with much harder proof).
:::

# Common mistakes
- **Negating an implication as another implication.** The negation of "if A then B" is "A and not B", not "if A then not B".
- **Assuming too much.** "Assume $x$ is an integer" instead of "assume $x$ is rational"; "assume all $n$ fail" instead of "assume some $n$ fails".
- **Forgetting "in lowest terms"** in irrationality proofs, so that "both even" is not a contradiction of anything.
- **Reading Euclid's proof as "product + 1 is prime".** It has a prime factor outside the list; $30031 = 59 \times 509$.
- **Manufactured contradictions.** Dividing by zero, squaring inequalities, multiplying by a negative, or a missing case, giving a false "contradiction".
- **Not naming the contradiction.** End with which two statements clash and what that proves.
- **Using contradiction when a direct proof is shorter.** Not wrong, but harder to read and easier to get wrong.
- **Adapting the $\sqrt{2}$ proof to a non-prime** without checking that "if $k \mid p^2$ then $k \mid p$" still holds.

# Exam technique
- Write the first line in full: "Suppose, for a contradiction, that ...". The negation is where most marks are won or lost.
- For irrationality, always state "with $p$, $q$ integers, $q \ne 0$, in lowest terms" (or "with $q$ as small as possible").
- In multiple-choice "first line" questions, eliminate options that keep "for all" when the negation needs "there exists", and options that negate the hypothesis of an implication.
- In "find the error" questions, scan for division, squaring and inequality steps before reading anything else.
- Test an adapted proof on a case where the conclusion is false ($\sqrt{4}$, $\sqrt{9}$): the line that still "works" there is the line that is wrong.
- Remember the table: $N = p_1 \cdots p_k + 1$ is prime for the first five primes, composite for the first six.

# Board notes
- **TMUA**: proof by contradiction is one of the four proof types in Prf1, which asks you to follow such proofs and construct them in simple cases. The *Notes on Logic and Proof* use $\sqrt{2}$ and set the $\sqrt{9}$ and $\sqrt{p}$ adaptations as exercises. Errors in contradiction proofs feed Err1 and Err2 questions.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: proof by contradiction is named in the A level (not AS) content, with "the irrationality of $\sqrt{2}$ and the infinity of primes" given as the standard examples. A level questions are written proofs, so the opening sentence and the closing sentence each carry marks.
- **Cambridge**: Part IA Discrete Mathematics uses contradiction for irrationality, infinitude, the pigeonhole principle and (via diagonalisation) uncountability; Computation Theory in Part IB uses it for the undecidability of the halting problem.

# Connections
- **Proof by contrapositive**: a close relative; a contradiction proof that contradicts only the hypothesis is a contrapositive proof in disguise.
- **Negating quantified statements**: the opening assumption is a negation, often of a quantified statement.
- **Proof by cases**: many contradiction proofs split into cases, which must be exhaustive.
- **Errors in proofs**: manufactured contradictions are a favourite Err1 pattern.
- **Disproof by counterexample**: the opposite job. A counterexample disproves "for all"; a contradiction proves it.
- **Paper 1 number work**: surds, logarithms and prime factorisation supply the facts that the contradictions break.

# Summary
- To prove $P$: assume $\neg P$, deduce an impossibility, conclude $P$. It works because $\neg P \Rightarrow (Q \wedge \neg Q)$ is equivalent to $P$.
- The negation of "if A then B" is "A and not B"; of "for all" is "there exists ... not"; of "irrational" is "rational in lowest terms".
- $\sqrt{2}$: $p^2 = 2q^2$ forces $p$, $q$ both even, contradicting lowest terms. The proof fails for $\sqrt{9}$ because $9 \mid p^2$ does not give $9 \mid p$.
- Euclid: (product of all primes) + 1 has a prime factor outside the list. It need not itself be prime.
- Use contradiction for negatives, infinitude, "at least one", uniqueness, and whenever the negation hands you an object to compute with.
- Check that the contradiction is real: both halves established, no invalid step, assumption actually used.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2, Prf1 ("Proof by contradiction") and Err1 to Err2.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section on proof by contradiction: the $\sqrt{2}$ proof and Exercise O, read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 6 "Proof by Contradiction", including irrationality and the infinitude of primes.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, section "Proof by Contradiction", and Chapter 2 on the well ordering principle.
- G. H. Hardy, *A Mathematician's Apology* (1940), section 12, on Euclid and $\sqrt{2}$.
- AQA 7357 A-level Mathematics specification, Section A (Proof), A1.

# Retrieval
Q: What is the logical form of a proof by contradiction of P?
A: Assume not P, deduce a statement and its negation, conclude P; valid because (not P implies a contradiction) is equivalent to P.
Q: What is the negation of "if A then B", the assumption for proving an implication by contradiction?
A: A and not B.
Q: What extra condition on p/q makes the square root of 2 proof work?
A: The fraction is in lowest terms (p and q not both even).
Q: Which step of the square root of 2 proof fails for the square root of 9?
A: "9 divides p squared, so 9 divides p": false, e.g. p = 3.
Q: Is 2 x 3 x 5 x 7 x 11 x 13 + 1 prime?
A: No: 30031 = 59 x 509. Euclid's proof only says it has a prime factor outside the list.
Q: Why must squares leave remainder 0 or 1 on division by 4?
A: Even n gives n squared = 4m squared; odd n = 2k + 1 gives 4(k squared + k) + 1.
Q: How do you prove log base 2 of 3 is irrational?
A: Assume it equals p/q with p, q positive; then 2^p = 3^q, even equals odd.
Q: Name three steps that can manufacture a false contradiction.
A: Dividing by something possibly zero, squaring an inequality, multiplying an inequality by a negative (also a missing case).
Q: Which TMUA specification item lists proof by contradiction?
A: Prf1, with direct proof, proof by cases and disproof by counterexample.
Q: Why does the 4k + 3 primes proof use 4(product) - 1 rather than + 1?
A: The - 1 number leaves remainder 3, so it must have a prime factor of the form 4k + 3; a remainder 1 number need not.

# Questions
::: q mcq d1 id=pbcon-01 sec=1 kind=detail
In the TMUA content specification, under which item is proof by contradiction listed?
- [ ] Arg1, with the converse and the contrapositive.
- [x] Prf1, as one of the proof types to follow and, in simple cases, construct.
- [ ] Err1, as a common error in purported proofs.
- [ ] Prf3, with conjectures from small cases.
- [ ] Arg4, with negation of statements.
--- explanation
Prf1 names four types of proof: direct deductive proof, proof by cases, proof by contradiction and disproof by counterexample. Arg1 is about the converse and contrapositive of statements; Err1 is identifying errors; Prf3 is conjectures; Arg4 is negation, which you need for the opening line but is not where the method itself is listed.
:::

::: q mcq d1 id=pbcon-02 sec=1
For which of these statements is proof by contradiction the most natural method?
- [ ] The sum of two odd integers is even.
- [ ] $(a + b)^2 = a^2 + 2ab + b^2$ for all real $a$, $b$.
- [x] There is no rational number whose square is 3.
- [ ] $n^2 + n$ is even for every integer $n$.
- [ ] The interior angles of a triangle sum to $180°$.
--- explanation
"No rational number whose square is 3" is a non-existence statement: there is nothing to compute with directly, but assuming $\sqrt{3} = p/q$ gives integers to work with. The odd sum and the identity have short direct proofs; $n^2 + n = n(n+1)$ is even by a direct factorisation or cases; the angle sum is a direct geometric argument.
:::

::: q mcq d1 id=pbcon-03 sec=2 kind=detail
A proof shows that $\neg P \Rightarrow (Q \wedge \neg Q)$. Why does this establish $P$?
- [ ] Because $Q$ is true, so $P$ must be true.
- [ ] Because $\neg Q$ is true, so $\neg P$ is false by modus ponens.
- [x] Because $Q \wedge \neg Q$ is always false, the implication can be true only if $\neg P$ is false.
- [ ] Because the converse $(Q \wedge \neg Q) \Rightarrow \neg P$ is also true.
- [ ] Because every implication with a false conclusion is false.
--- explanation
An implication is false only when the hypothesis is true and the conclusion false. With a conclusion that is always false, the implication holds only when $\neg P$ is false, i.e. $P$ true. We know nothing about $Q$ alone. The converse is irrelevant (and is in fact always true, since its hypothesis is always false). "Every implication with a false conclusion is false" ignores the case of a false hypothesis.
:::

::: q mcq d2 id=pbcon-04 sec=2
In the "consistency" view of proof by contradiction, which of the following may NOT be used during the proof that $P$ holds?
- [ ] Definitions, such as the definition of a rational number.
- [ ] Previously proved results, such as "if $n^2$ is even then $n$ is even".
- [ ] The hypotheses given in the problem.
- [ ] The assumption $\neg P$.
- [x] The statement $P$ itself.
--- explanation
Everything already known plus the assumption $\neg P$ may be used; the contradiction then shows the assumption is the false member. Using $P$ is circular: it assumes what is to be proved (and combined with $\neg P$ it would make every "proof" trivially succeed).
:::

::: q mcq d1 id=pbcon-05 sec=3 kind=detail
To prove "for every integer $n$, if $n^2$ is odd then $n$ is odd" by contradiction, what should you assume?
- [ ] For every integer $n$, if $n^2$ is odd then $n$ is even.
- [ ] There is an integer $n$ such that $n^2$ is even and $n$ is even.
- [x] There is an integer $n$ such that $n^2$ is odd and $n$ is even.
- [ ] There is an integer $n$ such that $n^2$ is even and $n$ is odd.
- [ ] For every integer $n$, $n^2$ is odd and $n$ is even.
- [ ] There is an integer $n$ such that if $n^2$ is odd then $n$ is even.
--- explanation
The negation of "for all $n$, if A then B" is "there exists $n$ with A and not B": $n^2$ odd and $n$ even. Keeping "for every" is wrong, writing an implication instead of "and" is wrong, and negating the hypothesis as well gives a different statement (the option "$n^2$ even and $n$ odd" is the negation of the converse).
:::

::: q mcq d2 id=pbcon-06 sec=3
Which is the correct negation, suitable as the opening assumption, of "at least one of the real numbers $a$, $b$, $c$ is greater than 2"?
- [ ] At least one of $a$, $b$, $c$ is less than 2.
- [ ] All of $a$, $b$, $c$ are less than 2.
- [x] All of $a$, $b$, $c$ are less than or equal to 2.
- [ ] Exactly one of $a$, $b$, $c$ is at most 2.
- [ ] None of $a$, $b$, $c$ is equal to 2.
--- explanation
"At least one is $> 2$" fails exactly when every one is $\le 2$. "All less than 2" forgets the boundary value 2 (the negation of $>$ is $\le$). The "at least one less than 2" option is compatible with the original. "Exactly one" and "none equal to 2" are not negations at all.
:::

::: q mcq d2 id=pbcon-07 sec=4 kind=detail
In the standard proof that $\sqrt{2}$ is irrational, where is the assumption that $p/q$ is in lowest terms used?
- [ ] To deduce $p^2 = 2q^2$.
- [ ] To deduce that $p$ is even.
- [ ] To deduce that $q^2 = 2m^2$.
- [x] Only at the end, to see that "$p$ and $q$ both even" is impossible.
- [ ] It is not used; it is included only for tidiness.
--- explanation
Squaring, the parity step and the substitution all work for any fraction. The lowest-terms clause is what makes "both even" a contradiction: without it, $p$ and $q$ both even is entirely possible ($4/6$). So it is essential, but it is used only at the final step.
:::

::: q mcq d2 id=pbcon-08 sec=4
The proof that $\sqrt{2}$ is irrational is adapted, word for word with 2 replaced by 9, to "prove" $\sqrt{9}$ irrational. Which step fails?
- [ ] $\sqrt{9} = p/q$ in lowest terms.
- [ ] $p^2 = 9q^2$.
- [x] Since $9 \mid p^2$, $9 \mid p$.
- [ ] Since $p = 9m$, $q^2 = 9m^2$.
- [ ] Both $p$ and $q$ are divisible by 9, a contradiction.
--- explanation
$9 \mid p^2$ does not imply $9 \mid p$: $p = 3$ gives $p^2 = 9$. The opening assumption and the squaring are both fine ($\sqrt{9} = 3/1$ in lowest terms really does satisfy $p^2 = 9q^2$). The later lines would follow from $p = 9m$ if that were true, but it is the line that introduced it which is wrong. Since $\sqrt{9} = 3$ is rational, some step had to fail.
:::

::: q numeric d1 id=pbcon-09 sec=4 answer=7 tol=0
In the "smallest denominator" proof, if $\sqrt{2} = p/q$ then $\dfrac{2q - p}{p - q}$ is another fraction equal to $\sqrt{2}$ with a smaller denominator. Apply the same map to the approximation $\dfrac{p}{q} = \dfrac{17}{12}$ (close to, but not equal to, $\sqrt{2}$). What is the numerator $2q - p$ of the new fraction?
--- explanation
$2q - p = 24 - 17 = 7$ and $p - q = 17 - 12 = 5$, so the new fraction is $7/5 = 1.4$: a coarser approximation to $\sqrt{2}$ with a smaller denominator. For a true fraction equal to $\sqrt{2}$ the map would keep the value exactly while shrinking the denominator, and denominators cannot shrink for ever; that is the descent.
:::

::: q mcq d1 id=pbcon-10 sec=5 kind=detail
In Euclid's proof that there are infinitely many primes, with $N = p_1 p_2 \cdots p_k + 1$, what does the proof actually establish about $N$?
- [ ] $N$ is prime.
- [ ] $N$ is composite.
- [x] $N$ has a prime factor that is not any of $p_1, \dots, p_k$.
- [ ] $N$ is the next prime after $p_k$.
- [ ] $N$ is divisible by $p_k + 1$.
--- explanation
Each $p_i$ leaves remainder 1 when dividing $N$, so any prime factor of $N$ lies outside the list. $N$ may be prime (2311) or composite ($30031 = 59 \times 509$), so neither "prime" nor "composite" follows. It is not in general the next prime (the next prime after 13 is 17, not 30031).
:::

::: q numeric d1 id=pbcon-11 sec=5 answer=59 tol=0
$2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031$. What is the smallest prime factor of 30031?
--- explanation
$30031 = 59 \times 509$. No prime up to 13 divides it (each leaves remainder 1), as Euclid's argument guarantees; checking 17, 19, 23, 29, 31, 37, 41, 43, 47, 53 finds no factor, and $59 \times 509 = 30031$.
:::

::: q written d2 id=pbcon-12 sec=5 marks=4
Prove by contradiction that there is no largest odd integer, and then prove by contradiction that there is no smallest positive rational number.
--- markscheme
- B1 Correct assumption for the first part: there is a largest odd integer $M$.
- B1 Exhibits $M + 2$, odd and greater than $M$, and states the contradiction.
- B1 Correct assumption for the second part: there is a smallest positive rational $r$.
- B1 Exhibits a smaller positive rational (e.g. $r/2$, justified as rational and positive) and concludes.
--- model
Suppose there is a largest odd integer, $M$. Then $M = 2k + 1$ for some integer $k$, so $M + 2 = 2(k + 1) + 1$ is odd, and $M + 2 > M$. This contradicts $M$ being the largest odd integer, so there is none.

Suppose there is a smallest positive rational, $r = a/b$ with $a, b$ positive integers. Then $r/2 = a/(2b)$ is rational, positive, and $r/2 < r$ since $r > 0$. This contradicts $r$ being the smallest, so there is no smallest positive rational.
--- explanation
Each part needs the assumption stated, an explicit object that breaks it, a check that the object has the required property, and the conclusion.
:::

::: q mcq d2 id=pbcon-13 sec=6
Which argument correctly shows that $x^2 - y^2 = 10$ has no integer solutions?
- [ ] $x^2 - y^2 = 10$ has no solution with $x, y$ between 0 and 10, so it has none.
- [ ] $10$ is not a perfect square, so it cannot be a difference of two squares.
- [x] $x - y$ and $x + y$ have the same parity; if both odd the product is odd, if both even it is a multiple of 4; 10 is neither.
- [ ] $x - y$ and $x + y$ must be 1 and 10 or 2 and 5, and neither pair gives integers, so there are no solutions.
- [ ] $x^2$ and $y^2$ are both even or both odd, so their difference is even, so it cannot be 10.
--- explanation
The parity argument is complete and exhaustive. Checking a finite range is evidence only. "Not a perfect square" is irrelevant ($12$ is not a square, yet $16 - 4 = 12$). The factor-pair option ignores negative factor pairs and does not explain parity (though it can be repaired). The last option is false reasoning: the squares need not have the same parity, and in any case 10 is even.
:::

::: q mcq d2 id=pbcon-14 sec=6
A proof that $x + \dfrac{1}{x} \ge 2$ for all positive real $x$ begins "Suppose there is $x > 0$ with $x + \dfrac{1}{x} < 2$, and multiply by $x$." Which fact makes this multiplication valid?
- [ ] $x$ is an integer.
- [ ] $x \ne 1$.
- [x] $x > 0$, so multiplying preserves the direction of the inequality.
- [ ] $\dfrac{1}{x} < 2$.
- [ ] Multiplying any inequality by any real number is valid.
--- explanation
Multiplying an inequality by a positive number keeps its direction; by a negative it reverses; by zero it destroys it. The hypothesis $x > 0$ is what licenses the step. The resulting $(x - 1)^2 < 0$ is impossible, completing the proof.
:::

::: q numeric d2 id=pbcon-15 sec=6 answer=13 tol=0
What is the smallest number of integers you must choose to guarantee, by the pigeonhole principle, that two of them leave the same remainder on division by 12?
--- explanation
There are 12 possible remainders, 0 to 11. With 12 integers it is possible for all remainders to differ (0, 1, ..., 11), so 12 is not enough. With 13, if all remainders differed there would be 13 different remainders among only 12: contradiction. So 13.
:::

::: q mcq d2 id=pbcon-16 sec=7 kind=detail
A student "proves" that $x^2 = x$ has only the real solution $x = 1$: "Suppose $x^2 = x$ and $x \ne 1$. Dividing by $x$ gives $x = 1$, a contradiction." What is the error?
- [ ] The opening assumption is not the negation of the claim.
- [x] Dividing by $x$ is invalid when $x = 0$, so the contradiction is manufactured by an invalid step.
- [ ] The contradiction is with a statement that was never established.
- [ ] The argument proves the converse instead.
- [ ] There is no error; the claim is true.
--- explanation
The assumption is the correct negation. The flaw is division by $x$, which may be zero; indeed $x = 0$ is a second solution, so the claim is false. This is the "manufactured contradiction" pattern: an invalid step yields the hoped-for impossibility.
:::

::: q mcq d2 id=pbcon-17 sec=7
To prove "$\sqrt{2} + \sqrt{3}$ is irrational", a student writes: "Suppose $\sqrt{2} + \sqrt{3}$ is an integer $n$. Since $3.1 < \sqrt{2} + \sqrt{3} < 3.2$, there is no such integer. Contradiction." What has the student actually proved?
- [ ] That $\sqrt{2} + \sqrt{3}$ is irrational.
- [x] Only that $\sqrt{2} + \sqrt{3}$ is not an integer.
- [ ] That $\sqrt{2} + \sqrt{3}$ is rational.
- [ ] Nothing, because the bounds are false.
- [ ] That $\sqrt{2}$ and $\sqrt{3}$ are irrational.
--- explanation
The assumption was "it is an integer", which is stronger than "it is rational", so its negation "it is not an integer" is all that follows. The bounds are correct ($\sqrt{2} + \sqrt{3} \approx 3.146$). This is Error 1: assuming too much.
:::

::: q mcq d1 id=pbcon-18 sec=8
Which row correctly describes what you assume in each method of proving "if A then B"?
- [ ] Direct: not B. Contrapositive: A. Contradiction: not A.
- [ ] Direct: A. Contrapositive: not A. Contradiction: A and B.
- [x] Direct: A. Contrapositive: not B. Contradiction: A and not B.
- [ ] Direct: B. Contrapositive: not B. Contradiction: not A and not B.
- [ ] Direct: A. Contrapositive: B. Contradiction: not A and B.
--- explanation
A direct proof assumes A and shows B. A contrapositive proof assumes not B and shows not A. A contradiction proof assumes A and not B (the negation of the implication) and shows something impossible.
:::

::: q mcq d2 id=pbcon-19 sec=8 kind=detail
A "proof by contradiction" of "if $n$ is even then $n^2$ is even" assumes "$n$ even and $n^2$ odd", but never uses "$n^2$ odd" until noting at the end that $n^2 = 4k^2$ is even, contradicting it. How is this best described?
- [ ] An invalid proof, because the assumption was not used.
- [x] A valid proof that is really a direct proof in disguise, better written directly.
- [ ] A proof by contrapositive.
- [ ] A proof of the converse.
- [ ] A proof by cases.
--- explanation
The argument shows directly that $n$ even gives $n^2$ even, then observes this clashes with the assumed "$n^2$ odd". It is valid, and the assumption is used (in the last line), but stripping the frame leaves a direct proof. When the contradiction is with the negated conclusion, the hidden proof is direct; when it is with the hypothesis, the hidden proof is a contrapositive.
:::

::: q mcq d2 id=pbcon-20 sec=9
A Paper 2 question asks: "A correct proof begins 'Suppose there are positive integers $x$ and $y$ with $x^2 = 4y + 3$' and ends with a contradiction. What has been proved?" Which answer is right?
- [ ] There are no integers $x$, $y$ with $x^2 = 4y + 3$.
- [x] There are no positive integers $x$, $y$ with $x^2 = 4y + 3$.
- [ ] For all positive integers $x$, $y$, $x^2 = 4y + 1$.
- [ ] Every square leaves remainder 3 on division by 4.
- [ ] There are positive integers $x$, $y$ with $x^2 \ne 4y + 3$.
--- explanation
A contradiction proof establishes exactly the negation of its assumption, no more. The assumption was about positive integers, so the conclusion is about positive integers. (The stronger statement for all integers is in fact also true, but this argument, as described, does not establish it.) The other options are unrelated or say too much.
:::

::: q written d3 id=pbcon-21 sec=6 marks=5
Prove that if $a$, $b$ and $c$ are odd integers then the equation $ax^2 + bx + c = 0$ has no rational solution.
--- markscheme
- M1 Assumes a rational solution $p/q$ in lowest terms (so $p$, $q$ not both even).
- M1 Clears denominators: $ap^2 + bpq + cq^2 = 0$.
- A1 Considers the three parity cases (both odd; $p$ even, $q$ odd; $p$ odd, $q$ even), exhaustive given lowest terms.
- A1 Shows the left-hand side is odd in every case.
- B1 States the contradiction with 0 being even and concludes.
--- model
Suppose $x = p/q$ is a rational solution, with $p$, $q$ integers, $q \ne 0$, in lowest terms, so $p$ and $q$ are not both even. Multiplying the equation by $q^2$ gives $ap^2 + bpq + cq^2 = 0$. If $p$ and $q$ are both odd, each of the three terms is a product of odd numbers, so odd, and their sum is odd. If $p$ is even and $q$ odd, $ap^2$ and $bpq$ are even and $cq^2$ is odd, so the sum is odd. If $p$ is odd and $q$ even, $ap^2$ is odd and the other two are even, so the sum is odd. In every case $ap^2 + bpq + cq^2$ is odd, so it is not 0. This contradiction shows there is no rational solution.
--- explanation
The lowest-terms clause removes the fourth case (both even). Without it, that case would need separate handling.
:::

::: q written d3 id=pbcon-22 sec=9 marks=4
The official TMUA notes ask you to adapt the proof that $\sqrt{2}$ is irrational to show that $\sqrt{p}$ is irrational for any prime $p$. Write the adapted proof, and state the one fact about primes that it relies on.
--- markscheme
- B1 Assumes $\sqrt{p} = a/b$ with $a$, $b$ integers, $b \ne 0$, in lowest terms.
- M1 Deduces $a^2 = pb^2$, so $p \mid a^2$, so $p \mid a$, citing Euclid's lemma (a prime dividing a product divides a factor).
- M1 Writes $a = pm$, obtains $b^2 = pm^2$, so $p \mid b$.
- A1 States the contradiction with lowest terms and concludes $\sqrt{p}$ is irrational.
--- model
Suppose $\sqrt{p} = a/b$ with $a$, $b$ integers, $b > 0$, in lowest terms. Then $a^2 = pb^2$, so $p$ divides $a^2 = a \times a$. Since $p$ is prime, by Euclid's lemma $p$ divides $a$, so $a = pm$ for some integer $m$. Then $p^2 m^2 = pb^2$, so $b^2 = pm^2$, and by the same argument $p$ divides $b$. So $p$ is a common factor of $a$ and $b$ greater than 1, contradicting lowest terms. Hence $\sqrt{p}$ is irrational. The fact used is: if a prime divides a product, it divides at least one of the factors.
--- explanation
This fact is exactly what fails for $9$: $9 \mid 3 \times 3$ but $9 \nmid 3$.
:::

::: q mcq d3 id=pbcon-23 sec=5
Which of the following is a valid proof that there are infinitely many primes of the form $4k + 3$?
- [ ] List them $p_1, \dots, p_k$; then $p_1 \cdots p_k + 2$ is of the form $4k + 3$ and is prime.
- [ ] List them $p_1, \dots, p_k$; then $4p_1 \cdots p_k + 1$ has a prime factor of the form $4k + 3$ not in the list.
- [x] List them $p_1, \dots, p_k$; then $4p_1 \cdots p_k - 1$ leaves remainder 3 on division by 4, so has a prime factor of the form $4k + 3$, which cannot be any $p_i$.
- [ ] 3, 7, 11, 19, 23, 31 and 43 are all of this form, and the pattern continues.
- [ ] Every odd prime is of the form $4k + 1$ or $4k + 3$, and there are infinitely many odd primes, so there are infinitely many of each form.
--- explanation
The $-1$ construction is the stretch problem. "$+1$" gives a number with remainder 1, whose prime factors might all be $4k + 1$. Claiming the constructed number is prime is unjustified. A list of examples is not a proof. The last option is a non sequitur: infinitely many odd primes could all but finitely many be of one form.
:::

::: q mcq d2 id=pbcon-24 sec=7 kind=detail
A faulty contradiction proof of "if $4 \mid n^2$ then $4 \mid n$" considers only $n = 4k + 1$ and $n = 4k + 3$ after assuming $4 \nmid n$. Which value of $n$ is the counterexample to the claim, lying in the missing case?
- [ ] $n = 1$
- [x] $n = 2$
- [ ] $n = 3$
- [ ] $n = 4$
- [ ] $n = 8$
--- explanation
The missing case is $n = 4k + 2$. With $n = 2$, $n^2 = 4$ is divisible by 4 but $n$ is not. $n = 1$ and $n = 3$ have $n^2$ odd; $n = 4$ and $n = 8$ are divisible by 4 so are not counterexamples.
:::
