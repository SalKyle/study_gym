---
id: uni.mathematics-for-cs-mit-6-1200-st.counting-and-generating-functions
title: Counting and generating functions
version: 1
updated: 2026-12-27
minutes: 150
---
# Objectives
- Use the sum, product, bijection, generalised product and division rules, and justify each count by naming the rule.
- Count permutations, subsets, arrangements with repeated letters (the bookkeeper rule) and selections with repetition (stars and bars).
- State and prove the binomial theorem, and write combinatorial proofs of identities such as Pascal's identity and Vandermonde's identity.
- Apply the pigeonhole principle, including the generalised form, to existence questions in computer science.
- Prove the inclusion–exclusion principle and use it to count derangements, surjections and integers with divisibility conditions.
- Define ordinary generating functions, use their operations (sums, shifts, products as convolution), and count selections with constraints by multiplying generating functions.
- Solve linear recurrences, including the Fibonacci recurrence, with generating functions and partial fractions.
- Use the extended binomial theorem, and derive the Catalan numbers from their generating function.

# Prerequisites
- *Proof methods and well-ordering* and *Graph theory* (this unit): proof by induction, double counting and the pigeonhole principle on graphs.
- Factorials, the binomial coefficient $\binom{n}{k}$ and Pascal's triangle at A-level standard.
- Geometric series $\sum_{n \ge 0} r^n = \frac{1}{1 - r}$ for $|r| < 1$, and partial fractions.

# Why counting matters in computer science
Counting answers questions that come up everywhere in computing. How many passwords of a given form are there, and so how long would a brute-force attack take? How many comparisons must any sorting algorithm make in the worst case? (There are $n!$ orderings to distinguish, and each comparison has two outcomes, so at least $\log_2 n!$ comparisons, about $n \log_2 n$.) How likely is a hash collision? How many steps does a recursive algorithm take? Every probability in a finite, equally likely sample space is a count divided by a count, so probability, the next topic in this unit, rests on counting. And every running-time analysis is, at bottom, counting operations.

Counting also supplies some of the most beautiful proofs in mathematics. A **combinatorial proof** shows that two expressions are equal by showing that they count the same set, often with almost no algebra. The pigeonhole principle proves that things exist without finding them. And **generating functions** turn a sequence of counts into a single algebraic object, so that counting problems and recurrences can be solved with the algebra of power series.

In MIT 6.1200, the text by Lehman, Leighton and Meyer covers this in Chapter 15 (cardinality rules: the bijection, product, sum, generalised product and division rules, counting subsets, sequences with repetitions, poker hands, the pigeonhole principle, inclusion–exclusion and combinatorial proofs) and Chapter 16 (generating functions: operations, counting with generating functions, partial fractions, solving linear recurrences and formal power series). Cambridge covers counting in Part IA Discrete Mathematics and Probability, and generating functions in later courses; the same material appears in first-year discrete mathematics at Stanford, Oxford, Imperial, Tsinghua, Tokyo and TU Munich.

The single most important skill in this lesson is not any formula. It is **describing a set precisely and then building every element of it by a sequence of choices**, so that you can see which rule applies and whether each element has been counted exactly once. Most counting errors come from counting some objects twice or missing some altogether.

# The sum, product and bijection rules
**The sum rule.** If $A_1, \ldots, A_n$ are *disjoint* finite sets, then
$$|A_1 \cup A_2 \cup \cdots \cup A_n| = |A_1| + |A_2| + \cdots + |A_n|.$$
Use it when each object falls into exactly one of several cases.

**The product rule.** If $P_1, \ldots, P_n$ are finite sets, then the set of sequences (tuples) $P_1 \times P_2 \times \cdots \times P_n$ has
$$|P_1 \times \cdots \times P_n| = |P_1| \cdot |P_2| \cdots |P_n|$$
elements. Use it when an object is built by a sequence of independent choices.

**Example: passwords.** A password is 6 to 8 characters long; the first character is a lower-case letter and each later character is a lower-case letter or a digit. By the sum rule over the three possible lengths, and the product rule within each length (26 choices for the first character, 36 for each of the others), the number of passwords is
$$26 \cdot 36^5 + 26 \cdot 36^6 + 26 \cdot 36^7 = 2{,}095{,}636{,}727{,}808,$$
about $2.1 \times 10^{12}$. At a billion guesses a second, an attacker would try them all in about 35 minutes, which is why real systems require longer passwords and slow, salted hashing.

**The bijection rule.** If there is a bijection (a one-to-one correspondence) $f : A \to B$, then $|A| = |B|$. This is the most powerful of the three, because it lets you count a hard set by matching it with an easy one.

**Example: subsets.** How many subsets does an $n$-element set $S = \{s_1, \ldots, s_n\}$ have? Match each subset $T \subseteq S$ with the bit string $b_1 b_2 \ldots b_n$ in which $b_i = 1$ exactly when $s_i \in T$. This is a bijection (every subset gives a string, and every string gives back exactly one subset), and by the product rule there are $2^n$ bit strings of length $n$. So $S$ has $2^n$ subsets. This bijection is also how computers store subsets: as bit vectors.

**Functions.** The number of functions from an $m$-element set to an $n$-element set is $n^m$: each of the $m$ inputs independently chooses one of $n$ outputs. The number of **injective** functions is $n(n-1)\cdots(n-m+1)$, which leads straight to the next rule.

**Pause and predict.** How many binary relations are there on a 3-element set? (A relation is a subset of $A \times A$, which has 9 elements, so there are $2^9 = 512$.)

# Permutations, the generalised product rule and the division rule
**The generalised product rule.** Suppose each object in a set $S$ is built by a sequence of choices in which there are $n_1$ choices for the first entry, then, *for every* first choice, $n_2$ choices for the second, and so on. If every sequence of choices gives a different object, then $|S| = n_1 n_2 \cdots n_k$. The difference from the plain product rule is that the *set* of options for a later choice may depend on earlier choices; only the *number* of options must not.

**Permutations.** A permutation of an $n$-element set is an ordering of all its elements. There are $n$ choices for the first, then $n - 1$ for the second (any element except the first), and so on, giving
$$n! = n(n-1)(n-2)\cdots 1.$$
More generally, the number of sequences of $k$ distinct elements from $n$ (a **$k$-permutation**) is
$$n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}.$$

**The division rule.** If $f : A \to B$ is **$k$-to-1**, meaning every element of $B$ is the image of exactly $k$ elements of $A$, then $|A| = k|B|$, so $|B| = |A|/k$.

Use the division rule when it is easy to count *ordered* versions of the objects you want, and each object you want corresponds to exactly $k$ ordered versions.

**Round tables.** In how many ways can 8 people sit at a round table, if two seatings count as the same when one is a rotation of the other? There are $8!$ ways to seat them in a line (start at a fixed chair, go clockwise). Each circular seating corresponds to exactly 8 linear ones (one for each choice of starting person), so by the division rule there are $8!/8 = 7! = 5{,}040$ circular seatings.

**Binomial coefficients.** The number of $k$-element subsets of an $n$-element set is written $\binom{n}{k}$ ("$n$ choose $k$"). To count them, consider the $k$-permutations: there are $n!/(n-k)!$ of them. Map each $k$-permutation to the set of its elements. This map is $k!$-to-1, because each $k$-element set can be ordered in $k!$ ways. By the division rule,
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$
So a committee of 3 from 10 people can be chosen in $\binom{10}{3} = 120$ ways, and a 5-card hand from a 52-card deck in $\binom{52}{5} = 2{,}598{,}960$ ways.

Here is the same formula seen a second way, through a bijection: choosing a $k$-subset is the same as choosing which $n - k$ elements to leave out, so $\binom{n}{k} = \binom{n}{n-k}$. The formula is symmetric in $k$ and $n - k$, as it must be.

**Poker hands and double counting.** The most common counting error is to impose an order that the objects do not have. Count the number of **two pair** hands (two cards of one rank, two of another, one of a third). A tempting count: choose the rank of the first pair (13), its suits ($\binom42$), the rank of the second pair (12), its suits ($\binom42$), then the fifth card's rank (11) and suit (4): $13 \cdot 6 \cdot 12 \cdot 6 \cdot 11 \cdot 4 = 247{,}104$. This is **twice** the right answer, because the hand with a pair of kings and a pair of sevens is counted once with kings as "the first pair" and again with sevens as "the first pair": the map from these sequences of choices to hands is 2-to-1. The correct count chooses the *set* of two pair ranks: $\binom{13}{2} \binom42^2 \cdot 11 \cdot 4 = 123{,}552$.

The test for this error: take one specific object, and ask how many different sequences of choices produce it. If the answer is more than 1, divide by it (if it is the same for every object) or restructure the choices.

# Selections with repetition: the bookkeeper rule and stars and bars
**The bookkeeper rule.** How many different sequences can be formed by rearranging the letters of BOOKKEEPER? There are 10 letters: B once, O twice, K twice, E three times, P once and R once. If the letters were all distinguishable ($\text{O}_1, \text{O}_2$ and so on) there would be $10!$ arrangements. Each actual arrangement corresponds to $2!\,2!\,3!$ distinguishable ones (permute the O's, the K's and the E's among their own positions), so by the division rule there are
$$\frac{10!}{1!\,2!\,2!\,3!\,1!\,1!} = 151{,}200$$
arrangements. In general, the number of sequences with $k_1$ copies of symbol 1, $k_2$ of symbol 2, ..., $k_m$ of symbol $m$, where $n = k_1 + \cdots + k_m$, is the **multinomial coefficient**
$$\binom{n}{k_1, k_2, \ldots, k_m} = \frac{n!}{k_1!\,k_2! \cdots k_m!}.$$
With two symbols this is $\binom{n}{k}$ again: a bit string of length $n$ with $k$ ones is a $k$-subset of positions. MISSISSIPPI gives $\frac{11!}{1!\,4!\,4!\,2!} = 34{,}650$.

**Stars and bars.** A doughnut shop sells 5 kinds of doughnut. How many different selections of 12 doughnuts are there, if only the number of each kind matters?

A selection is a solution of $x_1 + x_2 + x_3 + x_4 + x_5 = 12$ in non-negative integers, where $x_i$ is the number of doughnuts of kind $i$. Represent it as a row of 12 stars (doughnuts) and 4 bars (dividers between kinds): the stars before the first bar are kind 1, those between the first and second bars kind 2, and so on. For example, $x = (2, 0, 5, 1, 4)$ is
$$\ast\ast \mid \ \mid \ast\ast\ast\ast\ast \mid \ast \mid \ast\ast\ast\ast.$$
This is a bijection between selections and strings of 12 stars and 4 bars: every selection gives a string, and every string gives back one selection. A string of 16 symbols is determined by the positions of its 4 bars, so the number of selections is
$$\binom{16}{4} = 1{,}820.$$

**The general rule.** The number of solutions of $x_1 + \cdots + x_k = n$ in **non-negative** integers is
$$\binom{n + k - 1}{k - 1},$$
the number of ways to place $k - 1$ bars among $n + k - 1$ positions. This is also the number of **multisets** of size $n$ chosen from $k$ kinds. For **positive** integers ($x_i \ge 1$), substitute $y_i = x_i - 1 \ge 0$, which turns the equation into $y_1 + \cdots + y_k = n - k$, giving $\binom{n - 1}{k - 1}$. (Alternatively: place $k - 1$ bars in the $n - 1$ gaps between $n$ stars, at most one per gap.)

So $x_1 + \cdots + x_5 = 10$ has $\binom{14}{4} = 1{,}001$ non-negative solutions and $\binom{9}{4} = 126$ positive ones.

**Which formula?** Four classic cases arise when choosing $k$ things from $n$ kinds:

| | order matters | order does not matter |
|---|---|---|
| no repetition | $n!/(n-k)!$ | $\binom{n}{k}$ |
| repetition allowed | $n^k$ | $\binom{n + k - 1}{k}$ |

The bottom right entry is stars and bars ($\binom{n+k-1}{k} = \binom{n+k-1}{n-1}$).

**Pause and predict.** How many lattice paths go from $(0, 0)$ to $(5, 3)$ using unit steps right and up? (Each path is a sequence of 8 steps of which 3 are up: $\binom{8}{3} = 56$.)

# The binomial theorem and combinatorial proofs
**The binomial theorem.** For every $n \ge 0$,
$$(a + b)^n = \sum_{k = 0}^{n} \binom{n}{k} a^{n-k} b^k.$$

*Combinatorial proof.* Expand $(a + b)^n = (a + b)(a + b) \cdots (a + b)$ without collecting terms. Each term of the expansion comes from choosing $a$ or $b$ from each of the $n$ brackets, so the terms are in bijection with sequences of length $n$ over $\{a, b\}$. A sequence with $k$ $b$'s gives the product $a^{n-k} b^k$, and the number of such sequences is the number of ways to choose which $k$ of the $n$ positions hold $b$, namely $\binom{n}{k}$. Collecting terms gives the formula. $\blacksquare$

Setting $a = b = 1$ gives $\sum_k \binom{n}{k} = 2^n$, which is the subset count again: every subset has some size $k$. Setting $a = 1$, $b = -1$ gives $\sum_k (-1)^k \binom{n}{k} = 0$ for $n \ge 1$: a non-empty set has as many even-sized subsets as odd-sized ones. This identity will power the proof of inclusion–exclusion.

The binomial coefficients also describe a probability distribution. If you toss a fair coin $n$ times, the probability of exactly $k$ heads is $\binom{n}{k}/2^n$.

::: viz distribution dist=binomial n=10 p=0.5 a=4 b=6 | Ten fair coin tosses. The bar at k has height C(10, k)/1024. The shaded bars, k = 4, 5, 6, are (210 + 252 + 210)/1024 = 672/1024 ≈ 0.656 of all outcomes. Notice the symmetry C(10, k) = C(10, 10 - k), then raise n and watch the bars concentrate around n/2 (relative to the range 0 to n).
:::

**Combinatorial proofs.** To prove an identity $L = R$ combinatorially:
1. Define a set $S$.
2. Show $|S| = L$ by counting $S$ one way.
3. Show $|S| = R$ by counting $S$ another way.
4. Conclude $L = R$.

Often step 1 is the whole difficulty, and the trick is to read one side of the identity as a counting recipe.

**Pascal's identity.** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ for $1 \le k \le n - 1$.

*Proof.* Let $S$ be the set of $k$-subsets of $\{1, \ldots, n\}$, so $|S| = \binom{n}{k}$. Split $S$ by whether the subset contains $n$. Those containing $n$ are determined by their other $k - 1$ elements, chosen from $\{1, \ldots, n-1\}$: $\binom{n-1}{k-1}$ of them. Those not containing $n$ are $k$-subsets of $\{1, \ldots, n - 1\}$: $\binom{n-1}{k}$ of them. By the sum rule, $|S|$ is the sum. $\blacksquare$

**The committee and chair identity.** $k \binom{n}{k} = n \binom{n-1}{k-1}$.

*Proof.* Count the ways to choose a committee of $k$ people from $n$ and then a chair from the committee. Choosing the committee first and then the chair gives $\binom{n}{k} \cdot k$. Choosing the chair first ($n$ ways) and then the other $k - 1$ members from the remaining $n - 1$ people gives $n \binom{n-1}{k-1}$. $\blacksquare$

Summing over $k$ gives $\sum_k k \binom{n}{k} = n \cdot 2^{n-1}$ (choose any committee with a chair: pick the chair, then any subset of the others). For $n = 10$ both sides are $5{,}120$.

**Vandermonde's identity.** $\displaystyle \sum_{j = 0}^{k} \binom{m}{j} \binom{n}{k - j} = \binom{m + n}{k}$.

*Proof.* A class has $m$ girls and $n$ boys. The right side counts teams of $k$ from the class. On the left, split by the number $j$ of girls in the team: choose them in $\binom{m}{j}$ ways and the $k - j$ boys in $\binom{n}{k-j}$ ways; sum over $j$. $\blacksquare$

For example, with $m = 5$, $n = 7$ and $k = 4$, both sides are 495. With $m = n = k$, Vandermonde gives $\sum_j \binom{n}{j}^2 = \binom{2n}{n}$, using $\binom{n}{k-j} = \binom{n}{j}$.

An algebraic proof of Vandermonde compares the coefficients of $x^k$ in $(1 + x)^m (1 + x)^n = (1 + x)^{m+n}$. That is a first glimpse of generating functions.

# The pigeonhole principle
**The pigeonhole principle.** If $|A| > |B|$, then no function $f : A \to B$ is injective: some two elements of $A$ have the same image. More vividly, if more than $n$ pigeons fly into $n$ holes, some hole has at least two pigeons.

**The generalised pigeonhole principle.** If $|A| > k|B|$, then every function $f : A \to B$ maps at least $k + 1$ elements of $A$ to the same element of $B$. Equivalently, if $N$ objects are placed in $n$ boxes, some box has at least $\lceil N/n \rceil$ objects.

*Proof.* If every box had at most $k$ objects, there would be at most $k|B| < |A|$ objects in total. $\blacksquare$

The principle is trivial; using it is not. The skill is choosing what the pigeons and holes are.

**No lossless compression of everything.** There are $2^n$ bit strings of length $n$, but only $2^0 + 2^1 + \cdots + 2^{n-1} = 2^n - 1$ strings that are strictly shorter. So no compression algorithm can make *every* string of length $n$ shorter while remaining decodable: two inputs would have to share an output (pigeons: inputs; holes: shorter strings). Every real compressor makes some files longer.

**Hash collisions.** A hash function maps a huge set of keys to a table of $m$ slots. As soon as more than $m$ keys are inserted, two must share a slot. With more than $km$ keys, some slot holds at least $k + 1$. The *probability* of collisions with fewer keys (the birthday paradox) is the subject of the probability lesson.

**Equal subset sums.** *Any set of 10 distinct integers between 1 and 100 contains two disjoint non-empty subsets with the same sum.*

*Proof.* A set of 10 numbers has $2^{10} - 1 = 1{,}023$ non-empty subsets (pigeons). Each subset sum is at most $91 + 92 + \cdots + 100 = 955$, and at least 1, so there are at most 955 possible sums (holes). Since $1{,}023 > 955$, two different subsets $X$ and $Y$ have the same sum. Remove their common elements from both: $X \setminus Y$ and $Y \setminus X$ are disjoint and still have equal sums (the same amount was subtracted from each). Neither is empty: if $X \setminus Y$ were empty, $X$ would be a proper subset of $Y$, and $Y$ would have a strictly larger sum. $\blacksquare$

This is a **non-constructive** proof: it guarantees the subsets exist but gives no efficient way of finding them. (Finding them is a version of the subset-sum problem, which in general is NP-hard.)

**Monotone subsequences (Erdős–Szekeres).** *Every sequence of $n^2 + 1$ distinct real numbers contains an increasing subsequence of length $n + 1$ or a decreasing subsequence of length $n + 1$.*

*Proof.* Label each term $a_i$ with $\ell_i$, the length of the longest increasing subsequence that **starts** at $a_i$. If some $\ell_i \ge n + 1$, we are done. Otherwise every label lies in $\{1, \ldots, n\}$, and $n^2 + 1$ terms share $n$ labels, so by the generalised pigeonhole principle at least $\lceil (n^2 + 1)/n \rceil = n + 1$ terms share a label, say $a_{i_1}, \ldots, a_{i_{n+1}}$ with $i_1 < \cdots < i_{n+1}$. If $a_{i_j} < a_{i_{j+1}}$ for some $j$, then $a_{i_j}$ followed by the longest increasing subsequence from $a_{i_{j+1}}$ would be an increasing subsequence from $a_{i_j}$ of length $\ell + 1$, contradicting the shared label $\ell$. So $a_{i_1} > a_{i_2} > \cdots > a_{i_{n+1}}$, a decreasing subsequence of length $n + 1$. $\blacksquare$

The bound is sharp: the sequence 3, 2, 1, 6, 5, 4, 9, 8, 7 has $9 = 3^2$ terms and no monotone subsequence of length 4.

# Inclusion–exclusion
The sum rule needs disjoint sets. For overlapping sets we must correct for the overlaps. For two sets,
$$|A \cup B| = |A| + |B| - |A \cap B|,$$
because the elements of $A \cap B$ are counted twice in $|A| + |B|$. For three sets,
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$

**Example.** How many integers from 1 to 1,000 are divisible by 2, 3 or 5? Let $A$, $B$, $C$ be the multiples of 2, 3 and 5. Multiples of $d$ up to 1,000 number $\lfloor 1000/d \rfloor$, and an integer is divisible by both 2 and 3 exactly when it is divisible by 6, and so on. So
$$|A \cup B \cup C| = 500 + 333 + 200 - 166 - 100 - 66 + 33 = 734.$$

::: viz venn | A is the multiples of 2, B the multiples of 3, C the multiples of 5, among 1 to 1,000. Shade the region "divisible by 2 and by 3 but not by 5". Its size is |A ∩ B| - |A ∩ B ∩ C| = 166 - 33 = 133. Then use the preset to see the union, which inclusion-exclusion counts as 734: notice how each region of the union is added and subtracted so that it ends up counted exactly once.
A: multiples of 2
B: multiples of 3
C: multiples of 5
check: A and B and not C
preset: A or B or C | Union: 734 numbers
:::

**The general principle.** For finite sets $A_1, \ldots, A_n$,
$$\Big|\bigcup_{i=1}^n A_i\Big| = \sum_{\emptyset \ne I \subseteq \{1, \ldots, n\}} (-1)^{|I| + 1} \Big|\bigcap_{i \in I} A_i\Big|.$$
In words: add the sizes of the sets, subtract the sizes of all pairwise intersections, add the sizes of all triple intersections, and so on.

*Proof.* We show every element $x$ of the union is counted exactly once on the right (elements outside the union are counted 0 times, since they lie in no intersection). Suppose $x$ lies in exactly $t \ge 1$ of the sets. Then $x$ lies in $\bigcap_{i \in I} A_i$ exactly when $I$ is a subset of those $t$ sets, so the number of $I$ of size $j$ whose intersection contains $x$ is $\binom{t}{j}$. The total contribution of $x$ is
$$\sum_{j = 1}^{t} (-1)^{j+1} \binom{t}{j} = 1 - \sum_{j = 0}^{t} (-1)^j \binom{t}{j} = 1 - (1 - 1)^t = 1,$$
by the binomial theorem with $a = 1$, $b = -1$. $\blacksquare$

The usual way to use it is through the **complement**: to count the objects with *none* of several bad properties, count all objects and subtract the union of the bad sets.

**Derangements.** A **derangement** is a permutation with no fixed point: nobody gets their own hat back. Let $A_i$ be the permutations of $\{1, \ldots, n\}$ that fix $i$. A permutation fixing every element of a $j$-set $I$ is a permutation of the other $n - j$ elements, so $|\bigcap_{i \in I} A_i| = (n - j)!$, and there are $\binom{n}{j}$ such $I$. So the number of derangements is
$$D_n = n! - \sum_{j=1}^{n} (-1)^{j+1} \binom{n}{j} (n - j)! = \sum_{j=0}^{n} (-1)^j \frac{n!}{j!} = n! \left(1 - \frac{1}{1!} + \frac{1}{2!} - \cdots + \frac{(-1)^n}{n!}\right).$$
The values are $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, $D_6 = 265$. The bracket is the start of the series for $e^{-1}$, so the probability that a random permutation is a derangement tends to $1/e \approx 0.368$, and it is already $44/120 \approx 0.367$ for $n = 5$.

**Surjections.** The number of functions from a 6-element set onto a 3-element set (every output used) is all functions minus those that miss at least one output:
$$3^6 - \binom{3}{1} 2^6 + \binom{3}{2} 1^6 - \binom33 0^6 = 729 - 192 + 3 - 0 = 540.$$
In general the number of surjections from an $m$-set onto an $n$-set is $\sum_{j=0}^{n} (-1)^j \binom{n}{j} (n - j)^m$.

**Euler's totient.** The number $\varphi(n)$ of integers in $\{1, \ldots, n\}$ coprime to $n$ comes out of inclusion–exclusion over the prime factors $p$ of $n$: $\varphi(n) = n \prod_{p \mid n} (1 - 1/p)$. For $360 = 2^3 \cdot 3^2 \cdot 5$, $\varphi(360) = 360 \cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 96$. This is used in RSA, in the number theory unit.

# Generating functions
A **generating function** packages an infinite sequence into a single object. The (ordinary) generating function of the sequence $a_0, a_1, a_2, \ldots$ is the power series
$$A(x) = a_0 + a_1 x + a_2 x^2 + \cdots = \sum_{n \ge 0} a_n x^n.$$
We write $[x^n] A(x)$ for the coefficient $a_n$. The variable $x$ is a placeholder: its powers are pigeonholes that keep the terms of the sequence apart. In this section we treat generating functions as **formal power series**, ignoring questions of convergence; the final section explains why that is legitimate.

The most important generating function is the geometric series:
$$\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \cdots, \qquad \text{the sequence } 1, 1, 1, \ldots$$
You can check it by multiplying: $(1 - x)(1 + x + x^2 + \cdots) = 1$, because every other term cancels.

::: viz plot x=-1.5:1.5 y=-4:10 | The curve 1/(1 - x) and the partial sum 1 + x + ... + x^N, drawn as (1 - x^(N+1))/(1 - x). Drag N upwards. For x between -1 and 1 the partial sums close in on 1/(1 - x); outside that interval they swing away however large N is. As a formal power series the identity holds with no condition on x at all, because only coefficients are compared.
y = 1/(1 - x)
y = (1 - x^(floor(N) + 1))/(1 - x)
param N = 3 [1, 25]
:::

**Operations.** Write $a_n \leftrightarrow A(x)$ to mean that $A$ generates the sequence $(a_n)$.

- **Scaling.** $c a_n \leftrightarrow c A(x)$. And replacing $x$ by $cx$ multiplies $a_n$ by $c^n$: $\frac{1}{1 - cx} = \sum c^n x^n$ generates $1, c, c^2, \ldots$
- **Addition.** $a_n + b_n \leftrightarrow A(x) + B(x)$.
- **Right shift.** $x^k A(x)$ generates $0, \ldots, 0, a_0, a_1, \ldots$ ($k$ zeros): multiplying by $x$ delays the sequence by one place.
- **Differentiation.** $A'(x) = \sum n a_n x^{n-1}$ generates $a_1, 2a_2, 3a_3, \ldots$ For example, differentiating $\frac{1}{1-x}$ gives $\frac{1}{(1-x)^2} = \sum (n + 1) x^n$, the sequence $1, 2, 3, \ldots$, and $\frac{x}{(1-x)^2}$ generates $0, 1, 2, 3, \ldots$
- **Products (convolution).** If $C(x) = A(x) B(x)$, then
$$c_n = a_0 b_n + a_1 b_{n-1} + \cdots + a_n b_0 = \sum_{j=0}^{n} a_j b_{n-j}.$$
This is just how polynomials multiply: the $x^n$ terms come from pairing $x^j$ in $A$ with $x^{n-j}$ in $B$.

**The convolution rule** is what makes generating functions a counting tool. Suppose $a_n$ is the number of ways to choose $n$ items of one type and $b_n$ the number of ways to choose $n$ items of a second type. Then the number of ways to choose $n$ items in total is $\sum_j a_j b_{n-j}$ (choose $j$ of the first type and $n - j$ of the second, by the product rule, and sum over $j$ by the sum rule), which is $[x^n] A(x) B(x)$. So:

**The selection rule.** *The generating function for selecting items from several types is the product of the generating functions for the individual types.*

**Doughnuts again.** Choosing any number of doughnuts of one kind (one way to choose $n$, for each $n$) has generating function $1 + x + x^2 + \cdots = \frac{1}{1-x}$. With $k$ kinds, the generating function is $\frac{1}{(1 - x)^k}$, and the number of selections of size $n$ is $[x^n](1-x)^{-k}$. The final section shows this coefficient is $\binom{n + k - 1}{k - 1}$, recovering stars and bars.

**Dice.** One die has generating function $x + x^2 + \cdots + x^6$ (one way to score each of 1 to 6). The number of ways two dice total 7 is $[x^7](x + \cdots + x^6)^2 = 6$, and three dice total 10 in $[x^{10}](x + \cdots + x^6)^3 = 27$ ways.

**Constraints.** The power of the method is that constraints become simple factors. Choose $n$ pieces of fruit, where the number of apples must be even, the number of bananas a multiple of 5, there are at most 4 oranges and at most 1 pear (this is the famous example in MIT's Chapter 16). The individual generating functions are
$$\text{apples } \frac{1}{1 - x^2}, \quad \text{bananas } \frac{1}{1 - x^5}, \quad \text{oranges } 1 + x + x^2 + x^3 + x^4 = \frac{1 - x^5}{1 - x}, \quad \text{pears } 1 + x.$$
Their product is
$$\frac{1}{1 - x^2} \cdot \frac{1}{1 - x^5} \cdot \frac{1 - x^5}{1 - x} \cdot (1 + x) = \frac{1 + x}{(1 - x^2)(1 - x)} = \frac{1}{(1 - x)^2},$$
using $1 - x^2 = (1 - x)(1 + x)$. So the number of ways is $[x^n](1 - x)^{-2} = n + 1$: astonishingly simple, and confirmed by brute force for $n = 0, \ldots, 9$.

**Coins.** The number of ways to make 20p from 1p, 2p, 5p and 10p coins is
$$[x^{20}] \frac{1}{(1 - x)(1 - x^2)(1 - x^5)(1 - x^{10})} = 40,$$
and 10p can be made in 11 ways. Coefficients like this can be extracted by multiplying out truncated polynomials, which is exactly the dynamic programming algorithm for the coin change problem: generating functions and dynamic programming are two views of the same computation.

```python
def multiply(p, q, N):
    """Multiply two polynomials (lists of coefficients), keeping terms up to x^N."""
    r = [0] * (N + 1)
    for i, a in enumerate(p):
        if a == 0:
            continue
        for j, b in enumerate(q[: N + 1 - i]):
            r[i + j] += a * b
    return r

N = 20
gf = [1] + [0] * N                       # the polynomial 1
for coin in (1, 2, 5, 10):
    factor = [1 if k % coin == 0 else 0 for k in range(N + 1)]   # 1 + x^c + x^2c + ...
    gf = multiply(gf, factor, N)
print(gf[10], gf[20])                    # 11 40
```

# Solving recurrences with generating functions
Generating functions turn a recurrence (a rule for each term in terms of earlier ones) into an algebraic equation for $A(x)$. Solve the equation, expand $A(x)$ with partial fractions, and read off a closed form for $a_n$. The method always works for linear recurrences with constant coefficients.

**The method.**
1. Multiply the recurrence by $x^n$ and sum over all $n$ for which it holds.
2. Rewrite each sum in terms of $A(x)$, using the shift rule and the initial terms.
3. Solve for $A(x)$, a ratio of polynomials.
4. Factor the denominator and split into partial fractions of the form $\frac{c}{1 - \alpha x}$ (or $\frac{c}{(1 - \alpha x)^k}$ for repeated factors).
5. Expand each with $\frac{1}{1 - \alpha x} = \sum \alpha^n x^n$ and collect the coefficient of $x^n$.

::: viz steps | Solving the Fibonacci recurrence with a generating function. Step through and identify which of the five steps of the method each stage is.
**The recurrence.** $f_0 = 0$, $f_1 = 1$ and $f_n = f_{n-1} + f_{n-2}$ for $n \ge 2$. Let $F(x) = \sum_{n \ge 0} f_n x^n$.
--- step
**Multiply and sum (step 1).** For $n \ge 2$, $f_n x^n = x \cdot f_{n-1} x^{n-1} + x^2 \cdot f_{n-2} x^{n-2}$. Summing over $n \ge 2$:
$$F(x) - f_0 - f_1 x = x\big(F(x) - f_0\big) + x^2 F(x).$$
--- step
**Solve for $F$ (steps 2 and 3).** With $f_0 = 0$ and $f_1 = 1$: $F(x) - x = x F(x) + x^2 F(x)$, so
$$F(x) = \frac{x}{1 - x - x^2}.$$
--- step
**Factor the denominator (step 4).** $1 - x - x^2 = (1 - \varphi x)(1 - \psi x)$, where $\varphi + \psi = 1$ and $\varphi\psi = -1$, so $\varphi = \frac{1 + \sqrt5}{2}$ and $\psi = \frac{1 - \sqrt5}{2}$. Partial fractions give
$$F(x) = \frac{1}{\sqrt5}\left(\frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x}\right).$$
(Check: the numerator over the common denominator is $\frac{1}{\sqrt5}\big((1 - \psi x) - (1 - \varphi x)\big) = \frac{(\varphi - \psi)x}{\sqrt5} = x$, since $\varphi - \psi = \sqrt5$.)
--- step
**Expand (step 5).** Each term is a geometric series, so
$$f_n = \frac{\varphi^n - \psi^n}{\sqrt5}.$$
This is **Binet's formula**. Check: $n = 1$ gives $\frac{\sqrt5}{\sqrt5} = 1$, and $n = 10$ gives 55.
--- step
**What it tells you.** Since $|\psi| < 1$, $\psi^n/\sqrt5 \to 0$, so $f_n$ is the nearest integer to $\varphi^n/\sqrt5$: Fibonacci numbers grow like $1.618^n$. That is the running time of the naive recursive Fibonacci program, which is why it is so slow.
:::

The same steps solve every recurrence of this type. For example, $a_0 = 0$, $a_1 = 1$, $a_n = 5a_{n-1} - 6a_{n-2}$ gives $A(x) = \frac{x}{1 - 5x + 6x^2} = \frac{x}{(1 - 2x)(1 - 3x)} = \frac{1}{1 - 3x} - \frac{1}{1 - 2x}$, so $a_n = 3^n - 2^n$. Notice that the denominator $1 - 5x + 6x^2$ is the **characteristic polynomial** $t^2 - 5t + 6$ with its coefficients reversed, and its roots 2 and 3 appear as the bases of the powers. The *Recurrences* lesson develops this shortcut; the generating function method explains where it comes from, and also handles extra terms such as $3^n$ on the right-hand side (Worked example 5).

**Repeated roots.** If the denominator has a repeated factor $(1 - \alpha x)^2$, the partial fraction expansion includes $\frac{c}{(1 - \alpha x)^2} = c \sum (n + 1) \alpha^n x^n$, so $a_n$ includes a term of the form $(\text{linear in } n) \cdot \alpha^n$. For example $\frac{1}{(1 - 2x)^2}$ generates $(n + 1) 2^n$.

**Checking numerically** is essential, and easy: compute the first few terms from the recurrence and compare with the formula.

```python
from math import sqrt, isclose
phi, psi = (1 + sqrt(5)) / 2, (1 - sqrt(5)) / 2
f = [0, 1]
for n in range(2, 30):
    f.append(f[-1] + f[-2])
print(all(isclose(f[n], (phi**n - psi**n) / sqrt(5)) for n in range(30)))   # True
print(f[10])                                                                  # 55
```

# The extended binomial theorem and Catalan numbers
To read coefficients from $\frac{1}{(1 - x)^k}$ and from square roots, we need the binomial theorem for exponents that are not positive integers. For any number $\alpha$ (negative, or a fraction) and integer $n \ge 0$, define
$$\binom{\alpha}{n} = \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!},$$
which agrees with the usual binomial coefficient when $\alpha$ is a non-negative integer.

**The extended binomial theorem.** As formal power series, $(1 + x)^\alpha = \sum_{n \ge 0} \binom{\alpha}{n} x^n$. (It is the Taylor series of $(1 + x)^\alpha$ about 0, and it converges for $|x| < 1$.)

**Negative powers and stars and bars.** With $\alpha = -k$:
$$\binom{-k}{n} = \frac{(-k)(-k - 1)\cdots(-k - n + 1)}{n!} = (-1)^n \frac{k(k+1)\cdots(k + n - 1)}{n!} = (-1)^n \binom{n + k - 1}{n}.$$
So $(1 - x)^{-k} = \sum_n \binom{-k}{n} (-x)^n = \sum_n \binom{n + k - 1}{n} x^n$, and
$$[x^n] \frac{1}{(1 - x)^k} = \binom{n + k - 1}{k - 1},$$
exactly the stars and bars count. Two completely different arguments, a bijection with strings and the algebra of power series, give the same answer, which is the strongest kind of check.

A second proof of the same fact, by induction on $k$: for $k = 1$ the coefficient is $1 = \binom{n}{0}$. Multiplying by $\frac{1}{1-x}$ replaces each coefficient by the sum of the coefficients up to it (convolution with $1, 1, 1, \ldots$), and $\sum_{j=0}^{n} \binom{j + k - 1}{k - 1} = \binom{n + k}{k}$ by repeated use of Pascal's identity (the "hockey stick" identity).

**Catalan numbers.** How many strings of $n$ opening and $n$ closing brackets are **balanced** (every prefix has at least as many opening as closing brackets)? Call the number $c_n$. For $n = 3$ there are 5: ((())), (()()), (())(), ()(()), ()()().

*Recurrence.* A non-empty balanced string starts with "(" and this bracket is closed by a unique matching ")". So the string has the form $(\,u\,)\,v$ where $u$ and $v$ are balanced, of lengths $2j$ and $2(n - 1 - j)$ for some $j$. Conversely every such $u$, $v$ gives a balanced string. By the sum and product rules,
$$c_0 = 1, \qquad c_n = \sum_{j=0}^{n-1} c_j c_{n-1-j} \quad (n \ge 1).$$

*Generating function.* The right side is a convolution, so with $C(x) = \sum c_n x^n$, multiplying by $x^n$ and summing over $n \ge 1$ gives
$$C(x) - 1 = x\,C(x)^2.$$
This is a quadratic in $C$: $x C^2 - C + 1 = 0$, so $C(x) = \frac{1 \pm \sqrt{1 - 4x}}{2x}$. We need $C(0) = c_0 = 1$, and only the minus sign keeps the expression finite at $x = 0$ (with the plus sign the numerator tends to 2 while the denominator tends to 0). So
$$C(x) = \frac{1 - \sqrt{1 - 4x}}{2x}.$$

*Extract coefficients.* By the extended binomial theorem with $\alpha = \tfrac12$, $\sqrt{1 - 4x} = \sum_m \binom{1/2}{m} (-4x)^m$. The stretch problem shows that $\binom{1/2}{m}(-4)^m = -\frac{2}{m}\binom{2m - 2}{m - 1}$ for $m \ge 1$. Subtracting from 1, dividing by $2x$ and putting $n = m - 1$ gives
$$c_n = \frac{1}{n + 1} \binom{2n}{n}.$$
The sequence begins 1, 1, 2, 5, 14, 42, 132, 429, which matches a brute-force count of balanced strings. Catalan numbers count an extraordinary range of computer science objects: binary trees with $n$ internal nodes, ways to fully parenthesise a product of $n + 1$ matrices (the matrix chain problem), triangulations of a polygon with $n + 2$ sides, and stack-sortable permutations.

**Formal power series: why ignoring convergence is safe.** A formal power series is just a sequence of coefficients with rules for adding and multiplying (by convolution). These rules make the formal power series into a ring in which $1 - x$ has an inverse, $1 + x + x^2 + \cdots$, and more generally any series with a non-zero constant term has an inverse. All the manipulations above (shifting, multiplying, partial fractions, solving the quadratic for $C$) are valid in this ring without ever substituting a number for $x$. MIT's Section 16.5 sets this up properly. When you do want analytic information, such as growth rates, the series converge near 0, and the nearest singularity of $A(x)$ to the origin controls how fast $a_n$ grows: for Fibonacci it is $1/\varphi$, giving growth like $\varphi^n$, and for Catalan it is $\tfrac14$, giving growth like $4^n$ (more precisely $4^n / (n^{3/2}\sqrt{\pi})$).

# How counting is assessed at university
University problem sets and exams (MIT 6.1200 problem sets and exams, Cambridge Discrete Mathematics and Probability papers, Oxford Discrete Mathematics, and their equivalents) ask a recognisable set of question types. A method for each:

- **"How many ... are there?"** Describe one object precisely. Then design a sequence of choices that builds each object **exactly once**; name the rule at each step (sum, product, generalised product, division). Finally, test for double counting by picking one specific object and asking how many choice sequences produce it.
- **"At least one" or "none of".** Count the complement, or use inclusion–exclusion. "At least one ace" is all hands minus the hands with no ace; counting "choose an ace, then any four cards" overcounts.
- **Identical objects in distinct boxes.** Stars and bars; substitute to handle lower bounds ($x_i \ge 2$ becomes $y_i = x_i - 2 \ge 0$), and use inclusion–exclusion or a generating function for upper bounds.
- **"Give a combinatorial proof".** Algebraic manipulation earns no credit. Define a set, count it two ways, and say clearly which count gives which side.
- **"Prove that some two ... are equal" or "some ... must exist".** Pigeonhole: say explicitly what the pigeons are, what the holes are, why there are more pigeons, and what two pigeons in one hole means.
- **"Find the generating function" or "solve the recurrence".** Follow the five-step method, state the range of $n$ where the recurrence holds (this decides which initial terms appear), and check the first few terms numerically.
- **"Find the number of ways ... with constraints"** often wants a generating function: one factor per type, each factor encoding that type's constraint.

# Worked examples
::: example d1 | Sum and product rules
A licence code is either 3 capital letters followed by 3 digits, or 2 capital letters followed by 4 digits. Letters and digits may repeat. How many codes are there? How many of the first kind have no repeated letter?
--- solution
The two kinds are disjoint (they differ in where the first digit occurs), so by the sum rule the total is the sum of the counts for each kind. By the product rule, the first kind gives $26^3 \cdot 10^3 = 17{,}576{,}000$ codes and the second $26^2 \cdot 10^4 = 6{,}760{,}000$. Total: **24,336,000**.

For the first kind with distinct letters, the generalised product rule gives $26 \cdot 25 \cdot 24$ choices of letters and $10^3$ of digits: $15{,}600 \times 1{,}000 = $ **15,600,000**.

**Comment.** Say which rule you use and why it applies: disjoint cases for the sum rule, independent stages for the product rule, a fixed number of options at each stage for the generalised product rule.
:::

::: example d2 | Full house, and avoiding double counting
How many 5-card poker hands are a **full house** (three cards of one rank and two of another)? Explain why the method does not double count, unlike the "first pair, second pair" count for two pair.
--- solution
Build each full house by four choices:
1. the rank of the triple: 13 ways;
2. its three suits: $\binom43 = 4$ ways;
3. the rank of the pair, different from the triple: 12 ways;
4. its two suits: $\binom42 = 6$ ways.

By the generalised product rule there are $13 \cdot 4 \cdot 12 \cdot 6 = $ **3,744** full houses.

**No double counting.** Given a full house, say three queens and two fives, the triple rank must be queens and the pair rank fives: the triple and the pair play different roles, so each hand comes from exactly one sequence of choices. In two pair, the two pairs play the same role, so "first pair kings, second pair sevens" and "first pair sevens, second pair kings" give the same hand; that is why the two pair ranks must be chosen as a set, with $\binom{13}{2}$.

The probability of a full house is $3{,}744 / 2{,}598{,}960 \approx 0.00144$.
:::

::: example d2 | Derangements by inclusion–exclusion
Five people leave their coats at a cloakroom, and the coats are returned at random. Find the probability that nobody gets their own coat, and compare it with $1/e$.
--- solution
Let $A_i$ be the set of returns in which person $i$ gets their own coat. For a set $I$ of $j$ people, $|\bigcap_{i \in I} A_i| = (5 - j)!$ (those $j$ coats are fixed; the rest are arbitrary). By inclusion–exclusion, the number of returns in which *someone* gets their own coat is
$$\binom51 4! - \binom52 3! + \binom53 2! - \binom54 1! + \binom55 0! = 120 - 60 + 20 - 5 + 1 = 76.$$
So the number of derangements is $120 - 76 = 44$, and the probability is $44/120 = 11/30 \approx 0.3667$.

Compare $1/e \approx 0.3679$: the difference is under 0.002. The error in truncating the series for $e^{-1}$ after the $1/5!$ term is less than $1/6! \approx 0.0014$, which is why the approximation is already so good.
:::

::: example d3 | Bounded stars and bars, two ways
In how many ways can 20 identical sweets be shared among 4 children so that each child gets at least 2 and no child gets more than 8? Solve it by inclusion–exclusion, then confirm with a generating function.
--- solution
**Reduce the lower bound.** Give each child 2 sweets first. Writing $y_i = x_i - 2$, we need $y_1 + y_2 + y_3 + y_4 = 12$ with $0 \le y_i \le 6$.

**Inclusion–exclusion on the upper bound.** Without upper bounds there are $\binom{12 + 3}{3} = \binom{15}{3} = 455$ solutions. Let $B_i$ be the solutions with $y_i \ge 7$. Substituting $z_i = y_i - 7$ gives a sum of 5, so $|B_i| = \binom{5 + 3}{3} = \binom83 = 56$. Two children cannot both have $y_i \ge 7$, since $7 + 7 > 12$, so all pairwise intersections are empty. Hence the answer is
$$455 - 4 \times 56 = 455 - 224 = \mathbf{231}.$$

**Generating function.** Each child contributes $x^2 + x^3 + \cdots + x^8 = x^2 \frac{1 - x^7}{1 - x}$, so the answer is
$$[x^{20}]\, x^8 \frac{(1 - x^7)^4}{(1 - x)^4} = [x^{12}] (1 - 4x^7 + 6x^{14} - \cdots) \sum_n \binom{n + 3}{3} x^n = \binom{15}{3} - 4\binom{8}{3} = 231.$$
The expansion of $(1 - x^7)^4$ reproduces the inclusion–exclusion signs exactly. A brute-force count over all $7^4$ possibilities also gives 231.
:::

::: example d3 | A recurrence with an extra term
Solve $a_0 = 1$ and $a_n = 2a_{n-1} + 3^n$ for $n \ge 1$, using a generating function.
--- solution
Let $A(x) = \sum_{n \ge 0} a_n x^n$. Multiply the recurrence by $x^n$ and sum over $n \ge 1$:
$$\sum_{n \ge 1} a_n x^n = 2x \sum_{n \ge 1} a_{n-1} x^{n-1} + \sum_{n \ge 1} 3^n x^n,$$
that is
$$A(x) - 1 = 2x A(x) + \frac{3x}{1 - 3x},$$
using $\sum_{n \ge 1} (3x)^n = \frac{1}{1 - 3x} - 1 = \frac{3x}{1 - 3x}$. So
$$A(x)(1 - 2x) = 1 + \frac{3x}{1 - 3x} = \frac{1}{1 - 3x}, \qquad A(x) = \frac{1}{(1 - 2x)(1 - 3x)}.$$
Partial fractions: $\frac{1}{(1 - 2x)(1 - 3x)} = \frac{P}{1 - 3x} + \frac{Q}{1 - 2x}$ with $1 = P(1 - 2x) + Q(1 - 3x)$. Putting $x = \tfrac13$ gives $P = 3$, and $x = \tfrac12$ gives $Q = -2$. So
$$A(x) = \frac{3}{1 - 3x} - \frac{2}{1 - 2x}, \qquad a_n = 3^{n+1} - 2^{n+1}.$$
**Check.** The recurrence gives $1, 5, 19, 65, 211$; the formula gives $3 - 2 = 1$, $9 - 4 = 5$, $27 - 8 = 19$, $81 - 16 = 65$, $243 - 32 = 211$. ✓
:::

::: stretch | The Catalan formula from the generating function
Starting from $C(x) = \dfrac{1 - \sqrt{1 - 4x}}{2x}$, use the extended binomial theorem to prove that $c_n = \dfrac{1}{n+1}\dbinom{2n}{n}$. (Hint: first show that $\binom{1/2}{m}(-4)^m = -\frac{2}{m}\binom{2m - 2}{m - 1}$ for $m \ge 1$.)
--- solution
**The coefficient.** For $m \ge 1$,
$$\binom{1/2}{m} = \frac{\tfrac12 \left(\tfrac12 - 1\right)\cdots\left(\tfrac12 - m + 1\right)}{m!} = \frac{\tfrac12 \cdot \left(-\tfrac12\right)\left(-\tfrac32\right)\cdots\left(-\tfrac{2m-3}{2}\right)}{m!} = \frac{(-1)^{m-1}\, 1 \cdot 3 \cdots (2m - 3)}{2^m\, m!}.$$
The odd product is $1 \cdot 3 \cdots (2m - 3) = \frac{(2m - 2)!}{2^{m-1}(m - 1)!}$ (divide $(2m-2)!$ by its even factors $2 \cdot 4 \cdots (2m - 2) = 2^{m-1}(m-1)!$). Multiplying by $(-4)^m = (-1)^m 4^m$:
$$\binom{1/2}{m}(-4)^m = \frac{(-1)^{2m - 1} 4^m (2m - 2)!}{2^m m!\, 2^{m-1} (m-1)!} = -\frac{2\,(2m - 2)!}{m!\,(m - 1)!} = -\frac{2}{m}\binom{2m - 2}{m - 1}.$$
**Expand.** So $\sqrt{1 - 4x} = 1 - \sum_{m \ge 1} \frac{2}{m}\binom{2m - 2}{m - 1} x^m$, and
$$C(x) = \frac{1 - \sqrt{1 - 4x}}{2x} = \sum_{m \ge 1} \frac{1}{m}\binom{2m - 2}{m - 1} x^{m - 1}.$$
Putting $n = m - 1$, $c_n = \frac{1}{n + 1}\binom{2n}{n}$. $\blacksquare$

**Check.** $n = 3$: $\frac14 \binom63 = 5$; $n = 4$: $\frac15 \binom84 = 14$, matching the brute-force counts of balanced bracket strings.

**Remark.** A beautiful bijective proof also exists (the "cycle lemma" or reflection principle): of all $\binom{2n}{n}$ strings with $n$ of each bracket, exactly a fraction $\frac{1}{n+1}$ are balanced.
:::

# Common mistakes
- **Imposing an order that is not there.** Choosing "the first pair" and "the second pair" separately double counts two pair hands. Ask how many choice sequences give one specific object.
- **Using the product rule when later choices depend on earlier ones in number.** The generalised product rule needs the *number* of options at each stage to be the same whatever was chosen before.
- **Adding overlapping cases.** The sum rule needs disjoint sets; otherwise use inclusion–exclusion.
- **Overcounting "at least one".** Choosing one special element and then filling the rest arbitrarily counts objects with several special elements several times. Count the complement instead.
- **Off-by-one in stars and bars.** Non-negative solutions of $x_1 + \cdots + x_k = n$ number $\binom{n + k - 1}{k - 1}$; positive solutions $\binom{n - 1}{k - 1}$. Check a tiny case ($n = 2$, $k = 2$: non-negative solutions (0, 2), (1, 1), (2, 0), so 3 $= \binom31$).
- **Pigeonhole with the boxes unexplained.** A pigeonhole proof must say what the pigeons and holes are and why there are more pigeons.
- **Summing a recurrence over the wrong range.** The recurrence holds only for $n \ge 2$ (say); summing over all $n$ gives the wrong initial terms in the equation for $A(x)$.
- **Choosing the wrong root.** In the Catalan derivation, the plus sign gives a "generating function" that is infinite at $x = 0$.
- **Forgetting to check.** Every closed form should be checked against the first few terms computed directly.

# Exam technique
- Write a one-line description of the objects being counted ("a hand is a 5-element subset of the 52 cards") before counting.
- For each count, write the rule in words beside the arithmetic: "by the division rule, since each circular seating gives 8 linear ones".
- Test a counting method on a small case you can list by hand; most errors show up at $n = 2$ or $n = 3$.
- For combinatorial proofs, begin "We count the set $S$ of ... in two ways". End "Both expressions count $S$, so they are equal."
- In generating function questions, show the multiply-and-sum line explicitly, because that is where the initial terms enter, and markers look for it.
- Leave answers as products of binomial coefficients unless a number is asked for; it shows the method and avoids arithmetic slips.

# Board notes
- **MIT 6.1200 (6.042J)**: *Mathematics for Computer Science*, Chapter 15 (cardinality rules: 15.1 counting one thing by counting another, 15.2 counting sequences, 15.3 the generalised product rule, 15.4 the division rule, 15.5 counting subsets, 15.6 sequences with repetitions, 15.7 poker hands, 15.8 the pigeonhole principle, 15.9 inclusion–exclusion, 15.10 combinatorial proofs) and Chapter 16 (generating functions: 16.1 infinite series, 16.2 counting with generating functions, 16.3 partial fractions, 16.4 solving linear recurrences, 16.5 formal power series).
- **Cambridge**: counting, the binomial theorem and inclusion–exclusion appear in Part IA Discrete Mathematics and Part IA Probability; generating functions for probability distributions appear in Probability.
- **Stanford CS103** uses the pigeonhole principle heavily (in the graph lectures and in the theory of computation); counting and generating functions are taught in Stanford's probability for computer scientists course (CS109).
- **Other leading programmes** (Oxford, Imperial, Edinburgh, Tsinghua, Tokyo, TU Munich) teach the same counting core in first-year discrete mathematics, with generating functions in combinatorics or analysis of algorithms.
- **A level**: permutations, combinations and the binomial theorem for positive integer powers (and, in Further Maths, the binomial expansion for rational powers) are A-level material; inclusion–exclusion beyond two sets, stars and bars, combinatorial proof and generating functions are university material.

# Connections
- *Graph theory* (this unit): $2^{\binom n2}$ labelled graphs, Cayley's $n^{n-2}$ trees, the pigeonhole party theorem and Ramsey numbers.
- *Recurrences* (next): the characteristic equation method, divide and conquer recurrences and the master theorem; generating functions explain the characteristic equation.
- *Probability for computer science*: equally likely outcomes, the birthday problem, binomial distributions and probability generating functions.
- *Algorithms*: the $\log_2 n!$ lower bound for comparison sorting, dynamic programming for coin change (a generating function computation), and the Catalan number of binary search trees.
- *Number theory*: Euler's totient by inclusion–exclusion, used in RSA.

# Summary
- Sum rule for disjoint cases; product rule for independent stages; bijection rule to count one set by another; generalised product rule when the number of options at each stage is fixed; division rule for $k$-to-1 maps.
- $n$-element sets have $2^n$ subsets and $n!$ orderings; $k$-subsets number $\binom nk = \frac{n!}{k!(n-k)!}$.
- Bookkeeper rule: $\frac{n!}{k_1! \cdots k_m!}$ arrangements of a multiset. Stars and bars: $\binom{n + k - 1}{k - 1}$ non-negative solutions of $x_1 + \cdots + x_k = n$.
- Binomial theorem; combinatorial proofs count one set in two ways (Pascal, committee and chair, Vandermonde).
- Pigeonhole: more than $kn$ objects in $n$ boxes forces $k + 1$ in one box; choose pigeons and holes with care.
- Inclusion–exclusion: alternate sums of intersection sizes; derangements $D_n = n!\sum (-1)^j/j! \approx n!/e$; surjections $\sum (-1)^j \binom nj (n - j)^m$.
- Generating functions: $\frac1{1-x} \leftrightarrow 1, 1, 1, \ldots$; products are convolutions; the generating function for a selection from several types is the product of their generating functions.
- Recurrences: multiply by $x^n$, sum, solve for $A(x)$, partial fractions, expand. Fibonacci: $f_n = (\varphi^n - \psi^n)/\sqrt5$.
- Extended binomial theorem: $[x^n](1 - x)^{-k} = \binom{n + k - 1}{k - 1}$. Catalan numbers $\frac1{n+1}\binom{2n}{n}$ from $C = 1 + xC^2$.

# Sources
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J; revised edition of 2017, free PDF linked from MIT OpenCourseWare): Chapter 15, Cardinality Rules (Sections 15.1 to 15.10, including the doughnut, bookkeeper and poker hand examples, the pigeonhole principle and inclusion–exclusion) and Chapter 16, Generating Functions (Sections 16.1 to 16.5, including the fruit basket example, partial fractions, solving linear recurrences and formal power series).
- MIT OpenCourseWare 6.042J (Spring 2015): lecture videos and in-class problems for the counting and generating function sessions.
- Herbert S. Wilf, *generatingfunctionology* (free PDF from the University of Pennsylvania), Chapter 1, for the method of solving recurrences with generating functions and the Catalan derivation.
- Stanford CS103 lecture slides "Graphs II" for the pigeonhole principle and its generalised form.
- Every count, identity and closed form in this lesson (passwords, poker hands, bookkeeper and MISSISSIPPI, doughnuts, inclusion–exclusion counts, derangements, surjections, the totient of 360, the fruit basket, coins, dice, both recurrences, Fibonacci and Catalan numbers) was checked by running Python, using brute-force enumeration where feasible and sympy for series expansions.

# Retrieval
Q: State the division rule.
A: If $f: A \to B$ is $k$-to-1 (every element of $B$ has exactly $k$ preimages), then $|A| = k|B|$.
Q: How many non-negative integer solutions does $x_1 + \cdots + x_k = n$ have?
A: $\binom{n + k - 1}{k - 1}$ (stars and bars); positive solutions number $\binom{n - 1}{k - 1}$.
Q: How many arrangements of BOOKKEEPER are there?
A: $\frac{10!}{2!\,2!\,3!} = 151{,}200$.
Q: What is a combinatorial proof?
A: A proof that two expressions are equal because both count the same set.
Q: State the generalised pigeonhole principle.
A: If $N$ objects go into $n$ boxes, some box contains at least $\lceil N/n \rceil$ objects.
Q: Give the inclusion–exclusion formula for three sets.
A: $|A\cup B\cup C| = |A|+|B|+|C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|$.
Q: What is $D_4$, and what does $D_n/n!$ tend to?
A: $D_4 = 9$; the ratio tends to $1/e$.
Q: What sequence does $\frac{1}{(1-x)^2}$ generate?
A: $1, 2, 3, 4, \ldots$, that is $a_n = n + 1$.
Q: What does the product of two generating functions correspond to?
A: Convolution: $c_n = \sum_j a_j b_{n-j}$, the number of ways to choose $n$ items from two types combined.
Q: What is the generating function of the Fibonacci numbers?
A: $\frac{x}{1 - x - x^2}$.
Q: What are the first Catalan numbers, and their formula?
A: 1, 1, 2, 5, 14, 42; $c_n = \frac{1}{n+1}\binom{2n}{n}$.
Q: Why can no compressor shorten every string of length $n$?
A: There are $2^n$ such strings but only $2^n - 1$ shorter strings, so two inputs would share an output.

# Questions
::: q mcq d1 id=cgf-01 sec=1
Why must every comparison-based sorting algorithm make at least $\log_2 n!$ comparisons in the worst case?
- [ ] Because there are $2^n$ subsets of the input.
- [x] Because it must distinguish all $n!$ orderings and each comparison has only two outcomes.
- [ ] Because each element must be compared with every other element.
- [ ] Because $\binom{n}{2}$ pairs must be checked.
- [ ] Because merge sort uses that many comparisons.
--- explanation
$k$ comparisons can distinguish at most $2^k$ cases, so $2^k \ge n!$ is needed. It is a counting argument, not a statement about any particular algorithm.
:::

::: q numeric d1 id=cgf-02 sec=2 answer=512 tol=0
How many binary relations are there on a 3-element set?
--- explanation
A relation is a subset of $A \times A$, which has $3 \times 3 = 9$ elements, so there are $2^9 = $ **512**.
:::

::: q mcq d2 id=cgf-03 sec=2
Which rule justifies "an $n$-element set has exactly as many subsets as there are bit strings of length $n$"?
- [ ] The sum rule
- [ ] The division rule
- [x] The bijection rule
- [ ] The pigeonhole principle
- [ ] Inclusion–exclusion
--- explanation
Each subset corresponds to exactly one bit string (its characteristic vector), and vice versa. The product rule then counts the strings.
:::

::: q numeric d1 id=cgf-04 sec=3 answer=5040 tol=0
In how many ways can 8 people sit around a round table, if rotations of a seating count as the same?
--- explanation
$8!$ linear orders, each circular seating corresponding to 8 of them: $8!/8 = 7! = $ **5,040**.
:::

::: q mcq d2 id=cgf-05 sec=3
A student counts two pair poker hands as $13 \cdot \binom42 \cdot 12 \cdot \binom42 \cdot 11 \cdot 4 = 247{,}104$. What is wrong?
- [ ] Nothing; this is correct.
- [ ] The fifth card should have 44 choices, not $11 \cdot 4$.
- [x] Each hand is counted twice, because the two pairs are interchangeable; the correct count is $123{,}552$.
- [ ] The pairs' suits should be counted with $4^2$.
- [ ] It should be divided by $5!$.
--- explanation
"Kings then sevens" and "sevens then kings" give the same hand: the map from choice sequences to hands is 2-to-1. Using $\binom{13}{2}$ for the pair ranks fixes it. ($11 \cdot 4 = 44$, so the second option changes nothing.)
:::

::: q numeric d2 id=cgf-06 sec=4 answer=34650 tol=0
How many distinct arrangements of the letters of MISSISSIPPI are there?
--- explanation
11 letters: M once, I four times, S four times, P twice. $\frac{11!}{1!\,4!\,4!\,2!} = $ **34,650**.
:::

::: q numeric d2 id=cgf-07 sec=4 answer=126 tol=0
How many solutions does $x_1 + x_2 + x_3 + x_4 + x_5 = 10$ have in **positive** integers?
--- explanation
Substitute $y_i = x_i - 1 \ge 0$: $y_1 + \cdots + y_5 = 5$, with $\binom{5 + 4}{4} = \binom94 = $ **126** solutions. (Non-negative solutions of the original would be $\binom{14}{4} = 1{,}001$.)
:::

::: q mcq d2 id=cgf-08 sec=4
A shop sells 6 flavours of ice cream. How many different bowls of 3 scoops are there, if a bowl is determined by how many scoops of each flavour it has?
- [ ] $6^3 = 216$
- [ ] $\binom63 = 20$
- [x] $\binom{8}{3} = 56$
- [ ] $6 \cdot 5 \cdot 4 = 120$
- [ ] $\binom{9}{3} = 84$
--- explanation
Order does not matter and repetition is allowed: stars and bars with $n = 3$ scoops and $k = 6$ flavours gives $\binom{3 + 5}{5} = \binom83 = 56$. $216$ counts ordered choices; $20$ forbids repeats; $120$ is ordered without repeats.
:::

::: q mcq d2 id=cgf-09 sec=5
Which identity is proved by "choose a committee of $k$ from $n$ people, then a chair from the committee", counted two ways?
- [ ] $\binom nk = \binom{n}{n-k}$
- [ ] $\binom nk = \binom{n-1}{k-1} + \binom{n-1}{k}$
- [x] $k\binom nk = n\binom{n-1}{k-1}$
- [ ] $\sum_k \binom nk = 2^n$
- [ ] $\sum_j \binom mj \binom{n}{k-j} = \binom{m+n}{k}$
--- explanation
Committee first: $\binom nk \cdot k$. Chair first: $n$ choices, then $\binom{n-1}{k-1}$ for the rest. The others are symmetry, Pascal, the subset count and Vandermonde.
:::

::: q numeric d2 id=cgf-10 sec=5 answer=5120 tol=0
Evaluate $\displaystyle\sum_{k=0}^{10} k\binom{10}{k}$.
--- explanation
By the committee and chair identity summed over $k$, it equals $n 2^{n-1} = 10 \times 2^9 = $ **5,120**.
:::

::: q mcq d2 id=cgf-11 sec=6
Ten distinct integers are chosen from 1 to 100. In the proof that two disjoint non-empty subsets have equal sums, what are the pigeons and the holes?
- [ ] Pigeons: the 10 integers; holes: the 100 possible values.
- [x] Pigeons: the 1,023 non-empty subsets; holes: the at most 955 possible subset sums.
- [ ] Pigeons: the 100 integers; holes: the 10 chosen ones.
- [ ] Pigeons: pairs of integers; holes: their differences.
- [ ] Pigeons: the 955 sums; holes: the 1,023 subsets.
--- explanation
$2^{10} - 1 = 1{,}023$ subsets but sums lie between 1 and $91 + \cdots + 100 = 955$. Two subsets share a sum; removing common elements makes them disjoint.
:::

::: q numeric d2 id=cgf-12 sec=6 answer=5 tol=0
A hash table has 50 slots and 201 keys are inserted. What is the largest number $k$ for which you can guarantee that some slot holds at least $k$ keys?
--- explanation
$\lceil 201/50 \rceil = \lceil 4.02 \rceil = $ **5**. With 200 keys, 4 per slot would be possible.
:::

::: q numeric d2 id=cgf-13 sec=7 answer=734 tol=0
How many integers from 1 to 1,000 are divisible by at least one of 2, 3 and 5?
--- explanation
$500 + 333 + 200 - 166 - 100 - 66 + 33 = $ **734**.
:::

::: q numeric d2 id=cgf-14 sec=7 answer=540 tol=0
How many functions from a 6-element set onto a 3-element set (using every element of the codomain) are there?
--- explanation
$3^6 - 3 \cdot 2^6 + 3 \cdot 1^6 = 729 - 192 + 3 = $ **540**, by inclusion–exclusion on the outputs that are missed.
:::

::: q numeric d2 id=cgf-15 sec=8 answer=27 tol=0
Using a generating function, find the number of ways three ordinary dice can total 10 (the dice are distinguishable).
--- explanation
$[x^{10}](x + x^2 + \cdots + x^6)^3 = $ **27**.
:::

::: q mcq d2 id=cgf-16 sec=8
What sequence does $\dfrac{x}{(1 - x)^2}$ generate?
- [ ] $1, 1, 1, 1, \ldots$
- [ ] $1, 2, 3, 4, \ldots$
- [x] $0, 1, 2, 3, \ldots$
- [ ] $1, 2, 4, 8, \ldots$
- [ ] $0, 1, 1, 2, 3, 5, \ldots$
--- explanation
$\frac{1}{(1-x)^2}$ generates $1, 2, 3, \ldots$ (differentiate $\frac{1}{1-x}$), and multiplying by $x$ shifts right, inserting a 0.
:::

::: q numeric d3 id=cgf-17 sec=8 answer=40 tol=0
How many ways are there to make 20p from 1p, 2p, 5p and 10p coins (only the number of each coin matters)?
--- explanation
$[x^{20}]\frac{1}{(1-x)(1-x^2)(1-x^5)(1-x^{10})} = $ **40**, computed by multiplying truncated series (the coin change dynamic programme).
:::

::: q mcq d2 id=cgf-18 sec=9
The sequence $a_0 = 0$, $a_1 = 1$, $a_n = 5a_{n-1} - 6a_{n-2}$ has generating function $\frac{x}{(1-2x)(1-3x)}$. What is $a_n$?
- [ ] $2^n + 3^n$
- [x] $3^n - 2^n$
- [ ] $6^n$
- [ ] $3^n + 2^n - 2$
- [ ] $(n+1)2^n$
--- explanation
Partial fractions: $\frac{x}{(1-2x)(1-3x)} = \frac{1}{1-3x} - \frac{1}{1-2x}$, so $a_n = 3^n - 2^n$: 0, 1, 5, 19, 65, matching the recurrence.
:::

::: q numeric d2 id=cgf-19 sec=9 answer=55 tol=0
Using Binet's formula or otherwise, find $f_{10}$, where $f_0 = 0$, $f_1 = 1$ and $f_n = f_{n-1} + f_{n-2}$.
--- explanation
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, **55**.
:::

::: q numeric d2 id=cgf-20 sec=10 answer=42 tol=0
How many balanced strings of 5 opening and 5 closing brackets are there?
--- explanation
The Catalan number $c_5 = \frac16\binom{10}{5} = \frac{252}{6} = $ **42**.
:::

::: q mcq d3 id=cgf-21 sec=10
What is $[x^n]\dfrac{1}{(1 - x)^k}$?
- [ ] $\binom{n}{k}$
- [ ] $k^n$
- [x] $\binom{n + k - 1}{k - 1}$
- [ ] $\binom{n + k}{k}$
- [ ] $(-1)^n\binom{k}{n}$
--- explanation
By the extended binomial theorem, $\binom{-k}{n}(-1)^n = \binom{n + k - 1}{n} = \binom{n+k-1}{k-1}$: the stars and bars count, as it must be, since $\frac{1}{(1-x)^k}$ is the generating function for selections from $k$ unlimited types.
:::

::: q mcq d2 id=cgf-22 sec=11
A question asks for the number of 5-card hands with **at least one** ace. Which method is correct?
- [ ] Choose an ace (4 ways), then any 4 other cards ($\binom{51}{4}$).
- [x] All hands minus hands with no ace: $\binom{52}{5} - \binom{48}{5}$.
- [ ] $4 \times \binom{48}{4}$.
- [ ] $\binom{4}{1}\binom{52}{4}$.
- [ ] $\binom{52}{5}/4$.
--- explanation
The first method counts a hand with two aces twice (once for each "chosen" ace). $4 \times \binom{48}{4}$ counts exactly one ace. Counting the complement is the safe method.
:::

::: q mcq d1 id=cgf-23 sec=3 kind=detail
Which condition does the generalised product rule require?
- [ ] Every stage has the same set of options.
- [x] At each stage the number of options is the same whatever was chosen earlier, and different choice sequences give different objects.
- [ ] The stages are independent of each other.
- [ ] There are at most two stages.
- [ ] The objects are unordered.
--- explanation
The set of options may depend on earlier choices (as in permutations), but the number may not, and no object may be produced twice.
:::

::: q numeric d1 id=cgf-24 sec=7 kind=detail answer=44 tol=0
How many derangements of 5 objects are there?
--- explanation
$D_5 = 120 - 120 + 60 - 20 + 5 - 1 = $ **44**.
:::

::: q mcq d2 id=cgf-25 sec=8 kind=detail
In MIT's fruit basket example (apples even, bananas a multiple of 5, at most 4 oranges, at most 1 pear), what is the number of ways to choose $n$ pieces of fruit?
- [ ] $2^n$
- [ ] 1
- [x] $n + 1$
- [ ] $\binom{n+3}{3}$
- [ ] $\lfloor n/2 \rfloor + 1$
--- explanation
The product of the four generating functions simplifies to $\frac{1}{(1 - x)^2}$, whose coefficients are $n + 1$.
:::

::: q mcq d2 id=cgf-26 sec=9 kind=detail
In solving the Fibonacci recurrence, the denominator $1 - x - x^2$ factors as $(1 - \varphi x)(1 - \psi x)$. What are $\varphi + \psi$ and $\varphi\psi$?
- [ ] $\varphi + \psi = -1$, $\varphi\psi = 1$
- [x] $\varphi + \psi = 1$, $\varphi\psi = -1$
- [ ] $\varphi + \psi = \sqrt5$, $\varphi\psi = 1$
- [ ] $\varphi + \psi = 1$, $\varphi\psi = 1$
- [ ] $\varphi + \psi = 0$, $\varphi\psi = -1$
--- explanation
$(1 - \varphi x)(1 - \psi x) = 1 - (\varphi + \psi)x + \varphi\psi x^2$, and matching with $1 - x - x^2$ gives $\varphi + \psi = 1$, $\varphi\psi = -1$. ($\varphi - \psi = \sqrt5$.)
:::

::: q mcq d2 id=cgf-27 sec=10 kind=detail
In the derivation of the Catalan generating function, why is the root $C(x) = \frac{1 + \sqrt{1 - 4x}}{2x}$ rejected?
- [ ] It gives negative coefficients.
- [x] It is not finite at $x = 0$, but $C(0) = c_0 = 1$.
- [ ] It does not satisfy $C = 1 + xC^2$.
- [ ] Square roots are not allowed in generating functions.
- [ ] It gives $c_1 = 2$.
--- explanation
Both roots satisfy the quadratic, but as $x \to 0$ the plus root's numerator tends to 2 while the denominator tends to 0. Only the minus root is a power series with constant term 1.
:::

::: q mcq d2 id=cgf-28 sec=6 kind=detail
What does the Erdős–Szekeres theorem guarantee for any sequence of 10 distinct real numbers?
- [ ] An increasing subsequence of length 4
- [x] An increasing or a decreasing subsequence of length 4
- [ ] A decreasing subsequence of length 5
- [ ] A monotone subsequence of length 10
- [ ] Two equal terms
--- explanation
$10 = 3^2 + 1$, so with $n = 3$ there is a monotone subsequence of length $n + 1 = 4$, but it may be increasing or decreasing. 3, 2, 1, 6, 5, 4, 9, 8, 7 shows 9 terms are not enough.
:::

::: q written d2 id=cgf-29 sec=5 marks=5
Give a combinatorial proof that $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ for $1 \le k \le n - 1$.
--- markscheme
- B1 Defines the set: $k$-element subsets of $\{1, \ldots, n\}$, of size $\binom nk$.
- M1 Splits by whether the subset contains a fixed element (say $n$).
- A1 Subsets containing $n$: choose the other $k - 1$ from $n - 1$, giving $\binom{n-1}{k-1}$.
- A1 Subsets not containing $n$: $k$-subsets of $\{1, \ldots, n-1\}$, giving $\binom{n-1}{k}$.
- B1 Invokes the sum rule (the cases are disjoint and exhaustive) and concludes.
--- model
Let $S$ be the set of $k$-element subsets of $\{1, \ldots, n\}$, so $|S| = \binom nk$. Every such subset either contains $n$ or does not, and not both, so $S$ is the disjoint union of $S_1$ (those containing $n$) and $S_2$ (those that do not). A subset in $S_1$ is $\{n\}$ together with a $(k-1)$-subset of $\{1, \ldots, n-1\}$, and every such $(k-1)$-subset gives one, so $|S_1| = \binom{n-1}{k-1}$. A subset in $S_2$ is exactly a $k$-subset of $\{1, \ldots, n-1\}$, so $|S_2| = \binom{n-1}{k}$. By the sum rule, $\binom nk = |S_1| + |S_2| = \binom{n-1}{k-1} + \binom{n-1}{k}$. $\blacksquare$
--- explanation
The bijection in the $S_1$ case (remove $n$) should be stated, not just assumed.
:::

::: q written d3 id=cgf-30 sec=7 marks=6
Prove the inclusion–exclusion principle for three sets: $|A\cup B\cup C| = |A|+|B|+|C| - |A\cap B| - |A\cap C| - |B\cap C| + |A\cap B\cap C|$, by showing that each element of the union is counted exactly once on the right.
--- markscheme
- B1 Notes elements outside the union contribute 0.
- M1 Considers an element in exactly $t$ of the sets, $t \in \{1, 2, 3\}$.
- A1 $t = 1$: counted once in the singles, never in intersections: total 1.
- A1 $t = 2$: counted $2 - 1 = 1$ time.
- A1 $t = 3$: counted $3 - 3 + 1 = 1$ time.
- B1 Concludes, or gives the general argument $\sum_{j\ge1}(-1)^{j+1}\binom tj = 1 - (1-1)^t = 1$.
--- model
An element outside $A \cup B \cup C$ lies in none of the sets or intersections, so it contributes 0 to both sides. Let $x$ be in the union, lying in exactly $t$ of the three sets. If $t = 1$, $x$ is counted once among $|A|, |B|, |C|$ and in no intersection: total 1. If $t = 2$, say $x \in A \cap B$ but $x \notin C$, it is counted in $|A|$ and $|B|$ (twice), subtracted once in $|A \cap B|$, and appears in no other term: total 1. If $t = 3$, it is counted 3 times in the singles, subtracted 3 times in the pairs, and added once in the triple: $3 - 3 + 1 = 1$. In general the count is $\binom t1 - \binom t2 + \binom t3 = 1 - (1 - 1)^t = 1$. So every element of the union is counted exactly once, and the right side equals $|A \cup B \cup C|$. $\blacksquare$
--- explanation
The general proof for $n$ sets is the same argument with the binomial theorem.
:::

::: q written d3 id=cgf-31 sec=9 marks=6
Use a generating function to solve $a_0 = 2$, $a_1 = 5$, $a_n = 4a_{n-1} - 4a_{n-2}$ for $n \ge 2$.
--- markscheme
- M1 Multiplies by $x^n$ and sums over $n \ge 2$, correctly handling initial terms.
- A1 Obtains $A(x)(1 - 4x + 4x^2) = 2 - 3x$.
- B1 Factors the denominator as $(1 - 2x)^2$.
- M1 Partial fractions: $\frac{2 - 3x}{(1-2x)^2} = \frac{P}{1-2x} + \frac{Q}{(1-2x)^2}$.
- A1 Finds $P = \tfrac32$, $Q = \tfrac12$.
- A1 Expands to $a_n = \tfrac32 2^n + \tfrac12 (n+1)2^n = (n + 4)2^{n-1}$, and checks $a_0 = 2$, $a_1 = 5$, $a_2 = 12$.
--- model
Let $A(x) = \sum a_n x^n$. Summing $a_n x^n = 4x\,a_{n-1}x^{n-1} - 4x^2 a_{n-2}x^{n-2}$ over $n \ge 2$:
$$A(x) - 2 - 5x = 4x\big(A(x) - 2\big) - 4x^2 A(x),$$
so $A(x)(1 - 4x + 4x^2) = 2 - 3x$ and $A(x) = \frac{2 - 3x}{(1 - 2x)^2}$. Write $\frac{2 - 3x}{(1-2x)^2} = \frac{P}{1-2x} + \frac{Q}{(1-2x)^2}$, so $2 - 3x = P(1 - 2x) + Q$. Comparing coefficients of $x$: $-3 = -2P$, so $P = \tfrac32$; constants: $2 = P + Q$, so $Q = \tfrac12$. Since $\frac{1}{1 - 2x} = \sum 2^n x^n$ and $\frac{1}{(1-2x)^2} = \sum (n+1)2^n x^n$,
$$a_n = \tfrac32 \cdot 2^n + \tfrac12 (n + 1) 2^n = (n + 4)\,2^{n-1}.$$
Check: $a_0 = 4 \cdot \tfrac12 = 2$, $a_1 = 5 \cdot 1 = 5$, $a_2 = 6 \cdot 2 = 12 = 4 \cdot 5 - 4 \cdot 2$. ✓
--- explanation
A repeated root gives a term of the form (linear in $n$) times $2^n$, exactly as the repeated-roots rule predicts.
:::
