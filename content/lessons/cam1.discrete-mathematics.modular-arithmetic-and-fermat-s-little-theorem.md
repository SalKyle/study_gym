---
id: cam1.discrete-mathematics.modular-arithmetic-and-fermat-s-little-theorem
title: Modular arithmetic and Fermat's Little Theorem
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- State the definition of congruence modulo $m$ and prove that it is an equivalence relation that respects addition and multiplication.
- Work fluently in $\mathbb{Z}_m$ with the operations $+_m$ and $\cdot_m$, and explain what can and cannot be done there (in particular, why division and cancellation need care).
- Prove that $k$ has a multiplicative inverse modulo $m$ exactly when $\gcd(k, m) = 1$, and deduce that $\mathbb{Z}_p$ is a field when $p$ is prime.
- Compute $a^k \bmod m$ quickly by repeated squaring, by hand and in OCaml, and prove the method correct and logarithmic in $k$.
- State Fermat's Little Theorem in both forms and prove it in two different ways: through the binomial theorem (the route taken in the Cambridge notes) and by permuting residues.
- Use the theorem to reduce huge exponents, to find inverses, and to test numbers for primality, knowing exactly where the test fails (pseudoprimes and Carmichael numbers).

# Prerequisites
- Divisibility, the Division Theorem, gcds and the Extended Euclid's Algorithm (the previous lesson in this unit). In particular: if $\gcd(k, m) = 1$ then there are integers $s, t$ with $sk + tm = 1$.
- Euclid's Theorem: if a prime $p$ divides $ab$ then $p \mid a$ or $p \mid b$.
- Proof by induction, and the binomial theorem $(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^k y^{n-k}$.
- Reading and running simple recursive OCaml functions.

# Why modular arithmetic matters
You already do modular arithmetic every day. If it is 9 o'clock now, then in 5 hours it will be 2 o'clock, not 14 o'clock, because a clock forgets multiples of 12. If today is a Tuesday, then 100 days from now is a Thursday, because $100 = 14 \times 7 + 2$ and only the remainder 2 matters. Modular arithmetic is the arithmetic of remainders, and its central discovery is that remainders can be added and multiplied **without ever knowing the original numbers**.

That single fact is why the topic sits at the heart of computer science.

- **Machine arithmetic is modular.** A 64-bit unsigned register computes modulo $2^{64}$; OCaml's 63-bit `int` wraps round modulo $2^{63}$. Every overflow bug is modular arithmetic you did not intend.
- **Hashing and checksums.** Hash tables place a key in bucket $h(\text{key}) \bmod m$. ISBNs, bank card numbers (the Luhn check) and network checksums detect errors by a calculation modulo 11, 10 or $2^{16}$.
- **Pseudo-random numbers.** Linear congruential generators compute $x_{n+1} = (a x_n + c) \bmod m$.
- **Cryptography.** RSA, Diffie-Hellman and digital signatures, which secure almost every web page you visit, are built from exponentiation modulo large numbers. Fermat's Little Theorem is the reason they decrypt correctly. The next lesson in this unit builds them on top of this one.

In the Cambridge Part IA Discrete Mathematics course, congruences and Fermat's Little Theorem appear in the *Proofs* part of the syllabus, and modular arithmetic and inverses in the *Numbers* part, leading to the Diffie-Hellman method. In the lecture notes, Fermat's Little Theorem is the first substantial theorem whose proof assembles several earlier results, so it is also a model of how a mathematical argument is built from lemmas. Exam questions in Paper 2 ask you both to calculate and to prove, so this lesson does both carefully.

Pause and predict: without a calculator, what is the remainder when $3^{100}$ is divided by 7? Write a guess down; by the end of the section on Fermat you will be able to do it in your head (the answer is in the section on using the theorem).

# Congruence modulo m
Fix a positive integer $m$, called the **modulus**.

**Definition.** For integers $a$ and $b$, we say $a$ is **congruent to $b$ modulo $m$**, and write
$$a \equiv b \pmod m,$$
when $m \mid (a - b)$, that is, when there is an integer $k$ with $a - b = km$.

So $38 \equiv 3 \pmod 7$ because $38 - 3 = 35 = 5 \times 7$; $18 \equiv 2 \pmod 4$ because $16 = 4 \times 4$; and $-17 \equiv 3 \pmod 5$ because $-17 - 3 = -20 = (-4) \times 5$. On the other hand $10 \not\equiv 3 \pmod 4$, since 4 does not divide 7.

There is an equivalent description in terms of remainders. By the Division Theorem, every integer $a$ can be written uniquely as $a = qm + r$ with $0 \leq r < m$. Write $\mathrm{rem}(a, m)$ for this $r$ (the Cambridge notes also write it $[a]_m$).

**Proposition.** $a \equiv b \pmod m$ if and only if $\mathrm{rem}(a, m) = \mathrm{rem}(b, m)$.

*Proof.* Write $a = q_1 m + r_1$ and $b = q_2 m + r_2$ with $0 \leq r_1, r_2 < m$. Then $a - b = (q_1 - q_2) m + (r_1 - r_2)$.

($\Leftarrow$) If $r_1 = r_2$ then $a - b = (q_1 - q_2) m$, so $m \mid a - b$.

($\Rightarrow$) If $m \mid a - b$ then $m$ divides $(a - b) - (q_1 - q_2) m = r_1 - r_2$. But $-m < r_1 - r_2 < m$, and the only multiple of $m$ strictly between $-m$ and $m$ is 0. So $r_1 = r_2$. $\blacksquare$

Both descriptions are useful. The divisibility definition is the one to use in **proofs**, because it gives you a witness $k$ to compute with. The remainder description is the one to use for **intuition and calculation**: congruent numbers are the ones that land on the same point of an $m$-hour clock.

A special case you already know: $n$ is even if and only if $n \equiv 0 \pmod 2$, and odd if and only if $n \equiv 1 \pmod 2$.

::: viz plot x=-12:24 y=-1:12 | The remainder function $y = x - m\lfloor x/m \rfloor$, which for whole numbers $x$ is $\mathrm{rem}(x, m)$. Its graph is a saw: every whole number lands somewhere on the bottom $m$ values, and two numbers are congruent exactly when they land at the same height. Start with $m = 7$ and check that $x = -4$, $3$, $10$ and $17$ all sit at height 3. Then drag $m$ to 12 to get the clock, and notice that negative inputs still give remainders between 0 and $m - 1$, which is not what OCaml's `mod` does.
y = x - floor(m)*floor(x/floor(m))
param m = 7 [2, 12]
:::

## Negative numbers and OCaml
The mathematical remainder is always in $\{0, 1, \dots, m - 1\}$, even for negative $a$: $-17 = (-4) \times 5 + 3$, so $\mathrm{rem}(-17, 5) = 3$. Programming languages disagree about this. OCaml (like C and Java) truncates division towards zero, so its `mod` can return a negative answer:

```ocaml
# (-17) mod 5;;
- : int = -2
# let md a m = ((a mod m) + m) mod m;;
val md : int -> int -> int = <fun>
# md (-17) 5;;
- : int = 3
# md 38 7 = md (-4) 7;;
- : bool = true
```

The answer $-2$ is still congruent to 3 modulo 5 (they differ by 5), so OCaml is not wrong about congruence; it just picks a different representative. The helper `md` always returns the representative in $\{0, \dots, m - 1\}$ when $m > 0$. Python's `%` already behaves like `md`. Remember this whenever you write modular code: a negative intermediate result is the most common bug.

## Congruence is an equivalence relation
**Proposition.** For every modulus $m$, congruence modulo $m$ is
1. **reflexive**: $a \equiv a$;
2. **symmetric**: if $a \equiv b$ then $b \equiv a$;
3. **transitive**: if $a \equiv b$ and $b \equiv c$ then $a \equiv c$.

*Proof.* (1) $a - a = 0 = 0 \cdot m$. (2) If $a - b = km$ then $b - a = (-k) m$. (3) If $a - b = km$ and $b - c = lm$, then adding, $a - c = (k + l) m$. $\blacksquare$

The equivalence classes are called **residue classes** or **congruence classes**. Modulo 5 there are exactly five of them:
$$\{\dots, -10, -5, 0, 5, 10, \dots\},\ \{\dots, -9, -4, 1, 6, 11, \dots\},\ \dots,\ \{\dots, -6, -1, 4, 9, 14, \dots\}.$$
By the remainder proposition, every class contains exactly one of $0, 1, \dots, m - 1$, and that number is the natural name for the class. Transitivity is what makes chains of congruences legal: you can write $a \equiv b \equiv c \equiv \dots \pmod m$ and conclude that the first is congruent to the last, exactly as with equalities.

# Arithmetic with congruences
Here is the key fact, the one that makes the whole subject work.

**Theorem (congruence respects addition and multiplication).** If $a \equiv a' \pmod m$ and $b \equiv b' \pmod m$, then
$$a + b \equiv a' + b' \pmod m \quad\text{and}\quad a b \equiv a' b' \pmod m.$$

*Proof.* Write $a = a' + km$ and $b = b' + lm$. Then
$$a + b = (a' + b') + (k + l) m,$$
so $m \mid (a + b) - (a' + b')$. For the product,
$$ab = (a' + km)(b' + lm) = a'b' + (a' l + k b' + k l m) m,$$
so $m \mid ab - a'b'$. $\blacksquare$

Subtraction follows in the same way ($a - b \equiv a' - b'$), or from addition together with $-b \equiv -b'$.

**Corollary (powers).** If $a \equiv a' \pmod m$ then $a^n \equiv a'^n \pmod m$ for every natural number $n$.

*Proof.* By induction on $n$. For $n = 0$ both sides are 1. If $a^n \equiv a'^n$, then multiplying by $a \equiv a'$ (the theorem) gives $a^{n+1} \equiv a'^{n+1}$. $\blacksquare$

More generally, if $P$ is any polynomial with integer coefficients and $a \equiv a'$, then $P(a) \equiv P(a')$, since $P(a)$ is built from $a$ by additions and multiplications.

## What this buys you
The theorem says you may **replace any number by anything congruent to it, at any point in a calculation built from $+$, $-$ and $\times$**, and the final answer does not change modulo $m$. In practice that means: reduce early, reduce often, and choose convenient representatives, including negative ones.

*Example: last digits.* The last digit of $n$ is $\mathrm{rem}(n, 10)$. Since $7^2 = 49 \equiv -1 \pmod{10}$, we get $7^4 \equiv (-1)^2 = 1$, and $2026 = 4 \times 506 + 2$, so
$$7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 1^{506} \cdot 49 \equiv 9 \pmod{10}.$$
The last digit of $7^{2026}$ is 9, found without computing a number with over 1,700 digits.

*Example: casting out nines.* Since $10 \equiv 1 \pmod 9$, every power $10^k \equiv 1$, so a number is congruent modulo 9 to the sum of its digits. For instance $12345678 \equiv 1 + 2 + \dots + 8 = 36 \equiv 0 \pmod 9$, so 9 divides 12345678. Modulo 11, $10 \equiv -1$, so $10^k \equiv (-1)^k$ and a number is congruent to the **alternating** sum of its digits, starting from the units digit. For $9182736$: $6 - 3 + 7 - 2 + 8 - 1 + 9 = 24 \equiv 2 \pmod{11}$. These are the divisibility tests from school, now with proofs.

Pause and predict: is it also true that if $a \equiv a' \pmod m$ then $2^a \equiv 2^{a'} \pmod m$? Test it with $m = 3$, $a = 1$, $a' = 4$ before reading on.

## What you may not do
Two operations do **not** respect congruence, and both are classic exam traps.

**Exponents cannot be reduced modulo $m$.** With $m = 3$: $1 \equiv 4 \pmod 3$, but $2^1 = 2$ while $2^4 = 16 \equiv 1$. The theorem lets you replace the **base** of a power, never the **exponent**. (Fermat's Little Theorem will tell us the right modulus for exponents when $m$ is prime: it is $p - 1$, not $p$.)

**You cannot divide in general.** $2 \cdot 2 \equiv 2 \cdot 5 \pmod 6$ (both are $\equiv 4$), but $2 \not\equiv 5 \pmod 6$. Cancelling the common factor 2 is invalid because 2 shares a factor with 6. The section on inverses below says exactly when cancellation is allowed.

# The integers modulo m
Because congruence respects $+$ and $\times$, we can build a new number system whose elements are the remainders themselves.

**Definition.** For a positive integer $m$, let $\mathbb{Z}_m = \{0, 1, \dots, m - 1\}$, with operations
$$k +_m l = \mathrm{rem}(k + l, m), \qquad k \cdot_m l = \mathrm{rem}(k \cdot l, m).$$

This is the notation of the Cambridge notes; many books write $\mathbb{Z}/m\mathbb{Z}$ or $\mathbb{Z}/m$, and usually drop the subscripts on the operations once the modulus is clear. The map $[\,\cdot\,]_m : \mathbb{Z} \to \mathbb{Z}_m$ sending $a$ to $\mathrm{rem}(a, m)$ satisfies $[a + b]_m = [a]_m +_m [b]_m$ and $[ab]_m = [a]_m \cdot_m [b]_m$; that is just the theorem of the previous section restated.

::: viz svg | The clock picture of $\mathbb{Z}_{12}$. Start at 9 and take 5 steps clockwise (the highlighted arc): you pass 10, 11, 0 and 1 and stop at 2, so $9 +_{12} 5 = 2$. Notice that 12 itself does not appear: it is the same point as 0, and every integer sits on exactly one of the twelve marks.
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15" fill="currentColor">
<circle cx="150" cy="150" r="110" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
<path d="M 40 150 A 110 110 0 0 1 245.3 95" fill="none" stroke="currentColor" stroke-width="5" opacity="0.85"/>
<circle cx="150" cy="40" r="4"/><circle cx="205" cy="54.7" r="4"/><circle cx="245.3" cy="95" r="6"/><circle cx="260" cy="150" r="4"/><circle cx="245.3" cy="205" r="4"/><circle cx="205" cy="245.3" r="4"/><circle cx="150" cy="260" r="4"/><circle cx="95" cy="245.3" r="4"/><circle cx="54.7" cy="205" r="4"/><circle cx="40" cy="150" r="6"/><circle cx="54.7" cy="95" r="4"/><circle cx="95" cy="54.7" r="4"/>
<text x="150" y="23" text-anchor="middle">0</text><text x="216" y="40" text-anchor="middle">1</text><text x="266" y="89" text-anchor="middle">2</text><text x="284" y="155" text-anchor="middle">3</text><text x="266" y="221" text-anchor="middle">4</text><text x="216" y="270" text-anchor="middle">5</text><text x="150" y="292" text-anchor="middle">6</text><text x="84" y="270" text-anchor="middle">7</text><text x="34" y="221" text-anchor="middle">8</text><text x="16" y="155" text-anchor="middle">9</text><text x="34" y="89" text-anchor="middle">10</text><text x="84" y="40" text-anchor="middle">11</text>
<text x="150" y="146" text-anchor="middle">9 + 5 = 14</text><text x="150" y="168" text-anchor="middle">rem(14, 12) = 2</text>
</svg>
:::

## Laws of arithmetic in Z_m
Every law of integer arithmetic that involves only $+$, $-$ and $\times$ carries over to $\mathbb{Z}_m$: addition and multiplication are associative and commutative, 0 and 1 are identities, multiplication distributes over addition, and every $k$ has an additive inverse $m - k$ (or 0 when $k = 0$). The proof is the same each time: compute both sides in $\mathbb{Z}$, where the law holds, and take remainders, which respects both operations. In the language of algebra, $\mathbb{Z}_m$ is a **commutative ring** for $m > 1$.

What fails is the law "if $ab = 0$ then $a = 0$ or $b = 0$". Here is the multiplication table of $\mathbb{Z}_6$, produced in OCaml:

```ocaml
# let table m = List.init m (fun i -> List.init m (fun j -> i * j mod m));;
val table : int -> int list list = <fun>
# table 6;;
- : int list list =
[[0; 0; 0; 0; 0; 0]; [0; 1; 2; 3; 4; 5]; [0; 2; 4; 0; 2; 4];
 [0; 3; 0; 3; 0; 3]; [0; 4; 2; 0; 4; 2]; [0; 5; 4; 3; 2; 1]]
```

Row 2 reads $0, 2, 4, 0, 2, 4$: so $2 \cdot_6 3 = 0$, although neither factor is 0. Nonzero elements whose product is zero are called **zero divisors**. In $\mathbb{Z}_6$ the pairs are $2 \cdot 3$ and $3 \cdot 4$. Notice also that row 2 never reaches 1, 3 or 5, so the equation $2x = 1$ has no solution in $\mathbb{Z}_6$: 2 has no reciprocal. Rows 1 and 5, by contrast, contain every element exactly once.

Now compare $\mathbb{Z}_7$. Its rows for $1, \dots, 6$ are all permutations of $0, 1, \dots, 6$; for instance row 3 is $0, 3, 6, 2, 5, 1, 4$. There are no zero divisors and every nonzero element has a reciprocal. The difference between 6 and 7 is that 7 is prime, and the next section explains why that is exactly the right condition.

Pause and predict: in $\mathbb{Z}_{12}$, which of $1, \dots, 11$ have reciprocals? Look for a pattern before reading on.

# Inverses and cancellation
**Definition.** An element $k \in \mathbb{Z}_m$ has a **multiplicative inverse** (or **reciprocal**) if there is $l \in \mathbb{Z}_m$ with $k \cdot_m l = 1$. Equivalently, in integers: there is $l$ with $kl \equiv 1 \pmod m$. An element with an inverse is called a **unit**.

**Theorem.** Let $m > 1$. Then $k$ has a multiplicative inverse modulo $m$ if and only if $\gcd(k, m) = 1$.

*Proof.* ($\Leftarrow$) Suppose $\gcd(k, m) = 1$. By the Extended Euclid's Algorithm there are integers $s, t$ with
$$s k + t m = 1.$$
Then $sk - 1 = -tm$ is a multiple of $m$, so $sk \equiv 1 \pmod m$. Hence $l = \mathrm{rem}(s, m)$ is an inverse of $k$ in $\mathbb{Z}_m$.

($\Rightarrow$) Suppose $kl \equiv 1 \pmod m$, so $kl - 1 = jm$ for some integer $j$, that is, $kl - jm = 1$. Let $d = \gcd(k, m)$. Then $d \mid k$ and $d \mid m$, so $d$ divides $kl - jm = 1$. Hence $d = 1$. $\blacksquare$

The two directions say something different and both are worth remembering. The forward direction says an inverse exists **exactly when 1 is an integer linear combination of $k$ and $m$**, which is how the Cambridge notes phrase it (Proposition 64 there). The backward direction is an **algorithm**: extended Euclid computes the inverse in a number of steps proportional to the number of digits.

**Inverses are unique.** If $kl \equiv 1$ and $kl' \equiv 1$, then $l \equiv l(kl') = (lk)l' \equiv l'$. So we can write $k^{-1}$ for *the* inverse in $\mathbb{Z}_m$.

The answer to the prediction: the units of $\mathbb{Z}_{12}$ are exactly the numbers coprime to 12, namely $1, 5, 7, 11$, and each is its own inverse ($5 \times 5 = 25 = 2 \times 12 + 1$, $7 \times 7 = 49 = 4 \times 12 + 1$, $11 \times 11 = 121 = 10 \times 12 + 1$).

```ocaml
# let units m =
    let rec gcd a b = if b = 0 then a else gcd b (a mod b) in
    List.filter (fun k -> gcd k m = 1) (List.init m (fun i -> i));;
val units : int -> int list = <fun>
# units 12;;
- : int list = [1; 5; 7; 11]
```

## Z_p is a field
**Corollary.** If $p$ is prime, every nonzero element of $\mathbb{Z}_p$ has an inverse, and $\mathbb{Z}_p$ has no zero divisors.

*Proof.* If $0 < k < p$ then the only positive divisors of $p$ are 1 and $p$, and $p \nmid k$, so $\gcd(k, p) = 1$ and the theorem gives an inverse. For zero divisors: if $ab \equiv 0 \pmod p$ then $p \mid ab$, so by Euclid's Theorem $p \mid a$ or $p \mid b$, that is $a \equiv 0$ or $b \equiv 0$. $\blacksquare$

A commutative ring in which every nonzero element has an inverse is called a **field**. So for prime $p$ you can add, subtract, multiply **and divide** (by anything nonzero) in $\mathbb{Z}_p$, just as in the rationals. Linear algebra, polynomial interpolation and error-correcting codes all work over $\mathbb{Z}_p$ for this reason. Conversely, if $m$ is composite, say $m = ab$ with $1 < a, b < m$, then $a \cdot_m b = 0$, so $\mathbb{Z}_m$ has zero divisors and is not a field. Hence $\mathbb{Z}_m$ is a field **if and only if** $m$ is prime.

## When can you cancel?
**Cancellation law.** If $\gcd(c, m) = 1$ and $ca \equiv cb \pmod m$, then $a \equiv b \pmod m$.

*Proof.* Multiply both sides by $c^{-1}$, which exists by the theorem: $a \equiv c^{-1} c a \equiv c^{-1} c b \equiv b$. $\blacksquare$

Without coprimality, cancellation fails, as $2 \cdot 2 \equiv 2 \cdot 5 \pmod 6$ showed. The general rule (worth knowing, though less often needed) is: if $ca \equiv cb \pmod m$ and $d = \gcd(c, m)$, then $a \equiv b \pmod{m/d}$. For $2x \equiv 4 \pmod 6$ this gives $x \equiv 2 \pmod 3$, so in $\mathbb{Z}_6$ the solutions are $x = 2$ and $x = 5$: two solutions, not one.

## Solving linear congruences
To solve $ax \equiv b \pmod m$ with $\gcd(a, m) = 1$: find $a^{-1}$ by extended Euclid, then $x \equiv a^{-1} b$. The solution is unique modulo $m$. For example, to solve $17x \equiv 5 \pmod{43}$: extended Euclid gives $17^{-1} \equiv 38 \pmod{43}$ (check: $17 \times 38 = 646 = 15 \times 43 + 1$), so $x \equiv 38 \times 5 = 190 \equiv 18 \pmod{43}$, and indeed $17 \times 18 = 306 = 7 \times 43 + 5$. Worked example 2 sets this out in full.

# Fast exponentiation
Cryptography needs numbers like $a^k \bmod m$ where $k$ and $m$ have hundreds of digits. Two observations make this possible.

1. **Reduce as you go.** By the powers corollary, we may take the remainder after every multiplication, so no intermediate number exceeds $m^2$.
2. **Square, do not multiply $k$ times.** Multiplying by $a$ one step at a time takes $k - 1$ multiplications, hopeless for a 600-digit $k$. But $a^{2j} = (a^j)^2$ and $a^{2j + 1} = (a^j)^2 \cdot a$, so halving the exponent each time needs only about $2 \log_2 k$ multiplications.

In OCaml, using the helper `md` from earlier:

```ocaml
# let rec power_mod a k m =
    if k = 0 then 1 mod m
    else
      let h = power_mod a (k / 2) m in
      let h2 = h * h mod m in
      if k mod 2 = 0 then h2 else h2 * md a m mod m;;
val power_mod : int -> int -> int -> int = <fun>
# power_mod 3 100 7;;
- : int = 4
# power_mod 3 117 19;;
- : int = 18
```

The base case returns `1 mod m` rather than `1` so that the answer is right even for $m = 1$ (where everything is 0). Compare a naive version that recurses on $k - 1$:

```ocaml
# let rec slow_power a k m = if k = 0 then 1 mod m else md a m * slow_power a (k - 1) m mod m;;
val slow_power : int -> int -> int -> int = <fun>
# slow_power 3 117 19;;
- : int = 18
```

Both give 18, but `slow_power` makes 117 recursive calls, while `power_mod` makes 7 calls that do work (for $k = 117, 58, 29, 14, 7, 3, 1$) plus the base case.

**Correctness.** Claim: for all natural $k$, `power_mod a k m` $= \mathrm{rem}(a^k, m)$ (for $m \geq 1$). By strong induction on $k$. If $k = 0$ the result is $\mathrm{rem}(1, m) = \mathrm{rem}(a^0, m)$. If $k > 0$, then $k/2 < k$, so by the induction hypothesis $h \equiv a^{\lfloor k/2 \rfloor}$. If $k$ is even, $k = 2\lfloor k/2 \rfloor$ and $h^2 \equiv a^{k}$; if $k$ is odd, $k = 2\lfloor k/2 \rfloor + 1$ and $h^2 a \equiv a^k$. In each case the returned value is reduced, so lies in $\{0, \dots, m-1\}$, and is congruent to $a^k$; by the remainder proposition it is $\mathrm{rem}(a^k, m)$. $\blacksquare$

**Cost.** Each call halves $k$, so there are $\lfloor \log_2 k \rfloor + 1$ calls with $k > 0$ (one per binary digit of $k$), each doing one squaring and, when the current $k$ is odd, one extra multiplication. That is at most $2(\lfloor \log_2 k \rfloor + 1)$ multiplications of numbers below $m$: $O(\log k)$ in all. For $k = 117 = 1110101_2$ there are 7 binary digits and 5 ones, so 7 squarings and 5 extra multiplications.

**A warning about overflow.** In `h * h mod m`, the product is computed before reducing. OCaml's `int` holds values up to $2^{62} - 1$, so the function is safe while $m \leq 2^{31}$ (then $h^2 < 2^{62}$). Real cryptographic code uses arbitrary-precision integers (in OCaml, the Zarith library; in Python, built-in integers with `pow(a, k, m)`).

## The same idea, left to right
By hand it is often easier to read the exponent's binary digits from the left: start with 1, and for each digit **square**, then, if the digit is 1, **multiply by $a$**. This computes the same sequence of partial powers as the recursion, from the top down.

::: viz steps | Square-and-multiply for $3^{117} \bmod 19$, reading $117 = 1110101_2$ from the left. Step through and say, before each reveal, what the new value will be. Notice that the exponent so far (in brackets) doubles with every squaring and gains 1 with every multiplication, so it builds up 117 digit by digit.
**Start.** Value $1$ (exponent 0). Binary digits of 117: $1, 1, 1, 0, 1, 0, 1$.
--- step
**Digit 1.** Square: $1^2 = 1$. Multiply by 3: $3$. (Exponent 1.)
--- step
**Digit 1.** Square: $3^2 = 9$. Multiply: $27 \equiv 8$. (Exponent 3.)
--- step
**Digit 1.** Square: $8^2 = 64 \equiv 7$. Multiply: $21 \equiv 2$. (Exponent 7.)
--- step
**Digit 0.** Square: $2^2 = 4$. No multiply. (Exponent 14.)
--- step
**Digit 1.** Square: $4^2 = 16$. Multiply: $48 \equiv 10$. (Exponent 29.)
--- step
**Digit 0.** Square: $10^2 = 100 \equiv 5$. No multiply. (Exponent 58.)
--- step
**Digit 1.** Square: $5^2 = 25 \equiv 6$. Multiply: $18$. (Exponent 117.) So $3^{117} \equiv 18 \equiv -1 \pmod{19}$: twelve multiplications instead of 116.
:::

# Fermat's Little Theorem
Look at the powers of each $a$ modulo 7:

| $a$ | $a^1$ | $a^2$ | $a^3$ | $a^4$ | $a^5$ | $a^6$ |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 2 | 4 | 1 | 2 | 4 | 1 |
| 3 | 3 | 2 | 6 | 4 | 5 | 1 |
| 4 | 4 | 2 | 1 | 4 | 2 | 1 |
| 5 | 5 | 4 | 6 | 2 | 3 | 1 |
| 6 | 6 | 1 | 6 | 1 | 6 | 1 |

The last column is all 1s. Try modulo 11 and $a^{10}$ is always 1; modulo 13, $a^{12}$. Pierre de Fermat noticed this in 1640.

**Theorem (Fermat's Little Theorem).** Let $p$ be a prime.
1. For every integer $i$, $\; i^p \equiv i \pmod p$.
2. For every integer $i$ not divisible by $p$, $\; i^{p-1} \equiv 1 \pmod p$.

The two forms are equivalent ways of saying the same thing, and you should know both. Form 2 is more useful for calculation, and it needs the hypothesis $p \nmid i$: for $i = p$, $p^{p-1} \equiv 0$, not 1. Form 1 has no hypothesis at all.

## The route through the binomial theorem
The Cambridge notes prove the theorem by a chain of small results about binomial coefficients. The chain is a fine example of how a proof is engineered, so we follow it.

**Lemma 1.** If $p$ is prime and $0 < k < p$, then $p \mid \binom{p}{k}$.

*Proof.* From $\binom{p}{k} = \dfrac{p!}{k!\,(p-k)!}$ we get the integer identity
$$k! \,(p - k)!\, \binom{p}{k} = p!,$$
so $p$ divides the left-hand side. Now $k!$ and $(p - k)!$ are products of numbers from 1 to $p - 1$, none of which is divisible by $p$; by Euclid's Theorem (applied repeatedly) $p$ divides neither $k!$ nor $(p-k)!$. Since $p$ divides the product $k!\,(p-k)!\,\binom{p}{k}$, Euclid's Theorem once more forces $p \mid \binom{p}{k}$. $\blacksquare$

For $p = 7$ the coefficients are $1, 7, 21, 35, 35, 21, 7, 1$, and every one except the two end 1s is a multiple of 7. Primality matters: for 6 they are $1, 6, 15, 20, 15, 6, 1$, and 15 and 20 are not multiples of 6.

**Lemma 2 (the Freshman's Dream).** If $p$ is prime then for all integers $x, y$,
$$(x + y)^p \equiv x^p + y^p \pmod p.$$

*Proof.* By the binomial theorem, $(x + y)^p = x^p + \sum_{k=1}^{p-1} \binom{p}{k} x^k y^{p-k} + y^p$, and by Lemma 1 every term of the middle sum is a multiple of $p$. $\blacksquare$

The name is a joke: students who write $(x + y)^2 = x^2 + y^2$ are wrong in ordinary arithmetic, but in arithmetic modulo a prime $p$ the $p$-th power really does behave like that. For a composite modulus it fails: $(1 + 1)^6 = 64 \equiv 4 \pmod 6$, but $1^6 + 1^6 = 2$.

**Lemma 3 (the Dropout Lemma).** $(x + 1)^p \equiv x^p + 1 \pmod p$. This is Lemma 2 with $y = 1$.

*Proof of Fermat, form 1.* First for natural numbers $i$, by induction on $i$. Base: $0^p = 0$. Step: if $i^p \equiv i$, then by the Dropout Lemma
$$(i + 1)^p \equiv i^p + 1 \equiv i + 1 \pmod p.$$
So $i^p \equiv i$ for every natural $i$. A negative integer $i$ is congruent to some natural number $r = \mathrm{rem}(i, p)$, and then $i^p \equiv r^p \equiv r \equiv i$ by the powers corollary. $\blacksquare$

(The Cambridge notes phrase the inductive step as the "Many Dropout Lemma", $(x + i)^p \equiv x^p + i$, obtained by applying the Dropout Lemma $i$ times, and then put $x = 0$. It is the same induction.)

*Proof of form 2 from form 1.* Suppose $p \nmid i$. From form 1, $p \mid i^p - i = i\,(i^{p-1} - 1)$. By Euclid's Theorem, $p \mid i$ or $p \mid i^{p-1} - 1$; the first is ruled out, so $i^{p-1} \equiv 1 \pmod p$. (Equivalently: $\gcd(i, p) = 1$, so $i$ can be cancelled from $i \cdot i^{p-1} \equiv i \cdot 1$.) $\blacksquare$

Conversely, form 2 implies form 1: if $p \nmid i$, multiply $i^{p-1} \equiv 1$ by $i$; if $p \mid i$, both sides of $i^p \equiv i$ are $\equiv 0$.

# A second proof: multiplying the residues
The hardest idea in this lesson is *why* $a^{p-1}$ should be 1. Here is a completely different proof, which shows the reason more vividly and which generalises (to Euler's theorem, used in RSA).

Take $p = 7$ and $a = 3$. Multiply each of the nonzero residues $1, 2, 3, 4, 5, 6$ by 3 and reduce:
$$3, 6, 9, 12, 15, 18 \;\equiv\; 3, 6, 2, 5, 1, 4 \pmod 7.$$
The result is the same six numbers in a different order. So the two products are equal modulo 7:
$$(3 \cdot 1)(3 \cdot 2)(3 \cdot 3)(3 \cdot 4)(3 \cdot 5)(3 \cdot 6) \equiv 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \pmod 7,$$
that is, $3^6 \cdot 6! \equiv 6!$. Since $6! = 720$ is coprime to 7, cancel it: $3^6 \equiv 1 \pmod 7$.

*The general proof.* Let $p \nmid a$. Consider the $p - 1$ numbers $a \cdot 1, a \cdot 2, \dots, a \cdot (p-1)$ modulo $p$.

- **None is 0:** if $p \mid a j$ with $0 < j < p$ then by Euclid's Theorem $p \mid a$ or $p \mid j$, both impossible.
- **They are distinct:** if $aj \equiv ak$ then, cancelling $a$ (allowed because $\gcd(a, p) = 1$), $j \equiv k$, and since $0 < j, k < p$ this means $j = k$.

So the remainders of $a \cdot 1, \dots, a \cdot (p-1)$ are $p - 1$ distinct elements of $\{1, \dots, p-1\}$, which has exactly $p - 1$ elements: they are all of them, in some order. Multiplying together,
$$a^{p-1} \,(p-1)! \equiv (p-1)! \pmod p.$$
Each factor of $(p - 1)!$ is coprime to $p$, so $(p-1)!$ is too, and we may cancel it: $a^{p-1} \equiv 1 \pmod p$. $\blacksquare$

::: viz steps | The permutation proof for $p = 7$, $a = 3$. Step through, and at each stage say which property of primes is being used. Notice that the numbers $3j \bmod 7$ are the same six residues as $j$, only shuffled: that single observation is the whole proof.
**The residues.** List the nonzero elements of $\mathbb{Z}_7$: $1, 2, 3, 4, 5, 6$. Their product is $6! = 720 \equiv 6 \pmod 7$.
--- step
**Multiply each by 3.** $3 \cdot 1 = 3$, $3 \cdot 2 = 6$, $3 \cdot 3 = 9 \equiv 2$, $3 \cdot 4 = 12 \equiv 5$, $3 \cdot 5 = 15 \equiv 1$, $3 \cdot 6 = 18 \equiv 4$.
--- step
**Same set.** The results $3, 6, 2, 5, 1, 4$ are $1, \dots, 6$ in a new order. None is 0 (Euclid's Theorem) and no two agree (cancel the 3, which is coprime to 7).
--- step
**Compare products.** The product of the new list is $3^6 \cdot 6!$; the product of the old list is $6!$. Same numbers, so same product: $3^6 \cdot 6! \equiv 6! \pmod 7$.
--- step
**Cancel.** $6!$ is coprime to 7, so cancel it: $3^6 \equiv 1 \pmod 7$. Check directly: $3^6 = 729 = 104 \times 7 + 1$.
:::

## Two proofs, one theorem
It is worth seeing what each proof uses. The binomial proof uses Lemma 1 (which rests on Euclid's Theorem) and induction; it naturally proves form 1, $i^p \equiv i$. The permutation proof uses cancellation (which rests on inverses, that is, on extended Euclid) and proves form 2 directly. A third, combinatorial proof counts necklaces: there are $a^p$ strings of $p$ beads in $a$ colours; the $a$ single-colour strings aside, the rest fall into groups of exactly $p$ rotations (because $p$ is prime, no such string equals a nontrivial rotation of itself), so $p \mid a^p - a$. Three different reasons for one fact is a sign of a deep fact.

The permutation proof also shows how to generalise. For any modulus $m$, multiply the **units** of $\mathbb{Z}_m$ by a unit $a$: they are permuted, so $a^{\varphi(m)} \equiv 1 \pmod m$, where $\varphi(m)$ is the number of units (Euler's totient function). This is **Euler's theorem**; for prime $p$, $\varphi(p) = p - 1$ and it is Fermat. For instance $\varphi(9) = 6$ (units $1, 2, 4, 5, 7, 8$) and $4^6 = 4096 = 455 \times 9 + 1$. The next lesson uses $\varphi(pq) = (p-1)(q-1)$ for RSA.

Pause and predict: Fermat says $2^{10} \equiv 1 \pmod{11}$. What is $2^{1000} \bmod 13$? Think about which modulus the exponent should be reduced by.

# Using Fermat: exponents, inverses and primality tests
## Reducing exponents
If $p \nmid a$ and $k \equiv k' \pmod{p - 1}$, then $a^k \equiv a^{k'} \pmod p$. *Proof:* if $k = q(p-1) + r$ then $a^k = (a^{p-1})^q a^r \equiv 1^q a^r = a^r$. So **exponents are reduced modulo $p - 1$**, not modulo $p$. This is the precise repair of the trap from earlier.

- $3^{100} \bmod 7$: $100 = 16 \times 6 + 4$, so $3^{100} \equiv 3^4 = 81 \equiv 4$. (This answers the opening prediction, and matches `power_mod 3 100 7 = 4`.)
- $2^{1000} \bmod 13$: $1000 = 83 \times 12 + 4$, so $2^{1000} \equiv 2^4 = 16 \equiv 3$.
- $7^{222} \bmod 11$: $222 = 22 \times 10 + 2$, so $7^{222} \equiv 49 \equiv 5$.

## Inverses without Euclid
If $p \nmid a$ then $a \cdot a^{p-2} = a^{p-1} \equiv 1$, so
$$a^{-1} \equiv a^{p-2} \pmod p.$$
With fast exponentiation this is a second efficient way to invert modulo a prime (the Cambridge notes state it as a corollary showing $\mathbb{Z}_p$ is a field). Example: $5^{-1} \bmod 13 = 5^{11} \bmod 13 = 8$, and $5 \times 8 = 40 = 3 \times 13 + 1$. Extended Euclid works for any modulus and is usually a little faster; the Fermat method needs a prime but only a power function.

## The Fermat primality test
Fermat's theorem gives a fast way to prove a number **composite** without finding a factor: if $a^{n-1} \not\equiv 1 \pmod n$ for some $a$ with $\gcd(a, n) = 1$, then $n$ is not prime. For $n = 341$:

```ocaml
# let fermat_test n a = power_mod a (n - 1) n = 1;;
val fermat_test : int -> int -> bool = <fun>
# List.map (fermat_test 341) [2; 3];;
- : bool list = [true; false]
```

Base 3 gives $3^{340} \equiv 56 \not\equiv 1 \pmod{341}$, so 341 is composite, even though base 2 was fooled. Indeed $341 = 11 \times 31$. A composite $n$ with $a^{n-1} \equiv 1 \pmod n$ is called a **Fermat pseudoprime to base $a$**; 341 is the smallest pseudoprime to base 2.

The test cannot be made perfect just by trying more bases, because of **Carmichael numbers**: composite $n$ with $a^{n-1} \equiv 1 \pmod n$ for **every** $a$ coprime to $n$. The smallest is $561 = 3 \times 11 \times 17$, followed by 1105 and 1729. They exist because 560 is divisible by $2$, $10$ and $16$ (that is, by $p - 1$ for each prime factor $p$), so Fermat modulo 3, 11 and 17 separately forces $a^{560} \equiv 1$ modulo each, hence modulo 561 (the stretch problem asks you to prove this).

```ocaml
# List.for_all (fun a -> power_mod a 561 561 = a) (List.init 561 (fun i -> i));;
- : bool = true
```

In practice, primality is tested with the **Miller-Rabin** test, a strengthening of Fermat's test that has no Carmichael-like exceptions: for every odd composite $n$, at least three quarters of the bases expose it. This is how the large primes for RSA are found. It is beyond the Part IA course, but it is exactly Fermat's theorem plus one extra observation (modulo a prime, the only square roots of 1 are $\pm 1$).

Note the logic carefully. The theorem says: $p$ prime $\Rightarrow$ $a^{p-1} \equiv 1$. A failed test uses the contrapositive and is a **proof** of compositeness. A passed test is consistent with primality but proves nothing, because the converse of Fermat's theorem is false.

# How the Tripos examines this
Paper 2 questions on this material come in a handful of forms. For each, here is a method.

1. **Prove a property of congruence.** For example: congruence is an equivalence relation, respects multiplication, or "if $a \equiv b \pmod m$ and $d \mid m$ then $a \equiv b \pmod d$". Method: unpack each congruence into $a - b = km$, compute with the witnesses, and repack. Never argue "by remainders" without saying which proposition you are using.
2. **Compute a remainder.** $a^N \bmod p$ with huge $N$, or a last digit. Method: reduce the base; if the modulus is prime and does not divide the base, reduce the exponent modulo $p - 1$; otherwise look for a small power that is $\pm 1$; finish by repeated squaring. State the theorem you used each time.
3. **Inverses and linear congruences.** Method: check $\gcd = 1$, run extended Euclid, write the inverse in $\{0, \dots, m-1\}$, and **verify** by multiplying back.
4. **Prove Fermat's Little Theorem, or one of its lemmas.** Method: know the chain $p \mid \binom{p}{k}$, Freshman's Dream, induction, and the deduction of form 2 from form 1 by Euclid's Theorem; or the permutation argument. Be precise about where primality is used.
5. **Divisibility for all $n$.** For example, $42 \mid n^7 - n$. Method: Fermat for each prime factor of the modulus, then combine distinct primes (each divides, and they are coprime, so their product divides).
6. **Algorithms.** Prove a fast exponentiation function correct (strong induction on the exponent) and count its multiplications; or explain why a primality test can say "composite" with certainty but "prime" only with confidence.

Marks are awarded for stating hypotheses: "since 7 is prime and $7 \nmid 3$, by Fermat's Little Theorem $3^6 \equiv 1 \pmod 7$". Leaving out the hypothesis loses the mark even when the arithmetic is right.

# Worked examples
::: example d1 | A huge power modulo a prime
Find the remainder when $7^{222}$ is divided by 11.
--- solution
**Hypotheses.** 11 is prime and $11 \nmid 7$, so by Fermat's Little Theorem $7^{10} \equiv 1 \pmod{11}$.

**Reduce the exponent modulo 10.** $222 = 22 \times 10 + 2$, so
$$7^{222} = (7^{10})^{22} \cdot 7^2 \equiv 1^{22} \cdot 49 \pmod{11}.$$

**Finish.** $49 = 4 \times 11 + 5$, so $7^{222} \equiv 5 \pmod{11}$. The remainder is **5**.

**Check.** `power_mod 7 222 11` returns 5.
:::

::: example d2 | Solving a linear congruence
Solve $17x \equiv 5 \pmod{43}$, giving all solutions in $\mathbb{Z}$.
--- solution
**Coprimality and Euclid.** 43 is prime and does not divide 17, so an inverse exists.
$$\begin{aligned} 43 &= 2 \cdot 17 + 9 \\ 17 &= 1 \cdot 9 + 8 \\ 9 &= 1 \cdot 8 + 1 \end{aligned}$$

**Back-substitute.**
$$\begin{aligned} 1 &= 9 - 8 = 9 - (17 - 9) = 2 \cdot 9 - 17 \\ &= 2(43 - 2 \cdot 17) - 17 = 2 \cdot 43 - 5 \cdot 17. \end{aligned}$$
So $-5 \cdot 17 \equiv 1 \pmod{43}$, and $17^{-1} \equiv -5 \equiv 38$. **Check:** $17 \times 38 = 646 = 15 \times 43 + 1$.

**Solve.** Multiply both sides of $17x \equiv 5$ by 38: $x \equiv 190 = 4 \times 43 + 18 \equiv 18$.

**Check.** $17 \times 18 = 306 = 7 \times 43 + 5$. So the solutions are exactly $x = 18 + 43t$ for $t \in \mathbb{Z}$; the solution is unique modulo 43 because 17 can be cancelled.
:::

::: example d2 | Square-and-multiply by hand, checked by Fermat
Compute $3^{117} \bmod 19$ by repeated squaring, and check the answer with Fermat's Little Theorem.
--- solution
**Binary.** $117 = 64 + 32 + 16 + 4 + 1 = 1110101_2$.

**Squares of 3 modulo 19.**
$$3^1 \equiv 3,\ 3^2 \equiv 9,\ 3^4 \equiv 81 \equiv 5,\ 3^8 \equiv 25 \equiv 6,\ 3^{16} \equiv 36 \equiv 17,\ 3^{32} \equiv 289 \equiv 4,\ 3^{64} \equiv 16.$$

**Multiply the needed ones.** $3^{117} = 3^{64} \cdot 3^{32} \cdot 3^{16} \cdot 3^4 \cdot 3^1 \equiv 16 \cdot 4 \cdot 17 \cdot 5 \cdot 3$. Step by step: $16 \cdot 4 = 64 \equiv 7$; $7 \cdot 17 = 119 \equiv 5$; $5 \cdot 5 = 25 \equiv 6$; $6 \cdot 3 = 18$. So $3^{117} \equiv 18 \pmod{19}$.

**Check by Fermat.** 19 is prime and $19 \nmid 3$, so $3^{18} \equiv 1$ and exponents may be reduced modulo 18: $117 = 6 \times 18 + 9$, so $3^{117} \equiv 3^9 = 3^8 \cdot 3 \equiv 6 \cdot 3 = 18$. Both methods agree, and the answer is $18 \equiv -1$. (So $3^9 \equiv -1$ and $3^{18} \equiv 1$, consistent with Fermat.)
:::

::: example d3 | A divisibility for every integer
Prove that $42 \mid n^7 - n$ for every integer $n$.
--- solution
Since $42 = 2 \cdot 3 \cdot 7$, it suffices to prove $2$, $3$ and $7$ each divide $N = n^7 - n$, and then combine.

**Modulo 7.** 7 is prime, so by Fermat (form 1) $n^7 \equiv n$, that is $7 \mid N$.

**Modulo 3.** 3 is prime, so $n^3 \equiv n \pmod 3$. Then $n^7 = n^3 \cdot n^3 \cdot n \equiv n \cdot n \cdot n = n^3 \equiv n \pmod 3$. So $3 \mid N$.

**Modulo 2.** By Fermat with $p = 2$, $n^2 \equiv n$, so $n^7 = (n^2)^3 n \equiv n^3 n = n^4 = (n^2)^2 \equiv n^2 \equiv n \pmod 2$. So $2 \mid N$.

**Combine.** $2 \mid N$, so $N = 2a$. Then $3 \mid 2a$ and $3 \nmid 2$, so by Euclid's Theorem $3 \mid a$; write $a = 3b$, so $N = 6b$. Then $7 \mid 6b$ and $7 \nmid 6$, so $7 \mid b$, and $N = 42c$. $\blacksquare$

**Comment.** Form 1 of the theorem was the right tool, because it has no hypothesis "$p \nmid n$", so no case split was needed. The proof was checked numerically for every $n$ from $-50$ to $199$.
:::

::: example d3 | Proving an exponentiation function correct
The function `power_mod` of the section on fast exponentiation computes $a^k \bmod m$. Prove, for $m \geq 1$ and all natural $k$, that `power_mod a k m` returns $\mathrm{rem}(a^k, m)$, and that it performs at most $2(\lfloor \log_2 k \rfloor + 1)$ multiplications when $k \geq 1$.
--- solution
**Correctness, by strong induction on $k$.** Let $P(k)$ be the statement that the result is in $\{0, \dots, m-1\}$ and congruent to $a^k$ modulo $m$; by the remainder proposition this pins it down as $\mathrm{rem}(a^k, m)$.

*Case $k = 0$.* The result is `1 mod m` $= \mathrm{rem}(1, m)$, and $a^0 = 1$.

*Case $k \geq 1$.* Let $j = \lfloor k/2 \rfloor$, the value of `k / 2` for natural $k$. Since $j < k$, the hypothesis $P(j)$ gives $h \equiv a^j$. Then `h2` $\equiv h^2 \equiv a^{2j}$ (congruence respects multiplication). If $k$ is even, $k = 2j$, and the result `h2` $\equiv a^k$. If $k$ is odd, $k = 2j + 1$, and the result is `h2 * md a m mod m` $\equiv a^{2j} \cdot a = a^k$, since `md a m` $\equiv a$. Each result is reduced by `mod m` with non-negative operands, so lies in $\{0, \dots, m - 1\}$. Hence $P(k)$.

**Cost.** Let $M(k)$ be the number of multiplications. Then $M(0) = 0$ and $M(k) \leq M(\lfloor k/2 \rfloor) + 2$. The exponent $k \geq 1$ has $\lfloor \log_2 k \rfloor + 1$ binary digits, and each call with $k \geq 1$ removes one digit, so there are exactly $\lfloor \log_2 k \rfloor + 1$ such calls, each doing at most 2 multiplications. So $M(k) \leq 2(\lfloor \log_2 k \rfloor + 1)$. $\blacksquare$

**Comment.** The non-negativity matters: OCaml's `mod` returns a value in $\{0, \dots, m-1\}$ only for a non-negative left operand, which is why the code reduces $a$ with `md` rather than `mod`.
:::

::: stretch | Wilson's theorem and Carmichael's 561
(a) Prove **Wilson's theorem**: if $p$ is prime then $(p - 1)! \equiv -1 \pmod p$. Prove also the converse: if $n > 1$ and $(n-1)! \equiv -1 \pmod n$, then $n$ is prime.

(b) Prove that $a^{561} \equiv a \pmod{561}$ for every integer $a$, although $561$ is composite.
--- solution
**(a) Wilson.** For $p = 2$: $1! = 1 \equiv -1 \pmod 2$. Let $p$ be an odd prime. Every $a \in \{1, \dots, p-1\}$ has a unique inverse in that set. Which elements are their own inverses? $a^2 \equiv 1$ means $p \mid (a - 1)(a + 1)$, so by Euclid's Theorem $a \equiv 1$ or $a \equiv -1 = p - 1$. All the other elements $2, \dots, p - 2$ pair off into distinct pairs $\{a, a^{-1}\}$ with product 1. So
$$(p-1)! = 1 \cdot (p - 1) \cdot \prod_{\text{pairs}} (a \cdot a^{-1}) \equiv 1 \cdot (-1) \cdot 1 = -1 \pmod p.$$
For instance modulo 11: pairs $\{2, 6\}, \{3, 4\}, \{5, 9\}, \{7, 8\}$, and $10! \equiv 10 \equiv -1$.

*Converse.* Suppose $n > 1$ is composite, with a divisor $d$, $1 < d < n$. Then $d \leq n - 1$, so $d \mid (n-1)!$. If $(n-1)! \equiv -1 \pmod n$ then $d \mid n \mid (n-1)! + 1$, so $d \mid 1$, a contradiction. So $n$ is prime. (Wilson's theorem is therefore a primality test, but a useless one in practice: computing $(n-1)!$ takes $n - 2$ multiplications.)

**(b) 561.** $561 = 3 \cdot 11 \cdot 17$, and $560 = 2 \cdot 280 = 10 \cdot 56 = 16 \cdot 35$. Take any integer $a$ and a prime $p \in \{3, 11, 17\}$. If $p \mid a$ then $a^{561} \equiv 0 \equiv a \pmod p$. Otherwise, by Fermat, $a^{p-1} \equiv 1$, and since $(p - 1) \mid 560$, $a^{560} = (a^{p-1})^{560/(p-1)} \equiv 1$, so $a^{561} \equiv a \pmod p$. Thus 3, 11 and 17 all divide $a^{561} - a$. They are distinct primes, so (exactly as in worked example 4) their product 561 divides it. $\blacksquare$

**Comment.** The same argument shows that any squarefree $n$ with $(p - 1) \mid (n - 1)$ for every prime factor $p$ of $n$ satisfies $a^n \equiv a \pmod n$ for all $a$ (Korselt's criterion). The OCaml check over all 561 residues returned `true`.
:::

# Common mistakes
- **Reducing an exponent modulo $p$ instead of $p - 1$.** $2^{13} \bmod 13$ is not $2^0$; by Fermat form 1 it is 2. Exponents live modulo $p - 1$ (and only when $p \nmid a$).
- **Forgetting the hypothesis $p \nmid a$.** $a^{p-1} \equiv 1$ is false for $a$ a multiple of $p$. Form 1, $a^p \equiv a$, has no such hypothesis.
- **Using Fermat with a composite modulus.** $2^{8} = 256 \equiv 4 \pmod 9$, not 1. For composite $m$ use Euler's theorem with $\varphi(m)$, and only for $a$ coprime to $m$.
- **Cancelling a factor that is not coprime to the modulus.** From $6x \equiv 6y \pmod{9}$ you may only conclude $x \equiv y \pmod 3$.
- **Trusting a language's `mod` with negatives.** OCaml's `(-17) mod 5` is $-2$. Normalise with `((a mod m) + m) mod m`.
- **Treating a passed Fermat test as a proof of primality.** 341 passes to base 2; 561 passes to every coprime base.
- **Confusing $\equiv$ with $=$ in $\mathbb{Z}_m$.** In $\mathbb{Z}_7$, write $3 \cdot_7 5 = 1$; in $\mathbb{Z}$, write $3 \cdot 5 \equiv 1 \pmod 7$. Mixing them ($15 = 1$) is marked down.
- **Leaving an inverse unchecked or outside $\{0, \dots, m-1\}$.** Extended Euclid often gives a negative coefficient: $-5$ must become 38 modulo 43, and the product must be checked.

# Exam technique
- **Name every theorem with its hypotheses**: "7 is prime and $7 \nmid 3$, so by Fermat's Little Theorem…". The marks are in the justification.
- **Write witnesses in proofs.** "Since $a \equiv b \pmod m$, write $a = b + km$" turns every congruence proof into algebra.
- **Choose small representatives**, including negative ones: $49 \equiv -1 \pmod{10}$, $18 \equiv -1 \pmod{19}$. A power of $-1$ is easy.
- **For "for all $n$" divisibility claims**, factor the modulus into distinct primes, apply form 1 for each prime, and combine with Euclid's Theorem. Spell out the combination at least once.
- **Check numerically** at the end: multiply an inverse back, or test your formula on $n = 2$ and $n = 3$.
- **In a proof of Fermat**, say explicitly where primality is used (Lemma 1, or the absence of zero divisors). That is usually what the examiner is looking for.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics. The syllabus lists "Divisibility and congruences. Fermat's Little Theorem." under Proofs, and "Modular arithmetic", "The Extended Euclid's Algorithm and multiplicative inverses in modular arithmetic" and "The Diffie-Hellman cryptographic method" under Numbers. Examined in Paper 2.
- **Notation in the Cambridge notes:** $\mathbb{Z}_m = \{0, \dots, m-1\}$ with $+_m$ and $\cdot_m$; $[k]_m$ or $\mathrm{rem}(k, m)$ for the remainder; the lemma chain $p \mid \binom{p}{k}$, Freshman's Dream, the Dropout Lemma and the Many Dropout Lemma, then Fermat's Little Theorem in two parts; the inverse $[i^{p-2}]_p$ to show $\mathbb{Z}_p$ is a field. Other books write $\mathbb{Z}/m\mathbb{Z}$ and use the permutation proof; both proofs are acceptable in the exam unless a question asks for one.
- **Compared with A level and STEP:** A level Further Mathematics has modular arithmetic only in some options. STEP and MAT use congruences and Fermat in number theory questions. The Tripos expects full proofs from the definition.
- **Later courses:** RSA and Diffie-Hellman (next lesson); groups, Lagrange's theorem and finite fields in Part IA Mathematics for Natural Sciences and Part IB; Part II Cryptography; hashing in Algorithms.

# Connections
- **Divisibility, gcd and Euclid's algorithm**: inverses are extended Euclid, and Euclid's Theorem is used in every proof here.
- **Proof techniques: induction and strong induction**: the binomial proof of Fermat and the correctness of `power_mod` are inductions.
- **RSA and Diffie-Hellman**: Fermat (and Euler) explain why decryption inverts encryption, and fast exponentiation makes both practical.
- **Complexity and big-O of recursive functions**: `power_mod` is $O(\log k)$ multiplications, the same halving recurrence as binary search.
- **Imperative features**: machine integers are arithmetic modulo $2^{63}$ or $2^{64}$, and overflow is modular wrap-around.

# Summary
- $a \equiv b \pmod m$ means $m \mid a - b$; equivalently, $a$ and $b$ leave the same remainder. It is an equivalence relation with $m$ classes.
- Congruence respects $+$, $-$, $\times$ and powers, so remainders can be computed by reducing early and often. It does not respect exponents or division.
- $\mathbb{Z}_m$ is a commutative ring; $k$ is invertible modulo $m$ iff $\gcd(k, m) = 1$, and extended Euclid finds the inverse. $\mathbb{Z}_m$ is a field iff $m$ is prime.
- Repeated squaring computes $a^k \bmod m$ in $O(\log k)$ multiplications.
- Fermat: for prime $p$, $a^p \equiv a$ for all $a$, and $a^{p-1} \equiv 1$ when $p \nmid a$. Proofs: binomial coefficients $\binom{p}{k}$ are divisible by $p$ (Freshman's Dream plus induction), or multiplying by $a$ permutes the nonzero residues.
- Consequences: exponents reduce modulo $p - 1$; $a^{-1} \equiv a^{p-2}$; failing $a^{n-1} \equiv 1$ proves $n$ composite, but pseudoprimes (341 to base 2) and Carmichael numbers (561) pass.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course pages (2023 to 24 and 2026 to 27): syllabus items "Divisibility and congruences. Fermat's Little Theorem.", "Modular arithmetic" and "The Extended Euclid's Algorithm and multiplicative inverses in modular arithmetic".
- M. Fiore and J. Sterling, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes (2025 to 26 course materials): congruence (Definition 14), Lemmas 27 and 28 and Proposition 29 on binomial coefficients modulo $p$, the Freshman's Dream (Corollary 33), the Dropout and Many Dropout Lemmas, Fermat's Little Theorem (Theorem 36), $\mathbb{Z}_m$ and its operations, Proposition 64 on reciprocals, and Corollary 86 ($\mathbb{Z}_p$ is a field).
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 9: Number Theory, sections on modular arithmetic, remainder arithmetic, multiplicative inverses and cancelling, Euler's theorem and Fermat's Little Theorem.
- R. Hammack, *Book of Proof* (3rd edition), Chapter 5 on congruence proofs and Chapter 11 on equivalence relations and $\mathbb{Z}_n$.
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel, and every number (remainders, inverses, the squaring trace, the tables, 341, 561 and the divisibility claims) was checked by computation in OCaml and Python.

# Retrieval
Q: Define $a \equiv b \pmod m$.
A: $m \mid a - b$, that is, $a - b = km$ for some integer $k$.

Q: Which operations does congruence respect, and which does it not?
A: It respects $+$, $-$, $\times$ and powers with a fixed exponent. It does not respect reducing exponents modulo $m$, or division.

Q: When does $k$ have an inverse modulo $m$, and how do you find it?
A: Exactly when $\gcd(k, m) = 1$; extended Euclid gives $sk + tm = 1$, and $s \bmod m$ is the inverse.

Q: When is $\mathbb{Z}_m$ a field?
A: Exactly when $m$ is prime.

Q: State both forms of Fermat's Little Theorem.
A: For prime $p$: $i^p \equiv i \pmod p$ for all $i$; and $i^{p-1} \equiv 1 \pmod p$ when $p \nmid i$.

Q: What is the Freshman's Dream, and what lemma does it rest on?
A: $(x + y)^p \equiv x^p + y^p \pmod p$ for prime $p$; it rests on $p \mid \binom{p}{k}$ for $0 < k < p$.

Q: In the permutation proof of Fermat, what is permuted?
A: The nonzero residues $1, \dots, p - 1$, by multiplication by $a$ (with $p \nmid a$).

Q: Modulo which number are exponents reduced when the modulus is a prime $p$?
A: Modulo $p - 1$ (when $p \nmid a$).

Q: Give a formula for $a^{-1}$ modulo a prime $p$.
A: $a^{-1} \equiv a^{p-2} \pmod p$, for $p \nmid a$.

Q: What are 341 and 561 examples of?
A: 341 $= 11 \times 31$ is the smallest pseudoprime to base 2; 561 $= 3 \times 11 \times 17$ is the smallest Carmichael number.

Q: How many multiplications does repeated squaring use for $a^k$?
A: At most $2(\lfloor \log_2 k \rfloor + 1)$: one squaring per binary digit and one extra per 1 digit.

# Questions
::: q mcq d1 id=qmfl-01 sec=1
Which of these is **not** an application of modular arithmetic described in the lesson?
- [ ] Placing a key in a hash table bucket by $h(\text{key}) \bmod m$.
- [ ] Overflow in fixed-width machine integers.
- [ ] Decrypting an RSA message correctly.
- [x] Sorting a list of floating-point numbers into increasing order.
--- explanation
Hash buckets, machine overflow (arithmetic modulo $2^{63}$ or $2^{64}$) and RSA decryption (justified by Fermat and Euler) are all modular arithmetic. Sorting compares values; nothing is reduced modulo anything.
:::

::: q mcq d1 id=qmfl-02 sec=2 kind=detail
Which statement is true?
- [ ] $-17 \equiv 2 \pmod 5$
- [x] $-17 \equiv 3 \pmod 5$
- [ ] $10 \equiv 3 \pmod 4$
- [ ] $18 \equiv 3 \pmod 4$
--- explanation
$-17 - 3 = -20 = (-4) \times 5$, so $-17 \equiv 3$. For the others: $-17 - 2 = -19$ is not a multiple of 5; $10 - 3 = 7$ and $18 - 3 = 15$ are not multiples of 4 ($18 \equiv 2 \pmod 4$).
:::

::: q numeric d1 id=qmfl-03 sec=2 kind=detail answer=-5 tol=0
What value does OCaml return for `(-23) mod 6`?
--- explanation
OCaml's division truncates towards zero: $-23 / 6 = -3$ and $-23 - (-3)(6) = -5$. The mathematical remainder is 1, which `((-23 mod 6) + 6) mod 6` would give.
:::

::: q mcq d2 id=qmfl-04 sec=2
In the proof that congruence modulo $m$ is transitive, from $a - b = km$ and $b - c = lm$ one concludes:
- [ ] $a - c = klm$
- [x] $a - c = (k + l)m$
- [ ] $a - c = (k - l)m$
- [ ] $a - c = (l - k)m$
--- explanation
Add the two equations: $(a - b) + (b - c) = a - c = (k + l)m$. A product $klm$ would come from multiplying, which is not what transitivity needs; differences of $k$ and $l$ arise from subtracting the equations, which gives $a - 2b + c$.
:::

::: q numeric d1 id=qmfl-05 sec=3 answer=9 tol=0
What is the last digit of $7^{2026}$?
--- explanation
$7^2 = 49 \equiv -1 \pmod{10}$, so $7^4 \equiv 1$. $2026 = 4 \times 506 + 2$, so $7^{2026} \equiv 7^2 \equiv 9 \pmod{10}$.
:::

::: q mcq d2 id=qmfl-06 sec=3 kind=detail
Given $a \equiv a' \pmod m$ and $b \equiv b' \pmod m$, which conclusion is **not** valid in general?
- [ ] $a + b \equiv a' + b'$
- [ ] $ab \equiv a'b'$
- [ ] $a^5 \equiv a'^5$
- [x] $2^a \equiv 2^{a'}$
--- explanation
Congruence respects sums, products and powers with a fixed exponent (the powers corollary). It does not let you change the exponent: with $m = 3$, $1 \equiv 4$ but $2^1 = 2 \not\equiv 16 \equiv 1$.
:::

::: q numeric d2 id=qmfl-07 sec=3 answer=2 tol=0
Using $10 \equiv -1 \pmod{11}$, find the remainder when 9182736 is divided by 11.
--- explanation
The number is congruent to the alternating sum of its digits from the units end: $6 - 3 + 7 - 2 + 8 - 1 + 9 = 24 = 2 \times 11 + 2$.
:::

::: q mcq d2 id=qmfl-08 sec=4
In $\mathbb{Z}_6$, $2 \cdot_6 3 = 0$. What does this show?
- [ ] $\mathbb{Z}_6$ is not a commutative ring.
- [x] $\mathbb{Z}_6$ has zero divisors, so it is not a field.
- [ ] Multiplication in $\mathbb{Z}_6$ is not associative.
- [ ] 3 has an inverse in $\mathbb{Z}_6$.
--- explanation
Two nonzero elements multiply to zero, so $\mathbb{Z}_6$ has zero divisors; a field has none. It is still a commutative ring (all the ring laws carry over from $\mathbb{Z}$), and multiplication is associative. A zero divisor cannot have an inverse: if $3l = 1$ then $2 = 2 \cdot 3 \cdot l = 0$.
:::

::: q numeric d1 id=qmfl-09 sec=4 kind=detail answer=4 tol=0
How many elements of $\mathbb{Z}_{12}$ have a multiplicative inverse?
--- explanation
Exactly those coprime to 12: $1, 5, 7, 11$. Each is its own inverse.
:::

::: q numeric d2 id=qmfl-10 sec=5 answer=38 tol=0
Find the inverse of 17 in $\mathbb{Z}_{43}$, as an element of $\{0, \dots, 42\}$.
--- explanation
Extended Euclid gives $2 \cdot 43 - 5 \cdot 17 = 1$, so $17^{-1} \equiv -5 \equiv 38$. Check: $17 \times 38 = 646 = 15 \times 43 + 1$.
:::

::: q mcq d2 id=qmfl-11 sec=5 kind=detail
What are the solutions of $2x \equiv 4 \pmod 6$ in $\mathbb{Z}_6$?
- [ ] $x = 2$ only
- [x] $x = 2$ and $x = 5$
- [ ] $x = 2$, $x = 4$ and $x = 5$
- [ ] There are none.
--- explanation
$2 \cdot 2 = 4$ and $2 \cdot 5 = 10 \equiv 4$; also $2 \cdot 4 = 8 \equiv 2$, so 4 is not a solution. Cancelling the 2 is invalid since $\gcd(2, 6) = 2$; the general rule gives $x \equiv 2 \pmod 3$, which is two residues modulo 6.
:::

::: q written d2 id=qmfl-12 sec=5 marks=4
Prove that, for $m > 1$, an integer $k$ has a multiplicative inverse modulo $m$ if and only if $\gcd(k, m) = 1$.
--- markscheme
- M1 ($\Leftarrow$) Uses extended Euclid to write $sk + tm = 1$.
- A1 Deduces $sk \equiv 1 \pmod m$, so $s$ (or its remainder) is an inverse.
- M1 ($\Rightarrow$) From $kl \equiv 1$ writes $kl - jm = 1$ for some integer $j$.
- A1 Any common divisor $d$ of $k$ and $m$ divides $kl - jm = 1$, so $\gcd(k, m) = 1$.
--- model
($\Leftarrow$) If $\gcd(k, m) = 1$, the Extended Euclid's Algorithm gives integers $s, t$ with $sk + tm = 1$. Then $sk - 1 = -tm$, so $m \mid sk - 1$, that is $sk \equiv 1 \pmod m$, and $\mathrm{rem}(s, m)$ is an inverse of $k$.

($\Rightarrow$) If $kl \equiv 1 \pmod m$, then $kl - 1 = jm$ for some integer $j$, so $kl - jm = 1$. Let $d = \gcd(k, m)$; since $d \mid k$ and $d \mid m$, $d \mid kl - jm = 1$, so $d = 1$. $\blacksquare$
--- explanation
Both directions turn on the same fact: invertibility modulo $m$ is the same as 1 being an integer combination of $k$ and $m$.
:::

::: q numeric d2 id=qmfl-13 sec=6 kind=detail answer=5 tol=0
When `power_mod 3 117 19` runs, for how many of its recursive calls is $k$ odd, so that the extra multiplication `h2 * md a m mod m` is performed?
--- explanation
The calls with $k > 0$ have $k = 117, 58, 29, 14, 7, 3, 1$. The odd ones are $117, 29, 7, 3, 1$: five, the number of 1s in $117 = 1110101_2$.
:::

::: q mcq d2 id=qmfl-14 sec=6
How many multiplications does repeated squaring need to compute $a^k \bmod m$, as a function of $k$?
- [ ] $\Theta(k)$
- [ ] $\Theta(\sqrt{k})$
- [x] $\Theta(\log k)$
- [ ] $\Theta(1)$
--- explanation
Each recursive call halves the exponent and does at most two multiplications, so the count is at most $2(\lfloor \log_2 k \rfloor + 1)$, and at least one per binary digit. $\Theta(k)$ is the naive method; nothing makes it constant.
:::

::: q mcq d3 id=qmfl-15 sec=6 kind=detail
In OCaml with 63-bit `int`s, `power_mod` computes `h * h` before reducing modulo $m$. Up to what size of $m$ is this guaranteed not to overflow?
- [ ] $m \leq 2^{62}$
- [x] $m \leq 2^{31}$
- [ ] $m \leq 2^{16}$
- [ ] Any $m$, because OCaml integers never overflow.
--- explanation
$h < m$, so $h^2 < m^2 \leq 2^{62}$, which fits below `max_int` $= 2^{62} - 1$ (since $h^2 \le (m-1)^2$). With $m$ near $2^{62}$ the square would be far too large. OCaml's `int` does wrap round on overflow, which is why the bound matters; $2^{16}$ is safe but needlessly small.
:::

::: q mcq d1 id=qmfl-16 sec=7 kind=detail
For which integers $a$ does Fermat's Little Theorem guarantee $a^{p-1} \equiv 1 \pmod p$ ($p$ prime)?
- [ ] All integers $a$.
- [x] All integers $a$ with $p \nmid a$.
- [ ] Only $0 < a < p$ that are themselves prime.
- [ ] Only odd $a$.
--- explanation
Form 2 needs $p \nmid a$: if $p \mid a$ then $a^{p-1} \equiv 0$. It holds for every other integer, prime or not, odd or even, positive or negative. Form 1, $a^p \equiv a$, holds for all $a$.
:::

::: q numeric d2 id=qmfl-17 sec=7 answer=3 tol=0
Find the remainder when $2^{1000}$ is divided by 13.
--- explanation
13 is prime and $13 \nmid 2$, so $2^{12} \equiv 1$. $1000 = 83 \times 12 + 4$, so $2^{1000} \equiv 2^4 = 16 \equiv 3$.
:::

::: q mcq d2 id=qmfl-18 sec=7
Why does the Freshman's Dream $(x + y)^n \equiv x^n + y^n \pmod n$ fail for $n = 6$?
- [ ] The binomial theorem does not hold modulo 6.
- [x] Some middle coefficients $\binom{6}{k}$, such as 15 and 20, are not multiples of 6.
- [ ] 6 is even.
- [ ] It does not fail: $(1 + 1)^6 \equiv 2 \pmod 6$.
--- explanation
The binomial theorem holds in every $\mathbb{Z}_m$. The proof needs every $\binom{n}{k}$ with $0 < k < n$ to be a multiple of $n$, which holds for primes but not for 6. Indeed $(1+1)^6 = 64 \equiv 4 \not\equiv 2$. Being even is not the issue: the dream works for the even prime 2.
:::

::: q mcq d2 id=qmfl-19 sec=8 kind=detail
In the permutation proof, why are $a \cdot 1, a \cdot 2, \dots, a \cdot (p-1)$ distinct modulo $p$?
- [ ] Because they are distinct integers.
- [x] Because $\gcd(a, p) = 1$, so $a$ can be cancelled from $aj \equiv ak$.
- [ ] Because $a < p$.
- [ ] Because of the Freshman's Dream.
--- explanation
Distinct integers can be congruent ($3$ and $10$ modulo 7), so integer distinctness is not enough. Cancellation of $a$ needs exactly $\gcd(a, p) = 1$, which follows from $p \nmid a$; $a$ need not be less than $p$. The Freshman's Dream belongs to the other proof.
:::

::: q written d3 id=qmfl-20 sec=8 marks=5
Let $p$ be prime and $p \nmid a$. Prove that $a^{p-1} \equiv 1 \pmod p$ by considering the remainders of $a, 2a, \dots, (p-1)a$.
--- markscheme
- B1 Shows no $ja$ ($0 < j < p$) is $\equiv 0$, using Euclid's Theorem.
- M1 Shows the remainders are distinct, by cancelling $a$ (justified by $\gcd(a, p) = 1$).
- A1 Concludes they are a rearrangement of $1, \dots, p-1$.
- M1 Multiplies to get $a^{p-1}(p-1)! \equiv (p-1)!$.
- A1 Cancels $(p-1)!$, justified as coprime to $p$.
--- model
For $0 < j < p$: if $p \mid ja$ then by Euclid's Theorem $p \mid j$ or $p \mid a$, both false; so $ja \not\equiv 0$. If $ja \equiv ka$ with $0 < j, k < p$, then since $\gcd(a, p) = 1$ we may cancel $a$, giving $j \equiv k$, hence $j = k$. So the remainders of $a, 2a, \dots, (p-1)a$ are $p - 1$ distinct elements of $\{1, \dots, p - 1\}$, hence all of them in some order. Multiplying,
$$\prod_{j=1}^{p-1} (ja) = a^{p-1} (p-1)! \equiv (p-1)! \pmod p.$$
Every factor of $(p-1)!$ is coprime to $p$, so $\gcd((p-1)!, p) = 1$ and we may cancel: $a^{p-1} \equiv 1 \pmod p$. $\blacksquare$
--- explanation
The two places primality is used are both Euclid's Theorem (no zero divisors, and the coprimality that justifies cancelling).
:::

::: q mcq d2 id=qmfl-21 sec=9 kind=detail
Which statement about 341 is correct?
- [ ] 341 is prime, because $2^{340} \equiv 1 \pmod{341}$.
- [x] 341 is composite; it passes the Fermat test to base 2 but fails it to base 3.
- [ ] 341 is a Carmichael number.
- [ ] 341 fails the Fermat test to base 2.
--- explanation
$341 = 11 \times 31$, and $2^{340} \equiv 1$ but $3^{340} \equiv 56 \pmod{341}$. Passing a Fermat test proves nothing (the converse of Fermat is false). It is not a Carmichael number because base 3 exposes it; the smallest Carmichael number is 561.
:::

::: q numeric d1 id=qmfl-22 sec=9 kind=detail answer=561 tol=0
What is the smallest Carmichael number?
--- explanation
$561 = 3 \times 11 \times 17$; 560 is divisible by 2, 10 and 16, so $a^{560} \equiv 1$ modulo 561 for every $a$ coprime to 561.
:::

::: q numeric d2 id=qmfl-23 sec=9 answer=8 tol=0
Use $a^{-1} \equiv a^{p-2} \pmod p$ to find the inverse of 5 modulo 13, as an element of $\{0, \dots, 12\}$.
--- explanation
$5^{11} \bmod 13$: $5^2 = 25 \equiv -1$, so $5^{11} = (5^2)^5 \cdot 5 \equiv (-1)^5 \cdot 5 = -5 \equiv 8$. Check: $5 \times 8 = 40 = 3 \times 13 + 1$.
:::

::: q written d3 id=qmfl-24 sec=9 marks=5
Prove that $2730 \mid n^{13} - n$ for every integer $n$. (You may use $2730 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 13$.)
--- markscheme
- B1 Notes that it suffices to show each of the distinct primes 2, 3, 5, 7, 13 divides $n^{13} - n$, and justifies combining them (distinct primes, Euclid's Theorem).
- M1 For $p = 13$, uses Fermat form 1 directly.
- M1 For $p \in \{2, 3, 5, 7\}$, observes $(p - 1) \mid 12$.
- A1 Handles $p \mid n$ (both sides $\equiv 0$) and $p \nmid n$ ($n^{12} = (n^{p-1})^{12/(p-1)} \equiv 1$, so $n^{13} \equiv n$).
- A1 Concludes $2730 \mid n^{13} - n$.
--- model
Let $N = n^{13} - n$. For $p = 13$, Fermat form 1 gives $n^{13} \equiv n$, so $13 \mid N$. For $p \in \{2, 3, 5, 7\}$, $p - 1 \in \{1, 2, 4, 6\}$ divides 12. If $p \mid n$ then $n^{13} \equiv 0 \equiv n \pmod p$. If $p \nmid n$ then by Fermat $n^{p-1} \equiv 1$, so $n^{12} = (n^{p-1})^{12/(p-1)} \equiv 1$ and $n^{13} \equiv n \pmod p$. So each of 2, 3, 5, 7, 13 divides $N$. These are distinct primes, so by repeated use of Euclid's Theorem (as in worked example 4) their product 2730 divides $N$. $\blacksquare$
--- explanation
The structure is Korselt's criterion again: $p - 1$ divides $13 - 1$ for each prime $p$ in the modulus.
:::

::: q mcq d2 id=qmfl-25 sec=10
A Tripos question asks for $5^{10^{6}} \bmod 7$. What is the best first step?
- [ ] Compute $10^6 \bmod 7$ and use that as the exponent.
- [x] Note that 7 is prime and $7 \nmid 5$, and reduce the exponent $10^6$ modulo 6.
- [ ] Multiply 5 by itself repeatedly, reducing modulo 7 each time.
- [ ] Use the Freshman's Dream on $(2 + 3)^{10^6}$.
--- explanation
By Fermat, $5^6 \equiv 1 \pmod 7$, so exponents reduce modulo 6: $10^6 \equiv 4^6 \equiv 4 \pmod 6$, giving $5^{10^6} \equiv 5^4 = 625 \equiv 2$. Reducing the exponent modulo 7 is the classic error; repeated multiplication takes a million steps; the Freshman's Dream applies to $p$-th powers, not to this exponent.
:::
