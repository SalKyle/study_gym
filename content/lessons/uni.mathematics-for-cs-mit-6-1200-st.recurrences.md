---
id: uni.mathematics-for-cs-mit-6-1200-st.recurrences
title: Recurrences
version: 1
updated: 2026-12-27
minutes: 130
---
# Objectives
- Model the cost of a recursive algorithm or the size of a recursively defined set with a recurrence, including its base cases.
- Solve recurrences by guess and verify (proving the guess by induction), by plug and chug, and with recursion trees.
- Solve homogeneous linear recurrences with constant coefficients using the characteristic equation, including repeated and complex roots, and prove why the method works.
- Find particular solutions of inhomogeneous linear recurrences, including the "resonant" case where the obvious guess fails.
- State and apply the master theorem for divide-and-conquer recurrences, explain each case with a recursion tree, and recognise recurrences it does not cover.
- State the Akra–Bazzi theorem, apply it to uneven splits such as median of medians, and explain why floors and ceilings rarely change the answer.
- Spot the classic false proof that uses $O(\cdot)$ inside an induction hypothesis.

# Prerequisites
- Proof by induction and strong induction (the lesson *Proof methods and well-ordering* in this unit).
- Geometric series $1 + r + r^2 + \dots + r^{k} = \dfrac{r^{k+1} - 1}{r - 1}$ for $r \neq 1$, and logarithm laws, especially $a^{\log_b n} = n^{\log_b a}$.
- Asymptotic notation $O$, $\Omega$ and $\Theta$ at the level of A-level Computer Science (big O), or the start of an algorithms course.
- Helpful but not essential: the lesson *Counting and generating functions*, which solves recurrences a third way.

# Why recurrences are everywhere in computer science
A **recurrence** defines each term of a sequence from earlier terms. You met one at GCSE: "start at 3 and add 4 each time" is $a_0 = 3$, $a_n = a_{n-1} + 4$. In computer science recurrences appear for one overwhelming reason: **recursive algorithms have recursive costs**. If a function solves a problem of size $n$ by calling itself on smaller problems, then the time it takes, $T(n)$, is the time for those smaller calls plus the work done around them. Writing that sentence in symbols gives a recurrence, and solving the recurrence gives the running time.

A few examples you will meet in the first year of any serious course:

- **Binary search** halves the range and does one comparison: $T(n) = T(n/2) + 1$, which solves to $\Theta(\log n)$.
- **Merge sort** sorts two halves and merges them with at most $n - 1$ comparisons: $T(n) = 2T(n/2) + n - 1$, which solves to $\Theta(n \log n)$.
- **Karatsuba multiplication** multiplies two $n$-digit numbers with three half-size multiplications: $T(n) = 3T(n/2) + \Theta(n)$, which solves to $\Theta(n^{\log_2 3}) \approx \Theta(n^{1.585})$, beating the school method's $\Theta(n^2)$.
- **Counting**: the number of binary strings of length $n$ with no two consecutive zeros satisfies $s_n = s_{n-1} + s_{n-2}$, the Fibonacci recurrence.

MIT's 6.1200 (formerly 6.042) devotes a chapter and a lecture to recurrences; Stanford's CS161 and MIT's 6.006 use them in the first week to analyse divide and conquer; Cambridge's Part IA Foundations of Computer Science and Algorithms courses solve them to analyse functional programs and sorting. There are two families, and they need different tools.

1. **Linear recurrences**, where $T(n)$ depends on $T(n-1)$, $T(n-2)$ and so on. Solutions are usually exponential (or polynomial), and they can often be solved **exactly**.
2. **Divide-and-conquer recurrences**, where $T(n)$ depends on $T(n/2)$, $T(n/3)$ and so on. Solutions are usually polynomial, possibly with logarithms, and we normally want them only **up to a constant factor**, using the master theorem or the Akra–Bazzi theorem.

The skill being examined is not memorising formulas. It is turning an algorithm into a recurrence correctly, choosing a method, and **proving** the answer. Every closed form in this lesson is a claim about infinitely many $n$, so a closed form you have guessed is only a conjecture until induction confirms it.

Pause and predict: binary search's recurrence and the recurrence $T(n) = T(n-1) + 1$ look similar. One gives $\log n$ and the other gives $n$. Before reading on, explain in one sentence why shrinking by a factor is so much faster than shrinking by a constant.

# The Towers of Hanoi: setting up a recurrence and guessing the answer
The **Towers of Hanoi** puzzle has three pegs and $n$ discs of different sizes, stacked largest at the bottom on the first peg. You must move the whole tower to another peg, one disc at a time, never placing a larger disc on a smaller one. How many moves does it take?

**Finding a recursive strategy.** Focus on the largest disc. It can only move when every other disc is out of the way, stacked on the third peg (the only legal arrangement of the smaller discs that leaves both the source and target clear). So any solution must:

1. move the top $n - 1$ discs to the spare peg;
2. move the largest disc to the target peg;
3. move the $n - 1$ discs from the spare peg onto it.

If $T(n)$ is the least number of moves for $n$ discs, steps 1 and 3 each take $T(n-1)$ moves and step 2 takes one, so

$$T(1) = 1, \qquad T(n) = 2T(n-1) + 1 \quad (n \ge 2).$$

Strictly, this argument shows two things. The strategy shows $T(n) \le 2T(n-1) + 1$. The observation that the largest disc must move at least once, and that before its **first** move and after its **last** move the other $n - 1$ discs must be moved as a complete tower, shows $T(n) \ge 2T(n-1) + 1$. Both directions matter: an upper bound comes from exhibiting a strategy, a lower bound from arguing that no strategy can do better. Exam questions that say "show that the minimum number of moves satisfies" expect both.

**Guess.** Compute small values: $T(1) = 1$, $T(2) = 3$, $T(3) = 7$, $T(4) = 15$, $T(5) = 31$. These are one less than powers of 2, so we conjecture $T(n) = 2^n - 1$.

**Verify by induction.** Let $P(n)$ be "$T(n) = 2^n - 1$".

- Base case: $T(1) = 1 = 2^1 - 1$.
- Inductive step: assume $T(n-1) = 2^{n-1} - 1$ for some $n \ge 2$. Then $T(n) = 2T(n-1) + 1 = 2(2^{n-1} - 1) + 1 = 2^n - 2 + 1 = 2^n - 1$.

So $T(n) = 2^n - 1$ for all $n \ge 1$. $\blacksquare$

For the legendary tower of 64 discs this is $2^{64} - 1 = 18{,}446{,}744{,}073{,}709{,}551{,}615$ moves; at one move per second that is about $5.8 \times 10^{11}$ years, roughly forty times the age of the universe.

**Guess and verify** is the most important method in this lesson, because every other method's answer can be checked with it. Its weakness is that it needs a good guess, and the guess comes from computing small cases, spotting a pattern, or one of the systematic methods below. A useful trick when the pattern is not obvious: compute $T(n) + c$ for small constants $c$, or $T(n) / 2^n$, or the differences $T(n) - T(n-1)$. Here $T(n) + 1$ gives $2, 4, 8, 16, 32$, which gives the answer away.

**A variant.** Suppose discs may only move between adjacent pegs (from the first to the middle, or the middle to either end, but never directly between the end pegs). To move $n$ discs from the left peg to the right peg, the largest disc must go left to middle and then middle to right, and each time the other discs must be out of its way on the far peg. The strategy is: move $n-1$ discs left to right, move the big disc to the middle, move $n-1$ discs right to left, move the big disc to the right, move $n-1$ discs left to right. That gives $T(n) = 3T(n-1) + 2$ with $T(1) = 2$, and $T(n) + 1 = 3(T(n-1) + 1)$, so $T(n) = 3^n - 1$. (Check: $2, 8, 26, 80$.) This puzzle also visits every one of the $3^n$ legal arrangements of the discs exactly once, a pretty fact you can verify for $n = 2$.

# Plug and chug, and merge sort
**Plug and chug** (also called **iteration** or **unrolling**) substitutes the recurrence into itself repeatedly until a pattern appears, then sums the pattern. It is systematic where guessing is not.

Apply it to Hanoi:

$$\begin{aligned}
T(n) &= 1 + 2T(n-1) \\
&= 1 + 2\big(1 + 2T(n-2)\big) = 1 + 2 + 4T(n-2) \\
&= 1 + 2 + 4 + 8T(n-3) \\
&\;\;\vdots \\
&= 1 + 2 + 4 + \dots + 2^{k-1} + 2^k T(n-k).
\end{aligned}$$

Choose $k = n - 1$ so that $T(n - k) = T(1) = 1$: $T(n) = (1 + 2 + \dots + 2^{n-2}) + 2^{n-1} = 2^n - 1$, by the geometric series. The pattern "after $k$ substitutions" is itself a claim that needs induction on $k$ for full rigour; in practice, plug and chug is used to **find** the answer, and a short induction then **proves** it.

**Merge sort.** Merge sort splits a list of $n$ items into two halves, sorts each recursively, and merges the sorted halves. Merging two sorted lists of total length $n$ takes at most $n - 1$ comparisons: each comparison outputs one item, and when one list runs out the rest of the other is copied with no further comparisons, so at most $n - 1$ items are output by comparisons. Let $T(n)$ be the maximum number of comparisons for $n = 2^k$ items:

$$T(1) = 0, \qquad T(n) = 2T(n/2) + n - 1.$$

Plug and chug:

$$\begin{aligned}
T(n) &= 2T(n/2) + (n - 1) \\
&= 2\big(2T(n/4) + n/2 - 1\big) + (n - 1) = 4T(n/4) + (n - 2) + (n - 1) \\
&= 8T(n/8) + (n - 4) + (n - 2) + (n - 1) \\
&\;\;\vdots \\
&= 2^i T(n / 2^i) + \sum_{j=0}^{i-1} (n - 2^j).
\end{aligned}$$

Stop when $n/2^i = 1$, that is $i = k = \log_2 n$:

$$T(n) = n \cdot 0 + kn - (2^k - 1) = n \log_2 n - n + 1.$$

Check: $T(2) = 1$, $T(4) = 5$, $T(8) = 17$, $T(16) = 49$; the formula gives $2 - 2 + 1 = 1$, $8 - 4 + 1 = 5$, $24 - 8 + 1 = 17$ and $64 - 16 + 1 = 49$. Running the algorithm on every permutation of up to 8 items confirms that its worst case really is $0, 1, 3, 5, 8, 11, 14, 17$ comparisons for $n = 1, \dots, 8$.

For $n$ not a power of 2 the halves are $\lceil n/2 \rceil$ and $\lfloor n/2 \rfloor$, and the exact worst case is $T(n) = n\lceil \log_2 n \rceil - 2^{\lceil \log_2 n \rceil} + 1$ (for $n = 6$: $18 - 8 + 1 = 11$; for $n = 1000$: $10\,000 - 1024 + 1 = 8977$). You do not need to remember this, but it shows that the power-of-2 answer is the right shape for every $n$.

::: viz sort algo=merge data=6,1,8,3,7,2,5,4 | Merge sort on 8 items. Step through and watch the merges happen bottom-up: four merges of 2 items, then two of 4, then one of 8. Each level of merging places all 8 items once, and there are log2(8) = 3 levels. The counter at the end counts every item placed during a merge, so it reports 3 × 8 = 24, the solution of T(n) = 2T(n/2) + n. Counting only genuine comparisons (n - 1 per merge at worst) gives 17 instead.
:::

Pause and predict: for $n = 2^k$, how many comparisons does merge sort make at **best**, when every merge ends as early as possible? (Each merge of two lists of length $m$ needs at least $m$ comparisons.) Write the recurrence and solve it before checking: $B(n) = 2B(n/2) + n/2$, which gives $B(n) = \tfrac{1}{2} n \log_2 n$.

# Recursion trees: seeing where the work is done
A **recursion tree** is a picture of plug and chug. Each node is one call; it is labelled with the work done in that call **outside** its recursive calls, and its children are the calls it makes. The total cost is the sum of all the labels, which is best computed **level by level**.

For $T(n) = 2T(n/2) + n$:

- Level 0 has one node with work $n$.
- Level 1 has two nodes of size $n/2$, each doing $n/2$, total $n$.
- Level $i$ has $2^i$ nodes of size $n/2^i$, total $2^i \cdot n/2^i = n$.
- There are $\log_2 n$ levels above the leaves, and $n$ leaves of constant cost.

Total: $n \log_2 n + \Theta(n) = \Theta(n \log n)$. Every level costs the same, so the answer is (cost per level) × (number of levels).

Change the recurrence and the shape of the sum changes. This is the single most important idea for divide and conquer, so here it is three ways for $T(n) = aT(n/b) + n^c$:

**Algebraically.** Level $i$ has $a^i$ nodes, each of size $n/b^i$, each doing $(n/b^i)^c$ work. The level total is

$$a^i \left(\frac{n}{b^i}\right)^c = n^c \left(\frac{a}{b^c}\right)^i.$$

So the level totals form a **geometric series with ratio $r = a/b^c$**, and the depth is $\log_b n$.

**In words.** Each level, the number of subproblems multiplies by $a$ while the work per subproblem divides by $b^c$. Whichever effect wins decides where the work is concentrated.

- If $r < 1$, the levels shrink: the root dominates and the total is $\Theta(n^c)$.
- If $r = 1$, every level costs about the same: the total is $\Theta(n^c \log n)$.
- If $r > 1$, the levels grow: the leaves dominate. There are $a^{\log_b n} = n^{\log_b a}$ leaves, so the total is $\Theta(n^{\log_b a})$.

**Numerically**, with $n = 1024$ and $c = 1$, $b = 2$: for $a = 1$ the level totals are $1024, 512, 256, \dots$ (about $2048$ in all, root-dominated); for $a = 2$ they are $1024, 1024, \dots$ for 10 levels (about $10\,240$); for $a = 4$ they are $1024, 2048, 4096, \dots$ up to about $n^2 = 1{,}048{,}576$ at the leaves.

::: viz steps | Recursion trees for T(n) = aT(n/2) + n with three values of a. Step through and, at each step, say whether the root, every level, or the leaves carry the cost.
**Step 1: the shape.** A call of size $n$ does $n$ work and makes $a$ calls of size $n/2$. Level $i$ has $a^i$ nodes of size $n/2^i$, so its total work is $n (a/2)^i$. There are $\log_2 n$ levels. The ratio of the geometric series is $r = a/2$.
--- step
**Step 2: $a = 1$ (binary-search-like with linear work, for example quickselect's lucky case).** Level totals $n, n/2, n/4, \dots$, so $r = 1/2 < 1$. The sum is less than $2n$: **the root dominates**, $T(n) = \Theta(n)$.
--- step
**Step 3: $a = 2$ (merge sort).** Level totals $n, n, n, \dots$, so $r = 1$. There are $\log_2 n$ equal levels: **every level counts**, $T(n) = \Theta(n \log n)$.
--- step
**Step 4: $a = 3$ (Karatsuba).** Level totals $n, \tfrac{3}{2}n, \tfrac{9}{4}n, \dots$, so $r = 3/2 > 1$. The last level dominates. It has $3^{\log_2 n} = n^{\log_2 3}$ leaves: **the leaves dominate**, $T(n) = \Theta(n^{\log_2 3}) \approx \Theta(n^{1.585})$.
--- step
**Step 5: $a = 4$ (naive divide-and-conquer multiplication).** $r = 2$, and the leaves number $4^{\log_2 n} = n^2$: $T(n) = \Theta(n^2)$. Splitting into four half-size products gains nothing over the school method; Karatsuba's insight was to get away with three.
:::

The identity $a^{\log_b n} = n^{\log_b a}$ is worth proving once, because students forget which way round it goes: take $\log_b$ of both sides, getting $\log_b n \cdot \log_b a$ on each.

# Homogeneous linear recurrences
A **linear recurrence of order $d$ with constant coefficients** has the form

$$f(n) = a_1 f(n-1) + a_2 f(n-2) + \dots + a_d f(n-d) + g(n),$$

where $a_1, \dots, a_d$ are constants with $a_d \neq 0$. It is **homogeneous** if $g(n) = 0$. It needs $d$ initial values, $f(0), \dots, f(d-1)$, to pin down a unique sequence.

The key idea is to look for solutions of the form $f(n) = r^n$, because shifting $r^n$ by one place just multiplies it by $r$. Substituting into the homogeneous recurrence and dividing by $r^{n-d}$ (with $r \neq 0$):

$$r^d = a_1 r^{d-1} + a_2 r^{d-2} + \dots + a_d.$$

This is the **characteristic equation**. Every root $r$ gives a solution $r^n$.

**Linearity.** If $f$ and $h$ both satisfy a homogeneous linear recurrence, so does $Af + Bh$ for any constants $A, B$: substitute and collect terms. So any combination of the $r_i^n$ is a solution.

**Theorem (distinct roots).** If the characteristic equation has $d$ distinct roots $r_1, \dots, r_d$, every solution of the homogeneous recurrence has the form

$$f(n) = A_1 r_1^n + A_2 r_2^n + \dots + A_d r_d^n,$$

with the constants fixed by the $d$ initial values.

*Proof for $d = 2$.* Let $f$ be any solution, with initial values $f(0)$ and $f(1)$. Choose $A_1, A_2$ with $A_1 + A_2 = f(0)$ and $A_1 r_1 + A_2 r_2 = f(1)$. This linear system has determinant $r_2 - r_1 \neq 0$, so it has a solution. Now $h(n) = A_1 r_1^n + A_2 r_2^n$ satisfies the same recurrence and agrees with $f$ at $n = 0$ and $n = 1$. By strong induction they agree everywhere: if $f(m) = h(m)$ for all $m < n$ with $n \ge 2$, then $f(n) = a_1 f(n-1) + a_2 f(n-2) = a_1 h(n-1) + a_2 h(n-2) = h(n)$. $\blacksquare$ (For general $d$ the same argument works, with a Vandermonde determinant, which is non-zero exactly when the roots are distinct.)

**The method.**

1. Write the characteristic equation and find its roots.
2. Write the general solution as a combination of $r_i^n$.
3. Use the initial values to find the constants.
4. Check against two or three computed terms.

**Fibonacci.** $F(0) = 0$, $F(1) = 1$, $F(n) = F(n-1) + F(n-2)$. Characteristic equation $r^2 = r + 1$, roots $\varphi = \frac{1 + \sqrt5}{2}$ and $\psi = \frac{1 - \sqrt5}{2}$. From $A + B = 0$ and $A\varphi + B\psi = 1$ we get $A = 1/\sqrt5$, $B = -1/\sqrt5$:

$$F(n) = \frac{\varphi^n - \psi^n}{\sqrt5}.$$

Because $|\psi| \approx 0.618 < 1$, the second term is less than $\tfrac12$ in size for all $n \ge 0$, so $F(n)$ is the integer nearest to $\varphi^n/\sqrt5$. For example $\varphi^{30}/\sqrt5 \approx 832\,040.0000002$ and $F(30) = 832\,040$. This explains why the running time of the naive recursive Fibonacci program, which satisfies a recurrence of the same shape, grows like $\varphi^n \approx 1.618^n$.

**A second example.** $f(0) = 1$, $f(1) = 4$, $f(n) = 5f(n-1) - 6f(n-2)$. The characteristic equation $r^2 - 5r + 6 = 0$ has roots 3 and 2, so $f(n) = A \cdot 3^n + B \cdot 2^n$. Then $A + B = 1$ and $3A + 2B = 4$, giving $A = 2$, $B = -1$:

$$f(n) = 2 \cdot 3^n - 2^n.$$

Check: the recurrence gives $1, 4, 14, 46, 146, 454$ and the formula gives $2 - 1 = 1$, $6 - 2 = 4$, $18 - 4 = 14$, $54 - 8 = 46$, $162 - 16 = 146$, $486 - 32 = 454$.

**Dominant roots.** For large $n$ the root of largest absolute value dominates, **unless its coefficient is zero**. With different initial values, say $f(0) = 1$, $f(1) = 2$, the same recurrence gives $A = 0$, $B = 1$ and $f(n) = 2^n$: the faster-growing $3^n$ disappears entirely. Asymptotic behaviour depends on the initial values as well as the recurrence. In exact arithmetic the coefficient is exactly zero; in floating-point arithmetic rounding errors reintroduce a tiny multiple of $3^n$, which eventually swamps the answer. This is a real numerical hazard when recurrences are evaluated in code.

::: viz plot x=0:6 y=-20:120 | The general solution A·3^n + B·2^n of f(n) = 5f(n-1) - 6f(n-2), drawn as a smooth curve through the integer points. Start at A = 2, B = -1 (the solution with f(0) = 1, f(1) = 4) and read off f(4) = 146. Then drag A to exactly 0 and B to 1: the curve becomes 2^n, much flatter. Now nudge A to 0.1 and watch the 3^n term take over by n = 6: whichever root is largest wins as soon as its coefficient is non-zero.
y = A*3^x + B*2^x
param A = 2 [-2, 3]
param B = -1 [-3, 3]
:::

# Repeated roots and complex roots
**Repeated roots.** If the characteristic equation has a double root $r$, then $r^n$ gives only one solution and we need a second. The answer is $n r^n$.

*Why $n r^n$ works.* A double root of $x^2 - a_1 x - a_2 = 0$ at $r$ means $x^2 - a_1 x - a_2 = (x - r)^2$, so $a_1 = 2r$ and $a_2 = -r^2$. Substitute $f(n) = n r^n$ into the right-hand side:

$$a_1 (n-1) r^{n-1} + a_2 (n-2) r^{n-2} = 2r(n-1) r^{n-1} - r^2 (n-2) r^{n-2} = r^n \big(2(n-1) - (n-2)\big) = n r^n.$$

So $n r^n$ satisfies the recurrence. A second, calculus-flavoured way to see it: the polynomial $P(x) = x^n - a_1 x^{n-1} - a_2 x^{n-2}$ is $x^{n-2}(x - r)^2$, so both $P(r) = 0$ and $P'(r) = 0$. But $x P'(x) = n x^n - a_1 (n-1) x^{n-1} - a_2 (n-2) x^{n-2}$, and $r P'(r) = 0$ is precisely the statement that $n r^n$ satisfies the recurrence. In general a root of multiplicity $m$ contributes $r^n, n r^n, \dots, n^{m-1} r^n$.

**Example.** $f(0) = 1$, $f(1) = 6$, $f(n) = 4f(n-1) - 4f(n-2)$. The characteristic equation $r^2 - 4r + 4 = (r - 2)^2 = 0$ has the double root 2, so $f(n) = (A + Bn) 2^n$. Then $A = 1$ and $2(A + B) = 6$, so $B = 2$ and

$$f(n) = (1 + 2n) 2^n.$$

Check: $1, 6, 20, 56, 144$, against $(1)(1)$, $(3)(2)$, $(5)(4)$, $(7)(8)$, $(9)(16)$.

**Complex roots.** Real recurrences can have complex characteristic roots, which come in conjugate pairs. The method works unchanged in complex arithmetic, and the imaginary parts cancel in the final answer. Example: $f(0) = 0$, $f(1) = 1$, $f(n) = 2f(n-1) - 2f(n-2)$. The roots of $r^2 - 2r + 2 = 0$ are $1 \pm i = \sqrt2\, e^{\pm i\pi/4}$. Solving for the constants gives $A = -\tfrac{i}{2}$, $B = \tfrac{i}{2}$, and

$$f(n) = -\tfrac{i}{2}(1+i)^n + \tfrac{i}{2}(1-i)^n = 2^{n/2} \sin\!\left(\frac{n\pi}{4}\right).$$

The sequence is $0, 1, 2, 2, 0, -4, -8, -8, 0, 16, \dots$: it oscillates with period 8 in sign while its size grows like $(\sqrt2)^n$, the modulus of the roots. Complex roots mean oscillation; their modulus sets the growth rate. (If you have not yet met the exponential form of complex numbers, the Further Mathematics lesson on modulus and argument covers it.)

Pause and predict: a recurrence has characteristic roots $3$, $3$ and $-1$. Write down the general solution before reading on. Answer: $f(n) = (A + Bn)3^n + C(-1)^n$.

# Inhomogeneous linear recurrences
An **inhomogeneous** recurrence has a non-zero "forcing" term $g(n)$:

$$f(n) = a_1 f(n-1) + \dots + a_d f(n-d) + g(n).$$

**Theorem.** If $p(n)$ is any one solution (a **particular solution**), then every solution is $p(n) + h(n)$, where $h$ is a solution of the homogeneous recurrence (with $g$ removed).

*Proof.* If $f$ and $p$ both satisfy the inhomogeneous recurrence, subtracting the two equations cancels $g(n)$, so $h = f - p$ satisfies the homogeneous one. Conversely, adding a homogeneous solution to $p$ gives an inhomogeneous solution. $\blacksquare$

This is exactly the structure you meet with linear differential equations at A level (complementary function plus particular integral), and for the same reason: linearity.

**The method.**

1. Solve the homogeneous recurrence: general solution $h(n)$ with unknown constants.
2. Guess a particular solution of the same shape as $g(n)$, with unknown coefficients, and substitute to find them.
3. Add, and only **then** use the initial values to fix the constants in $h$. (A common mistake is to fit the initial values to $h$ alone.)
4. Check against computed terms.

**Guessing a particular solution.**

| Forcing term $g(n)$ | First guess for $p(n)$ |
|---|---|
| constant $c$ | constant $k$ |
| polynomial of degree $m$ | polynomial of degree $m$ |
| $c \cdot s^n$ | $k \cdot s^n$ |
| (polynomial of degree $m$) $\cdot s^n$ | (polynomial of degree $m$) $\cdot s^n$ |

**Example (exponential forcing).** $f(0) = 1$, $f(n) = 2f(n-1) + 3^n$. Homogeneous solution: $A \cdot 2^n$. Guess $p(n) = k \cdot 3^n$: then $k \cdot 3^n = 2k \cdot 3^{n-1} + 3^n$; dividing by $3^{n-1}$, $3k = 2k + 3$, so $k = 3$ and $p(n) = 3^{n+1}$. General solution $f(n) = A \cdot 2^n + 3^{n+1}$; $f(0) = 1$ gives $A = -2$:

$$f(n) = 3^{n+1} - 2^{n+1}.$$

Check: $1, 5, 19, 65, 211$, and $3 - 2 = 1$, $9 - 4 = 5$, $27 - 8 = 19$, $81 - 16 = 65$, $243 - 32 = 211$.

**Example (polynomial forcing).** $f(0) = 1$, $f(n) = 3f(n-1) + 2n$. Guess $p(n) = un + v$:

$$un + v = 3\big(u(n-1) + v\big) + 2n = (3u + 2)n + (3v - 3u).$$

Matching coefficients: $u = 3u + 2$ gives $u = -1$; $v = 3v - 3u$ gives $2v = 3u$, so $v = -\tfrac32$. Then $f(n) = A\cdot 3^n - n - \tfrac32$, and $f(0) = 1$ gives $A = \tfrac52$:

$$f(n) = \frac{5 \cdot 3^n - 2n - 3}{2}.$$

Check: $f(1) = (15 - 2 - 3)/2 = 5 = 3 \cdot 1 + 2$, and $f(2) = (45 - 4 - 3)/2 = 19 = 3 \cdot 5 + 4$.

**When the guess fails: resonance.** Try $f(0) = 0$, $f(n) = 2f(n-1) + 2^n$. The guess $k \cdot 2^n$ gives $k \cdot 2^n = 2k \cdot 2^{n-1} + 2^n$, that is $k = k + 1$: impossible. The guess failed because $2^n$ already solves the **homogeneous** recurrence, so substituting it can never produce the forcing term. The fix, exactly as for differential equations, is to multiply the guess by $n$. Try $p(n) = kn 2^n$: then $kn 2^n = 2k(n-1)2^{n-1} + 2^n = k(n-1)2^n + 2^n$, so $kn = kn - k + 1$ and $k = 1$. With $f(0) = 0$ the homogeneous part vanishes and

$$f(n) = n \cdot 2^n.$$

Check: $0, 2, 8, 24, 64$. The rule: if $s$ is a characteristic root of multiplicity $m$, multiply the guess for forcing $s^n$ by $n^m$. In particular, polynomial forcing with the characteristic root 1 needs an extra factor of $n$. That is why selection sort's recurrence $T(n) = T(n-1) + (n - 1)$, $T(1) = 0$, which has characteristic root 1, has a **quadratic** solution $T(n) = n(n-1)/2$ rather than a linear one.

**Hanoi revisited.** $T(n) = 2T(n-1) + 1$ has homogeneous solution $A \cdot 2^n$ and constant particular solution $k = 2k + 1$, $k = -1$. So $T(n) = A \cdot 2^n - 1$, and $T(1) = 1$ gives $A = 1$. Three methods, one answer.

# Divide-and-conquer recurrences and the master theorem
Divide-and-conquer algorithms give recurrences such as

$$T(n) = aT(n/b) + f(n),$$

where $a \ge 1$ subproblems each of size $n/b$ (with $b > 1$) are solved, and $f(n)$ is the cost of dividing and combining. The characteristic-equation method does not apply, because $T(n/b)$ is not a fixed number of steps back. The recursion tree analysis above, made precise, gives the **master theorem**. Here is the version most courses (CLRS, MIT 6.006, Stanford CS161) state, with $f(n) = \Theta(n^c)$:

**Master theorem (polynomial form).** Let $a \ge 1$, $b > 1$, $c \ge 0$ and $T(n) = aT(n/b) + \Theta(n^c)$. Compare $c$ with the **critical exponent** $\log_b a$:

- **Case 1 (leaves dominate):** if $c < \log_b a$, then $T(n) = \Theta(n^{\log_b a})$.
- **Case 2 (balanced):** if $c = \log_b a$, then $T(n) = \Theta(n^c \log n)$.
- **Case 3 (root dominates):** if $c > \log_b a$, then $T(n) = \Theta(n^c)$.

The condition $c$ versus $\log_b a$ is the same as $r = a/b^c$ versus 1, the ratio of the geometric series in the recursion tree: $a/b^c < 1 \iff c > \log_b a$.

*Proof sketch for $n$ a power of $b$.* Unrolling to depth $L = \log_b n$,

$$T(n) = \Theta\!\left(n^{\log_b a}\right) + \sum_{i=0}^{L-1} a^i \left(\frac{n}{b^i}\right)^c = \Theta\!\left(n^{\log_b a}\right) + n^c \sum_{i=0}^{L-1} r^i.$$

If $r < 1$ the sum is bounded by $\frac{1}{1 - r}$, a constant, giving $\Theta(n^c)$ (which dominates the leaves because $c > \log_b a$). If $r = 1$ the sum is $L = \log_b n$, giving $\Theta(n^c \log n)$. If $r > 1$ the sum is $\Theta(r^L)$ and $n^c r^L = n^c a^L / b^{cL} = n^c \cdot n^{\log_b a} / n^c = n^{\log_b a}$, so the leaves dominate. $\blacksquare$

**Applying it.** Identify $a$, $b$ and $c$; compute $\log_b a$; compare.

| Recurrence | $a, b, c$ | $\log_b a$ | Case | Solution |
|---|---|---|---|---|
| Binary search: $T(n/2) + 1$ | $1, 2, 0$ | $0$ | 2 | $\Theta(\log n)$ |
| Merge sort: $2T(n/2) + n$ | $2, 2, 1$ | $1$ | 2 | $\Theta(n \log n)$ |
| Karatsuba: $3T(n/2) + n$ | $3, 2, 1$ | $\approx 1.585$ | 1 | $\Theta(n^{\log_2 3})$ |
| Strassen: $7T(n/2) + n^2$ | $7, 2, 2$ | $\approx 2.807$ | 1 | $\Theta(n^{\log_2 7})$ |
| $2T(n/2) + n^2$ | $2, 2, 2$ | $1$ | 3 | $\Theta(n^2)$ |
| $4T(n/2) + n^2$ | $4, 2, 2$ | $2$ | 2 | $\Theta(n^2 \log n)$ |
| $9T(n/3) + n$ | $9, 3, 1$ | $2$ | 1 | $\Theta(n^2)$ |

A numerical sanity check is always available. Computing $T(2^k)$ exactly for $T(n) = 3T(n/2) + n$, $T(1) = 1$, the ratio $T(n)/n^{\log_2 3}$ settles at 3, while for $T(n) = 7T(n/2) + n^2$ the ratio $T(n)/n^{\log_2 7}$ settles at about $2.33$: constant ratios, as the theorem promises.

**What the polynomial form does not cover.** The general master theorem (CLRS, Chapter 4) handles $f(n)$ that is not a pure power, and its case 3 has an extra **regularity condition** ($a f(n/b) \le k f(n)$ for some $k < 1$). Some recurrences fall between the cases: $T(n) = 2T(n/2) + n \log n$ has $f(n)$ bigger than $n^{\log_2 2} = n$, but not polynomially bigger, so neither case 2 nor case 3 of the basic theorem applies. A recursion tree settles it: level $i$ costs $n \log(n/2^i) = n(\log n - i)$, and summing over $\log n$ levels gives $\Theta(n \log^2 n)$. The extended case 2, "if $f(n) = \Theta(n^{\log_b a} \log^k n)$ then $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$", covers it directly. Recurrences that shrink by subtraction, such as Hanoi's $2T(n-1) + 1$, are not divide-and-conquer recurrences at all, and the master theorem says nothing about them.

::: viz plot x=0:20 y=0:400 | The two competitors in the master theorem: the leaf count n^(log_b a) (first curve) against the work at the root, n^c (second curve). Start at a = 3, b = 2, c = 1 (Karatsuba): the leaf curve, exponent about 1.585, rises above the root curve, so case 1. Drag c up to 2: now the root curve wins (case 3, as in 3T(n/2) + n^2). Then set a = 4, b = 2, c = 2 and watch the two curves lie on top of each other: that tie is case 2, where an extra log n factor appears.
y = x^(ln(a)/ln(b))
y = x^c
param a = 3 [1, 9]
param b = 2 [1.5, 4]
param c = 1 [0, 3]
:::

# Akra–Bazzi, floors and ceilings, and a famous false proof
**Uneven splits.** Many algorithms split unevenly. The linear-time selection algorithm "median of medians" gives

$$T(n) = T(n/5) + T(7n/10) + \Theta(n),$$

which no version of the master theorem handles. The **Akra–Bazzi theorem** (1998), presented in MIT's textbook, does.

**Akra–Bazzi theorem (simplified).** Suppose

$$T(x) = \sum_{i=1}^{k} a_i T(b_i x + h_i(x)) + g(x)$$

for large $x$, where each $a_i > 0$, each $0 < b_i < 1$, $g$ is non-negative with polynomially bounded growth (as for any polynomial), and the perturbations $h_i(x)$ are $O(x / \log^2 x)$. Let $p$ be the unique real number with

$$\sum_{i=1}^{k} a_i b_i^{\,p} = 1.$$

Then

$$T(x) = \Theta\!\left( x^p \left(1 + \int_1^x \frac{g(u)}{u^{p+1}} \, du \right) \right).$$

The idea is the recursion tree again: $p$ is the exponent for which the "leaf mass" is preserved from level to level, and the integral is the continuous version of summing the work over levels.

**Using it.**

1. Solve $\sum a_i b_i^p = 1$ for $p$ (exactly if you can, numerically if not; the left-hand side is decreasing in $p$, so there is exactly one root).
2. Compute the integral.
3. Simplify.

*Median of medians.* $(1/5)^p + (7/10)^p = 1$. At $p = 1$ the left side is $0.9 < 1$, so $p < 1$; numerically $p \approx 0.840$. With $g(u) = u$: $\int_1^x u^{-p}\,du = \frac{x^{1-p} - 1}{1 - p}$, so $T(x) = \Theta(x^p \cdot x^{1-p}) = \Theta(x)$. Selection in linear time, as claimed. The underlying reason is that $\tfrac15 + \tfrac{7}{10} < 1$: the subproblems together are a constant fraction smaller than the original, so the work shrinks geometrically down the tree and the root dominates.

*A balanced uneven split.* $T(n) = T(n/2) + T(n/3) + T(n/6) + n$. Here $\tfrac12 + \tfrac13 + \tfrac16 = 1$, so $p = 1$, and $\int_1^x \frac{u}{u^2}\,du = \ln x$, giving $\Theta(n \log n)$. When the pieces add up to the whole, every level does about $n$ work.

**Floors and ceilings do not matter (usually).** Real algorithms split $n$ into $\lceil n/2 \rceil$ and $\lfloor n/2 \rfloor$, not $n/2$ twice. The perturbation terms $h_i(x)$ in Akra–Bazzi exist exactly to absorb this: $\lceil x/2 \rceil = x/2 + h(x)$ with $|h(x)| \le 1$, comfortably $O(x/\log^2 x)$. So the asymptotic answer for $T(n) = T(\lceil n/2 \rceil) + T(\lfloor n/2 \rfloor) + n - 1$ is the same $\Theta(n \log n)$ as for powers of 2, as the exact formula $n\lceil \log_2 n\rceil - 2^{\lceil \log_2 n\rceil} + 1$ confirmed. This is why courses routinely say "assume $n$ is a power of 2". The assumption is a convenience whose cost, in asymptotic terms, is zero.

**A famous false proof.** Here is an argument that $T(n) = 2T(n/2) + n$, $T(1) = 0$, is $O(n)$. "Let $P(n)$ be the claim $T(n) = O(n)$. Base case: $T(1) = 0 = O(1)$. Inductive step: assume $P(n/2)$; then $T(n) = 2 \cdot O(n/2) + n = O(n) + n = O(n)$." The conclusion is false: we computed $T(n) = n \log_2 n$. What went wrong?

$O(n)$ is a statement about the whole function, "there is a constant $k$ with $T(n) \le kn$ for all large $n$". It is not a property of a single value $T(n)$, so "$P(n)$: $T(n) = O(n)$" is meaningless as a predicate on $n$. Each use of the inductive step silently enlarges the hidden constant: from $k$ to $k + 1$, and after $\log_2 n$ steps to $k + \log_2 n$, which is not a constant. The fix is always the same: **state the induction hypothesis with an explicit constant**, "$T(n) \le kn$", and the step then fails visibly, because $2k(n/2) + n = (k + 1)n$ is not $\le kn$.

The correct use of this idea is the **substitution method**: guess a bound with explicit constants and prove it by induction. To show $T(n) \le n \log_2 n$ for merge sort's $T(n) = 2T(n/2) + n$, $T(1) = 0$: if $T(n/2) \le \frac{n}{2}\log_2\frac n2$, then $T(n) \le n(\log_2 n - 1) + n = n\log_2 n$. The constants match exactly, so the induction closes.

# Other techniques and a feel for growth
**Change of variable.** Some recurrences become familiar after a substitution. Consider $T(n) = 2T(\sqrt n) + \log_2 n$ with $T(2) = 1$, which arises in some data structures that recurse on $\sqrt n$ (van Emde Boas trees satisfy a cousin, $T(u) = T(\sqrt u) + O(1)$). Put $n = 2^m$ and $S(m) = T(2^m)$: then $S(m) = 2S(m/2) + m$, which is merge sort's recurrence, so $S(m) = \Theta(m \log m)$ and $T(n) = \Theta(\log n \log\log n)$. Exactly, for $n = 2^{2^k}$, $T(n) = (k + 1)2^k = \log_2 n\,(\log_2\log_2 n + 1)$; for instance $T(16) = 2T(4) + 4 = 2(2 \cdot 1 + 2) + 4 = 12 = 4 \times 3$.

**Recurrences from counting.** Recurrences are as common in counting as in running times. The method is to classify objects of size $n$ by how they start. A binary string of length $n$ with no two consecutive zeros either starts with 1 (followed by any valid string of length $n - 1$) or starts with 01 (followed by any valid string of length $n - 2$). So $s_n = s_{n-1} + s_{n-2}$ with $s_1 = 2$ ("0", "1") and $s_2 = 3$ ("01", "10", "11"). This is Fibonacci shifted: $s_n = F(n + 2)$, so $s_{5} = 13$ and $s_{10} = 144$, which brute-force enumeration of all $2^{10}$ strings confirms. The classification must be a **partition**: every object counted once, which is the sum rule from the counting lesson.

**Generating functions** give a third route to linear recurrences, turning the recurrence into an equation for a power series and solving it with partial fractions. The lesson *Counting and generating functions* derives Fibonacci's closed form that way. The characteristic-equation method is usually quicker for constant-coefficient recurrences; generating functions win for convolution-type recurrences such as the Catalan numbers.

**A feel for recurrences.** MIT's textbook ends its chapter with rules of thumb worth internalising, here extended:

- Subtracting a constant ($T(n-1)$, $T(n-2)$) with **more than one** recursive call, or a coefficient bigger than 1, usually gives **exponential** growth: $2T(n-1)$ gives $2^n$; $T(n-1) + T(n-2)$ gives $\varphi^n$.
- Subtracting a constant with **one** call and coefficient 1 gives **polynomial** growth: $T(n-1) + n^k$ gives $\Theta(n^{k+1})$.
- Dividing by a constant ($T(n/2)$) gives **polynomial** growth with possible logarithms, decided by the master theorem.
- Taking roots ($T(\sqrt n)$) gives **logarithmic or doubly logarithmic** growth.
- The more the problem shrinks per call, the faster the algorithm. Binary search beats linear search because halving reaches 1 in $\log_2 n$ steps while subtracting 1 takes $n$. That is the answer to the first "Pause and predict".

# How recurrences are assessed at university
Recurrence questions come in four types, and each has a reliable method.

1. **Set up a recurrence.** "Let $T(n)$ be the number of comparisons (or moves, or strings). Show that $T(n) = \dots$." Method: describe the recursive structure in words first (what happens to the first element, the largest disc, the first character), give the base cases explicitly, and justify each term. For a minimum, argue both $\le$ (a strategy) and $\ge$ (why nothing does better).
2. **Solve exactly.** Method: classify (linear homogeneous, linear inhomogeneous, other), apply the characteristic-equation method, fit constants **after** adding the particular solution, then **check** at least two terms. If asked to "prove", follow with an induction.
3. **Solve asymptotically.** Method: identify $a$, $b$, $f(n)$; state which theorem and which case you are using and why the hypotheses hold; for uneven splits use Akra–Bazzi; if neither applies, draw the recursion tree and sum levels.
4. **Find the error.** Typical traps: $O(\cdot)$ inside an induction hypothesis, fitting initial conditions before adding the particular solution, a forgotten resonance factor, applying the master theorem to a subtractive recurrence, or a recursive count that double-counts.

Tripos and MIT problem sets often combine types 1 and 3: "Write a recurrence for the running time of this algorithm and solve it." Marks are given for the recurrence, its base case, the method and the answer, so a correct answer with no recurrence earns little. Stanford CS161 problem sets also ask you to compare two algorithms by solving their recurrences, so practise stating answers in $\Theta$ form with the leading behaviour made explicit.

# Worked examples
::: example d1 | Guess and verify
A sequence satisfies $a_0 = 0$ and $a_n = a_{n-1} + 2n - 1$ for $n \ge 1$. Guess a closed form and prove it by induction.
--- solution
**Compute.** $a_1 = 1$, $a_2 = 4$, $a_3 = 9$, $a_4 = 16$, $a_5 = 25$.

**Guess.** $a_n = n^2$.

**Prove.** Let $P(n)$ be "$a_n = n^2$". Base case: $a_0 = 0 = 0^2$. Inductive step: assume $a_{n-1} = (n-1)^2$ for some $n \ge 1$. Then
$$a_n = (n-1)^2 + 2n - 1 = n^2 - 2n + 1 + 2n - 1 = n^2.$$
So $P(n)$ holds for all $n \ge 0$. $\blacksquare$

**Comment.** This is the statement that the sum of the first $n$ odd numbers is $n^2$. The characteristic root is 1 and the forcing is linear, so resonance predicts a quadratic, as found.
:::

::: example d2 | Distinct real roots
Solve $f(0) = 2$, $f(1) = 1$, $f(n) = f(n-1) + 6f(n-2)$ for $n \ge 2$.
--- solution
**Characteristic equation.** $r^2 = r + 6$, so $r^2 - r - 6 = (r - 3)(r + 2) = 0$, roots $3$ and $-2$.

**General solution.** $f(n) = A \cdot 3^n + B(-2)^n$.

**Constants.** $n = 0$: $A + B = 2$. $n = 1$: $3A - 2B = 1$. Adding twice the first to the second: $5A = 5$, so $A = 1$ and $B = 1$.

**Answer.** $f(n) = 3^n + (-2)^n$.

**Check.** Recurrence: $2, 1, 13, 19, 97$. Formula: $1 + 1 = 2$, $3 - 2 = 1$, $9 + 4 = 13$, $27 - 8 = 19$, $81 + 16 = 97$. ✓
:::

::: example d2 | Three recurrences, one theorem
Find the asymptotic solution of each, stating which case of the master theorem applies.

(a) $T(n) = 9T(n/3) + n^2$. (b) $T(n) = 2T(n/4) + \sqrt n$. (c) $T(n) = 3T(n/4) + n$.
--- solution
(a) $a = 9$, $b = 3$, $c = 2$, $\log_3 9 = 2 = c$: **case 2**, $T(n) = \Theta(n^2 \log n)$.

(b) $a = 2$, $b = 4$, $c = \tfrac12$, $\log_4 2 = \tfrac12 = c$: **case 2**, $T(n) = \Theta(\sqrt n \log n)$.

(c) $a = 3$, $b = 4$, $c = 1$, $\log_4 3 \approx 0.792 < 1$: **case 3**, root dominates, $T(n) = \Theta(n)$. (The ratio $a/b^c = 3/4 < 1$ confirms the levels shrink geometrically.)

**Comment.** Always compute $\log_b a$ before deciding; (b) looks like case 1 or 3 at a glance but is a tie.
:::

::: example d3 | Resonance with a repeated root
Solve $f(0) = 0$, $f(1) = 0$, $f(n) = 4f(n-1) - 4f(n-2) + 2^n$ for $n \ge 2$.
--- solution
**Homogeneous part.** $r^2 - 4r + 4 = (r - 2)^2$, a double root 2: $h(n) = (A + Bn)2^n$.

**Particular solution.** The forcing $2^n$ involves the root 2, which has multiplicity 2, so guess $p(n) = k n^2 2^n$. Substituting and dividing by $2^n$:
$$k n^2 = 2k(n-1)^2 - k(n-2)^2 + 1 = k(2n^2 - 4n + 2 - n^2 + 4n - 4) + 1 = k(n^2 - 2) + 1.$$
So $0 = -2k + 1$ and $k = \tfrac12$: $p(n) = n^2 2^{n-1}$.

**Fit constants to the full solution** $f(n) = (A + Bn)2^n + n^2 2^{n-1}$. $f(0) = 0$ gives $A = 0$. $f(1) = 0$ gives $2B + 1 = 0$, so $B = -\tfrac12$.

**Answer.** $f(n) = -n 2^{n-1} + n^2 2^{n-1} = n(n-1)2^{n-1}$.

**Check.** Recurrence: $f(2) = 0 - 0 + 4 = 4$, $f(3) = 16 - 0 + 8 = 24$, $f(4) = 96 - 16 + 16 = 96$. Formula: $2 \cdot 1 \cdot 2 = 4$, $3 \cdot 2 \cdot 4 = 24$, $4 \cdot 3 \cdot 8 = 96$. ✓
:::

::: example d3 | Akra–Bazzi on an uneven split
An algorithm on $n$ items does $\Theta(n^2)$ work and then recurses on two pieces of sizes $n/2$ and $n/4$, plus a third piece of size $n/4$. Find its running time. Then do the same if the work outside the calls is only $\Theta(n)$.
--- solution
$T(n) = T(n/2) + 2T(n/4) + g(n)$. Find $p$: $(1/2)^p + 2(1/4)^p = 1$. At $p = 1$: $\tfrac12 + \tfrac12 = 1$, so $p = 1$ (unique, because the left side is decreasing).

**With $g(n) = n^2$.** $\int_1^x \frac{u^2}{u^2}\,du = x - 1$, so $T = \Theta(x(1 + x - 1)) = \Theta(n^2)$: the root's quadratic work dominates.

**With $g(n) = n$.** $\int_1^x \frac{u}{u^2}\,du = \ln x$, so $T = \Theta(n \log n)$: the pieces add up to the whole, every level does about $n$ work, and there are $\Theta(\log n)$ levels.

**Comment.** For $g(n) = n^c$, Akra–Bazzi reproduces the three master-theorem cases with $p$ in place of $\log_b a$: $c > p$ gives $n^c$, $c = p$ gives $n^p \log n$, $c < p$ gives $n^p$.
:::

::: stretch | The Josephus problem
$n$ people stand in a circle, numbered $1$ to $n$. Starting from person 1, every second person is eliminated (2, then 4, and so on, wrapping round) until one remains. Let $J(n)$ be the survivor.

(a) Show that $J(1) = 1$, $J(2n) = 2J(n) - 1$ and $J(2n + 1) = 2J(n) + 1$ for $n \ge 1$.
(b) Writing $n = 2^m + \ell$ with $0 \le \ell < 2^m$, prove by strong induction that $J(n) = 2\ell + 1$.
(c) Find $J(100)$, and describe $J(n)$ as an operation on the binary digits of $n$.

--- solution
**(a)** $J(1) = 1$ trivially. With $2n$ people, the first trip round eliminates $2, 4, \dots, 2n$ and leaves $1, 3, \dots, 2n - 1$, with the count restarting at person 1 (person $2n$ was just eliminated, so 1 is skipped and 3 goes next). This is exactly the original game on $n$ people, with person $k$ of the small game wearing the label $2k - 1$. So $J(2n) = 2J(n) - 1$.

With $2n + 1$ people, the first trip eliminates $2, 4, \dots, 2n$, and then person $2n + 1$ survives while person 1 is eliminated. The remaining people are $3, 5, \dots, 2n + 1$, with the count starting at 3 (3 is skipped and 5 goes next). This is the game on $n$ people with person $k$ relabelled $2k + 1$. So $J(2n + 1) = 2J(n) + 1$.

**(b)** Claim: if $n = 2^m + \ell$ with $0 \le \ell < 2^m$, then $J(n) = 2\ell + 1$. Use strong induction on $n$. Base case $n = 1$: $m = 0$, $\ell = 0$, and $J(1) = 1$. ✓

Step: let $n \ge 2$ and assume the claim for every smaller positive integer. Then $m \ge 1$.

- If $n$ is even, $\ell$ is even and $n/2 = 2^{m-1} + \ell/2$ with $0 \le \ell/2 < 2^{m-1}$. By hypothesis $J(n/2) = \ell + 1$, so $J(n) = 2(\ell + 1) - 1 = 2\ell + 1$.
- If $n$ is odd, $\ell$ is odd and $(n-1)/2 = 2^{m-1} + (\ell - 1)/2$ with $0 \le (\ell-1)/2 < 2^{m-1}$. By hypothesis $J((n-1)/2) = \ell$, so $J(n) = 2\ell + 1$.

In both cases the claim holds for $n$, completing the induction. $\blacksquare$

**(c)** $100 = 64 + 36$, so $J(100) = 2 \times 36 + 1 = 73$. In binary, $n = 1b_{m-1}\dots b_0$ and $\ell = b_{m-1}\dots b_0$, so $2\ell + 1 = b_{m-1}\dots b_0 1$: **$J(n)$ is $n$ with its leading 1 moved to the end.** Check: $100 = 1100100_2$ becomes $1001001_2 = 73$. A direct simulation agrees for every $n < 300$.

**Comment.** The recurrence divides $n$ by 2, but it is not a master-theorem recurrence, since we want an exact answer; the method was guess (from a table of small values: $1, 1, 3, 1, 3, 5, 7, 1, \dots$) and verify by strong induction, with the even and odd cases mirroring the two halves of the recurrence.
:::

# Common mistakes
- **Forgetting base cases**, or giving too few. A recurrence of order $d$ needs $d$ initial values; a step that reaches back to $n - 3$ needs three.
- **Fitting initial values to the homogeneous part alone**, before adding the particular solution. Fit them to the complete solution.
- **Missing resonance.** If the forcing term is $s^n$ and $s$ is a characteristic root (including $s = 1$ for constant or polynomial forcing), the plain guess fails; multiply by $n$ (or $n^m$ for a root of multiplicity $m$).
- **Using $O(\cdot)$ in an induction hypothesis.** It hides a constant that grows with each step. Use explicit constants.
- **Applying the master theorem to $T(n-1)$ recurrences.** It is only for $T(n/b)$.
- **Comparing $f(n)$ with $n$ instead of $n^{\log_b a}$.** The critical exponent is $\log_b a$, not 1.
- **Confusing $\log_b a$ and $\log_a b$.** The number of leaves is $a^{\log_b n} = n^{\log_b a}$; check with merge sort ($\log_2 2 = 1$) or Karatsuba ($\log_2 3 > 1$).
- **Assuming the dominant root always dominates.** If its coefficient is zero, it vanishes.
- **Recursive counts that are not partitions.** Classify by a feature that every object has exactly one of.

# Exam technique
- Always **check** an exact solution against two or three terms computed from the recurrence. It takes a minute and catches almost every algebra slip.
- When setting up a recurrence, write a sentence for each term: "two recursive calls on halves, each costing $T(n/2)$, plus at most $n - 1$ comparisons to merge."
- For a master theorem answer, write $a$, $b$, $f(n)$, $\log_b a$, the case, and the answer, in that order. Examiners award marks for each.
- If a recurrence fits no theorem, draw three levels of the recursion tree and write each level's total. The pattern usually appears.
- If asked to "prove" a closed form, give an induction even if you found the form by a systematic method.
- For numerical answers, a quick program (or a table by hand for small $n$) is a legitimate check; say so in coursework.

# Board notes
- **MIT 6.1200 / 6.042J**: the textbook chapter *Recurrences* covers Towers of Hanoi, merge sort, linear recurrences (homogeneous and inhomogeneous) and divide-and-conquer recurrences via Akra–Bazzi, ending with "a feel for recurrences". MIT states Akra–Bazzi rather than the master theorem.
- **MIT 6.006, Stanford CS161 and CLRS**: use the master theorem (with the regularity condition in case 3) and recursion trees, and the substitution method for bounds.
- **Cambridge Part IA**: Foundations of Computer Science sets up and solves recurrences for the cost of functional programs (for example, naive Fibonacci and sorting); the Algorithms course uses recursion trees and the master theorem; Discrete Mathematics proves closed forms by induction.
- **A level**: recurrence relations appear as sequences $u_{n+1} = f(u_n)$, and Further Mathematics proves closed forms by induction. Divide-and-conquer analysis is university material. The auxiliary (characteristic) equation method for first- and second-order linear recurrences does appear in some Further Mathematics options, such as Edexcel's Further Pure 2 and OCR's Additional Pure Mathematics, so check whether you have met it; this lesson goes further, with repeated and complex roots, resonance and higher orders.

# Connections
- *Proof methods and well-ordering*: every closed form here is proved by induction or strong induction.
- *Counting and generating functions*: generating functions solve linear recurrences by partial fractions, and counting problems produce recurrences.
- *Graph theory*: recurrences count spanning trees and matchings of families of graphs.
- Algorithms: merge sort, binary search, Karatsuba, Strassen and median of medians are analysed by exactly these recurrences; dynamic programming evaluates recurrences efficiently by storing earlier terms.
- Linear algebra: the characteristic equation is the characteristic polynomial of the companion matrix, and $F(n)$ can be computed by powering the matrix $\begin{pmatrix}1&1\\1&0\end{pmatrix}$ in $O(\log n)$ multiplications.
- Further Mathematics: second-order linear differential equations have the same structure (auxiliary equation, complementary function, particular integral, resonance).
- Probability: expected running times of randomised algorithms (randomised quicksort) satisfy recurrences of the same kind, met in the next lesson.

# Summary
- A recurrence defines a sequence from earlier terms; recursive algorithms have recursive costs.
- **Guess and verify**: compute small cases, guess, prove by induction. Plug and chug and recursion trees find the guess systematically.
- **Homogeneous linear**: characteristic equation; distinct roots give $\sum A_i r_i^n$; a root of multiplicity $m$ gives $(A_0 + A_1 n + \dots + A_{m-1}n^{m-1})r^n$; complex roots give oscillation with growth set by their modulus.
- **Inhomogeneous linear**: general solution = particular + homogeneous; guess a particular solution of the forcing term's shape, multiplied by $n^m$ if it resonates with a root of multiplicity $m$; fit initial values last.
- **Master theorem** for $aT(n/b) + \Theta(n^c)$: compare $c$ with $\log_b a$. Smaller: $\Theta(n^{\log_b a})$; equal: $\Theta(n^c \log n)$; larger: $\Theta(n^c)$. It is a geometric series with ratio $a/b^c$.
- **Akra–Bazzi**: solve $\sum a_i b_i^p = 1$, then $T = \Theta\big(x^p(1 + \int_1^x g(u)/u^{p+1}\,du)\big)$. Floors and ceilings do not change the answer.
- Never use $O(\cdot)$ in an induction hypothesis; use explicit constants.

# Sources
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J; revised edition of 2017, free PDF linked from MIT OpenCourseWare), Chapter 22, Recurrences: 22.1 the Towers of Hanoi (guess and verify, plug and chug), 22.2 merge sort, 22.3 linear recurrences (homogeneous and inhomogeneous, with the method for guessing particular solutions), 22.4 divide-and-conquer recurrences (the Akra–Bazzi theorem), 22.5 a feel for recurrences. The false $O(n)$ proof follows the warning in 22.4.
- MIT OpenCourseWare 6.1200J (Spring 2024), Lecture 7 notes, Recurrences: Towers of Hanoi, selection sort, merge sort and the master theorem with binary search and Karatsuba.
- MIT OpenCourseWare 6.042J (Fall 2010), Lecture 14, Divide and Conquer Recurrences (video and recitation 14 solutions).
- T. Cormen, C. Leiserson, R. Rivest and C. Stein, *Introduction to Algorithms* (3rd edition), Chapter 4, for the master theorem with its regularity condition and the substitution and recursion-tree methods.
- M. Akra and L. Bazzi, "On the solution of linear recurrence equations", *Computational Optimization and Applications* 10 (1998), and T. Leighton's note "Notes on better master theorems for divide-and-conquer recurrences" (1996), for the theorem as stated.
- R. L. Graham, D. E. Knuth and O. Patashnik, *Concrete Mathematics*, Chapter 1, for the Josephus problem in the stretch.
- Every closed form, table entry and numerical claim (Hanoi counts, both Hanoi variants, worst-case merge sort comparisons by brute force over all permutations up to 8 items, the exact formula for all $n$ below 3000, the viz counter of 24, all worked examples, the complex-root sequence, the Akra–Bazzi exponent 0.840 for median of medians, the master-theorem ratio checks, the change-of-variable formula, the no-00 string counts and the Josephus formula for $n < 300$) was checked by running Python.

# Retrieval
Q: What recurrence gives the minimum number of Towers of Hanoi moves, and what is its solution?
A: T(1) = 1, T(n) = 2T(n−1) + 1; T(n) = 2^n − 1.
Q: What is the worst-case comparison count of merge sort for n = 2^k?
A: n log₂ n − n + 1 (from T(n) = 2T(n/2) + n − 1, T(1) = 0).
Q: What is the characteristic equation of f(n) = a₁f(n−1) + a₂f(n−2)?
A: r² = a₁r + a₂.
Q: What solutions does a double characteristic root r contribute?
A: r^n and n·r^n, so (A + Bn)r^n.
Q: When must you multiply the guessed particular solution by n?
A: When the forcing term's base (s in s^n, or 1 for polynomials) is a characteristic root: resonance.
Q: At what stage do you fit the initial values in an inhomogeneous recurrence?
A: Last, to the full solution (particular plus homogeneous).
Q: State the three cases of the master theorem for T(n) = aT(n/b) + Θ(n^c).
A: c < log_b a: Θ(n^{log_b a}); c = log_b a: Θ(n^c log n); c > log_b a: Θ(n^c).
Q: In the recursion tree for aT(n/b) + n^c, what is the ratio of successive level totals?
A: a / b^c.
Q: How do you find p in the Akra–Bazzi theorem?
A: Solve Σ aᵢ bᵢ^p = 1.
Q: Why does median of medians run in linear time?
A: 1/5 + 7/10 < 1, so p < 1 (about 0.84) and the root's Θ(n) work dominates.
Q: What is wrong with proving T(n) = O(n) by induction with hypothesis "T(n/2) = O(n/2)"?
A: O hides a constant that grows at each step; induction needs an explicit bound like T(n) ≤ kn.
Q: What does T(n) = 2T(√n) + log n solve to?
A: Θ(log n · log log n), by substituting n = 2^m.

# Questions
::: q mcq d1 id=rec-01 sec=1
Binary search on a sorted array of $n$ items has running time satisfying which recurrence?
- [ ] $T(n) = T(n-1) + 1$
- [x] $T(n) = T(n/2) + \Theta(1)$
- [ ] $T(n) = 2T(n/2) + \Theta(1)$
- [ ] $T(n) = 2T(n/2) + \Theta(n)$
- [ ] $T(n) = T(n/2) + \Theta(n)$
--- explanation
One comparison halves the range, then one recursive call on half the items. $T(n-1) + 1$ is linear search; $2T(n/2) + \Theta(1)$ searches both halves (a tree traversal, $\Theta(n)$); $2T(n/2) + \Theta(n)$ is merge sort; $T(n/2) + \Theta(n)$ would copy the half array at each step.
:::

::: q numeric d1 id=rec-02 sec=2 answer=255 tol=0
What is the minimum number of moves needed to solve the Towers of Hanoi with 8 discs?
--- explanation
$T(n) = 2^n - 1$, so $T(8) = 255$.
:::

::: q mcq d2 id=rec-03 sec=2
In the Towers of Hanoi argument, which observation proves the **lower bound** $T(n) \ge 2T(n-1) + 1$?
- [ ] The recursive strategy uses exactly $2T(n-1) + 1$ moves.
- [x] Before the largest disc's first move and after its last move, the other $n - 1$ discs must each time be moved as a complete tower, and the largest disc moves at least once.
- [ ] The number of moves doubles with each extra disc.
- [ ] There are only three pegs.
- [ ] Induction shows $T(n) = 2^n - 1$.
--- explanation
The strategy gives only the upper bound. Induction proves the closed form from the recurrence, so it cannot justify the recurrence itself. "Doubles" is a consequence, not a reason.
:::

::: q numeric d2 id=rec-04 sec=2 answer=80 tol=0
In the variant where discs may only move between adjacent pegs, moving $n$ discs from one end peg to the other takes $T(n) = 3T(n-1) + 2$ moves with $T(1) = 2$. How many moves for 4 discs?
--- explanation
$T(n) = 3^n - 1$: $2, 8, 26, 80$. So $T(4) = 80$.
:::

::: q numeric d2 id=rec-05 sec=3 answer=49 tol=0
Using $T(1) = 0$ and $T(n) = 2T(n/2) + n - 1$, find the worst-case number of comparisons merge sort makes on 16 items.
--- explanation
$n\log_2 n - n + 1 = 64 - 16 + 1 = 49$. Directly: $T(2) = 1$, $T(4) = 5$, $T(8) = 17$, $T(16) = 2 \cdot 17 + 15 = 49$.
:::

::: q mcq d2 id=rec-06 sec=4
In the recursion tree for $T(n) = 4T(n/2) + n$, what is the total work at depth $i$?
- [ ] $n$
- [ ] $n / 2^i$
- [x] $2^i n$
- [ ] $4^i n$
- [ ] $n^2 / 4^i$
--- explanation
There are $4^i$ nodes, each of size $n/2^i$, so $4^i \cdot n/2^i = 2^i n$. $4^i n$ forgets that each subproblem is smaller; $n$ is the merge sort answer, where $a = b$.
:::

::: q mcq d2 id=rec-07 sec=4
For $T(n) = aT(n/b) + n^c$, where is most of the work done when $a/b^c > 1$?
- [ ] At the root
- [ ] Equally at every level
- [x] At the leaves
- [ ] It depends on the base case only
- [ ] Nowhere: the recursion does not terminate
--- explanation
Level totals form a geometric series with ratio $a/b^c$. Ratio above 1 means the totals grow with depth, so the last level, the leaves, dominates: $\Theta(n^{\log_b a})$.
:::

::: q mcq d1 id=rec-08 sec=5
What is the general solution of $f(n) = 7f(n-1) - 12f(n-2)$?
- [ ] $A \cdot 7^n + B \cdot 12^n$
- [x] $A \cdot 3^n + B \cdot 4^n$
- [ ] $A \cdot (-3)^n + B \cdot (-4)^n$
- [ ] $(A + Bn) \cdot 3^n$
- [ ] $A \cdot 2^n + B \cdot 6^n$
--- explanation
$r^2 - 7r + 12 = (r - 3)(r - 4)$. Using the coefficients as roots is a classic slip; the negative roots come from a sign error ($r^2 + 7r + 12$); $2$ and $6$ multiply to 12 but add to 8, not 7.
:::

::: q numeric d2 id=rec-09 sec=5 answer=454 tol=0
With $f(0) = 1$, $f(1) = 4$ and $f(n) = 5f(n-1) - 6f(n-2)$, find $f(5)$.
--- explanation
$f(n) = 2\cdot 3^n - 2^n$, so $f(5) = 486 - 32 = 454$. Iterating: $1, 4, 14, 46, 146, 454$.
:::

::: q mcq d2 id=rec-10 sec=6
A linear recurrence has characteristic roots $2, 2, 2$ and $5$. Which is its general solution?
- [ ] $A \cdot 2^n + B \cdot 5^n$
- [ ] $(A + Bn)2^n + C \cdot 5^n$
- [x] $(A + Bn + Cn^2)2^n + D \cdot 5^n$
- [ ] $(A + Bn + Cn^2 + Dn^3)2^n$
- [ ] $A \cdot 8^n + B \cdot 5^n$
--- explanation
A root of multiplicity 3 contributes $2^n, n2^n, n^2 2^n$; the simple root 5 contributes $5^n$. Four roots need four constants. The other options have too few constants, or lose the root 5, or multiply roots instead of using multiplicity.
:::

::: q numeric d2 id=rec-11 sec=6 answer=144 tol=0
With $f(0) = 1$, $f(1) = 6$ and $f(n) = 4f(n-1) - 4f(n-2)$, find $f(4)$.
--- explanation
$f(n) = (1 + 2n)2^n$, so $f(4) = 9 \times 16 = 144$. Iterating: $1, 6, 20, 56, 144$.
:::

::: q mcq d3 id=rec-12 sec=6
The sequence $f(0) = 0$, $f(1) = 1$, $f(n) = 2f(n-1) - 2f(n-2)$ has complex characteristic roots $1 \pm i$. Which statement about $f$ is true?
- [ ] It is eventually constant.
- [ ] It is never negative.
- [x] It changes sign infinitely often, and $|f(n)|$ grows roughly like $(\sqrt2)^n$.
- [ ] It grows like $2^n$ with no sign changes.
- [ ] It is periodic with period 4.
--- explanation
$f(n) = 2^{n/2}\sin(n\pi/4)$: $0, 1, 2, 2, 0, -4, -8, -8, 0, 16, \dots$. The argument $\pi/4$ makes it oscillate (sign pattern repeating every 8 terms); the modulus $\sqrt2$ sets the growth. It is not periodic because the size keeps growing.
:::

::: q mcq d2 id=rec-13 sec=7
What form should you try for a particular solution of $f(n) = 3f(n-1) + 5 \cdot 3^n$?
- [ ] $k \cdot 3^n$
- [x] $kn \cdot 3^n$
- [ ] $k \cdot 5^n$
- [ ] $kn$
- [ ] $k$
--- explanation
The forcing base 3 is a characteristic root (of $r = 3$), so $k \cdot 3^n$ fails (it gives $k = k + 5$). Multiply by $n$: $kn3^n = 3k(n-1)3^{n-1} + 5\cdot3^n$ gives $k = 5$.
:::

::: q numeric d2 id=rec-14 sec=7 answer=211 tol=0
With $f(0) = 1$ and $f(n) = 2f(n-1) + 3^n$, find $f(4)$.
--- explanation
$f(n) = 3^{n+1} - 2^{n+1}$, so $f(4) = 243 - 32 = 211$. Iterating: $1, 5, 19, 65, 211$.
:::

::: q mcq d2 id=rec-15 sec=8
Solve $T(n) = 8T(n/2) + n^2$ asymptotically.
- [ ] $\Theta(n^2)$
- [ ] $\Theta(n^2 \log n)$
- [x] $\Theta(n^3)$
- [ ] $\Theta(n^8)$
- [ ] $\Theta(n^4)$
--- explanation
$\log_2 8 = 3 > 2 = c$: case 1, leaves dominate, $\Theta(n^3)$. This is naive divide-and-conquer matrix multiplication; Strassen's 7 products reduce the exponent to $\log_2 7 \approx 2.807$.
:::

::: q mcq d3 id=rec-16 sec=8
Which recurrence is **not** covered by the polynomial form of the master theorem?
- [ ] $T(n) = 2T(n/2) + n$
- [ ] $T(n) = 5T(n/3) + n^2$
- [x] $T(n) = 2T(n/2) + n\log n$
- [ ] $T(n) = T(n/2) + 1$
- [ ] $T(n) = 16T(n/4) + n^2$
--- explanation
$n\log n$ is not $\Theta(n^c)$ for any $c$: it is larger than $n^{\log_2 2} = n$ but not polynomially larger. A recursion tree gives $\Theta(n\log^2 n)$. The others are cases 2, 3 ($\log_3 5 \approx 1.46 < 2$), 2 and 2.
:::

::: q mcq d3 id=rec-17 sec=9
For $T(n) = T(n/4) + T(n/2) + n$, what does the Akra–Bazzi theorem give?
- [ ] $\Theta(n \log n)$, because there are two recursive calls
- [x] $\Theta(n)$, because $(1/4)^p + (1/2)^p = 1$ has a root $p < 1$
- [ ] $\Theta(n^{0.75})$
- [ ] $\Theta(n^2)$
- [ ] The theorem does not apply to unequal sizes
--- explanation
At $p = 1$ the sum is $\tfrac34 < 1$, so $p < 1$ and $\int_1^x u^{-p}\,du = \Theta(x^{1-p})$, giving $\Theta(x^p \cdot x^{1-p}) = \Theta(n)$. The pieces total $3n/4$, so the work shrinks geometrically. Akra–Bazzi exists precisely for unequal sizes; $n^p$ with $p \approx 0.69$ is only the leaf contribution.
:::

::: q mcq d2 id=rec-18 sec=10
How many binary strings of length 6 contain no two consecutive zeros?
- [ ] 13
- [x] 21
- [ ] 32
- [ ] 34
- [ ] 64
--- explanation
$s_n = s_{n-1} + s_{n-2}$ with $s_1 = 2$, $s_2 = 3$: $2, 3, 5, 8, 13, 21$. 13 is length 5; 34 is length 7; 64 counts all strings.
:::

::: q mcq d2 id=rec-19 sec=10
What is the asymptotic solution of $T(n) = T(\sqrt n) + 1$?
- [ ] $\Theta(\log n)$
- [x] $\Theta(\log\log n)$
- [ ] $\Theta(\sqrt n)$
- [ ] $\Theta(1)$
- [ ] $\Theta(\log n \log\log n)$
--- explanation
With $n = 2^m$ and $S(m) = T(2^m)$: $S(m) = S(m/2) + 1$, binary search's recurrence, so $S(m) = \Theta(\log m)$ and $T(n) = \Theta(\log\log n)$. The last option is the answer for $2T(\sqrt n) + \log n$.
:::

::: q mcq d2 id=rec-20 sec=11
An exam asks: "Write a recurrence for the running time of this algorithm and solve it." Which answer earns the most credit?
- [ ] "$\Theta(n\log n)$, because it is divide and conquer."
- [ ] A correct recurrence with no base case and no method.
- [x] A recurrence with each term justified and a base case, then the named theorem and case with $a$, $b$, $f(n)$ and $\log_b a$, then the answer.
- [ ] A table of running times measured on a computer.
- [ ] The answer with a note that the master theorem always applies.
--- explanation
Marks go to the recurrence, its base case, the method with its hypotheses, and the answer. Measurements suggest but do not prove; "the master theorem always applies" is false.
:::

::: q written d2 id=rec-21 sec=5 marks=6
Solve the recurrence $a_0 = 3$, $a_1 = 1$, $a_n = 2a_{n-1} + 3a_{n-2}$ for $n \ge 2$, and verify your answer for $n = 2$ and $n = 3$.
--- markscheme
- M1 Writes the characteristic equation $r^2 - 2r - 3 = 0$.
- A1 Roots $3$ and $-1$.
- M1 General solution $A\cdot 3^n + B(-1)^n$.
- M1 Uses initial values: $A + B = 3$, $3A - B = 1$.
- A1 $A = 1$, $B = 2$, so $a_n = 3^n + 2(-1)^n$.
- B1 Verifies $a_2 = 11$ and $a_3 = 25$ from both the recurrence and the formula.
--- model
The characteristic equation is $r^2 = 2r + 3$, that is $(r - 3)(r + 1) = 0$, with roots $3$ and $-1$. So $a_n = A \cdot 3^n + B(-1)^n$. From $a_0 = 3$: $A + B = 3$. From $a_1 = 1$: $3A - B = 1$. Adding, $4A = 4$, so $A = 1$ and $B = 2$. Hence $a_n = 3^n + 2(-1)^n$.

Check: the recurrence gives $a_2 = 2(1) + 3(3) = 11$ and $a_3 = 2(11) + 3(1) = 25$; the formula gives $9 + 2 = 11$ and $27 - 2 = 25$. $\blacksquare$
--- explanation
The check is cheap and catches most sign errors in the roots.
:::

::: q written d3 id=rec-22 sec=7 marks=7
Solve $f(0) = 2$, $f(n) = 4f(n-1) - 3n$ for $n \ge 1$, and prove your answer by induction.
--- markscheme
- M1 Homogeneous solution $A\cdot 4^n$.
- M1 Tries a linear particular solution $p(n) = un + v$ and substitutes.
- A1 Obtains $u = 1$, $v = \tfrac43$ (from $u = 4u - 3$ and $v = 4v - 4u$).
- M1 Fits $f(0) = 2$ to the full solution $A\cdot 4^n + n + \tfrac43$, getting $A = \tfrac23$.
- A1 $f(n) = \dfrac{2\cdot 4^n + 3n + 4}{3}$.
- M1 Induction: base case $f(0) = (2 + 0 + 4)/3 = 2$.
- A1 Inductive step: $4\cdot\frac{2\cdot4^{n-1} + 3(n-1) + 4}{3} - 3n = \frac{2\cdot 4^n + 12n + 4 - 9n}{3} = \frac{2 \cdot 4^n + 3n + 4}{3}$.
--- model
**Homogeneous part.** $f(n) = 4f(n-1)$ gives $A\cdot4^n$.

**Particular solution.** The forcing $-3n$ is linear and 1 is not a characteristic root, so try $p(n) = un + v$:
$$un + v = 4\big(u(n-1) + v\big) - 3n = (4u - 3)n + (4v - 4u).$$
So $u = 4u - 3$, giving $u = 1$, and $v = 4v - 4$, giving $v = \tfrac43$.

**Full solution.** $f(n) = A\cdot 4^n + n + \tfrac43$, and $f(0) = 2$ gives $A + \tfrac43 = 2$, so $A = \tfrac23$:
$$f(n) = \frac{2\cdot 4^n + 3n + 4}{3}.$$

**Proof by induction.** For $n = 0$: $(2 + 0 + 4)/3 = 2$. ✓ Assume the formula for $n - 1$ with $n \ge 1$. Then
$$f(n) = 4\cdot\frac{2\cdot 4^{n-1} + 3(n-1) + 4}{3} - 3n = \frac{2\cdot 4^n + 12n + 4 - 9n}{3} = \frac{2\cdot4^n + 3n + 4}{3}.$$
So the formula holds for all $n \ge 0$. (Values: $2, 5, 14, 47$.) $\blacksquare$
--- explanation
A common slip is fitting $f(0) = 2$ to $A\cdot4^n$ alone, which gives $A = 2$ and fails at $n = 1$.
:::

::: q written d3 id=rec-23 sec=9 marks=6
A student claims that $T(n) = 2T(n/2) + n$, $T(1) = 1$, satisfies $T(n) = O(n)$, with this proof: "Assume $T(n/2) = O(n/2)$. Then $T(n) = 2\,O(n/2) + n = O(n)$." Explain the error, and give a correct proof that $T(n) \le n\log_2 n + n$ for all powers of 2, $n \ge 1$.
--- markscheme
- B1 Identifies that $O(\cdot)$ hides a constant, so "$T(n) = O(n)$" is not a predicate on a single $n$.
- B1 Explains that the constant grows by 1 at each step (from $k$ to $k + 1$), so after $\log_2 n$ steps it is not constant; the claim is in fact false since $T(n) = n\log_2 n + n$.
- M1 States an explicit hypothesis: $T(m) \le m\log_2 m + m$ for $m = n/2$.
- B1 Base case $T(1) = 1 \le 0 + 1$.
- M1 Substitutes: $T(n) \le 2\left(\frac n2(\log_2 n - 1) + \frac n2\right) + n$.
- A1 Simplifies to $n\log_2 n + n$ and concludes.
--- model
"$T(n) = O(n)$" means there is a fixed constant $k$ with $T(n) \le kn$ for all large $n$; it is a property of the whole function, not of one value. Writing the step with constants shows the error: from $T(n/2) \le k(n/2)$ we only get $T(n) \le kn + n = (k + 1)n$, so the constant increases by 1 at every level, and after $\log_2 n$ levels it is $k + \log_2 n$, which is not a constant. Indeed the claim is false.

**Correct proof.** Let $P(n)$: $T(n) \le n\log_2 n + n$, for $n$ a power of 2. Base: $T(1) = 1 \le 1\cdot 0 + 1$. Step: assume $P(n/2)$ for some power of 2, $n \ge 2$. Then
$$T(n) = 2T(n/2) + n \le 2\left(\frac n2\left(\log_2 n - 1\right) + \frac n2\right) + n = n\log_2 n - n + n + n = n\log_2 n + n.$$
So $P(n)$ holds for every power of 2. (In fact equality holds throughout.) $\blacksquare$
--- explanation
The general rule: in an induction, state bounds with explicit constants, and check that the same constant comes out at the end of the step.
:::

::: q mcq d1 id=rec-24 sec=2 kind=detail
What is the name of the method that computes small cases, conjectures a closed form, and then proves it by induction?
- [ ] Plug and chug
- [x] Guess and verify
- [ ] The substitution of variables
- [ ] Recursion trees
- [ ] The characteristic equation
--- explanation
MIT's textbook calls it "guess and verify". Plug and chug (iteration) unrolls the recurrence; recursion trees picture it; the characteristic equation is for linear recurrences.
:::

::: q mcq d2 id=rec-25 sec=3 kind=detail
Why does merging two sorted lists of total length $n$ take **at most** $n - 1$ comparisons rather than $n$?
- [ ] Because the first item never needs comparing.
- [x] Because each comparison outputs one item, and once one list is empty the rest are copied without comparisons, so the last item is never compared.
- [ ] Because the two lists have equal length.
- [ ] Because one comparison can output two items.
- [ ] Because comparisons are only counted at the leaves.
--- explanation
At least one item, the last, is output with the other list already exhausted. Equal lengths are not needed for this bound.
:::

::: q numeric d2 id=rec-26 sec=4 kind=detail answer=24 tol=0
The merge sort visual on 8 items counts every item placed during a merge. What number does it report at the end?
--- explanation
Each of the $\log_2 8 = 3$ levels of merging places all 8 items, giving $3 \times 8 = 24$, the solution $n\log_2 n$ of $T(n) = 2T(n/2) + n$ with $T(1) = 0$. True comparisons at worst number 17.
:::

::: q mcq d2 id=rec-27 sec=5 kind=detail
For which $n$ is $F(n)$ (Fibonacci, $F(0) = 0$, $F(1) = 1$) equal to the integer nearest to $\varphi^n / \sqrt5$?
- [ ] Only for $n \ge 2$
- [ ] Only for even $n$
- [x] For every $n \ge 0$
- [ ] Only for large $n$
- [ ] Never exactly; it is only asymptotic
--- explanation
The error term is $|\psi^n/\sqrt5| \le 1/\sqrt5 \approx 0.447 < \tfrac12$ for all $n \ge 0$, so rounding always gives $F(n)$ exactly.
:::

::: q mcq d2 id=rec-28 sec=7 kind=detail
Selection sort's comparison count satisfies $T(1) = 0$, $T(n) = T(n-1) + (n - 1)$. Why is its solution quadratic rather than linear?
- [ ] Because there are two recursive calls.
- [x] Because the characteristic root is 1 and the forcing is a polynomial, so the particular solution needs an extra factor of $n$ (resonance).
- [ ] Because the master theorem case 1 applies.
- [ ] Because the base case is 0.
- [ ] Because $n - 1$ is not a constant.
--- explanation
Polynomial forcing of degree 1 with characteristic root 1 resonates, giving degree 2: $T(n) = n(n-1)/2$. The master theorem does not apply to $T(n-1)$ recurrences.
:::

::: q numeric d3 id=rec-29 sec=9 kind=detail answer=0.84 tol=0.01
In the Akra–Bazzi analysis of median of medians, $T(n) = T(n/5) + T(7n/10) + \Theta(n)$, find $p$ to two decimal places.
--- explanation
Solve $(0.2)^p + (0.7)^p = 1$ numerically: $p \approx 0.8398$. Since $p < 1$ the linear term dominates and $T(n) = \Theta(n)$.
:::

::: q mcq d2 id=rec-30 sec=8 kind=detail
In which case of the master theorem does CLRS require an extra **regularity condition**, $af(n/b) \le kf(n)$ for some $k < 1$?
- [ ] Case 1 (leaves dominate)
- [ ] Case 2 (balanced)
- [x] Case 3 (root dominates)
- [ ] All three cases
- [ ] None; it is part of Akra–Bazzi only
--- explanation
In case 3 the answer is $\Theta(f(n))$, which needs the level totals to shrink geometrically from the root; regularity guarantees this for general $f$. For $f(n) = n^c$ it holds automatically.
:::

::: q numeric d3 id=rec-31 sec=10 answer=73 tol=0
In the Josephus problem with every second person eliminated (stretch problem), which person survives when $n = 100$?
--- explanation
$100 = 64 + 36$, so $J(100) = 2 \times 36 + 1 = 73$. A direct simulation agrees.
:::
