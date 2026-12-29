---
id: cam1.discrete-mathematics.divisibility-gcd-and-euclid-s-algorithm
title: Divisibility, gcd and Euclid's algorithm
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Define "$d$ divides $n$" precisely, including the cases with 0, and prove the basic properties of divisibility from the definition.
- State and prove the Division Theorem, and use $\mathrm{quo}(m, n)$ and $\mathrm{rem}(m, n)$ correctly, including the difference between the mathematical remainder and OCaml's `mod` on negative numbers.
- Define the greatest common divisor in the Cambridge way (a common divisor that every common divisor divides), and explain why this is better than "the largest common divisor".
- Prove the key lemma $\mathrm{CD}(m, n) = \mathrm{CD}(\mathrm{rem}(m, n), n)$, and use it to prove Euclid's algorithm correct and terminating.
- Bound the number of steps of Euclid's algorithm (Lamé's theorem) and explain why consecutive Fibonacci numbers are the worst case.
- Run the Extended Euclid's Algorithm by hand and in OCaml to express $\gcd(m, n)$ as a linear combination $sm + tn$, and prove that the gcd is the least positive linear combination.
- Prove Euclid's Theorem (if $k \mid mn$ and $\gcd(k, m) = 1$ then $k \mid n$) and use it for uniqueness of prime factorisation.
- Solve linear Diophantine equations $ax + by = c$ completely.

# Prerequisites
- Proof techniques: induction and strong induction (the previous lesson): strong induction and the Well-Ordering Principle are used throughout.
- Predicate logic and quantifiers: "divides" is an existential statement, and the proofs here use the $\exists$ patterns constantly.
- Expressions, types and recursion in OCaml.

# Why divisibility and gcds matter
Number theory used to be called the purest part of mathematics, studied for its beauty and with no applications. Then, in the 1970s, it became the foundation of public-key cryptography, and today every secure web connection, every signed software update and every bank card transaction depends on it. RSA encryption needs multiplicative inverses modulo a large number, and the only practical way to compute them is the **Extended Euclid's Algorithm** in this lesson. Diffie-Hellman key exchange, elliptic-curve cryptography, hashing, error-correcting codes and random number generators all rely on the same facts about divisibility and remainders.

The gcd is also the oldest non-trivial algorithm still in daily use. Euclid described it in the *Elements* around 300 BC, and it is still how computers compute gcds: it is fast (logarithmic in the size of the numbers), simple, and its correctness proof is a model of how to reason about an algorithm. It is the perfect first example of the course's central theme: **an algorithm is correct because of a theorem**, and the theorem is proved by induction.

In the Cambridge course, Discrete Mathematics (Professor Fiore's part, on proofs, numbers and sets) develops exactly this sequence: the Division Theorem and Algorithm, modular arithmetic, the gcd, Euclid's Algorithm and Theorem, the Extended Euclid's Algorithm and multiplicative inverses, leading to Diffie-Hellman and RSA. The next lesson takes the modular-arithmetic thread further; this one builds the divisibility and gcd foundation it rests on. Paper 2 questions often ask you to run the extended algorithm by hand, to prove a gcd identity, or to prove something about an algorithm's correctness or cost.

Pause and predict: is $\gcd(0, 0)$ defined, and if so what is it? Decide before reading the definition; the Cambridge answer may surprise you.

# Divisibility
## The definition
For integers $d$ and $n$, we say **$d$ divides $n$**, written $d \mid n$, if there is an integer $k$ with $n = k \cdot d$. We also say $d$ is a **divisor** (or factor) of $n$, and $n$ is a **multiple** of $d$.

$$d \mid n \iff \exists k \in \mathbb{Z}.\ n = k \cdot d.$$

Three warnings about this definition.

- **$d \mid n$ is a statement, not a number.** "$3 \mid 12$" is true; it is not $4$. Do not confuse it with the fraction $12/3$.
- **The cases with 0.** Every integer divides 0, since $0 = 0 \cdot d$. In particular $0 \mid 0$ is true. But $0 \mid n$ is false for $n \neq 0$, because $k \cdot 0 = 0 \neq n$. So "0 divides 0" is true, even though "$0/0$" is meaningless: the definition is about multiplication, not division, which is exactly why it is written that way.
- **Signs do not matter.** $d \mid n \iff -d \mid n \iff d \mid -n$. For this reason we usually work with natural numbers, and the Cambridge notes do.

## Basic properties, with proofs
All of the following follow directly from the definition by the existential proof patterns: unpack each hypothesis into a witness, then build the witness for the conclusion.

1. **Reflexivity:** $n \mid n$ (witness $k = 1$).
2. **Transitivity:** if $a \mid b$ and $b \mid c$ then $a \mid c$. *Proof.* $b = ka$ and $c = lb$, so $c = (lk)a$.
3. **Linear combinations:** if $d \mid a$ and $d \mid b$ then $d \mid sa + tb$ for all integers $s, t$. *Proof.* $a = kd$, $b = ld$, so $sa + tb = (sk + tl)d$.
4. **Size:** if $d \mid n$ and $n \neq 0$ then $|d| \leq |n|$. *Proof.* $n = kd$ with $k \neq 0$, so $|k| \geq 1$ and $|n| = |k||d| \geq |d|$.
5. **Antisymmetry on $\mathbb{N}$:** if $a, b \in \mathbb{N}$, $a \mid b$ and $b \mid a$, then $a = b$. *Proof.* If either is 0, both are 0 (as $0 \mid n$ forces $n = 0$). Otherwise property 4 gives $a \leq b$ and $b \leq a$.

Property 3 is the workhorse of the whole lesson. Every gcd fact below eventually rests on it. Properties 1, 2 and 5 say that divisibility is a **partial order** on $\mathbb{N}$, a structure you will study in the lesson on equivalence relations and partial orders; in that order, 1 is the least element and, remarkably, 0 is the **greatest** (everything divides 0).

## Primes
A natural number $p$ is **prime** if $p \geq 2$ and its only positive divisors are 1 and $p$. The previous lesson proved, by strong induction, that every integer $n \geq 2$ is a prime or a product of primes. Uniqueness of that factorisation is harder, and needs Euclid's Theorem, proved later in this lesson.

# The Division Theorem
## Statement
**Division Theorem.** For every natural number $m$ and every positive natural number $n$, there is a **unique** pair of integers $(q, r)$ such that
$$q \geq 0, \qquad 0 \leq r < n, \qquad m = q \cdot n + r.$$
The Cambridge notes name them $q = \mathrm{quo}(m, n)$, the quotient, and $r = \mathrm{rem}(m, n)$, the remainder. For example $\mathrm{quo}(47, 5) = 9$ and $\mathrm{rem}(47, 5) = 2$, since $47 = 9 \cdot 5 + 2$.

Note the strict inequality $r < n$: it is what makes $(q, r)$ unique. Without it, $47 = 8 \cdot 5 + 7$ would also qualify.

## Proof of existence (by strong induction, or as an algorithm)
Fix $n \geq 1$. We prove "there exist $q, r$ with the properties" for every $m \in \mathbb{N}$ by strong induction on $m$.

- If $m < n$: take $q = 0$, $r = m$. (This covers all the base cases $m = 0, \ldots, n - 1$.)
- If $m \geq n$: then $0 \leq m - n < m$, so by the strong induction hypothesis $m - n = q'n + r$ with $q' \geq 0$ and $0 \leq r < n$. Then $m = (q' + 1)n + r$. $\blacksquare$

This proof **is** an algorithm, repeated subtraction, which the Cambridge notes write in ML as a division algorithm. In OCaml:

```ocaml
# let rec divalg m n = if m < n then (0, m) else let (q, r) = divalg (m - n) n in (q + 1, r);;
val divalg : int -> int -> int * int = <fun>
# divalg 47 5;;
- : int * int = (9, 2)
```
It is correct by exactly the induction above, and it terminates because $m - n < m$ when $n \geq 1$ (a strictly decreasing sequence of naturals is finite). It is slow, taking $q$ steps, which is why hardware division is used in practice; but its correctness argument is the model.

## Proof of uniqueness
Suppose $m = qn + r = q'n + r'$ with $0 \leq r, r' < n$. Then $(q - q')n = r' - r$. The right side satisfies $-n < r' - r < n$, and the left side is a multiple of $n$. The only multiple of $n$ strictly between $-n$ and $n$ is 0, so $r' = r$ and then $q = q'$ (since $n \neq 0$). $\blacksquare$

## Divisibility as a remainder
For $n \geq 1$: $n \mid m \iff \mathrm{rem}(m, n) = 0$. This makes divisibility **decidable** by computation, and it is how programs test it.

## A trap: OCaml's `mod` on negative numbers
The theorem above extends to all integers $m$ (still with $n \geq 1$ and $0 \leq r < n$): for example $-17 = (-4) \cdot 5 + 3$, so the mathematical remainder of $-17$ by 5 is 3. But OCaml's `/` truncates towards zero, and `mod` takes the sign of the dividend:

```ocaml
# (-17) / 5, (-17) mod 5;;
- : int * int = (-3, -2)
```

So `(-17) mod 5` is $-2$, not 3. Both satisfy $m = qn + r$, but only 3 satisfies $0 \leq r < n$. Python's `%` gives 3 (it floors), C and Java behave like OCaml. When you implement anything from this lesson for negative inputs, normalise with `((m mod n) + n) mod n`. On natural numbers, which is all the Cambridge notes use, there is no difference.

# Common divisors and the gcd
## Common divisors
For natural numbers $m, n$, let $\mathrm{CD}(m, n)$ be the **set** of their common divisors:
$$\mathrm{CD}(m, n) = \{ d \in \mathbb{N} : d \mid m \wedge d \mid n \}.$$
For example $\mathrm{CD}(12, 18) = \{1, 2, 3, 6\}$. Working with the whole set, rather than only its largest element, is the key idea in the Cambridge treatment: the main lemma is an equality of sets, and the gcd falls out of it.

## Two definitions of the gcd
The school definition: $\gcd(m, n)$ is the **largest** common divisor. This works when $m$ and $n$ are not both 0, but $\mathrm{CD}(0, 0) = \mathbb{N}$ has no largest element.

The Cambridge definition (Definition in Fiore's notes): $\gcd(m, n)$ is the unique natural number $k$ such that

1. $k \mid m$ and $k \mid n$ ($k$ is a common divisor), and
2. for every $d$, if $d \mid m$ and $d \mid n$ then $d \mid k$ (every common divisor divides $k$).

This replaces "largest in size" by "largest in the divisibility order". It has three advantages.

- **It is defined for all pairs**, including $\gcd(0, 0) = 0$: 0 is a common divisor of 0 and 0, and every $d$ divides 0. (That answers the opening prediction. OCaml's usual `gcd` function returns 0 for this input too.)
- **Uniqueness is immediate.** If $k$ and $k'$ both satisfy the definition, then $k \mid k'$ and $k' \mid k$, so $k = k'$ by antisymmetry on $\mathbb{N}$.
- **Property 2 is what you need in proofs.** It says the gcd "absorbs" all common divisors, which is exactly the form used in Euclid's Theorem.

When $m, n$ are not both 0 the two definitions agree, because a divisor of $k \neq 0$ is at most $k$. But existence is not yet obvious for the Cambridge definition: why should a common divisor exist that every other common divisor divides? Euclid's algorithm will **construct** it, and that construction is the existence proof.

## The key lemma
**Lemma.** For natural numbers $m$, $n$ and any integer $q$ with $m - qn \geq 0$:
$$\mathrm{CD}(m, n) = \mathrm{CD}(m - qn, n).$$
In particular, for $n \geq 1$, $\mathrm{CD}(m, n) = \mathrm{CD}(\mathrm{rem}(m, n), n)$.

*Proof.* We show each set is contained in the other. If $d \mid m$ and $d \mid n$, then $d \mid m - qn$ by the linear combinations property. Conversely if $d \mid m - qn$ and $d \mid n$, then $d \mid (m - qn) + qn = m$. $\blacksquare$

The two pairs have **exactly the same** common divisors, so they have the same gcd, since the gcd is determined by the set of common divisors. This one lemma is the whole reason Euclid's algorithm works.

## A picture: tiling a rectangle with squares
The gcd of $m$ and $n$ is the side of the largest square tile that exactly tiles an $m \times n$ rectangle. Euclid's algorithm cuts off as many $n \times n$ squares as fit, leaving an $n \times \mathrm{rem}(m, n)$ strip, and repeats on the strip. Any square that tiles the whole rectangle also tiles the strip, and conversely: that is the key lemma, drawn.

::: viz svg | Euclid's algorithm on a 30 by 12 rectangle. Cut off two 12 by 12 squares ($30 = 2 \times 12 + 6$), leaving a 6 by 12 strip; that strip is exactly two 6 by 6 squares ($12 = 2 \times 6 + 0$). So $\gcd(30, 12) = 6$. Notice that a 6 by 6 tile fits every piece, and so it tiles the whole rectangle: a tile fits the original exactly when it fits what is left.
<svg viewBox="0 0 470 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<rect x="10" y="10" width="450" height="180" stroke-width="2.5"/>
<line x1="190" y1="10" x2="190" y2="190" stroke-width="2"/>
<line x1="370" y1="10" x2="370" y2="190" stroke-width="2"/>
<line x1="370" y1="100" x2="460" y2="100" stroke-width="2" stroke-dasharray="6 4"/>
<text x="70" y="105" fill="currentColor" stroke="none">12 × 12</text>
<text x="250" y="105" fill="currentColor" stroke="none">12 × 12</text>
<text x="390" y="60" fill="currentColor" stroke="none">6 × 6</text>
<text x="390" y="150" fill="currentColor" stroke="none">6 × 6</text>
<text x="200" y="207" fill="currentColor" stroke="none">width 30, height 12</text>
</svg>
:::

# Euclid's algorithm
## The algorithm
Repeatedly replace $(m, n)$ by $(n, \mathrm{rem}(m, n))$ until the second number is 0; the first number is then the gcd. In OCaml:

```ocaml
# let rec gcd m n = if n = 0 then m else gcd n (m mod n);;
val gcd : int -> int -> int = <fun>
# gcd 1071 462;;
- : int = 21
```

By hand, write the divisions as a column:
$$\begin{aligned} 1071 &= 2 \cdot 462 + 147 \\ 462 &= 3 \cdot 147 + 21 \\ 147 &= 7 \cdot 21 + 0 \end{aligned}$$
The last non-zero remainder, 21, is the gcd. Three divisions were needed.

The Cambridge notes state the algorithm as a lemma: $\gcd(m, n) = n$ if $n \mid m$, and otherwise $\gcd(m, n) = \gcd(n, \mathrm{rem}(m, n))$. This stops one step earlier than the OCaml version above (it notices $n \mid m$ instead of making the remainder 0 and then stopping), and both compute the same value.

## Correctness and termination, by strong induction
**Theorem.** For all natural numbers $m$ and $n$, `gcd m n` terminates and returns a natural number $k$ that satisfies the Cambridge definition of $\gcd(m, n)$: $k \mid m$, $k \mid n$, and every common divisor of $m$ and $n$ divides $k$. In particular, gcds exist.

*Proof.* By strong induction on $n$, with $P(n)$: "for every $m \in \mathbb{N}$, `gcd m n` terminates with a value $k$ such that $\mathrm{CD}(m, n) = \{d : d \mid k\}$". (This set equation says exactly that $k$ is a common divisor and that every common divisor divides it, using $k \mid k$.) Note that $P(n)$ quantifies over all $m$, because the recursive call changes the first argument: the same generalisation trick as for accumulators.

*Base case* $n = 0$. `gcd m 0` returns $m$ immediately, and $\mathrm{CD}(m, 0) = \{d : d \mid m\}$ because every $d$ divides 0.

*Step.* Let $n \geq 1$ and assume $P(j)$ for all $j < n$. For any $m$, `gcd m n` calls `gcd n r` with $r = \mathrm{rem}(m, n) < n$. By the strong IH (at $j = r$, with first argument $n$), that call terminates with $k$ such that $\mathrm{CD}(n, r) = \{d : d \mid k\}$. By the key lemma, $\mathrm{CD}(m, n) = \mathrm{CD}(r, n) = \mathrm{CD}(n, r)$. So $P(n)$ holds.

By strong induction, $P(n)$ holds for all $n$. $\blacksquare$

The argument has the shape of every correctness proof for a loop or tail recursion: an **invariant** (the set of common divisors never changes) and a **variant** (the second argument strictly decreases in $\mathbb{N}$, so the recursion stops).

::: viz steps | Euclid's algorithm on $\gcd(1071, 462)$ with the invariant made visible. Step through and check at each line that the pair changes but the set of common divisors does not. Notice that the second number strictly decreases every time: that is why the algorithm must stop.
**Start.** $(m, n) = (1071, 462)$. Common divisors: $\{1, 3, 7, 21\}$, since $1071 = 3^2 \cdot 7 \cdot 17$ and $462 = 2 \cdot 3 \cdot 7 \cdot 11$.
--- step
**Divide.** $1071 = 2 \cdot 462 + 147$. New pair $(462, 147)$. And $147 = 3 \cdot 7^2$, so the common divisors of 462 and 147 are still $\{1, 3, 7, 21\}$.
--- step
**Divide.** $462 = 3 \cdot 147 + 21$. New pair $(147, 21)$. Common divisors of 147 and 21: $\{1, 3, 7, 21\}$ again.
--- step
**Divide.** $147 = 7 \cdot 21 + 0$. New pair $(21, 0)$. Every number divides 0, so the common divisors are exactly the divisors of 21: $\{1, 3, 7, 21\}$.
--- step
**Stop.** The second number is 0, so the answer is the first: $\gcd(1071, 462) = 21$. The set of common divisors was the same at every step, and at the end it is visibly "the divisors of 21".
:::

## A variant: subtraction only
Since $\mathrm{CD}(m, n) = \mathrm{CD}(m - n, n)$, you can also subtract the smaller from the larger until they are equal (or one is 0). This **subtractive Euclid** is the original form in Euclid's *Elements*. It is correct by the same invariant, but much slower: for $(1000, 1)$ it takes 999 subtractions, against one division. Division is just many subtractions done at once.

# How fast is Euclid's algorithm?
## Remainders shrink fast
After two steps, the first number has at least halved. **Claim:** if $m \geq n \geq 1$, then $\mathrm{rem}(m, n) < m/2$. *Proof.* If $n \leq m/2$ then $\mathrm{rem}(m, n) < n \leq m/2$. If $n > m/2$ then $q = 1$ and $\mathrm{rem}(m, n) = m - n < m/2$. So, from $(m, n)$, two steps lead to $(\mathrm{rem}(m, n), \ldots)$ with first entry below $m/2$, and the number of steps is at most about $2 \log_2 m$. That is already logarithmic: for 300-digit RSA numbers, about 2000 steps at most, where trial division would never finish.

## The exact worst case: Lamé's theorem
The worst inputs are consecutive Fibonacci numbers. With $F_1 = F_2 = 1$ and $F_{k+2} = F_{k+1} + F_k$:
$$F_{k+2} = 1 \cdot F_{k+1} + F_k,$$
so every quotient is 1 and Euclid steps down the Fibonacci sequence one place at a time. For example $\gcd(89, 55)$ takes 9 divisions, the most for any pair with second number at most 55.

**Lamé's theorem.** If Euclid's algorithm on $m > n \geq 1$ takes $k \geq 1$ divisions, then $n \geq F_{k+1}$ and $m \geq F_{k+2}$.

*Proof by induction on $k$.* For $k = 1$: $n \geq 1 = F_2$ and $m > n$ gives $m \geq 2 = F_3$. For the step, suppose the algorithm on $(m, n)$ takes $k + 1$ divisions. The first is $m = qn + r$; then $(n, r)$ takes $k \geq 1$ more, so $r \geq 1$ and $n > r$. By the IH, $r \geq F_{k+1}$ and $n \geq F_{k+2}$. And $q \geq 1$, so $m = qn + r \geq n + r \geq F_{k+2} + F_{k+1} = F_{k+3}$. $\blacksquare$

Since $F_{k+1} \geq \varphi^{k-1}$, where $\varphi = (1 + \sqrt5)/2 \approx 1.618$ (an easy induction), $k \leq 1 + \log_\varphi n$. So the number of divisions is at most about $4.8$ times the number of decimal digits of the smaller number. For $n < 10^6$, the bound gives $k \leq 29$, and $\gcd(F_{31}, F_{30}) = \gcd(1346269, 832040)$ attains 29.

::: viz plot x=1:1000 y=0:25 | The guaranteed maximum number of divisions, $1 + \log_\varphi n$, against the second input $n$, with the cruder bound $2\log_2 n$ as the second curve (reduce $c$ from 2 to about 1.44 and the two curves run parallel, exactly 1 apart, since $1/\log_2 \varphi \approx 1.44$). Notice how flat both curves are: going from $n = 10$ to $n = 1000$ adds under ten steps. Read off $n = 55$: about 9.3, matching the 9 steps of $\gcd(89, 55)$.
y = 1 + ln(x)/ln((1 + sqrt(5))/2)
y = c*ln(x)/ln(2)
param c = 2 [1, 2.5]
:::

# Linear combinations and the extended algorithm
## Bézout's identity
An integer $r$ is a **linear combination** of $m$ and $n$ if $r = sm + tn$ for some integers $s, t$ (which may be negative). By the linear combinations property, every linear combination of $m$ and $n$ is a multiple of $\gcd(m, n)$. The remarkable converse is that the gcd itself is a linear combination.

**Theorem (Bézout; in the Cambridge notes, the gcd as a linear combination).** For all natural numbers $m, n$ there are integers $s, t$ with $\gcd(m, n) = sm + tn$, and they can be computed efficiently.

The proof is the **Extended Euclid's Algorithm**: run Euclid, and keep track of how each remainder is a combination of the original two numbers.

## Back-substitution by hand
For $\gcd(240, 46)$:
$$\begin{aligned} 240 &= 5 \cdot 46 + 10 \\ 46 &= 4 \cdot 10 + 6 \\ 10 &= 1 \cdot 6 + 4 \\ 6 &= 1 \cdot 4 + 2 \\ 4 &= 2 \cdot 2 + 0 \end{aligned}$$
So $\gcd = 2$. Now rewrite each line as "remainder $=$ dividend $-$ quotient $\times$ divisor" and substitute upwards, keeping 240 and 46 as symbols:
$$\begin{aligned} 2 &= 6 - 1 \cdot 4 \\ &= 6 - (10 - 6) = 2 \cdot 6 - 10 \\ &= 2(46 - 4 \cdot 10) - 10 = 2 \cdot 46 - 9 \cdot 10 \\ &= 2 \cdot 46 - 9(240 - 5 \cdot 46) = 47 \cdot 46 - 9 \cdot 240. \end{aligned}$$
Check: $47 \times 46 - 9 \times 240 = 2162 - 2160 = 2$. Always do this check; it takes ten seconds and catches nearly every slip.

## The algorithm as a recursive function
Back-substitution is recursion unwinding. If $\gcd(n, r) = s'n + t'r$ with $r = m - qn$, then
$$\gcd(m, n) = s'n + t'(m - qn) = t' m + (s' - q t') n.$$
In OCaml, returning a triple $(d, s, t)$ with $d = sm + tn$:

```ocaml
# let rec egcd m n =
    if n = 0 then (m, 1, 0)
    else let (d, s, t) = egcd n (m mod n) in (d, t, s - (m / n) * t);;
val egcd : int -> int -> int * int * int = <fun>
# egcd 240 46;;
- : int * int * int = (2, -9, 47)
# egcd 1071 462;;
- : int * int * int = (21, -3, 7)
```
The base case is $\gcd(m, 0) = m = 1 \cdot m + 0 \cdot 0$. The correctness proof is strong induction on $n$, exactly as for `gcd`, with the invariant $d = sm + tn$ checked by the algebra above. (The Cambridge notes give an iterative version that carries coefficient pairs forward instead of unwinding; the two compute valid coefficients by the same identity.)

::: viz steps | The extended algorithm on $(240, 46)$, computed bottom-up the way the recursion returns. Step through and check $d = s \cdot m + t \cdot n$ on every line. Notice the update rule: the new pair is $(t', s' - q t')$, where $q$ is the quotient on that line.
**Bottom.** $(m, n) = (2, 0)$: return $(d, s, t) = (2, 1, 0)$. Check $2 = 1 \cdot 2 + 0 \cdot 0$.
--- step
**$(4, 2)$, quotient 2.** From $(s', t') = (1, 0)$: new $(s, t) = (0, 1 - 2 \cdot 0) = (0, 1)$. Check $0 \cdot 4 + 1 \cdot 2 = 2$.
--- step
**$(6, 4)$, quotient 1.** From $(0, 1)$: new $(1, 0 - 1 \cdot 1) = (1, -1)$. Check $6 - 4 = 2$.
--- step
**$(10, 6)$, quotient 1.** From $(1, -1)$: new $(-1, 1 - 1 \cdot (-1)) = (-1, 2)$. Check $-10 + 12 = 2$.
--- step
**$(46, 10)$, quotient 4.** From $(-1, 2)$: new $(2, -1 - 4 \cdot 2) = (2, -9)$. Check $92 - 90 = 2$.
--- step
**$(240, 46)$, quotient 5.** From $(2, -9)$: new $(-9, 2 - 5 \cdot (-9)) = (-9, 47)$. Check $-2160 + 2162 = 2$. Done: $\gcd(240, 46) = 2 = (-9) \cdot 240 + 47 \cdot 46$.
:::

## The gcd is the least positive linear combination
**Theorem.** If $m, n$ are not both 0, then $\gcd(m, n)$ is the **least positive** integer of the form $sm + tn$.

*Proof.* The set $L = \{sm + tn : s, t \in \mathbb{Z}\} \cap \{1, 2, \ldots\}$ is non-empty (it contains $m$ or $n$, whichever is positive), so by well-ordering it has a least element $\ell$. Every element of $L$ is a multiple of $g = \gcd(m, n)$, so $g \leq \ell$. And $g$ itself is in $L$ by Bézout, so $\ell \leq g$. $\blacksquare$

(There is also a direct proof that avoids Euclid: show $\ell$ divides $m$ by dividing, $m = q\ell + r$, and noticing $r = m - q\ell$ is a linear combination smaller than $\ell$, so must be 0. This gives a second, non-algorithmic, existence proof for gcds.)

## Coprimality and inverses
$m$ and $n$ are **coprime** if $\gcd(m, n) = 1$. By Bézout, that holds **if and only if** $sm + tn = 1$ for some integers $s, t$: one direction is Bézout, and for the other, any common divisor divides $sm + tn = 1$. This "iff" gives one-line proofs of coprimality: for example $\gcd(n, n+1) = 1$ because $(n+1) - n = 1$, and $\gcd(6n+5, 4n+3) = 1$ because $2(6n+5) - 3(4n+3) = 1$.

It also computes inverses. From `egcd 101 23` $= (1, -5, 22)$ we read $1 = -5 \cdot 101 + 22 \cdot 23$, so $22 \cdot 23 = 1 + 5 \cdot 101$, and 22 is a multiplicative inverse of 23 modulo 101. That is the step RSA key generation performs; the next lesson develops it.

Pause and predict: by Bézout, $2 = -9 \cdot 240 + 47 \cdot 46$. Find a different pair $(s, t)$ with $2 = 240s + 46t$. (Hint: what can you add to $s$ and subtract from $t$ without changing the total? The section on Diophantine equations answers this in general.)

# Euclid's Theorem and unique factorisation
## Euclid's Theorem
**Theorem (Euclid).** For natural numbers $k, m, n$: if $k \mid mn$ and $\gcd(k, m) = 1$, then $k \mid n$.

*Proof.* By Bézout, $1 = sk + tm$ for some integers $s, t$. Multiply by $n$: $n = skn + tmn$. Now $k \mid skn$ obviously, and $k \mid tmn$ because $k \mid mn$. So $k$ divides their sum, $n$. $\blacksquare$

The coprimality hypothesis matters: $6 \mid 4 \cdot 9$ but $6 \nmid 4$ and $6 \nmid 9$. With $\gcd(6, 4) = 2 \neq 1$, the theorem does not apply.

**Corollary (Euclid's lemma).** If $p$ is prime and $p \mid mn$, then $p \mid m$ or $p \mid n$.

*Proof.* The only positive divisors of $p$ are 1 and $p$, so $\gcd(p, m)$ is 1 or $p$. If it is $p$, then $p \mid m$. If it is 1, Euclid's Theorem gives $p \mid n$. $\blacksquare$

By induction on the number of factors, if $p \mid a_1 a_2 \cdots a_r$ then $p$ divides some $a_i$.

## The Fundamental Theorem of Arithmetic
**Theorem.** Every integer $n \geq 2$ can be written as a product of primes $n = p_1 p_2 \cdots p_r$ with $p_1 \leq p_2 \leq \cdots \leq p_r$, in exactly one way.

*Existence* was proved by strong induction in the previous lesson.

*Uniqueness.* Suppose some $n$ has two different sorted factorisations, and (well-ordering) let $n$ be the least such. Write $n = p_1 \cdots p_r = q_1 \cdots q_s$. Then $p_1 \mid q_1 \cdots q_s$, so by Euclid's lemma $p_1 \mid q_j$ for some $j$, and since $q_j$ is prime, $p_1 = q_j$. Cancel it from both sides: $n / p_1$ has two factorisations, which must be different (we removed the same prime from both), and $n/p_1 < n$. If $n / p_1 = 1$ then $r = s = 1$ and the factorisations were the same, a contradiction; otherwise $n/p_1 \geq 2$ contradicts minimality. $\blacksquare$

Without Euclid's lemma, uniqueness can genuinely fail. In the system $\{1, 4, 7, 10, \ldots\}$ of numbers $\equiv 1 \pmod 3$, closed under multiplication, $100 = 4 \cdot 25 = 10 \cdot 10$, and 4, 10 and 25 cannot be factorised further within the system. The proof of uniqueness uses something the integers have and this system lacks: Bézout.

## gcd and lcm from factorisations
If $m = \prod p^{a_p}$ and $n = \prod p^{b_p}$, then $\gcd(m, n) = \prod p^{\min(a_p, b_p)}$ and $\mathrm{lcm}(m, n) = \prod p^{\max(a_p, b_p)}$. Since $\min + \max = a_p + b_p$, it follows that $\gcd(m, n) \cdot \mathrm{lcm}(m, n) = mn$. For $252 = 2^2 \cdot 3^2 \cdot 7$ and $198 = 2 \cdot 3^2 \cdot 11$: $\gcd = 2 \cdot 3^2 = 18$ and $\mathrm{lcm} = 2^2 \cdot 3^2 \cdot 7 \cdot 11 = 2772$, and $18 \times 2772 = 49896 = 252 \times 198$.

This is a fine way to **think** about gcds, but a terrible way to **compute** them: factorising large numbers is believed to be hard (RSA's security rests on it), while Euclid's algorithm never factorises anything. That contrast is one of the most important facts in computer science.

# Linear Diophantine equations
## When is there a solution?
A **linear Diophantine equation** asks for integers $x, y$ with $ax + by = c$, for given integers $a, b, c$ (not both $a, b$ zero). Let $g = \gcd(a, b)$.

**Theorem.** $ax + by = c$ has an integer solution if and only if $g \mid c$.

*Proof.* If a solution exists, $g$ divides $a$ and $b$, hence divides $ax + by = c$. Conversely, if $c = gk$, Bézout gives $as + bt = g$, so $x = sk$, $y = tk$ is a solution. $\blacksquare$

So $6x + 10y = 7$ has no solution ($\gcd = 2$, and 7 is odd), while $6x + 10y = 8$ does.

## All the solutions
**Theorem.** If $(x_0, y_0)$ is one solution, the solutions are exactly
$$x = x_0 + \frac{b}{g}k, \qquad y = y_0 - \frac{a}{g}k, \qquad k \in \mathbb{Z}.$$

*Proof.* These are solutions: substituting, the extra terms $\frac{ab}{g}k - \frac{ab}{g}k$ cancel. Conversely, if $(x, y)$ is any solution, subtract: $a(x - x_0) = -b(y - y_0)$. Divide by $g$: $\frac{a}{g}(x - x_0) = -\frac{b}{g}(y - y_0)$. Now $\gcd(a/g, b/g) = 1$ (otherwise $g$ times a common factor would be a larger common divisor of $a$ and $b$), so by **Euclid's Theorem** $\frac{b}{g} \mid x - x_0$. Write $x - x_0 = \frac{b}{g}k$; substituting back gives $y - y_0 = -\frac{a}{g}k$. $\blacksquare$

Geometrically, the solutions are the integer points (lattice points) on the line $ax + by = c$, and they are evenly spaced along it, a step of $(b/g, -a/g)$ apart.

::: viz plot x=-8:8 y=-8:8 | The line $ax + by = c$, drawn as $y = (c - ax)/b$. With $a = 4$, $b = 6$, $c = 10$, find the lattice points it passes through: $(1, 1)$, $(4, -1)$, $(-2, 3)$, $(7, -3)$, a step of $(3, -2) = (b/g, -a/g)$ apart, with $g = 2$. Now change $c$ to 9 and look again: the line misses every lattice point, because $\gcd(4, 6) = 2$ does not divide 9. Try $c = 8$ to bring the lattice points back.
y = (c - a*x)/b
param a = 4 [1, 9]
param b = 6 [1, 9]
param c = 10 [-12, 12]
:::

## The method
To solve $ax + by = c$ completely:

1. Compute $g = \gcd(a, b)$ with Euclid. If $g \nmid c$, there are no solutions; say so with the reason.
2. Use the extended algorithm to write $g = as + bt$.
3. Scale: $x_0 = s \cdot \frac{c}{g}$, $y_0 = t \cdot \frac{c}{g}$.
4. Write the general solution $x = x_0 + \frac{b}{g}k$, $y = y_0 - \frac{a}{g}k$, and check one solution by substitution.
5. If the question restricts $x, y$ (for example to non-negative values), solve the two inequalities in $k$ and list the allowed $k$.

For the pause-and-predict above: $240s + 46t = 2$ has general solution $s = -9 + 23k$, $t = 47 - 120k$; for example $k = 1$ gives $(14, -73)$, and $14 \cdot 240 - 73 \cdot 46 = 3360 - 3358 = 2$.

# How the Tripos examines this
Paper 2 questions on this material come in a handful of forms.

1. **Run the (extended) algorithm by hand.** Method: the division column, then back-substitution or the bottom-up table; give $s, t$; **check** $sm + tn = \gcd$ explicitly.
2. **Prove a gcd identity**, such as $\gcd(m, n) = \gcd(m - n, n)$, $\gcd(km, kn) = k \gcd(m, n)$, or a coprimality claim. Method: either show the sets of common divisors are equal, or exhibit a linear combination equal to 1 (for coprimality), or use the universal property (every common divisor divides the gcd).
3. **Euclid's Theorem and its uses**: prime divisibility, uniqueness of factorisation, "if $a \mid c$, $b \mid c$ and $\gcd(a, b) = 1$ then $ab \mid c$". Method: Bézout, multiply through, use the linear combinations property.
4. **Diophantine equations and inverses**: method as in the previous section, often in a cryptographic setting (find $d$ with $ed \equiv 1$).
5. **Algorithms**: prove an ML or OCaml gcd function correct, or bound its steps. Method: strong induction on the second argument, quantifying over the first; for cost, the halving or Fibonacci argument.
6. **Definitions**: why the Cambridge definition of gcd needs uniqueness and existence proofs, or what $\gcd(0, 0)$ is.

Marks go for precise use of the definitions. "Since $d$ divides both, $d$ divides their combination" must be justified by unpacking the witnesses at least once in each answer.

# Worked examples
::: example d1 | gcd and lcm by Euclid
Use Euclid's algorithm to find $\gcd(1071, 462)$ and hence $\mathrm{lcm}(1071, 462)$.
--- solution
**Euclid's algorithm.**
$$\begin{aligned} 1071 &= 2 \cdot 462 + 147 \\ 462 &= 3 \cdot 147 + 21 \\ 147 &= 7 \cdot 21 + 0 \end{aligned}$$
The last non-zero remainder is 21, so $\gcd(1071, 462) = 21$.

**lcm.** Using $\gcd(m, n)\,\mathrm{lcm}(m, n) = mn$:
$$\mathrm{lcm}(1071, 462) = \frac{1071 \times 462}{21} = 51 \times 462 = 23562.$$

**Check.** $1071 = 3^2 \cdot 7 \cdot 17$ and $462 = 2 \cdot 3 \cdot 7 \cdot 11$; the minimum exponents give $3 \cdot 7 = 21$. And $23562 / 1071 = 22$ and $23562 / 462 = 51$, both integers.
:::

::: example d2 | Extended Euclid and an inverse
Find integers $s, t$ with $101s + 23t = 1$. Hence find a multiplicative inverse of 23 modulo 101.
--- solution
**Euclid.**
$$\begin{aligned} 101 &= 4 \cdot 23 + 9 \\ 23 &= 2 \cdot 9 + 5 \\ 9 &= 1 \cdot 5 + 4 \\ 5 &= 1 \cdot 4 + 1 \\ 4 &= 4 \cdot 1 + 0 \end{aligned}$$
So $\gcd(101, 23) = 1$.

**Back-substitution.**
$$\begin{aligned} 1 &= 5 - 4 \\ &= 5 - (9 - 5) = 2 \cdot 5 - 9 \\ &= 2(23 - 2 \cdot 9) - 9 = 2 \cdot 23 - 5 \cdot 9 \\ &= 2 \cdot 23 - 5(101 - 4 \cdot 23) = 22 \cdot 23 - 5 \cdot 101. \end{aligned}$$
So $s = -5$, $t = 22$. **Check:** $22 \times 23 - 5 \times 101 = 506 - 505 = 1$. (This agrees with `egcd 101 23 = (1, -5, 22)`.)

**Inverse.** $22 \cdot 23 = 1 + 5 \cdot 101$, so $22 \cdot 23$ leaves remainder 1 on division by 101: 22 is a multiplicative inverse of 23 modulo 101.
:::

::: example d2 | Coprimality by a linear combination
Prove that for every natural number $n$, $\gcd(5n + 2, 3n + 1) = 1$.
--- solution
**Idea.** Find integers $s, t$, not depending on $n$, with $s(5n+2) + t(3n+1) = 1$. To kill the $n$ terms we need $5s + 3t = 0$: take $s = 3$, $t = -5$. Then the constant is $3 \cdot 2 - 5 \cdot 1 = 1$.

**Proof.** For every $n$,
$$3(5n + 2) - 5(3n + 1) = 15n + 6 - 15n - 5 = 1.$$
Let $d$ be any common divisor of $5n + 2$ and $3n + 1$. By the linear combinations property, $d$ divides $3(5n+2) - 5(3n+1) = 1$, so $d = 1$. Hence the only common divisor in $\mathbb{N}$ is 1, and $\gcd(5n+2, 3n+1) = 1$. $\blacksquare$

**Check** at $n = 7$: $\gcd(37, 22) = 1$.
:::

::: example d3 | A complete Diophantine solution
Find all integer solutions of $1071x + 462y = 105$. Then find all solutions of $7x + 11y = 100$ with $x, y \geq 0$.
--- solution
**Part 1.** From Euclid, $\gcd(1071, 462) = 21$, and $21 \mid 105$ ($105 = 5 \cdot 21$), so solutions exist.

Back-substitution: $21 = 462 - 3 \cdot 147 = 462 - 3(1071 - 2 \cdot 462) = 7 \cdot 462 - 3 \cdot 1071$.

Multiply by 5: $105 = -15 \cdot 1071 + 35 \cdot 462$, so $(x_0, y_0) = (-15, 35)$.

With $a/g = 51$ and $b/g = 22$, the general solution is
$$x = -15 + 22k, \qquad y = 35 - 51k, \qquad k \in \mathbb{Z}.$$
**Check** ($k = 1$): $1071 \cdot 7 + 462 \cdot (-16) = 7497 - 7392 = 105$.

**Part 2.** $\gcd(7, 11) = 1$ and $1 = 2 \cdot 11 - 3 \cdot 7$, so $100 = -300 \cdot 7 + 200 \cdot 11$. General solution: $x = -300 + 11k$, $y = 200 - 7k$.

Non-negativity: $x \geq 0 \iff k \geq 300/11 \approx 27.3$, so $k \geq 28$; and $y \geq 0 \iff k \leq 200/7 \approx 28.6$, so $k \leq 28$. Only $k = 28$: $(x, y) = (8, 4)$.

**Check:** $7 \cdot 8 + 11 \cdot 4 = 56 + 44 = 100$. There is exactly one non-negative solution.
:::

::: example d3 | A gcd identity by imitating Euclid
Prove that for all positive integers $a, b$, $\gcd(2^a - 1, 2^b - 1) = 2^{\gcd(a, b)} - 1$.
--- solution
**Key step.** For $a > b$:
$$2^a - 1 = 2^{a-b}(2^b - 1) + (2^{a-b} - 1),$$
(expand the right side: $2^a - 2^{a-b} + 2^{a-b} - 1$). So $2^{a-b} - 1 = (2^a - 1) - 2^{a-b}(2^b - 1)$, and by the key lemma (with $q = 2^{a-b}$),
$$\mathrm{CD}(2^a - 1, 2^b - 1) = \mathrm{CD}(2^{a-b} - 1, 2^b - 1).$$
So $\gcd(2^a - 1, 2^b - 1) = \gcd(2^{a-b} - 1, 2^b - 1)$, which mirrors $\gcd(a, b) = \gcd(a - b, b)$.

**Induction.** We prove $P(N)$: "for all positive $a, b$ with $a + b = N$, the identity holds", by strong induction on $N \geq 2$.

If $a = b$: both sides are $2^a - 1$. This includes the base case $N = 2$.

If $a > b$ (the case $a < b$ is symmetric): by the key step, the left side equals $\gcd(2^{a-b} - 1, 2^b - 1)$. Since $(a - b) + b = a < N$ and $a - b, b \geq 1$, the strong IH gives that this is $2^{\gcd(a-b, b)} - 1 = 2^{\gcd(a, b)} - 1$, using $\gcd(a - b, b) = \gcd(a, b)$.

By strong induction the identity holds for all positive $a, b$. $\blacksquare$

**Check.** $\gcd(2^{12} - 1, 2^{18} - 1) = \gcd(4095, 262143) = 63 = 2^6 - 1$, and $\gcd(12, 18) = 6$.
:::

::: stretch | Fibonacci gcds
With $F_0 = 0$, $F_1 = 1$, $F_{k+2} = F_{k+1} + F_k$, prove that $\gcd(F_m, F_n) = F_{\gcd(m, n)}$ for all natural numbers $m, n$. You may use the identity $F_{m+n} = F_{m+1}F_n + F_m F_{n-1}$ for $n \geq 1$ (prove it by induction on $n$ if you have time). Deduce that consecutive Fibonacci numbers are coprime, and that $F_n \mid F_{kn}$.
--- solution
**Step 1: consecutive Fibonacci numbers are coprime.** $\gcd(F_{k+1}, F_k) = \gcd(F_k, F_{k+1} - F_k) = \gcd(F_k, F_{k-1})$, by the key lemma. Repeating (an induction on $k$), $\gcd(F_{k+1}, F_k) = \gcd(F_1, F_0) = \gcd(1, 0) = 1$.

**Step 2: a reduction.** For $m \geq n \geq 1$, write $m = (m - n) + n$. The identity gives $F_m = F_{m-n+1}F_n + F_{m-n}F_{n-1}$. So, by the key lemma (subtracting a multiple of $F_n$),
$$\gcd(F_m, F_n) = \gcd(F_{m-n}F_{n-1}, F_n).$$
Now $\gcd(F_{n-1}, F_n) = 1$ by Step 1, so a common divisor $d$ of $F_n$ and $F_{m-n}F_{n-1}$ is coprime to $F_{n-1}$ (any common divisor of $d$ and $F_{n-1}$ divides both $F_n$ and $F_{n-1}$, so is 1), and by Euclid's Theorem $d \mid F_{m-n}$. Conversely, a common divisor of $F_{m-n}$ and $F_n$ obviously divides $F_{m-n}F_{n-1}$. So
$$\mathrm{CD}(F_m, F_n) = \mathrm{CD}(F_{m-n}, F_n), \quad\text{hence}\quad \gcd(F_m, F_n) = \gcd(F_{m-n}, F_n).$$

**Step 3: induction.** The index pairs now move exactly as in subtractive Euclid: $(m, n) \mapsto (m - n, n)$. By strong induction on $m + n$, as in the previous example, $\gcd(F_m, F_n) = \gcd(F_{\gcd(m,n)}, F_0) = F_{\gcd(m,n)}$, the base cases being pairs with a zero index, where $\gcd(F_k, F_0) = \gcd(F_k, 0) = F_k$.

**Consequences.** $\gcd(F_{k+1}, F_k) = F_{\gcd(k+1, k)} = F_1 = 1$. And $\gcd(F_{kn}, F_n) = F_{\gcd(kn, n)} = F_n$, so $F_n \mid F_{kn}$; for example $F_5 = 5$ divides $F_{10} = 55$ and $F_{15} = 610$.

All of this was checked by computer for every $m, n < 40$.
:::

# Common mistakes
- **Confusing $d \mid n$ with $d / n$ or $n / d$.** It is a statement; $3 \mid 12$ is true, not 4.
- **Getting 0 wrong.** Every $d$ divides 0; 0 divides only 0; $\gcd(n, 0) = n$; $\gcd(0, 0) = 0$ in the Cambridge definition.
- **Forgetting $0 \leq r < n$** in the Division Theorem; without it the remainder is not unique.
- **Trusting `mod` on negatives.** OCaml, C and Java give $(-17) \bmod 5 = -2$; the mathematical remainder is 3.
- **Reading off the wrong gcd.** It is the **last non-zero** remainder, not the last remainder (0) or the last quotient.
- **Sign and order slips in back-substitution.** Keep the two original numbers as symbols, and always check $sm + tn$ at the end.
- **Applying Euclid's Theorem without coprimality.** $6 \mid 4 \cdot 9$ but $6$ divides neither.
- **Giving one solution of a Diophantine equation** when all were asked for, or forgetting to divide $a$ and $b$ by $g$ in the general solution.

# Exam technique
- Lay out Euclid as a column of divisions; it is easier to mark and to back-substitute from.
- Back-substitute line by line, collecting coefficients of the two original numbers; finish with a numerical check.
- For "prove $\gcd(\ldots) = 1$", find a linear combination equal to 1: choose coefficients that cancel the variable terms.
- For gcd identities, show equality of common-divisor sets; it avoids proving two inequalities.
- For "all solutions", state existence (the gcd divides $c$), give a particular solution, the general form with $b/g$ and $a/g$, and a check.
- In algorithm proofs, quantify over the first argument inside the induction hypothesis.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics (proofs, numbers and sets): the Division Theorem and Algorithm, the gcd, Euclid's Algorithm and Theorem, the Extended Euclid's Algorithm and multiplicative inverses, the Fundamental Theorem of Arithmetic and Euclid's infinity of primes. Examined in Paper 2.
- **Notation:** the Cambridge notes write $\mathrm{quo}(m, n)$ and $\mathrm{rem}(m, n)$, $\mathrm{CD}(m, n)$ for the set of common divisors, and define $\gcd$ by the universal property (every common divisor divides it). Many books define the gcd as the largest common divisor and leave $\gcd(0, 0)$ undefined; the two agree whenever both are defined. "Bézout's identity" is the usual name for the gcd as a linear combination; the Cambridge notes state it as a theorem without the name.
- **Compared with A level and STEP:** A level mentions hcf only for small numbers by factorisation. STEP and MAT use Euclid and Diophantine equations occasionally. The Tripos expects full proofs, the extended algorithm, and correctness proofs of the algorithm.
- **Later courses:** modular arithmetic, Fermat's little theorem, RSA and Diffie-Hellman (next lessons); polynomial gcds in Part IB; Part II Cryptography.

# Connections
- **Proof techniques: induction and strong induction**: existence in the Division Theorem, correctness of Euclid, Lamé's theorem and uniqueness of factorisation are all inductions.
- **Modular arithmetic and Fermat's little theorem** (next lesson): $\mathrm{rem}(m, n)$ is the canonical representative of $m$ modulo $n$, and inverses come from extended Euclid.
- **RSA and Diffie-Hellman**: key generation computes $d = e^{-1} \bmod \varphi(N)$ with extended Euclid.
- **Equivalence relations and partial orders**: divisibility is a partial order on $\mathbb{N}$, in which the gcd is the meet (greatest lower bound) and the lcm the join.
- **Complexity and big-O**: Euclid's algorithm is $O(\log n)$ divisions, the subtractive version $O(n)$ subtractions.

# Summary
- $d \mid n \iff \exists k.\ n = kd$. Everything divides 0; 0 divides only 0. Divisors divide linear combinations.
- Division Theorem: for $n \geq 1$, $m = qn + r$ with $0 \leq r < n$, uniquely. Existence by strong induction, uniqueness because the only multiple of $n$ in $(-n, n)$ is 0. Watch OCaml's `mod` on negatives.
- Cambridge gcd: a common divisor that every common divisor divides; unique by antisymmetry; $\gcd(0, 0) = 0$.
- Key lemma: $\mathrm{CD}(m, n) = \mathrm{CD}(m - qn, n)$, so $\gcd(m, n) = \gcd(n, \mathrm{rem}(m, n))$. Euclid's algorithm is correct by this invariant and terminates because the second argument decreases.
- Lamé: $k$ divisions need $n \geq F_{k+1}$; consecutive Fibonacci numbers are the worst case; steps are $O(\log n)$.
- Extended Euclid gives $\gcd(m, n) = sm + tn$; the gcd is the least positive linear combination; coprime iff some combination equals 1.
- Euclid's Theorem: $k \mid mn$ and $\gcd(k, m) = 1$ give $k \mid n$; for a prime, $p \mid mn \Rightarrow p \mid m \vee p \mid n$; this gives unique factorisation.
- $ax + by = c$ is solvable iff $\gcd(a, b) \mid c$; all solutions are $x_0 + \frac{b}{g}k$, $y_0 - \frac{a}{g}k$.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course page and syllabus (Numbers: Division Theorem and Algorithm, the gcd, Euclid's Algorithm and Theorem, the Extended Euclid's Algorithm and multiplicative inverses, the Fundamental Theorem of Arithmetic), and M. Fiore, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes (2025 to 26), sections on the Division Theorem (with $\mathrm{quo}$ and $\mathrm{rem}$), common divisors, the definition of gcd, Euclid's Algorithm, Euclid's Theorem, linear combinations and the Extended Euclid's Algorithm.
- R. Hammack, *Book of Proof* (3rd edition), Chapter 1 and Section 4.5 on divisibility, the division algorithm, gcd and the proposition that the gcd is the least positive linear combination, and Chapter 10 for the strong induction arguments.
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 9: Number Theory, sections on divisibility, the greatest common divisor, Euclid's algorithm, the pulveriser (extended Euclid) and the Fundamental Theorem of Arithmetic.
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel, and every number (gcds, lcms, coefficients, step counts, Diophantine solutions, the Fibonacci and $2^a - 1$ gcd identities) was checked by computation.

# Retrieval
Q: Define $d \mid n$.
A: There is an integer $k$ with $n = k \cdot d$.

Q: Does 0 divide 0? Does 0 divide 5?
A: Yes ($0 = 1 \cdot 0$); no (no $k$ has $k \cdot 0 = 5$).

Q: State the Division Theorem.
A: For $m \in \mathbb{N}$ and $n \geq 1$ there are unique $q \geq 0$ and $0 \leq r < n$ with $m = qn + r$.

Q: What is the Cambridge definition of $\gcd(m, n)$?
A: The unique natural $k$ that divides $m$ and $n$ and is divided by every common divisor of $m$ and $n$.

Q: What is $\gcd(0, 0)$ under that definition?
A: 0.

Q: State the key lemma behind Euclid's algorithm.
A: $\mathrm{CD}(m, n) = \mathrm{CD}(m - qn, n)$; in particular $\mathrm{CD}(m, n) = \mathrm{CD}(\mathrm{rem}(m, n), n)$.

Q: Which inputs make Euclid's algorithm take the most steps for their size?
A: Consecutive Fibonacci numbers (all quotients are 1).

Q: What does the extended algorithm return for $(240, 46)$?
A: $\gcd = 2 = -9 \cdot 240 + 47 \cdot 46$.

Q: State Euclid's Theorem.
A: If $k \mid mn$ and $\gcd(k, m) = 1$ then $k \mid n$.

Q: When does $ax + by = c$ have integer solutions, and what are they?
A: Iff $g = \gcd(a, b)$ divides $c$; then $x = x_0 + \frac{b}{g}k$, $y = y_0 - \frac{a}{g}k$.

Q: What is `(-17) mod 5` in OCaml, and what is the mathematical remainder?
A: $-2$; the mathematical remainder is 3.

# Questions
::: q mcq d1 id=qgcd-01 sec=1
Why is the Extended Euclid's Algorithm central to RSA?
- [ ] It factorises the RSA modulus.
- [x] It computes the multiplicative inverse that gives the private exponent, quickly even for huge numbers.
- [ ] It generates random primes.
- [ ] It encrypts the message.
--- explanation
Key generation needs $d$ with $ed \equiv 1$ modulo a known number, which extended Euclid computes in logarithmically many steps. It does not factorise anything (that would break RSA), find primes or encrypt.
:::

::: q mcq d1 id=qgcd-02 sec=2 kind=detail
Which statement is true?
- [ ] $0 \mid 5$
- [x] $5 \mid 0$
- [ ] $0 \nmid 0$
- [ ] $5 \mid 0$ is meaningless because $0/5$ is not defined.
--- explanation
$0 = 0 \cdot 5$, so $5 \mid 0$; indeed every integer divides 0, including 0 itself. $0 \mid 5$ would need $k \cdot 0 = 5$, impossible. The definition uses multiplication, so no division is involved (and $0/5 = 0$ is defined anyway).
:::

::: q mcq d2 id=qgcd-03 sec=2
If $d \mid a$ and $d \mid b$, which of the following must $d$ divide?
- [ ] $a / b$
- [ ] $a + 1$
- [x] $7a - 3b$
- [ ] $a^2 + 1$
--- explanation
$d$ divides every linear combination $sa + tb$: here $s = 7$, $t = -3$. $a/b$ need not be an integer; $a + 1$ and $a^2 + 1$ leave remainder 1 when $d > 1$.
:::

::: q mcq d2 id=qgcd-04 sec=3 kind=detail
In the Division Theorem, which condition makes the pair $(q, r)$ unique?
- [ ] $q \geq 0$
- [x] $0 \leq r < n$
- [ ] $n \geq 1$
- [ ] $m \geq n$
--- explanation
Without $r < n$, both $47 = 9 \cdot 5 + 2$ and $47 = 8 \cdot 5 + 7$ qualify. $n \geq 1$ is needed for existence. $m \geq n$ is not required ($m < n$ gives $q = 0$, $r = m$).
:::

::: q numeric d1 id=qgcd-05 sec=3 kind=detail answer=3 tol=0
What is the mathematical remainder (satisfying $0 \leq r < 5$) when $-17$ is divided by 5?
--- explanation
$-17 = (-4) \cdot 5 + 3$ with $0 \leq 3 < 5$. OCaml's `(-17) mod 5` gives $-2$ instead, because its division truncates towards zero.
:::

::: q mcq d2 id=qgcd-06 sec=3
How is existence in the Division Theorem proved in the lesson?
- [ ] By contradiction, using the irrationality of $\sqrt 2$.
- [x] By strong induction on $m$: if $m < n$ take $(0, m)$, otherwise apply the hypothesis to $m - n$ and add 1 to the quotient.
- [ ] By ordinary induction on $n$.
- [ ] It is an axiom.
--- explanation
The proof is the repeated-subtraction algorithm. It needs the hypothesis at $m - n$, not $m - 1$, so strong induction is natural; and $n$ is fixed throughout.
:::

::: q mcq d2 id=qgcd-07 sec=4 kind=detail
Why does the Cambridge definition of gcd use "every common divisor divides $k$" rather than "$k$ is the largest common divisor"?
- [ ] Because "largest" is harder to compute.
- [x] Because it defines $\gcd(0, 0)$ (as 0), makes uniqueness follow from antisymmetry, and gives the form needed in proofs.
- [ ] Because the two definitions disagree for most pairs.
- [ ] Because the largest common divisor is not always a common divisor.
--- explanation
$\mathrm{CD}(0, 0) = \mathbb{N}$ has no largest element, so the school definition fails there; the divisibility version gives 0. For pairs not both 0 the two agree.
:::

::: q mcq d2 id=qgcd-08 sec=4
Which equality is the key lemma behind Euclid's algorithm?
- [ ] $\gcd(m, n) = \gcd(m, n + 1)$
- [x] $\mathrm{CD}(m, n) = \mathrm{CD}(\mathrm{rem}(m, n), n)$
- [ ] $\mathrm{CD}(m, n) = \mathrm{CD}(m, \mathrm{rem}(m, n))$
- [ ] $\gcd(m, n) = \mathrm{rem}(m, n)$
--- explanation
Any common divisor of $m$ and $n$ divides $m - qn$, and conversely. The third option pairs the remainder with the wrong number (try $m = 12$, $n = 5$: $\mathrm{CD}(12, 2) = \{1, 2\}$ but $\mathrm{CD}(12, 5) = \{1\}$). The remainder is not the gcd in general.
:::

::: q numeric d1 id=qgcd-09 sec=5 answer=18 tol=0
Use Euclid's algorithm to find $\gcd(252, 198)$.
--- explanation
$252 = 1 \cdot 198 + 54$, $198 = 3 \cdot 54 + 36$, $54 = 1 \cdot 36 + 18$, $36 = 2 \cdot 18 + 0$. The last non-zero remainder is 18.
:::

::: q numeric d1 id=qgcd-10 sec=5 kind=detail answer=3 tol=0
How many divisions does Euclid's algorithm perform on $(1071, 462)$, counting the last one that gives remainder 0?
--- explanation
$1071 = 2 \cdot 462 + 147$, $462 = 3 \cdot 147 + 21$, $147 = 7 \cdot 21 + 0$: three divisions.
:::

::: q mcq d3 id=qgcd-11 sec=5
In the strong induction proof that `gcd m n` is correct, why does the induction hypothesis $P(n)$ quantify over all $m$?
- [ ] Because $m$ is the argument that decreases.
- [x] Because the recursive call `gcd n r` has a different first argument, so the hypothesis must apply to any first argument.
- [ ] Because OCaml requires it.
- [ ] It does not need to.
--- explanation
The induction is on the second argument, which decreases from $n$ to $r$; the first argument changes from $m$ to $n$. Exactly as with accumulators, the hypothesis must cover every value of the changing argument.
:::

::: q written d2 id=qgcd-12 sec=5 marks=4
The subtractive algorithm is `let rec sgcd m n = if m = 0 then n else if n = 0 then m else if m >= n then sgcd (m - n) n else sgcd m (n - m)`. Explain why it terminates on all natural numbers $m, n$ and why its result is $\gcd(m, n)$.
--- markscheme
- M1 Identifies a variant: $m + n$ strictly decreases in each recursive call when both are positive.
- A1 Concludes termination since there is no infinite strictly decreasing sequence of naturals.
- M1 Identifies the invariant: $\mathrm{CD}(m, n) = \mathrm{CD}(m - n, n)$ (and symmetrically), by the key lemma with $q = 1$.
- A1 Base cases: $\gcd(0, n) = n$ and $\gcd(m, 0) = m$; so the returned value is the gcd (by strong induction on $m + n$).
--- model
Termination: if $m, n \geq 1$, the call replaces $m + n$ by $(m - n) + n = m$ or $m + (n - m) = n$, which is strictly less than $m + n$ because the other number is at least 1. A strictly decreasing sequence of natural numbers is finite, so after finitely many calls one argument is 0 and the function returns.

Correctness: by the key lemma with $q = 1$, $\mathrm{CD}(m, n) = \mathrm{CD}(m - n, n)$ when $m \geq n$, and symmetrically, so each call preserves the set of common divisors and hence the gcd. When $m = 0$, $\mathrm{CD}(0, n)$ is the set of divisors of $n$, so $\gcd(0, n) = n$, which is returned; similarly for $n = 0$. By strong induction on $m + n$, `sgcd m n` $= \gcd(m, n)$.
--- explanation
Variant plus invariant is the general recipe for proving a recursive or looping algorithm correct.
:::

::: q mcq d2 id=qgcd-13 sec=6 kind=detail
Which pair needs the most division steps in Euclid's algorithm among all pairs $m > n$ with $n \leq 55$?
- [ ] $(100, 55)$
- [x] $(89, 55)$
- [ ] $(110, 55)$
- [ ] $(56, 55)$
--- explanation
Consecutive Fibonacci numbers are the worst case: $(89, 55)$ takes 9 divisions. $(110, 55)$ takes 1; $(56, 55)$ takes 2 ($56 = 55 + 1$, $55 = 55 \cdot 1$); $(100, 55)$ takes 4 ($100 = 55 + 45$, $55 = 45 + 10$, $45 = 4 \cdot 10 + 5$, $10 = 2 \cdot 5$).
:::

::: q numeric d3 id=qgcd-14 sec=6 kind=detail answer=29 tol=0
By Lamé's theorem, what is the largest number of divisions Euclid's algorithm can take on a pair $m > n \geq 1$ with $n < 10^6$? (Use $F_{30} = 832040$ and $F_{31} = 1346269$, with $F_1 = F_2 = 1$.)
--- explanation
$k$ divisions need $n \geq F_{k+1}$. $F_{31} > 10^6$, so $k + 1 \leq 30$ and $k \leq 29$. The pair $(F_{31}, F_{30}) = (1346269, 832040)$ attains 29.
:::

::: q mcq d2 id=qgcd-15 sec=7
The extended algorithm gives $\gcd(240, 46) = 2 = -9 \cdot 240 + 47 \cdot 46$. Which is another valid pair $(s, t)$ with $240s + 46t = 2$?
- [ ] $(-9 + 120, 47 - 23) = (111, 24)$
- [x] $(-9 + 23, 47 - 120) = (14, -73)$
- [ ] $(-8, 46)$
- [ ] $(9, -47)$
--- explanation
Solutions differ by multiples of $(b/g, -a/g) = (23, -120)$: $14 \cdot 240 - 73 \cdot 46 = 3360 - 3358 = 2$. The pair $(111, 24)$ swaps the roles of the two steps and gives $27744$; $(-8, 46)$ changes $s$ and $t$ by 1 each, giving $196$; and $(9, -47)$ negates both, giving $-2$.
:::

::: q mcq d2 id=qgcd-16 sec=7 kind=detail
If $m, n$ are not both 0, which description of $\gcd(m, n)$ is correct?
- [ ] The largest linear combination $sm + tn$.
- [x] The least positive linear combination $sm + tn$.
- [ ] The least linear combination $sm + tn$.
- [ ] The only linear combination that divides both.
--- explanation
Linear combinations are unbounded above and below, so "largest" and "least" make no sense. The positive ones are all multiples of the gcd, and the gcd itself is one, so it is the least positive. Other combinations can divide both too (for example $-\gcd$).
:::

::: q mcq d2 id=qgcd-17 sec=7
Which identity proves $\gcd(6n + 5, 4n + 3) = 1$ for every natural number $n$?
- [ ] $(6n + 5) - (4n + 3) = 2n + 2$
- [x] $2(6n + 5) - 3(4n + 3) = 1$
- [ ] $3(6n + 5) - 2(4n + 3) = 10n + 9$
- [ ] $(6n + 5)(4n + 3) = 24n^2 + 38n + 15$
--- explanation
A linear combination equal to 1 shows every common divisor divides 1. The others do not reach 1: $2n + 2$ and $10n + 9$ still depend on $n$, and a product says nothing about common divisors.
:::

::: q numeric d2 id=qgcd-18 sec=7 kind=detail answer=22 tol=0
Find the multiplicative inverse of 23 modulo 101: the number $x$ with $0 < x < 101$ such that $23x$ leaves remainder 1 on division by 101.
--- explanation
Extended Euclid gives $1 = 22 \cdot 23 - 5 \cdot 101$, so $23 \cdot 22 = 506 = 5 \cdot 101 + 1$.
:::

::: q mcq d2 id=qgcd-19 sec=8
Which example shows that Euclid's Theorem needs the hypothesis $\gcd(k, m) = 1$?
- [ ] $3 \mid 6 \cdot 5$ and $3 \mid 6$.
- [x] $6 \mid 4 \cdot 9$, but $6 \nmid 9$.
- [ ] $5 \mid 10 \cdot 3$ and $5 \mid 10$.
- [ ] $7 \mid 7 \cdot 2$.
--- explanation
With $k = 6$, $m = 4$, $n = 9$: $6 \mid 36$ and $\gcd(6, 4) = 2 \neq 1$, and the conclusion $6 \mid 9$ fails (6 divides neither factor). The other options are all cases where $k$ does divide one of the factors, so none of them shows anything going wrong.
:::

::: q written d2 id=qgcd-20 sec=8 marks=4
Let $a, b, c$ be positive integers with $a \mid c$, $b \mid c$ and $\gcd(a, b) = 1$. Prove that $ab \mid c$.
--- markscheme
- M1 Unpacks $a \mid c$ as $c = ak$ for an integer $k$.
- M1 Uses $b \mid ak$ with $\gcd(b, a) = 1$ and applies Euclid's Theorem to get $b \mid k$.
- A1 Writes $k = bl$, so $c = abl$.
- A1 Concludes $ab \mid c$. (Alternatively: Bézout $1 = sa + tb$, so $c = sac + tbc$, and $ab$ divides both terms.)
--- model
Since $a \mid c$, write $c = ak$ with $k \in \mathbb{Z}$. Since $b \mid c = ak$ and $\gcd(b, a) = 1$, Euclid's Theorem gives $b \mid k$, so $k = bl$ for some integer $l$. Then $c = abl$, so $ab \mid c$. $\blacksquare$
--- explanation
The coprimality is essential: $4 \mid 12$ and $6 \mid 12$ but $24 \nmid 12$.
:::

::: q numeric d2 id=qgcd-21 sec=8 kind=detail answer=2772 tol=0
Given $252 = 2^2 \cdot 3^2 \cdot 7$ and $198 = 2 \cdot 3^2 \cdot 11$, find $\mathrm{lcm}(252, 198)$.
--- explanation
Take maximum exponents: $2^2 \cdot 3^2 \cdot 7 \cdot 11 = 2772$. Check: $\gcd \cdot \mathrm{lcm} = 18 \cdot 2772 = 49896 = 252 \cdot 198$.
:::

::: q mcq d1 id=qgcd-22 sec=9
Which equation has no integer solutions?
- [ ] $6x + 10y = 8$
- [x] $6x + 10y = 7$
- [ ] $7x + 11y = 100$
- [ ] $1071x + 462y = 105$
--- explanation
$\gcd(6, 10) = 2$ and $2 \nmid 7$. In the others the gcd divides the right side: $2 \mid 8$, $1 \mid 100$, $21 \mid 105$.
:::

::: q numeric d2 id=qgcd-23 sec=9 kind=detail answer=1 tol=0
How many solutions of $7x + 11y = 100$ have both $x \geq 0$ and $y \geq 0$?
--- explanation
The general solution is $x = -300 + 11k$, $y = 200 - 7k$. Non-negativity needs $k \geq 28$ and $k \leq 28$, so only $(8, 4)$.
:::

::: q written d3 id=qgcd-24 sec=9 marks=5
Find all integer solutions of $35x + 21y = 14$.
--- markscheme
- B1 $\gcd(35, 21) = 7$ by Euclid ($35 = 21 + 14$, $21 = 14 + 7$, $14 = 2 \cdot 7$), and $7 \mid 14$ so solutions exist.
- M1 Extended Euclid: $7 = 21 - 14 = 21 - (35 - 21) = 2 \cdot 21 - 35$.
- A1 Particular solution after scaling by 2: $(x_0, y_0) = (-2, 4)$.
- M1 General form uses $b/g = 3$ and $a/g = 5$.
- A1 $x = -2 + 3k$, $y = 4 - 5k$, $k \in \mathbb{Z}$, with a check.
--- model
$35 = 1 \cdot 21 + 14$, $21 = 1 \cdot 14 + 7$, $14 = 2 \cdot 7 + 0$, so $\gcd(35, 21) = 7$, which divides 14.

$7 = 21 - 14 = 21 - (35 - 21) = 2 \cdot 21 - 1 \cdot 35$. Multiply by 2: $14 = -2 \cdot 35 + 4 \cdot 21$, so $(x_0, y_0) = (-2, 4)$.

All solutions: $x = -2 + 3k$, $y = 4 - 5k$ for $k \in \mathbb{Z}$. Check: $35(-2) + 21(4) = -70 + 84 = 14$, and the $k$ terms give $105k - 105k = 0$.
--- explanation
Dividing the coefficients by the gcd in the general solution is essential: steps of $(21, -35)$ instead of $(3, -5)$ would find only every seventh solution.
:::

::: q mcq d2 id=qgcd-25 sec=10
A Tripos question asks you to "show that $\gcd(n^2 + 1, n + 1)$ divides 2 for every natural $n$". What is the most efficient method?
- [ ] Factorise $n^2 + 1$ for each $n$.
- [x] Find a linear combination: $(n^2 + 1) - (n - 1)(n + 1) = 2$, so any common divisor divides 2.
- [ ] Run Euclid's algorithm on $n = 0, 1, 2, \ldots$ until a pattern appears.
- [ ] Use the Fundamental Theorem of Arithmetic.
--- explanation
$(n^2 + 1) - (n - 1)(n + 1) = n^2 + 1 - n^2 + 1 = 2$, and the coefficients may depend on $n$ as long as they are integers. Checking cases proves nothing, and factorising is neither possible in general nor needed.
:::
