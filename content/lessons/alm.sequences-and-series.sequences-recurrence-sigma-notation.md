---
id: alm.sequences-and-series.sequences-recurrence-sigma-notation
title: Sequences, recurrence, sigma notation
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Use the language of sequences precisely: term, $u_n$, finite and infinite sequence, sequence versus series.
- Generate terms from a formula for the $n$th term, find the $n$th term of linear and quadratic sequences, and decide whether a given number is a term.
- Define increasing, decreasing and periodic sequences, and prove that a sequence is increasing or decreasing by considering $u_{n + 1} - u_n$.
- Generate terms from a recurrence relation $u_{n + 1} = f(u_n)$, find unknown constants from given terms, and find the period of a periodic recurrence.
- Describe long-term behaviour (converging, diverging, oscillating, periodic) and find a limit by solving $L = f(L)$.
- Read, write and evaluate sums in sigma notation, count the terms, and use the rules $\sum(a_r + b_r) = \sum a_r + \sum b_r$, $\sum ca_r = c\sum a_r$, $\sum_{r=1}^{n}1 = n$ and $\sum_{r=1}^{n}r = \frac12n(n + 1)$.
- Model simple real situations with recurrence relations and interpret the results.

# Prerequisites
- Substituting into formulae and solving linear and quadratic equations.
- Linear sequences from GCSE ($n$th term $an + b$) and the idea of a common difference.
- Inequalities and simplifying algebraic fractions (for proving that a sequence increases).
- Function notation $f(x)$, which recurrence relations use.

# Why sequences matter
A **sequence** is an ordered list of numbers: a first, a second, a third, and so on. That sounds too simple to deserve a lesson, but sequences are how mathematics describes anything that happens in steps: the balance of a loan month by month, the population of a species year by year, the estimates produced by an algorithm on each pass, the number of operations a program performs on an input of size $n$. Whenever time or effort is counted in whole steps, there is a sequence.

This lesson builds the language and tools that the rest of the unit (arithmetic and geometric series) and much of later mathematics rely on.

- **Two ways to describe a sequence.** A formula for the $n$th term tells you any term directly: $u_n = 3n^2 - 2$ gives $u_{100}$ in one step. A **recurrence relation** tells you how to get from one term to the next: $u_{n + 1} = 0.6u_n + 8$. Recurrences are often the natural way to describe a process ("each year 40% of the fish are caught and 8 thousand are added"), while formulas are better for calculation. Moving between the two is a central skill.
- **Long-term behaviour.** Does the sequence settle down to a limit, grow without bound, or cycle forever? This is the question behind convergence of iterative methods (Numerical methods, later in A level), stability in physics and economics, and whether an algorithm terminates.
- **Sigma notation.** $\sum_{r=1}^{n}u_r$ is a compact way to write the sum of terms. It is used everywhere from the binomial theorem to statistics ($\bar x = \frac1n\sum x_i$) to the analysis of algorithms ($\sum_{i=1}^{n}i$ comparisons for insertion sort in the worst case).
- **Computer science.** A recurrence relation is a loop: `u = 0.6*u + 8` executed repeatedly. Recursive algorithms are analysed by recurrences such as $T(n) = 2T(n/2) + n$. Cambridge Computer Science interviews and the TMUA regularly use recurrences and periodic sequences.

**Where it is examined.** This is **A level (second year) content** on all three boards, not AS. AQA 7357 covers it in D2 (sequences given by an $n$th-term formula or by $x_{n + 1} = f(x_n)$; increasing, decreasing and periodic sequences), D3 (sigma notation) and D6 (modelling). Edexcel 9MA0 has it in Topics 4.2, 4.3 and 4.6. OCR H240 has it in 1.04e (sequences from a formula or recurrence), 1.04f (increasing, decreasing and periodic sequences, the difference between a sequence and a series, finite and infinite sequences) and 1.04g (sigma notation). Questions are usually 3 to 8 marks, often as the first parts of a longer question on arithmetic or geometric series, or as a self-contained recurrence question with a "find the value of $k$" step.

Pause and predict: which is quicker for finding the 1000th term: a formula for $u_n$ or a recurrence? (The formula: you substitute $n = 1000$ once. A recurrence makes you compute all 999 earlier terms first, unless you can turn it into a formula.)

# Sequences and the nth term
**Notation.** The terms of a sequence are written $u_1, u_2, u_3, \ldots$, with $u_n$ the $n$th term (other letters such as $a_n$ or $x_n$ are common too). The subscript $n$ is the **position**, a positive integer; $u_n$ is the **value** in that position. Some questions start at $u_0$ instead of $u_1$; read the question to see which.

A sequence can be **finite** (it stops: $2, 4, 6, 8, 10$) or **infinite** (it goes on for ever: $2, 4, 6, 8, \ldots$). A **series** is what you get when you **add** the terms of a sequence: $2 + 4 + 6 + 8 + 10$ is a finite series with value 30. The distinction matters: a sequence is a list, a series is a sum. OCR's specification names it explicitly, and examiners use the words precisely.

**Sequences from an $n$th-term formula.** If $u_n = 3n^2 - 2$, then
$$u_1 = 1, \quad u_2 = 10, \quad u_3 = 25, \quad u_4 = 46, \quad \ldots$$
You can think of the formula as a function whose inputs are only the positive integers: $u_n = f(n)$ with $f(x) = 3x^2 - 2$. The terms are the heights of the graph of $f$ at $x = 1, 2, 3, \ldots$.

**Is a number a term?** To decide whether 145 is a term of $u_n = 3n^2 - 2$, solve $3n^2 - 2 = 145$: $n^2 = 49$, so $n = 7$ (rejecting $-7$, because a position must be a positive integer). So 145 is the 7th term. For 300: $3n^2 = 302$, $n^2 = 100.67\ldots$, which is not the square of an integer, so 300 is not a term. The argument has two parts, and both must be stated: **solve**, then **check that $n$ is a positive integer**.

**Finding the $n$th term of a linear sequence.** If the differences between consecutive terms are constant, $d$, the sequence is linear (arithmetic) and $u_n = dn + c$ for some constant $c$. For $7, 11, 15, 19, \ldots$, $d = 4$, and $u_1 = 4 + c = 7$ gives $c = 3$, so $u_n = 4n + 3$. (The next lesson writes this as $u_n = a + (n - 1)d$; the two forms are the same.)

**Finding the $n$th term of a quadratic sequence.** If the first differences are not constant but the **second differences** are constant, the sequence is quadratic, $u_n = an^2 + bn + c$. The reason: for $u_n = an^2 + bn + c$,
$$u_{n + 1} - u_n = a(2n + 1) + b, \qquad \text{and the next difference minus this one} = 2a.$$
So the second difference is always $2a$. For $3, 8, 15, 24, 35, \ldots$ the first differences are $5, 7, 9, 11$ and the second differences are all 2, so $a = 1$. Subtract $n^2$ from each term: $3 - 1, 8 - 4, 15 - 9, 24 - 16$ gives $2, 4, 6, 8$, which is $2n$. So $u_n = n^2 + 2n$. Check: $u_5 = 25 + 10 = 35$. Correct.

**Formulas that are not polynomials.** Many sequences in A level have formulas such as $u_n = 2^n - 1$, $u_n = \frac{2n + 1}{n + 3}$, $u_n = (-1)^n$ or $u_n = \cos\left(\frac{n\pi}{2}\right)$. Everything in this lesson applies to them: generate terms by substitution, test membership by solving, and study behaviour as $n$ grows.

**A warning about patterns.** The first few terms never determine a sequence. $1, 2, 4, 8, \ldots$ could be $2^{n - 1}$, but it could also be the number of regions formed by joining $n$ points on a circle, which goes $1, 2, 4, 8, 16, 31$. Exam questions always give either a formula or a rule; when you are asked to "find a formula", you should check it against every given term, and in proof questions you must prove it.

Pause and predict: is 200 a term of the sequence $u_n = 4n + 3$? (Solve $4n + 3 = 200$: $n = 49.25$, not an integer, so no. The terms are all $3$ more than a multiple of 4, and $200$ is a multiple of 4.)

# Increasing, decreasing and periodic sequences
**Definitions.** A sequence is

- **increasing** if $u_{n + 1} > u_n$ for **all** $n \ge 1$: every term is bigger than the one before;
- **decreasing** if $u_{n + 1} < u_n$ for all $n \ge 1$;
- **periodic** if the terms repeat in a cycle: there is a positive integer $p$ with $u_{n + p} = u_n$ for all $n$. The smallest such $p$ is the **period** (also called the order).

Some textbooks use "strictly increasing" for $u_{n + 1} > u_n$ and "increasing" for $u_{n + 1} \ge u_n$. The A level specifications and mark schemes use the strict version. A sequence can also be **none of these**: $u_n = n^2 - 7n$ goes $-6, -10, -12, -12, -10, -6, 0, \ldots$, first falling, then level, then rising.

**The key method: look at $u_{n + 1} - u_n$.** To prove a sequence is increasing, show that the difference $u_{n + 1} - u_n$ is positive for every $n \ge 1$. Checking a few terms is not a proof; you need an algebraic argument that works for all $n$ at once.

For $u_n = n^2 - 7n$:
$$u_{n + 1} - u_n = (n + 1)^2 - 7(n + 1) - n^2 + 7n = 2n + 1 - 7 = 2n - 6.$$
This is negative for $n = 1, 2$, zero for $n = 3$ (so $u_4 = u_3$), and positive for $n \ge 4$. So the sequence decreases at first and then increases from the 4th term onwards: it is neither increasing nor decreasing overall. A statement such as "increasing for $n \ge 4$" is often what a question wants.

::: viz numberline from=0 to=10 int=yes | Condition A is $u_{n + 1} - u_n > 0$ for $u_n = n^2 - 7n$, that is $2n - 6 > 0$. Drag the point along the whole numbers. Find the values of n for which the next term is bigger than this one, and notice what happens at n = 3, where the difference is exactly zero.
A: 2*x - 6 > 0
:::

For a fraction such as $u_n = \frac{2n + 1}{n + 3}$, combine over a common denominator:
$$u_{n + 1} - u_n = \frac{2n + 3}{n + 4} - \frac{2n + 1}{n + 3} = \frac{(2n + 3)(n + 3) - (2n + 1)(n + 4)}{(n + 3)(n + 4)} = \frac{(2n^2 + 9n + 9) - (2n^2 + 9n + 4)}{(n + 3)(n + 4)} = \frac{5}{(n + 3)(n + 4)}.$$
The numerator is 5 and the denominator is a product of positive numbers for $n \ge 1$, so the difference is positive for every $n$: the sequence is increasing.

**A second view: the ratio.** For sequences of **positive** terms, $u_{n + 1} > u_n$ is equivalent to $\frac{u_{n + 1}}{u_n} > 1$. This is the better test for products and powers: $u_n = \frac{3^n}{n!}$ has ratio $\frac{3}{n + 1}$, which is less than 1 for $n \ge 3$, so the sequence decreases from the third term on. Use the ratio test only when you know every term is positive; with negative terms the inequality flips.

**A third view: the graph.** If $u_n = f(n)$ and $f$ is an increasing function for $x \ge 1$ (for instance $f'(x) > 0$ there), then the sequence is increasing. For $f(x) = \frac{2x + 1}{x + 3}$, $f'(x) = \frac{5}{(x + 3)^2} > 0$, confirming the result. But the converse fails: a sequence can increase while the function wiggles between the integers, so the difference method is the reliable one.

**Periodic sequences.** The simplest is $u_n = (-1)^n$: $-1, 1, -1, 1, \ldots$, with period 2. Trigonometric formulas produce periodic sequences when the angle step is a rational multiple of $\pi$: $u_n = \cos\left(\frac{n\pi}{3}\right)$ gives $\frac12, -\frac12, -1, -\frac12, \frac12, 1$ and then repeats, so it has period 6. Recurrences can also be periodic, which is the subject of the next section.

To find a sum of terms of a periodic sequence, add one full cycle, count how many complete cycles fit, and deal with the remainder. That method appears in worked example 3.

Pause and predict: is $u_n = 5 - \frac{1}{n}$ increasing or decreasing? ($u_{n + 1} - u_n = -\frac{1}{n + 1} + \frac1n = \frac{1}{n(n + 1)} > 0$, so increasing. The terms $4, 4.5, 4.67, 4.75, \ldots$ creep up towards 5 without reaching it.)

# Recurrence relations
**Definition.** A **recurrence relation** (or recurrence formula, or inductive definition) defines each term from the term or terms before it. The A level form is
$$u_{n + 1} = f(u_n), \qquad u_1 = \text{a given value}.$$
The first term is essential. The same rule with different starting values gives different sequences: $u_{n + 1} = 2u_n + 1$ with $u_1 = 1$ gives $1, 3, 7, 15, 31, \ldots$, but with $u_1 = -1$ it gives $-1, -1, -1, \ldots$, a constant sequence.

**Generating terms.** Substitute carefully, one term at a time. For $u_{n + 1} = 3u_n - 4$ with $u_1 = 3$: $u_2 = 9 - 4 = 5$, $u_3 = 15 - 4 = 11$, $u_4 = 33 - 4 = 29$. Your calculator's ANS key does this quickly: type 3, press =, then type $3 \times \text{ANS} - 4$ and press = repeatedly.

**Finding unknown constants.** A typical exam question gives a recurrence with an unknown $k$, the first term, and a later term. Work forwards in terms of $k$ and form an equation. If $u_{n + 1} = ku_n + 3$ with $u_1 = 2$ and $u_3 = 23$:
$$u_2 = 2k + 3, \qquad u_3 = k(2k + 3) + 3 = 2k^2 + 3k + 3 = 23,$$
which gives a quadratic in $k$. Expect two roots, and expect the question to tell you which to keep (for example "given that $k > 0$"). This is worked example 2.

**Recurrence versus formula.** Some recurrences can be solved, which means turning them into an $n$th-term formula.

- $u_{n + 1} = u_n + d$ adds $d$ each time, so $u_n = u_1 + (n - 1)d$: an arithmetic sequence.
- $u_{n + 1} = ru_n$ multiplies by $r$ each time, so $u_n = u_1r^{n - 1}$: a geometric sequence.
- $u_{n + 1} = 2u_n + 1$ with $u_1 = 1$ gives $1, 3, 7, 15, 31$, each one less than a power of 2, so it is natural to guess $u_n = 2^n - 1$. Check that the guess satisfies the recurrence: $2(2^n - 1) + 1 = 2^{n + 1} - 1$, which is the formula with $n + 1$ in place of $n$; and $u_1 = 2 - 1 = 1$. Both checks together make the guess correct for every $n$ (this is a proof by induction in miniature).

The trick behind the last one works for any $u_{n + 1} = au_n + b$ with $a \ne 1$: the constant sequence $L = \frac{b}{1 - a}$ satisfies the recurrence, and the gap $u_n - L$ is multiplied by $a$ each step, so $u_n = L + (u_1 - L)a^{n - 1}$. For $u_{n + 1} = 2u_n + 1$, $L = -1$, giving $u_n = -1 + 2 \times 2^{n - 1} = 2^n - 1$, as found.

**Periodic recurrences.** Some recurrences cycle. With $u_{n + 1} = \frac{1}{1 - u_n}$ and $u_1 = 2$:
$$u_2 = \frac{1}{1 - 2} = -1, \qquad u_3 = \frac{1}{1 - (-1)} = \frac12, \qquad u_4 = \frac{1}{1 - \frac12} = 2 = u_1.$$
Once a term repeats, everything after it repeats too, because each term depends only on the one before. So the sequence is periodic with period 3. This "once one value repeats, the whole sequence repeats" argument is exactly what a mark scheme wants when it asks you to justify periodicity.

Recurrences can also use two previous terms, such as the Fibonacci relation $u_{n + 2} = u_{n + 1} + u_n$, or $u_{n + 2} = u_{n + 1} - u_n$, which with $u_1 = 1, u_2 = 3$ gives $1, 3, 2, -1, -3, -2, 1, 3, \ldots$ with period 6. You need **two** starting values for such a relation, and periodicity needs a repeated **pair** of consecutive terms.

**Computer science view.** A recurrence is a loop with a state. In Python:

```python
u = 2.0
for n in range(1, 6):
    print(n, u)
    u = 1 / (1 - u)
```

prints the terms $2, -1, 0.5, 2, -1$ for $n = 1$ to $5$, showing the period 3 cycle. Because floating-point division of these values is exact, the cycle repeats perfectly.

Pause and predict: for $u_{n + 1} = \frac{u_n}{u_n - 1}$ with $u_1 = 3$, what is $u_{100}$? ($u_2 = \frac32$, $u_3 = \frac{3/2}{1/2} = 3$. Period 2, so even-numbered terms are $\frac32$ and $u_{100} = \frac32$.)

# Long-term behaviour and limits
**Five behaviours.** As $n$ grows, a sequence may

1. **converge** to a limit $L$: the terms get as close to $L$ as we like and stay there. Example: $u_n = \frac{2n + 1}{n + 3} \to 2$.
2. **diverge to infinity** (or minus infinity): the terms eventually exceed any bound. Example: $u_n = 2^n - 1$.
3. **oscillate and converge**: the terms land alternately above and below the limit, getting closer. Example: $u_n = 1 + \left(-\frac12\right)^n$.
4. **oscillate and diverge**: the swings grow. Example: $u_n = (-2)^n$.
5. be **periodic**: the terms cycle, never settling and never growing.

The word "limit" means the value the terms approach, which need not be a term. For $u_n = \frac{2n + 1}{n + 3}$, divide top and bottom by $n$: $u_n = \frac{2 + 1/n}{1 + 3/n}$, and as $n \to \infty$ both $\frac1n$ and $\frac3n$ tend to 0, so $u_n \to 2$. No term equals 2, since $2n + 1 = 2n + 6$ is impossible.

**Finding the limit of a recurrence.** If $u_{n + 1} = f(u_n)$ converges to $L$ (and $f$ is continuous, which all A level examples are), then both $u_n$ and $u_{n + 1}$ approach $L$, so
$$L = f(L).$$
For $u_{n + 1} = 0.6u_n + 8$, this gives $L = 0.6L + 8$, so $0.4L = 8$ and $L = 20$.

There is a catch, and it is the hardest idea in this lesson: **solving $L = f(L)$ does not prove that the sequence converges.** It only tells you what the limit must be **if** there is one. For $u_{n + 1} = 2u_n - 3$, solving gives $L = 3$. But starting from $u_1 = 4$ the terms go $4, 5, 7, 11, 19, \ldots$ and diverge; only the start $u_1 = 3$ stays at 3. Questions therefore usually say "given that the sequence converges" or ask you to explain convergence. Here are two ways to see when it happens.

**View 1: algebra of the gap.** For $u_{n + 1} = au_n + b$ with fixed point $L$ (so $L = aL + b$), subtracting gives
$$u_{n + 1} - L = a(u_n - L).$$
The gap from $L$ is multiplied by $a$ at every step, so $u_n - L = (u_1 - L)a^{n - 1}$. If $|a| < 1$ the gap shrinks to 0 and the sequence converges to $L$, whatever the start. If $|a| > 1$ the gap grows and the sequence diverges (unless it starts exactly at $L$). If $a$ is negative, the gap changes sign each step, so the terms oscillate about $L$. For $u_{n + 1} = 0.6u_n + 8$ with $u_1 = 5$, the gap starts at $-15$ and is multiplied by $0.6$ each time: $u_n = 20 - 15(0.6)^{n - 1}$, giving $5, 11, 14.6, 16.76, 18.056, \ldots$, approaching 20 from below.

::: viz plot x=1:15 y=-10:40 | The terms of $u_{n + 1} = a u_n + c$ with $u_1 = 5$, drawn as steps: the height above $[n, n + 1)$ is $u_n$. The flat line is the fixed point $L = \frac{c}{1 - a}$. Start at $a = 0.6$, $c = 8$ and see the steps climb towards 20. Then make a negative (try $-0.6$) and watch the terms oscillate about $L$ while closing in. Finally push a beyond 1 (try 1.2) and see the steps run away from L even though $L = \frac{c}{1 - a}$ still exists.
y = c/(1 - a) + (5 - c/(1 - a))*a^(floor(x) - 1)
y = c/(1 - a)
param a = 0.6 [-1.5, 1.5]
param c = 8 [-10, 20]
:::

**View 2: the cobweb (staircase) diagram.** Draw $y = f(x)$ and the line $y = x$. Start at $x = u_1$ on the $x$-axis, go up to the curve (height $f(u_1) = u_2$), across to the line $y = x$ (which moves the value $u_2$ back to the $x$-axis position), up or down to the curve again for $u_3$, and so on. The fixed point $L$ is where the curve meets the line. When the curve is shallower than the line near $L$ (gradient between $-1$ and $1$), the staircase closes in on $L$; when it is steeper, the path spirals or steps outwards. You will use exactly these diagrams for iterative methods $x_{n + 1} = g(x_n)$ in Numerical methods.

::: viz svg | Staircase diagram for $u_{n + 1} = 0.6u_n + 8$ starting at $u_1 = 5$. Follow the path: up to the line $y = 0.6x + 8$, across to $y = x$, up again. Notice the steps get shorter each time (each is $0.6$ times the last) and close in on the crossing point $(20, 20)$.
<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  <line x1="30" y1="330" x2="345" y2="330" stroke="currentColor"/>
  <line x1="30" y1="330" x2="30" y2="15" stroke="currentColor"/>
  <text x="340" y="348" fill="currentColor">x</text>
  <text x="12" y="22" fill="currentColor">y</text>
  <line x1="30" y1="330" x2="330" y2="30" stroke="currentColor" stroke-dasharray="5 4"/>
  <text x="300" y="45" fill="currentColor">y = x</text>
  <line x1="30" y1="234" x2="330" y2="54" stroke="currentColor" stroke-width="2"/>
  <text x="250" y="122" fill="currentColor">y = 0.6x + 8</text>
  <polyline points="90,330 90,198 162,198 162,154.8 205.2,154.8 205.2,128.9 231.1,128.9 231.1,113.3 246.7,113.3 246.7,104 256,104" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.8"/>
  <circle cx="270" cy="90" r="4" fill="currentColor"/>
  <text x="276" y="86" fill="currentColor">(20, 20)</text>
  <text x="84" y="346" fill="currentColor">5</text>
  <text x="156" y="346" fill="currentColor">11</text>
  <text x="196" y="346" fill="currentColor">14.6</text>
  <text x="264" y="346" fill="currentColor">20</text>
  <line x1="162" y1="330" x2="162" y2="325" stroke="currentColor"/>
  <line x1="205.2" y1="330" x2="205.2" y2="325" stroke="currentColor"/>
  <line x1="270" y1="330" x2="270" y2="325" stroke="currentColor"/>
  <text x="40" y="228" fill="currentColor">8</text>
</svg>
:::

**Bounded sequences.** A sequence is **bounded above** if some number $M$ is at least every term, and **bounded below** similarly. An increasing sequence that is bounded above must converge (a fact proved in university Analysis, called the monotone convergence theorem). For $u_n = \frac{2n + 1}{n + 3}$, the sequence is increasing (shown earlier) and every term is less than 2 (since $2n + 1 < 2n + 6$), so it converges, and the limit is 2.

Pause and predict: does $u_{n + 1} = -0.5u_n + 6$ converge, and to what? (Here $a = -0.5$, so $|a| < 1$ and it converges, oscillating. $L = -0.5L + 6$ gives $1.5L = 6$, $L = 4$.)

# Sigma notation
**The notation.** The Greek capital letter sigma, $\sum$, means "add up". The expression
$$\sum_{r=1}^{n}u_r$$
means $u_1 + u_2 + u_3 + \cdots + u_n$: substitute each whole number $r$ from the **lower limit** 1 to the **upper limit** $n$ into $u_r$, and add the results. For example,
$$\sum_{r=1}^{5}r^2 = 1 + 4 + 9 + 16 + 25 = 55, \qquad \sum_{r=3}^{7}(2r - 1) = 5 + 7 + 9 + 11 + 13 = 45.$$

**The dummy variable.** The letter $r$ (or $i$, $k$) is a **dummy variable**: it only counts, and the answer does not depend on it. $\sum_{r=1}^{5}r^2$ and $\sum_{k=1}^{5}k^2$ are the same number. By contrast $n$, the upper limit, is a genuine variable: $\sum_{r=1}^{n}r$ depends on $n$. In code, the dummy variable is the loop counter:

```python
total = 0
for r in range(3, 8):      # r = 3, 4, 5, 6, 7
    total += 2*r - 1
print(total)               # 45
```

**Counting terms.** $\sum_{r=a}^{b}$ has $b - a + 1$ terms, not $b - a$. So $\sum_{r=5}^{30}$ has 26 terms. This "fencepost" count is a frequent source of off-by-one errors, in exams and in programming alike; when unsure, check with a tiny case such as $\sum_{r=1}^{1}$, which has one term.

**Writing a series in sigma notation.** Find a formula for the general term, and the values of $r$ at the start and end. For $3 + 7 + 11 + \cdots + 79$: the terms increase by 4, so the general term is $4r - 1$ (check: $r = 1$ gives 3). The last term $4r - 1 = 79$ gives $r = 20$. So the series is $\sum_{r=1}^{20}(4r - 1)$. Alternating signs come from $(-1)^r$ or $(-1)^{r + 1}$: $1 - \frac12 + \frac13 - \frac14 + \cdots - \frac1{10} = \sum_{r=1}^{10}\frac{(-1)^{r + 1}}{r}$.

**The same series, different limits.** Shifting the index changes the formula but not the sum: $\sum_{r=1}^{5}(2r + 1) = 3 + 5 + 7 + 9 + 11$ and $\sum_{r=0}^{4}(2r + 3)$ is the same list. Replacing $r$ by $r + 1$ in the formula and lowering both limits by 1 leaves the sum unchanged. Recognising this lets you match a sum to a known result.

**Rules for manipulating sums.** These follow from the ordinary rules of arithmetic (rearranging and factorising a finite sum).

1. **Constants come out:** $\sum_{r=1}^{n}cu_r = c\sum_{r=1}^{n}u_r$, because $cu_1 + cu_2 + \cdots + cu_n = c(u_1 + \cdots + u_n)$.
2. **Sums split:** $\sum_{r=1}^{n}(u_r + v_r) = \sum_{r=1}^{n}u_r + \sum_{r=1}^{n}v_r$, by rearranging the terms.
3. **Adding a constant $n$ times:** $\sum_{r=1}^{n}c = c + c + \cdots + c = cn$. In particular $\sum_{r=1}^{n}1 = n$. A very common mistake is to write $\sum_{r=1}^{n}5 = 5$; there are $n$ fives.
4. **Splitting the range:** $\sum_{r=1}^{n}u_r = \sum_{r=1}^{k}u_r + \sum_{r=k + 1}^{n}u_r$, so
$$\sum_{r=k + 1}^{n}u_r = \sum_{r=1}^{n}u_r - \sum_{r=1}^{k}u_r.$$
Note the upper limit of the subtracted sum is $k$, one less than the new lower limit $k + 1$. Subtracting $\sum_{r=1}^{k + 1}$ instead is the classic error.

What you **cannot** do: $\sum u_rv_r$ is not $\left(\sum u_r\right)\left(\sum v_r\right)$, and $\sum\frac{1}{u_r}$ is not $\frac{1}{\sum u_r}$. Check with $u_r = v_r = r$ for $n = 2$: $\sum r^2 = 5$ but $\left(\sum r\right)^2 = 9$.

Pause and predict: what is $\sum_{r=1}^{10}(3r + 2)$ in terms of simpler sums? ($3\sum_{r=1}^{10}r + \sum_{r=1}^{10}2 = 3\sum_{r=1}^{10}r + 20$. Once you know $\sum_{r=1}^{10}r = 55$, the answer is $165 + 20 = 185$.)

# Standard sums and manipulating sigma
**The sum of the first $n$ positive integers.** The most important standard result is
$$\sum_{r=1}^{n}r = 1 + 2 + 3 + \cdots + n = \frac12n(n + 1).$$
Here are two proofs. They are worth knowing both, because the first generalises to every arithmetic series (next lesson) and the second shows the result as a picture.

::: viz steps | Gauss's pairing proof that $\sum_{r=1}^{n} r = \frac12 n(n + 1)$. Before each step, predict what the pairs will add to.
**Write the sum twice, once backwards.**
$$\begin{aligned} S &= 1 + 2 + 3 + \cdots + (n - 1) + n\\ S &= n + (n - 1) + (n - 2) + \cdots + 2 + 1 \end{aligned}$$
--- step
**Add the two lines column by column.** Each column adds to $n + 1$: $1 + n$, $2 + (n - 1)$, $3 + (n - 2)$, and so on. There are $n$ columns.
--- step
**So $2S = n(n + 1)$**, which gives $S = \frac12n(n + 1)$. For $n = 100$: $S = 50 \times 101 = 5050$.
--- step
**The picture.** Arrange $1 + 2 + \cdots + n$ dots as a staircase (a triangle). Two copies of the staircase, one rotated, fit together into an $n$ by $(n + 1)$ rectangle of $n(n + 1)$ dots. Each staircase is half: $\frac12n(n + 1)$. These are the **triangle numbers** $1, 3, 6, 10, 15, \ldots$
:::

**Using the standard results.** With $\sum_{r=1}^{n}1 = n$ and $\sum_{r=1}^{n}r = \frac12n(n + 1)$, and the rules from the last section, you can sum any linear expression:
$$\sum_{r=1}^{n}(6r - 2) = 6 \times \frac12n(n + 1) - 2n = 3n^2 + 3n - 2n = 3n^2 + n = n(3n + 1).$$
Check with $n = 2$: $4 + 10 = 14$ and $2 \times 7 = 14$.

**Sums that do not start at 1.** Use the range-splitting rule. For $\sum_{r=11}^{40}(3r - 5)$:
$$\sum_{r=11}^{40}r = \sum_{r=1}^{40}r - \sum_{r=1}^{10}r = 820 - 55 = 765,$$
so $\sum_{r=11}^{40}(3r - 5) = 3 \times 765 - 5 \times 30 = 2295 - 150 = 2145$. Notice that the constant $-5$ is added **30** times, the number of terms from 11 to 40, not 40 times. This is worked example 5.

**Beyond the specification.** The results $\sum_{r=1}^{n}r^2 = \frac16n(n + 1)(2n + 1)$ and $\sum_{r=1}^{n}r^3 = \frac14n^2(n + 1)^2$ belong to Further Mathematics, where they are proved by induction. In A level Mathematics, sums of squares and cubes only appear with small numerical limits that you can add directly, such as $\sum_{r=1}^{4}r^3 = 1 + 8 + 27 + 64 = 100$. (Notice that $100 = 10^2 = \left(\sum_{r=1}^{4}r\right)^2$. That is no coincidence, as the formula for $\sum r^3$ shows.)

**Inequalities with sums.** "Find the smallest $n$ such that $\sum_{r=1}^{n}(2r + 3) > 500$." First find the sum as a formula: $\sum_{r=1}^{n}(2r + 3) = n(n + 1) + 3n = n^2 + 4n$. Solve $n^2 + 4n = 500$: $n = -2 + \sqrt{504} \approx 20.4$. So the smallest integer is $n = 21$. Then **check both sides**: $n = 20$ gives $480$ (too small) and $n = 21$ gives $525$ (enough). The checking step is often worth a mark on its own.

**Arithmetic and geometric series.** The next two lessons give formulas for $\sum_{r=1}^{n}(a + (r - 1)d)$ and $\sum_{r=1}^{n}ar^{r - 1}$. Sigma notation is the language they are written in, and the method of this section (split, use standard results, recombine) is how you prove the arithmetic one.

Pause and predict: what is $\sum_{r=1}^{50}r$? ($\frac12 \times 50 \times 51 = 1275$.)

# Modelling with sequences
**Why recurrences model the world.** Many processes are described by what happens in one step: "each month, 2% interest is added and then a payment of 300 is made"; "each year, 10% of the fish die and 150 are added from a hatchery". These translate directly into recurrence relations. For the pond:
$$P_{n + 1} = 0.9P_n + 150, \qquad P_1 = 800.$$
Here $P_n$ is the number of fish at the start of year $n$, $0.9$ says 90% survive, and 150 are added. Generating terms: $800, 870, 933, 989.7, 1040.73, \ldots$. The model predicts a long-term population of $L$ with $L = 0.9L + 150$, so $L = 1500$, and since $|0.9| < 1$ the population does converge to it.

**Interpreting.** Exam questions on modelling ask you to

- explain what each constant means in context (0.9 is the survival proportion; 150 is the annual addition);
- calculate terms and interpret them, including rounding to whole fish or whole pounds sensibly;
- find when a threshold is first passed, by generating terms or by a formula;
- criticise the model: real populations cannot grow without limit; fractions of a fish are meaningless; the death rate may change; stocking may stop. A good criticism names a specific assumption and says how reality differs.

**From recurrence to formula in a model.** Using the gap method from earlier, $P_n - 1500 = (800 - 1500)(0.9)^{n - 1}$, so $P_n = 1500 - 700(0.9)^{n - 1}$. This formula answers "when does the population first exceed 1400?" directly: $700(0.9)^{n - 1} < 100$, which leads to a logarithm inequality (Exponentials and logarithms unit). Without logarithms, generate terms until the threshold is passed.

**Loans and savings.** A loan of $L_0$ with monthly interest rate $i$ and repayment $R$ follows $L_{n + 1} = (1 + i)L_n - R$. Here $a = 1 + i > 1$, so the fixed point $\frac{R}{i}$ is **unstable**: if the balance is below $\frac Ri$ it shrinks to zero (the loan is repaid), and if it is above, it grows for ever (the repayments never catch up with the interest). That one inequality, $R > iL_0$, is the condition for a loan ever to be repaid, and it is a nice example of the convergence analysis above meeting real life.

Pause and predict: in $P_{n + 1} = 0.9P_n + 150$, what happens if the start is $P_1 = 2000$? (The gap $2000 - 1500 = 500$ shrinks by a factor $0.9$ each year, so the population decreases towards 1500. The limit does not depend on the starting value when $|a| < 1$.)

# How sequences and sigma notation are examined
Questions fall into a small number of types. Here is a method for each.

**Type 1: "Find $u_2$, $u_3$, $u_4$" from a recurrence, then "find $\sum_{r=1}^{4}u_r$".** Substitute one step at a time and show each step. Then add the terms you found; the sigma is just a sum.

**Type 2: "Given $u_3 = \ldots$, find the possible values of $k$."** Express $u_2$ and $u_3$ in terms of $k$, form the equation, solve (usually a quadratic), and use any given condition to choose.

**Type 3: "Show that the sequence is periodic and state its period" or "find $\sum_{r=1}^{100}u_r$".** Generate terms until the first term reappears (for a two-term recurrence, until the first pair reappears). Then: sum of one cycle, number of complete cycles, remainder terms.

**Type 4: "Prove that the sequence is increasing."** Find $u_{n + 1} - u_n$, simplify fully, and argue that it is positive for all $n \ge 1$. Conclude in words: "so $u_{n + 1} > u_n$ for all $n$, hence the sequence is increasing."

**Type 5: "Given that the sequence converges, find its limit."** Set $L = f(L)$, solve, and if there are two roots, use the behaviour of the terms to choose. If asked why it converges for a linear recurrence, quote $|a| < 1$.

**Type 6: Sigma evaluation.** Count the terms; split into standard sums; for a lower limit other than 1, subtract the sum up to one less than that limit. Check with a small case.

**What earns and loses marks.**
- Showing each substitution in a recurrence earns method marks even if you slip later.
- A conclusion sentence is required in "prove" and "show" questions.
- Writing $\sum_{r=1}^{n}c = c$ instead of $cn$ loses accuracy marks.
- Reading the starting index wrongly ($u_0$ versus $u_1$) shifts every answer.
- In modelling, give answers in context with sensible units and rounding.

Pause and predict: in Type 3, if the period is 4 and you need $\sum_{r=1}^{50}u_r$, how many complete cycles and how many extra terms are there? ($50 = 12 \times 4 + 2$: twelve complete cycles and the first two terms of the next.)

# Worked examples
::: example d1 | Terms and membership
A sequence is defined by $u_n = 3n^2 - 2$ for $n \ge 1$.
(a) Find the first four terms.
(b) Show that 145 is a term and find its position.
(c) Determine whether 300 is a term.
--- solution
(a) $u_1 = 1$, $u_2 = 10$, $u_3 = 25$, $u_4 = 46$. (B1)

(b) $3n^2 - 2 = 145$ gives $3n^2 = 147$, $n^2 = 49$, so $n = 7$ (since $n > 0$). (M1) So 145 is the 7th term. (A1)

(c) $3n^2 - 2 = 300$ gives $n^2 = \frac{302}{3} = 100.67\ldots$ (M1). This is not the square of a positive integer (it lies strictly between $10^2$ and $11^2$), so 300 is not a term. (A1)
:::

::: example d2 | A recurrence with an unknown constant
A sequence is defined by $u_1 = 2$, $u_{n + 1} = ku_n + 3$, where $k$ is a positive constant. Given that $u_3 = 23$:
(a) find the value of $k$;
(b) find $\sum_{r=1}^{4}u_r$.
--- solution
(a) $u_2 = 2k + 3$. (B1)

$u_3 = k(2k + 3) + 3 = 2k^2 + 3k + 3$. (M1)

$2k^2 + 3k + 3 = 23$, so $2k^2 + 3k - 20 = 0$, $(2k - 5)(k + 4) = 0$. (M1)

$k = \frac52$ or $k = -4$; since $k > 0$, $k = \frac52$. (A1)

(b) $u_2 = 8$, $u_3 = 23$, $u_4 = \frac52 \times 23 + 3 = 60.5$. (M1)

$\sum_{r=1}^{4}u_r = 2 + 8 + 23 + 60.5 = 93.5$. (A1)
:::

::: example d2 | A periodic recurrence
A sequence is defined by $u_1 = 2$ and $u_{n + 1} = \dfrac{1}{1 - u_n}$.
(a) Find $u_2$, $u_3$ and $u_4$, and explain why the sequence is periodic. State its period.
(b) Find $\sum_{r=1}^{100}u_r$.
--- solution
(a) $u_2 = \frac{1}{1 - 2} = -1$, $u_3 = \frac{1}{1 - (-1)} = \frac12$, $u_4 = \frac{1}{1 - \frac12} = 2$. (M1 A1)

Since $u_4 = u_1$ and each term depends only on the previous term, $u_5 = u_2$, $u_6 = u_3$, and so on: the sequence repeats every 3 terms. It is periodic with period 3. (B1)

(b) One cycle sums to $2 + (-1) + \frac12 = \frac32$. (B1)

$100 = 33 \times 3 + 1$: 33 complete cycles and then $u_{100} = u_1 = 2$. (M1)

$\sum_{r=1}^{100}u_r = 33 \times \frac32 + 2 = 49.5 + 2 = 51.5$. (A1)
:::

::: example d3 | Proving a sequence increases and finding a threshold
The sequence $u_n$ is given by $u_n = \dfrac{2n + 1}{n + 3}$, $n \ge 1$.
(a) Prove that the sequence is increasing.
(b) Show that $u_n < 2$ for all $n$, and state the limit of $u_n$.
(c) Find the smallest $n$ for which $u_n > 1.9$.
--- solution
(a)
$$u_{n + 1} - u_n = \frac{2n + 3}{n + 4} - \frac{2n + 1}{n + 3} = \frac{(2n + 3)(n + 3) - (2n + 1)(n + 4)}{(n + 3)(n + 4)} \quad\text{(M1)}$$
$$= \frac{2n^2 + 9n + 9 - 2n^2 - 9n - 4}{(n + 3)(n + 4)} = \frac{5}{(n + 3)(n + 4)} \quad\text{(A1)}$$
For $n \ge 1$ the denominator is positive, so $u_{n + 1} - u_n > 0$ for all $n$. Hence $u_{n + 1} > u_n$ and the sequence is increasing. (A1)

(b) $2 - u_n = \frac{2(n + 3) - (2n + 1)}{n + 3} = \frac{5}{n + 3} > 0$, so $u_n < 2$. (B1) As $n \to \infty$, $\frac{5}{n + 3} \to 0$, so $u_n \to 2$. (B1)

(c) $u_n > 1.9 \iff 2 - u_n < 0.1 \iff \frac{5}{n + 3} < 0.1 \iff n + 3 > 50 \iff n > 47$. (M1)

So the smallest $n$ is 48. (A1) Check: $u_{47} = \frac{95}{50} = 1.9$ exactly (not greater), and $u_{48} = \frac{97}{51} = 1.902$.
:::

::: example d3 | Sigma with a shifted range and an inequality
(a) Evaluate $\sum_{r=11}^{40}(3r - 5)$.
(b) Find the smallest positive integer $n$ such that $\sum_{r=1}^{n}(2r + 3) > 500$.
--- solution
(a) Number of terms: $40 - 11 + 1 = 30$. (B1)

$\sum_{r=11}^{40}r = \sum_{r=1}^{40}r - \sum_{r=1}^{10}r = \frac12(40)(41) - \frac12(10)(11) = 820 - 55 = 765$. (M1)

$\sum_{r=11}^{40}(3r - 5) = 3 \times 765 - 5 \times 30 = 2295 - 150 = 2145$. (A1)

(b) $\sum_{r=1}^{n}(2r + 3) = 2 \times \frac12n(n + 1) + 3n = n^2 + 4n$. (M1 A1)

$n^2 + 4n > 500$. The equation $n^2 + 4n - 500 = 0$ has positive root $n = -2 + \sqrt{504} = 20.4\ldots$ (M1)

Check: $n = 20$ gives $400 + 80 = 480 < 500$; $n = 21$ gives $441 + 84 = 525 > 500$. So the smallest $n$ is 21. (A1)
:::

::: stretch | The Lyness cycle
A sequence of positive numbers is defined by $u_1 = a$, $u_2 = b$ and
$$u_{n + 2} = \frac{u_{n + 1} + 1}{u_n}, \qquad n \ge 1.$$
(a) Show that, whatever the positive values of $a$ and $b$, the sequence is periodic with period dividing 5.
(b) With $a = 1$ and $b = 2$, find $\sum_{r=1}^{2026}u_r$.
(c) Find all positive $a$ for which the sequence with $b = a$ is constant.
--- solution
(a) Compute the terms in general.
$$u_3 = \frac{b + 1}{a}.$$
$$u_4 = \frac{u_3 + 1}{u_2} = \frac{\frac{b + 1}{a} + 1}{b} = \frac{a + b + 1}{ab}.$$
$$u_5 = \frac{u_4 + 1}{u_3} = \frac{\frac{a + b + 1 + ab}{ab}}{\frac{b + 1}{a}} = \frac{(a + 1)(b + 1)}{ab} \times \frac{a}{b + 1} = \frac{a + 1}{b}.$$
$$u_6 = \frac{u_5 + 1}{u_4} = \frac{\frac{a + 1 + b}{b}}{\frac{a + b + 1}{ab}} = a, \qquad u_7 = \frac{u_6 + 1}{u_5} = \frac{a + 1}{\frac{a + 1}{b}} = b.$$
(The key factorisation is $a + b + 1 + ab = (a + 1)(b + 1)$.) Since $(u_6, u_7) = (u_1, u_2)$ and each term depends only on the two before it, the whole sequence repeats every 5 terms. The period is 5 or a divisor of 5, that is 1 or 5.

(b) With $a = 1$, $b = 2$: the terms are $1, 2, 3, 2, 1$ and then repeat. One cycle sums to 9. $2026 = 405 \times 5 + 1$, so the sum is $405 \times 9 + u_1 = 3645 + 1 = 3646$.

(c) Constant means $u_3 = a$: $\frac{a + 1}{a} = a$, so $a^2 - a - 1 = 0$ and $a = \frac{1 + \sqrt5}{2}$ (the positive root), the golden ratio. Then every term equals $a$, because $\frac{a + 1}{a} = a$ is exactly the condition. Since 5 is prime, every other positive start has period exactly 5.

This recurrence, studied by R. C. Lyness in the Mathematical Gazette in the 1940s, is a favourite of problem setters because its period is so unexpected.
:::

# Common mistakes
- **Confusing position and value.** $n$ is where a term sits; $u_n$ is what it is. Solving $u_n = 145$ gives a position.
- **Accepting a non-integer or negative $n$** when testing membership. Positions are positive integers.
- **Proving by examples.** "$u_1 < u_2 < u_3$, so the sequence is increasing" is not a proof. Show $u_{n + 1} - u_n > 0$ for all $n$.
- **Forgetting the first term** of a recurrence, or starting at $u_0$ when the question starts at $u_1$ (or the reverse).
- **Assuming $L = f(L)$ proves convergence.** It only finds the candidate limit.
- **Miscounting terms.** $\sum_{r=a}^{b}$ has $b - a + 1$ terms.
- **$\sum_{r=1}^{n}c = c$.** It is $cn$.
- **Subtracting the wrong partial sum.** $\sum_{r=11}^{40} = \sum_{r=1}^{40} - \sum_{r=1}^{10}$, not $- \sum_{r=1}^{11}$.
- **Treating $\sum u_rv_r$ as $\sum u_r \sum v_r$.**
- **Using "sequence" for "series".** A series is a sum.

# Exam technique
- Show every substitution in a recurrence, especially when the terms are in terms of $k$.
- When a quadratic in $k$ appears, factorise if you can, and state which root you reject and why.
- For periodicity, give the argument "$u_{p + 1} = u_1$ and each term depends only on the previous one".
- For "prove increasing", simplify $u_{n + 1} - u_n$ to a form whose sign is obvious, then write the conclusion.
- For sigma, write the number of terms down before you start. Check a sigma formula with $n = 1$ or $n = 2$.
- In "smallest $n$" questions, solve the equation, then test the integers either side.
- In modelling questions, refer to the context in your answer ("the population tends to 1500 fish"), and make criticisms specific.
- Use the calculator's ANS key for recurrences, but write down each term you use.

# Board notes
- **AQA 7357.** D2: work with sequences given by a formula for the $n$th term and those generated by a simple relation of the form $x_{n + 1} = f(x_n)$; increasing, decreasing and periodic sequences. D3: understand and use sigma notation for sums of series. D6: use sequences and series in modelling. All A level only (not in AS 7356).
- **Edexcel 9MA0.** Topic 4.2 covers sequences given by an $n$th-term formula and by a simple relation $x_{n + 1} = f(x_n)$, with increasing, decreasing and periodic sequences; 4.3 covers sigma notation for sums of series; 4.6 covers modelling. A level only. Edexcel papers often combine a recurrence with an arithmetic or geometric series in one question.
- **OCR H240.** 1.04e: sequences from an $n$th-term formula or a recurrence $x_{n + 1} = f(x_n)$. 1.04f: increasing, decreasing and periodic sequences, and the difference between a sequence and a series, finite and infinite. 1.04g: sigma notation. A level only.
- **All boards.** The standard results $\sum_{r=1}^{n}r^2$ and $\sum_{r=1}^{n}r^3$ are Further Mathematics; in A level Mathematics, $\sum r$ arises through arithmetic series. Cobweb diagrams appear in the Numerical methods topic on every board. Proof by induction is Further Mathematics only.

# Connections
- **Arithmetic sequences and series** (next in this unit): $u_{n + 1} = u_n + d$; the sum formula is proved by the pairing method of this lesson.
- **Geometric sequences and series**: $u_{n + 1} = ru_n$; convergence of the sum to infinity when $|r| < 1$, the same condition as for linear recurrences.
- **Binomial expansion for rational $n$** (previous lesson): an infinite series that converges only for $|x| < 1$, with partial sums written in sigma notation.
- **Numerical methods**: fixed-point iteration $x_{n + 1} = g(x_n)$, cobweb and staircase diagrams, convergence when $|g'(x)| < 1$ near the root.
- **Exponentials and logarithms**: solving $a^{n} < c$ to find when a modelled quantity passes a threshold.
- **Further Mathematics**: proof by induction of formulas for $u_n$ and $\sum r^2$, $\sum r^3$; the method of differences.
- **Computer science**: loops and recursion; analysing running time with recurrences and sums such as $\sum_{i=1}^{n}i = \frac12n(n + 1)$ comparisons; off-by-one (fencepost) errors.

# Summary
- A sequence is an ordered list $u_1, u_2, \ldots$; a series is a sum of terms.
- $n$th-term formulas give any term directly; to test membership, solve and check $n$ is a positive integer. Constant second differences mean a quadratic sequence with $a$ = half the second difference.
- Increasing: $u_{n + 1} > u_n$ for all $n$; decreasing: $u_{n + 1} < u_n$ for all $n$; prove using $u_{n + 1} - u_n$. Periodic: $u_{n + p} = u_n$, with period the least such $p$.
- A recurrence $u_{n + 1} = f(u_n)$ needs a first term. If one term repeats, the sequence is periodic.
- A convergent recurrence's limit satisfies $L = f(L)$; for $u_{n + 1} = au_n + b$ it converges when $|a| < 1$, oscillating if $a < 0$, and $u_n = L + (u_1 - L)a^{n - 1}$.
- $\sum_{r=a}^{b}u_r$ has $b - a + 1$ terms; constants factor out, sums split, $\sum_{r=1}^{n}c = cn$, and $\sum_{r=1}^{n}r = \frac12n(n + 1)$.
- Recurrences model step-by-step processes; interpret constants in context and criticise assumptions.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content D: Sequences and series, statements D2, D3 and D6 (aqa.org.uk, opened in this run).
- OCR, A Level Mathematics A H240 specification, section 1.04 Sequences and series, statements 1.04e, 1.04f and 1.04g with guidance notes.
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topic 4 Sequences and series, 4.2, 4.3 and 4.6.
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 2 Pure, sequences and series: recurrence relations, increasing, decreasing and periodic sequences, sigma notation.
- Underground Mathematics (`underground`), resources on sequences and iteration, for rich problems on recurrences and cobweb diagrams.
- Physics and Maths Tutor (`pmt-alevel`), A level Paper 1 and 2 questions on recurrence relations and sigma notation by board.
- STEP Support Programme (`step-support`), for problems in the style of the stretch (periodic recurrences and their sums).

# Retrieval
Q: What is the difference between a sequence and a series?
A: A sequence is an ordered list of terms; a series is the sum of the terms.

Q: How do you show a number $N$ is a term of $u_n = f(n)$?
A: Solve $f(n) = N$ and show the solution $n$ is a positive integer.

Q: Definition of an increasing sequence?
A: $u_{n + 1} > u_n$ for all $n \ge 1$.

Q: How do you prove a sequence is increasing?
A: Show $u_{n + 1} - u_n > 0$ for all $n$ by algebra, then conclude.

Q: What is the period of $u_{n + 1} = \frac{1}{1 - u_n}$ with $u_1 = 2$?
A: 3: the terms are $2, -1, \frac12, 2, \ldots$

Q: How do you find the limit of a convergent recurrence $u_{n + 1} = f(u_n)$?
A: Solve $L = f(L)$.

Q: When does $u_{n + 1} = au_n + b$ converge (for any start)?
A: When $|a| < 1$; it oscillates about the limit if $a < 0$.

Q: How many terms in $\sum_{r=5}^{30}u_r$?
A: $30 - 5 + 1 = 26$.

Q: What is $\sum_{r=1}^{n}1$?
A: $n$.

Q: State $\sum_{r=1}^{n}r$.
A: $\frac12n(n + 1)$.

Q: Express $\sum_{r=k + 1}^{n}u_r$ using sums from 1.
A: $\sum_{r=1}^{n}u_r - \sum_{r=1}^{k}u_r$.

# Questions
::: q mcq d1 id=sq-01 sec=1 kind=detail
Which statement about where this topic sits in the specifications is correct?
- [ ] It is AS content on all three boards
- [ ] AQA and Edexcel examine it at AS; OCR only at A level
- [x] It is A level (second year) content on all three boards: AQA D2, D3, D6; Edexcel 4.2, 4.3, 4.6; OCR 1.04e to 1.04g
- [ ] It is only in Further Mathematics
--- explanation
None of the three AS specifications includes general sequences, recurrences or sigma notation. Further Mathematics extends the topic (induction, $\sum r^2$), but the basics are in A level Mathematics.
:::

::: q numeric d1 id=sq-02 sec=2 answer=98 tol=0
The sequence $u_n = 5n - 2$. Find $u_{20}$.
--- explanation
$5 \times 20 - 2 = 98$.
:::

::: q mcq d1 id=sq-03 sec=2 kind=detail
Which of these is a series rather than a sequence?
- [ ] $3, 7, 11, 15$
- [x] $3 + 7 + 11 + 15$
- [ ] $u_n = 4n - 1$
- [ ] $u_{n + 1} = u_n + 4$, $u_1 = 3$
--- explanation
A series is a sum of terms. The first is a finite sequence (a list), and the last two are a formula and a recurrence that define the same sequence.
:::

::: q mcq d2 id=sq-04 sec=2
The sequence $3, 8, 15, 24, 35, \ldots$ has constant second difference 2. Which is its $n$th term?
- [ ] $2n^2 + 1$
- [x] $n^2 + 2n$
- [ ] $5n - 2$
- [ ] $n^2 + 3$
--- explanation
Second difference $2 = 2a$, so $a = 1$. Subtracting $n^2$ leaves $2, 4, 6, 8$, which is $2n$. Check $u_5 = 25 + 10 = 35$. The option $2n^2 + 1$ uses $a = 2$ (the second difference itself, a classic slip); $5n - 2$ is linear and only matches the first two terms; $n^2 + 3$ gives $4, 7, \ldots$
:::

::: q mcq d1 id=sq-05 sec=3 kind=detail
Which is the A level definition of a decreasing sequence?
- [ ] $u_{n + 1} < u_n$ for some $n$
- [ ] $u_n \to 0$ as $n \to \infty$
- [x] $u_{n + 1} < u_n$ for all $n \ge 1$
- [ ] $u_{n + 1} \le u_n$ for $n \ge 3$
--- explanation
The condition must hold for every $n$, with a strict inequality. A sequence can tend to 0 while increasing (for example $-\frac1n$), and "for some $n$" describes almost any sequence.
:::

::: q written d2 id=sq-06 sec=3 marks=4
Prove that the sequence $u_n = \dfrac{3n - 1}{n + 2}$, $n \ge 1$, is increasing.
--- markscheme
- M1: considers $u_{n + 1} - u_n = \frac{3n + 2}{n + 3} - \frac{3n - 1}{n + 2}$ over a common denominator
- M1: expands numerator: $(3n + 2)(n + 2) - (3n - 1)(n + 3)$
- A1: simplifies to $\frac{7}{(n + 2)(n + 3)}$
- A1: argues the expression is positive for all $n \ge 1$ and concludes the sequence is increasing
--- model
$u_{n + 1} - u_n = \frac{(3n + 2)(n + 2) - (3n - 1)(n + 3)}{(n + 2)(n + 3)} = \frac{(3n^2 + 8n + 4) - (3n^2 + 8n - 3)}{(n + 2)(n + 3)} = \frac{7}{(n + 2)(n + 3)}$. For $n \ge 1$ the denominator is positive, so $u_{n + 1} - u_n > 0$ for all $n$. Hence the sequence is increasing.
--- explanation
The terms $\frac23, \frac54, \frac85, \ldots$ increase towards 3, the limit, since $3 - u_n = \frac{7}{n + 2}$.
:::

::: q numeric d2 id=sq-07 sec=3 answer=6 tol=0
What is the period of the sequence $u_n = \cos\left(\dfrac{n\pi}{3}\right)$?
--- explanation
The terms are $\frac12, -\frac12, -1, -\frac12, \frac12, 1$ and then repeat, because adding 6 to $n$ adds $2\pi$ to the angle. No smaller $p$ works: for example $u_4 = -\frac12 \ne u_1$, ruling out period 3.
:::

::: q mcq d2 id=sq-08 sec=3
The sequence $u_n = n^2 - 7n$ is:
- [ ] increasing, because $u_{n + 1} - u_n = 2n - 6$
- [ ] decreasing, because the first terms fall
- [x] neither: it decreases until $u_3 = u_4 = -12$ and increases after that
- [ ] periodic
--- explanation
$u_{n + 1} - u_n = 2n - 6$ is negative for $n = 1, 2$, zero at $n = 3$ and positive for $n \ge 4$. Neither condition holds for all $n$, so it is neither increasing nor decreasing overall.
:::

::: q numeric d1 id=sq-09 sec=4 answer=29 tol=0
A sequence has $u_1 = 3$ and $u_{n + 1} = 3u_n - 4$. Find $u_4$.
--- explanation
$u_2 = 5$, $u_3 = 11$, $u_4 = 29$.
:::

::: q mcq d1 id=sq-10 sec=4 kind=detail
What extra information does the recurrence $u_{n + 2} = u_{n + 1} + u_n$ need in order to define a single sequence?
- [ ] Nothing more
- [ ] The first term only
- [x] Two starting values, such as $u_1$ and $u_2$
- [ ] The limit of the sequence
--- explanation
Each term depends on the two before it, so two consecutive terms must be given. A one-term recurrence $u_{n + 1} = f(u_n)$ needs one. The Fibonacci recurrence diverges and has no limit to give.
:::

::: q written d2 id=sq-11 sec=4 marks=5
A sequence is defined by $u_1 = 4$ and $u_{n + 1} = ku_n - 2$, where $k$ is a constant. Given that $u_3 = 22$, find the possible values of $k$. For the positive value of $k$, find $u_4$.
--- markscheme
- B1: $u_2 = 4k - 2$
- M1: $u_3 = k(4k - 2) - 2$ set equal to 22
- M1: solves $4k^2 - 2k - 24 = 0$, that is $2k^2 - k - 12 = 0$
- A1: $k = \frac{1 + \sqrt{97}}{4}$ or $k = \frac{1 - \sqrt{97}}{4}$
- A1: $u_4 = 22k - 2 = \frac{11(1 + \sqrt{97})}{2} - 2 \approx 57.67$
--- model
$u_2 = 4k - 2$, $u_3 = 4k^2 - 2k - 2 = 22$, so $2k^2 - k - 12 = 0$ and $k = \frac{1 \pm \sqrt{97}}{4}$. The positive value is $k = \frac{1 + \sqrt{97}}{4} \approx 2.712$. Then $u_4 = 22k - 2 = \frac{11 + 11\sqrt{97}}{2} - 2 = \frac{7 + 11\sqrt{97}}{2} \approx 57.67$.
--- explanation
Not every exam quadratic factorises; when the discriminant ($1 + 96 = 97$) is not a perfect square, use the formula and keep surds exact.
:::

::: q numeric d2 id=sq-12 sec=5 answer=8 tol=0
Given that the sequence $u_{n + 1} = \frac14u_n + 6$ converges, find its limit.
--- explanation
$L = \frac14L + 6$, so $\frac34L = 6$ and $L = 8$. It does converge, because $|\frac14| < 1$.
:::

::: q mcq d2 id=sq-13 sec=5 kind=detail
For $u_{n + 1} = au_n + b$ with $a \ne 1$, which condition guarantees convergence for every starting value?
- [ ] $a > 0$
- [ ] $b = 0$
- [x] $|a| < 1$
- [ ] $|b| < 1$
--- explanation
The gap from the fixed point is multiplied by $a$ each step, so it shrinks to 0 exactly when $|a| < 1$. The size of $b$ only moves the fixed point; $a > 0$ allows $a = 2$, which diverges.
:::

::: q mcq d3 id=sq-14 sec=5
For $u_{n + 1} = 2u_n - 3$, solving $L = 2L - 3$ gives $L = 3$. Which statement is true?
- [ ] The sequence converges to 3 for every first term
- [x] Only the first term $u_1 = 3$ gives a sequence with limit 3; any other start diverges, because the gap from 3 doubles each step
- [ ] The sequence oscillates about 3
- [ ] The sequence converges to $-3$
--- explanation
$u_{n + 1} - 3 = 2(u_n - 3)$, so the gap doubles. Starting at 4 gives $4, 5, 7, 11, \ldots$. Solving $L = f(L)$ finds the only possible limit, but does not show the sequence converges. It does not oscillate, because $a = 2 > 0$.
:::

::: q numeric d1 id=sq-15 sec=6 answer=26 tol=0 kind=detail
How many terms are there in $\sum_{r=5}^{30}(r^2 + 1)$?
--- explanation
$30 - 5 + 1 = 26$. Answering 25 is the fencepost error.
:::

::: q numeric d1 id=sq-16 sec=6 answer=100 tol=0
Evaluate $\sum_{r=1}^{4}r^3$.
--- explanation
$1 + 8 + 27 + 64 = 100$, which equals $(1 + 2 + 3 + 4)^2$.
:::

::: q mcq d2 id=sq-17 sec=6
Which expression equals $3 + 7 + 11 + \cdots + 79$?
- [ ] $\sum_{r=1}^{19}(4r - 1)$
- [x] $\sum_{r=1}^{20}(4r - 1)$
- [ ] $\sum_{r=0}^{20}(4r + 3)$
- [ ] $\sum_{r=3}^{79}r$
--- explanation
The general term is $4r - 1$ (giving 3 at $r = 1$) and $4r - 1 = 79$ at $r = 20$. Stopping at 19 omits 79. $\sum_{r=0}^{20}(4r + 3)$ runs from 3 to 83, one term too many. The last option adds every integer from 3 to 79.
:::

::: q mcq d1 id=sq-18 sec=6 kind=detail
What is $\sum_{r=1}^{n}5$?
- [ ] 5
- [ ] $5r$
- [x] $5n$
- [ ] $\frac52n(n + 1)$
--- explanation
The constant 5 is added once for each of the $n$ values of $r$. The answer cannot contain $r$, which is a dummy variable. The last option is $\sum 5r$.
:::

::: q numeric d1 id=sq-19 sec=7 answer=1275 tol=0
Evaluate $\sum_{r=1}^{50}r$.
--- explanation
$\frac12 \times 50 \times 51 = 1275$.
:::

::: q numeric d2 id=sq-20 sec=7 answer=3280 tol=0
Evaluate $\sum_{r=21}^{60}(2r + 1)$.
--- explanation
$\sum_{r=21}^{60}r = 1830 - 210 = 1620$ and there are 40 terms, so the sum is $2 \times 1620 + 40 = 3280$.
:::

::: q written d3 id=sq-21 sec=7 marks=5
(a) Show that $\sum_{r=1}^{n}(6r - 2) = n(3n + 1)$.
(b) Hence find the least value of $n$ for which $\sum_{r=1}^{n}(6r - 2) > 1000$.
--- markscheme
- M1: splits as $6\sum r - \sum 2$
- A1: $6 \times \frac12n(n + 1) - 2n = 3n^2 + n = n(3n + 1)$, with the given answer reached clearly
- M1: solves $3n^2 + n = 1000$ or tests values
- A1: obtains $n = 19$
- A1: justifies with $n = 18$ giving 990 and $n = 19$ giving 1102
--- model
(a) $\sum_{r=1}^{n}(6r - 2) = 6\sum_{r=1}^{n}r - \sum_{r=1}^{n}2 = 3n(n + 1) - 2n = 3n^2 + n = n(3n + 1)$.
(b) $3n^2 + n - 1000 = 0$ has positive root $n = \frac{-1 + \sqrt{12001}}{6} \approx 18.1$. Checking: $n = 18$ gives $18 \times 55 = 990 < 1000$; $n = 19$ gives $19 \times 58 = 1102 > 1000$. So $n = 19$.
--- explanation
The check of the integers either side is what turns an estimate into an answer.
:::

::: q numeric d2 id=sq-22 sec=7 answer=28 tol=0
Find the smallest $n$ for which $\sum_{r=1}^{n}(5r + 2) > 2000$.
--- explanation
The sum is $\frac52n(n + 1) + 2n = \frac{5n^2 + 9n}{2}$. For $n = 27$: $\frac{3645 + 243}{2} = 1944$. For $n = 28$: $\frac{3920 + 252}{2} = 2086$. So $n = 28$.
:::

::: q numeric d2 id=sq-23 sec=8 answer=1500 tol=0
A pond is stocked so that $P_{n + 1} = 0.9P_n + 150$, with $P_1 = 800$ fish. Find the long-term number of fish predicted by the model.
--- explanation
$|0.9| < 1$, so it converges to $L$ with $L = 0.9L + 150$, giving $L = 1500$.
:::

::: q mcq d2 id=sq-24 sec=8
A loan follows $L_{n + 1} = 1.01L_n - R$, with $L_1 = 20\,000$ (in pounds, monthly). Which condition on the repayment $R$ is needed for the loan ever to be repaid?
- [ ] $R > 0$
- [ ] $R > 2000$
- [x] $R > 200$, so that the repayment beats the first month's interest
- [ ] $R > 20\,200$
--- explanation
The fixed point is $\frac{R}{0.01} = 100R$. Since $a = 1.01 > 1$, the balance moves away from the fixed point, so it falls only if $L_1 < 100R$, that is $R > 200$. With $R \le 200$ the interest equals or exceeds the payment and the debt never shrinks.
:::

::: q mcq d1 id=sq-25 sec=9 kind=detail
A sequence has period 4. To find $\sum_{r=1}^{50}u_r$, you use:
- [ ] 50 complete cycles
- [ ] 13 complete cycles
- [x] 12 complete cycles plus $u_1 + u_2$
- [ ] 12 complete cycles plus $u_{49}$ only
--- explanation
$50 = 12 \times 4 + 2$, so there are 12 full cycles (48 terms) followed by $u_{49} = u_1$ and $u_{50} = u_2$. Using 13 cycles counts 52 terms; adding only $u_{49}$ leaves out $u_{50}$.
:::

::: q numeric d3 id=sq-26 sec=4 answer=3646 tol=0
For the Lyness sequence $u_1 = 1$, $u_2 = 2$, $u_{n + 2} = \dfrac{u_{n + 1} + 1}{u_n}$, find $\sum_{r=1}^{2026}u_r$.
--- explanation
The terms cycle $1, 2, 3, 2, 1$, sum 9. $2026 = 405 \times 5 + 1$, so the sum is $405 \times 9 + 1 = 3646$.
:::
