---
id: cam1.discrete-mathematics.rsa-and-diffie-hellman
title: RSA and Diffie-Hellman
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Explain the key distribution problem and why public-key cryptography needs functions that are easy to compute but hard to invert.
- Define the order of an element modulo a prime, a generator (primitive root) and the discrete logarithm, and prove that every order divides $p - 1$.
- Carry out the Diffie-Hellman key exchange by hand and in OCaml, prove that both parties obtain the same key, and explain the man-in-the-middle attack.
- Prove that exponentiation modulo a prime with $\gcd(e, p - 1) = 1$ can be undone by a second exponentiation, and use this in the "two padlocks" exchange presented in the Cambridge notes.
- Prove that RSA decryption inverts encryption for **every** message, including messages sharing a factor with the modulus.
- Generate RSA keys, encrypt, decrypt and sign with small numbers, and explain why RSA is believed secure, why textbook RSA is not used as it stands, and what quantum computers change.

# Prerequisites
- Modular arithmetic and Fermat's Little Theorem (the previous lesson): congruences, $\mathbb{Z}_m$, inverses, repeated squaring, and $a^{p-1} \equiv 1 \pmod p$ for $p \nmid a$.
- The Extended Euclid's Algorithm, which computes $s, t$ with $sm + tn = \gcd(m, n)$.
- Euclid's Theorem: a prime dividing a product divides one of the factors.
- Reading simple OCaml.

# Why public-key cryptography matters
Suppose Alice wants to send Bob a secret over the internet, which we must assume is read by an eavesdropper, traditionally called Eve. For thousands of years the only answer was a **shared secret key**: Alice and Bob agree a key in private, and then use a cipher that only someone with the key can undo. This is **symmetric** cryptography (modern examples are AES and ChaCha20), and it is fast and secure. But it has a chicken-and-egg problem: to set up a secret channel you first need a secret channel. A bank cannot send a courier with a key to every customer before they visit its website, and with $N$ people who all want to talk privately you need about $N^2/2$ keys. This is the **key distribution problem**.

In 1976 Whitfield Diffie and Martin Hellman published *New Directions in Cryptography*, which showed that two people who have never met can agree a shared secret by talking entirely in public. A year later Ron Rivest, Adi Shamir and Leonard Adleman found **RSA**, which goes further: anyone can publish an encryption key, and only the owner of a matching private key can decrypt. (Both ideas had been found a few years earlier at GCHQ by James Ellis, Clifford Cocks and Malcolm Williamson, but that work stayed secret until 1997.)

Both systems rest on one mathematical idea: an operation that is **easy to compute but believed hard to undo**.

- Diffie-Hellman uses exponentiation modulo a prime: computing $g^x \bmod p$ takes about $2 \log_2 x$ multiplications by repeated squaring, but recovering $x$ from $g^x \bmod p$ (the **discrete logarithm**) has no known efficient algorithm.
- RSA uses multiplication of primes: computing $n = pq$ is one multiplication, but recovering $p$ and $q$ from $n$ (**factoring**) has no known efficient algorithm. Knowing $p$ and $q$ is a **trapdoor** that makes decryption easy.

In the Cambridge Part IA Discrete Mathematics course, "The Diffie-Hellman cryptographic method" is the culmination of the Numbers part of the syllabus: it is where Euclid's algorithm, inverses and Fermat's Little Theorem are put to work, and the lecture notes close the topic with the lemma that makes RSA decrypt correctly. Questions in Paper 2 ask you to run these protocols, to prove the lemmas that make them work, and to reason about what an attacker can and cannot do. These are also the first algorithms of a lifetime in computer science whose correctness is a theorem, not a test result.

Pause and predict: Alice and Bob must agree on a secret number. Every message they send is read by Eve. Is this possible at all? Before reading on, try to think what kind of operation would make it possible.

# One-way functions and the discrete logarithm
Throughout this section $p$ is a prime and $a$ is an integer not divisible by $p$.

## Orders
By Fermat's Little Theorem, $a^{p-1} \equiv 1 \pmod p$, so some positive power of $a$ is 1. The smallest one is special.

**Definition.** The **order** of $a$ modulo $p$, written $\mathrm{ord}_p(a)$, is the least positive integer $d$ with $a^d \equiv 1 \pmod p$.

Modulo 7 the powers of 2 are $2, 4, 1, 2, 4, 1$, so $\mathrm{ord}_7(2) = 3$. The powers of 3 are $3, 2, 6, 4, 5, 1$, so $\mathrm{ord}_7(3) = 6$. In OCaml, with `md` and `power_mod` as in the previous lesson:

```ocaml
# let order g p =
    let rec go k x = if x = 1 then k else go (k + 1) (x * g mod p) in
    go 1 (md g p);;
val order : int -> int -> int = <fun>
# List.map (fun g -> order g 7) [1; 2; 3; 4; 5; 6];;
- : int list = [1; 3; 6; 3; 6; 2]
```

Every order in the list divides 6. That is not a coincidence.

**Proposition.** $a^k \equiv 1 \pmod p$ if and only if $\mathrm{ord}_p(a) \mid k$. In particular $\mathrm{ord}_p(a) \mid p - 1$.

*Proof.* Let $d = \mathrm{ord}_p(a)$. If $k = qd$ then $a^k = (a^d)^q \equiv 1$. Conversely, suppose $a^k \equiv 1$ with $k \geq 0$, and divide: $k = qd + r$ with $0 \leq r < d$. Then $1 \equiv a^k = (a^d)^q a^r \equiv a^r$. Since $r < d$ and $d$ is the *least* positive exponent giving 1, $r$ cannot be positive, so $r = 0$ and $d \mid k$. Finally, Fermat gives $a^{p-1} \equiv 1$, so $d \mid p - 1$. $\blacksquare$

The same argument shows that the powers of $a$ repeat with period exactly $d$: $a^j \equiv a^k$ if and only if $j \equiv k \pmod d$ (multiply by the inverse of $a^{\min(j,k)}$).

## Generators
**Definition.** $g$ is a **generator** (or **primitive root**) modulo $p$ if $\mathrm{ord}_p(g) = p - 1$. Then the powers $g^0, g^1, \dots, g^{p-2}$ are distinct (by the period remark) and nonzero, so they are all of $1, 2, \dots, p - 1$ in some order.

Modulo 7, 3 and 5 are generators; 2, 4 and 6 are not. It is a theorem (beyond Part IA, proved in group theory courses) that **every prime has a generator**, and in fact exactly $\varphi(p-1)$ of them. Modulo 47, for example, the generators include 5, 10, 11 and 13, and there are $\varphi(46) = 22$ of them; but 2 has order 23, so its powers reach only half of the nonzero residues.

```ocaml
# order 5 47;;
- : int = 46
# order 2 47;;
- : int = 23
```

## The discrete logarithm
If $g$ is a generator modulo $p$, then every $h \not\equiv 0$ can be written $h \equiv g^x$ for exactly one $x \in \{0, \dots, p-2\}$. That $x$ is the **discrete logarithm** of $h$ to base $g$.

The forward direction, $x \mapsto g^x \bmod p$, is fast: repeated squaring. The backward direction is the problem. The obvious algorithm tries $x = 0, 1, 2, \dots$:

```ocaml
# let dlog g h p =
    let rec go x acc =
      if acc = h then x
      else if x >= p then failwith "no logarithm"
      else go (x + 1) (acc * g mod p) in
    go 0 1;;
val dlog : int -> int -> int -> int = <fun>
# dlog 5 10 47;;
- : int = 19
```

This takes up to $p - 1$ steps. For a prime of 2048 bits that is about $2^{2048} \approx 10^{616}$ steps, against roughly $10^{80}$ atoms in the observable universe. Cleverer algorithms exist (baby-step giant-step takes about $\sqrt p$ steps, and the number field sieve is subexponential), but none is polynomial in the number of digits of $p$ on an ordinary computer. A function that is easy to compute but (as far as anyone knows) infeasible to invert is called a **one-way function**. Nobody has proved that one-way functions exist; proving it would in particular show that $\mathrm{P} \neq \mathrm{NP}$. Modern cryptography is built on carefully studied **assumptions**, and you should always say "believed hard", not "hard".

Why is the backward direction so different from the ordinary logarithm? Because the ordinary exponential $2^x$ is **monotonic**: if $2^x$ is too big, $x$ is too big, so you can home in on $x$ by bisection. Modular exponentiation scrambles the order completely: modulo 47, $5^{18} \equiv 2$, $5^{19} \equiv 10$, $5^{20} \equiv 3$. Knowing that a guess was "close" tells you nothing. This is the hardest idea in the lesson, and the visual below shows it in numbers.

::: viz plot x=16:4096 y=0:400 | The cost of three computations on numbers of $x$ bits, plotted as the number of decimal digits in the operation count (so a height of 300 means about $10^{300}$ operations). The flat curve is repeated squaring, about $2x$ multiplications. The steep straight line is trial division, about $2^{x/2}$ divisions. The middle curve is the heuristic running time $e^{1.923 (\ln n)^{1/3} (\ln \ln n)^{2/3}}$ of the number field sieve, the best known classical method for factoring and for discrete logarithms, ignoring lower-order terms, so it is only a rough guide. Move along to $x = 2048$: squaring needs about $10^{3.6}$ operations, the sieve about $10^{35}$ (roughly $2^{117}$), and trial division about $10^{308}$. That gap between the bottom curve and the others is the whole of public-key cryptography.
y = ln(2*x)/ln(10)
y2 = x*ln(2)/(2*ln(10))
y3 = 1.923*(x*ln(2))^(1/3)*(ln(x*ln(2)))^(2/3)/ln(10)
:::

# The Diffie-Hellman key exchange
Here is the answer to the opening prediction. Alice and Bob publicly agree a large prime $p$ and a generator $g$ (these can be published in a standard and reused by everyone).

1. Alice picks a secret random $a$ and sends $A = g^a \bmod p$ to Bob.
2. Bob picks a secret random $b$ and sends $B = g^b \bmod p$ to Alice.
3. Alice computes $K = B^a \bmod p$; Bob computes $K' = A^b \bmod p$.

**Theorem.** $K = K'$.

*Proof.* Since congruence respects powers, $B^a \equiv (g^b)^a = g^{ab} = (g^a)^b \equiv A^b \pmod p$. Both $K$ and $K'$ are reduced remainders, so they are equal. $\blacksquare$

The proof is one line: the whole trick is that exponentiation **commutes**, $(g^a)^b = (g^b)^a$. Eve sees $p$, $g$, $A$ and $B$. To find $K = g^{ab}$ she apparently needs $a$ or $b$, which means solving a discrete logarithm. The assumption that $g^{ab}$ cannot be computed from $g$, $g^a$ and $g^b$ is called the **(computational) Diffie-Hellman assumption**. It is at least as strong as the hardness of discrete logarithms (if you can take logarithms you can break Diffie-Hellman), and it is not known to be equivalent.

The shared $K$ is then used as (or hashed into) the key for a fast symmetric cipher. Diffie-Hellman does not encrypt anything itself; it **agrees a key**.

::: viz steps | Diffie-Hellman with $p = 47$ and generator $g = 5$. Alice's secret is $a = 19$ and Bob's is $b = 33$. Step through, and before each reveal decide who can compute the next value and who cannot. Notice that Eve, who sees every line marked "public", never sees 19, 33 or the key.
**Public setup.** $p = 47$, $g = 5$. (5 has order 46 modulo 47, so it is a generator.)
--- step
**Alice (secret $a = 19$).** Computes $A = 5^{19} \bmod 47 = 10$ and sends it. Public: $A = 10$.
--- step
**Bob (secret $b = 33$).** Computes $B = 5^{33} \bmod 47 = 35$ and sends it. Public: $B = 35$.
--- step
**Alice.** Computes $K = B^a = 35^{19} \bmod 47 = 26$.
--- step
**Bob.** Computes $K = A^b = 10^{33} \bmod 47 = 26$. The same key, because both equal $5^{19 \cdot 33} \bmod 47$.
--- step
**Eve.** Knows $47, 5, 10, 35$. To get 26 she must, as far as anyone knows, find 19 from $5^{19} \equiv 10$ (or 33 from $5^{33} \equiv 35$). Here `dlog 5 10 47` does that in 19 steps; for a 2048-bit prime no known method is feasible.
:::

In OCaml the whole exchange is three calls to `power_mod`:

```ocaml
# let alice_public = power_mod 5 19 47;;
val alice_public : int = 10
# let bob_public = power_mod 5 33 47;;
val bob_public : int = 35
# power_mod bob_public 19 47, power_mod alice_public 33 47;;
- : int * int = (26, 26)
```

## Why a generator?
The protocol works (the keys agree) for *any* $g$. The generator is about **security**. If $g$ has small order $d$, then $g^{ab}$ can take only $d$ values, and Eve can simply try them all. With $g = 2$ modulo 47, only 23 values are possible. In practice one uses a **safe prime** $p = 2q + 1$ with $q$ also prime (47 $= 2 \cdot 23 + 1$ is one) and a $g$ whose order is the large prime $q$, so the key ranges over $q$ values and there are no small subgroups for an attacker to exploit.

Pause and predict: Eve cannot compute the key. But suppose Eve can not only read messages but also intercept them and send her own. Can she defeat the protocol?

# Attacks and parameters for Diffie-Hellman
## The man-in-the-middle attack
Diffie-Hellman, as described, has no way to tell **who** sent $A$ or $B$. An active attacker, Mallory, sits between Alice and Bob, picks her own secret $m$, and does the following.

- She intercepts Alice's $A$ and sends Bob $M = g^m$ instead.
- She intercepts Bob's $B$ and sends Alice the same $M$.
- Alice computes $M^a = g^{am}$; Mallory computes $A^m = g^{am}$ too. They share a key.
- Bob computes $M^b = g^{bm}$; Mallory computes $B^m = g^{bm}$. They share another key.

Now Mallory decrypts everything Alice sends, reads or alters it, and re-encrypts it for Bob. Neither notices. With $p = 47$, $g = 5$ and Mallory's $m = 7$ (so $M = 5^7 \bmod 47 = 11$): Alice's key becomes $11^{19} \bmod 47 = 45$, which Mallory also gets as $10^7 \bmod 47 = 45$; Bob's key becomes $11^{33} \bmod 47 = 5$, which Mallory gets as $35^7 \bmod 47 = 5$.

```ocaml
# power_mod 11 19 47, power_mod 11 33 47;;
- : int * int = (45, 5)
# power_mod 10 7 47, power_mod 35 7 47;;
- : int * int = (45, 5)
```

The lesson is that **key agreement must be authenticated**. In practice (for instance in TLS, the protocol behind `https`), the server signs its Diffie-Hellman value with a digital signature, typically RSA or an elliptic-curve signature, and the client checks the signature against a certificate. Diffie-Hellman gives secrecy against eavesdroppers; signatures give authenticity against impostors. You need both.

::: viz svg | The man-in-the-middle attack. Alice and Bob each believe they are talking to the other, but each has agreed a different key with Mallory, who relays and can rewrite every message. Notice which arrows Mallory replaces: she never needs to solve a discrete logarithm, because she chooses her own secret $m$.
<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="10" y="70" width="80" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="50" y="93" text-anchor="middle">Alice</text><text x="50" y="110" text-anchor="middle">secret a</text>
<rect x="130" y="70" width="80" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>
<text x="170" y="93" text-anchor="middle">Mallory</text><text x="170" y="110" text-anchor="middle">secret m</text>
<rect x="250" y="70" width="80" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="290" y="93" text-anchor="middle">Bob</text><text x="290" y="110" text-anchor="middle">secret b</text>
<line x1="90" y1="82" x2="128" y2="82" stroke="currentColor" stroke-width="1.5"/><polygon points="128,78 136,82 128,86"/>
<text x="110" y="62" text-anchor="middle">g^a</text>
<line x1="132" y1="108" x2="94" y2="108" stroke="currentColor" stroke-width="1.5"/><polygon points="94,104 86,108 94,112"/>
<text x="110" y="136" text-anchor="middle">g^m</text>
<line x1="210" y1="82" x2="248" y2="82" stroke="currentColor" stroke-width="1.5"/><polygon points="248,78 256,82 248,86"/>
<text x="230" y="62" text-anchor="middle">g^m</text>
<line x1="252" y1="108" x2="214" y2="108" stroke="currentColor" stroke-width="1.5"/><polygon points="214,104 206,108 214,112"/>
<text x="230" y="136" text-anchor="middle">g^b</text>
<text x="90" y="170" text-anchor="middle">key g^(am)</text><text x="250" y="170" text-anchor="middle">key g^(bm)</text>
<text x="170" y="192" text-anchor="middle">Mallory knows both keys</text>
</svg>
:::

## Choosing the parameters
- **Size.** The prime must be large enough that the number field sieve is infeasible: 2048 bits is the usual minimum today, 3072 bits for long-term security.
- **Fresh secrets.** $a$ and $b$ must be chosen uniformly at random and used once (**ephemeral** Diffie-Hellman). Then even if a server's long-term signing key is stolen later, past session keys cannot be recovered. This property is called **forward secrecy**, and it is why modern TLS uses ephemeral Diffie-Hellman for key agreement.
- **Elliptic curves.** The same protocol works in any setting where "exponentiation" is easy and "logarithm" is hard. On elliptic curves the best known attacks are much slower, so a 256-bit curve gives security comparable to a 3072-bit prime. Most Diffie-Hellman on the internet today is elliptic-curve Diffie-Hellman (for example X25519).

# Exponentiation ciphers modulo a prime
The Cambridge notes present the Diffie-Hellman method through a cipher built directly from Fermat's Little Theorem, and close with a lemma that is the heart of RSA. We follow that route, because it shows exactly why decryption works.

**Lemma (undoing a power modulo a prime).** Let $p$ be prime and let $e$ be a positive integer with $\gcd(e, p - 1) = 1$. Let $d$ be a positive integer with $ed \equiv 1 \pmod{p - 1}$ (it exists, and extended Euclid finds it). Then for every integer $k$,
$$(k^e)^d \equiv k \pmod p.$$

*Proof.* Since $ed \equiv 1 \pmod{p-1}$ and $ed \geq 1$, write $ed = 1 + t(p - 1)$ with $t \geq 0$. If $p \mid k$, both sides are $\equiv 0$. Otherwise, Fermat gives $k^{p-1} \equiv 1$, so
$$(k^e)^d = k^{ed} = k \cdot (k^{p-1})^t \equiv k \cdot 1^t = k \pmod p. \qquad \blacksquare$$

So "raise to the power $e$ modulo $p$" is a cipher, and "raise to the power $d$" is its decryption. The condition $\gcd(e, p - 1) = 1$ is exactly what makes $e$ invertible modulo $p - 1$; this is the precise sense in which **exponents live modulo $p - 1$**. With $p = 101$, $e = 3$ works ($\gcd(3, 100) = 1$, and $d = 67$ since $3 \times 67 = 201 = 2 \times 100 + 1$), but $e = 5$ does not, because $\gcd(5, 100) = 5$, and indeed $k \mapsto k^5$ is not one-to-one modulo 101.

This cipher is **not** public-key: anyone who knows $e$ and $p$ can compute $d$ by extended Euclid on $e$ and $p - 1$, which is easy. Its value is that ciphers with different exponents **commute**, $(k^{e_A})^{e_B} = (k^{e_B})^{e_A}$, exactly as in Diffie-Hellman.

## The two padlocks
Imagine sending a box through the post that thieves open unless it is locked. Alice puts a message in the box, locks it with her padlock and posts it. Bob cannot open it, but he adds his own padlock and posts it back. Alice removes her padlock (Bob's is still on) and posts it again. Bob removes his padlock and reads the message. No key was ever sent.

The Cambridge notes describe this exchange with exponentiation ciphers (it is also known as Shamir's three-pass protocol). Alice and Bob share a public prime $p$. Each chooses a private pair $(e, d)$ with $ed \equiv 1 \pmod{p-1}$: Alice $(e_A, d_A)$, Bob $(e_B, d_B)$. To send $k$:

1. Alice sends $x_1 = k^{e_A} \bmod p$.
2. Bob sends $x_2 = x_1^{e_B} \bmod p$.
3. Alice sends $x_3 = x_2^{d_A} \bmod p$.
4. Bob computes $x_3^{d_B} \bmod p$, which is $k$.

*Why step 4 gives $k$.* $x_3 \equiv k^{e_A e_B d_A} = (k^{e_A d_A})^{e_B} \equiv k^{e_B}$ by the lemma (for Alice's pair). Then $x_3^{d_B} \equiv (k^{e_B})^{d_B} \equiv k$ by the lemma again (for Bob's pair). Since $0 \leq k < p$, the reduced result is $k$ itself.

::: viz steps | The two-padlock exchange with $p = 101$, Alice's pair $(e_A, d_A) = (3, 67)$ and Bob's pair $(e_B, d_B) = (7, 43)$, sending the message $k = 42$. Step through and, at each line, say whose "padlocks" are on the box. Notice that every number sent is public, yet none of them is 42 until Bob's last private step.
**Check the pairs.** $3 \times 67 = 201 = 2 \times 100 + 1$ and $7 \times 43 = 301 = 3 \times 100 + 1$, so both are $\equiv 1 \pmod{100}$.
--- step
**Alice locks.** $x_1 = 42^3 \bmod 101 = 55$. On the box: Alice's lock.
--- step
**Bob adds his lock.** $x_2 = 55^7 \bmod 101 = 94$. On the box: both locks, $42^{3 \cdot 7}$.
--- step
**Alice removes hers.** $x_3 = 94^{67} \bmod 101 = 93$. On the box: Bob's lock only, since $42^{3 \cdot 7 \cdot 67} \equiv 42^7$.
--- step
**Bob removes his.** $93^{43} \bmod 101 = 42$. The message arrives, and no key ever crossed the channel.
:::

```ocaml
# power_mod 42 3 101, power_mod 55 7 101, power_mod 94 67 101, power_mod 93 43 101;;
- : int * int * int * int = (55, 94, 93, 42)
```

**Its security, and its weakness.** Eve sees $x_1 = k^{e_A}$, $x_2 = k^{e_A e_B}$ and $x_3 = k^{e_B}$. Going from $x_1$ to $x_2$ means finding $e_B$ from $y$ and $y^{e_B}$, a discrete logarithm problem, so a passive Eve is stuck. But like Diffie-Hellman, the exchange is wide open to an active man in the middle, who can play Bob to Alice. It also costs three messages per secret. That is why in practice one agrees a key once (by Diffie-Hellman) and then uses a fast symmetric cipher.

# Euler's totient and the RSA lemma
The exponentiation cipher modulo a prime fails as public-key cryptography because $p - 1$ is public, so $d$ can be computed from $e$. RSA's insight is to work modulo $n = pq$, where the number that plays the role of $p - 1$ is $(p-1)(q-1)$, and that can be computed only by someone who knows the factors.

## Euler's totient
**Definition.** For $n \geq 1$, **Euler's totient** $\varphi(n)$ is the number of integers in $\{1, \dots, n\}$ coprime to $n$, that is, the number of units of $\mathbb{Z}_n$.

For a prime, $\varphi(p) = p - 1$. For a product of two distinct primes:

**Proposition.** If $p \neq q$ are primes then $\varphi(pq) = (p - 1)(q - 1)$.

*Proof.* Among $1, \dots, pq$, a number fails to be coprime to $pq$ exactly when it is divisible by $p$ or by $q$ (by Euclid's Theorem, these are the only primes that can be shared). The multiples of $p$ are $p, 2p, \dots, qp$: there are $q$ of them. The multiples of $q$ number $p$. The only number divisible by both is $pq$ itself (a common multiple of distinct primes is a multiple of $pq$). By inclusion-exclusion, $pq - q - p + 1 = (p-1)(q-1)$ numbers remain. $\blacksquare$

For $n = 55 = 5 \times 11$, $\varphi(55) = 4 \times 10 = 40$. Euler's theorem (from the previous lesson) says $a^{\varphi(n)} \equiv 1 \pmod n$ whenever $\gcd(a, n) = 1$. But RSA needs a statement for **every** message, including those that share a factor with $n$, and the Cambridge notes prove exactly that.

## The RSA lemma
**Lemma (encryption and decryption in RSA).** Let $p$ and $q$ be distinct primes, $n = pq$, and let $e, d$ be positive integers with $ed \equiv 1 \pmod{(p-1)(q-1)}$. Then for every integer $k$,
$$(k^e)^d \equiv k \pmod n.$$

*Proof.* Write $ed = 1 + t(p-1)(q-1)$ with $t \geq 0$ (possible since $ed \geq 1$).

*Modulo $p$.* If $p \mid k$, both $k^{ed}$ and $k$ are $\equiv 0 \pmod p$. Otherwise, by Fermat, $k^{p-1} \equiv 1 \pmod p$, so
$$k^{ed} = k \cdot \left(k^{p-1}\right)^{t(q-1)} \equiv k \pmod p.$$
Either way $p \mid k^{ed} - k$.

*Modulo $q$.* The same argument with the roles of $p$ and $q$ swapped gives $q \mid k^{ed} - k$.

*Combine.* Write $k^{ed} - k = p\,r$. Since $q \mid p\,r$ and $q \nmid p$ (distinct primes), Euclid's Theorem gives $q \mid r$, so $pq \mid k^{ed} - k$. $\blacksquare$

Look at how little this uses: Fermat's Little Theorem twice, and Euclid's Theorem once. It is the prime-modulus lemma of the previous section run for two primes at once, and glued together. Notice also that the proof never needed $\gcd(k, n) = 1$: that is why it is better than quoting Euler's theorem, which would leave out the messages divisible by $p$ or $q$. Such messages are astronomically rare for real key sizes (a random message is divisible by $p$ with probability $1/p$), but a correctness theorem must cover every case.

Pause and predict: in the lemma, which hypothesis would break the proof if $p = q$? (Try $n = 9$, $e = d = 5$, so that $ed = 25 \equiv 1 \pmod{4}$, with $k = 3$.)

The answer: with $p = q$ the "combine" step fails, because from $p \mid k^{ed} - k$ twice you cannot conclude $p^2 \mid k^{ed} - k$. Indeed $3^{25} \equiv 0 \pmod 9$, not 3. Distinctness of the primes is essential.

# RSA
## Key generation
Bob does this once.

1. Choose two large distinct primes $p$ and $q$ at random (in practice each of 1024 bits or more, found by testing random odd numbers with the Miller-Rabin test).
2. Compute $n = pq$ and $\varphi = (p - 1)(q - 1)$.
3. Choose $e$ with $1 < e < \varphi$ and $\gcd(e, \varphi) = 1$. (In practice $e = 65537 = 2^{16} + 1$, which is prime and makes encryption fast.)
4. Compute $d = e^{-1} \bmod \varphi$ by extended Euclid.
5. Publish the **public key** $(n, e)$. Keep the **private key** $d$ (and destroy or guard $p$, $q$ and $\varphi$).

## Encryption and decryption
A message is encoded as an integer $k$ with $0 \leq k < n$.

- **Encrypt** (anyone, using the public key): $c = k^e \bmod n$.
- **Decrypt** (Bob, using $d$): $k = c^d \bmod n$.

By the RSA lemma, $c^d \equiv (k^e)^d \equiv k \pmod n$, and since $0 \leq k < n$, the reduced value is $k$ itself. That is the whole correctness proof.

## A small example in full
Take $p = 5$, $q = 11$. Then $n = 55$ and $\varphi = 4 \times 10 = 40$. Choose $e = 3$, which is coprime to 40. Since $3 \times 27 = 81 = 2 \times 40 + 1$, $d = 27$. To send $k = 7$: $c = 7^3 = 343 = 6 \times 55 + 13$, so $c = 13$. Bob computes $13^{27} \bmod 55 = 7$. With such a small modulus there are oddities: $10^3 = 1000 = 18 \times 55 + 10$, so the message 10 encrypts to itself. In fact nine messages modulo 55 are unchanged by encryption ($0, 1, 10, 11, 21, 34, 44, 45, 54$). For large random keys such fixed points are a vanishing fraction, but they are a reminder that textbook RSA hides nothing about some messages.

## Signatures
RSA runs backwards too. To **sign** a message (in practice, a hash $h$ of it), Bob computes $s = h^d \bmod n$. Anyone can **verify** by checking $s^e \equiv h \pmod n$; this works because $(h^d)^e = h^{de} \equiv h$ by the same lemma ($ed = de$). Only the holder of $d$ could have produced $s$, so the signature authenticates Bob. Signatures are what defeat the man-in-the-middle attack on Diffie-Hellman.

::: viz steps | RSA key generation, encryption and decryption with $p = 43$, $q = 59$ and $e = 13$. Step through and predict each number before it appears. Notice where each private quantity is used: $\varphi$ only once, to find $d$, and $d$ only to decrypt.
**Modulus.** $n = 43 \times 59 = 2537$ and $\varphi = 42 \times 58 = 2436$. Publish $n$; keep $\varphi$ secret.
--- step
**Public exponent.** $e = 13$. Check $\gcd(13, 2436) = 1$ by Euclid: $2436 = 187 \cdot 13 + 5$, $13 = 2 \cdot 5 + 3$, $5 = 1 \cdot 3 + 2$, $3 = 1 \cdot 2 + 1$.
--- step
**Private exponent.** Back-substitute: $1 = 3 - 2 = 2 \cdot 3 - 5 = 2 \cdot 13 - 5 \cdot 5 = 937 \cdot 13 - 5 \cdot 2436$. So $d = 937$. Check: $13 \times 937 = 12181 = 5 \times 2436 + 1$.
--- step
**Encrypt.** The message $k = 2026$ becomes $c = 2026^{13} \bmod 2537 = 1796$.
--- step
**Decrypt.** $1796^{937} \bmod 2537 = 2026$. Since $937 = 1110101001_2$ has 10 binary digits and six 1s, repeated squaring needs only 16 multiplications for this, not 936.
:::

# Why RSA is believed secure, and how it is really used
## What an attacker would need
Eve knows $n$, $e$ and $c$. Consider her options.

- **Factor $n$.** Then she computes $\varphi$ and $d$ exactly as Bob did. For a 2048-bit $n$ the number field sieve is estimated at around $2^{112}$ to $2^{117}$ operations, far beyond reach. The largest RSA challenge number publicly factored, RSA-250, has 829 bits.
- **Find $\varphi(n)$ without factoring.** This is no easier: from $n$ and $\varphi$ you get $p + q = n - \varphi + 1$, and $p, q$ are the roots of $x^2 - (p + q)x + n = 0$. (Worked example 5 does this.) So computing $\varphi(n)$ is equivalent to factoring.
- **Find $d$ without $\varphi$.** Also equivalent to factoring: there is a randomised algorithm that factors $n$ given any $e, d$ pair (beyond this course).
- **Take $e$-th roots modulo $n$ directly.** This is the **RSA problem**. No method is known that avoids factoring, but nor is it proved equivalent to factoring.

So RSA's security rests on the **assumption** that factoring large semiprimes is infeasible, just as Diffie-Hellman rests on discrete logarithms.

## Textbook RSA is not safe as it stands
The scheme above, "textbook RSA", has serious weaknesses that real systems must repair.

- **It is deterministic.** The same message always gives the same ciphertext, so Eve can test guesses: if she suspects the message is "yes" or "no", she encrypts both with the public key and compares.
- **Small messages with small $e$.** If $e = 3$ and $k^3 < n$, then no reduction happens and $c = k^3$ exactly, so Eve takes an ordinary cube root. For example with $n = 47 \times 59 = 2773$ (for which $e = 3$ is a valid exponent, since $\gcd(3, 46 \times 58) = 1$), the message $k = 12$ gives $c = 1728 = 12^3$, and $\sqrt[3]{1728} = 12$.
- **It is malleable.** $(k_1 k_2)^e = k_1^e k_2^e$, so anyone can multiply a ciphertext by $x^e$ to turn the hidden message $k$ into $xk$ without knowing $k$.
- **Shared moduli are fatal.** The stretch problem shows that one message encrypted under the same $n$ with two coprime exponents can be read by anyone.

The cure is **padding**: before encrypting, the message is combined with fresh randomness in a carefully designed way (the standard is OAEP), and signatures use a randomised scheme (PSS). Never implement RSA from this lesson for real use; use a vetted library.

## RSA in today's internet, and the quantum threat
In practice RSA is rarely used to encrypt data. Its main use today is **signatures**, for example in the certificates that prove a website's identity; the key itself is agreed by ephemeral (elliptic-curve) Diffie-Hellman.

Both RSA and Diffie-Hellman would fall to a large quantum computer: **Shor's algorithm** (1994) factors and computes discrete logarithms in polynomial time on a quantum computer. No such machine exists yet, but data recorded today could be decrypted later. In 2024 NIST published post-quantum standards built on different mathematics (ML-KEM for key establishment, ML-DSA and SLH-DSA for signatures), and in 2026 it finalised a timetable under which quantum-vulnerable public-key methods, including RSA and Diffie-Hellman, are deprecated after 2030 and disallowed after 2035. The ideas of this lesson (one-way functions, trapdoors, key agreement, correctness proofs) carry straight over to the new schemes.

# Implementing it in OCaml
Everything so far needs three tools: reduction, fast exponentiation and inverses. With `md` and `power_mod` from the previous lesson, extended Euclid is:

```ocaml
# let rec egcd m n =
    if n = 0 then (m, 1, 0)
    else
      let (d, s, t) = egcd n (m mod n) in
      (d, t, s - (m / n) * t);;
val egcd : int -> int -> int * int * int = <fun>
# let inverse k m =
    let (d, s, _) = egcd k m in
    if d <> 1 then failwith "not invertible" else md s m;;
val inverse : int -> int -> int = <fun>
# inverse 13 2436;;
- : int = 937
# inverse 4 10;;
Exception: Failure "not invertible".
```

The invariant of `egcd m n = (d, s, t)` is $d = \gcd(m, n) = s m + t n$. In the recursive case, the call on $(n, m \bmod n)$ returns $d = s' n + t'(m \bmod n)$; substituting $m \bmod n = m - (m / n) n$ gives $d = t' m + (s' - (m/n) t') n$, which is the returned triple. (For negative arguments OCaml's truncating division still satisfies $m = (m/n) n + (m \bmod n)$, so the identity still holds.) `inverse` normalises $s$ into $\{0, \dots, m - 1\}$ with `md`, because $s$ is often negative.

A complete toy RSA is then four lines:

```ocaml
# let make_rsa p q e =
    let n = p * q and phi = (p - 1) * (q - 1) in
    (n, e, inverse e phi);;
val make_rsa : int -> int -> int -> int * int * int = <fun>
# let (n, e, d) = make_rsa 43 59 13;;
val n : int = 2537
val e : int = 13
val d : int = 937
# let encrypt m = power_mod m e n;;
val encrypt : int -> int = <fun>
# let decrypt c = power_mod c d n;;
val decrypt : int -> int = <fun>
# encrypt 2026;;
- : int = 1796
# decrypt 1796;;
- : int = 2026
# List.for_all (fun k -> decrypt (encrypt k) = k) (List.init n (fun i -> i));;
- : bool = true
```

The last line checks the RSA lemma for all 2537 messages, including 0 and the 100 nonzero messages that are multiples of 43 or 59. A test of every case is a nice confirmation, but it is the proof that tells you the same holds for 2048-bit keys, where no test could cover every message.

Signatures are just as short:

```ocaml
# let sign h = power_mod h d n;;
val sign : int -> int = <fun>
# let verify h s = power_mod s e n = h;;
val verify : int -> int -> bool = <fun>
# sign 100;;
- : int = 670
# verify 100 670, verify 101 670;;
- : bool * bool = (true, false)
```

**Limits.** `power_mod` squares numbers below $n$, so with 63-bit integers it is safe only for $n \leq 2^{31}$. Real keys need arbitrary-precision arithmetic: Zarith in OCaml, `BigInteger.modPow` and `modInverse` in Java, or Python's built-in `pow(k, e, n)` and `pow(e, -1, phi)`.

# How the Tripos examines this
Paper 2 questions on this material come in a few forms; here is a method for each.

1. **Run a protocol with small numbers.** Diffie-Hellman, the exponentiation cipher, or RSA key generation, encryption and decryption. Method: lay out who knows what; compute every power by repeated squaring, reducing at each step; reduce exponents modulo $p - 1$ when the modulus is a prime $p$ not dividing the base; **check** by decrypting or recomputing the other party's key.
2. **Prove correctness.** "Show that both parties obtain the same key" (commutativity of exponentiation) or "Prove $(k^e)^d \equiv k \pmod{pq}$" (Fermat modulo each prime, including the case where the prime divides $k$, then combine with Euclid's Theorem). Method: write $ed = 1 + t\cdot(\text{modulus})$ explicitly with $t \geq 0$.
3. **Explain why a hypothesis is needed.** Why $\gcd(e, p - 1) = 1$ (so $d$ exists), why $p \neq q$ (the combine step), why $g$ should have large order (small key space). Method: give a tiny counterexample alongside the reason.
4. **Reason about an attacker.** What Eve learns from public values, the man-in-the-middle attack, why knowing $\varphi(n)$ factors $n$, why textbook RSA is deterministic and malleable. Method: say precisely which problem the attacker would have to solve, and whether it is believed hard.
5. **Write the code.** Fast exponentiation, extended Euclid and inverses in OCaml, with a correctness argument (strong induction) and a cost bound ($O(\log k)$ multiplications).

Precision wins marks here: say "believed infeasible", name the assumption (discrete logarithm, Diffie-Hellman, factoring), and state each theorem with its hypotheses when you use it.

# Worked examples
::: example d1 | Diffie-Hellman by hand
Alice and Bob use $p = 29$ and $g = 2$ (which has order 28). Alice's secret is $a = 5$ and Bob's is $b = 11$. Find the public values and the shared key, and check that both parties agree.
--- solution
**Alice's public value.** $A = 2^5 = 32 \equiv 3 \pmod{29}$.

**Bob's public value.** $2^{10} = 1024 = 35 \times 29 + 9$, so $2^{10} \equiv 9$ and $B = 2^{11} \equiv 18 \pmod{29}$.

**Alice's key.** $K = 18^5$: $18^2 = 324 = 11 \times 29 + 5 \equiv 5$, so $18^4 \equiv 25$ and $18^5 \equiv 25 \times 18 = 450 = 15 \times 29 + 15 \equiv 15$.

**Bob's key.** $K = 3^{11}$: $3^2 = 9$, $3^4 = 81 \equiv 23$, $3^8 \equiv 23^2 = 529 = 18 \times 29 + 7 \equiv 7$. So $3^{11} = 3^8 \cdot 3^2 \cdot 3 \equiv 7 \times 9 \times 3 = 189 = 6 \times 29 + 15 \equiv 15$.

**Shared key: 15.** Both equal $2^{55} \bmod 29$; as a check, $55 \equiv 27 \pmod{28}$ and $2^{27} \equiv 2^{-1} \equiv 15$ (since $2 \times 15 = 30 \equiv 1$).
:::

::: example d2 | RSA by hand, decrypted prime by prime
Bob chooses $p = 13$, $q = 19$, $e = 5$. Find his private exponent $d$. Encrypt $k = 100$, then decrypt the ciphertext by working modulo 13 and modulo 19 separately.
--- solution
**Keys.** $n = 247$, $\varphi = 12 \times 18 = 216$. Euclid: $216 = 43 \times 5 + 1$, so $1 = 216 - 43 \times 5$ and $d \equiv -43 \equiv 173 \pmod{216}$. **Check:** $5 \times 173 = 865 = 4 \times 216 + 1$.

**Encrypt.** $100^2 = 10000 = 40 \times 247 + 120 \equiv 120$; $100^4 \equiv 120^2 = 14400 = 58 \times 247 + 74 \equiv 74$; $100^5 \equiv 74 \times 100 = 7400 = 29 \times 247 + 237 \equiv 237$. So $c = 237$.

**Decrypt modulo 13.** $237 = 18 \times 13 + 3 \equiv 3$. Since $13 \nmid 3$, exponents reduce modulo 12: $173 = 14 \times 12 + 5$. So $c^d \equiv 3^5 = 243 = 18 \times 13 + 9 \equiv 9 \pmod{13}$.

**Decrypt modulo 19.** $237 = 12 \times 19 + 9 \equiv 9$; exponents reduce modulo 18: $173 = 9 \times 18 + 11$. $9^2 = 81 \equiv 5$, $9^4 \equiv 25 \equiv 6$, $9^8 \equiv 36 \equiv 17$, so $9^{11} = 9^8 \cdot 9^2 \cdot 9 \equiv 17 \times 5 \times 9 = 765 = 40 \times 19 + 5 \equiv 5 \pmod{19}$.

**Combine.** We need $x \in \{0, \dots, 246\}$ with $x \equiv 9 \pmod{13}$ and $x \equiv 5 \pmod{19}$. $k = 100$ works: $100 = 7 \times 13 + 9 = 5 \times 19 + 5$. It is the only one, since two such numbers differ by a multiple of both 13 and 19, hence of 247. So decryption returns **100**. (Real RSA implementations decrypt exactly this way, prime by prime, because it is up to about four times faster; the combining step is the Chinese Remainder Theorem.)
:::

::: example d2 | The two-padlock exchange by hand
Alice and Bob share the prime $p = 23$. Alice uses $e_A = 3$ and Bob $e_B = 5$. Find their decryption exponents, then trace the exchange of the message $k = 7$.
--- solution
**Decryption exponents.** Exponents work modulo $p - 1 = 22$. $\gcd(3, 22) = \gcd(5, 22) = 1$. Since $3 \times 15 = 45 = 2 \times 22 + 1$, $d_A = 15$; since $5 \times 9 = 45$, $d_B = 9$.

**Pass 1 (Alice).** $x_1 = 7^3 = 343 = 14 \times 23 + 21 \equiv 21$.

**Pass 2 (Bob).** $x_2 = 21^5$. Use $21 \equiv -2$: $(-2)^5 = -32 \equiv -32 + 46 = 14$. So $x_2 = 14$.

**Pass 3 (Alice).** $x_3 = 14^{15}$. $14^2 = 196 \equiv 12$, $14^4 \equiv 144 \equiv 6$, $14^8 \equiv 36 \equiv 13$. Then $14^{15} = 14^8 \cdot 14^4 \cdot 14^2 \cdot 14 \equiv 13 \times 6 \times 12 \times 14$: $78 \equiv 9$, $9 \times 12 = 108 \equiv 16$, $16 \times 14 = 224 \equiv 17$. So $x_3 = 17$.

**Bob reads.** $17^9$: $17^2 = 289 \equiv 13$, $17^4 \equiv 169 \equiv 8$, $17^8 \equiv 64 \equiv 18$, so $17^9 \equiv 18 \times 17 = 306 = 13 \times 23 + 7 \equiv 7$. The message **7** arrives.

**Why.** $x_3 \equiv 7^{3 \cdot 5 \cdot 15}$ and $3 \times 15 \equiv 1 \pmod{22}$, so $x_3 \equiv 7^5$; then $(7^5)^9 = 7^{45} \equiv 7$ since $45 \equiv 1 \pmod{22}$. Both steps are the lemma on undoing a power modulo a prime.
:::

::: example d3 | Proving RSA correct
Let $p \neq q$ be primes, $n = pq$, and $e, d \geq 1$ with $ed \equiv 1 \pmod{(p-1)(q-1)}$. Prove that $k^{ed} \equiv k \pmod n$ for all integers $k$. Explain where each hypothesis is used.
--- solution
**Set-up.** Since $(p-1)(q-1) \mid ed - 1$ and $ed - 1 \geq 0$, write $ed = 1 + t(p-1)(q-1)$ with $t$ a natural number.

**Claim: $p \mid k^{ed} - k$.** *Case $p \mid k$:* then $p$ divides $k^{ed}$ (as $ed \geq 1$) and $k$, so it divides the difference. *Case $p \nmid k$:* $p$ is prime, so by Fermat's Little Theorem $k^{p-1} \equiv 1 \pmod p$. Then
$$k^{ed} = k \cdot \left(k^{p-1}\right)^{t(q-1)} \equiv k \cdot 1 = k \pmod p.$$

**Claim: $q \mid k^{ed} - k$.** Identical, with $k^{q-1} \equiv 1 \pmod q$ raised to the power $t(p-1)$.

**Combine.** Let $k^{ed} - k = p r$. Then $q \mid p r$. As $p, q$ are distinct primes, $q \nmid p$, so by Euclid's Theorem $q \mid r$. Hence $pq \mid k^{ed} - k$, that is $k^{ed} \equiv k \pmod n$. $\blacksquare$

**Where each hypothesis is used.** Primality of $p$ and $q$: Fermat and Euclid's Theorem. Distinctness: the combine step (with $n = 9$, $e = d = 5$, $k = 3$, we get $3^{25} \equiv 0 \not\equiv 3 \pmod 9$). $ed \equiv 1 \pmod{(p-1)(q-1)}$: to split off one factor of $k$ and leave powers of $k^{p-1}$ and $k^{q-1}$. Positivity of $e, d$: so that $t \geq 0$ and $k^{ed}$ is an integer power.
:::

::: example d3 | Knowing phi(n) factors n
An RSA modulus is $n = 2537$, and a leak reveals $\varphi(n) = 2436$. Find the primes $p$ and $q$, and explain why this shows computing $\varphi(n)$ is as hard as factoring.
--- solution
**Sum of the primes.** $\varphi(n) = (p-1)(q-1) = pq - (p + q) + 1 = n - (p + q) + 1$, so
$$p + q = n - \varphi(n) + 1 = 2537 - 2436 + 1 = 102.$$

**Quadratic.** $p$ and $q$ are the roots of $x^2 - (p+q)x + pq = x^2 - 102x + 2537 = 0$. The discriminant is $102^2 - 4 \times 2537 = 10404 - 10148 = 256 = 16^2$. So
$$x = \frac{102 \pm 16}{2} = 59 \text{ or } 43.$$

**Check.** $43 \times 59 = 2537$ and $42 \times 58 = 2436$.

**Conclusion.** Anyone who can compute $\varphi(n)$ can factor $n$ with a few arithmetic operations and one square root, and anyone who can factor $n$ can compute $\varphi(n) = (p-1)(q-1)$. So the two problems are equally hard, and hiding $\varphi(n)$ is exactly as secure as hiding the factors.
:::

::: stretch | The common modulus attack
A careless organisation gives two employees RSA keys with the **same** modulus $n = 2537$ but different public exponents $e_1 = 13$ and $e_2 = 17$. The same message $k$ is sent to both, and Eve sees $c_1 = 2391$ and $c_2 = 1911$. Show that Eve can recover $k$ without factoring $n$, and find it. Prove in general that if $\gcd(e_1, e_2) = 1$ and $\gcd(c_2, n) = 1$, the attack always succeeds.
--- solution
**Idea.** Since $\gcd(e_1, e_2) = 1$, extended Euclid gives $s, t$ with $s e_1 + t e_2 = 1$. Then
$$c_1^s c_2^t \equiv k^{e_1 s} k^{e_2 t} = k^{s e_1 + t e_2} = k \pmod n,$$
where a negative power means a power of the inverse, which exists because $\gcd(c_2, n) = 1$.

**Coefficients.** $17 = 1 \times 13 + 4$, $13 = 3 \times 4 + 1$, so $1 = 13 - 3 \times 4 = 13 - 3(17 - 13) = 4 \times 13 - 3 \times 17$. So $s = 4$, $t = -3$.

**Inverse of $c_2$.** $\gcd(1911, 2537) = 1$, and extended Euclid gives $1911^{-1} \equiv 77 \pmod{2537}$ (check: $1911 \times 77 = 147147 = 58 \times 2537 + 1$).

**Recover.** $k \equiv c_1^4 \cdot 77^3 \pmod{2537}$, which evaluates to **1234**. Check: $1234^{13} \bmod 2537 = 2391$ and $1234^{17} \bmod 2537 = 1911$.

**General proof.** We need $c_1^s c_2^t \equiv k$ where one of $s, t$ is negative, say $t < 0$. Since $c_2 \equiv k^{e_2}$ and $\gcd(c_2, n) = 1$, also $\gcd(k, n) = 1$, so $k$ is a unit and $k^{-1}$ exists. Then $c_2^{-1} \equiv (k^{e_2})^{-1} = (k^{-1})^{e_2}$, and computing in the units of $\mathbb{Z}_n$, where integer exponent laws hold, $c_1^s (c_2^{-1})^{-t} \equiv k^{e_1 s} (k^{-1})^{-e_2 t} = k^{e_1 s + e_2 t} = k$. (If $\gcd(c_2, n) > 1$ then Eve has found a factor of $n$ by Euclid, which is even worse for the victims.) $\blacksquare$

**Moral.** No mathematics was broken: the RSA lemma still holds. The failure is in how the keys were issued. Every RSA key pair needs its own modulus.
:::

# Common mistakes
- **Reducing exponents modulo $n$ (or $p$) instead of $\varphi(n)$ (or $p - 1$).** $d$ is the inverse of $e$ modulo $(p-1)(q-1)$, not modulo $n$.
- **Forgetting the case $p \mid k$ in the RSA proof.** Fermat's form 2 needs $p \nmid k$; the case $p \mid k$ must be handled separately (both sides are 0 modulo $p$).
- **Combining "modulo $p$" and "modulo $q$" without justification.** Say why $p \mid x$ and $q \mid x$ give $pq \mid x$: distinct primes and Euclid's Theorem.
- **Thinking Diffie-Hellman encrypts.** It agrees a key; a symmetric cipher then encrypts.
- **Thinking Diffie-Hellman is safe against an active attacker.** Without authentication, a man in the middle breaks it completely.
- **Choosing $e$ not coprime to $\varphi$.** Then $d$ does not exist and encryption is not one-to-one. Always check $\gcd(e, \varphi) = 1$ first.
- **Saying RSA is "proved secure" or "impossible to break".** It is believed secure under the factoring assumption, and only with proper padding; a quantum computer running Shor's algorithm would break it.
- **Leaving a negative coefficient from extended Euclid as the key.** $d = -43$ must become $173$ modulo 216.

# Exam technique
- **Tabulate who knows what.** For a protocol question, list the public values and each party's secrets before calculating; it prevents using a secret the party does not have.
- **Square and reduce in a column.** Write $x, x^2, x^4, x^8, \dots$ modulo the modulus, then multiply the ones you need, reducing after every product.
- **Use small representatives.** $21 \equiv -2 \pmod{23}$ made $21^5$ a one-line calculation.
- **Use Fermat to shorten exponents**, but state the hypotheses ("23 is prime and $23 \nmid 21$").
- **Always check.** Multiply $e$ by $d$ and reduce; recompute the key from the other side; decrypt your ciphertext.
- **In "explain" questions, name the hard problem** (discrete logarithm, Diffie-Hellman problem, factoring) and give the concrete attack when the conditions fail.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics. Syllabus item "The Diffie-Hellman cryptographic method", following "The Extended Euclid's Algorithm and multiplicative inverses in modular arithmetic" and Fermat's Little Theorem. Examined in Paper 2.
- **In the Cambridge notes:** the key exchange is presented with diagrams in which Alice and Bob compute $[c^a]_p$ and $[c^b]_p$ and both reach the key $[c^{ab}]_p$; encryption is modelled as modular exponentiation, with a lemma (Lemma 94 in the 2025 to 26 notes) that $\gcd(p - 1, e) = 1$ and $d$ from the extended algorithm give $(k^e)^d \equiv k \pmod p$; an exchange with two key pairs $(e_A, d_A)$ and $(e_B, d_B)$; and a final lemma, "Encryption/Decryption in RSA", that $(k^e)^d \equiv k \pmod{pq}$ when $ed \equiv 1 \pmod{(p-1)(q-1)}$. The notes do not require generators or orders; this lesson adds them because they explain why the parameters matter.
- **Compared with A level and STEP:** none of this is on A level specifications; STEP occasionally sets Fermat or RSA-flavoured number theory. Computer Science A level (OCR H446) mentions asymmetric encryption only descriptively.
- **Later courses:** Part IB Security; Part II Cryptography (padding, security definitions, elliptic curves, post-quantum schemes); Part IB Complexity Theory for one-way functions and P versus NP.

# Connections
- **Modular arithmetic and Fermat's Little Theorem**: every correctness proof here is Fermat plus Euclid's Theorem, and every computation is repeated squaring.
- **Divisibility, gcd and Euclid's algorithm**: extended Euclid computes $d$, and Euclid's Theorem glues "modulo $p$" and "modulo $q$" together.
- **Complexity and big-O of recursive functions**: the gap between $O(\log k)$ exponentiation and exponential-time logarithms and factoring is the source of security.
- **Proof techniques: induction and strong induction**: the correctness of `power_mod` and `egcd`.
- **Object-oriented programming (Java)**: `java.math.BigInteger` provides `modPow`, `modInverse` and `isProbablePrime`, which are exactly the tools of this lesson.

# Summary
- Public-key cryptography solves key distribution using functions that are easy one way and believed hard the other: modular exponentiation (inverse: discrete logarithm) and multiplication of primes (inverse: factoring).
- The order of $a$ modulo $p$ divides $p - 1$; a generator has order $p - 1$ and its powers give every nonzero residue.
- Diffie-Hellman: publish $g^a$ and $g^b$; both compute $g^{ab}$, because exponentiation commutes. It needs authentication against a man in the middle, and parameters with no small subgroups.
- Modulo a prime, $k \mapsto k^e$ is undone by $k \mapsto k^d$ when $ed \equiv 1 \pmod{p-1}$ (Fermat). Commuting exponent ciphers give the two-padlock exchange.
- RSA: $n = pq$, $ed \equiv 1 \pmod{(p-1)(q-1)}$, encrypt $k^e$, decrypt $c^d$; correct for every $k$ by Fermat modulo $p$ and $q$ and Euclid's Theorem. Signing is $h^d$, verification $s^e$.
- Computing $\varphi(n)$ is as hard as factoring. Textbook RSA is deterministic and malleable and needs padding; Shor's algorithm would break RSA and Diffie-Hellman, hence the move to post-quantum standards.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course pages (2023 to 24 and 2026 to 27): syllabus items "The Extended Euclid's Algorithm and multiplicative inverses in modular arithmetic" and "The Diffie-Hellman cryptographic method".
- M. Fiore and J. Sterling, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes (2025 to 26 course materials), the final part of the Numbers section: the Diffie-Hellman key exchange diagrams, Lemma 94 on exponentiation modulo a prime, the exchange with two key pairs, and Lemma 95, "Encryption/Decryption in RSA".
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 9: Number Theory, sections on Euler's theorem, the RSA public key encryption scheme, and the problems on breaking RSA.
- W. Diffie and M. Hellman, "New Directions in Cryptography", *IEEE Transactions on Information Theory*, 1976 (for the history and the original protocol).
- NIST Internal Report 8547 timetable for retiring quantum-vulnerable public-key algorithms (reported October 2026), and the 2024 post-quantum standards ML-KEM, ML-DSA and SLH-DSA.
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel, and every number (orders, discrete logarithms, Diffie-Hellman keys, the man-in-the-middle keys, the two-padlock traces, RSA keys, ciphertexts, signatures, the common modulus attack and the plotted operation counts) was checked by computation in OCaml and Python.

# Retrieval
Q: What is the key distribution problem?
A: Symmetric ciphers need a shared secret key, but sharing it securely seems to need a secure channel already.

Q: Define the order of $a$ modulo $p$, and state what it divides.
A: The least $d > 0$ with $a^d \equiv 1 \pmod p$; it divides every $k$ with $a^k \equiv 1$, in particular $p - 1$.

Q: What is a generator modulo $p$?
A: An element of order $p - 1$, whose powers give every nonzero residue modulo $p$.

Q: State the Diffie-Hellman protocol in one line, and why it works.
A: Exchange $g^a$ and $g^b$ modulo $p$; each raises the other's value to their own secret, giving $g^{ab}$, since $(g^a)^b = (g^b)^a$.

Q: What attack defeats unauthenticated Diffie-Hellman, and what prevents it?
A: The man-in-the-middle attack; authenticating the exchanged values with digital signatures prevents it.

Q: When does $k \mapsto k^e \bmod p$ have an inverse of the same form, and what is it?
A: When $\gcd(e, p - 1) = 1$; it is $k \mapsto k^d$ with $ed \equiv 1 \pmod{p-1}$.

Q: State the RSA lemma.
A: For distinct primes $p, q$ and $ed \equiv 1 \pmod{(p-1)(q-1)}$, $(k^e)^d \equiv k \pmod{pq}$ for every integer $k$.

Q: What is $\varphi(pq)$ for distinct primes, and why does leaking it break RSA?
A: $(p-1)(q-1)$; it gives $p + q = n - \varphi + 1$, so $p, q$ are roots of a known quadratic.

Q: How is an RSA signature made and checked?
A: Sign $s = h^d \bmod n$; verify $s^e \equiv h \pmod n$.

Q: Name two weaknesses of textbook RSA.
A: It is deterministic (guesses can be tested) and malleable ($k^e x^e = (kx)^e$); small $k$ with small $e$ can also be undone by an ordinary root.

Q: What would break both RSA and Diffie-Hellman?
A: A large quantum computer running Shor's algorithm.

# Questions
::: q mcq d1 id=qrdh-01 sec=1
What problem did Diffie and Hellman's 1976 paper solve?
- [ ] How to encrypt faster than with symmetric ciphers.
- [x] How two parties who have never met can agree a shared secret over a public channel.
- [ ] How to factor large numbers.
- [ ] How to prove that one-way functions exist.
--- explanation
This is the key distribution problem. Public-key methods are much slower than symmetric ciphers, which is why they are used only to set up keys; they do not factor anything; and the existence of one-way functions remains unproved.
:::

::: q mcq d2 id=qrdh-02 sec=1 kind=detail
Which pair correctly matches each system to the problem its security is believed to rest on?
- [x] Diffie-Hellman: discrete logarithms; RSA: factoring.
- [ ] Diffie-Hellman: factoring; RSA: discrete logarithms.
- [ ] Both: the P versus NP problem, which has been proved.
- [ ] Both: computing gcds.
--- explanation
Diffie-Hellman exponentiates modulo a prime, whose inverse is the discrete logarithm; RSA's trapdoor is the factorisation of $n$. P versus NP is open, and gcds are easy (Euclid), which is why RSA key generation is fast.
:::

::: q numeric d1 id=qrdh-03 sec=2 kind=detail answer=3 tol=0
What is the order of 2 modulo 7?
--- explanation
$2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1$. So the order is 3, which divides $7 - 1 = 6$.
:::

::: q mcq d2 id=qrdh-04 sec=2
Which of these is a possible order of an element modulo 29?
- [ ] 5
- [x] 14
- [ ] 29
- [ ] 15
--- explanation
Orders divide $p - 1 = 28$, whose divisors are 1, 2, 4, 7, 14, 28. Of the options only 14 divides 28; 5 and 15 do not, and 29 exceeds 28.
:::

::: q written d2 id=qrdh-05 sec=2 marks=4
Let $p$ be prime, $p \nmid a$, and let $d$ be the order of $a$ modulo $p$. Prove that if $a^k \equiv 1 \pmod p$ for some natural number $k$, then $d \mid k$. Deduce that $d \mid p - 1$.
--- markscheme
- M1 Divides: $k = qd + r$ with $0 \leq r < d$.
- M1 Shows $a^r \equiv 1$ using $a^d \equiv 1$.
- A1 Concludes $r = 0$ by minimality of $d$.
- B1 Deduces $d \mid p - 1$ from Fermat's Little Theorem.
--- model
By the Division Theorem write $k = qd + r$ with $0 \leq r < d$. Then $1 \equiv a^k = (a^d)^q a^r \equiv 1^q a^r = a^r \pmod p$. If $r > 0$, this contradicts the minimality of $d$ as the least positive exponent with $a^d \equiv 1$. So $r = 0$ and $d \mid k$. Since $p$ is prime and $p \nmid a$, Fermat gives $a^{p-1} \equiv 1$, so $d \mid p - 1$. $\blacksquare$
--- explanation
This is the reason a generator must have order exactly $p - 1$, the largest possible.
:::

::: q mcq d2 id=qrdh-06 sec=2 kind=detail
Why is the discrete logarithm much harder than the ordinary logarithm $\log_2$?
- [ ] Because modular multiplication is slow.
- [x] Because $x \mapsto g^x \bmod p$ is not monotonic, so a close guess gives no information and bisection does not work.
- [ ] Because the discrete logarithm does not exist for most $h$.
- [ ] Because it has been proved to need exponential time.
--- explanation
For real numbers, $2^x$ increases with $x$, so you can home in on $x$. Modular powers jump around (modulo 47, $5^{18} \equiv 2$, $5^{19} \equiv 10$, $5^{20} \equiv 3$). Multiplication is fast; for a generator every nonzero $h$ has a logarithm; and no exponential lower bound is proved.
:::

::: q numeric d1 id=qrdh-07 sec=3 answer=26 tol=0
With $p = 47$ and $g = 5$, Alice's public value is $A = 10$ and Bob's secret is $b = 33$. What shared key does Bob compute?
--- explanation
Bob computes $A^b = 10^{33} \bmod 47 = 26$, which is also Alice's $35^{19} \bmod 47$.
:::

::: q mcq d2 id=qrdh-08 sec=3
Why do Alice and Bob obtain the same Diffie-Hellman key?
- [ ] Because $g$ is a generator.
- [x] Because $(g^a)^b = g^{ab} = (g^b)^a$, and congruence respects powers.
- [ ] Because of Fermat's Little Theorem.
- [ ] Because $p$ is a safe prime.
--- explanation
Agreement uses only commutativity of exponents. It holds for any $g$ and any modulus; the generator and safe prime are about security, not correctness, and Fermat is not needed for this step.
:::

::: q mcq d2 id=qrdh-09 sec=3 kind=detail
In Diffie-Hellman with $p = 47$, why is $g = 2$ a poor choice?
- [ ] 2 is even.
- [ ] The keys would not agree.
- [x] 2 has order 23, so the key can take only 23 values, which an attacker can try.
- [ ] $2^a$ cannot be computed quickly.
--- explanation
The keys always agree, and powers of 2 are as quick as any. But the powers of 2 modulo 47 form a set of only 23 residues, halving the key space; in general small orders let an attacker search exhaustively. Evenness is irrelevant.
:::

::: q mcq d2 id=qrdh-10 sec=4
In the man-in-the-middle attack on Diffie-Hellman, how does Mallory learn the keys?
- [ ] She solves the discrete logarithm of $A$ and $B$.
- [x] She substitutes her own $g^m$ for both public values, so each party agrees a key with her.
- [ ] She factors $p$.
- [ ] She reads $a$ and $b$ from the channel.
--- explanation
Mallory never solves a hard problem: she chooses $m$ herself, so she can compute $A^m$ and $B^m$. $p$ is prime (nothing to factor), and $a$, $b$ never cross the channel.
:::

::: q numeric d2 id=qrdh-11 sec=4 kind=detail answer=45 tol=0
With $p = 47$, $g = 5$, Alice's secret $a = 19$ and Mallory's secret $m = 7$, Mallory sends Alice $M = 5^7 \bmod 47 = 11$. What key do Alice and Mallory then share?
--- explanation
Alice computes $11^{19} \bmod 47 = 45$, and Mallory computes $A^7 = 10^7 \bmod 47 = 45$. Both equal $5^{19 \times 7} \bmod 47$.
:::

::: q mcq d2 id=qrdh-12 sec=4 kind=detail
What is forward secrecy?
- [ ] The property that keys are longer than 2048 bits.
- [x] The property that stealing a long-term key later does not reveal past session keys, achieved by fresh (ephemeral) Diffie-Hellman secrets.
- [ ] The property that messages cannot be replayed.
- [ ] The property that RSA encryption is randomised.
--- explanation
With ephemeral secrets destroyed after each session, a later theft of the signing key gives the attacker nothing to recompute old keys from. Key length, replay protection and randomised padding are separate concerns.
:::

::: q numeric d1 id=qrdh-13 sec=5 answer=67 tol=0
For the exponentiation cipher modulo $p = 101$ with $e = 3$, find the decryption exponent $d$ with $0 < d < 100$.
--- explanation
We need $3d \equiv 1 \pmod{100}$. $3 \times 67 = 201 = 2 \times 100 + 1$, so $d = 67$.
:::

::: q mcq d2 id=qrdh-14 sec=5 kind=detail
For the exponentiation cipher $k \mapsto k^e \bmod p$ ($p$ prime) to be decryptable, which condition is needed?
- [ ] $\gcd(e, p) = 1$
- [x] $\gcd(e, p - 1) = 1$
- [ ] $e < p$
- [ ] $e$ is prime
--- explanation
The decryption exponent is the inverse of $e$ modulo $p - 1$, which exists exactly when $\gcd(e, p - 1) = 1$ (exponents live modulo $p - 1$ by Fermat). $\gcd(e, p) = 1$ is almost always true and not sufficient: $e = 5$ with $p = 101$ fails. Size and primality of $e$ are irrelevant.
:::

::: q mcq d3 id=qrdh-15 sec=5
In the two-padlock exchange, why is the exponentiation cipher modulo $p$ not a public-key system on its own?
- [ ] Because it is not one-to-one.
- [x] Because anyone who knows $e$ and $p$ can compute $d$ by extended Euclid on $e$ and $p - 1$.
- [ ] Because exponentiation modulo a prime is slow.
- [ ] Because it needs a generator.
--- explanation
The modulus $p - 1$ for exponents is public, so the inverse of $e$ is easy to find. RSA hides the corresponding modulus $(p-1)(q-1)$ behind the factorisation of $n$. The cipher is one-to-one when $\gcd(e, p-1) = 1$, fast, and needs no generator.
:::

::: q numeric d1 id=qrdh-16 sec=6 kind=detail answer=40 tol=0
What is $\varphi(55)$?
--- explanation
$55 = 5 \times 11$ with distinct primes, so $\varphi(55) = 4 \times 10 = 40$.
:::

::: q mcq d2 id=qrdh-17 sec=6 kind=detail
In the proof of the RSA lemma, where is the hypothesis $p \neq q$ used?
- [ ] To apply Fermat's Little Theorem modulo $p$.
- [ ] To show $\gcd(e, \varphi) = 1$.
- [x] To combine $p \mid k^{ed} - k$ and $q \mid k^{ed} - k$ into $pq \mid k^{ed} - k$.
- [ ] It is not used; the lemma holds for $p = q$.
--- explanation
From $k^{ed} - k = pr$ and $q \mid pr$, Euclid's Theorem gives $q \mid r$ only because $q \nmid p$. With $p = q = 3$, $e = d = 5$, $k = 3$: $3^{25} \equiv 0 \not\equiv 3 \pmod 9$. Fermat needs only primality.
:::

::: q written d3 id=qrdh-18 sec=6 marks=5
Let $p, q$ be distinct primes and $ed = 1 + t(p-1)(q-1)$ with $t \geq 0$. Prove that $k^{ed} \equiv k \pmod{pq}$ for every integer $k$, including the case where $p$ or $q$ divides $k$.
--- markscheme
- B1 Case $p \mid k$: both sides $\equiv 0 \pmod p$.
- M1 Case $p \nmid k$: uses Fermat $k^{p-1} \equiv 1$ to write $k^{ed} = k (k^{p-1})^{t(q-1)} \equiv k$.
- A1 States the same for $q$.
- M1 Combines using distinctness and Euclid's Theorem.
- A1 Clear conclusion $pq \mid k^{ed} - k$.
--- model
Modulo $p$: if $p \mid k$ then $p$ divides both $k^{ed}$ and $k$. If $p \nmid k$ then by Fermat $k^{p-1} \equiv 1 \pmod p$, so $k^{ed} = k \cdot (k^{p-1})^{t(q-1)} \equiv k$. So $p \mid k^{ed} - k$. Likewise, using $k^{q-1} \equiv 1 \pmod q$ when $q \nmid k$, $q \mid k^{ed} - k$. Write $k^{ed} - k = pr$; then $q \mid pr$ and $q \nmid p$ since they are distinct primes, so by Euclid's Theorem $q \mid r$, and $pq \mid k^{ed} - k$. $\blacksquare$
--- explanation
Quoting Euler's theorem instead would only cover $\gcd(k, pq) = 1$, which loses the first mark.
:::

::: q numeric d2 id=qrdh-19 sec=7 answer=27 tol=0
RSA with $p = 5$, $q = 11$ and $e = 3$. What is the private exponent $d$, with $0 < d < 40$?
--- explanation
$\varphi = 40$ and $3 \times 27 = 81 = 2 \times 40 + 1$, so $d = 27$.
:::

::: q numeric d2 id=qrdh-20 sec=7 answer=13 tol=0
Using the public key $(n, e) = (55, 3)$, encrypt the message $k = 7$.
--- explanation
$7^3 = 343 = 6 \times 55 + 13$, so $c = 13$. Decrypting with $d = 27$ gives $13^{27} \bmod 55 = 7$.
:::

::: q mcq d2 id=qrdh-21 sec=7 kind=detail
How does a verifier check Bob's RSA signature $s$ on a hash $h$, given his public key $(n, e)$?
- [ ] Compute $s^d \bmod n$ and compare with $h$.
- [x] Compute $s^e \bmod n$ and compare with $h$.
- [ ] Compute $h^e \bmod n$ and compare with $s$.
- [ ] Check that $\gcd(s, n) = 1$.
--- explanation
Signing is $s = h^d$, so $s^e = h^{de} \equiv h$. The verifier does not have $d$. Comparing $h^e$ with $s$ would be checking an encryption, not a signature. Coprimality says nothing about who made $s$.
:::

::: q numeric d3 id=qrdh-22 sec=8 answer=102 tol=0
An RSA modulus is $n = 2537$ and $\varphi(n) = 2436$ has leaked. What is $p + q$?
--- explanation
$\varphi = n - (p + q) + 1$, so $p + q = 2537 - 2436 + 1 = 102$. The primes are the roots of $x^2 - 102x + 2537$, namely 43 and 59.
:::

::: q mcq d2 id=qrdh-23 sec=8
Why is textbook RSA with $e = 3$ unsafe for a short message $k$ with $k^3 < n$?
- [ ] Because 3 is not coprime to $\varphi(n)$.
- [x] Because then $c = k^3$ exactly, with no reduction, so $k$ is the ordinary cube root of $c$.
- [ ] Because decryption fails for such $k$.
- [ ] Because $d$ becomes too small.
--- explanation
No wrap-around happens, so the "one-way" step is just cubing, undone by an ordinary cube root. Keys with $e = 3$ are only issued when $\gcd(3, \varphi) = 1$; decryption still works; $d$ is not small. Randomised padding fixes the problem by making the padded message large.
:::

::: q mcq d2 id=qrdh-24 sec=8 kind=detail
Which statement about RSA's security is accurate?
- [ ] RSA has been proved unbreakable.
- [ ] RSA is broken by computing gcds.
- [x] It is believed secure for large keys with proper padding, but Shor's algorithm on a large quantum computer would break it.
- [ ] Knowing $\varphi(n)$ is easier than factoring $n$.
--- explanation
No proof of security exists; it rests on the factoring assumption. Gcds are easy and harmless (unless two keys share a prime). Knowing $\varphi(n)$ is equivalent to factoring. Shor's algorithm is the reason for the move to post-quantum standards.
:::

::: q numeric d2 id=qrdh-25 sec=9 answer=937 tol=0
In the OCaml toplevel, what does `inverse 13 2436` return?
--- explanation
`egcd 13 2436` gives $1 = 937 \times 13 - 5 \times 2436$, so $s = 937$, already in $\{0, \dots, 2435\}$. This is the private exponent for $p = 43$, $q = 59$, $e = 13$.
:::

::: q written d2 id=qrdh-26 sec=9 marks=4
The function `egcd` satisfies: `egcd m n = (d, s, t)` with $d = sm + tn$. Its recursive case returns `(d, t', s' - (m / n) * t')` where `egcd n (m mod n) = (d, s', t')`. Explain why the invariant is preserved, and why `inverse` applies `md` to $s$.
--- markscheme
- M1 Uses the recursive invariant $d = s' n + t' (m \bmod n)$.
- M1 Substitutes $m \bmod n = m - (m / n) n$.
- A1 Rearranges to $d = t' m + (s' - (m/n) t') n$, matching the returned triple.
- B1 Explains `md`: $s$ may be negative, and the inverse should be in $\{0, \dots, m-1\}$.
--- model
By the induction hypothesis on the recursive call, $d = s' n + t'(m \bmod n)$. OCaml's division satisfies $m = (m/n) n + (m \bmod n)$, so $m \bmod n = m - (m/n) n$. Substituting, $d = s' n + t' m - t'(m/n) n = t' m + (s' - (m/n) t') n$, which is exactly $s m + t n$ with $s = t'$ and $t = s' - (m/n) t'$, the returned values. (In the base case $n = 0$, $d = m = 1 \cdot m + 0 \cdot n$.) The coefficient $s$ is often negative (for $17$ modulo $43$ it is $-5$), and `md s m` normalises it to the congruent representative in $\{0, \dots, m - 1\}$, here 38.
--- explanation
Invariant plus strong induction on the second argument is the standard correctness proof for Euclid-style recursions.
:::

::: q mcq d2 id=qrdh-27 sec=10
A question gives $p = 23$ and asks you to decrypt $c^{d}$ with $d = 15$ and $c = 14$ by hand. What is the most reliable method?
- [ ] Multiply 14 by itself 15 times without reducing, then reduce once.
- [x] Compute $14^2, 14^4, 14^8$ modulo 23, multiply those needed for $15 = 8 + 4 + 2 + 1$, reducing after each product, then check the answer.
- [ ] Reduce the exponent 15 modulo 23.
- [ ] Use the Freshman's Dream.
--- explanation
Repeated squaring with reduction keeps every number small and needs few steps (the answer is 17). Not reducing gives an 18-digit number; reducing the exponent modulo 23 is the classic error (it would be modulo 22, which leaves 15 unchanged); the Freshman's Dream concerns $p$-th powers of sums.
:::
