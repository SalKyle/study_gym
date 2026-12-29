---
id: cam1.discrete-mathematics.proof-techniques-induction-and-strong-induction
title: Proof techniques: induction and strong induction
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- State the Principle of Induction, the Principle of Induction from a basis $\ell$, and the Principle of Strong Induction, in words and in symbols.
- Write an induction proof in the four-part form the Tripos expects: induction hypothesis, base case, inductive step, conclusion.
- Choose the right base case, and recognise when a statement holds only from some $\ell$ onwards.
- Strengthen (or "load") an induction hypothesis when the statement as given is too weak to prove itself.
- Use strong induction when a case depends on smaller cases further back than the one before, and say exactly how many base cases it then needs.
- Explain why induction is valid by the well-ordering of $\mathbb{N}$, and use the minimal counterexample form of the argument.
- Prove recursive OCaml functions correct and bound their cost by induction on their argument.
- Find the flaw in a broken induction proof.

# Prerequisites
- Propositional logic and proof, and predicate logic and quantifiers (the previous two lessons): implication, the proof patterns for $\forall$, and negating quantified statements.
- Expressions, types and recursion in OCaml: `let rec`, evaluation by substitution.
- A level algebra: sums, inequalities, factorising. Further Mathematics proof by induction is helpful but not assumed.

# Why induction is the proof technique of computer science
Most statements in discrete mathematics are about infinitely many objects at once: every natural number, every list, every tree, every run of a program. You cannot check infinitely many cases one at a time, and a pattern spotted in the first hundred cases proves nothing (the polynomial $n^2 + n + 41$ is prime for $n = 0, 1, \ldots, 39$ and then fails at $n = 40$, where it equals $41^2$). **Induction** is the tool that turns a finite amount of work into a proof about infinitely many cases. It exploits the fact that the natural numbers are built in a very particular way: start at 0 and keep adding 1. Anything that holds at the start, and survives each step of adding 1, must hold everywhere the steps can reach, which is everywhere.

For a computer scientist induction is not one technique among many; it is the technique. Every recursive function is a definition by induction, and its correctness proof is an induction proof that follows the recursion. Loop invariants (Part IA Algorithms) are induction on the number of iterations. Structural induction over lists and trees (a later lesson in this course, and central to Foundations of Computer Science) is the same idea applied to other inductively built sets. Semantics, Logic and Proof, Types and Computation Theory in Parts IB and II all rest on it. Learning to write a clean induction proof now pays off in almost every course you will take.

In the Cambridge course, Discrete Mathematics (Professor Fiore's part, on proofs, numbers and sets) introduces the Principle of Induction, then Induction from a basis, then Strong Induction from a basis, and uses them immediately for the Binomial Theorem and the Fundamental Theorem of Arithmetic. Questions on Paper 2 regularly ask you to prove a statement "by induction" or "by strong induction", to prove a recursive function correct, or to criticise a supposed proof. This lesson takes you through all of these, slowly and completely.

Pause and predict: the statement "$n^2 + n + 41$ is prime" holds for forty consecutive values of $n$. Which part of an induction proof would you be unable to write for it, and why?

# The principle of induction
## The idea: dominoes and ladders
Imagine an infinite line of dominoes, numbered $0, 1, 2, \ldots$. Two facts are enough to know that every domino falls:

1. domino 0 falls (someone pushes it);
2. for every $n$, **if** domino $n$ falls **then** domino $n+1$ falls (they are spaced close enough).

Neither fact alone does anything. Fact 1 knocks over one domino. Fact 2 is a conditional: it says nothing about any particular domino actually falling. Together they give a chain reaction: 0 falls, so 1 falls, so 2 falls, and so on for ever. A ladder is the same picture: you can reach the bottom rung, and from any rung you can reach the next, so you can reach every rung.

::: viz svg | The domino picture of induction. The base case pushes domino 0. Each arrow is one instance of the inductive step, $P(n) \Rightarrow P(n+1)$. Notice that the inductive step is a single general argument that covers every arrow at once, and that without the push at 0 no domino falls at all, however good the arrows are.
<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="none" stroke="currentColor">
<rect x="20" y="50" width="22" height="70" stroke-width="2"/>
<rect x="100" y="50" width="22" height="70" stroke-width="2"/>
<rect x="180" y="50" width="22" height="70" stroke-width="2"/>
<rect x="260" y="50" width="22" height="70" stroke-width="2"/>
<rect x="340" y="50" width="22" height="70" stroke-width="2"/>
<text x="26" y="140" fill="currentColor" stroke="none">0</text>
<text x="106" y="140" fill="currentColor" stroke="none">1</text>
<text x="186" y="140" fill="currentColor" stroke="none">2</text>
<text x="266" y="140" fill="currentColor" stroke="none">3</text>
<text x="346" y="140" fill="currentColor" stroke="none">4</text>
<text x="400" y="90" fill="currentColor" stroke="none">. . .  n, n+1 . . .</text>
<path d="M46 40 Q71 15 96 40" stroke-width="1.5"/>
<path d="M126 40 Q151 15 176 40" stroke-width="1.5"/>
<path d="M206 40 Q231 15 256 40" stroke-width="1.5"/>
<path d="M286 40 Q311 15 336 40" stroke-width="1.5"/>
<text x="0" y="25" fill="currentColor" stroke="none">push</text>
<path d="M10 30 L18 48" stroke-width="1.5"/>
<text x="120" y="165" fill="currentColor" stroke="none">each arrow: P(n) implies P(n+1)</text>
</svg>
:::

## The formal statement
Let $P(n)$ be a statement about a natural number $n$ (a predicate on $\mathbb{N} = \{0, 1, 2, \ldots\}$). The **Principle of Induction** says:

$$\Big(P(0) \;\wedge\; \forall n \in \mathbb{N}.\ \big(P(n) \Rightarrow P(n+1)\big)\Big) \;\Longrightarrow\; \forall m \in \mathbb{N}.\ P(m).$$

The two premises have names:

- the **base case**: $P(0)$;
- the **inductive step**: $\forall n.\ (P(n) \Rightarrow P(n+1))$. Inside it, the assumption $P(n)$ is called the **induction hypothesis** (IH).

Read the inductive step with the proof patterns from the previous lessons. It is a universal statement, so you prove it by letting $n$ be an arbitrary natural number. Its body is an implication, so you assume $P(n)$ and prove $P(n+1)$. That is all "assume the induction hypothesis" means: it is the ordinary pattern for proving an implication, inside the ordinary pattern for proving a universal.

## The most common misunderstanding
Beginners often object: "assuming $P(n)$ is assuming what we want to prove". It is not. We want to prove $\forall m.\ P(m)$, that $P$ holds for **every** number. In the inductive step we assume $P$ for **one** arbitrary number $n$ and deduce it for the next. We never assume the universal statement. A useful check: the inductive step would be just as valid a piece of reasoning if $P(n)$ were false for every $n$ (an implication with a false hypothesis is true). It is the base case that gets the chain started on something true.

## Why is induction valid?
In Cambridge's presentation the natural numbers are defined as the things generated from zero by repeatedly adding one, and induction is essentially a restatement of that definition: if a set contains 0 and is closed under adding one, it contains everything that can be generated, which is all of $\mathbb{N}$. An equivalent way to see it, which we develop fully in the section on well-ordering, is this. Suppose the base case and the step hold but $P$ fails somewhere. Then there is a **least** number $m$ at which it fails. It is not 0, because $P(0)$ holds. So $m = n + 1$ for some $n$, and $P(n)$ holds because $n < m$ and $m$ was the least failure. By the inductive step $P(n+1) = P(m)$ holds, a contradiction. So $P$ never fails.

# Writing an induction proof
A Tripos examiner marks induction proofs on structure as much as algebra. The Cambridge notes give a template; use it every time until it is automatic.

1. **State that you are using induction, and state the induction hypothesis $P(n)$ explicitly**, as a statement about one number $n$. ("We prove $\forall n \in \mathbb{N}.\ P(n)$ by induction on $n$, where $P(n)$ is the statement $\sum_{k=0}^{n} k = n(n+1)/2$.")
2. **Base case.** Check $P(0)$ (or $P(\ell)$, see the next section) by direct calculation. Show the calculation; "trivial" earns nothing.
3. **Inductive step.** "Let $n \in \mathbb{N}$ and assume $P(n)$." Then prove $P(n+1)$, and **point to the line where you use the induction hypothesis**, for example by writing "by IH" over the equals sign.
4. **Conclusion.** "By the Principle of Induction, $P(n)$ holds for all $n \in \mathbb{N}$."

## A first proof: the sum $0 + 1 + \cdots + n$
**Claim.** For all $n \in \mathbb{N}$, $\displaystyle\sum_{k=0}^{n} k = \frac{n(n+1)}{2}$.

**Proof.** By induction on $n$, with $P(n)$: $\sum_{k=0}^{n} k = n(n+1)/2$.

*Base case.* $\sum_{k=0}^{0} k = 0$ and $0 \cdot 1/2 = 0$, so $P(0)$ holds.

*Inductive step.* Let $n \in \mathbb{N}$ and assume $P(n)$. Then
$$\sum_{k=0}^{n+1} k = \Big(\sum_{k=0}^{n} k\Big) + (n+1) \overset{\text{IH}}{=} \frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2},$$
which is $P(n+1)$.

*Conclusion.* By induction, $P(n)$ holds for every $n \in \mathbb{N}$. $\blacksquare$

The key move, which you will make in almost every proof about sums, is to **split the bigger case into the smaller case plus one extra piece**, so that the IH can be applied to the smaller case. Then the remaining work is algebra aimed at a known target: you know exactly what $P(n+1)$ says, so write it down before you start and steer towards it.

## Second proof: divisibility
**Claim.** For all $n \in \mathbb{N}$, $3 \mid 4^n - 1$.

*Base case.* $4^0 - 1 = 0 = 3 \times 0$.

*Inductive step.* Assume $3 \mid 4^n - 1$, so $4^n - 1 = 3a$ for some integer $a$. Then
$$4^{n+1} - 1 = 4 \cdot 4^n - 1 = 4(3a + 1) - 1 = 12a + 3 = 3(4a + 1),$$
so $3 \mid 4^{n+1} - 1$. By induction the claim holds for all $n$. $\blacksquare$

Here the pattern is different: rewrite the bigger expression **in terms of** the smaller one ($4^{n+1} = 4 \cdot 4^n$), then substitute the information the IH gives you. Unpacking "divides" into "equals 3 times an integer" makes the IH usable in algebra.

## Seeing the same result a second way
Proofs by induction verify a formula, but they do not explain where it came from. For the sum, Gauss's trick does: write the sum forwards and backwards,
$$S = 0 + 1 + \cdots + n, \qquad S = n + (n-1) + \cdots + 0,$$
and add column by column: each of the $n+1$ columns sums to $n$, so $2S = n(n+1)$. Picture it as a staircase of $n$ steps, doubled and rotated into an $n \times (n+1)$ rectangle. Use direct arguments like this to **discover** formulas, and induction to **prove** them; examiners often give you the formula precisely so that induction is the natural tool.

Pause and predict: what goes wrong if you try to prove $\sum_{k=0}^{n} k = \frac{n(n+1)}{2} + 1$ by induction? Which part fails, and which part still "works"?

(Answer: the inductive step still goes through, since adding $n+1$ to both sides of the false formula gives the false formula for $n+1$; but the base case fails, $0 \neq 1$. This is the clearest demonstration that the base case is not a formality.)

# Induction from a basis
Many statements are false for small $n$ and true from some point on. The inequality $2^n > n^2$ fails at $n = 2, 3, 4$ (at $n = 4$ the two sides are equal, $16 = 16$) and holds for every $n \geq 5$. For these, use the **Principle of Induction from basis $\ell$**:

$$\Big(P(\ell) \;\wedge\; \forall n \geq \ell.\ \big(P(n) \Rightarrow P(n+1)\big)\Big) \;\Longrightarrow\; \forall m \geq \ell.\ P(m).$$

This is ordinary induction applied to $Q(k) = P(\ell + k)$, so it needs no new justification. Two details matter. The base case is $P(\ell)$, not $P(0)$. And in the inductive step you may assume $n \geq \ell$, which is often exactly the fact you need.

**Claim.** For all $n \geq 5$, $2^n > n^2$.

*Base case.* $2^5 = 32 > 25 = 5^2$.

*Inductive step.* Let $n \geq 5$ and assume $2^n > n^2$. Then
$$2^{n+1} = 2 \cdot 2^n \overset{\text{IH}}{>} 2n^2 = n^2 + n^2.$$
It remains to show $n^2 \geq 2n + 1$, because then $2n^2 \geq n^2 + 2n + 1 = (n+1)^2$. Since $n \geq 5$, $n^2 = n \cdot n \geq 5n = 2n + 3n \geq 2n + 15 > 2n + 1$. So $2^{n+1} > (n+1)^2$.

By induction from basis 5, the claim holds for all $n \geq 5$. $\blacksquare$

Notice where $n \geq 5$ was used: to show the extra piece $n^2$ dominates $2n + 1$. In fact $n^2 \geq 2n + 1$ already holds for $n \geq 3$, so the inductive step works from 3 onwards; it is the base case that forces us to start at 5 (the claim is false at 3 and 4). Finding the right $\ell$ means checking **both** where the step starts working and where the statement first becomes true, and starting at the later of the two.

::: viz plot x=0:12 y=0:1500 | The curves $y = 2^x$ and $y = x^c$. With $c = 2$, read off the crossings at $x = 2$ and $x = 4$: past 4, $2^x$ wins for good, so $2^n > n^2$ for every integer $n \geq 5$. Drag $c$ to 3 and find the last crossing, at about $x = 9.94$: so $2^n > n^3$ exactly from $n = 10$ ($1024 > 1000$, but $512 < 729$ at $n = 9$). Push $c$ up and watch the threshold move right but never disappear: an exponential eventually beats every polynomial, and an induction from a later basis proves it each time.
y = 2^x
y = x^c
param c = 2 [1, 4]
:::

## The same idea for factorials
$n! > 2^n$ for $n \geq 4$: the base case is $24 > 16$, and the step is $(n+1)! = (n+1) \cdot n! > (n+1) \cdot 2^n \geq 2 \cdot 2^n = 2^{n+1}$, using $n + 1 \geq 2$. Here the step works for every $n \geq 1$, but the claim is false at $n = 1, 2, 3$ ($1 < 2$, $2 < 4$, $6 < 8$), so the base case decides $\ell = 4$. With 3 in place of 2, the factorial overtakes $3^n$ only at $n = 7$: $7! = 5040 > 2187 = 3^7$, but $6! = 720 < 729 = 3^6$.

# Strengthening the induction hypothesis
Here is a surprising phenomenon: sometimes a statement is too **weak** to be proved by induction, and a **stronger** statement goes through easily. The reason is that the induction hypothesis is also what you get to assume. A stronger $P(n)$ is harder to conclude, but it gives you more to work with in the step, and often the second effect wins.

## A bound that will not prove itself
Consider $S_n = \sum_{k=1}^{n} \frac{1}{k^2}$. It is a famous fact that $S_n < 2$ for every $n \geq 1$ (the limit is $\pi^2/6 \approx 1.645$). Try induction on $P(n)$: $S_n < 2$. The base case $S_1 = 1 < 2$ is fine. In the step, assume $S_n < 2$; then $S_{n+1} = S_n + \frac{1}{(n+1)^2} < 2 + \frac{1}{(n+1)^2}$. That is useless: the IH tells you nothing about how close to 2 you already are, so adding anything positive might push you over.

**Strengthen.** Prove instead $Q(n)$: $S_n \leq 2 - \frac{1}{n}$. This is a stronger claim (it implies $S_n < 2$) and it records how much room is left.

*Base case.* $S_1 = 1 = 2 - \frac{1}{1}$.

*Inductive step.* Let $n \geq 1$ and assume $S_n \leq 2 - \frac1n$. Then
$$S_{n+1} = S_n + \frac{1}{(n+1)^2} \overset{\text{IH}}{\leq} 2 - \frac{1}{n} + \frac{1}{(n+1)^2}.$$
We want this to be at most $2 - \frac{1}{n+1}$, that is, $\frac{1}{(n+1)^2} \leq \frac{1}{n} - \frac{1}{n+1} = \frac{1}{n(n+1)}$. That holds because $n(n+1) \leq (n+1)^2$. So $Q(n+1)$ holds, and by induction $Q(n)$ holds for all $n \geq 1$, giving $S_n \leq 2 - \frac1n < 2$. $\blacksquare$

## Generalising a parameter
A second way to strengthen is to **generalise**: turn a constant into a variable that the IH quantifies over. This is the standard trick for proving accumulating functions correct, and you will meet it again in the section on programs. The guiding question is always the same: *what would I need to know about case $n$ to make case $n+1$ easy?* Make that your $P(n)$.

Two warnings. First, the strengthened statement must actually be **true**; strengthening to something false gives a step that cannot be completed (or a base case that fails). Test it on small cases first. Second, at the end, say how the strengthened result gives the original one.

Pause and predict: a student proposes the strengthening "$S_n \leq \frac32$", reasoning that the first few sums ($1$, $1.25$, $1.361$) are well below it. Would induction on it work? Compute $S_n$ up to $n = 7$ before reading on.

(It cannot work, because it is false: $S_7 \approx 1.512 > 1.5$. A strengthening must still be true, so test it on more than a couple of small cases. The bound $2 - \frac1n$ is true for every $n$, and that is what we proved.)

# Strong induction
## When the previous case is not enough
To prove that every integer $n \geq 2$ is a prime or a product of primes, think about the inductive step for $n + 1$. If $n + 1$ is prime, there is nothing to do. If not, $n + 1 = a \cdot b$ with $2 \leq a, b \leq n$. Now you need the result for $a$ and for $b$, and these could be **any** numbers below $n+1$; knowing the result for $n$ alone is useless ($n = 11$ tells you nothing about $12 = 3 \times 4$). What you want is to assume the result for every number from 2 up to $n$.

## The principle
The **Principle of Strong Induction from basis $\ell$** (also called complete induction or course-of-values induction) says:

$$\Big(P(\ell) \;\wedge\; \forall n \geq \ell.\ \big(\forall k \in [\ell..n].\ P(k)\big) \Rightarrow P(n+1)\Big) \;\Longrightarrow\; \forall m \geq \ell.\ P(m).$$

The strong induction hypothesis is that $P(k)$ holds for **every** $k$ from $\ell$ to $n$, not just for $k = n$.

**Why it is valid.** Apply ordinary induction from basis $\ell$ to the stronger statement $Q(n)$: "$P(k)$ holds for all $k \in [\ell..n]$". $Q(\ell)$ is just $P(\ell)$. If $Q(n)$ holds, the strong step gives $P(n+1)$, and together with $Q(n)$ that is $Q(n+1)$. So $Q(n)$ holds for all $n \geq \ell$, and $Q(n)$ includes $P(n)$. This is the strengthening idea of the previous section once more: strong induction is ordinary induction with a loaded hypothesis. So strong induction proves nothing that ordinary induction cannot; it is a convenience that saves you writing $Q$ out every time.

**Example (the Cambridge notes' Proposition: factorisation into primes).** Every integer $m \geq 2$ is a prime or a product of primes.

*Proof.* By strong induction from basis 2, with $P(m)$: $m$ is a prime or a product of primes. Base case: 2 is prime. Step: let $n \geq 2$ and assume $P(k)$ for all $k \in [2..n]$. If $n+1$ is prime we are done. Otherwise $n + 1 = a \cdot b$ for integers with $2 \leq a, b \leq n$ (a non-trivial factor is at least 2, so the cofactor is at most $(n+1)/2 \leq n$). By the strong IH, $a$ and $b$ are each a prime or a product of primes, and so their product $n + 1$ is a product of primes. $\blacksquare$

::: viz steps | Strong induction in action: the factorisation of 360, unfolded the way the proof unfolds it. Step through and notice that each split calls the hypothesis on two numbers that can be far below the current one, which ordinary "previous case" induction could not supply. The recursion bottoms out only at primes.
**Start.** $360$ is not prime: $360 = 2 \times 180$. Both 2 and 180 lie in $[2..359]$, so the strong hypothesis covers them.
--- step
**Split 180.** $180 = 2 \times 90$, then $90 = 2 \times 45$. The hypothesis was used at 180, 90 and 45: none of them is 359.
--- step
**Split 45.** $45 = 3 \times 15$ and $15 = 3 \times 5$. Now every leaf is prime.
--- step
**Read off the result.** $360 = 2 \times 2 \times 2 \times 3 \times 3 \times 5 = 2^3 \cdot 3^2 \cdot 5$. A different first split, say $360 = 8 \times 45$, gives a different tree but the same multiset of primes. That uniqueness is the Fundamental Theorem of Arithmetic, and it needs more than this proof: it uses Euclid's Theorem from the next lesson.
:::

## Several base cases
When the step for $n + 1$ reaches back a **fixed** distance, say to $n + 1 - 4$, the step is only valid once $n + 1 - 4$ is at least the basis. The early values must then be checked directly as base cases. A classic example:

**Claim.** Every integer $n \geq 12$ can be written as $4a + 5b$ with $a, b \in \mathbb{N}$ (every postage of at least 12p can be made from 4p and 5p stamps).

*Base cases.* $12 = 4 \cdot 3$, $13 = 4 \cdot 2 + 5$, $14 = 4 + 5 \cdot 2$, $15 = 5 \cdot 3$.

*Step.* Let $n \geq 15$ and assume the claim for every $k \in [12..n]$. Then $n + 1 - 4 = n - 3 \geq 12$, so $n - 3 = 4a + 5b$ by the strong IH, and $n + 1 = 4(a+1) + 5b$. $\blacksquare$

Why four base cases? The step reaches back 4, so it can only be used for $n + 1 \geq 16$; the numbers 12 to 15 have nothing to reach back to and must be done by hand. **A strong induction needs as many base cases as the distance the step reaches back**, and forgetting one is the commonest error in this kind of proof. (And 11 cannot be made at all: $11 - 5 = 6$ and $11 - 10 = 1$ are not multiples of 4. So 11 is the largest amount that cannot be made, and the basis 12 is sharp.)

## Choosing between ordinary and strong induction
Use ordinary induction when case $n+1$ is naturally built from case $n$ (sums, products, $4^{n+1} = 4 \cdot 4^n$). Use strong induction when case $n$ breaks into one or more smaller cases of unpredictable size (factorisation, recursion that halves its argument, splitting a structure into two parts). If in doubt, strong induction is never wrong: the extra hypotheses do no harm if you do not use them.

# Well-ordering and the minimal counterexample
The **Well-Ordering Principle** says: every non-empty set of natural numbers has a least element. It sounds obvious, and for $\mathbb{N}$ it is equivalent to induction. It is false for $\mathbb{Z}$ (no least element), for the positive rationals (the set of positive rationals has no least element) and for $\mathbb{R}$; this is exactly why induction works on $\mathbb{N}$ but not on those sets. In the Cambridge notes the general version appears later as **well-founded induction**: induction works over any relation with no infinite descending chains, and $<$ on $\mathbb{N}$ is the first example.

## The minimal counterexample method
Well-ordering gives a style of proof that is induction in disguise:

1. Suppose, for contradiction, that $P(n)$ fails for some $n$.
2. Then the set $C = \{n \in \mathbb{N} : \neg P(n)\}$ of counterexamples is non-empty, so it has a least element $m$.
3. Show $m$ is not one of the base cases.
4. Use the fact that $P$ **holds** for every number below $m$ to show it also holds at $m$, or to produce a smaller counterexample. Either way, contradiction.

Step 4 is the strong inductive step, read backwards. Every strong induction proof can be rewritten as a minimal counterexample proof and back again. Mathematicians often prefer the counterexample form when the reduction produces a smaller counterexample (for instance, "if $m$ had no prime factorisation, then neither would one of its factors"); induction is usually clearer when building up.

**Example.** Every integer $n \geq 2$ has a prime divisor.

Suppose not, and let $m$ be the least integer $\geq 2$ with no prime divisor. Then $m$ is not prime (a prime divides itself), so $m = ab$ with $2 \leq a < m$. By minimality, $a$ has a prime divisor $p$. Then $p \mid a$ and $a \mid m$, so $p \mid m$: contradiction. $\blacksquare$

## Infinite descent
A close relative is **infinite descent**: show that any counterexample produces a strictly smaller natural-number counterexample. Then there would be an infinite strictly decreasing sequence of natural numbers, which is impossible. The classic use is the irrationality of $\sqrt2$: if $\sqrt2 = p/q$ with $p, q$ positive integers, then $p^2 = 2q^2$ forces $p$ even, $p = 2p'$, and then $q^2 = 2p'^2$, so $\sqrt 2 = q/p'$ with $q < p$, a smaller representation. Descent can never end, contradiction.

Pause and predict: the proof of "every $n \geq 2$ has a prime divisor" used minimality on $a$. Would it also work by ordinary induction on $n$, using only the case $n - 1$?

(No: $a$ can be any factor, not $m - 1$. Knowing $m - 1$ has a prime divisor tells you nothing about $m$. This is the same reason the factorisation proof needed strong induction.)

# Proving recursive programs correct
Induction and recursion are two faces of one idea. A recursive function defines its value at $n$ in terms of its values at smaller arguments; an induction proof establishes a property at $n$ from the property at smaller arguments. **The shape of the recursion tells you the shape of the induction**: one recursive call on $n - 1$ suggests ordinary induction; calls on $n/2$ or on arbitrary smaller arguments suggest strong induction.

All code below was run in the OCaml 4.14.1 toplevel.

## Summing: ordinary induction
```ocaml
# let rec sum n = if n = 0 then 0 else n + sum (n - 1);;
val sum : int -> int = <fun>
# sum 100;;
- : int = 5050
```
**Claim.** For all $n \in \mathbb{N}$, `sum n` evaluates to $n(n+1)/2$. The base case is the first branch: `sum 0` $= 0$. For the step, `sum (n+1)` $= (n + 1) + {}$`sum n` $\overset{\text{IH}}{=} (n+1) + n(n+1)/2 = (n+1)(n+2)/2$. This is exactly the proof from earlier, with the recursion supplying the split. (Strictly, the claim is about OCaml's 63-bit integers, which wrap round on overflow; the proof is valid for every $n$ for which no intermediate value exceeds `max_int`.)

## Fast exponentiation: strong induction
```ocaml
# let rec power x n =
    if n = 0 then 1
    else if n mod 2 = 0 then (let h = power x (n / 2) in h * h)
    else x * power x (n - 1);;
val power : int -> int -> int = <fun>
# power 3 13;;
- : int = 1594323
```
**Claim.** For all $n \in \mathbb{N}$ (and every integer $x$), `power x n` $= x^n$.

*Proof by strong induction on $n$.* Base case: `power x 0` $= 1 = x^0$. Step: let $n \geq 0$ and assume the claim for every $k \leq n$; consider $n + 1 \geq 1$. If $n + 1$ is even, `power x (n+1)` $= h \cdot h$ where $h = {}$`power x ((n+1)/2)`; since $1 \leq (n+1)/2 \leq n$, the strong IH gives $h = x^{(n+1)/2}$, so the result is $x^{n+1}$. If $n + 1$ is odd, the result is $x \cdot {}$`power x n` $\overset{\text{IH}}{=} x \cdot x^n = x^{n+1}$. $\blacksquare$

The even case calls the function at **half** the argument, which is why ordinary induction (hypothesis only at $n$) is not enough.

Overflow is real: `power 2 62` returns `-4611686018427387904`, because $2^{62}$ is one more than `max_int` and wraps round to `min_int`. The proof is about mathematical integers, and the program agrees with it only while the true answer fits.

## Counting the cost by induction
Let $M(n)$ be the number of multiplications `power x n` performs: $M(0) = 0$, $M(n) = M(n/2) + 1$ for even $n \geq 2$, $M(n) = M(n - 1) + 1$ for odd $n$. For example $M(13) = 6$: the calls go $13 \to 12 \to 6 \to 3 \to 2 \to 1 \to 0$, with one multiplication in each of the six calls that recurse. **Claim:** $M(n) \leq 2\log_2 n + 1$ for all $n \geq 1$.

*Strong induction from basis 1.* $M(1) = 1 = 2 \log_2 1 + 1$. For $n + 1 = 2m$ even ($m \geq 1$): $M(2m) = M(m) + 1 \leq 2\log_2 m + 2 = 2\log_2(2m)$, which is at most $2\log_2(2m) + 1$. For $n + 1 = 2m + 1$ odd ($m \geq 1$): $M(2m+1) = M(2m) + 1 = M(m) + 2 \leq 2\log_2 m + 3 = 2 \log_2(2m) + 1 < 2 \log_2(2m+1) + 1$. $\blacksquare$

So $M(1000) \leq 2\log_2 1000 + 1 \approx 20.9$; the true value is 15. Compare the naive method, 1000 multiplications. This is the logarithmic behaviour you analysed in the lesson on complexity, now proved rather than estimated.

## Accumulators: generalise the hypothesis
```ocaml
# let rec itfib n a b = if n = 0 then a else itfib (n - 1) b (a + b);;
val itfib : int -> int -> int -> int = <fun>
# let fib n = itfib n 0 1;;
val fib : int -> int = <fun>
# List.map fib [0; 1; 2; 3; 4; 5; 6; 7; 8; 9; 10];;
- : int list = [0; 1; 1; 2; 3; 5; 8; 13; 21; 34; 55]
```
With $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$, we want `fib n` $= F_n$. Trying to prove "`itfib n 0 1` $= F_n$" directly fails: the recursive call is `itfib (n-1) 1 1`, with different accumulator values, so an IH about `itfib (n-1) 0 1` does not apply. **Generalise** both accumulators. 

**Claim.** For all $n \geq 1$ and **all** integers $a, b$: `itfib n a b` $= F_{n-1}\,a + F_n\,b$.

*Base case* $n = 1$: `itfib 1 a b` $=$ `itfib 0 b (a+b)` $= b = F_0 a + F_1 b$.

*Step.* Let $n \geq 1$ and assume the claim for $n$ and all $a, b$. Then for any $a, b$:
$$\texttt{itfib}\ (n+1)\ a\ b = \texttt{itfib}\ n\ b\ (a+b) \overset{\text{IH}}{=} F_{n-1}\,b + F_n(a + b) = F_n\,a + (F_{n-1} + F_n)\,b = F_n\,a + F_{n+1}\,b.$$
The IH was used with the **different** values $b$ and $a + b$ in place of $a$ and $b$: that is why the "for all $a, b$" had to be inside $P(n)$. Taking $a = 0$, $b = 1$ gives `fib n` $= F_n$ for $n \geq 1$, and `fib 0` $= 0 = F_0$ directly. $\blacksquare$

This generalisation step is the single most important technique for proving tail-recursive functions correct, and it comes up every year in some form in Foundations of Computer Science and Discrete Mathematics.

# Broken inductions
Being able to find the error in a wrong induction is examined directly, and it is the best test of whether you understand why correct ones work. Errors come in four kinds: a missing or wrong base case; an inductive step that does not work for the **smallest** value of $n$ it must cover; using the IH on a case it does not cover; and proving the converse (starting from $P(n+1)$ and deriving something true).

::: viz steps | The famous "proof" that all horses are the same colour. Step through it and try to say what is wrong before the final step. Notice that every step looks valid for large n: the failure is at one single value, and it breaks the whole chain.
**Claim.** For every $n \geq 1$, in any set of $n$ horses, all the horses are the same colour.
--- step
**Base case** $n = 1$. A set of one horse has only one colour. True.
--- step
**"Inductive step".** Assume every set of $n$ horses is single-coloured. Take a set of $n + 1$ horses $h_1, \ldots, h_{n+1}$. Remove $h_{n+1}$: the remaining $n$ horses are one colour, by IH. Remove $h_1$ instead: those $n$ horses are one colour too. The two groups overlap, so all $n + 1$ share a colour.
--- step
**The flaw.** "The two groups overlap" needs a horse in both: $h_2, \ldots, h_n$. When $n = 1$, going from 1 horse to 2, the groups are $\{h_1\}$ and $\{h_2\}$, which do not overlap. So $P(1) \Rightarrow P(2)$ is false, and the chain breaks at the very first link. The step is valid for every $n \geq 2$, but that is worthless without $P(2)$, which is false.
:::

## A step that silently needs the wrong case
A subtler fault: "Claim: for all $n \geq 0$, $F_n$ is even. Strong induction: $F_0 = 0$ is even; assume all $F_k$ with $k \leq n$ are even; then $F_{n+1} = F_n + F_{n-1}$ is a sum of evens, so even." The step uses $F_{n-1}$, which for $n = 0$ is $F_{-1}$, not covered; and for $n + 1 = 1$, the definition $F_1 = 1$ is not given by the recurrence at all. A recurrence reaching back two places needs **two** base cases, and checking $F_1$ would have exposed the claim as false. The general lesson: for each step, ask "for which $n$ is every case I appealed to actually covered by the hypothesis?", and make sure the base cases fill every gap.

## Proving the wrong direction
A third broken pattern writes $P(n+1)$, manipulates it until it reaches $P(n)$ or something true, and stops. That shows $P(n+1) \Rightarrow \text{true}$, which proves nothing. If every step is reversible you can rescue the argument by reading it backwards, but you must say so, and inequalities in particular are often not reversible. Always argue **from** the IH **to** $P(n+1)$.

## Checklist for every induction proof you write
- Is $P(n)$ a statement about a single $n$, written out in full?
- Does the base case match the basis of the claim, and are there enough base cases for the distance the step reaches back?
- In the step, is $n$ arbitrary (with only the assumption $n \geq \ell$)?
- Is every use of the IH on a value the hypothesis really covers, including at the smallest $n$?
- Is the IH use marked?
- Is there a conclusion naming the principle used?

# How the Tripos examines induction
Induction appears in Paper 2 Discrete Mathematics questions in several standard forms, often as one part of a longer question on numbers or sets. Each has a method.

1. **"Prove by induction that ..."** an identity, divisibility or inequality. Method: the four-part template. For identities, split off the last term. For divisibility, write the bigger power in terms of the smaller and unpack "divides". For inequalities, isolate the extra term and show it is small enough, using $n \geq \ell$.
2. **"Prove by strong induction ..."** a property of factorisations, representations (stamps, binary or Fibonacci representations), or a recursively defined sequence. Method: state the strong hypothesis "for all $k \in [\ell..n]$"; count how far back the step reaches; supply that many base cases.
3. **Correctness of a recursive function**, usually in OCaml or ML. Method: induct on the argument that decreases; follow the code's case split exactly; if the function has accumulators, generalise them first.
4. **Cost of a recursive function**: prove a closed form or a bound for a recurrence by induction. Method: guess from small values, then prove; if the bound fails to prove itself, strengthen it (subtract a lower-order term).
5. **Criticise a proof.** Method: find the first value of $n$ at which a step uses something not available, and say exactly what is missing.
6. **Binomial Theorem, Pascal's rule**, and other results from the Numbers lectures, where induction is the expected tool.

Markers award structure marks for a correctly stated hypothesis, a correct base case and a clearly identified use of the IH, so even a step with an algebra slip can earn most of the marks if the structure is right. Conversely, a correct calculation with no stated hypothesis and no conclusion loses marks that were easy to collect.

# Worked examples
::: example d1 | A sum of products
Prove that for all $n \geq 1$, $\displaystyle \sum_{k=1}^{n} k(k+1) = \frac{n(n+1)(n+2)}{3}$.
--- solution
We use induction on $n$ from basis 1, with $P(n)$: $\sum_{k=1}^{n} k(k+1) = \frac{n(n+1)(n+2)}{3}$.

**Base case** ($n = 1$). Left side $1 \cdot 2 = 2$. Right side $\frac{1 \cdot 2 \cdot 3}{3} = 2$. So $P(1)$ holds.

**Inductive step.** Let $n \geq 1$ and assume $P(n)$. Then
$$\sum_{k=1}^{n+1} k(k+1) = \sum_{k=1}^{n} k(k+1) + (n+1)(n+2) \overset{\text{IH}}{=} \frac{n(n+1)(n+2)}{3} + (n+1)(n+2).$$
Factor out $(n+1)(n+2)$: this is $(n+1)(n+2)\left(\frac{n}{3} + 1\right) = \frac{(n+1)(n+2)(n+3)}{3}$, which is $P(n+1)$.

**Conclusion.** By induction, $P(n)$ holds for all $n \geq 1$. $\blacksquare$

Check: for $n = 10$ both sides equal 440.
:::

::: example d2 | An inequality from a later basis
Find the least $\ell$ such that $n! > 3^n$ for all $n \geq \ell$, and prove the inequality for all $n \geq \ell$.
--- solution
**Finding $\ell$.** $6! = 720 < 729 = 3^6$ and $7! = 5040 > 2187 = 3^7$. So the inequality fails at 6, and if we prove it for all $n \geq 7$ then $\ell = 7$ is least.

**Proof**, by induction from basis 7, with $P(n)$: $n! > 3^n$.

**Base case.** $7! = 5040 > 2187 = 3^7$.

**Inductive step.** Let $n \geq 7$ and assume $n! > 3^n$. Then
$$(n+1)! = (n+1) \cdot n! \overset{\text{IH}}{>} (n+1) \cdot 3^n \geq 3 \cdot 3^n = 3^{n+1},$$
using $n + 1 \geq 8 \geq 3$. So $P(n+1)$ holds.

**Conclusion.** By induction from basis 7, $n! > 3^n$ for every $n \geq 7$, and since it fails at $n = 6$, the least such $\ell$ is 7. $\blacksquare$

Note that the step works for every $n \geq 2$; the base case alone fixes $\ell$.
:::

::: example d2 | Strong induction with several base cases
Prove that every integer $n \geq 8$ can be written as $3a + 5b$ with $a, b \in \mathbb{N}$.
--- solution
By strong induction from basis 8, with $P(n)$: $\exists a, b \in \mathbb{N}.\ n = 3a + 5b$.

The step will reach back 3, so we need three base cases.

**Base cases.** $8 = 3 + 5$, $9 = 3 \cdot 3$, $10 = 5 \cdot 2$.

**Inductive step.** Let $n \geq 10$ and assume $P(k)$ for all $k \in [8..n]$. Consider $n + 1 \geq 11$. Then $n + 1 - 3 = n - 2 \geq 8$, and $n - 2 \leq n$, so by the strong IH $n - 2 = 3a + 5b$ for some $a, b \in \mathbb{N}$. Hence $n + 1 = 3(a + 1) + 5b$, so $P(n+1)$ holds.

**Conclusion.** By strong induction, $P(n)$ holds for all $n \geq 8$. $\blacksquare$

(7 cannot be made: $7 - 5 = 2$ and 7 are not multiples of 3. So 8 is the right basis.)
:::

::: example d3 | Loading the hypothesis for an inequality
Prove that for all $n \geq 1$,
$$\frac{1}{2} \cdot \frac{3}{4} \cdot \frac{5}{6} \cdots \frac{2n-1}{2n} \leq \frac{1}{\sqrt{3n+1}}.$$
Explain why proving the weaker bound $\le \frac{1}{\sqrt{3n}}$ directly by induction does not work.
--- solution
Let $p_n$ denote the product. We prove $P(n)$: $p_n \leq \frac{1}{\sqrt{3n+1}}$ by induction from basis 1.

**Base case.** $p_1 = \frac12$ and $\frac{1}{\sqrt4} = \frac12$. Equal, so $P(1)$ holds.

**Inductive step.** Let $n \geq 1$ and assume $p_n \leq \frac{1}{\sqrt{3n+1}}$. Then
$$p_{n+1} = p_n \cdot \frac{2n+1}{2n+2} \overset{\text{IH}}{\leq} \frac{2n+1}{(2n+2)\sqrt{3n+1}}.$$
It suffices to show $\frac{2n+1}{(2n+2)\sqrt{3n+1}} \leq \frac{1}{\sqrt{3n+4}}$, that is (squaring positive quantities), $(2n+1)^2(3n+4) \leq (2n+2)^2(3n+1)$. Expand: the left side is $12n^3 + 28n^2 + 19n + 4$; the right side is $12n^3 + 28n^2 + 20n + 4$. The difference is $n \geq 0$, so the inequality holds and $P(n+1)$ follows.

**Conclusion.** By induction, $p_n \leq 1/\sqrt{3n+1}$ for all $n \geq 1$. $\blacksquare$

**Why the weaker bound fails.** With hypothesis $p_n \leq 1/\sqrt{3n}$ the step needs $(2n+1)^2 \cdot 3(n+1) \leq (2n+2)^2 \cdot 3n$, that is $(2n+1)^2(n+1) \leq 4n(n+1)^2$, i.e. $4n^3 + 8n^2 + 5n + 1 \leq 4n^3 + 8n^2 + 4n$, i.e. $n + 1 \leq 0$: false for every $n$. The weaker statement is true (it follows from the stronger one), but it does not carry enough information through the step. The extra $+1$ is the "load".
:::

::: example d3 | Proving a halving recursion correct
The OCaml function

```ocaml
let rec bits n = if n = 0 then 0 else 1 + bits (n / 2)
```

has type `int -> int`. Prove that for all $n \geq 1$, `bits n` is the unique $k$ with $2^{k-1} \leq n < 2^k$ (so it counts the binary digits of $n$).
--- solution
We use strong induction from basis 1, with $P(n)$: `bits n` $= k$ where $2^{k-1} \leq n < 2^k$. (Such a $k$ is unique because the intervals $[2^{k-1}, 2^k)$ for $k = 1, 2, \ldots$ are disjoint and cover every $n \geq 1$.)

**Base case** $n = 1$. `bits 1` $= 1 + {}$`bits 0` $= 1 + 0 = 1$, and $2^0 \leq 1 < 2^1$. So $P(1)$ holds.

**Inductive step.** Let $n \geq 1$ and assume $P(j)$ for all $j \in [1..n]$. Consider $m = n + 1 \geq 2$, and let $h = \lfloor m/2 \rfloor$ (OCaml's `m / 2` for positive $m$). Then $1 \leq h \leq n$, so by the strong IH `bits h` $= k$ with $2^{k-1} \leq h < 2^k$. Since $h = \lfloor m/2 \rfloor$, we have $2h \leq m \leq 2h + 1$. Hence $2^k \leq 2h \leq m$ and $m \leq 2h + 1 \leq 2(2^k - 1) + 1 < 2^{k+1}$. So `bits m` $= 1 + k$ and $2^{(k+1)-1} \leq m < 2^{k+1}$, which is $P(m)$.

**Conclusion.** By strong induction, $P(n)$ holds for all $n \geq 1$. $\blacksquare$

Run in the toplevel, `bits 1000` gives `10`, and indeed $2^9 = 512 \leq 1000 < 1024 = 2^{10}$. The call is on $\lfloor n/2 \rfloor$, not $n - 1$, which is why strong induction is the natural tool.
:::

::: stretch | Fibonacci representations (Zeckendorf)
The Fibonacci numbers are $F_1 = 1$, $F_2 = 2$, $F_3 = 3$, $F_4 = 5$, $F_5 = 8, \ldots$ in this problem (each the sum of the previous two, starting $1, 2$). Prove that every positive integer is a sum of **distinct, non-consecutive** members of this sequence. For example $100 = 89 + 8 + 3$ and $1000 = 987 + 13$. Then explain how the greedy OCaml function below computes such a representation, and why its recursion terminates.

```ocaml
let rec zeck n =
  if n = 0 then [] else
  let rec big a b = if b > n then a else big b (a + b) in
  let f = big 1 2 in f :: zeck (n - f)
```
--- solution
**Claim** $P(n)$ for $n \geq 1$: $n$ is a sum of distinct, non-consecutive Fibonacci numbers (from the list $1, 2, 3, 5, 8, \ldots$), **all at most $n$**.

Strong induction from basis 1. **Base cases.** $1 = 1$, $2 = 2$, $3 = 3$ are themselves Fibonacci numbers.

**Step.** Let $n \geq 3$ and assume the claim for every $k \in [1..n]$. Let $m = n + 1$. If $m$ is a Fibonacci number, it represents itself. Otherwise let $F_j$ be the largest Fibonacci number with $F_j < m$, so $F_j < m < F_{j+1}$. Put $r = m - F_j$. Then $1 \leq r$ and $r < F_{j+1} - F_j = F_{j-1}$. Also $r \leq n$, so by the strong IH $r$ is a sum of distinct non-consecutive Fibonacci numbers, each at most $r < F_{j-1}$. So none of them is $F_{j-1}$ or $F_j$. Adding $F_j$ gives a representation of $m$ with distinct terms, and no two consecutive: the new term $F_j$ is at least two places above every other term. So $P(m)$ holds. $\blacksquare$

**The program.** The inner function `big a b` walks up consecutive pairs $(a, b)$ of the sequence until $b > n$, and returns $a$: the largest Fibonacci number $\leq n$ (for $n \geq 1$). The outer function takes it and recurses on $n - f$. This is exactly the proof's construction: the proof is the algorithm. It terminates because $f \geq 1$, so the argument strictly decreases in $\mathbb{N}$, and there is no infinite descending sequence of naturals (well-ordering). Running it gives `zeck 100 = [89; 8; 3]` and `zeck 1000 = [987; 13]`. Uniqueness of the representation (Zeckendorf's theorem) is also true, and is a good further exercise by strong induction.
:::

# Common mistakes
- **Omitting or fudging the base case.** The step alone proves nothing; a false formula can have a valid step ($\sum k = n(n+1)/2 + 1$).
- **Too few base cases in strong induction.** If the step reaches back $d$ places, check $d$ consecutive base cases.
- **A step that fails at the smallest $n$.** The horses: valid from $n = 2$ onwards, false at $n = 1$.
- **Assuming the conclusion.** Writing "assume $P(n)$ for all $n$" instead of "let $n$ be arbitrary and assume $P(n)$".
- **Working backwards from $P(n+1)$** and stopping at something true.
- **Not generalising accumulators.** An IH about `itfib n 0 1` cannot be applied to `itfib n 1 1`; quantify over the accumulators inside $P(n)$.
- **Using ordinary induction where the recursion halves.** If the call is on $n/2$, the hypothesis at $n$ is useless.
- **Forgetting overflow.** A proof about integers is a proof about OCaml's `int` only when no value exceeds `max_int`.

# Exam technique
- Write $P(n)$ in full first. Half the marks for structure are for this line.
- Write the target $P(n+1)$ before you start the algebra, and steer towards it.
- Mark the use of the IH. If you never used it, your proof is either wrong or not an induction.
- For inequalities, reduce the step to one simple inequality in $n$, and say which assumption ($n \geq \ell$) proves it.
- For "find the least $\ell$", show the failure at $\ell - 1$ as well as the proof from $\ell$.
- If the obvious induction gets stuck, ask what extra information about case $n$ would help, and strengthen.
- For criticisms, name the smallest $n$ at which the argument breaks, and the precise missing fact.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics (proofs, numbers and sets): the Principle of Induction, Induction from a basis, and Strong Induction from a basis, applied to the Binomial Theorem and the Fundamental Theorem of Arithmetic; well-founded induction appears later with relations. Examined in Paper 2.
- **Notation:** the Cambridge notes write intervals of naturals as $[\ell..n]$ and state the strong hypothesis as $\forall k \in [\ell..n].\ P(k)$. Other books write "assume $P(\ell), \ldots, P(n)$" or use $P(k)$ for all $k < n$ and prove $P(n)$ (no separate base case, since for the least value the hypothesis is empty). These are equivalent.
- **Compared with A level:** A level Further Mathematics proves sums, divisibility and matrix powers by ordinary induction from 1, with a stock sentence of conclusion. The Tripos expects strong induction, bases other than 0 or 1, strengthened hypotheses, and induction on programs; the stock sentence is replaced by naming the principle used.
- **Later courses:** structural induction (next in this unit), loop invariants in Algorithms, rule induction in Part IB Semantics, well-founded induction in Logic and Proof.

# Connections
- **Predicate logic and quantifiers**: the inductive step is a $\forall$ of an $\Rightarrow$, proved by the standard patterns.
- **Divisibility, gcd and Euclid's algorithm** (next lesson): Euclid's algorithm is proved correct and terminating by strong induction, and Euclid's Theorem gives uniqueness of prime factorisation.
- **Inductive definitions and structural induction**: the same principle over lists, trees and other inductively defined sets.
- **Foundations of Computer Science, recursion and complexity**: every recursive function's correctness and cost is an induction.
- **Recurrences** (MIT 6.1200 lesson): guess-and-verify for recurrences is induction with a loaded hypothesis.

# Summary
- Induction: $P(0)$ and $\forall n.\ (P(n) \Rightarrow P(n+1))$ give $\forall n.\ P(n)$. The IH is assumed for one arbitrary $n$, not for all.
- From a basis $\ell$: base case $P(\ell)$; you may assume $n \geq \ell$ in the step. The least valid $\ell$ is fixed by where the claim becomes true and where the step starts working.
- Strengthening: a stronger $P(n)$ gives a stronger hypothesis; it can succeed where the original fails ($S_n \leq 2 - 1/n$). Generalise accumulators.
- Strong induction: assume $P(k)$ for all $k \in [\ell..n]$, prove $P(n+1)$. It is ordinary induction on "$P$ holds up to $n$". Needs as many base cases as the step reaches back.
- Well-ordering: every non-empty subset of $\mathbb{N}$ has a least element; it justifies induction and gives the minimal counterexample method and infinite descent.
- Programs: induct on the decreasing argument, following the code's cases; halving recursions need strong induction.
- To break a broken proof, find the smallest $n$ where the step uses something not covered.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course page and syllabus (Numbers: mathematical induction, Binomial Theorem, Fundamental Theorem of Arithmetic, Euclid's infinity of primes), and M. Fiore, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes (2025 to 26), sections on the Principle of Induction, Induction from basis $\ell$, Strong Induction from basis $\ell$ (including the proposition that every integer $\geq 2$ is a prime or a product of primes), and well-founded induction.
- R. Hammack, *Book of Proof* (3rd edition), Chapter 10: Mathematical Induction, including strong induction and the smallest counterexample method.
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 5: Induction (ordinary induction, strong induction, and the well ordering principle in Chapter 2).
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel; every number (sums, thresholds, stamp representations, $M(13)$, $M(1000)$, Zeckendorf representations) was checked by computation.

# Retrieval
Q: State the Principle of Induction in symbols.
A: $\big(P(0) \wedge \forall n.\ (P(n) \Rightarrow P(n+1))\big) \Rightarrow \forall m.\ P(m)$.

Q: What exactly is assumed in the inductive step?
A: $P(n)$ for one arbitrary $n$ (the induction hypothesis), not $\forall n.\ P(n)$.

Q: What is the strong induction hypothesis, in Cambridge notation?
A: $\forall k \in [\ell..n].\ P(k)$, used to prove $P(n+1)$.

Q: Why is strong induction no stronger than ordinary induction?
A: It is ordinary induction applied to $Q(n)$: "$P(k)$ holds for all $k \in [\ell..n]$".

Q: How many base cases does a strong induction need if the step uses case $n + 1 - d$?
A: $d$ consecutive base cases.

Q: What is the Well-Ordering Principle?
A: Every non-empty set of natural numbers has a least element.

Q: Where does the "all horses are the same colour" proof fail?
A: In the step from $n = 1$ to $n = 2$: the two groups of $n$ horses do not overlap.

Q: What is the least $\ell$ with $2^n > n^2$ for all $n \geq \ell$?
A: $\ell = 5$ ($2^4 = 4^2 = 16$).

Q: Why does "$S_n < 2$" not prove itself by induction, and what does?
A: The IH gives no room for the next term; $S_n \leq 2 - \frac1n$ does.

Q: What must you do before proving a function with accumulators correct?
A: Generalise: put "for all values of the accumulators" inside $P(n)$.

Q: Which kind of induction suits a recursion on $n / 2$?
A: Strong induction, since $n/2$ is not $n - 1$.

# Questions
::: q mcq d1 id=qind-01 sec=1
The polynomial $n^2 + n + 41$ is prime for $n = 0, 1, \ldots, 39$. What does this show about the claim "$n^2 + n + 41$ is prime for all $n \in \mathbb{N}$"?
- [ ] It proves the claim, since forty cases is a lot of evidence.
- [ ] It proves the claim by induction with forty base cases.
- [x] Nothing: checking finitely many cases cannot prove a universal claim, and in fact $n = 40$ gives $41^2$.
- [ ] It disproves the claim.
--- explanation
Finitely many cases never establish a statement about all of $\mathbb{N}$. Forty base cases are useless without an inductive step, and no step exists because the claim is false at 40: $40^2 + 40 + 41 = 1681 = 41^2$. The forty true cases do not disprove anything.
:::

::: q mcq d1 id=qind-02 sec=2 kind=detail
In the Principle of Induction, what is the induction hypothesis?
- [ ] The statement $\forall n.\ P(n)$.
- [ ] The base case $P(0)$.
- [x] The assumption $P(n)$, for an arbitrary $n$, made while proving $P(n+1)$.
- [ ] The conclusion $P(n+1)$.
--- explanation
The IH is the antecedent of the implication in the inductive step, for one arbitrary $n$. Assuming $\forall n.\ P(n)$ would assume what is to be proved. The base case and the target $P(n+1)$ are different parts of the proof.
:::

::: q mcq d2 id=qind-03 sec=2
A student proves $\forall n.\ (P(n) \Rightarrow P(n+1))$ for some predicate $P$, but cannot prove $P(0)$. What can be concluded?
- [ ] $P(n)$ holds for all $n \geq 1$.
- [ ] $P(n)$ holds for all large $n$.
- [x] Nothing about whether $P$ holds anywhere; if $P$ holds at some $n_0$, it holds for all $n \geq n_0$.
- [ ] $P(n)$ is false for all $n$.
--- explanation
The step is a conditional chain; without any true starting point it delivers nothing. It is consistent with $P$ false everywhere (for example $P(n)$: "$n < 0$"), and also with $P$ true everywhere. If a single $P(n_0)$ is established, induction from basis $n_0$ applies.
:::

::: q mcq d1 id=qind-04 sec=3
In the induction proof that $3 \mid 4^n - 1$, which rewriting lets the induction hypothesis be used?
- [ ] $4^{n+1} - 1 = (4 - 1)(4^n + \cdots + 1)$
- [x] $4^{n+1} - 1 = 4 \cdot 4^n - 1 = 4(3a + 1) - 1$, where $4^n - 1 = 3a$
- [ ] $4^{n+1} - 1 = 4^n - 1 + 4$
- [ ] $4^{n+1} - 1 = 3^{n+1}$
--- explanation
The bigger power is written in terms of the smaller one and the IH, unpacked as $4^n = 3a + 1$, is substituted. The geometric factorisation proves the result directly without induction. $4^n - 1 + 4$ is wrong algebra ($4^{n+1} \neq 4^n + 4$), and so is $3^{n+1}$.
:::

::: q numeric d1 id=qind-05 sec=3 kind=detail answer=440 tol=0
Using the formula $\sum_{k=1}^{n} k(k+1) = \frac{n(n+1)(n+2)}{3}$, evaluate $\sum_{k=1}^{10} k(k+1)$.
--- explanation
$\frac{10 \cdot 11 \cdot 12}{3} = 440$, which agrees with the direct sum $2 + 6 + 12 + \cdots + 110 = 440$.
:::

::: q mcq d2 id=qind-06 sec=3
A student tries to prove the false statement $\sum_{k=0}^{n} k = \frac{n(n+1)}{2} + 1$ by induction. What happens?
- [ ] The inductive step fails.
- [x] The inductive step succeeds, but the base case fails.
- [ ] Both the base case and the step succeed.
- [ ] Both fail.
--- explanation
Adding $n + 1$ to both sides of the false formula for $n$ gives the false formula for $n+1$, so the step is valid. The base case $0 = 0 + 1$ fails. This is why the base case is essential.
:::

::: q written d2 id=qind-07 sec=3 marks=5
Prove by induction that $\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$ for all $n \geq 1$.
--- markscheme
- B1 States $P(n)$ explicitly and that induction on $n$ from basis 1 is used.
- B1 Base case: $1^3 = 1 = (1 \cdot 2/2)^2$.
- M1 Splits off the last term and applies the IH: $\left(\frac{n(n+1)}{2}\right)^2 + (n+1)^3$.
- A1 Correct algebra to $\frac{(n+1)^2(n+2)^2}{4}$.
- B1 Conclusion naming the Principle of Induction.
--- model
Let $P(n)$ be $\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$. We use induction from basis 1.

Base case: $1^3 = 1$ and $\left(\frac{1 \cdot 2}{2}\right)^2 = 1$.

Step: let $n \geq 1$ and assume $P(n)$. Then $\sum_{k=1}^{n+1} k^3 \overset{\text{IH}}{=} \frac{n^2(n+1)^2}{4} + (n+1)^3 = \frac{(n+1)^2}{4}\left(n^2 + 4n + 4\right) = \frac{(n+1)^2(n+2)^2}{4}$, which is $P(n+1)$.

By induction, $P(n)$ holds for all $n \geq 1$. $\blacksquare$
--- explanation
Factoring out $(n+1)^2/4$ early keeps the algebra short. Check: for $n = 10$ both sides are $3025$.
:::

::: q numeric d1 id=qind-08 sec=4 kind=detail answer=10 tol=0
What is the least integer $\ell$ such that $2^n > n^3$ for every integer $n \geq \ell$?
--- explanation
$2^9 = 512 < 729 = 9^3$, but $2^{10} = 1024 > 1000$, and from then on the ratio $(1 + 1/n)^3 < 2$ keeps $2^n$ ahead. So $\ell = 10$.
:::

::: q mcq d2 id=qind-09 sec=4
In the proof that $2^n > n^2$ for $n \geq 5$, the step needs $n^2 \geq 2n + 1$. For which $n$ does that inequality hold, and what therefore decides the basis 5?
- [ ] For $n \geq 5$ only; the step decides the basis.
- [x] For $n \geq 3$; the step works from 3, but the claim is false at 3 and 4, so the base case decides the basis.
- [ ] For all $n \geq 0$; the basis could be 0.
- [ ] For $n \geq 4$; the basis could be 4.
--- explanation
$n^2 - 2n - 1 \geq 0$ for $n \geq 1 + \sqrt2 \approx 2.41$, so for integers $n \geq 3$. But $2^3 = 8 < 9$ and $2^4 = 16 = 16$, so the claim itself is false at 3 and 4. The basis is the later of "where the claim is true" and "where the step works": 5.
:::

::: q mcq d2 id=qind-10 sec=4 kind=detail
When using induction from basis $\ell$, which assumption may be used in the inductive step?
- [ ] Only $P(n)$.
- [x] $P(n)$ and $n \geq \ell$.
- [ ] $P(k)$ for all $k \leq n$.
- [ ] $P(n+1)$.
--- explanation
The step is $\forall n \geq \ell.\ (P(n) \Rightarrow P(n+1))$, so both $n \geq \ell$ and $P(n)$ are available. The hypothesis for all smaller $k$ belongs to strong induction. Assuming $P(n+1)$ assumes the target.
:::

::: q mcq d2 id=qind-11 sec=5
Why does induction on "$\sum_{k=1}^{n} 1/k^2 < 2$" fail, while induction on "$\sum_{k=1}^{n} 1/k^2 \leq 2 - 1/n$" succeeds?
- [ ] The first statement is false.
- [ ] The second statement is weaker, so easier to prove.
- [x] The first hypothesis gives no information about how much room is left below 2; the second records it, and the added term $1/(n+1)^2$ fits inside $1/n - 1/(n+1)$.
- [ ] Neither works; a direct proof is needed.
--- explanation
Both statements are true; the second is stronger, and the strength is exactly what makes the step work, since $\frac{1}{(n+1)^2} \leq \frac{1}{n(n+1)}$. A stronger $P(n)$ is harder to conclude but gives a more useful hypothesis.
:::

::: q mcq d2 id=qind-12 sec=5 kind=detail
With $S_n = \sum_{k=1}^{n} 1/k^2$, which proposed strengthening of "$S_n < 2$" cannot be proved by induction, because it is false for some $n \geq 1$?
- [ ] $S_n \leq 2 - 1/n$
- [ ] $S_n \leq 2 - 1/(n+1)$
- [x] $S_n \leq 3/2$
- [ ] $S_n \leq 2 - 1/(2n)$
--- explanation
$S_7 \approx 1.512 > 1.5$, so "$S_n \leq 3/2$" is false, however good its first few cases look. The bound $2 - 1/n$ is the one proved in the lesson, and $2 - 1/(n+1)$ and $2 - 1/(2n)$ are both at least $2 - 1/n$, so they are true consequences of it (weaker, not stronger).
:::

::: q mcq d3 id=qind-13 sec=6
Which statement best describes the relationship between strong and ordinary induction?
- [ ] Strong induction proves some statements that ordinary induction cannot.
- [x] Strong induction is ordinary induction applied to $Q(n)$: "$P(k)$ holds for every $k \in [\ell..n]$".
- [ ] Ordinary induction is a special case of strong induction only when $\ell = 0$.
- [ ] They are unrelated principles, each justified separately by axioms.
--- explanation
$Q(\ell)$ is $P(\ell)$, and the strong step turns $Q(n)$ into $P(n+1)$, hence $Q(n+1)$. So anything provable by strong induction is provable by ordinary induction on $Q$; the converse is immediate, since ordinary induction is strong induction that only uses $P(n)$. The basis is irrelevant.
:::

::: q numeric d1 id=qind-14 sec=6 kind=detail answer=11 tol=0
Every amount from 12p upwards can be made with 4p and 5p stamps. What is the largest amount (in pence) that cannot be made?
--- explanation
$11 = 4a + 5b$ has no solution in naturals ($11$, $6$ and $1$ are not multiples of 4). Everything from 12 can be made, as proved by strong induction with base cases 12 to 15.
:::

::: q mcq d2 id=qind-15 sec=6 kind=detail
A strong induction proof that every $n \geq 24$ can be written as $5a + 7b$ (with $a, b \in \mathbb{N}$) uses the step "$n + 1 = (n + 1 - 5) + 5$". Which base cases must be checked directly?
- [ ] Only 24.
- [ ] 24 and 25.
- [x] 24, 25, 26, 27 and 28.
- [ ] 24 to 30.
--- explanation
The step reaches back 5, so it is usable only when $n + 1 - 5 \geq 24$, that is for $n + 1 \geq 29$. The five values 24 to 28 have nothing to reach back to: $24 = 5 \cdot 2 + 7 \cdot 2$, $25 = 5 \cdot 5$, $26 = 5 + 7 \cdot 3$, $27 = 5 \cdot 4 + 7$, $28 = 7 \cdot 4$. Checking 29 and 30 does no harm but is not needed; one or two base cases leave gaps. (23 cannot be made, so 24 is the right basis.)
:::

::: q mcq d2 id=qind-16 sec=7
Which set fails to have a least element, showing that the Well-Ordering Principle is special to $\mathbb{N}$?
- [ ] $\{n \in \mathbb{N} : n \text{ is prime}\}$
- [ ] $\{n \in \mathbb{N} : n > 10^{100}\}$
- [x] $\{q \in \mathbb{Q} : q > 0\}$
- [ ] $\{0\}$
--- explanation
For any positive rational $q$, $q/2$ is a smaller positive rational, so there is no least one. The other three are non-empty sets of naturals and have least elements 2, $10^{100} + 1$ and 0.
:::

::: q mcq d2 id=qind-17 sec=7
In a minimal counterexample proof that every $n \geq 2$ has a prime divisor, $m$ is the least counterexample and $m = ab$ with $2 \leq a < m$. What justifies "$a$ has a prime divisor"?
- [ ] The induction hypothesis for $m - 1$.
- [x] Minimality of $m$: $a$ is at least 2 and smaller than the least counterexample, so it is not a counterexample.
- [ ] The Fundamental Theorem of Arithmetic.
- [ ] Every number has a prime divisor.
--- explanation
Minimality plays the role of the strong IH. $a$ need not equal $m - 1$. Using the Fundamental Theorem, or the claim itself, would be circular.
:::

::: q written d3 id=qind-18 sec=7 marks=4
Using the Well-Ordering Principle, prove that there is no positive integer $n$ with $n^2 = 2m^2$ for some positive integer $m$ (so $\sqrt 2$ is irrational).
--- markscheme
- M1 Assumes solutions exist and takes the one with least $n$ (or least $m$), citing well-ordering.
- A1 Shows $n$ is even: $n^2 = 2m^2$ is even, and the square of an odd number is odd. Writes $n = 2n'$.
- A1 Deduces $m^2 = 2n'^2$, a solution $(m, n')$ with first entry $m < n$.
- B1 States the contradiction with minimality and concludes.
--- model
Suppose there are positive integers $n, m$ with $n^2 = 2m^2$. By the Well-Ordering Principle, choose such a pair with $n$ least. Since $n^2 = 2m^2$ is even and the square of an odd number is odd, $n$ is even: $n = 2n'$ with $n'$ a positive integer. Then $4n'^2 = 2m^2$, so $m^2 = 2n'^2$, and $(m, n')$ is another solution. But $m^2 = n^2/2 < n^2$, so $m < n$, contradicting the minimality of $n$. Hence there is no solution, and $\sqrt2$ is not a ratio of positive integers. $\blacksquare$
--- explanation
This is infinite descent: each solution yields a smaller one, impossible in $\mathbb{N}$.
:::

::: q mcq d2 id=qind-19 sec=8
To prove `power x n` $= x^n$ for the fast exponentiation function, which calls `power x (n / 2)` when $n$ is even, which form of induction is natural?
- [ ] Ordinary induction on $n$, since $n$ decreases.
- [x] Strong induction on $n$, since the recursive call is at $n/2$, not $n - 1$.
- [ ] Induction on $x$.
- [ ] No induction is needed.
--- explanation
The hypothesis at $n - 1$ says nothing about $n/2$. Strong induction gives the hypothesis at every smaller value. $x$ does not change, so inducting on it is pointless.
:::

::: q numeric d2 id=qind-20 sec=8 kind=detail answer=6 tol=0
For the function `power` in the lesson, how many multiplications does `power x 13` perform?
--- explanation
The calls go $13 \to 12 \to 6 \to 3 \to 2 \to 1 \to 0$. Each of the six calls that recurse performs one multiplication ($x \cdot \ldots$ for odd, $h \cdot h$ for even), so $M(13) = 6$.
:::

::: q mcq d3 id=qind-21 sec=8 kind=detail
For `let rec itfib n a b = if n = 0 then a else itfib (n - 1) b (a + b)`, why must the claim be stated "for all $a, b$" inside $P(n)$?
- [ ] Because OCaml is polymorphic in $a$ and $b$.
- [x] Because the recursive call uses $b$ and $a + b$ in place of $a$ and $b$, so the IH must apply to those new values.
- [ ] Because otherwise the base case fails.
- [ ] It need not: $P(n)$ can fix $a = 0$ and $b = 1$.
--- explanation
With $a, b$ fixed, the IH concerns `itfib n 0 1`, but `itfib (n+1) 0 1` reduces to `itfib n 1 1`. Generalising lets the IH be applied at $(b, a+b)$. The type is `int -> int -> int -> int`, not polymorphic.
:::

::: q written d3 id=qind-22 sec=8 marks=6
Consider `let rec f n = if n = 0 then 0 else f (n / 2) + n mod 2`. State what `f n` computes for $n \geq 0$, and prove your claim by strong induction.
--- markscheme
- B1 Claim: `f n` is the number of 1s in the binary representation of $n$.
- B1 States the strong hypothesis for all $k \in [0..n]$ and the claim at $n + 1$.
- B1 Base case $f(0) = 0$, and 0 has no 1 bits.
- M1 Writes $m = 2h + r$ with $h = \lfloor m/2 \rfloor$, $r = m \bmod 2$, and notes the binary digits of $m$ are those of $h$ followed by $r$.
- M1 Applies the strong IH to $h$, justified by $h < m$.
- A1 Concludes $f(m) = (\text{ones in } h) + r = $ ones in $m$; conclusion naming strong induction.
--- model
Claim: for all $n \geq 0$, `f n` equals the number of 1 digits in the binary representation of $n$ (written $b(n)$).

Strong induction on $n$. Base case: `f 0` $= 0 = b(0)$.

Step: let $n \geq 0$ and assume `f k` $= b(k)$ for all $k \in [0..n]$. Let $m = n + 1 \geq 1$, $h = \lfloor m / 2\rfloor$ and $r = m \bmod 2$, so $m = 2h + r$. The binary representation of $m$ is that of $h$ with the digit $r$ appended (shifting left doubles; adding $r$ sets the last digit), so $b(m) = b(h) + r$. Since $h < m$, $h \leq n$ and the IH gives `f h` $= b(h)$. Therefore `f m` $=$ `f h` $+ r = b(h) + r = b(m)$.

By strong induction, `f n` $= b(n)$ for all $n \geq 0$. $\blacksquare$
--- explanation
For example `f 13` evaluates to 3, since $13 = 1101_2$. The halving call is why strong induction is used.
:::

::: q mcq d2 id=qind-23 sec=9
What is wrong with the "proof" that all horses are the same colour?
- [ ] The base case $n = 1$ is false.
- [ ] The step is invalid for every $n$.
- [x] The step from $n = 1$ to $n = 2$ is invalid, because the two groups of one horse do not overlap.
- [ ] Induction cannot be applied to horses.
--- explanation
The overlap argument works for $n \geq 2$ but not for $n = 1$, so $P(1) \Rightarrow P(2)$ fails and the chain breaks at its first link. The base case is true.
:::

::: q mcq d2 id=qind-24 sec=9 kind=detail
A proof that "$F_n$ is even for all $n$" uses $F_0 = 0$ as the only base case and the step $F_{n+1} = F_n + F_{n-1}$. What is the precise flaw?
- [ ] The recurrence for Fibonacci numbers is wrong.
- [x] The step reaches back two places, so two base cases ($F_0$ and $F_1$) are needed; $F_1 = 1$ is odd, so the claim is false.
- [ ] Sums of even numbers can be odd.
- [ ] Strong induction cannot be used for sequences.
--- explanation
At $n + 1 = 1$ the step would appeal to $F_{-1}$, which is not covered, and $F_1$ is defined directly, not by the recurrence. A two-step recurrence needs two base cases, and checking $F_1$ refutes the claim.
:::

::: q mcq d2 id=qind-25 sec=10
A Tripos question asks you to prove a bound $T(n) \leq 3n \log_2 n$ for a recurrence by induction, and the inductive step leaves you needing $T(n) \leq 3n\log_2 n + 1$ to finish. What is the recommended move?
- [ ] Give up on induction and use a direct argument.
- [ ] Add one more base case.
- [x] Try a strengthened bound with a lower-order term subtracted, such as $T(n) \leq 3n\log_2 n - c$, so the hypothesis has room to absorb the extra term.
- [ ] Assume the bound for $n + 1$ as well.
--- explanation
When a bound almost proves itself, loading the hypothesis with a subtracted lower-order term usually closes the gap, exactly as $S_n \leq 2 - 1/n$ did. Extra base cases do not help the step, and assuming $P(n+1)$ is circular.
:::

::: q mcq d1 id=qind-26 sec=10 kind=detail
Which item is **not** one of the structure marks a Tripos marker looks for in an induction proof?
- [ ] An explicitly stated induction hypothesis $P(n)$.
- [ ] A correct base case.
- [ ] A clearly identified use of the induction hypothesis.
- [x] A check of the formula for $n = 100$.
--- explanation
Numerical checks are a good private habit but earn no marks and prove nothing. The hypothesis, the base case, the marked use of the IH and a conclusion are what the structure marks reward.
:::
