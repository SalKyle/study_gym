---
id: cam1.foundations-of-computer-science-.complexity-and-big-o-of-recursive-functions
title: Complexity and big O of recursive functions
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Explain why programmers measure cost by counting steps as a function of input size, rather than by timing programs.
- State the definition of $f(n) = O(g(n))$ precisely, and use it to prove and disprove bounds by giving or refuting witnesses $c$ and $n_0$.
- Simplify $O$-expressions using the standard facts (constant factors, dominant terms, the base of logarithms), and distinguish $O$, $\Omega$ and $\Theta$.
- Recognise the common growth classes, $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, $O(n^2)$, $O(n^3)$, $O(2^n)$, and judge what each means in practice.
- Write a recurrence relation for the time or space used by a recursive OCaml function.
- Solve the standard recurrences by unrolling, by recursion trees and by induction, including $T(n) = T(n-1) + 1$, $T(n-1) + n$, $T(n/2) + 1$, $2T(n/2) + n$ and $2T(n-1) + 1$.
- Analyse stack space separately from time, and explain how tail calls change it.

# Prerequisites
- Expressions, types and recursion in OCaml, and Lists and pattern matching (the previous two lessons in this track): `nsum`, `power`, `fib`, `nrev` and accumulators.
- Proof by induction, including strong induction.
- Logarithms and the sums $1 + 2 + \cdots + n = \tfrac{n(n+1)}{2}$ and $1 + 2 + 4 + \cdots + 2^k = 2^{k+1} - 1$.

# Why cost matters
The second lecture of Cambridge's Foundations of Computer Science, "Recursion and efficiency", introduces iteration against recursion, growth rates, $O$-notation and cost estimation. The ideas are then used in every later lecture: each new data structure or algorithm comes with a statement of its cost. They continue into Algorithms in Lent term and through the rest of the Tripos. This lesson is where the vocabulary is learnt.

You have already seen that two functions computing the same answer can differ enormously in cost. Fast `power` makes 21 calls where `npower` makes a million; `rev` performs 1,000 conses where `nrev` performs 500,500; the fast Fibonacci makes 31 calls where the naive one makes 2,692,537. Those were exact counts for particular inputs. What we want now is a way to describe how cost **grows** as the input grows, in a form that is simple enough to compare at a glance and precise enough to prove.

**Why not just time the program?** Running time depends on the machine, the compiler, the other programs running, the cache, and the particular input. A measurement tells you about one run on one computer. A statement such as "`nrev` performs $n(n+1)/2$ conses" is true on every machine, for every input of length $n$, today and in twenty years. It also predicts: if a list twice as long takes four times as long to reverse, you know before you run it what will happen at ten times the length.

**Why not count exactly?** Exact counts depend on details that rarely matter: whether you count a comparison and an addition as one step or two, whether the base case costs one unit or three. Two careful people analysing the same function would get slightly different formulas, such as $n + 1$ and $2n + 3$. What they would agree on is that the cost grows **linearly**. $O$-notation is the tool that keeps exactly that agreement and throws away the rest.

The goal, then, is a classification of functions by their **rate of growth**, ignoring constant factors and small inputs. This is the right level of detail for comparing algorithms, because for large inputs the rate of growth decides everything.

Pause and predict: an algorithm takes $100n$ steps and another takes $n^2$ steps. Which is faster for $n = 50$? For $n = 1{,}000$? At what $n$ do they cost the same?

# Counting the cost
Start with a concrete function and count. The course's first example sums the integers from 1 to $n$:

```ocaml
# let rec nsum n =
    if n = 0 then 0
    else n + nsum (n - 1);;
val nsum : int -> int = <fun>
# nsum 100;;
- : int = 5050
```

**What is a step?** We need a unit of cost. The usual choice for a recursive function is **one call**, on the understanding that each call does a bounded amount of other work (a comparison, a subtraction, an addition). Other sensible units are the number of conses (for list functions), the number of comparisons (for sorting), or the number of multiplications (for `power`). The choice changes the exact formula but, as long as each call does a bounded amount of work, not the rate of growth.

`nsum n` calls `nsum (n - 1)`, which calls `nsum (n - 2)`, down to `nsum 0`. That is $n + 1$ calls, each doing a constant amount of work. So the time is proportional to $n$.

**Space.** As you saw with `fact`, each `n + …` waits for the recursive call to return, so at the deepest point there are $n + 1$ frames on the stack. The space is also proportional to $n$. That is why, in the OCaml 4.14.1 toplevel used for this lesson, `nsum 1_000_000` failed with a stack overflow.

**Iteration.** The accumulator version from the course notes:

```ocaml
# let rec summing n total =
    if n = 0 then total
    else summing (n - 1) (n + total);;
val summing : int -> int -> int = <fun>
# summing 1_000_000 0;;
- : int = 500000500000
```

It still makes $n + 1$ calls, so its time is still proportional to $n$. But the recursive call is a tail call, so only one frame is ever live: the space is **constant**. (The course notes add a caution: this assumes the compiler optimises tail calls, which OCaml does.)

**No recursion at all.** Gauss's formula gives the answer directly:

```ocaml
# let closed n = n * (n + 1) / 2;;
val closed : int -> int = <fun>
# closed 100;;
- : int = 5050
```

This takes a constant number of operations whatever $n$ is: constant time and constant space. It is the best of the three, and the lesson is worth stating plainly: **the biggest improvements come from better mathematics, not from clever coding.** The accumulator saved space; the formula saved everything.

**A deliberately bad version.** The notes include a function that computes the same answer in an absurd way, to make a point:

```ocaml
# let rec silly_sum n =
    if n = 0 then 0
    else n + (silly_sum (n - 1) + silly_sum (n - 1)) / 2;;
val silly_sum : int -> int = <fun>
# silly_sum 10;;
- : int = 55
```

It computes `silly_sum (n - 1)` twice and averages the two identical results. Each call makes two calls, each of which makes two more, so the number of calls roughly doubles every time $n$ goes up by one. An instrumented version that counts calls in the toplevel reports 1, 3, 7 and 15 calls for $n = 0, 1, 2, 3$, then 2,047 for $n = 10$ and 2,097,151 for $n = 20$. The pattern is $2^{n+1} - 1$, and we will prove it below. The **space**, however, is only proportional to $n$: the first recursive call finishes, releasing its frames, before the second begins, so the stack never holds more than one chain of $n + 1$ frames.

So time and space can grow at quite different rates, and must be analysed separately.

| Function | Time | Space |
|---|---|---|
| `nsum n` | proportional to $n$ | proportional to $n$ |
| `summing n 0` | proportional to $n$ | constant |
| `closed n` | constant | constant |
| `silly_sum n` | proportional to $2^n$ | proportional to $n$ |

The next section gives us the notation to write that table properly.

# O-notation
**The definition.** Let $f$ and $g$ be functions from the natural numbers to the non-negative reals (the cost of a program is never negative). We say

$$f(n) = O(g(n))$$

if there are constants $c > 0$ and $n_0$ such that

$$f(n) \le c \cdot g(n) \quad \text{for all } n \ge n_0.$$

Read it as "$f$ grows **no faster than** $g$, up to a constant factor, for large enough $n$". The constants $c$ and $n_0$ are called **witnesses**. The course notes write the condition with absolute values, $|f(n)| \le c\,|g(n)|$, which is the same thing for non-negative functions.

Each part of the definition does a job.

- **The constant $c$** says constant factors do not matter. $2n$, $n$ and $1000n$ are all $O(n)$. This is what makes the analysis independent of the machine (a computer twice as fast changes $c$, nothing else) and of the choice of step.
- **The threshold $n_0$** says small inputs do not matter. A function may misbehave for $n < n_0$; we only care about its eventual behaviour.
- **The inequality $\le$** makes $O$ an **upper bound**. $n = O(n^2)$ is true, because $n \le n^2$ for $n \ge 1$. It is a weak statement, but a true one.

**About the "=" sign.** $f(n) = O(g(n))$ is not an equation. $O(g(n))$ is really a **set** of functions, those growing no faster than $g$, and the statement means $f \in O(g)$. It is never written the other way round: "$O(n) = n$" is meaningless. The notation is traditional and you must use it, but read "$=$" as "is".

**Proving a bound: give witnesses.** Claim: $3n^2 + 50n + 36 = O(n^2)$.

We need $c$ and $n_0$ with $3n^2 + 50n + 36 \le c\,n^2$ for all $n \ge n_0$. There are two natural approaches.

*Generous constant, small threshold.* For $n \ge 1$, we have $n \le n^2$ and $1 \le n^2$, so
$$3n^2 + 50n + 36 \le 3n^2 + 50n^2 + 36n^2 = 89n^2.$$
So $c = 89$ and $n_0 = 1$ work.

*Tight constant, larger threshold.* With $c = 4$ we need $3n^2 + 50n + 36 \le 4n^2$, that is $n^2 - 50n - 36 \ge 0$. The positive root of $n^2 - 50n - 36$ is $25 + \sqrt{661} \approx 50.7$, so the inequality holds for all integers $n \ge 51$. It fails at $n = 50$, where the left side is $3 \times 2500 + 2500 + 36 = 10{,}036$ and the right side is $10{,}000$, and it holds at $n = 51$, where the sides are $10{,}389$ and $10{,}404$. So $c = 4$, $n_0 = 51$ also works.

Either pair proves the claim. Witnesses are not unique, and you need only one pair. In an exam, the generous constant is usually quicker and safer.

::: viz plot x=0:100 y=0:40000 | The cost $f(n) = 3n^2 + 50n + 36$ against $c \cdot n^2$. Start with $c = 3$: the line $3n^2$ stays below $f$ for ever, so $c = 3$ is not a witness. Now drag $c$ up to 4 and find where $c \cdot n^2$ overtakes $f$ (just after $n = 50$). Any $c > 3$ works with a large enough $n_0$.
f = 3*x^2 + 50*x + 36
cg = c*x^2
param c = 3 [1, 6]
:::

::: viz numberline from=0 to=80 int=yes | Drag $n$ along the line. A is "$n \ge 51$" and B is "$3n^2 + 50n + 36 \le 4n^2$". Check that whenever A holds, B holds too, so $c = 4$ and $n_0 = 51$ are valid witnesses; then drag below 51 and notice that B fails for every such $n$, which is why $n_0$ cannot be smaller with $c = 4$.
A: x >= 51
B: 3*x^2 + 50*x + 36 <= 4*x^2
:::

**Disproving a bound: show no witnesses exist.** Claim: $n^2$ is **not** $O(n)$.

Suppose, for contradiction, that $n^2 \le c\,n$ for all $n \ge n_0$. Dividing by $n > 0$ gives $n \le c$ for all $n \ge n_0$. But $n = \max(n_0, \lceil c \rceil + 1)$ is at least $n_0$ and greater than $c$: contradiction. So no witnesses exist. $\blacksquare$

The shape of this argument is standard: assume witnesses, simplify the inequality until it says "$n$ (or some growing quantity) is at most a constant", and pick an $n$ that breaks it.

**The standard facts.** From the definition, with short proofs:

1. **Constant factors vanish:** $O(k \cdot g(n)) = O(g(n))$ for any constant $k > 0$. (If $f \le c\,k\,g$, then $c' = ck$ is a witness for $O(g)$.)
2. **The dominant term wins:** $O(n^2 + 50n + 36) = O(n^2)$; in general a polynomial of degree $d$ with positive leading coefficient is $O(n^d)$. (The proof is the generous-constant argument above.)
3. **The base of logarithms is irrelevant:** $\log_a n = \dfrac{\log_b n}{\log_b a}$, and $\dfrac{1}{\log_b a}$ is a constant, so $O(\log_{10} n) = O(\ln n) = O(\log_2 n)$. That is why we write simply $O(\log n)$.
4. **Bounds are nested:** $O(1) \subset O(\log n) \subset O(\sqrt n) \subset O(n) \subset O(n \log n) \subset O(n^2) \subset O(n^3) \subset O(2^n)$. Each class contains the ones before it, and each inclusion is strict.
5. **Sums take the larger:** if $f_1 = O(g_1)$ and $f_2 = O(g_2)$ then $f_1 + f_2 = O(\max(g_1, g_2))$. Doing one thing and then another costs as much as the more expensive one.
6. **Products multiply:** if $f_1 = O(g_1)$ and $f_2 = O(g_2)$ then $f_1 f_2 = O(g_1 g_2)$. Doing an $O(n)$ job $O(n)$ times costs $O(n^2)$.

One caution about fact 3: the base of a logarithm does not matter, but the base of an **exponential** does. $4^n = (2^n)^2$, and $4^n / 2^n = 2^n$ is not bounded by any constant, so $4^n$ is not $O(2^n)$.

**$\Omega$ and $\Theta$.** Because $O$ is only an upper bound, "nrev is $O(n^3)$" is true but useless. Two companion notations say more.

- $f(n) = \Omega(g(n))$ if there are $c > 0$ and $n_0$ with $f(n) \ge c \cdot g(n)$ for all $n \ge n_0$: $f$ grows **at least as fast** as $g$.
- $f(n) = \Theta(g(n))$ if both $f = O(g)$ and $f = \Omega(g)$: $f$ grows **at the same rate** as $g$.

So $\tfrac{n(n+1)}{2} = \Theta(n^2)$: it is at most $n^2$ for $n \ge 1$ and at least $\tfrac12 n^2$. In practice, when people (including the course notes) say "`nrev` is $O(n^2)$", they mean the tight bound, $\Theta(n^2)$. In an exam, give the tightest bound you can justify, and if the question uses $O$, use $O$.

# The growth classes
Here are the classes you will meet constantly, with a typical source of each.

| Class | Name | Typical source |
|---|---|---|
| $O(1)$ | constant | `closed n`, cons, `List.hd` |
| $O(\log n)$ | logarithmic | `power`: halve the problem each step |
| $O(n)$ | linear | `nsum`, `length`, `rev`, `append` |
| $O(n \log n)$ | "n log n" | mergesort: halve, solve both halves, combine in linear time |
| $O(n^2)$ | quadratic | `nrev`, insertion sort, all pairs of $n$ items |
| $O(n^3)$ | cubic | naive matrix multiplication, all triples |
| $O(2^n)$ | exponential | `silly_sum`, naive `fib` (about $1.618^n$), all subsets of $n$ items |

**What the classes mean in practice.** The course notes give a table of the largest input that can be processed in a second, a minute and an hour, if one step takes a millisecond. Recomputing it exactly, with logarithms to base 2, gives:

| Complexity | 1 second | 1 minute | 1 hour |
|---|---|---|---|
| $n$ | 1,000 | 60,000 | 3,600,000 |
| $n \log n$ | 140 | 4,895 | 204,094 |
| $n^2$ | 31 | 244 | 1,897 |
| $n^3$ | 10 | 39 | 153 |
| $2^n$ | 9 | 15 | 21 |

(The notes print 204,095 for $n \log n$ in an hour; the exact largest $n$ with $n \log_2 n \le 3{,}600{,}000$ is 204,094, because $204{,}095 \log_2 204{,}095 \approx 3{,}600{,}007$. It makes no difference to the point.)

Read the table along the rows. Giving a linear algorithm 3,600 times as long lets it handle 3,600 times as much data. Giving a quadratic one the same lets it handle only 60 times as much ($\sqrt{3600}$), a cubic one about 15 times, and an exponential one just 12 more items. **For exponential algorithms, faster hardware is almost useless**: doubling the speed of the computer adds one to the largest feasible $n$.

Another way to feel it: at a billion simple steps per second, $2^n$ steps take about a microsecond for $n = 10$, a millisecond for $n = 20$, a second for $n = 30$, about 18 minutes for $n = 40$ and about 13 days for $n = 50$.

::: viz plot x=1:12 y=0:1500 | Four growth rates for small $n$. Notice that for very small inputs the "worse" classes can be cheaper: $2^n$ is below $n^3$ until $n = 10$ ($2^{10} = 1024 > 1000$), then shoots past and never comes back. Notice too that $n \log_2 n$ stays below $n^2$ throughout, because $\log_2 n < n$.
nlogn = x*ln(x)/ln(2)
quadratic = x^2
cubic = x^3
exponential = 2^x
:::

This is the second way of seeing what $O$ means: not as an inequality with witnesses, but as the long-run ordering of curves. Constants and small cases can reorder the curves at the left of the picture; on the right, the growth class always wins. If an algorithm with cost $100\,n \log_2 n$ competes with one costing $n^2$, the quadratic one is cheaper for small inputs, but from $n = 997$ onwards (checked by computation) the $n \log n$ algorithm is cheaper, and the gap grows without limit.

The answer to the opening prediction: $100n$ against $n^2$ are equal at $n = 100$. At $n = 50$ the quadratic algorithm is cheaper ($2{,}500$ against $5{,}000$); at $n = 1{,}000$ the linear one is ten times cheaper ($100{,}000$ against $1{,}000{,}000$).

# From code to recurrence
To analyse a recursive function, write the cost of a call on an input of size $n$ in terms of the cost of the calls it makes. The result is a **recurrence relation**. The recipe:

1. Decide what $n$ measures: the number itself (`nsum n`), the length of a list (`nrev xs`), the exponent (`power x n`).
2. Decide the unit of cost: calls, conses, multiplications.
3. Write the base case: $T(0)$ or $T(1)$, a constant.
4. Write the recursive case: $T(n) =$ (the costs of the recursive calls, on their sizes) $+$ (the work done in this call apart from them).
5. Solve the recurrence, or at least find its growth class.

**Examples from functions you know.**

- `nsum n` makes one call on $n - 1$ and does a constant amount of other work: $T(0) = 1$, $T(n) = T(n-1) + 1$. Solution $T(n) = n + 1$, so $O(n)$.
- `nrev` on a list of length $n$ reverses the tail (length $n - 1$) and appends a list of length $n - 1$ to a singleton, costing $n$ conses including the singleton: $C(0) = 0$, $C(n) = C(n-1) + n$. Solution $\tfrac{n(n+1)}{2}$, so $O(n^2)$.
- `power x n` makes one call on $\lfloor n/2 \rfloor$ and does a constant amount of work: $T(0) = 1$, $T(n) = T(\lfloor n/2 \rfloor) + 1$. Solution about $\log_2 n$, so $O(\log n)$.
- `silly_sum n` makes two calls on $n - 1$: $T(0) = 1$, $T(n) = 2T(n-1) + 1$. Solution $2^{n+1} - 1$, so $O(2^n)$.
- Mergesort (in the sorting lesson) splits a list of length $n$ into two halves, sorts each, and merges in linear time: $T(1) = 1$, $T(n) = 2T(n/2) + n$. Solution $O(n \log n)$.

**What counts as "the work in this call".** It is everything except the recursive calls themselves, including the cost of any **other** functions called. That is why `nrev` has $+ n$ rather than $+ 1$: the call to `@` is not a recursive call of `nrev`, but its cost must be counted, and it is proportional to the length of its first argument. Forgetting the cost of helper functions is the commonest error in writing recurrences.

**Sizes that halve.** When the size halves, $n/2$ may not be a whole number. Integer division gives $\lfloor n/2 \rfloor$. The standard simplification is to solve the recurrence for $n$ a power of 2, where every halving is exact, and note that the growth class is the same for all $n$ because the cost is monotonic in $n$ (a larger input never costs less). The course notes do the same.

# Solving recurrences
There are three techniques, and they are best used together: **unroll** to guess the answer, draw a **recursion tree** to see it, and prove it by **induction**.

**Recurrence 1: $T(n) = T(n-1) + 1$, $T(0) = 1$.** Unroll:
$$T(n) = T(n-1) + 1 = T(n-2) + 2 = \cdots = T(0) + n = n + 1.$$
So $T(n) = n + 1 = O(n)$. Proof by induction: $T(0) = 1 = 0 + 1$, and if $T(k) = k + 1$ then $T(k+1) = (k + 1) + 1$.

**Recurrence 2: $T(n) = T(n-1) + n$, $T(0) = 0$.** Unroll:
$$T(n) = n + T(n-1) = n + (n - 1) + T(n-2) = \cdots = n + (n-1) + \cdots + 1 + T(0) = \frac{n(n+1)}{2}.$$
So $T(n) = O(n^2)$. This is `nrev`, and it is also the cost of any function that does linear work and then recurses on an input one smaller: insertion sort is the next example you will meet. (The course notes write the same recurrence as $T(n+1) = T(n) + n$; shifting the index changes the exact formula slightly but not the class, $O(n^2)$.)

**Recurrence 3: $T(n) = T(n/2) + 1$, $T(1) = 1$.** For $n = 2^k$, unroll:
$$T(2^k) = T(2^{k-1}) + 1 = T(2^{k-2}) + 2 = \cdots = T(1) + k = k + 1.$$
Since $k = \log_2 n$, $T(n) = \log_2 n + 1 = O(\log n)$. Every function that does constant work and then recurses on half its input is logarithmic. For fast `power` with base case $n = 0$, the exact number of calls for $n \ge 1$ is $\lfloor \log_2 n \rfloor + 2$: an instrumented run gives 2, 3, 5, 6, 11 and 21 calls for $n = 1, 2, 10, 16, 1000$ and $1{,}000{,}000$.

**Recurrence 4: $T(n) = 2T(n/2) + n$, $T(1) = 1$.** This is the important one, and the clearest way to see it is a recursion tree.

::: viz steps | The recursion tree for $T(n) = 2T(n/2) + n$, with $n = 8$. Each node shows the non-recursive work done by one call. Press Next to add each level and keep a running total: every level costs exactly $n$, and there are $\log_2 n + 1$ levels.
**Level 0.** One call on size 8 does 8 units of work outside its recursive calls.

Level total: $8$. Running total: $8$.
--- step
**Level 1.** It makes two calls on size 4, each doing 4 units.

Level total: $4 + 4 = 8$. Running total: $16$.
--- step
**Level 2.** Four calls on size 2, each doing 2 units.

Level total: $4 \times 2 = 8$. Running total: $24$.
--- step
**Level 3.** Eight calls on size 1, the base case, each costing $T(1) = 1$.

Level total: $8 \times 1 = 8$. Running total: $32$.
--- step
**Conclusion.** The number of calls doubles at each level while the size halves, so each level costs $n$. There are $\log_2 n + 1 = 4$ levels, so
$$T(n) = n(\log_2 n + 1) = n \log_2 n + n,$$
which for $n = 8$ is $8 \times 3 + 8 = 32$. Hence $T(n) = O(n \log n)$.
:::

The same result by unrolling, for $n = 2^k$: divide the recurrence by $n$. Writing $S(k) = T(2^k)/2^k$, the recurrence $T(2^k) = 2T(2^{k-1}) + 2^k$ becomes $S(k) = S(k-1) + 1$ with $S(0) = 1$, so $S(k) = k + 1$ and $T(2^k) = 2^k(k + 1)$. Two views, one answer: that is how you should check yourself.

**Proof by induction** that $T(2^k) = 2^k(k + 1)$. Base: $T(1) = 1 = 2^0(0 + 1)$. Step: if $T(2^k) = 2^k(k + 1)$ then $T(2^{k+1}) = 2T(2^k) + 2^{k+1} = 2^{k+1}(k + 1) + 2^{k+1} = 2^{k+1}(k + 2)$. $\blacksquare$ (Computing $T(2^k)$ directly for $k = 0, \ldots, 5$ gives 1, 4, 12, 32, 80, 192, matching the formula.)

**Recurrence 5: $T(n) = 2T(n-1) + 1$, $T(0) = 1$.** This is `silly_sum`. Unroll:
$$T(n) = 1 + 2T(n-1) = 1 + 2 + 4T(n-2) = \cdots = 1 + 2 + 4 + \cdots + 2^{n-1} + 2^n T(0) = 2^{n+1} - 1.$$
So $T(n) = O(2^n)$. In a recursion tree, level $j$ has $2^j$ calls each doing one unit, and there are $n + 1$ levels, so the total is a geometric series. Induction: $T(0) = 1 = 2^1 - 1$; if $T(k) = 2^{k+1} - 1$ then $T(k+1) = 2(2^{k+1} - 1) + 1 = 2^{k+2} - 1$. This matches the instrumented counts: 2,047 calls for $n = 10$ and 2,097,151 for $n = 20$.

**The lesson of recurrences 4 and 5.** Both make two recursive calls. The difference is how much **smaller** the subproblems are. Halving the size (recurrence 4) keeps the tree only $\log_2 n$ levels deep, and the cost stays near-linear. Reducing the size by one (recurrence 5) gives a tree $n$ levels deep with $2^n$ leaves. Two recursive calls are harmless when each is on half the input and disastrous when each is on nearly all of it. This is the essential insight behind divide and conquer, and behind the exponential cost of naive `fib`.

**A summary of the standard recurrences.**

| Recurrence | Solution | Example |
|---|---|---|
| $T(n) = T(n-1) + 1$ | $O(n)$ | `nsum`, `length` |
| $T(n) = T(n-1) + n$ | $O(n^2)$ | `nrev`, insertion sort |
| $T(n) = T(n/2) + 1$ | $O(\log n)$ | `power`, binary search |
| $T(n) = T(n/2) + n$ | $O(n)$ | see the worked examples |
| $T(n) = 2T(n/2) + 1$ | $O(n)$ | visiting every node of a balanced tree |
| $T(n) = 2T(n/2) + n$ | $O(n \log n)$ | mergesort |
| $T(n) = 2T(n-1) + 1$ | $O(2^n)$ | `silly_sum` |

Learn the table, but never quote it without a reason in an exam: one line of unrolling or a sentence about the recursion tree is what turns a remembered answer into a justified one.

# Space and the stack
Time counts all the work ever done. **Space** counts the most memory in use at any one moment. For recursive functions, the main space cost is the **stack**: each call that has not yet returned holds a frame.

**The rule for stack space.** The stack space of a recursive function is proportional to the **maximum depth** of the recursion, that is, the longest chain of calls that are all waiting at once, not the total number of calls.

- `nsum n`: the chain `nsum n`, `nsum (n-1)`, …, `nsum 0` is all live at once: depth $n + 1$, space $O(n)$.
- `silly_sum n`: $2^{n+1} - 1$ calls in total, but the second recursive call starts only after the first has finished, so the deepest chain is still $n + 1$: space $O(n)$, time $O(2^n)$.
- `power x n`: depth about $\log_2 n$: space $O(\log n)$ (the course notes list power as $O(\log n)$ in both time and space, because the odd case `x * power …` is not a tail call).
- `summing n 0`, `rev_app`, `addlen`: every recursive call is a tail call, OCaml reuses the frame, so space is $O(1)$.

**Space for data.** Functions that build lists also use heap memory for the cells they create. `rev` creates $n$ new cells, `take i` creates $i$, `drop i` creates none. When asked for the space of a list function, say whether you mean the stack, the result, or both; the course notes generally mean the stack, plus any intermediate structures that are built and thrown away.

**Why stack space matters more than it looks.** The stack is usually much smaller than the heap. A function that needs $O(n)$ stack can fail for an $n$ that would fit comfortably in memory as a list, as `nsum 1_000_000` did. That is the practical reason to make long recursions tail recursive, even when the time is unchanged.

**But do not over-apply it.** The course notes warn against adding accumulators by habit. An accumulator that turns $O(n)$ stack into $O(1)$ is worth it when $n$ can be large. An accumulator that makes the code harder to read and the result come out reversed, for a list that will never have more than a few hundred elements, is not.

# What O-notation hides
$O$-notation is a powerful simplification, and like every simplification it hides things. A Cambridge examiner expects you to know what.

**Constant factors.** An $O(n \log n)$ algorithm with a constant of 100 loses to an $O(n^2)$ algorithm with a constant of 1 for every $n$ below about a thousand (from $n = 997$ the $n \log n$ algorithm wins, as computed earlier). Real libraries often switch to a simple quadratic sort for short lists for exactly this reason.

**Which input.** "The cost of `member x xs`" is not one number for a given length $n$: if `x` is first, one step; if it is absent, $n$ steps. We distinguish:

- **worst case**: the most steps over all inputs of size $n$ (`member`: $n$);
- **best case**: the fewest (`member`: 1);
- **average case**: the expected number over some distribution of inputs (`member`, if `x` is present and equally likely to be anywhere: about $n/2$).

Unless a question says otherwise, "the complexity" means the worst case. Quicksort, in the sorting lecture, is the famous example where the worst case ($O(n^2)$) and average case ($O(n \log n)$) differ and both matter.

**What $n$ measures.** Always say what the size is. For `append xs ys` it is the length of `xs`, not of `ys`; for `power x n` it is $n$, not $x$; for a function of two lists, the answer may need two variables, as in $O(m + n)$ or $O(mn)$.

**The size of numbers.** We have treated an addition or a multiplication as one step. That is right for OCaml's fixed-size `int`, but with arbitrary-precision numbers, multiplying two $d$-digit numbers costs more than one step, and analyses of cryptographic algorithms take that into account.

**Upper bounds that are true but loose.** "`length` is $O(n^2)$" is true and worthless. Give the tight class, and use $\Theta$ when you have shown matching upper and lower bounds.

# How this is assessed
Complexity is examined both directly and as a part of almost every question about a function or data structure. The common question types, and a method for each:

**Type 1: prove or disprove a bound from the definition.** "Show that $5n^3 + 2n = O(n^3)$" or "Show that $2^{n+1} = O(2^n)$ but $4^n$ is not". Method: state the definition, then give explicit witnesses $c$ and $n_0$ and verify the inequality for all $n \ge n_0$; to disprove, assume witnesses and derive a contradiction.

**Type 2: simplify and compare.** "Put these in order of growth" or "What is $O(n^2 + n \log n)$?" Method: apply the standard facts (constants vanish, dominant term wins, log base irrelevant, exponential base matters) and the chain of nested classes.

**Type 3: write and solve a recurrence for a given function.** Method: say what $n$ measures and what you count, write the base case and the recursive case including the cost of helper functions, then solve by unrolling or a recursion tree, and if asked, prove by induction.

**Type 4: time and space of a function.** Method: time from the recurrence; space from the maximum depth of pending calls, noting tail calls. Give them separately, with a reason for each.

**Type 5: improve a function and justify the gain.** "Give a version of `f` with better complexity and state the costs of both." Method: look for repeated work (two calls on the same argument), expensive helpers inside recursion (append in `nrev`), or a mathematical shortcut (Gauss's formula), and state both costs in $O$-notation.

# Worked examples
::: example d1 | Simplifying O-expressions
Simplify each to the simplest standard class: (a) $O(4n^3 + 2n + 7)$ (b) $O(n^2 + 100 n \log n)$ (c) $O(\log_{10} n + 5)$ (d) $O(2^{n+3})$ (e) $O(n \cdot \log n^2)$
--- solution
(a) $O(n^3)$: the dominant term is $4n^3$ and the constant 4 vanishes.

(b) $O(n^2)$: $n \log n$ grows more slowly than $n^2$ (because $\log n$ grows more slowly than $n$), so $n^2$ dominates, whatever the constant 100.

(c) $O(\log n)$: logarithms to different bases differ by a constant factor ($\log_{10} n = \log_2 n / \log_2 10$), and the added constant 5 is dominated.

(d) $O(2^n)$: $2^{n+3} = 8 \cdot 2^n$, a constant multiple. (Contrast $2^{3n} = 8^n$, which is not $O(2^n)$.)

(e) $O(n \log n)$: $\log n^2 = 2 \log n$, so the expression is $2 n \log n$.

The pattern is always the same: rewrite as a constant times a standard function, then drop the constant and any dominated terms.
:::

::: example d2 | Witnesses for an upper bound and a failed bound
(a) Prove from the definition that $5n^3 + 2n = O(n^3)$. (b) Prove that $n^3$ is not $O(n^2)$.
--- solution
(a) For $n \ge 1$ we have $n \le n^3$, so $5n^3 + 2n \le 5n^3 + 2n^3 = 7n^3$. Hence $c = 7$, $n_0 = 1$ are witnesses: $5n^3 + 2n \le 7n^3$ for all $n \ge 1$, so $5n^3 + 2n = O(n^3)$.

(b) Suppose there were $c > 0$ and $n_0$ with $n^3 \le c\,n^2$ for all $n \ge n_0$. For $n \ge 1$, dividing by $n^2$ gives $n \le c$. Take $n = \max(n_0, 1, \lceil c \rceil + 1)$: then $n \ge n_0$ but $n > c$, a contradiction. So $n^3$ is not $O(n^2)$. $\blacksquare$

A full answer names the witnesses explicitly and checks the inequality for **every** $n \ge n_0$, not just for a few values.
:::

::: example d2 | A recurrence from nested recursion
In the style of the course notes' `nsumsum`, here is a function that calls `nsum` inside a recursion:

```ocaml
let rec nsumsum n =
  if n = 0 then 0
  else nsum n + nsumsum (n - 1)
```

Count the total number of function calls (of `nsumsum` and `nsum` together) made by `nsumsum n`, and give its complexity.
--- solution
Let $C(n)$ be the number of calls. `nsumsum 0` makes one call: $C(0) = 1$. For $n \ge 1$, the call `nsumsum n` counts once, `nsum n` makes $n + 1$ calls, and `nsumsum (n - 1)` makes $C(n-1)$. So
$$C(n) = C(n-1) + (n + 2).$$
Unrolling,
$$C(n) = 1 + \sum_{k=1}^{n} (k + 2) = 1 + \frac{n(n+1)}{2} + 2n.$$
For $n = 10$ that is $1 + 55 + 20 = 76$, and for $n = 100$ it is $1 + 5050 + 200 = 5251$; an instrumented run in the toplevel gives exactly these counts. The dominant term is $\tfrac12 n^2$, so the time is $O(n^2)$.

The key step is counting the cost of the helper `nsum n` inside each call, which is what turns a linear recursion into a quadratic one: this is recurrence 2, $T(n) = T(n-1) + n$, in disguise. The stack depth is at most $n + 1$ for the `nsumsum` chain plus $n + 1$ for an `nsum` chain, so space is $O(n)$.
:::

::: example d2 | Halving with linear work
Solve $T(n) = T(n/2) + n$, $T(1) = 1$, for $n$ a power of 2, and give the growth class. Compare with $T(n) = 2T(n/2) + n$.
--- solution
For $n = 2^k$, unroll:
$$T(n) = n + T(n/2) = n + \frac n2 + T(n/4) = \cdots = n + \frac n2 + \frac n4 + \cdots + 2 + T(1).$$
The terms $n + \tfrac n2 + \cdots + 2$ form a geometric series summing to $2n - 2$, and $T(1) = 1$, so $T(n) = 2n - 1$. Check: $T(2) = 2 + 1 = 3$, $T(4) = 4 + 3 = 7$, $T(8) = 8 + 7 = 15$, all equal to $2n - 1$.

So $T(n) = O(n)$. The first call's work, $n$, already dominates: all the later calls together add less than $n$ more.

With two recursive calls, $T(n) = 2T(n/2) + n$, every level of the recursion tree costs $n$ instead of halving, and there are $\log_2 n + 1$ levels, giving $O(n \log n)$. Halving the work at each level gives a geometric series (dominated by its first term); keeping the work constant at each level multiplies it by the depth.
:::

::: example d3 | A function that halves but is still linear
Consider

```ocaml
let rec mystery n =
  if n <= 1 then 1
  else mystery (n / 2) + mystery (n / 2)
```

A student says "it halves $n$ each time, so it is $O(\log n)$". Find the number of calls for $n = 2^k$, prove your formula, and correct the student.
--- solution
Let $T(n)$ be the number of calls. $T(1) = 1$, and for $n \ge 2$, $T(n) = 1 + 2T(n/2)$, since the call itself counts once and it makes two calls on $n/2$.

Unrolling for $n = 2^k$: $T(2^k) = 1 + 2 + 4 + \cdots + 2^{k-1} + 2^k T(1) = 2^{k+1} - 1 = 2n - 1$.

**Proof by induction on $k$.** Base: $T(2^0) = T(1) = 1 = 2^1 - 1$. Step: if $T(2^k) = 2^{k+1} - 1$, then $T(2^{k+1}) = 1 + 2(2^{k+1} - 1) = 2^{k+2} - 1$. $\blacksquare$

So `mystery n` makes $2n - 1$ calls: for $n = 1024$, 2,047 calls (confirmed with a call counter in the toplevel), not the 11 a logarithmic function would make. The time is $O(n)$.

The student's mistake is to look only at how the argument shrinks. The depth of the recursion is indeed $\log_2 n + 1$, so the **space** is $O(\log n)$. But there are **two** calls at each level, so the number of calls doubles as the depth increases, and $2^{\log_2 n} = n$. The function computes `mystery (n / 2)` twice, so the fix is to compute it once with `let m = mystery (n / 2) in m + m`, which has $T(n) = T(n/2) + 1$ and is genuinely $O(\log n)$: with a call counter it makes 11 calls for $n = 1024$, against 2,047.
:::

::: stretch | How the number of subproblems changes the class
For $n$ a power of 2 and $T(1) = 1$, consider the family $T(n) = a\,T(n/2) + n$ for $a = 1, 2, 4$.

(a) Using a recursion tree, find the total work at depth $j$ for each $a$.
(b) Hence find the growth class of $T$ for each $a$.
(c) For $a = 4$, prove by induction that $T(n) = 2n^2 - n$.
(d) Explain in a sentence or two what decides the class, in terms of $a$ and the factor 2 by which the size shrinks.
--- solution
(a) At depth $j$ there are $a^j$ calls, each on size $n/2^j$, each doing $n/2^j$ work outside its recursive calls. So the work at depth $j$ is $a^j \cdot \dfrac{n}{2^j} = n \left(\dfrac a2\right)^j$, for $j = 0, 1, \ldots, \log_2 n$ (the base-case level contributes $a^{\log_2 n} \times 1$, which fits the same formula).

(b) With $L = \log_2 n$:
- $a = 1$: level costs $n, n/2, n/4, \ldots$, a decreasing geometric series dominated by the top level: $T(n) = 2n - 1 = \Theta(n)$.
- $a = 2$: every level costs $n$, and there are $L + 1$ levels: $T(n) = n \log_2 n + n = \Theta(n \log n)$.
- $a = 4$: level costs $n, 2n, 4n, \ldots, 2^L n = n^2$, an increasing geometric series dominated by the bottom level: $\Theta(n^2)$.

Direct computation for $n = 1, 2, 4, \ldots, 64$ gives, for $a = 4$, the values $1, 6, 28, 120, 496, 2016, 8128$.

(c) Base: $T(1) = 1 = 2 \cdot 1 - 1$. Step: suppose $T(m) = 2m^2 - m$ for $m = 2^k$. Then for $n = 2m$,
$$T(n) = 4T(m) + n = 4(2m^2 - m) + 2m = 8m^2 - 2m = 2(2m)^2 - 2m = 2n^2 - n. \;\blacksquare$$
(Check: $n = 4$ gives $32 - 4 = 28$, as computed.)

(d) Each level multiplies the number of calls by $a$ and the work per call by $\tfrac12$, so the level cost changes by a factor $\tfrac a2$. If $a < 2$ the top level dominates and the cost is linear; if $a = 2$ all levels are equal and the cost is $n$ times the depth; if $a > 2$ the leaves dominate and there are $a^{\log_2 n} = n^{\log_2 a}$ of them, which for $a = 4$ is $n^2$. This is the idea behind the "master theorem" you will meet in Algorithms.
:::

# Common mistakes
- Reading $f(n) = O(g(n))$ as an equation and writing it backwards, or concluding from $f = O(g)$ and $h = O(g)$ that $f = h$.
- Giving an upper bound that is true but loose ("`length` is $O(n^2)$") when the question wants the tight class.
- Proving a bound by checking a few values of $n$. The definition needs the inequality for **all** $n \ge n_0$.
- Thinking the base of an exponential is irrelevant, like the base of a logarithm. $4^n$ is not $O(2^n)$.
- Forgetting the cost of helper functions in a recurrence: `nrev` is $T(n-1) + n$, not $T(n-1) + 1$, because of the append.
- Concluding "it halves the input, so it is logarithmic" for a function that makes **two** calls on half the input. Count the calls per level.
- Confusing total calls (time) with maximum depth (stack space). `silly_sum` is exponential in time but linear in space.
- Assuming an accumulator always improves complexity. It improves stack space; it changes the time class only when it removes repeated or expensive work, as in `rev_app`.
- Not saying what $n$ measures, or using one variable when the cost depends on two inputs.

# Exam technique
- Start every complexity answer by saying what $n$ is and what you are counting.
- For a definition proof, write "We need $c > 0$ and $n_0$ such that … for all $n \ge n_0$", then give them and verify the inequality algebraically.
- For a disproof, assume witnesses exist and reduce to "$n \le$ constant", then choose an $n$ that breaks it.
- Write recurrences with a base case. Then solve by unrolling, and confirm the class with a sentence about the recursion tree. If time allows, verify one or two small values by hand.
- State time and space separately and give a reason for each: "time: $T(n) = T(n-1) + 1$, so $O(n)$; space: the addition waits for the recursive call, so the depth is $n + 1$, $O(n)$".
- When asked to improve a function, look first for repeated computation, then for expensive helpers inside the recursion, then for a closed form.
- Keep the table of standard recurrences in your head, but always give the one-line justification.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas term, OCaml), lecture 2 "Recursion and efficiency": iteration versus recursion, examples of growth, $O$-notation, simple facts about $O$-notation, common complexity classes, sample costs in $O$-notation, solving simple recurrence relations. The examples `nsum`, `summing`, `silly_sum` (written `sillySum` in the notes), `nsumsum` and `power` come from there.
- The course notes define $f(n) = O(g(n))$ with absolute values, $|f(n)| \le c\,|g(n)|$ for all sufficiently large $n$, and give the recurrences in the form $T(n+1) = T(n) + 1$ and $T(n+1) = T(n) + n$; the classes obtained are the same as here.
- Algorithms 1 (Part IA, Lent) revisits $O$, $\Omega$ and $\Theta$, proves the master theorem, and analyses sorting and searching in detail; this lesson is the foundation it builds on.
- A-level Computer Science (OCR H446) introduces Big O informally (constant, linear, polynomial, exponential, logarithmic) without the formal definition or recurrences. TMUA does not examine complexity, but the algebra of inequalities used for witnesses is exactly TMUA Paper 1 material.

# Connections
- Expressions, types and recursion in OCaml: `npower`, `power`, `fib` and accumulators are the first examples analysed here.
- Lists and pattern matching: `nrev` against `rev_app` is the recurrence $T(n-1) + n$ against $T(n-1) + 1$.
- Sorting in functional style: insertion sort is $O(n^2)$ by recurrence 2; mergesort is $O(n \log n)$ by recurrence 4; quicksort's average and worst cases differ.
- Datatypes and trees: operations on balanced trees are $O(\log n)$ by recurrence 3, and a traversal is $O(n)$ by $T(n) = 2T(n/2) + 1$; unbalanced trees degrade to $O(n)$.
- Proof by induction and strong induction (Further Mathematics): every closed form for a recurrence is proved by induction.
- Algorithms (later in the Tripos and in the University CS track): the master theorem generalises the stretch problem, and dynamic programming removes the repeated work that makes naive `fib` exponential.

# Summary
- Cost is measured by counting steps (calls, conses, comparisons) as a function of input size $n$, independent of machine and timing.
- $f(n) = O(g(n))$ means there are $c > 0$ and $n_0$ with $f(n) \le c\,g(n)$ for all $n \ge n_0$: an upper bound up to a constant factor, for large $n$. Prove it with witnesses; disprove it by showing none exist.
- Constant factors vanish, the dominant term wins, the base of a logarithm is irrelevant, the base of an exponential is not. $\Omega$ is a lower bound; $\Theta$ is both.
- $O(1) \subset O(\log n) \subset O(n) \subset O(n \log n) \subset O(n^2) \subset O(n^3) \subset O(2^n)$. For exponential costs, faster hardware barely helps.
- Write a recurrence from the code, counting the work of helpers; solve by unrolling, recursion trees and induction.
- Standard results: $T(n-1)+1 \to O(n)$; $T(n-1)+n \to O(n^2)$; $T(n/2)+1 \to O(\log n)$; $T(n/2)+n \to O(n)$; $2T(n/2)+1 \to O(n)$; $2T(n/2)+n \to O(n \log n)$; $2T(n-1)+1 \to O(2^n)$.
- Stack space is proportional to the maximum depth of pending calls, not the number of calls; tail calls use constant stack.
- $O$ hides constants, small inputs and the choice of input; give worst-case tight bounds and say what $n$ measures.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2025–26 course page (syllabus, lecture 2 "Recursion and efficiency") and course notes (focs-202526 v1.7), sections on iteration against recursion, $O$-notation and its simple facts, common complexity classes, the growth-rate table and solving simple recurrence relations: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/
- L. C. Paulson, Foundations of Computer Science course notes (2007–08, Standard ML), lecture 2 "Recursion and efficiency", from the catalogue entry `cam-founds-old`.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110, catalogue entry `cs3110`), the chapter on efficiency (asymptotic analysis and Big-Oh).
- J. Erickson, *Algorithms* (catalogue entry `erickson`), chapter 1 "Recursion" and the appendix on solving recurrences, for recursion trees.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (catalogue entry `mit-6042-text`), the chapter on sums and asymptotics, for the formal definitions of $O$, $\Omega$ and $\Theta$.
- All OCaml code in this lesson was run in the OCaml 4.14.1 toplevel, including instrumented versions that count calls; every count and every number in the tables and captions was checked by computation in Python.

# Retrieval
Q: State the definition of f(n) = O(g(n)).
A: There exist constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀.
Q: What are the witnesses in an O proof, and are they unique?
A: The constants c and n₀; they are not unique, and any one valid pair proves the bound.
Q: Why does the base of a logarithm not matter in O-notation?
A: log_a n = log_b n / log_b a, and 1/log_b a is a constant factor.
Q: Does the base of an exponential matter? Give an example.
A: Yes: 4ⁿ is not O(2ⁿ), because 4ⁿ/2ⁿ = 2ⁿ is unbounded.
Q: What is the difference between O, Ω and Θ?
A: O is an upper bound, Ω a lower bound, and Θ both at once (the same growth rate).
Q: What are the time and space of silly_sum n, and why do they differ?
A: Time O(2ⁿ) (2ⁿ⁺¹ − 1 calls); space O(n), because the calls run one after another and the depth is only n + 1.
Q: Solve T(n) = T(n−1) + n.
A: n(n+1)/2 with T(0) = 0, so O(n²): nrev and insertion sort.
Q: Solve T(n) = 2T(n/2) + n.
A: n log₂ n + n with T(1) = 1, so O(n log n): every level of the recursion tree costs n and there are log₂ n + 1 levels.
Q: Solve T(n) = T(n/2) + 1 and name an example.
A: log₂ n + 1, so O(log n): fast power.
Q: What determines the stack space of a recursive function?
A: The maximum depth of calls waiting at once, not the total number of calls; tail calls need constant stack.
Q: Roughly what is the largest n an O(2ⁿ) algorithm can handle in an hour at a millisecond per step?
A: 21 (2²¹ is about 2.1 million steps, 2²² would exceed 3.6 million).
Q: In a recurrence, what must the non-recursive part include?
A: All work done in the call apart from the recursive calls, including the cost of helper functions such as append.

# Questions
::: q mcq d1 id=cplx-01 sec=1
Why do computer scientists describe cost with growth rates rather than measured running times?
- [ ] Measured times are always larger
- [x] A growth rate holds on every machine and for every input of a given size, and predicts how cost scales, whereas a timing describes one run on one computer
- [ ] Running times cannot be measured for recursive functions
- [ ] Growth rates give the exact number of seconds
- [ ] Timings ignore the stack
--- explanation
Timings depend on hardware, compiler, load and the particular input. A statement like "$n(n+1)/2$ conses" is machine-independent and predictive. Growth rates do not give seconds, which is the point.
:::

::: q mcq d2 id=cplx-02 sec=2
Which correctly gives the time and space of `summing n 0` (the accumulator version of `nsum`)?
- [ ] Time $O(1)$, space $O(1)$
- [x] Time $O(n)$, space $O(1)$
- [ ] Time $O(n)$, space $O(n)$
- [ ] Time $O(\log n)$, space $O(1)$
- [ ] Time $O(1)$, space $O(n)$
--- explanation
It still makes $n + 1$ calls, so time is linear. Each recursive call is a tail call, so OCaml reuses the frame and the space is constant. Only Gauss's closed form is constant in time.
:::

::: q numeric d2 id=cplx-03 sec=2 kind=detail answer=2047 tol=0
How many calls does `silly_sum 10` make in total, including the first?
--- explanation
$T(n) = 2^{n+1} - 1$, so $T(10) = 2^{11} - 1 =$ **2,047**, matching the instrumented count in the toplevel.
:::

::: q mcq d2 id=cplx-04 sec=2 kind=detail
According to the course notes, which version of summing $1$ to $n$ is best, and why?
- [ ] `nsum`, because it is the clearest recursion
- [ ] `summing`, because accumulators should always be added
- [x] The closed form $n(n+1)/2$, because it is constant time and space: better mathematics beats clever coding
- [ ] `silly_sum`, because it averages two results
- [ ] They are all equally good, being $O(n)$
--- explanation
The formula is $O(1)$ in time and space. The notes also warn against adding accumulators by habit. `silly_sum` is exponential.
:::

::: q mcq d2 id=cplx-05 sec=3
Which pair $(c, n_0)$ is a valid pair of witnesses for $3n^2 + 50n + 36 = O(n^2)$?
- [ ] $c = 3$, $n_0 = 1000$
- [ ] $c = 4$, $n_0 = 10$
- [x] $c = 4$, $n_0 = 51$
- [ ] $c = 53$, $n_0 = 1$
- [ ] $c = 1$, $n_0 = 1$
--- explanation
With $c = 4$ the inequality $n^2 - 50n - 36 \ge 0$ holds exactly for $n \ge 51$. With $c = 3$ it never holds ($50n + 36 > 0$). With $c = 53$ and $n = 1$ the left side is $89 > 53$; you need $c \ge 89$ for $n_0 = 1$. $c = 4, n_0 = 10$ fails at $n = 10$ ($836 > 400$).
:::

::: q numeric d2 id=cplx-06 sec=3 kind=detail answer=51 tol=0
What is the smallest integer $n_0$ such that $3n^2 + 50n + 36 \le 4n^2$ for all $n \ge n_0$?
--- explanation
$n^2 - 50n - 36 \ge 0$ for $n \ge 25 + \sqrt{661} \approx 50.7$. At $n = 50$: $10{,}036 > 10{,}000$, fails. At $n = 51$: $10{,}389 \le 10{,}404$, holds. So **51**.
:::

::: q mcq d3 id=cplx-07 sec=3
Which statement is **false**?
- [ ] $2^{n+1} = O(2^n)$
- [ ] $\log_{10} n = O(\log_2 n)$
- [x] $4^n = O(2^n)$
- [ ] $n = O(n^2)$
- [ ] $n \log n = O(n^2)$
--- explanation
$4^n / 2^n = 2^n$, which is unbounded, so no constant $c$ works. $2^{n+1} = 2 \cdot 2^n$ is a constant multiple. Log bases differ by a constant. $O$ is an upper bound, so $n = O(n^2)$ is true, if loose.
:::

::: q mcq d2 id=cplx-08 sec=3 kind=detail
What does $f(n) = \Theta(g(n))$ mean?
- [ ] $f$ grows strictly faster than $g$
- [ ] $f(n) = g(n)$ for all large $n$
- [x] $f = O(g)$ and $f = \Omega(g)$: $f$ is bounded above and below by constant multiples of $g$ for large $n$
- [ ] $f$ is bounded above by $g$ only
- [ ] $f$ and $g$ have the same value at $n_0$
--- explanation
$\Theta$ is a tight bound: both an upper and a lower bound, up to constant factors. It does not mean equality. For example $\tfrac{n(n+1)}{2} = \Theta(n^2)$.
:::

::: q mcq d2 id=cplx-09 sec=4
At one millisecond per step, an $O(n^2)$ algorithm handles $n = 31$ in a second. Roughly how large an input can it handle in an hour?
- [ ] About 111,600
- [x] About 1,900
- [ ] About 3,600
- [ ] About 62
- [ ] About 204,000
--- explanation
An hour allows 3,600,000 steps, and $\sqrt{3{,}600{,}000} \approx 1897$. Giving a quadratic algorithm 3,600 times as long multiplies the feasible input by only $\sqrt{3600} = 60$. 204,094 is the figure for $n \log n$.
:::

::: q numeric d2 id=cplx-10 sec=4 kind=detail answer=21 tol=0
At one millisecond per step, what is the largest $n$ an algorithm taking exactly $2^n$ steps can handle in one hour?
--- explanation
An hour is 3,600,000 ms. $2^{21} = 2{,}097{,}152 \le 3{,}600{,}000 < 2^{22} = 4{,}194{,}304$, so **21**. In a second it is 9, in a minute 15.
:::

::: q numeric d3 id=cplx-11 sec=4 kind=detail answer=10 tol=0
For which smallest positive integer $n \ge 2$ does $2^n$ exceed $n^3$ (and stay above it for every larger $n$)?
--- explanation
$2^9 = 512 < 729$, but $2^{10} = 1024 > 1000$, and from then on $2^n$ doubles while $n^3$ grows by less than double. So **10**. (At $n = 1$, $2 > 1$, which is why the question starts at 2.)
:::

::: q mcq d2 id=cplx-12 sec=5
Which recurrence describes the number of conses performed by `nrev` on a list of length $n$?
- [ ] $T(n) = T(n-1) + 1$
- [x] $T(n) = T(n-1) + n$
- [ ] $T(n) = 2T(n/2) + n$
- [ ] $T(n) = T(n/2) + 1$
- [ ] $T(n) = 2T(n-1) + 1$
--- explanation
Each call reverses the tail ($T(n-1)$) and then appends the result, of length $n - 1$, to a singleton: $n - 1$ conses for the copy plus one for `[x]`. Forgetting the cost of `@` gives the wrong recurrence $T(n-1) + 1$.
:::

::: q mcq d2 id=cplx-13 sec=5 kind=detail
When the size halves at each call, the course notes (and this lesson) solve the recurrence for which values of $n$?
- [ ] Only odd $n$
- [ ] Only prime $n$
- [x] Powers of 2, where every halving is exact; monotonicity of the cost gives the same class for all $n$
- [ ] All $n$, using real-valued sizes
- [ ] Only $n < 100$
--- explanation
For $n = 2^k$, $n/2$ is always a whole number, which makes unrolling clean. Since cost does not decrease as the input grows, the growth class carries over to every $n$.
:::

::: q mcq d2 id=cplx-14 sec=6
Solve $T(n) = 2T(n/2) + n$ with $T(1) = 1$, for $n$ a power of 2.
- [ ] $T(n) = 2n - 1$
- [ ] $T(n) = n^2$
- [x] $T(n) = n \log_2 n + n$
- [ ] $T(n) = \log_2 n + 1$
- [ ] $T(n) = 2^n$
--- explanation
In the recursion tree each of the $\log_2 n + 1$ levels costs $n$. For $n = 8$: $8 \times 3 + 8 = 32$. $2n - 1$ is the solution of $T(n/2) + n$ and of $2T(n/2) + 1$.
:::

::: q numeric d2 id=cplx-15 sec=6 answer=192 tol=0
With $T(1) = 1$ and $T(n) = 2T(n/2) + n$, what is $T(32)$?
--- explanation
$T(2^k) = 2^k(k + 1)$, so $T(32) = 32 \times 6 =$ **192**. Step by step: $T(2) = 4$, $T(4) = 12$, $T(8) = 32$, $T(16) = 80$, $T(32) = 192$.
:::

::: q mcq d3 id=cplx-16 sec=6
Which recurrence has an **exponential** solution?
- [ ] $T(n) = 2T(n/2) + 1$
- [ ] $T(n) = 2T(n/2) + n$
- [x] $T(n) = 2T(n-1) + 1$
- [ ] $T(n) = T(n-1) + n$
- [ ] $T(n) = T(n/2) + n$
--- explanation
Two calls on $n - 1$ make a tree $n$ levels deep with $2^n$ leaves: $2^{n+1} - 1$ with $T(0) = 1$. Two calls on $n/2$ keep the depth at $\log_2 n$, giving at most $O(n \log n)$ for these forms.
:::

::: q numeric d2 id=cplx-17 sec=6 kind=detail answer=21 tol=0
How many calls does the fast `power x n` (with base case $n = 0$) make when $n = 1{,}000{,}000$?
--- explanation
$\lfloor \log_2 10^6 \rfloor + 2 = 19 + 2 =$ **21**: the exponent goes 1,000,000, 500,000, …, 1, 0. An instrumented run gives 21.
:::

::: q mcq d2 id=cplx-18 sec=7
What is the stack space of `silly_sum n`?
- [ ] $O(1)$
- [ ] $O(\log n)$
- [x] $O(n)$
- [ ] $O(2^n)$
- [ ] $O(n^2)$
--- explanation
The two recursive calls run one after the other, so the deepest chain of waiting calls has length $n + 1$. Total calls (time) are exponential, but stack space depends only on depth.
:::

::: q mcq d2 id=cplx-19 sec=7 kind=detail
Why do the course notes give fast `power` $O(\log n)$ **space** rather than $O(1)$?
- [ ] Because it builds a list
- [x] Because in the odd case `x * power (x * x) (n / 2)` the multiplication waits for the recursive call, so it is not a tail call and frames accumulate, about $\log_2 n$ of them
- [ ] Because every OCaml function uses logarithmic space
- [ ] Because $x$ grows
- [ ] Because it makes two recursive calls
--- explanation
The depth is about $\log_2 n$ and the odd-case call is not in tail position, so those frames are live together. `power` makes only one recursive call per invocation.
:::

::: q mcq d2 id=cplx-20 sec=8
For `member x xs` on a list of length $n$, which statement is correct?
- [ ] Its cost is always exactly $n$ steps
- [x] Worst case $n$ steps (absent or last), best case 1 step (first), and "the complexity" normally means the worst case, $O(n)$
- [ ] Its average case is $O(\log n)$
- [ ] It is $O(1)$ because `||` stops early
- [ ] Its cost depends on the size of `x`
--- explanation
Different inputs of the same size cost different amounts; worst, best and average cases separate them. Stopping early helps the best case, not the worst.
:::

::: q mcq d3 id=cplx-21 sec=8 kind=detail
An algorithm costs $100\,n \log_2 n$ steps and another costs $n^2$. From which $n$ onwards (found by computation) is the $n \log n$ algorithm always cheaper?
- [ ] 100
- [ ] 200
- [x] 997
- [ ] 10,000
- [ ] Never: the constant 100 makes it always worse
--- explanation
$n^2 > 100 n \log_2 n$ exactly when $n > 100 \log_2 n$, which first holds at $n = 997$. Constants delay the crossing; they never prevent it.
:::

::: q mcq d2 id=cplx-22 sec=9
An exam asks: "Show that $6n^2 + 4 = O(n^2)$." Which answer earns full marks?
- [ ] "Drop the constants and lower terms, so it is $O(n^2)$."
- [ ] "At $n = 1, 2, 3$ it is $10, 28, 58$, which are all less than $10n^2$."
- [x] "We need $c > 0$, $n_0$ with $6n^2 + 4 \le c n^2$ for all $n \ge n_0$. For $n \ge 1$, $4 \le 4n^2$, so $6n^2 + 4 \le 10 n^2$: take $c = 10$, $n_0 = 1$."
- [ ] "It is a quadratic, so it is $\Theta(n^2)$."
- [ ] "$6n^2 + 4 \le 6n^2$ for large $n$."
--- explanation
A definition question needs explicit witnesses and an inequality verified for all $n \ge n_0$. Checking values is not a proof; the last option is false.
:::

::: q written d2 id=cplx-23 sec=3 marks=4
Prove from the definition that $n^2 + 10n = O(n^2)$, and prove that $n^2$ is not $O(n \log_2 n)$. You may use the fact that $\log_2 n \to \infty$ as $n \to \infty$, so that $\log_2 n$ eventually exceeds any constant.
--- markscheme
- B1 States the definition with witnesses $c$ and $n_0$.
- B1 Valid witnesses with verification, e.g. $n \le n^2$ for $n \ge 1$ gives $n^2 + 10n \le 11n^2$, so $c = 11$, $n_0 = 1$.
- M1 For the disproof, assumes $n^2 \le c\,n \log_2 n$ for all $n \ge n_0$ and divides by $n$ to get $n \le c \log_2 n$, i.e. $n / \log_2 n \le c$.
- A1 Contradiction: $n / \log_2 n$ is unbounded (for example at $n = 2^k$ it is $2^k / k$, which exceeds any constant), so no witnesses exist.
--- model
$f(n) = O(g(n))$ means there are $c > 0$ and $n_0$ with $f(n) \le c\,g(n)$ for all $n \ge n_0$.

For $n \ge 1$, $10n \le 10n^2$, so $n^2 + 10n \le 11n^2$. Hence $c = 11$, $n_0 = 1$ are witnesses and $n^2 + 10n = O(n^2)$.

Suppose $n^2 \le c\,n \log_2 n$ for all $n \ge n_0$, with $n_0 \ge 2$ (so that $\log_2 n > 0$). Dividing by $n \log_2 n$ gives $\dfrac{n}{\log_2 n} \le c$ for all $n \ge n_0$. But for $n = 2^k$, $\dfrac{n}{\log_2 n} = \dfrac{2^k}{k}$, and $2^k / k$ grows without bound (consecutive terms have ratio $\tfrac{2k}{k+1} \ge \tfrac43$ for $k \ge 2$, so it grows at least geometrically), so for large enough $k$ it exceeds $c$ while $2^k \ge n_0$. This contradicts the assumption, so $n^2$ is not $O(n \log n)$. $\blacksquare$
--- explanation
Both halves follow the standard patterns: explicit witnesses for a bound, and "reduce to a growing quantity at most a constant" for a disproof.
:::

::: q written d3 id=cplx-24 sec=6 marks=5
A function on a list of length $n$ makes one recursive call on the tail and, before that call, does work proportional to the length of the remaining list. So its cost satisfies $T(0) = 1$ and $T(n) = T(n-1) + n + 1$. (a) Solve the recurrence exactly. (b) Prove your solution by induction. (c) State the growth class, using $\Theta$, and justify both bounds.
--- markscheme
- M1 Unrolls: $T(n) = 1 + \sum_{k=1}^{n}(k + 1)$.
- A1 $T(n) = 1 + \tfrac{n(n+1)}{2} + n = \tfrac{n^2 + 3n + 2}{2} = \tfrac{(n+1)(n+2)}{2}$.
- B1 Induction base $T(0) = 1 = \tfrac{1 \cdot 2}{2}$.
- B1 Inductive step: $\tfrac{n(n+1)}{2} + n + 1 = \tfrac{(n+1)(n+2)}{2}$.
- B1 $\Theta(n^2)$: upper bound e.g. $\tfrac{(n+1)(n+2)}{2} \le 3n^2$ for $n \ge 1$, lower bound $\ge \tfrac12 n^2$.
--- model
(a) Unrolling, $T(n) = (n + 1) + n + \cdots + 2 + T(0) = 1 + 2 + \cdots + (n + 1) = \dfrac{(n+1)(n+2)}{2}$.

(b) Base: $T(0) = 1 = \tfrac{1 \times 2}{2}$. Step: assume $T(n-1) = \tfrac{n(n+1)}{2}$. Then $T(n) = \tfrac{n(n+1)}{2} + (n + 1) = \tfrac{(n+1)(n + 2)}{2}$. So the formula holds for all $n \ge 0$.

(c) For $n \ge 1$: $(n + 1)(n + 2) = n^2 + 3n + 2 \le n^2 + 3n^2 + 2n^2 = 6n^2$, so $T(n) \le 3n^2$ ($c = 3$, $n_0 = 1$), giving $O(n^2)$. Also $(n+1)(n+2) \ge n^2$, so $T(n) \ge \tfrac12 n^2$ for all $n$, giving $\Omega(n^2)$. Hence $T(n) = \Theta(n^2)$.
--- explanation
This is recurrence 2 with a slightly different constant; the class is unchanged. Small values check the formula: $T(1) = 3$, $T(2) = 6$, $T(3) = 10$.
:::

::: q written d3 id=cplx-25 sec=7 marks=5
Here is a naive Fibonacci in OCaml: `let rec fib n = if n < 2 then n else fib (n - 1) + fib (n - 2)`. (a) Write a recurrence for its number of calls $C(n)$. (b) Show that $C(n) \ge 2^{\lfloor n/2 \rfloor}$ for all $n \ge 0$, so the time is exponential. (c) State and justify its stack space. (d) Name one way to make it linear time.
--- markscheme
- B1 $C(0) = C(1) = 1$ and $C(n) = 1 + C(n-1) + C(n-2)$ for $n \ge 2$.
- M1 Since $C$ is increasing, $C(n) \ge 2C(n-2)$ for $n \ge 2$.
- A1 Hence by induction (in steps of 2) $C(n) \ge 2^{\lfloor n/2 \rfloor} C(n \bmod 2) = 2^{\lfloor n/2 \rfloor}$, so the time is $\Omega(2^{n/2})$, exponential.
- B1 Space $O(n)$: the deepest chain of pending calls follows `fib (n-1)`, `fib (n-2)`, … down to the base, length about $n$; the two calls run one after the other.
- B1 Linear time by carrying the last two values in an accumulator (as in `fib_fast`), or by memoisation.
--- model
(a) `fib 0` and `fib 1` make one call each. For $n \ge 2$, the call itself plus the calls for $n - 1$ and $n - 2$: $C(n) = 1 + C(n-1) + C(n-2)$.

(b) $C$ is non-decreasing, so $C(n-1) \ge C(n-2)$ and $C(n) \ge 2C(n-2)$ for $n \ge 2$. Applying this repeatedly, $C(n) \ge 2^{j} C(n - 2j)$; with $j = \lfloor n/2 \rfloor$, $n - 2j$ is 0 or 1 and $C(0) = C(1) = 1$, so $C(n) \ge 2^{\lfloor n/2 \rfloor}$. (For example $C(30) = 2{,}692{,}537 \ge 2^{15} = 32{,}768$.) So the time is at least exponential; in fact $C(n) = 2F_{n+1} - 1$, which grows like $1.618^n$.

(c) The stack space is $O(n)$. The longest chain of calls waiting at once is `fib n`, `fib (n-1)`, `fib (n-2)`, …, down to a base case, about $n$ calls. The second recursive call in each frame starts only after the first has returned, so the depth never exceeds that.

(d) Carry two consecutive Fibonacci numbers as accumulators, `let rec go a b k = if k = 0 then a else go b (a + b) (k - 1)`, giving $n + 1$ calls, $O(n)$ time, and constant stack because it is tail recursive.
--- explanation
Exponential time with linear space is the hallmark of a recursion that repeats work. Removing the repetition is the idea behind dynamic programming.
:::
