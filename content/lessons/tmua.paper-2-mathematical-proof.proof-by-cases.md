---
id: tmua.paper-2-mathematical-proof.proof-by-cases
title: Proof by cases
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- State the logical rule behind proof by cases and verify it with a truth table, including why the cases must cover every possibility.
- Check whether a proposed split into cases is exhaustive, and understand why overlapping cases are harmless but missing cases are fatal.
- Choose a good split: parity, remainders on division by 3, 4, 5 or 8, the sign of an expression, the order of two variables.
- Prove standard facts about squares and remainders (squares leave remainder 0 or 1 on division by 3 and by 4; odd squares leave remainder 1 on division by 8) and use them to answer harder questions.
- Handle absolute values by splitting at the points where the expression inside changes sign.
- Use "without loss of generality" correctly, and recognise when it is not justified.
- Tell proof by cases apart from proof by exhaustion, and recognise flawed case analyses in TMUA questions.

# Prerequisites
- Direct deductive proof: assume, unpack, manipulate, repack (the previous lesson).
- The definitions of even, odd, divisibility and remainder: $n = dk + r$ with $0 \le r < d$.
- The meaning of "or" (inclusive) and of "if A then B", and simple truth tables.
- The definition of absolute value: $|x| = x$ if $x \ge 0$ and $|x| = -x$ if $x < 0$.

# Why proof by cases matters and where it is examined
Sometimes a direct proof gets stuck because the hypothesis does not say enough. "Let $n$ be an integer" gives you nothing to calculate with: no $2k$, no $2k + 1$, no $3k + 2$. But you know something extra for free: every integer is either even or odd. If you can prove the result separately when $n$ is even and when $n$ is odd, you have proved it for every integer. That is proof by cases. You split the situation into a small number of pieces, each of which gives you more to work with, prove the result in each piece, and observe that the pieces cover everything.

The TMUA content specification lists, under Prf1, "proof by cases (for example, by considering even and odd cases separately)". That parenthetical example is the commonest split by far, but TMUA questions use many others: remainders on division by 3 or 4, positive and negative values, which of two numbers is larger, whether a discriminant is positive, zero or negative. Paper 2 tests proof by cases in three main ways. It asks which split would complete a proof; it shows you an argument by cases and asks whether it is valid (very often the answer is "no, a case is missing"); and it asks which statements are true for all integers, where the quickest way to decide is a case analysis on remainders.

Beyond the TMUA, proof by cases is everywhere in computer science. Every `if ... else` in a program splits into cases, and a proof that the program is correct needs one argument per branch. Pattern matching in a functional language, which you will meet in the Cambridge Part IA Foundations of Computer Science course, forces you to cover every case and warns you when you have not. The mathematical discipline in this lesson (cover everything, prove each piece) is exactly the discipline behind that compiler warning.

Pause and predict: is $n^2 + n$ even for every integer $n$? Decide, and think about how you could prove it if you had to treat even $n$ and odd $n$ separately.

# The logic behind cases
Here is the rule of inference that proof by cases uses. Suppose:

1. P or Q is true (every situation falls into at least one of the cases);
2. if P then R is true (the result holds in the first case);
3. if Q then R is true (the result holds in the second case).

Then R is true.

Why? Take any situation. By (1), P is true or Q is true. If P is true, then (2) gives R. If Q is true, then (3) gives R. Either way, R. There is no third possibility, precisely because of (1).

The same reasoning works with any finite number of cases: if $P_1$ or $P_2$ or ... or $P_m$ is true, and each $P_i$ implies R, then R is true.

The truth table makes the role of each condition visible. The first column below is the conjunction of all three premises. The second column is the claim that the premises force R; it should be true in every row, making it a **tautology**. The third column drops premise (1): it says that if both cases imply R, then R holds regardless of whether the cases cover everything. That column is **not** a tautology, and the rows where it fails are exactly the situations that the cases missed.

::: viz truthtable vars=p,q,r quiz=yes | Fill in all three columns, then check. The middle column is T in every row: valid proof by cases. The last column, which forgets to require "p or q", fails in one row: the row where neither case holds and r is false. That row is the missing case.
(p or q) and (p -> r) and (q -> r)
((p or q) and (p -> r) and (q -> r)) -> r
((p -> r) and (q -> r)) -> r
:::

There is a second way to see the rule, through sets. Let $S$ be the set of all situations, $A$ the set where case P holds, $B$ the set where case Q holds, and $T$ the set where the result R holds. Premises (2) and (3) say $A \subseteq T$ and $B \subseteq T$. So $A \cup B \subseteq T$. Premise (1) says $A \cup B = S$. Together, $S \subseteq T$: the result holds everywhere. Without premise (1), you only know that $T$ contains $A \cup B$, and there may be situations outside $A \cup B$ where R fails.

A third way, which some people find the most natural: a proof by cases is the logical form of the sentence "whichever way it goes, R". Your friend will either take the train or drive; if she takes the train she arrives by six; if she drives she arrives by six; so she arrives by six. Nothing subtle, provided there really is no third way to travel.

# Exhaustive and overlapping cases
The cases must be **exhaustive**: every possible situation must lie in at least one case. They need **not** be **exclusive**: a situation may lie in two cases at once, and then it is simply covered twice, which does no harm.

For example, for real $x$, the split "$x \ge 0$" and "$x \le 0$" is exhaustive and overlaps at $x = 0$. That is fine. The split "$x > 0$" and "$x < 0$" is not exhaustive: it misses $x = 0$. And that one missing value can be the whole story. Consider the false claim "for every real $x$, $x^2 > 0$". A "proof" by cases might say: if $x > 0$, then $x^2 = x \cdot x$ is a product of two positive numbers, so positive; if $x < 0$, then $x^2$ is a product of two negative numbers, so positive. Both cases are argued correctly. The conclusion is false, because $0^2 = 0$. The error is entirely in the split.

Here is a checklist of splits that look exhaustive and are not. Every one of them appears, in some disguise, in TMUA questions.

| Proposed split | Domain | What it misses |
|---|---|---|
| $x > 0$, $x < 0$ | real numbers | $x = 0$ |
| $n$ prime, $n$ composite | positive integers | $n = 1$ |
| $n$ prime, $n$ composite | integers | $1$, $0$ and all negative integers |
| $x$ rational, $x$ irrational | complex numbers | non-real numbers (outside the TMUA, but a good reminder that the domain matters) |
| $a > b$, $a < b$ | real numbers | $a = b$ |
| discriminant $> 0$, discriminant $< 0$ | quadratics | a repeated root, discriminant $= 0$ |
| $n = 4k + 1$, $n = 4k + 3$ | integers | even integers, $4k$ and $4k + 2$ |
| $n = 4k + 1$, $n = 4k + 3$ | **odd** integers | nothing: this one is exhaustive |

The last two rows make an important point: whether a split is exhaustive depends on the **domain**. "Remainder 1 or 3 on division by 4" covers every odd integer but not every integer. Before checking the cases, always ask: what is the set of all situations the statement talks about?

The safest splits are the ones that come from a theorem guaranteeing exhaustiveness. The **division theorem** says: for every integer $n$ and every positive integer $d$, there are unique integers $k$ and $r$ with $n = dk + r$ and $0 \le r < d$. So the $d$ cases "$n = dk$, $n = dk + 1$, ..., $n = dk + (d - 1)$" are exhaustive and, as a bonus, exclusive. Similarly, the **trichotomy** law for real numbers says exactly one of $a < b$, $a = b$, $a > b$ holds.

Pause and predict: for the domain "all integers", is the split "$n$ is a multiple of 3" and "$n$ is one more than a multiple of 3" exhaustive? (No: it misses $n = 3k + 2$, for example $n = 2$ or $n = 5$.)

# Parity cases
The split into even and odd is the one named in the specification, and it is the place to start. Each case gives you an algebraic form ($2k$ or $2k + 1$) to work with, and the arithmetic of parity is simple: even plus even is even, odd plus odd is even, odd plus even is odd; a product is odd only if both factors are odd.

**Claim.** For every integer $n$, $n^2 + n$ is even.

*Proof by cases.* Every integer is even or odd.

- **Case 1: $n$ even.** Then $n = 2k$ for some integer $k$, so $n^2 + n = 4k^2 + 2k = 2(2k^2 + k)$, which is even.
- **Case 2: $n$ odd.** Then $n = 2k + 1$, so $n^2 + n = 4k^2 + 4k + 1 + 2k + 1 = 4k^2 + 6k + 2 = 2(2k^2 + 3k + 1)$, which is even.

In both cases $n^2 + n$ is even, and every integer falls into one of the cases, so $n^2 + n$ is even for every integer $n$. $\square$

There is a second proof, and comparing the two is instructive. $n^2 + n = n(n + 1)$, a product of two consecutive integers. Of any two consecutive integers, one is even (proved by cases: if $n$ is even, $n$ is the even one; if $n$ is odd, $n + 1$ is). A product with an even factor is even. So the factorised proof still uses cases, but hides them inside a reusable fact. This is typical: good mathematicians prove a small fact by cases once and then use it everywhere. Other facts in the same family: the product of three consecutive integers is divisible by 3, and by 6 (Section 5).

Parity arguments also make short work of "can this ever happen?" questions.

**Claim.** There are no integers $m$ and $n$ with $m^2 - n^2 = 6$.

*Proof.* $m^2 - n^2 = (m - n)(m + n)$. Note that $(m + n) - (m - n) = 2n$ is even, so $m - n$ and $m + n$ have the **same parity**. Case 1: both are odd. Then their product is odd, so it cannot be 6. Case 2: both are even. Then their product is a multiple of 4, and 6 is not. In neither case can the product be 6. $\square$

The same argument shows that $m^2 - n^2$ can never leave remainder 2 on division by 4: a number of the form $4k + 2$ is never a difference of two squares. Notice that the cases here were not about $m$ and $n$ directly but about a cleverly chosen pair of expressions. Choosing *what* to split on is a skill, and Section 9 returns to it.

# Remainder cases
When parity is not fine enough, split on the remainder modulo a larger number. The division theorem guarantees the cases are exhaustive.

**Squares modulo 3.** *Claim: every perfect square leaves remainder 0 or 1 on division by 3.*

- $n = 3k$: $n^2 = 9k^2 = 3(3k^2)$, remainder 0.
- $n = 3k + 1$: $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, remainder 1.
- $n = 3k + 2$: $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, remainder 1.

Three cases, exhaustive by the division theorem, so the claim holds for every integer. A useful trick shortens case 3: write $3k + 2$ as $3m - 1$ (with $m = k + 1$). Then $n^2 = 9m^2 - 6m + 1 = 3(3m^2 - 2m) + 1$. In general, the remainders $d - 1, d - 2, \ldots$ can be treated as $-1, -2, \ldots$, which halves the work because $(\pm 1)^2$ and $(\pm 2)^2$ give the same answer. This is called **treating similar cases together**.

**Squares modulo 4.** The same method (or two parity cases: $(2k)^2 = 4k^2$ and $(2k + 1)^2 = 4(k^2 + k) + 1$) shows every square leaves remainder 0 or 1 on division by 4. **Consequence:** a sum of two squares leaves remainder $0 + 0$, $0 + 1$ or $1 + 1$, that is 0, 1 or 2, on division by 4. It can **never** leave remainder 3. So no integer of the form $4k + 3$ (such as 3, 7, 11, 2023) is a sum of two squares.

**Odd squares modulo 8.** *Claim: every odd square leaves remainder 1 on division by 8.* Let $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$. Now $k(k + 1)$ is even (by the parity cases of Section 4), say $k(k + 1) = 2m$, so $n^2 = 8m + 1$. This proof is a pleasing mix: a direct proof that calls on a fact proved by cases.

::: viz numberline from=-15 to=15 int=yes x=3 | Drag n. A is "n is odd" and B is "n^2 leaves remainder 1 on division by 8". Every odd n you try satisfies B. Then find an n where B holds but A does not, if you can: there is none in this window, and the remainder 4 or 0 for even n shows why.
A: n - 2*floor(n/2) = 1
B: n^2 - 8*floor(n^2/8) = 1
:::

**A product of three consecutive integers.** *Claim: for every integer $n$, $n^3 - n$ is divisible by 6.* The factorisation $n^3 - n = (n - 1)n(n + 1)$ shows it is a product of three consecutive integers. It is divisible by 2 because one of $n$, $n + 1$ is even. For divisibility by 3, use three cases. Step through the proof below.

::: viz steps | Proof by cases that 3 divides n^3 - n for every integer n. At each step, predict which factor will supply the 3 before revealing it.
**Set up.** $n^3 - n = (n - 1)\,n\,(n + 1)$. By the division theorem every integer $n$ has the form $3k$, $3k + 1$ or $3k + 2$ for some integer $k$. These three cases cover every integer.
--- step
**Case $n = 3k$.** The factor $n$ itself is $3k$, so the product is $3k(n - 1)(n + 1)$, a multiple of 3.
--- step
**Case $n = 3k + 1$.** The factor $n - 1 = 3k$ is a multiple of 3, so the product is a multiple of 3.
--- step
**Case $n = 3k + 2$.** The factor $n + 1 = 3k + 3 = 3(k + 1)$ is a multiple of 3, so the product is a multiple of 3.
--- step
**Conclude.** In every case $3 \mid n^3 - n$. Also $2 \mid n^3 - n$, since one of the consecutive integers $n$, $n + 1$ is even. As 2 and 3 share no common factor, $6 \mid n^3 - n$. Every integer was covered, so the claim holds for all $n$.
:::

The final step uses the fact that if two coprime numbers each divide $N$, so does their product. For 2 and 3 this is easy to see directly: $N = 3a$ is even, and 3 is odd, so $a$ is even, $a = 2b$, and $N = 6b$.

**Primes in arithmetic progression.** Remainder cases also prove "only one" statements. *Claim: the only prime $p$ for which $p$, $p + 2$ and $p + 4$ are all prime is $p = 3$.* Split $p$ by its remainder on division by 3. If $p = 3k$, then $p$ is a multiple of 3, so being prime forces $p = 3$; and indeed 3, 5, 7 are all prime. If $p = 3k + 1$, then $p + 2 = 3(k + 1)$ is a multiple of 3 greater than 3, so not prime. If $p = 3k + 2$, then $p + 4 = 3(k + 2)$ is a multiple of 3 greater than 3, so not prime. Hence $p = 3$ is the only possibility. The point: among any three numbers $p$, $p + 2$, $p + 4$, one is always a multiple of 3, because $0$, $2$ and $4$ leave the three different remainders 0, 2 and 1 on division by 3.

Pause and predict: what remainders can a perfect square leave on division by 5? (Five cases, or three using $\pm$: $0^2 = 0$, $(\pm 1)^2 = 1$, $(\pm 2)^2 = 4$. So only 0, 1 and 4.)

# Cases on sign and absolute value
The absolute value $|x|$ is itself defined by cases: $|x| = x$ when $x \ge 0$ and $|x| = -x$ when $x < 0$. So almost any proof or equation involving absolute values splits naturally into cases, one for each sign of each expression inside the bars.

**Solving an equation.** Solve $|x - 3| = 2x$.

- Case $x \ge 3$: $|x - 3| = x - 3$, so $x - 3 = 2x$, giving $x = -3$. But this case assumed $x \ge 3$, so $x = -3$ is **rejected**.
- Case $x < 3$: $|x - 3| = 3 - x$, so $3 - x = 2x$, giving $x = 1$. This satisfies $x < 3$, so it is **accepted**. Check: $|1 - 3| = 2 = 2 \times 1$.

So the only solution is $x = 1$. The crucial habit: **every answer from a case must be checked against that case's condition.** Solutions that violate their own case are a classic source of wrong answers.

**Several absolute values.** For $f(x) = |x - 1| + |x + 2|$, the expressions inside change sign at $x = 1$ and $x = -2$. These **critical points** split the real line into three intervals, and on each one $f$ is a simple linear function:

- $x \le -2$: both insides are $\le 0$, so $f(x) = (1 - x) + (-x - 2) = -2x - 1$.
- $-2 \le x \le 1$: $f(x) = (1 - x) + (x + 2) = 3$.
- $x \ge 1$: $f(x) = (x - 1) + (x + 2) = 2x + 1$.

(The cases overlap at the endpoints, and the formulas agree there, which is a good check.) This shows at once that $f(x) \ge 3$ for every real $x$, with equality exactly on $-2 \le x \le 1$: on the outer pieces, $-2x - 1 \ge 3$ when $x \le -2$ and $2x + 1 \ge 3$ when $x \ge 1$.

::: viz plot x=-6:6 y=-1:12 | Change c. The graph of |x - 1| + |x + 2| is three straight pieces, one per case, joined at x = -2 and x = 1. For c below 3 the line misses the graph; at c = 3 it meets a whole interval; above 3 it meets the graph twice (at c = 5, at x = -3 and x = 2).
y = abs(x - 1) + abs(x + 2)
g(x) = c
param c = 5 [0, 11]
:::

The picture and the algebra tell the same story in two languages. A kink in the graph is a boundary between cases; a straight piece is a case. If you can see where the kinks are, you know how to split.

**The triangle inequality.** *Claim: for all real $x$ and $y$, $|x + y| \le |x| + |y|$.* A neat proof uses the fact that for every real $t$, $-|t| \le t \le |t|$ (two cases: if $t \ge 0$ then $t = |t|$ and $-|t| \le 0 \le t$; if $t < 0$ then $t = -|t|$ and $t < 0 < |t|$). Adding the inequalities for $x$ and $y$: $-(|x| + |y|) \le x + y \le |x| + |y|$. Now two more cases: if $x + y \ge 0$ then $|x + y| = x + y \le |x| + |y|$; if $x + y < 0$ then $|x + y| = -(x + y) \le |x| + |y|$. Either way the result holds. $\square$ Notice the economy: the cases were placed on $t$ and then on $x + y$, rather than on $x$ and $y$ separately, which would have needed four cases.

**Sign cases in inequalities.** Multiplying an inequality by an expression whose sign you do not know requires cases. To solve $\frac{1}{x} < 2$: if $x > 0$, multiply by $x$ to get $1 < 2x$, so $x > \frac{1}{2}$; if $x < 0$, multiply by $x$ and **reverse** to get $1 > 2x$, which holds for every negative $x$. ($x = 0$ is excluded because $\frac{1}{0}$ is undefined.) So the solution set is $x < 0$ or $x > \frac{1}{2}$. Forgetting the negative case gives the wrong answer $x > \frac{1}{2}$. Many faulty proofs on TMUA hide precisely this error.

# Cases on order and "without loss of generality"
Some statements are **symmetric**: swapping two variables does not change them. For such statements, two cases that are mirror images of each other need only be proved once.

**Example.** *For all real $a$ and $b$, $\max(a, b) = \frac{a + b + |a - b|}{2}$.* There are two cases. If $a \ge b$, then $|a - b| = a - b$, and the right-hand side is $\frac{a + b + a - b}{2} = a = \max(a, b)$. If $a < b$, then $|a - b| = b - a$, and the right-hand side is $\frac{a + b + b - a}{2} = b = \max(a, b)$. The second case is the first with $a$ and $b$ swapped. Because both sides of the identity are unchanged when $a$ and $b$ are swapped ($\max(a, b) = \max(b, a)$ and $|a - b| = |b - a|$), the second case adds nothing new. A mathematician would write: "**Without loss of generality** (WLOG), assume $a \ge b$", and then do only the first case.

The same idea gives $\min(a, b) = \frac{a + b - |a - b|}{2}$, and adding the two formulas gives the cute identity $\max(a, b) + \min(a, b) = a + b$.

WLOG is a **promise**: "the cases I am skipping are identical to the one I am doing, up to relabelling". It is legitimate only when the statement really is symmetric in the variables being reordered. Two warnings:

1. **Check the symmetry.** "For positive $a, b$, $a^2 b \ge ab^2$ if $a \ge b$" is not symmetric in $a$ and $b$, so you cannot say "WLOG $a \ge b$" and then claim $a^2 b \ge ab^2$ always. Indeed $a = 1$, $b = 2$ gives $2 \ge 4$, false.
2. **Check what WLOG costs you.** Assuming "WLOG $a \ge b$" uses up the symmetry between $a$ and $b$. You cannot then also assume "WLOG $a \ge c$" in a statement about $a$, $b$ and $c$ unless the statement is symmetric in all three; with three fully symmetric variables you may assume $a \ge b \ge c$ in one go, because every ordering is a relabelling of that one.

Pause and predict: in the claim "for all integers $m$ and $n$, if $m + n$ is odd then exactly one of $m$, $n$ is odd", may you say "WLOG $m$ is odd"? (Yes, after first observing that at least one of them must be odd, since two even numbers have an even sum. The statement is symmetric in $m$ and $n$, so assuming the odd one is $m$ loses nothing. Then $n = (m + n) - m$ is odd minus odd, which is even.)

# Proof by exhaustion
**Proof by exhaustion** is the extreme case of proof by cases: there are finitely many situations, and you check every single one. It is a complete, valid proof, not "mere evidence", because nothing is left unchecked.

For example: *no two-digit perfect square has digit sum 13.* The two-digit squares are 16, 25, 36, 49, 64, 81, with digit sums 7, 7, 9, 13, 10, 9. Look at the fourth: 49 has digit sum 13. So the claim is **false**, and the exhaustive check has found the counterexample. That is a feature of exhaustion: it proves or disproves, depending on what it finds. Here is a true version: *no two-digit perfect square has digit sum 11.* The digit sums 7, 7, 9, 13, 10, 9 contain no 11, so the claim is proved, by checking all six cases.

The distinction to keep sharp is between:

- **Proof by exhaustion**: the domain is finite (two-digit squares, the remainders 0 to 4, the six faces of a die), and every member is checked. Valid.
- **Checking examples**: the domain is infinite (all integers), and some members are checked. Not a proof.

Remainder arguments are the bridge between the two. The set of all integers is infinite, but the set of remainders on division by 5 is finite: $\{0, 1, 2, 3, 4\}$. A proof by cases on remainders turns an infinite problem into a finite one and then exhausts it. That is why the method is so powerful for "for all integers" statements.

Exhaustion can be very large. The **Four Colour Theorem** (every map drawn in the plane can be coloured with four colours so that neighbouring regions differ) was proved in 1976 by Kenneth Appel and Wolfgang Haken by reducing it to a large but finite set of configurations and checking every one by computer. At the time some mathematicians objected that a proof no human could read in full was not really a proof. Today computer-checked exhaustion is widely accepted, and the theorem has since been formally verified. On the TMUA, of course, exhaustion is limited to a handful of cases you can check in your head.

**Reducing the number of cases.** In an exhaustion, symmetry and cheap observations save work. To find all solutions of $a + b + c = 6$ in positive integers with $a \le b \le c$ (WLOG ordering, since the equation is symmetric), $a$ can only be 1 or 2 (if $a \ge 3$ then $a + b + c \ge 9$). Then: $a = 1$ gives $(b, c) = (1, 4)$ or $(2, 3)$; $a = 2$ gives $(2, 2)$. So there are exactly three unordered solutions: $\{1, 1, 4\}$, $\{1, 2, 3\}$, $\{2, 2, 2\}$. The ordered count, which counts each arrangement separately, is $3 + 6 + 1 = 10$, matching the "stars and bars" formula $\binom{5}{2} = 10$.

# Choosing the split, and spotting a flawed one
Proof by cases is easy to describe and hard to choose. Here are the principles that experienced problem solvers use.

**Split where the behaviour changes.** For absolute values, the critical points. For inequalities with an unknown multiplier, the sign of the multiplier. For integer questions involving divisibility by $d$, the remainders on division by $d$ (or by a factor of $d$). Ask: what piece of information, if I had it, would make the proof straightforward? Split on that.

**Match the modulus to the question.** To prove something about divisibility by 3, split modulo 3. To decide whether a number can be a sum of two squares, look modulo 4, because squares behave simply there. To deal with odd squares, modulo 8. To deal with fourth powers, modulo 5 or 16. A wrong modulus does not give a wrong proof; it gives no proof, because the cases do not pin anything down.

**Fewer cases is better.** Use $\pm$ to pair remainders ($3k \pm 1$ instead of $3k + 1$ and $3k + 2$), use WLOG for symmetric statements, and look for a factorisation that makes one case do several jobs (as with $(n - 1)n(n + 1)$). Every extra case is an extra chance to slip.

**Spot the flawed split.** When TMUA shows you an argument by cases, check three things in this order:

1. **Are the cases exhaustive over the stated domain?** List the boundary values (0, 1, equality, a repeated root) and make sure each one falls in some case.
2. **Is each case argued correctly?** In particular, does a case quietly use an extra assumption, like dividing by an expression that is only nonzero in that case, or reject a solution without checking?
3. **Does the conclusion follow from all the cases together?** Sometimes each case proves something slightly different, and the final line claims more than any case gave.

Here is a short example of each failure. *Missing case*: "every positive integer is prime or composite, and in both cases it has a prime factor, so every positive integer has a prime factor". This misses 1, which has no prime factor. *Faulty case*: "if $x < 0$ then from $x^2 > 4x$ we divide by $x$ to get $x > 4$", which forgets to reverse the inequality. *Overreaching conclusion*: Case 1 shows $n^2 \equiv 0$ and Case 2 shows $n^2 \equiv 1 \pmod 4$, and the proof concludes "so $n^2 \equiv 1 \pmod 4$ for all $n$".

# How TMUA tests proof by cases, and a method for each type
**Type 1: "Which of the following is true for all integers $n$?"** Options might be "$n^2 + 1$ is never divisible by 3", "$n^3 - n$ is divisible by 4", "$n^2$ leaves remainder 0, 1 or 4 on division by 8", and so on. Method: for each option, identify the relevant modulus and run the finite case check in your head. Small values ($n = 0, 1, 2, 3$) quickly kill false options; the true one survives a full remainder check.

**Type 2: "Which split completes this proof?"** A proof begins and you must choose how to divide into cases. Method: identify what the proof needs (a factor of 3? a sign?) and pick the split that delivers it. Reject any split that is not exhaustive over the stated domain before thinking about anything else.

**Type 3: "Is this argument valid? If not, where is the error?"** Method: the three-point check of Section 9. Missing boundary cases are the most common error by a distance.

**Type 4: Counting solutions of an equation with absolute values or piecewise definitions.** Method: find the critical points, write the formula on each interval, solve in each interval, and **reject solutions that lie outside their interval**. A rough sketch, like the plot in Section 6, prevents most mistakes.

**Type 5: "Only if" and uniqueness questions.** "For which primes $p$ is $p^2 + 2$ also prime?" Method: split $p$ by remainder on division by 3. If $p \ne 3$ then $p = 3k \pm 1$, so $p^2 = 9k^2 \pm 6k + 1$ and $p^2 + 2 = 3(3k^2 \pm 2k + 1)$, a multiple of 3 greater than 3, hence not prime. And $p = 3$ gives $11$, which is prime. So $p = 3$ is the only one. A split that makes all but one case impossible is a hallmark of TMUA questions.

Always remember the budget: under four minutes a question. Remainder checks are fast once practised, so practise them until squares modulo 3, 4, 5 and 8 are instant.

# Worked examples
::: example d1 | Even and odd
Prove that for every integer $n$, $n^2 + 3n + 5$ is odd.
--- solution
Every integer is even or odd.

**Case 1: $n$ even.** Then $n = 2k$ for some integer $k$, and
$$n^2 + 3n + 5 = 4k^2 + 6k + 5 = 2(2k^2 + 3k + 2) + 1,$$
which is odd because $2k^2 + 3k + 2$ is an integer.

**Case 2: $n$ odd.** Then $n = 2k + 1$, and
$$n^2 + 3n + 5 = (4k^2 + 4k + 1) + (6k + 3) + 5 = 4k^2 + 10k + 9 = 2(2k^2 + 5k + 4) + 1,$$
which is odd.

The two cases cover every integer, so $n^2 + 3n + 5$ is always odd.

**A faster view.** $n^2 + 3n = n(n + 3)$, and $n$ and $n + 3$ have opposite parity, so one of them is even and their product is even. Adding 5 gives an odd number. Both proofs are valid; the second hides the cases inside "opposite parity".
:::

::: example d2 | A sum of squares divisible by 3
Prove that for all integers $a$ and $b$, if $a^2 + b^2$ is divisible by 3, then both $a$ and $b$ are divisible by 3.
--- solution
First, a lemma by cases: every square leaves remainder 0 or 1 on division by 3, and remainder 0 exactly when the number squared is a multiple of 3. If $n = 3k$ then $n^2 = 3(3k^2)$, remainder 0. If $n = 3k \pm 1$ then $n^2 = 9k^2 \pm 6k + 1 = 3(3k^2 \pm 2k) + 1$, remainder 1. These cases cover every integer.

Now the main proof, by cases on whether $a$ and $b$ are multiples of 3.

- Neither is a multiple of 3: $a^2 + b^2$ leaves remainder $1 + 1 = 2$, so it is not divisible by 3.
- Exactly one is a multiple of 3: remainder $0 + 1 = 1$, not divisible by 3.
- Both are multiples of 3: remainder 0, divisible by 3.

So $a^2 + b^2$ is divisible by 3 only in the last case, which is the required conclusion. (Formally, we have proved the contrapositive in the first two cases: if not both are multiples of 3, then $3 \nmid a^2 + b^2$.)

The same argument with 4 in place of 3 fails: $2^2 + 2^2 = 8$ is divisible by 4 though 2 is not. Squares modulo 4 are 0 or 1, but $(2)^2 \equiv 0$ even though $4 \nmid 2$, so the lemma's second clause breaks.
:::

::: example d2 | An absolute value equation
Find all real $x$ with $|x - 1| + |x + 2| = 5$, and prove that $|x - 1| + |x + 2| \ge 3$ for every real $x$.
--- solution
The critical points are $x = 1$ and $x = -2$.

**Case $x < -2$.** Both $x - 1$ and $x + 2$ are negative, so the equation is $(1 - x) + (-x - 2) = 5$, giving $-2x - 1 = 5$, so $x = -3$. This satisfies $x < -2$: **accepted**.

**Case $-2 \le x \le 1$.** Then $x - 1 \le 0$ and $x + 2 \ge 0$, so the left side is $(1 - x) + (x + 2) = 3$. The equation becomes $3 = 5$: **no solutions** in this case.

**Case $x > 1$.** Both are positive: $(x - 1) + (x + 2) = 2x + 1 = 5$, so $x = 2$. This satisfies $x > 1$: **accepted**.

So the solutions are $x = -3$ and $x = 2$. Check: $|-4| + |-1| = 5$ and $|1| + |4| = 5$.

For the inequality, use the same cases. For $x < -2$, $-2x - 1 > -2(-2) - 1 = 3$. For $-2 \le x \le 1$, the expression equals 3. For $x > 1$, $2x + 1 > 3$. So in every case the expression is at least 3. (Alternatively, by the triangle inequality, $|x - 1| + |x + 2| = |1 - x| + |x + 2| \ge |(1 - x) + (x + 2)| = 3$, a one-line proof with no cases at all, once the triangle inequality is known.)
:::

::: example d3 | Divisible by 30
Prove that $n^5 - n$ is divisible by 30 for every integer $n$.
--- solution
Since $30 = 2 \times 3 \times 5$ and these are distinct primes, it is enough to show that 2, 3 and 5 each divide $n^5 - n$ (a number divisible by each of several distinct primes is divisible by their product).

Factorise: $n^5 - n = n(n^4 - 1) = n(n^2 - 1)(n^2 + 1) = (n - 1)n(n + 1)(n^2 + 1)$.

**Divisible by 2 and 3.** $(n - 1)n(n + 1)$ is a product of three consecutive integers, so it is divisible by 2 and by 3 (Section 5).

**Divisible by 5.** Split $n$ by its remainder on division by 5, using $5k$, $5k \pm 1$, $5k \pm 2$.
- $n = 5k$: the factor $n$ is a multiple of 5.
- $n = 5k + 1$: the factor $n - 1 = 5k$ is a multiple of 5.
- $n = 5k - 1$: the factor $n + 1 = 5k$ is a multiple of 5.
- $n = 5k \pm 2$: $n^2 + 1 = 25k^2 \pm 20k + 4 + 1 = 5(5k^2 \pm 4k + 1)$, a multiple of 5.

These five remainders cover every integer, so $5 \mid n^5 - n$ always. Hence $30 \mid n^5 - n$.

Check: $n = 2$ gives $32 - 2 = 30$, and $n = 3$ gives $243 - 3 = 240 = 8 \times 30$. The case $n = 2$ also shows that 30 is the **largest** number that always divides $n^5 - n$, since it must divide $30$ itself.
:::

::: example d3 | Two prime questions
(a) Find all primes $p$ for which $p^2 + 2$ is prime.
(b) Find all primes $p$ for which $p + 10$ and $p + 14$ are both prime.
--- solution
(a) If $p = 3$, then $p^2 + 2 = 11$, which is prime. If $p \ne 3$, then $p$ is not a multiple of 3, so $p = 3k \pm 1$ and $p^2 = 9k^2 \pm 6k + 1$, giving $p^2 + 2 = 3(3k^2 \pm 2k + 1)$. This is a multiple of 3, and $p^2 + 2 > 3$, so it is not prime. Hence $p = 3$ is the only such prime.

(b) Split $p$ by remainder on division by 3. If $p = 3k + 1$, then $p + 14 = 3k + 15 = 3(k + 5)$, a multiple of 3 greater than 3, not prime. If $p = 3k + 2$, then $p + 10 = 3k + 12 = 3(k + 4)$, again a multiple of 3 greater than 3, not prime. So $p$ must be a multiple of 3, and being prime, $p = 3$. Check: 3, 13 and 17 are all prime. So $p = 3$ is the only one.

The pattern in both parts: split on remainders modulo 3, show every case but one forces a factor of 3, and then check the one survivor.
:::

::: stretch | Sums of three squares
(a) Prove that every perfect square leaves remainder 0, 1 or 4 on division by 8.
(b) Hence prove that no integer of the form $8k + 7$ is a sum of three perfect squares.
(c) Deduce that 2023 is not the sum of three squares, but show that it is the sum of four.
(d) Prove that if $a^2 + b^2 + c^2$ is divisible by 4 then $a$, $b$ and $c$ are all even.
--- solution
(a) If $n$ is odd, $n^2$ leaves remainder 1 on division by 8 (Section 5). If $n$ is even, $n = 2m$ and $n^2 = 4m^2$. Now $m^2$ leaves remainder 0 or 1 on division by 2 (it is even or odd), so $m^2 = 2j$ or $2j + 1$, giving $n^2 = 8j$ or $8j + 4$. So the remainders are 0, 1 or 4.

(b) A sum of three squares leaves a remainder equal to the remainder of $r_1 + r_2 + r_3$ on division by 8, where each $r_i \in \{0, 1, 4\}$. The possible sums $r_1 + r_2 + r_3$ are $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$, which reduce to remainders $0, 1, 2, 3, 4, 5, 6, 0, 1, 4$. The remainder 7 never occurs. So no number of the form $8k + 7$ is a sum of three squares.

(c) $2023 = 8 \times 252 + 7$, so by (b) it is not a sum of three squares. As a sum of four squares: the largest square below 2023 is $43^2 = 1849$, leaving $174 = 169 + 4 + 1 = 13^2 + 2^2 + 1^2$. So $2023 = 43^2 + 13^2 + 2^2 + 1^2$. (Lagrange proved in 1770 that every positive integer is a sum of four squares; Legendre and Gauss showed that the numbers which are not sums of three squares are exactly those of the form $4^a(8k + 7)$.)

(d) Squares leave remainder 0 or 1 on division by 4, with 0 exactly for even numbers. If $m$ of $a$, $b$, $c$ are odd, the sum leaves remainder $m$ on division by 4, where $m \in \{0, 1, 2, 3\}$. Divisibility by 4 needs remainder 0, so $m = 0$: all three are even.
:::

# Common mistakes
- **Missing a case.** The commonest error by far: $x = 0$, $n = 1$, $a = b$, discriminant zero, or the even integers when splitting into $4k + 1$ and $4k + 3$.
- **Forgetting the domain.** A split can be exhaustive for odd integers but not for all integers, or for positive integers but not for all integers.
- **Not checking solutions against their case.** In absolute value equations, a solution from the case $x \ge 3$ must satisfy $x \ge 3$, or it is rejected.
- **Multiplying or dividing by an expression of unknown sign** without splitting into positive and negative cases (and excluding zero).
- **Using WLOG without symmetry.** WLOG is only valid when swapping the variables leaves the statement unchanged.
- **Treating evidence as exhaustion.** Checking $n = 1$ to $20$ is not a proof by exhaustion when $n$ ranges over all integers; exhaustion needs a finite domain, or a finite set of remainders.
- **Overreaching conclusions.** If different cases give different results, the conclusion must cover all of them, not just the convenient one.
- **Wrong remainder range.** "Remainder 9 on division by 7" is not a remainder; reduce to $0 \le r < d$.

# Exam technique
- Before checking any argument, write down the domain and its boundary values. Then check every case of the argument against that list.
- Know these by heart: squares modulo 3 are 0, 1; modulo 4 are 0, 1; modulo 5 are 0, 1, 4; modulo 8 are 0, 1, 4; odd squares modulo 8 are 1.
- For "true for all integers" options, try $n = 0, 1, 2, 3, -1$ first: false options usually die quickly, leaving one to confirm with a remainder argument.
- For absolute values, sketch: kinks are case boundaries, and the sketch tells you how many solutions to expect before you solve anything.
- Use $\pm$ to pair remainders, and factorise before splitting: $(n - 1)n(n + 1)$ needs far less work than $n^3 - n$.
- In "only if" prime questions, try modulo 3 first. It works remarkably often.

# Board notes
- **TMUA**: proof by cases is listed in Prf1 of the content specification, with "considering even and odd cases separately" as the named example. Paper 2 also expects you to recognise when a proof by cases has missed a case (Err1) and to deduce properties of integers from remainder arguments (Prf2).
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: "proof by exhaustion" is named explicitly in the A level specifications alongside deduction and counterexample; typical questions ask you to prove that $n^2 + n$ is even, or that a square leaves remainder 0 or 1 on division by 3. A level calls the whole method "exhaustion" even when the cases are infinite families such as "$n$ even" and "$n$ odd"; university texts such as *Book of Proof* usually reserve "exhaustion" for checking finitely many individual cases and call the general method proof by cases.
- **Cambridge**: Part IA Discrete Mathematics uses case analysis and modular arithmetic heavily, and the Foundations of Computer Science course's pattern matching is case analysis that the compiler checks for exhaustiveness.

# Connections
- **Direct deductive proof**: each case is a direct proof with an extra hypothesis.
- **Not, and, or (inclusive or)**: the logical rule behind cases is about an "or" in the hypothesis.
- **Proof by contradiction and contrapositive**: often combined with cases, as in the worked example on $a^2 + b^2$ divisible by 3.
- **Disproof by counterexample**: a missing case is where a counterexample hides.
- **Modulus functions and inequalities** in Paper 1: solving $|f(x)| = g(x)$ and rational inequalities uses exactly the sign cases of Section 6.
- **Conjectures from small cases**: small cases suggest which split will work.

# Summary
- Proof by cases: if P or Q, and P implies R, and Q implies R, then R. The same works for any finite number of cases.
- The cases must be exhaustive over the domain; they may overlap. Check boundary values deliberately.
- Good splits: parity; remainders on division by $d$ (exhaustive by the division theorem); sign; order of variables; intervals between critical points.
- Squares leave remainders 0, 1 modulo 3 and 4; 0, 1, 4 modulo 5 and 8; odd squares leave 1 modulo 8.
- Absolute values: split at critical points, solve on each piece, reject solutions outside their piece.
- WLOG is valid only for symmetric statements.
- Proof by exhaustion checks every member of a finite set; remainder arguments make infinite problems finite.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2, Prf1 ("proof by cases (for example, by considering even and odd cases separately)") and Err1.
- UAT-UK, *Notes on Logic and Proof*, sections on combining statements with "or" and on proof, read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof", sections 4.4 "Using Cases" and 4.5 "Treating Similar Cases".
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, section "Proof by Cases".
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes (proof by exhaustion).
- K. Appel and W. Haken, "Every planar map is four colorable" (1976); J.-L. Lagrange (1770) on four squares; A.-M. Legendre and C. F. Gauss on three squares.

# Retrieval
Q: State the logical rule behind proof by cases with two cases.
A: If P or Q is true, P implies R and Q implies R, then R is true.
Q: Must the cases in a proof by cases be exclusive? Exhaustive?
A: Exhaustive, yes; exclusive, no (overlaps are harmless).
Q: What does the split "n is prime or n is composite" miss for positive integers?
A: n = 1, which is neither.
Q: What remainders can a square leave on division by 4?
A: 0 or 1, so a sum of two squares never leaves remainder 3.
Q: What remainder does every odd square leave on division by 8?
A: 1.
Q: What remainders can a square leave on division by 5?
A: 0, 1 or 4.
Q: When is "without loss of generality" justified?
A: When the statement is symmetric, so the skipped cases are the same as the one proved up to relabelling.
Q: What is the difference between proof by exhaustion and checking examples?
A: Exhaustion checks every member of a finite set, so it is a proof; checking some members of an infinite set is only evidence.
Q: What must you do with a solution found in the case x ≥ 3 of an absolute value equation?
A: Check it satisfies x ≥ 3, and reject it if not.
Q: What is the only prime p with p, p + 2, p + 4 all prime, and why?
A: p = 3, because one of the three numbers is always a multiple of 3.
Q: Who proved the Four Colour Theorem, how, and when?
A: Appel and Haken in 1976, by computer-checked exhaustion of a finite set of configurations.

# Questions
::: q mcq d1 id=pbc-01 sec=1 kind=detail
The TMUA content specification gives one example of a proof by cases. Which is it?
- [ ] Considering positive and negative cases separately.
- [x] Considering even and odd cases separately.
- [ ] Considering prime and composite cases separately.
- [ ] Considering rational and irrational cases separately.
- [ ] Considering each remainder on division by 3 separately.
--- explanation
Prf1 lists "proof by cases (for example, by considering even and odd cases separately)". The other splits are all used in TMUA questions, but the specification names parity. Prime and composite is also not exhaustive for the positive integers, since it misses 1.
:::

::: q mcq d1 id=pbc-02 sec=2
Which of the following arguments is valid?
- [ ] If it rains, the match is cancelled. The match is cancelled. So it rained.
- [x] It is either Saturday or Sunday. On Saturdays the shop is closed. On Sundays the shop is closed. So the shop is closed.
- [ ] On Saturdays the shop is closed. On Sundays the shop is closed. So the shop is closed.
- [ ] It is Saturday or Sunday. On Saturdays the shop is closed. So the shop is closed.
- [ ] If it is Saturday the shop is closed. It is not Saturday. So the shop is open.
--- explanation
The second argument has the full form of proof by cases: an exhaustive "or", and each case leading to the conclusion. The third is missing "it is Saturday or Sunday" (it might be Monday). The fourth leaves the Sunday case unproved. The first is affirming the consequent; the last is denying the antecedent.
:::

::: q mcq d2 id=pbc-03 sec=2 kind=detail
Which of the following compound statements is a tautology (true in every row of its truth table)?
- [ ] $((p \Rightarrow r) \wedge (q \Rightarrow r)) \Rightarrow r$
- [x] $((p \vee q) \wedge (p \Rightarrow r) \wedge (q \Rightarrow r)) \Rightarrow r$
- [ ] $((p \vee q) \wedge (p \Rightarrow r)) \Rightarrow r$
- [ ] $((p \vee q) \wedge (p \Rightarrow r) \wedge (q \Rightarrow r)) \Rightarrow (p \wedge q)$
- [ ] $(p \vee q) \Rightarrow r$
--- explanation
The second is the rule of proof by cases. The first fails when $p$, $q$, $r$ are all false (the missing case). The third fails when $q$ is true, $p$ false, $r$ false (the unproved case). The fourth fails when only $p$ is true and $r$ is true. The last fails whenever $p$ is true and $r$ is false.
:::

::: q mcq d1 id=pbc-04 sec=3 kind=detail
For the domain of all **integers**, which of the following splits into cases is exhaustive?
- [ ] $n$ is prime; $n$ is composite.
- [ ] $n = 4k + 1$; $n = 4k + 3$.
- [ ] $n > 0$; $n < 0$.
- [x] $n = 3k$; $n = 3k + 1$; $n = 3k - 1$.
- [ ] $n$ is a multiple of 4; $n$ is odd.
--- explanation
$3k - 1 = 3(k - 1) + 2$, so the last three forms cover all three remainders on division by 3. Prime and composite miss 1, 0 and negatives; $4k + 1$ and $4k + 3$ miss the even integers; positive and negative miss 0; multiples of 4 and odd numbers miss numbers like 2 and 6.
:::

::: q mcq d1 id=pbc-05 sec=3
A proof for all real $x$ uses the cases "$x \ge 0$" and "$x \le 0$", which both include $x = 0$. Which comment is correct?
- [ ] The proof is invalid because the cases overlap.
- [ ] The proof must be repeated with the cases $x > 0$ and $x < 0$.
- [x] Overlapping cases are fine; what matters is that every real $x$ lies in at least one case.
- [ ] The proof is valid only if the result is false at $x = 0$.
- [ ] The proof is invalid unless $x = 0$ is treated as a third case.
--- explanation
Cases must be exhaustive, not exclusive. A value in two cases is simply covered twice. Replacing them with $x > 0$ and $x < 0$ would make the split worse, because it would miss $x = 0$.
:::

::: q mcq d1 id=pbc-06 sec=4
Which of the following is odd for **every** integer $n$?
- [ ] $n^2 + 1$
- [ ] $n^2 + 2n$
- [x] $n^2 + n + 1$
- [ ] $3n + 1$
- [ ] $n^3 + 1$
--- explanation
$n^2 + n = n(n + 1)$ is always even (one of two consecutive integers is even), so $n^2 + n + 1$ is always odd. The others fail at small values: $n^2 + 1$ is even at $n = 1$; $n^2 + 2n$ is $0$ at $n = 0$; $3n + 1$ is even at $n = 1$; $n^3 + 1$ is even at $n = 1$.
:::

::: q numeric d1 id=pbc-07 sec=5 answer=1 tol=0
An odd integer $n$ is squared. What remainder does $n^2$ leave on division by 8?
--- explanation
$n = 2k + 1$ gives $n^2 = 4k(k + 1) + 1$, and $k(k + 1)$ is even, so $n^2 = 8m + 1$. For example $3^2 = 9 = 8 + 1$ and $5^2 = 25 = 24 + 1$.
:::

::: q mcq d2 id=pbc-08 sec=5
Exactly one of the following numbers **cannot** be written as the sum of two perfect squares. Which one?
- [ ] 2020
- [x] 2023
- [ ] 2025
- [ ] 2026
- [ ] 2029
--- explanation
Squares leave remainder 0 or 1 on division by 4, so a sum of two squares leaves remainder 0, 1 or 2, never 3. And $2023 = 4 \times 505 + 3$. The others: $2020 = 42^2 + 16^2$, $2025 = 45^2 + 0^2$, $2026 = 45^2 + 1^2$, $2029 = 45^2 + 2^2$.
:::

::: q written d2 id=pbc-09 sec=5 marks=4
Prove that the only prime $p$ for which $p$, $p + 2$ and $p + 4$ are all prime is $p = 3$.
--- markscheme
- M1 Splits $p$ into the three cases by remainder on division by 3 (or equivalent exhaustive split).
- A1 Shows that if $p = 3k + 1$ then $p + 2$ is a multiple of 3, and if $p = 3k + 2$ then $p + 4$ is a multiple of 3.
- A1 Argues that each such multiple of 3 is greater than 3, so not prime; and that if $3 \mid p$ then $p = 3$.
- B1 Checks that $3, 5, 7$ are all prime and concludes.
--- model
Every integer has the form $3k$, $3k + 1$ or $3k + 2$. If $p = 3k + 1$ then $p + 2 = 3(k + 1)$, which is a multiple of 3 and greater than 3 (since $p \ge 2$), so not prime. If $p = 3k + 2$ then $p + 4 = 3(k + 2)$, a multiple of 3 greater than 3, so not prime. Hence $p = 3k$; since $p$ is prime, $p = 3$. Finally 3, 5 and 7 are all prime, so $p = 3$ works and is the only such prime.
--- explanation
The key observation is that 0, 2 and 4 leave three different remainders on division by 3, so one of $p$, $p + 2$, $p + 4$ is always a multiple of 3.
:::

::: q numeric d1 id=pbc-10 sec=6 answer=1 tol=0
Solve $|x - 3| = 2x$ for real $x$. Give the solution.
--- explanation
If $x \ge 3$: $x - 3 = 2x$ gives $x = -3$, which contradicts $x \ge 3$, so it is rejected. If $x < 3$: $3 - x = 2x$ gives $x = 1$, which satisfies $x < 3$. Check: $|1 - 3| = 2$. The only solution is $x = 1$.
:::

::: q mcq d2 id=pbc-11 sec=6
How many real solutions does $|x - 1| + |x + 2| = c$ have when $c = 3$?
- [ ] None
- [ ] One
- [ ] Two
- [ ] Three
- [x] Infinitely many
--- explanation
On $-2 \le x \le 1$ the expression equals $(1 - x) + (x + 2) = 3$ for every $x$, so the whole interval solves the equation. For $c > 3$ there are exactly two solutions (one on each outer piece), and for $c < 3$ there are none.
:::

::: q written d2 id=pbc-12 sec=6 marks=4
Prove that $x^2 - |x| + 1 > 0$ for every real number $x$.
--- markscheme
- M1 Splits into the cases $x \ge 0$ and $x < 0$ and replaces $|x|$ correctly in each.
- A1 For $x \ge 0$, shows $x^2 - x + 1 = \left(x - \tfrac{1}{2}\right)^2 + \tfrac{3}{4} > 0$.
- A1 For $x < 0$, shows $x^2 + x + 1 = \left(x + \tfrac{1}{2}\right)^2 + \tfrac{3}{4} > 0$.
- B1 Concludes that the cases cover all real $x$.
--- model
If $x \ge 0$ then $|x| = x$, and $x^2 - x + 1 = \left(x - \frac{1}{2}\right)^2 + \frac{3}{4} \ge \frac{3}{4} > 0$. If $x < 0$ then $|x| = -x$, and $x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} \ge \frac{3}{4} > 0$. Every real $x$ is in one of these cases, so $x^2 - |x| + 1 > 0$ for all real $x$.
--- explanation
An alternative uses $x^2 = |x|^2$: the expression is $t^2 - t + 1$ with $t = |x|$, which is always positive. That proof avoids cases by changing variable, a good illustration of reducing the case count.
:::

::: q mcq d2 id=pbc-13 sec=7 kind=detail
In which of the following proofs is "without loss of generality, assume $a \ge b$" **not** justified?
- [ ] Proving $\max(a, b) + \min(a, b) = a + b$ for all real $a$, $b$.
- [ ] Proving $|a - b| = \max(a, b) - \min(a, b)$ for all real $a$, $b$.
- [x] Proving $a - b \le |a| - |b|$ for all real $a$, $b$.
- [ ] Proving $a^2 + b^2 \ge 2ab$ for all real $a$, $b$.
- [ ] Proving $(a + b)^2 \ge 4ab$ for all real $a$, $b$.
--- explanation
WLOG needs the statement to be unchanged when $a$ and $b$ are swapped. All the others are symmetric. The statement $a - b \le |a| - |b|$ is not symmetric (and is false: $a = -3$, $b = 0$ gives $-3 \le 3$, true, but $a = 0$, $b = -3$ gives $3 \le -3$, false), so assuming an order between $a$ and $b$ loses generality.
:::

::: q mcq d1 id=pbc-14 sec=7
Which expression equals $\min(a, b)$ for all real $a$ and $b$?
- [ ] $\dfrac{a + b + |a - b|}{2}$
- [x] $\dfrac{a + b - |a - b|}{2}$
- [ ] $\dfrac{|a + b| - |a - b|}{2}$
- [ ] $a + b - |a - b|$
- [ ] $\dfrac{|a| + |b|}{2}$
--- explanation
WLOG $a \ge b$; then $|a - b| = a - b$ and $\frac{a + b - (a - b)}{2} = b = \min(a, b)$. The first option is $\max(a, b)$. The third fails for $a = b = -1$ (gives 1, not $-1$). The fourth is twice the minimum. The fifth fails for $a = 1$, $b = 3$ (gives 2).
:::

::: q mcq d1 id=pbc-15 sec=8
A student proves "no two-digit perfect square has digit sum 11" by listing 16, 25, 36, 49, 64, 81 and checking each digit sum. Which is correct?
- [x] This is a valid proof by exhaustion, because every case has been checked.
- [ ] This is only evidence, because examples never prove a "for all" statement.
- [ ] This is invalid, because 100 is also a two-digit square.
- [ ] This is invalid, because the claim is false: 49 has digit sum 11.
- [ ] This is valid only if it is also checked for three-digit squares.
--- explanation
The domain is finite and the list is complete (the two-digit squares are $4^2$ to $9^2$), so checking each case proves the claim. 100 has three digits, 49 has digit sum 13, and three-digit squares are a different claim.
:::

::: q mcq d1 id=pbc-16 sec=8 kind=detail
The Four Colour Theorem was first proved in 1976. What method did the proof use?
- [ ] A short proof by contradiction.
- [ ] A counterexample found by computer.
- [x] Reduction to a large finite set of configurations, each checked by computer (exhaustion).
- [ ] Induction on the number of colours.
- [ ] It remains unproved.
--- explanation
Appel and Haken reduced the problem to finitely many configurations and checked every one by computer, an enormous proof by exhaustion. It has since been formally verified.
:::

::: q mcq d2 id=pbc-17 sec=9
A student wants to prove that $n^3 + 2n$ is divisible by 3 for every integer $n$. Which split into cases would make the proof straightforward?
- [ ] $n$ even and $n$ odd.
- [ ] $n$ prime and $n$ not prime.
- [x] $n = 3k$, $n = 3k + 1$, $n = 3k + 2$.
- [ ] $n = 4k$, $n = 4k + 1$, $n = 4k + 2$, $n = 4k + 3$.
- [ ] $n > 0$ and $n \le 0$.
--- explanation
Divisibility by 3 calls for remainders modulo 3. With $n = 3k$, every term has a factor 3. With $n = 3k \pm 1$, $n^2 + 2 = 9k^2 \pm 6k + 3$ is a multiple of 3, and $n^3 + 2n = n(n^2 + 2)$. Parity and remainders modulo 4 are exhaustive splits but give no information about 3; prime or not, and sign, do not help either.
:::

::: q mcq d2 id=pbc-18 sec=9
"Claim: every positive integer greater than or equal to 1 has a prime factor. Proof: let $n \ge 1$. Either $n$ is prime, in which case $n$ is itself a prime factor, or $n$ is composite, in which case $n = ab$ with $1 < a < n$, and the smallest such $a$ is prime." What is wrong?
- [ ] Nothing: the proof is correct.
- [ ] The composite case is argued incorrectly.
- [x] The cases miss $n = 1$, which is neither prime nor composite and has no prime factor, so the claim is false.
- [ ] The prime case is wrong, because a prime is not its own factor.
- [ ] The cases overlap, so the proof is invalid.
--- explanation
The split "prime or composite" is not exhaustive for $n \ge 1$. The claim is true for $n \ge 2$, and the argument given is essentially correct there, but the stated claim includes $n = 1$, which is a counterexample. Prime and composite do not overlap, and overlapping would not matter anyway.
:::

::: q mcq d2 id=pbc-19 sec=10
Which of the following is true for **every** integer $n$?
- [ ] $n^2 - 1$ is divisible by 8.
- [ ] $n^3 - n$ is divisible by 4.
- [x] $n^2 + 1$ is not divisible by 3.
- [ ] $n^4 - 1$ is divisible by 5.
- [ ] $n^2$ leaves remainder 0 or 1 on division by 5.
- [ ] $n^2 + n + 1$ is prime.
--- explanation
Squares leave remainder 0 or 1 on division by 3, so $n^2 + 1$ leaves remainder 1 or 2: never divisible by 3. $n^2 - 1 = 3$ at $n = 2$ (it holds only for odd $n$). $n^3 - n = 6$ at $n = 2$. $n^4 - 1 = -1$ at $n = 0$. $2^2 = 4$ leaves remainder 4 on division by 5. $n^2 + n + 1 = 21$ at $n = 4$.
:::

::: q numeric d2 id=pbc-20 sec=10 answer=1 tol=0
An integer $n$ is **not** divisible by 5. What remainder does $n^4$ leave on division by 5?
--- explanation
Squares of non-multiples of 5 leave remainder 1 or 4 (from $(\pm 1)^2$ and $(\pm 2)^2$). Squaring again: $1^2 = 1$ and $4^2 = 16 = 15 + 1$. So $n^4$ always leaves remainder 1. (This is Fermat's little theorem for the prime 5.)
:::

::: q numeric d2 id=pbc-21 sec=10 answer=30 tol=0 kind=detail
What is the largest integer that divides $n^5 - n$ for **every** integer $n$?
--- explanation
The worked example showed $30 \mid n^5 - n$ for all $n$ (2 and 3 from three consecutive factors, 5 from the remainder cases). At $n = 2$, $n^5 - n = 30$, so no larger number can always divide it.
:::

::: q mcq d2 id=pbc-22 sec=5 kind=detail
In the worked example on $a^2 + b^2$, which fact about squares did the proof rely on?
- [ ] Every square leaves remainder 0 or 1 on division by 4, with 0 exactly for even numbers.
- [x] Every square leaves remainder 0 or 1 on division by 3, with 0 exactly for multiples of 3.
- [ ] Every square leaves remainder 0, 1 or 4 on division by 8.
- [ ] Every square leaves remainder 0, 1 or 4 on division by 5.
- [ ] Every square is congruent to its own square root modulo 3.
--- explanation
The claim was about divisibility by 3, so the lemma was about squares modulo 3. The remainders of $a^2 + b^2$ are then $0 + 0$, $0 + 1$ or $1 + 1$, and only the first is 0. The analogous claim with 4 fails, as $2^2 + 2^2 = 8$ shows.
:::

::: q mcq d3 id=pbc-23 sec=8
Every perfect square leaves remainder 0, 1 or 4 on division by 8. Which remainder on division by 8 can a **sum of three** perfect squares never leave?
- [ ] 3
- [ ] 4
- [ ] 5
- [ ] 6
- [x] 7
--- explanation
Adding three values from $\{0, 1, 4\}$ gives totals 0, 1, 2, 3, 4, 5, 6, 8, 9, 12, which leave remainders 0 to 6 on division by 8. Only 7 is impossible: for example $3 = 1 + 1 + 1$, $5 = 4 + 1 + 0$, $6 = 4 + 1 + 1$, $4 = 4 + 0 + 0$. So numbers like 7, 15 and 2023 are not sums of three squares.
:::

::: q written d2 id=pbc-24 sec=5 marks=3
Prove that $n^2 - 2$ is not divisible by 5 for any integer $n$.
--- markscheme
- M1 Splits $n$ into exhaustive cases by remainder on division by 5 (for example $5k$, $5k \pm 1$, $5k \pm 2$).
- A1 Shows $n^2$ leaves remainder 0, 1 or 4 respectively.
- A1 Deduces $n^2 - 2$ leaves remainder 3, 4 or 2, never 0, and concludes.
--- model
Every integer has the form $5k$, $5k \pm 1$ or $5k \pm 2$. Then $n^2$ is $25k^2$, $25k^2 \pm 10k + 1$ or $25k^2 \pm 20k + 4$, which leave remainders 0, 1 and 4 on division by 5. So $n^2 - 2$ leaves remainder $0 - 2 \equiv 3$, $1 - 2 \equiv 4$ or $4 - 2 = 2$. None of these is 0, so 5 never divides $n^2 - 2$.
--- explanation
Remainder arithmetic: subtracting 2 from remainder 0 gives $-2$, which is remainder 3 after adding 5. The pairing $5k \pm 1$, $5k \pm 2$ halves the work because the sign disappears on squaring.
:::
