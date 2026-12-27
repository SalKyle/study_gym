---
id: afm.proof.proof-by-induction
title: Proof by induction
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain why proof by induction proves a statement for every positive integer, and why both the base case and the inductive step are essential.
- Write induction proofs in the standard four-part structure, ending with the conclusion sentence that mark schemes require.
- Prove formulas for sums of series, divisibility results, and formulas for powers of matrices by induction.
- Handle the algebra of the inductive step efficiently: aim at the target expression, factorise rather than expand, and use the "subtract a multiple" technique for divisibility.
- Extend induction to recurrence relations and inequalities, including statements that start from a base case other than $n = 1$.
- Recognise flawed "induction proofs" and say exactly which part fails.

# Prerequisites
- Sigma notation and the standard results $\sum_{r=1}^{n} r = \tfrac12 n(n+1)$ (from A-level Mathematics).
- Algebraic fluency: factorising, expanding, working with indices such as $6^{k+1} = 6 \times 6^k$.
- Matrix multiplication of $2 \times 2$ matrices.
- Proof by deduction and the idea of a "for all" statement, from the A-level lesson *Proof by deduction and exhaustion*.

# Why induction is needed
Many statements in mathematics are about **every** positive integer: a formula for $1 + 2 + \cdots + n$, a claim that $6^n - 1$ is always a multiple of 5, a pattern in the powers of a matrix. There are infinitely many cases, so checking them one by one can never finish, and proof by exhaustion needs a finite number of cases. Sometimes a clever deduction handles all of them at once. Often there is no such shortcut, but there **is** a link between each case and the next. Proof by induction turns that link into a proof.

The standard picture is a line of dominoes, one for each positive integer. Two facts make them all fall:

1. **The first domino falls.** (The statement is true for $n = 1$.)
2. **Whenever a domino falls, it knocks over the next one.** (If the statement is true for some $n = k$, then it is true for $n = k + 1$.)

From these two facts alone, domino 1 falls, so domino 2 falls, so domino 3 falls, and so on forever. No domino is left standing, because to reach any domino $N$ you only need $N - 1$ applications of fact 2 after fact 1.

Both facts are essential. A line of dominoes where each knocks over the next, but nobody pushes the first, stays standing. A first domino that falls but does not touch the second knocks nothing else over. This is the source of most errors with induction: a proof that does only one half proves nothing.

Induction is a **Further Mathematics** topic at A level. All the Further Mathematics specifications require you to construct proofs by induction, and the core contexts are sums of series, divisibility and powers of matrices. It is also the most important proof technique in discrete mathematics and computer science, where it is used to prove that loops and recursive functions are correct.

Pause and predict: the sum of the first $n$ odd numbers is $1, 4, 9, 16, \ldots$ for $n = 1, 2, 3, 4$. What do you think the general formula is, and what would you need to show to prove it for every $n$?

# The structure of an induction proof
Every proof by induction has the same four parts. Learn them in this order and write them in this order.

**1. Base case.** Show the statement is true for the first value, usually $n = 1$. Calculate both sides separately and show they are equal (or that the property holds).

**2. Inductive hypothesis (the assumption).** Assume the statement is true for $n = k$, for some positive integer $k$. Write out exactly what this means for $n = k$.

**3. Inductive step.** Using the assumption, show the statement is true for $n = k + 1$. Before you start, write down what you are trying to reach: the statement with $k + 1$ in place of $n$. This is your **target**.

**4. Conclusion.** State the logic: since the statement is true for $n = 1$, and if it is true for $n = k$ then it is true for $n = k + 1$, by mathematical induction it is true for all positive integers $n$.

The conclusion is not decoration. Mark schemes award a final mark for a conclusion that contains all the key ideas: true for $n = 1$; if true for $n = k$ then true for $n = k + 1$; therefore true for all $n \in \mathbb{Z}^+$ (or $n \ge 1$). Writing only "true by induction" usually loses it. A reliable version to learn word for word:

> "If the statement is true for $n = k$, then it is true for $n = k + 1$. Since it is true for $n = 1$, by mathematical induction it is true for all positive integers $n$."

A note on the assumption. Students sometimes feel uneasy assuming the statement for $n = k$, because it looks like assuming what you want to prove. It is not. You are not assuming the statement is true for **all** $n$; you are proving a conditional statement, *if it holds for $k$ then it holds for $k + 1$*, and the way to prove any "if … then" is to assume the "if" and deduce the "then". The base case supplies the first "if", and the chain does the rest.

Here is the whole structure on the opening prediction. *Prove that $1 + 3 + 5 + \cdots + (2n - 1) = n^2$ for all positive integers $n$.*

**Base case, $n = 1$.** LHS $= 1$. RHS $= 1^2 = 1$. True.

**Assume** true for $n = k$: $1 + 3 + \cdots + (2k - 1) = k^2$.

**Target** for $n = k + 1$: $1 + 3 + \cdots + (2k - 1) + (2k + 1) = (k + 1)^2$.

**Inductive step.** The sum to $k + 1$ terms is the sum to $k$ terms plus the next term, $2(k+1) - 1 = 2k + 1$:
$$1 + 3 + \cdots + (2k - 1) + (2k + 1) = k^2 + (2k + 1) = (k + 1)^2.$$
This is the target, so the statement is true for $n = k + 1$.

**Conclusion.** If the statement is true for $n = k$, then it is true for $n = k + 1$. Since it is true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$

# Sums of series
Sums are the most common induction context because they have a built-in link between consecutive cases:
$$\sum_{r=1}^{k+1} f(r) = \sum_{r=1}^{k} f(r) + f(k + 1).$$
The sum to $k + 1$ terms is the sum to $k$ terms (which the hypothesis tells you) plus one more term. That single identity drives every series proof.

::: viz steps | Proof by induction that $\sum_{r=1}^{n} r^2 = \tfrac16 n(n+1)(2n+1)$. Step through each part.
**Base case, $n = 1$.** LHS $= 1^2 = 1$. RHS $= \tfrac16 \times 1 \times 2 \times 3 = 1$. True for $n = 1$.
--- step
**Assumption.** Assume true for $n = k$:
$$\sum_{r=1}^{k} r^2 = \tfrac16 k(k+1)(2k+1).$$
**Target** for $n = k + 1$: $\sum_{r=1}^{k+1} r^2 = \tfrac16 (k+1)(k+2)(2k+3)$.
--- step
**Split off the last term.**
$$\sum_{r=1}^{k+1} r^2 = \sum_{r=1}^{k} r^2 + (k+1)^2 = \tfrac16 k(k+1)(2k+1) + (k+1)^2.$$
--- step
**Factorise, do not expand.** Take out $\tfrac16 (k+1)$, which appears in the target:
$$= \tfrac16 (k+1)\big[k(2k+1) + 6(k+1)\big] = \tfrac16 (k+1)(2k^2 + 7k + 6).$$
--- step
**Factorise the quadratic towards the target.** We want $(k+2)(2k+3) = 2k^2 + 7k + 6$. It matches:
$$= \tfrac16 (k+1)(k+2)(2k+3).$$
This is the target, so the statement is true for $n = k + 1$.
--- step
**Conclusion.** If the statement is true for $n = k$, then it is true for $n = k + 1$. Since it is true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$
:::

**Why "factorise, do not expand" matters.** If you expand everything into a cubic, you then have to recognise $\tfrac16(2k^3 + 9k^2 + 13k + 6)$ as $\tfrac16(k+1)(k+2)(2k+3)$, which means factorising a cubic. If instead you take out the common factor $(k+1)$ at once, you only ever need to factorise a quadratic, and you can check it against the target. Always look at the target and take out any factor it contains.

**Writing the target first.** Replace every $n$ in the formula by $k + 1$ and simplify only the obvious bits: $\tfrac16 n(n+1)(2n+1)$ becomes $\tfrac16(k+1)(k+2)(2k+3)$. Having this written down tells you which factors to aim for and when to stop.

**Sums with more complicated terms.** The method is identical for $\sum r(r+1)$, $\sum r \cdot 2^r$, $\sum \frac{1}{r(r+1)}$ and so on. Be careful with the general term: if the term is $f(r) = r(r + 2)$, the $(k + 1)$th term is $f(k + 1) = (k + 1)(k + 3)$, not $(k+1)(k+2)$. Write $f(k+1)$ by substituting into the general term, not by guessing from the pattern.

**Discovering a formula before proving it.** Induction proves a formula; it does not find one. In exams the formula is given, but at university and in STEP you often have to conjecture it first. A reliable way to do this for sums is to compute the first few values and look for structure.

Suppose you want $S(n) = \sum_{r=1}^{n} r(r+1)$. Compute: $S(1) = 2$, $S(2) = 8$, $S(3) = 20$, $S(4) = 40$, $S(5) = 70$. Take differences: $6, 12, 20, 30$; again: $6, 8, 10$; again: $2, 2$. The third differences are constant, so $S(n)$ is a cubic in $n$ (just as constant second differences mean a quadratic). A cubic has four unknown coefficients, so four values determine it. Alternatively, notice that $S(n)$ is $2, 8, 20, 40, 70$, and dividing by $n$ gives $2, 4, 6	frac23, 10, 14$; trying $S(n)/[n(n+1)]$ gives $1, \tfrac43, \tfrac53, 2, \tfrac73$, which is $\tfrac{n+2}{3}$. So the conjecture is $S(n) = \tfrac13 n(n+1)(n+2)$, which worked example 1 proves.

There is also a deduction route: $\sum r(r+1) = \sum r^2 + \sum r$, and with the standard formulas this gives $\tfrac16 n(n+1)(2n+1) + \tfrac12 n(n+1) = \tfrac16 n(n+1)(2n + 4) = \tfrac13 n(n+1)(n+2)$. In an exam, if a question says "prove by induction", the deduction route does not earn the marks, even though it is a valid proof. Read the instruction.

The habit to build is to **check any formula on two or three small values before trying to prove it**. If it fails at $n = 2$, no amount of algebra in the inductive step will rescue it, and you will have saved yourself ten minutes.

# Divisibility
Divisibility statements such as "$6^n - 1$ is divisible by 5 for all positive integers $n$" have no built-in "plus one more term". The link has to be made algebraically. There are two standard techniques; both work, and examiners accept either.

**Technique 1: write the assumption as an equation and substitute.** Assume $6^k - 1 = 5m$ for some integer $m$, so $6^k = 5m + 1$. Then
$$6^{k+1} - 1 = 6 \times 6^k - 1 = 6(5m + 1) - 1 = 30m + 5 = 5(6m + 1),$$
which is divisible by 5.

**Technique 2: consider $f(k+1) - f(k)$, or $f(k+1) - a f(k)$.** Let $f(n) = 6^n - 1$. Then
$$f(k+1) - f(k) = 6^{k+1} - 6^k = 6^k(6 - 1) = 5 \times 6^k.$$
So $f(k+1) = f(k) + 5 \times 6^k$. By assumption $f(k)$ is divisible by 5, and $5 \times 6^k$ clearly is, so $f(k+1)$ is a sum of two multiples of 5 and is divisible by 5.

For harder expressions, subtracting a well-chosen multiple of $f(k)$ makes the second term obviously divisible. For $f(n) = 3^{2n} + 11$ and divisibility by 4: $f(k+1) = 9 \times 3^{2k} + 11$, so
$$f(k+1) - 9 f(k) = 9 \times 3^{2k} + 11 - 9 \times 3^{2k} - 99 = -88 = 4 \times (-22).$$
Thus $f(k+1) = 9f(k) - 88$, a combination of multiples of 4. The multiple to subtract is the number that kills the exponential term: here $9$, because $3^{2(k+1)} = 9 \times 3^{2k}$.

::: viz numberline from=1 to=12 int=yes x=3 | For $n$ from 1 to 12: A is "$n \ge 1$", B is "$6^n - 1$ is divisible by 5". Step through: B holds every time. Induction is what turns these twelve checks into a proof for every $n$.
A: n >= 1
B: (6^n - 1) % 5 = 0
:::

**Base case for divisibility.** Compute $f(1)$ and show it is divisible: $6^1 - 1 = 5$. Write "which is divisible by 5", not just the number.

**Expressions with two exponentials.** For something like $f(n) = 7^n - 3^n$ (divisible by 4), the trick of subtracting $7f(k)$ leaves $7 \times 3^k - 3 \times 3^k = 4 \times 3^k$:
$$f(k+1) - 7f(k) = 7^{k+1} - 3^{k+1} - 7^{k+1} + 7 \times 3^k = 4 \times 3^k.$$
So $f(k+1) = 7f(k) + 4 \times 3^k$, which is divisible by 4. (Subtracting $3f(k)$ instead gives $4 \times 7^k$, which works equally well.)

# Powers of matrices
Matrix powers have a natural link too: $\mathbf{M}^{k+1} = \mathbf{M}^k \mathbf{M}$ (or $\mathbf{M}\mathbf{M}^k$; for powers of one matrix both orders give the same result). So the inductive step is: assume a formula for $\mathbf{M}^k$, multiply by $\mathbf{M}$, and show the result is the formula with $k + 1$.

*Prove that for all positive integers $n$,*
$$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}.$$

**Base case.** For $n = 1$ both sides are $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. True.

**Assume** true for $n = k$: $\mathbf{M}^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$.

**Inductive step.**
$$\mathbf{M}^{k+1} = \mathbf{M}^k \mathbf{M} = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 + k \\ 0 & 1 \end{pmatrix},$$
which is the formula with $n = k + 1$.

**Conclusion** as usual. $\blacksquare$

Geometrically, $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is a **shear** parallel to the $x$-axis: it moves each point sideways by its $y$-coordinate. Applying it $n$ times moves each point sideways by $n$ times its $y$-coordinate, which is exactly the shear $\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$. The induction proof makes this intuition rigorous.

::: viz matrix a=1 b=1 c=0 d=1 | The shear $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Set $b = 2$ and then $b = 3$ to see $\mathbf{M}^2$ and $\mathbf{M}^3$: each power shears further, but the determinant stays 1 (area is preserved) and the eigenvector stays along the $x$-axis.
:::

A slightly harder example, where an entry grows geometrically: *prove that*
$$\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}.$$
The inductive step multiplies:
$$\begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\ 0 & 1 \end{pmatrix}.$$
The key simplification is $2^k + 2^k = 2 \times 2^k = 2^{k+1}$. Index laws like this appear in almost every matrix induction.

# Recurrence relations and sequences
A sequence defined by a recurrence, such as $u_1 = 1$, $u_{n+1} = 2u_n + 1$, is made for induction: the recurrence **is** the link from $k$ to $k + 1$.

*Prove that $u_n = 2^n - 1$ for all positive integers $n$.*

**Base case.** $u_1 = 1$ and $2^1 - 1 = 1$. True.

**Assume** $u_k = 2^k - 1$.

**Inductive step.** $u_{k+1} = 2u_k + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1$. True for $n = k + 1$.

**Conclusion** as usual. $\blacksquare$

This recurrence is the number of moves needed to solve the Tower of Hanoi with $n$ discs: to move $n + 1$ discs you move the top $n$ aside ($u_n$ moves), move the largest disc (1 move), and move the $n$ discs back on top ($u_n$ moves), so $u_{n+1} = 2u_n + 1$.

**Recurrences that look back two steps.** The Fibonacci sequence $F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$ needs two previous terms. Induction then needs **two** base cases and an assumption about two consecutive terms (this is sometimes called strong induction). For example, to prove that $F_n < 2^n$: check $n = 1$ and $n = 2$; assume $F_k < 2^k$ and $F_{k+1} < 2^{k+1}$; then $F_{k+2} = F_{k+1} + F_k < 2^{k+1} + 2^k < 2^{k+1} + 2^{k+1} = 2^{k+2}$. The domino picture becomes "each domino is knocked over by the two before it", so the first two must both fall.

**Induction and programs.** The same reasoning proves that code is correct, which is why induction sits at the heart of computer science courses. Consider this loop, which is meant to compute $1 + 2 + \cdots + n$:

```python
total = 0
for i in range(1, n + 1):
    total += i
```

A **loop invariant** is a statement that is true before the loop starts and stays true after every iteration. Here the invariant is: after the iteration with value $i$, `total` equals $\tfrac12 i(i+1)$. Before the loop (think of it as "after iteration 0") `total` is $0 = \tfrac12 \times 0 \times 1$: this is the base case. If after iteration $i$ we have `total` $= \tfrac12 i(i+1)$, then iteration $i + 1$ adds $i + 1$, giving $\tfrac12 i(i+1) + (i + 1) = \tfrac12 (i+1)(i+2)$: this is the inductive step. When the loop ends after iteration $n$, the invariant says `total` $= \tfrac12 n(n+1)$, which is what we wanted.

Recursive functions are proved correct the same way. A function `hanoi(n)` that moves $n$ discs by calling `hanoi(n - 1)` twice is correct for all $n$ if it is correct for $n = 1$ (or $n = 0$) and correct for $n$ whenever it is correct for $n - 1$. The recurrence for the number of moves comes straight from the code, and induction gives the closed form $2^n - 1$.

This is not only a theoretical point. When a loop gives the wrong answer, asking "what should be true after each iteration, and does each iteration keep it true?" is one of the fastest ways to find the bug: the first iteration that breaks the invariant is where the fault lies.

# Inequalities and other starting points
Induction can prove inequalities, and the base case need not be $n = 1$. The statement "for all integers $n \ge 5$, $2^n > n^2$" is false for $n = 2, 3, 4$ ($4 = 4$, $8 < 9$, $16 = 16$) and true from $n = 5$ on. The dominoes start at 5.

::: viz plot x=0:7 y=0:70 | $y = 2^x$ and $y = x^2$. The curves meet at $x = 2$ and $x = 4$; from $x = 5$ onwards the exponential stays above. An induction proof needs the base case $n = 5$ because the step "true for $k$ implies true for $k + 1$" only works for $k \ge 3$, and the statement itself first holds at 5.
y = 2^x
y2 = x^2
:::

*Prove that $2^n > n^2$ for all integers $n \ge 5$.*

**Base case, $n = 5$.** $2^5 = 32 > 25 = 5^2$. True.

**Assume** $2^k > k^2$ for some integer $k \ge 5$.

**Inductive step.** We need $2^{k+1} > (k+1)^2$. Now $2^{k+1} = 2 \times 2^k > 2k^2$ by the assumption. It is enough to show $2k^2 \ge (k+1)^2$, that is, $k^2 - 2k - 1 \ge 0$, that is, $(k - 1)^2 \ge 2$. For $k \ge 5$, $(k-1)^2 \ge 16 \ge 2$. So $2^{k+1} > 2k^2 \ge (k + 1)^2$. True for $n = k + 1$.

**Conclusion.** If true for $n = k$ (with $k \ge 5$), then true for $n = k + 1$. Since true for $n = 5$, by mathematical induction it is true for all integers $n \ge 5$. $\blacksquare$

Two features are typical of inequality induction.

- **You need a bridge.** The assumption gives $2^{k+1} > 2k^2$, but the target is about $(k + 1)^2$. The proof must show the bridge $2k^2 \ge (k+1)^2$, using the condition $k \ge 5$. Inequality proofs nearly always chain like this: what you have $>$ something $\ge$ what you need.
- **The conclusion names the starting value.** "For all integers $n \ge 5$", not "for all positive integers".

# What goes wrong: flawed induction
Understanding why bad proofs fail is the best way to write good ones. TMUA, STEP and university courses all ask about flawed arguments.

**Missing base case.** Consider the claim "$n^2 + n$ is odd for all positive integers $n$". Inductive step: assume $k^2 + k$ is odd. Then $(k + 1)^2 + (k + 1) = k^2 + k + 2k + 2 = (k^2 + k) + 2(k + 1)$, an odd number plus an even number, which is odd. The step is perfectly valid. But the base case fails: $1^2 + 1 = 2$, which is even. In fact $n^2 + n = n(n+1)$ is **always** even. The inductive step proved "if true for $k$ then true for $k+1$", which is true, but vacuously: it is never true for any $k$, so the chain never starts. A step without a base case proves nothing.

**Base case without a valid step.** Checking $n = 1, 2, 3, 4, 5$ and declaring the pattern proved is not induction; it is examples. $n^2 + n + 41$ is prime for $n = 1$ to $39$ and fails at $40$.

**A step that silently fails for one value.** The famous "all horses are the same colour" argument: in any set of $k + 1$ horses, remove one horse to leave $k$ horses, all the same colour by assumption; remove a different horse and the remaining $k$ are also the same colour; the two groups overlap, so all $k + 1$ are the same colour. The step needs the two groups of $k$ to **overlap**, which requires $k + 1 \ge 3$. From 1 horse to 2 horses, removing either horse leaves groups with no horse in common, so the step fails at exactly $k = 1$. Because the base case is $n = 1$, the chain breaks at its very first link. The lesson: the inductive step must work for **every** $k$ from the base case onwards.

**Using the target instead of proving it.** Some students write the $k + 1$ statement and manipulate it until they reach something true. As with inequalities in the A-level lesson, this argues from the conclusion. Start from the left-hand side for $k + 1$ (or from $f(k+1)$, or $\mathbf{M}^{k+1}$) and work towards the target.

**Assuming more than you are entitled to.** In ordinary induction you may assume the statement for $n = k$ only. Some proofs quietly use it for $n = k + 1$ as well, for example by "simplifying" the $k + 1$ case with the formula they are meant to be proving. Others use it for $n = k - 1$ without having a base case that makes $k - 1$ meaningful. If your step needs the statement at more than one earlier value, that is strong induction, and you must check enough base cases to cover every value the step reaches back to. A useful self-check after writing the step is to underline every place you used the assumption, and confirm each one refers to $n = k$ (or to earlier values you have covered).

**Why induction is valid at all.** Suppose the base case and the step have both been proved, but the statement fails for some positive integer. Then there is a **smallest** positive integer $m$ for which it fails (every non-empty set of positive integers has a least element: this is the well-ordering principle). $m \ne 1$ because the base case holds. So $m - 1$ is a positive integer for which the statement holds, and the step then gives it for $m$, a contradiction. So the statement holds for every positive integer. Induction is a consequence of the fact that the positive integers have no "infinite descent".

# How induction is examined
Induction questions appear on Further Mathematics core pure papers, usually worth 5 to 7 marks, and the marks follow the structure closely.

**A typical mark scheme pattern** awards:

- B1 for the base case, with both sides evaluated (or the divisibility shown) and a statement that it is true;
- M1 for the assumption written correctly for $n = k$;
- M1 for setting up the $k + 1$ case correctly (splitting off the next term, writing $f(k+1)$, or multiplying $\mathbf{M}^k\mathbf{M}$);
- M1 A1 for the algebra reaching the required form, with the target visible;
- A1 (sometimes labelled as a communication or conclusion mark) for the full conclusion statement.

**Type 1: prove a given formula for a sum.** Split off the last term, factorise towards the target, conclude.

**Type 2: prove divisibility.** Use $f(k+1) - a f(k)$ or substitution; show every term is a multiple; conclude.

**Type 3: prove a matrix power formula.** Multiply $\mathbf{M}^k$ by $\mathbf{M}$, simplify with index laws, conclude.

**Type 4: recurrences.** Substitute the assumption into the recurrence.

**Type 5: inequalities.** Find the bridge; take care with the starting value.

**Type 6: critique.** Identify a missing base case, a step that fails for some $k$, or an argument from the conclusion.

The commonest lost marks, in order: incomplete conclusions; base cases that state "true" without showing both sides; inductive steps that expand everything and then cannot factorise; and divisibility steps that do not explain why the final expression is a multiple.

# Worked examples
::: example d1 | A sum of products
Prove by induction that for all positive integers $n$,
$$\sum_{r=1}^{n} r(r + 1) = \tfrac13 n(n+1)(n+2).$$
--- solution
**Base case, $n = 1$.** LHS $= 1 \times 2 = 2$. RHS $= \tfrac13 \times 1 \times 2 \times 3 = 2$. True.

**Assume** true for $n = k$: $\sum_{r=1}^{k} r(r+1) = \tfrac13 k(k+1)(k+2)$.

**Target:** $\sum_{r=1}^{k+1} r(r+1) = \tfrac13 (k+1)(k+2)(k+3)$.

**Inductive step.**
$$\sum_{r=1}^{k+1} r(r+1) = \tfrac13 k(k+1)(k+2) + (k+1)(k+2) = \tfrac13 (k+1)(k+2)\big[k + 3\big] = \tfrac13 (k+1)(k+2)(k+3).$$
This is the target, so the result is true for $n = k + 1$.

**Conclusion.** If true for $n = k$, then true for $n = k + 1$. Since true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$

**Note** how factorising out $\tfrac13 (k+1)(k+2)$ left only $k + 3$ inside the bracket. Writing the next term $(k+1)(k+2)$ as $\tfrac13 \times 3(k+1)(k+2)$ makes the common factor visible.
:::

::: example d2 | Divisibility with subtraction of a multiple
Prove by induction that $5^{2n} + 3n - 1$ is divisible by 9 for all positive integers $n$.
--- solution
Let $f(n) = 5^{2n} + 3n - 1$.

**Base case.** $f(1) = 25 + 3 - 1 = 27 = 9 \times 3$, divisible by 9. True.

**Assume** $f(k)$ is divisible by 9.

**Inductive step.** $f(k+1) = 5^{2k+2} + 3(k+1) - 1 = 25 \times 5^{2k} + 3k + 2$. Subtract $25 f(k)$ to remove the exponential:
$$f(k+1) - 25 f(k) = 25 \times 5^{2k} + 3k + 2 - 25 \times 5^{2k} - 75k + 25 = -72k + 27 = 9(3 - 8k).$$
So $f(k+1) = 25 f(k) + 9(3 - 8k)$. Since $f(k)$ is divisible by 9 by assumption and $9(3 - 8k)$ is a multiple of 9, $f(k+1)$ is divisible by 9.

**Conclusion.** If true for $n = k$, then true for $n = k + 1$. Since true for $n = 1$, by mathematical induction $f(n)$ is divisible by 9 for all positive integers $n$. $\blacksquare$

**Check.** $f(2) = 625 + 6 - 1 = 630 = 9 \times 70$.
:::

::: example d2 | A matrix power with geometric growth
Prove by induction that for all positive integers $n$,
$$\begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}^n = \begin{pmatrix} 2^{n+1} - 1 & 2 - 2^{n+1} \\ 2^n - 1 & 2 - 2^n \end{pmatrix}.$$
--- solution
**Base case.** For $n = 1$ the right-hand side is $\begin{pmatrix} 4 - 1 & 2 - 4 \\ 2 - 1 & 2 - 2 \end{pmatrix} = \begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}$. True.

**Assume** true for $n = k$.

**Inductive step.**
$$\mathbf{M}^{k+1} = \mathbf{M}^k \mathbf{M} = \begin{pmatrix} 2^{k+1} - 1 & 2 - 2^{k+1} \\ 2^k - 1 & 2 - 2^k \end{pmatrix}\begin{pmatrix} 3 & -2 \\ 1 & 0 \end{pmatrix}.$$
Top left: $3(2^{k+1} - 1) + (2 - 2^{k+1}) = 2 \times 2^{k+1} - 1 = 2^{k+2} - 1$.
Top right: $-2(2^{k+1} - 1) + 0 = 2 - 2^{k+2}$.
Bottom left: $3(2^k - 1) + (2 - 2^k) = 2 \times 2^k - 1 = 2^{k+1} - 1$.
Bottom right: $-2(2^k - 1) = 2 - 2^{k+1}$.
So $\mathbf{M}^{k+1} = \begin{pmatrix} 2^{k+2} - 1 & 2 - 2^{k+2} \\ 2^{k+1} - 1 & 2 - 2^{k+1} \end{pmatrix}$, which is the formula with $n = k + 1$.

**Conclusion.** If true for $n = k$, then true for $n = k + 1$. Since true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$

**Insight.** The eigenvalues of $\mathbf{M}$ are 1 and 2 (the characteristic equation is $\lambda^2 - 3\lambda + 2 = 0$), which is why every entry is a combination of $1^n$ and $2^n$. Induction proves a formula you found another way; diagonalisation (a later topic) is how you would find it.
:::

::: example d3 | An inequality from a base case of 4
Prove by induction that $n! > 2^n$ for all integers $n \ge 4$.
--- solution
**Base case, $n = 4$.** $4! = 24 > 16 = 2^4$. True. (It fails for $n = 1, 2, 3$: $1 < 2$, $2 < 4$, $6 < 8$.)

**Assume** $k! > 2^k$ for some integer $k \ge 4$.

**Inductive step.** $(k + 1)! = (k + 1) \times k! > (k + 1) \times 2^k$ by the assumption. Since $k \ge 4$, $k + 1 \ge 5 > 2$, so $(k + 1) \times 2^k > 2 \times 2^k = 2^{k+1}$. Hence $(k+1)! > 2^{k+1}$. True for $n = k + 1$.

**Conclusion.** If true for $n = k$ with $k \ge 4$, then true for $n = k + 1$. Since true for $n = 4$, by mathematical induction $n! > 2^n$ for all integers $n \ge 4$. $\blacksquare$

**The bridge** here was $(k + 1) > 2$, which holds for every $k \ge 2$; the base case of 4 is needed because the statement itself is first true at 4.
:::

::: example d3 | Spot the flaw
A student "proves" that $3^n > 4n$ for all positive integers $n$ as follows.

"Assume $3^k > 4k$. Then $3^{k+1} = 3 \times 3^k > 12k = 4k + 8k > 4k + 4 = 4(k + 1)$, since $8k > 4$ for $k \ge 1$. So if it is true for $k$, it is true for $k + 1$, and therefore by induction it is true for all positive integers."

(a) Identify the flaw. (b) For which positive integers is the statement actually true? (c) Write the correct conclusion.
--- solution
(a) There is no base case. Checking: $n = 1$: $3 > 4$ is false. $n = 2$: $9 > 8$ is true. So the chain cannot start at 1.

(b) The inductive step is valid for every $k \ge 1$, so once the statement holds for some $n$ it holds for all larger $n$. It holds at $n = 2$, so it holds for **all integers $n \ge 2$**, and fails only at $n = 1$.

(c) "If true for $n = k$ (with $k \ge 2$), then true for $n = k + 1$. Since true for $n = 2$, by mathematical induction $3^n > 4n$ for all integers $n \ge 2$."
:::

::: stretch | Induction on a geometric construction
A plane is divided into regions by $n$ straight lines, no two parallel and no three passing through a common point. Let $R(n)$ be the number of regions.

(a) Show that $R(n + 1) = R(n) + n + 1$.
(b) Prove by induction that $R(n) = \tfrac12 (n^2 + n + 2)$ for all integers $n \ge 0$.
--- solution
(a) Add the $(n+1)$th line. It is not parallel to any of the $n$ existing lines, so it crosses each of them, and since no three lines meet at a point, it crosses them at $n$ distinct points. These $n$ points divide the new line into $n + 1$ pieces (two rays and $n - 1$ segments). Each piece cuts one existing region into two, so the number of regions increases by $n + 1$: $R(n+1) = R(n) + n + 1$.

(b) **Base case, $n = 0$.** With no lines there is one region. Formula: $\tfrac12(0 + 0 + 2) = 1$. True.

**Assume** $R(k) = \tfrac12(k^2 + k + 2)$.

**Inductive step.** By (a),
$$R(k+1) = \tfrac12(k^2 + k + 2) + k + 1 = \tfrac12(k^2 + 3k + 4).$$
The target is $\tfrac12\big((k+1)^2 + (k+1) + 2\big) = \tfrac12(k^2 + 2k + 1 + k + 1 + 2) = \tfrac12(k^2 + 3k + 4)$. They agree.

**Conclusion.** If true for $n = k$, then true for $n = k + 1$. Since true for $n = 0$, by mathematical induction $R(n) = \tfrac12(n^2 + n + 2)$ for all integers $n \ge 0$. $\blacksquare$

**Check.** One line: 2 regions; two lines: 4; three lines: 7. The formula gives $2, 4, 7$. This is the "lazy caterer's sequence". The argument in (a) is the real mathematics: it supplies the link between cases, and induction turns the link into a proof.
:::

# Common mistakes
- Omitting the base case, or writing "true for $n = 1$" without evaluating both sides.
- Writing an incomplete conclusion. It must contain: true for the base case; if true for $k$ then true for $k + 1$; hence true for all $n$ from the base case.
- Assuming the statement for all $n$ instead of for $n = k$.
- Getting the $(k+1)$th term wrong in a sum by not substituting into the general term.
- Expanding everything in the inductive step and then failing to factorise a cubic, instead of taking out factors that appear in the target.
- In divisibility, ending with an expression without explaining why each term is a multiple.
- Writing $\mathbf{M}^{k+1} = \mathbf{M}^k + \mathbf{M}$ or mishandling index laws ($2^k + 2^k = 2^{k+1}$, not $4^k$ or $2^{2k}$).
- Starting from the $k + 1$ statement and manipulating it to something true.
- Using $n = 1$ as the base case when the statement only holds from a later value, or forgetting to name the starting value in the conclusion.

# Exam technique
- Write the four labels (Base case, Assume, Inductive step, Conclusion) in your answer. They organise your work and make marks easy to award.
- Before the inductive step, write "Target:" and the statement with $n = k + 1$. Stop when you reach it.
- In series questions, split off the $(k+1)$th term on the first line and immediately take out common factors from the target.
- In divisibility questions, subtract the multiple of $f(k)$ that cancels the exponential, then show what is left is a multiple.
- In matrix questions, multiply $\mathbf{M}^k \mathbf{M}$ entry by entry, showing each entry's simplification.
- Learn the conclusion sentence word for word and write it every time.
- If a statement is true only from some value onwards, test small values first to find the base case.

# Board notes
- AQA 7367 Further Mathematics: proof by induction in the compulsory core content, with contexts including sums of series, divisibility and powers of matrices.
- Pearson Edexcel 9FM0 Further Mathematics: Core Pure Mathematics, proof by mathematical induction for summation of series, divisibility and powers of matrices.
- OCR A H245 Further Mathematics: proof by induction in the pure core, in the same core contexts.
- Recurrence relations and inequalities by induction appear in some boards' optional or extension content and are common at STEP and university; they use exactly the same structure.
- TMUA Paper 2 does not require you to write induction proofs, but questions about the validity of arguments sometimes use induction-shaped reasoning.
- Cambridge Part IA (Discrete Mathematics) treats induction, strong induction and well-ordering in depth; the same ideas underpin proofs that recursive programs are correct.

# Connections
- Proof by deduction and exhaustion (A-level): induction is the method for infinitely many cases when there is a link from each case to the next.
- Sums of series (Further Mathematics): induction proves the standard formulae, which are then used in method-of-differences and summation questions.
- Matrices: powers of matrices; diagonalisation explains the formulas that induction proves.
- Recurrence relations and sequences: the recurrence supplies the inductive step.
- Proof methods and well-ordering (University CS): induction is equivalent to the well-ordering principle.
- Programming: loop invariants are induction (true before the loop; preserved by each iteration; so true at the end), and recursive functions are proved correct by induction on input size.

# Summary
- Induction proves a statement for all integers from a starting value, using a base case and an inductive step: if true for $k$, then true for $k + 1$.
- Both parts are essential. A step without a base case proves nothing; a base case without a step proves only that case.
- Structure: base case (evaluate both sides), assumption for $n = k$, inductive step to the written target, full conclusion sentence.
- Series: split off the $(k+1)$th term and factorise towards the target.
- Divisibility: use $f(k+1) - a f(k)$ to cancel the exponential, or substitute the assumption as an equation.
- Matrices: $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M}$, with careful index laws.
- Inequalities: find a bridge, and choose the base case where the statement first holds.
- Induction is valid because every non-empty set of positive integers has a least element.

# Sources
- AQA, A-level Further Mathematics specification 7367, compulsory content: proof by induction.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0, Core Pure Mathematics: proof by mathematical induction.
- OCR, A-level Further Mathematics A specification H245, pure core: proof by induction.
- AMSP and MEI Further Mathematics video series, proof by induction sections (sums, divisibility, matrices).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 5 (induction, strong induction, and the well-ordering principle).
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 10 (mathematical induction, including strong induction and the "all horses" fallacy).

# Retrieval
Q: What are the four parts of an induction proof?
A: Base case, assumption (true for n = k), inductive step (show true for n = k + 1), conclusion.
Q: Write the standard conclusion sentence.
A: If true for n = k then true for n = k + 1; since true for n = 1, by mathematical induction it is true for all positive integers n.
Q: Why is the base case essential?
A: Without it the chain never starts; the step only says "if true for k then true for k + 1".
Q: In a series proof, what is the first line of the inductive step?
A: Sum to k + 1 terms = sum to k terms + the (k + 1)th term.
Q: What technique handles divisibility steps?
A: Consider f(k + 1) − a·f(k), choosing a to cancel the exponential, and show the remainder is a multiple.
Q: How do you set up the step for a matrix power?
A: M^(k+1) = M^k M, then substitute the assumed formula for M^k and multiply.
Q: What is 2^k + 2^k?
A: 2^(k+1).
Q: What is ∑ r² from 1 to n?
A: n(n + 1)(2n + 1)/6.
Q: Why does the "all horses are the same colour" proof fail?
A: Its inductive step needs the two groups of k horses to overlap, which fails when going from 1 horse to 2.
Q: What principle shows induction is valid?
A: Well-ordering: every non-empty set of positive integers has a least element.
Q: From which n is 2^n > n² true for all larger n?
A: n = 5 (it is false or equal for n = 2, 3, 4).

# Questions
::: q mcq d1 id=ind-01 sec=1
Which pair of facts is needed for a proof by induction that a statement holds for all positive integers?
- [ ] The statement is true for $n = 1$, $2$ and $3$.
- [ ] If the statement is true for $n = k + 1$ then it is true for $n = k$.
- [x] The statement is true for $n = 1$, and if it is true for $n = k$ then it is true for $n = k + 1$.
- [ ] The statement is true for a large value of $n$.
- [ ] If the statement is true for $n = k$ then it is true for $n = k + 1$.
--- explanation
Both the base case and the inductive step are needed. The fifth option is the step alone, which proves nothing without a starting point.
:::

::: q mcq d2 id=ind-02 sec=2
In the assumption step of an induction proof, what should you assume?
- [ ] The statement is true for all positive integers $n$.
- [x] The statement is true for $n = k$, for some positive integer $k$.
- [ ] The statement is true for $n = k + 1$.
- [ ] The statement is false for $n = k$.
- [ ] The statement is true for $n = 1$.
--- explanation
You assume it for one value $k$ and prove it for $k + 1$. Assuming it for all $n$ would assume the result.
:::

::: q mcq d2 id=ind-03 sec=3
When proving $\sum_{r=1}^{n} r^3 = \tfrac14 n^2(n+1)^2$, what is the correct first line of the inductive step?
- [ ] $\sum_{r=1}^{k+1} r^3 = \tfrac14 (k+1)^2(k+2)^2$
- [x] $\sum_{r=1}^{k+1} r^3 = \tfrac14 k^2(k+1)^2 + (k+1)^3$
- [ ] $\sum_{r=1}^{k+1} r^3 = \tfrac14 k^2(k+1)^2 + k^3$
- [ ] $\sum_{r=1}^{k+1} r^3 = \tfrac14 k^2(k+1)^2 \times (k+1)^3$
- [ ] $\sum_{r=1}^{k+1} r^3 = (k+1)^3$
--- explanation
The sum to $k + 1$ terms is the assumed sum to $k$ terms plus the $(k+1)$th term, $(k+1)^3$. The first option is the target, which must be reached, not assumed.
:::

::: q mcq d2 id=ind-04 sec=3
In the step for $\sum_{r=1}^{n} r^2$, after writing $\tfrac16 k(k+1)(2k+1) + (k+1)^2$, what is the most efficient next move?
- [ ] Expand everything into a cubic in $k$.
- [x] Take out the common factor $\tfrac16(k+1)$, which also appears in the target.
- [ ] Substitute $k = 1$.
- [ ] Divide both terms by $(2k+1)$.
- [ ] Multiply by 6 and stop.
--- explanation
Taking out $\tfrac16(k+1)$ leaves the quadratic $2k^2 + 7k + 6 = (k+2)(2k+3)$, which matches the target. Expanding would leave a cubic to factorise.
:::

::: q mcq d2 id=ind-05 sec=4
If $f(n) = 4^n - 1$, which expression for $f(k+1) - 4f(k)$ is correct?
- [ ] $0$
- [x] $3$
- [ ] $-3$
- [ ] $4^k$
- [ ] $3 \times 4^k$
--- explanation
$f(k+1) - 4f(k) = (4^{k+1} - 1) - (4^{k+1} - 4) = 3$. So $f(k+1) = 4f(k) + 3$, and if $3 \mid f(k)$ then $3 \mid f(k+1)$.
:::

::: q mcq d2 id=ind-06 sec=4
To prove that $7^n - 3^n$ is divisible by 4 for all positive integers $n$, which identity is useful in the inductive step?
- [ ] $f(k+1) = f(k) + 4$
- [x] $f(k+1) = 7f(k) + 4 \times 3^k$
- [ ] $f(k+1) = 4 f(k)$
- [ ] $f(k+1) = 7^k - 3^k + 4$
- [ ] $f(k+1) = 10 f(k)$
--- explanation
$f(k+1) - 7f(k) = -3^{k+1} + 7 \times 3^k = 4 \times 3^k$. Both terms of $7f(k) + 4 \times 3^k$ are multiples of 4.
:::

::: q mcq d2 id=ind-07 sec=5
Given $\mathbf{M}^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$ and $\mathbf{M} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, what is $\mathbf{M}^k \mathbf{M}$?
- [ ] $\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$
- [ ] $\begin{pmatrix} 2 & k + 1 \\ 0 & 2 \end{pmatrix}$
- [x] $\begin{pmatrix} 1 & k + 1 \\ 0 & 1 \end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & k \\ 0 & k \end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$
--- explanation
Top right entry: $1 \times 1 + k \times 1 = k + 1$. The others are $1, 0, 1$.
:::

::: q mcq d2 id=ind-08 sec=6
A sequence has $u_1 = 3$ and $u_{n+1} = 3u_n$. Which formula would you prove by induction?
- [ ] $u_n = 3n$
- [x] $u_n = 3^n$
- [ ] $u_n = n^3$
- [ ] $u_n = 3^{n-1}$
- [ ] $u_n = 3n + 1$
--- explanation
$u_1 = 3$, $u_2 = 9$, $u_3 = 27$, so $u_n = 3^n$. The step: $u_{k+1} = 3u_k = 3 \times 3^k = 3^{k+1}$.
:::

::: q mcq d3 id=ind-09 sec=6
Why does an induction proof about the Fibonacci numbers ($F_{n+2} = F_{n+1} + F_n$) usually need two base cases?
- [ ] Because Fibonacci numbers grow quickly.
- [x] Because each term depends on the two before it, so the step assumes the result for two consecutive values.
- [ ] Because the first Fibonacci number is 0.
- [ ] Because the step only works for even $n$.
- [ ] It does not: one base case is always enough.
--- explanation
The step from $k, k+1$ to $k+2$ needs both previous cases, so the chain must start with two consecutive cases proved.
:::

::: q mcq d3 id=ind-10 sec=7
In proving $2^n > n^2$ for $n \ge 5$, the assumption gives $2^{k+1} > 2k^2$. Which "bridge" completes the step?
- [ ] $2k^2 > 2^k$
- [x] $2k^2 \ge (k + 1)^2$ for $k \ge 5$
- [ ] $(k + 1)^2 > 2k^2$
- [ ] $2^{k+1} = (k+1)^2$
- [ ] $k^2 > 2k$
--- explanation
Then $2^{k+1} > 2k^2 \ge (k+1)^2$. The bridge is equivalent to $(k - 1)^2 \ge 2$, true for $k \ge 3$ and so for $k \ge 5$.
:::

::: q mcq d3 id=ind-11 sec=8
A student proves that "$n^2 + n$ is odd for all positive integers $n$" using a correct inductive step but no base case. What is the situation?
- [ ] The proof is valid.
- [x] The step is valid, but the statement is false for $n = 1$ (and in fact for every $n$), so nothing is proved.
- [ ] The step is invalid because odd plus even is even.
- [ ] The statement is true for even $n$ only.
- [ ] The proof is valid if $n = 0$ is used as the base case.
--- explanation
$n^2 + n = n(n+1)$ is always even. The step "if odd for $k$ then odd for $k + 1$" is vacuously true but the chain never starts.
:::

::: q mcq d2 id=ind-12 sec=9
Which conclusion would typically earn the final mark in an A-level Further Mathematics induction question?
- [ ] "Hence proved by induction."
- [ ] "True for $n = 1$ and $n = 2$, so true for all $n$."
- [x] "If true for $n = k$ then true for $n = k + 1$; since true for $n = 1$, by mathematical induction true for all positive integers $n$."
- [ ] "Therefore $f(k+1)$ is divisible by 5."
- [ ] "QED."
--- explanation
The conclusion must mention the base case, the inductive step and the generalisation to all positive integers.
:::

::: q numeric d1 id=ind-13 sec=3 answer=385 tol=0
Use $\sum_{r=1}^{n} r^2 = \tfrac16 n(n+1)(2n+1)$ to evaluate $\sum_{r=1}^{10} r^2$.
--- explanation
$\tfrac16 \times 10 \times 11 \times 21 =$ **385**.
:::

::: q numeric d2 id=ind-14 sec=4 answer=-88 tol=0
For $f(n) = 3^{2n} + 11$, simplify $f(k+1) - 9f(k)$ to a number.
--- explanation
$9 \times 3^{2k} + 11 - 9 \times 3^{2k} - 99 =$ **−88** $= 4 \times (-22)$, which shows divisibility by 4 is inherited.
:::

::: q numeric d2 id=ind-15 sec=7 answer=4 tol=0
What is the smallest positive integer $n$ for which $n! > 2^n$?
--- explanation
$1 < 2$, $2 < 4$, $6 < 8$, $24 > 16$: the answer is **4**, which is the base case for the induction.
:::

::: q written d2 id=ind-16 sec=3 marks=6
Prove by induction that for all positive integers $n$, $\sum_{r=1}^{n} (2r - 1)^2 = \tfrac13 n(2n - 1)(2n + 1)$.
--- markscheme
- B1 Base case: LHS $= 1$, RHS $= \tfrac13 \times 1 \times 1 \times 3 = 1$.
- M1 Assumption for $n = k$ stated.
- M1 Adds the $(k+1)$th term $(2k+1)^2$ to the assumed sum.
- M1 Takes out the factor $\tfrac13(2k+1)$.
- A1 Reaches $\tfrac13(k+1)(2k+1)(2k+3)$, the target.
- A1 Full conclusion.
--- model
Base case: $n = 1$ gives LHS $= 1$ and RHS $= \tfrac13(1)(1)(3) = 1$, true. Assume $\sum_{r=1}^{k}(2r-1)^2 = \tfrac13 k(2k-1)(2k+1)$. Target: $\tfrac13 (k+1)(2k+1)(2k+3)$. Then $\sum_{r=1}^{k+1}(2r-1)^2 = \tfrac13 k(2k-1)(2k+1) + (2k+1)^2 = \tfrac13(2k+1)\big[k(2k-1) + 3(2k+1)\big] = \tfrac13(2k+1)(2k^2 + 5k + 3) = \tfrac13(2k+1)(k+1)(2k+3)$, the target. If true for $n = k$ then true for $n = k + 1$; since true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$
--- explanation
The $(k+1)$th term is found by substituting $r = k + 1$ into $(2r - 1)^2$, giving $(2k+1)^2$.
:::

::: q written d3 id=ind-17 sec=4 marks=6
Prove by induction that $2^{3n+1} + 3 \times 5^{2n+1}$ is divisible by 17 for all positive integers $n$.
--- markscheme
- B1 Base case: $f(1) = 2^4 + 3 \times 5^3 = 16 + 375 = 391 = 17 \times 23$.
- M1 Assumption: $f(k)$ divisible by 17.
- M1 Writes $f(k+1) = 8 \times 2^{3k+1} + 75 \times 5^{2k+1}$.
- M1 Forms $f(k+1) - 8f(k)$ (or $f(k+1) - 25f(k)$).
- A1 Obtains $51 \times 5^{2k+1}$ (or $-17 \times 2^{3k+1}$), a multiple of 17, and concludes $f(k+1)$ is divisible by 17.
- A1 Full conclusion.
--- model
Let $f(n) = 2^{3n+1} + 3 \times 5^{2n+1}$. Base case: $f(1) = 16 + 375 = 391 = 17 \times 23$, divisible by 17. Assume $f(k)$ is divisible by 17. Then $f(k+1) = 2^{3k+4} + 3 \times 5^{2k+3} = 8 \times 2^{3k+1} + 75 \times 5^{2k+1}$. So $f(k+1) - 8f(k) = 75 \times 5^{2k+1} - 24 \times 5^{2k+1} = 51 \times 5^{2k+1} = 17 \times 3 \times 5^{2k+1}$. Hence $f(k+1) = 8f(k) + 17 \times 3 \times 5^{2k+1}$, a sum of multiples of 17. If true for $n = k$ then true for $n = k + 1$; since true for $n = 1$, by mathematical induction $f(n)$ is divisible by 17 for all positive integers $n$. $\blacksquare$
--- explanation
Subtracting $25f(k)$ instead gives $f(k+1) - 25 f(k) = (8 - 25) \times 2^{3k+1} = -17 \times 2^{3k+1}$, which also works.
:::

::: q written d3 id=ind-18 sec=5 marks=5
Prove by induction that for all positive integers $n$, $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1 \end{pmatrix}$.
--- markscheme
- B1 Base case: $n = 1$ gives $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ on both sides.
- M1 Assumption for $n = k$.
- M1 Multiplies $\mathbf{M}^k \mathbf{M}$ (or $\mathbf{M}\mathbf{M}^k$) correctly.
- A1 Simplifies to $\begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\ 0 & 1 \end{pmatrix}$, using $2^k + 2^k = 2^{k+1}$.
- A1 Full conclusion.
--- model
Base case: for $n = 1$ the right-hand side is $\begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$, true. Assume $\mathbf{M}^k = \begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1 \end{pmatrix}$. Then $\mathbf{M}^{k+1} = \mathbf{M}^k\mathbf{M} = \begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\ 0 & 1 \end{pmatrix}$. If true for $n = k$ then true for $n = k + 1$; since true for $n = 1$, by mathematical induction it is true for all positive integers $n$. $\blacksquare$
--- explanation
The top right entry is $2^k \times 1 + (2^k - 1) \times 1$.
:::

::: q mcq d1 id=ind-19 sec=1 kind=detail
Which picture is used in this lesson to explain why induction works?
- [ ] A ladder with missing rungs
- [x] A line of dominoes: the first falls, and each falling domino knocks over the next
- [ ] A spiral staircase
- [ ] A binary tree
- [ ] A chain of paperclips
--- explanation
The first domino is the base case; each domino knocking over the next is the inductive step.
:::

::: q mcq d2 id=ind-20 sec=6 kind=detail
The recurrence $u_{n+1} = 2u_n + 1$ with $u_1 = 1$ counts the moves in which puzzle?
- [ ] Sudoku
- [x] The Tower of Hanoi
- [ ] The knight's tour
- [ ] The eight queens
- [ ] The Königsberg bridges
--- explanation
Move $n$ discs aside, move the largest, move the $n$ discs back: $u_{n+1} = 2u_n + 1$, giving $u_n = 2^n - 1$.
:::

::: q mcq d2 id=ind-21 sec=8 kind=detail
In the "all horses are the same colour" fallacy, for which step does the inductive argument fail?
- [x] From 1 horse to 2 horses
- [ ] From 2 horses to 3 horses
- [ ] From 3 horses to 4 horses
- [ ] Only for very large numbers of horses
- [ ] It fails at every step
--- explanation
With 2 horses, removing either one leaves groups with no horse in common, so the overlap argument breaks. It works for every larger step, which is why the fallacy is convincing.
:::

::: q mcq d2 id=ind-22 sec=8 kind=detail
Which principle is used to show that induction is a valid method of proof?
- [ ] The pigeonhole principle
- [x] The well-ordering principle: every non-empty set of positive integers has a least element
- [ ] The principle of inclusion and exclusion
- [ ] The intermediate value theorem
- [ ] The fundamental theorem of arithmetic
--- explanation
If the statement failed somewhere, there would be a smallest failure $m$; the case $m - 1$ holds, and the step gives $m$, a contradiction.
:::

::: q numeric d2 id=ind-23 sec=7 kind=detail answer=5 tol=0
From which integer $n$ onwards is $2^n > n^2$ true for every larger integer?
--- explanation
$2^4 = 16 = 4^2$, and $2^5 = 32 > 25$; from **5** onwards the inequality holds, which is the base case used.
:::

::: q numeric d3 id=ind-24 sec=6 kind=detail answer=7 tol=0
Using the stretch problem's formula $R(n) = \tfrac12(n^2 + n + 2)$, how many regions do 3 lines in general position create?
--- explanation
$\tfrac12(9 + 3 + 2) =$ **7**.
:::
